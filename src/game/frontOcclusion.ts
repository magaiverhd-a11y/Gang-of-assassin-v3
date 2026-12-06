/**
 * Front-layer occlusion fade.
 *
 * Foreground parallax (pillars, fangs, struts, icicles, props) is drawn after
 * the playfield, so it covers the player and enemies. While an actor's
 * on-screen box overlaps a front element, that element eases to 50% opacity
 * over ~150ms and eases back to its authored opacity once nobody is behind it.
 *
 * The renderer calls `beginFrontOcclusion` once per frame and notes the player
 * and living enemies. A stage then asks for one number per prop (or one number
 * for a whole front pass) and multiplies `globalAlpha` by it. No per-frame
 * allocations: actor boxes and fade clocks live in typed arrays.
 *
 * Hook from a stage bridge that already receives camX + camY (Frost Warden v9,
 * and the same pattern Stage 8 Dragon Crane, Stage 9 Mines, and Neo Tokyo can
 * use). Call this from the draw that runs AFTER sprites, not from the backdrop.
 *
 * Per element (preferred — only the prop you are behind fades):
 *
 *   ctx.save();
 *   ctx.globalAlpha *= frontOcclusionAlpha(
 *     frontTileSlot(FRONT_SLOT.dragonCrane, tileIndex),
 *     x, y, w, h,          // screen pixels, top-left
 *   );
 *   drawPillar();
 *   ctx.restore();
 *
 * World-space prop (inside the camera transform, like the Frost Warden maw):
 *
 *   ctx.globalAlpha *= frontOcclusionAlphaWorld(FRONT_SLOT.frostMaw, x, y, w, h);
 *
 * One baked front pass (the art draws every front shape in a single blit).
 * Pass the pass bounds, or the opaque bounds of that image — not the whole
 * viewport, or the player will always overlap it:
 *
 *   ctx.globalAlpha *= frontOcclusionAlpha(FRONT_SLOT.frostV9, passX, passY, passW, passH);
 *   ctx.drawImage(frontPass, passX, passY);
 *
 * Slot map (each block is 16 tile slots unless noted). Reuse a slot only for
 * the same prop. `frontTileSlot(base, index)` folds a scrolling tile index
 * into the 16 slots after `base`.
 *
 *   frostMaw       0            one landmark
 *   frostV9        16..79       up to 4 front layers × 16 tiles (v9 / v11 art)
 *   frostAbyss     80..111
 *   eclipse        112..143
 *   mushroom       144..175
 *   alien          176..223
 *   pirate         224..271
 *   paradox        272..303
 *   nocturne       304..335     screen pass; add solid props here
 *   goblin         336..367
 *   necropolis     368..399
 *   dragonCrane    400..431     Stage 8
 *   mines          432..463     Stage 9
 *   neoTokyo       464..495
 *   extra          496..511     single props that don't fit a tile pool (gunwale, gears)
 *
 * Frost Warden v9 art opts a layer into the front pass with `front: true`,
 * `par > 1`, or a name starting with "Front". Those layers leave the backdrop
 * and are drawn by `drawFrostV9Front` (see frostV9Bridge.ts). Each tiled copy
 * fades on its own from the layer image's opaque box.
 *
 * Vertical parallax: front layers used to stick to the screen, so a jump or
 * landing carried them up with the hero. Same rule as the Khaz-Vaelor mines
 * front1/front2 pass: keep 25% of the vertical travel (a 75% cut) and ease the
 * camera Y that feeds it. Horizontal parallax is untouched.
 *
 * The eased camera uses `1 - exp(-dt / 0.16)` so it is frame-rate independent
 * and never snaps on a hop. A room change, or a one-frame jump bigger than
 * 640px, snaps. When the hero stands still the eased Y locks onto the real
 * camera (within 0.45px) so the layer does not drift. It does not catch the
 * other 75% back up afterwards — that slide was the strange part.
 *
 * The renderer translates every screen-space front pass by `frontLayerShiftY()`.
 * `frontOcclusionAlpha` expects the prop's pre-shift box and adds that shift
 * itself. A stage that places front art from the camera Y directly should use
 * `frontLayerCamY()` instead of the raw camera Y — same 25% gain, same ease.
 *
 * Mines v3 (the other open PR) applies this inside its own art bundle, with
 * the same gain, 0.16s ease, 0.45px settle, and 640px snap. Draw that pass
 * outside this translate so the two do not stack.
 */

export const FRONT_OCCLUDED_ALPHA = 0.5;
export const FRONT_FADE_SEC = 0.15;
/** Fraction of vertical camera travel front layers still follow. 0.25 = a 75% cut. */
export const FRONT_Y_GAIN = 0.25;
/** Ease time for the camera Y fed to front layers. Matches the mines front pass. */
export const FRONT_Y_EASE_SEC = 0.16;
/** Standing still: lock onto the real camera so the 25% pose does not drift. */
const FRONT_Y_SETTLE = 0.45;
/** One-frame camera jump bigger than this (world px) is a room change, not a hop. */
const FRONT_Y_TELEPORT = 640;

export const FRONT_SLOT = {
  frostMaw: 0,
  frostV9: 16,
  frostAbyss: 80,
  eclipse: 112,
  mushroom: 144,
  alien: 176,
  pirate: 224,
  paradox: 272,
  nocturne: 304,
  goblin: 336,
  necropolis: 368,
  dragonCrane: 400,
  mines: 432,
  neoTokyo: 464,
  extra: 496,
} as const;

const MAX_SLOTS = 512;
const TILE_POOL = 16;
const MAX_ACTORS = 64;

const fadeT = new Float32Array(MAX_SLOTS);
const seenFrame = new Uint32Array(MAX_SLOTS);
const actorX = new Float32Array(MAX_ACTORS);
const actorY = new Float32Array(MAX_ACTORS);
const actorW = new Float32Array(MAX_ACTORS);
const actorH = new Float32Array(MAX_ACTORS);

let actorCount = 0;
let frameId = 1;
let lastTime = -1;
let frameDt = 0;
let camX = 0;
let camY = 0;
let camZoom = 1;
let camOriginX = 0;
let camOriginY = 0;
let frontEasedY = 0;
let frontRefY = 0;
let frontRoomKey = '';
let frontShiftY = 0;
let frontYReady = false;

const BOX_N = 12;
const boxCanvas: Array<HTMLCanvasElement | null> = new Array(BOX_N).fill(null);
const boxX = new Float32Array(BOX_N);
const boxY = new Float32Array(BOX_N);
const boxW = new Float32Array(BOX_N);
const boxH = new Float32Array(BOX_N);
let boxCursor = 0;

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function alphaFromT(t: number): number {
  return 1 - smoothstep(t) * (1 - FRONT_OCCLUDED_ALPHA);
}

function stepFrontCameraY(y: number, zoom: number, dt: number, roomKey: string): void {
  // New room: the authored screen pose is shift 0. Do not drag the previous room's Y across the fade.
  if (!frontYReady || roomKey !== frontRoomKey) {
    frontRoomKey = roomKey;
    frontEasedY = y;
    frontRefY = y;
    frontShiftY = 0;
    frontYReady = true;
    return;
  }
  if (Math.abs(y - frontEasedY) > FRONT_Y_TELEPORT) {
    frontEasedY = y;
  } else {
    const easeK = 1 - Math.exp(-dt / FRONT_Y_EASE_SEC);
    frontEasedY += (y - frontEasedY) * easeK;
    if (Math.abs(y - frontEasedY) < FRONT_Y_SETTLE) frontEasedY = y;
  }
  // Screen-locked front art follows the camera 1:1. Keep 25% of the travel
  // from this room's reference height. The other 75% stays with the world.
  const followed = frontRefY + (frontEasedY - frontRefY) * FRONT_Y_GAIN;
  frontShiftY = (followed - y) * zoom;
}

/**
 * Screen pixels to add to a front pass. Positive moves the layer down.
 * Zero at the room's reference camera. Updated by `beginFrontOcclusion`.
 */
export function frontLayerShiftY(): number {
  return frontShiftY;
}

/**
 * Camera Y a front layer should sample instead of the raw camera.
 * 25% of the vertical travel from the room reference, on the 0.16s ease.
 */
export function frontLayerCamY(): number {
  return camZoom !== 0 ? camY + frontShiftY / camZoom : camY;
}

/** Fold a scrolling tile index into the 16 slots that start at `base`. */
export function frontTileSlot(base: number, tileIndex: number): number {
  let m = tileIndex % TILE_POOL;
  if (m < 0) m += TILE_POOL;
  return base + m;
}

/**
 * Start a frame. `originX/Y` is the screen point of world (camX, camY):
 * viewportW/2 + camera.offsetX, viewportH/2 + camera.offsetY.
 * `zoom` is the scale applied to world sprites this frame.
 */
export function beginFrontOcclusion(
  timeSec: number,
  cameraX: number,
  cameraY: number,
  zoom: number,
  originX: number,
  originY: number,
  roomKey = '',
): void {
  const dt = lastTime < 0 ? 1 / 60 : timeSec - lastTime;
  frameDt = dt > 0 ? (dt < 0.05 ? dt : 0.05) : 0;
  lastTime = timeSec;
  camX = cameraX;
  camY = cameraY;
  camZoom = zoom > 0 ? zoom : 1;
  camOriginX = originX;
  camOriginY = originY;
  stepFrontCameraY(cameraY, camZoom, frameDt, roomKey);
  actorCount = 0;
  frameId = (frameId + 1) | 0;
  if (frameId === 0) {
    seenFrame.fill(0);
    frameId = 1;
  }
}

/** Screen-space actor box (top-left, pixels). Ignored when full or empty. */
export function noteFrontActor(x: number, y: number, w: number, h: number): void {
  if (actorCount >= MAX_ACTORS || !(w > 0) || !(h > 0)) return;
  const i = actorCount++;
  actorX[i] = x;
  actorY[i] = y;
  actorW[i] = w;
  actorH[i] = h;
}

/** World-space actor box (top-left). Converted with the camera from beginFrontOcclusion. */
export function noteFrontActorWorld(x: number, y: number, w: number, h: number): void {
  if (!(w > 0) || !(h > 0)) return;
  const z = camZoom;
  noteFrontActor(camOriginX + (x - camX) * z, camOriginY + (y - camY) * z, w * z, h * z);
}

function overlaps(x: number, y: number, w: number, h: number): boolean {
  const r = x + w;
  const b = y + h;
  for (let i = 0; i < actorCount; i++) {
    if (x < actorX[i] + actorW[i] && r > actorX[i] && y < actorY[i] + actorH[i] && b > actorY[i]) return true;
  }
  return false;
}

function stepSlot(slot: number, occluded: boolean): number {
  if (seenFrame[slot] !== frameId) {
    seenFrame[slot] = frameId;
    const target = occluded ? 1 : 0;
    const step = frameDt / FRONT_FADE_SEC;
    let t = fadeT[slot];
    if (t < target) t = t + step < target ? t + step : target;
    else if (t > target) t = t - step > target ? t - step : target;
    fadeT[slot] = t;
  }
  return alphaFromT(fadeT[slot]);
}

function occlusionAlphaAt(slot: number, x: number, y: number, w: number, h: number): number {
  if ((slot | 0) !== slot || slot < 0 || slot >= MAX_SLOTS || !(w > 0) || !(h > 0)) return 1;
  return stepSlot(slot, overlaps(x, y, w, h));
}

/**
 * Opacity multiplier for a screen-space front element drawn under
 * `translate(0, frontLayerShiftY())`. Pass the prop's pre-shift box.
 * 1 = authored look, 0.5 = somebody is behind it (after the ease).
 */
export function frontOcclusionAlpha(slot: number, x: number, y: number, w: number, h: number): number {
  return occlusionAlphaAt(slot, x, y + frontShiftY, w, h);
}

/** Same fade, but `x,y,w,h` are world pixels (top-left) inside the real camera. */
export function frontOcclusionAlphaWorld(slot: number, x: number, y: number, w: number, h: number): number {
  if (!(w > 0) || !(h > 0)) return 1;
  const z = camZoom;
  return occlusionAlphaAt(slot, camOriginX + (x - camX) * z, camOriginY + (y - camY) * z, w * z, h * z);
}

function cacheBox(c: HTMLCanvasElement): number {
  for (let i = 0; i < BOX_N; i++) if (boxCanvas[i] === c) return i;
  const w = c.width;
  const h = c.height;
  const ctx = w > 0 && h > 0 ? c.getContext('2d') : null;
  let x0 = 0;
  let y0 = 0;
  let bw = w;
  let bh = h;
  if (ctx && w > 0 && h > 0) {
    const data = ctx.getImageData(0, 0, w, h).data;
    const stride = w > 480 ? 3 : 2;
    let minX = w;
    let minY = h;
    let maxX = -1;
    let maxY = -1;
    for (let y = 0; y < h; y += stride) {
      let p = (y * w) << 2;
      for (let x = 0; x < w; x += stride) {
        if (data[p + 3] > 20) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
        p += stride << 2;
      }
    }
    if (maxX >= 0) {
      x0 = minX;
      y0 = minY;
      bw = maxX - minX + stride;
      bh = maxY - minY + stride;
    }
  }
  const i = boxCursor;
  boxCursor = (boxCursor + 1) % BOX_N;
  boxCanvas[i] = c;
  boxX[i] = x0;
  boxY[i] = y0;
  boxW[i] = bw > 0 ? bw : 1;
  boxH[i] = bh > 0 ? bh : 1;
  return i;
}

/**
 * World-space draw of one canvas (dest rect is where the full image is blitted).
 * The fade uses the image's opaque bounds, measured once, so transparent padding
 * does not count as "behind" the prop.
 */
export function frontOcclusionAlphaWorldCanvas(
  slot: number,
  canvas: HTMLCanvasElement,
  destX: number,
  destY: number,
  destW: number,
  destH: number,
): number {
  const iw = canvas.width || 1;
  const ih = canvas.height || 1;
  const i = cacheBox(canvas);
  const ox = destX + (boxX[i] / iw) * destW;
  const oy = destY + (boxY[i] / ih) * destH;
  const ow = (boxW[i] / iw) * destW;
  const oh = (boxH[i] / ih) * destH;
  return frontOcclusionAlphaWorld(slot, ox, oy, ow, oh);
}

// Alien Ship · DOCK-01 bridge: plugs the 12-layer docking-hangar background into Alien Ship room 1.
// Gameplay data (platforms, collision, enemies, bosses) is untouched. Same pattern as frostV9Bridge.ts.
//
// 12 layers (Stage rules v5 template):
//   back 4 (space, gas giant, fleet, bay frame) · middle 3 (gantries+cranes, landed dropship, containers)
//   behind 2 (back wall + sub-bay, depth veil) · tiles 1 (existing platforms, drawn by the renderer)
//   front 2 (world-stuck props over the player at parallax 1.0 with frontOcclusion fade, dust/sparks)
// Every layer is baked to a bitmap when the room loads (or the viewport/zoom changes).
// Per frame: one blit per layer plus small sprite blits for the moving bits. No paths or gradients.
import { DOCK_FL, DOCK_LAYERS, DOCK_MOTES, DOCK_PAL, DOCK_SHIP_BOX, dockFrontItems, drawDockShipStructure, rng } from './alienDockArt.js';
import type { StageDef } from '../types';
import { getEffectiveBgVersion } from '../bgVersionChoice';
import { FRONT_SLOT, frontOcclusionAlphaWorld } from '../frontOcclusion';

interface BakedLayer {
  def: any;
  px: number;
  py: number;
  cv: HTMLCanvasElement | null;
  x0: number; x1: number; y0: number; y1: number; // band in reference units
  pattern: CanvasPattern | null;
  patternH: number;
  L: any;
}
interface FrontItem { x: number; y: number; w: number; h: number; bob: number; ph: number; cv: HTMLCanvasElement; pad: number }

let active = false;
let failed = false;
let bakedKey = '';
let layers: BakedLayer[] = [];
let veil: HTMLCanvasElement | null = null;
let front: FrontItem[] = [];
let frontZoom = 0;
let frontKey = '';
let lastS = 1;
let lastFloorShift = 0;
const moteX = new Float32Array(DOCK_MOTES.n);
const moteY = new Float32Array(DOCK_MOTES.n);
const moteV = new Float32Array(DOCK_MOTES.n);
let motesReady = false;
/** Last bake time in ms (handout / perf readout). */
export let alienDockBakeMs = 0;

/** Layer names in draw order (12), for the handout and the debug overlay. */
export const ALIEN_DOCK_LAYER_NAMES: string[] = DOCK_LAYERS.map((d: any) => d.name);

export function isAlienDockRoom(stage: StageDef): boolean {
  return stage.raidId === 'alien_ship' && stage.environment === 'alien' && !stage.isCamp && (stage.roomNumber ?? 1) === 1 && !stage.isBigBossRoom;
}
export function setAlienDockActive(on: boolean, stage: StageDef): boolean {
  active = on && !failed && isAlienDockRoom(stage) && getEffectiveBgVersion('alien_ship') === 'new';
  return active;
}
export function isAlienDockActive(): boolean {
  return active;
}

/** Test hook: set window.__alienDockIso = 0..11 to draw one layer alone (layer 9 = tiles stay game-drawn). */
function isoLayer(): number {
  const v = (globalThis as any).__alienDockIso;
  return typeof v === 'number' && v >= 0 && v < 12 ? v : -1;
}

function refY(vh: number, zoom: number): number {
  // floor's screen y when the hero stands on the main floor (camera.y = hero.y - 40)
  return vh / 2 + 40 * zoom;
}

function bake(stage: StageDef, vw: number, vh: number, zoom: number): void {
  const t0 = performance.now();
  const s = vh / 720;
  lastS = s;
  const z = zoom || 1;
  const REF = refY(vh, z);
  // floor screen-y range across the whole room height (camera anywhere from top to bottom)
  const fsMax = vh / 2 + (stage.floorY - 0) * z;
  const fsMin = vh / 2 + (stage.floorY - stage.worldHeight) * z;
  const scrollMin = -vw / 2 - 64;
  const scrollMax = stage.worldWidth * z - vw / 2 + 64;
  layers = [];
  DOCK_LAYERS.forEach((def: any, i: number) => {
    const b: BakedLayer = { def, px: def.px ?? 1, py: def.py ?? 1, cv: null, x0: 0, x1: 0, y0: 0, y1: 0, pattern: null, patternH: 0, L: null };
    if (!def.type) {
      const shMax = (fsMax - REF) * b.py, shMin = (fsMin - REF) * b.py;
      b.x0 = Math.floor((scrollMin * b.px) / s);
      b.x1 = Math.ceil((scrollMax * b.px + vw) / s);
      b.y0 = Math.max(def.minY, Math.floor(DOCK_FL + (0 - REF - shMax) / s));
      b.y1 = Math.min(def.maxY, Math.ceil(DOCK_FL + (vh - REF - shMin) / s));
      if (b.y1 <= b.y0) b.y1 = b.y0 + 1;
      const cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.ceil((b.x1 - b.x0) * s));
      cv.height = Math.max(1, Math.ceil((b.y1 - b.y0) * s));
      const c = cv.getContext('2d');
      if (!c) throw new Error('no 2d context');
      c.setTransform(s, 0, 0, s, -b.x0 * s, -b.y0 * s);
      const L = { x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1, s, R: rng(7000 + i * 131), W: stage.worldWidth };
      def.bake(c, L);
      b.cv = cv;
      b.L = L;
      if (def.botPattern) {
        const tile: HTMLCanvasElement = def.botPattern(s);
        b.pattern = c.createPattern(tile, 'repeat');
        b.patternH = tile.height;
      }
    }
    layers.push(b);
  });
  // depth veil: a 4px-wide vertical strip, stretched at draw time (floor-anchored)
  const vh3 = Math.ceil(vh * 3);
  veil = document.createElement('canvas');
  veil.width = 4;
  veil.height = vh3;
  const vc = veil.getContext('2d');
  if (vc) {
    const g = vc.createLinearGradient(0, 0, 0, vh3);
    g.addColorStop(0, 'rgba(1,4,10,0.34)');
    g.addColorStop(0.3, 'rgba(1,4,10,0.16)');
    g.addColorStop(0.5, 'rgba(1,4,10,0.12)'); // floor line sits at 50%
    g.addColorStop(0.56, 'rgba(1,4,10,0.38)');
    g.addColorStop(1, 'rgba(1,4,10,0.62)');
    vc.fillStyle = g;
    vc.fillRect(0, 0, 4, vh3);
  }
  bakedKey = `${stage.raidId}:${stage.index}:${vw}x${vh}@${z.toFixed(3)}`;
  alienDockBakeMs = performance.now() - t0;
  (globalThis as any).__alienDockInfo = { bakeMs: alienDockBakeMs, layers: layers.map((b) => ({ name: b.def.name, px: b.px, py: b.py, w: b.cv ? b.cv.width : 0, h: b.cv ? b.cv.height : 0, y0: b.y0, y1: b.y1, pattern: !!b.pattern })) };
}

function bakeFront(stage: StageDef, zoom: number): void {
  const z = Math.max(0.25, zoom || 1);
  front = (dockFrontItems(stage.worldWidth, stage.floorY) as any[]).map((it: any) => {
    const pad = 8;
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.ceil((it.w + pad * 2) * z));
    cv.height = Math.max(1, Math.ceil((it.h + pad * 2) * z));
    const g = cv.getContext('2d');
    if (g) {
      g.setTransform(z, 0, 0, z, (pad - it.x) * z, (pad - it.y) * z);
      it.draw(g);
    }
    return { x: it.x, y: it.y, w: it.w, h: it.h, bob: it.bob || 0, ph: (it.x * 0.013) % 6.28, cv, pad };
  });
  frontZoom = z;
  frontKey = `${stage.raidId}:${stage.index}`;
}

/** Back + middle + behind-playfield layers, in screen space. Returns false to fall back to the old art. */
export function drawAlienDockBackground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  viewportW: number,
  viewportH: number,
  time: number,
  zoom: number,
  camOffsetX = 0,
  camOffsetY = 0
): boolean {
  if (!active) return false;
  try {
    const z = zoom || 1;
    const key = `${stage.raidId}:${stage.index}:${viewportW}x${viewportH}@${z.toFixed(3)}`;
    if (key !== bakedKey) bake(stage, viewportW, viewportH, z);
    const s = lastS;
    const REF = refY(viewportH, z);
    const fs = viewportH / 2 + camOffsetY + (stage.floorY - camY) * z; // floor line on screen this frame
    lastFloorShift = fs;
    const scroll = camX * z - viewportW / 2 - camOffsetX; // world left edge in screen px
    const iso = isoLayer();
    if (iso >= 0) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, viewportW, viewportH); }
    for (let li = 0; li < layers.length; li++) {
      const b = layers[li];
      const def = b.def;
      if (iso >= 0 && iso !== li) continue;
      if (def.type === 'veil') {
        if (veil) {
          const vy = Math.round(fs - veil.height / 2);
          if (vy > 0) { ctx.fillStyle = 'rgba(1,4,10,0.34)'; ctx.fillRect(0, 0, viewportW, vy); }
          if (vy + veil.height < viewportH) { ctx.fillStyle = 'rgba(1,4,10,0.62)'; ctx.fillRect(0, vy + veil.height, viewportW, viewportH - vy - veil.height); }
          ctx.drawImage(veil, 0, 0, 4, veil.height, 0, vy, viewportW, veil.height);
        }
        continue;
      }
      if (def.type || !b.cv) continue;
      const ox = -scroll * b.px - b.x0 * s; // screen x of bitmap left edge
      const oy = REF + (fs - REF) * b.py + (b.y0 - DOCK_FL) * s; // screen y of bitmap top edge
      const bh = b.cv.height;
      if (def.topFill && oy > 0) {
        ctx.fillStyle = def.topFill;
        ctx.fillRect(0, 0, viewportW, Math.ceil(oy));
      }
      if (oy + bh < viewportH) {
        if (b.pattern) {
          ctx.save();
          ctx.translate(Math.round(ox), Math.round(oy + bh));
          ctx.fillStyle = b.pattern;
          ctx.fillRect(-Math.round(ox), 0, viewportW, Math.ceil(viewportH - (oy + bh)) + 1);
          ctx.restore();
        } else if (def.botFill) {
          ctx.fillStyle = def.botFill;
          ctx.fillRect(0, Math.floor(oy + bh), viewportW, Math.ceil(viewportH - (oy + bh)) + 1);
        }
      }
      // source rect clipped to the bitmap
      const sx = Math.max(0, Math.round(-ox));
      const sy = Math.max(0, Math.round(-oy));
      const dx = Math.max(0, Math.round(ox));
      const dy = Math.max(0, Math.round(oy));
      const w = Math.min(b.cv.width - sx, viewportW - dx);
      const h = Math.min(bh - sy, viewportH - dy);
      if (w > 0 && h > 0) ctx.drawImage(b.cv, sx, sy, w, h, dx, dy, w, h);
      if (def.anim) {
        ctx.save();
        ctx.translate(Math.round(-scroll * b.px), Math.round(REF + (fs - REF) * b.py - DOCK_FL * s));
        const vx0 = (scroll * b.px) / s, vx1 = (scroll * b.px + viewportW) / s;
        def.anim(ctx, time, b.L, s, vx0, vx1);
        ctx.restore();
      }
    }
    return true;
  } catch (err) {
    failed = true;
    active = false;
    console.error('[alienDock] backdrop failed, falling back to the previous Alien Ship art', err);
    return false;
  }
}

/** Front pass (after sprites): world-stuck props with the 50% occlusion fade, then the dust/spark weather. */
export function drawAlienDockFront(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  viewportW: number,
  viewportH: number,
  time: number,
  zoom: number,
  camOffsetX = 0,
  camOffsetY = 0
): boolean {
  if (!active) return false;
  try {
    const z = zoom || 1;
    const fk = `${stage.raidId}:${stage.index}`;
    if (fk !== frontKey || Math.abs(frontZoom - z) > 0.04) bakeFront(stage, z);
    const ox = Math.round(viewportW / 2 + camOffsetX);
    const oy = Math.round(viewportH / 2 + camOffsetY);
    const k = z / frontZoom;
    const iso = isoLayer();
    for (let i = 0; i < front.length && (iso < 0 || iso === 10); i++) {
      const it = front[i];
      const bob = it.bob ? Math.sin(time * 0.8 + it.ph) * it.bob : 0;
      const sx = ox + (it.x - it.pad - camX) * z;
      const sy = oy + (it.y - it.pad + bob - camY) * z;
      const w = it.cv.width * k, h = it.cv.height * k;
      if (sx > viewportW || sx + w < 0 || sy > viewportH || sy + h < 0) continue;
      const a = frontOcclusionAlphaWorld(FRONT_SLOT.alien + Math.min(47, i), it.x, it.y + bob, it.w, it.h);
      ctx.globalAlpha = a;
      ctx.drawImage(it.cv, Math.round(sx), Math.round(sy), Math.round(w), Math.round(h));
    }
    ctx.globalAlpha = 1;
    // weather: low-G dust (cyan) + a few amber sparks, wrapped inside the visible world rect
    const vwW = viewportW / z, vhW = viewportH / z;
    const left = camX - vwW / 2, top = camY - vhW / 2;
    if (!motesReady) {
      const R = rng(4242);
      for (let i = 0; i < DOCK_MOTES.n; i++) { moteX[i] = R() * 4000; moteY[i] = R() * 4000; moteV[i] = 6 + R() * 22; }
      motesReady = true;
    }
    for (let i = 0; i < DOCK_MOTES.n && (iso < 0 || iso === 11); i++) {
      const spark = i % 9 === 0;
      let wx = (moteX[i] + time * (spark ? 30 : 8) + Math.sin(time * 0.6 + i) * 14 - left) % vwW;
      if (wx < 0) wx += vwW;
      let wy = (moteY[i] - time * moteV[i] * (spark ? -1.5 : 0.4) - top) % vhW;
      if (wy < 0) wy += vhW;
      const a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(time * 2 + i));
      ctx.globalAlpha = a;
      ctx.fillStyle = spark ? DOCK_PAL.warn : DOCK_PAL.energyHi;
      const sz = (spark ? 2 : 1 + (i % 3) * 0.6) * z;
      ctx.fillRect(Math.round(wx * z), Math.round(wy * z), Math.ceil(sz), Math.ceil(sz));
    }
    ctx.globalAlpha = 1;
    return true;
  } catch (err) {
    console.error('[alienDock] front pass failed', err);
    return false;
  }
}

// ---------- tiles layer: world-space structure behind the existing platforms ----------
let shipCv: HTMLCanvasElement | null = null;
let shipZoom = 0;
/** Draws the landed dropship hull that carries the 'alien_dropship_hull' platforms. Call inside the world transform. */
export function drawAlienDockStructure(ctx: CanvasRenderingContext2D, zoom: number): void {
  if (!active) return;
  const iso = isoLayer();
  if (iso >= 0 && iso !== 9) return;
  try {
    const z = Math.max(0.25, zoom || 1);
    if (!shipCv || Math.abs(shipZoom - z) > 0.04) {
      const b = DOCK_SHIP_BOX;
      shipCv = document.createElement('canvas');
      shipCv.width = Math.ceil(b.w * z);
      shipCv.height = Math.ceil(b.h * z);
      const g = shipCv.getContext('2d');
      if (g) {
        g.scale(z, z);
        drawDockShipStructure(g);
      }
      shipZoom = z;
    }
    const b = DOCK_SHIP_BOX;
    ctx.drawImage(shipCv, b.x, b.y, b.w, b.h);
  } catch (err) {
    console.error('[alienDock] structure failed', err);
  }
}

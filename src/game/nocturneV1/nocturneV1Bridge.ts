// Nocturne Castle background v1 bridge: plugs the code-built room-1 backdrop (12 layers, rules v5)
// into the Nocturne Castle raid, the same way Frost Warden v9 is wired. Gameplay data (platforms,
// collision, enemies, bosses) is untouched; only the backdrop, the room architecture behind the
// tiles, and the front layers change. Room 1 only for now (the rest waits for Magaiver's OK).
import { getBgVersion } from '../bgVersionChoice';
import { getNocturneV1Art } from './nocturneV1Art.js';
import type { StageDef } from '../types';
import { FRONT_SLOT, frontOcclusionAlphaWorldCanvas } from '../frontOcclusion';

interface BakedLayer {
  id: string;
  name: string;
  group: string;
  p?: number;
  q?: number;
  tw?: number;
  th?: number;
  anchor?: number;
  tile?: boolean;
  fillAbove?: string;
  fillBelow?: string;
  drift?: number;
  c?: HTMLCanvasElement;
  cy0?: number;
  ch?: number;
  r?: number;
  mv?: { a: HTMLCanvasElement; b: HTMLCanvasElement };
  veil?: boolean;
  y0?: number;
  y1?: number;
}
interface Prop {
  c: HTMLCanvasElement;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: string;
  lan?: HTMLCanvasElement;
  lanX?: number;
  lanY?: number;
}
interface Baked {
  layers: BakedLayer[];
  props: Prop[];
  bats: HTMLCanvasElement[];
  fog: HTMLCanvasElement;
  ms: number;
}

/** Background v1 layer list, back to front (exactly 12). */
export const NOCTURNE_V1_LAYER_NAMES: string[] = [];

/** Camera height (world units above the floor) where every layer lines up with the floor. */
const BIAS = 200;
const BATS = 14;
let baked: Baked | null = null;
let bakedKey = '';
let failed = false;
let disabled = false;
// URL flags override the stored NEW/OLD choice for this session: ?ncbgOld forces the old art, ?ncbgNew the new one.
let urlForce: 'new' | 'old' | null = null;
let choiceAt = -1e9;
let choiceOld = false;
function choseOld(): boolean {
  if (urlForce) return urlForce === 'old';
  const now = typeof performance !== 'undefined' ? performance.now() : 0;
  if (now - choiceAt > 500) {
    choiceAt = now;
    choiceOld = getBgVersion('nocturne_castle') === 'old';
  }
  return choiceOld;
}
let frontReady = false;
const stats = { bakeMs: 0, bakes: 0, bgMs: 0, frontMs: 0, frames: 0, res: 0 };

if (typeof window !== 'undefined') {
  try {
    const q = new URLSearchParams(window.location.search);
    urlForce = q.has('ncbgOld') ? 'old' : q.has('ncbgNew') ? 'new' : null;
  } catch {
    urlForce = null;
  }
  (window as unknown as { __ncBgV1?: unknown }).__ncBgV1 = {
    stats,
    layers: NOCTURNE_V1_LAYER_NAMES,
    setEnabled: (on: boolean) => {
      disabled = !on;
    },
  };
}

/** Room 1 of Nocturne Castle (not the cursed mirror variant, not camp). */
export function nocturneV1Applies(stage: StageDef): boolean {
  return (
    !disabled &&
    !failed &&
    !choseOld() &&
    stage.raidId === 'nocturne_castle' &&
    stage.environment === 'castle' &&
    !stage.isCamp &&
    !stage.isBigBossRoom &&
    (stage.roomNumber ?? 1) === 1
  );
}

function ensureBaked(stage: StageDef, res: number): Baked {
  const r = Math.round(res * 100) / 100;
  const key = `${stage.raidId}|${stage.roomNumber}|${r}`;
  if (baked && bakedKey === key) return baked;
  const art = getNocturneV1Art();
  if (NOCTURNE_V1_LAYER_NAMES.length === 0) for (const l of art.LAYERS) NOCTURNE_V1_LAYER_NAMES.push(l.name);
  baked = art.bakeAll(r, stage.floorY) as Baked;
  bakedKey = key;
  stats.bakeMs = Math.round(baked.ms);
  stats.bakes++;
  stats.res = r;
  return baked;
}

function blitLayer(
  ctx: CanvasRenderingContext2D,
  l: BakedLayer,
  S: number,
  cxDev: number,
  cyDev: number,
  camX: number,
  camY: number,
  floorY: number,
  worldW: number,
  W: number,
  H: number,
  time: number
): void {
  if (!l.c || l.tw === undefined || l.anchor === undefined) return;
  const p = l.p ?? 0;
  const q = l.q ?? 0;
  const tw = l.tw;
  // layer-x under the screen centre; unique (non-tiled) layers are centred on the middle of the room
  const C = l.tile ? 0 : tw / 2 - (worldW / 2) * p;
  const anchorY = cyDev + ((floorY - camY) * q + (1 - q) * BIAS) * S;
  const topFull = anchorY - l.anchor * S;
  const top = topFull + (l.cy0 ?? 0) * S;
  const h = (l.ch ?? l.th ?? 0) * S;
  if (l.fillAbove && topFull > 0) {
    ctx.fillStyle = l.fillAbove;
    ctx.fillRect(0, 0, W, Math.ceil(topFull) + 1);
  }
  if (l.fillBelow) {
    const bottom = topFull + (l.th ?? 0) * S;
    if (bottom < H) {
      ctx.fillStyle = l.fillBelow;
      ctx.fillRect(0, Math.floor(bottom) - 1, W, H - bottom + 2);
    }
  }
  if (top < H && top + h > 0) {
    const drift = (l.drift ?? 0) * time;
    const x0 = cxDev - (camX * p + C + drift) * S;
    const tWdev = tw * S;
    const k = Math.abs(S - (l.r ?? S)) < 0.01;
    const yy = Math.round(top);
    if (l.tile) {
      let x = x0 - Math.ceil(x0 / tWdev) * tWdev;
      for (; x < W; x += tWdev) {
        if (k) ctx.drawImage(l.c, Math.round(x), yy);
        else ctx.drawImage(l.c, Math.round(x), yy, Math.ceil(tWdev) + 1, Math.round(h));
      }
    } else if (k) ctx.drawImage(l.c, Math.round(x0), yy);
    else ctx.drawImage(l.c, Math.round(x0), yy, Math.round(tWdev), Math.round(h));
  }
  // self-moving clouds baked into the sky layer: two strips drifting at their own speed
  if (l.mv) {
    const a = l.mv.a;
    const b = l.mv.b;
    const sk = S * 0.6;
    const ay = anchorY - 1000 * S;
    const by = anchorY - 760 * S;
    const sa = a.width * sk;
    const sb = b.width * sk;
    let xa = ((-(camX * 0.03 + time * 9) * S) % sa) - sa;
    for (; xa < W; xa += sa) ctx.drawImage(a, Math.round(xa), Math.round(ay), Math.ceil(sa) + 1, Math.round(a.height * sk));
    ctx.globalAlpha = 0.75;
    let xb = ((-(camX * 0.05 + time * 16) * S) % sb) - sb;
    for (; xb < W; xb += sb) ctx.drawImage(b, Math.round(xb), Math.round(by), Math.ceil(sb) + 1, Math.round(b.height * sk));
    ctx.globalAlpha = 1;
  }
}

/** Screen-space backdrop: back 4, middle 3, behind-playfield 2 (cloister wall + depth veil). */
export function drawNocturneV1Background(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  offX: number,
  offY: number,
  viewportW: number,
  viewportH: number,
  zoom: number,
  time: number
): boolean {
  frontReady = false;
  if (!nocturneV1Applies(stage)) return false;
  const t0 = performance.now();
  try {
    const m = ctx.getTransform();
    const dpr = m.a || 1;
    const S = (zoom || 1) * dpr;
    const B = ensureBaked(stage, Math.min(1.3, S));
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const W = Math.ceil(viewportW * dpr);
    const H = Math.ceil(viewportH * dpr);
    const cxDev = (viewportW / 2 + offX) * dpr;
    const cyDev = (viewportH / 2 + offY) * dpr;
    for (const l of B.layers) {
      if (l.veil && l.c && l.y0 !== undefined && l.y1 !== undefined) {
        const ya = cyDev + (stage.floorY + l.y0 - camY) * S;
        const yb = cyDev + (stage.floorY + l.y1 - camY) * S;
        ctx.drawImage(l.c, 0, 0, 4, 1, 0, 0, W, Math.max(0, Math.round(ya)) + 1);
        ctx.drawImage(l.c, 0, Math.round(ya), W, Math.round(yb - ya));
        if (yb < H) ctx.drawImage(l.c, 0, 511, 4, 1, 0, Math.round(yb) - 1, W, H - yb + 2);
        continue;
      }
      if (l.group === 'tiles' || l.group === 'front') continue;
      blitLayer(ctx, l, S, cxDev, cyDev, camX, camY, stage.floorY, stage.worldWidth, W, H, time);
    }
    ctx.restore();
    frontReady = true;
  } catch (err) {
    failed = true;
    console.error('[nocturneV1] backdrop failed, falling back to the previous Nocturne art', err);
    return false;
  }
  stats.bgMs = stats.bgMs * 0.95 + (performance.now() - t0) * 0.05;
  return true;
}

/**
 * Front pass (layers 11 and 12), drawn after sprites inside the world camera, so it is stuck to the
 * world at parallax 1.0 on X and Y. Each prop fades to 50% while a body is behind it.
 */
export function drawNocturneV1Front(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  offX: number,
  offY: number,
  viewportW: number,
  viewportH: number,
  zoom: number,
  time: number
): boolean {
  if (!frontReady || !baked || !nocturneV1Applies(stage)) return false;
  const t0 = performance.now();
  const B = baked;
  ctx.save();
  try {
    ctx.translate(Math.round(viewportW / 2 + offX), Math.round(viewportH / 2 + offY));
    ctx.scale(zoom, zoom);
    ctx.translate(-camX, -camY);
    const halfW = viewportW / 2 / zoom + 300;
    const halfH = viewportH / 2 / zoom + 300;
    // 11 · foreground props
    for (let i = 0; i < B.props.length; i++) {
      const pr = B.props[i];
      if (pr.x + pr.w < camX - halfW || pr.x - pr.w > camX + halfW) continue;
      if (pr.y > camY + halfH || pr.y + pr.h < camY - halfH) continue;
      const x = pr.x - pr.w / 2;
      const a = frontOcclusionAlphaWorldCanvas(FRONT_SLOT.nocturne + (i % 16), pr.c, x, pr.y, pr.w, pr.h);
      ctx.globalAlpha = a;
      ctx.drawImage(pr.c, x, pr.y, pr.w, pr.h);
      if (pr.lan && pr.lanX !== undefined && pr.lanY !== undefined) {
        ctx.save();
        ctx.translate(pr.lanX, pr.lanY);
        ctx.rotate(Math.sin(time * 1.7 + pr.x) * 0.12);
        ctx.drawImage(pr.lan, -30, 0);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    // 12 · weather: low floor fog rolling along the ground, moon-dust motes, bats
    const fl = stage.floorY;
    const fw = B.fog.width;
    ctx.globalAlpha = 0.55;
    let fx = camX - halfW - ((camX - halfW + time * 22) % fw) - fw;
    for (; fx < camX + halfW; fx += fw) ctx.drawImage(B.fog, fx, fl - 150, fw, 200);
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#cbd5e1';
    const span = halfW * 2;
    const vspan = halfH * 2;
    for (let i = 0; i < 36; i++) {
      const px = camX - halfW + ((((i * 211 + time * (10 + (i % 5) * 5)) % span) + span) % span);
      const py = camY - halfH + ((((i * 137 + time * (14 + (i % 3) * 7)) % vspan) + vspan) % vspan);
      const s = i % 4 === 0 ? 3 : 2;
      ctx.fillRect(px, py, s, s);
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < BATS; i++) {
      const sp = 60 + (i % 5) * 18;
      const dir = i % 4 === 0 ? -1 : 1;
      const range = stage.worldWidth + 400;
      const bx = ((((i * 733 + time * sp * dir) % range) + range) % range) - 200;
      if (bx < camX - halfW || bx > camX + halfW) continue;
      const by = 180 + ((i * 97) % 520) + Math.sin(time * 1.3 + i) * 22;
      const fr = B.bats[Math.floor(time * 10 + i) & 3];
      ctx.drawImage(fr, bx - 20 * dir, by, 40 * dir, 26);
    }
  } catch (err) {
    console.error('[nocturneV1] front pass failed', err);
  } finally {
    ctx.restore();
  }
  stats.frontMs = stats.frontMs * 0.95 + (performance.now() - t0) * 0.05;
  stats.frames++;
  return true;
}

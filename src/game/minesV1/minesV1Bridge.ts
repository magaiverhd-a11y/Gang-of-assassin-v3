// Khaz-Vaelor (Stage 9) background v1 bridge: plugs the 12-layer room 1 art into the
// Corrupted Mines raid, the same way Frost Warden v9 plugs in through frostV9Bridge.ts.
// Gameplay data (platforms, collision, enemies, exits) is untouched. Only room 1
// (Ironspine Foothills & Mine Mouth) uses it; every other mines room keeps its legacy art.
import { getMinesV1Art } from './minesV1Art.js';
import type { Platform, StageDef } from '../types';
import { FRONT_SLOT, frontOcclusionAlphaWorld } from '../frontOcclusion';
import { getBgVersion } from '../bgVersionChoice';

interface MinesCam {
  x: number;
  y: number;
  zoom: number;
  ox: number;
  oy: number;
  vw: number;
  vh: number;
  t: number;
  base: number;
  bs: number;
  lo: boolean;
}

let active = false;
let failed = false;
let loadedKey = '';
const perf = { back: 0, front: 0, world: 0, n: 0 };
const cam: MinesCam = { x: 0, y: 0, zoom: 1, ox: 0, oy: 0, vw: 960, vh: 540, t: 0, base: 1, bs: 1, lo: false };

/** Room 1 of the mines raid only. */
export function minesV1Applies(stage: StageDef): boolean {
  return stage.raidId === 'dwarven_mines' && stage.environment === 'dwarven_mines' && !stage.isCamp && (stage.roomNumber ?? 0) === 1;
}

/** Set once per frame by the renderer. */
// ?minesBg=0 forces the old art, ?minesBg=1 the new art, for this session (overrides the stored choice).
const urlFlag = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('minesBg') : null;
function wantsNew(): boolean {
  if (urlFlag === '0') return false;
  if (urlFlag === '1') return true;
  return getBgVersion('dwarven_mines') === 'new';
}
// The room the renderer drew last frame (with either art). When NEW is switched on in a room that is
// already running, the layers are baked a few ms per frame while the old art keeps drawing: no hitch.
let lastRoomKey = '';
let roomKeyNow = '';
let flipBaking = false;
export function setMinesV1Active(on: boolean, stage: StageDef): boolean {
  lastRoomKey = roomKeyNow;
  roomKeyNow = stage.isCamp ? 'camp' : `${stage.raidId}:${stage.index}:${stage.roomNumber ?? 0}`;
  active = on && !failed && minesV1Applies(stage) && wantsNew();
  if (!active) flipBaking = false;
  return active;
}
export function isMinesV1Active(): boolean {
  return active;
}

function baseScale(ctx: CanvasRenderingContext2D): number {
  try {
    const m = ctx.getTransform();
    return Math.max(0.5, Math.min(3, Math.hypot(m.a, m.b) || 1));
  } catch {
    return 1;
  }
}

/** Layers 1-9 (sky to depth veil) in screen space. Returns false to fall back to the legacy parallax. */
export function drawMinesV1Background(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  platforms: Platform[],
  camX: number,
  camY: number,
  camOffsetX: number,
  camOffsetY: number,
  viewportW: number,
  viewportH: number,
  time: number,
  zoom: number
): boolean {
  if (!active) return false;
  try {
    const art = getMinesV1Art();
    const base = baseScale(ctx);
    cam.x = camX;
    cam.y = camY;
    cam.zoom = zoom || 1;
    cam.ox = camOffsetX;
    cam.oy = camOffsetY;
    cam.vw = viewportW;
    cam.vh = viewportH;
    cam.t = time;
    // Dense screens compose layers 1-9 at 1 px per CSS px (see drawBack), so tiles always blit 1:1.
    cam.lo = base > 1.01;
    cam.base = cam.lo ? 1 : base;
    cam.bs = cam.zoom * cam.base;
    const key = `${stage.raidId}:${stage.index}:${stage.roomNumber ?? 0}`;
    if (key !== loadedKey || !art.loaded()) {
      // Entering the room: bake everything now (room load). Flipping to NEW mid-room: bake over a few frames.
      flipBaking = key === lastRoomKey;
      art.load(stage, platforms, cam, flipBaking);
      loadedKey = key;
    }
    if (flipBaking || !art.ready(cam)) {
      const t0 = performance.now();
      const done = art.prepare(cam, 6) === true;
      perf.back += performance.now() - t0;
      if (!done) return false; // the old art draws this frame
      flipBaking = false;
    }
    const t0 = performance.now();
    const ok = art.drawBack(ctx, cam) === true;
    perf.back += performance.now() - t0;
    perf.n++;
    return ok;
  } catch (err) {
    failed = true;
    active = false;
    console.error('[minesV1] backdrop failed, falling back to the legacy Corrupted Mines art', err);
    return false;
  }
}

/** Tiles-layer extras (portal frame, exit sign, trail sign). Call inside the world transform, before platforms. */
export function drawMinesV1WorldBack(ctx: CanvasRenderingContext2D, time: number): void {
  if (!active) return;
  try {
    const t0 = performance.now();
    getMinesV1Art().drawWorldBack(ctx, time);
    perf.world += performance.now() - t0;
  } catch (err) {
    console.error('[minesV1] world pass failed', err);
  }
}

/** Front layers 11-12. Call inside the world transform after every body, once beginFrontOcclusion ran. */
export function drawMinesV1Front(ctx: CanvasRenderingContext2D, camX: number, camY: number, zoom: number, time: number): void {
  if (!active) return;
  try {
    cam.x = camX;
    cam.y = camY;
    cam.zoom = zoom || 1;
    cam.t = time;
    const t0 = performance.now();
    getMinesV1Art().drawFront(ctx, cam, frontOcclusionAlphaWorld, FRONT_SLOT.mines);
    perf.front += performance.now() - t0;
  } catch (err) {
    console.error('[minesV1] front pass failed', err);
  }
}

/** Test hooks (?debug): layer list, per-layer toggle, bake stats. */
export function minesV1Debug(): {
  layers: unknown;
  setLayerOn: (i: number, on: boolean) => void;
  stats: () => unknown;
  perf: () => { back: number; front: number; world: number; n: number };
  resetPerf: () => void;
} {
  const art = getMinesV1Art();
  return {
    layers: art.layerList(),
    setLayerOn: art.setLayerOn,
    stats: art.stats,
    perf: () => ({ back: perf.back / Math.max(1, perf.n), front: perf.front / Math.max(1, perf.n), world: perf.world / Math.max(1, perf.n), n: perf.n }),
    resetPerf: () => {
      perf.back = perf.front = perf.world = 0;
      perf.n = 0;
    },
  };
}

if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug')) {
  (window as unknown as { __minesV1?: typeof minesV1Debug }).__minesV1 = minesV1Debug;
}

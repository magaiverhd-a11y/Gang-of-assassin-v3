// Frostwarden v9 art bridge: plugs the v9 frost map (5 stages of SotN-style parallax + pixel tiles)
// into the Frostwarden Citadel raid. Gameplay data (platform rects, collision, enemies, bosses) is untouched;
// this only changes how the backdrop and the platform surfaces are drawn.
import { getFrostV9Art } from './frostV9Art.js';
import type { Platform, StageDef } from '../types';
import { drawFrostV12Backdrop } from '../frostV12/frostV12Render';
import { frostV12Meta } from '../frostV12/frostLayoutV12';
import { FRONT_SLOT, frontLayerShiftY, frontOcclusionAlpha, frontTileSlot } from '../frontOcclusion';

let active = false;
let loadedStage = -1;
let lastTime = -1;
let failed = false;
let frontHooked = false;
let frontReady = false;
let savedCamUnits = 0;
let savedDt = 0;
let savedTime = 0;
let savedFbg = NaN;
let savedV11 = false;

function hookFrontFade(art: { setFrontFade?: (alphaFn: typeof frontOcclusionAlpha, slotFn: typeof frontTileSlot, base: number) => void }): void {
  if (frontHooked || typeof art.setFrontFade !== 'function') return;
  art.setFrontFade(frontOcclusionAlpha, frontTileSlot, FRONT_SLOT.frostV9);
  frontHooked = true;
}

/** v9 stage (0..4) for a Frostwarden room, or -1 if this stage is not part of the Frostwarden map. */
export function frostV9StageIndex(stage: StageDef): number {
  if (stage.raidId !== 'frost_wardens' || stage.environment !== 'frost' || stage.isCamp) return -1;
  if (stage.isBigBossRoom) return 4;
  return Math.max(0, Math.min(3, (stage.roomNumber || 1) - 1));
}

/** Set once per frame by the renderer: is the v9 art on for the stage being drawn? */
export function setFrostV9Active(on: boolean, stage: StageDef): boolean {
  active = on && !failed && frostV9StageIndex(stage) >= 0;
  return active;
}
export function isFrostV9Active(): boolean {
  return active;
}

/** Draws the v9 parallax backdrop for the current Frostwarden room in screen space. Returns false to fall back. */
export function drawFrostV9Background(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number,
  zoom: number,
  camY: number = NaN,
  camOffsetY: number = 0,
  bgV11: boolean = false
): boolean {
  frontReady = false;
  if (!active) return false;
  const idx = frostV9StageIndex(stage);
  if (idx < 0) return false;
  try {
    const art = getFrostV9Art();
    if (loadedStage !== idx) {
      art.load(idx);
      loadedStage = idx;
    }
    const dt = lastTime < 0 ? 1 / 60 : Math.max(0, Math.min(0.05, time - lastTime));
    lastTime = time;
    const s = Math.max(viewportW / art.LW, viewportH / art.LH);
    // mockup camera units: a par-1 layer moves cam*1.5 internal px; match it to world scroll on screen
    const camUnits = (camX * (zoom || 1)) / (1.5 * s);
    const floorScreenY = viewportH / 2 + camOffsetY + ((stage.floorY ?? camY) - camY) * (zoom || 1);
    const oy = (viewportH - art.LH * s) / 2;
    const fbg = (floorScreenY - oy) / s;
    ctx.save();
    const paintV11 = () => {
      art.renderV11(ctx, camUnits, time, dt, viewportW, viewportH, fbg);
    };
    if (frostV12Meta(stage) && Number.isFinite(camY)) {
      // Layout v12 still extends the backdrop for taller/deeper floors. The painting itself is v11
      // (raised backdrop, snow banks, zoomed-out distance) whenever that renderer exists.
      drawFrostV12Backdrop(
        ctx,
        stage,
        () => {
          if (bgV11 && typeof art.renderV11 === 'function') paintV11();
          else art.render(ctx, camUnits, time, dt, viewportW, viewportH);
        },
        camX,
        camY,
        viewportW,
        viewportH,
        zoom,
        time
      );
    } else if (bgV11 && Number.isFinite(camY) && typeof art.renderV11 === 'function') {
      paintV11();
    } else {
      art.render(ctx, camUnits, time, dt, viewportW, viewportH);
    }
    ctx.restore();
    savedCamUnits = camUnits;
    savedDt = dt;
    savedTime = time;
    savedFbg = fbg;
    savedV11 = bgV11 && Number.isFinite(camY);
    frontReady = true;
    hookFrontFade(art);
    return true;
  } catch (err) {
    failed = true;
    active = false;
    frontReady = false;
    console.error('[frostV9] backdrop failed, falling back to the previous Frostwarden art', err);
    return false;
  }
}

/**
 * Front pass for layers marked `front: true`, `par > 1`, or named "Front …".
 * Drawn after sprites, stuck to the floor (parallax 1). The v11 path already
 * places layers from the floor. Older v9 art is shifted onto the floor here.
 * Returns false when the stage has no front layers.
 */
export function drawFrostV9Front(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  _camX: number,
  viewportW: number,
  viewportH: number,
  _time: number,
  _zoom: number,
  _camY: number = NaN,
  _camOffsetY: number = 0,
  _bgV11: boolean = false
): boolean {
  if (!active || !frontReady || frostV9StageIndex(stage) !== loadedStage) return false;
  ctx.save();
  try {
    const art = getFrostV9Art();
    hookFrontFade(art);
    if (!savedV11) ctx.translate(0, frontLayerShiftY());
    if (savedV11 && typeof art.renderFrontV11 === 'function') {
      return art.renderFrontV11(ctx, savedCamUnits, savedTime, savedDt, viewportW, viewportH, savedFbg) === true;
    }
    if (typeof art.renderFront === 'function') {
      return art.renderFront(ctx, savedCamUnits, savedTime, savedDt, viewportW, viewportH) === true;
    }
    return false;
  } catch (err) {
    console.error('[frostV9] front pass failed', err);
    return false;
  } finally {
    ctx.restore();
  }
}

// ---------- platform surfaces with the v9 pixel tile sets ----------
const TILE = 32; // one 16px v9 tile drawn at 2x in world space
const KEEP_ORIGINAL = new Set(['frost_gale_spire', 'frost_glacier_slide', 'bounce_cap', 'wind_pad', 'cyber_jump_pad']);

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function thinRows(idx: number, h: number): string[] {
  switch (idx) {
    case 0: return ['t', 'ub'];
    case 1: return ['it', 'ub'];
    case 2: return ['t', 'kb'];
    case 3: return ['t', 'st'];
    default: return h % 3 === 0 ? ['fl'] : ['ss', 'ub'];
  }
}

/** Draws a platform with the stage's v9 tiles. Returns false when the original renderer should draw it.
 *  Each platform is pre-rendered once into its own canvas (cached per stage + platform size), then blitted. */
const platCache = new Map<string, HTMLCanvasElement | null>();
export function drawFrostV9Platform(ctx: CanvasRenderingContext2D, p: Platform, stage: StageDef): boolean {
  if (!active) return false;
  const idx = frostV9StageIndex(stage);
  if (idx < 0) return false;
  if (p.crumbling || (p.style && KEEP_ORIGINAL.has(p.style))) return false;
  if (p.x < 0 || p.x >= stage.worldWidth) return false; // invisible boundary walls
  const key = `${idx}|${p.id}|${p.w}|${p.h}|${p.style}|${p.oneWay ? 1 : 0}`;
  let c = platCache.get(key);
  if (c === undefined) {
    c = bakePlatform(p, idx);
    platCache.set(key, c);
  }
  if (!c) return false;
  ctx.drawImage(c, Math.round(p.x), Math.round(p.y));
  return true;
}

function bakePlatform(p: Platform, idx: number): HTMLCanvasElement | null {
  try {
    const art = getFrostV9Art();
    // v14: floor 5 (frozen lake / boss arena) uses the clean s6 ice palette (same colours, no red dots inside the slabs)
    const pal = idx === 4 && art.pal('s6') ? 's6' : 's' + (idx + 1);
    const nv: number = (art.pal(pal) && art.pal(pal).nv) || 12;
    const h0 = hashStr(p.id || `${p.w},${p.h}`);
    const V = (c: number, r: number) => (Math.imul(h0 ^ (c * 374761393), 668265263) ^ (r * 2246822519)) >>> 0;
    const cols = Math.max(1, Math.round(p.w / TILE));
    const tw = p.w / cols;
    const thin = p.oneWay || p.h <= 30;
    const rows = thin ? thinRows(idx, h0) : [];
    const W = Math.ceil(p.w) + 1;
    const H = thin ? rows.length * TILE : Math.ceil(p.h);
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, W);
    cv.height = Math.max(1, H);
    const ctx = cv.getContext('2d');
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = false;
    if (thin) {
      for (let c = 0; c < cols; c++) {
        const l = c === 0, r = c === cols - 1;
        rows.forEach((k, j) => {
          const kind = k === 'ub' || k === 'kb' || k === 'st' ? k + (l ? 'l' : r ? 'r' : '') : k + (l ? 'l' : '') + (r ? 'r' : '');
          ctx.drawImage(art.tile(pal, kind, V(c, j) % nv), Math.round(c * tw), j * TILE, Math.ceil(tw), TILE);
        });
      }
    } else {
      const lake = idx === 4 && p.style === 'boss_floor';
      const rowsN = Math.max(1, Math.ceil(p.h / TILE));
      for (let rI = 0; rI < rowsN; rI++) {
        for (let c = 0; c < cols; c++) {
          const ed = (c === 0 ? 'l' : '') + (c === cols - 1 ? 'r' : '');
          const d = Math.min(2, rI);
          if (lake && rI >= 2) continue; // deep lake: smooth dark ice instead of busy tiles
          let kind: string;
          if (rI === 0) kind = (lake ? 'lk' : 't') + ed;
          else kind = lake ? 'lf' + ed + Math.max(0, d - 1) : (ed || 'f') + d;
          ctx.drawImage(art.tile(pal, kind, V(c, rI) % nv), Math.round(c * tw), rI * TILE, Math.ceil(tw), TILE);
        }
      }
      if (lake && rowsN > 2) {
        const lg = ctx.createLinearGradient(0, 2 * TILE, 0, H);
        lg.addColorStop(0, '#1a2d4a');
        lg.addColorStop(0.35, '#0b1528');
        lg.addColorStop(1, '#03050c');
        ctx.fillStyle = lg;
        ctx.fillRect(0, 2 * TILE, W, H);
      }
      // deep blocks fade into darkness below the walkable surface (depth + hides tile repetition)
      if (p.h > 3 * TILE) {
        const g = ctx.createLinearGradient(0, 2.5 * TILE, 0, Math.min(p.h, 8 * TILE));
        g.addColorStop(0, 'rgba(2,3,10,0)');
        g.addColorStop(1, 'rgba(2,3,10,0.78)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 2.5 * TILE, W, H);
      }
    }
    return cv;
  } catch (err) {
    console.error('[frostV9] tile bake failed', err);
    return null;
  }
}

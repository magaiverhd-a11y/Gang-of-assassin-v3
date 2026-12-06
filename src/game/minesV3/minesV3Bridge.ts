// Khaz-Vaelor mines v3 art bridge. Swaps backdrop, front layers, and tiles for rooms
// marked minesV3 (the new Corrupted Mines maps). Legacy rooms leave minesV3 unset and
// keep the previous renderer. Gameplay (collision rects, enemies, bosses) stays on the stage.
import { getMinesV3Art } from './minesV3Art.js';
import type { StageDef } from '../types';

let active = false;

export function minesV3Index(stage: StageDef): number {
  if (!stage.minesV3 || stage.raidId !== 'dwarven_mines' || stage.isCamp) return -1;
  const n = stage.roomNumber || 1;
  return Math.max(0, Math.min(8, n - 1));
}

export function setMinesV3Active(stage: StageDef): boolean {
  active = minesV3Index(stage) >= 0;
  return active;
}

export function isMinesV3Active(): boolean {
  return active;
}

function viewOf(ctx: CanvasRenderingContext2D, vw: number, vh: number, zoom: number, readDpr: boolean) {
  const raw = readDpr ? ctx.getTransform().a : 1;
  const dpr = raw > 0.2 && raw < 8 ? raw : 1;
  const art = getMinesV3Art();
  art.setView(ctx, vw, vh, zoom, dpr);
  return art;
}

/** Screen-space backdrop (layers behind the playfield). Returns false to fall back. */
export function drawMinesV3Background(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  viewportW: number,
  viewportH: number,
  zoom: number,
  time: number
): boolean {
  if (!active) return false;
  const idx = minesV3Index(stage);
  if (idx < 0) return false;
  try {
    const art = viewOf(ctx, viewportW, viewportH, zoom, true);
    ctx.save();
    try {
      art.renderPass('back', idx, camX, camY, time);
    } finally {
      ctx.restore();
    }
    return true;
  } catch (err) {
    console.error('[minesV3] backdrop failed this frame', err);
    return false;
  }
}

/** Layers drawn over the player (front chains/boughs plus weather). */
export function drawMinesV3Front(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  viewportW: number,
  viewportH: number,
  zoom: number,
  time: number
): void {
  if (!active) return;
  const idx = minesV3Index(stage);
  if (idx < 0) return;
  try {
    const art = viewOf(ctx, viewportW, viewportH, zoom, true);
    ctx.save();
    try {
      art.renderPass('front', idx, camX, camY, time);
    } finally {
      ctx.restore();
    }
  } catch (err) {
    console.error('[minesV3] front layers failed this frame', err);
  }
}

/** Tiles in world space. Call once per frame while the world camera transform is active. */
export function drawMinesV3Playfield(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  viewportW: number,
  viewportH: number,
  zoom: number,
  time: number
): void {
  if (!active) return;
  const idx = minesV3Index(stage);
  if (idx < 0) return;
  try {
    // World camera transform is already on the context. Do not read its scale as the
    // screen pixel ratio, and do not setTransform — that would drop the tiles off the camera.
    const art = viewOf(ctx, viewportW, viewportH, zoom, false);
    art.drawPlayfield(ctx, idx, camX, camY, time);
  } catch (err) {
    console.error('[minesV3] tiles failed this frame', err);
  }
}

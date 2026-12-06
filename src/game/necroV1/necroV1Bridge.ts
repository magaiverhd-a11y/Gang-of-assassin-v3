// Weeping Necropolis bg bridge (v3: all 5 rooms; room 1 has the approved Wailing Belfry next-area cue).
// Same wiring idea as frostV9Bridge: a screen-space backdrop behind the existing tiles, and a front pass
// after sprites. Gameplay data (platforms, collision, enemies, bosses) is untouched.
// 12 layers: back 4 · middle 3 · behind playfield 2 (incl. depth veil) · tiles 1 (existing) · front 2.
import { getNecroV1Art } from './necroV1Art.js';
import type { StageDef } from '../types';
import { FRONT_SLOT, frontOcclusionAlphaWorldCanvas, frontTileSlot } from '../frontOcclusion';
import { getEffectiveBgVersion } from '../bgVersionChoice';

let active = false;
let failed = false;
let frontReady = false;

export function necroV1Applies(stage: StageDef): boolean {
  // 'old' (Background: OLD on the raid selection screen, in-game button, or ?bg=old) = the game's old art, exactly as main draws it.
  const room = stage.roomNumber ?? 1;
  return stage.raidId === 'weeping_necropolis' && getEffectiveBgVersion('weeping_necropolis') === 'new' && !stage.isCamp && room >= 1 && room <= 5;
}

/** Set once per frame by the renderer. */
export function setNecroV1Active(stage: StageDef): boolean {
  const was = active;
  active = !failed && necroV1Applies(stage);
  // Left the Necropolis (camp / other raid): free the baked bitmaps. A flip to OLD inside a Necropolis room keeps
  // them (not drawn) so flipping back to NEW is instant instead of re-baking (~150 ms hitch).
  if (was && !active && (stage.raidId !== 'weeping_necropolis' || stage.isCamp)) getNecroV1Art().unload();
  if (active && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug')) {
    (window as unknown as { __necroV1Art?: unknown }).__necroV1Art = getNecroV1Art();
  }
  return active;
}
export function isNecroV1Active(): boolean {
  return active;
}

function floorScreenY(stage: StageDef, viewportH: number, zoom: number, camY: number, camOffsetY: number): number {
  return viewportH / 2 + camOffsetY + (stage.floorY - camY) * (zoom || 1);
}

/** Back + middle + behind-playfield layers (1-9). Returns false to fall back to the old necropolis parallax. */
export function drawNecroV1Background(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  camOffsetY: number,
  viewportW: number,
  viewportH: number,
  time: number,
  zoom: number
): boolean {
  frontReady = false;
  if (!active) return false;
  try {
    ctx.save();
    getNecroV1Art().render(ctx, { camX, zoom: zoom || 1, floorScreenY: floorScreenY(stage, viewportH, zoom, camY, camOffsetY), vw: viewportW, vh: viewportH, time, worldW: stage.worldWidth, room: stage.roomNumber ?? 1 });
    ctx.restore();
    frontReady = true;
    return true;
  } catch (err) {
    ctx.restore();
    failed = true;
    active = false;
    console.error('[necroV1] backdrop failed, falling back to the previous necropolis art', err);
    return false;
  }
}

/** Front layers (11-12), after sprites. Stuck to the world (parallax 1.0 X and Y); props fade to 50% via frontOcclusion. */
export function drawNecroV1Front(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  camOffsetX: number,
  camOffsetY: number,
  viewportW: number,
  viewportH: number,
  time: number,
  zoom: number
): boolean {
  if (!active || !frontReady) return false;
  ctx.save();
  try {
    return getNecroV1Art().renderFront(ctx, {
      stage,
      camX,
      camY,
      zoom: zoom || 1,
      originX: viewportW / 2 + camOffsetX,
      originY: viewportH / 2 + camOffsetY,
      vw: viewportW,
      vh: viewportH,
      time,
      fadeFn: frontOcclusionAlphaWorldCanvas,
      slotFn: frontTileSlot,
      slotBase: FRONT_SLOT.necropolis,
    }) === true;
  } catch (err) {
    console.error('[necroV1] front pass failed', err);
    return false;
  } finally {
    ctx.restore();
  }
}

// Brimstone Sanctum v1 art bridge (Stage 4 · Volcanic Core). Same pattern as frostV9Bridge.ts:
// plugs a 12-layer SotN-style backdrop + world-stuck front layers into the Brimstone raid.
// Gameplay data (platforms, collision, enemies, bosses) is untouched; the game's own tiles stay as they are.
// v1 covers ROOM 1 only (Crater Rim & Basalt Fissure); other rooms keep the old art until Magaiver approves the look.
import { getBrimstoneV1Art } from './brimstoneV1Art.js';
import type { StageDef } from '../types';
import { FRONT_SLOT, frontOcclusionAlphaWorld } from '../frontOcclusion';
import { getBgVersion, getBgVersionStamp } from '../bgVersionChoice';

type Art = ReturnType<typeof getBrimstoneV1Art>;
let active = false;
let failed = false;
let backReady = false;

/** Brimstone v1 room index for a stage, or -1 when this room still uses the old art. */
export function brimstoneV1RoomIndex(stage: StageDef): number {
  if (stage.raidId !== 'brimstone_sanctum' || stage.isCamp || stage.isBigBossRoom) return -1;
  return (stage.roomNumber || 1) === 1 ? 0 : -1;
}

/** Set once per frame by the renderer. */
let choiceStage: StageDef | null = null;
let choiceNew = true;
let choiceStamp = -1;
export function setBrimstoneV1Active(on: boolean, stage: StageDef): boolean {
  // 'old' (chosen on the raid selection screen) = the game's previous art, exactly as main draws it.
  // Read once per room load, not every frame.
  const st = getBgVersionStamp();
  if (stage !== choiceStage || st !== choiceStamp) { // re-read on room change or when the NEW/OLD button is used (live swap)
    choiceStage = stage;
    choiceStamp = st;
    choiceNew = getBgVersion('brimstone_sanctum') === 'new';
    if (typeof window !== 'undefined') (window as unknown as { __brimstoneV1Choice?: string }).__brimstoneV1Choice = choiceNew ? 'new' : 'old';
  }
  active = on && !failed && brimstoneV1RoomIndex(stage) >= 0 && choiceNew;
  if (!active) backReady = false;
  return active;
}
export function isBrimstoneV1Active(): boolean {
  return active;
}

function art(): Art {
  const a = getBrimstoneV1Art();
  if (typeof window !== 'undefined') (window as unknown as { __brimstoneV1?: Art }).__brimstoneV1 = a;
  return a;
}

/** Layers 1-9 (back 4, middle 3, back bank, depth veil) in screen space. Returns false to fall back to the old art. */
export function drawBrimstoneV1Background(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  zoom: number,
  camOffsetY: number,
  viewportW: number,
  viewportH: number,
  time: number
): boolean {
  backReady = false;
  if (!active) return false;
  ctx.save();
  try {
    backReady = art().render(ctx, stage, camX, camY, zoom || 1, camOffsetY || 0, viewportW, viewportH, time) === true;
    return backReady;
  } catch (err) {
    failed = true;
    active = false;
    console.error('[brimstoneV1] backdrop failed, falling back to the previous Brimstone art', err);
    return false;
  } finally {
    ctx.restore();
  }
}

/**
 * Layers 11-12 (foreground props + weather), drawn after sprites in WORLD space, parallax 1.0 on X and Y
 * (stuck to the world like the floor). Each prop fades to 50% via frontOcclusion while a body is behind it.
 */
export function drawBrimstoneV1Front(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  zoom: number,
  originX: number,
  originY: number,
  viewportW: number,
  viewportH: number,
  time: number
): boolean {
  if (!active || !backReady) return false;
  ctx.save();
  try {
    ctx.translate(Math.round(originX), Math.round(originY));
    ctx.scale(zoom, zoom);
    ctx.translate(-camX, -camY);
    return art().renderFrontWorld(ctx, stage, camX, camY, zoom, viewportW, viewportH, time, frontOcclusionAlphaWorld, FRONT_SLOT.brimstone) === true;
  } catch (err) {
    console.error('[brimstoneV1] front pass failed', err);
    return false;
  } finally {
    ctx.restore();
  }
}

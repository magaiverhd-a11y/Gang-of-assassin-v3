// Hooks the baked Neo-Tokyo stage into the renderer and the mover tick.
import type { Platform, StageDef } from '../types';
import { currentNeoGfx, drawNeoBack, drawNeoFront, drawNeoPlayfield, getNeoGfx, neoCopyStats } from './neoTokyoArt';
import { neoMapForStage } from './neoTokyoStage';

export function isNeoTokyoStage(stage: StageDef): boolean {
  return neoMapForStage(stage) != null;
}

export function drawNeoTokyoBackground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  viewportW: number,
  viewportH: number,
  time: number,
  zoom: number,
  originX: number,
  originY: number
): boolean {
  const map = neoMapForStage(stage);
  if (!map) return false;
  try {
    const g = getNeoGfx(map, viewportW, viewportH);
    drawNeoBack(ctx, g, camX, camY, viewportW, viewportH, zoom, originX, originY, time);
    return true;
  } catch (err) {
    console.error('[neo-tokyo] backdrop failed', err);
    return false;
  }
}

export function drawNeoTokyoPlayfield(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number,
  camX: number,
  camY: number,
  viewportW: number,
  viewportH: number,
  zoom: number,
  originX: number,
  originY: number
): boolean {
  const map = neoMapForStage(stage);
  if (!map) return false;
  try {
    const g = currentNeoGfx(map);
    drawNeoPlayfield(ctx, g, time, camX, camY, viewportW, viewportH, zoom, originX, originY);
    return true;
  } catch (err) {
    console.error('[neo-tokyo] playfield failed', err);
    return false;
  }
}

export function drawNeoTokyoFront(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  camY: number,
  viewportW: number,
  viewportH: number,
  time: number,
  zoom: number,
  originX: number,
  originY: number
): void {
  const map = neoMapForStage(stage);
  if (!map) return;
  try {
    const g = getNeoGfx(map, viewportW, viewportH);
    drawNeoFront(ctx, g, camX, camY, viewportW, viewportH, zoom, originX, originY, time);
  } catch (err) {
    console.error('[neo-tokyo] front failed', err);
  }
}

interface Rider {
  x: number;
  y: number;
  onGround?: boolean;
  dead?: boolean;
}

/** Move gondolas, elevators, maglev cars, and cargo lifts. Riders already standing on them move with the car. */
export function tickNeoTokyoMovers(platforms: Platform[], player: Rider, enemies: Rider[], time: number): void {
  for (let i = 0; i < platforms.length; i++) {
    const p = platforms[i];
    const m = p.neoMove;
    if (!m) continue;
    const oldX = p.x;
    const oldY = p.y;
    const span = Math.abs(m.b - m.a);
    const dur = Math.max(0.05, span / Math.max(1, m.speed));
    const cyc = 2 * (dur + m.pause);
    let tt = time % cyc;
    if (tt < 0) tt += cyc;
    let f: number;
    if (tt < m.pause) f = 0;
    else if (tt < m.pause + dur) f = (tt - m.pause) / dur;
    else if (tt < 2 * m.pause + dur) f = 1;
    else f = 1 - (tt - 2 * m.pause - dur) / dur;
    const s = f * f * (3 - 2 * f);
    const nv = m.a + (m.b - m.a) * s;
    if (m.axis === 'x') p.x = nv;
    else p.y = nv;
    const dx = p.x - oldX;
    const dy = p.y - oldY;
    if (dx === 0 && dy === 0) continue;
    if (player.onGround && feetOn(player.x, player.y, oldX, oldY, p.w)) {
      player.x += dx;
      player.y += dy;
    }
    for (let e = 0; e < enemies.length; e++) {
      const foe = enemies[e];
      if (foe.dead) continue;
      if (feetOn(foe.x, foe.y, oldX, oldY, p.w)) {
        foe.x += dx;
        foe.y += dy;
      }
    }
  }
}

export function readNeoCopyStats(): { px: number; n: number } {
  return neoCopyStats();
}

function feetOn(x: number, y: number, platX: number, platY: number, platW: number): boolean {
  return x > platX - 4 && x < platX + platW + 4 && y >= platY - 8 && y <= platY + 14;
}

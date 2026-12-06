/**
 * Infinite Trash Tower · procedural floor generator.
 *
 * Each floor is stitched from random CHUNKS cut out of random old rooms (their platforms keep their
 * own tile styles, so tiles from different maps sit side by side), on top of one random old
 * background, and filled with random creatures from trashPool.ts.
 *
 * Completable by construction:
 *  - a continuous solid ground strip runs from the spawn to the exit door (no pits, no walls);
 *  - every borrowed platform becomes one-way (jump up through it, never blocks the path);
 *  - nothing below the ground line is borrowed, and tall walls/pillars are skipped;
 *  - every floor ends in a flat boss arena; the boss death opens the exit door
 *    (the game's existing boss-door behaviour).
 */
import { buildEnemies, type EnemySpawn } from '../level';
import type { EnemyType, Facing, Interactable, Platform, StageDef, TorchProp } from '../types';
import { getTrashCreatures, getTrashRooms, TRASH_BG_EXCLUDE, type TrashCreatureEntry } from './trashPool';

export const TRASH_BOSS_EVERY = 5;
const CHUNK_W = 820;
const START_W = 520;
const ARENA_W = 1180;
const MAX_LIFT = 780; // how far above the ground borrowed platforms may sit
const MAX_PLATFORM_H = 70;

/** Small deterministic RNG so a floor can be rebuilt from its seed. */
export function trashRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = <T,>(rng: () => number, list: T[]): T => list[Math.floor(rng() * list.length) % list.length];

const UNSAFE_GROUND = /sap|magma|current|conveyor|bog|spike|wall|pad|geyser|vent|slide|pillar|grate|belt|cannon|spring|catapult|chute|icicle|glitch|phase|fragile|tide|net|lift|ramp|draft|drum|rail|pod|bounce|billboard|ac_unit|chandelier|fount|basin|rigging|nest|hanging|falling|smashed|altar|hoard|helm/;

function safeGroundStyle(style: Platform['style'] | undefined): Platform['style'] {
  if (!style || UNSAFE_GROUND.test(style)) return 'stone';
  return style;
}

/** The style of the solid floor under x in a source room (falls back to stone). */
function groundStyleAt(room: StageDef, x: number): Platform['style'] {
  let best: Platform | null = null;
  for (const p of room.platforms) {
    if (p.oneWay || p.x > x || p.x + p.w < x) continue;
    if (Math.abs(p.y - room.floorY) > 140 || p.h < 30) continue;
    if (!best || Math.abs(p.y - room.floorY) < Math.abs(best.y - room.floorY)) best = p;
  }
  return safeGroundStyle(best?.style);
}

export interface TrashFloorMeta {
  floor: number;
  isBossFloor: boolean;
  backgroundFrom: string;
  chunksFrom: string[];
  bossType: EnemyType;
  bossTier: 'miniboss' | 'boss';
  creatures: EnemyType[];
}

export interface TrashFloorStage extends StageDef {
  trashMeta: TrashFloorMeta;
}

function placeOn(
  rng: () => number,
  spots: Array<{ x: number; y: number; w: number }>
): { x: number; y: number; r: number } {
  const s = pick(rng, spots);
  const margin = Math.min(60, s.w * 0.25);
  const x = s.x + margin + rng() * Math.max(1, s.w - margin * 2);
  return { x: Math.round(Math.max(700, x)), y: s.y, r: Math.max(40, Math.min(150, s.w / 2 - 20)) };
}

export function generateTrashFloor(floor: number, runSeed: number): TrashFloorStage {
  const rng = trashRng(runSeed * 7919 + floor * 104729);
  const rooms = getTrashRooms();
  const normalRooms = rooms.filter((r) => !r.room.isBigBossRoom && !r.room.isBossGauntletRoom && r.room.bossZoneStartX > CHUNK_W + 600);
  const isBossFloor = floor % TRASH_BOSS_EVERY === 0;

  // 1) Background: one random old room (its raidId + environment pick the 12-layer art).
  const bgRooms = normalRooms.filter((r) => !TRASH_BG_EXCLUDE.includes(r.map.raidId));
  const bg = pick(rng, bgRooms.length > 0 ? bgRooms : normalRooms);
  const floorY = bg.room.floorY;
  const worldHeight = Math.max(bg.room.worldHeight, floorY + 260);

  // 2) Chunks from random rooms of random maps.
  const chunkCount = 4 + Math.min(2, Math.floor(floor / 6)) + (rng() < 0.5 ? 0 : 1);
  const platforms: Platform[] = [];
  const spots: Array<{ x: number; y: number; w: number }> = [];
  const torches: TorchProp[] = [];
  const chunksFrom: string[] = [];
  let cursor = START_W;
  const groundH = worldHeight - floorY + 40;

  platforms.push({ id: 'tt-start', x: 0, y: floorY, w: START_W, h: groundH, style: groundStyleAt(bg.room, 200) });
  spots.push({ x: 260, y: floorY, w: START_W - 260 });
  torches.push({ x: 160, y: floorY - 105, phase: rng() * 3 });

  for (let c = 0; c < chunkCount; c++) {
    const src = pick(rng, normalRooms);
    const room = src.room;
    const sx = Math.round(300 + rng() * Math.max(1, room.bossZoneStartX - CHUNK_W - 400));
    const dx = cursor - sx;
    const dy = floorY - room.floorY;
    chunksFrom.push(`${src.map.raidId} r${room.roomNumber} x${sx}`);
    platforms.push({
      id: `tt-g${c}`,
      x: cursor,
      y: floorY,
      w: CHUNK_W,
      h: groundH,
      style: groundStyleAt(room, sx + CHUNK_W / 2),
    });
    spots.push({ x: cursor, y: floorY, w: CHUNK_W });
    for (const p of room.platforms) {
      if (p.id.startsWith('wall-')) continue;
      const top = p.y;
      if (top > room.floorY - 70 || top < room.floorY - MAX_LIFT) continue; // only above the ground line
      if (!p.oneWay && p.h > 260) continue; // tall walls / pillars would block the path
      if (p.style === 'pillar' || (p.style && /wall|rampart/.test(p.style))) continue;
      const x0 = Math.max(p.x, sx);
      const x1 = Math.min(p.x + p.w, sx + CHUNK_W);
      if (x1 - x0 < 60) continue;
      const np: Platform = {
        ...p,
        id: `tt-c${c}-${p.id}`,
        x: x0 + dx,
        y: top + dy,
        w: x1 - x0,
        h: Math.min(p.h, MAX_PLATFORM_H),
        oneWay: true,
      };
      delete np.conveyorDir;
      platforms.push(np);
      if (np.w >= 140 && !np.crumbling) spots.push({ x: np.x, y: np.y, w: np.w });
    }
    for (const t of room.torches) {
      if (t.x >= sx && t.x < sx + CHUNK_W && t.y < room.floorY && t.y > room.floorY - MAX_LIFT) {
        torches.push({ x: t.x + dx, y: t.y + dy, phase: t.phase });
      }
    }
    cursor += CHUNK_W;
  }

  // 3) Boss arena (flat), perches borrowed from the background room's own boss arena.
  const bossZoneStartX = cursor;
  platforms.push({ id: 'tt-arena', x: cursor, y: floorY, w: ARENA_W, h: groundH, style: 'boss_floor' });
  const bdx = cursor - bg.room.bossZoneStartX;
  for (const p of bg.room.platforms) {
    if (!p.oneWay || p.y > floorY - 70 || p.y < floorY - MAX_LIFT) continue;
    if (p.x < bg.room.bossZoneStartX || p.x + p.w > bg.room.bossZoneStartX + ARENA_W - 200) continue;
    platforms.push({ ...p, id: `tt-a-${p.id}`, x: p.x + bdx, y: p.y, h: Math.min(p.h, MAX_PLATFORM_H) });
  }
  const worldWidth = cursor + ARENA_W;
  const exitDoorX = worldWidth - 110;
  platforms.push({ id: 'wall-left', x: -40, y: 0, w: 40, h: worldHeight, style: 'pillar' });
  platforms.push({ id: 'wall-right', x: worldWidth, y: 0, w: 40, h: worldHeight, style: 'pillar' });
  torches.push({ x: bossZoneStartX + 120, y: floorY - 115, phase: rng() * 3 });
  torches.push({ x: worldWidth - 260, y: floorY - 115, phase: rng() * 3 });

  // 4) Interactables reuse the game's existing kinds.
  const chestSpot = pick(rng, spots.slice(1));
  const interactables: Interactable[] = [
    { id: 'tt-brazier', kind: 'brazier', x: 200, y: floorY, label: 'Trash Fire (+2 MP)', used: false },
    {
      id: 'tt-chest',
      kind: 'chest',
      x: Math.round(chestSpot.x + chestSpot.w / 2),
      y: chestSpot.y,
      label: 'Scrap Heap Cache (+Potion & Shards)',
      used: false,
    },
    { id: 'tt-font', kind: 'fountain', x: bossZoneStartX + 50, y: floorY, label: 'Leaky Fountain (+2 HP / +2 MP)', used: false },
    {
      id: 'tt-door',
      kind: 'exit_door',
      x: exitDoorX,
      y: floorY,
      label: isBossFloor ? 'Climb on · or Leave the Tower' : `Climb to Floor ${floor + 1}`,
      used: false,
      locked: true,
    },
  ];
  if (floor % 3 === 2) {
    const altarSpot = pick(rng, spots.slice(1));
    interactables.push({
      id: 'tt-altar',
      kind: 'upgrade_altar',
      x: Math.round(altarSpot.x + altarSpot.w / 2),
      y: altarSpot.y,
      label: 'Junk Shrine (Choose 1 of 3)',
      used: false,
    });
  }

  // 5) Creatures: minions anywhere before the arena, one miniboss (or a big boss every 5 floors).
  const minions = getTrashCreatures('minion');
  const bossTier = isBossFloor ? 'boss' : 'miniboss';
  const bossPool: TrashCreatureEntry[] = getTrashCreatures(bossTier);
  const boss = pick(rng, bossPool.length > 0 ? bossPool : getTrashCreatures('miniboss'));
  const count = Math.min(16, 7 + Math.floor(floor * 0.8));
  const spawns: EnemySpawn[] = [];
  const minionSpots = spots.filter((s) => s.x + s.w > 700 && s.x < bossZoneStartX - 60);
  for (let i = 0; i < count && minions.length > 0; i++) {
    const m = pick(rng, minions);
    const at = placeOn(rng, minionSpots);
    spawns.push({ type: m.type, x: at.x, y: at.y, facing: -1 as Facing, patrolRadius: at.r });
  }
  spawns.push({
    type: boss.type,
    x: Math.round(bossZoneStartX + ARENA_W * 0.62),
    y: floorY,
    facing: -1,
    patrolRadius: 300,
    isBigBoss: isBossFloor,
  });
  const hpMult = 1 + 0.06 * (floor - 1);
  const roomHpBonus = Math.min(12, Math.floor(floor / 2));

  const meta: TrashFloorMeta = {
    floor,
    isBossFloor,
    backgroundFrom: `${bg.map.raidId} r${bg.room.roomNumber}`,
    chunksFrom,
    bossType: boss.type,
    bossTier,
    creatures: spawns.map((s) => s.type),
  };

  return {
    // index / roomNumber / raidId / environment come from the background room so its art draws.
    index: bg.room.index,
    roomNumber: bg.room.roomNumber,
    raidId: bg.room.raidId ?? bg.map.raidId,
    environment: bg.room.environment,
    forceOldBg: bg.map.forceOldBg,
    corruptionStage: bg.room.corruptionStage,
    khazExterior: bg.room.khazExterior,
    dragonExterior: bg.room.dragonExterior,
    name: `Infinite Trash Tower · Floor ${floor}${isBossFloor ? ' · BIG BOSS' : ''}`,
    bossName: isBossFloor ? `Trash Titan` : `Trash Keeper`,
    worldWidth,
    worldHeight,
    floorY,
    spawnX: 220,
    spawnY: floorY,
    bossZoneStartX,
    exitDoorX,
    theme: bg.room.theme,
    platforms,
    torches,
    interactables,
    hidingSpots: [{ id: 'tt-h1', x: 420, y: floorY, w: 66, h: 96, kind: 'alcove' }],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, roomHpBonus, m * hpMult, f),
    trashMeta: meta,
  };
}

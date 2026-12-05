// Frost Warden layout v12 (TEST): taller outdoor floors (1-2 climb up), deeper indoor floors (3-4 descend like mines),
// lake arena (5) keeps its fight with an extra upper route. Built from the original rooms: same enemy types, same
// interactables (kinds/labels), new positions. Data comes from tools/frost-v12/gen_layouts.py (reachability-checked).
import { FROST_V12_LAYOUTS, FROST_V12_UPPER5 } from './frostLayoutsV12.data';
import type { Enemy, HidingSpot, Interactable, Platform, StageDef } from '../types';

export interface FrostV12Meta {
  idx: number;
  name: string;
  subtitle: string;
  refY: number;
  outdoor: boolean;
  decals: { kind: string; x: number; y: number }[];
  cue: { kind: string; x: number; par: number } | null;
  tremor: boolean;
}

const SUBTITLES = [
  'Ruins of a lost people rise beyond the storm.',
  'Their gates still stand. Something sealed them from within.',
  'The kings froze where they knelt. The claw marks lead down.',
  'It sleeps below. The ice remembers its breath.',
  'Beneath the ice, a red eye opens.',
];

export function frostV12Meta(stage: StageDef): FrostV12Meta | null {
  return ((stage as unknown as { frostV12?: FrostV12Meta }).frostV12) ?? null;
}

let cache: { src: StageDef[]; out: StageDef[] } | null = null;
export function getFrostV12Rooms(orig: StageDef[]): StageDef[] {
  if (cache && cache.src === orig) return cache.out;
  const out = orig.map((s, i) => {
    if (s.isCamp) return s;
    if (s.isBigBossRoom) return buildLake(s);
    const L = FROST_V12_LAYOUTS[i];
    return L ? buildRoom(s, L) : s;
  });
  cache = { src: orig, out };
  return out;
}

function buildRoom(s: StageDef, L: any): StageDef {
  const platforms: Platform[] = L.platforms.map((p: Platform) => ({ ...p }));
  const counts: Record<string, number> = {};
  const interactables: Interactable[] = [];
  for (const it of s.interactables) {
    const n = (counts[it.kind] = (counts[it.kind] ?? -1) + 1);
    const pos = L.inter[it.kind]?.[n];
    if (!pos) continue;
    interactables.push({ ...it, x: pos.x, y: pos.y });
  }
  const hidingSpots: HidingSpot[] = [];
  s.hidingSpots.forEach((h, i) => {
    const pos = L.hiding[i];
    if (pos) hidingSpots.push({ ...h, x: pos.x, y: pos.y });
  });
  const customSecretWalls = L.secret.map((w: any, i: number) => ({ id: `fw12-${L.idx + 1}-sec${i}`, ...w }));
  const slots = [...L.enemy].sort((a: any, b: any) => a.x - b.x);
  const createEnemies = (m = 1, f = 0): Enemy[] => {
    const es = s.createEnemies(m, f);
    const foes = es.filter((e) => !e.isBoss).sort((a, b) => a.x - b.x);
    foes.forEach((e, i) => {
      const sl = slots[i % slots.length];
      const fly = !e.onGround;
      e.x = sl.x + Math.floor(i / slots.length) * 60;
      e.y = fly ? sl.y - 170 : sl.y;
      e.homeX = e.x;
      e.homeY = e.y;
      e.patrolRadius = Math.min(e.patrolRadius ?? 120, sl.r);
    });
    for (const e of es) {
      if (!e.isBoss) continue;
      e.x = L.boss.x;
      e.y = L.boss.y;
      e.homeX = e.x;
      e.homeY = e.y;
    }
    return es;
  };
  const meta: FrostV12Meta = {
    idx: L.idx,
    name: L.name,
    subtitle: SUBTITLES[L.idx],
    refY: L.refY,
    outdoor: L.outdoor,
    decals: L.decals,
    cue: L.cue,
    tremor: !!L.tremor,
  };
  return {
    ...s,
    worldWidth: L.W,
    worldHeight: L.H,
    floorY: L.floorY,
    spawnX: L.spawnX,
    spawnY: L.spawnY,
    bossZoneStartX: L.bossZoneStartX,
    exitDoorX: L.exitDoorX,
    platforms,
    torches: L.torches,
    interactables,
    hidingSpots,
    customSecretWalls,
    createEnemies,
    frostV12: meta,
  } as StageDef;
}

function buildLake(s: StageDef): StageDef {
  const upper: Platform[] = FROST_V12_UPPER5.map(([x, y, w], i) => ({
    id: `fw12-5-up${i}`,
    x,
    y,
    w,
    h: 18,
    oneWay: true,
    style: 'rafter',
  }));
  const meta: FrostV12Meta = {
    idx: 4,
    name: 'V · The Frozen Lake',
    subtitle: SUBTITLES[4],
    refY: s.floorY,
    outdoor: true,
    decals: [
      { kind: 'redglow', x: 520, y: s.floorY },
      { kind: 'redglow', x: 1180, y: s.floorY },
    ],
    cue: null,
    tremor: true,
  };
  return { ...s, platforms: [...s.platforms, ...upper], frostV12: meta } as StageDef;
}

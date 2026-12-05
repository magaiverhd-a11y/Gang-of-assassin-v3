// New Khaz-Vaelor rooms: mockup tiles v1 / rooms v1 layouts, plus the secret Forgotten Deep.
// Enemy types, names, and boss assignments are the existing raid roster, placed on these floors.
import { buildEnemies, type EnemySpawn } from '../level';
import type { Platform, StageDef, StageTheme } from '../types';
import { getMinesV3Art } from './minesV3Art.js';

const THEMES: StageTheme[] = [
  { skyTop: '#142034', skyBottom: '#4a5a74', moonColor: '#fef9c3', parallaxColor: '#1b2436', archColor: 'rgba(104, 68, 38, 0.55)', windowColor: 'rgba(251, 191, 36, 0.42)', stoneFill: '#3b4252', stoneTop: '#cbd5e1', bossFloorTop: '#f59e0b' },
  { skyTop: '#17120e', skyBottom: '#2d2219', moonColor: '#fbbf24', parallaxColor: '#211a15', archColor: 'rgba(180, 118, 56, 0.34)', windowColor: 'rgba(251, 191, 36, 0.42)', stoneFill: '#332b26', stoneTop: '#78695c', bossFloorTop: '#d97706' },
  { skyTop: '#111420', skyBottom: '#212538', moonColor: '#c4b5fd', parallaxColor: '#171c2b', archColor: 'rgba(124, 108, 178, 0.34)', windowColor: 'rgba(245, 158, 11, 0.30)', stoneFill: '#242535', stoneTop: '#7c6aa8', bossFloorTop: '#a855f7' },
  { skyTop: '#0a0b17', skyBottom: '#1c1532', moonColor: '#d8b4fe', parallaxColor: '#131024', archColor: 'rgba(168, 85, 247, 0.38)', windowColor: 'rgba(56, 189, 248, 0.28)', stoneFill: '#1c172e', stoneTop: '#9333ea', bossFloorTop: '#c084fc' },
  { skyTop: '#06040d', skyBottom: '#170a2b', moonColor: '#e879f9', parallaxColor: '#10091f', archColor: 'rgba(192, 132, 252, 0.42)', windowColor: 'rgba(232, 121, 249, 0.38)', stoneFill: '#150f26', stoneTop: '#c084fc', bossFloorTop: '#e879f9' },
  { skyTop: '#040209', skyBottom: '#21093b', moonColor: '#f5d0fe', parallaxColor: '#0e071c', archColor: 'rgba(232, 121, 249, 0.46)', windowColor: 'rgba(251, 191, 36, 0.46)', stoneFill: '#120b22', stoneTop: '#d946ef', bossFloorTop: '#f59e0b' },
];

type Rect = {
  x: number; y: number; w: number; h: number;
  ow?: boolean; wall?: boolean; nocol?: boolean; kind?: string; on?: boolean; st?: string;
};

const NAMES = [
  'Stage 1/8 · Ironspine Foothills & Mine Mouth',
  'Stage 2/8 · Depth -120m · Great Smeltery & Liftworks',
  'Stage 3/8 · Depth -360m · Flooded Cisterns & Aqueducts',
  'Stage 4/8 · Depth -580m · Shattered Quarry & Blasting Pits',
  'Stage 5/8 · Depth -860m · Amethyst Cathedral & Geode Chasm',
  'Stage 6/8 · Depth -1,200m · The Chain-Bound Abyss',
  'Stage 7/8 · Depth -1,500m · Malgrim\'s Sundered Seal-Chamber',
  'Final Boss · Depth -1,800m · The Heartstone Vault',
  'Secret · Depth -2,400m · The Forgotten Deep',
];
const BOSS_NAMES = [
  'Outdoor Approach · Cross the Foothills to the Mine Mouth',
  'Foreman Grudak · Ore-Fevered',
  'Flooded Waterworks · Reach the Sluice',
  'Blaster Captain Durn · Blight-Stained',
  'Quarry Warden Halgor · Crystal-Fused',
  'Chain-Bound Abyss · No Boss',
  'Arch-Runesmith Korin · Blight-Sworn',
  'Thane Borin · Heartstone Vessel',
  'Forgotten Deep · No Boss',
];
const CORR: Array<0 | 1 | 2 | 3 | 4 | 5> = [0, 1, 2, 2, 3, 4, 4, 5, 5];
const THEME_I = [0, 1, 2, 2, 3, 4, 4, 5, 5];

function mob(type: EnemySpawn['type'], name: string, tier: 1 | 2 | 3 | 4 | 5, radius = 120): EnemySpawn {
  return { type, x: 0, y: 0, facing: -1, patrolRadius: radius, customName: name, corruptionTier: tier };
}
function boss(
  type: EnemySpawn['type'], name: string, hp: number, tier: 1 | 2 | 3 | 4 | 5, big = false, form?: 1 | 2 | 3 | 4 | 5
): EnemySpawn {
  return {
    type, x: 0, y: 0, facing: -1, patrolRadius: big ? 560 : 270, customName: name, customHp: hp,
    isBigBoss: big, corruptionTier: tier, dwarfBossForm: form,
  };
}

const ROSTER: EnemySpawn[][] = [
  [
    mob('dwarf_miner', 'Ironspine Trail Guard', 1),
    mob('dwarf_sapper', 'Cliffside Lookout', 1, 110),
    mob('dwarf_miner', 'Viaduct Warden', 1, 140),
    mob('dwarf_sapper', 'Cableway Blaster', 1, 110),
    mob('dwarf_miner', 'Gorge Prospector', 1, 140),
    mob('dwarf_miner', 'Viaduct Warden', 1, 150),
    mob('dwarf_sapper', 'High-Wire Sapper', 1, 120),
    mob('runed_golem', 'Gatehouse Stone-Guard', 1, 110),
    mob('dwarf_miner', 'Mine-Mouth Sentinel', 1, 120),
    mob('dwarf_sapper', 'Gatehouse Grenadier', 1, 90),
  ],
  [
    mob('dwarf_miner', 'Khaz-Vaelor Prospector', 1),
    mob('dwarf_sapper', 'Ore-Chute Blaster', 1, 130),
    mob('dwarf_miner', 'Smeltery Pick-Miner', 1, 130),
    mob('dwarf_miner', 'Ore-Fevered Miner', 1, 150),
    mob('dwarf_sapper', 'Lift-Shaft Sapper', 1, 100),
    mob('dwarf_miner', 'Hoist Mechanic', 1, 105),
    mob('runed_golem', 'Smeltery Hauler-Golem', 1, 140),
    mob('dwarf_sapper', 'Furnace Sapper', 1, 115),
    mob('dwarf_miner', 'Ore-Fevered Miner', 1, 140),
    mob('runed_golem', 'Foundry Sentinel', 1, 110),
    boss('boss_dwarf_foreman', 'Foreman Grudak · Ore-Fevered', 16, 1),
  ],
  [
    mob('dwarf_miner', 'Blight-Touched Delver', 2, 110),
    mob('dwarf_sapper', 'Aqueduct Sapper', 2, 130),
    mob('dwarf_miner', 'Sluice-Pump Miner', 2, 140),
    mob('runed_golem', 'Cistern Pump-Golem', 2, 130),
    mob('dwarf_sapper', 'Crystal-Fuse Sapper', 2, 135),
    mob('dwarf_miner', 'Sweat-Shaft Delver', 2, 140),
    mob('dwarf_miner', 'Cistern Stalker', 2, 150),
    mob('dwarf_miner', 'Blight-Touched Delver', 2, 145),
    mob('runed_golem', 'Flooded Vault-Golem', 2, 130),
    mob('dwarf_sapper', 'Crystal-Fuse Sapper', 2, 125),
    mob('dwarf_miner', 'Sluice-Gate Guard', 2, 140),
    mob('runed_golem', 'Sluice Gatekeeper', 2, 120),
  ],
  [
    mob('dwarf_miner', 'Quarry Blaster-Guard', 2),
    mob('dwarf_sapper', 'Watchtower Sapper', 2, 130),
    mob('dwarf_miner', 'Blight-Stained Miner', 2, 150),
    mob('dwarf_miner', 'Pit-Floor Delver', 2, 160),
    mob('dwarf_sapper', 'Monolith Grenadier', 2, 110),
    mob('dwarf_sapper', 'Crystal-Fuse Sapper', 2, 110),
    mob('runed_golem', 'Bunker Stone-Warden', 2, 140),
    mob('dwarf_miner', 'Blight-Stained Miner', 2, 130),
    mob('dwarf_sapper', 'High-Cliff Sapper', 2, 110),
    mob('runed_golem', 'Quarry Crusher-Golem', 2, 140),
    boss('boss_goblin_sapper', 'Blaster Captain Durn · Blight-Stained', 19, 2, false, 2),
  ],
  [
    mob('dwarf_miner', 'Crystal-Blighted Miner', 3, 110),
    mob('dwarf_sapper', 'Geode-Arch Sapper', 3, 105),
    mob('dwarf_miner', 'Misty Valley Delver', 3, 140),
    mob('runed_golem', 'Geode-Crusted Golem', 3, 120),
    mob('dwarf_miner', 'Under-Spire Stalker', 3, 180),
    mob('dwarf_sapper', 'Blight-Keg Sapper', 3, 130),
    mob('dwarf_miner', 'Mutated Seam-Cutter', 3, 130),
    mob('dwarf_sapper', 'Cathedral Blaster', 3, 150),
    mob('runed_golem', 'Spire Crown Sentinel', 3, 110),
    mob('dwarf_miner', 'Crystal-Blighted Miner', 3, 130),
    mob('runed_golem', 'Geode-Crusted Golem', 3, 120),
    boss('boss_dwarf_quarry_warden', 'Quarry Warden Halgor · Crystal-Fused', 23, 3),
  ],
  [
    mob('dwarf_miner', 'Hollowed Blight-Husk', 4, 110),
    mob('dwarf_sapper', 'Void-Keg Zealot', 4, 140),
    mob('dwarf_miner', 'Chain-Bound Husk', 4, 150),
    mob('runed_golem', 'Obsidian Jailer-Golem', 4, 150),
    mob('dwarf_miner', 'Possessed Iron-Guard', 4, 140),
    mob('dwarf_sapper', 'Void-Keg Zealot', 4, 135),
    mob('runed_golem', 'Heartstone Monolith', 4, 140),
    mob('dwarf_miner', 'Hollowed Blight-Husk', 4, 160),
    mob('dwarf_sapper', 'Void-Keg Zealot', 4, 140),
    mob('dwarf_miner', 'Possessed Iron-Guard', 4, 150),
    mob('runed_golem', 'Heartstone Monolith', 4, 150),
    mob('dwarf_miner', 'Sanctum Threshold Husk', 4, 130),
  ],
  [
    mob('dwarf_miner', 'Blight-Sworn Guard', 4, 110),
    mob('dwarf_sapper', 'Void-Keg Zealot', 4, 130),
    mob('dwarf_miner', 'Hollowed Blight-Husk', 4, 140),
    mob('runed_golem', 'Rotunda Monolith', 4, 140),
    mob('dwarf_miner', 'Possessed Iron-Guard', 4, 150),
    mob('dwarf_sapper', 'Seal-Gallery Zealot', 4, 130),
    mob('runed_golem', 'Apex Seal-Warden', 4, 150),
    mob('dwarf_miner', 'Hollowed Blight-Husk', 4, 180),
    mob('dwarf_sapper', 'Seal-Gallery Zealot', 4, 130),
    mob('runed_golem', 'Heartstone Monolith', 4, 130),
    boss('boss_dwarf_runesmith', 'Arch-Runesmith Korin · Blight-Sworn', 26, 4),
  ],
  [
    boss('boss_dwarf_king', 'Thane Borin · Heartstone Vessel', 30, 5, true, 5),
  ],
  [
    mob('dwarf_miner', 'Forgotten Delver', 5, 120),
    mob('dwarf_sapper', 'Spore-Keg Husk', 5, 100),
    mob('runed_golem', 'Buried Stone-Head', 5, 90),
    mob('dwarf_miner', 'Ledge Warden', 5, 80),
    mob('dwarf_sapper', 'Tendril Zealot', 5, 90),
  ],
];

function walkable(rects: Rect[]): Rect[] {
  return rects.filter((r) => r.on !== false && !r.wall && !r.nocol && r.kind !== 'ceil' && r.kind !== 'shaft');
}
function groundAt(rects: Rect[], x: number): Rect | null {
  let best: Rect | null = null;
  for (const r of walkable(rects)) {
    if (r.ow) continue;
    if (x > r.x + 10 && x < r.x + r.w - 10 && (!best || r.y < best.y)) best = r;
  }
  return best;
}
function standNear(rects: Rect[], x: number): { x: number; y: number } {
  const hit = groundAt(rects, x);
  if (hit) return { x, y: hit.y };
  for (let d = 16; d < 900; d += 16) {
    const a = groundAt(rects, x + d);
    if (a) return { x: Math.min(a.x + a.w - 20, x + d), y: a.y };
    const b = groundAt(rects, x - d);
    if (b) return { x: Math.max(b.x + 20, x - d), y: b.y };
  }
  return { x, y: 1000 };
}
function mobPoints(rects: Rect[], bossX: number | null, secret: boolean): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [];
  for (const r of walkable(rects)) {
    if (r.w < 64) continue;
    const xs = [r.x + Math.min(56, r.w * 0.28)];
    if (r.w > 260) xs.push(r.x + r.w * 0.62);
    for (const x of xs) {
      if (secret && x > 3280 && x < 3980) continue;
      if (bossX != null && x > bossX - 40 && !r.ow) continue;
      pts.push({ x, y: r.y });
    }
  }
  return pts;
}

function styleOf(r: Rect, bossX: number | null): Platform['style'] {
  if (r.wall || r.kind === 'shaft') return 'pillar';
  if (r.st === 'timber') return 'timber';
  if (r.st === 'grate') return 'grate';
  if (r.st === 'lift') return 'bridge';
  if (r.st === 'shroom') return 'stone';
  if (bossX != null && !r.ow && r.kind !== 'ceil' && r.x >= bossX - 8) return 'boss_floor';
  if (r.ow) return 'rafter';
  return 'stone';
}

function buildRoom(i: number): StageDef {
  const art = getMinesV3Art();
  const m = art.meta(i);
  const rects = m.rects as Rect[];
  const bossX = m.boss == null ? null : m.boss;
  const big = i === 7;
  const secret = i === 8;
  const traversal = bossX == null && !big;
  const spawn = standNear(rects, m.spawn);
  const exitAt = standNear(rects, m.exit?.x ?? m.L - 160);
  const platforms: Platform[] = rects
    .filter((r) => !r.nocol)
    .map((r, n) => ({
      id: r.wall ? (r.x < 0 ? 'wall-left' : 'wall-right') : `mv3-${i}-${n}`,
      x: r.x,
      y: r.y,
      w: r.w,
      h: Math.max(8, r.h),
      oneWay: r.ow ? true : undefined,
      style: styleOf(r, bossX),
    }));
  const pts = mobPoints(rects, big ? null : bossX, secret);
  let pi = 0;
  const spawns = ROSTER[i].map((s) => {
    const copy = { ...s };
    if (s.type.startsWith('boss_')) {
      const at = standNear(rects, big ? m.L * 0.62 : (bossX ?? m.L * 0.8) + 160);
      copy.x = at.x;
      copy.y = at.y;
    } else {
      const p = pts[pi % Math.max(1, pts.length)];
      pi += 1;
      copy.x = p.x + (pi % 3) * 18;
      copy.y = p.y;
    }
    return copy;
  });
  const interactables: StageDef['interactables'] = [];
  for (const o of m.inter as { k: string; x: number; h: number }[]) {
    const y = 1000 - o.h;
    if (o.k === 'lantern') {
      interactables.push({ id: `mv3-br-${i}-${o.x}`, kind: 'brazier', x: o.x, y, label: 'Watch Brazier (+2 MP)', used: false });
    } else if (o.k === 'chest') {
      interactables.push({ id: `mv3-ch-${i}-${o.x}`, kind: 'chest', x: o.x, y, label: 'Supply Cache (+Potion & Shards)', used: false });
    }
  }
  if (!secret) {
    const altar = standNear(rects, Math.min(m.L * 0.42, (bossX ?? m.L) - 200));
    const font = standNear(rects, Math.min(m.L * 0.7, (bossX ?? m.L) - 80));
    interactables.push({ id: `mv3-altar-${i}`, kind: 'upgrade_altar', x: altar.x, y: altar.y, label: 'Waystone Shrine (Choose 1 of 3)', used: false });
    interactables.push({ id: `mv3-font-${i}`, kind: 'fountain', x: font.x, y: font.y, label: 'Mineral Basin (+2 HP / +2 MP)', used: false });
    interactables.push({
      id: `mv3-door-${i}`,
      kind: 'exit_door',
      x: exitAt.x,
      y: exitAt.y,
      label: big ? 'Seal the Heartstone & Return to Camp' : (m.exit?.tag || 'Descend'),
      used: false,
      locked: !traversal,
    });
  }
  const hides = pts.filter((p) => !bossX || p.x < bossX - 80).slice(0, 3);
  const roomHp = i >= 4 ? 1 : 0;
  const room: StageDef = {
    index: i,
    roomNumber: i + 1,
    raidId: 'dwarven_mines',
    environment: 'dwarven_mines',
    minesV3: true,
    corruptionStage: CORR[i],
    khazExterior: i === 0,
    isTraversalRoom: traversal,
    isBigBossRoom: big,
    name: NAMES[i],
    bossName: BOSS_NAMES[i],
    worldWidth: m.L,
    worldHeight: m.worldHeight,
    floorY: spawn.y,
    spawnX: spawn.x,
    spawnY: spawn.y,
    bossZoneStartX: big ? 280 : bossX != null ? bossX : Math.max(400, m.L - 220),
    exitDoorX: secret ? undefined : exitAt.x,
    theme: THEMES[THEME_I[i]],
    platforms,
    torches: interactables.filter((it) => it.kind === 'brazier').slice(0, 6).map((it, n) => ({ x: it.x, y: it.y - 78, phase: n * 0.7 })),
    interactables,
    hidingSpots: hides.map((p, n) => ({ id: `mv3-h-${i}-${n}`, x: p.x, y: p.y, w: 66, h: 96, kind: n === 1 ? 'curtain' as const : 'alcove' as const })),
    createEnemies: (hp = 1, flat = 0) => buildEnemies(spawns, roomHp, hp, flat),
  };
  if (i === 7) {
    const backY = standNear(rects, 900).y;
    room.minesPortals = [{
      id: 'false-wall',
      x: 1004,
      y: backY - 150,
      w: 72,
      h: 170,
      toRoom: 8,
      spawnX: 360,
      spawnY: standNear(getMinesV3Art().meta(8).rects as Rect[], 360).y,
      label: 'The false wall opens · The Forgotten Deep',
    }];
  }
  if (i === 8) {
    const vaultY = standNear(getMinesV3Art().meta(7).rects as Rect[], 900).y;
    const fissureY = standNear(rects, 200).y;
    const gorgeY = standNear(rects, 5180).y;
    room.minesPortals = [
      {
        id: 'fissure-back',
        x: 150,
        y: fissureY - 150,
        w: 130,
        h: 170,
        toRoom: 7,
        spawnX: 900,
        spawnY: vaultY,
        label: 'Back through the fissure · Heartstone Vault',
      },
      {
        id: 'gorge-out',
        x: 5000,
        y: gorgeY - 150,
        w: 320,
        h: 180,
        toRoom: 7,
        spawnX: 2100,
        spawnY: standNear(getMinesV3Art().meta(7).rects as Rect[], 2100).y,
        label: 'Cave mouth · back to the Heartstone Vault',
      },
    ];
  }
  return room;
}

export const DWARVEN_MINES_V3_ROOMS: StageDef[] = Array.from({ length: 9 }, (_, i) => buildRoom(i));

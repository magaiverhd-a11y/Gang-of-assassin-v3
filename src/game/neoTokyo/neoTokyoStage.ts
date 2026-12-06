// Turns the approved Neo-Tokyo maps into raid rooms. Enemy types, counts, and HP stay the
// roster already in the game. Only their feet move onto the new floors so they are not in the air.
import { buildEnemies, type EnemySpawn } from '../level';
import type { HidingSpot, Interactable, Platform, StageDef, StageTheme } from '../types';
import { NEO_MAPS, type NeoMap } from './neoTokyoMaps';

const THEMES: StageTheme[] = [
  {
    skyTop: '#050816', skyBottom: '#141e42', moonColor: '#38bdf8', parallaxColor: '#0b1026',
    archColor: 'rgba(236, 72, 153, 0.34)', windowColor: 'rgba(34, 211, 238, 0.42)',
    stoneFill: '#11182c', stoneTop: '#ec4899', bossFloorTop: '#22d3ee',
  },
  {
    skyTop: '#08051a', skyBottom: '#231048', moonColor: '#f472b6', parallaxColor: '#100c29',
    archColor: 'rgba(34, 211, 238, 0.34)', windowColor: 'rgba(236, 72, 153, 0.44)',
    stoneFill: '#151630', stoneTop: '#22d3ee', bossFloorTop: '#f43f5e',
  },
  {
    skyTop: '#040a1a', skyBottom: '#0d264d', moonColor: '#67e8f9', parallaxColor: '#0a142d',
    archColor: 'rgba(236, 72, 153, 0.36)', windowColor: 'rgba(56, 189, 248, 0.46)',
    stoneFill: '#101b33', stoneTop: '#38bdf8', bossFloorTop: '#ec4899',
  },
  {
    skyTop: '#040812', skyBottom: '#0c2036', moonColor: '#22d3ee', parallaxColor: '#081222',
    archColor: 'rgba(34, 211, 238, 0.38)', windowColor: 'rgba(250, 204, 21, 0.38)',
    stoneFill: '#0e172a', stoneTop: '#06b6d4', bossFloorTop: '#facc15',
  },
  {
    skyTop: '#070414', skyBottom: '#260b2e', moonColor: '#f43f5e', parallaxColor: '#120821',
    archColor: 'rgba(250, 204, 21, 0.38)', windowColor: 'rgba(244, 63, 94, 0.44)',
    stoneFill: '#0c1022', stoneTop: '#facc15', bossFloorTop: '#f43f5e',
  },
];

/** Existing Neo-Tokyo roster. x/y are replaced onto the new floors; type, HP, and patrol stay. */
const ROSTERS: EnemySpawn[][] = [
  [
    { type: 'corp_enforcer', x: 520, y: 0, facing: -1, patrolRadius: 130 },
    { type: 'drone_swarm', x: 760, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'spider_bot', x: 1180, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'cyber_turret', x: 1620, y: 0, facing: -1, patrolRadius: 0 },
    { type: 'holo_sniper', x: 1960, y: 0, facing: -1, patrolRadius: 170 },
    { type: 'riot_mech', x: 2060, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'net_runner', x: 2260, y: 0, facing: -1, patrolRadius: 110 },
    { type: 'cyber_ronin', x: 2680, y: 0, facing: -1, patrolRadius: 140 },
    { type: 'corp_enforcer', x: 2740, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'plasma_heavy', x: 3280, y: 0, facing: -1, patrolRadius: 130 },
    { type: 'drone_swarm', x: 3560, y: 0, facing: -1, patrolRadius: 160 },
    { type: 'cyber_turret', x: 3960, y: 0, facing: -1, patrolRadius: 0 },
    { type: 'boss_cyber_enforcer', x: 5060, y: 0, facing: -1, patrolRadius: 380, customHp: 24, isBigBoss: false },
  ],
  [
    { type: 'spider_bot', x: 540, y: 0, facing: -1, patrolRadius: 110 },
    { type: 'drone_swarm', x: 960, y: 0, facing: -1, patrolRadius: 160 },
    { type: 'corp_enforcer', x: 1450, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'cyber_turret', x: 1640, y: 0, facing: -1, patrolRadius: 0 },
    { type: 'cyber_ronin', x: 1490, y: 0, facing: -1, patrolRadius: 120 },
    { type: 'holo_sniper', x: 2040, y: 0, facing: -1, patrolRadius: 170 },
    { type: 'net_runner', x: 2290, y: 0, facing: -1, patrolRadius: 95 },
    { type: 'plasma_heavy', x: 2760, y: 0, facing: -1, patrolRadius: 140 },
    { type: 'spider_bot', x: 2940, y: 0, facing: -1, patrolRadius: 130 },
    { type: 'drone_swarm', x: 3380, y: 0, facing: -1, patrolRadius: 170 },
    { type: 'riot_mech', x: 3820, y: 0, facing: -1, patrolRadius: 120 },
    { type: 'cyber_turret', x: 4040, y: 0, facing: -1, patrolRadius: 0 },
    { type: 'holo_sniper', x: 4220, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'boss_cyber_mech', x: 5260, y: 0, facing: -1, patrolRadius: 380, customHp: 30, isBigBoss: false },
  ],
  [
    { type: 'corp_enforcer', x: 820, y: 0, facing: -1, patrolRadius: 100 },
    { type: 'spider_bot', x: 480, y: 0, facing: 1, patrolRadius: 110 },
    { type: 'drone_swarm', x: 900, y: 0, facing: -1, patrolRadius: 160 },
    { type: 'cyber_ronin', x: 1080, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'cyber_turret', x: 1640, y: 0, facing: -1, patrolRadius: 0 },
    { type: 'net_runner', x: 2380, y: 0, facing: -1, patrolRadius: 120 },
    { type: 'riot_mech', x: 2100, y: 0, facing: -1, patrolRadius: 140 },
    { type: 'plasma_heavy', x: 2560, y: 0, facing: -1, patrolRadius: 160 },
    { type: 'holo_sniper', x: 2880, y: 0, facing: -1, patrolRadius: 170 },
    { type: 'cyber_ronin', x: 3060, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'drone_swarm', x: 3540, y: 0, facing: -1, patrolRadius: 160 },
    { type: 'cyber_turret', x: 3840, y: 0, facing: -1, patrolRadius: 0 },
    { type: 'spider_bot', x: 3440, y: 0, facing: -1, patrolRadius: 160 },
    { type: 'boss_cyber_hacker', x: 5000, y: 0, facing: -1, patrolRadius: 380, customHp: 32, isBigBoss: false },
  ],
  [
    { type: 'riot_mech', x: 560, y: 0, facing: -1, patrolRadius: 130 },
    { type: 'cyber_turret', x: 1090, y: 0, facing: -1, patrolRadius: 0 },
    { type: 'spider_bot', x: 960, y: 0, facing: -1, patrolRadius: 140 },
    { type: 'net_runner', x: 1420, y: 0, facing: -1, patrolRadius: 120 },
    { type: 'drone_swarm', x: 1720, y: 0, facing: -1, patrolRadius: 170 },
    { type: 'plasma_heavy', x: 2340, y: 0, facing: -1, patrolRadius: 140 },
    { type: 'cyber_ronin', x: 2420, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'riot_mech', x: 2560, y: 0, facing: -1, patrolRadius: 140 },
    { type: 'cyber_turret', x: 3420, y: 0, facing: -1, patrolRadius: 0 },
    { type: 'spider_bot', x: 3260, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'corp_enforcer', x: 3320, y: 0, facing: -1, patrolRadius: 140 },
    { type: 'holo_sniper', x: 3820, y: 0, facing: -1, patrolRadius: 170 },
    { type: 'plasma_heavy', x: 3920, y: 0, facing: -1, patrolRadius: 150 },
    { type: 'net_runner', x: 4180, y: 0, facing: -1, patrolRadius: 90 },
    { type: 'boss_cyber_warden', x: 5260, y: 0, facing: -1, patrolRadius: 380, customHp: 36, isBigBoss: false },
  ],
  [
    { type: 'boss_cyber_shogun', x: 1880, y: 0, facing: -1, patrolRadius: 620, customHp: 52, isBigBoss: true },
  ],
];

const NAMES = [
  ['Stage 1/5 · Sector 7 Rain Edge', 'Chief Enforcer Kuroda · CorpSec Captain', 'Ascend to Skyscraper Rooftops'],
  ['Stage 2/5 · Skyscraper Rooftop Run & Maglev', 'Aegis-X9 · Rooftop Siege-Mech', 'Scale Kuro-Corp Megatower'],
  ['Stage 3/5 · Kuro-Corp Megatower', 'Viper-09 · Syndicate Net-Assassin', 'Breach Robotics Foundry'],
  ['Stage 4/5 · Kuro-Corp Robotics Foundry', 'Director Vex · Foundry Overseer', 'Ride Express Lift to the Spire'],
  ['Final Boss · Spire 2099 Sky-Penthouse', 'Chairman Zero · Synth-Shogun CEO', 'Claim the Neural Core & Return to Camp'],
] as const;

const TIERS = [0, 0, 1, 1, 2];

function standables(map: NeoMap): Platform[] {
  return map.platforms.filter(
    (p) => !p.neoMove && p.neoKind !== 'wall' && p.neoKind !== 'pad' && p.neoKind !== 'rack' && p.w >= 100
  );
}

function nearest(list: Platform[], x: number, y: number): Platform {
  let best = list[0];
  let bd = Infinity;
  for (const s of list) {
    const cx = s.x + s.w / 2;
    const d = (cx - x) * (cx - x) + (s.y - y) * (s.y - y);
    if (d < bd) {
      bd = d;
      best = s;
    }
  }
  return best;
}

/** The floor the approved point actually stands on, not the platform whose center is closest. */
function surfaceAt(list: Platform[], x: number, y: number): Platform {
  const hits = list.filter((s) => x >= s.x - 16 && x <= s.x + s.w + 16 && Math.abs(s.y - y) <= 30);
  if (!hits.length) return nearest(list, x, y);
  hits.sort((a, b) => {
    const af = a.style === 'boss_floor' ? 0 : 1;
    const bf = b.style === 'boss_floor' ? 0 : 1;
    if (af !== bf) return af - bf;
    return Math.abs(a.y - y) - Math.abs(b.y - y) || b.w - a.w;
  });
  return hits[0];
}

function score(map: NeoMap, s: Platform): number {
  return map.tall ? -s.y * 2 + s.x * 0.15 : s.x - s.y * 0.15;
}

function placeRoster(map: NeoMap, roster: EnemySpawn[]): EnemySpawn[] {
  const surfaces = standables(map);
  const bossSurf = surfaceAt(surfaces, map.boss.x, map.boss.y);
  const rest = surfaces.filter((s) => s !== bossSurf).sort((a, b) => score(map, a) - score(map, b));
  const normals = roster.filter((s) => !String(s.type).startsWith('boss_'));
  let ni = 0;
  return roster.map((s) => {
    if (String(s.type).startsWith('boss_')) {
      const span = Math.max(40, bossSurf.w * 0.35);
      const bx = Math.min(bossSurf.x + bossSurf.w - 48, Math.max(bossSurf.x + 48, map.boss.x));
      return {
        ...s,
        x: bx,
        y: bossSurf.y,
        patrolRadius: Math.min(s.patrolRadius, span),
      };
    }
    const surf = rest.length ? rest[Math.min(rest.length - 1, Math.round((ni / Math.max(1, normals.length - 1)) * (rest.length - 1)))] : bossSurf;
    ni++;
    const cx = surf.x + Math.min(surf.w - 36, Math.max(36, surf.w * 0.5));
    const patrol = s.patrolRadius === 0 ? 0 : Math.min(s.patrolRadius, Math.max(28, surf.w * 0.32));
    return { ...s, x: cx, y: surf.y, patrolRadius: patrol };
  });
}

function spot(map: NeoMap, id: string, x: number, y: number, kind: HidingSpot['kind']): HidingSpot {
  const s = nearest(standables(map), x, y);
  return { id, x: Math.min(s.x + s.w - 70, Math.max(s.x + 8, x)), y: s.y, w: 66, h: 96, kind };
}

function build(index: number): StageDef {
  const map = NEO_MAPS[index];
  const [name, bossName, exitLabel] = NAMES[index];
  const floors = standables(map);
  const exitSurf = surfaceAt(floors, map.exit.x, map.exit.y);
  const early = floors.slice().sort((a, b) => score(map, a) - score(map, b));
  const a = early[Math.min(2, early.length - 1)];
  const mid = early[Math.floor(early.length / 2)];
  const late = early[Math.max(0, early.length - 3)];
  const doorX = Math.min(exitSurf.x + exitSurf.w - 40, Math.max(exitSurf.x + 20, map.exit.x));
  const interactables: Interactable[] = [
    { id: `cy${index + 1}-mp1`, kind: 'brazier', x: a.x + a.w * 0.4, y: a.y, label: 'Neon Power Cell (+2 MP)', used: false },
    { id: `cy${index + 1}-chest1`, kind: 'chest', x: mid.x + mid.w * 0.5, y: mid.y, label: 'Syndicate Cache (+Potion & Shards)', used: false },
    { id: `cy${index + 1}-altar`, kind: 'upgrade_altar', x: late.x + late.w * 0.45, y: late.y, label: 'Holo-Relay Terminal (Choose 1 of 3)', used: false },
    { id: `cy${index + 1}-fountain`, kind: 'fountain', x: exitSurf.x + 48, y: exitSurf.y, label: 'Nano-Med Station (+2 HP / +2 MP)', used: false },
    { id: `cy${index + 1}-door`, kind: 'exit_door', x: doorX, y: exitSurf.y, label: exitLabel, used: false, locked: true },
  ];
  const hidingSpots: HidingSpot[] = index === 4
    ? []
    : [spot(map, `cy${index + 1}-h1`, a.x + 40, a.y, 'alcove'), spot(map, `cy${index + 1}-h2`, mid.x + 30, mid.y, 'curtain')];
  const spawns = placeRoster(map, ROSTERS[index]);
  const tier = TIERS[index];
  return {
    index,
    roomNumber: index + 1,
    raidId: 'cyberpunk_city',
    environment: 'cyberpunk',
    corruptionStage: (index + 1) as 1 | 2 | 3 | 4 | 5,
    name,
    bossName,
    isBigBossRoom: index === 4,
    worldWidth: map.W,
    worldHeight: map.H,
    floorY: map.F,
    spawnX: map.spawn[0],
    spawnY: map.spawn[1],
    bossZoneStartX: map.bossZone,
    exitDoorX: doorX,
    theme: THEMES[index],
    platforms: map.platforms,
    torches: [],
    interactables,
    hidingSpots,
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, tier, m, f),
  };
}

export const NEO_TOKYO_ROOMS: StageDef[] = [0, 1, 2, 3, 4].map(build);

export function neoMapForStage(stage: { raidId?: string; environment?: string; isCamp?: boolean; roomNumber?: number }): NeoMap | null {
  if (stage.raidId !== 'cyberpunk_city' || stage.environment !== 'cyberpunk' || stage.isCamp) return null;
  const i = Math.max(0, Math.min(4, (stage.roomNumber || 1) - 1));
  return NEO_MAPS[i];
}

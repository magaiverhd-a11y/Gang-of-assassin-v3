import { buildEnemies, type EnemySpawn } from './level';
import type {
  CharacterId,
  HidingSpot,
  Interactable,
  Platform,
  SecretWall,
  StageDef,
  StageTheme,
  TorchProp,
} from './types';

export type EspionageMissionType = 'full_contract' | 'assassination' | 'intel_heist';
export type EspionagePartySize = 1 | 2 | 3 | 4;
export type EspionageAlertState = 'GHOST' | 'SUSPICIOUS' | 'HUNTED';

export interface EspionageFloorDef {
  code: string;
  name: string;
  y: number;
}

export const ESPIONAGE_WORLD_W = 4600;
export const ESPIONAGE_WORLD_H = 1680;
export const ESPIONAGE_FLOOR_Y = 1520;

export const ESPIONAGE_FLOORS: readonly EspionageFloorDef[] = [
  { code: 'B1', name: 'Flooded Undercroft', y: 1520 },
  { code: '1F', name: 'Grand Banquet Hall', y: 1240 },
  { code: '2F', name: 'Royal Library & Gallery', y: 960 },
  { code: '3F', name: 'High Chancellery', y: 680 },
  { code: '4F', name: 'Moonlit Rooftop Belfry', y: 400 },
] as const;

export interface EspionageTargetSpec {
  id: string;
  name: string;
  title: string;
  floorCode: string;
  spawnX: number;
  spawnY: number;
  patrolRadius: number;
  enemyType: 'masquerade_fencer' | 'acolyte' | 'knight';
  hp: number;
}

export const ESPIONAGE_TARGET_SPECS: readonly EspionageTargetSpec[] = [
  {
    id: 'target_cassian',
    name: 'Lord Cassian · The Spymaster',
    title: 'Lord Cassian',
    floorCode: '1F',
    spawnX: 3320,
    spawnY: 1240,
    patrolRadius: 210,
    enemyType: 'masquerade_fencer',
    hp: 18,
  },
  {
    id: 'target_seraphine',
    name: 'Lady Seraphine · The Poisoner',
    title: 'Lady Seraphine',
    floorCode: '2F',
    spawnX: 1320,
    spawnY: 960,
    patrolRadius: 200,
    enemyType: 'acolyte',
    hp: 16,
  },
  {
    id: 'target_vane',
    name: 'Grand Inquisitor Vane · Arch-Warden',
    title: 'Inquisitor Vane',
    floorCode: '3F',
    spawnX: 1020,
    spawnY: 680,
    patrolRadius: 210,
    enemyType: 'knight',
    hp: 24,
  },
] as const;

export interface EspionageIntelSpec {
  id: string;
  name: string;
  floorCode: string;
  x: number;
  y: number;
}

export const ESPIONAGE_INTEL_SPECS: readonly EspionageIntelSpec[] = [
  {
    id: 'esp-intel-ledger',
    name: 'The Cipher Ledger',
    floorCode: 'B1',
    x: 3680,
    y: 1520,
  },
  {
    id: 'esp-intel-signet',
    name: 'Crimson Wax Signet',
    floorCode: '2F',
    x: 2340,
    y: 960,
  },
  {
    id: 'esp-intel-plans',
    name: 'Sovereign War Plans',
    floorCode: '3F',
    x: 3860,
    y: 680,
  },
] as const;

export const ESPIONAGE_MISSION_META: Record<
  EspionageMissionType,
  {
    label: string;
    shortDesc: string;
    requireTargets: boolean;
    requireIntel: boolean;
  }
> = {
  full_contract: {
    label: 'Full Shadow Contract',
    shortDesc: 'Eliminate all 3 High-Value Targets & recover all 3 Intelligence Relics, then extract.',
    requireTargets: true,
    requireIntel: true,
  },
  assassination: {
    label: 'Silent Assassination',
    shortDesc: 'Slip past 30+ palace guards, assassinate all 3 High-Value Targets, and extract unseen.',
    requireTargets: true,
    requireIntel: false,
  },
  intel_heist: {
    label: 'Ghost Intel Heist',
    shortDesc: 'Infiltrate all 5 stories to steal 3 Sovereign Intelligence Relics without killing a soul.',
    requireTargets: false,
    requireIntel: true,
  },
};

export interface EspionageTargetTracker {
  id: string;
  name: string;
  title: string;
  floorCode: string;
  eliminated: boolean;
  eliminatedSilently: boolean;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
}

export interface EspionageIntelTracker {
  id: string;
  name: string;
  floorCode: string;
  collected: boolean;
  x: number;
  y: number;
}

export interface EspionageState {
  active: boolean;
  missionType: EspionageMissionType;
  partySize: EspionagePartySize;
  allyCharacterIds: CharacterId[];
  elapsedSeconds: number;
  requireTargets: boolean;
  requireIntel: boolean;
  targets: EspionageTargetTracker[];
  intel: EspionageIntelTracker[];
  sabotagesDone: number;
  sabotagesTotal: number;
  extractionUnlocked: boolean;
  /** 0 = calm ghost, 1..49 = suspicious, 50..100 = hunted */
  alarmLevel: number;
  alertState: EspionageAlertState;
  timesSpotted: number;
  silentKills: number;
  totalKills: number;
  initialGuardCount: number;
  allyRevives: number;
  toastTitle: string;
  toastSub: string;
  toastTimer: number;
  completed: boolean;
  failed: boolean;
  grade: string;
  extractedAtName: string;
}

export interface EspionageBlueprintGuard {
  x: number;
  y: number;
  alerted: boolean;
  isTarget: boolean;
}

export interface EspionageHudSnapshot {
  active: boolean;
  missionType: EspionageMissionType;
  missionLabel: string;
  partySize: EspionagePartySize;
  elapsedSeconds: number;
  currentFloorCode: string;
  currentFloorName: string;
  requireTargets: boolean;
  requireIntel: boolean;
  targets: EspionageTargetTracker[];
  intel: EspionageIntelTracker[];
  sabotagesDone: number;
  sabotagesTotal: number;
  extractionUnlocked: boolean;
  alarmLevel: number;
  alertState: EspionageAlertState;
  timesSpotted: number;
  silentKills: number;
  totalKills: number;
  guardsBypassed: number;
  allyRevives: number;
  toastTitle: string;
  toastSub: string;
  completed: boolean;
  failed: boolean;
  grade: string;
  extractedAtName: string;
  playerX: number;
  playerY: number;
  playerHidden: boolean;
  worldWidth: number;
  worldHeight: number;
  allies: Array<{
    id: string;
    name: string;
    characterId: CharacterId;
    hp: number;
    maxHp: number;
    alive: boolean;
    x: number;
    y: number;
    hidden: boolean;
    nearPlayer: boolean;
  }>;
  blueprintGuards: EspionageBlueprintGuard[];
  extractionPoints: Array<{ id: string; label: string; x: number; y: number }>;
  hidingSpotCount: number;
}

export function getFloorForY(y: number): EspionageFloorDef {
  if (y <= 530) return ESPIONAGE_FLOORS[4];
  if (y <= 810) return ESPIONAGE_FLOORS[3];
  if (y <= 1090) return ESPIONAGE_FLOORS[2];
  if (y <= 1370) return ESPIONAGE_FLOORS[1];
  return ESPIONAGE_FLOORS[0];
}

export function computeEspionageGrade(state: EspionageState): string {
  if (state.failed) return 'F · COMPROMISED';
  const nonTargetKills = Math.max(
    0,
    state.totalKills - state.targets.filter((t) => t.eliminated).length
  );
  if (state.timesSpotted === 0 && nonTargetKills === 0) {
    return 'S+ · PHANTOM GHOST';
  }
  if (state.timesSpotted === 0) {
    return 'S · UNSEEN SHADOW';
  }
  if (state.timesSpotted <= 2) {
    return 'A · MASTER ASSASSIN';
  }
  if (state.timesSpotted <= 5) {
    return 'B · NIGHT INFILTRATOR';
  }
  return 'C · LOUD CONTRACT';
}

function makeTorches(pairs: Array<[number, number]>): TorchProp[] {
  return pairs.map(([x, y], i) => ({ x, y, phase: i * 0.9 }));
}

/** Breakable secret spy passages connecting rooms & bypassing heavy guard chokepoints! */
export function getEspionageSecretWalls(): SecretWall[] {
  return [
    {
      id: 'esp-secret-sewer-vault',
      x: 3120,
      y: 1520 - 94,
      w: 36,
      h: 94,
      hp: 3,
      maxHp: 3,
      broken: false,
      flashTimer: 0,
      rewardRelic: false,
    },
    {
      id: 'esp-secret-banquet-pantry',
      x: 1860,
      y: 1240 - 94,
      w: 36,
      h: 94,
      hp: 3,
      maxHp: 3,
      broken: false,
      flashTimer: 0,
      rewardRelic: true,
    },
    {
      id: 'esp-secret-library-study',
      x: 2790,
      y: 960 - 94,
      w: 36,
      h: 94,
      hp: 3,
      maxHp: 3,
      broken: false,
      flashTimer: 0,
      rewardRelic: true,
    },
  ];
}

/**
 * Helper to create a segmented floor with deliberate stairwell / drop-grate openings
 * so spies can jump up stair landings or silently drop down grates onto unaware patrols!
 */
function buildStoryDeck(
  prefix: string,
  y: number,
  segments: Array<{ x1: number; x2: number; style?: Platform['style'] }>
): Platform[] {
  return segments.map((seg, i) => ({
    id: `${prefix}-deck-${i}`,
    x: seg.x1,
    y,
    w: seg.x2 - seg.x1,
    h: 18,
    oneWay: true,
    style: seg.style ?? 'stone',
  }));
}

/**
 * Interior vertical masonry partition wall that blocks sightlines and divides a floor into
 * distinct espionage rooms, leaving a 108px upper ventilation / chandelier crawl-gap at the top!
 */
function makePartitionWall(id: string, x: number, floorY: number): Platform {
  const wallH = 166;
  return {
    id,
    x,
    y: floorY - wallH,
    w: 24,
    h: wallH,
    oneWay: false,
    style: 'pillar',
  };
}

/**
 * Builds THE VELVET BASTILLE — ONE deeply complex, 5-story architectural espionage palace!
 * 4,600px wide × 1,680px tall · 5 floors · 26 hiding spots · 30+ guards · 3 HVT targets · 3 intel relics · 2 extraction points.
 */
export function createVelvetBastilleStage(missionType: EspionageMissionType): StageDef {
  const b1 = 1520;
  const f1 = 1240;
  const f2 = 960;
  const f3 = 680;
  const f4 = 400;

  const theme: StageTheme = {
    skyTop: '#060811',
    skyBottom: '#131728',
    moonColor: '#e2e8f0',
    parallaxColor: '#0c101d',
    archColor: '#1a1f33',
    windowColor: '#94a3b8',
    stoneFill: '#171923',
    stoneTop: '#475569',
    bossFloorTop: '#7f1d1d',
  };

  const platforms: Platform[] = [
    // =========================================================================
    // B1: SOLID FOUNDATION FLOOR (y = 1520) — Sewer Dock, Cistern & Archive
    // =========================================================================
    { id: 'vb-b1-solid', x: 0, y: b1, w: ESPIONAGE_WORLD_W, h: 200, style: 'crypt_slab' },
    // Interior walls on B1 (with upper vent gap!)
    makePartitionWall('vb-wall-b1-1', 1560, b1),
    makePartitionWall('vb-wall-b1-2', 3100, b1),

    // Intermediate stairwell / catwalk landings B1 -> 1F (y = 1380)
    { id: 'vb-st-b1-w1', x: 380, y: 1380, w: 200, h: 16, oneWay: true, style: 'timber' },
    { id: 'vb-st-b1-c1', x: 1410, y: 1380, w: 280, h: 16, oneWay: true, style: 'grate' },
    { id: 'vb-st-b1-c2', x: 2440, y: 1380, w: 210, h: 16, oneWay: true, style: 'timber' },
    { id: 'vb-st-b1-e1', x: 3960, y: 1380, w: 220, h: 16, oneWay: true, style: 'timber' },

    // =========================================================================
    // 1F: GRAND BANQUET HALL & CLOISTER WALK (y = 1240)
    // =========================================================================
    ...buildStoryDeck('vb-f1', f1, [
      { x1: 60, x2: 430, style: 'stone' },
      { x1: 520, x2: 1440, style: 'stone' },
      { x1: 1540, x2: 2460, style: 'stone' },
      { x1: 2560, x2: 3980, style: 'boss_floor' },
      { x1: 4080, x2: 4540, style: 'stone' },
    ]),
    // Ceiling ventilation grates bridging stairwell openings (can drop through!)
    { id: 'vb-f1-grate-1', x: 430, y: f1, w: 90, h: 14, oneWay: true, style: 'grate' },
    { id: 'vb-f1-grate-2', x: 1440, y: f1, w: 100, h: 14, oneWay: true, style: 'grate' },
    { id: 'vb-f1-grate-3', x: 2460, y: f1, w: 100, h: 14, oneWay: true, style: 'grate' },
    { id: 'vb-f1-grate-4', x: 3980, y: f1, w: 100, h: 14, oneWay: true, style: 'grate' },
    // Interior room dividers on 1F (leaves upper chandelier space open!)
    makePartitionWall('vb-wall-f1-1', 1200, f1),
    makePartitionWall('vb-wall-f1-2', 2740, f1),

    // Intermediate chandelier beams & stairwell landings 1F -> 2F (y = 1100)
    { id: 'vb-st-f1-w1', x: 660, y: 1100, w: 220, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f1-c1', x: 1120, y: 1100, w: 210, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f1-c2', x: 1960, y: 1100, w: 230, h: 16, oneWay: true, style: 'timber' },
    { id: 'vb-st-f1-e1', x: 2660, y: 1100, w: 220, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f1-e2', x: 3480, y: 1100, w: 240, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f1-far', x: 4220, y: 1100, w: 200, h: 16, oneWay: true, style: 'timber' },

    // =========================================================================
    // 2F: ROYAL LIBRARY, GALLERY & CONSERVATORY (y = 960)
    // =========================================================================
    ...buildStoryDeck('vb-f2', f2, [
      { x1: 80, x2: 700, style: 'timber' },
      { x1: 800, x2: 1980, style: 'stone' },
      { x1: 2080, x2: 3500, style: 'stone' },
      { x1: 3600, x2: 4520, style: 'timber' },
    ]),
    { id: 'vb-f2-grate-1', x: 700, y: f2, w: 100, h: 14, oneWay: true, style: 'grate' },
    { id: 'vb-f2-grate-2', x: 1980, y: f2, w: 100, h: 14, oneWay: true, style: 'grate' },
    { id: 'vb-f2-grate-3', x: 3500, y: f2, w: 100, h: 14, oneWay: true, style: 'grate' },
    // Interior Library Walls dividing West Gallery, Central Vault, and East Conservatory
    makePartitionWall('vb-wall-f2-1', 1840, f2),
    makePartitionWall('vb-wall-f2-2', 2840, f2),

    // Intermediate bookcase balconies & stairwell landings 2F -> 3F (y = 820)
    { id: 'vb-st-f2-w1', x: 340, y: 820, w: 210, h: 16, oneWay: true, style: 'timber' },
    { id: 'vb-st-f2-c1', x: 1480, y: 820, w: 240, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f2-c2', x: 2240, y: 820, w: 220, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f2-e1', x: 2760, y: 820, w: 220, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f2-e2', x: 3880, y: 820, w: 230, h: 16, oneWay: true, style: 'timber' },

    // =========================================================================
    // 3F: HIGH CHANCELLERY & CLOCKWORK WATCHTOWER (y = 680)
    // =========================================================================
    ...buildStoryDeck('vb-f3', f3, [
      { x1: 120, x2: 1480, style: 'stone' },
      { x1: 1580, x2: 2780, style: 'obsidian' },
      { x1: 2880, x2: 4480, style: 'stone' },
    ]),
    { id: 'vb-f3-grate-1', x: 1480, y: f3, w: 100, h: 14, oneWay: true, style: 'grate' },
    { id: 'vb-f3-grate-2', x: 2780, y: f3, w: 100, h: 14, oneWay: true, style: 'grate' },
    // Interior Chancellery security walls
    makePartitionWall('vb-wall-f3-1', 1420, f3),
    makePartitionWall('vb-wall-f3-2', 3220, f3),

    // Attic skylight rafters 3F -> 4F Rooftop (y = 540)
    { id: 'vb-st-f3-w1', x: 560, y: 540, w: 220, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f3-c1', x: 1340, y: 540, w: 240, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f3-c2', x: 2320, y: 540, w: 230, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f3-e1', x: 3140, y: 540, w: 230, h: 16, oneWay: true, style: 'rafter' },
    { id: 'vb-st-f3-e2', x: 4060, y: 540, w: 220, h: 16, oneWay: true, style: 'bridge' },

    // =========================================================================
    // 4F: MOONLIT ROOFTOP RAFTERS & BELFRY CATWALKS (y = 400)
    // =========================================================================
    ...buildStoryDeck('vb-f4', f4, [
      { x1: 180, x2: 1180, style: 'bridge' },
      { x1: 1280, x2: 2460, style: 'bridge' },
      { x1: 2560, x2: 3740, style: 'bridge' },
      { x1: 3840, x2: 4480, style: 'stone' },
    ]),
    // Skylight drop grates leading straight down into 3F & Chancellery!
    { id: 'vb-f4-skylight-1', x: 1180, y: f4, w: 100, h: 14, oneWay: true, style: 'grate' },
    { id: 'vb-f4-skylight-2', x: 2460, y: f4, w: 100, h: 14, oneWay: true, style: 'grate' },
    { id: 'vb-f4-skylight-3', x: 3740, y: f4, w: 100, h: 14, oneWay: true, style: 'grate' },
  ];

  // ===========================================================================
  // 26 HAND-PLACED HIDING SPOTS ACROSS ALL 5 STORIES!
  // ===========================================================================
  const hidingSpots: HidingSpot[] = [
    // B1 — Flooded Undercroft (6 alcoves & drapes)
    { id: 'vb-h-b1-1', x: 320, y: b1, w: 94, h: 118, kind: 'alcove' },
    { id: 'vb-h-b1-2', x: 920, y: b1, w: 94, h: 118, kind: 'alcove' },
    { id: 'vb-h-b1-3', x: 1430, y: b1, w: 94, h: 118, kind: 'alcove' },
    { id: 'vb-h-b1-4', x: 2040, y: b1, w: 94, h: 118, kind: 'alcove' },
    { id: 'vb-h-b1-5', x: 2820, y: b1, w: 94, h: 118, kind: 'alcove' },
    { id: 'vb-h-b1-6', x: 3440, y: b1, w: 94, h: 118, kind: 'alcove' },

    // 1F — Grand Banquet Hall (6 lush crimson velvet curtains & niches)
    { id: 'vb-h-f1-1', x: 260, y: f1, w: 96, h: 122, kind: 'curtain' },
    { id: 'vb-h-f1-2', x: 820, y: f1, w: 96, h: 122, kind: 'curtain' },
    { id: 'vb-h-f1-3', x: 1320, y: f1, w: 96, h: 122, kind: 'alcove' },
    { id: 'vb-h-f1-4', x: 2080, y: f1, w: 96, h: 122, kind: 'curtain' },
    { id: 'vb-h-f1-5', x: 2960, y: f1, w: 96, h: 122, kind: 'curtain' },
    { id: 'vb-h-f1-6', x: 3760, y: f1, w: 96, h: 122, kind: 'curtain' },

    // 2F — Royal Library & Gallery (6 tapestry curtains & book alcoves)
    { id: 'vb-h-f2-1', x: 480, y: f2, w: 94, h: 120, kind: 'alcove' },
    { id: 'vb-h-f2-2', x: 1040, y: f2, w: 96, h: 120, kind: 'curtain' },
    { id: 'vb-h-f2-3', x: 1640, y: f2, w: 94, h: 120, kind: 'alcove' },
    { id: 'vb-h-f2-4', x: 2180, y: f2, w: 96, h: 120, kind: 'curtain' },
    { id: 'vb-h-f2-5', x: 3120, y: f2, w: 96, h: 120, kind: 'curtain' },
    { id: 'vb-h-f2-6', x: 4040, y: f2, w: 94, h: 120, kind: 'alcove' },

    // 3F — High Chancellery (5 gilded drapes & watchtower alcoves)
    { id: 'vb-h-f3-1', x: 440, y: f3, w: 94, h: 118, kind: 'curtain' },
    { id: 'vb-h-f3-2', x: 1260, y: f3, w: 94, h: 118, kind: 'alcove' },
    { id: 'vb-h-f3-3', x: 1960, y: f3, w: 96, h: 118, kind: 'curtain' },
    { id: 'vb-h-f3-4', x: 2960, y: f3, w: 94, h: 118, kind: 'alcove' },
    { id: 'vb-h-f3-5', x: 3560, y: f3, w: 96, h: 118, kind: 'curtain' },

    // 4F — Moonlit Rooftop Belfry (3 chimney shadow alcoves)
    { id: 'vb-h-f4-1', x: 820, y: f4, w: 92, h: 112, kind: 'alcove' },
    { id: 'vb-h-f4-2', x: 2120, y: f4, w: 92, h: 112, kind: 'alcove' },
    { id: 'vb-h-f4-3', x: 3420, y: f4, w: 92, h: 112, kind: 'alcove' },
  ];

  // ===========================================================================
  // 30 PATROLLING GUARDS + 3 HIGH-VALUE CONTRACT TARGETS ACROSS ALL 5 FLOORS!
  // ===========================================================================
  const spawns: EnemySpawn[] = [
    // --- B1: Undercroft & Archive Patrols (7 guards) ---
    { type: 'skeleton', x: 680, y: b1, facing: -1, patrolRadius: 190 },
    { type: 'knight', x: 1240, y: b1, facing: 1, patrolRadius: 210 },
    { type: 'velvet_butler', x: 1840, y: b1, facing: -1, patrolRadius: 180 },
    { type: 'skeleton', x: 2380, y: b1, facing: 1, patrolRadius: 220 },
    { type: 'knight', x: 2940, y: b1, facing: -1, patrolRadius: 120 },
    { type: 'wraith', x: 3420, y: b1 - 65, facing: -1, patrolRadius: 220 },
    { type: 'knight', x: 3920, y: b1, facing: -1, patrolRadius: 230 },

    // --- 1F: Grand Banquet Hall Patrols (7 guards) ---
    { type: 'velvet_butler', x: 640, y: f1, facing: 1, patrolRadius: 170 },
    { type: 'masquerade_fencer', x: 1020, y: f1, facing: -1, patrolRadius: 150 },
    { type: 'velvet_butler', x: 1740, y: f1, facing: 1, patrolRadius: 210 },
    { type: 'knight', x: 2320, y: f1, facing: -1, patrolRadius: 220 },
    { type: 'chandelier_imp', x: 2040, y: f1 - 90, facing: -1, patrolRadius: 240 },
    { type: 'masquerade_fencer', x: 3740, y: f1, facing: -1, patrolRadius: 190 },
    { type: 'velvet_butler', x: 4280, y: f1, facing: -1, patrolRadius: 140 },

    // --- 2F: Royal Library & Gallery Patrols (7 guards) ---
    { type: 'velvet_butler', x: 360, y: f2, facing: 1, patrolRadius: 180 },
    { type: 'masquerade_fencer', x: 960, y: f2, facing: 1, patrolRadius: 170 },
    { type: 'acolyte', x: 1640, y: f2, facing: -1, patrolRadius: 150 },
    { type: 'knight', x: 2160, y: f2, facing: 1, patrolRadius: 140 },
    { type: 'masquerade_fencer', x: 2620, y: f2, facing: -1, patrolRadius: 160 },
    { type: 'velvet_butler', x: 3240, y: f2, facing: 1, patrolRadius: 220 },
    { type: 'chandelier_imp', x: 3960, y: f2 - 80, facing: -1, patrolRadius: 230 },

    // --- 3F: High Chancellery Patrols (6 guards) ---
    { type: 'knight', x: 480, y: f3, facing: 1, patrolRadius: 190 },
    { type: 'masquerade_fencer', x: 1840, y: f3, facing: 1, patrolRadius: 200 },
    { type: 'knight', x: 2440, y: f3, facing: -1, patrolRadius: 220 },
    { type: 'acolyte', x: 3040, y: f3, facing: -1, patrolRadius: 130 },
    { type: 'knight', x: 3580, y: f3, facing: 1, patrolRadius: 180 },
    { type: 'masquerade_fencer', x: 4160, y: f3, facing: -1, patrolRadius: 180 },

    // --- 4F: Moonlit Rooftop Lookouts (3 aerial scouts) ---
    { type: 'gargoyle', x: 980, y: f4 - 75, facing: 1, patrolRadius: 280 },
    { type: 'bat', x: 2240, y: f4 - 85, facing: -1, patrolRadius: 320 },
    { type: 'gargoyle', x: 3560, y: f4 - 75, facing: -1, patrolRadius: 280 },
  ];

  // Add the 3 High-Value Contract Targets (always present in the palace; required in Full & Assassination modes!)
  for (const target of ESPIONAGE_TARGET_SPECS) {
    spawns.push({
      type: target.enemyType,
      x: target.spawnX,
      y: target.spawnY,
      facing: -1,
      patrolRadius: target.patrolRadius,
      customName: target.name,
      customHp: target.hp,
      customScaleW: 40,
      customScaleH: 64,
    });
  }

  // ===========================================================================
  // INTERACTABLES: 3 INTEL RELICS, 2 ALARM SABOTAGE PANELS, 2 EXTRACTIONS, SUPPLIES
  // ===========================================================================
  const interactables: Interactable[] = [
    // 3 Recoverable Intelligence Relics
    ...ESPIONAGE_INTEL_SPECS.map((item) => ({
      id: item.id,
      kind: 'espionage_intel' as const,
      x: item.x,
      y: item.y,
      label: `Steal ${item.name} [${item.floorCode}]`,
      used: false,
    })),
    // 2 Palace Alarm Panels you can Sabotage to shrink guard sightlines & lower alert!
    {
      id: 'esp-sabotage-banquet',
      kind: 'espionage_sabotage',
      x: 1580,
      y: f1,
      label: 'Sabotage Palace Watch Bell (-15% Guard Vision & Calm Alert)',
      used: false,
    },
    {
      id: 'esp-sabotage-chancellery',
      kind: 'espionage_sabotage',
      x: 2140,
      y: f3,
      label: 'Sabotage Chancellery Alarm Relay (-15% Guard Vision & Calm Alert)',
      used: false,
    },
    // 2 Extraction Points (Sewer Dock West & Rooftop Belfry East) — unlock when objectives complete!
    {
      id: 'esp-extract-dock',
      kind: 'espionage_extract',
      x: 145,
      y: b1,
      label: 'Shadow Skiff Extraction [B1 West Dock]',
      used: false,
      locked: true,
    },
    {
      id: 'esp-extract-roof',
      kind: 'espionage_extract',
      x: 4380,
      y: f4,
      label: 'Belfry Rope Extraction [4F East Roof]',
      used: false,
      locked: true,
    },
    // Tactical spy caches tucked away in quiet side alcoves
    {
      id: 'esp-cache-cellar',
      kind: 'chest',
      x: 2660,
      y: b1,
      label: 'Smuggler Stash (Supplies)',
      used: false,
    },
    {
      id: 'esp-fountain-gallery',
      kind: 'fountain',
      x: 4360,
      y: f2,
      label: 'Conservatory Moon-Font (Restore HP/MP)',
      used: false,
    },
  ];

  const torches = makeTorches([
    // B1
    [240, b1 - 115], [1040, b1 - 115], [1920, b1 - 115], [2720, b1 - 115], [3580, b1 - 115], [4280, b1 - 115],
    // 1F
    [320, f1 - 120], [1120, f1 - 120], [1940, f1 - 120], [2860, f1 - 120], [3580, f1 - 120], [4340, f1 - 120],
    // 2F
    [420, f2 - 120], [1340, f2 - 120], [2280, f2 - 120], [3180, f2 - 120], [4120, f2 - 120],
    // 3F
    [520, f3 - 115], [1640, f3 - 115], [2540, f3 - 115], [3460, f3 - 115], [4220, f3 - 115],
    // 4F
    [680, f4 - 95], [1860, f4 - 95], [3080, f4 - 95], [4360, f4 - 95],
  ]);

  const meta = ESPIONAGE_MISSION_META[missionType];

  return {
    index: 0,
    roomNumber: 1,
    raidId: 'noble_mansion',
    environment: 'mansion',
    isBigBossRoom: false,
    name: `The Velvet Bastille · ${meta.label}`,
    bossName: 'Shadow Contract',
    worldWidth: ESPIONAGE_WORLD_W,
    worldHeight: ESPIONAGE_WORLD_H,
    floorY: b1,
    bossZoneStartX: ESPIONAGE_WORLD_W + 400, // No forced boss lock-in!
    exitDoorX: 4380,
    theme,
    platforms,
    torches,
    hidingSpots,
    interactables,
    createEnemies: (hpMult = 1, flatHp = 0) => buildEnemies(spawns, 2, hpMult, flatHp),
  };
}

import { buildEnemies, EnemySpawn, withUndergroundPassage } from './level';
import { EnemyType, Platform, RaidId, StageDef, StageTheme } from './types';

const FLOOR = 860;
const HEIGHT = 1080;

interface RoomBuilderConfig {
  raidId: RaidId;
  env: NonNullable<StageDef['environment']>;
  prefix: string;
  index: number;
  roomNumber: number;
  name: string;
  bossName: string;
  nextLabel: string;
  theme: StageTheme;
  layoutKind: 'high_spire' | 'split_decks' | 'stepped_keep' | 'gauntlet_hall';
  spawns: EnemySpawn[];
  brazierLabel: string;
  chestLabel: string;
  altarLabel: string;
  fountainLabel: string;
  tunnelChestLabel: string;
  extraPlatforms?: Platform[];
}

function makeExpandedRoom(cfg: RoomBuilderConfig): StageDef {
  const W = 4260;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
    { id: `${cfg.prefix}${cfg.roomNumber}-f1`, x: 0, y: FLOOR, w: 1220, h: 220, style: 'stone' },
    { id: `${cfg.prefix}${cfg.roomNumber}-f2`, x: 1350, y: FLOOR, w: 1840, h: 220, style: 'stone' },
  ];

  if (cfg.layoutKind === 'high_spire') {
    platforms.push(
      { id: `${cfg.prefix}${cfg.roomNumber}-p1`, x: 340, y: 720, w: 230, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p2`, x: 640, y: 585, w: 240, h: 18, oneWay: true, style: 'bridge' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p3`, x: 960, y: 465, w: 320, h: 20, oneWay: true, style: 'rafter' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p4`, x: 1180, y: 745, w: 190, h: 16, oneWay: true, style: 'timber', crumbling: true },
      { id: `${cfg.prefix}${cfg.roomNumber}-p5`, x: 1580, y: 660, w: 260, h: 18, oneWay: true, style: 'bridge' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p6`, x: 1960, y: 525, w: 290, h: 20, oneWay: true, style: 'rafter' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p7`, x: 2420, y: 690, w: 280, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p8`, x: 2820, y: 555, w: 240, h: 20, oneWay: true, style: 'rafter' }
    );
  } else if (cfg.layoutKind === 'split_decks') {
    platforms.push(
      { id: `${cfg.prefix}${cfg.roomNumber}-p1`, x: 300, y: 725, w: 260, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p2`, x: 680, y: 620, w: 320, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p3`, x: 1160, y: 710, w: 240, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: `${cfg.prefix}${cfg.roomNumber}-p4`, x: 1520, y: 615, w: 360, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p5`, x: 1740, y: 475, w: 280, h: 20, oneWay: true, style: 'rafter' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p6`, x: 2180, y: 680, w: 310, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p7`, x: 2640, y: 560, w: 320, h: 20, oneWay: true, style: 'rafter' }
    );
  } else if (cfg.layoutKind === 'stepped_keep') {
    platforms.push(
      { id: `${cfg.prefix}${cfg.roomNumber}-pl1`, x: 610, y: 685, w: 72, h: 175, style: 'pillar' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p1`, x: 350, y: 735, w: 230, h: 18, oneWay: true, style: 'stone' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p2`, x: 740, y: 605, w: 320, h: 18, oneWay: true, style: 'stone' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p3`, x: 1185, y: 735, w: 195, h: 18, oneWay: true, style: 'bridge' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p4`, x: 1540, y: 695, w: 280, h: 18, oneWay: true, style: 'stone' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p5`, x: 1940, y: 560, w: 320, h: 20, oneWay: true, style: 'rafter' },
      { id: `${cfg.prefix}${cfg.roomNumber}-pl2`, x: 2450, y: 660, w: 76, h: 200, style: 'pillar' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p6`, x: 2560, y: 640, w: 290, h: 18, oneWay: true, style: 'stone' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p7`, x: 2920, y: 525, w: 240, h: 20, oneWay: true, style: 'rafter' }
    );
  } else {
    platforms.push(
      { id: `${cfg.prefix}${cfg.roomNumber}-p1`, x: 320, y: 715, w: 240, h: 18, oneWay: true, style: 'bridge' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p2`, x: 690, y: 590, w: 280, h: 18, oneWay: true, style: 'rafter' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p3`, x: 1170, y: 730, w: 210, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: `${cfg.prefix}${cfg.roomNumber}-p4`, x: 1520, y: 680, w: 300, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p5`, x: 1920, y: 540, w: 280, h: 20, oneWay: true, style: 'rafter' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p6`, x: 2340, y: 660, w: 320, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}${cfg.roomNumber}-p7`, x: 2770, y: 545, w: 270, h: 20, oneWay: true, style: 'rafter' }
    );
  }

  if (cfg.extraPlatforms) {
    platforms.push(...cfg.extraPlatforms);
  }

  platforms.push(
    { id: `${cfg.prefix}${cfg.roomNumber}-boss`, x: 3280, y: FLOOR, w: 980, h: 220, style: 'boss_floor' },
    { id: `${cfg.prefix}${cfg.roomNumber}-bp1`, x: 3440, y: 720, w: 220, h: 18, oneWay: true, style: 'timber' },
    { id: `${cfg.prefix}${cfg.roomNumber}-bp2`, x: 3860, y: 720, w: 220, h: 18, oneWay: true, style: 'timber' },
    { id: `${cfg.prefix}${cfg.roomNumber}-br`, x: 3630, y: 575, w: 260, h: 20, oneWay: true, style: 'rafter' }
  );

  const stage: StageDef = {
    index: cfg.index,
    roomNumber: cfg.roomNumber,
    raidId: cfg.raidId,
    environment: cfg.env,
    name: cfg.name,
    bossName: cfg.bossName,
    worldWidth: W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 3260,
    exitDoorX: 4160,
    theme: cfg.theme,
    platforms,
    torches: [
      { x: 180, y: 755, phase: 0.3 },
      { x: 960, y: 755, phase: 1.5 },
      { x: 1940, y: 755, phase: 2.7 },
      { x: 2780, y: 755, phase: 3.8 },
      { x: 3560, y: 735, phase: 0.9 },
      { x: 3960, y: 735, phase: 2.1 },
    ],
    interactables: [
      { id: `${cfg.prefix}${cfg.roomNumber}-brz`, kind: 'brazier', x: 210, y: FLOOR, label: cfg.brazierLabel, used: false },
      {
        id: `${cfg.prefix}${cfg.roomNumber}-chest`,
        kind: 'chest',
        x: cfg.layoutKind === 'high_spire' ? 1110 : 880,
        y: cfg.layoutKind === 'high_spire' ? 465 : 605,
        label: cfg.chestLabel,
        used: false,
      },
      { id: `${cfg.prefix}${cfg.roomNumber}-altar`, kind: 'upgrade_altar', x: 2300, y: FLOOR, label: cfg.altarLabel, used: false },
      { id: `${cfg.prefix}${cfg.roomNumber}-font`, kind: 'fountain', x: 3340, y: FLOOR, label: cfg.fountainLabel, used: false },
      { id: `${cfg.prefix}${cfg.roomNumber}-door`, kind: 'exit_door', x: 4160, y: FLOOR, label: cfg.nextLabel, used: false, locked: true },
    ],
    hidingSpots: [
      { id: `${cfg.prefix}${cfg.roomNumber}-h1`, x: 490, y: FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: `${cfg.prefix}${cfg.roomNumber}-h2`, x: 2060, y: FLOOR, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(cfg.spawns, Math.floor(cfg.index / 2), m, f),
  };

  return withUndergroundPassage(stage, {
    idPrefix: `${cfg.prefix}${cfg.roomNumber}`,
    startX: 1740,
    endX: 2940,
    grateInX: 1800,
    grateOutX: 2800,
    chestLabel: cfg.tunnelChestLabel,
  });
}

function makeFinalBossRoom(cfg: {
  raidId: RaidId;
  env: NonNullable<StageDef['environment']>;
  prefix: string;
  name: string;
  bossName: string;
  bossType: EnemyType;
  doorLabel: string;
  theme: StageTheme;
  extraPlatforms?: Platform[];
}): StageDef {
  const W = 1720;
  return {
    index: 4,
    roomNumber: 5,
    raidId: cfg.raidId,
    environment: cfg.env,
    isBigBossRoom: true,
    name: cfg.name,
    bossName: cfg.bossName,
    worldWidth: W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 200,
    exitDoorX: 1620,
    theme: cfg.theme,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'wall-right', x: W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: `${cfg.prefix}5-floor`, x: 0, y: FLOOR, w: W, h: 220, style: 'boss_floor' },
      { id: `${cfg.prefix}5-p1`, x: 240, y: 715, w: 230, h: 18, oneWay: true, style: 'timber' },
      { id: `${cfg.prefix}5-p2`, x: 740, y: 605, w: 260, h: 20, oneWay: true, style: 'rafter' },
      { id: `${cfg.prefix}5-p3`, x: 1240, y: 715, w: 230, h: 18, oneWay: true, style: 'timber' },
      ...(cfg.extraPlatforms ?? []),
    ],
    torches: [
      { x: 210, y: 735, phase: 0.3 },
      { x: 640, y: 735, phase: 1.4 },
      { x: 1080, y: 735, phase: 2.6 },
      { x: 1500, y: 735, phase: 3.7 },
    ],
    interactables: [
      {
        id: `${cfg.prefix}5-door`,
        kind: 'exit_door',
        x: 1620,
        y: FLOOR,
        label: cfg.doorLabel,
        used: false,
        locked: true,
      },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [{ type: cfg.bossType, x: 1260, y: FLOOR, facing: -1, patrolRadius: 430, customName: cfg.bossName, customHp: 29, isBigBoss: true }],
        2,
        m,
        f
      ),
  };
}

// ============================================================================
// THEMES FOR ALL 7 NEW WORLDS
// ============================================================================
const CYBERPUNK_THEME_A: StageTheme = {
  skyTop: '#060718',
  skyBottom: '#1c0f36',
  moonColor: '#f472b6',
  parallaxColor: '#10122a',
  archColor: 'rgba(236, 72, 153, 0.34)',
  windowColor: 'rgba(34, 211, 238, 0.42)',
  stoneFill: '#181c2e',
  stoneTop: '#ec4899',
  bossFloorTop: '#22d3ee',
};

const CYBERPUNK_THEME_B: StageTheme = {
  skyTop: '#040b18',
  skyBottom: '#122240',
  moonColor: '#22d3ee',
  parallaxColor: '#0e162c',
  archColor: 'rgba(34, 211, 238, 0.34)',
  windowColor: 'rgba(236, 72, 153, 0.42)',
  stoneFill: '#141a2b',
  stoneTop: '#22d3ee',
  bossFloorTop: '#ec4899',
};

const PIRATE_ISLAND_THEME: StageTheme = {
  skyTop: '#172554',
  skyBottom: '#b45309',
  moonColor: '#fde047',
  parallaxColor: '#1e293b',
  archColor: 'rgba(245, 158, 11, 0.34)',
  windowColor: 'rgba(253, 224, 71, 0.4)',
  stoneFill: '#78350f',
  stoneTop: '#f59e0b',
  bossFloorTop: '#fbbf24',
};

const PIRATE_SHIP_THEME: StageTheme = {
  skyTop: '#0c182c',
  skyBottom: '#1e3a5f',
  moonColor: '#fef3c7',
  parallaxColor: '#132238',
  archColor: 'rgba(217, 119, 6, 0.36)',
  windowColor: 'rgba(251, 191, 36, 0.42)',
  stoneFill: '#451a03',
  stoneTop: '#d97706',
  bossFloorTop: '#f59e0b',
};

const PARADOX_RIFT_THEME: StageTheme = {
  skyTop: '#09051a',
  skyBottom: '#2e1065',
  moonColor: '#a5b4fc',
  parallaxColor: '#1b1038',
  archColor: 'rgba(129, 140, 248, 0.38)',
  windowColor: 'rgba(45, 212, 191, 0.4)',
  stoneFill: '#1e1636',
  stoneTop: '#818cf8',
  bossFloorTop: '#2dd4bf',
};

const MANSION_THEME_A: StageTheme = {
  skyTop: '#160812',
  skyBottom: '#3b1024',
  moonColor: '#fde68a',
  parallaxColor: '#240c1a',
  archColor: 'rgba(225, 29, 72, 0.34)',
  windowColor: 'rgba(251, 191, 36, 0.45)',
  stoneFill: '#2b1d26',
  stoneTop: '#e11d48',
  bossFloorTop: '#fbbf24',
};

const MANSION_THEME_B: StageTheme = {
  skyTop: '#120b1c',
  skyBottom: '#2d152c',
  moonColor: '#fef08a',
  parallaxColor: '#201026',
  archColor: 'rgba(245, 158, 11, 0.36)',
  windowColor: 'rgba(244, 63, 94, 0.4)',
  stoneFill: '#2a2130',
  stoneTop: '#fbbf24',
  bossFloorTop: '#e11d48',
};

const UNDERWATER_THEME_A: StageTheme = {
  skyTop: '#031526',
  skyBottom: '#0c4a6e',
  moonColor: '#7dd3fc',
  parallaxColor: '#072a42',
  archColor: 'rgba(56, 189, 248, 0.36)',
  windowColor: 'rgba(45, 212, 191, 0.45)',
  stoneFill: '#12354a',
  stoneTop: '#0ea5e9',
  bossFloorTop: '#2dd4bf',
};

const UNDERWATER_THEME_B: StageTheme = {
  skyTop: '#021a24',
  skyBottom: '#115e59',
  moonColor: '#99f6e4',
  parallaxColor: '#08333b',
  archColor: 'rgba(45, 212, 191, 0.36)',
  windowColor: 'rgba(56, 189, 248, 0.42)',
  stoneFill: '#103b45',
  stoneTop: '#2dd4bf',
  bossFloorTop: '#38bdf8',
};

const FROST_THEME_A: StageTheme = {
  skyTop: '#040b1c',
  skyBottom: '#162d5e',
  moonColor: '#e0f2fe',
  parallaxColor: '#0a1c38',
  archColor: 'rgba(125, 211, 252, 0.4)',
  windowColor: 'rgba(52, 211, 153, 0.45)',
  stoneFill: '#172d4d',
  stoneTop: '#bae6fd',
  bossFloorTop: '#38bdf8',
};

const FROST_THEME_B: StageTheme = {
  skyTop: '#060c20',
  skyBottom: '#1a244f',
  moonColor: '#f0f9ff',
  parallaxColor: '#0e1d3b',
  archColor: 'rgba(167, 139, 250, 0.4)',
  windowColor: 'rgba(125, 211, 252, 0.45)',
  stoneFill: '#1c3352',
  stoneTop: '#7dd3fc',
  bossFloorTop: '#34d399',
};

const BARBARIC_THEME_A: StageTheme = {
  skyTop: '#1c0c09',
  skyBottom: '#6b2012',
  moonColor: '#fdba74',
  parallaxColor: '#2d130d',
  archColor: 'rgba(239, 68, 68, 0.36)',
  windowColor: 'rgba(249, 115, 22, 0.44)',
  stoneFill: '#3b241d',
  stoneTop: '#dc2626',
  bossFloorTop: '#f97316',
};

const BARBARIC_THEME_B: StageTheme = {
  skyTop: '#18100d',
  skyBottom: '#572214',
  moonColor: '#fed7aa',
  parallaxColor: '#291712',
  archColor: 'rgba(249, 115, 22, 0.38)',
  windowColor: 'rgba(239, 68, 68, 0.42)',
  stoneFill: '#36231c',
  stoneTop: '#f97316',
  bossFloorTop: '#ef4444',
};

// ============================================================================
// 10. NEO-TOKYO 2099 (Vertical Building-Climbing Cyberpunk Campaign · 5 Bosses)
// ============================================================================
const NEO_TOKYO_THEMES: Record<1 | 2 | 3 | 4 | 5, StageTheme> = {
  1: {
    skyTop: '#050816',
    skyBottom: '#141e42',
    moonColor: '#38bdf8',
    parallaxColor: '#0b1026',
    archColor: 'rgba(236, 72, 153, 0.34)',
    windowColor: 'rgba(34, 211, 238, 0.42)',
    stoneFill: '#11182c',
    stoneTop: '#ec4899',
    bossFloorTop: '#22d3ee',
  },
  2: {
    skyTop: '#08051a',
    skyBottom: '#231048',
    moonColor: '#f472b6',
    parallaxColor: '#100c29',
    archColor: 'rgba(34, 211, 238, 0.34)',
    windowColor: 'rgba(236, 72, 153, 0.44)',
    stoneFill: '#151630',
    stoneTop: '#22d3ee',
    bossFloorTop: '#f43f5e',
  },
  3: {
    skyTop: '#040a1a',
    skyBottom: '#0d264d',
    moonColor: '#67e8f9',
    parallaxColor: '#0a142d',
    archColor: 'rgba(236, 72, 153, 0.36)',
    windowColor: 'rgba(56, 189, 248, 0.46)',
    stoneFill: '#101b33',
    stoneTop: '#38bdf8',
    bossFloorTop: '#ec4899',
  },
  4: {
    skyTop: '#040812',
    skyBottom: '#0c2036',
    moonColor: '#22d3ee',
    parallaxColor: '#081222',
    archColor: 'rgba(34, 211, 238, 0.38)',
    windowColor: 'rgba(250, 204, 21, 0.38)',
    stoneFill: '#0e172a',
    stoneTop: '#06b6d4',
    bossFloorTop: '#facc15',
  },
  5: {
    skyTop: '#070414',
    skyBottom: '#260b2e',
    moonColor: '#f43f5e',
    parallaxColor: '#120821',
    archColor: 'rgba(250, 204, 21, 0.38)',
    windowColor: 'rgba(244, 63, 94, 0.44)',
    stoneFill: '#0c1022',
    stoneTop: '#facc15',
    bossFloorTop: '#f43f5e',
  },
};

function buildNeoTokyoStage1(): StageDef {
  // Stage 1/5: Sector 7 Neon Slums & 5-Story Tenement Climb -> High Neon Billboard Parkour vs Lower Street Market -> CorpSec Precinct
  const W = 5560;
  const F = 1280;
  const H = 1520;
  const bossX = 4360;
  const platforms: Platform[] = [
    { id: 'cy1-wl', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'cy1-wr', x: W, y: 0, w: 40, h: H, style: 'pillar' },
    // Street-level rain-slicked asphalt with alley chasm
    { id: 'cy1-f1', x: 0, y: F, w: 1520, h: 240, style: 'stone' },
    { id: 'cy1-f2', x: 1700, y: F, w: 2540, h: 240, style: 'stone' },
    // Tenement Building A: 5-story zig-zag exterior fire-escape + Mag-Lift shaft!
    { id: 'cy1-fe1', x: 300, y: F - 125, w: 230, h: 18, oneWay: true, style: 'timber' },
    { id: 'cy1-fe2', x: 610, y: F - 250, w: 230, h: 18, oneWay: true, style: 'timber' },
    { id: 'cy1-fe3', x: 320, y: F - 375, w: 240, h: 18, oneWay: true, style: 'timber' },
    { id: 'cy1-ac0', x: 360, y: F - 435, w: 96, h: 60, style: 'cyber_ac_unit' },
    { id: 'cy1-fe4', x: 650, y: F - 500, w: 260, h: 18, oneWay: true, style: 'bridge' },
    { id: 'cy1-lift1', x: 100, y: F - 24, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    // Tenement A Roof Terrace with spinning HVAC units & power cell
    { id: 'cy1-roof1', x: 960, y: F - 610, w: 460, h: 22, oneWay: true, style: 'bridge' },
    { id: 'cy1-ac1', x: 1020, y: F - 670, w: 110, h: 60, style: 'cyber_ac_unit' },
    // HIGH ROUTE: Glowing Neon Billboard Parkour suspended over Sector 7 alley!
    { id: 'cy1-bb1', x: 1500, y: F - 580, w: 230, h: 26, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy1-bb2', x: 1820, y: F - 665, w: 240, h: 26, oneWay: true, style: 'cyber_billboard', crumbling: true },
    { id: 'cy1-bb3', x: 2150, y: F - 595, w: 250, h: 26, oneWay: true, style: 'cyber_billboard' },
    // LOW ROUTE: Street-level alley bridge & cyber-market loading belt
    { id: 'cy1-alley-br', x: 1500, y: F - 125, w: 220, h: 18, oneWay: true, style: 'bridge' },
    { id: 'cy1-conv1', x: 1840, y: F - 140, w: 340, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: 1 },
    // Tenement Building B: Solid multi-story cyber apartment tower with rooftop AC bank & Mag-Lift!
    { id: 'cy1-bldg2', x: 2460, y: F - 250, w: 460, h: 250, style: 'stone' },
    { id: 'cy1-ac2', x: 2520, y: F - 315, w: 116, h: 65, style: 'cyber_ac_unit' },
    { id: 'cy1-lift2', x: 2770, y: F - 274, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy1-roof2', x: 2500, y: F - 555, w: 500, h: 22, oneWay: true, style: 'rafter' },
    // Descending neon billboards & scaffolding into the CorpSec Precinct
    { id: 'cy1-bb4', x: 3100, y: F - 445, w: 240, h: 26, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy1-cat1', x: 3430, y: F - 320, w: 280, h: 18, oneWay: true, style: 'bridge' },
    { id: 'cy1-conv2', x: 3790, y: F - 190, w: 320, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: 1 },
    // CorpSec Precinct Courtyard Boss Arena (twin Mag-Lift pads + dual sniper catwalks!)
    { id: 'cy1-boss-floor', x: 4220, y: F, w: W - 4220, h: 240, style: 'boss_floor' },
    { id: 'cy1-boss-liftL', x: bossX + 90, y: F - 24, w: 108, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy1-boss-liftR', x: W - 260, y: F - 24, w: 108, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy1-boss-p1', x: bossX + 240, y: F - 195, w: 230, h: 24, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy1-boss-p2', x: bossX + 700, y: F - 195, w: 230, h: 24, oneWay: true, style: 'cyber_billboard' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'corp_enforcer', x: 520, y: F, facing: -1, patrolRadius: 130 },
    { type: 'drone_swarm', x: 760, y: F - 340, facing: -1, patrolRadius: 150 },
    { type: 'spider_bot', x: 1180, y: F - 610, facing: -1, patrolRadius: 150 },
    { type: 'cyber_turret', x: 1620, y: F - 580, facing: -1, patrolRadius: 0 },
    { type: 'holo_sniper', x: 1960, y: F - 750, facing: -1, patrolRadius: 170 },
    { type: 'riot_mech', x: 2060, y: F, facing: -1, patrolRadius: 150 },
    { type: 'net_runner', x: 2260, y: F - 595, facing: -1, patrolRadius: 110 },
    { type: 'cyber_ronin', x: 2680, y: F - 250, facing: -1, patrolRadius: 140 },
    { type: 'corp_enforcer', x: 2740, y: F - 555, facing: -1, patrolRadius: 150 },
    { type: 'plasma_heavy', x: 3280, y: F, facing: -1, patrolRadius: 130 },
    { type: 'drone_swarm', x: 3560, y: F - 440, facing: -1, patrolRadius: 160 },
    { type: 'cyber_turret', x: 3960, y: F - 190, facing: -1, patrolRadius: 0 },
    { type: 'boss_cyber_enforcer', x: 5060, y: F, facing: -1, patrolRadius: 380, customHp: 24, isBigBoss: false },
  ];

  const stage: StageDef = {
    index: 0,
    roomNumber: 1,
    raidId: 'cyberpunk_city',
    environment: 'cyberpunk',
    corruptionStage: 1,
    name: 'Stage 1/5 · Sector 7 Slums & Tenement Climb',
    bossName: 'Chief Enforcer Kuroda · CorpSec Captain',
    isBigBossRoom: false,
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    bossZoneStartX: bossX,
    exitDoorX: W - 125,
    theme: NEO_TOKYO_THEMES[1],
    platforms,
    torches: [
      { x: 240, y: F - 105, phase: 0.2 },
      { x: 1160, y: F - 710, phase: 1.4 },
      { x: 2720, y: F - 655, phase: 2.6 },
      { x: 3580, y: F - 105, phase: 3.7 },
      { x: 4620, y: F - 115, phase: 0.9 },
      { x: 5220, y: F - 115, phase: 2.1 },
    ],
    interactables: [
      { id: 'cy1-mp1', kind: 'brazier', x: 1240, y: F - 610, label: 'Neon Power Cell (+2 MP)', used: false },
      { id: 'cy1-chest1', kind: 'chest', x: 2720, y: F - 555, label: 'Rooftop Syndicate Cache (+Potion & Shards)', used: false },
      { id: 'cy1-altar', kind: 'upgrade_altar', x: 3640, y: F, label: 'Holo-Relay Terminal (Choose 1 of 3)', used: false },
      { id: 'cy1-fountain', kind: 'fountain', x: 4265, y: F, label: 'Nano-Med Station (+2 HP / +2 MP)', used: false },
      { id: 'cy1-door', kind: 'exit_door', x: W - 125, y: F, label: 'Ascend to Skyscraper Rooftops', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'cy1-h1', x: 460, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'cy1-h2', x: 2980, y: F, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };

  return withUndergroundPassage(stage, {
    idPrefix: 'cy1',
    startX: 2980,
    endX: 4040,
    grateInX: 3040,
    grateOutX: 3920,
    chestLabel: 'Sub-Grid Smuggler Locker (+Potion & Shards)',
  });
}

function buildNeoTokyoStage2(): StageDef {
  // Stage 2/5: 5-Tower Skyscraper Rooftop Run & Maglev Express Highway -> Kuro-Corp Skyport Helipad
  const W = 5740;
  const F = 1280;
  const H = 1520;
  const bossX = 4520;
  const platforms: Platform[] = [
    { id: 'cy2-wl', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'cy2-wr', x: W, y: 0, w: 40, h: H, style: 'pillar' },
    // Skyscraper 1 (Launch Building) + HVAC Deck + Mag-Lift
    { id: 'cy2-t1', x: 0, y: F, w: 720, h: 240, style: 'stone' },
    { id: 'cy2-t1-up', x: 380, y: F - 160, w: 340, h: 160, style: 'stone' },
    { id: 'cy2-ac1', x: 440, y: F - 220, w: 106, h: 60, style: 'cyber_ac_unit' },
    { id: 'cy2-lift1', x: 580, y: F - 184, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    // High-Speed Maglev Boost Skybridge across Tower 1 -> Tower 2!
    { id: 'cy2-mag1', x: 780, y: F - 300, w: 360, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: 1 },
    { id: 'cy2-low1', x: 800, y: F - 30, w: 320, h: 18, oneWay: true, style: 'timber' },
    // Skyscraper 2 (Corporate Communications Spire) with dual AC units & antenna penthouse
    { id: 'cy2-t2', x: 1190, y: F - 260, w: 580, h: 500, style: 'stone' },
    { id: 'cy2-ac2', x: 1240, y: F - 325, w: 112, h: 65, style: 'cyber_ac_unit' },
    { id: 'cy2-t2-deck', x: 1320, y: F - 440, w: 340, h: 20, oneWay: true, style: 'rafter' },
    // Neon Billboard Sky-Crossing over Abyssal Highway!
    { id: 'cy2-bb1', x: 1860, y: F - 360, w: 230, h: 26, oneWay: true, style: 'cyber_billboard', crumbling: true },
    { id: 'cy2-bb2', x: 2170, y: F - 475, w: 240, h: 26, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy2-low2', x: 1880, y: F - 60, w: 520, h: 18, oneWay: true, style: 'bridge' },
    // Skyscraper 3 (Tallest Mid-City Monolith — F - 380!)
    { id: 'cy2-t3', x: 2490, y: F - 380, w: 620, h: 620, style: 'stone' },
    { id: 'cy2-ac3', x: 2560, y: F - 445, w: 120, h: 65, style: 'cyber_ac_unit' },
    { id: 'cy2-t3-top', x: 2640, y: F - 565, w: 360, h: 22, oneWay: true, style: 'cyber_billboard' },
    // Maglev Express Twin-Deck Viaduct (Upper Boost Track + Lower Crumbling Glass Catwalk)
    { id: 'cy2-mag2', x: 3190, y: F - 420, w: 380, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: 1 },
    { id: 'cy2-sb2', x: 3220, y: F - 190, w: 320, h: 18, oneWay: true, style: 'bridge', crumbling: true },
    // Skyscraper 4 (Radar Relay Roof) descending to Skyport Helipad
    { id: 'cy2-t4', x: 3650, y: F - 260, w: 460, h: 500, style: 'stone' },
    { id: 'cy2-ac4', x: 3920, y: F - 320, w: 108, h: 60, style: 'cyber_ac_unit' },
    { id: 'cy2-desc1', x: 4180, y: F - 135, w: 200, h: 18, oneWay: true, style: 'bridge' },
    // Kuro-Corp Skyport Helipad Boss Arena (Mag-Lift flanking pads + radar towers!)
    { id: 'cy2-boss-floor', x: 4400, y: F, w: W - 4400, h: 240, style: 'boss_floor' },
    { id: 'cy2-boss-liftL', x: bossX + 80, y: F - 24, w: 110, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy2-boss-liftR', x: W - 260, y: F - 24, w: 110, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy2-boss-p1', x: bossX + 220, y: F - 205, w: 230, h: 18, oneWay: true, style: 'bridge' },
    { id: 'cy2-boss-p2', x: bossX + 520, y: F - 335, w: 240, h: 24, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy2-boss-p3', x: bossX + 820, y: F - 205, w: 230, h: 18, oneWay: true, style: 'bridge' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'spider_bot', x: 540, y: F - 160, facing: -1, patrolRadius: 110 },
    { type: 'drone_swarm', x: 960, y: F - 430, facing: -1, patrolRadius: 160 },
    { type: 'corp_enforcer', x: 1450, y: F - 260, facing: -1, patrolRadius: 150 },
    { type: 'cyber_turret', x: 1640, y: F - 260, facing: -1, patrolRadius: 0 },
    { type: 'cyber_ronin', x: 1490, y: F - 440, facing: -1, patrolRadius: 120 },
    { type: 'holo_sniper', x: 2040, y: F - 560, facing: -1, patrolRadius: 170 },
    { type: 'net_runner', x: 2290, y: F - 475, facing: -1, patrolRadius: 95 },
    { type: 'plasma_heavy', x: 2760, y: F - 380, facing: -1, patrolRadius: 140 },
    { type: 'spider_bot', x: 2940, y: F - 380, facing: -1, patrolRadius: 130 },
    { type: 'drone_swarm', x: 3380, y: F - 550, facing: -1, patrolRadius: 170 },
    { type: 'riot_mech', x: 3820, y: F - 260, facing: -1, patrolRadius: 120 },
    { type: 'cyber_turret', x: 4040, y: F - 260, facing: -1, patrolRadius: 0 },
    { type: 'holo_sniper', x: 4220, y: F - 340, facing: -1, patrolRadius: 150 },
    { type: 'boss_cyber_mech', x: 5260, y: F, facing: -1, patrolRadius: 380, customHp: 30, isBigBoss: false },
  ];

  return {
    index: 1,
    roomNumber: 2,
    raidId: 'cyberpunk_city',
    environment: 'cyberpunk',
    corruptionStage: 2,
    name: 'Stage 2/5 · Skyscraper Rooftop Run & Maglev',
    bossName: 'Aegis-X9 · Rooftop Siege-Mech',
    isBigBossRoom: false,
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    bossZoneStartX: bossX,
    exitDoorX: W - 125,
    theme: NEO_TOKYO_THEMES[2],
    platforms,
    torches: [
      { x: 220, y: F - 105, phase: 0.4 },
      { x: 1480, y: F - 540, phase: 1.6 },
      { x: 2820, y: F - 665, phase: 2.9 },
      { x: 3860, y: F - 360, phase: 3.4 },
      { x: 4780, y: F - 115, phase: 0.8 },
      { x: 5380, y: F - 115, phase: 2.2 },
    ],
    interactables: [
      { id: 'cy2-mp1', kind: 'brazier', x: 1520, y: F - 440, label: 'Neon Power Cell (+2 MP)', used: false },
      { id: 'cy2-chest1', kind: 'chest', x: 2820, y: F - 565, label: 'Maglev Courier Drop-Pod (+Potion & Shards)', used: false },
      { id: 'cy2-altar', kind: 'upgrade_altar', x: 3780, y: F - 260, label: 'Neural Upgrade Deck (Choose 1 of 3)', used: false },
      { id: 'cy2-fountain', kind: 'fountain', x: 4450, y: F, label: 'Nano-Med Station (+2 HP / +2 MP)', used: false },
      { id: 'cy2-door', kind: 'exit_door', x: W - 125, y: F, label: 'Scale Kuro-Corp Megatower', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'cy2-h1', x: 1360, y: F - 260, w: 66, h: 96, kind: 'alcove' },
      { id: 'cy2-h2', x: 2680, y: F - 380, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

function buildNeoTokyoStage3(): StageDef {
  // Stage 3/5: Kuro-Corp Megatower Vertical Ascent (True 860px Dual-Spire Skyscraper Climb!) -> Holo-Relay Sky-Deck
  const W = 5480;
  const F = 1420;
  const H = 1660;
  const bossX = 4300;
  const platforms: Platform[] = [
    { id: 'cy3-wl', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'cy3-wr', x: W, y: 0, w: 40, h: H, style: 'pillar' },
    // Megatower Ground Plaza & Sub-Atrium
    { id: 'cy3-base1', x: 0, y: F, w: 1480, h: 240, style: 'stone' },
    { id: 'cy3-base2', x: 1620, y: F, w: 2560, h: 240, style: 'stone' },
    // WEST GLASS SPIRE: True 860px vertical exterior climb using Mag-Lifts, Fire-Escapes & Neon Billboards!
    { id: 'cy3-lift1', x: 240, y: F - 24, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy3-c1', x: 380, y: F - 165, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'cy3-c2', x: 720, y: F - 300, w: 280, h: 24, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy3-c3', x: 340, y: F - 435, w: 300, h: 18, oneWay: true, style: 'bridge' },
    { id: 'cy3-lift2', x: 420, y: F - 459, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy3-c4', x: 720, y: F - 595, w: 320, h: 24, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy3-c5', x: 380, y: F - 730, w: 290, h: 18, oneWay: true, style: 'rafter' },
    { id: 'cy3-summit', x: 760, y: F - 860, w: 540, h: 22, oneWay: true, style: 'bridge' },
    { id: 'cy3-ac-top', x: 820, y: F - 920, w: 112, h: 60, style: 'cyber_ac_unit' },
    // ULTRA-HIGH SKY-CRANE & SUSPENDED BILLBOARD HIGHWAY (800px above street!)
    { id: 'cy3-crane1', x: 1410, y: F - 800, w: 360, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: 1 },
    { id: 'cy3-crane2', x: 1870, y: F - 715, w: 260, h: 26, oneWay: true, style: 'cyber_billboard', crumbling: true },
    { id: 'cy3-crane3', x: 2220, y: F - 775, w: 340, h: 22, oneWay: true, style: 'rafter' },
    // MID-TOWER CORPORATE OFFICE SKY-FLOOR (Alternative Mid-Elevation Route!)
    { id: 'cy3-mid-lift', x: 1740, y: F - 24, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy3-mid1', x: 1890, y: F - 280, w: 420, h: 20, oneWay: true, style: 'bridge' },
    { id: 'cy3-mid-conv', x: 2390, y: F - 365, w: 380, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: 1 },
    // EAST SPIRE RELAY TOWER (Convergence Point + High/Low Descent!)
    { id: 'cy3-east-high', x: 2660, y: F - 640, w: 460, h: 22, oneWay: true, style: 'bridge' },
    { id: 'cy3-east-ac', x: 2940, y: F - 700, w: 116, h: 60, style: 'cyber_ac_unit' },
    { id: 'cy3-east-mid', x: 2860, y: F - 390, w: 440, h: 22, oneWay: true, style: 'bridge' },
    { id: 'cy3-desc1', x: 3390, y: F - 510, w: 250, h: 26, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy3-desc2', x: 3720, y: F - 310, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'cy3-desc3', x: 3960, y: F - 145, w: 220, h: 18, oneWay: true, style: 'bridge' },
    // Holo-Relay Sky-Deck Boss Arena (3-tier aerial platforms + twin Mag-Lifts for flying Viper-09!)
    { id: 'cy3-boss-floor', x: 4200, y: F, w: W - 4200, h: 240, style: 'boss_floor' },
    { id: 'cy3-boss-liftL', x: bossX + 80, y: F - 24, w: 110, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy3-boss-liftR', x: W - 260, y: F - 24, w: 110, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy3-boss-p1', x: bossX + 210, y: F - 185, w: 220, h: 24, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy3-boss-p2', x: bossX + 510, y: F - 340, w: 260, h: 20, oneWay: true, style: 'rafter' },
    { id: 'cy3-boss-p3', x: bossX + 820, y: F - 185, w: 220, h: 24, oneWay: true, style: 'cyber_billboard' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'corp_enforcer', x: 820, y: F - 300, facing: -1, patrolRadius: 100 },
    { type: 'spider_bot', x: 480, y: F - 435, facing: 1, patrolRadius: 110 },
    { type: 'drone_swarm', x: 900, y: F - 680, facing: -1, patrolRadius: 160 },
    { type: 'cyber_ronin', x: 1080, y: F - 860, facing: -1, patrolRadius: 150 },
    { type: 'cyber_turret', x: 1640, y: F - 800, facing: -1, patrolRadius: 0 },
    { type: 'net_runner', x: 2380, y: F - 775, facing: -1, patrolRadius: 120 },
    { type: 'riot_mech', x: 2100, y: F - 280, facing: -1, patrolRadius: 140 },
    { type: 'plasma_heavy', x: 2560, y: F, facing: -1, patrolRadius: 160 },
    { type: 'holo_sniper', x: 2880, y: F - 740, facing: -1, patrolRadius: 170 },
    { type: 'cyber_ronin', x: 3060, y: F - 390, facing: -1, patrolRadius: 150 },
    { type: 'drone_swarm', x: 3540, y: F - 620, facing: -1, patrolRadius: 160 },
    { type: 'cyber_turret', x: 3840, y: F - 310, facing: -1, patrolRadius: 0 },
    { type: 'spider_bot', x: 3440, y: F, facing: -1, patrolRadius: 160 },
    { type: 'boss_cyber_hacker', x: 5000, y: F - 205, facing: -1, patrolRadius: 380, customHp: 32, isBigBoss: false },
  ];

  return {
    index: 2,
    roomNumber: 3,
    raidId: 'cyberpunk_city',
    environment: 'cyberpunk',
    corruptionStage: 3,
    name: 'Stage 3/5 · Kuro-Corp Megatower Vertical Ascent',
    bossName: 'Viper-09 · Syndicate Net-Assassin',
    isBigBossRoom: false,
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    bossZoneStartX: bossX,
    exitDoorX: W - 125,
    theme: NEO_TOKYO_THEMES[3],
    platforms,
    torches: [
      { x: 220, y: F - 105, phase: 0.3 },
      { x: 1060, y: F - 960, phase: 1.5 },
      { x: 2380, y: F - 875, phase: 2.2 },
      { x: 3060, y: F - 490, phase: 2.9 },
      { x: 4580, y: F - 115, phase: 1.0 },
      { x: 5160, y: F - 115, phase: 2.4 },
    ],
    interactables: [
      { id: 'cy3-chest1', kind: 'chest', x: 1180, y: F - 860, label: 'Sky-Crane Summit Executive Cache (+Potion & Shards)', used: false },
      { id: 'cy3-mp1', kind: 'brazier', x: 2820, y: F - 640, label: 'Neon Power Cell (+2 MP)', used: false },
      { id: 'cy3-altar', kind: 'upgrade_altar', x: 3040, y: F - 390, label: 'Mainframe Relay Shrine (Choose 1 of 3)', used: false },
      { id: 'cy3-fountain', kind: 'fountain', x: 4240, y: F, label: 'Nano-Med Station (+2 HP / +2 MP)', used: false },
      { id: 'cy3-door', kind: 'exit_door', x: W - 125, y: F, label: 'Breach Robotics Foundry', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'cy3-h1', x: 1840, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'cy3-h2', x: 3180, y: F, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };
}

function buildNeoTokyoStage4(): StageDef {
  // Stage 4/5: Kuro-Corp Robotics Foundry & Server Vault (Opposing Conveyor Assembly Lines, Cargo Mag-Lifts & Sub-Grid Conduit!)
  const W = 5760;
  const F = 1280;
  const H = 1520;
  const bossX = 4540;
  const platforms: Platform[] = [
    { id: 'cy4-wl', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'cy4-wr', x: W, y: 0, w: 40, h: H, style: 'pillar' },
    // Clean-room robotics foundry deck with recessed assembly pit
    { id: 'cy4-f1', x: 0, y: F, w: 1620, h: 240, style: 'stone' },
    { id: 'cy4-f2', x: 1780, y: F, w: 2660, h: 240, style: 'stone' },
    // Section 1: Opposing Robot Assembly Conveyor Belts + Cargo Mag-Lift
    { id: 'cy4-conv1', x: 320, y: F - 145, w: 380, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: 1 },
    { id: 'cy4-conv2', x: 780, y: F - 285, w: 400, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: -1 },
    { id: 'cy4-g3', x: 1250, y: F - 430, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'cy4-lift1', x: 1120, y: F - 24, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy4-gap-br', x: 1600, y: F - 115, w: 200, h: 18, oneWay: true, style: 'bridge', crumbling: true },
    // Section 2: Server Vault Mainframe Pillars + Triple-Tier Gantries
    { id: 'cy4-srv1', x: 1960, y: F - 220, w: 130, h: 220, style: 'pillar' },
    { id: 'cy4-ac1', x: 1970, y: F - 280, w: 110, h: 60, style: 'cyber_ac_unit' },
    { id: 'cy4-g4', x: 2150, y: F - 220, w: 400, h: 20, oneWay: true, style: 'bridge' },
    { id: 'cy4-conv3', x: 2220, y: F - 410, w: 420, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: 1 },
    { id: 'cy4-srv2', x: 2740, y: F - 260, w: 130, h: 260, style: 'pillar' },
    // Section 3: High-Voltage Mech Testing Bay (Opposing Conveyor + Overhead Coolant Deck)
    { id: 'cy4-lift2', x: 2920, y: F - 24, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy4-conv4', x: 3060, y: F - 240, w: 440, h: 20, oneWay: true, style: 'cyber_conveyor', conveyorDir: -1 },
    { id: 'cy4-g6', x: 3140, y: F - 455, w: 460, h: 20, oneWay: true, style: 'rafter' },
    { id: 'cy4-ac2', x: 3440, y: F - 515, w: 116, h: 60, style: 'cyber_ac_unit' },
    { id: 'cy4-g7', x: 3680, y: F - 320, w: 340, h: 20, oneWay: true, style: 'bridge' },
    { id: 'cy4-g8', x: 4060, y: F - 165, w: 280, h: 18, oneWay: true, style: 'timber' },
    // Foundry Control Core Boss Arena (Twin Mag-Lifts + Triple Hover-Combat Gantries!)
    { id: 'cy4-boss-floor', x: 4420, y: F, w: W - 4420, h: 240, style: 'boss_floor' },
    { id: 'cy4-boss-liftL', x: bossX + 80, y: F - 24, w: 110, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy4-boss-liftR', x: W - 260, y: F - 24, w: 110, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy4-boss-p1', x: bossX + 210, y: F - 180, w: 230, h: 18, oneWay: true, style: 'bridge' },
    { id: 'cy4-boss-p2', x: bossX + 520, y: F - 335, w: 260, h: 20, oneWay: true, style: 'rafter' },
    { id: 'cy4-boss-p3', x: bossX + 830, y: F - 180, w: 230, h: 18, oneWay: true, style: 'bridge' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'riot_mech', x: 560, y: F, facing: -1, patrolRadius: 130 },
    { type: 'cyber_turret', x: 1090, y: F - 285, facing: -1, patrolRadius: 0 },
    { type: 'spider_bot', x: 960, y: F - 285, facing: -1, patrolRadius: 140 },
    { type: 'net_runner', x: 1420, y: F - 430, facing: -1, patrolRadius: 120 },
    { type: 'drone_swarm', x: 1720, y: F - 360, facing: -1, patrolRadius: 170 },
    { type: 'plasma_heavy', x: 2340, y: F - 220, facing: -1, patrolRadius: 140 },
    { type: 'cyber_ronin', x: 2420, y: F - 410, facing: -1, patrolRadius: 150 },
    { type: 'riot_mech', x: 2560, y: F, facing: -1, patrolRadius: 140 },
    { type: 'cyber_turret', x: 3420, y: F - 240, facing: -1, patrolRadius: 0 },
    { type: 'spider_bot', x: 3260, y: F - 240, facing: -1, patrolRadius: 150 },
    { type: 'corp_enforcer', x: 3320, y: F - 455, facing: -1, patrolRadius: 140 },
    { type: 'holo_sniper', x: 3820, y: F - 460, facing: -1, patrolRadius: 170 },
    { type: 'plasma_heavy', x: 3920, y: F, facing: -1, patrolRadius: 150 },
    { type: 'net_runner', x: 4180, y: F - 165, facing: -1, patrolRadius: 90 },
    { type: 'boss_cyber_warden', x: 5260, y: F - 190, facing: -1, patrolRadius: 380, customHp: 36, isBigBoss: false },
  ];

  const stage: StageDef = {
    index: 3,
    roomNumber: 4,
    raidId: 'cyberpunk_city',
    environment: 'cyberpunk',
    corruptionStage: 4,
    name: 'Stage 4/5 · Kuro-Corp Robotics Foundry',
    bossName: 'Director Vex · Foundry Overseer',
    isBigBossRoom: false,
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    bossZoneStartX: bossX,
    exitDoorX: W - 125,
    theme: NEO_TOKYO_THEMES[4],
    platforms,
    torches: [
      { x: 240, y: F - 105, phase: 0.2 },
      { x: 1420, y: F - 530, phase: 1.4 },
      { x: 2420, y: F - 510, phase: 2.5 },
      { x: 3340, y: F - 555, phase: 3.6 },
      { x: 4820, y: F - 115, phase: 0.9 },
      { x: 5400, y: F - 115, phase: 2.3 },
    ],
    interactables: [
      { id: 'cy4-mp1', kind: 'brazier', x: 1440, y: F - 430, label: 'Foundry Power Cell (+2 MP)', used: false },
      { id: 'cy4-chest1', kind: 'chest', x: 3320, y: F - 455, label: 'Encrypted Vault Pod (+Potion & Shards)', used: false },
      { id: 'cy4-altar', kind: 'upgrade_altar', x: 3680, y: F, label: 'Overclock Terminal (Choose 1 of 3)', used: false },
      { id: 'cy4-fountain', kind: 'fountain', x: 4465, y: F, label: 'Nano-Med Station (+2 HP / +2 MP)', used: false },
      { id: 'cy4-door', kind: 'exit_door', x: W - 125, y: F, label: 'Ride Express Lift to Sky-Penthouse', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'cy4-h1', x: 960, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'cy4-h2', x: 3260, y: F, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };

  return withUndergroundPassage(stage, {
    idPrefix: 'cy4',
    startX: 2980,
    endX: 4140,
    grateInX: 3040,
    grateOutX: 4020,
    chestLabel: 'Cooling-Duct Stash (+Potion & Shards)',
  });
}

function buildNeoTokyoStage5(): StageDef {
  // Stage 5/5: Final Boss · Spire 2099 Executive Sky-Penthouse Summit (3-Tier Storm-Lit Penthouse + Mag-Lift Flanking Pads!)
  const W = 2640;
  const F = 1120;
  const H = 1360;
  const bossX = 560;
  const platforms: Platform[] = [
    { id: 'cy5-wl', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'cy5-wr', x: W, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'cy5-foyer', x: 0, y: F, w: 560, h: 240, style: 'stone' },
    { id: 'cy5-boss-floor', x: 560, y: F, w: W - 560, h: 240, style: 'boss_floor' },
    // Flanking Anti-Grav Mag-Lift Pads for hyper-agile vertical dodging!
    { id: 'cy5-liftL', x: 640, y: F - 24, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    { id: 'cy5-liftR', x: W - 280, y: F - 24, w: 112, h: 24, oneWay: true, style: 'cyber_jump_pad' },
    // 3-Tier Executive Gold-Trimmed Glass Sky-Balconies & Neon Hologram Perches!
    { id: 'cy5-bal1', x: 840, y: F - 175, w: 260, h: 24, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy5-bal2', x: 1860, y: F - 175, w: 260, h: 24, oneWay: true, style: 'cyber_billboard' },
    { id: 'cy5-mid1', x: 1080, y: F - 335, w: 260, h: 18, oneWay: true, style: 'bridge' },
    { id: 'cy5-mid2', x: 1620, y: F - 335, w: 260, h: 18, oneWay: true, style: 'bridge' },
    { id: 'cy5-crown', x: 1320, y: F - 485, w: 320, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'boss_cyber_shogun', x: 1880, y: F, facing: -1, patrolRadius: 620, customHp: 52, isBigBoss: true },
  ];

  return {
    index: 4,
    roomNumber: 5,
    raidId: 'cyberpunk_city',
    environment: 'cyberpunk',
    corruptionStage: 5,
    name: 'Final Boss · Spire 2099 Sky-Penthouse',
    bossName: 'Chairman Zero · Synth-Shogun CEO',
    isBigBossRoom: true,
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    bossZoneStartX: bossX,
    exitDoorX: W - 135,
    theme: NEO_TOKYO_THEMES[5],
    platforms,
    torches: [
      { x: 240, y: F - 105, phase: 0.3 },
      { x: 960, y: F - 280, phase: 1.4 },
      { x: 1480, y: F - 585, phase: 2.6 },
      { x: 1980, y: F - 280, phase: 3.7 },
    ],
    interactables: [
      { id: 'cy5-fountain', kind: 'fountain', x: 250, y: F, label: 'Executive Nano-Med Station (+2 HP / +2 MP)', used: false },
      { id: 'cy5-altar', kind: 'upgrade_altar', x: 420, y: F, label: 'Overclock Terminal (Choose 1 of 3)', used: false },
      { id: 'cy5-door', kind: 'exit_door', x: W - 135, y: F, label: 'Claim Kuro-Corp Neural Core & Return to Camp', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 2, m, f),
  };
}

export const CYBERPUNK_RAID_ROOMS: StageDef[] = [
  buildNeoTokyoStage1(),
  buildNeoTokyoStage2(),
  buildNeoTokyoStage3(),
  buildNeoTokyoStage4(),
  buildNeoTokyoStage5(),
];

// ============================================================================
// 11. SKULLTIDE COVE & ARMADA — 5 BESPOKE MULTI-LAYER NAUTICAL STAGES
//   Stage 1: Treasure Island Beachhead (Coral Beach + Beached Wrecked Brigantine + Smuggler Tide-Cave)
//   Stage 2: Corsair Galleon Main Deck (Twin-Ship Boarding + 3 Mast Rigging Towers + Cutaway Gun/Bilge Decks)
//   Stage 3: Skull-Rock Treasure Cavern (Split Lagoon Stepping-Reef + Gold Bullion Hoard Hall + Abyssal Crypt)
//   Stage 4: Black Armada Quarterdeck (Stepped War-Galleon Fortress + Twin Yardarm Bridges + Powder Magazine)
//   Stage 5: Flagship Black Sovereign (3-Tier Maelstrom Boss Cathedral + Crow's Nest Halo + Sub-Deck Powder Hold)
// ============================================================================
const P_FLOOR = 1000;
const P_H = 1920;

const PI1_W = 4540;
const PI1_SUB1 = 1280;
const PI1_SUB2 = 1525;
const PI1_STAGE: StageDef = {
  index: 0,
  roomNumber: 1,
  raidId: 'pirate_armada',
  environment: 'pirate',
  name: 'Room 1/5 · Treasure Island Beachhead',
  bossName: 'Quartermaster Redbeard',
  worldWidth: PI1_W,
  worldHeight: P_H,
  floorY: P_FLOOR,
  bossZoneStartX: 3440,
  exitDoorX: 4420,
  theme: {
    skyTop: '#161b3d',
    skyBottom: '#f59e0b',
    moonColor: '#fef08a',
    parallaxColor: '#1b172c',
    archColor: 'rgba(180, 83, 9, 0.45)',
    windowColor: 'rgba(251, 191, 36, 0.36)',
    stoneFill: '#3b1d0c',
    stoneTop: '#fbbf24',
    bossFloorTop: '#f59e0b',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: P_H, style: 'pillar' },
    { id: 'wall-right', x: PI1_W, y: 0, w: 40, h: P_H, style: 'pillar' },

    // ── MAIN BEACHHEAD & BEACHED WRECKED BRIGANTINE (x = 0..3440) ──
    { id: 'pi1-b1', x: 0, y: P_FLOOR, w: 620, h: 110, style: 'pirate_coral_reef' },
    { id: 'pi1-gr1', x: 620, y: P_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi1-b2', x: 750, y: P_FLOOR, w: 470, h: 110, style: 'pirate_coral_reef' },
    // Under-Shipwreck Tide-Surge Gangplank washing under the beached brigantine hull!
    { id: 'pi1-tp1', x: 1220, y: P_FLOOR + 14, w: 460, h: 96, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi1-gr2', x: 1680, y: P_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi1-d3', x: 1810, y: P_FLOOR, w: 580, h: 110, style: 'pirate_teak_deck' },
    // Raised Shipwreck Stern Step & Boarding Apron
    { id: 'pi1-d4', x: 2390, y: 920, w: 350, h: 190, style: 'pirate_teak_deck' },
    { id: 'pi1-gr3', x: 2740, y: 960, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi1-d5', x: 2870, y: 960, w: 570, h: 150, style: 'pirate_coral_reef' },
    // Quartermaster Boss Cove Pier
    { id: 'pi1-boss', x: 3440, y: P_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · BEACHED BRIGANTINE DECKS, PALM ROPE-BRIDGES & CROW'S NEST (y = 240..760) ──
    { id: 'pi1-bc1', x: 340, y: P_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    { id: 'pi1-rn1', x: 540, y: 740, w: 280, h: 22, oneWay: true, style: 'pirate_rigging_net' },
    { id: 'pi1-pt1', x: 920, y: P_FLOOR - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    // Beached Brigantine Upper Poop-Deck & Bowspar (x = 1180..2420)
    { id: 'pi1-ys1', x: 1180, y: 615, w: 380, h: 26, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi1-ys2', x: 1620, y: 585, w: 460, h: 26, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi1-ys3', x: 2140, y: 645, w: 280, h: 26, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi1-bc2', x: 2490, y: 898, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    { id: 'pi1-cn1', x: 2690, y: 685, w: 280, h: 22, oneWay: true, crumbling: true, style: 'pirate_cargo_net' },
    { id: 'pi1-rn2', x: 3030, y: 585, w: 310, h: 22, oneWay: true, style: 'pirate_rigging_net' },

    // High Crow's Nest Lookout & Topmast Rigging (y = 245..410)
    { id: 'pi1-ch1', x: 1300, y: 593, w: 115, h: 22, oneWay: true, style: 'pirate_cursed_helm' },
    { id: 'pi1-nest1', x: 1580, y: 270, w: 360, h: 26, oneWay: true, style: 'pirate_crows_nest' },
    { id: 'pi1-rn-hi', x: 2020, y: 365, w: 300, h: 22, oneWay: true, style: 'pirate_rigging_net' },

    // Boss Cove Rigging Perches
    { id: 'pi1-bp1', x: 3620, y: 725, w: 230, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi1-bp2', x: 4070, y: 725, w: 230, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi1-bhi', x: 3820, y: 500, w: 280, h: 24, oneWay: true, style: 'pirate_crows_nest' },
    { id: 'pi1-bbcL', x: 3490, y: P_FLOOR - 22, w: 108, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    { id: 'pi1-bbcR', x: 4220, y: P_FLOOR - 22, w: 108, h: 22, oneWay: true, conveyorDir: -1, style: 'pirate_broadside_cannon' },

    // ── LOWER LAYER 1 · SMUGGLER'S TIDE-CAVE CATWALKS (y = PI1_SUB1 = 1280) ──
    { id: 'pi1-sub-wL', x: 460, y: P_FLOOR + 100, w: 46, h: 720, style: 'pillar' },
    { id: 'pi1-sub-wR', x: 3340, y: P_FLOOR + 100, w: 46, h: 720, style: 'pillar' },
    { id: 'pi1-s1', x: 506, y: PI1_SUB1, w: 580, h: 24, oneWay: true, style: 'pirate_hull_timber' },
    { id: 'pi1-s2', x: 1210, y: PI1_SUB1, w: 620, h: 24, oneWay: true, style: 'pirate_hull_timber' },
    { id: 'pi1-s3', x: 1960, y: PI1_SUB1, w: 600, h: 24, oneWay: true, style: 'pirate_hull_timber' },
    { id: 'pi1-s4', x: 2680, y: PI1_SUB1, w: 660, h: 24, oneWay: true, style: 'pirate_hull_timber' },
    { id: 'pi1-spt1', x: 630, y: PI1_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi1-spt2', x: 1690, y: PI1_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi1-spt3', x: 2750, y: PI1_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },

    // ── LOWER LAYER 2 · DEEP BURIED DOUBLOON SEA-VAULT (y = PI1_SUB2 = 1525) ──
    { id: 'pi1-deep1', x: 506, y: PI1_SUB2, w: 640, h: 280, style: 'pirate_hull_timber' },
    { id: 'pi1-dtp1', x: 1146, y: PI1_SUB2, w: 580, h: 280, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi1-deep2', x: 1726, y: PI1_SUB2, w: 800, h: 280, style: 'pirate_gold_hoard' },
    { id: 'pi1-deep3', x: 2526, y: PI1_SUB2, w: 814, h: 280, style: 'pirate_gold_hoard' },
    { id: 'pi1-hpt1', x: 960, y: PI1_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi1-hpt2', x: 1850, y: PI1_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi1-hpt3', x: 2850, y: PI1_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
  ],
  customSecretWalls: [
    { id: 'pi1-sec-deep', x: 3080, y: PI1_SUB2 - 195, w: 40, h: 195, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 200, y: P_FLOOR - 105, phase: 0.4 },
    { x: 1410, y: 515, phase: 1.7 },
    { x: 2520, y: 820, phase: 2.8 },
    { x: 3560, y: P_FLOOR - 115, phase: 0.8 },
    { x: 4280, y: P_FLOOR - 115, phase: 2.3 },
    { x: 1760, y: 175, phase: 1.1 },
    { x: 2060, y: PI1_SUB2 - 95, phase: 2.4 },
  ],
  interactables: [
    { id: 'pi1-brz', kind: 'brazier', x: 210, y: P_FLOOR, label: 'Rum-Fire Lantern (+2 MP)', used: false },
    { id: 'pi1-sky-chest', kind: 'chest', x: 1760, y: 270, label: 'Crow\'s Nest Spyglass Cache (+Potion & Shards)', used: false },
    { id: 'pi1-altar', kind: 'upgrade_altar', x: 2060, y: P_FLOOR, label: 'Tide-Carved Idol (Choose 1 of 3)', used: false },
    { id: 'pi1-sub-chest', kind: 'chest', x: 1440, y: PI1_SUB1, label: 'Smuggler Tide-Cave Stash (+Potion & Shards)', used: false },
    { id: 'pi1-deep-font', kind: 'fountain', x: 2040, y: PI1_SUB2, label: 'Lagoon Freshwater Well (+2 HP / +2 MP)', used: false },
    { id: 'pi1-deep-vault', kind: 'secret_cache', x: 3220, y: PI1_SUB2, label: 'Buried Doubloon Sea-Vault (+Shards & Relic)', used: false },
    { id: 'pi1-font', kind: 'fountain', x: 3500, y: P_FLOOR, label: 'Freshwater Spring (+2 HP / +2 MP)', used: false },
    { id: 'pi1-door', kind: 'exit_door', x: 4420, y: P_FLOOR, label: 'Board the Corsair Galleon Main Deck', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'pi1-h1', x: 440, y: P_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'pi1-h2', x: 1920, y: P_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'pi1-h3', x: 1320, y: PI1_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'corsair_duelist', x: 840, y: P_FLOOR, facing: -1, patrolRadius: 145 },
        { type: 'reef_parrot', x: 1120, y: 450, facing: -1, patrolRadius: 175 },
        { type: 'pirate_harpooner', x: 1360, y: 615, facing: -1, patrolRadius: 120 },
        { type: 'reef_parrot', x: 1840, y: 200, facing: -1, patrolRadius: 180 },
        { type: 'pirate_powder_monkey', x: 2150, y: P_FLOOR, facing: -1, patrolRadius: 155 },
        { type: 'pirate_harpooner', x: 1380, y: PI1_SUB1, facing: -1, patrolRadius: 155 },
        { type: 'pirate_bilge_crab', x: 2180, y: PI1_SUB2, facing: -1, patrolRadius: 140 },
        { type: 'cannon_buccaneer', x: 2980, y: 960, facing: -1, patrolRadius: 140 },
        { type: 'boss_pirate_redbeard', x: 3960, y: P_FLOOR, facing: -1, patrolRadius: 300, customName: 'Quartermaster Redbeard', customHp: 22, isBigBoss: false },
      ],
      0,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 2: CORSAIR GALLEON MAIN DECK — 3 TOWERING MAST RIGGING TOWERS + GUN/BILGE DECKS
// ────────────────────────────────────────────────────────────────────────────
const PI2_W = 4600;
const PI2_SUB1 = 1300;
const PI2_SUB2 = 1545;
const PI2_STAGE: StageDef = {
  index: 1,
  roomNumber: 2,
  raidId: 'pirate_armada',
  environment: 'pirate',
  name: 'Room 2/5 · Corsair Galleon Main Deck',
  bossName: 'Powder-Keg Bosun',
  worldWidth: PI2_W,
  worldHeight: P_H,
  floorY: P_FLOOR,
  bossZoneStartX: 3500,
  exitDoorX: 4480,
  theme: {
    skyTop: '#0b1026',
    skyBottom: '#9a3412',
    moonColor: '#fdba74',
    parallaxColor: '#161428',
    archColor: 'rgba(249, 115, 22, 0.42)',
    windowColor: 'rgba(251, 191, 36, 0.35)',
    stoneFill: '#2e160a',
    stoneTop: '#fb923c',
    bossFloorTop: '#f59e0b',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: P_H, style: 'pillar' },
    { id: 'wall-right', x: PI2_W, y: 0, w: 40, h: P_H, style: 'pillar' },

    // ── TWIN-GALLEON BOARDING MAIN DECKS (separated by bilge hatches & tide gangplanks!) ──
    { id: 'pi2-d1', x: 0, y: P_FLOOR, w: 560, h: 110, style: 'pirate_teak_deck' },
    { id: 'pi2-gr1', x: 560, y: P_FLOOR, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi2-tp1', x: 700, y: 955, w: 440, h: 155, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi2-d2', x: 1190, y: 915, w: 400, h: 195, style: 'pirate_teak_deck' },
    { id: 'pi2-gr2', x: 1590, y: 915, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi2-rn-m', x: 1730, y: 890, w: 450, h: 24, oneWay: true, style: 'pirate_rigging_net' },
    { id: 'pi2-d3', x: 2230, y: 945, w: 420, h: 165, style: 'pirate_teak_deck' },
    { id: 'pi2-gr3', x: 2650, y: 945, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi2-tp2', x: 2790, y: 970, w: 380, h: 140, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi2-d4', x: 3170, y: P_FLOOR, w: 330, h: 110, style: 'pirate_teak_deck' },
    // Bosun Powder-Deck Boss Arena
    { id: 'pi2-boss', x: 3500, y: P_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · 3 TOWERING GALLEON MAST RIGGING TOWERS (y = 220..730) ──
    // Fore-Mast Tower (x = 420..1120)
    { id: 'pi2-pt1', x: 340, y: P_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi2-m1a', x: 450, y: 725, w: 320, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi2-m1b', x: 760, y: 545, w: 340, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi2-m1c', x: 520, y: 365, w: 320, h: 26, oneWay: true, style: 'pirate_crows_nest' },
    { id: 'pi2-bc1', x: 940, y: 523, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    // Main-Mast Apex Tower (x = 1240..2150 — highest Crow's Nest at y = 230!)
    { id: 'pi2-ch1', x: 1330, y: 893, w: 115, h: 22, oneWay: true, style: 'pirate_cursed_helm' },
    { id: 'pi2-m2a', x: 1240, y: 590, w: 360, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi2-cn1', x: 1650, y: 470, w: 240, h: 22, oneWay: true, crumbling: true, style: 'pirate_cargo_net' },
    { id: 'pi2-m2b', x: 1440, y: 230, w: 420, h: 26, oneWay: true, style: 'pirate_crows_nest' },
    { id: 'pi2-rn-hi', x: 1920, y: 335, w: 240, h: 22, oneWay: true, style: 'pirate_rigging_net' },
    // Mizzen-Mast Tower (x = 2160..3150)
    { id: 'pi2-m3a', x: 2150, y: 635, w: 340, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi2-bc2', x: 2340, y: 613, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    { id: 'pi2-m3b', x: 2560, y: 450, w: 360, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi2-m3c', x: 2220, y: 270, w: 320, h: 24, oneWay: true, style: 'pirate_rigging_net' },

    // Boss Mast Rigging Gallery
    { id: 'pi2-bp1', x: 3620, y: 710, w: 240, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi2-bp2', x: 4160, y: 710, w: 240, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi2-bhi', x: 3820, y: 420, w: 360, h: 26, oneWay: true, style: 'pirate_crows_nest' },
    { id: 'pi2-bpt', x: 3960, y: P_FLOOR - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },

    // ── LOWER LAYER 1 · CUTAWAY CANNON GUN-DECK (y = PI2_SUB1 = 1300) ──
    { id: 'pi2-sub-wL', x: 420, y: P_FLOOR + 100, w: 46, h: 700, style: 'pillar' },
    { id: 'pi2-sub-wR', x: 3420, y: P_FLOOR + 100, w: 46, h: 700, style: 'pillar' },
    { id: 'pi2-s1', x: 466, y: PI2_SUB1, w: 540, h: 24, oneWay: true, style: 'pirate_teak_deck' },
    { id: 'pi2-s2', x: 1160, y: PI2_SUB1, w: 620, h: 24, oneWay: true, style: 'pirate_teak_deck' },
    { id: 'pi2-s3', x: 1940, y: PI2_SUB1, w: 580, h: 24, oneWay: true, style: 'pirate_teak_deck' },
    { id: 'pi2-s4', x: 2660, y: PI2_SUB1, w: 760, h: 24, oneWay: true, style: 'pirate_teak_deck' },
    { id: 'pi2-spt1', x: 570, y: PI2_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi2-spt2', x: 1600, y: PI2_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi2-spt3', x: 2660, y: PI2_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },

    // ── LOWER LAYER 2 · DEEP FLOODED BILGE & CONTRABAND HOLD (y = PI2_SUB2 = 1545) ──
    { id: 'pi2-deep1', x: 466, y: PI2_SUB2, w: 660, h: 280, style: 'pirate_hull_timber' },
    { id: 'pi2-dtp1', x: 1126, y: PI2_SUB2, w: 540, h: 280, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi2-deep2', x: 1666, y: PI2_SUB2, w: 720, h: 280, style: 'pirate_hull_timber' },
    { id: 'pi2-dtp2', x: 2386, y: PI2_SUB2, w: 460, h: 280, conveyorDir: -1, style: 'pirate_tide_plank' },
    { id: 'pi2-deep3', x: 2846, y: PI2_SUB2, w: 574, h: 280, style: 'pirate_gold_hoard' },
    { id: 'pi2-hpt1', x: 960, y: PI2_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi2-hpt2', x: 1740, y: PI2_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi2-hpt3', x: 2980, y: PI2_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
  ],
  customSecretWalls: [
    { id: 'pi2-sec-deep', x: 3170, y: PI2_SUB2 - 195, w: 40, h: 195, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 200, y: P_FLOOR - 105, phase: 0.5 },
    { x: 1380, y: 810, phase: 1.9 },
    { x: 2410, y: 845, phase: 2.7 },
    { x: 3640, y: P_FLOOR - 115, phase: 1.1 },
    { x: 4320, y: P_FLOOR - 115, phase: 2.5 },
    { x: 1640, y: 135, phase: 2.1 },
    { x: 1940, y: PI2_SUB2 - 95, phase: 0.9 },
  ],
  interactables: [
    { id: 'pi2-brz', kind: 'brazier', x: 200, y: P_FLOOR, label: 'Ship Storm-Lantern (+2 MP)', used: false },
    { id: 'pi2-sky-chest', kind: 'chest', x: 1640, y: 230, label: 'Main-Mast Crow\'s Nest Plunder (+Potion & Shards)', used: false },
    { id: 'pi2-altar', kind: 'upgrade_altar', x: 2410, y: 945, label: 'Figurehead Shrine (Choose 1 of 3)', used: false },
    { id: 'pi2-sub-chest', kind: 'chest', x: 2140, y: PI2_SUB1, label: 'Lower Gun-Deck Contraband (+Potion & Shards)', used: false },
    { id: 'pi2-deep-vault', kind: 'secret_cache', x: 3305, y: PI2_SUB2, label: 'Flooded Bilge Relic Strongbox (+Shards & Relic)', used: false },
    { id: 'pi2-font', kind: 'fountain', x: 3560, y: P_FLOOR, label: 'Cask of Spiced Grog (+2 HP / +2 MP)', used: false },
    { id: 'pi2-door', kind: 'exit_door', x: 4480, y: P_FLOOR, label: 'Enter Skull-Rock Treasure Cavern', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'pi2-h1', x: 1270, y: 915, w: 66, h: 96, kind: 'alcove' },
    { id: 'pi2-h2', x: 2300, y: 945, w: 66, h: 96, kind: 'curtain' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'reef_parrot', x: 860, y: 410, facing: -1, patrolRadius: 180 },
        { type: 'pirate_siren_lantern', x: 1680, y: 170, facing: -1, patrolRadius: 185 },
        { type: 'cannon_buccaneer', x: 1380, y: 915, facing: -1, patrolRadius: 115 },
        { type: 'pirate_deck_brute', x: 2380, y: 945, facing: -1, patrolRadius: 155 },
        { type: 'reef_parrot', x: 2740, y: 365, facing: -1, patrolRadius: 175 },
        { type: 'pirate_powder_monkey', x: 1440, y: PI2_SUB1, facing: -1, patrolRadius: 165 },
        { type: 'pirate_bilge_crab', x: 1960, y: PI2_SUB2, facing: -1, patrolRadius: 135 },
        { type: 'corsair_duelist', x: 2320, y: 635, facing: -1, patrolRadius: 135 },
        { type: 'boss_pirate_bosun', x: 4020, y: P_FLOOR, facing: -1, patrolRadius: 310, customName: 'Powder-Keg Bosun', customHp: 25, isBigBoss: false },
      ],
      0,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 3: SKULL-ROCK TREASURE CAVERN — SPLIT LAGOON REEF + GOLD BULLION HOARD HALL
// ────────────────────────────────────────────────────────────────────────────
const PI3_W = 4620;
const PI3_SUB1 = 1235;
const PI3_SUB2 = 1495;
const PI3_STAGE: StageDef = {
  index: 2,
  roomNumber: 3,
  raidId: 'pirate_armada',
  environment: 'pirate',
  name: 'Room 3/5 · Skull-Rock Treasure Cavern',
  bossName: 'First Mate Ironhook',
  worldWidth: PI3_W,
  worldHeight: P_H,
  floorY: P_FLOOR,
  bossZoneStartX: 3520,
  exitDoorX: 4500,
  theme: {
    skyTop: '#041214',
    skyBottom: '#134e4a',
    moonColor: '#6ee7b7',
    parallaxColor: '#072221',
    archColor: 'rgba(16, 185, 129, 0.44)',
    windowColor: 'rgba(250, 204, 21, 0.36)',
    stoneFill: '#1a2e2b',
    stoneTop: '#34d399',
    bossFloorTop: '#fbbf24',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: P_H, style: 'pillar' },
    { id: 'wall-right', x: PI3_W, y: 0, w: 40, h: P_H, style: 'pillar' },

    // ── LEFT HALF (x = 0..1920): SUNKEN LAGOON STEPPING-REEF & BROADSIDE ARCHWAY! ──
    { id: 'pi3-r1', x: 0, y: 895, w: 500, h: 120, style: 'pirate_coral_reef' },
    { id: 'pi3-gr1', x: 500, y: 895, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi3-bc1', x: 350, y: 873, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    // Floating Coral Sea-Stacks & Crumbling Smuggler Cargo-Nets over the emerald lagoon!
    { id: 'pi3-r2', x: 690, y: 815, w: 280, h: 32, oneWay: true, style: 'pirate_coral_reef' },
    { id: 'pi3-cn1', x: 1030, y: 860, w: 240, h: 22, oneWay: true, crumbling: true, style: 'pirate_cargo_net' },
    { id: 'pi3-r3', x: 1340, y: 790, w: 300, h: 32, oneWay: true, style: 'pirate_coral_reef' },
    { id: 'pi3-ch-gap', x: 1710, y: 870, w: 130, h: 22, oneWay: true, style: 'pirate_cursed_helm' },

    // ── RIGHT HALF (x = 1940..3520): GLITTERING GOLD BULLION HOARD HALL! ──
    { id: 'pi3-g1', x: 1940, y: P_FLOOR, w: 480, h: 110, style: 'pirate_gold_hoard' },
    { id: 'pi3-gr2', x: 2420, y: P_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi3-tp1', x: 2550, y: P_FLOOR, w: 380, h: 110, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi3-gr3', x: 2930, y: P_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi3-g2', x: 3060, y: P_FLOOR, w: 460, h: 110, style: 'pirate_gold_hoard' },
    // Ironhook's Bullion Vault Boss Dais
    { id: 'pi3-boss', x: 3520, y: P_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · CENOTE ROPE-BRIDGES & HANGING TREASURE HOISTS (y = 245..660) ──
    { id: 'pi3-ch1', x: 640, y: 560, w: 125, h: 22, oneWay: true, style: 'pirate_cursed_helm' },
    { id: 'pi3-rn1', x: 860, y: 410, w: 330, h: 24, oneWay: true, style: 'pirate_rigging_net' },
    { id: 'pi3-bc-hi', x: 1050, y: 388, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    { id: 'pi3-nest1', x: 1490, y: 265, w: 380, h: 26, oneWay: true, style: 'pirate_crows_nest' },
    // Inside Bullion Hall Upper Galleries
    { id: 'pi3-ys1', x: 2020, y: 660, w: 340, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi3-ch2', x: 2230, y: 978, w: 115, h: 22, oneWay: true, style: 'pirate_cursed_helm' },
    { id: 'pi3-hi1', x: 2140, y: 345, w: 380, h: 24, oneWay: true, style: 'pirate_rigging_net' },
    { id: 'pi3-cn-hi', x: 2580, y: 445, w: 260, h: 22, oneWay: true, style: 'pirate_cargo_net' },
    { id: 'pi3-ys2', x: 2890, y: 560, w: 340, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },

    // Boss Cavern Hanging Perches
    { id: 'pi3-bg1', x: 3720, y: 700, w: 360, h: 24, oneWay: true, style: 'pirate_rigging_net' },
    { id: 'pi3-bch', x: 3860, y: 495, w: 130, h: 22, oneWay: true, style: 'pirate_cursed_helm' },

    // ── LOWER LAYER 1 · FLOODED GROTTO SMUGGLER CATWALKS (y = PI3_SUB1 = 1235) ──
    { id: 'pi3-sub-wL', x: 420, y: 1005, w: 46, h: 740, style: 'pillar' },
    { id: 'pi3-sub-wR', x: 3400, y: P_FLOOR + 100, w: 46, h: 740, style: 'pillar' },
    { id: 'pi3-s1', x: 466, y: PI3_SUB1, w: 620, h: 24, oneWay: true, style: 'pirate_coral_reef' },
    { id: 'pi3-spt1', x: 510, y: PI3_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi3-s2', x: 1240, y: PI3_SUB1, w: 580, h: 24, oneWay: true, style: 'pirate_hull_timber' },
    { id: 'pi3-s3', x: 1980, y: PI3_SUB1, w: 600, h: 24, oneWay: true, style: 'pirate_hull_timber' },
    { id: 'pi3-spt2', x: 2430, y: PI3_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi3-s4', x: 2740, y: PI3_SUB1, w: 660, h: 24, oneWay: true, style: 'pirate_coral_reef' },
    { id: 'pi3-spt3', x: 2940, y: PI3_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },

    // ── LOWER LAYER 2 · ABYSSAL SMUGGLER TREASURE CRYPT (y = PI3_SUB2 = 1495) ──
    { id: 'pi3-deep1', x: 466, y: PI3_SUB2, w: 720, h: 280, style: 'pirate_hull_timber' },
    { id: 'pi3-dtp', x: 1186, y: PI3_SUB2, w: 540, h: 280, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi3-deep2', x: 1726, y: PI3_SUB2, w: 1060, h: 280, style: 'pirate_gold_hoard' },
    { id: 'pi3-hpt1', x: 840, y: PI3_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi3-hpt2', x: 1860, y: PI3_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi3-hpt3', x: 2380, y: PI3_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
  ],
  customSecretWalls: [
    { id: 'pi3-sec-deep', x: 2560, y: PI3_SUB2 - 195, w: 40, h: 195, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 200, y: 785, phase: 0.6 },
    { x: 2140, y: P_FLOOR - 105, phase: 1.8 },
    { x: 1680, y: 175, phase: 2.4 },
    { x: 3680, y: P_FLOOR - 115, phase: 0.9 },
    { x: 4360, y: P_FLOOR - 115, phase: 2.1 },
    { x: 1940, y: PI3_SUB2 - 95, phase: 1.5 },
  ],
  interactables: [
    { id: 'pi3-brz', kind: 'brazier', x: 200, y: 895, label: 'Rum-Fire Lantern (+2 MP)', used: false },
    { id: 'pi3-sky-chest', kind: 'chest', x: 1680, y: 265, label: 'Cenote Crow\'s Nest Hoard (+Potion & Shards)', used: false },
    { id: 'pi3-altar', kind: 'upgrade_altar', x: 2140, y: P_FLOOR, label: 'Buccaneer Gold Totem (Choose 1 of 3)', used: false },
    { id: 'pi3-sub-chest', kind: 'chest', x: 1520, y: PI3_SUB1, label: 'Hidden Reef Tunnel Chest (+Potion & Shards)', used: false },
    { id: 'pi3-deep-vault', kind: 'secret_cache', x: 2690, y: PI3_SUB2, label: 'Abyssal Smuggler Bullion Vault (+Shards & Relic)', used: false },
    { id: 'pi3-font', kind: 'fountain', x: 3580, y: P_FLOOR, label: 'Lagoon Wellspring (+2 HP / +2 MP)', used: false },
    { id: 'pi3-door', kind: 'exit_door', x: 4500, y: P_FLOOR, label: 'Board Black Armada Quarterdeck', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'pi3-h1', x: 2040, y: P_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'pi3-h2', x: 2120, y: PI3_SUB1, w: 66, h: 96, kind: 'curtain' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'pirate_siren_lantern', x: 960, y: 510, facing: -1, patrolRadius: 185 },
        { type: 'reef_parrot', x: 1740, y: 195, facing: -1, patrolRadius: 185 },
        { type: 'pirate_harpooner', x: 1460, y: 790, facing: -1, patrolRadius: 130 },
        { type: 'pirate_bilge_crab', x: 2240, y: P_FLOOR, facing: -1, patrolRadius: 120 },
        { type: 'pirate_siren_lantern', x: 2940, y: 455, facing: -1, patrolRadius: 175 },
        { type: 'pirate_deck_brute', x: 3180, y: P_FLOOR, facing: -1, patrolRadius: 135 },
        { type: 'pirate_harpooner', x: 1420, y: PI3_SUB1, facing: -1, patrolRadius: 160 },
        { type: 'pirate_bilge_crab', x: 1980, y: PI3_SUB2, facing: -1, patrolRadius: 135 },
        { type: 'boss_pirate_ironhook', x: 4060, y: P_FLOOR, facing: -1, patrolRadius: 310, customName: 'First Mate Ironhook', customHp: 28, isBigBoss: false },
      ],
      1,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 4: BLACK ARMADA QUARTERDECK — STEPPED WAR-GALLEON FORTRESS + POWDER MAGAZINE
// ────────────────────────────────────────────────────────────────────────────
const PI4_W = 4660;
const PI4_SUB1 = 1295;
const PI4_SUB2 = 1535;
const PI4_STAGE: StageDef = {
  index: 3,
  roomNumber: 4,
  raidId: 'pirate_armada',
  environment: 'pirate',
  name: 'Room 4/5 · Black Armada Quarterdeck',
  bossName: 'Cursed Deck-Master',
  worldWidth: PI4_W,
  worldHeight: P_H,
  floorY: P_FLOOR,
  bossZoneStartX: 3560,
  exitDoorX: 4540,
  theme: {
    skyTop: '#060916',
    skyBottom: '#1e3a5f',
    moonColor: '#cbd5e1',
    parallaxColor: '#0a1120',
    archColor: 'rgba(244, 63, 94, 0.42)',
    windowColor: 'rgba(56, 189, 248, 0.36)',
    stoneFill: '#1c1210',
    stoneTop: '#f43f5e',
    bossFloorTop: '#fbbf24',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: P_H, style: 'pillar' },
    { id: 'wall-right', x: PI4_W, y: 0, w: 40, h: P_H, style: 'pillar' },

    // ── STEPPED WAR-GALLEON FORTRESS (Gunwale -> Fore-Castle -> Admiral's Stern-Castle Apex -> Quarterdeck!) ──
    { id: 'pi4-d1', x: 0, y: P_FLOOR, w: 540, h: 110, style: 'pirate_teak_deck' },
    { id: 'pi4-gr1', x: 540, y: P_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi4-tp1', x: 670, y: 945, w: 360, h: 165, conveyorDir: 1, style: 'pirate_tide_plank' },
    // Fore-Castle Tier (y = 880)
    { id: 'pi4-d2', x: 1030, y: 880, w: 420, h: 230, style: 'pirate_teak_deck' },
    { id: 'pi4-gr2', x: 1450, y: 880, w: 130, h: 20, oneWay: true, style: 'grate' },
    // Admiral's Stern-Castle Apex (y = 785)
    { id: 'pi4-d3', x: 1580, y: 785, w: 560, h: 325, style: 'pirate_teak_deck' },
    { id: 'pi4-gr3', x: 2140, y: 880, w: 130, h: 20, oneWay: true, style: 'grate' },
    // Descending Fore-Castle & Opposing Storm-Tide Gangplank
    { id: 'pi4-d4', x: 2270, y: 880, w: 410, h: 230, style: 'pirate_teak_deck' },
    { id: 'pi4-tp2', x: 2680, y: 950, w: 380, h: 160, conveyorDir: -1, style: 'pirate_tide_plank' },
    { id: 'pi4-gr4', x: 3060, y: P_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi4-d5', x: 3190, y: P_FLOOR, w: 370, h: 110, style: 'pirate_teak_deck' },
    // Cursed Deck-Master Arena
    { id: 'pi4-boss', x: 3560, y: P_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · TWIN GRAND YARDARM BATTLE-BRIDGES & TOPMAST NEST (y = 240..690) ──
    { id: 'pi4-bc1', x: 320, y: P_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    { id: 'pi4-rn1', x: 480, y: 690, w: 300, h: 22, oneWay: true, style: 'pirate_rigging_net' },
    { id: 'pi4-ys1', x: 850, y: 540, w: 330, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi4-ch1', x: 1800, y: 763, w: 120, h: 22, oneWay: true, style: 'pirate_cursed_helm' },
    { id: 'pi4-ys-mid', x: 1580, y: 490, w: 560, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi4-ys2', x: 2240, y: 540, w: 340, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi4-cn2', x: 2660, y: 660, w: 300, h: 22, oneWay: true, crumbling: true, style: 'pirate_cargo_net' },

    // High Topmast Observation Deck (y = 245..360)
    { id: 'pi4-pt-hi1', x: 1240, y: 365, w: 120, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi4-nest-hi', x: 1460, y: 250, w: 420, h: 26, oneWay: true, style: 'pirate_crows_nest' },
    { id: 'pi4-rn-hi', x: 1940, y: 250, w: 340, h: 22, oneWay: true, style: 'pirate_rigging_net' },

    // Boss Arena Multi-Tier Rigging Gallery
    { id: 'pi4-bp1', x: 3680, y: 710, w: 240, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi4-bp2', x: 4220, y: 710, w: 240, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi4-bhi', x: 3900, y: 500, w: 330, h: 26, oneWay: true, style: 'pirate_crows_nest' },
    { id: 'pi4-bch', x: 4000, y: P_FLOOR - 22, w: 115, h: 22, oneWay: true, style: 'pirate_cursed_helm' },

    // ── LOWER LAYER 1 · LOWER CANNON BATTERY DECK (y = PI4_SUB1 = 1295) ──
    { id: 'pi4-sub-wL', x: 420, y: P_FLOOR + 100, w: 46, h: 700, style: 'pillar' },
    { id: 'pi4-sub-wR', x: 3460, y: P_FLOOR + 100, w: 46, h: 700, style: 'pillar' },
    { id: 'pi4-s1', x: 466, y: PI4_SUB1, w: 540, h: 24, oneWay: true, style: 'pirate_teak_deck' },
    { id: 'pi4-s2', x: 1160, y: PI4_SUB1, w: 580, h: 24, oneWay: true, style: 'pirate_teak_deck' },
    { id: 'pi4-s3', x: 1900, y: PI4_SUB1, w: 580, h: 24, oneWay: true, style: 'pirate_teak_deck' },
    { id: 'pi4-s4', x: 2640, y: PI4_SUB1, w: 660, h: 24, oneWay: true, style: 'pirate_teak_deck' },
    { id: 'pi4-spt1', x: 550, y: PI4_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi4-spt2', x: 1460, y: PI4_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi4-spt3', x: 2150, y: PI4_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi4-spt4', x: 3070, y: PI4_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },

    // ── LOWER LAYER 2 · DEEP POWDER MAGAZINE & ARMADA TREASURY (y = PI4_SUB2 = 1535) ──
    { id: 'pi4-deep1', x: 466, y: PI4_SUB2, w: 680, h: 280, style: 'pirate_hull_timber' },
    { id: 'pi4-dtp1', x: 1146, y: PI4_SUB2, w: 560, h: 280, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi4-deep2', x: 1706, y: PI4_SUB2, w: 720, h: 280, style: 'pirate_hull_timber' },
    { id: 'pi4-dtp2', x: 2426, y: PI4_SUB2, w: 460, h: 280, conveyorDir: -1, style: 'pirate_tide_plank' },
    { id: 'pi4-deep3', x: 2886, y: PI4_SUB2, w: 574, h: 280, style: 'pirate_gold_hoard' },
    { id: 'pi4-hpt1', x: 960, y: PI4_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi4-hpt2', x: 1780, y: PI4_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi4-hpt3', x: 3000, y: PI4_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
  ],
  customSecretWalls: [
    { id: 'pi4-sec-deep', x: 3220, y: PI4_SUB2 - 195, w: 40, h: 195, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 220, y: P_FLOOR - 105, phase: 0.4 },
    { x: 1860, y: 685, phase: 1.5 },
    { x: 2440, y: 775, phase: 2.6 },
    { x: 3720, y: P_FLOOR - 115, phase: 0.7 },
    { x: 4380, y: P_FLOOR - 115, phase: 2.2 },
    { x: 1680, y: 160, phase: 1.2 },
    { x: 2040, y: PI4_SUB2 - 95, phase: 2.8 },
  ],
  interactables: [
    { id: 'pi4-brz', kind: 'brazier', x: 210, y: P_FLOOR, label: 'Armada Storm-Lantern (+2 MP)', used: false },
    { id: 'pi4-sky-chest', kind: 'chest', x: 1680, y: 250, label: 'Topmast War-Chest (+Potion & Shards)', used: false },
    { id: 'pi4-altar', kind: 'upgrade_altar', x: 1920, y: 785, label: 'Admiral\'s Compass Altar (Choose 1 of 3)', used: false },
    { id: 'pi4-sub-font', kind: 'fountain', x: 2060, y: PI4_SUB2, label: 'Spiced Grog Reserve (+2 HP / +2 MP)', used: false },
    { id: 'pi4-deep-vault', kind: 'secret_cache', x: 3345, y: PI4_SUB2, label: 'Armada Powder-Magazine Relic Vault (+Shards & Relic)', used: false },
    { id: 'pi4-font', kind: 'fountain', x: 3620, y: P_FLOOR, label: 'Spiced Grog Barrel (+2 HP / +2 MP)', used: false },
    { id: 'pi4-door', kind: 'exit_door', x: 4540, y: P_FLOOR, label: 'Challenge Captain Dreadtide on Black Sovereign', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'pi4-h1', x: 420, y: P_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'pi4-h2', x: 1680, y: 785, w: 66, h: 96, kind: 'curtain' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'cannon_buccaneer', x: 1180, y: 880, facing: -1, patrolRadius: 120 },
        { type: 'pirate_siren_lantern', x: 1320, y: 420, facing: -1, patrolRadius: 180 },
        { type: 'reef_parrot', x: 1960, y: 185, facing: -1, patrolRadius: 175 },
        { type: 'pirate_deck_brute', x: 1860, y: 785, facing: -1, patrolRadius: 165 },
        { type: 'pirate_harpooner', x: 2450, y: 880, facing: -1, patrolRadius: 120 },
        { type: 'pirate_powder_monkey', x: 1460, y: PI4_SUB1, facing: -1, patrolRadius: 165 },
        { type: 'pirate_bilge_crab', x: 2020, y: PI4_SUB2, facing: -1, patrolRadius: 135 },
        { type: 'corsair_duelist', x: 2740, y: PI4_SUB1, facing: -1, patrolRadius: 145 },
        { type: 'boss_pirate_deckmaster', x: 4100, y: P_FLOOR - 190, facing: -1, patrolRadius: 320, customName: 'Cursed Deck-Master', customHp: 30, isBigBoss: false },
      ],
      1,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 5: FLAGSHIP BLACK SOVEREIGN — 3-TIER MAELSTROM BOSS CATHEDRAL
// ────────────────────────────────────────────────────────────────────────────
const PI5_W = 2260;
const PI5_H = 1840;
const PI5_STAGE: StageDef = {
  index: 4,
  roomNumber: 5,
  raidId: 'pirate_armada',
  environment: 'pirate',
  isBigBossRoom: true,
  name: 'Final Boss · Flagship Black Sovereign',
  bossName: 'Captain Dreadtide · Corsair Admiral',
  worldWidth: PI5_W,
  worldHeight: PI5_H,
  floorY: P_FLOOR,
  bossZoneStartX: 180,
  exitDoorX: 2130,
  theme: {
    skyTop: '#030812',
    skyBottom: '#134e4a',
    moonColor: '#34d399',
    parallaxColor: '#0a2429',
    archColor: 'rgba(16, 185, 129, 0.44)',
    windowColor: 'rgba(251, 191, 36, 0.42)',
    stoneFill: '#170f0c',
    stoneTop: '#34d399',
    bossFloorTop: '#fbbf24',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: PI5_H, style: 'pillar' },
    { id: 'wall-right', x: PI5_W, y: 0, w: 40, h: PI5_H, style: 'pillar' },

    // ── MAIN GILDED QUARTERDECK (with twin bilge grates & wing broadside cannons!) ──
    { id: 'pi5-f1', x: 0, y: P_FLOOR, w: 560, h: 120, style: 'boss_floor' },
    { id: 'pi5-gr1', x: 560, y: P_FLOOR, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi5-f2', x: 700, y: P_FLOOR, w: 860, h: 120, style: 'boss_floor' },
    { id: 'pi5-gr2', x: 1560, y: P_FLOOR, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'pi5-f3', x: 1700, y: P_FLOOR, w: 560, h: 120, style: 'boss_floor' },
    // Wing Broadside Cannons launching diagonally up into the rigging halo!
    { id: 'pi5-bcL', x: 180, y: P_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'pirate_broadside_cannon' },
    { id: 'pi5-bcR', x: 1968, y: P_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: -1, style: 'pirate_broadside_cannon' },

    // ── UPPER LAYER 1 & 2 · TWIN-MAST RIGGING HALO & TOPMAST CROW'S NEST ──
    { id: 'pi5-p1', x: 310, y: 735, w: 280, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi5-p2', x: 950, y: 635, w: 360, h: 24, oneWay: true, style: 'pirate_rigging_net' },
    { id: 'pi5-p3', x: 1670, y: 735, w: 280, h: 24, oneWay: true, style: 'pirate_yardarm_spar' },
    { id: 'pi5-chL', x: 660, y: 500, w: 130, h: 22, oneWay: true, style: 'pirate_cursed_helm' },
    { id: 'pi5-chR', x: 1470, y: 500, w: 130, h: 22, oneWay: true, style: 'pirate_cursed_helm' },
    { id: 'pi5-hi', x: 890, y: 360, w: 480, h: 26, oneWay: true, style: 'pirate_crows_nest' },
    { id: 'pi5-chM', x: 1070, y: P_FLOOR - 22, w: 120, h: 22, oneWay: true, style: 'pirate_cursed_helm' },

    // ── LOWER SUB-DECK POWDER-HOLD SLINGSHOT UNDERDECK (y = 1340) ──
    { id: 'pi5-sub-wL', x: 380, y: P_FLOOR + 115, w: 46, h: 480, style: 'pillar' },
    { id: 'pi5-sub-wR', x: 1834, y: P_FLOOR + 115, w: 46, h: 480, style: 'pillar' },
    { id: 'pi5-sub1', x: 426, y: 1340, w: 470, h: 240, style: 'pirate_hull_timber' },
    { id: 'pi5-sub-tp', x: 896, y: 1340, w: 468, h: 240, conveyorDir: 1, style: 'pirate_tide_plank' },
    { id: 'pi5-sub2', x: 1364, y: 1340, w: 470, h: 240, style: 'pirate_gold_hoard' },
    { id: 'pi5-spt1', x: 575, y: 1318, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
    { id: 'pi5-spt2', x: 1575, y: 1318, w: 110, h: 22, oneWay: true, style: 'pirate_powder_tramp' },
  ],
  torches: [
    { x: 240, y: P_FLOOR - 115, phase: 0.3 },
    { x: 780, y: P_FLOOR - 115, phase: 1.7 },
    { x: 1480, y: P_FLOOR - 115, phase: 2.9 },
    { x: 2020, y: P_FLOOR - 115, phase: 1.2 },
    { x: 1130, y: 1245, phase: 0.8 },
  ],
  interactables: [
    { id: 'pi5-door', kind: 'exit_door', x: 2130, y: P_FLOOR, label: 'Claim Corsair Gold Compass & Return to Camp', used: false, locked: true },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [{ type: 'boss_pirate_dreadtide', x: 1500, y: P_FLOOR, facing: -1, patrolRadius: 560, customName: 'Captain Dreadtide · Corsair Admiral', customHp: 42, isBigBoss: true }],
      0,
      m,
      f
    ),
};

export const PIRATE_RAID_ROOMS: StageDef[] = [
  PI1_STAGE,
  PI2_STAGE,
  PI3_STAGE,
  PI4_STAGE,
  PI5_STAGE,
];

// ============================================================================
// 12. THE GHOST PARADOX — 5 BESPOKE FRACTURED-REALITY MULTI-LAYER RIFTS
//   Stage 1 (Rift I):   Spectral Ghost Galleon (Phasing Ship Decks + Astral Rigging + Inverted Mirror-Hold)
//   Stage 2 (Rift II):  Inverted Escher Clocktower Manor (Stepped Escher Stairs + 3 Pendulum Towers + Mirror Cellar)
//   Stage 3 (Rift III): Glitched Chronos-Neon Datascape (Hovering Glitch Chasm + Rewind Expressway + Wireframe Vault)
//   Stage 4 (Rift IV):  Timeless Drowned Observatory (Stasis Coral Temple + Astrolabe Rings + Submerged Reliquary)
//   Stage 5 (Rift V):   Shattered Paradox Sanctum (3-Tier Fractured Clockface Cathedral + Void-Pendulum Underdeck)
// ============================================================================
const GP_FLOOR = 1000;
const GP_H = 1920;

// ────────────────────────────────────────────────────────────────────────────
// STAGE 1: RIFT I · SPECTRAL GHOST GALLEON
// ────────────────────────────────────────────────────────────────────────────
const GP1_W = 4560;
const GP1_SUB1 = 1280;
const GP1_SUB2 = 1525;
const GP1_STAGE: StageDef = {
  index: 0,
  roomNumber: 1,
  raidId: 'ghost_paradox',
  environment: 'paradox',
  name: 'Room 1/5 · Spectral Ghost Galleon (Rift I)',
  bossName: 'Phantom Quartermaster',
  worldWidth: GP1_W,
  worldHeight: GP_H,
  floorY: GP_FLOOR,
  bossZoneStartX: 3460,
  exitDoorX: 4440,
  theme: {
    skyTop: '#040718',
    skyBottom: '#133a4e',
    moonColor: '#5eead4',
    parallaxColor: '#111b3d',
    archColor: 'rgba(129, 140, 248, 0.45)',
    windowColor: 'rgba(45, 212, 191, 0.36)',
    stoneFill: '#111633',
    stoneTop: '#818cf8',
    bossFloorTop: '#2dd4bf',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: GP_H, style: 'pillar' },
    { id: 'wall-right', x: GP1_W, y: 0, w: 40, h: GP_H, style: 'pillar' },

    // ── MAIN PHASING GHOST-SHIP DECKS ──
    { id: 'gp1-d1', x: 0, y: GP_FLOOR, w: 620, h: 110, style: 'paradox_spectral_timber' },
    { id: 'gp1-gr1', x: 620, y: GP_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp1-rb1', x: 750, y: GP_FLOOR, w: 460, h: 110, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp1-d2', x: 1210, y: 945, w: 500, h: 165, style: 'paradox_spectral_timber' },
    { id: 'gp1-gr2', x: 1710, y: 945, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp1-m1', x: 1840, y: GP_FLOOR, w: 560, h: 110, style: 'paradox_mirror_slab' },
    { id: 'gp1-rb2', x: 2400, y: 955, w: 400, h: 155, conveyorDir: -1, style: 'paradox_rewind_belt' },
    { id: 'gp1-gr3', x: 2800, y: 955, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp1-d3', x: 2930, y: GP_FLOOR, w: 530, h: 110, style: 'paradox_spectral_timber' },
    { id: 'gp1-boss', x: 3460, y: GP_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · SPECTRAL RIGGING & ASTRAL COMPASS NEST (y = 265..740) ──
    { id: 'gp1-wc1', x: 340, y: GP_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'paradox_warp_cannon' },
    { id: 'gp1-gb1', x: 540, y: 725, w: 300, h: 22, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp1-ts1', x: 960, y: GP_FLOOR - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp1-gc1', x: 1160, y: 600, w: 380, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp1-pg1', x: 1610, y: 565, w: 260, h: 20, oneWay: true, crumbling: true, style: 'paradox_phase_glass' },
    { id: 'gp1-gb2', x: 1940, y: 625, w: 360, h: 24, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp1-wc2', x: 2460, y: 933, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'paradox_warp_cannon' },
    { id: 'gp1-gc2', x: 2740, y: 660, w: 340, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    // High Astral Compass Lookout (y = 265)
    { id: 'gp1-ts-hi', x: 1300, y: 578, w: 112, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp1-nest', x: 1560, y: 265, w: 400, h: 26, oneWay: true, style: 'paradox_clock_deck' },
    { id: 'gp1-gb-hi', x: 2040, y: 365, w: 310, h: 22, oneWay: true, style: 'paradox_glass_bridge' },

    // Boss Arena Mirror Perches
    { id: 'gp1-bp1', x: 3620, y: 720, w: 240, h: 22, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp1-bp2', x: 4100, y: 720, w: 240, h: 22, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp1-bhi', x: 3830, y: 495, w: 290, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp1-bwcL', x: 3500, y: GP_FLOOR - 22, w: 108, h: 22, oneWay: true, conveyorDir: 1, style: 'paradox_warp_cannon' },
    { id: 'gp1-bwcR', x: 4250, y: GP_FLOOR - 22, w: 108, h: 22, oneWay: true, conveyorDir: -1, style: 'paradox_warp_cannon' },

    // ── LOWER LAYER 1 · INVERTED MIRROR-HOLD CATWALKS (y = GP1_SUB1 = 1280) ──
    { id: 'gp1-sub-wL', x: 460, y: GP_FLOOR + 100, w: 46, h: 720, style: 'pillar' },
    { id: 'gp1-sub-wR', x: 3360, y: GP_FLOOR + 100, w: 46, h: 720, style: 'pillar' },
    { id: 'gp1-s1', x: 506, y: GP1_SUB1, w: 580, h: 24, oneWay: true, style: 'paradox_spectral_timber' },
    { id: 'gp1-s2', x: 1210, y: GP1_SUB1, w: 620, h: 24, oneWay: true, style: 'paradox_mirror_slab' },
    { id: 'gp1-s3', x: 1960, y: GP1_SUB1, w: 600, h: 24, oneWay: true, style: 'paradox_spectral_timber' },
    { id: 'gp1-s4', x: 2680, y: GP1_SUB1, w: 680, h: 24, oneWay: true, style: 'paradox_mirror_slab' },
    { id: 'gp1-sts1', x: 630, y: GP1_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp1-sts2', x: 1720, y: GP1_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp1-sts3', x: 2810, y: GP1_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── LOWER LAYER 2 · DEEP SHATTERED-KEEL MIRROR VAULT (y = GP1_SUB2 = 1525) ──
    { id: 'gp1-deep1', x: 506, y: GP1_SUB2, w: 650, h: 280, style: 'paradox_mirror_slab' },
    { id: 'gp1-drb1', x: 1156, y: GP1_SUB2, w: 580, h: 280, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp1-deep2', x: 1736, y: GP1_SUB2, w: 800, h: 280, style: 'paradox_clock_deck' },
    { id: 'gp1-deep3', x: 2536, y: GP1_SUB2, w: 824, h: 280, style: 'paradox_mirror_slab' },
    { id: 'gp1-dts1', x: 960, y: GP1_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp1-dts2', x: 1860, y: GP1_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp1-dts3', x: 2860, y: GP1_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
  ],
  customSecretWalls: [
    { id: 'gp1-sec-deep', x: 3100, y: GP1_SUB2 - 195, w: 40, h: 195, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 210, y: GP_FLOOR - 105, phase: 0.3 },
    { x: 1380, y: 500, phase: 1.5 },
    { x: 1760, y: 170, phase: 2.2 },
    { x: 3580, y: GP_FLOOR - 115, phase: 0.9 },
    { x: 4300, y: GP_FLOOR - 115, phase: 2.4 },
    { x: 2040, y: GP1_SUB2 - 95, phase: 1.7 },
  ],
  interactables: [
    { id: 'gp1-brz', kind: 'brazier', x: 210, y: GP_FLOOR, label: 'Ghost-Flame Lantern (+2 MP)', used: false },
    { id: 'gp1-sky-chest', kind: 'chest', x: 1760, y: 265, label: 'Astral Compass Cache (+Potion & Shards)', used: false },
    { id: 'gp1-altar', kind: 'upgrade_altar', x: 2060, y: GP_FLOOR, label: 'Rift Obelisk (Choose 1 of 3)', used: false },
    { id: 'gp1-sub-chest', kind: 'chest', x: 1480, y: GP1_SUB1, label: 'Haunted Hold Stash (+Potion & Shards)', used: false },
    { id: 'gp1-deep-font', kind: 'fountain', x: 2050, y: GP1_SUB2, label: 'Mirrored Ectoplasm Well (+2 HP / +2 MP)', used: false },
    { id: 'gp1-deep-vault', kind: 'secret_cache', x: 3240, y: GP1_SUB2, label: 'Shattered-Keel Relic Box (+Shards & Relic)', used: false },
    { id: 'gp1-font', kind: 'fountain', x: 3520, y: GP_FLOOR, label: 'Ectoplasm Basin (+2 HP / +2 MP)', used: false },
    { id: 'gp1-door', kind: 'exit_door', x: 4440, y: GP_FLOOR, label: 'Step Through Door → Inverted Clocktower Manor', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'gp1-h1', x: 450, y: GP_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'gp1-h2', x: 1920, y: GP_FLOOR, w: 66, h: 96, kind: 'curtain' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'paradox_pendulum_reaper', x: 860, y: GP_FLOOR, facing: -1, patrolRadius: 150 },
        { type: 'paradox_hourglass_wraith', x: 1160, y: 440, facing: -1, patrolRadius: 180 },
        { type: 'mirror_knight', x: 1380, y: 600, facing: -1, patrolRadius: 130 },
        { type: 'paradox_astrolabe_sentinel', x: 1840, y: 200, facing: -1, patrolRadius: 180 },
        { type: 'paradox_glitch_phantom', x: 2150, y: GP_FLOOR, facing: -1, patrolRadius: 155 },
        { type: 'paradox_hourglass_wraith', x: 1440, y: GP1_SUB1 - 110, facing: -1, patrolRadius: 165 },
        { type: 'paradox_pendulum_reaper', x: 2140, y: GP1_SUB2, facing: -1, patrolRadius: 140 },
        { type: 'clockwork_wisp', x: 2920, y: 520, facing: -1, patrolRadius: 170 },
        { type: 'boss_paradox_quartermaster', x: 3980, y: GP_FLOOR - 140, facing: -1, patrolRadius: 340, customName: 'Phantom Quartermaster · Rift Admiral', customHp: 22, isBigBoss: false },
      ],
      0,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 2: RIFT II · INVERTED ESCHER CLOCKTOWER MANOR
// ────────────────────────────────────────────────────────────────────────────
const GP2_W = 4620;
const GP2_SUB1 = 1295;
const GP2_SUB2 = 1540;
const GP2_STAGE: StageDef = {
  index: 1,
  roomNumber: 2,
  raidId: 'ghost_paradox',
  environment: 'paradox',
  name: 'Room 2/5 · Inverted Escher Manor (Rift II)',
  bossName: 'Spectral Butler Vex',
  worldWidth: GP2_W,
  worldHeight: GP_H,
  floorY: GP_FLOOR,
  bossZoneStartX: 3520,
  exitDoorX: 4500,
  theme: {
    skyTop: '#0c051c',
    skyBottom: '#3b1854',
    moonColor: '#e9d5ff',
    parallaxColor: '#231144',
    archColor: 'rgba(167, 139, 250, 0.44)',
    windowColor: 'rgba(251, 191, 36, 0.36)',
    stoneFill: '#1c0b36',
    stoneTop: '#a78bfa',
    bossFloorTop: '#fbbf24',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: GP_H, style: 'pillar' },
    { id: 'wall-right', x: GP2_W, y: 0, w: 40, h: GP_H, style: 'pillar' },

    // ── STEPPED ESCHER PARADOX STAIRCASE TERRACES (1000 -> 910 -> 820 -> 910 -> 1000) ──
    { id: 'gp2-e1', x: 0, y: GP_FLOOR, w: 580, h: 110, style: 'paradox_escher_stair' },
    { id: 'gp2-gr1', x: 580, y: GP_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp2-e2', x: 710, y: 910, w: 440, h: 200, style: 'paradox_escher_stair' },
    { id: 'gp2-e3', x: 1150, y: 820, w: 500, h: 290, style: 'paradox_clock_deck' },
    { id: 'gp2-gr2', x: 1650, y: 820, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp2-e4', x: 1780, y: 820, w: 460, h: 290, style: 'paradox_escher_stair' },
    { id: 'gp2-e5', x: 2240, y: 910, w: 440, h: 200, style: 'paradox_escher_stair' },
    { id: 'gp2-gr3', x: 2680, y: 910, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp2-rb1', x: 2810, y: GP_FLOOR, w: 360, h: 110, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp2-e6', x: 3170, y: GP_FLOOR, w: 350, h: 110, style: 'paradox_clock_deck' },
    { id: 'gp2-boss', x: 3520, y: GP_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · 3 CLOCKTOWER PENDULUM GALLERIES (y = 235..710) ──
    // West Pendulum Tower
    { id: 'gp2-ts1', x: 360, y: GP_FLOOR - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp2-t1a', x: 460, y: 700, w: 320, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp2-t1b', x: 760, y: 525, w: 340, h: 24, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp2-t1c', x: 520, y: 355, w: 320, h: 24, oneWay: true, style: 'paradox_escher_stair' },
    // Grand Center Belfry Clock-Loft (y = 235)
    { id: 'gp2-ts2', x: 1340, y: 798, w: 112, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp2-t2a', x: 1240, y: 545, w: 380, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp2-pg1', x: 1680, y: 445, w: 240, h: 20, oneWay: true, crumbling: true, style: 'paradox_phase_glass' },
    { id: 'gp2-t2b', x: 1450, y: 235, w: 440, h: 26, oneWay: true, style: 'paradox_clock_deck' },
    // East Chandelier Gallery
    { id: 'gp2-t3a', x: 2180, y: 610, w: 350, h: 24, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp2-wc1', x: 2360, y: 588, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'paradox_warp_cannon' },
    { id: 'gp2-t3b', x: 2600, y: 430, w: 360, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp2-t3c', x: 2260, y: 270, w: 310, h: 22, oneWay: true, style: 'paradox_glass_bridge' },

    // Boss Clockwork Gallery
    { id: 'gp2-bp1', x: 3640, y: 710, w: 240, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp2-bp2', x: 4180, y: 710, w: 240, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp2-bhi', x: 3840, y: 425, w: 360, h: 26, oneWay: true, style: 'paradox_clock_deck' },
    { id: 'gp2-bts', x: 3980, y: GP_FLOOR - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── LOWER LAYER 1 · INVERTED MANOR CELLAR (y = GP2_SUB1 = 1295) ──
    { id: 'gp2-sub-wL', x: 420, y: GP_FLOOR + 100, w: 46, h: 700, style: 'pillar' },
    { id: 'gp2-sub-wR', x: 3440, y: GP_FLOOR + 100, w: 46, h: 700, style: 'pillar' },
    { id: 'gp2-s1', x: 466, y: GP2_SUB1, w: 560, h: 24, oneWay: true, style: 'paradox_escher_stair' },
    { id: 'gp2-s2', x: 1160, y: GP2_SUB1, w: 620, h: 24, oneWay: true, style: 'paradox_escher_stair' },
    { id: 'gp2-s3', x: 1940, y: GP2_SUB1, w: 600, h: 24, oneWay: true, style: 'paradox_escher_stair' },
    { id: 'gp2-s4', x: 2660, y: GP2_SUB1, w: 780, h: 24, oneWay: true, style: 'paradox_escher_stair' },
    { id: 'gp2-sts1', x: 590, y: GP2_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp2-sts2', x: 1660, y: GP2_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp2-sts3', x: 2690, y: GP2_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── LOWER LAYER 2 · DEEP PENDULUM-MIRROR CRYPT (y = GP2_SUB2 = 1540) ──
    { id: 'gp2-deep1', x: 466, y: GP2_SUB2, w: 680, h: 280, style: 'paradox_clock_deck' },
    { id: 'gp2-drb1', x: 1146, y: GP2_SUB2, w: 560, h: 280, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp2-deep2', x: 1706, y: GP2_SUB2, w: 740, h: 280, style: 'paradox_mirror_slab' },
    { id: 'gp2-drb2', x: 2446, y: GP2_SUB2, w: 440, h: 280, conveyorDir: -1, style: 'paradox_rewind_belt' },
    { id: 'gp2-deep3', x: 2886, y: GP2_SUB2, w: 554, h: 280, style: 'paradox_clock_deck' },
    { id: 'gp2-dts1', x: 960, y: GP2_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp2-dts2', x: 1780, y: GP2_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp2-dts3', x: 3000, y: GP2_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
  ],
  customSecretWalls: [
    { id: 'gp2-sec-deep', x: 3180, y: GP2_SUB2 - 195, w: 40, h: 195, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 200, y: GP_FLOOR - 105, phase: 0.4 },
    { x: 1410, y: 720, phase: 1.8 },
    { x: 1660, y: 140, phase: 2.3 },
    { x: 3640, y: GP_FLOOR - 115, phase: 1.0 },
    { x: 4340, y: GP_FLOOR - 115, phase: 2.6 },
    { x: 1960, y: GP2_SUB2 - 95, phase: 0.8 },
  ],
  interactables: [
    { id: 'gp2-brz', kind: 'brazier', x: 200, y: GP_FLOOR, label: 'Floating Candelabra (+2 MP)', used: false },
    { id: 'gp2-sky-chest', kind: 'chest', x: 1660, y: 235, label: 'Belfry Clock-Loft Trunk (+Potion & Shards)', used: false },
    { id: 'gp2-altar', kind: 'upgrade_altar', x: 2020, y: 820, label: 'Mirrored Hearth (Choose 1 of 3)', used: false },
    { id: 'gp2-sub-chest', kind: 'chest', x: 2140, y: GP2_SUB1, label: 'Secret Cellar Rift-Box (+Potion & Shards)', used: false },
    { id: 'gp2-deep-vault', kind: 'secret_cache', x: 3320, y: GP2_SUB2, label: 'Inverted Pendulum Relic Chest (+Shards & Relic)', used: false },
    { id: 'gp2-font', kind: 'fountain', x: 3580, y: GP_FLOOR, label: 'Silver Goblet Font (+2 HP / +2 MP)', used: false },
    { id: 'gp2-door', kind: 'exit_door', x: 4500, y: GP_FLOOR, label: 'Step Through Door → Glitched Neon Datascape', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'gp2-h1', x: 1260, y: 820, w: 66, h: 96, kind: 'alcove' },
    { id: 'gp2-h2', x: 2340, y: 910, w: 66, h: 96, kind: 'curtain' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'paradox_hourglass_wraith', x: 860, y: 420, facing: -1, patrolRadius: 180 },
        { type: 'paradox_astrolabe_sentinel', x: 1680, y: 170, facing: -1, patrolRadius: 185 },
        { type: 'paradox_pendulum_reaper', x: 1420, y: 820, facing: -1, patrolRadius: 140 },
        { type: 'paradox_glitch_phantom', x: 2420, y: 910, facing: -1, patrolRadius: 150 },
        { type: 'rift_flicker', x: 2740, y: 360, facing: -1, patrolRadius: 175 },
        { type: 'paradox_pendulum_reaper', x: 1460, y: GP2_SUB1, facing: -1, patrolRadius: 165 },
        { type: 'mirror_knight', x: 1980, y: GP2_SUB2, facing: -1, patrolRadius: 140 },
        { type: 'clockwork_wisp', x: 2340, y: 520, facing: -1, patrolRadius: 155 },
        { type: 'boss_paradox_butler', x: 4040, y: GP_FLOOR, facing: -1, patrolRadius: 340, customName: 'Spectral Butler Vex · Escher Majordomo', customHp: 25, isBigBoss: false },
      ],
      0,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 3: RIFT III · GLITCHED CHRONOS-NEON DATASCAPE
// ────────────────────────────────────────────────────────────────────────────
const GP3_W = 4640;
const GP3_SUB1 = 1245;
const GP3_SUB2 = 1500;
const GP3_STAGE: StageDef = {
  index: 2,
  roomNumber: 3,
  raidId: 'ghost_paradox',
  environment: 'paradox',
  name: 'Room 3/5 · Glitched Neon Datascape (Rift III)',
  bossName: 'Corrupted Holo-Specter',
  worldWidth: GP3_W,
  worldHeight: GP_H,
  floorY: GP_FLOOR,
  bossZoneStartX: 3540,
  exitDoorX: 4520,
  theme: {
    skyTop: '#050214',
    skyBottom: '#3b0764',
    moonColor: '#22d3ee',
    parallaxColor: '#1b0b38',
    archColor: 'rgba(34, 211, 238, 0.44)',
    windowColor: 'rgba(232, 121, 249, 0.36)',
    stoneFill: '#12082e',
    stoneTop: '#22d3ee',
    bossFloorTop: '#e879f9',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: GP_H, style: 'pillar' },
    { id: 'wall-right', x: GP3_W, y: 0, w: 40, h: GP_H, style: 'pillar' },

    // ── LEFT HALF (x = 0..1950): HOVERING GLITCH-BLOCKS OVER OPEN DIGITAL VOID! ──
    { id: 'gp3-g1', x: 0, y: 895, w: 500, h: 120, style: 'paradox_glitch_tile' },
    { id: 'gp3-gr1', x: 500, y: 895, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp3-wc1', x: 350, y: 873, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'paradox_warp_cannon' },
    { id: 'gp3-g2', x: 690, y: 810, w: 280, h: 28, oneWay: true, style: 'paradox_glitch_tile' },
    { id: 'gp3-pg1', x: 1030, y: 860, w: 240, h: 20, oneWay: true, crumbling: true, style: 'paradox_phase_glass' },
    { id: 'gp3-g3', x: 1340, y: 785, w: 300, h: 28, oneWay: true, style: 'paradox_glitch_tile' },
    { id: 'gp3-ts-gap', x: 1710, y: 870, w: 125, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── RIGHT HALF (x = 1950..3540): TEMPORAL REWIND EXPRESSWAY ──
    { id: 'gp3-d1', x: 1950, y: GP_FLOOR, w: 480, h: 110, style: 'paradox_glitch_tile' },
    { id: 'gp3-gr2', x: 2430, y: GP_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp3-rb1', x: 2560, y: GP_FLOOR, w: 380, h: 110, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp3-gr3', x: 2940, y: GP_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp3-d2', x: 3070, y: GP_FLOOR, w: 470, h: 110, style: 'paradox_clock_deck' },
    { id: 'gp3-boss', x: 3540, y: GP_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · FLOATING HOLOGRAPHIC SKY-CONDUITS (y = 250..660) ──
    { id: 'gp3-ts1', x: 640, y: 560, w: 120, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp3-gb1', x: 860, y: 405, w: 340, h: 24, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp3-wc-hi', x: 1060, y: 383, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'paradox_warp_cannon' },
    { id: 'gp3-hi1', x: 1500, y: 260, w: 380, h: 26, oneWay: true, style: 'paradox_glitch_tile' },
    { id: 'gp3-gc1', x: 2020, y: 655, w: 340, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp3-ts2', x: 2230, y: GP_FLOOR - 22, w: 115, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp3-gb2', x: 2150, y: 345, w: 380, h: 24, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp3-pg-hi', x: 2590, y: 445, w: 260, h: 20, oneWay: true, crumbling: true, style: 'paradox_phase_glass' },
    { id: 'gp3-gc2', x: 2900, y: 555, w: 350, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },

    // Boss Arena Hologram Perches
    { id: 'gp3-bg1', x: 3740, y: 695, w: 360, h: 24, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp3-bts', x: 3870, y: 495, w: 130, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── LOWER LAYER 1 · CORRUPTED CACHE CONDUIT (y = GP3_SUB1 = 1245) ──
    { id: 'gp3-sub-wL', x: 420, y: 1005, w: 46, h: 740, style: 'pillar' },
    { id: 'gp3-sub-wR', x: 3420, y: GP_FLOOR + 100, w: 46, h: 740, style: 'pillar' },
    { id: 'gp3-s1', x: 466, y: GP3_SUB1, w: 620, h: 24, oneWay: true, style: 'paradox_glitch_tile' },
    { id: 'gp3-sts1', x: 515, y: GP3_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp3-s2', x: 1240, y: GP3_SUB1, w: 580, h: 24, oneWay: true, style: 'paradox_mirror_slab' },
    { id: 'gp3-s3', x: 1980, y: GP3_SUB1, w: 600, h: 24, oneWay: true, style: 'paradox_glitch_tile' },
    { id: 'gp3-sts2', x: 2440, y: GP3_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp3-s4', x: 2740, y: GP3_SUB1, w: 680, h: 24, oneWay: true, style: 'paradox_glitch_tile' },
    { id: 'gp3-sts3', x: 2950, y: GP3_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── LOWER LAYER 2 · DEEP WIREFRAME DATA-VAULT (y = GP3_SUB2 = 1500) ──
    { id: 'gp3-deep1', x: 466, y: GP3_SUB2, w: 720, h: 280, style: 'paradox_mirror_slab' },
    { id: 'gp3-drb', x: 1186, y: GP3_SUB2, w: 540, h: 280, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp3-deep2', x: 1726, y: GP3_SUB2, w: 1080, h: 280, style: 'paradox_glitch_tile' },
    { id: 'gp3-dts1', x: 840, y: GP3_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp3-dts2', x: 1860, y: GP3_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp3-dts3', x: 2380, y: GP3_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
  ],
  customSecretWalls: [
    { id: 'gp3-sec-deep', x: 2580, y: GP3_SUB2 - 195, w: 40, h: 195, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 200, y: 785, phase: 0.6 },
    { x: 1690, y: 170, phase: 2.1 },
    { x: 2150, y: GP_FLOOR - 105, phase: 1.6 },
    { x: 3700, y: GP_FLOOR - 115, phase: 0.8 },
    { x: 4380, y: GP_FLOOR - 115, phase: 2.3 },
    { x: 1950, y: GP3_SUB2 - 95, phase: 1.4 },
  ],
  interactables: [
    { id: 'gp3-brz', kind: 'brazier', x: 200, y: 895, label: 'Glitched Relay (+2 MP)', used: false },
    { id: 'gp3-sky-chest', kind: 'chest', x: 1690, y: 260, label: 'Anomalous Sky-Vault (+Potion & Shards)', used: false },
    { id: 'gp3-altar', kind: 'upgrade_altar', x: 2150, y: GP_FLOOR, label: 'Chrono Terminal (Choose 1 of 3)', used: false },
    { id: 'gp3-sub-chest', kind: 'chest', x: 1520, y: GP3_SUB1, label: 'Static Conduit Stash (+Potion & Shards)', used: false },
    { id: 'gp3-deep-vault', kind: 'secret_cache', x: 2710, y: GP3_SUB2, label: 'Wireframe Glitch Relic Core (+Shards & Relic)', used: false },
    { id: 'gp3-font', kind: 'fountain', x: 3600, y: GP_FLOOR, label: 'Phase-Mend Pod (+2 HP / +2 MP)', used: false },
    { id: 'gp3-door', kind: 'exit_door', x: 4520, y: GP_FLOOR, label: 'Step Through Door → Timeless Drowned Observatory', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'gp3-h1', x: 2050, y: GP_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'gp3-h2', x: 2120, y: GP3_SUB1, w: 66, h: 96, kind: 'curtain' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'paradox_astrolabe_sentinel', x: 960, y: 500, facing: -1, patrolRadius: 185 },
        { type: 'paradox_hourglass_wraith', x: 1740, y: 195, facing: -1, patrolRadius: 185 },
        { type: 'paradox_glitch_phantom', x: 1460, y: 785, facing: -1, patrolRadius: 130 },
        { type: 'paradox_pendulum_reaper', x: 2240, y: GP_FLOOR, facing: -1, patrolRadius: 130 },
        { type: 'rift_flicker', x: 2940, y: 455, facing: -1, patrolRadius: 175 },
        { type: 'paradox_glitch_phantom', x: 1440, y: GP3_SUB1, facing: -1, patrolRadius: 160 },
        { type: 'paradox_pendulum_reaper', x: 1980, y: GP3_SUB2, facing: -1, patrolRadius: 135 },
        { type: 'boss_paradox_holo', x: 4080, y: GP_FLOOR - 140, facing: -1, patrolRadius: 340, customName: 'Corrupted Holo-Specter · Glitch Entity', customHp: 28, isBigBoss: false },
      ],
      1,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 4: RIFT IV · TIMELESS DROWNED OBSERVATORY
// ────────────────────────────────────────────────────────────────────────────
const GP4_W = 4660;
const GP4_SUB1 = 1295;
const GP4_SUB2 = 1535;
const GP4_STAGE: StageDef = {
  index: 3,
  roomNumber: 4,
  raidId: 'ghost_paradox',
  environment: 'paradox',
  name: 'Room 4/5 · Timeless Drowned Observatory (Rift IV)',
  bossName: 'Sunken Rift-Warden',
  worldWidth: GP4_W,
  worldHeight: GP_H,
  floorY: GP_FLOOR,
  bossZoneStartX: 3560,
  exitDoorX: 4540,
  theme: {
    skyTop: '#020b1c',
    skyBottom: '#134e5e',
    moonColor: '#67e8f9',
    parallaxColor: '#0b2247',
    archColor: 'rgba(45, 212, 191, 0.44)',
    windowColor: 'rgba(129, 140, 248, 0.36)',
    stoneFill: '#0b1e36',
    stoneTop: '#2dd4bf',
    bossFloorTop: '#818cf8',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: GP_H, style: 'pillar' },
    { id: 'wall-right', x: GP4_W, y: 0, w: 40, h: GP_H, style: 'pillar' },

    // ── FROZEN-IN-TIME SUNKEN ASTROLABE BASIN (Stepped Temple Dais to y = 805!) ──
    { id: 'gp4-c1', x: 0, y: GP_FLOOR, w: 540, h: 110, style: 'paradox_frozen_coral' },
    { id: 'gp4-gr1', x: 540, y: GP_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp4-rb1', x: 670, y: 945, w: 360, h: 165, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp4-c2', x: 1030, y: 890, w: 420, h: 220, style: 'paradox_frozen_coral' },
    { id: 'gp4-gr2', x: 1450, y: 890, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp4-c3', x: 1580, y: 805, w: 560, h: 305, style: 'paradox_mirror_slab' },
    { id: 'gp4-gr3', x: 2140, y: 890, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp4-c4', x: 2270, y: 890, w: 410, h: 220, style: 'paradox_frozen_coral' },
    { id: 'gp4-rb2', x: 2680, y: 950, w: 380, h: 160, conveyorDir: -1, style: 'paradox_rewind_belt' },
    { id: 'gp4-gr4', x: 3060, y: GP_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp4-c5', x: 3190, y: GP_FLOOR, w: 370, h: 110, style: 'paradox_frozen_coral' },
    { id: 'gp4-boss', x: 3560, y: GP_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · ORBITING BRASS ASTROLABE RINGS & ZENITH DOME (y = 250..690) ──
    { id: 'gp4-wc1', x: 320, y: GP_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'paradox_warp_cannon' },
    { id: 'gp4-gb1', x: 480, y: 690, w: 300, h: 22, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp4-gc1', x: 850, y: 540, w: 330, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp4-ts1', x: 1800, y: 783, w: 120, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp4-gc-mid', x: 1580, y: 495, w: 560, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp4-gc2', x: 2240, y: 540, w: 340, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp4-pg2', x: 2660, y: 660, w: 300, h: 20, oneWay: true, crumbling: true, style: 'paradox_phase_glass' },
    // Frozen Zenith Observatory Dome (y = 250)
    { id: 'gp4-ts-hi', x: 1240, y: 365, w: 120, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp4-dome', x: 1460, y: 250, w: 420, h: 26, oneWay: true, style: 'paradox_clock_deck' },
    { id: 'gp4-gb-hi', x: 1940, y: 250, w: 340, h: 22, oneWay: true, style: 'paradox_glass_bridge' },

    // Boss Arena Multi-Tier Astrolabe Perches
    { id: 'gp4-bp1', x: 3680, y: 710, w: 240, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp4-bp2', x: 4220, y: 710, w: 240, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp4-bhi', x: 3900, y: 500, w: 330, h: 26, oneWay: true, style: 'paradox_clock_deck' },
    { id: 'gp4-bts', x: 4000, y: GP_FLOOR - 22, w: 115, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── LOWER LAYER 1 · SUBMERGED MIRROR-CATACOMBS (y = GP4_SUB1 = 1295) ──
    { id: 'gp4-sub-wL', x: 420, y: GP_FLOOR + 100, w: 46, h: 700, style: 'pillar' },
    { id: 'gp4-sub-wR', x: 3460, y: GP_FLOOR + 100, w: 46, h: 700, style: 'pillar' },
    { id: 'gp4-s1', x: 466, y: GP4_SUB1, w: 540, h: 24, oneWay: true, style: 'paradox_frozen_coral' },
    { id: 'gp4-s2', x: 1160, y: GP4_SUB1, w: 580, h: 24, oneWay: true, style: 'paradox_frozen_coral' },
    { id: 'gp4-s3', x: 1900, y: GP4_SUB1, w: 580, h: 24, oneWay: true, style: 'paradox_frozen_coral' },
    { id: 'gp4-s4', x: 2640, y: GP4_SUB1, w: 660, h: 24, oneWay: true, style: 'paradox_frozen_coral' },
    { id: 'gp4-sts1', x: 550, y: GP4_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp4-sts2', x: 1460, y: GP4_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp4-sts3', x: 2150, y: GP4_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp4-sts4', x: 3070, y: GP4_SUB1 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── LOWER LAYER 2 · ABYSSAL STASIS RELIQUARY (y = GP4_SUB2 = 1535) ──
    { id: 'gp4-deep1', x: 466, y: GP4_SUB2, w: 680, h: 280, style: 'paradox_frozen_coral' },
    { id: 'gp4-drb1', x: 1146, y: GP4_SUB2, w: 560, h: 280, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp4-deep2', x: 1706, y: GP4_SUB2, w: 720, h: 280, style: 'paradox_mirror_slab' },
    { id: 'gp4-drb2', x: 2426, y: GP4_SUB2, w: 460, h: 280, conveyorDir: -1, style: 'paradox_rewind_belt' },
    { id: 'gp4-deep3', x: 2886, y: GP4_SUB2, w: 574, h: 280, style: 'paradox_clock_deck' },
    { id: 'gp4-dts1', x: 960, y: GP4_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp4-dts2', x: 1780, y: GP4_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp4-dts3', x: 3000, y: GP4_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
  ],
  customSecretWalls: [
    { id: 'gp4-sec-deep', x: 3220, y: GP4_SUB2 - 195, w: 40, h: 195, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 220, y: GP_FLOOR - 105, phase: 0.4 },
    { x: 1860, y: 700, phase: 1.5 },
    { x: 1680, y: 160, phase: 1.2 },
    { x: 3720, y: GP_FLOOR - 115, phase: 0.7 },
    { x: 4380, y: GP_FLOOR - 115, phase: 2.2 },
    { x: 2040, y: GP4_SUB2 - 95, phase: 2.8 },
  ],
  interactables: [
    { id: 'gp4-brz', kind: 'brazier', x: 210, y: GP_FLOOR, label: 'Stasis Tide-Lantern (+2 MP)', used: false },
    { id: 'gp4-sky-chest', kind: 'chest', x: 1680, y: 250, label: 'Zenith Observatory Reliquary (+Potion & Shards)', used: false },
    { id: 'gp4-altar', kind: 'upgrade_altar', x: 1920, y: 805, label: 'Paradox Pearl Shrine (Choose 1 of 3)', used: false },
    { id: 'gp4-sub-font', kind: 'fountain', x: 2060, y: GP4_SUB2, label: 'Submerged Astral Well (+2 HP / +2 MP)', used: false },
    { id: 'gp4-deep-vault', kind: 'secret_cache', x: 3345, y: GP4_SUB2, label: 'Abyssal Stasis Relic Vault (+Shards & Relic)', used: false },
    { id: 'gp4-font', kind: 'fountain', x: 3620, y: GP_FLOOR, label: 'Astral Tide-Pool (+2 HP / +2 MP)', used: false },
    { id: 'gp4-door', kind: 'exit_door', x: 4540, y: GP_FLOOR, label: 'Enter The Shattered Paradox Sanctum', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'gp4-h1', x: 420, y: GP_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'gp4-h2', x: 1680, y: 805, w: 66, h: 96, kind: 'curtain' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'paradox_astrolabe_sentinel', x: 1180, y: 540, facing: -1, patrolRadius: 160 },
        { type: 'paradox_hourglass_wraith', x: 1320, y: 420, facing: -1, patrolRadius: 180 },
        { type: 'clockwork_wisp', x: 1960, y: 185, facing: -1, patrolRadius: 175 },
        { type: 'paradox_pendulum_reaper', x: 1860, y: 805, facing: -1, patrolRadius: 165 },
        { type: 'paradox_astrolabe_sentinel', x: 2450, y: 520, facing: -1, patrolRadius: 155 },
        { type: 'paradox_glitch_phantom', x: 1460, y: GP4_SUB1, facing: -1, patrolRadius: 165 },
        { type: 'paradox_hourglass_wraith', x: 2020, y: GP4_SUB2 - 110, facing: -1, patrolRadius: 155 },
        { type: 'boss_paradox_warden', x: 4100, y: GP_FLOOR, facing: -1, patrolRadius: 340, customName: 'Sunken Rift-Warden · Stasis Titan', customHp: 31, isBigBoss: false },
      ],
      1,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 5: RIFT V · SHATTERED PARADOX SANCTUM (3-TIER FRACTURED BOSS CATHEDRAL)
// ────────────────────────────────────────────────────────────────────────────
const GP5_W = 2280;
const GP5_H = 1840;
const GP5_STAGE: StageDef = {
  index: 4,
  roomNumber: 5,
  raidId: 'ghost_paradox',
  environment: 'paradox',
  isBigBossRoom: true,
  name: 'Final Boss · Shattered Paradox Sanctum',
  bossName: 'The Paradox Phantom · Fractured Echo',
  worldWidth: GP5_W,
  worldHeight: GP5_H,
  floorY: GP_FLOOR,
  bossZoneStartX: 180,
  exitDoorX: 2150,
  theme: PARADOX_RIFT_THEME,
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: GP5_H, style: 'pillar' },
    { id: 'wall-right', x: GP5_W, y: 0, w: 40, h: GP5_H, style: 'pillar' },

    // ── MAIN GRAND CLOCKFACE BOSS DECK (twin mirror-rift grates + wing warp catapults!) ──
    { id: 'gp5-f1', x: 0, y: GP_FLOOR, w: 560, h: 120, style: 'boss_floor' },
    { id: 'gp5-gr1', x: 560, y: GP_FLOOR, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp5-f2', x: 700, y: GP_FLOOR, w: 880, h: 120, style: 'boss_floor' },
    { id: 'gp5-gr2', x: 1580, y: GP_FLOOR, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'gp5-f3', x: 1720, y: GP_FLOOR, w: 560, h: 120, style: 'boss_floor' },
    { id: 'gp5-wcL', x: 180, y: GP_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'paradox_warp_cannon' },
    { id: 'gp5-wcR', x: 1988, y: GP_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: -1, style: 'paradox_warp_cannon' },

    // ── UPPER LAYER 1 & 2 · ORBITING CLOCK-HALO & SANCTUM APEX (y = 355..735) ──
    { id: 'gp5-p1', x: 310, y: 735, w: 280, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp5-p2', x: 960, y: 635, w: 360, h: 24, oneWay: true, style: 'paradox_glass_bridge' },
    { id: 'gp5-p3', x: 1690, y: 735, w: 280, h: 24, oneWay: true, style: 'paradox_gear_catwalk' },
    { id: 'gp5-tsL', x: 660, y: 500, w: 130, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp5-tsR', x: 1490, y: 500, w: 130, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp5-hi', x: 900, y: 355, w: 480, h: 26, oneWay: true, style: 'paradox_clock_deck' },
    { id: 'gp5-tsM', x: 1080, y: GP_FLOOR - 22, w: 120, h: 22, oneWay: true, style: 'paradox_time_spring' },

    // ── LOWER VOID-PENDULUM RIFT-VAULT UNDERDECK (y = 1340) ──
    { id: 'gp5-sub-wL', x: 380, y: GP_FLOOR + 115, w: 46, h: 480, style: 'pillar' },
    { id: 'gp5-sub-wR', x: 1854, y: GP_FLOOR + 115, w: 46, h: 480, style: 'pillar' },
    { id: 'gp5-sub1', x: 426, y: 1340, w: 475, h: 240, style: 'paradox_clock_deck' },
    { id: 'gp5-sub-rb', x: 901, y: 1340, w: 478, h: 240, conveyorDir: 1, style: 'paradox_rewind_belt' },
    { id: 'gp5-sub2', x: 1379, y: 1340, w: 475, h: 240, style: 'paradox_mirror_slab' },
    { id: 'gp5-sts1', x: 575, y: 1318, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
    { id: 'gp5-sts2', x: 1595, y: 1318, w: 110, h: 22, oneWay: true, style: 'paradox_time_spring' },
  ],
  torches: [
    { x: 240, y: GP_FLOOR - 115, phase: 0.3 },
    { x: 780, y: GP_FLOOR - 115, phase: 1.7 },
    { x: 1500, y: GP_FLOOR - 115, phase: 2.9 },
    { x: 2040, y: GP_FLOOR - 115, phase: 1.2 },
    { x: 1140, y: 1245, phase: 0.8 },
  ],
  interactables: [
    { id: 'gp5-door', kind: 'exit_door', x: 2150, y: GP_FLOOR, label: 'Claim Paradox Hourglass & Return to Camp', used: false, locked: true },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [{ type: 'boss_paradox_phantom', x: 1520, y: GP_FLOOR - 140, facing: -1, patrolRadius: 560, customName: 'The Paradox Phantom · Fractured Echo', customHp: 44, isBigBoss: true }],
      0,
      m,
      f
    ),
};

export const GHOST_PARADOX_RAID_ROOMS: StageDef[] = [
  GP1_STAGE,
  GP2_STAGE,
  GP3_STAGE,
  GP4_STAGE,
  GP5_STAGE,
];

// ============================================================================
// 13. VELVET BLOOD CHATEAU — GRAND 4-STRATUM SYMPHONY OF THE NIGHT LABYRINTH
// Massive 5400px-wide x 1480px-tall interconnected Gothic Chateau wings:
//   - Stratum 4 (Top of Screen, y=195..275): Sky-Attic Belfries & Chandelier Catwalks
//   - Stratum 3 (Upper Mezzanines, y=450..690): Velvet Balconies, Bookcase Lofts & Bridges
//   - Stratum 2 (Main Hall, y=740..920): Checkered Rose-Marble Floors, Stairs & Dais Walls
//   - Stratum 1 (Two-Tier Underworld, y=1085 & y=1275): Wine Cellars & Deep Blood-Crypts
// Plus blocking breakable Secret Masonry Walls sealing hidden attic & crypt vaults!
// ============================================================================

const VC_FLOOR = 920;
const VC_HEIGHT = 1480;
const VC_CELLAR_Y = 1085;
const VC_CRYPT_Y = 1275;

function makeVelvetChateauRoom(cfg: {
  index: number;
  roomNumber: number;
  name: string;
  bossName: string;
  nextLabel: string;
  theme: StageTheme;
  brazierLabel: string;
  chestLabel: string;
  chestX: number;
  chestY: number;
  atticChestLabel: string;
  atticChestX: number;
  atticChestY: number;
  cellarChestLabel: string;
  cellarChestX: number;
  cellarChestY: number;
  cryptBrazierX: number;
  cryptBrazierY: number;
  altarLabel: string;
  altarX: number;
  altarY: number;
  fountainLabel: string;
  platforms: Platform[];
  extraTorches?: Array<{ x: number; y: number; phase: number }>;
  extraHiding?: Array<{ id: string; x: number; y: number; w: number; h: number; kind: 'alcove' | 'curtain' }>;
  secretWalls: NonNullable<StageDef['customSecretWalls']>;
  spawns: EnemySpawn[];
}): StageDef {
  const W = 5400;
  return {
    index: cfg.index,
    roomNumber: cfg.roomNumber,
    raidId: 'noble_mansion',
    environment: 'mansion',
    name: cfg.name,
    bossName: cfg.bossName,
    worldWidth: W,
    worldHeight: VC_HEIGHT,
    floorY: VC_FLOOR,
    bossZoneStartX: 4320,
    exitDoorX: 5280,
    theme: cfg.theme,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: VC_HEIGHT, style: 'velvet_gothic_wall' },
      { id: 'wall-right', x: W, y: 0, w: 40, h: VC_HEIGHT, style: 'velvet_gothic_wall' },
      ...cfg.platforms,
    ],
    torches: [
      { x: 180, y: VC_FLOOR - 108, phase: 0.3 },
      { x: 960, y: VC_FLOOR - 108, phase: 1.2 },
      { x: 1940, y: VC_FLOOR - 108, phase: 2.1 },
      { x: 2920, y: VC_FLOOR - 108, phase: 3.0 },
      { x: 3820, y: VC_FLOOR - 108, phase: 3.9 },
      { x: 4620, y: VC_FLOOR - 118, phase: 0.8 },
      { x: 5080, y: VC_FLOOR - 118, phase: 2.4 },
      ...(cfg.extraTorches ?? []),
    ],
    interactables: [
      { id: `nm${cfg.roomNumber}-brz`, kind: 'brazier', x: 210, y: VC_FLOOR, label: cfg.brazierLabel, used: false },
      {
        id: `nm${cfg.roomNumber}-chest`,
        kind: 'chest',
        x: cfg.chestX,
        y: cfg.chestY,
        label: cfg.chestLabel,
        used: false,
      },
      {
        id: `nm${cfg.roomNumber}-attic-chest`,
        kind: 'chest',
        x: cfg.atticChestX,
        y: cfg.atticChestY,
        label: cfg.atticChestLabel,
        used: false,
      },
      {
        id: `nm${cfg.roomNumber}-cellar-chest`,
        kind: 'chest',
        x: cfg.cellarChestX,
        y: cfg.cellarChestY,
        label: cfg.cellarChestLabel,
        used: false,
      },
      {
        id: `nm${cfg.roomNumber}-crypt-brz`,
        kind: 'brazier',
        x: cfg.cryptBrazierX,
        y: cfg.cryptBrazierY,
        label: 'Sunken Blood-Crypt Brazier (+2 MP)',
        used: false,
      },
      { id: `nm${cfg.roomNumber}-altar`, kind: 'upgrade_altar', x: cfg.altarX, y: cfg.altarY, label: cfg.altarLabel, used: false },
      { id: `nm${cfg.roomNumber}-font`, kind: 'fountain', x: 4410, y: VC_FLOOR, label: cfg.fountainLabel, used: false },
      { id: `nm${cfg.roomNumber}-door`, kind: 'exit_door', x: 5280, y: VC_FLOOR, label: cfg.nextLabel, used: false, locked: true },
    ],
    hidingSpots: [
      { id: `nm${cfg.roomNumber}-h1`, x: 460, y: VC_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: `nm${cfg.roomNumber}-h2`, x: 2480, y: VC_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: `nm${cfg.roomNumber}-h3`, x: 3560, y: VC_FLOOR, w: 66, h: 96, kind: 'curtain' },
      ...(cfg.extraHiding ?? []),
    ],
    customSecretWalls: cfg.secretWalls,
    createEnemies: (m = 1, f = 0) => buildEnemies(cfg.spawns, Math.floor(cfg.index / 2), m, f),
  };
}

export const NOBLE_MANSION_RAID_ROOMS: StageDef[] = [
  // ==========================================================================
  // ROOM 1/4 · GRAND MARBLE VESTIBULE
  // 4-Stratum Vestibule: Entry Secret Wall, Twin Grand Staircases, Top-of-Screen
  // Attic Belfry Secret Vault (y=225), 3-Grate Wine Cellar (y=1085) & Sealed Deep
  // Blood-Crypt Sub-Vault (y=1275)!
  // ==========================================================================
  makeVelvetChateauRoom({
    index: 0,
    roomNumber: 1,
    name: 'Room 1/4 · Grand Marble Vestibule',
    bossName: 'Captain of the House Guard',
    nextLabel: 'Enter the Chandelier Banquet Gallery',
    theme: MANSION_THEME_A,
    brazierLabel: 'Gilded Candelabra (+2 MP)',
    chestLabel: 'Aristocrat Jewelry Coffer (+Potion & Shards)',
    chestX: 1460,
    chestY: 505,
    atticChestLabel: 'Secret Belfry Crown Coffer (+Potion & Shards)',
    atticChestX: 2440,
    atticChestY: 225,
    cellarChestLabel: 'Vintage 1699 Wine-Cellar Chest (+Potion & Shards)',
    cellarChestX: 2980,
    cellarChestY: VC_CELLAR_Y,
    cryptBrazierX: 2560,
    cryptBrazierY: VC_CRYPT_Y,
    altarLabel: 'Marble Bust Shrine (Choose 1 of 3)',
    altarX: 3060,
    altarY: VC_FLOOR,
    fountainLabel: 'Rose-Wine Fountain (+2 HP / +2 MP)',
    platforms: [
      // --- STRATUM 2: MAIN MARBLE HALL FLOORS (with 3 gilded wine-cellar grates!) ---
      { id: 'nm1-f1', x: 0, y: VC_FLOOR, w: 1220, h: 560, style: 'stone' },
      // West Cellar Drop Grate #1 (x=1220..1336)
      { id: 'nm1-gr1', x: 1220, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm1-f2', x: 1336, y: VC_FLOOR, w: 844, h: 28, style: 'stone' },
      // Central Atrium Cellar Drop Grate #2 (x=2180..2296)
      { id: 'nm1-gr2', x: 2180, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm1-f3', x: 2296, y: VC_FLOOR, w: 1184, h: 28, style: 'stone' },
      // East Wine-Cellar Exit Grate #3 (x=3480..3596)
      { id: 'nm1-gr3', x: 3480, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm1-f4', x: 3596, y: VC_FLOOR, w: 664, h: 560, style: 'stone' },

      // --- STRATUM 1A: UPPER WINE CELLAR (y=1085, spanning x=1160..3660!) ---
      { id: 'nm1-cel-wallL', x: 1140, y: VC_FLOOR + 28, w: 80, h: 530, style: 'underground' },
      { id: 'nm1-cel-fL', x: 1220, y: VC_CELLAR_Y, w: 680, h: 395, style: 'underground' },
      // Sub-Grate #1 dropping into Deep Blood-Crypt (x=1900..2016)
      { id: 'nm1-subgr1', x: 1900, y: VC_CELLAR_Y, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm1-cel-fM', x: 2016, y: VC_CELLAR_Y, w: 724, h: 28, style: 'underground' },
      // Sub-Grate #2 ascending from Deep Blood-Crypt (x=2740..2856)
      { id: 'nm1-subgr2', x: 2740, y: VC_CELLAR_Y, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm1-cel-fR', x: 2856, y: VC_CELLAR_Y, w: 740, h: 395, style: 'underground' },
      // Climb-out rungs beneath every main cellar grate
      { id: 'nm1-rung1', x: 1232, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm1-rung2', x: 2192, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm1-rung3', x: 3492, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      // Cellar interior wine-cask mezzanine shelf
      { id: 'nm1-cel-shelf', x: 3140, y: 1005, w: 220, h: 16, oneWay: true, style: 'timber' },

      // --- STRATUM 1B: DEEP BLOOD-CRYPT SUB-VAULT (y=1275, x=1860..2900!) ---
      { id: 'nm1-crypt-floor', x: 1860, y: VC_CRYPT_Y, w: 1040, h: 205, style: 'underground' },
      { id: 'nm1-crypt-rung1', x: 1912, y: 1185, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm1-crypt-rung2', x: 2752, y: 1185, w: 92, h: 16, oneWay: true, style: 'bridge' },
      // Crimson Spring Basin inside Deep Crypt aligns directly under sub-grate #1 to rocket you upward!
      { id: 'nm1-crypt-basin', x: 1919, y: VC_CRYPT_Y - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },

      // --- STRATUM 2 & 3: GRAND ENTRY STAIRCASES, DAIS WALLS & VELVET MEZZANINES ---
      { id: 'nm1-st1', x: 300, y: 840, w: 150, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm1-st2', x: 440, y: 755, w: 160, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm1-mez1', x: 600, y: 665, w: 340, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm1-wall1', x: 980, y: 745, w: 104, h: 175, style: 'velvet_gothic_wall' },
      { id: 'nm1-basin1', x: 1115, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm1-ch1', x: 1320, y: 505, w: 290, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm1-br1', x: 1130, y: 695, w: 240, h: 18, oneWay: true, style: 'bridge' },

      // Central Grand Atrium Multi-Tier Structures (x=1620..3120)
      { id: 'nm1-wall2', x: 1680, y: 760, w: 120, h: 160, style: 'velvet_gothic_wall' },
      { id: 'nm1-st3', x: 1840, y: 675, w: 160, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm1-mez2', x: 2020, y: 580, w: 360, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm1-basin2', x: 1885, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm1-ch2', x: 2440, y: 475, w: 260, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm1-wall3', x: 2740, y: 735, w: 115, h: 185, style: 'velvet_gothic_wall' },
      { id: 'nm1-mez3', x: 2890, y: 635, w: 320, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm1-st4', x: 3230, y: 730, w: 160, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm1-wall4', x: 3680, y: 745, w: 115, h: 175, style: 'velvet_gothic_wall' },
      { id: 'nm1-mez4', x: 3820, y: 615, w: 290, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm1-st5', x: 3920, y: 775, w: 160, h: 18, oneWay: true, style: 'velvet_stair_step' },

      // --- STRATUM 4: TOP-OF-SCREEN ATTIC BELFRY & CROWN CHANDELIER SKYWAY (y=225..360!) ---
      { id: 'nm1-sky-basin', x: 1415, y: 487, w: 74, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm1-sky1', x: 1580, y: 315, w: 250, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm1-sky-br', x: 1860, y: 265, w: 210, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      // Secret Attic Belfry Vault Deck (x=2100..2680, y=225) — sealed by breakable secret wall!
      { id: 'nm1-attic-floor', x: 2100, y: 225, w: 580, h: 24, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm1-attic-roof', x: 2260, y: 60, w: 420, h: 48, style: 'velvet_gothic_wall' },
      { id: 'nm1-attic-back', x: 2640, y: 108, w: 44, h: 117, style: 'velvet_gothic_wall' },
      // High Exit Catwalk descending toward East Hall
      { id: 'nm1-sky2', x: 2790, y: 325, w: 260, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm1-sky3', x: 3180, y: 415, w: 260, h: 20, oneWay: true, style: 'rafter' },

      // --- BOSS WING · HOUSE GUARD COURTYARD (x=4320..5400) ---
      { id: 'nm1-boss', x: 4320, y: VC_FLOOR, w: 1080, h: 560, style: 'boss_floor' },
      { id: 'nm1-bp1', x: 4480, y: 760, w: 240, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm1-bp2', x: 4960, y: 760, w: 240, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm1-bch', x: 4700, y: 600, w: 280, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
    ],
    extraTorches: [
      { x: 1520, y: VC_CELLAR_Y - 72, phase: 0.5 },
      { x: 2420, y: VC_CELLAR_Y - 72, phase: 1.9 },
      { x: 3220, y: VC_CELLAR_Y - 72, phase: 3.1 },
      { x: 2150, y: VC_CRYPT_Y - 72, phase: 1.1 },
      { x: 2660, y: VC_CRYPT_Y - 72, phase: 2.7 },
      { x: 2440, y: 165, phase: 0.4 },
    ],
    extraHiding: [
      { id: 'nm1-cel-h', x: 1680, y: VC_CELLAR_Y, w: 66, h: 92, kind: 'alcove' },
    ],
    secretWalls: [
      // Classic Castlevania Entry Left Wall Secret
      { id: 'nm1-sec-entry', x: 24, y: VC_FLOOR - 92, w: 38, h: 92, hp: 2, rewardRelic: false, blocking: false },
      // Blocking Breakable Attic Belfry Vault Wall at the TOP of the screen!
      { id: 'nm1-sec-attic', x: 2262, y: 108, w: 42, h: 117, hp: 2, rewardRelic: true, blocking: true },
      // Blocking Breakable Deep Blood-Crypt Wall sealing the Sunken Vault!
      { id: 'nm1-sec-crypt', x: 2455, y: VC_CELLAR_Y + 28, w: 42, h: VC_CRYPT_Y - (VC_CELLAR_Y + 28), hp: 2, rewardRelic: true, blocking: true },
    ],
    spawns: [
      { type: 'porcelain_dancer', x: 760, y: 665, facing: -1, patrolRadius: 130 },
      { type: 'blood_sommelier', x: 820, y: VC_FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'chandelier_imp', x: 1460, y: 440, facing: -1, patrolRadius: 160 },
      { type: 'portrait_specter', x: 1740, y: 265, facing: -1, patrolRadius: 165 },
      { type: 'crimson_knight', x: 2040, y: VC_FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'porcelain_dancer', x: 2180, y: 580, facing: -1, patrolRadius: 140 },
      { type: 'blood_sommelier', x: 1580, y: VC_CELLAR_Y, facing: -1, patrolRadius: 155 },
      { type: 'crimson_knight', x: 2240, y: VC_CRYPT_Y, facing: -1, patrolRadius: 145 },
      { type: 'portrait_specter', x: 2560, y: 420, facing: -1, patrolRadius: 170 },
      { type: 'velvet_butler', x: 3220, y: VC_CELLAR_Y, facing: -1, patrolRadius: 155 },
      { type: 'crimson_knight', x: 3180, y: VC_FLOOR, facing: -1, patrolRadius: 165 },
      { type: 'masquerade_fencer', x: 3940, y: 615, facing: -1, patrolRadius: 120 },
      { type: 'boss_velvet_captain', x: 4920, y: VC_FLOOR, facing: -1, patrolRadius: 360, customName: 'Captain of the House Guard', customHp: 16, isBigBoss: false },
    ],
  }),

  // ==========================================================================
  // ROOM 2/4 · CHANDELIER BANQUET GALLERY
  // Massive Multi-Story Aerial Ballroom: Top-of-Screen 5-Chandelier Skyway
  // (y=200..265), Secret Sky-Belfry Vault, Dual Separate Underground Servant
  // Cellars (West Secret Cellar + East 2-Tier Sunken Wine Vault)!
  // ==========================================================================
  makeVelvetChateauRoom({
    index: 1,
    roomNumber: 2,
    name: 'Room 2/4 · Chandelier Banquet Gallery',
    bossName: 'Lady Carmilla the Maître',
    nextLabel: 'Ascend to the Gilded Portrait Library',
    theme: MANSION_THEME_B,
    brazierLabel: 'Gilded Candelabra (+2 MP)',
    chestLabel: 'Silverware Treasury (+Potion & Shards)',
    chestX: 1980,
    chestY: 505,
    atticChestLabel: 'Imperial Sky-Gallery Coffer (+Potion & Shards)',
    atticChestX: 2820,
    atticChestY: 210,
    cellarChestLabel: 'West Servant-Cellar Stash (+Potion & Shards)',
    cellarChestX: 1120,
    cellarChestY: VC_CELLAR_Y,
    cryptBrazierX: 3160,
    cryptBrazierY: VC_CRYPT_Y,
    altarLabel: 'Velvet Canopy Altar (Choose 1 of 3)',
    altarX: 2740,
    altarY: VC_FLOOR,
    fountainLabel: 'Crystal Chalice Font (+2 HP / +2 MP)',
    platforms: [
      // --- STRATUM 2: BANQUET FLOOR WITH DUAL CELLAR SYSTEMS ---
      { id: 'nm2-f1', x: 0, y: VC_FLOOR, w: 680, h: 560, style: 'stone' },
      // West Servant Cellar Entry Grate (x=680..796)
      { id: 'nm2-gr1', x: 680, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm2-f2', x: 796, y: VC_FLOOR, w: 604, h: 28, style: 'stone' },
      // West Servant Cellar Exit Grate (x=1400..1516)
      { id: 'nm2-gr2', x: 1400, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm2-f3', x: 1516, y: VC_FLOOR, w: 804, h: 560, style: 'stone' },
      // East Wine-Vault Entry Grate (x=2320..2436)
      { id: 'nm2-gr3', x: 2320, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm2-f4', x: 2436, y: VC_FLOOR, w: 1204, h: 28, style: 'stone' },
      // East Wine-Vault Exit Grate (x=3640..3756)
      { id: 'nm2-gr4', x: 3640, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm2-f5', x: 3756, y: VC_FLOOR, w: 504, h: 560, style: 'stone' },

      // --- STRATUM 1A: WEST SERVANT CORRIDOR (y=1085, x=660..1540) ---
      { id: 'nm2-wcel-floor', x: 660, y: VC_CELLAR_Y, w: 880, h: 395, style: 'underground' },
      { id: 'nm2-rung1', x: 692, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm2-rung2', x: 1412, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },

      // --- STRATUM 1B: EAST TWO-TIER SUNKEN WINE VAULT (y=1085 & y=1275, x=2300..3780) ---
      { id: 'nm2-ecel-fL', x: 2300, y: VC_CELLAR_Y, w: 460, h: 395, style: 'underground' },
      { id: 'nm2-subgr1', x: 2760, y: VC_CELLAR_Y, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm2-ecel-fM', x: 2876, y: VC_CELLAR_Y, w: 444, h: 28, style: 'underground' },
      { id: 'nm2-subgr2', x: 3320, y: VC_CELLAR_Y, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm2-ecel-fR', x: 3436, y: VC_CELLAR_Y, w: 344, h: 395, style: 'underground' },
      { id: 'nm2-rung3', x: 2332, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm2-rung4', x: 3652, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      // Deep Sunken Vintage Crypt (y=1275)
      { id: 'nm2-crypt-floor', x: 2720, y: VC_CRYPT_Y, w: 760, h: 205, style: 'underground' },
      { id: 'nm2-crypt-rung1', x: 2772, y: 1185, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm2-crypt-rung2', x: 3332, y: 1185, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm2-crypt-basin', x: 2779, y: VC_CRYPT_Y - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },

      // --- STRATUM 2 & 3: RAISED BANQUET DAIS WALLS, VELVET BALCONIES & MID CHANDELIERS ---
      { id: 'nm2-basin1', x: 330, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm2-dais1', x: 540, y: 785, w: 120, h: 135, style: 'velvet_gothic_wall' },
      { id: 'nm2-ch1', x: 640, y: 585, w: 280, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-br1', x: 960, y: 695, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'nm2-bal1', x: 1200, y: 615, w: 300, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm2-dais2', x: 1580, y: 765, w: 145, h: 155, style: 'velvet_gothic_wall' },
      { id: 'nm2-ch2', x: 1830, y: 505, w: 310, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-basin2', x: 1755, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm2-br2', x: 2190, y: 635, w: 230, h: 18, oneWay: true, style: 'bridge' },
      { id: 'nm2-dais3', x: 2520, y: 770, w: 140, h: 150, style: 'velvet_gothic_wall' },
      { id: 'nm2-bal2', x: 2860, y: 625, w: 320, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm2-ch3', x: 3220, y: 515, w: 280, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-basin3', x: 3440, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm2-dais4', x: 3820, y: 755, w: 135, h: 165, style: 'velvet_gothic_wall' },
      { id: 'nm2-st1', x: 3980, y: 660, w: 170, h: 18, oneWay: true, style: 'velvet_stair_step' },

      // --- STRATUM 4: TOP-OF-SCREEN IMPERIAL CHANDELIER SKYWAY (y=210..330!) ---
      { id: 'nm2-sky-basin', x: 740, y: 567, w: 74, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm2-sky-ch1', x: 960, y: 295, w: 260, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-sky-ch2', x: 1340, y: 240, w: 260, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-sky-ch3', x: 1720, y: 215, w: 260, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-sky-br', x: 2020, y: 260, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      // Top-of-Screen Secret Banquet Belfry Vault (x=2320..3020, y=210)
      { id: 'nm2-sky-vault', x: 2320, y: 210, w: 700, h: 24, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm2-sky-roof', x: 2560, y: 58, w: 460, h: 46, style: 'velvet_gothic_wall' },
      { id: 'nm2-sky-back', x: 2980, y: 104, w: 42, h: 106, style: 'velvet_gothic_wall' },
      { id: 'nm2-sky-ch4', x: 3160, y: 275, w: 270, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-sky-ch5', x: 3560, y: 355, w: 270, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },

      // --- BOSS WING · LADY CARMILLA'S GRAND BANQUET STAGE (x=4320..5400) ---
      { id: 'nm2-boss', x: 4320, y: VC_FLOOR, w: 1080, h: 560, style: 'boss_floor' },
      { id: 'nm2-bp1', x: 4480, y: 745, w: 240, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-bp2', x: 4960, y: 745, w: 240, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm2-bmez', x: 4690, y: 585, w: 300, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm2-btop', x: 4720, y: 395, w: 240, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
    ],
    extraTorches: [
      { x: 960, y: VC_CELLAR_Y - 72, phase: 0.4 },
      { x: 1320, y: VC_CELLAR_Y - 72, phase: 1.8 },
      { x: 2580, y: VC_CELLAR_Y - 72, phase: 2.3 },
      { x: 3120, y: VC_CRYPT_Y - 72, phase: 3.5 },
      { x: 2820, y: 155, phase: 0.9 },
    ],
    extraHiding: [
      { id: 'nm2-cel-h', x: 2540, y: VC_CELLAR_Y, w: 66, h: 92, kind: 'alcove' },
    ],
    secretWalls: [
      // Blocking West Servant Cellar Secret Stash Wall
      { id: 'nm2-sec-wcel', x: 1010, y: VC_FLOOR + 28, w: 42, h: VC_CELLAR_Y - (VC_FLOOR + 28), hp: 2, rewardRelic: false, blocking: true },
      // Blocking Top-of-Screen Imperial Sky-Belfry Vault Wall!
      { id: 'nm2-sec-sky', x: 2562, y: 104, w: 42, h: 106, hp: 2, rewardRelic: true, blocking: true },
      // Blocking Deep Sunken Wine Vault Relic Wall!
      { id: 'nm2-sec-crypt', x: 3095, y: VC_CELLAR_Y + 28, w: 42, h: VC_CRYPT_Y - (VC_CELLAR_Y + 28), hp: 2, rewardRelic: true, blocking: true },
    ],
    spawns: [
      { type: 'porcelain_dancer', x: 860, y: VC_FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'blood_sommelier', x: 1220, y: VC_CELLAR_Y, facing: -1, patrolRadius: 135 },
      { type: 'porcelain_dancer', x: 1340, y: 615, facing: -1, patrolRadius: 130 },
      { type: 'portrait_specter', x: 1480, y: 210, facing: -1, patrolRadius: 170 },
      { type: 'crimson_knight', x: 1960, y: VC_FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'chandelier_imp', x: 1980, y: 445, facing: -1, patrolRadius: 170 },
      { type: 'portrait_specter', x: 2440, y: 175, facing: -1, patrolRadius: 145 },
      { type: 'blood_sommelier', x: 2990, y: 625, facing: -1, patrolRadius: 130 },
      { type: 'blood_sommelier', x: 2950, y: VC_CRYPT_Y, facing: -1, patrolRadius: 120 },
      { type: 'crimson_knight', x: 3560, y: VC_CELLAR_Y, facing: -1, patrolRadius: 135 },
      { type: 'chandelier_imp', x: 3340, y: 455, facing: -1, patrolRadius: 160 },
      { type: 'masquerade_fencer', x: 4050, y: VC_FLOOR, facing: -1, patrolRadius: 130 },
      { type: 'boss_velvet_carmilla', x: 4920, y: VC_FLOOR - 130, facing: -1, patrolRadius: 360, customName: 'Lady Carmilla the Maître', customHp: 19, isBigBoss: false },
    ],
  }),

  // ==========================================================================
  // ROOM 3/4 · GILDED PORTRAIT LIBRARY
  // True Symphony of the Night "Long Library": 4 Stacked Reading Mezzanine Floors
  // right up to the Forbidden Attic Stacks (y=215), Tall Carved Bookcase Partition
  // Walls, Switchback Staircases & Deep Subterranean Restricted Scriptorium!
  // ==========================================================================
  makeVelvetChateauRoom({
    index: 2,
    roomNumber: 3,
    name: 'Room 3/4 · Gilded Portrait Library',
    bossName: 'Clockwork Majordomo',
    nextLabel: 'Step onto the Masquerade Moonlit Terrace',
    theme: MANSION_THEME_A,
    brazierLabel: 'Gilded Candelabra (+2 MP)',
    chestLabel: 'Sealed Tax-Vault Chest (+Potion & Shards)',
    chestX: 980,
    chestY: 505,
    atticChestLabel: 'Forbidden Grimoire Attic Vault (+Potion & Shards)',
    atticChestX: 2560,
    atticChestY: 215,
    cellarChestLabel: 'Restricted Scriptorium Stash (+Potion & Shards)',
    cellarChestX: 2140,
    cellarChestY: VC_CELLAR_Y,
    cryptBrazierX: 2740,
    cryptBrazierY: VC_CRYPT_Y,
    altarLabel: 'Archivist Lectern (Choose 1 of 3)',
    altarX: 2960,
    altarY: VC_FLOOR,
    fountainLabel: 'Rose-Wine Fountain (+2 HP / +2 MP)',
    platforms: [
      // --- STRATUM 2: LIBRARY MAIN GALLERY FLOOR + 3 SCRIPTORIUM GRATES ---
      { id: 'nm3-f1', x: 0, y: VC_FLOOR, w: 1460, h: 560, style: 'stone' },
      { id: 'nm3-gr1', x: 1460, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm3-f2', x: 1576, y: VC_FLOOR, w: 944, h: 28, style: 'stone' },
      { id: 'nm3-gr2', x: 2520, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm3-f3', x: 2636, y: VC_FLOOR, w: 904, h: 28, style: 'stone' },
      { id: 'nm3-gr3', x: 3540, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm3-f4', x: 3656, y: VC_FLOOR, w: 604, h: 560, style: 'stone' },

      // --- STRATUM 1: SUBTERRANEAN SCRIPTORIUM (y=1085) & DEEP ARCHIVE CRYPT (y=1275) ---
      { id: 'nm3-cel-fL', x: 1440, y: VC_CELLAR_Y, w: 860, h: 395, style: 'underground' },
      { id: 'nm3-subgr1', x: 2300, y: VC_CELLAR_Y, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm3-cel-fM', x: 2416, y: VC_CELLAR_Y, w: 644, h: 28, style: 'underground' },
      { id: 'nm3-subgr2', x: 3060, y: VC_CELLAR_Y, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm3-cel-fR', x: 3176, y: VC_CELLAR_Y, w: 504, h: 395, style: 'underground' },
      { id: 'nm3-rung1', x: 1472, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm3-rung2', x: 2532, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm3-rung3', x: 3552, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      // Deep Forbidden Archive Crypt (y=1275)
      { id: 'nm3-crypt-floor', x: 2260, y: VC_CRYPT_Y, w: 960, h: 205, style: 'underground' },
      { id: 'nm3-crypt-rung1', x: 2312, y: 1185, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm3-crypt-rung2', x: 3072, y: 1185, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm3-crypt-basin', x: 2319, y: VC_CRYPT_Y - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },

      // --- STRATUM 2 & 3: STACKED LONG-LIBRARY BOOKCASE PARTITIONS & READING TIERS ---
      { id: 'nm3-st1', x: 280, y: 825, w: 150, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm3-lib1', x: 380, y: 705, w: 260, h: 20, oneWay: true, style: 'timber' },
      { id: 'nm3-wall1', x: 660, y: 695, w: 92, h: 225, style: 'velvet_gothic_wall' },
      { id: 'nm3-lib2', x: 780, y: 710, w: 380, h: 20, oneWay: true, style: 'timber' },
      { id: 'nm3-loft1', x: 820, y: 505, w: 340, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm3-br1', x: 1190, y: 610, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'nm3-basin1', x: 1320, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },

      // Central Portrait Reading Tower (4 stacked vertical levels!)
      { id: 'nm3-wall2', x: 1620, y: 705, w: 94, h: 215, style: 'velvet_gothic_wall' },
      { id: 'nm3-lib3', x: 1740, y: 700, w: 420, h: 20, oneWay: true, style: 'timber' },
      { id: 'nm3-loft2', x: 1760, y: 500, w: 380, h: 20, oneWay: true, style: 'rafter' },
      { id: 'nm3-st2', x: 2180, y: 785, w: 160, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm3-lib4', x: 2360, y: 685, w: 380, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm3-wall3', x: 2770, y: 700, w: 94, h: 220, style: 'velvet_gothic_wall' },
      { id: 'nm3-ch1', x: 2440, y: 490, w: 290, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm3-basin2', x: 3110, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm3-lib5', x: 3180, y: 690, w: 340, h: 20, oneWay: true, style: 'timber' },
      { id: 'nm3-loft3', x: 3220, y: 510, w: 360, h: 20, oneWay: true, style: 'rafter' },
      { id: 'nm3-wall4', x: 3740, y: 705, w: 94, h: 215, style: 'velvet_gothic_wall' },
      { id: 'nm3-st3', x: 3880, y: 765, w: 170, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm3-bal-end', x: 3940, y: 605, w: 280, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },

      // --- STRATUM 4: FORBIDDEN ATTIC ARCHIVE STACKS AT TOP OF SCREEN (y=215..345!) ---
      { id: 'nm3-sky-basin', x: 960, y: 487, w: 74, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm3-attic1', x: 1120, y: 315, w: 320, h: 20, oneWay: true, style: 'rafter' },
      { id: 'nm3-attic2', x: 1520, y: 245, w: 360, h: 20, oneWay: true, style: 'timber' },
      { id: 'nm3-attic-br', x: 1920, y: 270, w: 200, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      // Sealed Forbidden Grimoire Attic Vault (x=2160..2800, y=215)
      { id: 'nm3-attic-vault', x: 2160, y: 215, w: 640, h: 24, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm3-attic-roof', x: 2380, y: 58, w: 420, h: 48, style: 'velvet_gothic_wall' },
      { id: 'nm3-attic-back', x: 2760, y: 106, w: 42, h: 109, style: 'velvet_gothic_wall' },
      // East Sky Catwalk returning to Upper Library Rafters
      { id: 'nm3-attic3', x: 2940, y: 300, w: 320, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm3-attic4', x: 3380, y: 360, w: 320, h: 20, oneWay: true, style: 'rafter' },

      // --- BOSS WING · CLOCKWORK MAJORDOMO'S GRAND ARCHIVE (x=4320..5400) ---
      { id: 'nm3-boss', x: 4320, y: VC_FLOOR, w: 1080, h: 560, style: 'boss_floor' },
      { id: 'nm3-bp1', x: 4480, y: 755, w: 240, h: 20, oneWay: true, style: 'timber' },
      { id: 'nm3-bp2', x: 4960, y: 755, w: 240, h: 20, oneWay: true, style: 'timber' },
      { id: 'nm3-br', x: 4690, y: 590, w: 300, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm3-btop', x: 4720, y: 410, w: 240, h: 20, oneWay: true, style: 'rafter' },
    ],
    extraTorches: [
      { x: 1760, y: VC_CELLAR_Y - 72, phase: 0.6 },
      { x: 2820, y: VC_CELLAR_Y - 72, phase: 2.1 },
      { x: 2480, y: VC_CRYPT_Y - 72, phase: 3.3 },
      { x: 2560, y: 158, phase: 1.2 },
    ],
    extraHiding: [
      { id: 'nm3-lib-h', x: 1920, y: 700, w: 66, h: 92, kind: 'curtain' },
      { id: 'nm3-cel-h', x: 1840, y: VC_CELLAR_Y, w: 66, h: 92, kind: 'alcove' },
    ],
    secretWalls: [
      // Blocking Top-of-Screen Secret Bookcase Attic Wall!
      { id: 'nm3-sec-attic', x: 2382, y: 106, w: 42, h: 109, hp: 2, rewardRelic: true, blocking: true },
      // Blocking Underground Scriptorium Secret Shelf Wall
      { id: 'nm3-sec-cel', x: 2020, y: VC_FLOOR + 28, w: 42, h: VC_CELLAR_Y - (VC_FLOOR + 28), hp: 2, rewardRelic: false, blocking: true },
      // Blocking Deep Forbidden Archive Crypt Relic Wall!
      { id: 'nm3-sec-crypt', x: 2675, y: VC_CELLAR_Y + 28, w: 42, h: VC_CRYPT_Y - (VC_CELLAR_Y + 28), hp: 2, rewardRelic: true, blocking: true },
    ],
    spawns: [
      { type: 'blood_sommelier', x: 960, y: VC_FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'portrait_specter', x: 980, y: 440, facing: -1, patrolRadius: 160 },
      { type: 'porcelain_dancer', x: 1920, y: 700, facing: -1, patrolRadius: 150 },
      { type: 'portrait_specter', x: 1700, y: 215, facing: -1, patrolRadius: 165 },
      { type: 'crimson_knight', x: 2380, y: VC_FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'portrait_specter', x: 2560, y: 420, facing: -1, patrolRadius: 180 },
      { type: 'blood_sommelier', x: 2740, y: VC_CELLAR_Y, facing: -1, patrolRadius: 150 },
      { type: 'crimson_knight', x: 2490, y: VC_CRYPT_Y, facing: -1, patrolRadius: 140 },
      { type: 'portrait_specter', x: 3100, y: 260, facing: -1, patrolRadius: 165 },
      { type: 'porcelain_dancer', x: 3340, y: 690, facing: -1, patrolRadius: 145 },
      { type: 'velvet_butler', x: 3340, y: VC_CELLAR_Y, facing: -1, patrolRadius: 140 },
      { type: 'masquerade_fencer', x: 4060, y: 605, facing: -1, patrolRadius: 120 },
      { type: 'boss_velvet_majordomo', x: 4920, y: VC_FLOOR, facing: -1, patrolRadius: 360, customName: 'Clockwork Majordomo', customHp: 22, isBigBoss: false },
    ],
  }),

  // ==========================================================================
  // ROOM 4/4 · MASQUERADE MOONLIT TERRACE
  // Epic Grand Chateau Citadel Ascent: 5 Stepped Bastion Towers, Sky-Roof
  // Moonlit Promenade (y=195) with Sealed Belfry, Mid-Tower Treasury Wall &
  // Deep Under-Terrace Dungeon Catacombs!
  // ==========================================================================
  makeVelvetChateauRoom({
    index: 3,
    roomNumber: 4,
    name: 'Room 4/4 · Masquerade Moonlit Terrace',
    bossName: 'Inquisitor of House Vane',
    nextLabel: 'Enter Duke Vane’s Velvet Blood Grand Salon',
    theme: MANSION_THEME_B,
    brazierLabel: 'Gilded Candelabra (+2 MP)',
    chestLabel: 'Duke’s Tribute Chest (+Potion & Shards)',
    chestX: 3420,
    chestY: 575,
    atticChestLabel: 'Blood-Moon Spire Belfry Chest (+Potion & Shards)',
    atticChestX: 2300,
    atticChestY: 200,
    cellarChestLabel: 'Under-Terrace Dungeon Coffer (+Potion & Shards)',
    cellarChestX: 1840,
    cellarChestY: VC_CELLAR_Y,
    cryptBrazierX: 2660,
    cryptBrazierY: VC_CRYPT_Y,
    altarLabel: 'Crimson Signet Shrine (Choose 1 of 3)',
    altarX: 2680,
    altarY: VC_FLOOR,
    fountainLabel: 'Crystal Chalice Font (+2 HP / +2 MP)',
    platforms: [
      // --- STRATUM 2: TERRACE PROMENADE FLOOR + 3 DUNGEON GRATES ---
      { id: 'nm4-f1', x: 0, y: VC_FLOOR, w: 1380, h: 560, style: 'stone' },
      { id: 'nm4-gr1', x: 1380, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm4-f2', x: 1496, y: VC_FLOOR, w: 1024, h: 28, style: 'stone' },
      { id: 'nm4-gr2', x: 2520, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm4-f3', x: 2636, y: VC_FLOOR, w: 1024, h: 28, style: 'stone' },
      { id: 'nm4-gr3', x: 3660, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm4-f4', x: 3776, y: VC_FLOOR, w: 484, h: 560, style: 'stone' },

      // --- STRATUM 1: UNDER-TERRACE CATACOMBS (y=1085) & DEEP DUNGEON VAULT (y=1275) ---
      { id: 'nm4-cel-fL', x: 1360, y: VC_CELLAR_Y, w: 800, h: 395, style: 'underground' },
      { id: 'nm4-subgr1', x: 2160, y: VC_CELLAR_Y, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm4-cel-fM', x: 2276, y: VC_CELLAR_Y, w: 724, h: 28, style: 'underground' },
      { id: 'nm4-subgr2', x: 3000, y: VC_CELLAR_Y, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm4-cel-fR', x: 3116, y: VC_CELLAR_Y, w: 684, h: 395, style: 'underground' },
      { id: 'nm4-rung1', x: 1392, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm4-rung2', x: 2532, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm4-rung3', x: 3672, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      // Deep Dungeon Vault (y=1275)
      { id: 'nm4-crypt-floor', x: 2120, y: VC_CRYPT_Y, w: 1040, h: 205, style: 'underground' },
      { id: 'nm4-crypt-rung1', x: 2172, y: 1185, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm4-crypt-rung2', x: 3012, y: 1185, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm4-crypt-basin', x: 2179, y: VC_CRYPT_Y - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },

      // --- STRATUM 2 & 3: 5 STEPPED BASTION RAMPART WALLS & MOONLIT PROMENADES ---
      { id: 'nm4-st1', x: 280, y: 830, w: 150, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm4-wall1', x: 560, y: 760, w: 130, h: 160, style: 'velvet_gothic_wall' },
      { id: 'nm4-prom1', x: 720, y: 610, w: 360, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm4-basin1', x: 1185, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm4-br1', x: 1120, y: 725, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'nm4-ch1', x: 1160, y: 495, w: 280, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },

      { id: 'nm4-wall2', x: 1560, y: 735, w: 120, h: 185, style: 'velvet_gothic_wall' },
      { id: 'nm4-prom2', x: 1720, y: 645, w: 320, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm4-ch2', x: 2070, y: 505, w: 280, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm4-wall3', x: 2370, y: 725, w: 120, h: 195, style: 'velvet_gothic_wall' },
      { id: 'nm4-basin2', x: 2840, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },

      // Mid-Tower Sealed Treasury Alcove (x=3120..3560, y=575) behind blocking breakable bastion wall!
      { id: 'nm4-prom3', x: 2940, y: 575, w: 620, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm4-mid-roof', x: 3240, y: 430, w: 320, h: 36, style: 'velvet_gothic_wall' },
      { id: 'nm4-mid-back', x: 3520, y: 466, w: 40, h: 109, style: 'velvet_gothic_wall' },

      { id: 'nm4-wall4', x: 3820, y: 745, w: 130, h: 175, style: 'velvet_gothic_wall' },
      { id: 'nm4-st2', x: 3980, y: 660, w: 180, h: 18, oneWay: true, style: 'velvet_stair_step' },

      // --- STRATUM 4: SKY-ROOF MOONLIT PROMENADE & BELFRY VAULT AT TOP OF SCREEN (y=200..330!) ---
      { id: 'nm4-sky-basin', x: 1265, y: 477, w: 74, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm4-sky1', x: 1460, y: 295, w: 300, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm4-sky-vault', x: 1840, y: 200, w: 620, h: 24, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm4-sky-roof', x: 2060, y: 54, w: 400, h: 46, style: 'velvet_gothic_wall' },
      { id: 'nm4-sky-back', x: 2420, y: 100, w: 42, h: 100, style: 'velvet_gothic_wall' },
      { id: 'nm4-sky-br', x: 2540, y: 265, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'nm4-sky2', x: 2820, y: 295, w: 300, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm4-sky3', x: 3260, y: 315, w: 320, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm4-sky4', x: 3680, y: 405, w: 280, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },

      // --- BOSS WING · INQUISITOR'S MOONLIT TERRACE (x=4320..5400) ---
      { id: 'nm4-boss', x: 4320, y: VC_FLOOR, w: 1080, h: 560, style: 'boss_floor' },
      { id: 'nm4-bp1', x: 4480, y: 750, w: 240, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm4-bp2', x: 4960, y: 750, w: 240, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm4-bch', x: 4690, y: 585, w: 300, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm4-btop', x: 4720, y: 390, w: 240, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
    ],
    extraTorches: [
      { x: 1620, y: VC_CELLAR_Y - 72, phase: 0.7 },
      { x: 3260, y: VC_CELLAR_Y - 72, phase: 2.0 },
      { x: 2540, y: VC_CRYPT_Y - 72, phase: 3.1 },
      { x: 2300, y: 148, phase: 0.4 },
      { x: 3420, y: 515, phase: 1.8 },
    ],
    extraHiding: [
      { id: 'nm4-cel-h', x: 2740, y: VC_CELLAR_Y, w: 66, h: 92, kind: 'alcove' },
    ],
    secretWalls: [
      // Blocking Top-of-Screen Blood-Moon Belfry Wall!
      { id: 'nm4-sec-sky', x: 2062, y: 100, w: 42, h: 100, hp: 2, rewardRelic: true, blocking: true },
      // Blocking Mid-Tower Sealed Treasury Wall!
      { id: 'nm4-sec-mid', x: 3242, y: 466, w: 42, h: 109, hp: 2, rewardRelic: false, blocking: true },
      // Blocking Deep Under-Terrace Dungeon Vault Relic Wall!
      { id: 'nm4-sec-crypt', x: 2565, y: VC_CELLAR_Y + 28, w: 42, h: VC_CRYPT_Y - (VC_CELLAR_Y + 28), hp: 2, rewardRelic: true, blocking: true },
    ],
    spawns: [
      { type: 'porcelain_dancer', x: 860, y: 610, facing: -1, patrolRadius: 150 },
      { type: 'crimson_knight', x: 1020, y: VC_FLOOR, facing: -1, patrolRadius: 155 },
      { type: 'chandelier_imp', x: 1280, y: 430, facing: -1, patrolRadius: 170 },
      { type: 'portrait_specter', x: 1620, y: 245, facing: -1, patrolRadius: 165 },
      { type: 'blood_sommelier', x: 1860, y: 645, facing: -1, patrolRadius: 140 },
      { type: 'crimson_knight', x: 2140, y: VC_FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'blood_sommelier', x: 2740, y: VC_CELLAR_Y, facing: -1, patrolRadius: 160 },
      { type: 'crimson_knight', x: 2390, y: VC_CRYPT_Y, facing: -1, patrolRadius: 145 },
      { type: 'portrait_specter', x: 3000, y: 255, facing: -1, patrolRadius: 165 },
      { type: 'porcelain_dancer', x: 3080, y: 575, facing: -1, patrolRadius: 130 },
      { type: 'velvet_butler', x: 3420, y: VC_CELLAR_Y, facing: -1, patrolRadius: 150 },
      { type: 'chandelier_imp', x: 3780, y: 350, facing: -1, patrolRadius: 160 },
      { type: 'boss_velvet_inquisitor', x: 4920, y: VC_FLOOR - 140, facing: -1, patrolRadius: 360, customName: 'Inquisitor of House Vane', customHp: 25, isBigBoss: false },
    ],
  }),

  // ==========================================================================
  // FINAL BOSS · VELVET BLOOD GRAND SALON (Expanded 2240px x 1360px 4-Tier Arena)
  // Sub-Floor Secret Blood-Cellar Escape Vault (y=1085), Flanking Throne Daises,
  // Twin Crimson Spring Basins, Sweeping Staircases, Royal Balconies, Dual
  // Crystal Chandeliers & Top-of-Screen Sovereign Crown Rafter Loft (y=245)!
  // ==========================================================================
  {
    index: 4,
    roomNumber: 5,
    raidId: 'noble_mansion',
    environment: 'mansion',
    isBigBossRoom: true,
    name: 'Final Boss · Velvet Blood Grand Salon',
    bossName: 'Duke Aurelius Vane · Velvet Blood Sovereign',
    worldWidth: 2240,
    worldHeight: 1360,
    floorY: VC_FLOOR,
    bossZoneStartX: 220,
    exitDoorX: 2120,
    theme: MANSION_THEME_A,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1360, style: 'velvet_gothic_wall' },
      { id: 'wall-right', x: 2240, y: 0, w: 40, h: 1360, style: 'velvet_gothic_wall' },
      // Imperial Boss Salon Floor with 3 gilded sub-cellar escape grates (center grate aligns over spring basin!)
      { id: 'nm5-floorL', x: 0, y: VC_FLOOR, w: 580, h: 440, style: 'boss_floor' },
      { id: 'nm5-grL', x: 580, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm5-floorML', x: 696, y: VC_FLOOR, w: 366, h: 28, style: 'boss_floor' },
      { id: 'nm5-grC', x: 1062, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm5-floorMR', x: 1178, y: VC_FLOOR, w: 366, h: 28, style: 'boss_floor' },
      { id: 'nm5-grR', x: 1544, y: VC_FLOOR, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'nm5-floorR', x: 1660, y: VC_FLOOR, w: 580, h: 440, style: 'boss_floor' },
      // Sub-Floor Secret Blood-Cellar Escape Passage beneath the Grand Salon!
      { id: 'nm5-cellar-floor', x: 560, y: VC_CELLAR_Y, w: 1120, h: 275, style: 'underground' },
      { id: 'nm5-rungL', x: 592, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm5-rungR', x: 1556, y: 1005, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'nm5-cel-basin', x: 1081, y: VC_CELLAR_Y - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },

      // Symmetrical Carved Throne-Hall Dais Pedestals (clear of spawn & exit door)
      { id: 'nm5-daisL', x: 220, y: 830, w: 130, h: 90, style: 'velvet_gothic_wall' },
      { id: 'nm5-daisR', x: 1890, y: 830, w: 130, h: 90, style: 'velvet_gothic_wall' },
      // Twin Crimson Blood-Wine Spring Basins for vertical boss aerial dodges
      { id: 'nm5-basinL', x: 96, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      { id: 'nm5-basinR', x: 1775, y: VC_FLOOR - 18, w: 78, h: 18, oneWay: true, style: 'velvet_blood_basin' },
      // Twin Sweeping Marble Staircase Landings -> Royal Velvet Balconies (Stratum 3)
      { id: 'nm5-stL', x: 380, y: 765, w: 170, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm5-stR', x: 1690, y: 765, w: 170, h: 18, oneWay: true, style: 'velvet_stair_step' },
      { id: 'nm5-balL', x: 470, y: 635, w: 280, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      { id: 'nm5-balR', x: 1490, y: 635, w: 280, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
      // Dual Imperial Chandelier Decks (y=465)
      { id: 'nm5-chL', x: 740, y: 465, w: 260, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      { id: 'nm5-chR', x: 1240, y: 465, w: 260, h: 22, oneWay: true, style: 'velvet_chandelier_deck' },
      // Top-of-Screen Sovereign Crown Rafter Loft beneath the Blood Moon (y=265)!
      { id: 'nm5-crown', x: 940, y: 265, w: 360, h: 22, oneWay: true, style: 'velvet_carpet_balcony' },
    ],
    torches: [
      { x: 160, y: 780, phase: 0.3 },
      { x: 640, y: 805, phase: 1.4 },
      { x: 1120, y: 805, phase: 2.1 },
      { x: 1600, y: 805, phase: 2.9 },
      { x: 2060, y: 780, phase: 3.7 },
      { x: 900, y: VC_CELLAR_Y - 72, phase: 1.1 },
      { x: 1340, y: VC_CELLAR_Y - 72, phase: 2.5 },
    ],
    interactables: [
      {
        id: 'nm5-cellar-fount',
        kind: 'brazier',
        x: 920,
        y: VC_CELLAR_Y,
        label: 'Hidden Blood-Cellar Candelabra (+2 MP)',
        used: false,
      },
      {
        id: 'nm5-door',
        kind: 'exit_door',
        x: 2120,
        y: VC_FLOOR,
        label: 'Claim Gilded Velvet Signet & Return to Camp',
        used: false,
        locked: true,
      },
    ],
    hidingSpots: [],
    customSecretWalls: [
      // Secret Sovereign Relic Wall tucked high on the Top-of-Screen Crown Loft!
      { id: 'nm5-sec-crown', x: 1252, y: 175, w: 38, h: 90, hp: 2, rewardRelic: true, blocking: false },
      // Secret Sub-Floor Blood-Cellar Cache Wall!
      { id: 'nm5-sec-cellar', x: 1380, y: VC_CELLAR_Y - 88, w: 38, h: 88, hp: 2, rewardRelic: false, blocking: false },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [{ type: 'boss_duke_vane', x: 1640, y: VC_FLOOR, facing: -1, patrolRadius: 540, customName: 'Duke Aurelius Vane · Velvet Blood Sovereign', customHp: 30, isBigBoss: true }],
        2,
        m,
        f
      ),
  },
];

// ============================================================================
// 14. SUNKEN PELAGIA (Fallen Golden Nation Beneath the Abyss)
// 5 RADICALLY DISTINCT STAGES — EACH WITH UNIQUE GEOGRAPHY, PALETTE & MECHANICS:
//   Room 1: Outer Coral Causeway & Sunken Armada (5600x1480) — Shattered reef islands,
//           crumbling ship-rib bridges, sunken galleon hold & crow's-nest rigging skyway!
//   Room 2: Grand Crystal Aqueduct & Sluice Locks (5800x1540) — 3 stacked hydraulic
//           sluice-lock towers, opposing east/west tide-current jetstreams & dual crystal cisterns!
//   Room 3: Treasury Tower of the Greedy Crown (5200x1680) — High balcony entry (y=780)
//           descending into deep bullion vaults (y=1500), twin gilded geyser elevator shafts,
//           Apex Crown-Vault (y=195) & suspended golden chandeliers!
//   Room 4: Sanctum of the Mutated Tide (6000x1580) — Fortified 3-route Pelagian War-Citadel
//           spanning a 900px Abyssal Chasm (high crystal promenade, mid siege spans, low catacombs)!
//   Room 5: Final Boss · Drowned Throne Dome of King Nereus (2500x1460) — 4-tier Imperial
//           Maelstrom Arena with sub-floor aqueduct surge geyser, tide balconies & crown halo deck!
// ============================================================================
const PELAGIA_GOLD_THEME: StageTheme = {
  skyTop: '#06191e',
  skyBottom: '#1c403c',
  moonColor: '#fde68a',
  parallaxColor: '#212b20',
  archColor: 'rgba(245, 196, 81, 0.42)',
  windowColor: 'rgba(251, 191, 36, 0.52)',
  stoneFill: '#3b331d',
  stoneTop: '#f5c451',
  bossFloorTop: '#fbbf24',
};

const PELAGIA_CITADEL_THEME: StageTheme = {
  skyTop: '#040a18',
  skyBottom: '#103147',
  moonColor: '#99f6e4',
  parallaxColor: '#0c1c36',
  archColor: 'rgba(129, 140, 248, 0.36)',
  windowColor: 'rgba(45, 212, 191, 0.48)',
  stoneFill: '#12283d',
  stoneTop: '#2dd4bf',
  bossFloorTop: '#5eead4',
};

const PELAGIA_THRONE_THEME: StageTheme = {
  skyTop: '#020b14',
  skyBottom: '#0e3c4c',
  moonColor: '#fef08a',
  parallaxColor: '#072233',
  archColor: 'rgba(245, 196, 81, 0.44)',
  windowColor: 'rgba(56, 189, 248, 0.52)',
  stoneFill: '#11303f',
  stoneTop: '#f5c451',
  bossFloorTop: '#2dd4bf',
};

export const UNDERWATER_RAID_ROOMS: StageDef[] = [
  // ==========================================================================
  // ROOM 1/4 · OUTER CORAL CAUSEWAY & SUNKEN ARMADA (5600 x 1480, floorY 940)
  // Unique Layout: 3 Shattered Reef Islands separated by deep flooded shipwrecks!
  //   • West Reef Seawall → Forward Tide-Current Reef Bridge over Wreck Bay 1
  //   • Impaled Flagship Hull (center) with deep Bilge Hold (y=1120 & y=1310)
  //     AND towering Broken Mast Crow's-Nest Skyway (y=200) via chained geysers!
  //   • East Coral Canyon with crumbling coral arches leading to the Sea-Gate Pier!
  // ==========================================================================
  {
    index: 0,
    roomNumber: 1,
    raidId: 'underwater_city',
    environment: 'underwater',
    name: 'Room 1/4 · Outer Coral Causeway & Sunken Armada',
    bossName: 'Reef-Shell Behemoth',
    worldWidth: 5600,
    worldHeight: 1480,
    floorY: 940,
    bossZoneStartX: 4480,
    exitDoorX: 5470,
    theme: UNDERWATER_THEME_A,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1480, style: 'pillar' },
      { id: 'wall-right', x: 5600, y: 0, w: 40, h: 1480, style: 'pillar' },

      // --- WEST REEF SEAWALL ISLAND (x=0..1080, y=940) ---
      { id: 'uw1-isl1', x: 0, y: 940, w: 1080, h: 540, style: 'stone' },
      { id: 'uw1-reef-step1', x: 320, y: 825, w: 220, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw1-reef-arch1', x: 610, y: 700, w: 300, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw1-seawall-pier', x: 960, y: 760, w: 86, h: 180, style: 'pillar' },

      // --- SUNKEN WRECK BAY 1 (x=1080..1880): Drop into sunken hull deck (y=1140) OR surf top current! ---
      { id: 'uw1-bay1-cur', x: 1120, y: 860, w: 310, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw1-bay1-br', x: 1475, y: 895, w: 215, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'uw1-bay1-floor', x: 1080, y: 1140, w: 800, h: 340, style: 'underground' },
      { id: 'uw1-bay1-gey', x: 1745, y: 1122, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw1-bay1-hi', x: 1260, y: 635, w: 340, h: 22, oneWay: true, style: 'timber' },

      // --- CENTER IMPALED FLAGSHIP HULL ISLAND (x=1880..3360, main deck y=940, bilge y=1120, keel y=1310) ---
      { id: 'uw1-ship-f1', x: 1880, y: 940, w: 320, h: 540, style: 'timber' },
      { id: 'uw1-ship-gr1', x: 2200, y: 940, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw1-ship-f2', x: 2316, y: 940, w: 604, h: 28, style: 'timber' },
      { id: 'uw1-ship-gr2', x: 2920, y: 940, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw1-ship-f3', x: 3036, y: 940, w: 324, h: 540, style: 'timber' },

      // Flagship Lower Cargo Deck (y=1120) & Secret Keel Bilge Vault (y=1310)
      { id: 'uw1-hold-f1', x: 2180, y: 1120, w: 280, h: 360, style: 'underground' },
      { id: 'uw1-hold-gr1', x: 2460, y: 1120, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw1-hold-f2', x: 2576, y: 1120, w: 484, h: 28, style: 'underground' },
      { id: 'uw1-hold-rung1', x: 2212, y: 1030, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw1-hold-rung2', x: 2932, y: 1030, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw1-keel-floor', x: 2440, y: 1310, w: 720, h: 170, style: 'underground' },
      { id: 'uw1-keel-gey', x: 2479, y: 1292, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },

      // Flagship Quarterdeck, Main Mast & Crow's-Nest Rigging Skyway (y=200..660)!
      { id: 'uw1-ship-qdeck', x: 1960, y: 765, w: 320, h: 22, oneWay: true, style: 'timber' },
      { id: 'uw1-ship-gey1', x: 2040, y: 747, w: 76, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw1-mast-yard1', x: 2260, y: 550, w: 360, h: 20, oneWay: true, style: 'rafter' },
      { id: 'uw1-mast-gey2', x: 2390, y: 532, w: 76, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw1-mast-yard2', x: 2660, y: 655, w: 340, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      // Top-of-Screen Crow's-Nest Rigging & Sealed Captain's Cabin (y=200)!
      { id: 'uw1-crow-sky1', x: 2020, y: 315, w: 280, h: 18, oneWay: true, style: 'rafter' },
      { id: 'uw1-crow-vault', x: 2360, y: 200, w: 620, h: 24, oneWay: true, style: 'timber' },
      { id: 'uw1-crow-roof', x: 2560, y: 54, w: 420, h: 46, style: 'pillar' },
      { id: 'uw1-crow-back', x: 2940, y: 100, w: 40, h: 100, style: 'pillar' },
      { id: 'uw1-crow-sky2', x: 3080, y: 310, w: 280, h: 18, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw1-crow-sky3', x: 3440, y: 420, w: 260, h: 18, oneWay: true, style: 'rafter' },

      // --- EAST CORAL CANYON (x=3360..4480): Stepped reef spires, geyser chasm & crumbling arch ---
      { id: 'uw1-canyon-floor', x: 3360, y: 1180, w: 680, h: 300, style: 'underground' },
      { id: 'uw1-canyon-geyL', x: 3430, y: 1162, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw1-canyon-geyR', x: 3910, y: 1162, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw1-canyon-sp1', x: 3420, y: 840, w: 230, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw1-canyon-br', x: 3695, y: 740, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'uw1-canyon-sp2', x: 3960, y: 635, w: 280, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw1-isl3', x: 4040, y: 940, w: 440, h: 540, style: 'stone' },

      // --- BOSS WING · SHATTERED SEA-GATE PIER (x=4480..5600) ---
      { id: 'uw1-boss', x: 4480, y: 940, w: 1120, h: 540, style: 'boss_floor' },
      { id: 'uw1-bp1', x: 4630, y: 775, w: 240, h: 22, oneWay: true, style: 'timber' },
      { id: 'uw1-bp2', x: 5130, y: 775, w: 240, h: 22, oneWay: true, style: 'timber' },
      { id: 'uw1-btop', x: 4860, y: 605, w: 280, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
    ],
    torches: [
      { x: 190, y: 845, phase: 0.2 },
      { x: 860, y: 845, phase: 1.1 },
      { x: 1460, y: 1060, phase: 1.9 },
      { x: 2100, y: 845, phase: 2.6 },
      { x: 2740, y: 148, phase: 0.4 },
      { x: 2760, y: 1238, phase: 3.1 },
      { x: 3700, y: 1108, phase: 1.5 },
      { x: 4700, y: 835, phase: 2.2 },
      { x: 5260, y: 835, phase: 3.5 },
    ],
    interactables: [
      { id: 'uw1-brz', kind: 'brazier', x: 220, y: 940, label: 'Shipwreck Signal Lantern (+2 MP)', used: false },
      { id: 'uw1-chest', kind: 'chest', x: 1430, y: 635, label: 'Sunken Armada Salvage Chest (+Potion & Shards)', used: false },
      { id: 'uw1-crow-chest', kind: 'chest', x: 2780, y: 200, label: "Captain's Crow's-Nest Strongbox (+Potion & Shards)", used: false },
      { id: 'uw1-bilge-chest', kind: 'chest', x: 2980, y: 1310, label: 'Flagship Keel Contraband Chest (+Potion & Shards)', used: false },
      { id: 'uw1-canyon-brz', kind: 'brazier', x: 3690, y: 1180, label: 'Abyssal Reef Vent (+2 MP)', used: false },
      { id: 'uw1-altar', kind: 'upgrade_altar', x: 3160, y: 940, label: 'Coral Tide-Altar (Choose 1 of 3)', used: false },
      { id: 'uw1-font', kind: 'fountain', x: 4580, y: 940, label: 'Air-Bubble Spring (+2 HP / +2 MP)', used: false },
      { id: 'uw1-door', kind: 'exit_door', x: 5470, y: 940, label: 'Enter the Grand Crystal Aqueduct & Sluice Locks', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'uw1-h1', x: 490, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'uw1-h2', x: 2620, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'uw1-h3', x: 4220, y: 940, w: 66, h: 96, kind: 'alcove' },
    ],
    customSecretWalls: [
      { id: 'uw1-sec-entry', x: 24, y: 848, w: 38, h: 92, hp: 2, rewardRelic: false, blocking: false },
      { id: 'uw1-sec-crow', x: 2562, y: 100, w: 42, h: 100, hp: 2, rewardRelic: true, blocking: true },
      { id: 'uw1-sec-keel', x: 2820, y: 1148, w: 42, h: 162, hp: 2, rewardRelic: true, blocking: true },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'abyssal_angler', x: 740, y: 940, facing: -1, patrolRadius: 150 },
          { type: 'abyssal_angler', x: 1460, y: 1140, facing: -1, patrolRadius: 210 },
          { type: 'abyssal_jelly', x: 1420, y: 575, facing: -1, patrolRadius: 160 },
          { type: 'pelagian_abyss_reaver', x: 2120, y: 765, facing: -1, patrolRadius: 120 },
          { type: 'nautilus_crusher', x: 2540, y: 940, facing: -1, patrolRadius: 170 },
          { type: 'pelagian_crystal_mage', x: 2180, y: 260, facing: -1, patrolRadius: 175 },
          { type: 'abyssal_angler', x: 2690, y: 1120, facing: -1, patrolRadius: 140 },
          { type: 'pelagian_trident_guard', x: 2680, y: 1310, facing: -1, patrolRadius: 140 },
          { type: 'coral_lancer', x: 2820, y: 585, facing: -1, patrolRadius: 160 },
          { type: 'pelagian_crystal_mage', x: 3560, y: 365, facing: -1, patrolRadius: 165 },
          { type: 'abyssal_angler', x: 3690, y: 1180, facing: -1, patrolRadius: 165 },
          { type: 'pelagian_trident_guard', x: 4240, y: 940, facing: -1, patrolRadius: 140 },
          { type: 'pelagian_abyss_reaver', x: 4090, y: 635, facing: -1, patrolRadius: 120 },
          { type: 'boss_pelagia_behemoth', x: 5100, y: 940, facing: -1, patrolRadius: 370, customName: 'Reef-Shell Behemoth', customHp: 17, isBigBoss: false },
        ],
        0,
        m,
        f
      ),
  },

  // ==========================================================================
  // ROOM 2/4 · GRAND CRYSTAL AQUEDUCT & SLUICE LOCKS (5800 x 1540, floorY 960)
  // Unique Layout: 3 Giant Stacked Hydraulic Sluice-Lock Chambers!
  //   • Opposing East/West Tide-Current Jetstreams stacked across 3 altitudes
  //   • Pierced Sluice-Gate Towers forcing vertical climbs & geyser chain-jumps
  //   • Glass Conduit Express Sky-Tube at top of screen (y=205)
  //   • Twin Flooded Crystal Cisterns (y=1150) + Deep Mutation Core (y=1350)
  // ==========================================================================
  {
    index: 1,
    roomNumber: 2,
    raidId: 'underwater_city',
    environment: 'underwater',
    name: 'Room 2/4 · Grand Crystal Aqueduct & Sluice Locks',
    bossName: 'Siren of the Crystal Choir',
    worldWidth: 5800,
    worldHeight: 1540,
    floorY: 960,
    bossZoneStartX: 4660,
    exitDoorX: 5670,
    theme: UNDERWATER_THEME_B,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1540, style: 'pillar' },
      { id: 'wall-right', x: 5800, y: 0, w: 40, h: 1540, style: 'pillar' },

      // --- AQUEDUCT BASE DECK WITH 4 HYDRAULIC DRAIN GRATES (y=960) ---
      { id: 'uw2-f1', x: 0, y: 960, w: 620, h: 580, style: 'stone' },
      { id: 'uw2-gr1', x: 620, y: 960, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw2-f2', x: 736, y: 960, w: 924, h: 28, style: 'stone' },
      { id: 'uw2-gr2', x: 1660, y: 960, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw2-f3', x: 1776, y: 960, w: 724, h: 580, style: 'stone' },
      { id: 'uw2-gr3', x: 2500, y: 960, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw2-f4', x: 2616, y: 960, w: 1324, h: 28, style: 'stone' },
      { id: 'uw2-gr4', x: 3940, y: 960, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw2-f5', x: 4056, y: 960, w: 604, h: 580, style: 'stone' },

      // --- WEST FLOODED CRYSTAL CISTERN (y=1150, x=600..1800) ---
      { id: 'uw2-wcis-f', x: 600, y: 1150, w: 1200, h: 390, style: 'underground' },
      { id: 'uw2-wcis-cur', x: 820, y: 1132, w: 460, h: 18, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw2-wcis-r1', x: 632, y: 1055, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw2-wcis-gey', x: 1679, y: 1132, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },

      // --- EAST HYDRAULIC CISTERN (y=1150) + DEEP CRYSTAL MUTATION CORE (y=1355) ---
      { id: 'uw2-ecis-f1', x: 2480, y: 1150, w: 500, h: 390, style: 'underground' },
      { id: 'uw2-subgr1', x: 2980, y: 1150, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw2-ecis-f2', x: 3096, y: 1150, w: 524, h: 28, style: 'underground' },
      { id: 'uw2-subgr2', x: 3620, y: 1150, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw2-ecis-f3', x: 3736, y: 1150, w: 344, h: 390, style: 'underground' },
      { id: 'uw2-ecis-r1', x: 2512, y: 1055, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw2-ecis-r2', x: 3952, y: 1055, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw2-core-floor', x: 2940, y: 1355, w: 840, h: 185, style: 'underground' },
      { id: 'uw2-core-gey', x: 2999, y: 1337, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw2-core-r2', x: 3632, y: 1252, w: 92, h: 16, oneWay: true, style: 'bridge' },

      // --- SLUICE LOCK TOWER 1 (x=540..1760): Opposing East/West Jetstreams ---
      { id: 'uw2-gey1', x: 300, y: 942, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw2-sluiceW1', x: 520, y: 540, w: 68, h: 270, style: 'pillar' },
      { id: 'uw2-jet1-low', x: 640, y: 785, w: 360, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw2-jet1-mid', x: 1040, y: 655, w: 360, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },
      { id: 'uw2-jet1-hi', x: 760, y: 505, w: 360, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw2-gey-mid1', x: 1470, y: 942, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw2-sluiceW2', x: 1780, y: 520, w: 76, h: 290, style: 'pillar' },

      // --- SLUICE LOCK TOWER 2 (x=1856..3280): Multi-Tier Prism Gallery ---
      { id: 'uw2-gal-low', x: 1920, y: 775, w: 380, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw2-gal-br', x: 2345, y: 690, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'uw2-gal-rev', x: 2610, y: 605, w: 360, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },
      { id: 'uw2-gal-top', x: 2020, y: 475, w: 420, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw2-gey-mid2', x: 2240, y: 942, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw2-sluiceW3', x: 3180, y: 530, w: 76, h: 280, style: 'pillar' },

      // --- SLUICE LOCK TOWER 3 (x=3256..4580): High-Speed Aqueduct Spillway ---
      { id: 'uw2-sp-gey', x: 3320, y: 942, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw2-sp-cur1', x: 3440, y: 745, w: 340, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw2-sp-slab', x: 3830, y: 600, w: 340, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw2-sp-cur2', x: 3480, y: 485, w: 300, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },
      { id: 'uw2-sp-exit', x: 4230, y: 740, w: 300, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },

      // --- TOP-OF-SCREEN GLASS CONDUIT EXPRESSWAY (y=205..340) ---
      { id: 'uw2-sky-gey', x: 900, y: 487, w: 76, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw2-sky1', x: 1090, y: 295, w: 320, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw2-sky2', x: 1510, y: 235, w: 340, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw2-sky-br', x: 1940, y: 265, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'uw2-sky-vault', x: 2260, y: 205, w: 740, h: 24, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw2-sky-roof', x: 2540, y: 54, w: 460, h: 46, style: 'pillar' },
      { id: 'uw2-sky-back', x: 2960, y: 100, w: 40, h: 105, style: 'pillar' },
      { id: 'uw2-sky3', x: 3140, y: 270, w: 340, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw2-sky4', x: 3600, y: 340, w: 360, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },

      // --- BOSS WING · CRYSTAL CHOIR RESONANCE AMPHITHEATER (x=4660..5800) ---
      { id: 'uw2-boss', x: 4660, y: 960, w: 1140, h: 580, style: 'boss_floor' },
      { id: 'uw2-bgey', x: 4720, y: 942, w: 76, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw2-bp1', x: 4840, y: 785, w: 250, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw2-bp2', x: 5340, y: 785, w: 250, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },
      { id: 'uw2-bmez', x: 5060, y: 615, w: 300, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw2-btop', x: 5090, y: 425, w: 240, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
    ],
    torches: [
      { x: 200, y: 865, phase: 0.3 },
      { x: 1160, y: 1075, phase: 1.2 },
      { x: 2080, y: 865, phase: 2.0 },
      { x: 2800, y: 152, phase: 0.7 },
      { x: 3340, y: 1280, phase: 2.8 },
      { x: 4280, y: 865, phase: 1.4 },
      { x: 4920, y: 855, phase: 2.3 },
      { x: 5480, y: 855, phase: 3.4 },
    ],
    interactables: [
      { id: 'uw2-brz', kind: 'brazier', x: 210, y: 960, label: 'Crystal Conduit Node (+2 MP)', used: false },
      { id: 'uw2-chest', kind: 'chest', x: 2220, y: 475, label: 'Prism Gallery Strongbox (+Potion & Shards)', used: false },
      { id: 'uw2-sky-chest', kind: 'chest', x: 2820, y: 205, label: 'Glass Conduit Sky-Coffer (+Potion & Shards)', used: false },
      { id: 'uw2-wcis-chest', kind: 'chest', x: 1460, y: 1150, label: 'West Sluice-Cistern Cache (+Potion & Shards)', used: false },
      { id: 'uw2-core-brz', kind: 'brazier', x: 3440, y: 1355, label: 'Mutation Core Brazier (+2 MP)', used: false },
      { id: 'uw2-altar', kind: 'upgrade_altar', x: 2840, y: 960, label: 'Crystal Sluice Altar (Choose 1 of 3)', used: false },
      { id: 'uw2-font', kind: 'fountain', x: 4790, y: 960, label: 'Purified Aqueduct Spring (+2 HP / +2 MP)', used: false },
      { id: 'uw2-door', kind: 'exit_door', x: 5670, y: 960, label: 'Ascend to the Treasury Tower of the Greedy Crown', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'uw2-h1', x: 890, y: 960, w: 66, h: 96, kind: 'alcove' },
      { id: 'uw2-h2', x: 2690, y: 960, w: 66, h: 96, kind: 'alcove' },
      { id: 'uw2-h3', x: 4320, y: 960, w: 66, h: 96, kind: 'alcove' },
    ],
    customSecretWalls: [
      { id: 'uw2-sec-wcis', x: 1320, y: 988, w: 42, h: 162, hp: 2, rewardRelic: false, blocking: true },
      { id: 'uw2-sec-sky', x: 2542, y: 100, w: 42, h: 105, hp: 2, rewardRelic: true, blocking: true },
      { id: 'uw2-sec-core', x: 3310, y: 1178, w: 42, h: 177, hp: 2, rewardRelic: true, blocking: true },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'pelagian_abyss_reaver', x: 960, y: 960, facing: -1, patrolRadius: 150 },
          { type: 'pelagian_crystal_mage', x: 920, y: 440, facing: -1, patrolRadius: 165 },
          { type: 'abyssal_angler', x: 1120, y: 1150, facing: -1, patrolRadius: 160 },
          { type: 'pelagian_crystal_mage', x: 1660, y: 190, facing: -1, patrolRadius: 175 },
          { type: 'pelagian_trident_guard', x: 2080, y: 775, facing: -1, patrolRadius: 145 },
          { type: 'abyssal_jelly', x: 2220, y: 410, facing: -1, patrolRadius: 160 },
          { type: 'pelagian_crystal_mage', x: 2420, y: 165, facing: -1, patrolRadius: 145 },
          { type: 'pelagian_abyss_reaver', x: 2790, y: 605, facing: -1, patrolRadius: 145 },
          { type: 'pelagian_trident_guard', x: 2750, y: 1150, facing: -1, patrolRadius: 130 },
          { type: 'abyssal_angler', x: 3200, y: 1355, facing: -1, patrolRadius: 140 },
          { type: 'coral_lancer', x: 3660, y: 425, facing: -1, patrolRadius: 165 },
          { type: 'pelagian_trident_guard', x: 3980, y: 600, facing: -1, patrolRadius: 140 },
          { type: 'pelagian_abyss_reaver', x: 4340, y: 960, facing: -1, patrolRadius: 145 },
          { type: 'boss_pelagia_siren', x: 5260, y: 960 - 135, facing: -1, patrolRadius: 370, customName: 'Siren of the Crystal Choir', customHp: 20, isBigBoss: false },
        ],
        0,
        m,
        f
      ),
  },

  // ==========================================================================
  // ROOM 3/4 · TREASURY TOWER OF THE GREEDY CROWN (5200 x 1680, floorY 780)
  // Unique Layout: RADICAL VERTICAL ZIGZAG ZIGGURAT! (NOT a flat boulevard!)
  //   • Start HIGH on the Gilded Balcony (y=780), descend stepped bullion
  //     terraces (y=940 → y=1140 → y=1340 → y=1510 Abyssal Bullion Pit!)
  //   • Climb the Twin-Shaft Gilded Elevator Tower (x=2150..2950) via chained
  //     geysers & switchback slabs all the way to the Apex Crown-Vault (y=195)!
  //   • Cross Hanging Golden Chandelier Spans (gothic_chandelier) and plunge
  //     into the Sunken Trench-Warden's Bullion Vault (y=980)!
  // ==========================================================================
  {
    index: 2,
    roomNumber: 3,
    raidId: 'underwater_city',
    environment: 'underwater',
    name: 'Room 3/4 · Treasury Tower of the Greedy Crown',
    bossName: 'Gilded Trench-Warden',
    worldWidth: 5200,
    worldHeight: 1680,
    floorY: 780,
    bossZoneStartX: 4120,
    exitDoorX: 5070,
    theme: PELAGIA_GOLD_THEME,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1680, style: 'pillar' },
      { id: 'wall-right', x: 5200, y: 0, w: 40, h: 1680, style: 'pillar' },

      // --- ZONE 1: HIGH TREASURY ENTRY BALCONY (y=780) & STEPPED BULLION DESCENT (x=0..2100) ---
      { id: 'uw3-entry', x: 0, y: 780, w: 680, h: 900, style: 'stone' },
      { id: 'uw3-step1', x: 680, y: 940, w: 460, h: 740, style: 'stone' },
      { id: 'uw3-step2', x: 1140, y: 1140, w: 420, h: 540, style: 'stone' },
      // Deepest Abyssal Bullion Vault Floor (y=1510, x=1560..2860)!
      { id: 'uw3-pit-ceil', x: 1560, y: 1310, w: 580, h: 26, style: 'underground' },
      { id: 'uw3-pit-gr1', x: 2140, y: 1310, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw3-pit-ceil2', x: 2260, y: 1310, w: 580, h: 26, style: 'underground' },
      { id: 'uw3-pit-floor', x: 1560, y: 1510, w: 1320, h: 170, style: 'underground' },
      { id: 'uw3-pit-gey', x: 2161, y: 1492, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },

      // Upper Hanging Golden Chandeliers across the Descent Gorge (optional high route!)
      { id: 'uw3-ch1', x: 520, y: 580, w: 220, h: 20, oneWay: true, style: 'gothic_chandelier' },
      { id: 'uw3-ch2', x: 860, y: 485, w: 240, h: 20, oneWay: true, style: 'gothic_chandelier' },
      { id: 'uw3-ch3', x: 1240, y: 560, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier' },
      { id: 'uw3-mid-bal1', x: 1200, y: 930, w: 320, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw3-mid-cur1', x: 1580, y: 1080, w: 340, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw3-vault-bulk1', x: 1960, y: 980, w: 76, h: 330, style: 'pillar' },

      // --- ZONE 2: TWIN-SHAFT GILDED ELEVATOR TOWER (x=2036..3040, climbing y=1310 → y=195!) ---
      { id: 'uw3-tw-gey1', x: 2060, y: 1292, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw3-tw-l1', x: 2220, y: 1070, w: 320, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw3-tw-l2', x: 2580, y: 935, w: 340, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },
      { id: 'uw3-tw-gey2', x: 2690, y: 917, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw3-tw-l3', x: 2140, y: 745, w: 360, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw3-tw-l4', x: 2540, y: 590, w: 340, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw3-tw-gey3', x: 2670, y: 572, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw3-tw-wallR', x: 2940, y: 480, w: 84, h: 830, style: 'pillar' },

      // --- APEX CROWN-VAULT AT CEILING OF THE TREASURY TOWER (y=195..385) ---
      { id: 'uw3-apex-step', x: 2120, y: 360, w: 280, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw3-apex-floor', x: 2440, y: 195, w: 680, h: 24, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw3-apex-roof', x: 2660, y: 46, w: 460, h: 46, style: 'pillar' },
      { id: 'uw3-apex-back', x: 3080, y: 92, w: 40, h: 103, style: 'pillar' },

      // --- ZONE 3: GOLDEN CHANDELIER PLUNGE & EAST VAULT GALLERY (x=3024..4120) ---
      { id: 'uw3-east-ch1', x: 3200, y: 315, w: 240, h: 20, oneWay: true, style: 'gothic_chandelier' },
      { id: 'uw3-east-ch2', x: 3560, y: 455, w: 240, h: 20, oneWay: true, style: 'gothic_chandelier' },
      { id: 'uw3-east-mid', x: 3120, y: 690, w: 360, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw3-east-br', x: 3530, y: 780, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'uw3-east-floor', x: 2880, y: 1140, w: 720, h: 540, style: 'stone' },
      { id: 'uw3-east-gey', x: 3470, y: 1122, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw3-east-step', x: 3600, y: 980, w: 520, h: 700, style: 'stone' },

      // --- BOSS WING · GILDED TRENCH-WARDEN'S SUNKEN VAULT (x=4120..5200, y=980) ---
      { id: 'uw3-boss', x: 4120, y: 980, w: 1080, h: 700, style: 'boss_floor' },
      { id: 'uw3-bp1', x: 4280, y: 800, w: 240, h: 20, oneWay: true, style: 'gothic_chandelier' },
      { id: 'uw3-bp2', x: 4770, y: 800, w: 240, h: 20, oneWay: true, style: 'gothic_chandelier' },
      { id: 'uw3-bmez', x: 4500, y: 625, w: 290, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw3-btop', x: 4530, y: 440, w: 230, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },
    ],
    torches: [
      { x: 180, y: 685, phase: 0.2 },
      { x: 920, y: 845, phase: 1.1 },
      { x: 1360, y: 1045, phase: 1.9 },
      { x: 1940, y: 1435, phase: 2.7 },
      { x: 2540, y: 1435, phase: 0.6 },
      { x: 2880, y: 142, phase: 1.5 },
      { x: 3260, y: 1045, phase: 2.3 },
      { x: 4380, y: 875, phase: 3.0 },
      { x: 4900, y: 875, phase: 0.9 },
    ],
    interactables: [
      { id: 'uw3-brz', kind: 'brazier', x: 220, y: 780, label: 'Gilded Tribute Brazier (+2 MP)', used: false },
      { id: 'uw3-chest', kind: 'chest', x: 980, y: 485, label: 'Chandelier Vault Coffer (+Potion & Shards)', used: false },
      { id: 'uw3-apex-chest', kind: 'chest', x: 2880, y: 195, label: 'Apex Crown-Vault Treasury (+Potion & Shards)', used: false },
      { id: 'uw3-pit-chest', kind: 'chest', x: 2660, y: 1510, label: 'Abyssal Bullion Hoard (+Potion & Shards)', used: false },
      { id: 'uw3-pit-brz', kind: 'brazier', x: 1840, y: 1510, label: 'Deep Bullion Conduit (+2 MP)', used: false },
      { id: 'uw3-altar', kind: 'upgrade_altar', x: 3260, y: 1140, label: 'Leviathan Greed-Altar (Choose 1 of 3)', used: false },
      { id: 'uw3-font', kind: 'fountain', x: 4230, y: 980, label: 'Golden Spring Basin (+2 HP / +2 MP)', used: false },
      { id: 'uw3-door', kind: 'exit_door', x: 5070, y: 980, label: 'March into the Sanctum of the Mutated Tide', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'uw3-h1', x: 440, y: 780, w: 66, h: 96, kind: 'alcove' },
      { id: 'uw3-h2', x: 1340, y: 1140, w: 66, h: 96, kind: 'alcove' },
      { id: 'uw3-h3', x: 3820, y: 980, w: 66, h: 96, kind: 'alcove' },
    ],
    customSecretWalls: [
      { id: 'uw3-sec-apex', x: 2662, y: 92, w: 42, h: 103, hp: 2, rewardRelic: true, blocking: true },
      { id: 'uw3-sec-pit', x: 2490, y: 1336, w: 42, h: 174, hp: 2, rewardRelic: true, blocking: true },
      { id: 'uw3-sec-bulk', x: 2942, y: 980, w: 42, h: 160, hp: 2, rewardRelic: false, blocking: false },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'pelagian_trident_guard', x: 920, y: 940, facing: -1, patrolRadius: 155 },
          { type: 'pelagian_crystal_mage', x: 1000, y: 420, facing: -1, patrolRadius: 160 },
          { type: 'pelagian_abyss_reaver', x: 1340, y: 1140, facing: -1, patrolRadius: 145 },
          { type: 'abyssal_angler', x: 1940, y: 1510, facing: -1, patrolRadius: 185 },
          { type: 'pelagian_trident_guard', x: 2360, y: 1070, facing: -1, patrolRadius: 120 },
          { type: 'pelagian_crystal_mage', x: 2320, y: 690, facing: -1, patrolRadius: 160 },
          { type: 'pelagian_abyss_reaver', x: 2700, y: 590, facing: -1, patrolRadius: 135 },
          { type: 'pelagian_crystal_mage', x: 2560, y: 160, facing: -1, patrolRadius: 140 },
          { type: 'nautilus_crusher', x: 2640, y: 1310, facing: -1, patrolRadius: 140 },
          { type: 'pelagian_trident_guard', x: 2690, y: 1510, facing: -1, patrolRadius: 135 },
          { type: 'coral_lancer', x: 3340, y: 270, facing: -1, patrolRadius: 165 },
          { type: 'pelagian_abyss_reaver', x: 3320, y: 690, facing: -1, patrolRadius: 145 },
          { type: 'pelagian_trident_guard', x: 3860, y: 980, facing: -1, patrolRadius: 145 },
          { type: 'boss_pelagia_trench_warden', x: 4720, y: 980, facing: -1, patrolRadius: 360, customName: 'Gilded Trench-Warden', customHp: 23, isBigBoss: false },
        ],
        1,
        m,
        f
      ),
  },

  // ==========================================================================
  // ROOM 4/4 · SANCTUM OF THE MUTATED TIDE & ABYSSAL SPIRES (6000 x 1580, floorY 940)
  // Unique Layout: 3-ROUTE WAR-CITADEL SPANNING A 920px OPEN ABYSSAL CHASM!
  //   • West Citadel Gatehouse & Garrison Bastions (x=0..2380)
  //   • THE ABYSSAL CHASM (x=2380..3300): Choose your war-path across!
  //       1. Top Spire Sky-Promenade (y=195..340) via aerial geyser chain
  //       2. Mid Crumbling Siege Spans & Counter-Currents (y=580..760)
  //       3. Submerged War-Catacombs tunneling UNDER the chasm (y=1150 & y=1365)
  //   • East Royal Sanctum Ramparts & Sealed Mid-Tower Armory → High Arcanist Thalassa!
  // ==========================================================================
  {
    index: 3,
    roomNumber: 4,
    raidId: 'underwater_city',
    environment: 'underwater',
    name: 'Room 4/4 · Sanctum of the Mutated Tide',
    bossName: 'High Arcanist Thalassa',
    worldWidth: 6000,
    worldHeight: 1580,
    floorY: 940,
    bossZoneStartX: 4860,
    exitDoorX: 5870,
    theme: PELAGIA_CITADEL_THEME,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1580, style: 'pillar' },
      { id: 'wall-right', x: 6000, y: 0, w: 40, h: 1580, style: 'pillar' },

      // --- WEST CITADEL GARRISON & GATEHOUSE (x=0..2380) ---
      { id: 'uw4-w1', x: 0, y: 940, w: 1180, h: 640, style: 'stone' },
      { id: 'uw4-gr1', x: 1180, y: 940, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw4-w2', x: 1296, y: 940, w: 1084, h: 28, style: 'stone' },
      { id: 'uw4-cur0', x: 280, y: 815, w: 240, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw4-bast1', x: 620, y: 745, w: 120, h: 195, style: 'pillar' },
      { id: 'uw4-ramp1', x: 780, y: 615, w: 380, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw4-gey1', x: 1380, y: 922, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw4-ramp2', x: 1490, y: 530, w: 360, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw4-bast2', x: 1940, y: 720, w: 110, h: 220, style: 'pillar' },
      { id: 'uw4-ramp3', x: 2060, y: 675, w: 300, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },

      // --- THE 920px OPEN ABYSSAL CHASM (x=2380..3300): MID SIEGE SPANS! ---
      { id: 'uw4-ch-br1', x: 2420, y: 770, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'uw4-ch-isl', x: 2700, y: 675, w: 280, h: 24, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw4-ch-gey', x: 2800, y: 657, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw4-ch-br2', x: 3030, y: 760, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'uw4-ch-cur', x: 2640, y: 875, w: 380, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },

      // --- SUBMERGED WAR-CATACOMBS TUNNELING UNDER THE CHASM (y=1150 & y=1365, x=1160..4240) ---
      { id: 'uw4-cat-f1', x: 1160, y: 1150, w: 1180, h: 430, style: 'underground' },
      { id: 'uw4-cat-sub1', x: 2340, y: 1150, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw4-cat-f2', x: 2456, y: 1150, w: 804, h: 28, style: 'underground' },
      { id: 'uw4-cat-sub2', x: 3260, y: 1150, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw4-cat-f3', x: 3376, y: 1150, w: 884, h: 430, style: 'underground' },
      { id: 'uw4-cat-r1', x: 1192, y: 1045, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw4-cat-r2', x: 4052, y: 1045, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw4-cat-gey', x: 4059, y: 1132, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      // Deep Mutation Armory beneath the Chasm (y=1365)
      { id: 'uw4-ab-floor', x: 2300, y: 1365, w: 1100, h: 215, style: 'underground' },
      { id: 'uw4-ab-gey', x: 2359, y: 1347, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw4-ab-r2', x: 3272, y: 1258, w: 92, h: 16, oneWay: true, style: 'bridge' },

      // --- EAST ROYAL SANCTUM RAMPARTS & SEALED MID-TOWER ARMORY (x=3300..4860) ---
      { id: 'uw4-e1', x: 3300, y: 940, w: 740, h: 28, style: 'stone' },
      { id: 'uw4-gr2', x: 4040, y: 940, w: 116, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw4-e2', x: 4156, y: 940, w: 704, h: 640, style: 'stone' },
      { id: 'uw4-e-gey', x: 3420, y: 922, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      // Sealed Mid-Tower Armory (x=3580..4180, y=585)
      { id: 'uw4-arm-floor', x: 3540, y: 585, w: 640, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw4-arm-roof', x: 3820, y: 440, w: 360, h: 36, style: 'pillar' },
      { id: 'uw4-arm-back', x: 4140, y: 476, w: 40, h: 109, style: 'pillar' },
      { id: 'uw4-e-cur', x: 4280, y: 740, w: 320, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },

      // --- TOP-OF-SCREEN ABYSSAL SPIRE SKY-PROMENADE (y=195..390) ---
      { id: 'uw4-sky-gey', x: 1620, y: 512, w: 76, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw4-sky1', x: 1820, y: 300, w: 320, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw4-sky-vault', x: 2240, y: 195, w: 660, h: 24, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw4-sky-roof', x: 2480, y: 48, w: 420, h: 46, style: 'pillar' },
      { id: 'uw4-sky-back', x: 2860, y: 94, w: 40, h: 101, style: 'pillar' },
      { id: 'uw4-sky-br', x: 2980, y: 265, w: 240, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'uw4-sky2', x: 3300, y: 295, w: 340, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw4-sky3', x: 3760, y: 315, w: 320, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw4-sky4', x: 4200, y: 410, w: 300, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },

      // --- BOSS WING · HIGH ARCANIST'S OBSERVATORY (x=4860..6000) ---
      { id: 'uw4-boss', x: 4860, y: 940, w: 1140, h: 640, style: 'boss_floor' },
      { id: 'uw4-bgey', x: 4920, y: 922, w: 76, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw4-bp1', x: 5030, y: 760, w: 250, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw4-bp2', x: 5530, y: 760, w: 250, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw4-bch', x: 5250, y: 590, w: 300, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw4-btop', x: 5280, y: 395, w: 240, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
    ],
    torches: [
      { x: 200, y: 845, phase: 0.2 },
      { x: 1020, y: 845, phase: 1.0 },
      { x: 1740, y: 1075, phase: 1.8 },
      { x: 2720, y: 142, phase: 0.5 },
      { x: 2820, y: 1290, phase: 2.6 },
      { x: 3990, y: 525, phase: 1.4 },
      { x: 4460, y: 845, phase: 2.2 },
      { x: 5120, y: 835, phase: 3.1 },
      { x: 5680, y: 835, phase: 0.8 },
    ],
    interactables: [
      { id: 'uw4-brz', kind: 'brazier', x: 210, y: 940, label: 'Citadel War-Brazier (+2 MP)', used: false },
      { id: 'uw4-chest', kind: 'chest', x: 4000, y: 585, label: 'Sealed Citadel Armory Coffer (+Potion & Shards)', used: false },
      { id: 'uw4-sky-chest', kind: 'chest', x: 2720, y: 195, label: 'Abyssal Spire Vault (+Potion & Shards)', used: false },
      { id: 'uw4-cat-chest', kind: 'chest', x: 1840, y: 1150, label: 'War-Catacomb Relic Cache (+Potion & Shards)', used: false },
      { id: 'uw4-ab-brz', kind: 'brazier', x: 2980, y: 1365, label: 'Abyssal Rift Conduit (+2 MP)', used: false },
      { id: 'uw4-altar', kind: 'upgrade_altar', x: 3680, y: 940, label: 'Mutated Tide Altar (Choose 1 of 3)', used: false },
      { id: 'uw4-font', kind: 'fountain', x: 4990, y: 940, label: 'Sanctum Renewal Spring (+2 HP / +2 MP)', used: false },
      { id: 'uw4-door', kind: 'exit_door', x: 5870, y: 940, label: 'Enter King Nereus’s Drowned Throne Dome', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'uw4-h1', x: 470, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'uw4-h2', x: 2160, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'uw4-h3', x: 4540, y: 940, w: 66, h: 96, kind: 'alcove' },
    ],
    customSecretWalls: [
      { id: 'uw4-sec-sky', x: 2482, y: 94, w: 42, h: 101, hp: 2, rewardRelic: true, blocking: true },
      { id: 'uw4-sec-mid', x: 3822, y: 476, w: 42, h: 109, hp: 2, rewardRelic: false, blocking: true },
      { id: 'uw4-sec-abyss', x: 2820, y: 1178, w: 42, h: 187, hp: 2, rewardRelic: true, blocking: true },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'pelagian_abyss_reaver', x: 960, y: 615, facing: -1, patrolRadius: 150 },
          { type: 'pelagian_trident_guard', x: 1040, y: 940, facing: -1, patrolRadius: 165 },
          { type: 'coral_lancer', x: 1660, y: 465, facing: -1, patrolRadius: 165 },
          { type: 'pelagian_crystal_mage', x: 1980, y: 240, facing: -1, patrolRadius: 165 },
          { type: 'pelagian_trident_guard', x: 2220, y: 940, facing: -1, patrolRadius: 140 },
          { type: 'pelagian_abyss_reaver', x: 2820, y: 675, facing: -1, patrolRadius: 125 },
          { type: 'pelagian_crystal_mage', x: 2840, y: 540, facing: -1, patrolRadius: 170 },
          { type: 'abyssal_angler', x: 2040, y: 1150, facing: -1, patrolRadius: 180 },
          { type: 'pelagian_trident_guard', x: 2660, y: 1365, facing: -1, patrolRadius: 155 },
          { type: 'pelagian_crystal_mage', x: 3440, y: 245, facing: -1, patrolRadius: 175 },
          { type: 'pelagian_abyss_reaver', x: 3680, y: 585, facing: -1, patrolRadius: 120 },
          { type: 'nautilus_crusher', x: 3660, y: 1150, facing: -1, patrolRadius: 160 },
          { type: 'pelagian_trident_guard', x: 4440, y: 940, facing: -1, patrolRadius: 160 },
          { type: 'abyssal_jelly', x: 4320, y: 350, facing: -1, patrolRadius: 165 },
          { type: 'boss_pelagia_thalassa', x: 5460, y: 940 - 140, facing: -1, patrolRadius: 370, customName: 'High Arcanist Thalassa', customHp: 26, isBigBoss: false },
        ],
        1,
        m,
        f
      ),
  },

  // ==========================================================================
  // FINAL BOSS · DROWNED THRONE DOME OF KING NEREUS (2500 x 1460, floorY 940)
  // Unique 4-Tier Imperial Maelstrom Arena:
  //   • Royal Throne Floor (y=940) with 3 escape grates to the Sub-Floor Maelstrom
  //     Aqueduct (y=1125) featuring outward tide-currents & a Central Surge Geyser!
  //   • Flanking Floor Bubble Geysers + Inward Tide-Current Balconies (y=755)
  //   • Stacked Crystal Conduit Terraces (y=595 & y=435) + Crown Halo Deck (y=245)
  // ==========================================================================
  {
    index: 4,
    roomNumber: 5,
    raidId: 'underwater_city',
    environment: 'underwater',
    isBigBossRoom: true,
    name: 'Final Boss · Drowned Throne Dome of King Nereus',
    bossName: 'King Nereus · Drowned Archmage of Pelagia',
    worldWidth: 2500,
    worldHeight: 1460,
    floorY: 940,
    bossZoneStartX: 220,
    exitDoorX: 2360,
    theme: PELAGIA_THRONE_THEME,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1460, style: 'pillar' },
      { id: 'wall-right', x: 2500, y: 0, w: 40, h: 1460, style: 'pillar' },

      // Royal Throne Dome Floor with 3 escape grates into the Sub-Floor Maelstrom Aqueduct
      { id: 'uw5-floorL', x: 0, y: 940, w: 660, h: 520, style: 'boss_floor' },
      { id: 'uw5-grL', x: 660, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw5-floorML', x: 780, y: 940, w: 410, h: 28, style: 'boss_floor' },
      { id: 'uw5-grC', x: 1190, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw5-floorMR', x: 1310, y: 940, w: 410, h: 28, style: 'boss_floor' },
      { id: 'uw5-grR', x: 1720, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'uw5-floorR', x: 1840, y: 940, w: 660, h: 520, style: 'boss_floor' },

      // Sub-Floor Maelstrom Aqueduct (y=1125) with outward currents + Central Surge Geyser!
      { id: 'uw5-tr-floor', x: 640, y: 1125, w: 1220, h: 335, style: 'underground' },
      { id: 'uw5-tr-curL', x: 810, y: 1107, w: 300, h: 18, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },
      { id: 'uw5-tr-curR', x: 1390, y: 1107, w: 300, h: 18, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw5-rungL', x: 674, y: 1030, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw5-rungR', x: 1734, y: 1030, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'uw5-tr-gey', x: 1211, y: 1107, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },

      // Flanking Floor Launch Geysers
      { id: 'uw5-geyL', x: 140, y: 922, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },
      { id: 'uw5-geyR', x: 2020, y: 922, w: 78, h: 18, oneWay: true, style: 'pelagia_bubble_geyser' },

      // Tier 2: Inward-Flowing Tide-Current Balconies (y=755)
      { id: 'uw5-curL', x: 430, y: 755, w: 280, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: 1 },
      { id: 'uw5-curR', x: 1790, y: 755, w: 280, h: 20, oneWay: true, style: 'pelagia_tide_current', conveyorDir: -1 },

      // Tier 3: Symmetrical Crystal Conduit Terraces (y=595) & High Arch-Decks (y=435)
      { id: 'uw5-balL', x: 560, y: 595, w: 290, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw5-balR', x: 1650, y: 595, w: 290, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw5-hiL', x: 840, y: 435, w: 270, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
      { id: 'uw5-hiR', x: 1390, y: 435, w: 270, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },

      // Tier 4: Sovereign Crown Halo Deck (y=245)
      { id: 'uw5-crown', x: 1050, y: 245, w: 400, h: 22, oneWay: true, style: 'pelagia_crystal_slab' },
    ],
    torches: [
      { x: 190, y: 805, phase: 0.3 },
      { x: 720, y: 825, phase: 1.4 },
      { x: 1250, y: 825, phase: 2.1 },
      { x: 1780, y: 825, phase: 2.9 },
      { x: 2290, y: 805, phase: 3.7 },
      { x: 980, y: 1050, phase: 1.1 },
      { x: 1520, y: 1050, phase: 2.5 },
    ],
    interactables: [
      {
        id: 'uw5-tr-brz',
        kind: 'brazier',
        x: 980,
        y: 1125,
        label: 'Hidden Aqueduct Pearl Brazier (+2 MP)',
        used: false,
      },
      {
        id: 'uw5-door',
        kind: 'exit_door',
        x: 2360,
        y: 940,
        label: 'Claim Abyssal Tide Pearl & Return to Camp',
        used: false,
        locked: true,
      },
    ],
    hidingSpots: [],
    customSecretWalls: [
      { id: 'uw5-sec-crown', x: 1410, y: 155, w: 38, h: 90, hp: 2, rewardRelic: true, blocking: false },
      { id: 'uw5-sec-tr', x: 1540, y: 1037, w: 38, h: 88, hp: 2, rewardRelic: false, blocking: false },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [{ type: 'boss_king_nereus', x: 1840, y: 940, facing: -1, patrolRadius: 620, customName: 'King Nereus · Drowned Archmage of Pelagia', customHp: 32, isBigBoss: true }],
        2,
        m,
        f
      ),
  },
];

// ============================================================================
// 15. FROSTWARDEN CITADEL (Classic Frost Wardens)
// ============================================================================
export const FROST_WARDENS_RAID_ROOMS: StageDef[] = [
  makeExpandedRoom({
    raidId: 'frost_wardens',
    env: 'frost',
    prefix: 'fw',
    index: 0,
    roomNumber: 1,
    name: 'Room 1/4 · Aurora Outer Ramparts',
    bossName: 'Glacier Halberdier Captain',
    nextLabel: 'Enter the Rime Cloister',
    theme: FROST_THEME_A,
    layoutKind: 'stepped_keep',
    brazierLabel: 'Blue-Flame Hearth (+2 MP)',
    chestLabel: 'Frosted Supply Chest (+Potion & Shards)',
    altarLabel: 'Ice-Rune Pillar (Choose 1 of 3)',
    fountainLabel: 'Thermal Melt-Pool (+2 HP / +2 MP)',
    tunnelChestLabel: 'Glacier Vault Stash (+Potion & Shards)',
    extraPlatforms: [
      { id: 'fw1-gale1', x: 520, y: 842, w: 76, h: 18, oneWay: true, style: 'frost_gale_spire' },
      { id: 'fw1-slide1', x: 1410, y: 844, w: 290, h: 16, oneWay: true, style: 'frost_glacier_slide' },
      { id: 'fw1-bridge1', x: 1120, y: 500, w: 260, h: 20, oneWay: true, style: 'frost_stained_bridge' },
      { id: 'fw1-balc1', x: 2210, y: 465, w: 230, h: 20, oneWay: true, style: 'frost_rune_balcony' },
      { id: 'fw1-gale2', x: 2880, y: 842, w: 76, h: 18, oneWay: true, style: 'frost_gale_spire' },
    ],
    spawns: [
      { type: 'snow_warg', x: 740, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'crystal_gargoyle', x: 1090, y: 455, facing: -1, patrolRadius: 175 },
      { type: 'ice_lancer', x: 1560, y: FLOOR, facing: -1, patrolRadius: 165 },
      { type: 'frost_reaper', x: 1940, y: 475, facing: -1, patrolRadius: 185 },
      { type: 'rime_caster', x: 2320, y: 460, facing: -1, patrolRadius: 160 },
      { type: 'snow_warg', x: 2640, y: FLOOR, facing: -1, patrolRadius: 175 },
      { type: 'ice_juggernaut', x: 2960, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_frost_gatekeeper', x: 3790, y: FLOOR, facing: -1, patrolRadius: 340, customName: 'Glacier Halberdier Captain', customHp: 15, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'frost_wardens',
    env: 'frost',
    prefix: 'fw',
    index: 1,
    roomNumber: 2,
    name: 'Room 2/4 · Permafrost Bell-Tower',
    bossName: 'Cryo-Seer Isolde',
    nextLabel: 'Cross the Ice-Bridge',
    theme: FROST_THEME_B,
    layoutKind: 'high_spire',
    brazierLabel: 'Blue-Flame Hearth (+2 MP)',
    chestLabel: 'Warden Armory Chest (+Potion & Shards)',
    altarLabel: 'Aurora Obelisk (Choose 1 of 3)',
    fountainLabel: 'Thermal Melt-Pool (+2 HP / +2 MP)',
    tunnelChestLabel: 'Sub-Ice Tunnel Cache (+Potion & Shards)',
    extraPlatforms: [
      { id: 'fw2-gale1', x: 890, y: 842, w: 76, h: 18, oneWay: true, style: 'frost_gale_spire' },
      { id: 'fw2-balc1', x: 1310, y: 420, w: 250, h: 20, oneWay: true, style: 'frost_rune_balcony' },
      { id: 'fw2-bridge1', x: 1790, y: 435, w: 240, h: 20, oneWay: true, style: 'frost_stained_bridge' },
      { id: 'fw2-slide1', x: 2140, y: 844, w: 310, h: 16, oneWay: true, style: 'frost_glacier_slide' },
      { id: 'fw2-gale2', x: 2620, y: 842, w: 76, h: 18, oneWay: true, style: 'frost_gale_spire' },
    ],
    spawns: [
      { type: 'ice_lancer', x: 760, y: FLOOR, facing: -1, patrolRadius: 165 },
      { type: 'crystal_gargoyle', x: 1120, y: 410, facing: -1, patrolRadius: 185 },
      { type: 'frost_reaper', x: 1450, y: 405, facing: -1, patrolRadius: 180 },
      { type: 'snow_warg', x: 1820, y: FLOOR, facing: -1, patrolRadius: 175 },
      { type: 'glacier_valkyrie', x: 2220, y: 470, facing: -1, patrolRadius: 185 },
      { type: 'ice_lancer', x: 2580, y: FLOOR, facing: -1, patrolRadius: 165 },
      { type: 'crystal_gargoyle', x: 2940, y: 475, facing: -1, patrolRadius: 180 },
      { type: 'boss_frost_valkyrie', x: 3790, y: FLOOR - 115, facing: -1, patrolRadius: 350, customName: 'Cryo-Seer Isolde', customHp: 18, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'frost_wardens',
    env: 'frost',
    prefix: 'fw',
    index: 2,
    roomNumber: 3,
    name: 'Room 3/4 · Frozen Battlement Bridges',
    bossName: 'Rime-Forged Golem',
    nextLabel: 'Ascend to Borealis Keep',
    theme: FROST_THEME_A,
    layoutKind: 'split_decks',
    brazierLabel: 'Blue-Flame Hearth (+2 MP)',
    chestLabel: 'Citadel Relic Coffer (+Potion & Shards)',
    altarLabel: 'Warden Oathstone (Choose 1 of 3)',
    fountainLabel: 'Thermal Melt-Pool (+2 HP / +2 MP)',
    tunnelChestLabel: 'Ice-Cellar Stash (+Potion & Shards)',
    extraPlatforms: [
      { id: 'fw3-slide1', x: 640, y: 844, w: 320, h: 16, oneWay: true, style: 'frost_glacier_slide' },
      { id: 'fw3-bridge1', x: 1090, y: 520, w: 280, h: 20, oneWay: true, style: 'frost_stained_bridge' },
      { id: 'fw3-gale1', x: 1460, y: 842, w: 76, h: 18, oneWay: true, style: 'frost_gale_spire' },
      { id: 'fw3-balc1', x: 2150, y: 455, w: 270, h: 20, oneWay: true, style: 'frost_rune_balcony' },
      { id: 'fw3-slide2', x: 2520, y: 844, w: 300, h: 16, oneWay: true, style: 'frost_glacier_slide' },
      { id: 'fw3-gale2', x: 3020, y: 842, w: 76, h: 18, oneWay: true, style: 'frost_gale_spire' },
    ],
    spawns: [
      { type: 'snow_warg', x: 780, y: FLOOR, facing: -1, patrolRadius: 185 },
      { type: 'frost_reaper', x: 1220, y: 475, facing: -1, patrolRadius: 185 },
      { type: 'ice_lancer', x: 1640, y: FLOOR, facing: -1, patrolRadius: 165 },
      { type: 'crystal_gargoyle', x: 1960, y: 440, facing: -1, patrolRadius: 185 },
      { type: 'rime_caster', x: 2290, y: 450, facing: -1, patrolRadius: 165 },
      { type: 'snow_warg', x: 2640, y: FLOOR, facing: -1, patrolRadius: 185 },
      { type: 'glacier_valkyrie', x: 2940, y: 495, facing: -1, patrolRadius: 185 },
      { type: 'boss_frost_juggernaut', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Rime-Forged Golem', customHp: 22, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'frost_wardens',
    env: 'frost',
    prefix: 'fw',
    index: 3,
    roomNumber: 4,
    name: 'Room 4/4 · Hall of Frozen Kings',
    bossName: 'Frost-Blade Champion',
    nextLabel: 'Confront High Warden Borealis',
    theme: FROST_THEME_B,
    layoutKind: 'gauntlet_hall',
    brazierLabel: 'Blue-Flame Hearth (+2 MP)',
    chestLabel: 'High-Warden Chest (+Potion & Shards)',
    altarLabel: 'Glacier Crest Shrine (Choose 1 of 3)',
    fountainLabel: 'Thermal Melt-Pool (+2 HP / +2 MP)',
    tunnelChestLabel: 'Frozen Crypt Stash (+Potion & Shards)',
    extraPlatforms: [
      { id: 'fw4-gale1', x: 580, y: 842, w: 76, h: 18, oneWay: true, style: 'frost_gale_spire' },
      { id: 'fw4-balc1', x: 1020, y: 465, w: 250, h: 20, oneWay: true, style: 'frost_rune_balcony' },
      { id: 'fw4-slide1', x: 1540, y: 844, w: 300, h: 16, oneWay: true, style: 'frost_glacier_slide' },
      { id: 'fw4-bridge1', x: 2240, y: 470, w: 270, h: 20, oneWay: true, style: 'frost_stained_bridge' },
      { id: 'fw4-gale2', x: 2880, y: 842, w: 76, h: 18, oneWay: true, style: 'frost_gale_spire' },
    ],
    spawns: [
      { type: 'ice_lancer', x: 760, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'frost_reaper', x: 1140, y: 455, facing: -1, patrolRadius: 190 },
      { type: 'snow_warg', x: 1640, y: FLOOR, facing: -1, patrolRadius: 180 },
      { type: 'crystal_gargoyle', x: 1960, y: 470, facing: -1, patrolRadius: 185 },
      { type: 'ice_juggernaut', x: 2240, y: FLOOR, facing: -1, patrolRadius: 165 },
      { type: 'frost_reaper', x: 2560, y: 465, facing: -1, patrolRadius: 190 },
      { type: 'ice_lancer', x: 2860, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'boss_frost_inquisitor', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Frost-Blade Champion', customHp: 25, isBigBoss: false },
    ],
  }),
  makeFinalBossRoom({
    raidId: 'frost_wardens',
    env: 'frost',
    prefix: 'fw',
    name: 'Final Boss · Summit of Frostwarden Citadel',
    bossName: 'High Warden Borealis · Glacier Sentinel',
    bossType: 'boss_colossus',
    doorLabel: 'Claim Glacial Warden Shard & Return to Camp',
    theme: FROST_THEME_A,
    extraPlatforms: [
      { id: 'fw5-galeL', x: 135, y: 842, w: 72, h: 18, oneWay: true, style: 'frost_gale_spire' },
      { id: 'fw5-galeR', x: 1510, y: 842, w: 72, h: 18, oneWay: true, style: 'frost_gale_spire' },
      { id: 'fw5-balcL', x: 180, y: 515, w: 220, h: 20, oneWay: true, style: 'frost_rune_balcony' },
      { id: 'fw5-balcR', x: 1310, y: 515, w: 220, h: 20, oneWay: true, style: 'frost_rune_balcony' },
      { id: 'fw5-slideC', x: 640, y: 844, w: 440, h: 16, oneWay: true, style: 'frost_glacier_slide' },
    ],
  }),
];

// ============================================================================
// 15B. FROSTWARDEN SPIRE · GLACIAL ABYSS — 5 HANDCRAFTED MULTI-LAYER STAGES
//   Stage 1: Aurora Outer Ramparts (Glacial Battlements + Watch-Belfry + Frozen Guardhouse & Deep Permafrost Vault)
//   Stage 2: Permafrost Bell-Tower (Stepped Campanile Ascent + Twin Bell-Shafts + Sub-Ice Foundry & Clapper Vault)
//   Stage 3: Frozen Battlement Bridges (Chasm-Spanning Viaduct + Fragile Ice-Spans + Bridge Undercroft & Ice-Fissure)
//   Stage 4: Hall of Frozen Kings (Sovereign Glacier-Marble Nave + Royal Triforium + Mausoleum Cloister & Kings' Reliquary)
//   Stage 5: Summit of Frostwarden Citadel (3-Tier Borealis Boss Cathedral + Wing Catapults + Cryo-Reliquary Underdeck)
// ============================================================================
const FW_FLOOR = 1000;
const FW_H = 1920;

// ────────────────────────────────────────────────────────────────────────────
// STAGE 1 · ROOM 1/4: AURORA OUTER RAMPARTS
// ────────────────────────────────────────────────────────────────────────────
const FW1_W = 4560;
const FW1_SUB1 = 1285;
const FW1_SUB2 = 1530;
const FW1_STAGE: StageDef = {
  index: 0,
  roomNumber: 1,
  raidId: 'frostwarden_abyss',
  environment: 'frost_abyss',
  name: 'Room 1/4 · Aurora Outer Ramparts',
  bossName: 'Warden-Captain Haldor · Belfry Halberdier',
  worldWidth: FW1_W,
  worldHeight: FW_H,
  floorY: FW_FLOOR,
  bossZoneStartX: 3460,
  exitDoorX: 4440,
  theme: FROST_THEME_A,
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: FW_H, style: 'pillar' },
    { id: 'wall-right', x: FW1_W, y: 0, w: 40, h: FW_H, style: 'pillar' },

    // ── MAIN RAMPART DECKS (Glacier Walls, Mirror-Ice Skate Runs & Crypt Hatches) ──
    { id: 'fw1-m1', x: 0, y: FW_FLOOR, w: 620, h: 120, style: 'frost_glacier_wall' },
    { id: 'fw1-gr1', x: 620, y: FW_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw1-m2', x: 750, y: FW_FLOOR, w: 500, h: 120, style: 'frost_glacier_wall' },
    { id: 'fw1-sl1', x: 1250, y: FW_FLOOR, w: 430, h: 120, style: 'frost_glacier_slide' },
    { id: 'fw1-gr2', x: 1680, y: FW_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw1-st1', x: 1810, y: 945, w: 490, h: 175, style: 'frost_ice_stair' },
    { id: 'fw1-ac1', x: 2300, y: FW_FLOOR, w: 460, h: 120, conveyorDir: 1, style: 'frost_aurora_conduit' },
    { id: 'fw1-gr3', x: 2760, y: FW_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw1-m3', x: 2890, y: FW_FLOOR, w: 570, h: 120, style: 'frost_glacier_wall' },
    { id: 'fw1-boss', x: 3460, y: FW_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER LAYER 1 & 2 · SENTINEL BATTLEMENT TOWERS & AURORA WATCH-BELFRY (y = 265..760) ──
    { id: 'fw1-gale1', x: 460, y: FW_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw1-br1', x: 590, y: 745, w: 320, h: 22, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw1-cat1', x: 960, y: FW_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'frost_catapult_ramp' },
    { id: 'fw1-rb1', x: 1160, y: 585, w: 380, h: 24, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw1-fi1', x: 1610, y: 550, w: 250, h: 18, oneWay: true, crumbling: true, style: 'frost_fragile_icicle' },
    { id: 'fw1-br2', x: 1930, y: 605, w: 360, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw1-gale2', x: 1270, y: 563, w: 104, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw1-hi1', x: 1510, y: 265, w: 520, h: 26, oneWay: true, style: 'frost_bell_deck' },
    { id: 'fw1-rb2', x: 2420, y: 735, w: 320, h: 22, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw1-br3', x: 2860, y: 530, w: 340, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw1-gale3', x: 3020, y: FW_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw1-boss-b1', x: 3640, y: 730, w: 250, h: 22, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw1-boss-b2', x: 4070, y: 730, w: 250, h: 22, oneWay: true, style: 'frost_rune_balcony' },

    // ── LOWER LAYER 1 · FROZEN GUARDHOUSE CELLAR (y = 1285) ──
    { id: 'fw1-sub-wL', x: 460, y: FW_FLOOR + 115, w: 46, h: 660, style: 'pillar' },
    { id: 'fw1-sub-wR', x: 3040, y: FW_FLOOR + 115, w: 46, h: 660, style: 'pillar' },
    { id: 'fw1-s1a', x: 506, y: FW1_SUB1, w: 560, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw1-sgr1', x: 1066, y: FW1_SUB1, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw1-sac', x: 1196, y: FW1_SUB1, w: 640, h: 42, conveyorDir: 1, style: 'frost_aurora_conduit' },
    { id: 'fw1-sgr2', x: 1836, y: FW1_SUB1, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw1-s1b', x: 1966, y: FW1_SUB1, w: 1074, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw1-sgale1', x: 635, y: FW1_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw1-sgale2', x: 2775, y: FW1_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },

    // ── LOWER LAYER 2 · DEEP PERMAFROST GLACIER VAULT (y = 1530) ──
    { id: 'fw1-d1', x: 506, y: FW1_SUB2, w: 2534, h: 390, style: 'frost_crypt_slab' },
    { id: 'fw1-dsl', x: 1260, y: FW1_SUB2 - 14, w: 460, h: 14, oneWay: true, style: 'frost_glacier_slide' },
    { id: 'fw1-dgale1', x: 1076, y: FW1_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw1-dgale2', x: 1846, y: FW1_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
  ],
  torches: [
    { x: 280, y: FW_FLOOR - 110, phase: 0.2 },
    { x: 1020, y: FW_FLOOR - 110, phase: 1.5 },
    { x: 2040, y: 945 - 110, phase: 2.7 },
    { x: 3180, y: FW_FLOOR - 110, phase: 0.9 },
    { x: 3820, y: FW_FLOOR - 110, phase: 2.1 },
    { x: 840, y: FW1_SUB1 - 90, phase: 1.3 },
    { x: 2260, y: FW1_SUB1 - 90, phase: 2.8 },
    { x: 1520, y: FW1_SUB2 - 90, phase: 0.6 },
  ],
  interactables: [
    { id: 'fw1-brazier', kind: 'brazier', x: 410, y: FW_FLOOR, label: 'Blue-Flame Hearth (+2 MP)', used: false },
    { id: 'fw1-chest', kind: 'chest', x: 1750, y: 265, label: 'Aurora Watch-Belfry Chest (+Potion & Shards)', used: false },
    { id: 'fw1-altar', kind: 'upgrade_altar', x: 2060, y: 945, label: 'Ice-Rune Pillar (Choose 1 of 3)', used: false },
    { id: 'fw1-fountain', kind: 'fountain', x: 2380, y: FW1_SUB1, label: 'Thermal Melt-Pool (+2 HP / +2 MP)', used: false },
    { id: 'fw1-tchest', kind: 'chest', x: 1520, y: FW1_SUB2, label: 'Glacier Vault Stash (+Potion & Shards)', used: false },
    { id: 'fw1-door', kind: 'exit_door', x: 4440, y: FW_FLOOR, label: 'Enter the Permafrost Bell-Tower', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'fw1-h1', x: 860, y: FW_FLOOR, w: 64, h: 120, kind: 'alcove' },
    { id: 'fw1-h2', x: 2140, y: 945, w: 64, h: 120, kind: 'alcove' },
    { id: 'fw1-h3', x: 2560, y: FW1_SUB1, w: 64, h: 110, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'abyss_icicle_stalker', x: 840, y: FW_FLOOR, facing: -1, patrolRadius: 170 },
        { type: 'abyss_belfry_wraith', x: 1320, y: 535, facing: -1, patrolRadius: 185 },
        { type: 'abyss_glacier_halberdier', x: 1480, y: FW_FLOOR, facing: -1, patrolRadius: 165 },
        { type: 'abyss_aurora_acolyte', x: 1770, y: 225, facing: -1, patrolRadius: 195 },
        { type: 'abyss_belfry_wraith', x: 2090, y: 565, facing: -1, patrolRadius: 160 },
        { type: 'abyss_icicle_stalker', x: 2540, y: FW_FLOOR, facing: -1, patrolRadius: 175 },
        { type: 'abyss_glacier_halberdier', x: 3080, y: FW_FLOOR, facing: -1, patrolRadius: 160 },
        { type: 'abyss_glacier_halberdier', x: 2180, y: FW1_SUB1, facing: -1, patrolRadius: 180 },
        { type: 'abyss_icicle_stalker', x: 1480, y: FW1_SUB2, facing: -1, patrolRadius: 210 },
        { type: 'boss_abyss_warden_captain', x: 3960, y: FW_FLOOR, facing: -1, patrolRadius: 360, customName: 'Warden-Captain Haldor · Belfry Halberdier', customHp: 22, isBigBoss: false },
      ],
      0,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 2 · ROOM 2/4: PERMAFROST BELL-TOWER
// ────────────────────────────────────────────────────────────────────────────
const FW2_W = 4600;
const FW2_SUB1 = 1295;
const FW2_SUB2 = 1540;
const FW2_STAGE: StageDef = {
  index: 1,
  roomNumber: 2,
  raidId: 'frostwarden_abyss',
  environment: 'frost_abyss',
  name: 'Room 2/4 · Permafrost Bell-Tower',
  bossName: 'Cryo-Seer Isolde · Permafrost Matron',
  worldWidth: FW2_W,
  worldHeight: FW_H,
  floorY: FW_FLOOR,
  bossZoneStartX: 3500,
  exitDoorX: 4480,
  theme: FROST_THEME_B,
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: FW_H, style: 'pillar' },
    { id: 'wall-right', x: FW2_W, y: 0, w: 40, h: FW_H, style: 'pillar' },

    // ── STEPPED CAMPANILE STAIRCASE DECKS (1000 -> 915 -> 830 -> 915 -> 1000) ──
    { id: 'fw2-m1', x: 0, y: FW_FLOOR, w: 620, h: 120, style: 'frost_bell_deck' },
    { id: 'fw2-gr1', x: 620, y: FW_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw2-st1', x: 750, y: 915, w: 540, h: 205, style: 'frost_ice_stair' },
    { id: 'fw2-st2', x: 1290, y: 830, w: 620, h: 290, style: 'frost_bell_deck' },
    { id: 'fw2-gr2', x: 1910, y: 830, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw2-st3', x: 2040, y: 915, w: 580, h: 205, style: 'frost_ice_stair' },
    { id: 'fw2-sl1', x: 2620, y: FW_FLOOR, w: 320, h: 120, style: 'frost_glacier_slide' },
    { id: 'fw2-gr3', x: 2940, y: FW_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw2-m2', x: 3070, y: FW_FLOOR, w: 430, h: 120, style: 'frost_bell_deck' },
    { id: 'fw2-boss', x: 3500, y: FW_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER TWIN BELL-TOWER SPIRE SHAFTS & GRAND CHIME BELFRY (y = 235..660) ──
    { id: 'fw2-gale1', x: 470, y: FW_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw2-bd1', x: 620, y: 650, w: 340, h: 22, oneWay: true, style: 'frost_bell_deck' },
    { id: 'fw2-fi1', x: 1020, y: 500, w: 230, h: 18, oneWay: true, crumbling: true, style: 'frost_fragile_icicle' },
    { id: 'fw2-gale2', x: 1520, y: 808, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw2-rb1', x: 1350, y: 450, w: 420, h: 24, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw2-gale3', x: 1640, y: 428, w: 104, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw2-hi1', x: 1180, y: 235, w: 720, h: 26, oneWay: true, style: 'frost_bell_deck' },
    { id: 'fw2-fi2', x: 1960, y: 395, w: 250, h: 18, oneWay: true, crumbling: true, style: 'frost_fragile_icicle' },
    { id: 'fw2-br1', x: 2260, y: 540, w: 380, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw2-cat1', x: 2420, y: 893, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'frost_catapult_ramp' },
    { id: 'fw2-bd2', x: 2780, y: 630, w: 340, h: 22, oneWay: true, style: 'frost_bell_deck' },
    { id: 'fw2-boss-b1', x: 3680, y: 710, w: 250, h: 22, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw2-boss-b2', x: 4120, y: 710, w: 250, h: 22, oneWay: true, style: 'frost_stained_bridge' },

    // ── LOWER LAYER 1 · SUB-ICE BELL-FOUNDRY CATACOMB (y = 1295) ──
    { id: 'fw2-sub-wL', x: 480, y: FW_FLOOR + 115, w: 46, h: 660, style: 'pillar' },
    { id: 'fw2-sub-wR', x: 3200, y: FW_FLOOR + 115, w: 46, h: 660, style: 'pillar' },
    { id: 'fw2-s1a', x: 526, y: FW2_SUB1, w: 560, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw2-sgr1', x: 1086, y: FW2_SUB1, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw2-sac1', x: 1216, y: FW2_SUB1, w: 420, h: 42, conveyorDir: 1, style: 'frost_aurora_conduit' },
    { id: 'fw2-s1b', x: 1636, y: FW2_SUB1, w: 440, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw2-sgr2', x: 2076, y: FW2_SUB1, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw2-sac2', x: 2206, y: FW2_SUB1, w: 440, h: 42, conveyorDir: -1, style: 'frost_aurora_conduit' },
    { id: 'fw2-s1c', x: 2646, y: FW2_SUB1, w: 554, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw2-sgale1', x: 635, y: FW2_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw2-sgale2', x: 2955, y: FW2_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },

    // ── LOWER LAYER 2 · DEEP FROZEN CLAPPER VAULT (y = 1540) ──
    { id: 'fw2-d1', x: 526, y: FW2_SUB2, w: 2674, h: 380, style: 'frost_crypt_slab' },
    { id: 'fw2-dgale1', x: 1096, y: FW2_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw2-dgale2', x: 2086, y: FW2_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
  ],
  torches: [
    { x: 300, y: FW_FLOOR - 110, phase: 0.4 },
    { x: 1020, y: 915 - 110, phase: 1.8 },
    { x: 1620, y: 830 - 110, phase: 2.9 },
    { x: 2320, y: 915 - 110, phase: 0.7 },
    { x: 3860, y: FW_FLOOR - 110, phase: 1.9 },
    { x: 1840, y: FW2_SUB1 - 90, phase: 1.1 },
    { x: 1600, y: FW2_SUB2 - 90, phase: 2.4 },
  ],
  interactables: [
    { id: 'fw2-brazier', kind: 'brazier', x: 360, y: FW_FLOOR, label: 'Blue-Flame Hearth (+2 MP)', used: false },
    { id: 'fw2-chest', kind: 'chest', x: 1540, y: 235, label: 'Grand Chime Belfry Chest (+Potion & Shards)', used: false },
    { id: 'fw2-altar', kind: 'upgrade_altar', x: 1640, y: 830, label: 'Aurora Obelisk (Choose 1 of 3)', used: false },
    { id: 'fw2-fountain', kind: 'fountain', x: 1840, y: FW2_SUB1, label: 'Thermal Melt-Pool (+2 HP / +2 MP)', used: false },
    { id: 'fw2-tchest', kind: 'chest', x: 1600, y: FW2_SUB2, label: 'Sub-Ice Clapper Vault (+Potion & Shards)', used: false },
    { id: 'fw2-door', kind: 'exit_door', x: 4480, y: FW_FLOOR, label: 'Cross the Frozen Battlement Bridges', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'fw2-h1', x: 960, y: 915, w: 64, h: 120, kind: 'alcove' },
    { id: 'fw2-h2', x: 2260, y: 915, w: 64, h: 120, kind: 'alcove' },
    { id: 'fw2-h3', x: 840, y: FW2_SUB1, w: 64, h: 110, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'abyss_glacier_halberdier', x: 940, y: 915, facing: -1, patrolRadius: 165 },
        { type: 'abyss_belfry_wraith', x: 1120, y: 460, facing: -1, patrolRadius: 185 },
        { type: 'abyss_aurora_acolyte', x: 1560, y: 405, facing: -1, patrolRadius: 180 },
        { type: 'abyss_belfry_wraith', x: 1520, y: 195, facing: -1, patrolRadius: 210 },
        { type: 'abyss_icicle_stalker', x: 1760, y: 830, facing: -1, patrolRadius: 175 },
        { type: 'abyss_aurora_acolyte', x: 2420, y: 495, facing: -1, patrolRadius: 185 },
        { type: 'abyss_glacier_halberdier', x: 2740, y: FW_FLOOR, facing: -1, patrolRadius: 165 },
        { type: 'abyss_belfry_wraith', x: 2940, y: 580, facing: -1, patrolRadius: 180 },
        { type: 'abyss_aurora_acolyte', x: 1850, y: FW2_SUB1 - 110, facing: -1, patrolRadius: 175 },
        { type: 'abyss_glacier_halberdier', x: 1640, y: FW2_SUB2, facing: -1, patrolRadius: 195 },
        { type: 'boss_abyss_bell_matron', x: 4000, y: FW_FLOOR - 140, facing: -1, patrolRadius: 360, customName: 'Cryo-Seer Isolde · Permafrost Matron', customHp: 25, isBigBoss: false },
      ],
      0,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 3 · ROOM 3/4: FROZEN BATTLEMENT BRIDGES (CHASM-SPANNING VIADUCT)
// ────────────────────────────────────────────────────────────────────────────
const FW3_W = 4640;
const FW3_SUB1 = 1275;
const FW3_SUB2 = 1525;
const FW3_STAGE: StageDef = {
  index: 2,
  roomNumber: 3,
  raidId: 'frostwarden_abyss',
  environment: 'frost_abyss',
  name: 'Room 3/4 · Frozen Battlement Bridges',
  bossName: 'Rime-Forged Behemoth · Bridge-Titan',
  worldWidth: FW3_W,
  worldHeight: FW_H,
  floorY: FW_FLOOR,
  bossZoneStartX: 3540,
  exitDoorX: 4520,
  theme: FROST_THEME_A,
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: FW_H, style: 'pillar' },
    { id: 'wall-right', x: FW3_W, y: 0, w: 40, h: FW_H, style: 'pillar' },

    // ── BROKEN CHASM-VIADUCT MAIN SPANS (Open drops fall safely to Bridge Undercroft!) ──
    { id: 'fw3-m1', x: 0, y: FW_FLOOR, w: 580, h: 120, style: 'frost_glacier_wall' },
    { id: 'fw3-sl1', x: 580, y: FW_FLOOR, w: 320, h: 24, oneWay: true, style: 'frost_glacier_slide' },
    { id: 'fw3-fi1', x: 960, y: FW_FLOOR, w: 240, h: 20, oneWay: true, crumbling: true, style: 'frost_fragile_icicle' },
    { id: 'fw3-m2', x: 1260, y: FW_FLOOR, w: 440, h: 120, style: 'frost_glacier_wall' },
    { id: 'fw3-cat1', x: 1560, y: FW_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'frost_catapult_ramp' },
    { id: 'fw3-brM', x: 1840, y: 945, w: 380, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw3-fi2', x: 2290, y: FW_FLOOR, w: 250, h: 20, oneWay: true, crumbling: true, style: 'frost_fragile_icicle' },
    { id: 'fw3-sl2', x: 2610, y: FW_FLOOR, w: 340, h: 24, oneWay: true, style: 'frost_glacier_slide' },
    { id: 'fw3-m3', x: 3020, y: FW_FLOOR, w: 520, h: 120, style: 'frost_glacier_wall' },
    { id: 'fw3-boss', x: 3540, y: FW_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER SKY-VIADUCT ARCHES & HIGH AURORA SPAN (y = 255..740) ──
    { id: 'fw3-gale1', x: 430, y: FW_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw3-br1', x: 610, y: 720, w: 360, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw3-ac1', x: 1060, y: 520, w: 420, h: 22, oneWay: true, conveyorDir: 1, style: 'frost_aurora_conduit' },
    { id: 'fw3-gale2', x: 1380, y: FW_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw3-hi1', x: 1580, y: 255, w: 560, h: 26, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw3-rb1', x: 2150, y: 495, w: 380, h: 24, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw3-fi3', x: 2600, y: 555, w: 230, h: 18, oneWay: true, crumbling: true, style: 'frost_fragile_icicle' },
    { id: 'fw3-br2', x: 2900, y: 690, w: 340, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw3-gale3', x: 3140, y: FW_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw3-boss-b1', x: 3720, y: 715, w: 250, h: 22, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw3-boss-b2', x: 4160, y: 715, w: 250, h: 22, oneWay: true, style: 'frost_rune_balcony' },

    // ── LOWER LAYER 1 · GLACIER BRIDGE UNDERCROFT (y = 1275) ──
    { id: 'fw3-sub-wL', x: 440, y: FW_FLOOR + 115, w: 46, h: 660, style: 'pillar' },
    { id: 'fw3-sub-wR', x: 3240, y: FW_FLOOR + 115, w: 46, h: 660, style: 'pillar' },
    { id: 'fw3-s1a', x: 486, y: FW3_SUB1, w: 680, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw3-sgr1', x: 1166, y: FW3_SUB1, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw3-sac1', x: 1296, y: FW3_SUB1, w: 720, h: 42, conveyorDir: 1, style: 'frost_aurora_conduit' },
    { id: 'fw3-sgr2', x: 2016, y: FW3_SUB1, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw3-s1b', x: 2146, y: FW3_SUB1, w: 1094, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw3-sgale1', x: 980, y: FW3_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw3-sgale2', x: 2340, y: FW3_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw3-sgale3', x: 2940, y: FW3_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },

    // ── LOWER LAYER 2 · ABYSSAL ICE-FISSURE CAVERN (y = 1525) ──
    { id: 'fw3-d1', x: 486, y: FW3_SUB2, w: 2754, h: 395, style: 'frost_crypt_slab' },
    { id: 'fw3-dsl1', x: 1360, y: FW3_SUB2 - 14, w: 540, h: 14, oneWay: true, style: 'frost_glacier_slide' },
    { id: 'fw3-dgale1', x: 1176, y: FW3_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw3-dgale2', x: 2026, y: FW3_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
  ],
  torches: [
    { x: 260, y: FW_FLOOR - 110, phase: 0.3 },
    { x: 1460, y: FW_FLOOR - 110, phase: 1.6 },
    { x: 2030, y: 945 - 110, phase: 2.5 },
    { x: 3260, y: FW_FLOOR - 110, phase: 1.1 },
    { x: 3920, y: FW_FLOOR - 110, phase: 2.3 },
    { x: 1620, y: FW3_SUB1 - 90, phase: 0.9 },
    { x: 1650, y: FW3_SUB2 - 90, phase: 2.2 },
  ],
  interactables: [
    { id: 'fw3-brazier', kind: 'brazier', x: 320, y: FW_FLOOR, label: 'Blue-Flame Hearth (+2 MP)', used: false },
    { id: 'fw3-chest', kind: 'chest', x: 1860, y: 255, label: 'High Aurora Viaduct Coffer (+Potion & Shards)', used: false },
    { id: 'fw3-altar', kind: 'upgrade_altar', x: 2020, y: 945, label: 'Warden Oathstone (Choose 1 of 3)', used: false },
    { id: 'fw3-fountain', kind: 'fountain', x: 2620, y: FW3_SUB1, label: 'Thermal Melt-Pool (+2 HP / +2 MP)', used: false },
    { id: 'fw3-tchest', kind: 'chest', x: 1640, y: FW3_SUB2, label: 'Abyssal Ice-Fissure Cache (+Potion & Shards)', used: false },
    { id: 'fw3-door', kind: 'exit_door', x: 4520, y: FW_FLOOR, label: 'Ascend to the Hall of Frozen Kings', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'fw3-h1', x: 1360, y: FW_FLOOR, w: 64, h: 120, kind: 'alcove' },
    { id: 'fw3-h2', x: 3180, y: FW_FLOOR, w: 64, h: 120, kind: 'alcove' },
    { id: 'fw3-h3', x: 760, y: FW3_SUB1, w: 64, h: 110, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'abyss_icicle_stalker', x: 740, y: FW_FLOOR, facing: -1, patrolRadius: 170 },
        { type: 'abyss_aurora_acolyte', x: 1220, y: 475, facing: -1, patrolRadius: 185 },
        { type: 'abyss_glacier_halberdier', x: 1460, y: FW_FLOOR, facing: -1, patrolRadius: 165 },
        { type: 'abyss_belfry_wraith', x: 1840, y: 215, facing: -1, patrolRadius: 195 },
        { type: 'abyss_aurora_acolyte', x: 2320, y: 455, facing: -1, patrolRadius: 165 },
        { type: 'abyss_icicle_stalker', x: 2740, y: FW_FLOOR, facing: -1, patrolRadius: 175 },
        { type: 'abyss_belfry_wraith', x: 3040, y: 640, facing: -1, patrolRadius: 185 },
        { type: 'abyss_glacier_halberdier', x: 1620, y: FW3_SUB1, facing: -1, patrolRadius: 185 },
        { type: 'abyss_icicle_stalker', x: 1660, y: FW3_SUB2, facing: -1, patrolRadius: 210 },
        { type: 'boss_abyss_rime_colossus', x: 4040, y: FW_FLOOR, facing: -1, patrolRadius: 360, customName: 'Rime-Forged Behemoth · Bridge-Titan', customHp: 29, isBigBoss: false },
      ],
      0,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 4 · ROOM 4/4: HALL OF FROZEN KINGS (SOVEREIGN MARBLE NAVE)
// ────────────────────────────────────────────────────────────────────────────
const FW4_W = 4680;
const FW4_SUB1 = 1295;
const FW4_SUB2 = 1535;
const FW4_STAGE: StageDef = {
  index: 3,
  roomNumber: 4,
  raidId: 'frostwarden_abyss',
  environment: 'frost_abyss',
  name: 'Room 4/4 · Hall of Frozen Kings',
  bossName: 'Seraphine Frost-Blade · Sovereign Duelist',
  worldWidth: FW4_W,
  worldHeight: FW_H,
  floorY: FW_FLOOR,
  bossZoneStartX: 3580,
  exitDoorX: 4560,
  theme: FROST_THEME_B,
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: FW_H, style: 'pillar' },
    { id: 'wall-right', x: FW4_W, y: 0, w: 40, h: FW_H, style: 'pillar' },

    // ── REGAL STEPPED SOVEREIGN GLACIER-MARBLE NAVE (1000 -> 920 -> 840 -> 920 -> 1000) ──
    { id: 'fw4-m1', x: 0, y: FW_FLOOR, w: 620, h: 120, style: 'frost_throne_marble' },
    { id: 'fw4-gr1', x: 620, y: FW_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw4-t1', x: 750, y: 920, w: 580, h: 200, style: 'frost_throne_marble' },
    { id: 'fw4-t2', x: 1330, y: 840, w: 660, h: 280, style: 'frost_throne_marble' },
    { id: 'fw4-sl1', x: 1450, y: 826, w: 420, h: 14, oneWay: true, style: 'frost_glacier_slide' },
    { id: 'fw4-gr2', x: 1990, y: 840, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw4-t3', x: 2120, y: 920, w: 580, h: 200, style: 'frost_throne_marble' },
    { id: 'fw4-ac1', x: 2700, y: FW_FLOOR, w: 320, h: 120, conveyorDir: 1, style: 'frost_aurora_conduit' },
    { id: 'fw4-gr3', x: 3020, y: FW_FLOOR, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw4-m2', x: 3150, y: FW_FLOOR, w: 430, h: 120, style: 'frost_throne_marble' },
    { id: 'fw4-boss', x: 3580, y: FW_FLOOR, w: 1100, h: 145, style: 'boss_floor' },

    // ── UPPER ROYAL TRIFORIUM & CROWNED SPIRE GALLERY (y = 245..690) ──
    { id: 'fw4-gale1', x: 460, y: FW_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw4-rb1', x: 640, y: 680, w: 340, h: 22, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw4-br1', x: 1060, y: 495, w: 360, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw4-gale2', x: 1620, y: 818, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw4-hi1', x: 1490, y: 245, w: 620, h: 26, oneWay: true, style: 'frost_throne_marble' },
    { id: 'fw4-fi1', x: 2170, y: 435, w: 240, h: 18, oneWay: true, crumbling: true, style: 'frost_fragile_icicle' },
    { id: 'fw4-br2', x: 2480, y: 505, w: 380, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw4-cat1', x: 2440, y: 898, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'frost_catapult_ramp' },
    { id: 'fw4-rb2', x: 2940, y: 690, w: 340, h: 22, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw4-gale3', x: 3250, y: FW_FLOOR - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw4-boss-b1', x: 3760, y: 715, w: 250, h: 22, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw4-boss-b2', x: 4200, y: 715, w: 250, h: 22, oneWay: true, style: 'frost_rune_balcony' },

    // ── LOWER LAYER 1 · ROYAL MAUSOLEUM CLOISTER (y = 1295) ──
    { id: 'fw4-sub-wL', x: 480, y: FW_FLOOR + 115, w: 46, h: 660, style: 'pillar' },
    { id: 'fw4-sub-wR', x: 3260, y: FW_FLOOR + 115, w: 46, h: 660, style: 'pillar' },
    { id: 'fw4-s1a', x: 526, y: FW4_SUB1, w: 620, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw4-sgr1', x: 1146, y: FW4_SUB1, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw4-ssl1', x: 1276, y: FW4_SUB1, w: 720, h: 42, style: 'frost_glacier_slide' },
    { id: 'fw4-sgr2', x: 1996, y: FW4_SUB1, w: 130, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw4-s1b', x: 2126, y: FW4_SUB1, w: 1134, h: 42, style: 'frost_crypt_slab' },
    { id: 'fw4-sgale1', x: 635, y: FW4_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw4-sgale2', x: 3035, y: FW4_SUB1 - 22, w: 108, h: 22, oneWay: true, style: 'frost_gale_spire' },

    // ── LOWER LAYER 2 · DEEP KINGS' PERMAFROST RELIQUARY (y = 1535) ──
    { id: 'fw4-d1', x: 526, y: FW4_SUB2, w: 2734, h: 385, style: 'frost_crypt_slab' },
    { id: 'fw4-dgale1', x: 1156, y: FW4_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw4-dgale2', x: 2006, y: FW4_SUB2 - 22, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
  ],
  torches: [
    { x: 280, y: FW_FLOOR - 110, phase: 0.2 },
    { x: 1020, y: 920 - 110, phase: 1.5 },
    { x: 1660, y: 840 - 110, phase: 2.7 },
    { x: 2420, y: 920 - 110, phase: 0.9 },
    { x: 3960, y: FW_FLOOR - 110, phase: 2.1 },
    { x: 1620, y: FW4_SUB1 - 90, phase: 1.2 },
    { x: 1620, y: FW4_SUB2 - 90, phase: 2.6 },
  ],
  interactables: [
    { id: 'fw4-brazier', kind: 'brazier', x: 360, y: FW_FLOOR, label: 'Blue-Flame Hearth (+2 MP)', used: false },
    { id: 'fw4-chest', kind: 'chest', x: 1800, y: 245, label: 'Crowned Spire Gallery Chest (+Potion & Shards)', used: false },
    { id: 'fw4-altar', kind: 'upgrade_altar', x: 1700, y: 840, label: 'Glacier Crest Shrine (Choose 1 of 3)', used: false },
    { id: 'fw4-fountain', kind: 'fountain', x: 2540, y: FW4_SUB1, label: 'Thermal Melt-Pool (+2 HP / +2 MP)', used: false },
    { id: 'fw4-tchest', kind: 'chest', x: 1620, y: FW4_SUB2, label: "Kings' Permafrost Reliquary (+Potion & Shards)", used: false },
    { id: 'fw4-door', kind: 'exit_door', x: 4560, y: FW_FLOOR, label: 'Confront High Warden Borealis', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'fw4-h1', x: 960, y: 920, w: 64, h: 120, kind: 'alcove' },
    { id: 'fw4-h2', x: 2320, y: 920, w: 64, h: 120, kind: 'alcove' },
    { id: 'fw4-h3', x: 860, y: FW4_SUB1, w: 64, h: 110, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        { type: 'abyss_glacier_halberdier', x: 940, y: 920, facing: -1, patrolRadius: 170 },
        { type: 'abyss_aurora_acolyte', x: 1240, y: 455, facing: -1, patrolRadius: 190 },
        { type: 'abyss_icicle_stalker', x: 1660, y: 840, facing: -1, patrolRadius: 180 },
        { type: 'abyss_belfry_wraith', x: 1780, y: 205, facing: -1, patrolRadius: 210 },
        { type: 'abyss_aurora_acolyte', x: 2260, y: 460, facing: -1, patrolRadius: 185 },
        { type: 'abyss_glacier_halberdier', x: 2340, y: 920, facing: -1, patrolRadius: 165 },
        { type: 'abyss_belfry_wraith', x: 2680, y: 465, facing: -1, patrolRadius: 190 },
        { type: 'abyss_glacier_halberdier', x: 3260, y: FW_FLOOR, facing: -1, patrolRadius: 170 },
        { type: 'abyss_aurora_acolyte', x: 1680, y: FW4_SUB1 - 110, facing: -1, patrolRadius: 185 },
        { type: 'abyss_icicle_stalker', x: 1640, y: FW4_SUB2, facing: -1, patrolRadius: 200 },
        { type: 'boss_abyss_frostblade', x: 4080, y: FW_FLOOR, facing: -1, patrolRadius: 360, customName: 'Seraphine Frost-Blade · Sovereign Duelist', customHp: 31, isBigBoss: false },
      ],
      0,
      m,
      f
    ),
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 5 · FINAL BOSS: SUMMIT OF FROSTWARDEN CITADEL (3-TIER BOREALIS CATHEDRAL)
// ────────────────────────────────────────────────────────────────────────────
const FW5_W = 2280;
const FW5_H = 1840;
const FW5_STAGE: StageDef = {
  index: 4,
  roomNumber: 5,
  raidId: 'frostwarden_abyss',
  environment: 'frost_abyss',
  name: 'Final Boss · Summit of Frostwarden Citadel',
  bossName: 'High Warden Borealis · Sovereign of the Abyss',
  isBigBossRoom: true,
  worldWidth: FW5_W,
  worldHeight: FW5_H,
  floorY: FW_FLOOR,
  bossZoneStartX: 0,
  exitDoorX: 2150,
  theme: FROST_THEME_A,
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: FW5_H, style: 'pillar' },
    { id: 'wall-right', x: FW5_W, y: 0, w: 40, h: FW5_H, style: 'pillar' },

    // ── MAIN SOVEREIGN SUMMIT FLOOR (Center Mirror-Ice Runway, Twin Crypt-Hatches & Wing Catapults) ──
    { id: 'fw5-f1', x: 0, y: FW_FLOOR, w: 560, h: 120, style: 'boss_floor' },
    { id: 'fw5-gr1', x: 560, y: FW_FLOOR, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw5-f2', x: 700, y: FW_FLOOR, w: 880, h: 120, style: 'boss_floor' },
    { id: 'fw5-slideC', x: 860, y: FW_FLOOR - 14, w: 560, h: 14, oneWay: true, style: 'frost_glacier_slide' },
    { id: 'fw5-gr2', x: 1580, y: FW_FLOOR, w: 140, h: 20, oneWay: true, style: 'grate' },
    { id: 'fw5-f3', x: 1720, y: FW_FLOOR, w: 560, h: 120, style: 'boss_floor' },
    { id: 'fw5-catL', x: 170, y: FW_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: 1, style: 'frost_catapult_ramp' },
    { id: 'fw5-catR', x: 1998, y: FW_FLOOR - 22, w: 112, h: 22, oneWay: true, conveyorDir: -1, style: 'frost_catapult_ramp' },

    // ── UPPER 2-TIER AURORA CROWN GALLERIES & BOREALIS SPIRE APEX (y = 355..735) ──
    { id: 'fw5-p1', x: 300, y: 735, w: 290, h: 24, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw5-p2', x: 960, y: 635, w: 360, h: 24, oneWay: true, style: 'frost_stained_bridge' },
    { id: 'fw5-p3', x: 1690, y: 735, w: 290, h: 24, oneWay: true, style: 'frost_rune_balcony' },
    { id: 'fw5-galeL', x: 655, y: 500, w: 116, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw5-galeR', x: 1509, y: 500, w: 116, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw5-hi', x: 900, y: 355, w: 480, h: 26, oneWay: true, style: 'frost_throne_marble' },
    { id: 'fw5-galeM', x: 1084, y: FW_FLOOR - 22, w: 112, h: 22, oneWay: true, style: 'frost_gale_spire' },

    // ── LOWER SUB-GLACIER CRYO-RELIQUARY UNDERDECK (y = 1340) ──
    { id: 'fw5-sub-wL', x: 380, y: FW_FLOOR + 115, w: 46, h: 480, style: 'pillar' },
    { id: 'fw5-sub-wR', x: 1854, y: FW_FLOOR + 115, w: 46, h: 480, style: 'pillar' },
    { id: 'fw5-sub1', x: 426, y: 1340, w: 475, h: 240, style: 'frost_crypt_slab' },
    { id: 'fw5-sub-ac', x: 901, y: 1340, w: 478, h: 240, conveyorDir: 1, style: 'frost_aurora_conduit' },
    { id: 'fw5-sub2', x: 1379, y: 1340, w: 475, h: 240, style: 'frost_crypt_slab' },
    { id: 'fw5-sgale1', x: 575, y: 1318, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
    { id: 'fw5-sgale2', x: 1595, y: 1318, w: 110, h: 22, oneWay: true, style: 'frost_gale_spire' },
  ],
  torches: [
    { x: 240, y: FW_FLOOR - 115, phase: 0.3 },
    { x: 780, y: FW_FLOOR - 115, phase: 1.7 },
    { x: 1500, y: FW_FLOOR - 115, phase: 2.9 },
    { x: 2040, y: FW_FLOOR - 115, phase: 1.2 },
    { x: 1140, y: 1245, phase: 0.8 },
  ],
  interactables: [
    { id: 'fw5-door', kind: 'exit_door', x: 2150, y: FW_FLOOR, label: 'Claim Crown of the Glacial Abyss & Return to Camp', used: false, locked: true },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [{ type: 'boss_abyss_borealis', x: 1520, y: FW_FLOOR, facing: -1, patrolRadius: 560, customName: 'High Warden Borealis · Sovereign of the Abyss', customHp: 46, isBigBoss: true }],
      0,
      m,
      f
    ),
};

export const FROSTWARDEN_ABYSS_RAID_ROOMS: StageDef[] = [
  FW1_STAGE,
  FW2_STAGE,
  FW3_STAGE,
  FW4_STAGE,
  FW5_STAGE,
];

// ============================================================================
// 16. IRONHORN BLOODLANDS (Barbaric Nation) — 5 RADICALLY UNIQUE CLAN GROUNDS
// ============================================================================
const IRONHORN_STEPPE_THEME: StageTheme = {
  skyTop: '#1b0807',
  skyBottom: '#4a1610',
  moonColor: '#fde68a',
  parallaxColor: '#2d0f0c',
  archColor: 'rgba(254, 243, 199, 0.42)',
  windowColor: 'rgba(249, 115, 22, 0.5)',
  stoneFill: '#3b1d14',
  stoneTop: '#d97706',
  bossFloorTop: '#dc2626',
};

const IRONHORN_CANYON_THEME: StageTheme = {
  skyTop: '#1e0e08',
  skyBottom: '#5b2511',
  moonColor: '#fdba74',
  parallaxColor: '#36150a',
  archColor: 'rgba(251, 191, 36, 0.42)',
  windowColor: 'rgba(245, 158, 11, 0.5)',
  stoneFill: '#451f12',
  stoneTop: '#f59e0b',
  bossFloorTop: '#ea580c',
};

const IRONHORN_FORGE_THEME: StageTheme = {
  skyTop: '#140807',
  skyBottom: '#3f120b',
  moonColor: '#fbbf24',
  parallaxColor: '#260b08',
  archColor: 'rgba(249, 115, 22, 0.46)',
  windowColor: 'rgba(251, 146, 60, 0.55)',
  stoneFill: '#291512',
  stoneTop: '#f97316',
  bossFloorTop: '#ef4444',
};

const IRONHORN_CITADEL_THEME: StageTheme = {
  skyTop: '#120509',
  skyBottom: '#3c0c14',
  moonColor: '#f87171',
  parallaxColor: '#260910',
  archColor: 'rgba(254, 226, 226, 0.4)',
  windowColor: 'rgba(239, 68, 68, 0.52)',
  stoneFill: '#331416',
  stoneTop: '#e11d48',
  bossFloorTop: '#dc2626',
};

const IRONHORN_RING_THEME: StageTheme = {
  skyTop: '#0e0406',
  skyBottom: '#450f0d',
  moonColor: '#fde047',
  parallaxColor: '#24080a',
  archColor: 'rgba(253, 224, 71, 0.46)',
  windowColor: 'rgba(249, 115, 22, 0.6)',
  stoneFill: '#2b1210',
  stoneTop: '#fbbf24',
  bossFloorTop: '#ef4444',
};

export const BARBARIC_RAID_ROOMS: StageDef[] = [
  // ==========================================================================
  // ROOM 1/4 · RED-EARTH STEPPE & MAMMOTH-TUSK GATE (6200 x 1540, floorY 940)
  // High-Complexity Multi-Route Layout:
  //   • West Cliffside Outpost Ridge (y=560 -> y=385) overlooking Border Ravine
  //   • 2-Tier Border Ravine + Hidden Beast-Skull Grotto (y=1295) behind secret wall
  //   • Mammoth Ribcage War-Camp with 3-Layer Wolf-Den Catacombs (y=1125 & y=1340)
  //     AND Twin-Tower Bone-Watchtower Skyway (y=195..350) with crumbling rope span
  //   • Pre-Boss Tusk Bastion Gatehouse (x=4200..5080) with overhead ambush deck!
  // ==========================================================================
  {
    index: 0,
    roomNumber: 1,
    raidId: 'barbaric_nation',
    environment: 'barbaric',
    name: 'Room 1/4 · Red-Earth Steppe & Mammoth-Tusk Gate',
    bossName: 'Skarr Blood-Axe · Steppe Champion',
    worldWidth: 6200,
    worldHeight: 1540,
    floorY: 940,
    bossZoneStartX: 5080,
    exitDoorX: 6070,
    theme: IRONHORN_STEPPE_THEME,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1540, style: 'pillar' },
      { id: 'wall-right', x: 6200, y: 0, w: 40, h: 1540, style: 'pillar' },

      // --- WEST STEPPE RIDGE & HIGH CLIFFSIDE OUTPOST (x=0..1120) ---
      { id: 'bn1-w1', x: 0, y: 940, w: 1120, h: 600, style: 'stone' },
      { id: 'bn1-w-ramp1', x: 280, y: 825, w: 220, h: 20, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-w-draft1', x: 560, y: 710, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn1-w-drum', x: 185, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn1-w-outpost1', x: 130, y: 565, w: 300, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-w-outpost2', x: 490, y: 425, w: 340, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-w-skybr', x: 890, y: 465, w: 240, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn1-w-pier', x: 980, y: 770, w: 82, h: 170, style: 'palisade' },

      // --- 2-TIER BORDER RAVINE & SECRET BEAST-SKULL GROTTO (x=1120..1920) ---
      { id: 'bn1-rav-draft', x: 1150, y: 860, w: 290, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn1-rav-br', x: 1485, y: 895, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn1-rav-f1', x: 1120, y: 1140, w: 320, h: 400, style: 'underground' },
      { id: 'bn1-rav-gr', x: 1440, y: 1140, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn1-rav-f2', x: 1560, y: 1140, w: 360, h: 400, style: 'underground' },
      { id: 'bn1-rav-drum', x: 1770, y: 1120, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      // Deep Beast-Skull Grotto beneath Ravine (y=1315)
      { id: 'bn1-grotto-fl', x: 1140, y: 1315, w: 720, h: 225, style: 'underground' },
      { id: 'bn1-grotto-drum', x: 1458, y: 1295, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      // Mid-air Tusk Lookout & Suspended Drum above Ravine
      { id: 'bn1-rav-hi', x: 1250, y: 635, w: 350, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-rav-hiDrum', x: 1410, y: 615, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // --- MAMMOTH RIBCAGE WAR-CAMP & 3-LAYER WOLF-DEN CATACOMBS (x=1920..3560) ---
      { id: 'bn1-camp-f1', x: 1920, y: 940, w: 320, h: 600, style: 'timber' },
      { id: 'bn1-camp-gr1', x: 2240, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn1-camp-f2', x: 2360, y: 940, w: 660, h: 28, style: 'timber' },
      { id: 'bn1-camp-gr2', x: 3020, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn1-camp-f3', x: 3140, y: 940, w: 420, h: 600, style: 'timber' },

      // Interconnected Wolf-Den Tunnels (y=1125) + Deep Mammoth Bone-Catacomb (y=1340)
      { id: 'bn1-den-f1', x: 2220, y: 1125, w: 290, h: 415, style: 'underground' },
      { id: 'bn1-den-gr1', x: 2510, y: 1125, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn1-den-f2', x: 2630, y: 1125, w: 560, h: 28, style: 'underground' },
      { id: 'bn1-den-r1', x: 2255, y: 1030, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'bn1-den-r2', x: 3035, y: 1030, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'bn1-cache-fl', x: 2480, y: 1340, w: 1040, h: 200, style: 'underground' },
      { id: 'bn1-cache-dr', x: 2740, y: 1320, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn1-cache-drum1', x: 2530, y: 1320, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn1-cache-drum2', x: 3370, y: 1320, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // Twin-Tower Bone-Watchtower Skyway & Rope-Bridge Crossing (y=195..765)!
      { id: 'bn1-tw-d1', x: 1990, y: 765, w: 320, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-tw-drum1', x: 2080, y: 745, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn1-tw-d2', x: 2300, y: 545, w: 380, h: 20, oneWay: true, style: 'rafter' },
      { id: 'bn1-tw-drum2', x: 2430, y: 525, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn1-tw-d3', x: 2740, y: 655, w: 360, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn1-tw-d4', x: 3180, y: 540, w: 300, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-sky1', x: 1840, y: 315, w: 320, h: 20, oneWay: true, style: 'rafter' },
      { id: 'bn1-sky-vault', x: 2260, y: 195, w: 660, h: 24, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-sky-roof', x: 2500, y: 48, w: 420, h: 46, style: 'palisade' },
      { id: 'bn1-sky-back', x: 2880, y: 94, w: 40, h: 101, style: 'palisade' },
      { id: 'bn1-sky-rope', x: 2990, y: 275, w: 260, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn1-sky2', x: 3310, y: 240, w: 340, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-sky3', x: 3730, y: 365, w: 320, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },

      // --- EAST CRIMSON MESA GORGE & PRE-BOSS TUSK BASTION (x=3560..5080) ---
      { id: 'bn1-gorge-fl', x: 3560, y: 1185, w: 680, h: 355, style: 'underground' },
      { id: 'bn1-gorge-drumL', x: 3625, y: 1165, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn1-gorge-drumR', x: 4090, y: 1165, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn1-gorge-p1', x: 3610, y: 840, w: 230, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-gorge-br', x: 3885, y: 740, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      // Pre-Boss Stacked Tusk Bastion Gatehouse (x=4240..5080)
      { id: 'bn1-bast-fl', x: 4240, y: 940, w: 840, h: 600, style: 'stone' },
      { id: 'bn1-bast-wall', x: 4540, y: 740, w: 64, h: 200, style: 'palisade' },
      { id: 'bn1-bast-t1', x: 4240, y: 690, w: 300, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-bast-drum', x: 4320, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn1-bast-t2', x: 4610, y: 540, w: 340, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-bast-ambush', x: 4920, y: 410, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },

      // --- BOSS WING · MAMMOTH-TUSK BORDER RING (x=5080..6200) ---
      { id: 'bn1-boss', x: 5080, y: 940, w: 1120, h: 600, style: 'boss_floor' },
      { id: 'bn1-bdrum', x: 5175, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn1-bp1', x: 5280, y: 765, w: 240, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-bp2', x: 5740, y: 765, w: 240, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn1-btop', x: 5495, y: 590, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
    ],
    torches: [
      { x: 180, y: 845, phase: 0.2 },
      { x: 640, y: 345, phase: 0.8 },
      { x: 1470, y: 1060, phase: 1.8 },
      { x: 1320, y: 1245, phase: 2.3 },
      { x: 2140, y: 845, phase: 2.5 },
      { x: 2700, y: 140, phase: 0.5 },
      { x: 2840, y: 1265, phase: 3.1 },
      { x: 3890, y: 1105, phase: 1.4 },
      { x: 4780, y: 845, phase: 2.0 },
      { x: 5320, y: 835, phase: 2.1 },
      { x: 5870, y: 835, phase: 3.4 },
    ],
    interactables: [
      { id: 'bn1-brz', kind: 'brazier', x: 220, y: 940, label: 'Border Signal War-Pyre (+2 MP)', used: false },
      { id: 'bn1-outpost-chest', kind: 'chest', x: 660, y: 425, label: 'Cliffside Outpost War-Chest (+Potion & Shards)', used: false },
      { id: 'bn1-grotto-chest', kind: 'chest', x: 1240, y: 1315, label: 'Beast-Skull Grotto Hoard (+Potion & Shards)', used: false },
      { id: 'bn1-sky-chest', kind: 'chest', x: 2720, y: 195, label: 'Watchtower Chieftain Lockbox (+Potion & Shards)', used: false },
      { id: 'bn1-den-chest', kind: 'chest', x: 3180, y: 1340, label: 'Wolf-Den Bone-Cache (+Potion & Shards)', used: false },
      { id: 'bn1-gorge-brz', kind: 'brazier', x: 3890, y: 1185, label: 'Ravine Ember Brazier (+2 MP)', used: false },
      { id: 'bn1-altar', kind: 'upgrade_altar', x: 3320, y: 940, label: 'Mammoth-Tusk Totem Shrine (Choose 1 of 3)', used: false },
      { id: 'bn1-font', kind: 'fountain', x: 4960, y: 940, label: 'Blood-Mead War Cauldron (+2 HP / +2 MP)', used: false },
      { id: 'bn1-door', kind: 'exit_door', x: 6070, y: 940, label: 'March into the Canyon of Howling War-Drums', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'bn1-h1', x: 490, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'bn1-h2', x: 2680, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'bn1-h3', x: 4720, y: 940, w: 66, h: 96, kind: 'alcove' },
    ],
    customSecretWalls: [
      { id: 'bn1-sec-entry', x: 24, y: 848, w: 38, h: 92, hp: 2, rewardRelic: false, blocking: false },
      { id: 'bn1-sec-grotto', x: 1360, y: 1158, w: 42, h: 157, hp: 2, rewardRelic: true, blocking: true },
      { id: 'bn1-sec-sky', x: 2502, y: 94, w: 42, h: 101, hp: 2, rewardRelic: true, blocking: true },
      { id: 'bn1-sec-den', x: 3060, y: 1153, w: 42, h: 187, hp: 2, rewardRelic: true, blocking: true },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'blood_berserker', x: 740, y: 940, facing: -1, patrolRadius: 160 },
          { type: 'tusk_javelin', x: 280, y: 565, facing: -1, patrolRadius: 120 },
          { type: 'ironhorn_blood_hound', x: 640, y: 425, facing: -1, patrolRadius: 140 },
          { type: 'ironhorn_blood_hound', x: 1320, y: 1140, facing: -1, patrolRadius: 160 },
          { type: 'ironhorn_war_hulk', x: 1660, y: 1315, facing: -1, patrolRadius: 140 },
          { type: 'tusk_javelin', x: 1420, y: 635, facing: -1, patrolRadius: 135 },
          { type: 'war_drummer', x: 2150, y: 765, facing: -1, patrolRadius: 120 },
          { type: 'ironhorn_chain_reaver', x: 2620, y: 940, facing: -1, patrolRadius: 170 },
          { type: 'ironhorn_sky_roc', x: 2120, y: 245, facing: -1, patrolRadius: 185 },
          { type: 'ironhorn_blood_hound', x: 2740, y: 1125, facing: -1, patrolRadius: 160 },
          { type: 'ironhorn_war_hulk', x: 2880, y: 1340, facing: -1, patrolRadius: 160 },
          { type: 'tusk_javelin', x: 2910, y: 655, facing: -1, patrolRadius: 140 },
          { type: 'ironhorn_bone_shaman', x: 3500, y: 195, facing: -1, patrolRadius: 175 },
          { type: 'war_drummer', x: 3890, y: 1185, facing: -1, patrolRadius: 165 },
          { type: 'ironhorn_war_hulk', x: 4380, y: 940, facing: -1, patrolRadius: 120 },
          { type: 'ironhorn_pyre_bomber', x: 4770, y: 540, facing: -1, patrolRadius: 135 },
          { type: 'ironhorn_chain_reaver', x: 4820, y: 940, facing: -1, patrolRadius: 150 },
          { type: 'boss_ironhorn_champion', x: 5720, y: 940, facing: -1, patrolRadius: 400, customName: 'Skarr Blood-Axe · Steppe Champion', customHp: 18, isBigBoss: false },
        ],
        0,
        m,
        f
      ),
  },

  // ==========================================================================
  // ROOM 2/4 · CANYON OF THE HOWLING WAR-DRUMS (6400 x 1620, floorY 960)
  // High-Complexity Vertical Canyon Labyrinth:
  //   • 4 Red-Rock Mesas separated by 3 roaring War-Drum Chasms + Mid-Air
  //     Suspended Drum-Islands for aerial drum-to-drum sky crossing!
  //   • Sprawling Underground Shaman Echo-Cave Network (y=1370, x=1860..4220)
  //     connecting Mesa 2, Chasm 2 & Mesa 3 with secret Spirit-Mask Vault
  //   • Continuous Cliffside Totem-Walk Skyway (y=205..345) + Sub-Boss Trench!
  // ==========================================================================
  {
    index: 1,
    roomNumber: 2,
    raidId: 'barbaric_nation',
    environment: 'barbaric',
    name: 'Room 2/4 · Canyon of the Howling War-Drums',
    bossName: "Vex'kal Bone-Caller · Arch-Shaman",
    worldWidth: 6400,
    worldHeight: 1620,
    floorY: 960,
    bossZoneStartX: 5260,
    exitDoorX: 6270,
    theme: IRONHORN_CANYON_THEME,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1620, style: 'pillar' },
      { id: 'wall-right', x: 6400, y: 0, w: 40, h: 1620, style: 'pillar' },

      // --- MESA 1: CANYON RIM & DRUM OVERLOOK (x=0..960, y=960) ---
      { id: 'bn2-m1', x: 0, y: 960, w: 960, h: 660, style: 'stone' },
      { id: 'bn2-m1-drum', x: 290, y: 940, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-m1-hi', x: 440, y: 745, w: 340, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-m1-top', x: 620, y: 535, w: 300, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn2-m1-perch', x: 160, y: 455, w: 260, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },

      // --- CHASM 1: WESTERN DRUM GORGE & SUSPENDED AERIAL DRUMS (x=960..1920) ---
      { id: 'bn2-c1-fl', x: 960, y: 1190, w: 960, h: 430, style: 'underground' },
      { id: 'bn2-c1-drumL', x: 1050, y: 1170, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c1-drumC', x: 1410, y: 1170, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c1-drumR', x: 1760, y: 1170, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c1-br1', x: 1020, y: 920, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn2-c1-mid', x: 1300, y: 800, w: 280, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-c1-midDrum', x: 1398, y: 780, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c1-br2', x: 1630, y: 910, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      // Mid-air Suspended Drum-Island
      { id: 'bn2-c1-hi', x: 1150, y: 485, w: 360, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn2-c1-hiDrum', x: 1320, y: 465, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // --- MESA 2: TOTEM SPIRE PILLAR & ECHO-CAVE ENTRANCE (x=1920..2840) ---
      { id: 'bn2-m2-f1', x: 1920, y: 960, w: 330, h: 660, style: 'stone' },
      { id: 'bn2-m2-gr', x: 2250, y: 960, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn2-m2-f2', x: 2370, y: 960, w: 470, h: 660, style: 'stone' },
      { id: 'bn2-m2-tier1', x: 2010, y: 745, w: 360, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-m2-tier2', x: 2360, y: 560, w: 360, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-m2-drum', x: 2495, y: 540, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // --- SPRAWLING SHAMAN ECHO-CAVE & GREAT DRUM CANYON (x=1860..4220, cave y=1370) ---
      { id: 'bn2-c2-fl', x: 1860, y: 1370, w: 2360, h: 250, style: 'underground' },
      { id: 'bn2-c2-rung1', x: 2264, y: 1165, w: 94, h: 16, oneWay: true, style: 'bridge' },
      { id: 'bn2-c2-caveBr', x: 2580, y: 1215, w: 260, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn2-c2-drumL', x: 2940, y: 1350, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c2-drumC', x: 3320, y: 1350, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c2-drumR', x: 3710, y: 1350, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c2-drumExit', x: 4065, y: 1350, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      // Multi-tier Mid-Air Canyon Bridges over Chasm 2 (x=2840..3900)
      { id: 'bn2-c2-low', x: 2960, y: 1035, w: 340, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn2-c2-mid', x: 3360, y: 905, w: 300, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn2-c2-up1', x: 2940, y: 690, w: 310, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-c2-upDrum', x: 3050, y: 670, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c2-up2', x: 3350, y: 555, w: 340, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: -1 },

      // --- CONTINUOUS CLIFFSIDE TOTEM-WALK SKYWAY (y=205..345) ---
      { id: 'bn2-sky1', x: 1520, y: 270, w: 340, h: 20, oneWay: true, style: 'rafter' },
      { id: 'bn2-sky2', x: 1960, y: 205, w: 620, h: 24, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-sky-roof', x: 2180, y: 56, w: 400, h: 46, style: 'palisade' },
      { id: 'bn2-sky-back', x: 2540, y: 102, w: 40, h: 103, style: 'palisade' },
      { id: 'bn2-sky3', x: 2670, y: 290, w: 340, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn2-sky4', x: 3120, y: 225, w: 460, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-sky-br', x: 3650, y: 295, w: 250, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn2-sky5', x: 3970, y: 240, w: 380, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-sky6', x: 4430, y: 355, w: 340, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },

      // --- MESA 3 & EAST HOWLING CHASM (x=3900..5260) ---
      { id: 'bn2-m3-f1', x: 3900, y: 960, w: 140, h: 660, style: 'stone' },
      { id: 'bn2-m3-gr', x: 4040, y: 960, w: 130, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn2-m3-f2', x: 4170, y: 960, w: 420, h: 660, style: 'stone' },
      { id: 'bn2-m3-hi', x: 4180, y: 715, w: 320, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-c3-fl', x: 4590, y: 1215, w: 670, h: 405, style: 'underground' },
      { id: 'bn2-c3-drumL', x: 4675, y: 1195, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c3-drumR', x: 5060, y: 1195, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-c3-br', x: 4650, y: 890, w: 250, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn2-c3-up', x: 4880, y: 690, w: 300, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },

      // --- BOSS MESA · SHAMAN'S HOWLING AMPHITHEATER WITH SUB-FLOOR TRENCH (x=5260..6400) ---
      { id: 'bn2-bossL', x: 5260, y: 960, w: 460, h: 660, style: 'boss_floor' },
      { id: 'bn2-bossGr', x: 5720, y: 960, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn2-bossR', x: 5840, y: 960, w: 560, h: 660, style: 'boss_floor' },
      { id: 'bn2-btr-fl', x: 5560, y: 1160, w: 460, h: 460, style: 'underground' },
      { id: 'bn2-btr-drum', x: 5738, y: 1140, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-bdrumL', x: 5345, y: 940, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-bdrumR', x: 6080, y: 940, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn2-bp1', x: 5470, y: 745, w: 240, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-bp2', x: 5890, y: 745, w: 240, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn2-btop', x: 5665, y: 560, w: 280, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
    ],
    torches: [
      { x: 200, y: 865, phase: 0.3 },
      { x: 1410, y: 1110, phase: 1.2 },
      { x: 2080, y: 865, phase: 2.0 },
      { x: 2390, y: 150, phase: 0.6 },
      { x: 2020, y: 1295, phase: 1.7 },
      { x: 3340, y: 1295, phase: 2.8 },
      { x: 4320, y: 865, phase: 1.5 },
      { x: 4900, y: 1135, phase: 2.2 },
      { x: 5520, y: 860, phase: 2.4 },
      { x: 6040, y: 860, phase: 3.3 },
    ],
    interactables: [
      { id: 'bn2-brz', kind: 'brazier', x: 180, y: 960, label: 'Canyon Drum-Fire (+2 MP)', used: false },
      { id: 'bn2-perch-chest', kind: 'chest', x: 270, y: 455, label: 'Canyon Rim Sniper Stash (+Potion & Shards)', used: false },
      { id: 'bn2-sky-chest', kind: 'chest', x: 2390, y: 205, label: 'Totem-Rim Sky Vault (+Potion & Shards)', used: false },
      { id: 'bn2-sky-chest2', kind: 'chest', x: 4160, y: 240, label: 'Howling Wind Spirit-Chest (+Potion & Shards)', used: false },
      { id: 'bn2-cave-chest', kind: 'chest', x: 1960, y: 1370, label: 'Shaman Spirit-Mask Vault (+Potion & Shards)', used: false },
      { id: 'bn2-c2-brz', kind: 'brazier', x: 3530, y: 1370, label: 'Deep Gorge Spirit Pyre (+2 MP)', used: false },
      { id: 'bn2-altar', kind: 'upgrade_altar', x: 4340, y: 960, label: 'Howling Skull-Banner Altar (Choose 1 of 3)', used: false },
      { id: 'bn2-font', kind: 'fountain', x: 5300, y: 960, label: 'Blood-Mead Cauldron (+2 HP / +2 MP)', used: false },
      { id: 'bn2-door', kind: 'exit_door', x: 6270, y: 960, label: 'Descend into the Ironhorn Forge-Pits & Crucible Terrace', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'bn2-h1', x: 650, y: 960, w: 66, h: 96, kind: 'alcove' },
      { id: 'bn2-h2', x: 2580, y: 960, w: 66, h: 96, kind: 'alcove' },
      { id: 'bn2-h3', x: 4230, y: 960, w: 66, h: 96, kind: 'alcove' },
    ],
    customSecretWalls: [
      { id: 'bn2-sec-sky', x: 2182, y: 102, w: 42, h: 103, hp: 2, rewardRelic: true, blocking: true },
      { id: 'bn2-sec-cave', x: 2130, y: 1210, w: 42, h: 160, hp: 2, rewardRelic: true, blocking: true },
      { id: 'bn2-sec-btr', x: 5930, y: 1072, w: 38, h: 88, hp: 2, rewardRelic: false, blocking: false },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'ironhorn_blood_hound', x: 640, y: 960, facing: -1, patrolRadius: 165 },
          { type: 'tusk_javelin', x: 600, y: 745, facing: -1, patrolRadius: 125 },
          { type: 'war_drummer', x: 1420, y: 1190, facing: -1, patrolRadius: 195 },
          { type: 'ironhorn_sky_roc', x: 1420, y: 680, facing: -1, patrolRadius: 210 },
          { type: 'ironhorn_chain_reaver', x: 2120, y: 960, facing: -1, patrolRadius: 150 },
          { type: 'ironhorn_bone_shaman', x: 2340, y: 485, facing: -1, patrolRadius: 175 },
          { type: 'ironhorn_sky_roc', x: 3340, y: 185, facing: -1, patrolRadius: 190 },
          { type: 'ironhorn_blood_hound', x: 2660, y: 1370, facing: -1, patrolRadius: 205 },
          { type: 'ironhorn_war_hulk', x: 3500, y: 1370, facing: -1, patrolRadius: 185 },
          { type: 'war_drummer', x: 3100, y: 690, facing: -1, patrolRadius: 135 },
          { type: 'ironhorn_pyre_bomber', x: 4320, y: 715, facing: -1, patrolRadius: 140 },
          { type: 'ironhorn_bone_shaman', x: 4160, y: 585, facing: -1, patrolRadius: 175 },
          { type: 'blood_berserker', x: 4380, y: 960, facing: -1, patrolRadius: 145 },
          { type: 'ironhorn_chain_reaver', x: 4880, y: 1215, facing: -1, patrolRadius: 165 },
          { type: 'tusk_javelin', x: 5000, y: 690, facing: -1, patrolRadius: 120 },
          { type: 'boss_ironhorn_archshaman', x: 5860, y: 780, facing: -1, patrolRadius: 430, customName: "Vex'kal Bone-Caller · Arch-Shaman", customHp: 21, isBigBoss: false },
        ],
        1,
        m,
        f
      ),
  },

  // ==========================================================================
  // ROOM 3/4 · IRONHORN FORGE-PITS & CRUCIBLE TERRACE (5800 x 1720, floorY 780)
  // High-Complexity 4-Elevation Industrial War-Forge:
  //   • Upper Smelter Catwalk Express (y=340..520) spanning high above foundry
  //   • West Stepped Descent WITH Hidden Cooling-Shaft Alcoves tucked underneath
  //   • 3-Lane Crucible Chimney (y=1540 -> Sky-Anvil Relic Vault y=185)
  //   • Deep Molten Sub-Bridge Tunnel (y=1240) connecting under Boss Proving Pit!
  // ==========================================================================
  {
    index: 2,
    roomNumber: 3,
    raidId: 'barbaric_nation',
    environment: 'barbaric',
    name: 'Room 3/4 · Ironhorn Forge-Pits & Crucible Terrace',
    bossName: 'Grim-Tusk · Crucible War-Behemoth',
    worldWidth: 5800,
    worldHeight: 1720,
    floorY: 780,
    bossZoneStartX: 4660,
    exitDoorX: 5670,
    theme: IRONHORN_FORGE_THEME,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1720, style: 'pillar' },
      { id: 'wall-right', x: 5800, y: 0, w: 40, h: 1720, style: 'pillar' },

      // --- UPPER FOUNDRY OVERLOOK & HIGH CATWALK EXPRESS (x=0..880, y=780) ---
      { id: 'bn3-start', x: 0, y: 780, w: 880, h: 940, style: 'stone' },
      { id: 'bn3-st-drum', x: 265, y: 760, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-st-hi', x: 390, y: 550, w: 320, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn3-sky-cat1', x: 770, y: 405, w: 360, h: 20, oneWay: true, style: 'rafter' },
      { id: 'bn3-sky-cat2', x: 1210, y: 365, w: 340, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn3-sky-cat3', x: 1630, y: 410, w: 320, h: 18, oneWay: true, style: 'bridge', crumbling: true },

      // --- WEST STEPPED SMELTER DESCENT + HIDDEN COOLING-SHAFT ALCOVES (x=880..2120) ---
      { id: 'bn3-desc1L', x: 880, y: 980, w: 180, h: 740, style: 'stone' },
      { id: 'bn3-desc1Gr', x: 1060, y: 980, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn3-desc1R', x: 1180, y: 980, w: 140, h: 740, style: 'stone' },
      { id: 'bn3-desc1-up', x: 930, y: 755, w: 300, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      // Hidden Cooling-Shaft Chamber tucked underneath West Descent (y=1240 -> y=1480)!
      { id: 'bn3-cool-fl', x: 960, y: 1480, w: 720, h: 240, style: 'underground' },
      { id: 'bn3-cool-rung', x: 1074, y: 1180, w: 94, h: 16, oneWay: true, style: 'bridge' },
      { id: 'bn3-cool-drum', x: 1550, y: 1460, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-desc2', x: 1320, y: 1180, w: 400, h: 540, style: 'stone' },
      { id: 'bn3-desc2-br', x: 1350, y: 930, w: 280, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn3-desc3', x: 1720, y: 1365, w: 400, h: 355, style: 'stone' },
      { id: 'bn3-desc3-dr', x: 1760, y: 1115, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },

      // --- 3-LANE DEEP SLAG-CRUCIBLE PIT & TWIN WAR-DRUM CHIMNEY (x=2120..3320, pit y=1540) ---
      { id: 'bn3-pit-fl', x: 2120, y: 1540, w: 1200, h: 180, style: 'underground' },
      { id: 'bn3-pit-drumL', x: 2230, y: 1520, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-pit-drumC', x: 2678, y: 1520, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-pit-drumR', x: 3110, y: 1520, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      // Chimney Ascent Tiers: West Ramparts, Center Crumbling Core, East Ember-Drafts!
      { id: 'bn3-ch-t1L', x: 2150, y: 1235, w: 320, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn3-ch-t1C', x: 2560, y: 1185, w: 230, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn3-ch-t1R', x: 2870, y: 1235, w: 360, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: -1 },
      { id: 'bn3-ch-drum1', x: 2250, y: 1215, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-ch-t2L', x: 2160, y: 905, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn3-ch-t2', x: 2500, y: 905, w: 460, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn3-ch-drum2', x: 2840, y: 885, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-ch-t3L', x: 2160, y: 580, w: 340, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn3-ch-t3R', x: 2660, y: 580, w: 400, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn3-ch-drum3', x: 2820, y: 560, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // --- EXPANDED TOP-OF-SCREEN SKY-ANVIL RELIC VAULT (y=185) ---
      { id: 'bn3-sky-vault', x: 2260, y: 185, w: 760, h: 24, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn3-sky-roof', x: 2260, y: 38, w: 420, h: 46, style: 'palisade' },
      { id: 'bn3-sky-back', x: 2260, y: 84, w: 40, h: 101, style: 'palisade' },
      { id: 'bn3-sky-east', x: 3140, y: 325, w: 380, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn3-sky-east2', x: 3620, y: 410, w: 340, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },

      // --- EAST CRUCIBLE TERRACE, FURNACE BRIDGE & DEEP MOLTEN SUB-TUNNEL (x=3320..4660) ---
      { id: 'bn3-e1', x: 3320, y: 1185, w: 460, h: 535, style: 'stone' },
      { id: 'bn3-e1-drum', x: 3630, y: 1165, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-e-mid', x: 3420, y: 845, w: 340, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn3-e-brL', x: 3810, y: 780, w: 380, h: 28, style: 'timber' },
      { id: 'bn3-e-brGr', x: 4190, y: 780, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn3-e-brR', x: 4310, y: 780, w: 350, h: 28, style: 'timber' },
      // Deep Molten Sub-Bridge Tunnel (y=1060 -> y=1260) extending all the way under the Boss Arena!
      { id: 'bn3-e-sub', x: 3780, y: 1060, w: 1180, h: 660, style: 'underground' },
      { id: 'bn3-e-subDr', x: 4140, y: 1040, w: 320, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn3-e-subDrum', x: 3845, y: 1040, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-e-subDrum2', x: 4770, y: 1040, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn3-e-hi', x: 4040, y: 540, w: 360, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },

      // --- BOSS PROVING PIT · CRUCIBLE ANVIL ARENA (x=4660..5800, y=780) ---
      { id: 'bn3-bossL', x: 4660, y: 780, w: 90, h: 940, style: 'boss_floor' },
      { id: 'bn3-bossGr', x: 4750, y: 780, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn3-bossR', x: 4870, y: 780, w: 930, h: 940, style: 'boss_floor' },
      { id: 'bn3-bp1', x: 4810, y: 600, w: 250, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn3-bp2', x: 5300, y: 600, w: 250, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn3-btop', x: 5045, y: 415, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
    ],
    torches: [
      { x: 180, y: 685, phase: 0.2 },
      { x: 1020, y: 885, phase: 1.0 },
      { x: 1120, y: 1405, phase: 1.4 },
      { x: 1520, y: 1085, phase: 1.8 },
      { x: 2680, y: 1465, phase: 2.5 },
      { x: 2480, y: 130, phase: 0.4 },
      { x: 3520, y: 1090, phase: 1.6 },
      { x: 4280, y: 985, phase: 2.7 },
      { x: 4920, y: 685, phase: 2.2 },
      { x: 5450, y: 685, phase: 3.1 },
    ],
    interactables: [
      { id: 'bn3-brz', kind: 'brazier', x: 210, y: 780, label: 'Smelter Forge-Pyre (+2 MP)', used: false },
      { id: 'bn3-cool-chest', kind: 'chest', x: 1100, y: 1480, label: 'Cooling-Shaft Ingot Vault (+Potion & Shards)', used: false },
      { id: 'bn3-pit-chest', kind: 'chest', x: 2540, y: 1540, label: 'Crucible Slag-Pit Spoils (+Potion & Shards)', used: false },
      { id: 'bn3-sky-chest', kind: 'chest', x: 2420, y: 185, label: 'Sky-Anvil Masterwork Vault (+Potion & Shards)', used: false },
      { id: 'bn3-sub-chest', kind: 'chest', x: 4540, y: 1060, label: 'Under-Furnace Weapon Cache (+Potion & Shards)', used: false },
      { id: 'bn3-altar', kind: 'upgrade_altar', x: 4440, y: 780, label: 'Ironhorn Crucible Monolith (Choose 1 of 3)', used: false },
      { id: 'bn3-font', kind: 'fountain', x: 4610, y: 780, label: 'Molten Blood-Mead Cauldron (+2 HP / +2 MP)', used: false },
      { id: 'bn3-door', kind: 'exit_door', x: 5670, y: 780, label: 'Storm the Great Bone-Palisade & Blood-Totem Citadel', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'bn3-h1', x: 610, y: 780, w: 66, h: 96, kind: 'alcove' },
      { id: 'bn3-h2', x: 2700, y: 905, w: 66, h: 96, kind: 'alcove' },
      { id: 'bn3-h3', x: 3960, y: 780, w: 66, h: 96, kind: 'alcove' },
    ],
    customSecretWalls: [
      { id: 'bn3-sec-cool', x: 1240, y: 1320, w: 42, h: 160, hp: 2, rewardRelic: true, blocking: true },
      { id: 'bn3-sec-sky', x: 2636, y: 84, w: 42, h: 101, hp: 2, rewardRelic: true, blocking: true },
      { id: 'bn3-sec-sub', x: 4420, y: 900, w: 42, h: 160, hp: 2, rewardRelic: true, blocking: true },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'ironhorn_pyre_bomber', x: 560, y: 780, facing: -1, patrolRadius: 145 },
          { type: 'ironhorn_sky_roc', x: 1120, y: 315, facing: -1, patrolRadius: 195 },
          { type: 'ironhorn_war_hulk', x: 1120, y: 980, facing: -1, patrolRadius: 140 },
          { type: 'ironhorn_blood_hound', x: 1380, y: 1480, facing: -1, patrolRadius: 165 },
          { type: 'ironhorn_pyre_bomber', x: 1500, y: 1180, facing: -1, patrolRadius: 140 },
          { type: 'war_drummer', x: 1920, y: 1365, facing: -1, patrolRadius: 140 },
          { type: 'ironhorn_war_hulk', x: 2620, y: 1540, facing: -1, patrolRadius: 230 },
          { type: 'ironhorn_bone_shaman', x: 2640, y: 1125, facing: -1, patrolRadius: 195 },
          { type: 'ironhorn_chain_reaver', x: 2720, y: 905, facing: -1, patrolRadius: 160 },
          { type: 'ironhorn_sky_roc', x: 2740, y: 495, facing: -1, patrolRadius: 195 },
          { type: 'ironhorn_pyre_bomber', x: 2860, y: 185, facing: -1, patrolRadius: 130 },
          { type: 'war_drummer', x: 3520, y: 1185, facing: -1, patrolRadius: 150 },
          { type: 'blood_berserker', x: 3580, y: 845, facing: -1, patrolRadius: 135 },
          { type: 'ironhorn_chain_reaver', x: 4220, y: 1060, facing: -1, patrolRadius: 165 },
          { type: 'ironhorn_bone_shaman', x: 4200, y: 470, facing: -1, patrolRadius: 170 },
          { type: 'boss_ironhorn_behemoth', x: 5280, y: 780, facing: -1, patrolRadius: 420, customName: 'Grim-Tusk · Crucible War-Behemoth', customHp: 25, isBigBoss: false },
        ],
        1,
        m,
        f
      ),
  },

  // ==========================================================================
  // ROOM 4/4 · GREAT BONE-PALISADE & BLOOD-TOTEM CITADEL (6600 x 1640, floorY 940)
  // High-Complexity 3-Route Siege Fortress:
  //   • 4-Tier Stacked Barbarian Gatehouse Barbican (y=940 -> 740 -> 520 -> 310)
  //   • 1040px Blazing Bonfire Siege Moat crossed by 3 full independent routes:
  //     1. Sky Banner-Loft Fortress (y=195..380)
  //     2. Mid Crumbling Siege-Bridges & Guard Towers (y=640..860)
  //     3. Two-Story Gladiator Slave-Pits underneath the moat (y=1155 & y=1385)!
  //   • 3-Tier Inner Skull-Keep + Overhead Raider Rafters + Bone-Vault Catacombs!
  // ==========================================================================
  {
    index: 3,
    roomNumber: 4,
    raidId: 'barbaric_nation',
    environment: 'barbaric',
    name: 'Room 4/4 · Great Bone-Palisade & Blood-Totem Citadel',
    bossName: 'Gorrath Iron-Cleaver · High Executioner',
    worldWidth: 6600,
    worldHeight: 1640,
    floorY: 940,
    bossZoneStartX: 5440,
    exitDoorX: 6470,
    theme: IRONHORN_CITADEL_THEME,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1640, style: 'pillar' },
      { id: 'wall-right', x: 6600, y: 0, w: 40, h: 1640, style: 'pillar' },

      // --- 4-TIER OUTER SPIKE-WALL BARBICAN GATEHOUSE (x=0..1640, y=940) ---
      { id: 'bn4-gate-f1', x: 0, y: 940, w: 1000, h: 700, style: 'stone' },
      { id: 'bn4-gate-gr', x: 1000, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn4-gate-f2', x: 1120, y: 940, w: 520, h: 700, style: 'stone' },
      { id: 'bn4-gate-d1', x: 380, y: 745, w: 320, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-gate-d2', x: 760, y: 555, w: 320, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn4-gate-d3', x: 460, y: 365, w: 320, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-gate-drum1', x: 1470, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn4-gate-ramp', x: 1210, y: 655, w: 380, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-gate-drum2', x: 1360, y: 635, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // --- 1040px BLAZING BONFIRE SIEGE MOAT (x=1640..2680) — 3 FULL INDEPENDENT ROUTES! ---
      // Route 3 (Underground): Two-Story Deep Gladiator Slave-Pits (y=1155 & y=1385)
      { id: 'bn4-pit-rung', x: 1014, y: 1050, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'bn4-pit-w', x: 960, y: 1155, w: 620, h: 28, style: 'underground' },
      { id: 'bn4-pit-cellGr', x: 1580, y: 1155, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn4-pit-fl', x: 1320, y: 1385, w: 1740, h: 255, style: 'underground' },
      { id: 'bn4-pit-dr1', x: 1760, y: 1365, w: 360, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn4-pit-mid', x: 2180, y: 1220, w: 280, h: 20, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-pit-drumE', x: 2840, y: 1365, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // Route 2 (Mid): Crumbling Siege-Planks, Elevated Guard Tower & Mid-Air War-Drums!
      { id: 'bn4-moat-br1', x: 1690, y: 850, w: 240, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn4-moat-mid', x: 1990, y: 745, w: 300, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-moat-drum', x: 2100, y: 725, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn4-moat-br2', x: 2350, y: 845, w: 250, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn4-moat-hi', x: 2290, y: 585, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },

      // Route 1 (Top-of-Screen Sky): Continuous Banner-Loft Sky-Fortress (y=195..355)
      { id: 'bn4-sky1', x: 1550, y: 345, w: 340, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn4-sky-loft', x: 1990, y: 195, w: 680, h: 24, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-sky-roof', x: 2210, y: 48, w: 460, h: 46, style: 'palisade' },
      { id: 'bn4-sky-back', x: 2630, y: 94, w: 40, h: 101, style: 'palisade' },
      { id: 'bn4-sky2', x: 2770, y: 325, w: 380, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn4-sky3', x: 3250, y: 390, w: 360, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-sky-raft1', x: 3710, y: 350, w: 340, h: 20, oneWay: true, style: 'rafter' },
      { id: 'bn4-sky-raft2', x: 4160, y: 385, w: 360, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn4-sky-raft3', x: 4630, y: 455, w: 320, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },

      // --- 3-TIER INNER SKULL-KEEP GAUNTLET & BONE-VAULT CATACOMBS (x=2680..5440) ---
      { id: 'bn4-keep-f1', x: 2680, y: 940, w: 140, h: 700, style: 'stone' },
      { id: 'bn4-keep-gr1', x: 2820, y: 940, w: 130, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn4-keep-f2', x: 2950, y: 940, w: 1240, h: 700, style: 'stone' },
      { id: 'bn4-keep-gr2', x: 4190, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn4-keep-f3', x: 4310, y: 940, w: 1130, h: 700, style: 'stone' },

      // Inner Keep Dual-Elevation Battlements, Cover Pillars & War-Drum Launchers
      { id: 'bn4-keep-t1', x: 3020, y: 745, w: 360, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-keep-t2', x: 3470, y: 620, w: 380, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn4-keep-t3', x: 3940, y: 745, w: 360, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-keep-t4', x: 4410, y: 635, w: 380, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-keep-wall', x: 4860, y: 740, w: 68, h: 200, style: 'palisade' },
      { id: 'bn4-keep-t5', x: 4950, y: 690, w: 340, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-keep-drum1', x: 3620, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn4-keep-drum2', x: 4680, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      // Deep 2-Level Bone-Vault Catacombs (y=1185 & y=1395)
      { id: 'bn4-cat-fl1', x: 4100, y: 1185, w: 720, h: 28, style: 'underground' },
      { id: 'bn4-cat-gr', x: 4540, y: 1185, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn4-cat-drum1', x: 4210, y: 1165, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn4-cat-fl2', x: 4320, y: 1395, w: 740, h: 245, style: 'underground' },
      { id: 'bn4-cat-drum2', x: 4560, y: 1375, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // --- BOSS COURTYARD · EXECUTIONER'S SKULL-KEEP (x=5440..6600) ---
      { id: 'bn4-boss', x: 5440, y: 940, w: 1160, h: 700, style: 'boss_floor' },
      { id: 'bn4-bdrumL', x: 5540, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn4-bdrumR', x: 6260, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn4-bp1', x: 5670, y: 745, w: 250, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-bp2', x: 6090, y: 745, w: 250, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn4-btop', x: 5875, y: 555, w: 280, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
    ],
    torches: [
      { x: 200, y: 845, phase: 0.3 },
      { x: 620, y: 295, phase: 0.9 },
      { x: 1320, y: 845, phase: 1.1 },
      { x: 2140, y: 1310, phase: 1.9 },
      { x: 2440, y: 140, phase: 0.5 },
      { x: 3220, y: 845, phase: 2.3 },
      { x: 4460, y: 1110, phase: 2.9 },
      { x: 4820, y: 1320, phase: 3.2 },
      { x: 5700, y: 840, phase: 1.4 },
      { x: 6240, y: 840, phase: 3.4 },
    ],
    interactables: [
      { id: 'bn4-brz', kind: 'brazier', x: 210, y: 940, label: 'Palisade Siege-Pyre (+2 MP)', used: false },
      { id: 'bn4-barb-chest', kind: 'chest', x: 610, y: 365, label: 'Barbican Watch-Loft Spoils (+Potion & Shards)', used: false },
      { id: 'bn4-sky-chest', kind: 'chest', x: 2470, y: 195, label: "Chieftain's Banner-Loft Tribute (+Potion & Shards)", used: false },
      { id: 'bn4-pit-chest', kind: 'chest', x: 1420, y: 1385, label: 'Gladiator Cell Iron-Chest (+Potion & Shards)', used: false },
      { id: 'bn4-cat-chest', kind: 'chest', x: 4920, y: 1395, label: 'Deep Skull-Keep Bone-Vault (+Potion & Shards)', used: false },
      { id: 'bn4-altar', kind: 'upgrade_altar', x: 3820, y: 940, label: 'Blood-Totem War Shrine (Choose 1 of 3)', used: false },
      { id: 'bn4-font', kind: 'fountain', x: 5340, y: 940, label: 'Blood-Mead Citadel Cauldron (+2 HP / +2 MP)', used: false },
      { id: 'bn4-door', kind: 'exit_door', x: 6470, y: 940, label: 'Enter the Great Bonfire Ring of Warchief Kragg', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'bn4-h1', x: 640, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'bn4-h2', x: 3360, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'bn4-h3', x: 4540, y: 940, w: 66, h: 96, kind: 'alcove' },
    ],
    customSecretWalls: [
      { id: 'bn4-sec-sky', x: 2212, y: 94, w: 42, h: 101, hp: 2, rewardRelic: true, blocking: true },
      { id: 'bn4-sec-pit', x: 1580, y: 1225, w: 42, h: 160, hp: 2, rewardRelic: true, blocking: true },
      { id: 'bn4-sec-cat', x: 4740, y: 1235, w: 42, h: 160, hp: 2, rewardRelic: true, blocking: true },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'blood_berserker', x: 680, y: 940, facing: -1, patrolRadius: 170 },
          { type: 'ironhorn_pyre_bomber', x: 520, y: 745, facing: -1, patrolRadius: 130 },
          { type: 'ironhorn_war_hulk', x: 1360, y: 940, facing: -1, patrolRadius: 150 },
          { type: 'ironhorn_sky_roc', x: 2140, y: 630, facing: -1, patrolRadius: 210 },
          { type: 'ironhorn_chain_reaver', x: 2160, y: 1385, facing: -1, patrolRadius: 210 },
          { type: 'ironhorn_blood_hound', x: 2560, y: 1385, facing: -1, patrolRadius: 195 },
          { type: 'tusk_javelin', x: 2940, y: 325, facing: -1, patrolRadius: 145 },
          { type: 'war_drummer', x: 3180, y: 940, facing: -1, patrolRadius: 165 },
          { type: 'ironhorn_bone_shaman', x: 3640, y: 545, facing: -1, patrolRadius: 175 },
          { type: 'ironhorn_chain_reaver', x: 3500, y: 940, facing: -1, patrolRadius: 165 },
          { type: 'ironhorn_sky_roc', x: 4320, y: 280, facing: -1, patrolRadius: 195 },
          { type: 'ironhorn_war_hulk', x: 4460, y: 940, facing: -1, patrolRadius: 170 },
          { type: 'war_drummer', x: 4580, y: 635, facing: -1, patrolRadius: 145 },
          { type: 'ironhorn_blood_hound', x: 4480, y: 1395, facing: -1, patrolRadius: 155 },
          { type: 'ironhorn_pyre_bomber', x: 5110, y: 690, facing: -1, patrolRadius: 135 },
          { type: 'boss_ironhorn_executioner', x: 6040, y: 940, facing: -1, patrolRadius: 440, customName: 'Gorrath Iron-Cleaver · High Executioner', customHp: 28, isBigBoss: false },
        ],
        2,
        m,
        f
      ),
  },

  // ==========================================================================
  // FINAL BOSS · GREAT BONFIRE RING OF WARCHIEF KRAGG (2700 x 1500, floorY 940)
  // Expanded 4-Tier Mammoth-Tusk Colosseum:
  //   • Main Bonfire Ring Floor (y=940) with 3 iron escape grates dropping into
  //     the Sub-Floor Gladiator Pit (y=1135) + Central War-Drum Ejector!
  //   • Flanking Floor War-Drums -> Tier 2 Inward Ember-Draft Decks (y=755)
  //     -> Tier 3 Twin Mammoth-Tusk Ramparts (y=590) & Crumbling High Tusk Spans (y=425)
  //     -> Tier 4 Chieftain's Trophy Crown Deck (y=235)!
  // ==========================================================================
  {
    index: 4,
    roomNumber: 5,
    raidId: 'barbaric_nation',
    environment: 'barbaric',
    name: 'Final Boss · Great Bonfire Ring of Warchief Kragg',
    bossName: 'Warchief Kragg Ironhorn · Blood-Titan',
    worldWidth: 2700,
    worldHeight: 1500,
    floorY: 940,
    bossZoneStartX: 220,
    exitDoorX: 2560,
    theme: IRONHORN_RING_THEME,
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: 1500, style: 'pillar' },
      { id: 'wall-right', x: 2700, y: 0, w: 40, h: 1500, style: 'pillar' },

      // Main Bonfire Ring Floor with 3 escape grates into the Sub-Floor Gladiator Pit
      { id: 'bn5-flL', x: 0, y: 940, w: 720, h: 560, style: 'boss_floor' },
      { id: 'bn5-grL', x: 720, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn5-flML', x: 840, y: 940, w: 450, h: 28, style: 'boss_floor' },
      { id: 'bn5-grC', x: 1290, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn5-flMR', x: 1410, y: 940, w: 450, h: 28, style: 'boss_floor' },
      { id: 'bn5-grR', x: 1860, y: 940, w: 120, h: 18, oneWay: true, style: 'grate' },
      { id: 'bn5-flR', x: 1980, y: 940, w: 720, h: 560, style: 'boss_floor' },

      // Sub-Floor Gladiator Pit (y=1135) with outward Ember-Drafts + Central War-Drum Ejector!
      { id: 'bn5-pit-fl', x: 680, y: 1135, w: 1340, h: 365, style: 'underground' },
      { id: 'bn5-pit-drL', x: 860, y: 1115, w: 320, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: -1 },
      { id: 'bn5-pit-drR', x: 1520, y: 1115, w: 320, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn5-rungL', x: 734, y: 1035, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'bn5-rungR', x: 1874, y: 1035, w: 92, h: 16, oneWay: true, style: 'bridge' },
      { id: 'bn5-pit-drum', x: 1308, y: 1115, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // Flanking Floor Launch War-Drums
      { id: 'bn5-drumL', x: 160, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },
      { id: 'bn5-drumR', x: 2180, y: 920, w: 84, h: 20, oneWay: true, style: 'ironhorn_war_drum' },

      // Tier 2: Inward Ember-Draft Decks (y=755)
      { id: 'bn5-drL', x: 450, y: 755, w: 300, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: 1 },
      { id: 'bn5-drR', x: 1950, y: 755, w: 300, h: 20, oneWay: true, style: 'ironhorn_ember_draft', conveyorDir: -1 },

      // Tier 3: Symmetrical Mammoth-Tusk Ramparts (y=590) & High Crumbling Tusk Spans (y=425)
      { id: 'bn5-balL', x: 580, y: 590, w: 310, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn5-balR', x: 1810, y: 590, w: 310, h: 22, oneWay: true, style: 'ironhorn_tusk_rampart' },
      { id: 'bn5-hiL', x: 890, y: 425, w: 280, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'bn5-hiR', x: 1530, y: 425, w: 280, h: 18, oneWay: true, style: 'bridge', crumbling: true },

      // Tier 4: Chieftain's Trophy Crown Deck (y=235)
      { id: 'bn5-crown', x: 1130, y: 235, w: 440, h: 24, oneWay: true, style: 'ironhorn_tusk_rampart' },
    ],
    torches: [
      { x: 190, y: 805, phase: 0.3 },
      { x: 780, y: 825, phase: 1.4 },
      { x: 1350, y: 825, phase: 2.1 },
      { x: 1920, y: 825, phase: 2.9 },
      { x: 2490, y: 805, phase: 3.7 },
      { x: 1050, y: 1060, phase: 1.1 },
      { x: 1650, y: 1060, phase: 2.5 },
    ],
    interactables: [
      {
        id: 'bn5-pit-brz',
        kind: 'brazier',
        x: 1050,
        y: 1135,
        label: 'Hidden Gladiator Pit War-Pyre (+2 MP)',
        used: false,
      },
      {
        id: 'bn5-door',
        kind: 'exit_door',
        x: 2560,
        y: 940,
        label: 'Claim Ironhorn War-Tusk & Return to Camp',
        used: false,
        locked: true,
      },
    ],
    hidingSpots: [],
    customSecretWalls: [
      { id: 'bn5-sec-crown', x: 1530, y: 145, w: 38, h: 90, hp: 2, rewardRelic: true, blocking: false },
      { id: 'bn5-sec-pit', x: 1660, y: 1047, w: 38, h: 88, hp: 2, rewardRelic: false, blocking: false },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_warchief_kragg',
            x: 1960,
            y: 940,
            facing: -1,
            patrolRadius: 680,
            customName: 'Warchief Kragg Ironhorn · Blood-Titan',
            customHp: 36,
            isBigBoss: true,
          },
        ],
        2,
        m,
        f
      ),
  },
];

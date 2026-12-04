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
// 11. SKULLTIDE COVE & ARMADA (Treasure Island & Pirate Ship)
// ============================================================================
export const PIRATE_RAID_ROOMS: StageDef[] = [
  makeExpandedRoom({
    raidId: 'pirate_armada',
    env: 'pirate',
    prefix: 'pi',
    index: 0,
    roomNumber: 1,
    name: 'Room 1/4 · Treasure Island Beachhead',
    bossName: 'Quartermaster Redbeard',
    nextLabel: 'Board the Corsair Brigantine',
    theme: PIRATE_ISLAND_THEME,
    layoutKind: 'high_spire',
    brazierLabel: 'Rum-Fire Lantern (+2 MP)',
    chestLabel: 'Buried Doubloon Chest (+Potion & Shards)',
    altarLabel: 'Tide-Carved Idol (Choose 1 of 3)',
    fountainLabel: 'Freshwater Spring (+2 HP / +2 MP)',
    tunnelChestLabel: 'Smuggler Sea-Cave Stash (+Potion & Shards)',
    spawns: [
      { type: 'corsair_duelist', x: 760, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'reef_parrot', x: 1080, y: 455, facing: -1, patrolRadius: 160 },
      { type: 'cannon_buccaneer', x: 1680, y: FLOOR, facing: -1, patrolRadius: 140 },
      { type: 'corsair_duelist', x: 2260, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'cannon_buccaneer', x: 2760, y: FLOOR, facing: -1, patrolRadius: 140 },
      { type: 'boss_goblin_chief', x: 3790, y: FLOOR, facing: -1, patrolRadius: 340, customName: 'Quartermaster Redbeard', customHp: 15, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'pirate_armada',
    env: 'pirate',
    prefix: 'pi',
    index: 1,
    roomNumber: 2,
    name: 'Room 2/4 · Corsair Galleon Main Deck',
    bossName: 'Powder-Keg Bosun',
    nextLabel: 'Cross to Skeleton Reef',
    theme: PIRATE_SHIP_THEME,
    layoutKind: 'split_decks',
    brazierLabel: 'Ship Lantern (+2 MP)',
    chestLabel: 'Captain’s Plunder Chest (+Potion & Shards)',
    altarLabel: 'Figurehead Shrine (Choose 1 of 3)',
    fountainLabel: 'Cask of Spiced Grog (+2 HP / +2 MP)',
    tunnelChestLabel: 'Lower Bilge Contraband (+Potion & Shards)',
    spawns: [
      { type: 'cannon_buccaneer', x: 780, y: 620, facing: -1, patrolRadius: 140 },
      { type: 'reef_parrot', x: 1540, y: 480, facing: -1, patrolRadius: 170 },
      { type: 'corsair_duelist', x: 1860, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'corsair_duelist', x: 2320, y: 680, facing: -1, patrolRadius: 140 },
      { type: 'cannon_buccaneer', x: 2820, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'boss_goblin_sapper', x: 3790, y: FLOOR, facing: -1, patrolRadius: 350, customName: 'Powder-Keg Bosun', customHp: 18, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'pirate_armada',
    env: 'pirate',
    prefix: 'pi',
    index: 2,
    roomNumber: 3,
    name: 'Room 3/4 · Skull-Rock Treasure Cavern',
    bossName: 'First Mate Ironhook',
    nextLabel: 'Board Dreadtide’s Flagship',
    theme: PIRATE_ISLAND_THEME,
    layoutKind: 'stepped_keep',
    brazierLabel: 'Rum-Fire Lantern (+2 MP)',
    chestLabel: 'Gilded Bullion Vault (+Potion & Shards)',
    altarLabel: 'Buccaneer Totem (Choose 1 of 3)',
    fountainLabel: 'Lagoon Wellspring (+2 HP / +2 MP)',
    tunnelChestLabel: 'Hidden Reef Tunnel Chest (+Potion & Shards)',
    spawns: [
      { type: 'corsair_duelist', x: 790, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'reef_parrot', x: 1180, y: 500, facing: -1, patrolRadius: 180 },
      { type: 'cannon_buccaneer', x: 1720, y: 695, facing: -1, patrolRadius: 130 },
      { type: 'corsair_duelist', x: 2200, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'cannon_buccaneer', x: 2740, y: 640, facing: -1, patrolRadius: 140 },
      { type: 'boss_goblin_behemoth', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'First Mate Ironhook', customHp: 22, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'pirate_armada',
    env: 'pirate',
    prefix: 'pi',
    index: 3,
    roomNumber: 4,
    name: 'Room 4/4 · Black Armada Quarterdeck',
    bossName: 'Cursed Deck-Master',
    nextLabel: 'Challenge Captain Dreadtide',
    theme: PIRATE_SHIP_THEME,
    layoutKind: 'gauntlet_hall',
    brazierLabel: 'Ship Lantern (+2 MP)',
    chestLabel: 'Armada War-Chest (+Potion & Shards)',
    altarLabel: 'Compass Altar (Choose 1 of 3)',
    fountainLabel: 'Spiced Grog Barrel (+2 HP / +2 MP)',
    tunnelChestLabel: 'Gun-Deck Powder Stash (+Potion & Shards)',
    spawns: [
      { type: 'corsair_duelist', x: 780, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'reef_parrot', x: 1140, y: 500, facing: -1, patrolRadius: 170 },
      { type: 'cannon_buccaneer', x: 1660, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'corsair_duelist', x: 2240, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'cannon_buccaneer', x: 2800, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_bone_reaver', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Cursed Deck-Master', customHp: 25, isBigBoss: false },
    ],
  }),
  makeFinalBossRoom({
    raidId: 'pirate_armada',
    env: 'pirate',
    prefix: 'pi',
    name: 'Final Boss · Flagship Black Sovereign',
    bossName: 'Captain Dreadtide · Corsair Admiral',
    bossType: 'boss_goblin_warlord',
    doorLabel: 'Claim Corsair Gold Compass & Return to Camp',
    theme: PIRATE_SHIP_THEME,
  }),
];

// ============================================================================
// 12. THE GHOST PARADOX (Zero Connection Between Rooms!)
// Room 1: Ghost Pirate Galleon ('pirate')
// Room 2: Haunted Aristocrat Manor ('mansion')
// Room 3: Glitched Neon Alley ('cyberpunk')
// Room 4: Drowned Abyssal Ruin ('underwater')
// Room 5: Shattered Paradox Rift ('paradox')
// ============================================================================
export const GHOST_PARADOX_RAID_ROOMS: StageDef[] = [
  makeExpandedRoom({
    raidId: 'ghost_paradox',
    env: 'pirate',
    prefix: 'gp',
    index: 0,
    roomNumber: 1,
    name: 'Room 1/4 · Spectral Ghost Galleon (Rift I)',
    bossName: 'Phantom Quartermaster',
    nextLabel: 'Step Through Door → Haunted Mansion',
    theme: {
      ...PIRATE_SHIP_THEME,
      skyTop: '#080e24',
      skyBottom: '#1c254a',
      stoneTop: '#818cf8',
      bossFloorTop: '#2dd4bf',
    },
    layoutKind: 'split_decks',
    brazierLabel: 'Ghost-Flame Lantern (+2 MP)',
    chestLabel: 'Phasing Sea-Chest (+Potion & Shards)',
    altarLabel: 'Rift Obelisk (Choose 1 of 3)',
    fountainLabel: 'Ectoplasm Basin (+2 HP / +2 MP)',
    tunnelChestLabel: 'Haunted Hold Stash (+Potion & Shards)',
    spawns: [
      { type: 'mirror_knight', x: 760, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'rift_flicker', x: 1180, y: 540, facing: -1, patrolRadius: 180 },
      { type: 'corsair_duelist', x: 1720, y: 615, facing: -1, patrolRadius: 140 },
      { type: 'clockwork_wisp', x: 2240, y: 540, facing: -1, patrolRadius: 180 },
      { type: 'mirror_knight', x: 2780, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_banshee', x: 3790, y: FLOOR, facing: -1, patrolRadius: 350, customName: 'Phantom Quartermaster', customHp: 15, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'ghost_paradox',
    env: 'mansion',
    prefix: 'gp',
    index: 1,
    roomNumber: 2,
    name: 'Room 2/4 · Haunted Victorian Foyer (Rift II)',
    bossName: 'Spectral Butler Vex',
    nextLabel: 'Step Through Door → Glitched Neon Alley',
    theme: {
      ...MANSION_THEME_B,
      skyTop: '#100824',
      skyBottom: '#2d164a',
      stoneTop: '#a78bfa',
    },
    layoutKind: 'stepped_keep',
    brazierLabel: 'Floating Candelabra (+2 MP)',
    chestLabel: 'Paradox Heirloom Trunk (+Potion & Shards)',
    altarLabel: 'Mirrored Hearth (Choose 1 of 3)',
    fountainLabel: 'Silver Goblet Font (+2 HP / +2 MP)',
    tunnelChestLabel: 'Secret Cellar Rift-Box (+Potion & Shards)',
    spawns: [
      { type: 'clockwork_wisp', x: 820, y: 540, facing: -1, patrolRadius: 160 },
      { type: 'chandelier_imp', x: 1240, y: 500, facing: -1, patrolRadius: 180 },
      { type: 'mirror_knight', x: 1740, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'rift_flicker', x: 2220, y: 520, facing: -1, patrolRadius: 180 },
      { type: 'masquerade_fencer', x: 2740, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'boss_vampire_duelist', x: 3790, y: FLOOR, facing: -1, patrolRadius: 350, customName: 'Spectral Butler Vex', customHp: 18, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'ghost_paradox',
    env: 'cyberpunk',
    prefix: 'gp',
    index: 2,
    roomNumber: 3,
    name: 'Room 3/4 · Glitched Neon Alley (Rift III)',
    bossName: 'Corrupted Holo-Specter',
    nextLabel: 'Step Through Door → Drowned Abyss',
    theme: {
      ...CYBERPUNK_THEME_A,
      skyTop: '#07051c',
      skyBottom: '#2b124d',
    },
    layoutKind: 'high_spire',
    brazierLabel: 'Glitched Relay (+2 MP)',
    chestLabel: 'Anomalous Data-Vault (+Potion & Shards)',
    altarLabel: 'Chrono Terminal (Choose 1 of 3)',
    fountainLabel: 'Phase-Mend Pod (+2 HP / +2 MP)',
    tunnelChestLabel: 'Static Conduit Stash (+Potion & Shards)',
    spawns: [
      { type: 'cyber_ronin', x: 780, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'clockwork_wisp', x: 1180, y: 450, facing: -1, patrolRadius: 190 },
      { type: 'rift_flicker', x: 1740, y: 540, facing: -1, patrolRadius: 180 },
      { type: 'mirror_knight', x: 2360, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'rift_flicker', x: 2820, y: 530, facing: -1, patrolRadius: 170 },
      { type: 'boss_malakor', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Corrupted Holo-Specter', customHp: 22, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'ghost_paradox',
    env: 'underwater',
    prefix: 'gp',
    index: 3,
    roomNumber: 4,
    name: 'Room 4/4 · Drowned Echo Hall (Rift IV)',
    bossName: 'Sunken Rift-Warden',
    nextLabel: 'Enter The Paradox Core',
    theme: {
      ...UNDERWATER_THEME_A,
      skyTop: '#050d26',
      skyBottom: '#1c2b59',
      stoneTop: '#818cf8',
    },
    layoutKind: 'gauntlet_hall',
    brazierLabel: 'Tide-Lantern (+2 MP)',
    chestLabel: 'Timeless Sunken Reliquary (+Potion & Shards)',
    altarLabel: 'Paradox Pearl Shrine (Choose 1 of 3)',
    fountainLabel: 'Astral Tide-Pool (+2 HP / +2 MP)',
    tunnelChestLabel: 'Flooded Rift Stash (+Potion & Shards)',
    spawns: [
      { type: 'rift_flicker', x: 760, y: 550, facing: -1, patrolRadius: 180 },
      { type: 'abyssal_jelly', x: 1240, y: 520, facing: -1, patrolRadius: 160 },
      { type: 'mirror_knight', x: 1740, y: FLOOR, facing: -1, patrolRadius: 180 },
      { type: 'clockwork_wisp', x: 2320, y: 510, facing: -1, patrolRadius: 170 },
      { type: 'rift_flicker', x: 2820, y: 520, facing: -1, patrolRadius: 190 },
      { type: 'boss_executioner', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Sunken Rift-Warden', customHp: 25, isBigBoss: false },
    ],
  }),
  makeFinalBossRoom({
    raidId: 'ghost_paradox',
    env: 'paradox',
    prefix: 'gp',
    name: 'Final Boss · Shattered Paradox Sanctum',
    bossName: 'The Paradox Phantom · Fractured Echo',
    bossType: 'boss_necromancer',
    doorLabel: 'Claim Paradox Fractured Glass & Return to Camp',
    theme: PARADOX_RIFT_THEME,
  }),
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
      { type: 'masquerade_fencer', x: 760, y: 665, facing: -1, patrolRadius: 130 },
      { type: 'chandelier_imp', x: 1460, y: 505, facing: -1, patrolRadius: 160 },
      { type: 'velvet_butler', x: 1960, y: VC_FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'masquerade_fencer', x: 1600, y: VC_CELLAR_Y, facing: -1, patrolRadius: 160 },
      { type: 'chandelier_imp', x: 2560, y: 475, facing: -1, patrolRadius: 160 },
      { type: 'velvet_butler', x: 3180, y: VC_FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'masquerade_fencer', x: 3920, y: 615, facing: -1, patrolRadius: 120 },
      { type: 'boss_vampire_duelist', x: 4920, y: VC_FLOOR, facing: -1, patrolRadius: 360, customName: 'Captain of the House Guard', customHp: 15, isBigBoss: false },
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
      { type: 'masquerade_fencer', x: 820, y: VC_FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'chandelier_imp', x: 1420, y: 240, facing: -1, patrolRadius: 160 },
      { type: 'velvet_butler', x: 1960, y: VC_FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'chandelier_imp', x: 1980, y: 505, facing: -1, patrolRadius: 170 },
      { type: 'masquerade_fencer', x: 2980, y: 625, facing: -1, patrolRadius: 130 },
      { type: 'velvet_butler', x: 3560, y: VC_CELLAR_Y, facing: -1, patrolRadius: 130 },
      { type: 'chandelier_imp', x: 3340, y: 515, facing: -1, patrolRadius: 160 },
      { type: 'boss_banshee', x: 4920, y: VC_FLOOR, facing: -1, patrolRadius: 360, customName: 'Lady Carmilla the Maître', customHp: 18, isBigBoss: false },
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
      { type: 'velvet_butler', x: 960, y: VC_FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'masquerade_fencer', x: 1920, y: 700, facing: -1, patrolRadius: 150 },
      { type: 'chandelier_imp', x: 1680, y: 245, facing: -1, patrolRadius: 150 },
      { type: 'velvet_butler', x: 2380, y: VC_FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'masquerade_fencer', x: 2740, y: VC_CELLAR_Y, facing: -1, patrolRadius: 150 },
      { type: 'chandelier_imp', x: 2560, y: 490, facing: -1, patrolRadius: 180 },
      { type: 'masquerade_fencer', x: 3360, y: 690, facing: -1, patrolRadius: 150 },
      { type: 'boss_colossus', x: 4920, y: VC_FLOOR, facing: -1, patrolRadius: 360, customName: 'Clockwork Majordomo', customHp: 22, isBigBoss: false },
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
      { type: 'masquerade_fencer', x: 860, y: 610, facing: -1, patrolRadius: 150 },
      { type: 'chandelier_imp', x: 1280, y: 495, facing: -1, patrolRadius: 170 },
      { type: 'velvet_butler', x: 1860, y: 645, facing: -1, patrolRadius: 140 },
      { type: 'chandelier_imp', x: 1600, y: 295, facing: -1, patrolRadius: 160 },
      { type: 'velvet_butler', x: 2140, y: VC_FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'masquerade_fencer', x: 2740, y: VC_CELLAR_Y, facing: -1, patrolRadius: 160 },
      { type: 'chandelier_imp', x: 3780, y: 405, facing: -1, patrolRadius: 160 },
      { type: 'boss_malakor', x: 4920, y: VC_FLOOR, facing: -1, patrolRadius: 360, customName: 'Inquisitor of House Vane', customHp: 25, isBigBoss: false },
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
    bossName: 'Duke Aurelius Vane · Gilded Sovereign',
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
        [{ type: 'boss_valerius', x: 1640, y: VC_FLOOR, facing: -1, patrolRadius: 520, customName: 'Duke Aurelius Vane · Gilded Sovereign', customHp: 29, isBigBoss: true }],
        2,
        m,
        f
      ),
  },
];

// ============================================================================
// 14. SUNKEN PELAGIA (Underwater City)
// ============================================================================
export const UNDERWATER_RAID_ROOMS: StageDef[] = [
  makeExpandedRoom({
    raidId: 'underwater_city',
    env: 'underwater',
    prefix: 'uw',
    index: 0,
    roomNumber: 1,
    name: 'Room 1/4 · Bioluminescent Coral Gate',
    bossName: 'Reef-Shell Colossus',
    nextLabel: 'Enter Sea-Glass Aqueduct',
    theme: UNDERWATER_THEME_A,
    layoutKind: 'high_spire',
    brazierLabel: 'Pearl Luminescence (+2 MP)',
    chestLabel: 'Sunken Amphora Cache (+Potion & Shards)',
    altarLabel: 'Coral Tide-Altar (Choose 1 of 3)',
    fountainLabel: 'Air-Bubble Spring (+2 HP / +2 MP)',
    tunnelChestLabel: 'Flooded Pipe Vault (+Potion & Shards)',
    extraPlatforms: [
      { id: 'uw1-up1', x: 460, y: 842, w: 72, h: 18, oneWay: true, style: 'wind_pad' },
      { id: 'uw1-up2', x: 1840, y: 842, w: 72, h: 18, oneWay: true, style: 'wind_pad' },
    ],
    spawns: [
      { type: 'nautilus_crusher', x: 760, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'coral_lancer', x: 1140, y: 520, facing: -1, patrolRadius: 180 },
      { type: 'abyssal_jelly', x: 1700, y: 560, facing: -1, patrolRadius: 140 },
      { type: 'coral_lancer', x: 2140, y: 540, facing: -1, patrolRadius: 160 },
      { type: 'nautilus_crusher', x: 2740, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_mushroom_sovereign', x: 3790, y: FLOOR, facing: -1, patrolRadius: 340, customName: 'Reef-Shell Colossus', customHp: 15, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'underwater_city',
    env: 'underwater',
    prefix: 'uw',
    index: 1,
    roomNumber: 2,
    name: 'Room 2/4 · Sea-Glass Tunnel Promenade',
    bossName: 'Tide-Siren Oracle',
    nextLabel: 'Descend to Kelp Spire Plaza',
    theme: UNDERWATER_THEME_B,
    layoutKind: 'split_decks',
    brazierLabel: 'Pearl Luminescence (+2 MP)',
    chestLabel: 'Nautilus Strongbox (+Potion & Shards)',
    altarLabel: 'Trench Pearl Shrine (Choose 1 of 3)',
    fountainLabel: 'Air-Bubble Spring (+2 HP / +2 MP)',
    tunnelChestLabel: 'Pressure-Vent Stash (+Potion & Shards)',
    spawns: [
      { type: 'abyssal_jelly', x: 780, y: 540, facing: -1, patrolRadius: 150 },
      { type: 'coral_lancer', x: 1220, y: 520, facing: -1, patrolRadius: 180 },
      { type: 'nautilus_crusher', x: 1760, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'abyssal_jelly', x: 2240, y: 530, facing: -1, patrolRadius: 170 },
      { type: 'coral_lancer', x: 2780, y: 560, facing: -1, patrolRadius: 160 },
      { type: 'boss_banshee', x: 3790, y: FLOOR, facing: -1, patrolRadius: 350, customName: 'Tide-Siren Oracle', customHp: 18, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'underwater_city',
    env: 'underwater',
    prefix: 'uw',
    index: 2,
    roomNumber: 3,
    name: 'Room 3/4 · Giant Kelp Dome',
    bossName: 'Abyssal Shell-Guard',
    nextLabel: 'Approach Pelagia’s Throne Dome',
    theme: UNDERWATER_THEME_A,
    layoutKind: 'stepped_keep',
    brazierLabel: 'Pearl Luminescence (+2 MP)',
    chestLabel: 'Sunken Treasury Chest (+Potion & Shards)',
    altarLabel: 'Leviathan Statue (Choose 1 of 3)',
    fountainLabel: 'Air-Bubble Spring (+2 HP / +2 MP)',
    tunnelChestLabel: 'Submerged Conduit Stash (+Potion & Shards)',
    spawns: [
      { type: 'nautilus_crusher', x: 780, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'abyssal_jelly', x: 1120, y: 530, facing: -1, patrolRadius: 150 },
      { type: 'nautilus_crusher', x: 1740, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'coral_lancer', x: 2180, y: 510, facing: -1, patrolRadius: 190 },
      { type: 'abyssal_jelly', x: 2740, y: 540, facing: -1, patrolRadius: 160 },
      { type: 'boss_gargoyle_king', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Abyssal Shell-Guard', customHp: 22, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'underwater_city',
    env: 'underwater',
    prefix: 'uw',
    index: 3,
    roomNumber: 4,
    name: 'Room 4/4 · Trench Conduit Approach',
    bossName: 'Deep-Sea Sentinel',
    nextLabel: 'Enter Archon Nereus’s Dome',
    theme: UNDERWATER_THEME_B,
    layoutKind: 'gauntlet_hall',
    brazierLabel: 'Pearl Luminescence (+2 MP)',
    chestLabel: 'Royal Pearl Coffer (+Potion & Shards)',
    altarLabel: 'Abyssal Conduit (Choose 1 of 3)',
    fountainLabel: 'Air-Bubble Spring (+2 HP / +2 MP)',
    tunnelChestLabel: 'Deep Trench Cache (+Potion & Shards)',
    spawns: [
      { type: 'coral_lancer', x: 780, y: 550, facing: -1, patrolRadius: 170 },
      { type: 'abyssal_jelly', x: 1220, y: 500, facing: -1, patrolRadius: 180 },
      { type: 'nautilus_crusher', x: 1740, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'coral_lancer', x: 2260, y: 520, facing: -1, patrolRadius: 180 },
      { type: 'nautilus_crusher', x: 2800, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_alien_archon', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Deep-Sea Sentinel', customHp: 25, isBigBoss: false },
    ],
  }),
  makeFinalBossRoom({
    raidId: 'underwater_city',
    env: 'underwater',
    prefix: 'uw',
    name: 'Final Boss · Pearl Throne of Sunken Pelagia',
    bossName: 'Archon Nereus · Abyssal Leviathan',
    bossType: 'boss_dragon_crane',
    doorLabel: 'Claim Abyssal Tide Pearl & Return to Camp',
    theme: UNDERWATER_THEME_A,
  }),
];

// ============================================================================
// 15. FROSTWARDEN CITADEL (Frost Wardens)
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
      { type: 'boss_cinder_warden', x: 3790, y: FLOOR, facing: -1, patrolRadius: 340, customName: 'Glacier Halberdier Captain', customHp: 15, isBigBoss: false },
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
      { type: 'boss_pyre_matriarch', x: 3790, y: FLOOR, facing: -1, patrolRadius: 350, customName: 'Cryo-Seer Isolde', customHp: 18, isBigBoss: false },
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
      { type: 'boss_slag_titan', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Rime-Forged Golem', customHp: 22, isBigBoss: false },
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
      { type: 'boss_infernal_knight', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Frost-Blade Champion', customHp: 25, isBigBoss: false },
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
// 16. IRONHORN BLOODLANDS (Barbaric Nation)
// ============================================================================
export const BARBARIC_RAID_ROOMS: StageDef[] = [
  makeExpandedRoom({
    raidId: 'barbaric_nation',
    env: 'barbaric',
    prefix: 'bn',
    index: 0,
    roomNumber: 1,
    name: 'Room 1/4 · Mammoth-Tusk Border Gate',
    bossName: 'Blood-Axe Champion',
    nextLabel: 'March into the War-Camp',
    theme: BARBARIC_THEME_A,
    layoutKind: 'split_decks',
    brazierLabel: 'War-Pyre Brazier (+2 MP)',
    chestLabel: 'Clan Spoils Chest (+Potion & Shards)',
    altarLabel: 'Bone-Totem Shrine (Choose 1 of 3)',
    fountainLabel: 'Blood-Mead Cauldron (+2 HP / +2 MP)',
    tunnelChestLabel: 'Raider Pit-Stash (+Potion & Shards)',
    spawns: [
      { type: 'blood_berserker', x: 760, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'tusk_javelin', x: 1120, y: 620, facing: -1, patrolRadius: 130 },
      { type: 'war_drummer', x: 1720, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'tusk_javelin', x: 2180, y: 680, facing: -1, patrolRadius: 140 },
      { type: 'blood_berserker', x: 2760, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_goblin_chief', x: 3790, y: FLOOR, facing: -1, patrolRadius: 340, customName: 'Blood-Axe Champion', customHp: 15, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'barbaric_nation',
    env: 'barbaric',
    prefix: 'bn',
    index: 1,
    roomNumber: 2,
    name: 'Room 2/4 · Spiked Timber Palisade',
    bossName: 'Bone-Caller Shaman',
    nextLabel: 'Cross the Red-Earth Canyon',
    theme: BARBARIC_THEME_B,
    layoutKind: 'high_spire',
    brazierLabel: 'War-Pyre Brazier (+2 MP)',
    chestLabel: 'Ironhorn Loot Crate (+Potion & Shards)',
    altarLabel: 'Skull-Banner Altar (Choose 1 of 3)',
    fountainLabel: 'Blood-Mead Cauldron (+2 HP / +2 MP)',
    tunnelChestLabel: 'Under-Trench Stash (+Potion & Shards)',
    spawns: [
      { type: 'blood_berserker', x: 760, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'tusk_javelin', x: 1120, y: 465, facing: -1, patrolRadius: 140 },
      { type: 'war_drummer', x: 1740, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'blood_berserker', x: 2260, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'tusk_javelin', x: 2820, y: 555, facing: -1, patrolRadius: 130 },
      { type: 'boss_goblin_shaman', x: 3790, y: FLOOR, facing: -1, patrolRadius: 350, customName: 'Bone-Caller Shaman', customHp: 18, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'barbaric_nation',
    env: 'barbaric',
    prefix: 'bn',
    index: 2,
    roomNumber: 3,
    name: 'Room 3/4 · Pit-Hulk Proving Grounds',
    bossName: 'Grim-Tusk Behemoth',
    nextLabel: 'Approach the Great War-Pyre',
    theme: BARBARIC_THEME_A,
    layoutKind: 'stepped_keep',
    brazierLabel: 'War-Pyre Brazier (+2 MP)',
    chestLabel: 'Champion’s War-Chest (+Potion & Shards)',
    altarLabel: 'Ironhorn Monolith (Choose 1 of 3)',
    fountainLabel: 'Blood-Mead Cauldron (+2 HP / +2 MP)',
    tunnelChestLabel: 'Gladiator Den Stash (+Potion & Shards)',
    spawns: [
      { type: 'war_drummer', x: 800, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'tusk_javelin', x: 1120, y: 605, facing: -1, patrolRadius: 140 },
      { type: 'blood_berserker', x: 1740, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'war_drummer', x: 2260, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'blood_berserker', x: 2780, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_goblin_behemoth', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Grim-Tusk Behemoth', customHp: 22, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'barbaric_nation',
    env: 'barbaric',
    prefix: 'bn',
    index: 3,
    roomNumber: 4,
    name: 'Room 4/4 · Ironhorn Bone-Citadel',
    bossName: 'War-Hulk Executioner',
    nextLabel: 'Challenge Warchief Kragg',
    theme: BARBARIC_THEME_B,
    layoutKind: 'gauntlet_hall',
    brazierLabel: 'War-Pyre Brazier (+2 MP)',
    chestLabel: 'Warchief Tribute Vault (+Potion & Shards)',
    altarLabel: 'Bloodclan Shrine (Choose 1 of 3)',
    fountainLabel: 'Blood-Mead Cauldron (+2 HP / +2 MP)',
    tunnelChestLabel: 'Bone-Vault Stash (+Potion & Shards)',
    spawns: [
      { type: 'war_drummer', x: 780, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'tusk_javelin', x: 1220, y: 590, facing: -1, patrolRadius: 140 },
      { type: 'blood_berserker', x: 1740, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'war_drummer', x: 2260, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'blood_berserker', x: 2800, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_dwarf_king', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'War-Hulk Executioner', customHp: 25, isBigBoss: false },
    ],
  }),
  makeFinalBossRoom({
    raidId: 'barbaric_nation',
    env: 'barbaric',
    prefix: 'bn',
    name: 'Final Boss · Great Pyre of Ironhorn',
    bossName: 'Warchief Kragg Ironhorn · Blood-Titan',
    bossType: 'boss_forge_lord',
    doorLabel: 'Claim Ironhorn War-Tusk & Return to Camp',
    theme: BARBARIC_THEME_A,
  }),
];

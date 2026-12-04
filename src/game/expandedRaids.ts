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
// 13. VELVET BLOOD CHATEAU (Rich Noble Mansion)
// ============================================================================
export const NOBLE_MANSION_RAID_ROOMS: StageDef[] = [
  makeExpandedRoom({
    raidId: 'noble_mansion',
    env: 'mansion',
    prefix: 'nm',
    index: 0,
    roomNumber: 1,
    name: 'Room 1/4 · Grand Marble Vestibule',
    bossName: 'Captain of the House Guard',
    nextLabel: 'Enter the Velvet Ballroom',
    theme: MANSION_THEME_A,
    layoutKind: 'stepped_keep',
    brazierLabel: 'Gilded Candelabra (+2 MP)',
    chestLabel: 'Aristocrat Jewelry Coffer (+Potion & Shards)',
    altarLabel: 'Marble Bust Shrine (Choose 1 of 3)',
    fountainLabel: 'Rose-Wine Fountain (+2 HP / +2 MP)',
    tunnelChestLabel: 'Vintage Wine-Cellar Chest (+Potion & Shards)',
    spawns: [
      { type: 'masquerade_fencer', x: 760, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'chandelier_imp', x: 1160, y: 490, facing: -1, patrolRadius: 170 },
      { type: 'velvet_butler', x: 1720, y: FLOOR, facing: -1, patrolRadius: 150 },
      { type: 'chandelier_imp', x: 2140, y: 500, facing: -1, patrolRadius: 150 },
      { type: 'masquerade_fencer', x: 2740, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_vampire_duelist', x: 3790, y: FLOOR, facing: -1, patrolRadius: 340, customName: 'Captain of the House Guard', customHp: 15, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'noble_mansion',
    env: 'mansion',
    prefix: 'nm',
    index: 1,
    roomNumber: 2,
    name: 'Room 2/4 · Chandelier Banquet Gallery',
    bossName: 'Lady Carmilla the Maître',
    nextLabel: 'Ascend to the Royal Library',
    theme: MANSION_THEME_B,
    layoutKind: 'high_spire',
    brazierLabel: 'Gilded Candelabra (+2 MP)',
    chestLabel: 'Silverware Treasury (+Potion & Shards)',
    altarLabel: 'Velvet Canopy Altar (Choose 1 of 3)',
    fountainLabel: 'Crystal Chalice Font (+2 HP / +2 MP)',
    tunnelChestLabel: 'Servant Corridor Stash (+Potion & Shards)',
    spawns: [
      { type: 'masquerade_fencer', x: 760, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'chandelier_imp', x: 1120, y: 455, facing: -1, patrolRadius: 160 },
      { type: 'chandelier_imp', x: 1680, y: 510, facing: -1, patrolRadius: 170 },
      { type: 'velvet_butler', x: 2220, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'masquerade_fencer', x: 2780, y: 555, facing: -1, patrolRadius: 140 },
      { type: 'boss_banshee', x: 3790, y: FLOOR, facing: -1, patrolRadius: 350, customName: 'Lady Carmilla the Maître', customHp: 18, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'noble_mansion',
    env: 'mansion',
    prefix: 'nm',
    index: 2,
    roomNumber: 3,
    name: 'Room 3/4 · Gilded Portrait Library',
    bossName: 'Clockwork Majordomo',
    nextLabel: 'Enter the Crimson Conservatory',
    theme: MANSION_THEME_A,
    layoutKind: 'split_decks',
    brazierLabel: 'Gilded Candelabra (+2 MP)',
    chestLabel: 'Sealed Tax-Vault Chest (+Potion & Shards)',
    altarLabel: 'Archivist Lectern (Choose 1 of 3)',
    fountainLabel: 'Rose-Wine Fountain (+2 HP / +2 MP)',
    tunnelChestLabel: 'Secret Bookcase Stash (+Potion & Shards)',
    spawns: [
      { type: 'velvet_butler', x: 800, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'masquerade_fencer', x: 1520, y: 615, facing: -1, patrolRadius: 140 },
      { type: 'velvet_butler', x: 1960, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'chandelier_imp', x: 2380, y: 500, facing: -1, patrolRadius: 180 },
      { type: 'masquerade_fencer', x: 2820, y: FLOOR, facing: -1, patrolRadius: 160 },
      { type: 'boss_colossus', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Clockwork Majordomo', customHp: 22, isBigBoss: false },
    ],
  }),
  makeExpandedRoom({
    raidId: 'noble_mansion',
    env: 'mansion',
    prefix: 'nm',
    index: 3,
    roomNumber: 4,
    name: 'Room 4/4 · Masquerade Terrace',
    bossName: 'Inquisitor of House Vane',
    nextLabel: 'Enter Duke Vane’s Salon',
    theme: MANSION_THEME_B,
    layoutKind: 'gauntlet_hall',
    brazierLabel: 'Gilded Candelabra (+2 MP)',
    chestLabel: 'Duke’s Tribute Chest (+Potion & Shards)',
    altarLabel: 'Crimson Signet Shrine (Choose 1 of 3)',
    fountainLabel: 'Crystal Chalice Font (+2 HP / +2 MP)',
    tunnelChestLabel: 'Under-Terrace Vault (+Potion & Shards)',
    spawns: [
      { type: 'masquerade_fencer', x: 760, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'chandelier_imp', x: 1220, y: 490, facing: -1, patrolRadius: 180 },
      { type: 'velvet_butler', x: 1680, y: 680, facing: -1, patrolRadius: 140 },
      { type: 'velvet_butler', x: 2240, y: FLOOR, facing: -1, patrolRadius: 170 },
      { type: 'chandelier_imp', x: 2800, y: 490, facing: -1, patrolRadius: 180 },
      { type: 'boss_malakor', x: 3790, y: FLOOR, facing: -1, patrolRadius: 360, customName: 'Inquisitor of House Vane', customHp: 25, isBigBoss: false },
    ],
  }),
  makeFinalBossRoom({
    raidId: 'noble_mansion',
    env: 'mansion',
    prefix: 'nm',
    name: 'Final Boss · Velvet Blood Grand Salon',
    bossName: 'Duke Aurelius Vane · Gilded Sovereign',
    bossType: 'boss_valerius',
    doorLabel: 'Claim Gilded Velvet Signet & Return to Camp',
    theme: MANSION_THEME_A,
  }),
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

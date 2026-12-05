import { buildEnemies, EnemySpawn } from './level';
import { StageDef } from './types';

// ============================================================================
// RAID 2: GOBLIN IRON-SPIKE FORTRESS — 5 HANDCRAFTED MULTI-LAYER STAGES
// Every stage features true 4-to-5-stratum architecture BOTH ABOVE (watchtower
// bone-scaffolds, hanging prison-cage skyways, slaughter gantries, totem lofts)
// AND BELOW (sapper warren burrows, greased ore-chute cellars, bile-kennel pits,
// two-tier oubliette dungeons & sub-altar sacrificial bone-pits), preserving
// ALL Captive Cages, Horn-Caller swarms, and all 5 unique Goblin Bosses!
// ============================================================================

const GOBLIN_THEMES: Record<1 | 2 | 3 | 4 | 5, StageDef['theme']> = {
  1: {
    skyTop: '#09080c',
    skyBottom: '#381b14',
    moonColor: '#fca5a5',
    parallaxColor: '#151412',
    archColor: 'rgba(34, 27, 22, 0.82)',
    windowColor: 'rgba(220, 38, 38, 0.32)',
    stoneFill: '#332419',
    stoneTop: '#7c3416',
    bossFloorTop: '#9a3412',
  },
  2: {
    skyTop: '#0b0807',
    skyBottom: '#3b190f',
    moonColor: '#f87171',
    parallaxColor: '#17110e',
    archColor: 'rgba(42, 30, 22, 0.84)',
    windowColor: 'rgba(234, 88, 12, 0.34)',
    stoneFill: '#2d1c15',
    stoneTop: '#8a2b17',
    bossFloorTop: '#991b1b',
  },
  3: {
    skyTop: '#060c09',
    skyBottom: '#1f3323',
    moonColor: '#86efac',
    parallaxColor: '#101813',
    archColor: 'rgba(26, 36, 30, 0.86)',
    windowColor: 'rgba(74, 222, 128, 0.28)',
    stoneFill: '#1d241f',
    stoneTop: '#4d5d2b',
    bossFloorTop: '#4d7c0f',
  },
  4: {
    skyTop: '#07080d',
    skyBottom: '#271a24',
    moonColor: '#cbd5e1',
    parallaxColor: '#11131a',
    archColor: 'rgba(30, 34, 42, 0.88)',
    windowColor: 'rgba(185, 28, 28, 0.32)',
    stoneFill: '#1b1f26',
    stoneTop: '#6b2727',
    bossFloorTop: '#7f1d1d',
  },
  5: {
    skyTop: '#050206',
    skyBottom: '#380914',
    moonColor: '#ff1e42',
    parallaxColor: '#0e070c',
    archColor: 'rgba(24, 12, 18, 0.92)',
    windowColor: 'rgba(220, 38, 38, 0.45)',
    stoneFill: '#181116',
    stoneTop: '#7f1d1d',
    bossFloorTop: '#991b1b',
  },
};

// ----------------------------------------------------------------------------
// STAGE 1: FORTRESS ENTRANCE & IRON-SPIKE GATEHOUSE (5240 x 1740)
// Top Layers: Bone-Totem Watchtowers, Hanging Gallows & Loot Loft (y = 260..760)
// Mid Layer:  Iron-Spike Gatehouse, Ramparts & Boss Courtyard (y = 780..1080)
// Bottom Layers: Sapper Warren Burrows & Ore-Chute Smuggler Pit (y = 1320..1580)
// ----------------------------------------------------------------------------
const G1_W = 5240;
const G1_FLOOR = 1080;
const G1_SUB1 = 1320;
const G1_SUB2 = 1580;
const G1_H = 1740;

const G1_SPAWNS: EnemySpawn[] = [
  // Mid Courtyard & Ramparts
  { type: 'goblin_grunt', x: 430, y: G1_FLOOR, facing: -1, patrolRadius: 130, customHp: 1 },
  { type: 'goblin_skulker', x: 540, y: G1_FLOOR, facing: -1, patrolRadius: 150, customHp: 1 },
  { type: 'goblin_grunt', x: 1340, y: G1_FLOOR, facing: -1, patrolRadius: 140, customHp: 1 },
  { type: 'goblin_skulker', x: 1480, y: G1_FLOOR, facing: -1, patrolRadius: 150, customHp: 1 },
  { type: 'goblin_brute', x: 2660, y: G1_FLOOR, facing: -1, patrolRadius: 130, customHp: 4 },
  { type: 'goblin_grunt', x: 3260, y: G1_FLOOR, facing: -1, patrolRadius: 130, customHp: 1 },
  { type: 'goblin_skulker', x: 3420, y: G1_FLOOR, facing: -1, patrolRadius: 140, customHp: 1 },
  // Upper Watchtowers & Hanging Gallows
  { type: 'goblin_archer', x: 660, y: 740, facing: -1, patrolRadius: 75, customHp: 1 },
  { type: 'goblin_hornblower', x: 1380, y: 620, facing: -1, patrolRadius: 90, customHp: 2 },
  { type: 'goblin_bomber', x: 1760, y: 460, facing: -1, patrolRadius: 85, customHp: 2 },
  { type: 'goblin_archer', x: 2620, y: 500, facing: -1, patrolRadius: 95, customHp: 1 },
  { type: 'goblin_hornblower', x: 3180, y: 635, facing: -1, patrolRadius: 85, customHp: 2 },
  // Subterranean Sapper Burrows & Ore-Chute Tunnel
  { type: 'goblin_skulker', x: 1360, y: G1_SUB1, facing: 1, patrolRadius: 120, customHp: 1 },
  { type: 'goblin_grunt', x: 1860, y: G1_SUB2, facing: -1, patrolRadius: 140, customHp: 1 },
  { type: 'goblin_bomber', x: 2220, y: G1_SUB2, facing: -1, patrolRadius: 110, customHp: 2 },
  { type: 'goblin_skulker', x: 3180, y: G1_SUB1 + 60, facing: -1, patrolRadius: 130, customHp: 1 },
  // Stage 1 Boss: Skritch the Gate-Gnawer
  {
    type: 'boss_goblin_chief',
    x: 4860,
    y: G1_FLOOR,
    facing: -1,
    patrolRadius: 270,
    customName: 'Skritch the Gate-Gnawer',
    customHp: 16,
    isBigBoss: false,
  },
];

const GOBLIN_STAGE_1: StageDef = {
  index: 0,
  roomNumber: 1,
  raidId: 'goblin_camp',
  environment: 'goblin_camp',
  name: 'Stage 1/5 · Fortress Entrance & Iron-Spike Gatehouse',
  bossName: 'Skritch the Gate-Gnawer',
  worldWidth: G1_W,
  worldHeight: G1_H,
  floorY: G1_FLOOR,
  spawnX: 105,
  spawnY: G1_FLOOR,
  bossZoneStartX: 4120,
  exitDoorX: G1_W - 110,
  theme: GOBLIN_THEMES[1],
  platforms: [
    { id: 'g1-wl', x: -40, y: 0, w: 40, h: G1_H, style: 'goblin_spike_wall' },
    { id: 'g1-wr', x: G1_W, y: 0, w: 40, h: G1_H, style: 'goblin_spike_wall' },

    // === MAIN GATEHOUSE FLOOR (with Sapper Warren Grate Hatches) ===
    { id: 'g1-f1', x: 0, y: G1_FLOOR, w: 960, h: 660, style: 'goblin_spike_wall' },
    { id: 'g1-grate-1a', x: 960, y: G1_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g1-f2', x: 1095, y: G1_FLOOR, w: 1125, h: 46, style: 'goblin_spike_wall' },
    { id: 'g1-grate-1b', x: 2220, y: G1_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g1-f3', x: 2355, y: G1_FLOOR, w: 505, h: 46, style: 'goblin_spike_wall' },
    { id: 'g1-grate-2a', x: 2860, y: G1_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g1-f4', x: 2995, y: G1_FLOOR, w: 665, h: 46, style: 'goblin_spike_wall' },
    { id: 'g1-grate-2b', x: 3660, y: G1_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g1-f5', x: 3795, y: G1_FLOOR, w: 325, h: 660, style: 'goblin_spike_wall' },
    // Boss Courtyard Floor
    { id: 'g1-boss', x: 4120, y: G1_FLOOR, w: G1_W - 4120, h: 660, style: 'goblin_maw_altar' },

    // === BOTTOM STRATA: SAPPER BURROW WARREN & SMUGGLER ORE-CHUTE (x = 960..2800) ===
    { id: 'g1-sub1-step', x: 985, y: G1_FLOOR + 125, w: 125, h: 18, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g1-sub1-a', x: 1120, y: G1_SUB1, w: 520, h: 26, oneWay: true, style: 'goblin_burrow_dirt' },
    { id: 'g1-sub1-b', x: 1960, y: G1_SUB1, w: 360, h: 26, oneWay: true, style: 'goblin_burrow_dirt' },
    { id: 'g1-sub2-floor', x: 960, y: G1_SUB2, w: 1840, h: 160, style: 'goblin_burrow_dirt' },
    { id: 'g1-chute-1', x: 1260, y: G1_SUB2 - 20, w: 420, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g1-chute-2', x: 1740, y: G1_SUB2 - 20, w: 360, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g1-sub-cat1', x: 2232, y: G1_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    // Sealed Underground Sapper Plunder Vault (blocking secret wall at x = 2420)
    { id: 'g1-sv-ceil', x: 2390, y: G1_SUB2 - 210, w: 410, h: 32, style: 'goblin_burrow_dirt' },
    { id: 'g1-sv-back', x: 2770, y: G1_FLOOR + 46, w: 60, h: G1_H - G1_FLOOR, style: 'goblin_burrow_dirt' },

    // === BOTTOM STRATA: GATEHOUSE BASTION MINE-TUNNEL (x = 2830..3795) ===
    { id: 'g1-crypt-floor', x: 2830, y: G1_SUB1 + 70, w: 965, h: 350, style: 'goblin_burrow_dirt' },
    { id: 'g1-crypt-step', x: 2890, y: G1_FLOOR + 145, w: 135, h: 18, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g1-crypt-chute', x: 3090, y: G1_SUB1 + 50, w: 440, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g1-sub-cat2', x: 3672, y: G1_SUB1 + 46, w: 112, h: 24, oneWay: true, style: 'goblin_spring_catapult' },

    // === MID STRATUM: SPIKED GATEHOUSE PLATFORMS & CATAPULTS ===
    { id: 'g1-p1a', x: 460, y: 945, w: 230, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g1-cat-1', x: 820, y: G1_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g1-p2a', x: 1200, y: 910, w: 260, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g1-p2b', x: 1580, y: 820, w: 240, h: 20, oneWay: true, style: 'goblin_cage_deck', crumbling: true },
    { id: 'g1-p2c', x: 1940, y: 930, w: 230, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g1-cat-2', x: 2410, y: G1_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g1-p3a', x: 2780, y: 905, w: 260, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g1-p3b', x: 3260, y: 840, w: 240, h: 20, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g1-cat-3', x: 3870, y: G1_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },

    // === TOP STRATA: BONE-TOTEM WATCHTOWERS, GALLOWS BRIDGES & LOOT LOFT (y = 260..750) ===
    { id: 'g1-top-1', x: 540, y: 740, w: 260, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g1-top-2', x: 890, y: 580, w: 280, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g1-top-3', x: 1260, y: 620, w: 270, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g1-top-4', x: 1620, y: 460, w: 290, h: 22, oneWay: true, style: 'goblin_scrap_scaffold' },
    // Sealed Watchtower Attic Plunder Loft (y = 360, blocking secret wall at x = 2020)
    { id: 'g1-attic-fl', x: 1970, y: 365, w: 460, h: 26, style: 'goblin_spike_wall' },
    { id: 'g1-attic-cl', x: 2000, y: 170, w: 430, h: 26, style: 'goblin_spike_wall' },
    { id: 'g1-attic-bk', x: 2400, y: 170, w: 34, h: 220, style: 'goblin_spike_wall' },
    { id: 'g1-top-5', x: 2490, y: 500, w: 300, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g1-top-6', x: 2890, y: 430, w: 260, h: 20, oneWay: true, style: 'goblin_cage_deck', crumbling: true },
    { id: 'g1-top-7', x: 3080, y: 635, w: 280, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g1-top-8', x: 3560, y: 575, w: 280, h: 22, oneWay: true, style: 'goblin_cage_deck' },

    // === BOSS ARENA: SKRITCH'S IRON-SPIKE GATEHOUSE ===
    { id: 'g1-bf-l', x: 4175, y: G1_FLOOR - 24, w: 100, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g1-bf-r', x: 5025, y: G1_FLOOR - 24, w: 100, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g1-bp-l', x: 4330, y: G1_FLOOR - 140, w: 210, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g1-bp-r', x: 4780, y: G1_FLOOR - 140, w: 210, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g1-br-mid', x: 4535, y: G1_FLOOR - 305, w: 255, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g1-br-hi-l', x: 4240, y: G1_FLOOR - 460, w: 205, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g1-br-hi-r', x: 4865, y: G1_FLOOR - 460, w: 205, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
  ],
  customSecretWalls: [
    { id: 'g1-sw-warren', x: 2420, y: G1_SUB2 - 178, w: 38, h: 178, hp: 3, rewardRelic: true, blocking: true },
    { id: 'g1-sw-attic', x: 2025, y: 196, w: 36, h: 169, hp: 3, rewardRelic: false, blocking: true },
  ],
  torches: [
    { x: 180, y: G1_FLOOR - 105, phase: 0.3 },
    { x: 1420, y: G1_FLOOR - 105, phase: 1.5 },
    { x: 2640, y: G1_FLOOR - 105, phase: 2.6 },
    { x: 4440, y: G1_FLOOR - 120, phase: 0.8 },
    { x: 4940, y: G1_FLOOR - 120, phase: 2.3 },
    // Upper Watchtower Torches
    { x: 1020, y: 495, phase: 1.2 },
    { x: 2630, y: 415, phase: 2.4 },
    // Warren Torches
    { x: 1320, y: G1_SUB1 - 80, phase: 0.9 },
    { x: 1920, y: G1_SUB2 - 90, phase: 2.1 },
    { x: 2610, y: G1_SUB2 - 90, phase: 3.3 },
  ],
  interactables: [
    { id: 'g1-brz', kind: 'brazier', x: 220, y: G1_FLOOR, label: 'Gatehouse Signal Fire (+2 MP)', used: false },
    { id: 'g1-cage1', kind: 'captive_cage', x: 1030, y: 580, label: 'Break Gallows Cage · Free Captive Villager', used: false },
    { id: 'g1-attic-vault', kind: 'secret_cache', x: 2230, y: 365, label: 'Watchtower Plunder Hoard (+Shards & Relic)', used: false },
    { id: 'g1-altar', kind: 'upgrade_altar', x: 1540, y: G1_FLOOR, label: 'Bone-Spike War-Totem (Choose 1 of 3)', used: false },
    { id: 'g1-cage2', kind: 'captive_cage', x: 2640, y: 500, label: 'Unlock Watchtower Cage · Free Hostage', used: false },
    { id: 'g1-warren-vault', kind: 'secret_cache', x: 2610, y: G1_SUB2, label: 'Sapper Smuggler Hoard (+Potion, Shards & Relic)', used: false },
    { id: 'g1-crypt-cage', kind: 'captive_cage', x: 3310, y: G1_SUB1 + 70, label: 'Break Tunnel Cage · Free Miner Captive', used: false },
    { id: 'g1-font', kind: 'fountain', x: 4215, y: G1_FLOOR, label: 'Dark Rain-Cistern (+2 HP / +2 MP)', used: false },
    { id: 'g1-door', kind: 'exit_door', x: G1_W - 110, y: G1_FLOOR, label: 'Breach Stage 2 · Inside the Fortress', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'g1-h1', x: 700, y: G1_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'g1-h2', x: 1980, y: G1_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'g1-h3', x: 1240, y: G1_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) => buildEnemies(G1_SPAWNS, 0, m, f),
};

// ----------------------------------------------------------------------------
// STAGE 2: INSIDE THE FORTRESS & SLAUGHTER-HALLS (5360 x 1780)
// Top Layers: Smokestack Gantries, Tar-Grate Bridges & Butcher Loft (y = 200..740)
// Mid Layer:  Slaughter-Hall Conveyors, Ramparts & Boss Arena (y = 760..1080)
// Bottom Layers: 2-Tier Smuggler Ore-Chute Cellar & Tar-Sluice (y = 1330..1610)
// ----------------------------------------------------------------------------
const G2_W = 5360;
const G2_FLOOR = 1080;
const G2_SUB1 = 1330;
const G2_SUB2 = 1610;
const G2_H = 1780;

const G2_SPAWNS: EnemySpawn[] = [
  // Main Slaughter-Halls
  { type: 'goblin_grunt', x: 460, y: G2_FLOOR, facing: -1, patrolRadius: 140, customHp: 1 },
  { type: 'goblin_skulker', x: 560, y: G2_FLOOR, facing: -1, patrolRadius: 150, customHp: 1 },
  { type: 'goblin_jailer', x: 1640, y: G2_FLOOR, facing: -1, patrolRadius: 130, customHp: 3 },
  { type: 'goblin_brute', x: 1940, y: G2_FLOOR, facing: -1, patrolRadius: 135, customHp: 4 },
  { type: 'goblin_grunt', x: 2920, y: G2_FLOOR, facing: -1, patrolRadius: 140, customHp: 1 },
  { type: 'goblin_skulker', x: 3080, y: G2_FLOOR, facing: -1, patrolRadius: 150, customHp: 1 },
  { type: 'goblin_bomber', x: 3520, y: G2_FLOOR, facing: -1, patrolRadius: 120, customHp: 2 },
  // Upper Smokestack Gantries & Butcher Lofts
  { type: 'goblin_archer', x: 820, y: 615, facing: -1, patrolRadius: 95, customHp: 1 },
  { type: 'goblin_hornblower', x: 1220, y: 470, facing: -1, patrolRadius: 85, customHp: 2 },
  { type: 'goblin_archer', x: 1940, y: 400, facing: -1, patrolRadius: 95, customHp: 1 },
  { type: 'goblin_bomber', x: 2540, y: 540, facing: -1, patrolRadius: 85, customHp: 2 },
  { type: 'goblin_hornblower', x: 3120, y: 430, facing: -1, patrolRadius: 90, customHp: 2 },
  { type: 'goblin_shaman', x: 3560, y: 590, facing: -1, patrolRadius: 145, customHp: 2 },
  // Subterranean Smuggler Ore-Chute Cellar & Tar-Sluice
  { type: 'goblin_skulker', x: 1420, y: G2_SUB1, facing: 1, patrolRadius: 130, customHp: 1 },
  { type: 'goblin_jailer', x: 2040, y: G2_SUB2, facing: -1, patrolRadius: 140, customHp: 3 },
  { type: 'goblin_brute', x: 2760, y: G2_SUB2, facing: -1, patrolRadius: 135, customHp: 4 },
  { type: 'goblin_bomber', x: 3260, y: G2_SUB1, facing: -1, patrolRadius: 115, customHp: 2 },
  // Stage 2 Boss: Warchief Kragmash
  {
    type: 'boss_goblin_warlord',
    x: 4980,
    y: G2_FLOOR,
    facing: -1,
    patrolRadius: 275,
    customName: 'Warchief Kragmash · Fortress Butcher',
    customHp: 22,
    isBigBoss: false,
    customScaleW: 68,
    customScaleH: 98,
  },
];

const GOBLIN_STAGE_2: StageDef = {
  index: 1,
  roomNumber: 2,
  raidId: 'goblin_camp',
  environment: 'goblin_camp',
  name: 'Stage 2/5 · Inside the Fortress & Slaughter-Halls',
  bossName: 'Warchief Kragmash · Fortress Butcher',
  worldWidth: G2_W,
  worldHeight: G2_H,
  floorY: G2_FLOOR,
  spawnX: 105,
  spawnY: G2_FLOOR,
  bossZoneStartX: 4220,
  exitDoorX: G2_W - 110,
  theme: GOBLIN_THEMES[2],
  platforms: [
    { id: 'g2-wl', x: -40, y: 0, w: 40, h: G2_H, style: 'goblin_spike_wall' },
    { id: 'g2-wr', x: G2_W, y: 0, w: 40, h: G2_H, style: 'goblin_spike_wall' },

    // === MAIN SLAUGHTER-HALL FLOOR ===
    { id: 'g2-f1', x: 0, y: G2_FLOOR, w: 920, h: 700, style: 'goblin_spike_wall' },
    { id: 'g2-grate-1', x: 920, y: G2_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g2-f2', x: 1055, y: G2_FLOOR, w: 1185, h: 48, style: 'goblin_spike_wall' },
    { id: 'g2-grate-2', x: 2240, y: G2_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g2-f3', x: 2375, y: G2_FLOOR, w: 1345, h: 48, style: 'goblin_spike_wall' },
    { id: 'g2-grate-3', x: 3720, y: G2_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g2-f4', x: 3855, y: G2_FLOOR, w: 365, h: 700, style: 'goblin_spike_wall' },
    { id: 'g2-boss', x: 4220, y: G2_FLOOR, w: G2_W - 4220, h: 700, style: 'goblin_maw_altar' },

    // === BOTTOM STRATA: 2-TIER SMUGGLER ORE-CHUTE CELLAR (x = 920..3855) ===
    { id: 'g2-sub1-step', x: 945, y: G2_FLOOR + 130, w: 130, h: 18, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g2-sub1-a', x: 1140, y: G2_SUB1, w: 540, h: 26, oneWay: true, style: 'goblin_burrow_dirt' },
    { id: 'g2-sub1-b', x: 2880, y: G2_SUB1, w: 520, h: 26, oneWay: true, style: 'goblin_burrow_dirt' },
    { id: 'g2-sub2-fl', x: 920, y: G2_SUB2, w: 2935, h: 170, style: 'goblin_burrow_dirt' },
    { id: 'g2-chute-l', x: 1320, y: G2_SUB2 - 20, w: 480, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g2-chute-r', x: 2380, y: G2_SUB2 - 20, w: 480, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g2-sub-cat-m', x: 2250, y: G2_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g2-sub-cat-e', x: 3732, y: G2_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    // Sealed Subterranean Ransom Treasury (blocking secret wall at x = 3300)
    { id: 'g2-sv-ceil', x: 3260, y: G2_SUB2 - 210, w: 430, h: 32, style: 'goblin_burrow_dirt' },
    { id: 'g2-sv-back', x: 3660, y: G2_SUB2 - 210, w: 34, h: 210, style: 'goblin_burrow_dirt' },

    // === MID STRATUM: SLAUGHTER CONVEYORS & TAR-GRATE CATWALKS ===
    { id: 'g2-m1', x: 400, y: 940, w: 240, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g2-cat-1', x: 780, y: G2_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g2-m2', x: 1240, y: 905, w: 280, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g2-m3', x: 1640, y: 785, w: 290, h: 20, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g2-m4', x: 2040, y: 905, w: 260, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: -1 },
    { id: 'g2-cat-2', x: 2440, y: G2_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g2-m5', x: 2820, y: 900, w: 280, h: 20, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g2-m6', x: 3260, y: 790, w: 270, h: 20, oneWay: true, style: 'goblin_cage_deck', crumbling: true },
    { id: 'g2-cat-3', x: 3920, y: G2_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },

    // === TOP STRATA: SMOKESTACK GANTRIES & BUTCHER ATTIC VAULT (y = 210..620) ===
    { id: 'g2-t1', x: 680, y: 615, w: 290, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g2-t2', x: 1080, y: 470, w: 290, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g2-t3', x: 1470, y: 425, w: 260, h: 20, oneWay: true, style: 'goblin_tar_grate', crumbling: true },
    { id: 'g2-t4', x: 1810, y: 400, w: 300, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    // Sealed Butcher Attic Vault (y = 335, blocking secret wall at x = 2230)
    { id: 'g2-attic-fl', x: 2180, y: 345, w: 460, h: 26, style: 'goblin_spike_wall' },
    { id: 'g2-attic-cl', x: 2210, y: 155, w: 430, h: 26, style: 'goblin_spike_wall' },
    { id: 'g2-attic-bk', x: 2610, y: 155, w: 34, h: 215, style: 'goblin_spike_wall' },
    { id: 'g2-t5', x: 2420, y: 540, w: 270, h: 22, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g2-t6', x: 2960, y: 430, w: 310, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g2-t7', x: 3420, y: 590, w: 290, h: 22, oneWay: true, style: 'goblin_tar_grate' },

    // === BOSS ARENA: KRAGMASH'S SLAUGHTER-FOUNDRY ===
    { id: 'g2-bf-l', x: 4275, y: G2_FLOOR - 24, w: 100, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g2-bf-r', x: 5150, y: G2_FLOOR - 24, w: 100, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g2-bp-l', x: 4430, y: G2_FLOOR - 140, w: 210, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g2-bp-r', x: 4895, y: G2_FLOOR - 140, w: 210, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: -1 },
    { id: 'g2-br-mid', x: 4645, y: G2_FLOOR - 310, w: 260, h: 22, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g2-br-hi-l', x: 4350, y: G2_FLOOR - 465, w: 205, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g2-br-hi-r', x: 4980, y: G2_FLOOR - 465, w: 205, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
  ],
  customSecretWalls: [
    { id: 'g2-sw-cellar', x: 3300, y: G2_SUB2 - 178, w: 38, h: 178, hp: 3, rewardRelic: true, blocking: true },
    { id: 'g2-sw-attic', x: 2235, y: 181, w: 36, h: 164, hp: 3, rewardRelic: false, blocking: true },
  ],
  torches: [
    { x: 200, y: G2_FLOOR - 105, phase: 0.4 },
    { x: 1780, y: G2_FLOOR - 105, phase: 1.6 },
    { x: 3020, y: G2_FLOOR - 105, phase: 2.8 },
    { x: 4520, y: G2_FLOOR - 120, phase: 0.7 },
    { x: 5060, y: G2_FLOOR - 120, phase: 2.4 },
    // Upper Gantry Torches
    { x: 820, y: 525, phase: 1.1 },
    { x: 1960, y: 315, phase: 2.2 },
    { x: 3110, y: 345, phase: 0.9 },
    // Cellar Torches
    { x: 1410, y: G2_SUB1 - 80, phase: 1.5 },
    { x: 2260, y: G2_SUB2 - 90, phase: 2.9 },
    { x: 3480, y: G2_SUB2 - 90, phase: 0.6 },
  ],
  interactables: [
    { id: 'g2-brz', kind: 'brazier', x: 220, y: G2_FLOOR, label: 'Slaughter-Hall Brazier (+2 MP)', used: false },
    { id: 'g2-cage1', kind: 'captive_cage', x: 825, y: 615, label: 'Break Hanging Cage · Free Captive', used: false },
    { id: 'g2-attic-cache', kind: 'secret_cache', x: 2430, y: 345, label: 'Butcher Attic Plunder (+Shards & Relic)', used: false },
    { id: 'g2-altar', kind: 'upgrade_altar', x: 1780, y: G2_FLOOR, label: 'Butcher War-Totem (Choose 1 of 3)', used: false },
    { id: 'g2-cage2', kind: 'captive_cage', x: 3115, y: 430, label: 'Unlock High Gantry Cage · Free Hostage', used: false },
    { id: 'g2-cellar-chest', kind: 'chest', x: 1410, y: G2_SUB1, label: 'Smuggler Ore-Cart Chest (+Potion & Shards)', used: false },
    { id: 'g2-cellar-vault', kind: 'secret_cache', x: 3490, y: G2_SUB2, label: 'Ransom Treasury Vault (+Potion, Shards & Relic)', used: false },
    { id: 'g2-font', kind: 'fountain', x: 4315, y: G2_FLOOR, label: 'Fortress Trough (+2 HP / +2 MP)', used: false },
    { id: 'g2-door', kind: 'exit_door', x: G2_W - 110, y: G2_FLOOR, label: 'Descend to Stage 3 · The Soot-Barracks', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'g2-h1', x: 1240, y: G2_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'g2-h2', x: 2660, y: G2_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'g2-h3', x: 3040, y: G2_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) => buildEnemies(G2_SPAWNS, 0, m, f),
};

// ----------------------------------------------------------------------------
// STAGE 3: THE SOOT-BARRACKS & FLESH-KENNELS (5400 x 1760)
// Top Layers: Stacked Goblin Bunk-Lofts & Kennel Cages (y = 210..730)
// Mid Layer:  Bile-Pit Pier Chasm, Tar Bridges & Barracks (y = 750..1080)
// Bottom Layers: Flooded Bile-Kennel Pit Tunneling Under Chasm (y = 1330..1600)
// ----------------------------------------------------------------------------
const G3_W = 5400;
const G3_FLOOR = 1080;
const G3_SUB1 = 1330;
const G3_SUB2 = 1600;
const G3_H = 1760;

const G3_SPAWNS: EnemySpawn[] = [
  // Mid Barracks & Bile-Pit Piers
  { type: 'goblin_skulker', x: 500, y: G3_FLOOR, facing: -1, patrolRadius: 150, customHp: 1 },
  { type: 'goblin_skulker', x: 600, y: G3_FLOOR, facing: -1, patrolRadius: 150, customHp: 1 },
  { type: 'goblin_jailer', x: 1320, y: G3_FLOOR, facing: -1, patrolRadius: 125, customHp: 3 },
  { type: 'goblin_brute', x: 2140, y: 980, facing: -1, patrolRadius: 125, customHp: 4 },
  { type: 'goblin_grunt', x: 3240, y: G3_FLOOR, facing: -1, patrolRadius: 140, customHp: 1 },
  { type: 'goblin_jailer', x: 3440, y: G3_FLOOR, facing: -1, patrolRadius: 130, customHp: 3 },
  { type: 'goblin_bomber', x: 3740, y: G3_FLOOR, facing: -1, patrolRadius: 115, customHp: 2 },
  // Upper Bunk-Lofts & Kennel Walkways
  { type: 'goblin_archer', x: 820, y: 615, facing: -1, patrolRadius: 90, customHp: 1 },
  { type: 'goblin_shaman', x: 1240, y: 460, facing: -1, patrolRadius: 145, customHp: 2 },
  { type: 'goblin_hornblower', x: 1720, y: 600, facing: -1, patrolRadius: 85, customHp: 2 },
  { type: 'goblin_archer', x: 2160, y: 420, facing: -1, patrolRadius: 105, customHp: 1 },
  { type: 'goblin_hornblower', x: 2980, y: 455, facing: -1, patrolRadius: 90, customHp: 2 },
  { type: 'goblin_acolyte', x: 3560, y: 600, facing: -1, patrolRadius: 145, customHp: 2 },
  // Subterranean Flooded Bile-Kennel Pit
  { type: 'goblin_skulker', x: 1260, y: G3_SUB2, facing: 1, patrolRadius: 140, customHp: 1 },
  { type: 'goblin_skulker', x: 1940, y: G3_SUB2, facing: -1, patrolRadius: 145, customHp: 1 },
  { type: 'goblin_jailer', x: 2560, y: G3_SUB2, facing: -1, patrolRadius: 135, customHp: 3 },
  { type: 'goblin_bomber', x: 3040, y: G3_SUB2, facing: -1, patrolRadius: 120, customHp: 2 },
  // Stage 3 Boss: Drillmaster Gnaw-Spine
  {
    type: 'boss_goblin_drillmaster',
    x: 5020,
    y: G3_FLOOR,
    facing: -1,
    patrolRadius: 275,
    customName: 'Drillmaster Gnaw-Spine',
    customHp: 24,
    isBigBoss: false,
  },
];

const GOBLIN_STAGE_3: StageDef = {
  index: 2,
  roomNumber: 3,
  raidId: 'goblin_camp',
  environment: 'goblin_camp',
  name: 'Stage 3/5 · The Soot-Barracks & Flesh-Kennels',
  bossName: 'Drillmaster Gnaw-Spine',
  worldWidth: G3_W,
  worldHeight: G3_H,
  floorY: G3_FLOOR,
  spawnX: 105,
  spawnY: G3_FLOOR,
  bossZoneStartX: 4240,
  exitDoorX: G3_W - 110,
  theme: GOBLIN_THEMES[3],
  platforms: [
    { id: 'g3-wl', x: -40, y: 0, w: 40, h: G3_H, style: 'goblin_spike_wall' },
    { id: 'g3-wr', x: G3_W, y: 0, w: 40, h: G3_H, style: 'goblin_spike_wall' },

    // === MAIN BARRACKS FLOOR & CENTRAL BILE-PIT PIER ===
    { id: 'g3-f1', x: 0, y: G3_FLOOR, w: 860, h: 680, style: 'goblin_spike_wall' },
    { id: 'g3-grate-1', x: 860, y: G3_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g3-f2', x: 995, y: G3_FLOOR, w: 565, h: 48, style: 'goblin_spike_wall' },
    // Suspended Central Kennel Pier Island over the Bile-Pit Chasm!
    { id: 'g3-br-l', x: 1620, y: 1015, w: 260, h: 20, oneWay: true, style: 'goblin_tar_grate', crumbling: true },
    { id: 'g3-pier', x: 1940, y: 980, w: 420, h: 120, style: 'goblin_spike_wall' },
    { id: 'g3-br-r', x: 2420, y: 1015, w: 260, h: 20, oneWay: true, style: 'goblin_tar_grate', crumbling: true },
    // East Barracks Landing
    { id: 'g3-f3', x: 2740, y: G3_FLOOR, w: 940, h: 48, style: 'goblin_spike_wall' },
    { id: 'g3-grate-2', x: 3680, y: G3_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g3-f4', x: 3815, y: G3_FLOOR, w: 425, h: 680, style: 'goblin_spike_wall' },
    { id: 'g3-boss', x: 4240, y: G3_FLOOR, w: G3_W - 4240, h: 680, style: 'goblin_maw_altar' },

    // === BOTTOM STRATA: FLOODED BILE-KENNEL PIT UNDER THE CHASM (x = 860..3815) ===
    { id: 'g3-sub2-fl', x: 860, y: G3_SUB2, w: 2955, h: 160, style: 'goblin_burrow_dirt' },
    { id: 'g3-sub1-l', x: 900, y: G3_SUB1, w: 240, h: 24, oneWay: true, style: 'goblin_burrow_dirt' },
    { id: 'g3-chute-1', x: 1180, y: G3_SUB2 - 20, w: 480, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g3-sub1-mid', x: 1740, y: G3_SUB1, w: 300, h: 24, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g3-sub-cat1', x: 1835, y: G3_SUB1 - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g3-chute-2', x: 2140, y: G3_SUB2 - 20, w: 500, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g3-sub-cat2', x: 2740, y: G3_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    // Sealed Kennel-Keeper Bone-Stash (blocking secret wall at x = 3240)
    { id: 'g3-sv-ceil', x: 3200, y: G3_SUB2 - 210, w: 430, h: 30, style: 'goblin_burrow_dirt' },
    { id: 'g3-sv-back', x: 3600, y: G3_SUB2 - 210, w: 34, h: 210, style: 'goblin_burrow_dirt' },
    { id: 'g3-sub-cat3', x: 3692, y: G3_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'goblin_spring_catapult' },

    // === MID & TOP STRATA: STACKED BUNK-LOFTS & HANGING KENNEL SKYWAY ===
    { id: 'g3-m1', x: 420, y: 920, w: 250, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g3-cat-1', x: 730, y: G3_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g3-m2', x: 1140, y: 880, w: 260, h: 20, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g3-m3', x: 1960, y: 760, w: 380, h: 22, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g3-m4', x: 2880, y: 890, w: 260, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g3-m5', x: 3320, y: 800, w: 270, h: 20, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g3-cat-2', x: 3920, y: G3_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'goblin_spring_catapult' },

    // Top Bunk-Lofts & Armory Vault (y = 210..620)
    { id: 'g3-t1', x: 680, y: 615, w: 290, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g3-t2', x: 1100, y: 460, w: 300, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g3-t3', x: 1580, y: 600, w: 280, h: 20, oneWay: true, style: 'goblin_tar_grate', crumbling: true },
    { id: 'g3-t4', x: 1980, y: 420, w: 340, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    // Sealed Barracks Armory Loft (y = 355, blocking secret wall at x = 2475)
    { id: 'g3-arm-fl', x: 2420, y: 365, w: 460, h: 26, style: 'goblin_spike_wall' },
    { id: 'g3-arm-cl', x: 2450, y: 170, w: 430, h: 26, style: 'goblin_spike_wall' },
    { id: 'g3-arm-bk', x: 2850, y: 170, w: 34, h: 220, style: 'goblin_spike_wall' },
    { id: 'g3-t5', x: 2890, y: 455, w: 300, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g3-t6', x: 3400, y: 600, w: 310, h: 22, oneWay: true, style: 'goblin_cage_deck' },

    // === BOSS ARENA: GNAW-SPINE'S TRAINING PIT ===
    { id: 'g3-bf-l', x: 4295, y: G3_FLOOR - 24, w: 100, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g3-bf-r', x: 5185, y: G3_FLOOR - 24, w: 100, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g3-bp-l', x: 4450, y: G3_FLOOR - 140, w: 210, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g3-bp-r', x: 4920, y: G3_FLOOR - 140, w: 210, h: 20, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g3-br-mid', x: 4660, y: G3_FLOOR - 310, w: 270, h: 22, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g3-br-hi', x: 4650, y: G3_FLOOR - 485, w: 290, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
  ],
  customSecretWalls: [
    { id: 'g3-sw-kennel', x: 3240, y: G3_SUB2 - 180, w: 38, h: 180, hp: 3, rewardRelic: true, blocking: true },
    { id: 'g3-sw-armory', x: 2475, y: 196, w: 36, h: 169, hp: 3, rewardRelic: false, blocking: true },
  ],
  torches: [
    { x: 210, y: G3_FLOOR - 105, phase: 0.2 },
    { x: 2140, y: 880, phase: 1.7 },
    { x: 3220, y: G3_FLOOR - 105, phase: 2.8 },
    { x: 4540, y: G3_FLOOR - 120, phase: 0.6 },
    { x: 5080, y: G3_FLOOR - 120, phase: 2.3 },
    // Upper Bunk Torches
    { x: 1240, y: 375, phase: 1.3 },
    { x: 2140, y: 335, phase: 2.5 },
    // Bile-Kennel Pit Torches
    { x: 1380, y: G3_SUB2 - 90, phase: 0.8 },
    { x: 2380, y: G3_SUB2 - 90, phase: 2.1 },
    { x: 3420, y: G3_SUB2 - 90, phase: 3.4 },
  ],
  interactables: [
    { id: 'g3-brz', kind: 'brazier', x: 220, y: G3_FLOOR, label: 'Barracks Tar-Bowl (+2 MP)', used: false },
    { id: 'g3-cage1', kind: 'captive_cage', x: 1250, y: 460, label: 'Break Kennel Cage · Free Captive Villager', used: false },
    { id: 'g3-shrine', kind: 'shrine', x: 2150, y: 420, label: 'Smoldering Forge Shrine (Ignite Weapon)', used: false },
    { id: 'g3-armory-vault', kind: 'secret_cache', x: 2670, y: 365, label: 'Barracks Armory Cache (+Shards & Relic)', used: false },
    { id: 'g3-altar', kind: 'upgrade_altar', x: 3120, y: G3_FLOOR, label: 'Barracks Bone-Totem (Choose 1 of 3)', used: false },
    { id: 'g3-cage2', kind: 'captive_cage', x: 3040, y: 455, label: 'Unlock High Kennel Cage · Free Captive', used: false },
    { id: 'g3-kennel-vault', kind: 'secret_cache', x: 3425, y: G3_SUB2, label: 'Kennel-Keeper Bone Hoard (+Potion, Shards & Relic)', used: false },
    { id: 'g3-font', kind: 'fountain', x: 4330, y: G3_FLOOR, label: 'Barracks Well (+2 HP / +2 MP)', used: false },
    { id: 'g3-door', kind: 'exit_door', x: G3_W - 110, y: G3_FLOOR, label: 'Descend to Stage 4 · The Hanging Prisons', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'g3-h1', x: 1180, y: G3_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'g3-h2', x: 2920, y: G3_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'g3-h3', x: 1880, y: G3_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) => buildEnemies(G3_SPAWNS, 1, m, f),
};

// ----------------------------------------------------------------------------
// STAGE 4: THE HANGING PRISONS & CAPTIVE VAULTS (5480 x 1800)
// Top Layers: 3-Tier Suspended Gibbet-Cage Sky-Prison (y = 185..730)
// Mid Layer:  Dungeon Cellblocks & Warden's Courtyard (y = 750..1080)
// Bottom Layers: 2-Tier Oubliette Dungeon & Confiscation Vaults (y = 1330..1620)
// ----------------------------------------------------------------------------
const G4_W = 5480;
const G4_FLOOR = 1080;
const G4_SUB1 = 1330;
const G4_SUB2 = 1620;
const G4_H = 1800;

const G4_SPAWNS: EnemySpawn[] = [
  // Main Cellblock Floor
  { type: 'goblin_grunt', x: 480, y: G4_FLOOR, facing: -1, patrolRadius: 130, customHp: 1 },
  { type: 'goblin_skulker', x: 580, y: G4_FLOOR, facing: -1, patrolRadius: 145, customHp: 1 },
  { type: 'goblin_jailer', x: 1580, y: G4_FLOOR, facing: -1, patrolRadius: 140, customHp: 3 },
  { type: 'goblin_skulker', x: 1720, y: G4_FLOOR, facing: -1, patrolRadius: 150, customHp: 1 },
  { type: 'goblin_jailer', x: 2940, y: G4_FLOOR, facing: -1, patrolRadius: 135, customHp: 3 },
  { type: 'goblin_brute', x: 3180, y: G4_FLOOR, facing: -1, patrolRadius: 130, customHp: 4 },
  // Suspended Hanging Gibbet-Cage Sky-Prison
  { type: 'goblin_hornblower', x: 760, y: 620, facing: -1, patrolRadius: 85, customHp: 2 },
  { type: 'goblin_archer', x: 1180, y: 465, facing: -1, patrolRadius: 90, customHp: 1 },
  { type: 'goblin_acolyte', x: 1940, y: 420, facing: -1, patrolRadius: 150, customHp: 2 },
  { type: 'goblin_acolyte', x: 2440, y: 540, facing: -1, patrolRadius: 150, customHp: 2 },
  { type: 'goblin_hornblower', x: 3020, y: 430, facing: -1, patrolRadius: 85, customHp: 2 },
  { type: 'goblin_acolyte', x: 3640, y: 585, facing: -1, patrolRadius: 145, customHp: 2 },
  // Two-Tier Oubliette Dungeon & Confiscation Vaults
  { type: 'goblin_jailer', x: 1380, y: G4_SUB1, facing: 1, patrolRadius: 125, customHp: 3 },
  { type: 'goblin_skulker', x: 2040, y: G4_SUB2, facing: -1, patrolRadius: 145, customHp: 1 },
  { type: 'goblin_jailer', x: 2740, y: G4_SUB1, facing: -1, patrolRadius: 120, customHp: 3 },
  { type: 'goblin_brute', x: 3120, y: G4_SUB2, facing: -1, patrolRadius: 135, customHp: 4 },
  // Stage 4 Boss: Warden Bone-Rattle
  {
    type: 'boss_goblin_warden',
    x: 5080,
    y: G4_FLOOR,
    facing: -1,
    patrolRadius: 285,
    customName: 'Warden Bone-Rattle',
    customHp: 28,
    isBigBoss: false,
  },
];

const GOBLIN_STAGE_4: StageDef = {
  index: 3,
  roomNumber: 4,
  raidId: 'goblin_camp',
  environment: 'goblin_camp',
  name: 'Stage 4/5 · The Hanging Prisons & Captive Vaults',
  bossName: 'Warden Bone-Rattle',
  worldWidth: G4_W,
  worldHeight: G4_H,
  floorY: G4_FLOOR,
  spawnX: 105,
  spawnY: G4_FLOOR,
  bossZoneStartX: 4320,
  exitDoorX: G4_W - 110,
  theme: GOBLIN_THEMES[4],
  platforms: [
    { id: 'g4-wl', x: -40, y: 0, w: 40, h: G4_H, style: 'goblin_spike_wall' },
    { id: 'g4-wr', x: G4_W, y: 0, w: 40, h: G4_H, style: 'goblin_spike_wall' },

    // === MAIN PRISON CELLBLOCK FLOOR ===
    { id: 'g4-f1', x: 0, y: G4_FLOOR, w: 920, h: 720, style: 'goblin_spike_wall' },
    { id: 'g4-grate-1', x: 920, y: G4_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g4-f2', x: 1055, y: G4_FLOOR, w: 1125, h: 48, style: 'goblin_spike_wall' },
    { id: 'g4-grate-2', x: 2180, y: G4_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g4-f3', x: 2315, y: G4_FLOOR, w: 1365, h: 48, style: 'goblin_spike_wall' },
    { id: 'g4-grate-3', x: 3680, y: G4_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g4-f4', x: 3815, y: G4_FLOOR, w: 505, h: 720, style: 'goblin_spike_wall' },
    { id: 'g4-boss', x: 4320, y: G4_FLOOR, w: G4_W - 4320, h: 720, style: 'goblin_maw_altar' },

    // === BOTTOM STRATA: TWO-TIER OUBLIETTE DUNGEON & CONFISCATION VAULTS (x = 920..3815) ===
    { id: 'g4-sub1-step', x: 940, y: G4_FLOOR + 130, w: 130, h: 18, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-sub1-a', x: 1120, y: G4_SUB1, w: 540, h: 26, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-sub1-b', x: 2440, y: G4_SUB1, w: 540, h: 26, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-sub2-fl', x: 920, y: G4_SUB2, w: 2895, h: 180, style: 'goblin_burrow_dirt' },
    { id: 'g4-chute-l', x: 1340, y: G4_SUB2 - 20, w: 460, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g4-sub-cat-m', x: 2190, y: G4_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g4-chute-r', x: 2440, y: G4_SUB2 - 20, w: 460, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g4-sub-cat-e', x: 3692, y: G4_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    // Sealed Oubliette Confiscation Vault (blocking secret wall at x = 3280)
    { id: 'g4-sv-ceil', x: 3240, y: G4_SUB2 - 210, w: 410, h: 32, style: 'goblin_burrow_dirt' },
    { id: 'g4-sv-back', x: 3620, y: G4_SUB2 - 210, w: 34, h: 210, style: 'goblin_burrow_dirt' },

    // === MID STRATUM: CELLBLOCK CATWALKS & WARDEN BRIDGES ===
    { id: 'g4-m1', x: 380, y: 940, w: 230, h: 20, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-cat-1', x: 785, y: G4_FLOOR - 24, w: 106, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g4-m2', x: 1420, y: 920, w: 265, h: 20, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-m3', x: 1780, y: 790, w: 290, h: 20, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g4-cat-2', x: 2040, y: G4_FLOOR - 24, w: 106, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g4-m4', x: 2660, y: 905, w: 280, h: 20, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-m5', x: 3060, y: 785, w: 270, h: 20, oneWay: true, style: 'goblin_scrap_scaffold', crumbling: true },
    { id: 'g4-cat-3', x: 3920, y: G4_FLOOR - 24, w: 106, h: 24, oneWay: true, style: 'goblin_spring_catapult' },

    // === TOP STRATA: SUSPENDED GIBBET-CAGE SKY-PRISON & ATTIC VAULT (y = 200..625) ===
    { id: 'g4-t1', x: 600, y: 620, w: 300, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-t2', x: 1020, y: 465, w: 300, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-t3', x: 1420, y: 435, w: 255, h: 20, oneWay: true, style: 'goblin_tar_grate', crumbling: true },
    { id: 'g4-t4', x: 1780, y: 420, w: 310, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    // Sealed Upper Warden Evidence Vault (y = 360, blocking secret wall at x = 2210)
    { id: 'g4-attic-fl', x: 2160, y: 365, w: 460, h: 26, style: 'goblin_spike_wall' },
    { id: 'g4-attic-cl', x: 2190, y: 170, w: 430, h: 26, style: 'goblin_spike_wall' },
    { id: 'g4-attic-bk', x: 2590, y: 170, w: 34, h: 220, style: 'goblin_spike_wall' },
    { id: 'g4-t5', x: 2320, y: 540, w: 280, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-t6', x: 2880, y: 430, w: 310, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g4-t7', x: 3480, y: 585, w: 310, h: 22, oneWay: true, style: 'goblin_cage_deck' },

    // === BOSS ARENA: WARDEN BONE-RATTLE'S GALLOWS ===
    { id: 'g4-bf-l', x: 4375, y: G4_FLOOR - 24, w: 100, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g4-bf-r', x: 5270, y: G4_FLOOR - 24, w: 100, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g4-bp-l', x: 4530, y: G4_FLOOR - 140, w: 210, h: 20, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-bp-r', x: 5015, y: G4_FLOOR - 140, w: 210, h: 20, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g4-br-mid', x: 4745, y: G4_FLOOR - 315, w: 270, h: 22, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g4-br-hi-l', x: 4460, y: G4_FLOOR - 475, w: 210, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g4-br-hi-r', x: 5080, y: G4_FLOOR - 475, w: 210, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
  ],
  customSecretWalls: [
    { id: 'g4-sw-oubliette', x: 3280, y: G4_SUB2 - 178, w: 38, h: 178, hp: 3, rewardRelic: true, blocking: true },
    { id: 'g4-sw-attic', x: 2215, y: 196, w: 36, h: 169, hp: 3, rewardRelic: false, blocking: true },
  ],
  torches: [
    { x: 200, y: G4_FLOOR - 105, phase: 0.4 },
    { x: 1680, y: G4_FLOOR - 105, phase: 1.7 },
    { x: 2980, y: G4_FLOOR - 105, phase: 2.9 },
    { x: 4560, y: G4_FLOOR - 120, phase: 0.6 },
    { x: 5160, y: G4_FLOOR - 120, phase: 2.7 },
    // Sky-Prison Torches
    { x: 750, y: 530, phase: 1.1 },
    { x: 1930, y: 335, phase: 2.4 },
    { x: 3030, y: 345, phase: 0.8 },
    // Oubliette Torches
    { x: 1380, y: G4_SUB1 - 80, phase: 1.5 },
    { x: 2040, y: G4_SUB2 - 90, phase: 2.8 },
    { x: 3450, y: G4_SUB2 - 90, phase: 0.5 },
  ],
  interactables: [
    { id: 'g4-brz', kind: 'brazier', x: 220, y: G4_FLOOR, label: 'Dungeon Brazier (+2 MP)', used: false },
    { id: 'g4-cage1', kind: 'captive_cage', x: 760, y: 620, label: 'Break Hanging Prison Cage · Free Captive', used: false },
    { id: 'g4-cage2', kind: 'captive_cage', x: 1560, y: 920, label: 'Unlock Cellblock Cage · Free Prisoner', used: false },
    { id: 'g4-altar', kind: 'upgrade_altar', x: 1930, y: 420, label: 'Cursed Prison Idol (Choose 1 of 3)', used: false },
    { id: 'g4-attic-vault', kind: 'secret_cache', x: 2410, y: 365, label: 'Warden Confiscation Loft (+Shards & Relic)', used: false },
    { id: 'g4-cage3', kind: 'captive_cage', x: 3040, y: 430, label: 'Break High Gibbet Cage · Free Captive Before the Ritual', used: false },
    { id: 'g4-sub-cage', kind: 'captive_cage', x: 1390, y: G4_SUB1, label: 'Break Oubliette Cell · Free Forgotten Captive', used: false },
    { id: 'g4-sub-font', kind: 'fountain', x: 2710, y: G4_SUB1, label: 'Oubliette Cistern (+2 HP / +2 MP)', used: false },
    { id: 'g4-oubliette-vault', kind: 'secret_cache', x: 3460, y: G4_SUB2, label: 'Deep Prisoner Treasury (+Potion, Shards & Relic)', used: false },
    { id: 'g4-font', kind: 'fountain', x: 4415, y: G4_FLOOR, label: 'Prison Cistern (+2 HP / +2 MP)', used: false },
    { id: 'g4-door', kind: 'exit_door', x: G4_W - 110, y: G4_FLOOR, label: 'Uncover the Truth · The Old God Ritual Sanctum (Final Boss)', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'g4-h1', x: 1260, y: G4_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'g4-h2', x: 2480, y: G4_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'g4-h3', x: 1240, y: G4_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) => buildEnemies(G4_SPAWNS, 1, m, f),
};

// ----------------------------------------------------------------------------
// STAGE 5: FINAL BOSS · THE OLD GOD'S RITUAL SANCTUM (2640 x 1580)
// Top Layers: Hanging Prison Bridges, Tar-Grates & Bone-Totem Lofts (y = 390..905)
// Mid Layer:  Flesh-Veined Ritual Obsidian Maw Altar (y = 1060)
// Bottom Layer: Sub-Altar Sacrificial Bone-Pit & Reliquary Bypass (y = 1380)
// ----------------------------------------------------------------------------
const G5_W = 2640;
const G5_FLOOR = 1060;
const G5_SUB = 1380;
const G5_H = 1580;

const G5_SPAWNS: EnemySpawn[] = [
  {
    type: 'boss_goblin_shaman',
    x: 1760,
    y: G5_FLOOR - 140,
    facing: -1,
    patrolRadius: 580,
    customName: 'High Shaman Malgrok · Herald of the Maw',
    customHp: 38,
    isBigBoss: true,
    customScaleW: 78,
    customScaleH: 118,
  },
  { type: 'goblin_acolyte', x: 1320, y: 690, facing: -1, patrolRadius: 160, customHp: 2 },
  { type: 'goblin_skulker', x: 1480, y: G5_FLOOR, facing: -1, patrolRadius: 185, customHp: 1 },
];

const GOBLIN_STAGE_5: StageDef = {
  index: 4,
  roomNumber: 5,
  raidId: 'goblin_camp',
  environment: 'goblin_camp',
  isBigBossRoom: true,
  name: "Final Boss · The Old God's Ritual Sanctum",
  bossName: 'High Shaman Malgrok · Herald of the Maw',
  worldWidth: G5_W,
  worldHeight: G5_H,
  floorY: G5_FLOOR,
  spawnX: 105,
  spawnY: G5_FLOOR,
  bossZoneStartX: 380,
  exitDoorX: G5_W - 115,
  theme: GOBLIN_THEMES[5],
  platforms: [
    { id: 'g5-wl', x: -40, y: 0, w: 40, h: G5_H, style: 'goblin_spike_wall' },
    { id: 'g5-wr', x: G5_W, y: 0, w: 40, h: G5_H, style: 'goblin_spike_wall' },

    // === MAIN RITUAL MAW ALTAR FLOOR (with Twin Grate Hatches into Sacrificial Bone-Pit!) ===
    { id: 'g5-fl-l', x: 0, y: G5_FLOOR, w: 640, h: 520, style: 'goblin_maw_altar' },
    { id: 'g5-grate-l', x: 640, y: G5_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g5-fl-m', x: 775, y: G5_FLOOR, w: 1090, h: 46, style: 'goblin_maw_altar' },
    { id: 'g5-grate-r', x: 1865, y: G5_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'g5-fl-r', x: 2000, y: G5_FLOOR, w: 640, h: 520, style: 'goblin_maw_altar' },

    // === BOTTOM STRATUM: SUB-ALTAR SACRIFICIAL BONE-PIT (x = 640..2000) ===
    { id: 'g5-sub-fl', x: 640, y: G5_SUB, w: 1360, h: 200, style: 'goblin_burrow_dirt' },
    { id: 'g5-sub-cat-l', x: 652, y: G5_SUB - 24, w: 110, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g5-sub-cat-r', x: 1878, y: G5_SUB - 24, w: 110, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g5-sub-chute-l', x: 820, y: G5_SUB - 20, w: 320, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: 1 },
    { id: 'g5-sub-chute-r', x: 1500, y: G5_SUB - 20, w: 320, h: 20, oneWay: true, style: 'goblin_ore_chute', conveyorDir: -1 },
    // Hidden Cult Offering Alcove beneath the Maw Altar (blocking secret wall at x = 1195)
    { id: 'g5-sub-alc-cl', x: 1165, y: G5_SUB - 195, w: 310, h: 28, style: 'goblin_burrow_dirt' },
    { id: 'g5-sub-alc-bk', x: 1445, y: G5_SUB - 195, w: 30, h: 195, style: 'goblin_burrow_dirt' },

    // === FLANKING CORNER SIEGE CATAPULTS & SPIKED MONOLITHS ===
    { id: 'g5-cat-l', x: 465, y: G5_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },
    { id: 'g5-cat-r', x: 2065, y: G5_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'goblin_spring_catapult' },

    // === TOP STRATA: 3-TIER RITUAL SCAFFOLDS, HANGING PRISON DECKS & TOTEM LOFTS ===
    { id: 'g5-t1-l', x: 610, y: 905, w: 260, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g5-t1-c', x: 1160, y: 825, w: 320, h: 22, oneWay: true, style: 'goblin_tar_grate' },
    { id: 'g5-t1-r', x: 1770, y: 905, w: 260, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g5-t2-l', x: 540, y: 695, w: 265, h: 22, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g5-t2-c', x: 1120, y: 615, w: 400, h: 22, oneWay: true, style: 'goblin_cage_deck' },
    { id: 'g5-t2-r', x: 1835, y: 695, w: 265, h: 22, oneWay: true, style: 'goblin_scrap_scaffold' },
    { id: 'g5-t3-l', x: 675, y: 465, w: 245, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g5-t3-c', x: 1145, y: 390, w: 350, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
    { id: 'g5-t3-r', x: 1720, y: 465, w: 245, h: 24, oneWay: true, style: 'goblin_bone_scaffold' },
  ],
  customSecretWalls: [
    { id: 'g5-sw-pit', x: 1195, y: G5_SUB - 167, w: 36, h: 167, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 240, y: G5_FLOOR - 115, phase: 0.4 },
    { x: 760, y: G5_FLOOR - 125, phase: 1.6 },
    { x: 1320, y: G5_FLOOR - 140, phase: 2.8 },
    { x: 1880, y: G5_FLOOR - 125, phase: 1.1 },
    { x: 2400, y: G5_FLOOR - 115, phase: 3.4 },
    // Upper Ritual Scaffold Torches
    { x: 740, y: 800, phase: 1.2 },
    { x: 1900, y: 800, phase: 2.5 },
    { x: 1320, y: 520, phase: 0.7 },
    // Sub-Altar Bone-Pit Torches
    { x: 960, y: G5_SUB - 85, phase: 1.8 },
    { x: 1680, y: G5_SUB - 85, phase: 3.1 },
  ],
  interactables: [
    { id: 'g5-brz', kind: 'brazier', x: 185, y: G5_FLOOR, label: 'Blood-Ritual Brazier (+2 MP)', used: false },
    { id: 'g5-cage', kind: 'captive_cage', x: 310, y: G5_FLOOR, label: 'Free Last Captive Before the Altar', used: false },
    { id: 'g5-sub-cache', kind: 'secret_cache', x: 1340, y: G5_SUB, label: 'Maw Offering Pit (+Potion, Shards & Relic)', used: false },
    { id: 'g5-door', kind: 'exit_door', x: G5_W - 115, y: G5_FLOOR, label: 'Shatter the Macabre Rite & Escape the Fortress', used: false, locked: true },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) => buildEnemies(G5_SPAWNS, 0, m, f),
};

export const GOBLIN_RAID_ROOMS: StageDef[] = [
  GOBLIN_STAGE_1,
  GOBLIN_STAGE_2,
  GOBLIN_STAGE_3,
  GOBLIN_STAGE_4,
  GOBLIN_STAGE_5,
];

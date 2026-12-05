import { buildEnemies, EnemySpawn } from './level';
import { Platform, StageDef } from './types';

/**
 * WEEPING NECROPOLIS — Handcrafted 4–5 Stratum Multi-Layer Raid (Stages 1–5)
 *
 * Every stage features:
 *  - Layers ON TOP: Weeping willow canopies, wrought-iron cemetery balconies,
 *    multi-tier belfry bell-shafts, hanging bone-bridges, and royal coffin galleries.
 *  - Main Stratum: Graveyard slabs, miasma bogs, tomb dividers, drop-through crypt grates,
 *    and dedicated boss arenas.
 *  - Layers BELOW: Cutaway subterranean ossuary catacombs, directional River Styx soul-canals
 *    (`necro_styx_current`), secret crypt vaults behind breakable walls, and depth-scaled
 *    `necro_soul_geyser` lifts launching cleanly back to the surface.
 *  - 100% bespoke Necropolis enemy & boss roster (zero legacy shared mobs).
 */

// ============================================================================
// STAGE 1 · MOONLIT GRAVEYARD & TOMB ROWS
// Upper Weeping Willow Canopy & Mausoleum Roofs + Subterranean Thriller Crypt & Styx Canal
// ============================================================================
const N1_W = 5440;
const N1_FLOOR = 1080;
const N1_H = 1760;

const N1_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N1_H, style: 'pillar' },
  { id: 'wall-right', x: N1_W, y: 0, w: 40, h: N1_H, style: 'pillar' },

  // --- SECTOR 1: OUTER CHURCHYARD & WEST BURIAL VAULT (x: 0..1180) ---
  { id: 'n1-g1a', x: 0, y: N1_FLOOR, w: 380, h: 90, style: 'stone' },
  { id: 'n1-grate-w1', x: 380, y: N1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n1-g1b', x: 500, y: N1_FLOOR, w: 430, h: 90, style: 'stone' },
  { id: 'n1-grate-w2', x: 930, y: N1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n1-g1c', x: 1050, y: N1_FLOOR, w: 150, h: 90, style: 'stone' },

  { id: 'n1-mire1', x: 540, y: N1_FLOOR - 6, w: 210, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n1-vent1', x: 250, y: N1_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-tomb1', x: 830, y: N1_FLOOR - 115, w: 96, h: 115, style: 'necro_tomb_wall' },

  // Upper Layer (Willow Canopy & Churchyard Fence Terrace)
  { id: 'n1-p1', x: 210, y: N1_FLOOR - 125, w: 200, h: 18, oneWay: true, style: 'necro_willow_bough' },
  { id: 'n1-p2', x: 490, y: N1_FLOOR - 235, w: 220, h: 18, oneWay: true, style: 'necro_iron_fence' },
  { id: 'n1-r1', x: 375, y: N1_FLOOR - 410, w: 270, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n1-r1b', x: 745, y: N1_FLOOR - 355, w: 230, h: 18, oneWay: true, style: 'necro_willow_bough' },

  // Subterranean Layer West: Shallow Crypt Vault (y = 1430)
  { id: 'n1-subw-l', x: 240, y: N1_FLOOR + 90, w: 50, h: 360, style: 'necro_tomb_wall' },
  { id: 'n1-subw-r', x: 1120, y: N1_FLOOR + 90, w: 50, h: 360, style: 'necro_tomb_wall' },
  { id: 'n1-subw-floor', x: 240, y: N1_FLOOR + 350, w: 930, h: 330, style: 'necro_ossuary_slab' },
  { id: 'n1-subw-mid', x: 540, y: N1_FLOOR + 220, w: 240, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n1-subw-vent', x: 942, y: N1_FLOOR + 334, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },

  // --- SECTOR 2: HILLSIDE MAUSOLEUM ROWS & OVERHANGING WILLOWS (x: 1295..2230) ---
  { id: 'n1-g2', x: 1295, y: N1_FLOOR - 55, w: 945, h: 280, style: 'stone' },
  { id: 'n1-vent2', x: 1335, y: N1_FLOOR - 71, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-p3', x: 1450, y: N1_FLOOR - 180, w: 215, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n1-pil1', x: 1715, y: N1_FLOOR - 225, w: 105, h: 170, style: 'necro_tomb_wall' },
  { id: 'n1-p4', x: 1855, y: N1_FLOOR - 260, w: 235, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },
  // High Canopy Rooftops (Secret Upper Mausoleum Chamber at x: 1875..2190, y: 580!)
  { id: 'n1-r2a', x: 1460, y: N1_FLOOR - 425, w: 270, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n1-r2b', x: 1810, y: N1_FLOOR - 495, w: 380, h: 22, style: 'necro_ossuary_slab' },
  { id: 'n1-r2-roof', x: 1885, y: N1_FLOOR - 645, w: 305, h: 24, style: 'necro_ossuary_slab' },
  { id: 'n1-r2-back', x: 2168, y: N1_FLOOR - 621, w: 22, h: 126, style: 'necro_tomb_wall' },

  // --- SECTOR 3: CENTRAL GRAVEYARD & SUBTERRANEAN THRILLER CRYPT (x: 2330..4040) ---
  { id: 'n1-g3a', x: 2330, y: N1_FLOOR, w: 120, h: 90, style: 'stone' },
  { id: 'n1-grate-c1', x: 2450, y: N1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n1-g3b', x: 2570, y: N1_FLOOR, w: 590, h: 90, style: 'stone' },
  { id: 'n1-grate-c2', x: 3160, y: N1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n1-g3c', x: 3280, y: N1_FLOOR, w: 460, h: 90, style: 'stone' },
  { id: 'n1-grate-c3', x: 3740, y: N1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n1-g3d', x: 3860, y: N1_FLOOR, w: 190, h: 90, style: 'stone' },

  { id: 'n1-mire2', x: 3325, y: N1_FLOOR - 6, w: 245, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n1-p5', x: 2560, y: N1_FLOOR - 135, w: 210, h: 18, oneWay: true, style: 'necro_willow_bough' },
  { id: 'n1-p6', x: 2860, y: N1_FLOOR - 240, w: 230, h: 18, oneWay: true, style: 'necro_iron_fence' },
  { id: 'n1-vent3', x: 3040, y: N1_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-p7', x: 3290, y: N1_FLOOR - 155, w: 225, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-r3', x: 2990, y: N1_FLOOR - 425, w: 290, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n1-pil2', x: 3600, y: N1_FLOOR - 165, w: 108, h: 165, style: 'necro_tomb_wall' },
  { id: 'n1-p8', x: 3745, y: N1_FLOOR - 245, w: 220, h: 18, oneWay: true, style: 'necro_willow_bough' },

  // Subterranean Layer Central: Deep Thriller Crypt & River Styx Canal (y = 1480..1580)
  { id: 'n1-subc-wl', x: 2290, y: N1_FLOOR + 90, w: 50, h: 580, style: 'necro_tomb_wall' },
  { id: 'n1-subc-wr', x: 3980, y: N1_FLOOR + 90, w: 50, h: 580, style: 'necro_tomb_wall' },
  { id: 'n1-subc-f1', x: 2290, y: N1_FLOOR + 455, w: 460, h: 225, style: 'necro_ossuary_slab' },
  // Flowing River Styx Underground Canal carrying players eastward!
  { id: 'n1-subc-styx', x: 2750, y: N1_FLOOR + 510, w: 720, h: 36, style: 'necro_styx_current', conveyorDir: 1 },
  { id: 'n1-subc-styx-base', x: 2750, y: N1_FLOOR + 546, w: 720, h: 134, style: 'necro_ossuary_slab' },
  { id: 'n1-subc-f2', x: 3470, y: N1_FLOOR + 455, w: 560, h: 225, style: 'necro_ossuary_slab' },
  // Mid-crypt ledges & Thriller Crypt upper vault shelf
  { id: 'n1-subc-ledge1', x: 2550, y: N1_FLOOR + 295, w: 240, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n1-subc-ledge2', x: 2945, y: N1_FLOOR + 340, w: 260, h: 18, oneWay: true, style: 'necro_ossuary_slab' },
  { id: 'n1-subc-ledge3', x: 3340, y: N1_FLOOR + 295, w: 230, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  // High-powered subterranean soul geysers launching cleanly out through the grates!
  { id: 'n1-subc-vent1', x: 3172, y: N1_FLOOR + 494, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-subc-vent2', x: 3752, y: N1_FLOOR + 439, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },

  // --- SECTOR 4: BOSS TRENCH · MORTIS THE GRAVEDIGGER (x: 4180..5440) ---
  { id: 'n1-boss', x: 4180, y: N1_FLOOR, w: 1260, h: 680, style: 'boss_floor' },
  { id: 'n1-bvent', x: 4255, y: N1_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-bp1', x: 4395, y: N1_FLOOR - 125, w: 205, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n1-bp2', x: 4905, y: N1_FLOOR - 125, w: 205, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n1-br', x: 4620, y: N1_FLOOR - 295, w: 265, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N1_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  {
    id: 'n1-sw-upper',
    x: 1890,
    y: N1_FLOOR - 621,
    w: 28,
    h: 126,
    hp: 3,
    rewardRelic: false,
    blocking: true,
  },
  {
    id: 'n1-sw-crypt',
    x: 2465,
    y: N1_FLOOR + 315,
    w: 28,
    h: 140,
    hp: 3,
    rewardRelic: true,
    blocking: true,
  },
];

const N1_SPAWNS: EnemySpawn[] = [
  { type: 'tomb_crawler', x: 560, y: N1_FLOOR, facing: -1, patrolRadius: 130, customHp: 3 },
  { type: 'grave_hound', x: 750, y: N1_FLOOR, facing: -1, patrolRadius: 110, customHp: 3 },
  { type: 'lantern_reaper', x: 960, y: N1_FLOOR - 270, facing: -1, patrolRadius: 165, customHp: 4 },
  // Subterranean West Crypt guardian
  { type: 'grave_hound', x: 660, y: N1_FLOOR + 350, facing: -1, patrolRadius: 150, customHp: 3 },
  // Hillside & Upper Willow Canopy
  { type: 'plague_censer', x: 1510, y: N1_FLOOR - 55, facing: -1, patrolRadius: 95, customHp: 4 },
  { type: 'tomb_crawler', x: 1940, y: N1_FLOOR - 55, facing: -1, patrolRadius: 120, customHp: 3 },
  { type: 'lantern_reaper', x: 1620, y: N1_FLOOR - 425, facing: -1, patrolRadius: 145, customHp: 4 },
  // Central Graveyard Surface + Deep Thriller Crypt
  { type: 'bone_colossus', x: 2740, y: N1_FLOOR, facing: -1, patrolRadius: 120, customHp: 6 },
  { type: 'plague_censer', x: 2965, y: N1_FLOOR - 240, facing: -1, patrolRadius: 70, customHp: 4 },
  { type: 'wraith', x: 3240, y: N1_FLOOR - 340, facing: -1, patrolRadius: 165, customHp: 3 },
  { type: 'tomb_crawler', x: 3480, y: N1_FLOOR, facing: -1, patrolRadius: 115, customHp: 3 },
  { type: 'bone_colossus', x: 3920, y: N1_FLOOR, facing: -1, patrolRadius: 85, customHp: 6 },
  // Subterranean Thriller Crypt & Styx Canal enemies
  { type: 'tomb_crawler', x: 2630, y: N1_FLOOR + 455, facing: -1, patrolRadius: 110, customHp: 3 },
  { type: 'wraith', x: 3060, y: N1_FLOOR + 390, facing: -1, patrolRadius: 190, customHp: 3 },
  { type: 'plague_censer', x: 3580, y: N1_FLOOR + 455, facing: -1, patrolRadius: 90, customHp: 4 },
  {
    type: 'boss_gravedigger',
    x: 4980,
    y: N1_FLOOR,
    facing: -1,
    patrolRadius: 320,
    customName: 'Mortis the Gravedigger',
    customHp: 18,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 2 · SLUMBERING TOMBS & WAILING BELFRY
// 4-Tier Vertical Bell-Tower Choir Shaft Above + Deep Ossuary & Styx Bell-Pit Below
// ============================================================================
const N2_W = 5560;
const N2_FLOOR = 1100;
const N2_H = 1780;

const N2_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N2_H, style: 'pillar' },
  { id: 'wall-right', x: N2_W, y: 0, w: 40, h: N2_H, style: 'pillar' },

  // --- SECTOR 1: TOMB-VAULT ENTRY & FIRST BELFRY ASCENT (x: 0..950) ---
  { id: 'n2-g1', x: 0, y: N2_FLOOR, w: 950, h: 680, style: 'stone' },
  { id: 'n2-vent1', x: 240, y: N2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-p1', x: 310, y: N2_FLOOR - 135, w: 205, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n2-p2', x: 565, y: N2_FLOOR - 265, w: 225, h: 18, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-r1', x: 365, y: N2_FLOOR - 445, w: 270, h: 20, oneWay: true, style: 'necro_iron_fence' },

  // --- SECTOR 2: GREAT BELL-SHAFT CHASM & 4-TIER VERTICAL CHOIR (x: 950..1560) ---
  { id: 'n2-pil1', x: 1050, y: N2_FLOOR - 140, w: 145, h: 820, style: 'necro_tomb_wall' },
  { id: 'n2-vent2', x: 1074, y: N2_FLOOR - 156, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-hi1', x: 875, y: N2_FLOOR - 475, w: 245, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-hi2', x: 1185, y: N2_FLOOR - 650, w: 280, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-pil2', x: 1320, y: N2_FLOOR - 210, w: 145, h: 890, style: 'necro_tomb_wall' },
  { id: 'n2-mid1', x: 1165, y: N2_FLOOR - 360, w: 250, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },

  // --- SECTOR 3: CENTRAL OSSUARY & DEEP BELFRY UNDERCROFT (x: 1560..3260) ---
  { id: 'n2-g2a', x: 1560, y: N2_FLOOR, w: 110, h: 90, style: 'stone' },
  { id: 'n2-grate-1', x: 1670, y: N2_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n2-g2b', x: 1790, y: N2_FLOOR, w: 690, h: 90, style: 'stone' },
  { id: 'n2-grate-2', x: 2480, y: N2_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n2-g2c', x: 2600, y: N2_FLOOR, w: 220, h: 90, style: 'stone' },

  { id: 'n2-vent3', x: 1840, y: N2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-p3', x: 1965, y: N2_FLOOR - 140, w: 220, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n2-p4', x: 2255, y: N2_FLOOR - 260, w: 230, h: 18, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-r2', x: 1930, y: N2_FLOOR - 465, w: 280, h: 20, oneWay: true, style: 'necro_iron_fence' },
  { id: 'n2-hi3', x: 2260, y: N2_FLOOR - 660, w: 300, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-vent4', x: 2640, y: N2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },

  // --- SECTOR 4: AWAKENING SARCOPHAGUS GALLERY (x: 2940..4160) ---
  { id: 'n2-g3a', x: 2940, y: N2_FLOOR - 60, w: 150, h: 150, style: 'stone' },
  { id: 'n2-grate-3', x: 3090, y: N2_FLOOR - 60, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n2-g3b', x: 3210, y: N2_FLOOR - 60, w: 950, h: 740, style: 'stone' },

  { id: 'n2-mire1', x: 3320, y: N2_FLOOR - 66, w: 260, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n2-p5', x: 3175, y: N2_FLOOR - 205, w: 230, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n2-p6', x: 3525, y: N2_FLOOR - 320, w: 235, h: 18, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-p7', x: 3845, y: N2_FLOOR - 220, w: 225, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },
  // Upper Gallery Secret Chamber at y: 540
  { id: 'n2-r3', x: 3350, y: N2_FLOOR - 520, w: 390, h: 22, style: 'necro_ossuary_slab' },
  { id: 'n2-r3-roof', x: 3440, y: N2_FLOOR - 665, w: 300, h: 24, style: 'necro_ossuary_slab' },
  { id: 'n2-r3-back', x: 3718, y: N2_FLOOR - 641, w: 22, h: 121, style: 'necro_tomb_wall' },

  // --- SUBTERRANEAN LAYER: DEEP BELFRY OSSUARY & STYX BELL-PIT (x: 1560..3240, y = 1380..1620) ---
  { id: 'n2-sub-wl', x: 1550, y: N2_FLOOR + 90, w: 50, h: 590, style: 'necro_tomb_wall' },
  { id: 'n2-sub-wr', x: 3210, y: N2_FLOOR + 90, w: 50, h: 590, style: 'necro_tomb_wall' },
  // Upper underground ossuary catwalk (tier -1)
  { id: 'n2-sub-t1a', x: 1650, y: N2_FLOOR + 275, w: 340, h: 20, oneWay: true, style: 'necro_ossuary_slab' },
  { id: 'n2-sub-t1b', x: 2150, y: N2_FLOOR + 295, w: 360, h: 20, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n2-sub-t1c', x: 2700, y: N2_FLOOR + 275, w: 320, h: 20, oneWay: true, style: 'necro_ossuary_slab' },
  // Deepest Styx Bell-Pit Basin (tier -2)
  { id: 'n2-sub-f1', x: 1550, y: N2_FLOOR + 495, w: 460, h: 185, style: 'necro_ossuary_slab' },
  { id: 'n2-sub-styx', x: 2010, y: N2_FLOOR + 520, w: 720, h: 36, style: 'necro_styx_current', conveyorDir: 1 },
  { id: 'n2-sub-styx-b', x: 2010, y: N2_FLOOR + 556, w: 720, h: 124, style: 'necro_ossuary_slab' },
  { id: 'n2-sub-f2', x: 2730, y: N2_FLOOR + 495, w: 530, h: 185, style: 'necro_ossuary_slab' },
  // Subterranean Soul-Geyser Return Lifts aligned beneath grates 2 & 3!
  { id: 'n2-sub-v1', x: 2492, y: N2_FLOOR + 504, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-sub-v2', x: 3102, y: N2_FLOOR + 479, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },

  // --- SECTOR 5: WAILING BELFRY DOME · MINI-BOSS: WAILING BANSHEE (x: 4280..5560) ---
  { id: 'n2-boss', x: 4280, y: N2_FLOOR, w: 1280, h: 680, style: 'boss_floor' },
  { id: 'n2-bvent-l', x: 4345, y: N2_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-bvent-r', x: 5345, y: N2_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-bp1', x: 4495, y: N2_FLOOR - 135, w: 195, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n2-bp2', x: 5035, y: N2_FLOOR - 135, w: 195, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n2-br1', x: 4725, y: N2_FLOOR - 305, w: 275, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-br2', x: 4745, y: N2_FLOOR - 490, w: 235, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N2_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  {
    id: 'n2-sw-choir',
    x: 3445,
    y: N2_FLOOR - 641,
    w: 28,
    h: 121,
    hp: 3,
    rewardRelic: false,
    blocking: true,
  },
  {
    id: 'n2-sw-bellpit',
    x: 1815,
    y: N2_FLOOR + 355,
    w: 28,
    h: 140,
    hp: 3,
    rewardRelic: true,
    blocking: true,
  },
];

const N2_SPAWNS: EnemySpawn[] = [
  { type: 'lantern_reaper', x: 640, y: N2_FLOOR - 330, facing: -1, patrolRadius: 165 },
  { type: 'tomb_crawler', x: 740, y: N2_FLOOR, facing: -1, patrolRadius: 120 },
  // Replaced legacy gargoyle with bespoke wraith & lantern_reaper
  { type: 'wraith', x: 1150, y: N2_FLOOR - 440, facing: -1, patrolRadius: 165 },
  { type: 'plague_censer', x: 1375, y: N2_FLOOR - 210, facing: -1, patrolRadius: 48 },
  { type: 'lantern_reaper', x: 1320, y: N2_FLOOR - 660, facing: -1, patrolRadius: 150 },
  { type: 'tomb_crawler', x: 1960, y: N2_FLOOR, facing: -1, patrolRadius: 135 },
  { type: 'bone_colossus', x: 2310, y: N2_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'plague_censer', x: 2060, y: N2_FLOOR - 465, facing: -1, patrolRadius: 75 },
  { type: 'wraith', x: 2680, y: N2_FLOOR - 390, facing: -1, patrolRadius: 170 },
  // Subterranean Belfry Bell-Pit guardians
  { type: 'grave_hound', x: 1900, y: N2_FLOOR + 495, facing: -1, patrolRadius: 140 },
  { type: 'plague_censer', x: 2310, y: N2_FLOOR + 295, facing: -1, patrolRadius: 95 },
  { type: 'bone_colossus', x: 2890, y: N2_FLOOR + 495, facing: -1, patrolRadius: 120 },
  // Awakening Sarcophagus Gallery
  { type: 'lantern_reaper', x: 3250, y: N2_FLOOR - 370, facing: -1, patrolRadius: 165 },
  { type: 'bone_colossus', x: 3480, y: N2_FLOOR - 60, facing: -1, patrolRadius: 115 },
  { type: 'plague_censer', x: 3620, y: N2_FLOOR - 320, facing: -1, patrolRadius: 65 },
  { type: 'tomb_crawler', x: 3920, y: N2_FLOOR - 60, facing: -1, patrolRadius: 110 },
  {
    type: 'boss_banshee',
    x: 5020,
    y: N2_FLOOR - 190,
    facing: -1,
    patrolRadius: 340,
    customName: 'Wailing Banshee · Choir of Grief',
    customHp: 22,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 3 · SUNKEN CATACOMBS & CULTIST OFFERINGS
// Chasm-Spanning Bone-Bridges & Offering Lofts Above + Continuous River Styx Canal Below!
// ============================================================================
const N3_W = 5520;
const N3_FLOOR = 1100;
const N3_H = 1800;

const N3_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N3_H, style: 'pillar' },
  { id: 'wall-right', x: N3_W, y: 0, w: 40, h: N3_H, style: 'pillar' },

  // --- SECTOR 1: ENTRY CATACOMB VAULT WITH DROP-IN GRATE (x: 0..1120) ---
  { id: 'n3-g1a', x: 0, y: N3_FLOOR, w: 320, h: 90, style: 'stone' },
  { id: 'n3-grate-e1', x: 320, y: N3_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n3-g1b', x: 440, y: N3_FLOOR, w: 680, h: 90, style: 'stone' },

  { id: 'n3-vent1', x: 205, y: N3_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-p1', x: 345, y: N3_FLOOR - 135, w: 205, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n3-p2', x: 645, y: N3_FLOOR - 250, w: 220, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-r1', x: 455, y: N3_FLOOR - 440, w: 270, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // --- SECTOR 2: GREAT BONE-CHASM UPPER & MID LAYERS (x: 1120..3040) ---
  { id: 'n3-ch-b1', x: 1210, y: N3_FLOOR - 90, w: 245, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-ch-p1', x: 1560, y: N3_FLOOR - 165, w: 145, h: 265, style: 'necro_tomb_wall' },
  { id: 'n3-ch-v1', x: 1584, y: N3_FLOOR - 181, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-ch-m1', x: 1300, y: N3_FLOOR - 345, w: 255, h: 18, oneWay: true, style: 'necro_iron_fence' },
  { id: 'n3-ch-b2', x: 1790, y: N3_FLOOR - 125, w: 265, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },
  { id: 'n3-ch-m2', x: 1765, y: N3_FLOOR - 385, w: 280, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n3-ch-hi', x: 1965, y: N3_FLOOR - 590, w: 295, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n3-ch-p2', x: 2155, y: N3_FLOOR - 200, w: 145, h: 300, style: 'necro_tomb_wall' },
  { id: 'n3-ch-v2', x: 2178, y: N3_FLOOR - 216, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-ch-b3', x: 2400, y: N3_FLOOR - 115, w: 260, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-ch-m3', x: 2400, y: N3_FLOOR - 365, w: 270, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n3-ch-b4', x: 2745, y: N3_FLOOR - 185, w: 220, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },

  // --- SECTOR 3: CULTIST OFFERING SANCTUARY (x: 3040..4180) ---
  { id: 'n3-g2a', x: 3040, y: N3_FLOOR, w: 320, h: 90, style: 'stone' },
  { id: 'n3-grate-s1', x: 3360, y: N3_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n3-g2b', x: 3480, y: N3_FLOOR, w: 700, h: 700, style: 'stone' },

  { id: 'n3-mire1', x: 3530, y: N3_FLOOR - 6, w: 260, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n3-vent2', x: 3115, y: N3_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-p4', x: 3270, y: N3_FLOOR - 150, w: 230, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n3-p5', x: 3630, y: N3_FLOOR - 245, w: 235, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  // Upper Cultist Offering Loft with breakable secret alcove
  { id: 'n3-r2', x: 3365, y: N3_FLOOR - 445, w: 390, h: 22, style: 'necro_ossuary_slab' },
  { id: 'n3-r2-roof', x: 3455, y: N3_FLOOR - 595, w: 300, h: 24, style: 'necro_ossuary_slab' },
  { id: 'n3-r2-back', x: 3733, y: N3_FLOOR - 571, w: 22, h: 126, style: 'necro_tomb_wall' },

  // --- SUBTERRANEAN LAYER: CONTINUOUS RIVER STYX CATACOMB CANAL (x: 240..3660, y = 1360..1620) ---
  // Runs cleanly underneath Entry Vault + the entire Bone-Chasm + Offering Sanctuary!
  { id: 'n3-sub-wl', x: 220, y: N3_FLOOR + 90, w: 50, h: 610, style: 'necro_tomb_wall' },
  { id: 'n3-sub-f1', x: 220, y: N3_FLOOR + 470, w: 540, h: 230, style: 'necro_ossuary_slab' },
  { id: 'n3-sub-styx1', x: 760, y: N3_FLOOR + 515, w: 760, h: 36, style: 'necro_styx_current', conveyorDir: 1 },
  { id: 'n3-sub-styx1b', x: 760, y: N3_FLOOR + 551, w: 760, h: 149, style: 'necro_ossuary_slab' },
  { id: 'n3-sub-isle1', x: 1520, y: N3_FLOOR + 460, w: 340, h: 240, style: 'necro_ossuary_slab' },
  { id: 'n3-sub-styx2', x: 1860, y: N3_FLOOR + 515, w: 690, h: 36, style: 'necro_styx_current', conveyorDir: 1 },
  { id: 'n3-sub-styx2b', x: 1860, y: N3_FLOOR + 551, w: 690, h: 149, style: 'necro_ossuary_slab' },
  { id: 'n3-sub-isle2', x: 2550, y: N3_FLOOR + 460, w: 320, h: 240, style: 'necro_ossuary_slab' },
  { id: 'n3-sub-styx3', x: 2870, y: N3_FLOOR + 515, w: 460, h: 36, style: 'necro_styx_current', conveyorDir: 1 },
  { id: 'n3-sub-styx3b', x: 2870, y: N3_FLOOR + 551, w: 460, h: 149, style: 'necro_ossuary_slab' },
  { id: 'n3-sub-end', x: 3330, y: N3_FLOOR + 460, w: 280, h: 240, style: 'necro_ossuary_slab' },

  // Mid-height subterranean stepping ledges + Soul-Geyser ascent shafts back to the surface!
  { id: 'n3-sub-mid1', x: 1020, y: N3_FLOOR + 300, w: 250, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n3-sub-mid2', x: 2040, y: N3_FLOOR + 295, w: 260, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n3-sub-mid3', x: 2860, y: N3_FLOOR + 290, w: 250, h: 18, oneWay: true, style: 'necro_ossuary_slab' },
  { id: 'n3-sub-v1', x: 1640, y: N3_FLOOR + 444, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-sub-v2', x: 2660, y: N3_FLOOR + 444, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-sub-v3', x: 3372, y: N3_FLOOR + 444, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },

  // --- SECTOR 4: EXECUTIONER'S OSSUARY PIT · MINI-BOSS: CRYPT EXECUTIONER (x: 4280..5520) ---
  { id: 'n3-boss', x: 4280, y: N3_FLOOR, w: 1240, h: 700, style: 'boss_floor' },
  { id: 'n3-bvent', x: 4345, y: N3_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-bp1', x: 4465, y: N3_FLOOR - 135, w: 195, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-bp2', x: 4990, y: N3_FLOOR - 135, w: 195, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-br', x: 4695, y: N3_FLOOR - 305, w: 265, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N3_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  {
    id: 'n3-sw-loft',
    x: 3460,
    y: N3_FLOOR - 571,
    w: 28,
    h: 126,
    hp: 3,
    rewardRelic: false,
    blocking: true,
  },
  {
    id: 'n3-sw-styx',
    x: 530,
    y: N3_FLOOR + 330,
    w: 28,
    h: 140,
    hp: 3,
    rewardRelic: true,
    blocking: true,
  },
];

const N3_SPAWNS: EnemySpawn[] = [
  { type: 'tomb_crawler', x: 580, y: N3_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'plague_censer', x: 755, y: N3_FLOOR - 250, facing: -1, patrolRadius: 65 },
  // Replaced legacy acolyte & gargoyle with bespoke plague_censer & lantern_reaper
  { type: 'plague_censer', x: 970, y: N3_FLOOR, facing: -1, patrolRadius: 75 },
  { type: 'lantern_reaper', x: 1380, y: N3_FLOOR - 270, facing: -1, patrolRadius: 165 },
  { type: 'plague_censer', x: 1630, y: N3_FLOOR - 165, facing: -1, patrolRadius: 45 },
  { type: 'wraith', x: 1920, y: N3_FLOOR - 300, facing: -1, patrolRadius: 170 },
  { type: 'lantern_reaper', x: 2100, y: N3_FLOOR - 535, facing: -1, patrolRadius: 160 },
  { type: 'plague_censer', x: 2225, y: N3_FLOOR - 200, facing: -1, patrolRadius: 45 },
  { type: 'plague_censer', x: 2530, y: N3_FLOOR - 365, facing: -1, patrolRadius: 70 },
  { type: 'lantern_reaper', x: 2840, y: N3_FLOOR - 315, facing: -1, patrolRadius: 160 },
  // Subterranean River Styx Canal guardians
  { type: 'tomb_crawler', x: 640, y: N3_FLOOR + 470, facing: -1, patrolRadius: 95 },
  { type: 'grave_hound', x: 1690, y: N3_FLOOR + 460, facing: -1, patrolRadius: 120 },
  { type: 'wraith', x: 2210, y: N3_FLOOR + 390, facing: -1, patrolRadius: 185 },
  { type: 'bone_colossus', x: 2710, y: N3_FLOOR + 460, facing: -1, patrolRadius: 110 },
  // Cultist Offering Sanctuary
  { type: 'bone_colossus', x: 3560, y: N3_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'plague_censer', x: 3745, y: N3_FLOOR - 245, facing: -1, patrolRadius: 75 },
  { type: 'tomb_crawler', x: 3940, y: N3_FLOOR, facing: -1, patrolRadius: 115 },
  {
    type: 'boss_necro_headsman',
    x: 5060,
    y: N3_FLOOR,
    facing: -1,
    patrolRadius: 310,
    customName: 'Crypt Executioner · Lich Headsman',
    customHp: 26,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 4 · MAUSOLEUM OF THE ANCIENT SLUMBER
// 3-Tier Royal Sarcophagus Colonnade Above + Two-Tier Royal Burial Crypt Below
// ============================================================================
const N4_W = 5600;
const N4_FLOOR = 1100;
const N4_H = 1800;

const N4_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N4_H, style: 'pillar' },
  { id: 'wall-right', x: N4_W, y: 0, w: 40, h: N4_H, style: 'pillar' },

  // --- SECTOR 1: OUTER ROYAL TOMB HALL (x: 0..1080) ---
  { id: 'n4-g1', x: 0, y: N4_FLOOR, w: 1080, h: 700, style: 'stone' },
  { id: 'n4-vent1', x: 245, y: N4_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-p1', x: 340, y: N4_FLOOR - 135, w: 215, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n4-p2', x: 640, y: N4_FLOOR - 260, w: 230, h: 18, oneWay: true, style: 'necro_iron_fence' },
  { id: 'n4-r1', x: 465, y: N4_FLOOR - 455, w: 275, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // --- SECTOR 2: PLAGUE-MIRE CRYPT & HIGH SARCOPHAGUS GALLERIES (x: 1200..2310) ---
  { id: 'n4-g2a', x: 1200, y: N4_FLOOR - 55, w: 210, h: 145, style: 'stone' },
  { id: 'n4-grate-1', x: 1410, y: N4_FLOOR - 55, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n4-g2b', x: 1530, y: N4_FLOOR - 55, w: 780, h: 145, style: 'stone' },

  { id: 'n4-mire1', x: 1620, y: N4_FLOOR - 61, w: 290, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n4-vent2', x: 1255, y: N4_FLOOR - 71, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-p3', x: 1385, y: N4_FLOOR - 205, w: 230, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n4-p4', x: 1720, y: N4_FLOOR - 300, w: 240, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },
  { id: 'n4-r2', x: 1495, y: N4_FLOOR - 485, w: 280, h: 20, oneWay: true, style: 'necro_iron_fence' },
  { id: 'n4-hi1', x: 1860, y: N4_FLOOR - 625, w: 290, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // --- SECTOR 3: ROYAL OSSUARY PROMENADE (x: 2430..4180) ---
  { id: 'n4-g3a', x: 2430, y: N4_FLOOR, w: 180, h: 90, style: 'stone' },
  { id: 'n4-grate-2', x: 2610, y: N4_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n4-g3b', x: 2730, y: N4_FLOOR, w: 860, h: 90, style: 'stone' },
  { id: 'n4-grate-3', x: 3590, y: N4_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n4-g3c', x: 3710, y: N4_FLOOR, w: 470, h: 700, style: 'stone' },

  { id: 'n4-mire2', x: 3250, y: N4_FLOOR - 6, w: 260, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n4-vent3', x: 2475, y: N4_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-p5', x: 2645, y: N4_FLOOR - 140, w: 225, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n4-p6', x: 2985, y: N4_FLOOR - 255, w: 240, h: 18, oneWay: true, style: 'necro_willow_bough' },
  { id: 'n4-r3', x: 2780, y: N4_FLOOR - 460, w: 285, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n4-pil1', x: 3745, y: N4_FLOOR - 190, w: 115, h: 190, style: 'necro_tomb_wall' },
  { id: 'n4-vent4', x: 3754, y: N4_FLOOR - 206, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-p7', x: 3900, y: N4_FLOOR - 275, w: 235, h: 18, oneWay: true, style: 'necro_iron_fence' },
  // High Weeping Angel Vault with breakable upper secret wall
  { id: 'n4-r4', x: 3440, y: N4_FLOOR - 505, w: 390, h: 22, style: 'necro_ossuary_slab' },
  { id: 'n4-r4-roof', x: 3530, y: N4_FLOOR - 655, w: 300, h: 24, style: 'necro_ossuary_slab' },
  { id: 'n4-r4-back', x: 3808, y: N4_FLOOR - 631, w: 22, h: 126, style: 'necro_tomb_wall' },

  // --- SUBTERRANEAN LAYER: TWO-TIER ROYAL BURIAL CRYPT & STYX RELIQUARY (x: 1200..3740, y = 1360..1640) ---
  { id: 'n4-sub-wl', x: 1180, y: N4_FLOOR + 90, w: 50, h: 610, style: 'necro_tomb_wall' },
  // Upper crypt royal coffin balconies (tier -1)
  { id: 'n4-sub-u1', x: 1350, y: N4_FLOOR + 275, w: 360, h: 20, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n4-sub-u2', x: 1920, y: N4_FLOOR + 295, w: 380, h: 20, oneWay: true, style: 'necro_ossuary_slab' },
  { id: 'n4-sub-u3', x: 2560, y: N4_FLOOR + 280, w: 380, h: 20, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n4-sub-u4', x: 3140, y: N4_FLOOR + 275, w: 320, h: 20, oneWay: true, style: 'necro_ossuary_slab' },
  // Lower Styx reliquary floor (tier -2)
  { id: 'n4-sub-f1', x: 1180, y: N4_FLOOR + 495, w: 540, h: 205, style: 'necro_ossuary_slab' },
  { id: 'n4-sub-styx1', x: 1720, y: N4_FLOOR + 520, w: 720, h: 36, style: 'necro_styx_current', conveyorDir: 1 },
  { id: 'n4-sub-styx1b', x: 1720, y: N4_FLOOR + 556, w: 720, h: 144, style: 'necro_ossuary_slab' },
  { id: 'n4-sub-f2', x: 2440, y: N4_FLOOR + 495, w: 420, h: 205, style: 'necro_ossuary_slab' },
  // Reverse-flow Styx trench challenging players guarding the East Royal Vault!
  { id: 'n4-sub-styx2', x: 2860, y: N4_FLOOR + 520, w: 500, h: 36, style: 'necro_styx_current', conveyorDir: -1 },
  { id: 'n4-sub-styx2b', x: 2860, y: N4_FLOOR + 556, w: 500, h: 144, style: 'necro_ossuary_slab' },
  { id: 'n4-sub-f3', x: 3360, y: N4_FLOOR + 495, w: 380, h: 205, style: 'necro_ossuary_slab' },
  // Subterranean Soul-Geyser ascent vents aligned beneath grates 2 & 3
  { id: 'n4-sub-v1', x: 2622, y: N4_FLOOR + 479, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-sub-v2', x: 3602, y: N4_FLOOR + 479, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },

  // --- SECTOR 4: BONE REAVER'S ROYAL MAUSOLEUM (x: 4320..5600) ---
  { id: 'n4-boss', x: 4320, y: N4_FLOOR, w: 1280, h: 700, style: 'boss_floor' },
  { id: 'n4-bvent', x: 4385, y: N4_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-bp1', x: 4525, y: N4_FLOOR - 135, w: 195, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n4-bp2', x: 5055, y: N4_FLOOR - 135, w: 195, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n4-br', x: 4760, y: N4_FLOOR - 310, w: 270, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N4_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  {
    id: 'n4-sw-angel',
    x: 3535,
    y: N4_FLOOR - 631,
    w: 28,
    h: 126,
    hp: 3,
    rewardRelic: false,
    blocking: true,
  },
  {
    id: 'n4-sw-royalcrypt',
    x: 1475,
    y: N4_FLOOR + 355,
    w: 28,
    h: 140,
    hp: 3,
    rewardRelic: true,
    blocking: true,
  },
];

const N4_SPAWNS: EnemySpawn[] = [
  { type: 'tomb_crawler', x: 520, y: N4_FLOOR, facing: -1, patrolRadius: 125 },
  { type: 'lantern_reaper', x: 780, y: N4_FLOOR - 340, facing: -1, patrolRadius: 170 },
  { type: 'plague_censer', x: 1450, y: N4_FLOOR - 55, facing: -1, patrolRadius: 100 },
  { type: 'bone_colossus', x: 1930, y: N4_FLOOR - 55, facing: -1, patrolRadius: 115 },
  { type: 'plague_censer', x: 2005, y: N4_FLOOR - 625, facing: -1, patrolRadius: 75 },
  { type: 'lantern_reaper', x: 2230, y: N4_FLOOR - 350, facing: -1, patrolRadius: 175 },
  { type: 'tomb_crawler', x: 2810, y: N4_FLOOR, facing: -1, patrolRadius: 130 },
  // Replaced legacy acolyte with bespoke plague_censer
  { type: 'plague_censer', x: 3105, y: N4_FLOOR - 255, facing: -1, patrolRadius: 65 },
  { type: 'bone_colossus', x: 3200, y: N4_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'wraith', x: 3440, y: N4_FLOOR - 370, facing: -1, patrolRadius: 165 },
  { type: 'lantern_reaper', x: 3940, y: N4_FLOOR - 360, facing: -1, patrolRadius: 165 },
  { type: 'tomb_crawler', x: 3980, y: N4_FLOOR, facing: -1, patrolRadius: 110 },
  // Subterranean Royal Burial Crypt guardians
  { type: 'grave_hound', x: 1580, y: N4_FLOOR + 495, facing: -1, patrolRadius: 120 },
  { type: 'wraith', x: 2100, y: N4_FLOOR + 410, facing: -1, patrolRadius: 190 },
  { type: 'bone_colossus', x: 2660, y: N4_FLOOR + 495, facing: -1, patrolRadius: 125 },
  { type: 'plague_censer', x: 3280, y: N4_FLOOR + 275, facing: -1, patrolRadius: 85 },
  {
    type: 'boss_bone_reaver',
    x: 5120,
    y: N4_FLOOR,
    facing: -1,
    patrolRadius: 320,
    customName: 'Bone Reaver Lord · Sovereign of Slumber',
    customHp: 29,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 5 · FINAL BOSS · ALTAR OF THE ARCH-LICH VESPERA
// 3-Tier Ossuary Rib-Cathedral Above + Sub-Altar Phylactery Catacomb Crypt Below!
// ============================================================================
const N5_W = 2640;
const N5_FLOOR = 1060;
const N5_H = 1620;

const N5_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N5_H, style: 'pillar' },
  { id: 'wall-right', x: N5_W, y: 0, w: 40, h: N5_H, style: 'pillar' },

  // Main Arch-Lich Cathedral Altar Floor with twin drop-through grates into the Sub-Altar Crypt!
  { id: 'n5-floor-l', x: 0, y: N5_FLOOR, w: 720, h: 90, style: 'necro_lich_altar' },
  { id: 'n5-grate-l', x: 720, y: N5_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n5-floor-c', x: 840, y: N5_FLOOR, w: 960, h: 90, style: 'necro_lich_altar' },
  { id: 'n5-grate-r', x: 1800, y: N5_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'n5-floor-r', x: 1920, y: N5_FLOOR, w: 720, h: 90, style: 'necro_lich_altar' },

  // Flanking Bone-Cathedral Entrance Monoliths
  { id: 'n5-wall-l', x: 430, y: N5_FLOOR - 200, w: 68, h: 200, style: 'necro_tomb_wall' },
  { id: 'n5-wall-r', x: 2142, y: N5_FLOOR - 200, w: 68, h: 200, style: 'necro_tomb_wall' },

  // Dual Corner Surface Soul-Geyser Vents for Vertical Counterplay!
  { id: 'n5-vent-l', x: 560, y: N5_FLOOR - 18, w: 96, h: 18, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n5-vent-r', x: 1984, y: N5_FLOOR - 18, w: 96, h: 18, oneWay: true, style: 'necro_soul_geyser' },

  // Tier 1 Above: Chained Bone-Bridges
  { id: 'n5-p1', x: 690, y: N5_FLOOR - 140, w: 245, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n5-p2', x: 1180, y: N5_FLOOR - 230, w: 280, h: 18, oneWay: true, style: 'necro_coffin_deck' },
  { id: 'n5-p3', x: 1705, y: N5_FLOOR - 140, w: 245, h: 18, oneWay: true, style: 'necro_bone_bridge' },

  // Tier 2 Above: Wrought-Iron & Ossuary Rib Balconies
  { id: 'n5-rafter-l', x: 590, y: N5_FLOOR - 355, w: 260, h: 20, oneWay: true, style: 'necro_iron_fence' },
  { id: 'n5-rafter-r', x: 1790, y: N5_FLOOR - 355, w: 260, h: 20, oneWay: true, style: 'necro_iron_fence' },

  // Tier 3 Above: High Tolling Bell-Beam Ossuary Canopy before the Floating Phylactery!
  { id: 'n5-rafter', x: 1150, y: N5_FLOOR - 480, w: 340, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // --- SUB-ALTAR PHYLACTERY CATACOMB CRYPT (y = 1430..1620) ---
  // Dive down through the twin grates to dodge Vespera's volleys or reposition across the Styx channels!
  { id: 'n5-sub-wl', x: 540, y: N5_FLOOR + 90, w: 50, h: 470, style: 'necro_tomb_wall' },
  { id: 'n5-sub-wr', x: 2050, y: N5_FLOOR + 90, w: 50, h: 470, style: 'necro_tomb_wall' },
  { id: 'n5-sub-fl', x: 540, y: N5_FLOOR + 380, w: 360, h: 180, style: 'necro_ossuary_slab' },
  { id: 'n5-sub-styxl', x: 900, y: N5_FLOOR + 400, w: 340, h: 36, style: 'necro_styx_current', conveyorDir: 1 },
  { id: 'n5-sub-styxlb', x: 900, y: N5_FLOOR + 436, w: 340, h: 124, style: 'necro_ossuary_slab' },
  { id: 'n5-sub-fc', x: 1240, y: N5_FLOOR + 380, w: 160, h: 180, style: 'necro_lich_altar' },
  { id: 'n5-sub-styxr', x: 1400, y: N5_FLOOR + 400, w: 340, h: 36, style: 'necro_styx_current', conveyorDir: -1 },
  { id: 'n5-sub-styxrb', x: 1400, y: N5_FLOOR + 436, w: 340, h: 124, style: 'necro_ossuary_slab' },
  { id: 'n5-sub-fr', x: 1740, y: N5_FLOOR + 380, w: 360, h: 180, style: 'necro_ossuary_slab' },
  // Sub-Altar Cover Ledge & Twin High-Power Soul-Geyser Return Launchers directly under grates!
  { id: 'n5-sub-mid', x: 1180, y: N5_FLOOR + 245, w: 280, h: 18, oneWay: true, style: 'necro_ossuary_slab' },
  { id: 'n5-sub-vl', x: 732, y: N5_FLOOR + 364, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n5-sub-vr', x: 1812, y: N5_FLOOR + 364, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
];

const N5_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  {
    id: 'n5-sw-phylactery',
    x: 680,
    y: N5_FLOOR + 240,
    w: 28,
    h: 140,
    hp: 3,
    rewardRelic: true,
    blocking: true,
  },
];

const N5_SPAWNS: EnemySpawn[] = [
  {
    type: 'boss_necromancer',
    x: 1800,
    y: N5_FLOOR - 175,
    facing: -1,
    patrolRadius: 580,
    customName: 'Vespera · Arch-Lich of the Weeping Ossuary',
    customHp: 38,
    isBigBoss: true,
    customScaleW: 78,
    customScaleH: 122,
  },
];

// ============================================================================
// EXPORTED 5-STAGE WEEPING NECROPOLIS RAID DEFINITION
// ============================================================================
export const NECROPOLIS_RAID_ROOMS: StageDef[] = [
  {
    index: 0,
    roomNumber: 1,
    raidId: 'weeping_necropolis',
    environment: 'cemetery',
    name: 'Stage 1/5 · Moonlit Graveyard & Tomb Rows',
    bossName: 'Mortis the Gravedigger',
    worldWidth: N1_W,
    worldHeight: N1_H,
    floorY: N1_FLOOR,
    bossZoneStartX: 4140,
    exitDoorX: 5310,
    theme: {
      skyTop: '#06111c',
      skyBottom: '#152b3f',
      moonColor: '#bae6fd',
      parallaxColor: '#0c1d2c',
      archColor: 'rgba(22, 46, 68, 0.72)',
      windowColor: 'rgba(56, 189, 248, 0.30)',
      stoneFill: '#1e2936',
      stoneTop: '#4a647a',
      bossFloorTop: '#0284c7',
    },
    platforms: N1_PLATFORMS,
    customSecretWalls: N1_SECRET_WALLS,
    torches: [
      { x: 180, y: N1_FLOOR - 110, phase: 0.3 },
      { x: 640, y: N1_FLOOR - 110, phase: 1.4 },
      { x: 1440, y: N1_FLOOR - 160, phase: 2.8 },
      { x: 1990, y: N1_FLOOR - 160, phase: 1.1 },
      { x: 2710, y: N1_FLOOR - 110, phase: 2.3 },
      { x: 3480, y: N1_FLOOR - 110, phase: 3.1 },
      { x: 2660, y: N1_FLOOR + 345, phase: 1.7 },
      { x: 3620, y: N1_FLOOR + 345, phase: 2.9 },
      { x: 4420, y: N1_FLOOR - 125, phase: 0.6 },
      { x: 4840, y: N1_FLOOR - 125, phase: 2.0 },
      { x: 5210, y: N1_FLOOR - 125, phase: 3.5 },
    ],
    interactables: [
      { id: 'n1-brazier', kind: 'brazier', x: 195, y: N1_FLOOR, label: 'Grave Lantern (+2 MP)', used: false },
      { id: 'n1-chest1', kind: 'chest', x: 510, y: N1_FLOOR - 410, label: 'Willow Bell-Beam Chest (+Potion & Shards)', used: false },
      { id: 'n1-chest-subw', kind: 'chest', x: 350, y: N1_FLOOR + 350, label: 'West Burial Vault Reliquary (+Potion & Shards)', used: false },
      { id: 'n1-altar', kind: 'upgrade_altar', x: 1600, y: N1_FLOOR - 55, label: 'Graveyard Tomb Shrine (Choose 1 of 3)', used: false },
      { id: 'n1-chest-roof', kind: 'chest', x: 2075, y: N1_FLOOR - 495, label: 'Sealed Mausoleum Attic Cache (+Potion & Shards)', used: false },
      { id: 'n1-chest-thriller', kind: 'chest', x: 2380, y: N1_FLOOR + 455, label: 'Moonwalker’s Thriller Crypt Vinyl (+Potion & Shards)', used: false },
      { id: 'n1-chest2', kind: 'chest', x: 3130, y: N1_FLOOR - 425, label: 'Mausoleum Roof Cache (+Potion & Shards)', used: false },
      { id: 'n1-font', kind: 'fountain', x: 4270, y: N1_FLOOR, label: 'Weeping Font (+2 HP / +2 MP)', used: false },
      { id: 'n1-door', kind: 'exit_door', x: 5310, y: N1_FLOOR, label: 'Enter Stage 2 · Slumbering Tombs & Belfry', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'n1-hide-1', x: 580, y: N1_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'n1-hide-2', x: 1410, y: N1_FLOOR - 55, w: 66, h: 96, kind: 'curtain' },
      { id: 'n1-hide-3', x: 2910, y: N1_FLOOR, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(N1_SPAWNS, 0, m, f),
  },
  {
    index: 1,
    roomNumber: 2,
    raidId: 'weeping_necropolis',
    environment: 'cemetery',
    name: 'Stage 2/5 · Slumbering Tombs & Wailing Belfry',
    bossName: 'Wailing Banshee · Choir of Grief',
    worldWidth: N2_W,
    worldHeight: N2_H,
    floorY: N2_FLOOR,
    bossZoneStartX: 4240,
    exitDoorX: 5430,
    theme: {
      skyTop: '#120c21',
      skyBottom: '#291c47',
      moonColor: '#ddd6fe',
      parallaxColor: '#1a1230',
      archColor: 'rgba(48, 34, 82, 0.72)',
      windowColor: 'rgba(167, 139, 250, 0.34)',
      stoneFill: '#251e36',
      stoneTop: '#5b4b82',
      bossFloorTop: '#7c3aed',
    },
    platforms: N2_PLATFORMS,
    customSecretWalls: N2_SECRET_WALLS,
    torches: [
      { x: 180, y: N2_FLOOR - 110, phase: 0.4 },
      { x: 640, y: N2_FLOOR - 265, phase: 1.8 },
      { x: 1380, y: N2_FLOOR - 280, phase: 2.6 },
      { x: 2020, y: N2_FLOOR - 110, phase: 1.0 },
      { x: 2410, y: N2_FLOOR - 660, phase: 2.2 },
      { x: 1920, y: N2_FLOOR + 380, phase: 1.4 },
      { x: 2920, y: N2_FLOOR + 380, phase: 2.7 },
      { x: 3360, y: N2_FLOOR - 175, phase: 3.1 },
      { x: 4540, y: N2_FLOOR - 125, phase: 0.7 },
      { x: 4960, y: N2_FLOOR - 125, phase: 2.2 },
      { x: 5320, y: N2_FLOOR - 125, phase: 3.6 },
    ],
    interactables: [
      { id: 'n2-brazier', kind: 'brazier', x: 205, y: N2_FLOOR, label: 'Belfry Lantern (+2 MP)', used: false },
      { id: 'n2-chest1', kind: 'chest', x: 1325, y: N2_FLOOR - 650, label: 'High Bell-Chamber Reliquary (+Potion & Shards)', used: false },
      { id: 'n2-altar', kind: 'upgrade_altar', x: 2095, y: N2_FLOOR, label: 'Tolling Bell Relic (Choose 1 of 3)', used: false },
      { id: 'n2-shrine', kind: 'shrine', x: 2410, y: N2_FLOOR - 660, label: 'Soulfire Choir Shrine (Ignite Weapon)', used: false },
      { id: 'n2-chest-crypt', kind: 'chest', x: 1690, y: N2_FLOOR + 495, label: 'Hidden Belfry Tomb Crypt (+Potion & Shards)', used: false },
      { id: 'n2-chest-choir', kind: 'chest', x: 3610, y: N2_FLOOR - 520, label: 'Sealed Wailing Choir Reliquary (+Potion & Shards)', used: false },
      { id: 'n2-font', kind: 'fountain', x: 4410, y: N2_FLOOR, label: 'Belfry Font (+2 HP / +2 MP)', used: false },
      { id: 'n2-door', kind: 'exit_door', x: 5430, y: N2_FLOOR, label: 'Enter Stage 3 · Sunken Catacombs & Offerings', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'n2-hide-1', x: 390, y: N2_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'n2-hide-2', x: 1870, y: N2_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'n2-hide-3', x: 3260, y: N2_FLOOR - 60, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(N2_SPAWNS, 0, m, f),
  },
  {
    index: 2,
    roomNumber: 3,
    raidId: 'weeping_necropolis',
    environment: 'cemetery',
    name: 'Stage 3/5 · Sunken Catacombs & Cultist Offerings',
    bossName: 'Crypt Executioner · Lich Headsman',
    worldWidth: N3_W,
    worldHeight: N3_H,
    floorY: N3_FLOOR,
    bossZoneStartX: 4240,
    exitDoorX: 5390,
    theme: {
      skyTop: '#051517',
      skyBottom: '#103438',
      moonColor: '#99f6e4',
      parallaxColor: '#092226',
      archColor: 'rgba(18, 56, 61, 0.74)',
      windowColor: 'rgba(45, 212, 191, 0.34)',
      stoneFill: '#1a2d30',
      stoneTop: '#356a70',
      bossFloorTop: '#0d9488',
    },
    platforms: N3_PLATFORMS,
    customSecretWalls: N3_SECRET_WALLS,
    torches: [
      { x: 180, y: N3_FLOOR - 110, phase: 0.2 },
      { x: 760, y: N3_FLOOR - 110, phase: 1.5 },
      { x: 1630, y: N3_FLOOR - 220, phase: 2.9 },
      { x: 2225, y: N3_FLOOR - 260, phase: 1.1 },
      { x: 1120, y: N3_FLOOR + 380, phase: 0.8 },
      { x: 2150, y: N3_FLOOR + 380, phase: 2.1 },
      { x: 3180, y: N3_FLOOR - 110, phase: 2.4 },
      { x: 3840, y: N3_FLOOR - 110, phase: 3.3 },
      { x: 4520, y: N3_FLOOR - 125, phase: 0.7 },
      { x: 4920, y: N3_FLOOR - 125, phase: 2.1 },
      { x: 5270, y: N3_FLOOR - 125, phase: 3.6 },
    ],
    interactables: [
      { id: 'n3-brazier', kind: 'brazier', x: 190, y: N3_FLOOR, label: 'Catacomb Brazier (+2 MP)', used: false },
      { id: 'n3-chest-styx', kind: 'chest', x: 385, y: N3_FLOOR + 470, label: 'Hidden Catacomb Offering Vault (+Potion & Shards)', used: false },
      { id: 'n3-chest1', kind: 'chest', x: 2110, y: N3_FLOOR - 590, label: 'High Bone-Chasm Reliquary (+Potion & Shards)', used: false },
      { id: 'n3-altar', kind: 'upgrade_altar', x: 3205, y: N3_FLOOR, label: 'Cultist Offering Altar (Choose 1 of 3)', used: false },
      { id: 'n3-chest-loft', kind: 'chest', x: 3630, y: N3_FLOOR - 445, label: 'Sealed Cultist Offering Cache (+Potion & Shards)', used: false },
      { id: 'n3-font', kind: 'fountain', x: 4380, y: N3_FLOOR, label: 'Spirit Font (+2 HP / +2 MP)', used: false },
      { id: 'n3-door', kind: 'exit_door', x: 5390, y: N3_FLOOR, label: 'Enter Stage 4 · Mausoleum of Ancient Slumber', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'n3-hide-1', x: 520, y: N3_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'n3-hide-2', x: 3120, y: N3_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'n3-hide-3', x: 3820, y: N3_FLOOR, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(N3_SPAWNS, 1, m, f),
  },
  {
    index: 3,
    roomNumber: 4,
    raidId: 'weeping_necropolis',
    environment: 'cemetery',
    name: 'Stage 4/5 · Mausoleum of the Ancient Slumber',
    bossName: 'Bone Reaver Lord · Sovereign of Slumber',
    worldWidth: N4_W,
    worldHeight: N4_H,
    floorY: N4_FLOOR,
    bossZoneStartX: 4280,
    exitDoorX: 5470,
    theme: {
      skyTop: '#160824',
      skyBottom: '#351352',
      moonColor: '#e9d5ff',
      parallaxColor: '#220d36',
      archColor: 'rgba(60, 23, 92, 0.74)',
      windowColor: 'rgba(192, 132, 252, 0.36)',
      stoneFill: '#291a38',
      stoneTop: '#6d4491',
      bossFloorTop: '#9333ea',
    },
    platforms: N4_PLATFORMS,
    customSecretWalls: N4_SECRET_WALLS,
    torches: [
      { x: 180, y: N4_FLOOR - 110, phase: 0.3 },
      { x: 760, y: N4_FLOOR - 110, phase: 1.8 },
      { x: 1520, y: N4_FLOOR - 165, phase: 2.5 },
      { x: 2050, y: N4_FLOOR - 165, phase: 0.9 },
      { x: 2840, y: N4_FLOOR - 110, phase: 1.7 },
      { x: 1620, y: N4_FLOOR + 380, phase: 1.2 },
      { x: 2740, y: N4_FLOOR + 380, phase: 2.6 },
      { x: 3640, y: N4_FLOOR - 110, phase: 3.1 },
      { x: 4590, y: N4_FLOOR - 125, phase: 0.6 },
      { x: 5000, y: N4_FLOOR - 125, phase: 2.2 },
      { x: 5360, y: N4_FLOOR - 125, phase: 3.7 },
    ],
    interactables: [
      { id: 'n4-brazier', kind: 'brazier', x: 205, y: N4_FLOOR, label: 'Sepulcher Brazier (+2 MP)', used: false },
      { id: 'n4-chest1', kind: 'chest', x: 2005, y: N4_FLOOR - 625, label: 'Ancient Sovereign Sarcophagus (+Potion & Shards)', used: false },
      { id: 'n4-altar', kind: 'upgrade_altar', x: 1320, y: N4_FLOOR - 55, label: 'Slumbering Relic (Choose 1 of 3)', used: false },
      { id: 'n4-chest-crypt', kind: 'chest', x: 1340, y: N4_FLOOR + 495, label: 'Hidden Royal Slumber Crypt (+Potion & Shards)', used: false },
      { id: 'n4-chest2', kind: 'chest', x: 3705, y: N4_FLOOR - 505, label: 'Weeping Angel Vault (+Potion & Shards)', used: false },
      { id: 'n4-font', kind: 'fountain', x: 4460, y: N4_FLOOR, label: 'Sanctum Font (+2 HP / +2 MP)', used: false },
      { id: 'n4-door', kind: 'exit_door', x: 5470, y: N4_FLOOR, label: 'Enter Stage 5 · Altar of the Arch-Lich (Final Boss)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'n4-hide-1', x: 420, y: N4_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'n4-hide-2', x: 1580, y: N4_FLOOR - 55, w: 66, h: 96, kind: 'alcove' },
      { id: 'n4-hide-3', x: 2960, y: N4_FLOOR, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(N4_SPAWNS, 2, m, f),
  },
  {
    index: 4,
    roomNumber: 5,
    raidId: 'weeping_necropolis',
    environment: 'cemetery',
    isBigBossRoom: true,
    name: 'Final Boss · Altar of the Arch-Lich Vespera',
    bossName: 'Vespera · Arch-Lich of the Weeping Ossuary',
    worldWidth: N5_W,
    worldHeight: N5_H,
    floorY: N5_FLOOR,
    bossZoneStartX: 460,
    exitDoorX: 2510,
    theme: {
      skyTop: '#0d061c',
      skyBottom: '#2b104a',
      moonColor: '#5eead4',
      parallaxColor: '#190a30',
      archColor: 'rgba(54, 21, 92, 0.76)',
      windowColor: 'rgba(45, 212, 191, 0.44)',
      stoneFill: '#211433',
      stoneTop: '#6b3fa0',
      bossFloorTop: '#a855f7',
    },
    platforms: N5_PLATFORMS,
    customSecretWalls: N5_SECRET_WALLS,
    torches: [
      { x: 220, y: N5_FLOOR - 115, phase: 0.4 },
      { x: 740, y: N5_FLOOR - 125, phase: 1.6 },
      { x: 1320, y: N5_FLOOR - 125, phase: 2.8 },
      { x: 1900, y: N5_FLOOR - 125, phase: 1.1 },
      { x: 1020, y: N5_FLOOR + 275, phase: 0.9 },
      { x: 1620, y: N5_FLOOR + 275, phase: 2.3 },
      { x: 2380, y: N5_FLOOR - 115, phase: 3.4 },
    ],
    interactables: [
      { id: 'n5-brazier', kind: 'brazier', x: 165, y: N5_FLOOR, label: 'Phylactery Lantern (+2 MP)', used: false },
      { id: 'n5-font', kind: 'fountain', x: 325, y: N5_FLOOR, label: 'Ossuary Spirit Font (+2 HP / +2 MP)', used: false },
      { id: 'n5-sub-chest', kind: 'chest', x: 620, y: N5_FLOOR + 380, label: 'Sub-Altar Phylactery Cache (+Potion & Shards)', used: false },
      { id: 'n5-sub-font', kind: 'fountain', x: 1320, y: N5_FLOOR + 380, label: 'Deep Styx Spirit Well (+2 HP / +2 MP)', used: false },
      { id: 'n5-door', kind: 'exit_door', x: 2510, y: N5_FLOOR, label: 'Return Victorious to Base Camp', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) => buildEnemies(N5_SPAWNS, 0, m, f),
  },
];

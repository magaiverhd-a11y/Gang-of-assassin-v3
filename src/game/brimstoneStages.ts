import { buildEnemies, EnemySpawn } from './level';
import { Platform, StageDef } from './types';

/**
 * BRIMSTONE SANCTUM — Handcrafted 4–5 Stratum Volcanic Foundry Raid (Stages 1–5)
 *
 * Every stage features:
 *  - Layers ON TOP: High volcanic chain walkways, open-lattice foundry gantry catwalks,
 *    cast-iron crucible pouring decks, directional slag conveyors, and secret upper smelter vaults.
 *  - Main Stratum: Cracked basalt rim slabs, searing magma grates, hexagonal basalt monoliths,
 *    drop-through lava-tube grates, and monumental obsidian boss arenas.
 *  - Layers BELOW: Cutaway subterranean lava-tube caverns, flowing directional `brimstone_magma_canal`
 *    lava troughs, hidden basalt relic vaults behind breakable secret walls, and depth-scaled
 *    `brimstone_thermal_vent` caldera lifts launching straight back up to the main deck.
 *  - 100% exclusive Brimstone enemy & boss roster (zero legacy shared mobs).
 */

// ============================================================================
// STAGE 1 · CRATER RIM & BASALT FISSURE
// Upper Foundry Gantries + West Sulfur-Duct & Central Flowing Lava-Tube Cavern
// ============================================================================
const B1_W = 5460;
const B1_FLOOR = 1100;
const B1_H = 1780;

const B1_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B1_H, style: 'brimstone_basalt_column' },
  { id: 'wall-right', x: B1_W, y: 0, w: 40, h: B1_H, style: 'brimstone_basalt_column' },

  // --- SECTOR 1: CRATER RIM ENTRY & WEST SULFUR-DUCT (x: 0..1120) ---
  { id: 'b1-g1a', x: 0, y: B1_FLOOR, w: 340, h: 90, style: 'obsidian' },
  { id: 'b1-grate-w1', x: 340, y: B1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b1-g1b', x: 460, y: B1_FLOOR, w: 410, h: 90, style: 'obsidian' },
  { id: 'b1-grate-w2', x: 870, y: B1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b1-g1c', x: 990, y: B1_FLOOR, w: 130, h: 90, style: 'obsidian' },

  { id: 'b1-vent1', x: 225, y: B1_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-mg0', x: 540, y: B1_FLOOR - 6, w: 190, h: 16, oneWay: true, style: 'brimstone_magma_grate' },

  // Upper Crater Rim Foundry Catwalks
  { id: 'b1-c1', x: 250, y: B1_FLOOR - 135, w: 205, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-conv1', x: 525, y: B1_FLOOR - 235, w: 245, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b1-top1', x: 390, y: B1_FLOOR - 415, w: 265, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
  { id: 'b1-top1b', x: 745, y: B1_FLOOR - 355, w: 230, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },

  // Subterranean West: Shallow Sulfur-Duct (y = 1460)
  { id: 'b1-subw-wl', x: 210, y: B1_FLOOR + 90, w: 50, h: 370, style: 'brimstone_basalt_column' },
  { id: 'b1-subw-wr', x: 1060, y: B1_FLOOR + 90, w: 50, h: 370, style: 'brimstone_basalt_column' },
  { id: 'b1-subw-fl', x: 210, y: B1_FLOOR + 360, w: 900, h: 320, style: 'brimstone_obsidian_slab' },
  { id: 'b1-subw-mid', x: 475, y: B1_FLOOR + 225, w: 240, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b1-subw-vent', x: 882, y: B1_FLOOR + 344, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },

  // --- SECTOR 2: BASALT FISSURE SHELF & SECRET UPPER SMELTER CHAMBER (x: 1260..2220) ---
  { id: 'b1-g2', x: 1260, y: B1_FLOOR - 55, w: 960, h: 300, style: 'obsidian' },
  { id: 'b1-mg1', x: 1335, y: B1_FLOOR - 61, w: 215, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b1-vent2', x: 1595, y: B1_FLOOR - 71, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-pil1', x: 1755, y: B1_FLOOR - 220, w: 96, h: 165, style: 'brimstone_basalt_column' },
  { id: 'b1-c2', x: 1345, y: B1_FLOOR - 245, w: 210, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-conv2', x: 1615, y: B1_FLOOR - 365, w: 245, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  // Secret Upper Crucible Chamber (x: 1870..2200, y: 580)
  { id: 'b1-r2a', x: 1475, y: B1_FLOOR - 495, w: 265, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
  { id: 'b1-r2b', x: 1835, y: B1_FLOOR - 520, w: 365, h: 22, style: 'brimstone_obsidian_slab' },
  { id: 'b1-r2-roof', x: 1900, y: B1_FLOOR - 665, w: 300, h: 24, style: 'brimstone_obsidian_slab' },
  { id: 'b1-r2-back', x: 2178, y: B1_FLOOR - 641, w: 22, h: 121, style: 'brimstone_basalt_column' },

  // --- SECTOR 3: CRATER THROAT PLATEAU & DEEP FLOWING LAVA-TUBE (x: 2350..4120) ---
  { id: 'b1-pil2', x: 2265, y: B1_FLOOR - 145, w: 85, h: 390, style: 'brimstone_basalt_column' },
  { id: 'b1-g3a', x: 2350, y: B1_FLOOR, w: 130, h: 90, style: 'obsidian' },
  { id: 'b1-grate-c1', x: 2480, y: B1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b1-g3b', x: 2600, y: B1_FLOOR, w: 590, h: 90, style: 'obsidian' },
  { id: 'b1-grate-c2', x: 3190, y: B1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b1-g3c', x: 3310, y: B1_FLOOR, w: 480, h: 90, style: 'obsidian' },
  { id: 'b1-grate-c3', x: 3790, y: B1_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b1-g3d', x: 3910, y: B1_FLOOR, w: 210, h: 90, style: 'obsidian' },

  { id: 'b1-mg2', x: 3355, y: B1_FLOOR - 6, w: 235, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b1-vent3', x: 3060, y: B1_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-c3', x: 2560, y: B1_FLOOR - 145, w: 210, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-conv3', x: 2850, y: B1_FLOOR - 255, w: 245, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b1-r3', x: 3015, y: B1_FLOOR - 440, w: 285, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
  { id: 'b1-c4', x: 3340, y: B1_FLOOR - 195, w: 215, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b1-c5', x: 3645, y: B1_FLOOR - 325, w: 225, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },

  // Subterranean Central: Deep Lava-Tube & Flowing Magma Canal (y = 1550..1620)
  { id: 'b1-subc-wl', x: 2320, y: B1_FLOOR + 90, w: 50, h: 590, style: 'brimstone_basalt_column' },
  { id: 'b1-subc-wr', x: 4040, y: B1_FLOOR + 90, w: 50, h: 590, style: 'brimstone_basalt_column' },
  { id: 'b1-subc-t1a', x: 2660, y: B1_FLOOR + 265, w: 310, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b1-subc-t1b', x: 3320, y: B1_FLOOR + 275, w: 320, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b1-subc-f1', x: 2320, y: B1_FLOOR + 455, w: 480, h: 225, style: 'brimstone_obsidian_slab' },
  { id: 'b1-subc-canal', x: 2800, y: B1_FLOOR + 510, w: 740, h: 36, style: 'brimstone_magma_canal', conveyorDir: 1 },
  { id: 'b1-subc-canal-b', x: 2800, y: B1_FLOOR + 546, w: 740, h: 134, style: 'brimstone_obsidian_slab' },
  { id: 'b1-subc-f2', x: 3540, y: B1_FLOOR + 455, w: 550, h: 225, style: 'brimstone_obsidian_slab' },
  // Return Thermal Vents aligned beneath central grates 2 & 3
  { id: 'b1-subc-v1', x: 3202, y: B1_FLOOR + 494, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-subc-v2', x: 3802, y: B1_FLOOR + 439, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },

  // --- SECTOR 4: CRATER GATEHOUSE BOSS ARENA (x: 4250..5460) ---
  { id: 'b1-boss', x: 4250, y: B1_FLOOR, w: 1210, h: 680, style: 'brimstone_core_altar' },
  { id: 'b1-bvent-l', x: 4325, y: B1_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-bvent-r', x: 5225, y: B1_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-bp1', x: 4475, y: B1_FLOOR - 145, w: 185, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-bp2', x: 4965, y: B1_FLOOR - 145, w: 185, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-br1', x: 4685, y: B1_FLOOR - 315, w: 255, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
];

const B1_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  { id: 'b1-sw-smelter', x: 1905, y: B1_FLOOR - 641, w: 28, h: 121, hp: 3, rewardRelic: false, blocking: true },
  { id: 'b1-sw-lavatube', x: 2595, y: B1_FLOOR + 315, w: 28, h: 140, hp: 3, rewardRelic: true, blocking: true },
];

const B1_SPAWNS: EnemySpawn[] = [
  { type: 'magma_hound', x: 575, y: B1_FLOOR, facing: -1, patrolRadius: 120, customHp: 3 },
  { type: 'cinder_seraph', x: 785, y: B1_FLOOR - 275, facing: -1, patrolRadius: 145, customHp: 3 },
  { type: 'forge_smith', x: 650, y: B1_FLOOR + 360, facing: -1, patrolRadius: 115, customHp: 4 },
  { type: 'ember_imp', x: 1400, y: B1_FLOOR - 270, facing: -1, patrolRadius: 135, customHp: 2 },
  { type: 'forge_smith', x: 1660, y: B1_FLOOR - 55, facing: -1, patrolRadius: 100, customHp: 5 },
  { type: 'magma_hound', x: 1985, y: B1_FLOOR - 55, facing: -1, patrolRadius: 110, customHp: 4 },
  { type: 'cinder_seraph', x: 2290, y: B1_FLOOR - 310, facing: -1, patrolRadius: 140, customHp: 3 },
  { type: 'obsidian_guard', x: 2740, y: B1_FLOOR, facing: -1, patrolRadius: 115, customHp: 5 },
  { type: 'slag_golem', x: 3060, y: B1_FLOOR, facing: -1, patrolRadius: 95, customHp: 6 },
  { type: 'obsidian_guard', x: 3090, y: B1_FLOOR + 510, facing: -1, patrolRadius: 120, customHp: 5 },
  { type: 'ember_imp', x: 3440, y: B1_FLOOR + 230, facing: -1, patrolRadius: 130, customHp: 3 },
  { type: 'magma_hound', x: 3600, y: B1_FLOOR, facing: -1, patrolRadius: 120, customHp: 4 },
  { type: 'forge_smith', x: 3820, y: B1_FLOOR, facing: -1, patrolRadius: 100, customHp: 5 },
  { type: 'cinder_seraph', x: 3760, y: B1_FLOOR - 350, facing: -1, patrolRadius: 145, customHp: 4 },
  {
    type: 'boss_cinder_warden',
    x: 4990,
    y: B1_FLOOR,
    facing: -1,
    patrolRadius: 290,
    customName: 'Cinder Warden · Crater Gatekeeper',
    customHp: 18,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 2 · MAGMA CATARACTS & CRUCIBLE DESCENT
// 660px Vertical Cataract Chimney + 2-Tier Sub-Crucible Magma-Pipe Cavern
// ============================================================================
const B2_W = 5580;
const B2_FLOOR = 1220;
const B2_H = 1920;

const B2_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B2_H, style: 'brimstone_basalt_column' },
  { id: 'wall-right', x: B2_W, y: 0, w: 40, h: B2_H, style: 'brimstone_basalt_column' },

  // --- SECTOR 1: ENTRY CATARACT RIM & HIGH CHIMNEY ASCENT (x: 0..900) ---
  { id: 'b2-g1', x: 0, y: B2_FLOOR, w: 880, h: 320, style: 'obsidian' },
  { id: 'b2-vent1', x: 245, y: B2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-c1', x: 370, y: B2_FLOOR - 160, w: 195, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-conv1', x: 565, y: B2_FLOOR - 325, w: 235, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b2-c2', x: 365, y: B2_FLOOR - 500, w: 240, h: 18, oneWay: true, style: 'brimstone_crucible_deck' },

  // --- SECTOR 2: TWIN BASALT LAVA-FALL SPIRES (x: 980..1360) ---
  { id: 'b2-pil1', x: 990, y: B2_FLOOR - 185, w: 120, h: 460, style: 'brimstone_basalt_column' },
  { id: 'b2-vent2', x: 1002, y: B2_FLOOR - 201, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-c3', x: 1160, y: B2_FLOOR - 395, w: 215, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b2-top1', x: 955, y: B2_FLOOR - 620, w: 275, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },

  // --- SECTOR 3: DEEP CRUCIBLE BASIN & 2-TIER SUB-CRUCIBLE PIPE CAVERN (x: 1430..3260) ---
  { id: 'b2-g2a', x: 1430, y: B2_FLOOR, w: 170, h: 90, style: 'obsidian' },
  { id: 'b2-grate-1', x: 1600, y: B2_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b2-g2b', x: 1720, y: B2_FLOOR, w: 690, h: 90, style: 'obsidian' },
  { id: 'b2-grate-2', x: 2410, y: B2_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b2-g2c', x: 2530, y: B2_FLOOR, w: 460, h: 90, style: 'obsidian' },
  { id: 'b2-grate-3', x: 2990, y: B2_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b2-g2d', x: 3110, y: B2_FLOOR, w: 150, h: 90, style: 'obsidian' },

  { id: 'b2-mg1', x: 2155, y: B2_FLOOR - 6, w: 235, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b2-vent3', x: 1475, y: B2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-vent4', x: 2595, y: B2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-c4', x: 1715, y: B2_FLOOR - 195, w: 215, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-conv2', x: 1995, y: B2_FLOOR - 355, w: 245, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: -1 },
  { id: 'b2-top2', x: 1785, y: B2_FLOOR - 570, w: 270, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
  { id: 'b2-c5', x: 2340, y: B2_FLOOR - 475, w: 225, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b2-conv3', x: 2675, y: B2_FLOOR - 245, w: 235, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },

  // Subterranean 2-Tier Crucible Pipe Cavern (y = 1495..1715)
  { id: 'b2-sub-wl', x: 1480, y: B2_FLOOR + 90, w: 50, h: 610, style: 'brimstone_basalt_column' },
  { id: 'b2-sub-wr', x: 3170, y: B2_FLOOR + 90, w: 50, h: 610, style: 'brimstone_basalt_column' },
  { id: 'b2-sub-t1a', x: 1595, y: B2_FLOOR + 275, w: 340, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b2-sub-t1b', x: 2110, y: B2_FLOOR + 295, w: 360, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-sub-t1c', x: 2655, y: B2_FLOOR + 275, w: 325, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b2-sub-f1', x: 1480, y: B2_FLOOR + 495, w: 460, h: 205, style: 'brimstone_obsidian_slab' },
  { id: 'b2-sub-canal', x: 1940, y: B2_FLOOR + 520, w: 740, h: 36, style: 'brimstone_magma_canal', conveyorDir: 1 },
  { id: 'b2-sub-canal-b', x: 1940, y: B2_FLOOR + 556, w: 740, h: 144, style: 'brimstone_obsidian_slab' },
  { id: 'b2-sub-f2', x: 2680, y: B2_FLOOR + 495, w: 540, h: 205, style: 'brimstone_obsidian_slab' },
  { id: 'b2-sub-v1', x: 2422, y: B2_FLOOR + 504, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-sub-v2', x: 3002, y: B2_FLOOR + 479, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },

  // --- SECTOR 4: CRUCIBLE SPILLWAY OVERLOOK & SECRET CATARACT VAULT (x: 3390..4210) ---
  { id: 'b2-g3', x: 3390, y: B2_FLOOR - 70, w: 820, h: 340, style: 'obsidian' },
  { id: 'b2-mg2', x: 3490, y: B2_FLOOR - 76, w: 225, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b2-c6', x: 3530, y: B2_FLOOR - 245, w: 210, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-conv4', x: 3790, y: B2_FLOOR - 375, w: 230, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b2-c7', x: 3995, y: B2_FLOOR - 220, w: 180, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  // Secret Upper Spillway Crucible Vault (x: 3580..3910, y: 695)
  { id: 'b2-r3', x: 3530, y: B2_FLOOR - 525, w: 380, h: 22, style: 'brimstone_obsidian_slab' },
  { id: 'b2-r3-roof', x: 3600, y: B2_FLOOR - 665, w: 310, h: 24, style: 'brimstone_obsidian_slab' },
  { id: 'b2-r3-back', x: 3888, y: B2_FLOOR - 641, w: 22, h: 116, style: 'brimstone_basalt_column' },

  // --- SECTOR 5: CRUCIBLE DOME BOSS ARENA (x: 4350..5580) ---
  { id: 'b2-boss', x: 4350, y: B2_FLOOR, w: 1230, h: 700, style: 'brimstone_core_altar' },
  { id: 'b2-bvent-l', x: 4435, y: B2_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-bvent-r', x: 5340, y: B2_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-bp1', x: 4590, y: B2_FLOOR - 165, w: 180, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-bp2', x: 5095, y: B2_FLOOR - 165, w: 180, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-br1', x: 4800, y: B2_FLOOR - 355, w: 255, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
  { id: 'b2-br2', x: 4820, y: B2_FLOOR - 520, w: 215, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
];

const B2_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  { id: 'b2-sw-vault', x: 3605, y: B2_FLOOR - 641, w: 28, h: 116, hp: 3, rewardRelic: false, blocking: true },
  { id: 'b2-sw-pipe', x: 1755, y: B2_FLOOR + 355, w: 28, h: 140, hp: 3, rewardRelic: true, blocking: true },
];

const B2_SPAWNS: EnemySpawn[] = [
  { type: 'magma_hound', x: 540, y: B2_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'cinder_seraph', x: 660, y: B2_FLOOR - 425, facing: -1, patrolRadius: 150 },
  { type: 'ember_imp', x: 1140, y: B2_FLOOR - 465, facing: -1, patrolRadius: 150 },
  { type: 'forge_smith', x: 1830, y: B2_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'slag_golem', x: 2110, y: B2_FLOOR, facing: -1, patrolRadius: 95 },
  { type: 'cinder_seraph', x: 1920, y: B2_FLOOR - 495, facing: -1, patrolRadius: 155 },
  { type: 'obsidian_guard', x: 2290, y: B2_FLOOR + 295, facing: -1, patrolRadius: 110 },
  { type: 'forge_smith', x: 2820, y: B2_FLOOR + 495, facing: -1, patrolRadius: 110 },
  { type: 'magma_hound', x: 2430, y: B2_FLOOR - 475, facing: -1, patrolRadius: 75 },
  { type: 'ember_imp', x: 2740, y: B2_FLOOR - 325, facing: -1, patrolRadius: 140 },
  { type: 'forge_smith', x: 2820, y: B2_FLOOR, facing: -1, patrolRadius: 105 },
  { type: 'obsidian_guard', x: 3630, y: B2_FLOOR - 70, facing: -1, patrolRadius: 110 },
  { type: 'cinder_seraph', x: 3740, y: B2_FLOOR - 415, facing: -1, patrolRadius: 150 },
  { type: 'magma_hound', x: 3930, y: B2_FLOOR - 70, facing: -1, patrolRadius: 115 },
  { type: 'slag_golem', x: 4090, y: B2_FLOOR - 70, facing: -1, patrolRadius: 85 },
  {
    type: 'boss_pyre_matriarch',
    x: 5110,
    y: B2_FLOOR - 220,
    facing: -1,
    patrolRadius: 290,
    customName: 'Pyre Matriarch · Flame of the Cataracts',
    customHp: 22,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 3 · THE MOLTEN SEA CROSSING
// 1920px Floorless Boiling Molten Sea + West/East Sub-Pier Lava-Tube Vaults
// ============================================================================
const B3_W = 5620;
const B3_FLOOR = 1240;
const B3_H = 1920;

const B3_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B3_H, style: 'brimstone_basalt_column' },
  { id: 'wall-right', x: B3_W, y: 0, w: 40, h: B3_H, style: 'brimstone_basalt_column' },

  // --- SECTOR 1: WESTERN OBSIDIAN DOCK & SUB-PIER VAULT (x: 0..1180) ---
  { id: 'b3-g1a', x: 0, y: B3_FLOOR, w: 300, h: 90, style: 'obsidian' },
  { id: 'b3-grate-w1', x: 300, y: B3_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b3-g1b', x: 420, y: B3_FLOOR, w: 440, h: 90, style: 'obsidian' },
  { id: 'b3-grate-w2', x: 860, y: B3_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b3-g1c', x: 980, y: B3_FLOOR, w: 200, h: 90, style: 'obsidian' },

  { id: 'b3-vent1', x: 190, y: B3_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-c1', x: 365, y: B3_FLOOR - 155, w: 195, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-conv1', x: 630, y: B3_FLOOR - 260, w: 235, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b3-top1', x: 470, y: B3_FLOOR - 430, w: 250, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },

  // Subterranean West Pier Lava-Tube (y = 1600)
  { id: 'b3-subw-wl', x: 180, y: B3_FLOOR + 90, w: 50, h: 400, style: 'brimstone_basalt_column' },
  { id: 'b3-subw-wr', x: 1080, y: B3_FLOOR + 90, w: 50, h: 400, style: 'brimstone_basalt_column' },
  { id: 'b3-subw-fl', x: 180, y: B3_FLOOR + 380, w: 950, h: 300, style: 'brimstone_obsidian_slab' },
  { id: 'b3-subw-vent', x: 872, y: B3_FLOOR + 364, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },

  // --- SECTOR 2: 1920px FLOORLESS MOLTEN LAVA SEA (x: 1180..3100) ---
  { id: 'b3-sea-c1', x: 1265, y: B3_FLOOR - 85, w: 245, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-sea-p1', x: 1595, y: B3_FLOOR - 150, w: 120, h: 520, style: 'brimstone_basalt_column' },
  { id: 'b3-sea-v1', x: 1607, y: B3_FLOOR - 166, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-sea-conv1', x: 1785, y: B3_FLOOR - 280, w: 260, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b3-sea-hi1', x: 1690, y: B3_FLOOR - 480, w: 260, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
  { id: 'b3-sea-hi2', x: 2035, y: B3_FLOOR - 565, w: 250, h: 20, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b3-sea-p2', x: 2125, y: B3_FLOOR - 190, w: 130, h: 560, style: 'brimstone_basalt_column' },
  { id: 'b3-sea-v2', x: 2142, y: B3_FLOOR - 206, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-sea-c2', x: 2335, y: B3_FLOOR - 110, w: 255, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-sea-conv2', x: 2425, y: B3_FLOOR - 355, w: 250, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: -1 },
  { id: 'b3-sea-p3', x: 2685, y: B3_FLOOR - 140, w: 125, h: 510, style: 'brimstone_basalt_column' },
  { id: 'b3-sea-c3', x: 2850, y: B3_FLOOR - 240, w: 215, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },

  // --- SECTOR 3: EASTERN SMELTER PIER & UNDER-PIER MAGMA CANAL (x: 3100..4280) ---
  { id: 'b3-g2a', x: 3100, y: B3_FLOOR, w: 140, h: 90, style: 'obsidian' },
  { id: 'b3-grate-e1', x: 3240, y: B3_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b3-g2b', x: 3360, y: B3_FLOOR, w: 620, h: 90, style: 'obsidian' },
  { id: 'b3-grate-e2', x: 3980, y: B3_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b3-g2c', x: 4100, y: B3_FLOOR, w: 180, h: 90, style: 'obsidian' },

  { id: 'b3-vent2', x: 3125, y: B3_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-mg1', x: 3440, y: B3_FLOOR - 6, w: 245, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b3-c4', x: 3340, y: B3_FLOOR - 190, w: 220, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-conv3', x: 3645, y: B3_FLOOR - 310, w: 245, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b3-c5', x: 3940, y: B3_FLOOR - 195, w: 215, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },

  // Subterranean East Pier Magma-Canal Duct (y = 1660)
  { id: 'b3-sube-wl', x: 3140, y: B3_FLOOR + 90, w: 50, h: 520, style: 'brimstone_basalt_column' },
  { id: 'b3-sube-wr', x: 4200, y: B3_FLOOR + 90, w: 50, h: 520, style: 'brimstone_basalt_column' },
  { id: 'b3-sube-f1', x: 3140, y: B3_FLOOR + 410, w: 270, h: 270, style: 'brimstone_obsidian_slab' },
  { id: 'b3-sube-canal', x: 3410, y: B3_FLOOR + 435, w: 510, h: 36, style: 'brimstone_magma_canal', conveyorDir: 1 },
  { id: 'b3-sube-canal-b', x: 3410, y: B3_FLOOR + 471, w: 510, h: 209, style: 'brimstone_obsidian_slab' },
  { id: 'b3-sube-f2', x: 3920, y: B3_FLOOR + 410, w: 330, h: 270, style: 'brimstone_obsidian_slab' },
  { id: 'b3-sube-vent', x: 3992, y: B3_FLOOR + 394, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },

  // --- SECTOR 4: SLAG SEA CAUSEWAY BOSS ARENA (x: 4410..5620) ---
  { id: 'b3-boss', x: 4410, y: B3_FLOOR, w: 1210, h: 680, style: 'brimstone_core_altar' },
  { id: 'b3-bvent-l', x: 4490, y: B3_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-bvent-r', x: 5395, y: B3_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-bp1', x: 4645, y: B3_FLOOR - 155, w: 180, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-bp2', x: 5135, y: B3_FLOOR - 155, w: 180, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-br', x: 4865, y: B3_FLOOR - 335, w: 255, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
];

const B3_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  { id: 'b3-sw-westpier', x: 495, y: B3_FLOOR + 240, w: 28, h: 140, hp: 3, rewardRelic: true, blocking: true },
];

const B3_SPAWNS: EnemySpawn[] = [
  { type: 'forge_smith', x: 570, y: B3_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'magma_hound', x: 890, y: B3_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'obsidian_guard', x: 690, y: B3_FLOOR + 380, facing: -1, patrolRadius: 100 },
  { type: 'cinder_seraph', x: 1380, y: B3_FLOOR - 300, facing: -1, patrolRadius: 160 },
  { type: 'magma_hound', x: 1385, y: B3_FLOOR - 85, facing: -1, patrolRadius: 85 },
  { type: 'ember_imp', x: 1825, y: B3_FLOOR - 430, facing: -1, patrolRadius: 155 },
  { type: 'forge_smith', x: 1915, y: B3_FLOOR - 280, facing: -1, patrolRadius: 85 },
  { type: 'cinder_seraph', x: 2265, y: B3_FLOOR - 400, facing: -1, patrolRadius: 160 },
  { type: 'magma_hound', x: 2460, y: B3_FLOOR - 110, facing: -1, patrolRadius: 85 },
  { type: 'cinder_seraph', x: 2840, y: B3_FLOOR - 375, facing: -1, patrolRadius: 150 },
  { type: 'slag_golem', x: 3500, y: B3_FLOOR, facing: -1, patrolRadius: 105 },
  { type: 'forge_smith', x: 3820, y: B3_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'ember_imp', x: 3650, y: B3_FLOOR + 340, facing: -1, patrolRadius: 140 },
  { type: 'ember_imp', x: 3890, y: B3_FLOOR - 340, facing: -1, patrolRadius: 150 },
  { type: 'magma_hound', x: 4090, y: B3_FLOOR, facing: -1, patrolRadius: 110 },
  {
    type: 'boss_slag_titan',
    x: 5180,
    y: B3_FLOOR,
    facing: -1,
    patrolRadius: 290,
    customName: 'Slag Colossus · Leviathan of the Sea',
    customHp: 26,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 4 · MANTLE CHAMBERS & PRIMORDIAL CORE-VENTS
// 3-Tier Geothermal Pressure Vaults + Deep Core-Vein Subterranean Galleries
// ============================================================================
const B4_W = 5680;
const B4_FLOOR = 1200;
const B4_H = 1920;

const B4_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B4_H, style: 'brimstone_basalt_column' },
  { id: 'wall-right', x: B4_W, y: 0, w: 40, h: B4_H, style: 'brimstone_basalt_column' },

  // --- SECTOR 1: OUTER MANTLE PRESSURE GATE (x: 0..1000) ---
  { id: 'b4-g1', x: 0, y: B4_FLOOR, w: 1000, h: 320, style: 'obsidian' },
  { id: 'b4-vent1', x: 245, y: B4_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-c1', x: 375, y: B4_FLOOR - 155, w: 195, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-conv1', x: 625, y: B4_FLOOR - 280, w: 240, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b4-top1', x: 445, y: B4_FLOOR - 455, w: 255, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },

  // --- SECTOR 2: MANTLE VENT-SHAFT VAULT & SECRET HIGH OBSERVATORY (x: 1130..2260) ---
  { id: 'b4-g2a', x: 1130, y: B4_FLOOR - 60, w: 160, h: 90, style: 'obsidian' },
  { id: 'b4-grate-m1', x: 1290, y: B4_FLOOR - 60, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b4-g2b', x: 1410, y: B4_FLOOR - 60, w: 540, h: 90, style: 'obsidian' },
  { id: 'b4-grate-m2', x: 1950, y: B4_FLOOR - 60, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b4-g2c', x: 2070, y: B4_FLOOR - 60, w: 190, h: 90, style: 'obsidian' },

  { id: 'b4-mg1', x: 1455, y: B4_FLOOR - 66, w: 260, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b4-vent2', x: 1170, y: B4_FLOOR - 76, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-c2', x: 1345, y: B4_FLOOR - 240, w: 220, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-conv2', x: 1635, y: B4_FLOOR - 385, w: 255, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: -1 },
  { id: 'b4-c3', x: 1965, y: B4_FLOOR - 250, w: 215, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  // Secret Upper Mantle Observatory (x: 1750..2130, y: 635)
  { id: 'b4-top2', x: 1750, y: B4_FLOOR - 565, w: 380, h: 22, style: 'brimstone_obsidian_slab' },
  { id: 'b4-top2-roof', x: 1825, y: B4_FLOOR - 705, w: 305, h: 24, style: 'brimstone_obsidian_slab' },
  { id: 'b4-top2-back', x: 2108, y: B4_FLOOR - 681, w: 22, h: 116, style: 'brimstone_basalt_column' },

  // Subterranean West Pressure Sump (y = 1560)
  { id: 'b4-subm-wl', x: 1170, y: B4_FLOOR + 30, w: 50, h: 420, style: 'brimstone_basalt_column' },
  { id: 'b4-subm-wr', x: 2180, y: B4_FLOOR + 30, w: 50, h: 420, style: 'brimstone_basalt_column' },
  { id: 'b4-subm-fl', x: 1170, y: B4_FLOOR + 360, w: 1060, h: 360, style: 'brimstone_obsidian_slab' },
  { id: 'b4-subm-vent', x: 1962, y: B4_FLOOR + 344, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },

  // --- SECTOR 3: PRIMORDIAL CORE-VEIN GALLERY & 2-TIER SUB-CORE DUCT (x: 2390..4280) ---
  { id: 'b4-g3a', x: 2390, y: B4_FLOOR, w: 140, h: 90, style: 'obsidian' },
  { id: 'b4-grate-c1', x: 2530, y: B4_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b4-g3b', x: 2650, y: B4_FLOOR, w: 690, h: 90, style: 'obsidian' },
  { id: 'b4-grate-c2', x: 3340, y: B4_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b4-g3c', x: 3460, y: B4_FLOOR, w: 480, h: 90, style: 'obsidian' },
  { id: 'b4-grate-c3', x: 3940, y: B4_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b4-g3d', x: 4060, y: B4_FLOOR, w: 220, h: 90, style: 'obsidian' },

  { id: 'b4-vent3', x: 2425, y: B4_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-mg2', x: 3505, y: B4_FLOOR - 6, w: 270, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b4-vent4', x: 3810, y: B4_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-c4', x: 2610, y: B4_FLOOR - 180, w: 220, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-conv3', x: 2910, y: B4_FLOOR - 320, w: 260, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b4-top3', x: 3295, y: B4_FLOOR - 485, w: 275, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
  { id: 'b4-c5', x: 3395, y: B4_FLOOR - 225, w: 230, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b4-conv4', x: 3855, y: B4_FLOOR - 290, w: 245, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },

  // Subterranean East: Primordial Core-Vein 2-Tier Magma Gallery (y = 1480..1700)
  { id: 'b4-subc-wl', x: 2410, y: B4_FLOOR + 90, w: 50, h: 630, style: 'brimstone_basalt_column' },
  { id: 'b4-subc-wr', x: 4160, y: B4_FLOOR + 90, w: 50, h: 630, style: 'brimstone_basalt_column' },
  { id: 'b4-subc-t1a', x: 2560, y: B4_FLOOR + 270, w: 340, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b4-subc-t1b', x: 3080, y: B4_FLOOR + 290, w: 350, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-subc-t1c', x: 3610, y: B4_FLOOR + 270, w: 330, h: 18, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b4-subc-f1', x: 2410, y: B4_FLOOR + 495, w: 490, h: 225, style: 'brimstone_obsidian_slab' },
  { id: 'b4-subc-canal', x: 2900, y: B4_FLOOR + 520, w: 760, h: 36, style: 'brimstone_magma_canal', conveyorDir: 1 },
  { id: 'b4-subc-canal-b', x: 2900, y: B4_FLOOR + 556, w: 760, h: 164, style: 'brimstone_obsidian_slab' },
  { id: 'b4-subc-f2', x: 3660, y: B4_FLOOR + 495, w: 550, h: 225, style: 'brimstone_obsidian_slab' },
  { id: 'b4-subc-v1', x: 3352, y: B4_FLOOR + 504, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-subc-v2', x: 3952, y: B4_FLOOR + 479, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },

  // --- SECTOR 4: MANTLE SANCTUM BOSS ARENA (x: 4410..5680) ---
  { id: 'b4-boss', x: 4410, y: B4_FLOOR, w: 1270, h: 720, style: 'brimstone_core_altar' },
  { id: 'b4-bvent-l', x: 4495, y: B4_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-bvent-r', x: 5440, y: B4_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-bp1', x: 4655, y: B4_FLOOR - 165, w: 185, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-bp2', x: 5175, y: B4_FLOOR - 165, w: 185, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-br', x: 4885, y: B4_FLOOR - 345, w: 260, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
];

const B4_SECRET_WALLS: NonNullable<StageDef['customSecretWalls']> = [
  { id: 'b4-sw-obs', x: 1830, y: B4_FLOOR - 681, w: 28, h: 116, hp: 3, rewardRelic: false, blocking: true },
  { id: 'b4-sw-corevein', x: 2695, y: B4_FLOOR + 355, w: 28, h: 140, hp: 3, rewardRelic: true, blocking: true },
];

const B4_SPAWNS: EnemySpawn[] = [
  { type: 'forge_smith', x: 530, y: B4_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'cinder_seraph', x: 760, y: B4_FLOOR - 355, facing: -1, patrolRadius: 160 },
  { type: 'magma_hound', x: 1380, y: B4_FLOOR - 60, facing: -1, patrolRadius: 120 },
  { type: 'slag_golem', x: 1710, y: B4_FLOOR - 60, facing: -1, patrolRadius: 105 },
  { type: 'obsidian_guard', x: 1610, y: B4_FLOOR + 360, facing: -1, patrolRadius: 110 },
  { type: 'cinder_seraph', x: 1885, y: B4_FLOOR - 500, facing: -1, patrolRadius: 160 },
  { type: 'forge_smith', x: 2110, y: B4_FLOOR - 60, facing: -1, patrolRadius: 95 },
  { type: 'obsidian_guard', x: 2740, y: B4_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'magma_hound', x: 3040, y: B4_FLOOR, facing: -1, patrolRadius: 130 },
  { type: 'ember_imp', x: 3120, y: B4_FLOOR - 410, facing: -1, patrolRadius: 155 },
  { type: 'forge_smith', x: 3250, y: B4_FLOOR + 290, facing: -1, patrolRadius: 115 },
  { type: 'slag_golem', x: 3820, y: B4_FLOOR + 495, facing: -1, patrolRadius: 100 },
  { type: 'slag_golem', x: 3560, y: B4_FLOOR, facing: -1, patrolRadius: 100 },
  { type: 'cinder_seraph', x: 3480, y: B4_FLOOR - 435, facing: -1, patrolRadius: 160 },
  { type: 'forge_smith', x: 3940, y: B4_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'magma_hound', x: 4140, y: B4_FLOOR, facing: -1, patrolRadius: 115 },
  {
    type: 'boss_infernal_knight',
    x: 5220,
    y: B4_FLOOR,
    facing: -1,
    patrolRadius: 290,
    customName: 'Ashen Dread-Knight · Mantle Vanguard',
    customHp: 29,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 5 · THE MOLTEN CORE — HEART OF THE VOLCANO
// 4-Tier Hanging Crucible Ring-Catwalks + Sub-Core Heat-Sink Tactical Conduit!
// ============================================================================
const B5_W = 2640;
const B5_FLOOR = 1100;
const B5_H = 1680;

const B5_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B5_H, style: 'brimstone_basalt_column' },
  { id: 'wall-right', x: B5_W, y: 0, w: 40, h: B5_H, style: 'brimstone_basalt_column' },

  // Main Molten Core Boss Platform with Flanking Drop-Through Heat-Sink Grates!
  { id: 'b5-fl-l', x: 0, y: B5_FLOOR, w: 620, h: 90, style: 'brimstone_core_altar' },
  { id: 'b5-grate-l', x: 620, y: B5_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b5-fl-c', x: 740, y: B5_FLOOR, w: 1160, h: 90, style: 'brimstone_core_altar' },
  { id: 'b5-grate-r', x: 1900, y: B5_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
  { id: 'b5-fl-r', x: 2020, y: B5_FLOOR, w: 620, h: 90, style: 'brimstone_core_altar' },

  { id: 'b5-pillar-l', x: 365, y: B5_FLOOR - 190, w: 62, h: 190, style: 'brimstone_basalt_column' },
  { id: 'b5-vent-l', x: 485, y: B5_FLOOR - 18, w: 96, h: 18, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b5-vent-r', x: 2060, y: B5_FLOOR - 18, w: 96, h: 18, oneWay: true, style: 'brimstone_thermal_vent' },

  // 4-Tier Volcanic Chain Catwalks & Central Molten Slag Gantry to Outflank Ignis!
  { id: 'b5-p1', x: 685, y: B5_FLOOR - 160, w: 235, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b5-p2', x: 1165, y: B5_FLOOR - 255, w: 310, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b5-p3', x: 1720, y: B5_FLOOR - 160, w: 235, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b5-hi-l', x: 785, y: B5_FLOOR - 405, w: 235, h: 20, oneWay: true, style: 'brimstone_forge_catwalk' },
  { id: 'b5-hi-c', x: 1160, y: B5_FLOOR - 475, w: 320, h: 20, oneWay: true, style: 'brimstone_crucible_deck' },
  { id: 'b5-hi-r', x: 1620, y: B5_FLOOR - 405, w: 235, h: 20, oneWay: true, style: 'brimstone_forge_catwalk' },

  // Sub-Core Heat-Sink Tactical Conduit beneath Ignis's Arena (y = 1460)
  { id: 'b5-sub-wl', x: 540, y: B5_FLOOR + 90, w: 50, h: 370, style: 'brimstone_basalt_column' },
  { id: 'b5-sub-wr', x: 2050, y: B5_FLOOR + 90, w: 50, h: 370, style: 'brimstone_basalt_column' },
  { id: 'b5-sub-f1', x: 540, y: B5_FLOOR + 360, w: 360, h: 220, style: 'brimstone_obsidian_slab' },
  { id: 'b5-sub-canal', x: 900, y: B5_FLOOR + 380, w: 840, h: 36, style: 'brimstone_magma_canal', conveyorDir: 1 },
  { id: 'b5-sub-canal-b', x: 900, y: B5_FLOOR + 416, w: 840, h: 164, style: 'brimstone_obsidian_slab' },
  { id: 'b5-sub-f2', x: 1740, y: B5_FLOOR + 360, w: 360, h: 220, style: 'brimstone_obsidian_slab' },
  { id: 'b5-sub-vl', x: 632, y: B5_FLOOR + 344, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b5-sub-vr', x: 1912, y: B5_FLOOR + 344, w: 96, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
];

const B5_SPAWNS: EnemySpawn[] = [
  {
    type: 'boss_forge_lord',
    x: 1840,
    y: B5_FLOOR,
    facing: -1,
    patrolRadius: 680,
    customName: 'Ignis · Colossal Magma-Core Golem',
    customHp: 44,
    isBigBoss: true,
    customScaleW: 116,
    customScaleH: 168,
  },
];

export const BRIMSTONE_RAID_ROOMS: StageDef[] = [
  {
    index: 0,
    roomNumber: 1,
    raidId: 'brimstone_sanctum',
    environment: 'foundry',
    name: 'Stage 1/5 · Crater Rim & Basalt Fissure',
    bossName: 'Cinder Warden · Crater Gatekeeper',
    worldWidth: B1_W,
    worldHeight: B1_H,
    floorY: B1_FLOOR,
    bossZoneStartX: 4210,
    exitDoorX: 5340,
    theme: {
      skyTop: '#1a0804',
      skyBottom: '#4a180a',
      moonColor: '#fdba74',
      parallaxColor: '#2b0e07',
      archColor: 'rgba(74, 24, 12, 0.76)',
      windowColor: 'rgba(249, 115, 22, 0.38)',
      stoneFill: '#291916',
      stoneTop: '#853c22',
      bossFloorTop: '#ea580c',
    },
    platforms: B1_PLATFORMS,
    customSecretWalls: B1_SECRET_WALLS,
    torches: [
      { x: 160, y: B1_FLOOR - 110, phase: 0.3 },
      { x: 640, y: B1_FLOOR - 110, phase: 1.4 },
      { x: 650, y: B1_FLOOR + 275, phase: 2.1 },
      { x: 1460, y: B1_FLOOR - 165, phase: 2.8 },
      { x: 1940, y: B1_FLOOR - 165, phase: 1.1 },
      { x: 2740, y: B1_FLOOR - 110, phase: 3.1 },
      { x: 3140, y: B1_FLOOR + 380, phase: 1.7 },
      { x: 3640, y: B1_FLOOR - 110, phase: 2.0 },
      { x: 4440, y: B1_FLOOR - 125, phase: 0.6 },
      { x: 4860, y: B1_FLOOR - 125, phase: 2.2 },
      { x: 5240, y: B1_FLOOR - 125, phase: 3.5 },
    ],
    interactables: [
      { id: 'b1-brazier', kind: 'brazier', x: 175, y: B1_FLOOR, label: 'Crater Brazier (+2 MP)', used: false },
      { id: 'b1-chest1', kind: 'chest', x: 515, y: B1_FLOOR - 415, label: 'Basalt Rim Chest (+Potion & Shards)', used: false },
      { id: 'b1-chest-secret-hi', kind: 'chest', x: 2070, y: B1_FLOOR - 520, label: 'Hidden Smelter Vault (+Potion & Shards)', used: false },
      { id: 'b1-chest-sub', kind: 'chest', x: 2450, y: B1_FLOOR + 455, label: 'Lava-Tube Relic Cache (+Potion & Shards)', used: false },
      { id: 'b1-altar', kind: 'upgrade_altar', x: 1700, y: B1_FLOOR - 55, label: 'Fissure Anvil (Choose 1 of 3)', used: false },
      { id: 'b1-font', kind: 'fountain', x: 4300, y: B1_FLOOR, label: 'Cinder Font (+2 HP / +2 MP)', used: false },
      { id: 'b1-door', kind: 'exit_door', x: 5340, y: B1_FLOOR, label: 'Descend to Stage 2 · Magma Cataracts', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'b1-hide-1', x: 520, y: B1_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'b1-hide-2', x: 1310, y: B1_FLOOR - 55, w: 66, h: 96, kind: 'curtain' },
      { id: 'b1-hide-3', x: 2660, y: B1_FLOOR, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(B1_SPAWNS, 0, m, f),
  },
  {
    index: 1,
    roomNumber: 2,
    raidId: 'brimstone_sanctum',
    environment: 'foundry',
    name: 'Stage 2/5 · Magma Cataracts & Crucible Descent',
    bossName: 'Pyre Matriarch · Flame of the Cataracts',
    worldWidth: B2_W,
    worldHeight: B2_H,
    floorY: B2_FLOOR,
    bossZoneStartX: 4310,
    exitDoorX: 5460,
    theme: {
      skyTop: '#240708',
      skyBottom: '#5e1312',
      moonColor: '#fb7185',
      parallaxColor: '#360c0f',
      archColor: 'rgba(88, 18, 22, 0.76)',
      windowColor: 'rgba(239, 68, 68, 0.42)',
      stoneFill: '#2f181a',
      stoneTop: '#9a2c2c',
      bossFloorTop: '#dc2626',
    },
    platforms: B2_PLATFORMS,
    customSecretWalls: B2_SECRET_WALLS,
    torches: [
      { x: 165, y: B2_FLOOR - 110, phase: 0.4 },
      { x: 615, y: B2_FLOOR - 225, phase: 1.8 },
      { x: 1050, y: B2_FLOOR - 275, phase: 2.6 },
      { x: 1790, y: B2_FLOOR - 110, phase: 1.0 },
      { x: 2300, y: B2_FLOOR + 410, phase: 2.4 },
      { x: 2740, y: B2_FLOOR - 110, phase: 3.1 },
      { x: 3740, y: B2_FLOOR - 180, phase: 1.5 },
      { x: 4540, y: B2_FLOOR - 125, phase: 0.7 },
      { x: 4930, y: B2_FLOOR - 125, phase: 2.2 },
      { x: 5340, y: B2_FLOOR - 125, phase: 3.6 },
    ],
    interactables: [
      { id: 'b2-brazier', kind: 'brazier', x: 180, y: B2_FLOOR, label: 'Cataract Brazier (+2 MP)', used: false },
      { id: 'b2-chest1', kind: 'chest', x: 1090, y: B2_FLOOR - 620, label: 'High Cataract Chest (+Potion & Shards)', used: false },
      { id: 'b2-chest-vault', kind: 'chest', x: 3775, y: B2_FLOOR - 525, label: 'Spillway Smelter Stash (+Potion & Shards)', used: false },
      { id: 'b2-chest-pipe', kind: 'chest', x: 1625, y: B2_FLOOR + 495, label: 'Sub-Crucible Relic Pipe (+Potion & Shards)', used: false },
      { id: 'b2-altar', kind: 'upgrade_altar', x: 1940, y: B2_FLOOR, label: 'Pyre Relic (Choose 1 of 3)', used: false },
      { id: 'b2-shrine', kind: 'shrine', x: 1920, y: B2_FLOOR - 570, label: 'Magma Shrine (Ignite Weapon)', used: false },
      { id: 'b2-font', kind: 'fountain', x: 4410, y: B2_FLOOR, label: 'Molten Font (+2 HP / +2 MP)', used: false },
      { id: 'b2-door', kind: 'exit_door', x: 5460, y: B2_FLOOR, label: 'Descend to Stage 3 · Molten Sea', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'b2-hide-1', x: 355, y: B2_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'b2-hide-2', x: 1780, y: B2_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'b2-hide-3', x: 3440, y: B2_FLOOR - 70, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(B2_SPAWNS, 0, m, f),
  },
  {
    index: 2,
    roomNumber: 3,
    raidId: 'brimstone_sanctum',
    environment: 'foundry',
    name: 'Stage 3/5 · The Molten Sea Crossing',
    bossName: 'Slag Colossus · Leviathan of the Sea',
    worldWidth: B3_W,
    worldHeight: B3_H,
    floorY: B3_FLOOR,
    bossZoneStartX: 4370,
    exitDoorX: 5500,
    theme: {
      skyTop: '#1c0c04',
      skyBottom: '#592307',
      moonColor: '#fde047',
      parallaxColor: '#2c1406',
      archColor: 'rgba(84, 34, 10, 0.76)',
      windowColor: 'rgba(245, 158, 11, 0.42)',
      stoneFill: '#2c1e14',
      stoneTop: '#9c5a1e',
      bossFloorTop: '#f59e0b',
    },
    platforms: B3_PLATFORMS,
    customSecretWalls: B3_SECRET_WALLS,
    torches: [
      { x: 155, y: B3_FLOOR - 110, phase: 0.2 },
      { x: 760, y: B3_FLOOR - 110, phase: 1.5 },
      { x: 640, y: B3_FLOOR + 290, phase: 2.0 },
      { x: 1655, y: B3_FLOOR - 250, phase: 2.9 },
      { x: 2190, y: B3_FLOOR - 290, phase: 1.1 },
      { x: 2745, y: B3_FLOOR - 240, phase: 2.3 },
      { x: 3500, y: B3_FLOOR - 110, phase: 3.3 },
      { x: 3640, y: B3_FLOOR + 330, phase: 1.6 },
      { x: 4600, y: B3_FLOOR - 125, phase: 0.7 },
      { x: 4990, y: B3_FLOOR - 125, phase: 2.1 },
      { x: 5380, y: B3_FLOOR - 125, phase: 3.6 },
    ],
    interactables: [
      { id: 'b3-brazier', kind: 'brazier', x: 185, y: B3_FLOOR, label: 'Pier Brazier (+2 MP)', used: false },
      { id: 'b3-chest-subw', kind: 'chest', x: 345, y: B3_FLOOR + 380, label: 'Obsidian Pier Under-Vault (+Potion & Shards)', used: false },
      { id: 'b3-chest1', kind: 'chest', x: 1815, y: B3_FLOOR - 480, label: 'Molten Sea Sky-Chest (+Potion & Shards)', used: false },
      { id: 'b3-altar', kind: 'upgrade_altar', x: 3395, y: B3_FLOOR, label: 'Leviathan Anvil (Choose 1 of 3)', used: false },
      { id: 'b3-font', kind: 'fountain', x: 4470, y: B3_FLOOR, label: 'Quench Font (+2 HP / +2 MP)', used: false },
      { id: 'b3-door', kind: 'exit_door', x: 5500, y: B3_FLOOR, label: 'Descend to Stage 4 · Mantle Chambers', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'b3-hide-1', x: 485, y: B3_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'b3-hide-2', x: 3410, y: B3_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'b3-hide-3', x: 4135, y: B3_FLOOR, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(B3_SPAWNS, 1, m, f),
  },
  {
    index: 3,
    roomNumber: 4,
    raidId: 'brimstone_sanctum',
    environment: 'foundry',
    name: 'Stage 4/5 · Mantle Chambers & Core-Vents',
    bossName: 'Ashen Dread-Knight · Mantle Vanguard',
    worldWidth: B4_W,
    worldHeight: B4_H,
    floorY: B4_FLOOR,
    bossZoneStartX: 4370,
    exitDoorX: 5560,
    theme: {
      skyTop: '#210504',
      skyBottom: '#631109',
      moonColor: '#fb923c',
      parallaxColor: '#300906',
      archColor: 'rgba(96, 20, 12, 0.78)',
      windowColor: 'rgba(249, 115, 22, 0.46)',
      stoneFill: '#2c1513',
      stoneTop: '#a82c1d',
      bossFloorTop: '#ef4444',
    },
    platforms: B4_PLATFORMS,
    customSecretWalls: B4_SECRET_WALLS,
    torches: [
      { x: 165, y: B4_FLOOR - 110, phase: 0.3 },
      { x: 640, y: B4_FLOOR - 110, phase: 1.8 },
      { x: 1520, y: B4_FLOOR - 170, phase: 2.5 },
      { x: 1640, y: B4_FLOOR + 275, phase: 1.2 },
      { x: 2110, y: B4_FLOOR - 170, phase: 0.9 },
      { x: 2820, y: B4_FLOOR - 110, phase: 3.1 },
      { x: 3250, y: B4_FLOOR + 410, phase: 2.0 },
      { x: 3760, y: B4_FLOOR - 110, phase: 1.4 },
      { x: 4610, y: B4_FLOOR - 125, phase: 0.6 },
      { x: 5010, y: B4_FLOOR - 125, phase: 2.2 },
      { x: 5440, y: B4_FLOOR - 125, phase: 3.7 },
    ],
    interactables: [
      { id: 'b4-brazier', kind: 'brazier', x: 185, y: B4_FLOOR, label: 'Mantle Brazier (+2 MP)', used: false },
      { id: 'b4-chest1', kind: 'chest', x: 1995, y: B4_FLOOR - 565, label: 'Mantle Observatory Vault (+Potion & Shards)', used: false },
      { id: 'b4-chest-sub', kind: 'chest', x: 2560, y: B4_FLOOR + 495, label: 'Primordial Core-Vein Cache (+Potion & Shards)', used: false },
      { id: 'b4-altar', kind: 'upgrade_altar', x: 2740, y: B4_FLOOR, label: 'Core-Vein Relic (Choose 1 of 3)', used: false },
      { id: 'b4-font', kind: 'fountain', x: 4470, y: B4_FLOOR, label: 'Forge Font (+2 HP / +2 MP)', used: false },
      { id: 'b4-door', kind: 'exit_door', x: 5560, y: B4_FLOOR, label: 'Enter the Molten Core (Colossal Fire Golem)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'b4-hide-1', x: 350, y: B4_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'b4-hide-2', x: 1445, y: B4_FLOOR - 60, w: 66, h: 96, kind: 'alcove' },
      { id: 'b4-hide-3', x: 2680, y: B4_FLOOR, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(B4_SPAWNS, 2, m, f),
  },
  {
    index: 4,
    roomNumber: 5,
    raidId: 'brimstone_sanctum',
    environment: 'foundry',
    isBigBossRoom: true,
    name: 'Stage 5/5 · The Molten Core — Heart of the Volcano',
    bossName: 'Ignis · Colossal Magma-Core Golem',
    worldWidth: B5_W,
    worldHeight: B5_H,
    floorY: B5_FLOOR,
    bossZoneStartX: 430,
    exitDoorX: 2510,
    theme: {
      skyTop: '#240302',
      skyBottom: '#7c1a06',
      moonColor: '#fef08a',
      parallaxColor: '#360a04',
      archColor: 'rgba(108, 24, 10, 0.8)',
      windowColor: 'rgba(251, 146, 60, 0.56)',
      stoneFill: '#26110e',
      stoneTop: '#c2410c',
      bossFloorTop: '#f97316',
    },
    platforms: B5_PLATFORMS,
    torches: [
      { x: 170, y: B5_FLOOR - 120, phase: 0.4 },
      { x: 640, y: B5_FLOOR - 120, phase: 1.6 },
      { x: 1120, y: B5_FLOOR - 120, phase: 2.8 },
      { x: 1560, y: B5_FLOOR - 120, phase: 1.1 },
      { x: 2040, y: B5_FLOOR - 120, phase: 3.4 },
      { x: 2440, y: B5_FLOOR - 120, phase: 2.1 },
      { x: 1320, y: B5_FLOOR + 290, phase: 1.5 },
    ],
    interactables: [
      { id: 'b5-brazier', kind: 'brazier', x: 175, y: B5_FLOOR, label: 'Core Ignition Brazier (+2 MP)', used: false },
      { id: 'b5-font', kind: 'fountain', x: 285, y: B5_FLOOR, label: 'Volcanic Quench Font (+2 HP / +2 MP)', used: false },
      { id: 'b5-sub-chest', kind: 'chest', x: 785, y: B5_FLOOR + 360, label: 'Heat-Sink Emergency Cache (+Potion & Shards)', used: false },
      { id: 'b5-door', kind: 'exit_door', x: 2510, y: B5_FLOOR, label: 'Return Victorious to Base Camp', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) => buildEnemies(B5_SPAWNS, 0, m, f),
  },
];

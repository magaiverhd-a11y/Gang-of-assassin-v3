import { buildEnemies, EnemySpawn, withUndergroundPassage } from './level';
import { Platform, StageDef } from './types';

const FLOOR = 860;
const HEIGHT = 1080;

// ============================================================================
// RAID 3: WEEPING NECROPOLIS — ROUND 2 (Awakening Tombs, Cult Offerings & Hidden Crypts!)
// ============================================================================
// STAGE 1 · MOONLIT GRAVEYARD & TOMB ROWS (Includes Hidden Thriller Crypt!)
const N1_W = 5260;
const N1_FLOOR = 1100;
const N1_H = 1340;
const N1_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N1_H, style: 'pillar' },
  { id: 'wall-right', x: N1_W, y: 0, w: 40, h: N1_H, style: 'pillar' },

  // Outer Cemetery Gate & Rolling Tombstone Terrace
  { id: 'n1-g1', x: 0, y: N1_FLOOR, w: 1120, h: 240, style: 'stone' },
  { id: 'n1-mire1', x: 520, y: N1_FLOOR - 6, w: 230, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n1-vent1', x: 300, y: N1_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-p1', x: 250, y: N1_FLOOR - 105, w: 190, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-p2', x: 520, y: N1_FLOOR - 195, w: 210, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-r1', x: 430, y: N1_FLOOR - 365, w: 255, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n1-tomb1', x: 865, y: N1_FLOOR - 115, w: 135, h: 115, style: 'pillar' },

  // Hillside Mausoleum Rows & Overhanging Willow Bridges
  { id: 'n1-g2', x: 1245, y: N1_FLOOR - 50, w: 1020, h: 290, style: 'stone' },
  { id: 'n1-vent2', x: 1295, y: N1_FLOOR - 66, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-p3', x: 1410, y: N1_FLOOR - 155, w: 210, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-pil1', x: 1685, y: N1_FLOOR - 210, w: 112, h: 160, style: 'pillar' },
  { id: 'n1-p4', x: 1835, y: N1_FLOOR - 245, w: 225, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },
  { id: 'n1-r2', x: 1515, y: N1_FLOOR - 415, w: 270, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n1-r2b', x: 1910, y: N1_FLOOR - 435, w: 260, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // Central Graveyard Slab (Hosts Hidden Thriller Crypt nec1 beneath x: 2420..3140!)
  { id: 'n1-g3', x: 2370, y: N1_FLOOR, w: 1580, h: 240, style: 'stone' },
  { id: 'n1-mire2', x: 3240, y: N1_FLOOR - 6, w: 260, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n1-p5', x: 2510, y: N1_FLOOR - 120, w: 205, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-p6', x: 2820, y: N1_FLOOR - 210, w: 220, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-vent3', x: 3115, y: N1_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-p7', x: 3255, y: N1_FLOOR - 145, w: 220, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-r3', x: 2995, y: N1_FLOOR - 395, w: 280, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n1-pil2', x: 3560, y: N1_FLOOR - 155, w: 115, h: 155, style: 'pillar' },
  { id: 'n1-p8', x: 3715, y: N1_FLOOR - 215, w: 195, h: 18, oneWay: true, style: 'necro_bone_bridge' },

  // Boss Trench · Mortis the Gravedigger's Freshly Dug Arena
  { id: 'n1-boss', x: 4070, y: N1_FLOOR, w: 1190, h: 240, style: 'boss_floor' },
  { id: 'n1-bvent', x: 4135, y: N1_FLOOR - 16, w: 90, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n1-bp1', x: 4270, y: N1_FLOOR - 115, w: 185, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-bp2', x: 4775, y: N1_FLOOR - 115, w: 185, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n1-br', x: 4490, y: N1_FLOOR - 280, w: 250, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N1_SPAWNS: EnemySpawn[] = [
  { type: 'tomb_crawler', x: 540, y: N1_FLOOR, facing: -1, patrolRadius: 130, customHp: 3 },
  { type: 'grave_hound', x: 760, y: N1_FLOOR, facing: -1, patrolRadius: 120, customHp: 3 },
  { type: 'lantern_reaper', x: 980, y: N1_FLOOR - 260, facing: -1, patrolRadius: 165, customHp: 4 },
  { type: 'plague_censer', x: 1470, y: N1_FLOOR - 50, facing: -1, patrolRadius: 95, customHp: 4 },
  { type: 'tomb_crawler', x: 1910, y: N1_FLOOR - 50, facing: -1, patrolRadius: 120, customHp: 3 },
  { type: 'lantern_reaper', x: 1715, y: N1_FLOOR - 415, facing: -1, patrolRadius: 145, customHp: 4 },
  { type: 'bone_colossus', x: 2670, y: N1_FLOOR, facing: -1, patrolRadius: 120, customHp: 6 },
  { type: 'plague_censer', x: 2925, y: N1_FLOOR - 210, facing: -1, patrolRadius: 70, customHp: 4 },
  { type: 'wraith', x: 3180, y: N1_FLOOR - 320, facing: -1, patrolRadius: 165, customHp: 3 },
  { type: 'tomb_crawler', x: 3420, y: N1_FLOOR, facing: -1, patrolRadius: 115, customHp: 3 },
  { type: 'bone_colossus', x: 3810, y: N1_FLOOR, facing: -1, patrolRadius: 95, customHp: 6 },
  {
    type: 'boss_gravedigger',
    x: 4840,
    y: N1_FLOOR,
    facing: -1,
    patrolRadius: 310,
    customName: 'Mortis the Gravedigger',
    customHp: 18,
    isBigBoss: false,
  },
];

// STAGE 2 · SLUMBERING TOMBS & WAILING BELFRY (680px Vertical Ascent!)
const N2_W = 5420;
const N2_FLOOR = 1220;
const N2_H = 1460;
const N2_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N2_H, style: 'pillar' },
  { id: 'wall-right', x: N2_W, y: 0, w: 40, h: N2_H, style: 'pillar' },

  // Tomb-Vault Entrance & First Belfry Ascent
  { id: 'n2-g1', x: 0, y: N2_FLOOR, w: 940, h: 240, style: 'stone' },
  { id: 'n2-vent1', x: 255, y: N2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-p1', x: 310, y: N2_FLOOR - 120, w: 195, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n2-p2', x: 560, y: N2_FLOOR - 240, w: 215, h: 18, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-r1', x: 380, y: N2_FLOOR - 415, w: 260, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // Great Bell-Shaft Chasm (Twin Belfry Towers + Upper Choir Gallery at F - 640!)
  { id: 'n2-pil1', x: 1055, y: N2_FLOOR - 140, w: 145, h: 380, style: 'pillar' },
  { id: 'n2-vent2', x: 1075, y: N2_FLOOR - 156, w: 98, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-hi1', x: 890, y: N2_FLOOR - 455, w: 235, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-hi2', x: 1210, y: N2_FLOOR - 620, w: 270, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-pil2', x: 1320, y: N2_FLOOR - 210, w: 145, h: 450, style: 'pillar' },
  { id: 'n2-mid1', x: 1170, y: N2_FLOOR - 355, w: 245, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },

  // Central Ossuary Crypt Floor (Hosts Hidden Belfry Crypt nec2 beneath x: 1620..2260!)
  { id: 'n2-g2', x: 1580, y: N2_FLOOR, w: 1180, h: 240, style: 'stone' },
  { id: 'n2-vent3', x: 1660, y: N2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-p3', x: 1790, y: N2_FLOOR - 130, w: 215, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n2-p4', x: 2090, y: N2_FLOOR - 245, w: 225, h: 18, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-r2', x: 1840, y: N2_FLOOR - 445, w: 270, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-hi3', x: 2220, y: N2_FLOOR - 635, w: 280, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-vent4', x: 2515, y: N2_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },

  // Upper Awakening Sarcophagus Gallery
  { id: 'n2-g3', x: 2890, y: N2_FLOOR - 65, w: 1170, h: 305, style: 'stone' },
  { id: 'n2-mire1', x: 3180, y: N2_FLOOR - 71, w: 260, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n2-p5', x: 3040, y: N2_FLOOR - 195, w: 225, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n2-p6', x: 3395, y: N2_FLOOR - 305, w: 230, h: 18, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-p7', x: 3735, y: N2_FLOOR - 210, w: 210, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },
  { id: 'n2-r3', x: 3255, y: N2_FLOOR - 505, w: 280, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // Wailing Belfry Dome · Mini-Boss: Wailing Banshee
  { id: 'n2-boss', x: 4200, y: N2_FLOOR, w: 1220, h: 240, style: 'boss_floor' },
  { id: 'n2-bvent-l', x: 4255, y: N2_FLOOR - 16, w: 92, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-bvent-r', x: 5220, y: N2_FLOOR - 16, w: 92, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n2-bp1', x: 4410, y: N2_FLOOR - 130, w: 185, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n2-bp2', x: 4930, y: N2_FLOOR - 130, w: 185, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n2-br1', x: 4620, y: N2_FLOOR - 295, w: 265, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n2-br2', x: 4640, y: N2_FLOOR - 475, w: 225, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N2_SPAWNS: EnemySpawn[] = [
  { type: 'lantern_reaper', x: 640, y: N2_FLOOR - 320, facing: -1, patrolRadius: 165 },
  { type: 'tomb_crawler', x: 740, y: N2_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'gargoyle', x: 1160, y: N2_FLOOR - 420, facing: -1, patrolRadius: 155 },
  { type: 'plague_censer', x: 1375, y: N2_FLOOR - 210, facing: -1, patrolRadius: 48 },
  { type: 'lantern_reaper', x: 1345, y: N2_FLOOR - 640, facing: -1, patrolRadius: 145 },
  { type: 'tomb_crawler', x: 1890, y: N2_FLOOR, facing: -1, patrolRadius: 135 },
  { type: 'bone_colossus', x: 2240, y: N2_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'plague_censer', x: 1980, y: N2_FLOOR - 445, facing: -1, patrolRadius: 75 },
  { type: 'wraith', x: 2560, y: N2_FLOOR - 380, facing: -1, patrolRadius: 170 },
  { type: 'lantern_reaper', x: 3120, y: N2_FLOOR - 360, facing: -1, patrolRadius: 165 },
  { type: 'bone_colossus', x: 3340, y: N2_FLOOR - 65, facing: -1, patrolRadius: 115 },
  { type: 'plague_censer', x: 3505, y: N2_FLOOR - 305, facing: -1, patrolRadius: 65 },
  { type: 'tomb_crawler', x: 3820, y: N2_FLOOR - 65, facing: -1, patrolRadius: 110 },
  {
    type: 'boss_banshee',
    x: 4920,
    y: N2_FLOOR - 190,
    facing: -1,
    patrolRadius: 340,
    customName: 'Wailing Banshee · Choir of Grief',
    customHp: 22,
    isBigBoss: false,
  },
];

// STAGE 3 · SUNKEN CATACOMBS & CULTIST OFFERING VAULTS (True Abyssal Bone-Bridge Chasm!)
const N3_W = 5340;
const N3_FLOOR = 1240;
const N3_H = 1480;
const N3_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N3_H, style: 'pillar' },
  { id: 'wall-right', x: N3_W, y: 0, w: 40, h: N3_H, style: 'pillar' },

  // Entry Catacomb Vault (Hosts Hidden Catacomb Crypt nec3 beneath x: 320..960!)
  { id: 'n3-g1', x: 0, y: N3_FLOOR, w: 1140, h: 240, style: 'stone' },
  { id: 'n3-vent1', x: 245, y: N3_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-p1', x: 360, y: N3_FLOOR - 125, w: 195, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-p2', x: 645, y: N3_FLOOR - 235, w: 215, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-r1', x: 470, y: N3_FLOOR - 415, w: 260, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // THE SUNKEN BONE-CHASM (x: 1140..2940 — No Ground Floor! Cross via Chained Bone-Bridges & Offering Piers!)
  { id: 'n3-ch-b1', x: 1230, y: N3_FLOOR - 85, w: 245, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-ch-p1', x: 1565, y: N3_FLOOR - 155, w: 140, h: 395, style: 'pillar' },
  { id: 'n3-ch-v1', x: 1588, y: N3_FLOOR - 171, w: 94, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-ch-m1', x: 1320, y: N3_FLOOR - 325, w: 250, h: 18, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n3-ch-b2', x: 1795, y: N3_FLOOR - 125, w: 255, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },
  { id: 'n3-ch-m2', x: 1765, y: N3_FLOOR - 365, w: 270, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n3-ch-hi', x: 1940, y: N3_FLOOR - 565, w: 280, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n3-ch-p2', x: 2145, y: N3_FLOOR - 190, w: 145, h: 430, style: 'pillar' },
  { id: 'n3-ch-v2', x: 2170, y: N3_FLOOR - 206, w: 94, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-ch-b3', x: 2385, y: N3_FLOOR - 110, w: 250, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-ch-m3', x: 2390, y: N3_FLOOR - 345, w: 265, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-ch-b4', x: 2705, y: N3_FLOOR - 185, w: 205, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },

  // Cultist Offering Sanctuary Floor
  { id: 'n3-g2', x: 2940, y: N3_FLOOR, w: 1080, h: 240, style: 'stone' },
  { id: 'n3-mire1', x: 3230, y: N3_FLOOR - 6, w: 270, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n3-vent2', x: 3015, y: N3_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n3-p4', x: 3175, y: N3_FLOOR - 140, w: 225, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-p5', x: 3530, y: N3_FLOOR - 220, w: 230, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-r2', x: 3315, y: N3_FLOOR - 415, w: 280, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // Executioner's Ossuary Pit · Mini-Boss: Crypt Executioner
  { id: 'n3-boss', x: 4140, y: N3_FLOOR, w: 1200, h: 240, style: 'boss_floor' },
  { id: 'n3-bp1', x: 4320, y: N3_FLOOR - 125, w: 185, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-bp2', x: 4845, y: N3_FLOOR - 125, w: 185, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n3-br', x: 4545, y: N3_FLOOR - 295, w: 255, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N3_SPAWNS: EnemySpawn[] = [
  { type: 'tomb_crawler', x: 560, y: N3_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'plague_censer', x: 750, y: N3_FLOOR - 235, facing: -1, patrolRadius: 65 },
  { type: 'acolyte', x: 960, y: N3_FLOOR, facing: -1, patrolRadius: 75 },
  { type: 'lantern_reaper', x: 1380, y: N3_FLOOR - 260, facing: -1, patrolRadius: 165 },
  { type: 'plague_censer', x: 1630, y: N3_FLOOR - 155, facing: -1, patrolRadius: 45 },
  { type: 'wraith', x: 1920, y: N3_FLOOR - 290, facing: -1, patrolRadius: 170 },
  { type: 'lantern_reaper', x: 2080, y: N3_FLOOR - 520, facing: -1, patrolRadius: 160 },
  { type: 'acolyte', x: 2215, y: N3_FLOOR - 190, facing: -1, patrolRadius: 45 },
  { type: 'plague_censer', x: 2515, y: N3_FLOOR - 345, facing: -1, patrolRadius: 70 },
  { type: 'gargoyle', x: 2810, y: N3_FLOOR - 310, facing: -1, patrolRadius: 160 },
  { type: 'bone_colossus', x: 3340, y: N3_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'plague_censer', x: 3645, y: N3_FLOOR - 220, facing: -1, patrolRadius: 75 },
  { type: 'tomb_crawler', x: 3780, y: N3_FLOOR, facing: -1, patrolRadius: 115 },
  {
    type: 'boss_necro_headsman',
    x: 4920,
    y: N3_FLOOR,
    facing: -1,
    patrolRadius: 310,
    customName: 'Crypt Executioner · Lich Headsman',
    customHp: 26,
    isBigBoss: false,
  },
];

// STAGE 4 · MAUSOLEUM OF THE ANCIENT SLUMBER (3-Tier Royal Sarcophagus Colonnade!)
const N4_W = 5460;
const N4_FLOOR = 1200;
const N4_H = 1440;
const N4_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N4_H, style: 'pillar' },
  { id: 'wall-right', x: N4_W, y: 0, w: 40, h: N4_H, style: 'pillar' },

  // Outer Royal Tomb Hall
  { id: 'n4-g1', x: 0, y: N4_FLOOR, w: 1080, h: 240, style: 'stone' },
  { id: 'n4-vent1', x: 250, y: N4_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-p1', x: 340, y: N4_FLOOR - 125, w: 205, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n4-p2', x: 640, y: N4_FLOOR - 245, w: 225, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n4-r1', x: 465, y: N4_FLOOR - 435, w: 265, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // Sunken Plague-Mire Crypt & High Sarcophagus Galleries
  { id: 'n4-g2', x: 1210, y: N4_FLOOR - 55, w: 1090, h: 295, style: 'stone' },
  { id: 'n4-mire1', x: 1470, y: N4_FLOOR - 61, w: 300, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n4-vent2', x: 1265, y: N4_FLOOR - 71, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-p3', x: 1380, y: N4_FLOOR - 195, w: 225, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n4-p4', x: 1715, y: N4_FLOOR - 285, w: 235, h: 18, oneWay: true, style: 'necro_bone_bridge', crumbling: true },
  { id: 'n4-r2', x: 1495, y: N4_FLOOR - 465, w: 275, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n4-hi1', x: 1850, y: N4_FLOOR - 595, w: 275, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // Royal Ossuary Promenade (Hosts Hidden Royal Crypt nec4 beneath x: 2480..3120!)
  { id: 'n4-g3', x: 2430, y: N4_FLOOR, w: 1700, h: 240, style: 'stone' },
  { id: 'n4-mire2', x: 3320, y: N4_FLOOR - 6, w: 265, h: 18, oneWay: true, style: 'necro_miasma_bog' },
  { id: 'n4-vent3', x: 2495, y: N4_FLOOR - 16, w: 96, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-p5', x: 2635, y: N4_FLOOR - 135, w: 220, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n4-p6', x: 2975, y: N4_FLOOR - 245, w: 235, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n4-r3', x: 2770, y: N4_FLOOR - 445, w: 280, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n4-pil1', x: 3655, y: N4_FLOOR - 185, w: 120, h: 185, style: 'pillar' },
  { id: 'n4-vent4', x: 3668, y: N4_FLOOR - 201, w: 94, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-p7', x: 3825, y: N4_FLOOR - 265, w: 230, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n4-r4', x: 3440, y: N4_FLOOR - 475, w: 290, h: 20, oneWay: true, style: 'necro_bell_platform' },

  // Bone Reaver's Royal Mausoleum · Mini-Boss: Bone Reaver Lord
  { id: 'n4-boss', x: 4250, y: N4_FLOOR, w: 1210, h: 240, style: 'boss_floor' },
  { id: 'n4-bvent', x: 4315, y: N4_FLOOR - 16, w: 90, h: 16, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n4-bp1', x: 4445, y: N4_FLOOR - 130, w: 185, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n4-bp2', x: 4970, y: N4_FLOOR - 130, w: 185, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n4-br', x: 4675, y: N4_FLOOR - 300, w: 265, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N4_SPAWNS: EnemySpawn[] = [
  { type: 'tomb_crawler', x: 520, y: N4_FLOOR, facing: -1, patrolRadius: 125 },
  { type: 'lantern_reaper', x: 780, y: N4_FLOOR - 330, facing: -1, patrolRadius: 170 },
  { type: 'plague_censer', x: 1420, y: N4_FLOOR - 55, facing: -1, patrolRadius: 100 },
  { type: 'bone_colossus', x: 1890, y: N4_FLOOR - 55, facing: -1, patrolRadius: 115 },
  { type: 'plague_censer', x: 1985, y: N4_FLOOR - 595, facing: -1, patrolRadius: 75 },
  { type: 'lantern_reaper', x: 2210, y: N4_FLOOR - 340, facing: -1, patrolRadius: 175 },
  { type: 'tomb_crawler', x: 2740, y: N4_FLOOR, facing: -1, patrolRadius: 130 },
  { type: 'acolyte', x: 3090, y: N4_FLOOR - 245, facing: -1, patrolRadius: 65 },
  { type: 'bone_colossus', x: 3180, y: N4_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'wraith', x: 3410, y: N4_FLOOR - 360, facing: -1, patrolRadius: 165 },
  { type: 'plague_censer', x: 3580, y: N4_FLOOR - 475, facing: -1, patrolRadius: 75 },
  { type: 'lantern_reaper', x: 3880, y: N4_FLOOR - 360, facing: -1, patrolRadius: 165 },
  { type: 'tomb_crawler', x: 3930, y: N4_FLOOR, facing: -1, patrolRadius: 110 },
  {
    type: 'boss_bone_reaver',
    x: 5020,
    y: N4_FLOOR,
    facing: -1,
    patrolRadius: 320,
    customName: 'Bone Reaver Lord · Sovereign of Slumber',
    customHp: 29,
    isBigBoss: false,
  },
];

// STAGE 5 · ALTAR OF THE ARCH-LICH VESPERA (Grand 2460px 3-Tier Ossuary Cathedral!)
const N5_W = 2460;
const N5_FLOOR = 1060;
const N5_H = 1300;
const N5_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: N5_H, style: 'pillar' },
  { id: 'wall-right', x: N5_W, y: 0, w: 40, h: N5_H, style: 'pillar' },
  { id: 'n5-floor', x: 0, y: N5_FLOOR, w: N5_W, h: 240, style: 'boss_floor' },
  // Flanking Bone-Cathedral Entrance Pillars
  { id: 'n5-wall-l', x: 410, y: N5_FLOOR - 190, w: 66, h: 190, style: 'pillar' },
  { id: 'n5-wall-r', x: 1984, y: N5_FLOOR - 190, w: 66, h: 190, style: 'pillar' },
  // Dual Corner Soul-Geyser Vents for Vertical Counterplay!
  { id: 'n5-vent-l', x: 540, y: N5_FLOOR - 18, w: 96, h: 18, oneWay: true, style: 'necro_soul_geyser' },
  { id: 'n5-vent-r', x: 1824, y: N5_FLOOR - 18, w: 96, h: 18, oneWay: true, style: 'necro_soul_geyser' },
  // Tier 1: Chained Bone-Bridges
  { id: 'n5-p1', x: 675, y: N5_FLOOR - 135, w: 230, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n5-p2', x: 1105, y: N5_FLOOR - 220, w: 250, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  { id: 'n5-p3', x: 1555, y: N5_FLOOR - 135, w: 230, h: 18, oneWay: true, style: 'necro_bone_bridge' },
  // Tier 2: High Tolling Bell-Beam Ossuary Canopy
  { id: 'n5-rafter-l', x: 590, y: N5_FLOOR - 350, w: 240, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n5-rafter', x: 1080, y: N5_FLOOR - 440, w: 300, h: 20, oneWay: true, style: 'necro_bell_platform' },
  { id: 'n5-rafter-r', x: 1630, y: N5_FLOOR - 350, w: 240, h: 20, oneWay: true, style: 'necro_bell_platform' },
];

const N5_SPAWNS: EnemySpawn[] = [
  {
    type: 'boss_necromancer',
    x: 1680,
    y: N5_FLOOR - 175,
    facing: -1,
    patrolRadius: 560,
    customName: 'Vespera · Arch-Lich of the Weeping Ossuary',
    customHp: 38,
    isBigBoss: true,
    customScaleW: 78,
    customScaleH: 122,
  },
];

const RAW_NECROPOLIS_RAID_ROOMS: StageDef[] = [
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
    bossZoneStartX: 4040,
    exitDoorX: 5140,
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
    torches: [
      { x: 180, y: N1_FLOOR - 110, phase: 0.3 },
      { x: 640, y: N1_FLOOR - 110, phase: 1.4 },
      { x: 1410, y: N1_FLOOR - 160, phase: 2.8 },
      { x: 1960, y: N1_FLOOR - 160, phase: 1.1 },
      { x: 2680, y: N1_FLOOR - 110, phase: 2.3 },
      { x: 3440, y: N1_FLOOR - 110, phase: 3.1 },
      { x: 4320, y: N1_FLOOR - 125, phase: 0.6 },
      { x: 4720, y: N1_FLOOR - 125, phase: 2.0 },
      { x: 5060, y: N1_FLOOR - 125, phase: 3.5 },
    ],
    interactables: [
      { id: 'n1-brazier', kind: 'brazier', x: 200, y: N1_FLOOR, label: 'Grave Lantern (+2 MP)', used: false },
      { id: 'n1-chest1', kind: 'chest', x: 545, y: N1_FLOOR - 365, label: 'Willow Bell-Beam Chest (+Potion & Shards)', used: false },
      { id: 'n1-altar', kind: 'upgrade_altar', x: 1580, y: N1_FLOOR - 50, label: 'Graveyard Tomb Shrine (Choose 1 of 3)', used: false },
      { id: 'n1-chest2', kind: 'chest', x: 3130, y: N1_FLOOR - 395, label: 'Mausoleum Roof Cache (+Potion & Shards)', used: false },
      { id: 'n1-font', kind: 'fountain', x: 4160, y: N1_FLOOR, label: 'Weeping Font (+2 HP / +2 MP)', used: false },
      { id: 'n1-door', kind: 'exit_door', x: 5140, y: N1_FLOOR, label: 'Enter Stage 2 · Slumbering Tombs & Belfry', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'n1-hide-1', x: 410, y: N1_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'n1-hide-2', x: 1360, y: N1_FLOOR - 50, w: 66, h: 96, kind: 'curtain' },
      { id: 'n1-hide-3', x: 2890, y: N1_FLOOR, w: 66, h: 96, kind: 'alcove' },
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
    bossZoneStartX: 4170,
    exitDoorX: 5300,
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
    torches: [
      { x: 180, y: N2_FLOOR - 110, phase: 0.4 },
      { x: 640, y: N2_FLOOR - 240, phase: 1.8 },
      { x: 1380, y: N2_FLOOR - 280, phase: 2.6 },
      { x: 1960, y: N2_FLOOR - 110, phase: 1.0 },
      { x: 2360, y: N2_FLOOR - 660, phase: 2.2 },
      { x: 3260, y: N2_FLOOR - 175, phase: 3.1 },
      { x: 4460, y: N2_FLOOR - 125, phase: 0.7 },
      { x: 4860, y: N2_FLOOR - 125, phase: 2.2 },
      { x: 5200, y: N2_FLOOR - 125, phase: 3.6 },
    ],
    interactables: [
      { id: 'n2-brazier', kind: 'brazier', x: 210, y: N2_FLOOR, label: 'Belfry Lantern (+2 MP)', used: false },
      { id: 'n2-chest1', kind: 'chest', x: 1345, y: N2_FLOOR - 620, label: 'High Bell-Chamber Reliquary (+Potion & Shards)', used: false },
      { id: 'n2-altar', kind: 'upgrade_altar', x: 2040, y: N2_FLOOR, label: 'Tolling Bell Relic (Choose 1 of 3)', used: false },
      { id: 'n2-shrine', kind: 'shrine', x: 2360, y: N2_FLOOR - 635, label: 'Soulfire Choir Shrine (Ignite Weapon)', used: false },
      { id: 'n2-font', kind: 'fountain', x: 4320, y: N2_FLOOR, label: 'Belfry Font (+2 HP / +2 MP)', used: false },
      { id: 'n2-door', kind: 'exit_door', x: 5300, y: N2_FLOOR, label: 'Enter Stage 3 · Sunken Catacombs & Offerings', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'n2-hide-1', x: 380, y: N2_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'n2-hide-2', x: 1810, y: N2_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'n2-hide-3', x: 3040, y: N2_FLOOR - 65, w: 66, h: 96, kind: 'curtain' },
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
    bossZoneStartX: 4110,
    exitDoorX: 5220,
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
    torches: [
      { x: 180, y: N3_FLOOR - 110, phase: 0.2 },
      { x: 760, y: N3_FLOOR - 110, phase: 1.5 },
      { x: 1630, y: N3_FLOOR - 220, phase: 2.9 },
      { x: 2215, y: N3_FLOOR - 255, phase: 1.1 },
      { x: 3160, y: N3_FLOOR - 110, phase: 2.4 },
      { x: 3740, y: N3_FLOOR - 110, phase: 3.3 },
      { x: 4380, y: N3_FLOOR - 125, phase: 0.7 },
      { x: 4780, y: N3_FLOOR - 125, phase: 2.1 },
      { x: 5120, y: N3_FLOOR - 125, phase: 3.6 },
    ],
    interactables: [
      { id: 'n3-brazier', kind: 'brazier', x: 205, y: N3_FLOOR, label: 'Catacomb Brazier (+2 MP)', used: false },
      { id: 'n3-chest1', kind: 'chest', x: 2080, y: N3_FLOOR - 565, label: 'High Bone-Chasm Reliquary (+Potion & Shards)', used: false },
      { id: 'n3-altar', kind: 'upgrade_altar', x: 3120, y: N3_FLOOR, label: 'Cultist Offering Altar (Choose 1 of 3)', used: false },
      { id: 'n3-font', kind: 'fountain', x: 4240, y: N3_FLOOR, label: 'Spirit Font (+2 HP / +2 MP)', used: false },
      { id: 'n3-door', kind: 'exit_door', x: 5220, y: N3_FLOOR, label: 'Enter Stage 4 · Mausoleum of Ancient Slumber', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'n3-hide-1', x: 450, y: N3_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'n3-hide-2', x: 3040, y: N3_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'n3-hide-3', x: 3680, y: N3_FLOOR, w: 66, h: 96, kind: 'alcove' },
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
    bossZoneStartX: 4220,
    exitDoorX: 5340,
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
    torches: [
      { x: 180, y: N4_FLOOR - 110, phase: 0.3 },
      { x: 760, y: N4_FLOOR - 110, phase: 1.8 },
      { x: 1460, y: N4_FLOOR - 165, phase: 2.5 },
      { x: 2020, y: N4_FLOOR - 165, phase: 0.9 },
      { x: 2820, y: N4_FLOOR - 110, phase: 1.7 },
      { x: 3560, y: N4_FLOOR - 110, phase: 3.1 },
      { x: 4510, y: N4_FLOOR - 125, phase: 0.6 },
      { x: 4910, y: N4_FLOOR - 125, phase: 2.2 },
      { x: 5240, y: N4_FLOOR - 125, phase: 3.7 },
    ],
    interactables: [
      { id: 'n4-brazier', kind: 'brazier', x: 205, y: N4_FLOOR, label: 'Sepulcher Brazier (+2 MP)', used: false },
      { id: 'n4-chest1', kind: 'chest', x: 1985, y: N4_FLOOR - 595, label: 'Ancient Sovereign Sarcophagus (+Potion & Shards)', used: false },
      { id: 'n4-altar', kind: 'upgrade_altar', x: 1380, y: N4_FLOOR - 55, label: 'Slumbering Relic (Choose 1 of 3)', used: false },
      { id: 'n4-chest2', kind: 'chest', x: 3580, y: N4_FLOOR - 475, label: 'Weeping Angel Vault (+Potion & Shards)', used: false },
      { id: 'n4-font', kind: 'fountain', x: 4380, y: N4_FLOOR, label: 'Sanctum Font (+2 HP / +2 MP)', used: false },
      { id: 'n4-door', kind: 'exit_door', x: 5340, y: N4_FLOOR, label: 'Enter Stage 5 · Altar of the Arch-Lich (Final Boss)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'n4-hide-1', x: 420, y: N4_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'n4-hide-2', x: 1310, y: N4_FLOOR - 55, w: 66, h: 96, kind: 'alcove' },
      { id: 'n4-hide-3', x: 2940, y: N4_FLOOR, w: 66, h: 96, kind: 'curtain' },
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
    bossZoneStartX: 430,
    exitDoorX: 2345,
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
    torches: [
      { x: 220, y: N5_FLOOR - 115, phase: 0.4 },
      { x: 690, y: N5_FLOOR - 125, phase: 1.6 },
      { x: 1230, y: N5_FLOOR - 125, phase: 2.8 },
      { x: 1770, y: N5_FLOOR - 125, phase: 1.1 },
      { x: 2220, y: N5_FLOOR - 115, phase: 3.4 },
    ],
    interactables: [
      { id: 'n5-brazier', kind: 'brazier', x: 165, y: N5_FLOOR, label: 'Phylactery Lantern (+2 MP)', used: false },
      { id: 'n5-font', kind: 'fountain', x: 315, y: N5_FLOOR, label: 'Ossuary Spirit Font (+2 HP / +2 MP)', used: false },
      { id: 'n5-door', kind: 'exit_door', x: 2345, y: N5_FLOOR, label: 'Return Victorious to Base Camp', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) => buildEnemies(N5_SPAWNS, 0, m, f),
  },
];

export const NECROPOLIS_RAID_ROOMS: StageDef[] = [
  withUndergroundPassage(RAW_NECROPOLIS_RAID_ROOMS[0], {
    idPrefix: 'nec1',
    startX: 2420,
    endX: 3140,
    grateInX: 2455,
    grateOutX: 2995,
    chestLabel: 'Moonwalker’s Thriller Crypt Vinyl (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_NECROPOLIS_RAID_ROOMS[1], {
    idPrefix: 'nec2',
    startX: 1620,
    endX: 2280,
    grateInX: 1655,
    grateOutX: 2135,
    chestLabel: 'Hidden Belfry Tomb Crypt (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_NECROPOLIS_RAID_ROOMS[2], {
    idPrefix: 'nec3',
    startX: 310,
    endX: 950,
    grateInX: 345,
    grateOutX: 810,
    chestLabel: 'Hidden Catacomb Offering Vault (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_NECROPOLIS_RAID_ROOMS[3], {
    idPrefix: 'nec4',
    startX: 2480,
    endX: 3140,
    grateInX: 2515,
    grateOutX: 2995,
    chestLabel: 'Hidden Royal Slumber Crypt (+Potion & Shards)',
  }),
  RAW_NECROPOLIS_RAID_ROOMS[4],
];

// ============================================================================
// RAID 4: BRIMSTONE SANCTUM — ROUND 2 (DESCENT INTO THE VOLCANIC CORE!)
//   Stage 1: Crater Rim & Basalt Fissure         -> Cinder Warden
//   Stage 2: Magma Cataracts & Crucible Descent  -> Pyre Matriarch
//   Stage 3: The Molten Sea Crossing (Floorless) -> Slag Colossus
//   Stage 4: Mantle Chambers & Core-Vents        -> Ashen Dread-Knight
//   Stage 5: Heart of the Volcano (Molten Core)  -> Ignis · Colossal Magma-Core Golem
// ============================================================================

// STAGE 1: CRATER RIM & BASALT FISSURE (W=5180, F=1100, H=1340)
const B1_W = 5180;
const B1_FLOOR = 1100;
const B1_H = 1340;
const B1_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B1_H, style: 'pillar' },
  { id: 'wall-right', x: B1_W, y: 0, w: 40, h: B1_H, style: 'pillar' },

  // Crater rim entry terrace stepping downward into the volcano throat
  { id: 'b1-g1', x: 0, y: B1_FLOOR, w: 1020, h: 240, style: 'obsidian' },
  { id: 'b1-vent1', x: 265, y: B1_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-c1', x: 390, y: B1_FLOOR - 130, w: 185, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-conv1', x: 615, y: B1_FLOOR - 220, w: 220, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b1-top1', x: 465, y: B1_FLOOR - 385, w: 235, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },

  // Basalt fissure shelf + searing magma grates over bubbling sulfur vents
  { id: 'b1-g2', x: 1150, y: B1_FLOOR - 55, w: 980, h: 295, style: 'obsidian' },
  { id: 'b1-mg1', x: 1230, y: B1_FLOOR - 61, w: 215, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b1-vent2', x: 1520, y: B1_FLOOR - 71, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-pil1', x: 1685, y: B1_FLOOR - 210, w: 92, h: 155, style: 'pillar' },
  { id: 'b1-c2', x: 1290, y: B1_FLOOR - 240, w: 195, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-conv2', x: 1555, y: B1_FLOOR - 350, w: 235, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b1-top2', x: 1835, y: B1_FLOOR - 255, w: 195, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },

  // Crater Throat Lava-Tube Plateau (hosts Hidden Lava-Tube Duct br1: 2380..3080)
  { id: 'b1-pil2', x: 2215, y: B1_FLOOR - 145, w: 96, h: 385, style: 'pillar' },
  { id: 'b1-g3', x: 2350, y: B1_FLOOR, w: 1590, h: 240, style: 'obsidian' },
  { id: 'b1-mg2', x: 3240, y: B1_FLOOR - 6, w: 240, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b1-vent3', x: 3120, y: B1_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-c3', x: 2540, y: B1_FLOOR - 145, w: 190, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-conv3', x: 2810, y: B1_FLOOR - 245, w: 230, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b1-c4', x: 3320, y: B1_FLOOR - 195, w: 210, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-c5', x: 3610, y: B1_FLOOR - 320, w: 210, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },

  // Mini-Boss Crater Gatehouse
  { id: 'b1-boss', x: 4070, y: B1_FLOOR, w: 1110, h: 240, style: 'boss_floor' },
  { id: 'b1-bvent', x: 4160, y: B1_FLOOR - 16, w: 92, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b1-bp1', x: 4305, y: B1_FLOOR - 140, w: 165, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-bp2', x: 4775, y: B1_FLOOR - 140, w: 165, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b1-br', x: 4510, y: B1_FLOOR - 305, w: 230, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
];

const B1_SPAWNS: EnemySpawn[] = [
  { type: 'magma_hound', x: 560, y: B1_FLOOR, facing: -1, patrolRadius: 120, customHp: 3 },
  { type: 'cinder_seraph', x: 760, y: B1_FLOOR - 265, facing: -1, patrolRadius: 145, customHp: 3 },
  { type: 'ember_imp', x: 1320, y: B1_FLOOR - 260, facing: -1, patrolRadius: 135, customHp: 2 },
  { type: 'forge_smith', x: 1580, y: B1_FLOOR - 55, facing: -1, patrolRadius: 95, customHp: 5 },
  { type: 'magma_hound', x: 1940, y: B1_FLOOR - 55, facing: -1, patrolRadius: 105, customHp: 4 },
  { type: 'cinder_seraph', x: 2260, y: B1_FLOOR - 310, facing: -1, patrolRadius: 140, customHp: 3 },
  { type: 'obsidian_guard', x: 2680, y: B1_FLOOR, facing: -1, patrolRadius: 110, customHp: 5 },
  { type: 'slag_golem', x: 3010, y: B1_FLOOR, facing: -1, patrolRadius: 95, customHp: 6 },
  { type: 'magma_hound', x: 3560, y: B1_FLOOR, facing: -1, patrolRadius: 120, customHp: 4 },
  { type: 'forge_smith', x: 3740, y: B1_FLOOR, facing: -1, patrolRadius: 100, customHp: 5 },
  { type: 'cinder_seraph', x: 3720, y: B1_FLOOR - 340, facing: -1, patrolRadius: 145, customHp: 4 },
  {
    type: 'boss_cinder_warden',
    x: 4820,
    y: B1_FLOOR,
    facing: -1,
    patrolRadius: 270,
    customName: 'Cinder Warden · Crater Gatekeeper',
    customHp: 17,
    isBigBoss: false,
  },
];

// STAGE 2: MAGMA CATARACTS & CRUCIBLE DESCENT (W=5340, F=1220, H=1460 — 660px vertical volcanic shaft!)
const B2_W = 5340;
const B2_FLOOR = 1220;
const B2_H = 1460;
const B2_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B2_H, style: 'pillar' },
  { id: 'wall-right', x: B2_W, y: 0, w: 40, h: B2_H, style: 'pillar' },

  // Entry cataract rim with high chimney ascent
  { id: 'b2-g1', x: 0, y: B2_FLOOR, w: 860, h: 240, style: 'obsidian' },
  { id: 'b2-vent1', x: 245, y: B2_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-c1', x: 370, y: B2_FLOOR - 160, w: 185, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-conv1', x: 560, y: B2_FLOOR - 320, w: 225, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b2-c2', x: 365, y: B2_FLOOR - 495, w: 230, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },

  // Twin Basalt Lava-Fall Spires
  { id: 'b2-pil1', x: 970, y: B2_FLOOR - 180, w: 120, h: 420, style: 'pillar' },
  { id: 'b2-vent2', x: 983, y: B2_FLOOR - 196, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-c3', x: 1140, y: B2_FLOOR - 390, w: 210, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-top1', x: 940, y: B2_FLOOR - 615, w: 270, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },

  // Deep Crucible Basin (hosts Hidden Magma-Pipe Duct br2: 1460..2120)
  { id: 'b2-g2', x: 1400, y: B2_FLOOR, w: 1580, h: 240, style: 'obsidian' },
  { id: 'b2-mg1', x: 2200, y: B2_FLOOR - 6, w: 245, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b2-vent3', x: 1530, y: B2_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-vent4', x: 2510, y: B2_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-c4', x: 1690, y: B2_FLOOR - 195, w: 205, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-conv2', x: 1965, y: B2_FLOOR - 355, w: 240, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: -1 },
  { id: 'b2-top2', x: 1750, y: B2_FLOOR - 565, w: 265, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-c5', x: 2310, y: B2_FLOOR - 470, w: 215, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-conv3', x: 2640, y: B2_FLOOR - 240, w: 225, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },

  // Crucible Spillway Overlook
  { id: 'b2-g3', x: 3110, y: B2_FLOOR - 70, w: 980, h: 310, style: 'obsidian' },
  { id: 'b2-mg2', x: 3250, y: B2_FLOOR - 76, w: 235, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b2-c6', x: 3320, y: B2_FLOOR - 240, w: 200, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-conv4', x: 3600, y: B2_FLOOR - 360, w: 225, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b2-c7', x: 3860, y: B2_FLOOR - 220, w: 175, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },

  // Mini-Boss Crucible Dome
  { id: 'b2-boss', x: 4220, y: B2_FLOOR, w: 1120, h: 240, style: 'boss_floor' },
  { id: 'b2-bvent-l', x: 4315, y: B2_FLOOR - 16, w: 92, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-bvent-r', x: 5130, y: B2_FLOOR - 16, w: 92, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b2-bp1', x: 4460, y: B2_FLOOR - 165, w: 165, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-bp2', x: 4920, y: B2_FLOOR - 165, w: 165, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b2-br', x: 4655, y: B2_FLOOR - 355, w: 240, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
];

const B2_SPAWNS: EnemySpawn[] = [
  { type: 'magma_hound', x: 540, y: B2_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'cinder_seraph', x: 650, y: B2_FLOOR - 420, facing: -1, patrolRadius: 150 },
  { type: 'ember_imp', x: 1120, y: B2_FLOOR - 460, facing: -1, patrolRadius: 150 },
  { type: 'forge_smith', x: 1760, y: B2_FLOOR, facing: -1, patrolRadius: 110 },
  { type: 'slag_golem', x: 2060, y: B2_FLOOR, facing: -1, patrolRadius: 95 },
  { type: 'cinder_seraph', x: 1880, y: B2_FLOOR - 490, facing: -1, patrolRadius: 155 },
  { type: 'magma_hound', x: 2380, y: B2_FLOOR - 470, facing: -1, patrolRadius: 70 },
  { type: 'ember_imp', x: 2680, y: B2_FLOOR - 320, facing: -1, patrolRadius: 140 },
  { type: 'forge_smith', x: 2770, y: B2_FLOOR, facing: -1, patrolRadius: 105 },
  { type: 'obsidian_guard', x: 3440, y: B2_FLOOR - 70, facing: -1, patrolRadius: 110 },
  { type: 'cinder_seraph', x: 3560, y: B2_FLOOR - 410, facing: -1, patrolRadius: 150 },
  { type: 'magma_hound', x: 3780, y: B2_FLOOR - 70, facing: -1, patrolRadius: 115 },
  { type: 'slag_golem', x: 3940, y: B2_FLOOR - 70, facing: -1, patrolRadius: 85 },
  {
    type: 'boss_pyre_matriarch',
    x: 4930,
    y: B2_FLOOR - 220,
    facing: -1,
    patrolRadius: 270,
    customName: 'Pyre Matriarch · Flame of the Cataracts',
    customHp: 21,
    isBigBoss: false,
  },
];

// STAGE 3: THE MOLTEN SEA CROSSING (W=5360, F=1240, H=1480 — 1840px FLOORLESS MOLTEN LAVA SEA!)
const B3_W = 5360;
const B3_FLOOR = 1240;
const B3_H = 1480;
const B3_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B3_H, style: 'pillar' },
  { id: 'wall-right', x: B3_W, y: 0, w: 40, h: B3_H, style: 'pillar' },

  // Western Obsidian Dock (hosts Hidden Obsidian Tube br3: 280..940)
  { id: 'b3-g1', x: 0, y: B3_FLOOR, w: 1120, h: 240, style: 'obsidian' },
  { id: 'b3-vent1', x: 240, y: B3_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-c1', x: 370, y: B3_FLOOR - 150, w: 185, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-conv1', x: 625, y: B3_FLOOR - 255, w: 225, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b3-top1', x: 465, y: B3_FLOOR - 420, w: 235, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },

  // === FLOORLESS MOLTEN LAVA SEA (x: 1120..2960 — NO GROUND FLOOR, PURE LAVA ABYSS!) ===
  { id: 'b3-sea-c1', x: 1205, y: B3_FLOOR - 85, w: 235, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-sea-p1', x: 1525, y: B3_FLOOR - 145, w: 120, h: 385, style: 'pillar' },
  { id: 'b3-sea-v1', x: 1538, y: B3_FLOOR - 161, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-sea-conv1', x: 1710, y: B3_FLOOR - 275, w: 255, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b3-sea-hi1', x: 1620, y: B3_FLOOR - 465, w: 235, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-sea-p2', x: 2045, y: B3_FLOOR - 185, w: 130, h: 425, style: 'pillar' },
  { id: 'b3-sea-v2', x: 2063, y: B3_FLOOR - 201, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-sea-c2', x: 2250, y: B3_FLOOR - 110, w: 250, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-sea-conv2', x: 2335, y: B3_FLOOR - 350, w: 245, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: -1 },
  { id: 'b3-sea-p3', x: 2585, y: B3_FLOOR - 135, w: 125, h: 375, style: 'pillar' },
  { id: 'b3-sea-c3', x: 2745, y: B3_FLOOR - 235, w: 205, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },

  // Eastern Smelter Pier
  { id: 'b3-g2', x: 2960, y: B3_FLOOR, w: 1150, h: 240, style: 'obsidian' },
  { id: 'b3-vent2', x: 3030, y: B3_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-mg1', x: 3260, y: B3_FLOOR - 6, w: 255, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b3-c4', x: 3200, y: B3_FLOOR - 185, w: 215, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-conv3', x: 3505, y: B3_FLOOR - 300, w: 235, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b3-c5', x: 3810, y: B3_FLOOR - 185, w: 205, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },

  // Mini-Boss Slag Sea Causeway
  { id: 'b3-boss', x: 4240, y: B3_FLOOR, w: 1120, h: 240, style: 'boss_floor' },
  { id: 'b3-bvent', x: 4330, y: B3_FLOOR - 16, w: 92, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b3-bp1', x: 4475, y: B3_FLOOR - 150, w: 165, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-bp2', x: 4945, y: B3_FLOOR - 150, w: 165, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b3-br', x: 4680, y: B3_FLOOR - 325, w: 240, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
];

const B3_SPAWNS: EnemySpawn[] = [
  { type: 'forge_smith', x: 540, y: B3_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'magma_hound', x: 840, y: B3_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'cinder_seraph', x: 1320, y: B3_FLOOR - 295, facing: -1, patrolRadius: 160 },
  { type: 'magma_hound', x: 1320, y: B3_FLOOR - 85, facing: -1, patrolRadius: 80 },
  { type: 'ember_imp', x: 1750, y: B3_FLOOR - 420, facing: -1, patrolRadius: 155 },
  { type: 'forge_smith', x: 1840, y: B3_FLOOR - 275, facing: -1, patrolRadius: 85 },
  { type: 'cinder_seraph', x: 2180, y: B3_FLOOR - 390, facing: -1, patrolRadius: 160 },
  { type: 'magma_hound', x: 2375, y: B3_FLOOR - 110, facing: -1, patrolRadius: 85 },
  { type: 'cinder_seraph', x: 2740, y: B3_FLOOR - 370, facing: -1, patrolRadius: 150 },
  { type: 'slag_golem', x: 3320, y: B3_FLOOR, facing: -1, patrolRadius: 105 },
  { type: 'forge_smith', x: 3650, y: B3_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'ember_imp', x: 3740, y: B3_FLOOR - 335, facing: -1, patrolRadius: 150 },
  { type: 'magma_hound', x: 3940, y: B3_FLOOR, facing: -1, patrolRadius: 110 },
  {
    type: 'boss_slag_titan',
    x: 4990,
    y: B3_FLOOR,
    facing: -1,
    patrolRadius: 270,
    customName: 'Slag Colossus · Leviathan of the Sea',
    customHp: 25,
    isBigBoss: false,
  },
];

// STAGE 4: MANTLE CHAMBERS & PRIMORDIAL CORE-VENTS (W=5420, F=1200, H=1440 — 3-tier volcanic pressure vaults!)
const B4_W = 5420;
const B4_FLOOR = 1200;
const B4_H = 1440;
const B4_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B4_H, style: 'pillar' },
  { id: 'wall-right', x: B4_W, y: 0, w: 40, h: B4_H, style: 'pillar' },

  // Outer Mantle Pressure Gate
  { id: 'b4-g1', x: 0, y: B4_FLOOR, w: 980, h: 240, style: 'obsidian' },
  { id: 'b4-vent1', x: 245, y: B4_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-c1', x: 375, y: B4_FLOOR - 150, w: 185, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-conv1', x: 615, y: B4_FLOOR - 275, w: 235, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b4-top1', x: 440, y: B4_FLOOR - 445, w: 245, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },

  // Mantle Vent-Shaft Vault
  { id: 'b4-g2', x: 1105, y: B4_FLOOR - 60, w: 1090, h: 300, style: 'obsidian' },
  { id: 'b4-mg1', x: 1320, y: B4_FLOOR - 66, w: 270, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b4-vent2', x: 1175, y: B4_FLOOR - 76, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-c2', x: 1320, y: B4_FLOOR - 235, w: 215, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-conv2', x: 1615, y: B4_FLOOR - 375, w: 250, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: -1 },
  { id: 'b4-top2', x: 1740, y: B4_FLOOR - 560, w: 265, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-c3', x: 1935, y: B4_FLOOR - 245, w: 210, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },

  // Primordial Core-Vein Gallery (hosts Hidden Core-Vein Duct br4: 2420..3100)
  { id: 'b4-g3', x: 2320, y: B4_FLOOR, w: 1840, h: 240, style: 'obsidian' },
  { id: 'b4-vent3', x: 2380, y: B4_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-mg2', x: 3250, y: B4_FLOOR - 6, w: 280, h: 16, oneWay: true, style: 'brimstone_magma_grate' },
  { id: 'b4-vent4', x: 3610, y: B4_FLOOR - 16, w: 94, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-c4', x: 2540, y: B4_FLOOR - 175, w: 215, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-conv3', x: 2835, y: B4_FLOOR - 315, w: 255, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b4-top3', x: 3220, y: B4_FLOOR - 475, w: 270, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-c5', x: 3310, y: B4_FLOOR - 220, w: 225, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-conv4', x: 3755, y: B4_FLOOR - 285, w: 240, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },

  // Mini-Boss Mantle Sanctum
  { id: 'b4-boss', x: 4290, y: B4_FLOOR, w: 1130, h: 240, style: 'boss_floor' },
  { id: 'b4-bvent-l', x: 4380, y: B4_FLOOR - 16, w: 92, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-bvent-r', x: 5210, y: B4_FLOOR - 16, w: 92, h: 16, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b4-bp1', x: 4530, y: B4_FLOOR - 160, w: 170, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-bp2', x: 4990, y: B4_FLOOR - 160, w: 170, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b4-br', x: 4725, y: B4_FLOOR - 340, w: 245, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
];

const B4_SPAWNS: EnemySpawn[] = [
  { type: 'forge_smith', x: 520, y: B4_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'cinder_seraph', x: 750, y: B4_FLOOR - 350, facing: -1, patrolRadius: 160 },
  { type: 'magma_hound', x: 1290, y: B4_FLOOR - 60, facing: -1, patrolRadius: 120 },
  { type: 'slag_golem', x: 1650, y: B4_FLOOR - 60, facing: -1, patrolRadius: 105 },
  { type: 'cinder_seraph', x: 1860, y: B4_FLOOR - 495, facing: -1, patrolRadius: 160 },
  { type: 'forge_smith', x: 2040, y: B4_FLOOR - 60, facing: -1, patrolRadius: 95 },
  { type: 'obsidian_guard', x: 2630, y: B4_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'magma_hound', x: 2940, y: B4_FLOOR, facing: -1, patrolRadius: 130 },
  { type: 'ember_imp', x: 3020, y: B4_FLOOR - 405, facing: -1, patrolRadius: 155 },
  { type: 'slag_golem', x: 3440, y: B4_FLOOR, facing: -1, patrolRadius: 100 },
  { type: 'cinder_seraph', x: 3380, y: B4_FLOOR - 430, facing: -1, patrolRadius: 160 },
  { type: 'forge_smith', x: 3820, y: B4_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'magma_hound', x: 4010, y: B4_FLOOR, facing: -1, patrolRadius: 115 },
  {
    type: 'boss_infernal_knight',
    x: 5040,
    y: B4_FLOOR,
    facing: -1,
    patrolRadius: 270,
    customName: 'Ashen Dread-Knight · Mantle Vanguard',
    customHp: 28,
    isBigBoss: false,
  },
];

// STAGE 5: THE MOLTEN CORE — HEART OF THE VOLCANO (W=2480, F=1080, H=1320 — GIGANTIC FIRE GOLEM ARENA!)
const B5_W = 2480;
const B5_FLOOR = 1080;
const B5_H = 1320;
const B5_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: B5_H, style: 'pillar' },
  { id: 'wall-right', x: B5_W, y: 0, w: 40, h: B5_H, style: 'pillar' },

  // Basalt Core Platform suspended over the churning Molten Lava Sea!
  { id: 'b5-floor', x: 0, y: B5_FLOOR, w: B5_W, h: 240, style: 'boss_floor' },
  { id: 'b5-pillar-l', x: 360, y: B5_FLOOR - 190, w: 58, h: 190, style: 'pillar' },
  { id: 'b5-vent-l', x: 475, y: B5_FLOOR - 18, w: 96, h: 18, oneWay: true, style: 'brimstone_thermal_vent' },
  { id: 'b5-vent-r', x: 1905, y: B5_FLOOR - 18, w: 96, h: 18, oneWay: true, style: 'brimstone_thermal_vent' },

  // 3-tier volcanic chain catwalks & central molten gantry to dodge the Colossal Fire Golem!
  { id: 'b5-p1', x: 645, y: B5_FLOOR - 155, w: 225, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b5-p2', x: 1095, y: B5_FLOOR - 245, w: 290, h: 18, oneWay: true, style: 'brimstone_slag_conveyor', conveyorDir: 1 },
  { id: 'b5-p3', x: 1610, y: B5_FLOOR - 155, w: 225, h: 18, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b5-hi-l', x: 750, y: B5_FLOOR - 395, w: 215, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b5-hi-c', x: 1090, y: B5_FLOOR - 455, w: 300, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
  { id: 'b5-hi-r', x: 1515, y: B5_FLOOR - 395, w: 215, h: 20, oneWay: true, style: 'brimstone_chain_walkway' },
];

const B5_SPAWNS: EnemySpawn[] = [
  {
    type: 'boss_forge_lord',
    x: 1720,
    y: B5_FLOOR,
    facing: -1,
    patrolRadius: 620,
    customName: 'Ignis · Colossal Magma-Core Golem',
    customHp: 42,
    isBigBoss: true,
    customScaleW: 116,
    customScaleH: 168,
  },
];

const RAW_BRIMSTONE_RAID_ROOMS: StageDef[] = [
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
    bossZoneStartX: 4030,
    exitDoorX: 5065,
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
    torches: [
      { x: 160, y: B1_FLOOR - 110, phase: 0.3 },
      { x: 640, y: B1_FLOOR - 110, phase: 1.4 },
      { x: 1380, y: B1_FLOOR - 165, phase: 2.8 },
      { x: 1860, y: B1_FLOOR - 165, phase: 1.1 },
      { x: 2660, y: B1_FLOOR - 110, phase: 3.1 },
      { x: 3560, y: B1_FLOOR - 110, phase: 2.0 },
      { x: 4260, y: B1_FLOOR - 125, phase: 0.6 },
      { x: 4650, y: B1_FLOOR - 125, phase: 2.2 },
      { x: 4990, y: B1_FLOOR - 125, phase: 3.5 },
    ],
    interactables: [
      { id: 'b1-brazier', kind: 'brazier', x: 175, y: B1_FLOOR, label: 'Crater Brazier (+2 MP)', used: false },
      { id: 'b1-chest1', kind: 'chest', x: 580, y: B1_FLOOR - 385, label: 'Basalt Rim Chest (+Potion & Shards)', used: false },
      { id: 'b1-altar', kind: 'upgrade_altar', x: 1630, y: B1_FLOOR - 55, label: 'Fissure Anvil (Choose 1 of 3)', used: false },
      { id: 'b1-font', kind: 'fountain', x: 4120, y: B1_FLOOR, label: 'Cinder Font (+2 HP / +2 MP)', used: false },
      { id: 'b1-door', kind: 'exit_door', x: 5065, y: B1_FLOOR, label: 'Descend to Stage 2 · Magma Cataracts', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'b1-hide-1', x: 360, y: B1_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'b1-hide-2', x: 1200, y: B1_FLOOR - 55, w: 66, h: 96, kind: 'curtain' },
      { id: 'b1-hide-3', x: 2450, y: B1_FLOOR, w: 66, h: 96, kind: 'alcove' },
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
    bossZoneStartX: 4180,
    exitDoorX: 5225,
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
    torches: [
      { x: 165, y: B2_FLOOR - 110, phase: 0.4 },
      { x: 600, y: B2_FLOOR - 220, phase: 1.8 },
      { x: 1030, y: B2_FLOOR - 270, phase: 2.6 },
      { x: 1720, y: B2_FLOOR - 110, phase: 1.0 },
      { x: 2660, y: B2_FLOOR - 110, phase: 3.1 },
      { x: 3560, y: B2_FLOOR - 180, phase: 1.5 },
      { x: 4410, y: B2_FLOOR - 125, phase: 0.7 },
      { x: 4780, y: B2_FLOOR - 125, phase: 2.2 },
      { x: 5140, y: B2_FLOOR - 125, phase: 3.6 },
    ],
    interactables: [
      { id: 'b2-brazier', kind: 'brazier', x: 180, y: B2_FLOOR, label: 'Cataract Brazier (+2 MP)', used: false },
      { id: 'b2-chest1', kind: 'chest', x: 1065, y: B2_FLOOR - 615, label: 'High Cataract Chest (+Potion & Shards)', used: false },
      { id: 'b2-altar', kind: 'upgrade_altar', x: 1880, y: B2_FLOOR, label: 'Pyre Relic (Choose 1 of 3)', used: false },
      { id: 'b2-shrine', kind: 'shrine', x: 1880, y: B2_FLOOR - 565, label: 'Magma Shrine (Ignite Weapon)', used: false },
      { id: 'b2-font', kind: 'fountain', x: 4270, y: B2_FLOOR, label: 'Molten Font (+2 HP / +2 MP)', used: false },
      { id: 'b2-door', kind: 'exit_door', x: 5225, y: B2_FLOOR, label: 'Descend to Stage 3 · Molten Sea', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'b2-hide-1', x: 355, y: B2_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'b2-hide-2', x: 1470, y: B2_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'b2-hide-3', x: 3180, y: B2_FLOOR - 70, w: 66, h: 96, kind: 'curtain' },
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
    bossZoneStartX: 4200,
    exitDoorX: 5245,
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
    torches: [
      { x: 155, y: B3_FLOOR - 110, phase: 0.2 },
      { x: 760, y: B3_FLOOR - 110, phase: 1.5 },
      { x: 1585, y: B3_FLOOR - 245, phase: 2.9 },
      { x: 2110, y: B3_FLOOR - 285, phase: 1.1 },
      { x: 2645, y: B3_FLOOR - 235, phase: 2.3 },
      { x: 3340, y: B3_FLOOR - 110, phase: 3.3 },
      { x: 4430, y: B3_FLOOR - 125, phase: 0.7 },
      { x: 4800, y: B3_FLOOR - 125, phase: 2.1 },
      { x: 5160, y: B3_FLOOR - 125, phase: 3.6 },
    ],
    interactables: [
      { id: 'b3-brazier', kind: 'brazier', x: 185, y: B3_FLOOR, label: 'Pier Brazier (+2 MP)', used: false },
      { id: 'b3-chest1', kind: 'chest', x: 1735, y: B3_FLOOR - 465, label: 'Molten Sea Sky-Chest (+Potion & Shards)', used: false },
      { id: 'b3-altar', kind: 'upgrade_altar', x: 3175, y: B3_FLOOR, label: 'Leviathan Anvil (Choose 1 of 3)', used: false },
      { id: 'b3-font', kind: 'fountain', x: 4290, y: B3_FLOOR, label: 'Quench Font (+2 HP / +2 MP)', used: false },
      { id: 'b3-door', kind: 'exit_door', x: 5245, y: B3_FLOOR, label: 'Descend to Stage 4 · Mantle Chambers', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'b3-hide-1', x: 365, y: B3_FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'b3-hide-2', x: 3090, y: B3_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'b3-hide-3', x: 3880, y: B3_FLOOR, w: 66, h: 96, kind: 'alcove' },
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
    bossZoneStartX: 4250,
    exitDoorX: 5305,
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
    torches: [
      { x: 165, y: B4_FLOOR - 110, phase: 0.3 },
      { x: 640, y: B4_FLOOR - 110, phase: 1.8 },
      { x: 1450, y: B4_FLOOR - 170, phase: 2.5 },
      { x: 2020, y: B4_FLOOR - 170, phase: 0.9 },
      { x: 2740, y: B4_FLOOR - 110, phase: 3.1 },
      { x: 3680, y: B4_FLOOR - 110, phase: 1.4 },
      { x: 4470, y: B4_FLOOR - 125, phase: 0.6 },
      { x: 4850, y: B4_FLOOR - 125, phase: 2.2 },
      { x: 5220, y: B4_FLOOR - 125, phase: 3.7 },
    ],
    interactables: [
      { id: 'b4-brazier', kind: 'brazier', x: 185, y: B4_FLOOR, label: 'Mantle Brazier (+2 MP)', used: false },
      { id: 'b4-chest1', kind: 'chest', x: 1870, y: B4_FLOOR - 560, label: 'Mantle Vault Chest (+Potion & Shards)', used: false },
      { id: 'b4-altar', kind: 'upgrade_altar', x: 2595, y: B4_FLOOR, label: 'Core-Vein Relic (Choose 1 of 3)', used: false },
      { id: 'b4-font', kind: 'fountain', x: 4340, y: B4_FLOOR, label: 'Forge Font (+2 HP / +2 MP)', used: false },
      { id: 'b4-door', kind: 'exit_door', x: 5305, y: B4_FLOOR, label: 'Enter the Molten Core (Colossal Fire Golem)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'b4-hide-1', x: 350, y: B4_FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'b4-hide-2', x: 1230, y: B4_FLOOR - 60, w: 66, h: 96, kind: 'alcove' },
      { id: 'b4-hide-3', x: 2490, y: B4_FLOOR, w: 66, h: 96, kind: 'curtain' },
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
    exitDoorX: 2360,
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
      { x: 1080, y: B5_FLOOR - 120, phase: 2.8 },
      { x: 1480, y: B5_FLOOR - 120, phase: 1.1 },
      { x: 1920, y: B5_FLOOR - 120, phase: 3.4 },
      { x: 2290, y: B5_FLOOR - 120, phase: 2.1 },
    ],
    interactables: [
      { id: 'b5-brazier', kind: 'brazier', x: 175, y: B5_FLOOR, label: 'Core Ignition Brazier (+2 MP)', used: false },
      { id: 'b5-font', kind: 'fountain', x: 285, y: B5_FLOOR, label: 'Volcanic Quench Font (+2 HP / +2 MP)', used: false },
      { id: 'b5-door', kind: 'exit_door', x: 2360, y: B5_FLOOR, label: 'Return Victorious to Base Camp', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) => buildEnemies(B5_SPAWNS, 0, m, f),
  },
];

export const BRIMSTONE_RAID_ROOMS: StageDef[] = [
  withUndergroundPassage(RAW_BRIMSTONE_RAID_ROOMS[0], {
    idPrefix: 'br1',
    startX: 2380,
    endX: 3080,
    grateInX: 2430,
    grateOutX: 2925,
    chestLabel: 'Hidden Lava-Tube Cache (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_BRIMSTONE_RAID_ROOMS[1], {
    idPrefix: 'br2',
    startX: 1460,
    endX: 2120,
    grateInX: 1505,
    grateOutX: 1975,
    chestLabel: 'Sub-Crucible Magma Pipe (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_BRIMSTONE_RAID_ROOMS[2], {
    idPrefix: 'br3',
    startX: 280,
    endX: 940,
    grateInX: 325,
    grateOutX: 795,
    chestLabel: 'Obsidian Pier Under-Tube (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_BRIMSTONE_RAID_ROOMS[3], {
    idPrefix: 'br4',
    startX: 2420,
    endX: 3100,
    grateInX: 2465,
    grateOutX: 2945,
    chestLabel: 'Primordial Core-Vein Vault (+Potion & Shards)',
  }),
  RAW_BRIMSTONE_RAID_ROOMS[4],
];

// ============================================================================
// END RAID: ECLIPSE CITADEL — 5 UNIQUE 3-TIER VERTICAL CELESTIAL CITADELS
// Every chamber is structured across THREE interconnected vertical layers:
//   * UPPER SKY-CANOPY LAYER  (eclipse_canopy_vault, eclipse_void_bridge, high shrines)
//   * MAIN ARENA LAYER        (boss_floor, eclipse_prism_arch, solar conduits, drop-grates)
//   * LOWER ABYSSAL LAYER     (2-tier eclipse_abyss_floor crypts, flank conduits,
//                              customSecretWalls relic vaults & sub-floor Rift-Pad shafts!)
// ============================================================================
const E_FLOOR = 980;
const E_H = 1760;
const E5_FLOOR = 980;
const E5_H = 1800;

export const ECLIPSE_GAUNTLET_ROOMS: StageDef[] = [
  // --------------------------------------------------------------------------
  // ROOM 1: HALL OF SHATTERED CROWNS (2760 x 1760)
  // Upper: Twin Hanging Crown Chapels + Shimmering Void-Bridge
  // Mid:   Ceremonial Colosseum Deck + Converging Solar Conduits + 3 Drop-Grates
  // Lower: 2-Tier Shattered Crown Catacomb (y=1175 -> y=1350) + Secret Vault + Rift Shafts
  // --------------------------------------------------------------------------
  {
    index: 0,
    roomNumber: 1,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBossGauntletRoom: true,
    name: 'Gauntlet 1/4 · Hall of Shattered Crowns (2 Bosses)',
    bossName: 'Seraphine & Valkor · Keepers of Shattered Crowns',
    worldWidth: 2760,
    worldHeight: E_H,
    floorY: E_FLOOR,
    bossZoneStartX: 170,
    exitDoorX: 2640,
    theme: {
      skyTop: '#0d030c',
      skyBottom: '#3c0b20',
      moonColor: '#fda4af',
      parallaxColor: '#210715',
      archColor: 'rgba(78, 16, 44, 0.78)',
      windowColor: 'rgba(244, 63, 94, 0.42)',
      stoneFill: '#240b18',
      stoneTop: '#9f1239',
      bossFloorTop: '#e11d48',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: E_H, style: 'pillar' },
      { id: 'wall-right', x: 2760, y: 0, w: 40, h: E_H, style: 'pillar' },

      // === MAIN DECK (y = 980) with 3 Drop-Through Grate Shafts into Lower Catacomb ===
      { id: 'e1-floor-L', x: 0, y: E_FLOOR, w: 540, h: 780, style: 'boss_floor' },
      { id: 'e1-deck-1', x: 540, y: E_FLOOR, w: 140, h: 28, style: 'boss_floor' },
      { id: 'e1-grate-1', x: 680, y: E_FLOOR, w: 112, h: 20, oneWay: true, style: 'grate' },
      { id: 'e1-deck-2', x: 792, y: E_FLOOR, w: 532, h: 28, style: 'boss_floor' },
      { id: 'e1-grate-2', x: 1324, y: E_FLOOR, w: 112, h: 20, oneWay: true, style: 'grate' },
      { id: 'e1-deck-3', x: 1436, y: E_FLOOR, w: 532, h: 28, style: 'boss_floor' },
      { id: 'e1-grate-3', x: 1968, y: E_FLOOR, w: 112, h: 20, oneWay: true, style: 'grate' },
      { id: 'e1-deck-4', x: 2080, y: E_FLOOR, w: 140, h: 28, style: 'boss_floor' },
      { id: 'e1-floor-R', x: 2220, y: E_FLOOR, w: 540, h: 780, style: 'boss_floor' },

      // === LOWER ABYSSAL LAYER: 2-Tier Shattered Crown Catacomb (y = 1175 & y = 1350) ===
      { id: 'e1-sub-floor', x: 540, y: E_FLOOR + 370, w: 1680, h: 410, style: 'eclipse_abyss_floor' },
      // Upper catacomb flanking balconies directly below left & right grates
      { id: 'e1-sub-L', x: 560, y: E_FLOOR + 195, w: 340, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e1-sub-R', x: 1860, y: E_FLOOR + 195, w: 340, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      // High-speed underground Solar-Conduit flank highway along the deep abyss floor!
      { id: 'e1-sub-cond', x: 960, y: E_FLOOR + 350, w: 460, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: 1 },
      // Twin sub-floor Astral Rift-Spring vertical shafts aligned right beneath grates 1 & 3!
      { id: 'e1-sub-rift-1', x: 685, y: E_FLOOR + 177, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e1-sub-rift-2', x: 1329, y: E_FLOOR + 352, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e1-sub-rift-3', x: 1973, y: E_FLOOR + 177, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      // Secret vault roof & divider wall on deep east crypt (secret wall breaks into treasure pocket!)
      { id: 'e1-sub-vault-roof', x: 1715, y: E_FLOOR + 255, w: 485, h: 22, style: 'underground' },

      // === MID ARENA TIER (y = 690 .. 840) ===
      { id: 'e1-pil-l', x: 145, y: E_FLOOR - 185, w: 58, h: 185, style: 'pillar' },
      { id: 'e1-rift-l', x: 350, y: E_FLOOR - 18, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e1-rift-r', x: 2305, y: E_FLOOR - 18, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e1-arch-l', x: 485, y: E_FLOOR - 150, w: 260, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e1-cond-l', x: 805, y: E_FLOOR - 225, w: 270, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: 1 },
      { id: 'e1-center', x: 1165, y: E_FLOOR - 295, w: 430, h: 24, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e1-cond-r', x: 1685, y: E_FLOOR - 225, w: 270, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: -1 },
      { id: 'e1-arch-r', x: 2015, y: E_FLOOR - 150, w: 260, h: 22, oneWay: true, style: 'eclipse_prism_arch' },

      // === UPPER SKY-CANOPY LAYER: Twin Hanging Crown Chapels (y = 435 .. 530) ===
      { id: 'e1-sky-l', x: 455, y: E_FLOOR - 470, w: 360, h: 26, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e1-vbr-1', x: 845, y: E_FLOOR - 515, w: 270, h: 18, oneWay: true, style: 'eclipse_void_bridge', crumbling: true },
      { id: 'e1-sky-c', x: 1150, y: E_FLOOR - 545, w: 460, h: 28, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e1-vbr-2', x: 1645, y: E_FLOOR - 515, w: 270, h: 18, oneWay: true, style: 'eclipse_void_bridge', crumbling: true },
      { id: 'e1-sky-r', x: 1945, y: E_FLOOR - 470, w: 360, h: 26, oneWay: true, style: 'eclipse_canopy_vault' },
    ],
    customSecretWalls: [
      { id: 'e1-sw-crypt', x: 1715, y: E_FLOOR + 277, w: 34, h: 93, hp: 3, rewardRelic: true, blocking: true },
    ],
    torches: [
      { x: 172, y: E_FLOOR - 225, phase: 0.4 },
      { x: 615, y: E_FLOOR - 210, phase: 1.3 },
      { x: 1380, y: E_FLOOR - 355, phase: 2.5 },
      { x: 2145, y: E_FLOOR - 210, phase: 0.9 },
      { x: 1380, y: E_FLOOR - 605, phase: 1.9 },
      { x: 960, y: E_FLOOR + 295, phase: 2.8 },
      { x: 1580, y: E_FLOOR + 295, phase: 0.7 },
    ],
    interactables: [
      { id: 'e1-font', kind: 'fountain', x: 260, y: E_FLOOR, label: 'Eclipse Font (+2 HP / +2 MP)', used: false },
      { id: 'e1-sky-chest', kind: 'chest', x: 1380, y: E_FLOOR - 545, label: 'Shattered Crown Sky-Reliquary (+Potion & Shards)', used: false },
      { id: 'e1-sub-chest', kind: 'chest', x: 2050, y: E_FLOOR + 370, label: 'Sealed Catacomb Crown Vault (+Potion & Shards)', used: false },
      { id: 'e1-door', kind: 'exit_door', x: 2640, y: E_FLOOR, label: 'Ascend to Gauntlet 2 · Astral Bell-Spire', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_eclipse_blade',
            x: 1560,
            y: E_FLOOR,
            facing: -1,
            patrolRadius: 620,
            customHp: 26,
          },
          {
            type: 'boss_eclipse_warden',
            x: 2040,
            y: E_FLOOR,
            facing: -1,
            patrolRadius: 620,
            customHp: 28,
          },
          // Upper Sky-Canopy Crown Chapels Guardians
          { type: 'eclipse_prism_knight', x: 1320, y: E_FLOOR - 545, facing: -1, patrolRadius: 140 },
          { type: 'eclipse_chrono_weaver', x: 640, y: E_FLOOR - 555, facing: 1, patrolRadius: 130 },
          // Lower Abyssal Shattered-Crown Catacomb Guardians
          { type: 'eclipse_rift_stalker', x: 1180, y: E_FLOOR + 370, facing: -1, patrolRadius: 210 },
          { type: 'eclipse_prism_knight', x: 1580, y: E_FLOOR + 370, facing: -1, patrolRadius: 150 },
        ],
        0,
        m,
        f
      ),
  },

  // --------------------------------------------------------------------------
  // ROOM 2: ASTRAL BELL-SPIRE (2800 x 1760)
  // Upper: Staggered Vertical Belfry Sky-Towers rising all the way to y = 325!
  // Mid:   Suspended Belfry Nave + Mid-Air Rift Boosters + 3 Pendulum Grates
  // Lower: Stepped Clockwork Pendulum Well + West Secret Crypt + Super-Launch Shaft
  // --------------------------------------------------------------------------
  {
    index: 1,
    roomNumber: 2,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBossGauntletRoom: true,
    name: 'Gauntlet 2/4 · Astral Bell-Spire (2 Bosses)',
    bossName: 'Chronos-Bell & Aurelia · Sovereign Bell-Seraphs',
    worldWidth: 2800,
    worldHeight: E_H,
    floorY: E_FLOOR,
    bossZoneStartX: 170,
    exitDoorX: 2680,
    theme: {
      skyTop: '#080316',
      skyBottom: '#311152',
      moonColor: '#d8b4fe',
      parallaxColor: '#1b0b36',
      archColor: 'rgba(72, 24, 108, 0.78)',
      windowColor: 'rgba(192, 132, 252, 0.45)',
      stoneFill: '#1d0d33',
      stoneTop: '#7e22ce',
      bossFloorTop: '#a855f7',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: E_H, style: 'pillar' },
      { id: 'wall-right', x: 2800, y: 0, w: 40, h: E_H, style: 'pillar' },

      // === MAIN DECK (y = 980) with 3 Pendulum Pit Drop-Grates ===
      { id: 'e2-floor-L', x: 0, y: E_FLOOR, w: 460, h: 780, style: 'boss_floor' },
      { id: 'e2-deck-1', x: 460, y: E_FLOOR, w: 120, h: 28, style: 'boss_floor' },
      { id: 'e2-grate-1', x: 580, y: E_FLOOR, w: 112, h: 20, oneWay: true, style: 'grate' },
      { id: 'e2-deck-2', x: 692, y: E_FLOOR, w: 648, h: 28, style: 'boss_floor' },
      { id: 'e2-grate-2', x: 1340, y: E_FLOOR, w: 120, h: 20, oneWay: true, style: 'grate' },
      { id: 'e2-deck-3', x: 1460, y: E_FLOOR, w: 648, h: 28, style: 'boss_floor' },
      { id: 'e2-grate-3', x: 2108, y: E_FLOOR, w: 112, h: 20, oneWay: true, style: 'grate' },
      { id: 'e2-deck-4', x: 2220, y: E_FLOOR, w: 120, h: 28, style: 'boss_floor' },
      { id: 'e2-floor-R', x: 2340, y: E_FLOOR, w: 460, h: 780, style: 'boss_floor' },

      // === LOWER ABYSSAL LAYER: Stepped Clockwork Pendulum Well (y = 1170 -> y = 1365) ===
      { id: 'e2-sub-floor', x: 460, y: E_FLOOR + 385, w: 1880, h: 395, style: 'eclipse_abyss_floor' },
      { id: 'e2-sub-step-L', x: 480, y: E_FLOOR + 190, w: 320, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e2-sub-step-M', x: 1020, y: E_FLOOR + 275, w: 760, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e2-sub-step-R', x: 2000, y: E_FLOOR + 190, w: 320, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      // Sub-floor Rift-Spring vertical elevator shafts right below all 3 grates!
      { id: 'e2-sub-rift-1', x: 585, y: E_FLOOR + 172, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e2-sub-rift-c', x: 1349, y: E_FLOOR + 257, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e2-sub-rift-3', x: 2113, y: E_FLOOR + 172, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      // West Crypt Secret Vault ceiling (behind breakable wall on deep left)
      { id: 'e2-sub-vault-roof', x: 460, y: E_FLOOR + 275, w: 320, h: 22, style: 'underground' },

      // === MID ARENA TIER: Multi-Stage Rift Boosters for Aerial Boss Duels ===
      { id: 'e2-rift-1', x: 325, y: E_FLOOR - 18, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e2-rift-3', x: 2375, y: E_FLOOR - 18, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e2-p1', x: 520, y: E_FLOOR - 185, w: 280, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e2-p2', x: 1100, y: E_FLOOR - 225, w: 600, h: 24, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e2-mid-rift', x: 1349, y: E_FLOOR - 243, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e2-p3', x: 2000, y: E_FLOOR - 185, w: 280, h: 22, oneWay: true, style: 'eclipse_prism_arch' },

      // === UPPER SKY-CANOPY LAYER: Soaring 2-Level Belfry Sky-Towers (y = 610 -> y = 370!) ===
      { id: 'e2-cond-1', x: 410, y: E_FLOOR - 370, w: 320, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: 1 },
      { id: 'e2-sky-mid-l', x: 790, y: E_FLOOR - 460, w: 290, h: 24, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e2-vbr-top', x: 1110, y: E_FLOOR - 565, w: 165, h: 18, oneWay: true, style: 'eclipse_void_bridge', crumbling: true },
      { id: 'e2-bell-crown', x: 1295, y: E_FLOOR - 605, w: 210, h: 28, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e2-vbr-top2', x: 1525, y: E_FLOOR - 565, w: 165, h: 18, oneWay: true, style: 'eclipse_void_bridge', crumbling: true },
      { id: 'e2-sky-mid-r', x: 1720, y: E_FLOOR - 460, w: 290, h: 24, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e2-cond-2', x: 2070, y: E_FLOOR - 370, w: 320, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: -1 },
    ],
    customSecretWalls: [
      { id: 'e2-sw-bellcrypt', x: 748, y: E_FLOOR + 297, w: 34, h: 88, hp: 3, rewardRelic: true, blocking: true },
    ],
    torches: [
      { x: 210, y: E_FLOOR - 155, phase: 0.3 },
      { x: 660, y: E_FLOOR - 245, phase: 1.4 },
      { x: 1400, y: E_FLOOR - 285, phase: 2.2 },
      { x: 2140, y: E_FLOOR - 245, phase: 3.1 },
      { x: 1400, y: E_FLOOR - 665, phase: 0.8 },
      { x: 1120, y: E_FLOOR + 225, phase: 1.7 },
      { x: 1680, y: E_FLOOR + 225, phase: 2.9 },
    ],
    interactables: [
      { id: 'e2-font', kind: 'fountain', x: 225, y: E_FLOOR, label: 'Astral Font (+2 HP / +2 MP)', used: false },
      { id: 'e2-sub-font', kind: 'fountain', x: 1640, y: E_FLOOR + 385, label: 'Pendulum Well Font (+2 HP / +2 MP)', used: false },
      { id: 'e2-bell-chest', kind: 'chest', x: 1400, y: E_FLOOR - 605, label: 'High Belfry Crown Coffer (+Potion & Shards)', used: false },
      { id: 'e2-sub-chest', kind: 'chest', x: 560, y: E_FLOOR + 385, label: 'Hidden Astrolabe Crypt Vault (+Potion & Shards)', used: false },
      { id: 'e2-door', kind: 'exit_door', x: 2680, y: E_FLOOR, label: 'Enter Gauntlet 3 · Crucible of Fallen Titans', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_eclipse_bellkeeper',
            x: 1520,
            y: E_FLOOR - 250,
            facing: -1,
            patrolRadius: 620,
            customHp: 27,
          },
          {
            type: 'boss_eclipse_seraph',
            x: 2060,
            y: E_FLOOR - 230,
            facing: -1,
            patrolRadius: 620,
            customHp: 26,
          },
          // Upper Belfry Sky-Tower Guardians
          { type: 'eclipse_sun_sentinel', x: 1400, y: E_FLOOR - 665, facing: -1, patrolRadius: 150 },
          { type: 'eclipse_chrono_weaver', x: 920, y: E_FLOOR - 525, facing: 1, patrolRadius: 140 },
          // Lower Pendulum Well Guardians
          { type: 'eclipse_rift_stalker', x: 1260, y: E_FLOOR + 385, facing: -1, patrolRadius: 210 },
          { type: 'eclipse_chrono_weaver', x: 1840, y: E_FLOOR + 290, facing: -1, patrolRadius: 150 },
        ],
        0,
        m,
        f
      ),
  },

  // --------------------------------------------------------------------------
  // ROOM 3: CRUCIBLE OF FALLEN TITANS (2840 x 1760)
  // Upper: Heavy Molten Forge Gantries + High Crucible Void-Bridge Overpass
  // Mid:   Twin Cover Monolith Pillars + Central Crucible Dais + Outward Dodge Rails
  // Lower: Deep Slag-Gear Under-Foundry Expressway (chained conduits under the Titans!)
  // --------------------------------------------------------------------------
  {
    index: 2,
    roomNumber: 3,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBossGauntletRoom: true,
    name: 'Gauntlet 3/4 · Crucible of Fallen Titans (2 Bosses)',
    bossName: 'Helios-Krag & Ignis-Vael · Lords of the Crucible',
    worldWidth: 2840,
    worldHeight: E_H,
    floorY: E_FLOOR,
    bossZoneStartX: 170,
    exitDoorX: 2720,
    theme: {
      skyTop: '#120604',
      skyBottom: '#4f1b0a',
      moonColor: '#fde047',
      parallaxColor: '#290d07',
      archColor: 'rgba(92, 34, 12, 0.8)',
      windowColor: 'rgba(245, 158, 11, 0.48)',
      stoneFill: '#24100b',
      stoneTop: '#b45309',
      bossFloorTop: '#d97706',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: E_H, style: 'pillar' },
      { id: 'wall-right', x: 2840, y: 0, w: 40, h: E_H, style: 'pillar' },

      // === MAIN DECK (y = 980) with 2 Broad Forge-Sump Drop Grates ===
      { id: 'e3-floor-L', x: 0, y: E_FLOOR, w: 460, h: 780, style: 'boss_floor' },
      { id: 'e3-deck-1', x: 460, y: E_FLOOR, w: 120, h: 28, style: 'boss_floor' },
      { id: 'e3-grate-1', x: 580, y: E_FLOOR, w: 124, h: 20, oneWay: true, style: 'grate' },
      { id: 'e3-deck-2', x: 704, y: E_FLOOR, w: 1432, h: 28, style: 'boss_floor' },
      { id: 'e3-grate-2', x: 2136, y: E_FLOOR, w: 124, h: 20, oneWay: true, style: 'grate' },
      { id: 'e3-deck-3', x: 2260, y: E_FLOOR, w: 120, h: 28, style: 'boss_floor' },
      { id: 'e3-floor-R', x: 2380, y: E_FLOOR, w: 460, h: 780, style: 'boss_floor' },

      // === LOWER ABYSSAL LAYER: Deep Slag-Gear Under-Foundry Expressway (y = 1235 & y = 1385) ===
      { id: 'e3-sub-floor', x: 460, y: E_FLOOR + 385, w: 1920, h: 395, style: 'eclipse_abyss_floor' },
      // Elevated Foundry Bypass Bridge with paired outward Solar Conduits (high-speed flank!)
      { id: 'e3-sub-cond-1', x: 740, y: E_FLOOR + 230, w: 480, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: 1 },
      { id: 'e3-sub-mid', x: 1255, y: E_FLOOR + 225, w: 330, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e3-sub-cond-2', x: 1620, y: E_FLOOR + 230, w: 480, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: -1 },
      // Sub-floor Rift-Spring launchers under left & right grates to rocket behind the Titans!
      { id: 'e3-sub-rift-l', x: 591, y: E_FLOOR + 367, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e3-sub-rift-r', x: 2147, y: E_FLOOR + 367, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      // East Sump Secret Forge Vault roof
      { id: 'e3-sub-vault-roof', x: 1820, y: E_FLOOR + 280, w: 280, h: 22, style: 'underground' },

      // === MID ARENA TIER: Cover Monoliths, Central Dais & Outward Dodge Conduits ===
      { id: 'e3-pil-l', x: 740, y: E_FLOOR - 145, w: 68, h: 145, style: 'pillar' },
      { id: 'e3-pil-r', x: 2032, y: E_FLOOR - 145, w: 68, h: 145, style: 'pillar' },
      { id: 'e3-rift-l', x: 350, y: E_FLOOR - 18, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e3-rift-r', x: 2390, y: E_FLOOR - 18, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e3-cond-l', x: 855, y: E_FLOOR - 170, w: 310, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: -1 },
      { id: 'e3-dais', x: 1210, y: E_FLOOR - 250, w: 420, h: 24, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e3-cond-r', x: 1675, y: E_FLOOR - 170, w: 310, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: 1 },

      // === UPPER SKY-CANOPY LAYER: Overhead Molten Forge Gantries (y = 435 .. 555) ===
      { id: 'e3-sky-l', x: 465, y: E_FLOOR - 425, w: 380, h: 26, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e3-vbr-1', x: 875, y: E_FLOOR - 495, w: 280, h: 18, oneWay: true, style: 'eclipse_void_bridge', crumbling: true },
      { id: 'e3-sky-c', x: 1185, y: E_FLOOR - 535, w: 470, h: 28, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e3-vbr-2', x: 1685, y: E_FLOOR - 495, w: 280, h: 18, oneWay: true, style: 'eclipse_void_bridge', crumbling: true },
      { id: 'e3-sky-r', x: 1995, y: E_FLOOR - 425, w: 380, h: 26, oneWay: true, style: 'eclipse_canopy_vault' },
    ],
    customSecretWalls: [
      { id: 'e3-sw-foundry', x: 1820, y: E_FLOOR + 302, w: 34, h: 83, hp: 3, rewardRelic: true, blocking: true },
    ],
    torches: [
      { x: 215, y: E_FLOOR - 155, phase: 0.5 },
      { x: 774, y: E_FLOOR - 195, phase: 1.7 },
      { x: 1420, y: E_FLOOR - 310, phase: 2.9 },
      { x: 2066, y: E_FLOOR - 195, phase: 0.8 },
      { x: 1420, y: E_FLOOR - 595, phase: 2.1 },
      { x: 1020, y: E_FLOOR + 310, phase: 1.3 },
      { x: 1650, y: E_FLOOR + 310, phase: 3.2 },
    ],
    interactables: [
      { id: 'e3-font', kind: 'fountain', x: 235, y: E_FLOOR, label: 'Solar Crucible Font (+2 HP / +2 MP)', used: false },
      { id: 'e3-sky-chest', kind: 'chest', x: 655, y: E_FLOOR - 425, label: 'Molten Gantry Reliquary (+Potion & Shards)', used: false },
      { id: 'e3-sub-chest', kind: 'chest', x: 1965, y: E_FLOOR + 385, label: 'Under-Foundry Slag Vault (+Potion & Shards)', used: false },
      { id: 'e3-door', kind: 'exit_door', x: 2720, y: E_FLOOR, label: 'Enter Gauntlet 4 · Sanctum of the Twin Moons', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_eclipse_titan',
            x: 1580,
            y: E_FLOOR,
            facing: -1,
            patrolRadius: 680,
            customHp: 31,
          },
          {
            type: 'boss_eclipse_alchemist',
            x: 2160,
            y: E_FLOOR - 240,
            facing: -1,
            patrolRadius: 680,
            customHp: 27,
          },
          // Upper Molten Forge Gantry Guardians
          { type: 'eclipse_prism_knight', x: 655, y: E_FLOOR - 425, facing: 1, patrolRadius: 130 },
          { type: 'eclipse_sun_sentinel', x: 1420, y: E_FLOOR - 600, facing: -1, patrolRadius: 150 },
          // Lower Slag-Gear Under-Foundry Guardians
          { type: 'eclipse_prism_knight', x: 1420, y: E_FLOOR + 225, facing: -1, patrolRadius: 130 },
          { type: 'eclipse_rift_stalker', x: 1680, y: E_FLOOR + 385, facing: -1, patrolRadius: 180 },
        ],
        0,
        m,
        f
      ),
  },

  // --------------------------------------------------------------------------
  // ROOM 4: SANCTUM OF THE TWIN MOONS (2880 x 1760)
  // Upper: Symmetrical Ruby & Silver Rose Choir Chapels + Central Rose Sanctuary
  // Mid:   Twin Choir Balconies + Moonbeam Conduits + 3 Moon-Well Drop-Grates
  // Lower: Mirror-Moon Inverted Undercroft (an exact inverted cathedral below!)
  // --------------------------------------------------------------------------
  {
    index: 3,
    roomNumber: 4,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBossGauntletRoom: true,
    name: 'Gauntlet 4/4 · Sanctum of the Twin Moons (2 Bosses)',
    bossName: 'Selene-Vex & Lyra-Nox · Twin-Moon Empresses',
    worldWidth: 2880,
    worldHeight: E_H,
    floorY: E_FLOOR,
    bossZoneStartX: 170,
    exitDoorX: 2760,
    theme: {
      skyTop: '#0b0416',
      skyBottom: '#3e0e31',
      moonColor: '#f472b6',
      parallaxColor: '#220826',
      archColor: 'rgba(84, 18, 66, 0.8)',
      windowColor: 'rgba(244, 114, 182, 0.46)',
      stoneFill: '#200b26',
      stoneTop: '#9d174d',
      bossFloorTop: '#be185d',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: E_H, style: 'pillar' },
      { id: 'wall-right', x: 2880, y: 0, w: 40, h: E_H, style: 'pillar' },

      // === MAIN DECK (y = 980) with 3 Symmetrical Moon-Well Grate Hatches ===
      { id: 'e4-floor-L', x: 0, y: E_FLOOR, w: 480, h: 780, style: 'boss_floor' },
      { id: 'e4-deck-1', x: 480, y: E_FLOOR, w: 130, h: 28, style: 'boss_floor' },
      { id: 'e4-grate-1', x: 610, y: E_FLOOR, w: 112, h: 20, oneWay: true, style: 'grate' },
      { id: 'e4-deck-2', x: 722, y: E_FLOOR, w: 660, h: 28, style: 'boss_floor' },
      { id: 'e4-grate-2', x: 1382, y: E_FLOOR, w: 116, h: 20, oneWay: true, style: 'grate' },
      { id: 'e4-deck-3', x: 1498, y: E_FLOOR, w: 660, h: 28, style: 'boss_floor' },
      { id: 'e4-grate-3', x: 2158, y: E_FLOOR, w: 112, h: 20, oneWay: true, style: 'grate' },
      { id: 'e4-deck-4', x: 2270, y: E_FLOOR, w: 130, h: 28, style: 'boss_floor' },
      { id: 'e4-floor-R', x: 2400, y: E_FLOOR, w: 480, h: 780, style: 'boss_floor' },

      // === LOWER ABYSSAL LAYER: Mirror-Moon Inverted Undercroft (y = 1160 -> y = 1385) ===
      { id: 'e4-sub-floor', x: 480, y: E_FLOOR + 405, w: 1920, h: 375, style: 'eclipse_abyss_floor' },
      // Inverted reflection of the upper rose choir ledges!
      { id: 'e4-sub-choir-L', x: 520, y: E_FLOOR + 185, w: 340, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e4-sub-vbr-L', x: 900, y: E_FLOOR + 290, w: 230, h: 18, oneWay: true, style: 'eclipse_void_bridge' },
      { id: 'e4-sub-vbr-R', x: 1750, y: E_FLOOR + 290, w: 230, h: 18, oneWay: true, style: 'eclipse_void_bridge' },
      { id: 'e4-sub-choir-R', x: 2020, y: E_FLOOR + 185, w: 340, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      // 3 synchronized sub-floor Rift-Spring geysers directly beneath the 3 grates!
      { id: 'e4-sub-rift-L', x: 615, y: E_FLOOR + 167, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e4-sub-rift-C', x: 1389, y: E_FLOOR + 387, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e4-sub-rift-R', x: 2163, y: E_FLOOR + 167, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      // Hidden Mirror Reliquary alcove roof on lower left
      { id: 'e4-sub-vault-roof', x: 520, y: E_FLOOR + 300, w: 320, h: 22, style: 'underground' },

      // === MID ARENA TIER: Twin-Moon Choir Lofts & Moonbeam Conduits ===
      { id: 'e4-rift-l', x: 350, y: E_FLOOR - 18, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e4-rift-r', x: 2425, y: E_FLOOR - 18, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e4-choir-l', x: 540, y: E_FLOOR - 175, w: 300, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e4-cond-l', x: 900, y: E_FLOOR - 260, w: 280, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: 1 },
      { id: 'e4-cond-r', x: 1700, y: E_FLOOR - 260, w: 280, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: -1 },
      { id: 'e4-choir-r', x: 2040, y: E_FLOOR - 175, w: 300, h: 22, oneWay: true, style: 'eclipse_prism_arch' },

      // === UPPER SKY-CANOPY LAYER: Twin-Moon Rose Choir Chapels (y = 400 .. 555) ===
      { id: 'e4-sky-l', x: 480, y: E_FLOOR - 425, w: 360, h: 26, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e4-vbr-1', x: 875, y: E_FLOOR - 495, w: 250, h: 18, oneWay: true, style: 'eclipse_void_bridge' },
      { id: 'e4-sky-c', x: 1160, y: E_FLOOR - 560, w: 560, h: 28, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e4-vbr-2', x: 1755, y: E_FLOOR - 495, w: 250, h: 18, oneWay: true, style: 'eclipse_void_bridge' },
      { id: 'e4-sky-r', x: 2040, y: E_FLOOR - 425, w: 360, h: 26, oneWay: true, style: 'eclipse_canopy_vault' },
    ],
    customSecretWalls: [
      { id: 'e4-sw-mirror', x: 806, y: E_FLOOR + 322, w: 34, h: 83, hp: 3, rewardRelic: true, blocking: true },
    ],
    torches: [
      { x: 215, y: E_FLOOR - 155, phase: 0.6 },
      { x: 690, y: E_FLOOR - 235, phase: 1.5 },
      { x: 1440, y: E_FLOOR - 620, phase: 2.7 },
      { x: 2190, y: E_FLOOR - 235, phase: 1.1 },
      { x: 1200, y: E_FLOOR + 335, phase: 2.0 },
      { x: 1680, y: E_FLOOR + 335, phase: 3.1 },
    ],
    interactables: [
      { id: 'e4-font', kind: 'fountain', x: 240, y: E_FLOOR, label: 'Twin-Moon Font (+2 HP / +2 MP)', used: false },
      { id: 'e4-sub-font', kind: 'fountain', x: 1580, y: E_FLOOR + 405, label: 'Mirror Undercroft Font (+2 HP / +2 MP)', used: false },
      { id: 'e4-rose-chest', kind: 'chest', x: 1440, y: E_FLOOR - 560, label: 'Twin-Moon Rose Sky-Reliquary (+Potion & Shards)', used: false },
      { id: 'e4-sub-chest', kind: 'chest', x: 635, y: E_FLOOR + 405, label: 'Sealed Mirror-Moon Vault (+Potion & Shards)', used: false },
      { id: 'e4-door', kind: 'exit_door', x: 2760, y: E_FLOOR, label: 'Enter THE BLOOD ECLIPSE APEX (FINAL BOSS)', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_eclipse_crimson_moon',
            x: 1620,
            y: E_FLOOR,
            facing: -1,
            patrolRadius: 660,
            customHp: 29,
          },
          {
            type: 'boss_eclipse_silver_moon',
            x: 2180,
            y: E_FLOOR - 250,
            facing: -1,
            patrolRadius: 660,
            customHp: 29,
          },
          // Upper Twin-Moon Rose Choir Guardians
          { type: 'eclipse_sun_sentinel', x: 1440, y: E_FLOOR - 620, facing: -1, patrolRadius: 160 },
          { type: 'eclipse_chrono_weaver', x: 660, y: E_FLOOR - 500, facing: 1, patrolRadius: 140 },
          // Lower Mirror-Moon Inverted Undercroft Guardians
          { type: 'eclipse_rift_stalker', x: 1020, y: E_FLOOR + 405, facing: 1, patrolRadius: 180 },
          { type: 'eclipse_prism_knight', x: 1720, y: E_FLOOR + 405, facing: -1, patrolRadius: 180 },
        ],
        0,
        m,
        f
      ),
  },

  // --------------------------------------------------------------------------
  // ROOM 5: THE BLOOD ECLIPSE APEX — 3-TIER GRAND FINALE COLOSSEUM (3000 x 1800)
  // Upper: Celestial Black-Sun Crown Ring suspended beneath the Singularity!
  // Mid:   3000px Obsidian-Gold Singularity Arena + Paired Dodge Conduits + 3 Grates
  // Lower: Black-Sun Singularity Core-Vault Bunker (evade Apocalypse Nova + Rift Ambush!)
  // --------------------------------------------------------------------------
  {
    index: 4,
    roomNumber: 5,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBigBossRoom: true,
    isBossGauntletRoom: true,
    name: 'THE GRAND FINALE · Blood Eclipse Apex',
    bossName: 'Draculor · Sovereign of the Blood Eclipse',
    worldWidth: 3000,
    worldHeight: E5_H,
    floorY: E5_FLOOR,
    bossZoneStartX: 180,
    exitDoorX: 2880,
    theme: {
      skyTop: '#060108',
      skyBottom: '#420616',
      moonColor: '#fde047',
      parallaxColor: '#1b030c',
      archColor: 'rgba(92, 10, 34, 0.85)',
      windowColor: 'rgba(255, 46, 99, 0.55)',
      stoneFill: '#1a050c',
      stoneTop: '#b91c1c',
      bossFloorTop: '#dc2626',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: E5_H, style: 'pillar' },
      { id: 'wall-right', x: 3000, y: 0, w: 40, h: E5_H, style: 'pillar' },

      // === MAIN DECK (y = 980) with 3 Singularity Vault Drop-Grates ===
      { id: 'e5-floor-L', x: 0, y: E5_FLOOR, w: 540, h: 820, style: 'boss_floor' },
      { id: 'e5-deck-1', x: 540, y: E5_FLOOR, w: 140, h: 28, style: 'boss_floor' },
      { id: 'e5-grate-1', x: 680, y: E5_FLOOR, w: 118, h: 20, oneWay: true, style: 'grate' },
      { id: 'e5-deck-2', x: 798, y: E5_FLOOR, w: 643, h: 28, style: 'boss_floor' },
      { id: 'e5-grate-2', x: 1441, y: E5_FLOOR, w: 118, h: 20, oneWay: true, style: 'grate' },
      { id: 'e5-deck-3', x: 1559, y: E5_FLOOR, w: 643, h: 28, style: 'boss_floor' },
      { id: 'e5-grate-3', x: 2202, y: E5_FLOOR, w: 118, h: 20, oneWay: true, style: 'grate' },
      { id: 'e5-deck-4', x: 2320, y: E5_FLOOR, w: 140, h: 28, style: 'boss_floor' },
      { id: 'e5-floor-R', x: 2460, y: E5_FLOOR, w: 540, h: 820, style: 'boss_floor' },

      // === LOWER ABYSSAL LAYER: The Black-Sun Singularity Core-Vault (y = 1190 & y = 1390) ===
      { id: 'e5-sub-floor', x: 540, y: E5_FLOOR + 410, w: 1920, h: 410, style: 'eclipse_abyss_floor' },
      // Sub-floor escape Solar Conduits flanking the Singularity Core Chamber
      { id: 'e5-sub-cond-l', x: 840, y: E5_FLOOR + 220, w: 420, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: 1 },
      { id: 'e5-sub-cond-r', x: 1740, y: E5_FLOOR + 220, w: 420, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: -1 },
      // 3 Sub-Floor Astral Rift-Spring vertical ambush shafts aligned under all 3 grates!
      { id: 'e5-sub-rift-l', x: 688, y: E5_FLOOR + 392, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e5-sub-rift-c', x: 1449, y: E5_FLOOR + 392, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e5-sub-rift-r', x: 2210, y: E5_FLOOR + 392, w: 102, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      // Secret Apex Reliquary Vault roof on deep east wing
      { id: 'e5-sub-vault-roof', x: 1860, y: E5_FLOOR + 305, w: 300, h: 22, style: 'underground' },

      // === MID ARENA TIER: Rift Launchers, Evasion Conduits & Prism Balconies ===
      { id: 'e5-wall-l', x: 135, y: E5_FLOOR - 190, w: 58, h: 190, style: 'pillar' },
      { id: 'e5-rift-l', x: 370, y: E5_FLOOR - 18, w: 106, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e5-rift-r', x: 2520, y: E5_FLOOR - 18, w: 106, h: 18, oneWay: true, style: 'eclipse_rift_pad' },
      { id: 'e5-cond-l', x: 560, y: E5_FLOOR - 165, w: 330, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: 1 },
      { id: 'e5-cond-r', x: 2110, y: E5_FLOOR - 165, w: 330, h: 20, oneWay: true, style: 'eclipse_solar_conduit', conveyorDir: -1 },
      { id: 'e5-arch-l', x: 985, y: E5_FLOOR - 260, w: 285, h: 22, oneWay: true, style: 'eclipse_prism_arch' },
      { id: 'e5-arch-r', x: 1730, y: E5_FLOOR - 260, w: 285, h: 22, oneWay: true, style: 'eclipse_prism_arch' },

      // === UPPER SKY-CANOPY LAYER: The Celestial Black-Sun Crown Ring (y = 435 .. 555) ===
      { id: 'e5-sky-l', x: 540, y: E5_FLOOR - 420, w: 360, h: 26, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e5-vbr-l', x: 935, y: E5_FLOOR - 490, w: 240, h: 18, oneWay: true, style: 'eclipse_void_bridge' },
      { id: 'e5-crown', x: 1210, y: E5_FLOOR - 545, w: 580, h: 28, oneWay: true, style: 'eclipse_canopy_vault' },
      { id: 'e5-vbr-r', x: 1825, y: E5_FLOOR - 490, w: 240, h: 18, oneWay: true, style: 'eclipse_void_bridge' },
      { id: 'e5-sky-r', x: 2100, y: E5_FLOOR - 420, w: 360, h: 26, oneWay: true, style: 'eclipse_canopy_vault' },
    ],
    customSecretWalls: [
      { id: 'e5-sw-apex', x: 1860, y: E5_FLOOR + 327, w: 34, h: 83, hp: 3, rewardRelic: true, blocking: true },
    ],
    torches: [
      { x: 165, y: E5_FLOOR - 230, phase: 0.4 },
      { x: 725, y: E5_FLOOR - 225, phase: 1.5 },
      { x: 1500, y: E5_FLOOR - 605, phase: 2.6 },
      { x: 2275, y: E5_FLOOR - 225, phase: 1.0 },
      { x: 1120, y: E5_FLOOR + 340, phase: 1.9 },
      { x: 1720, y: E5_FLOOR + 340, phase: 3.0 },
    ],
    interactables: [
      { id: 'e5-font', kind: 'fountain', x: 250, y: E5_FLOOR, label: 'Blood-Sun Sanctuary Font (+2 HP / +2 MP)', used: false },
      { id: 'e5-sub-font', kind: 'fountain', x: 1265, y: E5_FLOOR + 410, label: 'Singularity Core Emergency Font (+2 HP / +2 MP)', used: false },
      { id: 'e5-sub-chest', kind: 'chest', x: 2015, y: E5_FLOOR + 410, label: 'Sealed Black-Sun Sovereign Vault (+Potion & Shards)', used: false },
      { id: 'e5-door', kind: 'exit_door', x: 2880, y: E5_FLOOR, label: 'Shatter the Blood Eclipse · Claim Eternal Victory', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_eclipse_overlord',
            x: 2080,
            y: E5_FLOOR,
            facing: -1,
            patrolRadius: 780,
            customName: 'Draculor · Sovereign of the Blood Eclipse',
            customHp: 115,
            customScaleW: 96,
            customScaleH: 146,
            isBigBoss: true,
          },
          // Upper Black-Sun Crown Ring Guardians
          { type: 'eclipse_sun_sentinel', x: 1260, y: E5_FLOOR - 615, facing: 1, patrolRadius: 150 },
          { type: 'eclipse_sun_sentinel', x: 1740, y: E5_FLOOR - 615, facing: -1, patrolRadius: 150 },
          // Lower Singularity Core-Vault Guardians
          { type: 'eclipse_rift_stalker', x: 1120, y: E5_FLOOR + 410, facing: 1, patrolRadius: 190 },
          { type: 'eclipse_rift_stalker', x: 1720, y: E5_FLOOR + 410, facing: -1, patrolRadius: 170 },
        ],
        0,
        m,
        f
      ),
  },
];



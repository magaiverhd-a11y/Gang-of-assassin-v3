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
    type: 'boss_executioner',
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
// END RAID: ECLIPSE CITADEL (BOSS GAUNTLET — 1-2 Bosses Per Room -> BIG BAD END BOSS!)
// ============================================================================
const E_W = 1660;
const buildGauntletPlatforms = (prefix: string): Platform[] => [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
  { id: 'wall-right', x: E_W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
  { id: `${prefix}-floor`, x: 0, y: FLOOR, w: E_W, h: 220, style: 'boss_floor' },
  { id: `${prefix}-wall-l`, x: 135, y: 695, w: 54, h: 165, style: 'pillar' },
  { id: `${prefix}-p1`, x: 290, y: 760, w: 175, h: 18, oneWay: true, style: 'bridge' },
  { id: `${prefix}-p2`, x: 720, y: 680, w: 220, h: 18, oneWay: true, style: 'bridge' },
  { id: `${prefix}-p3`, x: 1180, y: 760, w: 175, h: 18, oneWay: true, style: 'bridge' },
  { id: `${prefix}-rafter`, x: 690, y: 525, w: 280, h: 20, oneWay: true, style: 'rafter' },
];

const GAUNTLET_TORCHES = [
  { x: 165, y: 615, phase: 0.4 },
  { x: 470, y: 735, phase: 1.5 },
  { x: 830, y: 735, phase: 2.6 },
  { x: 1190, y: 735, phase: 1.0 },
  { x: 1490, y: 735, phase: 3.3 },
];

export const ECLIPSE_GAUNTLET_ROOMS: StageDef[] = [
  {
    index: 0,
    roomNumber: 1,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBossGauntletRoom: true,
    name: 'Gauntlet 1/4 · Hall of Fangs (2 Bosses)',
    bossName: 'Baron Bloodfang & Skritch',
    worldWidth: E_W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 160,
    exitDoorX: 1565,
    theme: {
      skyTop: '#16040d',
      skyBottom: '#3b0c22',
      moonColor: '#fda4af',
      parallaxColor: '#240715',
      archColor: 'rgba(72, 16, 42, 0.75)',
      windowColor: 'rgba(244, 63, 94, 0.38)',
      stoneFill: '#29131e',
      stoneTop: '#88244a',
      bossFloorTop: '#e11d48',
    },
    platforms: buildGauntletPlatforms('e1'),
    torches: GAUNTLET_TORCHES,
    interactables: [
      { id: 'e1-font', kind: 'fountain', x: 245, y: FLOOR, label: 'Eclipse Font (+2 HP / +2 MP)', used: false },
      { id: 'e1-door', kind: 'exit_door', x: 1565, y: FLOOR, label: 'Enter Gauntlet 2 · Bell of Cinders', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_vampire_duelist',
            x: 1020,
            y: FLOOR,
            facing: -1,
            patrolRadius: 340,
            customName: 'Baron Bloodfang',
            customHp: 22,
          },
          {
            type: 'boss_goblin_chief',
            x: 1310,
            y: FLOOR,
            facing: -1,
            patrolRadius: 340,
            customName: 'Skritch the Knife-Chief',
            customHp: 20,
          },
        ],
        0,
        m,
        f
      ),
  },
  {
    index: 1,
    roomNumber: 2,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBossGauntletRoom: true,
    name: 'Gauntlet 2/4 · Bell of Cinders (2 Bosses)',
    bossName: 'Wailing Banshee & Bombo',
    worldWidth: E_W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 160,
    exitDoorX: 1565,
    theme: {
      skyTop: '#140821',
      skyBottom: '#3a164f',
      moonColor: '#c084fc',
      parallaxColor: '#210e36',
      archColor: 'rgba(65, 25, 92, 0.76)',
      windowColor: 'rgba(168, 85, 247, 0.4)',
      stoneFill: '#251536',
      stoneTop: '#763da8',
      bossFloorTop: '#a855f7',
    },
    platforms: buildGauntletPlatforms('e2'),
    torches: GAUNTLET_TORCHES,
    interactables: [
      { id: 'e2-font', kind: 'fountain', x: 245, y: FLOOR, label: 'Eclipse Font (+2 HP / +2 MP)', used: false },
      { id: 'e2-door', kind: 'exit_door', x: 1565, y: FLOOR, label: 'Enter Gauntlet 3 · Crucible of Titans', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_banshee',
            x: 980,
            y: 670,
            facing: -1,
            patrolRadius: 340,
            customName: 'Wailing Banshee',
            customHp: 24,
          },
          {
            type: 'boss_goblin_sapper',
            x: 1320,
            y: FLOOR,
            facing: -1,
            patrolRadius: 340,
            customName: 'Bombo the Mad Sapper',
            customHp: 24,
          },
        ],
        0,
        m,
        f
      ),
  },
  {
    index: 2,
    roomNumber: 3,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBossGauntletRoom: true,
    name: 'Gauntlet 3/4 · Crucible of Titans (2 Bosses)',
    bossName: 'Clockwork Colossus & Crypt Executioner',
    worldWidth: E_W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 160,
    exitDoorX: 1565,
    theme: {
      skyTop: '#1c0b05',
      skyBottom: '#4a1e0b',
      moonColor: '#fb923c',
      parallaxColor: '#2e1208',
      archColor: 'rgba(84, 34, 14, 0.76)',
      windowColor: 'rgba(249, 115, 22, 0.42)',
      stoneFill: '#2e1d16',
      stoneTop: '#8f4722',
      bossFloorTop: '#ea580c',
    },
    platforms: buildGauntletPlatforms('e3'),
    torches: GAUNTLET_TORCHES,
    interactables: [
      { id: 'e3-font', kind: 'fountain', x: 245, y: FLOOR, label: 'Eclipse Font (+2 HP / +2 MP)', used: false },
      { id: 'e3-door', kind: 'exit_door', x: 1565, y: FLOOR, label: 'Enter Gauntlet 4 · Sanctum of Dread', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_colossus',
            x: 1000,
            y: FLOOR,
            facing: -1,
            patrolRadius: 340,
            customName: 'Clockwork Colossus',
            customHp: 26,
          },
          {
            type: 'boss_executioner',
            x: 1330,
            y: FLOOR,
            facing: -1,
            patrolRadius: 340,
            customName: 'Crypt Executioner',
            customHp: 26,
          },
        ],
        0,
        m,
        f
      ),
  },
  {
    index: 3,
    roomNumber: 4,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBossGauntletRoom: true,
    name: 'Gauntlet 4/4 · Sanctum of Dread (2 Bosses)',
    bossName: 'Bone Reaver Lord & Pyre Matriarch',
    worldWidth: E_W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 160,
    exitDoorX: 1565,
    theme: {
      skyTop: '#1a0414',
      skyBottom: '#470b33',
      moonColor: '#f472b6',
      parallaxColor: '#290720',
      archColor: 'rgba(79, 14, 58, 0.76)',
      windowColor: 'rgba(236, 72, 153, 0.42)',
      stoneFill: '#2b1325',
      stoneTop: '#8f246e',
      bossFloorTop: '#db2777',
    },
    platforms: buildGauntletPlatforms('e4'),
    torches: GAUNTLET_TORCHES,
    interactables: [
      { id: 'e4-font', kind: 'fountain', x: 245, y: FLOOR, label: 'Eclipse Font (+2 HP / +2 MP)', used: false },
      { id: 'e4-door', kind: 'exit_door', x: 1565, y: FLOOR, label: 'Enter The Blood Eclipse Apex (FINAL BOSS)', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_bone_reaver',
            x: 1010,
            y: FLOOR,
            facing: -1,
            patrolRadius: 340,
            customName: 'Bone Reaver Lord',
            customHp: 28,
          },
          {
            type: 'boss_pyre_matriarch',
            x: 1320,
            y: 675,
            facing: -1,
            patrolRadius: 340,
            customName: 'Pyre Matriarch',
            customHp: 26,
          },
        ],
        0,
        m,
        f
      ),
  },
  {
    index: 4,
    roomNumber: 5,
    raidId: 'eclipse_gauntlet',
    environment: 'eclipse',
    isBigBossRoom: true,
    isBossGauntletRoom: true,
    name: 'THE END BOSS · Blood Eclipse Apex',
    bossName: 'Draculor · Eclipse Overlord',
    worldWidth: 1740,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 160,
    exitDoorX: 1645,
    theme: {
      skyTop: '#0d0108',
      skyBottom: '#3d0418',
      moonColor: '#ff2e63',
      parallaxColor: '#1f030e',
      archColor: 'rgba(84, 8, 34, 0.82)',
      windowColor: 'rgba(255, 46, 99, 0.5)',
      stoneFill: '#240b16',
      stoneTop: '#9e1946',
      bossFloorTop: '#ff2e63',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'wall-right', x: 1740, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'e5-floor', x: 0, y: FLOOR, w: 1740, h: 220, style: 'boss_floor' },
      { id: 'e5-wall-l', x: 140, y: 690, w: 56, h: 170, style: 'pillar' },
      { id: 'e5-p1', x: 315, y: 760, w: 185, h: 18, oneWay: true, style: 'bridge' },
      { id: 'e5-p2', x: 755, y: 675, w: 230, h: 18, oneWay: true, style: 'bridge' },
      { id: 'e5-p3', x: 1230, y: 760, w: 185, h: 18, oneWay: true, style: 'bridge' },
      { id: 'e5-rafter', x: 730, y: 515, w: 280, h: 20, oneWay: true, style: 'rafter' },
    ],
    torches: [
      { x: 170, y: 610, phase: 0.4 },
      { x: 490, y: 735, phase: 1.5 },
      { x: 870, y: 735, phase: 2.6 },
      { x: 1250, y: 735, phase: 1.0 },
      { x: 1560, y: 735, phase: 3.3 },
    ],
    interactables: [
      { id: 'e5-door', kind: 'exit_door', x: 1645, y: FLOOR, label: 'Claim Eternal Victory · Return to Camp', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_eclipse_overlord',
            x: 1290,
            y: FLOOR,
            facing: -1,
            patrolRadius: 420,
            customName: 'Draculor · Eclipse Overlord',
            customHp: 95,
            customScaleW: 92,
            customScaleH: 138,
            isBigBoss: true,
          },
        ],
        0,
        m,
        f
      ),
  },
];

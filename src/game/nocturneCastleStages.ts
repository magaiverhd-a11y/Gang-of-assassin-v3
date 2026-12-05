import { buildEnemies, EnemySpawn } from './level';
import { StageDef } from './types';

// ============================================================================
// RAID 1: NOCTURNE CASTLE — 5 HANDCRAFTED MULTI-LAYER GOTHIC STAGES
// Every stage features true 4-to-5-stratum architecture BOTH ABOVE (rooftop
// gargoyle battlements, clockwork belfry spires, rose-window choir lofts) AND
// BELOW (flooded moat-sewers, counterweight pits, sub-nave catacomb canals,
// two-tier blood cellars & sub-throne pipe-organ bellows crypts), with bespoke
// Nocturne tiles, blocking breakable secret walls, and all 5 unique bosses!
// ============================================================================

// ----------------------------------------------------------------------------
// STAGE 1: MOONLIT GATEHOUSE & RAMPART ASCENT (5320 x 1740)
// Top Layers: Gargoyle Rooftop Battlements & Attic Reliquary Vault (y = 280..740)
// Mid Layer:  Drawbridge Barbican, Inner Bailey & Boss Battlement (y = 760..1080)
// Bottom Layers: Flooded Moat-Sewer Aqueduct + Bailey Foundation Crypt (y = 1320..1580)
// ----------------------------------------------------------------------------
const N1_W = 5320;
const N1_FLOOR = 1080;
const N1_SUB1 = 1320;
const N1_SUB2 = 1580;
const N1_H = 1740;

const N1_SPAWNS: EnemySpawn[] = [
  // Mid Courtyard & Gatehouse
  { type: 'ghoul', x: 540, y: N1_FLOOR, facing: -1, patrolRadius: 110, customHp: 2 },
  { type: 'skeleton', x: 830, y: N1_FLOOR - 210, facing: -1, patrolRadius: 55, customHp: 2 },
  { type: 'blood_acolyte', x: 1480, y: N1_FLOOR, facing: -1, patrolRadius: 100, customHp: 3 },
  { type: 'crimson_bride', x: 2020, y: N1_FLOOR, facing: -1, patrolRadius: 120, customHp: 3 },
  { type: 'knight', x: 2880, y: N1_FLOOR, facing: -1, patrolRadius: 125, customHp: 3 },
  { type: 'crimson_bride', x: 3790, y: N1_FLOOR, facing: -1, patrolRadius: 110, customHp: 3 },
  // Upper Rooftop Gargoyle Battlements & Stained-Glass Bridges
  { type: 'stone_sentinel', x: 1080, y: 610, facing: -1, patrolRadius: 145, customHp: 3 },
  { type: 'skeleton', x: 1710, y: 455, facing: -1, patrolRadius: 85, customHp: 2 },
  { type: 'bat', x: 2360, y: 430, facing: -1, patrolRadius: 165, customHp: 2 },
  { type: 'blood_acolyte', x: 2840, y: 540, facing: -1, patrolRadius: 85, customHp: 3 },
  { type: 'stone_sentinel', x: 3340, y: 440, facing: -1, patrolRadius: 155, customHp: 3 },
  { type: 'knight', x: 3820, y: 690, facing: -1, patrolRadius: 75, customHp: 3 },
  // Subterranean Flooded Moat-Sewer & Bailey Crypt Patrols
  { type: 'ghoul', x: 1380, y: N1_SUB1, facing: 1, patrolRadius: 110, customHp: 2 },
  { type: 'skeleton', x: 1860, y: N1_SUB2, facing: -1, patrolRadius: 140, customHp: 2 },
  { type: 'bat', x: 2220, y: N1_SUB1 + 50, facing: -1, patrolRadius: 130, customHp: 2 },
  { type: 'ghoul', x: 3260, y: N1_SUB1, facing: -1, patrolRadius: 125, customHp: 3 },
  // Stage 1 Boss: Baron Bloodfang
  {
    type: 'boss_vampire_duelist',
    x: 4920,
    y: N1_FLOOR,
    facing: -1,
    patrolRadius: 270,
    customName: 'Baron Bloodfang · Gatehouse Lord',
    customHp: 17,
    isBigBoss: false,
  },
];

const NOCTURNE_STAGE_1: StageDef = {
  index: 0,
  roomNumber: 1,
  raidId: 'nocturne_castle',
  environment: 'castle',
  name: 'Stage 1/5 · Moonlit Gatehouse & Ramparts',
  bossName: 'Baron Bloodfang · Gatehouse Lord',
  worldWidth: N1_W,
  worldHeight: N1_H,
  floorY: N1_FLOOR,
  bossZoneStartX: 4200,
  exitDoorX: 5200,
  theme: {
    skyTop: '#060d1f',
    skyBottom: '#213659',
    moonColor: '#f1f5f9',
    parallaxColor: '#101d33',
    archColor: 'rgba(28, 42, 66, 0.58)',
    windowColor: 'rgba(147, 197, 253, 0.25)',
    stoneFill: '#1e293b',
    stoneTop: '#64748b',
    bossFloorTop: '#882036',
  },
  platforms: [
    // World bounds
    { id: 'n1-wall-l', x: -40, y: 0, w: 40, h: N1_H, style: 'pillar' },
    { id: 'n1-wall-r', x: N1_W, y: 0, w: 40, h: N1_H, style: 'pillar' },

    // === MAIN FLOOR STRATUM (with Grate Hatches into Moat-Sewers & Bailey Crypt) ===
    { id: 'n1-g1', x: 0, y: N1_FLOOR, w: 1080, h: 660, style: 'nocturne_buttress_wall' },
    // Grate 1A: Entrance into Moat-Sewer Aqueduct
    { id: 'n1-grate-1a', x: 1080, y: N1_FLOOR, w: 130, h: 22, oneWay: true, style: 'grate' },
    { id: 'n1-g2', x: 1210, y: N1_FLOOR, w: 940, h: 46, style: 'nocturne_buttress_wall' },
    // Grate 1B: East Exit Hatch from Moat-Sewer Aqueduct
    { id: 'n1-grate-1b', x: 2150, y: N1_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n1-g3a', x: 2285, y: N1_FLOOR, w: 635, h: 46, style: 'nocturne_buttress_wall' },
    // Grate 2A: Entrance into Bailey Foundation Crypt
    { id: 'n1-grate-2a', x: 2920, y: N1_FLOOR, w: 130, h: 22, oneWay: true, style: 'grate' },
    { id: 'n1-g3b', x: 3050, y: N1_FLOOR, w: 660, h: 46, style: 'nocturne_buttress_wall' },
    // Grate 2B: Exit Hatch onto Pre-Boss Causeway
    { id: 'n1-grate-2b', x: 3710, y: N1_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n1-g4', x: 3845, y: N1_FLOOR, w: 355, h: 660, style: 'nocturne_buttress_wall' },
    // Boss Arena Marble Battlement Floor
    { id: 'n1-boss-floor', x: 4200, y: N1_FLOOR, w: 1120, h: 660, style: 'nocturne_throne_marble' },

    // === BOTTOM STRATA: SUBTERRANEAN MOAT-SEWER AQUEDUCT (x=1080..2500) ===
    // Upper Cistern Ledges (SUB1 = 1320)
    { id: 'n1-sub1-l', x: 1080, y: N1_SUB1, w: 540, h: 28, oneWay: true, style: 'nocturne_catacomb_slab' },
    { id: 'n1-sub1-r', x: 1960, y: N1_SUB1, w: 340, h: 28, oneWay: true, style: 'nocturne_catacomb_slab' },
    { id: 'n1-sub1-rung', x: 1110, y: N1_FLOOR + 125, w: 120, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
    // Deep Flooded Sewer Floor (SUB2 = 1580) + Directional Aqueduct Current + Secret Reliquary Vault!
    { id: 'n1-sub2-floor', x: 1080, y: N1_SUB2, w: 1740, h: 160, style: 'nocturne_catacomb_slab' },
    { id: 'n1-sewer-cur1', x: 1280, y: N1_SUB2 - 20, w: 360, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n1-sewer-cur2', x: 1700, y: N1_SUB2 - 20, w: 340, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n1-sub2-organ', x: 2165, y: N1_SUB2 - 24, w: 108, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    // Sealed Underground Vault Ceiling & Back Wall (Secret Wall blocks x=2410)
    { id: 'n1-sub2-vault-ceil', x: 2380, y: N1_SUB2 - 210, w: 440, h: 36, style: 'nocturne_catacomb_slab' },
    { id: 'n1-sub2-vault-back', x: 2780, y: N1_FLOOR + 46, w: 60, h: N1_H - N1_FLOOR, style: 'nocturne_catacomb_slab' },

    // === BOTTOM STRATA: BAILEY FOUNDATION CRYPT (x=2840..3845) ===
    { id: 'n1-crypt-floor', x: 2840, y: N1_SUB1 + 80, w: 1005, h: 340, style: 'nocturne_catacomb_slab' },
    { id: 'n1-crypt-step', x: 2945, y: N1_FLOOR + 150, w: 140, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
    { id: 'n1-crypt-cur', x: 3120, y: N1_SUB1 + 60, w: 420, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n1-crypt-organ', x: 3720, y: N1_SUB1 + 56, w: 108, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    // === MID STRATUM: BARBICAN TOWER, COURTYARD GALLERIES & TWIN TOWERS ===
    { id: 'n1-barbican', x: 740, y: N1_FLOOR - 210, w: 170, h: 210, style: 'nocturne_buttress_wall' },
    { id: 'n1-p1a', x: 240, y: N1_FLOOR - 115, w: 175, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
    { id: 'n1-p1b', x: 470, y: N1_FLOOR - 220, w: 205, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n1-organ-1', x: 940, y: N1_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    { id: 'n1-p2a', x: 1290, y: N1_FLOOR - 130, w: 195, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
    { id: 'n1-p2b', x: 1580, y: N1_FLOOR - 240, w: 220, h: 20, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n1-p2c', x: 1890, y: N1_FLOOR - 145, w: 200, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n1-fount-2', x: 2340, y: N1_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },

    // Twin Bailey Watchtowers
    { id: 'n1-twr-a', x: 2560, y: N1_FLOOR - 270, w: 135, h: 270, style: 'nocturne_buttress_wall' },
    { id: 'n1-twr-b', x: 3140, y: N1_FLOOR - 295, w: 140, h: 295, style: 'nocturne_buttress_wall' },
    { id: 'n1-p3a', x: 2725, y: N1_FLOOR - 150, w: 380, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n1-p4a', x: 3440, y: N1_FLOOR - 165, w: 220, h: 18, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n1-organ-3', x: 3960, y: N1_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    // === TOP STRATA: GARGOYLE ROOFTOP BATTLEMENTS, SKY-BRIDGES & ATTIC VAULT (y = 290..720) ===
    { id: 'n1-top-1', x: 520, y: 710, w: 245, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    { id: 'n1-top-2', x: 870, y: 560, w: 270, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    { id: 'n1-sky-br1', x: 1210, y: 515, w: 245, h: 20, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n1-top-3', x: 1540, y: 455, w: 310, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    // High Attic Secret Reliquary Loft (y = 310, sealed at x=1910)
    { id: 'n1-attic-floor', x: 1860, y: 365, w: 460, h: 26, style: 'nocturne_buttress_wall' },
    { id: 'n1-attic-ceil', x: 1890, y: 170, w: 430, h: 28, style: 'nocturne_buttress_wall' },
    { id: 'n1-attic-back', x: 2290, y: 170, w: 36, h: 220, style: 'nocturne_buttress_wall' },
    { id: 'n1-sky-br2', x: 2370, y: 520, w: 265, h: 20, oneWay: true, style: 'nocturne_stained_bridge' },
    { id: 'n1-top-4', x: 2710, y: 540, w: 340, h: 24, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n1-top-5', x: 3120, y: 410, w: 300, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    { id: 'n1-sky-br3', x: 3500, y: 525, w: 255, h: 20, oneWay: true, style: 'nocturne_stained_bridge' },
    { id: 'n1-top-6', x: 3730, y: 690, w: 260, h: 22, oneWay: true, style: 'gothic_chandelier' },

    // === BOSS ARENA MULTI-TIER BATTLEMENTS (Baron Bloodfang) ===
    { id: 'n1-bf-l', x: 4250, y: N1_FLOOR - 24, w: 96, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n1-bf-r', x: 5110, y: N1_FLOOR - 24, w: 96, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n1-bp-l', x: 4390, y: N1_FLOOR - 140, w: 205, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n1-bp-r', x: 4860, y: N1_FLOOR - 140, w: 205, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n1-br-mid', x: 4595, y: N1_FLOOR - 300, w: 265, h: 20, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n1-br-hi-l', x: 4310, y: N1_FLOOR - 455, w: 205, h: 22, oneWay: true, style: 'nocturne_gargoyle_perch' },
    { id: 'n1-br-hi-r', x: 4935, y: N1_FLOOR - 455, w: 205, h: 22, oneWay: true, style: 'nocturne_gargoyle_perch' },
  ],
  customSecretWalls: [
    // Deep Moat-Sewer Reliquary Wall
    { id: 'n1-sw-sewer', x: 2410, y: N1_SUB2 - 174, w: 38, h: 174, hp: 3, rewardRelic: true, blocking: true },
    // High Rooftop Attic Vault Wall
    { id: 'n1-sw-attic', x: 1920, y: 198, w: 36, h: 167, hp: 3, rewardRelic: false, blocking: true },
  ],
  torches: [
    { x: 180, y: N1_FLOOR - 110, phase: 0.2 },
    { x: 640, y: N1_FLOOR - 110, phase: 1.4 },
    { x: 1520, y: N1_FLOOR - 110, phase: 2.6 },
    { x: 2880, y: N1_FLOOR - 110, phase: 0.8 },
    { x: 4480, y: N1_FLOOR - 125, phase: 1.9 },
    { x: 4980, y: N1_FLOOR - 125, phase: 3.1 },
    // Upper Rooftop Torches
    { x: 1000, y: 465, phase: 0.7 },
    { x: 1690, y: 365, phase: 2.1 },
    { x: 3260, y: 325, phase: 1.5 },
    // Subterranean Sewer & Crypt Torches
    { x: 1260, y: N1_SUB1 - 80, phase: 0.9 },
    { x: 1820, y: N1_SUB2 - 90, phase: 2.4 },
    { x: 2620, y: N1_SUB2 - 90, phase: 3.3 },
    { x: 3320, y: N1_SUB1 - 15, phase: 1.2 },
  ],
  interactables: [
    { id: 'n1-brazier', kind: 'brazier', x: 210, y: N1_FLOOR, label: 'Gatehouse Brazier (+2 MP)', used: false },
    { id: 'n1-attic-cache', kind: 'secret_cache', x: 2120, y: 365, label: 'Gargoyle Attic Reliquary (+Shards & Relic)', used: false },
    { id: 'n1-shrine', kind: 'shrine', x: 3260, y: 410, label: 'Moonlit Spire Shrine (Ignite Weapon)', used: false },
    { id: 'n1-altar', kind: 'upgrade_altar', x: 1710, y: N1_FLOOR, label: 'Courtyard Relic Altar (Choose 1 of 3)', used: false },
    { id: 'n1-sewer-vault', kind: 'secret_cache', x: 2610, y: N1_SUB2, label: 'Flooded Moat-Vault Coffer (+Potion, Shards & Relic)', used: false },
    { id: 'n1-crypt-chest', kind: 'chest', x: 3340, y: N1_SUB1 + 80, label: 'Bailey Crypt Stash (+Potion & Shards)', used: false },
    { id: 'n1-font', kind: 'fountain', x: 4290, y: N1_FLOOR, label: 'Battlement Font (+2 HP / +2 MP)', used: false },
    { id: 'n1-door', kind: 'exit_door', x: 5200, y: N1_FLOOR, label: 'Enter Stage 2 · Great Clockwork Belfry', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'n1-h1', x: 380, y: N1_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'n1-h2', x: 1380, y: N1_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'n1-h3', x: 2820, y: N1_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'n1-h4', x: 1320, y: N1_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) => buildEnemies(N1_SPAWNS, 0, m, f),
};

// ----------------------------------------------------------------------------
// STAGE 2: THE GREAT CLOCKWORK BELFRY (5480 x 1780)
// Top Layers: 4-Tier Vertical Switchback Bell-Tower & Apex Spire Vault (y = 210..760)
// Mid Layer:  Escapement Galleries, Bronze Gear-Belts & Boss Foundry (y = 780..1080)
// Bottom Layers: Deep Pendulum Counterweight Pit & Oil-Cistern Undercroft (y = 1330..1610)
// ----------------------------------------------------------------------------
const N2_W = 5480;
const N2_FLOOR = 1080;
const N2_SUB1 = 1330;
const N2_SUB2 = 1610;
const N2_H = 1780;

const N2_SPAWNS: EnemySpawn[] = [
  // Main Belfry Deck
  { type: 'bell_automaton', x: 590, y: N2_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'bell_automaton', x: 1680, y: N2_FLOOR, facing: 1, patrolRadius: 130 },
  { type: 'crimson_bride', x: 2150, y: N2_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'bell_automaton', x: 3180, y: N2_FLOOR - 60, facing: 1, patrolRadius: 145 },
  { type: 'crimson_bride', x: 3560, y: N2_FLOOR - 60, facing: -1, patrolRadius: 110 },
  // High Switchback Clockwork Shaft & Apex Spire Vault
  { type: 'stone_sentinel', x: 960, y: 690, facing: -1, patrolRadius: 155 },
  { type: 'blood_acolyte', x: 1220, y: 495, facing: -1, patrolRadius: 75 },
  { type: 'blood_acolyte', x: 1980, y: 310, facing: -1, patrolRadius: 85 },
  { type: 'stone_sentinel', x: 2460, y: 540, facing: -1, patrolRadius: 170 },
  { type: 'knight', x: 2660, y: 345, facing: -1, patrolRadius: 70 },
  { type: 'blood_acolyte', x: 3260, y: 470, facing: -1, patrolRadius: 85 },
  { type: 'stone_sentinel', x: 3820, y: 590, facing: -1, patrolRadius: 165 },
  // Subterranean Pendulum Counterweight Pit & Oil-Cistern
  { type: 'bell_automaton', x: 1440, y: N2_SUB1, facing: 1, patrolRadius: 130 },
  { type: 'skeleton', x: 1980, y: N2_SUB2, facing: -1, patrolRadius: 145 },
  { type: 'bell_automaton', x: 2680, y: N2_SUB2, facing: -1, patrolRadius: 135 },
  { type: 'bat', x: 3060, y: N2_SUB1 + 40, facing: -1, patrolRadius: 150 },
  // Stage 2 Boss: Clockwork Colossus
  {
    type: 'boss_colossus',
    x: 5080,
    y: N2_FLOOR,
    facing: -1,
    patrolRadius: 295,
    customName: 'Clockwork Colossus · Belfry Warden',
    customHp: 21,
    isBigBoss: false,
  },
];

const NOCTURNE_STAGE_2: StageDef = {
  index: 1,
  roomNumber: 2,
  raidId: 'nocturne_castle',
  environment: 'castle',
  name: 'Stage 2/5 · Great Clockwork Belfry',
  bossName: 'Clockwork Colossus · Belfry Warden',
  worldWidth: N2_W,
  worldHeight: N2_H,
  floorY: N2_FLOOR,
  bossZoneStartX: 4320,
  exitDoorX: 5365,
  theme: {
    skyTop: '#140c06',
    skyBottom: '#422914',
    moonColor: '#fde68a',
    parallaxColor: '#21160b',
    archColor: 'rgba(66, 44, 22, 0.72)',
    windowColor: 'rgba(245, 158, 11, 0.26)',
    stoneFill: '#2c2017',
    stoneTop: '#92673d',
    bossFloorTop: '#b45309',
  },
  platforms: [
    { id: 'n2-wall-l', x: -40, y: 0, w: 40, h: N2_H, style: 'pillar' },
    { id: 'n2-wall-r', x: N2_W, y: 0, w: 40, h: N2_H, style: 'pillar' },

    // === MAIN BELFRY FLOOR (with Counterweight Pit Grates) ===
    { id: 'n2-g1', x: 0, y: N2_FLOOR, w: 940, h: 700, style: 'nocturne_buttress_wall' },
    { id: 'n2-grate-1', x: 940, y: N2_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n2-g2', x: 1075, y: N2_FLOOR, w: 1225, h: 48, style: 'nocturne_bell_deck' },
    { id: 'n2-grate-2', x: 2300, y: N2_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n2-g3', x: 2435, y: N2_FLOOR, w: 325, h: 48, style: 'nocturne_buttress_wall' },
    // Raised Pendulum Foundry Deck (y = N2_FLOOR - 60)
    { id: 'n2-g4', x: 2760, y: N2_FLOOR - 60, w: 1020, h: 108, style: 'nocturne_buttress_wall' },
    { id: 'n2-grate-3', x: 3780, y: N2_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n2-g5', x: 3915, y: N2_FLOOR, w: 405, h: 700, style: 'nocturne_buttress_wall' },
    // Boss Arena: Great Bell-Chamber
    { id: 'n2-boss-floor', x: 4320, y: N2_FLOOR, w: 1160, h: 700, style: 'nocturne_throne_marble' },

    // === BOTTOM STRATA: PENDULUM COUNTERWEIGHT PIT & OIL-CISTERN (x = 940..3915) ===
    // Stratum -1: Sub-Gear Maintenance Decks (SUB1 = 1330)
    { id: 'n2-sub1-step', x: 960, y: N2_FLOOR + 130, w: 130, h: 18, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-sub1-a', x: 1140, y: N2_SUB1, w: 540, h: 26, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-sub1-b', x: 1940, y: N2_SUB1, w: 480, h: 26, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
    { id: 'n2-sub1-c', x: 2880, y: N2_SUB1, w: 560, h: 26, oneWay: true, style: 'nocturne_bell_deck' },
    // Stratum -2: Deep Oil-Cistern Floor (SUB2 = 1610)
    { id: 'n2-sub2-floor', x: 940, y: N2_SUB2, w: 2975, h: 170, style: 'nocturne_catacomb_slab' },
    { id: 'n2-oil-cur1', x: 1320, y: N2_SUB2 - 20, w: 460, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n2-oil-cur2', x: 2140, y: N2_SUB2 - 20, w: 460, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n2-sub-organ-mid', x: 2310, y: N2_SUB2 - 24, w: 110, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n2-sub-organ-end', x: 3790, y: N2_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    // Sealed Underground Escapement Treasury (blocking secret wall at x = 3360)
    { id: 'n2-sub-vault-ceil', x: 3320, y: N2_SUB2 - 210, w: 430, h: 32, style: 'nocturne_catacomb_slab' },
    { id: 'n2-sub-vault-back', x: 3720, y: N2_SUB2 - 210, w: 36, h: 210, style: 'nocturne_catacomb_slab' },

    // === MID & TOP STRATA: 4-TIER VERTICAL SWITCHBACK CLOCKWORK TOWER (y = 215..940) ===
    // West Switchback Shaft (x = 420..1580)
    { id: 'n2-sw-1', x: 420, y: 940, w: 230, h: 22, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-sw-2', x: 740, y: 820, w: 265, h: 22, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
    { id: 'n2-sw-3', x: 1090, y: 695, w: 255, h: 22, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-sw-4', x: 720, y: 555, w: 265, h: 22, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
    { id: 'n2-sw-5', x: 1080, y: 445, w: 290, h: 22, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-organ-w', x: 810, y: N2_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    // Central Belfry Apex Loft & Clocksmith Secret Chamber (y = 215..365)
    { id: 'n2-apex-1', x: 1470, y: 365, w: 280, h: 22, oneWay: true, style: 'nocturne_stained_bridge' },
    { id: 'n2-apex-2', x: 1840, y: 310, w: 320, h: 24, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-apex-sec-floor', x: 2220, y: 310, w: 460, h: 26, style: 'nocturne_buttress_wall' },
    { id: 'n2-apex-sec-ceil', x: 2250, y: 120, w: 430, h: 26, style: 'nocturne_buttress_wall' },
    { id: 'n2-apex-sec-back', x: 2650, y: 120, w: 34, h: 215, style: 'nocturne_buttress_wall' },

    // Mid-East Gear Escapement Tiers
    { id: 'n2-mid-1', x: 1520, y: 880, w: 260, h: 22, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
    { id: 'n2-mid-2', x: 1880, y: 745, w: 270, h: 22, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-mid-3', x: 2260, y: 635, w: 260, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n2-organ-m', x: 2040, y: N2_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    // East Pendulum Chime Galleries descending toward Boss Foundry
    { id: 'n2-east-hi1', x: 2760, y: 470, w: 290, h: 22, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-east-hi2', x: 3140, y: 370, w: 310, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n2-east-mid1', x: 2910, y: 830, w: 270, h: 22, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
    { id: 'n2-east-mid2', x: 3320, y: 700, w: 270, h: 22, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n2-east-hi3', x: 3560, y: 545, w: 280, h: 22, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-organ-e', x: 3980, y: N2_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    // === BOSS ARENA: GREAT BELL-CHAMBER ===
    { id: 'n2-bf-l', x: 4370, y: N2_FLOOR - 24, w: 96, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n2-bf-r', x: 5280, y: N2_FLOOR - 24, w: 96, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n2-bp-l', x: 4520, y: N2_FLOOR - 140, w: 215, h: 22, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
    { id: 'n2-bp-r', x: 5010, y: N2_FLOOR - 140, w: 215, h: 22, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
    { id: 'n2-br-mid', x: 4740, y: N2_FLOOR - 315, w: 275, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n2-br-hi-l', x: 4460, y: N2_FLOOR - 470, w: 210, h: 22, oneWay: true, style: 'nocturne_bell_deck' },
    { id: 'n2-br-hi-r', x: 5070, y: N2_FLOOR - 470, w: 210, h: 22, oneWay: true, style: 'nocturne_bell_deck' },
  ],
  customSecretWalls: [
    // Deep Counterweight Escapement Vault
    { id: 'n2-sw-pit', x: 3360, y: N2_SUB2 - 178, w: 38, h: 178, hp: 3, rewardRelic: true, blocking: true },
    // Apex Clocksmith Chamber Wall
    { id: 'n2-sw-apex', x: 2275, y: 146, w: 36, h: 164, hp: 3, rewardRelic: false, blocking: true },
  ],
  torches: [
    { x: 200, y: N2_FLOOR - 110, phase: 0.4 },
    { x: 1620, y: N2_FLOOR - 110, phase: 1.7 },
    { x: 3240, y: N2_FLOOR - 170, phase: 2.9 },
    { x: 4540, y: N2_FLOOR - 125, phase: 0.6 },
    { x: 5180, y: N2_FLOOR - 125, phase: 2.1 },
    // High Belfry Torches
    { x: 1200, y: 360, phase: 1.1 },
    { x: 1980, y: 225, phase: 2.5 },
    { x: 3290, y: 285, phase: 0.9 },
    // Subterranean Counterweight Pit Torches
    { x: 1380, y: N2_SUB1 - 80, phase: 1.8 },
    { x: 2240, y: N2_SUB2 - 90, phase: 3.1 },
    { x: 3550, y: N2_SUB2 - 90, phase: 0.5 },
  ],
  interactables: [
    { id: 'n2-brazier', kind: 'brazier', x: 210, y: N2_FLOOR, label: 'Clock Brazier (+2 MP)', used: false },
    { id: 'n2-apex-cache', kind: 'secret_cache', x: 2480, y: 310, label: 'Master Clocksmith Vault (+Shards & Relic)', used: false },
    { id: 'n2-shrine', kind: 'shrine', x: 3290, y: 370, label: 'Flame Gear Shrine (Ignite Weapon)', used: false },
    { id: 'n2-altar', kind: 'upgrade_altar', x: 1800, y: N2_FLOOR, label: 'Belfry Relic Altar (Choose 1 of 3)', used: false },
    { id: 'n2-pit-vault', kind: 'secret_cache', x: 3560, y: N2_SUB2, label: 'Counterweight Treasury (+Potion, Shards & Relic)', used: false },
    { id: 'n2-sub-chest', kind: 'chest', x: 1410, y: N2_SUB1, label: 'Under-Gear Oil Stash (+Potion & Shards)', used: false },
    { id: 'n2-font', kind: 'fountain', x: 4410, y: N2_FLOOR, label: 'Belfry Font (+2 HP / +2 MP)', used: false },
    { id: 'n2-door', kind: 'exit_door', x: 5365, y: N2_FLOOR, label: 'Enter Stage 3 · Hanging Nave Abyss', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'n2-h1', x: 370, y: N2_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'n2-h2', x: 1480, y: N2_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'n2-h3', x: 2940, y: N2_FLOOR - 60, w: 66, h: 96, kind: 'curtain' },
    { id: 'n2-h4', x: 1260, y: N2_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) => buildEnemies(N2_SPAWNS, 0, m, f),
};

// ----------------------------------------------------------------------------
// STAGE 3: THE HANGING NAVE ABYSS (5340 x 1760)
// Top Layers: Upper Triforium Choir-Loft & Rose-Window Skyway (y = 220..640)
// Mid Layer:  Chasm-Spanning Chandeliers & Crumbling Stained Glass (y = 660..1080)
// Bottom Layers: Sub-Nave Catacomb Canal & Sunken Ossuary Bypass (y = 1340..1600)
// ----------------------------------------------------------------------------
const N3_W = 5340;
const N3_FLOOR = 1080;
const N3_SUB1 = 1340;
const N3_SUB2 = 1600;
const N3_H = 1760;

const N3_SPAWNS: EnemySpawn[] = [
  // Mid Nave Piers & Hanging Chandeliers
  { type: 'crimson_bride', x: 540, y: N3_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'stone_sentinel', x: 1180, y: 740, facing: -1, patrolRadius: 155 },
  { type: 'blood_acolyte', x: 1520, y: 840, facing: -1, patrolRadius: 80 },
  { type: 'crimson_bride', x: 1940, y: 655, facing: -1, patrolRadius: 90 },
  { type: 'bat', x: 2440, y: 720, facing: -1, patrolRadius: 170 },
  { type: 'blood_acolyte', x: 2960, y: 655, facing: -1, patrolRadius: 80 },
  { type: 'knight', x: 3560, y: N3_FLOOR, facing: 1, patrolRadius: 130 },
  { type: 'crimson_bride', x: 3820, y: N3_FLOOR, facing: -1, patrolRadius: 110 },
  // Upper Triforium Choir-Loft & Rose-Window Skyway
  { type: 'stone_sentinel', x: 1580, y: 400, facing: -1, patrolRadius: 165 },
  { type: 'blood_acolyte', x: 2120, y: 390, facing: -1, patrolRadius: 90 },
  { type: 'stone_sentinel', x: 2740, y: 410, facing: -1, patrolRadius: 165 },
  { type: 'knight', x: 3680, y: 650, facing: -1, patrolRadius: 75 },
  // Sub-Nave Catacomb Canal & Sunken Ossuary
  { type: 'skeleton', x: 1320, y: N3_SUB2, facing: 1, patrolRadius: 140 },
  { type: 'ghoul', x: 1980, y: N3_SUB2, facing: -1, patrolRadius: 140 },
  { type: 'bat', x: 2560, y: N3_SUB1 + 40, facing: -1, patrolRadius: 160 },
  { type: 'knight', x: 3060, y: N3_SUB2, facing: -1, patrolRadius: 130 },
  // Stage 3 Boss: Hollow Inquisitor
  {
    type: 'boss_malakor',
    x: 4960,
    y: N3_FLOOR - 220,
    facing: -1,
    patrolRadius: 275,
    customName: 'Hollow Inquisitor · High Prelate',
    customHp: 24,
    isBigBoss: false,
  },
];

const NOCTURNE_STAGE_3: StageDef = {
  index: 2,
  roomNumber: 3,
  raidId: 'nocturne_castle',
  environment: 'castle',
  name: 'Stage 3/5 · The Hanging Nave Abyss',
  bossName: 'Hollow Inquisitor · High Prelate',
  worldWidth: N3_W,
  worldHeight: N3_H,
  floorY: N3_FLOOR,
  bossZoneStartX: 4160,
  exitDoorX: 5220,
  theme: {
    skyTop: '#0d0720',
    skyBottom: '#331d63',
    moonColor: '#e9d5ff',
    parallaxColor: '#190f36',
    archColor: 'rgba(46, 28, 79, 0.72)',
    windowColor: 'rgba(139, 92, 246, 0.34)',
    stoneFill: '#241b38',
    stoneTop: '#6d51a3',
    bossFloorTop: '#9d2b6b',
  },
  platforms: [
    { id: 'n3-wall-l', x: -40, y: 0, w: 40, h: N3_H, style: 'pillar' },
    { id: 'n3-wall-r', x: N3_W, y: 0, w: 40, h: N3_H, style: 'pillar' },

    // === MAIN NAVE ENTRY, SANCTUARY LANDING & BOSS ALTAR ===
    { id: 'n3-g1', x: 0, y: N3_FLOOR, w: 720, h: 680, style: 'nocturne_buttress_wall' },
    { id: 'n3-grate-in', x: 720, y: N3_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    // Far Nave Landing & Boss Sanctuary
    { id: 'n3-g2', x: 3320, y: N3_FLOOR, w: 380, h: 48, style: 'nocturne_buttress_wall' },
    { id: 'n3-grate-out', x: 3700, y: N3_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n3-g3', x: 3835, y: N3_FLOOR, w: 325, h: 680, style: 'nocturne_buttress_wall' },
    { id: 'n3-boss-floor', x: 4160, y: N3_FLOOR, w: 1180, h: 680, style: 'nocturne_throne_marble' },

    // === BOTTOM STRATA: SUB-NAVE CATACOMB CANAL & SUNKEN OSSUARY (x = 720..3835) ===
    // Continuous Haunted Canal Tunneling Underneath the Entire Hanging Nave Chasm!
    { id: 'n3-sub2-floor', x: 720, y: N3_SUB2, w: 3115, h: 160, style: 'nocturne_catacomb_slab' },
    { id: 'n3-sub1-step-l', x: 760, y: N3_SUB1, w: 220, h: 22, oneWay: true, style: 'nocturne_catacomb_slab' },
    { id: 'n3-sub-cur1', x: 1060, y: N3_SUB2 - 20, w: 480, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n3-sub1-pier1', x: 1620, y: N3_SUB1, w: 280, h: 24, oneWay: true, style: 'nocturne_catacomb_slab' },
    { id: 'n3-sub-organ-1', x: 1710, y: N3_SUB1 - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n3-sub-cur2', x: 1960, y: N3_SUB2 - 20, w: 500, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n3-sub1-pier2', x: 2540, y: N3_SUB1, w: 280, h: 24, oneWay: true, style: 'nocturne_catacomb_slab' },
    { id: 'n3-sub-organ-2', x: 2630, y: N3_SUB1 - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    // Sealed Sub-Nave Sunken Ossuary Shrine (blocking secret wall at x = 3240)
    { id: 'n3-ossuary-ceil', x: 3200, y: N3_SUB2 - 210, w: 440, h: 30, style: 'nocturne_catacomb_slab' },
    { id: 'n3-ossuary-back', x: 3610, y: N3_SUB2 - 210, w: 34, h: 210, style: 'nocturne_catacomb_slab' },
    { id: 'n3-sub-organ-exit', x: 3712, y: N3_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    // === MID STRATUM: HANGING CHANDELIERS & CRUMBLING STAINED-GLASS CHASM ===
    { id: 'n3-organ-start', x: 590, y: N3_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n3-low-1', x: 960, y: 920, w: 250, h: 20, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n3-low-2', x: 1320, y: 840, w: 280, h: 20, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n3-low-3', x: 1710, y: 865, w: 280, h: 20, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n3-low-4', x: 2100, y: 830, w: 270, h: 20, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n3-low-5', x: 2480, y: 870, w: 280, h: 20, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n3-low-6', x: 2890, y: 920, w: 265, h: 20, oneWay: true, style: 'nocturne_stained_bridge' },

    // Mid-High Chandelier & Velvet Choir Tier
    { id: 'n3-mid-1', x: 1020, y: 675, w: 270, h: 22, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n3-mid-2', x: 1390, y: 640, w: 250, h: 20, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n3-mid-3', x: 1760, y: 655, w: 300, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n3-mid-4', x: 2190, y: 670, w: 290, h: 22, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n3-mid-5', x: 2580, y: 645, w: 245, h: 20, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n3-mid-6', x: 2910, y: 660, w: 270, h: 22, oneWay: true, style: 'gothic_chandelier' },

    // === TOP STRATA: UPPER TRIFORIUM CHOIR-LOFT & ROSE-WINDOW SKYWAY (y = 230..445) ===
    { id: 'n3-hi-1', x: 1180, y: 445, w: 290, h: 22, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n3-hi-2', x: 1580, y: 400, w: 285, h: 20, oneWay: true, style: 'nocturne_stained_bridge' },
    { id: 'n3-hi-3', x: 1960, y: 390, w: 320, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n3-hi-4', x: 2380, y: 410, w: 280, h: 20, oneWay: true, style: 'nocturne_stained_bridge' },
    // Rose-Window Attic Secret Alcove (y = 335, sealed at x = 2780)
    { id: 'n3-rose-floor', x: 2740, y: 380, w: 460, h: 26, style: 'nocturne_buttress_wall' },
    { id: 'n3-rose-ceil', x: 2770, y: 185, w: 430, h: 26, style: 'nocturne_buttress_wall' },
    { id: 'n3-rose-back', x: 3170, y: 185, w: 34, h: 220, style: 'nocturne_buttress_wall' },
    // East Sanctuary Upper Choir
    { id: 'n3-east-p1', x: 3460, y: 920, w: 230, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n3-east-p2', x: 3560, y: 650, w: 265, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n3-organ-e', x: 3940, y: N3_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    // === BOSS ARENA: HIGH NAVE ALTAR ===
    { id: 'n3-bf-l', x: 4210, y: N3_FLOOR - 24, w: 96, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n3-bf-r', x: 5130, y: N3_FLOOR - 24, w: 96, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n3-bp-l', x: 4360, y: N3_FLOOR - 140, w: 200, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n3-bp-r', x: 4860, y: N3_FLOOR - 140, w: 200, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n3-br-mid', x: 4580, y: N3_FLOOR - 310, w: 265, h: 20, oneWay: true, style: 'nocturne_stained_bridge' },
    { id: 'n3-br-hi', x: 4570, y: N3_FLOOR - 490, w: 280, h: 22, oneWay: true, style: 'gothic_chandelier' },
  ],
  customSecretWalls: [
    // Sunken Nave Ossuary Vault
    { id: 'n3-sw-ossuary', x: 3240, y: N3_SUB2 - 180, w: 38, h: 180, hp: 3, rewardRelic: true, blocking: true },
    // Rose-Window Choir Vault
    { id: 'n3-sw-rose', x: 2795, y: 211, w: 36, h: 169, hp: 3, rewardRelic: false, blocking: true },
  ],
  torches: [
    { x: 210, y: N3_FLOOR - 110, phase: 0.3 },
    { x: 3480, y: N3_FLOOR - 110, phase: 1.9 },
    { x: 4460, y: N3_FLOOR - 125, phase: 0.7 },
    { x: 5020, y: N3_FLOOR - 125, phase: 2.5 },
    // Choir Loft Torches
    { x: 1320, y: 360, phase: 1.2 },
    { x: 2120, y: 300, phase: 2.8 },
    // Sub-Nave Catacomb Canal Torches
    { x: 1220, y: N3_SUB2 - 90, phase: 0.9 },
    { x: 2240, y: N3_SUB2 - 90, phase: 2.1 },
    { x: 3420, y: N3_SUB2 - 90, phase: 3.4 },
  ],
  interactables: [
    { id: 'n3-brazier', kind: 'brazier', x: 210, y: N3_FLOOR, label: 'Nave Brazier (+2 MP)', used: false },
    { id: 'n3-choir-chest', kind: 'chest', x: 1325, y: 445, label: 'Triforium Choir Chest (+Potion & Shards)', used: false },
    { id: 'n3-shrine', kind: 'shrine', x: 2120, y: 390, label: 'Rose-Window Shrine (Empower Blade)', used: false },
    { id: 'n3-rose-vault', kind: 'secret_cache', x: 2990, y: 380, label: 'Rose-Window Attic Reliquary (+Shards & Relic)', used: false },
    { id: 'n3-altar', kind: 'upgrade_altar', x: 3530, y: N3_FLOOR, label: 'Nave Relic Altar (Choose 1 of 3)', used: false },
    { id: 'n3-ossuary-vault', kind: 'secret_cache', x: 3420, y: N3_SUB2, label: 'Sunken Nave Ossuary (+Potion, Shards & Relic)', used: false },
    { id: 'n3-font', kind: 'fountain', x: 4260, y: N3_FLOOR, label: 'Nave Font (+2 HP / +2 MP)', used: false },
    { id: 'n3-door', kind: 'exit_door', x: 5220, y: N3_FLOOR, label: 'Enter Stage 4 · Crimson Sanctum', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'n3-h1', x: 380, y: N3_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'n3-h2', x: 3420, y: N3_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'n3-h3', x: 1760, y: N3_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) => buildEnemies(N3_SPAWNS, 1, m, f),
};

// ----------------------------------------------------------------------------
// STAGE 4: CRIMSON SANCTUM & BLOOD-RELIQUARY (5500 x 1800)
// Top Layers: Flying-Buttress Attic Spires & Velvet Cloister Lofts (y = 210..700)
// Mid Layer:  Sacrificial Colonnade & Opera-Box Abbey (y = 720..1080)
// Bottom Layers: 2-Tier Sanguine Blood-Cellar & Flooded Blood-Aqueduct (y = 1330..1620)
// ----------------------------------------------------------------------------
const N4_W = 5500;
const N4_FLOOR = 1080;
const N4_SUB1 = 1330;
const N4_SUB2 = 1620;
const N4_H = 1800;

const N4_SPAWNS: EnemySpawn[] = [
  // Main Abbey Floor
  { type: 'bell_automaton', x: 640, y: N4_FLOOR, facing: 1, patrolRadius: 130 },
  { type: 'blood_acolyte', x: 1460, y: N4_FLOOR, facing: -1, patrolRadius: 105 },
  { type: 'crimson_bride', x: 1860, y: N4_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'knight', x: 2660, y: N4_FLOOR, facing: -1, patrolRadius: 125 },
  { type: 'crimson_bride', x: 3460, y: N4_FLOOR, facing: -1, patrolRadius: 120 },
  // Upper Velvet Cloisters & Flying-Buttress Attic Spires
  { type: 'stone_sentinel', x: 960, y: 590, facing: -1, patrolRadius: 165 },
  { type: 'blood_acolyte', x: 1580, y: 420, facing: -1, patrolRadius: 85 },
  { type: 'stone_sentinel', x: 2220, y: 540, facing: -1, patrolRadius: 175 },
  { type: 'knight', x: 2880, y: 430, facing: -1, patrolRadius: 85 },
  { type: 'bat', x: 3560, y: 480, facing: -1, patrolRadius: 165 },
  { type: 'blood_acolyte', x: 3820, y: 600, facing: -1, patrolRadius: 80 },
  // Two-Tier Sanguine Blood-Cellar & Deep Blood-Aqueduct
  { type: 'crimson_bride', x: 1380, y: N4_SUB1, facing: 1, patrolRadius: 120 },
  { type: 'knight', x: 2040, y: N4_SUB2, facing: -1, patrolRadius: 145 },
  { type: 'blood_acolyte', x: 2740, y: N4_SUB1, facing: -1, patrolRadius: 110 },
  { type: 'bell_automaton', x: 3180, y: N4_SUB2, facing: -1, patrolRadius: 140 },
  // Stage 4 Boss: Obsidian Gargoyle Lord
  {
    type: 'boss_gargoyle_king',
    x: 5120,
    y: N4_FLOOR - 210,
    facing: -1,
    patrolRadius: 295,
    customName: 'Obsidian Gargoyle Lord · Spire Sovereign',
    customHp: 28,
    isBigBoss: false,
  },
];

const NOCTURNE_STAGE_4: StageDef = {
  index: 3,
  roomNumber: 4,
  raidId: 'nocturne_castle',
  environment: 'castle',
  name: 'Stage 4/5 · Crimson Sanctum & Blood-Reliquary',
  bossName: 'Obsidian Gargoyle Lord · Spire Sovereign',
  worldWidth: N4_W,
  worldHeight: N4_H,
  floorY: N4_FLOOR,
  bossZoneStartX: 4340,
  exitDoorX: 5390,
  theme: {
    skyTop: '#16040a',
    skyBottom: '#4c1324',
    moonColor: '#fb7185',
    parallaxColor: '#290a13',
    archColor: 'rgba(69, 18, 31, 0.72)',
    windowColor: 'rgba(225, 29, 72, 0.34)',
    stoneFill: '#2e1620',
    stoneTop: '#882b48',
    bossFloorTop: '#be123c',
  },
  platforms: [
    { id: 'n4-wall-l', x: -40, y: 0, w: 40, h: N4_H, style: 'pillar' },
    { id: 'n4-wall-r', x: N4_W, y: 0, w: 40, h: N4_H, style: 'pillar' },

    // === MAIN ABBEY FLOOR (with 3 Grate Hatches into Two-Tier Blood-Cellar) ===
    { id: 'n4-g1', x: 0, y: N4_FLOOR, w: 920, h: 720, style: 'nocturne_buttress_wall' },
    { id: 'n4-grate-1', x: 920, y: N4_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n4-g2', x: 1055, y: N4_FLOOR, w: 1125, h: 48, style: 'nocturne_buttress_wall' },
    { id: 'n4-grate-2', x: 2180, y: N4_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n4-g3', x: 2315, y: N4_FLOOR, w: 1365, h: 48, style: 'nocturne_buttress_wall' },
    { id: 'n4-grate-3', x: 3680, y: N4_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n4-g4', x: 3815, y: N4_FLOOR, w: 525, h: 720, style: 'nocturne_buttress_wall' },
    // Boss Arena: Obsidian Spire Sanctum
    { id: 'n4-boss-floor', x: 4340, y: N4_FLOOR, w: 1160, h: 720, style: 'nocturne_throne_marble' },

    // === BOTTOM STRATA: TWO-LEVEL SANGUINE BLOOD-CELLAR (x = 920..3815) ===
    // Stratum -1: Upper Cloister Crypt (SUB1 = 1330)
    { id: 'n4-sub1-step', x: 940, y: N4_FLOOR + 130, w: 130, h: 18, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n4-sub1-a', x: 1120, y: N4_SUB1, w: 540, h: 26, oneWay: true, style: 'nocturne_catacomb_slab' },
    { id: 'n4-sub1-b', x: 2440, y: N4_SUB1, w: 540, h: 26, oneWay: true, style: 'nocturne_catacomb_slab' },
    // Stratum -2: Deep Flooded Blood-Aqueduct (SUB2 = 1620)
    { id: 'n4-sub2-floor', x: 920, y: N4_SUB2, w: 2895, h: 180, style: 'nocturne_catacomb_slab' },
    { id: 'n4-blood-cur1', x: 1340, y: N4_SUB2 - 20, w: 460, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n4-sub-organ-m', x: 2190, y: N4_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n4-blood-cur2', x: 2440, y: N4_SUB2 - 20, w: 460, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n4-sub-organ-e', x: 3692, y: N4_SUB2 - 24, w: 112, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    // Sealed Deep Blood-Reliquary Chamber (blocking secret wall at x = 3280)
    { id: 'n4-sub-vault-ceil', x: 3240, y: N4_SUB2 - 210, w: 410, h: 32, style: 'nocturne_catacomb_slab' },
    { id: 'n4-sub-vault-back', x: 3620, y: N4_SUB2 - 210, w: 34, h: 210, style: 'nocturne_catacomb_slab' },

    // === MID STRATUM: OPERA-BOX COLONNADES & GEAR GALLERIES ===
    { id: 'n4-p1a', x: 320, y: 950, w: 205, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n4-p1b', x: 610, y: 830, w: 225, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n4-organ-1', x: 800, y: N4_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    { id: 'n4-p2a', x: 1260, y: 925, w: 255, h: 22, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
    { id: 'n4-p2b', x: 1650, y: 810, w: 265, h: 22, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
    { id: 'n4-organ-2', x: 2040, y: N4_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },

    { id: 'n4-p3a', x: 2460, y: 920, w: 250, h: 22, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n4-p3b', x: 2820, y: 800, w: 250, h: 20, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n4-organ-3', x: 3180, y: N4_FLOOR - 24, w: 104, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n4-p4a', x: 3560, y: 860, w: 230, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },

    // === TOP STRATA: FLYING-BUTTRESS ATTIC SPIRES & RELIQUARY LOFTS (y = 220..650) ===
    { id: 'n4-top-1', x: 460, y: 635, w: 270, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n4-top-2', x: 840, y: 495, w: 280, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    { id: 'n4-sky-br1', x: 1200, y: 460, w: 230, h: 20, oneWay: true, style: 'nocturne_stained_bridge', crumbling: true },
    { id: 'n4-top-3', x: 1500, y: 420, w: 300, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    // High Attic Blood-Spire Vault (y = 330, sealed at x = 1920)
    { id: 'n4-attic-floor', x: 1870, y: 365, w: 460, h: 26, style: 'nocturne_buttress_wall' },
    { id: 'n4-attic-ceil', x: 1900, y: 170, w: 430, h: 26, style: 'nocturne_buttress_wall' },
    { id: 'n4-attic-back', x: 2300, y: 170, w: 34, h: 220, style: 'nocturne_buttress_wall' },
    { id: 'n4-top-4', x: 2440, y: 540, w: 280, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n4-top-5', x: 2790, y: 430, w: 300, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    { id: 'n4-sky-br2', x: 3200, y: 520, w: 260, h: 20, oneWay: true, style: 'nocturne_stained_bridge' },
    { id: 'n4-top-6', x: 3640, y: 600, w: 310, h: 22, oneWay: true, style: 'gothic_chandelier' },

    // === BOSS ARENA: OBSIDIAN GARGOYLE LORD'S SPIRE ===
    { id: 'n4-bf-l', x: 4390, y: N4_FLOOR - 24, w: 96, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n4-bf-r', x: 5300, y: N4_FLOOR - 24, w: 96, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n4-bp-l', x: 4540, y: N4_FLOOR - 140, w: 205, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n4-bp-r', x: 5040, y: N4_FLOOR - 140, w: 205, h: 20, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n4-br-mid', x: 4760, y: N4_FLOOR - 315, w: 270, h: 20, oneWay: true, style: 'nocturne_stained_bridge' },
    { id: 'n4-br-hi-l', x: 4470, y: N4_FLOOR - 475, w: 210, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    { id: 'n4-br-hi-r', x: 5090, y: N4_FLOOR - 475, w: 210, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
  ],
  customSecretWalls: [
    // Deep Flooded Blood-Aqueduct Vault
    { id: 'n4-sw-cellar', x: 3280, y: N4_SUB2 - 178, w: 38, h: 178, hp: 3, rewardRelic: true, blocking: true },
    // High Flying-Buttress Attic Spire Vault
    { id: 'n4-sw-attic', x: 1930, y: 196, w: 36, h: 169, hp: 3, rewardRelic: false, blocking: true },
  ],
  torches: [
    { x: 200, y: N4_FLOOR - 110, phase: 0.2 },
    { x: 1640, y: N4_FLOOR - 110, phase: 1.8 },
    { x: 2880, y: N4_FLOOR - 110, phase: 2.9 },
    { x: 4580, y: N4_FLOOR - 125, phase: 0.7 },
    { x: 5180, y: N4_FLOOR - 125, phase: 2.4 },
    // Upper Spire Torches
    { x: 960, y: 405, phase: 1.1 },
    { x: 2940, y: 340, phase: 2.2 },
    // Blood-Cellar Torches
    { x: 1380, y: N4_SUB1 - 80, phase: 1.5 },
    { x: 2040, y: N4_SUB2 - 90, phase: 2.8 },
    { x: 3450, y: N4_SUB2 - 90, phase: 0.6 },
  ],
  interactables: [
    { id: 'n4-brazier', kind: 'brazier', x: 200, y: N4_FLOOR, label: 'Blood Brazier (+2 MP)', used: false },
    { id: 'n4-attic-vault', kind: 'secret_cache', x: 2130, y: 365, label: 'Spire Attic Reliquary (+Shards & Relic)', used: false },
    { id: 'n4-shrine', kind: 'shrine', x: 2940, y: 430, label: 'Sanguine Spire Shrine (Ignite Weapon)', used: false },
    { id: 'n4-altar', kind: 'upgrade_altar', x: 1660, y: N4_FLOOR, label: 'Sanctum Relic Altar (Choose 1 of 3)', used: false },
    { id: 'n4-cellar-chest', kind: 'chest', x: 1390, y: N4_SUB1, label: 'Blood-Cellar Coffer (+Potion & Shards)', used: false },
    { id: 'n4-sub-font', kind: 'fountain', x: 2710, y: N4_SUB1, label: 'Crimson Well (+2 HP / +2 MP)', used: false },
    { id: 'n4-cellar-vault', kind: 'secret_cache', x: 3460, y: N4_SUB2, label: 'Deep Blood-Reliquary (+Potion, Shards & Relic)', used: false },
    { id: 'n4-font', kind: 'fountain', x: 4435, y: N4_FLOOR, label: 'Altar Font (+2 HP / +2 MP)', used: false },
    { id: 'n4-door', kind: 'exit_door', x: 5390, y: N4_FLOOR, label: 'Enter Throne of Nocturne (Big Boss)', used: false, locked: true },
  ],
  hidingSpots: [
    { id: 'n4-h1', x: 380, y: N4_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'n4-h2', x: 1300, y: N4_FLOOR, w: 66, h: 96, kind: 'alcove' },
    { id: 'n4-h3', x: 2440, y: N4_FLOOR, w: 66, h: 96, kind: 'curtain' },
    { id: 'n4-h4', x: 1240, y: N4_SUB1, w: 66, h: 96, kind: 'alcove' },
  ],
  createEnemies: (m = 1, f = 0) => buildEnemies(N4_SPAWNS, 2, m, f),
};

// ----------------------------------------------------------------------------
// STAGE 5: THRONE OF NOCTURNE · BLOOD-MOON OPERA CATHEDRAL (2680 x 1580)
// Top Layers: Royal Opera Boxes, Stained-Glass Choir & Crown-Chandelier Loft (y = 330..900)
// Mid Layer:  Grand Blood-Veined Obsidian Marble Throne Floor (y = 1060)
// Bottom Layer: Sub-Floor Pipe-Organ Bellows Crypt beneath twin Grates (y = 1380)
// ----------------------------------------------------------------------------
const N5_W = 2680;
const N5_FLOOR = 1060;
const N5_SUB = 1380;
const N5_H = 1580;

const N5_SPAWNS: EnemySpawn[] = [
  {
    type: 'boss_valerius',
    x: 1780,
    y: N5_FLOOR,
    facing: -1,
    patrolRadius: 620,
    customName: 'Lord Valerius · Crimson Sovereign',
    customHp: 38,
    isBigBoss: true,
    customScaleW: 78,
    customScaleH: 108,
  },
];

const NOCTURNE_STAGE_5: StageDef = {
  index: 4,
  roomNumber: 5,
  raidId: 'nocturne_castle',
  environment: 'castle',
  isBigBossRoom: true,
  name: 'Final Boss · Blood-Moon Opera Cathedral',
  bossName: 'Lord Valerius · Crimson Sovereign',
  worldWidth: N5_W,
  worldHeight: N5_H,
  floorY: N5_FLOOR,
  bossZoneStartX: 380,
  exitDoorX: 2540,
  theme: {
    skyTop: '#120206',
    skyBottom: '#520c1e',
    moonColor: '#ff3b5c',
    parallaxColor: '#260710',
    archColor: 'rgba(64, 15, 28, 0.75)',
    windowColor: 'rgba(220, 38, 38, 0.42)',
    stoneFill: '#241118',
    stoneTop: '#991b1b',
    bossFloorTop: '#dc2626',
  },
  platforms: [
    { id: 'n5-wall-l', x: -40, y: 0, w: 40, h: N5_H, style: 'pillar' },
    { id: 'n5-wall-r', x: N5_W, y: 0, w: 40, h: N5_H, style: 'pillar' },

    // === MAIN THRONE MARBLE FLOOR (with Twin Escape Grates into Pipe-Organ Bellows Crypt!) ===
    { id: 'n5-floor-l', x: 0, y: N5_FLOOR, w: 660, h: 520, style: 'nocturne_throne_marble' },
    { id: 'n5-grate-l', x: 660, y: N5_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n5-floor-mid', x: 795, y: N5_FLOOR, w: 1090, h: 46, style: 'nocturne_throne_marble' },
    { id: 'n5-grate-r', x: 1885, y: N5_FLOOR, w: 135, h: 22, oneWay: true, style: 'grate' },
    { id: 'n5-floor-r', x: 2020, y: N5_FLOOR, w: 660, h: 520, style: 'nocturne_throne_marble' },

    // === BOTTOM STRATUM: SUB-FLOOR PIPE-ORGAN BELLOWS CRYPT (x = 660..2020) ===
    { id: 'n5-sub-floor', x: 660, y: N5_SUB, w: 1360, h: 200, style: 'nocturne_catacomb_slab' },
    { id: 'n5-sub-organ-l', x: 672, y: N5_SUB - 24, w: 110, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n5-sub-organ-r', x: 1898, y: N5_SUB - 24, w: 110, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n5-sub-cur-l', x: 840, y: N5_SUB - 20, w: 320, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: 1 },
    { id: 'n5-sub-cur-r', x: 1520, y: N5_SUB - 20, w: 320, h: 20, oneWay: true, style: 'nocturne_sewer_current', conveyorDir: -1 },
    // Hidden Royal Bellows Alcove (center-left under throne, secret wall at x=1220)
    { id: 'n5-sub-alcove-ceil', x: 1185, y: N5_SUB - 195, w: 310, h: 28, style: 'nocturne_catacomb_slab' },
    { id: 'n5-sub-alcove-back', x: 1465, y: N5_SUB - 195, w: 30, h: 195, style: 'nocturne_catacomb_slab' },

    // === FLANKING PIPE-ORGAN BUTTRESSES & CORNER ACOUSTIC LAUNCHERS ===
    { id: 'n5-organ-l', x: 485, y: N5_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n5-organ-r', x: 2085, y: N5_FLOOR - 24, w: 108, h: 24, oneWay: true, style: 'nocturne_organ_vent' },
    { id: 'n5-pil-l', x: 380, y: N5_FLOOR - 220, w: 72, h: 220, style: 'nocturne_buttress_wall' },
    { id: 'n5-pil-r', x: 2228, y: N5_FLOOR - 220, w: 72, h: 220, style: 'nocturne_buttress_wall' },

    // === TOP STRATA: 3-TIER OPERA BOXES, STAINED-GLASS CHOIR & CROWN CHANDELIER LOFT ===
    // Tier 1: Royal Velvet Opera Boxes
    { id: 'n5-t1-l', x: 640, y: 905, w: 260, h: 22, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n5-t1-c', x: 1190, y: 825, w: 300, h: 22, oneWay: true, style: 'nocturne_velvet_dais' },
    { id: 'n5-t1-r', x: 1780, y: 905, w: 260, h: 22, oneWay: true, style: 'nocturne_velvet_dais' },
    // Tier 2: Backlit Stained-Glass Choir Bridges & Chandeliers
    { id: 'n5-t2-l', x: 560, y: 695, w: 270, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n5-t2-c', x: 1140, y: 615, w: 400, h: 22, oneWay: true, style: 'nocturne_stained_bridge' },
    { id: 'n5-t2-r', x: 1850, y: 695, w: 270, h: 22, oneWay: true, style: 'gothic_chandelier' },
    // Tier 3: Soaring Crown-Chandelier Loft & Gargoyle Overlooks
    { id: 'n5-t3-l', x: 690, y: 465, w: 245, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
    { id: 'n5-t3-c', x: 1165, y: 390, w: 350, h: 22, oneWay: true, style: 'gothic_chandelier' },
    { id: 'n5-t3-r', x: 1745, y: 465, w: 245, h: 24, oneWay: true, style: 'nocturne_gargoyle_perch' },
  ],
  customSecretWalls: [
    // Sub-Floor Sovereign Bellows Cache
    { id: 'n5-sw-bellows', x: 1215, y: N5_SUB - 167, w: 36, h: 167, hp: 3, rewardRelic: true, blocking: true },
  ],
  torches: [
    { x: 240, y: N5_FLOOR - 125, phase: 0.2 },
    { x: 680, y: N5_FLOOR - 135, phase: 1.4 },
    { x: 1340, y: N5_FLOOR - 155, phase: 2.3 },
    { x: 2000, y: N5_FLOOR - 135, phase: 0.8 },
    { x: 2440, y: N5_FLOOR - 125, phase: 2.9 },
    // Upper Cathedral Gallery Torches
    { x: 770, y: 800, phase: 1.1 },
    { x: 1910, y: 800, phase: 2.4 },
    { x: 1340, y: 520, phase: 0.5 },
    // Sub-Floor Bellows Crypt Torches
    { x: 960, y: N5_SUB - 85, phase: 1.7 },
    { x: 1720, y: N5_SUB - 85, phase: 3.1 },
  ],
  interactables: [
    { id: 'n5-font', kind: 'fountain', x: 185, y: N5_FLOOR, label: 'Cathedral Blood-Font (+2 HP / +2 MP)', used: false },
    { id: 'n5-brazier', kind: 'brazier', x: 300, y: N5_FLOOR, label: 'Royal Organ Brazier (+2 MP)', used: false },
    { id: 'n5-sub-cache', kind: 'secret_cache', x: 1360, y: N5_SUB, label: 'Sovereign Bellows Vault (+Potion, Shards & Relic)', used: false },
    { id: 'n5-door', kind: 'exit_door', x: 2540, y: N5_FLOOR, label: 'Claim Sovereign Victory & Return to Camp', used: false, locked: true },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) => buildEnemies(N5_SPAWNS, 0, m, f),
};

export const NOCTURNE_RAID_ROOMS: StageDef[] = [
  NOCTURNE_STAGE_1,
  NOCTURNE_STAGE_2,
  NOCTURNE_STAGE_3,
  NOCTURNE_STAGE_4,
  NOCTURNE_STAGE_5,
];

import { buildEnemies, EnemySpawn, withUndergroundPassage } from './level';
import { Platform, StageDef } from './types';

const FLOOR = 860;
const HEIGHT = 1080;

// ============================================================================
// RAID 5: THE MUSHROOM KINGDOM (4 Fungal Realms + Mycelium Sovereign!)
// Signature Gimmick: Bouncy Toadstool Spring-Caps ('bounce_cap') + Towering
// Vertical Canopy Climbs + 100% Bespoke Fungal Enemies (Spore Hopper,
// Mycelium Spitter, Toadstool Roller)!
// ============================================================================
const M1_W = 4160;
const M1_STAGE: StageDef = withUndergroundPassage(
  {
    index: 0,
    roomNumber: 1,
    raidId: 'mushroom_kingdom',
    environment: 'mushroom',
    name: 'Room 1/4 · Bioluminescent Sporewood',
    bossName: 'Mycelial Hulk',
    worldWidth: M1_W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 3180,
    exitDoorX: 4060,
    theme: {
      skyTop: '#061a1b',
      skyBottom: '#133d3a',
      moonColor: '#a7f3d0',
      parallaxColor: '#0c2b29',
      archColor: 'rgba(16, 82, 71, 0.56)',
      windowColor: 'rgba(52, 211, 153, 0.3)',
      stoneFill: '#1c2d2a',
      stoneTop: '#34d399',
      bossFloorTop: '#10b981',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'wall-right', x: M1_W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'm1-g1', x: 0, y: FLOOR, w: 1280, h: 220, style: 'stone' },
      // Bouncy Toadstool launch pads into high canopy rafters!
      { id: 'm1-bounce1', x: 290, y: 836, w: 110, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm1-cap2', x: 470, y: 625, w: 205, h: 20, oneWay: true, style: 'rafter' },
      { id: 'm1-bounce2', x: 730, y: 605, w: 105, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm1-cap4', x: 960, y: 415, w: 260, h: 22, oneWay: true, style: 'rafter' },
      // Split chasm with bouncy mushroom stepping pads!
      { id: 'm1-g2', x: 1410, y: 805, w: 740, h: 275, style: 'stone' },
      { id: 'm1-bounce3', x: 1320, y: 740, w: 105, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm1-cap5', x: 1460, y: 530, w: 220, h: 20, oneWay: true, style: 'rafter' },
      { id: 'm1-cap6', x: 1760, y: 665, w: 190, h: 20, oneWay: true, style: 'bridge' },
      { id: 'm1-cap7', x: 1960, y: 495, w: 230, h: 22, oneWay: true, style: 'rafter' },
      // Sunken glade before boss
      { id: 'm1-g3', x: 2280, y: FLOOR, w: 780, h: 220, style: 'stone' },
      { id: 'm1-bounce4', x: 2370, y: 836, w: 110, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm1-cap9', x: 2560, y: 590, w: 240, h: 20, oneWay: true, style: 'rafter' },
      // Mini-boss arena with side bounce caps!
      { id: 'm1-boss', x: 3200, y: FLOOR, w: 960, h: 220, style: 'boss_floor' },
      { id: 'm1-bp1', x: 3320, y: 836, w: 100, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm1-bp2', x: 3860, y: 836, w: 100, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm1-br', x: 3500, y: 585, w: 290, h: 20, oneWay: true, style: 'rafter' },
    ],
    torches: [
      { x: 170, y: 755, phase: 0.4 },
      { x: 650, y: 755, phase: 1.8 },
      { x: 1120, y: 755, phase: 3.1 },
      { x: 1620, y: 695, phase: 1.2 },
      { x: 2480, y: 755, phase: 2.6 },
      { x: 3420, y: 735, phase: 0.9 },
      { x: 3860, y: 735, phase: 2.5 },
    ],
    interactables: [
      { id: 'm1-brazier', kind: 'brazier', x: 200, y: FLOOR, label: 'Spore Lantern (+2 MP)', used: false },
      { id: 'm1-chest1', kind: 'chest', x: 1090, y: 415, label: 'Canopy Cap Cache (+Potion & Shards)', used: false },
      { id: 'm1-altar', kind: 'upgrade_altar', x: 1760, y: 805, label: 'Mycelium Shrine (Choose 1 of 3)', used: false },
      { id: 'm1-font', kind: 'fountain', x: 3240, y: FLOOR, label: 'Dewdrop Pool (+2 HP / +2 MP)', used: false },
      { id: 'm1-door', kind: 'exit_door', x: 4060, y: FLOOR, label: 'Enter Room 2 · Bouncing Cap Spire', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'm1-h1', x: 410, y: FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'm1-h2', x: 1520, y: 805, w: 66, h: 96, kind: 'curtain' },
      { id: 'm1-h3', x: 2560, y: FLOOR, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'spore_hopper', x: 560, y: FLOOR, facing: -1, patrolRadius: 120 },
          { type: 'mycelium_spitter', x: 580, y: 625, facing: -1, patrolRadius: 50 },
          { type: 'spore_hopper', x: 1060, y: 415, facing: -1, patrolRadius: 85 },
          { type: 'cap_brute', x: 1680, y: 805, facing: -1, patrolRadius: 140 },
          { type: 'mycelium_spitter', x: 2060, y: 495, facing: -1, patrolRadius: 65 },
          { type: 'cap_brute', x: 2740, y: FLOOR, facing: -1, patrolRadius: 140 },
          { type: 'boss_goblin_behemoth', x: 3820, y: FLOOR, facing: -1, patrolRadius: 230, customName: 'Mycelial Hulk', customHp: 15, isBigBoss: false },
        ],
        0,
        m,
        f
      ),
  },
  {
    idPrefix: 'm1',
    startX: 460,
    endX: 1180,
    grateInX: 505,
    grateOutX: 1030,
    chestLabel: 'Root-Tunnel Spore Vault (+Potion & Shards)',
  }
);

const M2_W = 4240;
const M2_STAGE: StageDef = withUndergroundPassage(
  {
    index: 1,
    roomNumber: 2,
    raidId: 'mushroom_kingdom',
    environment: 'mushroom',
    name: 'Room 2/4 · Bouncing Cap Spire',
    bossName: 'Spore Matriarch',
    worldWidth: M2_W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 3260,
    exitDoorX: 4140,
    theme: {
      skyTop: '#0d0c24',
      skyBottom: '#1f2b52',
      moonColor: '#c4b5fd',
      parallaxColor: '#151a38',
      archColor: 'rgba(88, 28, 135, 0.45)',
      windowColor: 'rgba(56, 189, 248, 0.34)',
      stoneFill: '#1f233d',
      stoneTop: '#38bdf8',
      bossFloorTop: '#a855f7',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'wall-right', x: M2_W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'm2-g1', x: 0, y: FLOOR, w: 720, h: 220, style: 'stone' },
      // Vertical Spring-Toadstool Spire!
      { id: 'm2-b0', x: 250, y: 836, w: 115, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm2-t2', x: 430, y: 630, w: 220, h: 18, oneWay: true, style: 'bridge' },
      { id: 'm2-b1', x: 470, y: 606, w: 105, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm2-t4', x: 540, y: 390, w: 260, h: 20, oneWay: true, style: 'rafter' },
      // Mid chasm pillars + bouncy trampoline chain!
      { id: 'm2-pil1', x: 860, y: 740, w: 130, h: 340, style: 'pillar' },
      { id: 'm2-b2', x: 872, y: 716, w: 106, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm2-sky1', x: 1020, y: 455, w: 260, h: 20, oneWay: true, style: 'rafter' },
      { id: 'm2-pil2', x: 1180, y: 675, w: 130, h: 405, style: 'pillar' },
      { id: 'm2-sky2', x: 1350, y: 465, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      // Wide lower meadow with hidden under-tunnel
      { id: 'm2-g2', x: 1460, y: FLOOR, w: 1580, h: 220, style: 'stone' },
      { id: 'm2-b3', x: 1640, y: 836, w: 110, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm2-mid2', x: 1960, y: 585, w: 260, h: 20, oneWay: true, style: 'rafter' },
      { id: 'm2-b4', x: 2420, y: 836, w: 110, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm2-mid4', x: 2660, y: 575, w: 240, h: 20, oneWay: true, style: 'rafter' },
      // Boss chamber
      { id: 'm2-boss', x: 3280, y: FLOOR, w: 960, h: 220, style: 'boss_floor' },
      { id: 'm2-bp1', x: 3420, y: 836, w: 100, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm2-bp2', x: 3860, y: 836, w: 100, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm2-br', x: 3600, y: 575, w: 250, h: 20, oneWay: true, style: 'rafter' },
    ],
    torches: [
      { x: 160, y: 755, phase: 0.2 },
      { x: 920, y: 635, phase: 1.6 },
      { x: 1640, y: 755, phase: 2.9 },
      { x: 2260, y: 755, phase: 1.1 },
      { x: 2820, y: 755, phase: 3.4 },
      { x: 3560, y: 735, phase: 0.7 },
      { x: 3940, y: 735, phase: 2.3 },
    ],
    interactables: [
      { id: 'm2-chest-top', kind: 'chest', x: 660, y: 390, label: 'Spire Apex Cache (+Potion & Shards)', used: false },
      { id: 'm2-altar', kind: 'upgrade_altar', x: 2090, y: 585, label: 'Luminous Cap Relic (Choose 1 of 3)', used: false },
      { id: 'm2-font', kind: 'fountain', x: 3340, y: FLOOR, label: 'Biolume Well (+2 HP / +2 MP)', used: false },
      { id: 'm2-door', kind: 'exit_door', x: 4140, y: FLOOR, label: 'Enter Room 3 · Sunken Spore Chasm', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'm2-h1', x: 1510, y: FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'm2-h2', x: 2300, y: FLOOR, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'mycelium_spitter', x: 540, y: 630, facing: -1, patrolRadius: 50 },
          { type: 'spore_hopper', x: 1120, y: 455, facing: -1, patrolRadius: 95 },
          { type: 'mycelium_spitter', x: 1860, y: FLOOR, facing: -1, patrolRadius: 80 },
          { type: 'cap_brute', x: 2220, y: FLOOR, facing: -1, patrolRadius: 140 },
          { type: 'spore_hopper', x: 2740, y: 575, facing: -1, patrolRadius: 90 },
          { type: 'cap_brute', x: 2860, y: FLOOR, facing: -1, patrolRadius: 120 },
          { type: 'boss_goblin_shaman', x: 3860, y: 650, facing: -1, patrolRadius: 230, customName: 'Spore Matriarch', customHp: 18, isBigBoss: false },
        ],
        1,
        m,
        f
      ),
  },
  {
    idPrefix: 'm2',
    startX: 1780,
    endX: 2760,
    grateInX: 1820,
    grateOutX: 2610,
    chestLabel: 'Mycelium Burrow Vault (+Potion & Shards)',
  }
);

const M3_W = 4180;
const M3_STAGE: StageDef = withUndergroundPassage(
  {
    index: 2,
    roomNumber: 3,
    raidId: 'mushroom_kingdom',
    environment: 'mushroom',
    name: 'Room 3/4 · Sunken Spore Chasm',
    bossName: 'Blight Stalker',
    worldWidth: M3_W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 3200,
    exitDoorX: 4080,
    theme: {
      skyTop: '#061914',
      skyBottom: '#1c3b2c',
      moonColor: '#bbf7d0',
      parallaxColor: '#0c261c',
      archColor: 'rgba(20, 83, 45, 0.62)',
      windowColor: 'rgba(74, 222, 128, 0.28)',
      stoneFill: '#1e2c24',
      stoneTop: '#4ade80',
      bossFloorTop: '#22c55e',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'wall-right', x: M3_W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'm3-g1', x: 0, y: FLOOR, w: 680, h: 220, style: 'stone' },
      // Bouncy Toadstool Chasm Gauntlet — bounce from cap to cap across the abyss!
      { id: 'm3-b1', x: 760, y: 800, w: 130, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm3-b2', x: 1040, y: 740, w: 130, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm3-b3', x: 1310, y: 690, w: 190, h: 18, oneWay: true, style: 'bridge' },
      { id: 'm3-hi1', x: 870, y: 500, w: 240, h: 20, oneWay: true, style: 'rafter' },
      { id: 'm3-hi2', x: 1210, y: 455, w: 250, h: 20, oneWay: true, style: 'rafter' },
      // Island stronghold with under-tunnel
      { id: 'm3-g2', x: 1580, y: FLOOR, w: 1460, h: 220, style: 'stone' },
      { id: 'm3-p1', x: 1750, y: 745, w: 190, h: 18, oneWay: true, style: 'bridge' },
      { id: 'm3-p2', x: 2060, y: 615, w: 240, h: 20, oneWay: true, style: 'rafter' },
      { id: 'm3-b4', x: 2420, y: 836, w: 115, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm3-p4', x: 2660, y: 585, w: 230, h: 20, oneWay: true, style: 'rafter' },
      // Boss zone
      { id: 'm3-boss', x: 3220, y: FLOOR, w: 960, h: 220, style: 'boss_floor' },
      { id: 'm3-bp1', x: 3360, y: 836, w: 100, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm3-bp2', x: 3820, y: 836, w: 100, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm3-br', x: 3550, y: 580, w: 240, h: 20, oneWay: true, style: 'rafter' },
    ],
    torches: [
      { x: 180, y: 755, phase: 0.4 },
      { x: 1720, y: 755, phase: 1.5 },
      { x: 2320, y: 755, phase: 2.7 },
      { x: 2880, y: 755, phase: 0.8 },
      { x: 3520, y: 735, phase: 1.9 },
      { x: 3880, y: 735, phase: 3.1 },
    ],
    interactables: [
      { id: 'm3-chest1', kind: 'chest', x: 1340, y: 455, label: 'High Cap Cache (+Potion & Shards)', used: false },
      { id: 'm3-altar', kind: 'upgrade_altar', x: 2170, y: 615, label: 'Fungal Altar (Choose 1 of 3)', used: false },
      { id: 'm3-font', kind: 'fountain', x: 3280, y: FLOOR, label: 'Nectar Spring (+2 HP / +2 MP)', used: false },
      { id: 'm3-door', kind: 'exit_door', x: 4080, y: FLOOR, label: 'Enter Room 4 · Royal Spore Court', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'm3-h1', x: 310, y: FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: 'm3-h2', x: 1920, y: FLOOR, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'spore_hopper', x: 460, y: FLOOR, facing: -1, patrolRadius: 110 },
          { type: 'mycelium_spitter', x: 990, y: 500, facing: -1, patrolRadius: 65 },
          { type: 'spore_hopper', x: 1900, y: FLOOR, facing: -1, patrolRadius: 120 },
          { type: 'cap_brute', x: 2340, y: FLOOR, facing: 1, patrolRadius: 145 },
          { type: 'mycelium_spitter', x: 2770, y: 585, facing: -1, patrolRadius: 60 },
          { type: 'boss_bone_reaver', x: 3800, y: FLOOR, facing: -1, patrolRadius: 240, customName: 'Blight Stalker', customHp: 22, isBigBoss: false },
        ],
        1,
        m,
        f
      ),
  },
  {
    idPrefix: 'm3',
    startX: 1680,
    endX: 2880,
    grateInX: 1730,
    grateOutX: 2720,
    chestLabel: 'Sunken Mycelium Cache (+Potion & Shards)',
  }
);

const M4_W = 4320;
const M4_STAGE: StageDef = withUndergroundPassage(
  {
    index: 3,
    roomNumber: 4,
    raidId: 'mushroom_kingdom',
    environment: 'mushroom',
    name: 'Room 4/4 · Royal Spore Court',
    bossName: 'Amanita Guard Captain',
    worldWidth: M4_W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 3320,
    exitDoorX: 4220,
    theme: {
      skyTop: '#160824',
      skyBottom: '#2d144a',
      moonColor: '#f5d0fe',
      parallaxColor: '#1f0d36',
      archColor: 'rgba(107, 33, 168, 0.56)',
      windowColor: 'rgba(52, 211, 153, 0.34)',
      stoneFill: '#241a38',
      stoneTop: '#10b981',
      bossFloorTop: '#ec4899',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'wall-right', x: M4_W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
      { id: 'm4-g1', x: 0, y: FLOOR, w: 1460, h: 220, style: 'stone' },
      { id: 'm4-b1', x: 340, y: 836, w: 115, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm4-p2', x: 600, y: 595, w: 260, h: 20, oneWay: true, style: 'rafter' },
      { id: 'm4-b2', x: 1020, y: 836, w: 115, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm4-pil', x: 1590, y: 720, w: 140, h: 360, style: 'pillar' },
      { id: 'm4-g2', x: 1860, y: FLOOR, w: 1320, h: 220, style: 'stone' },
      { id: 'm4-b3', x: 2040, y: 836, w: 115, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm4-p5', x: 2340, y: 585, w: 260, h: 20, oneWay: true, style: 'rafter' },
      { id: 'm4-p6', x: 2740, y: 730, w: 200, h: 18, oneWay: true, style: 'bridge' },
      { id: 'm4-boss', x: 3340, y: FLOOR, w: 980, h: 220, style: 'boss_floor' },
      { id: 'm4-bp1', x: 3480, y: 836, w: 105, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm4-bp2', x: 3940, y: 836, w: 105, h: 24, oneWay: true, style: 'bounce_cap' },
      { id: 'm4-br', x: 3680, y: 575, w: 250, h: 20, oneWay: true, style: 'rafter' },
    ],
    torches: [
      { x: 190, y: 755, phase: 0.3 },
      { x: 880, y: 755, phase: 1.7 },
      { x: 2100, y: 755, phase: 2.4 },
      { x: 2780, y: 755, phase: 3.8 },
      { x: 3600, y: 735, phase: 0.9 },
      { x: 4000, y: 735, phase: 2.1 },
    ],
    interactables: [
      { id: 'm4-chest1', kind: 'chest', x: 740, y: 595, label: 'Royal Cap Chest (+Potion & Shards)', used: false },
      { id: 'm4-altar', kind: 'upgrade_altar', x: 2475, y: 585, label: 'Spore Court Relic (Choose 1 of 3)', used: false },
      { id: 'm4-font', kind: 'fountain', x: 3400, y: FLOOR, label: 'Crown Spring (+2 HP / +2 MP)', used: false },
      { id: 'm4-door', kind: 'exit_door', x: 4220, y: FLOOR, label: 'Enter Throne of the Mycelium Sovereign (Big Boss)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'm4-h1', x: 480, y: FLOOR, w: 66, h: 96, kind: 'curtain' },
      { id: 'm4-h2', x: 2220, y: FLOOR, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          { type: 'cap_brute', x: 720, y: FLOOR, facing: -1, patrolRadius: 145 },
          { type: 'mycelium_spitter', x: 1180, y: FLOOR, facing: -1, patrolRadius: 75 },
          { type: 'cap_brute', x: 2260, y: FLOOR, facing: -1, patrolRadius: 130 },
          { type: 'spore_hopper', x: 2480, y: 585, facing: -1, patrolRadius: 95 },
          { type: 'mycelium_spitter', x: 2840, y: 730, facing: -1, patrolRadius: 65 },
          { type: 'boss_executioner', x: 3920, y: FLOOR, facing: -1, patrolRadius: 240, customName: 'Amanita Guard Captain', customHp: 25, isBigBoss: false },
        ],
        2,
        m,
        f
      ),
  },
  {
    idPrefix: 'm4',
    startX: 1960,
    endX: 3040,
    grateInX: 2010,
    grateOutX: 2880,
    chestLabel: 'Royal Root-Vault (+Potion & Shards)',
  }
);

const M5_W = 1660;
const M5_STAGE: StageDef = {
  index: 4,
  roomNumber: 5,
  raidId: 'mushroom_kingdom',
  environment: 'mushroom',
  isBigBossRoom: true,
  name: 'Final Boss · Mycelium Sovereign Throne',
  bossName: 'Sporelord Amanita · Mycelium Sovereign',
  worldWidth: M5_W,
  worldHeight: HEIGHT,
  floorY: FLOOR,
  bossZoneStartX: 200,
  exitDoorX: 1560,
  theme: {
    skyTop: '#081e1c',
    skyBottom: '#271242',
    moonColor: '#6ee7b7',
    parallaxColor: '#13242b',
    archColor: 'rgba(16, 185, 129, 0.42)',
    windowColor: 'rgba(236, 72, 153, 0.35)',
    stoneFill: '#1a272a',
    stoneTop: '#34d399',
    bossFloorTop: '#ec4899',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
    { id: 'wall-right', x: M5_W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
    { id: 'm5-floor', x: 0, y: FLOOR, w: M5_W, h: 220, style: 'boss_floor' },
    { id: 'm5-cap-l', x: 240, y: 836, w: 120, h: 24, oneWay: true, style: 'bounce_cap' },
    { id: 'm5-cap-c', x: 710, y: 655, w: 240, h: 20, oneWay: true, style: 'rafter' },
    { id: 'm5-cap-r', x: 1290, y: 836, w: 120, h: 24, oneWay: true, style: 'bounce_cap' },
    { id: 'm5-cap-hi', x: 690, y: 495, w: 280, h: 20, oneWay: true, style: 'rafter' },
  ],
  torches: [
    { x: 210, y: 735, phase: 0.5 },
    { x: 600, y: 735, phase: 1.9 },
    { x: 1060, y: 735, phase: 3.1 },
    { x: 1450, y: 735, phase: 0.9 },
  ],
  interactables: [
    { id: 'm5-door', kind: 'exit_door', x: 1560, y: FLOOR, label: 'Claim Mycelial Crown & Return to Camp', used: false, locked: true },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        {
          type: 'boss_mushroom_sovereign',
          x: 1220,
          y: FLOOR,
          facing: -1,
          patrolRadius: 400,
          customName: 'Sporelord Amanita · Mycelium Sovereign',
          customHp: 29,
          isBigBoss: true,
        },
      ],
      0,
      m,
      f
    ),
};

export const MUSHROOM_RAID_ROOMS: StageDef[] = [M1_STAGE, M2_STAGE, M3_STAGE, M4_STAGE, M5_STAGE];

// ============================================================================
// RAID 6: SAND FORTRESS · SUN-SCORCHED DESERT (5 Straightforward Sweeping Stages)
// Signature Gimmick: Blazing Desert Sun Progression (Blinding Noon → Scorching
// Afternoon → Amber Heatwave → Crimson Sunset → Solar Zenith), Long Sweeping
// Stepped Dunes, Sand-Thief Bandit Camps & 5 Bespoke Desert Bosses!
// ============================================================================
const SAND_THEMES: Record<1 | 2 | 3 | 4 | 5, StageDef['theme']> = {
  // Stage 1: Blinding White-Gold High Noon over the Open Dune Sea
  1: {
    skyTop: '#d97706',
    skyBottom: '#fef08a',
    moonColor: '#fffbeb',
    parallaxColor: '#b45309',
    archColor: 'rgba(180, 83, 9, 0.42)',
    windowColor: 'rgba(254, 249, 195, 0.46)',
    stoneFill: '#854d0e',
    stoneTop: '#fde047',
    bossFloorTop: '#fef08a',
  },
  // Stage 2: Scorching Afternoon Heat across the Bandit Oasis Canyon
  2: {
    skyTop: '#b45309',
    skyBottom: '#fde047',
    moonColor: '#fef9c3',
    parallaxColor: '#92400e',
    archColor: 'rgba(146, 64, 14, 0.46)',
    windowColor: 'rgba(254, 240, 138, 0.44)',
    stoneFill: '#78350f',
    stoneTop: '#facc15',
    bossFloorTop: '#fde047',
  },
  // Stage 3: Seething Amber Heatwave along the Sun-Baked Ramparts
  3: {
    skyTop: '#9a3412',
    skyBottom: '#fbbf24',
    moonColor: '#fef08a',
    parallaxColor: '#7c2d12',
    archColor: 'rgba(154, 52, 18, 0.50)',
    windowColor: 'rgba(253, 224, 71, 0.42)',
    stoneFill: '#6b3410',
    stoneTop: '#f59e0b',
    bossFloorTop: '#facc15',
  },
  // Stage 4: Molten Crimson-Gold Sunset down Obelisk Avenue
  4: {
    skyTop: '#7c2d12',
    skyBottom: '#fb923c',
    moonColor: '#fed7aa',
    parallaxColor: '#5c1f0e',
    archColor: 'rgba(124, 45, 18, 0.54)',
    windowColor: 'rgba(251, 146, 60, 0.44)',
    stoneFill: '#5c2810',
    stoneTop: '#fb923c',
    bossFloorTop: '#f59e0b',
  },
  // Stage 5: Blinding Solar Zenith Climax inside Pharaoh-Khan Sethra's Open-Air Sun-Mirror Throne
  5: {
    skyTop: '#b45309',
    skyBottom: '#fef08a',
    moonColor: '#ffffff',
    parallaxColor: '#7c2d12',
    archColor: 'rgba(180, 83, 9, 0.56)',
    windowColor: 'rgba(255, 251, 235, 0.58)',
    stoneFill: '#6b3410',
    stoneTop: '#fde047',
    bossFloorTop: '#fef9c3',
  },
};

function buildSandStage1(): StageDef {
  // Stage 1/5: Open Blazing Dune Sea & Plundered Caravan Road — straightforward sweeping dunes!
  const W = 4820;
  const F = 960;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },
    // Continuous sun-baked desert floor (straightforward long walk, no cheap instant-death pits)
    { id: 'sd1-base', x: 0, y: F, w: 3680, h: 240, style: 'stone' },

    // First sweeping golden dune hill (gentle 55px steps up & down)
    { id: 'sd1-d1a', x: 460, y: F - 55, w: 720, h: 55, style: 'stone' },
    { id: 'sd1-d1b', x: 640, y: F - 115, w: 360, h: 60, style: 'stone' },
    // Wrecked caravan awning perched above first dune valley
    { id: 'sd1-awn1', x: 1220, y: F - 130, w: 240, h: 18, oneWay: true, style: 'bridge' },

    // Mid-way Bandit Camp & Shaded Tent Canopies
    { id: 'sd1-camp-pl', x: 1580, y: F - 125, w: 230, h: 18, oneWay: true, style: 'rafter' },
    { id: 'sd1-camp-hi', x: 1840, y: F - 230, w: 260, h: 18, oneWay: true, style: 'rafter' },
    { id: 'sd1-camp-pl2', x: 2140, y: F - 125, w: 230, h: 18, oneWay: true, style: 'bridge' },

    // Second tall rolling golden dune crest
    { id: 'sd1-d2a', x: 2480, y: F - 58, w: 860, h: 58, style: 'stone' },
    { id: 'sd1-d2b', x: 2660, y: F - 118, w: 500, h: 60, style: 'stone' },
    { id: 'sd1-d2c', x: 2800, y: F - 175, w: 220, h: 57, style: 'stone' },
    // Weathered sandstone arch overlooking the dune crest
    { id: 'sd1-arch', x: 3320, y: F - 135, w: 220, h: 18, oneWay: true, style: 'bridge' },

    // Boss Arena: Sand-Thief Encampment Ring
    { id: 'sd1-boss', x: 3680, y: F, w: W - 3680, h: 240, style: 'boss_floor' },
    { id: 'sd1-bp1', x: 3860, y: F - 115, w: 185, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd1-bp2', x: 4320, y: F - 115, w: 185, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd1-btop', x: 4070, y: F - 235, w: 230, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'sand_thief', x: 560, y: F - 55, facing: -1, patrolRadius: 150 },
    { type: 'sand_archer', x: 820, y: F - 115, facing: -1, patrolRadius: 110 },
    { type: 'scarab_swarmer', x: 1340, y: F, facing: -1, patrolRadius: 160 },
    { type: 'sand_thief', x: 1700, y: F, facing: -1, patrolRadius: 170 },
    { type: 'sand_archer', x: 1970, y: F - 230, facing: -1, patrolRadius: 95 },
    { type: 'dune_stalker', x: 2260, y: F, facing: -1, patrolRadius: 150 },
    { type: 'sand_thief', x: 2740, y: F - 118, facing: -1, patrolRadius: 160 },
    { type: 'sand_archer', x: 2910, y: F - 175, facing: -1, patrolRadius: 85 },
    { type: 'scarab_swarmer', x: 3440, y: F, facing: -1, patrolRadius: 140 },
    {
      type: 'boss_sand_thief',
      x: 4380,
      y: F,
      facing: -1,
      patrolRadius: 280,
      customName: 'Mirage-Blade Tariq · Sand Thief Captain',
      customHp: 24,
      isBigBoss: false,
    },
  ];

  return {
    index: 0,
    roomNumber: 1,
    raidId: 'sand_fortress',
    environment: 'sand',
    name: 'Stage 1/5 · Blazing Dune Sea & Caravan Road',
    bossName: 'Mirage-Blade Tariq · Sand Thief Captain',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 110,
    spawnY: F,
    bossZoneStartX: 3660,
    exitDoorX: W - 110,
    theme: SAND_THEMES[1],
    platforms,
    torches: [
      { x: 220, y: F - 105, phase: 0.2 },
      { x: 1160, y: F - 105, phase: 1.4 },
      { x: 1960, y: F - 105, phase: 2.5 },
      { x: 3340, y: F - 105, phase: 3.6 },
      { x: 3920, y: F - 115, phase: 0.9 },
      { x: 4480, y: F - 115, phase: 2.1 },
    ],
    interactables: [
      { id: 'sd1-brz', kind: 'brazier', x: 240, y: F, label: 'Caravan Sun-Brazier (+2 MP)', used: false },
      { id: 'sd1-chest', kind: 'chest', x: 1970, y: F - 230, label: 'Plundered Silk Chest (+Potion & Shards)', used: false },
      { id: 'sd1-altar', kind: 'upgrade_altar', x: 2910, y: F - 175, label: 'Dune Crest Obelisk (Choose 1 of 3)', used: false },
      { id: 'sd1-font', kind: 'fountain', x: 3560, y: F, label: 'Desert Spring Basin (+2 HP / +2 MP)', used: false },
      { id: 'sd1-door', kind: 'exit_door', x: W - 110, y: F, label: 'March into Stage 2 · Bandit Oasis & Canyon', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'sd1-h1', x: 1460, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'sd1-h2', x: 3420, y: F, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

function buildSandStage2(): StageDef {
  // Stage 2/5: Bandit Oasis & Scorched Canyon — sun-baked canyon trail + optional buried oasis cistern
  const W = 4900;
  const F = 980;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },
    // Main continuous sun-baked canyon road
    { id: 'sd2-base', x: 0, y: F, w: 3740, h: 240, style: 'stone' },

    // Canyon entry ridge (stepped golden sandstone terrace)
    { id: 'sd2-t1', x: 420, y: F - 62, w: 680, h: 62, style: 'stone' },
    { id: 'sd2-t2', x: 600, y: F - 122, w: 320, h: 60, style: 'stone' },
    // High bandit sniper lookout over the canyon pass
    { id: 'sd2-l1', x: 1120, y: F - 140, w: 260, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd2-l2', x: 1440, y: F - 245, w: 280, h: 20, oneWay: true, style: 'rafter' },
    { id: 'sd2-l3', x: 1780, y: F - 140, w: 240, h: 18, oneWay: true, style: 'bridge' },

    // Mid-canyon Oasis Promenade (flat floor x=2040..3120 hosts optional underground cistern!)
    { id: 'sd2-awn1', x: 2220, y: F - 145, w: 240, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd2-awn2', x: 2560, y: F - 245, w: 280, h: 20, oneWay: true, style: 'rafter' },
    { id: 'sd2-awn3', x: 2900, y: F - 145, w: 220, h: 18, oneWay: true, style: 'bridge' },

    // Final dune ascent before the Canyon Warlord's ring
    { id: 'sd2-d3a', x: 3180, y: F - 60, w: 420, h: 60, style: 'stone' },
    { id: 'sd2-d3b', x: 3300, y: F - 120, w: 190, h: 60, style: 'stone' },

    // Boss Arena: Canyon Warlord's Sun-Ring
    { id: 'sd2-boss', x: 3740, y: F, w: W - 3740, h: 240, style: 'boss_floor' },
    { id: 'sd2-bp1', x: 3920, y: F - 125, w: 190, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd2-bp2', x: 4400, y: F - 125, w: 190, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd2-btop', x: 4140, y: F - 245, w: 240, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'sand_thief', x: 540, y: F - 62, facing: -1, patrolRadius: 140 },
    { type: 'sand_archer', x: 760, y: F - 122, facing: -1, patrolRadius: 110 },
    { type: 'dune_stalker', x: 1260, y: F, facing: -1, patrolRadius: 170 },
    { type: 'sand_archer', x: 1580, y: F - 245, facing: -1, patrolRadius: 110 },
    { type: 'sand_thief', x: 1860, y: F, facing: -1, patrolRadius: 160 },
    { type: 'scarab_swarmer', x: 2340, y: F, facing: -1, patrolRadius: 170 },
    { type: 'sun_acolyte', x: 2700, y: F - 300, facing: -1, patrolRadius: 150 },
    { type: 'sand_thief', x: 2960, y: F, facing: -1, patrolRadius: 150 },
    { type: 'dune_stalker', x: 3390, y: F - 120, facing: -1, patrolRadius: 90 },
    {
      type: 'boss_dune_warlord',
      x: 4440,
      y: F,
      facing: -1,
      patrolRadius: 290,
      customName: 'Qadir the Dust-Breaker · Canyon Warlord',
      customHp: 28,
      isBigBoss: false,
    },
  ];

  const stage: StageDef = {
    index: 1,
    roomNumber: 2,
    raidId: 'sand_fortress',
    environment: 'sand',
    name: 'Stage 2/5 · Bandit Oasis & Scorched Canyon',
    bossName: 'Qadir the Dust-Breaker · Canyon Warlord',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 110,
    spawnY: F,
    bossZoneStartX: 3720,
    exitDoorX: W - 110,
    theme: SAND_THEMES[2],
    platforms,
    torches: [
      { x: 220, y: F - 105, phase: 0.4 },
      { x: 1180, y: F - 105, phase: 1.7 },
      { x: 2180, y: F - 105, phase: 2.9 },
      { x: 3120, y: F - 105, phase: 0.8 },
      { x: 3980, y: F - 115, phase: 1.9 },
      { x: 4540, y: F - 115, phase: 3.1 },
    ],
    interactables: [
      { id: 'sd2-brz', kind: 'brazier', x: 240, y: F, label: 'Oasis Fire-Bowl (+2 MP)', used: false },
      { id: 'sd2-chest', kind: 'chest', x: 1580, y: F - 245, label: 'Bandit Spoils Chest (+Potion & Shards)', used: false },
      { id: 'sd2-altar', kind: 'upgrade_altar', x: 2700, y: F - 245, label: 'Canyon Sun-Stele (Choose 1 of 3)', used: false },
      { id: 'sd2-font', kind: 'fountain', x: 3640, y: F, label: 'Palm Oasis Well (+2 HP / +2 MP)', used: false },
      { id: 'sd2-door', kind: 'exit_door', x: W - 110, y: F, label: 'Ascend to Stage 3 · Sun-Baked Ramparts', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'sd2-h1', x: 1460, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'sd2-h2', x: 3060, y: F, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };

  return withUndergroundPassage(stage, {
    idPrefix: 'sd2',
    startX: 2060,
    endX: 3080,
    grateInX: 2110,
    grateOutX: 2940,
    chestLabel: 'Smuggler Cistern Stash (+Potion & Shards)',
  });
}

function buildSandStage3(): StageDef {
  // Stage 3/5: Sun-Baked Ramparts & Wind-Bridges — fortress walls, wind-scoured spans & crumbling sun-bridges
  const W = 4940;
  const F = 980;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Western fortress approach & sand-drifted rampart
    { id: 'sd3-g1', x: 0, y: F, w: 1260, h: 240, style: 'stone' },
    { id: 'sd3-r1', x: 440, y: F - 64, w: 620, h: 64, style: 'stone' },
    { id: 'sd3-b1', x: 560, y: F - 190, w: 260, h: 18, oneWay: true, style: 'bridge' },

    // Wind-scoured sandstone ravine #1 (fast crumbling sun-bridges + safe mid-ledge)
    { id: 'sd3-cr1', x: 1320, y: F - 40, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
    { id: 'sd3-mid1', x: 1600, y: F - 85, w: 260, h: 325, style: 'stone' },
    { id: 'sd3-cr2', x: 1920, y: F - 40, w: 220, h: 18, oneWay: true, style: 'bridge', crumbling: true },
    // High aqueduct arch spanning the ravine for aerial/fast runners
    { id: 'sd3-hi1', x: 1560, y: F - 225, w: 340, h: 20, oneWay: true, style: 'rafter' },

    // Central Fortress Courtyard & Sand-Banked Battlements
    { id: 'sd3-g2', x: 2200, y: F, w: 1580, h: 240, style: 'stone' },
    { id: 'sd3-d1', x: 2480, y: F - 62, w: 660, h: 62, style: 'stone' },
    { id: 'sd3-d2', x: 2660, y: F - 124, w: 300, h: 62, style: 'stone' },
    { id: 'sd3-b2', x: 2300, y: F - 180, w: 230, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd3-b3', x: 2690, y: F - 260, w: 260, h: 20, oneWay: true, style: 'rafter' },
    { id: 'sd3-b4', x: 3180, y: F - 145, w: 240, h: 18, oneWay: true, style: 'bridge', crumbling: true },

    // Boss Arena: Colossus Sandstone Bastion
    { id: 'sd3-boss', x: 3780, y: F, w: W - 3780, h: 240, style: 'boss_floor' },
    { id: 'sd3-bp1', x: 3960, y: F - 125, w: 195, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd3-bp2', x: 4440, y: F - 125, w: 195, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd3-btop', x: 4180, y: F - 250, w: 240, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'sand_thief', x: 560, y: F - 64, facing: -1, patrolRadius: 150 },
    { type: 'sand_archer', x: 690, y: F - 190, facing: -1, patrolRadius: 100 },
    { type: 'dune_stalker', x: 1020, y: F - 64, facing: -1, patrolRadius: 120 },
    { type: 'sun_acolyte', x: 1730, y: F - 280, facing: -1, patrolRadius: 160 },
    { type: 'scarab_swarmer', x: 2360, y: F, facing: -1, patrolRadius: 150 },
    { type: 'sand_thief', x: 2620, y: F - 62, facing: -1, patrolRadius: 150 },
    { type: 'sand_archer', x: 2810, y: F - 260, facing: -1, patrolRadius: 105 },
    { type: 'sun_acolyte', x: 3260, y: F - 240, facing: -1, patrolRadius: 150 },
    { type: 'dune_stalker', x: 3480, y: F, facing: -1, patrolRadius: 150 },
    {
      type: 'boss_sand_colossus',
      x: 4480,
      y: F,
      facing: -1,
      patrolRadius: 280,
      customName: 'Khepri-Stone · Sandstone Colossus',
      customHp: 34,
      isBigBoss: false,
    },
  ];

  return {
    index: 2,
    roomNumber: 3,
    raidId: 'sand_fortress',
    environment: 'sand',
    name: 'Stage 3/5 · Sun-Baked Ramparts & Wind-Bridges',
    bossName: 'Khepri-Stone · Sandstone Colossus',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 110,
    spawnY: F,
    bossZoneStartX: 3760,
    exitDoorX: W - 110,
    theme: SAND_THEMES[3],
    platforms,
    torches: [
      { x: 240, y: F - 105, phase: 0.3 },
      { x: 1080, y: F - 105, phase: 1.6 },
      { x: 1730, y: F - 175, phase: 2.7 },
      { x: 2440, y: F - 105, phase: 3.5 },
      { x: 3340, y: F - 105, phase: 0.9 },
      { x: 4020, y: F - 115, phase: 2.2 },
      { x: 4580, y: F - 115, phase: 3.4 },
    ],
    interactables: [
      { id: 'sd3-brz', kind: 'brazier', x: 240, y: F, label: 'Rampart Solar Brazier (+2 MP)', used: false },
      { id: 'sd3-chest', kind: 'chest', x: 1730, y: F - 225, label: 'Wind-Arch Reliquary (+Potion & Shards)', used: false },
      { id: 'sd3-altar', kind: 'upgrade_altar', x: 2810, y: F - 124, label: 'Sun-Bastion Obelisk (Choose 1 of 3)', used: false },
      { id: 'sd3-font', kind: 'fountain', x: 3680, y: F, label: 'Sandstone Cistern (+2 HP / +2 MP)', used: false },
      { id: 'sd3-door', kind: 'exit_door', x: W - 110, y: F, label: 'Enter Stage 4 · Sunset Obelisk Avenue', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'sd3-h1', x: 960, y: F - 64, w: 66, h: 96, kind: 'alcove' },
      { id: 'sd3-h2', x: 3320, y: F, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };
}

function buildSandStage4(): StageDef {
  // Stage 4/5: Sunset Obelisk Avenue & Pyramid Gate — grand straight solar boulevard + royal buried tomb
  const W = 4980;
  const F = 980;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Continuous grand processional sandstone boulevard
    { id: 'sd4-base', x: 0, y: F, w: 3800, h: 240, style: 'stone' },

    // Stepped pyramid gateway terrace #1
    { id: 'sd4-p1', x: 460, y: F - 60, w: 740, h: 60, style: 'stone' },
    { id: 'sd4-p2', x: 660, y: F - 120, w: 340, h: 60, style: 'stone' },
    // High obelisk lintels flanking the avenue
    { id: 'sd4-ob1', x: 1260, y: F - 145, w: 250, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd4-ob2', x: 1580, y: F - 255, w: 280, h: 20, oneWay: true, style: 'rafter' },
    { id: 'sd4-ob3', x: 1920, y: F - 145, w: 250, h: 18, oneWay: true, style: 'bridge', crumbling: true },

    // Flat Processional Court (x=2180..3240 hosts optional buried royal tomb!)
    { id: 'sd4-col1', x: 2360, y: F - 155, w: 240, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd4-col2', x: 2700, y: F - 265, w: 280, h: 20, oneWay: true, style: 'rafter' },
    { id: 'sd4-col3', x: 3040, y: F - 155, w: 220, h: 18, oneWay: true, style: 'bridge' },

    // Final Sunset Dais approaching the Vizier's Pyramid Gate
    { id: 'sd4-dais', x: 3320, y: F - 62, w: 380, h: 62, style: 'stone' },

    // Boss Arena: Solar Hierophant's Pyramid Court
    { id: 'sd4-boss', x: 3800, y: F, w: W - 3800, h: 240, style: 'boss_floor' },
    { id: 'sd4-bp1', x: 3980, y: F - 125, w: 200, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd4-bp2', x: 4460, y: F - 125, w: 200, h: 18, oneWay: true, style: 'bridge' },
    { id: 'sd4-btop', x: 4200, y: F - 255, w: 240, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'sand_thief', x: 580, y: F - 60, facing: -1, patrolRadius: 150 },
    { type: 'sand_archer', x: 830, y: F - 120, facing: -1, patrolRadius: 110 },
    { type: 'dune_stalker', x: 1380, y: F, facing: -1, patrolRadius: 160 },
    { type: 'sun_acolyte', x: 1720, y: F - 310, facing: -1, patrolRadius: 160 },
    { type: 'scarab_swarmer', x: 2020, y: F, facing: -1, patrolRadius: 160 },
    { type: 'sand_thief', x: 2480, y: F, facing: -1, patrolRadius: 160 },
    { type: 'sand_archer', x: 2840, y: F - 265, facing: -1, patrolRadius: 110 },
    { type: 'sun_acolyte', x: 3120, y: F - 265, facing: -1, patrolRadius: 155 },
    { type: 'dune_stalker', x: 3500, y: F - 62, facing: -1, patrolRadius: 140 },
    {
      type: 'boss_solar_vizier',
      x: 4460,
      y: F - 160,
      facing: -1,
      patrolRadius: 300,
      customName: 'Royal Vizier Khem · Solar Hierophant',
      customHp: 38,
      isBigBoss: false,
    },
  ];

  const stage: StageDef = {
    index: 3,
    roomNumber: 4,
    raidId: 'sand_fortress',
    environment: 'sand',
    name: 'Stage 4/5 · Sunset Obelisk Avenue & Pyramid Gate',
    bossName: 'Royal Vizier Khem · Solar Hierophant',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 110,
    spawnY: F,
    bossZoneStartX: 3780,
    exitDoorX: W - 110,
    theme: SAND_THEMES[4],
    platforms,
    torches: [
      { x: 240, y: F - 105, phase: 0.2 },
      { x: 1220, y: F - 105, phase: 1.5 },
      { x: 2220, y: F - 105, phase: 2.8 },
      { x: 3260, y: F - 105, phase: 0.7 },
      { x: 4040, y: F - 115, phase: 1.9 },
      { x: 4600, y: F - 115, phase: 3.1 },
    ],
    interactables: [
      { id: 'sd4-brz', kind: 'brazier', x: 240, y: F, label: 'Sunset Obelisk Brazier (+2 MP)', used: false },
      { id: 'sd4-chest', kind: 'chest', x: 1720, y: F - 255, label: 'Royal Sun-Coffer (+Potion & Shards)', used: false },
      { id: 'sd4-altar', kind: 'upgrade_altar', x: 2840, y: F - 265, label: 'Pyramid Gate Altar (Choose 1 of 3)', used: false },
      { id: 'sd4-font', kind: 'fountain', x: 3680, y: F - 62, label: 'Golden Lotus Basin (+2 HP / +2 MP)', used: false },
      { id: 'sd4-door', kind: 'exit_door', x: W - 110, y: F, label: 'Enter Solar Throne of Sethra (Final Boss)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'sd4-h1', x: 1500, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'sd4-h2', x: 3180, y: F, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };

  return withUndergroundPassage(stage, {
    idPrefix: 'sd4',
    startX: 2200,
    endX: 3220,
    grateInX: 2250,
    grateOutX: 3080,
    chestLabel: 'Buried Pharaoh Tomb (+Potion & Shards)',
  });
}

function buildSandStage5(): StageDef {
  // Stage 5/5: Final Boss · Solar Throne of Sethra — Wide Blazing Solar Amphitheater
  const W = 2240;
  const F = 980;
  const H = F + 240;
  return {
    index: 4,
    roomNumber: 5,
    raidId: 'sand_fortress',
    environment: 'sand',
    isBigBossRoom: true,
    name: 'Final Boss · Solar Zenith Throne of Sethra',
    bossName: 'Pharaoh-Khan Sethra · Solar Zenith Sovereign',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 110,
    spawnY: F,
    bossZoneStartX: 360,
    exitDoorX: W - 120,
    theme: SAND_THEMES[5],
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
      { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },
      { id: 'sf5-floor', x: 0, y: F, w: W, h: 240, style: 'boss_floor' },
      // Flanking sandstone solar balconies & central zenith bridges
      { id: 'sf5-p1', x: 420, y: F - 125, w: 220, h: 18, oneWay: true, style: 'bridge' },
      { id: 'sf5-p2', x: 1600, y: F - 125, w: 220, h: 18, oneWay: true, style: 'bridge' },
      { id: 'sf5-mid', x: 960, y: F - 225, w: 320, h: 20, oneWay: true, style: 'rafter' },
      { id: 'sf5-hi', x: 990, y: F - 360, w: 260, h: 20, oneWay: true, style: 'rafter' },
    ],
    torches: [
      { x: 240, y: F - 115, phase: 0.4 },
      { x: 720, y: F - 115, phase: 1.5 },
      { x: 1120, y: F - 115, phase: 2.6 },
      { x: 1520, y: F - 115, phase: 3.4 },
      { x: 1960, y: F - 115, phase: 1.1 },
    ],
    interactables: [
      { id: 'sf5-brz', kind: 'brazier', x: 190, y: F, label: 'Throne Solar Brazier (+2 MP)', used: false },
      { id: 'sf5-font', kind: 'fountain', x: 280, y: F, label: 'Royal Oasis Basin (+2 HP / +2 MP)', used: false },
      { id: 'sf5-door', kind: 'exit_door', x: W - 120, y: F, label: 'Claim Sunscarab Seal & Return to Camp', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_sand_pharaoh',
            x: 1680,
            y: F,
            facing: -1,
            patrolRadius: 520,
            customName: 'Pharaoh-Khan Sethra · Solar Zenith Sovereign',
            customHp: 48,
            isBigBoss: true,
          },
        ],
        0,
        m,
        f
      ),
  };
}

export const SAND_RAID_ROOMS: StageDef[] = [
  buildSandStage1(),
  buildSandStage2(),
  buildSandStage3(),
  buildSandStage4(),
  buildSandStage5(),
];

// ============================================================================
// RAID 7: ALIEN SHIP (4 Mothership Decks + Void Archon Xel'Vora!)
// Signature Gimmick: Low-Gravity Orbital Decks (0.80x gravity in engine!) +
// Multi-Deck Bulkhead Shafts & 100% Bespoke Xeno-Tech Enemies (Plasma Saucer-
// Drone, Xeno Leaper, Exo-Rail Walker)!
// ============================================================================
function buildAlienRoom(
  index: number,
  roomNumber: number,
  name: string,
  bossName: string,
  nextLabel: string,
  deckKind: 'hangar' | 'reactor' | 'airlock' | 'bridge',
  spawns: EnemySpawn[]
): StageDef {
  const W = 4240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
  ];

  if (deckKind === 'hangar') {
    // Low-G Dual-Tier Mothership Bay with soaring upper gantries
    platforms.push(
      { id: 'al-g1', x: 0, y: FLOOR, w: 1480, h: 220, style: 'obsidian' },
      { id: 'al-d1', x: 240, y: 705, w: 280, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-d2', x: 600, y: 545, w: 340, h: 18, oneWay: true, style: 'rafter' },
      { id: 'al-d3', x: 1020, y: 705, w: 260, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-g2', x: 1640, y: FLOOR, w: 1460, h: 220, style: 'obsidian' },
      { id: 'al-d4', x: 1780, y: 680, w: 280, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-d5', x: 2180, y: 500, w: 340, h: 20, oneWay: true, style: 'rafter' },
      { id: 'al-d6', x: 2620, y: 680, w: 260, h: 18, oneWay: true, style: 'bridge' }
    );
  } else if (deckKind === 'reactor') {
    // Vertical 4-Deck Reactor Elevator Core!
    platforms.push(
      { id: 'al-g1', x: 0, y: FLOOR, w: 1120, h: 220, style: 'obsidian' },
      { id: 'al-r1', x: 240, y: 720, w: 240, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-r2', x: 540, y: 565, w: 260, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-r3', x: 840, y: 415, w: 300, h: 20, oneWay: true, style: 'rafter' },
      { id: 'al-r4', x: 1240, y: 540, w: 260, h: 18, oneWay: true, style: 'bridge', crumbling: true },
      { id: 'al-g2', x: 1540, y: FLOOR, w: 1560, h: 220, style: 'obsidian' },
      { id: 'al-r5', x: 1740, y: 710, w: 240, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-r6', x: 2080, y: 545, w: 280, h: 20, oneWay: true, style: 'rafter' },
      { id: 'al-r7', x: 2480, y: 410, w: 260, h: 20, oneWay: true, style: 'rafter' },
      { id: 'al-r8', x: 2740, y: 710, w: 220, h: 18, oneWay: true, style: 'bridge' }
    );
  } else if (deckKind === 'airlock') {
    // Wide Zero-G Spacewalk Catwalks with long low-gravity leaps!
    platforms.push(
      { id: 'al-g1', x: 0, y: FLOOR, w: 620, h: 220, style: 'obsidian' },
      { id: 'al-a1', x: 750, y: 760, w: 200, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-a2', x: 1060, y: 630, w: 210, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-a3', x: 1360, y: 520, w: 220, h: 18, oneWay: true, style: 'rafter' },
      { id: 'al-a4', x: 960, y: 425, w: 280, h: 18, oneWay: true, style: 'rafter' },
      { id: 'al-g2', x: 1640, y: FLOOR, w: 1460, h: 220, style: 'obsidian' },
      { id: 'al-a5', x: 1860, y: 695, w: 240, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-a6', x: 2280, y: 530, w: 280, h: 20, oneWay: true, style: 'rafter' },
      { id: 'al-a7', x: 2720, y: 695, w: 220, h: 18, oneWay: true, style: 'bridge' }
    );
  } else {
    // Command Bridge dual-level security promenade
    platforms.push(
      { id: 'al-g1', x: 0, y: FLOOR, w: 1400, h: 220, style: 'obsidian' },
      { id: 'al-c1', x: 280, y: 705, w: 280, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-c2', x: 660, y: 535, w: 340, h: 20, oneWay: true, style: 'rafter' },
      { id: 'al-c3', x: 1100, y: 705, w: 240, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-g2', x: 1540, y: FLOOR, w: 1560, h: 220, style: 'obsidian' },
      { id: 'al-c4', x: 1760, y: 695, w: 260, h: 18, oneWay: true, style: 'bridge' },
      { id: 'al-c5', x: 2140, y: 525, w: 340, h: 20, oneWay: true, style: 'rafter' },
      { id: 'al-c6', x: 2620, y: 695, w: 260, h: 18, oneWay: true, style: 'bridge' }
    );
  }

  platforms.push(
    { id: `al${roomNumber}-boss`, x: 3260, y: FLOOR, w: 980, h: 220, style: 'boss_floor' },
    { id: `al${roomNumber}-bp1`, x: 3420, y: 710, w: 175, h: 18, oneWay: true, style: 'bridge' },
    { id: `al${roomNumber}-bp2`, x: 3840, y: 710, w: 175, h: 18, oneWay: true, style: 'bridge' },
    { id: `al${roomNumber}-br`, x: 3600, y: 525, w: 250, h: 20, oneWay: true, style: 'rafter' }
  );

  const stage: StageDef = {
    index,
    roomNumber,
    raidId: 'alien_ship',
    environment: 'alien',
    name,
    bossName,
    worldWidth: W,
    worldHeight: HEIGHT,
    floorY: FLOOR,
    bossZoneStartX: 3240,
    exitDoorX: 4140,
    theme: {
      skyTop: '#020617',
      skyBottom: '#0c2338',
      moonColor: '#67e8f9',
      parallaxColor: '#071526',
      archColor: 'rgba(14, 116, 144, 0.45)',
      windowColor: 'rgba(34, 211, 238, 0.34)',
      stoneFill: '#111c2b',
      stoneTop: '#06b6d4',
      bossFloorTop: '#22d3ee',
    },
    platforms,
    torches: [
      { x: 180, y: 755, phase: 0.4 },
      { x: 960, y: 755, phase: 1.7 },
      { x: 1960, y: 755, phase: 2.8 },
      { x: 2740, y: 755, phase: 1.1 },
      { x: 3560, y: 735, phase: 0.6 },
      { x: 3960, y: 735, phase: 2.4 },
    ],
    interactables: [
      { id: `al${roomNumber}-brz`, kind: 'brazier', x: 210, y: FLOOR, label: 'Plasma Cell (+2 MP)', used: false },
      { id: `al${roomNumber}-chest`, kind: 'chest', x: 1040, y: deckKind === 'airlock' ? 425 : deckKind === 'reactor' ? 415 : 535, label: 'Xeno Pod Cache (+Potion & Shards)', used: false },
      { id: `al${roomNumber}-altar`, kind: 'upgrade_altar', x: 2300, y: FLOOR, label: 'Quantum Console (Choose 1 of 3)', used: false },
      { id: `al${roomNumber}-font`, kind: 'fountain', x: 3320, y: FLOOR, label: 'Nano-Med Bay (+2 HP / +2 MP)', used: false },
      { id: `al${roomNumber}-door`, kind: 'exit_door', x: 4140, y: FLOOR, label: nextLabel, used: false, locked: true },
    ],
    hidingSpots: [
      { id: `al${roomNumber}-h1`, x: 420, y: FLOOR, w: 66, h: 96, kind: 'alcove' },
      { id: `al${roomNumber}-h2`, x: 2020, y: FLOOR, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, Math.floor(index / 2), m, f),
  };

  return withUndergroundPassage(stage, {
    idPrefix: `al${roomNumber}`,
    startX: 1760,
    endX: 2920,
    grateInX: 1810,
    grateOutX: 2760,
    chestLabel: 'Maintenance Duct Vault (+Potion & Shards)',
  });
}

const AL5_W = 1680;
const AL5_STAGE: StageDef = {
  index: 4,
  roomNumber: 5,
  raidId: 'alien_ship',
  environment: 'alien',
  isBigBossRoom: true,
  name: 'Final Boss · Singularity Bridge',
  bossName: 'Void Archon Xel\'Vora · Star Harvester',
  worldWidth: AL5_W,
  worldHeight: HEIGHT,
  floorY: FLOOR,
  bossZoneStartX: 200,
  exitDoorX: 1580,
  theme: {
    skyTop: '#020617',
    skyBottom: '#161b3a',
    moonColor: '#a5f3fc',
    parallaxColor: '#091128',
    archColor: 'rgba(6, 182, 212, 0.45)',
    windowColor: 'rgba(129, 140, 248, 0.4)',
    stoneFill: '#0f172a',
    stoneTop: '#22d3ee',
    bossFloorTop: '#818cf8',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
    { id: 'wall-right', x: AL5_W, y: 0, w: 40, h: HEIGHT, style: 'pillar' },
    { id: 'al5-floor', x: 0, y: FLOOR, w: AL5_W, h: 220, style: 'boss_floor' },
    { id: 'al5-p1', x: 260, y: 710, w: 190, h: 18, oneWay: true, style: 'bridge' },
    { id: 'al5-p2', x: 720, y: 615, w: 240, h: 20, oneWay: true, style: 'rafter' },
    { id: 'al5-p3', x: 1230, y: 710, w: 190, h: 18, oneWay: true, style: 'bridge' },
    { id: 'al5-hi', x: 690, y: 455, w: 300, h: 20, oneWay: true, style: 'rafter' },
  ],
  torches: [
    { x: 210, y: 735, phase: 0.3 },
    { x: 630, y: 735, phase: 1.7 },
    { x: 1050, y: 735, phase: 2.9 },
    { x: 1460, y: 735, phase: 1.2 },
  ],
  interactables: [
    { id: 'al5-door', kind: 'exit_door', x: 1580, y: FLOOR, label: 'Claim Singularity Core & Return to Camp', used: false, locked: true },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [{ type: 'boss_alien_archon', x: 1220, y: 640, facing: -1, patrolRadius: 420, customName: 'Void Archon Xel\'Vora · Star Harvester', customHp: 29, isBigBoss: true }],
      0,
      m,
      f
    ),
};

export const ALIEN_RAID_ROOMS: StageDef[] = [
  buildAlienRoom(0, 1, 'Room 1/4 · Low-G Docking Hangar', 'Cyber-Enforcer Unit', 'Enter Room 2 · Plasma Reactor Shaft', 'hangar', [
    { type: 'void_stalker', x: 580, y: FLOOR, facing: -1, patrolRadius: 130 },
    { type: 'plasma_drone', x: 1020, y: 540, facing: -1, patrolRadius: 180 },
    { type: 'mech_turret', x: 2080, y: FLOOR, facing: -1, patrolRadius: 110 },
    { type: 'plasma_drone', x: 2560, y: 520, facing: -1, patrolRadius: 170 },
    { type: 'void_stalker', x: 2840, y: FLOOR, facing: -1, patrolRadius: 120 },
    { type: 'boss_cinder_warden', x: 3860, y: FLOOR, facing: -1, patrolRadius: 240, customName: 'Cyber-Enforcer Unit', customHp: 15, isBigBoss: false },
  ]),
  buildAlienRoom(1, 2, 'Room 2/4 · Plasma Reactor Shaft', 'Void Probe-Alpha', 'Enter Room 3 · Zero-G Airlock', 'reactor', [
    { type: 'plasma_drone', x: 760, y: 520, facing: -1, patrolRadius: 180 },
    { type: 'mech_turret', x: 1960, y: FLOOR, facing: -1, patrolRadius: 110 },
    { type: 'void_stalker', x: 2440, y: FLOOR, facing: -1, patrolRadius: 130 },
    { type: 'plasma_drone', x: 2660, y: 490, facing: -1, patrolRadius: 185 },
    { type: 'boss_malakor', x: 3860, y: 640, facing: -1, patrolRadius: 240, customName: 'Void Probe-Alpha', customHp: 18, isBigBoss: false },
  ]),
  buildAlienRoom(2, 3, 'Room 3/4 · Zero-G Airlock', 'Star-Golem MK-IX', 'Enter Room 4 · Command Deck', 'airlock', [
    { type: 'plasma_drone', x: 1080, y: 510, facing: -1, patrolRadius: 185 },
    { type: 'void_stalker', x: 2020, y: FLOOR, facing: -1, patrolRadius: 135 },
    { type: 'mech_turret', x: 2480, y: FLOOR, facing: -1, patrolRadius: 105 },
    { type: 'plasma_drone', x: 2820, y: 530, facing: -1, patrolRadius: 175 },
    { type: 'boss_slag_titan', x: 3860, y: FLOOR, facing: -1, patrolRadius: 240, customName: 'Star-Golem MK-IX', customHp: 22, isBigBoss: false },
  ]),
  buildAlienRoom(3, 4, 'Room 4/4 · Command Deck', 'Archon Praetorian', 'Enter Singularity Bridge (Big Boss)', 'bridge', [
    { type: 'mech_turret', x: 960, y: FLOOR, facing: -1, patrolRadius: 110 },
    { type: 'plasma_drone', x: 1320, y: 520, facing: -1, patrolRadius: 180 },
    { type: 'void_stalker', x: 2120, y: FLOOR, facing: -1, patrolRadius: 140 },
    { type: 'mech_turret', x: 2680, y: FLOOR, facing: -1, patrolRadius: 110 },
    { type: 'boss_pyre_matriarch', x: 3880, y: 640, facing: -1, patrolRadius: 240, customName: 'Archon Praetorian', customHp: 25, isBigBoss: false },
  ]),
  AL5_STAGE,
];

// ============================================================================
// RAID 8: DRAGON CRANE · THE DRAGON-BONE COVE (8-STAGE COVE DESCENT · 5 BOSSES)
// Once a sacred sea-cliff cemetery where ancient dragons flew to rest, Dragon
// Crane has been claimed by a crimson-jade wyrm cult worshipping the Elder Wyrm
// slumbering in the deepest vault. Stage 1 starts OUTSIDE on the moonlit sea-
// cliffs & enters the colossal Dragon-Skull Cove Mouth, descending through 7
// unique, multi-layered bone-catacomb & cult-shrine stages (3 traversal + 5 bosses).
// ============================================================================
const DRAGON_THEMES: Record<0 | 1 | 2 | 3 | 4 | 5, StageDef['theme']> = {
  // Depth 0 (Outdoor Sea-Cliff Approach): Moonlit coastal sky, sea-stacks & pale ocean mist
  0: {
    skyTop: '#0c2233',
    skyBottom: '#2d5866',
    moonColor: '#ecfdf5',
    parallaxColor: '#0e2430',
    archColor: 'rgba(20, 128, 118, 0.45)',
    windowColor: 'rgba(94, 234, 212, 0.36)',
    stoneFill: '#334155',
    stoneTop: '#5eead4',
    bossFloorTop: '#f59e0b',
  },
  // Depth 1 (Outer Bone-Grotto & Tide-Pools): Moon-shafted sea-caves & pale bleached fossils
  1: {
    skyTop: '#091b22',
    skyBottom: '#173f44',
    moonColor: '#99f6e4',
    parallaxColor: '#0c262b',
    archColor: 'rgba(16, 122, 108, 0.44)',
    windowColor: 'rgba(52, 211, 153, 0.34)',
    stoneFill: '#1e3338',
    stoneTop: '#5eead4',
    bossFloorTop: '#f59e0b',
  },
  // Depth 2 (Ribcage Aqueducts & Cultist Ossuary): Humid bone-cathedral, crimson banners & jade fire
  2: {
    skyTop: '#061318',
    skyBottom: '#112f33',
    moonColor: '#6ee7b7',
    parallaxColor: '#0a1f24',
    archColor: 'rgba(153, 27, 27, 0.42)',
    windowColor: 'rgba(52, 211, 153, 0.36)',
    stoneFill: '#18262b',
    stoneTop: '#34d399',
    bossFloorTop: '#f59e0b',
  },
  // Depth 3 (Wyrm-Spine Chasm & Skull Cloister): Deep canyon mist, giant skulls & hanging shrines
  3: {
    skyTop: '#050e14',
    skyBottom: '#14262e',
    moonColor: '#a7f3d0',
    parallaxColor: '#09171e',
    archColor: 'rgba(127, 29, 29, 0.45)',
    windowColor: 'rgba(251, 191, 36, 0.34)',
    stoneFill: '#151f26',
    stoneTop: '#10b981',
    bossFloorTop: '#fbbf24',
  },
  // Depth 4 (Whispering Skull-Catacombs & Awakening Sanctum): Pitch-dark abyssal cult vault & amber sigils
  4: {
    skyTop: '#0d050c',
    skyBottom: '#290f1d',
    moonColor: '#fbbf24',
    parallaxColor: '#150812',
    archColor: 'rgba(185, 28, 28, 0.48)',
    windowColor: 'rgba(251, 191, 36, 0.42)',
    stoneFill: '#1a121b',
    stoneTop: '#f59e0b',
    bossFloorTop: '#fbbf24',
  },
  // Depth 5 (Heart of the Cove · Ancient Slumbering Lair): Abyssal dragon throne bathed in ember-jade breath
  5: {
    skyTop: '#08040a',
    skyBottom: '#1e1120',
    moonColor: '#fef08a',
    parallaxColor: '#110916',
    archColor: 'rgba(245, 158, 11, 0.46)',
    windowColor: 'rgba(52, 211, 153, 0.42)',
    stoneFill: '#140d18',
    stoneTop: '#fbbf24',
    bossFloorTop: '#34d399',
  },
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 1 / 8 (OUTDOOR TRAVERSAL · NO BOSS)
// SEA-CLIFF APPROACH & DRAGON-SKULL COVE MOUTH
// Moonlit coastal cliffs + hidden low-tide cave -> 4-tier sea-stack bone gorge -> gaping Dragon-Skull Cove Mouth!
// ────────────────────────────────────────────────────────────────────────────
function buildDragonStage1Exterior(): StageDef {
  const W = 5760;
  const F = 1160;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: Moonlit Sea-Cliff Trail, High Lookouts & Hidden Smuggler Sea-Cave (x = 0..1560)
    { id: 'dc1-cliff', x: 0, y: 900, w: 940, h: 500, style: 'stone' },
    { id: 'dc1-pier1', x: 340, y: 730, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc1-pier2', x: 680, y: 560, w: 320, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc1-pier-hi', x: 1080, y: 450, w: 280, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc1-shoal-l', x: 940, y: F, w: 720, h: 240, style: 'stone' },
    { id: 'dc1-cave-roof', x: 980, y: 960, w: 340, h: 30, style: 'stone' },
    { id: 'dc1-w0', x: 1420, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc1-bridge-l', x: 1060, y: 740, w: 440, h: 20, oneWay: true, style: 'bridge' },

    // Zone B: FOUR-TIER SEA-STACK BONE GORGE (x = 1560..3940)
    // Crown Layer: High Wind-Swept Sea-Stack Crags & Crumbling Bone-Spans (y = 390..460)
    { id: 'dc1-hi1', x: 1560, y: 440, w: 380, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc1-hi2', x: 2040, y: 405, w: 340, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc1-hi3', x: 2480, y: 450, w: 460, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc1-hi4', x: 3040, y: 410, w: 360, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc1-hi5', x: 3480, y: 455, w: 380, h: 18, oneWay: true, style: 'rafter' },
    // Mid Layer: Sea-Stack Limestone Pillars & Bleached Rib Piers (y = 750)
    { id: 'dc1-mid1', x: 1620, y: 750, w: 540, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc1-stk1', x: 2160, y: 605, w: 94, h: 145, style: 'pillar' },
    { id: 'dc1-stk1-top', x: 2120, y: 585, w: 180, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc1-mid2', x: 2254, y: 750, w: 660, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc1-stk2', x: 2914, y: 605, w: 94, h: 145, style: 'pillar' },
    { id: 'dc1-stk2-top', x: 2874, y: 585, w: 180, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc1-mid3', x: 3008, y: 750, w: 740, h: 22, oneWay: true, style: 'bridge' },
    // Mid-to-Crown Emerald Gale Updrafts
    { id: 'dc1-w-mid1', x: 1820, y: 726, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc1-w-mid2', x: 2720, y: 726, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc1-w-mid3', x: 3560, y: 726, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    // Lower Sea-Arch Step Bridges (y = 955)
    { id: 'dc1-arch1', x: 1960, y: 955, w: 300, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc1-arch2', x: 2680, y: 955, w: 320, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc1-arch3', x: 3440, y: 955, w: 280, h: 18, oneWay: true, style: 'timber' },
    // Bottom Layer: Low-Tide Rocky Shoals & Updraft Vents (y = 1160)
    { id: 'dc1-low1', x: 1760, y: F, w: 660, h: 240, style: 'stone' },
    { id: 'dc1-w-low1', x: 1980, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc1-low2', x: 2540, y: F, w: 640, h: 240, style: 'stone' },
    { id: 'dc1-w-low2', x: 2820, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc1-low3', x: 3300, y: F, w: 660, h: 240, style: 'stone' },
    { id: 'dc1-w-low3', x: 3740, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone C: Stepped Tide-Stair & Colossal Dragon-Skull Cove Mouth (x = 3940..5760)
    { id: 'dc1-st1', x: 3940, y: 990, w: 460, h: 410, style: 'stone' },
    { id: 'dc1-st1-hi', x: 4000, y: 620, w: 320, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc1-st2', x: 4400, y: 860, w: 460, h: 540, style: 'stone' },
    { id: 'dc1-st2-hi', x: 4460, y: 680, w: 300, h: 18, oneWay: true, style: 'timber' },
    // Inside the gaping Dragon-Skull Cavern Jaw (with upper fang-gallery!)
    { id: 'dc1-mouth', x: 4860, y: 860, w: 900, h: 540, style: 'stone' },
    { id: 'dc1-mouth-w', x: 4960, y: 836, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc1-mouth-bal', x: 5040, y: 660, w: 320, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc1-mouth-crown', x: 5140, y: 470, w: 280, h: 18, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'crane_disciple', x: 640, y: 900, facing: -1, patrolRadius: 130, customName: 'Cove Watch-Cultist', corruptionTier: 1 },
    { type: 'cult_ritualist', x: 840, y: 560, facing: -1, patrolRadius: 120, customName: 'Sea-Cliff Bell-Chanter', corruptionTier: 1 },
    { type: 'skeleton', x: 1120, y: F, facing: -1, patrolRadius: 120, customName: 'Smuggler-Cave Skeleton' },
    { type: 'cloud_wyrmling', x: 1240, y: 560, facing: -1, patrolRadius: 175, customName: 'Coastal Sea-Wyrmling', corruptionTier: 1 },
    { type: 'crane_disciple', x: 1860, y: 750, facing: -1, patrolRadius: 145, customName: 'Pier Cult-Scout', corruptionTier: 1 },
    { type: 'jade_sentinel', x: 1760, y: 390, facing: -1, patrolRadius: 145, customName: 'Tide-Lantern Ward', corruptionTier: 1 },
    { type: 'bone_drake_brute', x: 2120, y: F, facing: -1, patrolRadius: 140, customName: 'Shoal Bone-Hulk', corruptionTier: 1 },
    { type: 'crane_disciple', x: 2560, y: 750, facing: -1, patrolRadius: 155, customName: 'Cove Watch-Cultist', corruptionTier: 1 },
    { type: 'cult_ritualist', x: 2700, y: 450, facing: -1, patrolRadius: 130, customName: 'Crag Bell-Chanter', corruptionTier: 1 },
    { type: 'cloud_wyrmling', x: 3200, y: 380, facing: -1, patrolRadius: 190, customName: 'Coastal Sea-Wyrmling', corruptionTier: 1 },
    { type: 'skeleton', x: 3540, y: F, facing: -1, patrolRadius: 150, customName: 'Washed-Up Bone-Guard' },
    { type: 'crane_disciple', x: 3340, y: 750, facing: -1, patrolRadius: 150, customName: 'Sea-Stack Blade', corruptionTier: 1 },
    { type: 'acolyte', x: 4160, y: 990, facing: -1, patrolRadius: 120, customName: 'Cove-Mouth Chanter' },
    { type: 'bone_drake_brute', x: 4640, y: 860, facing: -1, patrolRadius: 135, customName: 'Jaw-Gate Bone-Hulk', corruptionTier: 1 },
    { type: 'jade_sentinel', x: 5200, y: 610, facing: -1, patrolRadius: 145, customName: 'Gate Censer-Spirit', corruptionTier: 1 },
  ];

  return {
    index: 0,
    roomNumber: 1,
    raidId: 'dragon_crane',
    environment: 'dragon',
    corruptionStage: 0,
    dragonExterior: true,
    isTraversalRoom: true,
    name: 'Stage 1/8 · Sea-Cliff Approach & Skull-Mouth',
    bossName: 'Outdoor Cove Approach · Breach the Sea-Stacks & Dragon-Skull Mouth',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 900,
    bossZoneStartX: W - 260,
    exitDoorX: W - 150,
    theme: DRAGON_THEMES[0],
    platforms,
    torches: [
      { x: 240, y: 820, phase: 0.3 },
      { x: 1180, y: 660, phase: 1.4 },
      { x: 2560, y: 670, phase: 2.5 },
      { x: 3420, y: 670, phase: 1.8 },
      { x: 4120, y: 910, phase: 3.3 },
      { x: 4960, y: 780, phase: 0.9 },
      { x: 5460, y: 780, phase: 2.1 },
    ],
    interactables: [
      { id: 'dc1-brz', kind: 'brazier', x: 280, y: 900, label: 'Sea-Mist Shrine (+2 MP)', used: false },
      { id: 'dc1-chest-cave', kind: 'chest', x: 1080, y: F, label: 'Hidden Smuggler Sea-Cave Chest (+Potion & Shards)', used: false },
      { id: 'dc1-chest-hi', kind: 'chest', x: 2710, y: 450, label: 'Sea-Stack Reliquary (+Potion & Shards)', used: false },
      { id: 'dc1-altar', kind: 'upgrade_altar', x: 2840, y: F, label: 'Bleached Rib Shrine (Choose 1 of 3)', used: false },
      { id: 'dc1-chest-crown', kind: 'chest', x: 5280, y: 470, label: 'Dragon-Skull Fang Vault (+Potion & Shards)', used: false },
      { id: 'dc1-door', kind: 'exit_door', x: W - 150, y: 860, label: 'Enter the Dragon-Skull Cove (Stage 2/8)', used: false, locked: false },
    ],
    hidingSpots: [
      { id: 'dc1-h1', x: 540, y: 900, w: 66, h: 96, kind: 'alcove' },
      { id: 'dc1-h2', x: 2380, y: 750, w: 66, h: 96, kind: 'curtain' },
      { id: 'dc1-h3', x: 3460, y: 750, w: 66, h: 96, kind: 'alcove' },
      { id: 'dc1-h4', x: 4520, y: 860, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 2 / 8 (BOSS 1: CULT WARDEN ZHEN · COVE GATEKEEPER)
// OUTER BONE-GROTTO & TIDE-POOLS (Depth 1)
// High moon-shafted entry -> 4-tier scaffolding hall -> twin limestone sinkholes + secret vault -> Bone-Dock Boss Arena!
// ────────────────────────────────────────────────────────────────────────────
function buildDragonStage2Grotto(): StageDef {
  const W = 5880;
  const F = 1280;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: High Entry Balcony & 4-Tier Cultist Watch-Hall (x = 0..1720)
    { id: 'dc2-entry', x: 0, y: 640, w: 540, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc2-top-a', x: 240, y: 460, w: 300, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc2-t2-a', x: 640, y: 640, w: 440, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc2-t2-b', x: 1180, y: 490, w: 420, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc2-mid-a', x: 220, y: 950, w: 580, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc2-mid-b', x: 920, y: 950, w: 640, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc2-fl-a', x: 0, y: F, w: 1720, h: 240, style: 'stone' },
    { id: 'dc2-w-a1', x: 460, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc2-w-a2', x: 1060, y: 926, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc2-w-a3', x: 1460, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone B: Twin Limestone Sea-Cave Sinkhole Chambers + Secret Bulkhead Vault (x = 1720..4180)
    // Chamber 1 (x = 1720..2800)
    { id: 'dc2-fl-b1', x: 1720, y: F, w: 1080, h: 240, style: 'stone' },
    { id: 'dc2-b1-lo', x: 1860, y: 1055, w: 340, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc2-b1-mid', x: 2220, y: 840, w: 420, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc2-b1-hi', x: 1800, y: 580, w: 460, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc2-b1-cr', x: 2320, y: 570, w: 240, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc2-w-b1', x: 2520, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    // Towering Carved Limestone Bulkhead (with 2-tier Crown Vault above AND flooded tide-tunnel underneath!)
    { id: 'dc2-bulk', x: 2800, y: 580, w: 150, h: 480, style: 'pillar' },
    { id: 'dc2-over', x: 2660, y: 470, w: 460, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc2-vault-hi', x: 2740, y: 310, w: 300, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc2-w-bulk', x: 2820, y: 446, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc2-under', x: 2760, y: F, w: 300, h: 240, style: 'stone' },
    // Chamber 2 (x = 2950..4180)
    { id: 'dc2-fl-b2', x: 3060, y: F, w: 1120, h: 240, style: 'stone' },
    { id: 'dc2-b2-lo', x: 3160, y: 1050, w: 360, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc2-b2-mid', x: 3560, y: 840, w: 440, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc2-b2-hi', x: 3220, y: 560, w: 420, h: 20, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc2-b2-sn', x: 3740, y: 550, w: 300, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc2-w-b2', x: 3380, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc2-w-b3', x: 3860, y: 816, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone C: Gatekeeper's Bone-Dock Boss Arena (x = 4180..5880)
    { id: 'dc2-boss-fl', x: 4180, y: F, w: 1700, h: 240, style: 'boss_floor' },
    { id: 'dc2-bp-w1', x: 4400, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc2-bp-w2', x: 5400, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc2-bp-l', x: 4560, y: 1000, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc2-bp-r', x: 5080, y: 1000, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc2-bp-hi', x: 4760, y: 780, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc2-bp-sideL', x: 4260, y: 820, w: 200, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc2-bp-sideR', x: 5460, y: 820, w: 200, h: 18, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'crane_disciple', x: 820, y: 640, facing: -1, patrolRadius: 140, customName: 'Grotto Cult-Initiate', corruptionTier: 1 },
    { type: 'skeleton', x: 640, y: F, facing: -1, patrolRadius: 155, customName: 'Tide-Pool Skeleton' },
    { type: 'bone_drake_brute', x: 1220, y: F, facing: -1, patrolRadius: 150, customName: 'Tide-Pool Bone-Hulk', corruptionTier: 1 },
    { type: 'jade_sentinel', x: 1360, y: 440, facing: -1, patrolRadius: 145, customName: 'Grotto Jade Censer', corruptionTier: 1 },
    { type: 'crane_disciple', x: 1240, y: 950, facing: -1, patrolRadius: 145, customName: 'Grotto Cult-Initiate', corruptionTier: 1 },
    { type: 'cult_ritualist', x: 1980, y: 580, facing: -1, patrolRadius: 135, customName: 'Sinkhole Bell-Chanter', corruptionTier: 1 },
    { type: 'cloud_wyrmling', x: 2120, y: 500, facing: -1, patrolRadius: 185, customName: 'Cave-Mouth Wyrmling', corruptionTier: 1 },
    { type: 'acolyte', x: 2400, y: 840, facing: -1, patrolRadius: 125, customName: 'Bone-Tide Chanter' },
    { type: 'skeleton', x: 2120, y: F, facing: -1, patrolRadius: 160, customName: 'Grotto Bone-Guard' },
    { type: 'bone_drake_brute', x: 2880, y: F, facing: -1, patrolRadius: 130, customName: 'Tunnel Bone-Hulk', corruptionTier: 1 },
    { type: 'crane_disciple', x: 2880, y: 470, facing: -1, patrolRadius: 140, customName: 'Vault Cult-Blade', corruptionTier: 2 },
    { type: 'crane_disciple', x: 3740, y: 840, facing: -1, patrolRadius: 150, customName: 'Cove Cult-Blade', corruptionTier: 2 },
    { type: 'cult_ritualist', x: 3860, y: 550, facing: -1, patrolRadius: 120, customName: 'Grotto Bell-Chanter', corruptionTier: 2 },
    { type: 'jade_sentinel', x: 3420, y: 495, facing: -1, patrolRadius: 155, customName: 'Grotto Jade Censer', corruptionTier: 2 },
    { type: 'skeleton', x: 3680, y: F, facing: -1, patrolRadius: 165, customName: 'Tide-Pool Skeleton' },
    { type: 'cloud_wyrmling', x: 3960, y: 980, facing: -1, patrolRadius: 160, customName: 'Cave-Mouth Wyrmling', corruptionTier: 2 },
    { type: 'boss_cult_warden', x: 5120, y: F, facing: -1, patrolRadius: 340, customName: 'Cult Warden Zhen · Cove Gatekeeper', customHp: 21, isBigBoss: false },
  ];

  return {
    index: 1,
    roomNumber: 2,
    raidId: 'dragon_crane',
    environment: 'dragon',
    corruptionStage: 1,
    name: 'Stage 2/8 · Outer Bone-Grotto & Tide-Pools',
    bossName: 'Cult Warden Zhen · Cove Gatekeeper',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 640,
    bossZoneStartX: 4220,
    exitDoorX: W - 150,
    theme: DRAGON_THEMES[1],
    platforms,
    torches: [
      { x: 260, y: 560, phase: 0.4 },
      { x: 980, y: 870, phase: 1.5 },
      { x: 2040, y: 1200, phase: 2.3 },
      { x: 2880, y: 390, phase: 1.1 },
      { x: 3320, y: 1200, phase: 3.1 },
      { x: 4480, y: 1200, phase: 0.8 },
      { x: 5480, y: 1200, phase: 2.2 },
    ],
    interactables: [
      { id: 'dc2-brz', kind: 'brazier', x: 300, y: 640, label: 'Tide-Grotto Brazier (+2 MP)', used: false },
      { id: 'dc2-chest-vault', kind: 'chest', x: 2890, y: 310, label: 'Secret Bulkhead Crown Chest (+Potion & Shards)', used: false },
      { id: 'dc2-chest-hi', kind: 'chest', x: 380, y: 460, label: 'Watch-Rafter Reliquary (+Potion & Shards)', used: false },
      { id: 'dc2-altar', kind: 'upgrade_altar', x: 2120, y: F, label: 'Bone-Grotto Shrine (Choose 1 of 3)', used: false },
      { id: 'dc2-font', kind: 'fountain', x: 4300, y: F, label: 'Jade Tide-Spring (+2 HP / +2 MP)', used: false },
      { id: 'dc2-door', kind: 'exit_door', x: W - 150, y: F, label: 'Descend into Sunken Ribcage Aqueducts (Stage 3/8)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'dc2-h1', x: 520, y: 950, w: 66, h: 96, kind: 'curtain' },
      { id: 'dc2-h2', x: 1920, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'dc2-h3', x: 3720, y: F, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 3 / 8 (TRAVERSAL · NO BOSS · Depth 2)
// THE SUNKEN RIBCAGE AQUEDUCTS
// Five vertical strata woven through a titanic ancient sea-dragon skeleton + secret Spine-Crown & Sub-Marrow Vaults!
// ────────────────────────────────────────────────────────────────────────────
function buildDragonStage3RibcageAqueducts(): StageDef {
  const W = 6120;
  const F = 1400;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Entry Sternum Landing (x = 0..780)
    { id: 'dc3-start', x: 0, y: 1060, w: 720, h: 580, style: 'stone' },
    { id: 'dc3-st-hi', x: 240, y: 740, w: 360, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc3-w-st', x: 540, y: 1036, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // STRATA 0 (Secret Spine-Crown Perches, y = 285..310)
    { id: 'dc3-cr1', x: 2120, y: 290, w: 440, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc3-cr2', x: 3540, y: 295, w: 460, h: 18, oneWay: true, style: 'rafter' },

    // STRATA 1 (Roof-Spine Vertebral Rafters, y = 450..480)
    { id: 'dc3-r1', x: 760, y: 470, w: 500, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc3-r2', x: 1400, y: 440, w: 440, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc3-r3', x: 2000, y: 460, w: 600, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc3-w-r3', x: 2260, y: 436, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc3-r4', x: 2760, y: 430, w: 480, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc3-r5', x: 3420, y: 465, w: 620, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc3-w-r5', x: 3680, y: 441, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc3-r6', x: 4220, y: 450, w: 560, h: 20, oneWay: true, style: 'rafter' },

    // STRATA 2 (Upper Rib-Gallery Cultist Walkways, y = 770)
    { id: 'dc3-u1', x: 820, y: 770, w: 700, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc3-u2', x: 1680, y: 770, w: 760, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc3-u3', x: 2620, y: 770, w: 700, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc3-u4', x: 3480, y: 770, w: 780, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc3-u5', x: 4420, y: 770, w: 600, h: 22, oneWay: true, style: 'bridge' },
    // Upper Updrafts up to the Roof-Spine!
    { id: 'dc3-wu1', x: 1220, y: 746, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc3-wu2', x: 2980, y: 746, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc3-wu3', x: 4620, y: 746, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // STRATA 3 (Lower Chest-Cavity Flooded Rib-Arches, y = 1085)
    { id: 'dc3-m1', x: 960, y: 1085, w: 560, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc3-m2', x: 1740, y: 1085, w: 600, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc3-m3', x: 2560, y: 1085, w: 600, h: 20, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc3-m4', x: 3380, y: 1085, w: 580, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc3-m5', x: 4200, y: 1085, w: 680, h: 20, oneWay: true, style: 'timber' },

    // STRATA 4 (Abyssal Tidal Bone-Bed Floor, y = 1400 + Vertical Updraft Chimneys)
    { id: 'dc3-fl1', x: 720, y: F, w: 1180, h: 240, style: 'stone' },
    { id: 'dc3-w-f1', x: 1580, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc3-fl2', x: 2060, y: F, w: 1280, h: 240, style: 'stone' },
    { id: 'dc3-w-f2', x: 2400, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc3-w-f3', x: 3120, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc3-fl3', x: 3520, y: F, w: 1540, h: 240, style: 'stone' },
    { id: 'dc3-w-f4', x: 4040, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc3-w-f5', x: 4860, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Exit Bone-Sluice Bastion Chamber (x = 5060..6120)
    { id: 'dc3-end', x: 5060, y: 1085, w: 1060, h: 555, style: 'stone' },
    { id: 'dc3-end-hi', x: 5220, y: 770, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc3-end-top', x: 5300, y: 520, w: 280, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc3-end-w', x: 5140, y: 1061, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'crane_disciple', x: 1120, y: 770, facing: -1, patrolRadius: 155, customName: 'Ossuary Cult-Zealot', corruptionTier: 2 },
    { type: 'cloud_wyrmling', x: 1140, y: 420, facing: -1, patrolRadius: 185, customName: 'Ribcage Wyrmling', corruptionTier: 2 },
    { type: 'skeleton', x: 1260, y: F, facing: -1, patrolRadius: 165, customName: 'Drowned Tomb-Guard' },
    { type: 'cult_ritualist', x: 1960, y: 1085, facing: -1, patrolRadius: 140, customName: 'Marrow Bell-Chanter', corruptionTier: 2 },
    { type: 'jade_sentinel', x: 2020, y: 710, facing: -1, patrolRadius: 160, customName: 'Rib-Vault Censer', corruptionTier: 2 },
    { type: 'acolyte', x: 2280, y: 460, facing: -1, patrolRadius: 135, customName: 'Aqueduct Hymn-Priest' },
    { type: 'bone_drake_brute', x: 2660, y: F, facing: -1, patrolRadius: 165, customName: 'Marrow Bone-Hulk', corruptionTier: 2 },
    { type: 'wraith', x: 2940, y: 1260, facing: -1, patrolRadius: 175, customName: 'Dragon-Grave Shade' },
    { type: 'crane_disciple', x: 2880, y: 1085, facing: -1, patrolRadius: 155, customName: 'Ossuary Cult-Zealot', corruptionTier: 2 },
    { type: 'cult_ritualist', x: 2960, y: 770, facing: -1, patrolRadius: 145, customName: 'Rib-Gallery Chanter', corruptionTier: 2 },
    { type: 'cloud_wyrmling', x: 3700, y: 410, facing: -1, patrolRadius: 195, customName: 'Ribcage Wyrmling', corruptionTier: 2 },
    { type: 'acolyte', x: 3820, y: 770, facing: -1, patrolRadius: 135, customName: 'Aqueduct Hymn-Priest' },
    { type: 'crane_disciple', x: 3680, y: 1085, facing: -1, patrolRadius: 150, customName: 'Ossuary Cult-Zealot', corruptionTier: 2 },
    { type: 'bone_drake_brute', x: 4380, y: F, facing: -1, patrolRadius: 170, customName: 'Tide-Bed Bone-Hulk', corruptionTier: 2 },
    { type: 'jade_sentinel', x: 4660, y: 710, facing: -1, patrolRadius: 155, customName: 'Rib-Vault Censer', corruptionTier: 2 },
    { type: 'cult_ritualist', x: 5400, y: 770, facing: -1, patrolRadius: 130, customName: 'Sluice Bell-Chanter', corruptionTier: 2 },
    { type: 'crane_disciple', x: 5460, y: 1085, facing: -1, patrolRadius: 150, customName: 'Sluice Cult-Warden', corruptionTier: 2 },
    { type: 'cloud_wyrmling', x: 5620, y: 920, facing: -1, patrolRadius: 170, customName: 'Sluice Bone-Wyrmling', corruptionTier: 2 },
  ];

  return {
    index: 2,
    roomNumber: 3,
    raidId: 'dragon_crane',
    environment: 'dragon',
    corruptionStage: 2,
    isTraversalRoom: true,
    name: 'Stage 3/8 · The Sunken Ribcage Aqueducts',
    bossName: 'Bone-Cathedral Crossing · Navigate Five Strata Through the Titan Skeleton',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 1060,
    bossZoneStartX: W - 260,
    exitDoorX: W - 150,
    theme: DRAGON_THEMES[2],
    platforms,
    torches: [
      { x: 240, y: 980, phase: 0.4 },
      { x: 1160, y: 690, phase: 1.5 },
      { x: 2300, y: 380, phase: 2.4 },
      { x: 2740, y: 1320, phase: 3.1 },
      { x: 3860, y: 690, phase: 0.9 },
      { x: 4660, y: 1320, phase: 1.7 },
      { x: 5440, y: 1005, phase: 2.2 },
    ],
    interactables: [
      { id: 'dc3-brz', kind: 'brazier', x: 300, y: 1060, label: 'Sternum Brazier (+2 MP)', used: false },
      { id: 'dc3-chest-cr1', kind: 'chest', x: 2340, y: 290, label: 'Secret Vertebral Crown Chest (+Potion & Shards)', used: false },
      { id: 'dc3-chest-hi', kind: 'chest', x: 3770, y: 295, label: 'Spine-Crest Reliquary (+Potion & Shards)', used: false },
      { id: 'dc3-altar', kind: 'upgrade_altar', x: 2760, y: F, label: 'Sunken Rib Shrine (Choose 1 of 3)', used: false },
      { id: 'dc3-chest-low', kind: 'chest', x: 5440, y: 520, label: 'Sluice Offering Vault (+Potion & Shards)', used: false },
      { id: 'dc3-door', kind: 'exit_door', x: W - 150, y: 1085, label: 'Enter Cultist Ossuary & Incense Terraces (Stage 4/8)', used: false, locked: false },
    ],
    hidingSpots: [
      { id: 'dc3-h1', x: 1080, y: 1085, w: 66, h: 96, kind: 'curtain' },
      { id: 'dc3-h2', x: 2820, y: 770, w: 66, h: 96, kind: 'alcove' },
      { id: 'dc3-h3', x: 4460, y: 1085, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 4 / 8 (BOSS 2: CANTOR MULAN · ASH-CHANTER · Depth 2)
// CULTIST OSSUARY & INCENSE TERRACES
// High ossuary cliff -> 5-story Hanging Pagoda Bell-Tower -> 3-route Crematory Terraces & Crypt -> Belfry Boss Arena!
// ────────────────────────────────────────────────────────────────────────────
function buildDragonStage4Ossuary(): StageDef {
  const W = 5860;
  const F = 1320;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: West Ossuary Clifftop & High Ash-Gallery (x = 0..1080)
    { id: 'dc4-west', x: 0, y: 760, w: 1020, h: 800, style: 'stone' },
    { id: 'dc4-west-hi', x: 420, y: 575, w: 360, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc4-west-w', x: 860, y: 736, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone B: THE 5-STORY HANGING CULT PAGODA BELL-TOWER (x = 1020..2980)
    // Pit Floor beneath tower (with twin emerald updrafts)
    { id: 'dc4-pit', x: 1020, y: F, w: 1960, h: 240, style: 'stone' },
    { id: 'dc4-w-pit1', x: 1200, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc4-w-pit2', x: 2640, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    // Central 5-Story Hanging Pagoda Core (x = 1520..2460)
    { id: 'dc4-p-f1', x: 1520, y: 1100, w: 940, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc4-p-f2', x: 1580, y: 880, w: 820, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc4-p-f3', x: 1650, y: 660, w: 680, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc4-p-f4', x: 1730, y: 460, w: 520, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc4-p-f5', x: 1830, y: 290, w: 320, h: 18, oneWay: true, style: 'rafter' },
    // Flanking side-balconies, crumbling chain-walks & pagoda updrafts
    { id: 'dc4-bal-l', x: 1120, y: 950, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc4-bal-l2', x: 1160, y: 660, w: 260, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc4-bal-r', x: 2560, y: 950, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc4-bal-r2', x: 2520, y: 660, w: 260, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc4-w-tow1', x: 1930, y: 1076, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc4-w-tow2', x: 1930, y: 636, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc4-w-tow3', x: 1930, y: 436, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone C: 3-Route Crematory Terraces & Secret Under-Crypt Labyrinth (x = 2980..4360)
    // High crumbling ash-rafters
    { id: 'dc4-hi-c1', x: 3060, y: 470, w: 380, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc4-hi-c2', x: 3560, y: 455, w: 420, h: 18, oneWay: true, style: 'rafter' },
    // Mid terraces
    { id: 'dc4-ter1', x: 2980, y: 840, w: 400, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc4-ter2', x: 3460, y: 685, w: 400, h: 20, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc4-ter3', x: 3920, y: 880, w: 360, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc4-w-ter', x: 3140, y: 816, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    // Lower Bone-Crypt Floor underneath the terraces
    { id: 'dc4-crypt', x: 2980, y: F, w: 1380, h: 240, style: 'stone' },
    { id: 'dc4-crypt-roof', x: 3200, y: 1075, w: 720, h: 34, style: 'stone' },
    { id: 'dc4-w-cr', x: 4060, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone D: Ash-Chanter's Ritual Belfry Boss Arena (x = 4360..5860)
    { id: 'dc4-boss', x: 4360, y: F, w: 1500, h: 240, style: 'boss_floor' },
    { id: 'dc4-bw1', x: 4560, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc4-bw2', x: 5440, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc4-bp1', x: 4700, y: 1010, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc4-bp2', x: 5140, y: 1010, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc4-bp-hi', x: 4860, y: 780, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc4-bp-eaveL', x: 4440, y: 820, w: 200, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc4-bp-eaveR', x: 5520, y: 820, w: 200, h: 18, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'crane_disciple', x: 640, y: 760, facing: -1, patrolRadius: 140, customName: 'Ossuary Cult-Zealot', corruptionTier: 2 },
    { type: 'cult_ritualist', x: 620, y: 575, facing: -1, patrolRadius: 120, customName: 'Ash Bell-Chanter', corruptionTier: 2 },
    { type: 'acolyte', x: 1820, y: 1100, facing: -1, patrolRadius: 150, customName: 'Bell-Tower Chanter' },
    { type: 'crane_disciple', x: 2140, y: 1100, facing: -1, patrolRadius: 150, customName: 'Pagoda Cult-Blade', corruptionTier: 2 },
    { type: 'crane_disciple', x: 1980, y: 880, facing: -1, patrolRadius: 160, customName: 'Incense Zealot', corruptionTier: 2 },
    { type: 'cult_ritualist', x: 2240, y: 660, facing: -1, patrolRadius: 140, customName: 'Belfry Bell-Chanter', corruptionTier: 2 },
    { type: 'jade_sentinel', x: 1860, y: 600, facing: -1, patrolRadius: 160, customName: 'Pagoda Censer-Ward', corruptionTier: 2 },
    { type: 'cloud_wyrmling', x: 1980, y: 400, facing: -1, patrolRadius: 195, customName: 'Belfry Bone-Wyrmling', corruptionTier: 2 },
    { type: 'bone_drake_brute', x: 1660, y: F, facing: -1, patrolRadius: 165, customName: 'Ossuary Bone-Hulk', corruptionTier: 2 },
    { type: 'skeleton', x: 2340, y: F, facing: -1, patrolRadius: 160, customName: 'Ossuary Bone-Guard' },
    { type: 'wraith', x: 3420, y: 1220, facing: -1, patrolRadius: 160, customName: 'Crypt Ash-Shade' },
    { type: 'bone_drake_brute', x: 3740, y: F, facing: -1, patrolRadius: 150, customName: 'Crypt Bone-Hulk', corruptionTier: 2 },
    { type: 'cult_ritualist', x: 3740, y: 455, facing: -1, patrolRadius: 130, customName: 'Ash-Rafter Chanter', corruptionTier: 3 },
    { type: 'acolyte', x: 3640, y: 685, facing: -1, patrolRadius: 130, customName: 'Terrace Ash-Priest' },
    { type: 'crane_disciple', x: 4060, y: 880, facing: -1, patrolRadius: 130, customName: 'Incense Zealot', corruptionTier: 3 },
    { type: 'jade_sentinel', x: 3220, y: 780, facing: -1, patrolRadius: 145, customName: 'Crematory Censer', corruptionTier: 2 },
    { type: 'cloud_wyrmling', x: 4100, y: 680, facing: -1, patrolRadius: 170, customName: 'Terrace Bone-Wyrmling', corruptionTier: 3 },
    { type: 'boss_ash_chanter', x: 5140, y: 980, facing: -1, patrolRadius: 340, customName: 'Cantor Mulan · Ash-Chanter', customHp: 25, isBigBoss: false },
  ];

  return {
    index: 3,
    roomNumber: 4,
    raidId: 'dragon_crane',
    environment: 'dragon',
    corruptionStage: 2,
    name: 'Stage 4/8 · Cultist Ossuary & Incense Terraces',
    bossName: 'Cantor Mulan · Ash-Chanter',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 760,
    bossZoneStartX: 4400,
    exitDoorX: W - 150,
    theme: DRAGON_THEMES[2],
    platforms,
    torches: [
      { x: 260, y: 680, phase: 0.3 },
      { x: 1990, y: 1020, phase: 1.4 },
      { x: 1990, y: 580, phase: 2.6 },
      { x: 3560, y: 1240, phase: 3.4 },
      { x: 3760, y: 375, phase: 1.8 },
      { x: 4640, y: 1240, phase: 0.9 },
      { x: 5520, y: 1240, phase: 2.1 },
    ],
    interactables: [
      { id: 'dc4-brz', kind: 'brazier', x: 320, y: 760, label: 'Incense Brazier (+2 MP)', used: false },
      { id: 'dc4-chest-top', kind: 'chest', x: 1990, y: 290, label: 'Bell-Tower Apex Reliquary (+Potion & Shards)', used: false },
      { id: 'dc4-chest-hi', kind: 'chest', x: 3770, y: 455, label: 'High Ash-Rafter Stash (+Potion & Shards)', used: false },
      { id: 'dc4-chest-crypt', kind: 'chest', x: 3560, y: F, label: 'Hidden Under-Crypt Chest (+Potion & Shards)', used: false },
      { id: 'dc4-altar', kind: 'upgrade_altar', x: 1990, y: F, label: 'Ash-Chanter Shrine (Choose 1 of 3)', used: false },
      { id: 'dc4-font', kind: 'fountain', x: 4460, y: F, label: 'Sanctified Spring (+2 HP / +2 MP)', used: false },
      { id: 'dc4-door', kind: 'exit_door', x: W - 150, y: F, label: 'Descend into the Wyrm-Spine Chasm (Stage 5/8)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'dc4-h1', x: 1740, y: 880, w: 66, h: 96, kind: 'curtain' },
      { id: 'dc4-h2', x: 3340, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'dc4-h3', x: 3120, y: 840, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 5 / 8 (BOSS 3: OSSUARY COLOSSUS · BONE-WINGED DRAKE · Depth 3)
// THE WYRM-SPINE CHASM & SKULL CLOISTER
// Chasm overlook -> Monumental 6-tier Dragon-Skull Spire (climb over OR tunnel beneath!) -> 3-tier Vertebrae Rapids -> Ossuary Basin!
// ────────────────────────────────────────────────────────────────────────────
function buildDragonStage5WyrmSpineChasm(): StageDef {
  const W = 6020;
  const F = 1480;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: Misty Chasm Overlook, High Sky-Span & Descending Bone-Steps (x = 0..1500)
    { id: 'dc5-ov', x: 0, y: 780, w: 720, h: 940, style: 'stone' },
    { id: 'dc5-ov-top', x: 340, y: 580, w: 320, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc5-step1', x: 780, y: 950, w: 280, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc5-step2', x: 1090, y: 1140, w: 290, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc5-ov-hi', x: 840, y: 650, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc5-ov-hi2', x: 1280, y: 560, w: 260, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc5-valley-l', x: 720, y: F, w: 880, h: 240, style: 'stone' },
    { id: 'dc5-w-vl', x: 1400, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone B: THE MONUMENTAL 6-TIER DRAGON-SKULL SPIRE (x = 1500..3680)
    // Under-Spire Jaw Tunnel (y = 1480, sheltered beneath the spire's stone belly!)
    { id: 'dc5-under', x: 1600, y: F, w: 2060, h: 240, style: 'stone' },
    { id: 'dc5-belly', x: 1880, y: 1230, w: 1360, h: 52, style: 'stone' },
    // 6 Climbing Spire Tiers (y = 1130 -> 950 -> 770 -> 590 -> 440 -> 310)
    { id: 'dc5-sp-l1', x: 1560, y: 1130, w: 320, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc5-sp-r1', x: 3240, y: 1130, w: 320, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc5-sp-l2', x: 1780, y: 950, w: 380, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc5-sp-r2', x: 2960, y: 950, w: 380, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc5-sp-mid', x: 2180, y: 770, w: 760, h: 22, oneWay: true, style: 'rafter' },
    { id: 'dc5-sp-crL', x: 1740, y: 720, w: 280, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc5-sp-crR', x: 3100, y: 720, w: 280, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc5-sp-hi', x: 2280, y: 590, w: 560, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc5-sp-peak', x: 2370, y: 440, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc5-sp-crown', x: 2440, y: 310, w: 240, h: 18, oneWay: true, style: 'rafter' },
    // Spire Emerald Updrafts
    { id: 'dc5-w-sp1', x: 1960, y: 926, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc5-w-sp2', x: 2500, y: 746, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc5-w-sp-hi', x: 2500, y: 416, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc5-w-sp3', x: 3440, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone C: 3-Tier Cascading Crumbling Vertebrae Rapids (x = 3660..4560)
    { id: 'dc5-rap1', x: 3680, y: 970, w: 270, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc5-rap2', x: 4040, y: 1110, w: 280, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc5-rap-hi1', x: 3740, y: 690, w: 340, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc5-rap-hi2', x: 4140, y: 620, w: 320, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc5-rap-fl', x: 3660, y: F, w: 900, h: 240, style: 'stone' },
    { id: 'dc5-w-rap', x: 4280, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone D: The Ossuary Basin Boss Arena (x = 4560..6020)
    { id: 'dc5-boss', x: 4560, y: F, w: 1460, h: 240, style: 'boss_floor' },
    { id: 'dc5-bw1', x: 4740, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc5-bw2', x: 5600, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc5-bp1', x: 4860, y: 1140, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc5-bp2', x: 5300, y: 1140, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc5-bp-hi', x: 5020, y: 890, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc5-bp-wingL', x: 4620, y: 940, w: 200, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc5-bp-wingR', x: 5660, y: 940, w: 200, h: 18, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'crane_disciple', x: 960, y: 650, facing: -1, patrolRadius: 130, customName: 'Cloister Fanatic', corruptionTier: 3 },
    { type: 'cult_ritualist', x: 500, y: 580, facing: -1, patrolRadius: 120, customName: 'Chasm Bell-Chanter', corruptionTier: 3 },
    { type: 'gargoyle', x: 1180, y: 1380, facing: -1, patrolRadius: 155, customName: 'Chasm Bone-Warden' },
    { type: 'bone_drake_brute', x: 2140, y: F, facing: -1, patrolRadius: 175, customName: 'Jaw-Tunnel Bone-Hulk', corruptionTier: 3 },
    { type: 'skeleton', x: 2460, y: F, facing: -1, patrolRadius: 170, customName: 'Jaw-Tunnel Revenant' },
    { type: 'wraith', x: 2880, y: 1380, facing: -1, patrolRadius: 175, customName: 'Elder Wyrm-Shade' },
    { type: 'crane_disciple', x: 1940, y: 950, facing: -1, patrolRadius: 150, customName: 'Spire Blade-Zealot', corruptionTier: 3 },
    { type: 'acolyte', x: 2420, y: 770, facing: -1, patrolRadius: 160, customName: 'Spire Ritualist' },
    { type: 'cult_ritualist', x: 2680, y: 770, facing: -1, patrolRadius: 150, customName: 'Skull-Spire Bell-Chanter', corruptionTier: 3 },
    { type: 'cloud_wyrmling', x: 2540, y: 520, facing: -1, patrolRadius: 210, customName: 'Ossuary Bone-Wyrmling', corruptionTier: 3 },
    { type: 'jade_sentinel', x: 3120, y: 890, facing: -1, patrolRadius: 155, customName: 'Skull-Spire Censer', corruptionTier: 3 },
    { type: 'crane_disciple', x: 3400, y: 1130, facing: -1, patrolRadius: 140, customName: 'Spire Blade-Zealot', corruptionTier: 3 },
    { type: 'crane_disciple', x: 3880, y: 690, facing: -1, patrolRadius: 135, customName: 'Cloister Fanatic', corruptionTier: 3 },
    { type: 'cult_ritualist', x: 4260, y: 620, facing: -1, patrolRadius: 120, customName: 'Rapids Bell-Chanter', corruptionTier: 3 },
    { type: 'bone_drake_brute', x: 3960, y: F, facing: -1, patrolRadius: 160, customName: 'Chasm Bone-Hulk', corruptionTier: 3 },
    { type: 'gargoyle', x: 4260, y: 1360, facing: -1, patrolRadius: 150, customName: 'Chasm Bone-Warden' },
    { type: 'cloud_wyrmling', x: 4160, y: 900, facing: -1, patrolRadius: 185, customName: 'Rapids Wyrmling', corruptionTier: 3 },
    { type: 'wraith', x: 3420, y: 660, facing: -1, patrolRadius: 160, customName: 'Chasm Wyrm-Shade' },
    { type: 'boss_ossuary_drake', x: 5340, y: 1120, facing: -1, patrolRadius: 350, customName: 'Ossuary Colossus · Bone-Winged Drake', customHp: 29, isBigBoss: false },
  ];

  return {
    index: 4,
    roomNumber: 5,
    raidId: 'dragon_crane',
    environment: 'dragon',
    corruptionStage: 3,
    name: 'Stage 5/8 · The Wyrm-Spine Chasm & Skull Cloister',
    bossName: 'Ossuary Colossus · Bone-Winged Drake',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 780,
    bossZoneStartX: 4600,
    exitDoorX: W - 150,
    theme: DRAGON_THEMES[3],
    platforms,
    torches: [
      { x: 260, y: 700, phase: 0.4 },
      { x: 2560, y: 690, phase: 1.7 },
      { x: 2560, y: 1400, phase: 2.5 },
      { x: 3920, y: 610, phase: 3.2 },
      { x: 4780, y: 1400, phase: 0.9 },
      { x: 5640, y: 1400, phase: 2.1 },
    ],
    interactables: [
      { id: 'dc5-brz', kind: 'brazier', x: 320, y: 780, label: 'Cloister Brazier (+2 MP)', used: false },
      { id: 'dc5-chest-peak', kind: 'chest', x: 2560, y: 310, label: 'Dragon-Skull Crown Vault (+Potion & Shards)', used: false },
      { id: 'dc5-chest-rap', kind: 'chest', x: 4280, y: 620, label: 'Vertebrae Ridge Reliquary (+Potion & Shards)', used: false },
      { id: 'dc5-altar', kind: 'upgrade_altar', x: 2560, y: F, label: 'Jaw-Tunnel Shrine (Choose 1 of 3)', used: false },
      { id: 'dc5-font', kind: 'fountain', x: 4640, y: F, label: 'Wyrm-Vein Spring (+2 HP / +2 MP)', used: false },
      { id: 'dc5-door', kind: 'exit_door', x: W - 150, y: F, label: 'Enter the Whispering Skull-Catacombs (Stage 6/8)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'dc5-h1', x: 2040, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'dc5-h2', x: 2360, y: 770, w: 66, h: 96, kind: 'curtain' },
      { id: 'dc5-h3', x: 3820, y: F, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 2, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 6 / 8 (TRAVERSAL · NO BOSS · Depth 4)
// THE WHISPERING SKULL-CATACOMBS
// Three colossal 5-story suspended cultist ossuary islands linked across abyssal gaps by high/mid/low bone spans + Gatehouse!
// ────────────────────────────────────────────────────────────────────────────
function buildDragonStage6SkullCatacombs(): StageDef {
  const W = 6200;
  const F = 1440;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Entry Cliff Threshold (x = 0..760)
    { id: 'dc6-start', x: 0, y: 840, w: 740, h: 840, style: 'stone' },
    { id: 'dc6-start-hi', x: 280, y: 640, w: 300, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc6-w-s', x: 560, y: 816, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // SUSPENDED ISLAND 1 (x = 960..2160) — 5-Story Bone-Reliquary Vault
    { id: 'dc6-i1-f5', x: 1260, y: 310, w: 560, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc6-i1-f4', x: 1020, y: 475, w: 1020, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc6-i1-f3', x: 960, y: 795, w: 1160, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc6-i1-f2', x: 1000, y: 1110, w: 1080, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc6-i1-f1', x: 960, y: F, w: 1200, h: 240, style: 'stone' },
    { id: 'dc6-i1-w1', x: 1500, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc6-i1-w2', x: 1500, y: 771, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc6-i1-w3', x: 1500, y: 451, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Abyssal Bridge Span 1 -> 2 (x = 2160..2760)
    { id: 'dc6-br1-hi', x: 2220, y: 485, w: 460, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc6-br1-mid', x: 2260, y: 825, w: 400, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc6-br1-lo', x: 2300, y: 1190, w: 320, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc6-w-g1', x: 2400, y: 1166, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // SUSPENDED ISLAND 2 (x = 2760..4020) — The Cultist Blood-Bell Reliquary (5-Story + Secret Roof Sanctuary)
    { id: 'dc6-i2-f5', x: 3060, y: 300, w: 620, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc6-i2-f4', x: 2820, y: 465, w: 1100, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc6-i2-f3', x: 2760, y: 795, w: 1240, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc6-i2-f2', x: 2820, y: 1110, w: 1120, h: 20, oneWay: true, style: 'timber' },
    { id: 'dc6-i2-f1', x: 2760, y: F, w: 1260, h: 240, style: 'stone' },
    { id: 'dc6-i2-w1', x: 3320, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc6-i2-w2', x: 3320, y: 771, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc6-i2-w3', x: 3320, y: 441, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // Abyssal Bridge Span 2 -> 3 (x = 4020..4620)
    { id: 'dc6-br2-hi', x: 4080, y: 480, w: 460, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc6-br2-mid', x: 4120, y: 825, w: 400, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc6-br2-lo', x: 4160, y: 1190, w: 320, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc6-w-g2', x: 4260, y: 1166, w: 115, h: 24, oneWay: true, style: 'wind_pad' },

    // SUSPENDED ISLAND 3 & FORTIFIED 3-TIER SANCTUM GATEHOUSE (x = 4620..6200)
    { id: 'dc6-i3-f4', x: 4920, y: 380, w: 480, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc6-i3-f3', x: 4680, y: 575, w: 860, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc6-i3-f2', x: 4620, y: 840, w: 1580, h: 840, style: 'stone' },
    { id: 'dc6-i3-w', x: 4780, y: 816, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc6-i3-w2', x: 5120, y: 551, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'crane_disciple', x: 1260, y: 795, facing: -1, patrolRadius: 155, customName: 'Blood-Jade Fanatic', corruptionTier: 4 },
    { type: 'cult_ritualist', x: 1820, y: 795, facing: -1, patrolRadius: 145, customName: 'Vault I Bell-Chanter', corruptionTier: 4 },
    { type: 'jade_sentinel', x: 1740, y: 420, facing: -1, patrolRadius: 165, customName: 'Abyssal Censer-Idol', corruptionTier: 4 },
    { type: 'bone_drake_brute', x: 1340, y: F, facing: -1, patrolRadius: 165, customName: 'Catacomb Bone-Hulk', corruptionTier: 4 },
    { type: 'skeleton', x: 1840, y: F, facing: -1, patrolRadius: 170, customName: 'Catacomb Bone-Knight' },
    { type: 'cloud_wyrmling', x: 1540, y: 260, facing: -1, patrolRadius: 185, customName: 'Vault-Crown Wyrmling', corruptionTier: 4 },
    { type: 'wraith', x: 2440, y: 745, facing: -1, patrolRadius: 165, customName: 'Abyssal Wyrm-Wraith' },
    { type: 'acolyte', x: 3040, y: 795, facing: -1, patrolRadius: 150, customName: 'Skull-Chanter' },
    { type: 'cult_ritualist', x: 3680, y: 795, facing: -1, patrolRadius: 150, customName: 'Blood-Bell Chanter', corruptionTier: 4 },
    { type: 'cloud_wyrmling', x: 3380, y: 410, facing: -1, patrolRadius: 210, customName: 'Abyssal Bone-Wyrmling', corruptionTier: 4 },
    { type: 'crane_disciple', x: 3120, y: 1110, facing: -1, patrolRadius: 160, customName: 'Blood-Jade Fanatic', corruptionTier: 4 },
    { type: 'crane_disciple', x: 3660, y: 1110, facing: -1, patrolRadius: 160, customName: 'Blood-Jade Fanatic', corruptionTier: 4 },
    { type: 'bone_drake_brute', x: 3180, y: F, facing: -1, patrolRadius: 170, customName: 'Reliquary Bone-Hulk', corruptionTier: 4 },
    { type: 'gargoyle', x: 3680, y: 1340, facing: -1, patrolRadius: 165, customName: 'Vault Stone-Drake' },
    { type: 'jade_sentinel', x: 3380, y: 250, facing: -1, patrolRadius: 160, customName: 'Blood-Bell Censer', corruptionTier: 4 },
    { type: 'wraith', x: 4320, y: 745, facing: -1, patrolRadius: 165, customName: 'Abyssal Wyrm-Wraith' },
    { type: 'crane_disciple', x: 5040, y: 840, facing: -1, patrolRadius: 165, customName: 'Sanctum Gate-Fanatic', corruptionTier: 4 },
    { type: 'cult_ritualist', x: 5140, y: 575, facing: -1, patrolRadius: 150, customName: 'Gatehouse Bell-Chanter', corruptionTier: 4 },
    { type: 'bone_drake_brute', x: 5480, y: 840, facing: -1, patrolRadius: 155, customName: 'Gatehouse Bone-Hulk', corruptionTier: 4 },
    { type: 'acolyte', x: 5760, y: 840, facing: -1, patrolRadius: 130, customName: 'Sanctum Gate-Priest' },
  ];

  return {
    index: 5,
    roomNumber: 6,
    raidId: 'dragon_crane',
    environment: 'dragon',
    corruptionStage: 4,
    isTraversalRoom: true,
    name: 'Stage 6/8 · The Whispering Skull-Catacombs',
    bossName: 'Abyssal Catacombs · Storm the Three Suspended Ossuary Vaults',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 840,
    bossZoneStartX: W - 260,
    exitDoorX: W - 150,
    theme: DRAGON_THEMES[4],
    platforms,
    torches: [
      { x: 240, y: 760, phase: 0.4 },
      { x: 1540, y: 715, phase: 1.5 },
      { x: 1540, y: 1360, phase: 2.0 },
      { x: 3360, y: 715, phase: 2.6 },
      { x: 3360, y: 1360, phase: 3.4 },
      { x: 5040, y: 760, phase: 0.9 },
      { x: 5760, y: 760, phase: 2.1 },
    ],
    interactables: [
      { id: 'dc6-brz', kind: 'brazier', x: 300, y: 840, label: 'Catacomb Brazier (+2 MP)', used: false },
      { id: 'dc6-chest-1', kind: 'chest', x: 1540, y: 310, label: 'Vault I Crown Reliquary (+Potion & Shards)', used: false },
      { id: 'dc6-chest-mid', kind: 'chest', x: 3370, y: 300, label: 'Blood-Bell Roof Vault (+Potion & Shards)', used: false },
      { id: 'dc6-altar', kind: 'upgrade_altar', x: 3380, y: F, label: 'Blood-Bell Altar (Choose 1 of 3)', used: false },
      { id: 'dc6-chest-2', kind: 'chest', x: 5160, y: 380, label: 'Sanctum Gatehouse Chest (+Potion & Shards)', used: false },
      { id: 'dc6-door', kind: 'exit_door', x: W - 150, y: 840, label: 'Enter Sanctum of the Awakening Rite (Stage 7/8)', used: false, locked: false },
    ],
    hidingSpots: [
      { id: 'dc6-h1', x: 1240, y: 1110, w: 66, h: 96, kind: 'curtain' },
      { id: 'dc6-h2', x: 3020, y: 1110, w: 66, h: 96, kind: 'alcove' },
      { id: 'dc6-h3', x: 5280, y: 840, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 2, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 7 / 8 (BOSS 4: HIGH HIEROPHANT SHEN · WYRM-PROPHET · Depth 4)
// SANCTUM OF THE AWAKENING RITE
// 3-tier Forked Processional Causeways -> Symmetrical 5-Layer Summoning Rotunda -> Prophet's Awakening Pit!
// ────────────────────────────────────────────────────────────────────────────
function buildDragonStage7AwakeningSanctum(): StageDef {
  const W = 5840;
  const F = 1420;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: 3-Tier Forked Processional Causeways (x = 0..1680)
    { id: 'dc7-entry', x: 0, y: 860, w: 520, h: 800, style: 'stone' },
    { id: 'dc7-hi-1', x: 560, y: 630, w: 500, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc7-hi-2', x: 1140, y: 565, w: 480, h: 20, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'dc7-lo-1', x: 520, y: 1180, w: 1160, h: 480, style: 'stone' },
    { id: 'dc7-w-a', x: 740, y: 1156, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc7-w-a2', x: 1460, y: 1156, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc7-mid-a', x: 920, y: 900, w: 420, h: 20, oneWay: true, style: 'bridge' },

    // Zone B: THE SYMMETRICAL 5-LAYER SUMMONING ROTUNDA (x = 1680..4180)
    // Floor Layer (y = 1420) with central & flanking ley-beam updraft shafts
    { id: 'dc7-rot-fl', x: 1680, y: F, w: 2500, h: 240, style: 'stone' },
    { id: 'dc7-w-rot0', x: 2870, y: F - 24, w: 120, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc7-w-rotL', x: 1880, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc7-w-rotR', x: 3820, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    // Layer 2 (y = 1100) — Twin flanking choir galleries + central summoning dais
    { id: 'dc7-rot-2l', x: 1780, y: 1100, w: 800, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc7-rot-2r', x: 3260, y: 1100, w: 800, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc7-rot-2c', x: 2740, y: 1100, w: 380, h: 20, oneWay: true, style: 'rafter' },
    // Layer 3 (y = 785) — Upper summoning rings + crumbling connectors
    { id: 'dc7-rot-3l', x: 1900, y: 785, w: 720, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc7-rot-3r', x: 3220, y: 785, w: 720, h: 22, oneWay: true, style: 'bridge' },
    { id: 'dc7-rot-3c', x: 2760, y: 785, w: 340, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'dc7-w-rot1', x: 2870, y: 1076, w: 120, h: 24, oneWay: true, style: 'wind_pad' },
    // Layer 4 (y = 510) — Crown Altar Deck
    { id: 'dc7-rot-4', x: 2440, y: 510, w: 980, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc7-w-rot2', x: 2870, y: 761, w: 120, h: 24, oneWay: true, style: 'wind_pad' },
    // Layer 5 (y = 330) — Apex Prophet Spire
    { id: 'dc7-rot-5', x: 2710, y: 330, w: 440, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc7-w-rot3', x: 2870, y: 486, w: 120, h: 24, oneWay: true, style: 'wind_pad' },

    // Zone C: High Hierophant Shen's Awakening Pit (x = 4180..5840)
    { id: 'dc7-boss', x: 4180, y: F, w: 1660, h: 240, style: 'boss_floor' },
    { id: 'dc7-bw1', x: 4400, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc7-bw2', x: 5400, y: F - 24, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc7-bp1', x: 4580, y: 1110, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc7-bp2', x: 5080, y: 1110, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'dc7-bp-hi', x: 4780, y: 860, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc7-bp-w3', x: 4910, y: 836, w: 115, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc7-bp-sideL', x: 4280, y: 900, w: 210, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc7-bp-sideR', x: 5480, y: 900, w: 210, h: 18, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'crane_disciple', x: 800, y: 630, facing: -1, patrolRadius: 145, customName: 'Rite-Guard Fanatic', corruptionTier: 4 },
    { type: 'cult_ritualist', x: 1340, y: 565, facing: -1, patrolRadius: 135, customName: 'Causeway Bell-Chanter', corruptionTier: 4 },
    { type: 'bone_drake_brute', x: 1080, y: 1180, facing: -1, patrolRadius: 165, customName: 'Processional Bone-Hulk', corruptionTier: 4 },
    { type: 'skeleton', x: 1420, y: 1180, facing: -1, patrolRadius: 155, customName: 'Sanctum Bone-Sentinel' },
    { type: 'acolyte', x: 2140, y: 1100, facing: -1, patrolRadius: 155, customName: 'Awakening Choir-Priest' },
    { type: 'crane_disciple', x: 2420, y: 1100, facing: -1, patrolRadius: 155, customName: 'Rotunda Zealot', corruptionTier: 4 },
    { type: 'jade_sentinel', x: 2220, y: 725, facing: -1, patrolRadius: 165, customName: 'Rotunda Soul-Censer', corruptionTier: 4 },
    { type: 'cult_ritualist', x: 2660, y: 510, facing: -1, patrolRadius: 150, customName: 'Crown Altar Bell-Chanter', corruptionTier: 4 },
    { type: 'crane_disciple', x: 3180, y: 510, facing: -1, patrolRadius: 165, customName: 'High Cult-Zealot', corruptionTier: 4 },
    { type: 'cloud_wyrmling', x: 2920, y: 280, facing: -1, patrolRadius: 195, customName: 'Spire Wyrmling', corruptionTier: 4 },
    { type: 'bone_drake_brute', x: 2340, y: F, facing: -1, patrolRadius: 175, customName: 'Rotunda Bone-Hulk', corruptionTier: 4 },
    { type: 'bone_drake_brute', x: 3480, y: F, facing: -1, patrolRadius: 175, customName: 'Rotunda Bone-Hulk', corruptionTier: 4 },
    { type: 'cloud_wyrmling', x: 3560, y: 725, facing: -1, patrolRadius: 190, customName: 'Awakened Cove-Wyrmling', corruptionTier: 4 },
    { type: 'wraith', x: 3260, y: 1320, facing: -1, patrolRadius: 175, customName: 'Bound Wyrm-Spirit' },
    { type: 'cult_ritualist', x: 3580, y: 1100, facing: -1, patrolRadius: 150, customName: 'Awakening Bell-Chanter', corruptionTier: 4 },
    { type: 'acolyte', x: 3820, y: 1100, facing: -1, patrolRadius: 145, customName: 'Awakening Choir-Priest' },
    { type: 'jade_sentinel', x: 3800, y: 725, facing: -1, patrolRadius: 160, customName: 'Rotunda Soul-Censer', corruptionTier: 4 },
    { type: 'gargoyle', x: 3960, y: 1320, facing: -1, patrolRadius: 150, customName: 'Pit Stone-Drake' },
    { type: 'boss_wyrm_prophet', x: 5120, y: F, facing: -1, patrolRadius: 360, customName: 'High Hierophant Shen · Wyrm-Prophet', customHp: 34, isBigBoss: false },
  ];

  return {
    index: 6,
    roomNumber: 7,
    raidId: 'dragon_crane',
    environment: 'dragon',
    corruptionStage: 4,
    name: 'Stage 7/8 · Sanctum of the Awakening Rite',
    bossName: 'High Hierophant Shen · Wyrm-Prophet',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 860,
    bossZoneStartX: 4220,
    exitDoorX: W - 150,
    theme: DRAGON_THEMES[4],
    platforms,
    torches: [
      { x: 240, y: 780, phase: 0.4 },
      { x: 2180, y: 1020, phase: 1.5 },
      { x: 2930, y: 430, phase: 2.4 },
      { x: 3640, y: 1020, phase: 3.1 },
      { x: 4460, y: 1340, phase: 0.8 },
      { x: 5480, y: 1340, phase: 2.2 },
    ],
    interactables: [
      { id: 'dc7-brz', kind: 'brazier', x: 300, y: 860, label: 'Awakening Brazier (+2 MP)', used: false },
      { id: 'dc7-chest-lo', kind: 'chest', x: 1120, y: 1180, label: 'Processional Catacomb Chest (+Potion & Shards)', used: false },
      { id: 'dc7-chest-top', kind: 'chest', x: 2930, y: 330, label: 'Apex Prophet Spire Reliquary (+Potion & Shards)', used: false },
      { id: 'dc7-altar', kind: 'upgrade_altar', x: 2440, y: F, label: 'Hierophant Shrine (Choose 1 of 3)', used: false },
      { id: 'dc7-font', kind: 'fountain', x: 4280, y: F, label: 'Elder Wyrm-Spring (+2 HP / +2 MP)', used: false },
      { id: 'dc7-door', kind: 'exit_door', x: W - 150, y: F, label: 'Enter Heart of the Cove · The Ancient Slumbering Lair (FINAL BOSS)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'dc7-h1', x: 1960, y: 1100, w: 66, h: 96, kind: 'curtain' },
      { id: 'dc7-h2', x: 3740, y: 1100, w: 66, h: 96, kind: 'curtain' },
      { id: 'dc7-h3', x: 2660, y: F, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 3, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 8 / 8 (FINAL BOSS · BOSS 5: LONGHE · THE SLUMBERING ELDER WYRM · Depth 5)
// HEART OF THE COVE · THE ANCIENT SLUMBERING LAIR
// Grand 3-step ancient bone descent into a vast 4-tier subterranean amphitheater beneath the 3-phase Elder Wyrm!
// ────────────────────────────────────────────────────────────────────────────
const DC8_W = 2860;
const DC8_F = 1240;
const DC8_H = DC8_F + 240;
const DC8_STAGE: StageDef = {
  index: 7,
  roomNumber: 8,
  raidId: 'dragon_crane',
  environment: 'dragon',
  corruptionStage: 5,
  isBigBossRoom: true,
  name: 'Stage 8/8 · Final Boss · Heart of the Cove',
  bossName: 'Longhe · The Slumbering Elder Wyrm',
  worldWidth: DC8_W,
  worldHeight: DC8_H,
  floorY: DC8_F,
  spawnX: 110,
  spawnY: 880,
  bossZoneStartX: 540,
  exitDoorX: DC8_W - 140,
  theme: DRAGON_THEMES[5],
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: DC8_H, style: 'pillar' },
    { id: 'wall-right', x: DC8_W, y: 0, w: 40, h: DC8_H, style: 'pillar' },
    // Grand 3-step royal bone descent from the Sanctum Gate into the Abyssal Lair!
    { id: 'dc8-step1', x: 0, y: 880, w: 300, h: 600, style: 'stone' },
    { id: 'dc8-step2', x: 300, y: 1000, w: 180, h: 480, style: 'stone' },
    { id: 'dc8-step3', x: 480, y: 1120, w: 180, h: 360, style: 'stone' },
    // Main Amphitheater Boss Floor
    { id: 'dc8-floor', x: 660, y: DC8_F, w: DC8_W - 660, h: 240, style: 'boss_floor' },
    // Triple Emerald Dragon-Breath Updrafts across the Amphitheater
    { id: 'dc8-w1', x: 800, y: DC8_F - 24, w: 120, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc8-w-mid', x: 1620, y: DC8_F - 24, w: 120, h: 24, oneWay: true, style: 'wind_pad' },
    { id: 'dc8-w2', x: 2420, y: DC8_F - 24, w: 120, h: 24, oneWay: true, style: 'wind_pad' },
    // Tier 2 Flanking Bone-Shrine Balconies
    { id: 'dc8-t2-l', x: 1000, y: 980, w: 320, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dc8-t2-r', x: 2020, y: 980, w: 320, h: 20, oneWay: true, style: 'bridge' },
    // Tier 3 Outer Wing-Perches + Central Awakening Bridge
    { id: 'dc8-t3-l', x: 760, y: 790, w: 260, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dc8-t3-c', x: 1460, y: 800, w: 420, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc8-t3-r', x: 2320, y: 790, w: 260, h: 18, oneWay: true, style: 'rafter' },
    // Tier 4 High Celestial Rib-Arch Crown Perch
    { id: 'dc8-t4-hi', x: 1380, y: 585, w: 580, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dc8-w3', x: 1610, y: 776, w: 120, h: 24, oneWay: true, style: 'wind_pad' },
  ],
  torches: [
    { x: 180, y: 800, phase: 0.4 },
    { x: 880, y: 1160, phase: 1.2 },
    { x: 1440, y: 1160, phase: 2.3 },
    { x: 1920, y: 1160, phase: 3.1 },
    { x: 2480, y: 1160, phase: 0.8 },
    { x: 1670, y: 720, phase: 1.9 },
  ],
  interactables: [
    { id: 'dc8-brz', kind: 'brazier', x: 380, y: 1000, label: 'Elder Wyrm Brazier (+2 MP)', used: false },
    { id: 'dc8-font', kind: 'fountain', x: 190, y: 880, label: 'Final Jade Spring (+2 HP / +2 MP)', used: false },
    { id: 'dc8-door', kind: 'exit_door', x: DC8_W - 140, y: DC8_F, label: 'Claim Jade Feather Pearl & Return to Camp', used: false, locked: true },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        {
          type: 'boss_dragon_crane',
          x: 1960,
          y: 880,
          facing: -1,
          patrolRadius: 680,
          customName: 'Longhe · The Slumbering Elder Wyrm',
          customHp: 44,
          isBigBoss: true,
        },
      ],
      0,
      m,
      f
    ),
};

export const DRAGON_CRANE_RAID_ROOMS: StageDef[] = [
  buildDragonStage1Exterior(),
  buildDragonStage2Grotto(),
  buildDragonStage3RibcageAqueducts(),
  buildDragonStage4Ossuary(),
  buildDragonStage5WyrmSpineChasm(),
  buildDragonStage6SkullCatacombs(),
  buildDragonStage7AwakeningSanctum(),
  DC8_STAGE,
];

// ============================================================================
// RAID 9: CORRUPTED DWARVEN MINES (4 Crystal Shafts + Thane Borin!)
// Signature Gimmick: Deep Amethyst Crystal Drifts, Multi-Tier Rail Trestles,
// Secret Smuggler Rail-Tunnels, and Bespoke Dwarven Enemies (Pick-Miner,
// Crystal Keg-Sapper, Runed Vault-Golem)!
// ============================================================================
// ============================================================================
// KHAZ-VAELOR · CORRUPTED MINES (8-STAGE MOUNTAIN-TO-CORE CAMPAIGN · 5 BOSSES)
// Stage 1 begins OUTSIDE the mountain (Ironspine Foothills & Great Mine Mouth),
// then descends through 7 structurally unique, multi-layered underground stages
// (3 sprawling traversal stages + 5 escalating corrupted dwarven boss stages).
// ============================================================================
const KHAZ_THEMES: Record<0 | 1 | 2 | 3 | 4 | 5, StageDef['theme']> = {
  // Stage 1 Exterior (Surface): Crisp alpine twilight sky, snow-dusted granite peaks & pine ridges
  0: {
    skyTop: '#142034',
    skyBottom: '#4a5a74',
    moonColor: '#fef9c3',
    parallaxColor: '#1b2436',
    archColor: 'rgba(104, 68, 38, 0.55)',
    windowColor: 'rgba(251, 191, 36, 0.42)',
    stoneFill: '#3b4252',
    stoneTop: '#cbd5e1',
    bossFloorTop: '#f59e0b',
  },
  // Depth 1 (-120m): Warm lantern-lit Smeltery & Liftworks, dusty granite & early hairline Vaelite veins
  1: {
    skyTop: '#17120e',
    skyBottom: '#2d2219',
    moonColor: '#fbbf24',
    parallaxColor: '#211a15',
    archColor: 'rgba(180, 118, 56, 0.34)',
    windowColor: 'rgba(251, 191, 36, 0.42)',
    stoneFill: '#332b26',
    stoneTop: '#78695c',
    bossFloorTop: '#d97706',
  },
  // Depth 2 (-360m to -580m): Darker, damp Flooded Aqueducts & Blasted Quarry — wet slate & creeping blight
  2: {
    skyTop: '#111420',
    skyBottom: '#212538',
    moonColor: '#c4b5fd',
    parallaxColor: '#171c2b',
    archColor: 'rgba(124, 108, 178, 0.34)',
    windowColor: 'rgba(245, 158, 11, 0.30)',
    stoneFill: '#242535',
    stoneTop: '#7c6aa8',
    bossFloorTop: '#a855f7',
  },
  // Depth 3 (-860m): Humid Amethyst Geode Cathedral — heavy mist, dripping cavern & bursting geodes
  3: {
    skyTop: '#0a0b17',
    skyBottom: '#1c1532',
    moonColor: '#d8b4fe',
    parallaxColor: '#131024',
    archColor: 'rgba(168, 85, 247, 0.38)',
    windowColor: 'rgba(56, 189, 248, 0.28)',
    stoneFill: '#1c172e',
    stoneTop: '#9333ea',
    bossFloorTop: '#c084fc',
  },
  // Depth 4 (-1,200m to -1,500m): Ancient Wizard's Chain-Bound Abyss & Sundered Seal-Chamber
  4: {
    skyTop: '#06040d',
    skyBottom: '#170a2b',
    moonColor: '#e879f9',
    parallaxColor: '#10091f',
    archColor: 'rgba(192, 132, 252, 0.42)',
    windowColor: 'rgba(232, 121, 249, 0.38)',
    stoneFill: '#150f26',
    stoneTop: '#c084fc',
    bossFloorTop: '#e879f9',
  },
  // Depth 5 (-1,800m): The Heartstone Vault — pitch obsidian core & colossal floating Heartstone
  5: {
    skyTop: '#040209',
    skyBottom: '#21093b',
    moonColor: '#f5d0fe',
    parallaxColor: '#0e071c',
    archColor: 'rgba(232, 121, 249, 0.46)',
    windowColor: 'rgba(251, 191, 36, 0.46)',
    stoneFill: '#120b22',
    stoneTop: '#d946ef',
    bossFloorTop: '#f59e0b',
  },
};

// ────────────────────────────────────────────────────────────────────────────
// STAGE 1 / 8 (OUTDOOR TRAVERSAL · NO BOSS)
// IRONSPINE FOOTHILLS & GREAT MINE MOUTH
// Open twilight mountain range -> 3-tier alpine viaduct gorge -> carved mountain portal!
// ────────────────────────────────────────────────────────────────────────────
function buildKhazStage1Exterior(): StageDef {
  const W = 5400;
  const F = 1140;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: Snowy Dwarven Caravan Outpost & Mountain Switchback Trail (x = 0..1460)
    { id: 'kv1-road', x: 0, y: 920, w: 960, h: 460, style: 'stone' },
    { id: 'kv1-sc1', x: 420, y: 760, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv1-sc2', x: 740, y: 600, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv1-sc3', x: 1080, y: 450, w: 340, h: 20, oneWay: true, style: 'rafter' },
    // Lower mountain gorge entry terrace
    { id: 'kv1-gorge-l', x: 960, y: F, w: 660, h: 240, style: 'stone' },
    { id: 'kv1-step-l', x: 1020, y: 1025, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv1-mid-l', x: 1080, y: 760, w: 380, h: 20, oneWay: true, style: 'bridge' },

    // Zone B: THE THREE-TIER IRONSPINE VIADUCT GORGE (x = 1460..3560)
    // Tier 1 (High Aerial Ore-Cableway, y = 410..440)
    { id: 'kv1-cab1', x: 1520, y: 410, w: 360, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv1-cab2', x: 1990, y: 430, w: 320, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'kv1-cab3', x: 2420, y: 390, w: 420, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv1-cab4', x: 2960, y: 440, w: 340, h: 18, oneWay: true, style: 'timber' },
    // Vertical cliff connectors between cableway & viaduct
    { id: 'kv1-con1', x: 1740, y: 580, w: 190, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv1-con2', x: 2680, y: 565, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv1-con3', x: 3220, y: 590, w: 200, h: 18, oneWay: true, style: 'timber' },

    // Tier 2 (Middle Stone Viaduct Bridge & Guard Towers, y = 740)
    { id: 'kv1-via1', x: 1560, y: 740, w: 560, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv1-pil1', x: 2120, y: 630, w: 96, h: 110, style: 'pillar' },
    { id: 'kv1-via2', x: 2216, y: 740, w: 660, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv1-pil2', x: 2876, y: 630, w: 96, h: 110, style: 'pillar' },
    { id: 'kv1-via3', x: 2972, y: 740, w: 580, h: 24, oneWay: true, style: 'bridge' },

    // Tier 3 (Deep Rocky Riverbed Gorge Floor, y = 1140 + climbing steps back to viaduct)
    { id: 'kv1-riv1', x: 1740, y: F, w: 640, h: 240, style: 'stone' },
    { id: 'kv1-riv-st1', x: 1880, y: 950, w: 210, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv1-riv2', x: 2520, y: F, w: 540, h: 240, style: 'stone' },
    { id: 'kv1-riv-st2', x: 2660, y: 945, w: 210, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv1-riv3', x: 3180, y: F, w: 560, h: 240, style: 'stone' },
    { id: 'kv1-riv-st3', x: 3340, y: 955, w: 210, h: 18, oneWay: true, style: 'timber' },

    // Zone C: Stepped Mountainside Approach & Great Carved Gatehouse of Khaz-Vaelor (x = 3560..5400)
    { id: 'kv1-cl1', x: 3620, y: 980, w: 460, h: 400, style: 'stone' },
    { id: 'kv1-cl1-hi', x: 3680, y: 610, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv1-cl2', x: 4080, y: 860, w: 460, h: 520, style: 'stone' },
    { id: 'kv1-cl2-hi', x: 4140, y: 695, w: 260, h: 18, oneWay: true, style: 'rafter' },
    // Mountain Mouth Entry Deck (inside the colossal carved stone archway!)
    { id: 'kv1-gate', x: 4540, y: 860, w: 860, h: 520, style: 'stone' },
    { id: 'kv1-gate-bal', x: 4680, y: 690, w: 240, h: 18, oneWay: true, style: 'timber' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'dwarf_miner', x: 640, y: 920, facing: -1, patrolRadius: 120, customName: 'Ironspine Trail Guard', corruptionTier: 1 },
    { type: 'dwarf_sapper', x: 1220, y: 450, facing: -1, patrolRadius: 110, customName: 'Cliffside Lookout', corruptionTier: 1 },
    { type: 'dwarf_miner', x: 1820, y: 740, facing: -1, patrolRadius: 140, customName: 'Viaduct Warden', corruptionTier: 1 },
    { type: 'dwarf_sapper', x: 1680, y: 410, facing: -1, patrolRadius: 110, customName: 'Cableway Blaster', corruptionTier: 1 },
    { type: 'dwarf_miner', x: 2040, y: F, facing: -1, patrolRadius: 140, customName: 'Gorge Prospector', corruptionTier: 1 },
    { type: 'dwarf_miner', x: 2560, y: 740, facing: -1, patrolRadius: 150, customName: 'Viaduct Warden', corruptionTier: 1 },
    { type: 'dwarf_sapper', x: 2640, y: 390, facing: -1, patrolRadius: 120, customName: 'High-Wire Sapper', corruptionTier: 1 },
    { type: 'runed_golem', x: 3860, y: 980, facing: -1, patrolRadius: 110, customName: 'Gatehouse Stone-Guard', corruptionTier: 1 },
    { type: 'dwarf_miner', x: 4320, y: 860, facing: -1, patrolRadius: 120, customName: 'Mine-Mouth Sentinel', corruptionTier: 1 },
    { type: 'dwarf_sapper', x: 4820, y: 690, facing: -1, patrolRadius: 90, customName: 'Gatehouse Grenadier', corruptionTier: 1 },
  ];

  return {
    index: 0,
    roomNumber: 1,
    raidId: 'dwarven_mines',
    environment: 'dwarven_mines',
    corruptionStage: 0,
    khazExterior: true,
    isTraversalRoom: true,
    name: 'Stage 1/8 · Ironspine Foothills & Mine Mouth',
    bossName: 'Outdoor Approach · Cross the Viaducts to the Mountain Gate',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 920,
    bossZoneStartX: W - 260,
    exitDoorX: 5220,
    theme: KHAZ_THEMES[0],
    platforms,
    torches: [
      { x: 210, y: 825, phase: 0.2 },
      { x: 840, y: 825, phase: 1.4 },
      { x: 1840, y: 645, phase: 2.1 },
      { x: 2540, y: 645, phase: 3.3 },
      { x: 3260, y: 645, phase: 0.9 },
      { x: 4280, y: 765, phase: 2.6 },
      { x: 4720, y: 765, phase: 1.1 },
      { x: 5080, y: 765, phase: 3.8 },
    ],
    interactables: [
      { id: 'kv1-brz', kind: 'brazier', x: 250, y: 920, label: 'Caravan Watch-Fire (+2 MP)', used: false },
      { id: 'kv1-chest-low', kind: 'chest', x: 1340, y: F, label: 'Ravine Supply Strongbox (+Potion & Shards)', used: false },
      { id: 'kv1-chest-hi', kind: 'chest', x: 2560, y: 390, label: 'High Cableway Cache (+Potion & Shards)', used: false },
      { id: 'kv1-altar', kind: 'upgrade_altar', x: 2480, y: 740, label: 'Mountain Waystone Shrine (Choose 1 of 3)', used: false },
      { id: 'kv1-font', kind: 'fountain', x: 2790, y: F, label: 'Glacial Meltwater Pool (+2 HP / +2 MP)', used: false },
      { id: 'kv1-door', kind: 'exit_door', x: 5220, y: 860, label: 'Enter Khaz-Vaelor · The Great Smeltery (-120m)', used: false, locked: false },
    ],
    hidingSpots: [
      { id: 'kv1-h1', x: 520, y: 920, w: 66, h: 96, kind: 'alcove' },
      { id: 'kv1-h2', x: 2320, y: 740, w: 66, h: 96, kind: 'curtain' },
      { id: 'kv1-h3', x: 4220, y: 860, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 2 / 8 (BOSS 1 · DEPTH -120m)
// THE GREAT SMELTERY & LIFTWORKS
// 3-Story Stacked Ore-Sorting Galleries -> Deep Vertical Counterweight Lift Shaft -> Suspended Foundry -> Boss Pit!
// ────────────────────────────────────────────────────────────────────────────
function buildKhazStage2Smeltery(): StageDef {
  const W = 5600;
  const F = 1360;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: THREE-STORY ORE-SORTING HALL (x = 0..1760 — stacked y=460, y=700, y=940!)
    { id: 'kv2-top-l', x: 0, y: 460, w: 720, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv2-top-r', x: 920, y: 460, w: 800, h: 24, oneWay: true, style: 'rafter' },
    { id: 'kv2-loft', x: 520, y: 315, w: 320, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv2-mid-l', x: 0, y: 700, w: 940, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv2-mid-r', x: 1120, y: 700, w: 640, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv2-step-a', x: 760, y: 580, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv2-step-b', x: 940, y: 820, w: 210, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv2-base-a', x: 0, y: 940, w: 1760, h: 660, style: 'stone' },
    { id: 'kv2-pil-a', x: 1320, y: 825, w: 96, h: 115, style: 'pillar' },

    // Zone B: THE GIANT COUNTERWEIGHT VERTICAL LIFT SHAFT (x = 1760..2940 — plunges y=460 -> y=1360!)
    { id: 'kv2-sh1', x: 1840, y: 490, w: 280, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv2-sh2', x: 2260, y: 620, w: 300, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'kv2-sh3', x: 1820, y: 770, w: 340, h: 20, oneWay: true, style: 'bridge' },
    { id: 'kv2-sh4', x: 2340, y: 910, w: 340, h: 20, oneWay: true, style: 'bridge' },
    { id: 'kv2-sh5', x: 1860, y: 1060, w: 300, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'kv2-sh6', x: 2280, y: 1205, w: 320, h: 18, oneWay: true, style: 'timber' },
    // Carved Rock Side-Alcoves tucked into the shaft walls!
    { id: 'kv2-alc-r', x: 2680, y: 740, w: 260, h: 22, oneWay: true, style: 'rafter' },
    { id: 'kv2-alc-r2', x: 2660, y: 1050, w: 280, h: 22, oneWay: true, style: 'bridge' },
    // Shaft bottom floor
    { id: 'kv2-sh-fl', x: 1760, y: F, w: 1220, h: 240, style: 'stone' },

    // Zone C: SUSPENDED SMELTERY FOUNDRY HALL (x = 2940..4380)
    { id: 'kv2-fnd-fl', x: 2980, y: F, w: 1400, h: 240, style: 'stone' },
    { id: 'kv2-fnd-pil1', x: 3320, y: 1230, w: 100, h: 130, style: 'pillar' },
    { id: 'kv2-fnd-pil2', x: 3860, y: 1230, w: 100, h: 130, style: 'pillar' },
    { id: 'kv2-fnd-w1', x: 3060, y: 1170, w: 300, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv2-fnd-w2', x: 3480, y: 1010, w: 360, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv2-fnd-w3', x: 3940, y: 1170, w: 300, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv2-fnd-hi', x: 3220, y: 830, w: 260, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv2-fnd-hi2', x: 3740, y: 830, w: 300, h: 18, oneWay: true, style: 'rafter' },

    // Zone D: FOREMAN GRUDAK'S EXCAVATION PIT (x = 4380..5600)
    { id: 'kv2-boss', x: 4380, y: F, w: 1220, h: 240, style: 'boss_floor' },
    { id: 'kv2-bp1', x: 4540, y: F - 145, w: 240, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv2-bp2', x: 5120, y: F - 145, w: 240, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv2-br', x: 4800, y: F - 280, w: 290, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'dwarf_miner', x: 460, y: 460, facing: -1, patrolRadius: 120, customName: 'Khaz-Vaelor Prospector', corruptionTier: 1 },
    { type: 'dwarf_sapper', x: 1260, y: 460, facing: -1, patrolRadius: 130, customName: 'Ore-Chute Blaster', corruptionTier: 1 },
    { type: 'dwarf_miner', x: 620, y: 700, facing: -1, patrolRadius: 130, customName: 'Smeltery Pick-Miner', corruptionTier: 1 },
    { type: 'dwarf_miner', x: 1080, y: 940, facing: -1, patrolRadius: 150, customName: 'Ore-Fevered Miner', corruptionTier: 1 },
    { type: 'dwarf_sapper', x: 1980, y: 770, facing: -1, patrolRadius: 100, customName: 'Lift-Shaft Sapper', corruptionTier: 1 },
    { type: 'dwarf_miner', x: 2500, y: 910, facing: -1, patrolRadius: 105, customName: 'Hoist Mechanic', corruptionTier: 1 },
    { type: 'runed_golem', x: 2380, y: F, facing: -1, patrolRadius: 140, customName: 'Smeltery Hauler-Golem', corruptionTier: 1 },
    { type: 'dwarf_sapper', x: 3650, y: 1010, facing: -1, patrolRadius: 115, customName: 'Furnace Sapper', corruptionTier: 1 },
    { type: 'dwarf_miner', x: 3620, y: F, facing: -1, patrolRadius: 140, customName: 'Ore-Fevered Miner', corruptionTier: 1 },
    { type: 'runed_golem', x: 4120, y: F, facing: -1, patrolRadius: 110, customName: 'Foundry Sentinel', corruptionTier: 1 },
    {
      type: 'boss_cinder_warden',
      x: 5140,
      y: F,
      facing: -1,
      patrolRadius: 270,
      customName: 'Foreman Grudak · Ore-Fevered',
      customHp: 16,
      isBigBoss: false,
      corruptionTier: 1,
      dwarfBossForm: 1,
    },
  ];

  return {
    index: 1,
    roomNumber: 2,
    raidId: 'dwarven_mines',
    environment: 'dwarven_mines',
    corruptionStage: 1,
    name: 'Stage 2/8 · Depth -120m · Great Smeltery & Liftworks',
    bossName: 'Foreman Grudak · Ore-Fevered',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 460,
    bossZoneStartX: 4360,
    exitDoorX: 5480,
    theme: KHAZ_THEMES[1],
    platforms,
    torches: [
      { x: 200, y: 365, phase: 0.2 },
      { x: 1180, y: 365, phase: 1.4 },
      { x: 420, y: 845, phase: 2.3 },
      { x: 2020, y: 675, phase: 3.1 },
      { x: 2480, y: 1265, phase: 0.7 },
      { x: 3560, y: 1265, phase: 1.9 },
      { x: 4680, y: F - 105, phase: 2.8 },
      { x: 5240, y: F - 105, phase: 4.0 },
    ],
    interactables: [
      { id: 'kv2-brz', kind: 'brazier', x: 240, y: 460, label: 'Smeltery Gate Brazier (+2 MP)', used: false },
      { id: 'kv2-chest1', kind: 'chest', x: 680, y: 315, label: 'Upper Loft Strongbox (+Potion & Shards)', used: false },
      { id: 'kv2-chest2', kind: 'chest', x: 2810, y: 740, label: 'Lift-Shaft Alcove Coffer (+Potion & Shards)', used: false },
      { id: 'kv2-altar', kind: 'upgrade_altar', x: 2790, y: 1050, label: 'Dwarven Forge Shrine (Choose 1 of 3)', used: false },
      { id: 'kv2-font', kind: 'fountain', x: 4220, y: F, label: 'Cooling Forge Trough (+2 HP / +2 MP)', used: false },
      { id: 'kv2-door', kind: 'exit_door', x: 5480, y: F, label: 'Descend to Depth -360m · Flooded Aqueducts', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'kv2-h1', x: 460, y: 940, w: 66, h: 96, kind: 'alcove' },
      { id: 'kv2-h2', x: 2080, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'kv2-h3', x: 3580, y: F, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 3 / 8 (UNDERGROUND TRAVERSAL · NO BOSS · DEPTH -360m)
// THE FLOODED CISTERNS & AQUEDUCTS
// Massive 3-Strata parallel subterranean waterworks (High Flumes / Mid Pump Galleries / Low Cisterns)
// ────────────────────────────────────────────────────────────────────────────
function buildKhazStage3Aqueducts(): StageDef {
  const W = 5800;
  const F = 1420;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Entry Sluice Balcony (y = 500)
    { id: 'kv3-entry', x: 0, y: 500, w: 720, h: 1160, style: 'stone' },
    { id: 'kv3-drop1', x: 720, y: 500, w: 220, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv3-drop2', x: 760, y: 710, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv3-drop3', x: 760, y: 1140, w: 200, h: 18, oneWay: true, style: 'timber' },

    // STRATUM 1 (TOP AQUEDUCT FLUMES, y = 460..520 across x = 1040..4880)
    { id: 'kv3-hi1', x: 1040, y: 480, w: 540, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv3-hi2', x: 1720, y: 460, w: 420, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'kv3-hi3', x: 2280, y: 490, w: 680, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv3-hi4', x: 3100, y: 460, w: 440, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'kv3-hi5', x: 3680, y: 500, w: 560, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv3-hi6', x: 4380, y: 540, w: 480, h: 18, oneWay: true, style: 'timber' },

    // Vertical Connectors (Top <-> Mid)
    { id: 'kv3-tm1', x: 1480, y: 690, w: 210, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv3-tm2', x: 2620, y: 695, w: 210, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv3-tm3', x: 3880, y: 710, w: 210, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv3-tm4', x: 4860, y: 740, w: 220, h: 18, oneWay: true, style: 'timber' },

    // STRATUM 2 (MIDDLE PUMP-HOUSE GALLERIES & STONE PIERS, y = 900..930)
    { id: 'kv3-mid1', x: 960, y: 900, w: 720, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv3-mid2', x: 1840, y: 920, w: 760, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv3-mid-p1', x: 2140, y: 805, w: 96, h: 115, style: 'pillar' },
    { id: 'kv3-mid3', x: 2760, y: 890, w: 820, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv3-mid4', x: 3740, y: 920, w: 780, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv3-mid-p2', x: 4060, y: 805, w: 96, h: 115, style: 'pillar' },
    { id: 'kv3-mid5', x: 4680, y: 960, w: 460, h: 22, oneWay: true, style: 'bridge' },

    // Vertical Connectors (Mid <-> Bottom Cistern)
    { id: 'kv3-mb1', x: 1320, y: 1160, w: 220, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv3-mb2', x: 2480, y: 1170, w: 220, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv3-mb3', x: 3560, y: 1165, w: 220, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv3-mb4', x: 4820, y: 1190, w: 220, h: 18, oneWay: true, style: 'timber' },

    // STRATUM 3 (LOWER FLOODED CISTERN CAUSEWAYS, y = 1420)
    { id: 'kv3-bot1', x: 720, y: F, w: 980, h: 240, style: 'stone' },
    { id: 'kv3-bot2', x: 1840, y: F, w: 960, h: 240, style: 'stone' },
    { id: 'kv3-bot3', x: 2940, y: F, w: 1020, h: 240, style: 'stone' },
    { id: 'kv3-bot4', x: 4100, y: F, w: 820, h: 240, style: 'stone' },

    // Convergence: Submerged Sluice Gatehouse (x = 4920..5800)
    { id: 'kv3-gate', x: 4920, y: F, w: 880, h: 240, style: 'stone' },
    { id: 'kv3-gate-hi', x: 5140, y: 1180, w: 280, h: 18, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'dwarf_miner', x: 480, y: 500, facing: -1, patrolRadius: 110, customName: 'Blight-Touched Delver', corruptionTier: 2 },
    { type: 'dwarf_sapper', x: 1320, y: 480, facing: -1, patrolRadius: 130, customName: 'Aqueduct Sapper', corruptionTier: 2 },
    { type: 'dwarf_miner', x: 1280, y: 900, facing: -1, patrolRadius: 140, customName: 'Sluice-Pump Miner', corruptionTier: 2 },
    { type: 'runed_golem', x: 1260, y: F, facing: -1, patrolRadius: 130, customName: 'Cistern Pump-Golem', corruptionTier: 2 },
    { type: 'dwarf_sapper', x: 2640, y: 490, facing: -1, patrolRadius: 135, customName: 'Crystal-Fuse Sapper', corruptionTier: 2 },
    { type: 'dwarf_miner', x: 2340, y: 920, facing: -1, patrolRadius: 140, customName: 'Sweat-Shaft Delver', corruptionTier: 2 },
    { type: 'dwarf_miner', x: 2320, y: F, facing: -1, patrolRadius: 150, customName: 'Cistern Stalker', corruptionTier: 2 },
    { type: 'dwarf_miner', x: 3180, y: 890, facing: -1, patrolRadius: 145, customName: 'Blight-Touched Delver', corruptionTier: 2 },
    { type: 'runed_golem', x: 3420, y: F, facing: -1, patrolRadius: 130, customName: 'Flooded Vault-Golem', corruptionTier: 2 },
    { type: 'dwarf_sapper', x: 3940, y: 500, facing: -1, patrolRadius: 125, customName: 'Crystal-Fuse Sapper', corruptionTier: 2 },
    { type: 'dwarf_miner', x: 4460, y: F, facing: -1, patrolRadius: 140, customName: 'Sluice-Gate Guard', corruptionTier: 2 },
    { type: 'runed_golem', x: 5280, y: F, facing: -1, patrolRadius: 120, customName: 'Sluice Gatekeeper', corruptionTier: 2 },
  ];

  return {
    index: 2,
    roomNumber: 3,
    raidId: 'dwarven_mines',
    environment: 'dwarven_mines',
    corruptionStage: 2,
    isTraversalRoom: true,
    name: 'Stage 3/8 · Depth -360m · Flooded Cisterns & Aqueducts',
    bossName: '3-Strata Waterworks · Navigate the Aqueducts to the Sluice Gate',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 500,
    bossZoneStartX: W - 260,
    exitDoorX: 5650,
    theme: KHAZ_THEMES[2],
    platforms,
    torches: [
      { x: 210, y: 405, phase: 0.3 },
      { x: 1280, y: 805, phase: 1.4 },
      { x: 2560, y: 395, phase: 2.2 },
      { x: 3160, y: 795, phase: 3.1 },
      { x: 2360, y: F - 95, phase: 0.8 },
      { x: 3640, y: F - 95, phase: 2.5 },
      { x: 5120, y: F - 95, phase: 1.7 },
      { x: 5520, y: F - 95, phase: 3.6 },
    ],
    interactables: [
      { id: 'kv3-brz', kind: 'brazier', x: 240, y: 500, label: 'Sluice Control Brazier (+2 MP)', used: false },
      { id: 'kv3-chest-hi', kind: 'chest', x: 2820, y: 490, label: 'High Flume Strongbox (+Potion & Shards)', used: false },
      { id: 'kv3-chest-mid', kind: 'chest', x: 4320, y: 920, label: 'Pump-House Coffer (+Potion & Shards)', used: false },
      { id: 'kv3-altar', kind: 'upgrade_altar', x: 3440, y: F, label: 'Sunken Runestone Shrine (Choose 1 of 3)', used: false },
      { id: 'kv3-font', kind: 'fountain', x: 5060, y: F, label: 'Seeping Mineral Basin (+2 HP / +2 MP)', used: false },
      { id: 'kv3-door', kind: 'exit_door', x: 5650, y: F, label: 'Descend to Depth -580m · Shattered Quarry', used: false, locked: false },
    ],
    hidingSpots: [
      { id: 'kv3-h1', x: 1120, y: 900, w: 66, h: 96, kind: 'alcove' },
      { id: 'kv3-h2', x: 2140, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'kv3-h3', x: 3920, y: 920, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 4 / 8 (BOSS 2 · DEPTH -580m)
// THE SHATTERED QUARRY & BLASTING PITS
// Deep blasted canyon -> 4-Story Timber Demolition Watchtower -> Irregular Blasted Monolith Pillars + Hidden Bunker -> Boss Pit!
// ────────────────────────────────────────────────────────────────────────────
function buildKhazStage4Quarry(): StageDef {
  const W = 5560;
  const F = 1420;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: West Blasting Cliff Overhang (y = 620)
    { id: 'kv4-cliff-l', x: 0, y: 620, w: 840, h: 1040, style: 'stone' },
    { id: 'kv4-l-hi', x: 280, y: 470, w: 280, h: 18, oneWay: true, style: 'rafter' },

    // Zone B: QUARRY PIT 1 & THE 4-STORY TIMBER DEMOLITION WATCHTOWER (x = 840..2280)
    { id: 'kv4-pit1', x: 840, y: F, w: 1440, h: 240, style: 'stone' },
    // Crumbling approach spans from cliff to tower
    { id: 'kv4-br1', x: 860, y: 620, w: 280, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'kv4-br2', x: 920, y: 1040, w: 240, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv4-br3', x: 960, y: 1240, w: 220, h: 18, oneWay: true, style: 'timber' },
    // 4-Story Watchtower (x = 1220..1860, floors at y=1220, y=1020, y=820, y=620, roof y=430!)
    { id: 'kv4-tw1', x: 1220, y: 1220, w: 640, h: 20, oneWay: true, style: 'bridge' },
    { id: 'kv4-tw2', x: 1260, y: 1020, w: 560, h: 20, oneWay: true, style: 'bridge' },
    { id: 'kv4-tw3', x: 1300, y: 820, w: 480, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv4-tw4', x: 1340, y: 620, w: 400, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv4-tw5', x: 1400, y: 430, w: 280, h: 18, oneWay: true, style: 'timber' },
    // East links off the watchtower
    { id: 'kv4-br4', x: 1880, y: 820, w: 260, h: 18, oneWay: true, crumbling: true, style: 'timber' },
    { id: 'kv4-br5', x: 1920, y: 1220, w: 240, h: 18, oneWay: true, style: 'timber' },

    // Zone C: THE BLASTED MONOLITH RAVINE & UNDER-CLIFF SAPPER BUNKER (x = 2280..4240)
    // Continuous lower blasted quarry floor (hidden bunker corridor running beneath the giant monoliths!)
    { id: 'kv4-bunker', x: 2280, y: F, w: 1960, h: 240, style: 'stone' },
    // Irregular staggered stone monolith columns & blasting decks above the ravine!
    { id: 'kv4-mon1', x: 2280, y: 940, w: 360, h: 26, oneWay: true, style: 'bridge' },
    { id: 'kv4-mon1-st', x: 2340, y: 1180, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv4-mon2', x: 2740, y: 740, w: 340, h: 26, oneWay: true, style: 'bridge' },
    { id: 'kv4-mon2-hi', x: 2780, y: 540, w: 260, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv4-mon3', x: 3180, y: 1080, w: 380, h: 24, oneWay: true, style: 'bridge' },
    { id: 'kv4-mon3-hi', x: 3220, y: 860, w: 300, h: 20, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'kv4-mon4', x: 3640, y: 690, w: 340, h: 24, oneWay: true, style: 'rafter' },
    { id: 'kv4-mon4-lo', x: 3680, y: 1200, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv4-mon5', x: 3920, y: 960, w: 260, h: 18, oneWay: true, style: 'timber' },

    // Zone D: CAPTAIN DURN'S POWDER-VAULT ARENA (x = 4240..5560)
    { id: 'kv4-boss', x: 4240, y: F, w: 1320, h: 240, style: 'boss_floor' },
    { id: 'kv4-bp1', x: 4400, y: F - 150, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv4-bp2', x: 5060, y: F - 150, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv4-br', x: 4720, y: F - 295, w: 290, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'dwarf_miner', x: 560, y: 620, facing: -1, patrolRadius: 120, customName: 'Quarry Blaster-Guard', corruptionTier: 2 },
    { type: 'dwarf_sapper', x: 1540, y: 620, facing: -1, patrolRadius: 130, customName: 'Watchtower Sapper', corruptionTier: 2 },
    { type: 'dwarf_miner', x: 1520, y: 1020, facing: -1, patrolRadius: 150, customName: 'Blight-Stained Miner', corruptionTier: 2 },
    { type: 'dwarf_miner', x: 1560, y: F, facing: -1, patrolRadius: 160, customName: 'Pit-Floor Delver', corruptionTier: 2 },
    { type: 'dwarf_sapper', x: 2460, y: 940, facing: -1, patrolRadius: 110, customName: 'Monolith Grenadier', corruptionTier: 2 },
    { type: 'dwarf_sapper', x: 2900, y: 740, facing: -1, patrolRadius: 110, customName: 'Crystal-Fuse Sapper', corruptionTier: 2 },
    { type: 'runed_golem', x: 2860, y: F, facing: -1, patrolRadius: 140, customName: 'Bunker Stone-Warden', corruptionTier: 2 },
    { type: 'dwarf_miner', x: 3360, y: 1080, facing: -1, patrolRadius: 130, customName: 'Blight-Stained Miner', corruptionTier: 2 },
    { type: 'dwarf_sapper', x: 3800, y: 690, facing: -1, patrolRadius: 110, customName: 'High-Cliff Sapper', corruptionTier: 2 },
    { type: 'runed_golem', x: 3680, y: F, facing: -1, patrolRadius: 140, customName: 'Quarry Crusher-Golem', corruptionTier: 2 },
    {
      type: 'boss_goblin_sapper',
      x: 5060,
      y: F,
      facing: -1,
      patrolRadius: 270,
      customName: 'Blaster Captain Durn · Blight-Stained',
      customHp: 19,
      isBigBoss: false,
      corruptionTier: 2,
      dwarfBossForm: 2,
    },
  ];

  return {
    index: 3,
    roomNumber: 4,
    raidId: 'dwarven_mines',
    environment: 'dwarven_mines',
    corruptionStage: 2,
    name: 'Stage 4/8 · Depth -580m · Shattered Quarry & Blasting Pits',
    bossName: 'Blaster Captain Durn · Blight-Stained',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 620,
    bossZoneStartX: 4220,
    exitDoorX: 5440,
    theme: KHAZ_THEMES[2],
    platforms,
    torches: [
      { x: 200, y: 525, phase: 0.4 },
      { x: 1540, y: 525, phase: 1.5 },
      { x: 1540, y: 1125, phase: 2.7 },
      { x: 2900, y: 645, phase: 0.9 },
      { x: 3120, y: F - 95, phase: 2.2 },
      { x: 3820, y: F - 95, phase: 3.4 },
      { x: 4580, y: F - 105, phase: 1.1 },
      { x: 5200, y: F - 105, phase: 3.9 },
    ],
    interactables: [
      { id: 'kv4-brz', kind: 'brazier', x: 240, y: 620, label: 'Blasting Cliff Brazier (+2 MP)', used: false },
      { id: 'kv4-chest-tw', kind: 'chest', x: 1540, y: 430, label: 'Watchtower Crown Cache (+Potion & Shards)', used: false },
      { id: 'kv4-chest-bk', kind: 'chest', x: 2910, y: 540, label: 'High Monolith Coffer (+Potion & Shards)', used: false },
      { id: 'kv4-altar', kind: 'upgrade_altar', x: 3260, y: F, label: 'Bunker Runestone Shrine (Choose 1 of 3)', used: false },
      { id: 'kv4-font', kind: 'fountain', x: 4080, y: F, label: 'Quarry Cistern Spring (+2 HP / +2 MP)', used: false },
      { id: 'kv4-door', kind: 'exit_door', x: 5440, y: F, label: 'Descend to Depth -860m · Amethyst Cathedral', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'kv4-h1', x: 1360, y: 1220, w: 66, h: 96, kind: 'alcove' },
      { id: 'kv4-h2', x: 2540, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'kv4-h3', x: 3420, y: F, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 5 / 8 (BOSS 3 · DEPTH -860m)
// THE AMETHYST CATHEDRAL & GEODE CHASM
// Hollow misty crystal valley -> Monumental 5-Tier Central Geode Spire (climb to y=480 OR tunnel underneath at y=1460!) -> Boss Basin!
// ────────────────────────────────────────────────────────────────────────────
function buildKhazStage5Cathedral(): StageDef {
  const W = 5760;
  const F = 1460;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: Mid-Height Crystal Overlook & Western Geode Valley Plunge (x = 0..1620)
    { id: 'kv5-entry', x: 0, y: 840, w: 620, h: 860, style: 'stone' },
    { id: 'kv5-arch-hi', x: 540, y: 630, w: 380, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv5-arch-hi2', x: 1060, y: 540, w: 340, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'kv5-plunge1', x: 640, y: 1030, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv5-plunge2', x: 960, y: 1240, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv5-val-l', x: 620, y: F, w: 1000, h: 240, style: 'stone' },

    // Zone B: THE MONUMENTAL 5-TIER CENTRAL GEODE SPIRE (x = 1620..3740)
    // Under-Spire Flooded Tunnel Floor running continuously through the base (y = 1460)!
    { id: 'kv5-spire-base', x: 1620, y: F, w: 2120, h: 240, style: 'stone' },
    { id: 'kv5-sp-pil1', x: 2060, y: 1330, w: 100, h: 130, style: 'pillar' },
    { id: 'kv5-sp-pil2', x: 3200, y: 1330, w: 100, h: 130, style: 'pillar' },
    // Tier 1 (Wide Crystal Ring, y = 1230)
    { id: 'kv5-sp1-l', x: 1620, y: 1230, w: 680, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv5-sp1-r', x: 3060, y: 1230, w: 680, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv5-sp1-m', x: 2460, y: 1250, w: 440, h: 18, oneWay: true, style: 'timber' },
    // Tier 2 (Cathedral Cloister Ring, y = 1000)
    { id: 'kv5-sp2-l', x: 1860, y: 1000, w: 620, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv5-sp2-r', x: 2880, y: 1000, w: 620, h: 22, oneWay: true, style: 'bridge' },
    // Tier 3 (Geode Triforium, y = 760)
    { id: 'kv5-sp3', x: 2140, y: 760, w: 1080, h: 22, oneWay: true, style: 'rafter' },
    // Tier 4 (Spire Crown Apex, y = 510!)
    { id: 'kv5-sp4', x: 2420, y: 510, w: 520, h: 22, oneWay: true, style: 'rafter' },
    // Connecting bridges into the spire from left & right high arches
    { id: 'kv5-sp-con-l', x: 1520, y: 740, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv5-sp-con-r', x: 3560, y: 780, w: 280, h: 18, oneWay: true, crumbling: true, style: 'timber' },

    // Zone C: Eastern Crystal Cascade (x = 3740..4440)
    { id: 'kv5-east-fl', x: 3740, y: F, w: 700, h: 240, style: 'stone' },
    { id: 'kv5-east-1', x: 3860, y: 1020, w: 280, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv5-east-2', x: 4060, y: 1240, w: 260, h: 18, oneWay: true, style: 'timber' },

    // Zone D: WARDEN HALGOR'S GEODE BASIN (x = 4440..5760)
    { id: 'kv5-boss', x: 4440, y: F, w: 1320, h: 240, style: 'boss_floor' },
    { id: 'kv5-bp1', x: 4600, y: F - 155, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv5-bp2', x: 5260, y: F - 155, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv5-br', x: 4920, y: F - 300, w: 290, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'dwarf_miner', x: 420, y: 840, facing: -1, patrolRadius: 110, customName: 'Crystal-Blighted Miner', corruptionTier: 3 },
    { type: 'dwarf_sapper', x: 1210, y: 540, facing: -1, patrolRadius: 105, customName: 'Geode-Arch Sapper', corruptionTier: 3 },
    { type: 'dwarf_miner', x: 1180, y: F, facing: -1, patrolRadius: 140, customName: 'Misty Valley Delver', corruptionTier: 3 },
    { type: 'runed_golem', x: 1940, y: 1230, facing: -1, patrolRadius: 120, customName: 'Geode-Crusted Golem', corruptionTier: 3 },
    { type: 'dwarf_miner', x: 2680, y: F, facing: -1, patrolRadius: 180, customName: 'Under-Spire Stalker', corruptionTier: 3 },
    { type: 'dwarf_sapper', x: 2140, y: 1000, facing: -1, patrolRadius: 130, customName: 'Blight-Keg Sapper', corruptionTier: 3 },
    { type: 'dwarf_miner', x: 3160, y: 1000, facing: -1, patrolRadius: 130, customName: 'Mutated Seam-Cutter', corruptionTier: 3 },
    { type: 'dwarf_sapper', x: 2660, y: 760, facing: -1, patrolRadius: 150, customName: 'Cathedral Blaster', corruptionTier: 3 },
    { type: 'runed_golem', x: 2680, y: 510, facing: -1, patrolRadius: 110, customName: 'Spire Crown Sentinel', corruptionTier: 3 },
    { type: 'dwarf_miner', x: 3400, y: 1230, facing: -1, patrolRadius: 130, customName: 'Crystal-Blighted Miner', corruptionTier: 3 },
    { type: 'runed_golem', x: 3980, y: F, facing: -1, patrolRadius: 120, customName: 'Geode-Crusted Golem', corruptionTier: 3 },
    {
      type: 'boss_slag_titan',
      x: 5260,
      y: F,
      facing: -1,
      patrolRadius: 270,
      customName: 'Quarry Warden Halgor · Crystal-Fused',
      customHp: 23,
      isBigBoss: false,
      corruptionTier: 3,
      dwarfBossForm: 3,
    },
  ];

  return {
    index: 4,
    roomNumber: 5,
    raidId: 'dwarven_mines',
    environment: 'dwarven_mines',
    corruptionStage: 3,
    name: 'Stage 5/8 · Depth -860m · Amethyst Cathedral & Geode Chasm',
    bossName: 'Quarry Warden Halgor · Crystal-Fused',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 840,
    bossZoneStartX: 4420,
    exitDoorX: 5640,
    theme: KHAZ_THEMES[3],
    platforms,
    torches: [
      { x: 200, y: 745, phase: 0.4 },
      { x: 1180, y: F - 95, phase: 1.7 },
      { x: 2280, y: 665, phase: 2.8 },
      { x: 2680, y: 415, phase: 0.9 },
      { x: 2680, y: F - 95, phase: 2.1 },
      { x: 3960, y: F - 95, phase: 3.4 },
      { x: 4760, y: F - 105, phase: 1.2 },
      { x: 5400, y: F - 105, phase: 3.9 },
    ],
    interactables: [
      { id: 'kv5-brz', kind: 'brazier', x: 240, y: 840, label: 'Cathedral Overlook Brazier (+2 MP)', used: false },
      { id: 'kv5-chest-top', kind: 'chest', x: 2820, y: 510, label: 'Spire Crown Geode Coffer (+Potion & Shards)', used: false },
      { id: 'kv5-chest-low', kind: 'chest', x: 2680, y: F, label: 'Under-Spire Reliquary (+Potion & Shards)', used: false },
      { id: 'kv5-altar', kind: 'upgrade_altar', x: 2680, y: 760, label: 'Amethyst Triforium Shrine (Choose 1 of 3)', used: false },
      { id: 'kv5-font', kind: 'fountain', x: 4260, y: F, label: 'Luminous Cistern Spring (+2 HP / +2 MP)', used: false },
      { id: 'kv5-door', kind: 'exit_door', x: 5640, y: F, label: 'Descend to Depth -1,200m · Chain-Bound Abyss', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'kv5-h1', x: 920, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'kv5-h2', x: 2320, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'kv5-h3', x: 3060, y: 1000, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 6 / 8 (UNDERGROUND TRAVERSAL · NO BOSS · DEPTH -1,200m)
// THE CHAIN-BOUND ABYSS
// Three colossal 4-Story Suspended Obsidian Prison Cell-Blocks linked across the wizard's abyss by chain-bridges!
// ────────────────────────────────────────────────────────────────────────────
function buildKhazStage6Abyss(): StageDef {
  const W = 5920;
  const F = 1480;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Breached Ancient Prison Threshold (x = 0..760)
    { id: 'kv6-entry', x: 0, y: 540, w: 680, h: 1180, style: 'stone' },
    { id: 'kv6-e-br1', x: 680, y: 540, w: 220, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv6-e-st1', x: 700, y: 840, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv6-e-st2', x: 700, y: 1160, w: 200, h: 18, oneWay: true, style: 'timber' },

    // CELL-BLOCK I (x = 920..2160 — 4 full vertical decks: y=520, y=820, y=1140, y=1480!)
    { id: 'kv6-b1-f4', x: 960, y: 520, w: 1140, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv6-b1-f3', x: 920, y: 820, w: 1220, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv6-b1-f2', x: 920, y: 1140, w: 1220, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv6-b1-f1', x: 680, y: F, w: 1520, h: 240, style: 'stone' },
    { id: 'kv6-b1-c1', x: 1420, y: 670, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv6-b1-c2', x: 1740, y: 980, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv6-b1-c3', x: 1220, y: 1310, w: 200, h: 18, oneWay: true, style: 'timber' },

    // Chain-Bridge Gap I -> II (x = 2160..2460)
    { id: 'kv6-ch1-hi', x: 2140, y: 540, w: 340, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'kv6-ch1-mid', x: 2160, y: 980, w: 320, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv6-ch1-lo', x: 2180, y: 1320, w: 280, h: 18, oneWay: true, style: 'timber' },

    // CELL-BLOCK II (x = 2480..3740 — Central Sealed Warden Block, 4 decks + inner pillars!)
    { id: 'kv6-b2-f4', x: 2520, y: 500, w: 1180, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv6-b2-f3', x: 2480, y: 820, w: 1260, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv6-b2-p1', x: 3060, y: 695, w: 96, h: 125, style: 'pillar' },
    { id: 'kv6-b2-f2', x: 2480, y: 1140, w: 1260, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv6-b2-f1', x: 2440, y: F, w: 1340, h: 240, style: 'stone' },
    { id: 'kv6-b2-c1', x: 2740, y: 660, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv6-b2-c2', x: 3320, y: 980, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv6-b2-c3', x: 2860, y: 1310, w: 200, h: 18, oneWay: true, style: 'timber' },

    // Chain-Bridge Gap II -> III (x = 3740..4040)
    { id: 'kv6-ch2-hi', x: 3720, y: 540, w: 340, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    { id: 'kv6-ch2-mid', x: 3740, y: 840, w: 320, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv6-ch2-lo', x: 3760, y: 1310, w: 280, h: 18, oneWay: true, style: 'timber' },

    // CELL-BLOCK III (x = 4060..5140 — Inner Prison Bastion)
    { id: 'kv6-b3-f4', x: 4080, y: 540, w: 1020, h: 20, oneWay: true, style: 'rafter' },
    { id: 'kv6-b3-f3', x: 4060, y: 840, w: 1080, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv6-b3-f2', x: 4060, y: 1160, w: 1080, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv6-b3-f1', x: 4020, y: F, w: 1160, h: 240, style: 'stone' },
    { id: 'kv6-b3-c1', x: 4460, y: 690, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv6-b3-c2', x: 4720, y: 1000, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv6-b3-c3', x: 4380, y: 1320, w: 200, h: 18, oneWay: true, style: 'timber' },

    // Unsealed Sanctum Causeway (x = 5140..5920)
    { id: 'kv6-exit-fl', x: 5180, y: F, w: 740, h: 240, style: 'stone' },
    { id: 'kv6-exit-hi', x: 5220, y: 1160, w: 280, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv6-exit-st', x: 5340, y: 1320, w: 200, h: 18, oneWay: true, style: 'timber' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'dwarf_miner', x: 480, y: 540, facing: -1, patrolRadius: 110, customName: 'Hollowed Blight-Husk', corruptionTier: 4 },
    { type: 'dwarf_sapper', x: 1360, y: 520, facing: -1, patrolRadius: 140, customName: 'Void-Keg Zealot', corruptionTier: 4 },
    { type: 'dwarf_miner', x: 1620, y: 820, facing: -1, patrolRadius: 150, customName: 'Chain-Bound Husk', corruptionTier: 4 },
    { type: 'runed_golem', x: 1520, y: F, facing: -1, patrolRadius: 150, customName: 'Obsidian Jailer-Golem', corruptionTier: 4 },
    { type: 'dwarf_miner', x: 2880, y: 500, facing: -1, patrolRadius: 140, customName: 'Possessed Iron-Guard', corruptionTier: 4 },
    { type: 'dwarf_sapper', x: 3420, y: 820, facing: -1, patrolRadius: 135, customName: 'Void-Keg Zealot', corruptionTier: 4 },
    { type: 'runed_golem', x: 2860, y: 1140, facing: -1, patrolRadius: 140, customName: 'Heartstone Monolith', corruptionTier: 4 },
    { type: 'dwarf_miner', x: 3240, y: F, facing: -1, patrolRadius: 160, customName: 'Hollowed Blight-Husk', corruptionTier: 4 },
    { type: 'dwarf_sapper', x: 4540, y: 540, facing: -1, patrolRadius: 140, customName: 'Void-Keg Zealot', corruptionTier: 4 },
    { type: 'dwarf_miner', x: 4620, y: 1160, facing: -1, patrolRadius: 150, customName: 'Possessed Iron-Guard', corruptionTier: 4 },
    { type: 'runed_golem', x: 4680, y: F, facing: -1, patrolRadius: 150, customName: 'Heartstone Monolith', corruptionTier: 4 },
    { type: 'dwarf_miner', x: 5480, y: F, facing: -1, patrolRadius: 130, customName: 'Sanctum Threshold Husk', corruptionTier: 4 },
  ];

  return {
    index: 5,
    roomNumber: 6,
    raidId: 'dwarven_mines',
    environment: 'dwarven_mines',
    corruptionStage: 4,
    isTraversalRoom: true,
    name: 'Stage 6/8 · Depth -1,200m · The Chain-Bound Abyss',
    bossName: '3 Suspended Prison Blocks · Breach the Wizard\'s Outer Seal',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 540,
    bossZoneStartX: W - 260,
    exitDoorX: 5780,
    theme: KHAZ_THEMES[4],
    platforms,
    torches: [
      { x: 220, y: 445, phase: 0.3 },
      { x: 1480, y: 725, phase: 1.5 },
      { x: 1520, y: F - 95, phase: 2.7 },
      { x: 3060, y: 405, phase: 0.9 },
      { x: 3120, y: 1045, phase: 2.1 },
      { x: 4560, y: 745, phase: 3.3 },
      { x: 4640, y: F - 95, phase: 1.2 },
      { x: 5580, y: F - 95, phase: 3.8 },
    ],
    interactables: [
      { id: 'kv6-brz', kind: 'brazier', x: 240, y: 540, label: 'Broken Prison-Seal Brazier (+2 MP)', used: false },
      { id: 'kv6-chest1', kind: 'chest', x: 1860, y: 520, label: 'Cell-Block I Reliquary (+Potion & Shards)', used: false },
      { id: 'kv6-chest2', kind: 'chest', x: 3560, y: F, label: 'Abyssal Seal-Vault Chest (+Potion & Shards)', used: false },
      { id: 'kv6-altar', kind: 'upgrade_altar', x: 3120, y: 820, label: 'Malgrim\'s Seal Altar (Choose 1 of 3)', used: false },
      { id: 'kv6-font', kind: 'fountain', x: 5320, y: F, label: 'Last Pure Wellspring (+2 HP / +2 MP)', used: false },
      { id: 'kv6-door', kind: 'exit_door', x: 5780, y: F, label: 'Enter Depth -1,500m · Sundered Seal-Chamber', used: false, locked: false },
    ],
    hidingSpots: [
      { id: 'kv6-h1', x: 1160, y: 1140, w: 66, h: 96, kind: 'alcove' },
      { id: 'kv6-h2', x: 2740, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'kv6-h3', x: 4320, y: 840, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 7 / 8 (BOSS 4 · DEPTH -1,500m)
// MALGRIM'S SUNDERED SEAL-CHAMBER
// Twin Descending Seal-Causeways -> Symmetrical 4-Layer Runic Rotunda -> Boss Pit!
// ────────────────────────────────────────────────────────────────────────────
function buildKhazStage7Sanctum(): StageDef {
  const W = 5480;
  const F = 1420;
  const H = F + 240;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'pillar' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'pillar' },

    // Zone A: Twin Descending Seal-Causeways (x = 0..1760)
    { id: 'kv7-entry', x: 0, y: 500, w: 620, h: 1160, style: 'stone' },
    // Upper arcane gantry branch
    { id: 'kv7-up1', x: 640, y: 500, w: 420, h: 18, oneWay: true, style: 'rafter' },
    { id: 'kv7-up2', x: 1180, y: 560, w: 480, h: 18, oneWay: true, crumbling: true, style: 'rafter' },
    // Lower obsidian stair branch
    { id: 'kv7-lo1', x: 620, y: 780, w: 480, h: 880, style: 'stone' },
    { id: 'kv7-lo-st1', x: 680, y: 640, w: 190, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv7-lo2', x: 1100, y: 1080, w: 580, h: 580, style: 'stone' },
    { id: 'kv7-lo-st2', x: 1160, y: 930, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv7-lo-st3', x: 1580, y: 1250, w: 200, h: 18, oneWay: true, style: 'timber' },

    // Zone B: THE SYMMETRICAL 4-LAYER RUNIC ROTUNDA (x = 1760..4120)
    // Floor 1 (Obsidian Rotunda Base, y = 1420)
    { id: 'kv7-rot-fl', x: 1680, y: F, w: 2440, h: 240, style: 'stone' },
    { id: 'kv7-rot-p1', x: 2260, y: 1280, w: 100, h: 140, style: 'pillar' },
    { id: 'kv7-rot-p2', x: 3520, y: 1280, w: 100, h: 140, style: 'pillar' },
    // Floor 2 (Lower Concentric Ring, y = 1100)
    { id: 'kv7-rot-2l', x: 1820, y: 1100, w: 720, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv7-rot-2m', x: 2680, y: 1060, w: 520, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv7-rot-2r', x: 3340, y: 1100, w: 720, h: 22, oneWay: true, style: 'bridge' },
    { id: 'kv7-rot-c1', x: 2020, y: 1260, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv7-rot-c2', x: 3680, y: 1260, w: 200, h: 18, oneWay: true, style: 'timber' },
    // Floor 3 (Upper Arcane Gallery, y = 780)
    { id: 'kv7-rot-3l', x: 2040, y: 780, w: 620, h: 22, oneWay: true, style: 'rafter' },
    { id: 'kv7-rot-3r', x: 3220, y: 780, w: 620, h: 22, oneWay: true, style: 'rafter' },
    { id: 'kv7-rot-c3', x: 2820, y: 920, w: 240, h: 18, oneWay: true, style: 'timber' },
    // Floor 4 (Floating Seal-Apex Altar Deck, y = 490!)
    { id: 'kv7-rot-4', x: 2560, y: 490, w: 760, h: 22, oneWay: true, style: 'rafter' },
    { id: 'kv7-rot-c4', x: 2340, y: 635, w: 200, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv7-rot-c5', x: 3340, y: 635, w: 200, h: 18, oneWay: true, style: 'timber' },

    // Zone C: ARCH-RUNESMITH KORIN'S SUNDERED SEAL-PIT (x = 4120..5480)
    { id: 'kv7-boss', x: 4120, y: F, w: 1360, h: 240, style: 'boss_floor' },
    { id: 'kv7-bp1', x: 4300, y: F - 155, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv7-bp2', x: 4980, y: F - 155, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'kv7-br', x: 4620, y: F - 305, w: 300, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'dwarf_miner', x: 440, y: 500, facing: -1, patrolRadius: 110, customName: 'Blight-Sworn Guard', corruptionTier: 4 },
    { type: 'dwarf_sapper', x: 1380, y: 560, facing: -1, patrolRadius: 130, customName: 'Void-Keg Zealot', corruptionTier: 4 },
    { type: 'dwarf_miner', x: 1380, y: 1080, facing: -1, patrolRadius: 140, customName: 'Hollowed Blight-Husk', corruptionTier: 4 },
    { type: 'runed_golem', x: 2020, y: F, facing: -1, patrolRadius: 140, customName: 'Rotunda Monolith', corruptionTier: 4 },
    { type: 'dwarf_miner', x: 2180, y: 1100, facing: -1, patrolRadius: 150, customName: 'Possessed Iron-Guard', corruptionTier: 4 },
    { type: 'dwarf_sapper', x: 2320, y: 780, facing: -1, patrolRadius: 130, customName: 'Seal-Gallery Zealot', corruptionTier: 4 },
    { type: 'runed_golem', x: 2940, y: 490, facing: -1, patrolRadius: 150, customName: 'Apex Seal-Warden', corruptionTier: 4 },
    { type: 'dwarf_miner', x: 2940, y: F, facing: -1, patrolRadius: 180, customName: 'Hollowed Blight-Husk', corruptionTier: 4 },
    { type: 'dwarf_sapper', x: 3520, y: 780, facing: -1, patrolRadius: 130, customName: 'Seal-Gallery Zealot', corruptionTier: 4 },
    { type: 'runed_golem', x: 3760, y: F, facing: -1, patrolRadius: 130, customName: 'Heartstone Monolith', corruptionTier: 4 },
    {
      type: 'boss_executioner',
      x: 4980,
      y: F,
      facing: -1,
      patrolRadius: 280,
      customName: 'Arch-Runesmith Korin · Blight-Sworn',
      customHp: 26,
      isBigBoss: false,
      corruptionTier: 4,
      dwarfBossForm: 4,
    },
  ];

  return {
    index: 6,
    roomNumber: 7,
    raidId: 'dwarven_mines',
    environment: 'dwarven_mines',
    corruptionStage: 4,
    name: 'Stage 7/8 · Depth -1,500m · Malgrim\'s Sundered Seal-Chamber',
    bossName: 'Arch-Runesmith Korin · Blight-Sworn',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 130,
    spawnY: 500,
    bossZoneStartX: 4100,
    exitDoorX: 5360,
    theme: KHAZ_THEMES[4],
    platforms,
    torches: [
      { x: 200, y: 405, phase: 0.4 },
      { x: 1340, y: 985, phase: 1.6 },
      { x: 2280, y: 685, phase: 2.5 },
      { x: 2940, y: 395, phase: 0.9 },
      { x: 2940, y: F - 95, phase: 2.1 },
      { x: 3620, y: 685, phase: 3.3 },
      { x: 4460, y: F - 105, phase: 1.2 },
      { x: 5120, y: F - 105, phase: 3.7 },
    ],
    interactables: [
      { id: 'kv7-brz', kind: 'brazier', x: 240, y: 500, label: 'Warden-Ring Brazier (+2 MP)', used: false },
      { id: 'kv7-chest-apex', kind: 'chest', x: 3180, y: 490, label: 'Malgrim\'s Apex Reliquary (+Potion & Shards)', used: false },
      { id: 'kv7-chest-low', kind: 'chest', x: 2940, y: F, label: 'Rotunda Floor Vault (+Potion & Shards)', used: false },
      { id: 'kv7-altar', kind: 'upgrade_altar', x: 2940, y: 1060, label: 'Sundered Sealing Altar (Choose 1 of 3)', used: false },
      { id: 'kv7-font', kind: 'fountain', x: 3940, y: F, label: 'Last Pure Wellspring (+2 HP / +2 MP)', used: false },
      { id: 'kv7-door', kind: 'exit_door', x: 5360, y: F, label: 'Descend to Depth -1,800m · The Heartstone Vault', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'kv7-h1', x: 840, y: 780, w: 66, h: 96, kind: 'alcove' },
      { id: 'kv7-h2', x: 2560, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'kv7-h3', x: 3480, y: 1100, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };
}

// ────────────────────────────────────────────────────────────────────────────
// STAGE 8 / 8 (FINAL BOSS · DEPTH -1,800m)
// THE HEARTSTONE VAULT — GRAND 4-TIER OBSIDIAN AMPHITHEATER
// ────────────────────────────────────────────────────────────────────────────
const DM5_W = 2480;
const DM5_FLOOR = 1180;
const DM5_H = DM5_FLOOR + 240;
const DM5_STAGE: StageDef = {
  index: 7,
  roomNumber: 8,
  raidId: 'dwarven_mines',
  environment: 'dwarven_mines',
  corruptionStage: 5,
  isBigBossRoom: true,
  name: 'Final Boss · Depth -1,800m · The Heartstone Vault',
  bossName: 'Thane Borin · Heartstone Vessel',
  worldWidth: DM5_W,
  worldHeight: DM5_H,
  floorY: DM5_FLOOR,
  spawnX: 140,
  spawnY: 540,
  bossZoneStartX: 280,
  exitDoorX: 2360,
  theme: KHAZ_THEMES[5],
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: DM5_H, style: 'pillar' },
    { id: 'wall-right', x: DM5_W, y: 0, w: 40, h: DM5_H, style: 'pillar' },
    // Grand 3-Step Royal Vault Descent into the Amphitheater
    { id: 'dm5-entry', x: 0, y: 540, w: 300, h: 20, oneWay: true, style: 'rafter' },
    { id: 'dm5-st1', x: 200, y: 740, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'dm5-st2', x: 340, y: 950, w: 260, h: 18, oneWay: true, style: 'timber' },
    // Sweeping Obsidian Vault Floor
    { id: 'dm5-floor', x: 0, y: DM5_FLOOR, w: DM5_W, h: 240, style: 'boss_floor' },
    // Tier 1: Elevated Royal Flanking Balconies (y = 995)
    { id: 'dm5-bal-l', x: 560, y: 995, w: 320, h: 20, oneWay: true, style: 'bridge' },
    { id: 'dm5-bal-r', x: 1620, y: 995, w: 320, h: 20, oneWay: true, style: 'bridge' },
    // Tier 2: Mid Suspended Chain-Bridges (y = 805)
    { id: 'dm5-ch-l', x: 760, y: 805, w: 280, h: 18, oneWay: true, style: 'rafter' },
    { id: 'dm5-ch-r', x: 1460, y: 805, w: 280, h: 18, oneWay: true, style: 'rafter' },
    // Tier 3: Soaring Central Heartstone Crown Gantry (y = 615)
    { id: 'dm5-crown', x: 1040, y: 615, w: 420, h: 22, oneWay: true, style: 'rafter' },
  ],
  torches: [
    { x: 280, y: DM5_FLOOR - 105, phase: 0.3 },
    { x: 820, y: DM5_FLOOR - 105, phase: 1.4 },
    { x: 1240, y: DM5_FLOOR - 105, phase: 2.2 },
    { x: 1680, y: DM5_FLOOR - 105, phase: 3.1 },
    { x: 2220, y: DM5_FLOOR - 105, phase: 4.0 },
  ],
  interactables: [
    {
      id: 'dm5-door',
      kind: 'exit_door',
      x: 2360,
      y: DM5_FLOOR,
      label: 'Seal the Heartstone of Khaz-Vaelor & Return to Camp',
      used: false,
      locked: true,
    },
  ],
  hidingSpots: [],
  createEnemies: (m = 1, f = 0) =>
    buildEnemies(
      [
        {
          type: 'boss_dwarf_king',
          x: 1820,
          y: DM5_FLOOR,
          facing: -1,
          patrolRadius: 560,
          customName: 'Thane Borin · Heartstone Vessel',
          customHp: 30,
          isBigBoss: true,
          corruptionTier: 5,
          dwarfBossForm: 5,
        },
      ],
      0,
      m,
      f
    ),
};

export const DWARVEN_MINES_RAID_ROOMS: StageDef[] = [
  buildKhazStage1Exterior(),
  buildKhazStage2Smeltery(),
  buildKhazStage3Aqueducts(),
  buildKhazStage4Quarry(),
  buildKhazStage5Cathedral(),
  buildKhazStage6Abyss(),
  buildKhazStage7Sanctum(),
  DM5_STAGE,
];



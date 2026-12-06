import { Interactable, Platform, StageDef } from '../types';

/**
 * Secret Goblin Fortress rooms converted from the Blob v7-test3 bundle.
 * Shell solids and decks are platforms. Stairs are stepped one-way platforms.
 * Ladders are climb volumes, never platforms. No enemies.
 * Exits are unlocked and target the world-map room plus an arrival point.
 * Blob loot indexes (0, 1, STONE_I, …) are not GoA item ids, so chests and
 * secret caches are inert placeholders. See SECRET_GOBLIN_LOOT_PLACEHOLDERS.
 */
const THEME: StageDef['theme'] = {
    skyTop: '#1c140e',
    skyBottom: '#2a1b12',
    moonColor: '#fde68a',
    parallaxColor: '#140e0a',
    archColor: '#4a3424',
    windowColor: '#fbbf24',
    stoneFill: '#3a2a22',
    stoneTop: '#6b5344',
    bossFloorTop: '#166534',
  };

const noEnemies: StageDef['createEnemies'] = () => [];

export const SECRET_GOBLIN_FORTRESS_ROOMS: StageDef[] = [
  {
    index: 0,
    roomNumber: 1,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Forest Cabin",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 420,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-S-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-S-wall-1",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-S-wall-2",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-S-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-S-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-S-deck-0",
        "x": 372.0,
        "y": 1285.0,
        "w": 780.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-deck-1",
        "x": 130.0,
        "y": 945.0,
        "w": 870.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-deck-2",
        "x": 1860.0,
        "y": 1300.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-deck-3",
        "x": 1980.0,
        "y": 1210.0,
        "w": 230.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-deck-4",
        "x": 2240.0,
        "y": 1060.0,
        "w": 210.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-stair-0-0",
        "x": 1265.0,
        "y": 1377.2,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-stair-0-1",
        "x": 1230.0,
        "y": 1346.5,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-stair-0-2",
        "x": 1195.0,
        "y": 1315.8,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-stair-0-3",
        "x": 1160.0,
        "y": 1285.0,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-S-chest-0",
        "kind": "chest",
        "x": 2350,
        "y": 1060,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-S-door-0",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Forest Approach",
        "used": false,
        "locked": false,
        "targetStageIndex": 1,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-S-grass-0", "x": 1450, "y": 1408, "w": 180, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-S-climb-0", "x": 1020.0, "y": 945, "w": 160, "h": 340}],
    sceneMarkers: [{"kind": "father", "x": 980, "y": 1408, "w": 36, "h": 78}, {"kind": "lock", "x": 2424, "y": 1408, "w": 54, "h": 120}],
    createEnemies: noEnemies,
  },
  {
    index: 1,
    roomNumber: 2,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Forest Approach",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-D-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-D-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-D-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-D-wall-3",
        "x": 2496.0,
        "y": 704.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-D-wall-4",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-D-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-D-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-D-deck-0",
        "x": 150.0,
        "y": 1248.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-1",
        "x": 330.0,
        "y": 1088.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-2",
        "x": 150.0,
        "y": 928.0,
        "w": 220.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-3",
        "x": 380.0,
        "y": 800.0,
        "w": 220.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-4",
        "x": 625.0,
        "y": 704.0,
        "w": 1025.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-5",
        "x": 1650.0,
        "y": 704.0,
        "w": 910.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-6",
        "x": 1550.0,
        "y": 1012.0,
        "w": 490.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-0",
        "x": 2403.6,
        "y": 1372.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-1",
        "x": 2367.3,
        "y": 1336.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-2",
        "x": 2330.9,
        "y": 1300.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-3",
        "x": 2294.5,
        "y": 1264.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-4",
        "x": 2258.2,
        "y": 1228.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-5",
        "x": 2221.8,
        "y": 1192.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-6",
        "x": 2185.5,
        "y": 1156.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-7",
        "x": 2149.1,
        "y": 1120.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-8",
        "x": 2112.7,
        "y": 1084.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-9",
        "x": 2076.4,
        "y": 1048.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-10",
        "x": 2040.0,
        "y": 1012.0,
        "w": 48.4,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-D-chest-0",
        "kind": "chest",
        "x": 1180,
        "y": 704,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-D-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Forest Cabin",
        "used": false,
        "locked": false,
        "targetStageIndex": 0,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-D-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Outer Camp",
        "used": false,
        "locked": false,
        "targetStageIndex": 2,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-D-door-2",
        "kind": "exit_door",
        "x": 2424,
        "y": 704,
        "label": "Outer Camp",
        "used": false,
        "locked": false,
        "targetStageIndex": 2,
        "arriveX": 264,
        "arriveY": 704,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-D-shadow-0", "x": 64, "y": 1408, "w": 420, "h": 308, "kind": "alcove"}, {"id": "sgf-D-shadow-1", "x": 1550, "y": 1408, "w": 490, "h": 378, "kind": "alcove"}, {"id": "sgf-D-alcove-0", "x": 2380, "y": 1408, "w": 170, "h": 230, "kind": "alcove"}, {"id": "sgf-D-grass-0", "x": 560, "y": 1408, "w": 170, "h": 86, "kind": "curtain"}, {"id": "sgf-D-grass-1", "x": 1520, "y": 1408, "w": 170, "h": 86, "kind": "curtain"}, {"id": "sgf-D-grass-2", "x": 2150, "y": 1408, "w": 160, "h": 86, "kind": "curtain"}, {"id": "sgf-D-grass-3", "x": 1000, "y": 704, "w": 150, "h": 86, "kind": "curtain"}],
    climbVolumes: [],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 2,
    roomNumber: 3,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Outer Camp",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-A-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-1",
        "x": 0.0,
        "y": 704.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-2",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-3",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-4",
        "x": 2496.0,
        "y": 704.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-5",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-A-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-A-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-A-deck-0",
        "x": 0.0,
        "y": 704.0,
        "w": 330.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-1",
        "x": 330.0,
        "y": 1010.0,
        "w": 650.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-2",
        "x": 980.0,
        "y": 920.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-3",
        "x": 1040.0,
        "y": 830.0,
        "w": 480.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-4",
        "x": 1520.0,
        "y": 920.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-5",
        "x": 1580.0,
        "y": 1010.0,
        "w": 650.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-6",
        "x": 2230.0,
        "y": 704.0,
        "w": 330.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-0",
        "x": 2205.0,
        "y": 1374.8,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-1",
        "x": 2170.0,
        "y": 1341.7,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-2",
        "x": 2135.0,
        "y": 1308.5,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-3",
        "x": 2100.0,
        "y": 1275.3,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-4",
        "x": 2065.0,
        "y": 1242.2,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-5",
        "x": 2030.0,
        "y": 1209.0,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-6",
        "x": 1995.0,
        "y": 1175.8,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-7",
        "x": 1960.0,
        "y": 1142.7,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-8",
        "x": 1925.0,
        "y": 1109.5,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-9",
        "x": 1890.0,
        "y": 1076.3,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-10",
        "x": 1855.0,
        "y": 1043.2,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-11",
        "x": 1820.0,
        "y": 1010.0,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-A-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Forest Approach",
        "used": false,
        "locked": false,
        "targetStageIndex": 1,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-A-door-1",
        "kind": "exit_door",
        "x": 136,
        "y": 704,
        "label": "Forest Approach",
        "used": false,
        "locked": false,
        "targetStageIndex": 1,
        "arriveX": 2296,
        "arriveY": 704,
        "arriveFacing": -1
      },
      {
        "id": "sgf-A-door-2",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-A-door-3",
        "kind": "exit_door",
        "x": 2424,
        "y": 704,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 264,
        "arriveY": 704,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-A-shadow-0", "x": 380, "y": 1408, "w": 320, "h": 228, "kind": "alcove"}, {"id": "sgf-A-shadow-1", "x": 1700, "y": 1408, "w": 320, "h": 228, "kind": "alcove"}, {"id": "sgf-A-shadow-2", "x": 1040, "y": 920, "w": 480, "h": 70, "kind": "alcove"}, {"id": "sgf-A-alcove-0", "x": 1280, "y": 1408, "w": 180, "h": 230, "kind": "alcove"}, {"id": "sgf-A-alcove-1", "x": 2050, "y": 1408, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-A-grass-0", "x": 820, "y": 1408, "w": 150, "h": 86, "kind": "curtain"}, {"id": "sgf-A-grass-1", "x": 480, "y": 1010, "w": 140, "h": 86, "kind": "curtain"}, {"id": "sgf-A-grass-2", "x": 1900, "y": 1010, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-A-climb-0", "x": 170.0, "y": 704, "w": 160, "h": 704}, {"id": "sgf-A-climb-1", "x": 2210.0, "y": 704, "w": 160, "h": 704}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 3,
    roomNumber: 4,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Inner Yard",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-B-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-1",
        "x": 0.0,
        "y": 704.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-2",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-3",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-4",
        "x": 2496.0,
        "y": 704.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-5",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 172.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-ceil-1",
        "x": 428.0,
        "y": 0.0,
        "w": 2132.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-B-deck-0",
        "x": 0.0,
        "y": 704.0,
        "w": 620.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-1",
        "x": 700.0,
        "y": 600.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-2",
        "x": 870.0,
        "y": 500.0,
        "w": 110.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-3",
        "x": 975.0,
        "y": 440.0,
        "w": 530.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-4",
        "x": 1505.0,
        "y": 520.0,
        "w": 250.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-5",
        "x": 1760.0,
        "y": 620.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-6",
        "x": 1900.0,
        "y": 704.0,
        "w": 660.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-7",
        "x": 1040.0,
        "y": 780.0,
        "w": 400.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-8",
        "x": 1040.0,
        "y": 1080.0,
        "w": 400.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-9",
        "x": 130.0,
        "y": 1150.0,
        "w": 700.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-10",
        "x": 300.0,
        "y": 960.0,
        "w": 380.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-11",
        "x": 1460.0,
        "y": 1010.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-12",
        "x": 1920.0,
        "y": 1010.0,
        "w": 190.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-13",
        "x": 2250.0,
        "y": 1010.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-0",
        "x": 1062.9,
        "y": 1371.1,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-1",
        "x": 1025.7,
        "y": 1334.3,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-2",
        "x": 988.6,
        "y": 1297.4,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-3",
        "x": 951.4,
        "y": 1260.6,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-4",
        "x": 914.3,
        "y": 1223.7,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-5",
        "x": 877.1,
        "y": 1186.9,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-6",
        "x": 840.0,
        "y": 1150.0,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-B-chest-0",
        "kind": "chest",
        "x": 1100,
        "y": 440,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-B-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Outer Camp",
        "used": false,
        "locked": false,
        "targetStageIndex": 2,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-B-door-1",
        "kind": "exit_door",
        "x": 136,
        "y": 704,
        "label": "Outer Camp",
        "used": false,
        "locked": false,
        "targetStageIndex": 2,
        "arriveX": 2296,
        "arriveY": 704,
        "arriveFacing": -1
      },
      {
        "id": "sgf-B-door-2",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Market",
        "used": false,
        "locked": false,
        "targetStageIndex": 4,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-B-door-3",
        "kind": "exit_door",
        "x": 2424,
        "y": 704,
        "label": "Market",
        "used": false,
        "locked": false,
        "targetStageIndex": 4,
        "arriveX": 264,
        "arriveY": 704,
        "arriveFacing": 1
      },
      {
        "id": "sgf-B-door-4",
        "kind": "exit_door",
        "x": 300,
        "y": 88,
        "label": "Gate Tower",
        "used": false,
        "locked": false,
        "targetStageIndex": 11,
        "arriveX": 160,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-B-shadow-0", "x": 1440, "y": 1408, "w": 1060, "h": 388, "kind": "alcove"}, {"id": "sgf-B-shadow-1", "x": 1900, "y": 704, "w": 660, "h": 84, "kind": "alcove"}, {"id": "sgf-B-shadow-2", "x": 1040, "y": 1080, "w": 400, "h": 290, "kind": "alcove"}, {"id": "sgf-B-alcove-0", "x": 480, "y": 1408, "w": 170, "h": 230, "kind": "alcove"}, {"id": "sgf-B-grass-0", "x": 1560, "y": 1408, "w": 150, "h": 86, "kind": "curtain"}, {"id": "sgf-B-grass-1", "x": 380, "y": 1150, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-B-climb-0", "x": 1160.0, "y": 440, "w": 160, "h": 968}, {"id": "sgf-B-climb-1", "x": 220.0, "y": 0, "w": 160, "h": 704}],
    sceneMarkers: [{"kind": "lock", "x": 300, "y": 88, "w": 54, "h": 120}],
    createEnemies: noEnemies,
  },
  {
    index: 4,
    roomNumber: 5,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Market",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-F-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-F-wall-1",
        "x": 0.0,
        "y": 704.0,
        "w": 64.0,
        "h": 448.0,
        "style": "stone"
      },
      {
        "id": "sgf-F-wall-2",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-F-wall-3",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-F-wall-4",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-F-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-F-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2072.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-F-ceil-1",
        "x": 2328.0,
        "y": 0.0,
        "w": 232.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-F-deck-0",
        "x": 0.0,
        "y": 704.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-1",
        "x": 230.0,
        "y": 740.0,
        "w": 720.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-2",
        "x": 900.0,
        "y": 620.0,
        "w": 260.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-3",
        "x": 1180.0,
        "y": 560.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-4",
        "x": 1490.0,
        "y": 620.0,
        "w": 180.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-5",
        "x": 1640.0,
        "y": 740.0,
        "w": 800.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-solid-1",
        "x": 1450.0,
        "y": 1312.0,
        "w": 96.0,
        "h": 96.0,
        "style": "timber"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-F-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-F-door-1",
        "kind": "exit_door",
        "x": 136,
        "y": 704,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 2296,
        "arriveY": 704,
        "arriveFacing": -1
      },
      {
        "id": "sgf-F-door-2",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Slave Pens",
        "used": false,
        "locked": false,
        "targetStageIndex": 5,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-F-door-3",
        "kind": "exit_door",
        "x": 2200,
        "y": 88,
        "label": "Wall Walk",
        "used": false,
        "locked": false,
        "targetStageIndex": 12,
        "arriveX": 2050,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-F-shadow-1", "x": 1000, "y": 1408, "w": 400, "h": 158, "kind": "alcove"}, {"id": "sgf-F-shadow-2", "x": 900, "y": 620, "w": 770, "h": 150, "kind": "alcove"}, {"id": "sgf-F-alcove-0", "x": 150, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}, {"id": "sgf-F-grass-0", "x": 1700, "y": 740, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-F-climb-0", "x": 2120.0, "y": 0, "w": 160, "h": 1408}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 5,
    roomNumber: 6,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Slave Pens",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-G-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-G-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-G-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-G-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-G-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 1872.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-G-floor-1",
        "x": 2128.0,
        "y": 1408.0,
        "w": 432.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-G-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2172.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-G-ceil-1",
        "x": 2428.0,
        "y": 0.0,
        "w": 132.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-G-hatch-0",
        "x": 1872.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-0",
        "x": 330.0,
        "y": 840.0,
        "w": 420.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-1",
        "x": 440.0,
        "y": 640.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-2",
        "x": 64.0,
        "y": 700.0,
        "w": 280.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-3",
        "x": 760.0,
        "y": 700.0,
        "w": 280.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-4",
        "x": 1060.0,
        "y": 490.0,
        "w": 400.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-5",
        "x": 1060.0,
        "y": 1050.0,
        "w": 400.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-6",
        "x": 1600.0,
        "y": 490.0,
        "w": 560.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-7",
        "x": 1872.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-0",
        "x": 1293.8,
        "y": 1372.5,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-1",
        "x": 1257.5,
        "y": 1337.0,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-2",
        "x": 1221.2,
        "y": 1301.5,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-3",
        "x": 1185.0,
        "y": 1266.0,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-4",
        "x": 1148.8,
        "y": 1230.5,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-5",
        "x": 1112.5,
        "y": 1195.0,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-6",
        "x": 1076.2,
        "y": 1159.5,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-7",
        "x": 1040.0,
        "y": 1124.0,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-8",
        "x": 1003.8,
        "y": 1088.5,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-9",
        "x": 967.5,
        "y": 1053.0,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-10",
        "x": 931.2,
        "y": 1017.5,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-11",
        "x": 895.0,
        "y": 982.0,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-12",
        "x": 858.8,
        "y": 946.5,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-13",
        "x": 822.5,
        "y": 911.0,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-14",
        "x": 786.2,
        "y": 875.5,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-15",
        "x": 750.0,
        "y": 840.0,
        "w": 48.2,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-G-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Market",
        "used": false,
        "locked": false,
        "targetStageIndex": 4,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-G-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Forge",
        "used": false,
        "locked": false,
        "targetStageIndex": 6,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-G-door-2",
        "kind": "exit_door",
        "x": 2300,
        "y": 88,
        "label": "Mess Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 13,
        "arriveX": 2150,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-G-door-3",
        "kind": "exit_door",
        "x": 2000,
        "y": 1408,
        "label": "Mine Tunnels",
        "used": false,
        "locked": false,
        "targetStageIndex": 19,
        "arriveX": 2150,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-G-shadow-0", "x": 350, "y": 1408, "w": 390, "h": 548, "kind": "alcove"}, {"id": "sgf-G-shadow-1", "x": 1060, "y": 490, "w": 400, "h": 90, "kind": "alcove"}, {"id": "sgf-G-shadow-2", "x": 1600, "y": 490, "w": 560, "h": 90, "kind": "alcove"}, {"id": "sgf-G-alcove-0", "x": 1720, "y": 1408, "w": 170, "h": 230, "kind": "alcove"}, {"id": "sgf-G-alcove-1", "x": 560, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}, {"id": "sgf-G-grass-0", "x": 180, "y": 1408, "w": 150, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-G-climb-0", "x": 1180.0, "y": 490, "w": 160, "h": 918}, {"id": "sgf-G-climb-1", "x": 2220.0, "y": 0, "w": 160, "h": 1408}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 6,
    roomNumber: 7,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Forge",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-H-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-H-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-H-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-H-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-H-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-H-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-H-deck-0",
        "x": 300.0,
        "y": 1290.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-1",
        "x": 2330.0,
        "y": 1290.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-2",
        "x": 430.0,
        "y": 1150.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-3",
        "x": 700.0,
        "y": 990.0,
        "w": 260.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-4",
        "x": 930.0,
        "y": 890.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-5",
        "x": 1035.0,
        "y": 790.0,
        "w": 530.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-6",
        "x": 1600.0,
        "y": 690.0,
        "w": 400.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-7",
        "x": 1860.0,
        "y": 980.0,
        "w": 330.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-8",
        "x": 2240.0,
        "y": 1150.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-9",
        "x": 1990.0,
        "y": 1200.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-0",
        "x": 882.9,
        "y": 1371.1,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-1",
        "x": 845.7,
        "y": 1334.3,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-2",
        "x": 808.6,
        "y": 1297.4,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-3",
        "x": 771.4,
        "y": 1260.6,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-4",
        "x": 734.3,
        "y": 1223.7,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-5",
        "x": 697.1,
        "y": 1186.9,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-6",
        "x": 660.0,
        "y": 1150.0,
        "w": 49.1,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-solid-0",
        "x": 1250.0,
        "y": 1312.0,
        "w": 128.0,
        "h": 96.0,
        "style": "timber"
      },
      {
        "id": "sgf-H-solid-1",
        "x": 1600.0,
        "y": 1312.0,
        "w": 96.0,
        "h": 96.0,
        "style": "timber"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-H-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Slave Pens",
        "used": false,
        "locked": false,
        "targetStageIndex": 5,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-H-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Kennels",
        "used": false,
        "locked": false,
        "targetStageIndex": 7,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-H-shadow-0", "x": 1035, "y": 960, "w": 530, "h": 170, "kind": "alcove"}, {"id": "sgf-H-shadow-1", "x": 1600, "y": 690, "w": 400, "h": 90, "kind": "alcove"}, {"id": "sgf-H-alcove-0", "x": 2350, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}, {"id": "sgf-H-grass-0", "x": 720, "y": 990, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 7,
    roomNumber: 8,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Kennels",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-I-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-I-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-I-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-I-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-I-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 1772.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-I-floor-1",
        "x": 2028.0,
        "y": 1408.0,
        "w": 532.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-I-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2172.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-I-ceil-1",
        "x": 2428.0,
        "y": 0.0,
        "w": 132.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-I-hatch-0",
        "x": 1772.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-0",
        "x": 1772.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-1",
        "x": 150.0,
        "y": 1290.0,
        "w": 150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-2",
        "x": 2370.0,
        "y": 1290.0,
        "w": 126.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-3",
        "x": 300.0,
        "y": 1150.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-4",
        "x": 560.0,
        "y": 990.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-5",
        "x": 440.0,
        "y": 900.0,
        "w": 130.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-6",
        "x": 1900.0,
        "y": 900.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-7",
        "x": 100.0,
        "y": 800.0,
        "w": 780.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-8",
        "x": 880.0,
        "y": 560.0,
        "w": 760.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-9",
        "x": 780.0,
        "y": 680.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-10",
        "x": 1640.0,
        "y": 680.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-11",
        "x": 1640.0,
        "y": 800.0,
        "w": 860.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-12",
        "x": 2050.0,
        "y": 990.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-13",
        "x": 2240.0,
        "y": 1150.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-0",
        "x": 985.0,
        "y": 1373.2,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-1",
        "x": 950.0,
        "y": 1338.3,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-2",
        "x": 915.0,
        "y": 1303.5,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-3",
        "x": 880.0,
        "y": 1268.7,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-4",
        "x": 845.0,
        "y": 1233.8,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-5",
        "x": 810.0,
        "y": 1199.0,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-6",
        "x": 775.0,
        "y": 1164.2,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-7",
        "x": 740.0,
        "y": 1129.3,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-8",
        "x": 705.0,
        "y": 1094.5,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-9",
        "x": 670.0,
        "y": 1059.7,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-10",
        "x": 635.0,
        "y": 1024.8,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-11",
        "x": 600.0,
        "y": 990.0,
        "w": 47.0,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-I-chest-0",
        "kind": "chest",
        "x": 1260,
        "y": 560,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-I-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Forge",
        "used": false,
        "locked": false,
        "targetStageIndex": 6,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-I-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Barracks",
        "used": false,
        "locked": false,
        "targetStageIndex": 8,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-I-door-2",
        "kind": "exit_door",
        "x": 1900,
        "y": 1408,
        "label": "Warrens",
        "used": false,
        "locked": false,
        "targetStageIndex": 21,
        "arriveX": 2050,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-I-door-3",
        "kind": "exit_door",
        "x": 2300,
        "y": 88,
        "label": "Watchtower",
        "used": false,
        "locked": false,
        "targetStageIndex": 14,
        "arriveX": 2150,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-I-shadow-0", "x": 100, "y": 1408, "w": 780, "h": 588, "kind": "alcove"}, {"id": "sgf-I-shadow-1", "x": 880, "y": 560, "w": 760, "h": 90, "kind": "alcove"}, {"id": "sgf-I-alcove-0", "x": 2380, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}, {"id": "sgf-I-alcove-1", "x": 1300, "y": 1408, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-I-grass-0", "x": 480, "y": 1408, "w": 150, "h": 86, "kind": "curtain"}, {"id": "sgf-I-grass-1", "x": 1880, "y": 800, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-I-climb-0", "x": 2220.0, "y": 0, "w": 160, "h": 800}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 8,
    roomNumber: 9,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Barracks",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-K-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-K-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-K-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-K-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-K-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-K-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-K-deck-0",
        "x": 64.0,
        "y": 554.0,
        "w": 916.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-K-deck-1",
        "x": 1563.0,
        "y": 661.0,
        "w": 933.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-K-deck-2",
        "x": 150.0,
        "y": 1150.0,
        "w": 600.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-K-deck-3",
        "x": 850.0,
        "y": 1150.0,
        "w": 500.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-K-solid-0",
        "x": 64.0,
        "y": 250.0,
        "w": 262.0,
        "h": 50.0,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-K-chest-0",
        "kind": "chest",
        "x": 160,
        "y": 554,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-K-chest-1",
        "kind": "chest",
        "x": 2114,
        "y": 661,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-K-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Kennels",
        "used": false,
        "locked": false,
        "targetStageIndex": 7,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-K-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Armory",
        "used": false,
        "locked": false,
        "targetStageIndex": 9,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-K-shadow-0", "x": 100, "y": 1408, "w": 1300, "h": 248, "kind": "alcove"}, {"id": "sgf-K-shadow-1", "x": 64, "y": 650, "w": 900, "h": 90, "kind": "alcove"}, {"id": "sgf-K-alcove-0", "x": 1450, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-K-climb-0", "x": 820.0, "y": 554, "w": 160, "h": 854}, {"id": "sgf-K-climb-1", "x": 1570.0, "y": 661, "w": 160, "h": 747}],
    sceneMarkers: [{"kind": "panel", "x": 262, "y": 300, "w": 64, "h": 254}],
    createEnemies: noEnemies,
  },
  {
    index: 9,
    roomNumber: 10,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Armory",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-U-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-U-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-U-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-U-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-U-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-U-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-U-deck-0",
        "x": 64.0,
        "y": 554.0,
        "w": 215.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-1",
        "x": 64.0,
        "y": 661.0,
        "w": 916.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-2",
        "x": 1480.0,
        "y": 661.0,
        "w": 851.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-3",
        "x": 2347.0,
        "y": 554.0,
        "w": 149.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-4",
        "x": 300.0,
        "y": 1150.0,
        "w": 400.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-5",
        "x": 1350.0,
        "y": 1150.0,
        "w": 260.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-solid-0",
        "x": 2150.0,
        "y": 1312.0,
        "w": 96.0,
        "h": 96.0,
        "style": "timber"
      },
      {
        "id": "sgf-U-solid-1",
        "x": 2246.0,
        "y": 1216.0,
        "w": 96.0,
        "h": 192.0,
        "style": "timber"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-U-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Barracks",
        "used": false,
        "locked": false,
        "targetStageIndex": 8,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-U-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Ritual Grove",
        "used": false,
        "locked": false,
        "targetStageIndex": 10,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-U-shadow-0", "x": 300, "y": 1408, "w": 400, "h": 248, "kind": "alcove"}, {"id": "sgf-U-shadow-1", "x": 64, "y": 656, "w": 916, "h": 96, "kind": "alcove"}, {"id": "sgf-U-alcove-0", "x": 70, "y": 1408, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-U-alcove-1", "x": 1500, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-U-climb-0", "x": 870.0, "y": 661, "w": 160, "h": 747}, {"id": "sgf-U-climb-1", "x": 2340.0, "y": 554, "w": 160, "h": 854}],
    sceneMarkers: [{"kind": "key", "x": 2040, "y": 661, "w": 28, "h": 36}],
    createEnemies: noEnemies,
  },
  {
    index: 10,
    roomNumber: 11,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Ritual Grove",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-J-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-J-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-J-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-J-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-J-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1022.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-J-ceil-1",
        "x": 1278.0,
        "y": 0.0,
        "w": 1282.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-J-deck-0",
        "x": 80.0,
        "y": 1260.0,
        "w": 160.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-1",
        "x": 2300.0,
        "y": 1290.0,
        "w": 160.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-2",
        "x": 2230.0,
        "y": 1180.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-3",
        "x": 1900.0,
        "y": 850.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-4",
        "x": 560.0,
        "y": 830.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-5",
        "x": 1300.0,
        "y": 740.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-6",
        "x": 200.0,
        "y": 1100.0,
        "w": 230.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-7",
        "x": 380.0,
        "y": 940.0,
        "w": 160.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-8",
        "x": 500.0,
        "y": 710.0,
        "w": 290.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-9",
        "x": 790.0,
        "y": 800.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-10",
        "x": 1060.0,
        "y": 860.0,
        "w": 340.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-11",
        "x": 1150.0,
        "y": 620.0,
        "w": 160.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-12",
        "x": 1400.0,
        "y": 800.0,
        "w": 260.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-13",
        "x": 1770.0,
        "y": 750.0,
        "w": 270.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-14",
        "x": 2030.0,
        "y": 1070.0,
        "w": 170.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-15",
        "x": 2040.0,
        "y": 940.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-0",
        "x": 723.3,
        "y": 1373.8,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-1",
        "x": 686.7,
        "y": 1339.6,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-2",
        "x": 650.0,
        "y": 1305.3,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-3",
        "x": 613.3,
        "y": 1271.1,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-4",
        "x": 576.7,
        "y": 1236.9,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-5",
        "x": 540.0,
        "y": 1202.7,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-6",
        "x": 503.3,
        "y": 1168.4,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-7",
        "x": 466.7,
        "y": 1134.2,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-8",
        "x": 430.0,
        "y": 1100.0,
        "w": 48.7,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-J-chest-0",
        "kind": "secret_cache",
        "x": 1280,
        "y": 1408,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-J-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Armory",
        "used": false,
        "locked": false,
        "targetStageIndex": 9,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-J-door-1",
        "kind": "exit_door",
        "x": 1150,
        "y": 88,
        "label": "Chieftain Quarters",
        "used": false,
        "locked": false,
        "targetStageIndex": 17,
        "arriveX": 1000,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-J-shadow-0", "x": 1400, "y": 800, "w": 260, "h": 100, "kind": "alcove"}, {"id": "sgf-J-alcove-0", "x": 2380, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}, {"id": "sgf-J-grass-0", "x": 700, "y": 1408, "w": 170, "h": 86, "kind": "curtain"}, {"id": "sgf-J-grass-1", "x": 1600, "y": 1408, "w": 170, "h": 86, "kind": "curtain"}, {"id": "sgf-J-grass-2", "x": 250, "y": 1100, "w": 150, "h": 86, "kind": "curtain"}, {"id": "sgf-J-grass-3", "x": 1790, "y": 750, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-J-climb-0", "x": 1070.0, "y": 0, "w": 160, "h": 620}],
    sceneMarkers: [{"kind": "brazier", "x": 300, "y": 1100, "w": 28, "h": 36}, {"kind": "brazier", "x": 2110, "y": 1070, "w": 28, "h": 36}, {"kind": "brazier", "x": 1230, "y": 860, "w": 28, "h": 36}, {"kind": "book", "x": 1230, "y": 1408, "w": 28, "h": 36}],
    createEnemies: noEnemies,
  },
  {
    index: 11,
    roomNumber: 12,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Gate Tower",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-W-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-W-wall-1",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-W-wall-2",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-W-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 172.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-W-floor-1",
        "x": 428.0,
        "y": 1408.0,
        "w": 2132.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-W-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-W-hatch-0",
        "x": 172.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-0",
        "x": 172.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-1",
        "x": 64.0,
        "y": 584.0,
        "w": 215.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-2",
        "x": 346.0,
        "y": 684.0,
        "w": 734.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-3",
        "x": 1513.0,
        "y": 684.0,
        "w": 751.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-4",
        "x": 2281.0,
        "y": 584.0,
        "w": 215.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-5",
        "x": 930.0,
        "y": 1234.0,
        "w": 130.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-solid-0",
        "x": 513.0,
        "y": 711.0,
        "w": 417.0,
        "h": 40.0,
        "style": "stone"
      },
      {
        "id": "sgf-W-solid-1",
        "x": 513.0,
        "y": 751.0,
        "w": 40.0,
        "h": 483.0,
        "style": "stone"
      },
      {
        "id": "sgf-W-solid-2",
        "x": 513.0,
        "y": 1234.0,
        "w": 417.0,
        "h": 40.0,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-W-chest-0",
        "kind": "chest",
        "x": 720,
        "y": 1234,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-W-door-0",
        "kind": "exit_door",
        "x": 300,
        "y": 1408,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 450,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-W-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Wall Walk",
        "used": false,
        "locked": false,
        "targetStageIndex": 12,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-W-shadow-0", "x": 64, "y": 714, "w": 215, "h": 120, "kind": "alcove"}, {"id": "sgf-W-shadow-1", "x": 2281, "y": 714, "w": 215, "h": 120, "kind": "alcove"}, {"id": "sgf-W-alcove-0", "x": 1300, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}, {"id": "sgf-W-alcove-1", "x": 2350, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-W-climb-0", "x": 1070.0, "y": 684, "w": 160, "h": 724}, {"id": "sgf-W-climb-1", "x": 2120.0, "y": 684, "w": 160, "h": 724}],
    sceneMarkers: [{"kind": "panel", "x": 890, "y": 751, "w": 40, "h": 483}, {"kind": "lock", "x": 300, "y": 1408, "w": 54, "h": 120}, {"kind": "lever", "x": 600, "y": 684, "w": 28, "h": 36}],
    createEnemies: noEnemies,
  },
  {
    index: 12,
    roomNumber: 13,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Wall Walk",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-E-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-E-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-E-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-E-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-E-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2072.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-E-floor-1",
        "x": 2328.0,
        "y": 1408.0,
        "w": 232.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-E-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1152.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-E-ceil-1",
        "x": 1408.0,
        "y": 0.0,
        "w": 1152.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-E-hatch-0",
        "x": 2072.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-0",
        "x": 2072.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-1",
        "x": 64.0,
        "y": 940.0,
        "w": 950.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-2",
        "x": 1015.0,
        "y": 780.0,
        "w": 530.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-3",
        "x": 1180.0,
        "y": 640.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-4",
        "x": 1545.0,
        "y": 940.0,
        "w": 950.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-0",
        "x": 100.0,
        "y": 1372.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-1",
        "x": 136.9,
        "y": 1336.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-2",
        "x": 173.8,
        "y": 1300.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-3",
        "x": 210.8,
        "y": 1264.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-4",
        "x": 247.7,
        "y": 1228.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-5",
        "x": 284.6,
        "y": 1192.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-6",
        "x": 321.5,
        "y": 1156.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-7",
        "x": 358.5,
        "y": 1120.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-8",
        "x": 395.4,
        "y": 1084.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-9",
        "x": 432.3,
        "y": 1048.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-10",
        "x": 469.2,
        "y": 1012.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-11",
        "x": 506.2,
        "y": 976.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-12",
        "x": 543.1,
        "y": 940.0,
        "w": 48.9,
        "h": 14.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-solid-0",
        "x": 700.0,
        "y": 1312.0,
        "w": 96.0,
        "h": 96.0,
        "style": "timber"
      },
      {
        "id": "sgf-E-solid-1",
        "x": 1300.0,
        "y": 1312.0,
        "w": 96.0,
        "h": 96.0,
        "style": "timber"
      },
      {
        "id": "sgf-E-solid-2",
        "x": 1800.0,
        "y": 1280.0,
        "w": 96.0,
        "h": 128.0,
        "style": "timber"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-E-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Gate Tower",
        "used": false,
        "locked": false,
        "targetStageIndex": 11,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-E-door-1",
        "kind": "exit_door",
        "x": 2200,
        "y": 1408,
        "label": "Market",
        "used": false,
        "locked": false,
        "targetStageIndex": 4,
        "arriveX": 2350,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-E-door-2",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Mess Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 13,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-E-door-3",
        "kind": "exit_door",
        "x": 1280,
        "y": 88,
        "label": "Rooftops",
        "used": false,
        "locked": false,
        "targetStageIndex": 18,
        "arriveX": 1130,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-E-shadow-0", "x": 1015, "y": 940, "w": 530, "h": 160, "kind": "alcove"}, {"id": "sgf-E-shadow-1", "x": 64, "y": 940, "w": 950, "h": 90, "kind": "alcove"}, {"id": "sgf-E-shadow-2", "x": 1545, "y": 940, "w": 950, "h": 90, "kind": "alcove"}, {"id": "sgf-E-alcove-0", "x": 1910, "y": 1408, "w": 170, "h": 230, "kind": "alcove"}, {"id": "sgf-E-grass-0", "x": 1900, "y": 940, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-E-climb-0", "x": 2360.0, "y": 940, "w": 160, "h": 468}, {"id": "sgf-E-climb-1", "x": 1200.0, "y": 0, "w": 160, "h": 640}],
    sceneMarkers: [{"kind": "book", "x": 1280, "y": 1408, "w": 28, "h": 36}],
    createEnemies: noEnemies,
  },
  {
    index: 13,
    roomNumber: 14,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Mess Hall",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-X-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-X-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-X-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-X-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2172.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-X-floor-1",
        "x": 2428.0,
        "y": 1408.0,
        "w": 132.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-X-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-X-hatch-0",
        "x": 2172.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-0",
        "x": 2172.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-1",
        "x": 1746.0,
        "y": 553.0,
        "w": 750.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-2",
        "x": 64.0,
        "y": 553.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-3",
        "x": 300.0,
        "y": 650.0,
        "w": 370.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-4",
        "x": 400.0,
        "y": 417.0,
        "w": 270.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-5",
        "x": 946.0,
        "y": 1168.0,
        "w": 667.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-6",
        "x": 1000.0,
        "y": 1290.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-7",
        "x": 913.0,
        "y": 984.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-8",
        "x": 1060.0,
        "y": 1080.0,
        "w": 150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-solid-0",
        "x": 679.0,
        "y": 627.0,
        "w": 234.0,
        "h": 40.0,
        "style": "stone"
      },
      {
        "id": "sgf-X-solid-1",
        "x": 679.0,
        "y": 667.0,
        "w": 40.0,
        "h": 317.0,
        "style": "stone"
      },
      {
        "id": "sgf-X-solid-2",
        "x": 679.0,
        "y": 984.0,
        "w": 234.0,
        "h": 40.0,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-X-chest-0",
        "kind": "chest",
        "x": 790,
        "y": 984,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-X-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Wall Walk",
        "used": false,
        "locked": false,
        "targetStageIndex": 12,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-X-door-1",
        "kind": "exit_door",
        "x": 2300,
        "y": 1408,
        "label": "Slave Pens",
        "used": false,
        "locked": false,
        "targetStageIndex": 5,
        "arriveX": 2400,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-X-shadow-0", "x": 946, "y": 1408, "w": 667, "h": 228, "kind": "alcove"}, {"id": "sgf-X-shadow-1", "x": 1746, "y": 553, "w": 750, "h": 93, "kind": "alcove"}, {"id": "sgf-X-alcove-0", "x": 2350, "y": 1408, "w": 140, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-X-climb-0", "x": 1720.0, "y": 553, "w": 160, "h": 855}, {"id": "sgf-X-climb-1", "x": 170.0, "y": 553, "w": 160, "h": 855}],
    sceneMarkers: [{"kind": "panel", "x": 873, "y": 667, "w": 40, "h": 317}],
    createEnemies: noEnemies,
  },
  {
    index: 14,
    roomNumber: 15,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Watchtower",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-Y-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-Y-wall-1",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-Y-wall-2",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Y-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2172.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Y-floor-1",
        "x": 2428.0,
        "y": 1408.0,
        "w": 132.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Y-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-Y-hatch-0",
        "x": 2172.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-0",
        "x": 2172.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-1",
        "x": 64.0,
        "y": 917.0,
        "w": 215.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-2",
        "x": 64.0,
        "y": 559.0,
        "w": 215.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-3",
        "x": 2280.0,
        "y": 917.0,
        "w": 216.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-4",
        "x": 2280.0,
        "y": 559.0,
        "w": 216.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-5",
        "x": 829.0,
        "y": 901.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-6",
        "x": 860.0,
        "y": 1010.0,
        "w": 180.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-7",
        "x": 950.0,
        "y": 1130.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-8",
        "x": 1080.0,
        "y": 1260.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-solid-0",
        "x": 512.0,
        "y": 434.0,
        "w": 317.0,
        "h": 40.0,
        "style": "stone"
      },
      {
        "id": "sgf-Y-solid-1",
        "x": 512.0,
        "y": 474.0,
        "w": 40.0,
        "h": 427.0,
        "style": "stone"
      },
      {
        "id": "sgf-Y-solid-2",
        "x": 512.0,
        "y": 901.0,
        "w": 317.0,
        "h": 40.0,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-Y-chest-0",
        "kind": "chest",
        "x": 650,
        "y": 901,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-Y-door-0",
        "kind": "exit_door",
        "x": 2300,
        "y": 1408,
        "label": "Kennels",
        "used": false,
        "locked": false,
        "targetStageIndex": 7,
        "arriveX": 2400,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-Y-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-Y-shadow-0", "x": 64, "y": 1408, "w": 215, "h": 481, "kind": "alcove"}, {"id": "sgf-Y-shadow-1", "x": 2280, "y": 1408, "w": 216, "h": 481, "kind": "alcove"}, {"id": "sgf-Y-alcove-0", "x": 1800, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-Y-climb-0", "x": 120.0, "y": 917, "w": 160, "h": 491}, {"id": "sgf-Y-climb-1", "x": 70.0, "y": 559, "w": 160, "h": 358}, {"id": "sgf-Y-climb-2", "x": 2320.0, "y": 917, "w": 160, "h": 619}, {"id": "sgf-Y-climb-3", "x": 2340.0, "y": 559, "w": 160, "h": 358}],
    sceneMarkers: [{"kind": "panel", "x": 789, "y": 474, "w": 40, "h": 427}],
    createEnemies: noEnemies,
  },
  {
    index: 15,
    roomNumber: 16,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Cage Hall",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-M-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-M-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-M-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 774.0,
        "style": "stone"
      },
      {
        "id": "sgf-M-wall-3",
        "x": 2496.0,
        "y": 1030.0,
        "w": 64.0,
        "h": 122.0,
        "style": "stone"
      },
      {
        "id": "sgf-M-wall-4",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-M-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-M-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-M-deck-0",
        "x": 64.0,
        "y": 1030.0,
        "w": 1150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-M-deck-1",
        "x": 1350.0,
        "y": 1030.0,
        "w": 1150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-M-deck-2",
        "x": 64.0,
        "y": 372.0,
        "w": 1150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-M-deck-3",
        "x": 1350.0,
        "y": 372.0,
        "w": 1150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-0",
        "x": 100.0,
        "y": 1373.6,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-1",
        "x": 136.4,
        "y": 1339.3,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-2",
        "x": 172.7,
        "y": 1304.9,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-3",
        "x": 209.1,
        "y": 1270.5,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-4",
        "x": 245.5,
        "y": 1236.2,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-5",
        "x": 281.8,
        "y": 1201.8,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-6",
        "x": 318.2,
        "y": 1167.5,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-7",
        "x": 354.5,
        "y": 1133.1,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-8",
        "x": 390.9,
        "y": 1098.7,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-9",
        "x": 427.3,
        "y": 1064.4,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-10",
        "x": 463.6,
        "y": 1030.0,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-M-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Watchtower",
        "used": false,
        "locked": false,
        "targetStageIndex": 14,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-M-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Cage Upper",
        "used": false,
        "locked": false,
        "targetStageIndex": 16,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-M-door-2",
        "kind": "exit_door",
        "x": 2424,
        "y": 1030,
        "label": "Cage Upper",
        "used": false,
        "locked": false,
        "targetStageIndex": 16,
        "arriveX": 264,
        "arriveY": 1030,
        "arriveFacing": 1
      },
      {
        "id": "sgf-M-passage-0",
        "kind": "exit_door",
        "x": 200,
        "y": 372,
        "label": "Rooftops",
        "used": false,
        "locked": false,
        "targetStageIndex": 18,
        "arriveX": 1300,
        "arriveY": 440,
        "arriveFacing": 1
      },
      {
        "id": "sgf-M-passage-1",
        "kind": "exit_door",
        "x": 2000,
        "y": 1408,
        "label": "Root Tunnel",
        "used": false,
        "locked": false,
        "targetStageIndex": 22,
        "arriveX": 2000,
        "arriveY": 420,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-M-shadow-0", "x": 64, "y": 1408, "w": 2430, "h": 368, "kind": "alcove"}, {"id": "sgf-M-shadow-1", "x": 64, "y": 372, "w": 2430, "h": 92, "kind": "alcove"}, {"id": "sgf-M-alcove-0", "x": 1420, "y": 1408, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-M-alcove-1", "x": 1700, "y": 1030, "w": 160, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-M-climb-0", "x": 1200.0, "y": 384, "w": 160, "h": 1024}, {"id": "sgf-M-climb-1", "x": 2270.0, "y": 1030, "w": 160, "h": 378}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 16,
    roomNumber: 17,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Cage Upper",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-N-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 774.0,
        "style": "stone"
      },
      {
        "id": "sgf-N-wall-1",
        "x": 0.0,
        "y": 1030.0,
        "w": 64.0,
        "h": 122.0,
        "style": "stone"
      },
      {
        "id": "sgf-N-wall-2",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-N-wall-3",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-N-wall-4",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-N-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-N-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-N-deck-0",
        "x": 64.0,
        "y": 1030.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-1",
        "x": 300.0,
        "y": 1150.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-2",
        "x": 560.0,
        "y": 990.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-3",
        "x": 300.0,
        "y": 825.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-4",
        "x": 560.0,
        "y": 680.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-5",
        "x": 1000.0,
        "y": 618.0,
        "w": 400.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-6",
        "x": 1450.0,
        "y": 708.0,
        "w": 230.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-7",
        "x": 1700.0,
        "y": 876.0,
        "w": 260.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-0",
        "x": 672.9,
        "y": 1371.1,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-1",
        "x": 635.7,
        "y": 1334.3,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-2",
        "x": 598.6,
        "y": 1297.4,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-3",
        "x": 561.4,
        "y": 1260.6,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-4",
        "x": 524.3,
        "y": 1223.7,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-5",
        "x": 487.1,
        "y": 1186.9,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-6",
        "x": 450.0,
        "y": 1150.0,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-N-cage",
        "kind": "captive_cage",
        "x": 2150,
        "y": 1330,
        "label": "Daughter's cage",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-N-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-N-door-1",
        "kind": "exit_door",
        "x": 136,
        "y": 1030,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 2296,
        "arriveY": 1030,
        "arriveFacing": -1
      },
      {
        "id": "sgf-N-door-2",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Chieftain Quarters",
        "used": false,
        "locked": false,
        "targetStageIndex": 17,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-N-shadow-0", "x": 1000, "y": 738, "w": 400, "h": 120, "kind": "alcove"}, {"id": "sgf-N-shadow-1", "x": 300, "y": 830, "w": 560, "h": 90, "kind": "alcove"}, {"id": "sgf-N-alcove-0", "x": 1300, "y": 1408, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-N-alcove-1", "x": 1950, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-N-climb-0", "x": 1420.0, "y": 708, "w": 160, "h": 700}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 17,
    roomNumber: 18,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Chieftain Quarters",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-CQ-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 1022.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-floor-1",
        "x": 1278.0,
        "y": 1408.0,
        "w": 1282.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-hatch-0",
        "x": 1022.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-deck-0",
        "x": 1022.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-deck-1",
        "x": 64.0,
        "y": 553.0,
        "w": 599.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-deck-2",
        "x": 2213.0,
        "y": 553.0,
        "w": 283.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-deck-3",
        "x": 763.0,
        "y": 1250.0,
        "w": 1100.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-solid-0",
        "x": 279.0,
        "y": 1180.0,
        "w": 317.0,
        "h": 156.0,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-CQ-pickup-2097",
        "kind": "secret_cache",
        "x": 2097,
        "y": 830,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-CQ-chest-0",
        "kind": "chest",
        "x": 440,
        "y": 1408,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-CQ-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Cage Upper",
        "used": false,
        "locked": false,
        "targetStageIndex": 16,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-CQ-door-1",
        "kind": "exit_door",
        "x": 1150,
        "y": 1408,
        "label": "Ritual Grove",
        "used": false,
        "locked": false,
        "targetStageIndex": 10,
        "arriveX": 1300,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-CQ-shadow-0", "x": 763, "y": 1408, "w": 1100, "h": 148, "kind": "alcove"}, {"id": "sgf-CQ-shadow-1", "x": 64, "y": 553, "w": 599, "h": 93, "kind": "alcove"}, {"id": "sgf-CQ-alcove-0", "x": 300, "y": 1408, "w": 280, "h": 230, "kind": "alcove"}, {"id": "sgf-CQ-alcove-1", "x": 1950, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-CQ-climb-0", "x": 520.0, "y": 553, "w": 160, "h": 855}, {"id": "sgf-CQ-climb-1", "x": 2360.0, "y": 553, "w": 160, "h": 855}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 18,
    roomNumber: 19,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Rooftops",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-RT-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-RT-wall-1",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-RT-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 1152.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-RT-floor-1",
        "x": 1408.0,
        "y": 1408.0,
        "w": 1152.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-RT-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-RT-hatch-0",
        "x": 1152.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-0",
        "x": 1180.0,
        "y": 440.0,
        "w": 500.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-1",
        "x": 1850.0,
        "y": 1260.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-2",
        "x": 2050.0,
        "y": 1120.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-3",
        "x": 1850.0,
        "y": 980.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-4",
        "x": 2000.0,
        "y": 880.0,
        "w": 160.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-5",
        "x": 1637.0,
        "y": 784.0,
        "w": 170.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-6",
        "x": 1840.0,
        "y": 660.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-7",
        "x": 1700.0,
        "y": 550.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-8",
        "x": 400.0,
        "y": 1250.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-9",
        "x": 600.0,
        "y": 1120.0,
        "w": 180.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-10",
        "x": 380.0,
        "y": 980.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-solid-0",
        "x": 1307.0,
        "y": 620.0,
        "w": 330.0,
        "h": 40.0,
        "style": "stone"
      },
      {
        "id": "sgf-RT-solid-1",
        "x": 1307.0,
        "y": 660.0,
        "w": 40.0,
        "h": 154.0,
        "style": "stone"
      },
      {
        "id": "sgf-RT-solid-2",
        "x": 1347.0,
        "y": 784.0,
        "w": 290.0,
        "h": 30.0,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-RT-chest-0",
        "kind": "chest",
        "x": 1470,
        "y": 784,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-RT-door-0",
        "kind": "exit_door",
        "x": 1280,
        "y": 1408,
        "label": "Wall Walk",
        "used": false,
        "locked": false,
        "targetStageIndex": 12,
        "arriveX": 1430,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-RT-passage-0",
        "kind": "exit_door",
        "x": 1300,
        "y": 440,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 200,
        "arriveY": 372,
        "arriveFacing": -1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-RT-shadow-0", "x": 1180, "y": 570, "w": 500, "h": 120, "kind": "alcove"}, {"id": "sgf-RT-alcove-0", "x": 1000, "y": 1408, "w": 140, "h": 230, "kind": "alcove"}, {"id": "sgf-RT-alcove-1", "x": 2350, "y": 1408, "w": 140, "h": 230, "kind": "alcove"}],
    climbVolumes: [],
    sceneMarkers: [{"kind": "panel", "x": 1597, "y": 660, "w": 40, "h": 124}],
    createEnemies: noEnemies,
  },
  {
    index: 19,
    roomNumber: 20,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Mine Tunnels",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-R-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-R-wall-1",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-R-wall-2",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-R-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 272.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-R-floor-1",
        "x": 528.0,
        "y": 1408.0,
        "w": 2032.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-R-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1872.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-R-ceil-1",
        "x": 2128.0,
        "y": 0.0,
        "w": 432.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-R-hatch-0",
        "x": 272.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-0",
        "x": 272.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-1",
        "x": 64.0,
        "y": 1160.0,
        "w": 2236.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-2",
        "x": 640.0,
        "y": 845.0,
        "w": 1860.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-3",
        "x": 64.0,
        "y": 600.0,
        "w": 560.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-4",
        "x": 1130.0,
        "y": 420.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-5",
        "x": 560.0,
        "y": 1000.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-0",
        "x": 120.0,
        "y": 1372.6,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-1",
        "x": 157.1,
        "y": 1337.1,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-2",
        "x": 194.3,
        "y": 1301.7,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-3",
        "x": 231.4,
        "y": 1266.3,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-4",
        "x": 268.6,
        "y": 1230.9,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-5",
        "x": 305.7,
        "y": 1195.4,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-6",
        "x": 342.9,
        "y": 1160.0,
        "w": 49.1,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-R-chest-0",
        "kind": "chest",
        "x": 2440,
        "y": 1408,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-R-door-0",
        "kind": "exit_door",
        "x": 2000,
        "y": 88,
        "label": "Slave Pens",
        "used": false,
        "locked": false,
        "targetStageIndex": 5,
        "arriveX": 1850,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-R-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Bone Shrine",
        "used": false,
        "locked": false,
        "targetStageIndex": 20,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-R-door-2",
        "kind": "exit_door",
        "x": 400,
        "y": 1408,
        "label": "Spider Lair",
        "used": false,
        "locked": false,
        "targetStageIndex": 25,
        "arriveX": 550,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-R-shadow-0", "x": 64, "y": 600, "w": 560, "h": 90, "kind": "alcove"}, {"id": "sgf-R-alcove-0", "x": 300, "y": 1160, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-R-alcove-1", "x": 1900, "y": 845, "w": 160, "h": 230, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-R-climb-0", "x": 1920.0, "y": 0, "w": 160, "h": 1408}, {"id": "sgf-R-climb-1", "x": 520.0, "y": 600, "w": 160, "h": 400}, {"id": "sgf-R-climb-2", "x": 1170.0, "y": 420, "w": 160, "h": 425}],
    sceneMarkers: [{"kind": "panel", "x": 2300, "y": 1220, "w": 128, "h": 188}, {"kind": "book", "x": 1250, "y": 1408, "w": 28, "h": 36}],
    createEnemies: noEnemies,
  },
  {
    index: 20,
    roomNumber: 21,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Bone Shrine",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-Q-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-Q-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Q-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-Q-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Q-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 472.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Q-floor-1",
        "x": 728.0,
        "y": 1408.0,
        "w": 1832.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Q-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-Q-hatch-0",
        "x": 472.0,
        "y": 1408.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-0",
        "x": 472.0,
        "y": 1536.0,
        "w": 256.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-1",
        "x": 150.0,
        "y": 1150.0,
        "w": 220.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-2",
        "x": 330.0,
        "y": 980.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-3",
        "x": 1000.0,
        "y": 1300.0,
        "w": 150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-4",
        "x": 1150.0,
        "y": 1200.0,
        "w": 640.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-5",
        "x": 1250.0,
        "y": 1060.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-6",
        "x": 1370.0,
        "y": 900.0,
        "w": 280.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-7",
        "x": 1600.0,
        "y": 900.0,
        "w": 250.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-8",
        "x": 2140.0,
        "y": 760.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-9",
        "x": 2200.0,
        "y": 1250.0,
        "w": 230.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-0",
        "x": 950.0,
        "y": 1373.3,
        "w": 47.0,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-1",
        "x": 985.0,
        "y": 1338.7,
        "w": 47.0,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-2",
        "x": 1020.0,
        "y": 1304.0,
        "w": 47.0,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-3",
        "x": 1055.0,
        "y": 1269.3,
        "w": 47.0,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-4",
        "x": 1090.0,
        "y": 1234.7,
        "w": 47.0,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-5",
        "x": 1125.0,
        "y": 1200.0,
        "w": 47.0,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-Q-chest-0",
        "kind": "chest",
        "x": 2330,
        "y": 1250,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-Q-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Mine Tunnels",
        "used": false,
        "locked": false,
        "targetStageIndex": 19,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-Q-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Warrens",
        "used": false,
        "locked": false,
        "targetStageIndex": 21,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-Q-door-2",
        "kind": "exit_door",
        "x": 600,
        "y": 1408,
        "label": "Great Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 26,
        "arriveX": 750,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-Q-shadow-0", "x": 2140, "y": 760, "w": 300, "h": 90, "kind": "alcove"}, {"id": "sgf-Q-alcove-0", "x": 300, "y": 1408, "w": 170, "h": 230, "kind": "alcove"}, {"id": "sgf-Q-alcove-1", "x": 1800, "y": 1408, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-Q-grass-0", "x": 1450, "y": 1200, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-Q-climb-0", "x": 2160.0, "y": 760, "w": 160, "h": 648}],
    sceneMarkers: [{"kind": "lock", "x": 600, "y": 1408, "w": 54, "h": 120}, {"kind": "book", "x": 1700, "y": 1408, "w": 28, "h": 36}],
    createEnemies: noEnemies,
  },
  {
    index: 21,
    roomNumber: 22,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Warrens",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-C-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-C-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-C-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-C-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-C-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-C-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1772.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-C-ceil-1",
        "x": 2028.0,
        "y": 0.0,
        "w": 532.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-C-deck-0",
        "x": 64.0,
        "y": 1040.0,
        "w": 2380.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-1",
        "x": 420.0,
        "y": 790.0,
        "w": 500.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-2",
        "x": 960.0,
        "y": 830.0,
        "w": 560.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-3",
        "x": 1560.0,
        "y": 790.0,
        "w": 280.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-4",
        "x": 2040.0,
        "y": 980.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-5",
        "x": 150.0,
        "y": 900.0,
        "w": 180.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-0",
        "x": 863.6,
        "y": 1374.5,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-1",
        "x": 827.3,
        "y": 1341.1,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-2",
        "x": 790.9,
        "y": 1307.6,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-3",
        "x": 754.5,
        "y": 1274.2,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-4",
        "x": 718.2,
        "y": 1240.7,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-5",
        "x": 681.8,
        "y": 1207.3,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-6",
        "x": 645.5,
        "y": 1173.8,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-7",
        "x": 609.1,
        "y": 1140.4,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-8",
        "x": 572.7,
        "y": 1106.9,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-9",
        "x": 536.4,
        "y": 1073.5,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-10",
        "x": 500.0,
        "y": 1040.0,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-C-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Bone Shrine",
        "used": false,
        "locked": false,
        "targetStageIndex": 20,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-C-door-1",
        "kind": "exit_door",
        "x": 1900,
        "y": 88,
        "label": "Kennels",
        "used": false,
        "locked": false,
        "targetStageIndex": 7,
        "arriveX": 1750,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-C-door-2",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Root Tunnel",
        "used": false,
        "locked": false,
        "targetStageIndex": 22,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-C-shadow-0", "x": 64, "y": 1408, "w": 2400, "h": 348, "kind": "alcove"}, {"id": "sgf-C-shadow-1", "x": 420, "y": 790, "w": 500, "h": 90, "kind": "alcove"}, {"id": "sgf-C-alcove-0", "x": 2350, "y": 1040, "w": 150, "h": 230, "kind": "alcove"}, {"id": "sgf-C-alcove-1", "x": 420, "y": 1408, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-C-grass-0", "x": 1000, "y": 830, "w": 150, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-C-climb-0", "x": 1820.0, "y": 0, "w": 160, "h": 1408}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 22,
    roomNumber: 23,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Root Tunnel",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-O-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-O-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-O-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-O-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-O-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-O-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-O-deck-0",
        "x": 300.0,
        "y": 1290.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-1",
        "x": 2200.0,
        "y": 1290.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-2",
        "x": 64.0,
        "y": 1160.0,
        "w": 736.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-3",
        "x": 1500.0,
        "y": 1160.0,
        "w": 996.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-4",
        "x": 64.0,
        "y": 620.0,
        "w": 560.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-5",
        "x": 900.0,
        "y": 1030.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-6",
        "x": 980.0,
        "y": 900.0,
        "w": 320.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-7",
        "x": 1650.0,
        "y": 880.0,
        "w": 400.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-8",
        "x": 2090.0,
        "y": 1030.0,
        "w": 250.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-9",
        "x": 1880.0,
        "y": 420.0,
        "w": 240.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-solid-0",
        "x": 800.0,
        "y": 1160.0,
        "w": 700.0,
        "h": 176.0,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-O-chest-0",
        "kind": "chest",
        "x": 1240,
        "y": 900,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-O-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Warrens",
        "used": false,
        "locked": false,
        "targetStageIndex": 21,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-O-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Cistern",
        "used": false,
        "locked": false,
        "targetStageIndex": 23,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-O-passage-0",
        "kind": "exit_door",
        "x": 2000,
        "y": 420,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 2000,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-O-shadow-0", "x": 800, "y": 1408, "w": 700, "h": 72, "kind": "alcove"}, {"id": "sgf-O-shadow-1", "x": 64, "y": 620, "w": 560, "h": 90, "kind": "alcove"}, {"id": "sgf-O-alcove-0", "x": 2300, "y": 1408, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-O-grass-0", "x": 1000, "y": 900, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-O-climb-0", "x": 430.0, "y": 500, "w": 160, "h": 660}, {"id": "sgf-O-climb-1", "x": 1920.0, "y": 420, "w": 160, "h": 740}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 23,
    roomNumber: 24,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Cistern",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-P-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-P-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-P-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-P-wall-3",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-P-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-P-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-P-deck-0",
        "x": 64.0,
        "y": 770.0,
        "w": 880.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-1",
        "x": 700.0,
        "y": 1150.0,
        "w": 260.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-2",
        "x": 960.0,
        "y": 1000.0,
        "w": 180.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-3",
        "x": 1100.0,
        "y": 1150.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-4",
        "x": 1560.0,
        "y": 1150.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-5",
        "x": 2000.0,
        "y": 1300.0,
        "w": 420.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-6",
        "x": 980.0,
        "y": 640.0,
        "w": 250.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-7",
        "x": 1250.0,
        "y": 510.0,
        "w": 360.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-8",
        "x": 1560.0,
        "y": 760.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-9",
        "x": 1840.0,
        "y": 840.0,
        "w": 660.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-P-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Root Tunnel",
        "used": false,
        "locked": false,
        "targetStageIndex": 22,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      },
      {
        "id": "sgf-P-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Flooded Sewer",
        "used": false,
        "locked": false,
        "targetStageIndex": 24,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-P-shadow-0", "x": 1250, "y": 520, "w": 360, "h": 100, "kind": "alcove"}, {"id": "sgf-P-shadow-1", "x": 1840, "y": 840, "w": 660, "h": 90, "kind": "alcove"}, {"id": "sgf-P-alcove-0", "x": 150, "y": 770, "w": 160, "h": 230, "kind": "alcove"}, {"id": "sgf-P-grass-0", "x": 1300, "y": 510, "w": 140, "h": 86, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-P-climb-0", "x": 440.0, "y": 770, "w": 160, "h": 638}, {"id": "sgf-P-climb-1", "x": 2300.0, "y": 840, "w": 160, "h": 460}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 24,
    roomNumber: 25,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Flooded Sewer",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-Z-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-Z-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Z-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-Z-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-Z-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-Z-deck-0",
        "x": 64.0,
        "y": 623.0,
        "w": 921.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-1",
        "x": 700.0,
        "y": 1150.0,
        "w": 250.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-2",
        "x": 500.0,
        "y": 1000.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-3",
        "x": 750.0,
        "y": 860.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-4",
        "x": 520.0,
        "y": 740.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-5",
        "x": 1000.0,
        "y": 1120.0,
        "w": 220.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-6",
        "x": 1300.0,
        "y": 1100.0,
        "w": 250.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-7",
        "x": 1591.0,
        "y": 1091.0,
        "w": 905.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-8",
        "x": 1765.0,
        "y": 675.0,
        "w": 731.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-0",
        "x": 300.0,
        "y": 1384.5,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-1",
        "x": 336.4,
        "y": 1361.1,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-2",
        "x": 372.7,
        "y": 1337.6,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-3",
        "x": 409.1,
        "y": 1314.2,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-4",
        "x": 445.5,
        "y": 1290.7,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-5",
        "x": 481.8,
        "y": 1267.3,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-6",
        "x": 518.2,
        "y": 1243.8,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-7",
        "x": 554.5,
        "y": 1220.4,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-8",
        "x": 590.9,
        "y": 1196.9,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-9",
        "x": 627.3,
        "y": 1173.5,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-10",
        "x": 663.6,
        "y": 1150.0,
        "w": 48.4,
        "h": 14.0,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-Z-chest-0",
        "kind": "chest",
        "x": 2300,
        "y": 1408,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-Z-chest-1",
        "kind": "chest",
        "x": 2400,
        "y": 675,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-Z-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Cistern",
        "used": false,
        "locked": false,
        "targetStageIndex": 23,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-Z-shadow-0", "x": 64, "y": 720, "w": 921, "h": 90, "kind": "alcove"}, {"id": "sgf-Z-alcove-0", "x": 80, "y": 1408, "w": 150, "h": 230, "kind": "alcove"}, {"id": "sgf-Z-alcove-1", "x": 300, "y": 1408, "w": 140, "h": 230, "kind": "alcove"}],
    climbVolumes: [],
    sceneMarkers: [{"kind": "lever", "x": 1900, "y": 1091, "w": 28, "h": 36}],
    createEnemies: noEnemies,
  },
  {
    index: 25,
    roomNumber: 26,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Spider Lair",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-T-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-T-wall-1",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-T-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-T-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 272.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-T-ceil-1",
        "x": 528.0,
        "y": 0.0,
        "w": 2032.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-T-deck-0",
        "x": 64.0,
        "y": 858.0,
        "w": 544.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-1",
        "x": 1937.0,
        "y": 882.0,
        "w": 559.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-2",
        "x": 1255.0,
        "y": 739.0,
        "w": 698.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-3",
        "x": 620.0,
        "y": 1260.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-4",
        "x": 380.0,
        "y": 1120.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-5",
        "x": 120.0,
        "y": 990.0,
        "w": 220.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-6",
        "x": 1750.0,
        "y": 1260.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-7",
        "x": 2000.0,
        "y": 1120.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-8",
        "x": 2250.0,
        "y": 1000.0,
        "w": 200.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-T-chest-0",
        "kind": "chest",
        "x": 2380,
        "y": 882,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-T-door-0",
        "kind": "exit_door",
        "x": 400,
        "y": 88,
        "label": "Mine Tunnels",
        "used": false,
        "locked": false,
        "targetStageIndex": 19,
        "arriveX": 250,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [],
    climbVolumes: [{"id": "sgf-T-climb-0", "x": 320.0, "y": 0, "w": 160, "h": 858}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 26,
    roomNumber: 27,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Great Hall",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-L-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-L-wall-1",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-L-wall-2",
        "x": 2496.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-L-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-L-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 472.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-L-ceil-1",
        "x": 728.0,
        "y": 0.0,
        "w": 1832.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-L-deck-0",
        "x": 300.0,
        "y": 1150.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-1",
        "x": 1960.0,
        "y": 1150.0,
        "w": 300.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-2",
        "x": 1050.0,
        "y": 920.0,
        "w": 460.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-3",
        "x": 420.0,
        "y": 1290.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-4",
        "x": 2020.0,
        "y": 1290.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-5",
        "x": 700.0,
        "y": 1290.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-6",
        "x": 880.0,
        "y": 1160.0,
        "w": 150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-7",
        "x": 950.0,
        "y": 1040.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-8",
        "x": 1720.0,
        "y": 1290.0,
        "w": 140.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-9",
        "x": 1530.0,
        "y": 1160.0,
        "w": 150.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-10",
        "x": 1490.0,
        "y": 1040.0,
        "w": 120.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-L-door-0",
        "kind": "exit_door",
        "x": 600,
        "y": 88,
        "label": "Bone Shrine",
        "used": false,
        "locked": false,
        "targetStageIndex": 20,
        "arriveX": 450,
        "arriveY": 1408,
        "arriveFacing": 1
      },
      {
        "id": "sgf-L-door-1",
        "kind": "exit_door",
        "x": 2424,
        "y": 1408,
        "label": "Treasury Vault",
        "used": false,
        "locked": false,
        "targetStageIndex": 27,
        "arriveX": 264,
        "arriveY": 1408,
        "arriveFacing": 1
      }
    ] as Interactable[],
    hidingSpots: [],
    climbVolumes: [{"id": "sgf-L-climb-0", "x": 520.0, "y": 0, "w": 160, "h": 1150}],
    sceneMarkers: [],
    createEnemies: noEnemies,
  },
  {
    index: 27,
    roomNumber: 28,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Treasury Vault",
    bossName: '',
    worldWidth: 2560,
    worldHeight: 1600,
    floorY: 1408,
    spawnX: 480,
    spawnY: 1408,
    bossZoneStartX: 2560,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-V-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1152.0,
        "style": "stone"
      },
      {
        "id": "sgf-V-wall-1",
        "x": 0.0,
        "y": 1408.0,
        "w": 64.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-V-wall-2",
        "x": 2496.0,
        "y": 0.0,
        "w": 64.0,
        "h": 1600.0,
        "style": "stone"
      },
      {
        "id": "sgf-V-floor-0",
        "x": 0.0,
        "y": 1408.0,
        "w": 2560.0,
        "h": 192.0,
        "style": "stone"
      },
      {
        "id": "sgf-V-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 2560.0,
        "h": 64.0,
        "style": "stone"
      },
      {
        "id": "sgf-V-deck-0",
        "x": 64.0,
        "y": 554.0,
        "w": 365.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-deck-1",
        "x": 429.0,
        "y": 659.0,
        "w": 584.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-deck-2",
        "x": 1513.0,
        "y": 659.0,
        "w": 668.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-deck-3",
        "x": 2264.0,
        "y": 554.0,
        "w": 232.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-deck-4",
        "x": 803.0,
        "y": 1300.0,
        "w": 160.0,
        "h": 16.0,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-solid-0",
        "x": 429.0,
        "y": 794.0,
        "w": 374.0,
        "h": 40.0,
        "style": "stone"
      },
      {
        "id": "sgf-V-solid-1",
        "x": 389.0,
        "y": 834.0,
        "w": 40.0,
        "h": 457.0,
        "style": "stone"
      },
      {
        "id": "sgf-V-solid-2",
        "x": 429.0,
        "y": 1251.0,
        "w": 374.0,
        "h": 40.0,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-V-pickup-2014",
        "kind": "secret_cache",
        "x": 2014,
        "y": 470,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-0",
        "kind": "chest",
        "x": 600,
        "y": 1251,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-1",
        "kind": "chest",
        "x": 200,
        "y": 554,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-2",
        "kind": "secret_cache",
        "x": 1140,
        "y": 1408,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-3",
        "kind": "secret_cache",
        "x": 1290,
        "y": 1408,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-4",
        "kind": "secret_cache",
        "x": 1440,
        "y": 1408,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-door-0",
        "kind": "exit_door",
        "x": 136,
        "y": 1408,
        "label": "Great Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 26,
        "arriveX": 2296,
        "arriveY": 1408,
        "arriveFacing": -1
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-V-shadow-0", "x": 64, "y": 684, "w": 365, "h": 120, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-V-climb-0", "x": 170.0, "y": 660, "w": 160, "h": 748}, {"id": "sgf-V-climb-1", "x": 2270.0, "y": 554, "w": 160, "h": 854}],
    sceneMarkers: [{"kind": "panel", "x": 763, "y": 834, "w": 40, "h": 417}, {"kind": "lever", "x": 1060, "y": 1408, "w": 28, "h": 36}, {"kind": "lever", "x": 1284, "y": 1408, "w": 28, "h": 36}, {"kind": "lever", "x": 1510, "y": 1408, "w": 28, "h": 36}],
    createEnemies: noEnemies,
  }
];

/** Blob loot indexes left as inert chest / secret-cache sprites. Not mapped to GoA items. */
export const SECRET_GOBLIN_LOOT_PLACEHOLDERS = [
  {
    "room": "S",
    "x": 2350,
    "y": 1060,
    "blobLoot": null,
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "D",
    "x": 1180,
    "y": 704,
    "blobLoot": null,
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "B",
    "x": 1100,
    "y": 440,
    "blobLoot": null,
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "I",
    "x": 1260,
    "y": 560,
    "blobLoot": null,
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "K",
    "x": 160,
    "y": 554,
    "blobLoot": [
      0,
      "STONE_I",
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "K",
    "x": 2114,
    "y": 661,
    "blobLoot": [
      1,
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "J",
    "x": 1280,
    "y": 1408,
    "blobLoot": [
      0,
      0,
      "STONE_I",
      "STONE_I"
    ],
    "appears": "after braziers lit in order",
    "placeholder": "secret_cache"
  },
  {
    "room": "W",
    "x": 720,
    "y": 1234,
    "blobLoot": [
      0,
      "STONE_I",
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "X",
    "x": 790,
    "y": 984,
    "blobLoot": [
      0,
      0,
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "Y",
    "x": 650,
    "y": 901,
    "blobLoot": [
      0,
      "STONE_I",
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "CQ",
    "x": 2097,
    "y": 830,
    "blobLoot": [
      0,
      "STONE_I",
      "STONE_I"
    ],
    "placeholder": "secret_cache"
  },
  {
    "room": "CQ",
    "x": 440,
    "y": 1408,
    "blobLoot": [
      0,
      0,
      1
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "RT",
    "x": 1470,
    "y": 784,
    "blobLoot": [
      0,
      1,
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "R",
    "x": 2440,
    "y": 1408,
    "blobLoot": null,
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "Q",
    "x": 2330,
    "y": 1250,
    "blobLoot": null,
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "O",
    "x": 1240,
    "y": 900,
    "blobLoot": null,
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "Z",
    "x": 2300,
    "y": 1408,
    "blobLoot": [
      0,
      0,
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "Z",
    "x": 2400,
    "y": 675,
    "blobLoot": [
      0,
      "STONE_I",
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "T",
    "x": 2380,
    "y": 882,
    "blobLoot": [
      0,
      0,
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "V",
    "x": 2014,
    "y": 470,
    "blobLoot": [
      0,
      1,
      "STONE_I"
    ],
    "placeholder": "secret_cache"
  },
  {
    "room": "V",
    "x": 600,
    "y": 1251,
    "blobLoot": [
      0,
      "STONE_I",
      "STONE_I"
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "V",
    "x": 200,
    "y": 554,
    "blobLoot": [
      0,
      1
    ],
    "appears": "always",
    "placeholder": "chest"
  },
  {
    "room": "V",
    "x": 1140,
    "y": 1408,
    "blobLoot": [
      0,
      0,
      "STONE_I",
      "STONE_I"
    ],
    "appears": "after vault opens (bolts I\u2192II\u2192III)",
    "placeholder": "secret_cache"
  },
  {
    "room": "V",
    "x": 1290,
    "y": 1408,
    "blobLoot": [
      0,
      1,
      "STONE_I"
    ],
    "appears": "after vault opens (bolts I\u2192II\u2192III)",
    "placeholder": "secret_cache"
  },
  {
    "room": "V",
    "x": 1440,
    "y": 1408,
    "blobLoot": [
      2,
      3,
      4
    ],
    "appears": "after vault opens (bolts I\u2192II\u2192III)",
    "placeholder": "secret_cache"
  }
];


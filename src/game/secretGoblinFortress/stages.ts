import { buildEnemies, EnemySpawn } from '../level';
import { Interactable, Platform, StageDef } from '../types';

/**
 * Secret Goblin Fortress rooms converted from the Blob v7-test3 bundle.
 * Shell solids and decks are platforms. Stairs are stepped one-way platforms.
 * Ladders are climb volumes, never platforms.
 * Enemy spots from v7-test3 were not in the bundle, so each room uses the closest Gang of Assassin goblin.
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

/** Blob hero is 100px. Hunter at playerScale 1.35 is 52 * 1.35. Rooms are scaled by that ratio, then the camera fits the whole room. */
const BLOB_TO_HERO = (52 * 1.35) / 100;

export const SECRET_GOBLIN_FORTRESS_ROOMS: StageDef[] = [
  {
    index: 0,
    roomNumber: 1,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Forest Cabin",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 294.8,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-S-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-S-wall-1",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-S-wall-2",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-S-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-S-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-S-deck-0",
        "x": 261.1,
        "y": 902.1,
        "w": 547.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-deck-1",
        "x": 91.3,
        "y": 663.4,
        "w": 610.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-deck-2",
        "x": 1305.7,
        "y": 912.6,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-deck-3",
        "x": 1390.0,
        "y": 849.4,
        "w": 161.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-deck-4",
        "x": 1572.5,
        "y": 744.1,
        "w": 147.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-stair-0-0",
        "x": 888.0,
        "y": 966.8,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-stair-0-1",
        "x": 863.5,
        "y": 945.2,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-stair-0-2",
        "x": 838.9,
        "y": 923.7,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-S-stair-0-3",
        "x": 814.3,
        "y": 902.1,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-S-chest-0",
        "kind": "chest",
        "x": 1649.7,
        "y": 744.1,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-S-door-0",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Forest Approach",
        "used": false,
        "locked": false,
        "targetStageIndex": 1,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-S-grass-0", "x": 1017.9, "y": 988.4, "w": 126.4, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-S-climb-0", "x": 716.0, "y": 663.4, "w": 112.3, "h": 238.7}],
    sceneMarkers: [{"kind": "father", "x": 688.0, "y": 988.4, "w": 25.3, "h": 54.8}, {"kind": "lock", "x": 1701.6, "y": 988.4, "w": 37.9, "h": 84.2}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_skulker", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 1,
    roomNumber: 2,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Forest Approach",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-D-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-D-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-D-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-D-wall-3",
        "x": 1752.2,
        "y": 494.2,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-D-wall-4",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-D-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-D-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-D-deck-0",
        "x": 105.3,
        "y": 876.1,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-1",
        "x": 231.7,
        "y": 763.8,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-2",
        "x": 105.3,
        "y": 651.5,
        "w": 154.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-3",
        "x": 266.8,
        "y": 561.6,
        "w": 154.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-4",
        "x": 438.8,
        "y": 494.2,
        "w": 719.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-5",
        "x": 1158.3,
        "y": 494.2,
        "w": 638.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-deck-6",
        "x": 1088.1,
        "y": 710.4,
        "w": 344.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-0",
        "x": 1687.3,
        "y": 963.1,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-1",
        "x": 1661.8,
        "y": 937.9,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-2",
        "x": 1636.3,
        "y": 912.6,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-3",
        "x": 1610.7,
        "y": 887.3,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-4",
        "x": 1585.3,
        "y": 862.1,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-5",
        "x": 1559.7,
        "y": 836.8,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-6",
        "x": 1534.2,
        "y": 811.5,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-7",
        "x": 1508.7,
        "y": 786.2,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-8",
        "x": 1483.1,
        "y": 761.0,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-9",
        "x": 1457.6,
        "y": 735.7,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-D-stair-0-10",
        "x": 1432.1,
        "y": 710.4,
        "w": 34.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-D-chest-0",
        "kind": "chest",
        "x": 828.4,
        "y": 494.2,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-D-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Forest Cabin",
        "used": false,
        "locked": false,
        "targetStageIndex": 0,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-D-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Outer Camp",
        "used": false,
        "locked": false,
        "targetStageIndex": 2,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-D-door-2",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 494.2,
        "label": "Outer Camp",
        "used": false,
        "locked": false,
        "targetStageIndex": 2,
        "arriveX": 185.3,
        "arriveY": 494.2,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-D-shadow-0", "x": 44.9, "y": 988.4, "w": 294.8, "h": 216.2, "kind": "alcove"}, {"id": "sgf-D-shadow-1", "x": 1088.1, "y": 988.4, "w": 344.0, "h": 265.4, "kind": "alcove"}, {"id": "sgf-D-alcove-0", "x": 1670.8, "y": 988.4, "w": 119.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-D-grass-0", "x": 393.1, "y": 988.4, "w": 119.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-D-grass-1", "x": 1067.0, "y": 988.4, "w": 119.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-D-grass-2", "x": 1509.3, "y": 988.4, "w": 112.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-D-grass-3", "x": 702.0, "y": 494.2, "w": 105.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_archer", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 2,
    roomNumber: 3,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Outer Camp",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-A-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-1",
        "x": 0.0,
        "y": 494.2,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-2",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-3",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-4",
        "x": 1752.2,
        "y": 494.2,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-A-wall-5",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-A-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-A-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-A-deck-0",
        "x": 0.0,
        "y": 494.2,
        "w": 231.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-1",
        "x": 231.7,
        "y": 709.0,
        "w": 456.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-2",
        "x": 688.0,
        "y": 645.8,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-3",
        "x": 730.1,
        "y": 582.7,
        "w": 337.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-4",
        "x": 1067.0,
        "y": 645.8,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-5",
        "x": 1109.2,
        "y": 709.0,
        "w": 456.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-deck-6",
        "x": 1565.5,
        "y": 494.2,
        "w": 231.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-0",
        "x": 1547.9,
        "y": 965.1,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-1",
        "x": 1523.3,
        "y": 941.9,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-2",
        "x": 1498.8,
        "y": 918.6,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-3",
        "x": 1474.2,
        "y": 895.3,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-4",
        "x": 1449.6,
        "y": 872.0,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-5",
        "x": 1425.1,
        "y": 848.7,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-6",
        "x": 1400.5,
        "y": 825.4,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-7",
        "x": 1375.9,
        "y": 802.2,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-8",
        "x": 1351.4,
        "y": 778.9,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-9",
        "x": 1326.8,
        "y": 755.6,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-10",
        "x": 1302.2,
        "y": 732.3,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-A-stair-0-11",
        "x": 1277.6,
        "y": 709.0,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-A-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Forest Approach",
        "used": false,
        "locked": false,
        "targetStageIndex": 1,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-A-door-1",
        "kind": "exit_door",
        "x": 95.5,
        "y": 494.2,
        "label": "Forest Approach",
        "used": false,
        "locked": false,
        "targetStageIndex": 1,
        "arriveX": 1611.8,
        "arriveY": 494.2,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-A-door-2",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-A-door-3",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 494.2,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 185.3,
        "arriveY": 494.2,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-A-shadow-0", "x": 266.8, "y": 988.4, "w": 224.6, "h": 160.1, "kind": "alcove"}, {"id": "sgf-A-shadow-1", "x": 1193.4, "y": 988.4, "w": 224.6, "h": 160.1, "kind": "alcove"}, {"id": "sgf-A-shadow-2", "x": 730.1, "y": 645.8, "w": 337.0, "h": 49.1, "kind": "alcove"}, {"id": "sgf-A-alcove-0", "x": 898.6, "y": 988.4, "w": 126.4, "h": 161.5, "kind": "alcove"}, {"id": "sgf-A-alcove-1", "x": 1439.1, "y": 988.4, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-A-grass-0", "x": 575.6, "y": 988.4, "w": 105.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-A-grass-1", "x": 337.0, "y": 709.0, "w": 98.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-A-grass-2", "x": 1333.8, "y": 709.0, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-A-climb-0", "x": 119.3, "y": 494.2, "w": 112.3, "h": 494.2}, {"id": "sgf-A-climb-1", "x": 1551.4, "y": 494.2, "w": 112.3, "h": 494.2}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_archer", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 3,
    roomNumber: 4,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Inner Yard",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-B-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-1",
        "x": 0.0,
        "y": 494.2,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-2",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-3",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-4",
        "x": 1752.2,
        "y": 494.2,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-B-wall-5",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-B-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-B-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 120.7,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-B-ceil-1",
        "x": 300.5,
        "y": 0.0,
        "w": 1496.7,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-B-deck-0",
        "x": 0.0,
        "y": 494.2,
        "w": 435.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-1",
        "x": 491.4,
        "y": 421.2,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-2",
        "x": 610.7,
        "y": 351.0,
        "w": 77.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-3",
        "x": 684.5,
        "y": 308.9,
        "w": 372.1,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-4",
        "x": 1056.5,
        "y": 365.0,
        "w": 175.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-5",
        "x": 1235.5,
        "y": 435.2,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-6",
        "x": 1333.8,
        "y": 494.2,
        "w": 463.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-7",
        "x": 730.1,
        "y": 547.6,
        "w": 280.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-8",
        "x": 730.1,
        "y": 758.2,
        "w": 280.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-9",
        "x": 91.3,
        "y": 807.3,
        "w": 491.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-10",
        "x": 210.6,
        "y": 673.9,
        "w": 266.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-11",
        "x": 1024.9,
        "y": 709.0,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-12",
        "x": 1347.8,
        "y": 709.0,
        "w": 133.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-deck-13",
        "x": 1579.5,
        "y": 709.0,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-0",
        "x": 746.2,
        "y": 962.5,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-1",
        "x": 720.0,
        "y": 936.7,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-2",
        "x": 694.0,
        "y": 910.8,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-3",
        "x": 667.9,
        "y": 884.9,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-4",
        "x": 641.8,
        "y": 859.0,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-5",
        "x": 615.7,
        "y": 833.2,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-B-stair-0-6",
        "x": 589.7,
        "y": 807.3,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-B-chest-0",
        "kind": "chest",
        "x": 772.2,
        "y": 308.9,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-B-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Outer Camp",
        "used": false,
        "locked": false,
        "targetStageIndex": 2,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-B-door-1",
        "kind": "exit_door",
        "x": 95.5,
        "y": 494.2,
        "label": "Outer Camp",
        "used": false,
        "locked": false,
        "targetStageIndex": 2,
        "arriveX": 1611.8,
        "arriveY": 494.2,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-B-door-2",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Market",
        "used": false,
        "locked": false,
        "targetStageIndex": 4,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-B-door-3",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 494.2,
        "label": "Market",
        "used": false,
        "locked": false,
        "targetStageIndex": 4,
        "arriveX": 185.3,
        "arriveY": 494.2,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-B-door-4",
        "kind": "exit_door",
        "x": 210.6,
        "y": 61.8,
        "label": "Gate Tower",
        "used": false,
        "locked": false,
        "targetStageIndex": 11,
        "arriveX": 112.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-B-shadow-0", "x": 1010.9, "y": 988.4, "w": 744.1, "h": 272.4, "kind": "alcove"}, {"id": "sgf-B-shadow-1", "x": 1333.8, "y": 494.2, "w": 463.3, "h": 59.0, "kind": "alcove"}, {"id": "sgf-B-shadow-2", "x": 730.1, "y": 758.2, "w": 280.8, "h": 203.6, "kind": "alcove"}, {"id": "sgf-B-alcove-0", "x": 337.0, "y": 988.4, "w": 119.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-B-grass-0", "x": 1095.1, "y": 988.4, "w": 105.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-B-grass-1", "x": 266.8, "y": 807.3, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-B-climb-0", "x": 814.3, "y": 308.9, "w": 112.3, "h": 679.5}, {"id": "sgf-B-climb-1", "x": 154.4, "y": 0.0, "w": 112.3, "h": 494.2}],
    sceneMarkers: [{"kind": "lock", "x": 210.6, "y": 61.8, "w": 37.9, "h": 84.2}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_brute", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}, {"type": "goblin_archer", "x": 1179.4, "y": 988.4, "facing": -1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 4,
    roomNumber: 5,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Market",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-F-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-F-wall-1",
        "x": 0.0,
        "y": 494.2,
        "w": 44.9,
        "h": 314.5,
        "style": "stone"
      },
      {
        "id": "sgf-F-wall-2",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-F-wall-3",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-F-wall-4",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-F-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-F-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1454.5,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-F-ceil-1",
        "x": 1634.3,
        "y": 0.0,
        "w": 162.9,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-F-deck-0",
        "x": 0.0,
        "y": 494.2,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-1",
        "x": 161.5,
        "y": 519.5,
        "w": 505.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-2",
        "x": 631.8,
        "y": 435.2,
        "w": 182.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-3",
        "x": 828.4,
        "y": 393.1,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-4",
        "x": 1046.0,
        "y": 435.2,
        "w": 126.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-deck-5",
        "x": 1151.3,
        "y": 519.5,
        "w": 561.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-F-solid-1",
        "x": 1017.9,
        "y": 921.0,
        "w": 67.4,
        "h": 67.4,
        "style": "timber"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-F-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-F-door-1",
        "kind": "exit_door",
        "x": 95.5,
        "y": 494.2,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 1611.8,
        "arriveY": 494.2,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-F-door-2",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Slave Pens",
        "used": false,
        "locked": false,
        "targetStageIndex": 5,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-F-door-3",
        "kind": "exit_door",
        "x": 1544.4,
        "y": 61.8,
        "label": "Wall Walk",
        "used": false,
        "locked": false,
        "targetStageIndex": 12,
        "arriveX": 1439.1,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-F-shadow-1", "x": 702.0, "y": 988.4, "w": 280.8, "h": 110.9, "kind": "alcove"}, {"id": "sgf-F-shadow-2", "x": 631.8, "y": 435.2, "w": 540.5, "h": 105.3, "kind": "alcove"}, {"id": "sgf-F-alcove-0", "x": 105.3, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-F-grass-0", "x": 1193.4, "y": 519.5, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-F-climb-0", "x": 1488.2, "y": 0.0, "w": 112.3, "h": 988.4}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_skulker", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 5,
    roomNumber: 6,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Slave Pens",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-G-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-G-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-G-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-G-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-G-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1314.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-G-floor-1",
        "x": 1493.9,
        "y": 988.4,
        "w": 303.3,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-G-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1524.7,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-G-ceil-1",
        "x": 1704.5,
        "y": 0.0,
        "w": 92.7,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-G-hatch-0",
        "x": 1314.1,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-0",
        "x": 231.7,
        "y": 589.7,
        "w": 294.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-1",
        "x": 308.9,
        "y": 449.3,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-2",
        "x": 44.9,
        "y": 491.4,
        "w": 196.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-3",
        "x": 533.5,
        "y": 491.4,
        "w": 196.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-4",
        "x": 744.1,
        "y": 344.0,
        "w": 280.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-5",
        "x": 744.1,
        "y": 737.1,
        "w": 280.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-6",
        "x": 1123.2,
        "y": 344.0,
        "w": 393.1,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-deck-7",
        "x": 1314.1,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-0",
        "x": 908.2,
        "y": 963.5,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-1",
        "x": 882.8,
        "y": 938.6,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-2",
        "x": 857.3,
        "y": 913.7,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-3",
        "x": 831.9,
        "y": 888.7,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-4",
        "x": 806.5,
        "y": 863.8,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-5",
        "x": 781.0,
        "y": 838.9,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-6",
        "x": 755.5,
        "y": 814.0,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-7",
        "x": 730.1,
        "y": 789.0,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-8",
        "x": 704.7,
        "y": 764.1,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-9",
        "x": 679.2,
        "y": 739.2,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-10",
        "x": 653.7,
        "y": 714.3,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-11",
        "x": 628.3,
        "y": 689.4,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-12",
        "x": 602.9,
        "y": 664.4,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-13",
        "x": 577.4,
        "y": 639.5,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-14",
        "x": 551.9,
        "y": 614.6,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-G-stair-0-15",
        "x": 526.5,
        "y": 589.7,
        "w": 33.8,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-G-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Market",
        "used": false,
        "locked": false,
        "targetStageIndex": 4,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-G-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Forge",
        "used": false,
        "locked": false,
        "targetStageIndex": 6,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-G-door-2",
        "kind": "exit_door",
        "x": 1614.6,
        "y": 61.8,
        "label": "Mess Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 13,
        "arriveX": 1509.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-G-door-3",
        "kind": "exit_door",
        "x": 1404.0,
        "y": 988.4,
        "label": "Mine Tunnels",
        "used": false,
        "locked": false,
        "targetStageIndex": 19,
        "arriveX": 1509.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-G-shadow-0", "x": 245.7, "y": 988.4, "w": 273.8, "h": 384.7, "kind": "alcove"}, {"id": "sgf-G-shadow-1", "x": 744.1, "y": 344.0, "w": 280.8, "h": 63.2, "kind": "alcove"}, {"id": "sgf-G-shadow-2", "x": 1123.2, "y": 344.0, "w": 393.1, "h": 63.2, "kind": "alcove"}, {"id": "sgf-G-alcove-0", "x": 1207.4, "y": 988.4, "w": 119.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-G-alcove-1", "x": 393.1, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-G-grass-0", "x": 126.4, "y": 988.4, "w": 105.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-G-climb-0", "x": 828.4, "y": 344.0, "w": 112.3, "h": 644.4}, {"id": "sgf-G-climb-1", "x": 1558.4, "y": 0.0, "w": 112.3, "h": 988.4}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_jailer", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 6,
    roomNumber: 7,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Forge",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-H-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-H-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-H-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-H-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-H-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-H-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-H-deck-0",
        "x": 210.6,
        "y": 905.6,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-1",
        "x": 1635.7,
        "y": 905.6,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-2",
        "x": 301.9,
        "y": 807.3,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-3",
        "x": 491.4,
        "y": 695.0,
        "w": 182.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-4",
        "x": 652.9,
        "y": 624.8,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-5",
        "x": 726.6,
        "y": 554.6,
        "w": 372.1,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-6",
        "x": 1123.2,
        "y": 484.4,
        "w": 280.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-7",
        "x": 1305.7,
        "y": 688.0,
        "w": 231.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-8",
        "x": 1572.5,
        "y": 807.3,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-deck-9",
        "x": 1397.0,
        "y": 842.4,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-0",
        "x": 619.8,
        "y": 962.5,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-1",
        "x": 593.7,
        "y": 936.7,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-2",
        "x": 567.6,
        "y": 910.8,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-3",
        "x": 541.5,
        "y": 884.9,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-4",
        "x": 515.5,
        "y": 859.0,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-5",
        "x": 489.4,
        "y": 833.2,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-stair-0-6",
        "x": 463.3,
        "y": 807.3,
        "w": 34.5,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-H-solid-0",
        "x": 877.5,
        "y": 921.0,
        "w": 89.9,
        "h": 67.4,
        "style": "timber"
      },
      {
        "id": "sgf-H-solid-1",
        "x": 1123.2,
        "y": 921.0,
        "w": 67.4,
        "h": 67.4,
        "style": "timber"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-H-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Slave Pens",
        "used": false,
        "locked": false,
        "targetStageIndex": 5,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-H-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Kennels",
        "used": false,
        "locked": false,
        "targetStageIndex": 7,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-H-shadow-0", "x": 726.6, "y": 673.9, "w": 372.1, "h": 119.3, "kind": "alcove"}, {"id": "sgf-H-shadow-1", "x": 1123.2, "y": 484.4, "w": 280.8, "h": 63.2, "kind": "alcove"}, {"id": "sgf-H-alcove-0", "x": 1649.7, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-H-grass-0", "x": 505.4, "y": 695.0, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_bomber", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 7,
    roomNumber: 8,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Kennels",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-I-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-I-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-I-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-I-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-I-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1243.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-I-floor-1",
        "x": 1423.7,
        "y": 988.4,
        "w": 373.5,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-I-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1524.7,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-I-ceil-1",
        "x": 1704.5,
        "y": 0.0,
        "w": 92.7,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-I-hatch-0",
        "x": 1243.9,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-0",
        "x": 1243.9,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-1",
        "x": 105.3,
        "y": 905.6,
        "w": 105.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-2",
        "x": 1663.7,
        "y": 905.6,
        "w": 88.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-3",
        "x": 210.6,
        "y": 807.3,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-4",
        "x": 393.1,
        "y": 695.0,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-5",
        "x": 308.9,
        "y": 631.8,
        "w": 91.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-6",
        "x": 1333.8,
        "y": 631.8,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-7",
        "x": 70.2,
        "y": 561.6,
        "w": 547.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-8",
        "x": 617.8,
        "y": 393.1,
        "w": 533.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-9",
        "x": 547.6,
        "y": 477.4,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-10",
        "x": 1151.3,
        "y": 477.4,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-11",
        "x": 1151.3,
        "y": 561.6,
        "w": 603.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-12",
        "x": 1439.1,
        "y": 695.0,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-deck-13",
        "x": 1572.5,
        "y": 807.3,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-0",
        "x": 691.5,
        "y": 964.0,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-1",
        "x": 666.9,
        "y": 939.5,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-2",
        "x": 642.3,
        "y": 915.1,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-3",
        "x": 617.8,
        "y": 890.6,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-4",
        "x": 593.2,
        "y": 866.1,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-5",
        "x": 568.6,
        "y": 841.7,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-6",
        "x": 544.1,
        "y": 817.3,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-7",
        "x": 519.5,
        "y": 792.8,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-8",
        "x": 494.9,
        "y": 768.3,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-9",
        "x": 470.3,
        "y": 743.9,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-10",
        "x": 445.8,
        "y": 719.4,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-I-stair-0-11",
        "x": 421.2,
        "y": 695.0,
        "w": 33.0,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-I-chest-0",
        "kind": "chest",
        "x": 884.5,
        "y": 393.1,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-I-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Forge",
        "used": false,
        "locked": false,
        "targetStageIndex": 6,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-I-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Barracks",
        "used": false,
        "locked": false,
        "targetStageIndex": 8,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-I-door-2",
        "kind": "exit_door",
        "x": 1333.8,
        "y": 988.4,
        "label": "Warrens",
        "used": false,
        "locked": false,
        "targetStageIndex": 21,
        "arriveX": 1439.1,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-I-door-3",
        "kind": "exit_door",
        "x": 1614.6,
        "y": 61.8,
        "label": "Watchtower",
        "used": false,
        "locked": false,
        "targetStageIndex": 14,
        "arriveX": 1509.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-I-shadow-0", "x": 70.2, "y": 988.4, "w": 547.6, "h": 412.8, "kind": "alcove"}, {"id": "sgf-I-shadow-1", "x": 617.8, "y": 393.1, "w": 533.5, "h": 63.2, "kind": "alcove"}, {"id": "sgf-I-alcove-0", "x": 1670.8, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-I-alcove-1", "x": 912.6, "y": 988.4, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-I-grass-0", "x": 337.0, "y": 988.4, "w": 105.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-I-grass-1", "x": 1319.8, "y": 561.6, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-I-climb-0", "x": 1558.4, "y": 0.0, "w": 112.3, "h": 561.6}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_brute", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 8,
    roomNumber: 9,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Barracks",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-K-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-K-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-K-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-K-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-K-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-K-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-K-deck-0",
        "x": 44.9,
        "y": 388.9,
        "w": 643.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-K-deck-1",
        "x": 1097.2,
        "y": 464.0,
        "w": 655.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-K-deck-2",
        "x": 105.3,
        "y": 807.3,
        "w": 421.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-K-deck-3",
        "x": 596.7,
        "y": 807.3,
        "w": 351.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-K-solid-0",
        "x": 44.9,
        "y": 175.5,
        "w": 183.9,
        "h": 35.1,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-K-chest-0",
        "kind": "chest",
        "x": 112.3,
        "y": 388.9,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-K-chest-1",
        "kind": "chest",
        "x": 1484.0,
        "y": 464.0,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-K-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Kennels",
        "used": false,
        "locked": false,
        "targetStageIndex": 7,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-K-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Armory",
        "used": false,
        "locked": false,
        "targetStageIndex": 9,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-K-shadow-0", "x": 70.2, "y": 988.4, "w": 912.6, "h": 174.1, "kind": "alcove"}, {"id": "sgf-K-shadow-1", "x": 44.9, "y": 456.3, "w": 631.8, "h": 63.2, "kind": "alcove"}, {"id": "sgf-K-alcove-0", "x": 1017.9, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-K-climb-0", "x": 575.6, "y": 388.9, "w": 112.3, "h": 599.5}, {"id": "sgf-K-climb-1", "x": 1102.1, "y": 464.0, "w": 112.3, "h": 524.4}],
    sceneMarkers: [{"kind": "panel", "x": 183.9, "y": 210.6, "w": 44.9, "h": 178.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_archer", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 9,
    roomNumber: 10,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Armory",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-U-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-U-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-U-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-U-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-U-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-U-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-U-deck-0",
        "x": 44.9,
        "y": 388.9,
        "w": 150.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-1",
        "x": 44.9,
        "y": 464.0,
        "w": 643.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-2",
        "x": 1039.0,
        "y": 464.0,
        "w": 597.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-3",
        "x": 1647.6,
        "y": 388.9,
        "w": 104.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-4",
        "x": 210.6,
        "y": 807.3,
        "w": 280.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-deck-5",
        "x": 947.7,
        "y": 807.3,
        "w": 182.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-U-solid-0",
        "x": 1509.3,
        "y": 921.0,
        "w": 67.4,
        "h": 67.4,
        "style": "timber"
      },
      {
        "id": "sgf-U-solid-1",
        "x": 1576.7,
        "y": 853.6,
        "w": 67.4,
        "h": 134.8,
        "style": "timber"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-U-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Barracks",
        "used": false,
        "locked": false,
        "targetStageIndex": 8,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-U-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Ritual Grove",
        "used": false,
        "locked": false,
        "targetStageIndex": 10,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-U-shadow-0", "x": 210.6, "y": 988.4, "w": 280.8, "h": 174.1, "kind": "alcove"}, {"id": "sgf-U-shadow-1", "x": 44.9, "y": 460.5, "w": 643.0, "h": 67.4, "kind": "alcove"}, {"id": "sgf-U-alcove-0", "x": 49.1, "y": 988.4, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-U-alcove-1", "x": 1053.0, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-U-climb-0", "x": 610.7, "y": 464.0, "w": 112.3, "h": 524.4}, {"id": "sgf-U-climb-1", "x": 1642.7, "y": 388.9, "w": 112.3, "h": 599.5}],
    sceneMarkers: [{"kind": "key", "x": 1432.1, "y": 464.0, "w": 19.7, "h": 25.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_archer", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 10,
    roomNumber: 11,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Ritual Grove",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-J-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-J-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-J-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-J-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-J-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 717.4,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-J-ceil-1",
        "x": 897.2,
        "y": 0.0,
        "w": 900.0,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-J-deck-0",
        "x": 56.2,
        "y": 884.5,
        "w": 112.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-1",
        "x": 1614.6,
        "y": 905.6,
        "w": 112.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-2",
        "x": 1565.5,
        "y": 828.4,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-3",
        "x": 1333.8,
        "y": 596.7,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-4",
        "x": 393.1,
        "y": 582.7,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-5",
        "x": 912.6,
        "y": 519.5,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-6",
        "x": 140.4,
        "y": 772.2,
        "w": 161.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-7",
        "x": 266.8,
        "y": 659.9,
        "w": 112.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-8",
        "x": 351.0,
        "y": 498.4,
        "w": 203.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-9",
        "x": 554.6,
        "y": 561.6,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-10",
        "x": 744.1,
        "y": 603.7,
        "w": 238.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-11",
        "x": 807.3,
        "y": 435.2,
        "w": 112.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-12",
        "x": 982.8,
        "y": 561.6,
        "w": 182.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-13",
        "x": 1242.5,
        "y": 526.5,
        "w": 189.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-14",
        "x": 1425.1,
        "y": 751.1,
        "w": 119.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-deck-15",
        "x": 1432.1,
        "y": 659.9,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-0",
        "x": 507.8,
        "y": 964.4,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-1",
        "x": 482.1,
        "y": 940.4,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-2",
        "x": 456.3,
        "y": 916.3,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-3",
        "x": 430.5,
        "y": 892.3,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-4",
        "x": 404.8,
        "y": 868.3,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-5",
        "x": 379.1,
        "y": 844.3,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-6",
        "x": 353.3,
        "y": 820.2,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-7",
        "x": 327.6,
        "y": 796.2,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-J-stair-0-8",
        "x": 301.9,
        "y": 772.2,
        "w": 34.2,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-J-chest-0",
        "kind": "secret_cache",
        "x": 898.6,
        "y": 988.4,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-J-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Armory",
        "used": false,
        "locked": false,
        "targetStageIndex": 9,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-J-door-1",
        "kind": "exit_door",
        "x": 807.3,
        "y": 61.8,
        "label": "Chieftain Quarters",
        "used": false,
        "locked": false,
        "targetStageIndex": 17,
        "arriveX": 702.0,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-J-shadow-0", "x": 982.8, "y": 561.6, "w": 182.5, "h": 70.2, "kind": "alcove"}, {"id": "sgf-J-alcove-0", "x": 1670.8, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-J-grass-0", "x": 491.4, "y": 988.4, "w": 119.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-J-grass-1", "x": 1123.2, "y": 988.4, "w": 119.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-J-grass-2", "x": 175.5, "y": 772.2, "w": 105.3, "h": 60.4, "kind": "curtain"}, {"id": "sgf-J-grass-3", "x": 1256.6, "y": 526.5, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-J-climb-0", "x": 751.1, "y": 0.0, "w": 112.3, "h": 435.2}],
    sceneMarkers: [{"kind": "brazier", "x": 210.6, "y": 772.2, "w": 19.7, "h": 25.3}, {"kind": "brazier", "x": 1481.2, "y": 751.1, "w": 19.7, "h": 25.3}, {"kind": "brazier", "x": 863.5, "y": 603.7, "w": 19.7, "h": 25.3}, {"kind": "book", "x": 863.5, "y": 988.4, "w": 19.7, "h": 25.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_shaman", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_acolyte", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 11,
    roomNumber: 12,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Gate Tower",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-W-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-W-wall-1",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-W-wall-2",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-W-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 120.7,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-W-floor-1",
        "x": 300.5,
        "y": 988.4,
        "w": 1496.7,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-W-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-W-hatch-0",
        "x": 120.7,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-0",
        "x": 120.7,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-1",
        "x": 44.9,
        "y": 410.0,
        "w": 150.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-2",
        "x": 242.9,
        "y": 480.2,
        "w": 515.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-3",
        "x": 1062.1,
        "y": 480.2,
        "w": 527.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-4",
        "x": 1601.3,
        "y": 410.0,
        "w": 150.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-deck-5",
        "x": 652.9,
        "y": 866.3,
        "w": 91.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-W-solid-0",
        "x": 360.1,
        "y": 499.1,
        "w": 292.7,
        "h": 28.1,
        "style": "stone"
      },
      {
        "id": "sgf-W-solid-1",
        "x": 360.1,
        "y": 527.2,
        "w": 28.1,
        "h": 339.1,
        "style": "stone"
      },
      {
        "id": "sgf-W-solid-2",
        "x": 360.1,
        "y": 866.3,
        "w": 292.7,
        "h": 28.1,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-W-chest-0",
        "kind": "chest",
        "x": 505.4,
        "y": 866.3,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-W-door-0",
        "kind": "exit_door",
        "x": 210.6,
        "y": 988.4,
        "label": "Inner Yard",
        "used": false,
        "locked": false,
        "targetStageIndex": 3,
        "arriveX": 315.9,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-W-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Wall Walk",
        "used": false,
        "locked": false,
        "targetStageIndex": 12,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-W-shadow-0", "x": 44.9, "y": 501.2, "w": 150.9, "h": 84.2, "kind": "alcove"}, {"id": "sgf-W-shadow-1", "x": 1601.3, "y": 501.2, "w": 150.9, "h": 84.2, "kind": "alcove"}, {"id": "sgf-W-alcove-0", "x": 912.6, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-W-alcove-1", "x": 1649.7, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-W-climb-0", "x": 751.1, "y": 480.2, "w": 112.3, "h": 508.2}, {"id": "sgf-W-climb-1", "x": 1488.2, "y": 480.2, "w": 112.3, "h": 508.2}],
    sceneMarkers: [{"kind": "panel", "x": 624.8, "y": 527.2, "w": 28.1, "h": 339.1}, {"kind": "lock", "x": 210.6, "y": 988.4, "w": 37.9, "h": 84.2}, {"kind": "lever", "x": 421.2, "y": 480.2, "w": 19.7, "h": 25.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_archer", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 12,
    roomNumber: 13,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Wall Walk",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-E-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-E-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-E-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-E-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-E-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1454.5,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-E-floor-1",
        "x": 1634.3,
        "y": 988.4,
        "w": 162.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-E-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 808.7,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-E-ceil-1",
        "x": 988.4,
        "y": 0.0,
        "w": 808.7,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-E-hatch-0",
        "x": 1454.5,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-0",
        "x": 1454.5,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-1",
        "x": 44.9,
        "y": 659.9,
        "w": 666.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-2",
        "x": 712.5,
        "y": 547.6,
        "w": 372.1,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-3",
        "x": 828.4,
        "y": 449.3,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-deck-4",
        "x": 1084.6,
        "y": 659.9,
        "w": 666.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-0",
        "x": 70.2,
        "y": 963.1,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-1",
        "x": 96.1,
        "y": 937.9,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-2",
        "x": 122.0,
        "y": 912.6,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-3",
        "x": 148.0,
        "y": 887.3,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-4",
        "x": 173.9,
        "y": 862.1,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-5",
        "x": 199.8,
        "y": 836.8,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-6",
        "x": 225.7,
        "y": 811.5,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-7",
        "x": 251.7,
        "y": 786.2,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-8",
        "x": 277.6,
        "y": 761.0,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-9",
        "x": 303.5,
        "y": 735.7,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-10",
        "x": 329.4,
        "y": 710.4,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-11",
        "x": 355.4,
        "y": 685.2,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-stair-0-12",
        "x": 381.3,
        "y": 659.9,
        "w": 34.3,
        "h": 9.8,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-E-solid-0",
        "x": 491.4,
        "y": 921.0,
        "w": 67.4,
        "h": 67.4,
        "style": "timber"
      },
      {
        "id": "sgf-E-solid-1",
        "x": 912.6,
        "y": 921.0,
        "w": 67.4,
        "h": 67.4,
        "style": "timber"
      },
      {
        "id": "sgf-E-solid-2",
        "x": 1263.6,
        "y": 898.6,
        "w": 67.4,
        "h": 89.9,
        "style": "timber"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-E-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Gate Tower",
        "used": false,
        "locked": false,
        "targetStageIndex": 11,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-E-door-1",
        "kind": "exit_door",
        "x": 1544.4,
        "y": 988.4,
        "label": "Market",
        "used": false,
        "locked": false,
        "targetStageIndex": 4,
        "arriveX": 1649.7,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-E-door-2",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Mess Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 13,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-E-door-3",
        "kind": "exit_door",
        "x": 898.6,
        "y": 61.8,
        "label": "Rooftops",
        "used": false,
        "locked": false,
        "targetStageIndex": 18,
        "arriveX": 793.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-E-shadow-0", "x": 712.5, "y": 659.9, "w": 372.1, "h": 112.3, "kind": "alcove"}, {"id": "sgf-E-shadow-1", "x": 44.9, "y": 659.9, "w": 666.9, "h": 63.2, "kind": "alcove"}, {"id": "sgf-E-shadow-2", "x": 1084.6, "y": 659.9, "w": 666.9, "h": 63.2, "kind": "alcove"}, {"id": "sgf-E-alcove-0", "x": 1340.8, "y": 988.4, "w": 119.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-E-grass-0", "x": 1333.8, "y": 659.9, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-E-climb-0", "x": 1656.7, "y": 659.9, "w": 112.3, "h": 328.5}, {"id": "sgf-E-climb-1", "x": 842.4, "y": 0.0, "w": 112.3, "h": 449.3}],
    sceneMarkers: [{"kind": "book", "x": 898.6, "y": 988.4, "w": 19.7, "h": 25.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_archer", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 13,
    roomNumber: 14,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Mess Hall",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-X-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-X-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-X-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-X-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1524.7,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-X-floor-1",
        "x": 1704.5,
        "y": 988.4,
        "w": 92.7,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-X-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-X-hatch-0",
        "x": 1524.7,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-0",
        "x": 1524.7,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-1",
        "x": 1225.7,
        "y": 388.2,
        "w": 526.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-2",
        "x": 44.9,
        "y": 388.2,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-3",
        "x": 210.6,
        "y": 456.3,
        "w": 259.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-4",
        "x": 280.8,
        "y": 292.7,
        "w": 189.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-5",
        "x": 664.1,
        "y": 819.9,
        "w": 468.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-6",
        "x": 702.0,
        "y": 905.6,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-7",
        "x": 640.9,
        "y": 690.8,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-deck-8",
        "x": 744.1,
        "y": 758.2,
        "w": 105.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-X-solid-0",
        "x": 476.7,
        "y": 440.2,
        "w": 164.3,
        "h": 28.1,
        "style": "stone"
      },
      {
        "id": "sgf-X-solid-1",
        "x": 476.7,
        "y": 468.2,
        "w": 28.1,
        "h": 222.5,
        "style": "stone"
      },
      {
        "id": "sgf-X-solid-2",
        "x": 476.7,
        "y": 690.8,
        "w": 164.3,
        "h": 28.1,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-X-chest-0",
        "kind": "chest",
        "x": 554.6,
        "y": 690.8,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-X-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Wall Walk",
        "used": false,
        "locked": false,
        "targetStageIndex": 12,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-X-door-1",
        "kind": "exit_door",
        "x": 1614.6,
        "y": 988.4,
        "label": "Slave Pens",
        "used": false,
        "locked": false,
        "targetStageIndex": 5,
        "arriveX": 1684.8,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-X-shadow-0", "x": 664.1, "y": 988.4, "w": 468.2, "h": 160.1, "kind": "alcove"}, {"id": "sgf-X-shadow-1", "x": 1225.7, "y": 388.2, "w": 526.5, "h": 65.3, "kind": "alcove"}, {"id": "sgf-X-alcove-0", "x": 1649.7, "y": 988.4, "w": 98.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-X-climb-0", "x": 1207.4, "y": 388.2, "w": 112.3, "h": 600.2}, {"id": "sgf-X-climb-1", "x": 119.3, "y": 388.2, "w": 112.3, "h": 600.2}],
    sceneMarkers: [{"kind": "panel", "x": 612.8, "y": 468.2, "w": 28.1, "h": 222.5}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_bomber", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 14,
    roomNumber: 15,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Watchtower",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-Y-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-Y-wall-1",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-Y-wall-2",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Y-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1524.7,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Y-floor-1",
        "x": 1704.5,
        "y": 988.4,
        "w": 92.7,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Y-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-Y-hatch-0",
        "x": 1524.7,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-0",
        "x": 1524.7,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-1",
        "x": 44.9,
        "y": 643.7,
        "w": 150.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-2",
        "x": 44.9,
        "y": 392.4,
        "w": 150.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-3",
        "x": 1600.6,
        "y": 643.7,
        "w": 151.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-4",
        "x": 1600.6,
        "y": 392.4,
        "w": 151.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-5",
        "x": 582.0,
        "y": 632.5,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-6",
        "x": 603.7,
        "y": 709.0,
        "w": 126.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-7",
        "x": 666.9,
        "y": 793.3,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-deck-8",
        "x": 758.2,
        "y": 884.5,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Y-solid-0",
        "x": 359.4,
        "y": 304.7,
        "w": 222.5,
        "h": 28.1,
        "style": "stone"
      },
      {
        "id": "sgf-Y-solid-1",
        "x": 359.4,
        "y": 332.7,
        "w": 28.1,
        "h": 299.8,
        "style": "stone"
      },
      {
        "id": "sgf-Y-solid-2",
        "x": 359.4,
        "y": 632.5,
        "w": 222.5,
        "h": 28.1,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-Y-chest-0",
        "kind": "chest",
        "x": 456.3,
        "y": 632.5,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-Y-door-0",
        "kind": "exit_door",
        "x": 1614.6,
        "y": 988.4,
        "label": "Kennels",
        "used": false,
        "locked": false,
        "targetStageIndex": 7,
        "arriveX": 1684.8,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-Y-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-Y-shadow-0", "x": 44.9, "y": 988.4, "w": 150.9, "h": 337.7, "kind": "alcove"}, {"id": "sgf-Y-shadow-1", "x": 1600.6, "y": 988.4, "w": 151.6, "h": 337.7, "kind": "alcove"}, {"id": "sgf-Y-alcove-0", "x": 1263.6, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-Y-climb-0", "x": 84.2, "y": 643.7, "w": 112.3, "h": 344.7}, {"id": "sgf-Y-climb-1", "x": 49.1, "y": 392.4, "w": 112.3, "h": 251.3}, {"id": "sgf-Y-climb-2", "x": 1628.6, "y": 643.7, "w": 112.3, "h": 434.5}, {"id": "sgf-Y-climb-3", "x": 1642.7, "y": 392.4, "w": 112.3, "h": 251.3}],
    sceneMarkers: [{"kind": "panel", "x": 553.9, "y": 332.7, "w": 28.1, "h": 299.8}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_archer", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 15,
    roomNumber: 16,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Cage Hall",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-M-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-M-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-M-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 543.3,
        "style": "stone"
      },
      {
        "id": "sgf-M-wall-3",
        "x": 1752.2,
        "y": 723.1,
        "w": 44.9,
        "h": 85.6,
        "style": "stone"
      },
      {
        "id": "sgf-M-wall-4",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-M-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-M-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-M-deck-0",
        "x": 44.9,
        "y": 723.1,
        "w": 807.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-M-deck-1",
        "x": 947.7,
        "y": 723.1,
        "w": 807.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-M-deck-2",
        "x": 44.9,
        "y": 261.1,
        "w": 807.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-M-deck-3",
        "x": 947.7,
        "y": 261.1,
        "w": 807.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-0",
        "x": 70.2,
        "y": 964.3,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-1",
        "x": 95.8,
        "y": 940.2,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-2",
        "x": 121.2,
        "y": 916.0,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-3",
        "x": 146.8,
        "y": 891.9,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-4",
        "x": 172.3,
        "y": 867.8,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-5",
        "x": 197.8,
        "y": 843.7,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-6",
        "x": 223.4,
        "y": 819.6,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-7",
        "x": 248.9,
        "y": 795.4,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-8",
        "x": 274.4,
        "y": 771.3,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-9",
        "x": 300.0,
        "y": 747.2,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-M-stair-0-10",
        "x": 325.4,
        "y": 723.1,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-M-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Watchtower",
        "used": false,
        "locked": false,
        "targetStageIndex": 14,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-M-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Cage Upper",
        "used": false,
        "locked": false,
        "targetStageIndex": 16,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-M-door-2",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 723.1,
        "label": "Cage Upper",
        "used": false,
        "locked": false,
        "targetStageIndex": 16,
        "arriveX": 185.3,
        "arriveY": 723.1,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-M-passage-0",
        "kind": "exit_door",
        "x": 140.4,
        "y": 261.1,
        "label": "Rooftops",
        "used": false,
        "locked": false,
        "targetStageIndex": 18,
        "arriveX": 912.6,
        "arriveY": 308.9,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 36.5,
        "doorH": 117.9
      },
      {
        "id": "sgf-M-passage-1",
        "kind": "exit_door",
        "x": 1404.0,
        "y": 988.4,
        "label": "Root Tunnel",
        "used": false,
        "locked": false,
        "targetStageIndex": 22,
        "arriveX": 1404.0,
        "arriveY": 294.8,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 36.5,
        "doorH": 117.9
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-M-shadow-0", "x": 44.9, "y": 988.4, "w": 1705.9, "h": 258.3, "kind": "alcove"}, {"id": "sgf-M-shadow-1", "x": 44.9, "y": 261.1, "w": 1705.9, "h": 64.6, "kind": "alcove"}, {"id": "sgf-M-alcove-0", "x": 996.8, "y": 988.4, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-M-alcove-1", "x": 1193.4, "y": 723.1, "w": 112.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-M-climb-0", "x": 842.4, "y": 269.6, "w": 112.3, "h": 718.8}, {"id": "sgf-M-climb-1", "x": 1593.5, "y": 723.1, "w": 112.3, "h": 265.4}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_jailer", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 16,
    roomNumber: 17,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Cage Upper",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-N-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 543.3,
        "style": "stone"
      },
      {
        "id": "sgf-N-wall-1",
        "x": 0.0,
        "y": 723.1,
        "w": 44.9,
        "h": 85.6,
        "style": "stone"
      },
      {
        "id": "sgf-N-wall-2",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-N-wall-3",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-N-wall-4",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-N-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-N-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-N-deck-0",
        "x": 44.9,
        "y": 723.1,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-1",
        "x": 210.6,
        "y": 807.3,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-2",
        "x": 393.1,
        "y": 695.0,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-3",
        "x": 210.6,
        "y": 579.2,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-4",
        "x": 393.1,
        "y": 477.4,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-5",
        "x": 702.0,
        "y": 433.8,
        "w": 280.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-6",
        "x": 1017.9,
        "y": 497.0,
        "w": 161.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-deck-7",
        "x": 1193.4,
        "y": 615.0,
        "w": 182.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-0",
        "x": 472.4,
        "y": 962.5,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-1",
        "x": 446.3,
        "y": 936.7,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-2",
        "x": 420.2,
        "y": 910.8,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-3",
        "x": 394.1,
        "y": 884.9,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-4",
        "x": 368.1,
        "y": 859.0,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-5",
        "x": 341.9,
        "y": 833.2,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-N-stair-0-6",
        "x": 315.9,
        "y": 807.3,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-N-cage",
        "kind": "captive_cage",
        "x": 1509.3,
        "y": 933.7,
        "label": "Daughter's cage",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-N-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-N-door-1",
        "kind": "exit_door",
        "x": 95.5,
        "y": 723.1,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 1611.8,
        "arriveY": 723.1,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-N-door-2",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Chieftain Quarters",
        "used": false,
        "locked": false,
        "targetStageIndex": 17,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-N-shadow-0", "x": 702.0, "y": 518.1, "w": 280.8, "h": 84.2, "kind": "alcove"}, {"id": "sgf-N-shadow-1", "x": 210.6, "y": 582.7, "w": 393.1, "h": 63.2, "kind": "alcove"}, {"id": "sgf-N-alcove-0", "x": 912.6, "y": 988.4, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-N-alcove-1", "x": 1368.9, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-N-climb-0", "x": 996.8, "y": 497.0, "w": 112.3, "h": 491.4}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_jailer", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 17,
    roomNumber: 18,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Chieftain Quarters",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-CQ-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 717.4,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-floor-1",
        "x": 897.2,
        "y": 988.4,
        "w": 900.0,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-CQ-hatch-0",
        "x": 717.4,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-deck-0",
        "x": 717.4,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-deck-1",
        "x": 44.9,
        "y": 388.2,
        "w": 420.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-deck-2",
        "x": 1553.5,
        "y": 388.2,
        "w": 198.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-deck-3",
        "x": 535.6,
        "y": 877.5,
        "w": 772.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-CQ-solid-0",
        "x": 195.9,
        "y": 828.4,
        "w": 222.5,
        "h": 109.5,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-CQ-pickup-2097",
        "kind": "secret_cache",
        "x": 1472.1,
        "y": 582.7,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-CQ-chest-0",
        "kind": "chest",
        "x": 308.9,
        "y": 988.4,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-CQ-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Cage Upper",
        "used": false,
        "locked": false,
        "targetStageIndex": 16,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-CQ-door-1",
        "kind": "exit_door",
        "x": 807.3,
        "y": 988.4,
        "label": "Ritual Grove",
        "used": false,
        "locked": false,
        "targetStageIndex": 10,
        "arriveX": 912.6,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-CQ-shadow-0", "x": 535.6, "y": 988.4, "w": 772.2, "h": 103.9, "kind": "alcove"}, {"id": "sgf-CQ-shadow-1", "x": 44.9, "y": 388.2, "w": 420.5, "h": 65.3, "kind": "alcove"}, {"id": "sgf-CQ-alcove-0", "x": 210.6, "y": 988.4, "w": 196.6, "h": 161.5, "kind": "alcove"}, {"id": "sgf-CQ-alcove-1", "x": 1368.9, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-CQ-climb-0", "x": 365.0, "y": 388.2, "w": 112.3, "h": 600.2}, {"id": "sgf-CQ-climb-1", "x": 1656.7, "y": 388.2, "w": 112.3, "h": 600.2}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_brute", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_shaman", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 18,
    roomNumber: 19,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Rooftops",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-RT-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-RT-wall-1",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-RT-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 808.7,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-RT-floor-1",
        "x": 988.4,
        "y": 988.4,
        "w": 808.7,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-RT-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-RT-hatch-0",
        "x": 808.7,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-0",
        "x": 828.4,
        "y": 308.9,
        "w": 351.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-1",
        "x": 1298.7,
        "y": 884.5,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-2",
        "x": 1439.1,
        "y": 786.2,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-3",
        "x": 1298.7,
        "y": 688.0,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-4",
        "x": 1404.0,
        "y": 617.8,
        "w": 112.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-5",
        "x": 1149.2,
        "y": 550.4,
        "w": 119.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-6",
        "x": 1291.7,
        "y": 463.3,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-7",
        "x": 1193.4,
        "y": 386.1,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-8",
        "x": 280.8,
        "y": 877.5,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-9",
        "x": 421.2,
        "y": 786.2,
        "w": 126.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-deck-10",
        "x": 266.8,
        "y": 688.0,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-RT-solid-0",
        "x": 917.5,
        "y": 435.2,
        "w": 231.7,
        "h": 28.1,
        "style": "stone"
      },
      {
        "id": "sgf-RT-solid-1",
        "x": 917.5,
        "y": 463.3,
        "w": 28.1,
        "h": 108.1,
        "style": "stone"
      },
      {
        "id": "sgf-RT-solid-2",
        "x": 945.6,
        "y": 550.4,
        "w": 203.6,
        "h": 21.1,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-RT-chest-0",
        "kind": "chest",
        "x": 1031.9,
        "y": 550.4,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-RT-door-0",
        "kind": "exit_door",
        "x": 898.6,
        "y": 988.4,
        "label": "Wall Walk",
        "used": false,
        "locked": false,
        "targetStageIndex": 12,
        "arriveX": 1003.9,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-RT-passage-0",
        "kind": "exit_door",
        "x": 912.6,
        "y": 308.9,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 140.4,
        "arriveY": 261.1,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 36.5,
        "doorH": 117.9
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-RT-shadow-0", "x": 828.4, "y": 400.1, "w": 351.0, "h": 84.2, "kind": "alcove"}, {"id": "sgf-RT-alcove-0", "x": 702.0, "y": 988.4, "w": 98.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-RT-alcove-1", "x": 1649.7, "y": 988.4, "w": 98.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [],
    sceneMarkers: [{"kind": "panel", "x": 1121.1, "y": 463.3, "w": 28.1, "h": 87.0}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_archer", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_skulker", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 19,
    roomNumber: 20,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Mine Tunnels",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-R-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-R-wall-1",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-R-wall-2",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-R-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 190.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-R-floor-1",
        "x": 370.7,
        "y": 988.4,
        "w": 1426.5,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-R-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1314.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-R-ceil-1",
        "x": 1493.9,
        "y": 0.0,
        "w": 303.3,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-R-hatch-0",
        "x": 190.9,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-0",
        "x": 190.9,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-1",
        "x": 44.9,
        "y": 814.3,
        "w": 1569.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-2",
        "x": 449.3,
        "y": 593.2,
        "w": 1305.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-3",
        "x": 44.9,
        "y": 421.2,
        "w": 393.1,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-4",
        "x": 793.3,
        "y": 294.8,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-deck-5",
        "x": 393.1,
        "y": 702.0,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-0",
        "x": 84.2,
        "y": 963.6,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-1",
        "x": 110.3,
        "y": 938.6,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-2",
        "x": 136.4,
        "y": 913.8,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-3",
        "x": 162.4,
        "y": 888.9,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-4",
        "x": 188.6,
        "y": 864.1,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-5",
        "x": 214.6,
        "y": 839.2,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-R-stair-0-6",
        "x": 240.7,
        "y": 814.3,
        "w": 34.5,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-R-chest-0",
        "kind": "chest",
        "x": 1712.9,
        "y": 988.4,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-R-door-0",
        "kind": "exit_door",
        "x": 1404.0,
        "y": 61.8,
        "label": "Slave Pens",
        "used": false,
        "locked": false,
        "targetStageIndex": 5,
        "arriveX": 1298.7,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-R-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Bone Shrine",
        "used": false,
        "locked": false,
        "targetStageIndex": 20,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-R-door-2",
        "kind": "exit_door",
        "x": 280.8,
        "y": 988.4,
        "label": "Spider Lair",
        "used": false,
        "locked": false,
        "targetStageIndex": 25,
        "arriveX": 386.1,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-R-shadow-0", "x": 44.9, "y": 421.2, "w": 393.1, "h": 63.2, "kind": "alcove"}, {"id": "sgf-R-alcove-0", "x": 210.6, "y": 814.3, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-R-alcove-1", "x": 1333.8, "y": 593.2, "w": 112.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-R-climb-0", "x": 1347.8, "y": 0.0, "w": 112.3, "h": 988.4}, {"id": "sgf-R-climb-1", "x": 365.0, "y": 421.2, "w": 112.3, "h": 280.8}, {"id": "sgf-R-climb-2", "x": 821.3, "y": 294.8, "w": 112.3, "h": 298.4}],
    sceneMarkers: [{"kind": "panel", "x": 1614.6, "y": 856.4, "w": 89.9, "h": 132.0}, {"kind": "book", "x": 877.5, "y": 988.4, "w": 19.7, "h": 25.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_bomber", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 20,
    roomNumber: 21,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Bone Shrine",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-Q-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-Q-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Q-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-Q-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Q-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 331.3,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Q-floor-1",
        "x": 511.1,
        "y": 988.4,
        "w": 1286.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Q-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-Q-hatch-0",
        "x": 331.3,
        "y": 988.4,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-0",
        "x": 331.3,
        "y": 1078.3,
        "w": 179.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-1",
        "x": 105.3,
        "y": 807.3,
        "w": 154.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-2",
        "x": 231.7,
        "y": 688.0,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-3",
        "x": 702.0,
        "y": 912.6,
        "w": 105.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-4",
        "x": 807.3,
        "y": 842.4,
        "w": 449.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-5",
        "x": 877.5,
        "y": 744.1,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-6",
        "x": 961.7,
        "y": 631.8,
        "w": 196.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-7",
        "x": 1123.2,
        "y": 631.8,
        "w": 175.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-8",
        "x": 1502.3,
        "y": 533.5,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-deck-9",
        "x": 1544.4,
        "y": 877.5,
        "w": 161.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-0",
        "x": 666.9,
        "y": 964.1,
        "w": 33.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-1",
        "x": 691.5,
        "y": 939.8,
        "w": 33.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-2",
        "x": 716.0,
        "y": 915.4,
        "w": 33.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-3",
        "x": 740.6,
        "y": 891.0,
        "w": 33.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-4",
        "x": 765.2,
        "y": 866.8,
        "w": 33.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Q-stair-0-5",
        "x": 789.8,
        "y": 842.4,
        "w": 33.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-Q-chest-0",
        "kind": "chest",
        "x": 1635.7,
        "y": 877.5,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-Q-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Mine Tunnels",
        "used": false,
        "locked": false,
        "targetStageIndex": 19,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-Q-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Warrens",
        "used": false,
        "locked": false,
        "targetStageIndex": 21,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-Q-door-2",
        "kind": "exit_door",
        "x": 421.2,
        "y": 988.4,
        "label": "Great Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 26,
        "arriveX": 526.5,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-Q-shadow-0", "x": 1502.3, "y": 533.5, "w": 210.6, "h": 63.2, "kind": "alcove"}, {"id": "sgf-Q-alcove-0", "x": 210.6, "y": 988.4, "w": 119.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-Q-alcove-1", "x": 1263.6, "y": 988.4, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-Q-grass-0", "x": 1017.9, "y": 842.4, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-Q-climb-0", "x": 1516.3, "y": 533.5, "w": 112.3, "h": 454.9}],
    sceneMarkers: [{"kind": "lock", "x": 421.2, "y": 988.4, "w": 37.9, "h": 84.2}, {"kind": "book", "x": 1193.4, "y": 988.4, "w": 19.7, "h": 25.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_shaman", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_acolyte", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 21,
    roomNumber: 22,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Warrens",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-C-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-C-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-C-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-C-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-C-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-C-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1243.9,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-C-ceil-1",
        "x": 1423.7,
        "y": 0.0,
        "w": 373.5,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-C-deck-0",
        "x": 44.9,
        "y": 730.1,
        "w": 1670.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-1",
        "x": 294.8,
        "y": 554.6,
        "w": 351.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-2",
        "x": 673.9,
        "y": 582.7,
        "w": 393.1,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-3",
        "x": 1095.1,
        "y": 554.6,
        "w": 196.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-4",
        "x": 1432.1,
        "y": 688.0,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-deck-5",
        "x": 105.3,
        "y": 631.8,
        "w": 126.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-0",
        "x": 606.2,
        "y": 964.9,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-1",
        "x": 580.8,
        "y": 941.5,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-2",
        "x": 555.2,
        "y": 917.9,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-3",
        "x": 529.7,
        "y": 894.5,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-4",
        "x": 504.2,
        "y": 871.0,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-5",
        "x": 478.6,
        "y": 847.5,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-6",
        "x": 453.1,
        "y": 824.0,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-7",
        "x": 427.6,
        "y": 800.6,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-8",
        "x": 402.0,
        "y": 777.0,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-9",
        "x": 376.6,
        "y": 753.6,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-C-stair-0-10",
        "x": 351.0,
        "y": 730.1,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-C-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Bone Shrine",
        "used": false,
        "locked": false,
        "targetStageIndex": 20,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-C-door-1",
        "kind": "exit_door",
        "x": 1333.8,
        "y": 61.8,
        "label": "Kennels",
        "used": false,
        "locked": false,
        "targetStageIndex": 7,
        "arriveX": 1228.5,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-C-door-2",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Root Tunnel",
        "used": false,
        "locked": false,
        "targetStageIndex": 22,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-C-shadow-0", "x": 44.9, "y": 988.4, "w": 1684.8, "h": 244.3, "kind": "alcove"}, {"id": "sgf-C-shadow-1", "x": 294.8, "y": 554.6, "w": 351.0, "h": 63.2, "kind": "alcove"}, {"id": "sgf-C-alcove-0", "x": 1649.7, "y": 730.1, "w": 105.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-C-alcove-1", "x": 294.8, "y": 988.4, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-C-grass-0", "x": 702.0, "y": 582.7, "w": 105.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-C-climb-0", "x": 1277.6, "y": 0.0, "w": 112.3, "h": 988.4}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_skulker", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 22,
    roomNumber: 23,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Root Tunnel",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-O-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-O-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-O-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-O-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-O-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-O-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-O-deck-0",
        "x": 210.6,
        "y": 905.6,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-1",
        "x": 1544.4,
        "y": 905.6,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-2",
        "x": 44.9,
        "y": 814.3,
        "w": 516.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-3",
        "x": 1053.0,
        "y": 814.3,
        "w": 699.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-4",
        "x": 44.9,
        "y": 435.2,
        "w": 393.1,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-5",
        "x": 631.8,
        "y": 723.1,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-6",
        "x": 688.0,
        "y": 631.8,
        "w": 224.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-7",
        "x": 1158.3,
        "y": 617.8,
        "w": 280.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-8",
        "x": 1467.2,
        "y": 723.1,
        "w": 175.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-deck-9",
        "x": 1319.8,
        "y": 294.8,
        "w": 168.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-O-solid-0",
        "x": 561.6,
        "y": 814.3,
        "w": 491.4,
        "h": 123.6,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-O-chest-0",
        "kind": "chest",
        "x": 870.5,
        "y": 631.8,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-O-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Warrens",
        "used": false,
        "locked": false,
        "targetStageIndex": 21,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-O-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Cistern",
        "used": false,
        "locked": false,
        "targetStageIndex": 23,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-O-passage-0",
        "kind": "exit_door",
        "x": 1404.0,
        "y": 294.8,
        "label": "Cage Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 15,
        "arriveX": 1404.0,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 36.5,
        "doorH": 117.9
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-O-shadow-0", "x": 561.6, "y": 988.4, "w": 491.4, "h": 50.5, "kind": "alcove"}, {"id": "sgf-O-shadow-1", "x": 44.9, "y": 435.2, "w": 393.1, "h": 63.2, "kind": "alcove"}, {"id": "sgf-O-alcove-0", "x": 1614.6, "y": 988.4, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-O-grass-0", "x": 702.0, "y": 631.8, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-O-climb-0", "x": 301.9, "y": 351.0, "w": 112.3, "h": 463.3}, {"id": "sgf-O-climb-1", "x": 1347.8, "y": 294.8, "w": 112.3, "h": 519.5}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_skulker", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 23,
    roomNumber: 24,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Cistern",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-P-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-P-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-P-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-P-wall-3",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-P-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-P-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-P-deck-0",
        "x": 44.9,
        "y": 540.5,
        "w": 617.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-1",
        "x": 491.4,
        "y": 807.3,
        "w": 182.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-2",
        "x": 673.9,
        "y": 702.0,
        "w": 126.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-3",
        "x": 772.2,
        "y": 807.3,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-4",
        "x": 1095.1,
        "y": 807.3,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-5",
        "x": 1404.0,
        "y": 912.6,
        "w": 294.8,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-6",
        "x": 688.0,
        "y": 449.3,
        "w": 175.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-7",
        "x": 877.5,
        "y": 358.0,
        "w": 252.7,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-8",
        "x": 1095.1,
        "y": 533.5,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-P-deck-9",
        "x": 1291.7,
        "y": 589.7,
        "w": 463.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-P-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Root Tunnel",
        "used": false,
        "locked": false,
        "targetStageIndex": 22,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      },
      {
        "id": "sgf-P-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Flooded Sewer",
        "used": false,
        "locked": false,
        "targetStageIndex": 24,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-P-shadow-0", "x": 877.5, "y": 365.0, "w": 252.7, "h": 70.2, "kind": "alcove"}, {"id": "sgf-P-shadow-1", "x": 1291.7, "y": 589.7, "w": 463.3, "h": 63.2, "kind": "alcove"}, {"id": "sgf-P-alcove-0", "x": 105.3, "y": 540.5, "w": 112.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-P-grass-0", "x": 912.6, "y": 358.0, "w": 98.3, "h": 60.4, "kind": "curtain"}],
    climbVolumes: [{"id": "sgf-P-climb-0", "x": 308.9, "y": 540.5, "w": 112.3, "h": 447.9}, {"id": "sgf-P-climb-1", "x": 1614.6, "y": 589.7, "w": 112.3, "h": 322.9}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 24,
    roomNumber: 25,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Flooded Sewer",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-Z-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-Z-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Z-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-Z-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-Z-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-Z-deck-0",
        "x": 44.9,
        "y": 437.3,
        "w": 646.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-1",
        "x": 491.4,
        "y": 807.3,
        "w": 175.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-2",
        "x": 351.0,
        "y": 702.0,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-3",
        "x": 526.5,
        "y": 603.7,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-4",
        "x": 365.0,
        "y": 519.5,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-5",
        "x": 702.0,
        "y": 786.2,
        "w": 154.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-6",
        "x": 912.6,
        "y": 772.2,
        "w": 175.5,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-7",
        "x": 1116.9,
        "y": 765.9,
        "w": 635.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-deck-8",
        "x": 1239.0,
        "y": 473.9,
        "w": 513.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-0",
        "x": 210.6,
        "y": 971.9,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-1",
        "x": 236.2,
        "y": 955.5,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-2",
        "x": 261.6,
        "y": 939.0,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-3",
        "x": 287.2,
        "y": 922.6,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-4",
        "x": 312.7,
        "y": 906.1,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-5",
        "x": 338.2,
        "y": 889.6,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-6",
        "x": 363.8,
        "y": 873.1,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-7",
        "x": 389.3,
        "y": 856.7,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-8",
        "x": 414.8,
        "y": 840.2,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-9",
        "x": 440.4,
        "y": 823.8,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      },
      {
        "id": "sgf-Z-stair-0-10",
        "x": 465.8,
        "y": 807.3,
        "w": 34.0,
        "h": 9.8,
        "style": "stone",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-Z-chest-0",
        "kind": "chest",
        "x": 1614.6,
        "y": 988.4,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-Z-chest-1",
        "kind": "chest",
        "x": 1684.8,
        "y": 473.9,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-Z-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Cistern",
        "used": false,
        "locked": false,
        "targetStageIndex": 23,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-Z-shadow-0", "x": 44.9, "y": 505.4, "w": 646.5, "h": 63.2, "kind": "alcove"}, {"id": "sgf-Z-alcove-0", "x": 56.2, "y": 988.4, "w": 105.3, "h": 161.5, "kind": "alcove"}, {"id": "sgf-Z-alcove-1", "x": 210.6, "y": 988.4, "w": 98.3, "h": 161.5, "kind": "alcove"}],
    climbVolumes: [],
    sceneMarkers: [{"kind": "lever", "x": 1333.8, "y": 765.9, "w": 19.7, "h": 25.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_skulker", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 25,
    roomNumber: 26,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Spider Lair",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-T-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-T-wall-1",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-T-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-T-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 190.9,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-T-ceil-1",
        "x": 370.7,
        "y": 0.0,
        "w": 1426.5,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-T-deck-0",
        "x": 44.9,
        "y": 602.3,
        "w": 381.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-1",
        "x": 1359.8,
        "y": 619.2,
        "w": 392.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-2",
        "x": 881.0,
        "y": 518.8,
        "w": 490.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-3",
        "x": 435.2,
        "y": 884.5,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-4",
        "x": 266.8,
        "y": 786.2,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-5",
        "x": 84.2,
        "y": 695.0,
        "w": 154.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-6",
        "x": 1228.5,
        "y": 884.5,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-7",
        "x": 1404.0,
        "y": 786.2,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-T-deck-8",
        "x": 1579.5,
        "y": 702.0,
        "w": 140.4,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-T-chest-0",
        "kind": "chest",
        "x": 1670.8,
        "y": 619.2,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-T-door-0",
        "kind": "exit_door",
        "x": 280.8,
        "y": 61.8,
        "label": "Mine Tunnels",
        "used": false,
        "locked": false,
        "targetStageIndex": 19,
        "arriveX": 175.5,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      }
    ] as Interactable[],
    hidingSpots: [],
    climbVolumes: [{"id": "sgf-T-climb-0", "x": 224.6, "y": 0.0, "w": 112.3, "h": 602.3}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_skulker", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_brute", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 26,
    roomNumber: 27,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Great Hall",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-L-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-L-wall-1",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-L-wall-2",
        "x": 1752.2,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-L-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-L-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 331.3,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-L-ceil-1",
        "x": 511.1,
        "y": 0.0,
        "w": 1286.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-L-deck-0",
        "x": 210.6,
        "y": 807.3,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-1",
        "x": 1375.9,
        "y": 807.3,
        "w": 210.6,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-2",
        "x": 737.1,
        "y": 645.8,
        "w": 322.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-3",
        "x": 294.8,
        "y": 905.6,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-4",
        "x": 1418.0,
        "y": 905.6,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-5",
        "x": 491.4,
        "y": 905.6,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-6",
        "x": 617.8,
        "y": 814.3,
        "w": 105.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-7",
        "x": 666.9,
        "y": 730.1,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-8",
        "x": 1207.4,
        "y": 905.6,
        "w": 98.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-9",
        "x": 1074.1,
        "y": 814.3,
        "w": 105.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-L-deck-10",
        "x": 1046.0,
        "y": 730.1,
        "w": 84.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-L-door-0",
        "kind": "exit_door",
        "x": 421.2,
        "y": 61.8,
        "label": "Bone Shrine",
        "used": false,
        "locked": false,
        "targetStageIndex": 20,
        "arriveX": 315.9,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 98.3,
        "doorH": 25.3
      },
      {
        "id": "sgf-L-door-1",
        "kind": "exit_door",
        "x": 1701.6,
        "y": 988.4,
        "label": "Treasury Vault",
        "used": false,
        "locked": false,
        "targetStageIndex": 27,
        "arriveX": 185.3,
        "arriveY": 988.4,
        "arriveFacing": 1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [],
    climbVolumes: [{"id": "sgf-L-climb-0", "x": 365.0, "y": 0.0, "w": 112.3, "h": 807.3}],
    sceneMarkers: [],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_brute", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_grunt", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
  },
  {
    index: 27,
    roomNumber: 28,
    raidId: 'secret_goblin_fortress',
    environment: 'secret_goblin',
    isTraversalRoom: true,
    name: "Treasury Vault",
    bossName: '',
    worldWidth: 1797.1,
    worldHeight: 1123.2,
    floorY: 988.4,
    spawnX: 337.0,
    spawnY: 988.4,
    bossZoneStartX: 1797.1,
    theme: THEME,
    platforms: [
      {
        "id": "sgf-V-wall-0",
        "x": 0.0,
        "y": 0.0,
        "w": 44.9,
        "h": 808.7,
        "style": "stone"
      },
      {
        "id": "sgf-V-wall-1",
        "x": 0.0,
        "y": 988.4,
        "w": 44.9,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-V-wall-2",
        "x": 1752.2,
        "y": 0.0,
        "w": 44.9,
        "h": 1123.2,
        "style": "stone"
      },
      {
        "id": "sgf-V-floor-0",
        "x": 0.0,
        "y": 988.4,
        "w": 1797.1,
        "h": 134.8,
        "style": "stone"
      },
      {
        "id": "sgf-V-ceil-0",
        "x": 0.0,
        "y": 0.0,
        "w": 1797.1,
        "h": 44.9,
        "style": "stone"
      },
      {
        "id": "sgf-V-deck-0",
        "x": 44.9,
        "y": 388.9,
        "w": 256.2,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-deck-1",
        "x": 301.2,
        "y": 462.6,
        "w": 410.0,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-deck-2",
        "x": 1062.1,
        "y": 462.6,
        "w": 468.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-deck-3",
        "x": 1589.3,
        "y": 388.9,
        "w": 162.9,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-deck-4",
        "x": 563.7,
        "y": 912.6,
        "w": 112.3,
        "h": 11.2,
        "style": "timber",
        "oneWay": true
      },
      {
        "id": "sgf-V-solid-0",
        "x": 301.2,
        "y": 557.4,
        "w": 262.5,
        "h": 28.1,
        "style": "stone"
      },
      {
        "id": "sgf-V-solid-1",
        "x": 273.1,
        "y": 585.5,
        "w": 28.1,
        "h": 320.8,
        "style": "stone"
      },
      {
        "id": "sgf-V-solid-2",
        "x": 301.2,
        "y": 878.2,
        "w": 262.5,
        "h": 28.1,
        "style": "stone"
      }
    ] as Platform[],
    torches: [],
    interactables: [
      {
        "id": "sgf-V-pickup-2014",
        "kind": "secret_cache",
        "x": 1413.8,
        "y": 329.9,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-0",
        "kind": "chest",
        "x": 421.2,
        "y": 878.2,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-1",
        "kind": "chest",
        "x": 140.4,
        "y": 388.9,
        "label": "Chest",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-2",
        "kind": "secret_cache",
        "x": 800.3,
        "y": 988.4,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-3",
        "kind": "secret_cache",
        "x": 905.6,
        "y": 988.4,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-chest-4",
        "kind": "secret_cache",
        "x": 1010.9,
        "y": 988.4,
        "label": "Secret cache",
        "used": false,
        "locked": false,
        "inert": true
      },
      {
        "id": "sgf-V-door-0",
        "kind": "exit_door",
        "x": 95.5,
        "y": 988.4,
        "label": "Great Hall",
        "used": false,
        "locked": false,
        "targetStageIndex": 26,
        "arriveX": 1611.8,
        "arriveY": 988.4,
        "arriveFacing": -1,
        "fortressDoor": true,
        "doorW": 39.3,
        "doorH": 179.7
      }
    ] as Interactable[],
    hidingSpots: [{"id": "sgf-V-shadow-0", "x": 44.9, "y": 480.2, "w": 256.2, "h": 84.2, "kind": "alcove"}],
    climbVolumes: [{"id": "sgf-V-climb-0", "x": 119.3, "y": 463.3, "w": 112.3, "h": 525.1}, {"id": "sgf-V-climb-1", "x": 1593.5, "y": 388.9, "w": 112.3, "h": 599.5}],
    sceneMarkers: [{"kind": "panel", "x": 535.6, "y": 585.5, "w": 28.1, "h": 292.7}, {"kind": "lever", "x": 744.1, "y": 988.4, "w": 19.7, "h": 25.3}, {"kind": "lever", "x": 901.4, "y": 988.4, "w": 19.7, "h": 25.3}, {"kind": "lever", "x": 1060.0, "y": 988.4, "w": 19.7, "h": 25.3}],
    createEnemies: (m = 1, f = 0) => buildEnemies([{"type": "goblin_grunt", "x": 449.3, "y": 988.4, "facing": -1, "patrolRadius": 77.2}, {"type": "goblin_archer", "x": 814.3, "y": 988.4, "facing": 1, "patrolRadius": 77.2}] as EnemySpawn[], 0, m, f),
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


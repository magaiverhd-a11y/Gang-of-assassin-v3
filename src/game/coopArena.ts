import type { CoopDifficultyInfo, StageDef } from './types';

export const COOP_SLOT_COLORS = ['#38bdf8', '#f59e0b', '#c084fc', '#34d399'] as const;

export function getCoopSlotColor(slotIndex: number): string {
  return COOP_SLOT_COLORS[Math.max(0, slotIndex) % COOP_SLOT_COLORS.length];
}

export function getCoopDifficulty(partySize: number): CoopDifficultyInfo {
  const n = Math.max(1, Math.min(4, Math.round(partySize)));
  if (n <= 1) {
    return {
      partySize: 1,
      enemyHpMult: 1.0,
      extraEnemyPct: 0,
      enemyPaceMult: 1.0,
      rewardBonusPct: 0,
      label: 'Solo · 1.0x HP',
    };
  }
  if (n === 2) {
    return {
      partySize: 2,
      enemyHpMult: 1.65,
      extraEnemyPct: 25,
      enemyPaceMult: 1.08,
      rewardBonusPct: 25,
      label: '2P Co-Op · 1.65x HP · +25% Foes',
    };
  }
  if (n === 3) {
    return {
      partySize: 3,
      enemyHpMult: 2.35,
      extraEnemyPct: 50,
      enemyPaceMult: 1.15,
      rewardBonusPct: 50,
      label: '3P Co-Op · 2.35x HP · +50% Foes',
    };
  }
  return {
    partySize: 4,
    enemyHpMult: 3.1,
    extraEnemyPct: 75,
    enemyPaceMult: 1.22,
    rewardBonusPct: 75,
    label: '4P Co-Op · 3.10x HP · +75% Foes',
  };
}

/** Symmetrical Gothic Colosseum Arena where co-op raiders battle for the Raid Boss Relic. */
export function createColosseumArenaStage(raidName: string): StageDef {
  const floorY = 560;
  const worldWidth = 1560;
  const worldHeight = 760;
  return {
    index: 99,
    name: `Colosseum Showdown · ${raidName}`,
    roomNumber: 5,
    environment: 'castle',
    worldWidth,
    worldHeight,
    floorY,
    bossZoneStartX: worldWidth + 500,
    bossName: 'Arena Showdown',
    isCamp: false,
    isBigBossRoom: false,
    theme: {
      skyTop: '#160912',
      skyBottom: '#351020',
      moonColor: '#fde68a',
      parallaxColor: '#240d1a',
      archColor: '#43182b',
      windowColor: '#f59e0b',
      stoneFill: '#1a1219',
      stoneTop: '#d97706',
      bossFloorTop: '#ef4444',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: -300, w: 72, h: 1100, oneWay: false },
      { id: 'wall-right', x: worldWidth - 32, y: -300, w: 72, h: 1100, oneWay: false },
      { id: 'arena-floor', x: 0, y: floorY, w: worldWidth, h: 240, oneWay: false },
      // Symmetrical battle platforms
      { id: 'arena-left-low', x: 180, y: floorY - 122, w: 250, h: 18, oneWay: true },
      { id: 'arena-right-low', x: worldWidth - 430, y: floorY - 122, w: 250, h: 18, oneWay: true },
      { id: 'arena-center-dais', x: worldWidth / 2 - 190, y: floorY - 210, w: 380, h: 18, oneWay: true },
      { id: 'arena-left-high', x: 350, y: floorY - 275, w: 170, h: 16, oneWay: true },
      { id: 'arena-right-high', x: worldWidth - 520, y: floorY - 275, w: 170, h: 16, oneWay: true },
    ],
    torches: [
      { x: 140, y: floorY - 140, phase: 0.2 },
      { x: 430, y: floorY - 180, phase: 1.1 },
      { x: worldWidth / 2 - 150, y: floorY - 255, phase: 2.0 },
      { x: worldWidth / 2 + 150, y: floorY - 255, phase: 2.9 },
      { x: worldWidth - 430, y: floorY - 180, phase: 3.7 },
      { x: worldWidth - 140, y: floorY - 140, phase: 4.5 },
    ],
    hidingSpots: [],
    interactables: [],
    createEnemies: () => [],
  };
}

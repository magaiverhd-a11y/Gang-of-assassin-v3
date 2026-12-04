import type { CharacterId, StageDef } from './types';
import type { MobaShopItemId, MobaTeam, MobaTeamSize } from './mobaSiege';

export type EnfoTier = 'top' | 'mid' | 'bot';

// Twin mirrored arenas separated by an impassable Arcane Rift Barrier at x = 2400!
export const ENFO_WORLD_WIDTH = 4800;
export const ENFO_WORLD_HEIGHT = 1120;
export const ENFO_RIFT_X = ENFO_WORLD_WIDTH / 2; // 2400

// Blue Team (West Arena: 0 .. 2360): monsters spawn near the center rift (2240) and march LEFT to Blue Life Gate (220)!
export const ENFO_BLUE_GOAL_X = 220;
export const ENFO_BLUE_SPAWN_X = 2240;
export const ENFO_BLUE_BASE_ZONE_MAX_X = 520;

// Crimson Team (East Arena: 2440 .. 4800): exact mirror! Monsters spawn near rift (2560) and march RIGHT to Red Life Gate (4580)!
export const ENFO_RED_SPAWN_X = ENFO_WORLD_WIDTH - ENFO_BLUE_SPAWN_X; // 2560
export const ENFO_RED_GOAL_X = ENFO_WORLD_WIDTH - ENFO_BLUE_GOAL_X; // 4580
export const ENFO_RED_BASE_ZONE_MIN_X = ENFO_WORLD_WIDTH - ENFO_BLUE_BASE_ZONE_MAX_X; // 4280

export const ENFO_TIER_Y: Record<EnfoTier, number> = {
  top: 440,
  mid: 660,
  bot: 880,
};

export const ENFO_STARTING_LIVES = 30;
export const ENFO_MAX_LIVES = 40;
export const ENFO_FORTIFY_COST = 140;
export const ENFO_FORTIFY_LIVES = 3;

export type EnfoSabotageId =
  | 'bloodlust'
  | 'unholy_armor'
  | 'dreadfiend'
  | 'chaos_meteor'
  | 'eclipse_blind'
  | 'time_warp';

export interface EnfoSabotageSpell {
  id: EnfoSabotageId;
  name: string;
  shortName: string;
  cost: number;
  cooldown: number;
  accent: string;
  desc: string;
  hotkeyHint: string;
}

export const ENFO_SABOTAGE_SPELLS: EnfoSabotageSpell[] = [
  {
    id: 'bloodlust',
    name: 'Bloodlust Frenzy',
    shortName: 'Bloodlust',
    cost: 90,
    cooldown: 18,
    accent: '#ef4444',
    desc: 'Enrages all rival lane monsters for 12s (+45% Speed & +35% Damage).',
    hotkeyHint: 'Frenzy',
  },
  {
    id: 'unholy_armor',
    name: 'Unholy Armor',
    shortName: 'Armor',
    cost: 105,
    cooldown: 20,
    accent: '#38bdf8',
    desc: 'Fortifies all rival lane monsters with +45% Bonus HP & Frost-Shield.',
    hotkeyHint: 'Shield',
  },
  {
    id: 'chaos_meteor',
    name: 'Chaos Meteor',
    shortName: 'Meteor',
    cost: 130,
    cooldown: 22,
    accent: '#f97316',
    desc: 'Rains fiery meteors onto rival heroes, damaging & briefly stunning them!',
    hotkeyHint: 'Strike',
  },
  {
    id: 'eclipse_blind',
    name: 'Eclipse Blind',
    shortName: 'Eclipse',
    cost: 115,
    cooldown: 24,
    accent: '#a855f7',
    desc: 'Shrouds the rival arena in shadow for 7s, slowing rival hero attacks by 45%.',
    hotkeyHint: 'Blind',
  },
  {
    id: 'dreadfiend',
    name: 'Summon Dreadfiend',
    shortName: 'Dreadfiend',
    cost: 150,
    cooldown: 25,
    accent: '#f43f5e',
    desc: 'Spawns an Elite Sabotage Mini-Boss in the rival lane (leaks for 3 Lives!).',
    hotkeyHint: 'Summon',
  },
  {
    id: 'time_warp',
    name: 'Time Warp Swarm',
    shortName: 'Warp Wave',
    cost: 190,
    cooldown: 35,
    accent: '#facc15',
    desc: 'Unleashes an immediate extra bonus monster wave into the rival arena!',
    hotkeyHint: 'Swarm',
  },
];

export interface EnfoWaveDef {
  name: string;
  role: 'melee' | 'ranged' | 'runner' | 'brute' | 'boss';
  count: number;
  baseHp: number;
  baseDmg: number;
  speed: number;
  range: number;
  goldBounty: number;
  xpBounty: number;
  lifePenalty: number;
  accent: string;
  bodyColor: string;
  isBoss?: boolean;
}

export const ENFO_WAVE_ROSTER: EnfoWaveDef[] = [
  {
    name: 'Crypt Ghouls',
    role: 'melee',
    count: 7,
    baseHp: 14,
    baseDmg: 2,
    speed: 108,
    range: 42,
    goldBounty: 18,
    xpBounty: 2,
    lifePenalty: 1,
    accent: '#4ade80',
    bodyColor: '#14291e',
  },
  {
    name: 'Bone Archers',
    role: 'ranged',
    count: 7,
    baseHp: 12,
    baseDmg: 2,
    speed: 96,
    range: 190,
    goldBounty: 20,
    xpBounty: 2,
    lifePenalty: 1,
    accent: '#e2e8f0',
    bodyColor: '#252a38',
  },
  {
    name: 'Plague Runners',
    role: 'runner',
    count: 9,
    baseHp: 13,
    baseDmg: 2,
    speed: 148,
    range: 40,
    goldBounty: 19,
    xpBounty: 2,
    lifePenalty: 1,
    accent: '#a3e635',
    bodyColor: '#1f2b12',
  },
  {
    name: 'Iron Revenants',
    role: 'brute',
    count: 6,
    baseHp: 28,
    baseDmg: 3,
    speed: 88,
    range: 52,
    goldBounty: 28,
    xpBounty: 3,
    lifePenalty: 1,
    accent: '#60a5fa',
    bodyColor: '#17253d',
  },
  {
    name: 'Dread Butcher',
    role: 'boss',
    count: 1,
    baseHp: 135,
    baseDmg: 5,
    speed: 86,
    range: 72,
    goldBounty: 145,
    xpBounty: 12,
    lifePenalty: 5,
    accent: '#f43f5e',
    bodyColor: '#3a0d18',
    isBoss: true,
  },
  {
    name: 'Shadow Stalkers',
    role: 'runner',
    count: 9,
    baseHp: 22,
    baseDmg: 3,
    speed: 144,
    range: 46,
    goldBounty: 24,
    xpBounty: 3,
    lifePenalty: 1,
    accent: '#c084fc',
    bodyColor: '#241436',
  },
  {
    name: 'Blight Warlocks',
    role: 'ranged',
    count: 8,
    baseHp: 24,
    baseDmg: 3,
    speed: 98,
    range: 210,
    goldBounty: 26,
    xpBounty: 3,
    lifePenalty: 1,
    accent: '#2dd4bf',
    bodyColor: '#112c2b',
  },
  {
    name: 'Obsidian Golems',
    role: 'brute',
    count: 6,
    baseHp: 46,
    baseDmg: 4,
    speed: 82,
    range: 56,
    goldBounty: 36,
    xpBounty: 4,
    lifePenalty: 2,
    accent: '#fb923c',
    bodyColor: '#2e1a12',
  },
  {
    name: 'Blood Berserkers',
    role: 'melee',
    count: 10,
    baseHp: 34,
    baseDmg: 4,
    speed: 132,
    range: 48,
    goldBounty: 28,
    xpBounty: 3,
    lifePenalty: 1,
    accent: '#fb7185',
    bodyColor: '#36121b',
  },
  {
    name: 'Lich Overlord',
    role: 'boss',
    count: 1,
    baseHp: 210,
    baseDmg: 6,
    speed: 84,
    range: 220,
    goldBounty: 195,
    xpBounty: 16,
    lifePenalty: 5,
    accent: '#facc15',
    bodyColor: '#231438',
    isBoss: true,
  },
];

export function getEnfoWaveDef(waveNumber: number): { def: EnfoWaveDef; cycle: number; hpScale: number; dmgScale: number } {
  const idx = Math.max(0, waveNumber - 1) % ENFO_WAVE_ROSTER.length;
  const cycle = Math.floor(Math.max(0, waveNumber - 1) / ENFO_WAVE_ROSTER.length);
  const hpScale = Math.pow(1.55, cycle) * (1 + Math.max(0, waveNumber - 1) * 0.08);
  const dmgScale = Math.pow(1.28, cycle) * (1 + Math.max(0, waveNumber - 1) * 0.04);
  return {
    def: ENFO_WAVE_ROSTER[idx],
    cycle,
    hpScale,
    dmgScale,
  };
}

export interface EnfoMonster {
  id: number;
  /** Which team's arena this monster is invading ('blue' = West arena, 'red' = East arena) */
  laneTeam: MobaTeam;
  tier: EnfoTier;
  role: EnfoWaveDef['role'];
  name: string;
  isBoss: boolean;
  isSabotage: boolean;
  x: number;
  y: number;
  vx: number;
  w: number;
  h: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  damage: number;
  range: number;
  speed: number;
  attackCooldown: number;
  flashTimer: number;
  animTime: number;
  dead: boolean;
  goldBounty: number;
  xpBounty: number;
  lifePenalty: number;
  accent: string;
  bodyColor: string;
  /** Bloodlust Frenzy remaining seconds */
  bloodlustTimer: number;
  /** Unholy Armor shield visual flag */
  armored: boolean;
}

export interface EnfoMeteorEffect {
  id: number;
  laneTeam: MobaTeam;
  x: number;
  y: number;
  targetY: number;
  vy: number;
  radius: number;
  impacted: boolean;
  life: number;
}

export interface EnfoRiftPulse {
  fromTeam: MobaTeam;
  color: string;
  label: string;
  life: number;
  maxLife: number;
}

export interface EnfoState {
  active: boolean;
  teamSize: MobaTeamSize;
  matchTime: number;
  waveNumber: number;
  waveName: string;
  waveTimer: number;
  nextMonsterId: number;
  nextMeteorId: number;
  blueLives: number;
  redLives: number;
  maxLives: number;
  blueKills: number;
  redKills: number;
  playerKills: number;
  playerDeaths: number;
  playerRespawnTimer: number;
  inBlueSanctuary: boolean;
  shopOpen: boolean;
  shopTab: 'sabotage' | 'gear' | 'consumables';
  spellPowerBonus: number;
  gearStacks: Partial<Record<MobaShopItemId, number>>;
  /** Gold bank earned by Crimson AI team to cast Sabotage spells back at Blue! */
  redTeamGold: number;
  redSabotageDecisionTimer: number;
  /** Per-spell cooldowns for Blue (player) and Red (AI) */
  blueSabotageCooldowns: Record<EnfoSabotageId, number>;
  redSabotageCooldowns: Record<EnfoSabotageId, number>;
  /** Active arena-wide curses affecting each lane */
  blueBlindTimer: number;
  redBlindTimer: number;
  blueBloodlustTimer: number;
  redBloodlustTimer: number;
  monsters: EnfoMonster[];
  meteors: EnfoMeteorEffect[];
  riftPulses: EnfoRiftPulse[];
  winnerTeam: MobaTeam | null;
  bannerText: string;
  bannerTimer: number;
  allyCharacterIds: CharacterId[];
  enemyCharacterIds: CharacterId[];
  fortifyPurchases: number;
}

export interface EnfoHudSnapshot {
  active: boolean;
  teamSize: MobaTeamSize;
  matchTime: number;
  waveNumber: number;
  waveName: string;
  nextWaveIn: number;
  blueLives: number;
  redLives: number;
  maxLives: number;
  blueKills: number;
  redKills: number;
  blueMonstersAlive: number;
  redMonstersAlive: number;
  playerKills: number;
  playerDeaths: number;
  playerRespawnTimer: number;
  inBlueSanctuary: boolean;
  shopOpen: boolean;
  gearStacks: Partial<Record<MobaShopItemId, number>>;
  blueSabotageCooldowns: Record<EnfoSabotageId, number>;
  blueBlindTimer: number;
  redBlindTimer: number;
  blueBloodlustTimer: number;
  redBloodlustTimer: number;
  fortifyCost: number;
  winnerTeam: MobaTeam | null;
  bannerText: string;
  worldWidth: number;
  worldHeight: number;
  monsters: Array<{
    laneTeam: MobaTeam;
    x: number;
    y: number;
    isBoss: boolean;
    isSabotage: boolean;
  }>;
  heroes: Array<{
    id: string;
    name: string;
    team: MobaTeam;
    isLocal: boolean;
    x: number;
    y: number;
    hp: number;
    maxHp: number;
    alive: boolean;
    characterId: CharacterId;
  }>;
}

/** Build the Twin Mirrored Arenas Stage for Enfo's Team Survival (West = Blue, East = Crimson, Arcane Rift in Center). */
export function createEnfoSurvivalStage(teamSize: MobaTeamSize = 3): StageDef {
  const W = ENFO_WORLD_WIDTH;
  const H = ENFO_WORLD_HEIGHT;
  const topY = ENFO_TIER_Y.top; // 440
  const midY = ENFO_TIER_Y.mid; // 660
  const botY = ENFO_TIER_Y.bot; // 880

  const stepPlatforms: StageDef['platforms'] = [];
  // Connector steps inside West Arena (mirrored into East Arena)
  const leftStepXs = [430, 960, 1520, 2020];
  for (const lx of leftStepXs) {
    const rx = W - lx - 116;
    // Bot (880) -> Mid (660) at y = 770
    stepPlatforms.push(
      { id: `enfo-bm-l-${lx}`, x: lx, y: 770, w: 116, h: 16, oneWay: true, style: 'bridge' },
      { id: `enfo-bm-r-${lx}`, x: rx, y: 770, w: 116, h: 16, oneWay: true, style: 'bridge' }
    );
    // Mid (660) -> Top (440) at y = 550
    stepPlatforms.push(
      { id: `enfo-mt-l-${lx}`, x: lx, y: 550, w: 116, h: 16, oneWay: true, style: 'rafter' },
      { id: `enfo-mt-r-${lx}`, x: rx, y: 550, w: 116, h: 16, oneWay: true, style: 'rafter' }
    );
  }

  const torches: StageDef['torches'] = [
    ...[240, 740, 1280, 1820, 2240].flatMap((tx, i) => [
      { x: tx, y: i % 2 === 0 ? botY - 88 : midY - 76, phase: i * 0.7 },
      { x: W - tx, y: i % 2 === 0 ? botY - 88 : midY - 76, phase: i * 0.7 + 1.5 },
    ]),
  ];

  return {
    index: 101,
    name: `Enfo's Twin Sanctuaries · ${teamSize}v${teamSize}`,
    roomNumber: 1,
    environment: 'castle',
    worldWidth: W,
    worldHeight: H,
    floorY: botY,
    bossZoneStartX: W + 999,
    bossName: "Enfo's Team Survival",
    isCamp: false,
    isBigBossRoom: false,
    theme: {
      skyTop: '#080714',
      skyBottom: '#1c122d',
      moonColor: '#fde68a',
      parallaxColor: '#120d22',
      archColor: '#241a3a',
      windowColor: '#a855f7',
      stoneFill: '#141222',
      stoneTop: '#4c3a6e',
      bossFloorTop: '#f43f5e',
    },
    platforms: [
      // Outer boundary walls
      { id: 'wall-left', x: -40, y: -200, w: 52, h: H + 320, oneWay: false, style: 'pillar' },
      { id: 'wall-right', x: W - 12, y: -200, w: 52, h: H + 320, oneWay: false, style: 'pillar' },
      // Central impassable Arcane Rift Barrier separating Blue Arena (West) and Crimson Arena (East)!
      { id: 'wall-enfo-rift', x: ENFO_RIFT_X - 36, y: -200, w: 72, h: H + 320, oneWay: false, style: 'pillar' },

      // Main Solid Arena Ground (West & East)
      { id: 'enfo-floor-west', x: 0, y: botY, w: ENFO_RIFT_X - 36, h: 280, oneWay: false, style: 'stone' },
      { id: 'enfo-floor-east', x: ENFO_RIFT_X + 36, y: botY, w: W - (ENFO_RIFT_X + 36), h: 280, oneWay: false, style: 'stone' },

      // Mid Tier Platforms (West & East)
      { id: 'enfo-mid-west', x: 320, y: midY, w: 1960, h: 20, oneWay: true, style: 'bridge' },
      { id: 'enfo-mid-east', x: W - 320 - 1960, y: midY, w: 1960, h: 20, oneWay: true, style: 'bridge' },

      // Top Tier Rafters (West & East)
      { id: 'enfo-top-west', x: 400, y: topY, w: 1860, h: 20, oneWay: true, style: 'rafter' },
      { id: 'enfo-top-east', x: W - 400 - 1860, y: topY, w: 1860, h: 20, oneWay: true, style: 'rafter' },

      ...stepPlatforms,
    ],
    torches,
    hidingSpots: [
      { id: 'enfo-hide-l-1', x: 1180, y: botY, w: 54, h: 74, kind: 'alcove' },
      { id: 'enfo-hide-l-2', x: 1680, y: midY, w: 54, h: 74, kind: 'curtain' },
      { id: 'enfo-hide-r-1', x: W - 1180 - 54, y: botY, w: 54, h: 74, kind: 'alcove' },
      { id: 'enfo-hide-r-2', x: W - 1680 - 54, y: midY, w: 54, h: 74, kind: 'curtain' },
    ],
    interactables: [
      {
        id: 'enfo-blue-shop',
        kind: 'enfo_shop',
        x: 340,
        y: botY,
        label: 'Sanctuary Armory & Sabotage Altar [B]',
        used: false,
      },
    ],
    createEnemies: () => [],
  };
}

import type { CharacterId, StageDef } from './types';

export type MobaTeam = 'blue' | 'red';
export type MobaLane = 'top' | 'mid' | 'bot';
export type MobaTeamSize = 2 | 3 | 4 | 5;

// Triple the original 3600px map width (10800px) with a massive doubled Neutral Jungle area (5560px wide!)
// plus Extra Upper Sky Canopy (y = 200), Off-Lane Mid Grottos (y = 560), and Extra Lower Deep Undercroft (y = 1160)!
export const MOBA_WORLD_WIDTH = 10800;
export const MOBA_WORLD_HEIGHT = 1340;

export const MOBA_SKY_JUNGLE_Y = 200;
export const MOBA_GROTTO_Y = 560;
export const MOBA_UNDER_JUNGLE_Y = 1160;

export const MOBA_LANE_Y: Record<MobaLane, number> = {
  top: 440,
  mid: 680,
  bot: 920,
};

export const MOBA_LANE_LABELS: Record<MobaLane, string> = {
  top: 'Superior',
  mid: 'Mid',
  bot: 'Inferior',
};

export const MOBA_BLUE_BASE_X = 220;
export const MOBA_RED_BASE_X = MOBA_WORLD_WIDTH - 220;
export const MOBA_BASE_ZONE_WIDTH = 420;

export const MOBA_NEUTRAL_MIN_X = 2620;
export const MOBA_NEUTRAL_MAX_X = MOBA_WORLD_WIDTH - 2620; // 8180 -> 5560px Neutral Jungle!
export const MOBA_UNDERCROFT_MIN_X = 2940;
export const MOBA_UNDERCROFT_MAX_X = MOBA_WORLD_WIDTH - 2940; // 7860
export const MOBA_BIG_BOSS_X = MOBA_WORLD_WIDTH / 2; // 5400
export const MOBA_BIG_BOSS_INTERVAL = 120; // Every 2 minutes (120s)

export interface MobaMapLayout {
  worldWidth: number;
  worldHeight: number;
  isHalfMap: boolean;
  blueBaseX: number;
  redBaseX: number;
  baseZoneWidth: number;
  crystalOffset: number;
  baseTowerOffset: number;
  frontTowerOffset: number;
  neutralMinX: number;
  neutralMaxX: number;
  undercroftMinX: number;
  undercroftMaxX: number;
  skyMinX: number;
  skyMaxX: number;
  bigBossX: number;
  creepSpawnOffset: number;
  creepConvergeDist: number;
  maxCreepsPerLane: number;
  skyCampOffset: number;
  grottoCampOffset: number;
  grottoWidth: number;
  underCampOffset: number;
  midLaneInset: number;
  topLaneInset: number;
  leftLaneConnectors: number[];
  grottoBotStepOffset: number;
  leftSkySteps: number[];
  leftUnderSteps: number[];
  hideOffsets: {
    bot: number;
    mid: number;
    top: number;
    sky: number;
    under: number;
  };
}

/** 5v5 (and 4v4) uses the full 10,800px map; 3v3 (and 2v2) uses exact half size (5,400px). */
export function getMobaMapLayout(teamSize: MobaTeamSize = 5): MobaMapLayout {
  if (teamSize <= 3) {
    const W = 5400;
    return {
      worldWidth: W,
      worldHeight: MOBA_WORLD_HEIGHT,
      isHalfMap: true,
      blueBaseX: 190,
      redBaseX: W - 190,
      baseZoneWidth: 340,
      crystalOffset: 480,
      baseTowerOffset: 860,
      frontTowerOffset: 1360,
      neutralMinX: 1360,
      neutralMaxX: W - 1360,
      undercroftMinX: 1520,
      undercroftMaxX: W - 1520,
      skyMinX: 1580,
      skyMaxX: W - 1580,
      bigBossX: W / 2,
      creepSpawnOffset: 420,
      creepConvergeDist: 760,
      maxCreepsPerLane: 8,
      skyCampOffset: 1940,
      grottoCampOffset: 2260,
      grottoWidth: 360,
      underCampOffset: 1940,
      midLaneInset: 240,
      topLaneInset: 280,
      leftLaneConnectors: [340, 680, 1120, 1660, 2460],
      grottoBotStepOffset: 2020,
      leftSkySteps: [1660, 2240],
      leftUnderSteps: [1660, 2240],
      hideOffsets: {
        bot: 1620,
        mid: 2040,
        top: 2440,
        sky: 2260,
        under: 2260,
      },
    };
  }

  const W = MOBA_WORLD_WIDTH;
  return {
    worldWidth: W,
    worldHeight: MOBA_WORLD_HEIGHT,
    isHalfMap: false,
    blueBaseX: MOBA_BLUE_BASE_X,
    redBaseX: MOBA_RED_BASE_X,
    baseZoneWidth: MOBA_BASE_ZONE_WIDTH,
    crystalOffset: 640,
    baseTowerOffset: 1360,
    frontTowerOffset: MOBA_NEUTRAL_MIN_X,
    neutralMinX: MOBA_NEUTRAL_MIN_X,
    neutralMaxX: MOBA_NEUTRAL_MAX_X,
    undercroftMinX: MOBA_UNDERCROFT_MIN_X,
    undercroftMaxX: MOBA_UNDERCROFT_MAX_X,
    skyMinX: 3040,
    skyMaxX: W - 3040,
    bigBossX: MOBA_BIG_BOSS_X,
    creepSpawnOffset: 540,
    creepConvergeDist: 1080,
    maxCreepsPerLane: 14,
    skyCampOffset: 3760,
    grottoCampOffset: 4480,
    grottoWidth: 480,
    underCampOffset: 3760,
    midLaneInset: 300,
    topLaneInset: 360,
    leftLaneConnectors: [460, 1020, 1980, 3120, 4940],
    grottoBotStepOffset: 4100,
    leftSkySteps: [3220, 4180, 4960],
    leftUnderSteps: [3220, 4200, 4960],
    hideOffsets: {
      bot: 3120,
      mid: 4050,
      top: 4920,
      sky: 4620,
      under: 4620,
    },
  };
}

export interface MobaStructure {
  id: string;
  team: MobaTeam;
  lane: MobaLane;
  kind: 'front_tower' | 'base_tower' | 'crystal';
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  hp: number;
  maxHp: number;
  destroyed: boolean;
  attackCooldown: number;
  flashTimer: number;
  targetX: number | null;
  targetY: number | null;
  aggroLock: boolean;
}

export interface MobaCreep {
  id: number;
  team: MobaTeam;
  lane: MobaLane;
  role: 'melee' | 'ranged' | 'siege';
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  damage: number;
  range: number;
  speed: number;
  attackCooldown: number;
  attackWindup: number;
  flashTimer: number;
  animTime: number;
  dead: boolean;
  goldBounty: number;
  xpBounty: number;
}

export type MobaNeutralCampKind = 'miniboss_relic' | 'altar_pack';

export type MobaNeutralRelicId = 'ferocity' | 'arcana' | 'juggernaut';

export type MobaCampZone = 'sky' | 'grotto' | 'undercroft';

export interface MobaTeamRelicStacks {
  ferocity: number;
  arcana: number;
  juggernaut: number;
  bigBoss: number;
}

export interface MobaNeutralCamp {
  id: string;
  index: number;
  name: string;
  kind: MobaNeutralCampKind;
  zone: MobaCampZone;
  lane: MobaLane;
  x: number;
  y: number;
  accent: string;
  rewardName: string;
  rewardDesc: string;
  relicId?: MobaNeutralRelicId;
  altarItemId?: MobaShopItemId;
  altarGold?: number;
  /** True once all guards/miniboss are slain and the altar/relic is ready to claim */
  unlocked: boolean;
  /** True once the camp's reward (altar or dropped relic) has been claimed */
  claimed: boolean;
  respawnTimer: number;
}

export interface MobaNeutralMonster {
  id: number;
  campId: string;
  isMiniBoss: boolean;
  isBigBoss: boolean;
  name: string;
  lane: MobaLane;
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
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
  accent: string;
  aggroTimer: number;
}

export type MobaShopItemId =
  | 'moba_hp_pot'
  | 'moba_mp_pot'
  | 'moba_armor_pot'
  | 'moba_fire_bomb'
  | 'moba_smoke_vial'
  | 'moba_weapon_edge'
  | 'moba_spell_tome'
  | 'moba_tech_scroll'
  | 'moba_titan_plate'
  | 'moba_haste_boots'
  | 'moba_siege_hammer'
  | 'moba_combo_sunfire'
  | 'moba_combo_scepter'
  | 'moba_combo_aegis'
  | 'moba_combo_striders'
  | 'moba_combo_astral'
  | 'moba_combo_cataclysm';

export interface MobaShopItem {
  id: MobaShopItemId;
  name: string;
  category: 'Consumable' | 'Gear' | 'Combined';
  cost: number;
  shortDesc: string;
  accent: string;
  maxStacks?: number;
  /** Required base gear items in gearStacks to forge this Combined Item */
  requires?: MobaShopItemId[];
}

export const MOBA_SHOP_ITEMS: MobaShopItem[] = [
  // Consumables (raised Dota-style economy prices)
  {
    id: 'moba_hp_pot',
    name: 'Crimson Flask',
    category: 'Consumable',
    cost: 50,
    shortDesc: '+1 Health Potion (restores HP in lane)',
    accent: '#ef4444',
  },
  {
    id: 'moba_mp_pot',
    name: 'Sapphire Vial',
    category: 'Consumable',
    cost: 50,
    shortDesc: '+1 Mana Potion (refills MP for spells)',
    accent: '#38bdf8',
  },
  {
    id: 'moba_armor_pot',
    name: 'Ironbrew Tonic',
    category: 'Consumable',
    cost: 70,
    shortDesc: '+1 Armor Potion (absorbs burst & tower shots)',
    accent: '#cbd5e1',
  },
  {
    id: 'moba_fire_bomb',
    name: 'Siege Fire Bomb',
    category: 'Consumable',
    cost: 90,
    shortDesc: '+1 Fire Bomb (clears creep waves & damages towers)',
    accent: '#f97316',
  },
  {
    id: 'moba_smoke_vial',
    name: 'Shadow Smoke',
    category: 'Consumable',
    cost: 80,
    shortDesc: '+1 Smoke Vial (gank jungle camps or escape lanes)',
    accent: '#a855f7',
  },

  // Base Gear (Tier 1 Components — raised prices)
  {
    id: 'moba_weapon_edge',
    name: 'Bloodsteel Edge',
    category: 'Gear',
    cost: 150,
    shortDesc: '+1 Weapon Power Lv & +1 Weapon Damage',
    accent: '#f59e0b',
    maxStacks: 8,
  },
  {
    id: 'moba_spell_tome',
    name: 'Arcane Grimoire',
    category: 'Gear',
    cost: 150,
    shortDesc: '+1 Spell Slot Lv & +2 Max MP',
    accent: '#818cf8',
    maxStacks: 8,
  },
  {
    id: 'moba_tech_scroll',
    name: 'Mastery Scroll',
    category: 'Gear',
    cost: 175,
    shortDesc: '+1 Weapon Technique (wider arc, faster swings & CDs)',
    accent: '#22d3ee',
    maxStacks: 6,
  },
  {
    id: 'moba_titan_plate',
    name: 'Titan Bulwark',
    category: 'Gear',
    cost: 140,
    shortDesc: '+3 Max HP & +3 Armor Shield immediately',
    accent: '#10b981',
    maxStacks: 6,
  },
  {
    id: 'moba_haste_boots',
    name: 'Zephyr Greaves',
    category: 'Gear',
    cost: 130,
    shortDesc: '+10% Move Speed to roam across the giant 3-lane map',
    accent: '#2dd4bf',
    maxStacks: 5,
  },
  {
    id: 'moba_siege_hammer',
    name: 'Crystal Breaker',
    category: 'Gear',
    cost: 200,
    shortDesc: '+50% Bonus Damage vs Enemy Towers & Main Crystal',
    accent: '#fb7185',
    maxStacks: 4,
  },

  // Combined Mythic Items (Forge from Base Gear + Recipe Gold!)
  {
    id: 'moba_combo_sunfire',
    name: 'Sunfire Warblade',
    category: 'Combined',
    cost: 180,
    requires: ['moba_weapon_edge', 'moba_siege_hammer'],
    shortDesc: '+3 Weapon Power, +3 Weapon Dmg & +75% Tower/Crystal Siege Dmg',
    accent: '#fb923c',
    maxStacks: 2,
  },
  {
    id: 'moba_combo_scepter',
    name: 'Archmage Scepter',
    category: 'Combined',
    cost: 180,
    requires: ['moba_spell_tome', 'moba_tech_scroll'],
    shortDesc: '+3 Spell Power, +2 Weapon Technique, +6 Max MP & +1 MP Regen',
    accent: '#a78bfa',
    maxStacks: 2,
  },
  {
    id: 'moba_combo_aegis',
    name: 'Vanguard Aegis',
    category: 'Combined',
    cost: 165,
    requires: ['moba_titan_plate', 'moba_weapon_edge'],
    shortDesc: '+8 Max HP, +8 Armor Shield & +2 Weapon Damage',
    accent: '#34d399',
    maxStacks: 2,
  },
  {
    id: 'moba_combo_striders',
    name: 'Phantom Striders',
    category: 'Combined',
    cost: 160,
    requires: ['moba_haste_boots', 'moba_tech_scroll'],
    shortDesc: '+25% Move Speed, +2 Weapon Technique & faster rotations',
    accent: '#38bdf8',
    maxStacks: 2,
  },
  {
    id: 'moba_combo_astral',
    name: 'Astral Barrier',
    category: 'Combined',
    cost: 165,
    requires: ['moba_titan_plate', 'moba_spell_tome'],
    shortDesc: '+6 Max HP, +6 Armor Shield, +4 Max MP & +2 Spell Power',
    accent: '#60a5fa',
    maxStacks: 2,
  },
  {
    id: 'moba_combo_cataclysm',
    name: 'Cataclysm Sovereign',
    category: 'Combined',
    cost: 280,
    requires: ['moba_weapon_edge', 'moba_spell_tome', 'moba_siege_hammer'],
    shortDesc: 'ULTIMATE FUSION: +4 Weapon & Spell Power, +100% Siege Dmg & +6 Max HP',
    accent: '#facc15',
    maxStacks: 1,
  },
];

export const MOBA_SHOP_ITEMS_BY_ID: Record<MobaShopItemId, MobaShopItem> = MOBA_SHOP_ITEMS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<MobaShopItemId, MobaShopItem>
);

export interface MobaState {
  active: boolean;
  teamSize: MobaTeamSize;
  layout: MobaMapLayout;
  spellPowerBonus: number;
  matchTime: number;
  waveNumber: number;
  waveTimer: number;
  nextCreepId: number;
  nextNeutralId: number;
  structures: MobaStructure[];
  creeps: MobaCreep[];
  camps: MobaNeutralCamp[];
  neutrals: MobaNeutralMonster[];
  bigBossTimer: number;
  bigBossSpawnCount: number;
  bigBossDefeatedCount: number;
  enemyStrengthLevel: number;
  neutralRelicsCollected: number;
  bigBossRelicsCollected: number;
  blueRelicStacks: MobaTeamRelicStacks;
  redRelicStacks: MobaTeamRelicStacks;
  /** Per-hero tower aggro countdown (keyed by 'local' or partyFighter.id) when attacking an enemy hero near an enemy tower */
  heroAggroTimers: Record<string, number>;
  blueKills: number;
  redKills: number;
  playerKills: number;
  playerDeaths: number;
  playerCreepKills: number;
  playerTowerKills: number;
  playerRespawnTimer: number;
  inBlueBase: boolean;
  shopOpen: boolean;
  siegeDamageStacks: number;
  gearStacks: Partial<Record<MobaShopItemId, number>>;
  winnerTeam: MobaTeam | null;
  bannerText: string;
  bannerTimer: number;
  allyCharacterIds: CharacterId[];
  enemyCharacterIds: CharacterId[];
}

export interface MobaHudSnapshot {
  active: boolean;
  teamSize: MobaTeamSize;
  matchTime: number;
  waveNumber: number;
  nextWaveIn: number;
  bigBossIn: number;
  bigBossActive: boolean;
  bigBossName: string;
  bigBossHp: number;
  bigBossMaxHp: number;
  bigBossDefeatedCount: number;
  enemyStrengthPct: number;
  neutralRelicsCollected: number;
  bigBossRelicsCollected: number;
  redRelicsCollected: number;
  playerTowerAggro: boolean;
  blueKills: number;
  redKills: number;
  blueTowersAlive: number;
  redTowersAlive: number;
  blueCrystalHp: number;
  blueCrystalMaxHp: number;
  redCrystalHp: number;
  redCrystalMaxHp: number;
  playerKills: number;
  playerDeaths: number;
  playerCreepKills: number;
  playerTowerKills: number;
  playerRespawnTimer: number;
  inBlueBase: boolean;
  shopOpen: boolean;
  gearStacks: Partial<Record<MobaShopItemId, number>>;
  winnerTeam: MobaTeam | null;
  bannerText: string;
  worldWidth: number;
  worldHeight: number;
  neutralMinX: number;
  neutralMaxX: number;
  structures: Array<{
    id: string;
    team: MobaTeam;
    lane: MobaLane;
    kind: MobaStructure['kind'];
    x: number;
    y: number;
    hp: number;
    maxHp: number;
    destroyed: boolean;
    vulnerable: boolean;
  }>;
  camps: Array<{
    id: string;
    kind: MobaNeutralCampKind;
    zone: MobaCampZone;
    lane: MobaLane;
    x: number;
    y: number;
    alive: boolean;
    unlocked: boolean;
    claimed: boolean;
    accent: string;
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
    respawnTimer: number;
    characterId: CharacterId;
  }>;
  creeps: Array<{
    team: MobaTeam;
    lane: MobaLane;
    x: number;
    y: number;
  }>;
}

/** Check whether a tower or crystal can currently take damage (Dota lane-order protection). */
export function isMobaStructureVulnerable(
  struct: MobaStructure,
  all: readonly MobaStructure[]
): boolean {
  if (struct.destroyed) return false;
  if (struct.kind === 'front_tower') return true;
  if (struct.kind === 'base_tower') {
    const front = all.find(
      (s) => s.team === struct.team && s.lane === struct.lane && s.kind === 'front_tower'
    );
    return !front || front.destroyed;
  }
  // Main Crystal opens once ANY of that team's 3 Near-Base Towers falls!
  const baseTowers = all.filter((s) => s.team === struct.team && s.kind === 'base_tower');
  return baseTowers.some((t) => t.destroyed);
}

/** Build all 14 symmetric structures across the chosen map layout (10,800px 5v5 or 5,400px 3v3): 3 Front + 3 Near-Base + Main Crystal per side. */
export function createInitialMobaStructures(layout: MobaMapLayout = getMobaMapLayout(5)): MobaStructure[] {
  const lanes: MobaLane[] = ['top', 'mid', 'bot'];
  const structures: MobaStructure[] = [];
  const W = layout.worldWidth;

  for (const team of ['blue', 'red'] as const) {
    const isBlue = team === 'blue';
    const frontX = isBlue ? layout.frontTowerOffset : W - layout.frontTowerOffset;
    const baseX = isBlue ? layout.baseTowerOffset : W - layout.baseTowerOffset;
    const crystalX = isBlue ? layout.crystalOffset : W - layout.crystalOffset;
    const sideLabel = isBlue ? 'Blue' : 'Crimson';

    for (const lane of lanes) {
      const y = MOBA_LANE_Y[lane];
      structures.push({
        id: `${team}-t1-${lane}`,
        team,
        lane,
        kind: 'front_tower',
        label: `${sideLabel} ${MOBA_LANE_LABELS[lane]} Front Tower`,
        x: frontX,
        y,
        w: 46,
        h: 96,
        hp: 75,
        maxHp: 75,
        destroyed: false,
        attackCooldown: 0.6,
        flashTimer: 0,
        targetX: null,
        targetY: null,
        aggroLock: false,
      });
      structures.push({
        id: `${team}-t2-${lane}`,
        team,
        lane,
        kind: 'base_tower',
        label: `${sideLabel} ${MOBA_LANE_LABELS[lane]} Base Tower`,
        x: baseX,
        y,
        w: 50,
        h: 106,
        hp: 110,
        maxHp: 110,
        destroyed: false,
        attackCooldown: 0.6,
        flashTimer: 0,
        targetX: null,
        targetY: null,
        aggroLock: false,
      });
    }

    structures.push({
      id: `${team}-crystal`,
      team,
      lane: 'mid',
      kind: 'crystal',
      label: `${sideLabel} Main Crystal`,
      x: crystalX,
      y: MOBA_LANE_Y.mid,
      w: 76,
      h: 128,
      hp: 220,
      maxHp: 220,
      destroyed: false,
      attackCooldown: 0.8,
      flashTimer: 0,
      targetX: null,
      targetY: null,
      aggroLock: false,
    });
  }

  return structures;
}

/** 6 Off-Lane Neutral Camps across the Extra Upper Sky Canopy, Mid Jungle Grottos & Extra Lower Deep Undercroft! */
export function createInitialMobaNeutralCamps(layout: MobaMapLayout = getMobaMapLayout(5)): MobaNeutralCamp[] {
  const W = layout.worldWidth;
  return [
    // EXTRA UPPER LEVEL — SKY CANOPY JUNGLE (Above Superior Lane, y = 200)
    {
      id: 'camp-west-sky',
      index: 1,
      name: 'Dreadfang Sky Lair',
      kind: 'miniboss_relic',
      zone: 'sky',
      lane: 'top',
      x: layout.skyCampOffset,
      y: MOBA_SKY_JUNGLE_Y,
      accent: '#f59e0b',
      rewardName: 'Team Ferocity Relic',
      rewardDesc: 'WHOLE TEAM: +2 Weapon Power, +2 Dmg & +18% Ally Attack',
      relicId: 'ferocity',
      unlocked: false,
      claimed: false,
      respawnTimer: 0,
    },
    {
      id: 'camp-east-sky',
      index: 2,
      name: 'Runebound Sky Sanctum',
      kind: 'miniboss_relic',
      zone: 'sky',
      lane: 'top',
      x: W - layout.skyCampOffset,
      y: MOBA_SKY_JUNGLE_Y,
      accent: '#a78bfa',
      rewardName: 'Team Arcana Relic',
      rewardDesc: 'WHOLE TEAM: +2 Spell Power, +3 Max MP & Faster Cooldowns',
      relicId: 'arcana',
      unlocked: false,
      claimed: false,
      respawnTimer: 0,
    },

    // OFF-LANE JUNGLE GROTTOS (Suspended between Superior & Mid Lanes, y = 560)
    {
      id: 'camp-west-grotto',
      index: 3,
      name: 'Shadow Grotto Altar',
      kind: 'altar_pack',
      zone: 'grotto',
      lane: 'mid',
      x: layout.grottoCampOffset,
      y: MOBA_GROTTO_Y,
      accent: '#fb923c',
      rewardName: 'Warforge Item Altar',
      rewardDesc: 'Free Bloodsteel Edge + 65g',
      altarItemId: 'moba_weapon_edge',
      altarGold: 65,
      unlocked: false,
      claimed: false,
      respawnTimer: 0,
    },
    {
      id: 'camp-east-grotto',
      index: 4,
      name: 'Storm Grotto Altar',
      kind: 'altar_pack',
      zone: 'grotto',
      lane: 'mid',
      x: W - layout.grottoCampOffset,
      y: MOBA_GROTTO_Y,
      accent: '#38bdf8',
      rewardName: 'Arcane Item Altar',
      rewardDesc: 'Free Arcane Grimoire + 65g',
      altarItemId: 'moba_spell_tome',
      altarGold: 65,
      unlocked: false,
      claimed: false,
      respawnTimer: 0,
    },

    // EXTRA LOWER LEVEL — DEEP UNDERCROFT JUNGLE (Below Inferior Lane, y = 1160)
    {
      id: 'camp-west-under',
      index: 5,
      name: 'Behemoth Undercroft',
      kind: 'miniboss_relic',
      zone: 'undercroft',
      lane: 'bot',
      x: layout.underCampOffset,
      y: MOBA_UNDER_JUNGLE_Y,
      accent: '#10b981',
      rewardName: 'Team Juggernaut Relic',
      rewardDesc: 'WHOLE TEAM: +5 Max HP, +5 Armor & Tougher Waves',
      relicId: 'juggernaut',
      unlocked: false,
      claimed: false,
      respawnTimer: 0,
    },
    {
      id: 'camp-east-under',
      index: 6,
      name: 'Venom Crypt Altar',
      kind: 'altar_pack',
      zone: 'undercroft',
      lane: 'bot',
      x: W - layout.underCampOffset,
      y: MOBA_UNDER_JUNGLE_Y,
      accent: '#2dd4bf',
      rewardName: 'Bulwark Item Altar',
      rewardDesc: 'Free Titan Bulwark + 65g',
      altarItemId: 'moba_titan_plate',
      altarGold: 65,
      unlocked: false,
      claimed: false,
      respawnTimer: 0,
    },
  ];
}

/** Symmetric 3-Lane + Upper Sky Canopy + Lower Deep Undercroft Dota-like Siege Stage (10,800px for 5v5 · 5,400px half-size for 3v3). */
export function createMobaSiegeStage(teamSize: MobaTeamSize = 5): StageDef {
  const layout = getMobaMapLayout(teamSize);
  const W = layout.worldWidth;
  const H = layout.worldHeight;
  const skyY = MOBA_SKY_JUNGLE_Y; // 200
  const topY = MOBA_LANE_Y.top; // 440
  const grottoY = MOBA_GROTTO_Y; // 560
  const midY = MOBA_LANE_Y.mid; // 680
  const botY = MOBA_LANE_Y.bot; // 920
  const underY = MOBA_UNDER_JUNGLE_Y; // 1160

  const stepPlatforms: StageDef['platforms'] = [];

  // Symmetric connector steps between Main Lanes (Bot <-> Mid at y=800, Mid <-> Top at y=560)
  for (const lx of layout.leftLaneConnectors) {
    const rx = W - lx - 116;
    stepPlatforms.push(
      { id: `moba-step-bm-l-${lx}`, x: lx, y: 800, w: 116, h: 16, oneWay: true, style: 'bridge' },
      { id: `moba-step-bm-r-${lx}`, x: rx, y: 800, w: 116, h: 16, oneWay: true, style: 'bridge' }
    );
    stepPlatforms.push(
      { id: `moba-step-mt-l-${lx}`, x: lx, y: 560, w: 116, h: 16, oneWay: true, style: 'bridge' },
      { id: `moba-step-mt-r-${lx}`, x: rx, y: 560, w: 116, h: 16, oneWay: true, style: 'bridge' }
    );
  }
  // Extra Bot -> Mid step right below the Mid Jungle Grottos
  const gBot = layout.grottoBotStepOffset;
  stepPlatforms.push(
    { id: `moba-step-bm-l-${gBot}`, x: gBot, y: 800, w: 116, h: 16, oneWay: true, style: 'bridge' },
    { id: `moba-step-bm-r-${gBot}`, x: W - gBot - 116, y: 800, w: 116, h: 16, oneWay: true, style: 'bridge' }
  );

  // Off-Lane Mid Jungle Grotto Platforms (y = 560)
  const gw = layout.grottoWidth;
  const westGrottoX = layout.grottoCampOffset - gw / 2;
  const eastGrottoX = W - layout.grottoCampOffset - gw / 2;
  stepPlatforms.push(
    { id: 'moba-grotto-west', x: westGrottoX, y: grottoY, w: gw, h: 18, oneWay: true, style: 'bridge' },
    { id: 'moba-grotto-east', x: eastGrottoX, y: grottoY, w: gw, h: 18, oneWay: true, style: 'bridge' }
  );

  // Symmetric step-up rafters from Superior Lane (440) UP to Extra Sky Canopy Jungle (200) at y = 320
  for (const lx of layout.leftSkySteps) {
    const rx = W - lx - 124;
    stepPlatforms.push(
      { id: `moba-step-ts-l-${lx}`, x: lx, y: 320, w: 124, h: 16, oneWay: true, style: 'rafter' },
      { id: `moba-step-ts-r-${lx}`, x: rx, y: 320, w: 124, h: 16, oneWay: true, style: 'rafter' }
    );
  }

  // Symmetric step-up ledges from Extra Deep Undercroft Jungle (1160) UP to Inferior Lane (920) at y = 1040
  for (const lx of layout.leftUnderSteps) {
    const rx = W - lx - 124;
    stepPlatforms.push(
      { id: `moba-step-ub-l-${lx}`, x: lx, y: 1040, w: 124, h: 16, oneWay: true, style: 'bridge' },
      { id: `moba-step-ub-r-${lx}`, x: rx, y: 1040, w: 124, h: 16, oneWay: true, style: 'bridge' }
    );
  }

  // Center Big Boss Pit vertical spine bridges (Undercroft <-> Bot <-> Mid <-> Top <-> Sky Canopy!)
  stepPlatforms.push(
    { id: 'moba-river-step-ub', x: W / 2 - 70, y: 1040, w: 140, h: 16, oneWay: true, style: 'bridge' },
    { id: 'moba-river-step-bm', x: W / 2 - 70, y: 800, w: 140, h: 16, oneWay: true, style: 'rafter' },
    { id: 'moba-river-step-mt', x: W / 2 - 70, y: 560, w: 140, h: 16, oneWay: true, style: 'rafter' },
    { id: 'moba-river-step-ts', x: W / 2 - 70, y: 320, w: 140, h: 16, oneWay: true, style: 'rafter' }
  );

  // Torches across Base Citadels, Main Lanes, Sky Canopy & Deep Undercroft
  const skyTorchL1 = layout.skyCampOffset - 220;
  const skyTorchL2 = layout.skyCampOffset + 220;
  const torches: StageDef['torches'] = [
    ...[
      layout.blueBaseX,
      layout.baseTowerOffset,
      layout.frontTowerOffset,
      layout.bigBossX,
      W - layout.frontTowerOffset,
      W - layout.baseTowerOffset,
      layout.redBaseX,
    ].map((tx, i) => ({
      x: tx,
      y: i % 2 === 0 ? botY - 88 : midY - 76,
      phase: i * 0.65,
    })),
    // Sky Canopy Torches
    { x: skyTorchL1, y: skyY - 64, phase: 0.4 },
    { x: skyTorchL2, y: skyY - 64, phase: 1.2 },
    { x: W - skyTorchL2, y: skyY - 64, phase: 2.0 },
    { x: W - skyTorchL1, y: skyY - 64, phase: 2.8 },
    // Deep Undercroft Torches
    { x: skyTorchL1, y: underY - 74, phase: 0.8 },
    { x: skyTorchL2, y: underY - 74, phase: 1.6 },
    { x: W / 2, y: underY - 74, phase: 2.4 },
    { x: W - skyTorchL2, y: underY - 74, phase: 3.2 },
    { x: W - skyTorchL1, y: underY - 74, phase: 4.0 },
  ];

  const ho = layout.hideOffsets;

  return {
    index: 100,
    name: `Twin Citadels · ${teamSize}v${teamSize} Siege${layout.isHalfMap ? ' (½ Map)' : ''}`,
    roomNumber: 1,
    environment: 'castle',
    worldWidth: W,
    worldHeight: H,
    floorY: underY,
    bossZoneStartX: W + 999,
    bossName: 'Twin Citadels',
    isCamp: false,
    isBigBossRoom: false,
    theme: {
      skyTop: '#070b16',
      skyBottom: '#1a1730',
      moonColor: '#e0f2fe',
      parallaxColor: '#0e1424',
      archColor: '#1d243d',
      windowColor: '#38bdf8',
      stoneFill: '#141724',
      stoneTop: '#3a4668',
      bossFloorTop: '#6366f1',
    },
    platforms: [
      { id: 'wall-left', x: -40, y: -220, w: 52, h: H + 340, oneWay: false, style: 'pillar' },
      { id: 'wall-right', x: W - 12, y: -220, w: 52, h: H + 340, oneWay: false, style: 'pillar' },

      // EXTRA LOWER LEVEL: DEEP UNDERCROFT JUNGLE (Solid cavern floor under Neutral Jungle, y = 1160)
      {
        id: 'moba-jungle-undercroft',
        x: layout.undercroftMinX - 40,
        y: underY,
        w: layout.undercroftMaxX - layout.undercroftMinX + 80,
        h: 220,
        oneWay: false,
        style: 'stone',
      },

      // Level 3: INFERIOR (Bottom Lane)
      { id: 'moba-lane-bot-west', x: 0, y: botY, w: layout.undercroftMinX, h: 460, oneWay: false, style: 'stone' },
      {
        id: 'moba-lane-bot-east',
        x: layout.undercroftMaxX,
        y: botY,
        w: W - layout.undercroftMaxX,
        h: 460,
        oneWay: false,
        style: 'stone',
      },
      {
        id: 'moba-lane-bot-bridge',
        x: layout.undercroftMinX,
        y: botY,
        w: layout.undercroftMaxX - layout.undercroftMinX,
        h: 20,
        oneWay: true,
        style: 'bridge',
      },

      // Level 2: MID (Middle Lane)
      { id: 'moba-lane-mid', x: layout.midLaneInset, y: midY, w: W - layout.midLaneInset * 2, h: 20, oneWay: true, style: 'bridge' },

      // Level 1: SUPERIOR (Top Lane)
      { id: 'moba-lane-top', x: layout.topLaneInset, y: topY, w: W - layout.topLaneInset * 2, h: 20, oneWay: true, style: 'rafter' },

      // EXTRA UPPER LEVEL: SKY CANOPY JUNGLE
      { id: 'moba-jungle-sky', x: layout.skyMinX, y: skyY, w: layout.skyMaxX - layout.skyMinX, h: 20, oneWay: true, style: 'rafter' },

      ...stepPlatforms,
    ],
    torches,
    hidingSpots: [
      { id: 'moba-hide-l-bot-1', x: ho.bot, y: botY, w: 54, h: 74, kind: 'alcove' },
      { id: 'moba-hide-r-bot-1', x: W - ho.bot - 54, y: botY, w: 54, h: 74, kind: 'alcove' },
      { id: 'moba-hide-l-mid-1', x: ho.mid, y: midY, w: 54, h: 74, kind: 'curtain' },
      { id: 'moba-hide-r-mid-1', x: W - ho.mid - 54, y: midY, w: 54, h: 74, kind: 'curtain' },
      { id: 'moba-hide-l-top-1', x: ho.top, y: topY, w: 54, h: 74, kind: 'curtain' },
      { id: 'moba-hide-r-top-1', x: W - ho.top - 54, y: topY, w: 54, h: 74, kind: 'curtain' },
      { id: 'moba-hide-l-sky-1', x: ho.sky, y: skyY, w: 54, h: 74, kind: 'curtain' },
      { id: 'moba-hide-r-sky-1', x: W - ho.sky - 54, y: skyY, w: 54, h: 74, kind: 'curtain' },
      { id: 'moba-hide-l-under-1', x: ho.under, y: underY, w: 54, h: 74, kind: 'alcove' },
      { id: 'moba-hide-r-under-1', x: W - ho.under - 54, y: underY, w: 54, h: 74, kind: 'alcove' },
    ],
    interactables: [
      {
        id: 'moba-blue-shop',
        kind: 'moba_shop',
        x: layout.blueBaseX,
        y: botY,
        label: 'Battle Store (Buy & Combine Items [B])',
        used: false,
      },
    ],
    createEnemies: () => [],
  };
}

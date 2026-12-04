import { buildEnemies, type EnemySpawn } from './level';
import type {
  CharacterId,
  HidingSpot,
  Interactable,
  Platform,
  SecretWall,
  StageDef,
  StageTheme,
  TorchProp,
} from './types';

export type ExpeditionPartySize = 2 | 3;

export const EXPEDITION_WORLD_W = 15600;
export const EXPEDITION_WORLD_H = 1560;
export const EXPEDITION_FLOOR_Y = 1320;
export const EXPEDITION_BOSS_ZONE_X = 13520;
export const EXPEDITION_STARTING_EMBERS = 4;
export const EXPEDITION_MAX_EMBERS = 7;

export interface ExpeditionRegionDef {
  index: number;
  numeral: string;
  name: string;
  subtitle: string;
  startX: number;
  endX: number;
  accent: string;
}

export const EXPEDITION_REGIONS: readonly ExpeditionRegionDef[] = [
  {
    index: 0,
    numeral: 'I',
    name: 'Hearthwatch Outpost',
    subtitle: 'Seek Elder Aldric to receive the Grand Pilgrimage Quest.',
    startX: 0,
    endX: 2200,
    accent: '#fbbf24',
  },
  {
    index: 1,
    numeral: 'II',
    name: 'Whispering Fen & Aqueducts',
    subtitle: 'Ruined emerald arches, Mira the Scout, and the Fen Guardian.',
    startX: 2200,
    endX: 5100,
    accent: '#34d399',
  },
  {
    index: 2,
    numeral: 'III',
    name: 'The High Crags & Skybridge',
    subtitle: 'Ascend the shattered mountain pass to Forgemaster Torin.',
    startX: 5100,
    endX: 8000,
    accent: '#38bdf8',
  },
  {
    index: 3,
    numeral: 'IV',
    name: 'The Astral Catacombs',
    subtitle: 'Descend into runed dwarven vaults & Sister Isolde’s sanctuary.',
    startX: 8000,
    endX: 11000,
    accent: '#a78bfa',
  },
  {
    index: 4,
    numeral: 'V',
    name: 'The Weeping Causeway',
    subtitle: 'Cross the blood-moon bridges to the Gate of Sorrows.',
    startX: 11000,
    endX: 13520,
    accent: '#fb923c',
  },
  {
    index: 5,
    numeral: 'VI',
    name: 'Sanctum of the Miserable Sovereign',
    subtitle: 'Confront Malakor the Unforgiven & claim the Sovereign Crown.',
    startX: 13520,
    endX: EXPEDITION_WORLD_W,
    accent: '#fb7185',
  },
] as const;

export interface ExpeditionNpcDef {
  id: string;
  name: string;
  role: string;
  regionName: string;
  x: number;
  y: number;
  visual: 'elder' | 'scout' | 'forgemaster' | 'cleric';
  greetingTitle: string;
  greetingBody: string;
  rewardSummary: string;
  followupBody: string;
  /** Optional bonus dialogue when a side-quest item (Astral Ore) is brought to Forgemaster Torin */
  questTurnInBody?: string;
}

export const EXPEDITION_NPCS: readonly ExpeditionNpcDef[] = [
  {
    id: 'exp-npc-aldric',
    name: 'Elder Aldric',
    role: 'Oathkeeper of Hearthwatch',
    regionName: 'I · Hearthwatch Outpost',
    x: 440,
    y: EXPEDITION_FLOOR_Y,
    visual: 'elder',
    greetingTitle: 'The Pilgrimage of Ashenvale',
    greetingBody:
      'Far beyond the fen, over the High Crags, and deep beneath the Catacombs sits Malakor the Unforgiven. Three Sun-Seals bind his dark armor—awaken them along your journey, aid our wayfarers on the road, and break the Sovereign’s reign.',
    rewardSummary: 'Pilgrim’s Oath: +2 Max HP · +1 Soul Ember · Full Party Restore',
    followupBody:
      'Press [M] anytime to inspect your Pilgrimage Map. Kindle every Bonfire you find—your fellowship will need them.',
  },
  {
    id: 'exp-npc-mira',
    name: 'Mira the Wayfarer',
    role: 'Aqueduct Scout',
    regionName: 'II · Whispering Fen',
    x: 3480,
    y: 940,
    visual: 'scout',
    greetingTitle: 'Eyes Above the Mist',
    greetingBody:
      'Quiet, travelers! Elder Thornback guards the first Sun-Seal on the eastern arches ahead. Take my trail tonic—and strike the cracked stone wall beneath this span for a hidden smuggler’s reliquary.',
    rewardSummary: 'Scout’s Boon: +1 Weapon Edge · +2 Max MP · Secret Wall Revealed',
    followupBody:
      'Climb the eastern terraces past the Fen Guardian to reach the High Crags. Forgemaster Torin still keeps a fire burning up on the mountain.',
  },
  {
    id: 'exp-npc-torin',
    name: 'Forgemaster Torin',
    role: 'Exiled Runesmith',
    regionName: 'III · The High Crags',
    x: 6680,
    y: 800,
    visual: 'forgemaster',
    greetingTitle: 'Anvil on the Mountain Wind',
    greetingBody:
      'Hah! Real pilgrims climbing the Crags! Let me sharpen your steel right now. And if you find the pure Astral Ore hidden in the eastern cliff cavern nearby, bring it back—I’ll temper your blades to cleave Malakor himself.',
    rewardSummary: 'Runesmith Temper: +2 Weapon Power · +1 Spell Power · Allies Fortified',
    followupBody:
      'Keep your eyes open for the Astral Ore vein tucked behind the cracked crag wall east of here. Bring it back for a Masterwork edge!',
    questTurnInBody:
      'By the deep forge—you actually found the Astral Ore! Hold steady while I fold it into your weapons... Done! Now go smash that miserable king!',
  },
  {
    id: 'exp-npc-isolde',
    name: 'Sister Isolde',
    role: 'Keeper of the Fallen',
    regionName: 'IV · Astral Catacombs',
    x: 9660,
    y: EXPEDITION_FLOOR_Y,
    visual: 'cleric',
    greetingTitle: 'Light in the Deep Vaults',
    greetingBody:
      'Malakor was once a mortal warden before grief hollowed him into an undying tyrant. Take this preserved Soul Ember and my blessing—beyond Arch-Warden Borin lies the Weeping Causeway and the Sanctum itself.',
    rewardSummary: 'Warding Light: +1 Soul Ember · +2 Max HP · Revive & Full Heal',
    followupBody:
      'Kindle the Gate of Sorrows Bonfire before entering the Sanctum. When Malakor unleashes Soul Drain in Phase III, leap onto the high cathedral rafters!',
  },
] as const;

export interface ExpeditionBossHazard {
  id: number;
  kind: 'gloom_pillar' | 'soul_drain_ring';
  x: number;
  y: number;
  radius: number;
  telegraph: number;
  maxTelegraph: number;
  erupted: boolean;
  life: number;
  damage: number;
  hitPlayer: boolean;
}

export interface ExpeditionDialogueState {
  npcId: string;
  npcName: string;
  npcRole: string;
  title: string;
  body: string;
  rewardText: string;
}

export interface ExpeditionState {
  active: boolean;
  partySize: ExpeditionPartySize;
  /** Compatibility fields kept clean for HUD & engine */
  chapterIndex: number;
  chapterTitle: string;
  chapterSubtitle: string;
  currentRegionIndex: number;
  visitedRegions: number[];
  elapsedSeconds: number;
  embersLeft: number;
  maxEmbers: number;
  checkpointX: number;
  checkpointY: number;
  checkpointName: string;
  secretsFoundInChapter: number;
  secretsTotalInChapter: number;
  totalSecretsFound: number;
  totalSecretsPossible: number;
  runesLitInChapter: number;
  runesTotalInChapter: number;
  totalRunesLit: number;
  totalRunesPossible: number;
  /** Quest & NPC progression */
  questAccepted: boolean;
  talkedNpcIds: string[];
  hasAstralOre: boolean;
  astralOreTurnedIn: boolean;
  miniBossesSlain: string[];
  activeDialogue: ExpeditionDialogueState | null;
  rewardChestUnlocked: boolean;
  discoveryToast: string;
  discoveryToastSub: string;
  discoveryToastTimer: number;
  miserableBossActive: boolean;
  miserableBossPhase: 1 | 2 | 3;
  miserableBossName: string;
  miserableBossHp: number;
  miserableBossMaxHp: number;
  miserableBossEnraged: boolean;
  miserableBossSlain: boolean;
  bossPhase2Summoned: boolean;
  bossPhase3Triggered: boolean;
  bossHazardTimer: number;
  nextHazardId: number;
  bossHazards: ExpeditionBossHazard[];
  playerDeaths: number;
  allyRevives: number;
  completed: boolean;
  failed: boolean;
  allyCharacterIds: CharacterId[];
  creditedSecretIds: string[];
  creditedRuneIds: string[];
  rewardGold: number;
  rewardShards: number;
  rewardBossCores: number;
}

export interface ExpeditionMapLandmark {
  id: string;
  kind: 'npc' | 'bonfire' | 'seal' | 'ore' | 'miniboss' | 'boss' | 'reward';
  label: string;
  x: number;
  y: number;
  done: boolean;
}

export interface ExpeditionHudSnapshot {
  active: boolean;
  partySize: ExpeditionPartySize;
  chapterIndex: number;
  chapterCount: number;
  chapterTitle: string;
  chapterSubtitle: string;
  regionNumeral: string;
  regionName: string;
  journeyPct: number;
  elapsedSeconds: number;
  embersLeft: number;
  maxEmbers: number;
  checkpointName: string;
  secretsFoundInChapter: number;
  secretsTotalInChapter: number;
  totalSecretsFound: number;
  totalSecretsPossible: number;
  runesLitInChapter: number;
  runesTotalInChapter: number;
  totalRunesLit: number;
  totalRunesPossible: number;
  questAccepted: boolean;
  npcsAided: number;
  npcsTotal: number;
  hasAstralOre: boolean;
  astralOreTurnedIn: boolean;
  miniBossesSlain: number;
  miniBossesTotal: number;
  miserableBossSlain: boolean;
  rewardChestUnlocked: boolean;
  activeDialogue: ExpeditionDialogueState | null;
  discoveryToast: string;
  discoveryToastSub: string;
  miserableBossActive: boolean;
  miserableBossPhase: 1 | 2 | 3;
  miserableBossName: string;
  miserableBossHp: number;
  miserableBossMaxHp: number;
  miserableBossEnraged: boolean;
  playerDeaths: number;
  allyRevives: number;
  completed: boolean;
  failed: boolean;
  rewardGold: number;
  rewardShards: number;
  rewardBossCores: number;
  playerX: number;
  playerY: number;
  worldWidth: number;
  worldHeight: number;
  landmarks: ExpeditionMapLandmark[];
  allies: Array<{
    id: string;
    name: string;
    characterId: CharacterId;
    hp: number;
    maxHp: number;
    alive: boolean;
    x: number;
    y: number;
    nearPlayer: boolean;
  }>;
}

export function getRegionForX(x: number): ExpeditionRegionDef {
  for (let i = EXPEDITION_REGIONS.length - 1; i >= 0; i--) {
    if (x >= EXPEDITION_REGIONS[i].startX) {
      return EXPEDITION_REGIONS[i];
    }
  }
  return EXPEDITION_REGIONS[0];
}

function makeTorches(pairs: Array<[number, number]>): TorchProp[] {
  return pairs.map(([x, y], i) => ({ x, y, phase: i * 0.95 }));
}

function buildGroundWithChasms(
  worldWidth: number,
  floorY: number,
  gaps: Array<[number, number]>
): Platform[] {
  const plats: Platform[] = [];
  let cursor = 0;
  let idx = 0;
  for (const [gStart, gEnd] of gaps) {
    if (gStart > cursor) {
      plats.push({
        id: `pilgrimage-floor-${idx++}`,
        x: cursor,
        y: floorY,
        w: gStart - cursor,
        h: 260,
        style: cursor >= EXPEDITION_BOSS_ZONE_X - 100 ? 'boss_floor' : 'stone',
      });
    }
    cursor = gEnd;
  }
  if (cursor < worldWidth) {
    plats.push({
      id: `pilgrimage-floor-${idx++}`,
      x: cursor,
      y: floorY,
      w: worldWidth - cursor,
      h: 260,
      style: cursor >= EXPEDITION_BOSS_ZONE_X - 100 ? 'boss_floor' : 'stone',
    });
  }
  return plats;
}

/** 6 hand-placed breakable false walls tucked along the 15,600px Pilgrimage! */
export function getExpeditionSecretWalls(): SecretWall[] {
  const fy = EXPEDITION_FLOOR_Y;
  return [
    {
      id: 'exp-wall-outpost',
      x: 42,
      y: fy - 94,
      w: 38,
      h: 94,
      hp: 3,
      maxHp: 3,
      broken: false,
      flashTimer: 0,
      rewardRelic: false,
    },
    {
      id: 'exp-wall-aqueduct',
      x: 3440,
      y: fy - 94,
      w: 38,
      h: 94,
      hp: 3,
      maxHp: 3,
      broken: false,
      flashTimer: 0,
      rewardRelic: true,
    },
    {
      id: 'exp-wall-crag-ore',
      x: 7180,
      y: 960 - 90,
      w: 38,
      h: 90,
      hp: 4,
      maxHp: 4,
      broken: false,
      flashTimer: 0,
      rewardRelic: false,
    },
    {
      id: 'exp-wall-catacomb-west',
      x: 8920,
      y: 1080 - 90,
      w: 38,
      h: 90,
      hp: 4,
      maxHp: 4,
      broken: false,
      flashTimer: 0,
      rewardRelic: true,
    },
    {
      id: 'exp-wall-catacomb-deep',
      x: 10280,
      y: fy - 94,
      w: 38,
      h: 94,
      hp: 4,
      maxHp: 4,
      broken: false,
      flashTimer: 0,
      rewardRelic: true,
    },
    {
      id: 'exp-wall-causeway-belfry',
      x: 12440,
      y: 940 - 90,
      w: 38,
      h: 90,
      hp: 5,
      maxHp: 5,
      broken: false,
      flashTimer: 0,
      rewardRelic: true,
    },
  ];
}

/**
 * Builds ONE GIANT, CONTINUOUS 15,600px × 1,560px EPIC FANTASY ADVENTURE MAP:
 * "THE PILGRIMAGE OF ASHENVALE"
 * 6 Seamless Regions · 4 Quest NPCs · 3 Sun-Seal Shrines · Astral Ore Side Quest · 4 Bonfires
 * 6 Secret Walls · 2 Gatekeeper Mini-Bosses · Malakor the Unforgiven (3-Phase Hard Final Boss) · Sovereign Reward Chest!
 */
export function createGrandExpeditionWorld(): StageDef {
  const fy = EXPEDITION_FLOOR_Y;

  const theme: StageTheme = {
    skyTop: '#070a14',
    skyBottom: '#161b2d',
    moonColor: '#fde68a',
    parallaxColor: '#0e1322',
    archColor: '#1b2236',
    windowColor: '#f59e0b',
    stoneFill: '#181b26',
    stoneTop: '#4c5775',
    bossFloorTop: '#9f1239',
  };

  const platforms: Platform[] = [
    // Continuous road with dramatic bridged chasms across the 6 regions!
    ...buildGroundWithChasms(EXPEDITION_WORLD_W, fy, [
      [1760, 1920],   // Outpost river gorge
      [3920, 4120],   // Sunken aqueduct gulf
      [6260, 6460],   // High Crag ravine
      [8180, 8360],   // Catacomb drop-chasm
      [11580, 11780], // First causeway abyss
      [12640, 12860], // Second causeway abyss
    ]),

    // =========================================================================
    // REGION I: HEARTHWATCH OUTPOST (x = 0 .. 2200)
    // =========================================================================
    { id: 'r1-rampart-1', x: 640, y: 1180, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'r1-rampart-2', x: 1020, y: 1060, w: 240, h: 18, oneWay: true, style: 'bridge' },
    { id: 'r1-watch-1', x: 1380, y: 1170, w: 260, h: 18, oneWay: true, style: 'stone' },
    { id: 'r1-bridge-gorge', x: 1730, y: 1230, w: 220, h: 16, oneWay: true, style: 'bridge' },
    { id: 'r1-gate-ledge', x: 1980, y: 1120, w: 220, h: 18, oneWay: true, style: 'timber' },

    // =========================================================================
    // REGION II: WHISPERING FEN & SUNKEN AQUEDUCTS (x = 2200 .. 5100)
    // =========================================================================
    { id: 'r2-arch-1', x: 2340, y: 1180, w: 240, h: 18, oneWay: true, style: 'stone' },
    { id: 'r2-arch-2', x: 2820, y: 1160, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'r2-arch-3', x: 3140, y: 1050, w: 240, h: 18, oneWay: true, style: 'bridge' },
    // Mira the Wayfarer Scout's Lookout Tower (y = 940)
    { id: 'r2-mira-tower', x: 3360, y: 940, w: 340, h: 18, oneWay: true, style: 'stone' },
    { id: 'r2-gulf-bridge', x: 3890, y: 1210, w: 260, h: 16, oneWay: true, style: 'bridge', crumbling: true },
    { id: 'r2-high-1', x: 3840, y: 840, w: 260, h: 18, oneWay: true, style: 'bridge' },
    { id: 'r2-high-2', x: 4200, y: 760, w: 260, h: 18, oneWay: true, style: 'stone' },
    // Sun-Seal Shrine I Altar Balcony (y = 680) + Fen Guardian steps
    { id: 'r2-seal1-altar', x: 4540, y: 680, w: 380, h: 18, oneWay: true, style: 'stone' },
    { id: 'r2-mid-1', x: 4260, y: 1120, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'r2-mid-2', x: 4620, y: 940, w: 260, h: 18, oneWay: true, style: 'bridge' },
    { id: 'r2-east-step', x: 4960, y: 1180, w: 220, h: 18, oneWay: true, style: 'stone' },

    // =========================================================================
    // REGION III: THE HIGH CRAGS & SHATTERED SKYBRIDGE (x = 5100 .. 8000)
    // Dramatic vertical mountain climb: 1320 -> 1140 -> 960 -> 800 -> 600!
    // =========================================================================
    { id: 'r3-climb-1', x: 5260, y: 1180, w: 240, h: 18, oneWay: true, style: 'stone' },
    // Bonfire #2 Plateau (Wind-Carved Cairn, y = 1140)
    { id: 'r3-bonfire-ledge', x: 5480, y: 1140, w: 340, h: 20, oneWay: true, style: 'stone' },
    { id: 'r3-climb-2', x: 5880, y: 1020, w: 280, h: 18, oneWay: true, style: 'timber' },
    { id: 'r3-ravine-span', x: 6220, y: 1180, w: 280, h: 16, oneWay: true, style: 'bridge', crumbling: true },
    { id: 'r3-climb-3', x: 6200, y: 900, w: 280, h: 18, oneWay: true, style: 'bridge' },
    // Forgemaster Torin's Mountain Forge Terrace (y = 800)
    { id: 'r3-torin-forge', x: 6520, y: 800, w: 380, h: 20, oneWay: true, style: 'stone' },
    // Lower Crag Cavern hiding Astral Ore behind Secret Wall #3 (y = 960)
    { id: 'r3-ore-cavern', x: 6980, y: 960, w: 460, h: 18, oneWay: true, style: 'crypt_slab' },
    // Skybridge Summit Ascent (y = 690 -> y = 600)
    { id: 'r3-sky-1', x: 6960, y: 700, w: 260, h: 18, oneWay: true, style: 'bridge' },
    { id: 'r3-sky-2', x: 7280, y: 620, w: 260, h: 18, oneWay: true, style: 'bridge' },
    // Sun-Seal Shrine II Summit Platform (y = 600)
    { id: 'r3-seal2-summit', x: 7580, y: 600, w: 360, h: 20, oneWay: true, style: 'stone' },
    // Descent stairs down toward Catacombs
    { id: 'r3-desc-1', x: 7740, y: 860, w: 240, h: 18, oneWay: true, style: 'timber' },
    { id: 'r3-desc-2', x: 7860, y: 1090, w: 240, h: 18, oneWay: true, style: 'stone' },

    // =========================================================================
    // REGION IV: THE ASTRAL CATACOMBS & SUNKEN VAULTS (x = 8000 .. 11000)
    // =========================================================================
    { id: 'r4-bridge-entry', x: 8140, y: 1210, w: 250, h: 16, oneWay: true, style: 'bridge' },
    { id: 'r4-vault-1', x: 8680, y: 1080, w: 360, h: 18, oneWay: true, style: 'crypt_slab' },
    { id: 'r4-vault-2', x: 9120, y: 960, w: 280, h: 18, oneWay: true, style: 'stone' },
    { id: 'r4-vault-3', x: 9480, y: 1120, w: 280, h: 18, oneWay: true, style: 'bridge' },
    { id: 'r4-vault-4', x: 9920, y: 1040, w: 300, h: 18, oneWay: true, style: 'stone' },
    { id: 'r4-vault-5', x: 10260, y: 940, w: 260, h: 18, oneWay: true, style: 'bridge' },
    // Sun-Seal Shrine III Vault Altar (y = 880)
    { id: 'r4-seal3-altar', x: 10540, y: 880, w: 340, h: 18, oneWay: true, style: 'obsidian' },
    { id: 'r4-east-step', x: 10780, y: 1140, w: 240, h: 18, oneWay: true, style: 'stone' },

    // =========================================================================
    // REGION V: THE WEEPING CAUSEWAY & OBSIDIAN GATE (x = 11000 .. 13520)
    // =========================================================================
    { id: 'r5-span-1', x: 11180, y: 1160, w: 280, h: 18, oneWay: true, style: 'stone' },
    { id: 'r5-abyss-1', x: 11540, y: 1210, w: 280, h: 16, oneWay: true, style: 'bridge', crumbling: true },
    { id: 'r5-belfry-1', x: 11880, y: 1080, w: 280, h: 18, oneWay: true, style: 'stone' },
    // High Gatehouse Belfry (Secret Wall #6 + Reliquary at y = 940!)
    { id: 'r5-belfry-2', x: 12220, y: 940, w: 360, h: 18, oneWay: true, style: 'obsidian' },
    { id: 'r5-abyss-2', x: 12610, y: 1210, w: 280, h: 16, oneWay: true, style: 'bridge', crumbling: true },
    { id: 'r5-gate-arch', x: 12940, y: 1120, w: 240, h: 18, oneWay: true, style: 'stone' },

    // =========================================================================
    // REGION VI: SANCTUM OF THE MISERABLE SOVEREIGN (x = 13520 .. 15600)
    // Elevated Cathedral Rafters for escaping Phase III Soul Drain & Gloom Pillars!
    // =========================================================================
    { id: 'r6-rafter-w', x: 13780, y: 1140, w: 230, h: 16, oneWay: true, style: 'rafter' },
    { id: 'r6-rafter-nw', x: 14120, y: 1000, w: 240, h: 16, oneWay: true, style: 'rafter' },
    { id: 'r6-rafter-ne', x: 14560, y: 1000, w: 240, h: 16, oneWay: true, style: 'rafter' },
    { id: 'r6-rafter-e', x: 14900, y: 1140, w: 230, h: 16, oneWay: true, style: 'rafter' },
  ];

  // ===========================================================================
  // HIDING ALCOVES & WAYSIDE DRAPES ALONG THE PILGRIMAGE
  // ===========================================================================
  const hidingSpots: HidingSpot[] = [
    { id: 'exp-h1', x: 1180, y: fy, w: 94, h: 118, kind: 'alcove' },
    { id: 'exp-h2', x: 3040, y: fy, w: 94, h: 118, kind: 'curtain' },
    { id: 'exp-h3', x: 5980, y: fy, w: 94, h: 118, kind: 'alcove' },
    { id: 'exp-h4', x: 9240, y: fy, w: 94, h: 118, kind: 'curtain' },
    { id: 'exp-h5', x: 12120, y: fy, w: 94, h: 118, kind: 'alcove' },
  ];

  // ===========================================================================
  // LONG ADVENTURE ENEMY ENCOUNTERS + 2 GATEKEEPER MINI-BOSSES + HARD FINAL BOSS!
  // ===========================================================================
  const spawns: EnemySpawn[] = [
    // Region I: Outpost Road (light skirmishes after Elder Aldric's gate)
    { type: 'ghoul', x: 1080, y: fy, facing: -1, patrolRadius: 140 },
    { type: 'skeleton', x: 1480, y: fy, facing: -1, patrolRadius: 150 },
    { type: 'bat', x: 1840, y: 1080, facing: -1, patrolRadius: 170 },
    { type: 'skeleton', x: 2120, y: fy, facing: -1, patrolRadius: 120 },

    // Region II: Whispering Fen & Sunken Aqueducts
    { type: 'spore_hopper', x: 2420, y: fy, facing: -1, patrolRadius: 140 },
    { type: 'mycelium_spitter', x: 2940, y: 1160, facing: -1, patrolRadius: 95 },
    { type: 'cap_brute', x: 3260, y: fy, facing: -1, patrolRadius: 150 },
    { type: 'acolyte', x: 3680, y: fy, facing: -1, patrolRadius: 120 },
    { type: 'gargoyle', x: 4010, y: 1020, facing: -1, patrolRadius: 170 },
    { type: 'mycelium_spitter', x: 4320, y: 760, facing: -1, patrolRadius: 90 },
    { type: 'cap_brute', x: 4460, y: fy, facing: -1, patrolRadius: 140 },
    // Regional Mini-Boss #1 guarding Sun-Seal I approach!
    {
      type: 'boss_mushroom_sovereign',
      x: 4860,
      y: fy,
      facing: -1,
      patrolRadius: 240,
      customName: 'Elder Thornback · Fen Guardian',
      isBigBoss: false,
      customHp: 58,
    },

    // Region III: The High Crags & Shattered Skybridge
    { type: 'knight', x: 5340, y: fy, facing: -1, patrolRadius: 140 },
    { type: 'gargoyle', x: 5980, y: 840, facing: -1, patrolRadius: 180 },
    { type: 'dwarf_miner', x: 6020, y: 1020, facing: -1, patrolRadius: 110 },
    { type: 'wraith', x: 6360, y: 780, facing: -1, patrolRadius: 180 },
    { type: 'dwarf_sapper', x: 7060, y: 960, facing: -1, patrolRadius: 110 },
    { type: 'runed_golem', x: 7340, y: fy, facing: -1, patrolRadius: 160 },
    { type: 'gargoyle', x: 7420, y: 500, facing: -1, patrolRadius: 180 },
    { type: 'knight', x: 7680, y: 600, facing: -1, patrolRadius: 110 },

    // Region IV: The Astral Catacombs
    { type: 'dwarf_miner', x: 8520, y: fy, facing: -1, patrolRadius: 140 },
    { type: 'runed_golem', x: 8840, y: 1080, facing: -1, patrolRadius: 120 },
    { type: 'wraith', x: 9260, y: 880, facing: -1, patrolRadius: 170 },
    { type: 'dwarf_sapper', x: 9380, y: fy, facing: -1, patrolRadius: 140 },
    { type: 'acolyte', x: 10040, y: 1040, facing: -1, patrolRadius: 110 },
    { type: 'runed_golem', x: 10180, y: fy, facing: -1, patrolRadius: 140 },
    // Regional Mini-Boss #2 guarding Sun-Seal III!
    {
      type: 'boss_dwarf_king',
      x: 10720,
      y: fy,
      facing: -1,
      patrolRadius: 240,
      customName: 'Arch-Warden Borin · The Oathbound',
      isBigBoss: false,
      customHp: 74,
    },

    // Region V: The Weeping Causeway
    { type: 'knight', x: 11280, y: fy, facing: -1, patrolRadius: 150 },
    { type: 'gargoyle', x: 11680, y: 1020, facing: -1, patrolRadius: 180 },
    { type: 'blood_berserker', x: 11980, y: fy, facing: -1, patrolRadius: 160 },
    { type: 'acolyte', x: 12020, y: 1080, facing: -1, patrolRadius: 110 },
    { type: 'ice_juggernaut', x: 12440, y: fy, facing: -1, patrolRadius: 140 },
    { type: 'wraith', x: 12760, y: 1000, facing: -1, patrolRadius: 180 },
    { type: 'blood_berserker', x: 13000, y: fy, facing: -1, patrolRadius: 120 },

    // Region VI: THE HARD 3-PHASE FINAL BOSS — MALAKOR THE UNFORGIVEN!
    {
      type: 'boss_malakor',
      x: 14720,
      y: fy - 30,
      facing: -1,
      patrolRadius: 680,
      customName: 'Malakor the Unforgiven · The Miserable Sovereign',
      isBigBoss: true,
      customHp: 165,
      customScaleW: 102,
      customScaleH: 146,
    },
  ];

  // ===========================================================================
  // INTERACTABLES: 4 NPCs, 4 BONFIRES, 3 SUN-SEALS, ASTRAL ORE, SECRET CACHES & GRAND REWARD!
  // ===========================================================================
  const interactables: Interactable[] = [
    // 4 Quest NPCs stationed across the journey
    ...EXPEDITION_NPCS.map((npc) => ({
      id: npc.id,
      kind: 'expedition_npc' as const,
      x: npc.x,
      y: npc.y,
      label: `Speak with ${npc.name} (${npc.role})`,
      used: false,
    })),

    // 4 Souls-like Bonfire Checkpoints spaced evenly across the 15,600px pilgrimage
    {
      id: 'exp-bonfire-aqueduct',
      kind: 'expedition_bonfire',
      x: 2640,
      y: fy,
      label: 'Kindle Aqueduct Watchfire (Checkpoint #1 & Party Heal)',
      used: false,
    },
    {
      id: 'exp-bonfire-crags',
      kind: 'expedition_bonfire',
      x: 5640,
      y: 1140,
      label: 'Kindle Wind-Carved Cairn (Checkpoint #2 & Party Heal)',
      used: false,
    },
    {
      id: 'exp-bonfire-catacombs',
      kind: 'expedition_bonfire',
      x: 8580,
      y: fy,
      label: 'Kindle Catacomb Brazier (Checkpoint #3 & Party Heal)',
      used: false,
    },
    {
      id: 'exp-bonfire-sanctum',
      kind: 'expedition_bonfire',
      x: 13260,
      y: fy,
      label: 'Kindle Gate of Sorrows Bonfire (Final Checkpoint before Malakor!)',
      used: false,
    },

    // 3 Ancient Sun-Seal Shrines (Main Quest Objectives — each weakens Malakor by -10%!)
    {
      id: 'exp-seal-glade',
      kind: 'expedition_rune',
      x: 4720,
      y: 680,
      label: 'Awaken Sun-Seal I · The Glade Seal (-10% Boss Armor)',
      used: false,
    },
    {
      id: 'exp-seal-skybridge',
      kind: 'expedition_rune',
      x: 7760,
      y: 600,
      label: 'Awaken Sun-Seal II · The Skybridge Seal (-10% Boss Armor)',
      used: false,
    },
    {
      id: 'exp-seal-catacombs',
      kind: 'expedition_rune',
      x: 10700,
      y: 880,
      label: 'Awaken Sun-Seal III · The Crypt Seal (-10% Boss Armor)',
      used: false,
    },

    // Side-Quest Item for Forgemaster Torin: Pure Astral Ore Vein (behind Secret Wall #3!)
    {
      id: 'exp-quest-astral-ore',
      kind: 'expedition_quest_item',
      x: 7340,
      y: 960,
      label: 'Mine Pure Astral Ore (Return to Forgemaster Torin!)',
      used: false,
    },

    // Hidden High-Ledge Reliquaries & Wayfarer Supplies
    {
      id: 'exp-secret-cache-fen',
      kind: 'secret_cache',
      x: 3560,
      y: fy,
      label: 'Smuggler Aqueduct Reliquary (Secret Treasure)',
      used: false,
      isBigBossRelic: true,
    },
    {
      id: 'exp-secret-cache-belfry',
      kind: 'secret_cache',
      x: 12520,
      y: 940,
      label: 'Gatehouse Belfry Reliquary (Secret Treasure)',
      used: false,
      isBigBossRelic: true,
    },
    {
      id: 'exp-chest-outpost',
      kind: 'chest',
      x: 1120,
      y: 1060,
      label: 'Outpost Pilgrim Supply Chest',
      used: false,
    },
    {
      id: 'exp-fountain-crags',
      kind: 'fountain',
      x: 6820,
      y: 800,
      label: 'Mountain Spring Font (Restore HP & MP)',
      used: false,
    },
    {
      id: 'exp-brazier-catacombs',
      kind: 'brazier',
      x: 9240,
      y: 960,
      label: 'Astral Mana Brazier',
      used: false,
    },

    // GRAND QUEST REWARD CHEST — Unlocks once Malakor the Unforgiven is Slain!
    {
      id: 'exp-grand-reward',
      kind: 'expedition_reward',
      x: 15380,
      y: fy,
      label: 'Claim the Sovereign Crown & Grand Pilgrimage Spoils',
      used: false,
      locked: true,
    },
  ];

  const torches = makeTorches([
    [220, fy - 125], [640, fy - 125], [1480, fy - 125],
    [2640, fy - 125], [3480, 940 - 115], [4720, 680 - 115],
    [5640, 1140 - 115], [6680, 800 - 115], [7760, 600 - 115],
    [8580, fy - 125], [9660, fy - 125], [10700, 880 - 115],
    [11420, fy - 125], [12340, 940 - 115], [13260, fy - 125],
    [13820, fy - 135], [14360, fy - 135], [14920, fy - 135], [15380, fy - 135],
  ]);

  return {
    index: 0,
    roomNumber: 1,
    raidId: 'nocturne_castle',
    environment: 'castle',
    isBigBossRoom: true,
    name: 'The Pilgrimage of Ashenvale',
    bossName: 'Malakor the Unforgiven · The Miserable Sovereign',
    worldWidth: EXPEDITION_WORLD_W,
    worldHeight: EXPEDITION_WORLD_H,
    floorY: fy,
    bossZoneStartX: EXPEDITION_BOSS_ZONE_X,
    exitDoorX: 15380,
    theme,
    platforms,
    torches,
    hidingSpots,
    interactables,
    createEnemies: (hpMult = 1, flatHp = 0) => buildEnemies(spawns, 3, hpMult, flatHp),
  };
}

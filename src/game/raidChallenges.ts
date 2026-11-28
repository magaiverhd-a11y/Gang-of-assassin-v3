export type RaidChallengeId =
  | 'thick_horde'
  | 'elite_surge'
  | 'no_healing'
  | 'cursed_forced'
  | 'timer'
  | 'elemental_surge'
  | 'one_life';

export interface RaidChallengeDef {
  id: RaidChallengeId;
  name: string;
  tag: string;
  description: string;
  goldPct: number;
  relicChance: number;
  chestBump: number;
  shardPct: number;
}

/** The seven raid challenges from the raid-modifiers mockup. Bonuses add together. */
export const RAID_CHALLENGES: RaidChallengeDef[] = [
  {
    id: 'thick_horde',
    name: 'Thick Horde',
    tag: 'Enemies +HP',
    description: 'All foes have 40% more HP, on top of the raid-order scaling.',
    goldPct: 25,
    relicChance: 0,
    chestBump: 0,
    shardPct: 10,
  },
  {
    id: 'elite_surge',
    name: 'Elite Surge',
    tag: 'Elites more often',
    description: 'Elite enemies appear much more often. Elites are worth 2 XP instead of 1.',
    goldPct: 15,
    relicChance: 20,
    chestBump: 0,
    shardPct: 0,
  },
  {
    id: 'no_healing',
    name: 'No Room Healing',
    tag: 'No healing between rooms',
    description: 'Room regen is off and fountains are sealed. You keep only what you heal in a fight.',
    goldPct: 35,
    relicChance: 5,
    chestBump: 1,
    shardPct: 0,
  },
  {
    id: 'cursed_forced',
    name: 'Shattered Path',
    tag: 'Cursed rooms forced',
    description: 'Every chamber is a Shattered Mirror Cathedral, with its extra shards, core, and pact shrine.',
    goldPct: 20,
    relicChance: 15,
    chestBump: 0,
    shardPct: 0,
  },
  {
    id: 'timer',
    name: 'Blood Clock',
    tag: 'Timer',
    description: 'Each room has a timer. If it runs out, the raid fails.',
    goldPct: 20,
    relicChance: 0,
    chestBump: 1,
    shardPct: 0,
  },
  {
    id: 'elemental_surge',
    name: 'Elemental Surge',
    tag: '12-element surge',
    description: 'Each room surges with one of the 12 elements. Foes strike with that element.',
    goldPct: 15,
    relicChance: 10,
    chestBump: 0,
    shardPct: 0,
  },
  {
    id: 'one_life',
    name: 'One Life',
    tag: 'No second chance',
    description: 'If your hero falls, the run is over. There is no camp rescue. This stays on for the rest of the run.',
    goldPct: 50,
    relicChance: 20,
    chestBump: 1,
    shardPct: 0,
  },
];

export const CHEST_TIER_NAMES = ['Common Chest', 'High-Road Cache', 'Relic Chest', 'Grand Raid Relic'] as const;

export interface ChallengeReward {
  goldPct: number;
  relicChance: number;
  chestTier: number;
  chestName: string;
  shardPct: number;
}

export function challengeReward(ids: readonly RaidChallengeId[]): ChallengeReward {
  let goldPct = 0;
  let relicChance = 0;
  let chestBump = 0;
  let shardPct = 0;
  const on = new Set(ids);
  for (const mod of RAID_CHALLENGES) {
    if (!on.has(mod.id)) continue;
    goldPct += mod.goldPct;
    relicChance += mod.relicChance;
    chestBump += mod.chestBump;
    shardPct += mod.shardPct;
  }
  const chestTier = Math.min(3, chestBump);
  return {
    goldPct,
    relicChance,
    chestTier,
    chestName: CHEST_TIER_NAMES[chestTier],
    shardPct,
  };
}

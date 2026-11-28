import type { BaseElementId } from './types';

/** Single affinity: 1, 2, 4, 6, then 10 at level 5. */
export const SINGLE_STRENGTH = [0, 1, 2, 4, 6, 10] as const;
/** Fused parent: 1, 1, 2, 2. Level 4 stays at rank 2. */
export const FUSED_STRENGTH = [0, 1, 1, 2, 2] as const;

export function perkStrength(
  baseElements: readonly BaseElementId[],
  combined: string | null,
  affinityLevel: number,
  element: BaseElementId
): number {
  if (!baseElements.includes(element)) return 0;
  const fused = Boolean(combined);
  const cap = fused ? 4 : 5;
  const level = Math.max(0, Math.min(cap, affinityLevel));
  return fused ? FUSED_STRENGTH[level] : SINGLE_STRENGTH[level];
}

export interface AffinityPerk {
  name: string;
  perk: string;
  shortDesc: string;
  description: string;
}

const ceiling =
  'A single element deepened to level 5 reaches rank 10 and its capstone. A fusion keeps this perk, but that parent stops at rank 2.';

export const AFFINITY_PERKS: Record<BaseElementId, AffinityPerk> = {
  fire: {
    name: 'Fire',
    perk: 'Crit damage and hotter burns',
    shortDesc: 'Crit damage +8% per rank. Burns last +0.3s per rank. Level 5: crits reignite the foe.',
    description: `Crit damage rises 8% per rank, and your burns last 0.3s longer per rank. Level 5 capstone: a critical hit reignites the foe. ${ceiling}`,
  },
  air: {
    name: 'Air',
    perk: 'Speed and cooldown',
    shortDesc: 'Move speed +4% and cooldown recovery +3% per rank. Level 5: attacks start sooner.',
    description: `You are quicker: +4% move speed and +3% cooldown recovery per rank. Level 5 capstone: basic attacks start sooner. ${ceiling}`,
  },
  earth: {
    name: 'Earth',
    perk: 'Max HP and armor',
    shortDesc: '+1 Max HP when taken or deepened. Armor each room equals your rank. Level 5: +3 more Max HP.',
    description: `Taking Earth, and each deepen of a single Earth affinity, grants +1 Max HP. Armor shields at the start of each room equal your rank (10 at level 5, 2 in a maxed fusion). Level 5 capstone: +3 more Max HP. ${ceiling}`,
  },
  water: {
    name: 'Water',
    perk: 'Jump',
    shortDesc: 'Jump height +6% per rank. Level 5: one extra air jump.',
    description: `The tide lifts you: jump height +6% per rank. Level 5 capstone: one extra air jump. ${ceiling}`,
  },
  light: {
    name: 'Light',
    perk: 'Boss damage',
    shortDesc: 'Damage against bosses +6% per rank. Level 5: +2 extra damage on boss hits.',
    description: `Hits against bosses deal +6% damage per rank. Level 5 capstone: those hits also deal +2 damage. ${ceiling}`,
  },
  shadow: {
    name: 'Shadow',
    perk: 'Execute',
    shortDesc: 'Execute line is 8% + 4% of max HP per rank. Execute damage +10% per rank. Level 5: front executes.',
    description: `Assassinations trigger under 8% of max HP plus 4% per rank, and execute damage rises 10% per rank. Level 5 capstone: any hero can execute from the front under that line. ${ceiling}`,
  },
  storm: {
    name: 'Storm',
    perk: 'Crit chance',
    shortDesc: 'Crit chance +3% per rank. Level 5: crits shock the foe for a short stun.',
    description: `Crit chance rises 3% per rank. Level 5 capstone: a critical hit also stuns for a moment. ${ceiling}`,
  },
  glacial: {
    name: 'Glacial',
    perk: 'Dodge and freeze',
    shortDesc: 'Dodge +4% per rank. Chills and freezes last longer. Level 5: a dodge chills the attacker.',
    description: `Dodge chance rises 4% per rank, and your chills and freezes last longer. Level 5 capstone: dodging chills the attacker. ${ceiling}`,
  },
  venom: {
    name: 'Venom',
    perk: 'Poison',
    shortDesc: 'Poison ticks hit harder as the rank climbs. Level 5: poison can stack to 5.',
    description: `Poison ticks deal extra damage as the rank climbs (half the rank, rounded down). Level 5 capstone: poison can stack to 5. ${ceiling}`,
  },
  blood: {
    name: 'Blood',
    perk: 'Lifesteal',
    shortDesc: 'Kills restore 1 HP more often as the rank climbs. Level 5: every kill heals, and every 4th hit heals.',
    description: `Kills restore 1 HP. Higher rank means fewer kills between heals, down to every kill at rank 10. Level 5 capstone: every 4th hit also restores 1 HP. ${ceiling}`,
  },
  metal: {
    name: 'Metal',
    perk: 'Gold find',
    shortDesc: 'Coins, shards, and kills pay more as the rank climbs. Level 5: every kill drops 2 gold.',
    description: `Gold and shard drops rise 8% per rank. From rank 6, kills also drop gold. Level 5 capstone: every kill drops 2 gold. ${ceiling}`,
  },
  arcane: {
    name: 'Arcane',
    perk: 'Spell damage',
    shortDesc: 'Spell damage +6% per rank. Level 5: a spell hit restores 1 MP.',
    description: `Spells deal +6% damage per rank. Level 5 capstone: a spell hit restores 1 MP. ${ceiling}`,
  },
};

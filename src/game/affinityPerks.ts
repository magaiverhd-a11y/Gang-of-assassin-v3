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

export const AFFINITY_PERKS: Record<BaseElementId, AffinityPerk> = {
  fire: {
    name: 'Fire',
    perk: 'Crit damage & burns',
    shortDesc: '+8% crit DMG & +0.3s burn per rank · Lv 5: crits reignite.',
    description: '+8% crit damage and +0.3s burn duration per rank. Lv 5: critical hits reignite foes.',
  },
  air: {
    name: 'Air',
    perk: 'Speed & cooldowns',
    shortDesc: '+4% move speed & +3% cooldown speed per rank · Lv 5: faster attacks.',
    description: '+4% move speed and +3% cooldown recovery per rank. Lv 5: basic attacks start faster.',
  },
  earth: {
    name: 'Earth',
    perk: 'Max HP & armor',
    shortDesc: '+1 Max HP & room armor per rank · Lv 5: +3 bonus Max HP.',
    description: '+1 Max HP per level and armor shields each room equal to rank. Lv 5: +3 extra Max HP.',
  },
  water: {
    name: 'Water',
    perk: 'Jump & air lift',
    shortDesc: '+6% jump height per rank · Lv 5: +1 extra air jump.',
    description: '+6% jump height per rank. Lv 5: grants one extra air jump.',
  },
  light: {
    name: 'Light',
    perk: 'Boss slayer',
    shortDesc: '+6% boss DMG per rank · Lv 5: +2 bonus DMG on boss hits.',
    description: '+6% damage against bosses per rank. Lv 5: boss hits deal +2 bonus damage.',
  },
  shadow: {
    name: 'Shadow',
    perk: 'Assassinate & execute',
    shortDesc: 'Wider execute threshold & +10% execute DMG · Lv 5: front executes.',
    description: 'Execute threshold rises 4% per rank and execute damage rises 10% per rank. Lv 5: execute from the front.',
  },
  storm: {
    name: 'Storm',
    perk: 'Crit chance & shock',
    shortDesc: '+3% crit chance per rank · Lv 5: crits briefly stun.',
    description: '+3% crit chance per rank. Lv 5: critical hits shock-stun enemies.',
  },
  glacial: {
    name: 'Glacial',
    perk: 'Dodge & freeze',
    shortDesc: '+4% dodge & longer chills/freezes · Lv 5: dodges chill attackers.',
    description: '+4% dodge chance per rank and longer chills/freezes. Lv 5: dodging chills the attacker.',
  },
  venom: {
    name: 'Venom',
    perk: 'Poison',
    shortDesc: 'Stronger poison ticks per rank · Lv 5: stacks up to 5.',
    description: 'Poison ticks deal more damage with rank. Lv 5: poison stacks up to 5.',
  },
  blood: {
    name: 'Blood',
    perk: 'Lifesteal',
    shortDesc: 'Restore 1 HP on kills · Lv 5: heal every kill & every 4th hit.',
    description: 'Kills restore 1 HP more frequently with rank. Lv 5: every kill and every 4th hit heals 1 HP.',
  },
  metal: {
    name: 'Metal',
    perk: 'Gold & shards',
    shortDesc: '+8% gold & shard drops · Lv 5: every kill drops 2 gold.',
    description: '+8% gold and shard drops per rank. Lv 5: every kill drops 2 gold.',
  },
  arcane: {
    name: 'Arcane',
    perk: 'Spell power & MP',
    shortDesc: '+6% spell DMG per rank · Lv 5: spell hits restore 1 MP.',
    description: '+6% spell damage per rank. Lv 5: spell hits restore 1 MP.',
  },
};

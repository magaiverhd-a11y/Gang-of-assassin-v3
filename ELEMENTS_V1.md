# Elements v1

Twelve elements. Hits check weakness and resistance, then leave a status.

## Damage

- Weak: the hit deals **1.5×** damage and the number says **WEAK**.
- Resist: the hit deals **0.65×** damage (at least 1) and the number says **RESIST**.
- A weakness beats a resistance when more than one element is on the hit.
- This works both ways: your element against the foe, and the foe’s element against you.
- Each foe has an element from its kind and the raid.

## Status on a hit

| Element | Effect |
| --- | --- |
| Fire | Burn. 1 damage about every 0.85s for 3.2s. |
| Water | Chill first (about 38% slower). A second chill, or ice, locks you still for a short freeze. |
| Glacial | Chill and a short freeze on the first hit. |
| Air | A very short stun. |
| Storm | A short shock stun. |
| Earth | A slightly longer stun. |
| Metal | A short stagger stun. |
| Venom | Poison. Stacks up to 3. Each stack is 1 damage per tick. |
| Blood | The same poison stacks (shown as bleed in the element list). |
| Light, Shadow, Arcane | Blind. Foes miss some attacks. You miss some swings, and the screen darkens. |

Icons and a countdown sit on the unit. Your own timers also sit on the side panel.

## Where to look

Open the built game with `?elementsPreview=1` to see a weak hit, a resisted hit, and every status at once.

## Affinity perks

Each element has one perk. No two elements share a perk. Rank follows affinity level.

Single ranks: 1, 2, 4, 6, 10. Level 5 is the capstone.
Fusion ranks for each parent: 1, 1, 2, 2. A fusion also keeps its unique payoff.

| Element | Perk |
| --- | --- |
| Fire | Crit damage +8% per rank. Burns last +0.3s per rank. Level 5: crits reignite. |
| Air | Speed +4% and cooldown recovery +3% per rank. Level 5: attacks start sooner. |
| Earth | +1 Max HP when taken or deepened. Armor each room equals rank. Level 5: +3 more Max HP. |
| Water | Jump +6% per rank. Level 5: one extra air jump. |
| Light | Boss damage +6% per rank. Level 5: +2 damage on boss hits. |
| Shadow | Execute line 8% + 4% of max HP per rank. Execute damage +10% per rank. Level 5: front executes. |
| Storm | Crit chance +3% per rank. Level 5: crits stun. |
| Glacial | Dodge +4% per rank. Chills and freezes last longer. Level 5: a dodge chills the attacker. |
| Venom | Poison ticks gain extra damage. Level 5: stacks to 5. |
| Blood | Kills heal 1 HP more often as rank climbs. Level 5: every kill heals, and every 4th hit heals. |
| Metal | Gold and shards +8% per rank. Level 5: every kill drops 2 gold. |
| Arcane | Spell damage +6% per rank. Level 5: a spell hit restores 1 MP. |

A single Air at level 5 is +40% speed. A fusion that includes Air, at level 4, is +8% speed, plus the other parent at rank 2, plus that fusion's own payoff.

## All 66 fusions

Each pair has one payoff. No two payoffs are the same. A single affinity can reach level 5 (rank 10). Fusing spends one level, and the fused affinity then stops at 4 (rank 2 on each parent).

| Fusion | Elements | Payoff |
| --- | --- | --- |
| Steam | water + fire | Chill lasts 1s longer. |
| Mist | water + air | Chill lasts 2s longer. |
| Nature | water + earth | Chill lasts 3s longer. |
| Prism | water + light | Every 2nd hit restores 1 MP. |
| Abyss | water + shadow | Every 3rd hit restores 1 MP. |
| Maelstrom | water + storm | Every 4th hit restores 1 MP. |
| Permafrost | water + glacial | Every 5th hit restores 1 MP. |
| Mire | water + venom | Every 6th hit restores 1 MP. |
| Ichor | water + blood | +1 max MP when you fuse. |
| Quicksilver | water + metal | +2 max MP when you fuse. |
| Glass Tide | water + arcane | +3 max MP when you fuse. |
| Wildfire | fire + air | Burns last 1s longer. |
| Magma | fire + earth | Burns last 2s longer. |
| Solar | fire + light | Burns last 3s longer. |
| Hellfire | fire + shadow | Spells deal +1 damage. |
| Plasma | fire + storm | Spells deal +2 damage. |
| Frostburn | fire + glacial | Spells deal +3 damage. |
| Plaguefire | fire + venom | +3% crit chance. |
| Sanguine Flame | fire + blood | +5% crit chance. |
| Molten Steel | fire + metal | +7% crit chance. |
| Starfire | fire + arcane | +9% crit chance. |
| Sandstorm | air + earth | +4% move speed. |
| Dawn Wind | air + light | +6% move speed. |
| Phantom | air + shadow | +8% move speed. |
| Tempest | air + storm | +10% move speed. |
| Blizzard | air + glacial | +12% move speed. |
| Miasma | air + venom | +8% knockback. |
| Crimson Gale | air + blood | +14% knockback. |
| Razorwind | air + metal | +20% knockback. |
| Star Gust | air + arcane | +26% knockback. |
| Crystal | earth + light | +1 armor at the start of each room. |
| Obsidian | earth + shadow | +2 armor at the start of each room. |
| Thunderquake | earth + storm | +3 armor at the start of each room. |
| Tundra | earth + glacial | +1 max HP when you fuse. |
| Rotstone | earth + venom | +2 max HP when you fuse. |
| Crimson Titan | earth + blood | +3 max HP when you fuse. |
| Adamant | earth + metal | Weapon skill [3] deals +1 damage. |
| Runestone | earth + arcane | Weapon skill [3] deals +2 damage. |
| Eclipse | light + shadow | +6% damage against bosses. |
| Dawn Arc | light + storm | +10% damage against bosses. |
| Aurora | light + glacial | +14% damage against bosses. |
| Radiant Blight | light + venom | +18% damage against bosses. |
| Seraphic Blood | light + blood | +11% crit chance. |
| Gilded Aegis | light + metal | Blind lasts 1s longer. |
| Chapel Light | light + arcane | Blind lasts 2s longer. |
| Grave Spark | shadow + storm | Blind lasts 3s longer. |
| Black Ice | shadow + glacial | Every 3rd kill restores 1 HP. |
| Nightshade | shadow + venom | Every 4th kill restores 1 HP. |
| Bloodmoon | shadow + blood | Every 5th kill restores 1 HP. |
| Dusksteel | shadow + metal | Every 6th kill restores 1 HP. |
| Void Star | shadow + arcane | Every 7th kill restores 1 HP. |
| Sleet Volley | storm + glacial | Stuns last 0.1s longer. |
| Vitriol Rain | storm + venom | Stuns last 0.2s longer. |
| Scarlet Squall | storm + blood | Stuns last 0.3s longer. |
| Magnet Arc | storm + metal | Skill and spell cooldowns recover 3% faster. |
| Rune Circuit | storm + arcane | Skill and spell cooldowns recover 5% faster. |
| Rimeblight | glacial + venom | The first poison hit adds 1 extra stack. |
| Frostvein | glacial + blood | Basic attacks deal +1 damage. |
| Cryosteel | glacial + metal | Weapon skill [3] deals +3 damage. |
| Moon Rime | glacial + arcane | +4 max MP when you fuse. |
| Hematoxin | venom + blood | The first poison hit adds 2 extra stacks. |
| Rustbane | venom + metal | Potions heal +1. |
| Eldritch Blight | venom + arcane | Potions heal +2. |
| Iron Siphon | blood + metal | Skill and spell cooldowns recover 7% faster. |
| Hemomancy | blood + arcane | Skill and spell cooldowns recover 9% faster. |
| Chrono-Forge | metal + arcane | Skill and spell cooldowns recover 11% faster. |

import { LoreFragmentDef, RaidId } from './types';

export const LORE_STORAGE_KEY = 'crimson_nocturne_collected_lore_v1';

export const LORE_FRAGMENTS: LoreFragmentDef[] = [
  // 1. Nocturne Castle
  {
    id: 'nocturne_1',
    raidId: 'nocturne_castle',
    order: 1,
    title: 'Ledger of the Red Tithe',
    excerpt: 'Every winter moon, Lord Valerius demanded a chalice of blood from the valley bailiffs—and returned their couriers hollow-eyed and ageless.',
  },
  {
    id: 'nocturne_2',
    raidId: 'nocturne_castle',
    order: 2,
    title: 'Clockwork Wardens',
    excerpt: 'When living guards began deserting the upper parapets, the castle artificers bound brass pistons to captive shades so the halls would never sleep.',
  },
  {
    id: 'nocturne_3',
    raidId: 'nocturne_castle',
    order: 3,
    title: 'The Shattered Choir',
    excerpt: 'Stained glass in the nave still hums at midnight. The bells were melted down to cast Baron Bloodfang’s dueling blades.',
  },
  {
    id: 'nocturne_4',
    raidId: 'nocturne_castle',
    order: 4,
    title: 'Valerius’s Pact',
    excerpt: 'Before the Eclipse opened, Valerius drank from a fallen star-chalice. He believed he had conquered dusk—until dusk claimed his throne.',
  },

  // 2. Goblin Dark Fortress
  {
    id: 'goblin_1',
    raidId: 'goblin_camp',
    order: 1,
    title: 'Grotesque Swarm of the Gate',
    excerpt: 'Small, gnarled, and fragile alone—yet behind the iron-spike gatehouse they breed in pitch-dark kennels and hunt in shrieking packs called forth by bone war-horns.',
  },
  {
    id: 'goblin_2',
    raidId: 'goblin_camp',
    order: 2,
    title: 'The Soot-Barracks & Flesh-Kennels',
    excerpt: 'Past Kragmash’s slaughter-halls lie the barracks where Drillmaster Gnaw-Spine rings his iron bell, unleashing feral skulkers from barred pits to tear apart intruders.',
  },
  {
    id: 'goblin_3',
    raidId: 'goblin_camp',
    order: 3,
    title: 'The Hanging Prisons',
    excerpt: 'Border towns believed their missing kin were only held for ransom. Yet beneath the fortress hang hundreds of iron cages—and Warden Bone-Rattle never sends them home.',
  },
  {
    id: 'goblin_4',
    raidId: 'goblin_camp',
    order: 4,
    title: 'The Macabre Rite of Malgrok',
    excerpt: 'At the deepest pit waits the horrifying truth: High Shaman Malgrok offers captive souls inside a blood-etched circle to stir a many-eyed Old God slumbering in the abyss below.',
  },

  // 3. Weeping Necropolis
  {
    id: 'necropolis_1',
    raidId: 'weeping_necropolis',
    order: 1,
    title: 'Tombs of the Ancient Slumber',
    excerpt: 'Every sarcophagus lid in the outer graveyard has been pushed open from within—and beneath the central grate, strange midnight music still echoes from a hidden crypt.',
  },
  {
    id: 'necropolis_2',
    raidId: 'weeping_necropolis',
    order: 2,
    title: 'Choir of the Wailing Banshee',
    excerpt: 'Vespera trapped the grief of a drowned abbey inside silver belfry bells. When a bronze bell tolls, the banshee’s shriek wakes the slumbering dead.',
  },
  {
    id: 'necropolis_3',
    raidId: 'weeping_necropolis',
    order: 3,
    title: 'Offerings to the Arch-Lich',
    excerpt: 'Deep across the chained bone-chasm, cowled plague-monks kneel before skull braziers, pouring harvested soul-chalices upward to feed the Lich’s phylactery.',
  },
  {
    id: 'necropolis_4',
    raidId: 'weeping_necropolis',
    order: 4,
    title: 'The Bound Phylactery of Vespera',
    excerpt: 'Vespera’s locket holds a braided chorus of ancient sovereigns—allowing the Arch-Lich to knit shattered tombs back into juggernauts and banshees alike.',
  },

  // 4. Brimstone Sanctum
  {
    id: 'brimstone_1',
    raidId: 'brimstone_sanctum',
    order: 1,
    title: 'Descent Into the Throat',
    excerpt: 'The outer Crater Rim still smells of hammered steel, but every shaft downward grows hotter—where pouring lava cataracts swallow whole smelter chains.',
  },
  {
    id: 'brimstone_2',
    raidId: 'brimstone_sanctum',
    order: 2,
    title: 'Crossing the Molten Sea',
    excerpt: 'Halfway into the mountain the stone floor vanishes altogether, leaving only chained catwalks and roaring thermal vents above a churning ocean of liquid fire.',
  },
  {
    id: 'brimstone_3',
    raidId: 'brimstone_sanctum',
    order: 3,
    title: 'Mantle Pressure',
    excerpt: 'Inside the deepest Mantle Chambers, Cinder Seraphs and Crucible Slag-Golems guard the pressurized crystal veins feeding the volcano’s living heart.',
  },
  {
    id: 'brimstone_4',
    raidId: 'brimstone_sanctum',
    order: 4,
    title: 'The Colossal Core Golem',
    excerpt: 'At the very bottom lies the Molten Core—and Ignis, a mountain-sized Fire Golem forged from cracked obsidian and a sun-bright heart of liquid magma.',
  },

  // 5. The Mushroom Kingdom
  {
    id: 'mushroom_1',
    raidId: 'mushroom_kingdom',
    order: 1,
    title: 'Mycelial Chorus',
    excerpt: 'The roots beneath the bioluminescent caps whisper in a slow, sweet rhythm. Travelers who linger too long forget their own names.',
  },
  {
    id: 'mushroom_2',
    raidId: 'mushroom_kingdom',
    order: 2,
    title: 'Spore-Keeper’s Warning',
    excerpt: 'Never crush a crimson cap indoors. Its spores remember every footstep and guide the Toadstool Rollers straight to your camp.',
  },
  {
    id: 'mushroom_3',
    raidId: 'mushroom_kingdom',
    order: 3,
    title: 'The Canopy Bloom',
    excerpt: 'When sunlight vanished during the first Eclipse, the royal toadstools grew taller than cathedrals, feeding on moon-dew and fallen armor.',
  },
  {
    id: 'mushroom_4',
    raidId: 'mushroom_kingdom',
    order: 4,
    title: 'Crown of Amanita',
    excerpt: 'Sporelord Amanita was once a forest druid who merged with the oldest root-crown to preserve the grove—only to become its jealous monarch.',
  },

  // 6. Sand Fortress
  {
    id: 'sand_1',
    raidId: 'sand_fortress',
    order: 1,
    title: 'Children of the Blinding Sun',
    excerpt: 'Where outsiders collapse from heatstroke, the Sand People thrive—forging sun-mirrors atop their fortress spires and fighting in coordinated mirage ambushes.',
  },
  {
    id: 'sand_2',
    raidId: 'sand_fortress',
    order: 2,
    title: 'Tactics of the Mirage-Blades',
    excerpt: 'Never charge a Sand-Thief head-on. Their archers lead every sprint, and their stalkers vanish into heat-shimmer to strike from behind your guard.',
  },
  {
    id: 'sand_3',
    raidId: 'sand_fortress',
    order: 3,
    title: 'The Focused Zenith',
    excerpt: 'Golden obelisks ring the inner amphitheater, bending noon sunlight into searing pillars capable of melting plate steel in a heartbeat.',
  },
  {
    id: 'sand_4',
    raidId: 'sand_fortress',
    order: 4,
    title: 'Sovereign of the Zenith',
    excerpt: 'Pharaoh-Khan Sethra bound the desert’s hottest zenith into his royal scarab—unleashing solar flares and mirage legions on any challenger who reaches his dais.',
  },

  // 7. Alien Ship
  {
    id: 'alien_1',
    raidId: 'alien_ship',
    order: 1,
    title: 'Telemetry Log 00-X',
    excerpt: '“Atmospheric breach complete. Local biosphere exhibits anomalous arcane resonance. Deploying harvester drones to collect sovereign relics.”',
  },
  {
    id: 'alien_2',
    raidId: 'alien_ship',
    order: 2,
    title: 'Gravity Well Notes',
    excerpt: 'The mothership’s decks bend gravity along cyan conduit rails, letting Xeno Leapers stalk ceilings as easily as iron floors.',
  },
  {
    id: 'alien_3',
    raidId: 'alien_ship',
    order: 3,
    title: 'Specimen Vault VII',
    excerpt: 'Rows of stasis cylinders hold shattered blades and glowing ores from a hundred conquered worlds—labeled only by energy yield.',
  },
  {
    id: 'alien_4',
    raidId: 'alien_ship',
    order: 4,
    title: 'The Singularity Drive',
    excerpt: 'Void Archon Xel’Vora binds a collapsed star inside the bridge core, steering the dreadnought across the rift toward the Eclipse Citadel.',
  },

  // 8. Dragon Crane · The Dragon-Bone Cove
  {
    id: 'dragon_1',
    raidId: 'dragon_crane',
    order: 1,
    title: 'Mariner’s Chart — The Bone-Cove',
    excerpt: 'For a thousand years, Dragon Crane was a silent graveyard. Dying wyrms flew out over the misty sea-cliffs to lay their bones inside the hollow headland, and sailors gave the skull-mouthed cove a wide berth.',
  },
  {
    id: 'dragon_2',
    raidId: 'dragon_crane',
    order: 2,
    title: 'Inscribed Rib — Arrival of the Cult',
    excerpt: 'Then came the Crimson-Jade Cult. They strung vermilion shrines between the bleached ribcages, lit emerald incense in the tidal caves, and swore they heard a slow, thunderous heartbeat echoing from the bottom of the cemetery.',
  },
  {
    id: 'dragon_3',
    raidId: 'dragon_crane',
    order: 3,
    title: 'Hierophant Shen’s Litany',
    excerpt: '“Not every dragon came here to die. Beneath ten thousand bones sleeps the Elder Wyrm who first sang the winds into being. Feed the jade braziers, ring the bone-chimes, and the Cove itself shall rise on wings.”',
  },
  {
    id: 'dragon_4',
    raidId: 'dragon_crane',
    order: 4,
    title: 'The Stirring in the Deep',
    excerpt: 'Deep in the drowned heart of the cove, amber eyes have cracked open behind a curtain of fossilized ribs. Longhe, the Slumbering Elder Wyrm, breathes again—and the cultists welcome the storm.',
  },

  // 9. Khaz-Vaelor · Corrupted Dwarven Mines
  {
    id: 'dwarven_1',
    raidId: 'dwarven_mines',
    order: 1,
    title: 'Prospector’s Charter — Khaz-Vaelor',
    excerpt: 'Dwarves carved grand mines across the continent, yet no mountain ever rivaled Khaz-Vaelor. Its iron and gold veins ran so vast and rich that veterans wept at first sight, swearing the peaks themselves had opened for them.',
  },
  {
    id: 'dwarven_2',
    raidId: 'dwarven_mines',
    order: 2,
    title: 'Foreman’s Damp Ledger — Depth -360m',
    excerpt: '“The air grew wet and heavy as we sank the deeper shafts. Then our picks broke into an ore of impossible beauty—luminous violet-gold crystal humming like a choir. The miners refused to ascend; their eyes still glowed when the lanterns went dark.”',
  },
  {
    id: 'dwarven_3',
    raidId: 'dwarven_mines',
    order: 3,
    title: 'Broken Warden-Seal — A Forgotten History',
    excerpt: 'Beneath the deepest ore-beds lay chains older than any dwarven kingdom. Millennia ago, the Blight-Wizard Malgrim forged this Heartstone to kindle rebellion across the continent. Unable to shatter it, the mountain wardens buried it in bedrock and erased his name—forgetting that a forgotten history always repeats.',
  },
  {
    id: 'dwarven_4',
    raidId: 'dwarven_mines',
    order: 4,
    title: 'Last Decree of Thane Borin',
    excerpt: 'Entranced by the stone’s radiant power, Thane Borin bound the Heartstone into his own gilded breastplate, swearing to bend it to dwarven will. Instead, the ancient wizard’s voice spoke back through the king of Khaz-Vaelor.',
  },

  // 10. Neo-Tokyo 2099 (Vertical Megacity & Corporate Syndicate)
  {
    id: 'cyber_1',
    raidId: 'cyberpunk_city',
    order: 1,
    title: 'Sector 7 Vigilante Log // 04:19',
    excerpt: '“Kuro-Corp bought the courts, the skyline, and the rain itself. If justice is going to reach the penthouse, we climb the fire-escapes and take it up there by hand.”',
  },
  {
    id: 'cyber_2',
    raidId: 'cyberpunk_city',
    order: 2,
    title: 'Aegis-X9 Deployment Notice',
    excerpt: 'Corporate enforcers sealed the rooftop maglev corridors with autonomous Stalker-Bots and the Aegis-X9 siege-mech—lethal hardware built to keep street rebels off the skyline.',
  },
  {
    id: 'cyber_3',
    raidId: 'cyberpunk_city',
    order: 3,
    title: 'Foundry Sub-Level Leak',
    excerpt: 'Whistleblowers inside Director Vex’s robotics foundry discovered thousands of dormant cyber-soldiers wired to one executive override chip at the summit of Spire 2099.',
  },
  {
    id: 'cyber_4',
    raidId: 'cyberpunk_city',
    order: 4,
    title: 'Chairman Zero’s Boardroom Decree',
    excerpt: 'Crowned in chrome and plasma above the storm clouds, Chairman Zero erased Neo-Tokyo’s last independent district—declaring corporate law absolute from his panoramic sky-penthouse.',
  },

  // 11. Skulltide Cove & Armada (Treasure Island & Pirate Ship)
  {
    id: 'pirate_1',
    raidId: 'pirate_armada',
    order: 1,
    title: 'Quartermaster’s Salt-Stained Map',
    excerpt: '“Three paces east of the split palm, where the tide hides the brass hatch—that’s where Dreadtide buried half the Spanish Crown’s bullion.”',
  },
  {
    id: 'pirate_2',
    raidId: 'pirate_armada',
    order: 2,
    title: 'Articles of the Black Armada',
    excerpt: 'Every deckhand swears on gunpowder and rum: no soul leaves Skulltide Cove without paying the Admiral’s toll in steel or doubloons.',
  },
  {
    id: 'pirate_3',
    raidId: 'pirate_armada',
    order: 3,
    title: 'Curse of the Gunpowder Hold',
    excerpt: 'When the flagship struck the obsidian reef, the gold refused to sink. Instead, the ship rose back out of the surf with green fire in its lanterns.',
  },
  {
    id: 'pirate_4',
    raidId: 'pirate_armada',
    order: 4,
    title: 'Log of Captain Dreadtide',
    excerpt: '“My compass doesn’t point north, matey. It points to whatever empire still thinks its vault is safe from the tide.”',
  },

  // 12. The Ghost Paradox (Disconnected Shifting Realms)
  {
    id: 'paradox_1',
    raidId: 'ghost_paradox',
    order: 1,
    title: 'Torn Ship-Log Found Inside a Ballroom',
    excerpt: '“I stepped through the captain’s cabin door and landed on red velvet carpet. A chandelier burned above the ocean waves—none of these rooms belong together.”',
  },
  {
    id: 'paradox_2',
    raidId: 'ghost_paradox',
    order: 2,
    title: 'Static Behind the Wallpaper',
    excerpt: 'Peel back the haunted manor’s gilded plaster and you will find humming fiber-optic cables dripping with seawater from a city ten leagues down.',
  },
  {
    id: 'paradox_3',
    raidId: 'ghost_paradox',
    order: 3,
    title: 'Cartographer’s Breakdown',
    excerpt: 'Every door in the Ghost Paradox connects two places that never shared a century, a map, or a sky. Memory is the only mortar holding them upright.',
  },
  {
    id: 'paradox_4',
    raidId: 'ghost_paradox',
    order: 4,
    title: 'Whisper of the Paradox Phantom',
    excerpt: 'Born from every unfinished voyage and forgotten room, the Paradox Phantom stitches stolen realities into an endless haunted labyrinth.',
  },

  // 13. Velvet Blood Chateau (Rich Noble Mansion)
  {
    id: 'mansion_1',
    raidId: 'noble_mansion',
    order: 1,
    title: 'Invitation to the Midnight Masquerade',
    excerpt: '“House Vane requests the pleasure of your company in the Grand Gallery. Formal attire required; departure before dawn is strictly discouraged.”',
  },
  {
    id: 'mansion_2',
    raidId: 'noble_mansion',
    order: 2,
    title: 'Ledger of the Gilded Cellars',
    excerpt: 'Beneath the polished marble halls lie casks older than the kingdom—and coffers stacked with tax-gold wrung from ten starving provinces.',
  },
  {
    id: 'mansion_3',
    raidId: 'noble_mansion',
    order: 3,
    title: 'Fencing Master’s Epitaph',
    excerpt: 'The Duke’s household guards still salute portraits of long-dead ancestors, their rapiers gleaming beneath chandeliers that never run out of wax.',
  },
  {
    id: 'mansion_4',
    raidId: 'noble_mansion',
    order: 4,
    title: 'Signet of Duke Aurelius Vane',
    excerpt: 'Refusing to let age claim his fortune, Aurelius Vane sealed his manor in eternal banquet twilight, dueling every trespasser on crimson silk.',
  },

  // 14. Sunken Pelagia (Underwater City)
  {
    id: 'underwater_1',
    raidId: 'underwater_city',
    order: 1,
    title: 'Hydro-Architect’s Pearl Tablet',
    excerpt: '“When the surface empires burned, Pelagia sealed its crystal domes and sank willingly beneath the trench, lit forever by living coral.”',
  },
  {
    id: 'underwater_2',
    raidId: 'underwater_city',
    order: 2,
    title: 'Chorus of the Glass Tunnels',
    excerpt: 'Walk the pressure-bridges long enough and you can hear giant leviathans singing through the sea-glass, vibrating in the marble under your boots.',
  },
  {
    id: 'underwater_3',
    raidId: 'underwater_city',
    order: 3,
    title: 'Tide-Shaper’s Warning',
    excerpt: 'The kelp towers were never mere gardens—they anchor Pelagia’s air vents against the crushing dark of the abyssal plain.',
  },
  {
    id: 'underwater_4',
    raidId: 'underwater_city',
    order: 4,
    title: 'Oath of Archon Nereus',
    excerpt: 'Crowned with the Abyssal Tide Pearl, Archon Nereus swore no surface conqueror would ever plunder the sunken capital—living or drowned.',
  },

  // 15. Frostwarden Citadel (Frost Wardens)
  {
    id: 'frost_1',
    raidId: 'frost_wardens',
    order: 1,
    title: 'Watchman’s Frozen Tally',
    excerpt: '“Day 412 of the whiteout. The northern aurora burns green over the ramparts, and our breath freezes before it leaves our visors.”',
  },
  {
    id: 'frost_2',
    raidId: 'frost_wardens',
    order: 2,
    title: 'Codex of the Glacier Wall',
    excerpt: 'The Frost Wardens do not forge steel with fire—they quench iron in glacial meltwater and bind it with aurora shards that never thaw.',
  },
  {
    id: 'frost_3',
    raidId: 'frost_wardens',
    order: 3,
    title: 'Hymn of the Ice Golems',
    excerpt: 'When the northern horns sound, statues along the battlements crack their rime shells and march without feeling cold, pain, or mercy.',
  },
  {
    id: 'frost_4',
    raidId: 'frost_wardens',
    order: 4,
    title: 'Vigil of High Warden Borealis',
    excerpt: 'Encased in living permafrost, Borealis guards the Citadel’s summit alone, believing any warmth from the south brings only ruin.',
  },

  // 16. Ironhorn Bloodlands (Barbaric Nation)
  {
    id: 'barbaric_1',
    raidId: 'barbaric_nation',
    order: 1,
    title: 'Carved Tusk Marker — Border Ridge',
    excerpt: '“Past the mammoth ribs, no king’s writ has weight. Only strength of arm, heat of the war-fire, and the roar of the clan drums decide who walks out.”',
  },
  {
    id: 'barbaric_2',
    raidId: 'barbaric_nation',
    order: 2,
    title: 'Chant of the Bone-Shamans',
    excerpt: 'Before every raid, the Bloodclans paint their timber palisades in red ochre and strike iron shields until sparks leap into the steppe wind.',
  },
  {
    id: 'barbaric_3',
    raidId: 'barbaric_nation',
    order: 3,
    title: 'Trial of the Pit-Hulks',
    excerpt: 'An Ironhorn warrior earns no name until they shatter a stone monolith bare-handed or wrestle a war-beast beneath the smoking braziers.',
  },
  {
    id: 'barbaric_4',
    raidId: 'barbaric_nation',
    order: 4,
    title: 'Saga of Warchief Kragg Ironhorn',
    excerpt: 'Uniting seven warring tribes under a single mammoth-tusk banner, Kragg awaits any challenger bold enough to test his axe beside the Great Pyre.',
  },

  // 17. Eclipse Citadel
  {
    id: 'eclipse_1',
    raidId: 'eclipse_gauntlet',
    order: 1,
    title: 'Fracture of the Realms',
    excerpt: 'Where the black sun hangs motionless, shards of every conquered kingdom drift together like moths drawn to a cold flame.',
  },
  {
    id: 'eclipse_2',
    raidId: 'eclipse_gauntlet',
    order: 2,
    title: 'Echoes of the Fallen Lords',
    excerpt: 'Draculor does not let defeated warlords rest. He binds their remnants in pairs to test whether any challenger is worthy of the throne.',
  },
  {
    id: 'eclipse_3',
    raidId: 'eclipse_gauntlet',
    order: 3,
    title: 'The Prism’s Cost',
    excerpt: 'To forge the Astral Eclipse Prism, the Citadel drained dawn from a dozen horizons, leaving only crimson dusk and silver ash.',
  },
  {
    id: 'eclipse_4',
    raidId: 'eclipse_gauntlet',
    order: 4,
    title: 'Last Testament of the Watch',
    excerpt: '“Strike from shadow, shatter the prism, and let morning return. If you fall, leave this page where the next hunter can find it.”',
  },
];

export const LORE_BY_ID: Record<string, LoreFragmentDef> = Object.fromEntries(
  LORE_FRAGMENTS.map((item) => [item.id, item])
);

export const LORE_BY_RAID: Record<RaidId, LoreFragmentDef[]> = LORE_FRAGMENTS.reduce(
  (acc, item) => {
    if (!acc[item.raidId]) acc[item.raidId] = [];
    acc[item.raidId].push(item);
    return acc;
  },
  {} as Record<RaidId, LoreFragmentDef[]>
);

export function loadCollectedLoreIds(): string[] {
  try {
    const raw = localStorage.getItem(LORE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string' && Boolean(LORE_BY_ID[id]));
  } catch {
    return [];
  }
}

export function saveCollectedLoreIds(ids: string[]): void {
  try {
    const unique = Array.from(new Set(ids.filter((id) => Boolean(LORE_BY_ID[id]))));
    localStorage.setItem(LORE_STORAGE_KEY, JSON.stringify(unique));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}

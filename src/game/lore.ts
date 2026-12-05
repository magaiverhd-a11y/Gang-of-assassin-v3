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
    title: 'Mycelial Chorus of the Sporewood',
    excerpt: 'Beneath the glowing emerald toadstool canopies run living Root-Tunnels slick with golden amber sap. Bramblecap, an ancient mycelial hulk overgrown with luminous shelf-fungi, stands guard over the first fairy-ring.',
  },
  {
    id: 'mushroom_2',
    raidId: 'mushroom_kingdom',
    order: 2,
    title: 'Spire of the Biolume Matriarch',
    excerpt: 'High atop the azure Bouncing Cap Spire, where moon-dew cascades into subterranean wells, Lumira the Biolume Spore-Matriarch weaves blinding pollen spirals alongside swarms of Spore-Moths.',
  },
  {
    id: 'mushroom_3',
    raidId: 'mushroom_kingdom',
    order: 3,
    title: 'Stalkers of the Chasm & Royal Court',
    excerpt: 'From the chartreuse Sunken Chasm—where Vex-Spore the Cordyceps Stalker hunts across crumbling gill-bridges—to the crimson Royal Amanita Court guarded by Sir Morel and his charging knights, every tier hides deadly spores.',
  },
  {
    id: 'mushroom_4',
    raidId: 'mushroom_kingdom',
    order: 4,
    title: 'Crown of the Heartroot Cathedral',
    excerpt: 'Once a forest druid who merged with the oldest World-Root to save the grove from the first Eclipse, Sporelord Amanita now commands the three-tier Heartroot Cathedral—unleashing Mycelial Bloom and Heartroot Apocalypse when threatened.',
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
    excerpt: 'Refusing to let age claim his fortune, Duke Aurelius Vane sealed his chateau in eternal blood-moon twilight—patrolled by Sommeliers, Waltz-Dancers, and Haunted Portraits from the attic belfries down to the sunken blood crypts.',
  },

  // 14. Sunken Pelagia (Fallen Golden Nation Beneath the Abyss)
  {
    id: 'underwater_1',
    raidId: 'underwater_city',
    order: 1,
    title: 'Chronicle of the Golden Fall',
    excerpt: 'Once the richest maritime empire in the known world, Pelagia gilded its walls with tribute wrung from every coast. Consumed at last by its own tyrannical greed, the proud nation was dragged beneath the waves into the deepest trench of the sea.',
  },
  {
    id: 'underwater_2',
    raidId: 'underwater_city',
    order: 2,
    title: 'Beasts of the Drowned Streets',
    excerpt: 'For ages only deep-sea predators, crushing nautilus hulls, and glowing abyssal beasts stalked the flooded avenues—until the potent magic crystals sealed within Pelagia’s golden walls awoke and began mutating every creature that nested there.',
  },
  {
    id: 'underwater_3',
    raidId: 'underwater_city',
    order: 3,
    title: 'Rise of the Gilded Pelagians',
    excerpt: 'From those crystal-warped depths emerged a new race of humanoid sea-dwellers. Infected by the ancient greed still locked inside the city’s golden stone, they armed themselves with crystal tridents—swearing to dominate the entire ocean and the surface world beyond.',
  },
  {
    id: 'underwater_4',
    raidId: 'underwater_city',
    order: 4,
    title: 'Decree of King Nereus, The Drowned Archmage',
    excerpt: 'Above the mutated legions rules King Nereus—a mythical, Poseidon-like sovereign and peerless mage of the underwater world. Twisted by the greed-crystals into a tyrant of living storms, he channels abyssal tides and gilded sorcery to drown every realm above.',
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

  // 15B. Frostwarden Spire · Glacial Abyss
  {
    id: 'frost_abyss_1',
    raidId: 'frostwarden_abyss',
    order: 1,
    title: 'Survey of the Twin-Tier Glacier Vaults',
    excerpt: '“Beneath the outer battlements lie two older citadels swallowed by permafrost—a vaulted warden crypt and, deeper still, an aurora-lit abyssal fissure.”',
  },
  {
    id: 'frost_abyss_2',
    raidId: 'frostwarden_abyss',
    order: 2,
    title: 'Ringing of the Permafrost Campanile',
    excerpt: 'Frost-bronze cathedral bells swing above the spire shafts; their sub-zero toll crystallizes mist mid-air into bridges that shatter beneath a heavy stride.',
  },
  {
    id: 'frost_abyss_3',
    raidId: 'frostwarden_abyss',
    order: 3,
    title: 'Ledger of the Viaduct Chasm',
    excerpt: 'When the glacier shifted, the battlement viaduct split wide open. Only Borealis wind-conduits and snow-crest catapults still bridge the frozen gulf.',
  },
  {
    id: 'frost_abyss_4',
    raidId: 'frostwarden_abyss',
    order: 4,
    title: 'Crown of the Frozen Kings',
    excerpt: 'In the veined glacier-marble nave and the three-tier Summit Cathedral above, the ancient Wardens carved their final oath into living aurora crystal.',
  },

  // 16. Ironhorn Bloodlands (Barbaric Nation)
  {
    id: 'barbaric_1',
    raidId: 'barbaric_nation',
    order: 1,
    title: 'Carved Tusk Marker — Red-Earth Border Gate',
    excerpt: '“Past the colossal mammoth ribs of the Red-Earth Steppe, no king’s writ has weight. Seven nomad Bloodclans swore their oath on iron and ivory: only strength of arm, the roar of the war-pyre, and survival through the border wolf-dens earn the right to walk forward.”',
  },
  {
    id: 'barbaric_2',
    raidId: 'barbaric_nation',
    order: 2,
    title: 'Canyon of the Howling War-Drums',
    excerpt: 'Across the jagged ochre gorges, the Bloodclans stretched mammoth-hide War-Drums taut with bronze chains. Struck by raider clubs or leaping warriors, each drum unleashes a thunderous shockwave that hurls combatants high onto the cliffside totem-walks while bone-shamans chant fire-spirits from the rim.',
  },
  {
    id: 'barbaric_3',
    raidId: 'barbaric_nation',
    order: 3,
    title: 'Trial of the Forge-Pits & Crucible Terrace',
    excerpt: 'Deep below the steppe, ironhorn smelters lower chained crucibles into roaring slag-pits. An Ironhorn War-Hulk earns no war-name until they temper their tusk-maul over the ember-drafts, endure the blistered heat of the chimney shafts, and shatter a stone monolith bare-handed.',
  },
  {
    id: 'barbaric_4',
    raidId: 'barbaric_nation',
    order: 4,
    title: 'Great Bone-Palisade & Saga of Warchief Kragg',
    excerpt: 'Beyond the blazing siege moat and towering skull-palisades lies the Great Bonfire Ring. Uniting all seven warring tribes beneath twin mammoth-tusk standards, Warchief Kragg Ironhorn — the undefeated Blood-Titan — awaits any challenger fearless enough to leap the flames and test his twin war-axes.',
  },

  // 17. Eclipse Citadel
  {
    id: 'eclipse_1',
    raidId: 'eclipse_gauntlet',
    order: 1,
    title: 'Hall of Shattered Crowns',
    excerpt: 'Where the Black Sun hangs motionless above the fracture of the realms, broken spires of the Velvet Chateau, Sunken Pelagia, and the Ironhorn Bloodlands drift in crimson dusk. Their tattered royal banners hang side by side as Draculor’s trophies.',
  },
  {
    id: 'eclipse_2',
    raidId: 'eclipse_gauntlet',
    order: 2,
    title: 'The Astrolabe & the Bound Echoes',
    excerpt: 'Within the Astral Bell-Spire and the Crucible of Fallen Titans, colossal celestial gears grind time to a halt. Draculor forbids vanquished sovereigns from resting, shackling their echoes in deadly pairs across astral rift-pads and solar conduits.',
  },
  {
    id: 'eclipse_3',
    raidId: 'eclipse_gauntlet',
    order: 3,
    title: 'Sanctum of the Twin Moons',
    excerpt: 'To forge the Astral Eclipse Prism, the Citadel drank dawn from a dozen horizons—leaving one ruby moon of blood and one silver moon of drowned seas shining through towering rose-glass choir arches.',
  },
  {
    id: 'eclipse_4',
    raidId: 'eclipse_gauntlet',
    order: 4,
    title: 'Testament Before the Black Sun',
    excerpt: '“At the Blood Eclipse Apex waits Draculor in four escalating manifestations of ruin. Ride the solar conduits when the cataclysm pillars rise, cut down the colliding realm echoes, and shatter the Black Sun so morning may finally return.”',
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

export type Facing = 1 | -1;

export type CharacterId =
  | 'hunter'
  | 'brute'
  | 'ronin'
  | 'minstrel'
  | 'monk'
  | 'wizard'
  | 'assassin'
  | 'ranger'
  | 'vanguard'
  | 'dancer'
  | 'bouncer'
  | 'thief';

export type RaidId =
  | 'nocturne_castle'
  | 'goblin_camp'
  | 'weeping_necropolis'
  | 'brimstone_sanctum'
  | 'mushroom_kingdom'
  | 'sand_fortress'
  | 'alien_ship'
  | 'dragon_crane'
  | 'dwarven_mines'
  | 'cyberpunk_city'
  | 'pirate_armada'
  | 'ghost_paradox'
  | 'noble_mansion'
  | 'underwater_city'
  | 'frost_wardens'
  | 'frostwarden_abyss'
  | 'barbaric_nation'
  | 'secret_goblin_fortress'
  | 'eclipse_gauntlet';

export type EnemyType =
  | 'ghoul'
  | 'skeleton'
  | 'bat'
  | 'knight'
  | 'boss_vampire_duelist'
  | 'boss_colossus'
  | 'boss_malakor'
  | 'boss_gargoyle_king'
  | 'boss_valerius'
  | 'goblin_grunt'
  | 'goblin_skulker'
  | 'goblin_archer'
  | 'goblin_hornblower'
  | 'goblin_bomber'
  | 'goblin_jailer'
  | 'goblin_shaman'
  | 'goblin_acolyte'
  | 'goblin_brute'
  | 'boss_goblin_chief'
  | 'boss_goblin_sapper'
  | 'boss_goblin_drillmaster'
  | 'boss_goblin_warden'
  | 'boss_goblin_shaman'
  | 'boss_goblin_behemoth'
  | 'boss_goblin_warlord'
  | 'grave_hound'
  | 'wraith'
  | 'gargoyle'
  | 'acolyte'
  | 'boss_gravedigger'
  | 'boss_banshee'
  | 'boss_executioner'
  | 'boss_bone_reaver'
  | 'boss_necromancer'
  | 'ember_imp'
  | 'obsidian_guard'
  | 'boss_cinder_warden'
  | 'boss_pyre_matriarch'
  | 'boss_slag_titan'
  | 'boss_infernal_knight'
  | 'boss_forge_lord'
  | 'boss_eclipse_overlord'
  | 'boss_mushroom_sovereign'
  | 'boss_sand_pharaoh'
  | 'boss_alien_archon'
  | 'boss_dragon_crane'
  | 'spore_hopper'
  | 'mycelium_spitter'
  | 'cap_brute'
  | 'dune_stalker'
  | 'scarab_swarmer'
  | 'sun_acolyte'
  | 'sand_thief'
  | 'sand_archer'
  | 'boss_sand_thief'
  | 'boss_dune_warlord'
  | 'boss_sand_colossus'
  | 'boss_solar_vizier'
  | 'plasma_drone'
  | 'void_stalker'
  | 'mech_turret'
  | 'crane_disciple'
  | 'jade_sentinel'
  | 'cloud_wyrmling'
  | 'cult_ritualist'
  | 'bone_drake_brute'
  | 'boss_cult_warden'
  | 'boss_ash_chanter'
  | 'boss_ossuary_drake'
  | 'boss_wyrm_prophet'
  | 'dwarf_miner'
  | 'dwarf_sapper'
  | 'runed_golem'
  | 'boss_dwarf_king'
  // Neon Spire 2099 / Neo-Tokyo (Cyberpunk)
  | 'cyber_ronin'
  | 'holo_sniper'
  | 'riot_mech'
  | 'corp_enforcer'
  | 'spider_bot'
  | 'cyber_turret'
  | 'drone_swarm'
  | 'plasma_heavy'
  | 'net_runner'
  | 'boss_cyber_enforcer'
  | 'boss_cyber_mech'
  | 'boss_cyber_hacker'
  | 'boss_cyber_warden'
  | 'boss_cyber_shogun'
  // Skulltide Cove & Armada (Pirate)
  | 'corsair_duelist'
  | 'cannon_buccaneer'
  | 'reef_parrot'
  // The Ghost Paradox
  | 'rift_flicker'
  | 'clockwork_wisp'
  | 'mirror_knight'
  // Velvet Blood Chateau (Noble Mansion)
  | 'masquerade_fencer'
  | 'chandelier_imp'
  | 'velvet_butler'
  // Sunken Pelagia (Underwater)
  | 'coral_lancer'
  | 'abyssal_jelly'
  | 'nautilus_crusher'
  // Frostwarden Citadel
  | 'glacier_valkyrie'
  | 'rime_caster'
  | 'ice_juggernaut'
  // Ironhorn Bloodlands (Barbaric Nation)
  | 'blood_berserker'
  | 'tusk_javelin'
  | 'war_drummer'
  // Nocturne Castle — Round 1 Bespoke Gothic Roster
  | 'blood_acolyte'
  | 'bell_automaton'
  | 'crimson_bride'
  | 'stone_sentinel'
  // Weeping Necropolis — Round 1 Bespoke Undead Roster
  | 'plague_censer'
  | 'bone_colossus'
  | 'lantern_reaper'
  | 'tomb_crawler'
  // Brimstone Sanctum — Round 1 Bespoke Volcanic Foundry Roster
  | 'magma_hound'
  | 'forge_smith'
  | 'cinder_seraph'
  | 'slag_golem'
  // Frostwarden Citadel — Round 1 Bespoke Gothic-Ice Roster
  | 'frost_reaper'
  | 'ice_lancer'
  | 'crystal_gargoyle'
  | 'snow_warg'
  // Velvet Blood Chateau — Bespoke Aristocratic Gothic Roster & Final Sovereign Boss
  | 'blood_sommelier'
  | 'porcelain_dancer'
  | 'portrait_specter'
  | 'crimson_knight'
  | 'boss_duke_vane'
  // Sunken Pelagia — Sea Beasts, Mutated Humanoid Pelagians & Mythical Poseidon Archmage Boss
  | 'abyssal_angler'
  | 'pelagian_trident_guard'
  | 'pelagian_crystal_mage'
  | 'pelagian_abyss_reaver'
  | 'boss_king_nereus'
  // Ironhorn Bloodlands — Expanded Bespoke Bloodclan Roster, 4 Bespoke Mini-Bosses & Final Blood-Titan Boss
  | 'ironhorn_bone_shaman'
  | 'ironhorn_war_hulk'
  | 'ironhorn_blood_hound'
  | 'ironhorn_chain_reaver'
  | 'ironhorn_pyre_bomber'
  | 'ironhorn_sky_roc'
  | 'boss_ironhorn_champion'
  | 'boss_ironhorn_archshaman'
  | 'boss_ironhorn_behemoth'
  | 'boss_ironhorn_executioner'
  | 'boss_warchief_kragg'
  // Eclipse Citadel — Bespoke Celestial/Astral Guardians & 8 Unique Sovereign Duo-Bosses
  | 'eclipse_prism_knight'
  | 'eclipse_chrono_weaver'
  | 'eclipse_rift_stalker'
  | 'eclipse_sun_sentinel'
  | 'boss_eclipse_blade'
  | 'boss_eclipse_warden'
  | 'boss_eclipse_bellkeeper'
  | 'boss_eclipse_seraph'
  | 'boss_eclipse_titan'
  | 'boss_eclipse_alchemist'
  | 'boss_eclipse_crimson_moon'
  | 'boss_eclipse_silver_moon'
  // The Mushroom Kingdom — Expanded Bespoke Fungal Ecosystem & 4 Unique Fungal Bosses
  | 'mushroom_lantern_moth'
  | 'mushroom_puff_bomber'
  | 'mushroom_root_stalker'
  | 'mushroom_jelly_drifter'
  | 'mushroom_amber_beetle'
  | 'boss_mushroom_myceloid'
  | 'boss_mushroom_matriarch'
  | 'boss_mushroom_cordyceps'
  | 'boss_mushroom_paladin'
  // Alien Ship (Oblivion Ark) — Expanded Bespoke Xenotech Roster & 4 Unique Mid-Bosses
  | 'alien_xeno_mantis'
  | 'alien_grav_weaver'
  | 'alien_cryo_trooper'
  | 'alien_shield_sentinel'
  | 'alien_bio_swarm_pod'
  | 'boss_alien_enforcer'
  | 'boss_alien_probe_alpha'
  | 'boss_alien_star_golem'
  | 'boss_alien_praetorian'
  // Skulltide Cove & Pirate Armada — Expanded Bespoke Nautical Roster & 5 Unique Pirate Bosses
  | 'pirate_harpooner'
  | 'pirate_powder_monkey'
  | 'pirate_bilge_crab'
  | 'pirate_siren_lantern'
  | 'pirate_deck_brute'
  | 'boss_pirate_redbeard'
  | 'boss_pirate_bosun'
  | 'boss_pirate_ironhook'
  | 'boss_pirate_deckmaster'
  | 'boss_pirate_dreadtide'
  // The Ghost Paradox — Expanded Bespoke Temporal-Rift Roster & 5 Unique Paradox Bosses
  | 'paradox_hourglass_wraith'
  | 'paradox_pendulum_reaper'
  | 'paradox_glitch_phantom'
  | 'paradox_astrolabe_sentinel'
  | 'boss_paradox_quartermaster'
  | 'boss_paradox_butler'
  | 'boss_paradox_holo'
  | 'boss_paradox_warden'
  | 'boss_paradox_phantom'
  // Frostwarden Spire · Glacial Abyss — Expanded Bespoke Permafrost Roster & 5 Unique Abyss Bosses
  | 'abyss_belfry_wraith'
  | 'abyss_glacier_halberdier'
  | 'abyss_icicle_stalker'
  | 'abyss_aurora_acolyte'
  | 'boss_abyss_warden_captain'
  | 'boss_abyss_bell_matron'
  | 'boss_abyss_rime_colossus'
  | 'boss_abyss_frostblade'
  | 'boss_abyss_borealis'
  // Velvet Blood Chateau — 4 Unique Bespoke Mid-Bosses
  | 'boss_velvet_captain'
  | 'boss_velvet_carmilla'
  | 'boss_velvet_majordomo'
  | 'boss_velvet_inquisitor'
  // Sunken Pelagia — 4 Unique Bespoke Mid-Bosses
  | 'boss_pelagia_behemoth'
  | 'boss_pelagia_siren'
  | 'boss_pelagia_trench_warden'
  | 'boss_pelagia_thalassa'
  // Dwarven Mines & Weeping Necropolis — Final 4 Unique Mid-Bosses
  | 'boss_dwarf_foreman'
  | 'boss_dwarf_quarry_warden'
  | 'boss_dwarf_runesmith'
  | 'boss_necro_headsman';

export type GameStatus =
  | 'CAMP'
  | 'RAID_SELECT'
  | 'CHALLENGE_PICK'
  | 'VENTURE_OFFER'
  | 'PLAYING'
  | 'CHOOSING_UPGRADE'
  | 'CRAFTING'
  | 'INVENTORY'
  | 'MAP'
  | 'VICTORY'
  | 'ARENA_RESULT'
  | 'GAME_OVER';

export type WeaponId =
  | 'whip'
  | 'rapier'
  | 'hammer'
  | 'greataxe'
  | 'katana'
  | 'naginata'
  | 'ribbon_whip'
  | 'silk_whip'
  | 'ash_wraps'
  | 'spire_staff'
  | 'shadow_daggers'
  | 'sword'
  | 'estoc_spear'
  | 'short_blade'
  | 'cleaver_greatsword'
  | 'joust_lance'
  | 'arcane_wand'
  | 'war_fans'
  | 'meteor_flail'
  | 'orbiting_grimoire'
  | 'burst_crossbow'
  | 'shield_mace'
  | 'kusarigama'
  | 'twin_chakram'
  | 'solar_glaive'
  | 'prism_lance'
  | 'prism_gauntlets'
  | 'junk_sling';

export type SurfaceWalkMode = 'none' | 'wall_left' | 'wall_right' | 'ceiling';
export type SlotKind = 'spell' | 'item' | 'special';

export type AbilityId =
  | 'fireball'
  | 'dash_attack'
  | 'grapple'
  | 'gas_bomb'
  | 'fire_weapon'
  | 'cinder_palm'
  | 'chain_storm'
  | 'venom_needles'
  | 'ricochet_snare'
  | 'aegis_slam'
  | 'solar_bloom'
  | 'prism_beam'
  | 'frost_nova'
  | 'phantom_blades'
  | 'meteor_call'
  | 'blood_siphon';

export type ItemId =
  | 'health_potion'
  | 'mana_potion'
  | 'armor_potion';

export type SpecialItemId = 'eclipse_hourglass' | 'hero_tag_horn' | 'smoke_vial' | 'fire_bomb';

export interface SpecialItemDef {
  id: SpecialItemId;
  name: string;
  shortName: string;
  description: string;
  cooldown: number;
  maxCharges: number;
  accent: string;
  isSimple?: boolean;
}

export type HeroSkinId = 'default' | 'crimson_moon' | 'gilded_saint' | 'abyssal_knight' | 'phantom_ivory';

export interface HeroSkinDef {
  id: HeroSkinId;
  name: string;
  description: string;
  coreCost: number;
  accent: string;
  filter: string;
  auraColor: string;
}

export type SacrificeAltarStat = 'hp' | 'mp' | 'weapon' | 'spell' | 'regen' | 'agility';

export interface SacrificeAltarDef {
  stat: SacrificeAltarStat;
  name: string;
  relicLabel: string;
  bonusLabel: string;
  description: string;
  coreCost: number;
  levelsRequired: number;
  accent: string;
}

export interface GoldPrepRecipe {
  id: string;
  name: string;
  description: string;
  goldCost: number;
  category: 'potion' | 'special_item';
  itemId?: ItemId;
  specialItemId?: SpecialItemId;
  accent: string;
}

export interface CharacterUnlockState {
  weapons: WeaponId[];
  spells: AbilityId[];
  specials: SpecialItemId[];
  skins: HeroSkinId[];
}

export type BossCharmId =
  | 'crimson_chalice'
  | 'blackpowder_idol'
  | 'phylactery_locket'
  | 'molten_anvil_heart'
  | 'mycelial_crown'
  | 'sunscarab_seal'
  | 'singularity_core'
  | 'jade_feather_pearl'
  | 'deep_vein_heart'
  | 'neon_overclock_chip'
  | 'cursed_compass'
  | 'paradox_hourglass'
  | 'velvet_signet'
  | 'abyssal_trident_pearl'
  | 'glacial_aegis_shard'
  | 'abyssal_frost_crown'
  | 'ironhorn_war_tusk'
  | 'astral_eclipse_prism';

export interface BossCharmDef {
  id: BossCharmId;
  raidId: RaidId;
  name: string;
  bossName: string;
  pursuitLore: string;
  effectSummary: string;
  color: string;
  glow: string;
  sigil: string;
}

export type CharmSynergyId =
  | 'blood_and_powder'
  | 'plague_necromancy'
  | 'solar_singularity'
  | 'skyforged_tempest'
  | 'eclipse_sovereign'
  | 'mycelial_mirage'
  | 'astral_crane'
  | 'forge_of_souls'
  | 'crimson_spores'
  | 'sunfire_ordnance'
  | 'void_alchemist'
  | 'celestial_chalice'
  | 'gilded_furnace'
  | 'crystal_singularity'
  | 'neon_paradox'
  | 'gilded_corsair'
  | 'frozen_abyss'
  | 'iron_glacier'
  | 'cyber_corsair'
  | 'chronoglacial_rift';

export interface CharmSynergyDef {
  id: CharmSynergyId;
  name: string;
  charms: [BossCharmId, BossCharmId];
  summary: string;
  color: string;
}

export interface LoreFragmentDef {
  id: string;
  raidId: RaidId;
  order: 1 | 2 | 3 | 4;
  title: string;
  excerpt: string;
}

export interface WorldPickup {
  id: number;
  kind: 'gold' | 'hp_goblet' | 'mp_goblet' | 'map_relic' | 'boss_charm' | 'lore_fragment';
  x: number;
  y: number;
  vx: number;
  vy: number;
  value: number;
  life: number;
  bobPhase: number;
  grounded: boolean;
  charmId?: BossCharmId;
  loreId?: string;
}

export type ArtifactId =
  | 'crimson_fang'
  | 'moonstone_signet'
  | 'vampire_crest'
  | 'soul_anvil'
  | 'everflask'
  | 'grimoire_ember'
  | 'bloodsteel_edge'
  | 'undying_heart'
  | 'arcane_conduit';

export interface ArtifactDef {
  id: ArtifactId;
  name: string;
  description: string;
  coreCost: number;
  shardCost: number;
  isSacrifice?: boolean;
  sacrificeType?: 'spell' | 'weapon_power' | 'max_hp' | 'slot_level';
  sacrificeLabel?: string;
  accent: string;
}

/** Persistent PvE Heirlooms: permanent cross-run rewards active in Solo & Co-Op PvE, strictly disabled in PvP. */
export type PveHeirloomId =
  | 'pilgrim_lantern'
  | 'wayfarer_signet'
  | 'veteran_whetstone'
  | 'velvet_clasp'
  | 'hearth_ember'
  | 'sovereign_crest';

export interface PveHeirloomDef {
  id: PveHeirloomId;
  name: string;
  shortBonus: string;
  description: string;
  unlockHint: string;
  goldCost: number;
  shardCost: number;
  accent: string;
}

export interface CharacterDef {
  id: CharacterId;
  name: string;
  title: string;
  description: string;
  traitSummary: string;
  defaultWeapon: WeaponId;
  defaultAbility: AbilityId;
  baseHp: number;
  baseMp: number;
  baseW: number;
  baseH: number;
  crouchBaseH: number;
  speedMult: number;
  jumpMult: number;
  airJumps: number;
  canWallCling: boolean;
  bonusBaseDamage: number;
  bonusWeaponDamage: number;
  accent: string;
}

export interface RaidDef {
  id: RaidId;
  name: string;
  subtitle: string;
  description: string;
  gimmick: string;
  enemySummary: string;
  finalBossName: string;
  accent: string;
  isEndRaid?: boolean;
}

export interface CraftRecipe {
  id: string;
  name: string;
  description: string;
  cost: number;
  category: 'potion' | 'weapon' | 'special_item';
  itemId?: ItemId;
  weaponId?: WeaponId;
  specialItemId?: SpecialItemId;
  accent: string;
}

export interface WeaponDef {
  id: WeaponId;
  name: string;
  shortName: string;
  description: string;
  skillName: string;
  skillDescription: string;
  skillCooldown: number;
  accent: string;
  ownerChar?: CharacterId;
  isMainWeapon?: boolean;
}

export interface AbilityDef {
  id: AbilityId;
  name: string;
  shortName: string;
  manaCost: number;
  cooldown: number;
  description: string;
  accent: string;
  starterChar?: CharacterId;
  forgeOnly?: boolean;
}

export interface ItemDef {
  id: ItemId;
  name: string;
  shortName: string;
  description: string;
  accent: string;
}

export type BaseElementId =
  | 'water'
  | 'fire'
  | 'air'
  | 'earth'
  | 'light'
  | 'shadow'
  | 'storm'
  | 'glacial'
  | 'venom'
  | 'blood'
  | 'metal'
  | 'arcane';

export type CombinedElementId =
  | 'steam'
  | 'mist'
  | 'nature'
  | 'prism'
  | 'abyss'
  | 'maelstrom'
  | 'permafrost'
  | 'mire'
  | 'ichor'
  | 'quicksilver'
  | 'aether_tide'
  | 'wildfire'
  | 'magma'
  | 'solar'
  | 'hellfire'
  | 'plasma'
  | 'frostburn'
  | 'plaguefire'
  | 'sanguine_flame'
  | 'molten_steel'
  | 'starfire'
  | 'sandstorm'
  | 'aether'
  | 'phantom'
  | 'tempest'
  | 'blizzard'
  | 'miasma'
  | 'crimson_gale'
  | 'razorwind'
  | 'zephyr_rune'
  | 'crystal'
  | 'obsidian'
  | 'thunderquake'
  | 'tundra'
  | 'rotstone'
  | 'crimson_titan'
  | 'adamant'
  | 'runestone'
  | 'eclipse'
  | 'radiant_bolt'
  | 'aurora'
  | 'purifying_bane'
  | 'seraph_blood'
  | 'gilded_aegis'
  | 'celestial'
  | 'void_thunder'
  | 'black_ice'
  | 'nightshade'
  | 'bloodmoon'
  | 'dusksteel'
  | 'void_star'
  | 'hailstorm'
  | 'acid_storm'
  | 'crimson_storm'
  | 'magnet_arc'
  | 'astral_storm'
  | 'rimeblight'
  | 'frost_vein'
  | 'cryosteel'
  | 'astral_rime'
  | 'hematoxin'
  | 'rustbane'
  | 'eldritch_rot'
  | 'iron_siphon'
  | 'hemomancy'
  | 'chrono_forge';

export type ElementId = BaseElementId | CombinedElementId;

export type CursedRelicId =
  | 'mirror_prism_crown'
  | 'shattered_hourglass'
  | 'bloodglass_chalice'
  | 'phantom_veil_cloak'
  | 'void_mirror_edge'
  | 'cathedral_aegis_shard';

export interface CursedRelicDef {
  id: CursedRelicId;
  name: string;
  tagline: string;
  description: string;
  accent: string;
}

export type ElementalStatusId =
  | 'burn'
  | 'freeze'
  | 'stun'
  | 'poison'
  | 'blind'
  | 'bleed'
  | 'soaked'
  | 'hex';

export interface ElementDef {
  id: ElementId;
  name: string;
  title: string;
  playstyleTag?: string;
  shortDesc: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  glowColor: string;
  isCombined: boolean;
  parents?: [BaseElementId, BaseElementId];
}

export interface ElementalArc {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  secondaryColor: string;
  life: number;
  maxLife: number;
  kind: 'lightning' | 'beam' | 'spikes' | 'wave';
  seed: number;
}

export type UpgradeKind =
  | 'unlock_ability'
  | 'unlock_weapon'
  | 'extra_ability_slot'
  | 'upgrade_ability_slot'
  | 'special_item_charge'
  | 'assassin_training'
  | 'swift_footwork'
  | 'element_affinity'
  | 'element_double_down'
  | 'element_resonance'
  | 'tag_partner'
  | 'cursed_unique_relic'
  | 'cursed_glass_cannon'
  | 'cursed_blood_grimoire'
  | 'cursed_reaper_pact'
  | 'weapon_damage'
  | 'weapon_power'
  | 'weapon_technique'
  | 'tri_arsenal_relic'
  | 'special_slot_relic'
  | 'item_slot_power'
  | 'special_item_slot_power'
  | 'item_extra_uses'
  | 'item_potion_power'
  | 'item_special_charges'
  | 'item_special_power'
  | 'item_free_sip'
  | 'item_refill_all'
  | 'max_hp'
  | 'max_mp'
  | 'hp_regen'
  | 'mp_regen'
  | 'armor_relic'
  | 'cooldown_relic'
  | 'lifesteal_relic'
  | 'moba_hp_regen'
  | 'moba_mp_regen'
  | 'moba_spell_item_upgrade';

export interface UpgradeOption {
  id: string;
  kind: UpgradeKind;
  category: string;
  title: string;
  description: string;
  accent: string;
  abilityId?: AbilityId;
  weaponId?: WeaponId;
  specialItemId?: SpecialItemId;
  elementId?: BaseElementId;
  combinedElementId?: CombinedElementId;
  cursedRelicId?: CursedRelicId;
  partnerCharId?: CharacterId;
  slotIndex?: 0 | 1 | 2;
}

export interface TuningConfig {
  zoom: number;
  playerScale: number;
  enemyScale: number;

  moveSpeed: number;
  jumpForce: number;
  gravity: number;
  coyoteTimeMs: number;
  jumpBufferMs: number;

  airControl: number;
  airMaxSpeedMult: number;
  airDrag: number;
  airTurnFacing: boolean;
  jumpCutMultiplier: number;
  fallGravityMult: number;
  apexHangGravityMult: number;
  maxFallSpeed: number;
  airJumps: number;
  allowAirBackdash: boolean;
  lockAirDirectionOnAttack: boolean;

  attackStartupMs: number;
  attackActiveMs: number;
  attackRecoveryMs: number;
  attackRange: number;
  jumpLockWhenAttacking: boolean;
  freezeOnAttack: boolean;
  hitstopMs: number;
  weaponCritChance: number;
  critMultiplier: number;
  assassinationEnabled: boolean;

  playerHitStunMs: number;
  airKnockbackX: number;
  airKnockbackY: number;

  cameraOffsetY: number;
  cameraDeadzoneX: number;
  cameraDeadzoneY: number;
  cameraSmoothing: number;
  critShakeIntensity: number;
  showCameraGuide: boolean;
  /** Camera leads ahead of the facing direction by this many world px (0 = off). */
  cameraLookAhead: number;

  // ===== Mobile (portrait touch layout) =====
  /** Base camera zoom in portrait mobile at a 390 px wide screen (scaled with screen width). */
  mobileZoom: number;
  /** Camera look-ahead toward facing direction in portrait mobile (world px). */
  mobileLookAhead: number;
  /** Camera height offset used in portrait mobile (replaces Camera Height Offset). */
  mobileCameraOffsetY: number;
  /** Height of the bottom control deck as % of screen height. */
  mobileDeckPct: number;
  /** Automatic weapon attacks on mobile. */
  mobileAutoAttack: boolean;
  /** Multiplies the weapon reach used to decide when auto-attack swings. */
  mobileAutoAttackRange: number;
  /** 0 Nearest · 1 Lowest HP · 2 Bosses/strongest first · 3 Only in front (never turn). */
  mobileAutoAttackPriority: number;
  /** Let auto-attack also perform backstab assassinations (off = the Interact button does them). */
  mobileAutoAssassinate: boolean;
  /** Vibrate on button presses and kills (if the phone supports it). */
  mobileHaptics: boolean;
  /** Corner button actions (see MOBILE_ACTIONS): top-left, top-right, bottom-left, bottom-right. */
  mobileBtnTopLeft: number;
  mobileBtnTopRight: number;
  mobileBtnBottomLeft: number;
  mobileBtnBottomRight: number;
  /** Show the two small Item / Relic buttons beside the joystick. */
  mobileMiniButtons: boolean;
  /** Stick travel (fraction of the knob radius) needed to trigger a jump. */
  mobileJumpThreshold: number;
  /** Max press duration (ms) for a stick tap to count as Interact / Execute. */
  mobileTapMs: number;

  // ===== Tuning v2: General =====
  /** Global world time scale (1 = normal). */
  gameSpeed: number;
  /** Global movement speed multiplier for all heroes (0.80 = 20% slower). */
  playerSpeedMult: number;
  /** Global patrol / walk / hover movement speed multiplier for all enemies & bosses. */
  enemyMoveSpeedMult: number;
  /** Global attack charging / telegraph windup speed multiplier for all enemies & bosses. */
  enemyChargeSpeedMult: number;
  /** Global attack movement speed multiplier (lunges, dashes, dives, leaps) for all enemies & bosses. */
  enemyAttackMoveMult: number;
  /** Multiplies every camera shake. */
  shakeMult: number;
  /** Multiplies every camera zoom punch. */
  zoomPunchMult: number;
  /** Multiplies every screen / impact flash alpha. */
  flashMult: number;
  /** Multiplies all damage the player deals to enemies. */
  playerDamageMult: number;
  /** Multiplies all damage regular enemies deal to the player. */
  enemyDamageMult: number;
  /** Multiplies all damage bosses deal to the player. */
  bossDamageMult: number;
  /** Seconds of invulnerability after the player is hit. */
  playerInvulnSec: number;
  /** Global multiplier on every enemy's detection range. */
  stealthVisionMult: number;
  /** Detection range multiplier while crouch-walking. */
  crouchStealthMult: number;
  /** Detection range multiplier during Shadow Chain. */
  chainStealthMult: number;
  /** "Sixth sense" distance an enemy notices you behind its back (normal / crouching / chain). */
  closeSenseNormal: number;
  closeSenseCrouch: number;
  closeSenseChain: number;
  /** Max vertical distance a ground enemy can spot you. */
  visionHeight: number;
  /** Enemies that lose you while you hide stop chasing beyond this distance. */
  hideBreakDistance: number;

  // ===== Fall death & knockback =====
  /** Enemies knocked / pushed into a pit (below the level) die with full kill credit. */
  fallDeathEnabled: boolean;
  /** Bosses that fall: 0 = big damage + return to arena · 1 = instant kill · 2 = no damage, just return. */
  fallDeathBossMode: number;
  /** % of max HP a boss loses when it falls (mode 0). */
  fallDeathBossDamagePct: number;
  /** Multiplies the knockback every hero's hits apply to enemies. */
  knockbackMult: number;
  /** Hits near a pit edge shove regular enemies over it (all heroes). */
  ledgeShoveAssist: boolean;

  killFreeze: KillFreezeTuning;
  /** Affinity & weapon-evolution visual effects (affinity-v1). Visual only — no power changes. */
  fx: FxTuning;
  /** attacks-v1: weapon evo and affinity change the attack itself and ability [3]. */
  combat: CombatTuning;
  /** sound-v1: mixer, music rules and footsteps. */
  sound: SoundTuning;
  characters: Record<CharacterId, CharacterTuning>;
  enemies: Record<string, EnemyTuning>;
  bosses: Record<string, BossTuning>;
}

/** sound-v1 mixer / music / footstep settings (sliders are 0-100 like the sound picker). */
export interface SoundTuning {
  /** Music volume, % (default 60). */
  musicVol: number;
  /** Ambience volume, % (default 55). */
  ambienceVol: number;
  /** Sound effects volume, % (default 90). */
  sfxVol: number;
  /** Footstep loudness, % of normal (default 100). */
  footstepVol: number;
  musicOn: boolean;
  ambienceOn: boolean;
  footstepsOn: boolean;
  uiSounds: boolean;
  /** Seconds without combat before the music returns to stealth. */
  combatCooldownSec: number;
  /** Seconds for music crossfades. */
  crossfadeSec: number;
  /** Fights with this many alerted foes (or any elite) use the heavy-combat pool. */
  heavyFoeCount: number;
}

export interface KillFreezeTuning {
  /** Master toggle for the assassination freeze/impact package. */
  enabled: boolean;
  /** Full world freeze (hit-stop) on assassination, ms. */
  freezeMs: number;
  /** Bosses: freeze duration multiplier. */
  bossFreezeMult: number;
  /** Slow-motion after the freeze. 1 = off. */
  slowMoScale: number;
  slowMoMs: number;
  /** Camera zoom punch (0 = none). */
  zoomPunch: number;
  /** Screen flash on/off + strength + impact-frame length. */
  flash: boolean;
  flashAlpha: number;
  impactFrameMs: number;
  /** Camera shake strength. */
  shake: number;
  shakeMs: number;
  /** Freeze the game after every assassination until a key / tap (screenshots & tuning). */
  holdUntilKey: boolean;
}

export interface CharacterTuning {
  baseHp: number;
  baseMp: number;
  speedMult: number;
  jumpMult: number;
  airJumps: number;
  canWallCling: boolean;
  bonusBaseDamage: number;
  bonusWeaponDamage: number;
  /** Multiplies attack startup / active / recovery times (lower = faster swings). */
  attackTimeMult: number;
  attackRangeMult: number;
  spellCostMult: number;
  spellCooldownMult: number;
  assassinDamageMult: number;
  assassinMpReward: number;
  assassinIFramesSec: number;
  shadowChainSec: number;
  // Character specials (only used by the owning hero)
  backdashSec: number; // hunter
  hammerMeteorDamage: number; // brute
  katanaMegaBonus: number; // ronin
  zipSlowMo: number; // minstrel
  zipDurationSec: number; // minstrel
  // Monk: Pyre Dash (key 3) + fists
  monkDashLength: number;
  monkDashSec: number;
  monkDashWidth: number;
  monkDashHeightMult: number;
  monkDashDamage: number;
  monkDashKnockback: number;
  monkDashCooldown: number;
  monkComboBonus: number;
  /** Seconds to hold jump on the ground for a fully charged high jump. */
  monkChargeTime: number;
  /** Jump-force multiplier at full charge (1 = normal jump, 1.65 = very high). */
  monkChargeJumpMult: number;
  /** When on, Pyre Dash follows the held 8-way direction (including a down-slam). Off = always dash facing. */
  monkDashDirections: boolean;
  // Wizard: Elemental Bolt (key 1) + Repulsion Nova (key 3)
  wizardBoltSpeed: number;
  wizardBoltRange: number;
  wizardBoltDamage: number;
  wizardNovaRadius: number;
  wizardNovaForce: number;
  wizardNovaLift: number;
  wizardNovaDamage: number;
  wizardNovaCooldown: number;
  /** Seconds the Wizard hovers after a second jump in the air. */
  wizardFloatDuration: number;
  /** Move-speed multiplier while floating. */
  wizardFloatMoveSpeed: number;
  // Assassin: Twin Daggers (key 1), Mark for Death (key 3), Shadow Blink, thrown dagger
  /** Enemy sight range multiplier while this hero is the Assassin (lower = harder to spot). */
  assassinVisionMult: number;
  /** Distance of the Shadow-Step execute on an unaware / low-HP foe (Interact). */
  assassinExecRange: number;
  /** Non-boss foes at or below this fraction of max HP can be shadow-step executed too. */
  assassinExecHpPct: number;
  /** Max distance to place a Mark for Death (and to execute a marked foe). */
  assassinMarkRange: number;
  /** Seconds a mark lasts. */
  assassinMarkDuration: number;
  /** Cooldown of [3] after a mark is executed / a boss mark is placed. */
  assassinMarkCooldown: number;
  /** % extra damage a marked boss takes from every hit. */
  assassinBossMarkBonusPct: number;
  /** Seconds a boss stays marked. */
  assassinBossMarkDuration: number;
  /** Thrown dagger (crouch + [1]) range, damage and cooldown. */
  assassinDaggerRange: number;
  assassinDaggerDamage: number;
  assassinDaggerCooldown: number;
  /** Shadow Blink distance (air, jump again) and whether it passes through foes. */
  assassinBlinkDistance: number;
  assassinBlinkIFrames: number;
  /** Damage of the third (cross-slash) dagger hit. */
  assassinComboBonus: number;
}

export interface EnemyTuning {
  hpMult: number;
  damageMult: number;
  /** Time scale of this enemy's whole AI (movement, cooldowns, windups). */
  speedMult: number;
  visionMult: number;
  /** Seconds from spotting you to first attack. */
  reactionSec: number;
  /** Multiplies telegraph / windup time (higher = easier to dodge). */
  windupMult: number;
  /** Multiplies time between attacks (lower = more aggressive). */
  cooldownMult: number;
}

export interface BossTuning extends EnemyTuning {
  /** HP fraction that triggers Phase II enrage (big bosses). */
  phase2At: number;
  /** Allow Phase II on mini-boss rooms too. */
  phase2OnMiniBoss: boolean;
  /** Pace boost while enraged. */
  enrageSpeed: number;
  /** Post-hit invulnerability multiplier (anti-combo). */
  invulnMult: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Platform extends Rect {
  id: string;
  oneWay?: boolean;
  crumbling?: boolean;
  conveyorDir?: 1 | -1;
  style?:
    | 'stone'
    | 'bridge'
    | 'pillar'
    | 'boss_floor'
    | 'rafter'
    | 'camp_ground'
    | 'timber'
    | 'palisade'
    | 'crypt_slab'
    | 'obsidian'
    | 'grate'
    | 'underground'
    | 'bounce_cap'
    | 'wind_pad'
    | 'cyber_jump_pad'
    | 'cyber_billboard'
    | 'cyber_ac_unit'
    | 'cyber_conveyor'
    | 'gothic_chandelier'
    | 'gothic_gear_belt'
    | 'gothic_blood_fount'
    | 'gothic_iron_balcony'
    | 'necro_soul_geyser'
    | 'necro_bone_bridge'
    | 'necro_bell_platform'
    | 'necro_miasma_bog'
    | 'brimstone_thermal_vent'
    | 'brimstone_chain_walkway'
    | 'brimstone_slag_conveyor'
    | 'brimstone_magma_grate'
    | 'frost_gale_spire'
    | 'frost_stained_bridge'
    | 'frost_glacier_slide'
    | 'frost_rune_balcony'
    | 'frost_glacier_wall'
    | 'frost_bell_deck'
    | 'frost_ice_stair'
    | 'frost_aurora_conduit'
    | 'frost_catapult_ramp'
    | 'frost_fragile_icicle'
    | 'frost_crypt_slab'
    | 'frost_throne_marble'
    | 'velvet_carpet_balcony'
    | 'velvet_stair_step'
    | 'velvet_chandelier_deck'
    | 'velvet_blood_basin'
    | 'velvet_gothic_wall'
    | 'pelagia_bubble_geyser'
    | 'pelagia_tide_current'
    | 'pelagia_crystal_slab'
    | 'ironhorn_war_drum'
    | 'ironhorn_ember_draft'
    | 'ironhorn_tusk_rampart'
    | 'eclipse_rift_pad'
    | 'eclipse_solar_conduit'
    | 'eclipse_prism_arch'
    | 'eclipse_canopy_vault'
    | 'eclipse_abyss_floor'
    | 'eclipse_void_bridge'
    | 'mushroom_canopy_cap'
    | 'mushroom_root_floor'
    | 'mushroom_gill_bridge'
    | 'mushroom_amber_sap'
    | 'mushroom_spore_vent'
    | 'mushroom_jelly_cap'
    | 'mushroom_root_arch'
    | 'mushroom_spore_blossom'
    | 'alien_hull_deck'
    | 'alien_holo_bridge'
    | 'alien_grav_lift'
    | 'alien_mag_rail'
    | 'alien_stasis_pod'
    | 'alien_cryo_gantry'
    | 'alien_conduit_pipe'
    | 'alien_core_floor'
    | 'alien_warp_pad'
    | 'alien_cryo_vent'
    | 'alien_dropship_hull'
    | 'alien_reactor_ring'
    | 'pirate_teak_deck'
    | 'pirate_coral_reef'
    | 'pirate_rigging_net'
    | 'pirate_yardarm_spar'
    | 'pirate_crows_nest'
    | 'pirate_powder_tramp'
    | 'pirate_broadside_cannon'
    | 'pirate_tide_plank'
    | 'pirate_hull_timber'
    | 'pirate_gold_hoard'
    | 'pirate_cargo_net'
    | 'pirate_cursed_helm'
    | 'paradox_mirror_slab'
    | 'paradox_clock_deck'
    | 'paradox_glitch_tile'
    | 'paradox_spectral_timber'
    | 'paradox_escher_stair'
    | 'paradox_frozen_coral'
    | 'paradox_glass_bridge'
    | 'paradox_gear_catwalk'
    | 'paradox_phase_glass'
    | 'paradox_time_spring'
    | 'paradox_warp_cannon'
    | 'paradox_rewind_belt'
    | 'nocturne_buttress_wall'
    | 'nocturne_stained_bridge'
    | 'nocturne_organ_vent'
    | 'nocturne_catacomb_slab'
    | 'nocturne_velvet_dais'
    | 'nocturne_gargoyle_perch'
    | 'nocturne_sewer_current'
    | 'nocturne_bell_deck'
    | 'nocturne_throne_marble'
    | 'goblin_spike_wall'
    | 'goblin_scrap_scaffold'
    | 'goblin_spring_catapult'
    | 'goblin_ore_chute'
    | 'goblin_cage_deck'
    | 'goblin_burrow_dirt'
    | 'goblin_tar_grate'
    | 'goblin_bone_scaffold'
    | 'goblin_maw_altar'
    | 'necro_tomb_wall'
    | 'necro_styx_current'
    | 'necro_willow_bough'
    | 'necro_ossuary_slab'
    | 'necro_coffin_deck'
    | 'necro_iron_fence'
    | 'necro_lich_altar';
}

export interface HangingBrazier {
  id: string;
  x: number;
  y: number;
  anchorY: number;
  vy: number;
  state: 'hanging' | 'falling' | 'smashed';
  swayPhase: number;
  smashTimer: number;
}

export interface TorchProp {
  x: number;
  y: number;
  phase: number;
}

export type InteractableKind =
  | 'chest'
  | 'boss_chest'
  | 'boss_relic'
  | 'exit_door'
  | 'cursed_door'
  | 'cursed_shrine'
  | 'secret_cache'
  | 'captive_cage'
  | 'fountain'
  | 'brazier'
  | 'shrine'
  | 'upgrade_altar'
  | 'item_altar'
  | 'arsenal_relic'
  | 'camp_hero_hunter'
  | 'camp_hero_brute'
  | 'camp_hero_ronin'
  | 'camp_hero_minstrel'
  | 'camp_hero_monk'
  | 'camp_hero_wizard'
  | 'camp_hero_assassin'
  | 'camp_hero_ranger'
  | 'camp_hero_vanguard'
  | 'camp_hero_dancer'
  | 'camp_hero_bouncer'
  | 'camp_hero_thief'
  | 'camp_weapon_rack'
  | 'camp_craft_bench'
  | 'camp_lore_altar'
  | 'camp_raid_gate'
  | 'moba_shop'
  | 'enfo_shop'
  | 'expedition_bonfire'
  | 'expedition_rune'
  | 'expedition_npc'
  | 'expedition_quest_item'
  | 'expedition_reward'
  | 'espionage_intel'
  | 'espionage_sabotage'
  | 'espionage_extract';

export interface GlassWall {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  orientation: 'vertical' | 'horizontal';
  life: number;
  maxLife: number;
  flashTimer: number;
  color: string;
}

export interface SecretWall {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  hp: number;
  maxHp: number;
  broken: boolean;
  flashTimer: number;
  rewardRelic: boolean;
  /** When true, unbroken secret wall physically blocks horizontal passage until smashed open! */
  blocking?: boolean;
}

export interface PhantomAlly {
  id: number;
  characterId: CharacterId;
  x: number;
  y: number;
  facing: Facing;
  timer: number;
  maxTimer: number;
  actionDone: boolean;
  color: string;
}

export interface Interactable {
  id: string;
  kind: InteractableKind;
  x: number;
  y: number;
  label: string;
  used: boolean;
  locked?: boolean;
  /** Visual placeholder. Interaction does nothing and draws no prompt. */
  inert?: boolean;
  /** When set, this exit loads that room instead of stageIndex + 1. */
  targetStageIndex?: number;
  arriveX?: number;
  arriveY?: number;
  arriveFacing?: 1 | -1;
  /** Wooden doorway drawn to the Blob opening, instead of the gothic raid door. */
  fortressDoor?: boolean;
  doorW?: number;
  doorH?: number;
  relicColor?: string;
  isBigBossRelic?: boolean;
}

export interface StageTheme {
  skyTop: string;
  skyBottom: string;
  moonColor: string;
  parallaxColor: string;
  archColor: string;
  windowColor: string;
  stoneFill: string;
  stoneTop: string;
  bossFloorTop: string;
}

export interface HidingSpot {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'alcove' | 'curtain';
}

export interface StageDef {
  index: number;
  roomNumber: number;
  raidId?: RaidId;
  environment?:
    | 'castle'
    | 'goblin_camp'
    | 'cemetery'
    | 'foundry'
    | 'eclipse'
    | 'mushroom'
    | 'sand'
    | 'alien'
    | 'dragon'
    | 'dwarven_mines'
    | 'cyberpunk'
    | 'pirate'
    | 'paradox'
    | 'mansion'
    | 'underwater'
    | 'frost'
    | 'frost_abyss'
    | 'barbaric'
    | 'secret_goblin'
    | 'mirror_cathedral';
  isCamp?: boolean;
  isBigBossRoom?: boolean;
  isBossGauntletRoom?: boolean;
  name: string;
  bossName: string;
  worldWidth: number;
  worldHeight: number;
  floorY: number;
  /** Optional elevated or custom player/party entry point (used for descending mines). */
  spawnX?: number;
  spawnY?: number;
  /** Visual corruption/depth progression tier (0 = outdoor exterior, 1..5 = underground corruption). */
  corruptionStage?: 0 | 1 | 2 | 3 | 4 | 5;
  /** Outdoor mountain exterior approach (open sky, snow peaks, pine ridges, cliffside mine mouth). */
  khazExterior?: boolean;
  /** Outdoor coastal dragon-cemetery cliff approach (open sea sky, sea-stacks, dragon-skull cove mouth). */
  dragonExterior?: boolean;
  /** Non-boss multi-layer traversal/exploration stage whose exit door leads deeper without a boss gate. */
  isTraversalRoom?: boolean;
  bossZoneStartX: number;
  exitDoorX?: number;
  theme: StageTheme;
  platforms: Platform[];
  torches: TorchProp[];
  interactables: Interactable[];
  hidingSpots: HidingSpot[];
  /** Ladder columns. These are not platforms. */
  climbVolumes?: Array<{ id: string; x: number; y: number; w: number; h: number }>;
  /** Non-interactive props (locks, the father, levers). No on-screen text. */
  sceneMarkers?: Array<{
    kind: 'father' | 'lock' | 'lever' | 'key' | 'book' | 'brazier' | 'panel';
    x: number;
    y: number;
    w: number;
    h: number;
  }>;
  /** Optional hand-placed breakable secret walls (passages, hidden attic/crypt vaults). */
  customSecretWalls?: Array<{
    id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    hp?: number;
    rewardRelic?: boolean;
    blocking?: boolean;
  }>;
  createEnemies: (hpMult?: number, flatHpBonus?: number) => Enemy[];
}

export interface Projectile {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  fromEnemy: boolean;
  damage: number;
  /** Set by the tuning layer so per-type damage multipliers only apply once. */
  tuned?: boolean;
  life: number;
  rotation: number;
  kind:
    | 'bone'
    | 'orb'
    | 'fireball'
    | 'gas_flask'
    | 'shockwave'
    | 'lich_bolt'
    | 'sword_wave'
    | 'player_quake'
    | 'katana_wave'
    | 'goblin_arrow'
    | 'goblin_bomb'
    | 'goblin_hex'
    | 'goblin_dagger'
    | 'soul_skull'
    | 'tombstone'
    | 'banshee_wail'
    | 'bone_scythe'
    | 'stone_shard'
    | 'crimson_wave'
    | 'lava_orb'
    | 'storm_arc'
    | 'arcane_bolt'
    | 'thrown_dagger'
    | 'venom_needle'
    | 'grimoire_orb'
    | 'crossbow_bolt'
    | 'chakram'
    | 'chakram_vortex'
    | 'rail_beam'
    | 'spore_glob'
    | 'jade_bolt'
    | 'junk_throw';
  /** Arcane bolt colours (element-tinted) and flags. */
  color?: string;
  color2?: string;
  pierce?: boolean;
  overcharged?: boolean;
  hitIds?: number[];
  startX?: number;
  slotLevel?: number;
  returnTimer?: number;
  returning?: boolean;
  returnAge?: number;
  orbElement?: BaseElementId;
  element?: BaseElementId;
  maxLife?: number;
  /** In PvP Arena or Co-Op, tracks which fighter/bot fired this projectile. */
  arenaOwnerId?: string;
  /** Junky Thief projectile metadata */
  junkVariant?: number;
  blindDuration?: number;
  speedBonusMult?: number;
  /** Wizard same-spell resonance tier (1=normal, 2=Twin, 3=Tri-Overcharged) */
  resonanceTier?: number;
  /** 2v2 Siege team ownership for towers/creeps/heroes */
  mobaTeam?: 'blue' | 'red';
}

export interface TrashTrap {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  timer: number;
  maxTimer: number;
  variant: number;
  powerLevel: number;
  surfaceMode: SurfaceWalkMode;
  detonated: boolean;
}

export interface GasCloud {
  id: number;
  x: number;
  y: number;
  radius: number;
  life: number;
  maxLife: number;
  tickTimer: number;
  tickDamage: number;
  slotLevel: number;
}

export interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  life: number;
  maxLife: number;
}

/** attacks-v1: short-lived elemental patch left by attacks / ability [3]. */
export interface AffinityZone {
  x: number;
  y: number;
  r: number;
  life: number;
  maxLife: number;
  kind: BaseElementId;
  tick: number;
  hitIds: Set<number>;
}

export interface GroundHazard {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  warnTimer: number;
  maxWarn: number;
  activeTimer: number;
  maxActive: number;
  damage: number;
  kind: 'flame_pillar' | 'hex_pillar' | 'eclipse_pillar' | 'bone_spike';
  hitPlayer: boolean;
  tuned?: boolean;
}

export interface GrappleState {
  active: boolean;
  phase: 'extending' | 'pulling';
  x: number;
  y: number;
  vx: number;
  vy: number;
  maxLength: number;
  timer: number;
  slotLevel: number;
}

export interface Afterimage {
  x: number;
  y: number;
  facing: Facing;
  crouching: boolean;
  color: string;
  life: number;
  maxLife: number;
}

export interface Player {
  characterId: CharacterId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseW: number;
  baseH: number;
  crouchBaseH: number;
  facing: Facing;
  onGround: boolean;
  crouching: boolean;

  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  hpRegenLevel: number;
  mpRegenLevel: number;
  hpRegenAccum: number;
  mpRegenAccum: number;

  coyoteTimer: number;
  jumpBufferTimer: number;
  dropThroughTimer: number;
  airJumpsRemaining: number;
  airBackdashUsed: boolean;
  jumpCutApplied: boolean;

  // Mega Man X-style Wall Cling & Wall Jump (Ronin)
  wallClingDir: -1 | 0 | 1;
  wallJumpLockTimer: number;

  // Ledge Grab & Pull-Up (All Characters)
  ledgeGrabActive: boolean;
  ledgeGrabTimer: number;
  ledgeGrabDuration: number;
  ledgeStartX: number;
  ledgeStartY: number;
  ledgeTargetX: number;
  ledgeTargetY: number;
  ledgeCooldown: number;

  weapon: WeaponId;
  unlockedWeapons: WeaponId[];
  weaponDamageBonus: number;

  attackState: 'idle' | 'startup' | 'active' | 'recovery';
  attackTimer: number;
  attackTotalStartup: number;
  attackWasCrouching: boolean;
  attackWasAirborne: boolean;
  attackWeapon: WeaponId;
  attackHitIds: Set<number>;
  attackBufferTimer: number;

  // Katana Key 3: Charge -> Huge Wide Iaijutsu Slash
  katanaChargeTimer: number;
  katanaChargeMax: number;
  katanaMegaSlashTimer: number;
  katanaMegaSlashMax: number;
  katanaMegaHitIds: Set<number>;

  // Hammer Key 3: Meteor Leap -> Massive AoE Ground Slam
  hammerLeapState: 'none' | 'rising' | 'slamming';
  hammerLeapTimer: number;

  // Crimson Rapier Key 3: Phantom Lunge
  rapierLungeTimer: number;
  rapierLungeHitIds: Set<number>;

  // Obsidian Greataxe Key 3: Cyclone Cleave
  axeSpinTimer: number;
  axeSpinTickTimer: number;

  // Storm Naginata Key 3: Tempest Vault
  naginataVaultTimer: number;
  naginataVaultHitIds: Set<number>;

  // Minstrel Ribbon-Whip Grapple Zip, Vault Throw, & Encore Waltz Dance
  minstrelZipActive: boolean;
  minstrelZipX: number;
  minstrelZipY: number;
  minstrelZipTimer: number;
  minstrelZipHitIds: Set<number>;
  minstrelVaultTimer: number;
  minstrelVaultHitIds: Set<number>;
  minstrelDanceTimer: number;
  minstrelDanceTickTimer: number;

  // Monk: Pyre Dash (key 3), Cinder Palm (spell), fist combo
  monkDashTimer: number;
  monkDashHitIds: Set<number>;
  monkComboStep: number;
  monkComboTimer: number;
  monkPalmTimer: number;
  /** Seconds jump has been held on the ground to charge a high jump. */
  monkChargeTimer: number;
  /** 0..1 charge amount (for the meter and glow). */
  monkCharge: number;
  /** Unit direction of the active Pyre Dash. */
  monkDashDirX: number;
  monkDashDirY: number;
  /** Air downward Pyre Dash: slam until landing, then impact. */
  monkDashSlam: boolean;
  // Wizard: Repulsion Nova pose timer, bolt counter for Overcharge passive, Chain Storm pose
  wizardNovaTimer: number;
  wizardBoltCount: number;
  wizardCastTimer: number;
  /** Remaining hover time after a second jump in the air. */
  wizardFloatTimer: number;
  /** True once the air-float has been used this airtime. */
  wizardFloatUsed: boolean;
  // Assassin: Shadow Step pose timer, Shadow Blink (once per airtime), thrown-dagger pose + cooldown
  assassinStepTimer: number;
  assassinBlinkTimer: number;
  assassinBlinkUsed: boolean;
  assassinThrowTimer: number;
  assassinThrowCooldown: number;
  assassinMarkCastTimer: number;
  assassinComboStep: number;
  assassinComboTimer: number;

  isHidden: boolean;
  ambushTimer: number;
  shadowChainTimer: number;
  shadowChainCount: number;
  level: number;
  xp: number;
  xpToNext: number;
  assassinTrainingLevel: number;
  swiftFootworkLevel: number;
  baseElements: BaseElementId[];
  combinedElement: CombinedElementId | null;
  elementResonance: number;
  affinityLevel: number;
  affinityLockedSingle: boolean;
  weaponPowerLevel: number;
  weaponTechniqueLevel: number;
  itemSlotLevel: number;
  specialItemSlotLevel: number;
  potionPowerBonus: number;
  itemExtraUsesBonus: number;
  specialItemPowerBonus: number;
  specialItemMaxChargesBonus: number;
  alchemistBeltLevel: number;
  /** Extra cooldown recovery from level-up relics. */
  cooldownRank: number;
  /** Kill-heal rank from level-up relics. */
  lifestealRank: number;
  cursedRelics: CursedRelicId[];
  mirrorCrownHitCounter: number;
  voidEdgeMpCooldown: number;
  parryWindowTimer: number;
  parryCooldownTimer: number;
  weaponChargeTimer: number;
  grimoireElementIndex: number;
  grimoireOrbs: number;
  grimoireOrbRechargeTimer: number;
  shieldGuardActive: boolean;
  vanguardBashTimer: number;
  vanguardBashHitIds: Set<number>;
  // Prism Striker (Bouncer) Physics Ricochet Lunge
  bounceActive: boolean;
  bouncesLeft: number;
  maxBounces: number;
  bounceTimer: number;
  bounceSpeed: number;
  bounceHitIds: Set<number>;
  bounceWallCooldown: number;
  bounceDistLeft: number;
  bounceCountDone: number;
  tagPartner: CharacterId | null;
  tagPartnerCooldown: number;
  cursedGlassVulnerable: boolean;
  skin: HeroSkinId;
  runRelicLevels: Record<SacrificeAltarStat, number>;
  backdashTimer: number;
  weaponSkillCooldown: number;
  dashAttackTimer: number;
  dashAttackLevel: number;
  dashAttackHitIds: Set<number>;
  fireWeaponTimer: number;
  fireWeaponLevel: number;
  armorShield: number;
  armorTimer: number;

  unlockedAbilities: AbilityId[];
  unlockedAbilitySlots: number;
  abilitySlots: [AbilityId, AbilityId, AbilityId];
  abilitySlotLevels: [number, number, number];
  abilityCooldowns: Record<AbilityId, number>;

  // Flexible 3-Slot Loadout ([4], [5], [6]) — Wizard can use all 3 for Spells; Thief can use all 3 for Items!
  slotModes: [SlotKind, SlotKind, SlotKind];
  itemSlots: [ItemId, ItemId, ItemId];
  itemCounts: Record<ItemId, number>;
  specialItemSlot: SpecialItemId;
  specialItemSlots: [SpecialItemId, SpecialItemId, SpecialItemId];
  specialItemCounts: Record<SpecialItemId, number>;
  specialItemCooldown: number;
  grapple: GrappleState;

  // Junky Thief Surface Walking (vertical walls & upside-down ceilings)
  surfaceWalkMode: SurfaceWalkMode;
  surfaceWalkPlatId: string | null;
  surfaceDetachCooldown: number;

  hitStunTimer: number;
  isAirKnockback: boolean;
  invulnTimer: number;
  flashTimer: number;

  // Elemental Status Effects inflicted on the player
  statusBurnTimer: number;
  statusBurnTickTimer: number;
  statusFreezeTimer: number;
  statusStunTimer: number;
  statusPoisonTimer: number;
  statusPoisonTickTimer: number;
  /** Poison stacks, 1–3. Each stack is one damage per tick. */
  statusPoisonStacks: number;
  statusBlindTimer: number;
  statusBleedTimer: number;
  statusSoakedTimer: number;
  statusHexTimer: number;

  animTime: number;
  landTimer: number;
}

export interface Enemy {
  id: number;
  type: EnemyType;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseW: number;
  baseH: number;
  facing: Facing;
  hp: number;
  maxHp: number;
  isBoss: boolean;
  isBigBoss?: boolean;
  enraged?: boolean;
  summoned?: boolean;
  isMirrorPhantom?: boolean;
  mirrorSplitDone?: boolean;

  homeX: number;
  homeY: number;
  patrolRadius: number;
  visionRange: number;
  alerted: boolean;
  alertTimer: number;

  onGround: boolean;
  attackCooldown: number;
  attackChargeTimer: number;
  chargeDuration: number;
  pendingAttackKind?: string;
  lungeTimer: number;
  chargeVx: number;
  chargeVy: number;
  stateTimer: number;
  flashTimer: number;
  invulnTimer: number;
  bossHitCounter: number;
  hurtStunTimer: number;
  burnTimer: number;
  burnTickTimer: number;
  chillTimer?: number;
  witherTimer?: number;
  witherTickTimer?: number;
  /** Assassin poison and elemental poison: damage over time. Stacks raise the tick. */
  poisonTimer?: number;
  poisonTickTimer?: number;
  poisonStacks?: number;
  /** Mark for Death: seconds left; boss marks add damage taken. */
  markTimer?: number;
  markMaxTimer?: number;
  /** Elemental Affinity & Status Effects */
  element?: BaseElementId;
  /** Venture Forth: extra resists, not including this foe's weakness. */
  ventureResists?: BaseElementId[];
  /** Venture Forth 2: one of those resists is a full immunity. */
  ventureImmune?: BaseElementId;
  freezeTimer?: number;
  stunTimer?: number;
  blindTimer?: number;
  bleedTimer?: number;
  bleedTickTimer?: number;
  soakedTimer?: number;
  hexTimer?: number;
  animTime: number;
  dead: boolean;
  /** Elite Surge marks extra foes as elites. */
  challengeElite?: boolean;
  shieldActive?: boolean;
  attackSwingTimer?: number;
  telegraphTargetX?: number;
  telegraphTargetY?: number;
  /** Progressive corruption tier (1 = mild, 4-5 = fully possessed) for bespoke campaign visuals. */
  corruptionTier?: 1 | 2 | 3 | 4 | 5;
  /** Progressive dwarven boss mutation stage (1..5) rendered in Khaz-Vaelor Corrupted Mines. */
  dwarfBossForm?: 1 | 2 | 3 | 4 | 5;
  /** v17 TEST: new Frost Warden enemy art (mockup v1) this enemy is drawn with. */
  skin?: string;
}

export interface FxTuning {
  /** Master switch for the elemental affinity effects (movement, attacks, status). */
  affinityFx: boolean;
  /** Overall amount of affinity particles / effects on desktop (1 = default). */
  intensity: number;
  /** Same, used on the phone layout. */
  mobileIntensity: number;
  movementFx: boolean;
  attackFx: boolean;
  statusFx: boolean;
  /** Low ground aura + body motes while running / idle. */
  runAura: boolean;
  /** Length of the elemental wake behind the hero when sprinting / dashing (0 = off). */
  trailLength: number;
  /** Hard cap on affinity particles alive at once (desktop / phone). */
  particleCap: number;
  mobileParticleCap: number;
  /** Per-element impact shake (earth heavy, air light…) — multiplier on top of Screen Shake (All). */
  elementShakeMult: number;
  /** Per-element extra hit-stop (earth/shadow longer, air none) — multiplier. */
  elementHitstopMult: number;
  /** Weapon evolution visuals (every 5 weapon upgrades). */
  weaponEvoFx: boolean;
  /** Glow strength on evolved weapons and their attack trails. */
  weaponEvoGlow: number;
  /** Flash / rune circle / text / sound moment when a weapon evolves. */
  tierUpMoment: boolean;
  /** Visual-only preview: 0 = off, 1.. = element index (see list in the Tune panel). */
  previewElement: number;
  /** Visual-only preview: 0 = off, 1 = Base, 2 = Awakened, 3 = Mythic, 4 = Transcendent. */
  previewEvoTier: number;
}

/** attacks-v1: weapon-tier and affinity changes to the attack itself and ability [3]. */
export interface CombatTuning {
  weaponEvoAttacks: boolean;
  affinityAttacks: boolean;
  evoReach: number;
  evoPower: number;
  affinityPower: number;
  mutedBolts: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  kind: 'sparkle' | 'ember' | 'slash' | 'dust' | 'gas' | 'blood' | 'blood_mist' | 'energy_wisp';
  rotation: number;
  targetX?: number;
  targetY?: number;
}

export interface BloodStain {
  x: number;
  y: number;
  width: number;
  color: string;
  alpha: number;
}

export interface SlashLine {
  x: number;
  y: number;
  angle: number;
  length: number;
  width: number;
  color: string;
  coreColor: string;
  life: number;
  maxLife: number;
}

export interface BossDeathSequence {
  id: number;
  x: number;
  y: number;
  floorY: number;
  timer: number;
  duration: number;
  isBigBoss: boolean;
  color: string;
  secondaryColor: string;
  bossName: string;
  spawnsRelic: boolean;
  relicSpawned: boolean;
  shardGain: number;
  coreGain: number;
  nextPulseTime: number;
}

export interface DamageNumber {
  x: number;
  y: number;
  vy: number;
  text: string;
  subtext?: string;
  color: string;
  scale: number;
  life: number;
  maxLife: number;
}

export interface CameraState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  anchorY: number;
  shakeTime: number;
  shakeDuration: number;
  shakeMagnitude: number;
  offsetX: number;
  offsetY: number;
}

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  jumpHeld: boolean;
  jumpJustPressed: boolean;
  attackJustPressed: boolean;
  attackHeld?: boolean;
  backdashJustPressed: boolean;
  interactJustPressed: boolean;
  spellJustPressed: boolean;
  itemJustPressed: boolean;
  specialItemJustPressed: boolean;
  autoAttack?: boolean;
  /** Mobile: drop through a one-way platform without jumping (deep stick-down). */
  dropJustPressed?: boolean;
}

export interface BossHudBar {
  id: number;
  name: string;
  hp: number;
  maxHp: number;
  enraged: boolean;
  isBigBoss: boolean;
  element?: BaseElementId;
  ventureNote?: string;
}

export type FrostVisualStyle = 'moonlit_gothic' | 'crimson_eclipse' | 'astral_cathedral';

export interface HudSnapshot {
  /** Mobile: an unaware enemy is lined up for a stealth assassination (Interact button). */
  assassinationReady?: boolean;
  /** Assassin: a foe is marked for death — [3] will shadow-step execute it. */
  assassinMarkLive?: boolean;
  /** Assassin: seconds left on the live mark (0 if none). */
  assassinMarkTime?: number;
  characterId: CharacterId;
  activeRaidId: RaidId;
  activeRaidName: string;
  frostVisualStyle?: FrostVisualStyle;
  /** Frostwarden v9 art on (5-stage frost map backdrop + pixel tiles). */
  frostV9Art?: boolean;
  frostBgV11?: boolean;
  frostLayoutV12?: boolean;
  frostBossV13?: boolean;
  frostEnemiesNew?: boolean;
  frostSoundNew?: boolean;
  raidOrderTier: number;
  raidsClearedInRun: RaidId[];
  offeredRaids: RaidId[];
  endRaidUnlocked: boolean;
  raidsRequiredForEnd: number;
  oneLifeLocked?: boolean;
  pendingRaidName?: string;
  roomTimeLeft?: number;
  roomTimeMax?: number;
  ventureForthCount?: number;
  failNote?: string;
  inCamp: boolean;
  isBigBossRoom: boolean;
  roomNumber: number;
  raidRoomsTotal: number;
  raidsCompleted: number;
  roomsCleared: number[];
  shards: number;
  bossCores: number;
  ownedArtifacts: ArtifactId[];
  ownedPveHeirlooms: PveHeirloomId[];
  equippedPveHeirlooms: PveHeirloomId[];
  isPvpZeroMode: boolean;
  undyingUsed: boolean;
  bossChestSpawned: boolean;
  exitDoorUnlocked: boolean;

  stageIndex: number;
  stageCount: number;
  stageName: string;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  hpRegenLevel: number;
  mpRegenLevel: number;
  weapon: WeaponId;
  unlockedWeapons: WeaponId[];
  weaponDamageBonus: number;
  isHidden: boolean;
  wallClingDir: -1 | 0 | 1;
  ledgeGrabActive: boolean;
  katanaCharging: boolean;
  armorShield: number;
  armorTimer: number;
  fireWeaponTimer: number;
  weaponSkillCooldown: number;
  unlockedAbilities: AbilityId[];
  unlockedAbilitySlots: number;
  abilitySlots: [AbilityId, AbilityId, AbilityId];
  abilitySlotLevels: [number, number, number];
  abilityCooldowns: Record<AbilityId, number>;
  slotModes: [SlotKind, SlotKind, SlotKind];
  itemSlots: [ItemId, ItemId, ItemId];
  itemCounts: Record<ItemId, number>;
  specialItemSlot: SpecialItemId;
  specialItemSlots: [SpecialItemId, SpecialItemId, SpecialItemId];
  specialItemCounts: Record<SpecialItemId, number>;
  specialItemCooldown: number;
  surfaceWalkMode: SurfaceWalkMode;
  eclipseFreezeTimer: number;
  level: number;
  xp: number;
  xpToNext: number;
  baseElements: BaseElementId[];
  combinedElement: CombinedElementId | null;
  elementResonance: number;
  affinityLevel: number;
  affinityMaxLevel: number;
  weaponPowerLevel: number;
  weaponPowerEvolutionTier: number;
  weaponTechniqueLevel: number;
  weaponEvolutionTier: number;
  spellEvolutionTier: number;
  itemSlotLevel: number;
  itemSlotEvolutionTier: number;
  specialItemSlotLevel: number;
  specialItemSlotEvolutionTier: number;
  cursedRelics: CursedRelicId[];
  shadowChainTimer: number;
  shadowChainCount: number;
  minstrelSlowMo: boolean;
  nearbyInteractableLabel: string | null;
  enemiesRemaining: number;
  enemiesTotal: number;
  bossName: string;
  bossHp: number | null;
  bossMaxHp: number | null;
  bossActive: boolean;
  bossEnraged: boolean;
  activeBosses: BossHudBar[];
  status: GameStatus;
  pendingUpgrades: UpgradeOption[];
  upgradePromptTitle: string;
  hasDeferredUpgrade: boolean;
  deferredUpgradeTitle: string;
  assassinations: number;
  crits: number;
  parries: number;
  parryCooldown: number;
  secretsFound: number;
  isCursedChamber: boolean;
  cursedDoorAvailable: boolean;
  tagPartner: CharacterId | null;
  tagPartnerCooldown: number;
  gold: number;
  raidGoldEarned: number;
  raidDamageDealt: number;
  raidElapsedSeconds: number;
  raidMapRelicsCollected: number;
  raidScore: number;
  raidRank: 'S' | 'A' | 'B' | 'C';
  runHeroLocked: CharacterId | null;
  testFreeHeroSwitch: boolean;
  skin: HeroSkinId;
  unlockedSkins: HeroSkinId[];
  unlockedSpecials: SpecialItemId[];
  charPermanentWeapons: WeaponId[];
  charPermanentSpells: AbilityId[];
  runRelicLevels: Record<SacrificeAltarStat, number>;
  permAltarBonuses: Record<SacrificeAltarStat, number>;
  bossCharms: BossCharmId[];
  activeCharmSynergies: CharmSynergyId[];
  lastBossCharmDrop: BossCharmId | null;
  grimoireElement?: BaseElementId;
  grimoireOrbs?: number;
  bouncesLeft?: number;
  maxBounces?: number;
  collectedLoreIds: string[];
  lastLoreToast: { id: string; title: string; raidName: string; count: number } | null;
  playerStatuses: Partial<Record<ElementalStatusId, number>>;
  progressPct: number;
  coopPartySize?: number;
  coopMode?: CoopGameMode;
  coopDifficultyLabel?: string;
  coopFighters?: ArenaFighterHud[];
  arenaActive?: boolean;
  arenaCountdown?: number;
  arenaWinnerId?: string | null;
  arenaWinnerName?: string | null;
  arenaLocalWon?: boolean;
  arenaRelicRewards?: string[];
  arenaRaidName?: string;
  moba?: import('./mobaSiege').MobaHudSnapshot | null;
  enfo?: import('./enfoSurvival').EnfoHudSnapshot | null;
  expedition?: import('./coopExpedition').ExpeditionHudSnapshot | null;
  espionage?: import('./espionageContract').EspionageHudSnapshot | null;
}

export type CoopGameMode = 'standard' | 'assassination' | 'dota_pvp' | 'enfo_survival' | 'coop_expedition' | 'espionage';

export interface PartyMemberConfig {
  id: string;
  slotIndex: number;
  name: string;
  characterId: CharacterId;
  weapon: WeaponId;
  skin: string;
  isBot: boolean;
  isLocal: boolean;
}

export interface PartyFighter {
  id: string;
  slotIndex: number;
  name: string;
  characterId: CharacterId;
  weapon: WeaponId;
  skin: HeroSkinId;
  isBot: boolean;
  isRemote: boolean;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  onGround: boolean;
  hp: number;
  maxHp: number;
  alive: boolean;
  attackState: 'idle' | 'startup' | 'active' | 'recovery';
  attackTimer: number;
  attackCooldown: number;
  skillCooldown: number;
  spellCooldown: number;
  jumpCooldown: number;
  invulnTimer: number;
  flashTimer: number;
  animTime: number;
  aiStrafeDir: 1 | -1;
  aiStrafeTimer: number;
  crouching?: boolean;
  stealthState?: 'follow' | 'sneak_flank' | 'hide' | 'combat';
  dodgeCooldown?: number;
  kills: number;
  netX: number;
  netY: number;
  stageIndex: number;
  team?: 'blue' | 'red';
  respawnTimer?: number;
  mobaLane?: 'top' | 'mid' | 'bot';
}

export interface ArenaFighterHud {
  id: string;
  slotIndex: number;
  name: string;
  characterId: CharacterId;
  isBot: boolean;
  isLocal: boolean;
  color: string;
  hp: number;
  maxHp: number;
  alive: boolean;
  kills: number;
}

export interface CoopDifficultyInfo {
  partySize: number;
  enemyHpMult: number;
  extraEnemyPct: number;
  enemyPaceMult: number;
  rewardBonusPct: number;
  label: string;
}


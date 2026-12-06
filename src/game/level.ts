import {
  Enemy,
  EnemyType,
  Facing,
  HidingSpot,
  Interactable,
  Platform,
  RaidId,
  StageDef,
  TorchProp,
} from './types';

export interface EnemySpawn {
  type: EnemyType;
  x: number;
  y: number;
  facing: Facing;
  patrolRadius: number;
  customName?: string;
  customHp?: number;
  customScaleW?: number;
  customScaleH?: number;
  isBigBoss?: boolean;
  corruptionTier?: 1 | 2 | 3 | 4 | 5;
  dwarfBossForm?: 1 | 2 | 3 | 4 | 5;
}

export const ENEMY_SPECS: Record<
  EnemyType,
  {
    name: string;
    baseW: number;
    baseH: number;
    hp: number;
    visionRange: number;
    isBoss: boolean;
    isBigBoss?: boolean;
  }
> = {
  // Nocturne Castle Roster
  ghoul: { name: 'Ghoul', baseW: 28, baseH: 46, hp: 2, visionRange: 210, isBoss: false },
  skeleton: { name: 'Skeleton', baseW: 26, baseH: 48, hp: 3, visionRange: 270, isBoss: false },
  bat: { name: 'Night Bat', baseW: 32, baseH: 22, hp: 2, visionRange: 280, isBoss: false },
  knight: { name: 'Halberd Knight', baseW: 34, baseH: 56, hp: 4, visionRange: 240, isBoss: false },
  boss_vampire_duelist: {
    name: 'Baron Bloodfang',
    baseW: 44,
    baseH: 72,
    hp: 15,
    visionRange: 520,
    isBoss: true,
  },
  boss_colossus: {
    name: 'Clockwork Colossus',
    baseW: 62,
    baseH: 88,
    hp: 22,
    visionRange: 520,
    isBoss: true,
  },
  boss_malakor: {
    name: 'Hollow Inquisitor',
    baseW: 48,
    baseH: 82,
    hp: 24,
    visionRange: 560,
    isBoss: true,
  },
  boss_gargoyle_king: {
    name: 'Obsidian Gargoyle Lord',
    baseW: 58,
    baseH: 82,
    hp: 28,
    visionRange: 560,
    isBoss: true,
  },
  boss_valerius: {
    name: 'Lord Valerius · Crimson Sovereign',
    baseW: 76,
    baseH: 118,
    hp: 64,
    visionRange: 620,
    isBoss: true,
    isBigBoss: true,
  },

  // Goblin Dark Fortress Grotesque Swarm Roster (small, hunched, low-HP hordes + Ritualists & Jailers)
  goblin_grunt: { name: 'Goblin Gnawer', baseW: 20, baseH: 32, hp: 1, visionRange: 290, isBoss: false },
  goblin_skulker: { name: 'Feral Skulker', baseW: 24, baseH: 26, hp: 1, visionRange: 320, isBoss: false },
  goblin_archer: { name: 'Goblin Stalker', baseW: 20, baseH: 34, hp: 1, visionRange: 350, isBoss: false },
  goblin_hornblower: { name: 'Goblin Horn-Caller', baseW: 22, baseH: 36, hp: 2, visionRange: 420, isBoss: false },
  goblin_bomber: { name: 'Goblin Sapper', baseW: 23, baseH: 34, hp: 2, visionRange: 310, isBoss: false },
  goblin_jailer: { name: 'Goblin Jailer', baseW: 28, baseH: 44, hp: 3, visionRange: 310, isBoss: false },
  goblin_shaman: { name: 'Goblin Hexer', baseW: 23, baseH: 38, hp: 2, visionRange: 330, isBoss: false },
  goblin_acolyte: { name: 'Maw Acolyte', baseW: 24, baseH: 40, hp: 2, visionRange: 360, isBoss: false },
  goblin_brute: { name: 'Hobgoblin Flayer', baseW: 38, baseH: 56, hp: 4, visionRange: 280, isBoss: false },
  boss_goblin_chief: {
    name: 'Skritch the Gate-Gnawer',
    baseW: 40,
    baseH: 58,
    hp: 16,
    visionRange: 540,
    isBoss: true,
  },
  boss_goblin_sapper: {
    name: 'Bombo the Mad Sapper',
    baseW: 48,
    baseH: 66,
    hp: 21,
    visionRange: 540,
    isBoss: true,
  },
  boss_goblin_drillmaster: {
    name: 'Drillmaster Gnaw-Spine',
    baseW: 52,
    baseH: 74,
    hp: 24,
    visionRange: 560,
    isBoss: true,
  },
  boss_goblin_warden: {
    name: 'Warden Bone-Rattle',
    baseW: 60,
    baseH: 84,
    hp: 28,
    visionRange: 580,
    isBoss: true,
  },
  boss_goblin_shaman: {
    name: 'High Shaman Malgrok · Herald of the Maw',
    baseW: 62,
    baseH: 96,
    hp: 36,
    visionRange: 640,
    isBoss: true,
  },
  boss_goblin_behemoth: {
    name: 'Grimjaw the Siege-Hulk',
    baseW: 62,
    baseH: 88,
    hp: 30,
    visionRange: 560,
    isBoss: true,
  },
  boss_goblin_warlord: {
    name: 'Warchief Kragmash · Fortress Butcher',
    baseW: 68,
    baseH: 98,
    hp: 22,
    visionRange: 560,
    isBoss: true,
  },

  // Weeping Necropolis (Cemetery) Roster
  grave_hound: { name: 'Crypt Hound', baseW: 36, baseH: 30, hp: 2, visionRange: 250, isBoss: false },
  wraith: { name: 'Grave Wraith', baseW: 30, baseH: 48, hp: 3, visionRange: 300, isBoss: false },
  gargoyle: { name: 'Tomb Gargoyle', baseW: 36, baseH: 46, hp: 3, visionRange: 300, isBoss: false },
  acolyte: { name: 'Crypt Acolyte', baseW: 26, baseH: 48, hp: 3, visionRange: 300, isBoss: false },
  boss_gravedigger: {
    name: 'Mortis the Gravedigger',
    baseW: 54,
    baseH: 80,
    hp: 16,
    visionRange: 540,
    isBoss: true,
  },
  boss_banshee: {
    name: 'Wailing Banshee',
    baseW: 48,
    baseH: 78,
    hp: 22,
    visionRange: 560,
    isBoss: true,
  },
  boss_executioner: {
    name: 'Crypt Executioner',
    baseW: 60,
    baseH: 90,
    hp: 26,
    visionRange: 540,
    isBoss: true,
  },
  boss_bone_reaver: {
    name: 'Bone Reaver Lord',
    baseW: 56,
    baseH: 88,
    hp: 30,
    visionRange: 560,
    isBoss: true,
  },
  boss_necromancer: {
    name: 'Vespera · Arch-Necromancer',
    baseW: 74,
    baseH: 118,
    hp: 66,
    visionRange: 620,
    isBoss: true,
    isBigBoss: true,
  },

  // Brimstone Sanctum (Volcanic Foundry) Roster
  ember_imp: { name: 'Magma Imp', baseW: 30, baseH: 32, hp: 2, visionRange: 295, isBoss: false },
  obsidian_guard: { name: 'Obsidian Sentinel', baseW: 38, baseH: 60, hp: 4, visionRange: 250, isBoss: false },
  boss_cinder_warden: {
    name: 'Cinder Warden',
    baseW: 54,
    baseH: 82,
    hp: 17,
    visionRange: 540,
    isBoss: true,
  },
  boss_pyre_matriarch: {
    name: 'Pyre Matriarch',
    baseW: 50,
    baseH: 82,
    hp: 23,
    visionRange: 560,
    isBoss: true,
  },
  boss_slag_titan: {
    name: 'Slag Colossus',
    baseW: 64,
    baseH: 92,
    hp: 28,
    visionRange: 540,
    isBoss: true,
  },
  boss_infernal_knight: {
    name: 'Ashen Dread-Knight',
    baseW: 56,
    baseH: 88,
    hp: 31,
    visionRange: 560,
    isBoss: true,
  },
  boss_forge_lord: {
    name: 'Ignis · Infernal Forge-Lord',
    baseW: 86,
    baseH: 126,
    hp: 70,
    visionRange: 640,
    isBoss: true,
    isBigBoss: true,
  },

  // Eclipse Citadel — THE BIG BAD END BOSS
  boss_eclipse_overlord: {
    name: 'Draculor · Eclipse Overlord',
    baseW: 92,
    baseH: 138,
    hp: 95,
    visionRange: 680,
    isBoss: true,
    isBigBoss: true,
  },

  // The Mushroom Kingdom — BIG BOSS
  boss_mushroom_sovereign: {
    name: 'Sporelord Amanita · Mycelium Sovereign',
    baseW: 88,
    baseH: 130,
    hp: 72,
    visionRange: 640,
    isBoss: true,
    isBigBoss: true,
  },

  // Sand Fortress — BIG BOSS
  boss_sand_pharaoh: {
    name: 'Pharaoh-Khan Sethra · Solar Zenith Sovereign',
    baseW: 82,
    baseH: 128,
    hp: 84,
    visionRange: 680,
    isBoss: true,
    isBigBoss: true,
  },

  // Alien Ship — BIG BOSS
  boss_alien_archon: {
    name: 'Void Archon Xel\'Vora · Star Harvester',
    baseW: 86,
    baseH: 128,
    hp: 76,
    visionRange: 660,
    isBoss: true,
    isBigBoss: true,
  },

  // Dragon Crane — BIG BOSS
  boss_dragon_crane: {
    name: 'Longhe · The Slumbering Elder Wyrm',
    baseW: 96,
    baseH: 122,
    hp: 78,
    visionRange: 670,
    isBoss: true,
    isBigBoss: true,
  },

  // The Mushroom Kingdom — Bespoke Fungal Roster
  spore_hopper: { name: 'Spring-Cap Hopper', baseW: 32, baseH: 38, hp: 4, visionRange: 320, isBoss: false },
  mycelium_spitter: { name: 'Acid-Funnel Spitter', baseW: 34, baseH: 50, hp: 4, visionRange: 380, isBoss: false },
  cap_brute: { name: 'Armored Cap-Juggernaut', baseW: 46, baseH: 58, hp: 6, visionRange: 310, isBoss: false },

  // Sand Fortress — Elite Desert Sand-People Roster
  dune_stalker: { name: 'Mirage-Blade Stalker', baseW: 30, baseH: 52, hp: 4, visionRange: 355, isBoss: false },
  scarab_swarmer: { name: 'Solar-Brass Scarab', baseW: 36, baseH: 28, hp: 4, visionRange: 330, isBoss: false },
  sun_acolyte: { name: 'Solar Mirror Priest', baseW: 30, baseH: 54, hp: 4, visionRange: 405, isBoss: false },
  sand_thief: { name: 'Elite Dune Sand-Thief', baseW: 32, baseH: 50, hp: 4, visionRange: 385, isBoss: false },
  sand_archer: { name: 'Desert Sun-Marksman', baseW: 30, baseH: 52, hp: 4, visionRange: 470, isBoss: false },
  boss_sand_thief: {
    name: 'Mirage-Blade Tariq · Sand Thief Captain',
    baseW: 46,
    baseH: 74,
    hp: 24,
    visionRange: 580,
    isBoss: true,
  },
  boss_dune_warlord: {
    name: 'Qadir the Dust-Breaker · Canyon Warlord',
    baseW: 60,
    baseH: 90,
    hp: 28,
    visionRange: 600,
    isBoss: true,
  },
  boss_sand_colossus: {
    name: 'Khepri-Stone · Sandstone Colossus',
    baseW: 74,
    baseH: 110,
    hp: 34,
    visionRange: 620,
    isBoss: true,
  },
  boss_solar_vizier: {
    name: 'Royal Vizier Khem · Solar Hierophant',
    baseW: 54,
    baseH: 88,
    hp: 38,
    visionRange: 640,
    isBoss: true,
  },

  // Alien Ship — Bespoke Xeno-Tech Roster
  plasma_drone: { name: 'Plasma Saucer-Drone', baseW: 38, baseH: 26, hp: 3, visionRange: 340, isBoss: false },
  void_stalker: { name: 'Xeno Leaper', baseW: 34, baseH: 44, hp: 4, visionRange: 300, isBoss: false },
  mech_turret: { name: 'Exo-Rail Walker', baseW: 42, baseH: 60, hp: 5, visionRange: 380, isBoss: false },

  // Dragon Crane — Bespoke Dragon-Bone Cove & Cult Roster
  crane_disciple: { name: 'Wyrm-Cult Zealot', baseW: 28, baseH: 50, hp: 3, visionRange: 310, isBoss: false },
  jade_sentinel: { name: 'Ossuary Jade Censer', baseW: 34, baseH: 46, hp: 4, visionRange: 330, isBoss: false },
  cloud_wyrmling: { name: 'Cove Bone-Wyrmling', baseW: 44, baseH: 30, hp: 4, visionRange: 350, isBoss: false },
  cult_ritualist: { name: 'Wyrm-Cult Bell-Chanter', baseW: 30, baseH: 54, hp: 4, visionRange: 380, isBoss: false },
  bone_drake_brute: { name: 'Ossuary Bone-Hulk', baseW: 46, baseH: 64, hp: 7, visionRange: 290, isBoss: false },
  boss_cult_warden: {
    name: 'Cult Warden Zhen · Cove Gatekeeper',
    baseW: 46,
    baseH: 74,
    hp: 20,
    visionRange: 520,
    isBoss: true,
  },
  boss_ash_chanter: {
    name: 'Cantor Mulan · Ash-Chanter',
    baseW: 52,
    baseH: 80,
    hp: 24,
    visionRange: 560,
    isBoss: true,
  },
  boss_ossuary_drake: {
    name: 'Ossuary Colossus · Bone-Winged Drake',
    baseW: 84,
    baseH: 94,
    hp: 28,
    visionRange: 620,
    isBoss: true,
  },
  boss_wyrm_prophet: {
    name: 'High Hierophant Shen · Wyrm-Prophet',
    baseW: 58,
    baseH: 92,
    hp: 34,
    visionRange: 620,
    isBoss: true,
  },

  // Khaz-Vaelor (Corrupted Dwarven Mines) — Bespoke Subterranean Roster
  dwarf_miner: { name: 'Khaz-Vaelor Pick-Miner', baseW: 32, baseH: 44, hp: 4, visionRange: 255, isBoss: false },
  dwarf_sapper: { name: 'Khaz-Vaelor Keg-Sapper', baseW: 30, baseH: 42, hp: 3, visionRange: 295, isBoss: false },
  dwarf_shieldbearer: { name: 'Khaz-Vaelor Iron-Shield', baseW: 36, baseH: 48, hp: 5, visionRange: 265, isBoss: false },
  dwarf_crossbowman: { name: 'Khaz-Vaelor Arbalest', baseW: 30, baseH: 44, hp: 3, visionRange: 345, isBoss: false },
  dwarf_steam_drone: { name: 'Clockwork Gyro-Drone', baseW: 34, baseH: 30, hp: 3, visionRange: 315, isBoss: false },
  runed_golem: { name: 'Runed Vault-Golem', baseW: 44, baseH: 60, hp: 6, visionRange: 270, isBoss: false },
  boss_dwarf_king: {
    name: 'Thane Borin · Heartstone Vessel',
    baseW: 84,
    baseH: 118,
    hp: 76,
    visionRange: 660,
    isBoss: true,
    isBigBoss: true,
  },

  // Neo-Tokyo 2099 (Cyberpunk) — Bespoke Corporate & Robotic Roster
  cyber_ronin: { name: 'Syndicate Street-Ronin', baseW: 30, baseH: 52, hp: 4, visionRange: 345, isBoss: false },
  holo_sniper: { name: 'Kuro-Tech Holo-Sniper', baseW: 36, baseH: 28, hp: 3, visionRange: 420, isBoss: false },
  riot_mech: { name: 'CorpSec Exo-Riot Mech', baseW: 46, baseH: 62, hp: 6, visionRange: 310, isBoss: false },
  corp_enforcer: { name: 'CorpSec Cyber-Agent', baseW: 30, baseH: 52, hp: 4, visionRange: 380, isBoss: false },
  spider_bot: { name: 'Kuro-Tech Stalker-Bot', baseW: 38, baseH: 30, hp: 4, visionRange: 350, isBoss: false },
  cyber_turret: { name: 'Kuro-Tech Auto-Turret', baseW: 34, baseH: 38, hp: 4, visionRange: 440, isBoss: false },
  drone_swarm: { name: 'CorpSec Hunter-Drone', baseW: 32, baseH: 28, hp: 3, visionRange: 400, isBoss: false },
  plasma_heavy: { name: 'Kuro-Corp Incinerator Mech', baseW: 46, baseH: 64, hp: 7, visionRange: 360, isBoss: false },
  net_runner: { name: 'Syndicate Phantom Hacker', baseW: 28, baseH: 50, hp: 4, visionRange: 390, isBoss: false },
  boss_cyber_enforcer: {
    name: 'Chief Enforcer Kuroda · CorpSec Captain',
    baseW: 54,
    baseH: 82,
    hp: 24,
    visionRange: 580,
    isBoss: true,
  },
  boss_cyber_mech: {
    name: 'Aegis-X9 · Rooftop Siege-Mech',
    baseW: 76,
    baseH: 108,
    hp: 30,
    visionRange: 620,
    isBoss: true,
  },
  boss_cyber_hacker: {
    name: 'Viper-09 · Syndicate Net-Assassin',
    baseW: 48,
    baseH: 78,
    hp: 32,
    visionRange: 640,
    isBoss: true,
  },
  boss_cyber_warden: {
    name: 'Director Vex · Foundry Overseer',
    baseW: 60,
    baseH: 92,
    hp: 36,
    visionRange: 650,
    isBoss: true,
  },
  boss_cyber_shogun: {
    name: 'Chairman Zero · Synth-Shogun CEO',
    baseW: 78,
    baseH: 120,
    hp: 82,
    visionRange: 680,
    isBoss: true,
    isBigBoss: true,
  },

  // Skulltide Cove & Armada (Pirate) — Bespoke Roster
  corsair_duelist: { name: 'Corsair Cutlass-Raider', baseW: 30, baseH: 48, hp: 3, visionRange: 280, isBoss: false },
  cannon_buccaneer: { name: 'Broadside Cannoneer', baseW: 40, baseH: 54, hp: 5, visionRange: 310, isBoss: false },
  reef_parrot: { name: 'Cursed Storm-Albatross', baseW: 36, baseH: 26, hp: 2, visionRange: 320, isBoss: false },

  // The Ghost Paradox — Bespoke Roster
  rift_flicker: { name: 'Chrono-Flicker Shade', baseW: 30, baseH: 48, hp: 3, visionRange: 310, isBoss: false },
  clockwork_wisp: { name: 'Paradox Pendulum-Wisp', baseW: 32, baseH: 36, hp: 3, visionRange: 330, isBoss: false },
  mirror_knight: { name: 'Shattered Glass-Husk', baseW: 36, baseH: 56, hp: 4, visionRange: 280, isBoss: false },

  // Velvet Blood Chateau (Noble Mansion) — Bespoke Roster
  masquerade_fencer: { name: 'Masquerade Rapier-Lord', baseW: 28, baseH: 50, hp: 3, visionRange: 285, isBoss: false },
  chandelier_imp: { name: 'Gilded Candelabra-Fiend', baseW: 34, baseH: 32, hp: 3, visionRange: 320, isBoss: false },
  velvet_butler: { name: 'Crimson Butler-Golem', baseW: 38, baseH: 56, hp: 5, visionRange: 290, isBoss: false },

  // Sunken Pelagia (Underwater) — Bespoke Roster
  coral_lancer: { name: 'Pelagian Reef-Lancer', baseW: 34, baseH: 46, hp: 4, visionRange: 315, isBoss: false },
  abyssal_jelly: { name: 'Biolume Trench-Jelly', baseW: 36, baseH: 42, hp: 3, visionRange: 295, isBoss: false },
  nautilus_crusher: { name: 'Deep-Shell Crusher', baseW: 44, baseH: 40, hp: 5, visionRange: 265, isBoss: false },

  // Frostwarden Citadel — Bespoke Roster
  glacier_valkyrie: { name: 'Aurora Frost-Valkyrie', baseW: 34, baseH: 52, hp: 4, visionRange: 330, isBoss: false },
  rime_caster: { name: 'Permafrost Cryomancer', baseW: 30, baseH: 48, hp: 3, visionRange: 340, isBoss: false },
  ice_juggernaut: { name: 'Glacier Shield-Warden', baseW: 44, baseH: 60, hp: 5, visionRange: 265, isBoss: false },

  // Ironhorn Bloodlands (Barbaric Nation) — Bespoke Roster
  blood_berserker: { name: 'Ironhorn Berserker', baseW: 36, baseH: 52, hp: 4, visionRange: 285, isBoss: false },
  tusk_javelin: { name: 'Mammoth-Tusk Hunter', baseW: 30, baseH: 48, hp: 3, visionRange: 335, isBoss: false },
  war_drummer: { name: 'Pyre War-Drummer', baseW: 42, baseH: 56, hp: 5, visionRange: 295, isBoss: false },

  // Nocturne Castle — Round 1 Bespoke Gothic Roster
  blood_acolyte: { name: 'Crimson Canticle-Priest', baseW: 30, baseH: 50, hp: 4, visionRange: 345, isBoss: false },
  bell_automaton: { name: 'Clockwork Pendulum-Knight', baseW: 40, baseH: 58, hp: 6, visionRange: 290, isBoss: false },
  crimson_bride: { name: 'Nocturne Blood-Maiden', baseW: 30, baseH: 52, hp: 4, visionRange: 325, isBoss: false },
  stone_sentinel: { name: 'Weeping Belfry Gargoyle', baseW: 38, baseH: 48, hp: 5, visionRange: 350, isBoss: false },

  // Weeping Necropolis — Round 1 Bespoke Undead Roster
  plague_censer: { name: 'Plague Censer-Monk', baseW: 32, baseH: 52, hp: 4, visionRange: 355, isBoss: false },
  bone_colossus: { name: 'Ossuary Tomb-Juggernaut', baseW: 46, baseH: 64, hp: 7, visionRange: 290, isBoss: false },
  lantern_reaper: { name: 'Lantern Psychopomp', baseW: 36, baseH: 54, hp: 5, visionRange: 380, isBoss: false },
  tomb_crawler: { name: 'Shroud Tomb-Crawler', baseW: 34, baseH: 36, hp: 3, visionRange: 335, isBoss: false },

  // Brimstone Sanctum — Round 1 Bespoke Volcanic Foundry Roster
  magma_hound: { name: 'Magma Hellhound', baseW: 40, baseH: 34, hp: 4, visionRange: 350, isBoss: false },
  forge_smith: { name: 'Infernal Forge-Smith', baseW: 42, baseH: 58, hp: 6, visionRange: 315, isBoss: false },
  cinder_seraph: { name: 'Cinder Seraph', baseW: 36, baseH: 52, hp: 4, visionRange: 385, isBoss: false },
  slag_golem: { name: 'Crucible Slag-Golem', baseW: 48, baseH: 64, hp: 7, visionRange: 310, isBoss: false },

  // Frostwarden Citadel — Round 1 Bespoke Gothic-Ice Roster
  frost_reaper: { name: 'Rime Scythe-Wraith', baseW: 36, baseH: 54, hp: 5, visionRange: 380, isBoss: false },
  ice_lancer: { name: 'Citadel Frost-Lancer', baseW: 38, baseH: 56, hp: 6, visionRange: 330, isBoss: false },
  crystal_gargoyle: { name: 'Glacial Spire-Gargoyle', baseW: 40, baseH: 50, hp: 5, visionRange: 375, isBoss: false },
  snow_warg: { name: 'Tundra Frost-Warg', baseW: 44, baseH: 36, hp: 4, visionRange: 355, isBoss: false },

  // Velvet Blood Chateau — Bespoke Aristocratic Gothic Roster & Final Sovereign Boss
  blood_sommelier: { name: 'Crimson Wine-Sommelier', baseW: 32, baseH: 54, hp: 4, visionRange: 345, isBoss: false },
  porcelain_dancer: { name: 'Masquerade Waltz-Dancer', baseW: 30, baseH: 52, hp: 4, visionRange: 335, isBoss: false },
  portrait_specter: { name: 'Haunted Portrait-Wraith', baseW: 36, baseH: 52, hp: 5, visionRange: 380, isBoss: false },
  crimson_knight: { name: 'Gilded Sanguine Halberdier', baseW: 40, baseH: 60, hp: 6, visionRange: 315, isBoss: false },
  boss_duke_vane: { name: 'Duke Aurelius Vane · Velvet Blood Sovereign', baseW: 54, baseH: 96, hp: 30, visionRange: 680, isBoss: true },

  // Sunken Pelagia — Sea Beasts, Mutated Humanoid Pelagians & Mythical Poseidon Archmage Boss
  abyssal_angler: { name: 'Abyssal Lure-Beast', baseW: 42, baseH: 36, hp: 4, visionRange: 345, isBoss: false },
  pelagian_trident_guard: { name: 'Pelagian Trident-Guard', baseW: 36, baseH: 58, hp: 6, visionRange: 330, isBoss: false },
  pelagian_crystal_mage: { name: 'Pelagian Greed-Arcanist', baseW: 34, baseH: 54, hp: 5, visionRange: 390, isBoss: false },
  pelagian_abyss_reaver: { name: 'Abyssal Fin-Reaver', baseW: 32, baseH: 52, hp: 4, visionRange: 350, isBoss: false },
  boss_king_nereus: { name: 'King Nereus · Drowned Archmage of Pelagia', baseW: 58, baseH: 100, hp: 32, visionRange: 720, isBoss: true },

  // Ironhorn Bloodlands — Expanded Bespoke Roster, 4 Room Bosses & Final Blood-Titan Boss
  ironhorn_bone_shaman: { name: 'Ironhorn Bone-Shaman', baseW: 34, baseH: 54, hp: 5, visionRange: 400, isBoss: false },
  ironhorn_war_hulk: { name: 'Ironhorn War-Hulk', baseW: 48, baseH: 64, hp: 7, visionRange: 330, isBoss: false },
  ironhorn_blood_hound: { name: 'Ironhorn Dire-Warg', baseW: 46, baseH: 36, hp: 4, visionRange: 380, isBoss: false },
  ironhorn_chain_reaver: { name: 'Bloodclan Chain-Reaver', baseW: 40, baseH: 58, hp: 6, visionRange: 355, isBoss: false },
  ironhorn_pyre_bomber: { name: 'Crucible Slag-Sapper', baseW: 36, baseH: 50, hp: 4, visionRange: 390, isBoss: false },
  ironhorn_sky_roc: { name: 'Steppe War-Roc', baseW: 48, baseH: 42, hp: 5, visionRange: 430, isBoss: false },
  boss_ironhorn_champion: { name: 'Skarr Blood-Axe · Steppe Champion', baseW: 54, baseH: 88, hp: 18, visionRange: 640, isBoss: true },
  boss_ironhorn_archshaman: { name: "Vex'kal Bone-Caller · Arch-Shaman", baseW: 48, baseH: 84, hp: 21, visionRange: 680, isBoss: true },
  boss_ironhorn_behemoth: { name: 'Grim-Tusk · Crucible War-Behemoth', baseW: 66, baseH: 94, hp: 25, visionRange: 680, isBoss: true },
  boss_ironhorn_executioner: { name: 'Gorrath Iron-Cleaver · High Executioner', baseW: 56, baseH: 96, hp: 28, visionRange: 700, isBoss: true },
  boss_warchief_kragg: { name: 'Warchief Kragg Ironhorn · Blood-Titan', baseW: 66, baseH: 106, hp: 36, visionRange: 760, isBoss: true },

  // Eclipse Citadel — Bespoke Astral/Eclipse Guardians & 8 Unique Sovereign Duo-Bosses
  eclipse_prism_knight: { name: 'Solar Prism-Templar', baseW: 40, baseH: 60, hp: 6, visionRange: 370, isBoss: false },
  eclipse_chrono_weaver: { name: 'Astrolabe Chrono-Weaver', baseW: 38, baseH: 52, hp: 4, visionRange: 440, isBoss: false },
  eclipse_rift_stalker: { name: 'Void-Rift Assassin', baseW: 34, baseH: 54, hp: 4, visionRange: 390, isBoss: false },
  eclipse_sun_sentinel: { name: 'Black-Sun Relic-Construct', baseW: 44, baseH: 56, hp: 7, visionRange: 450, isBoss: false },
  boss_eclipse_blade: { name: 'Seraphine · The Gilded Dawn-Reaper', baseW: 52, baseH: 92, hp: 26, visionRange: 720, isBoss: true },
  boss_eclipse_warden: { name: 'Valkor · Keeper of Shattered Crowns', baseW: 58, baseH: 98, hp: 28, visionRange: 720, isBoss: true },
  boss_eclipse_bellkeeper: { name: 'Chronos-Bell · The Toll-Archon', baseW: 56, baseH: 94, hp: 27, visionRange: 740, isBoss: true },
  boss_eclipse_seraph: { name: 'Aurelia · Six-Winged Rift-Seraph', baseW: 56, baseH: 92, hp: 26, visionRange: 740, isBoss: true },
  boss_eclipse_titan: { name: 'Helios-Krag · The Solar-Anvil Titan', baseW: 66, baseH: 102, hp: 31, visionRange: 740, isBoss: true },
  boss_eclipse_alchemist: { name: 'Ignis-Vael · The Star-Smelter', baseW: 52, baseH: 90, hp: 27, visionRange: 740, isBoss: true },
  boss_eclipse_crimson_moon: { name: 'Selene-Vex · Empress of the Blood Moon', baseW: 54, baseH: 96, hp: 29, visionRange: 760, isBoss: true },
  boss_eclipse_silver_moon: { name: 'Lyra-Nox · Oracle of the Silver Moon', baseW: 54, baseH: 94, hp: 29, visionRange: 760, isBoss: true },

  // The Mushroom Kingdom — Expanded Bespoke Fungal Ecosystem & 4 Unique Fungal Bosses
  mushroom_lantern_moth: { name: 'Biolume Canopy-Moth', baseW: 40, baseH: 42, hp: 4, visionRange: 440, isBoss: false },
  mushroom_puff_bomber: { name: 'Puffball Chain-Sapper', baseW: 42, baseH: 50, hp: 5, visionRange: 420, isBoss: false },
  mushroom_root_stalker: { name: 'Hyphae Burrow-Lurker', baseW: 38, baseH: 56, hp: 5, visionRange: 400, isBoss: false },
  mushroom_jelly_drifter: { name: 'Medusa Bell-Drifter', baseW: 42, baseH: 48, hp: 5, visionRange: 450, isBoss: false },
  mushroom_amber_beetle: { name: 'Amber-Sap Nectar-Beetle', baseW: 46, baseH: 38, hp: 6, visionRange: 380, isBoss: false },
  boss_mushroom_myceloid: { name: 'Bramblecap · Ancient Mycelial Hulk', baseW: 66, baseH: 98, hp: 24, visionRange: 680, isBoss: true },
  boss_mushroom_matriarch: { name: 'Lumira · Biolume Spore-Matriarch', baseW: 58, baseH: 92, hp: 26, visionRange: 720, isBoss: true },
  boss_mushroom_cordyceps: { name: 'Vex-Spore · The Cordyceps Stalker', baseW: 54, baseH: 90, hp: 28, visionRange: 720, isBoss: true },
  boss_mushroom_paladin: { name: 'Sir Morel · Royal Amanita Knight', baseW: 60, baseH: 98, hp: 30, visionRange: 740, isBoss: true },

  // Alien Ship (Oblivion Ark) — Expanded Bespoke Xenotech Roster & 4 Unique Mid-Bosses
  alien_xeno_mantis: { name: 'Phase-Scythe Mantis', baseW: 38, baseH: 58, hp: 5, visionRange: 430, isBoss: false },
  alien_grav_weaver: { name: 'Grav-Well Psion', baseW: 40, baseH: 54, hp: 5, visionRange: 470, isBoss: false },
  alien_cryo_trooper: { name: 'Cryo-Thruster Marine', baseW: 42, baseH: 58, hp: 6, visionRange: 440, isBoss: false },
  alien_shield_sentinel: { name: 'Aegis Prism-Sentinel', baseW: 46, baseH: 58, hp: 7, visionRange: 420, isBoss: false },
  alien_bio_swarm_pod: { name: 'Xeno-Hatch Carrier', baseW: 44, baseH: 48, hp: 5, visionRange: 460, isBoss: false },
  boss_alien_enforcer: { name: 'VEX-7 · Dropship Enforcer-Mech', baseW: 66, baseH: 102, hp: 25, visionRange: 720, isBoss: true },
  boss_alien_probe_alpha: { name: 'PROBE-ALPHA · Orbital Annihilator Core', baseW: 68, baseH: 74, hp: 27, visionRange: 740, isBoss: true },
  boss_alien_star_golem: { name: 'KRYON-IX · Zero-G Star-Golem', baseW: 72, baseH: 108, hp: 30, visionRange: 740, isBoss: true },
  boss_alien_praetorian: { name: 'ZAL\'KETH · Archon High-Praetorian', baseW: 56, baseH: 98, hp: 32, visionRange: 760, isBoss: true },

  // Skulltide Cove & Pirate Armada — Expanded Bespoke Nautical Roster & 5 Unique Pirate Bosses
  pirate_harpooner: { name: 'Kraken Harpoon-Diver', baseW: 36, baseH: 54, hp: 5, visionRange: 440, isBoss: false },
  pirate_powder_monkey: { name: 'Blackpowder Keg-Sapper', baseW: 32, baseH: 46, hp: 4, visionRange: 420, isBoss: false },
  pirate_bilge_crab: { name: 'Treasure-Chest Hermit-Behemoth', baseW: 50, baseH: 44, hp: 7, visionRange: 380, isBoss: false },
  pirate_siren_lantern: { name: 'Bilge-Mist Siren-Lure', baseW: 38, baseH: 52, hp: 4, visionRange: 460, isBoss: false },
  pirate_deck_brute: { name: 'Iron-Anchor Quarter-Brute', baseW: 48, baseH: 64, hp: 7, visionRange: 370, isBoss: false },
  boss_pirate_redbeard: { name: 'Quartermaster Redbeard · Rum-Fire Reaver', baseW: 56, baseH: 94, hp: 22, visionRange: 720, isBoss: true },
  boss_pirate_bosun: { name: 'Powder-Keg Bosun · Siege Gun-Master', baseW: 64, baseH: 98, hp: 25, visionRange: 720, isBoss: true },
  boss_pirate_ironhook: { name: 'First Mate Ironhook · Gilded Anchor-Titan', baseW: 66, baseH: 104, hp: 28, visionRange: 740, isBoss: true },
  boss_pirate_deckmaster: { name: 'Cursed Deck-Master · Spectral Helmsman', baseW: 58, baseH: 96, hp: 30, visionRange: 760, isBoss: true },
  boss_pirate_dreadtide: { name: 'Captain Dreadtide · Corsair Admiral', baseW: 64, baseH: 106, hp: 42, visionRange: 780, isBoss: true, isBigBoss: true },

  // The Ghost Paradox — Bespoke Temporal-Rift Roster & 5 Unique Bosses
  paradox_hourglass_wraith: { name: 'Chronos Hourglass-Wraith', baseW: 38, baseH: 54, hp: 5, visionRange: 470, isBoss: false },
  paradox_pendulum_reaper: { name: 'Escher Pendulum-Reaper', baseW: 44, baseH: 62, hp: 7, visionRange: 410, isBoss: false },
  paradox_glitch_phantom: { name: 'Null-Frame Glitch-Phantom', baseW: 36, baseH: 54, hp: 5, visionRange: 440, isBoss: false },
  paradox_astrolabe_sentinel: { name: 'Stasis Astrolabe-Sentinel', baseW: 44, baseH: 52, hp: 6, visionRange: 470, isBoss: false },
  boss_paradox_quartermaster: { name: 'Phantom Quartermaster · Rift Admiral', baseW: 58, baseH: 94, hp: 22, visionRange: 740, isBoss: true },
  boss_paradox_butler: { name: 'Spectral Butler Vex · Escher Majordomo', baseW: 52, baseH: 96, hp: 25, visionRange: 740, isBoss: true },
  boss_paradox_holo: { name: 'Corrupted Holo-Specter · Glitch Entity', baseW: 60, baseH: 98, hp: 28, visionRange: 760, isBoss: true },
  boss_paradox_warden: { name: 'Sunken Rift-Warden · Stasis Titan', baseW: 66, baseH: 104, hp: 31, visionRange: 760, isBoss: true },
  boss_paradox_phantom: { name: 'The Paradox Phantom · Fractured Echo', baseW: 70, baseH: 112, hp: 44, visionRange: 800, isBoss: true, isBigBoss: true },

  // Frostwarden Spire · Glacial Abyss — Bespoke Permafrost Roster & 5 Unique Bosses
  abyss_belfry_wraith: { name: 'Permafrost Bell-Wraith', baseW: 40, baseH: 54, hp: 5, visionRange: 460, isBoss: false },
  abyss_glacier_halberdier: { name: 'Spire Glacier-Halberdier', baseW: 44, baseH: 62, hp: 7, visionRange: 400, isBoss: false },
  abyss_icicle_stalker: { name: 'Fissure Icicle-Stalker', baseW: 46, baseH: 42, hp: 5, visionRange: 440, isBoss: false },
  abyss_aurora_acolyte: { name: 'Aurora Conduit-Acolyte', baseW: 38, baseH: 54, hp: 5, visionRange: 480, isBoss: false },
  boss_abyss_warden_captain: { name: 'Warden-Captain Haldor · Belfry Halberdier', baseW: 60, baseH: 98, hp: 22, visionRange: 740, isBoss: true },
  boss_abyss_bell_matron: { name: 'Cryo-Seer Isolde · Permafrost Matron', baseW: 58, baseH: 96, hp: 25, visionRange: 750, isBoss: true },
  boss_abyss_rime_colossus: { name: 'Rime-Forged Behemoth · Bridge-Titan', baseW: 72, baseH: 108, hp: 29, visionRange: 740, isBoss: true },
  boss_abyss_frostblade: { name: 'Seraphine Frost-Blade · Sovereign Duelist', baseW: 54, baseH: 96, hp: 31, visionRange: 760, isBoss: true },
  boss_abyss_borealis: { name: 'High Warden Borealis · Sovereign of the Abyss', baseW: 72, baseH: 114, hp: 46, visionRange: 800, isBoss: true, isBigBoss: true },

  // Velvet Blood Chateau — 4 Unique Bespoke Mid-Bosses
  boss_velvet_captain: { name: 'Captain of the House Guard', baseW: 58, baseH: 96, hp: 18, visionRange: 740, isBoss: true },
  boss_velvet_carmilla: { name: 'Lady Carmilla the Maître', baseW: 54, baseH: 96, hp: 20, visionRange: 750, isBoss: true },
  boss_velvet_majordomo: { name: 'Clockwork Majordomo', baseW: 68, baseH: 106, hp: 23, visionRange: 740, isBoss: true },
  boss_velvet_inquisitor: { name: 'Inquisitor of House Vane', baseW: 58, baseH: 100, hp: 26, visionRange: 760, isBoss: true },

  // Sunken Pelagia — 4 Unique Bespoke Mid-Bosses
  boss_pelagia_behemoth: { name: 'Reef-Shell Behemoth', baseW: 76, baseH: 94, hp: 18, visionRange: 740, isBoss: true },
  boss_pelagia_siren: { name: 'Siren of the Crystal Choir', baseW: 56, baseH: 98, hp: 21, visionRange: 750, isBoss: true },
  boss_pelagia_trench_warden: { name: 'Gilded Trench-Warden', baseW: 70, baseH: 108, hp: 24, visionRange: 740, isBoss: true },
  boss_pelagia_thalassa: { name: 'High Arcanist Thalassa', baseW: 60, baseH: 102, hp: 27, visionRange: 760, isBoss: true },

  // Dwarven Mines & Weeping Necropolis — Unique Mid-Bosses
  boss_dwarf_foreman: { name: 'Foreman Grudak · Ore-Fevered', baseW: 64, baseH: 98, hp: 18, visionRange: 740, isBoss: true },
  boss_dwarf_demolisher: { name: 'Blaster Captain Durn · Blight-Stained', baseW: 64, baseH: 96, hp: 20, visionRange: 740, isBoss: true },
  boss_dwarf_quarry_warden: { name: 'Quarry Warden Halgor · Crystal-Fused', baseW: 72, baseH: 106, hp: 24, visionRange: 740, isBoss: true },
  boss_dwarf_runesmith: { name: 'Arch-Runesmith Korin · Blight-Sworn', baseW: 66, baseH: 104, hp: 27, visionRange: 760, isBoss: true },
  boss_necro_headsman: { name: 'Crypt Executioner · Lich Headsman', baseW: 64, baseH: 104, hp: 26, visionRange: 750, isBoss: true },

  // Frostwarden Citadel — 4 Unique Bespoke Glacial Mid-Bosses (Floors 1-4)
  boss_frost_gatekeeper: { name: 'Glacier Halberdier Captain', baseW: 64, baseH: 102, hp: 16, visionRange: 740, isBoss: true },
  boss_frost_valkyrie: { name: 'Cryo-Seer Isolde', baseW: 58, baseH: 96, hp: 19, visionRange: 760, isBoss: true },
  boss_frost_juggernaut: { name: 'Rime-Forged Golem', baseW: 76, baseH: 110, hp: 23, visionRange: 740, isBoss: true },
  boss_frost_inquisitor: { name: 'Frost-Blade Champion', baseW: 60, baseH: 102, hp: 26, visionRange: 760, isBoss: true },
};

export function isFlyingEnemyType(type: EnemyType): boolean {
  return (
    type === 'bat' ||
    type === 'goblin_shaman' ||
    type === 'wraith' ||
    type === 'gargoyle' ||
    type === 'ember_imp' ||
    type === 'sun_acolyte' ||
    type === 'plasma_drone' ||
    type === 'jade_sentinel' ||
    type === 'cloud_wyrmling' ||
    type === 'holo_sniper' ||
    type === 'reef_parrot' ||
    type === 'rift_flicker' ||
    type === 'clockwork_wisp' ||
    type === 'chandelier_imp' ||
    type === 'coral_lancer' ||
    type === 'abyssal_jelly' ||
    type === 'glacier_valkyrie' ||
    type === 'rime_caster' ||
    type === 'boss_malakor' ||
    type === 'boss_gargoyle_king' ||
    type === 'boss_goblin_shaman' ||
    type === 'boss_banshee' ||
    type === 'boss_necromancer' ||
    type === 'boss_pyre_matriarch' ||
    type === 'boss_alien_archon' ||
    type === 'boss_dragon_crane' ||
    type === 'boss_ash_chanter' ||
    type === 'boss_ossuary_drake' ||
    type === 'boss_wyrm_prophet' ||
    type === 'boss_solar_vizier' ||
    type === 'boss_cyber_hacker' ||
    type === 'boss_cyber_warden' ||
    type === 'drone_swarm' ||
    type === 'stone_sentinel' ||
    type === 'lantern_reaper' ||
    type === 'cinder_seraph' ||
    type === 'frost_reaper' ||
    type === 'crystal_gargoyle' ||
    type === 'portrait_specter' ||
    type === 'pelagian_crystal_mage' ||
    type === 'ironhorn_bone_shaman' ||
    type === 'ironhorn_sky_roc' ||
    type === 'boss_ironhorn_archshaman' ||
    type === 'eclipse_chrono_weaver' ||
    type === 'eclipse_sun_sentinel' ||
    type === 'boss_eclipse_bellkeeper' ||
    type === 'boss_eclipse_seraph' ||
    type === 'boss_eclipse_alchemist' ||
    type === 'boss_eclipse_silver_moon' ||
    type === 'mushroom_lantern_moth' ||
    type === 'mushroom_jelly_drifter' ||
    type === 'boss_mushroom_matriarch' ||
    type === 'alien_grav_weaver' ||
    type === 'alien_bio_swarm_pod' ||
    type === 'boss_alien_probe_alpha' ||
    type === 'boss_alien_praetorian' ||
    type === 'pirate_siren_lantern' ||
    type === 'boss_pirate_deckmaster' ||
    type === 'paradox_hourglass_wraith' ||
    type === 'paradox_astrolabe_sentinel' ||
    type === 'boss_paradox_quartermaster' ||
    type === 'boss_paradox_holo' ||
    type === 'boss_paradox_phantom' ||
    type === 'abyss_belfry_wraith' ||
    type === 'abyss_aurora_acolyte' ||
    type === 'boss_abyss_bell_matron' ||
    type === 'boss_velvet_carmilla' ||
    type === 'boss_velvet_inquisitor' ||
    type === 'boss_pelagia_siren' ||
    type === 'boss_pelagia_thalassa' ||
    type === 'dwarf_steam_drone' ||
    type === 'boss_frost_valkyrie'
  );
}

export function buildEnemies(
  spawns: EnemySpawn[],
  roomHpBonus = 0,
  raidHpMult = 1.0,
  _raidFlatBonus = 0
): Enemy[] {
  return spawns.map((spawn, idx) => {
    const spec = ENEMY_SPECS[spawn.type];
    // An explicit spawn flag wins, so a mid boss can reuse a final-boss type without the 1.75x.
    const isBig = spawn.isBigBoss !== undefined ? spawn.isBigBoss : Boolean(spec.isBigBoss);
    const rawBaseHp =
      spawn.customHp !== undefined
        ? spawn.customHp
        : spec.isBoss
          ? spec.hp
          : spec.hp + roomHpBonus;
    // Doubled base HP for all enemies, plus extra 1.75x durability for Stage Big Bosses!
    const baseHp = Math.round(rawBaseHp * 2 * (isBig ? 1.75 : 1));
    const scaledHp = Math.max(1, Math.round(baseHp * raidHpMult));

    return {
      id: idx + 1,
      type: spawn.type,
      name: spawn.customName ?? spec.name,
      x: spawn.x,
      y: spawn.y,
      vx: 0,
      vy: 0,
      baseW: spawn.customScaleW ?? spec.baseW,
      baseH: spawn.customScaleH ?? spec.baseH,
      facing: spawn.facing,
      hp: scaledHp,
      maxHp: scaledHp,
      isBoss: spec.isBoss,
      isBigBoss: isBig,
      enraged: false,
      summoned: false,
      homeX: spawn.x,
      homeY: spawn.y,
      patrolRadius: spawn.patrolRadius,
      visionRange: spec.visionRange,
      alerted: false,
      alertTimer: 0,
      onGround: !isFlyingEnemyType(spawn.type),
      attackCooldown: 1.0 + (idx % 3) * 0.3,
      attackChargeTimer: 0,
      chargeDuration: 0,
      pendingAttackKind: undefined,
      lungeTimer: 0,
      chargeVx: 0,
      chargeVy: 0,
      stateTimer: 0,
      flashTimer: 0,
      invulnTimer: 0,
      bossHitCounter: 0,
      hurtStunTimer: 0,
      burnTimer: 0,
      burnTickTimer: 0,
      animTime: idx * 0.7,
      dead: false,
      corruptionTier: spawn.corruptionTier,
      dwarfBossForm: spawn.dwarfBossForm,
    };
  });
}

// ============================================================================
// BASE CAMP — In front of Nocturne Castle with Campfire, 3 Heroes & Crafting Forge
// ============================================================================
export const CAMP_FIRE_X = 685;
const CAMP_FLOOR = 860;
const CAMP_WIDTH = 1840;
const CAMP_HEIGHT = 1080;

export const CAMP_HERO_SPOTS: Record<
  import('./types').CharacterId,
  { x: number; y: number; facing: 1 | -1 }
> = {
  monk: { x: 135, y: 615, facing: 1 },        // Top of the Small Mountain summit
  ranger: { x: 280, y: 705, facing: 1 },      // Mid Mountain rocky cliff shelf
  ronin: { x: 350, y: 555, facing: 1 },       // High Mountain lookout timber rafter
  hunter: { x: 590, y: CAMP_FLOOR, facing: 1 },   // Cozy left side of the Campfire
  brute: { x: 780, y: CAMP_FLOOR, facing: -1 },   // Cozy right side of the Campfire
  vanguard: { x: 865, y: CAMP_FLOOR, facing: -1 }, // Guarding just beside the Campfire hearth
  minstrel: { x: 685, y: 745, facing: 1 },    // Elevated Campfire stage balcony
  wizard: { x: 1035, y: 760, facing: -1 },    // Arcane Rune Terrace above the Armory
  bouncer: { x: 1175, y: 665, facing: -1 },   // Upper Crystal Spire ledge
  dancer: { x: 1385, y: 735, facing: -1 },    // Lantern Pavilion bridge above the Forge
  assassin: { x: 1745, y: 695, facing: -1 },  // Shadowed Castle Gate battlements
  thief: { x: 400, y: 785, facing: 1 },       // Scrapyard Foothill beside the Campfire
};

export const CAMP_STAGE: StageDef = {
  index: -1,
  roomNumber: 0,
  isCamp: true,
  environment: 'castle',
  name: 'Base Camp · Castle Gates',
  bossName: '',
  worldWidth: CAMP_WIDTH,
  worldHeight: CAMP_HEIGHT,
  floorY: CAMP_FLOOR,
  bossZoneStartX: 99999,
  theme: {
    skyTop: '#070910',
    skyBottom: '#181c2b',
    moonColor: '#e9dfc7',
    parallaxColor: '#0e121d',
    archColor: 'rgba(18, 22, 33, 0.5)',
    windowColor: 'rgba(200, 35, 51, 0.3)',
    stoneFill: '#1d1c22',
    stoneTop: '#3c3734',
    bossFloorTop: '#7a252e',
  },
  platforms: [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: CAMP_HEIGHT, style: 'pillar' },
    { id: 'wall-right', x: CAMP_WIDTH, y: 0, w: 40, h: CAMP_HEIGHT, style: 'pillar' },
    { id: 'camp-ground', x: 0, y: CAMP_FLOOR, w: CAMP_WIDTH, h: 220, style: 'camp_ground' },

    // Zone A: Stepped Small Mountain (solid climbable rock tiers + summit + lookout rafter)
    { id: 'camp-mtn-summit', x: 45, y: 615, w: 185, h: 245, style: 'stone' },
    { id: 'camp-mtn-mid', x: 205, y: 705, w: 155, h: 155, style: 'stone' },
    { id: 'camp-mtn-foothill', x: 340, y: 785, w: 120, h: 75, style: 'stone' },
    { id: 'camp-mtn-lookout', x: 265, y: 555, w: 170, h: 18, oneWay: true, style: 'rafter' },

    // Zone B: Campfire Hearth Stage & Stepping Ledge
    { id: 'camp-fire-step', x: 495, y: 795, w: 72, h: 16, oneWay: true, style: 'bridge' },
    { id: 'camp-minstrel-stage', x: 580, y: 745, w: 210, h: 18, oneWay: true, style: 'rafter' },

    // Zone C: Crumbling Practice Bridge, Arcane Rune Terrace & Upper Crystal Spire
    { id: 'camp-practice-crumble', x: 808, y: 748, w: 128, h: 16, oneWay: true, style: 'bridge', crumbling: true },
    { id: 'camp-arcane-terrace', x: 952, y: 760, w: 175, h: 18, oneWay: true, style: 'bridge' },
    { id: 'camp-crystal-spire', x: 1090, y: 665, w: 165, h: 18, oneWay: true, style: 'rafter' },

    // Zone D: Lantern Pavilion Bridge above the Crafting Forge
    { id: 'camp-lantern-bridge', x: 1295, y: 735, w: 180, h: 18, oneWay: true, style: 'bridge' },

    // Zone E: Castle Gate Parapet Step & Shadowed Battlements
    { id: 'camp-gate-step', x: 1545, y: 775, w: 96, h: 18, oneWay: true, style: 'bridge' },
    { id: 'camp-gate-battlement', x: 1668, y: 695, w: 152, h: 18, oneWay: true, style: 'stone' },
  ],
  torches: [
    { x: 95, y: 540, phase: 0.3 },
    { x: 420, y: 715, phase: 1.1 },
    { x: 965, y: 755, phase: 1.9 },
    { x: 1255, y: 755, phase: 2.6 },
    { x: 1560, y: 740, phase: 3.2 },
    { x: 1720, y: 740, phase: 3.9 },
  ],
  interactables: [
    {
      id: 'camp-hero-monk',
      kind: 'camp_hero_monk',
      x: CAMP_HERO_SPOTS.monk.x,
      y: CAMP_HERO_SPOTS.monk.y,
      label: 'Play The Ash Monk (Fists & Kusarigama · Mountain Summit)',
      used: false,
    },
    {
      id: 'camp-hero-ranger',
      kind: 'camp_hero_ranger',
      x: CAMP_HERO_SPOTS.ranger.x,
      y: CAMP_HERO_SPOTS.ranger.y,
      label: 'Play Dusk Ranger (Burst Crossbow · Cliff Lookout)',
      used: false,
    },
    {
      id: 'camp-hero-ronin',
      kind: 'camp_hero_ronin',
      x: CAMP_HERO_SPOTS.ronin.x,
      y: CAMP_HERO_SPOTS.ronin.y,
      label: 'Play Ronin Swordsman (Katana · Wall Cling · High Rafter)',
      used: false,
    },
    {
      id: 'camp-hero-hunter',
      kind: 'camp_hero_hunter',
      x: CAMP_HERO_SPOTS.hunter.x,
      y: CAMP_HERO_SPOTS.hunter.y,
      label: 'Play Vampire Hunter (Fast · Double Jump · Campfire)',
      used: false,
    },
    {
      id: 'camp-hero-brute',
      kind: 'camp_hero_brute',
      x: CAMP_HERO_SPOTS.brute.x,
      y: CAMP_HERO_SPOTS.brute.y,
      label: 'Play Iron Brute (Heavy · High Jump · Campfire)',
      used: false,
    },
    {
      id: 'camp-hero-vanguard',
      kind: 'camp_hero_vanguard',
      x: CAMP_HERO_SPOTS.vanguard.x,
      y: CAMP_HERO_SPOTS.vanguard.y,
      label: 'Play Iron Vanguard (Tower Shield & Mace · Tank)',
      used: false,
    },
    {
      id: 'camp-hero-minstrel',
      kind: 'camp_hero_minstrel',
      x: CAMP_HERO_SPOTS.minstrel.x,
      y: CAMP_HERO_SPOTS.minstrel.y,
      label: 'Play The Minstrel (Whip-Zip · Encore Waltz · Stage Balcony)',
      used: false,
    },
    {
      id: 'camp-hero-wizard',
      kind: 'camp_hero_wizard',
      x: CAMP_HERO_SPOTS.wizard.x,
      y: CAMP_HERO_SPOTS.wizard.y,
      label: 'Play The Sable Wizard (Spire Staff · Orbiting Grimoire in [I])',
      used: false,
    },
    {
      id: 'camp-hero-bouncer',
      kind: 'camp_hero_bouncer',
      x: CAMP_HERO_SPOTS.bouncer.x,
      y: CAMP_HERO_SPOTS.bouncer.y,
      label: 'Play Prism Striker (Ricochet Bounce · Glass Box · Crystal Spire)',
      used: false,
    },
    {
      id: 'camp-hero-dancer',
      kind: 'camp_hero_dancer',
      x: CAMP_HERO_SPOTS.dancer.x,
      y: CAMP_HERO_SPOTS.dancer.y,
      label: 'Play Sun Blade-Dancer (Looping Chakrams · Lantern Bridge)',
      used: false,
    },
    {
      id: 'camp-hero-assassin',
      kind: 'camp_hero_assassin',
      x: CAMP_HERO_SPOTS.assassin.x,
      y: CAMP_HERO_SPOTS.assassin.y,
      label: 'Play The Hollow Assassin (Twin Daggers · Shadow Blink · Battlements)',
      used: false,
    },
    {
      id: 'camp-hero-thief',
      kind: 'camp_hero_thief',
      x: CAMP_HERO_SPOTS.thief.x,
      y: CAMP_HERO_SPOTS.thief.y,
      label: 'Play Junky Thief (Wall & Ceiling Walk · Item Master · Scrap Foothill)',
      used: false,
    },
    {
      id: 'camp-weapon-rack',
      kind: 'camp_weapon_rack',
      x: 1035,
      y: CAMP_FLOOR,
      label: 'Armory & Orbiting Grimoire Loadout (Inventory [I])',
      used: false,
    },
    {
      id: 'camp-craft-bench',
      kind: 'camp_craft_bench',
      x: 1325,
      y: CAMP_FLOOR,
      label: 'Crafting Forge & Blood Altar',
      used: false,
    },
    {
      id: 'camp-lore-altar',
      kind: 'camp_lore_altar',
      x: 1500,
      y: CAMP_FLOOR,
      label: 'Lore Altar · Realm Chronicles',
      used: false,
    },
    {
      id: 'camp-raid-gate',
      kind: 'camp_raid_gate',
      x: 1640,
      y: CAMP_FLOOR,
      label: 'Enter Raid Gate · Choose Raid & Co-Op',
      used: false,
    },
  ],
  hidingSpots: [],
  createEnemies: () => [],
};

// ============================================================================
// RAID 1: NOCTURNE CASTLE — THE BLOOD-ECLIPSE VIGIL (Round 2 Overhaul)
// 5 Distinct Multi-Layer Gothic Stages:
//   1. Moonlit Gatehouse & Rampart Ascent (Twin-Tower Approach + Sewer Crypt)
//   2. The Great Clockwork Belfry (700px Vertical Gear-Shaft Climb)
//   3. The Hanging Nave Abyss (Chasm-Spanning Chandelier Sky-Bridges)
//   4. Crimson Sanctum & Blood-Reliquary (3-Tier Vampire Abbey & Vault)
//   5. Throne of Nocturne (2480px 3-Tier Blood-Moon Pipe-Organ Cathedral)
// ============================================================================
const R1_FLOOR = 1140;
const R1_WIDTH = 5240;
const R1_HEIGHT = 1380;

const ROOM_1_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: R1_HEIGHT, style: 'pillar' },
  { id: 'wall-right', x: R1_WIDTH, y: 0, w: 40, h: R1_HEIGHT, style: 'pillar' },

  // Section 1: Moonlit Drawbridge & Outer Gatehouse Tower (solid crenellated barbican)
  { id: 'ground-1', x: 0, y: R1_FLOOR, w: 1080, h: 240, style: 'stone' },
  { id: 'r1-barbican', x: 740, y: R1_FLOOR - 210, w: 170, h: 210, style: 'pillar' },
  { id: 'plat-1a', x: 250, y: R1_FLOOR - 105, w: 165, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'plat-1b', x: 470, y: R1_FLOOR - 205, w: 190, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'r1-fount-1', x: 945, y: R1_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'rafter-1', x: 540, y: R1_FLOOR - 355, w: 230, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'rafter-1-hi', x: 850, y: R1_FLOOR - 495, w: 240, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // Section 2: Inner Moonlit Courtyard (Low Sewer Passage vs High Chandelier Rampart Road!)
  { id: 'ground-2', x: 1200, y: R1_FLOOR, w: 1060, h: 240, style: 'stone' },
  { id: 'plat-2a', x: 1240, y: R1_FLOOR - 115, w: 180, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'plat-2b', x: 1520, y: R1_FLOOR - 215, w: 200, h: 18, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 'plat-2c', x: 1860, y: R1_FLOOR - 135, w: 190, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'rafter-2-crumble', x: 1150, y: R1_FLOOR - 475, w: 185, h: 16, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 'rafter-2', x: 1410, y: R1_FLOOR - 390, w: 250, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'rafter-2-hi', x: 1750, y: R1_FLOOR - 525, w: 265, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'rafter-2-hi2', x: 2080, y: R1_FLOOR - 460, w: 210, h: 18, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 'r1-fount-2', x: 2125, y: R1_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },

  // Section 3: Twin-Tower Inner Bailey & Rampart Walkways
  { id: 'ground-3', x: 2440, y: R1_FLOOR, w: 940, h: 240, style: 'stone' },
  { id: 'r1-twr-a', x: 2540, y: R1_FLOOR - 260, w: 135, h: 260, style: 'pillar' },
  { id: 'r1-twr-b', x: 3060, y: R1_FLOOR - 300, w: 140, h: 300, style: 'pillar' },
  { id: 'plat-3a', x: 2710, y: R1_FLOOR - 145, w: 295, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'rafter-3', x: 2685, y: R1_FLOOR - 355, w: 320, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'rafter-3-hi', x: 2450, y: R1_FLOOR - 520, w: 240, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'rafter-3-hi2', x: 2990, y: R1_FLOOR - 510, w: 250, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // Section 4: Pre-Boss Causeway & Chasm Leap
  { id: 'ground-4', x: 3560, y: R1_FLOOR, w: 480, h: 240, style: 'stone' },
  { id: 'r1-bridge-4', x: 3360, y: R1_FLOOR - 140, w: 195, h: 18, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 'plat-4a', x: 3650, y: R1_FLOOR - 150, w: 210, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'rafter-4', x: 3620, y: R1_FLOOR - 345, w: 250, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r1-fount-3', x: 3915, y: R1_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },

  // Boss Arena: Baron Bloodfang's Moonlit Battlement
  { id: 'boss-floor', x: 4160, y: R1_FLOOR, w: 1080, h: 240, style: 'boss_floor' },
  { id: 'r1-boss-fount-l', x: 4205, y: R1_FLOOR - 22, w: 92, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'r1-boss-fount-r', x: 5035, y: R1_FLOOR - 22, w: 92, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'boss-plat-l', x: 4330, y: R1_FLOOR - 120, w: 185, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'boss-plat-r', x: 4780, y: R1_FLOOR - 120, w: 185, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'boss-rafter', x: 4545, y: R1_FLOOR - 275, w: 230, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'boss-rafter-hi-l', x: 4270, y: R1_FLOOR - 405, w: 180, h: 18, oneWay: true, style: 'gothic_chandelier' },
  { id: 'boss-rafter-hi-r', x: 4845, y: R1_FLOOR - 405, w: 180, h: 18, oneWay: true, style: 'gothic_chandelier' },
];

const ROOM_1_TORCHES: TorchProp[] = [
  { x: 160, y: R1_FLOOR - 110, phase: 0.2 },
  { x: 520, y: R1_FLOOR - 110, phase: 1.5 },
  { x: 1320, y: R1_FLOOR - 110, phase: 2.9 },
  { x: 1740, y: R1_FLOOR - 110, phase: 0.8 },
  { x: 2150, y: R1_FLOOR - 110, phase: 2.1 },
  { x: 2840, y: R1_FLOOR - 110, phase: 3.7 },
  { x: 3740, y: R1_FLOOR - 110, phase: 1.1 },
  { x: 4320, y: R1_FLOOR - 125, phase: 0.5 },
  { x: 4680, y: R1_FLOOR - 125, phase: 1.9 },
  { x: 5040, y: R1_FLOOR - 125, phase: 3.3 },
];

const ROOM_1_INTERACTABLES: Interactable[] = [
  { id: 'r1-brazier', kind: 'brazier', x: 210, y: R1_FLOOR, label: 'Gatehouse Brazier (+2 MP)', used: false },
  { id: 'r1-chest-1', kind: 'chest', x: 965, y: R1_FLOOR - 495, label: 'Barbican Watchtower Chest (+Potion & Shards)', used: false },
  { id: 'r1-chest-hi', kind: 'chest', x: 1880, y: R1_FLOOR - 525, label: 'High Rampart Relic Cache (+Shards & XP)', used: false },
  { id: 'r1-altar', kind: 'upgrade_altar', x: 1710, y: R1_FLOOR, label: 'Courtyard Relic Blessing (Choose 1 of 3)', used: false },
  { id: 'r1-shrine', kind: 'shrine', x: 2570, y: R1_FLOOR - 520, label: 'Moonlit Blood Shrine (Ignite Weapon)', used: false },
  { id: 'r1-chest-2', kind: 'chest', x: 3115, y: R1_FLOOR - 510, label: 'Bailey Belfry Chest (+Potion & Shards)', used: false },
  { id: 'r1-fountain', kind: 'fountain', x: 4235, y: R1_FLOOR, label: 'Battlement Font (+2 HP / +2 MP)', used: false },
  { id: 'r1-door', kind: 'exit_door', x: 5130, y: R1_FLOOR, label: 'Enter Stage 2 · Great Clockwork Belfry', used: false, locked: true },
];

const ROOM_1_HIDING: HidingSpot[] = [
  { id: 'r1-hide-1', x: 380, y: R1_FLOOR, w: 66, h: 96, kind: 'alcove' },
  { id: 'r1-hide-2', x: 1370, y: R1_FLOOR, w: 66, h: 96, kind: 'curtain' },
  { id: 'r1-hide-3', x: 2820, y: R1_FLOOR, w: 66, h: 96, kind: 'alcove' },
  { id: 'r1-hide-4', x: 3680, y: R1_FLOOR, w: 66, h: 96, kind: 'curtain' },
];

const ROOM_1_SPAWNS: EnemySpawn[] = [
  { type: 'ghoul', x: 540, y: R1_FLOOR, facing: -1, patrolRadius: 110, customHp: 2 },
  { type: 'skeleton', x: 820, y: R1_FLOOR - 210, facing: -1, patrolRadius: 55, customHp: 2 },
  { type: 'stone_sentinel', x: 1020, y: R1_FLOOR - 320, facing: -1, patrolRadius: 135, customHp: 3 },
  { type: 'blood_acolyte', x: 1460, y: R1_FLOOR, facing: -1, patrolRadius: 95, customHp: 3 },
  { type: 'crimson_bride', x: 1940, y: R1_FLOOR, facing: -1, patrolRadius: 120, customHp: 3 },
  { type: 'skeleton', x: 1860, y: R1_FLOOR - 525, facing: -1, patrolRadius: 70, customHp: 2 },
  { type: 'bat', x: 2350, y: R1_FLOOR - 290, facing: -1, patrolRadius: 145, customHp: 2 },
  { type: 'knight', x: 2840, y: R1_FLOOR, facing: -1, patrolRadius: 125, customHp: 3 },
  { type: 'blood_acolyte', x: 2840, y: R1_FLOOR - 355, facing: -1, patrolRadius: 75, customHp: 3 },
  { type: 'stone_sentinel', x: 3240, y: R1_FLOOR - 340, facing: -1, patrolRadius: 140, customHp: 3 },
  { type: 'crimson_bride', x: 3760, y: R1_FLOOR, facing: -1, patrolRadius: 110, customHp: 3 },
  { type: 'knight', x: 3820, y: R1_FLOOR - 345, facing: -1, patrolRadius: 70, customHp: 3 },
  {
    type: 'boss_vampire_duelist',
    x: 4860,
    y: R1_FLOOR,
    facing: -1,
    patrolRadius: 270,
    customName: 'Baron Bloodfang · Gatehouse Lord',
    customHp: 17,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 2 / 5: THE GREAT CLOCKWORK BELFRY (700px Vertical Gear-Shaft Ascent!)
// ============================================================================
const R2_FLOOR = 1240;
const R2_WIDTH = 5460;
const R2_HEIGHT = 1480;

const ROOM_2_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: R2_HEIGHT, style: 'pillar' },
  { id: 'wall-right', x: R2_WIDTH, y: 0, w: 40, h: R2_HEIGHT, style: 'pillar' },

  // Shaft 1: Lower Winding Room & Vertical Night-Lift Switchback
  { id: 's2-g1', x: 0, y: R2_FLOOR, w: 920, h: 240, style: 'stone' },
  { id: 's2-p1', x: 280, y: R2_FLOOR - 115, w: 220, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
  { id: 's2-p2', x: 570, y: R2_FLOOR - 225, w: 230, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
  { id: 's2-fount-1', x: 785, y: R2_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 's2-r1', x: 380, y: R2_FLOOR - 385, w: 260, h: 20, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's2-r1-hi', x: 690, y: R2_FLOOR - 545, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // Gear-Shaft Monolith Tower 1 (solid vertical shaft!)
  { id: 's2-twr1', x: 1050, y: R2_FLOOR - 360, w: 185, h: 600, style: 'pillar' },
  { id: 's2-twr1-fount', x: 1095, y: R2_FLOOR - 382, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 's2-r2-hi', x: 1020, y: R2_FLOOR - 680, w: 280, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },

  // Shaft 2: Main Escapement Hall (Opposing Belts + Under-Gear Secret Vault!)
  { id: 's2-g2', x: 1380, y: R2_FLOOR, w: 860, h: 240, style: 'stone' },
  { id: 's2-p3', x: 1450, y: R2_FLOOR - 125, w: 240, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
  { id: 's2-p4', x: 1790, y: R2_FLOOR - 245, w: 240, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
  { id: 's2-r3', x: 1490, y: R2_FLOOR - 425, w: 270, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 's2-r3-hi', x: 1840, y: R2_FLOOR - 620, w: 270, h: 20, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's2-r3-crumble', x: 1440, y: R2_FLOOR - 650, w: 210, h: 16, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 's2-fount-2', x: 2110, y: R2_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },

  // Gear-Shaft Monolith Tower 2 (Tallest Clocktower Spire!)
  { id: 's2-twr2', x: 2420, y: R2_FLOOR - 440, w: 195, h: 680, style: 'pillar' },
  { id: 's2-r4-hi', x: 2250, y: R2_FLOOR - 690, w: 280, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // Shaft 3: Elevated Bell-Foundry Landing & Opposing Conveyor Gauntlet
  { id: 's2-g3', x: 2780, y: R2_FLOOR - 60, w: 840, h: 300, style: 'stone' },
  { id: 's2-p5', x: 2850, y: R2_FLOOR - 195, w: 260, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
  { id: 's2-p6', x: 3200, y: R2_FLOOR - 320, w: 250, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
  { id: 's2-r5', x: 2940, y: R2_FLOOR - 495, w: 290, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 's2-r5-hi', x: 3310, y: R2_FLOOR - 635, w: 260, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
  { id: 's2-fount-3', x: 3485, y: R2_FLOOR - 82, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },

  // Gear-Shaft Monolith Tower 3 & Final Leap
  { id: 's2-twr3', x: 3780, y: R2_FLOOR - 360, w: 175, h: 600, style: 'pillar' },
  { id: 's2-bridge-3', x: 4005, y: R2_FLOOR - 220, w: 225, h: 18, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 's2-r6-hi', x: 3760, y: R2_FLOOR - 565, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // Boss Arena: Clockwork Colossus's Great Bell-Chamber
  { id: 's2-boss', x: 4320, y: R2_FLOOR, w: 1140, h: 240, style: 'boss_floor' },
  { id: 's2-boss-fount-l', x: 4360, y: R2_FLOOR - 22, w: 92, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 's2-boss-fount-r', x: 5260, y: R2_FLOOR - 22, w: 92, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 's2-bp1', x: 4510, y: R2_FLOOR - 125, w: 210, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
  { id: 's2-bp2', x: 4990, y: R2_FLOOR - 125, w: 210, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
  { id: 's2-br', x: 4725, y: R2_FLOOR - 295, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 's2-br-hi-l', x: 4455, y: R2_FLOOR - 440, w: 190, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's2-br-hi-r', x: 5065, y: R2_FLOOR - 440, w: 190, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
];

const ROOM_2_TORCHES: TorchProp[] = [
  { x: 180, y: R2_FLOOR - 110, phase: 0.4 },
  { x: 640, y: R2_FLOOR - 110, phase: 1.9 },
  { x: 1520, y: R2_FLOOR - 110, phase: 0.9 },
  { x: 1980, y: R2_FLOOR - 110, phase: 3.1 },
  { x: 2940, y: R2_FLOOR - 170, phase: 1.4 },
  { x: 3360, y: R2_FLOOR - 170, phase: 4.0 },
  { x: 4480, y: R2_FLOOR - 125, phase: 0.7 },
  { x: 4860, y: R2_FLOOR - 125, phase: 2.4 },
  { x: 5240, y: R2_FLOOR - 125, phase: 3.8 },
];

const ROOM_2_INTERACTABLES: Interactable[] = [
  { id: 'r2-brazier', kind: 'brazier', x: 210, y: R2_FLOOR, label: 'Clock Brazier (+2 MP)', used: false },
  { id: 'r2-chest1', kind: 'chest', x: 810, y: R2_FLOOR - 545, label: 'Belfry Shaft Chest (+Potion & Shards)', used: false },
  { id: 'r2-chest-hi', kind: 'chest', x: 1160, y: R2_FLOOR - 680, label: 'Upper Bell-Chamber Cache (+Shards & XP)', used: false },
  { id: 'r2-altar', kind: 'upgrade_altar', x: 1790, y: R2_FLOOR, label: 'Belfry Relic (Choose 1 of 3)', used: false },
  { id: 'r2-shrine', kind: 'shrine', x: 2390, y: R2_FLOOR - 690, label: 'Flame Gear Shrine (Ignite Weapon)', used: false },
  { id: 'r2-chest2', kind: 'chest', x: 3440, y: R2_FLOOR - 635, label: 'Pendulum Loft Chest (+Potion & Shards)', used: false },
  { id: 'r2-font', kind: 'fountain', x: 4410, y: R2_FLOOR, label: 'Belfry Font (+2 HP / +2 MP)', used: false },
  { id: 'r2-door', kind: 'exit_door', x: 5355, y: R2_FLOOR, label: 'Enter Stage 3 · Hanging Nave Abyss', used: false, locked: true },
];

const ROOM_2_HIDING: HidingSpot[] = [
  { id: 'r2-hide-1', x: 380, y: R2_FLOOR, w: 66, h: 96, kind: 'curtain' },
  { id: 'r2-hide-2', x: 1480, y: R2_FLOOR, w: 66, h: 96, kind: 'alcove' },
  { id: 'r2-hide-3', x: 2880, y: R2_FLOOR - 60, w: 66, h: 96, kind: 'curtain' },
  { id: 'r2-hide-4', x: 3320, y: R2_FLOOR - 60, w: 66, h: 96, kind: 'alcove' },
];

const ROOM_2_SPAWNS: EnemySpawn[] = [
  { type: 'bell_automaton', x: 580, y: R2_FLOOR, facing: -1, patrolRadius: 110 },
  { type: 'stone_sentinel', x: 890, y: R2_FLOOR - 320, facing: -1, patrolRadius: 155 },
  { type: 'blood_acolyte', x: 1140, y: R2_FLOOR - 360, facing: -1, patrolRadius: 50 },
  { type: 'bell_automaton', x: 1620, y: R2_FLOOR, facing: 1, patrolRadius: 135 },
  { type: 'crimson_bride', x: 1960, y: R2_FLOOR, facing: -1, patrolRadius: 110 },
  { type: 'blood_acolyte', x: 1970, y: R2_FLOOR - 620, facing: -1, patrolRadius: 75 },
  { type: 'stone_sentinel', x: 2290, y: R2_FLOOR - 370, facing: -1, patrolRadius: 170 },
  { type: 'knight', x: 2515, y: R2_FLOOR - 440, facing: -1, patrolRadius: 55 },
  { type: 'bell_automaton', x: 3060, y: R2_FLOOR - 60, facing: 1, patrolRadius: 145 },
  { type: 'crimson_bride', x: 3380, y: R2_FLOOR - 60, facing: -1, patrolRadius: 110 },
  { type: 'blood_acolyte', x: 3085, y: R2_FLOOR - 495, facing: -1, patrolRadius: 80 },
  { type: 'stone_sentinel', x: 3680, y: R2_FLOOR - 360, facing: -1, patrolRadius: 165 },
  { type: 'bell_automaton', x: 3865, y: R2_FLOOR - 360, facing: -1, patrolRadius: 55 },
  {
    type: 'boss_colossus',
    x: 5060,
    y: R2_FLOOR,
    facing: -1,
    patrolRadius: 290,
    customName: 'Clockwork Colossus · Belfry Warden',
    customHp: 21,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 3 / 5: THE HANGING NAVE ABYSS (Chasm-Spanning Chandelier Cathedral!)
// ============================================================================
const R3_FLOOR = 1260;
const R3_WIDTH = 5280;
const R3_HEIGHT = 1500;

const ROOM_3_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: R3_HEIGHT, style: 'pillar' },
  { id: 'wall-right', x: R3_WIDTH, y: 0, w: 40, h: R3_HEIGHT, style: 'pillar' },

  // Narthex Sanctuary Entry
  { id: 'r3-g1', x: 0, y: R3_FLOOR, w: 860, h: 240, style: 'stone' },
  { id: 'r3-fount-1', x: 720, y: R3_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'r3-p1', x: 310, y: R3_FLOOR - 115, w: 185, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'r3-r1', x: 460, y: R3_FLOOR - 295, w: 250, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // THE HANGING NAVE CHASM (x: 860..3260) — Soaring 3-Tier Chandelier Bridges & Narrow Piers!
  // Tier 1 (Low Safety Chandeliers & Piers)
  { id: 'r3-pier1', x: 1060, y: R3_FLOOR - 140, w: 145, h: 380, style: 'pillar' },
  { id: 'r3-chan-l1', x: 1280, y: R3_FLOOR - 205, w: 255, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-pier2', x: 1620, y: R3_FLOOR - 180, w: 155, h: 420, style: 'pillar' },
  { id: 'r3-pier2-fount', x: 1650, y: R3_FLOOR - 202, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'r3-chan-l2', x: 1860, y: R3_FLOOR - 210, w: 265, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-pier3', x: 2220, y: R3_FLOOR - 150, w: 155, h: 390, style: 'pillar' },
  { id: 'r3-chan-l3', x: 2465, y: R3_FLOOR - 220, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier', crumbling: true },
  { id: 'r3-pier4', x: 2820, y: R3_FLOOR - 190, w: 155, h: 430, style: 'pillar' },
  { id: 'r3-pier4-fount', x: 2850, y: R3_FLOOR - 212, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'r3-chan-l4', x: 3025, y: R3_FLOOR - 145, w: 200, h: 18, oneWay: true, style: 'gothic_iron_balcony' },

  // Tier 2 (Mid Hanging Chandelier Sky-Highway!)
  { id: 'r3-chan-m1', x: 960, y: R3_FLOOR - 405, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-balc-m2', x: 1320, y: R3_FLOOR - 435, w: 230, h: 18, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 'r3-chan-m3', x: 1660, y: R3_FLOOR - 425, w: 270, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-chan-m4', x: 2060, y: R3_FLOOR - 405, w: 270, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-balc-m5', x: 2440, y: R3_FLOOR - 430, w: 235, h: 18, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 'r3-chan-m6', x: 2780, y: R3_FLOOR - 415, w: 270, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // Tier 3 (High Stained-Glass Choir Lofts — Relic & Shrine Sky-Route!)
  { id: 'r3-hi-1', x: 1180, y: R3_FLOOR - 610, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-hi-2', x: 1840, y: R3_FLOOR - 635, w: 280, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-hi-3', x: 2540, y: R3_FLOOR - 615, w: 270, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // Nave Sanctuary Floor (Houses Secret Nave Catacomb Reliquary Underground!)
  { id: 'r3-g2', x: 3260, y: R3_FLOOR, w: 760, h: 240, style: 'stone' },
  { id: 'r3-p4', x: 3440, y: R3_FLOOR - 140, w: 230, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'r3-r4', x: 3550, y: R3_FLOOR - 340, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-fount-2', x: 3885, y: R3_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },

  // Boss Arena: Hollow Inquisitor's High Nave Altar
  { id: 'r3-boss', x: 4140, y: R3_FLOOR, w: 1140, h: 240, style: 'boss_floor' },
  { id: 'r3-boss-fount-l', x: 4180, y: R3_FLOOR - 22, w: 92, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'r3-boss-fount-r', x: 5080, y: R3_FLOOR - 22, w: 92, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'r3-bp1', x: 4330, y: R3_FLOOR - 125, w: 185, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'r3-bp2', x: 4820, y: R3_FLOOR - 125, w: 185, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'r3-br', x: 4545, y: R3_FLOOR - 295, w: 255, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r3-br-hi', x: 4545, y: R3_FLOOR - 475, w: 245, h: 20, oneWay: true, style: 'gothic_chandelier' },
];

const ROOM_3_TORCHES: TorchProp[] = [
  { x: 180, y: R3_FLOOR - 110, phase: 0.2 },
  { x: 580, y: R3_FLOOR - 110, phase: 1.4 },
  { x: 1130, y: R3_FLOOR - 250, phase: 2.7 },
  { x: 1700, y: R3_FLOOR - 290, phase: 0.8 },
  { x: 2295, y: R3_FLOOR - 260, phase: 3.1 },
  { x: 2895, y: R3_FLOOR - 300, phase: 1.6 },
  { x: 3560, y: R3_FLOOR - 110, phase: 2.4 },
  { x: 4310, y: R3_FLOOR - 125, phase: 0.9 },
  { x: 4680, y: R3_FLOOR - 125, phase: 2.2 },
  { x: 5050, y: R3_FLOOR - 125, phase: 3.6 },
];

const ROOM_3_INTERACTABLES: Interactable[] = [
  { id: 'r3-brazier', kind: 'brazier', x: 210, y: R3_FLOOR, label: 'Nave Brazier (+2 MP)', used: false },
  { id: 'r3-chest1', kind: 'chest', x: 1310, y: R3_FLOOR - 610, label: 'Choir Loft Chest (+Potion & Shards)', used: false },
  { id: 'r3-shrine', kind: 'shrine', x: 1980, y: R3_FLOOR - 635, label: 'Rose-Window Shrine (Empower Blade)', used: false },
  { id: 'r3-chest2', kind: 'chest', x: 2675, y: R3_FLOOR - 615, label: 'Suspended Reliquary (+Shards & XP)', used: false },
  { id: 'r3-altar', kind: 'upgrade_altar', x: 3560, y: R3_FLOOR, label: 'Nave Relic Altar (Choose 1 of 3)', used: false },
  { id: 'r3-font', kind: 'fountain', x: 4230, y: R3_FLOOR, label: 'Nave Font (+2 HP / +2 MP)', used: false },
  { id: 'r3-door', kind: 'exit_door', x: 5175, y: R3_FLOOR, label: 'Enter Stage 4 · Crimson Sanctum', used: false, locked: true },
];

const ROOM_3_HIDING: HidingSpot[] = [
  { id: 'r3-hide-1', x: 380, y: R3_FLOOR, w: 66, h: 96, kind: 'alcove' },
  { id: 'r3-hide-2', x: 3340, y: R3_FLOOR, w: 66, h: 96, kind: 'curtain' },
  { id: 'r3-hide-3', x: 3760, y: R3_FLOOR, w: 66, h: 96, kind: 'alcove' },
];

const ROOM_3_SPAWNS: EnemySpawn[] = [
  { type: 'crimson_bride', x: 560, y: R3_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'stone_sentinel', x: 1090, y: R3_FLOOR - 320, facing: -1, patrolRadius: 155 },
  { type: 'blood_acolyte', x: 1410, y: R3_FLOOR - 205, facing: -1, patrolRadius: 75 },
  { type: 'stone_sentinel', x: 1580, y: R3_FLOOR - 490, facing: -1, patrolRadius: 165 },
  { type: 'crimson_bride', x: 1790, y: R3_FLOOR - 425, facing: -1, patrolRadius: 85 },
  { type: 'blood_acolyte', x: 1990, y: R3_FLOOR - 210, facing: -1, patrolRadius: 80 },
  { type: 'bat', x: 2295, y: R3_FLOOR - 330, facing: -1, patrolRadius: 170 },
  { type: 'stone_sentinel', x: 2560, y: R3_FLOOR - 495, facing: -1, patrolRadius: 170 },
  { type: 'blood_acolyte', x: 2910, y: R3_FLOOR - 415, facing: -1, patrolRadius: 75 },
  { type: 'knight', x: 3480, y: R3_FLOOR, facing: 1, patrolRadius: 130 },
  { type: 'crimson_bride', x: 3740, y: R3_FLOOR, facing: -1, patrolRadius: 110 },
  { type: 'stone_sentinel', x: 3680, y: R3_FLOOR - 390, facing: -1, patrolRadius: 150 },
  {
    type: 'boss_malakor',
    x: 4920,
    y: R3_FLOOR - 220,
    facing: -1,
    patrolRadius: 270,
    customName: 'Hollow Inquisitor · High Prelate',
    customHp: 24,
    isBigBoss: false,
  },
];

// ============================================================================
// STAGE 4 / 5: CRIMSON SANCTUM & BLOOD-RELIQUARY (3-Tier Vampire Abbey!)
// ============================================================================
const R4_FLOOR = 1200;
const R4_WIDTH = 5480;
const R4_HEIGHT = 1440;

const ROOM_4_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: R4_HEIGHT, style: 'pillar' },
  { id: 'wall-right', x: R4_WIDTH, y: 0, w: 40, h: R4_HEIGHT, style: 'pillar' },

  // Wing 1: Blood-Abbey Cloister
  { id: 's3-g1', x: 0, y: R4_FLOOR, w: 1040, h: 240, style: 'stone' },
  { id: 's3-fount-1', x: 895, y: R4_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 's3-p1', x: 320, y: R4_FLOOR - 115, w: 195, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's3-p2', x: 600, y: R4_FLOOR - 225, w: 215, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's3-r1', x: 450, y: R4_FLOOR - 415, w: 260, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 's3-r1-hi', x: 820, y: R4_FLOOR - 560, w: 260, h: 20, oneWay: true, style: 'gothic_iron_balcony' },

  // Wing 2: Sacrificial Colonnade Hall (Upper Velvet Assassin Gallery + Mid Opposing Gear-Decks!)
  { id: 's3-g2', x: 1180, y: R4_FLOOR, w: 960, h: 240, style: 'stone' },
  { id: 's3-p3', x: 1270, y: R4_FLOOR - 135, w: 250, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: 1 },
  { id: 's3-p3b', x: 1660, y: R4_FLOOR - 245, w: 250, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
  { id: 's3-r2', x: 1360, y: R4_FLOOR - 415, w: 270, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 's3-r2-hi', x: 1710, y: R4_FLOOR - 575, w: 280, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 's3-r2-crumble', x: 1180, y: R4_FLOOR - 560, w: 190, h: 16, oneWay: true, style: 'gothic_iron_balcony', crumbling: true },
  { id: 's3-fount-2', x: 2010, y: R4_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },

  // Wing 3: Crimson Reliquary Vault (Houses Secret Crimson Crypt Underground!)
  { id: 's3-g3', x: 2320, y: R4_FLOOR, w: 940, h: 240, style: 'stone' },
  { id: 's3-p4', x: 2400, y: R4_FLOOR - 130, w: 230, h: 20, oneWay: true, style: 'gothic_gear_belt', conveyorDir: -1 },
  { id: 's3-p5', x: 2760, y: R4_FLOOR - 235, w: 220, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's3-r4', x: 2530, y: R4_FLOOR - 420, w: 270, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 's3-r4-hi', x: 2890, y: R4_FLOOR - 575, w: 265, h: 20, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's3-fount-3', x: 3125, y: R4_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },

  // Wing 4: Gargoyle Spire Approach
  { id: 's3-g4', x: 3440, y: R4_FLOOR - 55, w: 740, h: 295, style: 'stone' },
  { id: 's3-pil1', x: 3600, y: R4_FLOOR - 270, w: 120, h: 215, style: 'pillar' },
  { id: 's3-pil2', x: 3920, y: R4_FLOOR - 310, w: 120, h: 255, style: 'pillar' },
  { id: 's3-p6', x: 3735, y: R4_FLOOR - 180, w: 175, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's3-r5', x: 3655, y: R4_FLOOR - 460, w: 300, h: 20, oneWay: true, style: 'gothic_chandelier' },

  // Boss Arena: Obsidian Gargoyle Lord's Blood-Spire
  { id: 's3-boss', x: 4320, y: R4_FLOOR, w: 1160, h: 240, style: 'boss_floor' },
  { id: 's3-boss-fount-l', x: 4360, y: R4_FLOOR - 22, w: 92, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 's3-boss-fount-r', x: 5280, y: R4_FLOOR - 22, w: 92, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 's3-bp1', x: 4510, y: R4_FLOOR - 125, w: 195, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's3-bp2', x: 5020, y: R4_FLOOR - 125, w: 195, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 's3-br1', x: 4745, y: R4_FLOOR - 295, w: 255, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 's3-br2-l', x: 4460, y: R4_FLOOR - 445, w: 195, h: 18, oneWay: true, style: 'gothic_chandelier' },
  { id: 's3-br2-r', x: 5070, y: R4_FLOOR - 445, w: 195, h: 18, oneWay: true, style: 'gothic_chandelier' },
];

const ROOM_4_TORCHES: TorchProp[] = [
  { x: 160, y: R4_FLOOR - 110, phase: 0.3 },
  { x: 680, y: R4_FLOOR - 110, phase: 1.8 },
  { x: 1360, y: R4_FLOOR - 110, phase: 2.5 },
  { x: 1860, y: R4_FLOOR - 110, phase: 0.9 },
  { x: 2540, y: R4_FLOOR - 110, phase: 3.1 },
  { x: 2980, y: R4_FLOOR - 110, phase: 1.2 },
  { x: 3790, y: R4_FLOOR - 165, phase: 4.1 },
  { x: 4480, y: R4_FLOOR - 125, phase: 0.6 },
  { x: 4860, y: R4_FLOOR - 125, phase: 2.0 },
  { x: 5260, y: R4_FLOOR - 125, phase: 3.4 },
];

const ROOM_4_INTERACTABLES: Interactable[] = [
  { id: 'r4-brazier', kind: 'brazier', x: 200, y: R4_FLOOR, label: 'Blood Brazier (+2 MP)', used: false },
  { id: 'r4-chest1', kind: 'chest', x: 950, y: R4_FLOOR - 560, label: 'Velvet Gallery Chest (+Potion & Shards)', used: false },
  { id: 'r4-altar', kind: 'upgrade_altar', x: 1650, y: R4_FLOOR, label: 'Sanctum Relic (Choose 1 of 3)', used: false },
  { id: 'r4-shrine', kind: 'shrine', x: 1850, y: R4_FLOOR - 575, label: 'Sanguine Shrine (Ignite Weapon)', used: false },
  { id: 'r4-chest2', kind: 'chest', x: 3020, y: R4_FLOOR - 575, label: 'Reliquary Loft Chest (+Potion & Shards)', used: false },
  { id: 'r4-font', kind: 'fountain', x: 4415, y: R4_FLOOR, label: 'Altar Font (+2 HP / +2 MP)', used: false },
  { id: 'r4-door', kind: 'exit_door', x: 5375, y: R4_FLOOR, label: 'Enter Throne of Nocturne (Big Boss)', used: false, locked: true },
];

const ROOM_4_HIDING: HidingSpot[] = [
  { id: 'r4-hide-1', x: 380, y: R4_FLOOR, w: 66, h: 96, kind: 'curtain' },
  { id: 'r4-hide-2', x: 1290, y: R4_FLOOR, w: 66, h: 96, kind: 'alcove' },
  { id: 'r4-hide-3', x: 2420, y: R4_FLOOR, w: 66, h: 96, kind: 'curtain' },
  { id: 'r4-hide-4', x: 3500, y: R4_FLOOR - 55, w: 66, h: 96, kind: 'alcove' },
];

const ROOM_4_SPAWNS: EnemySpawn[] = [
  { type: 'bell_automaton', x: 640, y: R4_FLOOR, facing: 1, patrolRadius: 130 },
  { type: 'stone_sentinel', x: 860, y: R4_FLOOR - 320, facing: -1, patrolRadius: 170 },
  { type: 'blood_acolyte', x: 1390, y: R4_FLOOR, facing: -1, patrolRadius: 100 },
  { type: 'crimson_bride', x: 1790, y: R4_FLOOR, facing: -1, patrolRadius: 120 },
  { type: 'blood_acolyte', x: 1840, y: R4_FLOOR - 575, facing: -1, patrolRadius: 75 },
  { type: 'stone_sentinel', x: 2140, y: R4_FLOOR - 350, facing: -1, patrolRadius: 180 },
  { type: 'bell_automaton', x: 2560, y: R4_FLOOR, facing: 1, patrolRadius: 135 },
  { type: 'crimson_bride', x: 2940, y: R4_FLOOR, facing: -1, patrolRadius: 115 },
  { type: 'blood_acolyte', x: 2665, y: R4_FLOOR - 420, facing: -1, patrolRadius: 75 },
  { type: 'stone_sentinel', x: 3290, y: R4_FLOOR - 340, facing: -1, patrolRadius: 180 },
  { type: 'knight', x: 3780, y: R4_FLOOR - 55, facing: -1, patrolRadius: 110 },
  { type: 'crimson_bride', x: 3800, y: R4_FLOOR - 460, facing: -1, patrolRadius: 95 },
  { type: 'bell_automaton', x: 4060, y: R4_FLOOR - 55, facing: -1, patrolRadius: 80 },
  { type: 'stone_sentinel', x: 4160, y: R4_FLOOR - 360, facing: -1, patrolRadius: 165 },
  {
    type: 'boss_gargoyle_king',
    x: 5090,
    y: R4_FLOOR - 210,
    facing: -1,
    patrolRadius: 290,
    customName: 'Obsidian Gargoyle Lord · Spire Sovereign',
    customHp: 28,
    isBigBoss: false,
  },
];

// ============================================================================
// FINAL BOSS (STAGE 5): THRONE OF NOCTURNE — 3-TIER BLOOD-MOON OPERA CATHEDRAL
// ============================================================================
const R5_FLOOR = 1060;
const R5_WIDTH = 2480;
const R5_HEIGHT = 1300;

const ROOM_5_PLATFORMS: Platform[] = [
  { id: 'wall-left', x: -40, y: 0, w: 40, h: R5_HEIGHT, style: 'pillar' },
  { id: 'wall-right', x: R5_WIDTH, y: 0, w: 40, h: R5_HEIGHT, style: 'pillar' },
  { id: 'r5-floor', x: 0, y: R5_FLOOR, w: R5_WIDTH, h: 240, style: 'boss_floor' },
  // Flanking Gothic Pipe-Organ Marble Pillars
  { id: 'r5-wall-l', x: 440, y: R5_FLOOR - 195, w: 68, h: 195, style: 'pillar' },
  { id: 'r5-wall-r', x: 1970, y: R5_FLOOR - 195, w: 68, h: 195, style: 'pillar' },
  // Dual Corner Sanguine Night-Lift Pads for High-Flying Aerial Counterplay!
  { id: 'r5-fount-l', x: 540, y: R5_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  { id: 'r5-fount-r', x: 1844, y: R5_FLOOR - 22, w: 96, h: 22, oneWay: true, style: 'gothic_blood_fount' },
  // Tier 1: Velvet Crimson Opera-Box Balconies
  { id: 'r5-p1', x: 675, y: R5_FLOOR - 135, w: 230, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'r5-p2', x: 1110, y: R5_FLOOR - 225, w: 260, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  { id: 'r5-p3', x: 1575, y: R5_FLOOR - 135, w: 230, h: 18, oneWay: true, style: 'gothic_iron_balcony' },
  // Tier 2: Grand Upper Cathedral Chandelier Canopy
  { id: 'r5-rafter-l', x: 600, y: R5_FLOOR - 355, w: 235, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r5-rafter', x: 1090, y: R5_FLOOR - 445, w: 300, h: 20, oneWay: true, style: 'gothic_chandelier' },
  { id: 'r5-rafter-r', x: 1645, y: R5_FLOOR - 355, w: 235, h: 20, oneWay: true, style: 'gothic_chandelier' },
];

const ROOM_5_TORCHES: TorchProp[] = [
  { x: 220, y: R5_FLOOR - 115, phase: 0.4 },
  { x: 680, y: R5_FLOOR - 125, phase: 1.6 },
  { x: 1240, y: R5_FLOOR - 125, phase: 2.8 },
  { x: 1800, y: R5_FLOOR - 125, phase: 1.1 },
  { x: 2240, y: R5_FLOOR - 115, phase: 3.4 },
];

const ROOM_5_INTERACTABLES: Interactable[] = [
  { id: 'r5-brazier', kind: 'brazier', x: 165, y: R5_FLOOR, label: 'Eclipse Brazier (+2 MP)', used: false },
  { id: 'r5-font', kind: 'fountain', x: 315, y: R5_FLOOR, label: 'Cathedral Font (+2 HP / +2 MP)', used: false },
  { id: 'r5-door', kind: 'exit_door', x: 2360, y: R5_FLOOR, label: 'Return Victorious to Base Camp', used: false, locked: true },
];

const ROOM_5_SPAWNS: EnemySpawn[] = [
  {
    type: 'boss_valerius',
    x: 1710,
    y: R5_FLOOR,
    facing: -1,
    patrolRadius: 560,
    customName: 'Lord Valerius · Crimson Sovereign',
    customHp: 38,
    isBigBoss: true,
    customScaleW: 78,
    customScaleH: 122,
  },
];

export interface UndergroundPassageConfig {
  idPrefix: string;
  startX: number;
  endX: number;
  grateInX: number;
  grateOutX: number;
  chestLabel?: string;
}

/**
 * Carves a genuine navigable Underground Secret Passage beneath `stage.floorY`:
 * - Splits any solid ground slabs across [startX, endX] into thin roof slabs + two drop-through iron grates.
 * - Places a deep subterranean stone corridor (y = floorY + 148) with step rungs to pop up behind enemy patrols,
 *   underground torches, and a hidden secret chest!
 */
export function withUndergroundPassage(stage: StageDef, cfg: UndergroundPassageConfig): StageDef {
  const newHeight = Math.max(stage.worldHeight, stage.floorY + 340);
  const tunnelFloorY = stage.floorY + 148;
  const grateW = 104;
  const gx1 = Math.max(cfg.startX + 16, Math.min(cfg.endX - grateW - 16, cfg.grateInX));
  const gx2 = Math.max(gx1 + grateW + 60, Math.min(cfg.endX - grateW - 16, cfg.grateOutX));

  const nextPlatforms: Platform[] = [];
  for (const plat of stage.platforms) {
    if (plat.id === 'wall-left' || plat.id === 'wall-right') {
      nextPlatforms.push({ ...plat, h: newHeight });
      continue;
    }
    const isSolidGround =
      !plat.oneWay &&
      plat.y >= stage.floorY - 70 &&
      plat.y <= stage.floorY + 24 &&
      plat.h >= 120 &&
      plat.x + plat.w > cfg.startX &&
      plat.x < cfg.endX;

    if (!isSolidGround) {
      nextPlatforms.push(plat);
      continue;
    }

    // Left solid chunk before tunnel
    if (plat.x < cfg.startX) {
      nextPlatforms.push({
        ...plat,
        id: `${plat.id}-L`,
        w: cfg.startX - plat.x,
        h: newHeight - plat.y,
      });
    }
    // Right solid chunk after tunnel
    if (plat.x + plat.w > cfg.endX) {
      nextPlatforms.push({
        ...plat,
        id: `${plat.id}-R`,
        x: cfg.endX,
        w: plat.x + plat.w - cfg.endX,
        h: newHeight - plat.y,
      });
    }

    // Inside [overlapStart, overlapEnd], create thin roof slabs skipping the two grate hatches!
    const ovStart = Math.max(plat.x, cfg.startX);
    const ovEnd = Math.min(plat.x + plat.w, cfg.endX);
    const holes: Array<[number, number]> = [
      [gx1, gx1 + grateW],
      [gx2, gx2 + grateW],
    ];
    let cur = ovStart;
    let segIdx = 0;
    for (const [hStart, hEnd] of holes) {
      if (hStart > cur + 8 && hStart < ovEnd) {
        nextPlatforms.push({
          ...plat,
          id: `${plat.id}-roof-${segIdx++}`,
          x: cur,
          w: Math.min(ovEnd, hStart) - cur,
          h: 26,
        });
      }
      cur = Math.max(cur, hEnd);
    }
    if (cur + 8 < ovEnd) {
      nextPlatforms.push({
        ...plat,
        id: `${plat.id}-roof-${segIdx++}`,
        x: cur,
        w: ovEnd - cur,
        h: 26,
      });
    }
  }

  // Two drop-through iron grates at surface level
  nextPlatforms.push(
    { id: `grate-${cfg.idPrefix}-in`, x: gx1, y: stage.floorY, w: grateW, h: 16, oneWay: true, style: 'grate' },
    { id: `grate-${cfg.idPrefix}-out`, x: gx2, y: stage.floorY, w: grateW, h: 16, oneWay: true, style: 'grate' },
    // Subterranean tunnel floor + climbing rungs under both grates
    {
      id: `ug-${cfg.idPrefix}-floor`,
      x: cfg.startX - 18,
      y: tunnelFloorY,
      w: cfg.endX - cfg.startX + 36,
      h: newHeight - tunnelFloorY,
      style: 'underground',
    },
    { id: `ug-${cfg.idPrefix}-rung1`, x: gx1 + 10, y: stage.floorY + 76, w: grateW - 20, h: 14, oneWay: true, style: 'bridge' },
    { id: `ug-${cfg.idPrefix}-rung2`, x: gx2 + 10, y: stage.floorY + 76, w: grateW - 20, h: 14, oneWay: true, style: 'bridge' }
  );

  const midX = Math.round((cfg.startX + cfg.endX) * 0.5);
  const nextTorches: TorchProp[] = [
    ...stage.torches,
    { x: cfg.startX + 95, y: tunnelFloorY - 82, phase: 0.9 },
    { x: midX, y: tunnelFloorY - 82, phase: 2.3 },
    { x: cfg.endX - 95, y: tunnelFloorY - 82, phase: 3.7 },
  ];

  const nextInteractables: Interactable[] = [
    ...stage.interactables,
    {
      id: `ug-${cfg.idPrefix}-chest`,
      kind: 'chest',
      x: midX,
      y: tunnelFloorY,
      label: cfg.chestLabel ?? 'Secret Tunnel Vault (+Potion, Gold & Shards)',
      used: false,
    },
  ];

  return {
    ...stage,
    worldHeight: newHeight,
    platforms: nextPlatforms,
    torches: nextTorches,
    interactables: nextInteractables,
  };
}

const RAW_NOCTURNE_RAID_ROOMS: StageDef[] = [
  {
    index: 0,
    roomNumber: 1,
    raidId: 'nocturne_castle',
    environment: 'castle',
    name: 'Stage 1/5 · Moonlit Gatehouse & Ramparts',
    bossName: 'Baron Bloodfang · Gatehouse Lord',
    worldWidth: R1_WIDTH,
    worldHeight: R1_HEIGHT,
    floorY: R1_FLOOR,
    bossZoneStartX: 4130,
    exitDoorX: 5130,
    theme: {
      // Stage 1: Open-Air Moonlit Silver Courtyard (Cool Midnight Blue & Mist)
      skyTop: '#081326',
      skyBottom: '#1d3152',
      moonColor: '#eef4ff',
      parallaxColor: '#101d33',
      archColor: 'rgba(28, 42, 66, 0.58)',
      windowColor: 'rgba(147, 197, 253, 0.25)',
      stoneFill: '#242c3d',
      stoneTop: '#4c5d7d',
      bossFloorTop: '#7c2d3c',
    },
    platforms: ROOM_1_PLATFORMS,
    torches: ROOM_1_TORCHES,
    interactables: ROOM_1_INTERACTABLES,
    hidingSpots: ROOM_1_HIDING,
    createEnemies: (m = 1, f = 0) => buildEnemies(ROOM_1_SPAWNS, 0, m, f),
  },
  {
    index: 1,
    roomNumber: 2,
    raidId: 'nocturne_castle',
    environment: 'castle',
    name: 'Stage 2/5 · Great Clockwork Belfry',
    bossName: 'Clockwork Colossus · Belfry Warden',
    worldWidth: R2_WIDTH,
    worldHeight: R2_HEIGHT,
    floorY: R2_FLOOR,
    bossZoneStartX: 4290,
    exitDoorX: 5355,
    theme: {
      // Stage 2: Warm Brass & Amber Clocktower Interior
      skyTop: '#171008',
      skyBottom: '#332211',
      moonColor: '#fcd34d',
      parallaxColor: '#21160b',
      archColor: 'rgba(66, 44, 22, 0.72)',
      windowColor: 'rgba(245, 158, 11, 0.26)',
      stoneFill: '#33271d',
      stoneTop: '#785a3a',
      bossFloorTop: '#b45309',
    },
    platforms: ROOM_2_PLATFORMS,
    torches: ROOM_2_TORCHES,
    interactables: ROOM_2_INTERACTABLES,
    hidingSpots: ROOM_2_HIDING,
    createEnemies: (m = 1, f = 0) => buildEnemies(ROOM_2_SPAWNS, 0, m, f),
  },
  {
    index: 2,
    roomNumber: 3,
    raidId: 'nocturne_castle',
    environment: 'castle',
    name: 'Stage 3/5 · The Hanging Nave Abyss',
    bossName: 'Hollow Inquisitor · High Prelate',
    worldWidth: R3_WIDTH,
    worldHeight: R3_HEIGHT,
    floorY: R3_FLOOR,
    bossZoneStartX: 4110,
    exitDoorX: 5175,
    theme: {
      // Stage 3: Royal Stained-Glass Cathedral (Deep Violet, Sapphire & Gold)
      skyTop: '#100a24',
      skyBottom: '#28184d',
      moonColor: '#e9d5ff',
      parallaxColor: '#190f36',
      archColor: 'rgba(46, 28, 79, 0.72)',
      windowColor: 'rgba(139, 92, 246, 0.34)',
      stoneFill: '#281f3d',
      stoneTop: '#5e4687',
      bossFloorTop: '#9d2b6b',
    },
    platforms: ROOM_3_PLATFORMS,
    torches: ROOM_3_TORCHES,
    interactables: ROOM_3_INTERACTABLES,
    hidingSpots: ROOM_3_HIDING,
    createEnemies: (m = 1, f = 0) => buildEnemies(ROOM_3_SPAWNS, 1, m, f),
  },
  {
    index: 3,
    roomNumber: 4,
    raidId: 'nocturne_castle',
    environment: 'castle',
    name: 'Stage 4/5 · Crimson Sanctum & Blood-Reliquary',
    bossName: 'Obsidian Gargoyle Lord · Spire Sovereign',
    worldWidth: R4_WIDTH,
    worldHeight: R4_HEIGHT,
    floorY: R4_FLOOR,
    bossZoneStartX: 4290,
    exitDoorX: 5375,
    theme: {
      // Stage 4: Blood-Moon Candlelit Crypt & Velvet Banners
      skyTop: '#1c060c',
      skyBottom: '#40111f',
      moonColor: '#fb7185',
      parallaxColor: '#290a13',
      archColor: 'rgba(69, 18, 31, 0.72)',
      windowColor: 'rgba(225, 29, 72, 0.34)',
      stoneFill: '#331c24',
      stoneTop: '#782d42',
      bossFloorTop: '#be123c',
    },
    platforms: ROOM_4_PLATFORMS,
    torches: ROOM_4_TORCHES,
    interactables: ROOM_4_INTERACTABLES,
    hidingSpots: ROOM_4_HIDING,
    createEnemies: (m = 1, f = 0) => buildEnemies(ROOM_4_SPAWNS, 2, m, f),
  },
  {
    index: 4,
    roomNumber: 5,
    raidId: 'nocturne_castle',
    environment: 'castle',
    isBigBossRoom: true,
    name: 'Final Boss · Blood-Moon Opera Cathedral',
    bossName: 'Lord Valerius · Crimson Sovereign',
    worldWidth: R5_WIDTH,
    worldHeight: R5_HEIGHT,
    floorY: R5_FLOOR,
    bossZoneStartX: 380,
    exitDoorX: 2360,
    theme: {
      // Stage 5: Colossal Blood-Moon Sovereign Opera Cathedral
      skyTop: '#1a0409',
      skyBottom: '#420c1a',
      moonColor: '#ff3b5c',
      parallaxColor: '#260710',
      archColor: 'rgba(64, 15, 28, 0.75)',
      windowColor: 'rgba(220, 38, 38, 0.42)',
      stoneFill: '#2f151e',
      stoneTop: '#882036',
      bossFloorTop: '#dc2626',
    },
    platforms: ROOM_5_PLATFORMS,
    torches: ROOM_5_TORCHES,
    interactables: ROOM_5_INTERACTABLES,
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) => buildEnemies(ROOM_5_SPAWNS, 0, m, f),
  },
];

export const NOCTURNE_RAID_ROOMS: StageDef[] = [
  withUndergroundPassage(RAW_NOCTURNE_RAID_ROOMS[0], {
    idPrefix: 'nc1',
    startX: 1460,
    endX: 2020,
    grateInX: 1500,
    grateOutX: 1890,
    chestLabel: 'Courtyard Sewer Vault (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_NOCTURNE_RAID_ROOMS[1], {
    idPrefix: 'nc2',
    startX: 1500,
    endX: 2080,
    grateInX: 1540,
    grateOutX: 1940,
    chestLabel: 'Clockwork Under-Gear Vault (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_NOCTURNE_RAID_ROOMS[2], {
    idPrefix: 'nc3',
    startX: 3360,
    endX: 3880,
    grateInX: 3395,
    grateOutX: 3745,
    chestLabel: 'Nave Catacomb Reliquary (+Potion & Shards)',
  }),
  withUndergroundPassage(RAW_NOCTURNE_RAID_ROOMS[3], {
    idPrefix: 'nc4',
    startX: 2460,
    endX: 3060,
    grateInX: 2500,
    grateOutX: 2920,
    chestLabel: 'Crimson Crypt Passage (+Potion & Shards)',
  }),
  RAW_NOCTURNE_RAID_ROOMS[4],
];

// ============================================================================
// RAID 2: GOBLIN IRON-SPIKE FORTRESS (5 Handcrafted Fortress Stages)
// Signature Gimmick: Spiked Timber-and-Stone Fortress Battlements, Big Swarms
// of Fragile Low-HP Goblins, Horn-Callers Summoning Packs from Afar, and
// Iron Captive Cages Holding Ransomed Townsfolk to Rescue!
// ============================================================================
const G_FLOOR = 940;
const G_HEIGHT = G_FLOOR + 240;

const GOBLIN_FORTRESS_THEMES: Record<1 | 2 | 3 | 4 | 5, StageDef['theme']> = {
  // Stage 1: Dark Storm-Ash Fortress Entrance & Iron-Spike Gatehouse
  1: {
    skyTop: '#0b0a0d',
    skyBottom: '#261715',
    moonColor: '#fca5a5',
    parallaxColor: '#151412',
    archColor: 'rgba(34, 27, 22, 0.82)',
    windowColor: 'rgba(220, 38, 38, 0.32)',
    stoneFill: '#24201c',
    stoneTop: '#594b3b',
    bossFloorTop: '#9a3412',
  },
  // Stage 2: Soot-Black Inside the Fortress & Slaughter-Halls
  2: {
    skyTop: '#0c0908',
    skyBottom: '#29150f',
    moonColor: '#f87171',
    parallaxColor: '#17110e',
    archColor: 'rgba(42, 30, 22, 0.84)',
    windowColor: 'rgba(234, 88, 12, 0.34)',
    stoneFill: '#241e19',
    stoneTop: '#634730',
    bossFloorTop: '#991b1b',
  },
  // Stage 3: Cramped Oil-Lit Soot-Barracks & Flesh-Kennels
  3: {
    skyTop: '#080e0c',
    skyBottom: '#18241d',
    moonColor: '#86efac',
    parallaxColor: '#101813',
    archColor: 'rgba(26, 36, 30, 0.86)',
    windowColor: 'rgba(74, 222, 128, 0.28)',
    stoneFill: '#1d241f',
    stoneTop: '#4a5c44',
    bossFloorTop: '#4d7c0f',
  },
  // Stage 4: Pitch-Dark Hanging Prisons & Captive Vaults
  4: {
    skyTop: '#07080c',
    skyBottom: '#1a151d',
    moonColor: '#cbd5e1',
    parallaxColor: '#11131a',
    archColor: 'rgba(30, 34, 42, 0.88)',
    windowColor: 'rgba(185, 28, 28, 0.32)',
    stoneFill: '#1b1f26',
    stoneTop: '#475569',
    bossFloorTop: '#7f1d1d',
  },
  // Stage 5: The Macabre Ritual — Pitch-Dark Old God Abyssal Sanctum
  5: {
    skyTop: '#050408',
    skyBottom: '#26080e',
    moonColor: '#ff1e42',
    parallaxColor: '#0e070c',
    archColor: 'rgba(24, 12, 18, 0.92)',
    windowColor: 'rgba(220, 38, 38, 0.45)',
    stoneFill: '#181116',
    stoneTop: '#6b1420',
    bossFloorTop: '#991b1b',
  },
};

function buildGoblinStage1(): StageDef {
  // Stage 1/5: Fortress Entrance · Iron-Spike Gatehouse — Grotesque Swarm Packs, Feral Skulkers, Horn-Callers & Gallows Cages!
  const W = 4580;
  const F = G_FLOOR;
  const H = G_HEIGHT;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'palisade' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'palisade' },

    { id: 'gf1-base', x: 0, y: F, w: 3540, h: 240, style: 'stone' },
    { id: 'gf1-w1', x: 520, y: F - 125, w: 230, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf1-w1hi', x: 580, y: F - 245, w: 220, h: 20, oneWay: true, style: 'rafter' },

    { id: 'gf1-step1', x: 1080, y: F - 64, w: 860, h: 64, style: 'stone' },
    { id: 'gf1-gate-top', x: 1240, y: F - 190, w: 320, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf1-gate-hi', x: 1580, y: F - 290, w: 260, h: 20, oneWay: true, style: 'rafter' },

    { id: 'gf1-cat1', x: 2120, y: F - 125, w: 240, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf1-cat2', x: 2440, y: F - 230, w: 300, h: 20, oneWay: true, style: 'rafter' },
    { id: 'gf1-cat3', x: 2820, y: F - 125, w: 240, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf1-bastion', x: 3120, y: F - 62, w: 340, h: 62, style: 'stone' },

    { id: 'gf1-boss', x: 3540, y: F, w: W - 3540, h: 240, style: 'boss_floor' },
    { id: 'gf1-bp1', x: 3720, y: F - 120, w: 180, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf1-bp2', x: 4160, y: F - 120, w: 180, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf1-btop', x: 3920, y: F - 240, w: 220, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'goblin_grunt', x: 420, y: F, facing: -1, patrolRadius: 130, customHp: 1 },
    { type: 'goblin_skulker', x: 510, y: F, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_archer', x: 635, y: F - 125, facing: -1, patrolRadius: 70, customHp: 1 },
    { type: 'goblin_grunt', x: 860, y: F, facing: -1, patrolRadius: 140, customHp: 1 },
    { type: 'goblin_hornblower', x: 1380, y: F - 190, facing: -1, patrolRadius: 90, customHp: 2 },
    { type: 'goblin_grunt', x: 1220, y: F - 64, facing: -1, patrolRadius: 140, customHp: 1 },
    { type: 'goblin_skulker', x: 1330, y: F - 64, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_bomber', x: 1690, y: F - 290, facing: -1, patrolRadius: 75, customHp: 2 },
    { type: 'goblin_grunt', x: 1810, y: F - 64, facing: -1, patrolRadius: 130, customHp: 1 },
    { type: 'goblin_grunt', x: 2220, y: F, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_skulker', x: 2320, y: F, facing: -1, patrolRadius: 160, customHp: 1 },
    { type: 'goblin_archer', x: 2560, y: F - 230, facing: -1, patrolRadius: 95, customHp: 1 },
    { type: 'goblin_hornblower', x: 2940, y: F - 125, facing: -1, patrolRadius: 80, customHp: 2 },
    { type: 'goblin_brute', x: 2740, y: F, facing: -1, patrolRadius: 120, customHp: 4 },
    { type: 'goblin_grunt', x: 3240, y: F - 62, facing: -1, patrolRadius: 120, customHp: 1 },
    { type: 'goblin_skulker', x: 3340, y: F - 62, facing: -1, patrolRadius: 120, customHp: 1 },
    {
      type: 'boss_goblin_chief',
      x: 4240,
      y: F,
      facing: -1,
      patrolRadius: 260,
      customName: 'Skritch the Gate-Gnawer',
      customHp: 16,
      isBigBoss: false,
    },
  ];

  return {
    index: 0,
    roomNumber: 1,
    raidId: 'goblin_camp',
    environment: 'goblin_camp',
    name: 'Stage 1/5 · Fortress Entrance & Iron-Spike Gatehouse',
    bossName: 'Skritch the Gate-Gnawer',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 105,
    spawnY: F,
    bossZoneStartX: 3520,
    exitDoorX: W - 110,
    theme: GOBLIN_FORTRESS_THEMES[1],
    platforms,
    torches: [
      { x: 180, y: F - 105, phase: 0.3 },
      { x: 680, y: F - 210, phase: 1.5 },
      { x: 1380, y: F - 165, phase: 2.7 },
      { x: 2240, y: F - 105, phase: 0.9 },
      { x: 3180, y: F - 165, phase: 2.2 },
      { x: 3820, y: F - 115, phase: 1.1 },
      { x: 4300, y: F - 115, phase: 3.1 },
    ],
    interactables: [
      { id: 'gf1-brz', kind: 'brazier', x: 220, y: F, label: 'Gatehouse Signal Fire (+2 MP)', used: false },
      { id: 'gf1-cage1', kind: 'captive_cage', x: 690, y: F - 245, label: 'Break Gallows Cage · Free Captive Villager', used: false },
      { id: 'gf1-altar', kind: 'upgrade_altar', x: 1480, y: F - 64, label: 'Bone-Spike War-Totem (Choose 1 of 3)', used: false },
      { id: 'gf1-cage2', kind: 'captive_cage', x: 2600, y: F - 230, label: 'Unlock Gate Cage · Free Townsfolk Hostage', used: false },
      { id: 'gf1-font', kind: 'fountain', x: 3420, y: F - 62, label: 'Dark Rain-Cistern (+2 HP / +2 MP)', used: false },
      { id: 'gf1-door', kind: 'exit_door', x: W - 110, y: F, label: 'Breach Stage 2 · Inside the Fortress', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'gf1-h1', x: 960, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'gf1-h2', x: 2040, y: F, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };
}

function buildGoblinStage2(): StageDef {
  // Stage 2/5: Inside the Fortress · Inner Ramparts & Slaughter-Halls — Boss: Warchief Kragmash!
  const W = 4660;
  const F = G_FLOOR;
  const H = G_HEIGHT;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'palisade' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'palisade' },
    { id: 'gf2-base', x: 0, y: F, w: 3600, h: 240, style: 'stone' },

    { id: 'gf2-t1', x: 360, y: F - 125, w: 220, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf2-t2', x: 640, y: F - 235, w: 290, h: 20, oneWay: true, style: 'rafter' },
    { id: 'gf2-t3', x: 980, y: F - 125, w: 220, h: 18, oneWay: true, style: 'timber' },

    { id: 'gf2-sc1', x: 1440, y: F - 135, w: 250, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf2-sc2', x: 1760, y: F - 245, w: 280, h: 20, oneWay: true, style: 'rafter' },
    { id: 'gf2-sc3', x: 2100, y: F - 135, w: 250, h: 18, oneWay: true, style: 'timber' },

    { id: 'gf2-wall1', x: 2540, y: F - 64, w: 860, h: 64, style: 'stone' },
    { id: 'gf2-wall2', x: 2740, y: F - 128, w: 420, h: 64, style: 'stone' },
    { id: 'gf2-cat', x: 2800, y: F - 250, w: 300, h: 20, oneWay: true, style: 'rafter' },

    { id: 'gf2-boss', x: 3600, y: F, w: W - 3600, h: 240, style: 'boss_floor' },
    { id: 'gf2-bp1', x: 3780, y: F - 120, w: 185, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf2-bp2', x: 4220, y: F - 120, w: 185, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf2-btop', x: 3980, y: F - 245, w: 230, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'goblin_grunt', x: 450, y: F, facing: -1, patrolRadius: 140, customHp: 1 },
    { type: 'goblin_skulker', x: 530, y: F, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_archer', x: 760, y: F - 235, facing: -1, patrolRadius: 95, customHp: 1 },
    { type: 'goblin_hornblower', x: 1090, y: F - 125, facing: -1, patrolRadius: 80, customHp: 2 },
    { type: 'goblin_bomber', x: 1180, y: F, facing: -1, patrolRadius: 120, customHp: 2 },
    { type: 'goblin_grunt', x: 1540, y: F, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_jailer', x: 1680, y: F, facing: -1, patrolRadius: 130, customHp: 3 },
    { type: 'goblin_brute', x: 1880, y: F, facing: -1, patrolRadius: 130, customHp: 4 },
    { type: 'goblin_archer', x: 1900, y: F - 245, facing: -1, patrolRadius: 95, customHp: 1 },
    { type: 'goblin_bomber', x: 2220, y: F - 135, facing: -1, patrolRadius: 85, customHp: 2 },
    { type: 'goblin_grunt', x: 2640, y: F - 64, facing: -1, patrolRadius: 130, customHp: 1 },
    { type: 'goblin_skulker', x: 2840, y: F - 128, facing: -1, patrolRadius: 140, customHp: 1 },
    { type: 'goblin_grunt', x: 2940, y: F - 128, facing: -1, patrolRadius: 130, customHp: 1 },
    { type: 'goblin_hornblower', x: 2950, y: F - 250, facing: -1, patrolRadius: 90, customHp: 2 },
    { type: 'goblin_shaman', x: 3260, y: F - 220, facing: -1, patrolRadius: 140, customHp: 2 },
    {
      type: 'boss_goblin_warlord',
      x: 4280,
      y: F,
      facing: -1,
      patrolRadius: 270,
      customName: 'Warchief Kragmash · Fortress Butcher',
      customHp: 22,
      isBigBoss: false,
      customScaleW: 68,
      customScaleH: 98,
    },
  ];

  const stage: StageDef = {
    index: 1,
    roomNumber: 2,
    raidId: 'goblin_camp',
    environment: 'goblin_camp',
    name: 'Stage 2/5 · Inside the Fortress & Slaughter-Halls',
    bossName: 'Warchief Kragmash · Fortress Butcher',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 105,
    spawnY: F,
    bossZoneStartX: 3580,
    exitDoorX: W - 110,
    theme: GOBLIN_FORTRESS_THEMES[2],
    platforms,
    torches: [
      { x: 190, y: F - 105, phase: 0.4 },
      { x: 780, y: F - 195, phase: 1.6 },
      { x: 1860, y: F - 105, phase: 2.8 },
      { x: 2880, y: F - 210, phase: 1.2 },
      { x: 3860, y: F - 115, phase: 0.8 },
      { x: 4380, y: F - 115, phase: 2.6 },
    ],
    interactables: [
      { id: 'gf2-brz', kind: 'brazier', x: 220, y: F, label: 'Slaughter-Hall Brazier (+2 MP)', used: false },
      { id: 'gf2-cage1', kind: 'captive_cage', x: 780, y: F - 235, label: 'Break Hanging Cage · Free Captive', used: false },
      { id: 'gf2-chest', kind: 'chest', x: 1900, y: F - 245, label: 'Plundered Ransom Chest (+Potion & Shards)', used: false },
      { id: 'gf2-altar', kind: 'upgrade_altar', x: 2950, y: F - 128, label: 'Butcher War-Totem (Choose 1 of 3)', used: false },
      { id: 'gf2-cage2', kind: 'captive_cage', x: 3320, y: F - 64, label: 'Unlock Iron Cage · Free Captive Villager', used: false },
      { id: 'gf2-font', kind: 'fountain', x: 3500, y: F, label: 'Fortress Trough (+2 HP / +2 MP)', used: false },
      { id: 'gf2-door', kind: 'exit_door', x: W - 110, y: F, label: 'Descend to Stage 3 · The Soot-Barracks', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'gf2-h1', x: 1240, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'gf2-h2', x: 2440, y: F, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 0, m, f),
  };

  return withUndergroundPassage(stage, {
    idPrefix: 'gf2',
    startX: 1380,
    endX: 2340,
    grateInX: 1430,
    grateOutX: 2200,
    chestLabel: 'Fortress Smuggler Sewer (+Potion & Shards)',
  });
}

function buildGoblinStage3(): StageDef {
  // Stage 3/5: The Soot-Barracks & Flesh-Kennels — Feral Skulkers, Goblin Jailers, Horn-Callers & Drillmaster Gnaw-Spine!
  const W = 4720;
  const F = G_FLOOR;
  const H = G_HEIGHT;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'palisade' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'palisade' },

    { id: 'gf3-g1', x: 0, y: F, w: 1620, h: 240, style: 'stone' },
    { id: 'gf3-r1', x: 420, y: F - 64, w: 580, h: 64, style: 'stone' },
    { id: 'gf3-b1', x: 560, y: F - 190, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf3-b2', x: 1080, y: F - 140, w: 260, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf3-hi1', x: 840, y: F - 285, w: 280, h: 20, oneWay: true, style: 'rafter' },

    { id: 'gf3-br1', x: 1680, y: F - 45, w: 220, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf3-pier', x: 1940, y: F - 85, w: 320, h: 325, style: 'stone' },
    { id: 'gf3-br2', x: 2300, y: F - 45, w: 220, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf3-hi2', x: 1920, y: F - 230, w: 360, h: 20, oneWay: true, style: 'rafter' },

    { id: 'gf3-g2', x: 2560, y: F, w: 1080, h: 240, style: 'stone' },
    { id: 'gf3-step2', x: 2780, y: F - 64, w: 660, h: 64, style: 'stone' },
    { id: 'gf3-b3', x: 2640, y: F - 180, w: 230, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf3-b4', x: 2980, y: F - 245, w: 280, h: 20, oneWay: true, style: 'rafter' },

    { id: 'gf3-boss', x: 3640, y: F, w: W - 3640, h: 240, style: 'boss_floor' },
    { id: 'gf3-bp1', x: 3820, y: F - 125, w: 190, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf3-bp2', x: 4280, y: F - 125, w: 190, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf3-btop', x: 4030, y: F - 250, w: 230, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'goblin_skulker', x: 500, y: F - 64, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_skulker', x: 590, y: F - 64, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_archer', x: 690, y: F - 190, facing: -1, patrolRadius: 90, customHp: 1 },
    { type: 'goblin_shaman', x: 980, y: F - 340, facing: -1, patrolRadius: 140, customHp: 2 },
    { type: 'goblin_hornblower', x: 1210, y: F - 140, facing: -1, patrolRadius: 85, customHp: 2 },
    { type: 'goblin_jailer', x: 1440, y: F, facing: -1, patrolRadius: 120, customHp: 3 },
    { type: 'goblin_skulker', x: 2030, y: F - 85, facing: -1, patrolRadius: 110, customHp: 1 },
    { type: 'goblin_brute', x: 2150, y: F - 85, facing: -1, patrolRadius: 100, customHp: 4 },
    { type: 'goblin_archer', x: 2100, y: F - 230, facing: -1, patrolRadius: 110, customHp: 1 },
    { type: 'goblin_grunt', x: 2860, y: F - 64, facing: -1, patrolRadius: 140, customHp: 1 },
    { type: 'goblin_skulker', x: 2950, y: F - 64, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_jailer', x: 3060, y: F - 64, facing: -1, patrolRadius: 130, customHp: 3 },
    { type: 'goblin_hornblower', x: 3120, y: F - 245, facing: -1, patrolRadius: 90, customHp: 2 },
    { type: 'goblin_bomber', x: 3290, y: F - 64, facing: -1, patrolRadius: 110, customHp: 2 },
    { type: 'goblin_acolyte', x: 3420, y: F - 255, facing: -1, patrolRadius: 140, customHp: 2 },
    {
      type: 'boss_goblin_drillmaster',
      x: 4320,
      y: F,
      facing: -1,
      patrolRadius: 270,
      customName: 'Drillmaster Gnaw-Spine',
      customHp: 24,
      isBigBoss: false,
    },
  ];

  return {
    index: 2,
    roomNumber: 3,
    raidId: 'goblin_camp',
    environment: 'goblin_camp',
    name: 'Stage 3/5 · The Soot-Barracks & Flesh-Kennels',
    bossName: 'Drillmaster Gnaw-Spine',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 105,
    spawnY: F,
    bossZoneStartX: 3620,
    exitDoorX: W - 110,
    theme: GOBLIN_FORTRESS_THEMES[3],
    platforms,
    torches: [
      { x: 210, y: F - 105, phase: 0.2 },
      { x: 960, y: F - 165, phase: 1.5 },
      { x: 2100, y: F - 185, phase: 2.7 },
      { x: 3020, y: F - 165, phase: 1.1 },
      { x: 3900, y: F - 115, phase: 0.7 },
      { x: 4440, y: F - 115, phase: 2.4 },
    ],
    interactables: [
      { id: 'gf3-brz', kind: 'brazier', x: 220, y: F, label: 'Barracks Tar-Bowl (+2 MP)', used: false },
      { id: 'gf3-cage1', kind: 'captive_cage', x: 980, y: F - 285, label: 'Break Kennel Cage · Free Captive Villager', used: false },
      { id: 'gf3-shrine', kind: 'shrine', x: 2100, y: F - 230, label: 'Smoldering Forge Shrine (Ignite Weapon)', used: false },
      { id: 'gf3-altar', kind: 'upgrade_altar', x: 3020, y: F - 64, label: 'Barracks Bone-Totem (Choose 1 of 3)', used: false },
      { id: 'gf3-cage2', kind: 'captive_cage', x: 3120, y: F - 245, label: 'Unlock Iron Cage · Free Captive', used: false },
      { id: 'gf3-font', kind: 'fountain', x: 3540, y: F, label: 'Barracks Well (+2 HP / +2 MP)', used: false },
      { id: 'gf3-door', kind: 'exit_door', x: W - 110, y: F, label: 'Descend to Stage 4 · The Hanging Prisons', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'gf3-h1', x: 1380, y: F, w: 66, h: 96, kind: 'curtain' },
      { id: 'gf3-h2', x: 2660, y: F, w: 66, h: 96, kind: 'alcove' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };
}

function buildGoblinStage4(): StageDef {
  // Stage 4/5: The Hanging Prisons & Captive Vaults — Pitch-Dark Dungeon Cells, 3 Captive Cages, Jailers, Maw Acolytes & Warden Bone-Rattle!
  const W = 4780;
  const F = G_FLOOR;
  const H = G_HEIGHT;
  const platforms: Platform[] = [
    { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'palisade' },
    { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'palisade' },

    { id: 'gf4-base', x: 0, y: F, w: 3680, h: 240, style: 'stone' },

    { id: 'gf4-k1', x: 400, y: F - 64, w: 740, h: 64, style: 'stone' },
    { id: 'gf4-k2', x: 580, y: F - 128, w: 360, h: 64, style: 'stone' },
    { id: 'gf4-b1', x: 540, y: F - 255, w: 300, h: 20, oneWay: true, style: 'rafter' },

    { id: 'gf4-g1', x: 1460, y: F - 135, w: 250, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf4-g2', x: 1780, y: F - 255, w: 300, h: 20, oneWay: true, style: 'rafter' },
    { id: 'gf4-g3', x: 2140, y: F - 135, w: 250, h: 18, oneWay: true, style: 'timber' },

    { id: 'gf4-h1', x: 2580, y: F - 64, w: 940, h: 64, style: 'stone' },
    { id: 'gf4-h2', x: 2820, y: F - 190, w: 300, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf4-h3', x: 3180, y: F - 275, w: 280, h: 20, oneWay: true, style: 'rafter' },

    { id: 'gf4-boss', x: 3680, y: F, w: W - 3680, h: 240, style: 'boss_floor' },
    { id: 'gf4-bp1', x: 3860, y: F - 125, w: 195, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf4-bp2', x: 4320, y: F - 125, w: 195, h: 18, oneWay: true, style: 'timber' },
    { id: 'gf4-btop', x: 4070, y: F - 255, w: 240, h: 20, oneWay: true, style: 'rafter' },
  ];

  const spawns: EnemySpawn[] = [
    { type: 'goblin_grunt', x: 480, y: F - 64, facing: -1, patrolRadius: 130, customHp: 1 },
    { type: 'goblin_skulker', x: 560, y: F - 64, facing: -1, patrolRadius: 140, customHp: 1 },
    { type: 'goblin_hornblower', x: 690, y: F - 255, facing: -1, patrolRadius: 85, customHp: 2 },
    { type: 'goblin_jailer', x: 760, y: F - 128, facing: -1, patrolRadius: 120, customHp: 3 },
    { type: 'goblin_archer', x: 1020, y: F - 64, facing: -1, patrolRadius: 90, customHp: 1 },
    { type: 'goblin_jailer', x: 1580, y: F, facing: -1, patrolRadius: 140, customHp: 3 },
    { type: 'goblin_skulker', x: 1680, y: F, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_acolyte', x: 1940, y: F - 295, facing: -1, patrolRadius: 140, customHp: 2 },
    { type: 'goblin_acolyte', x: 2120, y: F - 270, facing: -1, patrolRadius: 140, customHp: 2 },
    { type: 'goblin_hornblower', x: 2260, y: F - 135, facing: -1, patrolRadius: 80, customHp: 2 },
    { type: 'goblin_grunt', x: 2680, y: F - 64, facing: -1, patrolRadius: 140, customHp: 1 },
    { type: 'goblin_skulker', x: 2780, y: F - 64, facing: -1, patrolRadius: 150, customHp: 1 },
    { type: 'goblin_jailer', x: 2940, y: F - 64, facing: -1, patrolRadius: 130, customHp: 3 },
    { type: 'goblin_brute', x: 3120, y: F - 64, facing: -1, patrolRadius: 130, customHp: 4 },
    { type: 'goblin_acolyte', x: 2980, y: F - 245, facing: -1, patrolRadius: 120, customHp: 2 },
    { type: 'goblin_hornblower', x: 3310, y: F - 275, facing: -1, patrolRadius: 85, customHp: 2 },
    {
      type: 'boss_goblin_warden',
      x: 4380,
      y: F,
      facing: -1,
      patrolRadius: 280,
      customName: 'Warden Bone-Rattle',
      customHp: 28,
      isBigBoss: false,
    },
  ];

  const stage: StageDef = {
    index: 3,
    roomNumber: 4,
    raidId: 'goblin_camp',
    environment: 'goblin_camp',
    name: 'Stage 4/5 · The Hanging Prisons & Captive Vaults',
    bossName: 'Warden Bone-Rattle',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 105,
    spawnY: F,
    bossZoneStartX: 3660,
    exitDoorX: W - 110,
    theme: GOBLIN_FORTRESS_THEMES[4],
    platforms,
    torches: [
      { x: 200, y: F - 105, phase: 0.4 },
      { x: 760, y: F - 220, phase: 1.7 },
      { x: 1920, y: F - 105, phase: 2.9 },
      { x: 2980, y: F - 175, phase: 1.1 },
      { x: 3940, y: F - 115, phase: 0.6 },
      { x: 4480, y: F - 115, phase: 2.8 },
    ],
    interactables: [
      { id: 'gf4-brz', kind: 'brazier', x: 220, y: F, label: 'Dungeon Brazier (+2 MP)', used: false },
      { id: 'gf4-cage1', kind: 'captive_cage', x: 760, y: F - 255, label: 'Break Hanging Prison Cage · Free Captive', used: false },
      { id: 'gf4-cage2', kind: 'captive_cage', x: 1580, y: F - 135, label: 'Unlock Cellblock Cage · Free Prisoner', used: false },
      { id: 'gf4-altar', kind: 'upgrade_altar', x: 1930, y: F - 255, label: 'Cursed Prison Idol (Choose 1 of 3)', used: false },
      { id: 'gf4-cage3', kind: 'captive_cage', x: 3320, y: F - 275, label: 'Break Deep Vault Cage · Free Captive Before the Ritual', used: false },
      { id: 'gf4-font', kind: 'fountain', x: 3560, y: F, label: 'Prison Cistern (+2 HP / +2 MP)', used: false },
      { id: 'gf4-door', kind: 'exit_door', x: W - 110, y: F, label: 'Uncover the Truth · The Old God Ritual Sanctum (Final Boss)', used: false, locked: true },
    ],
    hidingSpots: [
      { id: 'gf4-h1', x: 1260, y: F, w: 66, h: 96, kind: 'alcove' },
      { id: 'gf4-h2', x: 2480, y: F, w: 66, h: 96, kind: 'curtain' },
    ],
    createEnemies: (m = 1, f = 0) => buildEnemies(spawns, 1, m, f),
  };

  return withUndergroundPassage(stage, {
    idPrefix: 'gf4',
    startX: 1380,
    endX: 2340,
    grateInX: 1430,
    grateOutX: 2200,
    chestLabel: 'Confiscated Prisoner Belongings (+Potion & Shards)',
  });
}

function buildGoblinStage5(): StageDef {
  // Stage 5/5: Final Boss · The Old God's Ritual Sanctum — Very Dark Abyssal Chamber & High Shaman Malgrok with Reinforcements!
  const W = 2240;
  const F = G_FLOOR;
  const H = G_HEIGHT;
  return {
    index: 4,
    roomNumber: 5,
    raidId: 'goblin_camp',
    environment: 'goblin_camp',
    isBigBossRoom: true,
    name: "Final Boss · The Old God's Ritual Sanctum",
    bossName: 'High Shaman Malgrok · Herald of the Maw',
    worldWidth: W,
    worldHeight: H,
    floorY: F,
    spawnX: 105,
    spawnY: F,
    bossZoneStartX: 380,
    exitDoorX: W - 115,
    theme: GOBLIN_FORTRESS_THEMES[5],
    platforms: [
      { id: 'wall-left', x: -40, y: 0, w: 40, h: H, style: 'palisade' },
      { id: 'wall-right', x: W, y: 0, w: 40, h: H, style: 'palisade' },
      { id: 'g5-floor', x: 0, y: F, w: W, h: 240, style: 'boss_floor' },
      { id: 'g5-p1', x: 430, y: F - 125, w: 220, h: 18, oneWay: true, style: 'timber' },
      { id: 'g5-p2', x: 1590, y: F - 125, w: 220, h: 18, oneWay: true, style: 'timber' },
      { id: 'g5-mid', x: 960, y: F - 220, w: 320, h: 20, oneWay: true, style: 'rafter' },
      { id: 'g5-hi', x: 1000, y: F - 355, w: 240, h: 20, oneWay: true, style: 'rafter' },
    ],
    torches: [
      { x: 240, y: F - 115, phase: 0.4 },
      { x: 700, y: F - 115, phase: 1.6 },
      { x: 1120, y: F - 115, phase: 2.8 },
      { x: 1540, y: F - 115, phase: 1.1 },
      { x: 1960, y: F - 115, phase: 3.4 },
    ],
    interactables: [
      { id: 'g5-brz', kind: 'brazier', x: 185, y: F, label: 'Blood-Ritual Brazier (+2 MP)', used: false },
      { id: 'g5-cage', kind: 'captive_cage', x: 295, y: F, label: 'Free Last Captive Before the Altar', used: false },
      { id: 'g5-door', kind: 'exit_door', x: W - 115, y: F, label: 'Shatter the Macabre Rite & Escape the Fortress', used: false, locked: true },
    ],
    hidingSpots: [],
    createEnemies: (m = 1, f = 0) =>
      buildEnemies(
        [
          {
            type: 'boss_goblin_shaman',
            x: 1620,
            y: F - 140,
            facing: -1,
            patrolRadius: 520,
            customName: 'High Shaman Malgrok · Herald of the Maw',
            customHp: 38,
            isBigBoss: true,
            customScaleW: 78,
            customScaleH: 118,
          },
          { type: 'goblin_acolyte', x: 1220, y: F - 240, facing: -1, patrolRadius: 150, customHp: 2 },
          { type: 'goblin_skulker', x: 1380, y: F, facing: -1, patrolRadius: 180, customHp: 1 },
        ],
        0,
        m,
        f
      ),
  };
}

export const GOBLIN_RAID_ROOMS: StageDef[] = [
  buildGoblinStage1(),
  buildGoblinStage2(),
  buildGoblinStage3(),
  buildGoblinStage4(),
  buildGoblinStage5(),
];

export const RAID_ROOMS = NOCTURNE_RAID_ROOMS;
export const STAGES = NOCTURNE_RAID_ROOMS;

import {
  BARBARIC_RAID_ROOMS,
  CYBERPUNK_RAID_ROOMS,
  FROST_WARDENS_RAID_ROOMS,
  FROSTWARDEN_ABYSS_RAID_ROOMS,
  GHOST_PARADOX_RAID_ROOMS,
  NOBLE_MANSION_RAID_ROOMS,
  PIRATE_RAID_ROOMS,
  UNDERWATER_RAID_ROOMS,
} from './expandedRaids';
import {
  BRIMSTONE_RAID_ROOMS,
  ECLIPSE_GAUNTLET_ROOMS,
} from './extraRaids';
import { GOBLIN_RAID_ROOMS } from './goblinFortressStages';
import { SECRET_GOBLIN_FORTRESS_ROOMS } from './secretGoblinFortress/stages';
import { NECROPOLIS_RAID_ROOMS } from './necropolisStages';
import { NOCTURNE_RAID_ROOMS } from './nocturneCastleStages';
import {
  ALIEN_RAID_ROOMS,
  DRAGON_CRANE_RAID_ROOMS,
  DWARVEN_MINES_RAID_ROOMS,
  MUSHROOM_RAID_ROOMS,
  SAND_RAID_ROOMS,
} from './newRaids';
import { elaborateRaidRooms } from './roomArchitect';
import { RaidId, StageDef } from './types';

export const RAIDS_BY_ID: Record<RaidId, StageDef[]> = {
  nocturne_castle: NOCTURNE_RAID_ROOMS,
  goblin_camp: GOBLIN_RAID_ROOMS,
  weeping_necropolis: NECROPOLIS_RAID_ROOMS,
  brimstone_sanctum: BRIMSTONE_RAID_ROOMS,
  mushroom_kingdom: MUSHROOM_RAID_ROOMS,
  sand_fortress: SAND_RAID_ROOMS,
  alien_ship: ALIEN_RAID_ROOMS,
  dragon_crane: DRAGON_CRANE_RAID_ROOMS,
  dwarven_mines: DWARVEN_MINES_RAID_ROOMS,
  cyberpunk_city: CYBERPUNK_RAID_ROOMS,
  pirate_armada: PIRATE_RAID_ROOMS,
  ghost_paradox: GHOST_PARADOX_RAID_ROOMS,
  noble_mansion: NOBLE_MANSION_RAID_ROOMS,
  underwater_city: UNDERWATER_RAID_ROOMS,
  frost_wardens: elaborateRaidRooms('frost_wardens', 14, FROST_WARDENS_RAID_ROOMS),
  frostwarden_abyss: FROSTWARDEN_ABYSS_RAID_ROOMS,
  barbaric_nation: BARBARIC_RAID_ROOMS,
  secret_goblin_fortress: SECRET_GOBLIN_FORTRESS_ROOMS,
  eclipse_gauntlet: ECLIPSE_GAUNTLET_ROOMS,
};

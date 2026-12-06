/**
 * INFINITE TRASH TOWER · POOL REGISTRY (the one file to edit)
 *
 * Magaiver (Dec 6 2026): "The infinite trash tower will be a place in games where all old maps and
 * creaties wound be trow at random... so ti never lost a work of time and pklayer can experience new
 * things..." / "The Infinite Trash Tower throws every old map with procedure generation tiles and
 * enemyes. (deleted enemyes too or normal ones)".
 *
 * Magaiver (Dec 6 2026): "Create the base tower... with 1 map... them we can send map there later....
 * as we delete them."
 *
 * Nothing in here is erased. When a map, map version or creature is deleted from the main game,
 * ADD it here instead of throwing the code away:
 *
 *  - A deleted MAP or an OLD background version: add ONE line to TRASH_MAPS, e.g.
 *      { id: 'goblin_camp@old', label: 'Goblin Fortress · OLD art', source: 'old_bg', raidId: 'goblin_camp', forceOldBg: true, getRooms: () => GOBLIN_RAID_ROOMS },
 *    Its rooms give the tower their tiles (platform styles), background (raidId + environment) and
 *    normal creatures automatically.
 *  - A deleted CREATURE (keep its ENEMY_SPECS entry + renderer in the code): add one line to
 *    TRASH_DELETED_CREATURES, e.g. { type: 'boss_executioner', tier: 'miniboss', source: 'deleted' }.
 *  - Something that misbehaves inside the tower: put its map id / creature type in TRASH_EXCLUDE.
 *  - A background that lags as a floor background: put its raid id in TRASH_BG_EXCLUDE.
 */
import { NOCTURNE_RAID_ROOMS } from '../nocturneCastleStages';
import { ENEMY_SPECS } from '../level';
import type { EnemyType, RaidId, StageDef } from '../types';

export type TrashSource = 'map' | 'old_bg' | 'deleted';
export type TrashTier = 'minion' | 'miniboss' | 'boss';

export interface TrashMapEntry {
  id: string;
  label: string;
  source: TrashSource;
  /** Raid the rooms came from (keeps its background + elements). */
  raidId: RaidId;
  /** Draw the OLD background version of this raid (never the NEW art). */
  forceOldBg?: boolean;
  getRooms: () => StageDef[];
}

export interface TrashCreatureEntry {
  type: EnemyType;
  tier: TrashTier;
  source: 'normal' | 'deleted';
  /** Map the creature was found in (for the handout / debugging). */
  from?: string;
}

/**
 * THE MAP POOL · one line per map. Base tower = 1 map: Nocturne Castle, OLD art (main's art from
 * before the NEW room-1 background of PR #22).
 */
export const TRASH_MAPS: TrashMapEntry[] = [
  { id: 'nocturne_castle@old', label: 'Nocturne Castle · OLD art', source: 'old_bg', raidId: 'nocturne_castle', forceOldBg: true, getRooms: () => NOCTURNE_RAID_ROOMS },
];

/** Deleted creatures go here. Seeded with the two boss specs main still ships but no room spawns. */
export const TRASH_DELETED_CREATURES: TrashCreatureEntry[] = [
  { type: 'boss_goblin_behemoth', tier: 'miniboss', source: 'deleted', from: 'retired goblin boss' },
  { type: 'boss_executioner', tier: 'miniboss', source: 'deleted', from: 'retired crypt boss' },
];

/** Map ids, raid ids or creature types kept out of the tower (broken outside their home room). */
export const TRASH_EXCLUDE: string[] = [];

/**
 * Raids whose BACKGROUND is not used as a floor background (their tiles and creatures still are).
 * Note for later: main's Frost Warden art runs at ~35 ms/frame on the headless test box even in its
 * own raid, so add 'frost_wardens' here if it is ever sent to the tower before that art is optimised.
 */
export const TRASH_BG_EXCLUDE: string[] = [];

let mapCache: TrashMapEntry[] | null = null;
let creatureCache: TrashCreatureEntry[] | null = null;

export function getTrashMapPool(): TrashMapEntry[] {
  if (mapCache) return mapCache;
  mapCache = TRASH_MAPS.filter((m) => !TRASH_EXCLUDE.includes(m.id) && !TRASH_EXCLUDE.includes(m.raidId));
  return mapCache;
}

/** All rooms (camp excluded) from every pool map, tagged with their map entry. */
export function getTrashRooms(): Array<{ map: TrashMapEntry; room: StageDef }> {
  const out: Array<{ map: TrashMapEntry; room: StageDef }> = [];
  for (const map of getTrashMapPool()) {
    for (const room of map.getRooms()) {
      if (!room.isCamp) out.push({ map, room });
    }
  }
  return out;
}

export function getTrashCreaturePool(): TrashCreatureEntry[] {
  if (creatureCache) return creatureCache;
  const byType = new Map<string, TrashCreatureEntry>();
  for (const { map, room } of getTrashRooms()) {
    let foes: ReturnType<StageDef['createEnemies']> = [];
    try {
      foes = room.createEnemies(1, 0);
    } catch {
      continue;
    }
    for (const e of foes) {
      if (byType.has(e.type) || e.summoned) continue;
      const spec = ENEMY_SPECS[e.type];
      if (!spec) continue;
      const tier: TrashTier =
        e.isBigBoss || spec.isBigBoss || (room.isBigBossRoom && e.isBoss) ? 'boss' : e.isBoss ? 'miniboss' : 'minion';
      byType.set(e.type, { type: e.type, tier, source: 'normal', from: map.id });
    }
  }
  for (const d of TRASH_DELETED_CREATURES) byType.set(d.type, d);
  creatureCache = [...byType.values()].filter((c) => !TRASH_EXCLUDE.includes(c.type) && ENEMY_SPECS[c.type]);
  return creatureCache;
}

export function getTrashCreatures(tier: TrashTier): TrashCreatureEntry[] {
  return getTrashCreaturePool().filter((c) => c.tier === tier);
}

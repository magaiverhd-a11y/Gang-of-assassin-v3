/**
 * INFINITE TRASH TOWER · POOL REGISTRY (the one file to edit)
 *
 * Magaiver (Dec 6 2026): "The infinite trash tower will be a place in games where all old maps and
 * creaties wound be trow at random... so ti never lost a work of time and pklayer can experience new
 * things..." / "The Infinite Trash Tower throws every old map with procedure generation tiles and
 * enemyes. (deleted enemyes too or normal ones)".
 *
 * Nothing in here is erased. When a map, map version or creature is deleted from the main game,
 * ADD it to the lists below instead of throwing the code away:
 *
 *  - A deleted / replaced MAP (or an OLD background version):
 *      push { id, label, source: 'deleted', getRooms: () => OLD_ROOMS_ARRAY } into TRASH_DELETED_MAPS.
 *      The rooms keep their own platforms (tiles), backgrounds (raidId + environment) and enemies.
 *  - A deleted CREATURE (its ENEMY_SPECS entry + renderer stay in the code):
 *      push { type, tier, source: 'deleted' } into TRASH_DELETED_CREATURES.
 *  - Something that misbehaves inside the tower: put its id/type in TRASH_EXCLUDE.
 *
 *  - A background that lags or breaks as a floor background: put its raid id in TRASH_BG_EXCLUDE.
 *
 * Every map still playable from map selection is seeded automatically from RAIDS_BY_ID (main's art,
 * i.e. the OLD background versions once a NEW version lands), and every creature that appears in
 * any of those rooms is seeded automatically too.
 */
import { RAIDS_BY_ID } from '../raids';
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
  getRooms: () => StageDef[];
}

export interface TrashCreatureEntry {
  type: EnemyType;
  tier: TrashTier;
  source: 'normal' | 'deleted';
  /** Map the creature was found in (for the handout / debugging). */
  from?: string;
}

/** Deleted maps or retired map versions go here (none yet). */
export const TRASH_DELETED_MAPS: TrashMapEntry[] = [];

/** Deleted creatures go here. Seeded with the two boss specs main still ships but no room spawns. */
export const TRASH_DELETED_CREATURES: TrashCreatureEntry[] = [
  { type: 'boss_goblin_behemoth', tier: 'miniboss', source: 'deleted', from: 'retired goblin boss' },
  { type: 'boss_executioner', tier: 'miniboss', source: 'deleted', from: 'retired crypt boss' },
];

/** Map ids, raid ids or creature types kept out of the tower (broken outside their home room). */
export const TRASH_EXCLUDE: string[] = [];

/**
 * Raids whose BACKGROUND is not used as a floor background (their tiles and creatures still are).
 * frost_wardens: main's Frost Warden art runs at ~35 ms/frame on the test box even in its own raid,
 * so it would make tower floors laggy. Remove it from this list once that art is optimised.
 */
export const TRASH_BG_EXCLUDE: string[] = ['frost_wardens'];

/** Background version label for raids seeded from main. Main's art = OLD once a NEW version merges. */
const MAIN_ART_LABEL = 'main art (OLD version)';

let mapCache: TrashMapEntry[] | null = null;
let creatureCache: TrashCreatureEntry[] | null = null;

export function getTrashMapPool(): TrashMapEntry[] {
  if (mapCache) return mapCache;
  const seeded: TrashMapEntry[] = (Object.keys(RAIDS_BY_ID) as RaidId[]).map((raidId) => ({
    id: `${raidId}@main`,
    label: `${raidId} · ${MAIN_ART_LABEL}`,
    source: 'old_bg',
    raidId,
    getRooms: () => RAIDS_BY_ID[raidId],
  }));
  mapCache = [...seeded, ...TRASH_DELETED_MAPS].filter(
    (m) => !TRASH_EXCLUDE.includes(m.id) && !TRASH_EXCLUDE.includes(m.raidId)
  );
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

// Raids that ship as one map-selection entry with an Old/New version switch (Magaiver, Dec 6 2026).
// Frostwarden: NEW = Frostwarden Citadel ('frost_wardens', reworked: v9 art, v12 layout, new enemies),
//              OLD = Frostwarden Spire · Glacial Abyss ('frostwarden_abyss', expanded vertical keeps, own bosses).
// Both raid ids stay fully valid internally (rooms, enemies, bosses, charms, lore); only the entry is shared.
// The choice is stored with the shared bgVersionChoice module under goa.bgVersion.<family id>.
import type { RaidId } from './types';
import { getEffectiveBgVersion } from './bgVersionChoice';

export const RAID_VERSION_FAMILIES: Record<string, { new: RaidId; old: RaidId }> = {
  frost_wardens: { new: 'frost_wardens', old: 'frostwarden_abyss' },
};

/** The id shown on map selection for this raid (frostwarden_abyss -> frost_wardens). */
export function raidFamilyId(id: string): string {
  for (const [family, v] of Object.entries(RAID_VERSION_FAMILIES)) {
    if (id === family || id === v.new || id === v.old) return family;
  }
  return id;
}

export function isVersionedRaid(id: string): boolean {
  return raidFamilyId(id) in RAID_VERSION_FAMILIES;
}

/** The raid id to actually play for a map-selection entry, following the Old/New choice. */
export function resolveRaidVersion<T extends string>(id: T): RaidId | T {
  const fam = RAID_VERSION_FAMILIES[raidFamilyId(id)];
  if (!fam) return id;
  return getEffectiveBgVersion(raidFamilyId(id)) === 'old' ? fam.old : fam.new;
}

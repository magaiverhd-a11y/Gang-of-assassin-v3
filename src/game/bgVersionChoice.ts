// Shared "Background: NEW / OLD" choice per raid (Magaiver, Dec 6 2026).
// Stored in localStorage under goa.bgVersion.<raidId>; default 'new'.
// Stage bridges read getBgVersion(raidId); their own URL flags (e.g. ?ncbgOld) still override for that session.
export type BgVersion = 'new' | 'old';

const KEY = (raidId: string) => `goa.bgVersion.${raidId}`;

export function getBgVersion(raidId: string): BgVersion {
  try {
    return window.localStorage.getItem(KEY(raidId)) === 'old' ? 'old' : 'new';
  } catch {
    return 'new';
  }
}

export function setBgVersion(raidId: string, v: BgVersion): void {
  try {
    window.localStorage.setItem(KEY(raidId), v);
  } catch {
    /* storage unavailable: keep the default */
  }
}

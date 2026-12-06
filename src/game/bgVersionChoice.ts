// Shared "Background: NEW / OLD" choice per raid (Magaiver, Dec 6 2026).
// Stored in localStorage under goa.bgVersion.<raidId>; default 'new'.
// Stage bridges read getEffectiveBgVersion(raidId). URL flags (?ncbgOld / ?ncbgNew, or ?bg=old|new)
// override the stored choice for the session until the player picks a version
// (selection-screen toggle or in-game button).
export type BgVersion = 'new' | 'old';

const KEY = (raidId: string) => `goa.bgVersion.${raidId}`;

/** Raids that have a new background to compare against the old one. Add a raid here when its NEW art ships. */
export const BG_VERSION_RAIDS: readonly string[] = ['nocturne_castle', 'alien_ship', 'brimstone_sanctum'];

type Listener = (raidId: string, v: BgVersion) => void;
const listeners = new Set<Listener>();

let urlForce: BgVersion | null = null;
let urlForceActive = false;

if (typeof window !== 'undefined') {
  try {
    const q = new URLSearchParams(window.location.search);
    // ?ncbgOld / ?ncbgNew (shared) and ?bg=old|new (same session override, all listed raids)
    const bg = q.get('bg');
    urlForce = q.has('ncbgOld') ? 'old' : q.has('ncbgNew') ? 'new' : bg === 'old' || bg === 'new' ? bg : null;
    urlForceActive = urlForce !== null;
  } catch {
    urlForce = null;
    urlForceActive = false;
  }
}

export function getBgVersion(raidId: string): BgVersion {
  try {
    return window.localStorage.getItem(KEY(raidId)) === 'old' ? 'old' : 'new';
  } catch {
    return 'new';
  }
}

/** Stored choice, or the session URL override if the player has not picked a version yet. */
export function getEffectiveBgVersion(raidId: string): BgVersion {
  if (urlForceActive && urlForce) return urlForce;
  return getBgVersion(raidId);
}

export function setBgVersion(raidId: string, v: BgVersion): void {
  try {
    window.localStorage.setItem(KEY(raidId), v);
  } catch {
    /* storage unavailable: keep going so the live swap still happens */
  }
  // A deliberate pick (toggle or in-game button) wins over the URL flag for the rest of the session.
  urlForceActive = false;
  for (const fn of listeners) fn(raidId, v);
}

export function subscribeBgVersion(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

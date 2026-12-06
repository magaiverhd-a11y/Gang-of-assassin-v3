// Old/New background choice per raid (shared design for every stage branch).
// Stored in localStorage as goa.bgVersion.<raidId>; default 'new'. The map-select screen shows the toggle.
// A raid's bridge asks getBgVersion(raidId): 'old' means the game's old art, exactly as main draws it.
export type BgVersion = 'new' | 'old';

const KEY_PREFIX = 'goa.bgVersion.';
const cache = new Map<string, BgVersion>();
const listeners = new Set<() => void>();

function readStored(raidId: string): BgVersion {
  try {
    return globalThis.localStorage?.getItem(KEY_PREFIX + raidId) === 'old' ? 'old' : 'new';
  } catch {
    return 'new';
  }
}

export function getBgVersion(raidId: string): BgVersion {
  let v = cache.get(raidId);
  if (!v) {
    v = readStored(raidId);
    cache.set(raidId, v);
  }
  return v;
}

export function setBgVersion(raidId: string, v: BgVersion): void {
  cache.set(raidId, v);
  try {
    globalThis.localStorage?.setItem(KEY_PREFIX + raidId, v);
  } catch {
    /* private mode: keep the in-memory choice for this session */
  }
  listeners.forEach((fn) => fn());
}

/** For React: re-render when a choice changes. Returns an unsubscribe function. */
export function subscribeBgVersion(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** Raids that have a reworked background and show the Old/New choice. Other branches add their raid id here. */
export const BG_VERSION_RAIDS: ReadonlySet<string> = new Set(['alien_ship']);

export function hasBgVersionChoice(raidId: string): boolean {
  return BG_VERSION_RAIDS.has(raidId);
}

/** Flip NEW <-> OLD and persist. Returns the new value. */
export function toggleBgVersion(raidId: string): BgVersion {
  const next: BgVersion = getBgVersion(raidId) === 'new' ? 'old' : 'new';
  setBgVersion(raidId, next);
  return next;
}

// Shared "Background: NEW / OLD" choice per raid (Magaiver, Dec 6 2026): lets the player try the new
// stage background against the old art from the map/raid selection screen before deciding.
// Stored in localStorage under `goa.bgVersion.<raidId>`, default 'new'. A stage's own URL flag
// (for example ?minesBg=0) still overrides this for that session; that check lives in the stage bridge.
export type BgVersion = 'new' | 'old';

/** Raids that have a new background on test. Each stage branch adds its own raid id here. */
export const BG_VERSION_RAIDS: readonly string[] = ['dwarven_mines'];

const KEY = (raidId: string) => `goa.bgVersion.${raidId}`;
const cache = new Map<string, BgVersion>();
const listeners = new Set<(raidId: string, v: BgVersion) => void>();

/** Subscribe to changes (selection-screen toggle and in-game button stay in sync). Returns an unsubscribe. */
export function onBgVersionChange(fn: (raidId: string, v: BgVersion) => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function getBgVersion(raidId: string): BgVersion {
  const hit = cache.get(raidId);
  if (hit) return hit;
  let v: BgVersion = 'new';
  try {
    if (typeof window !== 'undefined' && window.localStorage?.getItem(KEY(raidId)) === 'old') v = 'old';
  } catch {
    // storage blocked (private mode, file://): keep the default
  }
  cache.set(raidId, v);
  return v;
}

export function setBgVersion(raidId: string, v: BgVersion): void {
  cache.set(raidId, v);
  try {
    if (typeof window !== 'undefined') window.localStorage?.setItem(KEY(raidId), v);
  } catch {
    // storage blocked: the choice still holds for this session
  }
  for (const fn of listeners) fn(raidId, v);
}

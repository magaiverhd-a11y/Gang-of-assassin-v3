// Shared "Background: NEW / OLD" choice (Magaiver, Dec 6 2026): lets the player pick, per stage, between the
// new in-game background and the game's old art, from the raid selection screen.
// Storage: localStorage key `goa.bgVersion.<raidId>`, default 'new'.
// URL flags override the stored choice for the session (nothing is written):
//   ?bg=old | ?bg=new                    every stage
//   ?bg_<raidId>=old | new               one stage, e.g. ?bg_weeping_necropolis=old
export type BgVersion = 'new' | 'old';

const KEY_PREFIX = 'goa.bgVersion.';

/** Stages that have a new background to choose against. Each stage branch adds its raid id here. */
export const BG_VERSION_RAIDS: readonly string[] = ['weeping_necropolis'];

export function hasBgVersionChoice(raidId: string): boolean {
  return BG_VERSION_RAIDS.includes(raidId);
}

function urlOverride(raidId: string): BgVersion | null {
  if (typeof window === 'undefined') return null;
  try {
    const qs = new URLSearchParams(window.location.search);
    const v = qs.get('bg_' + raidId) ?? qs.get('bg');
    return v === 'old' || v === 'new' ? v : null;
  } catch {
    return null;
  }
}

const cache = new Map<string, BgVersion>();

export function getBgVersion(raidId: string): BgVersion {
  const forced = urlOverride(raidId);
  if (forced) return forced;
  const hit = cache.get(raidId);
  if (hit) return hit;
  let v: BgVersion = 'new';
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem(KEY_PREFIX + raidId) === 'old') v = 'old';
  } catch {
    /* storage blocked: keep the default */
  }
  cache.set(raidId, v);
  return v;
}

export function setBgVersion(raidId: string, v: BgVersion): void {
  cache.set(raidId, v);
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(KEY_PREFIX + raidId, v);
  } catch {
    /* storage blocked: the choice still holds for this session */
  }
}

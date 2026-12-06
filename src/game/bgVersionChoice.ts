// Shared "Background: NEW / OLD" choice per raid (Magaiver, Dec 6 2026): lets the player pick the new
// stage background or the game's old art from the raid selection screen, to compare before deciding.
// Storage: localStorage key `goa.bgVersion.<raidId>`, default 'new'.
// URL flags override the stored choice for this session: ?bg=old|new (all raids) or ?bg_<raidId>=old|new.
export type BgVersion = 'new' | 'old';

/** Raids that offer the NEW / OLD background choice (selection-screen toggle + in-game HUD button). */
export const BG_VERSION_RAIDS: string[] = ['brimstone_sanctum'];

let stamp = 0;
/** Bumps on every setBgVersion, so renderers can swap the background live without polling storage. */
export function getBgVersionStamp(): number {
  return stamp;
}
const sessionChoice: Record<string, BgVersion> = {};

const KEY = (raidId: string) => `goa.bgVersion.${raidId}`;

function urlOverride(raidId: string): BgVersion | null {
  if (typeof window === 'undefined') return null;
  try {
    const p = new URLSearchParams(window.location.search);
    const v = p.get(`bg_${raidId}`) ?? p.get('bg');
    return v === 'old' || v === 'new' ? v : null;
  } catch {
    return null;
  }
}

export function getBgVersion(raidId: string): BgVersion {
  if (sessionChoice[raidId]) return sessionChoice[raidId]; // a click this session beats the URL flag
  const o = urlOverride(raidId);
  if (o) return o;
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(KEY(raidId)) === 'old' ? 'old' : 'new';
  } catch {
    return 'new';
  }
}

export function setBgVersion(raidId: string, v: BgVersion): void {
  sessionChoice[raidId] = v;
  stamp++;
  try {
    localStorage.setItem(KEY(raidId), v);
  } catch {
    /* storage blocked: choice lasts only for this page */
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('goa-bg-version', { detail: { raidId, v } }));
}

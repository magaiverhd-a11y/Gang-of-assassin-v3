// Shared "Background: NEW / OLD" choice per raid (Magaiver, Dec 6 2026): lets the player pick the new
// stage background or the game's old art from the raid selection screen, to compare before deciding.
// Storage: localStorage key `goa.bgVersion.<raidId>`, default 'new'.
// URL flags override the stored choice for this session: ?bg=old|new (all raids) or ?bg_<raidId>=old|new.
export type BgVersion = 'new' | 'old';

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
  const o = urlOverride(raidId);
  if (o) return o;
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(KEY(raidId)) === 'old' ? 'old' : 'new';
  } catch {
    return 'new';
  }
}

export function setBgVersion(raidId: string, v: BgVersion): void {
  try {
    localStorage.setItem(KEY(raidId), v);
  } catch {
    /* storage blocked: choice lasts only for this page */
  }
}

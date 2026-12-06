// TEST flag only: ?necroRoom=N (1-5) lands the next Weeping Necropolis raid start in room N instead of room 1,
// so each reworked room can be checked straight away. Consumed once; without the flag nothing changes.
let used = false;

export function necroTestRoomRedirect(raidId: string | undefined, index: number, firstRoomRaid?: string): number {
  if (used || raidId !== 'weeping_necropolis' || firstRoomRaid !== 'weeping_necropolis' || index !== 0 || typeof window === 'undefined') return index;
  let n = 0;
  try {
    n = parseInt(new URLSearchParams(window.location.search).get('necroRoom') ?? '', 10);
  } catch {
    return index;
  }
  if (!(n >= 1 && n <= 5)) return index;
  used = true;
  return n - 1;
}

/** Infinite Trash Tower · unlock flag, best floor and the per-run floor list. */
import { generateTrashFloor, type TrashFloorStage } from './trashTowerGen';

const BEATEN_KEY = 'goa.gameBeaten';
const BEST_KEY = 'goa.trashTower.bestFloor';

function storageGet(key: string): string | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}
function storageSet(key: string, v: string): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, v);
  } catch {
    /* ignore */
  }
}
function urlParams(): URLSearchParams | null {
  return typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
}

/** Set when the player beats the game (clears the Eclipse End Gauntlet). Saved on this device. */
export function markGameBeaten(): void {
  storageSet(BEATEN_KEY, '1');
}
export function isGameBeaten(): boolean {
  return storageGet(BEATEN_KEY) === '1';
}

/** Test unlock: ?trashTower=1 in the URL, or a test build made with VITE_TRASH_TOWER_UNLOCK=1. */
export function isTrashTowerTestUnlock(): boolean {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  if (env?.VITE_TRASH_TOWER_UNLOCK === '1') return true;
  const p = urlParams();
  return Boolean(p && p.has('trashTower') && p.get('trashTower') !== '0');
}

export function isTrashTowerUnlocked(): boolean {
  return isGameBeaten() || isTrashTowerTestUnlock();
}

/** Optional test start floor: ?trashFloor=5 (only honoured while the tower is unlocked). */
export function getTrashStartFloor(): number {
  const p = urlParams();
  const n = Math.floor(Number(p?.get('trashFloor') ?? '1'));
  return Number.isFinite(n) && n >= 1 ? Math.min(n, 999) : 1;
}

export function getTrashBestFloor(): number {
  return Math.max(0, Math.floor(Number(storageGet(BEST_KEY) ?? '0')) || 0);
}
export function noteTrashFloorReached(floor: number): number {
  const best = Math.max(getTrashBestFloor(), floor);
  storageSet(BEST_KEY, String(best));
  return best;
}

export interface TrashTowerRun {
  seed: number;
  startFloor: number;
  /** floors[i] is floor (i + 1). */
  floors: TrashFloorStage[];
  best: number;
}

export function createTrashRun(startFloor = 1, seed = Math.floor(Math.random() * 1e9)): TrashTowerRun {
  const run: TrashTowerRun = { seed, startFloor, floors: [], best: getTrashBestFloor() };
  ensureTrashFloors(run, startFloor + 1);
  return run;
}

/** Make sure floors up to `count` exist (the tower is endless; floors are made on the way up). */
export function ensureTrashFloors(run: TrashTowerRun, count: number): void {
  while (run.floors.length < count) {
    run.floors.push(generateTrashFloor(run.floors.length + 1, run.seed));
  }
}

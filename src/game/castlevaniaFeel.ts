import { TuningConfig } from './types';

/**
 * Castlevania feel is always on: every stage, every hero, and camp.
 * The camera stays the real Original camera. A far toggle only changes zoom.
 */
export const CV_TEST_RAID_ID = 'nocturne_castle';
export const CV_TEST_ROOM_NUMBER = 1;

/** Desktop Original zoom. The live tuning zoom is what each device actually uses. */
export const CV_ORIGINAL_ZOOM = 1.08;
export const CV_HERO_SCALE = 1.35;
export const CV_ENEMY_SCALE = 1.35;

/**
 * Extra draw/hitbox size on top of enemyScale. Nocturne Castle stage 1 only.
 * Other stages stay at enemyScale 1.35. Night Bat and Baron Bloodfang stay at 1.
 */
export const CV_STAGE1_ENEMY_SIZE: Record<string, number> = {
  ghoul: 1.22,
  skeleton: 1.2,
  blood_acolyte: 1.16,
  crimson_bride: 1.14,
  stone_sentinel: 1.26,
  knight: 1.14,
  bat: 1,
  boss_vampire_duelist: 1,
};
export const CV_JUMP_FORCE = 504;
export const CV_GRAVITY = 1150;
export const CV_AIR_DRAG = 95;
export const CV_SPEED_MULT = 0.7;
export const CV_HIT_STUN_MS = 400;
/** 50 frames at 60 Hz. */
export const CV_INVULN_SEC = 50 / 60;
/** Katana phases at 60 Hz: 4 startup / 9 active / 23 recovery. */
export const CV_KATANA_STARTUP_SEC = 4 / 60;
export const CV_KATANA_ACTIVE_SEC = 9 / 60;
export const CV_KATANA_RECOVERY_SEC = 23 / 60;
/** Tuning-space range. The hitbox still multiplies by playerScale, same as attackRange. */
export const CV_KATANA_ATTACK_RANGE = 60;
/** Vampire Hunter whip uses the same phase lengths. Reach stays the normal whip range. */
export const CV_WHIP_STARTUP_SEC = CV_KATANA_STARTUP_SEC;
export const CV_WHIP_ACTIVE_SEC = CV_KATANA_ACTIVE_SEC;
export const CV_WHIP_RECOVERY_SEC = CV_KATANA_RECOVERY_SEC;

/**
 * Far view shows this much more world height (and width) than the live Original zoom.
 * Desktop: 1.08 / 1.3 = 0.830769. 30% is inside the 25–35% range.
 */
export const CV_FAR_VIEW_MULT = 1.3;
/** Keeps a very small tuned zoom from collapsing the view. Desktop far zoom is above this. */
const FAR_ZOOM_MIN = 0.35;

const STORAGE_KEY = 'nocturne-castle.castlevania-camera.v4';

function readFar(): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    return localStorage.getItem(STORAGE_KEY) === 'far';
  } catch {
    return false;
  }
}

let cameraFar = readFar();
/** The loop sets this every frame. Feel is always on, so it stays true. */
let frameActive = true;
/** Extra Stage 1 body sizes. Off everywhere else, including camp. */
let stage1Sizes = false;

export function cameraDistanceFar(): boolean {
  return cameraFar;
}

export function setCameraDistanceFar(far: boolean): void {
  cameraFar = far;
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, far ? 'far' : 'normal');
  } catch {
    // private mode / full storage — the in-memory choice still applies this session
  }
}

export function setCastlevaniaFrameActive(active: boolean): void {
  frameActive = active;
}

export function castlevaniaFrameActive(): boolean {
  return frameActive;
}

export function setCastlevaniaStage1Sizes(on: boolean): void {
  stage1Sizes = on;
}

/** Nocturne Castle room 1 only. Camp and every other stage stay at the shared 1.35 scale. */
export function nocturneStage1EnemyScale(
  raidId: string | undefined,
  stage: { roomNumber?: number; isCamp?: boolean } | null | undefined
): boolean {
  if (!stage || stage.isCamp) return false;
  if (raidId !== CV_TEST_RAID_ID) return false;
  return stage.roomNumber === CV_TEST_ROOM_NUMBER;
}

/** Feel is always on, including camp and every raid. */
export function castlevaniaAppliesTo(
  _raidId?: string,
  _stage?: { roomNumber?: number; isCamp?: boolean } | null
): boolean {
  return true;
}

const nativeEnemySize = new WeakMap<object, { w: number; h: number }>();

/** Stage 1 extras only. Other stages restore the spawned size and keep enemyScale 1.35. */
export function syncCastlevaniaEnemySizes(enemies: { type: string; baseW: number; baseH: number }[]): void {
  for (const enemy of enemies) {
    let native = nativeEnemySize.get(enemy);
    if (!native) {
      native = { w: enemy.baseW, h: enemy.baseH };
      nativeEnemySize.set(enemy, native);
    }
    const mul = stage1Sizes ? (CV_STAGE1_ENEMY_SIZE[enemy.type] ?? 1) : 1;
    enemy.baseW = native.w * mul;
    enemy.baseH = native.h * mul;
  }
}

/**
 * Castlevania movement and scale on top of the live tuning.
 * Camera offset, deadzone, smoothing, shake, hit-stop, and slow-motion stay as Original.
 * Far only divides zoom so the view is 30% taller.
 */
export function applyCastlevaniaTuning(base: TuningConfig, _viewportH: number): TuningConfig {
  if (!frameActive) return base;
  const zoom = cameraFar ? Math.max(FAR_ZOOM_MIN, base.zoom / CV_FAR_VIEW_MULT) : base.zoom;
  return {
    ...base,
    zoom,
    playerScale: CV_HERO_SCALE,
    enemyScale: CV_ENEMY_SCALE,
    jumpForce: CV_JUMP_FORCE,
    gravity: CV_GRAVITY,
    airDrag: CV_AIR_DRAG,
    playerSpeedMult: CV_SPEED_MULT,
    playerHitStunMs: CV_HIT_STUN_MS,
    playerInvulnSec: CV_INVULN_SEC,
  };
}

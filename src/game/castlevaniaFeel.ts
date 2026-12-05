import { TuningConfig } from './types';

/**
 * TEST feel toggle. Original mode never reads these overrides.
 * Castlevania values apply only on Nocturne Castle stage 1 (roomNumber 1).
 * Every other stage keeps the tuning object the game already had.
 */
export const CV_TEST_RAID_ID = 'nocturne_castle';
export const CV_TEST_ROOM_NUMBER = 1;
export const CV_TEST_STAGE_LABEL = 'Nocturne Castle · Stage 1/5 · Moonlit Gatehouse & Ramparts';

/**
 * Vampire Hunter is the calibration hero (baseH 52, jumpMult 1.0, same body as the v1 ronin note).
 * v1 close shows 351 world px of height: viewportH / 351.
 * Original zoom is the untouched default, 1.08.
 */
export const CV_ZOOM_DIVISOR = 351;
export const CV_ORIGINAL_ZOOM = 1.08;
export const CV_HERO_SCALE = 1.35;
export const CV_ENEMY_SCALE = 1.35;

export type CastlevaniaCameraPreset = 'original' | 'midFar' | 'mid' | 'midClose' | 'v1Close';

/** Blend of visible world height from Original (0) to v1 close (1). Mid is halfway. */
export const CV_CAMERA_BLEND: Record<CastlevaniaCameraPreset, number> = {
  original: 0,
  midFar: 0.25,
  mid: 0.5,
  midClose: 0.75,
  v1Close: 1,
};

export const CV_CAMERA_PRESETS: { id: CastlevaniaCameraPreset; label: string }[] = [
  { id: 'original', label: 'Original' },
  { id: 'midFar', label: 'Mid-far' },
  { id: 'mid', label: 'Mid' },
  { id: 'midClose', label: 'Mid-close' },
  { id: 'v1Close', label: 'v1 close' },
];

/** Real Original-mode camera is the default. v2 defaulted to Mid and labeled a tighter camera "Original". */
export const CV_CAMERA_DEFAULT: CastlevaniaCameraPreset = 'original';

/**
 * Extra draw/hitbox size on top of enemyScale, Stage 1 Castlevania only.
 * Hero rendered height is 52 × 1.35 = 70.2. Humanoids land at or above that.
 * Night Bat and Baron Bloodfang stay at 1 (no extra).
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
/** v2 Castlevania framing. Every preset except Original uses these. */
export const CV_CAMERA_OFFSET_Y = -70;
export const CV_CAMERA_DEADZONE_X = 20;
export const CV_CAMERA_SMOOTHING = 0.4;
export const CV_HIT_STUN_MS = 400;
/** 50 frames at 60 Hz. */
export const CV_INVULN_SEC = 50 / 60;
/** Katana phases at 60 Hz: 4 startup / 9 active / 23 recovery. Ronin keeps these. */
export const CV_KATANA_STARTUP_SEC = 4 / 60;
export const CV_KATANA_ACTIVE_SEC = 9 / 60;
export const CV_KATANA_RECOVERY_SEC = 23 / 60;
/** Tuning-space range. The hitbox still multiplies by playerScale, same as attackRange. */
export const CV_KATANA_ATTACK_RANGE = 60;
/** Vampire Hunter whip uses the same phase lengths. Reach stays the normal whip range. */
export const CV_WHIP_STARTUP_SEC = CV_KATANA_STARTUP_SEC;
export const CV_WHIP_ACTIVE_SEC = CV_KATANA_ACTIVE_SEC;
export const CV_WHIP_RECOVERY_SEC = CV_KATANA_RECOVERY_SEC;

export type CastlevaniaFeelMode = 'original' | 'castlevania';

export interface CastlevaniaFeelState {
  mode: CastlevaniaFeelMode;
  hitStop: boolean;
  screenShake: boolean;
  hurtBlink: boolean;
  camera: CastlevaniaCameraPreset;
}

export const DEFAULT_CASTLEVANIA_FEEL: CastlevaniaFeelState = {
  mode: 'original',
  hitStop: false,
  screenShake: false,
  hurtBlink: false,
  camera: CV_CAMERA_DEFAULT,
};

/** v3 key so a saved v2 choice (camera Mid) does not override the Original default. */
const STORAGE_KEY = 'nocturne-castle.castlevania-feel.v3';

function sanitizeCamera(raw: unknown): CastlevaniaCameraPreset {
  if (raw === 'original' || raw === 'midFar' || raw === 'mid' || raw === 'midClose' || raw === 'v1Close') {
    return raw;
  }
  return CV_CAMERA_DEFAULT;
}

function sanitize(raw: unknown): CastlevaniaFeelState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_CASTLEVANIA_FEEL };
  const o = raw as Partial<CastlevaniaFeelState>;
  return {
    mode: o.mode === 'castlevania' ? 'castlevania' : 'original',
    hitStop: o.hitStop === true,
    screenShake: o.screenShake === true,
    hurtBlink: o.hurtBlink === true,
    camera: sanitizeCamera(o.camera),
  };
}

function readStored(): CastlevaniaFeelState {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_CASTLEVANIA_FEEL };
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CASTLEVANIA_FEEL };
    return sanitize(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_CASTLEVANIA_FEEL };
  }
}

let state: CastlevaniaFeelState = readStored();
/** True only for the frame whose stage is the test stage and mode is Castlevania. */
let frameActive = false;

export function getCastlevaniaFeel(): CastlevaniaFeelState {
  return state;
}

export function setCastlevaniaFeel(next: CastlevaniaFeelState): void {
  state = sanitize(next);
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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

export function castlevaniaHitstopSuppressed(): boolean {
  return frameActive && !state.hitStop;
}

export function castlevaniaHurtBlinkSuppressed(): boolean {
  return frameActive && !state.hurtBlink;
}

export function castlevaniaAppliesTo(
  raidId: string | undefined,
  stage: { roomNumber?: number; isCamp?: boolean } | null | undefined
): boolean {
  if (state.mode !== 'castlevania') return false;
  if (!stage || stage.isCamp) return false;
  if (raidId !== CV_TEST_RAID_ID) return false;
  return stage.roomNumber === CV_TEST_ROOM_NUMBER;
}

/**
 * Zoom for Mid-far, Mid, Mid-close, and v1 close.
 * Visible world height blends from the untouched 1.08 view to v1's 351px height.
 * The Original preset does not use this. It keeps the live Original-mode zoom
 * (desktop default 1.08, from DEFAULT_TUNING).
 */
export function castlevaniaZoom(preset: CastlevaniaCameraPreset, viewportH: number): number {
  const h = Math.max(1, viewportH);
  const v1Zoom = Math.max(0.35, h / CV_ZOOM_DIVISOR);
  const viewOriginal = h / CV_ORIGINAL_ZOOM;
  const viewV1 = h / v1Zoom;
  const view = viewOriginal + (viewV1 - viewOriginal) * CV_CAMERA_BLEND[preset];
  return h / view;
}

const nativeEnemySize = new WeakMap<object, { w: number; h: number }>();

/** Stage 1 Castlevania only. Original mode restores the spawned size. */
export function syncCastlevaniaEnemySizes(enemies: { type: string; baseW: number; baseH: number }[]): void {
  const on = frameActive;
  for (const enemy of enemies) {
    let native = nativeEnemySize.get(enemy);
    if (!native) {
      native = { w: enemy.baseW, h: enemy.baseH };
      nativeEnemySize.set(enemy, native);
    }
    const mul = on ? (CV_STAGE1_ENEMY_SIZE[enemy.type] ?? 1) : 1;
    enemy.baseW = native.w * mul;
    enemy.baseH = native.h * mul;
  }
}

/**
 * Shallow copy with Castlevania movement / camera / scale values.
 * Returns `base` itself when the feel is off, so callers keep the same object.
 */
export function applyCastlevaniaTuning(base: TuningConfig, viewportH: number): TuningConfig {
  if (!frameActive) return base;
  // Original preset is the real game camera: zoom, offset, deadzone, and smoothing
  // stay on the tuning object Original mode already built. Desktop defaults are
  // zoom 1.08, offset Y -125, deadzone X 95, smoothing 0.14. The other presets
  // keep the v2 Castlevania framing (offset -70, deadzone 20, smoothing 0.4).
  const realCamera = state.camera === 'original';
  const zoom = realCamera ? base.zoom : castlevaniaZoom(state.camera, viewportH);
  return {
    ...base,
    zoom,
    playerScale: CV_HERO_SCALE,
    enemyScale: CV_ENEMY_SCALE,
    jumpForce: CV_JUMP_FORCE,
    gravity: CV_GRAVITY,
    airDrag: CV_AIR_DRAG,
    playerSpeedMult: CV_SPEED_MULT,
    cameraOffsetY: realCamera ? base.cameraOffsetY : CV_CAMERA_OFFSET_Y,
    cameraDeadzoneX: realCamera ? base.cameraDeadzoneX : CV_CAMERA_DEADZONE_X,
    cameraSmoothing: realCamera ? base.cameraSmoothing : CV_CAMERA_SMOOTHING,
    playerHitStunMs: CV_HIT_STUN_MS,
    playerInvulnSec: CV_INVULN_SEC,
    shakeMult: state.screenShake ? base.shakeMult : 0,
  };
}

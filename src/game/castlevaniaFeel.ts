import { TuningConfig } from './types';

/**
 * TEST feel toggle. Original mode never reads these overrides.
 * Castlevania values apply only on Nocturne Castle stage 1 (roomNumber 1).
 * Every other stage keeps the tuning object the game already had.
 */
export const CV_TEST_RAID_ID = 'nocturne_castle';
export const CV_TEST_ROOM_NUMBER = 1;
export const CV_TEST_STAGE_LABEL = 'Nocturne Castle · Stage 1/5 · Moonlit Gatehouse & Ramparts';

/** 52px ronin × 1.35 / 0.20 screen height = 351 world px of viewport height. */
export const CV_ZOOM_DIVISOR = 351;
export const CV_HERO_SCALE = 1.35;
export const CV_ENEMY_SCALE = 1.35;
export const CV_JUMP_FORCE = 504;
export const CV_GRAVITY = 1150;
export const CV_AIR_DRAG = 95;
export const CV_SPEED_MULT = 0.7;
export const CV_CAMERA_OFFSET_Y = -70;
export const CV_CAMERA_DEADZONE_X = 20;
export const CV_CAMERA_SMOOTHING = 0.4;
export const CV_HIT_STUN_MS = 400;
/** 50 frames at 60 Hz. */
export const CV_INVULN_SEC = 50 / 60;
/** Katana phases at 60 Hz: 4 startup / 9 active / 23 recovery. */
export const CV_KATANA_STARTUP_SEC = 4 / 60;
export const CV_KATANA_ACTIVE_SEC = 9 / 60;
export const CV_KATANA_RECOVERY_SEC = 23 / 60;
/** Tuning-space range. The hitbox still multiplies by playerScale, same as attackRange. */
export const CV_KATANA_ATTACK_RANGE = 60;

export type CastlevaniaFeelMode = 'original' | 'castlevania';

export interface CastlevaniaFeelState {
  mode: CastlevaniaFeelMode;
  hitStop: boolean;
  screenShake: boolean;
  hurtBlink: boolean;
}

export const DEFAULT_CASTLEVANIA_FEEL: CastlevaniaFeelState = {
  mode: 'original',
  hitStop: false,
  screenShake: false,
  hurtBlink: false,
};

const STORAGE_KEY = 'nocturne-castle.castlevania-feel.v1';

function sanitize(raw: unknown): CastlevaniaFeelState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_CASTLEVANIA_FEEL };
  const o = raw as Partial<CastlevaniaFeelState>;
  return {
    mode: o.mode === 'castlevania' ? 'castlevania' : 'original',
    hitStop: o.hitStop === true,
    screenShake: o.screenShake === true,
    hurtBlink: o.hurtBlink === true,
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
 * Shallow copy with Castlevania movement / camera / scale values.
 * Returns `base` itself when the feel is off, so callers keep the same object.
 */
export function applyCastlevaniaTuning(base: TuningConfig, viewportH: number): TuningConfig {
  if (!frameActive) return base;
  const zoom = Math.max(0.35, viewportH / CV_ZOOM_DIVISOR);
  return {
    ...base,
    zoom,
    playerScale: CV_HERO_SCALE,
    enemyScale: CV_ENEMY_SCALE,
    jumpForce: CV_JUMP_FORCE,
    gravity: CV_GRAVITY,
    airDrag: CV_AIR_DRAG,
    playerSpeedMult: CV_SPEED_MULT,
    cameraOffsetY: CV_CAMERA_OFFSET_Y,
    cameraDeadzoneX: CV_CAMERA_DEADZONE_X,
    cameraSmoothing: CV_CAMERA_SMOOTHING,
    playerHitStunMs: CV_HIT_STUN_MS,
    playerInvulnSec: CV_INVULN_SEC,
    shakeMult: state.screenShake ? base.shakeMult : 0,
  };
}

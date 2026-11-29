import { DEFAULT_TUNING } from './defaults';
import { TuningConfig } from './types';

export const TUNING_STORAGE_KEY = 'nocturne-castle.tuning.v2';

export function cloneTuning(t: TuningConfig): TuningConfig {
  return JSON.parse(JSON.stringify(t)) as TuningConfig;
}

type Plain = Record<string, unknown>;

function isPlain(v: unknown): v is Plain {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/**
 * Deep-merge an (untrusted) partial tuning object onto a base.
 * Only keys that exist in the base are taken and only when the value type matches,
 * so old exports / hand-edited JSON can never break the engine.
 */
export function mergeTuning(base: TuningConfig, incoming: unknown): TuningConfig {
  const walk = (b: unknown, inc: unknown): unknown => {
    if (isPlain(b)) {
      if (!isPlain(inc)) return b;
      const out: Plain = {};
      for (const k of Object.keys(b)) {
        out[k] = k in inc ? walk(b[k], inc[k]) : b[k];
      }
      return out;
    }
    if (typeof b === 'number') {
      return typeof inc === 'number' && Number.isFinite(inc) ? inc : b;
    }
    if (typeof b === 'boolean') {
      return typeof inc === 'boolean' ? inc : b;
    }
    return b;
  };
  return walk(cloneTuning(base), incoming) as TuningConfig;
}

export const MOBILE_CONTROLS_REV_KEY = 'nocturne-castle.mobile-controls-rev';
const MOBILE_CONTROLS_REV = 2;

/**
 * v1 shipped Jump and Interact as the bottom corner buttons, with Item/Relic as mini buttons.
 * One-time migrate that exact stock layout to the v2 corners (Item + Special relic).
 * Custom layouts are left alone.
 */
function migrateMobileControls(t: TuningConfig): TuningConfig {
  if (typeof localStorage === 'undefined') return t;
  try {
    const rev = Number(localStorage.getItem(MOBILE_CONTROLS_REV_KEY) || '0');
    if (rev >= MOBILE_CONTROLS_REV) return t;
    let next = t;
    const isV1Stock =
      t.mobileBtnTopLeft === 2 &&
      t.mobileBtnTopRight === 1 &&
      t.mobileBtnBottomLeft === 3 &&
      t.mobileBtnBottomRight === 0 &&
      t.mobileMiniButtons === true;
    if (isV1Stock) {
      next = { ...t, mobileBtnBottomLeft: 4, mobileBtnBottomRight: 5, mobileMiniButtons: false };
    }
    localStorage.setItem(MOBILE_CONTROLS_REV_KEY, String(MOBILE_CONTROLS_REV));
    if (next !== t) {
      try {
        localStorage.setItem(TUNING_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage full / private mode
      }
    }
    return next;
  } catch {
    return t;
  }
}

export const BALANCE_REV_KEY = 'nocturne-castle.balance-rev';
const BALANCE_REV = 1;

/**
 * One-time migration for old stock speed (0.80x -> 0.64x) and special cooldown defaults (~10s).
 */
function migrateBalanceTuning(t: TuningConfig): TuningConfig {
  if (typeof localStorage === 'undefined') return t;
  try {
    const rev = Number(localStorage.getItem(BALANCE_REV_KEY) || '0');
    if (rev >= BALANCE_REV) return t;
    let changed = false;
    const next = cloneTuning(t);
    if (Math.abs(next.playerSpeedMult - 0.8) < 0.001 || Math.abs(next.playerSpeedMult - 1.0) < 0.001) {
      next.playerSpeedMult = DEFAULT_TUNING.playerSpeedMult;
      changed = true;
    }
    for (const cid of Object.keys(next.characters) as (keyof TuningConfig['characters'])[]) {
      const c = next.characters[cid];
      if (!c) continue;
      if (Math.abs(c.monkDashCooldown - 1.3) < 0.01) {
        c.monkDashCooldown = DEFAULT_TUNING.characters[cid].monkDashCooldown;
        changed = true;
      }
      if (Math.abs(c.wizardNovaCooldown - 2.0) < 0.01) {
        c.wizardNovaCooldown = DEFAULT_TUNING.characters[cid].wizardNovaCooldown;
        changed = true;
      }
      if (Math.abs(c.assassinMarkCooldown - 6.0) < 0.01) {
        c.assassinMarkCooldown = DEFAULT_TUNING.characters[cid].assassinMarkCooldown;
        changed = true;
      }
    }
    localStorage.setItem(BALANCE_REV_KEY, String(BALANCE_REV));
    if (changed) {
      try {
        localStorage.setItem(TUNING_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage full / private mode
      }
      return next;
    }
    return t;
  } catch {
    return t;
  }
}

export function loadStoredTuning(): TuningConfig {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(TUNING_STORAGE_KEY) : null;
    if (raw) return migrateBalanceTuning(migrateMobileControls(mergeTuning(DEFAULT_TUNING, JSON.parse(raw))));
  } catch {
    // ignore corrupt storage
  }
  return migrateBalanceTuning(migrateMobileControls(cloneTuning(DEFAULT_TUNING)));
}

export function saveStoredTuning(t: TuningConfig): void {
  try {
    localStorage.setItem(TUNING_STORAGE_KEY, JSON.stringify(t));
  } catch {
    // storage full / private mode
  }
}

export function clearStoredTuning(): void {
  try {
    localStorage.removeItem(TUNING_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/** Parse pasted text: accepts the full export or the `{ "tuning": {...} }` wrapper. */
export function parseTuningJson(text: string, base: TuningConfig): TuningConfig {
  const parsed = JSON.parse(text) as unknown;
  const payload = isPlain(parsed) && isPlain(parsed.tuning) ? parsed.tuning : parsed;
  if (!isPlain(payload)) throw new Error('Not a tuning object');
  return mergeTuning(base, payload);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to legacy path
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

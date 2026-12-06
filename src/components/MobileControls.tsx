import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { ArrowUp, Hand, Skull, Swords, Wind } from 'lucide-react';
import { ABILITIES, ITEMS, SPECIAL_ITEMS, WEAPONS } from '../game/defaults';
import { HudSnapshot, TuningConfig } from '../game/types';
import { AbilityIcon, ItemIcon, SpecialItemIcon, WeaponSkillIcon } from './GameIcons';

export interface TouchDirectionalState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
}

/** Index = value stored in tuning.mobileBtn* (keep in sync with MOBILE_ACTION_LABELS). */
export type MobileAction = 'jump' | 'skill' | 'spell' | 'interact' | 'item' | 'special' | 'attack';
export const MOBILE_ACTIONS: MobileAction[] = ['jump', 'skill', 'spell', 'interact', 'item', 'special', 'attack'];

export const MOBILE_STICK_HINT_KEY = 'nocturne-castle.mobile-stick-hint';

export function mobileActionAt(index: number): MobileAction {
  return MOBILE_ACTIONS[Math.max(0, Math.min(MOBILE_ACTIONS.length - 1, Math.round(index) || 0))];
}

interface MobileControlsProps {
  hud: HudSnapshot;
  tuning: TuningConfig;
  layout?: 'portrait' | 'landscape';
  onDirectionChange: (dirs: TouchDirectionalState) => void;
  onAction: (action: MobileAction | 'drop', pressed: boolean) => void;
  onAnyTouch?: () => void;
}

const NO_DIRS: TouchDirectionalState = { left: false, right: false, up: false, down: false };

export function vibrate(enabled: boolean, pattern: number | number[]) {
  if (!enabled) return;
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
  } catch {
    // unsupported
  }
}

interface ButtonVisual {
  label: string;
  sub: string;
  icon: ReactNode;
  ready: boolean;
  /** Border / glow colour when ready. */
  color: string;
  alert?: boolean;
}

function describeAction(action: MobileAction, hud: HudSnapshot, compact = false): ButtonVisual {
  const iconCls = compact ? 'w-5 h-5' : 'w-7 h-7';
  const jumpCls = compact ? 'w-6 h-6 stroke-[2.5]' : 'w-7 h-7 stroke-[2.5]';
  switch (action) {
    case 'jump':
      return { label: 'Jump', sub: 'Or push stick up', icon: <ArrowUp className={jumpCls} />, ready: true, color: '#d94660' };
    case 'skill': {
      const ready = hud.weaponSkillCooldown <= 0;
      return {
        label:
          hud.weapon === 'spire_staff'
            ? 'Nova'
            : hud.weapon === 'junk_sling'
              ? 'Trap'
              : hud.weapon === 'shadow_daggers'
                ? hud.assassinMarkLive
                  ? 'Execute'
                  : 'Mark'
                : 'Dash',
        sub:
          hud.weapon === 'shadow_daggers' && hud.assassinMarkLive
            ? 'Step'
            : ready
              ? compact
                ? 'Skill'
                : WEAPONS[hud.weapon].skillName
              : `${hud.weaponSkillCooldown.toFixed(1)}s`,
        icon: ready ? <WeaponSkillIcon id={hud.weapon} className={iconCls} /> : <Wind className={iconCls} />,
        ready,
        color: '#e5a93c',
      };
    }
    case 'spell':
    case 'item':
    case 'special': {
      const slotIdx = action === 'spell' ? 0 : action === 'item' ? 1 : 2;
      const mode = hud.slotModes?.[slotIdx] ?? (slotIdx === 0 ? 'spell' : slotIdx === 1 ? 'item' : 'special');
      if (mode === 'spell') {
        const id = hud.abilitySlots[slotIdx];
        const def = ABILITIES[id];
        const cd = hud.abilityCooldowns[id];
        const ready = cd <= 0 && hud.mp >= def.manaCost;
        return {
          label: def.shortName,
          sub: cd > 0 ? `${cd.toFixed(1)}s` : `${def.manaCost}`,
          icon: <AbilityIcon id={id} className={iconCls} />,
          ready,
          color: '#5b8def',
        };
      }
      if (mode === 'item') {
        const id = hud.itemSlots[slotIdx];
        const n = hud.itemCounts[id];
        return { label: ITEMS[id].shortName, sub: `x${n}`, icon: <ItemIcon id={id} className={iconCls} />, ready: n > 0, color: '#c82333' };
      }
      const id = hud.specialItemSlots?.[slotIdx] ?? hud.specialItemSlot;
      const n = hud.specialItemCounts[id] ?? 0;
      const ready = n > 0 && hud.specialItemCooldown <= 0;
      return {
        label: SPECIAL_ITEMS[id].shortName,
        sub: hud.specialItemCooldown > 0 ? `${hud.specialItemCooldown.toFixed(1)}s` : `x${n}`,
        icon: <SpecialItemIcon id={id} className={iconCls} />,
        ready,
        color: '#a78bfa',
      };
    }
    case 'interact': {
      if (hud.assassinationReady) {
        return { label: 'Execute', sub: 'Kill', icon: <Skull className={iconCls} />, ready: true, color: '#ff2d46', alert: true };
      }
      const near = hud.nearbyInteractableLabel;
      return {
        label: 'Interact',
        sub: near ? near : 'Act',
        icon: <Hand className={iconCls} />,
        ready: Boolean(near),
        color: near ? '#e5a93c' : '#8b6a9e',
      };
    }
    case 'attack':
    default:
      return { label: 'Attack', sub: 'Strike', icon: <Swords className={compact ? 'w-6 h-6' : 'w-7 h-7'} />, ready: true, color: '#f43f5e' };
  }
}

/** One big multitouch-safe action button for portrait deck. Tracks its own pointer so several can be held at once. */
function DeckButton({
  action,
  hud,
  big,
  style,
  haptics,
  onAction,
  onAnyTouch,
  mini,
}: {
  action: MobileAction;
  hud: HudSnapshot;
  big?: boolean;
  mini?: boolean;
  style: CSSProperties;
  haptics: boolean;
  onAction: (action: MobileAction, pressed: boolean) => void;
  onAnyTouch?: () => void;
}) {
  const pointerRef = useRef<number | null>(null);
  const [held, setHeld] = useState(false);
  const v = describeAction(action, hud);

  const release = (e: ReactPointerEvent) => {
    if (pointerRef.current !== e.pointerId) return;
    e.stopPropagation();
    pointerRef.current = null;
    setHeld(false);
    onAction(action, false);
  };

  const size = mini ? 46 : big ? 88 : 78;
  const active = v.ready || held;
  return (
    <button
      type="button"
      data-mobile-action={action}
      aria-label={v.label}
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onAnyTouch?.();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // synthetic events in tests
        }
        pointerRef.current = e.pointerId;
        setHeld(true);
        vibrate(haptics, v.alert ? 22 : 10);
        onAction(action, true);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      className="absolute flex flex-col items-center justify-center select-none touch-none"
      style={{
        ...style,
        width: size,
        height: size,
        borderRadius: mini ? '50%' : 14,
        border: `2px solid ${active ? v.color : '#2a3045'}`,
        color: active ? '#f3ece0' : '#6b7390',
        background: held
          ? `radial-gradient(circle at 50% 40%, ${v.color}55, #120d16 78%)`
          : `radial-gradient(circle at 50% 30%, ${active ? v.color + '26' : '#1a1f2e'}, #0c0e15 80%)`,
        boxShadow: held
          ? `0 0 22px ${v.color}88, inset 0 0 14px ${v.color}55`
          : v.alert
            ? `0 0 18px ${v.color}aa`
            : `0 4px 10px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)${active ? `, 0 0 10px ${v.color}33` : ''}`,
        transform: held ? 'scale(0.93)' : 'scale(1)',
        transition: 'transform 70ms ease-out, box-shadow 90ms ease-out',
        animation: v.alert && !held ? 'nc-pulse 0.9s ease-in-out infinite' : undefined,
        opacity: active ? 1 : 0.72,
      }}
    >
      <span className="pointer-events-none">{v.icon}</span>
      {!mini && (
        <>
          <span
            className="pointer-events-none mt-0.5 text-[10.5px] font-bold uppercase tracking-wider leading-none truncate max-w-[86%]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {v.label}
          </span>
          <span className="pointer-events-none mt-0.5 font-mono text-[9px] leading-none text-[#b7a98d] truncate max-w-[88%]">
            {v.sub}
          </span>
        </>
      )}
      {mini && (
        <span className="pointer-events-none absolute -bottom-1 -right-1 font-mono text-[9px] font-bold px-1 rounded bg-[#0b0d13] border border-[#2a3045] text-[#ffd166]">
          {v.sub}
        </span>
      )}
    </button>
  );
}

/** Low-occlusion translucent circular button for landscape overlay controls. */
function LandscapeButton({
  action,
  hud,
  size,
  style,
  haptics,
  primary,
  slotTag,
  onAction,
  onAnyTouch,
}: {
  action: MobileAction;
  hud: HudSnapshot;
  size: number;
  style: CSSProperties;
  haptics: boolean;
  primary?: boolean;
  slotTag?: string;
  onAction: (action: MobileAction, pressed: boolean) => void;
  onAnyTouch?: () => void;
}) {
  const pointerRef = useRef<number | null>(null);
  const [held, setHeld] = useState(false);
  const v = describeAction(action, hud, true);

  const release = (e: ReactPointerEvent) => {
    if (pointerRef.current !== e.pointerId) return;
    e.stopPropagation();
    pointerRef.current = null;
    setHeld(false);
    onAction(action, false);
  };

  const active = v.ready || held;
  return (
    <button
      type="button"
      data-mobile-action={action}
      aria-label={v.label}
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onAnyTouch?.();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // synthetic events
        }
        pointerRef.current = e.pointerId;
        setHeld(true);
        vibrate(haptics, v.alert ? 20 : primary ? 10 : 8);
        onAction(action, true);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      className="pointer-events-auto absolute flex flex-col items-center justify-center rounded-full select-none touch-none"
      style={{
        ...style,
        width: size,
        height: size,
        border: `1.5px solid ${active ? `${v.color}cc` : 'rgba(100,116,139,0.42)'}`,
        color: active ? '#f8f5ee' : '#8b93ad',
        background: held
          ? `radial-gradient(circle at 50% 40%, ${v.color}77, rgba(10,12,18,0.78) 78%)`
          : `radial-gradient(circle at 50% 35%, ${active ? `${v.color}28` : 'rgba(20,24,36,0.34)'}, rgba(8,10,16,0.46) 82%)`,
        boxShadow: held
          ? `0 0 18px ${v.color}99, inset 0 0 10px ${v.color}55`
          : v.alert
            ? `0 0 16px ${v.color}bb`
            : '0 3px 10px rgba(0,0,0,0.42)',
        transform: held ? 'scale(0.92)' : 'scale(1)',
        transition: 'transform 65ms ease-out, box-shadow 85ms ease-out',
        animation: v.alert && !held ? 'nc-pulse 0.9s ease-in-out infinite' : undefined,
        opacity: active ? 0.94 : 0.62,
      }}
    >
      <span className="pointer-events-none">{v.icon}</span>
      <span
        className="pointer-events-none text-[8.5px] font-bold uppercase tracking-wider leading-none mt-0.5 truncate max-w-[88%]"
        style={{ fontFamily: 'var(--font-display)', textShadow: '0 1px 2px rgba(0,0,0,0.9)' }}
      >
        {v.label}
      </span>
      {!primary && v.sub && (
        <span className="pointer-events-none absolute -top-1 -right-1 font-mono text-[8px] font-bold px-1 rounded-full bg-[#090b12]/85 border border-[#3a3f54]/80 text-[#fde68a] leading-tight">
          {v.sub}
        </span>
      )}
      {slotTag && (
        <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 font-mono text-[7px] px-1 rounded bg-[#090b12]/80 text-[#9aa2b8] leading-tight">
          {slotTag}
        </span>
      )}
    </button>
  );
}

interface StickStroke {
  id: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  startTime: number;
  /** Touch began on the visual stick, so a quick still press can be Interact. */
  onStick: boolean;
  moved: boolean;
  /** Jump / drop edges are allowed once this is a confirmed steer (moved, off-stick, or held past tap time). */
  armed: boolean;
  dropped: boolean;
}

/**
 * Dual-layout mobile controls:
 * - portrait: dedicated bottom control deck (joystick in center + corner buttons).
 * - landscape: low-occlusion edge-pinned translucent overlay (movement stick bottom-left;
 *   1 Attack + 1 Jump + 4 Action buttons tucked tightly bottom-right without covering gameplay).
 */
export function MobileControls({
  hud,
  tuning,
  layout = 'portrait',
  onDirectionChange,
  onAction,
  onAnyTouch,
}: MobileControlsProps) {
  const isLandscape = layout === 'landscape';
  const zoneRef = useRef<HTMLDivElement | null>(null);
  const baseRef = useRef<HTMLDivElement | null>(null);
  const lastDirsRef = useRef<TouchDirectionalState>(NO_DIRS);
  const strokeRef = useRef<StickStroke | null>(null);
  const jumpHeldStickRef = useRef(false);
  const armTimerRef = useRef<number | null>(null);
  const onActionRef = useRef(onAction);
  const onDirectionChangeRef = useRef(onDirectionChange);
  const onAnyTouchRef = useRef(onAnyTouch);
  const tuningRef = useRef(tuning);
  const hudRef = useRef(hud);
  const isLandscapeRef = useRef(isLandscape);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const [dirs, setDirs] = useState<TouchDirectionalState>(NO_DIRS);
  const [showHint, setShowHint] = useState(() => {
    try {
      return localStorage.getItem(MOBILE_STICK_HINT_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const haptics = tuning.mobileHaptics !== false;

  onActionRef.current = onAction;
  onDirectionChangeRef.current = onDirectionChange;
  onAnyTouchRef.current = onAnyTouch;
  tuningRef.current = tuning;
  hudRef.current = hud;
  isLandscapeRef.current = isLandscape;

  const dismissHint = useCallback(() => {
    setShowHint((prev) => {
      if (!prev) return prev;
      try {
        localStorage.setItem(MOBILE_STICK_HINT_KEY, '1');
      } catch {
        // private mode
      }
      return false;
    });
  }, []);

  useEffect(() => {
    if (!showHint) return;
    const id = window.setTimeout(dismissHint, 7000);
    return () => window.clearTimeout(id);
  }, [showHint, dismissHint]);

  const clearArmTimer = useCallback(() => {
    if (armTimerRef.current != null) {
      window.clearTimeout(armTimerRef.current);
      armTimerRef.current = null;
    }
  }, []);

  const setJumpHeld = useCallback((held: boolean) => {
    if (jumpHeldStickRef.current === held) return;
    jumpHeldStickRef.current = held;
    onActionRef.current('jump', held);
  }, []);

  const updateStick = useCallback(
    (clientX: number, clientY: number) => {
      const el = baseRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const r = rect.width * 0.38;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d > r) {
        dx = (dx / d) * r;
        dy = (dy / d) * r;
      }
      setKnob({ x: dx, y: dy });

      const t = tuningRef.current;
      const jumpFrac = Math.max(0.35, Math.min(0.85, t.mobileJumpThreshold || 0.55));
      const jumpT = r * jumpFrac;
      const downT = r * 0.42;
      const dropT = r * Math.min(0.92, Math.max(jumpFrac + 0.12, 0.72));
      const horizT = r * 0.26;
      const slop = r * 0.18;

      const stroke = strokeRef.current;
      if (stroke) {
        stroke.lastX = clientX;
        stroke.lastY = clientY;
        if (Math.hypot(clientX - stroke.startX, clientY - stroke.startY) > slop) {
          stroke.moved = true;
          if (!stroke.armed) {
            stroke.armed = true;
            clearArmTimer();
          }
        }
      }

      const upEnough = dy < -jumpT;
      const mostlyUp = -dy >= Math.abs(dx) * 0.75;
      // In landscape mode there is a dedicated Jump button on the right, so stick-up only aims upward without accidental jumps
      const wantJump = !isLandscapeRef.current && upEnough && mostlyUp;
      const next: TouchDirectionalState = {
        left: dx < -horizT,
        right: dx > horizT,
        up: upEnough,
        down: dy > downT,
      };

      const armed = !stroke || stroke.armed;
      if (wantJump && armed) {
        if (!jumpHeldStickRef.current) vibrate(t.mobileHaptics !== false, 8);
        setJumpHeld(true);
      } else if (!wantJump) {
        setJumpHeld(false);
      }

      // Deep downward press drops through one-way platforms without jumping on solid ground.
      if (armed && dy > dropT && stroke && !stroke.dropped) {
        stroke.dropped = true;
        onActionRef.current('drop', true);
      }

      const prev = lastDirsRef.current;
      if (next.left !== prev.left || next.right !== prev.right || next.up !== prev.up || next.down !== prev.down) {
        if ((next.down && !prev.down) || (next.up && !prev.up)) vibrate(t.mobileHaptics !== false, 6);
        lastDirsRef.current = next;
        setDirs(next);
        onDirectionChangeRef.current(next);
      }
    },
    [clearArmTimer, setJumpHeld]
  );

  const resetStick = useCallback(
    (asCancel = false) => {
      clearArmTimer();
      const stroke = strokeRef.current;
      const t = tuningRef.current;
      const tapMs = Math.max(80, Math.min(400, t.mobileTapMs || 220));
      if (!asCancel && stroke) {
        const dt = performance.now() - stroke.startTime;
        if (stroke.onStick && !stroke.moved && dt <= tapMs) {
          onActionRef.current('interact', true);
          vibrate(t.mobileHaptics !== false, hudRef.current.assassinationReady ? 22 : 10);
        }
      }
      strokeRef.current = null;
      setJumpHeld(false);
      setKnob({ x: 0, y: 0 });
      lastDirsRef.current = NO_DIRS;
      setDirs(NO_DIRS);
      onDirectionChangeRef.current(NO_DIRS);
      dismissHint();
    },
    [clearArmTimer, dismissHint, setJumpHeld]
  );

  useEffect(() => {
    // Reset stick state cleanly when switching between portrait and landscape
    return () => {
      clearArmTimer();
      strokeRef.current = null;
      if (jumpHeldStickRef.current) {
        jumpHeldStickRef.current = false;
        onActionRef.current('jump', false);
      }
      lastDirsRef.current = NO_DIRS;
      onDirectionChangeRef.current(NO_DIRS);
    };
  }, [clearArmTimer, layout]);

  const arrow = (on: boolean) => (on ? '#ffd166' : 'rgba(148,163,184,0.48)');
  const execute = hud.assassinationReady;
  const near = hud.nearbyInteractableLabel;
  const stickAccent = execute ? '#ff2d46' : '#e5a93c';

  const handleStickDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onAnyTouchRef.current?.();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // synthetic
    }
    const base = baseRef.current?.getBoundingClientRect();
    const cx = base ? base.left + base.width / 2 : e.clientX;
    const cy = base ? base.top + base.height / 2 : e.clientY;
    const radius = base ? base.width * 0.5 : 64;
    const onStick = Math.hypot(e.clientX - cx, e.clientY - cy) <= radius * 1.25;
    const tapMs = Math.max(80, Math.min(400, tuningRef.current.mobileTapMs || 220));
    clearArmTimer();
    strokeRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      startTime: performance.now(),
      onStick,
      moved: false,
      armed: !onStick,
      dropped: false,
    };
    if (onStick) {
      armTimerRef.current = window.setTimeout(() => {
        const s = strokeRef.current;
        if (!s || s.id !== e.pointerId) return;
        s.armed = true;
        updateStick(s.lastX, s.lastY);
      }, tapMs);
    }
    updateStick(e.clientX, e.clientY);
  };

  if (isLandscape) {
    const common = { hud, haptics, onAction, onAnyTouch };
    return (
      <div
        aria-label="Landscape touch controls"
        data-mobile-landscape-controls
        data-snd-skip
        className="pointer-events-none absolute inset-0 z-20 select-none touch-none overflow-hidden"
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Bottom-Left: Compact Translucent Movement Joystick */}
        <div
          ref={zoneRef}
          role="application"
          aria-label="Movement stick"
          data-mobile-stick
          className="pointer-events-auto absolute flex items-center justify-center touch-none"
          style={{
            left: 'max(10px, env(safe-area-inset-left, 0px))',
            bottom: 'max(8px, env(safe-area-inset-bottom, 0px))',
            width: 124,
            height: 124,
          }}
          onPointerDown={handleStickDown}
          onPointerMove={(e) => {
            if (strokeRef.current?.id !== e.pointerId) return;
            e.stopPropagation();
            updateStick(e.clientX, e.clientY);
          }}
          onPointerUp={(e) => {
            if (strokeRef.current?.id === e.pointerId) {
              e.stopPropagation();
              resetStick(false);
            }
          }}
          onPointerCancel={(e) => {
            if (strokeRef.current?.id === e.pointerId) {
              e.stopPropagation();
              resetStick(true);
            }
          }}
        >
          <div
            ref={baseRef}
            className="pointer-events-none relative rounded-full flex items-center justify-center"
            style={{
              width: 100,
              height: 100,
              background: execute
                ? 'radial-gradient(circle at 50% 50%, rgba(90,20,34,0.46) 0%, rgba(10,12,18,0.28) 72%)'
                : 'radial-gradient(circle at 50% 50%, rgba(26,30,44,0.34) 0%, rgba(8,10,16,0.22) 72%)',
              border: `1.5px solid ${execute ? 'rgba(255,45,70,0.8)' : 'rgba(229,169,60,0.34)'}`,
              boxShadow: execute
                ? '0 0 18px rgba(255,45,70,0.45)'
                : '0 2px 12px rgba(0,0,0,0.35)',
            }}
          >
            <div className="absolute inset-2.5 rounded-full border border-white/10" />
            <span className="absolute top-1 text-[9px]" style={{ color: arrow(dirs.up) }}>▲</span>
            <span className="absolute bottom-1 text-[9px]" style={{ color: arrow(dirs.down) }}>▼</span>
            <span className="absolute left-1.5 text-[9px]" style={{ color: arrow(dirs.left) }}>◀</span>
            <span className="absolute right-1.5 text-[9px]" style={{ color: arrow(dirs.right) }}>▶</span>
            <div
              className="rounded-full flex items-center justify-center"
              style={{
                width: 38,
                height: 38,
                transform: `translate(${knob.x}px, ${knob.y}px)`,
                background: 'radial-gradient(circle at 40% 35%, rgba(76,68,94,0.72), rgba(16,14,24,0.72) 75%)',
                border: `1.5px solid ${stickAccent}cc`,
                boxShadow: '0 2px 10px rgba(0,0,0,0.55)',
              }}
            >
              <div className="w-3 h-3 rounded-full border border-[#e5a93c]/60 bg-[#e5a93c]/25" />
            </div>
          </div>
        </div>

        {/* Bottom-Right: Edge-pinned Attack + Jump + 4 Action Buttons (minimal screen overlap) */}
        <div
          className="pointer-events-none absolute"
          style={{
            right: 'max(10px, env(safe-area-inset-right, 0px))',
            bottom: 'max(8px, env(safe-area-inset-bottom, 0px))',
            width: 224,
            height: 146,
          }}
        >
          {/* 4 Action Buttons tightly arced around Attack & Jump */}
          <LandscapeButton
            action="skill"
            size={46}
            style={{ right: 136, bottom: 8 }}
            slotTag="3"
            {...common}
          />
          <LandscapeButton
            action="spell"
            size={46}
            style={{ right: 120, bottom: 62 }}
            slotTag="4"
            {...common}
          />
          <LandscapeButton
            action="item"
            size={46}
            style={{ right: 68, bottom: 78 }}
            slotTag="5"
            {...common}
          />
          <LandscapeButton
            action="special"
            size={46}
            style={{ right: 12, bottom: 82 }}
            slotTag="6"
            {...common}
          />

          {/* 1 Attack Button + 1 Jump Button at ergonomic bottom-right thumb home */}
          <LandscapeButton
            action="attack"
            size={60}
            primary
            style={{ right: 68, bottom: 4 }}
            {...common}
          />
          <LandscapeButton
            action="jump"
            size={58}
            primary
            style={{ right: 2, bottom: 12 }}
            {...common}
          />
        </div>
      </div>
    );
  }

  const tl = mobileActionAt(tuning.mobileBtnTopLeft);
  const tr = mobileActionAt(tuning.mobileBtnTopRight);
  const bl = mobileActionAt(tuning.mobileBtnBottomLeft);
  const br = mobileActionAt(tuning.mobileBtnBottomRight);
  const pad = 10;
  const common = { hud, haptics, onAction, onAnyTouch };

  return (
    <section
      aria-label="Touch controls"
      data-mobile-deck
      data-snd-skip
      className="relative w-full shrink-0 select-none touch-none overflow-hidden"
      style={{
        height: `calc(${Math.max(20, Math.min(50, tuning.mobileDeckPct || 29))}dvh + env(safe-area-inset-bottom, 0px))`,
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        background:
          'radial-gradient(ellipse at 50% 45%, rgba(120,24,38,0.16) 0%, rgba(11,13,19,0) 60%), linear-gradient(180deg, #0f111a 0%, #090a10 100%)',
        borderTop: '2px solid #2a2230',
        boxShadow: 'inset 0 1px 0 rgba(229,169,60,0.18)',
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Gothic filigree line */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1 h-px w-2/3"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(229,169,60,0.35), transparent)' }}
      />

      {showHint && (
        <button
          type="button"
          data-stick-hint
          onPointerDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            dismissHint();
          }}
          className="absolute left-1/2 z-10 -translate-x-1/2 px-2.5 py-1 text-center"
          style={{
            top: 6,
            maxWidth: '72%',
            background: 'linear-gradient(180deg, rgba(24,18,28,0.94), rgba(12,10,16,0.94))',
            border: '1px solid rgba(229,169,60,0.55)',
            boxShadow: '0 4px 14px rgba(0,0,0,0.55), inset 0 1px 0 rgba(229,169,60,0.15)',
            color: '#f3ece0',
            fontFamily: 'var(--font-display)',
            fontSize: 11,
            letterSpacing: '0.04em',
            lineHeight: 1.25,
          }}
        >
          Push up to jump, tap screen to attack
        </button>
      )}

      <div className="absolute inset-0" style={{ bottom: 'env(safe-area-inset-bottom, 0px)' }}>
        <DeckButton action={tl} style={{ top: pad, left: pad }} {...common} />
        <DeckButton action={tr} style={{ top: pad, right: pad }} {...common} />
        <DeckButton action={bl} style={{ bottom: pad, left: pad }} big={bl === 'jump'} {...common} />
        <DeckButton action={br} style={{ bottom: pad, right: pad }} big {...common} />

        {tuning.mobileMiniButtons === true && (
          <>
            <DeckButton action="item" mini style={{ top: '50%', left: pad + 16, marginTop: -23 }} {...common} />
            <DeckButton action="special" mini style={{ top: '50%', right: pad + 16, marginTop: -23 }} {...common} />
          </>
        )}

        {/* Joystick touch zone: the whole middle column (generous for thumbs) */}
        <div
          ref={zoneRef}
          role="application"
          aria-label="Movement joystick. Push up to jump, tap to interact."
          data-mobile-stick
          className="absolute top-0 bottom-0 flex items-center justify-center touch-none"
          style={{ left: 104, right: 104 }}
          onPointerDown={handleStickDown}
          onPointerMove={(e) => {
            if (strokeRef.current?.id !== e.pointerId) return;
            updateStick(e.clientX, e.clientY);
          }}
          onPointerUp={(e) => {
            if (strokeRef.current?.id === e.pointerId) resetStick(false);
          }}
          onPointerCancel={(e) => {
            if (strokeRef.current?.id === e.pointerId) resetStick(true);
          }}
        >
          <div
            ref={baseRef}
            className="pointer-events-none relative rounded-full flex items-center justify-center"
            style={{
              width: 'min(150px, 100%, 21dvh)',
              aspectRatio: '1 / 1',
              background: execute
                ? 'radial-gradient(circle at 50% 45%, #3a1520 0%, #0b0d14 70%)'
                : 'radial-gradient(circle at 50% 45%, #171b29 0%, #0b0d14 70%)',
              border: `2px solid ${execute ? '#ff2d46' : '#3a3346'}`,
              boxShadow: execute
                ? 'inset 0 0 26px rgba(0,0,0,0.85), 0 0 0 5px rgba(20,16,26,0.9), 0 0 22px rgba(255,45,70,0.55)'
                : 'inset 0 0 26px rgba(0,0,0,0.85), 0 0 0 5px rgba(20,16,26,0.9), 0 0 18px rgba(120,24,38,0.25)',
              animation: execute ? 'nc-pulse 0.9s ease-in-out infinite' : undefined,
            }}
          >
            <div className="absolute inset-3 rounded-full border border-[#2a2536]" />
            <span className="absolute top-1.5 text-[11px]" style={{ color: arrow(dirs.up) }}>
              ▲
            </span>
            <span className="absolute bottom-1.5 text-[11px]" style={{ color: arrow(dirs.down) }}>
              ▼
            </span>
            <span className="absolute left-2 text-[11px]" style={{ color: arrow(dirs.left) }}>
              ◀
            </span>
            <span className="absolute right-2 text-[11px]" style={{ color: arrow(dirs.right) }}>
              ▶
            </span>
            {(execute || near) && (
              <span
                className="absolute left-1/2 -translate-x-1/2 font-mono text-[8px] uppercase tracking-[0.14em] truncate"
                style={{ bottom: 16, maxWidth: '70%', color: execute ? '#ff8a98' : '#e5a93c' }}
              >
                {execute ? 'Tap · Execute' : 'Tap · Interact'}
              </span>
            )}
            <div
              className="rounded-full flex items-center justify-center"
              style={{
                width: '40%',
                aspectRatio: '1 / 1',
                transform: `translate(${knob.x}px, ${knob.y}px)`,
                background: 'radial-gradient(circle at 40% 35%, #3a3346, #15121d 75%)',
                border: `2px solid ${stickAccent}`,
                boxShadow: '0 4px 14px rgba(0,0,0,0.7)',
              }}
            >
              <div className="w-1/3 h-1/3 rounded-full border border-[#e5a93c]/60 bg-[#e5a93c]/20" />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 text-[8.5px] font-mono tracking-[0.18em] text-[#5d5568] uppercase whitespace-nowrap">
          {tuning.mobileAutoAttack !== false ? 'Auto-attack on' : 'Tap screen to attack'}
          {hud.isHidden ? ' · hidden' : ''}
        </div>
      </div>
    </section>
  );
}

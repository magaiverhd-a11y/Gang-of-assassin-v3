import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface HoldDetailStat {
  label: string;
  value: string;
  color?: string;
}

export interface HoldInfoContent {
  title: string;
  subtitle?: string;
  accent?: string;
  description: string;
  stats?: HoldDetailStat[];
  footer?: string;
}

interface HoldInfoTriggerProps {
  info: HoldInfoContent;
  /** Preferred side for the floating detail card (auto-clamps inside viewport). */
  preferSide?: 'right' | 'left' | 'top' | 'bottom';
  holdMs?: number;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  children: React.ReactNode;
}

/**
 * Wraps any compact item, weapon, spell, relic, or heirloom card.
 * - Quick tap/click triggers normal onClick.
 * - Press and hold (~200ms) opens a floating dark-fantasy detail card while held
 *   and suppresses the click on release so inspecting never accidentally spends/equips.
 */
export const HoldInfoTrigger: React.FC<HoldInfoTriggerProps> = ({
  info,
  preferSide = 'right',
  holdMs = 200,
  className = '',
  onClick,
  children,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const heldOpenedRef = useRef(false);
  const [openRect, setOpenRect] = useState<DOMRect | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const dismiss = useCallback(() => {
    clearTimer();
    setOpenRect(null);
  }, [clearTimer]);

  useEffect(() => {
    if (!openRect) return;
    const onGlobalUp = () => dismiss();
    window.addEventListener('pointerup', onGlobalUp);
    window.addEventListener('pointercancel', onGlobalUp);
    window.addEventListener('blur', onGlobalUp);
    return () => {
      window.removeEventListener('pointerup', onGlobalUp);
      window.removeEventListener('pointercancel', onGlobalUp);
      window.removeEventListener('blur', onGlobalUp);
    };
  }, [openRect, dismiss]);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    heldOpenedRef.current = false;
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      if (wrapRef.current) {
        heldOpenedRef.current = true;
        setOpenRect(wrapRef.current.getBoundingClientRect());
      }
    }, holdMs);
  };

  const handlePointerUp = () => {
    clearTimer();
    if (openRect) {
      setOpenRect(null);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (heldOpenedRef.current) {
      heldOpenedRef.current = false;
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onClick?.(e);
  };

  const computePopupStyle = (rect: DOMRect): React.CSSProperties => {
    const cardW = 248;
    const estH = 175;
    const margin = 10;
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 720;

    let left = rect.right + margin;
    let top = rect.top;

    if (preferSide === 'left') {
      left = rect.left - cardW - margin;
      if (left < margin) left = rect.right + margin;
    } else if (preferSide === 'right') {
      left = rect.right + margin;
      if (left + cardW > vw - margin) left = rect.left - cardW - margin;
    } else if (preferSide === 'top') {
      left = rect.left + rect.width * 0.5 - cardW * 0.5;
      top = rect.top - estH - margin;
    } else {
      left = rect.left + rect.width * 0.5 - cardW * 0.5;
      top = rect.bottom + margin;
    }

    left = Math.max(margin, Math.min(vw - cardW - margin, left));
    top = Math.max(margin, Math.min(vh - estH - margin, top));

    return {
      position: 'fixed',
      left: `${Math.round(left)}px`,
      top: `${Math.round(top)}px`,
      width: `${cardW}px`,
      zIndex: 9999,
    };
  };

  const accent = info.accent ?? '#e5a93c';

  return (
    <div
      ref={wrapRef}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={dismiss}
      onPointerCancel={dismiss}
      onClick={handleClick}
      onContextMenu={(e) => e.preventDefault()}
      className={`select-none touch-manipulation ${className}`}
    >
      {children}

      {openRect &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            style={computePopupStyle(openRect)}
            className="pointer-events-none bg-[#0d101b]/98 border border-[#3a4566] shadow-[0_14px_38px_rgba(0,0,0,0.85)] p-3 text-left"
          >
            <div
              className="h-[2px] -mx-3 -mt-3 mb-2.5"
              style={{ backgroundColor: accent }}
            />
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div
                  className="text-xs font-bold tracking-wide leading-tight"
                  style={{ color: accent, fontFamily: 'var(--font-display)' }}
                >
                  {info.title}
                </div>
                {info.subtitle && (
                  <div className="text-[10px] font-mono text-[#94a3b8] mt-0.5 leading-tight">
                    {info.subtitle}
                  </div>
                )}
              </div>
              <span className="text-[9px] font-mono uppercase tracking-wider text-[#64748b] shrink-0">
                INFO
              </span>
            </div>

            <p className="text-[11px] text-[#dbe2f1] leading-relaxed mt-2">
              {info.description}
            </p>

            {info.stats && info.stats.length > 0 && (
              <div className="mt-2.5 pt-2 border-t border-[#232b42] grid grid-cols-2 gap-x-2 gap-y-1">
                {info.stats.map((st, idx) => (
                  <div key={`${st.label}-${idx}`} className="flex items-center justify-between gap-1 text-[10px] font-mono">
                    <span className="text-[#8e97b0] truncate">{st.label}</span>
                    <span
                      className="font-bold tabular-nums shrink-0"
                      style={{ color: st.color ?? '#f3efe6' }}
                    >
                      {st.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {info.footer && (
              <div className="mt-2 pt-1.5 border-t border-[#1e2438] text-[10px] font-mono text-[#9aa2b8] leading-snug">
                {info.footer}
              </div>
            )}
          </div>,
          document.body
        )}
    </div>
  );
};

import { useEffect, useState } from 'react';
import {
  BG_VERSION_RAIDS,
  getEffectiveBgVersion,
  setBgVersion,
  subscribeBgVersion,
  type BgVersion,
} from '../game/bgVersionChoice';
import { isVersionedRaid, raidFamilyId } from '../game/raidVersions';

/**
 * Always-available in-game "BG: NEW / BG: OLD" button (Magaiver, Dec 6 2026).
 * Shown during play for raids in BG_VERSION_RAIDS. Tap/click (or B, when it is
 * not already used by a shop) flips the background live, with no reload.
 * Sits to the right of the Camera button so it does not cover HUD or touch controls.
 */
export function BgVersionHudButton({ raidId: rawRaidId }: { raidId: string }) {
  // Versioned raids (Frostwarden): both ids share one choice, so the button shows in either version.
  const raidId = raidFamilyId(rawRaidId);
  const label = isVersionedRaid(raidId) ? 'MAP' : 'BG';
  const [v, setV] = useState<BgVersion>(() => getEffectiveBgVersion(raidId));

  useEffect(() => {
    setV(getEffectiveBgVersion(raidId));
    return subscribeBgVersion((id, next) => {
      if (id === raidId) setV(next);
    });
  }, [raidId]);

  useEffect(() => {
    if (!BG_VERSION_RAIDS.includes(raidId)) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'KeyB' || e.repeat || e.defaultPrevented) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) {
        return;
      }
      e.preventDefault();
      setBgVersion(raidId, getEffectiveBgVersion(raidId) === 'new' ? 'old' : 'new');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [raidId]);

  if (!BG_VERSION_RAIDS.includes(raidId)) return null;

  const flip = () => {
    setBgVersion(raidId, v === 'new' ? 'old' : 'new');
  };

  return (
    <div
      className="pointer-events-auto absolute bottom-2 left-[9.75rem] z-30 bg-[#0b0d13]/92 border border-[#2a334d] px-1.5 py-1 text-[#f3efe6] shadow-lg"
      data-snd-skip
      data-testid="bg-version-hud"
    >
      <button
        type="button"
        aria-label={`${label === 'MAP' ? 'Map version' : 'Background'} ${v === 'new' ? 'new' : 'old'}, switch version`}
        aria-pressed={v === 'new'}
        onClick={flip}
        onPointerDown={(e) => e.stopPropagation()}
        className={`min-h-[32px] min-w-[72px] px-2.5 font-mono text-[11px] font-bold tracking-wider border ${
          v === 'new'
            ? 'bg-[#1c2436] border-[#93c5fd] text-[#e0f2fe]'
            : 'bg-[#1c2436] border-[#9aa2b8] text-[#cbd5e1]'
        }`}
      >
        {label}: {v === 'new' ? 'NEW' : 'OLD'}
      </button>
    </div>
  );
}

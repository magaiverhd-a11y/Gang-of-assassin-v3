import React, { useEffect, useState } from 'react';
import { BG_VERSION_RAIDS, getBgVersion, onBgVersionChange, setBgVersion, type BgVersion } from '../game/bgVersionChoice';

/**
 * Always-available in-game "BG: NEW / BG: OLD" button (Magaiver, Dec 6 2026) for raids whose background
 * is on test. One tap flips the current room's background live: no reload, no pause, no gameplay change.
 * Saved through bgVersionChoice, so it stays in sync with the raid-selection toggle.
 */
export function BgVersionHudButton({ raidId, inCamp }: { raidId: string; inCamp: boolean }): React.ReactElement | null {
  const [v, setV] = useState<BgVersion>(() => getBgVersion(raidId));
  useEffect(() => {
    setV(getBgVersion(raidId));
    return onBgVersionChange((id, next) => {
      if (id === raidId) setV(next);
    });
  }, [raidId]);
  if (inCamp || !BG_VERSION_RAIDS.includes(raidId)) return null;
  const flip = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    setBgVersion(raidId, v === 'new' ? 'old' : 'new');
  };
  return (
    <button
      type="button"
      data-bg-hud
      data-snd-skip
      aria-pressed={v === 'new'}
      title="Switch between the new and the old background"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={flip}
      className={`pointer-events-auto absolute top-7 right-1.5 z-30 min-h-[32px] min-w-[72px] px-2 text-[11px] font-mono font-bold tracking-wide border shadow-lg ${
        v === 'new'
          ? 'bg-[#1c2436]/92 border-[#93c5fd] text-[#e0f2fe]'
          : 'bg-[#2a1d14]/92 border-[#f59e0b] text-[#fde68a]'
      }`}
    >
      BG: {v === 'new' ? 'NEW' : 'OLD'}
    </button>
  );
}

import React, { useEffect, useState } from 'react';
import { BG_VERSION_RAIDS, getBgVersion, setBgVersion, type BgVersion } from '../game/bgVersionChoice';

/**
 * Always-available in-game "BG: NEW / BG: OLD" button (Magaiver, Dec 6 2026) for raids in BG_VERSION_RAIDS.
 * One tap flips the background live (no reload, no pause, no gameplay change) and saves the choice through
 * setBgVersion, so it stays in sync with the toggle on the raid selection screen.
 * Sits in the game view's bottom-left corner, right of the Camera button.
 */
export function BgVersionHudButton({ raidId, inCamp }: { raidId: string; inCamp: boolean }): React.ReactElement | null {
  const [v, setV] = useState<BgVersion>(() => getBgVersion(raidId));
  useEffect(() => {
    setV(getBgVersion(raidId));
    const on = () => setV(getBgVersion(raidId));
    window.addEventListener('goa-bg-version', on);
    return () => window.removeEventListener('goa-bg-version', on);
  }, [raidId]);
  if (inCamp || !BG_VERSION_RAIDS.includes(raidId)) return null;
  const flip = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur(); // keep keyboard focus on the game
    setBgVersion(raidId, v === 'new' ? 'old' : 'new');
  };
  return (
    <div
      className="pointer-events-auto absolute bottom-2 left-[136px] z-30 bg-[#0b0d13]/92 border border-[#3a2a33] px-1.5 py-1 shadow-lg"
      data-snd-skip
    >
      <button
        type="button"
        data-testid="bg-version-hud"
        aria-pressed={v === 'new'}
        title="Switch between the new and the old background"
        onClick={flip}
        className={`min-h-[32px] min-w-[72px] px-2 py-1 text-[11px] font-semibold tracking-wide border ${
          v === 'new' ? 'bg-[#3a2108] border-[#f59e0b] text-[#fde68a]' : 'bg-[#1c2436] border-[#64748b] text-[#cbd5e1]'
        }`}
      >
        BG: {v === 'new' ? 'NEW' : 'OLD'}
      </button>
    </div>
  );
}

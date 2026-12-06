import React, { useState } from 'react';
import { getBgVersion, hasBgVersionChoice, setBgVersion } from '../game/bgVersionChoice';

/**
 * Always-available in-game "BG: NEW / BG: OLD" button (Magaiver, Dec 6 2026).
 * Shown during play only for raids listed in BG_VERSION_RAIDS. A tap flips the background live:
 * the renderer reads getBgVersion() every frame, so there is no reload, no pause and no gameplay reset.
 * Saved through setBgVersion (goa.bgVersion.<raidId>), so it stays in sync with the raid selection toggle.
 */
export function BgVersionHudButton({ raidId, inCamp }: { raidId: string; inCamp: boolean }): React.ReactElement | null {
  const [, bump] = useState(0);
  if (inCamp || !hasBgVersionChoice(raidId)) return null;
  const v = getBgVersion(raidId);
  return (
    <div className="pointer-events-auto absolute bottom-2 right-2 z-30" data-snd-skip>
      <button
        type="button"
        data-testid="bg-version-hud"
        aria-label={`Background version: ${v}. Tap to switch.`}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          setBgVersion(raidId, v === 'new' ? 'old' : 'new');
          bump((n) => n + 1);
          (e.currentTarget as HTMLButtonElement).blur(); // keep keyboard input with the game
        }}
        className={`min-h-[32px] min-w-[72px] px-2.5 py-1 text-[11px] font-bold tracking-wide border shadow-lg touch-manipulation cursor-pointer ${
          v === 'new'
            ? 'bg-[#0b1a2c]/92 border-[#38bdf8] text-[#e0f2fe]'
            : 'bg-[#1a1420]/92 border-[#a8a29e] text-[#e7e5e4]'
        }`}
      >
        BG: {v === 'new' ? 'NEW' : 'OLD'}
      </button>
    </div>
  );
}

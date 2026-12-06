import { useEffect, useState } from 'react';
import {
  getBgVersion,
  hasBgVersionChoice,
  subscribeBgVersion,
  toggleBgVersion,
  type BgVersion,
} from '../game/bgVersionChoice';

/**
 * Always-available in-game Old/New background button.
 * Shown only for raids in BG_VERSION_RAIDS. Sits in the bottom-right of the game view
 * so it does not cover the Camera button (bottom-left), touch controls (below the view
 * on phones), or the side HUDs. Tap/click (or B, when it is not a shop key) flips the
 * version instantly through setBgVersion; the renderer picks it up on the next frame.
 */
export function BgVersionHudButton({ raidId }: { raidId: string }): React.ReactElement | null {
  const [v, setV] = useState<BgVersion>(() => getBgVersion(raidId));
  useEffect(() => {
    setV(getBgVersion(raidId));
    return subscribeBgVersion(() => setV(getBgVersion(raidId)));
  }, [raidId]);

  if (!hasBgVersionChoice(raidId)) return null;

  const flip = () => {
    toggleBgVersion(raidId);
  };

  return (
    <div
      className="pointer-events-auto absolute bottom-2 right-2 z-30"
      data-snd-skip
    >
      <button
        type="button"
        data-testid="bg-version-hud"
        aria-label={`Background ${v === 'new' ? 'New' : 'Old'}, switch version`}
        aria-pressed={v === 'new'}
        title="Background version (B)"
        onClick={(e) => {
          flip();
          (e.currentTarget as HTMLButtonElement).blur();
        }}
        className="inline-flex items-center justify-center min-h-[32px] min-w-[72px] px-2.5 py-1.5 text-[11px] font-mono font-bold uppercase tracking-wider cursor-pointer border bg-[#0b0d13]/92 text-[#f3efe6] shadow-lg hover:text-white"
        style={{
          borderColor: v === 'new' ? '#155e75' : '#4b5563',
          backgroundColor: v === 'new' ? 'rgba(21,94,117,0.92)' : 'rgba(11,13,19,0.92)',
        }}
      >
        BG: {v === 'new' ? 'NEW' : 'OLD'}
      </button>
    </div>
  );
}

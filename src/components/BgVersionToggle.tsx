import { useState } from 'react';
import { getBgVersion, setBgVersion, type BgVersion } from '../game/bgVersionChoice';

/** Small "Background: NEW / OLD" switch for the raid selection screen (tappable on phone, clickable on PC). */
export function BgVersionToggle({ raidId }: { raidId: string }) {
  const [v, setV] = useState<BgVersion>(() => getBgVersion(raidId));
  const pick = (next: BgVersion) => {
    setBgVersion(raidId, next);
    setV(next);
  };
  const btn = (id: BgVersion, label: string) => (
    <button
      type="button"
      onClick={() => pick(id)}
      aria-pressed={v === id}
      className={`min-h-[30px] min-w-[52px] px-2.5 font-mono text-[11px] font-bold tracking-wider border ${
        v === id
          ? 'bg-[#93c5fd] text-[#0b1020] border-[#93c5fd]'
          : 'bg-transparent text-[#9aa2b8] border-[#2a334d] hover:text-[#f3efe6]'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="inline-flex items-center gap-2" data-testid="bg-version-toggle">
      <span className="text-[10px] font-mono uppercase tracking-wider text-[#9aa2b8]">Background:</span>
      <div className="inline-flex" role="group" aria-label="Background version">
        {btn('new', 'NEW')}
        {btn('old', 'OLD')}
      </div>
    </div>
  );
}

/** Raids whose stage has a NEW background to compare against the old one. */
export const BG_TOGGLE_RAIDS: readonly string[] = ['nocturne_castle'];

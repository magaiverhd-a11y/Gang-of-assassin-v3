import { useEffect, useState } from 'react';
import {
  BG_VERSION_RAIDS,
  getEffectiveBgVersion,
  setBgVersion,
  subscribeBgVersion,
  type BgVersion,
} from '../game/bgVersionChoice';
import { isVersionedRaid, raidFamilyId } from '../game/raidVersions';

/** @deprecated Use BG_VERSION_RAIDS; kept so existing imports keep working. */
export const BG_TOGGLE_RAIDS = BG_VERSION_RAIDS;
export { BG_VERSION_RAIDS };

/** Small "Background: NEW / OLD" switch for the raid selection screen (tappable on phone, clickable on PC). */
export function BgVersionToggle({ raidId: rawRaidId }: { raidId: string }) {
  // Versioned raids (Frostwarden) store one choice for the whole map entry.
  const raidId = raidFamilyId(rawRaidId);
  const versioned = isVersionedRaid(raidId);
  const [v, setV] = useState<BgVersion>(() => getEffectiveBgVersion(raidId));
  useEffect(() => {
    setV(getEffectiveBgVersion(raidId));
    return subscribeBgVersion((id, next) => {
      if (id === raidId) setV(next);
    });
  }, [raidId]);
  const pick = (next: BgVersion) => {
    setBgVersion(raidId, next);
  };
  const btn = (id: BgVersion, label: string) => (
    <button
      type="button"
      data-testid={`bg-version-${id}`}
      onClick={() => pick(id)}
      aria-pressed={v === id}
      className={`min-h-[32px] min-w-[56px] px-2.5 font-mono text-[11px] font-bold tracking-wider border ${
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
      <span className="text-[10px] font-mono uppercase tracking-wider text-[#9aa2b8]">{versioned ? 'Map version:' : 'Background:'}</span>
      <div className="inline-flex" role="group" aria-label={versioned ? 'Map version' : 'Background version'}>
        {btn('new', 'NEW')}
        {btn('old', 'OLD')}
      </div>
    </div>
  );
}

import { Lock, Play } from 'lucide-react';
import { getTrashBestFloor, isGameBeaten, isTrashTowerTestUnlock, isTrashTowerUnlocked } from '../game/trashTower/trashTowerState';
import { TRASH_BOSS_EVERY } from '../game/trashTower/trashTowerGen';
import { getTrashMapPool } from '../game/trashTower/trashPool';

/** Code-built tower emblem: a leaning stack of junk floors. */
export function TrashTowerEmblem({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="18" y="50" width="28" height="9" fill="#3f3a2e" stroke="#a3a08a" strokeWidth="1.2" />
      <rect x="20" y="40" width="25" height="10" fill="#4b4536" stroke="#a3a08a" strokeWidth="1.2" transform="rotate(-3 32 45)" />
      <rect x="21" y="30" width="23" height="10" fill="#3b4a3a" stroke="#a3a08a" strokeWidth="1.2" transform="rotate(4 32 35)" />
      <rect x="22" y="20" width="21" height="10" fill="#4a3a46" stroke="#a3a08a" strokeWidth="1.2" transform="rotate(-5 32 25)" />
      <rect x="24" y="11" width="17" height="9" fill="#38404f" stroke="#a3a08a" strokeWidth="1.2" transform="rotate(6 32 15)" />
      <path d="M27 11L32 4L38 11Z" fill="#84cc16" stroke="#d9f99d" strokeWidth="1" />
      <circle cx="27" cy="44" r="1.8" fill="#fde047" />
      <circle cx="37" cy="34" r="1.8" fill="#f472b6" />
      <circle cx="29" cy="24" r="1.8" fill="#67e8f9" />
      <path d="M10 58h44" stroke="#65a30d" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

interface TrashTowerEntryProps {
  onStart: () => void;
  disabled?: boolean;
}

/** Map selection entry, set apart from the normal maps. Unlocks after beating the game. */
export function TrashTowerEntry({ onStart, disabled }: TrashTowerEntryProps) {
  const unlocked = isTrashTowerUnlocked();
  const testUnlock = !isGameBeaten() && isTrashTowerTestUnlock();
  const best = getTrashBestFloor();
  const maps = getTrashMapPool().map((m) => m.label).join(', ');
  return (
    <div className="mt-4 pt-3 border-t-2 border-dashed border-[#4d7c0f]/70" data-testid="trash-tower-entry">
      <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#a3e635] mb-2">
        ★ Separate · After the game
      </div>
      <div
        className={`p-3 border-2 flex items-center gap-3 ${
          unlocked ? 'bg-[#141a0e] border-[#84cc16]' : 'bg-[#0d0f0b] border-[#2f3a1f] opacity-70'
        }`}
        style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(132,204,22,0.06) 0 8px, transparent 8px 16px)' }}
      >
        <TrashTowerEmblem />
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-[#ecfccb]" style={{ fontFamily: 'var(--font-display)' }}>
              Infinite Trash Tower
            </span>
            {testUnlock && (
              <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#713f12] text-[#fde68a] border border-[#f59e0b]/60">
                TEST UNLOCK
              </span>
            )}
            {best > 0 && <span className="text-[10px] font-mono text-[#bef264]">Best: Floor {best}</span>}
          </div>
          <p className="text-[11px] text-[#c7d2b4] leading-snug">
            Endless floors built at random from old maps' tiles, full of their creatures plus deleted ones. A mini boss
            opens every floor; a big boss every {TRASH_BOSS_EVERY} floors, then climb on or leave.
          </p>
          <p className="text-[10px] font-mono text-[#a3b18a]">
            Maps in the tower: {maps}
          </p>
          {!unlocked && (
            <p className="inline-flex items-center gap-1 text-[10px] font-mono text-[#fca5a5]">
              <Lock className="w-3 h-3" /> Beat the game (clear the Eclipse Gauntlet) to unlock
            </p>
          )}
        </div>
        <button
          type="button"
          disabled={!unlocked || disabled}
          onClick={onStart}
          className="shrink-0 px-3 py-2 bg-[#3f6212] hover:brightness-115 disabled:opacity-40 border border-[#d9f99d]/40 text-white text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
        >
          {unlocked ? <Play className="w-3.5 h-3.5 fill-current" /> : <Lock className="w-3.5 h-3.5" />}
          Climb
        </button>
      </div>
    </div>
  );
}

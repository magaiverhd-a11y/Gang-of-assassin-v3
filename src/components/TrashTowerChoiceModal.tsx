import { TrashTowerEmblem } from './TrashTowerEntry';

interface TrashTowerChoiceModalProps {
  floor: number;
  best: number;
  onKeepClimbing: () => void;
  onLeave: () => void;
}

/** Shown after every 5th-floor big boss of the Infinite Trash Tower. */
export function TrashTowerChoiceModal({ floor, best, onKeepClimbing, onLeave }: TrashTowerChoiceModalProps) {
  return (
    <div className="absolute inset-0 bg-[#080a10]/90 flex items-center justify-center p-4 z-30" data-testid="trash-choice">
      <div className="max-w-md w-full bg-[#11160c] border-2 border-[#84cc16] p-5 space-y-4">
        <div className="flex items-center gap-3">
          <TrashTowerEmblem className="w-12 h-12" />
          <div>
            <h2 className="text-xl font-bold text-[#d9f99d]" style={{ fontFamily: 'var(--font-display)' }}>
              Floor {floor} cleared
            </h2>
            <div className="text-[11px] font-mono text-[#a3e635]">Best floor: {best}</div>
          </div>
        </div>
        <p className="text-sm text-[#e8e4dc] leading-relaxed">
          The big boss is down. Keep climbing for tougher floors, or leave the tower now and go back to map selection.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            className="border border-[#84cc16] bg-[#3f6212] text-[#ecfccb] py-3 font-bold cursor-pointer"
            onClick={onKeepClimbing}
          >
            Keep climbing
          </button>
          <button
            type="button"
            className="border border-[#8c273e] bg-[#4a1018] text-[#ff6b8b] py-3 font-bold cursor-pointer"
            onClick={onLeave}
          >
            Leave the tower
          </button>
        </div>
      </div>
    </div>
  );
}

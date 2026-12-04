import { X } from 'lucide-react';
import { BASE_ELEMENT_ORDER, BASE_ELEMENTS } from '../game/elementFusions';
import { BaseElementId, HudSnapshot } from '../game/types';

interface ElementPickerModalProps {
  hud: HudSnapshot;
  onChoose: (id: BaseElementId) => void;
  onClose: () => void;
}

/** Next level (5, 10, 15...) where a raid offers an element choice. */
export function nextElementOfferLevel(level: number): number {
  return Math.ceil((level + 1) / 5) * 5;
}

export function ElementPickerModal({ hud, onChoose, onClose }: ElementPickerModalProps) {
  const fused = Boolean(hud.combinedElement);
  const inCamp = hud.inCamp;
  const current = hud.baseElements[0];
  const activeName = hud.combinedElement
    ? hud.combinedElement.replace(/_/g, ' ')
    : current
      ? BASE_ELEMENTS[current].name
      : null;
  const nextLv = nextElementOfferLevel(hud.level);

  return (
    <div className="absolute inset-0 bg-[#080a10]/90 flex items-center justify-center p-2 sm:p-3 z-30">
      <div className="max-w-4xl w-full bg-[#11141f] border border-[#3b2f55] p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
            <h2
              className="text-base font-bold text-[#e9d5ff]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {fused ? `Affinity · ${activeName}` : 'Choose Affinity'}
            </h2>
            <span className="text-[11px] font-mono text-[#9aa2b8]">
              {fused
                ? `Fused · Next Lv ${nextLv}`
                : !inCamp
                  ? `Active: ${activeName ?? 'None'} · Pick in Camp`
                  : `${activeName ? `Active: ${activeName} · ` : ''}Upgrades every 5 levels`}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close element picker"
            className="p-1.5 text-[#9aa2b8] hover:text-white border border-[#2c334a] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 sm:gap-2">
          {BASE_ELEMENT_ORDER.map((id) => {
            const def = BASE_ELEMENTS[id];
            const selected = current === id && !fused;
            return (
              <button
                key={id}
                type="button"
                disabled={fused || !inCamp}
                onClick={() => onChoose(id)}
                className={`text-left px-2.5 py-2 border space-y-1 transition-colors ${
                  fused
                    ? 'opacity-70 cursor-default border-[#2a3148] bg-[#12151f]'
                    : selected
                      ? 'border-[#e9d5ff] bg-[#1c1630] cursor-pointer'
                      : 'border-[#2a3148] bg-[#151927] hover:border-[#a78bfa] cursor-pointer'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-3 h-3 rounded-full shrink-0 border border-white/70"
                    style={{ background: def.primaryColor, boxShadow: `0 0 7px ${def.primaryColor}` }}
                  />
                  <span
                    className="text-xs sm:text-sm font-bold text-[#f3efe6] truncate"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {def.name}
                  </span>
                  {selected && <span className="ml-auto text-[10px] font-mono text-[#e9d5ff]">ON</span>}
                </div>
                <p className="text-[11px] text-[#c5cede] leading-tight line-clamp-2">{def.shortDesc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

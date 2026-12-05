import React, { useState } from 'react';
import {
  CV_CAMERA_PRESETS,
  CV_TEST_STAGE_LABEL,
  CastlevaniaFeelState,
  getCastlevaniaFeel,
  setCastlevaniaFeel,
} from '../game/castlevaniaFeel';

/**
 * Always-on test control. Original leaves every number alone.
 * Castlevania feel is applied by the game loop only on Nocturne Castle stage 1.
 */
export function CastlevaniaFeelToggle(): React.ReactElement {
  const [feel, setFeel] = useState<CastlevaniaFeelState>(() => getCastlevaniaFeel());

  const commit = (next: CastlevaniaFeelState) => {
    setCastlevaniaFeel(next);
    setFeel(getCastlevaniaFeel());
  };

  const cv = feel.mode === 'castlevania';

  const modeBtn = (mode: CastlevaniaFeelState['mode'], label: string) => {
    const on = feel.mode === mode;
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => commit({ ...feel, mode })}
        className={`px-2 py-1 text-[11px] font-semibold tracking-wide border ${
          on
            ? mode === 'castlevania'
              ? 'bg-[#3b1d2a] border-[#e11d48] text-[#fecdd3]'
              : 'bg-[#1c2436] border-[#93c5fd] text-[#e0f2fe]'
            : 'bg-[#12141c] border-[#2c3348] text-[#9aa3b8] hover:text-white'
        }`}
      >
        {label}
      </button>
    );
  };

  const flagBtn = (key: 'hitStop' | 'screenShake' | 'hurtBlink', label: string) => {
    const on = feel[key];
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => commit({ ...feel, [key]: !on })}
        className={`px-1.5 py-0.5 text-[10px] border ${
          on
            ? 'bg-[#2a2318] border-[#e5a93c] text-[#fde68a]'
            : 'bg-[#12141c] border-[#2c3348] text-[#8b93a7]'
        }`}
      >
        {label} {on ? 'on' : 'off'}
      </button>
    );
  };

  return (
    <div
      className="pointer-events-auto absolute bottom-2 left-2 z-30 max-w-[min(560px,94%)] bg-[#0b0d13]/92 border border-[#3a2a33] px-2 py-1.5 text-[#f3efe6] shadow-lg"
      data-snd-skip
    >
      <div className="flex flex-wrap items-center gap-1">
        <span className="text-[10px] uppercase tracking-[0.14em] text-[#e5a93c] mr-1">Feel</span>
        {modeBtn('original', 'Original')}
        {modeBtn('castlevania', 'Castlevania')}
      </div>
      {cv && (
        <div className="mt-1 flex flex-wrap items-center gap-1">
          {flagBtn('hitStop', 'Hit-stop')}
          {flagBtn('screenShake', 'Shake')}
          {flagBtn('hurtBlink', 'Hurt blink')}
        </div>
      )}
      {cv && (
        <div className="mt-1 flex flex-wrap items-center gap-1">
          <span className="text-[10px] uppercase tracking-[0.14em] text-[#e5a93c] mr-1">Camera</span>
          {CV_CAMERA_PRESETS.map((preset) => {
            const on = feel.camera === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={on}
                onClick={() => commit({ ...feel, camera: preset.id })}
                className={`px-1.5 py-0.5 text-[10px] border ${
                  on
                    ? 'bg-[#3b1d2a] border-[#e11d48] text-[#fecdd3]'
                    : 'bg-[#12141c] border-[#2c3348] text-[#9aa3b8] hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}
      <div className="mt-1 text-[10px] leading-snug text-[#b7b1a6]">
        {cv
          ? `Castlevania feel is live only on ${CV_TEST_STAGE_LABEL}. Camera Original is the real game camera. Mid zoom is halfway to v1 close. Other stages stay original.`
          : 'Original: current movement, combat, and camera.'}
      </div>
    </div>
  );
}

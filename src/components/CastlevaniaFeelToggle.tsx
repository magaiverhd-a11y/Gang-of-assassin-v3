import React, { useState } from 'react';
import { cameraDistanceFar, setCameraDistanceFar } from '../game/castlevaniaFeel';

/**
 * One camera button. Normal is the real Original camera.
 * Far shows 30% more of the room, then the same button comes back.
 */
export function CastlevaniaFeelToggle(): React.ReactElement {
  const [far, setFar] = useState<boolean>(() => cameraDistanceFar());

  const toggle = () => {
    setCameraDistanceFar(!far);
    setFar(cameraDistanceFar());
  };

  return (
    <div
      className="pointer-events-auto absolute bottom-2 left-2 z-30 bg-[#0b0d13]/92 border border-[#3a2a33] px-2 py-1.5 text-[#f3efe6] shadow-lg"
      data-snd-skip
    >
      <button
        type="button"
        aria-pressed={far}
        onClick={toggle}
        className={`px-2 py-1 text-[11px] font-semibold tracking-wide border ${
          far
            ? 'bg-[#3b1d2a] border-[#e11d48] text-[#fecdd3]'
            : 'bg-[#1c2436] border-[#93c5fd] text-[#e0f2fe]'
        }`}
      >
        Camera {far ? 'Far' : 'Normal'}
      </button>
    </div>
  );
}

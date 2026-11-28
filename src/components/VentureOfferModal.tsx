interface VentureOfferModalProps {
  ventureForthCount: number;
  onAccept: () => void;
  onDecline: () => void;
}

/** Offered after the raids required before Eclipse, up to two times in a run. */
export function VentureOfferModal({ ventureForthCount, onAccept, onDecline }: VentureOfferModalProps) {
  const next = ventureForthCount + 1;
  const effect =
    next === 1
      ? 'The first Venture Forth gives every enemy extra elemental resistances.'
      : 'The second Venture Forth keeps those resistances and adds an immunity.';
  return (
    <div className="absolute inset-0 bg-[#080a10]/92 flex items-center justify-center p-4 z-30">
      <div className="max-w-lg w-full bg-[#11141f] border border-[#e5a93c] p-5 space-y-4">
        <h2 className="text-xl font-bold text-[#e5a93c]" style={{ fontFamily: 'var(--font-display)' }}>
          Venture Forth
        </h2>
        <p className="text-sm text-[#e8e4dc] leading-relaxed">
          Eclipse can wait. Venture Forth {next} of 2 adds 4 more raids before the final raid. {effect} Enemy HP and
          speed keep compounding across those raids.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            className="border border-[#e5a93c] bg-[#7a4a10] text-[#fde68a] py-3 font-bold"
            onClick={onAccept}
          >
            Venture Forth
          </button>
          <button type="button" className="border border-[#8c273e] bg-[#4a1018] text-[#ff6b8b] py-3 font-bold" onClick={onDecline}>
            Face Eclipse
          </button>
        </div>
      </div>
    </div>
  );
}

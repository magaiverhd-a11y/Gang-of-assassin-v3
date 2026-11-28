import { useMemo, useState } from 'react';
import { RAID_CHALLENGES, RaidChallengeId, challengeReward } from '../game/raidChallenges';

interface ChallengePickModalProps {
  raidName: string;
  oneLifeLocked: boolean;
  onConfirm: (ids: RaidChallengeId[]) => void;
  onCancel: () => void;
}

/** Pick any of the seven raid challenges before the raid starts. */
export function ChallengePickModal({ raidName, oneLifeLocked, onConfirm, onCancel }: ChallengePickModalProps) {
  const [on, setOn] = useState<RaidChallengeId[]>(() => (oneLifeLocked ? ['one_life'] : []));

  const selected = useMemo(() => {
    const set = new Set(on);
    if (oneLifeLocked) set.add('one_life');
    return RAID_CHALLENGES.filter((c) => set.has(c.id)).map((c) => c.id);
  }, [on, oneLifeLocked]);

  const reward = challengeReward(selected);

  const toggle = (id: RaidChallengeId) => {
    if (id === 'one_life' && oneLifeLocked) return;
    setOn((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="absolute inset-0 bg-[#080a10]/92 overflow-y-auto z-30">
      <div className="max-w-3xl w-full mx-auto my-3 bg-[#11141f] border border-[#2f3750] p-4 space-y-3">
        <div>
          <h2 className="text-lg font-bold text-[#e5a93c]" style={{ fontFamily: 'var(--font-display)' }}>
            Raid challenges
          </h2>
          <p className="text-xs text-[#9aa2b8] mt-1">
            {raidName}. Turn on any of the seven. Bonuses add together. All seven is +180% gold and +70% relic chance.
            The chest bump stops at Grand Raid Relic.
          </p>
        </div>
        <div className="grid gap-2">
          {RAID_CHALLENGES.map((mod) => {
            const active = selected.includes(mod.id);
            const locked = mod.id === 'one_life' && oneLifeLocked;
            const bits = [
              mod.goldPct ? `+${mod.goldPct}% gold` : '',
              mod.relicChance ? `+${mod.relicChance}% relic chance` : '',
              mod.chestBump ? `chest +${mod.chestBump}` : '',
              mod.shardPct ? `+${mod.shardPct}% shards` : '',
            ].filter(Boolean);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => toggle(mod.id)}
                className={`text-left p-3 border ${active ? 'border-[#e5a93c] bg-[#1a2034]' : 'border-[#2a324a] bg-[#151927]'}`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 w-6 h-6 shrink-0 border flex items-center justify-center text-[#e5a93c] ${
                      active ? 'border-[#e5a93c] bg-[#332714]' : 'border-[#4a5270]'
                    }`}
                  >
                    {active ? '✓' : ''}
                  </span>
                  <span className="min-w-0">
                    <span className="font-bold text-[#f3efe6]" style={{ fontFamily: 'var(--font-display)' }}>
                      {mod.name}
                    </span>
                    <span className="ml-2 text-[11px] text-[#e5a93c]">{mod.tag}</span>
                    {locked && <span className="ml-2 text-[11px] text-[#fde68a]">Locked on for this run</span>}
                    <p className="text-xs text-[#9aa2b8] mt-1">{mod.description}</p>
                    <p className="text-[11px] text-[#fde68a] mt-1">{bits.join(' · ')}</p>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="border border-[#2f3750] bg-[#0d1019] p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          <div>
            <b className="block text-[#e5a93c] text-lg">+{reward.goldPct}%</b>
            <span className="text-[11px] text-[#9aa2b8]">Gold</span>
          </div>
          <div>
            <b className="block text-[#e5a93c] text-lg">+{reward.relicChance}%</b>
            <span className="text-[11px] text-[#9aa2b8]">Relic chance</span>
          </div>
          <div className="col-span-2">
            <b className="block text-[#e5a93c] text-sm">{reward.chestName}</b>
            <span className="text-[11px] text-[#9aa2b8]">Chest tier</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" className="flex-1 border border-[#343e59] py-3 text-sm" onClick={onCancel}>
            Back
          </button>
          <button
            type="button"
            className="flex-1 border border-[#e5a93c] bg-[#7a4a10] text-[#fde68a] py-3 text-sm font-bold"
            onClick={() => onConfirm(selected)}
          >
            Start raid
          </button>
        </div>
      </div>
    </div>
  );
}

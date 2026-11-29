import React, { useMemo, useState } from 'react';
import {
  Clock,
  Crown,
  Flame,
  HeartOff,
  Lock,
  Shield,
  Skull,
  Sparkles,
  Swords,
  Check,
  X,
} from 'lucide-react';
import {
  RAID_CHALLENGES,
  type RaidChallengeDef,
  type RaidChallengeId,
  challengeReward,
} from '../game/raidChallenges';

import type { CoopGameMode } from '../game/types';

interface ChallengePickModalProps {
  raidName: string;
  oneLifeLocked: boolean;
  coopPartySize?: number;
  coopMode?: CoopGameMode;
  onConfirm: (ids: RaidChallengeId[]) => void;
  onCancel: () => void;
}

const CHALLENGE_META: Record<
  RaidChallengeId,
  {
    shortLabel: string;
    accent: string;
    glow: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  thick_horde: {
    shortLabel: 'Horde',
    accent: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.35)',
    icon: Shield,
  },
  elite_surge: {
    shortLabel: 'Elites',
    accent: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.35)',
    icon: Crown,
  },
  no_healing: {
    shortLabel: 'No Heal',
    accent: '#fb7185',
    glow: 'rgba(251, 113, 133, 0.35)',
    icon: HeartOff,
  },
  cursed_forced: {
    shortLabel: 'Cursed',
    accent: '#22d3ee',
    glow: 'rgba(34, 211, 238, 0.35)',
    icon: Sparkles,
  },
  timer: {
    shortLabel: 'Clock',
    accent: '#f97316',
    glow: 'rgba(249, 115, 22, 0.35)',
    icon: Clock,
  },
  elemental_surge: {
    shortLabel: 'Surge',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.35)',
    icon: Flame,
  },
  one_life: {
    shortLabel: '1 Life',
    accent: '#ef4444',
    glow: 'rgba(239, 68, 68, 0.42)',
    icon: Skull,
  },
};

export function ChallengePickModal({
  raidName,
  oneLifeLocked,
  coopPartySize = 1,
  coopMode = 'standard',
  onConfirm,
  onCancel,
}: ChallengePickModalProps) {
  const [selected, setSelected] = useState<Set<RaidChallengeId>>(
    () => new Set<RaidChallengeId>(oneLifeLocked ? ['one_life'] : [])
  );
  const [focusedId, setFocusedId] = useState<RaidChallengeId>(RAID_CHALLENGES[0].id);

  const toggle = (id: RaidChallengeId) => {
    setFocusedId(id);
    if (id === 'one_life' && oneLifeLocked) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAll = () => {
    setSelected(new Set(RAID_CHALLENGES.map((c) => c.id)));
  };

  const clearAll = () => {
    setSelected(new Set<RaidChallengeId>(oneLifeLocked ? ['one_life'] : []));
  };

  const activeList = useMemo(() => [...selected], [selected]);
  const reward = useMemo(() => challengeReward(activeList), [activeList]);
  const focusedDef: RaidChallengeDef = useMemo(
    () => RAID_CHALLENGES.find((c) => c.id === focusedId) ?? RAID_CHALLENGES[0],
    [focusedId]
  );
  const focusedMeta = CHALLENGE_META[focusedDef.id];
  const FocusedIcon = focusedMeta.icon;
  const focusedActive = selected.has(focusedDef.id);
  const focusedLocked = focusedDef.id === 'one_life' && oneLifeLocked;

  return (
    <div className="absolute inset-0 bg-[#07090f]/90 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 z-30">
      <div className="max-w-2xl w-full bg-[#111522] border border-[#2f364d] shadow-[0_18px_60px_rgba(0,0,0,0.75)] p-4 sm:p-5 flex flex-col gap-3.5">
        {/* Top Row: Raid Header + Quick Toggles */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e5a93c]">
                Raid Challenges
              </span>
              {coopPartySize > 1 && (
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#1e1b4b] border border-[#818cf8]/50 text-[#c7d2fe]">
                  {coopPartySize}P Co-Op
                </span>
              )}
              {coopMode === 'assassination' && (
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#2b1019] border border-[#f43f5e]/60 text-[#fda4af]">
                  {coopPartySize === 1 ? 'SOLO ASSASSINATION' : 'ASSASSINATION'}
                </span>
              )}
              <span className="text-[10px] font-mono text-[#7c859e]">
                {activeList.length}/{RAID_CHALLENGES.length} Active
              </span>
            </div>
            <h2
              className="text-lg sm:text-xl font-bold text-[#f3efe6] truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {raidName}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={selectAll}
              className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider bg-[#1a2033] hover:bg-[#242c44] border border-[#343f5c] text-[#cbd5e1]"
            >
              All
            </button>
            <button
              type="button"
              onClick={clearAll}
              className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider bg-[#161a28] hover:bg-[#1f2538] border border-[#2c334a] text-[#9aa2b8]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close challenges"
              className="p-1.5 text-[#9aa2b8] hover:text-white bg-[#161a28] border border-[#2c334a]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* One-Page Selectable Icon Row (All 7 Challenges Visible At Once!) */}
        <div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#8e97b0] mb-1.5 flex items-center justify-between">
            <span>Select challenge icons to activate · hover or click for details</span>
            <span className="text-[#e5a93c] hidden sm:inline">Bonuses stack</span>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {RAID_CHALLENGES.map((mod) => {
              const meta = CHALLENGE_META[mod.id];
              const Icon = meta.icon;
              const isOn = selected.has(mod.id);
              const isFocused = focusedId === mod.id;
              const locked = mod.id === 'one_life' && oneLifeLocked;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onMouseEnter={() => setFocusedId(mod.id)}
                  onFocus={() => setFocusedId(mod.id)}
                  onClick={() => toggle(mod.id)}
                  title={`${mod.name}: ${mod.description}`}
                  className={`relative flex flex-col items-center justify-center gap-1.5 py-2.5 px-1.5 border transition-all select-none ${
                    isOn
                      ? 'bg-[#1c2235]'
                      : isFocused
                        ? 'bg-[#171c2c] border-[#525f82]'
                        : 'bg-[#121623] border-[#262d42] hover:border-[#3e4a69]'
                  }`}
                  style={{
                    borderColor: isOn ? meta.accent : isFocused ? `${meta.accent}88` : undefined,
                    boxShadow: isOn
                      ? `0 0 18px ${meta.glow}, inset 0 0 14px ${meta.glow}`
                      : isFocused
                        ? `inset 0 0 10px ${meta.glow}`
                        : undefined,
                  }}
                >
                  {/* Active / Locked corner pip */}
                  <span
                    className={`absolute top-1 right-1 w-4 h-4 flex items-center justify-center text-[9px] font-bold border ${
                      locked
                        ? 'bg-[#451a1a] border-[#ef4444] text-[#fca5a5]'
                        : isOn
                          ? 'bg-[#e5a93c] border-[#fde68a] text-[#11141f]'
                          : 'bg-[#0c0f18] border-[#2b3248] text-transparent'
                    }`}
                  >
                    {locked ? <Lock className="w-2.5 h-2.5" /> : <Check className="w-2.5 h-2.5" />}
                  </span>

                  <div
                    className="w-9 h-9 flex items-center justify-center border"
                    style={{
                      color: isOn ? '#ffffff' : meta.accent,
                      backgroundColor: isOn ? `${meta.accent}2e` : '#0d101a',
                      borderColor: isOn ? meta.accent : `${meta.accent}55`,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[10px] font-mono font-semibold tracking-tight truncate max-w-full ${
                      isOn ? 'text-[#f8fafc]' : 'text-[#9aa2b8]'
                    }`}
                  >
                    {meta.shortLabel}
                  </span>
                  <span className="text-[9px] font-mono text-[#e5a93c] leading-none">
                    +{mod.goldPct}%g
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Challenge Info Panel for Hovered / Selected Icon */}
        <div
          className="bg-[#0c0f18] border p-3.5 transition-colors"
          style={{
            borderColor: focusedActive ? `${focusedMeta.accent}aa` : '#2a3147',
            boxShadow: focusedActive ? `inset 0 0 24px ${focusedMeta.glow}` : undefined,
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div
                className="w-11 h-11 shrink-0 flex items-center justify-center border"
                style={{
                  color: focusedMeta.accent,
                  backgroundColor: `${focusedMeta.accent}1f`,
                  borderColor: `${focusedMeta.accent}77`,
                }}
              >
                <FocusedIcon className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="text-sm font-bold text-[#f3efe6]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {focusedDef.name}
                  </span>
                  <span
                    className="text-[10px] font-mono px-1.5 py-0.5 border"
                    style={{
                      color: focusedMeta.accent,
                      borderColor: `${focusedMeta.accent}55`,
                      backgroundColor: `${focusedMeta.accent}14`,
                    }}
                  >
                    {focusedDef.tag}
                  </span>
                  {focusedLocked && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#451a1a] border border-[#ef4444]/60 text-[#fca5a5]">
                      LOCKED FOR RUN
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#b8c0d4] mt-1 leading-relaxed">
                  {focusedDef.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={focusedLocked}
              onClick={() => toggle(focusedDef.id)}
              className={`shrink-0 px-3 py-1.5 text-[11px] font-mono font-bold uppercase tracking-wider border transition-colors ${
                focusedLocked
                  ? 'bg-[#2a151b] border-[#7f1d1d] text-[#fca5a5] cursor-not-allowed'
                  : focusedActive
                    ? 'bg-[#2a2216] border-[#e5a93c] text-[#fde68a] hover:bg-[#382d1c]'
                    : 'bg-[#192033] border-[#3d4a6b] text-[#e2e8f0] hover:border-[#e5a93c]'
              }`}
            >
              {focusedLocked ? 'Locked' : focusedActive ? 'Active ✓' : 'Enable'}
            </button>
          </div>

          {/* Individual Modifier Bonus Strip */}
          <div className="mt-2.5 pt-2 border-t border-[#1e2436] flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono">
            <span className="text-[#7c859e] uppercase text-[10px]">This Challenge:</span>
            {focusedDef.goldPct > 0 && (
              <span className="text-[#facc15]">+{focusedDef.goldPct}% Gold</span>
            )}
            {focusedDef.relicChance > 0 && (
              <span className="text-[#38bdf8]">+{focusedDef.relicChance}% Relic Chance</span>
            )}
            {focusedDef.chestBump > 0 && (
              <span className="text-[#f59e0b]">+{focusedDef.chestBump} Chest Tier</span>
            )}
            {focusedDef.shardPct > 0 && (
              <span className="text-[#c084fc]">+{focusedDef.shardPct}% Shards</span>
            )}
          </div>
        </div>

        {/* Combined Rewards Summary + Launch Controls */}
        <div className="bg-[#0e121d] border border-[#2a3147] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-[#8e97b0] uppercase text-[10px]">Total Bonus:</span>
            <span className="text-[#facc15] font-bold">Gold +{reward.goldPct}%</span>
            <span className="text-[#38bdf8] font-bold">Relic +{reward.relicChance}%</span>
            <span className="text-[#c084fc] font-bold">Shards +{reward.shardPct}%</span>
          </div>
          <span className="text-[#e5a93c] font-semibold">Chest: {reward.chestName}</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#161a28] hover:bg-[#1e2436] border border-[#2c334a] text-[#9aa2b8]"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => onConfirm(activeList)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-[#c82333] hover:bg-[#dc2626] border border-[#fb7185]/40 text-white shadow-[0_0_20px_rgba(200,35,51,0.35)] transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Swords className="w-4 h-4" />
            {coopPartySize > 1
              ? coopMode === 'assassination'
                ? `Launch ${coopPartySize}P Assassination Raid`
                : `Launch ${coopPartySize}P Co-Op Raid`
              : coopMode === 'assassination'
                ? activeList.length === 0
                  ? 'Launch Solo Assassination Raid'
                  : `Launch Assassination (${activeList.length} Challenge${activeList.length > 1 ? 's' : ''})`
                : activeList.length === 0
                  ? 'Start Standard Raid'
                  : `Start Raid (${activeList.length} Challenge${activeList.length > 1 ? 's' : ''})`}
          </button>
        </div>
      </div>
    </div>
  );
}

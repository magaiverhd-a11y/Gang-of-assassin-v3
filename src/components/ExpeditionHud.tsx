import React from 'react';
import {
  Check,
  Compass,
  Crown,
  Flame,
  KeyRound,
  Map as MapIcon,
  MessageSquare,
  RotateCcw,
  ScrollText,
  Skull,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { CHARACTERS } from '../game/defaults';
import {
  EXPEDITION_REGIONS,
  type ExpeditionHudSnapshot,
} from '../game/coopExpedition';

interface ExpeditionHudProps {
  expedition: ExpeditionHudSnapshot;
  mapOpen: boolean;
  onToggleMap: () => void;
  onDismissDialogue: () => void;
  onRematch: () => void;
  onReturnToCamp: () => void;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

export const ExpeditionHud: React.FC<ExpeditionHudProps> = ({
  expedition,
  mapOpen,
  onToggleMap,
  onDismissDialogue,
  onRematch,
  onReturnToCamp,
}) => {
  const bossPct = Math.max(
    0,
    Math.min(100, (expedition.miserableBossHp / Math.max(1, expedition.miserableBossMaxHp)) * 100)
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-20 select-none">
      {/* TOP-CENTER PILGRIMAGE CHRONICLE BAR */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 max-w-[96%]">
        <div className="pointer-events-auto bg-[#0b0d14]/94 border border-[#3a334e] px-3 py-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 shadow-[0_6px_24px_rgba(0,0,0,0.68)]">
          <div className="flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span
              className="text-[11px] font-bold tracking-wider text-[#f3efe6] uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {expedition.chapterTitle}
            </span>
            <span className="font-mono text-[10px] text-[#94a3b8] tabular-nums">
              ({expedition.journeyPct}%)
            </span>
          </div>

          <span className="text-[#334155]">|</span>

          {/* Shared Soul Embers */}
          <div
            className="flex items-center gap-1 font-mono text-[11px] tabular-nums"
            title="Shared Soul Embers — Respawn at the last lit Bonfire if you fall"
          >
            <Flame className="w-3.5 h-3.5 text-[#fb923c]" />
            <span className={expedition.embersLeft <= 1 ? 'text-[#fb7185] font-bold' : 'text-[#fde68a] font-bold'}>
              {expedition.embersLeft}/{expedition.maxEmbers}
            </span>
          </div>

          {/* Sun-Seals */}
          <div
            className="flex items-center gap-1 font-mono text-[11px] tabular-nums"
            title="Sun-Seal Shrines awakened — each breaks -10% of Malakor's Abyssal Armor"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#34d399]" />
            <span className="text-[#6ee7b7] font-bold">
              {expedition.totalRunesLit}/{expedition.totalRunesPossible}
            </span>
            <span className="text-[#64748b] text-[10px]">SEALS</span>
          </div>

          {/* Quest NPCs */}
          <div
            className="flex items-center gap-1 font-mono text-[11px] tabular-nums"
            title="Wayfarer NPCs spoken to along The Pilgrimage of Ashenvale"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#fbbf24]" />
            <span className="text-[#fde68a] font-bold">
              {expedition.npcsAided}/{expedition.npcsTotal}
            </span>
            <span className="text-[#64748b] text-[10px]">NPCS</span>
          </div>

          {/* Secrets */}
          <div
            className="flex items-center gap-1 font-mono text-[11px] tabular-nums"
            title="Hidden false walls & secret reliquaries discovered"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#fcd34d]" />
            <span className="text-[#fde68a] font-bold">
              {expedition.totalSecretsFound}/{expedition.totalSecretsPossible}
            </span>
          </div>

          <span className="font-mono text-[10px] text-[#94a3b8] tabular-nums">
            {formatTime(expedition.elapsedSeconds)}
          </span>

          {/* Collapsible Pilgrimage Map Toggle [M] */}
          <button
            type="button"
            onClick={onToggleMap}
            className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
              mapOpen
                ? 'bg-[#2a1d0d] border-[#f59e0b] text-[#fde68a]'
                : 'bg-[#121624] border-[#334155] text-[#cbd5e1] hover:border-[#f59e0b]/70 hover:text-[#fde68a]'
            }`}
          >
            <MapIcon className="w-3 h-3" />
            <span>Map [M]</span>
          </button>
        </div>

        {/* Discovery / Region / Bonfire / Boss Phase Banner */}
        {expedition.discoveryToast && !expedition.completed && !expedition.failed && (
          <div className="bg-[#120e1a]/95 border-y border-[#e5a93c]/75 px-6 py-2 text-center shadow-[0_0_26px_rgba(229,169,60,0.28)]">
            <div
              className="text-xs sm:text-sm font-bold tracking-[0.16em] text-[#fde68a] uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {expedition.discoveryToast}
            </div>
            {expedition.discoveryToastSub && (
              <div className="text-[10px] font-mono text-[#cbd5e1] mt-0.5">
                {expedition.discoveryToastSub}
              </div>
            )}
          </div>
        )}
      </div>

      {/* TOP-LEFT QUEST JOURNAL + FELLOWSHIP ROSTER */}
      <div className="absolute top-14 left-3 flex flex-col gap-2 w-[212px]">
        {/* Compact Quest Objectives Panel */}
        <div className="bg-[#0b0d14]/90 border border-[#2f2b42] p-2 space-y-1">
          <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-wider text-[#f59e0b] border-b border-[#1f2233] pb-1">
            <span className="inline-flex items-center gap-1 font-bold">
              <ScrollText className="w-3 h-3" />
              Grand Quest
            </span>
            <span className="text-[#94a3b8] tabular-nums">{expedition.journeyPct}%</span>
          </div>

          <ul className="space-y-1 text-[10px] font-mono">
            <li className="flex items-center gap-1.5">
              <span className={expedition.questAccepted ? 'text-[#34d399]' : 'text-[#facc15]'}>
                {expedition.questAccepted ? <Check className="w-3 h-3" /> : '›'}
              </span>
              <span className={expedition.questAccepted ? 'text-[#64748b] line-through' : 'text-[#fde68a]'}>
                Speak to Elder Aldric
              </span>
            </li>
            <li className="flex items-center justify-between gap-1">
              <span className="flex items-center gap-1.5 min-w-0">
                <span className={expedition.totalRunesLit >= expedition.totalRunesPossible ? 'text-[#34d399]' : 'text-[#38bdf8]'}>
                  {expedition.totalRunesLit >= expedition.totalRunesPossible ? <Check className="w-3 h-3" /> : '›'}
                </span>
                <span className={expedition.totalRunesLit >= expedition.totalRunesPossible ? 'text-[#64748b] line-through' : 'text-[#e2e8f0]'}>
                  Awaken Sun-Seals
                </span>
              </span>
              <span className="text-[#6ee7b7] tabular-nums shrink-0">
                {expedition.totalRunesLit}/{expedition.totalRunesPossible}
              </span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className={expedition.miserableBossSlain ? 'text-[#34d399]' : 'text-[#fb7185]'}>
                {expedition.miserableBossSlain ? <Check className="w-3 h-3" /> : '›'}
              </span>
              <span className={expedition.miserableBossSlain ? 'text-[#64748b] line-through' : 'text-[#e2e8f0]'}>
                Slay Malakor (Sanctum)
              </span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className={expedition.completed ? 'text-[#34d399]' : expedition.rewardChestUnlocked ? 'text-[#fde047]' : 'text-[#64748b]'}>
                {expedition.completed ? <Check className="w-3 h-3" /> : '›'}
              </span>
              <span
                className={
                  expedition.completed
                    ? 'text-[#64748b] line-through'
                    : expedition.rewardChestUnlocked
                      ? 'text-[#fde047] font-bold'
                      : 'text-[#94a3b8]'
                }
              >
                Claim Sovereign Vault
              </span>
            </li>
            {/* Side Quest: Forgemaster Torin's Astral Ore */}
            <li className="flex items-center gap-1.5 pt-1 border-t border-[#1e2336]">
              <span className={expedition.astralOreTurnedIn ? 'text-[#34d399]' : expedition.hasAstralOre ? 'text-[#38bdf8]' : 'text-[#64748b]'}>
                {expedition.astralOreTurnedIn ? <Check className="w-3 h-3" /> : '·'}
              </span>
              <span
                className={
                  expedition.astralOreTurnedIn
                    ? 'text-[#64748b] line-through'
                    : expedition.hasAstralOre
                      ? 'text-[#7dd3fc] font-bold'
                      : 'text-[#94a3b8]'
                }
              >
                {expedition.astralOreTurnedIn
                  ? 'Torin’s Astral Blade'
                  : expedition.hasAstralOre
                    ? 'Return Ore to Torin!'
                    : 'Side: Crag Astral Ore'}
              </span>
            </li>
          </ul>
        </div>

        {/* 2–3P Adventure Fellowship Roster */}
        {expedition.allies.length > 0 && (
          <div className="bg-[#0b0d14]/88 border border-[#2a2f45] p-2 space-y-1.5">
            <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-wider text-[#94a3b8] border-b border-[#1e2436] pb-1">
              <span className="inline-flex items-center gap-1">
                <Users className="w-3 h-3 text-[#38bdf8]" />
                Fellowship ({expedition.partySize}P)
              </span>
              <span className="text-[#64748b] truncate max-w-[92px]">{expedition.checkpointName}</span>
            </div>
            {expedition.allies.map((ally) => {
              const hpPct = Math.max(0, Math.min(100, (ally.hp / Math.max(1, ally.maxHp)) * 100));
              return (
                <div key={ally.id} className="space-y-0.5">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className={ally.alive ? 'text-[#e2e8f0] font-semibold' : 'text-[#fbbf24] font-bold'}>
                      {ally.name.replace(' [BOT]', '')}
                    </span>
                    {ally.alive ? (
                      <span className="text-[#94a3b8] tabular-nums">
                        {ally.hp}/{ally.maxHp}
                      </span>
                    ) : (
                      <span className="text-[#fde047] font-bold">
                        {ally.nearPlayer ? 'PRESS [E]!' : 'DOWNED'}
                      </span>
                    )}
                  </div>
                  <div className="h-1.5 w-full bg-[#1a1f30] overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        !ally.alive ? 'bg-[#f59e0b]' : hpPct > 45 ? 'bg-[#38bdf8]' : 'bg-[#f43f5e]'
                      }`}
                      style={{ width: `${ally.alive ? hpPct : 100}%` }}
                    />
                  </div>
                  <div className="text-[9px] font-mono text-[#64748b]">
                    {CHARACTERS[ally.characterId]?.name ?? ally.characterId}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* IN-WORLD NPC DIALOGUE CARD (BOTTOM-CENTER) */}
      {expedition.activeDialogue && !expedition.completed && !expedition.failed && (
        <div className="pointer-events-auto absolute bottom-5 left-1/2 -translate-x-1/2 w-[min(640px,94%)] bg-[#0c0e17]/96 border border-[#e5a93c]/75 p-4 shadow-[0_14px_40px_rgba(0,0,0,0.82)] space-y-2.5 z-30">
          <div className="flex items-start justify-between gap-3 border-b border-[#25283d] pb-2">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="text-sm sm:text-base font-bold text-[#fde68a] tracking-wide"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {expedition.activeDialogue.npcName}
                </span>
                <span className="text-[10px] font-mono text-[#94a3b8] uppercase">
                  · {expedition.activeDialogue.npcRole}
                </span>
              </div>
              <div className="text-[11px] font-mono text-[#fb923c] mt-0.5">
                {expedition.activeDialogue.title}
              </div>
            </div>
            <button
              type="button"
              onClick={onDismissDialogue}
              className="px-2.5 py-1 bg-[#1b1f30] hover:bg-[#272d45] border border-[#475569] text-[10px] font-mono font-bold text-[#f3efe6] cursor-pointer shrink-0"
            >
              Continue [E]
            </button>
          </div>

          <p className="text-xs sm:text-[13px] text-[#e2e8f0] leading-relaxed">
            &ldquo;{expedition.activeDialogue.body}&rdquo;
          </p>

          {expedition.activeDialogue.rewardText && (
            <div className="bg-[#18130b] border border-[#f59e0b]/45 px-2.5 py-1.5 text-[11px] font-mono text-[#fde68a]">
              {expedition.activeDialogue.rewardText}
            </div>
          )}
        </div>
      )}

      {/* MISERABLE FINAL BOSS SOULS-LIKE HEALTH & PHASE BAR */}
      {expedition.miserableBossActive &&
        !expedition.activeDialogue &&
        !expedition.completed &&
        !expedition.failed && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(640px,92%)] bg-[#0c070b]/94 border border-[#9f1239] px-4 py-2.5 shadow-[0_0_32px_rgba(190,18,60,0.38)]">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <Skull className="w-4 h-4 text-[#fb7185] shrink-0" />
                <span
                  className="text-xs sm:text-sm font-bold tracking-wider text-[#ffe4e6] truncate"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {expedition.miserableBossName}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0 font-mono text-[10px]">
                <span className="px-1.5 py-0.5 bg-[#4c0519] border border-[#fb7185]/50 text-[#fda4af] font-bold">
                  PHASE {expedition.miserableBossPhase === 1 ? 'I' : expedition.miserableBossPhase === 2 ? 'II' : 'III · ENRAGED'}
                </span>
                {expedition.totalRunesLit > 0 && (
                  <span className="text-[#6ee7b7]">
                    -{expedition.totalRunesLit * 10}% SEAL BREAK
                  </span>
                )}
                <span className="text-[#fecdd3] tabular-nums font-bold">
                  {expedition.miserableBossHp}/{expedition.miserableBossMaxHp}
                </span>
              </div>
            </div>
            <div className="relative h-3 bg-[#1f0a11] border border-[#881337] overflow-hidden">
              <div
                className={`h-full transition-all duration-150 ${
                  expedition.miserableBossPhase === 3
                    ? 'bg-gradient-to-r from-[#be123c] via-[#f43f5e] to-[#fb923c]'
                    : expedition.miserableBossPhase === 2
                      ? 'bg-gradient-to-r from-[#881337] to-[#e11d48]'
                      : 'bg-gradient-to-r from-[#7f1d1d] to-[#dc2626]'
                }`}
                style={{ width: `${bossPct}%` }}
              />
              <div className="absolute top-0 bottom-0 left-[33.3%] w-px bg-[#0b070b]/85" />
              <div className="absolute top-0 bottom-0 left-[66.6%] w-px bg-[#0b070b]/85" />
            </div>
          </div>
        )}

      {/* COLLAPSIBLE PANORAMIC PILGRIMAGE WORLD JOURNEY MAP ([M]) */}
      {mapOpen && !expedition.completed && !expedition.failed && (
        <div className="pointer-events-auto absolute inset-0 bg-[#05070d]/82 flex items-center justify-center p-4 z-30">
          <div className="max-w-5xl w-full bg-[#0d1019] border border-[#e5a93c]/60 p-4 space-y-3 shadow-[0_20px_60px_rgba(0,0,0,0.88)]">
            <div className="flex items-center justify-between border-b border-[#252b40] pb-2">
              <div>
                <h3
                  className="text-base sm:text-lg font-bold text-[#fde68a] tracking-wider uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  The Pilgrimage of Ashenvale · World Journey Map
                </h3>
                <p className="text-[11px] font-mono text-[#94a3b8]">
                  Continuous 15,600px Adventure · Currently in {expedition.chapterTitle} ({expedition.journeyPct}% traversed)
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleMap}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#181d2c] hover:bg-[#232b40] border border-[#3b4561] text-xs font-mono text-[#e2e8f0] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Close [M]
              </button>
            </div>

            {/* Panoramic 6-Region Strip + Landmark Plot */}
            <div className="relative bg-[#070910] border border-[#23293f] h-56 overflow-hidden">
              {/* 6 Region Bands */}
              {EXPEDITION_REGIONS.map((reg) => {
                const leftPct = (reg.startX / expedition.worldWidth) * 100;
                const widthPct = ((reg.endX - reg.startX) / expedition.worldWidth) * 100;
                const isHere = reg.numeral === expedition.regionNumeral;
                return (
                  <div
                    key={reg.index}
                    className="absolute top-0 bottom-0 border-r border-[#1f263b]"
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      background: isHere ? `${reg.accent}12` : 'transparent',
                    }}
                  >
                    <div className="px-1.5 pt-1.5 text-[9px] font-mono truncate" style={{ color: reg.accent }}>
                      <span className="font-bold">{reg.numeral}</span> · {reg.name.split(' ')[0]}
                    </div>
                  </div>
                );
              })}

              {/* Horizon Road Line */}
              <div
                className="absolute left-0 right-0 h-px bg-[#334155]"
                style={{ top: `${(1320 / expedition.worldHeight) * 100}%` }}
              />

              {/* Landmarks (NPCs, Bonfires, Sun-Seals, Astral Ore, Mini-Bosses, Malakor, Vault) */}
              {expedition.landmarks.map((lm) => {
                const lx = Math.max(1.5, Math.min(98.5, (lm.x / expedition.worldWidth) * 100));
                const ly = Math.max(18, Math.min(88, (lm.y / expedition.worldHeight) * 100));
                const styleByKind =
                  lm.kind === 'npc'
                    ? lm.done
                      ? 'bg-[#34d399] border-[#064e3b]'
                      : 'bg-[#facc15] border-[#78350f]'
                    : lm.kind === 'bonfire'
                      ? lm.done
                        ? 'bg-[#fb923c] border-[#fef08a]'
                        : 'bg-[#57534e] border-[#a8a29e]'
                      : lm.kind === 'seal'
                        ? lm.done
                          ? 'bg-[#10b981] border-[#a7f3d0]'
                          : 'bg-[#0f766e] border-[#5eead4]'
                        : lm.kind === 'ore'
                          ? lm.done
                            ? 'bg-[#475569] border-[#94a3b8]'
                            : 'bg-[#38bdf8] border-[#e0f2fe]'
                          : lm.kind === 'miniboss'
                            ? lm.done
                              ? 'bg-[#475569] border-[#64748b]'
                              : 'bg-[#f97316] border-[#ffedd5]'
                            : lm.kind === 'boss'
                              ? lm.done
                                ? 'bg-[#475569] border-[#64748b]'
                                : 'bg-[#e11d48] border-[#ffe4e6]'
                              : 'bg-[#fde047] border-[#ffffff]';
                const sizeCls = lm.kind === 'boss' || lm.kind === 'reward' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5';
                return (
                  <div
                    key={lm.id}
                    title={`${lm.label}${lm.done ? ' (Completed)' : ''}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 border ${sizeCls} ${styleByKind}`}
                    style={{ left: `${lx}%`, top: `${ly}%` }}
                  />
                );
              })}

              {/* Fellowship Allies */}
              {expedition.allies.map((a) => {
                const ax = Math.max(1, Math.min(99, (a.x / expedition.worldWidth) * 100));
                const ay = Math.max(18, Math.min(88, (a.y / expedition.worldHeight) * 100));
                return (
                  <div
                    key={a.id}
                    title={a.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#38bdf8] border border-white"
                    style={{ left: `${ax}%`, top: `${ay}%` }}
                  />
                );
              })}

              {/* Player Marker */}
              <div
                title="You are here"
                className="absolute -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border-2 border-[#f59e0b] shadow-[0_0_10px_#fde047]"
                style={{
                  left: `${Math.max(1, Math.min(99, (expedition.playerX / expedition.worldWidth) * 100))}%`,
                  top: `${Math.max(18, Math.min(88, (expedition.playerY / expedition.worldHeight) * 100))}%`,
                }}
              />
            </div>

            {/* Map Legend & Progress */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#cbd5e1]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-white border border-[#f59e0b]" /> You
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#facc15]" /> Quest NPCs ({expedition.npcsAided}/{expedition.npcsTotal})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#fb923c]" /> Bonfires
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#10b981]" /> Sun-Seals ({expedition.totalRunesLit}/{expedition.totalRunesPossible})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#38bdf8]" /> Astral Ore
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#f97316]" /> Mini-Bosses ({expedition.miniBossesSlain}/{expedition.miniBossesTotal})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#e11d48]" /> Malakor
                </span>
              </div>
              <span className="text-[#94a3b8]">Checkpoint: {expedition.checkpointName}</span>
            </div>
          </div>
        </div>
      )}

      {/* EXPEDITION VICTORY / TRAGEDY OVERLAY */}
      {(expedition.completed || expedition.failed) && (
        <div className="pointer-events-auto absolute inset-0 bg-[#07080e]/88 flex items-center justify-center p-4 z-30">
          <div
            className={`max-w-lg w-full bg-[#10121c] border p-6 text-center space-y-4 ${
              expedition.completed ? 'border-[#e5a93c]' : 'border-[#9f1239]'
            }`}
          >
            <div className="flex flex-col items-center gap-2">
              {expedition.completed ? (
                <Crown className="w-10 h-10 text-[#fde047]" />
              ) : (
                <Skull className="w-10 h-10 text-[#fb7185]" />
              )}
              <h2
                className={`text-2xl font-bold tracking-wider uppercase ${
                  expedition.completed ? 'text-[#fde68a]' : 'text-[#fda4af]'
                }`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {expedition.completed ? 'Pilgrimage Complete · Sovereign Crown Claimed' : 'The Embers Have Faded'}
              </h2>
              <p className="text-xs font-mono text-[#94a3b8]">
                {expedition.completed
                  ? `Your ${expedition.partySize}-Hero fellowship crossed all 6 regions of Ashenvale, broke Malakor the Unforgiven, and claimed the Sovereign Vault!`
                  : `Fell in ${expedition.chapterTitle} (${expedition.journeyPct}% traversed) with no Soul Embers remaining.`}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-[#090b12] border border-[#23283d] p-3 font-mono text-xs tabular-nums">
              <div>
                <div className="text-[10px] text-[#64748b] uppercase">Time</div>
                <div className="text-[#f3efe6] font-bold mt-0.5">{formatTime(expedition.elapsedSeconds)}</div>
              </div>
              <div>
                <div className="text-[10px] text-[#64748b] uppercase">NPCs Aided</div>
                <div className="text-[#fde68a] font-bold mt-0.5">
                  {expedition.npcsAided}/{expedition.npcsTotal}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#64748b] uppercase">Sun-Seals</div>
                <div className="text-[#6ee7b7] font-bold mt-0.5">
                  {expedition.totalRunesLit}/{expedition.totalRunesPossible}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#64748b] uppercase">Secrets</div>
                <div className="text-[#fcd34d] font-bold mt-0.5">
                  {expedition.totalSecretsFound}/{expedition.totalSecretsPossible}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#64748b] uppercase">Mini-Bosses</div>
                <div className="text-[#fb923c] font-bold mt-0.5">
                  {expedition.miniBossesSlain}/{expedition.miniBossesTotal}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#64748b] uppercase">Revives</div>
                <div className="text-[#38bdf8] font-bold mt-0.5">{expedition.allyRevives}</div>
              </div>
            </div>

            {expedition.completed && (
              <div className="bg-[#1b160d] border border-[#e5a93c]/55 px-3 py-2.5 text-xs font-mono text-[#fde68a] flex items-center justify-center gap-2">
                <Crown className="w-4 h-4 text-[#facc15] shrink-0" />
                <span>
                  Grand Quest Spoils: +{expedition.rewardGold} Gold · +{expedition.rewardShards} Shards · +{expedition.rewardBossCores} Boss Cores!
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onRematch}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7c2d12] hover:bg-[#9a3412] border border-[#fb923c]/60 text-[#ffedd5] text-xs font-mono font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Embark Again
              </button>
              <button
                type="button"
                onClick={onReturnToCamp}
                className="px-4 py-2 bg-[#1e2436] hover:bg-[#2a334c] border border-[#475569] text-[#f3efe6] text-xs font-mono font-bold cursor-pointer"
              >
                Return to Base Camp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

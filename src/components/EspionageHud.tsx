import { Check, Crosshair, Eye, EyeOff, FileText, Map, RotateCcw, ShieldOff, Skull, Users } from 'lucide-react';
import { ESPIONAGE_FLOORS, type EspionageHudSnapshot } from '../game/espionageContract';
import { CHARACTERS } from '../game/defaults';

interface EspionageHudProps {
  esp: EspionageHudSnapshot;
  blueprintOpen: boolean;
  onToggleBlueprint: () => void;
  onReplay: () => void;
  onReturnCamp: () => void;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

export function EspionageHud({
  esp,
  blueprintOpen,
  onToggleBlueprint,
  onReplay,
  onReturnCamp,
}: EspionageHudProps) {
  const targetsDone = esp.targets.filter((t) => t.eliminated).length;
  const targetsTotal = esp.targets.length;
  const intelDone = esp.intel.filter((i) => i.collected).length;
  const intelTotal = esp.intel.length;

  const alertTone =
    esp.alertState === 'HUNTED'
      ? 'text-rose-400 border-rose-500/60'
      : esp.alertState === 'SUSPICIOUS'
        ? 'text-amber-300 border-amber-500/50'
        : 'text-emerald-300 border-emerald-500/40';

  const alertBarColor =
    esp.alertState === 'HUNTED'
      ? 'bg-rose-500'
      : esp.alertState === 'SUSPICIOUS'
        ? 'bg-amber-400'
        : 'bg-emerald-400';

  return (
    <div className="pointer-events-none fixed inset-0 z-30 select-none">
      {/* TOP-CENTER: Compact Espionage Contract Strip */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <div className="pointer-events-auto flex items-center gap-4 px-4 py-2 bg-[#090b12]/90 border border-slate-700/80 shadow-xl backdrop-blur-sm">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono tracking-wider text-slate-400">
              {esp.currentFloorCode} · {esp.currentFloorName}
            </span>
            <span className="text-xs font-cinzel font-semibold text-slate-100 whitespace-nowrap">
              The Velvet Bastille · {esp.missionLabel}
            </span>
          </div>

          <div className="h-7 w-px bg-slate-700/70" />

          {/* Alert Level & Explicit Status */}
          <div className="flex flex-col min-w-[116px]">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono tabular-nums">
              <span className={esp.alertState === 'HUNTED' ? 'text-rose-400 font-bold' : esp.alertState === 'SUSPICIOUS' ? 'text-amber-300 font-bold' : 'text-emerald-300 font-bold'}>
                {esp.alertState}
              </span>
              <span className="text-slate-400">Spotted {esp.timesSpotted}</span>
            </div>
            <div className={`mt-1 h-1.5 w-full bg-slate-800 border ${alertTone} overflow-hidden`}>
              <div
                className={`h-full transition-all duration-200 ${alertBarColor}`}
                style={{ width: `${Math.max(4, Math.min(100, Math.round(esp.alarmLevel)))}%` }}
              />
            </div>
          </div>

          <div className="h-7 w-px bg-slate-700/70" />

          {/* Objectives Summary (Clean unboxed metadata) */}
          <div className="flex items-center gap-3 text-[11px] font-mono tabular-nums text-slate-200">
            {esp.requireTargets && (
              <span className={targetsDone >= targetsTotal ? 'text-emerald-300' : 'text-rose-300'}>
                Targets {targetsDone}/{targetsTotal}
              </span>
            )}
            {esp.requireTargets && esp.requireIntel && <span className="text-slate-600">·</span>}
            {esp.requireIntel && (
              <span className={intelDone >= intelTotal ? 'text-emerald-300' : 'text-amber-300'}>
                Intel {intelDone}/{intelTotal}
              </span>
            )}
            <span className="text-slate-600">·</span>
            <span className="text-slate-300">{formatClock(esp.elapsedSeconds)}</span>
          </div>

          <div className="h-7 w-px bg-slate-700/70" />

          {/* Blueprint Map Toggle Button ([M]) */}
          <button
            type="button"
            onClick={onToggleBlueprint}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              blueprintOpen
                ? 'bg-slate-200 text-slate-950 border-slate-200 font-semibold'
                : 'bg-slate-900/90 text-slate-200 border-slate-600 hover:border-slate-400 hover:text-white'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Blueprint [M]</span>
          </button>
        </div>

        {/* Extraction Ready Banner */}
        {esp.extractionUnlocked && !esp.completed && !esp.failed && (
          <div className="px-4 py-1 bg-emerald-950/90 border border-emerald-500/70 text-[11px] font-mono text-emerald-200 tracking-wide">
            CONTRACT FULFILLED · Escape to B1 West Dock or 4F East Roof Beacon [E]
          </div>
        )}

        {/* Transient Event Toast */}
        {esp.toastTitle && !esp.completed && !esp.failed && (
          <div className="px-5 py-2 bg-[#0a0d16]/95 border border-slate-500/70 text-center shadow-2xl">
            <div className="text-xs font-cinzel font-bold text-amber-200 tracking-wide">
              {esp.toastTitle}
            </div>
            {esp.toastSub && (
              <div className="text-[11px] font-mono text-slate-300 mt-0.5">
                {esp.toastSub}
              </div>
            )}
          </div>
        )}
      </div>

      {/* TOP-LEFT: Compact Dossier Checklist + Stealth Cell Roster */}
      <div className="absolute top-20 left-3 w-60 flex flex-col gap-2">
        <div className="bg-[#090b12]/88 border border-slate-700/75 px-3 py-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pb-1.5 border-b border-slate-800">
            <span className="text-slate-200 font-semibold">Contract Dossier</span>
            <span>{esp.playerHidden ? 'HIDDEN' : 'EXPOSED'}</span>
          </div>

          {/* Targets */}
          {esp.requireTargets && (
            <div className="mt-2 space-y-1">
              <div className="text-[10px] font-mono text-rose-300/90 flex items-center gap-1.5">
                <Crosshair className="w-3 h-3" />
                <span>Assassination Targets</span>
              </div>
              {esp.targets.map((t) => (
                <div
                  key={t.id}
                  className={`flex items-center justify-between text-[11px] font-mono ${
                    t.eliminated ? 'text-slate-500 line-through' : 'text-slate-200'
                  }`}
                >
                  <span className="truncate">{t.title}</span>
                  <span className="shrink-0 ml-2 text-[10px] text-slate-400">
                    {t.eliminated ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 inline" />
                    ) : (
                      t.floorCode
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Intel Relics */}
          {esp.requireIntel && (
            <div className="mt-2.5 space-y-1">
              <div className="text-[10px] font-mono text-amber-300/90 flex items-center gap-1.5">
                <FileText className="w-3 h-3" />
                <span>Intelligence Relics</span>
              </div>
              {esp.intel.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between text-[11px] font-mono ${
                    item.collected ? 'text-slate-500 line-through' : 'text-slate-200'
                  }`}
                >
                  <span className="truncate">{item.name}</span>
                  <span className="shrink-0 ml-2 text-[10px] text-slate-400">
                    {item.collected ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 inline" />
                    ) : (
                      item.floorCode
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Sabotage Optional Bonus */}
          <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400 tabular-nums">
            <span className="flex items-center gap-1">
              <ShieldOff className="w-3 h-3 text-sky-400" />
              Alarms Sabotaged
            </span>
            <span className="text-slate-200">
              {esp.sabotagesDone}/{esp.sabotagesTotal}
            </span>
          </div>
        </div>

        {/* Co-Op Stealth Cell Allies */}
        {esp.allies.length > 0 && (
          <div className="bg-[#090b12]/88 border border-slate-700/75 px-3 py-2 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pb-1 border-b border-slate-800">
              <span className="flex items-center gap-1.5 text-slate-200 font-semibold">
                <Users className="w-3 h-3" />
                Shadow Cell ({esp.partySize}P)
              </span>
              <span>Silent: {esp.silentKills}</span>
            </div>
            {esp.allies.map((a) => {
              const hpPct = Math.max(0, Math.min(100, Math.round((a.hp / Math.max(1, a.maxHp)) * 100)));
              const charLabel = CHARACTERS[a.characterId]?.name ?? a.characterId;
              return (
                <div key={a.id} className="space-y-0.5">
                  <div className="flex items-center justify-between text-[10px] font-mono tabular-nums">
                    <span className="text-slate-200 truncate">{a.name.replace(' [BOT]', '')}</span>
                    <span className={!a.alive ? 'text-amber-300 font-bold' : a.hidden ? 'text-sky-300' : 'text-slate-400'}>
                      {!a.alive
                        ? a.nearPlayer
                          ? 'REVIVE [E]'
                          : 'DOWNED'
                        : a.hidden
                          ? 'HIDDEN'
                          : `${a.hp}/${a.maxHp}`}
                    </span>
                  </div>
                  <div className="h-1 bg-slate-800 overflow-hidden">
                    <div
                      className={a.alive ? 'h-full bg-sky-400' : 'h-full bg-rose-700'}
                      style={{ width: `${a.alive ? hpPct : 100}%` }}
                    />
                  </div>
                  <div className="text-[9px] font-mono text-slate-500">{charLabel}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* COLLAPSIBLE ARCHITECTURAL PALACE BLUEPRINT ([M] KEY) */}
      {blueprintOpen && !esp.completed && !esp.failed && (
        <div className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-6">
          <div className="w-full max-w-4xl bg-[#080b13] border border-slate-600 shadow-2xl p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h2 className="font-cinzel text-base font-bold text-slate-100">
                  Architectural Blueprint · The Velvet Bastille
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  5 Interconnected Stories · {esp.hidingSpotCount} Hiding Spots · Live Guard Patrol Positions
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleBlueprint}
                className="px-3 py-1.5 text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 cursor-pointer"
              >
                Close [M]
              </button>
            </div>

            {/* 5-Story Cross-Section SVG Map */}
            <div className="mt-4 bg-[#05070d] border border-slate-800 p-3">
              <svg
                viewBox={`0 0 ${esp.worldWidth} ${esp.worldHeight}`}
                className="w-full h-auto max-h-[380px] block"
                role="img"
                aria-label="Palace floorplan blueprint"
              >
                {/* Floor Guide Lines & Labels */}
                {ESPIONAGE_FLOORS.map((fl) => (
                  <g key={fl.code}>
                    <line
                      x1={40}
                      y1={fl.y}
                      x2={esp.worldWidth - 40}
                      y2={fl.y}
                      stroke="#334155"
                      strokeWidth={10}
                    />
                    <text
                      x={70}
                      y={fl.y - 36}
                      fill="#94a3b8"
                      fontSize="58"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      {fl.code} · {fl.name}
                    </text>
                  </g>
                ))}

                {/* Extraction Points */}
                {esp.extractionPoints.map((ex) => (
                  <g key={ex.id}>
                    <rect
                      x={ex.x - 44}
                      y={ex.y - 94}
                      width={88}
                      height={88}
                      fill={esp.extractionUnlocked ? 'rgba(52, 211, 153, 0.25)' : 'rgba(100, 116, 139, 0.15)'}
                      stroke={esp.extractionUnlocked ? '#34d399' : '#64748b'}
                      strokeWidth={10}
                    />
                    <text
                      x={ex.x}
                      y={ex.y - 110}
                      textAnchor="middle"
                      fill={esp.extractionUnlocked ? '#6ee7b7' : '#94a3b8'}
                      fontSize="48"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      EXT
                    </text>
                  </g>
                ))}

                {/* Live Guard Patrol Dots */}
                {esp.blueprintGuards.map((g, i) => (
                  <circle
                    key={i}
                    cx={g.x}
                    cy={g.y - 35}
                    r={g.isTarget ? 38 : 22}
                    fill={g.isTarget ? '#f43f5e' : g.alerted ? '#ef4444' : '#f59e0b'}
                    opacity={g.isTarget ? 0.95 : 0.72}
                  />
                ))}

                {/* Uncollected Intel Relics */}
                {esp.intel.map((item) =>
                  item.collected ? null : (
                    <polygon
                      key={item.id}
                      points={`${item.x},${item.y - 82} ${item.x + 38},${item.y - 44} ${item.x},${item.y - 6} ${item.x - 38},${item.y - 44}`}
                      fill="#fbbf24"
                      stroke="#fef3c7"
                      strokeWidth={8}
                    />
                  )
                )}

                {/* Active Targets Crosshair Rings */}
                {esp.requireTargets &&
                  esp.targets.map((t) =>
                    t.eliminated ? null : (
                      <g key={t.id}>
                        <circle
                          cx={t.x}
                          cy={t.y - 42}
                          r={58}
                          fill="none"
                          stroke="#fb7185"
                          strokeWidth={10}
                        />
                        <text
                          x={t.x}
                          y={t.y - 115}
                          textAnchor="middle"
                          fill="#fda4af"
                          fontSize="48"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="700"
                        >
                          {t.title}
                        </text>
                      </g>
                    )
                  )}

                {/* Co-Op Allies */}
                {esp.allies.map((a) => (
                  <circle
                    key={a.id}
                    cx={a.x}
                    cy={a.y - 40}
                    r={32}
                    fill={a.alive ? '#38bdf8' : '#94a3b8'}
                    stroke="#0f172a"
                    strokeWidth={8}
                  />
                ))}

                {/* Local Player Marker */}
                <circle
                  cx={esp.playerX}
                  cy={esp.playerY - 40}
                  r={44}
                  fill="#22d3ee"
                  stroke="#ffffff"
                  strokeWidth={12}
                />
              </svg>
            </div>

            {/* Legend (Clean inline text metadata, no pills) */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-slate-300">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-cyan-300">Cyan · Your Cell</span>
                <span className="text-rose-400">Crimson Ring · Contract Target</span>
                <span className="text-amber-300">Gold Diamond · Intel Relic</span>
                <span className="text-amber-500">Amber Dot · Patrol Guard</span>
                <span className="text-emerald-300">Green Box · Extraction</span>
              </div>
              <span className="text-slate-400">Tip: Drop down grates [Down + Jump] for silent drop-assassinations</span>
            </div>
          </div>
        </div>
      )}

      {/* END-OF-CONTRACT SUMMARY / MISSION FAILED MODAL */}
      {(esp.completed || esp.failed) && (
        <div className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-[#090c14] border border-slate-600 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <div className={`text-xs font-mono tracking-widest ${esp.completed ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {esp.completed ? 'CONTRACT FULFILLED' : 'CONTRACT COMPROMISED'}
                </div>
                <h2 className="font-cinzel text-2xl font-bold text-slate-100 mt-1">
                  {esp.completed ? 'The Velvet Bastille Infiltrated' : 'Agent Fallen in the Palace'}
                </h2>
              </div>
              <div className="text-slate-400">
                {esp.completed ? <EyeOff className="w-8 h-8 text-emerald-400" /> : <Skull className="w-8 h-8 text-rose-500" />}
              </div>
            </div>

            <div className="mt-4 py-3 px-4 bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">Stealth Rating</span>
              <span className={`font-cinzel text-lg font-bold ${esp.completed ? 'text-amber-300' : 'text-rose-400'}`}>
                {esp.grade}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
              <div className="bg-slate-900/50 border border-slate-800 px-3 py-2 flex justify-between">
                <span className="text-slate-400">Mission Time</span>
                <span className="text-slate-100">{formatClock(esp.elapsedSeconds)}</span>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 px-3 py-2 flex justify-between">
                <span className="text-slate-400">Times Spotted</span>
                <span className={esp.timesSpotted === 0 ? 'text-emerald-300' : 'text-rose-300'}>
                  {esp.timesSpotted}
                </span>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 px-3 py-2 flex justify-between">
                <span className="text-slate-400">Silent Kills</span>
                <span className="text-slate-100">{esp.silentKills}</span>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 px-3 py-2 flex justify-between">
                <span className="text-slate-400">Guards Ghosted</span>
                <span className="text-emerald-300">{esp.guardsBypassed}</span>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 px-3 py-2 flex justify-between">
                <span className="text-slate-400">Targets Down</span>
                <span className="text-slate-100">
                  {targetsDone}/{targetsTotal}
                </span>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 px-3 py-2 flex justify-between">
                <span className="text-slate-400">Intel Stolen</span>
                <span className="text-slate-100">
                  {intelDone}/{intelTotal}
                </span>
              </div>
            </div>

            {esp.completed && esp.extractedAtName && (
              <div className="mt-3 text-xs font-mono text-emerald-300/90 flex items-center gap-2">
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>Extracted cleanly via {esp.extractedAtName} · +280 Gold & +10 Shards awarded</span>
              </div>
            )}

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={onReplay}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-800 hover:bg-rose-700 text-white text-xs font-mono font-semibold border border-rose-500/60 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Contract</span>
              </button>
              <button
                type="button"
                onClick={onReturnCamp}
                className="flex-1 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-mono font-semibold border border-slate-600 cursor-pointer transition-colors"
              >
                Return to Camp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

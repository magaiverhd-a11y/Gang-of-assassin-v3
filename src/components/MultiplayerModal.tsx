import React, { useState } from 'react';
import {
  Bot,
  Copy,
  Check,
  Crown,
  Eye,
  Flame,
  LogOut,
  Plus,
  RefreshCw,
  ShieldAlert,
  Skull,
  Swords,
  Trash2,
  Users,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { CHARACTERS, CHARACTER_ORDER } from '../game/defaults';
import { getCoopDifficulty, getCoopSlotColor } from '../game/coopArena';
import type { CharacterId, CoopGameMode, PartyMemberConfig } from '../game/types';
import type { MultiplayerSnapshot } from '../game/multiplayerClient';

interface MultiplayerModalProps {
  mp: MultiplayerSnapshot;
  playerName: string;
  onPlayerNameChange: (name: string) => void;
  localParty: PartyMemberConfig[];
  coopMode: CoopGameMode;
  onSelectCoopMode: (mode: CoopGameMode) => void;
  isHost: boolean;
  currentCharacterId: CharacterId;
  onCreateRoom: () => void;
  onJoinRoom: (code: string) => void;
  onLeaveRoom: () => void;
  onRefreshRooms: () => void;
  onAddBot: (charId?: CharacterId) => void;
  onUpdateBot: (botId: string, charId: CharacterId) => void;
  onRemoveBot: (botId: string) => void;
  onQuickBotSquad: (totalPlayers: 2 | 3 | 4) => void;
  onPickRaid: () => void;
  onTestArenaNow: () => void;
  onClose: () => void;
}

export function MultiplayerModal({
  mp,
  playerName,
  onPlayerNameChange,
  localParty,
  coopMode,
  onSelectCoopMode,
  isHost,
  currentCharacterId,
  onCreateRoom,
  onJoinRoom,
  onLeaveRoom,
  onRefreshRooms,
  onAddBot,
  onUpdateBot,
  onRemoveBot,
  onQuickBotSquad,
  onPickRaid,
  onTestArenaNow,
  onClose,
}: MultiplayerModalProps) {
  const [joinCode, setJoinCode] = useState('');
  const [copied, setCopied] = useState(false);

  const inParty = localParty.length > 0;
  const partySize = Math.max(1, localParty.length);
  const diff = getCoopDifficulty(partySize);
  const roomCode = mp.room?.code ?? null;

  const handleCopyCode = () => {
    if (!roomCode) return;
    navigator.clipboard?.writeText(roomCode).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="absolute inset-0 bg-[#07090f]/90 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 z-30">
      <div className="max-w-3xl w-full bg-[#111522] border border-[#2f364d] shadow-[0_20px_60px_rgba(0,0,0,0.8)] p-4 sm:p-5 flex flex-col gap-3.5 max-h-[94vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#252c40] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e5a93c]">
                2–4 Player Co-Op & Colosseum Arena
              </span>
              <span
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-mono border ${
                  mp.connected
                    ? 'bg-[#0f2922] border-[#10b981]/50 text-[#6ee7b7]'
                    : 'bg-[#251b14] border-[#f59e0b]/40 text-[#fcd34d]'
                }`}
              >
                {mp.connected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                {mp.connected ? 'Live Server' : 'Offline Bot Mode'}
              </span>
            </div>
            <h2
              className="text-lg sm:text-xl font-bold text-[#f3efe6] mt-0.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Multiplayer Raid Hall
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close multiplayer modal"
            className="p-1.5 text-[#9aa2b8] hover:text-white bg-[#161a28] border border-[#2c334a]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Name Bar + Mode Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0c0f18] border border-[#242b3f] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-[#8e97b0] uppercase">Hunter Name:</span>
            <input
              type="text"
              value={playerName}
              maxLength={18}
              onChange={(e) => onPlayerNameChange(e.target.value)}
              className="bg-[#151a2b] border border-[#323b56] px-2.5 py-1 text-xs font-mono text-[#f3efe6] focus:outline-none focus:border-[#e5a93c] w-40"
              placeholder="Your Name"
            />
          </div>
          <div className="text-[11px] font-mono text-[#9aa2b8]">
            Hero: <span className="text-[#fde68a] font-semibold">{CHARACTERS[currentCharacterId].name}</span>
          </div>
        </div>

        {/* Multiplayer Game Mode Selector: Standard Co-Op vs Assassination Mode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={inParty && !isHost}
            onClick={() => onSelectCoopMode('standard')}
            className={`text-left p-3 border transition-all ${
              coopMode === 'standard'
                ? 'bg-[#161e31] border-[#38bdf8] shadow-[inset_0_0_18px_rgba(56,189,248,0.18)]'
                : 'bg-[#0c0f18] border-[#252c40] hover:border-[#3e4a69]'
            } disabled:opacity-60`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#f3efe6]">
                <Swords className="w-4 h-4 text-[#38bdf8]" />
                Standard Co-Op Raid
              </span>
              {coopMode === 'standard' && (
                <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase bg-[#0e293b] border border-[#38bdf8] text-[#7dd3fc]">
                  Selected
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#9aa2b8] mt-1 leading-snug">
              Full-speed combat with scaled enemy HP & extra foes, ending in a PvP Colosseum duel for the Boss Relic.
            </p>
          </button>

          <button
            type="button"
            disabled={inParty && !isHost}
            onClick={() => onSelectCoopMode('assassination')}
            className={`text-left p-3 border transition-all ${
              coopMode === 'assassination'
                ? 'bg-[#211019] border-[#fb7185] shadow-[inset_0_0_20px_rgba(244,63,94,0.25)]'
                : 'bg-[#0c0f18] border-[#252c40] hover:border-[#7f1d1d]'
            } disabled:opacity-60`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#fecdd3]">
                <Skull className="w-4 h-4 text-[#fb7185]" />
                Assassination Game
              </span>
              {coopMode === 'assassination' && (
                <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase bg-[#3b121b] border border-[#fb7185] text-[#fda4af]">
                  Selected
                </span>
              )}
            </div>
            <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-[10px] font-mono text-[#fda4af]">
              <span>-50% Player Speed</span>
              <span>-50% Normal Dmg</span>
              <span className="text-[#fde047] font-bold">+200% Assassination Dmg</span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[10px] font-mono text-[#cbd5e1]">
              <span className="inline-flex items-center gap-1">
                <Eye className="w-3 h-3 text-[#fbbf24]" />
                Long Narrow Cones
              </span>
              <span>· Slow Patrols</span>
              <span className="text-[#fde68a]">· Unaware Assassinate-able Bosses</span>
            </div>
          </button>
        </div>

        {mp.error && (
          <div className="px-3 py-2 bg-[#2b1218] border border-[#ef4444]/60 text-xs font-mono text-[#fca5a5]">
            {mp.error}
          </div>
        )}

        {/* Not in a party yet -> Create / Join / Quick Bot Squad */}
        {!inParty ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* Left: Host or Quick Bot Squad */}
            <div className="bg-[#0e121d] border border-[#2a3147] p-3.5 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#f3efe6]">
                  <Users className="w-4 h-4 text-[#e5a93c]" />
                  Host a Co-Op Party (2–4 Players)
                </div>
                <p className="text-xs text-[#9aa2b8] leading-relaxed">
                  Create a room code to invite friends, or fill empty slots with AI Testing Bots to test 2P, 3P, or 4P co-op difficulty and the post-raid PvP Arena solo.
                </p>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={onCreateRoom}
                  className="w-full py-2.5 px-4 bg-[#c82333] hover:bg-[#dc2626] border border-[#fb7185]/40 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <Plus className="w-4 h-4" />
                  Create Room Lobby
                </button>

                <div className="pt-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#8e97b0] mb-1.5 flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5 text-[#38bdf8]" />
                    Instant Testing Squads (With AI Bots)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([2, 3, 4] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => onQuickBotSquad(n)}
                        className="py-2 px-2 bg-[#161c2e] hover:bg-[#1f2842] border border-[#323d5d] hover:border-[#38bdf8] text-center transition-colors"
                      >
                        <div className="text-xs font-mono font-bold text-[#f8fafc]">{n}P Squad</div>
                        <div className="text-[10px] font-mono text-[#7dd3fc]">+{n - 1} Bot{n > 2 ? 's' : ''}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Join by Code + Open Rooms */}
            <div className="bg-[#0e121d] border border-[#2a3147] p-3.5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#f3efe6]">Join Existing Room</span>
                <button
                  type="button"
                  onClick={onRefreshRooms}
                  className="inline-flex items-center gap-1 text-[10px] font-mono text-[#9aa2b8] hover:text-[#e5a93c]"
                >
                  <RefreshCw className="w-3 h-3" />
                  Refresh
                </button>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinCode}
                  maxLength={6}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="CODE (e.g. ABCD)"
                  className="flex-1 bg-[#151a2b] border border-[#323b56] px-3 py-2 text-xs font-mono uppercase tracking-widest text-[#f3efe6] focus:outline-none focus:border-[#e5a93c]"
                />
                <button
                  type="button"
                  disabled={!joinCode.trim() || !mp.connected}
                  onClick={() => onJoinRoom(joinCode.trim().toUpperCase())}
                  className="px-4 py-2 bg-[#1e293b] hover:bg-[#334155] disabled:opacity-40 border border-[#475569] text-xs font-mono font-bold uppercase text-[#f8fafc]"
                >
                  Join
                </button>
              </div>

              <div className="flex-1 min-h-[110px] bg-[#0a0d15] border border-[#1f2538] p-2 space-y-1.5 overflow-y-auto max-h-40">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#6e7791] px-1">
                  Open Lobbies ({mp.openRooms.length})
                </div>
                {mp.openRooms.length === 0 ? (
                  <div className="text-[11px] font-mono text-[#64748b] px-1 py-4 text-center">
                    {mp.connected ? 'No open rooms yet — create one or spawn a Bot Squad!' : 'Connecting to room server…'}
                  </div>
                ) : (
                  mp.openRooms.map((r) => (
                    <div
                      key={r.code}
                      className="flex items-center justify-between gap-2 px-2 py-1.5 bg-[#131827] border border-[#26304b] text-xs font-mono"
                    >
                      <div className="min-w-0 flex items-center gap-1.5">
                        <span className="text-[#e5a93c] font-bold">{r.code}</span>
                        {r.mode === 'assassination' && (
                          <span className="px-1 py-0.2 text-[9px] bg-[#3b121b] border border-[#fb7185]/60 text-[#fda4af]">
                            STEALTH
                          </span>
                        )}
                        <span className="text-[#94a3b8] truncate">{r.hostName}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] text-[#cbd5e1]">{r.playerCount}/4</span>
                        <button
                          type="button"
                          disabled={r.phase !== 'lobby'}
                          onClick={() => onJoinRoom(r.code)}
                          className="px-2 py-0.5 text-[10px] bg-[#1e3a5f] hover:bg-[#254b7a] disabled:opacity-40 border border-[#38bdf8]/50 text-[#e0f2fe]"
                        >
                          {r.phase === 'lobby' ? 'Join' : r.phase.toUpperCase()}
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Active Party Lobby (4 Slots) */
          <div className="space-y-3">
            {/* Room Code + Party Summary Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0e121d] border border-[#2f3954] px-3.5 py-2.5">
              <div className="flex items-center gap-3">
                {roomCode ? (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase text-[#8e97b0]">Room Code</span>
                    <span className="px-2.5 py-0.5 bg-[#1b2236] border border-[#e5a93c]/60 text-sm font-mono font-bold tracking-[0.22em] text-[#fde68a]">
                      {roomCode}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="p-1 text-[#9aa2b8] hover:text-[#fde68a] bg-[#151a2a] border border-[#2c344d]"
                      title="Copy room code"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-[#34d399]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ) : (
                  <span className="px-2 py-0.5 bg-[#1b2236] border border-[#38bdf8]/50 text-xs font-mono font-bold text-[#7dd3fc]">
                    LOCAL BOT PARTY
                  </span>
                )}
                <span className="text-xs font-mono text-[#cbd5e1]">
                  {localParty.length}/4 Fighters Ready
                </span>
              </div>

              <button
                type="button"
                onClick={onLeaveRoom}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono text-[#fca5a5] bg-[#2a151b] hover:bg-[#3b1c24] border border-[#7f1d1d]"
              >
                <LogOut className="w-3.5 h-3.5" />
                Leave Party
              </button>
            </div>

            {/* 4 Party Slots Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[0, 1, 2, 3].map((slotIdx) => {
                const member = localParty[slotIdx];
                const slotColor = getCoopSlotColor(slotIdx);

                if (!member) {
                  return (
                    <div
                      key={slotIdx}
                      className="bg-[#0b0e17] border border-dashed border-[#2b344d] p-3 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-[11px] font-mono text-[#64748b] uppercase">
                          Slot P{slotIdx + 1} · Open
                        </div>
                        <div className="text-[10px] text-[#525f7c]">
                          Share code or add an AI test bot
                        </div>
                      </div>
                      {isHost && (
                        <button
                          type="button"
                          onClick={() => onAddBot()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#162033] hover:bg-[#1f2e4a] border border-[#38bdf8]/50 text-[11px] font-mono font-bold text-[#bae6fd]"
                        >
                          <Bot className="w-3.5 h-3.5" />
                          + Add Bot
                        </button>
                      )}
                    </div>
                  );
                }

                return (
                  <div
                    key={member.id}
                    className="bg-[#121726] border p-3 flex items-center justify-between gap-2"
                    style={{ borderColor: `${slotColor}88` }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="w-8 h-8 shrink-0 flex items-center justify-center font-mono text-xs font-bold border"
                        style={{
                          color: slotColor,
                          borderColor: slotColor,
                          backgroundColor: `${slotColor}1f`,
                        }}
                      >
                        P{slotIdx + 1}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-[#f3efe6] truncate">
                            {member.name}
                          </span>
                          {slotIdx === 0 && (
                            <Crown className="w-3.5 h-3.5 text-[#facc15] shrink-0" />
                          )}
                          {member.isBot && (
                            <span className="px-1 py-0.2 text-[9px] font-mono uppercase bg-[#172554] border border-[#38bdf8]/50 text-[#7dd3fc]">
                              BOT
                            </span>
                          )}
                          {member.isLocal && (
                            <span className="px-1 py-0.2 text-[9px] font-mono uppercase bg-[#2a2214] border border-[#e5a93c]/50 text-[#fde68a]">
                              YOU
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] font-mono text-[#94a3b8]">
                          {CHARACTERS[member.characterId]?.name ?? member.characterId}
                        </div>
                      </div>
                    </div>

                    {member.isBot && isHost && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <select
                          aria-label={`Select hero for ${member.name}`}
                          value={member.characterId}
                          onChange={(e) => onUpdateBot(member.id, e.target.value as CharacterId)}
                          className="bg-[#0d111d] border border-[#323d5d] text-[11px] font-mono text-[#e2e8f0] px-1.5 py-1 focus:outline-none focus:border-[#e5a93c]"
                        >
                          {CHARACTER_ORDER.map((cid) => (
                            <option key={cid} value={cid}>
                              {CHARACTERS[cid].name}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => onRemoveBot(member.id)}
                          aria-label={`Remove ${member.name}`}
                          className="p-1.5 text-[#fca5a5] hover:text-white bg-[#29151c] border border-[#7f1d1d]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Co-Op Scaling & Post-Raid PvP Arena Rules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="bg-[#0e121d] border border-[#2b344d] p-3 space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#fbbf24]">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Co-Op Difficulty ({partySize}P)
                </div>
                <div className="font-mono text-[11px] text-[#e2e8f0]">
                  Enemy & Boss HP: <span className="text-[#f87171] font-bold">{diff.enemyHpMult.toFixed(2)}x</span> ·
                  Extra Foes: <span className="text-[#fb923c] font-bold">+{diff.extraEnemyPct}%</span>
                </div>
                <div className="font-mono text-[11px] text-[#94a3b8]">
                  Enemy Pace: {Math.round(diff.enemyPaceMult * 100)}% · Bonus Loot:{' '}
                  <span className="text-[#facc15]">+{diff.rewardBonusPct}% Gold & Shards</span>
                </div>
              </div>

              <div className="bg-[#180e16] border border-[#7f1d1d]/70 p-3 space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#fb7185]">
                  <Swords className="w-3.5 h-3.5" />
                  Post-Raid Colosseum Showdown
                </div>
                <p className="text-[11px] text-[#e2cbd2] leading-snug">
                  When the final Raid Boss falls, all {partySize} raiders clash in the Arena!{' '}
                  <span className="text-[#fde68a] font-semibold">
                    Only the Arena Winner keeps the Raid Boss Relic.
                  </span>
                </p>
              </div>
            </div>

            {/* Launch Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
              <button
                type="button"
                disabled={partySize < 2 || !isHost}
                onClick={onTestArenaNow}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#23152a] hover:bg-[#311d3b] disabled:opacity-40 border border-[#c084fc]/60 text-xs font-mono font-bold text-[#e9d5ff]"
                title="Jump straight into the PvP Arena with your current squad to test bot combat!"
              >
                <Swords className="w-4 h-4 text-[#c084fc]" />
                Test Arena Now ({partySize}P)
              </button>

              <button
                type="button"
                disabled={partySize < 2 || !isHost}
                onClick={onPickRaid}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#c82333] hover:bg-[#dc2626] disabled:opacity-40 border border-[#fb7185]/40 text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_20px_rgba(200,35,51,0.35)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <Flame className="w-4 h-4" />
                {!isHost
                  ? 'Waiting for Host…'
                  : partySize < 2
                    ? 'Add at least 1 Player or Bot'
                    : coopMode === 'assassination'
                      ? `Pick Assassination Raid (${partySize}P)`
                      : `Pick Raid (${partySize}P Co-Op)`}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

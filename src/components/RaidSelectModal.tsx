import { useEffect, useState } from 'react';
import {
  Bot,
  Check,
  Compass,
  Copy,
  Crown,
  Eye,
  Globe,
  Lock,
  LogOut,
  Play,
  Plus,
  RefreshCw,
  ShieldAlert,
  Skull,
  Sparkles,
  Swords,
  Trash2,
  User,
  Users,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import {
  BOSS_CHARMS,
  CHARACTERS,
  CHARACTER_ORDER,
  CHARM_SYNERGIES,
  getRaidOrderScaling,
  PVE_HEIRLOOMS,
  RAID_BOSS_CHARM,
  RAID_ORDER,
  RAIDS,
  STANDARD_RAID_ORDER,
} from '../game/defaults';
import { getCoopDifficulty } from '../game/coopArena';
import { BASE_ELEMENTS, ELEMENT_MATCHUPS, getEnemyElement } from '../game/elementFusions';
import { LORE_BY_RAID } from '../game/lore';
import type { MobaTeamSize } from '../game/mobaSiege';
import { EXPEDITION_REGIONS, type ExpeditionPartySize } from '../game/coopExpedition';
import {
  ESPIONAGE_FLOORS,
  ESPIONAGE_MISSION_META,
  type EspionageMissionType,
  type EspionagePartySize,
} from '../game/espionageContract';
import type { MultiplayerSnapshot } from '../game/multiplayerClient';
import { RAIDS_BY_ID } from '../game/raids';
import { getBgVersion, hasBgVersionChoice, setBgVersion, subscribeBgVersion, type BgVersion } from '../game/bgVersionChoice';
import {
  BaseElementId,
  CharacterId,
  CoopGameMode,
  HudSnapshot,
  PartyMemberConfig,
  RaidId,
} from '../game/types';

type TopCategory = 'solo' | 'coop' | 'pvp';
type SoloSubMode = 'standard' | 'assassination' | 'espionage';
type CoopSubMode = 'coop_raid' | 'coop_assassination' | 'coop_expedition' | 'espionage';
type PvpSubMode = 'dota_pvp' | 'enfo_survival';
type MpMatchPanel = 'bots' | 'search' | 'friends';

interface RaidSelectModalProps {
  hud: HudSnapshot;
  mp: MultiplayerSnapshot;
  playerName: string;
  onPlayerNameChange: (name: string) => void;
  localParty: PartyMemberConfig[];
  coopMode: CoopGameMode;
  onSelectCoopMode: (mode: CoopGameMode) => void;
  isHost: boolean;
  onCreateRoom: () => void;
  onJoinRoom: (code: string) => void;
  onLeaveRoom: () => void;
  onRefreshRooms: () => void;
  onAddBot: (charId?: CharacterId) => void;
  onUpdateBot: (botId: string, charId: CharacterId) => void;
  onRemoveBot: (botId: string) => void;
  onQuickBotSquad: (totalPlayers: 2 | 3 | 4) => void;
  onStartRaid: (raidId: RaidId) => void;
  onLaunchMobaSiege: (teamSize: MobaTeamSize, allyChars: CharacterId[], enemyChars: CharacterId[]) => void;
  onLaunchEnfoSurvival: (teamSize: MobaTeamSize, allyChars: CharacterId[], enemyChars: CharacterId[]) => void;
  onLaunchExpedition: (partySize: ExpeditionPartySize, allyChars: CharacterId[]) => void;
  onLaunchEspionage: (
    missionType: EspionageMissionType,
    partySize: EspionagePartySize,
    allyChars: CharacterId[]
  ) => void;
  onClose: () => void;
}

function elementNames(ids: BaseElementId[]): string {
  return ids.map((id) => BASE_ELEMENTS[id].name).join(', ');
}

function raidElementText(raidId: RaidId): string {
  const el = getEnemyElement('scout', raidId);
  const def = BASE_ELEMENTS[el];
  const match = ELEMENT_MATCHUPS[el];
  return `${def.name} · Weak: ${elementNames(match.weakTo)} · Resists: ${elementNames(match.resists)}`;
}

const RAID_BTN_BG: Record<RaidId, string> = {
  nocturne_castle: '#881337',
  goblin_camp: '#166534',
  weeping_necropolis: '#581c87',
  brimstone_sanctum: '#9a3412',
  mushroom_kingdom: '#065f46',
  sand_fortress: '#92400e',
  alien_ship: '#155e75',
  dragon_crane: '#0f766e',
  dwarven_mines: '#5b21b6',
  cyberpunk_city: '#be185d',
  pirate_armada: '#b45309',
  ghost_paradox: '#4338ca',
  noble_mansion: '#9f1239',
  underwater_city: '#0369a1',
  frost_wardens: '#0284c7',
  frostwarden_abyss: '#0369a1',
  barbaric_nation: '#991b1b',
  eclipse_gauntlet: '#9f1239',
};

/** Old/New background choice for a reworked raid (shared design: src/game/bgVersionChoice.ts). */
function BgVersionToggle({ raidId }: { raidId: string }) {
  const [v, setV] = useState<BgVersion>(() => getBgVersion(raidId));
  useEffect(() => {
    setV(getBgVersion(raidId));
    return subscribeBgVersion(() => setV(getBgVersion(raidId)));
  }, [raidId]);
  const btn = (opt: BgVersion, label: string) => (
    <button
      type="button"
      data-testid={`bg-version-${opt}`}
      aria-pressed={v === opt}
      onClick={() => setBgVersion(raidId, opt)}
      className={`px-4 py-2 min-h-[40px] min-w-[56px] text-[12px] font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors ${
        v === opt ? 'bg-[#155e75] text-white' : 'bg-[#0b0f1a] text-[#9aa2b8] hover:text-white'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1" data-testid="bg-version-toggle">
      <span className="text-[10px] font-mono uppercase tracking-wider text-[#93c5fd]">Background:</span>
      <div className="inline-flex border border-[#2a334d] overflow-hidden">
        {btn('new', 'New')}
        {btn('old', 'Old')}
      </div>
    </div>
  );
}

function RaidEmblem({ id, className = 'w-12 h-12' }: { id: RaidId; className?: string }) {
  switch (id) {
    case 'nocturne_castle':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="44" cy="18" r="10" fill="#dc2626" opacity="0.88" />
          <circle cx="48" cy="15" r="8" fill="#151927" />
          <path d="M12 52V28L18 20L24 28V52H12Z" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M22 52V22L32 10L42 22V52H22Z" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.8" />
          <path d="M40 52V30L46 23L52 30V52H40Z" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M28 52V40C28 37.8 29.8 36 32 36C34.2 36 36 37.8 36 40V52H28Z" fill="#7f1d1d" />
          <circle cx="32" cy="27" r="3" fill="#f87171" />
        </svg>
      );
    case 'goblin_camp':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M16 50L48 16" stroke="#a16207" strokeWidth="4" strokeLinecap="round" />
          <path d="M48 50L16 16" stroke="#a16207" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 14L53 14L49 27L39 23Z" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.5" />
          <path d="M26 14L11 14L15 27L25 23Z" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.5" />
          <path d="M22 44C22 36 26.5 31 32 31C37.5 31 42 36 42 44L38 51H26L22 44Z" fill="#15803d" stroke="#86efac" strokeWidth="1.6" />
          <circle cx="28.5" cy="40.5" r="2" fill="#fde047" />
          <circle cx="35.5" cy="40.5" r="2" fill="#fde047" />
        </svg>
      );
    case 'weeping_necropolis':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 54V28C14 17 22 10 32 10C42 10 50 17 50 28V54" stroke="#2dd4bf" strokeWidth="2.5" opacity="0.45" />
          <path d="M22 33C22 25.5 26.5 21 32 21C37.5 21 42 25.5 42 33C42 37.5 40 40.5 37.5 42V47H26.5V42C24 40.5 22 37.5 22 33Z" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="1.6" />
          <circle cx="28" cy="33" r="3" fill="#0f172a" />
          <circle cx="36" cy="33" r="3" fill="#0f172a" />
          <circle cx="28" cy="33" r="1.4" fill="#2dd4bf" />
          <circle cx="36" cy="33" r="1.4" fill="#2dd4bf" />
        </svg>
      );
    case 'brimstone_sanctum':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 10C37 18 44 21 44 30C44 37 38.5 41 32 41C25.5 41 20 37 20 30C20 23 25 19 27 14C28 18 30 19 32 10Z" fill="#ea580c" stroke="#fdba74" strokeWidth="1.6" />
          <path d="M32 21C35 26 37 28 37 32C37 35 34.8 37.5 32 37.5C29.2 37.5 27 35 27 32C27 28.5 29.5 26 32 21Z" fill="#fef08a" />
          <path d="M12 41H52L46 47H40L44 53H20L24 47H18L12 41Z" fill="#475569" stroke="#94a3b8" strokeWidth="1.6" />
        </svg>
      );
    case 'mushroom_kingdom':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M25 35H39L41 52H23L25 35Z" fill="#fef3c7" stroke="#fde68a" strokeWidth="1.5" />
          <path d="M11 36C11 21 20.5 12 32 12C43.5 12 53 21 53 36H11Z" fill="#c026d3" stroke="#f0abfc" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="4" fill="#fdf4ff" />
          <circle cx="38" cy="21" r="3.2" fill="#fdf4ff" />
        </svg>
      );
    case 'sand_fortress':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="17" r="8" fill="#facc15" />
          <path d="M10 51L28 24H36L54 51H10Z" fill="#b45309" stroke="#fbbf24" strokeWidth="1.8" />
          <path d="M28 51V42H36V51H28Z" fill="#451a03" />
        </svg>
      );
    case 'alien_ship':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="31" rx="22" ry="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <path d="M20 29C20 21 25.5 16 32 16C38.5 16 44 21 44 29" fill="#0e7490" stroke="#7dd3fc" strokeWidth="1.8" />
          <circle cx="32" cy="33" r="2.4" fill="#38bdf8" />
        </svg>
      );
    case 'dragon_crane':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 34C22 24 14 19 8 22C11 30 18 37 28 39" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.5" />
          <path d="M32 34C42 24 50 19 56 22C53 30 46 37 36 39" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.5" />
          <path d="M32 13L37 26L32 49L27 26L32 13Z" fill="#f8fafc" stroke="#fbbf24" strokeWidth="1.6" />
        </svg>
      );
    case 'dwarven_mines':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M16 52L22 26L30 52H16Z" fill="#7c3aed" stroke="#d8b4fe" strokeWidth="1.5" />
          <path d="M26 52L34 14L44 52H26Z" fill="#a855f7" stroke="#f5d0fe" strokeWidth="1.8" />
          <path d="M14 28C22 18 40 16 50 24" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'cyberpunk_city':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="22" width="12" height="32" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.5" />
          <rect x="26" y="10" width="14" height="44" fill="#0f172a" stroke="#ec4899" strokeWidth="1.8" />
          <rect x="42" y="20" width="10" height="34" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.5" />
        </svg>
      );
    case 'pirate_armada':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M31 12V40" stroke="#d97706" strokeWidth="3" />
          <path d="M33 15C44 19 48 28 33 35Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
          <path d="M12 40H52L46 51H18L12 40Z" fill="#78350f" stroke="#fbbf24" strokeWidth="1.8" />
        </svg>
      );
    case 'ghost_paradox':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="12" width="28" height="40" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <path d="M24 22L40 22L24 42L40 42" stroke="#2dd4bf" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="32" r="5" fill="#c4b5fd" />
        </svg>
      );
    case 'noble_mansion':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 26L32 12L52 26V52H12V26Z" fill="#3b1024" stroke="#fbbf24" strokeWidth="1.8" />
          <path d="M26 52V36C26 32.5 28.8 30 32 30C35.2 30 38 32.5 38 36V52H26Z" fill="#be123c" stroke="#fde68a" strokeWidth="1.5" />
        </svg>
      );
    case 'underwater_city':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 44C12 26 21 16 32 16C43 16 52 26 52 44H12Z" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          <path d="M32 22V42M24 28V35L32 38L40 35V28" stroke="#2dd4bf" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'frost_wardens':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 10L48 18V33C48 43 41 50 32 54C23 50 16 43 16 33V18L32 10Z" fill="#1e3a5f" stroke="#bae6fd" strokeWidth="2" />
          <path d="M32 18V46M20 26L44 38M44 26L20 38" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'frostwarden_abyss':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 52L20 24L27 52H12Z" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="1.6" />
          <path d="M23 52L32 9L41 52H23Z" fill="#0369a1" stroke="#e0f2fe" strokeWidth="2" />
          <path d="M37 52L44 24L52 52H37Z" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="1.6" />
          <path d="M16 44H48" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="28" r="4" fill="#bae6fd" />
        </svg>
      );
    case 'barbaric_nation':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M24 24H40L44 42L32 52L20 42L24 24Z" fill="#991b1b" stroke="#f97316" strokeWidth="1.8" />
          <path d="M28 32L36 40M36 32L28 40" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'eclipse_gauntlet':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="17" stroke="#f59e0b" strokeWidth="3" />
          <circle cx="32" cy="32" r="14" fill="#09090f" stroke="#c084fc" strokeWidth="1.6" />
          <path d="M21 15L26 21L32 12L38 21L43 15L41 24H23L21 15Z" fill="#f59e0b" />
        </svg>
      );
  }
}

export function RaidSelectModal({
  hud,
  mp,
  playerName,
  onPlayerNameChange,
  localParty,
  coopMode,
  onSelectCoopMode,
  isHost,
  onCreateRoom,
  onJoinRoom,
  onLeaveRoom,
  onRefreshRooms,
  onAddBot,
  onUpdateBot,
  onRemoveBot,
  onQuickBotSquad,
  onStartRaid,
  onLaunchMobaSiege,
  onLaunchEnfoSurvival,
  onLaunchExpedition,
  onLaunchEspionage,
  onClose,
}: RaidSelectModalProps) {
  const initialCategory: TopCategory =
    coopMode === 'dota_pvp' || coopMode === 'enfo_survival'
      ? 'pvp'
      : coopMode === 'coop_expedition' || localParty.length > 1
        ? 'coop'
        : 'solo';

  const [category, setCategory] = useState<TopCategory>(initialCategory);
  const [soloSub, setSoloSub] = useState<SoloSubMode>(
    coopMode === 'assassination'
      ? 'assassination'
      : coopMode === 'espionage'
        ? 'espionage'
        : 'standard'
  );
  const [coopSub, setCoopSub] = useState<CoopSubMode>(
    coopMode === 'coop_expedition'
      ? 'coop_expedition'
      : coopMode === 'espionage'
        ? 'espionage'
        : coopMode === 'assassination'
          ? 'coop_assassination'
          : 'coop_raid'
  );
  const [pvpSub, setPvpSub] = useState<PvpSubMode>(
    coopMode === 'enfo_survival' ? 'enfo_survival' : 'dota_pvp'
  );
  const [mpPanel, setMpPanel] = useState<MpMatchPanel>('bots');

  const [viewAll, setViewAll] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [mobaTeamSize, setMobaTeamSize] = useState<MobaTeamSize>(5);
  const [enfoTeamSize, setEnfoTeamSize] = useState<MobaTeamSize>(3);
  const [expPartySize, setExpPartySize] = useState<ExpeditionPartySize>(3);
  const [espMissionType, setEspMissionType] = useState<EspionageMissionType>('full_contract');
  const [espPartySize, setEspPartySize] = useState<EspionagePartySize>(2);
  const [coopRaidSquadSize, setCoopRaidSquadSize] = useState<2 | 3 | 4>(
    localParty.length >= 2 && localParty.length <= 4 ? (localParty.length as 2 | 3 | 4) : 2
  );
  const [mobaAllyChars, setMobaAllyChars] = useState<CharacterId[]>([
    hud.characterId === 'vanguard' ? 'wizard' : 'vanguard',
    'monk',
    'minstrel',
    'thief',
  ]);
  const [mobaEnemyChars, setMobaEnemyChars] = useState<CharacterId[]>([
    'assassin',
    'wizard',
    'bouncer',
    'ronin',
    'ranger',
  ]);

  const inParty = localParty.length > 0;
  const partySize = Math.max(1, localParty.length);
  const diff = getCoopDifficulty(category === 'coop' ? Math.max(2, partySize, coopRaidSquadSize) : 1);
  const roomCode = mp.room?.code ?? null;

  const handleCopyCode = () => {
    if (!roomCode) return;
    navigator.clipboard?.writeText(roomCode).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const scaling = getRaidOrderScaling(hud.raidOrderTier);
  const standardClearedCount = hud.raidsClearedInRun.filter((id) =>
    STANDARD_RAID_ORDER.includes(id)
  ).length;
  const offeredList: RaidId[] = hud.endRaidUnlocked
    ? ['eclipse_gauntlet']
    : hud.offeredRaids.length > 0
      ? hud.offeredRaids
      : STANDARD_RAID_ORDER.slice(0, 3);
  const displayedRaids: RaidId[] = viewAll
    ? [...STANDARD_RAID_ORDER, 'eclipse_gauntlet']
    : offeredList;

  const [selectedRaidId, setSelectedRaidId] = useState<RaidId>(displayedRaids[0]);

  useEffect(() => {
    if (!displayedRaids.includes(selectedRaidId)) {
      setSelectedRaidId(displayedRaids[0]);
    }
  }, [displayedRaids, selectedRaidId]);

  const activeRaidId = displayedRaids.includes(selectedRaidId)
    ? selectedRaidId
    : displayedRaids[0];
  const selectedRaid = RAIDS[activeRaidId];
  const selectedIsLocked = Boolean(selectedRaid.isEndRaid) && !hud.endRaidUnlocked;
  const canLaunchSelected = !selectedIsLocked && (!inParty || isHost);
  const selectedCharmId = RAID_BOSS_CHARM[activeRaidId];
  const selectedCharm = selectedCharmId ? BOSS_CHARMS[selectedCharmId] : null;
  const selectedCharmOwned = selectedCharmId ? hud.bossCharms.includes(selectedCharmId) : false;
  const selectedSynergies = selectedCharmId
    ? CHARM_SYNERGIES.filter((s) => s.charms.includes(selectedCharmId))
    : [];
  const selectedRooms = RAIDS_BY_ID[activeRaidId];
  const selectedLoreAll = LORE_BY_RAID[activeRaidId] ?? [];
  const selectedLoreFound = selectedLoreAll.filter((l) =>
    hud.collectedLoreIds.includes(l.id)
  ).length;
  const hasPilgrim = hud.ownedPveHeirlooms.includes('pilgrim_lantern');
  const hasVelvet = hud.ownedPveHeirlooms.includes('velvet_clasp');
  const hasSovereign = hud.ownedPveHeirlooms.includes('sovereign_crest');

  // Keep engine's coopMode synced with current category + submode
  const selectTopCategory = (next: TopCategory) => {
    setCategory(next);
    if (next === 'solo') {
      if (inParty) onLeaveRoom();
      onSelectCoopMode(
        soloSub === 'assassination'
          ? 'assassination'
          : soloSub === 'espionage'
            ? 'espionage'
            : 'standard'
      );
    } else if (next === 'coop') {
      if (coopSub === 'coop_expedition') onSelectCoopMode('coop_expedition');
      else if (coopSub === 'espionage') onSelectCoopMode('espionage');
      else if (coopSub === 'coop_assassination') onSelectCoopMode('assassination');
      else onSelectCoopMode('standard');
    } else {
      onSelectCoopMode(pvpSub);
    }
  };

  const handleLaunchSolo = () => {
    if (inParty) onLeaveRoom();
    if (soloSub === 'espionage') {
      onSelectCoopMode('espionage');
      onLaunchEspionage(espMissionType, 1, []);
      return;
    }
    onSelectCoopMode(soloSub === 'assassination' ? 'assassination' : 'standard');
    if (canLaunchSelected) {
      onStartRaid(activeRaidId);
    }
  };

  const handleLaunchCoopBots = () => {
    if (coopSub === 'coop_expedition') {
      onSelectCoopMode('coop_expedition');
      onLaunchExpedition(expPartySize, mobaAllyChars.slice(0, expPartySize - 1));
      return;
    }
    if (coopSub === 'espionage') {
      const sz = Math.max(2, espPartySize) as EspionagePartySize;
      onSelectCoopMode('espionage');
      onLaunchEspionage(espMissionType, sz, mobaAllyChars.slice(0, sz - 1));
      return;
    }
    onSelectCoopMode(coopSub === 'coop_assassination' ? 'assassination' : 'standard');
    if (localParty.length < 2) {
      onQuickBotSquad(coopRaidSquadSize);
    }
    if (canLaunchSelected) {
      onStartRaid(activeRaidId);
    }
  };

  const handleLaunchPvpBots = () => {
    if (pvpSub === 'enfo_survival') {
      onSelectCoopMode('enfo_survival');
      onLaunchEnfoSurvival(
        enfoTeamSize,
        mobaAllyChars.slice(0, enfoTeamSize - 1),
        mobaEnemyChars.slice(0, enfoTeamSize)
      );
      return;
    }
    onSelectCoopMode('dota_pvp');
    onLaunchMobaSiege(
      mobaTeamSize,
      mobaAllyChars.slice(0, mobaTeamSize - 1),
      mobaEnemyChars.slice(0, mobaTeamSize)
    );
  };

  // Keyboard navigation (Esc closes, WASD navigates raids when visible, Enter/0 launches)
  useEffect(() => {
    const showingRaidGrid =
      (category === 'solo' && soloSub !== 'espionage') ||
      (category === 'coop' && (coopSub === 'coop_raid' || coopSub === 'coop_assassination'));
    const cols = viewAll ? 6 : displayedRaids.length;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        if (e.code === 'Escape') target.blur();
        return;
      }
      if (e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      if (!showingRaidGrid) return;
      const idx = Math.max(0, displayedRaids.indexOf(activeRaidId));
      if (e.code === 'KeyD' || e.code === 'ArrowRight') {
        e.preventDefault();
        setSelectedRaidId(displayedRaids[(idx + 1) % displayedRaids.length]);
      } else if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
        e.preventDefault();
        setSelectedRaidId(displayedRaids[(idx - 1 + displayedRaids.length) % displayedRaids.length]);
      } else if (e.code === 'KeyS' || e.code === 'ArrowDown') {
        e.preventDefault();
        setSelectedRaidId(displayedRaids[(idx + cols) % displayedRaids.length]);
      } else if (e.code === 'KeyW' || e.code === 'ArrowUp') {
        e.preventDefault();
        setSelectedRaidId(displayedRaids[(idx - cols + displayedRaids.length) % displayedRaids.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [activeRaidId, category, coopSub, displayedRaids, onClose, soloSub, viewAll]);

  useEffect(() => {
    if (!hasBgVersionChoice(activeRaidId)) return;
    const el = document.querySelector('[data-testid="bg-version-toggle-launch"]');
    el?.scrollIntoView({ block: 'center', inline: 'nearest' });
  }, [activeRaidId]);

  const showRaidPicker =
    (category === 'solo' && soloSub !== 'espionage') ||
    (category === 'coop' && (coopSub === 'coop_raid' || coopSub === 'coop_assassination'));

  const renderRaidPicker = () => (
    <div className="space-y-3">
      {/* Compact Raid Grid */}
      <div className="flex items-center justify-between gap-2">
        <div className="text-xs font-mono text-[#9aa2b8]">
          {Math.min(standardClearedCount, hud.raidsRequiredForEnd)}/{hud.raidsRequiredForEnd} Cleared ·{' '}
          {hud.endRaidUnlocked
            ? 'Final Gauntlet Open'
            : scaling.tier === 1
              ? 'Tier 1'
              : `Tier ${scaling.tier} (+${Math.round((scaling.hpMult - 1) * 100)}% HP)`}
        </div>
        <div className="flex items-center bg-[#0c0f18] border border-[#272f46] p-0.5">
          <button
            type="button"
            onClick={() => setViewAll(false)}
            className={`px-2 py-0.5 text-[11px] font-medium cursor-pointer ${
              !viewAll ? 'bg-[#21283d] text-[#f3efe6]' : 'text-[#8c95ad] hover:text-white'
            }`}
          >
            Offered
          </button>
          <button
            type="button"
            onClick={() => setViewAll(true)}
            className={`px-2 py-0.5 text-[11px] font-medium cursor-pointer ${
              viewAll ? 'bg-[#21283d] text-[#f3efe6]' : 'text-[#8c95ad] hover:text-white'
            }`}
          >
            All {RAID_ORDER.length}
          </button>
        </div>
      </div>

      <div
        className={`grid gap-2 ${
          viewAll ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-6' : 'grid-cols-1 sm:grid-cols-3'
        }`}
      >
        {displayedRaids.map((raidId, i) => {
          const raid = RAIDS[raidId];
          const isSelected = raidId === activeRaidId;
          const isCleared = hud.raidsClearedInRun.includes(raidId);
          const isLocked = Boolean(raid.isEndRaid) && !hud.endRaidUnlocked;
          return (
            <button
              key={raidId}
              type="button"
              onClick={() => setSelectedRaidId(raidId)}
              className={`text-left p-2.5 border transition-all cursor-pointer flex items-center gap-2.5 ${
                isSelected
                  ? 'bg-[#1c2338] border-[#e5a93c]'
                  : isLocked
                    ? 'bg-[#0b0e16] border-[#202536] opacity-55'
                    : 'bg-[#121623] border-[#262e45] hover:border-[#4b587d]'
              }`}
            >
              <div className="shrink-0">
                <RaidEmblem id={raidId} className={viewAll ? 'w-9 h-9' : 'w-11 h-11'} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-[#f3efe6] truncate">{raid.name}</span>
                  {!viewAll && (
                    <span className="font-mono text-[9px] text-[#7c859e]">{i + 1}</span>
                  )}
                </div>
                <div className="text-[10px] text-[#9aa2b8] truncate">
                  {isLocked ? 'Locked' : isCleared ? 'Cleared' : raid.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Raid Detail Bar — What to Expect & Rewards */}
      <div className="p-3 bg-[#0e121d] border border-[#2a334d] space-y-2.5">
        <div className="flex items-start gap-3 min-w-0">
          <RaidEmblem id={activeRaidId} className="w-11 h-11 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span
                className="text-sm font-bold text-[#f3efe6]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {selectedRaid.name}
              </span>
              {selectedIsLocked && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#fca5a5]">
                  <Lock className="w-3 h-3" /> Clear {hud.raidsRequiredForEnd} Raids to unlock
                </span>
              )}
              <span className="font-mono text-[10px] text-[#9aa2b8] tabular-nums">
                {selectedRooms.length} Rooms · Final Boss: {selectedRaid.finalBossName}
              </span>
            </div>
            <p className="text-[11px] text-[#b4bfd6] leading-snug">{selectedRaid.description}</p>
            {activeRaidId === 'alien_ship' && <BgVersionToggle raidId="alien_ship" />}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#1e263b] text-[11px]">
          <div className="space-y-1">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#93c5fd]">
              What to Expect
            </div>
            <p className="text-[#cbd5e1] leading-snug">
              <strong className="text-[#f3efe6]">Stage Hazard:</strong> {selectedRaid.gimmick}
            </p>
            <p className="text-[#a5b0c7] leading-snug">{raidElementText(activeRaidId)}</p>
            {(category === 'solo' && soloSub === 'assassination') ||
            (category === 'coop' && coopSub === 'coop_assassination') ? (
              <p className="text-[#fda4af] leading-snug">
                <strong className="text-[#fde047]">Assassination Rules:</strong> -50% move speed &amp; normal hits,{' '}
                <strong className="text-[#fde047]">+200% Assassination damage</strong>, unaware bosses &amp; narrow vision cones.
              </p>
            ) : category === 'coop' ? (
              <p className="text-[#bae6fd] leading-snug">
                <strong className="text-white">Co-Op Scaling:</strong> {diff.enemyHpMult.toFixed(2)}× foe HP, +{diff.extraEnemyPct}% enemies, followed by a <strong className="text-[#fde68a]">Post-Raid Colosseum Duel</strong> for the Boss Relic.
              </p>
            ) : (
              <p className="text-[#9aa2b8] leading-snug">
                Clear {selectedRooms.length - 1} combat chambers with secret walls, chests &amp; upgrade altars before facing {selectedRaid.finalBossName}.
              </p>
            )}
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fbbf24]">
              Rewards
            </div>
            <p className="text-[#e2e8f0] leading-snug tabular-nums">
              <strong className="text-[#facc15]">Gold, Shards &amp; Boss Cores</strong>
              {category === 'coop'
                ? ` (+${diff.rewardBonusPct}% Co-Op bonus · Arena Champion wins +10 Shards, +50g & Boss Relic)`
                : ` · Lore ${selectedLoreFound}/${selectedLoreAll.length} (+25g each)`}
            </p>
            {selectedCharm && (
              <p className="text-[#cbd5e1] leading-snug">
                <strong style={{ color: selectedCharm.color }}>
                  {selectedCharm.name}{selectedCharmOwned ? ' (Owned)' : ''}:
                </strong>{' '}
                {selectedCharm.effectSummary}
                {selectedSynergies.length > 0 && (
                  <span className="text-[#9aa2b8]">
                    {' '}· Synergies: {selectedSynergies.map((s) => s.name).join(', ')}
                  </span>
                )}
              </p>
            )}
            <p className="text-[#fde68a] leading-snug">
              <strong className="text-[#f59e0b]">PvE Heirloom:</strong> {PVE_HEIRLOOMS.pilgrim_lantern.name} ({PVE_HEIRLOOMS.pilgrim_lantern.shortBonus}){' '}
              <span className="font-mono text-[10px] text-[#9aa2b8]">
                {hasPilgrim ? '· Unlocked' : '· Unlocks on first Raid clear'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMultiplayerMatchmaker = (modeAccent: 'coop' | 'pvp') => {
    const isPvp = modeAccent === 'pvp';
    const isRaidCoop = !isPvp && (coopSub === 'coop_raid' || coopSub === 'coop_assassination');
    const isExp = !isPvp && coopSub === 'coop_expedition';
    const isEsp = !isPvp && coopSub === 'espionage';

    const botTeamCount = isPvp
      ? pvpSub === 'enfo_survival'
        ? enfoTeamSize
        : mobaTeamSize
      : isExp
        ? expPartySize
        : isEsp
          ? Math.max(2, espPartySize)
          : coopRaidSquadSize;

    const launchWithBots = isPvp ? handleLaunchPvpBots : handleLaunchCoopBots;
    const launchOnlineParty = () => {
      if (isPvp) handleLaunchPvpBots();
      else handleLaunchCoopBots();
    };

    return (
      <div className="bg-[#0b0f18] border border-[#2a334c] p-3 space-y-3">
        {/* The 3 Multiplayer Launch Mode Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setMpPanel('bots')}
            className={`px-3 py-2.5 border text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
              mpPanel === 'bots'
                ? 'bg-[#16253b] border-[#38bdf8] text-[#e0f2fe]'
                : 'bg-[#111624] border-[#283149] text-[#9aa2b8] hover:text-white hover:border-[#475569]'
            }`}
          >
            <Bot className="w-4 h-4 text-[#38bdf8] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-bold leading-tight">Play with Bots</div>
              <div className="text-[10px] opacity-75 truncate">Instant AI squad</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setMpPanel('search');
              onRefreshRooms();
            }}
            className={`px-3 py-2.5 border text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
              mpPanel === 'search'
                ? 'bg-[#122a24] border-[#10b981] text-[#d1fae5]'
                : 'bg-[#111624] border-[#283149] text-[#9aa2b8] hover:text-white hover:border-[#475569]'
            }`}
          >
            <Globe className="w-4 h-4 text-[#34d399] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-bold leading-tight">Search for Players</div>
              <div className="text-[10px] opacity-75 truncate">Online on server</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMpPanel('friends')}
            className={`px-3 py-2.5 border text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
              mpPanel === 'friends'
                ? 'bg-[#261a36] border-[#c084fc] text-[#f3e8ff]'
                : 'bg-[#111624] border-[#283149] text-[#9aa2b8] hover:text-white hover:border-[#475569]'
            }`}
          >
            <Lock className="w-4 h-4 text-[#c084fc] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-bold leading-tight">Play with Friends</div>
              <div className="text-[10px] opacity-75 truncate">Closed multiplayer</div>
            </div>
          </button>
        </div>

        {/* PANEL A: PLAY WITH BOTS */}
        {mpPanel === 'bots' && (
          <div className="space-y-3 pt-1">
            {isRaidCoop && (
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#101522] border border-[#242d44] px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase text-[#94a3b8]">Bot Squad:</span>
                  {([2, 3, 4] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setCoopRaidSquadSize(n);
                        onQuickBotSquad(n);
                      }}
                      className={`px-2 py-0.5 text-[11px] font-mono border cursor-pointer ${
                        coopRaidSquadSize === n
                          ? 'bg-[#152b44] border-[#38bdf8] text-[#bae6fd] font-bold'
                          : 'bg-[#121725] border-[#2a334d] text-[#9aa2b8] hover:text-white'
                      }`}
                    >
                      {n}P
                    </button>
                  ))}
                  <span className="text-[10px] font-mono text-[#94a3b8] ml-1">
                    Foes {diff.enemyHpMult.toFixed(2)}x HP · +{diff.extraEnemyPct}%
                  </span>
                </div>
              </div>
            )}

            {/* Bot Hero Pickers (for Expedition, Espionage, PvP Siege, Enfo) */}
            {!isRaidCoop && (
              <div className={`grid gap-2 ${isPvp ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                <div className="bg-[#0e1422] border border-[#24324d] p-2.5 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase text-[#7dd3fc] font-bold">
                    {isPvp ? `Blue Team (You + ${botTeamCount - 1} Bots)` : `Allied Bots (${botTeamCount - 1})`}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {Array.from({ length: Math.max(0, botTeamCount - 1) }).map((_, i) => (
                      <div key={i} className="flex items-center justify-between gap-1.5 bg-[#121829] border border-[#27324d] px-2 py-1">
                        <span className="text-[10px] font-mono text-[#93c5fd]">Ally {i + 1}</span>
                        <select
                          value={mobaAllyChars[i] ?? 'vanguard'}
                          onChange={(e) => {
                            const next = [...mobaAllyChars];
                            next[i] = e.target.value as CharacterId;
                            setMobaAllyChars(next);
                          }}
                          className="bg-[#0c101b] border border-[#334155] px-1.5 py-0.5 text-[11px] font-mono text-[#f3efe6]"
                        >
                          {CHARACTER_ORDER.map((cid) => (
                            <option key={cid} value={cid}>
                              {CHARACTERS[cid].name}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                {isPvp && (
                  <div className="bg-[#181016] border border-[#4a212f] p-2.5 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase text-[#fda4af] font-bold">
                      Red Team ({botTeamCount} Bots)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {Array.from({ length: botTeamCount }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between gap-1.5 bg-[#20131b] border border-[#592434] px-2 py-1">
                          <span className="text-[10px] font-mono text-[#fda4af]">Foe {i + 1}</span>
                          <select
                            value={mobaEnemyChars[i] ?? 'assassin'}
                            onChange={(e) => {
                              const next = [...mobaEnemyChars];
                              next[i] = e.target.value as CharacterId;
                              setMobaEnemyChars(next);
                            }}
                            className="bg-[#140c11] border border-[#592434] px-1.5 py-0.5 text-[11px] font-mono text-[#f3efe6]"
                          >
                            {CHARACTER_ORDER.map((cid) => (
                              <option key={cid} value={cid}>
                                {CHARACTERS[cid].name}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              disabled={isRaidCoop && selectedIsLocked}
              onClick={launchWithBots}
              className="w-full py-2.5 px-4 bg-[#0369a1] hover:bg-[#0284c7] disabled:opacity-45 border border-[#38bdf8]/60 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>
                Play with Bots ({isPvp ? `${botTeamCount}v${botTeamCount}` : `${botTeamCount}P`})
              </span>
            </button>
          </div>
        )}

        {/* PANEL B: SEARCH FOR PLAYERS (ONLINE ON SERVER) */}
        {mpPanel === 'search' && (
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0f1420] border border-[#232c42] px-2.5 py-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#8e97b0] uppercase">Name:</span>
                <input
                  type="text"
                  value={playerName}
                  maxLength={18}
                  onChange={(e) => onPlayerNameChange(e.target.value)}
                  className="bg-[#151a2b] border border-[#323b56] px-2 py-0.5 text-xs font-mono text-[#f3efe6] w-36 focus:outline-none focus:border-[#34d399]"
                  placeholder="Hunter Name"
                />
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 border text-[10px] font-mono ${
                    mp.connected
                      ? 'bg-[#0f2922] border-[#10b981]/50 text-[#6ee7b7]'
                      : 'bg-[#251b14] border-[#f59e0b]/40 text-[#fcd34d]'
                  }`}
                >
                  {mp.connected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                  {mp.connected ? 'Server Online' : 'Offline'}
                </span>
                <button
                  type="button"
                  onClick={onRefreshRooms}
                  className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#151b2b] hover:bg-[#1e273d] border border-[#313c59] text-[10px] font-mono text-[#cbd5e1] cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  Search
                </button>
              </div>
            </div>

            {mp.error && (
              <div className="px-2.5 py-1.5 bg-[#2b1218] border border-[#ef4444]/60 text-xs font-mono text-[#fca5a5]">
                {mp.error}
              </div>
            )}

            {mp.openRooms.length > 0 ? (
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {mp.openRooms.map((r) => (
                  <div
                    key={r.code}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-[#131827] border border-[#26304b] text-xs font-mono"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[#34d399] font-bold">{r.code}</span>
                      <span className="text-[#cbd5e1] truncate">{r.hostName}</span>
                      <span className="text-[10px] text-[#7c859e] uppercase">{r.mode}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-[#9aa2b8] tabular-nums">{r.playerCount}/4</span>
                      <button
                        type="button"
                        disabled={r.phase !== 'lobby'}
                        onClick={() => onJoinRoom(r.code)}
                        className="px-2.5 py-0.5 text-[11px] bg-[#0f766e] hover:bg-[#0d9488] disabled:opacity-40 border border-[#2dd4bf]/50 text-white font-bold cursor-pointer"
                      >
                        {r.phase === 'lobby' ? 'Join' : r.phase.toUpperCase()}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 bg-[#101522] border border-dashed border-[#27314a] text-center text-xs text-[#8e97b0]">
                {mp.connected
                  ? 'No open server rooms right now — host a public match below so other players can join!'
                  : 'Connect to the game server to search for online players, or use Play with Bots.'}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {!roomCode ? (
                <button
                  type="button"
                  disabled={!mp.connected}
                  onClick={onCreateRoom}
                  className="flex-1 py-2 px-3 bg-[#065f46] hover:bg-[#047857] disabled:opacity-45 border border-[#34d399]/50 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Host Public Match on Server
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={!isHost}
                    onClick={launchOnlineParty}
                    className="flex-1 py-2 px-3 bg-[#047857] hover:bg-[#059669] disabled:opacity-45 border border-[#34d399]/60 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Start Online Match ({localParty.length} Ready)
                  </button>
                  <button
                    type="button"
                    onClick={onLeaveRoom}
                    className="px-3 py-2 bg-[#1e1520] hover:bg-[#2d1c2f] border border-[#5c2c42] text-xs font-mono text-[#fda4af] cursor-pointer"
                  >
                    Leave
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* PANEL C: PLAY WITH FRIENDS (CLOSED MULTIPLAYER) */}
        {mpPanel === 'friends' && (
          <div className="space-y-2.5 pt-1">
            {mp.error && (
              <div className="px-2.5 py-1.5 bg-[#2b1218] border border-[#ef4444]/60 text-xs font-mono text-[#fca5a5]">
                {mp.error}
              </div>
            )}

            {!roomCode ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="bg-[#12101f] border border-[#3b2c59] p-3 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-bold text-[#e9d5ff]">Create Closed Room</div>
                    <p className="text-[11px] text-[#9aa2b8] mt-0.5">
                      Generate a private invite code to share exclusively with friends.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!mp.connected}
                    onClick={onCreateRoom}
                    className="w-full py-2 px-3 bg-[#6b21a8] hover:bg-[#7e22ce] disabled:opacity-45 border border-[#c084fc]/50 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Create Private Room
                  </button>
                </div>

                <div className="bg-[#101422] border border-[#2a334d] p-3 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="text-xs font-bold text-[#f3efe6]">Join Friend&apos;s Code</div>
                    <p className="text-[11px] text-[#9aa2b8] mt-0.5">
                      Enter the 4-letter room code from your friend.
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={joinCode}
                      maxLength={6}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      placeholder="CODE"
                      className="flex-1 bg-[#161c2e] border border-[#35405e] px-2.5 py-1.5 text-xs font-mono uppercase tracking-widest text-[#f3efe6] focus:outline-none focus:border-[#c084fc]"
                    />
                    <button
                      type="button"
                      disabled={!joinCode.trim() || !mp.connected}
                      onClick={() => onJoinRoom(joinCode.trim().toUpperCase())}
                      className="px-3 py-1.5 bg-[#4c1d95] hover:bg-[#5b21b6] disabled:opacity-40 border border-[#a855f7]/60 text-xs font-mono font-bold uppercase text-white cursor-pointer"
                    >
                      Join
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 bg-[#12101f] border border-[#4c3475] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase text-[#c4b5fd]">Private Code:</span>
                    <span className="px-2.5 py-0.5 bg-[#1f1636] border border-[#c084fc] text-sm font-mono font-bold tracking-[0.22em] text-[#f3e8ff]">
                      {roomCode}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="p-1 text-[#c4b5fd] hover:text-white bg-[#1a152e] border border-[#44316b] cursor-pointer"
                      title="Copy invite code"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-[#34d399]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    {isHost && localParty.length < 4 && (
                      <button
                        type="button"
                        onClick={() => onAddBot()}
                        className="px-2 py-1 bg-[#172136] hover:bg-[#1f2e4a] border border-[#38bdf8]/50 text-[10px] font-mono text-[#bae6fd] cursor-pointer"
                      >
                        + Fill Bot
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onLeaveRoom}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-[#26141d] hover:bg-[#381b28] border border-[#6b2638] text-[10px] font-mono text-[#fda4af] cursor-pointer"
                    >
                      <LogOut className="w-3 h-3" />
                      Leave
                    </button>
                  </div>
                </div>

                {/* Party Roster */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {localParty.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-2 px-2 py-1.5 bg-[#17162a] border border-[#332c52] text-xs font-mono"
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-[#f3efe6] font-semibold truncate">{m.name}</span>
                        {m.isBot && <span className="text-[9px] text-[#7dd3fc]">BOT</span>}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {m.isBot && isHost ? (
                          <>
                            <select
                              value={m.characterId}
                              onChange={(e) => onUpdateBot(m.id, e.target.value as CharacterId)}
                              className="bg-[#0e111d] border border-[#323b56] px-1 py-0.5 text-[10px] text-[#f3efe6]"
                            >
                              {CHARACTER_ORDER.map((cid) => (
                                <option key={cid} value={cid}>
                                  {CHARACTERS[cid].name}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => onRemoveBot(m.id)}
                              className="p-0.5 text-[#f87171] hover:text-white cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </>
                        ) : (
                          <span className="text-[10px] text-[#fde68a]">
                            {CHARACTERS[m.characterId].name}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={!isHost}
                  onClick={launchOnlineParty}
                  className="w-full py-2 px-4 bg-[#7e22ce] hover:bg-[#9333ea] disabled:opacity-45 border border-[#d8b4fe]/50 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  {isHost ? `Start Closed Match (${localParty.length} Players)` : 'Waiting for Host...'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="absolute inset-0 bg-[#080a10]/88 overflow-y-auto z-20 p-2 sm:p-4">
      <div className="max-w-5xl w-full mx-auto bg-[#11141f] border border-[#2f3750] p-3.5 sm:p-5 space-y-4">
        {/* Header + 3 Top-Level Categories */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#23293d] pb-3">
          <div>
            <h2
              className="text-base sm:text-lg font-bold tracking-wider text-[#f3efe6]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Choose Raid &amp; Game Mode
            </h2>
            <p className="text-[11px] text-[#8e97b0]">
              Hero: <strong className="text-[#fde68a]">{CHARACTERS[hud.characterId].name}</strong>
              {hud.equippedPveHeirlooms.length > 0 && category !== 'pvp' && (
                <span> · {hud.equippedPveHeirlooms.length} PvE Heirlooms Active</span>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close raid select"
            className="p-2 text-[#9aa2b8] hover:text-white hover:bg-[#1c2130] border border-[#2c334a] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3 PRIMARY CATEGORY TABS: SOLO | CO-OP | PVP */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => selectTopCategory('solo')}
            className={`p-3 border text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
              category === 'solo'
                ? 'bg-[#211b10] border-[#e5a93c] text-[#fef3c7]'
                : 'bg-[#0d111b] border-[#252d44] text-[#8c95ad] hover:text-white hover:border-[#3d4a6b]'
            }`}
          >
            <User className="w-5 h-5 text-[#e5a93c] shrink-0" />
            <div className="min-w-0">
              <div className="text-sm font-bold leading-tight">Solo</div>
              <div className="text-[10px] opacity-75 truncate">Single-player PvE</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => selectTopCategory('coop')}
            className={`p-3 border text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
              category === 'coop'
                ? 'bg-[#0f2233] border-[#38bdf8] text-[#e0f2fe]'
                : 'bg-[#0d111b] border-[#252d44] text-[#8c95ad] hover:text-white hover:border-[#3d4a6b]'
            }`}
          >
            <Users className="w-5 h-5 text-[#38bdf8] shrink-0" />
            <div className="min-w-0">
              <div className="text-sm font-bold leading-tight">Co-Op</div>
              <div className="text-[10px] opacity-75 truncate">Cooperative Multiplayer</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => selectTopCategory('pvp')}
            className={`p-3 border text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
              category === 'pvp'
                ? 'bg-[#29111c] border-[#f43f5e] text-[#ffe4e6]'
                : 'bg-[#0d111b] border-[#252d44] text-[#8c95ad] hover:text-white hover:border-[#3d4a6b]'
            }`}
          >
            <Crown className="w-5 h-5 text-[#fb7185] shrink-0" />
            <div className="min-w-0">
              <div className="text-sm font-bold leading-tight">PvP</div>
              <div className="text-[10px] opacity-75 truncate">Competitive Multiplayer</div>
            </div>
          </button>
        </div>

        {/* ================================================================= */}
        {/* CATEGORY 1: SOLO (ONLY SOLO MODES + START BUTTON)                  */}
        {/* ================================================================= */}
        {category === 'solo' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSoloSub('standard');
                  onSelectCoopMode('standard');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  soloSub === 'standard'
                    ? 'bg-[#241e12] border-[#e5a93c] text-[#fde68a] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Swords className="w-3.5 h-3.5" />
                Standard Raid
              </button>
              <button
                type="button"
                onClick={() => {
                  setSoloSub('assassination');
                  onSelectCoopMode('assassination');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  soloSub === 'assassination'
                    ? 'bg-[#33111c] border-[#fb7185] text-[#fecdd3] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Skull className="w-3.5 h-3.5" />
                Assassination Raid
              </button>
              <button
                type="button"
                onClick={() => {
                  setSoloSub('espionage');
                  onSelectCoopMode('espionage');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  soloSub === 'espionage'
                    ? 'bg-[#1c132d] border-[#f43f5e] text-[#fda4af] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Shadow Contract (Solo)
              </button>
            </div>

            {soloSub === 'assassination' && (
              <div className="px-3 py-2 bg-[#221019] border border-[#fb7185]/50 text-xs font-mono text-[#fda4af]">
                Solo Stealth Rules: -50% Speed &amp; Normal Dmg · <strong className="text-[#fde047]">+200% Assassination Dmg</strong> · Narrow Vision Cones
              </div>
            )}

            {showRaidPicker && renderRaidPicker()}

            {soloSub === 'espionage' && (
              <div className="p-3.5 bg-[#120e1c] border border-[#4a2138] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#ffe4e6]">
                      The Velvet Spire · Solo Espionage Contract
                    </div>
                    <div className="text-[11px] text-[#b4a7c7]">
                      {ESPIONAGE_FLOORS.length} Vertical Stories (B1–4F) · 26 Hiding Spots · Press [M] for Blueprint
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(['full_contract', 'assassination', 'intel_heist'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setEspMissionType(m)}
                        className={`px-2.5 py-1 text-[11px] font-mono border cursor-pointer ${
                          espMissionType === m
                            ? 'bg-[#361124] border-[#fb7185] text-[#ffe4e6] font-bold'
                            : 'bg-[#121623] border-[#2c334a] text-[#9aa2b8] hover:text-white'
                        }`}
                      >
                        {ESPIONAGE_MISSION_META[m].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#321938] text-[11px]">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fda4af]">
                      What to Expect
                    </div>
                    <p className="text-[#f1e4f5] leading-snug">
                      {ESPIONAGE_MISSION_META[espMissionType].shortDesc}
                    </p>
                    <p className="text-[#b4a7c7] leading-snug">
                      Slow stealth pace, 30+ patrolling guards with wall-clipped vision cones, lethal 3.5× sneak takedowns, and extraction at the 4F Belfry Rope-Line or B1 Shadow Skiff.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fbbf24]">
                      Rewards
                    </div>
                    <p className="text-[#e2e8f0] leading-snug tabular-nums">
                      <strong className="text-[#facc15]">+280 Gold</strong> · <strong className="text-[#38bdf8]">+10 Shards</strong> · Stealth Grade (S / A / B / C by alerts &amp; alarms).
                    </p>
                    <p className="text-[#fde68a] leading-snug">
                      <strong className="text-[#f59e0b]">PvE Heirloom:</strong> {PVE_HEIRLOOMS.velvet_clasp.name} ({PVE_HEIRLOOMS.velvet_clasp.shortBonus}){' '}
                      <span className="font-mono text-[10px] text-[#9aa2b8]">
                        {hasVelvet ? '· Unlocked' : '· Unlocks on completion'}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {showRaidPicker && hasBgVersionChoice(activeRaidId) && (
              <div data-testid="bg-version-toggle-launch" className="flex justify-center">
                <BgVersionToggle raidId={activeRaidId} />
              </div>
            )}

            {/* SOLO START BUTTON */}
            <button
              type="button"
              disabled={showRaidPicker && selectedIsLocked}
              onClick={handleLaunchSolo}
              style={showRaidPicker ? { backgroundColor: RAID_BTN_BG[activeRaidId] } : undefined}
              className="w-full py-3 px-4 bg-[#9f1239] hover:brightness-115 disabled:opacity-45 border border-[#fde68a]/35 text-white text-sm font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                Start{' '}
                {soloSub === 'espionage'
                  ? 'Solo Shadow Contract'
                  : soloSub === 'assassination'
                    ? `${selectedRaid.name} (Assassination)`
                    : selectedRaid.name}
              </span>
            </button>
          </div>
        )}

        {/* ================================================================= */}
        {/* CATEGORY 2: CO-OP (ONLY CO-OP MODES + 3 MP LAUNCH BUTTONS)         */}
        {/* ================================================================= */}
        {category === 'coop' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setCoopSub('coop_raid');
                  onSelectCoopMode('standard');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  coopSub === 'coop_raid'
                    ? 'bg-[#12263e] border-[#38bdf8] text-[#bae6fd] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Swords className="w-3.5 h-3.5" />
                Co-Op Raids
              </button>
              <button
                type="button"
                onClick={() => {
                  setCoopSub('coop_assassination');
                  onSelectCoopMode('assassination');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  coopSub === 'coop_assassination'
                    ? 'bg-[#33111c] border-[#fb7185] text-[#fecdd3] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Skull className="w-3.5 h-3.5" />
                Co-Op Assassination
              </button>
              <button
                type="button"
                onClick={() => {
                  setCoopSub('coop_expedition');
                  onSelectCoopMode('coop_expedition');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  coopSub === 'coop_expedition'
                    ? 'bg-[#291d0e] border-[#f59e0b] text-[#fde68a] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-[#f59e0b]" />
                Pilgrimage Expedition
              </button>
              <button
                type="button"
                onClick={() => {
                  setCoopSub('espionage');
                  onSelectCoopMode('espionage');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  coopSub === 'espionage'
                    ? 'bg-[#1c132d] border-[#f43f5e] text-[#fda4af] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5 text-[#fb7185]" />
                Shadow Contract
              </button>
            </div>

            {showRaidPicker && renderRaidPicker()}

            {coopSub === 'coop_expedition' && (
              <div className="p-3.5 bg-[#17120c] border border-[#593f19] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#fef3c7]">
                      The Pilgrimage of Ashenvale · Long Co-Op Adventure
                    </div>
                    <div className="text-[11px] text-[#d6bfa0]">
                      {EXPEDITION_REGIONS.length} Continuous Regions (15,600px World) · 4 Bonfire Checkpoints · Press [M] for Atlas
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    {([2, 3] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setExpPartySize(sz)}
                        className={`px-2.5 py-1 text-xs font-mono border cursor-pointer ${
                          expPartySize === sz
                            ? 'bg-[#36240c] border-[#f59e0b] text-[#fde68a] font-bold'
                            : 'bg-[#121623] border-[#2d354d] text-[#9aa2b8]'
                        }`}
                      >
                        {sz}P Party
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#3b2a13] text-[11px]">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fcd34d]">
                      What to Expect
                    </div>
                    <p className="text-[#f5e7d0] leading-snug">
                      Slow, methodical 2–3P journey across Hearthwatch Outpost, Sunless Weald, Sunken Ruin, Shattered Causeway, Obsidian Sanctum &amp; Throne of Ash.
                    </p>
                    <p className="text-[#d6bfa0] leading-snug">
                      Meet 4 Quest NPCs, unseal 3 Sun-Seals, uncover 8 hidden secrets, rest at Bonfires with shared Soul Embers, and defeat 2 Mini-Bosses plus 3-phase boss <strong className="text-[#fde68a]">Malakor the Unforgiven</strong>.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fbbf24]">
                      Rewards
                    </div>
                    <p className="text-[#fef3c7] leading-snug tabular-nums">
                      <strong className="text-[#facc15]">600+ Gold</strong> (scales with NPC quests, secrets &amp; Astral Ore) · <strong className="text-[#38bdf8]">25+ Shards</strong> · <strong className="text-[#c084fc]">+5 Boss Cores</strong>.
                    </p>
                    <p className="text-[#fde68a] leading-snug">
                      <strong className="text-[#f59e0b]">PvE Heirloom:</strong> {PVE_HEIRLOOMS.sovereign_crest.name} ({PVE_HEIRLOOMS.sovereign_crest.shortBonus}){' '}
                      <span className="font-mono text-[10px] text-[#b4a084]">
                        {hasSovereign ? '· Unlocked' : '· Unlocks on victory'}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {coopSub === 'espionage' && (
              <div className="p-3.5 bg-[#120e1c] border border-[#4a2138] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#ffe4e6]">
                      The Velvet Spire · Co-Op Stealth Infiltration
                    </div>
                    <div className="text-[11px] text-[#b4a7c7]">
                      {ESPIONAGE_FLOORS.length} Floors · 26 Hiding Spots · Coordinated Takedowns · Press [M] for Blueprint
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {([2, 3] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setEspPartySize(sz)}
                        className={`px-2 py-1 text-[11px] font-mono border cursor-pointer ${
                          Math.max(2, espPartySize) === sz
                            ? 'bg-[#361124] border-[#fb7185] text-[#ffe4e6] font-bold'
                            : 'bg-[#121623] border-[#2c334a] text-[#9aa2b8]'
                        }`}
                      >
                        {sz}P
                      </button>
                    ))}
                    {(['full_contract', 'assassination', 'intel_heist'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setEspMissionType(m)}
                        className={`px-2 py-1 text-[11px] font-mono border cursor-pointer ${
                          espMissionType === m
                            ? 'bg-[#26142e] border-[#c084fc] text-[#f3e8ff] font-bold'
                            : 'bg-[#121623] border-[#2c334a] text-[#9aa2b8]'
                        }`}
                      >
                        {ESPIONAGE_MISSION_META[m].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#321938] text-[11px]">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fda4af]">
                      What to Expect
                    </div>
                    <p className="text-[#f1e4f5] leading-snug">
                      {ESPIONAGE_MISSION_META[espMissionType].shortDesc}
                    </p>
                    <p className="text-[#b4a7c7] leading-snug">
                      Split across 5 vertical floors with {Math.max(2, espPartySize)} agents, bypass 30+ patrolling guards using wall-clipped vision cones &amp; 3.5× silent takedowns, then extract together.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fbbf24]">
                      Rewards
                    </div>
                    <p className="text-[#e2e8f0] leading-snug tabular-nums">
                      <strong className="text-[#facc15]">+280 Gold</strong> · <strong className="text-[#38bdf8]">+10 Shards</strong> · Team Stealth Grade (S / A / B / C).
                    </p>
                    <p className="text-[#fde68a] leading-snug">
                      <strong className="text-[#f59e0b]">PvE Heirloom:</strong> {PVE_HEIRLOOMS.velvet_clasp.name} ({PVE_HEIRLOOMS.velvet_clasp.shortBonus}){' '}
                      <span className="font-mono text-[10px] text-[#9aa2b8]">
                        {hasVelvet ? '· Unlocked' : '· Unlocks on completion'}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {renderMultiplayerMatchmaker('coop')}
          </div>
        )}

        {/* ================================================================= */}
        {/* CATEGORY 3: PVP (ONLY PVP MODES + FAIR-PLAY ZERO BANNER + 3 MP)    */}
        {/* ================================================================= */}
        {category === 'pvp' && (
          <div className="space-y-4">
            {/* Fair-Play Zero-Start Banner */}
            <div className="px-3 py-2 bg-[#121c2e] border border-[#38bdf8]/55 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-[#bae6fd]">
                <ShieldAlert className="w-4 h-4 text-[#38bdf8] shrink-0" />
                <span>
                  <strong className="text-white">Fair Play · Pure Zero Start:</strong> Every hero starts at Lv 1 with 0 carried bonuses. PvE Heirlooms, Artifacts &amp; Charms are disabled in PvP and restored in Camp.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setPvpSub('dota_pvp');
                  onSelectCoopMode('dota_pvp');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  pvpSub === 'dota_pvp'
                    ? 'bg-[#12263f] border-[#38bdf8] text-[#bae6fd] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Crown className="w-3.5 h-3.5 text-[#38bdf8]" />
                PvP Siege (Dota-Like)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPvpSub('enfo_survival');
                  onSelectCoopMode('enfo_survival');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border cursor-pointer ${
                  pvpSub === 'enfo_survival'
                    ? 'bg-[#28133d] border-[#a855f7] text-[#e9d5ff] font-bold'
                    : 'bg-[#101420] border-[#283149] text-[#9aa2b8] hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#c084fc]" />
                Enfo&apos;s Team Survival
              </button>
            </div>

            {pvpSub === 'dota_pvp' && (
              <div className="p-3 bg-[#0f1626] border border-[#2a3b5e] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#e0f2fe]">
                      3-Lane PvP Siege · 4-Choice Level Evolution
                    </div>
                    <div className="text-[11px] text-[#94a3b8]">
                      Destroy enemy Towers &amp; Ancient Crystal · Press [M] to toggle Tactical Map
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    {([3, 5] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setMobaTeamSize(sz)}
                        className={`px-3 py-1 text-xs font-mono border cursor-pointer ${
                          mobaTeamSize === sz
                            ? 'bg-[#163154] border-[#38bdf8] text-[#bae6fd] font-bold'
                            : 'bg-[#121623] border-[#2d354d] text-[#9aa2b8]'
                        }`}
                      >
                        {sz}v{sz} {sz === 3 ? '(½ Map)' : '(Full)'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#1e2d4a] text-[11px]">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38bdf8]">
                      What to Expect
                    </div>
                    <p className="text-[#cbd5e1] leading-snug">
                      Push 3 lanes ({mobaTeamSize === 3 ? 'compact half-size arena' : 'full-size battlefield'}), clear 6 Neutral Camps for team buffs, contest the 2-minute Big Boss, and craft combined shop items.
                    </p>
                    <p className="text-[#94a3b8] leading-snug">
                      Every level-up offers 4 evolutions: HP+2×Regen, MP+3×Regen+Spell Power, Weapon Upgrade, or Spell+Item Upgrade.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fbbf24]">
                      Rewards &amp; Equalized Rules
                    </div>
                    <p className="text-[#e2e8f0] leading-snug">
                      <strong className="text-[#7dd3fc]">Pure Zero Start:</strong> Level 1 hero with 200 match gold and zero carried PvE bonuses.
                    </p>
                    <p className="text-[#94a3b8] leading-snug">
                      Pure skill-based competitive match — your Base Camp gold, Heirlooms, Artifacts &amp; Charms stay safely preserved and restore on exit.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {pvpSub === 'enfo_survival' && (
              <div className="p-3 bg-[#181026] border border-[#4c2875] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#f3e8ff]">
                      Enfo&apos;s Team Survival · Twin Mirrored Arenas
                    </div>
                    <div className="text-[11px] text-[#c4b5fd]">
                      30 Shared Team Lives · Escalating Waves · Cross-Rift Sabotage Spells
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    {([3, 5] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setEnfoTeamSize(sz)}
                        className={`px-3 py-1 text-xs font-mono border cursor-pointer ${
                          enfoTeamSize === sz
                            ? 'bg-[#311652] border-[#c084fc] text-[#f3e8ff] font-bold'
                            : 'bg-[#121623] border-[#2d354d] text-[#9aa2b8]'
                        }`}
                      >
                        {sz}v{sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#361c57] text-[11px]">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#c084fc]">
                      What to Expect
                    </div>
                    <p className="text-[#e9d5ff] leading-snug">
                      Two mirrored arenas fight endless escalating monster waves side-by-side. Every leaked enemy costs Team Lives — outlast the enemy squad until their 30 lives hit zero.
                    </p>
                    <p className="text-[#c4b5fd] leading-snug">
                      Use 4-Choice Evolutions, the Arena Shop, and Cross-Rift Sabotage Spells to haste foes, summon hazards, and break the rival lane.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#fbbf24]">
                      Rewards &amp; Equalized Rules
                    </div>
                    <p className="text-[#e2e8f0] leading-snug">
                      <strong className="text-[#d8b4fe]">Pure Zero Start:</strong> Level 1 hero with 180 match gold and zero carried PvE bonuses.
                    </p>
                    <p className="text-[#94a3b8] leading-snug">
                      Pure fair-play survival duel — your Base Camp loadout, gold, and PvE Heirlooms are untouched and restored when returning to Camp.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {renderMultiplayerMatchmaker('pvp')}
          </div>
        )}
      </div>
    </div>
  );
}

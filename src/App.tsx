import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Backpack,
  BookOpen,
  Coins,
  Crown,
  Download,
  Droplets,
  Gem,
  Heart,
  Info,
  Pause,
  Play,
  RotateCcw,
  Skull,
  SlidersHorizontal,
  Swords,
  Volume2,
  VolumeX,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CastlevaniaFeelToggle } from './components/CastlevaniaFeelToggle';
import { ChallengePickModal } from './components/ChallengePickModal';
import { CraftingModal } from './components/CraftingModal';
import { ElementPickerModal, nextElementOfferLevel } from './components/ElementPickerModal';
import { AbilityIcon, ItemIcon, SpecialItemIcon, WeaponIcon, WeaponSkillIcon } from './components/GameIcons';
import { InventoryModal } from './components/InventoryModal';
import { LoreModal } from './components/LoreModal';
import { MobileAction, MobileControls, TouchDirectionalState, vibrate } from './components/MobileControls';
import { MobaHud } from './components/MobaHud';
import { EnfoHud } from './components/EnfoHud';
import { ExpeditionHud } from './components/ExpeditionHud';
import { EspionageHud } from './components/EspionageHud';
import { RaidSelectModal } from './components/RaidSelectModal';
import { VentureOfferModal } from './components/VentureOfferModal';
import { LeftHud, RightHud } from './components/SideHuds';
import { TuningPanel } from './components/TuningPanel';
import { CreditsModal } from './components/CreditsModal';
import type { MobaShopItemId, MobaTeamSize } from './game/mobaSiege';
import type { EnfoSabotageId } from './game/enfoSurvival';
import type { ExpeditionPartySize } from './game/coopExpedition';
import type { EspionageMissionType, EspionagePartySize } from './game/espionageContract';
import { MultiplayerClient, type MultiplayerSnapshot } from './game/multiplayerClient';
import { applyCastlevaniaTuning, castlevaniaAppliesTo, setCastlevaniaFrameActive } from './game/castlevaniaFeel';
import { cloneTuning, loadStoredTuning, saveStoredTuning } from './game/tuningStore';
import { sound } from './game/audio';
import { soundDirector } from './game/soundDirector';
import { frostSound } from './game/frostV17/frostSound';
import {
  BASE_ELEMENTS,
  BOSS_CHARMS,
  CHARACTERS,
  CHARM_SYNERGIES,
  COMBINED_ELEMENTS,
  DEFAULT_TUNING,
  getActiveElementDef,
  getRaidOrderScaling,
  RAID_ORDER,
  RAIDS,
} from './game/defaults';
import { GameEngine } from './game/engine';
import { renderGame } from './game/renderer';
import {
  AbilityId,
  ArtifactId,
  BaseElementId,
  CharacterId,
  CoopGameMode,
  HeroSkinId,
  HudSnapshot,
  InputState,
  ItemId,
  PartyMemberConfig,
  PveHeirloomId,
  RaidId,
  SacrificeAltarStat,
  SpecialItemId,
  TuningConfig,
  WeaponId,
} from './game/types';

/** Portrait phone layout: touch device held upright, or forced with ?mobile (?mobile=0 forces it off). */
function detectMobileLayout(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.has('mobile')) return params.get('mobile') !== '0';
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const touch = coarse || (navigator.maxTouchPoints ?? 0) > 0;
  return touch && window.innerHeight > window.innerWidth;
}

function BalanceDebugBar({
  onGo,
}: {
  onGo: (raidId: RaidId, cleared: number, venture: number) => void;
}) {
  const params = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search);
  if (!params?.has('balanceDebug')) return null;
  const [raidId, setRaidId] = useState<RaidId>('nocturne_castle');
  const [cleared, setCleared] = useState(0);
  const [venture, setVenture] = useState(0);
  return (
    <div className="pointer-events-auto absolute top-16 left-2 z-20 w-52 bg-[#0b0d13]/95 border border-[#e5a93c] p-2 text-[10px] font-mono text-[#f3efe6] space-y-1">
      <div className="text-[#e5a93c]">Balance test</div>
      <select className="w-full bg-[#151927] border border-[#2c334a]" value={raidId} onChange={(e) => setRaidId(e.target.value as RaidId)}>
        {RAID_ORDER.map((id) => (
          <option key={id} value={id}>
            {RAIDS[id].name}
          </option>
        ))}
      </select>
      <label className="flex justify-between gap-2">
        Raids cleared
        <input className="w-12 bg-[#151927] border border-[#2c334a] px-1" type="number" min={0} max={16} value={cleared} onChange={(e) => setCleared(Number(e.target.value))} />
      </label>
      <label className="flex justify-between gap-2">
        Venture Forth
        <input className="w-12 bg-[#151927] border border-[#2c334a] px-1" type="number" min={0} max={2} value={venture} onChange={(e) => setVenture(Number(e.target.value))} />
      </label>
      <button type="button" className="w-full border border-[#e5a93c] text-[#fde68a] py-1" onClick={() => onGo(raidId, cleared, venture)}>
        Jump to raid
      </button>
    </div>
  );
}

const FROST_TEST_FLOORS: { index: number; label: string; title: string }[] = [
  { index: 0, label: '1', title: 'Floor 1 · Aurora Outer Ramparts' },
  { index: 1, label: '2', title: 'Floor 2 · Permafrost Bell-Tower' },
  { index: 2, label: '3', title: 'Floor 3 · Frozen Battlement Bridges' },
  { index: 3, label: '4', title: 'Floor 4 · Hall of Frozen Kings' },
  { index: 4, label: 'Boss', title: 'Floor 5 · Final Boss, Summit of Frostwarden Citadel' },
];

/** TEST-only floor jumper. Lives outside the game canvas so it cannot ship as in-game UI. */
function FrostFloorTestBar({
  currentIndex,
  inFrostRaid,
  onJump,
  bgV11,
  onSetBg,
  layoutV12,
  onSetLayout,
  bossV13,
  onSetBossV13,
  enemiesNew,
  onSetEnemies,
  soundNew,
  onSetSound,
  boss,
}: {
  currentIndex: number;
  inFrostRaid: boolean;
  onJump: (index: number) => void;
  bgV11: boolean;
  onSetBg: (v11: boolean) => void;
  layoutV12: boolean;
  onSetLayout: (v12: boolean) => void;
  bossV13: boolean;
  onSetBossV13: (v13: boolean) => void;
  enemiesNew: boolean;
  onSetEnemies: (v: boolean) => void;
  soundNew: boolean;
  onSetSound: (v: boolean) => void;
  boss?: {
    active: boolean;
    god: boolean;
    onFight: () => void;
    onSkip: () => void;
    onGod: () => void;
    onHp10: () => void;
  };
}) {
  const bossBtn = (id: string, label: string, title: string, onClick: () => void, on = false, disabled = false) => (
    <button
      type="button"
      data-testid={id}
      title={title}
      disabled={disabled}
      onClick={(e) => {
        onClick();
        (e.currentTarget as HTMLButtonElement).blur();
      }}
      className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
        on ? 'border-[#f87171] bg-[#4c1d24] text-white' : 'border-[#334155] bg-[#162036] text-[#e2e8f0] hover:bg-[#1e2d4d]'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div
      data-testid="frost-floor-test-bar"
      className="shrink-0 flex items-center flex-wrap gap-1.5 px-3 py-1 border-b border-[#38bdf8]/40 bg-[#0a1220] text-[#e2e8f0]"
      role="region"
      aria-label="TEST frost floor switcher"
    >
      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#fde68a] border border-[#e5a93c]/70 px-1.5 py-0.5">
        TEST
      </span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">
        Frost floors
      </span>
      {FROST_TEST_FLOORS.map((f) => {
        const active = inFrostRaid && currentIndex === f.index;
        return (
          <button
            key={f.index}
            type="button"
            data-testid={`frost-floor-test-${f.index + 1}`}
            title={f.title}
            onClick={(e) => {
              onJump(f.index);
              (e.currentTarget as HTMLButtonElement).blur();
            }}
            className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer ${
              active
                ? 'border-[#38bdf8] bg-[#164e63] text-white'
                : 'border-[#334155] bg-[#162036] text-[#e2e8f0] hover:bg-[#1e2d4d]'
            }`}
          >
            {f.label}
          </button>
        );
      })}
      <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">BG:</span>
      {[false, true].map((v) => (
        <button
          key={v ? 'v11' : 'v9'}
          type="button"
          data-testid={v ? 'frost-bg-v11' : 'frost-bg-v9'}
          title={v ? 'Backdrop v11: raised backdrop, snow banks, zoomed-out distance' : 'Backdrop v9 (current)'}
          onClick={(e) => {
            onSetBg(v);
            (e.currentTarget as HTMLButtonElement).blur();
          }}
          className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer ${
            bgV11 === v
              ? 'border-[#38bdf8] bg-[#164e63] text-white'
              : 'border-[#334155] bg-[#162036] text-[#e2e8f0] hover:bg-[#1e2d4d]'
          }`}
        >
          {v ? 'v11' : 'v9'}
        </button>
      ))}
      <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">Layout:</span>
      {[false, true].map((v) => (
        <button
          key={v ? 'l12' : 'lold'}
          type="button"
          data-testid={v ? 'frost-layout-v12' : 'frost-layout-old'}
          title={v ? 'Layout v12: taller outside floors, deeper inside floors, cues of what comes next' : 'Current layout'}
          onClick={(e) => {
            onSetLayout(v);
            (e.currentTarget as HTMLButtonElement).blur();
          }}
          className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer ${
            layoutV12 === v
              ? 'border-[#38bdf8] bg-[#164e63] text-white'
              : 'border-[#334155] bg-[#162036] text-[#e2e8f0] hover:bg-[#1e2d4d]'
          }`}
        >
          {v ? 'v12' : 'old'}
        </button>
      ))}
      <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">Floor 5 boss:</span>
      {[true, false].map((v) => (
        <button
          key={v ? 'b13' : 'bold'}
          type="button"
          data-testid={v ? 'frost-boss-v13' : 'frost-boss-old'}
          title={v ? 'v13: The Drowned Queen (lake-hole boss fight)' : 'Old floor 5 boss room'}
          onClick={(e) => {
            onSetBossV13(v);
            (e.currentTarget as HTMLButtonElement).blur();
          }}
          className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer ${
            bossV13 === v
              ? 'border-[#38bdf8] bg-[#164e63] text-white'
              : 'border-[#334155] bg-[#162036] text-[#e2e8f0] hover:bg-[#1e2d4d]'
          }`}
        >
          {v ? 'v13' : 'old'}
        </button>
      ))}
      <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">Enemies:</span>
      {[false, true].map((v) => (
        <button
          key={v ? 'enemies-new' : 'enemies-old'}
          type="button"
          data-testid={v ? 'frost-enemies-new' : 'frost-enemies-old'}
          title={v ? 'New Frost Warden enemies (mockup v1): Warg, Harrier, Exile, Wraith, Sentinel, Oracle, Crawler, Brute, Eel, Thrall' : 'Old Frost Warden enemies'}
          onClick={(e) => {
            onSetEnemies(v);
            (e.currentTarget as HTMLButtonElement).blur();
          }}
          className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer ${
            enemiesNew === v
              ? 'border-[#38bdf8] bg-[#164e63] text-white'
              : 'border-[#334155] bg-[#162036] text-[#e2e8f0] hover:bg-[#1e2d4d]'
          }`}
        >
          {v ? 'new' : 'old'}
        </button>
      ))}
      <span className="ml-3 font-mono text-[10px] uppercase tracking-wider text-[#94a3b8]">Sound:</span>
      {[false, true].map((v) => (
        <button
          key={v ? 'sound-new' : 'sound-old'}
          type="button"
          data-testid={v ? 'frost-sound-new' : 'frost-sound-old'}
          title={v ? 'New sound pack (audio v2): stage music, ambience, SFX' : 'Old sound'}
          onClick={(e) => {
            onSetSound(v);
            (e.currentTarget as HTMLButtonElement).blur();
          }}
          className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer ${
            soundNew === v
              ? 'border-[#38bdf8] bg-[#164e63] text-white'
              : 'border-[#334155] bg-[#162036] text-[#e2e8f0] hover:bg-[#1e2d4d]'
          }`}
        >
          {v ? 'new' : 'old'}
        </button>
      ))}
      {boss && (
        <>
          <span className="mx-1 h-4 w-px bg-[#334155]" aria-hidden="true" />
          {bossBtn('frost-boss-fight', 'Boss Fight', 'v13 TEST: the lake-hole boss fight (The Drowned Queen)', boss.onFight, boss.active)}
          {bossBtn('frost-boss-skip', 'Phase ▸', 'TEST: skip to her next phase', boss.onSkip, false, !boss.active)}
          {bossBtn('frost-boss-god', boss.god ? 'God: ON' : 'God: off', 'TEST: player takes no damage in the boss arena', boss.onGod, boss.god, !boss.active)}
          {bossBtn('frost-boss-hp10', 'Boss HP 10%', 'TEST: set her HP to 10%', boss.onHp10, false, !boss.active)}
        </>
      )}
    </div>
  );
}

function useMobileLayout(): boolean {
  const [mobile, setMobile] = useState<boolean>(() => detectMobileLayout());
  useEffect(() => {
    const update = () => setMobile(detectMobileLayout());
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('nc-mobile', mobile);
    if (!mobile) return;
    // iOS Safari ignores user-scalable=no: block pinch / double-tap zoom gestures ourselves.
    const block = (e: Event) => e.preventDefault();
    let lastTouchEnd = 0;
    const onTouchEnd = (e: TouchEvent) => {
      const now = performance.now();
      if (now - lastTouchEnd < 300 && !(e.target as HTMLElement | null)?.closest('input,select,textarea')) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1) e.preventDefault();
    };
    document.addEventListener('gesturestart', block, { passive: false });
    document.addEventListener('touchend', onTouchEnd, { passive: false });
    document.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      document.removeEventListener('gesturestart', block);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('touchmove', onTouchMove);
    };
  }, [mobile]);
  return mobile;
}

/** Camera overrides for the portrait mobile view (zoom fitted to screen width + look-ahead). */
function buildMobileFrameTuning(t: TuningConfig, viewportW: number): TuningConfig {
  const widthFactor = Math.max(0.85, Math.min(1.7, viewportW / 390));
  const zoom = Math.max(0.3, (t.mobileZoom || 0.8) * widthFactor);
  const halfViewW = viewportW / (2 * zoom);
  return {
    ...t,
    zoom,
    cameraOffsetY: t.mobileCameraOffsetY,
    cameraDeadzoneX: Math.min(t.cameraDeadzoneX, halfViewW * 0.2),
    cameraLookAhead: t.mobileLookAhead,
  };
}

export default function App() {
  const isMobileLayout = useMobileLayout();
  const isMobileRef = useRef<boolean>(isMobileLayout);
  isMobileRef.current = isMobileLayout;
  const [paused, setPaused] = useState<boolean>(false);
  const pausedRef = useRef<boolean>(false);
  pausedRef.current = paused;
  const [tuning, setTuning] = useState<TuningConfig>(() => loadStoredTuning());
  const [showTuning, setShowTuning] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [showCredits, setShowCredits] = useState<boolean>(false);
  const [showLore, setShowLore] = useState<boolean>(false);
  const [playerName, setPlayerName] = useState<string>('Hunter');
  const [mpSnap, setMpSnap] = useState<MultiplayerSnapshot>({
    connected: false,
    clientId: null,
    room: null,
    openRooms: [],
    error: null,
  });
  const [localBotParty, setLocalBotParty] = useState<PartyMemberConfig[]>([]);
  const [localCoopMode, setLocalCoopMode] = useState<CoopGameMode>('standard');
  const localCoopModeRef = useRef<CoopGameMode>('standard');
  localCoopModeRef.current = localCoopMode;
  const mpClientRef = useRef<MultiplayerClient | null>(null);
  const [showElements, setShowElements] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).has('perkPreview');
  });
  const showLoreRef = useRef<boolean>(false);
  showLoreRef.current = showLore;
  const [loreInitialRaid, setLoreInitialRaid] = useState<RaidId | undefined>(undefined);
  const [upgradeFocusIdx, setUpgradeFocusIdx] = useState<number>(0);
  const upgradeFocusRef = useRef<number>(0);
  upgradeFocusRef.current = upgradeFocusIdx;
  const [hud, setHud] = useState<HudSnapshot>({
    characterId: 'hunter',
    inCamp: true,
    isBigBossRoom: false,
    activeRaidId: 'nocturne_castle',
    activeRaidName: 'Nocturne Castle',
    raidOrderTier: 1,
    raidsClearedInRun: [],
    offeredRaids: ['nocturne_castle', 'mushroom_kingdom', 'sand_fortress'],
    endRaidUnlocked: false,
    raidsRequiredForEnd: 3,
    roomNumber: 0,
    raidRoomsTotal: 4,
    raidsCompleted: 0,
    roomsCleared: [],
    shards: 4,
    bossCores: 0,
    ownedArtifacts: [],
    ownedPveHeirlooms: [],
    equippedPveHeirlooms: [],
    isPvpZeroMode: false,
    undyingUsed: false,
    bossChestSpawned: false,
    exitDoorUnlocked: false,

    stageIndex: -1,
    stageCount: 5,
    stageName: 'Base Camp · Crossroads',
    hp: 10,
    maxHp: 10,
    mp: 10,
    maxMp: 10,
    hpRegenLevel: 0,
    mpRegenLevel: 1,
    weapon: 'whip',
    unlockedWeapons: ['whip'],
    weaponDamageBonus: 0,
    isHidden: false,
    armorShield: 0,
    armorTimer: 0,
    fireWeaponTimer: 0,
    weaponSkillCooldown: 0,
    wallClingDir: 0,
    ledgeGrabActive: false,
    katanaCharging: false,
    unlockedAbilities: ['fireball'],
    unlockedAbilitySlots: 1,
    abilitySlots: ['fireball', 'dash_attack', 'grapple'],
    abilitySlotLevels: [1, 1, 1],
    abilityCooldowns: {
      fireball: 0,
      dash_attack: 0,
      grapple: 0,
      gas_bomb: 0,
      fire_weapon: 0,
      cinder_palm: 0,
      chain_storm: 0,
      venom_needles: 0,
      ricochet_snare: 0,
      aegis_slam: 0,
      solar_bloom: 0,
      prism_beam: 0,
      frost_nova: 0,
      phantom_blades: 0,
      meteor_call: 0,
      blood_siphon: 0,
    },
    itemSlots: ['health_potion', 'mana_potion', 'armor_potion'],
    itemCounts: {
      health_potion: 2,
      mana_potion: 2,
      armor_potion: 1,
    },
    specialItemSlot: 'eclipse_hourglass',
    specialItemSlots: ['eclipse_hourglass', 'eclipse_hourglass', 'eclipse_hourglass'],
    slotModes: ['spell', 'item', 'special'],
    surfaceWalkMode: 'none',
    specialItemCounts: {
      eclipse_hourglass: 1,
      hero_tag_horn: 0,
      smoke_vial: 1,
      fire_bomb: 1,
    },
    specialItemCooldown: 0,
    eclipseFreezeTimer: 0,
    nearbyInteractableLabel: null,
    enemiesRemaining: 0,
    enemiesTotal: 0,
    bossName: '',
    bossHp: null,
    bossMaxHp: null,
    bossActive: false,
    bossEnraged: false,
    activeBosses: [],
    status: 'CAMP',
    pendingUpgrades: [],
    upgradePromptTitle: '',
    hasDeferredUpgrade: false,
    deferredUpgradeTitle: '',
    assassinations: 0,
    crits: 0,
    progressPct: 0,
    level: 1,
    xp: 0,
    xpToNext: 5,
    baseElements: [],
    combinedElement: null,
    elementResonance: 0,
    affinityLevel: 0,
    affinityMaxLevel: 5,
    weaponPowerLevel: 1,
    weaponPowerEvolutionTier: 0,
    weaponTechniqueLevel: 0,
    itemSlotLevel: 1,
    itemSlotEvolutionTier: 0,
    specialItemSlotLevel: 1,
    specialItemSlotEvolutionTier: 0,
    weaponEvolutionTier: 0,
    spellEvolutionTier: 0,
    shadowChainTimer: 0,
    shadowChainCount: 0,
    minstrelSlowMo: false,
    parries: 0,
    parryCooldown: 0,
    secretsFound: 0,
    isCursedChamber: false,
    cursedDoorAvailable: false,
    tagPartner: null,
    tagPartnerCooldown: 0,
    gold: 60,
    raidGoldEarned: 0,
    raidDamageDealt: 0,
    raidElapsedSeconds: 0,
    raidMapRelicsCollected: 0,
    raidScore: 0,
    raidRank: 'C',
    runHeroLocked: null,
    testFreeHeroSwitch: true,
    skin: 'default',
    unlockedSkins: ['default'],
    unlockedSpecials: ['eclipse_hourglass', 'smoke_vial', 'fire_bomb'],
    charPermanentWeapons: ['whip'],
    charPermanentSpells: ['fireball'],
    runRelicLevels: { hp: 0, mp: 0, weapon: 0, spell: 0, regen: 0, agility: 0 },
    permAltarBonuses: { hp: 0, mp: 0, weapon: 0, spell: 0, regen: 0, agility: 0 },
    bossCharms: [],
    activeCharmSynergies: [],
    lastBossCharmDrop: null,
    cursedRelics: [],
    playerStatuses: {},
    collectedLoreIds: [],
    lastLoreToast: null,
    moba: null,
    enfo: null,
    expedition: null,
  });

  const lastMobaRosterRef = useRef<{
    teamSize?: MobaTeamSize;
    allyChars?: CharacterId[];
    enemyChars?: CharacterId[];
  }>({});

  const lastEnfoRosterRef = useRef<{
    teamSize?: MobaTeamSize;
    allyChars?: CharacterId[];
    enemyChars?: CharacterId[];
  }>({});

  const lastExpeditionRosterRef = useRef<{
    partySize?: ExpeditionPartySize;
    allyChars?: CharacterId[];
  }>({});

  const lastEspionageRosterRef = useRef<{
    missionType?: EspionageMissionType;
    partySize?: EspionagePartySize;
    allyChars?: CharacterId[];
  }>({});

  const [espBlueprintOpen, setEspBlueprintOpen] = useState(false);
  const [expMapOpen, setExpMapOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tuningRef = useRef<TuningConfig>(tuning);
  const engineRef = useRef<GameEngine | null>(null);

  const keysHeldRef = useRef<Set<string>>(new Set());
  const jumpQueuedRef = useRef<boolean>(false);
  const attackQueuedRef = useRef<boolean>(false);
  const weaponSkillQueuedRef = useRef<boolean>(false);
  const interactQueuedRef = useRef<boolean>(false);
  const spellQueuedRef = useRef<boolean>(false);
  const itemQueuedRef = useRef<boolean>(false);
  const specialItemQueuedRef = useRef<boolean>(false);
  const dropQueuedRef = useRef<boolean>(false);
  const touchDirsRef = useRef<TouchDirectionalState>({ left: false, right: false, up: false, down: false });
  const touchJumpHeldRef = useRef<boolean>(false);

  const [canExportHtml, setCanExportHtml] = useState(false);
  const [exportingHtml, setExportingHtml] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || window.location.protocol === 'file:') return;
    let cancelled = false;
    fetch('/api/export-html', { method: 'HEAD' })
      .then((res) => {
        if (!cancelled && res.ok) setCanExportHtml(true);
      })
      .catch(() => {
        /* Standalone static host (e.g. itch.io) — keep export button hidden */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleExportHtml = useCallback(async () => {
    if (exportingHtml) return;
    setExportingHtml(true);
    try {
      const res = await fetch('/api/export-html');
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'index.html';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch {
      /* ignore */
    } finally {
      setExportingHtml(false);
    }
  }, [exportingHtml]);

  useEffect(() => {
    tuningRef.current = tuning;
    saveStoredTuning(tuning);
  }, [tuning]);

  const handleTuningReplace = useCallback((next: TuningConfig) => {
    tuningRef.current = next;
    setTuning(next);
  }, []);

  const handleTestFreeze = useCallback(() => {
    engineRef.current?.previewKillFreeze(tuningRef.current);
  }, []);

  const handleTuningChange = useCallback(
    <K extends keyof TuningConfig>(key: K, value: TuningConfig[K]) => {
      setTuning((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleResetDefaults = useCallback(() => {
    setTuning(cloneTuning(DEFAULT_TUNING));
  }, []);

  const handleReturnToCamp = useCallback((preserveUpgrades?: boolean) => {
    if (engineRef.current) {
      const keep =
        preserveUpgrades !== undefined
          ? preserveUpgrades
          : engineRef.current.status !== 'GAME_OVER';
      engineRef.current.enterCamp(tuningRef.current, true, keep);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleStartRaid = useCallback((raidId?: RaidId) => {
    if (engineRef.current) {
      engineRef.current.startRaid(tuningRef.current, raidId);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleConfirmChallenges = useCallback((ids: Parameters<GameEngine['confirmRaidChallenges']>[0]) => {
    const engine = engineRef.current;
    if (!engine) return;
    const mp = mpClientRef.current;
    const snap = mp?.getSnapshot();
    const pendingRaid = (engine as unknown as { pendingRaidId?: RaidId }).pendingRaidId ?? engine.activeRaidId;
    if (mp && snap?.connected && snap.room && snap.room.hostId === snap.clientId) {
      mp.startRaid(pendingRaid, ids, snap.room.mode ?? localCoopMode);
    } else {
      engine.setCoopMode(localCoopMode);
      engine.confirmRaidChallenges(ids, tuningRef.current);
      setHud(engine.getHudSnapshot());
    }
  }, [localCoopMode]);

  // Derive active party list (live WebSocket room takes precedence, otherwise local bot party)
  const activeParty: PartyMemberConfig[] = mpSnap.room
    ? mpSnap.room.members.map((m, idx) => ({
        id: m.id,
        slotIndex: idx,
        name: m.name,
        characterId: m.characterId,
        weapon: m.weapon,
        skin: m.skin,
        isBot: m.isBot,
        isLocal: m.id === mpSnap.clientId,
      }))
    : localBotParty;

  const isPartyHost = mpSnap.room ? mpSnap.room.hostId === mpSnap.clientId : true;
  const activeCoopMode: CoopGameMode = mpSnap.room?.mode ?? localCoopMode;

  // Connect WebSocket client once and bridge events <-> GameEngine
  useEffect(() => {
    const client = new MultiplayerClient();
    mpClientRef.current = client;
    const unsub = client.subscribe((snap) => setMpSnap(snap));

    client.onRaidStart = (raidId, challenges, room) => {
      const eng = engineRef.current;
      if (!eng) return;
      const snap = client.getSnapshot();
      const members: PartyMemberConfig[] = room.members.map((m, idx) => ({
        id: m.id,
        slotIndex: idx,
        name: m.name,
        characterId: m.characterId,
        weapon: m.weapon,
        skin: m.skin,
        isBot: m.isBot,
        isLocal: m.id === snap.clientId,
      }));
      eng.setCoopMode(room.mode ?? 'standard');
      eng.configureCoopParty(members, snap.clientId ?? 'local', playerName);
      eng.launchCoopRaidDirect(raidId, challenges, tuningRef.current);
      setHud(eng.getHudSnapshot());
    };

    client.onArenaStart = (room) => {
      const eng = engineRef.current;
      if (!eng) return;
      const snap = client.getSnapshot();
      const members: PartyMemberConfig[] = room.members.map((m, idx) => ({
        id: m.id,
        slotIndex: idx,
        name: m.name,
        characterId: m.characterId,
        weapon: m.weapon,
        skin: m.skin,
        isBot: m.isBot,
        isLocal: m.id === snap.clientId,
      }));
      eng.configureCoopParty(members, snap.clientId ?? 'local', playerName);
      if (!eng.arenaActive) {
        eng.enterCoopArena(tuningRef.current);
      }
      setHud(eng.getHudSnapshot());
    };

    client.onArenaHit = (pkt) => {
      engineRef.current?.applyRemoteArenaHit(
        pkt.attackerId,
        pkt.targetId,
        pkt.damage,
        pkt.sourceX,
        tuningRef.current
      );
    };

    client.onArenaWinner = (winnerId, winnerName) => {
      engineRef.current?.applyRemoteArenaWinner(winnerId, winnerName, tuningRef.current);
      if (engineRef.current) setHud(engineRef.current.getHudSnapshot());
    };

    client.onRemotePlayerState = (pkt) => {
      engineRef.current?.applyRemotePlayerState(pkt);
    };

    client.connect();
    return () => {
      unsub();
      client.disconnect();
      mpClientRef.current = null;
    };
  }, []);

  // Keep GameEngine party config, mode & callbacks synced with current lobby state
  useEffect(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const localId = mpSnap.clientId ?? 'local';
    eng.setCoopMode(activeCoopMode);
    eng.configureCoopParty(activeParty, localId, playerName);
    eng.onCoopBossDefeated = () => {
      mpClientRef.current?.notifyBossDefeated();
    };
    eng.onArenaHitRemote = (targetId, damage, sourceX) => {
      mpClientRef.current?.sendArenaHit(targetId, damage, sourceX);
    };
    eng.onArenaWinnerDeclared = (winnerId, winnerName) => {
      mpClientRef.current?.declareArenaWinner(winnerId, winnerName);
    };
    eng.onOpenLore = () => {
      keysHeldRef.current.clear();
      setLoreInitialRaid(eng.activeRaidId);
      setShowLore(true);
    };
  }, [activeCoopMode, activeParty, mpSnap.clientId, playerName]);

  const handleSelectCoopMode = useCallback((mode: CoopGameMode) => {
    localCoopModeRef.current = mode;
    setLocalCoopMode(mode);
    engineRef.current?.setCoopMode(mode);
    const mp = mpClientRef.current;
    if (mp && mp.getSnapshot().connected && mp.getSnapshot().room) {
      mp.setMode(mode);
    }
    if (engineRef.current) setHud(engineRef.current.getHudSnapshot());
  }, []);

  const handleCreateMpRoom = useCallback(() => {
    const mp = mpClientRef.current;
    const eng = engineRef.current;
    const charId = eng?.player.characterId ?? hud.characterId;
    const weapon = eng?.player.weapon ?? hud.weapon;
    const skin = eng?.player.skin ?? hud.skin;
    if (mp && mp.getSnapshot().connected) {
      setLocalBotParty([]);
      mp.createRoom(playerName, charId, weapon, skin, localCoopModeRef.current);
    } else {
      setLocalBotParty([
        {
          id: 'local',
          slotIndex: 0,
          name: playerName || 'Hunter',
          characterId: charId,
          weapon,
          skin,
          isBot: false,
          isLocal: true,
        },
      ]);
    }
  }, [hud.characterId, hud.skin, hud.weapon, localCoopMode, playerName]);

  const handleJoinMpRoom = useCallback(
    (code: string) => {
      const mp = mpClientRef.current;
      const eng = engineRef.current;
      const charId = eng?.player.characterId ?? hud.characterId;
      const weapon = eng?.player.weapon ?? hud.weapon;
      const skin = eng?.player.skin ?? hud.skin;
      setLocalBotParty([]);
      mp?.joinRoom(code, playerName, charId, weapon, skin);
    },
    [hud.characterId, hud.skin, hud.weapon, playerName]
  );

  const handleLeaveMpRoom = useCallback(() => {
    mpClientRef.current?.leaveRoom();
    setLocalBotParty([]);
    engineRef.current?.configureCoopParty([], mpSnap.clientId ?? 'local', playerName);
  }, [mpSnap.clientId, playerName]);

  const handleAddBot = useCallback(
    (charId?: CharacterId) => {
      const mp = mpClientRef.current;
      if (mp && mp.getSnapshot().connected && mp.getSnapshot().room) {
        mp.addBot(charId);
        return;
      }
      setLocalBotParty((prev) => {
        if (prev.length >= 4) return prev;
        const botChars: CharacterId[] = ['thief', 'monk', 'wizard', 'assassin', 'minstrel', 'vanguard', 'bouncer', 'hunter'];
        const chosen = charId ?? botChars[prev.length % botChars.length];
        const botNames = ['Ser Alaric [BOT]', 'Vespera [BOT]', 'Kaelen [BOT]', 'Nyx [BOT]'];
        const used = new Set(prev.map((m) => m.name));
        const name = botNames.find((n) => !used.has(n)) ?? `Bot ${prev.length + 1} [BOT]`;
        return [
          ...prev,
          {
            id: `bot_${Date.now()}_${prev.length}`,
            slotIndex: prev.length,
            name,
            characterId: chosen,
            weapon: CHARACTERS[chosen].defaultWeapon,
            skin: 'default',
            isBot: true,
            isLocal: false,
          },
        ];
      });
    },
    []
  );

  const handleUpdateBot = useCallback((botId: string, charId: CharacterId) => {
    const mp = mpClientRef.current;
    if (mp && mp.getSnapshot().connected && mp.getSnapshot().room) {
      mp.updateBot(botId, charId);
      return;
    }
    setLocalBotParty((prev) =>
      prev.map((m) =>
        m.id === botId ? { ...m, characterId: charId, weapon: CHARACTERS[charId].defaultWeapon } : m
      )
    );
  }, []);

  const handleRemoveBot = useCallback((botId: string) => {
    const mp = mpClientRef.current;
    if (mp && mp.getSnapshot().connected && mp.getSnapshot().room) {
      mp.removeBot(botId);
      return;
    }
    setLocalBotParty((prev) =>
      prev.filter((m) => m.id !== botId).map((m, idx) => ({ ...m, slotIndex: idx }))
    );
  }, []);

  const handleQuickBotSquad = useCallback(
    (totalPlayers: 2 | 3 | 4) => {
      const mp = mpClientRef.current;
      const eng = engineRef.current;
      const charId = eng?.player.characterId ?? hud.characterId;
      const weapon = eng?.player.weapon ?? hud.weapon;
      const skin = eng?.player.skin ?? hud.skin;
      const botPool: CharacterId[] = ['thief', 'monk', 'wizard', 'assassin', 'vanguard', 'minstrel', 'bouncer'].filter(
        (c) => c !== charId
      ) as CharacterId[];

      if (mp && mp.getSnapshot().connected) {
        setLocalBotParty([]);
        mp.createRoom(playerName, charId, weapon, skin, localCoopModeRef.current);
        for (let i = 0; i < totalPlayers - 1; i++) {
          const cid = botPool[i % botPool.length];
          window.setTimeout(() => mp.addBot(cid), 70 * (i + 1));
        }
      } else {
        const botNames = ['Ser Alaric [BOT]', 'Vespera [BOT]', 'Kaelen [BOT]'];
        const squad: PartyMemberConfig[] = [
          {
            id: 'local',
            slotIndex: 0,
            name: playerName || 'Hunter',
            characterId: charId,
            weapon,
            skin,
            isBot: false,
            isLocal: true,
          },
        ];
        for (let i = 0; i < totalPlayers - 1; i++) {
          const cid = botPool[i % botPool.length];
          squad.push({
            id: `bot_${Date.now()}_${i}`,
            slotIndex: i + 1,
            name: botNames[i] ?? `Bot ${i + 1} [BOT]`,
            characterId: cid,
            weapon: CHARACTERS[cid].defaultWeapon,
            skin: 'default',
            isBot: true,
            isLocal: false,
          });
        }
        setLocalBotParty(squad);
      }
    },
    [hud.characterId, hud.skin, hud.weapon, localCoopMode, playerName]
  );

  const handleTestArenaNow = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const mp = mpClientRef.current;
    if (mp && mp.getSnapshot().connected && mp.getSnapshot().room) {
      mp.notifyBossDefeated();
    }
    eng.launchQuickArenaTest(tuningRef.current);
    setHud(eng.getHudSnapshot());
  }, []);

  const handleLaunchMobaSiege = useCallback(
    (teamSize: MobaTeamSize = 2, allyChars?: CharacterId[], enemyChars?: CharacterId[]) => {
      const eng = engineRef.current;
      if (!eng) return;
      lastMobaRosterRef.current = { teamSize, allyChars, enemyChars };
      eng.enterMobaSiege(tuningRef.current, teamSize, allyChars, enemyChars);
      setHud(eng.getHudSnapshot());
    },
    []
  );

  const handleToggleMobaShop = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.toggleMobaShop();
    setHud(eng.getHudSnapshot());
  }, []);

  const handleBuyMobaShopItem = useCallback((itemId: MobaShopItemId) => {
    const eng = engineRef.current;
    if (!eng) return;
    if (!eng.buyMobaShopItem(itemId, tuningRef.current)) {
      sound.playUi('error');
    }
    setHud(eng.getHudSnapshot());
  }, []);

  const handleRematchMoba = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const { teamSize = 2, allyChars, enemyChars } = lastMobaRosterRef.current;
    eng.enterMobaSiege(tuningRef.current, teamSize, allyChars, enemyChars);
    setHud(eng.getHudSnapshot());
  }, []);

  const handleLaunchEnfoSurvival = useCallback(
    (teamSize: MobaTeamSize = 3, allyChars?: CharacterId[], enemyChars?: CharacterId[]) => {
      const eng = engineRef.current;
      if (!eng) return;
      lastEnfoRosterRef.current = { teamSize, allyChars, enemyChars };
      eng.enterEnfoSurvival(tuningRef.current, teamSize, allyChars, enemyChars);
      setHud(eng.getHudSnapshot());
    },
    []
  );

  const handleToggleEnfoShop = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.toggleEnfoShop();
    setHud(eng.getHudSnapshot());
  }, []);

  const handleCastEnfoSabotage = useCallback((spellId: EnfoSabotageId) => {
    const eng = engineRef.current;
    if (!eng) return;
    if (!eng.castEnfoSabotage(spellId, 'blue', tuningRef.current)) {
      sound.playUi('error');
    }
    setHud(eng.getHudSnapshot());
  }, []);

  const handleBuyEnfoShopItem = useCallback((itemId: MobaShopItemId) => {
    const eng = engineRef.current;
    if (!eng) return;
    if (!eng.buyEnfoShopItem(itemId, tuningRef.current)) {
      sound.playUi('error');
    }
    setHud(eng.getHudSnapshot());
  }, []);

  const handleFortifyEnfoLives = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    if (!eng.fortifyEnfoLives(tuningRef.current)) {
      sound.playUi('error');
    }
    setHud(eng.getHudSnapshot());
  }, []);

  const handleRematchEnfo = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const { teamSize = 3, allyChars, enemyChars } = lastEnfoRosterRef.current;
    eng.enterEnfoSurvival(tuningRef.current, teamSize, allyChars, enemyChars);
    setHud(eng.getHudSnapshot());
  }, []);

  const handleLaunchExpedition = useCallback(
    (partySize: ExpeditionPartySize = 3, allyChars?: CharacterId[]) => {
      const eng = engineRef.current;
      if (!eng) return;
      lastExpeditionRosterRef.current = { partySize, allyChars };
      eng.enterCoopExpedition(tuningRef.current, partySize, allyChars);
      setHud(eng.getHudSnapshot());
    },
    []
  );

  const handleRematchExpedition = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const { partySize = 3, allyChars } = lastExpeditionRosterRef.current;
    eng.enterCoopExpedition(tuningRef.current, partySize, allyChars);
    setHud(eng.getHudSnapshot());
  }, []);

  const handleLaunchEspionage = useCallback(
    (
      missionType: EspionageMissionType = 'full_contract',
      partySize: EspionagePartySize = 2,
      allyChars?: CharacterId[]
    ) => {
      const eng = engineRef.current;
      if (!eng) return;
      lastEspionageRosterRef.current = { missionType, partySize, allyChars };
      setEspBlueprintOpen(false);
      eng.enterEspionageContract(tuningRef.current, missionType, partySize, allyChars);
      setHud(eng.getHudSnapshot());
    },
    []
  );

  const handleRematchEspionage = useCallback(() => {
    const eng = engineRef.current;
    if (!eng) return;
    const { missionType = 'full_contract', partySize = 2, allyChars } = lastEspionageRosterRef.current;
    setEspBlueprintOpen(false);
    eng.enterEspionageContract(tuningRef.current, missionType, partySize, allyChars);
    setHud(eng.getHudSnapshot());
  }, []);

  const handleCancelChallenges = useCallback(() => {
    engineRef.current?.cancelChallengePick();
    if (engineRef.current) setHud(engineRef.current.getHudSnapshot());
  }, []);

  const handleAcceptVenture = useCallback(() => {
    engineRef.current?.acceptVentureForth();
    if (engineRef.current) setHud(engineRef.current.getHudSnapshot());
  }, []);

  const handleDeclineVenture = useCallback(() => {
    engineRef.current?.declineVentureForth();
    if (engineRef.current) setHud(engineRef.current.getHudSnapshot());
  }, []);

  const handleCraftRecipe = useCallback((recipeId: string) => {
    if (engineRef.current) {
      if (!engineRef.current.craftRecipe(recipeId, tuningRef.current)) sound.playUi('error');
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleBuyGoldPrep = useCallback((recipeId: string) => {
    if (engineRef.current) {
      if (!engineRef.current.buyGoldPrep(recipeId, tuningRef.current)) sound.playUi('error');
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleUnlockForCurrentChar = useCallback(
    (kind: 'weapon' | 'spell' | 'special' | 'skin', id: string, coreCost: number) => {
      if (engineRef.current) {
        if (!engineRef.current.unlockForCurrentChar(kind, id, coreCost, tuningRef.current)) {
          sound.playUi('error');
        }
        setHud(engineRef.current.getHudSnapshot());
      }
    },
    []
  );

  const handleSelectSkin = useCallback((skinId: HeroSkinId) => {
    if (engineRef.current) {
      engineRef.current.selectSkin(skinId);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleSacrificeRelicAltar = useCallback((stat: SacrificeAltarStat) => {
    if (engineRef.current) {
      if (!engineRef.current.sacrificeRelicAltar(stat, tuningRef.current)) sound.playUi('error');
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleSelectSpecialItem = useCallback((specialId: SpecialItemId) => {
    if (engineRef.current) {
      engineRef.current.selectSpecialItem(specialId);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleSelectSpecialItemForSlot = useCallback(
    (slotIndex: 0 | 1 | 2, specialId: SpecialItemId) => {
      if (engineRef.current) {
        engineRef.current.selectSpecialItemForSlot(slotIndex, specialId);
        setHud(engineRef.current.getHudSnapshot());
      }
    },
    []
  );

  const handleSetSlotMode = useCallback(
    (slotIndex: 0 | 1 | 2, mode: 'spell' | 'item' | 'special') => {
      if (engineRef.current) {
        engineRef.current.setSlotMode(slotIndex, mode);
        setHud(engineRef.current.getHudSnapshot());
      }
    },
    []
  );

  const handleDeferUpgrade = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.deferUpgradeChoice();
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleReopenDeferredUpgrade = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.reopenDeferredUpgrade();
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleCraftArtifact = useCallback((artifactId: ArtifactId) => {
    if (engineRef.current) {
      if (!engineRef.current.craftArtifact(artifactId, tuningRef.current)) sound.playUi('error');
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleCraftPveHeirloom = useCallback((heirloomId: PveHeirloomId) => {
    if (engineRef.current) {
      if (!engineRef.current.craftPveHeirloom(heirloomId, tuningRef.current)) sound.playUi('error');
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleToggleEquipPveHeirloom = useCallback((heirloomId: PveHeirloomId) => {
    if (engineRef.current) {
      if (!engineRef.current.toggleEquipPveHeirloom(heirloomId)) sound.playUi('error');
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleSacrificeArtifact = useCallback(
    (artifactId: ArtifactId, sacrificedSpellId?: AbilityId) => {
      if (engineRef.current) {
        engineRef.current.sacrificeForArtifact(
          artifactId,
          tuningRef.current,
          sacrificedSpellId
        );
        setHud(engineRef.current.getHudSnapshot());
      }
    },
    []
  );

  const handleCanSacrifice = useCallback((artifactId: ArtifactId): boolean => {
    return engineRef.current ? engineRef.current.canSacrificeForArtifact(artifactId) : false;
  }, []);

  const handleToggleInventory = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.toggleInventory();
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.closeModal();
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      sound.muted = next;
      return next;
    });
  }, []);

  const handleSelectWeapon = useCallback((weaponId: WeaponId) => {
    if (engineRef.current) {
      engineRef.current.selectWeapon(weaponId);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleSelectAbility = useCallback((slotIndex: 0 | 1 | 2, abilityId: AbilityId) => {
    if (engineRef.current) {
      engineRef.current.selectAbilityForSlot(slotIndex, abilityId);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleSelectItem = useCallback((slotIndex: 0 | 1 | 2, itemId: ItemId) => {
    if (engineRef.current) {
      engineRef.current.selectItemForSlot(slotIndex, itemId);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleSelectUpgrade = useCallback((optionId: string) => {
    if (engineRef.current) {
      engineRef.current.selectUpgrade(optionId, tuningRef.current);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, []);

  const handleTouchDirections = useCallback((dirs: TouchDirectionalState) => {
    touchDirsRef.current = dirs;
  }, []);

  const handleMobileAction = useCallback((action: MobileAction | 'drop', pressed: boolean) => {
    if (action === 'drop') {
      if (pressed) dropQueuedRef.current = true;
      return;
    }
    if (action === 'jump') {
      touchJumpHeldRef.current = pressed;
      if (pressed) jumpQueuedRef.current = true;
      return;
    }
    if (!pressed) return;
    if (action === 'skill') weaponSkillQueuedRef.current = true;
    else if (action === 'spell') spellQueuedRef.current = true;
    else if (action === 'interact') interactQueuedRef.current = true;
    else if (action === 'item') itemQueuedRef.current = true;
    else if (action === 'special') specialItemQueuedRef.current = true;
    else if (action === 'attack') attackQueuedRef.current = true;
  }, []);

  const handleReleaseFreeze = useCallback(() => {
    engineRef.current?.releaseKillFreeze();
  }, []);

  const handleChooseElement = useCallback((id: BaseElementId) => {
    if (engineRef.current?.chooseStartingElement(id)) {
      setHud(engineRef.current.getHudSnapshot());
      setShowElements(false);
    }
  }, []);

  const handleSetFrostStyle = useCallback(
    (style: 'moonlit_gothic' | 'crimson_eclipse' | 'astral_cathedral') => {
      if (!engineRef.current) return;
      engineRef.current.setFrostV9Art(false);
      engineRef.current.setFrostVisualStyle(style);
      setHud(engineRef.current.getHudSnapshot());
    },
    []
  );

  // Frostwarden v9 art (5-stage frost map + pixel tiles) — the default backdrop
  const handleSetFrostV9 = useCallback(() => {
    if (!engineRef.current) return;
    engineRef.current.setFrostV9Art(true);
    setHud(engineRef.current.getHudSnapshot());
  }, []);

  const handleCycleFrostStyle = useCallback(() => {
    if (!engineRef.current) return;
    const eng = engineRef.current;
    // order: v9 -> I -> II -> III -> v9
    if (eng.frostV9Art) {
      eng.setFrostV9Art(false);
      eng.setFrostVisualStyle('moonlit_gothic');
    } else if (eng.frostVisualStyle === 'astral_cathedral') {
      eng.setFrostV9Art(true);
    } else {
      eng.cycleFrostVisualStyle();
    }
    setHud(eng.getHudSnapshot());
  }, []);

  const handleTestFrostFloor = useCallback((index: number) => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.debugJumpFrostRoom(index, tuningRef.current);
    setHud(eng.getHudSnapshot());
    setPaused(false);
  }, []);

  const handleTestFrostBg = useCallback((v11: boolean) => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.setFrostBgV11(v11);
    setHud(eng.getHudSnapshot());
  }, []);

  const handleTestFrostBoss = useCallback((v13: boolean) => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.setFrostBossV13(v13, tuningRef.current);
    setHud(eng.getHudSnapshot());
    setPaused(false);
  }, []);

  const handleTestFrostEnemies = useCallback((v: boolean) => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.setFrostEnemiesNew(v, tuningRef.current);
    setHud(eng.getHudSnapshot());
    setPaused(false);
  }, []);
  const handleTestFrostSound = useCallback((v: boolean) => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.setFrostSoundNew(v);
    setHud(eng.getHudSnapshot());
  }, []);

  const handleTestFrostLayout = useCallback((v12: boolean) => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.setFrostLayoutV12(v12, tuningRef.current);
    setHud(eng.getHudSnapshot());
    setPaused(false);
  }, []);
  // v13 TEST: lake boss fight controls (outside the game view)
  const [lakeBossGod, setLakeBossGod] = useState(false);
  const lakeBossTest = {
    active: Boolean(engineRef.current?.lakeBoss),
    god: lakeBossGod,
    onFight: () => {
      const eng = engineRef.current;
      if (!eng) return;
      eng.debugLoadLakeBossArena(tuningRef.current);
      setHud(eng.getHudSnapshot());
      setPaused(false);
    },
    onSkip: () => engineRef.current?.debugLakeBossSkipPhase(),
    onGod: () => {
      const eng = engineRef.current;
      if (eng) setLakeBossGod(eng.debugLakeBossToggleGod());
    },
    onHp10: () => {
      const eng = engineRef.current;
      if (!eng) return;
      eng.debugLakeBossHp10();
      setHud(eng.getHudSnapshot());
    },
  };


  // Mobile: haptic pulse on each assassination / kill streak tick.
  const lastAssassinationsRef = useRef<number>(0);
  useEffect(() => {
    if (hud.assassinations > lastAssassinationsRef.current && isMobileRef.current) {
      vibrate(tuningRef.current.mobileHaptics !== false, [28, 40, 46]);
    }
    lastAssassinationsRef.current = hud.assassinations;
  }, [hud.assassinations]);

  // Reset upgrade focus to card 0 whenever a new relic/upgrade choice opens
  useEffect(() => {
    if (hud.status === 'CHOOSING_UPGRADE') {
      setUpgradeFocusIdx(0);
      upgradeFocusRef.current = 0;
    }
  }, [hud.status, hud.pendingUpgrades.length, hud.upgradePromptTitle]);

  // Strict Keyboard Bindings:
  // WASD Move & Crouch-Walk · 1 Attack · 2 Jump · 3 Weapon Skill · 0 Interact
  // 4 Cast Equipped Spell · 5 Use Equipped Item · 6 Use Special Item · I Inventory · Esc Close Modal · Tab Tuning
  // 7 / 8 / 9 and Q / E / F / T / C intentionally do NOTHING.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const code = e.code;

      // Never treat typing in the tuning panel (search / number boxes / paste box) as game input.
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      // Assassination "freeze until key": any key resumes (and is swallowed).
      if (engineRef.current?.releaseKillFreeze()) {
        e.preventDefault();
        return;
      }

      if (
        code === 'Space' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight'
      ) {
        e.preventDefault();
      }

      // When Lore Codex is open, let LoreModal handle all keyboard navigation (WASD / 0 / Esc)
      if (showLoreRef.current) {
        return;
      }

      const status = engineRef.current?.status;

      if (code === 'Escape' && !e.repeat) {
        if (engineRef.current?.expedition?.active && engineRef.current.expedition.activeDialogue) {
          engineRef.current.dismissExpeditionDialogue();
          return;
        }
        if (engineRef.current?.expedition?.active) {
          setExpMapOpen((prev) => {
            if (prev) return false;
            return prev;
          });
        }
        if (engineRef.current?.moba?.active && engineRef.current.moba.shopOpen) {
          handleToggleMobaShop();
          return;
        }
        if (engineRef.current?.enfo?.active && engineRef.current.enfo.shopOpen) {
          handleToggleEnfoShop();
          return;
        }
        if (
          status === 'CRAFTING' ||
          status === 'INVENTORY' ||
          status === 'RAID_SELECT' ||
          status === 'CHALLENGE_PICK'
        ) {
          handleCloseModal();
          return;
        }
      }

      if (code === 'KeyM' && !e.repeat && status === 'PLAYING') {
        if (engineRef.current?.espionage?.active) {
          e.preventDefault();
          setEspBlueprintOpen((prev) => !prev);
          return;
        }
        if (engineRef.current?.expedition?.active) {
          e.preventDefault();
          setExpMapOpen((prev) => !prev);
          return;
        }
      }

      if (code === 'KeyB' && !e.repeat && status === 'PLAYING') {
        if (engineRef.current?.moba?.active) {
          e.preventDefault();
          handleToggleMobaShop();
          return;
        }
        if (engineRef.current?.enfo?.active) {
          e.preventDefault();
          handleToggleEnfoShop();
          return;
        }
      }

      if (
        (engineRef.current?.moba?.active && engineRef.current.moba.shopOpen) ||
        (engineRef.current?.enfo?.active && engineRef.current.enfo.shopOpen)
      ) {
        return;
      }

      if (code === 'KeyI' && !e.repeat) {
        if (status === 'CAMP' || status === 'PLAYING' || status === 'INVENTORY') {
          handleToggleInventory();
          return;
        }
      }

      if (status === 'CRAFTING') {
        if (code === 'Digit0' || code === 'Numpad0') {
          handleCloseModal();
        }
        return;
      }

      // RaidSelectModal owns full WASD + 0/Enter + Esc navigation via its own capture listener
      if (status === 'RAID_SELECT') {
        return;
      }

      if (status === 'INVENTORY') {
        return;
      }

      // End-of-raid scorecard: press 0 or Enter to return to Base Camp
      if ((status === 'VICTORY' || status === 'GAME_OVER') && !e.repeat) {
        if (code === 'Digit0' || code === 'Numpad0' || code === 'Enter') {
          e.preventDefault();
          handleReturnToCamp(status === 'VICTORY');
          return;
        }
      }

      // Relic / Upgrade / Elemental Affinity choices: WASD (or Arrows) to move focus, 0 (or Enter) to choose, 1..9 quick-pick
      if (engineRef.current && status === 'CHOOSING_UPGRADE' && !e.repeat) {
        const opts = engineRef.current.pendingUpgrades;
        const count = opts.length;
        if (count > 0) {
          const cols = count === 4 ? 4 : count > 3 ? (count <= 6 ? 3 : 5) : count;
          const cur = Math.max(0, Math.min(count - 1, upgradeFocusRef.current));
          if (code === 'KeyA' || code === 'ArrowLeft') {
            e.preventDefault();
            const next = (cur - 1 + count) % count;
            upgradeFocusRef.current = next;
            setUpgradeFocusIdx(next);
            sound.playUi('hover');
            return;
          }
          if (code === 'KeyD' || code === 'ArrowRight') {
            e.preventDefault();
            const next = (cur + 1) % count;
            upgradeFocusRef.current = next;
            setUpgradeFocusIdx(next);
            sound.playUi('hover');
            return;
          }
          if (code === 'KeyW' || code === 'ArrowUp') {
            e.preventDefault();
            const step = count > 3 ? cols : 1;
            const next = cur - step >= 0 ? cur - step : (cur - 1 + count) % count;
            upgradeFocusRef.current = next;
            setUpgradeFocusIdx(next);
            sound.playUi('hover');
            return;
          }
          if (code === 'KeyS' || code === 'ArrowDown') {
            e.preventDefault();
            const step = count > 3 ? cols : 1;
            const next = cur + step < count ? cur + step : (cur + 1) % count;
            upgradeFocusRef.current = next;
            setUpgradeFocusIdx(next);
            sound.playUi('hover');
            return;
          }
          if (code === 'Escape') {
            e.preventDefault();
            handleDeferUpgrade();
            return;
          }
          // Only accept [0] to claim reward — prevents accidental mispicks from combat keys (1..6, Enter)!
          if (code === 'Digit0' || code === 'Numpad0') {
            e.preventDefault();
            if (opts[cur]) {
              handleSelectUpgrade(opts[cur].id);
            }
            return;
          }
        }
        return;
      }

      if (code === 'KeyR' && !e.repeat) {
        handleReturnToCamp();
        return;
      }

      if (code === 'Tab' && !e.repeat) {
        e.preventDefault();
        setShowTuning((prev) => !prev);
        return;
      }

      const wasHeld = keysHeldRef.current.has(code);
      keysHeldRef.current.add(code);

      if (!wasHeld) {
        if (code === 'Digit1' || code === 'Numpad1') {
          attackQueuedRef.current = true;
        }
        if (code === 'Digit2' || code === 'Numpad2' || code === 'Space') {
          jumpQueuedRef.current = true;
        }
        if (code === 'Digit3' || code === 'Numpad3') {
          weaponSkillQueuedRef.current = true;
        }
        if (code === 'Digit4' || code === 'Numpad4') {
          spellQueuedRef.current = true;
        }
        if (code === 'Digit5' || code === 'Numpad5') {
          itemQueuedRef.current = true;
        }
        if (code === 'Digit6' || code === 'Numpad6') {
          specialItemQueuedRef.current = true;
        }
        if (code === 'Digit0' || code === 'Numpad0') {
          interactQueuedRef.current = true;
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysHeldRef.current.delete(e.code);
    };

    const onWindowBlur = () => {
      keysHeldRef.current.clear();
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onWindowBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [
    handleReturnToCamp,
    handleCloseModal,
    handleToggleInventory,
    handleToggleMobaShop,
    handleToggleEnfoShop,
    handleSelectUpgrade,
    handleStartRaid,
  ]);

  // sound-v1: unlock audio on the first gesture, and play menu / UI sounds for button presses.
  useEffect(() => {
    const unlock = () => {
      sound.unlock();
    };
    const uiKind = (target: EventTarget | null): 'click' | 'chunky' | 'confirm' | 'back' | 'buy' | 'error' | null => {
      const el = target instanceof Element ? target : null;
      const btn = el?.closest('button, [role="button"]') as HTMLElement | null;
      if (!btn || btn.closest('[data-snd-skip]')) return null;
      const tag = btn.getAttribute('data-snd');
      if (tag === 'none') return null;
      if (btn.hasAttribute('disabled') || btn.getAttribute('aria-disabled') === 'true') return 'error';
      if (tag === 'chunky' || tag === 'confirm' || tag === 'back' || tag === 'buy' || tag === 'click') return tag;
      const label = `${btn.getAttribute('aria-label') ?? ''} ${btn.getAttribute('title') ?? ''} ${btn.textContent ?? ''}`.trim();
      if (/^(close|back|cancel|dismiss|×|✕|x)\b/i.test(label) || /\bclose\b/i.test(btn.getAttribute('aria-label') ?? '')) return 'back';
      return 'click';
    };
    const onDown = (e: PointerEvent) => {
      unlock();
      if (!tuningRef.current.sound.uiSounds) return;
      const k = uiKind(e.target);
      if (k) sound.playUi(k);
    };
    let lastHover: Element | null = null;
    const onOver = (e: MouseEvent) => {
      if (!tuningRef.current.sound.uiSounds || !window.matchMedia?.('(hover: hover)').matches) return;
      const btn = e.target instanceof Element ? (e.target.closest('button, [role="button"]') as HTMLElement | null) : null;
      if (!btn || btn === lastHover || btn.closest('[data-snd-skip]') || btn.hasAttribute('disabled')) {
        if (!btn) lastHover = null;
        return;
      }
      lastHover = btn;
      if (btn.getAttribute('data-snd') !== 'none') sound.playUi('hover');
    };
    window.addEventListener('pointerdown', onDown, true);
    window.addEventListener('keydown', unlock, true);
    window.addEventListener('touchstart', unlock, true);
    window.addEventListener('mouseover', onOver, true);
    return () => {
      window.removeEventListener('pointerdown', onDown, true);
      window.removeEventListener('keydown', unlock, true);
      window.removeEventListener('touchstart', unlock, true);
      window.removeEventListener('mouseover', onOver, true);
    };
  }, []);

  // Core Canvas Resize & Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!engineRef.current) {
      engineRef.current = new GameEngine(tuningRef.current);
      // Debug hook for tuning / automated smoke tests: open the game with ?debug in the URL.
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        if (
          params.has('debug') ||
          params.has('elementsPreview') ||
          params.has('doubleDown') ||
          params.has('weaponPower') ||
          params.has('itemAltar') ||
          params.has('finalRelic') ||
          params.has('fusionAura') ||
          params.has('perkPreview') ||
          params.has('levelUp') ||
          params.has('bossRelic')
        ) {
          (window as unknown as { __nocturneEngine?: GameEngine }).__nocturneEngine = engineRef.current;
          (window as unknown as { __nocturneSound?: unknown }).__nocturneSound = { sound, director: soundDirector, frost: frostSound };
        }
        if (params.has('elementsPreview')) {
          window.setTimeout(() => engineRef.current?.showcaseElements(), 400);
        }
        if (params.has('doubleDown')) {
          window.setTimeout(() => engineRef.current?.previewDoubleDown(), 500);
        }
        if (params.has('weaponPower')) {
          window.setTimeout(() => engineRef.current?.previewWeaponPower(), 500);
        }
        if (params.has('itemAltar')) {
          window.setTimeout(() => engineRef.current?.previewItemAltar(), 500);
        }
        if (params.has('finalRelic')) {
          window.setTimeout(() => engineRef.current?.previewFinalRelic(), 500);
        }
        if (params.has('fusionAura')) {
          window.setTimeout(() => engineRef.current?.previewFusionAura(), 500);
        }
        if (params.has('challengePick')) {
          window.setTimeout(() => engineRef.current?.previewChallengePick(), 400);
        }
        if (params.has('ventureOffer')) {
          window.setTimeout(() => engineRef.current?.previewVentureOffer(), 400);
        }
        const raid = params.get('raid');
        if (raid && raid in RAIDS && !params.has('challengePick') && !params.has('ventureOffer')) {
          const cleared = Number(params.get('cleared') ?? '0');
          const venture = Number(params.get('venture') ?? '0');
          window.setTimeout(() => engineRef.current?.debugBalanceRun(raid as RaidId, cleared, venture, tuningRef.current), 400);
        }
        if (params.has('levelUp')) {
          window.setTimeout(() => engineRef.current?.previewLevelUp(), 500);
        }
        if (params.has('bossRelic')) {
          window.setTimeout(() => engineRef.current?.previewBossRelic(), 500);
        }
      }
    }

    let viewportW = stage.clientWidth || 960;
    let viewportH = stage.clientHeight || 540;
    let frameTuningSrc: TuningConfig | null = null;
    let frameTuningW = 0;
    let frameTuning: TuningConfig = tuningRef.current;

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewportW = Math.max(isMobileRef.current ? 240 : 320, stage.clientWidth);
      viewportH = Math.max(isMobileRef.current ? 200 : 240, stage.clientHeight);
      canvas.width = Math.round(viewportW * dpr);
      canvas.height = Math.round(viewportH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();
    const resizeObserver = new ResizeObserver(syncCanvasSize);
    resizeObserver.observe(stage);

    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;
    let cvOverlayLive = false;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const held = keysHeldRef.current;
      const touch = touchDirsRef.current;
      const mobile = isMobileRef.current;
      const input: InputState = {
        left: held.has('KeyA') || held.has('ArrowLeft') || touch.left,
        right: held.has('KeyD') || held.has('ArrowRight') || touch.right,
        up: held.has('KeyW') || held.has('ArrowUp') || touch.up,
        down: held.has('KeyS') || held.has('ArrowDown') || touch.down,
        jumpHeld: held.has('Digit2') || held.has('Numpad2') || held.has('Space') || touchJumpHeldRef.current,
        attackHeld: held.has('Digit1') || held.has('Numpad1'),
        autoAttack: mobile,
        jumpJustPressed: jumpQueuedRef.current,
        attackJustPressed: attackQueuedRef.current,
        backdashJustPressed: weaponSkillQueuedRef.current,
        interactJustPressed: interactQueuedRef.current,
        spellJustPressed: spellQueuedRef.current,
        itemJustPressed: itemQueuedRef.current,
        specialItemJustPressed: specialItemQueuedRef.current,
        dropJustPressed: dropQueuedRef.current,
      };
      jumpQueuedRef.current = false;
      attackQueuedRef.current = false;
      weaponSkillQueuedRef.current = false;
      interactQueuedRef.current = false;
      spellQueuedRef.current = false;
      itemQueuedRef.current = false;
      specialItemQueuedRef.current = false;
      dropQueuedRef.current = false;

      const engine = engineRef.current!;
      engine.fx.mobile = mobile;
      if (mobile) {
        if (frameTuningSrc !== tuningRef.current || frameTuningW !== viewportW) {
          frameTuningSrc = tuningRef.current;
          frameTuningW = viewportW;
          frameTuning = buildMobileFrameTuning(tuningRef.current, viewportW);
        }
      } else {
        frameTuning = tuningRef.current;
      }
      // Castlevania feel is a per-frame overlay. Original mode and every other stage
      // keep the same tuning object the loop already built.
      const baseTuning = frameTuning;
      let castlevaniaHere = castlevaniaAppliesTo(engine.activeRaidId, engine.currentStage);
      setCastlevaniaFrameActive(castlevaniaHere);
      let liveTuning = castlevaniaHere ? applyCastlevaniaTuning(baseTuning, viewportH) : baseTuning;
      if (!pausedRef.current && !showLoreRef.current) {
        engine.update(dt, input, liveTuning, viewportW, viewportH);
        const appliesNow = castlevaniaAppliesTo(engine.activeRaidId, engine.currentStage);
        if (appliesNow !== castlevaniaHere) {
          castlevaniaHere = appliesNow;
          setCastlevaniaFrameActive(appliesNow);
          liveTuning = appliesNow ? applyCastlevaniaTuning(baseTuning, viewportH) : baseTuning;
          engine.buildEffectiveTuning(liveTuning);
        }
      } else if (castlevaniaHere || cvOverlayLive) {
        engine.buildEffectiveTuning(liveTuning);
      }
      cvOverlayLive = castlevaniaHere;
      soundDirector.update(engine, dt, liveTuning);
      renderGame(ctx, engine, liveTuning, viewportW, viewportH);

      hudSyncAccum += dt;
      if (hudSyncAccum >= 0.06) {
        hudSyncAccum = 0;
        setHud(engine.getHudSnapshot());
        const mp = mpClientRef.current;
        if (mp && mp.getSnapshot().connected && mp.getSnapshot().room) {
          mp.sendPlayerState({
            x: Math.round(engine.player.x),
            y: Math.round(engine.player.y),
            vx: Math.round(engine.player.vx),
            vy: Math.round(engine.player.vy),
            facing: engine.player.facing,
            hp: engine.player.hp,
            maxHp: engine.player.maxHp,
            alive: engine.player.hp > 0,
            attackState: engine.player.attackState,
            characterId: engine.player.characterId,
            weapon: engine.player.weapon,
            stageIndex: engine.stageIndex,
          });
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [isMobileLayout]);

  const activeChar = CHARACTERS[hud.characterId];

  // Modals / overlays: inside the game view on desktop, over game + control deck on mobile portrait.
  const modalLayer = (
    <>
          {/* Camp Crafting Forge, Hero Unlocks & Sacrifice Altar Modal */}
          {hud.status === 'CRAFTING' && (
            <CraftingModal
              hud={hud}
              onBuyGoldPrep={handleBuyGoldPrep}
              onUnlockForCurrentChar={handleUnlockForCurrentChar}
              onSelectSkin={handleSelectSkin}
              onSacrificeRelicAltar={handleSacrificeRelicAltar}
              onCraftRecipe={handleCraftRecipe}
              onCraftArtifact={handleCraftArtifact}
              onCraftPveHeirloom={handleCraftPveHeirloom}
              onSacrificeArtifact={handleSacrificeArtifact}
              canSacrifice={handleCanSacrifice}
              onClose={handleCloseModal}
            />
          )}

          {/* Inventory & Base Camp Loadout Modal (I) */}
          {hud.status === 'INVENTORY' && (
            <InventoryModal
              hud={hud}
              onSelectWeapon={handleSelectWeapon}
              onSelectAbility={handleSelectAbility}
              onSelectItem={handleSelectItem}
              onSelectSpecialItem={handleSelectSpecialItem}
              onSelectSpecialItemForSlot={handleSelectSpecialItemForSlot}
              onSetSlotMode={handleSetSlotMode}
              onSelectSkin={handleSelectSkin}
              onToggleEquipPveHeirloom={handleToggleEquipPveHeirloom}
              onClose={handleCloseModal}
            />
          )}

          {hud.status === 'CHALLENGE_PICK' && (
            <ChallengePickModal
              raidName={hud.pendingRaidName ?? hud.activeRaidName}
              oneLifeLocked={Boolean(hud.oneLifeLocked)}
              coopPartySize={hud.coopPartySize ?? 1}
              coopMode={activeCoopMode}
              onConfirm={handleConfirmChallenges}
              onCancel={handleCancelChallenges}
            />
          )}

          {/* Post-Raid Colosseum PvP Arena Result Modal (Winner Keeps the Raid Boss Relic!) */}
          {hud.status === 'ARENA_RESULT' && (
            <div className="absolute inset-0 bg-[#07090f]/90 backdrop-blur-[2px] flex items-center justify-center p-4 z-30">
              <div className="max-w-lg w-full bg-[#111522] border border-[#e5a93c]/70 shadow-[0_0_50px_rgba(229,169,60,0.25)] p-6 text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#241812] border border-[#e5a93c]/50 text-[11px] font-mono uppercase tracking-[0.2em] text-[#fde68a]">
                  <Crown className="w-4 h-4 text-[#facc15]" />
                  Colosseum Showdown Complete
                </div>

                <div className="space-y-1">
                  <h2
                    className="text-2xl font-bold tracking-wider"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: hud.arenaLocalWon ? '#fde047' : '#fb7185',
                    }}
                  >
                    {hud.arenaLocalWon
                      ? 'YOU CLAIMED THE RAID BOSS RELIC!'
                      : `${hud.arenaWinnerName ?? 'Rival'} CLAIMED THE RELIC!`}
                  </h2>
                  <p className="text-xs text-[#9aa2b8]">
                    {hud.arenaLocalWon
                      ? `Last hero standing in the ${hud.arenaRaidName ?? hud.activeRaidName} Colosseum!`
                      : `You kept all Raid XP & Gold, but ${hud.arenaWinnerName ?? 'your rival'} won the ${hud.arenaRaidName ?? hud.activeRaidName} Boss Relic.`}
                  </p>
                </div>

                {hud.arenaLocalWon && hud.arenaRelicRewards && hud.arenaRelicRewards.length > 0 && (
                  <div className="bg-[#0c0f18] border border-[#e5a93c]/40 p-3 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#e5a93c]">
                      Raid Boss Relic Kept
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      {hud.arenaRelicRewards.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 text-[11px] font-mono font-bold bg-[#1c1a29] border border-[#f59e0b]/50 text-[#fde68a]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {hud.coopFighters && hud.coopFighters.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 text-left">
                    {hud.coopFighters.map((f) => {
                      const isWinner = f.id === hud.arenaWinnerId;
                      return (
                        <div
                          key={f.id}
                          className={`px-3 py-2 border text-xs font-mono flex items-center justify-between ${
                            isWinner
                              ? 'bg-[#211b12] border-[#facc15] text-[#fef08a]'
                              : 'bg-[#0c0f18] border-[#252c40] text-[#94a3b8]'
                          }`}
                        >
                          <span className="truncate">
                            P{f.slotIndex + 1} · {f.name}
                          </span>
                          <span className="shrink-0 font-bold">
                            {isWinner ? 'CHAMPION' : 'K.O.'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  {isPartyHost && (
                    <button
                      type="button"
                      onClick={handleTestArenaNow}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold uppercase bg-[#23152a] hover:bg-[#311d3b] border border-[#c084fc]/60 text-[#e9d5ff]"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      Rematch Arena
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      mpClientRef.current?.returnToLobby();
                      handleReturnToCamp(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold uppercase tracking-widest bg-[#c82333] hover:bg-[#dc2626] text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Return to Camp
                  </button>
                </div>
              </div>
            </div>
          )}

          {hud.status === 'VENTURE_OFFER' && (
            <VentureOfferModal
              ventureForthCount={hud.ventureForthCount ?? 0}
              onAccept={handleAcceptVenture}
              onDecline={handleDeclineVenture}
            />
          )}

          {hud.status === 'RAID_SELECT' && !showLore && (
            <RaidSelectModal
              hud={hud}
              mp={mpSnap}
              playerName={playerName}
              onPlayerNameChange={(nextName) => {
                setPlayerName(nextName);
                const eng = engineRef.current;
                if (eng && mpClientRef.current?.getSnapshot().room) {
                  mpClientRef.current.updateHero(nextName, eng.player.characterId, eng.player.weapon, eng.player.skin);
                }
              }}
              localParty={activeParty}
              coopMode={activeCoopMode}
              onSelectCoopMode={handleSelectCoopMode}
              isHost={isPartyHost}
              onCreateRoom={handleCreateMpRoom}
              onJoinRoom={handleJoinMpRoom}
              onLeaveRoom={handleLeaveMpRoom}
              onRefreshRooms={() => mpClientRef.current?.refreshRooms()}
              onAddBot={handleAddBot}
              onUpdateBot={handleUpdateBot}
              onRemoveBot={handleRemoveBot}
              onQuickBotSquad={handleQuickBotSquad}
              onTestArenaNow={handleTestArenaNow}
              onStartRaid={handleStartRaid}
              onLaunchMobaSiege={handleLaunchMobaSiege}
              onLaunchEnfoSurvival={handleLaunchEnfoSurvival}
              onLaunchExpedition={handleLaunchExpedition}
              onLaunchEspionage={handleLaunchEspionage}
              onClose={handleCloseModal}
            />
          )}

          {hud.moba?.active && (
            <MobaHud
              moba={hud.moba}
              gold={hud.gold}
              onToggleShop={handleToggleMobaShop}
              onBuyItem={handleBuyMobaShopItem}
              onRematch={handleRematchMoba}
              onReturnToCamp={() => handleReturnToCamp(true)}
            />
          )}

          {hud.enfo?.active && (
            <EnfoHud
              enfo={hud.enfo}
              gold={hud.gold}
              onToggleShop={handleToggleEnfoShop}
              onCastSabotage={handleCastEnfoSabotage}
              onBuyItem={handleBuyEnfoShopItem}
              onFortifyLives={handleFortifyEnfoLives}
              onRematch={handleRematchEnfo}
              onReturnToCamp={() => handleReturnToCamp(true)}
            />
          )}

          {hud.expedition?.active && (
            <ExpeditionHud
              expedition={hud.expedition}
              mapOpen={expMapOpen}
              onToggleMap={() => setExpMapOpen((v) => !v)}
              onDismissDialogue={() => engineRef.current?.dismissExpeditionDialogue()}
              onRematch={() => {
                setExpMapOpen(false);
                handleRematchExpedition();
              }}
              onReturnToCamp={() => {
                setExpMapOpen(false);
                handleReturnToCamp(true);
              }}
            />
          )}

          {hud.espionage?.active && (
            <EspionageHud
              esp={hud.espionage}
              blueprintOpen={espBlueprintOpen}
              onToggleBlueprint={() => setEspBlueprintOpen((v) => !v)}
              onReplay={handleRematchEspionage}
              onReturnCamp={() => {
                setEspBlueprintOpen(false);
                handleReturnToCamp(Boolean(hud.espionage?.completed));
              }}
            />
          )}

          {/* Element Picker Modal */}
          {showElements && (
            <ElementPickerModal
              hud={hud}
              onChoose={handleChooseElement}
              onClose={() => setShowElements(false)}
            />
          )}

          {/* Lore Codex Modal (Opened from the Base Camp Lore Altar) */}
          {showLore && (
            <LoreModal
              collectedLoreIds={hud.collectedLoreIds}
              initialRaidId={loreInitialRaid}
              onClose={() => setShowLore(false)}
            />
          )}

          {/* Non-blocking Lore Discovered Toast */}
          {hud.lastLoreToast && !showLore && (hud.status === 'PLAYING' || hud.status === 'CAMP') && (
            <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 py-2.5 bg-[#121624]/95 border border-[#e5a93c] shadow-[0_0_24px_rgba(229,169,60,0.35)] text-left max-w-[92%]">
              <BookOpen className="w-5 h-5 text-[#fde68a] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#e5a93c]">
                  Lore Fragment Recovered ({hud.lastLoreToast.count}/4 · {hud.lastLoreToast.raidName})
                </div>
                <div className="text-xs font-semibold text-[#f3efe6] truncate">
                  {hud.lastLoreToast.title} — Read at Base Camp Lore Altar
                </div>
              </div>
            </div>
          )}

          {/* Deferred Reward Floating Chip (Multiplayer Choose-Later) */}
          {hud.status === 'PLAYING' && hud.hasDeferredUpgrade && (
            <div className="absolute top-12 right-3 z-20">
              <button
                type="button"
                onClick={handleReopenDeferredUpgrade}
                className="px-3 py-1.5 bg-[#241b0f]/95 hover:bg-[#332614] border border-[#e5a93c] text-[#fde68a] font-mono text-xs font-bold shadow-[0_0_18px_rgba(229,169,60,0.35)] animate-pulse cursor-pointer"
              >
                Reward Ready · Click or [0]
              </button>
            </div>
          )}

          {/* Choose Upgrade OR Pick-ANY Elemental Affinity (WASD to focus · ONLY [0] or click to choose) */}
          {hud.status === 'CHOOSING_UPGRADE' && hud.pendingUpgrades.length > 0 && (
            <div className="absolute inset-0 bg-[#080a10]/82 flex items-center justify-center p-2.5 sm:p-4 z-20 overflow-y-auto">
              <div
                className={`${
                  hud.pendingUpgrades.length === 4
                    ? 'max-w-5xl p-4 sm:p-5 space-y-3.5'
                    : hud.pendingUpgrades.length > 3
                      ? 'max-w-4xl p-3 sm:p-4 space-y-2.5'
                      : 'max-w-3xl p-5 space-y-4'
                } w-full bg-[#11141f] border border-[#2f364d]`}
              >
                {(hud.coopPartySize ?? 1) > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-[#2a1219] border border-[#f43f5e]/60 text-[11px] font-mono text-[#fda4af]">
                    <span>LIVE MULTIPLAYER — World does NOT pause! Press [Esc] to fight &amp; pick later.</span>
                    <button
                      type="button"
                      onClick={handleDeferUpgrade}
                      className="px-2.5 py-0.5 bg-[#3d1823] hover:bg-[#521f2e] border border-[#fb7185]/70 text-white font-bold cursor-pointer"
                    >
                      Choose Later [Esc]
                    </button>
                  </div>
                )}

                <div className="text-center space-y-0.5">
                  <h2
                    className={`${hud.pendingUpgrades.length > 4 ? 'text-base sm:text-lg' : 'text-xl'} font-bold tracking-wider text-[#e5a93c]`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {hud.upgradePromptTitle ||
                      (hud.pendingUpgrades.length === 4
                        ? 'Choose 1 of 4 Evolution Paths'
                        : hud.pendingUpgrades.length > 3
                          ? 'Choose 1 of 6 Elemental Affinities'
                          : 'Choose 1 of 3 Relics')}
                  </h2>
                  <p className="text-[11px] text-[#9aa2b8]">
                    A/D or Arrows · <strong className="text-[#fde68a]">[0]</strong> or click to pick
                  </p>
                </div>

                <div
                  className={
                    hud.pendingUpgrades.length === 4
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'
                      : hud.pendingUpgrades.length > 3
                        ? 'grid grid-cols-2 sm:grid-cols-3 gap-2'
                        : 'grid grid-cols-1 md:grid-cols-3 gap-4'
                  }
                >
                  {hud.pendingUpgrades.map((opt, idx) => {
                    const combinedDef = opt.combinedElementId
                      ? COMBINED_ELEMENTS[opt.combinedElementId]
                      : null;
                    const baseElDef = opt.elementId ? BASE_ELEMENTS[opt.elementId] : null;
                    const elVisual = combinedDef ?? baseElDef;
                    const isElementCard =
                      opt.kind === 'element_affinity' || opt.kind === 'element_resonance';
                    const isFocused = idx === upgradeFocusIdx;
                    const compact = hud.pendingUpgrades.length > 3;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-snd="none"
                        onMouseEnter={() => {
                          setUpgradeFocusIdx(idx);
                          upgradeFocusRef.current = idx;
                        }}
                        onClick={() => handleSelectUpgrade(opt.id)}
                        className={`text-left ${compact ? 'p-2.5 gap-2' : 'p-4 gap-4'} flex flex-col justify-between transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e5a93c] border ${
                          isFocused
                            ? 'bg-[#1d2438] border-[#e5a93c] ring-2 ring-[#e5a93c]/60 -translate-y-0.5'
                            : 'bg-[#161a28] hover:bg-[#1e2436] border-[#2c334a] hover:border-[#e5a93c]'
                        }`}
                        style={
                          isElementCard && elVisual
                            ? {
                                borderColor: isFocused ? '#fde68a' : `${elVisual.primaryColor}88`,
                                boxShadow: isFocused
                                  ? `0 0 22px ${elVisual.primaryColor}45, inset 0 0 24px ${elVisual.primaryColor}24`
                                  : `inset 0 0 24px ${elVisual.primaryColor}18`,
                              }
                            : undefined
                        }
                      >
                        <div className={compact ? 'space-y-1.5' : 'space-y-2.5'}>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-medium" style={{ color: opt.accent }}>
                              {opt.category}
                            </span>
                            <span
                              className={`font-mono ${
                                isFocused ? 'text-[#fde68a] font-bold' : 'text-[#7c859e]'
                              }`}
                            >
                              {isFocused ? '[0 · PICK]' : 'CLICK'}
                            </span>
                          </div>

                          {(isElementCard ||
                            opt.abilityId ||
                            opt.weaponId ||
                            opt.specialItemId ||
                            opt.kind === 'weapon_damage' ||
                            opt.kind === 'weapon_power' ||
                            opt.kind === 'weapon_technique' ||
                            opt.kind === 'item_slot_power' ||
                            opt.kind === 'special_item_slot_power' ||
                            opt.kind === 'assassin_training' ||
                            opt.kind === 'swift_footwork' ||
                            opt.kind === 'moba_hp_regen' ||
                            opt.kind === 'moba_mp_regen' ||
                            opt.kind === 'moba_spell_item_upgrade') && (
                            <div className="w-10 h-10 bg-[#101420] border border-[#2e364f] flex items-center justify-center">
                              {isElementCard && elVisual ? (
                                <span
                                  className="w-6 h-6 rounded-full border border-white/80"
                                  style={{
                                    background: elVisual.isCombined
                                      ? `linear-gradient(135deg, ${elVisual.primaryColor}, ${elVisual.secondaryColor})`
                                      : `radial-gradient(circle at 35% 35%, ${elVisual.glowColor}, ${elVisual.primaryColor} 65%, ${elVisual.secondaryColor})`,
                                    boxShadow: `0 0 12px ${elVisual.primaryColor}`,
                                  }}
                                />
                              ) : opt.kind === 'moba_hp_regen' ? (
                                <Heart className="w-5 h-5 text-[#ef4444]" />
                              ) : opt.kind === 'moba_mp_regen' ? (
                                <Droplets className="w-5 h-5 text-[#38bdf8]" />
                              ) : opt.kind === 'moba_spell_item_upgrade' ? (
                                <Sparkles className="w-5 h-5 text-[#c084fc]" />
                              ) : opt.abilityId ? (
                                <AbilityIcon id={opt.abilityId} className="w-6 h-6" />
                              ) : opt.weaponId ? (
                                <WeaponIcon id={opt.weaponId} className="w-6 h-6" />
                              ) : opt.specialItemId ? (
                                <SpecialItemIcon id={opt.specialItemId} className="w-6 h-6" />
                              ) : opt.kind === 'weapon_damage' ? (
                                <WeaponIcon id={hud.weapon} className="w-6 h-6" />
                              ) : opt.kind === 'weapon_power' ? (
                                <WeaponSkillIcon id={hud.weapon} className="w-6 h-6" />
                              ) : opt.kind === 'weapon_technique' ? (
                                <Zap className="w-5 h-5 text-[#38bdf8]" />
                              ) : opt.kind === 'item_slot_power' ? (
                                <ItemIcon id={hud.itemSlots[0]} className="w-6 h-6" />
                              ) : opt.kind === 'special_item_slot_power' ? (
                                <SpecialItemIcon id={hud.specialItemSlot} className="w-6 h-6" />
                              ) : opt.kind === 'assassin_training' ? (
                                <Skull className="w-5 h-5 text-[#f43f5e]" />
                              ) : opt.kind === 'swift_footwork' ? (
                                <Zap className="w-5 h-5 text-[#38bdf8]" />
                              ) : null}
                            </div>
                          )}

                          <h3 className="text-sm font-semibold text-[#f3efe6] leading-snug">
                            {opt.title}
                          </h3>
                          <p className="text-xs text-[#a5adc2] leading-relaxed">
                            {opt.description}
                          </p>
                        </div>

                        <div
                          className="pt-2 border-t border-[#242a3d] flex items-center justify-between text-xs font-medium"
                          style={{ color: isElementCard ? opt.accent : '#e5a93c' }}
                        >
                          <span>
                            {combinedDef
                              ? `Fuse ${combinedDef.name}`
                              : opt.kind === 'element_affinity'
                                ? 'Awaken Element'
                                : hud.moba?.active || hud.enfo?.active
                                  ? 'Evolve Hero'
                                  : 'Choose Relic'}
                          </span>
                          {isFocused && (
                            <span className="font-mono text-[10px] text-[#fde68a]">Press 0</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Victory / Defeat End-of-Raid Scorecard Overlay */}
          {(hud.status === 'VICTORY' || hud.status === 'GAME_OVER') && !hud.moba?.active && !hud.enfo?.active && !hud.expedition?.active && !hud.espionage?.active && (
            <div className="absolute inset-0 bg-[#080a10]/86 flex items-center justify-center p-4 sm:p-6 z-20 overflow-y-auto">
              <div className="max-w-lg w-full bg-[#121520] border border-[#323a52] p-6 text-center space-y-4">
                <div className="flex items-center justify-between border-b border-[#252c40] pb-3">
                  <div className="text-left">
                    <h2
                      className={`text-xl font-bold tracking-wider ${
                        hud.status === 'VICTORY' ? 'text-[#e5a93c]' : 'text-[#c82333]'
                      }`}
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {hud.status === 'VICTORY'
                        ? hud.activeRaidId === 'eclipse_gauntlet'
                          ? 'Eclipse Overlord Vanquished'
                          : `${hud.activeRaidName} Conquered`
                        : 'Fallen in the Raid'}
                    </h2>
                    <p className="text-[11px] text-[#9aa2b8]">
                      {hud.status === 'VICTORY'
                        ? 'Run Relics, Gold, Boss Charms & Gear carry back to Base Camp!'
                        : hud.failNote ||
                          'Run Relics & Boss Charms reset — Gold, Boss Cores, Hero Unlocks & Altar Bonuses endure!'}
                    </p>
                  </div>
                  <div
                    className="w-12 h-12 shrink-0 border-2 flex flex-col items-center justify-center bg-[#0d1018]"
                    style={{
                      borderColor:
                        hud.raidRank === 'S'
                          ? '#facc15'
                          : hud.raidRank === 'A'
                            ? '#34d399'
                            : hud.raidRank === 'B'
                              ? '#38bdf8'
                              : '#94a3b8',
                    }}
                  >
                    <span className="text-[8px] font-mono text-[#9aa2b8] leading-none">RANK</span>
                    <span
                      className="text-xl font-bold leading-tight"
                      style={{
                        color:
                          hud.raidRank === 'S'
                            ? '#facc15'
                            : hud.raidRank === 'A'
                              ? '#34d399'
                              : hud.raidRank === 'B'
                                ? '#38bdf8'
                                : '#cbd5e1',
                      }}
                    >
                      {hud.raidRank}
                    </span>
                  </div>
                </div>

                {/* End-of-Raid Scorecard Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-left">
                  <div className="p-2 bg-[#0d1019] border border-[#22283d]">
                    <div className="text-[9px] font-mono text-[#8a93ab] uppercase">Raid Score</div>
                    <div className="text-sm font-mono font-bold text-[#fde68a]">
                      {hud.raidScore.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-2 bg-[#0d1019] border border-[#22283d]">
                    <div className="text-[9px] font-mono text-[#8a93ab] uppercase">Gold Earned</div>
                    <div className="text-sm font-mono font-bold text-[#facc15]">
                      +{hud.raidGoldEarned}g <span className="text-[10px] text-[#9aa2b8]">({hud.gold}g)</span>
                    </div>
                  </div>
                  <div className="p-2 bg-[#0d1019] border border-[#22283d]">
                    <div className="text-[9px] font-mono text-[#8a93ab] uppercase">Clear Time</div>
                    <div className="text-sm font-mono font-bold text-[#38bdf8]">
                      {String(Math.floor(hud.raidElapsedSeconds / 60)).padStart(2, '0')}:
                      {String(Math.floor(hud.raidElapsedSeconds % 60)).padStart(2, '0')}
                    </div>
                  </div>
                  <div className="p-2 bg-[#0d1019] border border-[#22283d]">
                    <div className="text-[9px] font-mono text-[#8a93ab] uppercase">Damage Dealt</div>
                    <div className="text-sm font-mono font-bold text-[#fb7185]">
                      {hud.raidDamageDealt.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-2 bg-[#0d1019] border border-[#22283d]">
                    <div className="text-[9px] font-mono text-[#8a93ab] uppercase">Map Relics</div>
                    <div className="text-sm font-mono font-bold text-[#fbbf24]">
                      {hud.raidMapRelicsCollected}
                    </div>
                  </div>
                  <div className="p-2 bg-[#0d1019] border border-[#22283d]">
                    <div className="text-[9px] font-mono text-[#8a93ab] uppercase">Assassinations</div>
                    <div className="text-sm font-mono font-bold text-[#c084fc]">
                      {hud.assassinations}
                    </div>
                  </div>
                </div>

                {/* Boss Charm Earned & Synergies */}
                {hud.lastBossCharmDrop && (
                  <div
                    className="p-2.5 bg-[#191426] border text-left space-y-1"
                    style={{ borderColor: BOSS_CHARMS[hud.lastBossCharmDrop].color }}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: BOSS_CHARMS[hud.lastBossCharmDrop].color }}>
                      <Crown className="w-3.5 h-3.5" />
                      <span>Boss Charm Claimed: {BOSS_CHARMS[hud.lastBossCharmDrop].name}</span>
                    </div>
                    <div className="text-[11px] text-[#cbd5e1]">
                      {BOSS_CHARMS[hud.lastBossCharmDrop].effectSummary}
                    </div>
                    {hud.activeCharmSynergies.length > 0 && (
                      <div className="text-[10px] text-[#e9d5ff] pt-1 border-t border-[#2f2347]">
                        Active Synergies:{' '}
                        {hud.activeCharmSynergies
                          .map((s) => CHARM_SYNERGIES.find((c) => c.id === s)?.name ?? s)
                          .join(' · ')}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleReturnToCamp(hud.status === 'VICTORY')}
                    className="px-5 py-2.5 text-sm font-medium bg-[#c82333] hover:bg-[#d92b3c] text-white rounded transition-colors whitespace-nowrap"
                  >
                    Return to Base Camp [0]
                  </button>
                </div>
              </div>
            </div>
          )}
    </>
  );

  if (isMobileLayout) {
    const iconBtn = (
      key: string,
      label: string,
      icon: React.ReactNode,
      onPress: () => void,
      opts: { active?: boolean; disabled?: boolean; accent?: string } = {}
    ) => (
      <button
        key={key}
        type="button"
        aria-label={label}
        title={label}
        disabled={opts.disabled}
        data-mobile-menu={key}
        onClick={(e) => {
          vibrate(tuningRef.current.mobileHaptics !== false, 8);
          onPress();
          (e.currentTarget as HTMLButtonElement).blur();
        }}
        className="h-9 min-w-9 px-1.5 flex flex-col items-center justify-center rounded border transition-colors disabled:opacity-30"
        style={{
          borderColor: opts.active ? opts.accent ?? '#e5a93c' : '#2a2633',
          background: opts.active ? '#2a1d1d' : '#13121a',
          color: opts.active ? '#fde68a' : '#cfc6b6',
        }}
      >
        {icon}
        <span className="text-[7.5px] leading-none mt-0.5 tracking-wider uppercase text-[#8f8698]">{label}</span>
      </button>
    );
    const hpPct = Math.max(0, Math.min(100, (hud.hp / Math.max(1, hud.maxHp)) * 100));
    const mpPct = Math.max(0, Math.min(100, (hud.mp / Math.max(1, hud.maxMp)) * 100));
    const xpPct = Math.max(0, Math.min(100, (hud.xp / Math.max(1, hud.xpToNext)) * 100));
    const canMenu = hud.status === 'CAMP' || hud.status === 'PLAYING' || hud.status === 'INVENTORY';

    return (
      <div
        className="fixed inset-0 overflow-hidden flex flex-col bg-[#07080d] text-[#e8e4dc]"
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
          paddingLeft: 'env(safe-area-inset-left, 0px)',
          paddingRight: 'env(safe-area-inset-right, 0px)',
        }}
        data-layout="mobile-portrait"
      >
        {/* Compact top bar: menus + vitals */}
        <header className="shrink-0 bg-[#0d0c12] border-b border-[#2a2230] px-1.5 pt-1 pb-1 space-y-1">
          <div className="flex items-center gap-1">
            <span
              className="text-[11px] font-bold tracking-[0.14em] text-[#e5a93c] mr-auto pl-1 truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {hud.inCamp ? activeChar.name : `R${hud.roomNumber}/${hud.raidRoomsTotal}`}
            </span>
            {iconBtn('inventory', 'Bag', <Backpack className="w-4 h-4" />, handleToggleInventory, {
              active: hud.status === 'INVENTORY',
              disabled: !canMenu,
            })}
            {iconBtn(
              'element',
              'Elem',
              <Sparkles className="w-4 h-4" />,
              () => setShowElements(true),
              { active: showElements, accent: '#c084fc' }
            )}
            {!hud.inCamp &&
              iconBtn('camp', 'Camp', <RotateCcw className="w-4 h-4" />, () => {
                if (hud.status !== 'PLAYING' || window.confirm('Leave the raid and return to Base Camp?')) {
                  handleReturnToCamp();
                }
              })}
            {iconBtn('pause', paused ? 'Play' : 'Pause', paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />, () => setPaused((v) => !v), {
              active: paused,
            })}
            {iconBtn('mute', muted ? 'Muted' : 'Sound', muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />, handleToggleMute)}
            {iconBtn('credits', 'Credits', <Info className="w-4 h-4" />, () => setShowCredits(true), { active: showCredits })}
            {iconBtn('tune', 'Tune', <SlidersHorizontal className="w-4 h-4" />, () => setShowTuning((v) => !v), {
              active: showTuning,
              accent: '#c82333',
            })}
          </div>
          <div className="flex items-center gap-2 px-1 text-[9.5px] font-mono">
            <div className="flex-1 min-w-0">
              <div className="flex justify-between leading-none mb-0.5">
                <span className="text-[#f87171] font-bold">HP</span>
                <span className="tabular-nums text-[#f3efe6]">{hud.hp}/{hud.maxHp}</span>
              </div>
              <div className="h-2 bg-[#1b1015] border border-[#4a1d26]">
                <div className="h-full bg-gradient-to-r from-[#7f1d1d] to-[#dc2626]" style={{ width: `${hpPct}%` }} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between leading-none mb-0.5">
                <span className="text-[#93c5fd] font-bold">MP</span>
                <span className="tabular-nums text-[#f3efe6]">{hud.mp}/{hud.maxMp}</span>
              </div>
              <div className="h-2 bg-[#0f1424] border border-[#1e3a5f]">
                <div className="h-full bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6]" style={{ width: `${mpPct}%` }} />
              </div>
            </div>
            <div className="w-[74px] shrink-0">
              <div className="flex justify-between leading-none mb-0.5">
                <span className="text-[#38bdf8] font-bold">LV{hud.level}</span>
                <span className="text-[#facc15]">{hud.gold}g</span>
              </div>
              <div className="h-2 bg-[#161c2c] border border-[#2a3856]">
                <div className="h-full bg-gradient-to-r from-[#38bdf8] to-[#c084fc]" style={{ width: `${xpPct}%` }} />
              </div>
            </div>
          </div>
        </header>

        <FrostFloorTestBar
          currentIndex={hud.isBigBossRoom ? 4 : hud.stageIndex}
          inFrostRaid={!hud.inCamp && hud.activeRaidId === 'frost_wardens'}
          onJump={handleTestFrostFloor}
          bgV11={hud.frostBgV11 === true}
          onSetBg={handleTestFrostBg}
          layoutV12={hud.frostLayoutV12 === true}
          onSetLayout={handleTestFrostLayout}
          bossV13={hud.frostBossV13 !== false}
          onSetBossV13={handleTestFrostBoss}
          enemiesNew={hud.frostEnemiesNew !== false}
          onSetEnemies={handleTestFrostEnemies}
          soundNew={hud.frostSoundNew !== false}
          onSetSound={handleTestFrostSound}
          boss={lakeBossTest}
        />
        {/* Frostwarden Backdrop switcher: TEST control, kept outside the game view so it never covers the boss name/HP bar */}
        <div data-testid="frost-backdrop-bar" className="empty:hidden shrink-0 flex flex-wrap items-center gap-1.5 px-3 py-1 border-b border-[#38bdf8]/25 bg-[#0a1220]">
              {!hud.inCamp && (hud.activeRaidId === 'frost_wardens' || hud.activeRaidId === 'frostwarden_abyss') && (
                <div className="flex items-center gap-1 bg-[#070b16]/88 border border-[#38bdf8]/45 px-1.5 py-1 text-[9px] font-mono shadow-lg">
                  <button
                    type="button"
                    onClick={(e) => {
                      handleSetFrostV9();
                      (e.currentTarget as HTMLButtonElement).blur();
                    }}
                    className={`px-1.5 py-0.5 border ${
                      hud.frostV9Art !== false
                        ? 'bg-[#1c1240] border-[#a78bfa] text-[#ede9fe] font-bold'
                        : 'bg-[#0c1324] border-[#26324d] text-[#94a3b8] hover:text-white'
                    }`}
                  >
                    IV · v9
                  </button>
                  {(
                    [
                      { id: 'moonlit_gothic', label: 'I · Glacial' },
                      { id: 'crimson_eclipse', label: 'II · Blood' },
                      { id: 'astral_cathedral', label: 'III · Borealis' },
                    ] as const
                  ).map((opt) => {
                    const active = hud.frostV9Art === false && (hud.frostVisualStyle ?? 'moonlit_gothic') === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={(e) => {
                          handleSetFrostStyle(opt.id);
                          (e.currentTarget as HTMLButtonElement).blur();
                        }}
                        className={`px-1.5 py-0.5 border transition-colors ${
                          active
                            ? opt.id === 'crimson_eclipse'
                              ? 'bg-[#4c0d1f] border-[#f43f5e] text-[#ffe4e6] font-bold'
                              : opt.id === 'astral_cathedral'
                                ? 'bg-[#3b2d14] border-[#fbbf24] text-[#fef3c7] font-bold'
                                : 'bg-[#10294a] border-[#38bdf8] text-[#e0f2fe] font-bold'
                            : 'bg-[#0c1324] border-[#26324d] text-[#94a3b8] hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={(e) => {
                      handleCycleFrostStyle();
                      (e.currentTarget as HTMLButtonElement).blur();
                    }}
                    title="Switch Frostwarden Pixel-Art Backdrop"
                    className="px-1.5 py-0.5 border border-[#475569] bg-[#162036] text-[#e2e8f0]"
                  >
                    ↻
                  </button>
                </div>
              )}
        </div>

        <main className="flex-1 flex flex-col min-h-0 relative overflow-hidden">
          {/* Game view: fills the top part, never covered by controls */}
          <div
            ref={stageRef}
            className="flex-1 relative min-h-0 overflow-hidden bg-[#07090f] touch-none"
            data-mobile-stage
            onPointerDownCapture={handleReleaseFreeze}
          >
            <canvas ref={canvasRef} className="block w-full h-full touch-none" />
            <CastlevaniaFeelToggle />
            <BalanceDebugBar onGo={(raidId, cleared, venture) => engineRef.current?.debugBalanceRun(raidId, cleared, venture, tuningRef.current)} />

            {/* Small status chips over the top edge of the view */}
            <div className="pointer-events-none absolute top-1.5 left-1.5 right-1.5 flex justify-between items-start gap-2 text-[9px] font-mono">
              <span className="px-1.5 py-0.5 bg-[#07080d]/70 border border-[#2a2230] text-[#cbb89a] truncate max-w-[60%]">
                {hud.inCamp ? hud.stageName : hud.activeRaidName}
              </span>
              <span className="flex gap-1">
                {!hud.inCamp && (
                  <span className="px-1.5 py-0.5 bg-[#07080d]/70 border border-[#2a2230] text-[#e8e4dc]">
                    Foes {hud.enemiesRemaining}/{hud.enemiesTotal}
                    {hud.roomTimeLeft != null ? ` · ${hud.roomTimeLeft}s` : ''}
                  </span>
                )}
                {!hud.inCamp && activeCoopMode === 'assassination' && (
                  <span className="px-1.5 py-0.5 bg-[#2a0f18]/85 border border-[#f43f5e]/70 text-[#fda4af] font-bold">
                    ASSASSINATION
                  </span>
                )}
                {hud.isHidden && (
                  <span className="px-1.5 py-0.5 bg-[#0c1626]/80 border border-[#1e3a5f] text-[#93c5fd]">HIDDEN</span>
                )}
              </span>
            </div>

            {hud.bossActive && hud.activeBosses.length > 0 && (
              <div className="pointer-events-none absolute top-7 left-1/2 -translate-x-1/2 w-[92%] space-y-1">
                {hud.activeBosses.map((boss) => (
                  <div key={boss.id} className="bg-[#0b0d13]/85 px-2 py-1 border border-[#4a202c]">
                    <div className="flex justify-between text-[10px] mb-0.5">
                      <span className="truncate" style={{ fontFamily: 'var(--font-display)' }}>
                        {boss.name}
                        {boss.enraged ? ' · II' : ''}
                      </span>
                      <span className="font-mono text-[#e5a93c]">
                        {boss.hp}/{boss.maxHp}
                      </span>
                    </div>
                    {boss.ventureNote && (
                    <div className="text-[8px] font-mono text-[#93c5fd] truncate mb-0.5">{boss.ventureNote}</div>
                  )}
                  <div className="h-1.5 bg-[#1b1620]">
                      <div
                        className={boss.enraged ? 'h-full bg-[#f97316]' : 'h-full bg-[#c82333]'}
                        style={{ width: `${Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {(hud.nearbyInteractableLabel || (isMobileLayout && hud.assassinationReady)) && (hud.status === 'PLAYING' || hud.status === 'CAMP') ? (
              <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-1 text-[10px] bg-[#0b0d13]/85 border border-[#e5a93c]/60 text-[#fde68a] whitespace-nowrap">
                {isMobileLayout
                  ? hud.assassinationReady
                    ? 'Tap stick: Execute'
                    : `Tap stick: ${hud.nearbyInteractableLabel}`
                  : `Interact: ${hud.nearbyInteractableLabel}`}
              </div>
            ) : null}

            {paused && (
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="absolute inset-0 z-10 bg-[#07080d]/70 flex flex-col items-center justify-center gap-2"
              >
                <span className="text-2xl tracking-[0.3em] text-[#e5a93c]" style={{ fontFamily: 'var(--font-display)' }}>
                  PAUSED
                </span>
                <span className="text-xs text-[#9aa2b8]">Tap to resume</span>
              </button>
            )}
          </div>

          <MobileControls
            hud={hud}
            tuning={tuning}
            onDirectionChange={handleTouchDirections}
            onAction={handleMobileAction}
            onAnyTouch={handleReleaseFreeze}
          />

          {/* Menus cover game + deck on a phone so they have room */}
          {modalLayer}

          {showTuning && (
            <div className="absolute inset-0 z-30">
              <TuningPanel
                tuning={tuning}
                onReplace={handleTuningReplace}
                onTestFreeze={handleTestFreeze}
                onOpenCredits={() => setShowCredits(true)}
                onClose={() => setShowTuning(false)}
              />
            </div>
          )}
          {showCredits && <CreditsModal onClose={() => setShowCredits(false)} />}
        </main>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#0b0d13] text-[#e8e4dc]">
      {/* Compact Single-Row Top Bar */}
      <header className="h-12 shrink-0 px-5 border-b border-[#222736] bg-[#10131c] flex items-center justify-between gap-4">
        {/* Zone 1: Brand */}
        <span
          className="text-base font-bold tracking-wider text-[#e8e4dc] whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Gang on Assassins
        </span>

        {/* Zone 2: Stage / Camp Status */}
        <div className="hidden md:flex items-center gap-3 text-xs text-[#9aa2b8] min-w-0">
          <span
            className={`whitespace-nowrap shrink-0 font-medium ${
              hud.isCursedChamber ? 'text-[#67e8f9]' : 'text-[#e5a93c]'
            }`}
          >
            {hud.stageName}
            {hud.roomTimeLeft != null ? ` · Blood Clock ${hud.roomTimeLeft}s` : ''}
          </span>
          {hud.isCursedChamber && (
            <span className="whitespace-nowrap shrink-0 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase border border-[#67e8f9]/40 bg-[#1a1336] text-[#f472b6]">
              CURSED · LOW-G · 2X LOOT
            </span>
          )}

          <span className="text-[#353c52]" aria-hidden="true">·</span>

          <span className="whitespace-nowrap shrink-0 text-[#e8e4dc]">
            {activeChar.name}
          </span>

          <span className="text-[#353c52]" aria-hidden="true">·</span>

          <span className="whitespace-nowrap shrink-0 inline-flex items-center gap-1">
            <Coins className="w-3 h-3 text-[#facc15]" />
            <span className="font-mono tabular-nums text-[#facc15] font-semibold">
              {hud.gold}g
            </span>
          </span>

          <span className="text-[#353c52]" aria-hidden="true">·</span>

          <span className="whitespace-nowrap shrink-0 inline-flex items-center gap-1">
            <Gem className="w-3 h-3 text-[#ff6b8b]" />
            <span className="font-mono tabular-nums text-[#ff6b8b] font-semibold">
              {hud.bossCores}
            </span>
          </span>

          {!hud.inCamp && !hud.moba?.active && (
            <>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <span className="whitespace-nowrap shrink-0 text-[#cbd5e1]">
                {hud.activeRaidName}
                {hud.raidOrderTier >= 2 ? ` (T${hud.raidOrderTier})` : ''}
              </span>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <span className="whitespace-nowrap shrink-0">
                Foes{' '}
                <span className="font-mono tabular-nums text-[#e8e4dc]">
                  {hud.enemiesRemaining}/{hud.enemiesTotal}
                </span>
              </span>
            </>
          )}

          {hud.moba?.active && (
            <>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <span className="whitespace-nowrap shrink-0 font-mono text-[11px] font-bold text-[#7dd3fc]">
                {hud.moba.teamSize}V{hud.moba.teamSize} SIEGE · STORE [B]
              </span>
            </>
          )}

          {hud.inCamp && hud.raidOrderTier >= 2 && (
            <>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <span className="whitespace-nowrap shrink-0 font-mono text-[#fda4af]">
                {getRaidOrderScaling(hud.raidOrderTier).label}
              </span>
            </>
          )}

          {hud.exitDoorUnlocked && !hud.inCamp && (
            <>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <span className="whitespace-nowrap shrink-0 font-mono text-[#e5a93c]">
                {hud.bossChestSpawned ? 'CLAIM RELIC · DOOR OPEN' : 'DOOR OPEN →'}
              </span>
            </>
          )}

          <span className="text-[#353c52]" aria-hidden="true">·</span>

          <span
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            title={`Level ${hud.level} (${hud.xp}/${hud.xpToNext} XP)`}
          >
            <span className="font-mono text-[11px] font-bold text-[#38bdf8]">
              LV {hud.level}
            </span>
            <span className="w-16 h-1.5 bg-[#161c2c] border border-[#2a3856] overflow-hidden inline-block">
              <span
                className="block h-full bg-gradient-to-r from-[#38bdf8] to-[#c084fc] transition-all duration-150"
                style={{
                  width: `${Math.min(100, Math.round((hud.xp / Math.max(1, hud.xpToNext)) * 100))}%`,
                }}
              />
            </span>
          </span>

          {(() => {
            const activeEl = getActiveElementDef(hud.baseElements, hud.combinedElement);
            const nextLv = nextElementOfferLevel(hud.level);
            const label = activeEl
              ? `${activeEl.name.toUpperCase()} · next Lv ${nextLv}`
              : `ELEMENT · camp or Lv ${nextLv}`;
            return (
              <>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setShowElements(true)}
                className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold hover:opacity-90"
                style={{ color: activeEl?.primaryColor ?? '#c084fc' }}
                title={
                  activeEl
                    ? `${activeEl.name}: ${activeEl.shortDesc} Next element offer at level ${nextLv}.`
                    : `No element yet. Choose one in camp, or when you reach level ${nextLv} in a raid.`
                }
              >
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block border border-white/75"
                  style={{
                    background: activeEl
                      ? activeEl.isCombined
                        ? `linear-gradient(135deg, ${activeEl.primaryColor}, ${activeEl.secondaryColor})`
                        : activeEl.primaryColor
                      : '#6b21a8',
                    boxShadow: `0 0 7px ${activeEl?.primaryColor ?? '#c084fc'}`,
                  }}
                />
                {label}
              </button>
              </>
            );
          })()}

          {((hud.coopPartySize ?? 1) > 1 || (!hud.inCamp && activeCoopMode === 'assassination')) && (
            <>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <span
                className={`whitespace-nowrap shrink-0 font-mono text-[11px] font-bold ${
                  activeCoopMode === 'assassination' ? 'text-[#fb7185]' : 'text-[#7dd3fc]'
                }`}
              >
                {(hud.coopPartySize ?? 1) === 1
                  ? 'SOLO ASSASSINATION'
                  : `${hud.coopPartySize}P ${activeCoopMode === 'assassination' ? 'ASSASSINATION' : 'CO-OP'}`}
              </span>
            </>
          )}

          {hud.shadowChainTimer > 0 && (
            <>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <span className="whitespace-nowrap shrink-0 font-mono text-[11px] font-bold text-[#e879f9] animate-pulse">
                CHAIN x{Math.max(1, hud.shadowChainCount)} ({hud.shadowChainTimer.toFixed(1)}s)
              </span>
            </>
          )}

          {hud.isHidden && (
            <>
              <span className="text-[#353c52]" aria-hidden="true">·</span>
              <span className="whitespace-nowrap shrink-0 font-mono text-[#93c5fd]">
                HIDDEN
              </span>
            </>
          )}
        </div>

        {/* Zone 3: Utility Actions */}
        <div className="flex items-center gap-2 shrink-0">

          <button
            type="button"
            onClick={(e) => {
              handleToggleInventory();
              (e.currentTarget as HTMLButtonElement).blur();
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
              hud.status === 'INVENTORY'
                ? 'bg-[#2a2315] border-[#e5a93c] text-[#fde68a]'
                : 'bg-[#191d2b] border-[#2a3145] text-[#d4d8e3] hover:text-white hover:bg-[#23293b]'
            }`}
            title="Inventory & Base Camp Loadout (I)"
          >
            <Backpack className="w-3.5 h-3.5" />
            <span>I</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              handleToggleMute();
              (e.currentTarget as HTMLButtonElement).blur();
            }}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="p-1.5 text-[#9aa2b8] hover:text-white rounded hover:bg-[#1b202e] transition-colors"
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={(e) => {
              setShowCredits(true);
              (e.currentTarget as HTMLButtonElement).blur();
            }}
            aria-label="Credits"
            data-snd="click"
            className="p-1.5 text-[#9aa2b8] hover:text-white rounded hover:bg-[#1b202e] transition-colors"
            title="Credits"
          >
            <Info className="w-4 h-4" />
          </button>

          {canExportHtml && (
            <button
              type="button"
              onClick={(e) => {
                void handleExportHtml();
                (e.currentTarget as HTMLButtonElement).blur();
              }}
              disabled={exportingHtml}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#fde68a] hover:text-white bg-[#231d14] hover:bg-[#2f2618] border border-[#e5a93c]/60 rounded transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
              title="Download standalone index.html ready to upload to itch.io"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{exportingHtml ? 'Saving...' : 'Export HTML'}</span>
            </button>
          )}

          {!hud.inCamp && (
            <button
              type="button"
              onClick={(e) => {
                handleReturnToCamp();
                (e.currentTarget as HTMLButtonElement).blur();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#d4d8e3] hover:text-white bg-[#191d2b] hover:bg-[#23293b] border border-[#2a3145] rounded transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Camp
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              setShowTuning((prev) => !prev);
              (e.currentTarget as HTMLButtonElement).blur();
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
              showTuning
                ? 'bg-[#c82333] border-[#e03e4e] text-white'
                : 'bg-[#191d2b] border-[#2a3145] text-[#d4d8e3] hover:text-white hover:bg-[#23293b]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Tune
          </button>
        </div>
      </header>

      <FrostFloorTestBar
        currentIndex={hud.isBigBossRoom ? 4 : hud.stageIndex}
        inFrostRaid={!hud.inCamp && hud.activeRaidId === 'frost_wardens'}
        onJump={handleTestFrostFloor}
        bgV11={hud.frostBgV11 === true}
        onSetBg={handleTestFrostBg}
        layoutV12={hud.frostLayoutV12 === true}
        onSetLayout={handleTestFrostLayout}
        bossV13={hud.frostBossV13 !== false}
        onSetBossV13={handleTestFrostBoss}
        enemiesNew={hud.frostEnemiesNew !== false}
        onSetEnemies={handleTestFrostEnemies}
        soundNew={hud.frostSoundNew !== false}
        onSetSound={handleTestFrostSound}
        boss={lakeBossTest}
      />
      {/* Frostwarden Backdrop switcher: TEST control, kept outside the game view so it never covers the boss name/HP bar */}
      <div data-testid="frost-backdrop-bar" className="empty:hidden shrink-0 flex flex-wrap items-center gap-1.5 px-3 py-1 border-b border-[#38bdf8]/25 bg-[#0a1220]">
            {!hud.inCamp && (hud.activeRaidId === 'frost_wardens' || hud.activeRaidId === 'frostwarden_abyss') && (
              <div className="flex items-center gap-1.5 bg-[#070b16]/88 backdrop-blur-sm border border-[#38bdf8]/45 px-2.5 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.55)]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#94a3b8] mr-1">
                  Backdrop
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    handleSetFrostV9();
                    (e.currentTarget as HTMLButtonElement).blur();
                  }}
                  title="Frostwarden v9: 5-stage frost map backdrop + pixel tiles"
                  className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer ${
                    hud.frostV9Art !== false
                      ? 'bg-[#1c1240] border-[#a78bfa] text-[#ede9fe] font-bold shadow-[0_0_10px_rgba(167,139,250,0.35)]'
                      : 'bg-[#0c1324] border-[#26324d] text-[#94a3b8] hover:text-white hover:border-[#475569]'
                  }`}
                >
                  IV · v9 Frozen Saga
                </button>
                {(
                  [
                    { id: 'moonlit_gothic', label: 'I · Glacial Nocturne' },
                    { id: 'crimson_eclipse', label: 'II · Blood Frost' },
                    { id: 'astral_cathedral', label: 'III · Emerald Borealis' },
                  ] as const
                ).map((opt) => {
                  const active = hud.frostV9Art === false && (hud.frostVisualStyle ?? 'moonlit_gothic') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={(e) => {
                        handleSetFrostStyle(opt.id);
                        (e.currentTarget as HTMLButtonElement).blur();
                      }}
                      className={`px-2 py-0.5 text-[11px] font-mono border transition-colors cursor-pointer ${
                        active
                          ? opt.id === 'crimson_eclipse'
                            ? 'bg-[#4c0d1f] border-[#f43f5e] text-[#ffe4e6] font-bold shadow-[0_0_10px_rgba(244,63,94,0.35)]'
                            : opt.id === 'astral_cathedral'
                              ? 'bg-[#3b2d14] border-[#fbbf24] text-[#fef3c7] font-bold shadow-[0_0_10px_rgba(251,191,36,0.35)]'
                              : 'bg-[#10294a] border-[#38bdf8] text-[#e0f2fe] font-bold shadow-[0_0_10px_rgba(56,189,248,0.35)]'
                          : 'bg-[#0c1324] border-[#26324d] text-[#94a3b8] hover:text-white hover:border-[#475569]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={(e) => {
                    handleCycleFrostStyle();
                    (e.currentTarget as HTMLButtonElement).blur();
                  }}
                  title="Switch Frostwarden Citadel Pixel-Art Backdrop"
                  className="ml-0.5 px-2 py-0.5 text-[11px] font-mono border border-[#475569] bg-[#162036] text-[#e2e8f0] hover:bg-[#1e2d4d] hover:text-white transition-colors cursor-pointer"
                >
                  Switch ↻
                </button>
              </div>
            )}
      </div>

      {/* Main Layout: Left HUD (Health + Item [5] + Special [6]) | Pure Game Screen | Right HUD (Mana + Spell [4]) */}
      <main className="flex-1 flex min-h-0 relative overflow-hidden">
        <LeftHud hud={hud} onOpenInventory={handleToggleInventory} />

        {/* Unobstructed Center Game Viewport */}
        <div
          ref={stageRef}
          className="flex-1 relative min-w-0 h-full overflow-hidden bg-[#07090f]"
          onPointerDownCapture={() => {
            engineRef.current?.releaseKillFreeze();
          }}
        >
          <canvas ref={canvasRef} className="block w-full h-full" />
          <CastlevaniaFeelToggle />
          <BalanceDebugBar onGo={(raidId, cleared, venture) => engineRef.current?.debugBalanceRun(raidId, cleared, venture, tuningRef.current)} />

          {/* Boss Health Bar(s) — Supports Single Boss, Enraged Phase II, and Eclipse Duo-Boss Chambers */}
          {hud.bossActive && hud.activeBosses.length > 0 && (
            <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-[min(460px,84%)] space-y-2">
              {hud.activeBosses.map((boss) => (
                <div
                  key={boss.id}
                  className={`bg-[#0b0d13]/90 px-4 py-2 border transition-colors ${
                    boss.enraged
                      ? 'border-[#f59e0b] shadow-[0_0_16px_rgba(245,158,11,0.35)]'
                      : boss.isBigBoss
                        ? 'border-[#8c273e]'
                        : 'border-[#3a1f28]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="font-semibold tracking-wider text-[#e8e4dc] truncate"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {boss.name}
                      </span>
                      {boss.enraged && (
                        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-[#3b1510] border border-[#f59e0b] text-[#fde68a] animate-pulse shrink-0">
                          PHASE II
                        </span>
                      )}
                    </div>
                    <span className="font-mono tabular-nums text-[#e5a93c] shrink-0">
                      {boss.hp}/{boss.maxHp}
                    </span>
                  </div>
                  {boss.ventureNote && (
                    <div className="text-[10px] font-mono text-[#93c5fd] mb-1 truncate">{boss.ventureNote}</div>
                  )}
                  <div className="w-full h-2.5 bg-[#1b1620] border border-[#4a202c]">
                    <div
                      className={`h-full transition-all duration-150 ${
                        boss.enraged
                          ? 'bg-gradient-to-r from-[#dc2626] via-[#f97316] to-[#facc15]'
                          : 'bg-[#c82333]'
                      }`}
                      style={{
                        width: `${Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Colosseum PvP Arena HUD: Fighter HP Strip + 3-2-1 Countdown */}
          {hud.arenaActive && hud.coopFighters && hud.coopFighters.length > 0 && (
            <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-[min(680px,92%)] space-y-2 z-10">
              <div className="text-center">
                <span className="px-3 py-0.5 bg-[#1b0c15]/90 border border-[#facc15]/60 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#fde68a]">
                  COLOSSEUM ARENA · WINNER KEEPS THE RAID BOSS RELIC
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {hud.coopFighters.map((f) => {
                  const pct = Math.max(0, Math.min(100, (f.hp / Math.max(1, f.maxHp)) * 100));
                  return (
                    <div
                      key={f.id}
                      className={`bg-[#0b0d14]/90 border px-2.5 py-1.5 ${
                        f.alive ? '' : 'opacity-45'
                      }`}
                      style={{ borderColor: f.alive ? f.color : '#334155' }}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className="font-bold truncate" style={{ color: f.color }}>
                          P{f.slotIndex + 1} · {f.name.replace(' [BOT]', '')}
                        </span>
                        <span className="text-[#f8fafc] shrink-0">
                          {f.alive ? `${f.hp}/${f.maxHp}` : 'K.O.'}
                        </span>
                      </div>
                      <div className="h-1.5 bg-[#181c2a]">
                        <div
                          className="h-full transition-all duration-100"
                          style={{ width: `${pct}%`, backgroundColor: f.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {hud.arenaActive && (hud.arenaCountdown ?? 0) > 0 && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center z-10">
              <div
                className="text-6xl sm:text-7xl font-black text-[#fde047] drop-shadow-[0_0_24px_rgba(250,204,21,0.75)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {Math.ceil(hud.arenaCountdown ?? 0)}
              </div>
              <div className="mt-1 px-3 py-1 bg-[#140a12]/85 border border-[#fb7185]/60 text-xs font-mono uppercase tracking-[0.22em] text-[#fecdd3]">
                Prepare to Duel for the Boss Relic
              </div>
            </div>
          )}

          {!isMobileLayout && modalLayer}
        </div>

        <RightHud hud={hud} />

        {/* Slide-over Tuning Drawer */}
        {showTuning && (
          <div className="absolute top-0 right-0 bottom-0 z-30 shadow-2xl max-w-full">
            <TuningPanel
              tuning={tuning}
              onReplace={handleTuningReplace}
              onTestFreeze={handleTestFreeze}
              onOpenCredits={() => setShowCredits(true)}
              onClose={() => setShowTuning(false)}
            />
          </div>
        )}
        {showCredits && <CreditsModal onClose={() => setShowCredits(false)} />}
      </main>
    </div>
  );
}

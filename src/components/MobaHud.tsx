import React from 'react';
import {
  AlertTriangle,
  Coins,
  Crown,
  Flame,
  Map,
  RotateCcw,
  Shield,
  ShoppingBag,
  Skull,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import {
  MOBA_SHOP_ITEMS,
  MOBA_SHOP_ITEMS_BY_ID,
  type MobaHudSnapshot,
  type MobaShopItem,
  type MobaShopItemId,
} from '../game/mobaSiege';

interface MobaHudProps {
  moba: MobaHudSnapshot;
  gold: number;
  onToggleShop: () => void;
  onBuyItem: (itemId: MobaShopItemId) => void;
  onRematch: () => void;
  onReturnToCamp: () => void;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

export const MobaHud: React.FC<MobaHudProps> = ({
  moba,
  gold,
  onToggleShop,
  onBuyItem,
  onRematch,
  onReturnToCamp,
}) => {
  const [mapOpen, setMapOpen] = React.useState(false);

  React.useEffect(() => {
    if (!moba.active) {
      setMapOpen(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.code !== 'KeyM') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (moba.winnerTeam) return;
      e.preventDefault();
      setMapOpen((prev) => !prev);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moba.active, moba.winnerTeam]);

  if (!moba.active) return null;

  const consumables = MOBA_SHOP_ITEMS.filter((it) => it.category === 'Consumable');
  const baseGear = MOBA_SHOP_ITEMS.filter((it) => it.category === 'Gear');
  const combinedItems = MOBA_SHOP_ITEMS.filter((it) => it.category === 'Combined');

  const neutralLeftPct = (moba.neutralMinX / moba.worldWidth) * 100;
  const neutralWidthPct = ((moba.neutralMaxX - moba.neutralMinX) / moba.worldWidth) * 100;

  const toMinimapY = (y: number): number =>
    Math.max(8, Math.min(92, ((y - 80) / Math.max(1, moba.worldHeight - 120)) * 100));

  const canCraftOrBuy = (item: MobaShopItem): boolean => {
    const owned = moba.gearStacks[item.id] ?? 0;
    const maxed = item.maxStacks != null && owned >= item.maxStacks;
    if (!moba.inBlueBase || maxed || gold < item.cost) return false;
    if (item.requires) {
      return item.requires.every((req) => (moba.gearStacks[req] ?? 0) >= 1);
    }
    return true;
  };

  return (
    <>
      {/* Top-Center PvP Siege Scoreboard (2v2 - 5v5) */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-auto flex flex-col items-center gap-1.5 max-w-[96%]">
        <div className="flex flex-wrap items-center justify-center gap-2.5 px-3 py-1 bg-[#0a0e1a]/92 border border-[#2b3754] shadow-lg text-[11px] font-mono">
          <span className="px-1.5 py-0.5 bg-[#12263f] border border-[#38bdf8]/40 text-[10px] font-bold text-[#7dd3fc]">
            {moba.teamSize}v{moba.teamSize}
          </span>

          {/* Blue Team */}
          <div className="flex items-center gap-2 text-[#7dd3fc]">
            <span className="font-bold">BLUE</span>
            <span className="inline-flex items-center gap-0.5" title="Blue Towers Alive">
              <Shield className="w-3 h-3" />
              {moba.blueTowersAlive}/6
            </span>
            <span className="px-1.5 py-0.5 bg-[#0f2942] border border-[#38bdf8]/50 font-bold text-white">
              {moba.blueKills}
            </span>
          </div>

          {/* Match Clock, Wave & 2:00 Big Boss Timer */}
          <div className="flex flex-col items-center leading-none px-2 border-x border-[#25304a]">
            <span className="text-[#f3efe6] font-bold text-xs">{formatClock(moba.matchTime)}</span>
            <span className="text-[9px] text-[#94a3b8]">
              W{moba.waveNumber} · {Math.ceil(moba.nextWaveIn)}s
            </span>
          </div>

          {/* Crimson Team */}
          <div className="flex items-center gap-2 text-[#fda4af]">
            <span className="px-1.5 py-0.5 bg-[#3f101d] border border-[#f43f5e]/50 font-bold text-white">
              {moba.redKills}
            </span>
            <span className="inline-flex items-center gap-0.5" title="Crimson Towers Alive">
              <Shield className="w-3 h-3" />
              {moba.redTowersAlive}/6
            </span>
            <span className="font-bold">RED</span>
          </div>

          {/* 2-Min World Big Boss Countdown / Active Status */}
          <div
            className={`inline-flex items-center gap-1 px-2 py-0.5 border text-[10px] font-bold ${
              moba.bigBossActive
                ? 'bg-[#3b0f1c] border-[#f43f5e] text-[#fecdd3] animate-pulse'
                : 'bg-[#1a1524] border-[#f59e0b]/45 text-[#fde68a]'
            }`}
            title="A World Big Boss spawns in the center Mid Pit every 2 minutes"
          >
            <Skull className="w-3 h-3" />
            <span>{moba.bigBossActive ? 'BIG BOSS LIVE!' : `BOSS ${formatClock(moba.bigBossIn)}`}</span>
          </div>

          {moba.enemyStrengthPct > 0 && (
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#2d1219] border border-[#fb7185]/60 text-[10px] font-bold text-[#fda4af]"
              title="Enemy waves, bots & neutral camps grow stronger each time a Big Boss is defeated"
            >
              <Flame className="w-3 h-3 text-[#f97316]" />
              FOES +{moba.enemyStrengthPct}%
            </span>
          )}
        </div>

        {/* Crystal HP micro bars + Relics + Base Store button */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-mono">
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#0a0e1a]/88 border border-[#38bdf8]/40 text-[#bae6fd]">
            <span>CRYSTAL</span>
            <div className="w-16 h-1.5 bg-[#101829] overflow-hidden">
              <div
                className="h-full bg-[#38bdf8]"
                style={{
                  width: `${Math.max(0, Math.round((moba.blueCrystalHp / Math.max(1, moba.blueCrystalMaxHp)) * 100))}%`,
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleShop}
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 border font-bold transition-colors cursor-pointer ${
              moba.inBlueBase
                ? 'bg-[#2a2110] hover:bg-[#3a2d15] border-[#facc15] text-[#fde68a]'
                : 'bg-[#121624]/90 border-[#303a56] text-[#94a3b8] hover:text-white'
            }`}
            title={moba.inBlueBase ? 'Open Battle Store & Item Combinations (B)' : 'View Store & Recipes (stand in Blue Base to buy)'}
          >
            <ShoppingBag className="w-3 h-3" />
            <span>{moba.inBlueBase ? 'Store & Recipes [B]' : 'Store [B]'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMapOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2 py-0.5 border font-bold transition-colors cursor-pointer ${
              mapOpen
                ? 'bg-[#0f2930] border-[#34d399] text-[#6ee7b7]'
                : 'bg-[#121624]/90 border-[#303a56] text-[#94a3b8] hover:text-white'
            }`}
            title="Toggle Tactical Map (M)"
          >
            <Map className="w-3 h-3" />
            <span>{mapOpen ? 'Hide Map [M]' : 'Map [M]'}</span>
          </button>

          {(moba.neutralRelicsCollected > 0 || moba.bigBossRelicsCollected > 0 || moba.redRelicsCollected > 0) && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#1b1526]/90 border border-[#c084fc]/50 text-[#e9d5ff]"
              title="Relics empower your entire team (heroes & lane waves)"
            >
              <Sparkles className="w-3 h-3 text-[#facc15]" />
              Team Relics {moba.neutralRelicsCollected}
              {moba.bigBossRelicsCollected > 0 ? ` · Boss ${moba.bigBossRelicsCollected}` : ''}
              {moba.redRelicsCollected > 0 ? ` · Red ${moba.redRelicsCollected}` : ''}
            </span>
          )}

          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#0a0e1a]/88 border border-[#f43f5e]/40 text-[#fecdd3]">
            <div className="w-16 h-1.5 bg-[#240e15] overflow-hidden">
              <div
                className="h-full bg-[#f43f5e]"
                style={{
                  width: `${Math.max(0, Math.round((moba.redCrystalHp / Math.max(1, moba.redCrystalMaxHp)) * 100))}%`,
                }}
              />
            </div>
            <span>CRYSTAL</span>
          </div>
        </div>

        {/* World Big Boss Active HP Strip */}
        {moba.bigBossActive && (
          <div className="w-72 px-2.5 py-1 bg-[#1e0b14]/92 border border-[#f43f5e]/75 shadow-lg text-[10px] font-mono">
            <div className="flex items-center justify-between text-[#fecdd3] font-bold mb-0.5">
              <span>☠ {moba.bigBossName}</span>
              <span className="text-[#fde047]">
                {moba.bigBossHp}/{moba.bigBossMaxHp}
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#12070d] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#e11d48] to-[#facc15]"
                style={{ width: `${Math.max(0, Math.round((moba.bigBossHp / Math.max(1, moba.bigBossMaxHp)) * 100))}%` }}
              />
            </div>
          </div>
        )}

        {/* Active PvP Tower Aggro Alert */}
        {moba.playerTowerAggro && (
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-[#3b150e]/95 border border-[#facc15] text-[#fde047] text-[11px] font-mono font-bold animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5" />
            ENEMY TOWER LOCKED ON YOU (PVP AGGRO!)
          </div>
        )}

        {moba.bannerText && (
          <div className="px-3 py-1 bg-[#141022]/92 border border-[#e5a93c]/70 text-[#fde68a] text-xs font-bold tracking-wide text-center">
            {moba.bannerText}
          </div>
        )}
      </div>

      {/* Bottom-Center Collapsible Tactical Minimap — Totally Hidden until toggled with [M] */}
      {mapOpen && (
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
        <div className="bg-[#080c16]/94 border border-[#2b3754] px-2.5 py-1.5 shadow-lg">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#94a3b8] mb-1 gap-3">
            <span className="text-[#7dd3fc]">BLUE BASE</span>
            <span className="text-[#6ee7b7]">SKY CANOPY · 3 LANES · UNDERCROFT</span>
            <div className="flex items-center gap-2">
              <span className="text-[#fda4af]">RED BASE</span>
              <button
                type="button"
                onClick={() => setMapOpen(false)}
                className="px-1 py-0.2 bg-[#141a2b] hover:bg-[#222c46] border border-[#334155] text-[#cbd5e1] cursor-pointer"
                title="Collapse Map (M)"
              >
                [M] ×
              </button>
            </div>
          </div>
          <div className="relative w-72 sm:w-96 h-20 bg-[#0d1324] border border-[#1f2942] overflow-hidden">
            {/* Doubled Neutral Jungle Highlight Zone */}
            <div
              className="absolute top-0 bottom-0 bg-[#10b981]/10 border-x border-[#10b981]/30"
              style={{ left: `${neutralLeftPct}%`, width: `${neutralWidthPct}%` }}
            />

            {/* Extra Upper Sky Canopy Jungle Line (y = 200) */}
            <div
              className="absolute h-px border-t border-dashed border-[#a78bfa]/55"
              style={{
                left: `${neutralLeftPct + 3}%`,
                width: `${neutralWidthPct - 6}%`,
                top: `${toMinimapY(200)}%`,
              }}
            />

            {/* 3 Main Lane Lines (Superior 440, Mid 680, Inferior 920) */}
            <div className="absolute left-2 right-2 h-px bg-[#2b3a5c]" style={{ top: `${toMinimapY(440)}%` }} />
            <div className="absolute left-2 right-2 h-px bg-[#2b3a5c]" style={{ top: `${toMinimapY(680)}%` }} />
            <div className="absolute left-2 right-2 h-px bg-[#2b3a5c]" style={{ top: `${toMinimapY(920)}%` }} />

            {/* Extra Lower Deep Undercroft Jungle Line (y = 1160) */}
            <div
              className="absolute h-px border-t border-dashed border-[#34d399]/55"
              style={{
                left: `${neutralLeftPct + 3}%`,
                width: `${neutralWidthPct - 6}%`,
                top: `${toMinimapY(1160)}%`,
              }}
            />

            {/* Center Big Boss Pit Divider */}
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#f59e0b]/45" />

            {/* 6 Off-Lane Neutral Camps (Sky Canopy, Mid Grottos, Deep Undercroft) */}
            {moba.camps.map((camp) => {
              const lx = Math.max(3, Math.min(97, (camp.x / moba.worldWidth) * 100));
              const ly = toMinimapY(camp.y);
              const isRelic = camp.kind === 'miniboss_relic';
              return (
                <span
                  key={camp.id}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 border ${
                    isRelic ? 'w-2 h-2 rotate-45' : 'w-2 h-2'
                  } ${camp.unlocked && !camp.claimed ? 'animate-pulse border-white bg-[#facc15]' : ''}`}
                  style={{
                    left: `${lx}%`,
                    top: `${ly}%`,
                    backgroundColor: camp.claimed
                      ? '#1e293b'
                      : camp.unlocked
                        ? '#facc15'
                        : camp.accent,
                    borderColor: camp.claimed ? '#334155' : '#fef08a',
                    opacity: camp.claimed ? 0.35 : 0.95,
                  }}
                />
              );
            })}

            {/* Center World Big Boss Marker (Mid Pit, y = 680) */}
            {moba.bigBossActive && (
              <span
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#f43f5e] border-2 border-[#fde047] animate-pulse z-10"
                style={{ top: `${toMinimapY(680)}%` }}
              />
            )}

            {/* Creeps */}
            {moba.creeps.map((c, idx) => {
              const lx = Math.max(2, Math.min(98, (c.x / moba.worldWidth) * 100));
              const ly = toMinimapY(c.y);
              return (
                <span
                  key={idx}
                  className="absolute w-1 h-1 rounded-full -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${lx}%`,
                    top: `${ly}%`,
                    background: c.team === 'blue' ? '#38bdf8' : '#f43f5e',
                    opacity: 0.72,
                  }}
                />
              );
            })}

            {/* All 12 Towers + 2 Main Crystals */}
            {moba.structures.map((s) => {
              const lx = Math.max(2, Math.min(98, (s.x / moba.worldWidth) * 100));
              const ly = toMinimapY(s.y);
              const size = s.kind === 'crystal' ? 'w-2.5 h-2.5 rotate-45' : 'w-1.5 h-2';
              return (
                <span
                  key={s.id}
                  className={`absolute ${size} -translate-x-1/2 -translate-y-1/2 border ${
                    s.destroyed
                      ? 'bg-[#1e293b] border-[#334155] opacity-35'
                      : s.team === 'blue'
                        ? 'bg-[#38bdf8] border-[#e0f2fe]'
                        : 'bg-[#f43f5e] border-[#ffe4e6]'
                  }`}
                  style={{ left: `${lx}%`, top: `${ly}%` }}
                />
              );
            })}

            {/* Up to 10 Heroes (2v2..5v5) */}
            {moba.heroes.map((h) => {
              if (!h.alive) return null;
              const lx = Math.max(2, Math.min(98, (h.x / moba.worldWidth) * 100));
              const ly = toMinimapY(h.y);
              return (
                <span
                  key={h.id}
                  className={`absolute rounded-full -translate-x-1/2 -translate-y-1/2 border ${
                    h.isLocal
                      ? 'w-2.5 h-2.5 bg-[#facc15] border-white z-20'
                      : h.team === 'blue'
                        ? 'w-2 h-2 bg-[#22d3ee] border-white z-10'
                        : 'w-2 h-2 bg-[#fb7185] border-white z-10'
                  }`}
                  style={{ left: `${lx}%`, top: `${ly}%` }}
                />
              );
            })}
          </div>
        </div>
      </div>
      )}

      {/* Respawn Overlay when Local Player falls */}
      {moba.playerRespawnTimer > 0 && !moba.winnerTeam && (
        <div className="absolute inset-0 bg-[#070910]/65 flex items-center justify-center z-20 pointer-events-none">
          <div className="bg-[#111422]/95 border border-[#f43f5e]/70 px-6 py-4 text-center space-y-1.5 shadow-2xl">
            <div className="inline-flex items-center gap-2 text-[#fb7185] font-mono text-xs uppercase tracking-wider">
              <Skull className="w-4 h-4" />
              Fallen in Siege
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              Respawning in {Math.ceil(moba.playerRespawnTimer)}s
            </div>
            <p className="text-[11px] text-[#94a3b8]">
              You will revive at Blue Base Fountain with full HP &amp; MP.
            </p>
          </div>
        </div>
      )}

      {/* Siege Battle Store & Item Combinations Modal */}
      {moba.shopOpen && !moba.winnerTeam && (
        <div className="absolute inset-0 bg-[#080a10]/86 flex items-center justify-center p-3 z-30">
          <div className="max-w-4xl w-full max-h-[86vh] overflow-y-auto bg-[#111522] border border-[#e5a93c]/60 p-4 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#252d44] pb-2.5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#facc15]" />
                <div>
                  <h2
                    className="text-base font-bold text-[#fde68a]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Blue Base · Battle Store &amp; Item Combinations
                  </h2>
                  <p className="text-[11px] font-mono text-[#94a3b8]">
                    {moba.inBlueBase
                      ? 'In Base Fountain — Buy Base Gear and forge Combined Mythic Items!'
                      : 'Return to Blue Base (far left) to buy or forge items.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#1e1a0f] border border-[#facc15]/50 font-mono text-xs font-bold text-[#facc15]">
                  <Coins className="w-3.5 h-3.5" />
                  {gold}g
                </span>
                <button
                  type="button"
                  onClick={onToggleShop}
                  className="p-1.5 text-[#9aa2b8] hover:text-white border border-[#2c334a] cursor-pointer"
                  aria-label="Close store"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Section 1: Combined Mythic Items (Recipes) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-[#fde047] uppercase tracking-wider">
                  Combined Mythic Items (Forge from Base Gear + Recipe Gold)
                </span>
                <span className="text-[10px] text-[#94a3b8]">Keeps base stats + grants huge Mythic power</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {combinedItems.map((item) => {
                  const owned = moba.gearStacks[item.id] ?? 0;
                  const maxed = item.maxStacks != null && owned >= item.maxStacks;
                  const ready = canCraftOrBuy(item);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!ready}
                      onClick={() => onBuyItem(item.id)}
                      className={`text-left p-2.5 border transition-colors space-y-1.5 ${
                        ready
                          ? 'bg-[#1f192d] hover:bg-[#2a213d] border-[#facc15] cursor-pointer'
                          : 'bg-[#121420] border-[#252a40] opacity-65 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold truncate" style={{ color: item.accent }}>
                          {item.name}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#facc15] shrink-0">
                          {maxed ? 'MAX' : `+${item.cost}g`}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#e2e8f0] leading-snug">{item.shortDesc}</p>
                      {item.requires && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {item.requires.map((reqId) => {
                            const hasReq = (moba.gearStacks[reqId] ?? 0) >= 1;
                            const reqItem = MOBA_SHOP_ITEMS_BY_ID[reqId];
                            return (
                              <span
                                key={reqId}
                                className={`px-1.5 py-0.5 text-[9px] font-mono border ${
                                  hasReq
                                    ? 'bg-[#0e2a20] border-[#34d399]/70 text-[#6ee7b7]'
                                    : 'bg-[#191d2b] border-[#334155] text-[#94a3b8]'
                                }`}
                              >
                                {hasReq ? '✓ ' : ''}
                                {reqItem?.name ?? reqId}
                              </span>
                            );
                          })}
                        </div>
                      )}
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#8e9ab5]">
                        <span>{ready ? 'READY TO FORGE' : 'RECIPE'}</span>
                        {item.maxStacks != null && (
                          <span>
                            {owned}/{item.maxStacks}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 2: Base Gear (Components) */}
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-[#7dd3fc] uppercase tracking-wider">
                Base Gear &amp; Recipe Components
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {baseGear.map((item) => {
                  const owned = moba.gearStacks[item.id] ?? 0;
                  const maxed = item.maxStacks != null && owned >= item.maxStacks;
                  const ready = canCraftOrBuy(item);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!ready}
                      onClick={() => onBuyItem(item.id)}
                      className={`text-left p-2.5 border transition-colors space-y-1 ${
                        ready
                          ? 'bg-[#161c2e] hover:bg-[#1e2740] border-[#324063] hover:border-[#facc15] cursor-pointer'
                          : 'bg-[#11141f] border-[#22283a] opacity-55 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold truncate" style={{ color: item.accent }}>
                          {item.name}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#facc15] shrink-0">
                          {maxed ? 'MAX' : `${item.cost}g`}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#cbd5e1] leading-snug">{item.shortDesc}</p>
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#7c88a6]">
                        <span>Component</span>
                        {item.maxStacks != null && (
                          <span className={owned > 0 ? 'text-[#6ee7b7] font-bold' : ''}>
                            Owned {owned}/{item.maxStacks}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 3: Consumables */}
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-[#94a3b8] uppercase tracking-wider">
                Consumables
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {consumables.map((item) => {
                  const ready = canCraftOrBuy(item);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!ready}
                      onClick={() => onBuyItem(item.id)}
                      className={`text-left p-2 border transition-colors space-y-1 ${
                        ready
                          ? 'bg-[#151a2b] hover:bg-[#1e253d] border-[#2e3a59] hover:border-[#facc15] cursor-pointer'
                          : 'bg-[#10131e] border-[#202638] opacity-55 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-bold truncate" style={{ color: item.accent }}>
                          {item.name}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[#facc15] shrink-0">
                          {item.cost}g
                        </span>
                      </div>
                      <p className="text-[10px] text-[#94a3b8] leading-snug">{item.shortDesc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Siege Match Result Overlay */}
      {moba.winnerTeam && (
        <div className="absolute inset-0 bg-[#070910]/88 flex items-center justify-center p-4 z-30">
          <div className="max-w-md w-full bg-[#111522] border border-[#3a4668] p-6 text-center space-y-4 shadow-2xl">
            <div className="flex justify-center">
              <div
                className={`w-14 h-14 flex items-center justify-center border-2 ${
                  moba.winnerTeam === 'blue'
                    ? 'bg-[#0f2942] border-[#38bdf8] text-[#fde047]'
                    : 'bg-[#3f101d] border-[#f43f5e] text-[#fda4af]'
                }`}
              >
                {moba.winnerTeam === 'blue' ? (
                  <Crown className="w-7 h-7" />
                ) : (
                  <Swords className="w-7 h-7" />
                )}
              </div>
            </div>
            <div>
              <h2
                className={`text-2xl font-bold tracking-wider ${
                  moba.winnerTeam === 'blue' ? 'text-[#7dd3fc]' : 'text-[#fb7185]'
                }`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {moba.winnerTeam === 'blue' ? 'BLUE CITADEL VICTORY' : 'CRIMSON CITADEL VICTORY'}
              </h2>
              <p className="text-xs text-[#9aa2b8] mt-1">
                {moba.winnerTeam === 'blue'
                  ? `Crimson Main Crystal shattered in ${moba.teamSize}v${moba.teamSize} Siege! +250g Bonus earned.`
                  : 'Blue Main Crystal fell! Regroup at Base Camp and strike back.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#0b0e18] border border-[#232b42] p-3">
              <div className="text-[#7dd3fc]">
                Blue Score: <strong className="text-white">{moba.blueKills}</strong>
              </div>
              <div className="text-[#fda4af]">
                Red Score: <strong className="text-white">{moba.redKills}</strong>
              </div>
              <div className="text-[#cbd5e1]">
                Your K/D:{' '}
                <strong className="text-white">
                  {moba.playerKills}/{moba.playerDeaths}
                </strong>
              </div>
              <div className="text-[#cbd5e1]">
                Creeps / Towers:{' '}
                <strong className="text-[#facc15]">
                  {moba.playerCreepKills} / {moba.playerTowerKills}
                </strong>
              </div>
              <div className="text-[#e9d5ff]">
                Team Relics: <strong className="text-white">{moba.neutralRelicsCollected}</strong>
              </div>
              <div className="text-[#fde047]">
                Big Bosses Slain: <strong className="text-white">{moba.bigBossDefeatedCount}</strong>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onRematch}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#16314d] hover:bg-[#1e4369] border border-[#38bdf8] text-xs font-bold text-white cursor-pointer"
              >
                <Swords className="w-3.5 h-3.5" />
                Play Again
              </button>
              <button
                type="button"
                onClick={onReturnToCamp}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1a1f2e] hover:bg-[#252c42] border border-[#3a4563] text-xs font-medium text-[#e2e8f0] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Base Camp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

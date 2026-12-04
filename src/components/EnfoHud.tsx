import React from 'react';
import {
  AlertTriangle,
  Coins,
  Crown,
  EyeOff,
  Flame,
  Heart,
  Map,
  RotateCcw,
  ShoppingBag,
  Skull,
  Sparkles,
  Swords,
  X,
  Zap,
} from 'lucide-react';
import {
  ENFO_FORTIFY_LIVES,
  ENFO_SABOTAGE_SPELLS,
  type EnfoHudSnapshot,
  type EnfoSabotageId,
} from '../game/enfoSurvival';
import {
  MOBA_SHOP_ITEMS,
  MOBA_SHOP_ITEMS_BY_ID,
  type MobaShopItem,
  type MobaShopItemId,
} from '../game/mobaSiege';

interface EnfoHudProps {
  enfo: EnfoHudSnapshot;
  gold: number;
  onToggleShop: () => void;
  onCastSabotage: (spellId: EnfoSabotageId) => void;
  onBuyItem: (itemId: MobaShopItemId) => void;
  onFortifyLives: () => void;
  onRematch: () => void;
  onReturnToCamp: () => void;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

export const EnfoHud: React.FC<EnfoHudProps> = ({
  enfo,
  gold,
  onToggleShop,
  onCastSabotage,
  onBuyItem,
  onFortifyLives,
  onRematch,
  onReturnToCamp,
}) => {
  const [mapOpen, setMapOpen] = React.useState(false);

  React.useEffect(() => {
    if (!enfo.active) {
      setMapOpen(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.code !== 'KeyM') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (enfo.winnerTeam) return;
      e.preventDefault();
      setMapOpen((prev) => !prev);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enfo.active, enfo.winnerTeam]);

  if (!enfo.active) return null;

  const consumables = MOBA_SHOP_ITEMS.filter((it) => it.category === 'Consumable');
  const baseGear = MOBA_SHOP_ITEMS.filter((it) => it.category === 'Gear' && it.id !== 'moba_siege_hammer');
  const combinedItems = MOBA_SHOP_ITEMS.filter(
    (it) =>
      it.category === 'Combined' &&
      !it.requires?.includes('moba_siege_hammer')
  );

  const canBuy = (item: MobaShopItem): boolean => {
    const owned = enfo.gearStacks[item.id] ?? 0;
    const maxed = item.maxStacks != null && owned >= item.maxStacks;
    if (!enfo.inBlueSanctuary || maxed || gold < item.cost) return false;
    if (item.requires) {
      return item.requires.every((req) => (enfo.gearStacks[req] ?? 0) >= 1);
    }
    return true;
  };

  const toRadarY = (y: number): number =>
    Math.max(12, Math.min(88, ((y - 320) / Math.max(1, enfo.worldHeight - 440)) * 100));

  return (
    <>
      {/* Dramatic Eclipse Blind Screen Vignette when Crimson casts Eclipse Blind on YOU! */}
      {enfo.blueBlindTimer > 0 && !enfo.winnerTeam && (
        <div
          className="absolute inset-0 pointer-events-none z-10 transition-opacity"
          style={{
            background:
              'radial-gradient(circle at center, rgba(15, 6, 30, 0.12) 24%, rgba(10, 4, 22, 0.88) 72%, rgba(4, 2, 12, 0.96) 100%)',
          }}
        />
      )}

      {/* Top-Center Enfo's Team Survival Split Scoreboard */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-auto flex flex-col items-center gap-1.5 max-w-[96%]">
        <div className="flex flex-wrap items-center justify-center gap-2.5 px-3 py-1 bg-[#0a0c18]/94 border border-[#3b2d59] shadow-lg text-[11px] font-mono">
          <span className="px-1.5 py-0.5 bg-[#201338] border border-[#a855f7]/50 text-[10px] font-bold text-[#e9d5ff]">
            ENFO {enfo.teamSize}v{enfo.teamSize}
          </span>

          {/* Blue Team Lives & Lane Pressure */}
          <div className="flex items-center gap-2 text-[#7dd3fc]">
            <span className="font-bold">BLUE</span>
            <span
              className={`inline-flex items-center gap-1 px-1.5 py-0.5 border font-bold ${
                enfo.blueLives <= 8
                  ? 'bg-[#3f101d] border-[#f43f5e] text-[#fecdd3] animate-pulse'
                  : 'bg-[#0f2942] border-[#38bdf8]/55 text-white'
              }`}
              title="Blue Team Lives Remaining"
            >
              <Heart className="w-3 h-3 text-[#38bdf8] fill-[#38bdf8]" />
              {enfo.blueLives}
            </span>
            <span className="text-[10px] text-[#94a3b8]" title="Monsters currently inside Blue Arena">
              {enfo.blueMonstersAlive} mobs
            </span>
          </div>

          {/* Wave Number, Theme & Clock */}
          <div className="flex flex-col items-center leading-tight px-2.5 border-x border-[#2c2445]">
            <span className="text-[#fde68a] font-bold text-xs">
              WAVE {enfo.waveNumber} · {enfo.waveName}
            </span>
            <span className="text-[9px] text-[#94a3b8]">
              {formatClock(enfo.matchTime)} · Next wave {Math.ceil(enfo.nextWaveIn)}s
            </span>
          </div>

          {/* Crimson Team Lives & Lane Pressure */}
          <div className="flex items-center gap-2 text-[#fda4af]">
            <span className="text-[10px] text-[#94a3b8]" title="Monsters currently inside Crimson Arena">
              {enfo.redMonstersAlive} mobs
            </span>
            <span
              className={`inline-flex items-center gap-1 px-1.5 py-0.5 border font-bold ${
                enfo.redLives <= 8
                  ? 'bg-[#451a03] border-[#facc15] text-[#fef08a]'
                  : 'bg-[#3f101d] border-[#f43f5e]/55 text-white'
              }`}
              title="Crimson Rival Team Lives Remaining"
            >
              <Heart className="w-3 h-3 text-[#f43f5e] fill-[#f43f5e]" />
              {enfo.redLives}
            </span>
            <span className="font-bold">RED</span>
          </div>
        </div>

        {/* Action Strip: Armory [B], Radar [M], Gold, Active Curses */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-mono">
          <button
            type="button"
            onClick={onToggleShop}
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 border font-bold transition-colors cursor-pointer ${
              enfo.inBlueSanctuary
                ? 'bg-[#2a2110] hover:bg-[#3a2d15] border-[#facc15] text-[#fde68a]'
                : 'bg-[#121424]/92 border-[#363254] text-[#cbd5e1] hover:text-white'
            }`}
            title="Open Sanctuary Armory & Sabotage Spells (B)"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>{enfo.inBlueSanctuary ? 'Armory & Sabotage [B]' : 'Sabotage & Store [B]'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMapOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2 py-0.5 border font-bold transition-colors cursor-pointer ${
              mapOpen
                ? 'bg-[#1a1636] border-[#c084fc] text-[#e9d5ff]'
                : 'bg-[#121424]/92 border-[#363254] text-[#94a3b8] hover:text-white'
            }`}
            title="Toggle Dual-Arena Radar (M)"
          >
            <Map className="w-3 h-3" />
            <span>{mapOpen ? 'Hide Radar [M]' : 'Radar [M]'}</span>
          </button>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#1b170d]/92 border border-[#facc15]/50 text-[#facc15] font-bold">
            <Coins className="w-3 h-3" />
            {gold}g
          </span>

          {enfo.blueBloodlustTimer > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#3f101d] border border-[#ef4444] text-[#fecdd3] font-bold animate-pulse">
              <Flame className="w-3 h-3" />
              ENEMY BLOODLUST {Math.ceil(enfo.blueBloodlustTimer)}s
            </span>
          )}
          {enfo.blueBlindTimer > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#2a103d] border border-[#c084fc] text-[#f3e8ff] font-bold animate-pulse">
              <EyeOff className="w-3 h-3" />
              ECLIPSE BLIND {Math.ceil(enfo.blueBlindTimer)}s
            </span>
          )}
          {enfo.redBloodlustTimer > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#1a291a] border border-[#4ade80] text-[#bbf7d0] font-bold">
              <Flame className="w-3 h-3" />
              RED CURSED {Math.ceil(enfo.redBloodlustTimer)}s
            </span>
          )}
        </div>

        {enfo.bannerText && (
          <div className="px-3 py-1 bg-[#181029]/94 border border-[#e5a93c]/75 text-[#fde68a] text-xs font-bold tracking-wide text-center shadow-lg">
            {enfo.bannerText}
          </div>
        )}
      </div>

      {/* Collapsible Dual-Arena Radar [M] */}
      {mapOpen && (
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
          <div className="bg-[#080a16]/95 border border-[#3b2d59] px-2.5 py-1.5 shadow-xl">
            <div className="flex items-center justify-between text-[9px] font-mono text-[#94a3b8] mb-1 gap-3">
              <span className="text-[#7dd3fc]">BLUE ARENA (♥{enfo.blueLives})</span>
              <span className="text-[#e9d5ff]">⚡ ARCANE RIFT ⚡</span>
              <div className="flex items-center gap-2">
                <span className="text-[#fda4af]">RED ARENA (♥{enfo.redLives})</span>
                <button
                  type="button"
                  onClick={() => setMapOpen(false)}
                  className="px-1 bg-[#141a2b] hover:bg-[#222c46] border border-[#334155] text-[#cbd5e1] cursor-pointer"
                >
                  [M] ×
                </button>
              </div>
            </div>
            <div className="relative w-80 sm:w-[420px] h-16 bg-[#0d1020] border border-[#242042] overflow-hidden">
              {/* Rift Center Barrier */}
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-[#a855f7]/75" />
              {/* 3 Tier Lines */}
              <div className="absolute left-2 right-2 h-px bg-[#262344]" style={{ top: `${toRadarY(440)}%` }} />
              <div className="absolute left-2 right-2 h-px bg-[#262344]" style={{ top: `${toRadarY(660)}%` }} />
              <div className="absolute left-2 right-2 h-px bg-[#262344]" style={{ top: `${toRadarY(880)}%` }} />

              {/* Monsters */}
              {enfo.monsters.map((m, idx) => {
                const lx = Math.max(2, Math.min(98, (m.x / enfo.worldWidth) * 100));
                const ly = toRadarY(m.y);
                return (
                  <span
                    key={idx}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                      m.isBoss
                        ? 'w-2.5 h-2.5 rounded-full bg-[#facc15] border border-[#f43f5e] z-10'
                        : m.isSabotage
                          ? 'w-2 h-2 rotate-45 bg-[#f43f5e] border border-white z-10'
                          : 'w-1.5 h-1.5 rounded-full bg-[#a855f7]'
                    }`}
                    style={{ left: `${lx}%`, top: `${ly}%` }}
                  />
                );
              })}

              {/* Heroes */}
              {enfo.heroes.map((h) => {
                if (!h.alive) return null;
                const lx = Math.max(2, Math.min(98, (h.x / enfo.worldWidth) * 100));
                const ly = toRadarY(h.y);
                return (
                  <span
                    key={h.id}
                    className={`absolute rounded-full -translate-x-1/2 -translate-y-1/2 border ${
                      h.isLocal
                        ? 'w-2.5 h-2.5 bg-[#facc15] border-white z-20'
                        : h.team === 'blue'
                          ? 'w-2 h-2 bg-[#38bdf8] border-white z-10'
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

      {/* Bottom-Center Quick-Cast Sabotage Spell Bar (WC3 Spellbringer Feel!) */}
      {!enfo.winnerTeam && !enfo.shopOpen && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-auto max-w-[98%]">
          <div className="flex items-center gap-1 px-2 py-1 bg-[#0a0c18]/92 border border-[#3b2d59] shadow-lg">
            <span className="hidden sm:inline-flex items-center gap-1 pr-1.5 border-r border-[#2b2244] text-[9px] font-mono font-bold text-[#e9d5ff] uppercase">
              <Zap className="w-3 h-3 text-[#facc15]" />
              Sabotage Red
            </span>
            {ENFO_SABOTAGE_SPELLS.map((sp) => {
              const cd = enfo.blueSabotageCooldowns[sp.id] ?? 0;
              const ready = cd <= 0 && gold >= sp.cost;
              return (
                <button
                  key={sp.id}
                  type="button"
                  disabled={!ready}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onCastSabotage(sp.id);
                  }}
                  title={`${sp.name} (${sp.cost}g · ${sp.cooldown}s CD): ${sp.desc}`}
                  className={`px-2 py-1 text-[10px] font-mono border transition-colors flex items-center gap-1.5 ${
                    ready
                      ? 'bg-[#19132b] hover:bg-[#271d42] border-[#6b4fa0] text-[#f8fafc] cursor-pointer'
                      : 'bg-[#0e101c] border-[#22253a] text-[#64748b] cursor-not-allowed'
                  }`}
                >
                  <span
                    className="w-2 h-2 shrink-0"
                    style={{ backgroundColor: ready ? sp.accent : '#475569' }}
                  />
                  <span className="font-bold">{sp.shortName}</span>
                  <span className={cd > 0 ? 'text-[#fb7185]' : ready ? 'text-[#facc15]' : 'text-[#64748b]'}>
                    {cd > 0 ? `${Math.ceil(cd)}s` : `${sp.cost}g`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Respawn Overlay */}
      {enfo.playerRespawnTimer > 0 && !enfo.winnerTeam && (
        <div className="absolute inset-0 bg-[#070910]/65 flex items-center justify-center z-20 pointer-events-none">
          <div className="bg-[#121022]/95 border border-[#f43f5e]/75 px-6 py-4 text-center space-y-1.5 shadow-2xl">
            <div className="inline-flex items-center gap-2 text-[#fb7185] font-mono text-xs uppercase tracking-wider">
              <Skull className="w-4 h-4" />
              Fallen in Defense
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              Reviving in {Math.ceil(enfo.playerRespawnTimer)}s
            </div>
            <p className="text-[11px] text-[#94a3b8]">
              Hold the gate! Every leaked monster costs Blue Team a Life.
            </p>
          </div>
        </div>
      )}

      {/* Sanctuary Armory & Sabotage Spellbook Modal [B] */}
      {enfo.shopOpen && !enfo.winnerTeam && (
        <div className="absolute inset-0 bg-[#080a10]/86 flex items-center justify-center p-3 z-30">
          <div className="max-w-4xl w-full max-h-[86vh] overflow-y-auto bg-[#111322] border border-[#a855f7]/60 p-4 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#292445] pb-2.5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#facc15]" />
                <div>
                  <h2
                    className="text-base font-bold text-[#fde68a]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Enfo’s Sanctuary Armory &amp; Sabotage Spellbook
                  </h2>
                  <p className="text-[11px] font-mono text-[#94a3b8]">
                    {enfo.inBlueSanctuary
                      ? 'Inside Blue Sanctuary — Cast Sabotage Spells, Fortify Lives, or Buy & Forge Gear!'
                      : 'Sabotage Spells can be cast from anywhere · Return to Blue Sanctuary (left) to buy Gear & Fortify.'}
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
                  className="p-1.5 bg-[#1b1f33] hover:bg-[#282e4a] border border-[#3a4161] text-[#cbd5e1] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Section 1: WC3 Sabotage Spells + Fortify Sanctuary Lives */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#e9d5ff] flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#facc15]" />
                  Sabotage Spells (Cast on Crimson Arena from Anywhere!)
                </h3>
                <button
                  type="button"
                  disabled={!enfo.inBlueSanctuary || gold < enfo.fortifyCost || enfo.blueLives >= enfo.maxLives}
                  onClick={onFortifyLives}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-bold border transition-colors ${
                    enfo.inBlueSanctuary && gold >= enfo.fortifyCost && enfo.blueLives < enfo.maxLives
                      ? 'bg-[#0f2942] hover:bg-[#163b5e] border-[#38bdf8] text-[#e0f2fe] cursor-pointer'
                      : 'bg-[#121521] border-[#252a3f] text-[#64748b] cursor-not-allowed'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5 text-[#38bdf8]" />
                  Fortify Sanctuary (+{ENFO_FORTIFY_LIVES} Lives &amp; Team Heal) · {enfo.fortifyCost}g
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {ENFO_SABOTAGE_SPELLS.map((sp) => {
                  const cd = enfo.blueSabotageCooldowns[sp.id] ?? 0;
                  const ready = cd <= 0 && gold >= sp.cost;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      disabled={!ready}
                      onClick={() => onCastSabotage(sp.id)}
                      className={`text-left p-2.5 border transition-all flex flex-col justify-between gap-1.5 ${
                        ready
                          ? 'bg-[#1a142d] hover:bg-[#261d42] border-[#6b4fa0] cursor-pointer'
                          : 'bg-[#11131f] border-[#232638] opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold" style={{ color: sp.accent }}>
                          {sp.name}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-[#facc15]">
                          {cd > 0 ? `CD ${Math.ceil(cd)}s` : `${sp.cost}g`}
                        </span>
                      </div>
                      <p className="text-[10px] font-mono text-[#cbd5e1] leading-snug">{sp.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 2: Consumables */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#94a3b8]">
                Consumables (In Sanctuary)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {consumables.map((item) => {
                  const ok = canBuy(item);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!ok}
                      onClick={() => onBuyItem(item.id)}
                      className={`text-left p-2 border transition-colors ${
                        ok
                          ? 'bg-[#171c2e] hover:bg-[#212842] border-[#384366] cursor-pointer'
                          : 'bg-[#111420] border-[#22273a] opacity-55 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span style={{ color: item.accent }}>{item.name}</span>
                        <span className="font-mono text-[#facc15]">{item.cost}g</span>
                      </div>
                      <p className="text-[10px] text-[#94a3b8] mt-1 leading-tight">{item.shortDesc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 3: Base Gear & Mythic Combinations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#7dd3fc]">
                  Base Gear (Sanctuary)
                </h3>
                <div className="grid grid-cols-1 gap-1.5">
                  {baseGear.map((item) => {
                    const owned = enfo.gearStacks[item.id] ?? 0;
                    const ok = canBuy(item);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={!ok}
                        onClick={() => onBuyItem(item.id)}
                        className={`text-left p-2 border flex items-center justify-between gap-2 ${
                          ok
                            ? 'bg-[#151b2c] hover:bg-[#1d253d] border-[#354266] cursor-pointer'
                            : 'bg-[#10131f] border-[#212638] opacity-55 cursor-not-allowed'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold" style={{ color: item.accent }}>
                            {item.name} {owned > 0 ? `(×${owned})` : ''}
                          </div>
                          <div className="text-[10px] text-[#94a3b8]">{item.shortDesc}</div>
                        </div>
                        <span className="font-mono text-xs font-bold text-[#facc15] shrink-0">
                          {item.cost}g
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#fde68a] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#facc15]" />
                  Combined Mythic Recipes
                </h3>
                <div className="grid grid-cols-1 gap-1.5">
                  {combinedItems.map((item) => {
                    const owned = enfo.gearStacks[item.id] ?? 0;
                    const ok = canBuy(item);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={!ok}
                        onClick={() => onBuyItem(item.id)}
                        className={`text-left p-2 border flex items-center justify-between gap-2 ${
                          ok
                            ? 'bg-[#221b12] hover:bg-[#2f2518] border-[#e5a93c] cursor-pointer'
                            : 'bg-[#12131f] border-[#25283a] opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold" style={{ color: item.accent }}>
                            {item.name} {owned > 0 ? `(×${owned})` : ''}
                          </div>
                          <div className="text-[10px] text-[#cbd5e1]">{item.shortDesc}</div>
                          {item.requires && (
                            <div className="text-[9px] font-mono text-[#94a3b8] mt-0.5">
                              Needs:{' '}
                              {item.requires.map((r, i) => (
                                <span
                                  key={r}
                                  className={(enfo.gearStacks[r] ?? 0) >= 1 ? 'text-[#4ade80]' : 'text-[#fb7185]'}
                                >
                                  {i > 0 ? ' + ' : ''}
                                  {MOBA_SHOP_ITEMS_BY_ID[r]?.name ?? r}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="font-mono text-xs font-bold text-[#facc15] shrink-0">
                          +{item.cost}g
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Victory / Defeat Match Summary Overlay */}
      {enfo.winnerTeam && (
        <div className="absolute inset-0 bg-[#070910]/84 flex items-center justify-center p-4 z-30">
          <div className="max-w-md w-full bg-[#121424] border border-[#e5a93c]/70 p-6 text-center space-y-4 shadow-2xl">
            <div className="flex justify-center">
              {enfo.winnerTeam === 'blue' ? (
                <Crown className="w-10 h-10 text-[#facc15]" />
              ) : (
                <AlertTriangle className="w-10 h-10 text-[#f43f5e]" />
              )}
            </div>
            <div>
              <h2
                className={`text-2xl font-bold tracking-wider ${
                  enfo.winnerTeam === 'blue' ? 'text-[#fde68a]' : 'text-[#fb7185]'
                }`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {enfo.winnerTeam === 'blue' ? 'ENFO SURVIVAL VICTORY!' : 'BLUE SANCTUARY BREACHED'}
              </h2>
              <p className="text-xs font-mono text-[#94a3b8] mt-1">
                {enfo.winnerTeam === 'blue'
                  ? `Crimson Team ran out of lives on Wave ${enfo.waveNumber}! +250g Survival Bonus earned.`
                  : `Blue Team ran out of lives on Wave ${enfo.waveNumber}.`}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-[#0b0d18] border border-[#272b45] p-3 text-xs font-mono">
              <div>
                <div className="text-[#94a3b8] text-[10px]">WAVE</div>
                <div className="text-[#fde68a] font-bold text-sm">{enfo.waveNumber}</div>
              </div>
              <div>
                <div className="text-[#94a3b8] text-[10px]">YOUR KILLS</div>
                <div className="text-[#7dd3fc] font-bold text-sm">{enfo.playerKills}</div>
              </div>
              <div>
                <div className="text-[#94a3b8] text-[10px]">TIME</div>
                <div className="text-[#f8fafc] font-bold text-sm">{formatClock(enfo.matchTime)}</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onRematch}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#6d28d9] hover:bg-[#5b21b6] border border-[#c084fc]/60 text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Rematch ({enfo.teamSize}v{enfo.teamSize})
              </button>
              <button
                type="button"
                onClick={onReturnToCamp}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1c2236] hover:bg-[#27304d] border border-[#3a4569] text-[#e2e8f0] text-xs font-bold cursor-pointer"
              >
                <Swords className="w-3.5 h-3.5" />
                Return to Camp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

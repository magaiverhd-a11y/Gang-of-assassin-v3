import { Backpack, Coins, Crown, Shield, Sparkles } from 'lucide-react';
import {
  ABILITIES,
  ARTIFACTS,
  BOSS_CHARMS,
  CHARM_SYNERGIES,
  getActiveElementDef,
  getEvolutionTierName,
  getSpellCurrentTag,
  getWeaponCurrentTag,
  ITEMS,
  PVE_HEIRLOOMS,
  SPECIAL_ITEMS,
  WEAPONS,
} from '../game/defaults';
import { HudSnapshot } from '../game/types';
import {
  AbilityIcon,
  ItemIcon,
  SpecialItemIcon,
  WeaponIcon,
  WeaponSkillIcon,
} from './GameIcons';
import { HoldInfoTrigger } from './HoldInfoCard';

const BLOCK_COLUMNS = 6;
const MIN_BLOCK_CAPACITY = 18;

function getBlockCapacity(maxVal: number): number {
  const padded = Math.max(MIN_BLOCK_CAPACITY, maxVal + 6);
  return Math.ceil(padded / BLOCK_COLUMNS) * BLOCK_COLUMNS;
}

interface LeftHudProps {
  hud: HudSnapshot;
  onOpenInventory: () => void;
}

export function LeftHud({ hud, onOpenInventory }: LeftHudProps) {
  const hpCapacity = getBlockCapacity(hud.maxHp);
  const activeWeapon = WEAPONS[hud.weapon];
  const weaponLevel = 1 + hud.weaponDamageBonus;
  const weaponTag = getWeaponCurrentTag(weaponLevel);

  return (
    <aside
      aria-label="Health and items"
      className="w-[128px] shrink-0 h-full bg-[#0c0f17] border-r border-[#232839] flex flex-col justify-between p-1.5 gap-1.5 overflow-y-auto overflow-x-hidden select-none"
    >
      <div className="space-y-2">
        {/* HEALTH BLOCK METER */}
        <section className="space-y-1">
          <div className="flex items-baseline justify-between gap-1">
            <span
              className="text-[10px] font-bold tracking-widest text-[#f3efe6]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              HP
            </span>
            <div className="flex items-center gap-1 min-w-0">
              {hud.hpRegenLevel > 0 && (
                <span className="font-mono tabular-nums text-[8px] text-[#f87171]">
                  {hud.moba?.active || hud.enfo?.active
                    ? `+${(hud.hpRegenLevel * 0.25).toFixed(1)}/s`
                    : `+${hud.hpRegenLevel}/rm`}
                </span>
              )}
              <span className="font-mono tabular-nums text-[10px] font-semibold text-[#f3efe6]">
                {hud.hp}
                <span className="text-[#687089]">/{hud.maxHp}</span>
              </span>
            </div>
          </div>

          <div
            className="grid grid-cols-6 gap-[3px] p-1 bg-[#090b11] border border-[#242a3d]"
            role="progressbar"
            aria-valuenow={hud.hp}
            aria-valuemin={0}
            aria-valuemax={hud.maxHp}
            aria-label="Player health blocks"
          >
            {Array.from({ length: hpCapacity }).map((_, idx) => {
              const filled = idx < hud.hp;
              const unlocked = idx < hud.maxHp;
              return (
                <div
                  key={idx}
                  className={`h-2 transition-all duration-150 ${
                    filled
                      ? 'bg-[#c82333] border border-[#f87171]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]'
                      : unlocked
                        ? 'bg-[#1d1218] border border-[#592330]'
                        : 'bg-[#0e111a] border border-dashed border-[#23293a]/70'
                  }`}
                />
              );
            })}
          </div>

          {hud.armorShield > 0 && (
            <div className="flex items-center justify-between px-1 py-0.5 bg-[#151a27] border border-[#3a455e] text-[9px]">
              <span className="flex items-center gap-1 text-[#cbd5e1]">
                <Shield className="w-2.5 h-2.5 text-[#e2e8f0]" />
                {hud.armorShield}
              </span>
              <span className="font-mono tabular-nums text-[8.5px] text-[#9aa2b8]">
                {hud.armorTimer.toFixed(0)}s
              </span>
            </div>
          )}

          {/* Gold & Parry Strip */}
          <div className="flex items-center justify-between gap-1 text-[9px] font-mono">
            <span className="px-1 py-0.5 bg-[#1e1a0d] border border-[#6e5314] text-[#facc15] inline-flex items-center gap-0.5 tabular-nums truncate">
              <Coins className="w-2.5 h-2.5 shrink-0" />
              {hud.gold}g
            </span>
            <span
              className={`px-1 py-0.5 border tabular-nums shrink-0 ${
                hud.parryCooldown > 0
                  ? 'bg-[#1c1317] border-[#522430] text-[#fca5a5]'
                  : 'bg-[#111b20] border-[#254552] text-[#67e8f9]'
              }`}
            >
              {hud.parryCooldown > 0 ? `${hud.parryCooldown.toFixed(1)}s` : 'Parry'}
            </span>
          </div>
        </section>

        <div className="h-px bg-[#1f2435]" />

        {/* EQUIPPED ITEM [5] & RELIC [6] — Compact cards, press & hold for full info */}
        <section className="space-y-1">
          <div className="flex items-baseline justify-between">
            <span
              className="text-[9.5px] font-bold tracking-widest text-[#f3efe6]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ITEMS
            </span>
            <span className="font-mono text-[8.5px] text-[#6d758c]">5 / 6</span>
          </div>

          <div className="space-y-1">
            {([1, 2] as const).map((slotIndex) => {
              const mode = hud.slotModes?.[slotIndex] ?? (slotIndex === 1 ? 'item' : 'special');
              const keyNum = slotIndex + 4;
              const slotLv = slotIndex === 1 ? hud.itemSlotLevel : hud.specialItemSlotLevel;
              const slotEvo =
                slotIndex === 1 ? hud.itemSlotEvolutionTier : hud.specialItemSlotEvolutionTier;

              if (mode === 'spell') {
                const abId = hud.abilitySlots[slotIndex];
                const def = ABILITIES[abId];
                const cd = hud.abilityCooldowns[abId];
                const notEnoughMp = hud.mp < def.manaCost;
                const resCount =
                  hud.characterId === 'wizard'
                    ? ([0, 1, 2] as const).filter(
                        (i) => (hud.slotModes?.[i] ?? 'spell') === 'spell' && hud.abilitySlots[i] === abId
                      ).length
                    : 1;
                return (
                  <HoldInfoTrigger
                    key={slotIndex}
                    preferSide="right"
                    info={{
                      title: def.name,
                      subtitle: `Slot [${keyNum}] · Spell Lv ${slotLv}${resCount >= 2 ? ` · Resonance x${resCount}` : ''}`,
                      accent: def.accent,
                      description: def.description,
                      stats: [
                        { label: 'Mana Cost', value: `${def.manaCost} MP`, color: '#93c5fd' },
                        { label: 'Cooldown', value: `${def.cooldown}s`, color: '#fde68a' },
                        { label: 'Slot Level', value: `Lv ${slotLv}`, color: '#e5a93c' },
                        { label: 'State', value: cd > 0 ? `${cd.toFixed(1)}s` : notEnoughMp ? 'Low MP' : 'Ready' },
                      ],
                    }}
                  >
                    <div
                      className={`p-1 border transition-colors cursor-help ${
                        cd > 0 || notEnoughMp
                          ? 'bg-[#0e111a] border-[#21273a]'
                          : 'bg-[#131828] border-[#385791]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <div className="relative shrink-0">
                          <div
                            className="w-6 h-6 flex items-center justify-center border bg-[#161b2a]"
                            style={{ borderColor: cd > 0 || notEnoughMp ? '#293045' : def.accent }}
                          >
                            <AbilityIcon id={abId} className="w-3.5 h-3.5" />
                          </div>
                          <span className="absolute -top-1 -left-1 font-mono text-[7.5px] font-bold px-0.5 bg-[#172138] border border-[#385791] text-[#93c5fd] leading-tight">
                            {keyNum}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-semibold truncate text-[#f3efe6] leading-tight">
                            {def.shortName}
                          </div>
                          <div className="flex items-center justify-between gap-0.5 text-[8.5px] font-mono mt-0.5">
                            <span className="text-[#e5a93c] tabular-nums">
                              Lv{slotLv}{resCount >= 2 ? `×${resCount}` : ''}
                            </span>
                            <span className="text-[#93c5fd] tabular-nums">
                              {cd > 0 ? `${cd.toFixed(1)}s` : `${def.manaCost}M`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </HoldInfoTrigger>
                );
              }

              if (mode === 'item') {
                const itemId = hud.itemSlots[slotIndex];
                const def = ITEMS[itemId];
                const count = hud.itemCounts[itemId];
                return (
                  <HoldInfoTrigger
                    key={slotIndex}
                    preferSide="right"
                    info={{
                      title: def.name,
                      subtitle: `Slot [${keyNum}] · Consumable Lv ${slotLv}`,
                      accent: def.accent,
                      description: def.description,
                      stats: [
                        { label: 'Charges', value: `x${count}`, color: '#f3efe6' },
                        { label: 'Slot Lv', value: `Lv ${slotLv}`, color: '#f472b6' },
                        {
                          label: 'Tier',
                          value: slotEvo >= 1 ? getEvolutionTierName(slotEvo) : 'Base',
                          color: '#fde68a',
                        },
                      ],
                    }}
                  >
                    <div
                      className={`p-1 border transition-colors cursor-help ${
                        count > 0
                          ? 'bg-[#121622] border-[#293045]'
                          : 'bg-[#0e111a] border-[#1f2435]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <div className="relative shrink-0">
                          <div
                            className={`w-6 h-6 flex items-center justify-center border ${
                              count > 0
                                ? 'bg-[#191e2e] border-[#38415c]'
                                : 'bg-[#10131d] border-[#212738] opacity-50'
                            }`}
                          >
                            <ItemIcon id={itemId} className="w-3.5 h-3.5" />
                          </div>
                          <span className="absolute -top-1 -left-1 font-mono text-[7.5px] font-bold px-0.5 bg-[#26161c] border border-[#6b2632] text-[#fca5a5] leading-tight">
                            {keyNum}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div
                            className={`text-[10px] font-semibold truncate leading-tight ${
                              count > 0 ? 'text-[#f3efe6]' : 'text-[#687089]'
                            }`}
                          >
                            {def.shortName}
                          </div>
                          <div className="flex items-center justify-between text-[8.5px] font-mono mt-0.5">
                            <span className="text-[#f472b6] tabular-nums">Lv{slotLv}</span>
                            <span className="font-bold text-[#e8e4dc] tabular-nums">x{count}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </HoldInfoTrigger>
                );
              }

              const spId = hud.specialItemSlots?.[slotIndex] ?? hud.specialItemSlot;
              const def = SPECIAL_ITEMS[spId];
              const count = hud.specialItemCounts[spId] ?? 0;
              const cd = hud.specialItemCooldown;
              const freezeActive = hud.eclipseFreezeTimer > 0 && spId === 'eclipse_hourglass';

              return (
                <HoldInfoTrigger
                  key={slotIndex}
                  preferSide="right"
                  info={{
                    title: def.name,
                    subtitle: `Slot [${keyNum}] · Relic Lv ${slotLv}${slotEvo >= 1 ? ` · ${getEvolutionTierName(slotEvo)}` : ''}`,
                    accent: def.accent,
                    description: def.description,
                    stats: [
                      { label: 'Charges', value: `${count}/${def.maxCharges}`, color: '#d8b4fe' },
                      { label: 'Cooldown', value: `${def.cooldown}s`, color: '#fbbf24' },
                      { label: 'Slot Lv', value: `Lv ${slotLv}`, color: '#c084fc' },
                      {
                        label: 'Status',
                        value: freezeActive
                          ? `FROZEN ${hud.eclipseFreezeTimer.toFixed(1)}s`
                          : cd > 0
                            ? `${cd.toFixed(1)}s`
                            : count > 0
                              ? 'READY'
                              : 'EMPTY',
                      },
                    ],
                  }}
                >
                  <div
                    className={`p-1 border transition-colors cursor-help ${
                      freezeActive
                        ? 'bg-[#211333] border-[#c084fc]'
                        : count > 0 && cd <= 0
                          ? 'bg-[#171326] border-[#5b388c]'
                          : 'bg-[#0e111a] border-[#221f33]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="relative shrink-0">
                        <div
                          className={`w-6 h-6 flex items-center justify-center border ${
                            freezeActive
                              ? 'bg-[#2d1647] border-[#e9d5ff]'
                              : count > 0
                                ? 'bg-[#1d1630] border-[#7c3aed]'
                                : 'bg-[#10131d] border-[#26233a] opacity-50'
                          }`}
                        >
                          <SpecialItemIcon id={spId} className="w-3.5 h-3.5" />
                        </div>
                        <span className="absolute -top-1 -left-1 font-mono text-[7.5px] font-bold px-0.5 bg-[#2b1542] border border-[#a855f7] text-[#e9d5ff] leading-tight">
                          {keyNum}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-[10px] font-semibold truncate leading-tight ${
                            count > 0 || freezeActive ? 'text-[#f5ecff]' : 'text-[#687089]'
                          }`}
                        >
                          {def.shortName}
                        </div>
                        <div className="flex items-center justify-between text-[8.5px] font-mono mt-0.5">
                          <span className="text-[#a78bfa] tabular-nums">
                            {count}/{def.maxCharges}
                          </span>
                          <span
                            className={`tabular-nums font-semibold ${
                              freezeActive
                                ? 'text-[#fde047]'
                                : cd > 0
                                  ? 'text-[#fbbf24]'
                                  : count > 0
                                    ? 'text-[#c084fc]'
                                    : 'text-[#687089]'
                            }`}
                          >
                            {freezeActive
                              ? `${hud.eclipseFreezeTimer.toFixed(1)}s`
                              : cd > 0
                                ? `${cd.toFixed(1)}s`
                                : count > 0
                                  ? 'RDY'
                                  : '0'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </HoldInfoTrigger>
              );
            })}
          </div>
        </section>

        <div className="h-px bg-[#1f2435]" />

        {/* WEAPON [1] & WEAPON SKILL [3] */}
        <section className="space-y-1">
          <div className="flex items-baseline justify-between">
            <span
              className="text-[9.5px] font-bold tracking-widest text-[#f3efe6]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              WEAPON
            </span>
            <span className="font-mono text-[8.5px] text-[#e5a93c] tabular-nums">
              Lv {weaponLevel}
            </span>
          </div>

          <div className="border bg-[#121622] border-[#293045] divide-y divide-[#1e2436]">
            {/* Primary Weapon [1] */}
            <HoldInfoTrigger
              preferSide="right"
              info={{
                title: activeWeapon.name,
                subtitle: `Key [1] · Lv ${weaponLevel} · ${weaponTag}`,
                accent: activeWeapon.accent,
                description: activeWeapon.description,
                stats: [
                  { label: 'Evo Tier', value: getEvolutionTierName(hud.weaponEvolutionTier), color: '#fde68a' },
                  { label: 'Next Evo', value: `${hud.weaponDamageBonus % 5}/5`, color: '#e5a93c' },
                  { label: 'Skill [3]', value: activeWeapon.skillName, color: '#93c5fd' },
                  { label: 'Mastery', value: weaponTag, color: '#cbd5e1' },
                ],
                footer: activeWeapon.skillDescription,
              }}
            >
              <div className="p-1 flex items-center gap-1.5 cursor-help">
                <div className="relative shrink-0">
                  <div className="w-6 h-6 bg-[#181d2c] border border-[#343d57] flex items-center justify-center">
                    <WeaponIcon id={hud.weapon} className="w-3.5 h-3.5" />
                  </div>
                  <span className="absolute -top-1 -left-1 font-mono text-[7.5px] font-bold px-0.5 bg-[#261f12] border border-[#b4832b] text-[#fde68a] leading-tight">
                    1
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-semibold text-[#f3efe6] truncate leading-tight">
                    {activeWeapon.shortName}
                  </div>
                  <div className="flex items-center gap-0.5 mt-1">
                    {Array.from({ length: 5 }).map((_, pi) => (
                      <span
                        key={pi}
                        className={`h-1 flex-1 ${
                          pi < hud.weaponDamageBonus % 5
                            ? 'bg-[#e5a93c]'
                            : 'bg-[#1c2233]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </HoldInfoTrigger>

            {/* Weapon Skill [3] */}
            <HoldInfoTrigger
              preferSide="right"
              info={{
                title: activeWeapon.skillName,
                subtitle: `Key [3] · Weapon Technique Lv ${hud.weaponPowerLevel}/25`,
                accent: '#93c5fd',
                description: activeWeapon.skillDescription,
                stats: [
                  { label: 'Power Lv', value: `${hud.weaponPowerLevel}/25`, color: '#93c5fd' },
                  {
                    label: 'Evo',
                    value: getEvolutionTierName(hud.weaponPowerEvolutionTier),
                    color: '#fde68a',
                  },
                  {
                    label: 'Status',
                    value:
                      hud.weaponSkillCooldown > 0
                        ? `${hud.weaponSkillCooldown.toFixed(1)}s`
                        : 'READY',
                    color: hud.weaponSkillCooldown > 0 ? '#fbbf24' : '#34d399',
                  },
                ],
              }}
            >
              <div className="p-1 flex items-center justify-between gap-1 cursor-help">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="relative shrink-0">
                    <div
                      className={`w-5 h-5 flex items-center justify-center border ${
                        hud.weaponSkillCooldown > 0
                          ? 'bg-[#0f121b] border-[#24293b] opacity-55'
                          : 'bg-[#161e30] border-[#384c73]'
                      }`}
                    >
                      <WeaponSkillIcon id={hud.weapon} className="w-3 h-3" />
                    </div>
                    <span className="absolute -top-1 -left-1 font-mono text-[7px] font-bold px-0.5 bg-[#132038] border border-[#3b82f6] text-[#93c5fd] leading-tight">
                      3
                    </span>
                  </div>
                  <span className="text-[9.5px] font-medium text-[#e8e4dc] truncate">
                    {activeWeapon.skillName}
                  </span>
                </div>
                <span className="font-mono tabular-nums text-[8.5px] text-[#93c5fd] shrink-0">
                  {hud.weaponSkillCooldown > 0 ? `${hud.weaponSkillCooldown.toFixed(1)}s` : 'RDY'}
                </span>
              </div>
            </HoldInfoTrigger>
          </div>
        </section>
      </div>

      {/* Bottom Inventory Button & Hold Hint */}
      <div className="space-y-1 pt-1.5 border-t border-[#1b2030]">
        <button
          type="button"
          onClick={(e) => {
            onOpenInventory();
            (e.currentTarget as HTMLButtonElement).blur();
          }}
          className={`w-full flex items-center justify-between px-1.5 py-1 border text-[10px] transition-colors cursor-pointer ${
            hud.inCamp
              ? 'bg-[#1a1f30] hover:bg-[#232a42] border-[#434e70] text-[#f3efe6]'
              : 'bg-[#121622] hover:bg-[#1a1f30] border-[#262d42] text-[#b4bccf]'
          }`}
        >
          <span className="flex items-center gap-1 font-medium truncate">
            <Backpack className="w-3 h-3 text-[#e5a93c] shrink-0" />
            <span className="truncate">{hud.inCamp ? 'Loadout' : 'Bag'}</span>
          </span>
          <span className="font-mono text-[8.5px] text-[#e5a93c] shrink-0">[I]</span>
        </button>

        <div className="text-[8px] font-mono text-[#687089] text-center truncate">
          Hold card for info
        </div>
      </div>
    </aside>
  );
}

interface RightHudProps {
  hud: HudSnapshot;
}

export function RightHud({ hud }: RightHudProps) {
  const mpCapacity = getBlockCapacity(hud.maxMp);

  return (
    <aside
      aria-label="Mana and spells"
      className="w-[136px] shrink-0 h-full bg-[#0c0f17] border-l border-[#232839] flex flex-col justify-between p-1.5 gap-1.5 overflow-y-auto overflow-x-hidden select-none"
    >
      <div className="space-y-2">
        {/* MANA BLOCK METER */}
        <section className="space-y-1">
          <div className="flex items-baseline justify-between gap-1">
            <span
              className="text-[10px] font-bold tracking-widest text-[#f3efe6]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              MP
            </span>
            <div className="flex items-center gap-1 min-w-0">
              {hud.mpRegenLevel > 0 && (
                <span className="font-mono tabular-nums text-[8px] text-[#93c5fd]">
                  {hud.moba?.active || hud.enfo?.active
                    ? `+${(hud.mpRegenLevel * 0.35).toFixed(1)}/s`
                    : `+${hud.mpRegenLevel}/rm`}
                </span>
              )}
              <span className="font-mono tabular-nums text-[10px] font-semibold text-[#93c5fd]">
                {hud.mp}
                <span className="text-[#687089]">/{hud.maxMp}</span>
              </span>
            </div>
          </div>

          <div
            className="grid grid-cols-6 gap-[3px] p-1 bg-[#090b11] border border-[#242a3d]"
            role="progressbar"
            aria-valuenow={hud.mp}
            aria-valuemin={0}
            aria-valuemax={hud.maxMp}
            aria-label="Player mana blocks"
          >
            {Array.from({ length: mpCapacity }).map((_, idx) => {
              const filled = idx < hud.mp;
              const unlocked = idx < hud.maxMp;
              return (
                <div
                  key={idx}
                  className={`h-2 transition-all duration-150 ${
                    filled
                      ? 'bg-[#2563eb] border border-[#60a5fa]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                      : unlocked
                        ? 'bg-[#10182b] border border-[#243d6b]'
                        : 'bg-[#0e111a] border border-dashed border-[#23293a]/70'
                  }`}
                />
              );
            })}
          </div>

          {hud.fireWeaponTimer > 0 && (
            <div className="flex items-center justify-between px-1 py-0.5 bg-[#23170d] border border-[#7c4316] text-[9px]">
              <span className="flex items-center gap-1 text-[#fdba74] truncate">
                <AbilityIcon id="fire_weapon" className="w-2.5 h-2.5 shrink-0" />
                Flame
              </span>
              <span className="font-mono tabular-nums text-[8.5px] text-[#fde68a]">
                {hud.fireWeaponTimer.toFixed(1)}s
              </span>
            </div>
          )}
        </section>

        <div className="h-px bg-[#1f2435]" />

        {/* SPELL SLOT [4] — Compact card, press & hold for full details */}
        <section className="space-y-1">
          <div className="flex items-baseline justify-between">
            <span
              className="text-[9.5px] font-bold tracking-widest text-[#f3efe6]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              SPELL
            </span>
            <span className="font-mono tabular-nums text-[8.5px] text-[#7c859e]">
              {hud.unlockedAbilities.length}/5
            </span>
          </div>

          {(() => {
            const slot0Mode = hud.slotModes?.[0] ?? 'spell';
            const slotLv = hud.abilitySlotLevels[0];
            if (slot0Mode !== 'spell') {
              const isItem = slot0Mode === 'item';
              const itemId = hud.itemSlots[0];
              const specId = hud.specialItemSlots?.[0] ?? hud.specialItemSlot;
              const def = isItem ? ITEMS[itemId] : SPECIAL_ITEMS[specId];
              const count = isItem ? hud.itemCounts[itemId] : (hud.specialItemCounts[specId] ?? 0);
              return (
                <HoldInfoTrigger
                  preferSide="left"
                  info={{
                    title: def.name,
                    subtitle: `Slot [4] · Lv ${slotLv} · ${isItem ? 'Item Master' : 'Relic Slot'}`,
                    accent: def.accent,
                    description: def.description,
                    stats: [
                      { label: 'Charges', value: `x${count}`, color: '#bef264' },
                      { label: 'Slot Lv', value: `Lv ${slotLv}`, color: '#e5a93c' },
                    ],
                  }}
                >
                  <div className="p-1 border bg-[#131826] border-[#3d354f] flex items-center gap-1.5 cursor-help">
                    <div className="relative shrink-0">
                      <div className="w-6 h-6 flex items-center justify-center border border-[#4f4369] bg-[#161b2a]">
                        {isItem ? (
                          <ItemIcon id={itemId} className="w-3.5 h-3.5" />
                        ) : (
                          <SpecialItemIcon id={specId} className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <span className="absolute -top-1 -left-1 font-mono text-[7.5px] font-bold px-0.5 bg-[#26161c] border border-[#a3e635] text-[#bef264] leading-tight">
                        4
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-semibold truncate text-[#f3efe6] leading-tight">
                        {def.shortName}
                      </div>
                      <div className="flex items-center justify-between text-[8.5px] font-mono mt-0.5">
                        <span className="text-[#e5a93c]">Lv{slotLv}</span>
                        <span className="font-bold text-[#bef264] tabular-nums">x{count}</span>
                      </div>
                    </div>
                  </div>
                </HoldInfoTrigger>
              );
            }

            const abilityId = hud.abilitySlots[0];
            const def = ABILITIES[abilityId];
            const resCount =
              hud.characterId === 'wizard'
                ? ([0, 1, 2] as const).filter(
                    (i) => (hud.slotModes?.[i] ?? 'spell') === 'spell' && hud.abilitySlots[i] === abilityId
                  ).length
                : 1;
            const slotTag =
              resCount >= 3
                ? 'TRI ×3'
                : resCount === 2
                  ? 'TWIN ×2'
                  : getSpellCurrentTag(slotLv);
            const cd = hud.abilityCooldowns[abilityId];
            const cdPct = def.cooldown > 0 ? Math.min(100, (cd / def.cooldown) * 100) : 0;
            const notEnoughMp = hud.mp < def.manaCost;

            return (
              <HoldInfoTrigger
                preferSide="left"
                info={{
                  title: def.name,
                  subtitle: `Slot [4] · Lv ${slotLv} · ${slotTag}`,
                  accent: def.accent,
                  description: def.description,
                  stats: [
                    { label: 'Mana Cost', value: `${def.manaCost} MP`, color: '#93c5fd' },
                    { label: 'Cooldown', value: `${def.cooldown}s`, color: '#fbbf24' },
                    { label: 'Spell Evo', value: getEvolutionTierName(hud.spellEvolutionTier), color: '#38bdf8' },
                    { label: 'Next Evo', value: `${(slotLv - 1) % 5}/5`, color: '#bae6fd' },
                  ],
                }}
              >
                <div
                  className={`p-1 border transition-colors cursor-help ${
                    cd > 0 || notEnoughMp
                      ? 'bg-[#0f131e] border-[#23293c]'
                      : 'bg-[#131826] border-[#2e3750]'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <div className="relative shrink-0">
                      <div
                        className="relative w-7 h-7 flex items-center justify-center border overflow-hidden"
                        style={{
                          borderColor: cd > 0 || notEnoughMp ? '#293045' : def.accent,
                          backgroundColor: '#161b2a',
                        }}
                      >
                        <AbilityIcon
                          id={abilityId}
                          className={`w-4 h-4 ${cd > 0 || notEnoughMp ? 'opacity-40' : 'opacity-100'}`}
                        />
                        {cd > 0 && (
                          <div
                            className="absolute inset-x-0 bottom-0 bg-[#090b11]/75 pointer-events-none"
                            style={{ height: `${cdPct}%` }}
                          />
                        )}
                      </div>
                      <span className="absolute -top-1 -left-1 font-mono text-[7.5px] font-bold px-0.5 bg-[#172138] border border-[#385791] text-[#93c5fd] leading-tight">
                        4
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-semibold truncate text-[#f3efe6] leading-tight">
                        {def.shortName}
                      </div>
                      <div className="flex items-center justify-between text-[8.5px] font-mono mt-0.5">
                        <span className="text-[#e5a93c] tabular-nums">Lv{slotLv}</span>
                        <span
                          className={`tabular-nums font-semibold ${
                            cd > 0
                              ? 'text-[#fbbf24]'
                              : notEnoughMp
                                ? 'text-[#ef4444]'
                                : 'text-[#93c5fd]'
                          }`}
                        >
                          {cd > 0 ? `${cd.toFixed(1)}s` : `${def.manaCost}M`}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5 mt-1">
                        {Array.from({ length: 5 }).map((_, pi) => (
                          <span
                            key={pi}
                            className={`h-1 flex-1 ${
                              pi < (slotLv - 1) % 5 ? 'bg-[#38bdf8]' : 'bg-[#1c2233]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </HoldInfoTrigger>
            );
          })()}

          {Object.keys(hud.playerStatuses).length > 0 && (
            <div className="flex flex-wrap gap-1">
              {(
                [
                  ['burn', 'BURN', '#fb923c'],
                  ['freeze', 'FRZ', '#7dd3fc'],
                  ['soaked', 'CHILL', '#38bdf8'],
                  ['stun', 'STUN', '#fde047'],
                  ['poison', 'PSN', '#84cc16'],
                  ['blind', 'BLD', '#e879f9'],
                ] as const
              ).map(([key, label, color]) => {
                const secs = hud.playerStatuses[key];
                if (!secs || secs <= 0) return null;
                return (
                  <span
                    key={key}
                    className="px-1 py-0.5 text-[8.5px] font-mono border tabular-nums"
                    style={{ color, borderColor: color }}
                  >
                    {label} {Math.ceil(secs)}s
                  </span>
                );
              })}
            </div>
          )}
        </section>

        <div className="h-px bg-[#1f2435]" />

        {/* LEVEL, XP & ELEMENTAL AFFINITY */}
        {(() => {
          const activeEl = getActiveElementDef(hud.baseElements, hud.combinedElement);
          const nextAffinityLv = Math.ceil((hud.level + 1) / 5) * 5;
          return (
            <section className="p-1.5 border bg-[#101420] border-[#252d44] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-bold tracking-wider text-[#38bdf8] uppercase tabular-nums">
                  Lv {hud.level}
                </span>
                <span className="font-mono tabular-nums text-[8.5px] text-[#9aa2b8]">
                  {hud.xp}/{hud.xpToNext}
                </span>
              </div>
              <div className="w-full h-1 bg-[#090c14] border border-[#232d45]">
                <div
                  className="h-full bg-gradient-to-r from-[#38bdf8] to-[#c084fc] transition-all duration-150"
                  style={{
                    width: `${Math.min(100, Math.round((hud.xp / Math.max(1, hud.xpToNext)) * 100))}%`,
                  }}
                />
              </div>

              {activeEl ? (
                <HoldInfoTrigger
                  preferSide="left"
                  info={{
                    title: activeEl.name,
                    subtitle: activeEl.isCombined
                      ? `Combined Fusion · Lv ${hud.affinityLevel}/${hud.affinityMaxLevel}`
                      : `Elemental Affinity · Lv ${hud.affinityLevel}/${hud.affinityMaxLevel}`,
                    accent: activeEl.primaryColor,
                    description: activeEl.shortDesc,
                    stats: [
                      { label: 'Rank', value: `Lv ${hud.affinityLevel}/${hud.affinityMaxLevel}`, color: activeEl.primaryColor },
                      { label: 'Next Pick', value: `Lv ${nextAffinityLv}`, color: '#cbd5e1' },
                    ],
                  }}
                >
                  <div
                    className="px-1 py-0.5 border bg-[#0c101b] flex items-center justify-between gap-1 cursor-help"
                    style={{ borderColor: `${activeEl.primaryColor}88` }}
                  >
                    <div className="flex items-center gap-1 min-w-0">
                      <span
                        className="w-2 h-2 shrink-0 border border-white/70"
                        style={{
                          background: activeEl.isCombined
                            ? `linear-gradient(135deg, ${activeEl.primaryColor}, ${activeEl.secondaryColor})`
                            : activeEl.primaryColor,
                        }}
                      />
                      <span
                        className="text-[9px] font-bold truncate"
                        style={{ color: activeEl.primaryColor }}
                      >
                        {activeEl.name}
                      </span>
                    </div>
                    <span className="font-mono text-[8px] text-[#cbd5e1] tabular-nums shrink-0">
                      {hud.affinityLevel}/{hud.affinityMaxLevel}
                    </span>
                  </div>
                </HoldInfoTrigger>
              ) : (
                <div className="text-[8.5px] font-mono text-[#6d758c]">
                  Elem @ Lv {nextAffinityLv}
                </div>
              )}
            </section>
          );
        })()}

        {/* PVE HEIRLOOMS, BOSS CHARMS & ARTIFACTS (or Fair-Play PvP Zero Indicator) */}
        {hud.isPvpZeroMode ? (
          <HoldInfoTrigger
            preferSide="left"
            info={{
              title: 'Competitive PvP · Pure Zero',
              subtitle: 'Equalized Start',
              accent: '#38bdf8',
              description:
                'PvP matches always start from pure zero. All PvE Heirlooms, Permanent Artifacts, Altar Blessings, and Boss Charms are disabled until you return to Base Camp.',
              stats: [
                { label: 'Heirlooms', value: 'Disabled', color: '#94a3b8' },
                { label: 'Artifacts', value: 'Disabled', color: '#94a3b8' },
                { label: 'Start Lv', value: 'Lv 1', color: '#38bdf8' },
              ],
            }}
          >
            <section className="p-1.5 border bg-[#0e1522] border-[#284266] cursor-help">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[8.5px] font-mono font-bold uppercase tracking-wider text-[#7dd3fc] truncate">
                  PvP · Zero
                </span>
                <span className="font-mono text-[8px] text-[#94a3b8] shrink-0">0 Bonus</span>
              </div>
            </section>
          </HoldInfoTrigger>
        ) : (
          <section className="p-1.5 border bg-[#101420] border-[#252d44] space-y-1">
            {/* Persistent PvE Heirlooms */}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-[#f59e0b] uppercase truncate">
                <Sparkles className="w-2.5 h-2.5 shrink-0" />
                <span className="truncate">Heirlooms</span>
              </span>
              <span className="font-mono tabular-nums text-[8.5px] text-[#fde68a] shrink-0">
                {hud.equippedPveHeirlooms.length}/3
              </span>
            </div>

            {hud.equippedPveHeirlooms.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {hud.equippedPveHeirlooms.map((hid) => {
                  const def = PVE_HEIRLOOMS[hid];
                  return (
                    <HoldInfoTrigger
                      key={hid}
                      preferSide="left"
                      info={{
                        title: def.name,
                        subtitle: 'Persistent PvE Heirloom · Active',
                        accent: def.accent,
                        description: def.description,
                        stats: [
                          { label: 'Bonus', value: def.shortBonus, color: def.accent },
                          { label: 'In PvP', value: 'Disabled', color: '#94a3b8' },
                        ],
                      }}
                    >
                      <span
                        className="inline-block px-1 py-0.5 text-[8px] font-mono border bg-[#16131f] truncate max-w-[108px] cursor-help"
                        style={{ borderColor: `${def.accent}88`, color: def.accent }}
                      >
                        {def.name}
                      </span>
                    </HoldInfoTrigger>
                  );
                })}
              </div>
            )}

            {/* Boss Charms */}
            <div className="pt-1 border-t border-[#1e2436] flex items-center justify-between">
              <span className="flex items-center gap-1 text-[9px] font-bold tracking-wider text-[#fbbf24] uppercase truncate">
                <Crown className="w-2.5 h-2.5 shrink-0" />
                <span className="truncate">Charms</span>
              </span>
              <span className="font-mono tabular-nums text-[8.5px] text-[#fde68a] shrink-0">
                {hud.bossCharms.length}
                {hud.activeCharmSynergies.length > 0 ? `·${hud.activeCharmSynergies.length}S` : ''}
              </span>
            </div>

            {hud.bossCharms.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {hud.bossCharms.map((cid) => {
                  const ch = BOSS_CHARMS[cid];
                  const activeSyns = hud.activeCharmSynergies
                    .map((sid) => CHARM_SYNERGIES.find((s) => s.id === sid))
                    .filter((s): s is NonNullable<typeof s> => Boolean(s && s.charms.includes(cid)));
                  return (
                    <HoldInfoTrigger
                      key={cid}
                      preferSide="left"
                      info={{
                        title: ch.name,
                        subtitle: 'Mythic Boss Charm',
                        accent: ch.color,
                        description: ch.effectSummary,
                        footer:
                          activeSyns.length > 0
                            ? `Synergy: ${activeSyns.map((s) => `${s.name} (${s.summary})`).join(' · ')}`
                            : undefined,
                      }}
                    >
                      <span
                        className="inline-block px-1 py-0.5 text-[8px] font-mono border bg-[#151222] truncate max-w-[108px] cursor-help"
                        style={{ borderColor: `${ch.color}88`, color: ch.color }}
                      >
                        {ch.name}
                      </span>
                    </HoldInfoTrigger>
                  );
                })}
              </div>
            )}

            {/* Artifacts compact row */}
            <HoldInfoTrigger
              preferSide="left"
              info={{
                title: 'Bound Artifacts',
                subtitle: `${hud.ownedArtifacts.length} Permanent Relics`,
                accent: '#e5a93c',
                description:
                  hud.ownedArtifacts.length > 0
                    ? hud.ownedArtifacts.map((id) => ARTIFACTS[id].name).join(' · ')
                    : 'Forge permanent Artifacts in Base Camp using Boss Cores & Shards.',
              }}
            >
              <div className="pt-1 border-t border-[#1e2436] flex items-center justify-between text-[9px] cursor-help">
                <span className="text-[#e5a93c] font-semibold">Artifacts</span>
                <span className="font-mono text-[#fde68a] tabular-nums">
                  {hud.ownedArtifacts.length}
                </span>
              </div>
            </HoldInfoTrigger>
          </section>
        )}
      </div>

      {/* Bottom Compact Controls */}
      <div className="pt-1.5 border-t border-[#1b2030]">
        <div className="text-[8px] font-mono text-[#687089] flex items-center justify-between">
          <span>1 Atk</span>
          <span>3 Skl</span>
          <span>4 Spl</span>
        </div>
      </div>
    </aside>
  );
}

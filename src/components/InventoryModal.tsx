import { Backpack, Check, Coins, Crown, Gem, Lock, Palette, ShieldCheck, Sparkles, X } from 'lucide-react';
import {
  ABILITIES,
  ABILITY_ORDER,
  ARTIFACTS,
  BOSS_CHARM_ORDER,
  BOSS_CHARMS,
  canCharacterUseWeapon,
  CHARACTERS,
  CHARM_SYNERGIES,
  getSpellCurrentTag,
  getSpellMilestoneInfo,
  getWeaponCurrentTag,
  getWeaponMilestoneInfo,
  HERO_SKIN_ORDER,
  HERO_SKINS,
  ITEM_ORDER,
  ITEMS,
  PVE_HEIRLOOMS,
  PVE_HEIRLOOM_MAX_EQUIP,
  PVE_HEIRLOOM_ORDER,
  SPECIAL_ITEM_ORDER,
  SPECIAL_ITEMS,
  WEAPON_ORDER,
  WEAPONS,
} from '../game/defaults';
import {
  AbilityId,
  HeroSkinId,
  HudSnapshot,
  ItemId,
  PveHeirloomId,
  SlotKind,
  SpecialItemId,
  WeaponId,
} from '../game/types';
import { AbilityIcon, ItemIcon, SpecialItemIcon, WeaponIcon } from './GameIcons';
import { HoldInfoTrigger } from './HoldInfoCard';

interface InventoryModalProps {
  hud: HudSnapshot;
  onSelectWeapon: (weaponId: WeaponId) => void;
  onSelectAbility: (slotIndex: 0 | 1 | 2, abilityId: AbilityId) => void;
  onSelectItem: (slotIndex: 0 | 1 | 2, itemId: ItemId) => void;
  onSelectSpecialItem: (specialId: SpecialItemId) => void;
  onSelectSpecialItemForSlot: (slotIndex: 0 | 1 | 2, specialId: SpecialItemId) => void;
  onSetSlotMode: (slotIndex: 0 | 1 | 2, mode: SlotKind) => void;
  onSelectSkin: (skinId: HeroSkinId) => void;
  onToggleEquipPveHeirloom: (id: PveHeirloomId) => void;
  onClose: () => void;
}

export function InventoryModal({
  hud,
  onSelectWeapon,
  onSelectAbility,
  onSelectItem,
  onSelectSpecialItem,
  onSelectSpecialItemForSlot,
  onSetSlotMode,
  onSelectSkin,
  onToggleEquipPveHeirloom,
  onClose,
}: InventoryModalProps) {
  const canEdit = hud.inCamp;
  const weaponLevel = 1 + hud.weaponDamageBonus;
  const nextWeaponInfo = getWeaponMilestoneInfo(weaponLevel + 1);
  const isWizard = hud.characterId === 'wizard';
  const isThief = hud.characterId === 'thief';
  const slotModes = hud.slotModes ?? (['spell', 'item', 'special'] as [SlotKind, SlotKind, SlotKind]);
  const specialSlots =
    hud.specialItemSlots ??
    ([hud.specialItemSlot, hud.specialItemSlot, hud.specialItemSlot] as [
      SpecialItemId,
      SpecialItemId,
      SpecialItemId,
    ]);
  const slotLevels: [number, number, number] = [
    hud.abilitySlotLevels[0] ?? 1,
    hud.itemSlotLevel ?? 1,
    hud.specialItemSlotLevel ?? 1,
  ];
  const getWizardResonance = (abId: AbilityId) => {
    if (!isWizard) return 1;
    let count = 0;
    for (let i = 0; i < 3; i++) {
      if (slotModes[i] === 'spell' && hud.abilitySlots[i] === abId) count++;
    }
    return Math.max(1, count);
  };

  return (
    <div className="absolute inset-0 bg-[#080a10]/88 flex items-center justify-center p-4 sm:p-5 z-20">
      <div className="max-w-4xl w-full max-h-[92%] overflow-y-auto bg-[#11141f] border border-[#343b54] p-4 sm:p-5 space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#23293d] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#1a2033] border border-[#3c4a70] flex items-center justify-center">
              <Backpack className="w-4 h-4 text-[#e5a93c]" />
            </div>
            <div>
              <h2
                className="text-base sm:text-lg font-bold tracking-wider text-[#e5a93c]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {canEdit ? 'Base Camp Loadout' : 'Inventory (View Only)'}
              </h2>
              <p className="text-[11px] text-[#9aa2b8]">
                Click to equip · <strong className="text-[#e2e8f0]">Press &amp; hold</strong> any item or skill for full info.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="px-2 py-1 bg-[#221d0e] border border-[#856414] text-xs font-mono tabular-nums text-[#facc15] flex items-center gap-1">
              <Coins className="w-3.5 h-3.5" />
              <span>{hud.gold}g</span>
            </div>
            <div className="px-2 py-1 bg-[#181c2b] border border-[#4a3a22] text-xs font-mono tabular-nums text-[#ffd166]">
              {hud.shards} Shards
            </div>
            <div className="px-2 py-1 bg-[#22131c] border border-[#6e2438] text-xs font-mono tabular-nums text-[#ff6b8b] flex items-center gap-1">
              <Gem className="w-3.5 h-3.5" />
              <span>{hud.bossCores} Cores</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inventory"
              className="p-1.5 text-[#9aa2b8] hover:text-white hover:bg-[#1c2130] border border-[#2c334a] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SECTION 1: WEAPONS (Compact cards, press & hold for full details) */}
        <section className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xs font-bold tracking-widest text-[#f3efe6] uppercase">
              {CHARACTERS[hud.characterId].name} Weapons · Lv {weaponLevel} ({getWeaponCurrentTag(weaponLevel)})
            </h3>
            <span className="text-[10px] font-mono text-[#8f98b2]">
              Next: {nextWeaponInfo.tag}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {WEAPON_ORDER.filter((wId) => canCharacterUseWeapon(hud.characterId, wId)).map((wId) => {
              const def = WEAPONS[wId];
              const owned = hud.unlockedWeapons.includes(wId);
              const equipped = hud.weapon === wId;

              return (
                <HoldInfoTrigger
                  key={wId}
                  preferSide="top"
                  onClick={() => {
                    if (owned && canEdit) onSelectWeapon(wId);
                  }}
                  info={{
                    title: def.name,
                    subtitle: `[3] ${def.skillName}`,
                    accent: def.accent,
                    description: def.description,
                    stats: [
                      { label: 'Skill [3]', value: def.skillName, color: '#93c5fd' },
                      { label: 'Tier', value: `Lv ${weaponLevel}`, color: '#e5a93c' },
                    ],
                    footer: `[3] ${def.skillName}: ${def.skillDescription}`,
                  }}
                >
                  <div
                    className={`p-2.5 border transition-colors flex items-center justify-between gap-2 ${
                      equipped
                        ? 'bg-[#201b16] border-[#e5a93c]'
                        : owned && canEdit
                          ? 'bg-[#151a27] hover:bg-[#1d2336] border-[#2d3650] hover:border-[#e5a93c] cursor-pointer'
                          : owned
                            ? 'bg-[#131722] border-[#262d42]'
                            : 'bg-[#0b0e16] border-dashed border-[#202638] opacity-55'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-8 h-8 shrink-0 bg-[#0f131f] border border-[#313b57] flex items-center justify-center">
                        {owned ? (
                          <WeaponIcon id={wId} className="w-5 h-5" />
                        ) : (
                          <Lock className="w-4 h-4 text-[#687089]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#f3efe6] truncate">
                          {def.shortName}
                        </div>
                        <div className="font-mono text-[10px] text-[#93c5fd] truncate">
                          [3] {def.skillName}
                        </div>
                      </div>
                    </div>
                    {equipped ? (
                      <span className="font-mono text-[9px] px-1.5 py-0.5 bg-[#332714] border border-[#e5a93c] text-[#fde68a] shrink-0">
                        ON
                      </span>
                    ) : owned && canEdit ? (
                      <span className="font-mono text-[9px] text-[#8a93ab] shrink-0">EQUIP</span>
                    ) : !owned ? (
                      <span className="font-mono text-[9px] text-[#687089] shrink-0">LOCK</span>
                    ) : null}
                  </div>
                </HoldInfoTrigger>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: 3 ACTION SLOTS (Keys 4 · 5 · 6) */}
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold tracking-widest text-[#f3efe6] uppercase">
                Action Slots (4 · 5 · 6)
              </h3>
              {isWizard && (
                <span className="px-1.5 py-0.5 text-[9.5px] font-mono font-bold bg-[#1d1638] border border-[#818cf8] text-[#c7d2fe]">
                  WIZARD RESONANCE
                </span>
              )}
              {isThief && (
                <span className="px-1.5 py-0.5 text-[9.5px] font-mono font-bold bg-[#1a2612] border border-[#a3e635] text-[#bef264]">
                  ITEM MASTER
                </span>
              )}
            </div>
            <span className="font-mono text-[10px] text-[#9aa2b8]">
              {hud.unlockedAbilities.length}/{ABILITY_ORDER.length} Spells
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {([0, 1, 2] as const).map((slotIndex) => {
              const keyLabel = `Key ${slotIndex + 4}`;
              const mode = slotModes[slotIndex];
              const slotLv = slotLevels[slotIndex];
              const allowedModes: SlotKind[] = isWizard
                ? slotIndex === 0
                  ? ['spell']
                  : slotIndex === 1
                    ? ['spell', 'item']
                    : ['spell', 'special']
                : isThief
                  ? slotIndex === 0
                    ? ['item', 'special', 'spell']
                    : ['item', 'special']
                  : [slotIndex === 0 ? 'spell' : slotIndex === 1 ? 'item' : 'special'];

              const equippedAb = hud.abilitySlots[slotIndex];
              const abDef = ABILITIES[equippedAb];
              const resCount = mode === 'spell' ? getWizardResonance(equippedAb) : 1;
              const effSpellLv = slotLv + (resCount - 1) * 5;
              const nextSpellInfo = getSpellMilestoneInfo(equippedAb, effSpellLv + 1);

              const equippedItem = hud.itemSlots[slotIndex];
              const itemDef = ITEMS[equippedItem];

              const equippedSpec = specialSlots[slotIndex] ?? hud.specialItemSlot;
              const specDef = SPECIAL_ITEMS[equippedSpec];

              return (
                <div
                  key={slotIndex}
                  className={`p-3 border space-y-2.5 ${
                    mode === 'special'
                      ? 'bg-[#171326] border-[#4f3378]'
                      : mode === 'item'
                        ? 'bg-[#141826] border-[#3d3042]'
                        : 'bg-[#141826] border-[#2e3750]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <HoldInfoTrigger
                      preferSide="top"
                      info={{
                        title:
                          mode === 'spell'
                            ? abDef.name
                            : mode === 'item'
                              ? itemDef.name
                              : specDef.name,
                        subtitle: `${keyLabel} · Slot Lv ${slotLv}`,
                        accent:
                          mode === 'spell'
                            ? abDef.accent
                            : mode === 'item'
                              ? itemDef.accent
                              : specDef.accent,
                        description:
                          mode === 'spell'
                            ? abDef.description
                            : mode === 'item'
                              ? itemDef.description
                              : specDef.description,
                        footer:
                          mode === 'spell'
                            ? `Next (${nextSpellInfo.tag}): ${nextSpellInfo.summary}`
                            : undefined,
                      }}
                    >
                      <div className="flex items-center gap-2 min-w-0 cursor-help">
                        <div
                          className="w-8 h-8 shrink-0 flex items-center justify-center border bg-[#101420]"
                          style={{
                            borderColor:
                              mode === 'spell'
                                ? abDef.accent
                                : mode === 'special'
                                  ? '#7c3aed'
                                  : '#6b2632',
                          }}
                        >
                          {mode === 'spell' ? (
                            <AbilityIcon id={equippedAb} className="w-5 h-5" />
                          ) : mode === 'item' ? (
                            <ItemIcon id={equippedItem} className="w-4 h-4" />
                          ) : (
                            <SpecialItemIcon id={equippedSpec} className="w-5 h-5" />
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span
                            className={`font-mono text-[10px] font-bold px-1.5 py-0.5 border ${
                              mode === 'spell'
                                ? 'bg-[#172138] border-[#385791] text-[#93c5fd]'
                                : mode === 'item'
                                  ? 'bg-[#26161c] border-[#6b2632] text-[#fca5a5]'
                                  : 'bg-[#2b1542] border-[#a855f7] text-[#e9d5ff]'
                            }`}
                          >
                            {keyLabel}
                          </span>
                          <span className="text-xs font-semibold text-[#f3efe6]">
                            {mode === 'spell'
                              ? abDef.shortName
                              : mode === 'item'
                                ? itemDef.shortName
                                : specDef.shortName}
                          </span>
                          <span className="font-mono text-[10px] text-[#e5a93c]">
                            Lv {slotLv}
                            {mode === 'spell' ? ` · ${getSpellCurrentTag(effSpellLv)}` : ''}
                          </span>
                          {mode === 'spell' && resCount >= 2 && (
                            <span className="font-mono text-[9.5px] font-bold px-1 py-0.5 bg-[#2a143d] border border-[#f472b6] text-[#fbcfe8]">
                              ×{resCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </HoldInfoTrigger>

                    <div className="flex items-center gap-2 shrink-0">
                      {allowedModes.length > 1 && (
                        <div className="flex items-center bg-[#0b0e17] border border-[#2a334d] p-0.5">
                          {allowedModes.map((m) => (
                            <button
                              key={m}
                              type="button"
                              disabled={!canEdit}
                              onClick={() => onSetSlotMode(slotIndex, m)}
                              className={`px-2 py-0.5 font-mono text-[10px] uppercase transition-colors cursor-pointer ${
                                mode === m
                                  ? 'bg-[#252e4a] text-[#fde68a] font-bold'
                                  : 'text-[#8c95ad] hover:text-white disabled:opacity-50'
                              }`}
                            >
                              {m === 'spell' ? 'Spell' : m === 'item' ? 'Item' : 'Relic'}
                            </button>
                          ))}
                        </div>
                      )}
                      <span className="font-mono text-xs text-[#93c5fd] tabular-nums">
                        {mode === 'spell'
                          ? `${abDef.manaCost} MP`
                          : mode === 'item'
                            ? `x${hud.itemCounts[equippedItem]}`
                            : `${hud.specialItemCounts[equippedSpec] ?? 0}/${specDef.maxCharges}`}
                      </span>
                    </div>
                  </div>

                  {mode === 'spell' && (
                    <div className="pt-2 border-t border-[#22293e] grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      {ABILITY_ORDER.map((abId) => {
                        const learned = hud.unlockedAbilities.includes(abId);
                        const chosen = equippedAb === abId;
                        const def = ABILITIES[abId];
                        return (
                          <HoldInfoTrigger
                            key={abId}
                            preferSide="top"
                            onClick={() => {
                              if (learned && canEdit) onSelectAbility(slotIndex, abId);
                            }}
                            info={{
                              title: def.name,
                              subtitle: `${def.manaCost} MP · ${def.cooldown}s CD`,
                              accent: def.accent,
                              description: def.description,
                            }}
                          >
                            <div
                              className={`px-2 py-1.5 flex items-center gap-1.5 border transition-colors text-left ${
                                chosen
                                  ? 'bg-[#222940] border-[#e5a93c] text-[#f3efe6]'
                                  : learned && canEdit
                                    ? 'bg-[#0e121c] border-[#28314a] hover:border-[#60a5fa] text-[#cbd5e1] cursor-pointer'
                                    : learned
                                      ? 'bg-[#0e121c] border-[#21273a] text-[#8a93ab] opacity-65'
                                      : 'bg-[#0a0c12] border-dashed border-[#1b2030] text-[#596178] opacity-40'
                              }`}
                            >
                              {learned ? (
                                <AbilityIcon id={abId} className="w-3.5 h-3.5 shrink-0" />
                              ) : (
                                <Lock className="w-3 h-3 shrink-0 text-[#687089]" />
                              )}
                              <span className="text-[11px] font-medium truncate">{def.shortName}</span>
                            </div>
                          </HoldInfoTrigger>
                        );
                      })}
                    </div>
                  )}

                  {mode === 'item' && (
                    <div className="pt-2 border-t border-[#22293e] grid grid-cols-3 gap-1.5">
                      {ITEM_ORDER.map((candidate) => {
                        const chosen = candidate === equippedItem;
                        const def = ITEMS[candidate];
                        return (
                          <HoldInfoTrigger
                            key={candidate}
                            preferSide="top"
                            onClick={() => {
                              if (canEdit) onSelectItem(slotIndex, candidate);
                            }}
                            info={{
                              title: def.name,
                              subtitle: `Carried: x${hud.itemCounts[candidate]}`,
                              accent: def.accent,
                              description: def.description,
                            }}
                          >
                            <div
                              className={`py-1.5 px-2 flex items-center justify-center gap-1.5 border transition-colors ${
                                chosen
                                  ? 'bg-[#222940] border-[#e5a93c] text-[#f3efe6]'
                                  : canEdit
                                    ? 'bg-[#0e121c] border-[#272f46] text-[#8a93ab] hover:border-[#60a5fa] cursor-pointer'
                                    : 'bg-[#0e121c] border-[#1f2536] text-[#687089] opacity-60'
                              }`}
                            >
                              <ItemIcon id={candidate} className="w-3.5 h-3.5" />
                              <span className="text-[11px] truncate">{def.shortName}</span>
                              <span className="font-mono text-[10px] text-[#e5a93c] tabular-nums">
                                x{hud.itemCounts[candidate]}
                              </span>
                            </div>
                          </HoldInfoTrigger>
                        );
                      })}
                    </div>
                  )}

                  {mode === 'special' && (
                    <div className="pt-2 border-t border-[#2e2047] grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      {SPECIAL_ITEM_ORDER.map((cand) => {
                        const unlocked = hud.unlockedSpecials.includes(cand);
                        const chosen = cand === equippedSpec;
                        const def = SPECIAL_ITEMS[cand];
                        return (
                          <HoldInfoTrigger
                            key={cand}
                            preferSide="top"
                            onClick={() => {
                              if (!canEdit || !unlocked) return;
                              if (slotIndex === 2) onSelectSpecialItem(cand);
                              onSelectSpecialItemForSlot(slotIndex, cand);
                            }}
                            info={{
                              title: def.name,
                              subtitle: `${hud.specialItemCounts[cand] ?? 0}/${def.maxCharges} Charges · ${def.cooldown}s CD`,
                              accent: def.accent,
                              description: def.description,
                            }}
                          >
                            <div
                              className={`py-1.5 px-2 flex items-center justify-center gap-1.5 border text-[10px] transition-colors ${
                                chosen
                                  ? 'bg-[#2b1542] border-[#c084fc] text-white'
                                  : unlocked && canEdit
                                    ? 'bg-[#101220] border-[#342654] text-[#c4b5fd] hover:border-[#a855f7] cursor-pointer'
                                    : 'bg-[#0c0e18] border-[#1f2233] text-[#596178] opacity-50'
                              }`}
                            >
                              <SpecialItemIcon id={cand} className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{def.shortName}</span>
                              <span className="font-mono tabular-nums">
                                x{hud.specialItemCounts[cand] ?? 0}
                              </span>
                            </div>
                          </HoldInfoTrigger>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: NEW PERSISTENT PVE HEIRLOOMS CATEGORY */}
        <section className="space-y-2.5 p-3 bg-[#141320] border border-[#4a3922]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold tracking-widest text-[#f59e0b] uppercase flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>PvE Heirlooms (Persistent Across PvE Runs)</span>
            </h3>
            <span className="font-mono text-[10px] text-[#fde68a] tabular-nums">
              {hud.equippedPveHeirlooms.length}/{PVE_HEIRLOOM_MAX_EQUIP} Active · Disabled in PvP
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {PVE_HEIRLOOM_ORDER.map((hid) => {
              const def = PVE_HEIRLOOMS[hid];
              const owned = hud.ownedPveHeirlooms.includes(hid);
              const equipped = hud.equippedPveHeirlooms.includes(hid);

              return (
                <HoldInfoTrigger
                  key={hid}
                  preferSide="top"
                  onClick={() => {
                    if (owned && canEdit) onToggleEquipPveHeirloom(hid);
                  }}
                  info={{
                    title: def.name,
                    subtitle: owned
                      ? equipped
                        ? 'Equipped PvE Heirloom'
                        : 'Owned PvE Heirloom (Click to Equip)'
                      : 'Locked PvE Heirloom',
                    accent: def.accent,
                    description: def.description,
                    stats: [
                      { label: 'Bonus', value: def.shortBonus, color: def.accent },
                      { label: 'PvP Mode', value: 'Disabled (0)', color: '#94a3b8' },
                    ],
                    footer: owned ? 'Persists across all Solo & Co-Op PvE games.' : def.unlockHint,
                  }}
                >
                  <div
                    className={`p-2.5 border transition-colors flex items-center justify-between gap-2 ${
                      equipped
                        ? 'bg-[#221a10] border-[#f59e0b]'
                        : owned && canEdit
                          ? 'bg-[#171926] hover:bg-[#1f2336] border-[#38405c] cursor-pointer'
                          : owned
                            ? 'bg-[#151724] border-[#2c324a]'
                            : 'bg-[#0b0d14] border-dashed border-[#232738] opacity-55'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 shrink-0"
                          style={{ backgroundColor: owned ? def.accent : '#475569' }}
                        />
                        <span className="text-xs font-semibold text-[#f3efe6] truncate">
                          {def.name}
                        </span>
                      </div>
                      <div className="font-mono text-[10px] mt-0.5 truncate" style={{ color: owned ? def.accent : '#64748b' }}>
                        {def.shortBonus}
                      </div>
                    </div>
                    <span className="font-mono text-[9px] shrink-0">
                      {equipped ? (
                        <span className="px-1.5 py-0.5 bg-[#38270e] border border-[#f59e0b] text-[#fde68a]">
                          ACTIVE
                        </span>
                      ) : owned ? (
                        <span className="text-[#9aa2b8]">{canEdit ? 'EQUIP' : 'OWNED'}</span>
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-[#64748b]" />
                      )}
                    </span>
                  </div>
                </HoldInfoTrigger>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: BOSS CHARMS, SKINS & ARTIFACTS (Compact grid with Hold-for-Info) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Boss Charms */}
          <section className="space-y-2 p-3 bg-[#10131e] border border-[#252d44]">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xs font-bold tracking-widest text-[#fbbf24] uppercase flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5" />
                <span>Boss Charms</span>
              </h3>
              <span className="font-mono text-[10px] text-[#fde68a] tabular-nums">
                {hud.bossCharms.length}/{BOSS_CHARM_ORDER.length}
              </span>
            </div>

            {hud.bossCharms.length === 0 ? (
              <div className="text-[11px] text-[#7c859e]">
                Slay Raid Final Bosses to claim Charms &amp; Synergies.
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {hud.bossCharms.map((cid) => {
                  const c = BOSS_CHARMS[cid];
                  const activeSyns = hud.activeCharmSynergies
                    .map((sid) => CHARM_SYNERGIES.find((s) => s.id === sid))
                    .filter((s): s is NonNullable<typeof s> => Boolean(s && s.charms.includes(cid)));
                  return (
                    <HoldInfoTrigger
                      key={cid}
                      preferSide="top"
                      info={{
                        title: c.name,
                        subtitle: 'Run Boss Charm',
                        accent: c.color,
                        description: c.effectSummary,
                        footer:
                          activeSyns.length > 0
                            ? `Synergy: ${activeSyns.map((s) => `${s.name} — ${s.summary}`).join(' · ')}`
                            : undefined,
                      }}
                    >
                      <span
                        className="inline-block px-2 py-1 text-[10px] font-mono border bg-[#191522] cursor-help"
                        style={{ borderColor: `${c.color}88`, color: c.color }}
                      >
                        {c.name}
                      </span>
                    </HoldInfoTrigger>
                  );
                })}
              </div>
            )}
          </section>

          {/* Permanent Artifacts */}
          <section className="space-y-2 p-3 bg-[#10131e] border border-[#252d44]">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xs font-bold tracking-widest text-[#e5a93c] uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Artifacts</span>
              </h3>
              <span className="font-mono text-[10px] text-[#9aa2b8] tabular-nums">
                {hud.ownedArtifacts.length} Bound
              </span>
            </div>

            {hud.ownedArtifacts.length === 0 ? (
              <div className="text-[11px] text-[#7c859e]">
                Forge Permanent Artifacts at the Camp Forge.
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {hud.ownedArtifacts.map((artId) => {
                  const art = ARTIFACTS[artId];
                  return (
                    <HoldInfoTrigger
                      key={art.id}
                      preferSide="top"
                      info={{
                        title: art.name,
                        subtitle: art.isSacrifice ? 'Sacrifice Artifact' : 'Permanent Artifact',
                        accent: art.accent,
                        description: art.description,
                      }}
                    >
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono bg-[#131d19] border border-[#2a5c45] text-[#d1fae5] cursor-help">
                        <Check className="w-3 h-3 text-[#34d399]" />
                        {art.name}
                      </span>
                    </HoldInfoTrigger>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* HERO SKINS */}
        <section className="space-y-2">
          <div className="flex items-baseline justify-between">
            <h3 className="text-xs font-bold tracking-widest text-[#cbd5e1] uppercase flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#e5a93c]" />
              <span>Skins ({hud.unlockedSkins.length}/{HERO_SKIN_ORDER.length})</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {HERO_SKIN_ORDER.map((skinId) => {
              const s = HERO_SKINS[skinId];
              const unlocked = hud.unlockedSkins.includes(skinId);
              const active = hud.skin === skinId;
              return (
                <button
                  key={skinId}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onSelectSkin(skinId)}
                  className={`px-2 py-1 border text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#211c12] border-[#facc15] text-[#fef08a]'
                      : unlocked
                        ? 'bg-[#141826] border-[#2e3750] text-[#cbd5e1] hover:border-[#e5a93c]'
                        : 'bg-[#0b0e16] border-dashed border-[#202638] text-[#596178] opacity-55 cursor-not-allowed'
                  }`}
                >
                  <span className="w-2 h-2" style={{ backgroundColor: s.accent }} />
                  <span>{s.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-[#23293d] text-xs text-[#8a93ab]">
          <span>[I] / [Esc] to close · Hold any item for details</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1b2030] hover:bg-[#252c42] border border-[#343e59] text-[#e8e4dc] font-medium cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

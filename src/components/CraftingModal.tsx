import { useState } from 'react';
import { Check, Coins, Flame, Gem, Hammer, Palette, ShieldCheck, Skull, Sparkles, Unlock, X } from 'lucide-react';
import {
  ABILITIES,
  ABILITY_ORDER,
  ARTIFACT_ORDER,
  ARTIFACTS,
  canCharacterUseWeapon,
  CHARACTERS,
  CRAFT_RECIPES,
  GOLD_PREP_RECIPES,
  HERO_SKIN_ORDER,
  HERO_SKINS,
  PVE_HEIRLOOMS,
  PVE_HEIRLOOM_ORDER,
  SACRIFICE_ALTAR_OFFERINGS,
  SPECIAL_ITEM_ORDER,
  SPECIAL_ITEMS,
  WEAPON_ORDER,
  WEAPONS,
} from '../game/defaults';
import {
  AbilityId,
  ArtifactId,
  HeroSkinId,
  HudSnapshot,
  PveHeirloomId,
  SacrificeAltarStat,
} from '../game/types';
import { AbilityIcon, ItemIcon, SpecialItemIcon, WeaponIcon } from './GameIcons';
import { HoldInfoTrigger } from './HoldInfoCard';

interface CraftingModalProps {
  hud: HudSnapshot;
  onBuyGoldPrep: (recipeId: string) => void;
  onUnlockForCurrentChar: (kind: 'weapon' | 'spell' | 'special' | 'skin', id: string, coreCost: number) => void;
  onSelectSkin: (skinId: HeroSkinId) => void;
  onSacrificeRelicAltar: (stat: SacrificeAltarStat) => void;
  onCraftRecipe: (recipeId: string) => void;
  onCraftArtifact: (artifactId: ArtifactId) => void;
  onCraftPveHeirloom: (heirloomId: PveHeirloomId) => void;
  onSacrificeArtifact: (artifactId: ArtifactId, sacrificedSpellId?: AbilityId) => void;
  canSacrifice: (artifactId: ArtifactId) => boolean;
  onClose: () => void;
}

export function CraftingModal({
  hud,
  onBuyGoldPrep,
  onUnlockForCurrentChar,
  onSelectSkin,
  onSacrificeRelicAltar,
  onCraftRecipe,
  onCraftArtifact,
  onCraftPveHeirloom,
  onSacrificeArtifact,
  canSacrifice,
  onClose,
}: CraftingModalProps) {
  const [tab, setTab] = useState<'prep' | 'heirlooms' | 'unlocks' | 'altar'>('prep');
  const [selectedSacrificeSpell, setSelectedSacrificeSpell] = useState<AbilityId | null>(null);

  const activeChar = CHARACTERS[hud.characterId];
  const regularArtifacts = ARTIFACT_ORDER.filter((id) => !ARTIFACTS[id].isSacrifice);
  const sacrificeArtifacts = ARTIFACT_ORDER.filter((id) => Boolean(ARTIFACTS[id].isSacrifice));

  const effectiveSacrificeSpell: AbilityId | undefined =
    selectedSacrificeSpell && hud.unlockedAbilities.includes(selectedSacrificeSpell)
      ? selectedSacrificeSpell
      : hud.unlockedAbilities[hud.unlockedAbilities.length - 1];

  const heroWeapons = WEAPON_ORDER.filter(
    (w) => canCharacterUseWeapon(hud.characterId, w) && WEAPONS[w].ownerChar === hud.characterId
  );

  return (
    <div className="absolute inset-0 bg-[#080a10]/88 flex items-center justify-center p-4 sm:p-5 z-20">
      <div className="max-w-4xl w-full max-h-[92%] overflow-y-auto bg-[#11141f] border border-[#343b54] p-4 sm:p-5 space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#23293d] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#261710] border border-[#8a451a] flex items-center justify-center">
              {tab === 'prep' ? (
                <Coins className="w-4 h-4 text-[#facc15]" />
              ) : tab === 'heirlooms' ? (
                <ShieldCheck className="w-4 h-4 text-[#f59e0b]" />
              ) : tab === 'unlocks' ? (
                <Unlock className="w-4 h-4 text-[#f97316]" />
              ) : (
                <Skull className="w-4 h-4 text-[#ef4444]" />
              )}
            </div>
            <div>
              <h2
                className="text-base sm:text-lg font-bold tracking-wider text-[#e5a93c]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Camp Forge &amp; Quartermaster
              </h2>
              <p className="text-[11px] text-[#9aa2b8]">
                Click to craft · <strong className="text-[#e2e8f0]">Press &amp; hold</strong> any item for full info.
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
              aria-label="Close crafting forge"
              className="p-1.5 text-[#9aa2b8] hover:text-white hover:bg-[#1c2130] border border-[#2c334a] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Tab Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#23293d] pb-3">
          <button
            type="button"
            onClick={() => setTab('prep')}
            className={`px-3 py-1.5 text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
              tab === 'prep'
                ? 'bg-[#261f10] border-[#facc15] text-[#fef08a]'
                : 'bg-[#141824] border-[#262e45] text-[#9aa2b8] hover:text-white'
            }`}
          >
            <Coins className="w-3.5 h-3.5" />
            Supplies
          </button>
          <button
            type="button"
            onClick={() => setTab('heirlooms')}
            className={`px-3 py-1.5 text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
              tab === 'heirlooms'
                ? 'bg-[#261b0e] border-[#f59e0b] text-[#fde68a]'
                : 'bg-[#141824] border-[#262e45] text-[#9aa2b8] hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            PvE Heirlooms ({hud.ownedPveHeirlooms.length}/{PVE_HEIRLOOM_ORDER.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('unlocks')}
            className={`px-3 py-1.5 text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
              tab === 'unlocks'
                ? 'bg-[#241914] border-[#f97316] text-[#fed7aa]'
                : 'bg-[#141824] border-[#262e45] text-[#9aa2b8] hover:text-white'
            }`}
          >
            <Hammer className="w-3.5 h-3.5" />
            {activeChar.name} Unlocks
          </button>
          <button
            type="button"
            onClick={() => setTab('altar')}
            className={`px-3 py-1.5 text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
              tab === 'altar'
                ? 'bg-[#2a1219] border-[#ef4444] text-[#fca5a5]'
                : 'bg-[#141824] border-[#262e45] text-[#9aa2b8] hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            Sacrifice Altar
          </button>
        </div>

        {/* TAB 1: GOLD SUPPLIES + SHARD FORGE (Compact with Hold-for-Info) */}
        {tab === 'prep' && (
          <div className="space-y-4">
            <section className="space-y-2">
              <h3 className="text-xs font-bold tracking-widest text-[#facc15] uppercase">
                Gold Supplies
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {GOLD_PREP_RECIPES.map((rec) => {
                  const specialMaxed =
                    rec.specialItemId !== undefined &&
                    (hud.specialItemCounts[rec.specialItemId] ?? 0) >=
                      SPECIAL_ITEMS[rec.specialItemId].maxCharges;
                  const canAfford = hud.gold >= rec.goldCost && !specialMaxed;
                  return (
                    <HoldInfoTrigger
                      key={rec.id}
                      preferSide="top"
                      onClick={() => {
                        if (canAfford) onBuyGoldPrep(rec.id);
                      }}
                      info={{
                        title: rec.name,
                        subtitle: `Cost: ${rec.goldCost} Gold`,
                        accent: '#facc15',
                        description: rec.description,
                      }}
                    >
                      <div
                        className={`p-2.5 border flex items-center gap-2.5 transition-colors ${
                          specialMaxed
                            ? 'bg-[#0e111a] border-[#212738] opacity-55'
                            : canAfford
                              ? 'bg-[#171b2a] hover:bg-[#22283d] border-[#3a425e] hover:border-[#facc15] cursor-pointer'
                              : 'bg-[#10131d] border-[#212738] opacity-60'
                        }`}
                      >
                        <div className="w-8 h-8 shrink-0 bg-[#0f131e] border border-[#3b425c] flex items-center justify-center">
                          {rec.itemId ? (
                            <ItemIcon id={rec.itemId} className="w-4 h-4" />
                          ) : rec.specialItemId ? (
                            <SpecialItemIcon id={rec.specialItemId} className="w-4 h-4" />
                          ) : (
                            <Coins className="w-4 h-4 text-[#facc15]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-[#f3efe6] truncate">
                            {rec.name}
                          </div>
                          <div className="flex items-center justify-between text-[10px] font-mono mt-0.5">
                            <span className="text-[#8a93ab] tabular-nums">
                              {rec.itemId
                                ? `x${hud.itemCounts[rec.itemId]}`
                                : rec.specialItemId
                                  ? `${hud.specialItemCounts[rec.specialItemId] ?? 0}/${SPECIAL_ITEMS[rec.specialItemId].maxCharges}`
                                  : 'Prep'}
                            </span>
                            <span
                              className={`font-bold tabular-nums ${
                                specialMaxed
                                  ? 'text-[#687089]'
                                  : canAfford
                                    ? 'text-[#facc15]'
                                    : 'text-[#ef4444]'
                              }`}
                            >
                              {specialMaxed ? 'MAX' : `${rec.goldCost}g`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </HoldInfoTrigger>
                  );
                })}
              </div>
            </section>

            <section className="space-y-2">
              <h3 className="text-xs font-bold tracking-widest text-[#cbd5e1] uppercase">
                Shard Forge
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {CRAFT_RECIPES.filter(
                  (recipe) =>
                    recipe.category !== 'weapon' ||
                    !recipe.weaponId ||
                    canCharacterUseWeapon(hud.characterId, recipe.weaponId)
                ).map((recipe) => {
                  const alreadyOwnedWeapon =
                    recipe.category === 'weapon' &&
                    recipe.weaponId !== undefined &&
                    hud.unlockedWeapons.includes(recipe.weaponId);
                  const specialMaxed =
                    recipe.category === 'special_item' &&
                    recipe.specialItemId !== undefined &&
                    (hud.specialItemCounts[recipe.specialItemId] ?? 0) >=
                      SPECIAL_ITEMS[recipe.specialItemId].maxCharges;
                  const canAfford = hud.shards >= recipe.cost && !alreadyOwnedWeapon && !specialMaxed;
                  return (
                    <HoldInfoTrigger
                      key={recipe.id}
                      preferSide="top"
                      onClick={() => {
                        if (canAfford) onCraftRecipe(recipe.id);
                      }}
                      info={{
                        title: recipe.name,
                        subtitle: `Cost: ${recipe.cost} Shards`,
                        accent: '#ffd166',
                        description: recipe.description,
                      }}
                    >
                      <div
                        className={`p-2.5 border flex items-center gap-2 transition-colors ${
                          alreadyOwnedWeapon || specialMaxed
                            ? 'bg-[#0e111a] border-[#212738] opacity-55'
                            : canAfford
                              ? 'bg-[#161a28] hover:bg-[#1e2436] border-[#2e364f] hover:border-[#e5a93c] cursor-pointer'
                              : 'bg-[#11141e] border-[#212738] opacity-60'
                        }`}
                      >
                        <div className="w-7 h-7 shrink-0 bg-[#0f131e] border border-[#2f3750] flex items-center justify-center">
                          {recipe.itemId ? (
                            <ItemIcon id={recipe.itemId} className="w-4 h-4" />
                          ) : recipe.weaponId ? (
                            <WeaponIcon id={recipe.weaponId} className="w-4 h-4" />
                          ) : recipe.specialItemId ? (
                            <SpecialItemIcon id={recipe.specialItemId} className="w-4 h-4" />
                          ) : (
                            <Sparkles className="w-3.5 h-3.5 text-[#e5a93c]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-[#f3efe6] truncate">
                            {recipe.name}
                          </div>
                          <div className="font-mono text-[10px] text-[#ffd166] tabular-nums">
                            {alreadyOwnedWeapon ? 'OWNED' : specialMaxed ? 'MAX' : `${recipe.cost} Shards`}
                          </div>
                        </div>
                      </div>
                    </HoldInfoTrigger>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: PERSISTENT PVE HEIRLOOMS */}
        {tab === 'heirlooms' && (
          <div className="space-y-4">
            <div className="p-3 bg-[#1d160e] border border-[#6e4c1d] text-xs text-[#f5e3c6] flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="text-[#f59e0b]">PvE Heirlooms:</strong> Permanent legacy items saved across sessions for Solo &amp; Co-Op PvE. Equip up to 3 in Inventory [I].
              </span>
              <span className="font-mono text-[10px] text-[#7dd3fc] uppercase">
                Disabled in PvP (Pure Zero Start)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PVE_HEIRLOOM_ORDER.map((hid) => {
                const def = PVE_HEIRLOOMS[hid];
                const owned = hud.ownedPveHeirlooms.includes(hid);
                const canAfford =
                  !owned && hud.gold >= def.goldCost && hud.shards >= def.shardCost;
                return (
                  <HoldInfoTrigger
                    key={hid}
                    preferSide="top"
                    onClick={() => {
                      if (canAfford) onCraftPveHeirloom(hid);
                    }}
                    info={{
                      title: def.name,
                      subtitle: owned ? 'Owned · Equip in Inventory [I]' : `${def.goldCost}g + ${def.shardCost} Shards`,
                      accent: def.accent,
                      description: def.description,
                      footer: def.unlockHint,
                    }}
                  >
                    <div
                      className={`p-3 border flex items-center justify-between gap-3 transition-colors ${
                        owned
                          ? 'bg-[#131d19] border-[#2a5c45]'
                          : canAfford
                            ? 'bg-[#191620] hover:bg-[#231d2b] border-[#594225] hover:border-[#f59e0b] cursor-pointer'
                            : 'bg-[#10131d] border-[#23283c] opacity-65'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 shrink-0"
                            style={{ backgroundColor: def.accent }}
                          />
                          <span className="text-xs font-bold text-[#f3efe6] truncate">
                            {def.name}
                          </span>
                        </div>
                        <div
                          className="font-mono text-[10px] mt-1"
                          style={{ color: def.accent }}
                        >
                          {def.shortBonus}
                        </div>
                      </div>

                      <div className="shrink-0 text-right font-mono text-[10px] tabular-nums">
                        {owned ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#123023] border border-[#34d399]/60 text-[#34d399] font-bold">
                            <Check className="w-3 h-3" />
                            OWNED
                          </span>
                        ) : (
                          <div className="space-y-0.5">
                            <div className={hud.gold >= def.goldCost ? 'text-[#facc15]' : 'text-[#ef4444]'}>
                              {def.goldCost}g
                            </div>
                            <div className={hud.shards >= def.shardCost ? 'text-[#ffd166]' : 'text-[#ef4444]'}>
                              {def.shardCost} Shards
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </HoldInfoTrigger>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: PERMANENT HERO UNLOCKS */}
        {tab === 'unlocks' && (
          <div className="space-y-4">
            {/* Hero Skins */}
            <section className="space-y-2">
              <h3 className="text-xs font-bold tracking-widest text-[#e5a93c] uppercase flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" />
                <span>{activeChar.name} Skins</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {HERO_SKIN_ORDER.map((skinId) => {
                  const sDef = HERO_SKINS[skinId];
                  const unlocked = hud.unlockedSkins.includes(skinId);
                  const equipped = hud.skin === skinId;
                  const canAfford = !unlocked && hud.bossCores >= sDef.coreCost;
                  return (
                    <HoldInfoTrigger
                      key={skinId}
                      preferSide="top"
                      onClick={() => {
                        if (unlocked) onSelectSkin(skinId);
                        else if (canAfford) onUnlockForCurrentChar('skin', skinId, sDef.coreCost);
                      }}
                      info={{
                        title: sDef.name,
                        subtitle: unlocked ? 'Unlocked Skin' : `${sDef.coreCost} Boss Core`,
                        accent: sDef.accent,
                        description: sDef.description,
                      }}
                    >
                      <div
                        className={`p-2 border flex items-center justify-between gap-2 transition-colors ${
                          equipped
                            ? 'bg-[#211c12] border-[#facc15]'
                            : unlocked
                              ? 'bg-[#131d19] hover:bg-[#192822] border-[#2a5c45] cursor-pointer'
                              : canAfford
                                ? 'bg-[#171b2a] hover:bg-[#22283d] border-[#394263] hover:border-[#fb923c] cursor-pointer'
                                : 'bg-[#10131d] border-[#212738] opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            className="w-3 h-3 shrink-0 border border-white/60"
                            style={{ backgroundColor: sDef.accent }}
                          />
                          <span className="text-xs font-semibold text-[#f3efe6] truncate">
                            {sDef.name}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] font-bold shrink-0 text-[#fde68a]">
                          {equipped ? 'ON' : unlocked ? 'USE' : `${sDef.coreCost}C`}
                        </span>
                      </div>
                    </HoldInfoTrigger>
                  );
                })}
              </div>
            </section>

            {/* Exclusive Hero Weapons */}
            {heroWeapons.length > 0 && (
              <section className="space-y-2">
                <h3 className="text-xs font-bold tracking-widest text-[#cbd5e1] uppercase">
                  Hero Weapons (1 Core)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {heroWeapons.map((wId) => {
                    const w = WEAPONS[wId];
                    const owned = hud.charPermanentWeapons.includes(wId);
                    const canAfford = !owned && hud.bossCores >= 1;
                    return (
                      <HoldInfoTrigger
                        key={wId}
                        preferSide="top"
                        onClick={() => {
                          if (canAfford) onUnlockForCurrentChar('weapon', wId, 1);
                        }}
                        info={{
                          title: w.name,
                          subtitle: `[3] ${w.skillName}`,
                          accent: w.accent,
                          description: w.description,
                          footer: w.skillDescription,
                        }}
                      >
                        <div
                          className={`p-2 border flex items-center justify-between gap-2 transition-colors ${
                            owned
                              ? 'bg-[#131d19] border-[#2a5c45]'
                              : canAfford
                                ? 'bg-[#171b2a] hover:bg-[#22283d] border-[#394263] hover:border-[#e5a93c] cursor-pointer'
                                : 'bg-[#10131d] border-[#212738] opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <WeaponIcon id={wId} className="w-4 h-4 shrink-0" />
                            <span className="text-xs font-semibold text-[#f3efe6] truncate">
                              {w.shortName}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] font-bold text-[#34d399] shrink-0">
                            {owned ? 'OWNED' : '1 Core'}
                          </span>
                        </div>
                      </HoldInfoTrigger>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Permanent Spells & Specials */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-2">
                <h3 className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
                  Permanent Spells (1 Core)
                </h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {ABILITY_ORDER.map((abId) => {
                    const ab = ABILITIES[abId];
                    const owned = hud.charPermanentSpells.includes(abId);
                    const canAfford = !owned && hud.bossCores >= 1;
                    return (
                      <HoldInfoTrigger
                        key={abId}
                        preferSide="top"
                        onClick={() => {
                          if (canAfford) onUnlockForCurrentChar('spell', abId, 1);
                        }}
                        info={{
                          title: ab.name,
                          subtitle: `${ab.manaCost} MP · ${ab.cooldown}s CD${ab.forgeOnly ? ' · Forge Exclusive' : ''}`,
                          accent: ab.accent,
                          description: ab.description,
                        }}
                      >
                        <div
                          className={`p-2 border flex items-center justify-between gap-1.5 transition-colors ${
                            owned
                              ? 'bg-[#131d19] border-[#2a5c45]'
                              : canAfford
                                ? 'bg-[#161b29] hover:bg-[#20273b] border-[#313b57] hover:border-[#60a5fa] cursor-pointer'
                                : 'bg-[#10131d] border-[#212738] opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <AbilityIcon id={abId} className="w-3.5 h-3.5 shrink-0" />
                            <span className="text-[11px] font-semibold text-[#f3efe6] truncate">
                              {ab.shortName}
                            </span>
                          </div>
                          <span className="font-mono text-[9.5px] text-[#93c5fd] shrink-0">
                            {owned ? 'OK' : '1C'}
                          </span>
                        </div>
                      </HoldInfoTrigger>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold tracking-widest text-[#d8b4fe] uppercase">
                  Permanent Relics (1 Core)
                </h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {SPECIAL_ITEM_ORDER.map((spId) => {
                    const sp = SPECIAL_ITEMS[spId];
                    const owned = hud.unlockedSpecials.includes(spId);
                    const canAfford = !owned && hud.bossCores >= 1;
                    return (
                      <HoldInfoTrigger
                        key={spId}
                        preferSide="top"
                        onClick={() => {
                          if (canAfford) onUnlockForCurrentChar('special', spId, 1);
                        }}
                        info={{
                          title: sp.name,
                          subtitle: `Max ${sp.maxCharges} · ${sp.cooldown}s CD`,
                          accent: sp.accent,
                          description: sp.description,
                        }}
                      >
                        <div
                          className={`p-2 border flex items-center justify-between gap-1.5 transition-colors ${
                            owned
                              ? 'bg-[#131d19] border-[#2a5c45]'
                              : canAfford
                                ? 'bg-[#171429] hover:bg-[#231d3d] border-[#423266] hover:border-[#c084fc] cursor-pointer'
                                : 'bg-[#10131d] border-[#212738] opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <SpecialItemIcon id={spId} className="w-3.5 h-3.5 shrink-0" />
                            <span className="text-[11px] font-semibold text-[#f3efe6] truncate">
                              {sp.shortName}
                            </span>
                          </div>
                          <span className="font-mono text-[9.5px] text-[#d8b4fe] shrink-0">
                            {owned ? 'OK' : '1C'}
                          </span>
                        </div>
                      </HoldInfoTrigger>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: SACRIFICE ALTAR & PERMANENT ARTIFACTS */}
        {tab === 'altar' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {Object.values(SACRIFICE_ALTAR_OFFERINGS).map((off) => {
                const curLv = hud.runRelicLevels[off.stat] ?? 0;
                const permRank = hud.permAltarBonuses[off.stat] ?? 0;
                const ready = curLv >= off.levelsRequired && hud.bossCores >= off.coreCost;
                return (
                  <div
                    key={off.stat}
                    className={`p-2.5 border flex flex-col justify-between gap-2 ${
                      ready ? 'bg-[#22121a] border-[#ef4444]' : 'bg-[#121520] border-[#262c42]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#f3efe6]">{off.name}</span>
                        <span className="font-mono text-[10px] text-[#fde68a]">Rk {permRank}</span>
                      </div>
                      <p className="text-[10px] text-[#cbd5e1] mt-0.5">{off.bonusLabel}</p>
                      <div className="flex items-center justify-between text-[10px] font-mono mt-1">
                        <span className={curLv >= off.levelsRequired ? 'text-[#34d399]' : 'text-[#9aa2b8]'}>
                          {curLv}/{off.levelsRequired} Lv
                        </span>
                        <span className={hud.bossCores >= off.coreCost ? 'text-[#ff6b8b]' : 'text-[#ef4444]'}>
                          {off.coreCost} Cores
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!ready}
                      onClick={() => onSacrificeRelicAltar(off.stat)}
                      className={`w-full py-1 text-[11px] font-semibold border transition-colors cursor-pointer ${
                        ready
                          ? 'bg-[#991b2e] hover:bg-[#b52238] border-[#ef4444] text-white'
                          : 'bg-[#161a26] border-[#262d42] text-[#687089] cursor-not-allowed'
                      }`}
                    >
                      {ready ? 'Sacrifice' : 'Locked'}
                    </button>
                  </div>
                );
              })}
            </div>

            <section className="space-y-2 pt-2 border-t border-[#23293d]">
              <h3 className="text-xs font-bold tracking-widest text-[#e5a93c] uppercase">
                Permanent Artifacts ({hud.ownedArtifacts.length}/{ARTIFACT_ORDER.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {regularArtifacts.map((artId) => {
                  const art = ARTIFACTS[artId];
                  const owned = hud.ownedArtifacts.includes(artId);
                  const canAfford = !owned && hud.bossCores >= art.coreCost && hud.shards >= art.shardCost;
                  return (
                    <HoldInfoTrigger
                      key={art.id}
                      preferSide="top"
                      onClick={() => {
                        if (canAfford) onCraftArtifact(art.id);
                      }}
                      info={{
                        title: art.name,
                        subtitle: owned ? 'Owned' : `${art.coreCost} Cores + ${art.shardCost} Shards`,
                        accent: art.accent,
                        description: art.description,
                      }}
                    >
                      <div
                        className={`p-2.5 border flex items-center justify-between gap-2 transition-colors ${
                          owned
                            ? 'bg-[#131d19] border-[#2a5c45]'
                            : canAfford
                              ? 'bg-[#171b2a] hover:bg-[#20263a] border-[#394263] hover:border-[#e5a93c] cursor-pointer'
                              : 'bg-[#10131d] border-[#212738] opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {owned ? (
                            <Check className="w-3.5 h-3.5 text-[#34d399] shrink-0" />
                          ) : (
                            <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: art.accent }} />
                          )}
                          <span className="text-xs font-semibold text-[#f3efe6] truncate">
                            {art.name}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] shrink-0 text-[#ffd166]">
                          {owned ? 'OWNED' : `${art.coreCost}C + ${art.shardCost}S`}
                        </span>
                      </div>
                    </HoldInfoTrigger>
                  );
                })}
                {sacrificeArtifacts.map((artId) => {
                  const art = ARTIFACTS[artId];
                  const owned = hud.ownedArtifacts.includes(artId);
                  const eligible = !owned && canSacrifice(artId);
                  return (
                    <HoldInfoTrigger
                      key={art.id}
                      preferSide="top"
                      info={{
                        title: art.name,
                        subtitle: 'Blood Sacrifice Artifact',
                        accent: art.accent,
                        description: art.description,
                        footer: art.sacrificeLabel,
                      }}
                    >
                      <div className="p-2.5 border bg-[#16111a] border-[#452130] space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#f3efe6]">{art.name}</span>
                          <span className="font-mono text-[10px] text-[#ff6b8b]">
                            {owned ? 'BOUND' : `${art.coreCost} Core`}
                          </span>
                        </div>
                        {!owned && art.sacrificeType === 'spell' && hud.unlockedAbilities.length >= 2 && (
                          <div className="flex flex-wrap gap-1">
                            {hud.unlockedAbilities.map((abId) => (
                              <button
                                key={abId}
                                type="button"
                                onClick={() => setSelectedSacrificeSpell(abId)}
                                className={`px-1.5 py-0.5 border text-[9px] cursor-pointer ${
                                  effectiveSacrificeSpell === abId
                                    ? 'border-[#ef4444] text-white bg-[#2e1620]'
                                    : 'border-[#2b3248] text-[#9aa2b8]'
                                }`}
                              >
                                {ABILITIES[abId].shortName}
                              </button>
                            ))}
                          </div>
                        )}
                        {!owned && (
                          <button
                            type="button"
                            disabled={!eligible}
                            onClick={() =>
                              onSacrificeArtifact(
                                art.id,
                                art.sacrificeType === 'spell' ? effectiveSacrificeSpell : undefined
                              )
                            }
                            className={`w-full py-1 text-[11px] font-semibold border cursor-pointer ${
                              eligible
                                ? 'bg-[#991b2e] border-[#ef4444] text-white'
                                : 'bg-[#151824] border-[#262b3d] text-[#687089] cursor-not-allowed'
                            }`}
                          >
                            {eligible ? 'Perform Sacrifice' : 'Requirements Not Met'}
                          </button>
                        )}
                      </div>
                    </HoldInfoTrigger>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-[#23293d] text-xs text-[#8a93ab]">
          <span>Hold any card for full stats · PvE Heirlooms disabled in PvP</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1b2030] hover:bg-[#252c42] border border-[#343e59] text-[#e8e4dc] font-medium cursor-pointer"
          >
            Back to Camp (Esc)
          </button>
        </div>
      </div>
    </div>
  );
}

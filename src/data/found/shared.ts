// Parts that several Found it lists share: sources, short forms, and the gem sets for weapons a build doesn't normally hold.
// Gem levels and attribute needs are not typed here: they come from the preview cards.
import type { ItemPlan, Source, WeaponTier } from '../../lib/types.ts';

export const DATA: Source = ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/cce19dd/src/Data', 'Path of Building data'];
export const WEAPONS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/best-leveling-weapons/', 'Leveling weapons, 17 Dec'];
export const WARRIOR: Source = ['https://conquestcapped.com/guides/path-of-exile-2/warrior-leveling/', 'Warrior leveling, 12 Dec'];
export const TITAN: Source = ['https://maxroll.gg/poe2/build-guides/boneshatter-titan-leveling-guide', 'Boneshatter leveling, 16 Dec'];
export const SPEAR: Source = ['https://maxroll.gg/poe2/build-guides/spear-huntress-leveling-guide', 'Spear leveling, 16 Dec'];
export const BOW: Source = ['https://maxroll.gg/poe2/build-guides/lightning-arrow-deadeye-leveling-build-guide', 'Lightning Arrow leveling, 18 Dec'];
export const CROSSBOW: Source = ['https://maxroll.gg/poe2/build-guides/grenade-mercenary-leveling-guide', 'Grenade leveling, 18 Dec'];
export const DAGGER: Source = ['https://maxroll.gg/poe2/build-guides/the-dagger-shadow-leveling-guide', 'Dagger leveling, 21 Dec'];
export const MONK_GUIDE: Source = ['https://maxroll.gg/poe2/build-guides/poisonburst-arrow-acolyte-of-chayula-build-guide', 'Monk guide'];
export const DUEL_GUIDE: Source = ['https://maxroll.gg/poe2/build-guides/eviscerate-master-at-arms-build-guide', 'Duelist guide, 21 Dec'];

/** A kind that isn't worth a gem. */
export const skip = (type: string, call: string, why: string): ItemPlan => ({ type, verdict: 'no', call, why, tiers: [], sources: [DATA] });

/** A unique to wear up to a level. Which one to wear when is our own call, from its stats. */
export const wear = (name: string, level: number, call: string, why: string) => ({ name, verdict: 'until' as const, level, call, why, derived: 'how long to wear it, from its stats.', sources: [DATA] });
export const never = (name: string, why: string) => ({ name, verdict: 'no' as const, call: 'Don’t wear it. Disenchant it.', why, sources: [DATA] });

export const CRY = { s: 'Infernal Cry', sup: ['Raging Cry', 'Tireless'], why: 'Keep it from your build.' };
export const ASH = { s: 'Herald of Ash', sup: [], why: 'Keep it from your build. Cut it from an uncut spirit gem.' };
export type Slots = WeaponTier['slots'];
/** The crossbow and spear sets. `own` are gems of the build itself that still work. */
export const crossbow = (own: Slots): Omit<WeaponTier, 'from' | 'to'> => ({
  slots: [
    { s: 'Fragmentation Rounds', sup: ['Rapid Attacks I'], why: 'Your main shot. It bursts frozen enemies.' },
    { s: 'Permafrost Bolts', sup: ['Ice Bite I'], why: 'Freezes the target for Fragmentation Rounds.' },
    { s: 'Explosive Grenade', sup: ['Elemental Armament I', 'Fire Attunement'], why: 'Clears packs. Throw it whenever it is ready.' },
    ...own,
  ],
  packs: [['Explosive Grenade'], ['Fragmentation Rounds']],
  bosses: [['Explosive Grenade', 'when ready'], ['Permafrost Bolts', 'until frozen'], ['Fragmentation Rounds'], ['Repeat']],
});
export const spear = (own: Slots): Omit<WeaponTier, 'from' | 'to'> => ({
  slots: [
    { s: 'Whirling Slash', sup: ['Rapid Attacks I', 'Pursuit I'], why: 'Your main attack on packs.' },
    { s: 'Rake', sup: ['Rapid Attacks I', 'Pursuit I'], why: 'Dash in and make them bleed.' },
    { s: 'Explosive Spear', sup: ['Overabundance I', 'Elemental Armament I'], why: 'Throw it at bosses. It explodes where it lands.' },
    ...own,
  ],
  packs: [['Whirling Slash'], ['Rake']],
  bosses: [['Explosive Spear'], ...(own.includes(CRY) ? [['Infernal Cry'] as [string]] : []), ['Rake'], ['Repeat']],
});
/** Boneshatter with a mace. */
export const boneshatter = (from: number, to: number): WeaponTier => ({
  from, to,
  slots: [
    { s: 'Boneshatter', sup: ['Impact Shockwave', 'Magnified Area I'], why: 'Hit an enemy that is Primed for Stun and it blows up the pack around it.' },
    { s: 'Rolling Slam', sup: ['Brink I', 'Rapid Attacks I'], why: 'Builds up the stun without finishing it, so Boneshatter gets the explosion.' },
    { s: 'Shockwave Totem', sup: ['Overabundance I', 'Execute I'], why: 'Fights beside you on bosses.' },
    CRY,
    ASH,
  ],
  packs: [['Rolling Slam'], ['Boneshatter']],
  bosses: [['Shockwave Totem'], ['Infernal Cry'], ['Rolling Slam', 'until Primed for Stun'], ['Boneshatter'], ['Repeat']],
});

/** The dagger set, which keeps the poison. */
export const viper = (from: number, to: number): WeaponTier => ({
  from, to,
  slots: [
    { s: 'Viper Strike', sup: ['Vampirism', 'Concentrated Area'], why: 'Your main attack. It poisons.' },
    { s: 'Ethereal Knives', sup: ['Brutality I'], why: 'Throw it at packs before you go in.' },
    { s: 'Shroud', sup: ['Rapid Attacks I', 'Conceal'], why: 'Keep it from your build.' },
  ],
  packs: [['Ethereal Knives'], ['Viper Strike']],
  bosses: [['Shroud'], ['Viper Strike', 'out of stealth'], ['Plague Bearer', 'when full'], ['Repeat']],
});

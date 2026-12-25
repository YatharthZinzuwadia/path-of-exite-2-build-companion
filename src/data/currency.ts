import type { PreviewCard } from '../lib/types.ts';

/** Where the effects below come from (game version 1.0, 12 Dec 2026). */
export const CURRENCY_SOURCE = 'https://conquestcapped.com/guides/path-of-exile-2/currency-list/';

const orb = (name: string, text: string): [string, PreviewCard] => [name, { kind: 'currency', name, type: 'Currency', text }];
const sockets = (size: string, count: number) => orb(`${size} Jeweller's Orb`, `Sets a skill gem to have ${count} support gem sockets.`);

/** Crafting currency the guides mention. */
export const CURRENCY: Record<string, PreviewCard> = Object.fromEntries([
  orb('Orb of Transmutation', 'Upgrades a normal item to a magic item with 1 modifier.'),
  orb('Orb of Augmentation', 'Adds a new random modifier to a magic item.'),
  orb('Regal Orb', 'Upgrades a magic item to a rare item, adding 1 modifier.'),
  orb('Exalted Orb', 'Adds a new random modifier to a rare item.'),
  orb('Divine Orb', 'Rerolls the numbers of the modifiers on an item.'),
  orb('Orb of Annulment', 'Removes a random modifier from an item.'),
  orb('Fracturing Orb', 'Locks a random modifier in place on a rare item with at least 4 modifiers that can be fractured.'),
  orb('Vaal Orb', 'Changes an item unpredictably and corrupts it.'),
  orb("Artificer's Orb", 'Adds an augment socket to a martial weapon, wand, staff or armour.'),
  sockets('Lesser', 3), sockets('Greater', 4), sockets('Perfect', 5),
]);

/** Short names used only in the crafting and loot texts, where "Vaal" can't mean anything else. */
export const CURRENCY_SHORT: Record<string, string> = {
  Transmute: 'Orb of Transmutation', Augment: 'Orb of Augmentation', Regal: 'Regal Orb', Exalt: 'Exalted Orb', Exalts: 'Exalted Orb',
  Divine: 'Divine Orb', Annulment: 'Orb of Annulment', Fracturing: 'Fracturing Orb', Vaal: 'Vaal Orb',
  Thawing: 'Essence of Thawing', Grounding: 'Essence of Grounding',
};

// What to do with everything you pick up: spares, missing items, orbs, and what to sell, salvage or keep.
// One order per situation, never a choice. Every row needs a source for game version 1.0 or later.
import type { ActId, Advice, Source } from '../lib/types.ts';
import { NPCS } from './where.ts';

const ACT2: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-2/', 'Act 2 guide, 12 Dec'];
const ACT3: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-3/', 'Act 3 guide, Dec 2026'];
const TIPS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/tips-and-tricks/', 'Tips, 11 Dec'];

/** The same three steps in every act; only the trader changes. */
const missingGem = (trader: string): Advice => ({
  what: 'A gem', source: NPCS, text: [
    'Collect the free gems of this act first.',
    'Take a cut gem you don’t use to The Hooded One in town. He turns it back into an uncut gem for gold. It must be the same type, and the same level or higher.',
    `Buy the uncut gem from ${trader}, at the Currency Exchange.`,
  ],
});

/** {main} becomes the build's main skill, {gems} its gems in the order to raise them. */
export const SPARE: Partial<Record<ActId, Advice[]>> = {};
export const MISSING: Partial<Record<ActId, Advice[]>> = {
  act1: [
    missingGem('Finn'),
    { what: 'A better weapon', text: ['Check Renly at levels 5, 10 and 15.', 'Nothing better? Sell your spare rares and gamble for your weapon type at Finn.'], source: TIPS },
    { what: 'Flasks', text: 'Loot the cauldron in the Witch Hut (The Grelwood) for a free life and mana flask.', source: TIPS },
    { what: 'A ring', text: 'Take the free ring at the Ancient Ruins grave site in the Cemetery of the Eternals.', source: TIPS },
    { what: 'A rune', text: 'Open the chest next to Renly’s tools in Ogham Village. Swap the Blank Rune with Renly in town.', source: TIPS },
  ],
  act2: [
    missingGem('Risu'),
    { what: 'A better weapon', text: ['Check Shambrin after every level-up.', 'Nothing better? Sell your spare rares and gamble for your weapon type at Risu.'], source: ACT2 },
    { what: 'A ring', text: 'Clear the Elemental Offering room before the boss in the Buried Shrines. Take the ring for your lowest resistance.', source: ACT2 },
    { what: 'An amulet', text: 'Survive the ambush at the abandoned shrine in Keth.', source: ACT2 },
    { what: 'A jewel', text: 'Kill the rare beetle in the long hallway of The Lost City (Ninth Treasure of Keth).', source: ACT2 },
    { what: 'A rune', text: 'Loot the Titan’s Sword in The Titan Grotto.', source: ACT2 },
    { what: 'An Artificer’s Orb', text: 'Open the Faridun War Cache after a bridge in the Mawdun Quarry. A second one lies with The Unremembered, a skeleton at the edge of Deshar.', source: ACT2 },
    { what: 'The Salvage Bench', text: 'Missed Renly’s tools in Act 1? Get them in the Mawdun Quarry.', source: ACT2 },
  ],
  act3: [
    missingGem('Alva'),
    { what: 'A better weapon', text: ['Loot the rare weapon in Narag’s Hut (The Matlan Waterways), past the arch of hanging skulls.', 'Check Sebastian Carroway in the Infested Barrens after every level-up.', 'Nothing better? Sell your spare rares and gamble for your weapon type at Alva.'], source: ACT3 },
    { what: 'A Lesser Jeweller’s Orb', text: 'Kill Garkam and Ranbu at the Orok Campfire in the Sandswept Marsh, then open the basket.', source: ACT3 },
    { what: 'Gloves', text: 'Open the chest in the Troubled Camp in the Jungle Ruins. They are rare.', source: ACT3 },
    { what: 'Boots', text: 'Open the chest in the Troubled Camp in the Infested Barrens. They are rare.', source: ACT3 },
    { what: 'Body armour', text: 'Clear the Ravaged Camp in the Chimeral Wetlands.', source: ACT3 },
    { what: 'A belt', text: 'Find the Ravaged Corpse in The Matlan Waterways and take it to Servi.', source: ACT3 },
    { what: 'A ring', text: 'Loot the Hanging Tree in the Sandswept Marsh.', source: ACT3 },
    { what: 'An amulet', text: 'Search the Toxic Bloom flower field in the Chimeral Wetlands.', source: ACT3 },
    { what: 'A charm', text: 'Bring Ignagduk’s Ghastly Spear from The Azak Bog to Servi.', source: ACT3 },
  ],
};

/** How to use each orb. */
export const ORBS: Advice[] = [];

/** What to do with each kind of loot. */
export const SORT: Advice[] = [];

// What to do with everything you pick up: spares, missing items, orbs, and what to sell, salvage or keep.
// One order per situation, never a choice. Every row needs a source for game version 1.0 or later.
import type { ActId, Advice, Source } from '../lib/types.ts';
import { NPCS, SUPPLIES as SUPPLY_LIST } from './where.ts';

const ACT2: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-2/', 'Act 2 guide, 12 Dec'];
const ACT3: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-3/', 'Act 3 guide, Dec 2026'];
const ACT4: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-4/', 'Act 4 guide, Dec 2026'];
const LEVELING: Source = ['https://maxroll.gg/poe2/getting-started/comprehensive-league-start-leveling-guide', 'Leveling guide, 11 Dec'];
const CAMPAIGN: Source = ['https://maxroll.gg/poe2/getting-started/path-of-exile-2-campaign-guide', 'Campaign guide, 12 Dec'];
const SKILLS: Source = ['https://maxroll.gg/poe2/resources/skills-in-path-of-exile-2', 'Skill guide, 14 Dec'];
const SALVAGE: Source = ['https://games.gg/path-of-exile-2/guides/path-of-exile-2-salvage-bench-how-to-salvage-and-disenchant-items/', 'Salvage guide, 23 Dec'];
const BONES: Source = ['https://conquestcapped.com/guides/path-of-exile-2/abyssal-bones/', 'Abyss bones guide, 12 Dec'];
const CURRENCIES: Source = ['https://maxroll.gg/poe2/resources/currency-guide', 'Currency guide, 11 Dec'];
const FORGE: Source = ['https://allthings.how/path-of-exile-2-reforging-bench/', 'Reforging guide, 21 Dec'];
const FORGEMARKS: Source = ['https://outputlag.com/guides/path-of-exile-2-forgemarks-crimson-copper-iron-reforging/', 'Forge metals guide, 16 Dec'];
const BENCH: Source = ['https://maxroll.gg/poe2/resources/reforging-bench-guide', 'Bench guide, 11 Dec'];
const RUNEFORGE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/runeforging/', 'Runeforging guide, 23 Dec'];
const DUEL_PLAN: Source = ['https://maxroll.gg/poe2/planner/jr1ndh02', 'Duelist planner, 21 Dec'];
const MONK_PLAN: Source = ['https://maxroll.gg/poe2/planner/w675g80h', 'Monk planner, 24 Dec'];
const DRUID: Source = ['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide', 'Druid guide, 17 Dec'];
const POB: Source = ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/cce19dd/src/Data', 'Path of Building data'];
const ACT5: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-5/', 'Act 5 guide, 12 Dec'];
const ACT6: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-6/', 'Act 6 guide, 12 Dec'];
const guide = (page: string, name: string): Source => [`https://conquestcapped.com/guides/path-of-exile-2/${page}/`, name];
const ENDGAME = guide('endgame', 'Endgame guide, 12 Dec');
const ASCENDANCY = guide('ascendancy-points-guide', 'Ascendancy guide, 10 Dec');
const ANOINT = guide('anoint', 'Anoint guide, 17 Dec');
const WAYSTONES = guide('waystone-crafting', 'Waystone guide, 12 Dec');
const ORB_GUIDE = guide('currency-guide', 'Currency guide, 10 Dec');
const DESECRATION = guide('desecration-crafting', 'Desecration guide, 12 Dec');
const TRADE = guide('poe-2-currency-trading', 'Trading guide, 13 Dec');
const PRICES: Source = ['https://poe.ninja/poe2/economy/conquerorsofwraeclast', 'Prices on 25 Dec'];
const TIPS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/tips-and-tricks/', 'Tips, 11 Dec'];

/** The same three steps in every act; only the trader changes. */
const missingGem = (trader: string, free = true): Advice => ({
  what: 'A gem', source: NPCS, text: [
    ...(free ? ['Collect the free gems of this act first.'] : []),
    'Take a cut gem you don’t use to The Hooded One in town. He turns it back into an uncut gem for gold. It must be the same type, and the same level or higher. Never give him a gem with added sockets: they are lost.',
    `Buy the uncut gem from ${trader}, at the Currency Exchange.`,
  ],
});

/** What to do with leftovers. */
export const SPARE: Partial<Record<ActId, Advice[]>> = {
  act1: [
    { build: 'duel', what: 'Uncut Skill Gem', text: 'Raise Bloodied Blade, then Charged Slash. A + on the gem means you can. No +? Keep the gem until you have the level.', source: SKILLS },
    { build: 'monk', what: 'Uncut Skill Gem', text: 'Raise Poisonburst Arrow, then Toxic Growth, then Vine Arrow. A + on the gem means you can. No +? Keep the gem until you have the level.', source: SKILLS },
    { build: 'druid', what: 'Uncut Skill Gem', text: 'Raise Entangle, then Contagion. A + on the gem means you can. No +? Keep the gem until you have the level.', source: SKILLS },
    { build: 'duel', what: 'Uncut Spirit Gem', text: 'Raise Herald of Ash. Don’t cut a second spirit skill: Act 1 gives Spirit for one.', source: SKILLS },
    { build: 'monk', what: 'Uncut Spirit Gem', text: 'Raise Plague Bearer. Don’t cut a second spirit skill: Act 1 gives Spirit for one.', source: SKILLS },
    { build: 'druid', what: 'Uncut Spirit Gem', text: 'Raise Ravenous Swarm. Don’t cut a second spirit skill.', source: SKILLS },
    { what: 'Uncut Support Gem', text: 'Keep it. You use level 1 supports again later.', source: SKILLS },
    { what: 'Orbs', text: 'Use Transmute and Augment on the next item that fits. Keep every other orb.', source: LEVELING },
    { what: 'Gold', text: ['Buy a better weapon: check Renly at levels 5, 10 and 15.', 'Buy Greater flasks from Una at level 10.', 'Buy boots with movement speed.'], source: LEVELING },
    { build: 'druid', what: 'Gold', text: ['Buy a two-handed mace with more damage from Renly at levels 5 and 10.', 'Buy Greater flasks from Una at level 10.', 'Buy boots with movement speed.', 'Level 14: buy a staff with spell damage from Una.'], source: DRUID },
  ],
  act2: [
    { build: 'duel', what: 'Uncut Skill Gem', text: 'Raise Bloodied Blade, then Charged Slash.', source: SKILLS },
    { build: 'monk', what: 'Uncut Skill Gem', text: 'Raise Poisonburst Arrow, then Toxic Growth, then Vine Arrow.', source: SKILLS },
    { build: 'duel', what: 'Uncut Spirit Gem', text: 'Raise Herald of Ash.', source: SKILLS },
    { build: 'monk', what: 'Uncut Spirit Gem', text: 'Raise Herald of Plague. Not cut yet? Raise Plague Bearer.', source: SKILLS },
    { what: 'Orbs', text: 'Use Transmute, Augment and Regal on the next item that fits. Keep every Exalt.', source: LEVELING },
    { build: 'duel', what: 'Gold', text: ['Flasks: Grand at level 16, Giant at 23, Colossal at 30.', 'Boots with 15% movement speed.', 'A better weapon.', 'Level 23: a belt with a charm slot.'], source: LEVELING },
    { build: 'monk', what: 'Gold', text: ['Flasks: Grand at level 16, Giant at 23, Colossal at 30.', 'Boots with 15% movement speed.', 'A better weapon.', 'Level 23: a belt with a charm slot.', 'Level 30: a Solar Amulet, for Spirit.'], source: LEVELING },
  ],
  act3: [
    { build: 'duel', what: 'Uncut Skill Gem', text: ['Below level 11: raise Bloodied Blade.', 'Level 11 or higher: keep it for Eviscerate.', 'Eviscerate is cut? Raise Eviscerate, then Infernal Cry.'], source: SKILLS },
    { build: 'monk', what: 'Uncut Skill Gem', text: 'Raise Poisonburst Arrow, then Toxic Growth, then Vine Arrow.', source: SKILLS },
    { build: 'duel', what: 'Uncut Spirit Gem', text: 'Raise Herald of Ash, then War Banner.', source: SKILLS },
    { build: 'monk', what: 'Uncut Spirit Gem', text: 'Raise Herald of Plague, then Plague Bearer.', source: SKILLS },
    { build: 'duel', what: 'Gold', text: ['Hold 8,437 for the refund at level 41, and 3,892 for the one at level 47.', 'Level 33: boots with 20% movement speed.', 'Level 40: Gargantuan flasks.', 'A better weapon.'], source: LEVELING },
    { build: 'monk', what: 'Gold', text: ['Level 33: boots with 20% movement speed.', 'Level 40: Gargantuan flasks.', 'A better weapon.'], source: LEVELING },
  ],
  act4: [
    { build: 'duel', what: 'Uncut Skill Gem', text: 'Raise Eviscerate. Keep the level 13 gem from Tujen for Sandblast at level 52.', source: SKILLS },
    { build: 'monk', what: 'Uncut Skill Gem', text: 'Raise Poisonburst Arrow.', source: SKILLS },
    { build: 'duel', what: 'Uncut Spirit Gem', text: 'Raise Herald of Ash, then War Banner.', source: SKILLS },
    { build: 'monk', what: 'Uncut Spirit Gem', text: 'Raise Herald of Plague, then Plague Bearer.', source: SKILLS },
    { build: 'duel', what: 'Gold', text: ['Hold 3,892 for the refund at level 47.', 'Level 46: boots with 25% movement speed.', 'Level 50: Transcendent flasks.', 'A better weapon.'], source: LEVELING },
    { build: 'monk', what: 'Gold', text: ['Save up 15,500 for the refund at level 60.', 'Level 46: boots with 25% movement speed.', 'Level 50: Transcendent flasks.', 'A better weapon.'], source: LEVELING },
  ],
  act5: [
    { build: 'duel', what: 'Uncut Skill Gem', text: 'Cut Sandblast from the first one of level 13 or higher. Then raise Eviscerate.', source: SKILLS },
    { build: 'monk', what: 'Uncut Skill Gem', text: 'Raise Poisonburst Arrow, then Toxic Growth.', source: SKILLS },
    { build: 'monk', what: 'Gold', text: 'Have 15,500 ready for the refund at level 60.', source: LEVELING },
  ],
  act6: [
    { what: 'Uncut gems', text: 'Keep them for the new gems at level 65.', source: SKILLS },
    { what: 'Gnawed bones', text: 'Use every one now. They stop working above item level 64.', source: BONES },
    { what: 'Essence crystals in the Domain of the Beast', text: 'Use them on your gear before the last fight.', source: ACT6 },
    { what: 'Strongboxes in the Nexus of Nightmare', text: 'Open them after the Beast is dead.', source: ACT6 },
  ],
  maps: [
    { build: 'duel', what: 'Uncut Skill Gem', text: ['Cut Slicing Winds and Rending Dash if you miss them.', 'Raise Eviscerate, Sandblast, Slicing Winds, then Infernal Cry. Leave Engage low.', 'Sell the rest at the Currency Exchange.'], source: SKILLS },
    { build: 'monk', what: 'Uncut Skill Gem', text: ['Raise Poisonburst Arrow, Toxic Growth, Vine Arrow, then Gas Arrow.', 'Sell the rest at the Currency Exchange.'], source: SKILLS },
    { build: 'duel', what: 'Uncut Spirit Gem', text: ['Cut War Banner, Scavenged Plating and Overwhelming Presence if you miss them.', 'Raise War Banner, then Scavenged Plating.', 'Sell the rest.'], source: SKILLS },
    { build: 'monk', what: 'Uncut Spirit Gem', text: ['Cut Ghost Dance if you miss it.', 'Raise Herald of Plague, Plague Bearer, then Wind Dancer.', 'Sell the rest.'], source: SKILLS },
    { what: 'Uncut Support Gem', text: 'Cut the supports you miss on the Skills tab. Sell the rest.', source: TRADE },
    { what: 'Waystones', text: ['Tier 1 to 5: use Transmute. Add an Orb of Alchemy when you have a spare.', 'Tier 6 to 13: use an Orb of Alchemy on every one.', 'Tier 14 and 15: add Exalts up to 5 modifiers. Stop there: a sixth takes away your revive.', 'Too many of one tier? Combine 3 into 1 of the next tier. Never mix magic and rare ones.'], source: WAYSTONES },
    { what: 'Jewels', text: 'Combine 1 Ruby, 1 Sapphire and 1 Emerald into a Diamond at the Forgemaster’s Bench. Combine any other 3 of one kind and rarity into a new one.', source: BENCH },
    { what: 'Charms, flasks, relics', text: 'Combine 3 of the same base and rarity into a new one.', source: BENCH },
    { build: 'duel', what: 'Gold', text: ['Pay the fees of the Currency Exchange and the trade site.', 'Buy Waystones from Doryani when you run out.', 'Gamble at Alva only for a slot with no rare item.'], source: ENDGAME },
    { build: 'monk', what: 'Gold', text: ['Hold 127,025 before the tree change at level 90.', 'Pay the fees of the Currency Exchange and the trade site.', 'Buy Waystones from Doryani when you run out.', 'Gamble at Alva only for a slot with no rare item.'], source: ENDGAME },
  ],
};

/** What to do with the guaranteed league supplies of each area. */
export const SUPPLIES: Partial<Record<ActId, Advice[]>> = {
  act1: [
    { what: 'Mud Burrow · Orb of Augmentation', text: 'Use it on boots with movement speed. None? Use it on your magic weapon.', source: SUPPLY_LIST },
    { what: 'The Grelwood · Orb of Transmutation', text: 'Use it on a better white weapon. None? Use it on white boots.', source: SUPPLY_LIST },
    { what: 'The Red Vale · Uncut Skill Gem (level 2)', text: 'Raise your main attack.', source: SUPPLY_LIST },
    { build: 'duel', what: 'The Grim Tangle · Uncut Skill Gem (level 3)', text: 'Cut Infernal Cry at level 6.', source: SUPPLY_LIST },
    { build: 'monk', what: 'The Grim Tangle · Uncut Skill Gem (level 3)', text: 'Cut Vine Arrow at level 6.', source: SUPPLY_LIST },
    { build: 'druid', what: 'The Grim Tangle · Uncut Skill Gem (level 3)', text: 'Raise Entangle at level 6.', source: SUPPLY_LIST },
    { what: 'Cemetery of the Eternals · Regal Orb', text: 'Use it on a magic weapon with two good modifiers. None? Keep it.', source: SUPPLY_LIST },
    { what: 'Tomb of the Consort · Amulet', text: 'Wear it if it is better. If not, sell it to Renly.', source: SUPPLY_LIST },
    { what: 'Mausoleum of the Praetor · Lesser Rune', text: 'Iron goes in your weapon. Any other goes in armour.', source: SUPPLY_LIST },
    { what: 'Hunting Grounds · Exalted Orb', text: 'Keep it.', source: SUPPLY_LIST },
    { what: 'Freythorn · Uncut Support Gem (level 1)', text: 'Cut the next support on your list.', source: SUPPLY_LIST },
    { what: 'Ogham Farmlands · Uncut Skill Gem (level 4)', text: 'Raise your main attack at level 10.', source: SUPPLY_LIST },
    { what: 'Ogham Village · Artificer’s Orb', text: 'Use it on your weapon.', source: SUPPLY_LIST },
    { what: 'The Manor Ramparts · Uncut Skill Gem (level 5)', text: 'Raise your main attack at level 14.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Ogham Manor · Orb of Alchemy', text: 'Keep it for a white Rippled Longsword at level 16.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Ogham Manor · Orb of Alchemy', text: 'Keep it for a white Recurve Bow at level 16. Have Splinterheart already? Keep the orb.', source: SUPPLY_LIST },
    { build: 'druid', what: 'Mausoleum of the Praetor · Lesser Rune', text: 'Iron: keep it for your staff at level 14. Any other goes in armour.', source: SUPPLY_LIST },
    { build: 'druid', what: 'Ogham Village · Artificer’s Orb', text: 'Use it on your staff. No staff yet? Keep it until level 14.', source: SUPPLY_LIST },
    { build: 'druid', what: 'Ogham Manor · Orb of Alchemy', text: 'Use it on a white staff. Wear it if it has more spell damage.', source: SUPPLY_LIST },
  ],
  act2: [
    { what: 'Vastiri Outskirts, The Halani Gates, The Bone Pits · Exalted Orb', text: 'Keep all three.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Mawdun Quarry · Uncut Spirit Gem (level 5)', text: 'Raise Herald of Ash.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Mawdun Quarry · Uncut Spirit Gem (level 5)', text: 'Raise Plague Bearer.', source: SUPPLY_LIST },
    { what: 'Mawdun Mine · Uncut Support Gem (level 2)', text: 'Cut the next support on your list.', source: SUPPLY_LIST },
    { what: 'Traitor’s Passage · Artificer’s Orb', text: 'Use it on your weapon until it has 2 sockets, then on body armour.', source: SUPPLY_LIST },
    { what: 'Mastodon Badlands · Regal Orb', text: 'Use it on a magic weapon with two good modifiers. None? Keep it.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Keth, The Spires of Deshar · Gemcutter’s Prism', text: 'Keep both for Eviscerate at level 41.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Keth, The Spires of Deshar · Gemcutter’s Prism', text: 'Use both on Poisonburst Arrow.', source: SUPPLY_LIST },
    { what: 'The Lost City · Orb of Alchemy', text: 'Use it on a white weapon of the newest base you can wear.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Buried Shrines · Lesser Jeweller’s Orb', text: 'Use it on Charged Slash, then put Volt in the third socket.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Buried Shrines · Lesser Jeweller’s Orb', text: 'Keep it for Vine Arrow. Its third support, Deliberation, comes in Act 3.', source: SUPPLY_LIST },
    { what: 'Valley of the Titans · A unique', text: 'Keep it if it is on your build’s list. If not, disenchant it at Zarka.', source: SUPPLY_LIST },
    { what: 'The Titan Grotto · Chance Shard', text: 'Keep it.', source: SUPPLY_LIST },
    { what: 'Deshar · Lesser Rune', text: 'Iron goes in your weapon. Any other goes in armour.', source: SUPPLY_LIST },
  ],
  act3: [
    { build: 'duel', what: 'Sandswept Marsh, The Drowned City · Uncut Support Gem (level 3)', text: 'Cut Close Combat I first. Then cut the next support on your list.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Sandswept Marsh, The Drowned City · Uncut Support Gem (level 3)', text: 'Cut the next two on your list.', source: SUPPLY_LIST },
    { what: 'Jungle Ruins · Orb of Alchemy', text: 'Use it on a white weapon of the newest base you can wear.', source: SUPPLY_LIST },
    { what: 'The Venom Crypts · Rare ring', text: 'Wear it if it is better. If not, disenchant it at Servi.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Infested Barrens, Jiquani’s Sanctum · Exalted Orb', text: 'Keep both for your Greentusks.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Infested Barrens, Jiquani’s Sanctum · Exalted Orb', text: 'Keep both.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Chimeral Wetlands · Uncut Skill Gem (level 9)', text: 'Cut Engage. Have it already? Raise Bloodied Blade.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Chimeral Wetlands · Uncut Skill Gem (level 9)', text: 'Raise Poisonburst Arrow.', source: SUPPLY_LIST },
    { what: 'Jiquani’s Machinarium · Artificer’s Orb', text: 'Use it on your weapon until it has 2 sockets, then on body armour.', source: SUPPLY_LIST },
    { build: 'duel', what: 'The Matlan Waterways · Uncut Spirit Gem (level 10)', text: 'Cut War Banner. Have it already? Raise Herald of Ash.', source: SUPPLY_LIST },
    { build: 'monk', what: 'The Matlan Waterways · Uncut Spirit Gem (level 10)', text: 'Cut Herald of Plague. Have it already? Raise it.', source: SUPPLY_LIST },
    { what: 'The Azak Bog · Rune', text: 'Iron goes in your weapon. Any other goes in armour.', source: SUPPLY_LIST },
    { what: 'The Molten Vault · A unique', text: 'Keep it if it is on your build’s list. If not, disenchant it at Servi.', source: SUPPLY_LIST },
    { what: 'Apex of Filth, The Black Chambers · Vaal Orb', text: 'Keep both.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Temple of Kopec · Uncut Spirit Gem (level 11)', text: 'Raise Herald of Ash.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Temple of Kopec · Uncut Spirit Gem (level 11)', text: 'Raise Herald of Plague.', source: SUPPLY_LIST },
    { what: 'Utzaal · Jewel', text: 'Keep it.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Aggorat · Uncut Skill Gem (level 11)', text: 'Cut Eviscerate. Have it already? Raise Infernal Cry.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Aggorat · Uncut Skill Gem (level 11)', text: 'Raise Poisonburst Arrow.', source: SUPPLY_LIST },
  ],
  act4: [
    { build: 'duel', what: 'Isle of Kin · Gemcutter’s Prism', text: 'Use it on Eviscerate.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Isle of Kin · Gemcutter’s Prism', text: 'Use it on Poisonburst Arrow. At 20% already? Use it on Toxic Growth.', source: SUPPLY_LIST },
    { what: 'Volcanic Warrens, Shrike Island · Uncut Support Gem (level 4)', text: 'Cut the next two on your list.', source: SUPPLY_LIST },
    { what: 'Abandoned Prison, Kedge Bay · Exalted Orb', text: 'Keep both.', source: SUPPLY_LIST },
    { what: 'Solitary Confinement, Halls of the Dead · Rune', text: 'Iron goes in your weapon. Any other goes in armour.', source: SUPPLY_LIST },
    { what: 'Journey’s End · Orb of Alchemy', text: 'Use it on a white weapon of the newest base you can wear.', source: SUPPLY_LIST },
    { what: 'Whakapanu Island · Artificer’s Orb', text: 'Use it on your weapon until it has 2 sockets, then on body armour.', source: SUPPLY_LIST },
    { what: 'Singing Caverns · Magic charm', text: 'Keep it if it is a new type. If not, sell it.', source: SUPPLY_LIST },
    { what: 'Eye of Hinekora · Chaos Orb', text: 'Keep it.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Arastas · Uncut Skill Gem (level 12)', text: 'Raise Eviscerate.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Arastas · Uncut Skill Gem (level 12)', text: 'Raise Poisonburst Arrow.', source: SUPPLY_LIST },
    { what: 'The Excavation · Rare amulet', text: 'Wear it if it is better. If not, disenchant it at Rog.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Ngakanu · Greater Jeweller’s Orb', text: 'Use it on Eviscerate.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Ngakanu · Greater Jeweller’s Orb', text: 'Use it on Toxic Growth.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Heart of the Tribe · Uncut Spirit Gem (level 12)', text: 'Raise Herald of Ash.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Heart of the Tribe · Uncut Spirit Gem (level 12)', text: 'Raise Herald of Plague.', source: SUPPLY_LIST },
  ],
  act5: [
    { what: 'Oriath Harbour · Uncut Support Gem (level 4)', text: 'Cut the next support on your list.', source: SUPPLY_LIST },
    { what: 'Slums of Theopolis, Estate of the High Templar · Exalted Orb', text: 'Keep both.', source: SUPPLY_LIST },
    { what: 'The Cisterns, The Undercroft · Greater Orb of Transmutation', text: 'Use them on a white weapon of the newest base you can wear.', source: SUPPLY_LIST },
    { what: 'Plaza of Patrons, Fallen Estates, Noble Terraces · Greater Orb of Augmentation', text: 'Use them on a magic weapon with one good modifier.', source: SUPPLY_LIST },
    { what: 'The Grand Arena · Artificer’s Orb', text: 'Use it on your weapon until it has 2 sockets, then on body armour.', source: SUPPLY_LIST },
    { build: 'duel', what: 'Eternal Pantheon · Gemcutter’s Prism', text: 'Use it on Eviscerate.', source: SUPPLY_LIST },
    { build: 'monk', what: 'Eternal Pantheon · Gemcutter’s Prism', text: 'Use it on Poisonburst Arrow. At 20% already? Use it on Toxic Growth.', source: SUPPLY_LIST },
    { what: 'The Hallowed Tombs · Orb of Alchemy', text: 'Use it on a white weapon of the newest base you can wear.', source: SUPPLY_LIST },
    { what: 'Gardens of Cecilia, The Procession Hall, Den of Pleasure · Greater Rune', text: 'Iron goes in your weapon. Any other goes in armour.', source: SUPPLY_LIST },
    { what: 'Blighted Crypt · Orb of Chance', text: 'Keep it.', source: SUPPLY_LIST },
    { what: 'Cradle of the Nine · Rare belt', text: 'Wear it if it is better. If not, disenchant it at Elwynian.', source: SUPPLY_LIST },
    { what: 'Square of the Saviour · Chaos Orb', text: 'Keep it.', source: SUPPLY_LIST },
  ],
};

const third: Advice = { what: '3rd Ascendancy, from level 60', text: ['Get a Djinn Barya of level 60 or higher that shows 3 trials. It drops at the end of the campaign, or buy one on the trade site.', 'Enter the Trial of the Sekhemas with the Desert Map in the Ardura Caravan (Act 2).', 'Clear 3 floors. The last boss is Ashar, the Sand Mother.'], source: ASCENDANCY };

/** Things to unlock, step by step. */
export const UNLOCKS: Partial<Record<ActId, Advice[]>> = {
  act6: [third],
  maps: [
    third,
    { build: 'monk', what: 'Archon of Chayula', text: ['Find Ailith next to an Unstable Breach in a map. That opens the Monastery of the Keepers, in the south of the Atlas.', 'Talk to Ailith there and open a Wombgift at the Genesis Tree.', 'Finish 5 Breaches in maps. Then use the quest Breachstone on a Breach Stronghold.', 'Reach the Hive Colony. Kill It That Was Tul and It That Was Esh: they drop the Breachlord Sac.', 'Take the hidden passage left of the Genesis Tree. Offer the Sac in The Dreamer’s chamber, then speak to The Dreamer.'], source: guide('archon-of-chayula', 'Archon guide, 16 Dec') },
    { build: 'monk', what: 'Xesht, the Breach boss', text: 'A Breachlord Sac also opens this fight. You don’t need it for Archon.', source: guide('breach-league-guide', 'Breach guide, 12 Dec') },
    { build: 'duel', what: 'Olroth, the Expedition boss', text: ['Do an Expedition you find in a map.', 'Travel to the Ruins of Kingsmarch, on the south-east coast of the Atlas.', 'Follow the questline to Olroth.'], source: guide('expedition-league-guide', 'Expedition guide, 12 Dec') },
    { what: 'Amulet anoints', text: ['Free Elder Madox at your first Delirium mirror in a map.', 'Go to The Withered Willow, in the south-west of the Atlas.', 'Kill five map bosses while under a Mirror of Delirium.'], source: guide('delirium-league-guide', 'Delirium guide, 12 Dec') },
    { build: 'duel', what: 'Anoint Frenetic first', text: ['Wait for an amulet you will keep.', 'Buy at the Currency Exchange: Diluted Liquid Ire, Concentrated Liquid Suffering, Diluted Liquid Guilt. About 645 Exalted Orbs together.', 'Put the amulet in the top slot. Ctrl-click the three in that order and press Instil.'], source: ANOINT },
    { build: 'duel', what: 'Anoint Fervour later', text: 'Same steps with Concentrated Liquid Fear, Diluted Liquid Guilt, Concentrated Liquid Isolation. About 7.5 Divine Orbs.', source: ANOINT },
    { build: 'monk', what: 'Anoint Infused Edge at level 65', text: ['Wait for an amulet you will keep.', 'Buy at the Currency Exchange: Liquid Paranoia, Liquid Disgust, Diluted Liquid Greed.', 'Put the amulet in the top slot. Ctrl-click the three in that order and press Instil.'], source: MONK_PLAN },
    { build: 'monk', what: 'Anoint Dominion at level 90', text: 'Same steps with Potent Liquid Contempt, Concentrated Liquid Suffering, Concentrated Liquid Isolation. About 11 Divine Orbs.', source: MONK_PLAN },
  ],
};

/** The best item bases for the levels of an act. */
export const BASES: Partial<Record<ActId, Advice[]>> = {
  act1: [
    { build: 'duel', what: 'Weapon', text: ['Level 1: Corroded Longsword.', 'Level 5: Bastard Sword (9 Str, 8 Dex).', 'Level 9: Vampiric Longsword (14 Str, 11 Dex).'], source: POB },
    { build: 'monk', what: 'Weapon', text: ['Level 1: Crude Bow.', 'Level 5: Shortbow (12 Dex).', 'Level 11: Warden Bow (23 Dex).'], source: POB },
    { build: 'monk', what: 'Quiver', text: 'Broadhead Quiver. It adds physical damage.', source: POB },
    { build: 'monk', what: 'Daggers (set II, for Shroud)', text: 'Simple Dagger with attack speed, from level 10 (15 Dex).', source: POB },
    { what: 'Rings', text: ['Level 1: Iron Ring. It adds physical damage.', 'Level 8: Ruby Ring (fire).', 'Level 12: Sapphire Ring (cold), for Count Geonor.'], source: POB },
    { what: 'Belt', text: 'Rawhide Belt. It has charm slots.', source: POB },
    { build: 'duel', what: 'Armour', text: 'Rusted Greathelm, Fur Plate, Stocky Mitts, Rough Greaves. Look for life and resistances.', source: POB },
    { build: 'monk', what: 'Armour', text: 'Any evasion or energy shield piece with life and resistances.', source: POB },
    { build: 'druid', what: 'Set I, to level 13', text: ['Rattling Sceptre: it brings the skeletons.', 'Twig Focus. Level 10: Antler Focus (17 Int).'], source: POB },
    { build: 'druid', what: 'Set II, to level 13', text: 'Oak Greathammer (11 Str). Skip the Forge Maul: 23 Strength is too much.', source: POB },
    { build: 'druid', what: 'Weapon from level 14', text: 'The staff with the most spell damage. Ashen Staff needs no attributes.', source: POB },
    { build: 'druid', what: 'Rings', text: ['Level 1: Lazuli Ring. It adds mana.', 'Level 8: Ruby Ring (fire).', 'Level 12: Sapphire Ring (cold), for Count Geonor.'], source: POB },
    { build: 'druid', what: 'Amulet', text: 'Level 8: Lapis Amulet. You need its Intelligence for Bonestorm (28 Int).', source: POB },
    { build: 'druid', what: 'Armour', text: 'Any piece with life and resistances.', source: DRUID },
  ],
  act2: [
    { build: 'duel', what: 'Weapon', text: ['Level 16: Rippled Longsword (21 Str, 16 Dex).', 'Level 23: Ritual Sword (29 Str, 21 Dex).', 'Level 27: Arced Blade (33 Str, 24 Dex).'], source: POB },
    { build: 'monk', what: 'Weapon', text: ['Level 16: Splinterheart. None? Recurve Bow (31 Dex).', 'Level 22: Composite Bow (41 Dex), if you have no Splinterheart.', 'Level 28: Dualstring Bow (52 Dex), if you have no Splinterheart.'], source: POB },
    { build: 'monk', what: 'Daggers (set II, for Shroud)', text: ['Level 16: Skinning Knife.', 'Level 20: Moon Dagger.', 'Level 27: Engraved Knife. Attack speed comes first.'], source: POB },
    { what: 'Rings', text: 'Topaz Ring from level 16, until lightning resistance is no longer your lowest.', source: POB },
    { build: 'duel', what: 'Belt', text: ['Rawhide Belt.', 'Level 24: Plate Belt.'], source: POB },
    { build: 'monk', what: 'Belt', text: 'Wide Belt.', source: MONK_PLAN },
    { build: 'duel', what: 'Amulet', text: 'Amber Amulet (Strength), with life and resistance.', source: POB },
    { build: 'monk', what: 'Amulet', text: ['Jade Amulet (Dexterity).', 'Level 30: Solar Amulet (Spirit).'], source: POB },
  ],
  act3: [
    { build: 'duel', what: 'Weapon', text: ['Level 33: Flourished Longsword (39 Str, 29 Dex).', 'Level 37: Saw Blade (44 Str, 32 Dex).'], source: POB },
    { build: 'monk', what: 'Weapon', text: ['Level 33: Cultist Bow (60 Dex).', 'Level 39: Zealot Bow (70 Dex).', 'Replace Splinterheart once a rare bow has more physical damage.'], source: POB },
    { build: 'monk', what: 'Quiver', text: 'Level 39: Toxic Quiver. It makes poison stronger.', source: POB },
    { build: 'monk', what: 'Daggers (set II, for Shroud)', text: ['Level 33: Obsidian Dagger.', 'Level 39: Bloodletting Dagger. Attack speed comes first.'], source: POB },
    { what: 'Rings', text: 'Level 35: Prismatic Ring, when two resistances are low.', source: POB },
  ],
  act4: [
    { build: 'duel', what: 'Weapon', text: ['Level 45: Arming Longsword (52 Str, 37 Dex).', 'Level 51: Claymore (59 Str, 42 Dex).'], source: DUEL_PLAN },
    { build: 'duel', what: 'Set II', text: 'Two Greentusks.', source: DUEL_PLAN },
    { build: 'duel', what: 'Armour', text: ['Body: Vaal Cuirass, from level 37.', 'Helmet: Commander Greathelm, from level 45.', 'Gloves: Runemastered Riveted Mitts, from level 38.', 'Boots: Plated Greaves, from level 45.'], source: DUEL_PLAN },
    { build: 'monk', what: 'Weapon', text: ['Level 45: Snakewood Shortbow (80 Dex).', 'Level 51: Rider Bow (91 Dex).'], source: MONK_PLAN },
    { build: 'monk', what: 'Quiver', text: 'Keep the Toxic Quiver.', source: MONK_PLAN },
    { build: 'monk', what: 'Daggers (set II, for Shroud)', text: 'Level 45: Mail Breaker.', source: MONK_PLAN },
    { build: 'monk', what: 'Armour', text: ['Body: Ascetic Garb with Spirit, from level 45 (41 Dex, 41 Int).', 'Helmet: Leatherbound Hood, from level 50.', 'Gloves: Buckled Wraps, from level 45.', 'Boots: Feathered Sandals, from level 33.'], source: MONK_PLAN },
  ],
  act5: [
    { build: 'duel', what: 'Weapon', text: ['Level 51: Claymore (59 Str, 42 Dex).', 'Level 58: Regalia Longsword (68 Str, 48 Dex).'], source: POB },
    { build: 'monk', what: 'Weapon', text: 'Rider Bow (91 Dex), until level 61.', source: POB },
  ],
  act6: [
    { build: 'duel', what: 'Weapon', text: 'Keep the Regalia Longsword. It beats the Dread Longsword of level 61.', source: POB },
    { build: 'monk', what: 'Weapon', text: 'Level 61: Heavy Bow (108 Dex).', source: POB },
    { build: 'monk', what: 'Belt', text: 'Level 62: Fine Belt.', source: POB },
  ],
  maps: [
    { build: 'duel', what: 'Weapon', text: ['Keep the Regalia Longsword until level 72.', 'Level 72: Lithe Blade.', 'Level 73: buy two rare Greatswords (114 Str, 41 Dex each, before Giant’s Blood).'], source: DUEL_PLAN },
    { build: 'duel', what: 'Helmet', text: ['Level 65: Warmonger Greathelm.', 'Level 70: Masked Greathelm.', 'Level 75: Paragon Greathelm.', 'Level 80: Imperial Greathelm.'], source: DUEL_PLAN },
    { build: 'duel', what: 'Body armour', text: ['Level 65: Soldier Cuirass.', 'Level 73: Abyssal Cuirass.', 'Level 80: Warlord Cuirass.'], source: DUEL_PLAN },
    { build: 'duel', what: 'Gloves', text: ['Level 65: Knightly Mitts.', 'Level 70: Ornate Mitts.', 'Level 75: Vaal Mitts.', 'Level 80: Massive Mitts.'], source: DUEL_PLAN },
    { build: 'duel', what: 'Boots', text: ['Level 65: Bulwark Greaves.', 'Level 70: Ornate Greaves.', 'Level 75: Vaal Greaves.', 'Level 80: Tasalian Greaves.'], source: DUEL_PLAN },
    { build: 'duel', what: 'Jewellery', text: 'Jade Amulet with +3 melee levels, Prismatic Ring, Ruby Ring, Plate Belt.', source: DUEL_PLAN },
    { build: 'duel', what: 'Runes', text: ['Swords: 2 Perfect Iron Runes each, about 450 Exalted Orbs apiece.', 'Helmet and boots: Greater Storm Rune. Body: Greater Body Rune and Greater Storm Rune. Gloves: Soul Core of Citaqualotl.', 'A resistance is short? Put its rune in place of Greater Storm.', 'You can’t take a rune out, so wait for gear you will keep.'], source: DUEL_PLAN },
    { build: 'monk', what: 'Weapon', text: ['Level 61: Heavy Bow (108 Dex).', 'Level 67: Ironwood Shortbow (134 Dex).', 'Level 72: Cavalry Bow (149 Dex).', 'Level 78: Obliterator Bow (163 Dex).'], source: MONK_PLAN },
    { build: 'monk', what: 'Quiver', text: 'Primed Quiver.', source: MONK_PLAN },
    { build: 'monk', what: 'Daggers (set II, for Shroud)', text: 'Two Simple Daggers with attack speed.', source: MONK_PLAN },
    { build: 'monk', what: 'Helmet', text: ['Level 70: Sorcerous Tiara (99 Int).', 'Level 80: Ancestral Tiara (115 Int).'], source: MONK_PLAN },
    { build: 'monk', what: 'Body armour', text: ['Evasion and energy shield, with Spirit.', 'Level 80: Corsair Coat (121 Dex).'], source: MONK_PLAN },
    { build: 'monk', what: 'Boots', text: 'Level 70: Charmed Shoes (51 Dex, 51 Int).', source: MONK_PLAN },
    { build: 'monk', what: 'Jewellery', text: 'Bloodstone Amulet with Spirit, Ruby Ring, Sapphire Ring, Long Belt.', source: MONK_PLAN },
    { build: 'monk', what: 'Runes', text: ['Bow: Countess Seske’s Rune of Archery (about 23 Exalted Orbs) and Idol of Thruldana (about 14).', 'Body: Craiceann’s Rune of Warding (about 19) and Greater Desert Rune. Helmet: Rune of Reach. Boots: Farrul’s Rune of the Chase.', 'A resistance is short? Put its rune in place of Greater Desert.', 'You can’t take a rune out, so wait for gear you will keep.'], source: MONK_PLAN },
  ],
};
export const MISSING: Partial<Record<ActId, Advice[]>> = {
  act1: [
    missingGem('Finn'),
    { what: 'A better weapon', text: ['Level 5: loot every weapon pile in The Red Vale.', 'Check Renly at levels 5, 10 and 15.', 'Renly has none of your type? Gamble for it at Finn.'], source: LEVELING },
    { what: 'Flasks', text: ['Level 4: loot the cauldron in the Witch Hut (The Grelwood).', 'Level 10: buy Greater flasks from Una.'], source: LEVELING },
    { what: 'A ring', text: 'Take the Iron Ring at the Ancient Ruins grave site in the Cemetery of the Eternals.', source: TIPS },
    { what: 'Boots with movement speed', text: ['Use Transmute on every pair of white boots.', 'Got magic boots without movement speed? Use Augment on them.', 'Check Renly. “Runner’s” is 10% movement speed.'], source: LEVELING },
    { what: 'Cold resistance for Count Geonor', text: ['Kill Beira: +10%.', 'Pick the Sapphire Charm from Finn.', 'Level 12: buy a Sapphire Ring from Una.', 'Put a Glacial Rune in your armour.'], source: LEVELING },
    { what: 'Transmute or Regal', text: 'Disenchant items at Una. Magic items give Transmute shards, rare items give Regal shards. 10 shards make 1 orb.', source: SALVAGE },
    { what: 'An Artificer’s Orb', text: ['Collect the league supplies in Ogham Village.', 'Salvage gear with sockets at Renly’s bench: 10 sockets make 1 orb.'], source: SALVAGE },
    { what: 'A rune', text: 'Open the chest next to Renly’s tools in Ogham Village. Swap the Blank Rune with Renly for a Lesser Iron Rune and put it in your weapon.', source: CAMPAIGN },
    { build: 'druid', what: 'A better weapon', text: ['Mace: check Renly at levels 5 and 10.', 'Sceptre, focus or staff: check Una after every level-up.', 'None there? Gamble for it at Finn.'], source: NPCS },
    { build: 'druid', what: 'A ring', text: 'Take the Lazuli Ring at the Ancient Ruins grave site in the Cemetery of the Eternals.', source: TIPS },
    { build: 'druid', what: 'A rune', text: 'Open the chest next to Renly’s tools in Ogham Village. Swap the Blank Rune with Renly for a Lesser Iron Rune and put it in your staff.', source: CAMPAIGN },
  ],
  act2: [
    missingGem('Risu'),
    { what: 'A better weapon', text: ['Check Shambrin after every level-up.', 'Shambrin has none of your type? Gamble for it at Risu.'], source: LEVELING },
    { what: 'A ring', text: 'Clear the Elemental Offering room before the boss in the Buried Shrines. Take Fire: a Ruby Ring and a Desert Rune.', source: CAMPAIGN },
    { what: 'Fire resistance for Rudja and Azarian', text: ['Buy a Ruby Charm from Zarka.', 'Wear a Ruby Ring: Zarka sells one, and the Buried Shrines give one before Azarian.', 'Use the Lesser Essence of Insulation, found just before Rudja, on a magic ring or armour.', 'Put a Desert Rune in your armour.'], source: CAMPAIGN },
    { what: 'Lightning resistance for Jamanra', text: ['Pray at the shrine of the Sisters of Garukhan: +10%.', 'Wear a Topaz Ring.', 'Put a Storm Rune in your armour.'], source: LEVELING },
    { what: 'Flasks', text: 'Buy Grand life and mana flasks from Zarka before the Mawdun Mine.', source: LEVELING },
    { what: 'An amulet', text: 'Survive the ambush at the abandoned shrine in Keth.', source: ACT2 },
    { what: 'A jewel', text: 'Kill the rare beetle in the long hallway of The Lost City (Ninth Treasure of Keth). Keep it until your passive order takes a jewel socket.', source: ACT2 },
    { what: 'A rune', text: 'Loot the Titan’s Sword in The Titan Grotto.', source: ACT2 },
    { what: 'An Artificer’s Orb', text: 'Open the Faridun War Cache after a bridge in the Mawdun Quarry. A second one lies with The Unremembered, a skeleton at the edge of Deshar.', source: ACT2 },
    { what: 'The Salvage Bench', text: 'Missed Renly’s tools in Act 1? Get them in the Mawdun Quarry.', source: ACT2 },
  ],
  act3: [
    missingGem('Alva'),
    { what: 'A better weapon', text: ['Loot the rare weapon in Narag’s Hut (The Matlan Waterways), past the arch of hanging skulls.', 'Check Sebastian Carroway in the Infested Barrens after every level-up.', 'Check Oswald in town.', 'Neither has your type? Gamble for it at Alva.'], source: LEVELING },
    { what: 'Flasks', text: 'Put 3 mushrooms in the cauldron of the Cauldron Keeper (Apex of Filth). You get free quality flasks.', source: LEVELING },
    { what: 'Fire resistance', text: ['Kill Blackjaw: +10%.', 'Buy a Ruby Charm or Ruby Ring from Servi.', 'Put a Desert Rune in your armour.', 'Before Ignagduk, touch every Flameskin effigy.'], source: CAMPAIGN },
    { what: 'Lightning resistance for Zicoatl and Doryani', text: ['Buy a Topaz Ring from Servi.', 'Put a Storm Rune in your armour.'], source: CAMPAIGN },
    { what: 'A Lesser Jeweller’s Orb', text: 'Kill Garkam and Ranbu at the Orok Campfire in the Sandswept Marsh, then open the basket.', source: ACT3 },
    { what: 'Gloves', text: 'Open the chest in the Troubled Camp in the Jungle Ruins. They are rare.', source: ACT3 },
    { what: 'Boots', text: 'Open the chest in the Troubled Camp in the Infested Barrens. They are rare.', source: ACT3 },
    { what: 'Body armour', text: 'Clear the Ravaged Camp in the Chimeral Wetlands.', source: ACT3 },
    { what: 'A belt', text: 'Find the Ravaged Corpse in The Matlan Waterways and take it to Servi.', source: ACT3 },
    { what: 'A ring', text: 'Loot the Hanging Tree in the Sandswept Marsh.', source: ACT3 },
    { what: 'An amulet', text: 'Search the Toxic Bloom flower field in the Chimeral Wetlands.', source: ACT3 },
    { what: 'A charm', text: 'Bring Ignagduk’s Ghastly Spear from The Azak Bog to Servi. Take Thawing. Have it already? Take Antidote.', source: ACT3 },
  ],
  act4: [
    missingGem('Ange'),
    { what: 'A better weapon', text: ['Check Dannig after every level-up.', 'Pull the lever at the Armoury in the Abandoned Prison and loot the room of gear.', 'Neither has your type? Gamble for it at Tujen.'], source: ACT4 },
    { what: 'A Lesser Jeweller’s Orb', text: 'Open the Fossilised Formation chest at the Abandoned Delving Site on the Isle of Kin.', source: ACT4 },
    { what: 'Exalted and Regal Orbs', text: 'Ring the Morning Bell (town square) and the Evening Bell (cliffside) in Arastas. You get 3 of each.', source: ACT4 },
    { what: 'Rings', text: 'Kill the two rare golems in the Volcanic Nest in the Volcanic Warrens. You get two.', source: ACT4 },
    { what: 'An amulet', text: 'Take the Humming Pearl from the Beckoning Clam in the Singing Caverns to Rog. It is rare.', source: ACT4 },
    { what: 'A greater rune', text: 'Kill the Blind Beast on the Isle of Kin. Swap the Blank Greater Rune with Dannig for a Greater Iron Rune and put it in your weapon.', source: CAMPAIGN },
    { what: 'A level 4 support gem', text: ['Kill the Subdued Behemoth on the Isle of Kin.', 'Kill the rare crab on Whakapanu Island.', 'Buy the next one from Ange, at the Currency Exchange.'], source: TIPS },
    { what: 'Lightning resistance', text: 'Kill the Blind Beast on the Isle of Kin and drink the potion: +10%.', source: ACT4 },
  ],
  act5: [
    missingGem('Alva in the Ziggurat Encampment (Act 3)'),
    { build: 'duel', what: 'A better weapon', text: ['Check Cedrus after every level-up.', 'Cedrus has nothing better? Buy a sword with Instant Buyout on the trade site.'], source: NPCS },
    { build: 'monk', what: 'A better weapon', text: ['Buy a bow with Instant Buyout on the trade site.', 'Can’t pay? Gamble for a bow at Alva in the Ziggurat Encampment (Act 3).'], source: NPCS },
    { what: 'Resistances for the bosses', text: ['Lumerius: 40% or more fire and lightning. Magnus: cold.', 'Wear the rings from your stash with that resistance.', 'Put a Greater Desert, Storm or Glacial Rune in your armour.', 'Wear the matching charm.'], source: ACT5 },
    { what: 'More gear', text: ['Oriath Harbour: the locked chest on The Fair Marylene. The rare Admiral has the key.', 'The Cisterns: Rafe’s Confession.', 'Eternal Pantheon: the Ring of Statues puzzle.', 'The Hallowed Tombs: the coffin chest in the Cemetery Block. It is trapped.', 'Gardens of Cecilia: the Hedge Maze and the Unfinished Match.', 'Fallen Estates: the Wine Cellar.', 'Estate of the High Templar: the Gemling Apparatus, the wardrobe in Dominus’ Bedchamber and the Exhibit of Wealth.', 'Cradle of the Nine: Oriana’s Office.', 'Noble Terraces: ring the Tolling Bells.', 'Square of the Saviour: the supply chests before the last fight.'], source: ACT5 },
  ],
  act6: [
    missingGem('Hilda', false),
    { what: 'A better weapon', text: ['Check Delwyn after every level-up.', 'Delwyn has none of your type? Gamble for it at Hilda.'], source: NPCS },
    { what: 'Resistances for Oriana and the Beast', text: ['Get fire, cold and lightning to 75%.', 'Change rings first, then runes, then charms.'], source: ACT6 },
    { what: 'Flasks', text: 'Level 60: buy Ultimate flasks from Zarka.', source: LEVELING },
  ],
  maps: [
    missingGem('Alva', false),
    { what: 'A Waystone of the right tier', text: ['Buy the highest tier Doryani sells. New stock comes at every level.', 'Combine three of one tier into one of the next at the Forgemaster’s Bench.', 'Still short? Buy one on the trade site for a few Exalted Orbs.'], source: ENDGAME },
    { what: 'Resistances', text: ['Get fire, cold and lightning to 75% before your first map.', 'Wear rings with your lowest resistance.', 'Put Greater Desert, Storm or Glacial Runes in armour.', 'Wear the matching charm.', 'Still short? Buy a ring on the trade site.'], source: ENDGAME },
    { what: 'Boots with 30% movement speed, or any better rare', text: 'Buy it on the trade site with Instant Buyout.', source: TRADE },
    { what: 'A Perfect Jeweller’s Orb', text: 'Buy it at the Currency Exchange, about 131 Exalted Orbs.', source: PRICES },
    { build: 'duel', what: 'Lineage supports', text: ['Level 65: buy Daresso’s Passion, Uruk’s Smelting and Meginord’s Pride at the Currency Exchange.', 'Buy Zerphi’s Infamy next, then Atalui’s Bloodletting.', 'Until then, Eviscerate takes Heavy Swing and the other sockets stay empty.'], source: PRICES },
    { build: 'monk', what: 'Lineage supports', text: ['Level 65: buy Arakaali’s Lust at the Currency Exchange.', 'Buy the ones that cost Divine Orbs later. Until then their sockets stay empty.'], source: PRICES },
  ],
};

/** How to use each orb. An order stays valid in later acts until a row with the same name replaces it: see upTo in lib/where.ts. */
export const ORBS: Partial<Record<ActId, Advice[]>> = {
  act1: [
    { what: 'Orb of Transmutation', act: 'Use', text: 'White weapon first, then white boots, gloves, rings and amulet.', source: LEVELING },
    { what: 'Orb of Augmentation', act: 'Use', text: 'On a magic item with one good modifier: boots with movement speed first, then weapon, ring and amulet.', source: LEVELING },
    { what: 'Regal Orb', act: 'Use', text: 'On a magic item with two good modifiers: weapon first, then boots with movement speed, then a ring.', source: LEVELING },
    { what: 'Orb of Alchemy', act: 'Use', text: 'On a white weapon of the best base you can wear, when your own weapon is not rare.', source: LEVELING },
    { what: 'Artificer’s Orb', act: 'Use', text: 'On your weapon until it has 2 sockets, then on body armour.', source: LEVELING },
    { what: 'Exalt, Chaos, Divine, Annulment, Vaal Orb, Fracturing, Chance', act: 'Keep', text: 'They are for gear you wear in the endgame.', source: LEVELING },
    { build: 'duel', what: 'Gemcutter’s Prism', act: 'Keep', text: 'It is for Eviscerate at level 41.', source: LEVELING },
    { build: 'monk', what: 'Gemcutter’s Prism', act: 'Use', text: 'On Poisonburst Arrow.', source: LEVELING },
    { what: 'Blacksmith’s Whetstone', act: 'Keep', text: 'Use it from level 30.', source: LEVELING },
    { what: 'Armourer’s Scrap, Glassblower’s Bauble', act: 'Keep', text: 'Later gear is worth more.', source: LEVELING },
    { what: 'Iron Rune', act: 'Use', text: 'In your weapon.', source: LEVELING },
    { what: 'Desert, Glacial and Storm Rune', act: 'Use', text: 'In armour, for fire, cold and lightning resistance.', source: LEVELING },
    { what: 'Lesser Essence of Abrasion', act: 'Use', text: 'On a magic weapon, instead of a Regal.', source: POB },
    { what: 'Lesser Essence of the Body', act: 'Use', text: 'On the magic belt, ring or amulet you wear. It adds life.', source: POB },
    { what: 'Lesser Essence of Insulation, Thawing, Grounding', act: 'Use', text: 'On a magic ring or armour, for your lowest resistance: fire, cold, lightning.', source: POB },
    { what: 'Lesser Essence of the Infinite', act: 'Use', text: 'On a magic ring or amulet, when you lack attributes for an item.', source: LEVELING },
    { what: 'Sanguar Resin, Thread and Oil', act: 'Use', text: ['The same day. Resin: weapon or quiver. Thread: armour or belt. Oil: ring or amulet.', 'Take the item off. Right-click the metal, then left-click the item.', 'Pick physical damage on a weapon, life on everything else.', 'Reforge it at Varric’s bench.'], source: FORGE },
    { build: 'druid', what: 'Orb of Alchemy', act: 'Use', text: 'On a white staff, from level 14.', source: LEVELING },
    { build: 'druid', what: 'Artificer’s Orb', act: 'Use', text: 'On your staff until it has 2 sockets, then on body armour. Keep it until you have the staff.', source: LEVELING },
    { build: 'druid', what: 'Iron Rune', act: 'Use', text: 'In your staff: each adds 25% spell damage. Keep it until level 14.', source: POB },
    { build: 'druid', what: 'Gemcutter’s Prism', act: 'Keep', text: 'It is for Sunder at level 52.', source: LEVELING },
    { build: 'druid', what: 'Lesser Jeweller’s Orb', act: 'Keep', text: 'It is for Bonestorm in Act 2.', source: SKILLS },
    { build: 'druid', what: 'Blacksmith’s Whetstone', act: 'Keep', text: 'It is for your mace at level 52. It does nothing for spells.', source: LEVELING },
    { build: 'druid', what: 'Lesser Essence of Abrasion', act: 'Use', text: 'On your magic two-handed mace. From level 14, sell it at the Currency Exchange.', source: POB },
    { build: 'druid', what: 'Sanguar Resin, Thread and Oil', act: 'Use', text: ['The same day. Resin: two-handed mace. Thread: armour or belt. Oil: ring or amulet.', 'Take the item off. Right-click the metal, then left-click the item.', 'Pick physical damage on the mace, life on everything else.', 'Reforge it at Varric’s bench.'], source: FORGE },
  ],
  act2: [
    { build: 'duel', what: 'Lesser Jeweller’s Orb', act: 'Use', text: 'On Charged Slash, then put Volt in the third socket.', source: SKILLS },
    { build: 'monk', what: 'Lesser Jeweller’s Orb', act: 'Keep', text: 'It is for Vine Arrow. Its third support, Deliberation, comes in Act 3.', source: SKILLS },
    { build: 'monk', what: 'Gemcutter’s Prism', act: 'Use', text: 'On Poisonburst Arrow, up to 20% quality.', source: LEVELING },
    { what: 'Urn Relic', act: 'Spend', text: 'One Augment on it before your first Trial of the Sekhemas.', source: LEVELING },
    { what: 'Gnawed Jawbone, Rib and Collarbone', act: 'Use', text: ['On a rare item you wear with an empty modifier slot. Jawbone: weapon or quiver. Rib: armour. Collarbone: ring, amulet or belt.', 'Reveal the modifier at the Well of Souls in the Lightless Passage, off the Mastodon Badlands.'], source: BONES },
    { what: 'Lesser Essence of Haste', act: 'Use', text: 'On a magic weapon, when you have no Essence of Abrasion.', source: POB },
    { what: 'Lesser Essence of Ruin', act: 'Use', text: 'On a magic armour piece you wear. It adds chaos resistance.', source: POB },
    { what: 'Lesser Essence of the Mind, Flames, Ice, Electricity, Battle, Seeking, Sorcery, Opulence', act: 'Sell', text: 'At the Currency Exchange. Your build does not use them.', source: CURRENCIES },
  ],
  act3: [
    { what: 'Blacksmith’s Whetstone', act: 'Use', text: 'On your weapon.', source: LEVELING },
    { build: 'duel', what: 'Exalted Orb', act: 'Keep', text: 'They pay for your two Greentusks.', source: LEVELING },
    { build: 'duel', what: 'Lesser Jeweller’s Orb', act: 'Keep', text: 'It is for Eviscerate at level 41.', source: SKILLS },
    { build: 'monk', what: 'Lesser Jeweller’s Orb', act: 'Use', text: 'The first on Vine Arrow, once you cut Deliberation. Keep the second for Toxic Growth in Act 4.', source: SKILLS },
    { what: 'Sanguar Resin, Thread and Oil', act: 'Use', text: 'Any you still have, on items of item level 35 or lower. They stop dropping after Act 2.', source: FORGEMARKS },
    { what: 'Three of the same Lesser Rune', act: 'Combine', text: 'At the Forgemaster’s Bench, into one better rune. Kill Mektul and bring Oswald the Hammer of Kamasa to open the bench.', source: BENCH },
    { what: 'Crimson Iron and later metals', act: 'Use', text: 'On an item with one bad modifier. They replace one, so aim at the worst.', source: FORGEMARKS },
    { what: 'Golden idols', act: 'Sell', text: 'All of them, to Oswald.', source: CAMPAIGN },
    { what: 'Soul Cores and Time-Lost jewels', act: 'Keep', text: 'In your stash.', source: LEVELING },
    { what: 'Inscribed Ultimatum', act: 'Use', text: 'The Chimeral one, for your 2nd Ascendancy. Keep any other.', source: ACT3 },
    { what: 'Corruption altar (Jiquani’s Sanctum)', act: 'Skip', text: 'It can ruin the item. Use it only on something you were going to sell.', source: ACT3 },
  ],
  act4: [
    { build: 'duel', what: 'Exalted Orb', act: 'Keep', text: 'You have both Greentusks? Save the rest for endgame gear.', source: LEVELING },
    { build: 'duel', what: 'Lesser Jeweller’s Orb', act: 'Use', text: 'On Eviscerate if it has 2 sockets, then on Engage, then on Infernal Cry.', source: SKILLS },
    { build: 'monk', what: 'Lesser Jeweller’s Orb', act: 'Use', text: 'On Toxic Growth if it has 2 sockets, then on Gas Arrow.', source: SKILLS },
    { what: 'Any Jeweller’s Orb', act: 'Rule', text: 'Never spend one on an ascendancy skill: those get sockets as you level. A Greater or Perfect one works straight on a gem with 2 sockets.', source: SKILLS },
    { build: 'duel', what: 'Greater Jeweller’s Orb', act: 'Use', text: 'On Eviscerate.', source: SKILLS },
    { build: 'monk', what: 'Greater Jeweller’s Orb', act: 'Use', text: 'On Toxic Growth.', source: SKILLS },
    { build: 'duel', what: 'Gemcutter’s Prism', act: 'Use', text: 'On Eviscerate, all you saved, up to 20% quality.', source: LEVELING },
    { build: 'monk', what: 'Gemcutter’s Prism', act: 'Use', text: 'On Poisonburst Arrow up to 20% quality, then on Toxic Growth.', source: LEVELING },
    { what: 'Verisium Anvil (Runeforging)', act: 'Use', text: 'On your body armour and helmet, if their base level is 55 or lower. They keep every modifier and gain Runic Ward. Never use a Vaal Orb on them afterwards.', source: RUNEFORGE },
  ],
  act5: [
    { what: 'Greater Orb of Transmutation', act: 'Use', text: 'On a white weapon of the newest base you can wear.', source: CURRENCIES },
    { what: 'Greater Orb of Augmentation', act: 'Use', text: 'On a magic weapon with one good modifier.', source: CURRENCIES },
    { what: 'Greater Iron Rune', act: 'Use', text: 'In your weapon.', source: LEVELING },
    { what: 'Greater Desert, Glacial and Storm Rune', act: 'Use', text: 'In armour, for your lowest resistance: fire, cold, lightning.', source: LEVELING },
  ],
  maps: [
    { what: 'Orb of Transmutation', act: 'Use', text: 'On Waystones of tier 1 to 5. Spares go on a white item of your final base.', source: WAYSTONES },
    { what: 'Orb of Augmentation', act: 'Use', text: 'On a magic item of your final base.', source: ORB_GUIDE },
    { what: 'Regal Orb', act: 'Use', text: 'On a magic item of your final base with two good modifiers.', source: ORB_GUIDE },
    { what: 'Orb of Alchemy', act: 'Use', text: 'On Waystones first. Spares go on a white item of your final base.', source: ENDGAME },
    { what: 'Exalted Orb', act: 'Use', text: 'On Waystones of tier 14 and 15 first. The rest is money for upgrades.', source: WAYSTONES },
    { what: 'Chaos Orb and Divine Orb', act: 'Keep', text: 'They are your money for upgrades.', source: ENDGAME },
    { what: 'Vaal Orb', act: 'Use', text: 'Only on a spare tier 15 Waystone, to make it tier 16. Never on gear you wear.', source: WAYSTONES },
    { what: 'Orb of Annulment, Fracturing Orb, Orb of Chance', act: 'Sell', text: 'At the Currency Exchange.', source: ORB_GUIDE },
    { what: 'Artificer’s Orb', act: 'Use', text: 'On gear you keep, until it holds the runes listed under Best gear. Sell the rest.', source: ORB_GUIDE },
    { what: 'Any Jeweller’s Orb', act: 'Rule', text: 'Never spend one on an ascendancy skill: those get sockets as you level. A Greater or Perfect one works straight on a gem with 2 sockets.', source: SKILLS },
    { build: 'duel', what: 'Perfect Jeweller’s Orb', act: 'Use', text: 'On Eviscerate, then Sandblast. Sell the rest.', source: SKILLS },
    { build: 'monk', what: 'Perfect Jeweller’s Orb', act: 'Use', text: 'On Poisonburst Arrow, Toxic Growth, Vine Arrow, then Plague Bearer. Sell the rest.', source: SKILLS },
    { build: 'duel', what: 'Greater Jeweller’s Orb', act: 'Use', text: 'On Engage, Infernal Cry, Slicing Winds, Rending Dash, then War Banner. Sell the rest.', source: SKILLS },
    { build: 'monk', what: 'Greater Jeweller’s Orb', act: 'Use', text: 'On Gas Arrow, then Shroud. Sell the rest.', source: SKILLS },
    { build: 'duel', what: 'Lesser Jeweller’s Orb', act: 'Sell', text: 'Every skill needs more than 3 sockets now.', source: SKILLS },
    { build: 'monk', what: 'Lesser Jeweller’s Orb', act: 'Use', text: 'On Wind Dancer. At level 90, also on Despair. Sell the rest.', source: SKILLS },
    { build: 'duel', what: 'Gemcutter’s Prism', act: 'Use', text: 'On Eviscerate, then Sandblast. Sell the rest.', source: SKILLS },
    { build: 'monk', what: 'Gemcutter’s Prism', act: 'Use', text: 'On Poisonburst Arrow, Toxic Growth, then Vine Arrow. Sell the rest.', source: SKILLS },
    { what: 'Whetstone, Armourer’s Scrap, Glassblower’s Bauble', act: 'Use', text: 'Whetstones on your weapon, Scraps on armour, Baubles on flasks. Sell the rest.', source: ORB_GUIDE },
    { what: 'Preserved Jawbone, Rib and Collarbone', act: 'Use', text: ['On a rare item you wear with an empty modifier slot. Jawbone: weapon or quiver. Rib: armour. Collarbone: ring, amulet or belt. Never on a full item: it replaces a random modifier.', 'Reveal the modifier at the Well of Souls on the Atlas, east of your start.'], source: DESECRATION },
    { what: 'Preserved Cranium', act: 'Use', text: 'On a rare jewel you keep.', source: BONES },
    { what: 'Ancient bones', act: 'Keep', text: 'For your final weapon and armour.', source: BONES },
    { what: 'Gnawed bones and Preserved Vertebrae', act: 'Sell', text: 'Gnawed bones stop working above item level 64.', source: BONES },
    { what: 'Tablets', act: 'Use', text: 'In the Map Device, with a Waystone. A Waystone with 3 to 5 modifiers takes two.', source: guide('precursor-towers', 'Tablet guide, 13 Dec') },
  ],
};

/** What to do with an item you won't wear. The first row that fits counts. */
export const SORT: { campaign: Advice[]; maps: Advice[] } = {
  campaign: [
    { build: 'duel', what: 'Greentusk, Heart of the Well', act: 'Keep', text: 'In your stash. Your build uses them.', source: POB },
    { build: 'monk', what: 'Splinterheart, Blackheart, Plaguefinger, Nascent Hope, The Fall of the Axe, Rite of Passage, Mageblood', act: 'Keep', text: 'In your stash. Your build uses them.', source: POB },
    { what: 'Gear with a socket or quality', act: 'Salvage', text: 'At Renly’s Salvage Bench in Act 1. Each socket gives an Artificer’s Shard. No bench yet? Keep it in your stash until level 13.', source: SALVAGE },
    { what: 'Any other unique', act: 'Disenchant', text: 'At the town’s disenchanter. It gives a Chance Shard.', source: SALVAGE },
    { what: 'Magic and rare gear in Act 1', act: 'Sell', text: 'To Renly, for gold.', source: LEVELING },
    { what: 'Rare gear from Act 2', act: 'Disenchant', text: 'At the town’s disenchanter. It gives Regal shards.', source: LEVELING },
    { what: 'Magic gear from Act 2', act: 'Disenchant', text: 'It gives Transmute shards. More Transmutes than you use? Sell magic gear for gold instead.', source: LEVELING },
    { what: 'Essences, runes, orbs and uncut gems you don’t need', act: 'Sell', text: 'From Act 4, at the Currency Exchange.', source: LEVELING },
    { what: 'Iron and resistance runes, and jewels', act: 'Keep', text: 'You need them for later gear.', source: LEVELING },
    { what: 'Old flasks and double charms', act: 'Sell', text: 'For gold.', source: LEVELING },
    { what: 'White gear without a socket or quality', act: 'Leave', text: 'On the ground, unless its base is on your list and better than yours.', source: LEVELING },
  ],
  maps: [
    { build: 'duel', what: 'Greentusk, Heart of the Well', act: 'Keep', text: 'In your stash. Your build uses them.', source: POB },
    { build: 'monk', what: 'Splinterheart, Blackheart, Plaguefinger, Nascent Hope, The Fall of the Axe, Rite of Passage, Mageblood', act: 'Keep', text: 'In your stash. Your build uses them.', source: POB },
    { what: 'Lineage supports on your Skills tab', act: 'Keep', text: 'Every other lineage support: sell it at the Currency Exchange. Some are worth many Divine Orbs.', source: TRADE },
    { what: 'Gear with a socket or quality', act: 'Salvage', text: 'At the Salvage Bench in your hideout.', source: SALVAGE },
    { what: 'Rare gear and other uniques', act: 'Disenchant', text: 'At Doryani or Zolin. Rare items with 6 modifiers give two Regal shards.', source: SALVAGE },
    { what: 'Magic gear', act: 'Sell', text: 'For gold.', source: LEVELING },
    { build: 'monk', what: 'Quest Breachstone and Breachlord Sac', act: 'Keep', text: 'Until Archon of Chayula is unlocked.', source: guide('archon-of-chayula', 'Archon guide, 16 Dec') },
    { what: 'Essences, omens, catalysts, soul cores, expedition currency, Breachstones', act: 'Sell', text: 'At the Currency Exchange. Keep only what is listed under Best gear.', source: TRADE },
    { build: 'duel', what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Frenetic and Fervour, listed under Unlock these. Sell every other one.', source: ANOINT },
    { build: 'monk', what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Infused Edge and Dominion, listed under Unlock these. Sell every other one.', source: ANOINT },
    { what: 'Iron and resistance runes', act: 'Combine', text: '3 normal ones make 1 Greater at the bench. Sell every other rune.', source: BENCH },
    { what: 'White gear without a socket or quality', act: 'Leave', text: 'On the ground, unless its base is on your list and better than yours.', source: LEVELING },
  ],
};

// Where to find what the guides ask for. Every entry needs a source for game version 1.0 or later.
// A name or id without an entry is not verified yet, so the pages show nothing for it.
import type { ActId, Advice, FreeGem, Source, Stop, Where } from '../lib/types.ts';

const TIPS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/tips-and-tricks/', 'Free gems, 11 Dec'];
const ACT1: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-1/', 'Act 1 guide, 12 Dec'];
const ACT1_DATA: Source = ['https://poe2db.tw/us/Act_1', 'Act 1 game data'];
const LEAGUE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/league-quests/', 'League quests, 14 Dec'];
export const NPCS: Source = ['https://ninthskygames.com/en/poe2/guides/poe2-npc-guide', 'NPC guide, 18 Dec'];
export const GEM_DROPS: Source = ['https://goffmeta.com/poe-2/guides/poe-2-gem-tiers-and-uncut-gems', 'Gem drop levels, 25 Dec'];

/** Lowest area level that drops an uncut gem, by gem level from 1. Spirit gems follow the skill row, from level 4. */
export const SKILL_AREAS = [1, 4, 7, 11, 15, 19, 23, 27, 32, 37, 42, 47, 53, 59, 62];
export const SUPPORT_AREAS = [1, 16, 33, 45, 55];

/** Uniques, lineage supports, orbs and other materials, by the name on their preview card. */
export const ITEMS: Record<string, Where> = {};

/** Campaign checklist items, by their saved id. area is a name in areas.json. */
export const TASKS: Record<string, Where> = {
  a1a: { area: 'Ogham Village', text: 'Take the quest from Renly in town. His tools are in his workshop in Ogham Village. Bring them back to him.', source: ACT1 },
  a1b: { area: 'Clearfell', text: 'Near the middle of Clearfell. Kill her, then right-click the Head of the Winter Wolf. If she kills you, come back one level later.', source: ACT1 },
  a1c: { area: 'Hunting Grounds', text: 'In a side area with a pit arena.', source: ACT1 },
  a1d: { area: 'Freythorn', text: 'Activate the three small Ritual Altars, then the large one. Kill the King and right-click the Gembloom Skull.', source: ACT1 },
  a1e: { area: 'Ogham Farmlands', text: 'Inside a village hut. Bring the lute to Una in town.', source: ACT1 },
  a1f: { area: 'Ogham Manor', text: 'On the first floor. Read the Psalm of Madness, kill Candlemass, then use the essence for +20 life.', source: ACT1 },
  a1g: { area: 'Mausoleum of the Praetor', text: 'Free Varric from the prison caravan in Clearfell. In the Mausoleum, follow the Rite of Blood marker, click the switch on the pillar outside the Blood Basin room, use the basin and kill the Sanguar Acolyte. Bring the hammer to Varric in town.', source: LEAGUE },
};

/** Uncut gems every character gets for free. Ids are saved when ticked: never change them. */
export const FREE_GEMS: Partial<Record<ActId, FreeGem[]>> = {
  act1: [
    { id: 'g1a', area: 'The Riverbank', kind: 'skill', level: 1, text: 'Open the large chest in the middle.', source: ACT1 },
    { id: 'g1b', area: 'The Riverbank', kind: 'skill', level: 1, text: 'Kill the Bloated Miller and talk to Renly.', source: TIPS },
    { id: 'g1c', area: 'Clearfell', kind: 'skill', level: 1, text: 'Open the Abandoned Stash at the campsite, on the far side from Mud Burrow.', source: TIPS },
    { id: 'g1d', area: 'Mud Burrow', kind: 'support', level: 1, text: 'Kill the Devourer.', source: TIPS },
    { id: 'g1e', area: 'The Grelwood', kind: 'support', level: 1, text: 'Kill Areagne at the Witch Hut. Loot the cauldron there for a free life and mana flask.', source: TIPS },
    { id: 'g1f', area: 'The Grelwood', kind: 'skill', level: 1, text: 'Kill the Brambleghast.', source: TIPS },
    { id: 'g1g', area: 'The Grim Tangle', kind: 'support', level: 1, text: 'Kill the Rotten Druid.', source: TIPS },
    { id: 'g1h', area: 'Tomb of the Consort', kind: 'support', level: 1, text: 'Open the Embattled Trove in a narrow corridor and survive the ambush.', source: TIPS },
    { id: 'g1i', area: 'Cemetery of the Eternals', kind: 'support', text: 'Finish the quest Sorrow Among Stones.', source: ACT1_DATA },
    { id: 'g1j', area: 'Hunting Grounds', kind: 'support', level: 1, text: 'Find the Dryadic Ritual at the edge and kill the rare treant.', source: TIPS },
    { id: 'g1k', area: 'Freythorn', kind: 'spirit', level: 4, text: 'Kill the King in the Mists.', source: TIPS },
    { id: 'g1l', area: 'Ogham Farmlands', kind: 'skill', text: 'Go to the Crop Circle and kill the rare Feral Mutt.', source: TIPS },
    { id: 'g1m', area: 'Ogham Village', kind: 'skill', level: 5, text: 'Kill The Executioner, free the prisoner, then talk to Leitis in town.', source: TIPS },
    { id: 'g1n', area: 'The Manor Ramparts', kind: 'support', level: 1, text: 'Cut down the Hanged Man at the Gallows.', source: TIPS },
    { id: 'g1o', area: 'Ogham Manor', kind: 'support', text: 'Kill Count Geonor.', source: ACT1_DATA },
  ],
};

/** The way through each act. side marks an area that branches off the main road; wp marks a waypoint. */
export const ROUTE: Partial<Record<ActId, { source: Source; stops: Stop[] }>> = {
  act1: { source: ACT1, stops: [
    { area: 'The Riverbank', how: 'You start here. Town follows after the Bloated Miller.' },
    { area: 'Clearfell', wp: true, how: 'Leave town.' },
    { area: 'Mud Burrow', side: true, how: 'Entrance on the right side of Clearfell.' },
    { area: 'The Grelwood', wp: true, how: 'Exit near the top right of Clearfell.' },
    { area: 'The Red Vale', wp: true, side: true, how: 'From The Grelwood. Activate the three Obelisks of Rust and kill The Rust King. Give the girdles to Renly in The Grelwood, then break the three Runic Seals at the Tree of Souls.' },
    { area: 'The Grim Tangle', wp: true, how: 'From The Grelwood, once The Hooded One is free.' },
    { area: 'Cemetery of the Eternals', wp: true, how: 'After The Grim Tangle.' },
    { area: 'Tomb of the Consort', wp: true, side: true, how: 'From the Cemetery. Kill Asinia for half of the Memorial Key.' },
    { area: 'Mausoleum of the Praetor', wp: true, side: true, how: 'From the Cemetery. Kill Draven for the other half of the Memorial Key.' },
    { area: 'Hunting Grounds', wp: true, how: 'Open the Memorial Gate in the Cemetery and kill Lachlann.' },
    { area: 'Freythorn', wp: true, side: true, how: 'From the Hunting Grounds. Pick your free charm from Finn afterwards.' },
    { area: 'Ogham Farmlands', wp: true, how: 'From the Hunting Grounds.' },
    { area: 'Ogham Village', wp: true, how: 'From the Farmlands.' },
    { area: 'The Manor Ramparts', wp: true, how: 'From Ogham Village.' },
    { area: 'Ogham Manor', wp: true, how: 'From the Ramparts.' },
  ] },
};

/** Who does what in each town. */
export const VENDORS: Partial<Record<ActId, Advice[]>> = {
  act1: [
    { what: 'Renly', text: 'Weapons, armour, quivers and belts. Swaps Blank Runes for real ones. Check his stock at levels 5, 10 and 15.', source: NPCS },
    { what: 'Una', text: 'Flasks, rings, amulets and charms. Disenchants items into orb shards.', source: NPCS },
    { what: 'Finn', text: 'Gambling for unidentified gear, and the Currency Exchange.', source: NPCS },
    { what: 'The Hooded One', text: 'Identifies everything for free. Turns a cut gem back into an uncut gem for gold.', source: NPCS },
    { what: 'Varric', text: 'Reforging Bench, after Forged in Blood.', source: LEAGUE },
  ],
};

/** What each build cuts its uncut gems into, by build id. Follows the build's own gem list. */
export const CUTS: Record<string, Partial<Record<ActId, string[]>>> = {
  duel: {
    act1: [
      'First two Uncut Skill Gems: Bloodied Blade and Charged Slash.',
      'First Uncut Skill Gem of level 3 or higher: Infernal Cry. None by Ogham Village? Use the level 5 gem from Leitis.',
      'Spirit gem from the King in the Mists: Herald of Ash.',
      'Uncut Support Gems, in this order: Rage I, Rapid Attacks I, Elemental Armament I, Lightning Attunement, Tireless.',
      'Volt and Raging Cry need a level 2 support gem. They wait for Act 2.',
    ],
  },
  monk: {
    act1: [
      'First two Uncut Skill Gems: Poisonburst Arrow and Shroud.',
      'First Uncut Skill Gem of level 3 or higher: Vine Arrow.',
      'Level 5 gem from Leitis: Toxic Growth. Cut it at level 14.',
      'Spirit gem from the King in the Mists: Plague Bearer.',
      'Uncut Support Gems, in this order: Escalating Poison, Prolonged Duration I, Swift Affliction I, Concentrated Area, a second Escalating Poison, Magnified Area I.',
      'Bursting Plague needs a level 2 support gem. It waits for Act 2.',
    ],
  },
};

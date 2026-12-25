// Where to find what the guides ask for. Every entry needs a source for game version 1.0 or later.
// A name or id without an entry is not verified yet, so the pages show nothing for it.
import type { ActId, Advice, FreeGem, Source, Stop, Where } from '../lib/types.ts';

const TIPS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/tips-and-tricks/', 'Free gems, 11 Dec'];
const ACT1: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-1/', 'Act 1 guide, 12 Dec'];
const ACT1_DATA: Source = ['https://poe2db.tw/us/Act_1', 'Act 1 game data'];
const ACT2: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-2/', 'Act 2 guide, 12 Dec'];
const TRIAL: Source = ['https://ninthskygames.com/en/poe2/guides/poe2-trial-of-the-sekhemas', 'Sekhemas guide, 17 Dec'];
const LEAGUE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/league-quests/', 'League quests, 14 Dec'];
export const NPCS: Source = ['https://ninthskygames.com/en/poe2/guides/poe2-npc-guide', 'NPC guide, 18 Dec'];
export const GEM_DROPS: Source = ['https://goffmeta.com/poe-2/guides/poe-2-gem-tiers-and-uncut-gems', 'Gem drop levels, 25 Dec'];

/** Lowest area level that drops an uncut gem, by gem level from 1. Spirit gems follow the skill row, from level 4. */
export const SKILL_AREAS = [1, 4, 7, 11, 15, 19, 23, 27, 32, 37, 42, 47, 53, 59, 62];
export const SUPPORT_AREAS = [1, 16, 33, 45, 55];

/** Uniques, lineage supports, orbs and other materials, by the name on their preview card. */
export const ITEMS: Record<string, Where> = {
  Splinterheart: { text: 'No boss drops it for certain. Use every Orb of Chance on a white Recurve Bow: it becomes Splinterheart or is destroyed. Until then, wear your bow with the highest physical damage.', source: ['https://exiledb.com/tools/chance', 'Orb of Chance results, 1.0.0'] },
};

/** Campaign checklist items, by their saved id. area is a name in areas.json. */
export const TASKS: Record<string, Where> = {
  a1a: { area: 'Ogham Village', text: 'Take the quest from Renly in town. His tools are in his workshop in Ogham Village. Bring them back to him.', source: ACT1 },
  a1b: { area: 'Clearfell', text: 'Near the middle of Clearfell. Kill her, then right-click the Head of the Winter Wolf. If she kills you, come back one level later.', source: ACT1 },
  a1c: { area: 'Hunting Grounds', text: 'In a side area with a pit arena.', source: ACT1 },
  a1d: { area: 'Freythorn', text: 'Activate the three small Ritual Altars, then the large one. Kill the King and right-click the Gembloom Skull.', source: ACT1 },
  a1e: { area: 'Ogham Farmlands', text: 'Inside a village hut. Bring the lute to Una in town.', source: ACT1 },
  a1f: { area: 'Ogham Manor', text: 'On the first floor. Read the Psalm of Madness, kill Candlemass, then use the essence for +20 life.', source: ACT1 },
  a1g: { area: 'Mausoleum of the Praetor', text: 'Free Varric from the prison caravan in Clearfell. In the Mausoleum, follow the Rite of Blood marker, click the switch on the pillar outside the Blood Basin room, use the basin and kill the Sanguar Acolyte. Bring the hammer to Varric in town.', source: LEAGUE },
  a2a: { area: 'Keth', text: 'In an underground pit with a checkpoint. Kill her, then right-click the Book of Specialisation.', source: ACT2 },
  a2b: { area: 'Valley of the Titans', text: 'Kill monsters in The Bone Pits until the Sun Clan Relic drops, and in Keth until the Kabala Clan Relic drops. Put both on the Relic Altar near the waypoint.', source: ACT2 },
  a2c: { area: 'Deshar', text: 'Loot the Final Letter from the corpse of Fallen Dekhara. Bring it to Shambrin in the caravan.', source: ACT2 },
  a2d: { area: 'The Spires of Deshar', text: 'Pray at the shrine of the Sisters of Garukhan. The statues around you attack.', source: ACT2 },
  a2e: { area: 'Trial of the Sekhemas', text: 'Kill Balbala behind the Ancient Passage door in the Traitor’s Passage and take her Barya. Use it at the trial, next to the caravan. Clear floor 1 and kill Rattlecage.', source: TRIAL },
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
  act2: [
    { id: 'g2a', area: 'Vastiri Outskirts', kind: 'skill', level: 5, text: 'Kill Rathbreaker, then talk to Zarka.', source: TIPS },
    { id: 'g2b', area: "Traitor's Passage", kind: 'skill', level: 6, text: 'Open the Bell Chest.', source: TIPS },
    { id: 'g2c', area: 'The Halani Gates', kind: 'skill', level: 7, text: 'Kill Jamanra, the Risen King, then talk to Zarka.', source: TIPS },
    { id: 'g2d', area: 'The Bone Pits', kind: 'support', level: 2, text: 'Take the Mastodon Tusks of Iktab and Ekbab. Bring them to Zarka.', source: TIPS },
    { id: 'g2e', area: 'Mastodon Badlands', kind: 'support', text: 'Find the effigy at the Shrine of Bones.', source: TIPS },
    { id: 'g2f', area: 'The Lost City', kind: 'spirit', level: 6, text: 'Open the sarcophagus in the Golden Tomb. Scarabs ambush you.', source: TIPS },
    { id: 'g2g', area: 'Buried Shrines', kind: 'support', level: 2, text: 'Kill Azarian. Bring the Essence of Water to Zarka.', source: TIPS },
    { id: 'g2h', area: 'The Titan Grotto', kind: 'support', level: 2, text: 'Kill Zalmarath. Bring the Flame Ruby to Zarka.', source: TIPS },
    { id: 'g2i', area: 'Path of Mourning', kind: 'support', level: 2, text: 'Find the Hushed Urn.', source: TIPS },
    { id: 'g2j', area: 'Trial of the Sekhemas', kind: 'spirit', text: 'Kill Rattlecage for the first time.', source: TIPS },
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
  act2: { source: ACT2, stops: [
    { area: 'Vastiri Outskirts', how: 'You start here. The caravan (town) follows after Rathbreaker.' },
    { area: 'Mawdun Quarry', how: 'Desert Map in the caravan.' },
    { area: 'Mawdun Mine', how: 'From the Quarry. Free Risu here: she opens gambling and the Currency Exchange.' },
    { area: "Traitor's Passage", how: 'Desert Map, after you find the Halani Gates closed.' },
    { area: 'The Halani Gates', how: 'Through the Traitor’s Passage.' },
    { area: 'Trial of the Sekhemas', wp: true, side: true, how: 'Next to the caravan. Bring Balbala’s Barya.' },
    { area: 'Mastodon Badlands', how: 'Desert Map.' },
    { area: 'The Bone Pits', how: 'From the Badlands.' },
    { area: 'Keth', how: 'Desert Map.' },
    { area: 'The Lost City', how: 'From Keth.' },
    { area: 'Buried Shrines', how: 'From The Lost City.' },
    { area: 'Valley of the Titans', wp: true, how: 'Desert Map.' },
    { area: 'The Titan Grotto', how: 'From the Valley.' },
    { area: 'Deshar', how: 'Desert Map, after you sound the Horn.' },
    { area: 'Path of Mourning', how: 'From Deshar.' },
    { area: 'The Spires of Deshar', how: 'From the Path of Mourning.' },
    { area: 'Dreadnought', how: 'Desert Map.' },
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
  act2: [
    { what: 'Shambrin', text: 'Weapons and armour.', source: ACT2 },
    { what: 'Zarka', text: 'Flasks, jewellery, charms and caster weapons. Disenchants items into orb shards.', source: ACT2 },
    { what: 'Risu', text: 'Gambling and the Currency Exchange, once you free her in the Mawdun Mine.', source: ACT2 },
    { what: 'Sekhema Asala', text: 'Weapons and armour. Buy back what you sold by mistake.', source: ACT2 },
    { what: 'The Hooded One', text: 'Identifies everything for free. Turns a cut gem back into an uncut gem for gold.', source: ACT2 },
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
    act2: [
      'Level 7 gem from Zarka (The Halani Gates): Skewer. Cut it at level 22.',
      'First two level 2 support gems: Volt, then Raging Cry.',
      'Next support gem: a second Rapid Attacks I, for Skewer.',
      'Leave every third socket empty until your first Lesser Jeweller’s Orb, in Act 3.',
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
    act2: [
      'Level 7 gem from Zarka (The Halani Gates): Gas Arrow. Cut it at level 22.',
      'No Vine Arrow yet? Cut it from the level 5 gem from Zarka (Vastiri Outskirts).',
      'Level 2 support gems, in this order: Bursting Plague, Deadly Poison I, Persistent Ground I, Encroaching Ground.',
      'First Uncut Spirit Gem of level 8 or higher, from Deshar onwards: Herald of Plague. Cut it at level 26.',
      'Leave the sockets of Into the Breach empty. Its supports need level 3 gems, from Act 3.',
      'Leave every third socket empty until your first Lesser Jeweller’s Orb, in Act 3.',
    ],
  },
};

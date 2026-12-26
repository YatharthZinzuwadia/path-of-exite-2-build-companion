// Where to find what the guides ask for. Every entry needs a source for game version 1.0 or later.
// A name or id without an entry is not verified yet, so the pages show nothing for it.
import { EXTRAS } from './extras/index.ts';
import type { ActId, Advice, FreeGem, Reward, Source, Stop, Where } from '../lib/types.ts';

export const TIPS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/tips-and-tricks/', 'Free gems, 11 Dec'];
export const ACT1: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-1/', 'Act 1 guide, 12 Dec'];
const ACT1_DATA: Source = ['https://poe2db.tw/us/Act_1', 'Act 1 game data'];
export const ACT2: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-2/', 'Act 2 guide, 12 Dec'];
export const ACT3: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-3/', 'Act 3 guide, Dec 2026'];
export const ACT4: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-4/', 'Act 4 guide, Dec 2026'];
export const ACT5: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-5/', 'Act 5 guide, 12 Dec'];
export const ACT6: Source = ['https://conquestcapped.com/guides/path-of-exile-2/act-6/', 'Act 6 guide, 12 Dec'];
const ENDGAME: Source = ['https://conquestcapped.com/guides/path-of-exile-2/endgame/', 'Endgame guide, 12 Dec'];
const ARBITER: Source = ['https://conquestcapped.com/guides/path-of-exile-2/arbiter-of-ash/', 'Arbiter guide, 12 Dec'];
const ASCENDANCY: Source = ['https://conquestcapped.com/guides/path-of-exile-2/ascendancy-points-guide/', 'Ascendancy guide, 10 Dec'];
const EXPEDITION: Source = ['https://conquestcapped.com/guides/path-of-exile-2/expedition-league-guide/', 'Expedition guide, 12 Dec'];
const BREACH: Source = ['https://conquestcapped.com/guides/path-of-exile-2/breach-league-guide/', 'Breach guide, 12 Dec'];
const PRICES: Source = ['https://poe.ninja/poe2/economy/conquerorsofwraeclast', 'Prices on 25 Dec'];
const QUEST_DATA: Source = ['https://poe2db.tw/us/Treasures_of_Utzaal', 'Quest game data'];
const TRIAL: Source = ['https://ninthskygames.com/en/poe2/guides/poe2-trial-of-the-sekhemas', 'Sekhemas guide, 17 Dec'];
/** The full list, which matches the area pages of the game data site. */
export const REMNANT_LIST: Source = ['https://wikily.gg/path-of-exile-2/expedition/campaign-remnant-bonus-rewards', 'Remnant bonuses'];
const area = (id: string): Source => [`https://pathofexile2.th.gl/db/areas/area_${id}`, 'Game data'];
/** One checked area page per act. */
export const REMNANT_DATA: Partial<Record<ActId, Source>> = { act1: area('act1_the_grelwood'), act2: area('act2_vastiri_outskirts'), act3: area('act3_the_matlan_waterways'), act4: area('act4_isle_of_kin') };
const LEAGUE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/league-quests/', 'League quests, 14 Dec'];
const TRADE_SITE: Source = ['https://www.pathofexile.com/trade2', 'Trade site'];
const TRADING: Source = ['https://conquestcapped.com/guides/path-of-exile-2/poe-2-currency-trading/', 'Trading guide, 13 Dec'];
const DUEL_GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/eviscerate-master-at-arms-build/', 'Duelist guide, 16 Dec'];
const MONK_GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/poisonburst-chayula-build/', 'Monk guide, 16 Dec'];
const DRUID_GUIDE: Source = ['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide', 'Druid guide, 17 Dec'];
export const NPCS: Source = ['https://ninthskygames.com/en/poe2/guides/poe2-npc-guide', 'NPC guide, 18 Dec'];
const GEM_DATA: Source = ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Path of Building data'];
export const GEM_DROPS: Source = ['https://goffmeta.com/poe-2/guides/poe-2-gem-tiers-and-uncut-gems', 'Gem drop levels, 25 Dec'];

/** Lowest area level that drops an uncut gem, by gem level from 1. Spirit gems follow the skill row, from level 4. */
export const SKILL_AREAS = [1, 4, 7, 11, 15, 19, 23, 27, 32, 37, 42, 47, 53, 59, 62];
export const SUPPORT_AREAS = [1, 16, 33, 45, 55];

/** A unique to buy on the trade site, with its price on 25 Dec 2026. */
const unique = (price: string, extra = ''): Where => ({ text: `Buy it with Instant Buyout. It costs about ${price}.${extra}`, map: TRADE_SITE, source: PRICES });
/** A lineage support to buy, and what else drops it. */
const lineage = (price: string, from = ''): Where => ({ text: `Buy it at the Currency Exchange from level 65. It costs about ${price}.${from && ` It also drops from ${from}.`}`, source: PRICES });

/** Uniques, lineage supports, orbs and other materials, by the name on their preview card. */
export const ITEMS: Record<string, Where> = {
  Splinterheart: { text: 'Buy it with Instant Buyout at level 16. It needs 31 Dexterity, so wear a Jade Amulet with it until level 20. You need no unlock to buy. It costs about 1 Exalted Orb. Can’t pay yet? Wear your bow with the highest physical damage.', map: TRADE_SITE, source: TRADING },
  Greentusk: { text: 'Buy two with Instant Buyout before level 41. You need no unlock to buy. One costs about 4 Exalted Orbs (poe.ninja, 25 Dec). Can’t pay yet? Use a one-hand sword and buckler, and parry by hand.', map: TRADE_SITE, source: TRADING },
  'Mace Strike': { text: 'It comes with any two-handed mace.', source: GEM_DATA },
  'Skeletal Warrior': { text: 'It comes with a Rattling Sceptre. Una in town sells caster weapons.', source: NPCS },
  // No price: it was not checked.
  'The Hammer of Faith': { text: 'Buy it with Instant Buyout at level 90.', map: TRADE_SITE, source: TRADING },
  Blackheart: unique('4 Exalted Orbs'),
  Plaguefinger: unique('13 Exalted Orbs'),
  'Nascent Hope': unique('38 Exalted Orbs'),
  'Heart of the Well': unique('1 Divine Orb', ' Pick one with a damage roll.'),
  'The Fall of the Axe': unique('2.3 Divine Orbs'),
  'Rite of Passage': unique('160 Divine Orbs'),
  Headhunter: unique('285 Divine Orbs'),
  "Lavianga's Spirits": { text: 'Buy it with Instant Buyout. It cost about 1.5 Divine Orbs on 16 Dec.', map: TRADE_SITE, source: ['https://conquestcapped.com/guides/path-of-exile-2/ice-shot-deadeye-build/', 'Ranger guide, 15 Dec'] },
  Mageblood: unique('440 Divine Orbs'),
  "Daresso's Passion": lineage('5 Exalted Orbs', 'any monster'),
  "Uruk's Smelting": lineage('12 Exalted Orbs', 'any monster'),
  "Meginord's Pride": lineage('36 Exalted Orbs'),
  "Zerphi's Infamy": lineage('2.3 Divine Orbs', 'Atziri, the Red Queen'),
  "Atalui's Bloodletting": lineage('29 Divine Orbs', 'Maztli, Flesh-Shaper and Ytzara, Blood Oracle'),
  "Arakaali's Lust": lineage('3 Exalted Orbs', 'any monster'),
  "Tacati's Ire": lineage('3 Exalted Orbs', 'any monster'),
  "Khatal's Rejuvenation": lineage('34 Divine Orbs', 'Zahmir, the Blade Sovereign'),
  "Vorana's Siege": lineage('36 Divine Orbs', 'Medved, the Fallen Seer'),
  'Her Declaration': lineage('61 Divine Orbs', 'the Arbiter of Divinity'),
  "Uul-Netol's Embrace": lineage('165 Divine Orbs', 'Xesht, We That Are One'),
  "Craiceann's Rune of Warding": { text: 'Buy it at the Currency Exchange. It costs about 19 Exalted Orbs. You can’t take it out again, so put it in armour you will keep.', source: PRICES },
  "Perfect Jeweller's Orb": { text: 'Buy it at the Currency Exchange. It costs about 131 Exalted Orbs. It also drops in maps.', source: PRICES },
  "Lesser Jeweller's Orb": { text: 'The first is the bonus of the Verisium Remnant in the Mastodon Badlands (Act 2). The second is in the basket at the Orok Campfire in the Sandswept Marsh (Act 3).', source: REMNANT_LIST },
};

/** Campaign checklist items, by their saved id. area is a name in areas.json. */
export const TASKS: Record<string, Where> = {
  a1a: { area: 'Ogham Village', text: 'Take the quest from Renly in town. His tools are in his workshop in Ogham Village. Bring them back to him.', source: ACT1 },
  a1b: { area: 'Clearfell', text: 'Near the middle of Clearfell. Kill her, then right-click the Head of the Winter Wolf. If she kills you, come back one level later.', source: ACT1 },
  a1c: { area: 'Hunting Grounds', text: 'In a side area with a pit arena.', source: ACT1 },
  a1d: { area: 'Freythorn', text: 'Activate the three small Ritual Altars, then the large one. Kill the King and right-click the Gembloom Skull.', source: ACT1 },
  a1e: { area: 'Ogham Farmlands', text: 'In Una’s Hut, a large round hut inside a stone wall. Bring the lute to Una in town.', source: ACT1 },
  a1f: { area: 'Ogham Manor', text: 'On the first floor. Read the Psalm of Madness, kill Candlemass, then use the essence for +20 life.', source: ACT1 },
  a1g: { area: 'Mausoleum of the Praetor', text: 'Free Varric from the prison caravan in Clearfell. In the Mausoleum, follow the Rite of Blood marker, click the switch on the pillar outside the Blood Basin room, use the basin and kill the Sanguar Acolyte. Bring the hammer to Varric in town.', source: LEAGUE },
  a2a: { area: 'Keth', text: 'In an underground pit with a checkpoint. Kill her, then right-click the Book of Specialisation.', source: ACT2 },
  a2b: { area: 'Valley of the Titans', text: 'Kill monsters in The Bone Pits until the Sun Clan Relic drops, and in Keth until the Kabala Clan Relic drops. Put both on the Relic Altar near the waypoint.', source: ACT2 },
  a2c: { area: 'Deshar', text: 'Loot the Final Letter from the corpse of Fallen Dekhara. Bring it to Shambrin in the caravan.', source: ACT2 },
  a2d: { area: 'The Spires of Deshar', text: 'On top of the large round tower. Click the shrine of the Sisters of Garukhan. Guides disagree on whether the statues attack.', source: ACT2 },
  a2e: { area: 'Trial of the Sekhemas', text: 'Kill Balbala behind the door called Ancient Seal in the Traitor’s Passage and take the Barya. Use it at the trial, next to the caravan. Clear floor 1 and kill Rattlecage.', source: TRIAL },
  a3a: { area: 'Jungle Ruins', text: 'Kill it.', source: ACT3 },
  a3b: { area: 'The Venom Crypts', text: 'The entrance is next to the Jungle Ruins waypoint. Bring the Corpse-snake Venom to Servi in town. You also get an Artificer’s Orb.', source: ACT3 },
  a3c: { area: "Jiquani's Machinarium", text: 'Put a Small Soul Core in the Stone Altar to open the hidden room. Kill Blackjaw, then right-click the Flame Core.', source: ACT3 },
  a3d: { area: 'The Azak Bog', text: 'Touch every effigy of the Flameskin Ritual first: it helps against her fire. Kill her, then right-click the Gemrot Skull.', source: ACT3 },
  a3e: { area: 'Aggorat', text: 'Kill Vaal Goliaths until a Sacrificial Heart drops. Put it on the raised blood altar and click the dagger next to it.', source: ACT3 },
  a3f: { area: 'The Temple of Chaos', text: 'Kill Xyclucian in the Chimeral Wetlands and take the Chimeral Inscribed Ultimatum. Use it in the Temple of Chaos, next to the Wetlands.', source: ACT3 },
  a4a: { area: "Journey's End", text: 'Kill Captain Hartlin and bring the Verisium Ingots to Dannig, who makes spikes from them. Drive the spikes into the Karui totems to free Freya, kill Omniphobia, then talk to Tujen in town.', source: ACT4 },
  a4b: { area: 'Halls of the Dead', text: 'Kill Yama the White. Take the Silver Coin into the Trial of the Ancestors and give it to Navali.', source: ACT4 },
  a4c: { area: 'Eye of Hinekora', text: 'First free Matiki from a cage near one of the island bosses. Then pass the three tests here and enter the Silent Hall, behind a checkpoint near the end.', source: ACT4 },
  a4d: { area: 'Halls of the Dead', text: 'The tests of Tawhoa, Tasalio and Ngamahu. You can change the reward later on the Passive Skill screen.', source: ACT4 },
  a4e: { area: 'Isle of Kin', text: 'Kill the Blind Beast, then drink the Sulphite Potion.', source: ACT4 },
  a4f: { area: 'Whakapanu Island', text: 'Bring the Shark Fin to Kaimana on the dock in town.', source: ACT4 },
  a4g: { area: 'Abandoned Prison', text: 'Find the Chapel Key, open the Chapel and use the Goddess of Justice.', source: ACT4 },
  a5a: { area: 'The Cisterns', text: 'Talk to Elwynian, then destroy the Roach Nests on the Waterwheel. Go back to town and drink the Mysterious Vial.', source: ACT5 },
  a5b: { area: 'The Grand Arena', text: 'Summon Cedrus in the Plaza of Patrons, then kill Thrax in the arena. Take Veronica to The Hideaway, then read the Book of Specialisation from Cedrus or Elwynian.', source: ACT5 },
  a5c: { area: 'Blighted Crypt', text: 'A side path in The Hallowed Tombs. Summon Elwynian, destroy the Heart of the Blight, then right-click the Gemcrust Skull.', source: ACT5 },
  a5d: { area: 'Den of Pleasure', text: 'In the Theater of Flesh. Kill Armando and read the book he leaves.', source: ACT5 },
  a6a: { area: "Oriana's Dream", text: 'In the Church of the Fractured. Kill Oriana and read the book.', source: ACT6 },
  a6b: { area: 'Nexus of Nightmare', text: 'Kill the Beast and talk to Doryani. Travel by World Map to The Ziggurat Refuge and talk to Doryani again: that gives the points.', source: ACT6 },
  e1: { area: 'Ziggurat Refuge', text: 'World Map → The Ziggurat Refuge. Talk to Doryani there, then open your first map with a tier 1 Waystone.', source: ENDGAME },
  e2: { area: 'Precursor Fortress', text: 'Run the first Precursor Tower on the Atlas. Then run the Ancient Gateway and the Burning Monolith.', source: ENDGAME },
  e3: { area: 'Precursor Fortress', text: 'Clear the Western Gateway, then open the Western Enigma Chamber with a tier 11 Waystone. You get a Crisis Fragment.', source: ARBITER },
  e4: { area: 'Precursor Fortress', text: 'Clear the Eastern Gateway, then open the Eastern Enigma Chamber with a tier 11 Waystone. You get a Crisis Fragment.', source: ARBITER },
  e5: { area: 'Precursor Fortress', text: 'At the Burning Monolith, walk past the Mysterious Obelisk to the Sealed Passageway. Add your two Crisis Fragments and press Activate.', source: ARBITER },
  e6: { area: 'Precursor Fortress', text: 'Both are inside the Fortress on the Atlas. Run each with a tier 15 Waystone. One death fails the map. Pick up the Origin Spark and the Origin Cradle before you leave.', source: ENDGAME },
  e7: { area: 'Precursor Fortress', text: 'In the centre of the Fortress. Make the Origin Core from the Spark, the Cradle and the Seed. You can retry the story fight without limit.', source: ENDGAME },
  e10: { area: 'Delirium', text: 'Activate a Mirror of Delirium in any map and free Elder Madox. Go to The Withered Willow, then kill five map bosses in the fog.', source: ['https://pathofexile2.th.gl/db/quests/quest_endgameleaguedelirium', 'Quest data'] },
  e8: { text: 'Get a Djinn Barya of level 75 or higher that shows 4 trials: it drops in tier 11+ maps, or buy one on the trade site. Put on relics with Honour Resistance, clear 4 floors of the Trial of the Sekhemas and kill Zarokh.', source: ASCENDANCY },
  e9: { text: 'Do its events in your maps, follow its questline on the Atlas, and kill its boss. The pages Ocean and islands and Breach have every step.', source: ENDGAME },
};

/** What to take, and what it adds to the reward totals. */
type Pick = [text: string, gain?: Reward, source?: Source];
/** Which reward each build takes where a quest offers a choice, by build id and checklist id. */
export const PICKS: Record<string, { source: Source; of: Record<string, Pick> }> = {
  ...Object.fromEntries(Object.entries(EXTRAS).map(([id, { picks }]) => [id, picks])),
  duel: { source: DUEL_GUIDE, of: {
    a2b: ['30% increased Charm Charges gained'],
    a3b: ['25% increased Stun Threshold'],
    a4d: ['Tawhoa: +5 Dexterity. Tasalio: +5% cold resistance. Ngamahu: +5 Strength', { cold: 5 }],
    e9: ['Expedition, to Olroth', undefined, EXPEDITION],
    a4f: ['Rakiata’s Lesson: 15% of Armour also applies to elemental damage'],
    a4g: ['30% increased Life recovery from flasks'],
  } },
  monk: { source: MONK_GUIDE, of: {
    a2b: ['30% increased Charm Charges gained'],
    a3b: ['25% increased Stun Threshold'],
    a4d: ['Tawhoa: +5% lightning resistance. Tasalio: +5% cold resistance. Ngamahu: +5% fire resistance', { light: 5, cold: 5, fire: 5 }],
    e9: ['Breach, to Xesht. It also unlocks Archon of Chayula', undefined, BREACH],
    a4f: ['Kaom’s Lesson: 30% increased Armour, Evasion and Energy Shield'],
    a4g: ['30% increased Life recovery from flasks'],
  } },
  // a4g is derived: the Druid guide doesn't name a pick, both other guides take this one.
  druid: { source: DRUID_GUIDE, of: {
    a2b: ['30% increased Charm Charges gained'],
    a3b: ['25% increased Mana Regeneration Rate'],
    a4d: ['Tawhoa: +5% lightning resistance. Tasalio: +5% cold resistance. Ngamahu: +5% fire resistance', { light: 5, cold: 5, fire: 5 }],
    a4f: ['Rakiata’s Lesson: 15% of Armour also applies to elemental damage'],
    a4g: ['30% increased Life recovery from flasks', undefined, QUEST_DATA],
    e9: ['Expedition, to Olroth', undefined, EXPEDITION],
  } },
};

/** Uncut gems every character gets for free. Ids are saved when ticked: never change them. */
export const FREE_GEMS: Partial<Record<ActId, FreeGem[]>> = {
  act1: [
    { id: 'g1a', area: 'The Riverbank', kind: 'skill', level: 1, text: 'Open the large chest in the middle.', source: ACT1 },
    { id: 'g1b', story: true, area: 'The Riverbank', kind: 'skill', level: 1, text: 'Kill the Bloated Miller and talk to Renly.', source: TIPS },
    { id: 'g1c', area: 'Clearfell', kind: 'skill', level: 1, text: 'Open the Abandoned Stash at the campsite, on the far side from Mud Burrow.', source: TIPS },
    { id: 'g1d', area: 'Mud Burrow', kind: 'support', level: 1, text: 'Kill the Devourer.', source: TIPS },
    { id: 'g1e', area: 'The Grelwood', kind: 'support', level: 1, text: 'Kill Areagne at the Witch Hut. Loot the cauldron there for a free life and mana flask.', source: TIPS },
    { id: 'g1f', area: 'The Grelwood', kind: 'skill', level: 1, text: 'Kill the Brambleghast.', source: TIPS },
    { id: 'g1g', area: 'The Grim Tangle', kind: 'support', level: 1, text: 'Kill the Rotten Druid.', source: TIPS },
    { id: 'g1h', area: 'Tomb of the Consort', kind: 'support', level: 1, text: 'Open the Embattled Trove in a narrow corridor and survive the ambush.', source: TIPS },
    { id: 'g1i', story: true, area: 'Cemetery of the Eternals', kind: 'support', text: 'Finish the quest Sorrow Among Stones.', source: ACT1_DATA },
    { id: 'g1j', area: 'Hunting Grounds', kind: 'support', level: 1, text: 'Find the Dryadic Ritual at the edge and kill the rare treant.', source: TIPS },
    { id: 'g1k', area: 'Freythorn', kind: 'spirit', level: 4, text: 'Kill the King in the Mists.', source: TIPS },
    { id: 'g1l', area: 'Ogham Farmlands', kind: 'skill', text: 'Go to the Crop Circle and kill the rare Feral Mutt.', source: TIPS },
    { id: 'g1m', story: true, area: 'Ogham Village', kind: 'skill', level: 5, text: 'Kill The Executioner, free the prisoner, then talk to Leitis in town.', source: TIPS },
    { id: 'g1n', area: 'The Manor Ramparts', kind: 'support', level: 1, text: 'Cut down the Hanged Man at the Gallows.', source: TIPS },
    { id: 'g1o', story: true, area: 'Ogham Manor', kind: 'support', text: 'Kill Count Geonor.', source: ACT1_DATA },
  ],
  act2: [
    { id: 'g2a', story: true, area: 'Vastiri Outskirts', kind: 'skill', level: 5, text: 'Kill Rathbreaker, then talk to Zarka.', source: TIPS },
    { id: 'g2b', area: "Traitor's Passage", kind: 'skill', level: 6, text: 'Open the Bell Chest.', source: TIPS },
    { id: 'g2c', story: true, area: 'The Halani Gates', kind: 'skill', level: 7, text: 'Kill Jamanra, the Risen King, then talk to Zarka.', source: TIPS },
    { id: 'g2d', story: true, area: 'The Bone Pits', kind: 'support', level: 2, text: 'Take the Mastodon Tusks of Iktab and Ekbab. Bring them to Zarka.', source: TIPS },
    { id: 'g2e', area: 'Mastodon Badlands', kind: 'support', text: 'Find the effigy at the Shrine of Bones.', source: TIPS },
    { id: 'g2f', area: 'The Lost City', kind: 'spirit', level: 6, text: 'Open the sarcophagus in the Golden Tomb. Scarabs ambush you.', source: TIPS },
    { id: 'g2g', story: true, area: 'Buried Shrines', kind: 'support', level: 2, text: 'Kill Azarian. Bring the Essence of Water to Zarka.', source: TIPS },
    { id: 'g2h', story: true, area: 'The Titan Grotto', kind: 'support', level: 2, text: 'Kill Zalmarath. Bring the Flame Ruby to Zarka.', source: TIPS },
    { id: 'g2i', area: 'Path of Mourning', kind: 'support', level: 2, text: 'Find the Hushed Urn.', source: TIPS },
    { id: 'g2j', area: 'Trial of the Sekhemas', kind: 'spirit', text: 'Kill Rattlecage for the first time.', source: TIPS },
  ],
  act3: [
    { id: 'g3a', area: 'Sandswept Marsh', kind: 'skill', level: 9, text: 'Kill Rootdredge.', source: TIPS },
    { id: 'g3b', area: 'The Azak Bog', kind: 'spirit', level: 10, text: 'Kill Ignagduk, then right-click the Gemrot Skull.', source: TIPS },
    // The game data says level 11, one guide says 10, so no level is shown.
    { id: 'g3c', area: 'The Molten Vault', kind: 'skill', text: 'Kill Mektul. Bring the Hammer of Kamasa to Oswald. You also get an Artificer’s Orb.', source: QUEST_DATA },
  ],
  act4: [
    { id: 'g4a', area: 'Isle of Kin', kind: 'support', level: 4, text: 'Kill everything in the Beast Pen.', source: TIPS },
    { id: 'g4b', area: 'Isle of Kin', kind: 'skill', level: 12, text: 'Kill the Blind Beast.', source: QUEST_DATA },
    { id: 'g4c', area: 'Whakapanu Island', kind: 'support', level: 4, text: 'Kill the rare crab in the Crabshell Cavern.', source: TIPS },
    { id: 'g4d', area: 'Whakapanu Island', kind: 'skill', level: 12, text: 'Finish the quest of this island.', source: QUEST_DATA },
    { id: 'g4e', area: 'Shrike Island', kind: 'skill', level: 12, story: true, text: 'Kill the Scourge of the Skies.', source: QUEST_DATA },
    { id: 'g4f', area: 'Solitary Confinement', kind: 'skill', level: 12, story: true, text: 'Kill The Prisoner. The way in is the Abandoned Prison.', source: QUEST_DATA },
    { id: 'g4g', area: "Journey's End", kind: 'skill', level: 13, text: 'Kill Omniphobia, then talk to Tujen.', source: TIPS },
  ],
  act5: [
    { id: 'g5a', area: 'Blighted Crypt', kind: 'skill', level: 14, text: 'After the Gemcrust Skull, talk to Elwynian.', source: ACT5 },
  ],
};

/** The way through each act. side marks an area that branches off the main road; wp marks a waypoint. */
export const ROUTE: Partial<Record<ActId, { source: Source; stops: Stop[] }>> = {
  act1: { source: ACT1, stops: [
    { area: 'The Riverbank', how: 'You start here. Town follows after the Bloated Miller.' },
    { area: 'Clearfell', wp: true, how: 'Leave town.' },
    { area: 'Mud Burrow', side: true, how: 'Entrance on the right side of Clearfell.' },
    { area: 'The Grelwood', wp: true, how: 'Exit near the top right of Clearfell.' },
    { area: 'The Red Vale', wp: true, side: true, how: 'From The Grelwood. Activate the three Obelisks of Rust and kill The Rust King. Take the runes to Renly in town, then break the three Runic Seals at the Tree of Souls.' },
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
    { area: 'Vastiri Outskirts', wp: true, how: 'You start here. The caravan (town) follows after Rathbreaker.' },
    { area: 'Mawdun Quarry', wp: true, how: 'Desert Map in the caravan.' },
    { area: 'Mawdun Mine', wp: true, how: 'From the Quarry. Free Risu here: she opens gambling and the Currency Exchange.' },
    { area: "Traitor's Passage", wp: true, how: 'Desert Map, after you find the Halani Gates closed.' },
    { area: 'The Halani Gates', wp: true, how: 'Through the Traitor’s Passage.' },
    { area: 'Trial of the Sekhemas', wp: true, side: true, how: 'Next to the caravan. Bring Balbala’s Barya.' },
    { area: 'Mastodon Badlands', wp: true, how: 'Desert Map.' },
    { area: 'The Bone Pits', wp: true, how: 'From the Badlands.' },
    { area: 'Keth', wp: true, how: 'Desert Map.' },
    { area: 'The Lost City', wp: true, how: 'From Keth.' },
    { area: 'Buried Shrines', wp: true, how: 'From The Lost City.' },
    { area: 'Valley of the Titans', wp: true, how: 'Desert Map.' },
    { area: 'The Titan Grotto', wp: true, how: 'From the Valley.' },
    { area: 'Deshar', wp: true, how: 'Desert Map, after you sound the Horn.' },
    { area: 'Path of Mourning', wp: true, how: 'From Deshar.' },
    { area: 'The Spires of Deshar', wp: true, how: 'From the Path of Mourning.' },
    { area: 'Dreadnought', wp: true, how: 'Desert Map.' },
  ] },
  act3: { source: ACT3, stops: [
    { area: 'Sandswept Marsh', wp: true, how: 'You start here. Cross it to reach town.' },
    { area: 'Jungle Ruins', wp: true, how: 'Leave town.' },
    { area: 'The Venom Crypts', wp: true, side: true, how: 'Entrance next to the Jungle Ruins waypoint.' },
    { area: 'Infested Barrens', wp: true, how: 'From the Jungle Ruins.' },
    { area: 'Chimeral Wetlands', wp: true, how: 'From the Infested Barrens.' },
    { area: 'The Temple of Chaos', side: true, how: 'From the Chimeral Wetlands. Bring the Ultimatum from Xyclucian.' },
    { area: "Jiquani's Machinarium", wp: true, how: 'From the Wetlands, past Xyclucian.' },
    { area: "Jiquani's Sanctum", wp: true, how: 'From the Machinarium.' },
    { area: 'The Matlan Waterways', wp: true, how: 'Bring the Large Soul Core to the Stone Altar in the Jungle Ruins and summon Alva there.' },
    { area: 'The Azak Bog', wp: true, side: true, how: 'Entrance in The Matlan Waterways.' },
    { area: 'The Drowned City', wp: true, how: 'Drain the water, then talk to Alva at the foot of the Ziggurat.' },
    { area: 'The Molten Vault', wp: true, side: true, how: 'From The Drowned City.' },
    { area: 'Apex of Filth', wp: true, how: 'From The Drowned City.' },
    { area: 'Temple of Kopec', how: 'From the Ziggurat, after you bring Alva the idol from the Apex of Filth.' },
    { area: 'Utzaal', wp: true, how: 'Through Alva’s time portal in the Ziggurat.' },
    { area: 'Aggorat', wp: true, how: 'From Utzaal.' },
    { area: 'The Black Chambers', wp: true, how: 'From Aggorat.' },
  ] },
  act4: { source: ACT4, stops: [
    { area: 'Isle of Kin', wp: true, how: 'Take the Boat Charter from Rog. Makoru sails you to every island.' },
    { area: 'Volcanic Warrens', wp: true, how: 'After the Isle of Kin.' },
    { area: 'Kedge Bay', wp: true, how: 'By boat.' },
    { area: "Journey's End", wp: true, how: 'After Kedge Bay.' },
    { area: 'Abandoned Prison', wp: true, how: 'By boat.' },
    { area: 'Solitary Confinement', wp: true, how: 'After the Abandoned Prison.' },
    { area: 'Whakapanu Island', wp: true, how: 'By boat.' },
    { area: 'Singing Caverns', wp: true, how: 'After Whakapanu Island. Look for Matiki’s cage near the island bosses. Matiki on the ship opens the Eye of Hinekora.' },
    { area: 'Shrike Island', wp: true, how: 'By boat.' },
    { area: 'Eye of Hinekora', wp: true, how: 'By boat, once Matiki is on the ship.' },
    { area: 'Halls of the Dead', wp: true, how: 'After the Eye of Hinekora.' },
    { area: 'Arastas', wp: true, how: 'By boat.' },
    { area: 'The Excavation', wp: true, how: 'After Arastas.' },
    { area: 'Ngakanu', wp: true, how: 'By boat.' },
    { area: 'Heart of the Tribe', wp: true, how: 'After Ngakanu.' },
  ] },
  act5: { source: ACT5, stops: [
    { area: 'Oriath Harbour', wp: true, how: 'Sail from Kingsmarch, after you kill Tavakai. The Hideaway (town) is next to it.' },
    { area: 'Slums of Theopolis', how: 'From The Hideaway.' },
    { area: 'The Cisterns', wp: true, how: 'From the Slums.' },
    { area: 'Plaza of Patrons', wp: true, how: 'From The Cisterns.' },
    { area: 'The Grand Arena', wp: true, side: true, how: 'From the Plaza, after you summon Cedrus there.' },
    { area: 'Eternal Pantheon', wp: true, how: 'From the Plaza of Patrons.' },
    { area: 'The Hallowed Tombs', wp: true, how: 'From the Eternal Pantheon.' },
    { area: 'Blighted Crypt', wp: true, side: true, how: 'Down the stairs covered in roots in The Hallowed Tombs.' },
    { area: 'Gardens of Cecilia', wp: true, how: 'From The Hallowed Tombs.' },
    { area: 'Fallen Estates', wp: true, how: 'From the Gardens.' },
    { area: 'Den of Pleasure', wp: true, side: true, how: 'A side entrance in the Fallen Estates.' },
    { area: 'Estate of the High Templar', wp: true, how: 'From the Fallen Estates.' },
    { area: 'The Undercroft', wp: true, how: 'From the Estate.' },
    { area: 'Cradle of the Nine', wp: true, how: 'From The Undercroft.' },
    { area: 'The Procession Hall', wp: true, how: 'From the Cradle.' },
    { area: 'Noble Terraces', wp: true, how: 'From The Procession Hall.' },
    { area: 'Square of the Saviour', wp: true, how: 'From the Noble Terraces.' },
  ] },
  act6: { source: ACT6, stops: [
    { area: 'Corrupted Expanse', wp: true, how: 'From town.' },
    { area: "Asala's Dream", wp: true, how: 'From the Corrupted Expanse. Do the three dreams in any order.' },
    { area: "Doryani's Dream", wp: true, how: 'From the Corrupted Expanse.' },
    { area: "Tavakai's Dream", wp: true, how: 'From the Corrupted Expanse.' },
    { area: "Oriana's Dream", wp: true, how: 'From the Corrupted Expanse, after the three dreams.' },
    { area: 'Domain of the Beast', wp: true, how: 'From Oriana’s Dream.' },
    { area: 'Nexus of Nightmare', wp: true, how: 'From the Domain of the Beast.' },
  ] },
};

/** Landmarks to look for in an area. The layout of every area is random, so there is no fixed map. */
export const LOOK_SOURCE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/campaign-speedrun/', 'Landmarks, 13 Dec'];
export const LOOK: Record<string, string> = {
  'The Riverbank': 'Walk up the shore. The Bloated Miller is at the end.',
  'Clearfell': 'Beira is near the middle: follow the singing.',
  'The Grelwood': 'The Red Vale entrance is usually by the Brambleghast’s arena.',
  'The Red Vale': 'The three Obelisks of Rust sit on a wide loop.',
  'The Grim Tangle': 'The path runs straight to the Cemetery.',
  'Cemetery of the Eternals': 'The ring sarcophagus is along the zone edge. Memorial Gate: next to Lachlann the Lost.',
  'Hunting Grounds': 'Check the corners. Crowbell is behind a wooden swing gate by a sunken arena.',
  'Freythorn': 'Each finished ritual leaves a dark trail to the next one.',
  'Ogham Farmlands': 'Follow the main road to the blockage. Una’s Hut is behind it: a large round hut inside a stone wall.',
  'Ogham Village': 'Renly’s tools are in the big building with the anvil sign.',
  'Ogham Manor': 'Candlemass on floor 1, Count Geonor on the top floor.',
  'Vastiri Outskirts': 'Spears in the ground point to Rathbreaker.',
  'Mawdun Quarry': 'Cross only bridges with a checkpoint before them.',
  'Mawdun Mine': 'Starts with an elevator ride down.',
  "Traitor's Passage": 'Balbala is past the Decree of Imprisonment, a pillar with a checkpoint.',
  'The Halani Gates': 'Three gates; the third is broken.',
  'Mastodon Badlands': 'The exit is along the outer wall.',
  'The Bone Pits': 'Follow the checkpoint wall; at the second checkpoint switch to the side opposite your entrance.',
  'Keth': 'Head the way the entrance faces. Kabala: pit with a checkpoint near the middle.',
  'The Lost City': 'The Golden Tomb is a sarcophagus in a sunken area.',
  'Buried Shrines': 'The ring offering is a room with two doors just before the boss.',
  'Valley of the Titans': 'Relic Altar next to the waypoint; each Ancient Seal is beside a Titan statue.',
  'Deshar': 'Final Letter at the foot of a round building. The brick path leads to the exit.',
  'The Spires of Deshar': 'Keep in line with the entrance; at a fork take the checkpoint side to the Sisters.',
  'Sandswept Marsh': 'The Orok Campsite is the camp with a fire.',
  'Jungle Ruins': 'Silverfist roams a ring of stone ruins. Venom Crypts door is by the waypoint.',
  'Infested Barrens': 'The Chimeral Wetlands exit is along the outer wall.',
  "Jiquani's Machinarium": 'First Small Soul Core: one of the two side rooms by the entrance.',
  "Jiquani's Sanctum": 'Medium Soul Cores lie towards the left and right generators.',
  'The Matlan Waterways': 'The waypoint is half to two thirds of the way through.',
  'The Azak Bog': 'Effigies stand in the open area before Ignagduk.',
  'Apex of Filth': 'The Queen of Filth is in the centre.',
  'Temple of Kopec': 'The stairs up are in the corners.',
  'Utzaal': 'Follow the main road to Viper Napuatzi.',
  'The Black Chambers': 'Doryani waits in the Testing Pit.',
  'Abandoned Prison': 'The Chapel is on the way down.',
  'Eye of Hinekora': 'The Silent Hall is behind a checkpoint near the end.',
  'Arastas': 'Two golden bells near the end: Town Square and Cliffside.',
  'The Cisterns': 'The Waterwheel is the big wheel in the water channels, marked on the map.',
  'The Hallowed Tombs': 'A side path leads to the Blighted Crypt.',
  'Fallen Estates': 'A side entrance leads to the Den of Pleasure.',
  'Estate of the High Templar': 'Four Busts around the estate; the plinths are in the Dining Hall.',
  'Noble Terraces': 'The lever after Magnus opens the Sea Gate.',
  'Domain of the Beast': 'Essence crystals line the way to the Beast.',
};

const TOWN2: Source = ['https://allthings.how/path-of-exile-2-ardura-caravan/', 'The caravan, 23 Dec'];
const TOWN1: Source = ['https://allthings.how/path-of-exile-2-act-1-vendors/', 'Act 1 town, 22 Dec'];
/** Who does what in each town. */
export const VENDORS: Partial<Record<ActId, Advice[]>> = {
  act1: [
    { what: 'Renly', at: ['At the forge, on the north-west edge.', TOWN1], text: 'Weapons, armour, quivers and belts. Swaps Blank Runes for real ones. Check his stock at levels 5, 10 and 15.', source: NPCS },
    { what: 'Una', at: ['At her hut, a few steps east of the Stash.', TOWN1], text: 'Flasks, rings, amulets, charms and caster weapons. Disenchants items into orb shards.', source: NPCS },
    { what: 'Finn', at: ['Left of the Stash.', TOWN1], text: 'Gambling for unidentified gear, and the Currency Exchange.', source: NPCS },
    { what: 'The Hooded One', at: ['Next to Una’s hut, once healed.', TOWN1], text: 'Identifies everything for free. Turns a cut gem back into an uncut gem for gold.', source: NPCS },
    { what: 'Varric', at: ['North-east of the big fire, once you free him.', TOWN1], text: 'Reforging Bench, after Forged in Blood.', source: LEAGUE },
  ],
  act2: [
    { what: 'Shambrin', at: ['Middle wagon.', TOWN2], text: 'Weapons and armour.', source: ACT2 },
    { what: 'Zarka', at: ['Middle wagon.', TOWN2], text: 'Flasks, jewellery, charms and caster weapons. Disenchants items into orb shards.', source: ACT2 },
    { what: 'Risu', at: ['In Sekhema Asala’s room.', TOWN2], text: 'Gambling and the Currency Exchange, once you free her in the Mawdun Mine.', source: ACT2 },
    { what: 'Sekhema Asala', at: ['In the front wagon, next to the Desert Map.', TOWN2], text: 'Weapons and armour. Buy back what you sold by mistake.', source: ACT2 },
    { what: 'The Hooded One', text: 'Identifies everything for free. Turns a cut gem back into an uncut gem for gold.', source: ACT2 },
  ],
  act3: [
    { what: 'Oswald', at: ['In the upper part of the camp, near the way to the Jungle Ruins.', ['https://www.gamingdeputy.com/france/path-of-exile-2-golden-emblem/', 'Golden Emblem (French), 16 Dec']], text: 'Armour and melee weapons. Sell him your golden idols.', source: ACT3 },
    { what: 'Servi', text: 'Flasks, charms, jewellery and caster weapons. Disenchants items into orb shards.', source: ACT3 },
    { what: 'Alva', text: 'Gambling and the Currency Exchange.', source: ACT3 },
    { what: 'Doryani', text: 'Rings, amulets, belts, staves and wands.', source: ACT3 },
    { what: 'The Hooded One', text: 'Identifies everything, refunds passives, and turns a cut gem back into an uncut gem.', source: ACT3 },
    { what: 'Gwendolyn Albright (hidden)', text: 'Armour. In the Troubled Camp in the Jungle Ruins. New stock at every level.', source: ACT3 },
    { what: 'Sebastian Carroway (hidden)', text: 'Weapons. In the Troubled Camp in the Infested Barrens. New stock at every level.', source: ACT3 },
    { what: 'Cauldron Keeper (hidden)', text: 'Jewellery and caster gear. In the Apex of Filth.', source: ACT3 },
  ],
  act4: [
    { what: 'Dannig', text: 'Weapons and armour. Swaps Blank Greater Runes for real ones.', source: ACT4 },
    { what: 'Rog', text: 'Charms and general goods. Disenchants items into orb shards.', source: ACT4 },
    { what: 'Tujen', text: 'Gambling for unidentified gear.', source: ACT4 },
    { what: 'Ange', text: 'Currency Exchange. Finish her quest Hostile Takeover to open player trading and your hideout.', source: ['https://games.gg/path-of-exile-2/guides/path-of-exile-2-how-to-unlock-currency-exchange-and-trade/', 'Trade guide, 12 Dec'] },
    { what: 'Kaimana', text: 'Jewellery, on the dock.', source: ACT4 },
    { what: 'Servitor Marius', text: 'Caster gear, in Arastas. Buy back what you sold by mistake.', source: ACT4 },
    { what: 'Ruhaki', text: 'Weapons and armour, in Ngakanu.', source: ACT4 },
  ],
  act5: [
    { what: 'Cedrus', text: 'One-hand swords, two-hand swords and armour.', source: NPCS },
    { what: 'Elwynian', text: 'General goods. Disenchants items into orb shards.', source: NPCS },
    { what: 'The Hooded One', text: 'Identifies everything for free. Turns a cut gem back into an uncut gem for gold.', source: NPCS },
    { what: 'Gambling and the Currency Exchange', text: 'Not in this town. Take the waypoint to Alva in the Ziggurat Encampment (Act 3).', source: NPCS },
  ],
  act6: [
    { what: 'Delwyn', text: 'Weapons and armour.', source: NPCS },
    { what: 'Zarka', text: 'Flasks and general goods. Disenchants items into orb shards.', source: NPCS },
    { what: 'Hilda', text: 'Gambling and the Currency Exchange. Buy back what you sold by mistake.', source: NPCS },
    { what: 'The Hooded One', text: 'Identifies everything for free. Turns a cut gem back into an uncut gem for gold.', source: NPCS },
  ],
  maps: [
    { what: 'Doryani', text: 'Waystones, one tier below your best finished map. New stock at every level. Rings, amulets and belts too.', source: NPCS },
    { what: 'Alva and Ange', text: 'Gambling and the Currency Exchange. Ange also manages your shop.', source: NPCS },
    { what: 'Oswald', text: 'Armour and melee weapons.', source: NPCS },
    { what: 'Zolin', text: 'Flasks and general goods. Disenchants items into orb shards.', source: NPCS },
    { what: 'The Hooded One', text: 'Identifies everything, turns a cut gem back into an uncut gem, and refunds Atlas passives.', source: NPCS },
    { what: 'Hilda', text: 'Gambling and the Currency Exchange. Buy back what you sold by mistake.', source: NPCS },
    { what: 'Zelina', text: 'General goods and the books for the Ritual tree. Zolin has the ones for the Breach tree.', source: NPCS },
    { what: 'Ailith', text: 'Buys and sells. Gives you the Breach Tablet.', source: NPCS },
    { what: 'Elder Madox', text: 'Your Delirium rewards.', source: NPCS },
    { what: 'Aoife', text: 'Lets you choose maps for Ritual.', source: NPCS },
    { what: 'Jado', text: 'Gives the tasks for the anomaly maps.', source: NPCS },
    { what: 'Farrow', text: 'Starts the Expedition quest after your first Expedition in a map.', source: ['https://pathofexile2.th.gl/db/quests/quest_endgameleagueexpedition', 'Quest data'] },
  ],
};

/** What each build cuts its uncut gems into, by build id. Follows the build's own gem list. */
export const CUTS: Record<string, Partial<Record<ActId, string[]>>> = {
  ...Object.fromEntries(Object.entries(EXTRAS).map(([id, { cuts }]) => [id, cuts])),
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
      'First two level 2 support gems: Raging Cry, then Volt. Volt needs the third socket of Charged Slash.',
      'Next support gem: a second Rapid Attacks I, for Skewer.',
      'Spirit gem from The Lost City: War Banner. Switch it on at level 41.',
    ],
    act3: [
      'Gem from Oswald (The Molten Vault): Eviscerate. Cut it at level 41. Does it read level 10? Use your first level 11 drop instead, from the Temple of Kopec onwards.',
      'Any spare Uncut Skill Gem: Engage. Its level does not matter.',
      'Spirit gem from Ignagduk: keep it uncut for Overwhelming Presence.',
      'Support gems, in this order: Heightened Charges, Momentum, Charge Profusion I, Vampirism, Close Combat I. Close Combat I needs level 3.',
      'First level 4 support gems, from The Black Chambers onwards: two Rapid Attacks II, then Rage II, then Echoing Cry.',
    ],
    act4: [
      'No Eviscerate yet? Cut it from your first level 12 gem.',
      'Level 13 gem from Tujen: keep it uncut for Sandblast. Cut it at level 52.',
      'Level 4 support gems, in this order: two Rapid Attacks II (Engage and Skewer), Rage II, Echoing Cry.',
    ],
    act5: [
      'Level 13 gem from Tujen: Sandblast. Cut it at level 52.',
      'Level 14 gem from Elwynian: raise Eviscerate.',
      'First spare spirit gem: Scavenged Plating. Switch it on at level 65.',
      'Level 5 support gems, in this order: Rageforged II, two Charge Profusion II (Engage and Rending Dash), Rage III, two Life Leech III (Slicing Winds and Rending Dash). They are for the level 65 setup.',
    ],
    act6: [
      'Every better skill gem: raise Eviscerate.',
      'Level 5 support gems: finish the list of Act 5.',
    ],
  },
  monk: {
    act1: [
      'First two Uncut Skill Gems: Poisonburst Arrow and Shroud.',
      'First Uncut Skill Gem of level 3 or higher: Vine Arrow.',
      'Level 5 gem from Leitis: Toxic Growth. Cut it at level 14.',
      'Spirit gem from the King in the Mists: Plague Bearer.',
      'Uncut Support Gems, in this order: Escalating Poison, Prolonged Duration I, Swift Affliction I, Concentrated Area, a second Escalating Poison, Magnified Area I, then Rapid Attacks I and Conceal for Shroud.',
      'Bursting Plague needs a level 2 support gem. It waits for Act 2.',
    ],
    act2: [
      'Level 7 gem from Zarka (The Halani Gates): Gas Arrow. Cut it at level 22.',
      'No Vine Arrow yet? Cut it from the level 5 gem from Zarka (Vastiri Outskirts).',
      'Level 2 support gems, in this order: Bursting Plague, Deadly Poison I, Persistent Ground I, Encroaching Ground.',
      'Spirit gem from The Lost City: Wind Dancer. Switch it on once you have 90 Spirit.',
      'First Uncut Spirit Gem of level 8 or higher, from Deshar onwards: Herald of Plague. Cut it at level 26.',
      'Leave the sockets of Into the Breach empty. Its supports need level 3 gems, from Act 3.',
      'Leave every third socket empty until your first Lesser Jeweller’s Orb, from the Buried Shrines.',
    ],
    act3: [
      'Level 9 gem from Rootdredge: Despair. Cut it at level 31.',
      'Spirit gem from Ignagduk: Herald of Plague. Already have it? Cut Blasphemy.',
      'Level 3 support gems, in this order: Harmonic Remnants II, Deliberation, Remnant Potency.',
      'First level 4 support gems, from The Black Chambers onwards: Deadly Poison II, Abundant Remnants II, Long Fuse I.',
    ],
    act4: [
      'Level 4 support gems, in this order: Deadly Poison II, Abundant Remnants II, Long Fuse I.',
      'Chaos Mastery needs a level 5 support gem. It waits for areas of level 55.',
    ],
    act5: [
      'Level 14 gem from Elwynian: raise Poisonburst Arrow.',
      'Spirit from the Gemcrust Skull: switch on Wind Dancer. Not cut yet? Cut it now.',
      'First level 5 support gem: Chaos Mastery, for Plague Bearer.',
      'Next level 5 support gems, in this order: Long Fuse II, Stoicism II, a second Chaos Mastery, Remnant Resonance, Blinding Potency, Life Leech III, Persistent Ground II, Rage III. They are for the level 65 setup.',
    ],
    act6: [
      'Every better skill gem: raise Poisonburst Arrow.',
      'Level 5 support gems: finish the list of Act 5.',
    ],
  },
  druid: {
    act1: [
      'First two Uncut Skill Gems: Entangle and Contagion.',
      'Spirit gem from the King in the Mists: Ravenous Swarm.',
      'Level 5 gem from Leitis: Bonestorm. Cut it at level 14.',
      'Uncut Support Gems, in this order: Rage I, Controlled Destruction, Unleash, Magnified Area I, Rapid Attacks I, Corrosion, Burgeon I, a second Controlled Destruction.',
    ],
    act2: [
      'Level 5 gem from Zarka (Vastiri Outskirts): Thunderstorm.',
      'Level 7 gem from Zarka (The Halani Gates): keep it uncut. It becomes Spell Totem at level 34.',
      'Level 2 support gems, in this order: Living Lightning I, Accelerated Growth, Considered Casting.',
      'Keep one more level 2 support gem uncut for Brutality II at level 52.',
      'Level 1 support gems: Rapid Casting I, then Escalating Poison.',
    ],
    act3: [
      'The level 7 gem you kept: Spell Totem, when you take Ancestral Bond at level 34. Put Entangle inside.',
      'Level 9 gem from Rootdredge: Thrashing Vines.',
      'Level 3 support gems, in this order: Urgent Totems II, Prolonged Duration II.',
      'Level 1 support gems: Concentrated Area, then another Controlled Destruction.',
    ],
    act4: [
      'Level 13 gem from Tujen: keep it uncut for Ancestral Warrior Totem at level 52.',
      'Keep three more uncut for level 52: a level 12 gem for Sunder, a level 7 or higher for Leap Slam, a level 3 or higher for Armour Breaker.',
      'Level 4 support gems, in this order: Heavy Swing and Efficiency II, both for level 52. Then Burgeon II.',
      'Next level 3 support gem: Magnified Area II.',
    ],
    act5: [
      'Level 14 gem from Elwynian: raise Sunder.',
      'Level 5 support gems: Holy Descent for Leap Slam. Then Heft, Ancestral Call II: they are for the level 65 setup.',
    ],
    act6: [
      'Every better skill gem: raise Sunder, then Ancestral Warrior Totem.',
      'Level 5 support gems: finish the list of Act 5.',
    ],
    maps: [
      'First spare level 2 support gem: Font of Mana, for Ancestral Warrior Totem.',
      'Level 4 support gems, in this order: Rapid Casting II, two Rapid Attacks II.',
      'Level 3 support gems, in this order: Prolonged Duration II, Magnified Area II, Break Posture. Move the ones you already cut.',
      'Level 14 spirit gem: Berserk. Switch it on at level 90 with Vitality I.',
    ],
  },
};

/** The bonus of an area's Verisium Remnant, the first time you do it. */
export const REMNANTS: Record<string, string> = {
  'The Grelwood': 'Lesser Ward Rune', 'The Grim Tangle': 'Uncut Skill Gem (level 3)', 'Mausoleum of the Praetor': 'Regal Orb', 'Tomb of the Consort': 'Artificer’s Orb', 'Hunting Grounds': 'Exalted Orb',
  Freythorn: 'Uncut Support Gem (level 1)', 'Ogham Village': 'Runic Alloy', 'The Manor Ramparts': 'Uncut Skill Gem (level 5)', 'Ogham Manor': 'Orb of Alchemy',
  'Vastiri Outskirts': 'Uncut Spirit Gem (level 5)', 'The Halani Gates': 'Gemcutter’s Prism', 'Mastodon Badlands': 'Lesser Jeweller’s Orb', 'The Titan Grotto': 'Uncut Support Gem (level 2)', 'Mawdun Mine': 'Exalted Orb',
  'The Matlan Waterways': 'Uncut Spirit Gem (level 10)', 'Jungle Ruins': 'Uncut Support Gem (level 3)', 'The Venom Crypts': 'Uncut Skill Gem (level 9)', "Jiquani's Machinarium": 'Artificer’s Orb', 'The Drowned City': 'Medved’s Crest of the Circle', 'Temple of Kopec': 'Uncut Spirit Gem (level 11)', Aggorat: 'Uncut Skill Gem (level 11)',
  'Isle of Kin': 'Gemcutter’s Prism', 'Kedge Bay': 'Uncut Support Gem (level 4)', 'Eye of Hinekora': 'Chaos Orb', Ngakanu: 'Greater Jeweller’s Orb',
};

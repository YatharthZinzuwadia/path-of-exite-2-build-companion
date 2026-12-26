import type { ActId, Activity, Source } from '../lib/types.ts';
import { ACT1, ACT2, ACT3, ACT4, ACT5, ACT6, TIPS } from './where.ts';

const MISSABLES: Source = ['https://eso-ui.com/news/path-of-exile-2-act-5-act-6-missables/', 'Player reports, 21 Dec'];
const MAP4: Source = ['https://pathofexile2guide.com/map/act-4/', 'Act 4 map guide'];
const SECRETS4: Source = ['https://outputlag.com/guides/path-of-exile-2-act-4-secrets-bosses-kingsmarch-missables/', 'Act 4 secrets, 25 Dec'];
const OVERGEAR4: Source = ['https://overgear.com/guides/poe-2/act-4-walkthrough/', 'Act 4 walkthrough, 14 Dec'];
const LEVELING4: Source = ['https://domistae.github.io/poe2-leveling/poe2_act4_guide.html', 'Act 4 leveling guide'];
const SHOWGAMER4: Source = ['https://showgamer.com/en/prohozhdeniya-igr/9655-prohozhdenie-path-of-exile-2-akt-4-vse-zadaniya-i-bossy', 'Act 4 quests, 15 Dec'];

// Everything to do in an area beyond what other files already hold, in the order to do it: secrets, side areas,
// named enemies, people, chests, items. Checklist items, free gems and bosses are added by src/lib/areas.ts; an
// entry with the id of one of those replaces it. Ids are saved ticks: never rename them.
// Areas are spelled as in areas.json. Maps have no list there, so any name works.
export const ACTIVITIES: Partial<Record<ActId, Activity[]>> = {
  act1: [
    { id: 'x-1-cemetery-of-the-et-ring', area: 'Cemetery of the Eternals', name: 'Ancient Ruins grave', kind: 'item', spot: 'A sarcophagus along the edge of the area.', steps: ['Find the Ancient Ruins grave site.', 'Take the ring.'], get: 'Iron Ring or Lazuli Ring', sources: [TIPS] },
    { id: 'x-1-freythorn-charm', area: 'Freythorn', name: 'Ominous Altars', kind: 'item', steps: ['Finish the altars in Freythorn.', 'Talk to Finn in Clearfell Encampment and pick one charm.'], get: 'Ruby, Sapphire or Topaz Charm', sources: [ACT1] },
  ],
  act2: [
    { id: 'x-2-mawdun-quarry-cache', area: 'Mawdun Quarry', name: 'Faridun War Cache', kind: 'chest', spot: 'A checkpoint just after a bridge.', steps: ['Look around the checkpoint and open the cache.'], get: 'Artificer’s Orb', sources: [ACT2] },
    { id: 'x-2-mawdun-mine-essence', area: 'Mawdun Mine', name: 'Essence before the boss', kind: 'item', steps: ['Pick it up just before the boss room.'], get: 'Lesser Essence of Insulation', sources: [ACT2] },
    { id: 'x-2-keth-shrine', area: 'Keth', name: 'Abandoned shrine', kind: 'event', spot: 'An abandoned shrine.', steps: ['Go to the shrine and kill the sand monsters that ambush you.'], get: 'Magic amulet', sources: [ACT2] },
    { id: 'x-2-the-lost-city-beetle', area: 'The Lost City', name: 'Ninth Treasure of Keth', kind: 'rare', spot: 'A long hallway with a rare beetle.', steps: ['Kill the beetle.'], get: 'Ruby, Emerald or Sapphire jewel', sources: [ACT2] },
    { id: 'x-2-buried-shrines-ring', area: 'Buried Shrines', name: 'Elemental Offering', kind: 'item', spot: 'A room with two doors, just before the boss.', steps: ['Choose one ring. Take the Ruby Ring if you are short of fire resistance.'], get: 'Ruby, Sapphire or Topaz Ring', sources: [ACT2] },
    { id: 'x-2-the-titan-grotto-sword', area: 'The Titan Grotto', name: 'Titan’s Sword', kind: 'item', steps: ['Find the Titan’s Sword and take the rune.'], get: 'A rune', sources: [ACT2] },
    { id: 'x-2-deshar-unremembered', area: 'Deshar', name: 'The Unremembered', kind: 'item', spot: 'A skeleton at the edge of the area.', steps: ['Loot the skeleton.'], get: 'Artificer’s Orb', sources: [ACT2] },
  ],
  act3: [
    { id: 'x-3-sandswept-marsh-orok', area: 'Sandswept Marsh', name: 'Orok Campfire', kind: 'event', spot: 'A camp with a fire.', steps: ['Kill Garkam and Ranbu.', 'Open the basket at the campfire.'], get: 'Lesser Jeweller’s Orb, the first guaranteed one', sources: [ACT3] },
    { id: 'x-3-sandswept-marsh-tree', area: 'Sandswept Marsh', name: 'The Hanging Tree', kind: 'item', steps: ['Loot the ring there.'], get: 'Magic ring', sources: [ACT3] },
    { id: 'x-3-jungle-ruins-camp', area: 'Jungle Ruins', name: 'Troubled Camp', kind: 'chest', spot: 'A camp with a hidden trader, Gwendolyn Albright.', steps: ['Open the chest.', 'Look at the armour Gwendolyn sells. The stock changes at every level.'], get: 'Rare gloves', sources: [ACT3] },
    { id: 'x-3-infested-barrens-camp', area: 'Infested Barrens', name: 'Troubled Camp', kind: 'chest', spot: 'A camp with a hidden trader, Sebastian Carroway.', steps: ['Open the chest.', 'Look at the weapons Sebastian sells. The stock changes at every level.'], get: 'Rare boots', sources: [ACT3] },
    { id: 'x-3-chimeral-wetlands-bloom', area: 'Chimeral Wetlands', name: 'Toxic Bloom', kind: 'item', spot: 'A field of flowers.', steps: ['Loot the amulet in the field.'], get: 'Magic amulet', sources: [ACT3] },
    { id: 'x-3-chimeral-wetlands-camp', area: 'Chimeral Wetlands', name: 'Ravaged Camp', kind: 'chest', steps: ['Open the chests.'], get: 'Rare body armour', sources: [ACT3] },
    { id: 'x-3-jiquanis-sanctum-altar', area: "Jiquani's Sanctum", name: 'Paquate’s Mechanism', kind: 'puzzle', spot: 'A corruption altar. It works like a Vaal Orb.', steps: ['Put only a spare item in it. Never one you wear: it can be ruined.'], get: 'A corrupted item', sources: [ACT3] },
    { id: 'x-3-the-matlan-waterwa-hut', area: 'The Matlan Waterways', name: 'Narag’s Hut', kind: 'room', spot: 'An arch of hanging skulls.', steps: ['Go past the arch and loot the hut.'], get: 'Rare weapon', sources: [ACT3] },
    { id: 'x-3-the-matlan-waterwa-corpse', area: 'The Matlan Waterways', name: 'Ravaged Corpse', kind: 'item', steps: ['Loot the corpse.', 'Take what you find to Servi in Ziggurat Encampment.'], get: 'Rare belt', sources: [ACT3] },
    { id: 'x-3-the-azak-bog-spear', area: 'The Azak Bog', name: 'Ignagduk’s Ghastly Spear', kind: 'item', steps: ['Pick up the spear.', 'Take it to Servi in Ziggurat Encampment.'], get: 'Magic charm', sources: [ACT3] },
    { id: 'x-3-apex-of-filth-trader', area: 'Apex of Filth', name: 'Cauldron Keeper', kind: 'person', steps: ['Find the hidden trader and look at the jewellery and caster gear.'], sources: [ACT3] },
  ],
  act4: [
    { id: 'x-4-isle-of-kin-fossil', area: 'Isle of Kin', name: 'Fossilised Formation', kind: 'chest', secret: true, spot: 'The old mine. The map marks it as Doomed Mine.', steps: ['Go to the mine marker.', 'Open the chest called Fossilised Formation.'], get: 'Lesser Jeweller’s Orb and gold', reward: 'fixed', worth: { yes: true, why: 'the orb is guaranteed.' }, sources: [ACT4, TIPS, MAP4] },
    { id: 'x-4-isle-of-kin-spire', area: 'Isle of Kin', name: 'Voltaxic Spire', kind: 'event', spot: 'A tall spire in the quarry.', steps: ['Walk to the spire and activate it.', 'Go on to the Blind Beast while the buff lasts. You lose it when you die or leave the island.'], get: 'Movement speed, resistances and lightning damage on this island', worth: { yes: true, why: 'a free buff on the way to the boss.' }, sources: [MAP4, OVERGEAR4] },
    { id: 'x-4-map-isle', area: 'Isle of Kin', name: 'Torn Map Piece', kind: 'item', secret: true, spot: 'A flayed sailor by a wrecked boat on the shore.', steps: ['Follow the coast.', 'Loot the sailor’s body.'], get: 'Piece 1 of 4 for Plunder’s Point', worth: { yes: true, why: 'all four open a hidden island.' }, sources: [MAP4, OVERGEAR4] },
    { id: 'x-4-volcanic-warrens-nest', area: 'Volcanic Warrens', name: 'Volcanic Nest', kind: 'rare', spot: 'Two golems together.', steps: ['Kill the Lightning golem first.', 'Kill the Fire golem last. The last one to die decides the ring.', 'Pick up the ring.'], get: 'Ruby Ring, for fire resistance', worth: { yes: true, why: 'the Blind Beast already gives you lightning resistance.' }, danger: 'two rare monsters at once.', sources: [LEVELING4, MAP4, ACT4] },
    { id: 'x-4-map-kedge', area: 'Kedge Bay', name: 'Smuggler’s Stash', kind: 'chest', secret: true, spot: 'A chest called Dead Man’s Chest.', steps: ['Open the Dead Man’s Chest.', 'Take the Ripped Map Piece.'], get: 'Piece 2 of 4 for Plunder’s Point', worth: { yes: true, why: 'all four open a hidden island.' }, sources: [MAP4, SHOWGAMER4] },
    { id: 'x-4-kedge-bay-ship', area: 'Kedge Bay', name: 'Abandoned Ship', kind: 'chest', secret: true, spot: 'A wreck. The map marks it as Abandoned Ship.', steps: ['Go aboard.', 'Open the rare chest.'], get: 'Gear and gold, sometimes a Lesser Jeweller’s Orb', reward: 'random', worth: { yes: true, why: 'a rare chest without a fight.' }, sources: [TIPS, ACT4] },
    { id: 'x-4-kedge-bay-tidal', area: 'Kedge Bay', name: 'Tidal Cay', kind: 'rare', spot: 'A rare monster at the Tidal Cay.', steps: ['Kill it.'], worth: { yes: false, why: 'no source names a reward.' }, unsure: 'only one guide mentions it.', sources: [LEVELING4] },
    { id: 'x-4-journeys-end-trap', area: "Journey's End", name: 'Booby-trapped ship', kind: 'event', spot: 'A ship with a chest, part way through the area.', steps: ['Open the chest. That starts a timer.', 'Get off the ship within 12 seconds.'], worth: { yes: false, why: 'no source names a reward.' }, danger: 'the ship explodes 12 seconds after you open the chest and kills you if you are still aboard.', unsure: 'only one guide mentions it.', sources: [MAP4] },
    { id: 'x-4-abandoned-prison-armoury', area: 'Abandoned Prison', name: 'The Armoury', kind: 'room', secret: true, spot: 'A chest icon on the map called The Armoury, with a lever close by.', steps: ['Go to the icon.', 'Pull the lever.', 'Loot the room that opens.'], get: 'A room full of gear', reward: 'random', worth: { yes: true, why: 'one lever for a room of loot.' }, sources: [ACT4, MAP4] },
    { id: 'x-4-abandoned-prison-cells', area: 'Abandoned Prison', name: 'Forgotten Cells', kind: 'room', secret: true, spot: 'A map marker called Forgotten Cells, with a lever.', steps: ['Pull the lever and kill the monsters it lets out.'], worth: { yes: false, why: 'it only frees monsters, no reward.' }, unsure: 'only one guide mentions it.', sources: [MAP4] },
    { id: 'x-4-map-whakapanu', area: 'Whakapanu Island', name: 'Petrified Pirate', kind: 'item', secret: true, spot: 'A pirate turned to stone.', steps: ['Find the stone pirate.', 'Take the Frayed Map Piece.'], get: 'Piece 3 of 4 for Plunder’s Point', worth: { yes: true, why: 'all four open a hidden island.' }, sources: [SHOWGAMER4, OVERGEAR4, MAP4] },
    { id: 'x-4-whakapanu-whale', area: 'Whakapanu Island', name: 'Beached whale', kind: 'rare', spot: 'A giant dead whale on the beach.', steps: ['Go to the whale and kill the rare monster.'], worth: { yes: false, why: 'no source names a reward.' }, unsure: 'it is only in the game data, no guide describes it.', sources: [['https://poe2db.tw/us/Whakapanu_Island', 'Game data']] },
    { id: 'x-4-singing-caverns-clam', area: 'Singing Caverns', name: 'Beckoning Clam', kind: 'item', secret: true, spot: 'A large clam that hums, on a side path.', steps: ['Click the clam.', 'Kill the ambush.', 'Click it again and take the Humming Pearl.', 'Give the pearl to Rog in Kingsmarch.'], get: 'Rare Pearlescent Amulet, with all elemental resistances', worth: { yes: true, why: 'a guaranteed rare amulet.' }, danger: 'monsters ambush you at the clam.', sources: [SECRETS4, ACT4, TIPS] },
    { id: 'x-4-singing-caverns-eggs', area: 'Singing Caverns', name: 'Egg Cave', kind: 'room', secret: true, spot: 'A cave full of eggs.', steps: ['Go into the cave.', 'Kill the rare guard.', 'Pick up the gem.'], get: 'Uncut Support Gem (level 4)', worth: { yes: true, why: 'a free support gem.' }, sources: [MAP4, SHOWGAMER4] },
    { id: 'x-4-map-shrike', area: 'Shrike Island', name: 'Corpse Nest', kind: 'item', secret: true, spot: 'A nest of corpses near a late checkpoint.', steps: ['Search the nest.', 'Take the Ragged Map Piece.'], get: 'Piece 4 of 4 for Plunder’s Point', worth: { yes: true, why: 'all four open a hidden island.' }, sources: [SHOWGAMER4, MAP4] },
    { id: 'x-4-shrike-island-karui', area: 'Shrike Island', name: 'Impaled Karui', kind: 'item', secret: true, spot: 'A map point called Impaled Karui.', steps: ['Loot the body.'], get: 'Rare Jade Club or Totemic Greatclub', worth: { yes: true, why: 'for the Druid only: it is a mace. Duelist and Monk skip it.' }, unsure: 'only one guide mentions it.', sources: [OVERGEAR4] },
    { id: 'x-4-eye-of-hinekora-falls', area: 'Eye of Hinekora', name: 'Chest behind the waterfall', kind: 'chest', secret: true, spot: 'A waterfall called Shrouded Falls. The map doesn’t mark it.', steps: ['Walk behind the waterfall.', 'Open the rare chest.'], get: 'Uncut Spirit Gem (level 12)', worth: { yes: true, why: 'a free spirit gem.' }, sources: [OVERGEAR4, MAP4, LEVELING4] },
    { id: 'x-4-arastas-bells', area: 'Arastas', name: 'Morning Bell and Evening Bell', kind: 'puzzle', secret: true, spot: 'Two golden bells near the end of the area, across from each other: one in the Town Square, one on the Cliffside.', steps: ['Ring the Morning Bell in the Town Square: 3 Regal Orbs.', 'Ring the Evening Bell on the Cliffside: 3 Exalted Orbs.'], get: '3 Regal Orbs and 3 Exalted Orbs', reward: 'fixed', worth: { yes: true, why: 'six good orbs without a fight.' }, sources: [ACT4, TIPS, SECRETS4] },
    { id: 'x-4-the-excavation-cache', area: 'The Excavation', name: 'Excavated Cache', kind: 'chest', secret: true, spot: 'A cache by a checkpoint.', steps: ['Open it when you pass the checkpoint.'], worth: { yes: true, why: 'it is on your way.' }, unsure: 'only one guide mentions it.', sources: [LEVELING4] },
    { id: 'x-4-ngakanu-harano', area: 'Ngakanu', name: 'Harano, the Meat Carver', kind: 'rare', spot: 'Near the entrance, once the village has turned hostile.', steps: ['Kill Harano.'], get: 'Uncut Spirit Gem (level 13)', worth: { yes: true, why: 'a free spirit gem.' }, unsure: 'only one guide names the reward.', sources: [MAP4] },
    { id: 'x-4-ngakanu-abyss', area: 'Ngakanu', name: 'Abyss', kind: 'event', spot: 'Cracks in the ground and an Abyss icon on the map, once the village has turned hostile.', steps: ['Activate the crack.', 'Kill everything that comes out.'], get: 'Extra loot', worth: { yes: true, why: 'it is always here: extra monsters and loot.' }, sources: [MAP4, LEVELING4] },
    { id: 'x-4-heart-meeting-house', area: 'Heart of the Tribe', name: 'Meeting House', kind: 'chest', secret: true, spot: 'A building before Tavakai. The map marks it as Meeting House.', steps: ['Go in before you fight Tavakai.', 'Open the chests.'], get: 'A few magic and rare chests', reward: 'random', worth: { yes: true, why: 'it is right before the boss.' }, sources: [SECRETS4, MAP4, LEVELING4] },
    { id: 'x-4-plunders-point', area: "Plunder's Point", name: 'The hidden island', kind: 'event', secret: true, spot: 'It is not on the sea chart until Makoru has all four map pieces.', steps: ['Collect the four pieces on the Isle of Kin, in Kedge Bay, on Whakapanu Island and on Shrike Island.', 'Show them to Makoru on the dock of Kingsmarch and sail to Plunder’s Point.', 'Talk to Dannig to start the Expedition.', 'Read what the Remnants do before you place anything.', 'Place your explosives towards the Deserted Post and the chests, then detonate.', 'Kill everything.', 'Enter the Deserted Post and summon Farrow.', 'Go back to Kingsmarch and talk to Farrow.'], get: 'Verisium and the Verisium Anvil, for rune crafting', reward: 'fixed', worth: { yes: true, why: 'without it you can’t craft runes.' }, danger: 'you get one attempt. Dying ends it.', sources: [SECRETS4, OVERGEAR4, LEVELING4] },
  ],
  act5: [
    { id: 'x-5-oriath-harbour-marylene', area: 'Oriath Harbour', name: 'The Fair Marylene', kind: 'chest', spot: 'A ship with a locked chest.', steps: ['Kill the rare Admiral for the key.', 'Open the chest on the ship.'], sources: [ACT5] },
    { id: 'x-5-the-cisterns-rafe', area: 'The Cisterns', name: 'Rafe’s Confession', kind: 'chest', steps: ['Find the stash and open it.'], get: 'Players report a level 13 spirit gem', unsure: 'the reward rests on player reports only.', sources: [ACT5, MISSABLES] },
    { id: 'x-5-eternal-pantheon-statues', area: 'Eternal Pantheon', name: 'Ring of Statues', kind: 'puzzle', spot: 'A ring of statues.', steps: ['Solve the puzzle and open the chest.'], get: 'A chest', sources: [ACT5] },
    { id: 'x-5-the-hallowed-tombs-coffin', area: 'The Hallowed Tombs', name: 'Cemetery Block coffin', kind: 'chest', spot: 'A coffin chest in the Cemetery Block.', steps: ['Open it. It is a trap, so be ready to fight.'], get: 'A chest', sources: [ACT5] },
    { id: 'x-5-gardens-of-cecilia-maze', area: 'Gardens of Cecilia', name: 'Hedge Maze', kind: 'chest', spot: 'A maze of hedges.', steps: ['Find the chest in the maze.'], get: 'A chest', sources: [ACT5] },
    { id: 'x-5-gardens-of-cecilia-match', area: 'Gardens of Cecilia', name: 'Unfinished Match', kind: 'chest', steps: ['Find the match and open the chest.'], get: 'A chest', sources: [ACT5] },
    { id: 'x-5-fallen-estates-cellar', area: 'Fallen Estates', name: 'Wine Cellar', kind: 'chest', steps: ['Find the cellar and open the chest.'], get: 'A chest', sources: [ACT5] },
    { id: 'x-5-estate-of-the-high-gemling', area: 'Estate of the High Templar', name: 'Gemling Apparatus', kind: 'puzzle', steps: ['Find the apparatus.'], sources: [ACT5] },
    { id: 'x-5-estate-of-the-high-wardrobe', area: 'Estate of the High Templar', name: 'Dominus’ Bedchamber', kind: 'chest', spot: 'A bedroom with a wardrobe.', steps: ['Open the wardrobe.'], sources: [ACT5] },
    { id: 'x-5-estate-of-the-high-exhibit', area: 'Estate of the High Templar', name: 'Exhibit of Wealth', kind: 'chest', steps: ['Open the cases.'], sources: [ACT5] },
    { id: 'x-5-cradle-of-the-nine-office', area: 'Cradle of the Nine', name: 'Oriana’s Office', kind: 'chest', steps: ['Open the chest there.'], get: 'A chest', sources: [ACT5] },
    { id: 'x-5-noble-terraces-bells', area: 'Noble Terraces', name: 'Tolling Bells', kind: 'puzzle', steps: ['Ring the bells.'], sources: [ACT5] },
    { id: 'x-5-square-of-the-savi-supply', area: 'Square of the Saviour', name: 'Supply chests', kind: 'chest', spot: 'Just before the last fight.', steps: ['Open them before you fight Lumerius.'], get: 'Supplies for the fight', sources: [ACT5] },
  ],
  act6: [
    { id: 'x-6-asalas-dream-kaladi', area: "Asala's Dream", name: 'Kaladi at the Serene Interloper', kind: 'person', steps: ['Free Kaladi.'], get: 'Players report a unique item of your choice', unsure: 'the reward rests on player reports only.', sources: [ACT6, MISSABLES] },
    { id: 'x-6-domain-of-the-beas-crystals', area: 'Domain of the Beast', name: 'Essence crystals', kind: 'item', spot: 'Crystals along the way to the Beast.', steps: ['Use them to craft your gear before the last fight.'], get: 'Free crafting', sources: [ACT6] },
    { id: 'x-6-nexus-of-nightmare-boxes', area: 'Nexus of Nightmare', name: 'Strongboxes', kind: 'chest', steps: ['Kill the Beast first, then open them.'], get: 'Chests', sources: [ACT6] },
  ],
};

/** Acts whose research is in, so an area with nothing hidden isn't mistaken for one that wasn't looked at. */
export const RESEARCHED: { secrets: ActId[]; everything: ActId[] } = { secrets: ['act4'], everything: [] };

/** Areas you can go to and from, as the route in where.ts describes them. Town stands for the map or boat there.
 * A missing link means no source states the way. */
export const LINKS: [area: string, ...to: string[]][] = [
  ['Clearfell Encampment', 'The Riverbank', 'Clearfell'],
  ['Clearfell', 'Mud Burrow', 'The Grelwood'],
  ['The Grelwood', 'The Red Vale', 'The Grim Tangle'],
  ['Cemetery of the Eternals', 'The Grim Tangle', 'Tomb of the Consort', 'Mausoleum of the Praetor', 'Hunting Grounds'],
  ['Hunting Grounds', 'Freythorn', 'Ogham Farmlands'],
  ['Ogham Village', 'Ogham Farmlands', 'The Manor Ramparts'],
  ['The Manor Ramparts', 'Ogham Manor'],
  ['The Ardura Caravan', 'Vastiri Outskirts', 'Mawdun Quarry', "Traitor's Passage", 'Trial of the Sekhemas', 'Mastodon Badlands', 'Keth', 'Valley of the Titans', 'Deshar', 'Dreadnought'],
  ['Mawdun Quarry', 'Mawdun Mine'],
  ["Traitor's Passage", 'The Halani Gates'],
  ['Mastodon Badlands', 'The Bone Pits'],
  ['The Lost City', 'Keth', 'Buried Shrines'],
  ['Valley of the Titans', 'The Titan Grotto'],
  ['Path of Mourning', 'Deshar', 'The Spires of Deshar'],
  ['Ziggurat Encampment', 'Sandswept Marsh', 'Jungle Ruins', 'Temple of Kopec', 'Utzaal'],
  ['Jungle Ruins', 'The Venom Crypts', 'Infested Barrens'],
  ['Chimeral Wetlands', 'Infested Barrens', 'The Temple of Chaos', "Jiquani's Machinarium"],
  ["Jiquani's Machinarium", "Jiquani's Sanctum"],
  ['The Matlan Waterways', 'The Azak Bog'],
  ['The Drowned City', 'The Molten Vault', 'Apex of Filth'],
  ['Aggorat', 'Utzaal', 'The Black Chambers'],
  ['Kingsmarch', 'Isle of Kin', 'Kedge Bay', 'Abandoned Prison', 'Whakapanu Island', 'Shrike Island', 'Eye of Hinekora', 'Arastas', 'Ngakanu'],
  ['Isle of Kin', 'Volcanic Warrens'],
  ['Kedge Bay', "Journey's End"],
  ['Abandoned Prison', 'Solitary Confinement'],
  ['Whakapanu Island', 'Singing Caverns'],
  ['Eye of Hinekora', 'Halls of the Dead'],
  ['Arastas', 'The Excavation'],
  ['Ngakanu', 'Heart of the Tribe'],
  ['The Hideaway', 'Oriath Harbour', 'Slums of Theopolis'],
  ['The Cisterns', 'Slums of Theopolis', 'Plaza of Patrons'],
  ['Plaza of Patrons', 'The Grand Arena', 'Eternal Pantheon'],
  ['The Hallowed Tombs', 'Eternal Pantheon', 'Blighted Crypt', 'Gardens of Cecilia'],
  ['Fallen Estates', 'Gardens of Cecilia', 'Den of Pleasure', 'Estate of the High Templar'],
  ['The Undercroft', 'Estate of the High Templar', 'Cradle of the Nine'],
  ['The Procession Hall', 'Cradle of the Nine', 'Noble Terraces'],
  ['Noble Terraces', 'Square of the Saviour'],
  ['Corrupted Expanse', 'All That Remains', "Asala's Dream", "Doryani's Dream", "Tavakai's Dream", "Oriana's Dream"],
  ['Domain of the Beast', "Oriana's Dream", 'Nexus of Nightmare'],
];

import type { Source } from '../lib/types.ts';

// How to do each thing the guides ask for, one action per step: where to go, what to look for, what to pick up, who to
// bring it to. Keyed by the saved id of a checklist item or free gem. The source stands with the item in where.ts.
// Names of areas, people and quest items open their own card, so a step doesn't have to repeat where those are.
export const HOW: Record<string, string[]> = {
  // Act 1
  a1a: ['Talk to Renly in Clearfell Encampment, once The Hooded One is healed. That starts the quest.', 'Go to Ogham Village. Look for the smithy with the anvil sign: a thatched hut over an open fire pit, with a grindstone and a checkpoint.', 'Pick up Renly’s Smithing Tools. They lie next to the workbench across the lane, against a broken wall. You need a free space 3 wide and 2 high in your bag.', 'Loot the chest next to the tools: an Artificer’s Orb and a Blank Rune.', 'Take the tools back to Renly. The Salvage Bench now works in every town.', 'Swap the Blank Rune with Renly for a real one.'],
  a1b: ['Go to Clearfell. Beira is in a clearing east of the waypoint, near the middle: follow the singing.', 'Kill her. If she kills you, come back one level later.', 'Pick up the Head of the Winter Wolf she drops.', 'Right-click it in your bag. Without that you get nothing.'],
  a1c: ['Go to the Hunting Grounds and check the corners of the area.', 'Look for a wooden swing gate by a sunken arena. The Crowbell is often behind it. Not there? Look in the grass between the bramble thickets.', 'Fight it. It runs off twice, so follow it.', 'Kill it.'],
  a1d: ['Enter Freythorn from the Hunting Grounds.', 'Activate the three small Ritual Altars. Each has a checkpoint and lasts 30 to 80 seconds. A dark trail then leads to the next one.', 'Activate the large altar. After about two minutes the King in the Mists appears.', 'Kill the King.', 'Pick up the Gembloom Skull and right-click it in your bag.'],
  a1e: ['Go to the Ogham Farmlands and follow the main road until it is blocked by broken carts.', 'Behind them, look for a large round hut inside a circle of stone wall, with a checkpoint right outside. On the small map it is a pale round shape, sometimes at the edge. The small thatched huts are not it.', 'Go in and pick up Una’s Lute.', 'Go back to Clearfell Encampment by waypoint or portal.', 'Give the lute to Una. She stands at her hut, a few steps east of your Stash.'],
  a1f: ['Go to the first floor of Ogham Manor. The act boss is on the top floor, so do this on the way.', 'Find the chapel, near the hall with the church benches, and read the Psalm of Madness at the statue. That calls Candlemass.', 'Kill Candlemass.', 'Pick up Candlemass’ Essence and use it: +20 maximum life.'],
  a1g: ['Free Varric from the prison caravan in Clearfell.', 'Go to the Mausoleum of the Praetor. Along the outer walls, look for a sealed room with barred windows and a pool of blood inside.', 'From outside, click the small switch on the pillar next to the stone door. It glows blue when you are close.', 'Go in, summon Varric and talk to him.', 'Use the Blood Basin and kill the Sanguar Acolyte.', 'Pick up the Reforging Hammer and take it to Varric in Clearfell Encampment.', 'You get the Reforging Bench, one Sanguar Resin and a weapon.'],
  // Act 2
  a2a: ['Open the Desert Map in The Ardura Caravan and travel to Keth.', 'Look for a pit with a checkpoint just south of it, near the middle. It is called the Venom Pit.', 'Go down and kill Kabala. When she dives, get far away from the ringed circle.', 'Pick up the Book of Specialisation and right-click it in your bag.'],
  a2b: ['Kill monsters in The Bone Pits until the Sun Clan Relic drops. A Hyena Demon pack near the start can have it.', 'Kill monsters in Keth, The Lost City or the Buried Shrines until the Kabala Clan Relic drops.', 'Go to the Valley of the Titans. The Relic Altar is up the short red stairs next to the waypoint, between two giant stone figures.', 'Put the Kabala relic in the left half and the Sun relic in the right half.', 'Pick your reward. You can change it later at the same altar.'],
  a2c: ['Go to Deshar. Near the waypoint, click the Abandoned Rhoa: a big bird chained to a stone post.', 'Search the ring-shaped ruins in the middle for the corpse of Fallen Dekhara.', 'Loot the Final Letter from it.', 'Go back to The Ardura Caravan and give the letter to Shambrin.'],
  a2d: ['In The Spires of Deshar, keep in line with the entrance. At a fork, take the side with the checkpoint.', 'Go up the large round tower near the middle. A checkpoint stands at its south-east corner.', 'On top is a group of dark statues with a chest. Fill your flasks: guides disagree on whether the statues attack.', 'Open the chest, then click the shrine of the Sisters of Garukhan.'],
  a2e: ['Go to the Traitor’s Passage. Find the Decree of Imprisonment, a pillar with a checkpoint, and follow the path to the door called Ancient Seal.', 'Inside, click the three Runic Seals that hold up the lamp. Balbala appears.', 'Kill Balbala and pick up Balbala’s Barya. Lost it? Balbala gives it back at the trial entrance.', 'Go to the Trial of the Sekhemas, next to The Ardura Caravan.', 'Use the Barya to open the trial and clear floor 1.', 'Kill Rattlecage at the end, then choose your ascendancy.'],
  // Act 3
  a3a: ['Go to the Jungle Ruins, from Ziggurat Encampment.', 'Look for a ring of stone ruins. Mighty Silverfist roams there.', 'Kill it. It is very fast: roll sideways at the last moment of its slam.'],
  a3b: ['Go to the Jungle Ruins. The door to The Venom Crypts is next to the waypoint.', 'Look for a corpse that the map marks as Orok Poison. Search it and take the Corpse-snake Venom.', 'Take it to Servi in Ziggurat Encampment.', 'Pick your draught. You can change it later on the Passive Skill screen.', 'You also get an Artificer’s Orb.'],
  a3c: ['Go to Jiquani’s Machinarium.', 'Pick up a Small Soul Core. The first one is in one of the two side rooms by the entrance.', 'Look for a Stone Altar away from the way to Jiquani’s Sanctum.', 'Put the core in it. That opens the hidden room.', 'Kill Blackjaw inside. Fight from behind the pillars: he swings a flaming axe.', 'Pick up the Flame Core and right-click it in your bag.'],
  a3d: ['Enter The Azak Bog from The Matlan Waterways.', 'Find the open area before Ignagduk. The effigies of the Flameskin Ritual stand there.', 'Touch every effigy first: it helps against her fire.', 'Kill Ignagduk. Stand next to a bone wall, so that she crashes into it.', 'Too hard? Clear the area, reset it at the checkpoint and clear it again for levels.', 'Pick up the Gemrot Skull and right-click it in your bag.'],
  a3e: ['Go to Aggorat, through Alva’s time portal and Utzaal.', 'Kill Vaal Goliaths until a Sacrificial Heart drops.', 'Find the raised blood altar in Aggorat and put the heart on it. One guide says to look at the top right of the map.', 'Click the Sacrificial Dagger next to the altar to stab the heart.'],
  a3f: ['Kill Xyclucian in the Chimeral Wetlands. You have to pass it anyway.', 'Pick up the Chimeral Inscribed Ultimatum it drops.', 'Go to The Temple of Chaos, connected to the Wetlands.', 'Put the Ultimatum in the Temple Offering and win four rounds. Round 4 is a boss.', 'You died? The Trialmaster at the entrance gives you the Ultimatum back.', 'Spend your new ascendancy points.'],
  // Act 4
  a4a: ['Sail from Kingsmarch to Kedge Bay and go on to Journey’s End.', 'Summon Tujen and talk. Kill Captain Hartlin and pick up the Verisium Ingots.', 'Take them to Dannig in Kingsmarch and collect the Verisium Spikes.', 'Go back to Journey’s End and drive the spikes into the Karui totems. That frees Freya.', 'Kill Omniphobia.', 'Talk to Tujen in Kingsmarch: you get the points and an uncut gem.'],
  a4b: ['Go through the Eye of Hinekora to the Halls of the Dead.', 'Kill Yama the White. Turned invisible? That is a bug: restart the fight. Then pick up the Silver Coin.', 'Take the coin into the Trial of the Ancestors.', 'Give it to Navali there.', 'Take the Tattoo of Hinekora and use it: that gives the points.'],
  a4c: ['Kill the island bosses and look for a cage near each arena. Matiki is in one of them. The island changes from game to game: often the Volcanic Warrens after Krutog, or the Singing Caverns after Diamora.', 'Click the cage to free Matiki.', 'Talk to Matiki on the ship. That opens the Eye of Hinekora.', 'Sail there and pass the three tests.', 'Look for a checkpoint near the end of the area. The Silent Hall is behind it: go in.'],
  a4d: ['Go to the Halls of the Dead, after the Eye of Hinekora.', 'Do the tests of Tawhoa, Tasalio and Ngamahu, in any order.', 'Trade each blank tattoo at the Totem of Hinekora in the same room and pick your reward. You can change it later on the Passive Skill screen.'],
  a4e: ['Take the Boat Charter from Rog in Kingsmarch. Makoru then sails you to the Isle of Kin.', 'Kill the Blind Beast.', 'Pick up the Sulphite Potion and drink it.'],
  a4f: ['Sail from Kingsmarch to Whakapanu Island.', 'Kill the Great White One and pick up the Shark Fin.', 'Take it to Kaimana on the dock of Kingsmarch.', 'Pick a lesson. You can change it later on the Passive Skill screen.'],
  a4g: ['Sail from Kingsmarch to the Abandoned Prison.', 'Kill Spined Necromancers until one drops the Chapel Key.', 'Open the Chapel. It is on the way down.', 'Use the Goddess of Justice and pick your reward. You can change it there later.'],
  // Act 5
  a5a: ['Talk to Elwynian in The Hideaway.', 'Go through the Slums of Theopolis to The Cisterns.', 'Find the Waterwheel: the big wheel in the water channels, marked on the map.', 'Destroy the Roach Nests on it.', 'Go back to Elwynian and drink the Mysterious Vial.'],
  a5b: ['Summon Cedrus in the Plaza of Patrons. That opens The Grand Arena.', 'Go in and kill Thrax. Dodge the ball and chain. In the second half fire comes on top.', 'Pick up Veronica and take her to The Hideaway.', 'Get the Book of Specialisation from Cedrus or Elwynian and read it.'],
  a5c: ['Go to The Hallowed Tombs and take the stairs covered in roots to the Blighted Crypt.', 'Summon Elwynian there.', 'Destroy the Heart of the Blight.', 'Pick up the Gemcrust Skull and right-click it in your bag.', 'Talk to Elwynian for a level 14 uncut gem.'],
  a5d: ['Go to the Fallen Estates and take the side entrance to the Den of Pleasure.', 'Find the Theater of Flesh and kill Armando. Roll away from the smoke and stay off marked spots.', 'Read the book he leaves.'],
  // Act 6
  a6a: ['Finish the dreams of Asala, Doryani and Tavakai. Each opens from the Corrupted Expanse.', 'Go to Oriana’s Dream and find the Church of the Fractured.', 'Kill Oriana. Step out of the cone of the sword fan and out of the line of the World Splitter.', 'Wait about 30 seconds: the book drops late. Then read it.'],
  a6b: ['Open the strongboxes in the Nexus of Nightmare and get your fire, cold and lightning resistance as high as you can.', 'Kill the Beast. Leave the lines of the beams early and stay away from where the shots land.', 'Open the chest on the beach.', 'Talk to Doryani there.', 'Open the World Map and travel to the Ziggurat Refuge.', 'Talk to Doryani again. This is where you get the points.'],
  // Endgame
  e1: ['Open the World Map and travel to the Ziggurat Refuge.', 'Talk to Doryani. Take the Book of Specialisation and right-click it. Take the Waystone.', 'Put the Waystone in the Map Device and finish your first map. Lost it? Doryani sells more.', 'Talk to Doryani again.'],
  e2: ['Run the first Precursor Tower you see on the Atlas and kill its boss.', 'Talk to Doryani and activate the Precursor Beacon. It reveals the Fortress.', 'Run the Ancient Gateway. Pull all four levers, go to the platform in the middle, summon Doryani and activate the beacon.', 'Run the Burning Monolith and talk to Doryani. That gives you the two Gateways.'],
  e3: ['Run the Western Gateway. Pull all four levers and go to the platform in the middle.', 'Kill the Precursor Separator, ride the lift and activate the beacon.', 'Get a tier 11 Waystone. Three of one tier make one of the next at the Forgemaster’s Bench.', 'Open the Western Enigma Chamber with it and kill Count Geonor.', 'Pick up the Crisis Fragment before you leave.'],
  e4: ['Run the Eastern Gateway. Pull all four levers and go to the platform in the middle.', 'Kill the Precursor Refiner, ride the lift and activate the beacon.', 'Get a tier 11 Waystone.', 'Open the Eastern Enigma Chamber with it and kill Doryani.', 'Pick up the Crisis Fragment before you leave.'],
  e5: ['Get both Crisis Fragments first, from the two Enigma Chambers.', 'Go to the Burning Monolith and walk past the Mysterious Obelisk to the Sealed Passageway.', 'Add your two fragments. The third is already in.', 'Press Activate and kill the Arbiter of Ash. You can retry as often as you need.', 'Look at the Fourth Edict, take the lift up and come back down. Summon Doryani.', 'Run the Origin Tower and talk to Doryani there. That opens the two Halls.'],
  e6: ['Get two tier 15 Waystones.', 'Open the Patriarch Halls in the Fortress and kill Phyx. One death fails the map.', 'Activate the Ancient Curiosity and pick up the Origin Spark.', 'Open the Matriarch Halls and kill Phya.', 'Activate the Ancient Curiosity and pick up the Origin Cradle.', 'Failed? The quest data has a step to try again with a new Waystone.'],
  e7: ['Take the Origin Spark, the Origin Cradle and the Origin Seed to the Origin Tower. No guide says where you get the Seed. Don’t sell the Spark or the Cradle.', 'Put all three in the Precursor Reactor and activate it. Take the Origin Core.', 'Climb the tower, place the Core and kill the Arbiter of Divinity. In the story fight you can retry as often as you need.', 'Talk to Doryani at the tower, in the Ziggurat Refuge and in Ziggurat Encampment, the town of Act 3.', 'Then run the maps with an icon in the Fortress until your Atlas tree is full.'],
  e10: ['Activate a Mirror of Delirium in any map. Free Elder Madox and fight off the monsters.', 'Go to The Withered Willow, south-west on the Atlas. Talk to Madox and take the Delirium Tablet.', 'Kill five map bosses in the fog of a Mirror of Delirium. The Tablet adds a mirror to a map.', 'Go back to the Willow. Madox gives you Liquid Emotions and an amulet.', 'Anoint the amulet at the Decanter of Madness. The Loot tab tells you which anoint to buy for your own amulet.'],
  e8: ['Get a Djinn Barya of level 75 or higher that shows 4 trials. It drops in maps of tier 11 and up, or buy one on the trade site.', 'Equip relics with Honour Resistance.', 'Travel to The Ardura Caravan and open the Desert Map to the Trial of the Sekhemas.', 'Clear 4 floors and kill Zarokh, the Temporal.', 'Spend your last two ascendancy points.'],
  // Free gems
  g1g: ['Go to the Den of the Druid at the far end of The Grim Tangle. A checkpoint is right before it.', 'Kill Ervig, the Rotten Druid. An orange circle that closes in bursts for half your life: leave the whole circle.', 'Pick up the gem.'],
  g1b: ['Follow the shore and the river bank to the bridge with torches. The Bloated Miller is behind it.', 'Fight him. A red glow means a slam: roll to the side. Around half his life he raises Drowned and heals.', 'Walk into Clearfell Encampment and spend your first passive point.', 'Talk to Renly and take the gem.'],
  g1c: ['Find the Mysterious Campsite in Clearfell: a camp with a campfire, on the far side from Mud Burrow.', 'Open the Abandoned Stash there.'],
  g1e: ['Find the Witch Hut in The Grelwood: north-east of the Tree of Souls, with a cauldron and a checkpoint.', 'Kill Areagne there.', 'Loot the cauldron too: a free life flask and mana flask.'],
  g1f: ['Look for a ring of thorn vines in The Grelwood, with a checkpoint at its edge. The map marks it as The Moving Bramble.', 'Kill the Brambleghast.'],
  g1h: ['Look for a narrow corridor in the Tomb of the Consort with an Embattled Trove in it.', 'Open the trove and kill what ambushes you.'],
  g1j: ['Search the edge of the Hunting Grounds for the Dryadic Ritual: an old stone circle.', 'Kill the rare treant.'],
  g1l: ['Look for the Crop Circle in the Ogham Farmlands: flattened corn with scarecrows around it and a checkpoint nearby.', 'Kill the rare Feral Mutt and its dogs.'],
  g1m: ['Go to the Courtyard of Death in Ogham Village. Touch the checkpoint outside and walk under the scaffold.', 'Kill The Executioner. Save your dodge roll for the falling blade and never stand in front of the glowing axe.', 'Take the wooden stairs next to the courtyard up to the platform and pull the Lever at the cage. Talk to Leitis.', 'Take the waypoint in The Manor Ramparts, then go to Clearfell Encampment.', 'Talk to Leitis. She stands by the fire, near Varric.'],
  g1n: ['Find The Gallows in The Manor Ramparts: a wooden scaffold in the north-west corner, with a checkpoint to its east.', 'Click the Rope on it to cut down the Hanged Man.'],
  g2a: ['From the bazaar, follow the spears in the ground to the plateau at the Raiders’ Cliffs. Touch the checkpoint.', 'Kill Rathbreaker. Stay on the plateau: if you step off, he heals.', 'Talk to Zarka in The Ardura Caravan.'],
  g2c: ['Go through the Traitor’s Passage to The Halani Gates.', 'Summon Asala on the first bridge. She opens the gates while you fight.', 'Cross the narrow bridge to the round tower and fight Jamanra, the Risen King. Step out of the orange beam. At a third of his life he leaves, and he drops nothing.', 'Talk to Zarka.'],
  g2d: ['Go to The Bone Pits, through the Mastodon Badlands.', 'Find the gateway of two huge tusks, with a checkpoint.', 'Kill Iktab and Ekbab. Blue-green circles and orange runes hit after about 2 seconds, so step off.', 'Pick up the Mastodon Tusks and take them to Zarka in The Ardura Caravan.'],
  g2f: ['Look for a sunken area in The Lost City. The Golden Tomb is a sarcophagus in it.', 'Open the sarcophagus and kill the scarabs that ambush you.'],
  g2g: ['Go through Keth and The Lost City to the Buried Shrines.', 'Kill Azarian. Arms low: step sideways. Arms high: get behind.', 'Behind the arena, talk to the Water Goddess.', 'Take the Everburning Cinders from the fire bowl of the statue next to her. Click Ignite the Goddess and wait.', 'Pick up the Essence of Water and take it to Zarka in The Ardura Caravan.'],
  g2h: ['Go through the Valley of the Titans to The Titan Grotto.', 'Touch the checkpoint below the Dais of Reckoning.', 'Kill Zalmarath. Stay near the middle, because the edge breaks off.', 'Pick up the Flame Ruby and take it to Zarka in The Ardura Caravan.'],
  g3c: ['Find the monkey statues in The Drowned City and summon Oswald. The Molten Vault is there.', 'Follow the river of gold. Wear your best fire resistance.', 'Kill Mektul within about four minutes, before gold floods the arena. Pick up the Hammer of Kamasa.', 'Take it to Oswald in Ziggurat Encampment. That also opens the Forgemaster’s Bench.'],
  g4a: ['Find the Beast Pen on the Isle of Kin.', 'Kill everything in it. The yellow-named one is Mimbok, the Enslaved.', 'Pick up the gem.'],
  g4b: ['Kill the Blind Beast.', 'Pick up the Blank Greater Rune too. Take it to Dannig in Kingsmarch, who swaps it for a Greater Rune.'],
  g4e: ['Sail from Kingsmarch to Shrike Island.', 'Kill the Scourge of the Skies.', 'You also get a ring. Take the one for your lowest resistance: Ruby is fire, Sapphire is cold, Topaz is lightning, Amethyst is chaos.', 'The boss can also give a piece of the Weapon. Three pieces open Arastas.'],
  g4f: ['Go through the Abandoned Prison to Solitary Confinement.', 'Open the Fortified Door and kill The Prisoner.', 'You also get an amulet. Take the one for the attribute you are short of: Amber is Strength, Jade is Dexterity, Lapis is Intelligence.', 'The boss can also give a piece of the Weapon. Three pieces open Arastas.'],
  g4g: ['Finish the steps of the Mist-shrouded Tome quest up to Omniphobia.', 'Kill Omniphobia in Journey’s End.', 'Talk to Tujen in Kingsmarch.'],
  g5a: ['Get the Gemcrust Skull in the Blighted Crypt first.', 'Talk to Elwynian.'],
};

/** Pages the extra landmarks in a step come from, next to the item's own source. */
const page = (path: string, label: string): Source => [`https://allthings.how/path-of-exile-2-${path}/`, label];
const WALK1 = page('act-1-walkthrough', 'Act 1 walkthrough, 22 Dec');
const SECRETS3: Source = ['https://outputlag.com/guides/path-of-exile-2-act-3-secrets-gemrot-skull-venom-draught-missables/', 'Act 3 secrets, 13 Dec'];
export const HOW_SOURCES: Record<string, Source> = {
  ...Object.fromEntries(['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7'].map((id) => [id, ['https://pathofexile2.th.gl/db/quests/quest_endgamequestinvestigatetower', 'Quest data'] as Source])),
  e10: ['https://cfnboost.com/blog/path-of-exile-2/guides/poe-2-delirium-guide', 'Delirium guide, 23 Dec'],
  a1a: page('salvage-bench', 'Salvage Bench, 22 Dec'), a1b: WALK1, a1c: page('the-crowbell', 'Crowbell, 22 Dec'),
  a1d: page('freythorn-king-in-the-mists', 'Freythorn, 22 Dec'), a1e: page('lost-lute', 'Una’s Lute, 22 Dec'), a1f: page('ogham-manor', 'Ogham Manor, 23 Dec'),
  a1g: ['https://outputlag.com/guides/path-of-exile-2-mausoleum-of-the-praetor-blood-basin-forged-in-blood/', 'Blood Basin, 16 Dec'],
  g1e: WALK1, g1f: page('brambleghast', 'Brambleghast, 21 Dec'), g1l: WALK1, g1n: WALK1,
  a2c: page('deshar', 'Deshar, 24 Dec'), a2d: page('spires-of-deshar', 'Spires of Deshar, 24 Dec'), a2e: page('balbala', 'Balbala, 23 Dec'),
  a2a: page('kabala', 'Kabala, 24 Dec'), a2b: page('ancient-vows', 'Clan Relics, 20 Dec'),
  a3c: SECRETS3, a3e: SECRETS3,
  g2a: page('rathbreaker', 'Rathbreaker, 23 Dec'), g2c: page('halani-gates-jamanra', 'Jamanra, 23 Dec'), g2d: page('iktab-ekbab', 'Iktab and Ekbab, 24 Dec'), g2g: page('azarian', 'Azarian, 24 Dec'), g2h: page('zalmarath', 'Zalmarath, 24 Dec'),
  g1b: WALK1, g1g: WALK1, g1m: page('executioner', 'Executioner, 22 Dec'),
  a4c: ['https://pathofexile2guide.com/map/act-4/', 'Act 4 map guide'], a4g: ['https://pathofexile2guide.com/map/act-4/', 'Act 4 map guide'],
  g4a: ['https://pathofexile2guide.com/map/act-4/', 'Act 4 map guide'], g4e: ['https://poe2db.tw/us/Shrike_Island', 'Game data'], g4f: ['https://poe2db.tw/us/Amber_Amulet', 'Game data'],
  a4d: ['https://overgear.com/guides/poe-2/act-4-walkthrough/', 'Act 4 walkthrough, 14 Dec'], a4b: ['https://outputlag.com/guides/path-of-exile-2-act-4-secrets-bosses-kingsmarch-missables/', 'Act 4 secrets, 25 Dec'],
};

/** What to do in any area so that nothing is missed. */
export const LOOK_TIPS = {
  steps: [
    'Press Tab and keep the map on. A hidden place shows its name when you come close.',
    'Before you leave, press U and look at the area on the world map. It lists the marked places by name.',
    'A plus sign there is a permanent reward. It turns grey once you have it.',
    'Missed one? Go back by waypoint. No permanent reward locks when you leave an act.',
    'For a fresh area with the monsters back, hold Ctrl, click its waypoint and pick NEW. It also gets a new layout.',
  ],
  sources: [['https://conquestcapped.com/guides/path-of-exile-2/tips-and-tricks/', 'Tips, 11 Dec'], page('forgotten-riches', 'Forgotten Riches, 22 Dec'), page('how-to-reset-instance', 'New copies, 22 Dec'), ['https://outputlag.com/guides/path-of-exile-2-permanent-campaign-buffs-rewards-checklist/', 'Permanent rewards, 12 Dec']] as Source[],
};

/** The four ascendancy trials, in order. The first two are also on the campaign checklist. */
export const TRIAL_STEPS: string[][] = [
  HOW.a2e,
  HOW.a3f,
  ['Get a Djinn Barya of level 60 or higher that shows 3 trials. It drops at the end of the campaign, or buy one on the trade site.', 'Travel to The Ardura Caravan and open the Desert Map to the Trial of the Sekhemas.', 'Clear 3 floors. The last boss is Ashar, the Sand Mother.', 'Spend your two new ascendancy points.'],
  HOW.e8,
];

/** Quest items and places the steps name: what it is, where you get it, and what to do with it. `area` makes a link. */
export const THINGS: Record<string, { what: string; get: string; use?: string; area?: string }> = {
  'Una’s Lute': { what: 'Quest item', get: 'In Una’s Hut in the Ogham Farmlands: the large round hut inside a circle of stone wall, with a checkpoint outside.', use: 'Give it to Una in Clearfell Encampment for 2 weapon set points.', area: 'Ogham Farmlands' },
  'Renly’s Smithing Tools': { what: 'Quest item', get: 'In Renly’s workshop in Ogham Village: the big building with the anvil sign.', use: 'Give them to Renly in Clearfell Encampment. That opens the Salvage Bench.', area: 'Ogham Village' },
  'Blank Rune': { what: 'Item', get: 'In the chest next to Renly’s tools in Ogham Village.', use: 'Swap it with Renly for a real rune.', area: 'Ogham Village' },
  'Head of the Winter Wolf': { what: 'Reward item', get: 'Beira drops it in Clearfell.', use: 'Right-click it in your bag for +10% cold resistance.', area: 'Clearfell' },
  'Gembloom Skull': { what: 'Reward item', get: 'The King in the Mists drops it in Freythorn.', use: 'Right-click it in your bag for +30 Spirit.', area: 'Freythorn' },
  'Memorial Key': { what: 'Quest item, in two halves', get: 'One half from Asinia in the Tomb of the Consort, the other from Draven in the Mausoleum of the Praetor.', use: 'It opens the Memorial Gate in the Cemetery of the Eternals.', area: 'Cemetery of the Eternals' },
  'Reforging Hammer': { what: 'Quest item', get: 'From the Sanguar Acolyte in the Mausoleum of the Praetor.', use: 'Give it to Varric in Clearfell Encampment. That opens the Reforging Bench.', area: 'Mausoleum of the Praetor' },
  'Count Lachlann’s Ring': { what: 'Quest item', get: 'From Lachlann in the Cemetery of the Eternals.', use: 'Give it to Una in Clearfell Encampment. It heals The Hooded One.', area: 'Cemetery of the Eternals' },
  'Runes of Power': { what: 'Quest item', get: 'From the three Obelisks of Rust in The Red Vale.', use: 'Take them to Renly in Clearfell Encampment. He makes the Runed Spikes.', area: 'The Red Vale' },
  'Runed Spikes': { what: 'Quest item', get: 'From Renly, for the three Runes of Power.', use: 'Stab them into the three Runic Seals at the Tree of Souls in The Grelwood.', area: 'The Grelwood' },
  'Verisium Remnant': { what: 'Runic stone', get: 'In many areas of Acts 1 to 4. Their pages list the bonus.', use: 'Pick runes on it and kill the monsters that appear.' },
  'Desert Map': { what: 'How you travel in Act 2', get: 'In The Ardura Caravan, the town of Act 2.', use: 'Click it and pick an area.', area: 'The Ardura Caravan' },
  'Sun Clan Relic': { what: 'Quest item', get: 'Any monster in The Bone Pits can drop it.', use: 'Put it on the Relic Altar in the Valley of the Titans.', area: 'The Bone Pits' },
  'Kabala Clan Relic': { what: 'Quest item', get: 'Any monster in Keth, The Lost City or the Buried Shrines can drop it.', use: 'Put it on the Relic Altar in the Valley of the Titans.', area: 'Keth' },
  'Relic Altar': { what: 'Altar', get: 'Up the short red stairs next to the waypoint in the Valley of the Titans.', use: 'Put both Clan Relics on it for +1 charm slot.', area: 'Valley of the Titans' },
  'Book of Specialisation': { what: 'Reward item', get: 'From Kabala in Keth (Act 2), and from Cedrus or Elwynian after The Grand Arena (Act 5).', use: 'Right-click it for 2 weapon set points.' },
  'Final Letter': { what: 'Quest item', get: 'On the corpse of Fallen Dekhara in Deshar, at the foot of a round building.', use: 'Give it to Shambrin in The Ardura Caravan for 2 weapon set points.', area: 'Deshar' },
  'Balbala’s Barya': { what: 'Key to your first trial', get: 'From Balbala, behind the door called Ancient Seal in the Traitor’s Passage.', use: 'Use it at the Trial of the Sekhemas for your 1st ascendancy.', area: "Traitor's Passage" },
  'Mastodon Tusks': { what: 'Quest item', get: 'From Iktab and Ekbab in The Bone Pits.', use: 'Give them to Zarka in The Ardura Caravan for a free support gem.', area: 'The Bone Pits' },
  'Essence of Water': { what: 'Quest item', get: 'From the Water Goddess in the Buried Shrines, once you kill Azarian and light her fire.', use: 'Give it to Zarka in The Ardura Caravan for a free support gem.', area: 'Buried Shrines' },
  'Flame Ruby': { what: 'Quest item', get: 'From Zalmarath in The Titan Grotto.', use: 'Give it to Zarka in The Ardura Caravan for a free support gem.', area: 'The Titan Grotto' },
  'Corpse-snake Venom': { what: 'Quest item', get: 'In The Venom Crypts. The door is next to the waypoint of the Jungle Ruins.', use: 'Give it to Servi in Ziggurat Encampment.', area: 'The Venom Crypts' },
  'Small Soul Core': { what: 'Quest item', get: 'In Jiquani’s Machinarium. The first is in one of the two side rooms by the entrance.', use: 'Put it in a Stone Altar there.', area: "Jiquani's Machinarium" },
  'Flame Core': { what: 'Reward item', get: 'From Blackjaw, in the hidden room of Jiquani’s Machinarium.', use: 'Right-click it for +10% fire resistance.', area: "Jiquani's Machinarium" },
  'Gemrot Skull': { what: 'Reward item', get: 'From Ignagduk in The Azak Bog.', use: 'Right-click it for +30 Spirit.', area: 'The Azak Bog' },
  'Hammer of Kamasa': { what: 'Quest item', get: 'From Mektul in The Molten Vault.', use: 'Give it to Oswald in Ziggurat Encampment for a free gem and the Forgemaster’s Bench.', area: 'The Molten Vault' },
  'Chimeral Inscribed Ultimatum': { what: 'Key to your second trial', get: 'From Xyclucian in the Chimeral Wetlands.', use: 'Use it in The Temple of Chaos for your 2nd ascendancy.', area: 'Chimeral Wetlands' },
  'Sacrificial Heart': { what: 'Quest item', get: 'Vaal Goliaths in Utzaal and Aggorat drop it.', use: 'Put it on the sacrifice altar there and stab it.', area: 'Aggorat' },
  'Boat Charter': { what: 'How you travel in Act 4', get: 'From Rog in Kingsmarch.', use: 'Makoru then sails you to every island.', area: 'Kingsmarch' },
  Verisium: { what: 'Quest item', get: 'From Captain Hartlin in Journey’s End.', use: 'Give it to Dannig in Kingsmarch.', area: "Journey's End" },
  'Silver Coin': { what: 'Quest item', get: 'From Yama the White in the Halls of the Dead.', use: 'Give it to Navali in the Trial of the Ancestors for 2 weapon set points.', area: 'Halls of the Dead' },
  'Shark Fin': { what: 'Quest item', get: 'From the Great White One on Whakapanu Island.', use: 'Give it to Kaimana on the dock of Kingsmarch.', area: 'Whakapanu Island' },
  'Sulphite Potion': { what: 'Reward item', get: 'From the Blind Beast on the Isle of Kin.', use: 'Drink it for +10% lightning resistance.', area: 'Isle of Kin' },
  'Chapel Key': { what: 'Quest item', get: 'Spined Necromancers in the Abandoned Prison drop it.', use: 'It opens the Chapel, on the way down.', area: 'Abandoned Prison' },
  'Mysterious Vial': { what: 'Reward item', get: 'From Elwynian, after you destroy the Roach Nests in The Cisterns.', use: 'Drink it for +5% maximum life.', area: 'The Cisterns' },
  'Gemcrust Skull': { what: 'Reward item', get: 'From the Heart of the Blight in the Blighted Crypt.', use: 'Right-click it for +40 Spirit.', area: 'Blighted Crypt' },
  'Crisis Fragments': { what: 'Boss keys', get: 'One from the Western and one from the Eastern Enigma Chamber on the Atlas.', use: 'Put both in the Sealed Passageway at the Burning Monolith.' },
  'Crisis Fragment': { what: 'Boss key', get: 'One from the Western and one from the Eastern Enigma Chamber on the Atlas.', use: 'Put both in the Sealed Passageway at the Burning Monolith.' },
  'Origin Spark': { what: 'Boss key', get: 'In the Patriarch Halls: kill Phyx, then activate the Ancient Curiosity.', use: 'Put it in the Precursor Reactor in the Origin Tower.', area: 'Precursor Fortress' },
  'Origin Cradle': { what: 'Boss key', get: 'In the Matriarch Halls: kill Phya, then activate the Ancient Curiosity.', use: 'Put it in the Precursor Reactor in the Origin Tower.', area: 'Precursor Fortress' },
  'Origin Core': { what: 'Boss key', get: 'From the Precursor Reactor in the Origin Tower, for the Origin Spark, Cradle and Seed.', use: 'Place it at the top of the tower to fight the Arbiter of Divinity.', area: 'Precursor Fortress' },
  'Large Soul Core': { what: 'Quest item', get: 'From Zicoatl in Jiquani’s Sanctum.', use: 'Take it to the Stone Altar in the Jungle Ruins. That opens The Matlan Waterways.', area: "Jiquani's Sanctum" },
  'Medium Soul Core': { what: 'Quest item', get: 'Two lie in Jiquani’s Sanctum, one toward each generator.', use: 'Put one in each generator.', area: "Jiquani's Sanctum" },
  'Temple Door Idol': { what: 'Quest item', get: 'From The Queen of Filth in the Apex of Filth.', use: 'Show it to Alva in Ziggurat Encampment. That opens the Temple of Kopec.', area: 'Apex of Filth' },
  'Verisium Ingots': { what: 'Quest item', get: 'From Captain Hartlin in Journey’s End.', use: 'Give them to Dannig in Kingsmarch, who makes the Verisium Spikes.', area: "Journey's End" },
  'Verisium Spikes': { what: 'Quest item', get: 'From Dannig in Kingsmarch, for the Verisium Ingots.', use: 'Drive them into the Karui totems in Journey’s End to free Freya.', area: "Journey's End" },
  Tablet: { what: 'Adds a league event to a map', get: 'From Precursor Towers and the league quests.', use: 'Put it in with the Waystone before your first try.', area: 'How to clear a map' },
  'Djinn Barya': { what: 'Key to the 3rd and 4th trial', get: 'Drops at the end of the campaign and in maps, or buy one on the trade site.', use: 'Use it at the Trial of the Sekhemas.', area: 'Trial of the Sekhemas' },
  Waystone: { what: 'Opens a map', get: 'Drops from Act 5 on. Doryani in the Ziggurat Refuge sells one tier below your best finished map.', use: 'Put it in the Map Device. Three of one tier make one of the next at the Forgemaster’s Bench.' },
  'Forgemaster’s Bench': { what: 'Combines three of a kind into one better', get: 'Opens when you bring the Hammer of Kamasa to Oswald (Act 3).', area: 'The Molten Vault' },
  'Salvage Bench': { what: 'Breaks gear with sockets or quality into currency', get: 'Opens when you bring Renly his Smithing Tools (Act 1). It then works in every town.', area: 'Ogham Village' },
  'Reforging Bench': { what: 'League crafting bench', get: 'Opens when you bring Varric the Reforging Hammer (Act 1).', area: 'Mausoleum of the Praetor' },
  'Currency Exchange': { what: 'Buy and sell currency and gems with other players', get: 'Finn (Act 1), Risu (Act 2), Alva (Act 3), Ange (Act 4) or Hilda (Act 6).', use: 'Orders cost a gold fee. One source says it only opens with Ange in Act 4.' },
  'Humming Pearl': { what: 'Quest item', get: 'From the Beckoning Clam in the Singing Caverns.', use: 'Give it to Rog in Kingsmarch for a rare amulet.', area: 'Singing Caverns' },
  'Torn Map Pieces': { what: 'Quest item, in four parts', get: 'One each on the Isle of Kin, in Kedge Bay, on Whakapanu Island and on Shrike Island.', use: 'Give them to Makoru, who then sails you to Plunder’s Point.', area: "Plunder's Point" },
};

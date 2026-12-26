import type { Source } from '../lib/types.ts';

// How to cross an area and what lives there. Its rewards, bosses and secrets are in activities.ts.
export type AreaNote = {
  /** The shortest way through, one step each. */
  way?: string[];
  /** Monsters that can be blue or yellow here. They change with every copy of the area. */
  packs?: string[];
  sources: Source[];
};

const guide = (path: string, label: string): Source => [`https://allthings.how/path-of-exile-2-${path}/`, label];
const WALK1 = guide('act-1-walkthrough', 'Act 1 walkthrough, 22 Dec');
/** The game data page of an area. */
const db = (area: string): Source => [`https://poe2db.tw/us/${area}`, 'Game data'];

export const AREA_NOTES: Record<string, AreaNote> = {
  'The Riverbank': { way: ['Leave the beach to the east, then turn south to the river.', 'Cross the wooden bridge and follow the bank north.', 'Pass the first checkpoint. At the second one, lit by torches, take the bridge.', 'Kill The Bloated Miller and walk into town.'], packs: ['Drowned', 'Porcupine Crab'], sources: [WALK1] },
  Clearfell: { way: ['Mud Burrow is the cave mouth right next to the waypoint.', 'Do the campsite and Beira.', 'Leave on the far side for The Grelwood.'], packs: ['Vile Hag', 'Lumbering Dead', 'Vile Imp', 'Rotten Wolf'], sources: [WALK1, db('Clearfell')] },
  'Mud Burrow': { way: ['Follow the tunnels to the Vile Nest on the map.', 'Kill The Devourer and leave.', 'Stuck in a dead end? Click any checkpoint to jump to another one.'], packs: ['Mud Simulacrum', 'Wretched Rattler', 'Flesh Larva'], sources: [WALK1, db('Mud_Burrow')] },
  'The Grelwood': { way: ['Find the Tree of Souls.', 'Cross the glowing wooden bridge on the east side, below a campfire with a checkpoint, to The Red Vale.', 'Bring the runes to Renly in town, then come back to the tree.', 'Leave through the misty passage between giant orange mushrooms in the north-east.'], packs: ['Werewolf Prowler', 'Pack Werewolf', 'Fungal Zombie', 'Vile Imp'], sources: [WALK1, guide('grim-tangle-entrance', 'Grim Tangle, 21 Dec')] },
  'The Red Vale': { way: ['Light the three Obelisks of Rust on the wide loop.', 'Kill The Rust King at the last one.', 'Go back to town: the area has no other exit.'], packs: ['Ancient Ezomyte', 'Maw Demon', 'Bloom Serpent', 'Risen Arbalest'], sources: [guide('rust-king', 'Rust King, 21 Dec'), db('The_Red_Vale')] },
  'The Grim Tangle': { way: ['Walk to the roots just past the waypoint and summon Una. She opens the way.', 'Cross to the far end.', 'Go through the ruined stone building to the blue-green arch of roots, next to a hooded statue.'], packs: ['Fungal Proliferator', 'Fungal Artillery', 'Fungal Zombie', 'Fungal Rattler', 'Fungal Wolf'], sources: [WALK1, guide('grim-tangle-entrance', 'Grim Tangle, 21 Dec')] },
  'Cemetery of the Eternals': { way: ['Talk to Lachlann the Lost at the Memorial Gate, next to the waypoint.', 'Clear the Tomb of the Consort and the Mausoleum of the Praetor for the two key halves.', 'The Tomb is north of the waypoint: a domed crypt with a hooded statue and a lit doorway.', 'Open the gate and kill Lachlann.', 'Leave by the west gate of his graveyard, then go south-west to a gap in the stone wall.'], packs: ['Undertaker', 'Burdened Wretch', 'Frost Wraith', 'Hungering Stalker', 'Death Knight', 'Risen Rattler'], sources: [guide('lachlann-boss', 'Lachlann, 22 Dec'), guide('rite-of-blood', 'Rite of Blood, 21 Dec')] },
  'Mausoleum of the Praetor': { way: ['Do the Blood Basin with Varric.', 'Find the hall called Heart of the Mausoleum and kill Draven.', 'Go back to the Cemetery: the area has no other exit.'], packs: ['Eternal Knight', 'Lightning Wraith', 'Courtesan', 'Ghoul Commander', 'Blood Cretin', 'Skulking Ghoul', 'Risen Rattler', 'Wheelbound Hag'], sources: [guide('how-to-beat-draven', 'Draven'), db('Mausoleum_of_the_Praetor')] },
  'Tomb of the Consort': { way: ['Go through the halls of coffins and the corridor with rubble.', 'Cross the floor with blue light and the hall of braziers and urns.', 'Asinia’s arena follows.'], packs: ['Dread Servant', 'Eternal Knight', 'Bone Stalker', 'Risen Rattler', 'Captured Soul'], sources: [guide('rite-of-blood', 'Rite of Blood, 21 Dec'), db('Tomb_of_the_Consort')] },
  'Hunting Grounds': { way: ['Do The Hunt Begins next to the waypoint.', 'Do the Ritual Altar. Freythorn is on the west side.', 'Follow the road with the signposts to Ogham Village south-west to the Ogham Farmlands.'], packs: ['Venomous Crab', 'Venomous Crab Matriarch', 'Bramble Hulk', 'Bramble Burrower', 'Bramble Rhoa', 'Bramble Ape'], sources: [guide('hunting-grounds', 'Hunting Grounds, 22 Dec')] },
  Freythorn: { way: ['Do the three small Ritual Altars.', 'Do the large altar in the round arena and kill the King in the Mists.', 'Go back: the area has no other exit.'], packs: ['Skeleton Spriggan', 'Cultist Archer', 'Cultist Witch', 'Cultist Warrior', 'Cultist Brute'], sources: [guide('freythorn-king-in-the-mists', 'Freythorn, 22 Dec')] },
  'Ogham Farmlands': { way: ['Follow the lanes between the groups of buildings.', 'Get Una’s Lute on the way.', 'Leave through the large wooden gate marked Ogham Village, with a checkpoint outside.'], packs: ['Scarecrow Beast', 'Pack Werewolf', 'Voracious Werewolf', 'Decrepit Mercenary', 'Rotting Crow', 'Risen Farmhand', 'Mangy Dog'], sources: [WALK1, guide('lost-lute', 'Una’s Lute, 22 Dec')] },
  'Ogham Village': { way: ['Get the tools and the chest at the smithy.', 'Go to the Courtyard of Death and kill The Executioner.', 'Free Leitis on the platform. The exit is right behind it.'], packs: ['Blood Collector', 'Decrepit Mercenary', 'Voracious Werewolf', 'Blood Cretin', 'Burning Dead'], sources: [guide('executioner', 'Executioner, 22 Dec')] },
  'The Manor Ramparts': { way: ['Go west past the first checkpoint. Walls block north and east.', 'Follow the paved streets around to the north.', 'Climb the curved double staircase with lamps.'], packs: ['Iron Thaumaturgist (kill it first)', 'Iron Guard', 'Iron Spearman', 'Courtesan', 'Decrepit Mercenary', 'Blood Carrier', 'Blood Collector', 'Death Knight', 'Gargoyle Demon'], sources: [WALK1] },
  'Ogham Manor': { way: ['Take the waypoint just inside.', 'First floor: the stairs down are behind a curved wooden railing, a little lower than the room.', 'Second floor: cross to the large hall with round platforms. The stairs are under a stone arch.', 'Third floor: find the broken wall over a pit with a chained machine. Touch the checkpoint.', 'Walk along the ledge to the wooden frame and take the lift called Arena.'], packs: ['Iron Thaumaturgist', 'Iron Guard', 'Iron Sharpshooter', 'Iron Enforcer', 'Courtesan', 'Tendril Prowler', 'Blood Carrier (deadly in doorways)', 'Blood Collector'], sources: [guide('ogham-manor', 'Ogham Manor, 23 Dec'), WALK1] },
};

/** What a boat icon says when you hover over it with a Logbook, the island it means, and what is there. Best first. */
export const RUMOURS: [rumour: string, island: string, what: string][] = [
  ['End of the circle…', 'Sprawling Jungle', 'Boss Medved, tier 11'],
  ['The last to fall…', 'Mournful Cliffside', 'Boss Vorana, tier 11'],
  ['Stardrinker…', 'Secluded Temple', 'Boss Uhtred, tier 14'],
  ['Origin of the fall…', 'Obscure Island', 'Boss Olroth, tier 14'],
  ['Fallen stars…', 'Moor of Fallen Skies', 'Stronger Remnants with up to 10 runes'],
  ['Unknown ruins…', 'Exhumed Ruins', 'Leyline puzzle'],
  ['A good fellow…', 'Moment of Zen', 'A free unique'],
  ['Almost paradise.', 'Untainted Paradise', 'A lot of experience'],
  ['All that glitters…', 'Castaway', 'Buried gold'],
  ['Reflective waters…', 'The Fractured Lake', 'Special ring or amulet'],
  ['Endless cliffs…', 'Craggy Peninsula', 'More rare items, Rogue Exiles'],
  ['Sulphite!', 'Scorched Cay', 'Sulphite and a hidden boss'],
  ['Cold as ice…', 'Frigid Bluffs', 'Frozen bosses, Vaal relics'],
  ['Wild roaming free…', 'Lush Isle', 'Experience, totems'],
  ['Warm but risky…', 'Grazed Prairie', 'Azmeri wisps, hoards'],
  ['It’s dry at least…', 'Sloughed Gully', 'Locked chests, stronger monsters'],
  ['Nothin’ to drink…', 'Stagnant Basin', 'Oil derricks that explode'],
  ['Crazed Chieftain…', 'The Jade Isles', 'Boss fight. Dying can end it'],
  ['Bleak and awful…', 'Barren Atoll or Bleached Shoals', 'Guides swap these two'],
  ['Somethin’ fishy…', 'Bleached Shoals or Barren Atoll', 'Guides swap these two'],
];

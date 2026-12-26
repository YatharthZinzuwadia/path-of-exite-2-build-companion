import type { ActId, Activity } from '../lib/types.ts';

// Everything to do in an area beyond what other files already hold, in the order to do it: secrets, side areas,
// named enemies, people, chests, items. Checklist items, free gems and bosses are added by src/lib/areas.ts; an
// entry with the id of one of those replaces it. Ids are saved ticks: never rename them.
// Areas are spelled as in areas.json. Maps have no list there, so any name works.
export const ACTIVITIES: Partial<Record<ActId, Activity[]>> = {};

/** Acts whose research is in, so an area with nothing hidden isn't mistaken for one that wasn't looked at. */
export const RESEARCHED: { secrets: ActId[]; everything: ActId[] } = { secrets: [], everything: [] };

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

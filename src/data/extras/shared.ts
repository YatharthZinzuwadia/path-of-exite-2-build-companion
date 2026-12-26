// Orders that several builds share word for word, with only the names changing.
import type { Advice, BuildExtras, Source } from '../../lib/types.ts';

type Row = Omit<Advice, 'build'>;
const cc = (page: string, name: string): Source => [`https://conquestcapped.com/guides/path-of-exile-2/${page}/`, name];
export const SKILLS: Source = ['https://maxroll.gg/poe2/resources/skills-in-path-of-exile-2', 'Skill guide, 14 Dec'];
export const LEVELING: Source = ['https://maxroll.gg/poe2/getting-started/comprehensive-league-start-leveling-guide', 'Leveling guide, 11 Dec'];
export const POB: Source = ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/cce19dd/src/Data', 'Path of Building data'];
export const ANOINT = cc('anoint', 'Anoint guide, 17 Dec');
const EXPEDITION = cc('expedition-league-guide', 'Expedition guide, 12 Dec');
const ENDGAME = cc('endgame', 'Endgame guide, 12 Dec');
export const NPCS: Source = ['https://ninthskygames.com/en/poe2/guides/poe2-npc-guide', 'NPC guide, 18 Dec'];
const REMNANT_LIST: Source = ['https://wikily.gg/path-of-exile-2/expedition/campaign-remnant-bonus-rewards', 'Remnant bonuses'];

/** The runic stones whose order depends on the build, in the order you meet them. */
const STONES = {
  act1: { tangle: 'The Grim Tangle · Uncut Skill Gem (level 3)', consort: 'Tomb of the Consort · Artificer’s Orb', ramparts: 'The Manor Ramparts · Uncut Skill Gem (level 5)', manor: 'Ogham Manor · Orb of Alchemy' },
  act2: { outskirts: 'Vastiri Outskirts · Uncut Spirit Gem (level 5)', gates: 'The Halani Gates · Gemcutter’s Prism', badlands: 'Mastodon Badlands · Lesser Jeweller’s Orb' },
  act3: { waterways: 'The Matlan Waterways · Uncut Spirit Gem (level 10)', jungle: 'Jungle Ruins · Uncut Support Gem (level 3)', crypts: 'The Venom Crypts · Uncut Skill Gem (level 9)', kopec: 'Temple of Kopec · Uncut Spirit Gem (level 11)', aggorat: 'Aggorat · Uncut Skill Gem (level 11)' },
  act4: { kin: 'Isle of Kin · Gemcutter’s Prism', kedge: 'Kedge Bay · Uncut Support Gem (level 4)', ngakanu: 'Ngakanu · Greater Jeweller’s Orb' },
} as const;
type StoneOrders = { [Act in keyof typeof STONES]: Partial<Record<keyof (typeof STONES)[Act], string>> };

/** One line per runic stone. Leave out The Manor Ramparts to keep the general order. */
export const stones = (orders: StoneOrders): BuildExtras['remnants'] =>
  Object.fromEntries(Object.entries(orders).map(([act, texts]) => [act, Object.entries(texts).map(([stone, text]) => ({
    what: (STONES[act as keyof typeof STONES] as Record<string, string>)[stone], text, source: REMNANT_LIST,
  }))]));

/** Gold per act: the same flasks and boots for everyone, plus the weapon. */
export const goldRows = (first: Row, weapon: string): Record<'act1' | 'act2' | 'act3' | 'act4' | 'act5' | 'maps', Row> => {
  const row = (text: string | string[], source = LEVELING): Row => ({ what: 'Gold', text, source });
  return {
    act1: first,
    act2: row(['Flasks: Grand at level 16, Giant at 23, Colossal at 30.', 'Boots with 15% movement speed.', weapon, 'Level 23: a belt with a charm slot.']),
    act3: row(['Level 33: boots with 20% movement speed.', 'Level 40: Gargantuan flasks.', weapon]),
    act4: row(['Level 46: boots with 25% movement speed.', 'Level 50: Transcendent flasks.', weapon]),
    act5: row(weapon),
    maps: row(['Pay the fees of the Currency Exchange and the trade site.', 'Buy Waystones from Doryani when you run out.', 'Gamble at Alva only for a slot with no rare item.'], ENDGAME),
  };
};

export const OLROTH: Row = { what: 'Olroth, the Expedition boss', text: ['Do an Expedition you find in a map.', 'Travel to the Ruins of Kingsmarch, on the south-east coast of the Atlas.', 'Follow the questline to Olroth.'], source: EXPEDITION };
export const PICK_OLROTH: [text: string, reward: undefined, source: Source] = ['Expedition, to Olroth', undefined, EXPEDITION];

/** How to anoint an amulet with three Liquid Emotions, in order. */
export const anoint = (name: string, level: number, liquids: [string, string, string], price = '', source = ANOINT): Row => ({
  what: `Anoint ${name} at level ${level}`, source,
  text: ['Wait for an amulet you will keep.', `Buy at the Currency Exchange: ${liquids.join(', ')}.${price && ` About ${price} together.`}`, 'Put the amulet in the top slot. Ctrl-click the three in that order and press Instil.'],
});

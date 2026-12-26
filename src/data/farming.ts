// Where to farm in each act and in maps: one order per act, then the best place for each thing you may need.
// Shown on /farming, the Now and Loot tabs, and on the page of each area.
import type { Advice, FarmPhase, Source } from '../lib/types.ts';

const cc = (page: string, label: string): Source => [`https://conquestcapped.com/guides/path-of-exile-2/${page}/`, label];
const at = (page: string, label: string): Source => [`https://allthings.how/path-of-exile-2-${page}/`, label];
const STRONGER = cc('get-stronger', 'Getting stronger');
const SPEED = cc('campaign-speedrun', 'Campaign speedrun');
const RACKS = cc('best-leveling-weapons', 'Leveling weapons');
const TIPS = cc('tips-and-tricks', 'Tips, 11 Dec');
const DRUID: Source = ['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide', 'Druid guide, 17 Dec'];
const SALVAGE: Source = ['https://games.gg/path-of-exile-2/guides/path-of-exile-2-salvage-bench-how-to-salvage-and-disenchant-items/', 'Salvage guide, 23 Dec'];
const CAMPAIGN: Source = ['https://maxroll.gg/poe2/getting-started/path-of-exile-2-campaign-guide', 'Campaign guide, 12 Dec'];
const SUPPLIES: Source = ['https://outputlag.com/guides/path-of-exile-2-how-to-get-supplies-varric-battles/', 'Supplies'];
const ONE_SITE = 'The place comes from one site. The levels are worked out from the experience rule.';

/** True in every act. */
export const FARM_RULES: Advice[] = [
  { what: 'Farm an area again', text: 'Ctrl+click its waypoint or door and pick NEW. The layout is new and the monsters are back.', source: at('how-to-reset-instance', 'Resetting an area') },
  { what: 'Pick the right area', text: 'Farm areas from 2 levels below you to 3 above. Further away you lose experience.', source: ['https://metabot.gg/en/path-of-exile-2/leveling', 'Experience by level'] },
  { what: 'On the way', text: 'Take every shrine, open every strongbox, and break every crystal with a monster in it.', source: cc('strongboxes', 'Strongboxes') },
  { what: 'A boss stops you', text: 'Go back one area and clear it until you are 2 levels higher.', source: STRONGER },
  { what: 'Dying', text: 'Costs no experience in the campaign. From area level 65 a death takes 10% of your level.', source: ['https://onlyfarms.gg/guides/path-of-exile-2-leveling-guide/', 'Leveling guide'] },
  { what: 'What to sell', text: 'Body armour, bows, crossbows and wands pay the most gold. Leave flasks and cheap helmets and boots.', source: cc('early-currency-farm', 'Early currency') },
];

export const FARMING: FarmPhase[] = [
  {
    act: 'act1', name: 'Act 1', from: 1, to: 15, leaveAt: 13, source: SPEED,
    order: 'Don’t farm Act 1.', why: 'Play straight through and leave it at level 13 or higher.',
    farms: [
      {
        goal: 'Levels', area: 'The Manor Ramparts', levels: [11, 14],
        when: 'Only if you are under 13 there, or Count Geonor stops you.',
        steps: [
          'Take the waypoint to The Manor Ramparts.',
          'Go west past the first checkpoint and follow the paved streets north. Kill every pack: blue and yellow ones give the most.',
          'Kill the Iron Thaumaturgists first. They send trails of fire.',
          'Turn back at the double staircase to Ogham Manor. Don’t go in.',
          'Ctrl+click the waypoint, pick NEW and run it again. Do two or three runs, then go on.',
        ],
        get: 'experience, gold, items to sell or break down, and random gems and orbs.',
        danger: 'trails of fire on the ground.',
        unsure: ONE_SITE,
        sources: [STRONGER, SPEED],
      },
      {
        goal: 'Gold', area: 'Mausoleum of the Praetor', levels: [8, 15],
        when: 'Only when you are short of gold for something you need. Stop once you can pay.',
        steps: [
          'Take the waypoint to the Mausoleum of the Praetor.',
          'Find the very large sarcophagus in blue light, next to a checkpoint. It moves every time.',
          'Click the glowing blue switch on the pillar beside it, then take the stairs.',
          'Pick up every gold pile and open the chest.',
          'Take the waypoint, Ctrl+click the Mausoleum, pick NEW and repeat.',
        ],
        get: 'about 25 gold piles and a chest. One measured run gave 294 gold.',
        unsure: 'The amount comes from one run on one site.',
        sources: [at('forgotten-riches', 'Forgotten Riches'), ['https://poe2-build-navi-jp.github.io/guides/mausoleum-hidden-switch/', 'Repeating it (Japanese)'], ['https://note.com/fresh_okapi3816/n/n4833d16933b4', 'Repeating it, second source (Japanese)']],
      },
    ],
    rest: [
      { what: 'Weapon', build: 'duel', text: 'At level 5 open every weapon rack in The Red Vale and look for a Bastard Sword. At level 9 buy a Vampiric Longsword from Renly. Check Renly at every new level.', source: RACKS },
      { what: 'Weapon', build: 'monk', text: 'At level 5 open every weapon rack in The Red Vale and look for a Shortbow. At level 11 buy a Warden Bow from Renly. Check Renly at every new level.', source: RACKS },
      { what: 'Weapon', build: 'druid', text: 'Skip the racks in The Red Vale. At every new level check Una for your sceptre, and Renly for the two-handed mace.', source: DRUID },
      { what: 'Uncut gems', text: 'Don’t farm. Take the free ones listed on the Loot tab. Still short: the Hooded One turns a gem you don’t use back into an uncut gem.', source: TIPS },
      { what: 'Spirit gem', text: 'Don’t farm. The King in the Mists in Freythorn gives it.', source: TIPS },
      { what: 'Orbs', text: 'Don’t farm. Break down what you don’t wear.', source: SALVAGE },
      { what: 'Runes', text: 'Don’t farm. Swap the Blank Rune from Ogham Village with Renly.', source: CAMPAIGN },
      { what: 'Gambling at Finn', text: 'Only when the shop doesn’t sell the base you need. The price rises with your level and the result is random.', source: at('gambling', 'Gambling') },
      { what: 'League supplies', text: 'Don’t farm. Kill the guards of each cache you pass.', source: SUPPLIES },
    ],
  },
  {
    act: 'act2', name: 'Act 2', from: 16, to: 31, leaveAt: 29, source: SPEED,
    order: 'Don’t farm Act 2.', why: 'Play straight through and leave it at level 29 or higher.',
    farms: [
      {
        goal: 'Levels', area: 'Dreadnought', levels: [27, 29],
        when: 'Only if you are under 29 there, or Jamanra stops you.',
        steps: [
          'Take the waypoint to the Dreadnought.',
          'Start on the south-east wagon and keep going north-west over the slatted bridges. Kill every pack.',
          'Turn back at the wagon of burning bodies, where the checkpoint is. The boss is up at the throne.',
          'Ctrl+click the waypoint, pick NEW and run it again. Do two or three runs, then fight Jamanra.',
        ],
        get: 'experience, gold, items to sell or break down, and random gems and orbs.',
        danger: 'Faridun Butchers and plague swarms.',
        unsure: ONE_SITE,
        sources: [STRONGER, SPEED],
      },
    ],
    rest: [
      { what: 'Gold', text: 'Don’t farm. Sell what you pick up. No Act 2 treasure room is known to refill.', source: cc('early-currency-farm', 'Early currency') },
      { what: 'Weapon', text: 'Check Shambrin at every new level. The base to look for is on the Loot tab.', source: TIPS },
      { what: 'Uncut gems', text: 'Don’t farm. Take the free ones listed on the Loot tab. Still short: turn a gem you don’t use back into an uncut gem at the Hooded One.', source: TIPS },
      { what: 'Spirit gem', text: 'Don’t farm. Rattlecage, the first boss of the Trial of the Sekhemas, gives one.', source: TIPS },
      { what: 'Orbs', text: 'Don’t farm. Break down what you don’t wear.', source: SALVAGE },
      { what: 'Runes', text: 'Don’t farm. Click the fallen Titan’s sword in The Titan Grotto.', source: cc('act-2', 'Act 2 guide, 12 Dec') },
      { what: 'Trials', text: 'Don’t farm. Run the Trial of the Sekhemas once, for your Ascendancy.', source: cc('sekhemas-rewards-farming', 'Sekhemas rewards') },
      { what: 'League supplies', text: 'Don’t farm. Kill the guards of each cache you pass.', source: SUPPLIES },
    ],
  },
  {
    act: 'act3', name: 'Act 3', from: 32, to: 44, leaveAt: 41, source: SPEED,
    order: 'Don’t farm Act 3.', why: 'Play straight through and leave it at level 41 or higher.',
    farms: [
      {
        goal: 'Levels', area: 'The Azak Bog', levels: [35, 41],
        when: 'Only if you are under 41 late in the act, or a boss stops you.',
        steps: [
          'Take the waypoint to The Matlan Waterways and go into The Azak Bog. The entrance is near the dead body of Servi’s son.',
          'Clear the open area and kill the blue and yellow packs. Kill Ignagduk if you still need the reward.',
          'Go back to the entrance, Ctrl+click it, pick NEW and clear it again. Do two or three runs.',
        ],
        get: 'experience, gold, items to sell or break down, and random gems and orbs.',
        danger: 'fire attacks everywhere. Bring fire resistance.',
        unsure: ONE_SITE,
        sources: [STRONGER, SPEED],
      },
    ],
    rest: [
      { what: 'Gold', text: 'Don’t farm. Pick up every golden idol in Utzaal and Aggorat and sell them all to Oswald.', source: cc('act-3', 'Act 3 guide, Dec 2026') },
      { what: 'Weapon and armour', text: 'At every new level visit the two hidden sellers: weapons at the camp in Infested Barrens, armour at the camp in Jungle Ruins.', source: cc('act-3', 'Act 3 guide, Dec 2026') },
      { what: 'Uncut gems', text: 'Don’t farm. Take the free ones listed on the Loot tab. Still short: turn a gem you don’t use back into an uncut gem at the Hooded One.', source: TIPS },
      { what: 'Orbs', text: 'Don’t farm. Break down what you don’t wear.', source: SALVAGE },
      { what: 'Trials', text: 'Don’t farm. Run The Trial of Chaos once, for your next two Ascendancy points.', source: cc('ascendancy-points-guide', 'Ascendancy guide, 10 Dec') },
      { what: 'League supplies', text: 'Don’t farm. Kill the guards of each cache you pass.', source: SUPPLIES },
    ],
  },
];

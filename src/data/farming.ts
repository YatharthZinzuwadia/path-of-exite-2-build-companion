// Where to farm in each act and in maps: one order per act, then the best place for each thing you may need.
// Shown on /farming, the Now and Loot tabs, and on the page of each area.
import { withOwn } from './extras/index.ts';
import type { Advice, Farm, FarmPhase, Source } from '../lib/types.ts';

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
const GEMS = 'Don’t farm. Take the free ones listed on the Loot tab. Still short: turn a gem you don’t use back into an uncut gem at the Hooded One.';

const ONLY: Source = ['https://onlyfarms.gg/guides/path-of-exile-2-leveling-guide/', 'Leveling guide, 16 Dec'];
const EPIC: Source = ['https://epiccarry.com/blogs/poe-2-leveling-guide/', 'Leveling guide, 13 Dec'];
const GOLD: Source = ['https://expcarry.com/poe-2-gold-farming-guide', 'Gold guide, 15 Dec'];
const EARLY = cc('early-currency-farm', 'Early currency');
const EXPEDITION = cc('expedition-farming-atlas', 'Expedition farming, 13 Dec');
const TIERS = cc('farming-tier-list', 'Farming tier list, 13 Dec');
const TRADE = cc('poe-2-currency-trading', 'Trading guide, 13 Dec');
const ISLAND_SOURCES: Source[] = [cc('unique-maps', 'Unique maps, 13 Dec'), ['https://dving.net/guides/poe-2-unique-maps-guide', 'Unique maps, 16 Dec']];
const MAP = 'How to clear a map';

// Farms that several map phases share.
const WAYSTONES: Farm = {
  goal: 'Waystones', area: MAP, levels: [65, 100],
  steps: [
    'Spend your best Waystone on a map with a boss: bosses are the main source of higher ones.',
    'Short? Buy from Doryani in the Ziggurat Refuge. He sells one tier below your best finished map and restocks when you level.',
    'Turn three of one tier into one of the next at the Forgemaster’s Bench.',
    'Before you use one: Transmutation, then Alchemy on tier 1 to 5. Alchemy on tier 6 to 13. On tier 14 and 15 Alchemy, then Exalted Orbs up to 5 modifiers. Never 6: you get no revive.',
  ],
  get: 'higher Waystones.',
  sources: [['https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/', 'Atlas guide, 16 Dec'], cc('endgame', 'Endgame guide, 12 Dec'), cc('waystone-crafting', 'Waystone guide, 12 Dec')],
};
const CHEST_RUNS: Farm = {
  goal: 'Orbs, with Expedition chest runs', area: 'Ocean and islands', levels: [70, 100],
  when: 'When you hold a Logbook and a tier 6 or higher Waystone.',
  steps: [
    'First time: unlock the ocean with the steps on the Ocean and islands page.',
    'Use a Logbook on a boat icon next to a map you finished. Leave the Tablet slots empty.',
    'Place your explosives over the red flags and the yellow currency chests. Keep the remnants (blue stars) outside the blasts.',
    'Detonate, kill everything and open every yellow currency chest.',
    'Set off a remnant only for a Divine, an Annulment, a Perfect Jeweller’s Orb or a Boon you don’t have.',
    'Nothing good in a region? Set off one explosive near the start and leave.',
    'Sell spare expedition currency on the Currency Exchange. Keep the Logbooks.',
  ],
  get: 'orbs from the chests, and Logbooks from the monsters at the red flags. One player estimate: about 1 Divine per 10 yellow chests.',
  danger: 'use Waystones with 4 modifiers at most. Duelist: don’t attack enemies off screen on hard maps. One guide says it can crash the game. Monk: keep your distance.',
  sources: [EXPEDITION, ['https://raidrelay.com/poe-2-grand-expedition-farming', 'Grand Expedition farming, 25 Dec'], TIERS],
};
const ISLANDS: Farm[] = [
  {
    goal: 'Gold', area: 'Unique maps', levels: [70, 100],
    when: 'When an island’s rumour says “All that glitters”.',
    steps: [
      'Get fire resistance to 75% first.',
      'Clear the outer ring and free the four treasure-bound souls.',
      'Kill Torrek of the Drowned Fleet by a wreck and pick up the Rotten Satchel Charge.',
      'Place it in the raised centre where the souls circle, then collect the treasure.',
    ],
    get: 'a lot of gold.', danger: 'Torrek deals fire damage and hits hard.', sources: [...ISLAND_SOURCES, GOLD],
  },
  {
    goal: 'A free unique', area: 'Unique maps', levels: [70, 100],
    when: 'When an island’s rumour says “A good fellow”.',
    steps: ['Enter. The map completes at once.', 'Talk to the Nameless Seer and take the unique your build can use. None fits? Take one to sell.'],
    get: 'one unique.', sources: ISLAND_SOURCES,
  },
  {
    goal: 'Bonus experience', area: 'Unique maps', levels: [70, 100],
    when: 'When an island’s rumour says “Almost paradise”.',
    steps: ['Enter and kill every rare on the minimap.'],
    get: '200 to 400% more experience. The monsters drop no items.', danger: 'a death costs experience.', sources: ISLAND_SOURCES,
  },
];

/** True in every act. */
export const FARM_RULES: Advice[] = [
  { what: 'Farm an area again', text: 'Ctrl+click its waypoint or door and pick NEW. The layout is new and the monsters are back.', source: at('how-to-reset-instance', 'Resetting an area') },
  { what: 'Pick the right area', text: 'Farm areas from 2 levels below you to 3 above. Further away you lose experience.', source: ['https://metabot.gg/en/path-of-exile-2/leveling', 'Experience by level'] },
  { what: 'On the way', text: 'Take every shrine, open every strongbox, and break every crystal with a monster in it.', source: cc('strongboxes', 'Strongboxes') },
  { what: 'A boss stops you', text: 'Go back one area and clear it until you are 2 levels higher.', source: STRONGER },
  { what: 'Dying', text: 'Costs no experience in the campaign. From area level 65 a death takes 10% of your level.', source: ['https://onlyfarms.gg/guides/path-of-exile-2-leveling-guide/', 'Leveling guide'] },
  { what: 'What to sell', text: 'Body armour, bows, crossbows and wands pay the most gold. Leave flasks and cheap helmets and boots.', source: cc('early-currency-farm', 'Early currency') },
];

const PHASES: FarmPhase[] = [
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
      { what: 'Weapon', build: 'druid', text: 'Check Zarka for a better staff at every new level. Zarka sells the caster weapons.', source: cc('act-2', 'Act 2 guide, 12 Dec') },
      { what: 'Uncut gems', text: GEMS, source: TIPS },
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
      { what: 'Uncut gems', text: GEMS, source: TIPS },
      { what: 'Orbs', text: 'Don’t farm. Break down what you don’t wear.', source: SALVAGE },
      { what: 'Trials', text: 'Don’t farm. Run The Trial of Chaos once, for your next two Ascendancy points.', source: cc('ascendancy-points-guide', 'Ascendancy guide, 10 Dec') },
      { what: 'League supplies', text: 'Don’t farm. Kill the guards of each cache you pass.', source: SUPPLIES },
    ],
  },
  {
    act: 'act4', name: 'Act 4', from: 45, to: 51, leaveAt: 48, source: SPEED,
    order: 'Don’t farm Act 4.', why: 'Play straight through and leave it at level 48 or higher.',
    farms: [
      {
        goal: 'Levels', area: 'Isle of Kin', levels: [41, 48],
        when: 'Only if you are under 48 late in the act, or a boss stops you.',
        steps: [
          'Take the waypoint to Isle of Kin.',
          'Clear the shore and the old mine. Kill the rare in the Beast Pen and every blue or yellow pack.',
          'Stop before the Blind Beast. Ctrl+click the waypoint, pick NEW and run it again.',
        ],
        get: 'experience, gold, items to sell or break down, and random gems and orbs.',
        unsure: ONE_SITE,
        sources: [STRONGER, SPEED],
      },
    ],
    rest: [
      { what: 'Gold', text: 'Don’t farm. Finish the quest in Journey’s End: it pays 7,500 gold, once.', source: ['https://poexile.com/campaign/', 'Campaign list, 24 Dec'] },
      { what: 'Orbs', text: 'Don’t farm. Ring both golden bells in Arastas for 3 Regal Orbs and 3 Exalted Orbs, once.', source: cc('act-4', 'Act 4 guide, Dec 2026') },
      { what: 'Weapon and armour', text: 'Check Dannig at every new level. Before the last fight of the act, check Ruhaki in Ngakanu.', source: cc('act-4', 'Act 4 guide, Dec 2026') },
      { what: 'Uncut gems', text: GEMS, source: TIPS },
      { what: 'Verisium', text: 'Open every Expedition you meet. Don’t reset areas to look for more.', source: cc('runeforging', 'Runeforging guide, 23 Dec') },
      { what: 'League supplies', text: 'Don’t farm. Kill the guards of each cache you pass.', source: SUPPLIES },
    ],
  },
  {
    act: 'act5', name: 'Act 5', from: 52, to: 59, leaveAt: 55, source: SPEED,
    order: 'Don’t farm Act 5.', why: 'Play straight through and leave it at level 55 or higher.',
    farms: [
      {
        goal: 'Levels', area: 'Gardens of Cecilia', levels: [51, 55],
        when: 'Only if you are under 55 late in the act, or a boss stops you.',
        steps: [
          'Take the waypoint to the Gardens of Cecilia.',
          'Clear it on the way to the Fallen Estates, the hedge maze included. Turn back at the exit.',
          'Ctrl+click the waypoint, pick NEW and run it again.',
        ],
        get: 'experience, gold, items to sell or break down, and random gems and orbs.',
        unsure: 'No guide names this place. We picked it because it has a waypoint and no boss.',
        sources: [SPEED],
      },
    ],
    rest: [
      { what: 'Orbs', text: 'Don’t farm. Kill Phanos in the Temple of Wealth in Eternal Pantheon, once.', source: ['https://domistae.github.io/poe2-leveling/poe2_act5_guide.html', 'Act 5 leveling guide'] },
      { what: 'Weapon', text: 'Check Cedrus at every new level.', source: cc('act-5', 'Act 5 guide, 12 Dec') },
      { what: 'Weapon', build: 'monk', text: 'No seller in Act 5 is known to sell bows. Gamble for one at Ange.', source: cc('act-5', 'Act 5 guide, 12 Dec') },
      { what: 'Runes', text: 'Don’t farm. Open the two chests of the giant chess board in the Gardens of Cecilia for two Greater Runes, once.', source: ['https://domistae.github.io/poe2-leveling/poe2_act5_guide.html', 'Act 5 leveling guide'] },
      { what: 'Uncut gems', text: GEMS, source: TIPS },
      { what: 'Gold', text: 'Don’t farm. Sell what you pick up.', source: cc('early-currency-farm', 'Early currency') },
    ],
  },
  {
    act: 'act6', name: 'Act 6', from: 60, to: 64, leaveAt: 58, source: SPEED,
    order: 'Don’t farm Act 6.', why: 'Leave it at level 58 or higher. From 59 your first maps give full experience.',
    farms: [
      {
        goal: 'Levels', area: 'Domain of the Beast', levels: [58, 60],
        when: 'Only if the last bosses stop you. Under level 58 do this in the Corrupted Expanse instead.',
        steps: [
          'Take the waypoint to the Domain of the Beast.',
          'Clear the path and break the essence crystals. Stop before the Nexus of Nightmare.',
          'Ctrl+click the waypoint, pick NEW and run it again, until you beat the boss.',
        ],
        get: 'experience, gold, items to sell or break down, and essences from the crystals.',
        danger: 'the monsters are 4 or more levels above you. Clear one pack at a time.',
        unsure: 'The guide only says to farm the area before the boss. We worked out which one that is.',
        sources: [STRONGER],
      },
    ],
    rest: [
      { what: 'Orbs', text: 'Don’t farm. Open the strongboxes before the Beast, and the Beast’s Loot chest after it, once.', source: ['https://raiddex.com/en/path-of-exile-2/guides/act-6', 'Act 6 guide, 12 Dec'] },
      { what: 'Weapon and armour', text: 'Check Delwyn at every new level. Take the free unique from Kaladi in Asala’s Dream before you kill Asala.', source: ['https://pathofexile2guide.com/map/act-6/', 'Act 6 map guide'] },
      { what: 'Uncut gems', text: 'Don’t farm. Keep spare ones for level 65, when your build changes.', source: TIPS },
      { what: 'Abyss bones', text: 'Use every Gnawed bone before your first map. They stop working on items above item level 64.', source: cc('abyssal-bones', 'Abyss bones guide, 12 Dec') },
    ],
  },
  {
    act: 'maps', name: 'Maps, tier 1 to 5', from: 65, to: 72, source: ONLY,
    order: 'Don’t farm yet.', why: 'Go up a tier as soon as a map goes without a death, and be on tier 6 by level 72. Tier 6 opens the Expedition chest runs.',
    farms: [
      {
        goal: 'Levels', area: MAP, levels: [65, 72],
        steps: [
          'Open the highest Waystone you can clear without dying, with 4 modifiers at most.',
          'Kill every pack and take every shrine.',
          'Finish the league event and the map boss.',
          'Open the next Waystone. Go up a tier when a map goes without a death.',
        ],
        get: 'experience, orbs, Waystones and items to sell.',
        danger: 'a death takes 10% of your level’s experience.',
        sources: [ONLY, EPIC],
      },
      {
        goal: 'Orbs', area: MAP, levels: [65, 72],
        when: 'Do every Expedition you meet, until you own a tier 6 Waystone.',
        steps: [
          'Own an Expedition Tablet? Put it in with your Waystone.',
          'Place your explosives so that they reach as many chests as possible.',
          'Detonate, kill what comes out and open every chest.',
          'Skip a remnant that makes the monsters too strong. Always take a Boon you don’t have.',
          'Keep every Logbook: it is your next money farm.',
        ],
        get: 'orbs and Logbooks.',
        danger: 'remnants make the monsters stronger.',
        sources: [EARLY, EXPEDITION],
      },
      WAYSTONES,
    ],
    rest: [
      { what: 'Before your first Waystone', text: 'Get fire, cold and lightning resistance to 75%.', source: STRONGER },
      { what: 'Uncut gems', text: 'Don’t farm. Buy the one you miss on the Currency Exchange.', source: TRADE },
      { what: 'Gold', text: 'Don’t farm. Sell your magic items after each map. Still short: sell the rares too.', source: GOLD },
      { what: 'Weapon and armour', text: 'Don’t farm. Buy a rare on the trade site for each weak slot, resistances first.', source: TRADE },
      { what: 'Runes', text: 'Don’t farm. Buy the ones your Gear tab names.', source: TRADE },
      { what: 'Uniques', text: 'Don’t farm. Buy the ones your Gear tab names, and don’t spend Orbs of Chance on them.', source: TRADE },
      { what: 'Delirium', text: 'Don’t farm. It is hard on a fresh character. Do only what your amulet anoint needs.', source: TIERS },
      { what: 'Breach', build: 'monk', text: 'Do the Breaches your Archon of Chayula quest asks for, and no more.', source: cc('breach-farming', 'Breach farming, 12 Dec') },
      { what: 'Varric’s war', text: 'Don’t farm. It is separate from the Atlas, so leave it for later.', source: at('atlas-endgame-guide', 'Atlas guide, 24 Dec') },
    ],
  },
  {
    act: 'maps', name: 'Maps, tier 6 to 13', from: 73, to: 79, source: EXPEDITION,
    order: 'Farm Expedition chest runs whenever you hold a Logbook.', why: 'Without one, push up the Atlas. Be on tier 14 by level 80.',
    farms: [
      CHEST_RUNS,
      {
        goal: 'Levels', area: MAP, levels: [73, 79],
        steps: [
          'Open the highest Waystone you can clear without dying, with 4 modifiers at most.',
          'Kill every pack and take every shrine.',
          'Finish the league event and the map boss, then open the next one.',
        ],
        get: 'experience, orbs, Waystones and items to sell.',
        danger: 'a death takes 10% of your level’s experience.',
        sources: [ONLY, EPIC],
      },
      WAYSTONES,
      ...ISLANDS,
    ],
    rest: [
      { what: 'Gems, runes, weapon and armour', text: 'Don’t farm. Buy what you miss.', source: TRADE },
      { what: 'Abyss bones', text: 'Close every Abyss you meet. Ancient bones start at tier 11.', source: ['https://poexile.com/farming', 'Farming, 23 Dec'] },
      { what: 'Trials', text: 'Don’t farm. Run the Trial of the Sekhemas once at level 75 or higher, for your 4th Ascendancy.', source: cc('ascendancy-points-guide', 'Ascendancy guide, 10 Dec') },
    ],
  },
  {
    act: 'maps', name: 'Maps, tier 14 to 16', from: 80, to: 100, source: EXPEDITION,
    order: 'Farm here.', why: 'Run tier 15 Expedition chest runs for money, and your highest maps for levels.',
    farms: [
      CHEST_RUNS,
      {
        goal: 'Levels', area: MAP, levels: [80, 100],
        when: 'Tier 15, and tier 16 once you have one. From level 96, the highest tier you never die in.',
        steps: [
          'Open the highest Waystone you never die in.',
          'Add Breach and Abyss Tablets that raise experience. Your clearing is slow? Use Abyss only: Breach can overwhelm you.',
          'Take every shrine. The Enlightening Shrine gives much more experience.',
          'Kill every pack and finish the map.',
        ],
        get: 'experience. Above level 90 you always lose a part of it.',
        danger: 'a death takes 10% of your level’s experience.',
        sources: [ONLY, EPIC],
      },
      WAYSTONES,
      ...ISLANDS,
    ],
    rest: [
      { what: 'A tier 16 Waystone', text: 'Use a Vaal Orb on a spare tier 15. Never on your last one.', source: cc('waystone-crafting', 'Waystone guide, 12 Dec') },
      { what: 'Gems, runes, weapon and armour', text: 'Don’t farm. Buy them.', source: TRADE },
      { what: 'Uniques', text: 'Don’t farm. Buy the ones your Gear tab names.', source: TRADE },
    ],
  },
];
export const FARMING: FarmPhase[] = PHASES.map((phase) => ({ ...phase, rest: withOwn(phase.rest, ({ farming }) => farming[phase.name]) }));

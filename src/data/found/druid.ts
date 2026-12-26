// Druid: what to do with every kind of weapon, off-hand, armour and jewellery it finds.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, skip, wear, never } from './shared.ts';

const DRUID_GUIDE: Source = ['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide', 'Druid guide, 17 Dec'];
const DRUID_END: Source = ['https://www.poe-vault.com/poe2/druid/shaman/rage-totems-build-guide', 'Druid endgame guide, 20 Dec'];
const SHAPESHIFT: Source = ['https://maxroll.gg/poe2/build-guides/the-shapeshift-druid-leveling-guide', 'Shapeshift leveling, 11 Dec'];
const DRUID_DEX = 'You have 7 Dexterity at every level, and its skill gems soon need more. It also can’t use Sunder, your main attack from level 52.';
const SPARE_GEM = 'Your skills stay the same. A spare uncut skill gem goes into Entangle until level 51, and into Sunder from 52.';
const COMPARE_SPELLS = 'Its damage per second means nothing for you. Compare levels of spell skills first, then more Spell Damage, then cast speed.';

export const DRUID: ItemPlan[] = [
  {
    type: 'Two Hand Mace', verdict: 'own', call: 'Until level 13, hold the one with the most damage per second in weapon set II for Mace Strike. From 14 to 89 don’t use one, unless you own Treefingers or The Hammer of Faith. From 90 it is your weapon.',
    why: SPARE_GEM, derived: 'when to replace each one.', sources: [DRUID_GUIDE, DRUID_END, DATA],
    named: [
      { name: 'Hoghunt', verdict: 'until', level: 13, call: 'Put it in weapon set II now and hit bosses with Mace Strike. You need no new gem: Mace Strike keeps Rage I and Rapid Attacks I.', why: 'It does about 45 damage per second and needs no attributes. A good rare mace of that time does 38.', after: 'Your staff takes over. Disenchant it.', derived: 'the damage numbers.', sources: [['https://poe2db.tw/us/Hoghunt', 'Hoghunt'], DRUID_GUIDE, DATA] },
      { name: 'Hrimnor\'s Hymn', verdict: 'until', level: 13, call: 'Put it in weapon set II for Mace Strike, unless you own Hoghunt. You need no new gem.', why: 'About 43 damage per second. Its extra aftershock is for slams, and Mace Strike isn’t one.', after: 'Your staff takes over. Stash it for your Duelist.', derived: 'the damage number.', sources: [DATA] },
      { name: 'Trephina', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'It needs more Strength than you have before your staff takes over.', sources: [DATA] },
      { name: 'The Hammer of Faith', verdict: 'later', level: 61, call: 'Never sell it. With Treefingers, hold it in one hand next to your sceptre. Without them, hold it in both hands with no sceptre, and only while fire, cold and lightning resistance stay at 75%. If one drops lower, stash it until level 90.', why: 'It does about 520 damage per second, and your build wants it from level 90.', derived: 'using it before level 90, from the item texts. Not tested in game.', sources: [DRUID_END, DATA] },
    ],
  },
  {
    type: 'One Hand Mace', verdict: 'later', level: 52, call: 'Stash your best one until level 52. From then on hold the one with the highest physical damage per second, next to your Shrine Sceptre.',
    why: 'Your totems hit with it. A good rare one does about 230 at level 54, 325 at 67 and 400 at 77.', derived: 'the damage numbers.', sources: [DRUID_GUIDE, DRUID_END, DATA],
    named: [
      { name: 'Sadist\'s Mercy', verdict: 'later', level: 67, call: 'Use it, unless your mace does more than 420 physical damage per second.', why: 'The only special one-handed mace that beats a good rare one.', derived: 'the damage number.', sources: [DATA] },
    ],
  },
  {
    type: 'Staff', verdict: 'until', level: 51, call: 'From level 14 it is your weapon. Hold the one with more levels of spell skills, then more Spell Damage.',
    why: `${COMPARE_SPELLS} ${SPARE_GEM}`, after: 'You hold a one-handed mace and a Shrine Sceptre. Sell or disenchant staffs.', derived: 'which stat counts more, from the gem data.', sources: [DRUID_GUIDE, DATA],
    named: [
      { name: 'Dusk Vigil', verdict: 'until', level: 51, call: 'Use it the moment you find it, even before level 14.', why: 'About twice your spell damage, and it shoots a free fire spell when you cast. You lose your skeletons.', after: 'Disenchant it.', derived: 'how long to use it, from its stats.', sources: [DATA] },
      ...['Earthbound', 'Taryn\'s Shiver'].map((name) => ({ name, verdict: 'until' as const, level: 51, call: 'Use it until a rare staff has +2 levels of spell skills and 45% more Spell Damage.', why: '50 to 60% more Spell Damage, and faster casts.', after: 'Disenchant it.', derived: 'when to replace it, from its stats.', sources: [DATA] })),
      { name: 'Ervig\'s Cane', verdict: 'until', level: 51, call: 'Use it from level 14, until a rare staff has +3 levels of physical spell skills. It needs 20 Strength and 23 Intelligence: put on a ring or amulet for what you miss.', why: 'It makes physical spells stronger, and most of yours are physical.', after: 'Disenchant it.', derived: 'when to replace it, from its stats.', sources: [DATA] },
      { name: 'Screamcatcher', verdict: 'until', level: 51, call: 'Use it from level 49 to 51.', why: '+3 levels to your physical spells. Thunderstorm then does no damage, but still grows your plants.', after: 'Disenchant it.', derived: 'using it, from its stats.', sources: [DATA] },
      { name: 'Sire of Shards', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'It shoots your bone spikes in a circle, so few hit the boss.', sources: [DATA] },
      { name: 'The Searing Touch', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'It only helps fire spells, and you use none.', sources: [DATA] },
    ],
  },
  { ...skip('Wand', 'Don’t use it. Disenchant or sell it.', 'Your sceptre and staff do more for you.'), named: [
    { name: 'Lifesprig', verdict: 'until', level: 13, call: 'Hold it with your focus instead of the sceptre.', why: '+1 to 3 levels for all your spells. You lose your skeletons.', after: 'Your staff takes over. Disenchant it.', derived: 'using it, from its stats.', sources: [DATA] },
  ] },
  {
    type: 'Sceptre', verdict: 'own', call: 'Until level 13 hold a Rattling Sceptre, for its skeletons. From 14 to 51 you use a staff. From 52 hold a Shrine Sceptre that covers your lowest resistance.',
    why: 'The kind of sceptre decides its free skill. Other kinds do nothing for this build.', sources: [DRUID_GUIDE, DRUID_END],
    named: [
      { name: 'The Dark Defiler', verdict: 'until', level: 13, call: 'Use it as your Rattling Sceptre.', why: 'You do more damage for each skeleton.', after: 'Your staff takes over. Disenchant it.', derived: 'using it, from its stats.', sources: [DATA] },
      { name: 'Guiding Palm', verdict: 'later', level: 65, call: 'Use it when it covers your lowest resistance.', why: 'It is a Shrine Sceptre with better stats.', derived: 'using it, from its stats.', sources: [DATA] },
      ...([['Sacred Flame', 55], ['Guiding Palm of the Eye', 65], ['Guiding Palm of the Heart', 65], ['Guiding Palm of the Mind', 65]] as const).map(([name, level]) => ({ name, verdict: 'later' as const, level, call: 'Use it instead of your Shrine Sceptre. Keep your resistances at 75%.', why: 'A lot of extra elemental damage. It gives half the Spirit, which is still enough for two totems.', derived: 'using it, from its stats.', sources: [DATA] })),
    ],
  },
  {
    type: 'Focus', verdict: 'until', level: 13, call: 'Hold the one with the most Spell Damage, next to your sceptre.', why: 'Your staff takes both hands from level 14.', after: 'You don’t need one any more. Sell or disenchant it.', sources: [DRUID_GUIDE],
    named: [
      wear('Threaded Light', 13, 'Use it from level 6 to 13. It is the best one for you.', 'Its spell damage grows with Spirit, and your sceptre gives 100.'),
      wear('Effigy of Cruelty', 13, 'Use it from level 10 to 13, unless you own Threaded Light.', 'It gives more Spell Damage.'),
      wear('Deathrattle', 13, 'Use it until you own Threaded Light or Effigy of Cruelty.', 'It gives more Spell Damage.'),
    ],
  },
  {
    type: 'Talisman', verdict: 'if', level: 13, times: 1.5, call: 'Use it only if it does at least 1.5 times the damage per second of your mace. Then it takes the place of the mace in weapon set II.',
    why: 'From level 14 your damage comes from spells, and later from Sunder, which needs a mace.',
    keeps: 'Entangle, Contagion and your skeletons, in weapon set I.', stops: 'Mace Strike. It needs a mace.', after: 'Your staff takes over. Sell or disenchant the talisman.',
    derived: 'the times rule.', sources: [SHAPESHIFT, DATA],
    tiers: [{
      from: 1, to: 13,
      slots: [
        { s: 'Furious Slam', sup: ['Fist of War I', 'Fire Attunement'], why: 'Your attack on packs, as a bear.' },
        { s: 'Pounce', sup: ['Rapid Attacks I', 'Mark of Siphoning I'], why: 'Jump at bosses as a wolf.' },
      ],
      packs: [['Furious Slam']],
      bosses: [['Pounce'], ['Furious Slam'], ['Repeat']],
    }],
  },
  skip('Bow', 'Don’t socket for it. Stash a good one for your Monk.', DRUID_DEX),
  skip('Quiver', 'Don’t use it. Stash a good one for your Monk.', 'It only works with a bow.'),
  skip('Dagger', 'Don’t socket for it. Stash a good one for your Monk.', DRUID_DEX),
  skip('Two Hand Sword', 'Don’t socket for it. Stash a good one for your Duelist.', DRUID_DEX),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', DRUID_DEX), named: [
    { name: 'Greentusk', verdict: 'no', call: 'Never sell it. Stash it for your Duelist, who needs two.', why: 'It is the core item of that build.', sources: [DUEL_GUIDE] },
  ] },
  ...['Spear', 'Crossbow', 'Quarterstaff', 'Trap'].map((type) => skip(type, 'Don’t socket for it. Disenchant or sell it.', DRUID_DEX)),
  ...['Buckler', 'Targe', 'Tower Shield', 'Crest Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', 'Your off hand holds a focus or a sceptre, and a staff takes both hands.')),
  // Things to wear
  {
    type: 'Armour', verdict: 'use', call: 'Wear the piece with more life and resistances. Have a helmet, body armour, gloves and boots of this kind ready before level 52.', why: 'Your Strength jumps at level 52 and your Intelligence drops, so energy shield pieces stop fitting.', sources: [DRUID_END, DATA],
    named: [
      { name: 'Treefingers', verdict: 'later', level: 52, call: 'Never sell them. From level 52 wear them when you own a two-handed mace with at least 1.3 times the damage per second of your one-handed mace. Hold it in one hand, next to your sceptre.', why: 'They let you hold a two-handed mace in one hand.', derived: 'the times rule, and using them on this build. Not tested in game.', sources: [DATA] },
      wear('Torchoak Step', 64, 'Wear it from level 52 to 64.', 'You place totems faster, and your totems set enemies near them on fire.'),
      never('Horns of Brynden', 'Its Rage needs your own melee hits.'), never('Wings of Caelyn', 'Its Rage needs your own melee hits.'),
    ],
  },
  {
    type: 'Armour + Energy Shield', verdict: 'until', level: 64, call: 'Wear the piece with more life and resistances.', why: 'You have both Strength and Intelligence for it. After level 52 only pieces up to about level 50 fit.', after: 'Wear pieces with only Armour. Sell these.', derived: 'which pieces fit, from your passives.', sources: [DRUID_GUIDE, DATA],
    named: [
      wear('Enfolding Dawn', 64, 'Wear it from level 1, until a rare body armour has life and two resistances.', '100 Spirit: you get more skeletons early.'),
      wear('Crown of the Victor', 51, 'Wear it from level 5 to 51.', '+1 to all your skills, and life and mana for each kill.'),
      never('Soul Mantle', 'It curses you when a totem dies, and you use totems all the time.'),
    ],
  },
  {
    type: 'Energy Shield', verdict: 'until', level: 51, call: 'Wear the piece with more life and resistances.', why: 'You have the Intelligence for it until level 51.', after: 'Your Intelligence drops, so take these off. Wear pieces with Armour.', sources: [DRUID_GUIDE, DATA],
    named: [
      wear('Doedre\'s Tenure', 51, 'Wear it from level 16 to 51.', '100% increased spell damage. You cast a little slower.'),
      wear('Wanderlust', 51, 'Wear it from level 11 to 51, until you find boots with 25% movement speed, life and a resistance.', '20% movement speed, and nothing slows you.'),
      wear('Luminous Pace', 13, 'Wear it in Act 1.', '10% movement speed.'),
    ],
  },
  { ...skip('Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for your Monk.', 'You have 7 Dexterity at every level.'), named: [
    wear('Seven-League Step', 64, 'Wear it until level 64.', '40% movement speed, and it needs no attributes.'),
    { name: 'Goldrim', verdict: 'no', call: 'Stash it for your Monk.', why: 'It needs 17 Dexterity, and you have 7.', sources: [DATA] },
  ] },
  skip('Armour + Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', 'You have 7 Dexterity at every level.'),
  skip('Evasion + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Monk.', 'You have 7 Dexterity at every level.'),
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', 'You have 7 Dexterity at every level.'),
  { type: 'Ring', verdict: 'use', call: 'Wear the one with more resistances and life.', why: 'Rings need no attributes.', sources: [DRUID_GUIDE, DRUID_END] },
  {
    type: 'Amulet', verdict: 'use', call: 'Until level 33 wear one with Intelligence and life. From 34 one with Strength. From 52 one with levels of melee skills.', why: 'Your gems need those attributes. Amulets need none themselves.', sources: [DRUID_GUIDE, DRUID_END],
    named: [
      wear('Revered Resin', 51, 'Wear it from level 26 to 51, unless you own Astramentis.', 'It gives life, and Strength for Thrashing Vines.'),
      wear('Astramentis', 51, 'Wear it from level 24 to 51.', 'It gives 50 to 100 to all attributes.'),
    ],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistances. From Act 3 it needs 2 charm slots.', why: 'Each empty charm slot gives you 40 Spirit for your totems.', sources: [DRUID_GUIDE, DRUID_END],
    named: [wear('Midnight Braid', 33, 'Wear it until level 33. From 34 keep it only if it has 2 charm slots.', 'It gives mana and resistances.')],
  },
];

// Ranger: what to do with every kind of weapon, off-hand, armour and jewellery it finds.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, never, skip, wear } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/ice-shot-deadeye-build/', 'Ranger guide, 15 Dec'];
const START: Source = ['https://conquestcapped.com/guides/path-of-exile-2/ranger-leveling/', 'Ranger leveling, 12 Dec'];
const NO_BOW = 'Your attacks need a bow.';
const NO_STR = 'You have almost no Strength.';
const stashFor = (who: string) => `Don’t socket for it. Stash a good one for your ${who}.`;
/** A bow to use up to a level. */
const bow = (name: string, level: number, call: string, why: string, sources = [DATA]) => ({ ...wear(name, level, call, why), derived: 'how long to use it, from its stats.', sources });
/** A bow that is worth comparing with a rare one. */
const tryBow = (name: string, call: string, why: string) => ({ name, verdict: 'use' as const, call, why, derived: 'using it, from its stats.', sources: [DATA] });
const noBow = (name: string, why: string, call = 'Don’t use it. Disenchant it.') => ({ name, verdict: 'no' as const, call, why, sources: [DATA] });

export const RANGER: ItemPlan[] = [
  {
    type: 'Bow', verdict: 'own', call: 'Equip it when Ice Shot shows more damage with it than with your bow. Up to level 13, look at Lightning Arrow.',
    why: 'Same skills, so nothing to change.', sources: [GUIDE, DATA],
    named: [
      bow('Quill Rain', 15, 'Use it from level 5 to 15.', 'It doubles your attack speed. Each hit is weaker.', [START, DATA]),
      bow('Splinterheart', 21, 'Use it from level 16 to 21, with a Jade Amulet for the 31 Dexterity.', 'Your arrows split towards 2 more enemies.'),
      bow('Doomfletch', 44, 'Use it from level 22 to 44.', 'It adds its physical damage again as fire, cold and lightning. That is far above its level.'),
      tryBow('Slivertongue', 'Use it from level 39, when Ice Shot shows more damage with it.', 'It hits hard, and its arrows fork.'),
      tryBow('Lioneye\'s Glare', 'Use it from level 61, when Ice Shot shows more damage with it.', 'Very high physical damage, and 20 to 30 Dexterity.'),
      tryBow('Periphery', 'Use it from level 67, when Ice Shot shows more damage with it.', 'It adds cold, fire and lightning damage. All of it helps to freeze.'),
      noBow('Widowhail', 'The bow itself is too weak.'), noBow('Ironbound', 'It is weaker than a normal bow of its level.'), noBow('Death\'s Harp', 'It fires more arrows, but has no damage of its own, so bosses take too long.'),
      noBow('Windripper', 'It needs 66 Strength.'), noBow('Fairgraves\' Curse', 'It is built for fire damage, and fire doesn’t freeze.'), noBow('Voltaxic Rift', 'It turns lightning into chaos damage.'),
      noBow('The Flame of Hope', 'It is built for fire. A Shadow uses it.', 'Don’t use it. Stash it for a Shadow, or sell it: it cost about 2.5 Divine Orbs on 16 Dec.'),
    ],
  },
  {
    type: 'Quiver', verdict: 'own', call: 'Wear the one that adds the most flat damage to your attacks.', why: 'You always need one with your bow.', sources: [GUIDE, DATA],
    named: [
      { ...wear('Asphyxia\'s Wrath', 44, 'Wear it from level 1 to 44.', 'Cold damage, attack speed and cold resistance.'), sources: [START, DATA] },
      ...['Murkshaft', 'The Lethal Draw', 'Rearguard'].map((name) => ({ ...never(name, 'It is better on your Monk.'), call: 'Don’t wear it. Stash it for your Monk.' })),
      never('Cadiro\'s Gambit', 'Each arrow gets a random effect, so you can’t rely on it.'),
      ...['Blackgleam', 'Drillneck', 'Spinehail', 'The Thaumic Draw', 'Beyond Reach'].map((name) => never(name, 'It doesn’t help Ice Shot enough.')),
    ],
  },
  skip('One Hand Mace', stashFor('Druid'), NO_BOW),
  skip('Two Hand Mace', stashFor('Druid'), NO_BOW),
  skip('Two Hand Sword', stashFor('Duelist'), NO_BOW),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', NO_BOW), named: [
    { name: 'Greentusk', verdict: 'no', call: 'Never sell it. Stash it for your Duelist, who needs two.', why: 'It is the core item of that build.', sources: [DUEL_GUIDE] },
  ] },
  skip('Dagger', stashFor('Monk'), NO_BOW),
  ...['Sceptre', 'Staff', 'Talisman'].map((type) => skip(type, stashFor('Druid'), NO_BOW)),
  { ...skip('Wand', 'Don’t socket for it. Disenchant or sell it.', NO_BOW), named: [
    { name: 'Lifesprig', verdict: 'no', call: 'Don’t use it. Stash it for your Druid.', why: 'It makes spells stronger, and you cast none that matter.', sources: [DATA] },
  ] },
  ...['Spear', 'Crossbow', 'Quarterstaff', 'Trap'].map((type) => skip(type, 'Don’t socket for it. Disenchant or sell it.', NO_BOW)),
  ...['Buckler', 'Crest Shield', 'Targe', 'Tower Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', 'Your off-hand is the quiver.')),
  skip('Focus', 'Don’t use it. Stash a good one for your Druid.', 'Your off-hand is the quiver.'),
  // Things to wear
  {
    type: 'Evasion', verdict: 'use', call: 'This is your armour. Wear the piece with more of the stats below.', why: 'Your passives raise evasion, and you have the Dexterity for it.', sources: [GUIDE, DATA],
    named: [
      wear('Seven-League Step', 64, 'Wear it as soon as you find it, up to level 64.', '40% movement speed, and it needs no attributes.'),
      wear('Foxshade', 15, 'Wear it until level 15.', 'It gives 20 to 30 Dexterity, for your next bow.'),
      wear('Northpaw', 10, 'Wear it until level 10.', 'It adds physical damage to your attacks.'),
      wear('Goldrim', 32, 'Wear it from level 10 to 32.', 'It gives 25 to 35% to all elemental resistances.'),
      wear('Grip of Winter', 44, 'Wear it from level 11 to 44.', 'Cold damage, cold resistance and faster freezing.'),
      wear('The Rat Cage', 59, 'Wear it from level 33 to 59.', '300 life.'),
      { ...tryBow('Alpha\'s Howl', 'Wear it from level 61.', '60 Spirit: it runs Projected Mirage without a special amulet.'), derived: 'using it, from its stats.' },
      { ...tryBow('Atziri\'s Step', 'Wear it from level 65.', '30% movement speed, life and evasion.') },
      { ...tryBow('Hyrri\'s Ire', 'Wear it from level 73.', 'Extra cold damage, longer freezes and 30 to 40 Dexterity.') },
    ],
  },
  {
    type: 'Evasion + Energy Shield', verdict: 'until', level: 44, call: 'Wear it up to level 44 when it has more life and resistances. After that, sell it.', why: 'From level 45 these pieces need more Intelligence than your passives give.',
    derived: 'the level, from the attributes in your passive order.', sources: [START, DATA],
  },
  skip('Energy Shield', 'Don’t wear it. Sell it.', 'It needs Intelligence, and your passives raise evasion.'),
  { ...skip('Armour', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', NO_STR), named: [
    { ...never('Wings of Caelyn', 'Its Rage needs melee hits.'), call: 'Don’t wear it. Stash it for your Duelist.' },
  ] },
  { ...skip('Armour + Evasion', 'Don’t wear it. Sell it.', NO_STR), named: [
    wear('Greymake', 19, 'Wear it from level 5 to 19.', '30 to 50 of every attribute, minus your level.'),
    wear('The Knight-errant', 14, 'Wear it from level 6 to 14.', '10% movement speed.'),
  ] },
  { ...skip('Armour + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Druid.', NO_STR), named: [
    wear('Enfolding Dawn', 32, 'Wear it from level 1 to 32.', '100 Spirit: Wind Dancer runs as soon as you have the gem. In return your Intelligence gives no mana.'),
    wear('Crown of the Victor', 31, 'Wear it from level 5 to 31.', '+1 to all your skills, and life and mana for each kill.'),
  ] },
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', NO_STR),
  {
    type: 'Ring', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Rings need no attributes.', sources: [GUIDE],
    named: [
      wear('Blackheart', 19, 'Wear it until level 19.', 'It adds damage to your attacks.'),
      wear('Polcirkeln', 44, 'Wear one from level 12 to 44.', 'Cold damage, cold resistance, and chilled enemies shatter as if frozen.'),
      { ...tryBow('Death Rush', 'Wear one from level 26.', 'Each kill gives you Onslaught, which makes everything faster.') },
      never('Original Sin', 'It turns your cold damage into chaos, so nothing freezes.'),
      never('Blackflame', 'It is built for fire damage.'),
      never('Vigilant View', 'It caps your chance to evade at 50%.'),
    ],
  },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with more of the stats below. Up to level 64 the Dexterity comes first.', why: 'Amulets need no attributes, and your next bow needs the Dexterity.', sources: [GUIDE, DATA],
    named: [
      wear('Surefooted Sigil', 23, 'Wear it from level 8 to 23.', 'A Jade Amulet with even more Dexterity, and life.'),
      wear('Astramentis', 64, 'Wear it from level 24 to 64.', 'It gives 50 to 100 to all attributes.'),
    ],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistance.', why: 'Belts need no attributes.', sources: [GUIDE],
    named: [
      wear('Birthright Buckle', 40, 'Wear it from level 14 to 40.', 'Your flasks get more charges, and heal at once when you are low.'),
      { name: 'Headhunter', verdict: 'use', call: 'Wear it from level 50, and never sell it.', why: 'The luxury belt of your build. It costs about 350 Divine Orbs.', sources: [GUIDE] },
    ],
  },
];

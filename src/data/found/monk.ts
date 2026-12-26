// Monk: what to do with every kind of weapon, off-hand, armour and jewellery it finds.
import type { ItemPlan, Source, WeaponTier } from '../../lib/types.ts';
import { DATA, SPEAR, CROSSBOW, DAGGER, MONK_GUIDE, DUEL_GUIDE, skip, wear, never, crossbow, spear, viper } from './shared.ts';

const MONK_STR = 'It needs Strength, and you have little.';
const MONK_KEEPS = 'Wind Dancer, Despair, Into the Breach, and Shroud in weapon set II.';
const MONK_STOPS = 'Poisonburst Arrow, Vine Arrow, Toxic Growth and Gas Arrow need a bow. Herald of Plague and Plague Bearer need poison, which this set doesn’t make.';
const BACK_TO_BOW = 'Ask the Hooded One to turn these gems back into uncut gems for gold, cut your bow gems again and disenchant this weapon. Sockets you added to those gems are lost.';
const MONK_SWITCH = 'the times rule, the levels, and using these skills on this Monk. The damage shown on an item leaves out your poison, so the bar is high.';
/** Another weapon a Monk can hold: worth it only when it hits several times harder than the bow. */
const monkSwitch = (type: string, times: number, level: number, why: string, tier: Omit<WeaponTier, 'from' | 'to'>, source: Source): ItemPlan => ({
  type, verdict: 'if', level, times, call: `Switch only if it does at least ${times} times the damage per second of your bow. Otherwise disenchant or sell it.`, why,
  keeps: MONK_KEEPS, stops: MONK_STOPS, after: BACK_TO_BOW, derived: MONK_SWITCH, tiers: [{ from: 1, to: level, ...tier }], sources: [source, DATA],
});
const weakBow = (name: string, why = 'The bow itself is too weak, whatever its bonus.') => ({ name, verdict: 'no' as const, call: 'Don’t use it. Disenchant it.', why, sources: [DATA] });

export const MONK: ItemPlan[] = [
  {
    type: 'Bow', verdict: 'own', call: 'Equip it when its physical and chaos damage together beat your bow.',
    why: 'Same skills, so nothing to change. Only those two kinds of damage make your poison stronger.', sources: [MONK_GUIDE, DATA],
    named: [
      { name: 'Splinterheart', verdict: 'until', level: 32, call: 'Use it from level 16. It needs 31 Dexterity: wear a Jade Amulet for that until level 20.', why: 'The best bow for your build until a bow of about 90 damage per second turns up, around level 33.', derived: 'when you have the Dexterity, and when to replace it.', sources: [DATA] },
      weakBow('Widowhail'), weakBow('Quill Rain'), weakBow('Ironbound'), weakBow('Death\'s Harp'),
      weakBow('Doomfletch', 'Its extra elemental damage does not poison.'),
      weakBow('Slivertongue', 'It needs more Dexterity than you have.'),
      weakBow('Fairgraves\' Curse', 'It needs more Dexterity than you have, and fire damage does not poison.'),
    ],
  },
  {
    type: 'Quiver', verdict: 'own', call: 'Wear the one that adds the most flat damage to your attacks.', why: 'You always need one with your bow.', sources: [MONK_GUIDE, DATA],
    named: [
      wear('Asphyxia\'s Wrath', 15, 'Wear it until level 15.', 'It gives attack speed and a little physical damage.'),
      wear('The Lethal Draw', 38, 'Wear it from level 16 to 38.', 'It turns life flask charges into physical damage, and gives attack speed.'),
      wear('Murkshaft', 64, 'Wear it from level 39 to 64.', 'It makes your poison stronger.'),
      never('Blackgleam', 'It is built for fire damage, and fire does not poison.'),
      wear('Rearguard', 38, 'Wear it from level 32 to 38, unless you own The Lethal Draw.', 'It adds physical damage to your attacks.'),
    ],
  },
  {
    type: 'Dagger', verdict: 'if', level: 31, times: 2, call: 'Attacks fast? Put it in weapon set II for Shroud. Make it your main weapon only if it does at least 2 times the damage per second of your bow.',
    why: 'The only other weapon that keeps your poison.',
    keeps: 'Herald of Plague, Plague Bearer, Wind Dancer, Despair, Into the Breach and Shroud.', stops: 'Poisonburst Arrow, Vine Arrow, Toxic Growth and Gas Arrow. They need a bow.',
    after: BACK_TO_BOW, derived: MONK_SWITCH, sources: [DAGGER, DATA],
    tiers: [viper(1, 31)],
    named: [{ name: 'Seske\'s Spoon', verdict: 'until', level: 10, call: 'Use it as your main weapon from level 5 to 10, with the dagger skills.', why: 'The only special weapon of another kind that beats your bow by enough.', after: BACK_TO_BOW, tiers: [viper(5, 10)], derived: 'the levels, from its stats.', sources: [DATA, DAGGER] }],
  },
  monkSwitch('Quarterstaff', 3, 40, 'You have the Dexterity and Intelligence for it at every level.', {
    slots: [
      { s: 'Falling Thunder', sup: ['Elemental Armament I', 'Lightning Attunement'], why: 'Your main attack. Power Charges make it stronger.' },
      { s: 'Killing Palm', sup: ['Thrill of the Kill I'], why: 'Finish a weak enemy with it to get Power Charges.' },
      { s: 'Frozen Locus', sup: ['Elemental Armament I'], why: 'Start boss fights with it.' },
      { s: 'Wind Blast', sup: ['Rage I', 'Rapid Attacks I'], why: 'Pushes enemies away.' },
    ],
    packs: [['Killing Palm', 'on a weak enemy'], ['Falling Thunder']],
    bosses: [['Frozen Locus'], ['Wind Blast'], ['Falling Thunder'], ['Repeat']],
  }, ['https://maxroll.gg/poe2/build-guides/falling-thunder-martial-artist-build-guide', 'Falling Thunder guide, 13 Dec']),
  monkSwitch('Spear', 3, 40, 'You have the Dexterity for it, but it makes no poison.', spear([]), SPEAR),
  monkSwitch('Crossbow', 3, 40, 'It makes no poison, and your low Strength keeps its gems at a low level.', crossbow([]), CROSSBOW),
  monkSwitch('Talisman', 3, 40, 'It makes no poison, and your low Strength keeps its gems at a low level.', {
    slots: [
      { s: 'Furious Slam', sup: ['Fist of War I', 'Fire Attunement'], why: 'Your main attack, as a bear.' },
      { s: 'Pounce', sup: ['Rapid Attacks I', 'Mark of Siphoning I'], why: 'Jump at bosses as a wolf.' },
    ],
    packs: [['Furious Slam']],
    bosses: [['Pounce'], ['Furious Slam'], ['Repeat']],
  }, ['https://maxroll.gg/poe2/build-guides/the-shapeshift-druid-leveling-guide', 'Shapeshift leveling, 11 Dec']),
  monkSwitch('Trap', 3, 31, 'You have the Dexterity and Intelligence for it, but it makes no poison.', {
    slots: [
      { s: 'Freezing Trap', sup: ['Elemental Armament I', 'Ice Bite I'], why: 'Freezes. Start boss fights with it.' },
      { s: 'Concussive Trap', sup: ['Elemental Armament I', 'Rearm I'], why: 'Your main damage after that.' },
    ],
    packs: [['Shrapnel Trap', 'comes with the weapon'], ['Concussive Trap']],
    bosses: [['Freezing Trap'], ['Concussive Trap'], ['Repeat']],
  }, ['https://maxroll.gg/poe2/build-guides/freezing-trap-infiltrator', 'Freezing Trap guide, 25 Dec']),
  skip('Two Hand Mace', 'Don’t socket for it. Stash a good one for your Druid.', MONK_STR),
  skip('One Hand Mace', 'Don’t socket for it. Stash a good one for your Druid.', MONK_STR),
  skip('Two Hand Sword', 'Don’t socket for it. Stash a good one for your Duelist.', MONK_STR),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', MONK_STR), named: [
    { name: 'Greentusk', verdict: 'no', call: 'Never sell it. Stash it for your Duelist, who needs two.', why: 'It is the core item of that build.', sources: [DUEL_GUIDE] },
  ] },
  skip('Wand', 'Don’t socket for it. Disenchant or sell it.', 'Your passive tree adds nothing to spells.'),
  skip('Staff', 'Don’t socket for it. Stash a good one for your Druid.', 'Your passive tree adds nothing to spells.'),
  skip('Sceptre', 'Don’t socket for it. Stash a good one for your Druid.', 'Your passive tree adds nothing to minions.'),
  skip('Focus', 'Don’t use it. Stash a good one for your Druid.', 'Your bow uses both hands.'),
  ...['Buckler', 'Targe', 'Tower Shield', 'Crest Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', 'Your bow uses both hands.')),
  // Things to wear
  {
    type: 'Evasion + Energy Shield', verdict: 'use', call: 'This is your armour. Wear the piece with more of the stats below.', why: 'Your passives raise both, and you have the attributes for it. From level 60 it stays on your gloves and boots.', sources: [MONK_GUIDE, DATA],
    named: [
      { name: 'Plaguefinger', verdict: 'use', call: 'Wear it as soon as you find it, and keep it.', why: 'These are the gloves of your build.', sources: [MONK_GUIDE] },
      wear('Vow of Naoma', 50, 'Wear it from level 28 to 50, once you don’t need the Spirit of Enfolding Dawn.', 'It fits your attributes.'),
    ],
  },
  {
    type: 'Evasion', verdict: 'use', call: 'Wear it when it has more of the stats below. From level 60 it is the best kind for your body armour.', why: 'Your passives raise evasion.', sources: [MONK_GUIDE, DATA],
    named: [
      { name: 'Seven-League Step', verdict: 'use', call: 'Wear it as soon as you find it.', why: '40% movement speed, and it needs no attributes.', derived: 'using it, from its stats.', sources: [DATA] },
      wear('Foxshade', 15, 'Wear it until level 15, unless you own Enfolding Dawn.', 'It gives 20 to 30 Dexterity.'),
      wear('Goldrim', 40, 'Wear it for act bosses that use fire, cold or lightning, from level 10 to 40.', 'It gives 25 to 35% to all elemental resistances.'),
      wear('Northpaw', 32, 'Wear it until level 32, unless you own Plaguefinger.', 'It adds physical damage to your attacks.'),
    ],
  },
  {
    type: 'Energy Shield', verdict: 'use', call: 'Wear it on your head, hands and feet when it has more of the stats below. From level 60 it is the best kind for your helmet.', why: 'Your passives raise energy shield, and one at level 60 turns the shield on your helmet into evasion too.', sources: [MONK_GUIDE, DATA],
    named: [
      wear('Wanderlust', 64, 'Wear it from level 14, until you find boots with 30% movement speed.', '20% movement speed, and nothing slows you.'),
      wear('Luminous Pace', 13, 'Wear it in Act 1.', '10% movement speed.'),
    ],
  },
  { ...skip('Armour', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', MONK_STR), named: [
    never('Horns of Brynden', 'Its Rage needs melee hits.'), never('Wings of Caelyn', 'Its Rage needs melee hits.'),
  ] },
  { ...skip('Armour + Evasion', 'Don’t wear it. Sell it.', MONK_STR), named: [
    wear('Deathblow', 64, 'Wear it from level 33, unless you own Plaguefinger. It needs 24 Strength.', 'You get life and mana for each kill, and it finishes weak enemies.'),
    wear('The Knight-errant', 13, 'Wear it in Act 1, from level 6.', '10% movement speed.'),
  ] },
  { ...skip('Armour + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Druid.', MONK_STR), named: [
    wear('Enfolding Dawn', 64, 'Wear it from level 1, until a rare body armour has Spirit and two resistances.', '100 Spirit: your Spirit skills run much earlier. In return your Intelligence gives no mana.'),
    wear('Crown of the Victor', 32, 'Wear it from level 5 to 32.', '+1 to all your skills, and life and mana for each kill.'),
  ] },
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', MONK_STR),
  {
    type: 'Ring', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Rings need no attributes.', sources: [MONK_GUIDE],
    named: [
      { name: 'Blackheart', verdict: 'use', call: 'Wear it from level 1, and keep it.', why: 'Your build uses it. Its chaos damage makes your poison stronger.', sources: [MONK_GUIDE] },
      wear('Death Rush', 64, 'Wear one from level 26.', 'Each kill gives you Onslaught, which makes everything faster.'),
    ],
  },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Amulets need no attributes.', sources: [MONK_GUIDE],
    named: [
      wear('Surefooted Sigil', 23, 'Wear it from level 8 to 23.', 'Its Dexterity lets you use Splinterheart at level 16. It also gives life.'),
      { name: 'Astramentis', verdict: 'use', call: 'Wear it from level 24, until you need the Spirit of a Solar Amulet.', why: 'It gives 50 to 100 to all attributes.', derived: 'how long to wear it, from its stats.', sources: [DATA] },
    ],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistance.', why: 'Belts need no attributes.', sources: [MONK_GUIDE],
    named: [wear('Birthright Buckle', 40, 'Wear it from level 14 to 40.', 'Your flasks get more charges, and heal at once when you are low.')],
  },
];

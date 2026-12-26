// What each build does with every kind of weapon, off-hand and armour it finds: the order, and the skills to socket for it.
// Shown on the Found it tab. Gem levels and attribute needs are not typed here: they come from the preview cards.
import type { ItemPlan, Source, WeaponTier } from '../lib/types.ts';

const DATA: Source = ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/cce19dd/src/Data', 'Path of Building data'];
const WEAPONS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/best-leveling-weapons/', 'Leveling weapons, 17 Dec'];
const WARRIOR: Source = ['https://conquestcapped.com/guides/path-of-exile-2/warrior-leveling/', 'Warrior leveling, 12 Dec'];
const TITAN: Source = ['https://maxroll.gg/poe2/build-guides/boneshatter-titan-leveling-guide', 'Boneshatter leveling, 16 Dec'];
const SPEAR: Source = ['https://maxroll.gg/poe2/build-guides/spear-huntress-leveling-guide', 'Spear leveling, 16 Dec'];
const BOW: Source = ['https://maxroll.gg/poe2/build-guides/lightning-arrow-deadeye-leveling-build-guide', 'Lightning Arrow leveling, 18 Dec'];
const CROSSBOW: Source = ['https://maxroll.gg/poe2/build-guides/grenade-mercenary-leveling-guide', 'Grenade leveling, 18 Dec'];
const DAGGER: Source = ['https://maxroll.gg/poe2/build-guides/the-dagger-shadow-leveling-guide', 'Dagger leveling, 21 Dec'];
const MONK_GUIDE: Source = ['https://maxroll.gg/poe2/build-guides/poisonburst-arrow-acolyte-of-chayula-build-guide', 'Monk guide'];
const DUEL_GUIDE: Source = ['https://maxroll.gg/poe2/build-guides/eviscerate-master-at-arms-build-guide', 'Duelist guide, 21 Dec'];

/** A kind that isn't worth a gem. */
const skip = (type: string, call: string, why: string): ItemPlan => ({ type, verdict: 'no', call, why, tiers: [], sources: [DATA] });

/** A unique to wear up to a level. Which one to wear when is our own call, from its stats. */
const wear = (name: string, level: number, call: string, why: string) => ({ name, verdict: 'until' as const, level, call, why, derived: 'how long to wear it, from its stats.', sources: [DATA] });
const never = (name: string, why: string) => ({ name, verdict: 'no' as const, call: 'Don’t wear it. Disenchant it.', why, sources: [DATA] });

// ---------- Duelist ----------
const NO_INT = 'It needs Intelligence, and you have almost none.';
const BACK_TO_SWORD = 'Ask the Hooded One to turn these gems back into uncut gems for gold, cut your sword gems again and disenchant this weapon. Sockets you added to those gems are lost.';
const MACE_KEEPS = 'Infernal Cry, Herald of Ash, every passive and both ascendancy picks.';
const MACE_STOPS = 'Bloodied Blade, Charged Slash and Skewer. They need a sword.';
const CRY = { s: 'Infernal Cry', sup: ['Raging Cry', 'Tireless'], why: 'Keep it from your build.' };
const ASH = { s: 'Herald of Ash', sup: [], why: 'Keep it from your build. Cut it from an uncut spirit gem.' };
const SWITCH = 'the times rule, the levels, and using these skills on a Duelist.';
type Slots = WeaponTier['slots'];
/** The crossbow and spear sets. `own` are gems of the build itself that still work. */
const crossbow = (own: Slots): Omit<WeaponTier, 'from' | 'to'> => ({
  slots: [
    { s: 'Fragmentation Rounds', sup: ['Rapid Attacks I'], why: 'Your main shot. It bursts frozen enemies.' },
    { s: 'Permafrost Bolts', sup: ['Ice Bite I'], why: 'Freezes the target for Fragmentation Rounds.' },
    { s: 'Explosive Grenade', sup: ['Elemental Armament I', 'Fire Attunement'], why: 'Clears packs. Throw it whenever it is ready.' },
    ...own,
  ],
  packs: [['Explosive Grenade'], ['Fragmentation Rounds']],
  bosses: [['Explosive Grenade', 'when ready'], ['Permafrost Bolts', 'until frozen'], ['Fragmentation Rounds'], ['Repeat']],
});
const spear = (own: Slots): Omit<WeaponTier, 'from' | 'to'> => ({
  slots: [
    { s: 'Whirling Slash', sup: ['Rapid Attacks I', 'Pursuit I'], why: 'Your main attack on packs.' },
    { s: 'Rake', sup: ['Rapid Attacks I', 'Pursuit I'], why: 'Dash in and make them bleed.' },
    { s: 'Explosive Spear', sup: ['Overabundance I', 'Elemental Armament I'], why: 'Throw it at bosses. It explodes where it lands.' },
    ...own,
  ],
  packs: [['Whirling Slash'], ['Rake']],
  bosses: [['Explosive Spear'], ...(own.includes(CRY) ? [['Infernal Cry'] as [string]] : []), ['Rake'], ['Repeat']],
});
/** Boneshatter with a mace. */
const boneshatter = (from: number, to: number): WeaponTier => ({
  from, to,
  slots: [
    { s: 'Boneshatter', sup: ['Impact Shockwave', 'Magnified Area I'], why: 'Hit an enemy that is Primed for Stun and it blows up the pack around it.' },
    { s: 'Rolling Slam', sup: ['Brink I', 'Rapid Attacks I'], why: 'Builds up the stun without finishing it, so Boneshatter gets the explosion.' },
    { s: 'Shockwave Totem', sup: ['Overabundance I', 'Execute I'], why: 'Fights beside you on bosses.' },
    CRY,
    ASH,
  ],
  packs: [['Rolling Slam'], ['Boneshatter']],
  bosses: [['Shockwave Totem'], ['Infernal Cry'], ['Rolling Slam', 'until Primed for Stun'], ['Boneshatter'], ['Repeat']],
});

const DUEL: ItemPlan[] = [
  {
    type: 'Two Hand Sword', verdict: 'own', call: 'Equip it when its damage per second beats your sword.',
    why: 'Same skills, so nothing to change. Compare the two with the calculator on the Gear tab.',
    tiers: [], sources: [DUEL_GUIDE],
    named: [
      { name: 'Shiversting', verdict: 'until', level: 22, call: 'Use it as soon as you are level 5. Keep your skills, and press its free Arctic Cyclone on big packs.', why: 'About 74 damage per second, when a plain sword of that level does 22.', sources: [WEAPONS, DATA] },
      { name: 'Agnar', verdict: 'until', level: 65, call: 'Use it as soon as you are level 9. Keep your skills, and press its free Fangs of Agnar on bosses.', why: 'Its cold damage grows with your level: about 128 damage per second at level 16 and 285 at 41, more than a good rare sword.', sources: [DATA] },
      { name: 'Edge of Confluence', verdict: 'until', level: 33, call: 'Use it from level 27.', why: 'A strong blade for that level. Its sand bonus does nothing for you yet.', sources: [DATA] },
      { name: 'Hiltless', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'Every attack you make damages you.', sources: [DATA] },
    ],
  },
  {
    type: 'Two Hand Mace', verdict: 'if', level: 40, times: 1.3, call: 'Switch only if it does at least 1.3 times the damage per second of your sword. Otherwise salvage or sell it.',
    why: 'Your passives work with it, but your sword skills don’t. From level 41 you need swords.',
    keeps: MACE_KEEPS, stops: MACE_STOPS, after: BACK_TO_SWORD, tiers: [boneshatter(1, 40)], derived: SWITCH, sources: [TITAN, WEAPONS, DATA],
    named: [
      {
        name: 'Hoghunt', verdict: 'until', level: 15, call: 'Equip it now and socket the mace skills below. Go back to a sword at level 16, or sooner if you find one with 35 damage per second.',
        why: 'It does about 45 damage per second and needs no level. A plain level 9 sword does 26, but a good level 16 sword does about 97.',
        keeps: MACE_KEEPS, stops: MACE_STOPS, after: BACK_TO_SWORD, tiers: [boneshatter(1, 15)],
        derived: 'the damage numbers, the level to stop, and using these Warrior skills on a Duelist.',
        sources: [['https://poe2db.tw/us/Hoghunt', 'Hoghunt'], TITAN, DATA],
      },
      {
        name: 'Hrimnor\'s Hymn', verdict: 'until', level: 22, call: 'Equip it once you have 11 Strength, and socket the slam skills below. Go back to a sword at level 23.',
        why: 'Your slams hit again with an extra aftershock.',
        keeps: MACE_KEEPS, stops: MACE_STOPS, after: BACK_TO_SWORD,
        tiers: [{
          from: 1, to: 22,
          slots: [
            { s: 'Rolling Slam', sup: ['Rapid Attacks I', 'Magnified Area I'], why: 'Your main attack: each slam gets the extra aftershock.' },
            { s: 'Boneshatter', sup: ['Impact Shockwave'], why: 'Hit an enemy that is Primed for Stun and it blows up the pack around it.' },
            { s: 'Earthquake', sup: ['Short Fuse I', 'Rapid Attacks I'], why: 'Leaves cracks that explode. Start boss fights with it.' },
            CRY,
            ASH,
          ],
          packs: [['Rolling Slam'], ['Boneshatter']],
          bosses: [['Earthquake'], ['Infernal Cry'], ['Rolling Slam', 'until Primed for Stun'], ['Boneshatter'], ['Repeat']],
        }],
        derived: 'the setup and the level to stop. A guide names this the best two-handed mace for leveling.',
        sources: [WEAPONS, WARRIOR, DATA],
      },
      {
        name: 'Brain Rattler', verdict: 'until', level: 26, call: 'Equip it at level 16 with 31 Strength, and socket the mace skills below. Go back to a sword at level 27.',
        why: 'About 124 damage per second at level 16, mostly lightning. A good rare sword does 97.',
        keeps: MACE_KEEPS, stops: MACE_STOPS, after: BACK_TO_SWORD, tiers: [boneshatter(16, 26)],
        derived: 'the damage numbers, the level to stop, and using these Warrior skills on a Duelist.',
        sources: [TITAN, DATA],
      },
      { name: 'Trephina', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'About 58 damage per second, no better than your sword.', sources: [DATA] },
      { name: 'The Empty Roar', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'You can’t use Infernal Cry or any other warcry with it.', sources: [DATA] },
    ],
  },
  {
    type: 'One Hand Sword', verdict: 'later', level: 41, call: 'Don’t use it before level 41. From 41 hold a rare one with a buckler in weapon set II, until you own two Greentusks.',
    why: 'Your passives up to 40 boost two-handed weapons, and one hand loses that.', tiers: [], sources: [DUEL_GUIDE, DATA],
    named: [
      { name: 'Greentusk', verdict: 'later', level: 41, call: 'Never sell it. Keep it in your stash and use two of them in weapon set II from level 41.', why: 'It is the core item of your build.', sources: [DUEL_GUIDE] },
      { name: 'Redbeak', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'It is a one-handed sword, and it gives your build nothing special.', sources: [DATA] },
      { name: 'Bluetongue', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'It is a one-handed sword, and it gives your build nothing special.', sources: [DATA] },
    ],
  },
  { ...skip('Buckler', 'Don’t use it before level 41. From 41 hold it with a one-handed sword in weapon set II, until you own two Greentusks.', 'You need it to parry until Greentusk does that for you.'), verdict: 'later', level: 41, sources: [DUEL_GUIDE] },
  {
    type: 'Crossbow', verdict: 'if', level: 40, times: 1.5, call: 'Switch only if it does at least 1.5 times the damage per second of your sword. Otherwise disenchant or sell it.',
    why: 'The best of the other kinds for you: your two-handed passives still work. Your melee passives don’t. You lack the Dexterity to raise its gems above gem level 9.',
    keeps: 'Herald of Ash and your two-handed passives.', stops: 'Your sword skills, Infernal Cry and your melee passives.', after: BACK_TO_SWORD, derived: SWITCH, sources: [CROSSBOW, DATA],
    tiers: [{ from: 1, to: 40, ...crossbow([ASH]) }],
  },
  {
    type: 'One Hand Mace', verdict: 'if', level: 15, times: 2, call: 'Switch only if it does at least 2 times the damage per second of your sword. Otherwise stash it for your Druid.',
    why: 'It loses the two-handed bonuses on your passive tree. Hold a shield or buckler in the other hand.',
    keeps: 'Infernal Cry, Herald of Ash and your melee passives.', stops: MACE_STOPS, after: BACK_TO_SWORD, derived: SWITCH, sources: [TITAN, DATA],
    tiers: [{
      from: 1, to: 15,
      slots: [
        { s: 'Rolling Slam', sup: ['Brink I', 'Rapid Attacks I'], why: 'Builds up the stun without finishing it, so Boneshatter gets the explosion.' },
        { s: 'Boneshatter', sup: ['Impact Shockwave', 'Magnified Area I'], why: 'Hit an enemy that is Primed for Stun and it blows up the pack around it.' },
        CRY,
        ASH,
      ],
      packs: [['Rolling Slam'], ['Boneshatter']],
      bosses: [['Infernal Cry'], ['Rolling Slam', 'until Primed for Stun'], ['Boneshatter'], ['Repeat']],
    }],
  },
  {
    type: 'Spear', verdict: 'if', level: 31, times: 2, call: 'Switch only if it does at least 2 times the damage per second of your sword. Otherwise disenchant or sell it.',
    why: 'You lose your two-handed passives, and spears need Dexterity that you get late: a Hunting Spear at level 10, a War Spear at 21. Its gems stop at gem level 5 for you.',
    keeps: 'Infernal Cry, Herald of Ash and your melee passives.', stops: 'Your sword skills and your two-handed passives.', after: BACK_TO_SWORD, derived: SWITCH, sources: [SPEAR, DATA],
    tiers: [{ from: 1, to: 31, ...spear([CRY, ASH]) }],
    named: [{ name: 'Skysliver', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'At most about 130 damage per second at level 16, under 2 times a normal sword.', sources: [DATA] }],
  },
  {
    type: 'Bow', verdict: 'if', level: 31, times: 2, call: 'Switch only if it does at least 2 times the damage per second of your sword. Otherwise stash it for a Monk.',
    why: 'You lose your melee passives, and bows need Dexterity that you get late: a Shortbow at level 6, a Warden Bow at 14. You need no quiver.',
    keeps: 'Herald of Ash and your two-handed passives.', stops: 'Your sword skills, Infernal Cry and your melee passives.', after: BACK_TO_SWORD, derived: SWITCH, sources: [BOW, DATA],
    tiers: [{
      from: 1, to: 31,
      slots: [
        { s: 'Lightning Arrow', sup: ['Chain I', 'Rapid Attacks I'], why: 'Your main shot. Don’t raise it above gem level 5: you lack the Dexterity.' },
        { s: 'Lightning Rod', sup: ['Elemental Armament I', 'Multishot I'], why: 'Rain rods on the boss, then shoot Lightning Arrow into them.' },
        ASH,
      ],
      packs: [['Lightning Arrow']],
      bosses: [['Lightning Rod'], ['Lightning Arrow', 'into the rods'], ['Repeat']],
    }],
    named: [{ name: 'Splinterheart', verdict: 'no', call: 'Don’t use it. Stash it for a Monk: it is that build’s bow.', why: 'About 64 damage per second at level 16, no better than your sword.', sources: [DATA] }],
  },
  skip('Quarterstaff', 'Don’t socket for it. Disenchant or sell it.', 'You lack the Intelligence: its skills stop at gem level 2, and you can’t hold one from level 11 on.'),
  skip('Dagger', 'Don’t socket for it. Stash a good one for a Monk.', 'You lack the Intelligence: its skills stop at gem level 2, and you can’t hold one from level 5 on.'),
  skip('Trap', 'Don’t socket for it. Disenchant or sell it.', 'You lack the Intelligence: its skills stop at gem level 2, and you can’t hold one from level 5 on.'),
  skip('Talisman', 'Don’t socket for it. Disenchant or sell it.', 'You lack the Intelligence: its skills stop at gem level 2, and you can’t hold one from level 5 on.'),
  skip('Wand', 'Don’t socket for it. Disenchant or sell it.', 'You lack the Intelligence: spells stop at gem level 1, and you can’t hold one from level 11 on.'),
  skip('Staff', 'Don’t socket for it. Stash a good one for your Druid.', 'You lack the Intelligence: spells stop at gem level 1, and you can’t hold one from level 11 on.'),
  skip('Sceptre', 'Don’t socket for it. Stash a good one for your Druid.', 'You lack the Intelligence: you can’t hold one from level 6 on.'),
  skip('Quiver', 'Don’t use it. Stash a good one for a Monk.', 'It only works with a bow.'),
  skip('Focus', 'Don’t use it. Stash a good one for your Druid.', 'It needs Intelligence and only helps spells.'),
  skip('Targe', 'Don’t use it while leveling. Salvage or sell it.', 'Your two-handed sword leaves no hand for it.'),
  skip('Tower Shield', 'Don’t use it. Salvage or sell it.', 'Your two-handed sword leaves no hand for it.'),
  skip('Crest Shield', 'Don’t use it. Salvage or sell it.', 'Your two-handed sword leaves no hand for it.'),
  // Things to wear
  {
    type: 'Armour', verdict: 'use', call: 'This is your armour, at every level. Wear the piece with more life and resistance.',
    why: 'You have the Strength for all of it, and your late passives build on it. The stats below come first, in this order.', sources: [DUEL_GUIDE, DATA],
    named: [
      wear('Horns of Brynden', 12, 'Wear it until level 12.', 'It gives 20 to 30 Strength and Rage when you hit.'),
      wear('Wings of Caelyn', 12, 'Wear it until level 12, when a weapon or gem asks for more Dexterity than you have.', 'It gives Dexterity.'),
      wear('Ezomyte Peak', 26, 'Wear it from level 12 to 26.', 'It gives 50 to 80 life, regeneration and a lot of stun resistance.'),
      wear('Thrillsteel', 40, 'Wear it from level 27 to 40.', 'You always have Onslaught, which makes everything faster.'),
      wear('Blackbraid', 32, 'Wear it until level 32.', 'Its armour also works on elemental damage.'),
      wear('The Infinite Pursuit', 32, 'Wear it from level 16 to 32.', '15% movement speed and 80 to 100 life.'),
      wear('Birth of Fury', 64, 'Wear it from level 33, until you find boots with 25% movement speed, life and resistance.', '20% movement speed, life and fire resistance.'),
      never('Lochtonial Caress', 'It lowers your mana.'),
      { name: 'Treefingers', verdict: 'no', call: 'Don’t wear it. Stash it for your Druid.', why: 'Your passive tree already gives you Giant’s Blood.', sources: [DATA] },
      never('Titanrot Cataphract', 'You can’t regenerate life with it.'),
    ],
  },
  {
    type: 'Armour + Evasion', verdict: 'until', level: 64, call: 'Wear it when it has more life and resistance than your piece.',
    why: 'You have enough Dexterity for the bases up to about level 50. From 65 your passives only build on armour.', sources: [DUEL_GUIDE, DATA],
    named: [
      wear('Belly of the Beast', 64, 'Wear it from level 33, until a rare has 100 life and two resistances.', 'It gives a lot of life, and your life flask heals at once.'),
      wear('Jarngreipr', 32, 'Wear it from level 6 to 32.', 'Your Strength stands in for the Dexterity you lack on melee weapons and skills. It also gives life, attack speed and damage.'),
      wear('Deathblow', 64, 'Wear it from level 33, until you find gloves with levels to melee skills.', 'You get life and mana for each kill, and it finishes weak enemies.'),
      wear('The Knight-errant', 15, 'Wear it from level 6 to 15.', '10% movement speed.'),
      never('Coat of Red', 'It makes you bleed when you are hit.'),
    ],
  },
  { ...skip('Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for a Monk.', 'It needs more Dexterity than you have.'), named: [
    wear('Seven-League Step', 64, 'Wear it until level 64.', '40% movement speed, and it needs no attributes.'),
    wear('Northpaw', 5, 'Wear it until level 5.', 'It adds physical damage to your attacks.'),
    wear('Goldrim', 40, 'Wear it for act bosses that use fire, cold or lightning, from level 10 to 40.', 'It gives 25 to 35% to all elemental resistances.'),
  ] },
  { ...skip('Armour + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Druid.', NO_INT), named: [
    wear('Crown of the Victor', 12, 'Wear it from level 5 to 12.', '+1 to all your skills, and life and mana for each kill.'),
  ] },
  { ...skip('Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Druid.', NO_INT), named: [
    { name: 'Wanderlust', verdict: 'no', call: 'You can’t equip it. Stash it for a Monk.', why: 'It needs 17 Intelligence.', sources: [DATA] },
  ] },
  skip('Evasion + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for a Monk.', NO_INT),
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', NO_INT),
  {
    type: 'Ring', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Rings need no attributes.', sources: [DUEL_GUIDE],
    named: [
      wear('Blackheart', 40, 'Wear it until your rare rings give added damage with life or resistance.', 'It adds physical and chaos damage.'),
      wear('Death Rush', 64, 'Wear one from level 26, unless you wear Thrillsteel.', 'Each kill gives you Onslaught, which makes everything faster. It does not stack with Thrillsteel.'),
      never('Thief\'s Torment', 'It blocks your other ring.'),
    ],
  },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Amulets need no attributes.', sources: [DUEL_GUIDE],
    named: [
      wear('Revered Resin', 40, 'Wear it from level 8 to 40.', 'It gives life, and your life flask refills itself.'),
      { name: 'Astramentis', verdict: 'use', call: 'Wear it.', why: 'It gives 50 to 100 to all attributes, which solves your lack of Dexterity.', sources: [DATA] },
    ],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Belts need no attributes.', sources: [DUEL_GUIDE],
    named: [wear('Birthright Buckle', 40, 'Wear it from level 14 to 40.', 'Your flasks get more charges, and heal at once when you are low.')],
  },
];

// ---------- Monk ----------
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

/** The dagger set, which keeps the poison. */
const viper = (from: number, to: number): WeaponTier => ({
  from, to,
  slots: [
    { s: 'Viper Strike', sup: ['Vampirism', 'Concentrated Area'], why: 'Your main attack. It poisons.' },
    { s: 'Ethereal Knives', sup: ['Brutality I'], why: 'Throw it at packs before you go in.' },
    { s: 'Shroud', sup: ['Rapid Attacks I', 'Conceal'], why: 'Keep it from your build.' },
  ],
  packs: [['Ethereal Knives'], ['Viper Strike']],
  bosses: [['Shroud'], ['Viper Strike', 'out of stealth'], ['Plague Bearer', 'when full'], ['Repeat']],
});

const MONK: ItemPlan[] = [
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

// ---------- Druid ----------
const DRUID_GUIDE: Source = ['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide', 'Druid guide, 17 Dec'];
const DRUID_END: Source = ['https://www.poe-vault.com/poe2/druid/shaman/rage-totems-build-guide', 'Druid endgame guide, 20 Dec'];
const SHAPESHIFT: Source = ['https://maxroll.gg/poe2/build-guides/the-shapeshift-druid-leveling-guide', 'Shapeshift leveling, 11 Dec'];
const DRUID_DEX = 'You have 7 Dexterity at every level, and its skill gems soon need more. It also can’t use Sunder, your main attack from level 52.';
const SPARE_GEM = 'Your skills stay the same. A spare uncut skill gem goes into Entangle until level 51, and into Sunder from 52.';
const COMPARE_SPELLS = 'Its damage per second means nothing for you. Compare levels of spell skills first, then more Spell Damage, then cast speed.';

const DRUID: ItemPlan[] = [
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

export const ITEM_PLANS: Record<string, ItemPlan[]> = { duel: DUEL, monk: MONK, druid: DRUID };

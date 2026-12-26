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
    why: 'The best of the other kinds for you: your two-handed passives still work. Your melee passives don’t.',
    keeps: 'Herald of Ash and your two-handed passives.', stops: 'Your sword skills, Infernal Cry and your melee passives.', after: BACK_TO_SWORD, derived: SWITCH, sources: [CROSSBOW, DATA],
    tiers: [{
      from: 1, to: 40,
      slots: [
        { s: 'Fragmentation Rounds', sup: ['Rapid Attacks I'], why: 'Your main shot. It bursts frozen enemies. Don’t raise it above gem level 7: you lack the Dexterity.' },
        { s: 'Permafrost Bolts', sup: ['Ice Bite I'], why: 'Freezes the target for Fragmentation Rounds.' },
        { s: 'Explosive Grenade', sup: ['Elemental Armament I', 'Fire Attunement'], why: 'Clears packs. Throw it whenever it is ready.' },
        ASH,
      ],
      packs: [['Explosive Grenade'], ['Fragmentation Rounds']],
      bosses: [['Explosive Grenade', 'when ready'], ['Permafrost Bolts', 'until frozen'], ['Fragmentation Rounds'], ['Repeat']],
    }],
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
    why: 'You lose your two-handed passives, and spears need Dexterity that you get late: a Hunting Spear at level 14, a War Spear at 22.',
    keeps: 'Infernal Cry, Herald of Ash and your melee passives.', stops: 'Your sword skills and your two-handed passives.', after: BACK_TO_SWORD, derived: SWITCH, sources: [SPEAR, DATA],
    tiers: [{
      from: 1, to: 31,
      slots: [
        { s: 'Whirling Slash', sup: ['Rapid Attacks I', 'Pursuit I'], why: 'Your main attack on packs. Don’t raise it above gem level 5: you lack the Dexterity.' },
        { s: 'Rake', sup: ['Rapid Attacks I', 'Pursuit I'], why: 'Dash in and make them bleed.' },
        { s: 'Explosive Spear', sup: ['Overabundance I', 'Elemental Armament I'], why: 'Throw it at bosses. It explodes where it lands.' },
        CRY,
        ASH,
      ],
      packs: [['Whirling Slash'], ['Rake']],
      bosses: [['Explosive Spear'], ['Infernal Cry'], ['Rake'], ['Repeat']],
    }],
    named: [{ name: 'Skysliver', verdict: 'no', call: 'Don’t use it. Disenchant it.', why: 'At most about 130 damage per second at level 16, under 2 times a normal sword.', sources: [DATA] }],
  },
  {
    type: 'Bow', verdict: 'if', level: 31, times: 2, call: 'Switch only if it does at least 2 times the damage per second of your sword. Otherwise stash it for a Monk.',
    why: 'You lose your melee passives, and bows need Dexterity that you get late: a Shortbow at level 10, a Warden Bow at 20. You need no quiver.',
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
      never('Treefingers', 'Your passive tree already gives you Giant’s Blood.'),
      never('Titanrot Cataphract', 'You can’t regenerate life with it.'),
    ],
  },
  {
    type: 'Armour + Evasion', verdict: 'until', level: 64, call: 'Wear it when it has more life and resistance than your piece.',
    why: 'You have enough Dexterity for the bases up to level 33. From 65 your passives only build on armour.', sources: [DUEL_GUIDE, DATA],
    named: [
      wear('Belly of the Beast', 64, 'Wear it from level 33, until a rare has 100 life and two resistances.', 'It gives a lot of life, and your life flask heals at once.'),
      wear('Jarngreipr', 32, 'Wear it from level 6 to 32.', 'Your Strength stands in for the Dexterity you lack on melee weapons and skills. It also gives life, attack speed and damage.'),
      wear('Deathblow', 64, 'Wear it from level 33, until you find gloves with levels to melee skills.', 'You get life and mana for each kill, and it finishes weak enemies.'),
      wear('The Knight-errant', 15, 'Wear it from level 6 to 15.', '10% movement speed.'),
      never('Coat of Red', 'It makes you bleed when you are hit.'),
    ],
  },
  { ...skip('Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for a Monk.', 'It needs more Dexterity than you have.'), named: [
    wear('Northpaw', 5, 'Wear it until level 5.', 'It adds physical damage to your attacks.'),
    wear('Goldrim', 40, 'Wear it for act bosses that use fire, cold or lightning, from level 14 to 40.', 'It gives 25 to 35% to all elemental resistances.'),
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

export const ITEM_PLANS: Record<string, ItemPlan[]> = { duel: DUEL };

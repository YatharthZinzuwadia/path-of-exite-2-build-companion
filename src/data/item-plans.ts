// What each build does with every kind of weapon, off-hand and armour it finds: the order, and the skills to socket for it.
// Shown on the Found it tab. Gem levels and attribute needs are not typed here: they come from the preview cards.
import type { ItemPlan, Source, WeaponTier } from '../lib/types.ts';

const DATA: Source = ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/cce19dd/src/Data', 'Path of Building data'];
const WEAPONS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/best-leveling-weapons/', 'Leveling weapons, 17 Dec'];
const WARRIOR: Source = ['https://conquestcapped.com/guides/path-of-exile-2/warrior-leveling/', 'Warrior leveling, 12 Dec'];
const TITAN: Source = ['https://maxroll.gg/poe2/build-guides/boneshatter-titan-leveling-guide', 'Boneshatter leveling, 16 Dec'];
const DUEL_GUIDE: Source = ['https://maxroll.gg/poe2/build-guides/eviscerate-master-at-arms-build-guide', 'Duelist guide, 21 Dec'];

/** A kind that isn't worth a gem. */
const skip = (type: string, call: string, why: string): ItemPlan => ({ type, verdict: 'no', call, why, tiers: [], sources: [DATA] });

// ---------- Duelist ----------
const BACK_TO_SWORD = 'Ask the Hooded One to turn the mace gems back into uncut gems for gold, cut your sword gems again and disenchant the mace. Sockets you added to those gems are lost.';
const MACE_KEEPS = 'Infernal Cry, Herald of Ash, every passive and both ascendancy picks.';
const MACE_STOPS = 'Bloodied Blade, Charged Slash and Skewer. They need a sword.';
/** Boneshatter with a two-handed mace. */
const boneshatter = (from: number, to: number): WeaponTier => ({
  from, to,
  slots: [
    { s: 'Boneshatter', sup: ['Impact Shockwave', 'Magnified Area I'], why: 'Hit an enemy that is Primed for Stun and it blows up the pack around it.' },
    { s: 'Rolling Slam', sup: ['Brink I', 'Rapid Attacks I'], why: 'Builds up the stun without finishing it, so Boneshatter gets the explosion.' },
    { s: 'Shockwave Totem', sup: ['Overabundance I', 'Execute I'], why: 'Fights beside you on bosses.' },
    { s: 'Infernal Cry', sup: ['Raging Cry', 'Tireless'], why: 'Keep it from your build.' },
    { s: 'Herald of Ash', sup: [], why: 'Keep it from your build. Cut it from an uncut spirit gem.' },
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
    type: 'Two Hand Mace', verdict: 'no', call: 'Don’t spend gems on it. Keep your sword, and salvage or sell the mace.',
    why: 'A sword of the same level hits as hard and keeps all your skills. Only the three maces below are worth a switch.',
    tiers: [], sources: [DATA, WEAPONS],
    named: [
      {
        name: 'Hoghunt', verdict: 'until', level: 15, call: 'Equip it now and socket the mace skills below. Go back to a sword at level 16.',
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
            { s: 'Infernal Cry', sup: ['Raging Cry', 'Tireless'], why: 'Keep it from your build.' },
            { s: 'Herald of Ash', sup: [], why: 'Keep it from your build. Cut it from an uncut spirit gem.' },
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
  skip('One Hand Mace', 'Don’t socket for it. Stash a good one for your Druid.', 'It loses the two-handed bonuses on your passive tree.'),
  skip('Bow', 'Don’t socket for it. Stash a good one for a Monk.', 'Your skills and passives don’t work with it.'),
  skip('Quiver', 'Don’t use it. Stash a good one for a Monk.', 'It only works with a bow.'),
  skip('Dagger', 'Don’t socket for it. Stash a good one for a Monk.', 'It needs Intelligence, and your skills don’t work with it.'),
  skip('Staff', 'Don’t socket for it. Stash a good one for your Druid.', 'It needs Intelligence and casts spells.'),
  skip('Sceptre', 'Don’t socket for it. Stash a good one for your Druid.', 'It needs Intelligence.'),
  skip('Focus', 'Don’t use it. Stash a good one for your Druid.', 'It needs Intelligence and only helps spells.'),
  skip('Wand', 'Don’t socket for it. Disenchant or sell it.', 'It needs Intelligence and casts spells.'),
  skip('Spear', 'Don’t socket for it. Disenchant or sell it.', 'It needs a lot of Dexterity, and your skills and passives don’t work with it.'),
  skip('Crossbow', 'Don’t socket for it. Disenchant or sell it.', 'You have no passives for it, and your skills don’t work with it.'),
  skip('Quarterstaff', 'Don’t socket for it. Disenchant or sell it.', 'It needs Dexterity and Intelligence, and your skills don’t work with it.'),
  skip('Trap', 'Don’t socket for it. Disenchant or sell it.', 'It needs Dexterity and Intelligence, and your skills don’t work with it.'),
  skip('Talisman', 'Don’t socket for it. Disenchant or sell it.', 'It needs Intelligence and is for shapeshifting.'),
  skip('Targe', 'Don’t use it while leveling. Salvage or sell it.', 'Your two-handed sword leaves no hand for it.'),
  skip('Tower Shield', 'Don’t use it. Salvage or sell it.', 'Your two-handed sword leaves no hand for it.'),
  skip('Crest Shield', 'Don’t use it. Salvage or sell it.', 'Your two-handed sword leaves no hand for it.'),
];

export const ITEM_PLANS: Record<string, ItemPlan[]> = { duel: DUEL };

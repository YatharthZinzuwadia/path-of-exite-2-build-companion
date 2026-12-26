import type { Build, Slot } from '../../lib/types.ts';

// Sources: guides for patch 1.0 and 1.0.1 listed at the end, and Path of Building 2 game data.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
const RAIDRELAY: [string, string] = ['https://raidrelay.com/poe-2-leveling-builds', 'RaidRelay, 24 Dec'];

// Gems that stay the same over several stages.
const snipe: Slot = { s: 'Snipe', sup: ['Concentrated Area'] };
const herald: Slot = { s: 'Herald of Ice', sup: [] };
const iceShot: Slot = { s: 'Ice Shot', sup: ['Rapid Attacks I', 'Elemental Armament I', 'Ice Bite I'] };
const mark: Slot = { s: 'Freezing Mark', set: 'II', sup: [], tip: 'Needs 24 Intelligence. Your passives give that at level 27.' };
const tipped: Slot[] = [
  iceShot, snipe,
  { s: 'Ice-Tipped Arrows', sup: ['Magnified Area I'], isNew: 'New' },
  { s: 'Barrage', sup: ['Cooldown Recovery I'] },
  { ...mark, tip: undefined },
  herald,
  { s: 'Combat Frenzy', sup: [], isNew: 'New' },
];
const EVASION = ['Life', 'Resistances', 'Evasion'];

export const ranger: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id: 'ranger', slug: 'ice-shot-deadeye', classId: 'ranger', ascendancyId: 'deadeye', color: '#7cc8e8',
  cls: 'Ranger', ascendancy: 'Deadeye', name: 'Ice Shot', pick: false,
  facts: [['Weapon', 'Bow + quiver'], ['Damage', 'Cold: freeze and shatter'], ['Main skill', 'Ice Shot from 14'], ['Difficulty', 'Easy'], ['Core unique', 'None']],
  planner: 'https://mobalytics.gg/poe-2/builds/ice-shot-deadeye',
  guide: 'https://conquestcapped.com/guides/path-of-exile-2/ice-shot-deadeye-build/',
  stages: [
    { id: 'start', from: 1, to: 13, name: 'Lightning arrows' },
    { id: 'ice', from: 14, to: 21, name: 'Ice Shot' },
    { id: 'mark', from: 22, to: 30, name: 'Freezing Mark' },
    { id: 'tips', from: 31, to: 40, name: 'Ice-Tipped Arrows' },
    { id: 'tornado', from: 41, to: 64, name: 'Tornado Shot' },
    { id: 'maps', from: 65, to: 100, name: 'Mapping' },
  ],
  skills: {
    'Lightning Arrow': { t: 1, lv: 1, attr: '', role: 'Main attack to 13', what: 'Arrows that chain lightning.' },
    'Lightning Rod': { t: 1, lv: 1, attr: '', role: 'Bosses to 13', what: 'Rods your arrows jump through.' },
    'Frost Bomb': { t: 1, lv: 1, attr: '', role: 'Boss opener to 13', what: 'Cold blast that lowers cold resistance.' },
    'Snipe': { t: 3, lv: 6, attr: '14 Dex', role: 'Bosses', what: 'Hold, then release on the flash.' },
    'Herald of Ice': { t: 4, lv: 10, attr: '13 Dex · 13 Int', role: 'Spirit buff', what: 'Frozen enemies you shatter explode.' },
    'Wind Dancer': { t: 4, lv: 10, attr: '21 Dex', role: 'Spirit defence', what: 'Evasion that knocks back when hit.' },
    'Ice Shot': { t: 5, lv: 14, attr: '28 Dex', role: 'Main attack', what: 'Freezing shot with an icy burst.' },
    'Barrage': { t: 5, lv: 14, attr: '28 Dex', role: 'Bosses', what: 'Your next attack repeats.' },
    'Freezing Mark': { t: 7, lv: 22, attr: '24 Dex · 24 Int', role: 'Boss mark', what: 'The marked enemy freezes more easily.' },
    'Combat Frenzy': { t: 8, lv: 26, attr: '48 Dex', role: 'Spirit buff', what: 'Freezing gives Frenzy Charges.' },
    'Projected Mirage': { t: 8, lv: 26, attr: '48 Dex', role: 'Spirit buff', what: 'A mirage fires the skill inside it.' },
    'Ice-Tipped Arrows': { t: 9, lv: 31, attr: '57 Dex', role: 'Packs and rares', what: 'Loads stronger cold arrows.' },
    'Tornado Shot': { t: 11, lv: 41, attr: '74 Dex', role: 'Bosses', what: 'A tornado that copies your arrows.' },
    'Mirage Deadeye': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'A mirage fires the skill inside it.' },
  },
  loadout: {
    start: [
      { s: 'Lightning Arrow', sup: ['Rapid Attacks I', 'Elemental Armament I'] },
      { s: 'Lightning Rod', sup: ['Concentrated Area'] },
      { s: 'Frost Bomb', sup: [] },
      snipe,
      herald,
    ],
    ice: [
      { ...iceShot, isNew: 'Replaces Lightning Arrow' }, snipe,
      { s: 'Barrage', sup: [], isNew: 'New' },
      herald,
    ],
    mark: [iceShot, snipe, { s: 'Barrage', sup: [] }, { ...mark, isNew: 'New' }, herald],
    tips: tipped,
    tornado: [
      ...tipped.map((slot) => ({ ...slot, isNew: undefined })),
      { s: 'Tornado Shot', sup: ['Prolonged Duration II'], isNew: 'New' },
      { s: 'Wind Dancer', sup: [], tip: 'From Act 5, once you have 90 Spirit.' },
    ],
    // Fubgun's planner writes "Durability" without a level: the better one is used here.
    maps: [
      { s: 'Ice Shot', sup: ['Elemental Armament II', 'Ice Bite II', 'Heavy Projectiles II', 'Fork'] },
      { s: 'Snipe', sup: ['Elemental Armament II', 'Concentrated Area', 'Elemental Focus', 'Window of Opportunity II', 'Heavy Projectiles II'] },
      { s: 'Tornado Shot', sup: ['Prolonged Duration II', 'Overabundance II', 'Durability II'] },
      { s: 'Ice-Tipped Arrows', sup: ['Magnified Area II', 'Elemental Armament II', 'Short Fuse I', 'Longshot II'] },
      { s: 'Freezing Mark', set: 'II', sup: ['Innervate', 'Charged Mark', 'Eternal Mark', 'Prolonged Duration II'] },
      { s: 'Barrage', sup: ['Cooldown Recovery II', 'Perpetual Charge', 'Rapid Casting II'] },
      { s: 'Herald of Ice', sup: ['Magnified Area II', 'Elemental Armament II', 'Longshot II', 'Cold Attunement'] },
      { s: 'Combat Frenzy', sup: ['Charge Profusion II', 'Lunar Bombardment'] },
      { s: 'Projected Mirage', inside: 'Ice Shot', sup: ['Elemental Armament II', 'Deliberation', 'Rapid Attacks II'], isNew: 'Replaces Wind Dancer', tip: 'Needs 60 Spirit. Keep Wind Dancer until your amulet has 30 Spirit.' },
      { s: 'Mirage Deadeye', inside: 'Ice Shot', sup: ['Elemental Armament II', 'Deliberation', 'Rapid Attacks II'], isNew: 'After 4th Ascendancy' },
    ],
  },
  spirit: {
    start: 'Herald of Ice (30), after the King in the Mists.',
    ice: 'Herald of Ice (30).',
    mark: 'Herald of Ice (30).',
    tips: 'Herald of Ice (30), then Combat Frenzy (30) once Ignagduk is dead.',
    tornado: 'Herald of Ice and Combat Frenzy. Act 5: add Wind Dancer (30).',
    maps: 'Herald of Ice, Combat Frenzy, Projected Mirage: 120 together. That needs 30 Spirit or more on your amulet.',
  },
  asc: [
    ['1st', 'Trial of the Sekhemas, Act 2', 'Projectile Speed → Projectile Proximity Specialisation: Point Blank', '20% more hit damage up close.'],
    ['2nd', 'Trial of Chaos, Act 3', 'Projectile Speed → Endless Munitions', 'One more projectile.'],
    ['3rd', 'Level 60+ trial', 'Skill Speed → Gathering Winds', 'Tailwind whenever you use a skill.'],
    ['4th', 'Level 75+ trial', 'Projectile Damage → Mirage Deadeye', 'A mirage that shoots Ice Shot with you.'],
  ],
  mastery: 'Bow and quiver in set I. Freezing Mark goes on set II.',
  anoint: 'Amulet anoint: Honed Blade, from level 65.',
  rot: {
    start: {
      'Packs': [['Lightning Arrow', 'spam']],
      'Rares': [['Lightning Rod', '3 or 4'], ['Lightning Arrow', 'through them']],
      'Bosses': [['Frost Bomb'], ['Lightning Rod', '3 or 4'], ['Lightning Arrow']],
      'Danger': [['Dodge roll']],
    },
    ice: {
      'Packs': [['Ice Shot', 'spam']],
      'Rares': [['Ice Shot', 'spam']],
      'Bosses': [['Barrage'], ['Ice Shot', 'until frozen'], ['Snipe', 'on the frozen boss']],
      'Danger': [['Dodge roll']],
    },
    mark: {
      'Packs': [['Ice Shot', 'spam']],
      'Rares': [['Ice Shot', 'spam']],
      'Bosses': [['Freezing Mark'], ['Barrage'], ['Ice Shot', 'until frozen'], ['Snipe', 'on the frozen boss']],
      'Danger': [['Dodge roll']],
    },
    tips: {
      'Packs': [['Ice Shot', 'spam']],
      'Rares': [['Ice-Tipped Arrows'], ['Ice Shot']],
      'Bosses': [['Freezing Mark'], ['Ice-Tipped Arrows'], ['Barrage'], ['Ice Shot', 'until frozen'], ['Snipe', 'on the frozen boss']],
      'Danger': [['Dodge roll']],
    },
    tornado: {
      'Packs': [['Ice Shot', 'spam']],
      'Rares': [['Ice-Tipped Arrows'], ['Ice Shot']],
      'Bosses': [['Freezing Mark'], ['Tornado Shot'], ['Ice-Tipped Arrows'], ['Barrage'], ['Ice Shot', 'until frozen'], ['Snipe', 'on the frozen boss']],
      'Danger': [['Dodge roll']],
    },
    maps: {
      'Packs': [['Ice Shot', 'spam']],
      'Rares': [['Ice-Tipped Arrows'], ['Ice Shot']],
      'Bosses': [['Freezing Mark'], ['Tornado Shot'], ['Ice-Tipped Arrows'], ['Barrage'], ['Ice Shot', 'until frozen'], ['Snipe', 'on the frozen boss']],
      'Danger': [['Dodge roll']],
    },
  },
  gear: {
    start: { note: 'Flat damage first.', slots: {
      'Weapon (bow)': ['Highest damage per second'], 'Quiver': ['Flat damage'], 'Rings ×2': ['Flat damage', 'Life', 'Resistances'], 'Boots': ['Movement speed'],
      'Helmet, gloves, body': ['Life', 'Resistances'], 'Amulet': ['Dexterity: a Jade Amulet from level 8', 'Life'], 'Flasks': ['Life', 'Mana'],
    } },
    ice: { note: 'Craft a good bow at level 16. It carries you.', slots: {
      'Weapon (bow)': ['Recurve Bow, 2 sockets', '2 runes'], 'Quiver': ['Flat damage', 'Attack speed'], 'Gloves': ['Flat attack damage'], 'Rings ×2': ['Flat attack damage', 'Life', 'Resistances'],
      'Boots': ['Movement speed'], 'Helmet, body': ['Life', 'Resistances'], 'Amulet': ['Dexterity: Jade Amulet', 'Life'],
    } },
    mark: { note: 'Keep the bow current. Everything scales with it.', slots: {
      'Weapon (bow)': ['Highest damage per second'], 'Quiver': ['Flat damage', 'Attack speed'], 'Gloves': ['Flat attack damage'], 'Rings ×2': ['Flat attack damage', 'Life', 'Resistances'],
      'Boots': ['Movement speed'], 'Helmet, body': ['Life', 'Resistances', '7 Intelligence, until level 27'], 'Amulet': ['Dexterity: Jade Amulet', 'Life'],
    } },
    tips: { note: 'New bow at level 33.', slots: {
      'Weapon (bow)': ['Highest damage per second'], 'Quiver': ['Flat damage', 'Bow damage', 'Attack speed'], 'Gloves': ['Flat attack damage', 'Life'], 'Rings ×2': ['Flat attack damage', 'Resistances'],
      'Boots': ['Movement speed'], 'Helmet, body': EVASION, 'Amulet': ['Dexterity', '+ Level of Projectile Skills', 'Spirit'],
    } },
    tornado: { note: 'New bow at level 46. From 51 it needs Dexterity on your gear.', slots: {
      'Weapon (bow)': ['Highest damage per second'], 'Quiver': ['Flat damage', 'Bow damage', 'Attack speed'], 'Gloves': ['Flat attack damage', 'Dexterity'], 'Rings ×2': ['Flat attack damage', 'Resistances', 'Dexterity'],
      'Boots': ['Movement speed'], 'Helmet, body': EVASION, 'Amulet': ['Dexterity', '+ Level of Projectile Skills', 'Spirit'],
    } },
    maps: { note: 'Resistances first, then the bow.', slots: {
      'Weapon (bow)': ['Highest damage per second, elemental or physical', 'Greater Iron Rune'], 'Quiver': ['Flat damage or bow damage', 'Projectile speed', 'Attack speed'],
      'Gloves': ['High flat attack damage'], 'Rings ×2': ['High flat attack damage, cold or physical first'], 'Amulet': ['+ Level of Projectile Skills', 'Critical hits', '30 Spirit or more', 'Attributes'],
      'Helmet': EVASION, 'Body': ['Highest evasion', 'Greater Iron Rune'], 'Boots': ['Highest movement speed', 'Life', 'Resistances'], 'Belt': ['Life', 'Strength', 'Resistances'],
    } },
  },
  uniques: [
    ['Nascent Hope', 'Thawing Charm', 12, 'Start of maps', 'Strong', 'Any thawing charm'],
    ['The Fall of the Axe', 'Silver Charm', 10, 'Endgame', 'Optional', 'Any silver charm'],
    ["Lavianga's Spirits", 'Gargantuan Mana Flask', 49, 'Endgame', 'Optional', 'Ultimate Mana Flask'],
    ['Headhunter', 'Heavy Belt', 50, 'Far endgame', 'Luxury', 'Rare life + res belt'],
  ],
  targets: ['Fire, cold, lightning at 75%', 'Chaos resistance 30 to 50%', 'Attributes come from belt, rings or amulet', 'Boots with movement speed, always'],
  why: [
    { text: 'Tier S in the averaged launch tier lists, and rated Easy.', source: ['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec'] },
    { text: 'You play its main skill from level 14 to the end, and never refund a passive on the way.', source: RAIDRELAY },
    { text: 'It needs no unique. Starter gear costs about 32 Exalted.', source: ['https://conquestcapped.com/guides/path-of-exile-2/ice-shot-deadeye-build/', 'Ranger guide, 15 Dec'] },
    { text: 'Popular: 4,975 Deadeyes at level 90 and up play it. That shows how many like it, not how strong it is.', source: RAIDRELAY },
    { text: 'Against it: fragile in the Act 5 boss fights.', source: ['https://arpgmeta.com/poe-2-builds-tier-list/', 'ARPG Meta, 25 Dec'] },
  ],
  sources: [
    ['https://conquestcapped.com/guides/path-of-exile-2/ice-shot-deadeye-build/', 'Ice Shot Deadeye guide, 15 Dec'],
    ['https://conquestcapped.com/guides/path-of-exile-2/ranger-leveling/', 'Ranger leveling, 12 Dec'],
    ['https://mobalytics.gg/poe-2/builds/ice-shot-deadeye', 'Endgame planner by Fubgun, 20 Dec'],
    ['https://www.arpgcentral.com/fubgun-path-of-exile-2-ice-shot-deadeye/', 'Write-up of his build for 1.0.1, 23 Dec'],
    ['https://raidrelay.com/poe-2-leveling-builds', 'Leveling gems and passive order, 24 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Gem data: Path of Building, patch 1.0.1'],
  ],
  milestones: {
    act1: ['Start: Lightning Arrow and Lightning Rod', 'Lv 8 Jade Amulet, for Dexterity', 'Lv 14: Ice Shot replaces your lightning arrows'],
    act2: ['Lv 16: Recurve Bow with 2 runes', 'Ascend: Point Blank', 'Lv 22 Freezing Mark'],
    act3: ['Lv 31 Ice-Tipped Arrows and Combat Frenzy', 'Ascend: Endless Munitions', 'Lv 33: Cultist Bow'],
    act4: ['Lv 41 Tornado Shot', 'Lv 46: new bow'],
    act5: ['Switch on Wind Dancer', 'Fix resistances before Act 6'],
    act6: ['3rd Ascendancy: Gathering Winds'],
    maps: ['Lv 65: the mapping gems', 'Amulet with 30 Spirit: Projected Mirage replaces Wind Dancer', '4th Ascendancy: Mirage Deadeye'],
  },
  treeNote: { text: 'This order has 80 points, about level 61. No source for the points after that is read yet: keep them until it is added.', source: RAIDRELAY },
  fightNote: 'Release Snipe on the flash. Put a Tornado Shot down before Barrage and Snipe. Recast Lightning Rods when a boss moves.',
  weaponNote: 'Compare bows by the damage Ice Shot shows with each. Every damage type on the bow counts.',
  attributes: {
    title: 'Can I equip this bow?', note: 'Bows only need Dexterity (Greatbow also Strength).',
    multiplier: 1, reductions: [],
    bases: [['Warden Bow (11)', 0, 23], ['Recurve Bow (16)', 0, 31], ['Composite Bow (22)', 0, 41], ['Dualstring Bow (28)', 0, 52], ['Cultist Bow (33)', 0, 60], ['Zealot Bow (39)', 0, 70], ['Snakewood Shortbow (45)', 0, 80], ['Rider Bow (51)', 0, 91], ['Heavy Bow (61)', 0, 108], ['Ironwood Shortbow (67)', 0, 134], ['Cavalry Bow (72)', 0, 149], ['Warmonger Bow (77)', 0, 163]],
  },
};

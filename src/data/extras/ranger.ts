// Ranger: what to do with spares, orbs, gems and quest rewards. Our own call for this build, from its gems and gear, unless a guide is named.
import type { BuildExtras, Source } from '../../lib/types.ts';
import { LEVELING, NPCS, OLROTH, PICK_OLROTH, POB, SKILLS, anoint, goldRows, stones } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/ice-shot-deadeye-build/', 'Ranger guide, 15 Dec'];
const START: Source = ['https://conquestcapped.com/guides/path-of-exile-2/ranger-leveling/', 'Ranger leveling, 12 Dec'];
const PLANNER: Source = ['https://mobalytics.gg/poe-2/builds/ice-shot-deadeye', 'Ranger planner, 20 Dec'];

const skill = (text: string | string[]) => ({ what: 'Uncut Skill Gem', text, source: SKILLS });
const spirit = (text: string | string[]) => ({ what: 'Uncut Spirit Gem', text, source: SKILLS });
const orb = (what: string, act: string, text: string, source = SKILLS) => ({ what, act, text, source });
const gold = goldRows({ what: 'Gold', text: ['Buy a Shortbow at level 5 and a Warden Bow at 11 from Renly.', 'Buy Greater flasks from Una at level 10.', 'Buy boots with movement speed.'], source: START }, 'A better bow.');
const KEEP = { what: 'Quill Rain, Splinterheart, Doomfletch, Asphyxia’s Wrath, Nascent Hope, The Fall of the Axe, Headhunter', act: 'Keep', text: 'In your stash. Your build uses them.', source: GUIDE };

export const ranger: BuildExtras = {
  cuts: {
    act1: [
      'First two Uncut Skill Gems: Lightning Arrow and Lightning Rod.',
      'Third Uncut Skill Gem: Frost Bomb.',
      'First Uncut Skill Gem of level 3 or higher: Snipe.',
      'Spirit gem from the King in the Mists: Herald of Ice.',
      'Level 5 gem from Leitis: Ice Shot. Cut it at level 14.',
      'Uncut Support Gems, in this order: Rapid Attacks I, Elemental Armament I, Concentrated Area, a second Concentrated Area, Ice Bite I.',
    ],
    act2: [
      'Level 5 gem from Zarka (Vastiri Outskirts): Barrage. Have it already? Raise Ice Shot.',
      'Level 7 gem from Zarka (The Halani Gates): Freezing Mark. Cut it at level 22.',
      'Spirit gem from The Lost City: Wind Dancer. Switch it on in Act 5.',
      'First level 2 support gem: Elemental Armament II. Put it in Ice Shot, in place of Elemental Armament I.',
      'Next level 1 support gem: Magnified Area I. Keep it for Ice-Tipped Arrows in Act 3.',
    ],
    act3: [
      'Level 9 gem from Rootdredge: Ice-Tipped Arrows. Cut it at level 31.',
      'Spirit gem from Ignagduk: Combat Frenzy. Switch it on at level 31.',
      'Level 3 support gems, in this order: Cooldown Recovery I for Barrage, Ice Bite II for Ice Shot, Prolonged Duration II for Tornado Shot, Heavy Projectiles II, Fork, Elemental Focus. The last three are for the level 65 setup.',
    ],
    act4: [
      'Tornado Shot: from the level 11 gem of the runic stone in Aggorat (Act 3), at level 41. Don’t have that one? Use the level 12 gem from the Blind Beast at level 46.',
      'Every other level 12 gem: raise Ice Shot, then Tornado Shot.',
      'Level 4 support gems, in this order: Overabundance II, Cooldown Recovery II, Rapid Casting II. They are for the level 65 setup.',
    ],
    act5: [
      'Spirit from the Gemcrust Skull: switch on Wind Dancer.',
      'Level 14 gem from Elwynian: raise Ice Shot.',
      'Level 5 support gems, in this order: Window of Opportunity II, Charged Mark, Charge Profusion II. They are for the level 65 setup.',
    ],
    act6: ['Every better skill gem: raise Ice Shot.'],
  },
  picks: {
    source: GUIDE,
    of: {
      a2b: ['30% increased Charm Charges gained'],
      a3b: ['25% increased Stun Threshold'],
      a4d: ['Tawhoa: +5 Dexterity. Tasalio: +5% cold resistance. Ngamahu: +5% fire resistance', { cold: 5, fire: 5 }],
      a4f: ['Kaom’s Lesson: 30% increased Armour, Evasion and Energy Shield'],
      a4g: ['30% increased Life recovery from flasks'],
      e9: PICK_OLROTH,
    },
  },
  spare: {
    act1: [
      skill('Raise Lightning Arrow, then Snipe. A + on the gem means you can. No +? Keep the gem until you have the level.'),
      spirit('Raise Herald of Ice. Don’t cut a second spirit skill: Act 1 gives Spirit for one.'),
      gold.act1,
    ],
    act2: [skill('Raise Ice Shot, then Snipe.'), spirit('Raise Herald of Ice.'), gold.act2],
    act3: [skill('Raise Ice Shot, then Ice-Tipped Arrows, then Snipe.'), spirit('Raise Herald of Ice, then Combat Frenzy.'), gold.act3],
    act4: [skill('Raise Ice Shot, then Tornado Shot.'), spirit('Raise Combat Frenzy, then Herald of Ice.'), gold.act4],
    act5: [skill('Raise Ice Shot, then Snipe.'), spirit('Raise Herald of Ice, then Combat Frenzy.'), gold.act5],
    act6: [{ what: 'Uncut gems', text: 'Raise Ice Shot. Keep one spirit gem of level 8 or higher for Projected Mirage at level 65.', source: SKILLS }],
    maps: [
      skill(['Raise Ice Shot, Snipe, Tornado Shot, then Ice-Tipped Arrows.', 'Sell the rest at the Currency Exchange.']),
      spirit(['Cut Projected Mirage from one of level 8 or higher.', 'Raise Herald of Ice, Combat Frenzy, then Projected Mirage.', 'Sell the rest.']),
      gold.maps,
    ],
  },
  remnants: stones({
    act1: { tangle: 'Cut Snipe at level 6.', consort: 'Use it on your bow.', ramparts: 'Cut Barrage at level 14.', manor: 'Keep it for a white Recurve Bow at level 16.' },
    act2: { outskirts: 'Raise Herald of Ice.', gates: 'Use it on Ice Shot.', badlands: 'Use it on Ice Shot, then put Ice Bite I in the third socket.' },
    act3: {
      waterways: 'Cut Combat Frenzy. Have it already? Raise Herald of Ice.', jungle: 'Cut the next support on your list.', crypts: 'Cut Ice-Tipped Arrows. Have it already? Raise Ice Shot.',
      kopec: 'Raise Herald of Ice.', aggorat: 'Keep it. Cut Tornado Shot from it at level 41.',
    },
    act4: { kin: 'Use it on Ice Shot. At 20% already? Use it on Snipe.', kedge: 'Cut the next support on your list.', ngakanu: 'Use it on Ice Shot.' },
  }),
  unlocks: { maps: [OLROTH, anoint('Honed Blade', 65, ['Diluted Liquid Guilt', 'Liquid Disgust', 'Diluted Liquid Ire'], '24 Exalted Orbs')] },
  bases: {
    act1: [
      { what: 'Weapon', text: ['Level 1: Crude Bow.', 'Level 5: Shortbow (12 Dex).', 'Level 11: Warden Bow (23 Dex).'], source: POB },
      { what: 'Quiver', text: 'Broadhead Quiver. It adds physical damage.', source: POB },
      { what: 'Amulet', text: 'Level 8: Jade Amulet. You need its Dexterity for every new bow, and for Ice Shot at level 14 (28 Dex).', source: POB },
      { what: 'Armour', text: 'Evasion pieces with life and resistances.', source: POB },
    ],
    act2: [
      { what: 'Weapon', text: ['Level 16: Recurve Bow (31 Dex), with two sockets.', 'Level 22: Composite Bow (41 Dex).', 'Level 28: Dualstring Bow (52 Dex).'], source: POB },
      { what: 'Quiver', text: 'Level 16: Sacral Quiver. It gives life when you hit.', source: POB },
      { what: 'Amulet', text: 'Keep the Jade Amulet (Dexterity).', source: POB },
      { what: 'Freezing Mark', text: 'It needs 24 Intelligence. Your passives give that at level 27. For level 22, wear a piece with 7 Intelligence.', source: POB },
    ],
    act3: [
      { what: 'Weapon', text: ['Level 33: Cultist Bow (60 Dex).', 'Level 39: Zealot Bow (70 Dex).'], source: POB },
      { what: 'Amulet', text: 'Keep a Jade Amulet: Tornado Shot needs 74 Dex at level 41.', source: POB },
    ],
    act4: [
      { what: 'Weapon', text: ['Level 45: Snakewood Shortbow (80 Dex).', 'Level 51: Rider Bow (91 Dex).'], source: POB },
      { what: 'Rings, gloves, boots', text: 'Pick pieces with Dexterity. From level 51 your bow needs more than your passives and a Jade Amulet give.', source: POB },
    ],
    act5: [
      { what: 'Weapon', text: 'Level 51: Rider Bow (91 Dex).', source: POB },
      { what: 'Quiver', text: 'Level 51: Primed Quiver. It adds attack speed.', source: POB },
    ],
    act6: [{ what: 'Weapon', text: 'Level 61: Heavy Bow (108 Dex).', source: POB }],
    maps: [
      { what: 'Weapon', text: ['Level 61: Heavy Bow (108 Dex).', 'Level 67: Ironwood Shortbow (134 Dex).', 'Level 72: Cavalry Bow (149 Dex).', 'Level 77: Warmonger Bow (163 Dex).'], source: POB },
      { what: 'Quiver', text: 'Primed Quiver.', source: POB },
      { what: 'Runes', text: ['Bow and body armour: Greater Iron Rune.', 'You can’t take a rune out, so wait for gear you will keep.'], source: PLANNER },
    ],
  },
  missing: {
    act5: [{ what: 'A better weapon', text: ['Buy a bow with Instant Buyout on the trade site.', 'Can’t pay? Gamble for a bow at Alva in the Ziggurat Encampment (Act 3).'], source: NPCS }],
  },
  orbs: {
    act1: [orb('Lesser Jeweller’s Orb', 'Keep', 'It is for Ice Shot, from level 14.'), orb('Gemcutter’s Prism', 'Keep', 'It is for Ice Shot, from level 14.', LEVELING)],
    act2: [orb('Lesser Jeweller’s Orb', 'Use', 'On Ice Shot, then put Ice Bite I in the third socket.'), orb('Gemcutter’s Prism', 'Use', 'On Ice Shot, up to 20% quality.', LEVELING)],
    act3: [orb('Lesser Jeweller’s Orb', 'Use', 'On Snipe, then Barrage. Their third supports come in Acts 3 to 5.'), orb('Gemcutter’s Prism', 'Use', 'On Ice Shot up to 20% quality, then on Snipe.', LEVELING)],
    act4: [
      orb('Lesser Jeweller’s Orb', 'Use', 'On Tornado Shot, then Ice-Tipped Arrows.'), orb('Greater Jeweller’s Orb', 'Use', 'On Ice Shot.'),
      orb('Gemcutter’s Prism', 'Use', 'On Ice Shot up to 20% quality, then on Snipe.', LEVELING),
    ],
    act5: [orb('Greater Jeweller’s Orb', 'Use', 'On Snipe.'), orb('Gemcutter’s Prism', 'Use', 'On Snipe.', LEVELING)],
    maps: [
      orb('Perfect Jeweller’s Orb', 'Use', 'On Snipe. Sell the rest.', PLANNER),
      orb('Greater Jeweller’s Orb', 'Use', 'On Herald of Ice, Freezing Mark, Ice-Tipped Arrows, then Projected Mirage. Sell the rest.', PLANNER),
      orb('Lesser Jeweller’s Orb', 'Use', 'On Herald of Ice, Freezing Mark, Barrage, then Projected Mirage. Sell the rest.', PLANNER),
      orb('Gemcutter’s Prism', 'Use', 'On Freezing Mark, Herald of Ice, Snipe, then Ice Shot. Sell the rest.', PLANNER),
    ],
  },
  keep: [KEEP],
  keepMaps: [KEEP, { what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Honed Blade, listed under Unlock these. Sell every other one.', source: PLANNER }],
  farming: {
    'Act 1': [{ what: 'Weapon', text: 'At level 5 open every weapon rack in The Red Vale and look for a Shortbow. At level 11 buy a Warden Bow from Renly. Check Renly at every new level.', source: ['https://conquestcapped.com/guides/path-of-exile-2/best-leveling-weapons/', 'Leveling weapons'] }],
    'Act 5': [{ what: 'Weapon', text: 'No seller in Act 5 is known to sell bows. Gamble for one at Ange.', source: ['https://conquestcapped.com/guides/path-of-exile-2/act-5/', 'Act 5 guide, 12 Dec'] }],
  },
};

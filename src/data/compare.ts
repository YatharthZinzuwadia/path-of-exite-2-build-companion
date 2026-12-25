// Verdict scores out of 10. These are my judgement, not measured data. Higher is better.
// Rows are [metric, Duelist, Monk].
export const SCORES: [metric: string, duel: number, monk: number][] = [
 ['Campaign levelling',8,6],['Early-game power',7,6],['Mid-game power',9,8],['Mapping speed',9,8],['Boss damage',10,7],
 ['Boss survivability',7,8],['Mapping survivability',8,8],['Single-target damage',10,7],['Clear speed',9,9],['Low-budget strength',7,8],
 ['High-investment ceiling',10,7],['Easy to play',6,8],['Gear independence',5,8],['Easy to maintain',6,8],['Patch resilience',5,7]
];

export const VERDICT = {
  title: 'Play the Duelist: Eviscerate Master at Arms',
  text: 'You put power first. It has the highest ceiling and boss damage of the two, and it is the most played ascendancy on the ladder. The price: melee, a two-Greentusk swap at 41, heavy attribute needs, and the biggest nerf risk.',
};

// Rows are [question, answer, which build it names].
export const ANSWERS: [string, string, 'duel' | 'monk'][] = [
  ['Stronger overall', 'Duelist', 'duel'], ['Higher ceiling', 'Duelist', 'duel'], ['Better boss killer', 'Duelist', 'duel'],
  ['Faster maps', 'Duelist, slightly', 'duel'], ['Easier for a new player', 'Monk', 'monk'], ['Less gear dependent', 'Monk', 'monk'],
  ['Safer from one nerf', 'Monk', 'monk'], ['My pick for you', 'Duelist', 'duel'],
];

// Character counts from the poe.ninja ladder.
export const LADDER = {
  title: 'Ladder, 25 Dec',
  total: '124,014 characters',
  rows: [['Master at Arms', 28408, '23.0%'], ['Acolyte of Chayula', 16965, '13.9%'], ['Martial Artist', 1105, '0.9%']] as [string, number, string][],
  notes: [
    'Among Master at Arms: Eviscerate 81%, Greentusk 86%, Giant’s Blood 90%. Maxroll’s starter tier list puts both picks in S tier.',
    'Popular is not the same as strong. poe.ninja damage figures rest on assumptions: top Eviscerate reads 253M, top Poisonburst 13M (spreading poison is likely not counted). The highest Monk figure is an Eviscerate Acolyte in mirror-tier gear, a possible late pivot with no maintained guide.',
  ],
};

// Rows are [question, Duelist, Monk].
export const NERFS: [string, string, string][] = [
  ['Likely target', 'Eviscerate', 'Poison spread'],
  ['Unique it leans on', 'Greentusk', 'None'],
  ['Ascendancy good alone', 'Yes: weapon sets', 'Yes: chaos defence'],
  ['Fallback on same tree', 'Two-hander strikes', 'Other poison bow skills'],
  ['Would it be dead?', 'Unlikely, loses its ceiling', 'Unlikely, slower clear'],
];

export const BUDGET = {
  duel: 'cheap through 64 with two Greentusks. Strong endgame needs a big 2H sword with +levels. The top ladder gear costs a fortune.',
  monk: 'a good bow and rares carry you a long way. Mageblood and Headhunter are pure luxury.',
};

export const SOURCES: [url: string, label: string][] = [
  ['https://pathofexile2.com/community/post/24252', 'Official 1.0.1 patch notes'],
  ['https://poe.ninja/poe2/builds/conquerorsofwraeclast', 'poe.ninja ladder'],
  ['https://maxroll.gg/poe2/tierlists/league-starter-build-tier-list', 'Maxroll tier list'],
  ['https://outputlag.com/guides/path-of-exile-2-permanent-campaign-buffs-rewards-checklist/', 'Campaign rewards'],
  ['https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/', 'Endgame route'],
  ['https://outputlag.com/guides/path-of-exile-2-how-to-craft-1-0-crafting-guide/', 'Crafting'],
  ['https://www.poe2wiki.net/wiki/Ascension_trials', 'Ascension trials'],
];

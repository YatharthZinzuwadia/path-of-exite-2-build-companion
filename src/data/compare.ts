// The Verdict tab: Duelist (Eviscerate) against Monk (Poisonburst Arrow).
// Every fact here needs a source for game version 1.0 or later. No invented scores.

import { CURRENCY_SOURCE } from './currency.ts';

const NINJA = 'https://poe.ninja/poe2/builds/conquerorsofwraeclast';
const EVISCERATE_COSTS = 'https://conquestcapped.com/guides/path-of-exile-2/eviscerate-master-at-arms-build/';
const POISONBURST_COSTS = 'https://conquestcapped.com/guides/path-of-exile-2/poisonburst-chayula-build/';

export const VERDICT = {
  title: 'My pick: Duelist, Eviscerate Master at Arms',
  text: 'It is by far the most played build of the two at level 90+. That is a sign of power, not proof. The Monk is rated higher by the tier lists, costs less, and uses its main skill from level 1.',
};

// Rows are [question, answer, which build it names]. Each one is backed by a row in FACTS.
export const ANSWERS: [string, string, 'duel' | 'monk'][] = [
  ['Most played', 'Duelist', 'duel'], ['Rated higher', 'Monk', 'monk'], ['Cheaper', 'Monk', 'monk'],
  ['Main skill at level 1', 'Monk', 'monk'], ['My pick', 'Duelist', 'duel'],
];

type Fact = { label: string; duel: string; monk: string; sources: [url: string, label: string][] };
export const FACTS: Fact[] = [
  { label: 'Tier, launch lists averaged', duel: 'B', monk: 'S', sources: [['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec']] },
  { label: 'Tier at Maxroll', duel: 'A', monk: 'S', sources: [['https://kami-labs.fr/en/path-of-exile-2/tier-list-de-poe2-1-0-croisee/', 'quoted by Kami Labs, 17 Dec']] },
  { label: 'Difficulty', duel: 'Medium', monk: 'Medium', sources: [['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec']] },
  { label: 'Main skill from', duel: 'Level 41', monk: 'Level 1. Slow on bosses until 14', sources: [[EVISCERATE_COSTS, 'Duelist guide'], ['https://poe2source.com/build-guides/poisonburst-arrow-acolyte-of-chayula', 'Monk guide']] },
  { label: 'Must-have unique', duel: 'Greentusk: 97% use it', monk: 'None', sources: [[`${NINJA}?class=Master+at+Arms&skills=Eviscerate`, 'poe.ninja, 25 Dec'], ['https://poe2source.com/build-guides/poisonburst-arrow-acolyte-of-chayula', 'Monk guide']] },
  { label: 'Starter gear cost', duel: 'About 30 Exalted', monk: 'About 6 Exalted', sources: [[EVISCERATE_COSTS, 'Duelist'], [POISONBURST_COSTS, 'Monk, both 16 Dec']] },
  { label: 'Endgame gear cost', duel: 'About 23 Divine', monk: 'About 6 Divine', sources: [[EVISCERATE_COSTS, 'Duelist'], [POISONBURST_COSTS, 'Monk, both 16 Dec']] },
  { label: 'Level 90+ players who reached 95', duel: '61%', monk: '59%', sources: [['https://raidrelay.com/poe-2-leveling-builds', 'RaidRelay, 24 Dec']] },
  { label: 'Changed in patch 1.0.1', duel: 'No Eviscerate change listed', monk: 'Buff: Herald of Plague hits 3–5 enemies, was 1', sources: [['https://www.dsogaming.com/patches/path-of-exile-2-update-1-0-1-released-full-patch-notes/', 'patch notes, 24 Dec']] },
];

// Character counts read from the poe.ninja softcore trade ladder, which lists level 90 and up.
export const LADDER = {
  title: 'Ladder, 25 Dec',
  total: 124037,
  url: NINJA,
  rows: [
    ['Duelists playing Eviscerate', 22943, 'duel'], ['All Masters at Arms', 28506, 'duel'],
    ['Monks playing Poisonburst', 767, 'monk'], ['All Acolytes of Chayula', 16933, 'monk'],
  ] as [name: string, count: number, build: 'duel' | 'monk'][],
  note: 'Most Acolytes play other skills, so the ascendancy being popular says little about this Monk build. Popular is not the same as strong.',
};

export const LIMITS = [
  'No source for 1.0 scores both builds on boss damage, clear speed or survival in the same way, so this page doesn’t either.',
  'Prices move daily. Compare the two costs with each other, not with today’s market.',
  'The ladder starts at level 90. It says nothing about levelling.',
];

export const SOURCES: [url: string, label: string][] = [
  ['https://pathofexile2.com/community/post/24252', 'Official 1.0.1 patch notes'],
  ['https://outputlag.com/guides/path-of-exile-2-permanent-campaign-buffs-rewards-checklist/', 'Campaign rewards'],
  ['https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/', 'Endgame route'],
  ['https://outputlag.com/guides/path-of-exile-2-how-to-craft-1-0-crafting-guide/', 'Crafting'],
  ['https://www.poe2wiki.net/wiki/Ascension_trials', 'Ascension trials'],
  ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2', 'Previews: Path of Building data'],
  [CURRENCY_SOURCE, 'Previews: currency'],
];

// The Verdict tab: the same facts for every build, so that any two can stand side by side.
// Every fact needs a source for game version 1.0 or later. No invented scores. Leave a fact out when no source has it: the page then says that none was found.
import type { Source } from '../lib/types.ts';
import { CURRENCY_SOURCE } from './currency.ts';

const NINJA = 'https://poe.ninja/poe2/builds/conquerorsofwraeclast';
const PACESTAT: Source = ['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec'];
const KAMI: Source = ['https://kami-labs.fr/en/path-of-exile-2/tier-list-de-poe2-1-0-croisee/', 'Kami Labs, 17 Dec'];
const RAIDRELAY: Source = ['https://raidrelay.com/poe-2-leveling-builds', 'RaidRelay, 24 Dec'];
const PATCH_NOTES: Source = ['https://www.dsogaming.com/patches/path-of-exile-2-update-1-0-1-released-full-patch-notes/', 'Patch notes, 24 Dec'];
const EVISCERATE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/eviscerate-master-at-arms-build/', 'Duelist guide, 16 Dec'];
const POISONBURST: Source = ['https://conquestcapped.com/guides/path-of-exile-2/poisonburst-chayula-build/', 'Monk guide, 16 Dec'];
const POISONBURST_START: Source = ['https://poe2source.com/build-guides/poisonburst-arrow-acolyte-of-chayula', 'Monk guide'];
const ICE_SHOT: Source = ['https://conquestcapped.com/guides/path-of-exile-2/ice-shot-deadeye-build/', 'Ranger guide, 15 Dec'];
const SUNDER_START: Source = ['https://www.poe-vault.com/poe2/druid/shaman/spell-totems-leveling-guide', 'Druid guide, 17 Dec'];
const SUNDER: Source = ['https://www.arpgcentral.com/poeguy-path-of-exile-2-ancestral-warrior-totem-shaman/', 'Write-up of the build, 23 Dec'];

/** Rows of the table, in order. */
export const FACTS = {
  tier: 'Tier, launch lists averaged',
  maxroll: 'Tier at Maxroll',
  difficulty: 'Difficulty',
  start: 'Main skill from',
  unique: 'Must-have unique',
  cheap: 'Starter gear cost',
  costly: 'Endgame gear cost',
  high: 'Level 90+ players who reached 95',
  patch: 'Changed in patch 1.0.1',
} as const;
export type FactId = keyof typeof FACTS;

/** Characters on the poe.ninja softcore trade ladder, which lists level 90 and up. */
type Ladder = { build: [name: string, count: number]; ascendancy?: [name: string, count: number]; url: string };
export type Compared = { facts: Partial<Record<FactId, [value: string, source: Source]>>; ladder?: Ladder };

export const LADDER = { title: 'Ladder, 25 Dec', total: 124037, url: NINJA };

/** By build id. */
export const COMPARE: Record<string, Compared> = {
  duel: {
    facts: {
      tier: ['B', PACESTAT],
      maxroll: ['A', KAMI],
      difficulty: ['Medium', PACESTAT],
      start: ['Level 41', EVISCERATE],
      unique: ['Greentusk: 97% use it', [`${NINJA}?class=Master+at+Arms&skills=Eviscerate`, 'poe.ninja, 25 Dec']],
      cheap: ['About 30 Exalted', EVISCERATE],
      costly: ['About 23 Divine', EVISCERATE],
      high: ['61%', RAIDRELAY],
      patch: ['No Eviscerate change listed', PATCH_NOTES],
    },
    ladder: { build: ['Duelists playing Eviscerate', 22943], ascendancy: ['All Masters at Arms', 28506], url: `${NINJA}?class=Master+at+Arms&skills=Eviscerate` },
  },
  monk: {
    facts: {
      tier: ['S', PACESTAT],
      maxroll: ['S', KAMI],
      difficulty: ['Medium', PACESTAT],
      start: ['Level 1. Slow on bosses until 14', POISONBURST_START],
      unique: ['None', POISONBURST_START],
      cheap: ['About 6 Exalted', POISONBURST],
      costly: ['About 6 Divine', POISONBURST],
      high: ['59%', RAIDRELAY],
      patch: ['Buff: Herald of Plague hits 3–5 enemies, was 1', PATCH_NOTES],
    },
    ladder: { build: ['Monks playing Poisonburst', 767], ascendancy: ['All Acolytes of Chayula', 16933], url: `${NINJA}?class=Acolyte+of+Chayula` },
  },
  ranger: {
    facts: {
      tier: ['S', PACESTAT],
      maxroll: ['A', KAMI],
      difficulty: ['Easy', PACESTAT],
      start: ['Level 14', ICE_SHOT],
      unique: ['None', ICE_SHOT],
      cheap: ['About 32 Exalted', ICE_SHOT],
      costly: ['About 16 Divine, without Headhunter', ICE_SHOT],
      high: ['60%', RAIDRELAY],
      patch: ['Tornado Shot copies chaining projectiles again', PATCH_NOTES],
    },
    // Counted a day earlier than the others; no count of all Deadeyes was found.
    ladder: { build: ['Deadeyes playing Ice Shot (24 Dec)', 4975], url: RAIDRELAY[0] },
  },
  druid: {
    facts: {
      maxroll: ['Build not rated. Shaman: A for a league start', ['https://maxroll.gg/poe2/tierlists/league-starter-ascendancy-tier-list', 'Maxroll, 21 Dec']],
      difficulty: ['Beginner', SUNDER],
      start: ['Level 52. Plant and storm spells before that', SUNDER_START],
      unique: ['None', SUNDER],
      patch: ['Only a Spell Totem bug fix', PATCH_NOTES],
    },
    ladder: { build: ['Shamans playing Sunder', 659], ascendancy: ['All Shamans', 2139], url: `${NINJA}?class=Shaman` },
  },
};

export const LIMITS = [
  'No source for 1.0 scores these builds on boss damage, clear speed or survival in the same way, so this page doesn’t either.',
  'Popular is not the same as strong.',
  'Prices move daily. Compare the costs with each other, not with today’s market.',
  'The ladder starts at level 90. It says nothing about levelling.',
];

export const SOURCES: Source[] = [
  ['https://pathofexile2.com/community/post/24252', 'Official 1.0.1 patch notes'],
  ['https://outputlag.com/guides/path-of-exile-2-permanent-campaign-buffs-rewards-checklist/', 'Campaign rewards'],
  ['https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/', 'Endgame route'],
  ['https://outputlag.com/guides/path-of-exile-2-how-to-craft-1-0-crafting-guide/', 'Crafting'],
  ['https://www.poe2wiki.net/wiki/Ascension_trials', 'Ascension trials'],
  ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2', 'Previews: Path of Building data'],
  [CURRENCY_SOURCE, 'Previews: currency'],
];

// Everything to do in one area, gathered from the checklist, the free gems, the boss list and activities.ts.
import AREAS from '../data/areas.json' with { type: 'json' };
import { ACTIVITIES, ENDGAME_AREAS, LINKS } from '../data/activities.ts';
import { ACTS } from '../data/campaign.ts';
import { HOW, HOW_SOURCES } from '../data/how.ts';
import { FREE_GEMS, REMNANT_DATA, REMNANT_LIST, REMNANTS, ROUTE, TASKS } from '../data/where.ts';
import type { ActId, Activity, Source } from './types.ts';
import { gemName } from './where.ts';

/** level 0 is a town, and undefined in maps. */
export type Area = { name: string; act: ActId; level?: number; bosses: string[]; side: boolean };

const AREA_DATA: Source = ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/WorldAreas.lua', 'Path of Building data'];
const slug = (text: string) => text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-');
export const areaHref = (name: string) => `/areas/${slug(name)}`;
export const bossId = (name: string) => `b-${slug(name)}`;

/** In the game files, but no 1.0 source shows a way in (poexile.com/campaign, 24 Dec). */
const NO_WAY_IN = ['Root Hollow', 'Library of Kamasa', 'Brinerot Cove', 'Isle of Decay'];

/** Areas in the order you reach them. One without a stop on the route follows its act's town or level. */
export const AREA_LIST: Area[] = (() => {
  const campaign = (AREAS as [number, number, string, string[]][]).filter(([, , name]) => !NO_WAY_IN.includes(name)).map(([act, level, name, bosses]) => {
    const id = `act${act}` as ActId;
    const stops = ROUTE[id]?.stops ?? [];
    const at = stops.findIndex(({ area }) => area === name);
    return { name, act: id, level, bosses, side: Boolean(stops[at]?.side), at: level === 0 ? -1 : at < 0 ? stops.length : at };
  });
  const maps = ENDGAME_AREAS.map((name, at) => ({ name, act: 'maps' as ActId, level: name === 'Ziggurat Refuge' ? 0 : undefined, bosses: [], side: false, at }));
  const order = ACTS.map(({ id }) => id);
  return [...campaign, ...maps].sort((a, b) => order.indexOf(a.act) - order.indexOf(b.act) || a.at - b.at).map(({ at: _, ...area }) => area);
})();
export const areaBySlug = (id: string) => AREA_LIST.find(({ name }) => slug(name) === id);

const withExtra = (id: string, source: Source) => (HOW_SOURCES[id] ? [source, HOW_SOURCES[id]] : [source]);

/** "The Crowbell (Hunting Grounds)" needs no area on the page of that area. */
const shortName = (task: string, area: string) => task.replace(/ \(([^)]+)\)$/, (all, inside) => (area.includes(inside) ? '' : all));

/** What the rest of the site already knows about an area: checklist items, free gems and bosses. */
export function builtIn(name: string): Activity[] {
  const area = AREA_LIST.find((a) => a.name === name)!;
  const tasks: Activity[] = ACTS.flatMap(({ items }) => items).filter(([id]) => TASKS[id]?.area === name).map(([id, task, reward]) => (
    { id, area: name, name: shortName(task, name), kind: 'quest', steps: HOW[id] ?? [TASKS[id].text], get: reward, sources: withExtra(id, TASKS[id].source) }));
  const gems: Activity[] = (FREE_GEMS[area.act] ?? []).filter((gem) => gem.area === name).map((gem) => (
    { id: gem.id, area: name, name: gem.text.split(/[.,]/)[0], kind: 'gem', ...(gem.story && { story: true }), steps: HOW[gem.id] ?? [gem.text], get: gemName(gem), sources: withExtra(gem.id, gem.source) }));
  // "The Devourer" is already covered by the free gem "Kill the Devourer".
  const told = [...tasks, ...gems].map((item) => `${item.name} ${item.steps.join(' ')}`.toLowerCase()).join(' ');
  const bosses: Activity[] = area.bosses.filter((boss) => !told.includes(boss.toLowerCase().replace(/^the /, '').replace(/,.*/, ''))).map((boss) => (
    { id: bossId(boss), area: name, name: boss, kind: 'boss', steps: ['Kill it.'], sources: [AREA_DATA] }));
  const remnant: Activity[] = name in REMNANTS ? [{
    id: `x-remnant-${slug(name)}`, area: name, name: 'Verisium Remnant', kind: 'event', spot: 'An old stone with runes.',
    steps: ['Click the stone and pick runes. Each choice changes the fight and its reward.', 'Kill the monsters that appear.', 'Take your reward.'],
    get: `${REMNANTS[name]}, on top of the reward you picked`, reward: 'fixed', repeat: 'once', worth: { yes: true, why: 'a guaranteed extra the first time.' }, sources: [REMNANT_LIST, REMNANT_DATA[area.act]!],
  }] : [];
  return [...tasks, ...gems, ...bosses, ...remnant];
}

/** Everything to do in an area. An entry in activities.ts replaces a built-in one with the same id and keeps its place in the file. */
export function activitiesOf(name: string): Activity[] {
  const own = (Object.values(ACTIVITIES).flat() as Activity[]).filter((item) => item.area === name);
  const replaced = new Set(own.map(({ id }) => id));
  return [...builtIn(name).filter(({ id }) => !replaced.has(id)), ...own];
}

/** Permanent rewards first, then what is worth the time, then the rest. */
export function grouped(items: Activity[]): [title: string, items: Activity[]][] {
  const must = items.filter(({ kind, story }) => kind === 'quest' || story);
  const worth = items.filter(({ kind, story, worth }) => kind !== 'quest' && !story && (worth?.yes || (kind === 'gem' && !worth)));
  const rest = items.filter((item) => !must.includes(item) && !worth.includes(item));
  return ([['Must do', must], ['Worth it', worth], ['Also here, to finish it 100%', rest]] as [string, Activity[]][]).filter(([, list]) => list.length > 0);
}

/** Areas one step away, in the order you reach them. */
export function neighbours(name: string): Area[] {
  const near = new Set(LINKS.flatMap(([from, ...to]) => (from === name ? to : to.includes(name) ? [from] : [])));
  return AREA_LIST.filter((area) => near.has(area.name));
}

// Lower case, no apostrophes: "jiquanis" finds "Jiquani’s".
const plain = (text: string) => text.toLowerCase().replace(/['’]/g, '');

/** True when every typed word appears somewhere in the activity. */
export function matches(item: Activity, query: string): boolean {
  const text = plain([item.area, item.name, item.kind, item.secret ? 'secret hidden' : '', item.spot, item.get, ...item.steps].join(' '));
  return plain(query).split(/\s+/).every((word) => text.includes(word));
}

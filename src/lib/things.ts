// Cards for the areas, people and quest items that texts mention, so every name can explain itself.
import { ACTS } from '../data/campaign.ts';
import { THINGS } from '../data/how.ts';
import { LOOK, ROUTE, VENDORS } from '../data/where.ts';
import { AREA_LIST, areaHref } from './areas.ts';
import { finder } from './previews.ts';
import type { PreviewCard } from './types.ts';

// The finder looks for straight apostrophes.
const straight = (name: string) => name.replaceAll('’', "'");
const cards = new Map<string, PreviewCard>();

for (const { name, act, level, side } of AREA_LIST) {
  const how = ROUTE[act]?.stops.find(({ area }) => area === name)?.how;
  cards.set(straight(name), {
    kind: 'area', name, type: `${ACTS.find(({ id }) => id === act)!.name} · ${level === 0 ? 'town' : `${side ? 'side area, ' : ''}level ${level ?? '65+'}`}`,
    facts: [...(how ? [['How to get there', how] as [string, string]] : []), ...(LOOK[name] ? [['Look for', LOOK[name]] as [string, string]] : [])],
    href: areaHref(name),
  });
}
// A person can stand in several towns, one line each.
for (const { id, hub } of ACTS) for (const { what, at, text, build } of VENDORS[id] ?? []) {
  const name = straight(what.replace(/ \(.*\)$/, ''));
  if (build || name.includes(' and ') || cards.has(name) && cards.get(name)!.kind !== 'person') continue;
  const card = cards.get(name) ?? { kind: 'person', name: what, type: 'Person', facts: [] };
  card.facts!.push([hub, [at?.[0], text].flat().filter(Boolean).join(' ')]);
  cards.set(name, card);
}
for (const [name, { what, get, use, area }] of Object.entries(THINGS)) {
  cards.set(straight(name), { kind: 'thing', name, type: what, facts: [['Get it', get], ...(use ? [['Use it', use] as [string, string]] : [])], href: area && areaHref(area) });
}

export const THING_CARDS: Record<string, PreviewCard> = Object.fromEntries(cards);
export const thingFinder = finder(Object.fromEntries([...cards.keys()].map((name) => [name, name])));

// Finding secrets by zone, landmark or reward.
import AREAS from '../data/areas.json' with { type: 'json' };
import type { Secret } from './types.ts';

const ORDER = new Map((AREAS as [number, number, string, string[]][]).map(([, level, name], i) => [name, { level, i }]));

/** Anchor of an area on the Secrets page. */
export const areaId = (area: string) => area.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-');
export const areaLevel = (area: string) => ORDER.get(area)?.level;

// Lower case, no apostrophes: "Jiquanis" finds "Jiquani’s".
const plain = (text: string) => text.toLowerCase().replace(/['’]/g, '');

/** True when every typed word appears somewhere in the secret. */
export function matches(secret: Secret, query: string): boolean {
  const text = plain([secret.area, secret.name, secret.kind, secret.spot, secret.get, ...secret.steps].join(' '));
  return plain(query).split(/\s+/).every((word) => text.includes(word));
}

/** Secrets grouped by area, in the order you reach the areas. Areas without a level keep their own order, at the end. */
export function byArea(secrets: Secret[]): [area: string, secrets: Secret[]][] {
  const groups = new Map<string, Secret[]>();
  for (const secret of secrets) groups.set(secret.area, [...(groups.get(secret.area) ?? []), secret]);
  const at = (area: string) => ORDER.get(area)?.i ?? AREAS.length;
  return [...groups].sort(([a], [b]) => at(a) - at(b));
}

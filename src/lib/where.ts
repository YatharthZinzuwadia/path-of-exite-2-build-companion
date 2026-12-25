// Works out where an uncut gem comes from.
import AREAS from '../data/areas.json' with { type: 'json' };
import { FREE_GEMS, GEM_DROPS, ITEMS, SKILL_AREAS, SUPPORT_AREAS } from '../data/where.ts';
import type { ActId, Advice, FreeGem, PreviewCard, Where } from './types.ts';

const KIND = { skill: 'Uncut Skill Gem', spirit: 'Uncut Spirit Gem', support: 'Uncut Support Gem' };
export const gemName = ({ kind, level }: Pick<FreeGem, 'kind' | 'level'>) => `${KIND[kind]}${level ? ` (level ${level})` : ''}`;

/** Where the thing on a preview card comes from. supportLevel is the uncut gem level a support needs. */
export function whereOf(card: PreviewCard, supportLevel = 0): Where | undefined {
  if (ITEMS[card.name]) return ITEMS[card.name];
  // Gems without a colour come from an ascendancy or an item, not from an uncut gem.
  const isGem = card.kind === 'gem' ? Boolean(card.color) : card.kind === 'support' && !card.lineage;
  const level = card.kind === 'support' ? supportLevel : card.tier ?? 0;
  if (!isGem || !level) return undefined;

  const kind = card.kind === 'support' ? 'support' : card.tags?.split(', ').includes('Persistent') ? 'spirit' : 'skill';
  const areaLevel = (kind === 'support' ? SUPPORT_AREAS : SKILL_AREAS)[level - 1];
  // areas.json is in level order within each act. Towns have level 0.
  const first = (AREAS as [number, number, string, string[]][]).find(([, at]) => at >= areaLevel);
  // A free gem of a higher level can be cut into a lower one.
  const free = Object.values(FREE_GEMS).flat().find((gem) => gem.kind === kind && (gem.level ?? 0) >= level);
  if (!first) return undefined;
  const drops = `${gemName({ kind, level })} drops from ${first[2]} (Act ${first[0]}, area level ${first[1]}) onwards.`;
  return { text: free ? `${drops} Free one in ${free.area}: ${free.text}` : drops, source: GEM_DROPS };
}

/** The orders of an act plus those of earlier acts, unless a later row for the same thing replaces them.
 * Maps start fresh: campaign orders are wrong for endgame gear. */
export function upTo(acts: ActId[], act: ActId, table: Partial<Record<ActId, Advice[]>>): Advice[] {
  if (act === 'maps') return table.maps ?? [];
  const rows = new Map<string, Advice>();
  for (const id of acts.slice(0, acts.indexOf(act) + 1)) for (const row of table[id] ?? []) rows.set(`${row.build ?? ''}|${row.what}`, row);
  return [...rows.values()];
}

/** The rows one guide shows, in order. Its own row takes the place of the general row with the same name. */
export function rowsFor(rows: Advice[], buildId: string): Advice[] {
  const own = new Map(rows.filter((row) => row.build === buildId).map((row) => [row.what, row]));
  const general = new Set(rows.filter((row) => !row.build).map((row) => row.what));
  return rows.flatMap((row) => {
    if (!row.build) return [own.get(row.what) ?? row];
    // Already shown where the general row stood.
    return row.build === buildId && !general.has(row.what) ? [row] : [];
  });
}

// What newer builds do with spares, orbs, gems and quest rewards: one file per build, by build id.
// The first three builds have these rows inside loot.ts, where.ts and farming.ts. Both show the same way.
import type { ActId, Advice, BuildExtras } from '../../lib/types.ts';
import { ranger } from './ranger.ts';

export const EXTRAS: Record<string, BuildExtras> = { ranger };

type Table = 'spare' | 'remnants' | 'unlocks' | 'bases' | 'missing' | 'orbs';
const tag = (id: string, rows: Omit<Advice, 'build'>[] = []): Advice[] => rows.map((row) => ({ ...row, build: id }));

/** Adds every build's own rows to a table of orders by act. */
export function withExtras(name: Table, table: Partial<Record<ActId, Advice[]>>, extras = EXTRAS): Partial<Record<ActId, Advice[]>> {
  const all = { ...table };
  for (const [id, own] of Object.entries(extras)) {
    for (const [act, rows] of Object.entries(own[name] ?? {}) as [ActId, Omit<Advice, 'build'>[]][]) all[act] = [...(all[act] ?? []), ...tag(id, rows)];
  }
  return all;
}

/** The same for one list, such as the items to keep or a farming phase. Own rows come first. */
export const withOwn = (rows: Advice[], pick: (own: BuildExtras) => Omit<Advice, 'build'>[] | undefined, extras = EXTRAS): Advice[] =>
  [...Object.entries(extras).flatMap(([id, own]) => tag(id, pick(own))), ...rows];

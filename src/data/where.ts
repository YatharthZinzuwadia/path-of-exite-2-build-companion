// Where to find what the guides ask for. Every entry needs a source for game version 1.0 or later.
// A name or id without an entry is not verified yet, so the pages show nothing for it.
import type { Where } from '../lib/types.ts';

/** Uniques, lineage supports, orbs and other materials, by the name on their preview card. */
export const ITEMS: Record<string, Where> = {};

/** Campaign checklist items, by their saved id. */
export const TASKS: Record<string, Where> = {};

/** Uncut gems: what gives each kind. */
export const GEMS: Partial<Record<'skill' | 'spirit' | 'support', Where>> = {};

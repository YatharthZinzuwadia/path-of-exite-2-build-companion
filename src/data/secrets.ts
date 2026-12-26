import type { ActId, Secret } from '../lib/types.ts';

// Hidden places and things per area, the same for every class. Ids are saved ticks: never rename them.
// Areas must be spelled as in areas.json. Maps have no list there, so any name works.
export const SECRETS: Partial<Record<ActId, Secret[]>> = {
  act1: [],
};

/** Areas that were searched without finding a secret, so an empty zone isn't mistaken for a missing one. */
export const NOTHING_FOUND: Partial<Record<ActId, string[]>> = {};

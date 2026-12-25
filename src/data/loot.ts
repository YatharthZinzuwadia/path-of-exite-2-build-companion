// What to do with everything you pick up: spares, missing items, orbs, and what to sell, salvage or keep.
// One order per situation, never a choice. Every row needs a source for game version 1.0 or later.
import type { ActId, Advice } from '../lib/types.ts';

/** Advice per act. {main} becomes the build's main skill, {gems} its gems in the order to raise them. */
export const SPARE: Partial<Record<ActId, Advice[]>> = {};
export const MISSING: Partial<Record<ActId, Advice[]>> = {};

/** How to use each orb. */
export const ORBS: Advice[] = [];

/** What to do with each kind of loot. */
export const SORT: Advice[] = [];

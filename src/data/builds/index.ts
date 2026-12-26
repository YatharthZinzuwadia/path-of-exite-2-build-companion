import type { Build, BuildSummary } from '../../lib/types.ts';
import { duel } from './duel.ts';
import { monk } from './monk.ts';
import { druid } from './druid.ts';
import { ranger } from './ranger.ts';

/** Every build guide, in display order. Add new ones here. */
export const BUILDS: Build[] = [duel, monk, druid, ranger];

export const BUILD_SUMMARIES: BuildSummary[] = BUILDS.map(({ id, slug, name, cls, ascendancy, pick, color }) => ({ id, slug, name, cls, ascendancy, pick, color }));
export const buildBySlug = (slug: string) => BUILDS.find((b) => b.slug === slug);
export const buildTitle = (b: BuildSummary) => `${b.name} ${b.ascendancy}`;

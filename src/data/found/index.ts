// The Found it tab: one list per build, by build id. Every kind in items.json needs an answer (npm run check).
import type { ItemPlan } from '../../lib/types.ts';
import { DRUID } from './druid.ts';
import { DUEL } from './duel.ts';
import { MONK } from './monk.ts';
import { RANGER } from './ranger.ts';

export const ITEM_PLANS: Record<string, ItemPlan[]> = { duel: DUEL, monk: MONK, druid: DRUID, ranger: RANGER };

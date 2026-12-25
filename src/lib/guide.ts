// Questions about a build or the campaign at a given level.
import { ACTS } from '../data/campaign.ts';
import type { Build, Stage } from './types.ts';

export const MAX_LEVEL = 100;
/** Ascendancy skills are hidden on the Now tab until the first trial is realistic. */
const FIRST_ASCENDANCY = 22;

export const clampLevel = (level: number) => Math.max(1, Math.min(MAX_LEVEL, Math.round(level) || 1));

export const stageAt = (build: Build, level: number): Stage =>
  build.stages.find((s) => level >= s.from && level <= s.to) ?? build.stages[0];

export const actIndex = (level: number) => ACTS.findIndex((a) => level >= a.lv[0] && level <= a.lv[1]);

/** Level at which a skill first appears within a stage. */
export const unlockOf = (build: Build, skill: string, stage: Stage) => Math.max(build.skills[skill].lv, stage.from);

/** Gems of the current stage that are already unlocked. */
export function loadoutNow(build: Build, level: number) {
  return build.loadout[stageAt(build, level).id].filter(({ s }) => {
    const skill = build.skills[s];
    return skill.lv <= level && (skill.role !== 'Ascendancy' || level >= FIRST_ASCENDANCY);
  });
}

/** The next level that unlocks a skill not used in an earlier stage, with those skills. */
export function nextUnlock(build: Build, level: number): { level: number; skills: string[] } | null {
  const found = new Map<string, number>();
  for (const stage of build.stages) {
    const earlier = build.stages.filter((p) => p.from < stage.from);
    for (const { s } of build.loadout[stage.id]) {
      const at = unlockOf(build, s, stage);
      const seenBefore = earlier.some((p) => build.loadout[p.id].some((x) => x.s === s));
      if (at > level && build.skills[s].lv > 0 && !seenBefore && !found.has(s)) found.set(s, at);
    }
  }
  if (!found.size) return null;
  const next = Math.min(...found.values());
  return { level: next, skills: [...found].filter(([, at]) => at === next).map(([name]) => name) };
}

// Questions about a build or the campaign at a given level.
import { ACTS, ASCEND_BY } from '../data/campaign.ts';
import type { Build, Stage } from './types.ts';

export const MAX_LEVEL = 100;
/** Saved id of one row of a build's ascendancy order. */
export const ascendancyCheck = (build: Build, row: number) => `asc-${build.id}-${row}`;

export const clampLevel = (level: number) => Math.max(1, Math.min(MAX_LEVEL, Math.round(level) || 1));

export const stageAt = (build: Build, level: number): Stage =>
  build.stages.find((s) => level >= s.from && level <= s.to) ?? build.stages[0];

export const actIndex = (level: number) => ACTS.findIndex((a) => level >= a.lv[0] && level <= a.lv[1]);

/** Level at which a skill first appears within a stage. */
export const unlockOf = (build: Build, skill: string, stage: Stage) => Math.max(build.skills[skill].lv, stage.from);

/**
 * What a skill still needs before you can use it, or null once you have it. Skills with lv 0 come from
 * the ascendancy row that names them, which counts as done when ticked or when its level is reached.
 */
export function lockOf(build: Build, name: string, level: number, checks: Record<string, 1>): string | null {
  const skill = build.skills[name];
  if (skill.lv) return skill.lv > level ? `lv ${skill.lv}` : null;
  const row = build.asc.findIndex(([, , take, why]) => take.endsWith(name) || why.includes(`Grants ${name}`));
  const have = row < 0 || ascendancyCheck(build, row) in checks || level >= ASCEND_BY[row];
  return have ? null : `${build.asc[row][0]} Ascendancy`;
}

/** Lock note for a rotation button: the first skill it names that you don't have yet. */
export function buttonLock(build: Build, button: string, level: number, checks: Record<string, 1>): string | null {
  for (const name of Object.keys(build.skills)) {
    const lock = button.includes(build.shortNames?.[name] ?? name) && lockOf(build, name, level, checks);
    if (lock) return lock;
  }
  return null;
}

/** Gems of the current stage that level allows. Ascendancy skills appear once you have them. */
export function loadoutNow(build: Build, level: number, checks: Record<string, 1>) {
  return build.loadout[stageAt(build, level).id].filter(({ s }) =>
    build.skills[s].lv <= level && (build.skills[s].role !== 'Ascendancy' || !lockOf(build, s, level, checks)));
}

/** The next level that adds a skill not used in an earlier stage (as a gem or in a gem's tip), with those skills. */
export function nextUnlock(build: Build, level: number): { level: number; skills: string[] } | null {
  const found = new Map<string, number>();
  for (const stage of build.stages) {
    const earlier = build.stages.filter((p) => p.from < stage.from);
    for (const { s } of build.loadout[stage.id]) {
      const at = unlockOf(build, s, stage);
      const seenBefore = earlier.some((p) => build.loadout[p.id].some((x) => x.s === s || x.tip?.includes(s)));
      if (at > level && build.skills[s].lv > 0 && !seenBefore && !found.has(s)) found.set(s, at);
    }
  }
  if (!found.size) return null;
  const next = Math.min(...found.values());
  return { level: next, skills: [...found].filter(([, at]) => at === next).map(([name]) => name) };
}

/** Puts the build's own gems into general advice: {main} is its main skill, {gems} the gems to raise, in order. */
export function fillAdvice(text: string, build: Build, level: number, checks: Record<string, 1>): string {
  // The loadout lists the most important gem first. Ascendancy skills have no uncut gem.
  const gems = loadoutNow(build, level, checks).map(({ s }) => s).filter((name) => build.skills[name].t > 0);
  return text.replace('{main}', gems[0]).replace('{gems}', gems.join(' → '));
}

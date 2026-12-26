'use client';
// Campaign checklist, used by every build and by the page for any class.
import { ACTS } from '@/data/campaign';
import { ANY_CHARACTER } from '@/lib/progress';
import { setCheck, useCharacter } from '@/lib/progress-store';
import type { ActId } from '@/lib/types';
import { Milestones } from './tabs/now';
import { Check, RewardMeters } from './ui';
import { RouteMap, TaskLine } from './where';

type ActsProps = {
  checks: Record<string, 1>;
  toggle: (id: string, on: boolean) => void;
  /** Index of the act to highlight. */
  current?: number;
  milestones?: Record<ActId, string[]>;
  /** Shows which quest rewards this build takes. */
  buildId?: string;
};

export function Acts({ checks, toggle, current, milestones, buildId }: ActsProps) {
  return (
    <>
      <RewardMeters checks={checks} buildId={buildId} />
      <p className="muted">Level ranges are approximate. Skipped one? You can normally go back by waypoint, but it’s quicker to grab it on the way. To spend a weapon set point on a node both sets use, allocate it in Set I and again in Set II.</p>
      <div className="grid">
        {ACTS.map((act, i) => (
          <div className={`card ${i === current ? 'hot' : ''}`} key={act.id}>
            <header><h2>{act.name}</h2><span className="muted">lv {act.lv[0]}–{act.lv[1]}</span></header>
            <p className="muted before">{act.hub} · Boss: {act.boss}</p>
            <ul className="todo">
              {act.items.map(([id, task, reward]) => <Check key={id} id={id} checks={checks} toggle={toggle} more={<TaskLine id={id} buildId={buildId} />}>{task}<small>{reward}</small></Check>)}
            </ul>
            <RouteMap act={act.id} open={i === current} />
            {milestones && <Milestones lines={milestones[act.id]} />}
          </div>
        ))}
      </div>
    </>
  );
}

/** The same checklist for a character without a build guide. */
export function AnyClassActs() {
  const { checks } = useCharacter(ANY_CHARACTER);
  return <Acts checks={checks} toggle={(id, on) => setCheck(ANY_CHARACTER, id, on)} />;
}

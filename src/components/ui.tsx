'use client';
// Small pieces used by several tabs.
import { Fragment, type ReactNode } from 'react';
import { ACTS } from '@/data/campaign';
import { PICKS } from '@/data/where';
import { buttonLock } from '@/lib/guide';
import type { Note, Reward, Source, Step, WeaponSet } from '@/lib/types';
import { useBuild } from './build-context';
import { Named } from './preview';

/** One checklist row. `id` is the saved id. */
export function Check({ id, checks, toggle, more, children }: { id: string; /** Shown under the row, outside the part that ticks it. */ more?: ReactNode; checks: Record<string, 1>; toggle: (id: string, on: boolean) => void; children: ReactNode }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={id in checks} onChange={(e) => toggle(id, e.target.checked)} />
        <span>{children}</span>
      </label>
      {more && <div className="more">{more}</div>}
    </li>
  );
}

/** A rotation as a row of key caps. A button you can't use yet is dimmed and says why. */
export function Sequence({ steps }: { steps: Step[] }) {
  const { build, level, checks } = useBuild();
  return (
    <div className="seq">
      {steps.map(([button, hint], i) => {
        const lock = buttonLock(build, button, level, checks);
        const note = lock ?? hint;
        return (
          <Fragment key={i}>
            {i > 0 && <span className="arrow">→</span>}
            <span className={`key ${lock ? 'locked' : ''}`}><Named>{button}</Named>{note && <small>{note}</small>}</span>
          </Fragment>
        );
      })}
    </div>
  );
}

/** Steps to follow, closed until tapped so that lists stay easy to scan. */
export function HowTo({ steps, open }: { steps: string[]; open?: boolean }) {
  return (
    <details className="how" open={open}>
      <summary>How, in {steps.length} steps</summary>
      <Steps steps={steps} />
    </details>
  );
}

export const Steps = ({ steps }: { steps: string[] }) => <ol className="steps">{steps.map((step) => <li key={step}><Named>{step}</Named></li>)}</ol>;

export const SourceLink = ({ source: [url, label] }: { source: Source }) => <a href={url} target="_blank" rel="noopener">{label}</a>;

/** A side note with the page it rests on. Renders nothing without a note. */
export function SideNote({ note }: { note?: Note }) {
  return note ? <p className="note"><Named>{note.text}</Named> <SourceLink source={note.source} /></p> : null;
}

/** One line of source links under a tab. */
export function SourceLine({ sources }: { sources: Source[] }) {
  return (
    <p className="muted small">
      Sources: {sources.map((source, i) => <Fragment key={source[0]}>{i > 0 && ' · '}<SourceLink source={source} /></Fragment>)}
    </p>
  );
}

export function SetBadge({ set }: { set?: WeaponSet }) {
  return set ? <span className={`badge ${set}`}>Set {set}</span> : null;
}

/** Stage switcher for the Skills, Gear and Fight tabs. */
export function StagePicker({ tab }: { tab: 'skills' | 'gear' | 'fight' }) {
  const { build, stageOf, pickStage } = useBuild();
  return (
    <span className="seg" role="group" aria-label="Stage of the build">
      {build.stages.map((s) => (
        <button key={s.id} aria-pressed={s.id === stageOf(tab)} onClick={() => pickStage(tab, s.id)}>
          {s.name} · {s.from}{s.to < 100 ? `–${s.to}` : '+'}
        </button>
      ))}
    </span>
  );
}

/** Rewards of the checklist items, plus what the build picks where a quest offers a choice. */
const sum = (checks: Record<string, 1>, kind: keyof Reward, buildId = '', all = false) =>
  ACTS.flatMap((a) => a.items).reduce((total, [id, , , reward]) => total + (all || id in checks ? (reward[kind] ?? 0) + (PICKS[buildId]?.of[id]?.[1]?.[kind] ?? 0) : 0), 0);

/** Permanent rewards collected so far, out of everything on the checklist. */
export function RewardMeters({ checks, buildId }: { checks: Record<string, 1>; buildId?: string }) {
  const meters = [['Weapon set points', 'wp', ''], ['Spirit', 'sp', ''], ['Cold res', 'cold', '%'], ['Lightning res', 'light', '%'], ['Fire res', 'fire', '%']] as const;
  return (
    <div className="meters">
      {meters.map(([label, kind, unit]) => {
        const value = sum(checks, kind, buildId);
        const max = sum(checks, kind, buildId, true);
        return (
          <div className="card meter" key={kind}>
            <span className="muted">{label}</span>
            <b>{value}{unit} <small className="muted">/ {max}{unit}</small></b>
            <div className="track"><i style={{ width: `${(value / max) * 100}%` }} /></div>
          </div>
        );
      })}
    </div>
  );
}

'use client';
// Where to find things, and what to do with them.
import AREAS from '@/data/areas.json';
import Link from 'next/link';
import { ACTS } from '@/data/campaign';
import { MISSING, SPARE } from '@/data/loot';
import { CUTS, FREE_GEMS, LOOK, LOOK_SOURCE, PICKS, ROUTE, TASKS, VENDORS } from '@/data/where';
import { SECRETS } from '@/data/secrets';
import { SUP } from '@/data/supports';
import { isReady } from '@/lib/guide';
import type { ActId, Advice, FreeGem, Where } from '@/lib/types';
import { areaId } from '@/lib/secrets';
import { gemName, rowsFor, whereOf } from '@/lib/where';
import { useBuild } from './build-context';
import { Named } from './preview';
import { Check, SourceLink } from './ui';

/** Level and bosses of each campaign area. */
const LEVELS = new Map((AREAS as [number, number, string, string[]][]).map(([, level, name, bosses]) => [name, { level, bosses }]));

/** One line that says where something is. */
export function WhereLine({ where }: { where?: Where }) {
  return where ? (
    <span className="where">
      <b>{where.area ?? 'Where'}:</b> {where.text} {where.map && <><SourceLink source={where.map} /> · </>}<SourceLink source={where.source} />
    </span>
  ) : null;
}

/** Where a checklist item is, and which reward the build takes there. */
export function TaskLine({ id, buildId }: { id: string; buildId?: string }) {
  const picks = buildId ? PICKS[buildId] : undefined;
  return (
    <>
      <WhereLine where={TASKS[id]} />
      {picks?.of[id] && <span className="where"><b>Pick:</b> {picks.of[id][0]}. <SourceLink source={picks.of[id][2] ?? picks.source} /></span>}
    </>
  );
}

/** The same line for a gem or item by name. */
export function WhereFor({ name }: { name: string }) {
  const card = useBuild().previews?.cards[name];
  return card ? <WhereLine where={whereOf(card, SUP[name])} /> : null;
}

/** Orders for one situation each, for example "Spare uncut gem: use it on Eviscerate". */
export function AdviceList({ rows }: { rows: Advice[] }) {
  const { build } = useBuild();
  const fill = (text: string) => <Named currency>{text}</Named>;
  return (
    <dl className="advice">
      {rowsFor(rows, build.id).map(({ what, act, text, source }) => (
        <div key={what}>
          <dt><Named currency>{what}</Named></dt>
          <dd>
            {act && <b className="act">{act} </b>}
            {typeof text === 'string' ? fill(text) : <ol>{text.map((step) => <li key={step}>{fill(step)}</li>)}</ol>} <SourceLink source={source} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

type Ticks = { checks: Record<string, 1>; toggle: (id: string, on: boolean) => void };

/** Free uncut gems as a checklist. */
function FreeGemList({ gems, checks, toggle }: Ticks & { gems: FreeGem[] }) {
  return <ul className="todo">{gems.map((gem) => <Check key={gem.id} id={gem.id} checks={checks} toggle={toggle}>{gemName(gem)}<WhereLine where={gem} /></Check>)}</ul>;
}

/** What to cut, free gems, spares and missing items for one act. The Now tab passes `now`: only open gems you are strong enough for. */
export function ActAdvice({ act, now }: { act: ActId; now?: boolean }) {
  const { build, level, checks, toggle } = useBuild();
  const cuts = CUTS[build.id]?.[act] ?? [];
  const gems = (FREE_GEMS[act] ?? []).filter(({ id, area }) => !now || (!(id in checks) && LEVELS.get(area)!.level <= level + 2));
  const { name, lv } = ACTS.find(({ id }) => id === act)!;
  // General orders can be wrong for a guide that isn't written this far.
  const ready = isReady(build, lv[0]);
  const spare = ready ? SPARE[act] ?? [] : [];
  const missing = ready ? MISSING[act] ?? [] : [];
  return (
    <>
      {cuts.length > 0 && <div className="card"><header><h2>What to cut your gems into · {name}</h2></header><ol className="steps">{cuts.map((line) => <li key={line}><Named>{line}</Named></li>)}</ol></div>}
      {spare.length > 0 && <div className="card"><header><h2>Spare items? Do this</h2></header><AdviceList rows={spare} /></div>}
      {missing.length > 0 && <div className="card"><header><h2>Missing something? Do this</h2></header><AdviceList rows={missing} /></div>}
      {gems.length > 0 && <div className="card"><header><h2>Free gems · {name}</h2></header><FreeGemList gems={gems} checks={checks} toggle={toggle} /></div>}
    </>
  );
}

/** Who sells and does what in the act's town. */
export function Vendors({ act }: { act: ActId }) {
  const rows = VENDORS[act] ?? [];
  const town = ACTS.find(({ id }) => id === act)!.hub;
  return rows.length > 0 && <div className="card"><header><h2>Who to visit · {town}</h2></header><AdviceList rows={rows} /></div>;
}

/** The act as a line of stops: how to get to each area, its level, and what to pick up there. Side areas branch off. */
export function RouteMap({ act, open }: { act: ActId; open?: boolean }) {
  const route = ROUTE[act];
  if (!route) return null;
  const tasks = ACTS.find(({ id }) => id === act)!.items;
  return (
    <details className="order" open={open}>
      <summary>Route map</summary>
      <ol className="route">
        {route.stops.map(({ area, side, wp, how }) => {
          const { level, bosses } = LEVELS.get(area)!;
          const get = [...tasks.filter(([id]) => TASKS[id]?.area === area).map(([, , reward]) => reward), ...(FREE_GEMS[act] ?? []).filter((gem) => gem.area === area).map(gemName)];
          const secrets = (SECRETS[act] ?? []).filter((secret) => secret.area === area).length;
          return (
            <li key={area} className={side ? 'side' : undefined}>
              <b>{area}</b> <span className="muted">level {level}{wp && ' · waypoint'}</span>
              <div>{how}</div>
              {LOOK[area] && <div><b>Look for:</b> {LOOK[area]}</div>}
              {bosses.length > 0 && <div className="muted">Boss: {bosses.join(', ')}</div>}
              {get.length > 0 && <div className="get">Get: {get.join(' · ')}</div>}
              {secrets > 0 && <Link href={`/secrets#${areaId(area)}`}>{secrets} {secrets > 1 ? 'secrets' : 'secret'} here</Link>}
            </li>
          );
        })}
      </ol>
      <p className="muted">Area layouts are random, so go by the landmarks. <SourceLink source={route.source} />{route.stops.some(({ area }) => LOOK[area]) && <> · <SourceLink source={LOOK_SOURCE} /></>}</p>
    </details>
  );
}

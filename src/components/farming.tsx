'use client';
// Where to farm: the order for an act, and one place for each thing you may need.
import Link from 'next/link';
import { FARMING } from '@/data/farming';
import { areaHref } from '@/lib/areas';
import { rowsFor } from '@/lib/where';
import type { ActId, Advice, BuildSummary, Farm, FarmPhase } from '@/lib/types';
import { useMaybeBuild } from './build-context';
import { Named } from './preview';
import { HowTo, SourceLine, SourceLink } from './ui';

// Map phases share some farms, so each is listed once.
export const farmsAt = (area: string) => [...new Set(FARMING.flatMap(({ farms }) => farms))].filter((farm) => farm.area === area);

const levels = ([from, to]: Farm['levels']) => `level ${from}${to >= 100 ? '+' : ` to ${to}`}`;

/** One farm. The steps stay closed so that a list of them is easy to scan. */
function FarmRow({ farm, here }: { farm: Farm; here?: boolean }) {
  return (
    <div>
      <dt><Named>{farm.goal}</Named></dt>
      <dd>
        {here ? <b className="act">Here</b> : farm.area ? <Link className="act" href={areaHref(farm.area)}>{farm.area}</Link> : <b className="act">Anywhere</b>} <span className="muted">· {levels(farm.levels)} · {farm.once ? 'pays once' : 'repeat it'}</span>
        {farm.when && <><br /><b><Named>{farm.when}</Named></b></>}
        <br /><b>You get:</b> <Named currency>{farm.get}</Named>
        {farm.danger && <><br /><b className="bad">Careful:</b> <Named>{farm.danger}</Named></>}
        <HowTo steps={farm.steps} open={here} />
        {farm.unsure && <p className="note">{farm.unsure}</p>}
        <SourceLine sources={farm.sources} />
      </dd>
    </div>
  );
}

/** Orders in one line each. Inside a guide only its own rows show; elsewhere a row says which build it is for. */
export function OrderList({ rows, builds = [] }: { rows: Advice[]; builds?: BuildSummary[] }) {
  const own = useMaybeBuild()?.build.id;
  return (
    <dl className="advice">
      {(own ? rowsFor(rows, own) : rows).map(({ what, build, text, source }) => (
        <div key={what + build}>
          <dt><Named>{what}</Named>{build && !own && <span className="muted"> · {builds.filter((b) => b.id === build).map((b) => `${b.cls}, ${b.name}`)}</span>}</dt>
          <dd><Named currency>{String(text)}</Named> <SourceLink source={source} /></dd>
        </div>
      ))}
    </dl>
  );
}

export function FarmPhaseCard({ phase, builds }: { phase: FarmPhase; builds?: BuildSummary[] }) {
  return (
    <div className="card">
      <header><h2>Farming · {phase.name}</h2>{phase.leaveAt && <span className="muted">leave at level {phase.leaveAt}</span>}</header>
      <p className="before"><b><Named>{phase.order}</Named></b> <Named>{phase.why}</Named> <span className="small"><SourceLink source={phase.source} /></span></p>
      <dl className="advice">{phase.farms.map((farm) => <FarmRow key={farm.goal} farm={farm} />)}</dl>
      <h3 className="after">Everything else</h3>
      <OrderList rows={phase.rest} builds={builds} />
    </div>
  );
}

/** The phases of an act. Maps have several, and `level` keeps the one for the character. */
export function Farming({ act, level }: { act: ActId; level?: number }) {
  const phases = FARMING.filter((p) => p.act === act);
  const now = level === undefined ? phases : phases.filter(({ from, to }) => level >= from && level <= to);
  return (now.length ? now : phases.slice(0, 1)).map((phase) => <FarmPhaseCard key={phase.name} phase={phase} />);
}

/** Farms on the page of their area. */
export function FarmHere({ area }: { area: string }) {
  const farms = farmsAt(area);
  return farms.length > 0 && (
    <section className="zone">
      <h2>Farm here</h2>
      <div className="card"><dl className="advice">{farms.map((farm) => <FarmRow key={farm.goal + farm.levels[0]} farm={farm} here />)}</dl></div>
    </section>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AreaTicks } from '@/components/areas';
import { Crumbs } from '@/components/crumbs';
import { Named, PreviewHint } from '@/components/preview';
import { SourceLine, SourceLink, Steps } from '@/components/ui';
import { RESEARCHED } from '@/data/activities';
import { AREA_NOTES } from '@/data/area-notes';
import { ACTS } from '@/data/campaign';
import { LOOK, LOOK_SOURCE, ROUTE, VENDORS } from '@/data/where';
import { activitiesOf, areaBySlug, areaHref, AREA_LIST, neighbours } from '@/lib/areas';

type Props = PageProps<'/areas/[area]'>;

export const dynamicParams = false;
export const generateStaticParams = () => AREA_LIST.map(({ name }) => ({ area: areaHref(name).split('/').pop()! }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = areaBySlug((await params).area);
  if (!area) return {};
  return {
    title: `${area.name}: everything to do`,
    description: `${area.name} in Path of Exile 2: rewards, bosses, secrets and nearby areas, step by step.`,
    alternates: { canonical: areaHref(area.name) },
  };
}

/** One area: how to get there, a tick list of everything in it, and where you can go next. */
export default async function AreaPage({ params }: Props) {
  const area = areaBySlug((await params).area);
  if (!area) notFound();
  const { name, act, level } = area;
  const route = ROUTE[act];
  const stop = route?.stops.find((s) => s.area === name);
  // The next area on the main road, for leaving when everything is ticked.
  const next = stop && route!.stops.slice(route!.stops.indexOf(stop) + 1).find((s) => !s.side);
  const near = neighbours(name);
  const people = level === 0 ? (VENDORS[act] ?? []).filter(({ build }) => !build) : [];
  const items = activitiesOf(name);
  const note = AREA_NOTES[name];
  const actName = ACTS.find(({ id }) => id === act)!.name;
  return (
    <main className="wrap">
      <Crumbs trail={[['/areas', 'Areas'], [`/areas#${act}`, actName]]} here={name} />
      <header className="intro">
        <h1>{name}</h1>
        <p className="muted">{level === 0 ? 'Town' : level ? `Level ${level}` : name === 'Random encounters' ? 'Any act, and maps' : 'Endgame'}{stop?.wp && ' · waypoint'}{stop?.side && ' · side area'}</p>
        {stop && <p><b>How to get there:</b> <Named>{stop.how}</Named> <span className="small"><SourceLink source={route!.source} /></span></p>}
        {LOOK[name] && <p><b>Look for:</b> <Named>{LOOK[name]}</Named> <span className="small"><SourceLink source={LOOK_SOURCE} /></span></p>}
      </header>
      {near.length > 0 && (
        <>
          <p className="before muted">You can go from here to:</p>
          <div className="nearby">{near.map((a) => <Link key={a.name} href={areaHref(a.name)}>{a.name} <span className="muted small">{a.level === 0 ? 'town' : a.side ? `side area · ${a.level}` : a.level}</span></Link>)}</div>
        </>
      )}
      {note?.way && (
        <section className="zone">
          <h2>{level === 0 ? 'Getting around' : 'Way through'}</h2>
          <div className="card activity"><Steps steps={note.way} /><SourceLine sources={note.sources} /></div>
        </section>
      )}
      <p className="muted small after"><PreviewHint /></p>
      <div className="progress-dependent"><AreaTicks area={name} /></div>
      {note?.packs && (
        <section className="zone">
          <h2>Blue and yellow enemies</h2>
          <p className="muted">These can show up with a blue or yellow name. They differ in every copy of the area and give more experience and loot: {note.packs.join(', ')}.</p>
          <p className="muted">Also anywhere: <Link href={areaHref('Random encounters')}>shrines, strongboxes, essence crystals and Abyss</Link>.</p>
        </section>
      )}
      {people.length > 0 && (
        <section className="zone">
          <h2>Who is here</h2>
          <div className="card"><dl className="advice">
            {people.map(({ what, at, text, source }) => <div key={what}><dt>{what}</dt><dd>{at && <>{at[0]} <SourceLink source={at[1]} /><br /></>}{typeof text === 'string' ? text : text.join(' ')} <SourceLink source={source} /></dd></div>)}
          </dl></div>
        </section>
      )}
      {!items.length && !people.length && <p className="section">Nothing listed here yet.</p>}
      {act !== 'maps' && level !== 0 && !RESEARCHED.everything.includes(act) && <p className="note">Still being filled in: {RESEARCHED.secrets.includes(act) ? 'more fixed enemies' : 'more hidden places, fixed enemies'} and chests of {actName} come next.</p>}
      {RESEARCHED.secrets.includes(act) && level !== 0 && !items.some(({ secret }) => secret) && <p className="note">No hidden place found here in a current source.</p>}
      {next && <p className="section">All done? Go on to <Link href={areaHref(next.area)}>{next.area}</Link>.</p>}
    </main>
  );
}

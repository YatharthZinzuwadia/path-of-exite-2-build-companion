import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BuildCard } from '@/components/build-card';
import { Crumbs } from '@/components/crumbs';
import { BUILDS } from '@/data/builds';
import { CLASSES, classById } from '@/data/classes';
import { PATCH } from '@/lib/site';

type Props = PageProps<'/classes/[cls]/[asc]'>;

async function find({ params }: Props) {
  const { cls, asc } = await params;
  const owner = classById(cls);
  const ascendancy = owner?.ascendancies.find((a) => a.id === asc);
  return owner && ascendancy ? { owner, ascendancy } : null;
}

export const dynamicParams = false;
export const generateStaticParams = () => CLASSES.flatMap((c) => c.ascendancies.map((a) => ({ cls: c.id, asc: a.id })));
export async function generateMetadata(props: Props): Promise<Metadata> {
  const found = await find(props);
  if (!found) return {};
  const { owner, ascendancy } = found;
  return {
    title: `${ascendancy.name} (${owner.name}): ascendancy passives`,
    description: `Every ${ascendancy.name} passive in Path of Exile 2 patch ${PATCH}: ${ascendancy.notables.slice(0, 5).map((n) => n.name).join(', ')} and more.`,
    alternates: { canonical: `/classes/${owner.id}/${ascendancy.id}` },
  };
}

const Stats = ({ lines }: { lines: string[] }) => <ul>{lines.map((line, i) => <li key={i}>{line}</li>)}</ul>;

export default async function AscendancyPage(props: Props) {
  const found = await find(props);
  if (!found) notFound();
  const { owner, ascendancy } = found;
  const guides = BUILDS.filter((b) => b.classId === owner.id && b.ascendancyId === ascendancy.id);
  return (
    <main className="wrap">
      <Crumbs trail={[['/#classes', 'Classes'], [`/classes/${owner.id}`, owner.name]]} here={ascendancy.name} />
      <header className="intro">
        <h1>{ascendancy.name}</h1>
        <p className="muted">{owner.name} ascendancy{ascendancy.variantOf && `, variant of ${ascendancy.variantOf}`}</p>
      </header>
      {guides.length > 0 && <div className="grid">{guides.map((b) => <BuildCard key={b.id} build={b} />)}</div>}
      <h2 className="section">Notable passives</h2>
      <div className="grid">
        {ascendancy.notables.map((n) => (
          <article className="card notable" key={n.name}>
            <h3>{n.name}</h3>
            <Stats lines={n.stats} />
            {n.choices.length > 0 && <p className="muted small">Choose one:</p>}
            {n.choices.map((choice) => <div className="choice" key={choice.name}><b>{choice.name}</b><Stats lines={choice.stats} /></div>)}
            {!n.stats.length && !n.choices.length && <p className="muted small">The source data has no text for this passive.</p>}
          </article>
        ))}
      </div>
      <h2 className="section">Small passives</h2>
      <div className="chips">{ascendancy.small.map(([stat, count]) => <span className="chip" key={stat}>{stat}{count > 1 && ` ×${count}`}</span>)}</div>
      <p className="muted small">Names and stats from Path of Building data for patch {PATCH}.</p>
    </main>
  );
}

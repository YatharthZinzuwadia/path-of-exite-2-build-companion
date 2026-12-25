import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BuildCard } from '@/components/build-card';
import { Crumbs } from '@/components/crumbs';
import { BUILDS } from '@/data/builds';
import { CLASS_STYLE, CLASSES, classById, STYLE_SOURCE } from '@/data/classes';
import { PATCH } from '@/lib/site';

type Props = PageProps<'/classes/[cls]'>;

export const dynamicParams = false;
export const generateStaticParams = () => CLASSES.map((c) => ({ cls: c.id }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = classById((await params).cls);
  if (!c) return {};
  return {
    title: `${c.name}: ascendancies and builds`,
    description: `Path of Exile 2 ${c.name} in patch ${PATCH}: ${c.ascendancies.map((a) => a.name).join(', ')}, starting attributes and build guides.`,
    alternates: { canonical: `/classes/${c.id}` },
  };
}

export default async function ClassPage({ params }: Props) {
  const c = classById((await params).cls);
  if (!c) notFound();
  const guides = BUILDS.filter((b) => b.classId === c.id);
  return (
    <main className="wrap">
      <Crumbs trail={[['/#classes', 'Classes']]} here={c.name} />
      <header className="intro">
        <h1>{c.name}</h1>
        <p>{CLASS_STYLE[c.id]}. <a className="small" href={STYLE_SOURCE}>Source</a></p>
        <div className="facts">
          {[['Strength', c.str], ['Dexterity', c.dex], ['Intelligence', c.int]].map(([label, value]) => <div className="fact" key={label}><span>{label}</span><b>{value}</b></div>)}
        </div>
      </header>
      <h2 className="section">Build guides</h2>
      {guides.length ? <div className="grid">{guides.map((b) => <BuildCard key={b.id} build={b} />)}</div> : <NoGuide />}
      <h2 className="section">Ascendancies</h2>
      <div className="grid">
        {c.ascendancies.map((a) => (
          <Link className="card class-card" href={`/classes/${c.id}/${a.id}`} key={a.id}>
            <header><h3>{a.name}</h3>{a.variantOf && <span className="muted small">variant of {a.variantOf}</span>}</header>
            <span className="muted small">{a.notables.map((n) => n.name).join(' · ')}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

function NoGuide() {
  return <p className="card">No build guide yet. The <Link href="/campaign">campaign checklist</Link> works for every class.</p>;
}

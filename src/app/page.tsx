import Link from 'next/link';
import { BuildCard } from '@/components/build-card';
import { Continue } from '@/components/continue';
import { BUILD_SUMMARIES, BUILDS } from '@/data/builds';
import { CLASS_STYLE, CLASSES, STYLE_SOURCE } from '@/data/classes';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>What to do next in Path of Exile 2</h1>
        <p className="muted">Pick a build, set your level, follow the steps.</p>
      </header>
      <Continue builds={BUILD_SUMMARIES} />
      <h2 className="section">Build guides</h2>
      <div className="grid">{BUILDS.map((b) => <BuildCard key={b.id} build={b} short />)}</div>
      <h2 className="section" id="classes">Classes</h2>
      <div className="grid classes">
        {CLASSES.map((c) => {
          const guides = BUILDS.filter((b) => b.classId === c.id).length;
          return (
            <Link className="card class-card" href={`/classes/${c.id}`} key={c.id}>
              <header><h3>{c.name}</h3>{guides > 0 && <span className="badge new">{guides} guide{guides > 1 && 's'}</span>}</header>
              <span>{CLASS_STYLE[c.id]}</span>
              <span className="muted small">{c.ascendancies.map((a) => a.name).join(' · ')}</span>
            </Link>
          );
        })}
      </div>
      <p className="muted small">Play styles from <a href={STYLE_SOURCE}>games.gg</a>. Ascendancies from Path of Building data.</p>
    </main>
  );
}

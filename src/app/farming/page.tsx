import type { Metadata } from 'next';
import Link from 'next/link';
import { FarmPhaseCard, OrderList } from '@/components/farming';
import { PreviewHint } from '@/components/preview';
import { BUILD_SUMMARIES } from '@/data/builds';
import { FARM_RULES, FARMING } from '@/data/farming';

export const metadata: Metadata = {
  title: 'Best farming in every act',
  description: 'Where to farm levels, uncut gems, gold, orbs and gear in every act and in maps of Path of Exile 2, step by step.',
  alternates: { canonical: '/farming' },
};

const idOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function FarmingPage() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>Best farming in every act</h1>
        <p className="muted">One place for each thing you need. <PreviewHint /></p>
      </header>
      <div className="nearby">{FARMING.map(({ name }) => <Link key={name} href={`#${idOf(name)}`}>{name}</Link>)}</div>
      <section className="zone"><div className="card"><header><h2>Rules for every act</h2></header><OrderList rows={FARM_RULES} /></div></section>
      {FARMING.map((phase) => <section className="zone" id={idOf(phase.name)} key={phase.name}><FarmPhaseCard phase={phase} builds={BUILD_SUMMARIES} /></section>)}
    </main>
  );
}

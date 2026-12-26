import type { Metadata } from 'next';
import { AreaFinder } from '@/components/areas';

export const metadata: Metadata = {
  title: 'Every area: what to do, secrets and bosses',
  description: 'Tick lists for every Path of Exile 2 area: rewards, side areas, bosses, hidden rooms and free gems, with the landmark to look for and the steps.',
  alternates: { canonical: '/areas' },
};

export default function AreasPage() {
  return (
    <main className="wrap progress-dependent">
      <header className="intro">
        <h1>Areas</h1>
        <p className="muted">Pick the area you are in, or type what you see. Layouts are random, so go by the landmarks.</p>
      </header>
      <AreaFinder />
    </main>
  );
}

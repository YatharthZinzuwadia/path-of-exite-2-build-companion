import type { Metadata } from 'next';
import { AnyClassActs } from '@/components/acts';

export const metadata: Metadata = {
  title: 'Campaign checklist for any class',
  description: 'Every permanent reward in the Path of Exile 2 campaign: weapon set points, Spirit, resistances and ascendancy trials, act by act.',
  alternates: { canonical: '/campaign' },
};

export default function CampaignPage() {
  return (
    <main className="wrap progress-dependent">
      <header className="intro">
        <h1>Campaign checklist</h1>
        <p className="muted">For any class. Playing one of the build guides? Use its own Campaign tab: ticks are kept per character.</p>
      </header>
      <AnyClassActs />
    </main>
  );
}

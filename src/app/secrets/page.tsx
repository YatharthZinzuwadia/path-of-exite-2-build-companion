import type { Metadata } from 'next';
import { SecretFinder } from '@/components/secret-finder';

export const metadata: Metadata = {
  title: 'Secrets and hidden places by zone',
  description: 'Hidden rooms, switches, chests, bosses and people in every Path of Exile 2 zone: the landmark to look for and the steps to open each one.',
  alternates: { canonical: '/secrets' },
};

export default function SecretsPage() {
  return (
    <main className="wrap progress-dependent">
      <header className="intro">
        <h1>Secrets</h1>
        <p className="muted">Zone layouts are random, so go by the landmark. Type your zone, or what you see.</p>
      </header>
      <SecretFinder />
    </main>
  );
}

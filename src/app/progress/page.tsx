import type { Metadata } from 'next';
import { ProgressManager } from '@/components/progress-manager';
import { BUILD_SUMMARIES } from '@/data/builds';

export const metadata: Metadata = { title: 'Your progress', robots: { index: false } };

export default function ProgressPage() {
  return (
    <main className="wrap progress-dependent">
      <header className="intro">
        <h1>Your progress</h1>
        <p className="muted">Saved in this browser only. Download a backup to move it to another device.</p>
      </header>
      <ProgressManager builds={BUILD_SUMMARIES} />
    </main>
  );
}

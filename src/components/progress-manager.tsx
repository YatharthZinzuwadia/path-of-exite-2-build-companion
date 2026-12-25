'use client';
// Lists saved characters and moves them between browsers with a backup file.
import Link from 'next/link';
import { useState, type ChangeEvent } from 'react';
import { ANY_CHARACTER } from '@/lib/progress';
import { exportProgress, importProgress, removeCharacter, useProgress } from '@/lib/progress-store';
import { tabHref } from '@/lib/tabs';
import type { BuildSummary } from '@/lib/types';

function download() {
  const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: 'poe2-progress.json' });
  link.click();
  URL.revokeObjectURL(url);
}

export function ProgressManager({ builds }: { builds: BuildSummary[] }) {
  const { characters } = useProgress();
  const [message, setMessage] = useState('');
  // Character whose Reset button was pressed once; the second press resets it.
  const [resetting, setResetting] = useState<string | null>(null);

  const restore = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    setMessage(importProgress(await file.text()) ? 'Backup restored.' : 'That file is not a progress backup. Nothing changed.');
    input.value = ''; // Lets the same file be picked again.
  };
  const reset = (id: string) => {
    if (resetting === id) removeCharacter(id);
    setResetting(resetting === id ? null : id);
  };

  const rows = Object.entries(characters);
  return (
    <>
      <div className="card">
        {rows.length === 0 && <p className="muted">Nothing saved yet.</p>}
        {rows.map(([id, c]) => {
          const build = builds.find((b) => b.id === id);
          const ticks = Object.keys(c.checks).length;
          return (
            <div className="character" key={id}>
              <div>
                {build ? <Link href={tabHref(build.slug, 'now')}>{build.cls} · {build.name}</Link>
                  : id === ANY_CHARACTER ? <Link href="/campaign">Campaign checklist</Link> : <span>{id}</span>}
                <div className="muted small">{build && `Level ${c.level} · `}{ticks} tick{ticks !== 1 && 's'}</div>
              </div>
              <button onClick={() => reset(id)} onBlur={() => setResetting(null)}>{resetting === id ? 'Press again to reset' : 'Reset'}</button>
            </div>
          );
        })}
      </div>
      <div className="bar after">
        <button className="go" onClick={download} disabled={!rows.length}>Download backup</button>
        <label className="file">Restore backup<input type="file" accept="application/json,.json" onChange={restore} /></label>
        <span role="status">{message}</span>
      </div>
      <p className="muted small">Restoring replaces everything saved in this browser.</p>
    </>
  );
}

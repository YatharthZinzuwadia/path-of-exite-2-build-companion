'use client';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ACTS } from '@/data/campaign';
import { actIndex } from '@/lib/guide';
import { useProgress } from '@/lib/progress-store';
import { tabHref } from '@/lib/tabs';
import type { BuildSummary } from '@/lib/types';

/** Shortcut to the last opened build, for returning players. */
export function Continue({ builds }: { builds: BuildSummary[] }) {
  const progress = useProgress();
  const build = builds.find((b) => b.id === progress.build);
  if (!build) return null;
  const level = progress.characters[build.id]?.level ?? 1;
  return (
    <Link className="card continue" href={tabHref(build.slug, 'now')} style={{ '--accent': build.color } as CSSProperties}>
      <span className="muted">Continue</span>
      <b>{build.cls} · {build.name}</b>
      <span>Level {level} · {ACTS[actIndex(level)].name}</span>
    </Link>
  );
}

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { tabHref } from '@/lib/tabs';
import type { Build } from '@/lib/types';

/** Link to a build guide with its key facts. */
export function BuildCard({ build }: { build: Build }) {
  return (
    <Link className="card build-card" href={tabHref(build.slug, 'now')} style={{ '--accent': build.color } as CSSProperties}>
      <header><h3>{build.cls} · {build.name}</h3>{build.pick && <span className="pick">My pick</span>}</header>
      <span className="muted">{build.ascendancy}</span>
      <span className="facts">{build.facts.map(([label, value]) => <span className="fact" key={label}><span>{label}</span><b>{value}</b></span>)}</span>
    </Link>
  );
}

'use client';
// Frame around every tab of a build guide: build switch, level control and tab links.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { ACTS } from '@/data/campaign';
import { actIndex, isReady, MAX_LEVEL, stageAt } from '@/lib/guide';
import { TABS, tabHref } from '@/lib/tabs';
import type { Build, BuildSummary } from '@/lib/types';
import { BuildProvider, useBuild } from './build-context';
import { PreviewProvider } from './preview';

export function BuildShell({ build, builds, children }: { build: Build; builds: BuildSummary[]; children: ReactNode }) {
  const tab = usePathname().split('/')[3] ?? 'now';
  return (
    <BuildProvider build={build}>
      <div className="guide" style={{ '--accent': build.color } as CSSProperties}>
        <header className="top">
          <div className="wrap">
            <h1 className="sr-only">{build.name} {build.ascendancy} ({build.cls}) build guide</h1>
            <nav className="builds" aria-label="Choose build">
              {builds.map((b) => (
                <Link key={b.id} className="build" href={tabHref(b.slug, tab)} aria-current={b.id === build.id || undefined} style={{ '--accent': b.color } as CSSProperties}>
                  <span className="b-name">{b.cls} · {b.name}</span>
                  <span className="b-sub">{b.ascendancy}</span>
                  {b.pick && <span className="pick">My pick</span>}
                </Link>
              ))}
            </nav>
            <LevelControl />
            <nav className="tabs" aria-label="Guide sections">
              {TABS.map((t) => (
                <Link key={t.id} href={tabHref(build.slug, t.id)} aria-current={t.id === tab ? 'page' : undefined}>{t.label}</Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="wrap progress-dependent"><NotReady /><PreviewProvider>{children}</PreviewProvider></main>
      </div>
    </BuildProvider>
  );
}

/** Warns when the character is past the part of the guide that is written. */
function NotReady() {
  const { build, level } = useBuild();
  return !isReady(build, level) && (
    <p className="note">This guide is written up to level {build.readyTo}. The rest is being added. Until then, keep the level {build.readyTo} setup and follow the passive order.</p>
  );
}

function LevelControl() {
  const { build, level, changeLevel } = useBuild();
  // Text being typed; null shows the real level.
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft) changeLevel(Number(draft));
    setDraft(null);
  };
  return (
    <div className="lvl progress-dependent">
      <div className="lvl-num">
        <label htmlFor="lvl-input">Level</label>
        <input id="lvl-input" type="number" min={1} max={MAX_LEVEL} inputMode="numeric" value={draft ?? level}
          onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && commit()} />
      </div>
      <div className="lvl-bar">
        <div className="lvl-btns">
          <button onClick={() => changeLevel(level - 5)}>−5</button>
          <button onClick={() => changeLevel(level - 1)}>−1</button>
          <span id="lvl-where">{ACTS[actIndex(level)].name} · {stageAt(build, level).name}</span>
          <button onClick={() => changeLevel(level + 1)}>+1</button>
          <button onClick={() => changeLevel(level + 5)}>+5</button>
        </div>
        <input type="range" min={1} max={MAX_LEVEL} value={level} aria-label="Character level" onChange={(e) => changeLevel(Number(e.target.value))} />
        <div className="bands" aria-hidden="true">
          {ACTS.map((a) => <i key={a.id} style={{ flex: a.lv[1] - a.lv[0] + 1 }}>{a.name.replace('Act ', 'A')}</i>)}
        </div>
      </div>
    </div>
  );
}

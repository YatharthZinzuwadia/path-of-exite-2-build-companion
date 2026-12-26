'use client';
// Secrets page: search by zone or landmark, then follow the steps.
import { useEffect, useState } from 'react';
import { ACTS } from '@/data/campaign';
import { NOTHING_FOUND, SECRETS } from '@/data/secrets';
import { actIndex } from '@/lib/guide';
import { ANY_CHARACTER } from '@/lib/progress';
import { setCheck, useCharacter, useProgress } from '@/lib/progress-store';
import { areaId, areaLevel, byArea, matches } from '@/lib/secrets';
import type { ActId, Secret } from '@/lib/types';
import { Check, SourceLink } from './ui';

const KIND: Record<Secret['kind'], string> = {
  room: 'Hidden room', chest: 'Chest', boss: 'Optional boss', person: 'Person', item: 'Item', puzzle: 'Puzzle', event: 'Event',
};
const REPEAT = { once: 'Once per character', again: 'Repeatable' };
/** Filters next to the acts: label and which secrets pass. */
const FILTERS: Record<string, (secret: Secret) => boolean> = {
  'Worth it': ({ worth }) => worth.yes,
  Repeatable: ({ repeat }) => repeat === 'again',
  'Once per character': ({ repeat }) => repeat === 'once',
  'Can be missed': ({ missable }) => Boolean(missable),
};
const READY = ACTS.filter(({ id }) => SECRETS[id]?.length);

export function SecretFinder() {
  // Ticks belong to the character of the last opened guide.
  const character = useProgress().build ?? ANY_CHARACTER;
  const { level, checks } = useCharacter(character);
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<ActId | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const [linked, setLinked] = useState('');

  // A link such as /secrets#keth opens that zone's act. The zone isn't on the pre-built page, so scroll once it is.
  useEffect(() => {
    const follow = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const act = READY.find((a) => SECRETS[a.id]!.some(({ area }) => areaId(area) === id));
      if (!act) return;
      setQuery('');
      setFilter(null);
      setPicked(act.id);
      setLinked(id);
    };
    follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);
  useEffect(() => {
    if (linked) document.getElementById(linked)?.scrollIntoView();
  }, [linked]);

  const text = query.trim();
  const current = ACTS[actIndex(level)].id;
  const act = picked ?? READY.find(({ id }) => id === current)?.id ?? READY[0].id;
  // A search looks through every act.
  const shown = (text ? READY.flatMap(({ id }) => SECRETS[id]!).filter((secret) => matches(secret, text)) : SECRETS[act]!)
    .filter((secret) => !filter || FILTERS[filter](secret));
  const none = text ? [] : NOTHING_FOUND[act] ?? [];

  return (
    <>
      <div className="find">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Zone or landmark, like: pillar" aria-label="Search by zone or landmark" />
        <span className="seg" role="group" aria-label="Act">
          {READY.map(({ id, name }) => <button key={id} aria-pressed={!text && id === act} onClick={() => { setPicked(id); setQuery(''); }}>{name}</button>)}
        </span>
        <span className="seg" role="group" aria-label="Filter">
          {Object.keys(FILTERS).map((name) => <button key={name} aria-pressed={name === filter} onClick={() => setFilter(name === filter ? null : name)}>{name}</button>)}
        </span>
      </div>
      {byArea(shown).map(([area, secrets]) => (
        <section className="zone" id={areaId(area)} key={area}>
          <h2>{area} {areaLevel(area) && <span className="muted">level {areaLevel(area)}</span>}</h2>
          <div className="grid">
            {secrets.map((secret) => <SecretCard key={secret.id} secret={secret} checks={checks} toggle={(id, on) => setCheck(character, id, on)} />)}
          </div>
        </section>
      ))}
      {!shown.length && <p>Nothing found. {text ? 'Try one word, such as a zone or an object.' : 'Turn off the filter to see the others.'}</p>}
      {none.length > 0 && <p className="muted small section">No secret found in a current source: {none.join(', ')}.</p>}
    </>
  );
}

/** Closed: what to look for and whether it's worth it. Open: the steps. */
function SecretCard({ secret, checks, toggle }: { secret: Secret; checks: Record<string, 1>; toggle: (id: string, on: boolean) => void }) {
  const { id, name, kind, spot, steps, get, repeat, repeatNote, reward, worth, missable, danger, unsure, sources } = secret;
  return (
    <details className={`card secret ${id in checks ? 'done' : ''}`}>
      <summary>
        <h3>{name} <span className="badge">{KIND[kind]}</span></h3>
        <p><span className="label">Look for:</span> {spot}</p>
        <p className="get">Get: {get}</p>
        <p><b className={worth.yes ? 'good' : 'muted'}>{worth.yes ? 'Worth it' : 'Skip it'}:</b> {worth.why}</p>
        <span className="chips">
          <span className="chip">{repeat ? REPEAT[repeat] : 'Repeatable: not known'}</span>
          {reward && <span className="chip">{reward === 'fixed' ? 'Fixed reward' : 'Random reward'}</span>}
        </span>
        {repeatNote && <p className="muted">{repeatNote}</p>}
        {missable && <p className="warn"><b>Can be missed:</b> {missable}</p>}
        {danger && <p className="warn"><b>Danger:</b> {danger}</p>}
        {unsure && <p className="note">Not confirmed: {unsure}</p>}
        <span className="open" />
      </summary>
      <ol className="steps">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <ul className="todo after"><Check id={id} checks={checks} toggle={toggle}>Found it</Check></ul>
      <p className="muted small">{sources.map((source, i) => <span key={source[0]}>{i > 0 && ' · '}<SourceLink source={source} /></span>)}</p>
    </details>
  );
}

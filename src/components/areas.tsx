'use client';
// Area pages: the finder with its search, and the tick list of one area.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MAP_BOSSES, RUMOURS } from '@/data/area-notes';
import { ACTS } from '@/data/campaign';
import { LOOK_TIPS } from '@/data/how';
import { activitiesOf, AREA_LIST, areaHref, grouped, matches, neighbours, type Area } from '@/lib/areas';
import { actIndex } from '@/lib/guide';
import { ANY_CHARACTER } from '@/lib/progress';
import { setCheck, useCharacter, useProgress } from '@/lib/progress-store';
import type { ActId, Activity, BuildSummary } from '@/lib/types';
import { Named } from './preview';
import { StatueSolver } from './statue-solver';
import { SourceLine, SourceLink, Steps } from './ui';

const KIND: Record<Activity['kind'], string> = {
  quest: 'Reward', gem: 'Free gem', side: 'Side area', boss: 'Boss', rare: 'Yellow name', magic: 'Blue name', person: 'Person',
  room: 'Hidden room', chest: 'Chest', item: 'Item', puzzle: 'Puzzle', event: 'Event',
};
const REPEAT = { once: 'Once per character', again: 'Repeatable' };
/** Filters on the finder: label and what passes. One without results in the act stays hidden. */
const FILTERS: Record<string, (item: Activity) => boolean> = {
  Secrets: ({ secret }) => Boolean(secret),
  Bosses: ({ kind }) => kind === 'boss',
  'Free gems': ({ kind }) => kind === 'gem',
  Repeatable: ({ repeat }) => repeat === 'again',
  'Can be missed': ({ missable }) => Boolean(missable),
};
const ITEMS = new Map(AREA_LIST.map(({ name }) => [name, activitiesOf(name)]));
const TABS = ACTS.filter(({ id }) => AREA_LIST.some((area) => area.act === id));

/** Ticks belong to the character of the last opened guide. */
function useTicks(builds: BuildSummary[] = []) {
  const id = useProgress().build ?? ANY_CHARACTER;
  const { level, checks } = useCharacter(id);
  return { level, checks, toggle: (key: string, on: boolean) => setCheck(id, key, on), owner: builds.find((b) => b.id === id) };
}

export function AreaFinder() {
  const { level, checks, toggle } = useTicks();
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<ActId | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  // The way back from an area page names its act: /areas#act2.
  useEffect(() => setPicked(TABS.find(({ id }) => `#${id}` === location.hash)?.id ?? null), []);

  const text = query.trim();
  const current = ACTS[actIndex(level)].id;
  const act = picked ?? TABS.find(({ id }) => id === current)?.id ?? TABS[0].id;
  // A search looks through every act; a filter stays within the act.
  const areas = AREA_LIST.filter((area) => text || area.act === act);
  const filters = Object.keys(FILTERS).filter((name) => areas.some((area) => ITEMS.get(area.name)!.some(FILTERS[name])));
  const on = filter && filters.includes(filter) ? filter : null;
  const hits = text || on ? areas.map(({ name }) => ({ name, items: ITEMS.get(name)!.filter((item) => (!text || matches(item, text)) && (!on || FILTERS[on](item))) })) : [];
  const found = hits.filter(({ items }) => items.length > 0);
  const listed = on ? [] : text ? areas.filter(({ name }) => name.toLowerCase().replace(/['’]/g, '').includes(text.toLowerCase().replace(/['’]/g, ''))) : areas;

  return (
    <>
      <div className="find">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Area, or what you see, like: altar" aria-label="Search by area or landmark" />
        <span className="seg" role="group" aria-label="Act">
          {TABS.map(({ id, name }) => <button key={id} aria-pressed={!text && id === act} onClick={() => { setPicked(id); setQuery(''); }}>{name}</button>)}
        </span>
        <span className="seg" role="group" aria-label="Filter">
          {filters.map((name) => <button key={name} aria-pressed={name === on} onClick={() => setFilter(name === on ? null : name)}>{name}</button>)}
        </span>
      </div>
      <details className="how">
        <summary>How to find everything in any area</summary>
        <Steps steps={LOOK_TIPS.steps} />
        <SourceLine sources={LOOK_TIPS.sources} />
      </details>
      <p>Anywhere you go: <Link href={areaHref('Random encounters')}>shrines, strongboxes, essence crystals and Abyss</Link>.</p>
      {listed.length > 0 && (
        <ul className="area-list">
          {listed.map((area) => <AreaRow key={area.name} area={area} checks={checks} />)}
        </ul>
      )}
      {found.map(({ name, items }) => (
        <section className="zone" key={name}>
          <h2><Link href={areaHref(name)}>{name}</Link></h2>
          <div className="stack">{items.map((item) => <ActivityCard key={item.id} item={item} checks={checks} toggle={toggle} />)}</div>
        </section>
      ))}
      {!found.length && !listed.length && <p>Nothing found. Try one word, such as an area or an object.</p>}
    </>
  );
}

/** A link to one area with how much of it is ticked. */
function AreaRow({ area: { name, level, side }, checks }: { area: Area; checks: Record<string, 1> }) {
  const items = ITEMS.get(name)!;
  const done = items.filter(({ id }) => id in checks).length;
  const secrets = items.filter(({ secret }) => secret).length;
  return (
    <li className={side ? 'side' : undefined}>
      <Link href={areaHref(name)}>
        <b>{name}</b> <span className="muted small">{level === 0 ? 'town' : level}{secrets > 0 && ` · ${secrets} secret${secrets > 1 ? 's' : ''}`}</span>
        {items.length > 0 && <span className={`count small ${done === items.length ? 'good' : 'muted'}`}>{done} / {items.length}</span>}
      </Link>
    </li>
  );
}

/** Everything in one area, most important first, then the side areas that belong to it. */
export function AreaTicks({ area, builds }: { area: string; builds: BuildSummary[] }) {
  const { checks, toggle, owner } = useTicks(builds);
  const items = ITEMS.get(area)!;
  // A side area has its own page; the area it branches off lists it as part of finishing it.
  const isSide = AREA_LIST.find(({ name }) => name === area)!.side;
  const sides = isSide ? [] : neighbours(area).filter(({ side }) => side);
  if (!items.length && !sides.length) return null;
  const done = items.filter(({ id }) => id in checks).length;
  return (
    <>
      {items.length > 0 && <><p className="section"><b className={done === items.length ? 'good' : ''}>{done} of {items.length} done</b>{owner && <span className="muted"> · ticks of your {owner.cls} ({owner.name})</span>}</p>
      <div className="track"><i style={{ width: `${(done / items.length) * 100}%` }} /></div></>}
      {grouped(items).map(([title, list]) => (
        <section className="zone" key={title}>
          <h2>{title}</h2>
          <div className="stack">{list.map((item) => <ActivityCard key={item.id} item={item} checks={checks} toggle={toggle} />)}</div>
        </section>
      ))}
      {sides.length > 0 && (
        <section className="zone">
          <h2>Side areas to clear</h2>
          <ul className="area-list flat">{sides.map((side) => <AreaRow key={side.name} area={side} checks={checks} />)}</ul>
        </section>
      )}
    </>
  );
}

/** One thing to do. Everything is shown right away: you read this while standing in the area. */
function ActivityCard({ item, checks, toggle }: { item: Activity; checks: Record<string, 1>; toggle: (id: string, on: boolean) => void }) {
  const { id, name, kind, secret, spot, steps, tool, get, repeat, repeatNote, reward, worth, missable, danger, unsure, sources } = item;
  const links = <p className="muted small">{sources.map((source, i) => <span key={source[0]}>{i > 0 && ' · '}<SourceLink source={source} /></span>)}</p>;
  return (
    <div className={`card activity ${id in checks ? 'done' : ''}`}>
      <label>
        <input type="checkbox" checked={id in checks} onChange={(e) => toggle(id, e.target.checked)} />
        <h3>{name}</h3>
        <span className={`badge is-${secret ? 'secret' : kind}`}>{secret && kind !== 'room' ? `Secret · ${KIND[kind]}` : KIND[kind]}</span>
      </label>
      <div className="body">
        {spot && <p><span className="label">Look for:</span> <Named>{spot}</Named></p>}
        {steps.length > 1 ? <Steps steps={steps} /> : steps[0] !== `${name}.` && <p><Named>{steps[0]}</Named></p>}
        {tool === 'statues' && <StatueSolver />}
        {tool === 'rumours' && (
          <dl className="advice">{RUMOURS.map(([rumour, island, what]) => <div key={rumour}><dt>{rumour}</dt><dd><b>{island}.</b> {what}.</dd></div>)}</dl>
        )}
        {tool === 'bosses' && (
          <details><summary>{MAP_BOSSES.length} maps from A to Z</summary><ul className="map-bosses">{MAP_BOSSES.map(([map, boss]) => <li key={map}><b>{map}:</b> {boss}</li>)}</ul></details>
        )}
        {get && <p className="get">Get: <Named>{get}</Named></p>}
        {worth && <p><b className={worth.yes ? 'good' : 'muted'}>{worth.yes ? 'Worth it' : 'Only for 100%'}:</b> {worth.why}</p>}
        {(repeat || reward || secret) && (
          <span className="chips">
            <span className="chip">{repeat ? REPEAT[repeat] : 'Repeatable: not known'}</span>
            {reward && <span className="chip">{reward === 'fixed' ? 'Fixed reward' : 'Random reward'}</span>}
          </span>
        )}
        {repeatNote && <p className="muted">{repeatNote}</p>}
        {missable && <p className="warn"><b>Can be missed:</b> {missable}</p>}
        {danger && <p className="warn"><b>Danger:</b> {danger}</p>}
        {unsure && <p className="note">Not confirmed: {unsure}</p>}
        {links}
      </div>
    </div>
  );
}

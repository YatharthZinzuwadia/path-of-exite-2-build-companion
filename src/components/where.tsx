'use client';
// Where to find things, and what to do with them.
import AREAS from '@/data/areas.json';
import { SPARE, MISSING } from '@/data/loot';
import { GEMS, ITEMS } from '@/data/where';
import { fillAdvice } from '@/lib/guide';
import type { ActId, Advice, PreviewCard, Where } from '@/lib/types';
import { useBuild } from './build-context';
import { Named } from './preview';
import { SourceLink } from './ui';

/** Entry for a preview card: by name, or by gem kind for everything cut from an uncut gem. */
export function whereOf(card: PreviewCard): Where | undefined {
  if (ITEMS[card.name]) return ITEMS[card.name];
  if (card.kind === 'support' && !card.lineage) return GEMS.support;
  // Gems without a colour come from an ascendancy or an item, not from an uncut gem.
  if (card.kind === 'gem' && card.color) return card.tags?.includes('Persistent') ? GEMS.spirit : GEMS.skill;
}

/** One line that says where something is. */
export function WhereLine({ where }: { where?: Where }) {
  return where ? (
    <span className="where">
      <b>Where:</b> {where.text} {where.map && <><SourceLink source={where.map} /> · </>}<SourceLink source={where.source} />
    </span>
  ) : null;
}

/** Orders for one situation each, for example "Spare uncut gem: use it on Eviscerate". */
export function AdviceList({ rows }: { rows: Advice[] }) {
  const { build, level, checks } = useBuild();
  return (
    <dl className="advice">
      {rows.map(({ what, act, text, source }) => (
        <div key={what}>
          <dt><Named currency>{what}</Named></dt>
          <dd>{act && <b className="act">{act}</b>} <Named currency>{fillAdvice(text, build, level, checks)}</Named> <SourceLink source={source} /></dd>
        </div>
      ))}
    </dl>
  );
}

/** "Spare items" and "Can't find something" for one act. */
export function ActAdvice({ act }: { act: ActId }) {
  const spare = SPARE[act] ?? [];
  const missing = MISSING[act] ?? [];
  return (
    <>
      {spare.length > 0 && <div className="card"><header><h2>Spare items? Do this</h2></header><AdviceList rows={spare} /></div>}
      {missing.length > 0 && <div className="card"><header><h2>Missing something? Do this</h2></header><AdviceList rows={missing} /></div>}
    </>
  );
}

/** Areas of an act with their monster level and bosses. The first number is the act. */
export function ActAreas({ act }: { act: number }) {
  const rows = (AREAS as [number, number, string, string[]][]).filter(([of, level]) => of === act && level > 0);
  return rows.length > 0 && (
    <details className="order">
      <summary>All areas and bosses</summary>
      <ul className="areas">{rows.map(([, level, name, bosses]) => <li key={name}><b>{level}</b> {name}{bosses.length > 0 && <span className="muted"> · {bosses.join(', ')}</span>}</li>)}</ul>
    </details>
  );
}

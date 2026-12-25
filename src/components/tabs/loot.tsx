'use client';
// "Loot" tab: spares and missing items for an act, then orbs, crafting and what to sell.
import { useState } from 'react';
import { ACTS } from '@/data/campaign';
import { ORBS, SORT } from '@/data/loot';
import { actIndex } from '@/lib/guide';
import type { ActId } from '@/lib/types';
import { useBuild } from '../build-context';
import { ActAdvice, AdviceList, Vendors } from '../where';

export function LootTab() {
  const { level } = useBuild();
  // Act picked by hand, or the one for the current level.
  const [picked, setPicked] = useState<ActId | null>(null);
  const act = picked ?? ACTS[actIndex(level)].id;
  return (
    <>
      <div className="bar">
        <span className="seg" role="group" aria-label="Act">
          {ACTS.map((a) => <button key={a.id} aria-pressed={a.id === act} onClick={() => setPicked(a.id)}>{a.name}</button>)}
        </span>
      </div>
      <div className="stack">
        <ActAdvice act={act} />
        <Vendors act={act} />
      </div>
      <div className="grid">
        {ORBS.length > 0 && <div className="card wide"><header><h2>Orbs: what each one is for</h2></header><AdviceList rows={ORBS} /></div>}
        {SORT.length > 0 && <div className="card wide"><header><h2>Sell, salvage or keep</h2></header><AdviceList rows={SORT} /></div>}
      </div>
    </>
  );
}

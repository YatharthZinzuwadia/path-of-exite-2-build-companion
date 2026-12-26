'use client';
// "Loot" tab: spares and missing items for an act, then orbs, crafting and what to sell.
import { useState } from 'react';
import { ACTS } from '@/data/campaign';
import { BASES, ORBS, REMNANT_ORDERS, SORT, UNLOCKS } from '@/data/loot';
import { actIndex, isReady } from '@/lib/guide';
import { upTo } from '@/lib/where';
import type { ActId, Advice } from '@/lib/types';
import { useBuild } from '../build-context';
import { Farming } from '../farming';
import { ActAdvice, AdviceList, Vendors } from '../where';

/** One card of orders. Hidden while an act has none. */
function Rows({ title, note, rows }: { title: string; note?: string; rows?: Advice[] }) {
  return rows && rows.length > 0 && <div className="card"><header><h2>{title}</h2></header>{note && <p className="muted">{note}</p>}<AdviceList rows={rows} /></div>;
}

export function LootTab() {
  const { build, level } = useBuild();
  // Act picked by hand, or the one for the current level.
  const [picked, setPicked] = useState<ActId | null>(null);
  const act = picked ?? ACTS[actIndex(level)].id;
  const ready = isReady(build, ACTS.find(({ id }) => id === act)!.lv[0]);
  return (
    <>
      <div className="bar">
        <span className="seg" role="group" aria-label="Act">
          {ACTS.map((a) => <button key={a.id} aria-pressed={a.id === act} onClick={() => setPicked(a.id)}>{a.name}</button>)}
        </span>
      </div>
      <div className="stack">
        <Farming act={act} />
        <ActAdvice act={act} />
        {ready ? <>
          <Rows title="Unlock these" rows={UNLOCKS[act]} />
          <Rows title="Best gear for these levels" rows={BASES[act]} />
          <Rows title="Runic stones · one bonus per area" note="Look for a Verisium Remnant, an old stone with runes. Pick runes on it, kill the monsters, and you get this bonus the first time." rows={REMNANT_ORDERS[act]} />
          <Rows title="How to use orbs" note="Right-click the orb, then left-click the item." rows={upTo(ACTS.map(({ id }) => id), act, ORBS)} />
          <Rows title="Items you won’t wear" note="Follow the first line that fits." rows={act === 'maps' ? SORT.maps : SORT.campaign} />
        </> : <div className="card"><p>The orders for this act are being added to this guide.</p></div>}
        <Vendors act={act} />
      </div>
      <p className="muted">What an orb, gem or place does comes from the linked source. Which item goes first is worked out for this build.</p>
    </>
  );
}

'use client';
// Tap the lowered statues of the Ring of Statues and see which ones to use.
import { useState } from 'react';
import { RING, statuesToUse } from '@/lib/statues';

export function StatueSolver() {
  const [down, setDown] = useState<ReadonlySet<number>>(new Set());
  const use = statuesToUse(down);
  const flip = (i: number) => setDown((old) => {
    const next = new Set(old);
    if (!next.delete(i)) next.add(i);
    return next;
  });
  const answer = [...use].sort((a, b) => a - b).map((i) => i + 1);
  return (
    <div className="statues">
      <div className="ring" role="group" aria-label="Statues whose staff points down">
        {Array.from({ length: RING }, (_, i) => {
          // Places on a circle, number 1 at the top; percentages of the ring's box.
          const angle = (i / RING) * 2 * Math.PI;
          const place = { left: `${(50 + 40 * Math.sin(angle)).toFixed(2)}%`, top: `${(50 - 40 * Math.cos(angle)).toFixed(2)}%` };
          return (
            <button key={i} style={place} className={use.has(i) ? 'use' : undefined} aria-pressed={down.has(i)} aria-label={`Statue ${i + 1}, staff ${down.has(i) ? 'down' : 'up'}`} onClick={() => flip(i)}>
              {i + 1}<small>{down.has(i) ? 'down' : 'up'}</small>
            </button>
          );
        })}
      </div>
      <p role="status">{down.size === 0 ? 'Tap every statue whose staff is down.' : <>Use <b>{answer.join(', ')}</b>, once each.</>}</p>
      {down.size > 0 && <button className="link" onClick={() => setDown(new Set())}>Start again</button>}
    </div>
  );
}

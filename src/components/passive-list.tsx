// The passive order as text: readable without the canvas, by screen readers and by search engines.
import { changeText, SET_NAME } from '@/lib/passives';
import type { PathData } from '@/lib/types';

export async function PassiveList({ buildId }: { buildId: string }) {
  const path = (await import(`@/data/paths/${buildId}.json`)).default as unknown as PathData;
  const levels = Map.groupBy(path.act, (step) => step.lv);
  const name = (node: number) => path.info[node]?.[0] ?? 'Passive';
  return (
    <details className="order">
      <summary>The same order as a list</summary>
      <table>
        <thead><tr><th>Level</th><th>Take</th></tr></thead>
        <tbody>
          {[...levels].map(([level, steps]) => (
            <tr key={level}>
              <td>{level}</td>
              <td>
                {steps.map((step, i) => (
                  <span key={i}>
                    {i > 0 && ', '}
                    {step.t === 'a' ? `${name(step.n)}${step.set ? ` (${SET_NAME[step.set]})` : ''}` : <b className="bad">refund {step.nodes.map(([n]) => name(n)).join(', ')}{step.change && `; change ${changeText(step.change)}`}</b>}
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

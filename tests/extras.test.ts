import assert from 'node:assert/strict';
import test from 'node:test';
import { withExtras, withOwn } from '../src/data/extras/index.ts';
import { rowsFor } from '../src/lib/where.ts';
import type { Advice, BuildExtras, Source } from '../src/lib/types.ts';

const source: Source = ['https://example.com', 'x'];
const extras = { witch: { spare: { act1: [{ what: 'Gold', text: 'own', source }] }, keep: [{ what: 'Wand', text: 'keep', source }] } as unknown as BuildExtras };
const general: Advice = { what: 'Gold', text: 'general', source };

test('the own rows of a new build show for that build only', () => {
  const rows = withExtras('spare', { act1: [general] }, extras).act1!;
  assert.deepEqual(rowsFor(rows, 'witch').map(({ text }) => text), ['own']);
  assert.deepEqual(rowsFor(rows, 'monk').map(({ text }) => text), ['general']);
  assert.deepEqual(withOwn([general], ({ keep }) => keep, extras).map(({ what, build }) => [what, build]), [['Wand', 'witch'], ['Gold', undefined]]);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { RING, statuesToUse } from '../src/lib/statues.ts';

test('the statue solver raises every statue from all 256 starts', () => {
  for (let start = 0; start < 2 ** RING; start++) {
    const down = new Set([...Array(RING).keys()].filter((i) => start & (1 << i)));
    const state = [...Array(RING).keys()].map((i) => !down.has(i));
    // Play the answer by the rule of the game: each use flips the statue and its two neighbours.
    for (const i of statuesToUse(down)) for (const j of [i, (i + 1) % RING, (i + RING - 1) % RING]) state[j] = !state[j];
    assert.ok(state.every(Boolean), `start ${start}`);
  }
});

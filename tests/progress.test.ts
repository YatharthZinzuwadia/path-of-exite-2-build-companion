import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseProgress, withCharacter, EMPTY_PROGRESS } from '../src/lib/progress.ts';

test('progress from the first site keeps levels and ticks', () => {
  const p = parseProgress({ build: 'monk', level: { duel: 41, monk: 1 }, checks: { a1a: 1, 'respec-duel-50': 1, 'asc-monk-0': 1 } })!;
  assert.equal(p.build, 'monk');
  assert.equal(p.characters.duel.level, 41);
  assert.deepEqual(p.characters.duel.checks, { a1a: 1, 'respec-duel-50': 1 });
  assert.deepEqual(p.characters.monk.checks, { a1a: 1, 'asc-monk-0': 1 });
});

test('campaign ticks are not given to a character that was never played', () => {
  const p = parseProgress({ build: 'duel', level: { duel: 20, monk: 1 }, checks: { a1a: 1 } })!;
  assert.deepEqual(Object.keys(p.characters), ['duel']);
});

test('saved progress survives a round trip', () => {
  const p = withCharacter(EMPTY_PROGRESS, 'duel', { level: 65, checks: { a2a: 1 } }, 5);
  assert.deepEqual(parseProgress(JSON.parse(JSON.stringify(p))), p);
});

test('damaged data is refused or cleaned', () => {
  for (const bad of [null, 1, 'x', [], {}, { v: 2 }]) assert.equal(parseProgress(bad), null);
  const p = parseProgress(JSON.parse('{"v":2,"build":7,"characters":{"__proto__":{"level":9},"duel":{"level":900,"checks":{"<b>":1,"a1a":0}}}}'))!;
  assert.deepEqual(p, { v: 2, build: null, characters: { duel: { level: 100, checks: {}, updated: 0 } } });
});

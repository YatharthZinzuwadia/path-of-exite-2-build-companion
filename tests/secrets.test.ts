import assert from 'node:assert/strict';
import { test } from 'node:test';
import { areaId, byArea, matches } from '../src/lib/secrets.ts';
import type { Secret } from '../src/lib/types.ts';

const secret = (area: string, spot = ''): Secret => ({ id: 's-1-x', area, name: 'Room', kind: 'room', spot, steps: ['Click the switch.'], get: 'A chest', worth: { yes: true, why: '' }, sources: [] });

test('search finds a secret by zone, landmark or step', () => {
  const room = secret('Jiquani’s Machinarium', 'A pillar next to the checkpoint');
  for (const query of ['jiquanis', 'pillar', 'SWITCH pillar', "jiquani's room"]) assert.ok(matches(room, query), query);
  assert.ok(!matches(room, 'pillar altar'));
});

test('areas come in campaign order, unknown ones last', () => {
  const names = ['Any map', 'Keth', 'Clearfell'].map((area) => secret(area));
  assert.deepEqual(byArea(names).map(([area]) => area), ['Clearfell', 'Keth', 'Any map']);
});

test('area links are plain anchors', () => assert.equal(areaId("Traitor's Passage"), 'traitors-passage'));

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activitiesOf, AREA_LIST, areaBySlug, areaHref, grouped, matches, neighbours } from '../src/lib/areas.ts';
import type { Activity } from '../src/lib/types.ts';

test('search finds an activity by area, landmark or step', () => {
  const room: Activity = { id: 'x-1-x', area: 'Jiquani’s Machinarium', name: 'Room', kind: 'room', secret: true, spot: 'A pillar next to the checkpoint', steps: ['Click the switch.'], sources: [] };
  for (const query of ['jiquanis', 'pillar', 'SWITCH pillar', 'hidden room']) assert.ok(matches(room, query), query);
  assert.ok(!matches(room, 'pillar altar'));
});

test('areas come in route order and have working links', () => {
  const names = AREA_LIST.map(({ name }) => name);
  assert.equal(names[0], 'Clearfell Encampment');
  assert.ok(names.indexOf('Clearfell') < names.indexOf('Mud Burrow') && names.indexOf('Ogham Manor') < names.indexOf('Keth'));
  assert.equal(new Set(names.map(areaHref)).size, names.length);
  assert.equal(areaBySlug('traitors-passage')?.name, "Traitor's Passage");
});

test('connections work both ways', () => {
  const near = (name: string) => neighbours(name).map((area) => area.name);
  assert.ok(near('Cemetery of the Eternals').includes('Tomb of the Consort'));
  assert.deepEqual(near('Tomb of the Consort'), ['Cemetery of the Eternals']);
});

test('an area lists rewards first and names each boss once', () => {
  const groups = grouped(activitiesOf('Mud Burrow'));
  assert.deepEqual(groups.map(([title, items]) => [title, items.length]), [['Worth it', 1]]); // the Devourer is the free gem
  assert.equal(grouped(activitiesOf('Clearfell'))[0][0], 'Must do');
});

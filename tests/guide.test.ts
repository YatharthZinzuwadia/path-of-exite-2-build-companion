import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { BUILDS } from '../src/data/builds/index.ts';
import { druid } from '../src/data/builds/druid.ts';
import { duel } from '../src/data/builds/duel.ts';
import { monk } from '../src/data/builds/monk.ts';
import { buttonLock, isReady, loadoutNow, lockOf, nextUnlock, stageAt } from '../src/lib/guide.ts';
import { changeText, cursorForLevel, nextAdds, nodeInfo, pointsIn, stateAt } from '../src/lib/passives.ts';
import { rowsFor } from '../src/lib/where.ts';
import type { Advice, PathData, RefundStep, TreeData } from '../src/lib/types.ts';

const path = JSON.parse(readFileSync(new URL('../src/data/paths/duel.json', import.meta.url), 'utf8')) as PathData;

test('the Duelist swaps at level 41', () => {
  assert.equal(stageAt(duel, 40).id, 'lvl');
  assert.equal(stageAt(duel, 41).id, 'swap');
  assert.deepEqual(nextUnlock(duel, 40), { level: 41, skills: ['Engage', 'Eviscerate', 'War Banner'].sort((a, b) => order(a) - order(b)) });
});
const order = (skill: string) => duel.loadout.swap.findIndex((x) => x.s === skill);

test('skills are locked until their level or ascendancy', () => {
  assert.equal(lockOf(duel, 'Eviscerate', 40, {}), 'lv 41');
  assert.equal(lockOf(duel, 'Eviscerate', 41, {}), null);
  assert.equal(lockOf(monk, 'Into the Breach', 10, {}), '1st Ascendancy');
  assert.equal(lockOf(monk, 'Into the Breach', 10, { 'asc-monk-0': 1 }), null);
  assert.equal(buttonLock(monk, 'Archon', 70, {}), '4th Ascendancy');
  assert.equal(buttonLock(duel, 'Dodge roll', 1, {}), null);
});

test('the Now tab only lists gems you can use', () => {
  assert.deepEqual(loadoutNow(duel, 1, {}).map((x) => x.s), ['Bloodied Blade', 'Charged Slash']);
});

test('no stage asks for more than the 9 skill gems a character can equip', () => {
  for (const build of BUILDS) {
    for (const [stage, skills] of Object.entries(build.loadout)) {
      // Skills without a gem tier come from the ascendancy and take no slot.
      const gems = skills.filter(({ s }) => build.skills[s].t > 0);
      assert.ok(gems.length <= 9, `${build.id} ${stage}: ${gems.length}`);
    }
  }
});

test('the Monk swaps Gas Arrow for Despair at 90', () => {
  assert.ok(!monk.loadout.map.some(({ s }) => s === 'Despair'));
  assert.ok(monk.loadout.max.some(({ s }) => s === 'Despair') && !monk.loadout.max.some(({ s }) => s === 'Gas Arrow'));
  assert.deepEqual(nextUnlock(monk, 40), { level: 65, skills: ['Ghost Dance'] });
});

test('refunds remove points from the passive path', () => {
  assert.equal(cursorForLevel(path, 1), -1);
  const refund = path.act.findIndex((a) => a.t === 'r');
  assert.ok(stateAt(path, refund).size < stateAt(path, refund - 1).size);
  assert.equal(pointsIn(stateAt(path, path.act.length - 1)), 120);
  assert.deepEqual(nextAdds(path, path.act.length - 1, 6), []);
});

test('the Druid swaps to the staff at 14', () => {
  assert.deepEqual(loadoutNow(druid, 11, {}).map(({ s }) => s), ['Entangle', 'Contagion', 'Mace Strike', 'Skeletal Warrior', 'Ravenous Swarm']);
  assert.deepEqual(nextUnlock(druid, 11), { level: 14, skills: ['Bonestorm'] });
  assert.ok(isReady({ ...druid, readyTo: 64 }, 64) && !isReady({ ...druid, readyTo: 64 }, 65) && isReady(druid, 100));
});

test('a build row replaces the general row with the same name', () => {
  const row = (what: string, text: string, build?: string): Advice => ({ what, text, build, source: ['https://example.com', 'x'] });
  const rows = [row('Orb', 'general'), row('Rune', 'general'), row('Orb', 'own', 'druid'), row('Gem', 'own', 'druid'), row('Gem', 'other', 'monk')];
  assert.deepEqual(rowsFor(rows, 'druid').map(({ what, text }) => `${what} ${text}`), ['Orb own', 'Rune general', 'Gem own']);
  assert.deepEqual(rowsFor(rows, 'duel').map(({ what, text }) => `${what} ${text}`), ['Orb general', 'Rune general']);
});

test('the Druid switches seven attribute points at 52', () => {
  const plants = JSON.parse(readFileSync(new URL('../src/data/paths/druid.json', import.meta.url), 'utf8')) as PathData;
  const tree = JSON.parse(readFileSync(new URL('../src/data/tree.json', import.meta.url), 'utf8')) as TreeData;
  const at = plants.act.findIndex((a) => a.t === 'r');
  const refund = plants.act[at] as RefundStep;
  assert.equal(refund.lv, 52);
  assert.equal(plants.act.flatMap((a) => (a.t === 'r' && a.lv === 52 ? a.nodes : [])).length, 29);
  assert.equal(changeText(refund.change!), '7 attribute points to Strength');
  const node = refund.change![0][0];
  assert.equal(nodeInfo(tree, plants, node, at - 1)[0], 'Attribute: Int');
  assert.equal(nodeInfo(tree, plants, node, at)[0], 'Attribute: Str');
});

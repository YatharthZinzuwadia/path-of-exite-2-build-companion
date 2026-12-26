import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitNames } from '../src/lib/previews.ts';
import { THING_CARDS, thingFinder } from '../src/lib/things.ts';

const named = (text: string) => splitNames(text, thingFinder).flatMap(({ card }) => (card ? [THING_CARDS[card]] : []));

test('quest items, people and areas in a text open their card', () => {
  const [lute, una, town] = named('Una’s Lute goes to Una in Clearfell Encampment.');
  assert.match(lute.facts!.map(([, value]) => value).join(' '), /Ogham Farmlands.*Una/);
  assert.equal(una.kind, 'person');
  assert.equal(town.href, '/areas/clearfell-encampment');
});

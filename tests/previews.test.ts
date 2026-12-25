import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { at, gemLevel, indexNames, splitNames } from '../src/lib/previews.ts';
import type { PreviewCard } from '../src/lib/types.ts';

const cards = JSON.parse(readFileSync(new URL('../src/data/previews/monk.json', import.meta.url), 'utf8')) as Record<string, PreviewCard>;
const { find } = indexNames(cards, { 'Poisonburst Arrow': 'Poisonburst' });
const linked = (text: string) => splitNames(text, find).filter((p) => p.card).map((p) => p.card);

test('names in guide text open their card', () => {
  assert.deepEqual(linked('Poisonburst ×3'), ['Poisonburst Arrow']);
  assert.deepEqual(linked('Ruby charm'), ['Ruby Charm']);
  assert.deepEqual(linked('Craiceann’s Rune of Warding'), ["Craiceann's Rune of Warding"]);
  // The longest name wins, and ordinary words are left alone.
  assert.deepEqual(linked('Lv 26 Herald of Plague, then fork'), ['Herald of Plague']);
});

test('splitting keeps the text as written', () => {
  const text = 'Mageblood or Headhunter (very rare)';
  assert.equal(splitNames(text, find).map((p) => p.text).join(''), text);
});

test('gems show the level the character can use', () => {
  const vine = cards['Vine Arrow'];
  assert.equal(gemLevel(vine, 1), 3); // drops at gem level 3 or higher
  assert.equal(gemLevel(vine, 41), 11);
  assert.equal(gemLevel(vine, 100), 20);
  assert.equal(at(vine.needs![0][1], 3), 14);
});

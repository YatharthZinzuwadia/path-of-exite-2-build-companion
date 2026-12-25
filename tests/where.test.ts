import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { SUP } from '../src/data/supports.ts';
import { whereOf } from '../src/lib/where.ts';
import type { PreviewCard } from '../src/lib/types.ts';

const cards = JSON.parse(readFileSync(new URL('../src/data/previews/monk.json', import.meta.url), 'utf8')) as Record<string, PreviewCard>;
const where = (name: string) => whereOf(cards[name], SUP[name])?.text ?? '';

test('gems say which uncut gem they need and where it drops', () => {
  assert.match(where('Toxic Growth'), /^Uncut Skill Gem \(level 5\) drops from Ogham Manor \(Act 1, area level 15\).*Leitis/);
  assert.match(where('Plague Bearer'), /^Uncut Spirit Gem \(level 4\).*King in the Mists/);
  assert.match(where('Bursting Plague'), /^Uncut Support Gem \(level 2\) drops from Vastiri Outskirts/);
});

test('ascendancy skills and lineage supports have no uncut gem', () => {
  assert.equal(where('Into the Breach'), '');
  assert.equal(where("Arakaali's Lust"), '');
});

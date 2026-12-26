import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { gemWorksWith, searchItems, type ItemRow } from '../src/lib/items.ts';

const rows: ItemRow[] = JSON.parse(readFileSync(new URL('../src/data/items.json', import.meta.url), 'utf8'));

test('finds an item the way a player types it', () => {
  assert.equal(searchItems(rows, 'hoghunt felled club')[0][1], 'Hoghunt');
  assert.equal(searchItems(rows, 'felled greatclub')[0][1], 'Felled Greatclub');
  assert.equal(searchItems(rows, 'hogh')[0][1], 'Hoghunt');
  assert.equal(searchItems(rows, 'withered wand')[0][0], 'Wand');
  assert.deepEqual(searchItems(rows, 'zzzz'), []);
  assert.deepEqual(searchItems(rows, '  '), []);
});

test('knows which weapons a gem works with', () => {
  assert.ok(gemWorksWith('One Hand Mace, Two Hand Mace', 'Two Hand Mace'));
  assert.ok(!gemWorksWith('Two Hand Sword', 'Two Hand Mace'));
  assert.ok(gemWorksWith('Any Martial Weapon', 'Bow'));
  assert.ok(!gemWorksWith('Any Melee Martial Weapon', 'Bow'));
  assert.ok(!gemWorksWith('Any Martial Weapon', 'Wand'));
  assert.ok(!gemWorksWith('Any non-Talisman Martial Weapon', 'Talisman'));
  assert.ok(gemWorksWith('Any Melee Martial Weapon or Unarmed', 'Spear'));
  assert.ok(gemWorksWith('Armoured Shield', 'Targe') && !gemWorksWith('Armoured Shield', 'Buckler'));
  assert.ok(gemWorksWith('', 'Wand'));
});

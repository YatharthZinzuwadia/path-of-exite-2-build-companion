import type { GameClass } from '../lib/types.ts';
import generated from './classes.json';

/** All playable classes and ascendancies, from Path of Building data. */
export const CLASSES = generated as unknown as GameClass[];
export const classById = (id: string) => CLASSES.find((c) => c.id === id);

/** Usual play style of each class, reworded from STYLE_SOURCE. */
export const CLASS_STYLE: Record<string, string> = {
  druid: 'Shapeshifting and nature spells',
  duelist: 'Swords, stances and parries',
  huntress: 'Spears, thrown attacks and buckler parries',
  mercenary: 'Crossbows, grenades and ballistas',
  monk: 'Quarterstaves, unarmed strikes and elemental combos',
  ranger: 'Bows, elemental arrows and poison',
  shadow: 'Daggers, traps and stealth',
  sorceress: 'Fire, cold and lightning spells',
  warrior: 'Heavy melee weapons, slams and shields',
  witch: 'Undead minions, curses and dark magic',
};
export const STYLE_SOURCE = 'https://games.gg/path-of-exile-2/guides/all-path-of-exile-2-classes-in-1-0-update/';

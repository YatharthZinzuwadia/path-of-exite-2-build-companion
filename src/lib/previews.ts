// Finds the things a guide names (gems, uniques, bases...) inside its text, and picks card values for a level.
import type { PerLevel, PreviewCard } from './types.ts';

export type NameIndex = { cards: Record<string, PreviewCard>; find: Finder };
type Finder = { pattern: RegExp; names: Map<string, string> };
export type TextPart = { text: string; card?: string };

// One-word names must match exactly ("Fork", not "fork"). Longer ones may differ in case: "Ruby charm".
const keyOf = (name: string) => (name.includes(' ') ? name.toLowerCase() : name);
const escape = (name: string) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Matches any of the names, longest first. `names` maps what is written to the card it opens. */
export function finder(names: Record<string, string>): Finder {
  const written = Object.keys(names).sort((a, b) => b.length - a.length);
  return {
    pattern: new RegExp(`(?<!\\w)(?:${written.map(escape).join('|')})(?!\\w)`, 'gi'),
    names: new Map(written.map((name) => [keyOf(name), names[name]])),
  };
}

/** Prepares the cards of a build. shortNames maps a full name to the shorter one its texts use. */
export function indexNames(cards: Record<string, PreviewCard>, shortNames: Record<string, string> = {}): NameIndex {
  const names = Object.fromEntries(Object.keys(cards).map((name) => [name, name]));
  for (const [full, short] of Object.entries(shortNames)) if (full in cards) names[short] = full;
  return { cards, find: finder(names) };
}

/** Splits text into plain parts and parts that name a card. */
export function splitNames(text: string, { pattern, names }: Finder): TextPart[] {
  const parts: TextPart[] = [];
  let end = 0;
  // Same length after the replacement, so positions still fit the original text.
  for (const match of text.replaceAll('’', "'").matchAll(pattern)) {
    const card = names.get(keyOf(match[0]));
    if (!card) continue;
    if (match.index > end) parts.push({ text: text.slice(end, match.index) });
    end = match.index + match[0].length;
    parts.push({ text: text.slice(match.index, end), card });
  }
  if (end < text.length) parts.push({ text: text.slice(end) });
  return parts;
}

/** Highest gem level a character of this level can use, but never below the level the gem first drops at. */
export function gemLevel({ levels = [1], tier = 1 }: PreviewCard, characterLevel: number): number {
  return Math.max(tier, levels.findLastIndex((needed) => needed <= characterLevel) + 1);
}

/** Value at a gem level. */
export const at = <T extends string | number>(value: PerLevel<T>, level: number): T => (Array.isArray(value) ? value[level - 1] : value);

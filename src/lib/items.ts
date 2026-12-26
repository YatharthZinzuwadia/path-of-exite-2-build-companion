// Finds an item by the name a player types, and tells which weapons a skill gem works with.

/** [kind, name, base of a unique or '', level, [str, dex, int], armour slot, 'Jewellery' or ''], as in items.json. */
export type ItemRow = [kind: string, name: string, base: string, level: number, needs: number[], slot: string];

const words = (text: string) => text.toLowerCase().replaceAll('’', "'").split(/[^a-z']+/).filter((w) => w.length > 1);

/** Best matches for what was typed. "hoghunt felled club" finds Hoghunt, a Felled Greatclub, so a word may sit inside a longer one. */
export function searchItems(rows: ItemRow[], typed: string, limit = 8): ItemRow[] {
  const wanted = words(typed);
  if (!wanted.length) return [];
  const scored = rows.map((row, i) => {
    const own = words(row[1]);
    const base = words(row[2]);
    // A word of the item's own name counts most, then its base, then a part of a word.
    const score = wanted.reduce((sum, w) => sum + (own.includes(w) ? 6 : own.some((o) => o.startsWith(w)) ? 5
      : base.some((b) => b.startsWith(w)) ? 3 : w.length > 2 && [...own, ...base].some((b) => b.includes(w)) ? 2 : -4), 0);
    // With equal scores the shorter name is the closer match.
    return { row, i, score: score - own.length / 100 };
  });
  return scored.filter(({ score }) => score > 0).sort((a, b) => b.score - a.score || a.i - b.i).slice(0, limit).map(({ row }) => row);
}

const NOT_MARTIAL = ['Wand', 'Sceptre', 'Staff', 'Focus', 'Quiver', 'Tower Shield', 'Crest Shield', 'Targe', 'Buckler'];
const RANGED = ['Bow', 'Crossbow'];
const SHIELDS: Record<string, string[]> = {
  'Any Shield': ['Tower Shield', 'Crest Shield', 'Targe', 'Buckler'],
  'Armoured Shield': ['Tower Shield', 'Crest Shield', 'Targe'],
};

/** True when a gem's weapon line ("One Hand Mace, Two Hand Mace", "Any Martial Weapon") allows this kind. No line means any. */
export function gemWorksWith(rule: string | undefined, kind: string): boolean {
  if (!rule) return true;
  const melee = !NOT_MARTIAL.includes(kind) && !RANGED.includes(kind);
  return rule.split(/, | or /).some((part) => {
    if (part in SHIELDS) return SHIELDS[part].includes(kind);
    if (part.startsWith('Any')) {
      if (NOT_MARTIAL.includes(kind) || (part.includes('non-Talisman') && kind === 'Talisman')) return false;
      return !part.includes('Melee') || melee;
    }
    return part === kind || part === `Dual ${kind.replace('One Hand ', '')}s`;
  });
}

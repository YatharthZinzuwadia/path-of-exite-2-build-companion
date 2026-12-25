// Saved progress: its shape, and how older or damaged data is read. No browser code here, so it can be tested
// and reused by a server when accounts are added.

/** localStorage key. The version of the shape is stored inside, so the key itself never changes. */
export const STORAGE_KEY = 'poe2companion.v1';

/** Character used by the campaign checklist when no build is chosen. */
export const ANY_CHARACTER = 'any';

export type Character = {
  level: number;
  /** Ticked checklist ids. */
  checks: Record<string, 1>;
  /** Milliseconds since 1970. Lets a future sync pick the newer copy of each character. */
  updated: number;
};
export type Progress = {
  v: 2;
  /** Last opened build. */
  build: string | null;
  /** Keyed by build id. */
  characters: Record<string, Character>;
};

export const EMPTY_CHARACTER: Character = { level: 1, checks: {}, updated: 0 };
export const EMPTY_PROGRESS: Progress = { v: 2, build: null, characters: {} };

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
// Ids become object keys, so only plain words are accepted. This also rules out __proto__.
const isId = (x: string) => /^[a-z0-9][a-z0-9-]{0,63}$/.test(x) && x !== 'constructor';

const readLevel = (x: unknown) => (typeof x === 'number' && x >= 1 ? Math.min(100, Math.floor(x)) : 1);
const readChecks = (x: unknown): Record<string, 1> =>
  Object.fromEntries(isObject(x) ? Object.entries(x).filter(([id, on]) => on && isId(id)).map(([id]) => [id, 1 as const]) : []);

/** Reads any saved shape. Returns null when it isn't progress data at all. */
export function parseProgress(data: unknown): Progress | null {
  if (!isObject(data)) return null;
  if (data.v === 2) {
    if (!isObject(data.characters)) return null;
    const characters: Progress['characters'] = {};
    for (const [id, c] of Object.entries(data.characters)) {
      if (!isId(id) || !isObject(c)) continue;
      characters[id] = { level: readLevel(c.level), checks: readChecks(c.checks), updated: typeof c.updated === 'number' ? c.updated : 0 };
    }
    return { v: 2, build: typeof data.build === 'string' && isId(data.build) ? data.build : null, characters };
  }
  return isObject(data.level) || isObject(data.checks) ? fromFirstVersion(data) : null;
}

/** The first site kept one tick list for both builds. Split it into one per character. */
function fromFirstVersion(data: Record<string, unknown>): Progress {
  const ids = ['duel', 'monk'];
  const build = ids.find((id) => id === data.build) ?? 'duel';
  const levels = isObject(data.level) ? data.level : {};
  const checks = readChecks(data.checks);
  const characters: Progress['characters'] = {};
  for (const id of ids) {
    const level = readLevel(levels[id]);
    // respec-, asc- and def- ids name their build. Campaign ids don't: give them to every character in use.
    const inUse = id === build || level > 1;
    const own = Object.keys(checks).filter((key) => {
      const owner = /^(?:respec|asc|def)-(\w+)-/.exec(key)?.[1];
      return owner ? owner === id : inUse;
    });
    if (inUse || own.length) characters[id] = { level, checks: Object.fromEntries(own.map((k) => [k, 1])), updated: 0 };
  }
  return { v: 2, build, characters };
}

/** Copy of the progress with one character changed. */
export function withCharacter(progress: Progress, id: string, change: Partial<Character>, now: number): Progress {
  const before = progress.characters[id] ?? EMPTY_CHARACTER;
  return { ...progress, characters: { ...progress.characters, [id]: { ...before, ...change, updated: now } } };
}

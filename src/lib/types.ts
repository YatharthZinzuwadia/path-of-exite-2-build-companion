// Shapes of the guide data. docs/data-format.md explains how to fill them in.

export type WeaponSet = 'I' | 'II' | 'III';
export type ActId = 'act1' | 'act2' | 'act3' | 'act4' | 'act5' | 'act6' | 'maps';

/** A level range that switches skills, gear and rotations. */
export type Stage = { id: string; from: number; to: number; name: string };

/** t = uncut gem level, lv = character level it unlocks. */
export type Skill = { t: number; lv: number; attr: string; role: string; what: string };

/** One gem: s = skill name, sup = supports in socket order, inside = skill that takes the first socket of a totem gem. */
export type Slot = { s: string; set?: WeaponSet; sup: string[]; inside?: string; isNew?: string; tip?: string };

/** Button and optional hint. */
export type Step = [button: string, hint?: string];

/** A link backing what the guide says. */
export type Source = [url: string, label: string];
/** A short side note next to the guide's own text, with the page it rests on. */
export type Note = { text: string; source: Source };

/** How to find something, with an optional map or screenshot to open. */
export type Where = { text: string; area?: string; source: Source; map?: Source };
/** A guaranteed uncut gem. Its level is left out when no source states it. */
export type FreeGem = Where & { id: string; area: string; kind: 'skill' | 'spirit' | 'support'; level?: number; /** The story does not go on without it. */ story?: true };
/** One area on the way through an act. */
export type Stop = { area: string; how: string; side?: boolean; wp?: boolean };
/** One order for one situation. act is the verb shown in front: Use, Sell, Salvage... A list is done step by step. build limits it to one guide, where it replaces the general row of the same name. */
/** `at` says where in town a person stands, with its own source. */
export type Advice = { what: string; at?: [text: string, source: Source]; act?: string; text: string | string[]; source: Source; build?: string };

type OwnRows = Partial<Record<ActId, Omit<Advice, 'build'>[]>>;
/** One build's own orders, which join the shared tables on the Loot, Now and Farming pages. */
export type BuildExtras = {
  /** What to cut uncut gems into. */
  cuts: Partial<Record<ActId, string[]>>;
  /** Quest rewards to pick, by checklist id. */
  picks: { source: Source; of: Record<string, [text: string, reward?: Reward, source?: Source]> };
  spare: OwnRows;
  remnants: OwnRows;
  unlocks: OwnRows;
  bases: OwnRows;
  missing: OwnRows;
  orbs: OwnRows;
  /** Items never to sell, in the campaign and in maps. */
  keep: Omit<Advice, 'build'>[];
  keepMaps: Omit<Advice, 'build'>[];
  /** By the name of the farming phase. */
  farming: Record<string, Omit<Advice, 'build'>[]>;
};

/** One thing to do in an area. spot = what you see first, since layouts are random; steps = one action each, in order. */
export type Activity = {
  id: string;
  area: string;
  name: string;
  kind: 'quest' | 'gem' | 'side' | 'boss' | 'rare' | 'magic' | 'person' | 'room' | 'chest' | 'item' | 'puzzle' | 'event';
  /** Hidden: you walk past it unless you know the landmark. */
  secret?: true;
  spot?: string;
  steps: string[];
  get?: string;
  /** once = one time per character, again = back in every new instance. Leave out when no source says. */
  repeat?: 'once' | 'again';
  /** What exactly repeats, when only a part does. */
  repeatNote?: string;
  /** Our call: yes = go for it, no = only for finishing the area. why is one short reason. */
  /** The story does not go on without it. */
  story?: true;
  /** A small helper shown under the steps. */
  tool?: 'statues' | 'rumours' | 'bosses';
  worth?: { yes: boolean; why: string };
  /** When it is gone for good. */
  missable?: string;
  /** What can kill you there. */
  danger?: string;
  /** Leave out when no source says whether the reward is always the same. */
  reward?: 'fixed' | 'random';
  /** Set when it isn't backed by a current source, with the reason. */
  unsure?: string;
  sources: Source[];
};

/** The best place to farm one thing. */
export type Farm = {
  /** What you are after: levels, gold, uncut gems... */
  goal: string;
  /** Leave out when it works everywhere. */
  area?: string;
  /** Character levels where it is worth the time. */
  levels: [from: number, to: number];
  /** The situation that makes it worth it, when it isn't always. */
  when?: string;
  steps: string[];
  get: string;
  /** Pays one time per character. */
  once?: true;
  danger?: string;
  /** What is not confirmed, when only one page says it or we worked it out. */
  unsure?: string;
  sources: Source[];
};
/** Farming in one act, or in one stretch of map levels. */
export type FarmPhase = {
  act: ActId;
  name: string;
  from: number;
  to: number;
  /** The one order for this phase: farm here, or move on. */
  order: string;
  why: string;
  leaveAt?: number;
  source: Source;
  farms: Farm[];
  /** Things not to farm here, or to get another way. build limits a row to one guide. */
  rest: Advice[];
};

/** Skills for one kind of weapon, for a stretch of levels. Gem levels and needs come from the preview cards. */
export type WeaponTier = {
  from: number;
  to: number;
  /** In the order to buy them: a spare uncut gem goes to the first one you lack. on = held in the other weapon set. */
  slots: { s: string; sup: string[]; why: string; set?: WeaponSet; on?: string }[];
  packs: Step[];
  bosses: Step[];
};
/** The answer for a found item. */
export type ItemOrder = {
  /** own = the build's normal weapon, use = as good, until = up to and including `level`, later = from `level` on,
   * if = up to `level`, and only when it does `times` the damage of the build's own weapon, no = not worth a gem. */
  verdict: 'own' | 'use' | 'until' | 'if' | 'later' | 'no';
  level?: number;
  times?: number;
  /** The order, in one or two sentences. */
  call: string;
  why: string;
  /** What to do when `level` is over. */
  after?: string;
  /** Empty for things that change no skills, such as most armour. */
  tiers?: WeaponTier[];
  keeps?: string;
  stops?: string;
  /** What we worked out from the game data, because no guide says it. */
  derived?: string;
  sources: Source[];
};
/** What one build does with one kind of weapon, off-hand or armour, and with named items that need another answer. */
export type ItemPlan = ItemOrder & {
  /** The game's name of the kind, as in items.json. */
  type: string;
  named?: (ItemOrder & { name: string })[];
};

export type Build = {
  id: string;
  slug: string;
  classId: string;
  ascendancyId: string;
  color: string;
  cls: string;
  ascendancy: string;
  name: string;
  pick: boolean;
  /** Last level this guide is written for. Leave out once it is complete. */
  readyTo?: number;
  facts: [label: string, value: string][];
  planner: string;
  guide: string;
  stages: Stage[];
  skills: Record<string, Skill>;
  /** The next four are keyed by stage id. */
  loadout: Record<string, Slot[]>;
  spirit: Record<string, string>;
  rot: Record<string, Record<string, Step[]>>;
  gear: Record<string, { note: string; slots: Record<string, string[]> }>;
  asc: [order: string, where: string, take: string, why: string][];
  mastery: string;
  anoint: string;
  uniques: [item: string, base: string, level: number | string, when: string, need: string, cheaper: string][];
  targets: string[];
  /** Skill name -> shorter name its rotation buttons use. */
  shortNames?: Record<string, string>;
  milestones: Record<ActId, string[]>;
  respecNote?: { level: number; text: string };
  nodeWarnings?: Record<string, string>;
  /** Shown under the passive tree, for example when the order stops early. */
  treeNote?: Note;
  /** Side notes keyed by stage id: shown with that stage's gems, and under its rotations. */
  stageNotes?: Record<string, Note>;
  rotNotes?: Record<string, Note>;
  /** Side notes keyed by ascendancy row, 0 to 3. */
  ascNotes?: Record<number, Note>;
  /** Where the build and its gem data come from. */
  sources: Source[];
  /** Why this build was chosen, for builds the Verdict comparison doesn't cover. */
  why: Note[];
  fightNote: string;
  weaponNote: string;
  attributes: {
    title: string;
    note: string;
    /** Multiplies the requirement before reductions. Above 1 also asks for Strength. */
    multiplier: number;
    reductions: [label: string, share: number][];
    bases: [label: string, str: number, dex: number, int?: number][];
  };
};

/** What the build switcher needs, without the whole guide. */
export type BuildSummary = Pick<Build, 'id' | 'slug' | 'name' | 'cls' | 'ascendancy' | 'pick' | 'color'>;

export type Reward = { wp?: number; sp?: number; fire?: number; cold?: number; light?: number };
export type Act = {
  id: ActId;
  name: string;
  lv: [from: number, to: number];
  hub: string;
  boss: string;
  items: [id: string, task: string, reward: string, values: Reward][];
};

/** One preview card. Generated by tools/previews.py, except currency. */
export type PreviewCard = {
  kind: 'gem' | 'support' | 'unique' | 'base' | 'rune' | 'passive' | 'currency' | 'area' | 'person' | 'thing';
  name: string;
  type: string;
  tags?: string;
  text?: string;
  /** Label and value. A list holds one value per gem level. */
  facts?: [label: string, value: PerLevel][];
  needs?: [label: string, value: PerLevel<string | number>][];
  /** Effect lines, with a title when the gem has several parts. */
  sections?: { title: string; lines: PerLevel[] }[];
  /** Gems: lowest gem level that drops, character level needed per gem level, usable weapons, attribute colour. */
  tier?: number;
  levels?: number[];
  weapon?: string;
  color?: string;
  lineage?: boolean;
  /** Items and passives. */
  base?: string;
  implicits?: string[];
  mods?: string[];
  /** Random modifiers: `pick` of these. lines is empty when there are too many to list. */
  choose?: { pick: number; of: number; lines: string[] };
  options?: { name: string; stats: string[] }[];
  /** Page with everything about it. */
  href?: string;
};
export type PerLevel<T = string> = T | T[];

/** s small, A attribute, N notable, K keystone, J jewel socket. */
export type NodeKind = 's' | 'A' | 'N' | 'K' | 'J';
export type TreeData = {
  n: [x: number, y: number, kind: NodeKind][];
  /** [from, to], plus [centreX, centreY, radius] for arcs. */
  e: number[][];
};

/** set 0 = shared by every weapon set, 1 to 3 = that set only. */
export type AllocateStep = { t: 'a'; s: number; lv: number; set: number; k: number; n: number };
export type RefundStep = { t: 'r'; s: number; lv: number; nodes: [node: number, set: number][]; gold: number; /** Kept nodes that switch attribute here. */ change?: [node: number, name: string, stats: string[]][] };
export type PathData = {
  start: number;
  act: (AllocateStep | RefundStep)[];
  info: Record<string, [name: string, stats: string[]]>;
};

export type Notable = { name: string; stats: string[]; choices: { name: string; stats: string[] }[] };
export type Ascendancy = {
  id: string;
  name: string;
  variantOf: string | null;
  notables: Notable[];
  small: [stat: string, count: number][];
};
export type GameClass = { id: string; name: string; str: number; dex: number; int: number; ascendancies: Ascendancy[] };

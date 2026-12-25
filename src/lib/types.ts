// Shapes of the guide data. docs/data-format.md explains how to fill them in.

export type WeaponSet = 'I' | 'II' | 'III';
export type ActId = 'act1' | 'act2' | 'act3' | 'act4' | 'act5' | 'act6' | 'maps';

/** A level range that switches skills, gear and rotations. */
export type Stage = { id: string; from: number; to: number; name: string };

/** t = uncut gem level, lv = character level it unlocks. */
export type Skill = { t: number; lv: number; attr: string; role: string; what: string };

/** One gem: s = skill name, sup = supports in socket order. */
export type Slot = { s: string; set?: WeaponSet; sup: string[]; isNew?: string; tip?: string };

/** Button and optional hint. */
export type Step = [button: string, hint?: string];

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
  fightNote: string;
  weaponNote: string;
  attributes: {
    title: string;
    note: string;
    /** Multiplies the requirement before reductions. Above 1 also asks for Strength. */
    multiplier: number;
    reductions: [label: string, share: number][];
    bases: [label: string, str: number, dex: number][];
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

/** s small, A attribute, N notable, K keystone, J jewel socket. */
export type NodeKind = 's' | 'A' | 'N' | 'K' | 'J';
export type TreeData = {
  n: [x: number, y: number, kind: NodeKind][];
  /** [from, to], plus [centreX, centreY, radius] for arcs. */
  e: number[][];
};

/** set 0 = shared by every weapon set, 1 to 3 = that set only. */
export type AllocateStep = { t: 'a'; s: number; lv: number; set: number; k: number; n: number };
export type RefundStep = { t: 'r'; s: number; lv: number; nodes: [node: number, set: number][]; gold: number };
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

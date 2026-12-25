// Pure helpers that read a build's point-by-point passive path.
import type { NodeKind, PathData, PreviewCard, TreeData } from './types.ts';

/** Weapon set labels by index; 0 means the point is shared by every set. */
export const SET_NAME = ['', 'I', 'II', 'III'];

const KIND_NAME: Record<NodeKind, string> = { s: 'Passive', A: 'Attribute', N: 'Notable', K: 'Keystone', J: 'Jewel socket' };

/** Index of the last path step available at a level, -1 for none. */
export function cursorForLevel(path: PathData, level: number): number {
  let i = -1;
  while (i + 1 < path.act.length && path.act[i + 1].lv <= level) i++;
  return i;
}

/** Allocated nodes after step `cursor`, as node -> weapon set (refunds removed). */
export function stateAt(path: PathData, cursor: number): Map<number, number> {
  const have = new Map<number, number>();
  for (const step of path.act.slice(0, cursor + 1)) {
    if (step.t === 'a') have.set(step.n, step.set);
    else for (const [node] of step.nodes) have.delete(node);
  }
  return have;
}

/** [name, stats] of a node, falling back to its type for unnamed ones. */
export function nodeInfo(tree: TreeData, path: PathData, node: number): [string, string[]] {
  return path.info[node] ?? [KIND_NAME[tree.n[node][2]], []];
}

/** Preview card of a node. Keystones and jewel sockets can't take weapon set points. */
export function nodeCard(tree: TreeData, path: PathData, node: number): PreviewCard {
  const [name, mods] = nodeInfo(tree, path, node);
  const kind = tree.n[node][2];
  const text = 'KJ'.includes(kind) ? 'Needs a normal level-up point, not a weapon set point.' : undefined;
  return { kind: 'passive', name, type: KIND_NAME[kind], mods, text };
}

/** Points used per weapon set: shared points plus the fullest set. */
export function pointsIn(have: Map<number, number>): number {
  const count = [0, 0, 0, 0];
  for (const set of have.values()) count[set]++;
  return count[0] + Math.max(count[1], count[2], count[3]);
}

/** Indexes of the next `count` allocation steps after `cursor`. */
export function nextAdds(path: PathData, cursor: number, count: number): number[] {
  const out: number[] = [];
  for (let i = cursor + 1; i < path.act.length && out.length < count; i++) if (path.act[i].t === 'a') out.push(i);
  return out;
}

/** Node a path step is about: the first one for a refund, the class start before step 0. */
export function focusNode(path: PathData, cursor: number): number {
  const step = path.act[cursor];
  if (!step) return path.start;
  return step.t === 'a' ? step.n : step.nodes[0][0];
}

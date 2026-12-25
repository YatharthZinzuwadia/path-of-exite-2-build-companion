// Data integrity check. Run with `node tools/check.mjs`; exits non-zero and lists every problem.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Run the browser data files in a sandbox with a stand-in `window`.
const sandbox = vm.createContext({ window: {} });
for (const file of ['data/tree.js', 'data/paths.js', 'js/content.js']) {
  vm.runInContext(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), sandbox, { filename: file });
}
const { TREE_DATA: tree, PATH_DATA: paths } = sandbox.window;
const { BUILDS, ACTS, SUP, SCORES } = vm.runInContext('({ BUILDS, ACTS, SUP, SCORES })', sandbox);

const problems = [];
// Records a problem when the condition is false.
const need = (ok, message) => { if (!ok) problems.push(message); };

// Neighbour lists from the drawn edges.
const adjacent = tree.n.map(() => []);
for (const [a, b] of tree.e) { adjacent[a].push(b); adjacent[b].push(a); }

// Size of the part of `nodes` that connects back to the class start.
function reachable(nodes, start) {
  const seen = new Set();
  const stack = [start];
  while (stack.length) {
    for (const next of adjacent[stack.pop()]) {
      if (nodes.has(next) && !seen.has(next)) { seen.add(next); stack.push(next); }
    }
  }
  return seen.size;
}

for (const [build, data] of Object.entries(paths)) {
  const have = new Map();   // node -> weapon set (0 = shared)
  let level = 1;
  data.act.forEach((action, step) => {
    const where = `${build} step ${step + 1}`;
    need(action.lv >= level && action.lv <= 100, `${where}: level ${action.lv} is out of order or above 100`);
    level = action.lv;
    if (action.t === 'a') {
      need(Boolean(tree.n[action.n]), `${where}: unknown node`);
      need(!have.has(action.n), `${where}: node is already allocated`);
      // A new node must touch the start, a shared node, or a node of its own set.
      const touches = adjacent[action.n]?.some(x => x === data.start || have.get(x) === 0 || (action.set && have.get(x) === action.set));
      need(touches, `${where}: ${data.info[action.n]?.[0] ?? 'node'} is not connected`);
      have.set(action.n, action.set);
    } else {
      for (const [node] of action.nodes) need(have.delete(node), `${where}: refunds a node that is not allocated`);
      // After a refund nothing may be left floating in any weapon set.
      for (const set of [1, 2, 3]) {
        const nodes = new Set([...have].filter(([, s]) => s === 0 || s === set).map(([n]) => n));
        need(reachable(nodes, data.start) === nodes.size, `${where}: refund leaves weapon set ${set} disconnected`);
      }
    }
  });
}

for (const [id, build] of Object.entries(BUILDS)) {
  need(Boolean(paths[id]), `${id}: no passive path`);
  for (const stage of build.stages) {
    // Every stage needs all four stage-keyed sections.
    for (const section of ['loadout', 'rot', 'gear', 'spirit']) need(Boolean(build[section][stage.id]), `${id}: ${section} is missing stage ${stage.id}`);
    for (const slot of build.loadout[stage.id] ?? []) {
      need(Boolean(build.skills[slot.s]), `${id}: skill "${slot.s}" is not listed in skills`);
      for (const support of slot.sup) need(support in SUP, `${id}: support "${support}" is not listed in SUP`);
    }
  }
}

// Checklist ids are what gets saved, so they must be unique.
const ids = ACTS.flatMap(act => act.items.map(item => item[0]));
need(new Set(ids).size === ids.length, 'ACTS: duplicate checklist id');
for (const [metric, ...scores] of SCORES) need(scores.length === 2 && scores.every(v => v >= 0 && v <= 10), `SCORES: bad row "${metric}"`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${Object.values(paths).map(p => p.act.length).join(' + ')} passive steps, ${ids.length} checklist items`);

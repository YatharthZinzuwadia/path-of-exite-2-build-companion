// Data integrity check. Run with `node tools/check.mjs`; exits non-zero and lists every problem.
import { readFileSync } from 'node:fs';
import { BUILDS } from '../src/data/builds/index.ts';
import { ACTS, ASCEND_BY } from '../src/data/campaign.ts';
import { ANSWERS, FACTS } from '../src/data/compare.ts';
import { BASES, MISSING, ORBS, SORT, SPARE, SUPPLIES, UNLOCKS } from '../src/data/loot.ts';
import { FREE_GEMS, ITEMS, LOOK, PICKS, ROUTE, TASKS, VENDORS } from '../src/data/where.ts';
import { NOTHING_FOUND, SECRETS } from '../src/data/secrets.ts';
import { SUP } from '../src/data/supports.ts';

const json = (file) => JSON.parse(readFileSync(new URL(`../src/data/${file}`, import.meta.url), 'utf8'));
const tree = json('tree.json');
const classes = json('classes.json');

const problems = [];
// Records a problem when the condition is false.
const need = (ok, message) => { if (!ok) problems.push(message); };
const unique = (list) => new Set(list).size === list.length;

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

// Walks one build's passive path point by point.
function checkPath(build, data) {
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
  return data.act.length;
}

const steps = BUILDS.map((build) => {
  const { id } = build;
  const owner = classes.find((c) => c.id === build.classId);
  need(owner?.name === build.cls, `${id}: class "${build.cls}" does not match classId`);
  need(owner?.ascendancies.some((a) => a.id === build.ascendancyId && a.name === build.ascendancy), `${id}: ascendancy "${build.ascendancy}" does not match ascendancyId`);

  // Stages must cover levels 1 to 100 without gaps or overlaps.
  let next = 1;
  for (const stage of build.stages) {
    need(stage.from === next, `${id}: stage ${stage.id} should start at level ${next}`);
    next = stage.to + 1;
    // Every stage needs all four stage-keyed sections.
    for (const section of ['loadout', 'rot', 'gear', 'spirit']) need(Boolean(build[section][stage.id]), `${id}: ${section} is missing stage ${stage.id}`);
    // The Now tab always shows these two rotations.
    for (const fight of ['Packs', 'Bosses']) need(Boolean(build.rot[stage.id]?.[fight]), `${id}: stage ${stage.id} has no "${fight}" rotation`);
    for (const slot of build.loadout[stage.id] ?? []) {
      need(Boolean(build.skills[slot.s]), `${id}: skill "${slot.s}" is not listed in skills`);
      for (const support of slot.sup) need(support in SUP, `${id}: support "${support}" is not listed in SUP`);
    }
  }
  need(next === 101, `${id}: stages should end at level 100`);
  // Side notes must point at a real stage or ascendancy row, and every source must be a link.
  const stageIds = build.stages.map((s) => s.id);
  for (const stageId of [...Object.keys(build.stageNotes ?? {}), ...Object.keys(build.rotNotes ?? {})]) need(stageIds.includes(stageId), `${id}: note for unknown stage ${stageId}`);
  for (const row of Object.keys(build.ascNotes ?? {})) need(Boolean(build.asc[row]), `${id}: note for unknown ascendancy row ${row}`);
  const notes = [build.stageNotes, build.rotNotes, build.ascNotes].flatMap((set) => Object.values(set ?? {}));
  for (const [url] of [...build.sources, ...notes.map((n) => n.source)]) need(url.startsWith('https://'), `${id}: source "${url}" is not a link`);
  for (const name of Object.keys(build.shortNames ?? {})) need(Boolean(build.skills[name]), `${id}: shortNames has unknown skill "${name}"`);
  for (const act of ACTS) need(Boolean(build.milestones[act.id]), `${id}: milestones is missing ${act.id}`);
  need(build.asc.length === ASCEND_BY.length, `${id}: asc needs ${ASCEND_BY.length} rows`);
  // Every gem, support and unique needs its preview card.
  const previews = json(`previews/${id}.json`);
  const named = [...Object.keys(build.skills), ...Object.values(build.loadout).flat().flatMap((slot) => slot.sup), ...build.uniques.map(([item]) => item.replace(/ ×\d+$/, ''))];
  for (const name of new Set(named)) need(name in previews, `${id}: no preview card for "${name}". Run tools/previews.py (docs/updating.md)`);
  return checkPath(id, json(`paths/${id}.json`));
});
need(unique(BUILDS.map((b) => b.id)) && unique(BUILDS.map((b) => b.slug)), 'BUILDS: duplicate id or slug');

// Checklist ids are what gets saved, so they must be unique.
const ids = ACTS.flatMap(act => act.items.map(item => item[0]));
need(unique(ids), 'ACTS: duplicate checklist id');
// Every fact on the Verdict tab needs a source.
for (const fact of FACTS) need(fact.duel && fact.monk && fact.sources.length > 0 && fact.sources.every(([url]) => url.startsWith('https://')), `FACTS: "${fact.label}" lacks a value or source`);
need(unique(ANSWERS.map(([question]) => question)), 'ANSWERS: duplicate question');

// Everything with a location must point to a real area, a real checklist item and a source.
const areas = new Set(json('areas.json').map(([, , name]) => name));
const freeGems = Object.values(FREE_GEMS).flat();
for (const id of Object.keys(TASKS)) need(ids.includes(id), `TASKS: unknown checklist id "${id}"`);
need(unique([...ids, ...freeGems.map((gem) => gem.id)]), 'FREE_GEMS: duplicate id');
for (const { area } of [...Object.values(TASKS), ...freeGems, ...Object.values(ROUTE).flatMap((route) => route.stops)]) need(!area || areas.has(area), `where.ts: unknown area "${area}"`);
for (const { of } of Object.values(PICKS)) for (const id of Object.keys(of)) need(id in TASKS, `where.ts: unknown pick "${id}"`);
for (const area of Object.keys(LOOK)) need(areas.has(area), `where.ts: unknown area "${area}"`);
const sourced = [...Object.values(ITEMS), ...Object.values(TASKS), ...freeGems, ...[SPARE, MISSING, VENDORS, SUPPLIES, UNLOCKS, BASES, ORBS].flatMap((acts) => Object.values(acts).flat()), ...SORT.campaign, ...SORT.maps];
for (const { text, source } of sourced) need(source?.[0]?.startsWith('https://'), `where.ts or loot.ts: no source for "${text}"`);

// Secrets: real campaign areas, steps to follow, linked sources, and ids no other tick uses.
const secrets = Object.entries(SECRETS).flatMap(([act, list]) => list.map((secret) => ({ ...secret, act })));
need(unique([...ids, ...freeGems.map((gem) => gem.id), ...secrets.map(({ id }) => id)]), 'SECRETS: duplicate id');
for (const { id, act, area, steps, sources } of secrets) {
  need(act === 'maps' || areas.has(area), `SECRETS: ${id} has unknown area "${area}"`);
  need(/^s-[a-z0-9-]+$/.test(id), `SECRETS: id "${id}" should look like s-1-name`);
  need(steps.length > 0, `SECRETS: ${id} has no steps`);
  need(sources.length > 0 && sources.every(([url]) => url.startsWith('https://')), `SECRETS: ${id} has no linked source`);
}
for (const [act, list] of Object.entries(NOTHING_FOUND)) for (const area of list) need(act === 'maps' || (areas.has(area) && !secrets.some((secret) => secret.area === area)), `NOTHING_FOUND: "${area}" is unknown or has a secret`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${steps.join(' + ')} passive steps, ${ids.length} checklist items, ${secrets.length} secrets, ${classes.length} classes`);

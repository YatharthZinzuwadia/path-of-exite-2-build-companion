// Data integrity check. Run with `node tools/check.mjs`; exits non-zero and lists every problem.
import { readFileSync } from 'node:fs';
import { BUILDS } from '../src/data/builds/index.ts';
import { ACTS, ASCEND_BY } from '../src/data/campaign.ts';
import { COMPARE } from '../src/data/compare.ts';
import { BASES, MISSING, ORBS, SORT, REMNANT_ORDERS, SPARE, UNLOCKS } from '../src/data/loot.ts';
import { CUTS, FREE_GEMS, ITEMS, LOOK, PICKS, REMNANTS, ROUTE, TASKS, VENDORS } from '../src/data/where.ts';
import { ACTIVITIES, LINKS } from '../src/data/activities.ts';
import { AREA_NOTES } from '../src/data/area-notes.ts';
import { FARMING } from '../src/data/farming.ts';
import { ITEM_PLANS } from '../src/data/found/index.ts';
import { gemWorksWith } from '../src/lib/items.ts';
import { rowsFor } from '../src/lib/where.ts';
import { HOW, THINGS } from '../src/data/how.ts';
import { SUP } from '../src/data/supports.ts';
import { AREA_LIST, bossId, builtIn } from '../src/lib/areas.ts';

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
for (const { id, why } of BUILDS) {
  need(COMPARE[id], `COMPARE: nothing about ${id}`);
  for (const [fact, [value, source]] of Object.entries(COMPARE[id]?.facts ?? {})) need(value && source[0].startsWith('https://'), `COMPARE ${id}: "${fact}" lacks a value or source`);
  need(why.length > 0 && why.every(({ source }) => source[0].startsWith('https://')), `${id}: no sourced reason to play it`);
}
// Every build has the same features: a list of what to cut, quest picks, answers for found items, and an order for each runic stone.
for (const { id } of BUILDS) {
  need(CUTS[id] && ['act1', 'act2', 'act3', 'act4'].every((act) => CUTS[id][act]?.length), `CUTS: ${id} misses an act`);
  need(PICKS[id], `PICKS: nothing for ${id}`);
  need(ITEM_PLANS[id], `ITEM_PLANS: nothing for ${id}`);
  for (const [act, rows] of Object.entries(REMNANT_ORDERS)) {
    for (const what of new Set(rows.map((row) => row.what))) need(rowsFor(rows, id).some((row) => row.what === what), `REMNANT_ORDERS ${act}: no order for ${id} at "${what}"`);
  }
  for (const [name, table] of Object.entries({ SPARE, BASES, ORBS, MISSING })) {
    for (const [act, rows] of Object.entries(table)) need(rowsFor(rows, id).length > 0, `${name} ${act}: nothing for ${id}`);
  }
}

// Everything with a location must point to a real area, a real checklist item and a source.
const areas = new Set(AREA_LIST.map(({ name }) => name));
const freeGems = Object.values(FREE_GEMS).flat();
for (const id of Object.keys(TASKS)) need(ids.includes(id), `TASKS: unknown checklist id "${id}"`);
need(unique([...ids, ...freeGems.map((gem) => gem.id)]), 'FREE_GEMS: duplicate id');
for (const { area } of [...Object.values(TASKS), ...freeGems, ...Object.values(ROUTE).flatMap((route) => route.stops)]) need(!area || areas.has(area), `where.ts: unknown area "${area}"`);
for (const { of } of Object.values(PICKS)) for (const id of Object.keys(of)) need(id in TASKS, `where.ts: unknown pick "${id}"`);
for (const area of Object.keys(LOOK)) need(areas.has(area), `where.ts: unknown area "${area}"`);
const sourced = [...Object.values(ITEMS), ...Object.values(TASKS), ...freeGems, ...[SPARE, MISSING, VENDORS, REMNANT_ORDERS, UNLOCKS, BASES, ORBS].flatMap((acts) => Object.values(acts).flat()), ...SORT.campaign, ...SORT.maps];
for (const { text, source } of sourced) need(source?.[0]?.startsWith('https://'), `where.ts or loot.ts: no source for "${text}"`);

// Activities: real areas, sources, and ids no other tick uses. An entry may replace a checklist item, gem or boss of its own area.
const activities = Object.values(ACTIVITIES).flat();
need(unique(activities.map(({ id }) => id)), 'ACTIVITIES: duplicate id');
const known = new Map(AREA_LIST.flatMap(({ name }) => builtIn(name)).map((item) => [item.id, item.area]));
for (const { id, area, name, steps, sources } of activities) {
  need(areas.has(area), `ACTIVITIES: ${id} has unknown area "${area}"`);
  need(known.get(id) === area || (!known.has(id) && /^x-[a-z0-9-]{1,60}$/.test(id)), `ACTIVITIES: id "${id}" should look like x-1-name, or be the id of what it replaces`);
  need(steps.length > 0, `ACTIVITIES: ${id} has no steps`);
  need(sources.length > 0 && sources.every(([url]) => url.startsWith('https://')), `ACTIVITIES: ${id} has no linked source`);
  need(id === bossId(name) || !known.has(bossId(name)), `ACTIVITIES: ${id} should have the id ${bossId(name)}, the boss it describes`);
}
for (const name of [...Object.keys(REMNANTS), ...Object.keys(AREA_NOTES)]) need(areas.has(name), `where.ts or area-notes.ts: unknown area "${name}"`);
for (const name of LINKS.flat()) need(areas.has(name), `LINKS: unknown area "${name}"`);

// Farming: real areas and sources.
for (const { name, source, farms, rest } of FARMING) {
  for (const row of rest) need(row.source[0].startsWith('https://'), `FARMING ${name}: "${row.what}" has no linked source`);
  need(source[0].startsWith('https://'), `FARMING ${name}: no linked source`);
  need(unique(farms.map(({ goal }) => goal)), `FARMING ${name}: a goal is listed twice`);
  for (const { goal, area, steps, sources } of farms) {
    need(!area || areas.has(area), `FARMING ${name}: unknown area "${area}"`);
    need(steps.length > 0 && sources.length > 0 && sources.every(([url]) => url.startsWith('https://')), `FARMING ${name}: "${goal}" lacks steps or a source`);
  }
}

// Plans for found items: real kinds, gems that work with them, and levels without overlaps.
const itemRows = json('items.json');
const kinds = new Map(itemRows.map(([kind, , , , , slot]) => [kind, slot]));
const kindOf = new Map(itemRows.map(([kind, name]) => [name, kind]));
for (const [id, plans] of Object.entries(ITEM_PLANS)) {
  const cards = json(`previews/${id}.json`);
  need(unique(plans.map(({ type }) => type)), `ITEM_PLANS ${id}: a kind is listed twice`);
  // Every kind needs an answer, so that a search never ends in nothing. Things to wear may follow later, but then all of them.
  const armour = plans.some(({ type }) => kinds.get(type));
  for (const [kind, slot] of kinds) need((slot && !armour) || plans.some(({ type }) => type === kind), `ITEM_PLANS ${id}: no plan for "${kind}"`);
  for (const plan of plans) {
    need(kinds.has(plan.type), `ITEM_PLANS ${id}: unknown kind "${plan.type}"`);
    for (const { name } of plan.named ?? []) need(kindOf.get(name) === plan.type, `ITEM_PLANS ${id}: "${name}" is not a ${plan.type}`);
    for (const order of [plan, ...plan.named ?? []]) {
      const { name, verdict, level, tiers = [], sources } = order;
      const where = `ITEM_PLANS ${id} ${name ?? plan.type}`;
      need(['until', 'if', 'later'].includes(verdict) === Boolean(level), `${where}: "until", "if" and "later" need a level, and only they`);
      need((verdict === 'if') === Boolean(order.times), `${where}: "if" needs times, and only there`);
      need(sources.length > 0 && sources.every(([url]) => url.startsWith('https://')), `${where}: no linked source`);
      need(plan.verdict !== 'if' || verdict === 'no' || tiers.length > 0, `${where}: no skills listed`);
      tiers.forEach(({ from, to, slots }, i) => {
        need(from <= to && (i === 0 || from > tiers[i - 1].to), `${where}: levels ${from} to ${to} overlap`);
        for (const { s, sup, on } of slots) {
          need(cards[s]?.kind === 'gem', `${where}: no gem card for "${s}". Run tools/previews.py`);
          need(gemWorksWith(cards[s]?.weapon, on ?? plan.type), `${where}: ${s} needs ${cards[s]?.weapon}`);
          // A gem you can't use yet at the end of the range is a mistake.
          need((cards[s]?.levels?.[(cards[s].tier ?? 1) - 1] ?? 1) <= to, `${where}: ${s} unlocks after level ${to}`);
          for (const support of sup) need(support in SUP && support in cards, `${where}: support "${support}" is unknown or has no card`);
        }
      });
    }
  }
}

// Steps belong to a checklist item or free gem, and every checklist item has them unless it is a choice (e9).
for (const id of Object.keys(HOW)) need(ids.includes(id) || freeGems.some((gem) => gem.id === id), `HOW: unknown id "${id}"`);
for (const id of ids) need(HOW[id] || id === 'e9', `HOW: checklist item ${id} has no steps`);
for (const [name, { area }] of Object.entries(THINGS)) need(!area || areas.has(area), `THINGS: "${name}" has unknown area "${area}"`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${steps.join(' + ')} passive steps, ${ids.length} checklist items, ${activities.length} activities, ${classes.length} classes`);

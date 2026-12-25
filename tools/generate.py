#!/usr/bin/env python3
"""Rebuilds the generated JSON in src/data from tools/trees.txt and Path of Building game data.

Writes tree.json, paths/<build>.json, classes.json and respec.json.

Usage: python3 tools/generate.py <path to a PathOfBuilding-PoE2 checkout> [--tree-version 1_0]
"""
import argparse
import json
import math
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# One entry per build guide. stages: tree names in trees.txt, or 'bridge' to pre-spend points of the next tree.
# stage_levels: earliest level of a stage. shared: ignore weapon sets in the first stage.
BUILDS = {
    'duel': {'class': 'Duelist', 'ascendancy': 'Master at Arms',
             'stages': ['duel.two-hander', 'bridge', 'duel.swap', 'duel.endgame'], 'stage_levels': {2: 41},
             'attributes': ['duel.attributes'], 'class_options': True},
    'monk': {'class': 'Monk', 'ascendancy': 'Acolyte of Chayula',
             'stages': ['monk.campaign', 'monk.mapping', 'monk.minmax'], 'stage_levels': {}, 'shared': True,
             'attributes': ['monk.campaign-attributes', 'monk.attributes'], 'class_options': False},
    'druid': {'class': 'Druid', 'ascendancy': 'Shaman',
              'stages': ['druid.plants'], 'stage_levels': {}, 'shared': True,
              'attributes': ['druid.plants-attributes'], 'class_options': True},
}

# Campaign weapon set points: (character level reached, total earned by then). Estimated from quest order.
QUEST_POINTS = [(10, 2), (13, 4), (22, 6), (29, 8), (34, 10), (44, 12), (47, 16), (56, 18), (59, 20), (63, 22), (64, 24)]

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('pob', type=Path, help='PathOfBuilding-PoE2 checkout')
parser.add_argument('--tree-version', default='1_0', help='folder under src/TreeData')
args = parser.parse_args()

tree_data = json.loads((args.pob / 'src/TreeData' / args.tree_version / 'tree.json').read_text(encoding='utf-8'))
NODES = tree_data['nodes']

# Class name -> start node id. Two classes share each start.
CLASS_START = {name: key for key, node in NODES.items() for name in node.get('classesStart', [])}
START = {build: CLASS_START[conf['class']] for build, conf in BUILDS.items()}

# Refund gold price per point, indexed by level - 1.
misc = (args.pob / 'src/Data/Misc.lua').read_text(encoding='utf-8')
RESPEC = [int(x) for x in misc.split('data.goldRespecPrices = {')[1].split('}')[0].split(',') if x.strip()]

# Undirected neighbour lists.
ADJ = defaultdict(set)
for key, node in NODES.items():
    for link in node.get('connections', []):
        ADJ[key].add(str(link['id']))
        ADJ[str(link['id'])].add(key)


def read_inputs():
    """Return ({name: [(node, weapon set)]}, {name: {node: attribute choice}})."""
    trees, attrs = {}, {}
    for line in (ROOT / 'tools/trees.txt').read_text(encoding='utf-8').splitlines():
        if not line or line.startswith('#'):
            continue
        name, body = line.split('|')
        if name.endswith('attributes'):
            attrs[name] = {k: int(v) for k, v in (t.split('=') for t in body.split())}
        else:
            trees[name] = [(t.split('.')[0], int(t.split('.')[1]) if '.' in t else 0) for t in body.split()]
    return trees, attrs


def is_ascendancy(node):
    return bool(NODES.get(node, {}).get('ascendancyName'))


def reach(have, start):
    """Nodes of `have` that connect back to the class start."""
    seen, stack = set(), [start]
    while stack:
        for nxt in ADJ[stack.pop()]:
            if nxt in have and nxt not in seen:
                seen.add(nxt)
                stack.append(nxt)
    return seen


def connected(have, start):
    """True if, in every weapon set, all shared and set nodes still reach the start."""
    for weapon_set in (1, 2, 3):
        nodes = {i for i, s in have.items() if s in (0, weapon_set)}
        if len(reach(nodes, start)) != len(nodes):
            return False
    return True


def orphans(have, removed, start):
    """Nodes that would be cut off if `removed` were refunded."""
    rest = dict(have)
    rest.pop(removed)
    lost = set()
    for weapon_set in (1, 2, 3):
        nodes = {i for i, s in rest.items() if s in (0, weapon_set)}
        lost |= nodes - reach(nodes, start)
    return lost


def plan(current, target, start):
    """Order the change from one tree to the next as (refunds, additions), never breaking a path."""
    wanted = {(i, s) for i, s in target if not is_ascendancy(i)}
    have = {i: s for i, s in current if not is_ascendancy(i)}
    pending = list(reversed([i for i, s in have.items() if (i, s) not in wanted]))
    refunds = []
    while pending:
        for node in pending:
            rest = dict(have)
            weapon_set = rest.pop(node)
            if connected(rest, start):
                have = rest
                refunds.append((node, weapon_set))
                pending.remove(node)
                break
        else:
            # Nothing can go yet: refund a kept node hanging off one of them; it is re-added afterwards.
            for node in pending:
                free = None
                for orphan in sorted(orphans(have, node, start)):
                    rest = dict(have)
                    rest.pop(orphan)
                    if connected(rest, start):
                        free = orphan
                        break
                if free:
                    refunds.append((free, have.pop(free)))
                    if free in pending:
                        pending.remove(free)
                    break
            else:
                raise SystemExit('No valid refund order: check tools/trees.txt')

    adds = [(i, s) for i, s in target if not is_ascendancy(i) and have.get(i) != s]
    ordered = []
    while adds:
        for index, (node, weapon_set) in enumerate(adds):
            usable = {x for x, s in have.items() if s == 0 or (weapon_set and s == weapon_set)}
            if start in ADJ[node] or ADJ[node] & usable:
                have[node] = weapon_set
                ordered.append((node, weapon_set))
                adds.pop(index)
                break
        else:
            raise SystemExit('A node has no path from the start: check tools/trees.txt')
    return refunds, ordered


def quest_points(level):
    return max([0] + [points for at, points in QUEST_POINTS if level >= at])


def points_used(have):
    return max(sum(1 for v in have.values() if v in (0, s)) for s in (1, 2, 3))


def level_needed(have, build):
    """Lowest level with enough points for this allocation."""
    shared = sum(1 for v in have.values() if v == 0)
    largest_set = max(sum(1 for v in have.values() if v == s) for s in (1, 2, 3))
    for level in range(1, 101):
        # Master at Arms (from level 30): +1 point, and 6 normal points become weapon set points.
        maa = BUILDS[build]['ascendancy'] == 'Master at Arms' and level >= 30
        normal = (level - 1) + (1 - 6 if maa else 0)
        weapon = quest_points(level) + (6 if maa else 0)
        if largest_set + max(0, shared - normal) <= weapon:
            return level
    return 101


def build_path(build, stages, stage_levels):
    """Turn a list of stage trees into ordered refund and allocate actions."""
    start = START[build]
    have, actions, level = {}, [], 1
    for index, target in enumerate(stages):
        if target == 'bridge':
            # Spend up to 12 shared points of the next tree early, before the refund that needs them.
            candidates = [(i, s) for i, s in stages[index + 1] if not is_ascendancy(i) and s == 0 and i not in have]
            trial, adds, refunds = dict(have), [], []
            while candidates and len(adds) < 12:
                for k, (node, _) in enumerate(candidates):
                    if start in ADJ[node] or ADJ[node] & set(trial):
                        trial[node] = 0
                        adds.append((node, 0))
                        candidates.pop(k)
                        break
                else:
                    break
        else:
            refunds, adds = plan(list(have.items()), target, start)
        floor = max(level, stage_levels.get(index, level))
        if refunds:
            for node, _ in refunds:
                have.pop(node)
            actions.append({'t': 'r', 's': index, 'lv': floor, 'nodes': [list(r) for r in refunds],
                            'gold': RESPEC[floor - 1] * len(refunds)})
            level = floor
        for node, weapon_set in adds:
            have[node] = weapon_set
            level = max(floor, level_needed(have, build), level)
            actions.append({'t': 'a', 's': index, 'lv': level, 'id': node, 'set': weapon_set, 'k': points_used(have)})
        assert connected(have, start), f'{build} stage {index} is not connected'
        print(f'{build} stage {index}: {len(refunds)} refunds, {len(adds)} adds, {points_used(have)} points, level {level}')
    return actions


def describe(node_id, choices, class_name):
    """[name, stats] for one node, applying class and attribute choices."""
    node = NODES[node_id]
    name, stats = node.get('name', '?'), node.get('stats', [])
    options = node.get('options')
    if class_name and isinstance(options, dict) and class_name in options:
        name = options[class_name].get('name', name)
        stats = options[class_name].get('stats', stats)
    if name == 'Attribute':
        attribute = {0: 'Strength', 1: 'Dexterity', 2: 'Intelligence'}.get(choices.get(node_id))
        return ['Attribute: ' + (attribute[:3] if attribute else 'any'),
                ['+5 to ' + (attribute or 'the attribute your gear needs')]]
    if isinstance(options, list):
        choice = choices.get(node_id)
        if choice is not None and choice < len(options):
            name = options[choice]['name']
            stats = options[choice].get('stats', stats)
    if node.get('isJewelSocket'):
        name = 'Jewel socket'
    return [name, stats]


def kind(node_id):
    """K keystone, N notable, J jewel socket, A attribute, s small."""
    node = NODES[node_id]
    for flag, letter in (('isKeystone', 'K'), ('isNotable', 'N'), ('isJewelSocket', 'J'), ('isAttribute', 'A')):
        if node.get(flag):
            return letter
    return 's'


trees, attrs = read_inputs()
actions_of = {}
for build, conf in BUILDS.items():
    stages = [name if name == 'bridge' else trees[name] for name in conf['stages']]
    if conf.get('shared'):
        stages[0] = [(i, 0) for i, _ in stages[0]]
    actions_of[build] = build_path(build, stages, conf['stage_levels'])

# ---------- geometry ----------
constants = tree_data['constants']
RADII, ANGLES, GROUPS = constants['orbitRadii'], constants['orbitAnglesByOrbit'], tree_data['groups']
used = {a['id'] for actions in actions_of.values() for a in actions if a['t'] == 'a'} | set(START.values())

keep = {}
for key, node in NODES.items():
    if node.get('ascendancyName') or node.get('isOnlyImage') or not node.get('group'):
        continue
    if node.get('unlockConstraint') and key not in used:
        continue
    group = GROUPS[node['group'] - 1]
    orbit = node.get('orbit', 0)
    angle = ANGLES[orbit][node.get('orbitIndex', 0)]
    keep[key] = (group['x'] + math.sin(angle) * RADII[orbit], group['y'] - math.cos(angle) * RADII[orbit], node)

edges, seen = [], set()
for key, (x, y, node) in keep.items():
    for link in node.get('connections', []):
        other = str(link['id'])
        if other not in keep or (other, key) in seen or other == key:
            continue
        seen.add((key, other))
        x2, y2, node2 = keep[other]
        orbit = link.get('orbit', 0)
        arc = None
        if orbit and abs(orbit) < len(RADII) and RADII[abs(orbit)]:
            # Curved link: find the circle centre from its radius and bend direction.
            radius = RADII[abs(orbit)]
            dx, dy = x2 - x, y2 - y
            distance = math.hypot(dx, dy)
            if 0 < distance < radius * 2:
                perp = math.sqrt(radius * radius - distance * distance / 4) * (1 if orbit > 0 else -1)
                arc = [key, other, round(x + dx / 2 + perp * (dy / distance)),
                       round(y + dy / 2 - perp * (dx / distance)), radius]
        elif node['group'] == node2['group'] and node.get('orbit') == node2.get('orbit') and orbit == 0 and node.get('orbit'):
            # Neighbours on the same ring follow the ring.
            group = GROUPS[node['group'] - 1]
            arc = [key, other, round(group['x']), round(group['y']), RADII[node['orbit']]]
        edges.append(arc or [key, other])

# ---------- output: compact indexes instead of node ids ----------
ids = list(keep)
index_of = {key: i for i, key in enumerate(ids)}


def node_info(actions, choices, class_name):
    """Name and stats for every allocated, notable, keystone or socket node."""
    taken = {a['id'] for a in actions if a['t'] == 'a'} | used
    return {index_of[k]: describe(k, choices, class_name) for k in ids
            if k in taken or NODES[k].get('isNotable') or NODES[k].get('isKeystone') or NODES[k].get('isJewelSocket')}


def to_indexes(actions):
    for action in actions:
        if action['t'] == 'a':
            action['n'] = index_of[action.pop('id')]
        else:
            action['nodes'] = [[index_of[i], s] for i, s in action['nodes']]
    return actions


def ascendancy(name, variant=None):
    """Notables (with their choices) and merged small passives of one ascendancy.

    A variant such as Abyssal Lich swaps some nodes of the ascendancy it replaces.
    """
    notables, small = [], {}
    for key, node in sorted(NODES.items(), key=lambda item: item[1].get('name', '')):
        if node.get('ascendancyName') != name or node.get('isAscendancyStart'):
            continue
        options = node.get('options')
        swap = options.get(variant, {}) if variant and isinstance(options, dict) else {}
        title, stats = swap.get('name', node.get('name', '?')), swap.get('stats', node.get('stats', []))
        if any('to reveal new Passive Skills' in stat for stat in stats):
            continue  # Placeholder slots, not passives of their own.
        if node.get('isNotable'):
            choices = [{'name': o['name'], 'stats': o.get('stats', [])} for o in options] if isinstance(options, list) else []
            notables.append({'name': title, 'stats': stats, 'choices': choices})
        else:
            for stat in stats:
                small[stat] = small.get(stat, 0) + 1
    return {'notables': sorted(notables, key=lambda n: n['name']), 'small': [[s, n] for s, n in small.items()]}


def slug(name):
    return name.lower().replace("'", '').replace(' ', '-')


classes = []
for entry in sorted(tree_data['classes'], key=lambda c: c['name']):
    ascendancies = []
    for asc in entry['ascendancies']:
        base = asc.get('replace')
        ascendancies.append({'id': slug(asc['name']), 'name': asc['name'], 'variantOf': base,
                             **ascendancy(base or asc['name'], asc['name'] if base else None)})
    classes.append({'id': slug(entry['name']), 'name': entry['name'], 'str': entry['base_str'], 'dex': entry['base_dex'],
                    'int': entry['base_int'], 'ascendancies': ascendancies})

OUT = ROOT / 'src/data'


def write(name, data):
    """Write compact JSON; compact because the browser downloads the tree and paths."""
    (OUT / name).parent.mkdir(parents=True, exist_ok=True)
    (OUT / name).write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')


write('tree.json', {'n': [[round(keep[k][0]), round(keep[k][1]), kind(k)] for k in ids],
                    'e': [[index_of[e[0]], index_of[e[1]]] + e[2:] for e in edges]})
for build, conf in BUILDS.items():
    choices = {k: v for name in conf['attributes'] for k, v in attrs[name].items()}
    info = node_info(actions_of[build], choices, conf['class'] if conf['class_options'] else None)
    write(f'paths/{build}.json', {'start': index_of[START[build]], 'act': to_indexes(actions_of[build]), 'info': info})
write('classes.json', classes)
write('respec.json', RESPEC)
print('wrote src/data')

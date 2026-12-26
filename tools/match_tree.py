#!/usr/bin/env python3
"""Turns a guide's list of passive names into node ids for trees.txt.

Guides print "1 Projectile Damage, 2 ...": many nodes share a name, so this looks for every order in which
each named node touches one that is already taken. It prints how many fit, and what differs between them.

Usage: python3 tools/match_tree.py <PathOfBuilding-PoE2 checkout> <class> <names file> [--tree-version 1_0]
Names file: one name per line or split by ';', 'Name*3' repeats, attributes as Strength, Dexterity or Intelligence.
"""
import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path

ATTRIBUTES = ['Strength', 'Dexterity', 'Intelligence']
LIMIT = 50  # enough to see where the alternatives differ

parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
parser.add_argument('pob', type=Path)
parser.add_argument('class_name')
parser.add_argument('names', type=Path)
parser.add_argument('--tree-version', default='1_0')
args = parser.parse_args()
sys.setrecursionlimit(10000)

nodes = json.loads((args.pob / 'src/TreeData' / args.tree_version / 'tree.json').read_text(encoding='utf-8'))['nodes']
starts = {key for key, node in nodes.items() if node.get('classesStart')}
start = next(key for key in starts if args.class_name in nodes[key]['classesStart'])
links = defaultdict(set)
for key, node in nodes.items():
    for link in node.get('connections', []):
        other = str(link['id'])
        if other in nodes and not node.get('ascendancyName') and not nodes[other].get('ascendancyName'):
            links[key].add(other)
            links[other].add(key)

names = []
for entry in args.names.read_text(encoding='utf-8').replace('\n', ';').split(';'):
    if entry.strip():
        name, _, times = entry.strip().partition('*')
        names += [name.strip()] * int(times or 1)

found, tried, furthest = [], set(), []


def search(taken, order):
    """Depth first: add a neighbour with the next name. `tried` skips sets of nodes that already failed or matched."""
    global furthest
    if len(order) > len(furthest):
        furthest = order
    if len(found) >= LIMIT or taken in tried:
        return
    tried.add(taken)
    if len(order) == len(names):
        found.append(order)
        return
    name = names[len(order)]
    name = 'Attribute' if name in ATTRIBUTES else name
    for node in sorted({n for t in taken for n in links[t]} - taken - starts):
        if nodes[node].get('name') == name and not nodes[node].get('isOnlyImage'):
            search(taken | {node}, order + [node])


search(frozenset([start]), [])
if not found:
    sys.exit(f'No match. Stuck at point {len(furthest) + 1}, "{names[len(furthest)]}", after {" ".join(furthest[-3:])}')
print(f'{len(found)}{"+" if len(found) >= LIMIT else ""} orders fit all {len(names)} points. The first:')
print(' '.join(found[0]))
print(' '.join(f'{node}={ATTRIBUTES.index(name)}' for node, name in zip(found[0], names) if name in ATTRIBUTES))
for i, name in enumerate(names):
    options = {tuple(nodes[order[i]].get('stats', [])) for order in found}
    if len({order[i] for order in found}) > 1:
        print(f'point {i + 1} {name}: {len({order[i] for order in found})} nodes', 'with DIFFERENT stats' if len(options) > 1 else 'with the same stats')

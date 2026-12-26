#!/usr/bin/env python3
"""Writes src/data/previews/<build>.json, the text of the in-game style preview cards, src/data/areas.json and
src/data/items.json (every weapon, off-hand, armour piece and jewel by name).

Covers every gem, support, unique, base, rune and ascendancy passive that a build guide names.
The wording comes from Path of Building's own data files and stat describer, never typed by hand.

Usage: python3 tools/previews.py <path to a PathOfBuilding-PoE2 checkout>
Needs Node (reads the guides) and `pip install lupa` (runs Path of Building's Lua files).
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

from lupa.luajit21 import LuaRuntime

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'src/data/previews'
MAX_GEM_LEVEL = 20
# Longer lists of random modifiers are only counted, not printed.
MAX_CHOICES = 14
# Named by the crafting card on the Gear tab.
ESSENCES = ('Lesser Essence of Abrasion', 'Essence of Insulation', 'Essence of Thawing', 'Essence of Grounding')

# The parts of Path of Building that turn skill and item data into text, without its app window.
BOOT = r'''
function LoadModule(name, ...) return assert(loadfile(name:gsub("%.lua$", "") .. ".lua"))(...) end
function ConPrintf(...) end
function sanitiseText(text) return text end
function copyTable(source, shallow)
  local out = {}
  for k, v in pairs(source) do out[k] = (type(v) == "table" and not shallow) and copyTable(v) or v end
  return out
end
function round(v, dec) local m = 10 ^ (dec or 0) return math.floor(v * m + 0.5) / m end
function floor(v, dec) if not dec then return math.floor(v) end local m = 10 ^ dec return math.floor(v * m + 0.0001) / m end
data = { uniques = { generated = {} }, skills = {}, itemBases = {} }
LoadModule("Data/Global")
LoadModule("Data/Misc", data)
data.statLookups = LoadModule("Data/StatLookups")
data.costs = LoadModule("Data/Costs")
data.gems = LoadModule("Data/Gems")
data.runes = LoadModule("Data/ModRunes")
local function mod(name, kind, value, flags, keywords, ...) return { name = name, type = kind, value = value, ... } end
local function flag(name, ...) return mod(name, "FLAG", true, 0, 0, ...) end
local function skill(key, value, ...) return mod("SkillData", "LIST", { key = key, value = value }, 0, 0, ...) end
for _, file in ipairs({ "act_str", "act_dex", "act_int", "other", "sup_str", "sup_dex", "sup_int" }) do
  LoadModule("Data/Skills/" .. file)(data.skills, mod, flag, skill)
end
for id, effect in pairs(data.skills) do effect.id = id end
describe = LoadModule("Modules/StatDescriber")
calcLib = {}
-- CalcTools needs the whole app, so only its two pure functions are taken from the file.
local source = io.open("Modules/CalcTools.lua"):read("*a")
for _, name in ipairs({ "getGemStatRequirement", "buildSkillInstanceStats" }) do
  local body = source:match("(function calcLib%." .. name .. ".-\nend)\n")
  assert(loadstring("local t_insert, m_min = table.insert, math.min\nlocal defaultCurseStats = {}\n" .. body))()
end
function statLines(effect, set, level)
  local stats = calcLib.buildSkillInstanceStats({ level = level, quality = 0 }, effect, set)
  -- A stat that only some levels list is 0 on the others, but Path of Building counts it as 1 there.
  for i, stat in ipairs(set.stats) do
    local listed = false
    for _, row in pairs(set.levels) do listed = listed or row[i] ~= nil end
    if listed and (set.levels[level] or set.levels[1])[i] == nil then stats[stat] = stats[stat] - 1 end
  end
  return (describe(stats, set.statDescriptionScope))
end
'''


def plain(text):
    """Curly quotes and dashes as the data files write them."""
    return text.replace('’', "'").replace('–', '-')


def number(value):
    return f'{value:g}'


def items(table):
    """A Lua list as a Python list."""
    return [table[i] for i in range(1, len(table) + 1)] if table else []


def clean(line):
    """Drops markup: colour codes, {tags} and the [Id|label] links around keywords."""
    line = re.sub(r'\[(?:[^\]|]*\|)?([^\]]*)\]', r'\1', line)
    return re.sub(r'\^x[0-9A-F]{6}|\^\d|\{[^}]*\}', '', line).strip()


def squash(values):
    """One value when every level agrees, otherwise the whole list."""
    return values[0] if all(v == values[0] for v in values) else values


# ---------- gems ----------
def gem_facts(gem, effect, level):
    """Rows above the description at one gem level, in the order the game shows them."""
    row, tags = effect.levels[level] or effect.levels[1], gem.tags
    facts = {}
    if effect.support:
        if row.manaMultiplier:
            facts['Cost multiplier'] = f'{number(row.manaMultiplier + 100)}%'
        if row.spiritReservationFlat:
            facts['Extra reservation'] = f'{number(row.spiritReservationFlat)} Spirit'
        return facts
    if row.spiritReservationFlat:
        facts['Reservation'] = f'{number(row.spiritReservationFlat)} Spirit'
    costs = [c.ResourceString.replace('{0}', number(row.cost[c.Resource] / c.Divisor))
             for c in items(LUA.globals().data.costs) if row.cost and row.cost[c.Resource]]
    if costs:
        facts['Cost'] = ', '.join(costs)
    if row.cooldown:
        facts['Cooldown'] = f'{number(row.cooldown)} sec' + (f' ({number(row.storedUses)} uses)' if (row.storedUses or 1) > 1 else '')
    if tags.attack:
        if row.attackSpeedMultiplier:
            facts['Attack speed'] = f'{number(100 + row.attackSpeedMultiplier)}% of base'
        if row.attackTime:
            facts['Attack time'] = f'{number(row.attackTime / 1000)} sec'
        if row.baseMultiplier:
            facts['Attack damage'] = f'{number(round(row.baseMultiplier * 100, 2))}% of base'
    elif not effect.hidden:
        facts['Cast time'] = f'{number(effect.castTime)} sec' if (effect.castTime or 0) > 0 else 'Instant'
    if row.critChance:
        facts['Critical hit chance'] = f'{number(row.critChance)}%'
    return facts


def by_level(rows):
    """[{label: value} per level] -> [[label, value or list of values]]."""
    labels = list(dict.fromkeys(label for row in rows for label in row))
    return [[label, squash([row.get(label, '') for row in rows])] for label in labels]


def gem_card(gem):
    lua = LUA.globals()
    effect = lua.data.skills[gem.grantedEffectId]
    levels = [1] if effect.support else range(1, MAX_GEM_LEVEL + 1)
    effects = [effect] + [lua.data.skills[gem[f'additionalGrantedEffectId{i}']] for i in range(1, 9) if gem[f'additionalGrantedEffectId{i}']]
    sections = []
    for index, part in enumerate(e for e in effects if e):
        for stat_set in items(part.statSets):
            per_level = [[clean(x) for x in items(lua.statLines(part, stat_set, level))] for level in levels]
            title = stat_set.label or ''
            # Lines are matched by position, so a level with fewer lines pads with nothing.
            length = max(map(len, per_level))
            lines = [squash([(rows + [''] * length)[i] for rows in per_level]) for i in range(length)]
            if lines:
                sections.append({'title': '' if title == effect.name or part.support and index else clean(title), 'lines': lines})
    card = {
        'kind': 'support' if effect.support else 'gem', 'name': gem.name, 'type': gem.gemType,
        'color': {1: 'str', 2: 'dex', 3: 'int'}.get(effect.color, ''),
        'tags': gem.tagString or '', 'facts': by_level([gem_facts(gem, effect, level) for level in levels]),
        'text': clean(effect.description or ''), 'sections': sections,
    }
    if effect.support:
        card['lineage'] = bool(effect.isLineage or gem.tags.lineage)
    else:
        card['levels'] = [effect.levels[level].levelRequirement or 1 for level in levels]
        needs = {}
        for label, key in (('Str', 'reqStr'), ('Dex', 'reqDex'), ('Int', 'reqInt')):
            needs[label] = [int(lua.calcLib.getGemStatRequirement(need, gem[key], False)) for need in card['levels']]
        card['needs'] = [[label, squash(values)] for label, values in needs.items() if any(values)]
        card['weapon'] = gem.weaponRequirements or ''
        card['tier'] = int(gem.Tier or 1)
    return card


# ---------- items ----------
def base_card(base):
    """Properties, requirements and implicits of an item base."""
    facts = []
    if base.weapon:
        w = base.weapon
        facts += [['Physical damage', f'{number(w.PhysicalMin)}-{number(w.PhysicalMax)}'],
                  ['Critical hit chance', f'{number(w.CritChanceBase)}%'], ['Attacks per second', number(w.AttackRateBase)]]
    if base.armour:
        facts += [[label, number(base.armour[key])] for key, label in
                  (('Armour', 'Armour'), ('Evasion', 'Evasion'), ('EnergyShield', 'Energy shield'), ('BlockChance', 'Block chance')) if base.armour[key]]
    if base.charm:
        c = base.charm
        facts += [['Lasts', f'{number(c.duration)} sec'], ['Uses', f'{number(c.chargesUsed)} of {number(c.chargesMax)} charges']]
    needs = [[label, number(base.req[key])] for key, label in (('level', 'Level'), ('str', 'Str'), ('dex', 'Dex'), ('int', 'Int')) if base.req[key]]
    return {'kind': 'base', 'name': base.name, 'type': base.type, 'facts': facts, 'needs': needs,
            'implicits': [clean(x) for x in (base.implicit or '').split('\n') if x] + (items(base.charm.buff) if base.charm else [])}


def unique_base(text, bases):
    """The base of a unique, or None. Some changed base between versions: the last one named is the current one."""
    lines = [re.sub(r'\{[^}]*\}', '', line).strip() for line in text.strip().split('\n')[1:]]
    return next((line for line in reversed(lines) if line in bases), None)


def unique_card(text, bases):
    """Reads one unique in Path of Building's text format, keeping only its current version."""
    lines = [line.strip() for line in text.strip().split('\n')]
    name, base_name = lines[0], unique_base(text, bases)
    rest = [line for line in lines[1:] if re.sub(r'\{[^}]*\}', '', line) not in bases]
    versions = [x.split(': ')[1] for x in rest if x.startswith('Version: ')]
    variants = [x.split(': ')[1] for x in rest if x.startswith('Variant: ')]
    picks = 1 + sum(x.startswith('Has Alt Variant') for x in rest)
    dated = any(v.startswith('Pre ') for v in variants)
    implicit_count, level, body, choices = 0, None, [], []
    for line in rest:
        header = re.match(r'(Implicits|LevelReq|Requires Level):? (\d+)$', line)
        if header:
            if header[1] == 'Implicits':
                implicit_count = int(header[2])
            else:
                level = header[2]
            continue
        if re.match(r'[A-Z][A-Za-z ]+: ', line) and not line.startswith('Grants Skill'):
            continue
        tag = {k: v.split(',') for k, v in re.findall(r'\{(version|variant):([\d,]+)\}', line)}
        kept = 'version' not in tag or str(len(versions)) in tag['version']
        if kept and 'variant' in tag and dated:
            kept = str(len(variants)) in tag['variant']
        body.append((clean(line), kept, 'variant' in tag and not dated))
    # Implicits are counted over every version, so split before dropping old lines.
    implicits = [text for text, kept, _ in body[:implicit_count] if kept]
    mods = [text for text, kept, option in body[implicit_count:] if kept and not option]
    choices = [text for text, kept, option in body[implicit_count:] if kept and option]
    card = {**base_card(bases[base_name]), 'kind': 'unique', 'name': name, 'base': base_name, 'mods': mods}
    card['implicits'] = implicits + (items(bases[base_name].charm.buff) if bases[base_name].charm else [])
    if level:
        card['needs'] = [['Level', level]] + [n for n in card['needs'] if n[0] != 'Level']
    if choices:
        card['choose'] = {'pick': picks, 'of': len(choices), 'lines': choices if len(choices) <= MAX_CHOICES else []}
    return card


def rune_card(name, slots):
    return {'kind': 'rune', 'name': name, 'type': 'Rune',
            'sections': [{'title': slot.capitalize(), 'lines': [clean(x) for x in items(mod)]} for slot, mod in sorted(slots.items())]}


def write(name, cards):
    (OUT / f'{name}.json').write_text(json.dumps(cards, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')


# ---------- which names a build uses ----------
def strings(value):
    """Every string inside nested JSON, keys included."""
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for key, inner in value.items():
            yield key
            yield from strings(inner)
    elif isinstance(value, list):
        for inner in value:
            yield from strings(inner)


def names_in(texts, names):
    """Names that occur in the texts, longest match first. src/lib/previews.ts looks them up the same way."""
    # Guides write "Ruby charm" for "Ruby Charm", but a one-word name must match exactly.
    by_text = {name.lower() if ' ' in name else name: name for name in names}
    pattern = '|'.join(f'(?i:{re.escape(n)})' if ' ' in n else re.escape(n) for n in sorted(names, key=len, reverse=True))
    found = re.findall(rf'(?<!\w)(?:{pattern})(?!\w)', '\n'.join(plain(t) for t in texts))
    return dict.fromkeys(by_text.get(f) or by_text[f.lower()] for f in found)


def passive_card(name, kind, stats, options=()):
    return {'kind': 'passive', 'name': name, 'type': kind, 'mods': stats, **({'options': options} if options else {})}


def essence_card(essence, mods):
    """An essence and the modifier it adds to each kind of item."""
    slots = {}
    for slot, mod in sorted(essence.mods.items()):
        slots.setdefault(clean(mods[mod][1]), []).append(slot)
    return {'kind': 'currency', 'name': essence.name, 'type': 'Essence',
            'sections': [{'title': ', '.join(sorted(on)), 'lines': [text]} for text, on in slots.items()]}


def campaign_areas():
    """[act, area level, name, bosses] of every campaign area, in the order of their levels."""
    lua, table = LUA.globals(), LUA.table()
    lua.LoadModule('Data/WorldAreas')(table)
    areas = {}
    for key, area in table.items():
        # Campaign areas have ids like G1_2 and G2_town; two halves of one area share its name.
        if re.match(r'G\d_(?!WorldMap)', key):
            town = key.endswith('_town')
            entry = areas.setdefault((area.act, area.baseName), [area.act, 0 if town else area.level, area.baseName, []])
            # Only one half may list the bosses, and Lua returns the halves in any order.
            entry[3] = entry[3] or items(area.bossVarieties)
    return sorted(areas.values(), key=lambda a: (a[0], a[1], a[2]))


# Found in a hand, or worn. The armour slots are grouped by what they protect with.
# Axes, claws and flails are in the files but not in the game yet.
HELD = {'Bow', 'Buckler', 'Crest Shield', 'Crossbow', 'Dagger', 'Focus', 'One Hand Mace', 'One Hand Sword', 'Quarterstaff',
        'Quiver', 'Sceptre', 'Spear', 'Staff', 'Talisman', 'Targe', 'Tower Shield', 'Trap', 'Two Hand Mace', 'Two Hand Sword', 'Wand'}
WORN = {'Helmet', 'Body Armour', 'Gloves', 'Boots'}
JEWELLERY = {'Ring', 'Amulet', 'Belt'}


def item_names(bases, hidden, uniques):
    """[kind, name, base of a unique or '', level, [str, dex, int], armour slot, 'Jewellery' or ''] of everything to hold or wear."""
    def row(name, base, base_name='', level=None):
        worn = base.type in WORN
        return [base.subType.replace('/', ' + ') if worn else base.type, name, base_name, level or int(base.req.level or 1),
                [int(base.req[key] or 0) for key in ('str', 'dex', 'int')], base.type if worn else 'Jewellery' if base.type in JEWELLERY else '']

    kept = {name: base for name, base in bases.items() if base.type in HELD | JEWELLERY or (base.type in WORN and base.subType)}
    rows = [row(name, base) for name, base in kept.items()]
    # Bases that only exist as one unique are hidden: they are never found on their own.
    kept = {**{name: base for name, base in hidden.items() if base.type in HELD | JEWELLERY or (base.type in WORN and base.subType)}, **kept}
    for name, block in uniques.items():
        base_name = unique_base(block, kept)
        if base_name:
            level = re.search(r'^(?:LevelReq|Requires Level):? (\d+)$', block, re.M)
            rows.append(row(name, kept[base_name], base_name, level and int(level[1])))
    return sorted(rows, key=lambda r: (r[5] != '', r[0], r[5], not r[2], r[3], r[1]))


# The basic attack has one entry per kind of mace. The guides use the two-handed one.
SKIP_VARIANTS = {'PlayerDefault1HMace', 'PlayerDefaultMaceMace'}


def load_uniques():
    """Unique name -> its text block. """
    lua, found = LUA.globals(), {}
    for file in sorted(Path('Data/Uniques').glob('*.lua')):
        for block in items(lua.LoadModule(str(file))):
            found.setdefault(block.strip().split('\n')[0], block)
    # Heart of the Well is assembled from its possible modifiers.
    mods = sorted(clean(mod[1]) for key, mod in lua.LoadModule('Data/ModVeiled').items() if key.startswith('UniqueHeart'))
    found['Heart of the Well'] = '\n'.join(['Heart of the Well', 'Diamond', *['Has Alt Variant: true'] * 3,
                                            *[f'{{variant:{i}}}{text}' for i, text in enumerate(mods, 1)]])
    return found


LUA = LuaRuntime(unpack_returned_tuples=True)


def main():
    guides = json.loads(subprocess.run(
        ['node', '--input-type=module', '-e', f"import {{ BUILDS }} from '{(ROOT / 'src/data/builds/index.ts').as_uri()}'; import {{ ITEM_PLANS }} from '{(ROOT / 'src/data/found/index.ts').as_uri()}'; console.log(JSON.stringify(BUILDS.map((b) => ({{ ...b, items: ITEM_PLANS[b.id] ?? [] }}))))"],
        capture_output=True, text=True, check=True, encoding='utf-8').stdout)
    tree = json.loads((ROOT / 'src/data/tree.json').read_text(encoding='utf-8'))['n']
    classes = json.loads((ROOT / 'src/data/classes.json').read_text(encoding='utf-8'))
    os.chdir(Path(sys.argv[1]) / 'src')
    LUA.execute(BOOT)
    data = LUA.globals().data

    # Skills only items or minions use share names with gems; the gem comes first.
    gems, supports = {}, {}
    for _, gem in sorted(data.gems.items()):
        effect = data.skills[gem.grantedEffectId]
        if effect and gem.variantId not in SKIP_VARIANTS:
            (supports if effect.support else gems).setdefault(gem.name, gem)
    bases, hidden = {}, {}
    for file in sorted(Path('Data/Bases').glob('*.lua')):
        LUA.globals().LoadModule(str(file))(data.itemBases)
    for _, base in sorted(data.itemBases.items()):
        (hidden if base.hidden else bases).setdefault(base.name, base)
    uniques = load_uniques()

    OUT.mkdir(exist_ok=True)
    (OUT.parent / 'areas.json').write_text(json.dumps(campaign_areas(), ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    (OUT.parent / 'items.json').write_text(json.dumps(item_names(bases, hidden, uniques), ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    mods = LUA.globals().LoadModule('Data/ModItem')
    essences = {e.name: essence_card(e, mods) for _, e in sorted(LUA.globals().LoadModule('Data/Essence').items()) if e.name in ESSENCES}
    write('essences', essences)
    for guide in guides:
        cards, missing = {}, []
        # Gems for other weapons and shields get their cards too.
        extra = [slot for plan in guide['items'] for order in [plan, *plan.get('named', [])] for tier in order.get('tiers', []) for slot in tier['slots']]
        for name in dict.fromkeys([*guide['skills'], *(slot['s'] for slot in extra)]):
            if name in gems:
                cards[name] = gem_card(gems[name])
            else:
                missing.append(name)
        for name in dict.fromkeys(s for slot in [*(slot for stage in guide['loadout'].values() for slot in stage), *extra] for s in slot['sup']):
            if name in supports:
                cards[name] = gem_card(supports[name])
            else:
                missing.append(name)

        # Other things are found by their name anywhere in the guide's text.
        ascendancy = next(a for c in classes for a in c['ascendancies'] if a['id'] == guide['ascendancyId'])
        path = json.loads((ROOT / f"src/data/paths/{guide['id']}.json").read_text(encoding='utf-8'))
        others = {name: (rune_card, name, slots) for name, slots in data.runes.items()}
        # Named passives of the tree; small ones are too generic to look for.
        others |= {name: (passive_card, name, 'Passive', stats) for node, (name, stats) in path['info'].items() if tree[int(node)][2] in 'NK'}
        others |= {n['name']: (passive_card, n['name'], f"{ascendancy['name']} passive", n['stats'], n['choices']) for n in ascendancy['notables']}
        # A base called just "Ring" would match ordinary words.
        others |= {name: (base_card, base) for name, base in bases.items() if name != base.type}
        others |= {name: (unique_card, block, {**hidden, **bases}) for name, block in uniques.items()}
        # The weapon masteries line uses names that unrelated passives share.
        prose = strings({**guide, 'mastery': ''})
        for name in names_in(prose, [*cards, *others]):
            if name not in cards:
                make, *details = others[name]
                card = make(*details)
                # A plain Diamond, for example, has nothing to show.
                if any(card.get(part) for part in ('facts', 'needs', 'implicits', 'mods', 'sections', 'options', 'choose')):
                    cards[name] = card
        write(guide['id'], cards)
        kinds = {}
        for name, card in cards.items():
            kinds.setdefault(card['kind'], []).append(name)
        print(f"{guide['id']}: " + ', '.join(f'{len(names)} {kind}' for kind, names in kinds.items()))
        for kind in ('unique', 'base', 'rune', 'passive'):
            print(f"  {kind}: {', '.join(kinds.get(kind, []))}")
        if missing:
            sys.exit(f"{guide['id']}: not in the game data: {', '.join(missing)}")


main()

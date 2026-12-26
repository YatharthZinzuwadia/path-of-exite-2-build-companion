'use client';
// "Found it" tab: type or pick an item you found, and see the order for it and the gems to socket at your level.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SUP } from '@/data/supports';
import { stageAt } from '@/lib/guide';
import { searchItems, type ItemRow } from '@/lib/items';
import { at } from '@/lib/previews';
import { tabHref } from '@/lib/tabs';
import type { ItemOrder, ItemPlan, WeaponTier } from '@/lib/types';
import { useBuild } from '../build-context';
import { Named, Preview, PreviewHint } from '../preview';
import { WeaponCalc } from './gear';
import { Sequence, SetBadge, SourceLine } from '../ui';

const verdictOf = ({ verdict, level }: ItemOrder) => ({
  own: 'Your build’s weapon', use: 'Use it', until: `Use it until level ${level}`, if: 'Only a very strong one', later: `From level ${level}`, no: 'Don’t use it',
}[verdict]);
const ORDER = ['own', 'use', 'until', 'if', 'later', 'no'];
const GROUPS = ['Weapons and shields', 'Armour', 'Jewellery'] as const;
const groupOf = (type: string) => (/^(Armour|Evasion|Energy Shield)/.test(type) ? 'Armour' : ['Ring', 'Amulet', 'Belt'].includes(type) ? 'Jewellery' : 'Weapons and shields');
/** The guide's own stat lists for this item, or for every slot of an armour kind. Some slot names join several: "Rings ×2", "Body, helmet, gloves". */
const looksFor = (slots: Record<string, string[]>, type: string, slot = '') => {
  const wanted = groupOf(type) === 'Armour' ? (slot && slot !== 'Jewellery' ? [slot.split(' ')[0]] : ['Helmet', 'Body', 'Gloves', 'Boots']) : [type];
  return Object.entries(slots).filter(([name]) => wanted.some((w) => new RegExp(`\\b${w}s?\\b`, 'i').test(name)));
};

/** `plans` comes from the page, so that a guide only downloads its own list. */
export function FoundTab({ plans }: { plans: ItemPlan[] }) {
  const { build, level, tools, setTool } = useBuild();
  const [rows, setRows] = useState<ItemRow[] | null>(null);
  const typed = tools.item ?? '';
  // The picked item, or just its kind when it was chosen from the list.
  const kind = tools.itemKind ?? '';
  const picked = rows?.find((row) => row[1] === tools.itemName);
  const plan = plans.find((p) => p.type === kind);

  // The list of names is long, so it loads after the page.
  useEffect(() => {
    let wanted = true;
    import('@/data/items.json').then((data) => wanted && setRows(data.default as unknown as ItemRow[]), () => {});
    return () => {
      wanted = false;
    };
  }, []);

  const pick = (type: string, name = '') => {
    setTool('itemKind', type);
    setTool('itemName', name);
    setTool('item', name);
  };
  const covered = rows?.filter((row) => plans.some((p) => p.type === row[0])) ?? [];
  const found = picked && typed === picked[1] ? [] : searchItems(covered, typed);
  const list = (group: string) => plans.filter((p) => groupOf(p.type) === group).sort((a, b) => ORDER.indexOf(a.verdict) - ORDER.indexOf(b.verdict));

  if (!plans.length) return <p className="section">The orders for this build are being researched. They show up here once they are checked.</p>;

  return (
    <>
      <div className="found-find">
        <label htmlFor="found">What did you find?</label>
        <input id="found" type="search" autoComplete="off" placeholder="Name on the item, such as Hoghunt" value={typed}
          onChange={(e) => setTool('item', e.target.value)} onKeyDown={(e) => e.key === 'Enter' && found[0] && pick(found[0][0], found[0][1])} />
        {found.length > 0 && (
          <ul className="found-list">
            {found.map(([type, name, base, , , slot]) => (
              <li key={name}><button onClick={() => pick(type, name)}><b>{name}</b> <span className="muted">{base && `${base} · `}{type}{slot && slot !== type && slot !== 'Jewellery' && ` · ${slot}`}</span></button></li>
            ))}
          </ul>
        )}
        {rows && !found.length && typed.trim().length > 2 && picked?.[1] !== typed && <p className="muted">No item with that name. Pick its kind below.</p>}
      </div>

      {plan && <Plan plan={plan} item={picked} pick={(name) => pick(plan.type, name)} />}
      {plan && <button className="after" onClick={() => pick('')}>Show every kind again</button>}

      {!plan && GROUPS.map((group) => (
        <section className="zone" key={group}>
          <h2>{group}</h2>
          <ul className="area-list flat found-kinds">
            {list(group).map((p) => (
              <li key={p.type}><button className={p.verdict} onClick={() => pick(p.type)}><b>{p.type}</b><span className="count">{verdictOf(p)}{['no', 'if'].includes(p.verdict) && p.named?.some((n) => n.verdict !== 'no') && ', with exceptions'}</span></button></li>
            ))}
          </ul>
          {!list(group).length && <p className="muted">Being researched. It shows up here once it is checked.</p>}
        </section>
      ))}
      {plan && <p className="muted small"><PreviewHint /> Level {level} is set at the top of the page.</p>}
    </>
  );
}

function Plan({ plan, item, pick }: { plan: ItemPlan; item?: ItemRow; pick: (name: string) => void }) {
  const { build, level } = useBuild();
  const named = plan.named?.find(({ name }) => name === item?.[1]);
  // A named item has its own answer.
  const order: ItemOrder = named ?? plan;
  const tiers = order.tiers ?? [];
  const over = ['until', 'if'].includes(order.verdict) && level > order.level!;
  const now = tiers.find((t) => level >= t.from && level <= t.to);
  const needs = item?.[4].map((value, i) => value > 0 && `${value} ${['Str', 'Dex', 'Int'][i]}`).filter(Boolean) ?? [];
  return (
    <>
      <div className={`card before ${order.verdict === 'no' || over ? 'alert' : 'hot'}`}>
        <header><h2>{item?.[1] ?? plan.type}</h2><span className="muted">{over ? `Only good until level ${order.level}` : verdictOf(order)}</span></header>
        {item && <p className="before muted">{[item[2], plan.type, item[5] !== 'Jewellery' && item[5], item[3] > 1 && `needs level ${item[3]}`, ...needs].filter(Boolean).join(' · ')}{level < item[3] && <b className="bad"> · too early, keep it</b>}</p>}
        {!over && <p className="before"><b><Named>{order.call}</Named></b></p>}
        <p className="muted before"><Named>{order.why}</Named></p>
        {order.after && <p className="before"><b className="good">{over ? 'Now' : `At level ${order.level! + 1}`}:</b> <Named>{order.after}</Named></p>}
        {plan.verdict === 'own' && order.verdict !== 'no' && !over && <p className="before"><Link href={tabHref(build.slug, 'skills')}>Its gems are on the Skills tab ({stageAt(build, level).name})</Link></p>}
        {!named && !over && plan.verdict !== 'no' && groupOf(plan.type) !== 'Weapons and shields' && looksFor(build.gear[stageAt(build, level).id].slots, plan.type, item?.[5]).map(([slot, stats]) => (
          <div className="skillrow" key={slot}><b>{slot}</b><div className="chips">{stats.map((stat, i) => <span className="chip" key={stat}><b>{i + 1}</b><Named>{stat}</Named></span>)}</div></div>
        ))}
      </div>

      {order.times && !over && <div className="after"><WeaponCalc times={order.times} /></div>}
      {now && !over && <Tier tier={now} open />}
      {tiers.filter((t) => t !== now).map((tier) => (
        <details className="how" key={tier.from}>
          <summary>Levels {tier.from} to {tier.to}</summary>
          <Tier tier={tier} />
        </details>
      ))}

      {!over && (order.keeps || order.stops) && (
        <div className="card after">
          {order.keeps && <p className="before"><b className="good">Still works:</b> <Named>{order.keeps}</Named></p>}
          {order.stops && <p className="before"><b className="bad">Stops working:</b> <Named>{order.stops}</Named></p>}
        </div>
      )}
      {plan.named && !item && (
        <section className="zone">
          <h2>Named ones with their own answer</h2>
          <ul className="area-list flat found-kinds">
            {plan.named.map((n) => <li key={n.name}><button className={n.verdict} onClick={() => pick(n.name)}><b>{n.name}</b><span className="count">{verdictOf(n)}</span></button></li>)}
          </ul>
        </section>
      )}
      {order.derived && <p className="note">Worked out from the game data, not stated by a guide: {order.derived}</p>}
      <SourceLine sources={order.sources} />
    </>
  );
}

function Tier({ tier, open }: { tier: WeaponTier; open?: boolean }) {
  const { level, previews } = useBuild();
  return (
    <>
      {open && <h2 className="section">Socket these</h2>}
      {open && <p className="muted">A spare uncut gem goes to the first one you don’t have yet.</p>}
      <div className="grid">
        {tier.slots.map(({ s, sup, why, set, on }, i) => {
          const card = previews?.cards[s];
          const gem = card?.tier ?? 1;
          const need = card?.levels?.[gem - 1] ?? 1;
          const attrs = (card?.needs ?? []).map(([label, value]) => `${at(value, gem)} ${label}`).filter((text) => !text.startsWith('0 '));
          return (
            <article className={`card skill ${need > level ? 'locked' : ''}`} key={s}>
              <header><h2><span className="muted">{i + 1}.</span> <Preview name={s} /></h2><SetBadge set={set} /></header>
              {card && <div className="chips"><span className="chip">Uncut gem {gem}</span><span className="chip">Level {need}+</span>{attrs.length > 0 && <span className="chip">{attrs.join(' · ')}</span>}{on && <span className="chip">With your {on}</span>}</div>}
              <p className="what"><Named>{why}</Named></p>
              {sup.length > 0 && <div className="chips">{sup.map((name, j) => <span className="chip" key={name}><b>{j + 1}</b><Preview name={name} /> <span className="muted">{SUP[name] ? `support ${SUP[name]}` : 'drop'}</span></span>)}</div>}
            </article>
          );
        })}
      </div>
      {tier.packs.length > 0 && <div className="card after">
        <div className="scen"><b>Packs</b><Sequence steps={tier.packs} /></div>
        <div className="scen"><b>Bosses</b><Sequence steps={tier.bosses} /></div>
      </div>}
    </>
  );
}

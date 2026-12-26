'use client';
// "Found it" tab: type or pick an item you found, and see the order for it and the gems to socket at your level.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ITEM_PLANS } from '@/data/item-plans';
import { SUP } from '@/data/supports';
import { stageAt } from '@/lib/guide';
import { searchItems, type ItemRow } from '@/lib/items';
import { at } from '@/lib/previews';
import { tabHref } from '@/lib/tabs';
import type { ItemPlan, WeaponTier } from '@/lib/types';
import { useBuild } from '../build-context';
import { Named, Preview, PreviewHint } from '../preview';
import { Sequence, SetBadge, SourceLine, SourceLink } from '../ui';

const VERDICT = { own: 'Your build’s weapon', use: 'Use it', until: 'Use it for now', no: 'Don’t socket for it' } as const;
const verdictOf = ({ verdict, until }: ItemPlan) => (verdict === 'until' ? `Use it until level ${until}` : VERDICT[verdict]);
const ORDER = ['own', 'use', 'until', 'no'];
/** Kinds whose items go into four slots rather than a hand. */
const isArmour = (type: string) => /^(Armour|Evasion|Energy Shield)/.test(type);

export function FoundTab() {
  const { build, level, tools, setTool } = useBuild();
  const plans = ITEM_PLANS[build.id] ?? [];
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
  const list = (armour: boolean) => plans.filter((p) => isArmour(p.type) === armour).sort((a, b) => ORDER.indexOf(a.verdict) - ORDER.indexOf(b.verdict));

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
              <li key={name}><button onClick={() => pick(type, name)}><b>{name}</b> <span className="muted">{base && `${base} · `}{type}{slot && ` · ${slot}`}</span></button></li>
            ))}
          </ul>
        )}
        {rows && !found.length && typed.trim().length > 2 && picked?.[1] !== typed && <p className="muted">No item with that name. Pick its kind below.</p>}
      </div>

      {plan && <Plan plan={plan} item={picked} />}
      {plan && <button className="after" onClick={() => pick('')}>Show every kind again</button>}

      {!plan && [false, true].map((armour) => (
        <section className="zone" key={String(armour)}>
          <h2>{armour ? 'Armour' : 'Weapons and shields'}</h2>
          <ul className="area-list flat found-kinds">
            {list(armour).map((p) => (
              <li key={p.type}><button className={p.verdict} onClick={() => pick(p.type)}><b>{p.type}</b><span className="count">{verdictOf(p)}</span></button></li>
            ))}
          </ul>
        </section>
      ))}
      {plan && <p className="muted small"><PreviewHint /> Level {level} is set at the top of the page.</p>}
    </>
  );
}

function Plan({ plan, item }: { plan: ItemPlan; item?: ItemRow }) {
  const { build, level } = useBuild();
  const named = plan.named?.find(({ name }) => name === item?.[1]);
  const over = plan.verdict === 'until' && level > plan.until!;
  const now = plan.tiers.find((t) => level >= t.from && level <= t.to);
  const needs = item?.[4].map((value, i) => value > 0 && `${value} ${['Str', 'Dex', 'Int'][i]}`).filter(Boolean) ?? [];
  return (
    <>
      <div className={`card before ${plan.verdict === 'no' || over ? 'alert' : 'hot'}`}>
        <header><h2>{item?.[1] ?? plan.type}</h2><span className="muted">{over ? `Your level is past ${plan.until}` : verdictOf(plan)}</span></header>
        {item && <p className="before muted">{[item[2], plan.type, item[5], `needs level ${item[3]}`, ...needs].filter(Boolean).join(' · ')}{level < item[3] && <b className="bad"> · too early, keep it</b>}</p>}
        {named && <p className="before"><b><Named>{named.text}</Named></b> <SourceLink source={named.source} /></p>}
        <p className="before"><b><Named>{plan.call}</Named></b></p>
        <p className="muted before"><Named>{plan.why}</Named></p>
        {plan.verdict === 'own' && <p className="before"><Link href={tabHref(build.slug, 'skills')}>Its gems are on the Skills tab ({stageAt(build, level).name})</Link></p>}
        {plan.stats && <div className="chips"><span className="muted">Look for:</span>{plan.stats.map((stat, i) => <span className="chip" key={stat}><b>{i + 1}</b>{stat}</span>)}</div>}
      </div>

      {now && !over && <Tier tier={now} open />}
      {plan.tiers.filter((t) => t !== now).map((tier) => (
        <details className="how" key={tier.from}>
          <summary>Levels {tier.from} to {tier.to}</summary>
          <Tier tier={tier} />
        </details>
      ))}

      {(plan.keeps || plan.stops) && (
        <div className="card after">
          {plan.keeps && <p className="before"><b className="good">Still works:</b> <Named>{plan.keeps}</Named></p>}
          {plan.stops && <p className="before"><b className="bad">Stops working:</b> <Named>{plan.stops}</Named></p>}
        </div>
      )}
      {plan.named && !named && (
        <div className="card after">
          <header><h2>Special ones</h2></header>
          {plan.named.map(({ name, text, source }) => <p className="before" key={name}><b><Named>{name}</Named>:</b> <Named>{text}</Named> <SourceLink source={source} /></p>)}
        </div>
      )}
      {plan.derived && <p className="note">Worked out from the game data, not stated by a guide: {plan.derived}</p>}
      <SourceLine sources={plan.sources} />
    </>
  );
}

function Tier({ tier, open }: { tier: WeaponTier; open?: boolean }) {
  const { level, previews } = useBuild();
  return (
    <>
      {open && <h2 className="section">Socket these, in this order</h2>}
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

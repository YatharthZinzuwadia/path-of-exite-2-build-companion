'use client';
// "Gear" tab: slot priorities, uniques, calculators, crafting and loot rules.
import type { ReactNode } from 'react';
import RESPEC from '@/data/respec.json';
import { useBuild } from '../build-context';
import { Named } from '../preview';
import { Check, StagePicker } from '../ui';

// Phones show these as a label on each cell (data-th).
const UNIQUE_HEADS = ['Item', 'Base', 'Req. level', 'Get it', 'Need', 'Cheaper option'];
const LOOT: [string, string][] = [
  ['Pick up', 'All orbs, gems, runes, essences, jewels, rares on bases you use'],
  ['Use now', 'Transmute, Augment, Regal while levelling'],
  ['Save', 'Divine, Annulment, Fracturing, Vaal, and Exalts until the item is a keeper. Spend Jeweller’s Orbs on your main skill'],
  ['Salvage', 'Socketed or quality gear, at Renly’s bench (Act 1)'],
  ['Sell', 'Everything else worth carrying'],
  ['Ignore', 'White and blue items on bases below your level'],
];
const CRAFT: [string, string?][] = [['White base', 'highest you can use'], ['Transmute', 'keep if damage'], ['Augment'], ['Regal', 'or Lesser Essence of Abrasion'], ['Exalt', 'if spare']];

export function GearTab() {
  const { build, checks, toggle, stageOf } = useBuild();
  const { note, slots } = build.gear[stageOf('gear')];
  return (
    <>
      <div className="bar"><StagePicker tab="gear" /><span className="muted">{note}</span></div>
      <div className="grid">
        {Object.entries(slots).map(([slot, stats]) => (
          <article className="card slot" key={slot}><h2><Named>{slot}</Named></h2><ul>{stats.map((v) => <li key={v}><Named>{v}</Named></li>)}</ul></article>
        ))}
        <div className="card wide">
          <header><h2>Uniques, in order</h2></header>
          <div className="scroll">
            <table className="stack">
              <thead><tr>{UNIQUE_HEADS.map((head) => <th key={head}>{head}</th>)}</tr></thead>
              <tbody>{build.uniques.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i} data-th={UNIQUE_HEADS[i]}><Named>{String(cell)}</Named></td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
        <WeaponCalc />
        <AttributeCalc />
        <ResistanceCalc />
        <RespecCalc />
        <div className="card">
          <header><h2>Craft a weapon</h2></header>
          <div className="flow">
            {CRAFT.map(([name, hint], i) => <span className="flow" key={name}>{i > 0 && <em>→</em>}<span className="node"><Named currency>{name}</Named>{hint && <small><Named currency>{hint}</Named></small>}</span></span>)}
          </div>
          <p className="muted"><Named currency>Resists on armour: Essence of Insulation (fire), Thawing (cold), Grounding (lightning). Artificer’s Orb adds a rune socket.</Named> Early Sanguar Resin/Thread/Oil upgrade a mod; Crimson Iron and later replace one, so aim them at your worst.</p>
        </div>
        <div className="card">
          <header><h2>Loot rules</h2></header>
          <div className="scroll">
            <table>
              <thead><tr><th>Do</th><th>With</th></tr></thead>
              <tbody>{LOOT.map(([verb, what]) => <tr key={verb}><td><b>{verb}</b></td><td><Named currency>{what}</Named></td></tr>)}</tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <header><h2>Defence targets</h2></header>
          <ul className="todo">{build.targets.map((text, i) => <Check key={text} id={`def-${build.id}-${i}`} checks={checks} toggle={toggle}>{text}</Check>)}</ul>
        </div>
      </div>
    </>
  );
}

/** Reads calculator inputs by id; an empty or invalid field gives NaN. */
function useNumbers() {
  const { tools } = useBuild();
  return (id: string, fallback = '') => parseFloat(tools[id] ?? fallback);
}

function Field({ id, label, fallback = '' }: { id: string; label: string; fallback?: string }) {
  const { tools, setTool } = useBuild();
  return <label>{label}<input type="number" inputMode="decimal" value={tools[id] ?? fallback} onChange={(e) => setTool(id, e.target.value)} /></label>;
}

const Good = ({ ok, children }: { ok: boolean; children: ReactNode }) => <span className={ok ? 'good' : 'bad'}>{children}</span>;

function WeaponCalc() {
  const { build } = useBuild();
  const number = useNumbers();
  // Weapon DPS = average hit x attacks per second.
  const dps = (w: string) => ((number(`${w}min`) + number(`${w}max`)) / 2) * number(`${w}aps`, '1.2');
  const now = dps('w1');
  const next = dps('w2');
  const row = (w: string) => (
    <div className="row"><Field id={`${w}min`} label="Min damage" /><Field id={`${w}max`} label="Max damage" /><Field id={`${w}aps`} label="Attacks/sec" fallback="1.2" /></div>
  );
  return (
    <div className="card tool">
      <h2>Is this weapon better?</h2>
      <b className="muted">Equipped</b>{row('w1')}
      <b className="muted">New one</b>{row('w2')}
      <div className="out">
        {now > 0 && Number.isFinite(next)
          ? <>{now.toFixed(0)} → {next.toFixed(0)} DPS <Good ok={next > now}>{next >= now && '+'}{((next / now - 1) * 100).toFixed(0)}%</Good></>
          : <span className="muted">Fill both rows</span>}
      </div>
      <span className="muted">{build.weaponNote}</span>
    </div>
  );
}

function AttributeCalc() {
  const { build, tools, setTool } = useBuild();
  const number = useNumbers();
  const { title, note, multiplier, reductions, bases } = build.attributes;
  const [baseName, str, dex] = bases[Number(tools.base ?? 0)];
  const reduction = reductions[Number(tools.reduction ?? 0)]?.[1] ?? 0;
  const need = (base: number) => Math.ceil(base * multiplier * (1 - reduction));
  // Builds that need no Strength don't ask for it.
  const usesStr = bases.some(([, s]) => s > 0);
  const haveStr = usesStr ? number('str') : 0;
  const haveDex = number('dex');
  const ok = haveStr >= need(str) && haveDex >= need(dex);
  return (
    <div className="card tool">
      <h2>{title}</h2>
      <label>Base<select value={tools.base ?? 0} onChange={(e) => setTool('base', e.target.value)}>{bases.map(([name], i) => <option key={name} value={i}>{name}</option>)}</select></label>
      <div className="row">
        {usesStr && <Field id="str" label="Your Strength" />}
        <Field id="dex" label="Your Dexterity" />
        {reductions.length > 0 && (
          <label className="full">Reductions<select value={tools.reduction ?? 0} onChange={(e) => setTool('reduction', e.target.value)}>{reductions.map(([name], i) => <option key={name} value={i}>{name}</option>)}</select></label>
        )}
      </div>
      <div className="out">
        <Named>{baseName}</Named>: needs about {usesStr && `${need(str)} Str · `}{need(dex)} Dex{' '}
        {Number.isFinite(haveStr) && Number.isFinite(haveDex) && <Good ok={ok}>{ok ? '✓ Yes' : '✗ Not yet'}</Good>}
      </div>
      <span className="muted">{note}</span>
    </div>
  );
}

const RES_CAP = 75;
function ResistanceCalc() {
  const number = useNumbers();
  const typed = ([['Fire', 'fire'], ['Cold', 'cold'], ['Lightning', 'light']] as const).map(([name, id]) => ({ name, value: number(id) })).filter((r) => Number.isFinite(r.value));
  const missing = typed.filter((r) => r.value < RES_CAP);
  return (
    <div className="card tool">
      <h2>Am I capped?</h2>
      <p className="muted">Type the resistances on your character sheet.</p>
      <div className="row"><Field id="fire" label="Fire" /><Field id="cold" label="Cold" /><Field id="light" label="Lightning" /><Field id="chaos" label="Chaos" /></div>
      <div className="out">
        {typed.length === 0 ? <span className="muted">—</span>
          : <Good ok={!missing.length}>{missing.length ? `Missing: ${missing.map((r) => `${r.name} +${RES_CAP - r.value}`).join(', ')}` : typed.length === 3 ? 'Capped' : 'OK so far'}</Good>}
        {typed.length > 0 && number('chaos') < 0 && ' Chaos is negative.'}
      </div>
      <span className="muted">Each act after the first costs 10%. Maps: −60% total. Cap is 75.</span>
    </div>
  );
}

function RespecCalc() {
  const { level } = useBuild();
  const number = useNumbers();
  const points = number('points', '5');
  // Price per point depends on the character's level.
  const price = RESPEC[Math.round(number('goldLevel', String(level))) - 1];
  return (
    <div className="card tool">
      <h2>Respec cost</h2>
      <div className="row"><Field id="points" label="Points" fallback="5" /><Field id="goldLevel" label="Your level" fallback={String(level)} /></div>
      <div className="out">{points >= 0 && price ? `${(price * points).toLocaleString('en')} gold` : <span className="muted">—</span>}</div>
    </div>
  );
}

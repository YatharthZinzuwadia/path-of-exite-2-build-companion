'use client';
// "Now" tab: what to do at the current level, as cards.
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ACTS, ASCEND_BY } from '@/data/campaign';
import { TRIAL_STEPS } from '@/data/how';
import { drawTree, fitNodes } from '@/lib/draw-tree';
import { actIndex, ascendancyCheck, loadoutNow, lockOf, nextUnlock, stageAt } from '@/lib/guide';
import { changeText, cursorForLevel, focusNode, nextAdds, pointsIn, SET_NAME, stateAt } from '@/lib/passives';
import { tabHref } from '@/lib/tabs';
import { useBuild, type Passives } from '../build-context';
import { Farming } from '../farming';
import { Named, PassivePreview, Preview, PreviewHint } from '../preview';
import { Check, HowTo, Sequence, SetBadge, SideNote } from '../ui';
import { ActAdvice, TaskLine } from '../where';

export function NowTab() {
  const { build, level, checks, toggle, passives } = useBuild();
  const stage = stageAt(build, level);
  const act = ACTS[actIndex(level)];
  const gear = build.gear[stage.id];
  const unlock = nextUnlock(build, level);
  const todo = act.items.filter(([id]) => !(id in checks));
  const trials = build.asc.map((row, i) => ({ row, i, id: ascendancyCheck(build, i), by: ASCEND_BY[i] }))
    .filter(({ id, by }) => level >= by && !(id in checks));
  const all = (tab: string, label: string) => <Link className="link" href={tabHref(build.slug, tab)}>{label}</Link>;

  return (
    <>
      <div className="facts">
        {build.facts.map(([label, value]) => <div className="fact" key={label}><span>{label}</span><b><Named>{value}</Named></b></div>)}
      </div>
      <p className="muted small before"><PreviewHint /></p>
      <div className="grid">
        {passives && passives !== 'failed' && <RefundCards {...passives} />}

        {trials.length > 0 && (
          <div className="card hot wide">
            <header><h2>Ascendancy waiting</h2></header>
            <ul className="todo">
              {trials.map(({ id, i, row: [order, where, take] }) => (
                <Check key={id} id={id} checks={checks} toggle={toggle} more={<HowTo steps={TRIAL_STEPS[i]} />}>{order}: <b><Named>{take}</Named></b><small>{where}</small></Check>
              ))}
            </ul>
            {trials.map(({ i }) => <SideNote key={i} note={build.ascNotes?.[i]} />)}
          </div>
        )}

        <div className="card">
          <header><h2>Passive tree</h2>{all('tree', 'Open full tree')}</header>
          {passives === 'failed' ? <p>The passive tree did not load. Reload the page.</p>
            : passives ? <NextPassives {...passives} />
            : <p className="muted tree-wait">Loading the tree…</p>}
        </div>

        <div className="card">
          <header><h2>Socket these · {stage.name}</h2>{all('skills', 'All details')}</header>
          {loadoutNow(build, level, checks).map(({ s, set, sup, isNew, tip }) => {
            const skill = build.skills[s];
            const lock = lockOf(build, s, level, checks);
            // New at this very level, or added by the stage that starts here.
            const fresh = skill.lv === level || (stage.from === level && isNew);
            return (
              <div className={`skillrow ${lock ? 'locked' : ''}`} key={s}>
                <div>
                  <b><Preview name={s} /></b> <SetBadge set={set} /> {lock ? <span className="badge lock">{lock}</span> : fresh && <span className="badge new">NEW</span>}
                  <div className="muted small">{skill.t ? `Uncut ${skill.t}` : skill.role}</div>
                  {tip && <div className="small"><Named>{tip}</Named></div>}
                </div>
                <div className="chips">{sup.length ? sup.map((n) => <span className="chip" key={n}><Preview name={n} /></span>) : <span className="muted">no supports</span>}</div>
              </div>
            );
          })}
          {unlock && <p className="muted after">Next to add, at level {unlock.level}: <Named>{unlock.skills.join(', ')}</Named></p>}
          <SideNote note={build.stageNotes?.[stage.id]} />
        </div>

        <div className="card">
          <header><h2>Press this</h2>{all('fight', 'All fights')}</header>
          {['Packs', 'Bosses'].map((name) => (
            <div className="scen" key={name}><b>{name}</b><Sequence steps={build.rot[stage.id][name]} /></div>
          ))}
          <SideNote note={build.rotNotes?.[stage.id]} />
        </div>

        <div className="card">
          <header><h2>Hunt for gear</h2>{all('gear', 'All slots')}</header>
          <p className="muted before">{gear.note}</p>
          {Object.entries(gear.slots).slice(0, 4).map(([slot, stats]) => (
            <div className="skillrow" key={slot}>
              <b><Named>{slot}</Named></b>
              <div className="chips">{stats.slice(0, 3).map((v) => <span className="chip" key={v}><Named>{v}</Named></span>)}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <header><h2>{act.name} to-do</h2>{all('campaign', 'All acts')}</header>
          <Milestones lines={build.milestones[act.id]} />
          <ul className="todo after">
            {todo.map(([id, task, reward], i) => <Check key={id} id={id} checks={checks} toggle={toggle} more={<TaskLine id={id} buildId={build.id} open={i === 0} />}>{task}<small>{reward}</small></Check>)}
            {!todo.length && <li className="muted">All done in this act.</li>}
          </ul>
        </div>

        <Farming act={act.id} level={level} />
        <ActAdvice act={act.id} now />
      </div>
    </>
  );
}

export function Milestones({ lines }: { lines: string[] }) {
  return <div className="miles">{lines.map((line) => <div key={line}><Named>{line}</Named></div>)}</div>;
}

/** Refunds that are due at this level and not yet ticked. */
function RefundCards({ tree, path }: Passives) {
  const { build, level, checks, toggle } = useBuild();
  return path.act.map((step, i) => {
    const id = `respec-${build.id}-${i}`;
    if (step.t !== 'r' || step.lv > level || id in checks) return null;
    // A tree swap can take several refunds. The next one shows once the one before it is ticked.
    const isSameSwap = (other: (typeof path.act)[number]) => other.t === 'r' && other.s === step.s;
    if (path.act.slice(0, i).some((other, j) => isSameSwap(other) && !(`respec-${build.id}-${j}` in checks))) return null;
    const following = path.act.findIndex((other, j) => j > i && isSameSwap(other));
    const inRounds = path.act.filter(isSameSwap).length > 1;
    // Points to take before the next refund, or the rest of this swap.
    const retake = inRounds ? path.act.flatMap((other, j) => (other.t === 'a' && other.s === step.s && j > i && (following < 0 || j < following) ? [{ n: other.n, j }] : [])) : [];
    return (
      <div className="card alert wide" key={id}>
        <header><h2>Respec now: refund {step.nodes.length} points</h2><span className="muted">about {step.gold.toLocaleString('en')} gold</span></header>
        {build.respecNote?.level === step.lv && <p className="muted">{build.respecNote.text}</p>}
        <div className="chips">{step.nodes.map(([n]) => <span className="chip" key={n}><PassivePreview tree={tree} path={path} node={n} at={i - 1} /></span>)}</div>
        {step.change && <p className="after">Then change {changeText(step.change)}. The place on the tree stays, only the attribute changes. The gold above leaves these out.</p>}
        {retake.length > 0 && (
          <>
            <p className="after">Then take these {retake.length} points, in this order.{following > 0 && ' Tick this off after that, and the next refund shows.'}</p>
            <div className="chips">{retake.map(({ n, j }, order) => <span className="chip" key={n}><b>{order + 1}</b><PassivePreview tree={tree} path={path} node={n} at={j} /></span>)}</div>
          </>
        )}
        <ul className="todo after"><Check id={id} checks={checks} toggle={toggle}>Done. Refunded at The Hooded One / Doryani</Check></ul>
      </div>
    );
  });
}

/** Last three and next six points, with a small map of them. */
function NextPassives({ tree, path }: Passives) {
  const { build, level } = useBuild();
  const note = build.treeNote?.text;
  const canvas = useRef<HTMLCanvasElement>(null);
  const cursor = cursorForLevel(path, level);
  const next = nextAdds(path, cursor, 6);
  const latest = path.act.map((_, i) => i).slice(0, cursor + 1).filter((i) => path.act[i].t === 'a').slice(-3);

  useEffect(() => {
    const cv = canvas.current!;
    const draw = () => {
      const nodes = [...next.map((i) => focusNode(path, i)), focusNode(path, cursor)];
      drawTree(cv, tree, path, cursor, fitNodes(cv, tree, nodes, 2200), { set: 0, ahead: 6 });
    };
    draw();
    document.fonts?.ready.then(draw);
    const resize = new ResizeObserver(draw);
    resize.observe(cv);
    return () => resize.disconnect();
    // `next` follows from cursor.
  }, [tree, path, cursor]);

  const chip = (i: number, order?: number) => {
    const step = path.act[i];
    if (step.t !== 'a') return null;
    const set = SET_NAME[step.set];
    return <span className={`chip ${set}`} key={i}>{order && <b>{order}</b>}<PassivePreview tree={tree} path={path} node={step.n} at={i} />{set && ` (${set})`}</span>;
  };
  return (
    <>
      <p className="before">{next.length || !note ? <>At level {level} you should have <b>{pointsIn(stateAt(path, cursor))}</b> points per weapon set.</> : <>You have the whole order: <b>{pointsIn(stateAt(path, cursor))}</b> points.</>}</p>
      {latest.length > 0 && <div className="chips"><span className="muted">Latest:</span>{latest.map((i) => chip(i))}</div>}
      <div className="chips after"><span className="muted">Next:</span>{next.length ? next.map((i, j) => chip(i, j + 1)) : <span>{note ?? 'Tree complete.'}</span>}</div>
      <Link href={tabHref(build.slug, 'tree')} aria-label="Open the full tree"><canvas className="mini" ref={canvas} /></Link>
    </>
  );
}

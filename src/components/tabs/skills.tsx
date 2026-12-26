'use client';
// "Skills" tab: gems, supports, spirit order and ascendancy table.
import { TRIAL_STEPS } from '@/data/how';
import { SUP } from '@/data/supports';
import { lockOf } from '@/lib/guide';
import { useBuild } from '../build-context';
import { Named, Preview, PreviewHint } from '../preview';
import { WhereFor } from '../where';
import { HowTo, SetBadge, SideNote, SourceLine, StagePicker } from '../ui';

// Orb needed for each socket; the first two are free.
const ORBS = ['', '', 'Lesser', 'Greater', 'Perfect'];

function Supports({ names, inside }: { names: string[]; inside?: string }) {
  return (
    <ol className="sockets">
      {[...(inside ? [inside] : []), ...names].map((name, i) => (
        <li key={name}>
          <span className={`pip ${i > 1 ? 'paid' : ''}`} title={ORBS[i] ? `Needs a ${ORBS[i]} Jeweller Orb` : 'Free socket'}>{i + 1}</span>
          <span><Preview name={name} /></span>
          <span className="tier">{name === inside ? 'Skill gem' : SUP[name] ? `Uncut support ${SUP[name]}` : 'Lineage drop'}{ORBS[i] && <> · <Preview name={`${ORBS[i]} Jeweller's Orb`}>{`${ORBS[i]} orb`}</Preview></>}</span>
        </li>
      ))}
    </ol>
  );
}

export function SkillsTab() {
  const { build, level, checks, stageOf } = useBuild();
  const id = stageOf('skills');
  return (
    <>
      <div className="bar"><StagePicker tab="skills" /></div>
      <p className="muted">Sockets 1–2 are free. 3, 4, 5 need a Lesser, Greater, Perfect Jeweller’s Orb. Fill them in number order. <b>Spirit:</b> <Named>{build.spirit[id]}</Named> <PreviewHint /></p>
      <SideNote note={build.stageNotes?.[id]} />
      <div className="grid">
        {build.loadout[id].map(({ s, set, sup, inside, isNew, tip }) => {
          const skill = build.skills[s];
          const lock = lockOf(build, s, level, checks);
          return (
            <article className={`card skill ${lock ? 'locked' : ''}`} key={s}>
              <header><h2><Preview name={s} /></h2><span><SetBadge set={set} /> {isNew && <span className="badge new">{isNew}</span>}</span></header>
              <div className="chips">
                {!(lock && skill.role === 'Ascendancy') && <span className="chip">{skill.role}</span>}
                {skill.t > 0 ? <><span className="chip">Uncut gem {skill.t}</span><span className="chip">Level {skill.lv}+</span></>
                  : lock && <span className="chip">{lock}</span>}
                {skill.attr && <span className="chip">{skill.attr}</span>}
              </div>
              <p className="what">{skill.what}{tip && <b> <Named>{tip}</Named></b>}</p>
              <WhereFor name={s} />
              {sup.length > 0 && <Supports names={sup} inside={inside} />}
            </article>
          );
        })}
        <div className="card wide">
          <header><h2>Ascendancy order</h2></header>
          <div className="scroll">
            <table>
              <thead><tr><th>#</th><th>Where</th><th>Take</th><th>Why</th></tr></thead>
              <tbody>{build.asc.map((row, i) => <tr key={row[0]}>{row.map((cell, column) => <td key={cell}><Named>{cell}</Named>{column === 1 && <HowTo steps={TRIAL_STEPS[i]} />}</td>)}</tr>)}</tbody>
            </table>
          </div>
          {Object.entries(build.ascNotes ?? {}).map(([row, note]) => <SideNote key={row} note={note} />)}
          {(build.mastery || build.anoint) && <p className="muted">{build.mastery} <Named>{build.anoint}</Named></p>}
        </div>
      </div>
      <SourceLine sources={build.sources} />
    </>
  );
}

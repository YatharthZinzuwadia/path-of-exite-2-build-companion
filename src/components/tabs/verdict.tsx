// "Verdict" tab: sourced comparison of the two builds, ladder numbers and sources.
import Link from 'next/link';
import { Fragment } from 'react';
import { buildTitle } from '@/data/builds';
import { duel } from '@/data/builds/duel';
import { monk } from '@/data/builds/monk';
import { ANSWERS, FACTS, LADDER, LIMITS, SOURCES, VERDICT } from '@/data/compare';
import { tabHref } from '@/lib/tabs';
import type { Build, Note } from '@/lib/types';

const Out = ({ url, children }: { url: string; children: string }) => <a href={url} target="_blank" rel="noopener">{children}</a>;
const Source = (props: { url: string; children: string }) => <li><Out {...props} /></li>;

export function VerdictTab({ build }: { build: Build }) {
  // The table compares only the Duelist and the Monk. Other builds say why they were chosen.
  if (build.why) return <Why notes={build.why} title={buildTitle(build)} />;
  return <Comparison />;
}

function Why({ title, notes }: { title: string; notes: Note[] }) {
  return (
    <div className="card">
      <header><h2>Why {title}</h2></header>
      <ul>{notes.map(({ text, source: [url, label] }) => <li key={text}>{text} <Out url={url}>{label}</Out></li>)}</ul>
      <p className="muted">Not tested in game. The <Link href={tabHref(duel.slug, 'verdict')}>table with the Duelist and the Monk</Link> doesn’t cover this build.</p>
    </div>
  );
}

function Comparison() {
  const most = Math.max(...LADDER.rows.map(([, count]) => count));
  return (
    <>
      <div className="winner"><h2>{VERDICT.title}</h2><p>{VERDICT.text}</p></div>
      <div className="qa">{ANSWERS.map(([question, answer, build]) => <div key={question}>{question}<b className={build}>{answer}</b></div>)}</div>
      <div className="grid">
        <div className="card wide">
          <header><h2>Side by side</h2><span className="muted">Sources for 1.0 or later</span></header>
          <table className="versus">
            <thead><tr><th /><th className="duel">Duelist</th><th className="monk">Monk</th></tr></thead>
            <tbody>
              {FACTS.map(({ label, duel, monk, sources }) => (
                <tr key={label}>
                  <td>
                    <b>{label}</b>
                    <div className="small muted">{sources.map(([url, name], i) => <Fragment key={name}>{i > 0 && ', '}<Out url={url}>{name}</Out></Fragment>)}</div>
                  </td>
                  <td>{duel}</td>
                  <td>{monk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <header><h2>{LADDER.title}</h2><Out url={LADDER.url}>{`${LADDER.total.toLocaleString('en')} characters`}</Out></header>
          {LADDER.rows.map(([name, count, build]) => (
            <div className={`lad ${build}`} key={name}>
              <span>{name}</span><div><i style={{ width: `${(count / most) * 100}%` }} /></div><span>{((count / LADDER.total) * 100).toFixed(1)}%</span>
            </div>
          ))}
          <p className="muted">{LADDER.note}</p>
        </div>
        <div className="card">
          <header><h2>What this can’t tell you</h2></header>
          <ul>{LIMITS.map((text) => <li key={text}>{text}</li>)}</ul>
        </div>
        <div className="card">
          <header><h2>Sources and assumptions</h2></header>
          <ul>
            {[duel, monk].flatMap((b) => [
              <Source key={b.guide} url={b.guide}>{`Maxroll: ${buildTitle(b)}`}</Source>,
              <Source key={b.planner} url={b.planner}>{`${b.cls} planner`}</Source>,
            ])}
            {SOURCES.map(([url, label]) => <Source key={url} url={url}>{label}</Source>)}
          </ul>
          <p className="muted">Assumed: softcore trade league, new characters, trading allowed. Passive node names come from Path of Building 2 data; the order is my own sequencing of the planner trees, checked for connectivity, not tested in game. Level estimates per point are approximate.</p>
        </div>
      </div>
    </>
  );
}

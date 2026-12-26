'use client';
// "Verdict" tab: why this build, and the same sourced facts next to any other build.
import { useState, type CSSProperties } from 'react';
import { COMPARE, FACTS, LADDER, LIMITS, SOURCES, type FactId } from '@/data/compare';
import type { BuildSummary, Source } from '@/lib/types';
import { useBuild } from '../build-context';
import { BuildOptions } from '../build-options';

const Out = ({ url, children }: { url: string; children: string }) => <a href={url} target="_blank" rel="noopener">{children}</a>;
const accent = (build: BuildSummary) => ({ '--accent': build.color }) as CSSProperties;

export function VerdictTab({ builds }: { builds: BuildSummary[] }) {
  const { build, tools, setTool } = useBuild();
  const others = builds.filter((b) => b.id !== build.id);
  // The build picked to compare with, or the owner's pick.
  const other = others.find((b) => b.id === tools.versus) ?? others.find((b) => b.pick) ?? others[0];
  const pair = [build, other];
  const rows = pair.flatMap((b) => {
    const ladder = COMPARE[b.id]?.ladder;
    return ladder ? [ladder.build, ...(ladder.ascendancy ? [ladder.ascendancy] : [])].map(([name, count]) => ({ name, count, build: b, url: ladder.url })) : [];
  });
  const most = Math.max(...rows.map(({ count }) => count));
  return (
    <div className="grid">
      <div className={`card wide ${build.pick ? 'hot' : ''}`}>
        <header><h2>Why {build.name}</h2>{build.pick && <span className="pick">My pick</span>}</header>
        <ul>{build.why.map(({ text, source: [url, label] }) => <li key={text}>{text} <span className="small"><Out url={url}>{label}</Out></span></li>)}</ul>
      </div>
      <div className="card wide">
        <header><h2>Side by side</h2><span className="muted">Sources for 1.0 or later</span></header>
        <label className="versus-pick">Compare with <select value={other.id} onChange={(e) => setTool('versus', e.target.value)}><BuildOptions builds={others} value="id" /></select></label>
        <table className="versus">
          <thead><tr><th />{pair.map((b) => <th key={b.id} style={accent(b)}>{b.cls}<span className="small">{b.name}</span></th>)}</tr></thead>
          <tbody>
            {(Object.keys(FACTS) as FactId[]).map((id) => (
              <tr key={id}>
                <th scope="row">{FACTS[id]}</th>
                {pair.map((b) => {
                  const fact = COMPARE[b.id]?.facts[id];
                  return <td key={b.id}>{fact ? <>{fact[0]}<div className="small muted"><Out url={fact[1][0]}>{fact[1][1]}</Out></div></> : <span className="muted">No 1.0 source found</span>}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card">
        <header><h2>{LADDER.title}</h2><Out url={LADDER.url}>{`${LADDER.total.toLocaleString('en')} characters`}</Out></header>
        {rows.map(({ name, count, build: b, url }) => (
          <div className="lad" key={name} style={accent(b)}>
            <Out url={url}>{name}</Out><div><i style={{ width: `${(count / most) * 100}%` }} /></div><span>{((count / LADDER.total) * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
      <div className="card">
        <header><h2>What this can’t tell you</h2></header>
        <ul>{LIMITS.map((text) => <li key={text}>{text}</li>)}</ul>
      </div>
      <div className="card">
        <header><h2>Sources and assumptions</h2></header>
        <ul>{([[build.guide, 'Main guide of this build'], [build.planner, 'Its passive planner'], ...SOURCES] satisfies Source[]).map(([url, label]) => <li key={url}><Out url={url}>{label}</Out></li>)}</ul>
        <p className="muted">Assumed: softcore trade league, new characters, trading allowed. Passive names come from Path of Building data. Not tested in game.</p>
      </div>
    </div>
  );
}

// "Verdict" tab: the comparison, ladder numbers, nerf risk and sources.
import { BUILDS, buildTitle } from '@/data/builds';
import { ANSWERS, BUDGET, LADDER, NERFS, SCORES, SOURCES, VERDICT } from '@/data/compare';

const Source = ({ url, children }: { url: string; children: string }) => <li><a href={url} target="_blank" rel="noopener">{children}</a></li>;

export function VerdictTab() {
  const most = Math.max(...LADDER.rows.map(([, count]) => count));
  return (
    <>
      <div className="winner"><h2>{VERDICT.title}</h2><p>{VERDICT.text}</p></div>
      <div className="qa">{ANSWERS.map(([question, answer, build]) => <div key={question}>{question}<b className={build}>{answer}</b></div>)}</div>
      <div className="grid">
        <div className="card wide">
          <header><h2><span className="duel">Duelist</span> vs <span className="monk">Monk</span></h2><span className="muted">My ratings out of 10, not measured data</span></header>
          {SCORES.map(([metric, duel, monk]) => (
            <div className="vs" key={metric}>
              <div className="l"><span>{duel}</span><i style={{ width: `${duel * 9}%` }} /></div>
              <div className="name">{metric}</div>
              <div className="r"><span>{monk}</span><i style={{ width: `${monk * 9}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="card">
          <header><h2>{LADDER.title}</h2><span className="muted">{LADDER.total}</span></header>
          {LADDER.rows.map(([name, count, share]) => (
            <div className="lad" key={name}><span>{name}</span><div><i style={{ width: `${(count / most) * 100}%` }} /></div><span>{share}</span></div>
          ))}
          {LADDER.notes.map((note) => <p className="muted" key={note}>{note}</p>)}
        </div>
        <div className="card">
          <header><h2>If the nerf bat swings</h2></header>
          <div className="scroll">
            <table>
              <thead><tr><th /><th className="duel">Duelist</th><th className="monk">Monk</th></tr></thead>
              <tbody>{NERFS.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="muted">No build is future-proof. Re-check after any balance patch.</p>
        </div>
        <div className="card">
          <header><h2>Budget, honestly</h2></header>
          <p><b className="duel">Duelist:</b> {BUDGET.duel}</p>
          <p><b className="monk">Monk:</b> {BUDGET.monk}</p>
          <p className="muted">No prices listed: trade prices move daily.</p>
        </div>
        <div className="card">
          <header><h2>Sources and assumptions</h2></header>
          <ul>
            {BUILDS.flatMap((b) => [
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

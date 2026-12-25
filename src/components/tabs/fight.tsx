'use client';
// "Fight" tab: rotations for the chosen stage.
import { useBuild } from '../build-context';
import { Sequence, SideNote, StagePicker } from '../ui';

export function FightTab() {
  const { build, stageOf } = useBuild();
  return (
    <>
      <div className="bar"><StagePicker tab="fight" /></div>
      <div className="card">
        {Object.entries(build.rot[stageOf('fight')]).map(([name, steps]) => (
          <div className="scen" key={name}><h2>{name}</h2><Sequence steps={steps} /></div>
        ))}
      </div>
      <SideNote note={build.rotNotes?.[stageOf('fight')]} />
      <p className="muted">{build.fightNote} No frame-perfect combos needed.</p>
    </>
  );
}

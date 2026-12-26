'use client';
// "Tree" tab: the passive tree, one point at a time.
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { centerOn, clampZoom, drawTree, fitNodes, nodeAt } from '@/lib/draw-tree';
import { changeText, nextAdds, nodeCard, nodeInfo, pointsIn, SET_NAME, stateAt } from '@/lib/passives';
import { resolveCursor, useBuild, type Passives } from '../build-context';
import { usePreviews } from '../preview';

export function TreeTab() {
  const { passives } = useBuild();
  if (passives === 'failed') return <p>The passive tree did not load. Reload the page.</p>;
  return passives ? <TreeView {...passives} /> : <div className="treewait muted">Loading the tree…</div>;
}

function TreeView({ tree, path }: Passives) {
  const { build, level, cursor: chosen, setCursor, camera } = useBuild();
  const cursor = resolveCursor(chosen, path, level);
  const last = path.act.length - 1;
  const { show, hide } = usePreviews();
  const [filter, setFilter] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pulse = useRef<HTMLDivElement>(null);
  // Set by "Whole build", which moves the cursor but frames the camera itself.
  const keepCamera = useRef(false);

  const draw = useCallback(() => {
    const cv = canvas.current;
    const ring = pulse.current;
    if (!cv || !ring) return;
    const step = path.act[cursor];
    // No numbered rings on a refund step: they would cover the red crosses.
    const screen = drawTree(cv, tree, path, cursor, camera.current, { set: filter, ahead: step?.t === 'r' ? 0 : 6, picked });
    // The pulse sits on the newest point while that is in view.
    ring.hidden = true;
    if (screen && step?.t === 'a') {
      const x = screen.X(tree.n[step.n][0]);
      const y = screen.Y(tree.n[step.n][1]);
      ring.hidden = x < 0 || y < 0 || x > cv.clientWidth || y > cv.clientHeight;
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
    }
  }, [tree, path, cursor, filter, picked, camera]);

  // Follow the cursor. Runs before the drawing effect below.
  useEffect(() => {
    if (!keepCamera.current) centerOn(canvas.current!, camera.current, tree, path, cursor);
    keepCamera.current = false;
  }, [tree, path, cursor, camera]);

  useEffect(() => {
    draw();
    document.fonts?.ready.then(draw);
    const resize = new ResizeObserver(draw);
    resize.observe(canvas.current!);
    return () => resize.disconnect();
  }, [draw]);

  const goTo = useCallback((next: number) => {
    setPicked(null);
    setCursor(Math.max(-1, Math.min(last, next)));
  }, [last, setCursor]);

  // Arrow keys step through the points, except while a form field has focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/INPUT|SELECT/.test((e.target as HTMLElement).tagName)) return;
      const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!by) return;
      goTo(cursor + by);
      e.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [cursor, goTo]);

  // Wheel zoom that keeps the point under the mouse still. React's own handler can't stop the page scrolling.
  useEffect(() => {
    const cv = canvas.current!;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const cam = camera.current;
      const box = cv.getBoundingClientRect();
      const mx = e.clientX - box.left - box.width / 2;
      const my = e.clientY - box.top - box.height / 2;
      const s = clampZoom(cam.s * Math.exp(-e.deltaY * 0.0015));
      cam.x += mx / cam.s - mx / s;
      cam.y += my / cam.s - my / s;
      cam.s = s;
      draw();
    };
    cv.addEventListener('wheel', onWheel, { passive: false });
    return () => cv.removeEventListener('wheel', onWheel);
  }, [draw, camera]);

  // Active pointers; moved tells a tap from a drag; pinch is the last finger distance.
  const touch = useRef({ points: new Map<number, [number, number]>(), moved: 0, pinch: 0 }).current;
  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    touch.points.set(e.pointerId, [e.clientX, e.clientY]);
    if (touch.points.size === 1) touch.moved = 0;
    touch.pinch = 0;
  };
  /** Opens the card of the node at a screen position, or closes it when there is none. */
  const preview = (clientX: number, clientY: number, pinned: boolean) => {
    const node = nodeAt(canvas.current!, tree, camera.current, clientX, clientY);
    if (node === null) hide(true);
    else show({ card: nodeCard(tree, path, node, cursor), box: { left: clientX, right: clientX, top: clientY - 10, bottom: clientY + 10 }, pinned });
    return node;
  };
  // One pointer pans, two pinch to zoom, a mouse without a button previews.
  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const from = touch.points.get(e.pointerId);
    if (!from) {
      if (e.pointerType === 'mouse') preview(e.clientX, e.clientY, false);
      return;
    }
    if (touch.moved > 6) hide(true);
    const cam = camera.current;
    const dx = e.clientX - from[0];
    const dy = e.clientY - from[1];
    touch.points.set(e.pointerId, [e.clientX, e.clientY]);
    if (touch.points.size === 1) {
      cam.x -= dx / cam.s;
      cam.y -= dy / cam.s;
      touch.moved += Math.abs(dx) + Math.abs(dy);
    } else {
      const [a, b] = [...touch.points.values()];
      const distance = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (touch.pinch) cam.s = clampZoom((cam.s * distance) / touch.pinch);
      touch.pinch = distance;
      touch.moved = 99;
    }
    draw();
  };
  // A release without movement is a tap: mark the nearest node and keep its card open.
  const onPointerEnd = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!touch.points.delete(e.pointerId)) return;
    touch.pinch = 0;
    if (e.type === 'pointerup' && !touch.points.size && touch.moved < 6) setPicked(preview(e.clientX, e.clientY, true));
  };

  const zoom = (by: number) => {
    camera.current.s = clampZoom(camera.current.s * by);
    draw();
  };
  const showLevel = () => {
    setPicked(null);
    setCursor(null);
    // Already there: the cursor won't change, so recentre by hand.
    centerOn(canvas.current!, camera.current, tree, path, resolveCursor(null, path, level));
    draw();
  };
  const showAll = () => {
    Object.assign(camera.current, fitNodes(canvas.current!, tree, [...stateAt(path, last).keys()], 4000));
    keepCamera.current = cursor !== last;
    setCursor(last);
    draw();
  };

  return (
    <>
      <div className="treebar">
        <button onClick={() => goTo(cursor - 1)}>◀ Back</button>
        <button className="go" onClick={() => goTo(cursor + 1)}>Next point ▶</button>
        <button onClick={showLevel}>My level</button>
        <button onClick={showAll}>Whole build</button>
        <span className="seg" role="group" aria-label="Weapon set shown">
          {['All', 'Set I', 'Set II', 'Set III'].map((label, i) => (
            <button key={label} aria-pressed={filter === i} onClick={() => setFilter(i)}>{label}</button>
          ))}
        </span>
      </div>
      <div className="treewrap">
        <canvas id="tree" ref={canvas} role="img" aria-label="Passive skill tree. The same order is listed as text below."
          onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onPointerLeave={() => hide()} />
        <div id="pulse" ref={pulse} hidden />
        <div className="zoom">
          <button aria-label="Zoom in" onClick={() => zoom(1.4)}>+</button>
          <button aria-label="Zoom out" onClick={() => zoom(0.7)}>−</button>
        </div>
        <StepCard tree={tree} path={path} cursor={cursor} />
      </div>
      <p className="nodeinfo muted">Hover or tap any node to read it.</p>
      {build.treeNote && <p className="note">{build.treeNote.text} <a href={build.treeNote.source[0]} target="_blank" rel="noopener">{build.treeNote.source[1]}</a></p>}
      <input type="range" min={-1} max={last} value={cursor} aria-label="Passive step" onChange={(e) => goTo(Number(e.target.value))} />
      <p className="legend">
        <span><i className="k0" />Allocate (both sets)</span><span><i className="k1" />Weapon set I</span><span><i className="k2" />Set II</span><span><i className="k3" />Set III</span><span><i className="kn" />Coming next</span><span><i className="kr" />Refund</span>
      </p>
    </>
  );
}

/** Describes the current step on top of the tree. */
function StepCard({ tree, path, cursor }: Passives & { cursor: number }) {
  const { build } = useBuild();
  const step = path.act[cursor];
  if (!step) return <div className="stepinfo"><span>Level 1. Nothing allocated yet.</span><b>Press Next point</b></div>;

  const nextStep = nextAdds(path, cursor, 1)[0];
  const next = path.act[nextStep];
  const after = next?.t === 'a' && <div className="muted">Next: {nodeInfo(tree, path, next.n, nextStep)[0]}</div>;
  if (step.t === 'r') {
    return (
      <div className="stepinfo">
        <b>Respec: refund {step.nodes.length}</b>About {step.gold.toLocaleString('en')} gold at level {step.lv}. Red crosses show which.{step.change && ` Then change ${changeText(step.change)}.`}{after}
      </div>
    );
  }
  const [name, stats] = nodeInfo(tree, path, step.n, cursor);
  const warning = build.nodeWarnings?.[name];
  return (
    <div className="stepinfo">
      <span className="muted">Point {pointsIn(stateAt(path, cursor))} · level {step.lv}+{step.set > 0 && ` · weapon set ${SET_NAME[step.set]}`}</span>
      <b>{name}</b>{stats.join(' · ').slice(0, 150)}
      {'KJ'.includes(tree.n[step.n][2]) && <span className="warn">Use a normal level-up point here. Keystones and jewel sockets can’t take weapon set points.</span>}
      {warning && <span className="warn">{warning}</span>}
      {after}
    </div>
  );
}

// Draws the passive tree on a canvas. No React here: components pass in everything it needs.
import { focusNode, nextAdds, nodeInfo, stateAt } from './passives.ts';
import type { NodeKind, PathData, TreeData } from './types.ts';

/** Centre in tree units; s = screen pixels per unit. */
export type Camera = {
  x: number;
  y: number;
  s: number;
  /** Set on a refund step: the zoom before it and the zoom chosen for it. */
  refund?: { from: number; to: number };
};
/** Zoom the Tree tab opens with. */
export const START_ZOOM = 800 / 3600;
export type DrawOptions = {
  /** Weapon set to show, 0 for all. */
  set: number;
  /** How many upcoming points to number. */
  ahead: number;
  /** Node with the tap ring. */
  picked?: number | null;
};

export const clampZoom = (s: number) => Math.max(0.02, Math.min(0.8, s));

/** Node radius by type, in tree units. */
const RADIUS: Record<NodeKind, number> = { s: 36, A: 32, N: 62, K: 92, J: 60 };

/** Draws the tree at step `cursor`; returns tree-to-screen converters, or null when the canvas has no size. */
export function drawTree(canvas: HTMLCanvasElement, tree: TreeData, path: PathData, cursor: number, camera: Camera, options: DrawOptions) {
  // Match the backing store to the screen density so lines stay sharp.
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const g = canvas.getContext('2d');
  if (!w || !h || !g) return null;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);

  // Theme colours come from CSS so the canvas matches the page.
  const style = getComputedStyle(canvas);
  const css = (name: string) => style.getPropertyValue(name).trim();
  const colors = [css('--accent'), css('--set1'), css('--set2'), css('--set3')];
  const display = css('--display');

  // Camera transform: tree units to screen pixels.
  const k = camera.s;
  const X = (v: number) => (v - camera.x) * k + w / 2;
  const Y = (v: number) => (v - camera.y) * k + h / 2;

  // show: allocated and visible in this filter. up: next points. refund: nodes to cross out.
  const have = stateAt(path, cursor);
  const show = (n: number) => n === path.start || (have.has(n) && (options.set === 0 || have.get(n) === 0 || have.get(n) === options.set));
  const upcoming = nextAdds(path, cursor, options.ahead).map((i) => path.act[i]).filter((a) => a.t === 'a').map((a) => a.n);
  const up = new Set(upcoming);
  const refundStep = [path.act[cursor + 1], path.act[cursor]].find((a) => a?.t === 'r');
  const refund = new Set(refundStep?.t === 'r' ? refundStep.nodes.map(([n]) => n) : []);

  // Strokes one connection, straight or along its arc.
  function strokeEdge(edge: number[]) {
    const [from, to, cx, cy, r] = edge;
    const a = tree.n[from];
    const b = tree.n[to];
    g!.beginPath();
    if (edge.length > 2) {
      const start = Math.atan2(a[1] - cy, a[0] - cx);
      let turn = Math.atan2(b[1] - cy, b[0] - cx) - start;
      while (turn > Math.PI) turn -= 2 * Math.PI;
      while (turn < -Math.PI) turn += 2 * Math.PI;
      g!.arc(X(cx), Y(cy), r * k, start, start + turn, turn < 0);
    } else {
      g!.moveTo(X(a[0]), Y(a[1]));
      g!.lineTo(X(b[0]), Y(b[1]));
    }
    g!.stroke();
  }

  // Skip anything well outside the viewport.
  const visible = (n: number) => {
    const x = X(tree.n[n][0]);
    const y = Y(tree.n[n][1]);
    return x > -300 && x < w + 300 && y > -300 && y < h + 300;
  };

  // Dim connections are drawn now; highlighted ones are kept and drawn on top.
  const lit: [edge: number[], color: string][] = [];
  g.strokeStyle = '#242a35';
  g.lineWidth = Math.max(0.7, 9 * k);
  for (const edge of tree.e) {
    const [a, b] = edge;
    if (!visible(a) && !visible(b)) continue;
    const setA = have.get(a);
    const setB = have.get(b);
    if (show(a) && show(b) && (!setA || !setB || setA === setB)) lit.push([edge, colors[setA || setB || 0]]);
    else if ((up.has(a) && (show(b) || up.has(b))) || (up.has(b) && show(a))) lit.push([edge, '#cfd4de']);
    else strokeEdge(edge);
  }
  g.lineWidth = Math.max(2, 20 * k);
  for (const [edge, color] of lit) {
    g.strokeStyle = color;
    strokeEdge(edge);
  }

  // Nodes: diamond for jewel sockets, circle otherwise, then refund cross and tap ring.
  tree.n.forEach(([nx, ny, kind], n) => {
    if (!visible(n)) return;
    const big = kind === 'N' || kind === 'K';
    const r = Math.max(kind === 's' || kind === 'A' ? 1.2 : 2.4, RADIUS[kind] * k);
    const x = X(nx);
    const y = Y(ny);
    const on = show(n);
    g.beginPath();
    if (kind === 'J') {
      g.moveTo(x, y - r * 1.2);
      g.lineTo(x + r * 1.2, y);
      g.lineTo(x, y + r * 1.2);
      g.lineTo(x - r * 1.2, y);
      g.closePath();
    } else g.arc(x, y, r, 0, 7);
    g.fillStyle = on ? colors[have.get(n) ?? 0] : big ? '#2a3140' : '#171b23';
    g.fill();
    g.lineWidth = kind === 'K' ? 2 : 1;
    g.strokeStyle = on ? '#fff8' : big ? '#6b7486' : '#3a4150';
    g.stroke();
    if (refund.has(n)) {
      const q = r + 3;
      g.strokeStyle = css('--bad');
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(x - q, y - q);
      g.lineTo(x + q, y + q);
      g.moveTo(x + q, y - q);
      g.lineTo(x - q, y + q);
      g.stroke();
    }
    if (options.picked === n) {
      g.strokeStyle = '#fff';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(x, y, r + 7, 0, 7);
      g.stroke();
    }
  });

  g.textAlign = 'center';
  // Names of keystones and notables on the path, only when zoomed in enough to stay readable.
  if (k > 0.14) {
    g.font = `600 12px ${display}`;
    tree.n.forEach(([nx, ny, kind], n) => {
      if ((kind !== 'N' && kind !== 'K') || !(show(n) || up.has(n)) || !visible(n)) return;
      const y = Y(ny) + RADIUS[kind] * k + 13;
      const name = nodeInfo(tree, path, n, cursor)[0];
      g.lineWidth = 3;
      g.strokeStyle = '#090b0f';
      g.strokeText(name, X(nx), y);
      g.fillStyle = '#ece8df';
      g.fillText(name, X(nx), y);
    });
  }

  // Numbered rings on the next points, last to first so ring 1 ends up on top.
  g.font = `700 12px ${display}`;
  g.textBaseline = 'middle';
  for (let i = upcoming.length - 1; i >= 0; i--) {
    const [nx, ny, kind] = tree.n[upcoming[i]];
    const x = X(nx);
    const y = Y(ny);
    const r = Math.max(6, RADIUS[kind] * k + 4);
    g.strokeStyle = '#fff';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.stroke();
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(x + r, y - r, 8, 0, 7);
    g.fill();
    g.fillStyle = '#111';
    g.fillText(String(i + 1), x + r, y - r + 0.5);
  }
  g.textBaseline = 'alphabetic';
  return { X, Y };
}

/** Camera that frames the given nodes; minSpan stops it zooming in too far. */
export function fitNodes(canvas: HTMLCanvasElement, tree: TreeData, nodes: number[], minSpan: number): Camera {
  const xs = nodes.map((n) => tree.n[n][0]);
  const ys = nodes.map((n) => tree.n[n][1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = canvas.clientWidth || 600;
  const h = canvas.clientHeight || 400;
  return {
    x: (x0 + x1) / 2,
    y: (y0 + y1) / 2,
    s: Math.min(w / Math.max(x1 - x0 + 700, minSpan), h / Math.max(y1 - y0 + 700, (minSpan * h) / w)),
  };
}

/** Height of the step card that covers the top of the canvas on refund steps, roughly. */
const CARD = 110;

/** Moves the camera onto a path step, keeping the zoom. A refund step zooms out to show every refunded node. */
export function centerOn(canvas: HTMLCanvasElement, camera: Camera, tree: TreeData, path: PathData, cursor: number) {
  const step = path.act[cursor];
  const [x, y] = tree.n[focusNode(path, cursor)];
  // Leaving a refund step goes back to the zoom before it, unless the player has zoomed since.
  const before = camera.refund?.to === camera.s ? camera.refund.from : camera.s;
  const s = before > 0.05 ? before : (canvas.clientWidth || 800) / 3600;
  Object.assign(camera, { x, y, s, refund: undefined });
  if (step?.t !== 'r') return;
  // Fit the nodes into the space under the card.
  const h = canvas.clientHeight || 400;
  const fit = fitNodes(canvas, tree, step.nodes.map(([n]) => n), 0);
  const to = Math.min(s, (fit.s * (h - CARD)) / h);
  Object.assign(camera, { x: fit.x, y: fit.y - CARD / 2 / to, s: to, refund: { from: s, to } });
}

/** Node nearest to a point on the canvas, or null when none is close. */
export function nodeAt(canvas: HTMLCanvasElement, tree: TreeData, camera: Camera, clientX: number, clientY: number): number | null {
  const box = canvas.getBoundingClientRect();
  const x = camera.x + (clientX - box.left - box.width / 2) / camera.s;
  const y = camera.y + (clientY - box.top - box.height / 2) / camera.s;
  let best: number | null = null;
  let distance = Math.max(110, 16 / camera.s);
  tree.n.forEach(([nx, ny], n) => {
    const d = Math.hypot(nx - x, ny - y);
    if (d < distance) {
      distance = d;
      best = n;
    }
  });
  return best;
}

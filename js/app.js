/* Companion logic. js/content.js holds BUILDS, ACTS, SUP, SCORES; data/ holds the passive tree. */
(function(){
'use strict';
// First element matching a CSS selector.
const $ = s => document.querySelector(s);
// Escapes text before it goes into an HTML string.
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// localStorage key. Change the suffix if the saved shape changes.
const STORE = 'poe2companion.v1';
// Weapon set labels by index; 0 means the point is shared by every set.
const SETNAME = ['', 'I', 'II', 'III'];
// Gold cost of one passive refund, indexed by character level - 1 (Path of Building 2 data)
const RESPEC = [15,19,25,31,39,46,60,73,85,98,113,128,145,163,182,211,225,241,257,273,290,308,326,344,364,384,404,425,447,470,493,517,542,567,593,620,648,676,706,736,767,799,832,866,900,936,973,1010,1049,1089,1130,1172,1215,1259,1304,1351,1399,1448,1498,1550,1603,1657,1713,1770,1829,1889,1950,2014,2078,2145,2213,2282,2354,2427,2502,2578,2657,2737,2820,2904,3089,3281,3480,3686,3899,4120,4349,4585,4829,5081,5509,5952,6412,6889,7383,7895,8425,8974,9542,10129];

/* ---------- saved state ---------- */
// Live state. Level is kept per build; tools holds calculator inputs and is not saved.
const S = { build:'duel', level:{duel:1,monk:1}, tab:'now', checks:{}, tools:{} };
// Gear stage picked by hand on the Skills, Gear and Fight tabs.
const view = { skill:null, gear:null, fight:null };          // null = follow the character level
// cursor: index of the last applied path step (-1 = none). setFilter: 0 = all sets.
// cam: centre in tree units, s = screen pixels per unit. picked: tapped node.
let TREE = null, PATHS = null, cursor = null, setFilter = 0, cam = {x:0,y:0,s:0.1}, picked = null;

// Copies saved data into state, ignoring anything missing or out of range.
function adopt(d){
  if (!d || typeof d !== 'object') return;
  if (d.build === 'duel' || d.build === 'monk') S.build = d.build;
  for (const k of ['duel','monk']) if (d.level && d.level[k] >= 1) S.level[k] = Math.min(100, d.level[k]|0);
  if (d.checks) S.checks = Object.assign({}, d.checks);
}
// Restore progress. Storage can be blocked or hold bad JSON, so failures are ignored.
try { adopt(JSON.parse(localStorage.getItem(STORE))); } catch(e){}

// The part of the state worth keeping between visits.
const snapshot = () => ({build:S.build, level:S.level, checks:S.checks});
// Writes progress to this browser.
function save(){
  try { localStorage.setItem(STORE, JSON.stringify(snapshot())); }
  catch(e){ $('#savestate').textContent = 'progress not saved: browser storage is blocked'; }
}

/* ---------- derived values ---------- */
// Current build and its level.
const B = () => BUILDS[S.build];
const L = () => S.level[S.build];
// Gear stage and campaign act that contain a level.
const stageAt = l => B().stages.find(s => l >= s.from && l <= s.to) || B().stages[0];
const actIndex = l => ACTS.findIndex(a => l >= a.lv[0] && l <= a.lv[1]);
// Point-by-point passive path of the current build.
const path = () => PATHS[S.build];
// Level at which a skill first appears within a stage.
const unlockOf = (name, stage) => Math.max(B().skills[name].lv, stage.from);
// Skills of the current stage that are already unlocked.
const loadoutNow = () => { const st = stageAt(L()); return B().loadout[st.id].filter(x => B().skills[x.s].lv <= Math.max(L(), 1)); };
// Level by which each ascendancy should be done (entry i+1 belongs to ascendancy i).
const ASC_DUE = [1, 22, 40, 60, 75];
// What a skill still needs before you can use it ('' once you have it). Skills with lv 0
// come from the ascendancy row that names them, ticked off or due by level.
function lockOf(name){
  const k = B().skills[name];
  if (k.lv) return k.lv > L() ? 'lv ' + k.lv : '';
  const i = B().asc.findIndex(a => a[2].endsWith(name) || a[3].includes('Grants ' + name));
  return i < 0 || checked(`asc-${S.build}-${i}`) || L() >= ASC_DUE[i+1] ? '' : B().asc[i][0] + ' Ascendancy';
}
// Checklist state, and the HTML for one checklist row (data-check is the saved id).
const checked = k => !!S.checks[k];
const ck = (key, html) => `<li><label><input type="checkbox" id="c-${esc(key)}" data-check="${esc(key)}" ${checked(key)?'checked':''}><span>${html}</span></label></li>`;

// Last path step available at a level.
function cursorForLevel(l){ const a = path().act; let i = -1; while (i+1 < a.length && a[i+1].lv <= l) i++; return i; }
// Allocated nodes after step c, as node -> weapon set (refunds removed).
function stateAt(c){
  const have = new Map();
  const a = path().act;
  for (let i = 0; i <= c; i++) {
    const x = a[i];
    if (x.t === 'a') have.set(x.n, x.set); else for (const [n] of x.nodes) have.delete(n);
  }
  return have;
}
// [name, stats] of a node, falling back to its type for unnamed ones.
const info = n => path().info[n] || [ {s:'Passive',A:'Attribute',N:'Notable',K:'Keystone',J:'Jewel socket'}[TREE.n[n][2]] || 'Passive', [] ];
// Points used per weapon set: shared points plus the fullest set.
function pointsIn(have){ let k = [0,0,0,0]; for (const s of have.values()) k[s]++; return k[0] + Math.max(k[1],k[2],k[3]); }
// Indexes of the next `count` allocation steps after c.
function nextAdds(c, count){
  const out = [], a = path().act;
  for (let i = c+1; i < a.length && out.length < count; i++) if (a[i].t === 'a') out.push(i);
  return out;
}

/* ---------- tree drawing ---------- */
// Reads a theme colour from CSS so the canvas matches the page.
const css = v => getComputedStyle(document.body).getPropertyValue(v).trim();
// Node radius by type, in tree units.
const RAD = {s:36, A:32, N:62, K:92, J:60};
// Draws the tree at step c onto a canvas; returns tree-to-screen converters.
// opts.set filters by weapon set, opts.ahead is how many upcoming points to number.
function drawTree(cv, c, camera, opts){
  // Match the backing store to the screen density so lines stay sharp.
  const dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (!w || !h) return;
  if (cv.width !== Math.round(w*dpr) || cv.height !== Math.round(h*dpr)) { cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr); }
  const g = cv.getContext('2d');
  g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,w,h);
  // Camera transform: tree units to screen pixels.
  const k = camera.s, tx = w/2 - camera.x*k, ty = h/2 - camera.y*k;
  const X = v => v*k + tx, Y = v => v*k + ty;
  const have = stateAt(c), start = path().start;
  const col = [css('--accent'), css('--set1'), css('--set2'), css('--set3')], bad = css('--bad');
  // show: allocated and visible in this filter. upcoming: next points. refund: nodes to cross out.
  const show = n => n === start || (have.has(n) && (opts.set === 0 || have.get(n) === 0 || have.get(n) === opts.set));
  const upcoming = nextAdds(c, opts.ahead), up = new Set(upcoming.map(i => path().act[i].n));
  const action = path().act[c+1] && path().act[c+1].t === 'r' ? path().act[c+1] : (path().act[c] && path().act[c].t === 'r' ? path().act[c] : null);
  const refund = new Set(action ? action.nodes.map(x => x[0]) : []);

  // Strokes one connection, straight or along its arc.
  function edge(e){
    g.beginPath();
    const a = TREE.n[e[0]], b = TREE.n[e[1]];
    if (e.length > 2) {
      const cx = e[2], cy = e[3], r = e[4];
      let a1 = Math.atan2(a[1]-cy, a[0]-cx), a2 = Math.atan2(b[1]-cy, b[0]-cx);
      let d = a2 - a1; while (d > Math.PI) d -= 2*Math.PI; while (d < -Math.PI) d += 2*Math.PI;
      g.arc(X(cx), Y(cy), r*k, a1, a1+d, d < 0);
    } else { g.moveTo(X(a[0]), Y(a[1])); g.lineTo(X(b[0]), Y(b[1])); }
    g.stroke();
  }
  // Skip anything well outside the viewport.
  const visible = n => { const x = X(TREE.n[n][0]), y = Y(TREE.n[n][1]); return x > -300 && x < w+300 && y > -300 && y < h+300; };
  // Dim connections are drawn now; highlighted ones are kept and drawn on top.
  const lit = [];
  g.strokeStyle = '#242a35'; g.lineWidth = Math.max(.7, 9*k);
  for (const e of TREE.e) {
    if (!visible(e[0]) && !visible(e[1])) continue;
    const on = show(e[0]) && show(e[1]) && (!have.get(e[0]) || !have.get(e[1]) || have.get(e[0]) === have.get(e[1]));
    const soon = (up.has(e[0]) && (show(e[1]) || up.has(e[1]))) || (up.has(e[1]) && (show(e[0]) || up.has(e[0])));
    if (on) lit.push([e, col[have.get(e[0]) || have.get(e[1]) || 0]]); else if (soon) lit.push([e, '#cfd4de']); else edge(e);
  }
  g.lineWidth = Math.max(2, 20*k);
  for (const [e, color] of lit) { g.strokeStyle = color; edge(e); }

  for (let n = 0; n < TREE.n.length; n++) {
    if (!visible(n)) continue;
    // One node: diamond for jewel sockets, circle otherwise, then refund cross and tap ring.
    const [nx, ny, t] = TREE.n[n];
    const r = Math.max(t === 's' || t === 'A' ? 1.2 : 2.4, RAD[t]*k), x = X(nx), y = Y(ny), on = show(n);
    g.beginPath();
    if (t === 'J') { g.moveTo(x, y-r*1.2); g.lineTo(x+r*1.2, y); g.lineTo(x, y+r*1.2); g.lineTo(x-r*1.2, y); g.closePath(); }
    else g.arc(x, y, r, 0, 7);
    g.fillStyle = on ? col[have.get(n) || 0] : (t === 'N' || t === 'K' ? '#2a3140' : '#171b23');
    g.fill();
    g.lineWidth = t === 'K' ? 2 : 1; g.strokeStyle = on ? '#fff8' : (t === 'N' || t === 'K' ? '#6b7486' : '#3a4150'); g.stroke();
    if (refund.has(n)) { g.strokeStyle = bad; g.lineWidth = 3; const q = r+3; g.beginPath(); g.moveTo(x-q,y-q); g.lineTo(x+q,y+q); g.moveTo(x+q,y-q); g.lineTo(x-q,y+q); g.stroke(); }
    if (picked === n) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x,y,r+7,0,7); g.stroke(); }
  }
  // Keystone and notable names near the current path once zoomed in
  // Names only when zoomed in enough to stay readable.
  if (k > 0.14) {
    g.font = '600 12px ' + css('--display'); g.textAlign = 'center';
    for (let n = 0; n < TREE.n.length; n++) {
      const t = TREE.n[n][2];
      if ((t !== 'N' && t !== 'K') || !(show(n) || up.has(n)) || !visible(n)) continue;
      const x = X(TREE.n[n][0]), y = Y(TREE.n[n][1]) + RAD[t]*k + 13, name = info(n)[0];
      g.lineWidth = 3; g.strokeStyle = '#090b0f'; g.strokeText(name, x, y); g.fillStyle = '#ece8df'; g.fillText(name, x, y);
    }
  }
  // numbered rings on the next points
  g.font = '700 12px ' + css('--display'); g.textAlign = 'center'; g.textBaseline = 'middle';
  // Drawn last-to-first so ring 1 ends up on top.
  upcoming.slice().reverse().forEach((i, rev) => {
    const order = upcoming.length - rev, n = path().act[i].n, t = TREE.n[n][2];
    const x = X(TREE.n[n][0]), y = Y(TREE.n[n][1]), r = Math.max(6, RAD[t]*k + 4);
    g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x,y,r,0,7); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x+r, y-r, 8, 0, 7); g.fill(); g.fillStyle = '#111'; g.fillText(order, x+r, y-r+.5);
  });
  g.textBaseline = 'alphabetic';
  return {X, Y};
}

// Camera that frames the given nodes; minSpan stops it zooming in too far.
function fitNodes(cv, nodes, minSpan){
  if (!nodes.length) nodes = [path().start];
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for (const n of nodes) { const [x,y] = TREE.n[n]; x0=Math.min(x0,x); y0=Math.min(y0,y); x1=Math.max(x1,x); y1=Math.max(y1,y); }
  const w = cv.clientWidth || 600, h = cv.clientHeight || 400;
  return {x:(x0+x1)/2, y:(y0+y1)/2, s:Math.min(w/Math.max(x1-x0+700, minSpan), h/Math.max(y1-y0+700, minSpan*h/w))};
}
// Node a path step is about (the first one for a refund).
function focusNode(c){ const a = path().act[c]; if (!a) return path().start; return a.t === 'a' ? a.n : a.nodes[0][0]; }
// Set while a respec step is zoomed out: from = the zoom before, to = the zoom used.
let respecZoom = null;
// Centres the big tree on a step, optionally keeping the current zoom.
// A respec step zooms out far enough to show every refunded node.
function centerOn(c, keepZoom){
  const cv = $('#tree'), a = path().act[c], [x,y] = TREE.n[focusNode(c)];
  const last = respecZoom && respecZoom.to === cam.s ? respecZoom.from : cam.s;
  const s = keepZoom && last > .05 ? last : (cv.clientWidth || 800) / 3600;
  respecZoom = null; cam = {x, y, s};
  if (a && a.t === 'r') {
    // Fit into the space under the step card, which is about 110px tall.
    const fit = fitNodes(cv, a.nodes.map(([n]) => n), 0), h = cv.clientHeight || 400, card = 110;
    const z = Math.min(s, fit.s * (h - card) / h);
    cam = {x: fit.x, y: fit.y - card / 2 / z, s: z};
    respecZoom = {from: s, to: z};
  }
}

// Redraws the Tree tab: canvas, step card, pulse marker, slider and set buttons.
function drawMain(){
  if (!TREE || S.tab !== 'tree') return;
  const acts = path().act, a = acts[cursor], have = stateAt(cursor);
  // No numbered rings on a respec step: they would cover the red crosses.
  const cv = $('#tree'), pr = drawTree(cv, cursor, cam, {set:setFilter, ahead: a && a.t === 'r' ? 0 : 6});
  const box = $('#stepinfo'), pulse = $('#pulse');
  const nxt = nextAdds(cursor, 1)[0];
  let html;
  if (!a) html = `<span>Level 1. Nothing allocated yet.</span><b>Press Next point</b>`;
  else if (a.t === 'r') html = `<b>Respec: refund ${a.nodes.length}</b>About ${a.gold.toLocaleString()} gold at level ${a.lv}. Red crosses show which.`;
  else {
    const [name, stats] = info(a.n);
    html = `<span class="muted">Point ${pointsIn(have)} · level ${a.lv}+${a.set ? ' · weapon set ' + SETNAME[a.set] : ''}</span><b>${esc(name)}</b>${esc(stats.join(' · ').slice(0,150))}`;
    if ('KJ'.includes(TREE.n[a.n][2])) html += `<span class="warn">Use a normal level-up point here. Keystones and jewel sockets can’t take weapon set points.</span>`;
    if (name === 'Giant\'s Blood') html += `<span class="warn">Only click this once your Str and Dex cover both swords. Until then spend the point on the next one.</span>`;
  }
  if (nxt !== undefined && a) html += `<div class="muted">Next: ${esc(info(acts[nxt].n)[0])}</div>`;
  box.innerHTML = html;
  // Clear the tapped node's text once nothing is picked any more.
  if (picked === null) $('#nodeinfo').textContent = 'Tap any node to read it.';
  if (a && a.t === 'a' && pr) { const [x,y] = TREE.n[a.n]; const px = pr.X(x), py = pr.Y(y); pulse.hidden = px<0||py<0||px>cv.clientWidth||py>cv.clientHeight; pulse.style.left = px+'px'; pulse.style.top = py+'px'; }
  else pulse.hidden = true;
  const range = $('#step-range'); range.max = acts.length - 1; range.min = -1; range.value = cursor;
  document.querySelectorAll('#setseg button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === setFilter));
}

/* ---------- panels ---------- */
// Support sockets of one skill; sockets 3 to 5 need Jeweller orbs.
function supList(x){
  return `<ol class="sockets">${x.sup.map((n,i) => {
    const t = SUP[n], orb = ['','','Lesser Jeweller','Greater Jeweller','Perfect Jeweller'][i] || '';
    return `<li><span class="pip ${i>1?'paid':''}" title="${orb ? 'Needs a '+orb+' Orb' : 'Free socket'}">${i+1}</span><span>${esc(n)}</span><span class="tier">${t ? 'Uncut support '+t : 'Lineage drop'}${orb ? ' · '+orb.split(' ')[0]+' orb' : ''}</span></li>`;
  }).join('')}</ol>`;
}

// "Now" tab: what to do at the current level, as cards.
function renderNow(){
  const l = L(), b = B(), st = stageAt(l), ai = actIndex(l), act = ACTS[ai], c = cursorForLevel(l);
  const have = stateAt(c), acts = path().act;
  const cards = [];

  // Refunds that are due and not yet ticked.
  acts.forEach((a, i) => {
    if (a.t !== 'r' || a.lv > l) return;
    const key = `respec-${S.build}-${i}`;
    if (checked(key)) return;
    const names = a.nodes.map(([n]) => info(n)[0]);
    cards.push(`<div class="card alert wide"><header><h3>Respec now: refund ${a.nodes.length} points</h3><span class="muted">about ${a.gold.toLocaleString()} gold</span></header>
      ${S.build==='duel' && i && a.lv===41 ? '<p class="muted">Have both Greentusks (or a sword + buckler) before you refund.</p>' : ''}
      <div class="chips">${names.map(n=>`<span class="chip">${esc(n)}</span>`).join('')}</div>
      <ul class="todo" style="margin-top:10px">${ck(key, 'Done. Refunded at The Hooded One / Doryani')}</ul></div>`);
  });

  // Ascendancies that are due and not ticked yet.
  const ascDue = b.asc.map((x,i)=>({x,i})).filter(({i}) => l >= ASC_DUE[i+1] && !checked(`asc-${S.build}-${i}`));
  if (ascDue.length) cards.push(`<div class="card hot wide"><header><h3>Ascendancy waiting</h3></header><ul class="todo">${ascDue.map(({x,i}) => ck(`asc-${S.build}-${i}`, `${x[0]}: <b>${esc(x[2])}</b><small>${esc(x[1])}</small>`)).join('')}</ul></div>`);

  // Passive tree card: last three and next six points.
  const newest = []; for (let i = c; i >= 0 && newest.length < 3; i--) if (acts[i].t === 'a') newest.unshift(i);
  const nexts = nextAdds(c, 6);
  const chip = (i, num) => { const a = acts[i]; return `<span class="chip ${SETNAME[a.set]}">${num ? `<b>${num}</b>` : ''}${esc(info(a.n)[0])}${a.set ? ' ('+SETNAME[a.set]+')' : ''}</span>`; };
  cards.push(`<div class="card"><header><h3>Passive tree</h3><button class="link" data-act="tab" data-v="tree">Open full tree</button></header>
    <p style="margin:0 0 6px">At level ${l} you should have <b>${pointsIn(have)}</b> points per weapon set.</p>
    ${newest.length ? `<div class="chips"><span class="muted">Latest:</span>${newest.map(i=>chip(i)).join('')}</div>` : ''}
    <div class="chips" style="margin-top:8px"><span class="muted">Next:</span>${nexts.map((i,j)=>chip(i,j+1)).join('') || '<span>Tree complete.</span>'}</div>
    <canvas class="mini" id="mini" data-act="tab" data-v="tree" aria-label="Next points on the tree"></canvas></div>`);

  // Skill card, plus the next level that adds something not used in an earlier stage.
  // NEW: the gem unlocks at this very level, or this level starts the stage that adds it.
  const lo = loadoutNow().filter(x => b.skills[x.s].role !== 'Ascendancy' || !lockOf(x.s));
  let upcoming = [];
  for (const s of b.stages) for (const x of b.loadout[s.id]) {
    const u = unlockOf(x.s, s);
    if (u > l && b.skills[x.s].lv > 0 && !b.stages.filter(p => p.from < s.from).some(p => b.loadout[p.id].some(y => y.s === x.s))) upcoming.push([u, x.s]);
  }
  upcoming.sort((p,q) => p[0]-q[0]);
  const seen = new Set(); upcoming = upcoming.filter(([,n]) => !seen.has(n) && seen.add(n));
  const nextLv = upcoming.length ? upcoming[0][0] : null;
  cards.push(`<div class="card"><header><h3>Socket these · ${esc(st.name)}</h3><button class="link" data-act="tab" data-v="skills">All details</button></header>
    ${lo.map(x => { const k = b.skills[x.s], lock = lockOf(x.s); return `<div class="skillrow${lock?' locked':''}"><div><b>${esc(x.s)}</b> ${x.set?`<span class="badge ${x.set}">Set ${x.set}</span>`:''} ${lock ? `<span class="badge lock">${esc(lock)}</span>` : k.lv===l || (st.from===l && x.isNew) ? '<span class="badge new">NEW</span>' : ''}<div class="muted" style="font-size:12px">${k.t ? 'Uncut '+k.t : esc(k.role)}</div>${x.tip ? `<div style="font-size:12px">${esc(x.tip)}</div>` : ''}</div><div class="chips">${x.sup.map(n=>`<span class="chip">${esc(n)}</span>`).join('') || '<span class="muted">no supports</span>'}</div></div>`; }).join('')}
    ${nextLv ? `<p class="muted" style="margin:10px 0 0">Next to add, at level ${nextLv}:${upcoming.filter(u=>u[0]===nextLv).map(u=>esc(u[1])).join(', ')}</p>` : ''}</div>`);

  // Short rotation for packs and bosses.
  const rot = b.rot[st.id];
  cards.push(`<div class="card"><header><h3>Press this</h3><button class="link" data-act="tab" data-v="fight">All fights</button></header>
    ${['Packs','Bosses'].map(n => `<div class="scen"><b>${n}</b>${seq(rot[n])}</div>`).join('')}</div>`);

  // Top gear priorities.
  const g = b.gear[st.id];
  cards.push(`<div class="card"><header><h3>Hunt for gear</h3><button class="link" data-act="tab" data-v="gear">All slots</button></header>
    <p class="muted" style="margin:0 0 6px">${esc(g.note)}</p>
    ${Object.entries(g.slots).slice(0,4).map(([slot,m]) => `<div class="skillrow"><b>${esc(slot)}</b><div class="chips">${m.slice(0,3).map(v=>`<span class="chip">${esc(v)}</span>`).join('')}</div></div>`).join('')}</div>`);

  // Unticked rewards of the current act.
  const open = act.items.filter(it => !checked(it[0]));
  cards.push(`<div class="card"><header><h3>${esc(act.name)} to-do</h3><button class="link" data-act="tab" data-v="campaign">All acts</button></header>
    <p class="miles">${act[S.build].map(esc).join('<br>')}</p>
    <ul class="todo" style="margin-top:10px">${open.map(it => ck(it[0], `${esc(it[1])}<small>${esc(it[2])}</small>`)).join('') || '<li class="muted">All done in this act.</li>'}</ul></div>`);

  $('#p-now').innerHTML = `<div class="facts">${b.facts.map(f=>`<div class="fact"><span>${f[0]}</span><b>${esc(f[1])}</b></div>`).join('')}</div><div class="grid">${cards.join('')}</div>`;
  requestAnimationFrame(drawMini);
}
// Small tree on the "Now" tab, framed around the next points.
function drawMini(){
  const cv = $('#mini'); if (!cv || !TREE || S.tab !== 'now') return;
  const c = cursorForLevel(L());
  const nodes = nextAdds(c, 6).map(i => path().act[i].n);
  if (c >= 0) nodes.push(focusNode(c)); else nodes.push(path().start);
  drawTree(cv, c, fitNodes(cv, nodes, 2200), {set:0, ahead:6});
}
// Short names the rotations use for some skills.
const SHORT = {'Poisonburst Arrow':'Poisonburst', 'Archon of Chayula':'Archon', 'Infernal Cry':'Cry'};
// Lock note for a rotation key: the first skill it names that you don't have yet.
const keyLock = label => Object.keys(B().skills).filter(n => label.includes(SHORT[n] || n)).map(lockOf).find(Boolean) || '';
// A rotation as a row of key caps. A key you can't use yet is dimmed and says why.
const seq = steps => `<div class="seq">${steps.map(s => { const lock = keyLock(s[0]), hint = lock || s[1]; return `<span class="key${lock?' locked':''}">${esc(s[0])}${hint?`<small>${esc(hint)}</small>`:''}</span>`; }).join('<span class="arrow">→</span>')}</div>`;
// Stage switcher shared by the Skills, Gear and Fight tabs.
const stageSeg = (which) => { const cur = view[which] || stageAt(L()).id; return `<span class="seg">${B().stages.map(s => `<button data-act="stage" data-w="${which}" data-v="${s.id}" aria-pressed="${s.id===cur}">${esc(s.name)} · ${s.from}${s.to<100?'–'+s.to:'+'}</button>`).join('')}</span>`; };

// "Skills" tab: gems, supports, spirit order and ascendancy table.
function renderSkills(){
  const b = B(), id = view.skill || stageAt(L()).id;
  const cards = b.loadout[id].map(x => {
    const k = b.skills[x.s], lock = lockOf(x.s);
    return `<article class="card skill ${lock?'locked':''}"><header style="margin:0"><h3>${esc(x.s)}</h3><span>${x.set?`<span class="badge ${x.set}">Set ${x.set}</span> `:''}${x.isNew?`<span class="badge new">${esc(x.isNew)}</span>`:''}</span></header>
      <div class="chips">${lock && k.role === 'Ascendancy' ? '' : `<span class="chip">${esc(k.role)}</span>`}${k.t ?`<span class="chip">Uncut gem ${k.t}</span><span class="chip">Level ${k.lv}+</span>` : lock ? `<span class="chip">${esc(lock)}</span>` : ''}${k.attr?`<span class="chip">${esc(k.attr)}</span>`:''}</div>
      <p class="what">${esc(k.what)}${x.tip?' <b>'+esc(x.tip)+'</b>':''}</p>${x.sup.length?supList(x):''}</article>`;
  }).join('');
  $('#p-skills').innerHTML = `<div class="bar">${stageSeg('skill')}</div>
    <p class="muted">Sockets 1–2 are free. 3, 4, 5 need a Lesser, Greater, Perfect Jeweller’s Orb. Fill them in number order. <b>Spirit:</b> ${esc(b.spirit[id])}</p>
    <div class="grid">${cards}
    <div class="card wide"><header><h3>Ascendancy order</h3></header><div class="scroll"><table><tr><th>#</th><th>Where</th><th>Take</th><th>Why</th></tr>${b.asc.map(a=>`<tr>${a.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>
    <p class="muted">${esc(b.mastery)} ${esc(b.anoint)}</p></div></div>`;
}

// Calculator inputs survive re-renders through S.tools.
const TOOLVAL = (id, def) => S.tools[id] !== undefined ? S.tools[id] : def;
const field = (id, label, def='') => `<label>${label}<input type="number" inputmode="decimal" id="${id}" data-tool value="${esc(TOOLVAL(id,def))}"></label>`;
// "Gear" tab: slot priorities, uniques, calculators, crafting and loot rules.
function renderGear(){
  const b = B(), id = view.gear || stageAt(L()).id, g = b.gear[id];
  const slots = Object.entries(g.slots).map(([slot,m]) => `<article class="card slot"><h4>${esc(slot)}</h4><ul>${m.map(v=>`<li>${esc(v)}</li>`).join('')}</ul></article>`).join('');
  const dex = S.build === 'duel';
  // Unique table headings; phones show them as labels on each cell (data-th).
  const uh = ['Item','Base','Req. level','Get it','Need','Cheaper option'];
  // Weapon bases as [label with level requirement, Strength, Dexterity].
  const bases = dex
    ? [['Bastard Sword (5)',9,8],['Ritual Sword (23)',29,21],['Flourished Longsword (33)',39,29],['Claymore (51)',59,42],['Dread Longsword (61)',75,53],['Flamberge (71)',87,62],['Greatsword (73)',114,41],['Khanda (77)',100,71],['Balanced Longsword (79)',104,74]]
    : [['Recurve Bow (16)',0,31],['Dualstring Bow (28)',0,52],['Zealot Bow (39)',0,70],['Tribal Bow (50)',0,89],['Heavy Bow (61)',0,108],['Guardian Bow (77)',0,163],['Obliterator Bow (78)',0,163]];
  $('#p-gear').innerHTML = `<div class="bar">${stageSeg('gear')}<span class="muted">${esc(g.note)}</span></div>
   <div class="grid">${slots}
   <div class="card wide"><header><h3>Uniques, in order</h3></header><div class="scroll"><table class="stack"><tr>${uh.map(h=>`<th>${h}</th>`).join('')}</tr>
     ${b.uniques.map(u=>`<tr>${u.map((v,i)=>`<td data-th="${uh[i]}">${esc(v)}</td>`).join('')}</tr>`).join('')}</table></div></div>
   <div class="card tool"><h3>Is this weapon better?</h3>
     <b class="muted">Equipped</b><div class="row">${field('w1min','Min damage')}${field('w1max','Max damage')}${field('w1aps','Attacks/sec','1.2')}</div>
     <b class="muted">New one</b><div class="row">${field('w2min','Min damage')}${field('w2max','Max damage')}${field('w2aps','Attacks/sec','1.2')}</div>
     <div class="out" id="o-dps"></div><span class="muted">${dex ? 'Add all damage lines on the weapon. Crit and +skill levels are extra, so keep a +levels sword if the gap is small.' : 'For poison, count physical and chaos damage only. Hit size matters more than speed on bosses.'}</span></div>
   <div class="card tool"><h3>${dex ? 'Can I take Giant’s Blood yet?' : 'Can I equip this bow?'}</h3>
     <label class="muted">Base<select id="att-base" data-tool>${bases.map((x,i)=>`<option value="${x[1]},${x[2]}" ${String(TOOLVAL('att-base','x'))===x[1]+','+x[2]?'selected':''}>${esc(x[0])}</option>`).join('')}</select></label>
     <div class="row">${dex?field('att-str','Your Strength'):''}${field('att-dex','Your Dexterity')}${dex?`<label class="full">Reductions<select id="att-red" data-tool><option value="0.2" ${TOOLVAL('att-red','0.2')==='0.2'?'selected':''}>Manifold Master (20%)</option><option value="0.5" ${TOOLVAL('att-red','')==='0.5'?'selected':''}>+ Vaal choice (50%)</option></select></label>`:''}</div>
     <div class="out" id="o-att"></div><span class="muted">${dex ? 'Giant’s Blood triples weapon requirements and halves life from Strength.' : 'Bows only need Dexterity (Greatbow also Strength).'}</span></div>
   <div class="card tool"><h3>Am I capped?</h3><p class="muted" style="margin:0">Type the resistances on your character sheet.</p>
     <div class="row">${field('r-f','Fire')}${field('r-c','Cold')}${field('r-l','Lightning')}${field('r-x','Chaos')}</div><div class="out" id="o-res"></div>
     <span class="muted">Each act after the first costs 10%. Maps: −60% total. Cap is 75.</span></div>
   <div class="card tool"><h3>Respec cost</h3><div class="row">${field('g-n','Points','5')}${field('g-l','Your level', L())}</div><div class="out" id="o-gold"></div></div>
   <div class="card"><header><h3>Craft a weapon</h3></header>
     <div class="flow"><span class="node">White base<small>highest you can use</small></span><em>→</em><span class="node">Transmute<small>keep if damage</small></span><em>→</em><span class="node">Augment</span><em>→</em><span class="node">Regal<small>or Lesser Essence of Abrasion</small></span><em>→</em><span class="node">Exalt<small>if spare</small></span></div>
     <p class="muted">Resists on armour: Essence of Insulation (fire), Thawing (cold), Grounding (lightning). Artificer’s Orb adds a rune socket. Early Sanguar Resin/Thread/Oil upgrade a mod; Crimson Iron and later replace one, so aim them at your worst.</p></div>
   <div class="card"><header><h3>Loot rules</h3></header><div class="scroll"><table>
     <tr><th>Do</th><th>With</th></tr>
     <tr><td><b>Pick up</b></td><td>All orbs, gems, runes, essences, jewels, rares on bases you use</td></tr>
     <tr><td><b>Use now</b></td><td>Transmute, Augment, Regal while levelling</td></tr>
     <tr><td><b>Save</b></td><td>Divine, Annulment, Fracturing, Vaal, and Exalts until the item is a keeper. Spend Jeweller’s Orbs on your main skill</td></tr>
     <tr><td><b>Salvage</b></td><td>Socketed or quality gear, at Renly’s bench (Act 1)</td></tr>
     <tr><td><b>Sell</b></td><td>Everything else worth carrying</td></tr>
     <tr><td><b>Ignore</b></td><td>White and blue items on bases below your level</td></tr></table></div></div>
   <div class="card"><header><h3>Defence targets</h3></header><ul class="todo">${b.targets.map((t,i)=>ck(`def-${S.build}-${i}`, esc(t))).join('')}</ul></div>
   </div>`;
  calc();
}
// Recomputes every calculator on the Gear tab from its inputs.
function calc(){
  const v = id => { const e = document.getElementById(id); return e ? parseFloat(e.value) : NaN; };
  const put = (id, html) => { const e = document.getElementById(id); if (e) e.innerHTML = html; };
  // Weapon DPS = average hit x attacks per second.
  const d1 = (v('w1min')+v('w1max'))/2*v('w1aps'), d2 = (v('w2min')+v('w2max'))/2*v('w2aps');
  put('o-dps', isFinite(d1) && isFinite(d2) && d1 > 0 ? `${d1.toFixed(0)} → ${d2.toFixed(0)} DPS <span style="color:var(--${d2>d1?'good':'bad'})">${d2>=d1?'+':''}${((d2/d1-1)*100).toFixed(0)}%</span>` : '<span class="muted">Fill both rows</span>');
  // Attribute check. Giant's Blood triples the requirement before reductions apply.
  const sel = document.getElementById('att-base');
  if (sel) {
    const [s, d] = sel.value.split(',').map(Number);
    const duel = S.build === 'duel', red = duel ? parseFloat(document.getElementById('att-red').value) : 0;
    const ns = Math.ceil(s*(duel?3:1)*(1-red)), nd = Math.ceil(d*(duel?3:1)*(1-red));
    const hs = v('att-str'), hd = v('att-dex');
    let msg = `Needs about ${duel||ns ? ns+' Str · ' : ''}${nd} Dex`;
    if ((!duel || isFinite(hs)) && isFinite(hd)) { const ok = (!duel || hs >= ns) && hd >= nd; msg += ` <span style="color:var(--${ok?'good':'bad'})">${ok?'✓ Yes':'✗ Not yet'}</span>`; }
    put('o-att', msg);
  }
  // Elemental resistances against the cap of 75.
  const res = [['Fire','r-f'],['Cold','r-c'],['Lightning','r-l']].filter(([,i]) => isFinite(v(i)));
  const short = res.filter(([,i]) => v(i) < 75).map(([n,i]) => `${n} +${75 - v(i)}`);
  const chaos = isFinite(v('r-x')) && v('r-x') < 0 ? ' Chaos is negative.' : '';
  put('o-res', res.length ? (short.length ? `<span style="color:var(--bad)">Missing: ${short.join(', ')}</span>${chaos}` : `<span style="color:var(--good)">${res.length===3?'Capped':'OK so far'}</span>${chaos}`) : '<span class="muted">—</span>');
  // Refund cost: points x per-point price at this level.
  const n = v('g-n'), gl = v('g-l');
  put('o-gold', n >= 0 && gl >= 1 && gl <= 100 ? `${(RESPEC[Math.round(gl)-1]*n).toLocaleString()} gold` : '<span class="muted">—</span>');
}

// "Campaign" tab: reward totals from ticked items, then one card per act.
function renderCampaign(){
  let wp = 0, sp = 0, fire = 0, cold = 0, light = 0;
  ACTS.forEach(a => a.items.forEach(it => { if (checked(it[0])) { const r = it[3]; wp += r.wp||0; sp += r.sp||0; fire += r.fire||0; cold += r.cold||0; light += r.light||0; } }));
  const meter = (label, val, max, unit='') => `<div class="card meter"><span class="muted">${label}</span><b>${val}${unit} <small class="muted">/ ${max}${unit}</small></b><div class="track"><i style="width:${Math.min(100,val/max*100)}%"></i></div></div>`;
  const now = actIndex(L());
  $('#p-campaign').innerHTML = `<div class="meters">${meter('Weapon set points',wp,24)}${meter('Spirit',sp,100)}${meter('Cold res',cold,10,'%')}${meter('Lightning res',light,20,'%')}${meter('Fire res',fire,10,'%')}</div>
   <p class="muted">Level ranges are approximate. Skipped one? You can normally go back by waypoint, but it’s quicker to grab it on the way. To spend a weapon set point on a node both sets use, allocate it in Set I and again in Set II.</p>
   <div class="grid">${ACTS.map((a,i) => `<div class="card ${i===now?'hot':''}"><header><h3>${esc(a.name)}</h3><span class="muted">lv ${a.lv[0]}–${a.lv[1]}</span></header>
     <p class="muted" style="margin:0 0 8px">${esc(a.hub)} · Boss: ${esc(a.boss)}</p><ul class="todo">${a.items.map(it => ck(it[0], `${esc(it[1])}<small>${esc(it[2])}</small>`)).join('')}</ul>
     <p class="miles">${a[S.build].map(esc).join('<br>')}</p></div>`).join('')}</div>`;
}

// "Fight" tab: rotations for the chosen stage.
function renderFight(){
  const b = B(), id = view.fight || stageAt(L()).id;
  $('#p-fight').innerHTML = `<div class="bar">${stageSeg('fight')}</div><div class="card">${Object.entries(b.rot[id]).map(([n,s]) => `<div class="scen"><h3>${esc(n)}</h3>${seq(s)}</div>`).join('')}</div>
   <p class="muted">${S.build==='duel' ? 'Assign each skill to its weapon set in the skill panel. The game swaps for you.' : 'Arrow skills sit on set I, Shroud on set II daggers. The game swaps for you.'} No frame-perfect combos needed.</p>`;
}

// "Verdict" tab: the comparison, ladder numbers, nerf risk and sources.
function renderVerdict(){
  const bars = SCORES.map(([n,d,m]) => `<div class="vs"><div class="l"><span>${d}</span><i style="width:${d*9}%"></i></div><div class="name">${n}</div><div class="r"><span>${m}</span><i style="width:${m*9}%"></i></div></div>`).join('');
  const lad = (n, v, max, txt) => `<div class="lad"><span>${n}</span><div><i style="width:${v/max*100}%"></i></div><span>${txt}</span></div>`;
  const qa = [['Stronger overall','Duelist','d'],['Higher ceiling','Duelist','d'],['Better boss killer','Duelist','d'],['Faster maps','Duelist, slightly','d'],['Easier for a new player','Monk','m'],['Less gear dependent','Monk','m'],['Safer from one nerf','Monk','m'],['My pick for you','Duelist','d']];
  const link = (u,t) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`;
  $('#p-verdict').innerHTML = `<div class="winner"><h2>Play the Duelist: Eviscerate Master at Arms</h2>
    <p style="margin:6px 0 0">You put power first. It has the highest ceiling and boss damage of the two, and it is the most played ascendancy on the ladder. The price: melee, a two-Greentusk swap at 41, heavy attribute needs, and the biggest nerf risk.</p></div>
   <div class="qa">${qa.map(q=>`<div>${q[0]}<b class="${q[2]}">${q[1]}</b></div>`).join('')}</div>
   <div class="grid">
   <div class="card wide"><header><h3><span class="d">Duelist</span> vs <span class="m">Monk</span></h3><span class="muted">My ratings out of 10, not measured data</span></header>${bars}</div>
   <div class="card"><header><h3>Ladder, 25 Dec</h3><span class="muted">124,014 characters</span></header>
     ${lad('Master at Arms',28408,28408,'23.0%')}${lad('Acolyte of Chayula',16965,28408,'13.9%')}${lad('Martial Artist',1105,28408,'0.9%')}
     <p class="muted">Among Master at Arms: Eviscerate 81%, Greentusk 86%, Giant’s Blood 90%. Maxroll’s starter tier list puts both picks in S tier.</p>
     <p class="muted">Popular is not the same as strong. poe.ninja damage figures rest on assumptions: top Eviscerate reads 253M, top Poisonburst 13M (spreading poison is likely not counted). The highest Monk figure is an Eviscerate Acolyte in mirror-tier gear, a possible late pivot with no maintained guide.</p></div>
   <div class="card"><header><h3>If the nerf bat swings</h3></header><div class="scroll"><table><tr><th></th><th class="d">Duelist</th><th class="m">Monk</th></tr>
     <tr><td>Likely target</td><td>Eviscerate</td><td>Poison spread</td></tr><tr><td>Unique it leans on</td><td>Greentusk</td><td>None</td></tr>
     <tr><td>Ascendancy good alone</td><td>Yes: weapon sets</td><td>Yes: chaos defence</td></tr><tr><td>Fallback on same tree</td><td>Two-hander strikes</td><td>Other poison bow skills</td></tr>
     <tr><td>Would it be dead?</td><td>Unlikely, loses its ceiling</td><td>Unlikely, slower clear</td></tr></table></div><p class="muted">No build is future-proof. Re-check after any balance patch.</p></div>
   <div class="card"><header><h3>Budget, honestly</h3></header><p><b class="d">Duelist:</b> cheap through 64 with two Greentusks. Strong endgame needs a big 2H sword with +levels. The top ladder gear costs a fortune.</p><p><b class="m">Monk:</b> a good bow and rares carry you a long way. Mageblood and Headhunter are pure luxury.</p><p class="muted">No prices listed: trade prices move daily.</p></div>
   <div class="card"><header><h3>Sources and assumptions</h3></header><ul>
     ${link(BUILDS.duel.guide,'Maxroll: Eviscerate Master at Arms')}${link(BUILDS.duel.planner,'Duelist planner')}${link(BUILDS.monk.guide,'Maxroll: Poisonburst Acolyte')}${link(BUILDS.monk.planner,'Monk planner')}
     ${link('https://pathofexile2.com/community/post/24252','Official 1.0.1 patch notes')}${link('https://poe.ninja/poe2/builds/conquerorsofwraeclast','poe.ninja ladder')}${link('https://maxroll.gg/poe2/tierlists/league-starter-build-tier-list','Maxroll tier list')}
     ${link('https://outputlag.com/guides/path-of-exile-2-permanent-campaign-buffs-rewards-checklist/','Campaign rewards')}${link('https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/','Endgame route')}${link('https://outputlag.com/guides/path-of-exile-2-how-to-craft-1-0-crafting-guide/','Crafting')}${link('https://www.poe2wiki.net/wiki/Ascension_trials','Ascension trials')}</ul>
     <p class="muted">Assumed: softcore trade league, new characters, trading allowed. Passive node names come from Path of Building 2 data; the order is my own sequencing of the planner trees, checked for connectivity, not tested in game. Level estimates per point are approximate.</p></div></div>`;
}

/* ---------- wiring ---------- */
// Syncs the header and visible panel with the state.
function renderChrome(){
  document.body.dataset.build = S.build;
  $('#b-duel').setAttribute('aria-pressed', S.build==='duel'); $('#b-monk').setAttribute('aria-pressed', S.build==='monk');
  const inp = $('#lvl-input'); if (document.activeElement !== inp) inp.value = L();
  $('#lvl-range').value = L();
  const a = ACTS[actIndex(L())]; $('#lvl-where').textContent = `${a.name} · ${stageAt(L()).name}`;
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === S.tab));
  ['now','tree','skills','gear','campaign','fight','verdict'].forEach(t => $('#p-'+t).hidden = t !== S.tab);
}
// Renderer for each tab. The tree waits a frame so its canvas has a size.
const RENDER = {now:renderNow, tree:() => requestAnimationFrame(drawMain), skills:renderSkills, gear:renderGear, campaign:renderCampaign, fight:renderFight, verdict:renderVerdict};
function renderAll(){ renderChrome(); if (PATHS && TREE) RENDER[S.tab](); }
// Clamps to 1-100, follows the new level everywhere, saves.
function setLevel(l){
  l = Math.max(1, Math.min(100, Math.round(l) || 1));
  S.level[S.build] = l; view.skill = view.gear = view.fight = null;
  if (TREE) { cursor = cursorForLevel(l); centerOn(cursor, true); }
  save(); renderAll();
}
// Moves one path step back or forward.
function step(d){
  const n = path().act.length;
  cursor = Math.max(-1, Math.min(n-1, cursor + d)); picked = null;
  centerOn(cursor, true); drawMain();
}

// One delegated handler: every button says what it does in data-act.
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const v = t.dataset.v;
  switch (t.dataset.act) {
    case 'build': S.build = v; view.skill = view.gear = view.fight = null; picked = null; if (TREE) { cursor = cursorForLevel(L()); centerOn(cursor); } save(); renderAll(); break;
    case 'tab': S.tab = v; renderAll(); window.scrollTo({top:0}); if (v === 'tree') requestAnimationFrame(() => { centerOn(cursor, true); drawMain(); }); break;
    case 'lv': setLevel(L() + +v); break;
    case 'step': step(+v); break;
    case 'sync': cursor = cursorForLevel(L()); centerOn(cursor, true); drawMain(); break;
    case 'fit': cam = fitNodes($('#tree'), [...stateAt(path().act.length-1).keys()], 4000); cursor = path().act.length-1; drawMain(); break;
    case 'set': setFilter = +v; drawMain(); break;
    case 'zoom': cam.s = Math.max(.02, Math.min(.8, cam.s * +v)); drawMain(); break;
    case 'stage': view[t.dataset.w] = v; renderAll(); break;
  }
});
// Checklist ticks and the typed level. Scroll and focus are restored after re-rendering.
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.check) {
    if (t.checked) S.checks[t.dataset.check] = 1; else delete S.checks[t.dataset.check];
    save();
    const y = window.scrollY; renderAll(); window.scrollTo(0, y);
    const again = document.getElementById('c-' + t.dataset.check); if (again) again.focus({preventScroll:true});
  } else if (t.id === 'lvl-input') {
    // Empty or non-numeric text keeps the level; the box always ends up showing the level in use.
    if (t.value.trim() !== '') setLevel(+t.value);
    t.value = L();
  }
});
// Calculator fields and both sliders.
document.addEventListener('input', e => {
  const t = e.target;
  if (t.hasAttribute && t.hasAttribute('data-tool')) { S.tools[t.id] = t.value; calc(); }
  else if (t.id === 'lvl-range') setLevel(+t.value);
  else if (t.id === 'step-range') { cursor = +t.value; picked = null; centerOn(cursor, true); drawMain(); }
});
// Arrow keys step through points on the Tree tab.
document.addEventListener('keydown', e => {
  if (S.tab !== 'tree' || /INPUT|SELECT/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
  if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
});

// pan, pinch, wheel and tap on the big tree
(function(){
  // pts: active pointers; moved tells a tap from a drag; pinch: last finger distance.
  const cv = $('#tree'), pts = new Map(); let moved = 0, pinch = 0;
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; pinch = 0; });
  // One pointer pans, two pinch to zoom.
  cv.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) { cam.x -= dx/cam.s; cam.y -= dy/cam.s; moved += Math.abs(dx)+Math.abs(dy); }
    else { const [a,b] = [...pts.values()], d = Math.hypot(a[0]-b[0], a[1]-b[1]); if (pinch) cam.s = Math.max(.02, Math.min(.8, cam.s*d/pinch)); pinch = d; moved = 99; }
    drawMain();
  });
  // A release without movement is a tap: describe the nearest node.
  const end = e => {
    if (!pts.delete(e.pointerId)) return; pinch = 0;
    if (e.type === 'pointerup' && !pts.size && moved < 6 && TREE) {
      const r = cv.getBoundingClientRect(), x = cam.x + (e.clientX - r.left - r.width/2)/cam.s, y = cam.y + (e.clientY - r.top - r.height/2)/cam.s;
      let best = null, bd = Math.max(110, 16/cam.s);
      TREE.n.forEach((n,i) => { const d = Math.hypot(n[0]-x, n[1]-y); if (d < bd) { bd = d; best = i; } });
      picked = best;
      const box = $('#nodeinfo');
      if (best === null) box.textContent = 'Tap any node to read it.';
      else { const [name, stats] = info(best); const kind = TREE.n[best][2]; box.textContent = name + (stats.length ? ' — ' + stats.join(' · ') : '') + (kind === 'K' || kind === 'J' ? '. Needs a normal level-up point, not a weapon set point.' : ''); }
      drawMain();
    }
  };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  // Wheel zoom that keeps the point under the cursor still.
  cv.addEventListener('wheel', e => {
    e.preventDefault();
    const r = cv.getBoundingClientRect(), mx = e.clientX - r.left - r.width/2, my = e.clientY - r.top - r.height/2;
    const s = Math.max(.02, Math.min(.8, cam.s * Math.exp(-e.deltaY*.0015)));
    cam.x += mx/cam.s - mx/s; cam.y += my/cam.s - my/s; cam.s = s; drawMain();
  }, {passive:false});
  window.addEventListener('resize', () => { drawMain(); drawMini(); });
})();

// Draws the page once the data scripts have loaded.
function boot(){
  renderChrome();
  TREE = window.TREE_DATA; PATHS = window.PATH_DATA;
  if (!TREE || !PATHS) { $('#p-now').innerHTML = '<p>The passive tree data did not load. Reload the page.</p>'; return; }
  cursor = cursorForLevel(L()); centerOn(cursor); renderAll();
  if (document.fonts) document.fonts.ready.then(() => { drawMain(); drawMini(); });
}
boot();
})();

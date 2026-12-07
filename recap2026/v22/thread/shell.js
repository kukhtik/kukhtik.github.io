const NS = 'http://www.w3.org/2000/svg';
const TAG_W = 360, TAG_H = 430, GAP = 560;
const svg = document.getElementById('threadSvg');
const world = document.getElementById('world');
const cordG = document.getElementById('cord');
const tagsG = document.getElementById('tags');
const pinsG = document.getElementById('pins');
const copy = document.getElementById('copy');
const copyInner = document.getElementById('copyInner');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let scenes = [], tags = [], active = 0, busy = false, cam = { x: 0, y: 0, s: 1 };
let idleTweens = [];

const el = (tag, attrs = {}, parent = null) => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== null && v !== undefined) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
};

function tagPos(i) {
  return { x: 930 + (i % 2 ? -94 : 94) + (i % 7 === 0 ? 16 : 0), y: i * GAP };
}

function rng(seed) {
  let s = (seed * 48271 + 12345) % 2147483647;
  return () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
}

function drawMotif(s, parent, idx) {
  const seed = rng(s.n * 97 + s.key.length * 31 + idx * 13);
  el('rect', { class: 'tag-panel', x: 28, y: 52, width: 304, height: 304, rx: 1 }, parent);
  const g = el('g', { transform: 'translate(28 52)' }, parent);
  el('rect', { class: 'motif-border', x: 8, y: 8, width: 288, height: 288 }, g);
  el('rect', { class: 'motif-thin', x: 13, y: 13, width: 278, height: 278 }, g);
  el('text', { class: 'motif-code', x: 16, y: 22 }, g).textContent = s.key.replace(/[-_]/g, ' ').slice(0, 14).toUpperCase();
  el('text', { class: 'motif-code', x: 288, y: 22, 'text-anchor': 'end' }, g).textContent = `${String(s.n).padStart(2, '0')} / 46`;
  const big = el('text', { class: 'motif-big', x: 152, y: 250, 'text-anchor': 'middle' }, g);
  big.textContent = String(s.n).padStart(2, '0');
  for (const [x, y] of [[16, 16], [288, 16], [16, 288], [288, 288]]) {
    el('path', { class: 'motif-tick', d: `M ${x - 4} ${y} H ${x + 4} M ${x} ${y - 4} V ${y + 4}` }, g);
  }
  for (let i = 0; i < 9; i++) {
    el('line', { class: 'motif-tick', x1: 14, y1: 42 + i * 27, x2: 18, y2: 42 + i * 27 }, g);
    el('line', { class: 'motif-tick', x1: 286, y1: 42 + i * 27, x2: 290, y2: 42 + i * 27 }, g);
  }
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
    const x = 28 + i * 40 + (seed() - .5) * 4, y = 42 + j * 33 + (seed() - .5) * 4;
    el('circle', { class: 'motif-dot', cx: x, cy: y, r: .9, opacity: .18 + seed() * .3 }, g);
  }
  const kind = s.n % 7, cx = 152, cy = 152, r0 = 32 + seed() * 12;
  if (kind === 0) {
    for (let i = 1; i <= 5; i++) el('circle', { class: i === 3 ? 'motif-accent' : 'motif-line', cx, cy, r: r0 + i * 15 }, g);
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2, r = 24 + seed() * 92;
      el('circle', { class: 'motif-accent-fill', cx: cx + Math.cos(a) * r, cy: cy + Math.sin(a) * r, r: 1.4 + seed() * 2 }, g);
    }
  } else if (kind === 1) {
    for (let i = 0; i < 6; i++) {
      const x = 46 + i * 43;
      el('line', { class: 'motif-line', x1: x, y1: 54, x2: x, y2: 250 }, g);
      el('line', { class: 'motif-line', x1: 42, y1: 54 + i * 39, x2: 262, y2: 54 + i * 39 }, g);
    }
    for (let i = 0; i < 9; i++) {
      const x = 46 + Math.floor(seed() * 6) * 43, y = 54 + Math.floor(seed() * 6) * 39;
      el('circle', { class: i % 3 === 0 ? 'motif-accent-fill' : 'motif-dot', cx: x, cy: y, r: i % 3 === 0 ? 4 : 2.2 }, g);
    }
  } else if (kind === 2) {
    for (let i = 0; i < 4; i++) {
      const yy = 90 + i * 35 + seed() * 10;
      el('path', { class: i === 1 ? 'motif-accent' : 'motif-line', d: `M 33 ${yy} C 80 ${yy - 44 - seed() * 20}, 115 ${yy + 38}, 158 ${yy} S 225 ${yy - 34}, 270 ${yy + 6}` }, g);
    }
    el('circle', { class: 'motif-accent-fill', cx: 152, cy: 152, r: 4 }, g);
  } else if (kind === 3) {
    const root = { x: 152, y: 252 };
    el('line', { class: 'motif-accent', x1: root.x, y1: root.y, x2: 152, y2: 170 }, g);
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI + i * Math.PI / 6, len = 54 + seed() * 62;
      const x = 152 + Math.cos(a) * len, y = 170 + Math.sin(a) * len;
      el('path', { class: 'motif-line', d: `M 152 170 C 152 ${140 + i * 9}, ${x - 20} ${y + 8}, ${x} ${y}` }, g);
      el('circle', { class: i % 2 ? 'motif-accent-fill' : 'motif-dot', cx: x, cy: y, r: i % 2 ? 3.5 : 2.2 }, g);
    }
  } else if (kind === 4) {
    for (let i = 0; i < 10; i++) {
      const h = 24 + seed() * 120, x = 48 + i * 21, y = 242 - h;
      el('rect', { class: i % 4 === 0 ? 'motif-accent-fill' : 'motif-thin', x, y, width: 10, height: h }, g);
    }
    el('line', { class: 'motif-line', x1: 42, y1: 242, x2: 260, y2: 242 }, g);
  } else if (kind === 5) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 10, r = 55 + seed() * 45;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      el('circle', { class: i % 3 === 0 ? 'motif-accent-fill' : 'motif-dot', cx: pts[i][0], cy: pts[i][1], r: i % 3 === 0 ? 4 : 2.2 }, g);
    }
    for (let i = 1; i < pts.length; i++) el('line', { class: i % 3 === 0 ? 'motif-accent' : 'motif-line', x1: pts[i - 1][0], y1: pts[i - 1][1], x2: pts[i][0], y2: pts[i][1] }, g);
  } else {
    let d = 'M 152 152';
    for (let i = 1; i < 42; i++) {
      const a = i * .48, r = 4 + i * 2.3;
      d += ` L ${152 + Math.cos(a) * r} ${152 + Math.sin(a) * r}`;
    }
    el('path', { class: 'motif-line', d }, g);
    el('path', { class: 'motif-stitch', d: 'M 28 254 C 108 220 194 280 276 238' }, g);
    el('circle', { class: 'motif-accent-fill', cx: 152, cy: 152, r: 4.5 }, g);
  }
  const ax = 50 + seed() * 190, ay = 240 + seed() * 8;
  el('path', { class: 'motif-stitch', d: `M ${ax} 246 H ${ax + 34 + seed() * 26}` }, g);
  el('circle', { class: 'motif-accent-fill', cx: ax, cy: 246, r: 2 }, g);
}

const LINE_MODES = ['sag', 'wave', 'zigzag', 'coil', 'knot', 'spiral', 'braid'];
const SEG = 16;
let cordPaths = [];
let linePoints = [];
let lineTween = null;

function lineModeFor(i) { return LINE_MODES[i % LINE_MODES.length]; }

function lerp(a, b, t) { return a + (b - a) * t; }
function lerpPt(a, b, t) { return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) }; }

function cubicPoint(a, c1, c2, b, t) {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
    y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y
  };
}

function basePoint(a, b, t) {
  const my = (a.y + b.y) / 2;
  return cubicPoint(a, { x: a.x, y: my }, { x: b.x, y: my }, b, t);
}

function petalPoint(center, radius, phase, u) {
  const r = radius * Math.sin(Math.PI * u);
  const a = Math.PI * 2 * u + phase;
  return { x: center.x + Math.cos(a) * r, y: center.y + Math.sin(a) * r };
}

function pointsForMode(mode, active) {
  const P = tags.map(t => t.grommet);
  const edge = i => ({ x: tags[i].x + 12, y: tags[i].grommet.y });
  const bottom = i => ({ x: tags[i].x + 12, y: tags[i].y + TAG_H + 22 });
  const top = i => ({ x: tags[i].x + 12, y: tags[i].y - 18 });
  const route = [{ p: { ...P[0] }, gi: 0 }, { p: edge(0), gi: -1 }];
  for (let i = 0; i < P.length - 1; i++) {
    route.push({ p: bottom(i), gi: -1 });
    route.push({ p: top(i + 1), gi: -1 });
    route.push({ p: edge(i + 1), gi: -1 });
    route.push({ p: { ...P[i + 1] }, gi: i + 1 });
    route.push({ p: edge(i + 1), gi: -1 });
  }
  const out = [{ ...route[0].p }];
  for (let k = 0; k < route.length - 1; k++) {
    const a = route[k].p, b = route[k + 1].p;
    const gi = route[k].gi;
    const dx = b.x - a.x, dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    for (let j = 1; j < SEG; j++) {
      const t = j / (SEG - 1);
      let p;
      if (gi >= 0 && (mode === 'coil' || (mode === 'knot' && gi === active) || (mode === 'spiral' && gi === active))) {
        const radius = mode === 'spiral' ? 92 : mode === 'knot' ? 84 : gi === active ? 76 : 56;
        if (t < .64) p = petalPoint(a, radius, gi * .4, t / .64);
        else p = lerpPt(a, b, (t - .64) / .36);
      } else if (mode === 'zigzag' && gi < 0) {
        const mid = { x: (a.x + b.x) / 2 - 48, y: (a.y + b.y) / 2 };
        p = t < .5 ? lerpPt(a, mid, t * 2) : lerpPt(mid, b, (t - .5) * 2);
      } else if (mode === 'wave' && gi < 0) {
        p = basePoint(a, b, t);
        const off = Math.sin(t * Math.PI * 2 * 2 + k * .9) * 22 * Math.sin(Math.PI * t);
        p.x += nx * off; p.y += ny * off;
      } else {
        p = basePoint(a, b, t);
        if (mode === 'braid' && gi < 0) {
          const off = Math.sin(t * Math.PI * 2 * 3 + k * .7) * 12 * Math.sin(Math.PI * t);
          p.x += nx * off; p.y += ny * off;
        }
      }
      out.push({ x: p.x, y: p.y });
    }
  }
  return out;
}

function offsetLine(pts, offset) {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
    return { x: p.x - dy / len * offset, y: p.y + dx / len * offset };
  });
}

function ptsToD(pts) {
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) d += ` L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
  return d;
}

function setCordD(pts, mode) {
  const d = ptsToD(pts);
  const da = mode === 'braid' ? ptsToD(offsetLine(pts, 9)) : d;
  const db = mode === 'braid' ? ptsToD(offsetLine(pts, -9)) : d;
  cordPaths.forEach(p => {
    p.setAttribute('d', p.classList.contains('cord-strand-a') ? da : p.classList.contains('cord-strand-b') ? db : d);
  });
  cordG.dataset.mode = mode;
}

function morphLine(mode, active, instant = false, duration = 1) {
  const to = pointsForMode(mode, active);
  if (lineTween) { lineTween.kill(); lineTween = null; }
  if (instant || reduce) {
    linePoints = to; setCordD(to, mode); return;
  }
  const from = linePoints.map(p => ({ ...p }));
  const proxy = { t: 0 };
  lineTween = gsap.to(proxy, {
    t: 1, duration, ease: 'power3.inOut',
    onUpdate: () => {
      const out = new Array(from.length);
      for (let i = 0; i < from.length; i++) {
        out[i] = { x: from[i].x + (to[i].x - from[i].x) * proxy.t, y: from[i].y + (to[i].y - from[i].y) * proxy.t };
      }
      linePoints = out;
      setCordD(out, mode);
    },
    onComplete: () => { linePoints = to; setCordD(to, mode); lineTween = null; }
  });
}

function buildWorld() {
  const defs = el('defs', {}, svg);
  const paper = el('linearGradient', { id: 'paperGrad', x1: '0', y1: '0', x2: '1', y2: '1' }, defs);
  el('stop', { offset: '0', 'stop-color': '#ddcfb6' }, paper);
  el('stop', { offset: '.55', 'stop-color': '#d3c2a5' }, paper);
  el('stop', { offset: '1', 'stop-color': '#c9b898' }, paper);

  tags = scenes.map((s, i) => {
    const p = tagPos(i), rot = i % 2 ? -2.2 : 2.1;
    const grommet = { x: p.x + 34, y: p.y + 32 };
    return { s, i, ...p, rot, grommet };
  });

  linePoints = pointsForMode('sag', 0);
  const cordLayers = [
    ['cord-shadow', 0],
    ['cord-base', 0],
    ['cord-mid', 0],
    ['cord-core', 0],
    ['cord-strand-a', 0],
    ['cord-strand-b', 0],
    ['cord-glow', 0],
    ['cord-glow2', 0],
  ];
  cordLayers.forEach(([cls], i) => {
    const p = el('path', { d: '', class: cls, pathLength: '1' }, cordG);
    if (cls === 'cord-shadow') p.setAttribute('transform', 'translate(5 7)');
    if (cls === 'cord-strand-a') p.setAttribute('transform', 'translate(-4 -5)');
    if (cls === 'cord-strand-b') p.setAttribute('transform', 'translate(4 5)');
    if (cls === 'cord-glow') p.id = 'cordGlow';
    if (cls === 'cord-glow2') p.id = 'cordGlow2';
    cordPaths.push(p);
  });
  setCordD(linePoints, 'sag');

  tags.forEach((t, i) => {
    const tag = el('g', { class: 'tag', transform: `translate(${t.x} ${t.y})` }, tagsG);
    const tilt = el('g', { class: 'tilt', transform: `rotate(${t.rot} ${TAG_W / 2} ${TAG_H / 2})` }, tag);
    const zoom = el('g', { class: 'zoom' }, tilt);

    el('rect', { class: 'tag-shadow2', x: 18, y: 20, width: TAG_W, height: TAG_H, rx: 6 }, zoom);
    el('rect', { class: 'tag-shadow', x: 10, y: 12, width: TAG_W, height: TAG_H, rx: 5 }, zoom);
    el('rect', { class: 'tag-paper', x: 0, y: 0, width: TAG_W, height: TAG_H, rx: 4, fill: 'url(#paperGrad)' }, zoom);
    el('rect', { class: 'tag-inner-paper', x: 9, y: 9, width: TAG_W - 18, height: TAG_H - 18, rx: 2 }, zoom);
    el('path', { class: 'tag-edge', d: 'M 4 6 H 354 M 2 10 V 420' }, zoom);

    drawMotif(t.s, zoom, i);

    el('text', { class: 'tag-n', x: 28, y: 396 }, zoom).textContent = String(t.s.n).padStart(2, '0');
    el('text', { class: 'tag-date', x: 28, y: 412 }, zoom).textContent = tagDate(t.s);
    el('text', { class: 'tag-title', x: 306, y: 396, 'text-anchor': 'end' }, zoom).textContent = t.s.title.length > 18 ? t.s.title.slice(0, 17) + '…' : t.s.title;

    el('path', { class: 'tag-thread', d: 'M 34 32 C 24 18 42 10 36 0' }, zoom);
    el('circle', { class: 'tag-hole', cx: 34, cy: 32, r: 11 }, zoom);
    el('circle', { class: 'tag-hole2', cx: 34, cy: 32, r: 6 }, zoom);
    el('circle', { class: 'hole-ring', cx: 34, cy: 32, r: 15 }, zoom);
    el('circle', { class: 'tag-pin', cx: 312, cy: 24, r: 3.5 }, zoom);

    t.el = tag; t.tilt = tilt; t.zoom = zoom;
  });

  const knotsG = el('g', { id: 'knots' }, world);
  tags.forEach((t, i) => {
    const loop = el('path', {
      class: 'cord-loop', d: `M ${t.grommet.x - 14} ${t.grommet.y - 18} C ${t.grommet.x - 22} ${t.grommet.y + 4} ${t.grommet.x + 18} ${t.grommet.y + 8} ${t.grommet.x + 14} ${t.grommet.y - 16}`
    }, knotsG);
    t.loop = loop;
    el('circle', { class: 'tag-pin', cx: t.x + 312, cy: t.y + 24, r: 2.3 }, pinsG);
  });

  const dust = document.getElementById('dust');
  for (let i = 0; i < 34; i++) {
    const s = document.createElement('i');
    s.style.left = (4 + Math.random() * 92) + '%';
    s.style.top = (10 + Math.random() * 80) + '%';
    const z = (1 + Math.random() * 2).toFixed(1);
    s.style.width = z + 'px'; s.style.height = z + 'px';
    s.style.animationDelay = (-Math.random() * 14) + 's';
    s.style.animationDuration = (12 + Math.random() * 10) + 's';
    dust.appendChild(s);
  }
  world.appendChild(cordG);
}

function tagDate(s) {
  const d = (s.date || '').split('/').pop() || '';
  const p = d.split('-');
  return p.length === 3 ? `${p[2]}.${p[1]}.${p[0].slice(2)}` : d;
}
function renderCopy(s) {
  const title = document.getElementById('title');
  document.getElementById('kicker').textContent = `${s.period || s.date || ''} · ${s.kicker || ''}`;
  title.textContent = s.title;
  title.className = 'title' + (s.title.length > 16 ? ' long xlong' : s.title.length > 10 ? ' long' : '');
  document.getElementById('lead').textContent = s.lead;
  const facts = document.getElementById('facts');
  facts.innerHTML = s.facts.map(f => `<div class="fact"><b>${f.v}</b><span>${f.l}</span></div>`).join('');
  document.getElementById('machine').innerHTML = `<b>${s.machine}</b>${s.machineRole}`;
  document.getElementById('hudN').textContent = String(s.n).padStart(2, '0');
  document.getElementById('hudTitle').textContent = s.title;
  document.getElementById('hudDate').textContent = tagDate(s);
}

function cameraFor(t) {
  const vw = innerWidth, vh = innerHeight;
  const mobile = vw < 700;
  const s = mobile ? .80 : Math.min(1.04, vw / 1380);
  const tx = mobile ? vw * .50 : vw * .70;
  const ty = mobile ? vh * .61 : vh * .54;
  return {
    s,
    tx,
    ty,
    x: tx - (t.x + TAG_W / 2) * s,
    y: ty - (t.y + TAG_H / 2) * s
  };
}

function fitView(){
  svg.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
}
function applyCamera() {
  fitView();
  world.setAttribute('transform', `translate(${cam.x} ${cam.y}) scale(${cam.s})`);
}

const MOTION = ['drop', 'swing', 'weave', 'tighten', 'snap', 'glide'];
function motionFor(i) { return MOTION[i % MOTION.length]; }

function setIdle() {
  idleTweens.forEach(t => t.kill());
  idleTweens = [];
  if (reduce) return;
  const t = tags[active];
  if (!t) return;
  const mode = motionFor(active);
  if (mode === 'swing') {
    idleTweens.push(gsap.fromTo(t.tilt, { rotation: t.rot }, {
      rotation: t.rot + 1.1, duration: 4.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
    }));
  } else if (mode === 'tighten') {
    idleTweens.push(gsap.fromTo(t.loop, { scale: 1, opacity: .55 }, {
      scale: 1.08, opacity: 1, duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut',
      transformOrigin: `${t.grommet.x}px ${t.grommet.y}px`
    }));
  } else if (mode === 'weave') {
    idleTweens.push(gsap.fromTo(t.zoom, { x: 0 }, {
      x: -3, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut'
    }));
  } else if (mode === 'drop') {
    idleTweens.push(gsap.fromTo(t.zoom, { y: 0 }, {
      y: -3, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
    }));
  } else if (mode === 'snap') {
    idleTweens.push(gsap.fromTo(t.zoom, { scale: 1.035 }, {
      scale: 1.055, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut'
    }));
  } else {
    idleTweens.push(gsap.fromTo(t.tilt, { rotation: t.rot }, {
      rotation: t.rot + .45, duration: 5.4, repeat: -1, yoyo: true, ease: 'sine.inOut'
    }));
  }
  idleTweens.push(gsap.fromTo('#cordGlow', { strokeDashoffset: 0 }, {
    strokeDashoffset: -180, duration: 4.4, repeat: -1, ease: 'none'
  }));
  idleTweens.push(gsap.fromTo(t.loop, { opacity: .55 }, {
    opacity: 1, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
  }));
}

function go(i, animate = true) {
  i = Math.max(0, Math.min(scenes.length - 1, i));
  if (i === active && animate) return;
  if (busy) return;
  const prev = active;
  const s = scenes[i];
  const at = tags[i];
  const base = at.rot;
  const mode = motionFor(i);
  const lineMode = lineModeFor(i);
  const hideLoops = ['coil', 'knot', 'spiral'].includes(lineMode);
  tags.forEach(t => { if (t.loop) t.loop.style.display = hideLoops ? 'none' : ''; });
  active = i;
  busy = true;
  tags.forEach((t, j) => {
    t.el.classList.toggle('on', j === i);
    t.loop.classList.toggle('on', j === i);
    gsap.to(t.el, { opacity: j === i ? 1 : .42, duration: .45, overwrite: true });
    if (j !== i) {
      gsap.to(t.zoom, { scale: .985, x: 0, y: 0, duration: .5, overwrite: true });
      gsap.to(t.tilt, { rotation: t.rot, duration: .5, overwrite: true });
    }
  });

  const target = cameraFor(at);
  let fx = target.tx, fy = target.ty;
  if (mode === 'swing') fx += i % 2 ? 26 : -26;
  if (mode === 'weave') fx += i % 2 ? -34 : 34;
  if (mode === 'tighten') target.s *= 1.035;
  if (mode === 'snap') target.s *= 1.045;
  if (mode === 'drop') fy -= 10;
  target.x = fx - (at.x + TAG_W / 2) * target.s;
  target.y = fy - (at.y + TAG_H / 2) * target.s;

  if (!animate || reduce) {
    gsap.set(at.zoom, { scale: 1.025, x: 0, y: 0 });
    gsap.set(at.tilt, { rotation: base });
    morphLine(lineMode, i, true);
    cam = target; applyCamera();
    renderCopy(s);
    setIdle();
    busy = false;
    return;
  }

  gsap.killTweensOf(at.zoom);
  gsap.killTweensOf(at.tilt);
  if (mode === 'drop') {
    gsap.set(at.zoom, { scale: .95, y: -28, x: 0 });
    gsap.set(at.tilt, { rotation: base - 1.5 });
  } else if (mode === 'swing') {
    gsap.set(at.zoom, { scale: 1.01, x: 0, y: 0 });
    gsap.set(at.tilt, { rotation: base + (i % 2 ? 5 : -5) });
  } else if (mode === 'weave') {
    gsap.set(at.zoom, { scale: .98, x: i % 2 ? 24 : -24, y: 0 });
    gsap.set(at.tilt, { rotation: base + (i % 2 ? -3 : 3) });
  } else if (mode === 'tighten') {
    gsap.set(at.zoom, { scale: .9, x: 0, y: 0 });
    gsap.set(at.tilt, { rotation: base });
  } else if (mode === 'snap') {
    gsap.set(at.zoom, { scale: .78, x: 0, y: 0 });
    gsap.set(at.tilt, { rotation: base + 2 });
  } else {
    gsap.set(at.zoom, { scale: .98, x: 0, y: 0 });
    gsap.set(at.tilt, { rotation: base });
  }

  let dur = 1.02, ease = 'power3.inOut';
  if (mode === 'drop') { dur = 1.14; ease = 'power3.out'; }
  if (mode === 'swing') { dur = 1.08; ease = 'back.out(1.15)'; }
  if (mode === 'weave') { dur = 1.0; ease = 'power2.inOut'; }
  if (mode === 'tighten') { dur = .84; ease = 'power4.inOut'; }
  if (mode === 'snap') { dur = .56; ease = 'power4.out'; }

  morphLine(lineMode, i, false, Math.max(.8, dur * 1.05));
  gsap.to(cam, {
    x: target.x, y: target.y, s: target.s, duration: dur, ease,
    onUpdate: applyCamera
  });
  const zoomScale = mode === 'tighten' ? 1.045 : mode === 'snap' ? 1.035 : 1.025;
  gsap.to(at.zoom, {
    scale: zoomScale, x: 0, y: 0, duration: dur * .9,
    ease: mode === 'snap' ? 'back.out(2.2)' : mode === 'drop' ? 'bounce.out' : 'power3.out'
  });
  gsap.to(at.tilt, {
    rotation: base, duration: dur * .9,
    ease: mode === 'swing' ? 'elastic.out(1,.55)' : 'power3.out'
  });
  const tail = at.el.querySelector('.tag-thread');
  gsap.killTweensOf(tail);
  gsap.fromTo(tail,
    { rotation: mode === 'swing' ? 8 : mode === 'weave' ? -7 : mode === 'snap' ? 12 : 0, y: mode === 'drop' ? -5 : 0 },
    { rotation: 0, y: 0, duration: dur * .95, ease: mode === 'swing' ? 'elastic.out(1,.5)' : 'power3.out', transformOrigin: '34px 32px' }
  );
  gsap.fromTo(at.loop, {
    scale: mode === 'tighten' ? 1.22 : 1,
    opacity: .25,
    rotation: mode === 'swing' ? (i % 2 ? 7 : -7) : 0,
    y: mode === 'drop' ? -5 : 0
  }, {
    scale: 1, opacity: 1, rotation: 0, y: 0, duration: .38, ease: 'power2.out',
    transformOrigin: `${at.grommet.x}px ${at.grommet.y}px`
  });
  if (mode === 'tighten') {
    gsap.fromTo('#cordGlow', { opacity: .15 }, { opacity: 1, duration: .24, yoyo: true, repeat: 1, ease: 'power2.out' });
  }
  gsap.to(copyInner, {
    opacity: 0, y: prev < i ? -12 : 12, duration: .22, ease: 'power2.in',
    onComplete: () => {
      renderCopy(s);
      const fromX = mode === 'swing' ? 26 : mode === 'weave' ? -26 : 0;
      const fromY = mode === 'drop' ? -16 : mode === 'glide' ? 12 : 0;
      gsap.fromTo(copyInner, { opacity: 0, x: fromX, y: fromY, scale: mode === 'tighten' ? .96 : 1 }, {
        opacity: 1, x: 0, y: 0, scale: 1, duration: mode === 'snap' ? .2 : .42, ease: 'power3.out'
      });
    }
  });
  setTimeout(() => {
    busy = false;
    setIdle();
  }, dur * 1000 + 80);
}

async function init() {
  const data = await (await fetch('../shared/scenes.json')).json();
  scenes = data.scenes;
  buildWorld();
  const q = new URLSearchParams(location.search);
  const start = Math.max(0, Math.min(scenes.length - 1, (parseInt(q.get('scene') || '1', 10) || 1) - 1));
  const staticMode = q.get('static') === '1';
  go(start, !staticMode);
  window.__ready = true;
  window.__go = go;
}

window.addEventListener('resize', () => {
  if (!scenes.length) return;
  const t = cameraFor(tags[active]);
  cam = t; applyCamera();
});

let sy = null;
document.addEventListener('touchstart', e => { sy = e.touches[0].clientY; }, { passive: true });
document.addEventListener('touchend', e => {
  if (sy == null) return;
  const dy = e.changedTouches[0].clientY - sy; sy = null;
  if (Math.abs(dy) > 50) go(active + (dy < 0 ? 1 : -1));
}, { passive: true });
let lock = false;
document.addEventListener('wheel', e => {
  if (lock || Math.abs(e.deltaY) < 18) return;
  lock = true;
  go(active + (e.deltaY > 0 ? 1 : -1));
  setTimeout(() => lock = false, 700);
}, { passive: true });
document.addEventListener('keydown', e => {
  if (['ArrowDown', 'PageDown'].includes(e.key)) { e.preventDefault(); go(active + 1); }
  if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); go(active - 1); }
});

init();

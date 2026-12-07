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

function preloadPrint(n) {
  return new Promise(resolve => {
    const im = new Image();
    im.onload = im.onerror = () => resolve();
    im.src = `prints/${String(n).padStart(2, '0')}.jpg`;
  });
}

function tagPos(i) {
  return { x: 930 + (i % 2 ? -94 : 94) + (i % 7 === 0 ? 16 : 0), y: i * GAP };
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

  const pts = tags.map(t => t.grommet);
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
    d += ` C ${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
  }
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
    const p = el('path', { d, class: cls, pathLength: '1' }, cordG);
    if (cls === 'cord-shadow') p.setAttribute('transform', 'translate(5 7)');
    if (cls === 'cord-strand-a') p.setAttribute('transform', 'translate(-4 -5)');
    if (cls === 'cord-strand-b') p.setAttribute('transform', 'translate(4 5)');
    if (cls === 'cord-glow') p.id = 'cordGlow';
    if (cls === 'cord-glow2') p.id = 'cordGlow2';
  });

  tags.forEach((t, i) => {
    const clip = el('clipPath', { id: `clip${i}` }, defs);
    el('rect', { x: 28, y: 52, width: 304, height: 304, rx: 1 }, clip);

    const tag = el('g', { class: 'tag', transform: `translate(${t.x} ${t.y})` }, tagsG);
    const tilt = el('g', { class: 'tilt', transform: `rotate(${t.rot} ${TAG_W / 2} ${TAG_H / 2})` }, tag);
    const zoom = el('g', { class: 'zoom' }, tilt);

    el('rect', { class: 'tag-shadow2', x: 18, y: 20, width: TAG_W, height: TAG_H, rx: 6 }, zoom);
    el('rect', { class: 'tag-shadow', x: 10, y: 12, width: TAG_W, height: TAG_H, rx: 5 }, zoom);
    el('rect', { class: 'tag-paper', x: 0, y: 0, width: TAG_W, height: TAG_H, rx: 4, fill: 'url(#paperGrad)' }, zoom);
    el('rect', { class: 'tag-inner-paper', x: 9, y: 9, width: TAG_W - 18, height: TAG_H - 18, rx: 2 }, zoom);
    el('path', { class: 'tag-edge', d: 'M 4 6 H 354 M 2 10 V 420' }, zoom);

    el('rect', { class: 'tag-print', x: 28, y: 52, width: 304, height: 304, rx: 1 }, zoom);
    el('image', {
      x: 30, y: 54, width: 300, height: 300, preserveAspectRatio: 'xMidYMid slice',
      href: `prints/${String(t.s.n).padStart(2, '0')}.jpg`, 'clip-path': `url(#clip${i})`, class: 'tag-photo'
    }, zoom);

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

function setIdle() {
  idleTweens.forEach(t => t.kill());
  idleTweens = [];
  if (reduce) return;
  const t = tags[active];
  if (!t) return;
  idleTweens.push(gsap.fromTo(t.tilt, { rotation: t.rot }, {
    rotation: t.rot + .65, duration: 5.2, repeat: -1, yoyo: true, ease: 'sine.inOut'
  }));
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
  active = i;
  busy = true;
  tags.forEach((t, j) => {
    t.el.classList.toggle('on', j === i);
    t.loop.classList.toggle('on', j === i);
    gsap.to(t.el, { opacity: j === i ? 1 : .42, duration: .45, overwrite: true });
    gsap.to(t.zoom, { scale: j === i ? 1.025 : .985, duration: .55, overwrite: true });
    if (j !== i) gsap.to(t.tilt, { rotation: t.rot, duration: .5, overwrite: true });
  });

  const target = cameraFor(tags[i]);
  if (!animate || reduce) {
    cam = target; applyCamera();
    renderCopy(s);
    setIdle();
    busy = false;
    return;
  }

  gsap.to(cam, {
    x: target.x, y: target.y, s: target.s, duration: 1.02, ease: 'power3.inOut',
    onUpdate: applyCamera
  });
  gsap.to(copyInner, {
    opacity: 0, y: prev < i ? -12 : 12, duration: .22, ease: 'power2.in',
    onComplete: () => {
      renderCopy(s);
      gsap.fromTo(copyInner, { opacity: 0, y: prev < i ? 12 : -12 }, {
        opacity: 1, y: 0, duration: .42, ease: 'power3.out'
      });
    }
  });
  setTimeout(() => {
    busy = false;
    setIdle();
  }, 1080);
}

async function init() {
  const data = await (await fetch('../shared/scenes.json')).json();
  scenes = data.scenes;
  await Promise.all(scenes.map(s => preloadPrint(s.n)));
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

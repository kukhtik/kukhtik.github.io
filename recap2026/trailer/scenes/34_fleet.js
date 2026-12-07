const CSS = `
.s34{
  --s34-bg:#05080d;--s34-cyan:#2ee6ff;--s34-emerald:#45f08f;
  --s34-ink:#f5f9ff;--s34-mute:#758491;--s34-line:rgba(245,249,255,.12);
  position:absolute;inset:0;overflow:hidden;container-type:size;
  background:
    radial-gradient(70% 55% at 22% 18%,rgba(46,230,255,.09),transparent 62%),
    radial-gradient(50% 50% at 92% 70%,rgba(69,240,143,.06),transparent 65%),
    linear-gradient(180deg,#07101a 0%,var(--s34-bg) 62%);
  color:var(--s34-ink);font-family:var(--font-body),system-ui,sans-serif;
}
.s34::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:
    linear-gradient(rgba(46,230,255,.035) 1px,transparent 1px) 0 0/100% 4.5cqh,
    linear-gradient(90deg,rgba(46,230,255,.025) 1px,transparent 1px) 0 0/4.5cqw 100%;
  mask-image:linear-gradient(180deg,#000,transparent 85%);
}
.s34-head{
  position:absolute;left:7cqw;right:max(7cqw,28px);top:6cqh;z-index:5;
  display:flex;justify-content:space-between;align-items:baseline;gap:2cqw;
  font:500 7px/1.3 var(--font-mono),monospace;letter-spacing:.2em;
  text-transform:uppercase;color:var(--s34-cyan);
}
.s34-head b{color:var(--s34-ink);font-weight:600}
.s34-head span:last-child{color:var(--s34-mute);letter-spacing:.08em}
.s34-big{
  position:absolute;left:7cqw;top:12cqh;z-index:4;
  font:800 clamp(56px,12.6cqw,168px)/.72 var(--font-display),sans-serif;
  letter-spacing:-.07em;color:var(--s34-cyan);
  text-shadow:0 0 34px rgba(46,230,255,.2);
}
.s34-big small{
  display:block;margin-top:1.4cqh;
  font:500 7px/1.3 var(--font-mono),monospace;letter-spacing:.13em;
  text-transform:uppercase;color:var(--s34-mute);
}
.s34-lead{
  position:absolute;left:7cqw;top:28cqh;z-index:4;max-width:33cqw;
  font:400 clamp(6.5px,.72cqw,10px)/1.4 var(--font-body),sans-serif;
  color:#9aabb7;
}
.s34-side{
  position:absolute;right:max(7cqw,28px);top:13cqh;z-index:4;
  display:flex;gap:3.2cqw;text-align:right;
}
.s34-side div{display:flex;flex-direction:column;align-items:flex-end;gap:.6cqh}
.s34-side b{font:700 clamp(17px,2.2cqw,34px)/1 var(--font-display),sans-serif;color:var(--s34-emerald)}
.s34-side span{font:400 6px/1.2 var(--font-mono),monospace;letter-spacing:.05em;text-transform:uppercase;color:var(--s34-mute)}
.s34-plot{
  position:absolute;left:7cqw;right:max(7cqw,28px);top:33cqh;bottom:18cqh;z-index:3;
  display:grid;grid-template-columns:21% 1fr;
  grid-template-rows:1fr 1.58fr .86fr .86fr auto;
  gap:1.15cqh 0;
}
.s34-label{
  display:flex;flex-direction:column;justify-content:center;gap:.45cqh;
  padding-right:2.2cqw;min-width:0;
}
.s34-label .name{
  display:flex;align-items:center;gap:1.2cqw;
  font:700 clamp(7px,.78cqw,11px)/1 var(--font-mono),monospace;letter-spacing:.07em;
  color:var(--s34-ink);
}
.s34-label .name i{width:5px;height:5px;border-radius:50%;background:var(--c,var(--s34-cyan));box-shadow:0 0 8px var(--c,var(--s34-cyan))}
.s34-label .count{font:600 clamp(8px,.95cqw,14px)/1 var(--font-mono),monospace;color:var(--c,var(--s34-cyan));font-variant-numeric:tabular-nums}
.s34-label .sub{font:400 5.5px/1.25 var(--font-mono),monospace;letter-spacing:.03em;color:var(--s34-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s34-track{position:relative;min-width:0;min-height:0}
.s34-track svg{display:block;width:100%;height:100%;overflow:visible}
.s34-base{stroke:rgba(245,249,255,.2);stroke-width:1}
.s34-bar{shape-rendering:crispEdges}
.s34-root{fill:var(--s34-cyan);opacity:.9}
.s34-other{stroke:var(--s34-emerald);stroke-width:.7;opacity:.1}
.s34-fan path{fill:none;stroke:var(--s34-cyan);stroke-width:.72;opacity:.34}
.s34-axis{
  grid-column:2;position:relative;height:1.5cqh;margin-top:.2cqh;
  font:400 5.5px/1 var(--font-mono),monospace;letter-spacing:.04em;color:var(--s34-mute);
}
.s34-axis span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
.s34-axis span:first-child{transform:none}
.s34-axis span:last-child{transform:translateX(-100%)}
.s34-total{
  position:absolute;left:7cqw;bottom:8.4cqh;z-index:4;
  display:flex;align-items:baseline;gap:1.4cqw;
  font:400 6.5px/1.3 var(--font-mono),monospace;letter-spacing:.08em;
  text-transform:uppercase;color:var(--s34-mute);
}
.s34-total b{font:800 clamp(17px,2cqw,30px)/1 var(--font-display),sans-serif;letter-spacing:-.03em;color:var(--s34-ink)}
.s34-foot{
  position:absolute;left:7cqw;right:max(7cqw,28px);bottom:3.4cqh;z-index:4;
  display:flex;justify-content:space-between;align-items:baseline;gap:2cqw;
  font:400 5.8px/1.3 var(--font-mono),monospace;letter-spacing:.09em;
  text-transform:uppercase;color:var(--s34-mute);
}
.s34-foot b{color:var(--s34-ink);font-weight:500}
@container (max-aspect-ratio: 1/1){
  .s34-head{font-size:5.5px}
  .s34-big{top:11cqh;font-size:clamp(56px,14cqw,86px)}
  .s34-big small{font-size:5px}
  .s34-lead{top:24cqh;max-width:62cqw;font-size:6.5px}
  .s34-side{top:12cqh;gap:4cqw}
  .s34-side b{font-size:14px}
  .s34-side span{font-size:5px}
  .s34-plot{top:33cqh;bottom:17cqh;grid-template-columns:27% 1fr;grid-template-rows:1fr 1.5fr .82fr .82fr auto;gap:.9cqh 0}
  .s34-label{padding-right:1.6cqw}
  .s34-label .name{font-size:5.5px;gap:2px}
  .s34-label .name i{width:4px;height:4px}
  .s34-label .count{font-size:6.5px}
  .s34-label .sub{font-size:4.6px}
  .s34-axis{font-size:5px}
  .s34-axis span:nth-child(2){display:none}
  .s34-total{bottom:8cqh;font-size:5px;gap:2cqw}
  .s34-total b{font-size:14px}
  .s34-foot{bottom:3cqh;font-size:4.8px;letter-spacing:.04em}
  .s34-foot span:last-child{text-align:right;max-width:46cqw}
}
`;

if (!document.getElementById('scene-fleet-style')) {
  const st = document.createElement('style');
  st.id = 'scene-fleet-style';
  st.textContent = CSS;
  document.head.appendChild(st);
}

export const meta = { key: 'fleet', n: '34', title: 'Один стал стаей' };

export function createScene(root, data) {
  const tracks = data.tracks || [];
  const N = data.days || 306;
  const X = (i) => (i / (N - 1)) * 760;
  const hermes = tracks.find(t => t.key === 'hermes') || { day_counts: [] };
  const codex = tracks.find(t => t.key === 'codex') || { roots: [], fan: [], other: [] };
  const opencode = tracks.find(t => t.key === 'opencode') || { day_counts: [] };
  const antigravity = tracks.find(t => t.key === 'antigravity') || { day_counts: [] };

  const bars = (counts, color, maxH, width) => {
    const max = Math.max(1, ...counts);
    let s = '';
    counts.forEach((v, i) => {
      if (!v) return;
      const h = Math.max(1.1, (v / max) * maxH);
      s += `<rect class="s34-bar" x="${(X(i) - width / 2).toFixed(2)}" y="${(82 - h).toFixed(2)}" width="${width}" height="${h.toFixed(2)}" rx=".4" fill="${color}" opacity=".72"/>`;
    });
    return s;
  };

  const hermesBars = bars(hermes.day_counts, '#2ee6ff', 54, 1.65);
  const opencodeBars = bars(opencode.day_counts, '#45f08f', 46, 2.1);
  const antigravityBars = bars(antigravity.day_counts, '#45f08f', 38, 2.7);

  let roots = '';
  (codex.roots || []).forEach(i => {
    roots += `<circle class="s34-root" cx="${X(i).toFixed(2)}" cy="82" r="1.7"/>`;
  });
  let other = '';
  (codex.other || []).forEach((i, k) => {
    const h = 7 + (k % 17);
    other += `<line class="s34-other" x1="${X(i).toFixed(2)}" y1="82" x2="${X(i).toFixed(2)}" y2="${82 - h}"/>`;
  });
  const fanArr = codex.fan || [];
  const rootX = X(Math.min(...fanArr));
  let fan = '';
  fanArr.forEach((i, k) => {
    const cx = X(i);
    const y = 17 + (k % 48);
    fan += `<path d="M ${rootX.toFixed(2)} 82 Q ${(rootX + 18).toFixed(2)} ${(82 + y) / 2} ${cx.toFixed(2)} ${y}"/>`;
  });

  const lane = (key, label, color, count, sub, body, clip) => `
    <div class="s34-label" style="--c:${color}">
      <div class="name"><i></i>${label}</div>
      <div class="count">${count}</div>
      <div class="sub">${sub}</div>
    </div>
    <div class="s34-track"><svg viewBox="0 0 760 110" preserveAspectRatio="none" aria-hidden="true">
      <defs><clipPath id="s34-clip-${key}" clipPathUnits="userSpaceOnUse"><rect class="s34-clip" x="0" y="0" width="0" height="110"/></clipPath></defs>
      <line class="s34-base" x1="0" y1="82" x2="760" y2="82"/>
      <g clip-path="url(#s34-clip-${key})">${body}</g>
    </svg></div>`;

  const scene = document.createElement('section');
  scene.className = 'scene s34';
  scene.setAttribute('aria-label', 'Один стал стаей: 118 суб-агентов из одной сессии Codex, 245 из 22 корней, 3 852 единицы в четырёх средах');
  scene.innerHTML = `
    <div class="s34-head"><span>Акт II · <b>34</b> · один стал стаей</span><span>март — декабрь 2026</span></div>
    <div class="s34-big">118<small>суб-агентов из одной сессии</small></div>
    <div class="s34-side"><div><b>245</b><span>всего</span></div><div><b>22</b><span>корня</span></div></div>
    <p class="s34-lead">Одна сессия Codex развернула 118 дочерних потоков за пять дней. Остальные 127 — из других корней.</p>
    <div class="s34-plot">
      ${lane('hermes', 'HERMES', '#2ee6ff', '3 229', '23 state.db', hermesBars)}
      ${lane('codex', 'CODEX', '#2ee6ff', '267', '245 суб-агентов · 22 корня', `${other}${roots}<g class="s34-fan">${fan}</g>`)}
      ${lane('opencode', 'OPENCODE', '#45f08f', '302', 'сентябрь–ноябрь', opencodeBars)}
      ${lane('antigravity', 'ANTIGRAVITY', '#45f08f', '54', '12 399 шагов', antigravityBars)}
      <div class="s34-axis"><span style="left:0%">март</span><span style="left:30%">июнь</span><span style="left:60%">сентябрь</span><span style="left:90%">декабрь</span></div>
    </div>
    <div class="s34-total"><b>3 852</b><span>единицы в четырёх средах</span></div>
    <div class="s34-foot"><span>четыре среды · один год</span><span>Claude Code · не установлен</span></div>
  `;
  root.replaceChildren(scene);

  const q = (s) => scene.querySelector(s);
  const fanPaths = scene.querySelectorAll('.s34-fan path');
  fanPaths.forEach(p => {
    const L = p.getTotalLength();
    p.style.strokeDasharray = `${L}`;
    p.style.strokeDashoffset = `${L}`;
  });
  const clips = scene.querySelectorAll('.s34-clip');
  const labels = scene.querySelectorAll('.s34-label');
  const big = q('.s34-big');
  const side = q('.s34-side');
  const lead = q('.s34-lead');
  const axis = q('.s34-axis');
  const total = q('.s34-total');
  const foot = q('.s34-foot');
  gsap.set([side, lead, axis, total, foot], { opacity: 0 });

  const tl = gsap.timeline({ paused: true });
  tl.to(clips, { attr: { width: 760 }, duration: 1.05, stagger: .04, ease: 'expo.inOut' }, .12);
  tl.from(labels, { x: -8, opacity: 0, duration: .35, stagger: .07, ease: 'power2.out' }, .18);
  tl.to([side, lead], { opacity: 1, duration: .35, stagger: .06, ease: 'power2.out' }, .42);
  tl.to(fanPaths, { strokeDashoffset: 0, duration: .58, stagger: .003, ease: 'power2.out' }, .92);
  tl.from(big, { y: 20, opacity: 0, duration: .5, ease: 'expo.out' }, 1.04);
  tl.to([axis, total, foot], { opacity: 1, duration: .35, stagger: .07, ease: 'power2.out' }, 1.42);
  tl.progress(0).pause();

  const idle = () => gsap.to(q('.s34-fan'), {
    opacity: .62, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut'
  });

  return { timeline: tl, idle, meta: { ...meta, data } };
}

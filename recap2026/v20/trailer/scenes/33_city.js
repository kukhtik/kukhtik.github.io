const CSS = `
.s33{
  --s33-bg:#eef4f8;--s33-ink:#0b0f14;--s33-mute:#5c6b76;
  --s33-line:rgba(11,15,20,.14);--s33-emerald:#0a8f7a;--s33-blue:#0b6b8a;
  position:absolute;inset:0;overflow:hidden;container-type:size;
  background-color:var(--s33-bg);
  background-image:
    linear-gradient(rgba(11,15,20,.035) 1px,transparent 1px),
    linear-gradient(90deg,rgba(11,15,20,.035) 1px,transparent 1px);
  background-size:100% 4.5cqh,4.5cqw 100%;
  color:var(--s33-ink);font-family:var(--font-body),system-ui,sans-serif;
}
.s33::before{background:none}
.s33-head{
  position:absolute;left:7cqw;right:max(7cqw,28px);top:6cqh;z-index:4;
  display:flex;justify-content:space-between;align-items:baseline;gap:3cqw;
  font:500 7px/1.3 var(--font-mono),monospace;letter-spacing:.2em;
  text-transform:uppercase;color:var(--s33-blue);
}
.s33-head b{color:var(--s33-ink);font-weight:600}
.s33-head span:last-child{color:var(--s33-mute);letter-spacing:.1em}
.s33-left{position:absolute;left:7cqw;top:13cqh;width:34cqw;z-index:3}
.s33-kicker{
  font:600 clamp(10px,1.2cqw,18px)/1 var(--font-display),sans-serif;
  letter-spacing:.02em;text-transform:uppercase;color:var(--s33-ink);
}
.s33-big{
  margin-top:2.2cqh;
  font:800 clamp(42px,8.4cqw,124px)/.78 var(--font-display),sans-serif;
  letter-spacing:-.06em;color:var(--s33-ink);
}
.s33-big small{
  display:block;margin-top:1.4cqh;
  font:500 6.5px/1.3 var(--font-mono),monospace;letter-spacing:.18em;
  text-transform:uppercase;color:var(--s33-mute);
}
.s33-share{
  margin-top:3.2cqh;
  font:800 clamp(22px,3.2cqw,48px)/.9 var(--font-display),sans-serif;
  letter-spacing:-.035em;color:var(--s33-emerald);
}
.s33-share span{
  display:block;margin-top:1cqh;
  font:500 6px/1.3 var(--font-mono),monospace;letter-spacing:.1em;
  text-transform:uppercase;color:var(--s33-mute);
}
.s33-lead{
  margin-top:2.6cqh;max-width:31cqw;
  font:400 clamp(7px,.8cqw,11px)/1.45 var(--font-body),sans-serif;
  color:#40505b;
}
.s33-legend{margin-top:3cqh;display:grid;gap:1.25cqh}
.s33-legend div{
  display:grid;grid-template-columns:7px 1fr auto;align-items:baseline;gap:1.2cqw;
  font:500 6.5px/1.3 var(--font-mono),monospace;color:var(--s33-ink);
}
.s33-legend i{width:6px;height:6px;background:var(--c,var(--s33-mute));display:block;transform:translateY(.1em)}
.s33-legend span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s33-legend b{font-weight:600;color:var(--s33-ink);font-variant-numeric:tabular-nums}
.s33-legend .s33-plus{color:var(--s33-mute)}
.s33-legend .s33-plus b{color:var(--s33-mute);font-weight:500}
.s33-city{
  position:absolute;left:42cqw;right:max(7cqw,28px);top:11cqh;bottom:14cqh;z-index:2;
  overflow:hidden;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 92%,transparent 100%);
  mask-image:linear-gradient(180deg,#000 0%,#000 92%,transparent 100%);
}
.s33-city svg{display:block;width:100%;height:100%;overflow:visible}
.s33-city .s33-grid{stroke:rgba(11,15,20,.12);stroke-width:1}
.s33-city .s33-ground{fill:rgba(11,15,20,.03);stroke:rgba(11,15,20,.08);stroke-width:1}
.s33-city .s33-shadow{fill:rgba(11,15,20,.075)}
.s33-city .s33-block{transform-box:fill-box;transform-origin:50% 100%;will-change:transform}
.s33-city .s33-top{fill:#c9d5dc}
.s33-city .s33-leftf{fill:#aab9c3}
.s33-city .s33-rightf{fill:#98aab6}
.s33-city .top3 .s33-top{fill:var(--s33-emerald)}
.s33-city .top3 .s33-leftf{fill:var(--s33-blue)}
.s33-city .top3 .s33-rightf{fill:#075a70}
.s33-city .zero .s33-top{fill:#dce5ea}
.s33-city .zero .s33-leftf{fill:#cbd7de}
.s33-city .zero .s33-rightf{fill:#bccbd4}
.s33-foot{
  position:absolute;left:7cqw;right:max(7cqw,28px);bottom:3.4cqh;z-index:4;
  display:flex;align-items:baseline;justify-content:space-between;gap:2cqw;
  font:400 6px/1.3 var(--font-mono),monospace;letter-spacing:.1em;
  text-transform:uppercase;color:var(--s33-mute);
}
.s33-foot b{color:var(--s33-ink);font-weight:600}
@container (max-aspect-ratio: 1/1){
  .s33-head{font-size:5.5px}
  .s33-left{top:11cqh;width:86cqw}
  .s33-kicker{font-size:10px}
  .s33-big{margin-top:1.4cqh;font-size:clamp(42px,12cqw,64px)}
  .s33-big small{font-size:5px}
  .s33-share{margin-top:1.8cqh;font-size:clamp(20px,6.2cqw,32px)}
  .s33-share span{font-size:5px}
  .s33-lead{margin-top:1.5cqh;max-width:86cqw;font-size:7px}
  .s33-legend{margin-top:1.2cqh;grid-template-columns:1fr 1fr;gap:.8cqh 3cqw}
  .s33-legend div{font-size:5.5px;grid-template-columns:6px 1fr auto;gap:2px}
  .s33-city{left:7cqw;right:7cqw;top:39cqh;bottom:13cqh}
  .s33-foot{bottom:3cqh;font-size:5px;letter-spacing:.06em}
}
`;

if (!document.getElementById('scene-city-style')) {
  const st = document.createElement('style');
  st.id = 'scene-city-style';
  st.textContent = CSS;
  document.head.appendChild(st);
}

export const meta = { key: 'city', n: '33', title: 'Город коммитов' };

export function createScene(root, data) {
  const blocks = (data.blocks || []).slice().sort((a, b) => b.v - a.v);
  const max = Math.max(1, ...blocks.map(b => b.v));
  const VX = 140, VW = 440, Hgt = 460;
  const slots = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) slots.push({ c, r, d: c + r });
  slots.sort((a, b) => b.d - a.d || b.c - a.c);
  const use = slots.slice(0, blocks.length);

  let grid = '';
  for (let c = 0; c <= 6; c++) {
    const x1 = 330 + (c - 0) * 39, y1 = 250 + (c + 0) * 19;
    const x2 = 330 + (c - 4) * 39, y2 = 250 + (c + 4) * 19;
    grid += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  }
  for (let r = 0; r <= 5; r++) {
    const x1 = 330 + (0 - r) * 39, y1 = 250 + (0 + r) * 19;
    const x2 = 330 + (5 - r) * 39, y2 = 250 + (5 + r) * 19;
    grid += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  }

  let city = '';
  blocks.forEach((b, i) => {
    const s = use[i] || { c: 0, r: 0 };
    const x = 330 + (s.c - s.r) * 39;
    const y = 250 + (s.c + s.r) * 19;
    const h = b.v ? 8 + (b.v / max) * 230 : 2;
    const xl = x - 19.5, xr = x + 19.5, yt = y - h, ym = yt + 9.75, yb = y + 19.5;
    const cls = b.top ? 's33-block top3' : (b.v ? 's33-block' : 's33-block zero');
    city += `<ellipse class="s33-shadow" cx="${x}" cy="${y + 11}" rx="19" ry="7"/>`;
    city += `<g class="${cls}">`;
    city += `<polygon class="s33-leftf" points="${xl},${ym} ${x},${yt + 19.5} ${x},${yb} ${xl},${y + 9.75}"/>`;
    city += `<polygon class="s33-rightf" points="${x},${yt + 19.5} ${xr},${ym} ${xr},${y + 9.75} ${x},${yb}"/>`;
    city += `<polygon class="s33-top" points="${x},${yt} ${xr},${ym} ${x},${yt + 19.5} ${xl},${ym}"/>`;
    city += `</g>`;
  });

  const scene = document.createElement('section');
  scene.className = 'scene s33';
  scene.setAttribute('aria-label', 'Город коммитов: 7 402 коммита, 22 из 26 клонов, 90,5% в трёх репозиториях');
  scene.innerHTML = `
    <div class="s33-head"><span>Акт II · <b>33</b> · город коммитов</span><span>26 клонов · 2026</span></div>
    <div class="s33-left">
      <div class="s33-kicker">Git как город</div>
      <div class="s33-big">7 402<small>коммита за год</small></div>
      <div class="s33-share">90,5%<span>в трёх репозиториях</span></div>
      <p class="s33-lead">22 из 26 клонов получили коммиты. Высота — коммиты; четыре нулевых клона остаются плоскими.</p>
      <div class="s33-legend">
        <div><i style="--c:#0a8f7a"></i><span>коннектом</span><b>4 741</b></div>
        <div><i style="--c:#0b6b8a"></i><span>движок</span><b>1 479</b></div>
        <div><i style="--c:#075a70"></i><span>торговый бот</span><b>482</b></div>
        <div class="s33-plus"><i></i><span>+19 клонов</span><b>700</b></div>
      </div>
    </div>
    <div class="s33-city"><svg viewBox="${VX} 180 ${VW} 280" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g class="s33-grid">${grid}</g>
      <g class="s33-blocks">${city}</g>
    </svg></div>
    <div class="s33-foot"><span><b>22 из 26</b> клонов с коммитами</span><span>60 репозиториев на GitHub · 58 создано в 2026</span></div>
  `;
  root.replaceChildren(scene);

  const q = (s) => scene.querySelector(s);
  const gs = scene.querySelectorAll('.s33-block');
  const big = q('.s33-big');
  const share = q('.s33-share');
  const lead = q('.s33-lead');
  const legendRows = scene.querySelectorAll('.s33-legend div');
  const foot = q('.s33-foot');
  const gridEl = q('.s33-grid');
  gsap.set(gs, { scaleY: 0 });

  const tl = gsap.timeline({ paused: true });
  tl.from(gridEl, { opacity: 0, duration: .4, ease: 'power1.out' }, 0);
  tl.to(gs, { scaleY: 1, duration: .82, stagger: { each: .027, from: 'end' }, ease: 'expo.out' }, .08);
  tl.from(big, { y: 18, opacity: 0, duration: .5, ease: 'power2.out' }, 1.02);
  tl.from(share, { y: 12, opacity: 0, duration: .4, ease: 'power2.out' }, 1.14);
  tl.from(lead, { y: 8, opacity: 0, duration: .35, ease: 'power2.out' }, 1.22);
  tl.from(legendRows, { x: -10, opacity: 0, duration: .32, stagger: .055, ease: 'power2.out' }, 1.26);
  tl.from(foot, { opacity: 0, duration: .35, ease: 'power2.out' }, 1.5);
  tl.progress(0).pause();

  const idle = () => gsap.to(scene.querySelectorAll('.top3 .s33-top'), {
    opacity: .72, duration: 1.8, repeat: -1, yoyo: true, stagger: .12, ease: 'sine.inOut'
  });

  return { timeline: tl, idle, meta: { ...meta, data } };
}

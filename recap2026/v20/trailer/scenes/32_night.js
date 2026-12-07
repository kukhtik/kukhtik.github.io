const CSS = `
.s32{
  --s32-bg:#05080d;--s32-cyan:#2ee6ff;--s32-emerald:#45f08f;
  --s32-ink:#f5f9ff;--s32-mute:#778694;
  position:absolute;inset:0;overflow:hidden;container-type:size;
  background:radial-gradient(80% 60% at 18% 18%,#081722 0%,var(--s32-bg) 62%);
  color:var(--s32-ink);font-family:var(--font-body),system-ui,sans-serif;
}
.s32::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(46,230,255,.035),transparent 32%,transparent 78%,rgba(69,240,143,.025));
}
.s32-kicker{
  position:absolute;left:7cqw;top:6cqh;z-index:3;
  font:500 7px/1.3 var(--font-mono),monospace;letter-spacing:.22em;
  text-transform:uppercase;color:var(--s32-cyan);
}
.s32-kicker b{color:var(--s32-ink);font-weight:600}
.s32-big{
  position:absolute;left:7cqw;top:13cqh;z-index:3;
  font:800 clamp(36px,7.6cqw,96px)/.8 var(--font-display),sans-serif;
  letter-spacing:-.045em;color:var(--s32-cyan);
  text-shadow:0 0 28px rgba(46,230,255,.18);
}
.s32-big small{
  display:block;margin-top:1.8cqh;
  font:500 7px/1.3 var(--font-mono),monospace;letter-spacing:.16em;
  text-transform:uppercase;color:var(--s32-mute);
}
.s32-note{
  position:absolute;right:max(7cqw,28px);top:13.8cqh;z-index:3;
  width:34cqw;text-align:right;
  font:600 clamp(10px,1.25cqw,18px)/1.15 var(--font-display),sans-serif;
  letter-spacing:-.01em;color:var(--s32-emerald);
}
.s32-note span{
  display:block;margin-top:.9cqh;font:400 6.5px/1.35 var(--font-mono),monospace;
  letter-spacing:.08em;text-transform:uppercase;color:var(--s32-mute);
}
.s32-map{
  position:absolute;left:7cqw;right:max(7cqw,28px);top:28cqh;height:50cqh;
  z-index:2;
}
.s32-map svg{display:block;width:100%;height:100%;overflow:visible}
.s32-peak{
  position:absolute;left:7cqw;top:31.1cqh;z-index:3;
  display:flex;align-items:center;gap:1.2cqw;
  font:500 6px/1 var(--font-mono),monospace;letter-spacing:.08em;
  color:var(--s32-emerald);white-space:nowrap;
}
.s32-peak i{width:5px;height:5px;border-radius:50%;background:var(--s32-emerald);box-shadow:0 0 10px rgba(69,240,143,.7)}
.s32-axis{
  position:absolute;left:7cqw;right:max(7cqw,28px);top:79.2cqh;height:2.2cqh;z-index:3;
  font:400 6px/1 var(--font-mono),monospace;letter-spacing:.06em;color:var(--s32-mute);
}
.s32-axis span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
.s32-axis span:first-child{transform:none}
.s32-axis span:last-child{transform:translateX(-100%)}
.s32-foot{
  position:absolute;left:7cqw;right:max(7cqw,28px);bottom:3.4cqh;z-index:3;
  display:flex;align-items:baseline;justify-content:space-between;gap:2cqw;
  font:400 6px/1.3 var(--font-mono),monospace;letter-spacing:.1em;
  text-transform:uppercase;color:var(--s32-mute);
}
.s32-foot b{color:var(--s32-ink);font-weight:500}
.s32-axis,.s32-foot,.s32-note,.s32-peak{pointer-events:none}
@container (max-aspect-ratio: 1/1){
  .s32-kicker{font-size:5.5px}
  .s32-big{top:11.5cqh;font-size:clamp(36px,11.5cqw,64px)}
  .s32-note{top:23cqh;width:46cqw;font-size:clamp(9px,3.3cqw,14px)}
  .s32-note span{font-size:5px}
  .s32-map{top:32cqh;height:50cqh}
  .s32-peak{top:34.8cqh;font-size:5px}
  .s32-axis{top:82.5cqh;font-size:5px}
  .s32-axis span:nth-child(2){display:none}
  .s32-foot{bottom:3cqh;font-size:5px;letter-spacing:.06em}
}
`;

if (!document.getElementById('scene-night-style')) {
  const st = document.createElement('style');
  st.id = 'scene-night-style';
  st.textContent = CSS;
  document.head.appendChild(st);
}

export const meta = { key: 'night', n: '32', title: 'Ночная смена' };

export function createScene(root, data) {
  const scene = document.createElement('section');
  scene.className = 'scene s32';
  scene.setAttribute('aria-label', 'Ночная смена: 3 229 сессий, 36,6% сообщений между полуночью и шестью');
  scene.innerHTML = `
    <div class="s32-kicker">Акт II · <b>32</b> · ночная смена</div>
    <div class="s32-big">3 229<small>сессий за 197 дней</small></div>
    <div class="s32-note">36,6%<span>сообщений — 00:00–06:00</span></div>
    <div class="s32-map"><svg viewBox="0 0 1000 500" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">
      <defs><clipPath id="s32-clip" clipPathUnits="userSpaceOnUse"><rect x="150" y="26" width="0" height="420"/></clipPath></defs>
      <g clip-path="url(#s32-clip)" id="s32-cells"></g>
      <rect class="s32-band" x="150" y="61" width="800" height="17.5" fill="#45f08f" opacity="0"/>
      <line x1="150" y1="26" x2="950" y2="26" stroke="rgba(245,249,255,.13)" stroke-width="1"/>
      <line x1="150" y1="446" x2="950" y2="446" stroke="rgba(245,249,255,.13)" stroke-width="1"/>
    </svg></div>
    <div class="s32-peak"><i></i>02:00 · 32 205</div>
    <div class="s32-axis">
      <span style="left:15%">25.05</span><span style="left:42.8%">01.08</span>
      <span style="left:67.7%">01.10</span><span style="left:95%">07.12</span>
    </div>
    <div class="s32-foot"><span><b>139</b> активных дней из 197</span><span>23 профиля · state.db</span></div>
  `;
  root.replaceChildren(scene);

  const q = (s) => scene.querySelector(s);
  const cellsHost = q('#s32-cells');
  const days = data.days || [];
  const cells = data.cells || [];
  const n = days.length || 197;
  const maxCell = data.max_cell || Math.max(1, ...cells);
  const x0 = 150, y0 = 26, w = 800, h = 420;
  const cw = w / n, ch = h / 24;
  let svg = '';
  for (let d = 0; d < n; d++) {
    for (let hour = 0; hour < 24; hour++) {
      const v = cells[d * 24 + hour] || 0;
      if (!v) continue;
      const a = Math.min(.94, .055 + .78 * Math.sqrt(v / maxCell));
      const x = (x0 + d * cw).toFixed(2);
      const y = (y0 + hour * ch).toFixed(2);
      const fill = hour === 2 ? '#45f08f' : '#2ee6ff';
      svg += `<rect x="${x}" y="${y}" width="${(cw + .18).toFixed(2)}" height="${(ch + .18).toFixed(2)}" fill="${fill}" opacity="${a.toFixed(3)}"/>`;
    }
  }
  cellsHost.innerHTML = svg;

  const clip = q('#s32-clip rect');
  const band = q('.s32-band');
  const big = q('.s32-big');
  const note = q('.s32-note');
  const peak = q('.s32-peak');
  const axis = q('.s32-axis');
  const foot = q('.s32-foot');
  gsap.set(band, { opacity: 0 });
  gsap.set([note, peak, axis, foot], { opacity: 0 });

  const tl = gsap.timeline({ paused: true });
  tl.to(clip, { attr: { width: w }, duration: 1.35, ease: 'expo.inOut' }, .08);
  tl.from(big, { y: 16, opacity: 0, duration: .45, ease: 'power2.out' }, .12);
  tl.to(note, { opacity: 1, duration: .35, ease: 'power2.out' }, .52);
  tl.to(band, { opacity: .11, duration: .4, ease: 'power2.out' }, 1.02);
  tl.to(peak, { opacity: 1, duration: .3, ease: 'power2.out' }, 1.12);
  tl.to([axis, foot], { opacity: 1, duration: .35, stagger: .08, ease: 'power2.out' }, 1.25);
  tl.progress(0).pause();

  const idle = () => gsap.to(band, {
    opacity: .2, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut'
  });

  return { timeline: tl, idle, meta: { ...meta, data } };
}

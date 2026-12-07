const CSS = `
.s31{
  --s31-bg:#05080d;--s31-cyan:#2ee6ff;--s31-emerald:#45f08f;
  --s31-warm:#ff6a2a;--s31-ink:#f5f9ff;--s31-mute:#7e8b98;
  position:absolute;inset:0;overflow:hidden;container-type:size;
  background:var(--s31-bg);color:var(--s31-ink);
  font-family:var(--font-body),system-ui,sans-serif;
}
.s31::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(70% 55% at 8% 60%,rgba(255,106,42,.12),transparent 65%),
    radial-gradient(60% 60% at 94% 40%,rgba(46,230,255,.12),transparent 65%);
}
.s31-kicker{
  position:absolute;left:7cqw;top:6cqh;z-index:6;
  font:500 7px/1.3 var(--font-mono),monospace;letter-spacing:.22em;
  text-transform:uppercase;color:var(--s31-cyan);
}
.s31-kicker b{color:var(--s31-ink);font-weight:600}
.s31-old,.s31-new{position:absolute;inset:0;overflow:hidden}
.s31-old{background:linear-gradient(105deg,#1c120d 0%,#0c0908 62%,#08090b 100%)}
.s31-new{
  z-index:2;background:linear-gradient(105deg,#06131b 0%,#05080d 58%,#04060a 100%);
  clip-path:inset(0% 0% 0% 46%);
}
.s31-new::after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:
    linear-gradient(rgba(46,230,255,.055) 1px,transparent 1px) 0 0/100% 3.6cqh,
    linear-gradient(90deg,rgba(46,230,255,.04) 1px,transparent 1px) 0 0/4.2cqw 100%;
  mask-image:linear-gradient(90deg,transparent,#000 35%,#000);
}
.s31-panel-head{position:absolute;top:13cqh;left:7cqw;right:7cqw}
.s31-old .s31-panel-head{right:54cqw}
.s31-new .s31-panel-head{left:55cqw}
.s31-machine{
  font:600 9px/1 var(--font-mono),monospace;letter-spacing:.2em;text-transform:uppercase;
}
.s31-old .s31-machine{color:var(--s31-warm)}
.s31-new .s31-machine{color:var(--s31-cyan)}
.s31-period{
  margin-top:1.4cqh;font:400 7px/1.3 var(--font-mono),monospace;
  letter-spacing:.12em;color:var(--s31-mute);
}
.s31-specs{position:absolute;top:26cqh;left:7cqw;right:7cqw;display:grid;gap:3.2cqh}
.s31-old .s31-specs{right:54cqw}
.s31-new .s31-specs{left:55cqw;right:max(9cqw,28px)}
.s31-spec small{
  display:block;font:500 6px/1 var(--font-mono),monospace;letter-spacing:.18em;
  text-transform:uppercase;color:var(--s31-mute);margin-bottom:.8cqh;
}
.s31-spec b{
  display:block;font:700 clamp(14px,1.9cqw,30px)/1 var(--font-display),sans-serif;
  letter-spacing:-.01em;
}
.s31-old .s31-spec b{color:#ffd7c4}
.s31-new .s31-spec b{color:#eafcff}
.s31-spec span{display:block;margin-top:.6cqh;font:400 6.5px/1.3 var(--font-mono),monospace;color:var(--s31-mute)}
.s31-count{
  position:absolute;left:7cqw;bottom:9cqh;
  display:flex;flex-direction:column;gap:1.1cqh;
}
.s31-new .s31-count{left:auto;right:max(9cqw,28px);text-align:right}
.s31-count b{
  display:block;font:800 clamp(21px,3.6cqw,58px)/.85 var(--font-display),sans-serif;
  letter-spacing:-.03em;
}
.s31-old .s31-count b{color:#ffb28b}
.s31-new .s31-count b{color:var(--s31-cyan)}
.s31-count small{
  display:block;margin-top:.4cqh;font:400 6px/1.3 var(--font-mono),monospace;
  letter-spacing:.14em;text-transform:uppercase;color:var(--s31-mute);
}
.s31-count .s31-commits{font:600 8px/1.4 var(--font-mono),monospace;color:var(--s31-ink)}
.s31-count .s31-commits i{font-style:normal;color:var(--s31-mute)}
.s31-seam{position:absolute;inset:0;z-index:4;pointer-events:none}
.s31-seam-line{
  position:absolute;top:0;bottom:0;left:46%;width:1px;
  background:linear-gradient(180deg,transparent,var(--s31-cyan) 16%,var(--s31-emerald) 52%,var(--s31-warm) 88%,transparent);
  opacity:.8;
}
.s31-stamp{
  position:absolute;left:46%;top:50%;transform:translate(-50%,-50%);
  font:800 clamp(54px,8cqw,132px)/.72 var(--font-display),sans-serif;
  letter-spacing:-.08em;
  background:linear-gradient(180deg,var(--s31-warm) 0%,#ffd0b8 38%,var(--s31-cyan) 62%,var(--s31-emerald) 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 0 24px rgba(46,230,255,.22));
}
.s31-stamp small{
  display:block;margin-top:1.2cqh;text-align:center;
  font:500 6px/1 var(--font-mono),monospace;letter-spacing:.32em;
  color:var(--s31-ink);-webkit-text-fill-color:var(--s31-ink);
}
.s31-bottom{
  position:absolute;left:7cqw;right:max(9cqw,28px);bottom:3.4cqh;z-index:6;
  display:flex;align-items:baseline;justify-content:space-between;gap:3cqw;
  font:500 7px/1.3 var(--font-mono),monospace;letter-spacing:.16em;
  text-transform:uppercase;color:var(--s31-mute);
}
.s31-bottom b{font-weight:500;color:var(--s31-ink)}
.s31-bottom span:last-child{text-align:right}
.s31-old .s31-panel-head,.s31-old .s31-specs,.s31-old .s31-count{transition:none}
@media (prefers-reduced-motion:reduce){.s31 *{transition:none!important}}
@container (max-aspect-ratio: 1/1){
  .s31-new{clip-path:inset(46% 0% 0% 0%)}
  .s31-old .s31-panel-head{top:8cqh;right:7cqw}
  .s31-old .s31-specs{top:18cqh;right:7cqw;gap:2.2cqh}
  .s31-new .s31-panel-head{top:53cqh;left:7cqw;right:7cqw}
  .s31-new .s31-specs{top:63cqh;left:7cqw;right:7cqw;gap:2.2cqh}
  .s31-old .s31-spec b{font-size:clamp(13px,4.2cqw,22px)}
  .s31-new .s31-spec b{font-size:clamp(13px,4.2cqw,22px)}
  .s31-count{display:none}
  .s31-new .s31-count{display:block;left:7cqw;right:auto;bottom:6.5cqh;top:auto;text-align:left}
  .s31-new .s31-count b{font-size:clamp(22px,5.5cqw,58px)}
  .s31-new .s31-count .s31-commits{font-size:6.5px}
  .s31-seam-line{left:0;right:0;top:46%;bottom:auto;width:auto;height:1px;
    background:linear-gradient(90deg,transparent,var(--s31-warm) 12%,var(--s31-cyan) 55%,var(--s31-emerald) 88%,transparent)}
  .s31-stamp{left:50%;top:46%;font-size:clamp(54px,15cqw,92px)}
  .s31-stamp small{font-size:5px}
  .s31-bottom{bottom:3cqh;font-size:5.5px;letter-spacing:.1em;gap:1.5cqw}
}
`;

if (!document.getElementById('scene-shift-style')) {
  const st = document.createElement('style');
  st.id = 'scene-shift-style';
  st.textContent = CSS;
  document.head.appendChild(st);
}

export const meta = { key: 'shift', n: '31', title: 'Смена машины' };

export function createScene(root, data) {
  const scene = document.createElement('section');
  scene.className = 'scene s31';
  scene.setAttribute('aria-label', 'Переход: старый ноутбук NITRO PC и новая машина KUKHTIK PC');
  scene.innerHTML = `
    <div class="s31-kicker">Акт II · <b>31</b> · смена машины</div>
    <div class="s31-old">
      <div class="s31-panel-head">
        <div class="s31-machine">NITRO PC</div>
        <div class="s31-period">01.01 — 03.12.2026 · Windows 10 Pro</div>
      </div>
      <div class="s31-specs">
        <div class="s31-spec"><small>процессор</small><b>i5-8300H</b><span>4 ядра · 8 потоков</span></div>
        <div class="s31-spec"><small>графика</small><b>GTX 1050 · 4 ГБ</b><span>ноутбучная</span></div>
        <div class="s31-spec"><small>системный диск</small><b>8,07 ГБ</b><span>свободно</span></div>
      </div>
      <div class="s31-count">
        <div><b>341 634</b><small>сообщений</small></div>
        <div class="s31-commits">1 884 <i>коммита</i></div>
      </div>
    </div>
    <div class="s31-new">
      <div class="s31-panel-head">
        <div class="s31-machine">KUKHTIK PC</div>
        <div class="s31-period">25.05 — 07.12.2026 · Ubuntu 26.04.1 LTS</div>
      </div>
      <div class="s31-specs">
        <div class="s31-spec"><small>процессор</small><b>Ryzen 9 9900X</b><span>12 ядер · 24 потока</span></div>
        <div class="s31-spec"><small>графика</small><b>RTX 5070</b><span>настольная</span></div>
        <div class="s31-spec"><small>контур</small><b>второй</b><span>не замена, продолжение</span></div>
      </div>
      <div class="s31-count">
        <div><b>421 316</b><small>сообщений</small></div>
        <div class="s31-commits">7 402 <i>коммита</i></div>
      </div>
    </div>
    <div class="s31-seam" aria-hidden="true">
      <div class="s31-seam-line"></div>
      <div class="s31-stamp">31<small>не сумма</small></div>
    </div>
    <div class="s31-bottom">
      <span>Год не закончился <b>3 декабря</b></span>
      <span>два контура · <b>07.12.2026</b></span>
    </div>
  `;
  root.replaceChildren(scene);

  const q = (s) => scene.querySelector(s);
  const old = q('.s31-old');
  const fresh = q('.s31-new');
  const oldSpecs = scene.querySelectorAll('.s31-old .s31-spec');
  const newSpecs = scene.querySelectorAll('.s31-new .s31-spec');
  const oldCount = q('.s31-old .s31-count');
  const newCount = q('.s31-new .s31-count');
  const newHead = q('.s31-new .s31-panel-head');
  const stamp = q('.s31-stamp');
  const line = q('.s31-seam-line');
  const bottom = q('.s31-bottom');
  const portrait = root.clientWidth <= root.clientHeight;

  gsap.set(fresh, { clipPath: portrait ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 0% 100%)' });
  gsap.set([newHead, newCount], { opacity: 0 });

  const tl = gsap.timeline({ paused: true });
  tl.from(oldSpecs, { y: 12, opacity: 0, duration: .4, stagger: .06, ease: 'power2.out' }, .05);
  tl.from(oldCount, { y: 10, opacity: 0, duration: .4, ease: 'power2.out' }, .18);
  tl.to(fresh, {
    clipPath: portrait ? 'inset(46% 0% 0% 0%)' : 'inset(0% 0% 0% 46%)',
    duration: .72, ease: 'expo.inOut'
  }, .62);
  tl.from(newSpecs, { y: 16, opacity: 0, duration: .45, stagger: .07, ease: 'power2.out' }, 1.02);
  tl.to(newHead, { opacity: 1, duration: .3, ease: 'power2.out' }, 1.16);
  tl.to(newCount, { opacity: 1, duration: .35, ease: 'power2.out' }, 1.22);
  tl.from(stamp, { scale: 1.32, opacity: 0, duration: .5, ease: 'expo.out' }, 1.08);
  tl.from(bottom, { y: 10, opacity: 0, duration: .4, ease: 'power2.out' }, 1.46);
  tl.to(old, { opacity: .64, duration: .6, ease: 'power2.out' }, 1.18);
  tl.to(line, { opacity: 1, duration: .25 }, 1.0);
  tl.progress(0).pause();

  const idle = () => gsap.to(line, {
    opacity: .42, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
  });

  return { timeline: tl, idle, meta: { ...meta, data } };
}

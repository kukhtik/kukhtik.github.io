(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const calm = params.has('calm') || params.has('static');
  if (calm) document.documentElement.classList.add('calm');
  const DUR = 4200;
  const phone = document.getElementById('phone');
  const scene = document.getElementById('scene');
  const playBtn = document.getElementById('play');
  const replayBtn = document.getElementById('replay');
  const progress = document.getElementById('progress');
  const timecode = document.getElementById('timecode');
  const phase = document.getElementById('scene-phase');
  let p = 0, playing = false, base = 0, started = 0, raf = 0;

  const clamp = (x, a=0, b=1) => Math.min(b, Math.max(a, x));
  const ease = x => 1 - Math.pow(1 - clamp(x), 3);

  function seg(t, a, b) { return clamp((t - a) / (b - a)); }

  function render(t) {
    p = clamp(t);
    const gap = 42 * ease(seg(p, .22, .62));
    const rule = 100 * ease(seg(p, .16, .54));
    const cap = ease(seg(p, .34, .64));
    const num = ease(seg(p, .58, .9));
    document.documentElement.style.setProperty('--gap', gap.toFixed(2));
    document.documentElement.style.setProperty('--w', rule.toFixed(2));
    document.documentElement.style.setProperty('--cap', cap.toFixed(3));
    document.documentElement.style.setProperty('--num', num.toFixed(3));
    progress.value = String(p);
    timecode.textContent = `${(p * DUR / 1000).toFixed(1).padStart(4, '0')} / ${(DUR / 1000).toFixed(1)}`;
    phase.textContent = p < .34 ? '01 / 03' : p < .67 ? '02 / 03' : '03 / 03';
    window.__trailer = {p, playing, gap, rule, cap, num, static: calm};
  }

  function fit() {
    const box = document.querySelector('.phone-wrap').getBoundingClientRect();
    const s = Math.max(.1, Math.min((box.width - 26) / 1080, (box.height - 18) / 1920));
    phone.style.setProperty('--s', String(s));
    window.__trailerFit = {s, box: [Math.round(box.width), Math.round(box.height)]};
  }

  function tick(now) {
    if (!playing) return;
    const elapsed = now - started;
    const t = base + elapsed / DUR;
    render(t);
    if (t >= 1) { playing = false; base = 1; playBtn.textContent = '▶'; playBtn.setAttribute('aria-pressed', 'false'); return; }
    raf = requestAnimationFrame(tick);
  }

  function toggle() {
    if (playing) {
      playing = false; base = p; cancelAnimationFrame(raf);
      playBtn.textContent = '▶'; playBtn.setAttribute('aria-pressed', 'false');
      window.__trailer.playing = false;
      return;
    }
    if (p >= 1) { p = 0; base = 0; }
    else base = p;
    playing = true; started = performance.now();
    playBtn.textContent = '❚❚'; playBtn.setAttribute('aria-pressed', 'true');
    raf = requestAnimationFrame(tick);
  }

  playBtn.addEventListener('click', toggle);
  replayBtn.addEventListener('click', () => {
    playing = false; cancelAnimationFrame(raf); base = 0; render(0);
    playBtn.textContent = '▶'; playBtn.setAttribute('aria-pressed', 'false');
  });
  progress.addEventListener('input', () => {
    playing = false; cancelAnimationFrame(raf);
    base = Number(progress.value); render(base);
    playBtn.textContent = '▶'; playBtn.setAttribute('aria-pressed', 'false');
  });
  addEventListener('keydown', e => {
    if (e.target === progress) return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    if (e.key === 'r' || e.key === 'R') { playing = false; cancelAnimationFrame(raf); base = 0; render(0); }
  });
  addEventListener('resize', fit);
  if (document.fonts?.ready) document.fonts.ready.then(fit);
  fit();
  const frozen = calm || params.has('static');
  const q = params.get('t');
  if (frozen) render(1);
  else if (q !== null) render(clamp(Number(q) || 0));
  else render(0);
})();

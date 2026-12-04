(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const calm = params.has('calm');
  const STATIC = params.has('static') || calm;
  if (calm) document.documentElement.classList.add('calm');
  const DUR = 3800;
  const phone = document.getElementById('phone');
  const scenes = [...document.querySelectorAll('.scene')];
  const counter = document.getElementById('counter');
  const label = document.getElementById('scene-label');
  const playBtn = document.getElementById('play');
  const progress = [...document.querySelectorAll('#progress i')];
  let i = 0, playing = false, timer = null;

  function fit() {
    const box = document.querySelector('.viewport').getBoundingClientRect();
    const s = Math.max(.12, Math.min((box.width - 28) / 1080, (box.height - 20) / 1920));
    phone.style.setProperty('--s', String(s));
    window.__cutFit = {s, box:[Math.round(box.width), Math.round(box.height)]};
  }

  function paint() {
    scenes.forEach((s, x) => {
      s.classList.toggle('on', x === i);
      s.classList.toggle('before', x < i);
    });
    progress.forEach((p, x) => p.classList.toggle('on', x <= i));
    counter.textContent = `${String(i+1).padStart(2,'0')} / 30`;
    label.textContent = scenes[i].querySelector('.scene-top span:last-child')?.textContent || '';
    window.__cut = {i, playing, static:STATIC};
  }

  function schedule() {
    clearTimeout(timer); if (!playing) return;
    timer = setTimeout(() => {
      if (!playing) return;
      if (i < scenes.length - 1) { i++; paint(); schedule(); }
      else { playing = false; playBtn.textContent = '▶'; playBtn.setAttribute('aria-pressed','false'); }
    }, DUR);
  }

  function show(n, user) {
    i = Math.max(0, Math.min(scenes.length - 1, n));
    if (user) { playing = false; clearTimeout(timer); playBtn.textContent = '▶'; playBtn.setAttribute('aria-pressed','false'); }
    paint();
    if (!STATIC && !user) { playing = true; playBtn.textContent = '❚❚'; playBtn.setAttribute('aria-pressed','true'); schedule(); }
  }

  function play() {
    if (i === scenes.length - 1) i = 0;
    playing = true; playBtn.textContent = '❚❚'; playBtn.setAttribute('aria-pressed','true');
    paint(); schedule();
  }

  playBtn.addEventListener('click', () => playing ? (playing=false, clearTimeout(timer), playBtn.textContent='▶', playBtn.setAttribute('aria-pressed','false')) : play());
  document.getElementById('next').addEventListener('click', () => show(i + 1, true));
  document.getElementById('prev').addEventListener('click', () => show(i - 1, true));
  addEventListener('keydown', e => {
    if (['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)) { e.preventDefault(); show(i + 1, true); }
    if (['ArrowUp','ArrowLeft','PageUp'].includes(e.key)) { e.preventDefault(); show(i - 1, true); }
    if (e.key === 'Home') { e.preventDefault(); show(0, true); }
    if (e.key === 'End') { e.preventDefault(); show(scenes.length - 1, true); }
    if (e.key === 'r' || e.key === 'R') { playing=false; clearTimeout(timer); show(0, true); }
  });
  addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > 50) show(i + (e.deltaY > 0 ? 1 : -1), true);
  }, { passive:true });
  let sy = 0, down = false;
  phone.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; down = true; sy = e.clientY; });
  phone.addEventListener('pointerup', e => {
    if (!down) return; down = false;
    const dy = e.clientY - sy;
    if (Math.abs(dy) > 45) show(i + (dy < 0 ? 1 : -1), true);
  });
  addEventListener('resize', fit);
  if (document.fonts?.ready) document.fonts.ready.then(fit);
  fit(); paint();
  const q = params.get('scene');
  if (STATIC) show(q !== null ? Number(q) : 0, true);
  else show(0, false);
  window.__cut = {scenes: scenes.length, static:STATIC};
})();

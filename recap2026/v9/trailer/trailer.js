(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const STATIC = params.has('static') || params.has('shot');
  if (STATIC) document.documentElement.classList.add('static');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const scenes = $$('.scene');
  const rail = $('#rail');
  const chapter = $('#chapter');
  const chapterName = $('#chapter-name');
  const fmt = (n, dec) => Number(n).toLocaleString('ru-RU', dec ? {minimumFractionDigits:dec, maximumFractionDigits:dec} : undefined).replace(/\u00a0/g, ' ');
  let active = 0;

  scenes.forEach(s=>s.insertAdjacentHTML('afterbegin','<div class="aura" aria-hidden="true"><i></i><i></i></div>'));
  rail.innerHTML = scenes.map((s,i)=>`<button type="button" data-go="${i}" aria-label="Экран ${i+1}: ${s.dataset.chapter}"><b>${String(i+1).padStart(2,'0')}</b></button>`).join('');

  function countUp(el) {
    if (!el || el.dataset.done) return;
    el.dataset.done = '1';
    const to = Number(el.dataset.to), dec = Number(el.dataset.dec || 0);
    if (!Number.isFinite(to)) return;
    if (STATIC) { el.textContent = fmt(to, dec); return; }
    const t0 = performance.now(), dur = 850;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(dec ? Number((to*e).toFixed(dec)) : Math.round(to*e), dec);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(to, dec);
    };
    requestAnimationFrame(tick);
  }

  function setActive(i) {
    active = i;
    scenes.forEach((s,j)=>s.classList.toggle('active',i===j));
    $$('.rail button').forEach((b,j)=>b.classList.toggle('on',i===j));
    chapter.textContent = `${String(i+1).padStart(2,'0')} / 06`;
    chapterName.textContent = scenes[i].dataset.chapter;
    scenes[i].querySelectorAll('.count').forEach(countUp);
    window.__teaser = {i, static:STATIC};
  }

  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting && e.intersectionRatio > .55) {
        const i = scenes.indexOf(e.target);
        if (i >= 0) setActive(i);
      }
    });
  }, {threshold:[.55,.7]});
  scenes.forEach(s=>io.observe(s));
  setActive(0);

  $$('.rail button').forEach(b=>b.addEventListener('click',()=>scenes[Number(b.dataset.go)].scrollIntoView({behavior:STATIC?'auto':'smooth'})));

  const quiz = $('#quiz');
  if (quiz) quiz.querySelectorAll('.choice-btn').forEach(b=>b.addEventListener('click',()=>{
    const ok = b.dataset.option === 'Октябрь';
    quiz.querySelectorAll('.choice-btn').forEach(x=>x.classList.remove('right','wrong'));
    b.classList.add(ok?'right':'wrong');
    $('#answer').innerHTML = ok ? '<b>Октябрь.</b> 429 коммитов. VETKA, NPT и агентский контур сошлись в одной точке.' : 'Почти. Рекорд — <b>Октябрь</b>, 429 коммитов.';
  }));

  addEventListener('keydown', e=>{
    if (e.key==='ArrowDown'||e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault(); const n=Math.min(5,active+1); if(n!==active) scenes[n].scrollIntoView({behavior:STATIC?'auto':'smooth'});}
    if (e.key==='ArrowUp'||e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault(); const n=Math.max(0,active-1); if(n!==active) scenes[n].scrollIntoView({behavior:STATIC?'auto':'smooth'});}
    if (e.key==='Home'){e.preventDefault(); scenes[0].scrollIntoView({behavior:'auto'});}
    if (e.key==='End'){e.preventDefault(); scenes[5].scrollIntoView({behavior:'auto'});}
  });
  addEventListener('scroll',()=>{if(scrollY>30) $('#scroll-hint').style.opacity='0';},{passive:true});
  const n=Number(params.get('shot'));
  if (Number.isFinite(n) && n>0) requestAnimationFrame(()=>scenes[Math.min(5,n-1)]?.scrollIntoView({behavior:'auto'}));
})();

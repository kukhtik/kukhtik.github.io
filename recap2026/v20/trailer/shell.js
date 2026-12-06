import { createScene as ratio } from './scenes/01_ratio.js';
import { createScene as logzoom } from './scenes/02_logzoom.js';
import { createScene as week } from './scenes/03_week.js';
import { createScene as cache } from './scenes/04_cache.js';

const stage = document.getElementById('stage');
const ticks = [...document.querySelectorAll('#ticks span')];
const hint = document.getElementById('hint');
const q = new URLSearchParams(location.search);
const STATIC = q.has('static');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const modules = [ratio, logzoom, week, cache];
const keys = ['ratio', 'logzoom', 'week', 'cache'];
let facts = null;
let i = 0;
let tl = null;
let idleTween = null;
let busy = false;

const COVER = `<div class="cover"><div class="cover-in"><div class="cover-top"><span>итоги <b>2026</b></span><span>vertical slice / 4 scenes</span></div><div><div class="cover-year">20<i>2</i>6</div><div class="cover-line"></div><div class="cover-copy">Четыре факта.<br><em>Четыре разные конструкции.</em></div></div><div class="cover-bottom"><span>машина · агенты · <b>один год</b></span><span>01 — 04</span></div></div></div>`;
const OUTRO = `<div class="outro"><div class="outro-in"><div class="outro-kicker mono">конец среза · не конец года</div><div class="outro-big">1<i>:</i>32</div><div class="outro-sub">сообщений на одно твоё</div><div class="outro-list"><div class="outro-row"><span>твои сообщения</span><b>340</b></div><div class="outro-row"><span>ответы машины</span><b>10 959</b></div><div class="outro-row"><span>самый длинный / самый короткий</span><b class="hot">140 203 / 6</b></div><div class="outro-row"><span>суббота + воскресенье</span><b class="hot">0</b></div><div class="outro-row"><span>кэш / новый ввод</span><b>18,6×</b></div></div><div class="outro-foot"><span>снимок <b>03.12.2026</b></span><span>четыре факта · четыре сцены</span></div></div></div>`;

function paintTicks(){
  ticks.forEach((t,k)=>t.classList.toggle('on', i===0 ? false : (i===5 ? true : k===i-1)));
}
function enter(){
  stage.style.opacity = '1';
}
function show(n){
  i = Math.max(0, Math.min(5, n));
  busy = true;
  if (idleTween) { idleTween.kill(); idleTween = null; }
  if (tl) { tl.kill(); tl = null; }
  stage.replaceChildren();
  hint.style.display = i === 0 ? '' : 'none';
  if (i === 0) {
    stage.innerHTML = COVER;
    if (!reduced) {
      const c = stage.querySelector('.cover-in');
      gsap.from(c.querySelector('.cover-year'), {y:36, opacity:0, duration:.8, ease:'expo.out'});
      gsap.from(c.querySelectorAll('.cover-copy,.cover-top,.cover-bottom,.cover-line'), {y:14, opacity:0, stagger:.08, duration:.5, delay:.12, ease:'power2.out'});
    }
  } else if (i === 5) {
    stage.innerHTML = OUTRO;
    if (!reduced) {
      const o = stage.querySelector('.outro-in');
      gsap.from(o.querySelector('.outro-big'), {scale:1.35, opacity:0, duration:.7, ease:'expo.out'});
      gsap.from(o.querySelectorAll('.outro-row'), {x:-18, opacity:0, stagger:.06, duration:.4, delay:.15, ease:'power2.out'});
    }
  } else {
    const key = keys[i-1];
    stage.dataset.scene = key;
    const sc = modules[i-1](stage, facts.scenes[key]);
    tl = sc.timeline;
    tl.progress(STATIC || reduced ? 1 : 0).pause();
    if (!STATIC && !reduced) {
      if (sc.idle) tl.eventCallback('onComplete', ()=>{ idleTween = sc.idle(); });
      tl.play(0);
    }
  }
  paintTicks();
  window.__v20 = {i, total:6, facts:4, key: i>=1&&i<=4?keys[i-1]:null, playing: !STATIC && !reduced, static: STATIC, duration: tl?tl.duration():0, progress: tl?tl.progress():0, seek: (v)=>{ if(tl) tl.progress(v); }};
  setTimeout(()=>{busy=false}, 80);
}
function next(){ if (i < 5) show(i+1); else show(0); }
function prev(){ if (i > 0) show(i-1); }

let sy=0, sx=0, down=false, moved=false, lastWheel=0;
addEventListener('pointerdown', e=>{ if (e.target.closest('#ticks')) return; down=true; moved=false; sy=e.clientY; sx=e.clientX; });
addEventListener('pointermove', e=>{ if(down && (Math.abs(e.clientY-sy)>10 || Math.abs(e.clientX-sx)>10)) moved=true; });
addEventListener('pointerup', e=>{
  if (!down) return; down=false;
  if (moved) { if (e.clientY-sy < -42) next(); else if (e.clientY-sy > 42) prev(); return; }
  if (e.target.closest('#ticks')) return;
  if (e.clientX < innerWidth*.22 && i>0) prev(); else next();
});
addEventListener('wheel', e=>{
  const now=Date.now(); if (now-lastWheel<520 || Math.abs(e.deltaY)<18) return; lastWheel=now;
  e.preventDefault(); if (e.deltaY>0) next(); else prev();
}, {passive:false});
addEventListener('keydown', e=>{
  if (['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowUp','ArrowLeft','PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
  if (e.key==='Home') { e.preventDefault(); show(0); }
  if (e.key==='End') { e.preventDefault(); show(5); }
});
addEventListener('resize', ()=>{ if (i>=1 && i<=4 && tl && (STATIC||reduced)) tl.progress(1); });

fetch('data/facts.json').then(r=>r.json()).then(d=>{
  facts=d;
  const s=q.get('scene');
  show(STATIC && s!==null ? Math.max(0,Math.min(5,Number(s))) : 0);
}).catch(err=>{ console.error(err); stage.textContent='данные недоступны'; });

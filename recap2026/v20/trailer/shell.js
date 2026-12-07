import { createScene as ratio } from './scenes/01_ratio.js';
import { createScene as logzoom } from './scenes/02_logzoom.js';
import { createScene as week } from './scenes/03_week.js';
import { createScene as cache } from './scenes/04_cache.js';
import { createScene as clock } from './scenes/05_clock.js';
import { createScene as tools } from './scenes/06_tools.js';
import { createScene as collapse } from './scenes/07_collapse.js';
import { createScene as hardware } from './scenes/08_hardware.js';
import { createScene as repos } from './scenes/09_repos.js';
import { createScene as profiles } from './scenes/10_profiles.js';
import { createScene as projects } from './scenes/11_projects.js';
import { createScene as messages } from './scenes/12_messages.js';
import { createScene as commits } from './scenes/13_commits.js';
import { createScene as languages } from './scenes/14_languages.js';
import { createScene as files } from './scenes/15_files.js';
import { createScene as media } from './scenes/16_media.js';
import { createScene as visits } from './scenes/17_visits.js';
import { createScene as domains } from './scenes/18_domains.js';
import { createScene as models } from './scenes/19_models.js';
import { createScene as tokens } from './scenes/20_tokens.js';
import { createScene as api } from './scenes/21_api.js';
import { createScene as session } from './scenes/22_session.js';
import { createScene as peakday } from './scenes/23_peakday.js';
import { createScene as chars } from './scenes/24_chars.js';
import { createScene as skills } from './scenes/25_skills.js';
import { createScene as crashes } from './scenes/26_crashes.js';
import { createScene as apps } from './scenes/27_apps.js';
import { createScene as search } from './scenes/28_search.js';
import { createScene as future } from './scenes/29_future.js';
import { createScene as final } from './scenes/30_final.js';
import { createScene as shift } from './scenes/31_shift.js';
import { createScene as night } from './scenes/32_night.js';
import { createScene as city } from './scenes/33_city.js';
import { createScene as fleet } from './scenes/34_fleet.js';
import { createScene as tools2 } from './scenes/35_tools2.js';
import { createScene as models2 } from './scenes/36_models2.js';
import { createScene as tokens2 } from './scenes/37_tokens2.js';
import { createScene as skills2 } from './scenes/38_skills2.js';
import { createScene as github } from './scenes/39_github.js';
import { createScene as profiles2 } from './scenes/40_profiles2.js';
import { createScene as steps } from './scenes/41_steps.js';
import { createScene as headroom } from './scenes/42_headroom.js';

const stage = document.getElementById('stage');
const tickRoot = document.getElementById('ticks');
const hint = document.getElementById('hint');
const q = new URLSearchParams(location.search);
const STATIC = q.has('static');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const modules = [ratio, logzoom, week, cache, clock, tools, collapse, hardware, repos, profiles, projects, messages, commits, languages, files, media, visits, domains, models, tokens, api, session, peakday, chars, skills, crashes, apps, search, future, final, shift, night, city, fleet, tools2, models2, tokens2, skills2, github, profiles2, steps, headroom];
const keys = ['ratio', 'logzoom', 'week', 'cache', 'clock', 'tools', 'collapse', 'hardware', 'repos', 'profiles', 'projects', 'messages', 'commits', 'languages', 'files', 'media', 'visits', 'domains', 'models', 'tokens', 'api', 'session', 'peakday', 'chars', 'skills', 'crashes', 'apps', 'search', 'future', 'final', 'shift', 'night', 'city', 'fleet', 'tools2', 'models2', 'tokens2', 'skills2', 'github', 'profiles2', 'steps', 'headroom'];
const N = modules.length;
tickRoot.innerHTML = '<span></span>'.repeat(N);
const ticks = [...tickRoot.querySelectorAll('span')];
let facts = null;
let i = 0;
let tl = null;
let idleTween = null;
let busy = false;

const COVER = `<div class="cover"><div class="cover-in"><div class="cover-top"><span>итоги <b>2026</b></span><span>ИТОГИ ГОДА / ${N} СЦЕН</span></div><div><div class="cover-year">20<i>2</i>6</div><div class="cover-line"></div><div class="cover-copy">${N} фактов.<br><em>${N} разных конструкций.</em></div></div><div class="cover-bottom"><span>машина · агенты · <b>один год</b></span><span>01 — ${String(N).padStart(2,'0')}</span></div></div></div>`;
const OUTRO = `<div class="outro"><div class="outro-in"><div class="outro-kicker mono">ИТОГИ 2026 · ДВА КОНТУРА</div><div class="outro-big">1<i>:</i>32</div><div class="outro-sub">сообщений на одно твоё · первый контур</div><div class="outro-list"><div class="outro-row"><span>твои сообщения</span><b>340</b></div><div class="outro-row"><span>ответы машины</span><b>10 959</b></div><div class="outro-row"><span>самый длинный / самый короткий</span><b class="hot">140 203 / 6</b></div><div class="outro-row"><span>суббота + воскресенье</span><b class="hot">0</b></div><div class="outro-row"><span>кэш / новый ввод</span><b>18,6×</b></div><div class="outro-row"><span>второй контур · сообщений</span><b class="hot">421 316</b></div><div class="outro-row"><span>второй контур · коммитов</span><b class="hot">7 402</b></div></div><div class="outro-foot"><span>снимок <b>03.12 / 07.12.2026</b></span><span>${N} фактов · ${N} сцен</span></div></div></div>`;

function paintTicks(){
  ticks.forEach((t,k)=>t.classList.toggle('on', i===0 ? false : (i===N+1 ? true : k===i-1)));
}
function enter(){
  stage.style.opacity = '1';
}
function show(n){
  i = Math.max(0, Math.min(N+1, n));
  busy = true;
  if (idleTween) { idleTween.kill(); idleTween = null; }
  if (tl) { tl.kill(); tl = null; }
  stage.replaceChildren();
  hint.style.display = i === 0 ? '' : 'none';
  if (i === 0) {
    stage.innerHTML = COVER;
    if (!reduced && !STATIC) {
      const c = stage.querySelector('.cover-in');
      gsap.from(c.querySelector('.cover-year'), {y:36, opacity:0, duration:.8, ease:'expo.out'});
      gsap.from(c.querySelectorAll('.cover-copy,.cover-top,.cover-bottom,.cover-line'), {y:14, opacity:0, stagger:.08, duration:.5, delay:.12, ease:'power2.out'});
    }
  } else if (i === N+1) {
    stage.innerHTML = OUTRO;
    if (!reduced && !STATIC) {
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
  window.__v20 = {i, total:N+2, facts:N, key: i>=1&&i<=N?keys[i-1]:null, playing: !STATIC && !reduced, static: STATIC, duration: tl?tl.duration():0, progress: tl?tl.progress():0, seek: (v)=>{ if(tl) tl.progress(v); }};
  setTimeout(()=>{busy=false}, 80);
}
function next(){ if (i < N+1) show(i+1); else show(0); }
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
  if (e.key==='End') { e.preventDefault(); show(N+1); }
});
addEventListener('resize', ()=>{ if (i>=1 && i<=N && tl && (STATIC||reduced)) tl.progress(1); });

Promise.all([
  fetch('data/facts.json').then(r=>r.json()),
  fetch('data/act2.json').then(r=>r.json())
]).then(([act1, act2])=>{
  facts={...act1, scenes:{...act1.scenes, ...act2.scenes}};
  const s=q.get('scene');
  show(STATIC && s!==null ? Math.max(0,Math.min(N+1,Number(s))) : 0);
}).catch(err=>{ console.error(err); stage.textContent='данные недоступны'; });

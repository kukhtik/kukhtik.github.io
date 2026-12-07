import { createScene as ratio, meta as m1 } from '../trailer/scenes/01_ratio.js';
import { createScene as logzoom, meta as m2 } from '../trailer/scenes/02_logzoom.js';
import { createScene as week, meta as m3 } from '../trailer/scenes/03_week.js';
import { createScene as cache, meta as m4 } from '../trailer/scenes/04_cache.js';
import { createScene as clock } from '../trailer/scenes/05_clock.js';
import { createScene as tools } from '../trailer/scenes/06_tools.js';
import { createScene as collapse } from '../trailer/scenes/07_collapse.js';
import { createScene as hardware } from '../trailer/scenes/08_hardware.js';
import { createScene as repos } from '../trailer/scenes/09_repos.js';
import { createScene as profiles } from '../trailer/scenes/10_profiles.js';
import { createScene as projects } from '../trailer/scenes/11_projects.js';
import { createScene as messages } from '../trailer/scenes/12_messages.js';
import { createScene as commits } from '../trailer/scenes/13_commits.js';
import { createScene as languages } from '../trailer/scenes/14_languages.js';
import { createScene as files } from '../trailer/scenes/15_files.js';
import { createScene as media } from '../trailer/scenes/16_media.js';
import { createScene as visits } from '../trailer/scenes/17_visits.js';
import { createScene as domains } from '../trailer/scenes/18_domains.js';
import { createScene as models } from '../trailer/scenes/19_models.js';
import { createScene as tokens } from '../trailer/scenes/20_tokens.js';
import { createScene as api } from '../trailer/scenes/21_api.js';
import { createScene as session } from '../trailer/scenes/22_session.js';
import { createScene as peakday } from '../trailer/scenes/23_peakday.js';
import { createScene as chars } from '../trailer/scenes/24_chars.js';
import { createScene as skills } from '../trailer/scenes/25_skills.js';
import { createScene as crashes } from '../trailer/scenes/26_crashes.js';
import { createScene as apps } from '../trailer/scenes/27_apps.js';
import { createScene as search } from '../trailer/scenes/28_search.js';
import { createScene as future } from '../trailer/scenes/29_future.js';
import { createScene as final } from '../trailer/scenes/30_final.js';
import { createScene as shift } from '../trailer/scenes/31_shift.js';
import { createScene as night } from '../trailer/scenes/32_night.js';
import { createScene as city } from '../trailer/scenes/33_city.js';
import { createScene as fleet } from '../trailer/scenes/34_fleet.js';
import { createScene as tools2 } from '../trailer/scenes/35_tools2.js';
import { createScene as models2 } from '../trailer/scenes/36_models2.js';
import { createScene as tokens2 } from '../trailer/scenes/37_tokens2.js';
import { createScene as skills2 } from '../trailer/scenes/38_skills2.js';
import { createScene as github } from '../trailer/scenes/39_github.js';
import { createScene as profiles2 } from '../trailer/scenes/40_profiles2.js';
import { createScene as steps } from '../trailer/scenes/41_steps.js';
import { createScene as headroom } from '../trailer/scenes/42_headroom.js';

const mods = {ratio, logzoom, week, cache, clock, tools, collapse, hardware, repos, profiles, projects, messages, commits, languages, files, media, visits, domains, models, tokens, api, session, peakday, chars, skills, crashes, apps, search, future, final, shift, night, city, fleet, tools2, models2, tokens2, skills2, github, profiles2, steps, headroom};
const metas = [m1, m2, m3, m4];
const keys = ['ratio','logzoom','week','cache','clock','tools','collapse','hardware','repos','profiles','projects','messages','commits','languages','files','media','visits','domains','models','tokens','api','session','peakday','chars','skills','crashes','apps','search','future','final','shift','night','city','fleet','tools2','models2','tokens2','skills2','github','profiles2','steps','headroom'];
const $ = s => document.querySelector(s);
const rail = $('#rail'), frame = $('#frame'), scrub = $('#scrub'), playBtn = $('#play'), time = $('#time');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let facts, active = 'ratio', tl = null, playing = false;

function fit(){
  if (!tl) return;
  const d = tl.duration() || 1;
  const p = Math.max(0, Math.min(1, tl.progress()));
  scrub.value = String(Math.round(p*1000));
  time.textContent = `${tl.time().toFixed(2)} / ${d.toFixed(2)}`;
}
function state(){
  window.__site = {key:active, progress: tl?tl.progress():0, duration: tl?tl.duration():0, playing, silent: document.body.classList.contains('silent')};
}
function paint(){
  document.querySelectorAll('.scene-btn').forEach(b=>b.classList.toggle('on', b.dataset.key===active));
  const d = facts.scenes[active], idx = keys.indexOf(active)+1;
  $('#pos').textContent = String(idx).padStart(2,'0');
  $('#total').textContent = String(keys.length);
  $('#i-tag').textContent = `${d.n} · ${d.tag.toLowerCase()}`;
  $('#i-title').textContent = d.title;
  $('#i-lead').textContent = d.lead;
  $('#i-source').textContent = d.source;
  $('#i-construction').textContent = d.construction;
  $('#i-beats').innerHTML = d.beats.map(x=>`<li>${x}</li>`).join('');
  $('#kind').textContent = `${d.tag.toLowerCase()} · ${idx}/${keys.length}`;
  $('#count').textContent = `${String(keys.length).padStart(2,'0')} / ${String(keys.length).padStart(2,'0')}`;
  state();
}
function select(key, autoplay=true){
  active = key;
  if (tl) tl.kill();
  frame.replaceChildren();
  const d = facts.scenes[key];
  const sc = mods[key](frame, d);
  tl = sc.timeline;
  tl.eventCallback('onUpdate', ()=>{fit();state();});
  tl.eventCallback('onComplete', ()=>{playing=false;playBtn.textContent='▶';state();});
  tl.pause(0);
  playing = false;
  playBtn.textContent='▶';
  if (reduced) tl.progress(1); else if (autoplay) { tl.play(0); playing=true; playBtn.textContent='Ⅱ'; }
  paint(); fit();
}
function buildRail(){
  const buttons = keys.map((k,i)=>{
    const d=facts.scenes[k];
    return `<button class="scene-btn" data-key="${k}" type="button"><span class="n">${String(i+1).padStart(2,'0')}</span><span><span class="t">${d.title}</span><span class="v">${d.tag.toLowerCase()}</span></span></button>`;
  });
  const split = buttons.length > 30 ? 30 : buttons.length;
  rail.innerHTML = [
    ...buttons.slice(0, split),
    `<div class="rail-act" role="presentation"><span>Акт II</span><b>Второй контур</b></div>`,
    ...buttons.slice(split)
  ].join('');
  rail.querySelectorAll('.scene-btn').forEach(b=>b.addEventListener('click',()=>select(b.dataset.key,true)));
}
playBtn.addEventListener('click',()=>{
  if (!tl) return;
  if (tl.progress()>=1) tl.progress(0);
  if (tl.paused()) { tl.play(); playing=true; playBtn.textContent='Ⅱ'; }
  else { tl.pause(); playing=false; playBtn.textContent='▶'; }
  state();
});
scrub.addEventListener('input',()=>{
  if (!tl) return;
  tl.pause(); playing=false; playBtn.textContent='▶';
  tl.progress(Number(scrub.value)/1000); fit(); state();
});
$('#silent').addEventListener('click',e=>{
  const on=document.body.classList.toggle('silent');
  e.currentTarget.setAttribute('aria-pressed', String(on));
  state();
});
addEventListener('keydown',e=>{
  if (e.key===' ' && !e.target.closest('input,button')) { e.preventDefault(); playBtn.click(); }
});
Promise.all([
  fetch('../trailer/data/facts.json').then(r=>r.json()),
  fetch('../trailer/data/act2.json').then(r=>r.json())
]).then(([act1, act2])=>{
  facts={...act1, scenes:{...act1.scenes, ...act2.scenes}};
  buildRail(); select('ratio', true);
}).catch(err=>{ console.error(err); frame.textContent='данные недоступны'; });

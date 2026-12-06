import { createScene as ratio, meta as m1 } from '../trailer/scenes/01_ratio.js';
import { createScene as logzoom, meta as m2 } from '../trailer/scenes/02_logzoom.js';
import { createScene as week, meta as m3 } from '../trailer/scenes/03_week.js';
import { createScene as cache, meta as m4 } from '../trailer/scenes/04_cache.js';

const mods = {ratio, logzoom, week, cache};
const metas = [m1, m2, m3, m4];
const $ = s => document.querySelector(s);
const rail = $('#rail'), frame = $('#frame'), scrub = $('#scrub'), playBtn = $('#play'), time = $('#time');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let facts, keys = ['ratio','logzoom','week','cache'], active = 'ratio', tl = null, playing = false;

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
  $('#i-tag').textContent = `${d.n} · ${d.tag.toLowerCase()}`;
  $('#i-title').textContent = d.title;
  $('#i-lead').textContent = d.lead;
  $('#i-source').textContent = d.source;
  $('#i-construction').textContent = d.construction;
  $('#i-beats').innerHTML = d.beats.map(x=>`<li>${x}</li>`).join('');
  $('#kind').textContent = `${d.tag.toLowerCase()} · ${idx}/4`;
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
  rail.innerHTML = keys.map((k,i)=>{
    const d=facts.scenes[k];
    return `<button class="scene-btn" data-key="${k}" type="button"><span class="n">0${i+1}</span><span><span class="t">${d.title}</span><span class="v">${d.tag.toLowerCase()}</span></span></button>`;
  }).join('');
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
fetch('../trailer/data/facts.json').then(r=>r.json()).then(d=>{
  facts=d; buildRail(); select('ratio', true);
}).catch(err=>{ console.error(err); frame.textContent='данные недоступны'; });

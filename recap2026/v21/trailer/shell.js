import { createScene as p01 } from './scenes/01_signal.js';
import { createScene as p02 } from './scenes/02_queue.js';
import { createScene as p03 } from './scenes/03_slot.js';
import { createScene as p04 } from './scenes/04_call.js';
import { createScene as p05 } from './scenes/05_memory.js';
import { createScene as p06 } from './scenes/06_limit.js';
import { createScene as p07 } from './scenes/07_handoff.js';
import { createScene as p08 } from './scenes/08_boot.js';
import { createScene as p09 } from './scenes/09_swarm.js';
import { createScene as p10 } from './scenes/10_sessions.js';
import { createScene as p11 } from './scenes/11_mcp.js';
import { createScene as p12 } from './scenes/12_library.js';
import { createScene as p13 } from './scenes/13_commits.js';
import { createScene as p14 } from './scenes/14_models.js';
import { createScene as p15 } from './scenes/15_tokens.js';
import { createScene as p16 } from './scenes/16_cache.js';
import { createScene as p17 } from './scenes/17_codex.js';
import { createScene as p18 } from './scenes/18_ollama.js';
import { createScene as p19 } from './scenes/19_github.js';
import { createScene as p20 } from './scenes/20_peak.js';
import { createScene as p21 } from './scenes/21_night.js';
import { createScene as p22 } from './scenes/22_media.js';
import { createScene as p23 } from './scenes/23_web.js';
import { createScene as p24 } from './scenes/24_files.js';
import { createScene as p25 } from './scenes/25_output.js';
import { createScene as p26 } from './scenes/26_input.js';
import { createScene as p27 } from './scenes/27_modelcalls.js';
import { createScene as p28 } from './scenes/28_days.js';
import { createScene as p29 } from './scenes/29_crashes.js';
import { createScene as p30 } from './scenes/30_cost.js';
import { createScene as p31 } from './scenes/31_rhythm.js';
import { createScene as p32 } from './scenes/32_unchanged.js';
import { createScene as p33 } from './scenes/33_questions.js';
import { createScene as p34 } from './scenes/34_2027.js';
import { createScene as p35 } from './scenes/35_silence.js';
import { createScene as p36 } from './scenes/36_light.js';
import { createScene as p37 } from './scenes/37_contact.js';
import { createScene as p38 } from './scenes/38_difference.js';
import { createScene as p39 } from './scenes/39_sum.js';
import { createScene as p40 } from './scenes/40_notsum.js';
import { createScene as p41 } from './scenes/41_witness.js';
import { createScene as p42 } from './scenes/42_final.js';
import { createScene as p43 } from './scenes/43_cursor.js';
import { createScene as p44 } from './scenes/44_trace.js';
import { createScene as p45 } from './scenes/45_exit.js';
import { createScene as p46 } from './scenes/46_end.js';

const stage = document.getElementById('stage');
const tickRoot = document.getElementById('ticks');
const hint = document.getElementById('hint');
const q = new URLSearchParams(location.search);
const STATIC = q.has('static');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const modules = [p01, p02, p03, p04, p05, p06, p07, p08, p09, p10, p11, p12, p13, p14, p15, p16, p17, p18, p19, p20, p21, p22, p23, p24, p25, p26, p27, p28, p29, p30, p31, p32, p33, p34, p35, p36, p37, p38, p39, p40, p41, p42, p43, p44, p45, p46];
const keys = ['p01', 'p02', 'p03', 'p04', 'p05', 'p06', 'p07', 'p08', 'p09', 'p10', 'p11', 'p12', 'p13', 'p14', 'p15', 'p16', 'p17', 'p18', 'p19', 'p20', 'p21', 'p22', 'p23', 'p24', 'p25', 'p26', 'p27', 'p28', 'p29', 'p30', 'p31', 'p32', 'p33', 'p34', 'p35', 'p36', 'p37', 'p38', 'p39', 'p40', 'p41', 'p42', 'p43', 'p44', 'p45', 'p46'];
const N = modules.length;
tickRoot.innerHTML = '<span></span>'.repeat(N);
const ticks = [...tickRoot.querySelectorAll('span')];
let facts = null;
let i = 0;
let tl = null;
let idleTween = null;
let busy = false;

function paintTicks() {
  ticks.forEach((t, k) => t.classList.toggle('on', k === i - 1));
}

function show(n) {
  i = Math.max(1, Math.min(N, n));
  busy = true;
  if (idleTween) { idleTween.kill(); idleTween = null; }
  if (tl) { tl.kill(); tl = null; }
  stage.replaceChildren();
  hint.style.display = i === 1 ? '' : 'none';
  const key = keys[i - 1];
  stage.dataset.scene = key;
  document.body.dataset.act = 'both';
  const sc = modules[i - 1](stage, facts.scenes[key]);
  tl = sc.timeline;
  tl.progress(STATIC || reduced ? 1 : 0).pause();
  if (!STATIC && !reduced && sc.idle) {
    tl.eventCallback('onComplete', () => { idleTween = sc.idle(); });
    tl.play(0);
  }
  paintTicks();
  window.__v21 = {
    i, total: N, key, playing: !STATIC && !reduced, static: STATIC,
    duration: tl ? tl.duration() : 0,
    progress: tl ? tl.progress() : 0,
    seek: (v) => { if (tl) tl.progress(v); }
  };
  setTimeout(() => { busy = false; }, 80);
}
function next() { if (i < N) show(i + 1); else show(N); }
function prev() { if (i > 1) show(i - 1); }

let sy = 0, sx = 0, down = false, moved = false, lastWheel = 0;
addEventListener('pointerdown', e => { if (e.target.closest('#ticks')) return; down = true; moved = false; sy = e.clientY; sx = e.clientX; });
addEventListener('pointermove', e => { if (down && (Math.abs(e.clientY - sy) > 10 || Math.abs(e.clientX - sx) > 10)) moved = true; });
addEventListener('pointerup', e => {
  if (!down) return; down = false;
  if (moved) { if (e.clientY - sy < -42) next(); else if (e.clientY - sy > 42) prev(); return; }
  if (e.target.closest('#ticks')) return;
  if (e.clientX < innerWidth * .22 && i > 1) prev(); else next();
});
addEventListener('wheel', e => {
  const now = Date.now(); if (now - lastWheel < 520 || Math.abs(e.deltaY) < 18) return;
  lastWheel = now; e.preventDefault();
  if (e.deltaY > 0) next(); else prev();
}, { passive: false });
addEventListener('keydown', e => {
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
  if (e.key === 'Home') { e.preventDefault(); show(1); }
  if (e.key === 'End') { e.preventDefault(); show(N); }
});
addEventListener('resize', () => { if (tl && (STATIC || reduced)) tl.progress(1); });

fetch('data/story.json').then(r => r.json()).then(data => {
  facts = data;
  const s = q.get('scene');
  show(s !== null ? Math.max(1, Math.min(N, Number(s))) : 1);
}).catch(err => { console.error(err); stage.textContent = 'данные недоступны'; });

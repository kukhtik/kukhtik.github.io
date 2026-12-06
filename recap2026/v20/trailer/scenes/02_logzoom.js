const CSS = `
.s2{background:radial-gradient(90% 80% at 18% 12%,#15130f,#090a0c 58%)}
.s2-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s2-wall{position:absolute;left:-2cqw;top:12cqh;width:104cqw;height:76cqh;overflow:hidden;z-index:2;color:rgba(138,166,255,.34);font:400 4.2px/1.12 var(--font-mono);display:grid;grid-template-columns:repeat(20,1fr);grid-auto-rows:1fr;gap:1px;transform-origin:left top;will-change:transform}
.s2-wall span{white-space:nowrap;overflow:hidden}
.s2-wall span:nth-child(7n){color:rgba(255,91,46,.58)}
.s2-wall span:nth-child(11n){color:rgba(241,237,229,.5)}
.s2-word{position:absolute;left:0;right:0;top:33cqh;z-index:7;text-align:center;font:800 clamp(44px,21cqw,180px)/.88 var(--font-display);letter-spacing:-.08em;color:var(--paper);white-space:nowrap;will-change:transform}
.s2-word span{color:var(--orange)}
.s2-line{position:absolute;left:7cqw;right:7cqw;top:24cqh;height:1px;background:var(--line);z-index:5;transform-origin:left}
.s2-bottom{position:absolute;left:7cqw;right:7cqw;bottom:7cqh;z-index:8;display:flex;justify-content:space-between;align-items:flex-end;gap:2em}
.s2-long{font:400 9px/1.3 var(--font-mono);color:var(--muted)}
.s2-long b{display:block;color:var(--paper);font:600 clamp(15px,2.8cqw,25px)/1 var(--font-display);letter-spacing:-.03em;margin-bottom:.4em}
.s2-mult{text-align:right;color:var(--orange);font:800 clamp(22px,6cqw,62px)/.8 var(--font-display);letter-spacing:-.06em}
.s2-mult small{display:block;color:var(--muted);font:400 8px/1.2 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;margin-top:.7em}
.s2-note{position:absolute;left:7cqw;top:13cqh;z-index:6;color:var(--muted);font:400 9px/1.3 var(--font-mono);max-width:36ch}
`;
const style = document.createElement('style'); style.id='scene-logzoom-style'; style.textContent=CSS; document.head.appendChild(style);
export const meta = { key:'logzoom', n:'02', title:'Стена против слова' };
const LOGS = ["2026-11-18 23:41:08","diff --git a/src/story.py","+ 1 342 225 lines","- legacy","tool_call read_file","stdout: done","assistant: план","context: 57 382 579","cache: 1 066 515 593","retry 1/3","render 1440x900","frame 30/30","skill_view","patch applied","test PASS","commit ready","session 1014","msg 140203","queue empty","run complete","agent: next","file: story.py","mode: ro","token 168772","line 8842","line 8843","line 8844","line 8845","line 8846"];
export function createScene(root, data) {
  const scene = document.createElement('section');
  scene.className = 'scene s2';
  root.replaceChildren(scene);
  root = scene;
  const spans = Array.from({length:400}, (_,i)=>`<span>${LOGS[i%LOGS.length]} ${String(i).padStart(3,'0')}</span>`).join('');
  root.innerHTML = `<div class="s2-kicker mono">${data.tag}</div><div class="s2-line"></div><div class="s2-note">Лог вставки · 18 ноября 2026</div><div class="s2-wall">${spans}</div><div class="s2-word">сделал<span>.</span></div><div class="s2-bottom"><div class="s2-long"><b>140 203</b>символа в одном сообщении</div><div class="s2-mult">23 367×<small>против «сделал» · 6 символов</small></div></div>`;
  const wall = root.querySelector('.s2-wall');
  const word = root.querySelector('.s2-word');
  const line = root.querySelector('.s2-line');
  const note = root.querySelector('.s2-note');
  const bottom = root.querySelector('.s2-bottom');
  const tl = gsap.timeline({paused:true});
  tl.from(line,{scaleX:0,duration:.5,ease:'expo.out'},0)
    .from(note,{opacity:0,y:-6,duration:.35,ease:'power2.out'},.12)
    .from(wall,{opacity:0,scale:1.1,duration:.45,ease:'power2.out'},0)
    .to(wall,{scale:.155,x:'-2cqw',y:'-2cqh',opacity:.58,duration:.92,ease:'expo.inOut'},.78)
    .from(word,{scale:2.8,opacity:0,filter:'blur(12px)',duration:.58,ease:'expo.out'},1.18)
    .to(word,{scale:1,duration:.16,ease:'power2.inOut'},1.76)
    .from(bottom,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.45);
  tl.progress(0).pause();
  return {timeline:tl, meta:{...meta, data}};
}

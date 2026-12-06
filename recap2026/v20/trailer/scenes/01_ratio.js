const CSS = `
.s1{background:radial-gradient(120% 90% at 72% 30%,#18110d 0%,#090a0c 62%)}
.s1-head{position:absolute;left:7cqw;top:7cqh;z-index:5}
.s1-tag{color:var(--orange)}
.s1-field{position:absolute;inset:0;z-index:1}
.s1-block{position:absolute;display:flex;align-items:center;justify-content:center;padding:.6em .8em;border:1px solid rgba(241,237,229,.18);background:rgba(241,237,229,.045);color:rgba(241,237,229,.72);font:400 8px/1.15 var(--font-mono);text-align:center;overflow:hidden;will-change:transform}
.s1-block:nth-child(3n){border-color:rgba(255,91,46,.45);color:#ffb39d}
.s1-block:nth-child(4n){background:rgba(202,255,74,.045);border-color:rgba(202,255,74,.25);color:#d8ef9a}
.s1-user{position:absolute;left:12cqw;top:35cqh;z-index:8;display:flex;flex-direction:column;align-items:flex-start;gap:.45em;padding:.8em 1em;background:var(--paper);color:var(--ink);min-width:17cqw;box-shadow:0 0 0 1px rgba(0,0,0,.14),0 1.4em 3em rgba(0,0,0,.3);will-change:transform}
.s1-user small{font:700 8px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:#6f6b63}
.s1-user b{font:800 clamp(20px,4cqw,36px)/.9 var(--font-display);letter-spacing:-.05em}
.s1-user em{font-style:normal;font:400 clamp(9px,1.6cqw,12px)/1.2 var(--font-body);color:#6f6b63}
.s1-ratio{position:absolute;left:0;right:0;bottom:15cqh;z-index:10;text-align:center;font:800 clamp(52px,15cqw,144px)/.8 var(--font-display);letter-spacing:-.08em;color:var(--paper);background:radial-gradient(closest-side,rgba(9,10,12,.9),rgba(9,10,12,0));padding:.1em 0;text-shadow:0 0 24px #090a0c,0 0 60px #090a0c}
.s1-ratio i{font-style:normal;color:var(--orange);font-size:.46em;vertical-align:.08em;margin:0 .12em}
.s1-rlabel{display:block;font:400 clamp(8px,1.5cqw,11px)/1.2 var(--font-mono);letter-spacing:.14em;text-transform:uppercase;color:var(--paper);margin-bottom:1.1em;text-shadow:none;opacity:.78}
.s1-cap{position:absolute;left:7cqw;right:7cqw;bottom:7cqh;z-index:6;font:400 clamp(11px,1.8cqw,14px)/1.35 var(--font-body);color:var(--muted);max-width:38ch}
.s1-cap b{color:var(--paper);font-weight:500}
.s1-machine{position:absolute;right:7cqw;top:7cqh;z-index:9;text-align:right;color:var(--muted);font:400 9px/1.3 var(--font-mono)}
.s1-machine b{display:block;color:var(--paper);font:600 clamp(16px,2.8cqw,24px)/1 var(--font-display);letter-spacing:-.03em;margin-bottom:.35em}
`;
const LABELS = ["ответ","tool","лог","агент","файл","diff","терминал","поиск","session","patch","stdout","JSON","render","commit","skill","web","image","error","retry","build","read","write","scan","test","plan","shell","model","cache","token","queue","run","done"];
const POS = [
  [36,12,16,7],[54,9,18,8],[75,12,15,7],[42,22,14,7],[61,20,15,7],[80,22,10,7],
  [37,33,18,8],[57,31,13,7],[73,34,17,8],[40,44,13,7],[55,44,19,8],[78,44,12,7],
  [38,56,17,8],[58,55,14,7],[75,56,15,8],[42,67,15,7],[60,66,18,8],[80,67,10,7],
  [37,78,18,7],[57,77,13,7],[75,79,16,7],[39,89,14,5],[56,89,16,6],[76,89,12,5],
  [47,17,10,5],[69,16,10,5],[49,39,10,5],[70,39,10,5],
  [48,61,10,5],[69,61,10,5],[48,82,10,5],[68,82,10,5]
];
const style = document.createElement('style');
style.id='scene-ratio-style'; style.textContent=CSS; document.head.appendChild(style);
export const meta = { key:'ratio', n:'01', title:'Один к тридцати двум' };
export function createScene(root, data) {
  const scene = document.createElement('section');
  scene.className = 'scene s1';
  root.replaceChildren(scene);
  root = scene;
  root.innerHTML = `<div class="s1-head mono"><span class="s1-tag">${data.tag}</span></div><div class="s1-field"></div><div class="s1-user"><small>ты</small><b>${data.user}</b><em>сообщений</em></div><div class="s1-ratio"><span class="s1-rlabel">сообщений на одно твоё</span><b>1</b><i>:</i><b>${data.ratio}</b></div><div class="s1-cap"><b>${data.machine.toLocaleString('ru-RU')}</b> сообщений машины — ответы и результаты инструментов.</div><div class="s1-machine"><b>× ${data.ratio}</b>на одно твоё</div>`;
  const field = root.querySelector('.s1-field');
  const user = root.querySelector('.s1-user');
  const ratio = root.querySelector('.s1-ratio');
  const cap = root.querySelector('.s1-cap');
  const machine = root.querySelector('.s1-machine');
  const blocks = LABELS.map((label, i) => {
    const el = document.createElement('div');
    el.className='s1-block'; el.textContent=label;
    const [x,y,w,h] = POS[i];
    el.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`; field.appendChild(el); return el;
  });
  const tl = gsap.timeline({paused:true});
  tl.from(user,{scale:.2,opacity:0,x:-20,duration:.42,ease:'back.out(1.7)'},0)
    .from(ratio,{y:24,opacity:0,scale:.72,duration:.5,ease:'expo.out'},.26)
    .from(cap,{y:14,opacity:0,duration:.4,ease:'power2.out'},.42)
    .from(machine,{y:14,opacity:0,duration:.4,ease:'power2.out'},.48);
  blocks.forEach((el,i) => {
    tl.fromTo(el,{x:()=> (i%2?1:-1)*innerWidth*.85,y:()=> (i%3?1:-1)*innerHeight*.55,rotation:()=> (i%2?1:-1)*(8+i%7),opacity:0,scale:.55},
      {x:0,y:0,rotation:0,opacity:1,scale:1,duration:.56,ease:'power3.out'},.62+i*.028);
  });
  tl.to(user,{x:'-6cqw',y:'13cqh',scale:.58,duration:.62,ease:'power2.inOut'},.8)
    .to(ratio,{scale:1.06,duration:.2,ease:'power2.out'},1.78)
    .to(ratio,{scale:1,duration:.18,ease:'power2.inOut'},1.98);
  tl.progress(0).pause();
  return {timeline:tl, meta:{...meta, data}};
}

const CSS = `
.s1{background:radial-gradient(120% 90% at 72% 30%,#18110d 0%,#090a0c 62%)}
.s1-head{position:absolute;left:7cqw;top:7cqh;z-index:5}
.s1-tag{color:var(--orange)}
.s1-field{position:absolute;inset:0;z-index:1}
.s1-block{position:absolute;display:flex;align-items:center;justify-content:center;padding:.55em .7em;border:1px solid rgba(241,237,229,.34);background:rgba(241,237,229,.09);color:rgba(241,237,229,.86);font:400 8.5px/1.15 var(--font-mono);text-align:center;overflow:hidden;will-change:transform}
.s1-block:nth-child(3n){border-color:rgba(255,91,46,.58);background:rgba(255,91,46,.10);color:#ffc0ae}
.s1-block:nth-child(4n){border-color:rgba(202,255,74,.42);background:rgba(202,255,74,.08);color:#e2f3b4}
.s1-user{position:absolute;left:11cqw;top:34cqh;z-index:8;display:flex;flex-direction:column;align-items:flex-start;gap:.45em;padding:.8em 1em;background:var(--paper);color:var(--ink);min-width:16cqw;box-shadow:0 0 0 1px rgba(0,0,0,.14),0 1.4em 3em rgba(0,0,0,.3);will-change:transform}
.s1-user small{font:700 8px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:#6f6b63}
.s1-user b{font:800 clamp(18px,3.6cqw,32px)/.9 var(--font-display);letter-spacing:-.05em}
.s1-user em{font-style:normal;font:400 clamp(8px,1.5cqw,11px)/1.2 var(--font-body);color:#6f6b63}
.s1-ratio{position:absolute;left:4cqw;right:4cqw;bottom:15cqh;z-index:12;text-align:center;font:800 clamp(50px,14cqw,136px)/.8 var(--font-display);letter-spacing:-.08em;color:var(--paper);background:radial-gradient(closest-side,rgba(9,10,12,.94),rgba(9,10,12,0));padding:.1em 0;text-shadow:0 0 24px #090a0c,0 0 60px #090a0c}
.s1-ratio i{font-style:normal;color:var(--orange);font-size:.46em;vertical-align:.08em;margin:0 .12em}
.s1-rlabel{display:block;font:400 clamp(8px,1.5cqw,11px)/1.2 var(--font-mono);letter-spacing:.14em;text-transform:uppercase;color:var(--paper);margin-bottom:1.1em;text-shadow:none;opacity:.78}
.s1-cap{position:absolute;left:7cqw;right:7cqw;bottom:6.5cqh;z-index:11;font:400 clamp(10px,1.7cqw,13px)/1.35 var(--font-body);color:var(--muted);max-width:42ch}
.s1-cap b{color:var(--paper);font-weight:500}
.s1-machine{position:absolute;right:7cqw;top:7cqh;z-index:11;text-align:right;color:var(--muted);font:400 9px/1.3 var(--font-mono)}
.s1-machine b{display:block;color:var(--paper);font:600 clamp(15px,2.6cqw,23px)/1 var(--font-display);letter-spacing:-.03em;margin-bottom:.35em}
`;
const LABELS = ["ответ","tool","лог","агент","файл","diff","терминал","поиск","session","patch","stdout","JSON","render","commit","skill","web","image","error","retry","build","read","write","scan","test","plan","shell","model","cache","token","queue","run","done"];
// Blocks stop above 68%: the bottom 32% is a reserved caption/ratio zone.
const POS = [
  [36,7,16,7],[54,5,18,8],[75,8,15,7],[42,16,14,7],[61,14,15,7],[80,16,10,7],
  [37,25,18,8],[57,23,13,7],[73,26,17,8],[40,34,13,7],[55,34,19,8],[78,34,12,7],
  [38,43,17,8],[58,42,14,7],[75,43,15,8],[42,51,15,7],[60,50,18,8],[80,51,10,7],
  [47,10,10,5],[69,9,10,5],[49,29,10,5],[70,29,10,5],
  [48,40,10,5],[69,40,10,5],[36,20,10,5],[75,20,10,5],
  [37,48,10,5],[77,48,10,5],[38,57,10,5],[76,57,10,5],[55,61,10,5],[65,61,10,5]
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
  // Punchline is off-stage until the avalanche has landed.
  gsap.set([ratio, cap, machine], {opacity:0, y:18});
  gsap.set(ratio, {scale:.72});
  blocks.forEach((el,i)=>{
    const dirX = i%2 ? 1 : -1, dirY = i%3 ? 1 : -1;
    gsap.set(el,{x:dirX*innerWidth*.9,y:dirY*innerHeight*.55,rotation:dirX*(8+i%7),opacity:0,scale:.55});
  });
  const tl = gsap.timeline({paused:true});
  tl.from(user,{scale:.2,opacity:0,x:-20,duration:.42,ease:'back.out(1.7)'},0)
    .to(user,{x:'-6cqw',y:'13cqh',scale:.58,duration:.62,ease:'power2.inOut'},.8);
  blocks.forEach((el,i) => {
    tl.to(el,{x:0,y:0,rotation:0,opacity:1,scale:1,duration:.56,ease:'power3.out'},.46+i*.022);
  });
  tl.to(ratio,{opacity:1,y:0,scale:1.06,duration:.52,ease:'expo.out'},1.72)
    .to(ratio,{scale:1,duration:.18,ease:'power2.inOut'},2.24)
    .to(cap,{opacity:1,y:0,duration:.4,ease:'power2.out'},1.9)
    .to(machine,{opacity:1,y:0,duration:.4,ease:'power2.out'},1.96);
  tl.progress(0).pause();
  return {timeline:tl, idle:()=>gsap.to(user,{scale:.61,duration:1.8,repeat:-1,yoyo:true,ease:'sine.inOut'}), meta:{...meta, data}};
}

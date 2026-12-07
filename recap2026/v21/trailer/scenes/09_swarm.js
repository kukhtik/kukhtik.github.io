const CSS = `
.s09{background:#060608;color:var(--cool-paper)}
.s09-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s09-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(36px,6.8cqw,86px)/.9 var(--font-display);letter-spacing:-.07em}
.s09-title em{font-style:normal;color:var(--cyan)}
.s09-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s09-old{position:absolute;left:7cqw;top:44cqh;width:18cqw;height:28cqh;border:1px solid rgba(255,91,46,.3);background:rgba(255,91,46,.04);z-index:4}
.s09-old b{position:absolute;left:1.4cqw;top:1.2cqh;font:400 8px/1.3 var(--font-mono);color:rgba(255,91,46,.7);text-transform:uppercase;letter-spacing:.08em}
.s09-old span{position:absolute;left:1.4cqw;bottom:1.2cqh;font:800 clamp(24px,4cqw,42px)/.8 var(--font-display);color:var(--old-amber)}
.s09-fan{position:absolute;left:27cqw;right:var(--safe-r);top:41cqh;bottom:20cqh;z-index:5}
.s09-origin{position:absolute;left:0;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--cool-paper);box-shadow:0 0 18px var(--cyan)}
.s09-dot{position:absolute;width:5px;height:5px;border-radius:50%;background:var(--cyan);left:0;top:50%;transform:translate(-50%,-50%);opacity:.8}
.s09-line{position:absolute;left:0;top:50%;height:1px;background:linear-gradient(90deg,rgba(46,230,255,.5),transparent);transform-origin:left;z-index:2}
.s09-nums{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;align-items:flex-end;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s09-nums b{display:block;font:800 clamp(24px,4.6cqw,52px)/.8 var(--font-display);letter-spacing:-.05em;color:var(--cool-paper)}
.s09-nums .hot{color:var(--cyan)}
@media(max-width:620px){.s09-title{font-size:clamp(31px,8.4cqw,48px)}.s09-old{top:43cqh;width:23cqw;height:24cqh}.s09-fan{left:35cqw;top:43cqh;bottom:25cqh}.s09-dot{width:4px;height:4px}.s09-nums{font-size:7px;flex-wrap:wrap;gap:.5em}.s09-nums span:nth-child(3){display:none}.s09-nums b{font-size:28px}}
`;
const style=document.createElement('style');style.id='scene-p09-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p09',n:'09',title:'Стая'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s09';root.replaceChildren(scene);
 let dots='',lines='';
 for(let i=0;i<118;i++){
   const a=(-80+(i*160/117))*Math.PI/180; const r=38+(i%7)*3;
   const x=50+Math.cos(a)*r, y=50+Math.sin(a)*r;
   dots+=`<i class="s09-dot" style="left:${x}%;top:${y}%"></i>`;
   if(i<24) lines+=`<i class="s09-line" style="width:${r}%;transform:rotate(${a}rad)"></i>`;
 }
 scene.innerHTML=`<div class="s09-kicker mono">09 · стая</div><div class="s09-side">118 из одной сессии<br>07.12.2026</div><h2 class="s09-title">Одна сессия.<br><em>Стая.</em></h2><div class="s09-old"><b>старая</b><span>0</span></div><div class="s09-fan"><i class="s09-origin"></i>${lines}${dots}</div><div class="s09-nums"><span><b>118</b> суб-агентов</span><span><b>245</b> spawn-edges</span><span class="hot"><b>1</b> источник</span></div>`;
 const dotEls=[...scene.querySelectorAll('.s09-dot')];
 const lineEls=[...scene.querySelectorAll('.s09-line')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s09-kicker,.s09-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s09-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1)
   .from(scene.querySelector('.s09-old'),{opacity:0,x:-18,duration:.6,ease:'power2.out'},.25)
   .from(scene.querySelector('.s09-origin'),{scale:0,duration:.35,ease:'back.out(2)'},.35)
   .from(lineEls,{scaleX:0,duration:.6,stagger:.018,ease:'power2.out'},.55)
   .from(dotEls,{scale:0,opacity:0,duration:.4,stagger:{each:.007,from:'random'},ease:'back.out(1.7)'},.7)
   .from(scene.querySelector('.s09-nums'),{opacity:0,y:8,duration:.4},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(dotEls,{opacity:.45,duration:.8,stagger:{each:.02,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

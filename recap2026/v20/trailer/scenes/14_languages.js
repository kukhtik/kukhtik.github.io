const CSS = `
.s14{background:radial-gradient(90% 80% at 50% 0%,#0e1116,#090a0c 66%)}
.s14-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s14-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s14-stack{position:absolute;left:7cqw;right:7cqw;top:18cqh;bottom:21cqh;z-index:2;display:flex;flex-direction:column;gap:2px;overflow:hidden}
.s14-layer{position:relative;min-height:3px;display:flex;align-items:center;padding:0 1.2cqw;background:linear-gradient(90deg,rgba(138,166,255,.28),rgba(138,166,255,.07));border-left:2px solid rgba(138,166,255,.6);transform-origin:bottom;will-change:transform}
.s14-layer:nth-child(1){background:linear-gradient(90deg,rgba(202,255,74,.45),rgba(202,255,74,.08));border-color:var(--lime)}
.s14-layer:nth-child(2){background:linear-gradient(90deg,rgba(255,91,46,.32),rgba(255,91,46,.05));border-color:var(--orange)}
.s14-layer .name{position:relative;z-index:2;font:700 clamp(8px,1.7cqw,13px)/1 var(--font-mono);color:var(--paper);white-space:nowrap}
.s14-layer .num{margin-left:auto;font:400 8px/1 var(--font-mono);color:var(--muted)}
.s14-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s14-big b{display:block;color:var(--paper);font:800 clamp(28px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s14-side{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s14-side b{display:block;color:var(--blue);font:800 clamp(22px,5cqw,48px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-languages-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'languages',n:'14',title:'Слои кода'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s14';root.replaceChildren(scene);root=scene;
 const total=data.values.reduce((a,b)=>a+b[1],0);
 const layers=data.values.map(([n,v])=>`<div class="s14-layer" style="flex:${v}"><span class="name">${n}</span><span class="num">${v}</span></div>`).join('');
 root.innerHTML=`<div class="s14-kicker mono">${data.tag}</div><div class="s14-note">${total} репозиториев<br>9 языков</div><div class="s14-stack">${layers}</div><div class="s14-big"><b>Python</b>26 репозиториев</div><div class="s14-side"><b>9</b>языков</div>`;
 const layerEls=[...root.querySelectorAll('.s14-layer')];
 const big=root.querySelector('.s14-big');
 const side=root.querySelector('.s14-side');
 const tl=gsap.timeline({paused:true});
 gsap.set(layerEls,{scaleY:0,opacity:0});
 tl.to(layerEls,{scaleY:1,opacity:1,duration:.7,stagger:.07,ease:'power4.out'},0)
   .from(big,{opacity:0,x:-16,duration:.4,ease:'power2.out'},.9)
   .from(side,{opacity:0,x:16,duration:.4,ease:'power2.out'},1.0);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(layerEls[0],{opacity:.7,duration:1.5,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

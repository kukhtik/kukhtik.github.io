const CSS = `
.s41{--paper:#eef4f8;--muted:#8ba6b5;background:#eef4f8;color:#0b1a22}
.s41::before{background:linear-gradient(180deg,rgba(0,0,0,.022),transparent 32%,rgba(0,0,0,.035))}
.s41-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:#0f6b7a}
.s41-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:#496570}
.s41-stairs{position:absolute;left:7cqw;right:var(--safe-r);bottom:24cqh;height:46cqh;z-index:2}
.s41-stairs svg{display:block;width:100%;height:100%;overflow:visible}
.s41-stairs path{fill:none;stroke:#0f6b7a;stroke-width:1.8;vector-effect:non-scaling-stroke;stroke-linejoin:miter}
.s41-big{position:absolute;right:var(--safe-r);top:18cqh;z-index:4;text-align:right;font:400 8px/1.3 var(--font-mono);color:#496570}
.s41-big b{display:block;color:#0b1a22;font:800 clamp(30px,6.4cqw,64px)/.8 var(--font-display);margin-bottom:.4em;white-space:nowrap}
.s41-label{position:absolute;left:7cqw;bottom:8cqh;z-index:4;font:400 8px/1.3 var(--font-mono);color:#496570}
.s41-label b{display:block;color:#0f6b7a;font:800 clamp(26px,5.4cqw,54px)/.8 var(--font-display);margin-bottom:.4em}
.s41-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:4.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.2 var(--font-mono);color:#496570;text-transform:uppercase;letter-spacing:.07em}
.s41-foot b{color:#0b1a22;font-weight:500}
`;
const style=document.createElement('style');style.id='scene-steps-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'steps',n:'41',title:'Лестница'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s41';root.replaceChildren(scene);root=scene;
 const d=(()=>{const step=100/data.dialogs;let p='M0,100';for(let i=0;i<data.dialogs;i+=1){p+=` h${step.toFixed(3)} v${(-step).toFixed(3)}`;}return p;})();
 root.innerHTML=`
  <div class="s41-kicker mono">${data.tag}</div>
  <div class="s41-note">${data.dialogs} диалога<br>${data.steps.toLocaleString('ru-RU')} шагов</div>
  <div class="s41-stairs"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg></div>
  <div class="s41-big"><b>${data.steps.toLocaleString('ru-RU')}</b>шагов</div>
  <div class="s41-label"><b>${data.dialogs}</b>диалога · 10 дней</div>
  <div class="s41-foot"><span>antigravity · conversation_summaries</span><span>${data.range}</span></div>`;
 const path=root.querySelector('.s41-stairs path');
 const big=root.querySelector('.s41-big');
 const label=root.querySelector('.s41-label');
 const foot=root.querySelector('.s41-foot');
 const tl=gsap.timeline({paused:true});
 tl.from(path,{opacity:0,duration:.7,ease:'power2.out'},0)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},.55)
   .from(label,{opacity:0,y:16,duration:.45,ease:'power2.out'},.75)
   .from(foot,{opacity:0,duration:.35,ease:'power2.out'},.95);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(path,{opacity:.55,duration:1.6,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

const CSS = `
.s02{background:#080604;color:var(--old-paper)}
.s02-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--old-amber)}
.s02-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s02-title{position:absolute;left:7cqw;top:15cqh;z-index:6;font:800 clamp(38px,7.2cqw,92px)/.88 var(--font-display);letter-spacing:-.07em}
.s02-title em{font-style:normal;color:var(--old-amber)}
.s02-answer{position:absolute;right:var(--safe-r);top:34cqh;z-index:7;text-align:right;font:800 clamp(46px,10.4cqw,132px)/.74 var(--font-display);letter-spacing:-.09em}
.s02-answer small{display:block;font:400 8px/1.4 var(--font-mono);color:var(--old-amber);letter-spacing:.1em;text-transform:uppercase;margin-top:1.4cqh}
.s02-rail{position:absolute;left:7cqw;right:var(--safe-r);top:58cqh;height:18cqh;z-index:4}
.s02-track{position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(241,237,229,.3)}
.s02-head{position:absolute;left:0;top:-3px;width:7px;height:7px;border-radius:50%;background:var(--old-amber);box-shadow:0 0 18px var(--old-amber);z-index:2}
.s02-ticks{position:absolute;left:0;right:0;top:50%;height:8cqh;display:flex;align-items:center;justify-content:space-between}
.s02-ticks i{width:1px;height:var(--h);background:rgba(241,237,229,.3);display:block;transform-origin:center}
.s02-ticks i:nth-child(7n){background:rgba(255,91,46,.7);height:4cqh}
.s02-note{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.6cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s02-note b{color:var(--old-paper);font-weight:500}
.s02-ghost{position:absolute;right:3cqw;top:17cqh;bottom:22cqh;width:8cqw;border-left:1px dashed rgba(46,230,255,.35)}
.s02-ghost span{position:absolute;left:1cqw;bottom:0;font:400 7px/1.3 var(--font-mono);color:rgba(46,230,255,.5);writing-mode:vertical-rl;text-transform:uppercase}
@media(max-width:620px){.s02-title{font-size:clamp(31px,8.4cqw,48px);max-width:13ch}.s02-answer{top:36cqh;font-size:clamp(48px,15cqw,76px)}.s02-rail{top:57cqh;height:20cqh}.s02-note{font-size:7px;flex-wrap:wrap;bottom:9cqh;gap:.6em}.s02-note span:nth-child(3){display:none}.s02-ghost{display:none}}
`;
const style=document.createElement('style');style.id='scene-p02-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p02',n:'02',title:'Старая просыпается'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s02';root.replaceChildren(scene);
 // 5,947 calls; one tick = 50 calls => 119 ticks. Honest density, exact label.
 let ticks='';for(let i=0;i<119;i++){ticks+=`<i style="--h:${1.2+(i*17)%4}cqh"></i>`}
 scene.innerHTML=`<div class="s02-kicker mono">02 · старая</div><div class="s02-side">очередь / одна<br>31.12.2026</div><h2 class="s02-title">Одна очередь.<br><em>Одна рука.</em></h2><div class="s02-answer">5 947<small>вызовов · 1 тик = 50</small></div><div class="s02-rail"><i class="s02-track"></i><i class="s02-head"></i><div class="s02-ticks">${ticks}</div></div><div class="s02-note"><span><b>terminal</b> 57,4 %</span><span><b>5 947</b> вызовов</span><span>новая — в тени</span></div><div class="s02-ghost"><span>новая машина</span></div>`;
 const tickEls=[...scene.querySelectorAll('.s02-ticks i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s02-kicker,.s02-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s02-title'),{opacity:0,y:16,duration:.5,ease:'power2.out'},.1)
   .from(scene.querySelector('.s02-answer'),{opacity:0,y:18,duration:.55,ease:'power3.out'},.3)
   .from(tickEls,{scaleY:0,duration:.3,stagger:.012,ease:'power1.out'},.45)
   .from(scene.querySelector('.s02-track'),{scaleX:0,transformOrigin:'left',duration:.8,ease:'power2.inOut'},.7)
   .from(scene.querySelector('.s02-note'),{opacity:0,duration:.4},1.1)
   .from(scene.querySelector('.s02-ghost'),{scaleY:0,transformOrigin:'top',duration:.6,ease:'expo.out'},.9);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>{
   const head=scene.querySelector('.s02-head');
   return gsap.timeline({repeat:-1})
    .to(head,{x:()=>scene.querySelector('.s02-rail').clientWidth-8,duration:3.2,ease:'none'})
    .fromTo(head,{x:0},{x:0,duration:0});
 },meta:{...meta,data}};
}

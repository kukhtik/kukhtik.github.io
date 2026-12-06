const CSS = `
.s20{background:var(--paper);color:var(--ink)}
.s20::before{background:linear-gradient(180deg,rgba(0,0,0,.035),transparent 30%,rgba(0,0,0,.05))}
.s20-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--orange)}
.s20-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:#6f6b63}
.s20-ruler{position:absolute;left:7cqw;right:var(--safe-r);top:43cqh;height:1px;background:rgba(9,10,12,.42);z-index:2;transform-origin:left}
.s20-range{position:absolute;left:75%;right:var(--safe-r);width:auto;top:38cqh;height:11cqh;background:rgba(255,91,46,.12);border-left:1px solid rgba(255,91,46,.5);border-right:1px solid rgba(255,91,46,.5);z-index:3;transform-origin:center;will-change:transform}
.s20-range span{position:absolute;left:50%;top:-3.8cqh;transform:translateX(-50%);font:400 7px/1.2 var(--font-mono);color:#8c5a48;white-space:nowrap}
.s20-dot{position:absolute;left:44cqw;top:43cqh;width:9px;height:9px;border-radius:50%;background:var(--ink);transform:translate(-50%,-50%);z-index:5}
.s20-dot.est{background:var(--orange);width:13px;height:13px;box-shadow:0 0 0 5px rgba(255,91,46,.14)}
.s20-dot small{position:absolute;left:50%;bottom:1.5em;transform:translateX(-50%);font:700 8px/1 var(--font-mono);color:var(--ink);white-space:nowrap}
.s20-dot.est small{color:var(--orange)}
.s20-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:#6f6b63}
.s20-big b{display:block;color:var(--ink);font:800 clamp(34px,8cqw,78px)/.8 var(--font-display);margin-bottom:.4em}
.s20-side{position:absolute;right:var(--safe-r);bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:#6f6b63}
.s20-side b{display:block;color:var(--orange);font:800 clamp(26px,5.6cqw,54px)/.8 var(--font-display);margin-bottom:.4em}
.s20-cache{position:absolute;left:7cqw;top:18cqh;z-index:5;font:400 8px/1.3 var(--font-mono);color:#6f6b63}
.s20-cache b{display:block;color:var(--ink);font:700 12px/1.2 var(--font-mono);margin-bottom:.5em}
`;
const style=document.createElement('style');style.id='scene-tokens-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'tokens',n:'20',title:'Диапазон'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s20';root.replaceChildren(scene);root=scene;
 root.innerHTML=`<div class="s20-kicker mono">${data.tag}</div><div class="s20-note">14,3 недели<br>не год</div><div class="s20-cache"><b>24,68 млрд</b>из кэша · 93,3 %</div><div class="s20-ruler"></div><div class="s20-range"><span>48–57 млрд</span></div><div class="s20-dot" style="left:44%"><small>26,59 измерено</small></div><div class="s20-dot est" style="left:84%"><small>53 оценка</small></div><div class="s20-big"><b>26,59</b>млрд измерено</div><div class="s20-side"><b>53</b>лучшая оценка</div>`;
 const ruler=root.querySelector('.s20-ruler');
 const range=root.querySelector('.s20-range');
 const dots=[...root.querySelectorAll('.s20-dot')];
 const big=root.querySelector('.s20-big');
 const side=root.querySelector('.s20-side');
 const cache=root.querySelector('.s20-cache');
 const tl=gsap.timeline({paused:true});
 gsap.set(range,{scaleX:0,opacity:0});
 gsap.set(dots,{scale:0,opacity:0});
 tl.fromTo(ruler,{scaleX:0},{scaleX:1,duration:1.1,ease:'expo.inOut'},0)
   .to(dots[0],{scale:1,opacity:1,duration:.45,ease:'back.out(2)'},.8)
   .from(cache,{opacity:0,y:-8,duration:.4,ease:'power2.out'},.5)
   .to(range,{scaleX:1,opacity:1,duration:.7,ease:'expo.out'},1.1)
   .to(dots[1],{scale:1,opacity:1,duration:.55,ease:'back.out(2)'},1.25)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.4)
   .from(side,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.5);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(dots[1],{scale:1.2,duration:1.5,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

const CSS = `
.s28{background:radial-gradient(90% 80% at 50% 0%,#101318,#090a0c 66%)}
.s28-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s28-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s28-search{position:absolute;left:7cqw;right:7cqw;top:25cqh;height:18cqh;border:1px solid rgba(138,166,255,.5);background:rgba(138,166,255,.045);z-index:3;padding:2.2cqh 3cqw;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.s28-search::before{content:'';position:absolute;right:2.5cqw;top:50%;width:3.2cqw;height:3.2cqw;border:1px solid var(--blue);border-radius:50%;transform:translateY(-50%)}
.s28-search::after{content:'';position:absolute;right:2.1cqw;top:calc(50% + 2.3cqw);width:2.2cqw;height:1px;background:var(--blue);transform:rotate(45deg)}
.s28-q{font:700 clamp(11px,2.5cqw,20px)/1.2 var(--font-mono);color:var(--paper);max-width:80%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s28-q small{display:block;font:400 7px/1.3 var(--font-mono);color:var(--muted);margin-top:.8em;text-transform:uppercase;letter-spacing:.08em}
.s28-rays{position:absolute;left:0;right:0;top:44cqh;height:25cqh;z-index:2;display:flex;justify-content:center;gap:.7cqw}
.s28-ray{width:2px;height:var(--h);background:rgba(138,166,255,.55);transform-origin:top;will-change:transform}
.s28-ray.hot{background:var(--orange);width:4px;box-shadow:0 0 10px rgba(255,91,46,.4)}
.s28-engines{position:absolute;left:7cqw;right:7cqw;top:71cqh;height:2px;background:rgba(138,166,255,.2);z-index:3}
.s28-engines::before{content:'';position:absolute;left:0;top:-2px;width:92%;height:6px;background:var(--blue);transform-origin:left}
.s28-engines::after{content:'';position:absolute;right:0;top:-2px;width:2%;height:6px;background:var(--orange)}
.s28-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s28-big b{display:block;color:var(--paper);font:800 clamp(32px,7.5cqw,72px)/.8 var(--font-display);margin-bottom:.4em}
.s28-side{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s28-side b{display:block;color:var(--orange);font:800 clamp(24px,5.4cqw,52px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-search-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'search',n:'28',title:'Один запрос'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s28';root.replaceChildren(scene);root=scene;
 const rays=Array.from({length:90},(_,i)=>`<div class="s28-ray${i<50?' hot':''}" style="--h:${12+(i*29)%76}%"></div>`).join('');
 root.innerHTML=`<div class="s28-kicker mono">${data.tag}</div><div class="s28-note">90 поисков<br>226 Google · 5 Яндекс</div><div class="s28-search"><div class="s28-q">${data.top}<small>50 из 90 запросов</small></div></div><div class="s28-rays">${rays}</div><div class="s28-engines"></div><div class="s28-big"><b>90</b>поисков</div><div class="s28-side"><b>50</b>один запрос</div>`;
 const rayEls=[...root.querySelectorAll('.s28-ray')];
 const search=root.querySelector('.s28-search');
 const big=root.querySelector('.s28-big');
 const side=root.querySelector('.s28-side');
 const tl=gsap.timeline({paused:true});
 gsap.set(rayEls,{scaleY:0,opacity:0});
 tl.from(search,{scaleX:.3,opacity:0,duration:.55,ease:'expo.out'},0)
   .to(rayEls,{scaleY:1,opacity:1,duration:.6,stagger:{each:.008,from:'start'},ease:'power3.out'},.3)
   .from(root.querySelector('.s28-engines'),{scaleX:0,duration:.6,ease:'expo.out'},1.0)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.15)
   .from(side,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.25);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s28-ray.hot'),{opacity:.65,duration:1.3,repeat:-1,yoyo:true,stagger:.01,ease:'sine.inOut'}),meta:{...meta,data}};
}

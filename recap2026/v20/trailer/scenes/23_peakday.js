const CSS = `
.s23{background:radial-gradient(90% 80% at 50% 0%,#17110d,#090a0c 66%)}
.s23-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--orange)}
.s23-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s23-month{position:absolute;left:7cqw;right:7cqw;top:22cqh;height:42cqh;z-index:2;border-bottom:1px solid var(--line)}
.s23-days{position:absolute;left:0;right:0;bottom:0;height:100%;display:flex;align-items:flex-end;gap:.4cqw}
.s23-day{position:relative;flex:1;height:var(--h);background:rgba(241,237,229,.14);transform-origin:bottom;will-change:transform}
.s23-day.hot{background:linear-gradient(180deg,var(--orange),rgba(255,91,46,.18));box-shadow:0 0 18px rgba(255,91,46,.3)}
.s23-day:nth-child(22){height:74%}
.s23-day.hot span{position:absolute;left:50%;bottom:105%;transform:translateX(-50%);font:700 9px/1 var(--font-mono);color:var(--orange);white-space:nowrap}
.s23-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s23-big b{display:block;color:var(--paper);font:800 clamp(38px,9cqw,88px)/.8 var(--font-display);margin-bottom:.4em}
.s23-oct{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s23-oct b{display:block;color:var(--orange);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s23-date{position:absolute;left:7cqw;top:14cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s23-date b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-peakday-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'peakday',n:'23',title:'22 октября'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s23';root.replaceChildren(scene);root=scene;
 const days=Array.from({length:31},(_,i)=>{const d=i+1;const v=18+((i*37)%30);return `<div class="s23-day${d===22?' hot':''}" style="--h:${d===22?74:v}%">${d===22?'<span>1 865</span>':''}</div>`}).join('');
 root.innerHTML=`<div class="s23-kicker mono">${data.tag}</div><div class="s23-date"><b>октябрь 2026</b> · 31 день</div><div class="s23-month"><div class="s23-days">${days}</div></div><div class="s23-big"><b>1 865</b>сообщений за день</div><div class="s23-oct"><b>46,5 %</b>всего октября</div>`;
 const dayEls=[...root.querySelectorAll('.s23-day')];
 const big=root.querySelector('.s23-big');
 const oct=root.querySelector('.s23-oct');
 const tl=gsap.timeline({paused:true});
 gsap.set(dayEls,{scaleY:0});
 tl.to(dayEls,{scaleY:1,duration:.55,stagger:.012,ease:'power3.out'},0)
   .to(dayEls[21],{scaleY:1.12,duration:.2,ease:'power2.out'},1.1)
   .to(dayEls[21],{scaleY:1,duration:.2,ease:'power2.inOut'},1.3)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2)
   .from(oct,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(dayEls[21],{opacity:.7,duration:1.5,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

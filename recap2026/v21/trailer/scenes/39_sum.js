const CSS=`
.s39{background:#080604;color:var(--old-paper)}
.s39-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s39-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s39-title em{font-style:normal;color:var(--old-amber)}
.s39-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s39-line{position:absolute;left:7cqw;right:var(--safe-r);top:52cqh;z-index:6;font:800 clamp(20px,3.8cqw,44px)/1.2 var(--font-display);letter-spacing:-.04em;color:var(--old-paper);white-space:nowrap}
.s39-line b{color:var(--old-amber);font-weight:800}
.s39-line .result{color:rgba(241,237,229,.35)}
.s39-cross{position:absolute;left:7cqw;right:var(--safe-r);top:47cqh;height:9cqh;z-index:7;overflow:visible}
.s39-cross svg{width:100%;height:100%}
.s39-cross path{fill:none;stroke:var(--old-amber);stroke-width:2}
.s39-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s39-copy b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s39-title{font-size:clamp(31px,8.4cqw,48px)}.s39-line{top:43cqh;font-size:18px;white-space:normal;line-height:1.4}.s39-cross{top:40cqh;height:12cqh}.s39-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s39-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p39-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p39',n:'39',title:'Сумма'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s39';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s39-kicker mono">39 · сумма</div><div class="s39-side">так считать нельзя<br>31.12.2026</div><h2 class="s39-title">Сумма.<br><em>Но не эта.</em></h2><div class="s39-line">341 634 <b>+</b> 450 377 <b>=</b> <span class="result">792 011</span></div><div class="s39-cross"><svg viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M40 60 L960 60"/></svg></div><div class="s39-copy"><span><b>792 011</b> не ответ</span><span><b>2</b> контура</span><span>не сумма</span></div>`;
 const cross=scene.querySelector('.s39-cross path');const len=cross.getTotalLength();gsap.set(cross,{strokeDasharray:len,strokeDashoffset:len});
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s39-kicker,.s39-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s39-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s39-line'),{opacity:0,y:14,duration:.55,ease:'power2.out'},.35).to(cross,{strokeDashoffset:0,duration:.7,ease:'power2.inOut'},1.0).from(scene.querySelector('.s39-copy'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(cross,{opacity:.45,duration:1.0,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

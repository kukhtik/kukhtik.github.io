
const CSS=`
.s31{background:#080604;color:var(--old-paper)}
.s31-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s31-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s31-title em{font-style:normal;color:var(--old-amber)}
.s31-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s31-weeks{position:absolute;left:7cqw;right:var(--safe-r);top:43cqh;bottom:21cqh;display:flex;align-items:flex-end;gap:.45cqw;border-bottom:1px solid rgba(241,237,229,.25)}
.s31-weeks i{display:block;flex:1;height:var(--h);background:var(--old-amber);min-width:1px;transform-origin:bottom}
.s31-weeks i:nth-child(7n){background:var(--old-lime)}
.s31-num{position:absolute;right:var(--safe-r);top:32cqh;z-index:7;text-align:right;font:800 clamp(28px,5.2cqw,58px)/.8 var(--font-display);letter-spacing:-.05em}
.s31-num small{display:block;font:400 8px/1.3 var(--font-mono);color:var(--old-amber);letter-spacing:.1em;text-transform:uppercase;margin-top:1cqh}
.s31-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s31-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s31-title{font-size:clamp(31px,8.4cqw,48px)}.s31-weeks{top:42cqh;bottom:25cqh;gap:.25cqw}.s31-num{top:37cqh;font-size:32px}.s31-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s31-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p31-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p31',n:'31',title:'Ритм'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s31';root.replaceChildren(scene);
 const hs=[3, 5, 3, 2, 2, 2, 4, 5, 3, 2, 2, 8, 11, 13, 4, 20, 20, 22, 13, 59, 55, 36, 94, 100, 49, 55, 2];
 scene.innerHTML=`<div class="s31-kicker mono">31 · ритм</div><div class="s31-side">27 недель<br>31.12.2026</div><h2 class="s31-title">Неделя<br><em>за неделей.</em></h2><div class="s31-num">27 / 27<small>недель в данных</small></div><div class="s31-weeks">${hs.map(h=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="s31-foot"><span><b>27</b> недель</span><span><b>пик</b> 2,39 млрд / нед</span><span>не среднее</span></div>`;
 const bars=[...scene.querySelectorAll('.s31-weeks i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s31-kicker,.s31-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s31-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s31-num'),{opacity:0,x:18,duration:.45,ease:'power2.out'},.25).from(bars,{scaleY:0,duration:.6,stagger:.012,ease:'power2.out'},.45).from(scene.querySelector('.s31-foot'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(bars,{opacity:.6,duration:.8,stagger:{each:.01,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

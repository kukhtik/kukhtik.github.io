const CSS=`
.s38{background:#080604;color:var(--old-paper)}
.s38-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s38-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,5.6cqw,72px)/.9 var(--font-display);letter-spacing:-.07em}
.s38-title em{font-style:normal;color:var(--old-amber)}
.s38-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s38-axis{position:absolute;left:7cqw;right:var(--safe-r);top:51cqh;height:1px;background:rgba(241,237,229,.25)}
.s38-mark{position:absolute;left:var(--x);top:44cqh;height:15cqh;width:1px;background:var(--old-amber)}
.s38-mark.new{background:var(--cyan);left:var(--x2)}.s38-mark.new b{left:auto;right:0}.s38-mark.new span{left:auto;right:0;text-align:right}
.s38-mark b{position:absolute;left:0;top:-7cqh;font:800 clamp(18px,3.2cqw,34px)/.8 var(--font-display);letter-spacing:-.04em;white-space:nowrap}
.s38-mark span{position:absolute;left:0;top:16cqh;font:400 8px/1.3 var(--font-mono);color:rgba(241,237,229,.55);white-space:nowrap}
.s38-diff{position:absolute;left:32%;right:28%;top:58cqh;height:1px;background:var(--old-amber);z-index:5}
.s38-diff:after{content:"108 743";position:absolute;left:50%;top:-2.8cqh;transform:translateX(-50%);font:400 8px/1.2 var(--font-mono);color:var(--old-amber);white-space:nowrap}
.s38-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s38-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s38-title{font-size:clamp(31px,8.4cqw,48px)}.s38-mark{top:35cqh;height:13cqh}.s38-mark b{font-size:18px}.s38-diff{left:32%;right:28%}.s38-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s38-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p38-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p38',n:'38',title:'Разница'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s38';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s38-kicker mono">38 · разница</div><div class="s38-side">не сумма<br>31.12.2026</div><h2 class="s38-title">Разница.<br><em>108 743.</em></h2><div class="s38-axis"></div><div class="s38-mark" style="--x:28%"><b>341 634</b><span>старая</span></div><div class="s38-mark new" style="--x2:78%"><b>450 377</b><span>новая</span></div><div class="s38-diff"></div><div class="s38-foot"><span><b>450 377</b> новая</span><span><b>−341 634</b> старая</span><span><b>=108 743</b> разница</span></div>`;
 const marks=[...scene.querySelectorAll('.s38-mark')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s38-kicker,.s38-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s38-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s38-axis'),{scaleX:0,transformOrigin:'left',duration:.8,ease:'power2.inOut'},.25).from(marks,{scaleY:0,transformOrigin:'bottom',duration:.6,stagger:.25,ease:'expo.out'},.5).from(scene.querySelector('.s38-diff'),{scaleX:0,transformOrigin:'left',duration:.8,ease:'power2.out'},1.0).from(scene.querySelector('.s38-foot'),{opacity:0,duration:.35},1.5);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(marks,{opacity:.55,duration:.9,stagger:.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

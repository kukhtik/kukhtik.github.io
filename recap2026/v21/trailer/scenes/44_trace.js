const CSS=`
.s44{background:#050506;color:var(--cool-paper)}
.s44-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s44-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s44-title em{font-style:normal;color:var(--cyan)}
.s44-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.4);text-transform:uppercase}
.s44-line{position:absolute;left:7cqw;right:var(--safe-r);top:52cqh;height:1px;background:linear-gradient(90deg,transparent,rgba(46,230,255,.6),transparent);z-index:4}
.s44-dot{position:absolute;top:50%;width:6px;height:6px;border-radius:50%;background:var(--old-amber);transform:translateY(-50%)}
.s44-dot.new{background:var(--cyan);box-shadow:0 0 14px var(--cyan)}
.s44-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.12);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s44-copy b{color:var(--cool-paper);font-weight:500}
@media(max-width:620px){.s44-title{font-size:clamp(31px,8.4cqw,48px)}.s44-line{top:51cqh}.s44-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s44-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p44-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p44',n:'44',title:'След'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s44';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s44-kicker mono">44 · след</div><div class="s44-side">после 46 кадров<br>31.12.2026</div><h2 class="s44-title">Тонкая<br><em>линия.</em></h2><div class="s44-line"></div><i class="s44-dot" style="left:28%"></i><i class="s44-dot new" style="left:76%"></i><div class="s44-copy"><span><b>1</b> линия</span><span><b>2</b> точки</span><span>след</span></div>`;
 const line=scene.querySelector('.s44-line'),dots=[...scene.querySelectorAll('.s44-dot')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s44-kicker,.s44-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s44-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(line,{scaleX:0,transformOrigin:'left',duration:.8,ease:'power2.inOut'},.3).from(dots,{scale:0,opacity:0,duration:.35,stagger:.2,ease:'back.out(1.5)'},.75).from(scene.querySelector('.s44-copy'),{opacity:0,duration:.35},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(dots,{opacity:.5,duration:.9,stagger:.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

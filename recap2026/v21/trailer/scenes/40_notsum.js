const CSS=`
.s40{background:#070504;color:var(--old-paper)}
.s40-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s40-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s40-title em{font-style:normal;color:var(--old-amber)}
.s40-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s40-split{position:absolute;left:7cqw;right:var(--safe-r);top:44cqh;bottom:21cqh;display:grid;grid-template-columns:1fr 1fr;gap:10cqw}
.s40-col{position:relative;border-left:1px solid rgba(241,237,229,.22);padding-left:1.6cqw;display:flex;flex-direction:column;justify-content:center;gap:2cqh}
.s40-col.new{border-color:rgba(46,230,255,.3)}
.s40-col b{font:800 clamp(24px,4.6cqw,52px)/.8 var(--font-display);letter-spacing:-.05em;color:var(--old-paper)}
.s40-col.new b{color:var(--cyan)}
.s40-col span{font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase;max-width:20ch}
.s40-seam{position:absolute;left:50%;top:39cqh;bottom:19cqh;width:1px;background:linear-gradient(180deg,transparent,var(--old-amber),transparent);z-index:5}
.s40-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s40-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s40-title{font-size:clamp(31px,8.4cqw,48px)}.s40-split{top:43cqh;bottom:25cqh;gap:4cqw}.s40-col b{font-size:28px}.s40-col span{font-size:6.5px}.s40-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s40-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p40-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p40',n:'40',title:'Не сумма'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s40';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s40-kicker mono">40 · не сумма</div><div class="s40-side">два контура<br>31.12.2026</div><h2 class="s40-title">Не<br><em>сумма.</em></h2><div class="s40-seam"></div><div class="s40-split"><div class="s40-col old"><b>341 634</b><span>старая · своя память</span><span>своя очередь</span></div><div class="s40-col new"><b>450 377</b><span>новая · своя шина</span><span>своя стая</span></div></div><div class="s40-foot"><span><b>2</b> контура</span><span><b>0</b> общего итога</span><span>только шов</span></div>`;
 const cols=[...scene.querySelectorAll('.s40-col')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s40-kicker,.s40-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s40-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(cols,{opacity:0,x:-18,duration:.6,stagger:.15,ease:'power2.out'},.25).from(scene.querySelector('.s40-seam'),{scaleY:0,transformOrigin:'top',duration:.8,ease:'expo.out'},.5).from(scene.querySelector('.s40-foot'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelector('.s40-seam'),{opacity:.45,duration:1.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

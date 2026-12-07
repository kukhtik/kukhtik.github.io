const CSS=`
.s32{background:#080604;color:var(--old-paper)}
.s32-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s32-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s32-title em{font-style:normal;color:var(--old-amber)}
.s32-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s32-axes{position:absolute;left:7cqw;right:var(--safe-r);top:43cqh;bottom:20cqh;display:grid;grid-template-columns:1fr 1fr;gap:7cqw}
.s32-axis{position:relative;border-left:1px solid rgba(241,237,229,.2);border-bottom:1px solid rgba(241,237,229,.2);padding-left:1.4cqw}
.s32-axis.new{border-color:rgba(46,230,255,.25)}
.s32-row{position:relative;height:8cqh;border-bottom:1px solid rgba(241,237,229,.08);display:flex;align-items:center;justify-content:space-between;gap:1cqw;font:400 8px/1.3 var(--font-mono);text-transform:uppercase;color:rgba(241,237,229,.5)}
.s32-row b{color:var(--old-paper);font-weight:500;font-size:clamp(12px,1.7cqw,18px)}
.s32-axis.new .s32-row b{color:var(--cyan)}
.s32-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s32-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s32-title{font-size:clamp(31px,8.4cqw,48px)}.s32-axes{top:42cqh;bottom:24cqh;gap:3cqw}.s32-row{height:7cqh;font-size:6.5px}.s32-row b{font-size:12px}.s32-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s32-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p32-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p32',n:'32',title:'Что не изменилось'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s32';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s32-kicker mono">32 · что не изменилось</div><div class="s32-side">три оси<br>31.12.2026</div><h2 class="s32-title">Не всё<br><em>выросло.</em></h2><div class="s32-axes"><div class="s32-axis old"><div class="s32-row"><span>сообщения</span><b>341 634</b></div><div class="s32-row"><span>коммиты</span><b>1 884</b></div><div class="s32-row"><span>кэш</span><b>24,68 млрд</b></div></div><div class="s32-axis new"><div class="s32-row"><span>сообщения</span><b>450 377</b></div><div class="s32-row"><span>коммиты</span><b>6 619</b></div><div class="s32-row"><span>кэш</span><b>21,94 млрд</b></div></div></div><div class="s32-foot"><span><b>3</b> общих оси</span><span>разные числа</span><span>не сумма</span></div>`;
 const rows=[...scene.querySelectorAll('.s32-row')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s32-kicker,.s32-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s32-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelectorAll('.s32-axis'),{opacity:0,x:-16,duration:.6,stagger:.12,ease:'power2.out'},.25).from(rows,{opacity:0,y:8,duration:.35,stagger:.09,ease:'power2.out'},.55).from(scene.querySelector('.s32-foot'),{opacity:0,duration:.35},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(rows,{opacity:.55,duration:.8,stagger:.08,yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

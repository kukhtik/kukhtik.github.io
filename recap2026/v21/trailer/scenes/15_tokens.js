const CSS=`
.s15{background:#070504;color:var(--old-paper)}
.s15-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s15-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s15-title em{font-style:normal;color:var(--old-amber)}
.s15-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s15-tanks{position:absolute;left:7cqw;right:var(--safe-r);top:43cqh;bottom:21cqh;display:flex;align-items:flex-end;justify-content:space-around;gap:4cqw;border-bottom:1px solid rgba(241,237,229,.25)}
.s15-tank{position:relative;width:18cqw;height:100%;border:1px solid rgba(241,237,229,.2);background:rgba(241,237,229,.03);overflow:hidden}
.s15-tank i{position:absolute;left:0;right:0;bottom:0;height:var(--h);background:var(--old-amber);transform-origin:bottom}
.s15-tank:nth-child(2) i{background:rgba(46,230,255,.55)}
.s15-tank:nth-child(3) i{background:rgba(46,230,255,.25)}
.s15-tank b{position:absolute;left:1cqw;top:1cqh;font:400 8px/1.2 var(--font-mono);color:rgba(241,237,229,.75);text-transform:uppercase;z-index:2}
.s15-tank span{position:absolute;left:1cqw;bottom:1cqh;z-index:2;font:800 clamp(18px,3.2cqw,34px)/.8 var(--font-display);letter-spacing:-.04em}
.s15-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s15-copy b{color:var(--old-paper);font-weight:500}
.s15-copy .new{color:var(--cyan)}
@media(max-width:620px){.s15-title{font-size:clamp(31px,8.4cqw,48px)}.s15-tanks{top:42cqh;bottom:25cqh;gap:2cqw}.s15-tank{width:23cqw}.s15-tank span{font-size:18px}.s15-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s15-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p15-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p15',n:'15',title:'Токены'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s15';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s15-kicker mono">15 · токены</div><div class="s15-side">объём, не рейтинг<br>31.12.2026</div><h2 class="s15-title">Три бака.<br><em>Одна шкала.</em></h2><div class="s15-tanks"><div class="s15-tank old"><b>старая</b><i style="--h:91.8%"></i><span>26,59</span></div><div class="s15-tank new"><b>новая · Hermes</b><i style="--h:86.3%"></i><span>25,0</span></div><div class="s15-tank new"><b>все контуры</b><i style="--h:100%"></i><span>28,97</span></div></div><div class="s15-copy"><span><b>млрд токенов</b></span><span>26,59 / 25,0 / 28,97</span><span class="new">Codex внутри</span></div>`;
 const fills=[...scene.querySelectorAll('.s15-tank i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s15-kicker,.s15-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s15-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelectorAll('.s15-tank'),{opacity:0,y:20,duration:.5,stagger:.1},.25).from(fills,{scaleY:0,duration:1.0,stagger:.15,ease:'expo.out'},.55).from(scene.querySelector('.s15-copy'),{opacity:0,duration:.35},1.5);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(fills,{opacity:.7,duration:1.4,stagger:.1,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

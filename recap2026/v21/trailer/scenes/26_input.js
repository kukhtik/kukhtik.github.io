const CSS=`
.s26{background:#070709;color:var(--cool-paper)}
.s26-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s26-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s26-title em{font-style:normal;color:var(--cyan)}
.s26-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s26-funnels{position:absolute;left:7cqw;right:var(--safe-r);top:45cqh;bottom:21cqh;display:flex;align-items:center;justify-content:space-around}
.s26-funnel{position:relative;width:30cqw;height:26cqh;border-top:1px solid rgba(238,244,248,.3);border-left:1px solid rgba(238,244,248,.2);border-right:1px solid rgba(238,244,248,.2);clip-path:polygon(0 0,100% 0,62% 100%,38% 100%)}
.s26-funnel i{position:absolute;left:0;right:0;bottom:0;height:var(--h);background:linear-gradient(180deg,var(--old-amber),rgba(255,91,46,.15));transform-origin:bottom}
.s26-funnel.new i{background:linear-gradient(180deg,var(--cyan),rgba(46,230,255,.12))}
.s26-funnel b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:800 clamp(16px,3.1cqw,32px)/.8 var(--font-display);z-index:2;color:#160f0a;white-space:nowrap}
.s26-funnel.new b{color:#051a22}
.s26-lbl{position:absolute;left:7cqw;right:var(--safe-r);top:73cqh;display:flex;justify-content:space-around;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.55);text-transform:uppercase}
.s26-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s26-foot b{color:var(--cyan);font-weight:500}
@media(max-width:620px){.s26-title{font-size:clamp(31px,8.4cqw,48px)}.s26-funnels{top:44cqh;bottom:24cqh}.s26-funnel{width:38cqw;height:22cqh}.s26-funnel b{font-size:16px}.s26-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s26-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p26-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p26',n:'26',title:'Вход'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s26';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s26-kicker mono">26 · вход</div><div class="s26-side">input-токены<br>31.12.2026</div><h2 class="s26-title">Две воронки.<br><em>Разный вход.</em></h2><div class="s26-funnels"><div class="s26-funnel old"><i style="--h:2%"></i><b>57,38 млн</b></div><div class="s26-funnel new"><i style="--h:100%"></i><b>2,86 млрд</b></div></div><div class="s26-lbl"><span>старая</span><span>новая</span></div><div class="s26-foot"><span><b>×49,8</b> вход</span><span><b>2,86</b> млрд у новой</span><span>не сумма</span></div>`;
 const fills=[...scene.querySelectorAll('.s26-funnel i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s26-kicker,.s26-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s26-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelectorAll('.s26-funnel'),{opacity:0,y:16,duration:.6,stagger:.12,ease:'power2.out'},.25).from(fills,{scaleY:0,transformOrigin:'bottom',duration:1.0,stagger:.2,ease:'expo.out'},.55).from(scene.querySelector('.s26-foot'),{opacity:0,duration:.35},1.5);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(fills,{opacity:.6,duration:1.2,stagger:.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

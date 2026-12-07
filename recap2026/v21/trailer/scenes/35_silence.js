const CSS=`
.s35{background:#030304;color:rgba(238,244,248,.75)}
.s35-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:rgba(238,244,248,.6)}
.s35-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em;color:var(--cool-paper)}
.s35-title em{font-style:normal;color:rgba(46,230,255,.7)}
.s35-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.35);text-transform:uppercase}
.s35-screens{position:absolute;left:7cqw;right:var(--safe-r);top:43cqh;bottom:21cqh;display:grid;grid-template-columns:1fr 1fr;gap:6cqw;align-items:center}
.s35-screen{height:26cqh;border:1px solid rgba(238,244,248,.16);background:#050506;position:relative;overflow:hidden}
.s35-screen:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(238,244,248,.06) 0 1px,transparent 1px 8px);opacity:.4}
.s35-screen:after{content:"";position:absolute;left:8%;right:8%;bottom:12%;height:1px;background:rgba(238,244,248,.18)}
.s35-screen b{position:absolute;left:1.4cqw;top:1.2cqh;font:400 7px/1.2 var(--font-mono);color:rgba(238,244,248,.4);text-transform:uppercase}
.s35-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.12);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.4);text-transform:uppercase}
.s35-foot b{color:rgba(238,244,248,.75);font-weight:500}
@media(max-width:620px){.s35-title{font-size:clamp(31px,8.4cqw,48px)}.s35-screens{top:42cqh;bottom:24cqh;gap:3cqw}.s35-screen{height:23cqh}.s35-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s35-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p35-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p35',n:'35',title:'Тишина'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s35';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s35-kicker mono">35 · тишина</div><div class="s35-side">без сигнала<br>31.12.2026</div><h2 class="s35-title">Обе<br><em>молчат.</em></h2><div class="s35-screens"><div class="s35-screen"><b>старая</b></div><div class="s35-screen"><b>новая</b></div></div><div class="s35-foot"><span><b>02</b> экрана</span><span><b>0</b> сигналов</span><span>пауза</span></div>`;
 const screens=[...scene.querySelectorAll('.s35-screen')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s35-kicker,.s35-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s35-title'),{opacity:0,y:16,duration:.7,ease:'power2.out'},.1).from(screens,{opacity:0,scale:.94,duration:1.0,stagger:.15,ease:'power2.out'},.3).from(scene.querySelector('.s35-foot'),{opacity:0,duration:.4},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelectorAll('.s35-screen'),{opacity:.55,duration:2.0,stagger:.3,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

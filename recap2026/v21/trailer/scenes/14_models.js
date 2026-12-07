const CSS=`
.s14{background:#070709;color:var(--cool-paper)}
.s14-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s14-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s14-title em{font-style:normal;color:var(--cyan)}
.s14-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s14-bars{position:absolute;left:7cqw;right:var(--safe-r);top:45cqh;bottom:20cqh;display:flex;flex-direction:column;justify-content:space-around}
.s14-row{display:grid;grid-template-columns:12cqw 1fr 12cqw;align-items:center;gap:2cqw}
.s14-row span{font:400 8px/1.3 var(--font-mono);color:rgba(238,244,248,.55);text-transform:uppercase}
.s14-row b{font:400 8px/1.3 var(--font-mono);color:var(--cool-paper);text-align:right}
.s14-track{height:2.6cqh;background:rgba(238,244,248,.08);overflow:hidden}
.s14-track i{display:block;height:100%;width:var(--w);background:var(--old-amber);transform-origin:left}
.s14-row.new .s14-track i{background:var(--cyan)}
.s14-row.new b{color:var(--cyan)}
.s14-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s14-copy b{color:var(--cool-paper);font-weight:500}
.s14-copy .hot{color:var(--cyan)}
@media(max-width:620px){.s14-title{font-size:clamp(31px,8.4cqw,48px)}.s14-bars{top:43cqh;bottom:24cqh}.s14-row{grid-template-columns:17cqw 1fr 17cqw;gap:1.2cqw}.s14-row span,.s14-row b{font-size:7px}.s14-track{height:2.2cqh}.s14-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s14-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p14-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p14',n:'14',title:'Модели'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s14';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s14-kicker mono">14 · модели</div><div class="s14-side">API-вызовы<br>31.12.2026</div><h2 class="s14-title">Один срез.<br><em>Разная ширина.</em></h2><div class="s14-bars"><div class="s14-row old"><span>старая</span><div class="s14-track"><i style="--w:2.7%"></i></div><b>4 824</b></div><div class="s14-row new"><span>новая</span><div class="s14-track"><i style="--w:100%"></i></div><b>179 618</b></div></div><div class="s14-copy"><span><b>×37,2</b> вызовов</span><span><b>DeepSeek</b> 58,0 % у новой</span><span>не сумма</span></div>`;
 const bars=[...scene.querySelectorAll('.s14-track i')];
 const tl=gsap.timeline({paused:true});
 gsap.set(bars,{scaleX:0});
 tl.from(scene.querySelector('.s14-kicker,.s14-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s14-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).to(bars,{scaleX:1,duration:1.0,stagger:.15,ease:'expo.out'},.35).from(scene.querySelector('.s14-copy'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(bars[1],{opacity:.65,duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

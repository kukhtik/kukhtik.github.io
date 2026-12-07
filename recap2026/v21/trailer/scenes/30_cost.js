const CSS=`
.s30{background:var(--old-paper);color:#160f0a}
.s30-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:#a53418}
.s30-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s30-title em{font-style:normal;color:#a53418}
.s30-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(22,15,10,.5);text-transform:uppercase}
.s30-sheet{position:absolute;left:7cqw;right:var(--safe-r);top:43cqh;bottom:21cqh;border-top:1px solid rgba(22,15,10,.25);border-bottom:1px solid rgba(22,15,10,.25);display:flex;align-items:center;justify-content:space-between;padding:0 2cqw}
.s30-zero{font:800 clamp(90px,21cqw,280px)/.65 var(--font-display);letter-spacing:-.1em;color:#160f0a}
.s30-note{flex:0 0 27cqw;max-width:27cqw;font:400 8px/1.5 var(--font-mono);color:rgba(22,15,10,.55);text-transform:uppercase}
.s30-note b{display:block;color:#160f0a;font-weight:500;font-size:clamp(12px,2cqw,20px);line-height:1.1;margin-bottom:1cqh}
.s30-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(22,15,10,.2);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(22,15,10,.55);text-transform:uppercase}
.s30-foot b{color:#160f0a;font-weight:500}
@media(max-width:620px){.s30-title{font-size:clamp(31px,8.4cqw,48px)}.s30-sheet{top:41cqh;bottom:25cqh;padding:0}.s30-zero{font-size:100px}.s30-note{font-size:7px;flex-basis:30cqw;max-width:30cqw}.s30-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s30-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p30-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p30',n:'30',title:'Стоимость'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s30';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s30-kicker mono">30 · стоимость</div><div class="s30-side">free tier / локально<br>31.12.2026</div><h2 class="s30-title">Счёт<br><em>пустой.</em></h2><div class="s30-sheet"><div class="s30-zero">$0</div><div class="s30-note"><b>Не считаем деньгами.</b>Ни подписок, ни выдуманных тарифов. Только токены и время.</div></div><div class="s30-foot"><span><b>$0</b> прямых расходов</span><span><b>free tier</b> / локально</span><span>не оценка</span></div>`;
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s30-kicker,.s30-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s30-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s30-sheet'),{clipPath:'inset(0 100% 0 0)',duration:.8,ease:'expo.out'},.25).from(scene.querySelector('.s30-zero'),{opacity:0,scale:.8,duration:.6,ease:'back.out(1.5)'},.55).from(scene.querySelector('.s30-note'),{opacity:0,x:14,duration:.45,ease:'power2.out'},.9).from(scene.querySelector('.s30-foot'),{opacity:0,duration:.35},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelector('.s30-zero'),{opacity:.7,duration:1.8,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

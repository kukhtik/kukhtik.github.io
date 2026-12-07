const CSS=`
.s27{background:#06080b;color:var(--cool-paper)}
.s27-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s27-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s27-title em{font-style:normal;color:var(--cyan)}
.s27-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s27-grid{position:absolute;left:7cqw;right:var(--safe-r);top:42cqh;bottom:20cqh;display:grid;grid-template-columns:repeat(16,1fr);gap:.4cqw;align-content:end}
.s27-grid i{display:block;height:2.3cqh;background:rgba(46,230,255,.45);opacity:.8}
.s27-grid i:nth-child(7n){background:var(--cool-paper)}
.s27-num{position:absolute;right:var(--safe-r);top:34cqh;z-index:7;text-align:right;font:800 clamp(34px,7cqw,86px)/.8 var(--font-display);letter-spacing:-.07em}
.s27-num small{display:block;font:400 8px/1.3 var(--font-mono);color:var(--cyan);letter-spacing:.1em;text-transform:uppercase;margin-top:1cqh}
.s27-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s27-foot b{color:var(--cyan);font-weight:500}
@media(max-width:620px){.s27-title{font-size:clamp(31px,8.4cqw,48px)}.s27-grid{top:42cqh;bottom:24cqh;grid-template-columns:repeat(10,1fr)}.s27-num{top:36cqh;font-size:38px}.s27-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s27-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p27-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p27',n:'27',title:'Модельные вызовы'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s27';root.replaceChildren(scene);
 const cells=Array.from({length:107},()=>'<i></i>').join('');
 scene.innerHTML=`<div class="s27-kicker mono">27 · модельные вызовы</div><div class="s27-side">107 228 вызовов<br>1 клетка = 1 000</div><h2 class="s27-title">Карта<br><em>запросов.</em></h2><div class="s27-num">107 228<small>модельных вызовов</small></div><div class="s27-grid">${cells}</div><div class="s27-foot"><span><b>107 228</b> вызовов</span><span><b>107</b> клеток</span><span>новая</span></div>`;
 const cs=[...scene.querySelectorAll('.s27-grid i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s27-kicker,.s27-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s27-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(cs,{opacity:0,y:-8,duration:.35,stagger:.012,ease:'power2.out'},.3).from(scene.querySelector('.s27-num'),{opacity:0,x:18,duration:.5,ease:'power2.out'},.6).from(scene.querySelector('.s27-foot'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(cs,{opacity:.45,duration:.6,stagger:{each:.01,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

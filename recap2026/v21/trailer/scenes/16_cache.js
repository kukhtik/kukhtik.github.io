const CSS=`
.s16{background:radial-gradient(75% 80% at 50% 48%,#071821,#05080d 70%);color:var(--cool-paper)}
.s16-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s16-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s16-title em{font-style:normal;color:var(--cyan)}
.s16-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s16-arcs{position:absolute;left:50%;top:52%;width:64cqw;height:64cqw;transform:translate(-50%,-50%);z-index:4}
.s16-arc{position:absolute;inset:0;transform:rotate(-90deg)}
.s16-arc circle{fill:none;stroke-width:2;stroke-linecap:square}
.s16-arc.old circle{stroke:rgba(255,91,46,.85)}
.s16-arc.new circle{stroke:rgba(46,230,255,.85)}
.s16-lbl{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;z-index:6}
.s16-lbl b{display:block;font:800 clamp(40px,8cqw,92px)/.8 var(--font-display);letter-spacing:-.07em}
.s16-lbl span{display:block;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.55);text-transform:uppercase;margin-top:1.2cqh}
.s16-legend{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s16-legend b{color:var(--cyan);font-weight:500}
.s16-legend .old{color:var(--old-amber)}
@media(max-width:620px){.s16-title{font-size:clamp(31px,8.4cqw,48px)}.s16-arcs{width:78cqw;height:78cqw;top:54%}.s16-lbl b{font-size:46px}.s16-legend{font-size:7px;flex-wrap:wrap;gap:.5em}.s16-legend span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p16-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p16',n:'16',title:'Кэш'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s16';root.replaceChildren(scene);
 const svg=(id,color)=>`<svg class="s16-arc ${id}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" data-color="${color}"/></svg>`;
 scene.innerHTML=`<div class="s16-kicker mono">16 · кэш</div><div class="s16-side">чтение из памяти<br>31.12.2026</div><h2 class="s16-title">Не читать<br><em>заново.</em></h2><div class="s16-arcs">${svg('old')}${svg('new')}<div class="s16-lbl"><b>93,3 %</b><span>старая / 88,5 % у новой</span></div></div><div class="s16-legend"><span class="old"><b>24,68</b> млрд · 93,3 %</span><span><b>21,94</b> млрд · 88,5 %</span><span><b>×7,7</b> кэш/вход</span></div>`;
 const oldC=scene.querySelector('.s16-arc.old circle'), newC=scene.querySelector('.s16-arc.new circle');
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s16-kicker,.s16-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s16-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).fromTo(oldC,{strokeDashoffset:100},{strokeDashoffset:6.7,duration:1.2,ease:'power2.inOut'},.35).fromTo(newC,{strokeDashoffset:100},{strokeDashoffset:11.5,duration:1.2,ease:'power2.inOut'},.55).from(scene.querySelector('.s16-lbl'),{opacity:0,scale:.85,duration:.5,ease:'power2.out'},1.0).from(scene.querySelector('.s16-legend'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to([oldC,newC],{opacity:.6,duration:1.4,stagger:.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

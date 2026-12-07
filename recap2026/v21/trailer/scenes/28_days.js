const CSS=`
.s28{background:#080604;color:var(--old-paper)}
.s28-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s28-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s28-title em{font-style:normal;color:var(--old-amber)}
.s28-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s28-cal{position:absolute;left:7cqw;right:var(--safe-r);top:45cqh;bottom:20cqh;display:grid;grid-template-columns:repeat(31,1fr);grid-template-rows:repeat(12,1fr);gap:.25cqw}
.s28-cal i{background:rgba(241,237,229,.07);border:1px solid rgba(241,237,229,.05)}
.s28-cal i.on{background:rgba(255,91,46,.6);border-color:rgba(255,91,46,.7)}
.s28-cal i.on:nth-child(7n){background:rgba(202,255,74,.55)}
.s28-num{position:absolute;right:var(--safe-r);top:34cqh;z-index:7;text-align:right;font:800 clamp(34px,7cqw,86px)/.8 var(--font-display);letter-spacing:-.07em}
.s28-num small{display:block;font:400 8px/1.3 var(--font-mono);color:var(--old-amber);letter-spacing:.1em;text-transform:uppercase;margin-top:1cqh}
.s28-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s28-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s28-title{font-size:clamp(31px,8.4cqw,48px)}.s28-cal{top:44cqh;bottom:24cqh;grid-template-columns:repeat(20,1fr);grid-template-rows:repeat(19,1fr);gap:.3cqw}.s28-num{top:37cqh;font-size:38px}.s28-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s28-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p28-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p28',n:'28',title:'Дни'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s28';root.replaceChildren(scene);
 let cells='';for(let i=0;i<365;i++)cells+=`<i class="${i<97?'on':''}"></i>`;
 scene.innerHTML=`<div class="s28-kicker mono">28 · дни</div><div class="s28-side">97 активных / 365<br>1 клетка = день</div><h2 class="s28-title">Не весь год.<br><em>97 дней.</em></h2><div class="s28-num">97 / 365<small>активных дней</small></div><div class="s28-cal">${cells}</div><div class="s28-foot"><span><b>97</b> дней с работой</span><span><b>365</b> клеток</span><span>старая</span></div>`;
 const on=[...scene.querySelectorAll('.s28-cal i.on')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s28-kicker,.s28-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s28-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s28-num'),{opacity:0,x:18,duration:.5,ease:'power2.out'},.25).from(on,{opacity:0,scale:.4,duration:.35,stagger:.018,ease:'power2.out'},.45).from(scene.querySelector('.s28-foot'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(on,{opacity:.45,duration:.7,stagger:{each:.02,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

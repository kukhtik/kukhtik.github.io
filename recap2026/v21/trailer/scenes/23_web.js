const CSS=`
.s23{background:#06080b;color:var(--cool-paper)}
.s23-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s23-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s23-title em{font-style:normal;color:var(--cyan)}
.s23-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s23-field{position:absolute;left:50%;top:51%;width:48cqw;height:48cqw;transform:translate(-50%,-50%);border:1px dashed rgba(46,230,255,.25);border-radius:50%}
.s23-dot{position:absolute;width:4px;height:4px;border-radius:50%;background:rgba(46,230,255,.55);left:calc(50% + var(--x));top:calc(50% + var(--y));transform:translate(-50%,-50%)}
.s23-dot.hot{background:var(--cool-paper);box-shadow:0 0 12px var(--cyan)}
.s23-nums{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s23-nums b{display:block;font:800 clamp(22px,4cqw,44px)/.8 var(--font-display);letter-spacing:-.05em;color:var(--cool-paper)}
.s23-nums .hot{color:var(--cyan)}
@media(max-width:620px){.s23-title{font-size:clamp(31px,8.4cqw,48px)}.s23-field{width:62cqw;height:62cqw;top:50%}.s23-nums{font-size:7px;flex-wrap:wrap;gap:.5em}.s23-nums b{font-size:24px}.s23-nums span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p23-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p23',n:'23',title:'Веб'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s23';root.replaceChildren(scene);
 let dots='';for(let i=0;i<208;i++){const a=i/208*Math.PI*2;const r=(i%11===0?42:30+(i%17));dots+=`<i class="s23-dot ${i%29===0?'hot':''}" style="--x:${Math.cos(a)*r}%;--y:${Math.sin(a)*r}%"></i>`}
 scene.innerHTML=`<div class="s23-kicker mono">23 · веб</div><div class="s23-side">4 330 визитов<br>208 доменов</div><h2 class="s23-title">Внешний<br><em>контур.</em></h2><div class="s23-field">${dots}</div><div class="s23-nums"><span><b>4 330</b> визитов</span><span><b>208</b> доменов</span><span class="hot"><b>0</b> внешних ошибок</span></div>`;
 const dotEls=[...scene.querySelectorAll('.s23-dot')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s23-kicker,.s23-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s23-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s23-field'),{scale:.7,opacity:0,duration:.7,ease:'expo.out'},.25).from(dotEls,{scale:0,opacity:0,duration:.35,stagger:{each:.006,from:'random'},ease:'back.out(1.4)'},.5).from(scene.querySelector('.s23-nums'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelectorAll('.s23-dot.hot'),{opacity:.4,duration:.8,stagger:.08,yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

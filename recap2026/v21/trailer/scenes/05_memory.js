const CSS = `
.s05{background:var(--old-paper);color:#160f0a}
.s05-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:#a53418}
.s05-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(22,15,10,.5);text-transform:uppercase}
.s05-title{position:absolute;left:7cqw;top:14cqh;z-index:6;font:800 clamp(38px,7.2cqw,92px)/.88 var(--font-display);letter-spacing:-.07em}
.s05-title em{font-style:normal;color:#a53418}
.s05-islands{position:absolute;left:7cqw;right:var(--safe-r);top:47cqh;bottom:17cqh;display:grid;grid-template-columns:1fr 1fr;gap:6cqw}
.s05-island{position:relative}
.s05-island h3{position:absolute;top:-2.6cqh;left:0;font:400 8px/1.3 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:rgba(22,15,10,.6)}
.s05-island.new h3{left:auto;right:0;color:rgba(5,20,26,.6)}
.s05-plates{position:absolute;left:0;right:0;top:1cqh;display:grid;grid-template-columns:repeat(5,1fr);gap:.7cqw}
.s05-island.new .s05-plates{left:auto;right:0}
.s05-plates i{display:block;height:3.2cqh;background:#1a120d;border:1px solid rgba(22,15,10,.3);transform-origin:bottom}
.s05-island.new .s05-plates i{background:#071a22;border-color:rgba(5,26,34,.3)}
.s05-ring{position:absolute;left:50%;bottom:0;width:20cqw;height:20cqw;transform:translateX(-50%);border-radius:50%;border:1px dashed rgba(22,15,10,.3)}
.s05-island.new .s05-ring{border-color:rgba(5,26,34,.35)}
.s05-ring i{position:absolute;width:4px;height:4px;border-radius:50%;background:#a53418;left:calc(50% + var(--x));top:calc(50% + var(--y));transform:translate(-50%,-50%)}
.s05-island.new .s05-ring i{background:#087f9c}
.s05-ring b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:800 clamp(22px,4.4cqw,48px)/.8 var(--font-display);letter-spacing:-.05em;color:#160f0a}
.s05-island.new .s05-ring b{color:#051a22}
.s05-nums{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:6;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(22,15,10,.2);padding-top:1.6cqh;font:400 8px/1.4 var(--font-mono);color:rgba(22,15,10,.6);text-transform:uppercase}
.s05-nums b{color:#160f0a;font-weight:500}
.s05-nums .new{color:#075f75}
@media(max-width:620px){.s05-title{font-size:clamp(31px,8.4cqw,48px);max-width:14ch}.s05-islands{top:43cqh;bottom:23cqh;gap:3cqw}.s05-plates i{height:2.6cqh}.s05-ring{width:26cqw;height:26cqw}.s05-ring b{font-size:26px}.s05-nums{font-size:7px;flex-wrap:wrap;gap:.5em}.s05-nums span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p05-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p05',n:'05',title:'Проекты'};
function ringDots(n){let out='';for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2;const x=Math.cos(a)*48;const y=Math.sin(a)*48;out+=`<i style="--x:${x.toFixed(2)}%;--y:${y.toFixed(2)}%"></i>`}return out}
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s05';root.replaceChildren(scene);
 const plates=(n)=>Array.from({length:n},()=>'<i></i>').join('');
 scene.innerHTML=`<div class="s05-kicker mono">05 · проекты</div><div class="s05-side">светлая сторона года<br>31.12.2026</div><h2 class="s05-title">Два архипелага.<br><em>Не один.</em></h2><div class="s05-islands"><div class="s05-island old"><h3>старая / 14 локальных</h3><div class="s05-plates">${plates(14)}</div><div class="s05-ring">${ringDots(59)}<b>59</b></div></div><div class="s05-island new"><h3>новая / 25 локальных</h3><div class="s05-plates">${plates(25)}</div><div class="s05-ring">${ringDots(60)}<b>60</b></div></div></div><div class="s05-nums"><span><b>14</b> локальных</span><span><b>59</b> GitHub</span><span class="new"><b>25 / 60</b> · 58 новых</span></div>`;
 const oldPlates=[...scene.querySelectorAll('.s05-island.old .s05-plates i')];
 const newPlates=[...scene.querySelectorAll('.s05-island.new .s05-plates i')];
 const oldDots=[...scene.querySelectorAll('.s05-island.old .s05-ring i')];
 const newDots=[...scene.querySelectorAll('.s05-island.new .s05-ring i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s05-kicker,.s05-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s05-title'),{opacity:0,y:16,duration:.5,ease:'power2.out'},.1)
   .from(oldPlates,{y:24,opacity:0,duration:.45,stagger:.045,ease:'power2.out'},.3)
   .from(newPlates,{y:24,opacity:0,duration:.45,stagger:.03,ease:'power2.out'},.55)
   .from(oldDots,{scale:0,opacity:0,duration:.4,stagger:.012,ease:'back.out(1.4)'},.7)
   .from(newDots,{scale:0,opacity:0,duration:.4,stagger:.012,ease:'back.out(1.4)'},.9)
   .from(scene.querySelector('.s05-nums'),{opacity:0,duration:.35},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelectorAll('.s05-ring'),{rotate:8,duration:6,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

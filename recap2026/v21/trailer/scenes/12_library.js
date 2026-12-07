const CSS = `
.s12{background:var(--old-paper);color:#160f0a}
.s12-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:#a53418}
.s12-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(36px,6.8cqw,86px)/.9 var(--font-display);letter-spacing:-.07em}
.s12-title em{font-style:normal;color:#a53418}
.s12-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(22,15,10,.5);text-transform:uppercase}
.s12-shelves{position:absolute;left:7cqw;right:var(--safe-r);top:47cqh;bottom:18cqh;display:grid;grid-template-columns:1fr 1fr;gap:5cqw}
.s12-shelf{position:relative;border-bottom:1px solid rgba(22,15,10,.35);padding-bottom:1.4cqh}
.s12-shelf h3{position:absolute;top:-3cqh;left:0;font:400 8px/1.3 var(--font-mono);color:rgba(22,15,10,.55);text-transform:uppercase;letter-spacing:.08em}
.s12-shelf.new h3{left:auto;right:0;color:#075f75}
.s12-spines{position:absolute;left:0;right:0;bottom:1.8cqh;display:flex;align-items:flex-end;gap:2px;height:26cqh}
.s12-spines i{display:block;width:2.1%;height:var(--h);background:#1a120d;border:1px solid rgba(22,15,10,.25);transform-origin:bottom}
.s12-shelf.new .s12-spines i{background:#071a22;border-color:rgba(5,26,34,.3)}
.s12-spines i:nth-child(7n){background:#a53418}
.s12-shelf.new .s12-spines i:nth-child(7n){background:#087f9c}
.s12-num{position:absolute;left:0;bottom:-1.2cqh;font:800 clamp(24px,4.6cqw,52px)/.8 var(--font-display);letter-spacing:-.05em;color:#160f0a}
.s12-shelf.new .s12-num{left:auto;right:0;color:#075f75}
.s12-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(22,15,10,.2);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(22,15,10,.55);text-transform:uppercase}
.s12-foot b{color:#160f0a;font-weight:500}
@media(max-width:620px){.s12-title{font-size:clamp(31px,8.4cqw,48px)}.s12-shelves{top:41cqh;bottom:24cqh;gap:3cqw}.s12-spines{height:20cqh}.s12-num{font-size:28px}.s12-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s12-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p12-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p12',n:'12',title:'Библиотека'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s12';root.replaceChildren(scene);
 // 329 / 401 skill names, 1 spine = 10 names -> 33 / 40 spines.
 const spines=(n)=>Array.from({length:n},(_,i)=>`<i style="--h:${52+(i*17)%44}%"></i>`).join('');
 scene.innerHTML=`<div class="s12-kicker mono">12 · библиотека</div><div class="s12-side">676/329 raw<br>2 285/401 после фильтра</div><h2 class="s12-title">Полка.<br><em>Не склад.</em></h2><div class="s12-shelves"><div class="s12-shelf old"><h3>старая / 329 имён</h3><div class="s12-spines">${spines(33)}</div><span class="s12-num">329</span></div><div class="s12-shelf new"><h3>новая / 401 имя</h3><div class="s12-spines">${spines(40)}</div><span class="s12-num">401</span></div></div><div class="s12-foot"><span><b>1 корешок</b> = 10 имён</span><span><b>33 / 40</b> корешков</span><span>не расход</span></div>`;
 const a=[...scene.querySelectorAll('.s12-shelf.old i')], b=[...scene.querySelectorAll('.s12-shelf.new i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s12-kicker,.s12-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s12-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1)
   .from(a,{y:26,opacity:0,duration:.4,stagger:.018,ease:'power2.out'},.3)
   .from(b,{y:26,opacity:0,duration:.4,stagger:.015,ease:'power2.out'},.7)
   .from(scene.querySelectorAll('.s12-num'),{opacity:0,y:10,duration:.4,stagger:.1,ease:'power2.out'},1.05)
   .from(scene.querySelector('.s12-foot'),{opacity:0,duration:.35},1.25);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to([...a,...b],{y:-2,duration:.9,stagger:{each:.02,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

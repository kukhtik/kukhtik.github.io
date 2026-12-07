const CSS = `
.s04{background:#06080b;color:var(--cool-paper)}
.s04-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--cyan)}
.s04-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s04-title{position:absolute;left:7cqw;top:15cqh;z-index:6;font:800 clamp(38px,7.2cqw,92px)/.88 var(--font-display);letter-spacing:-.07em}
.s04-title em{font-style:normal;color:var(--cyan)}
.s04-grid{position:absolute;left:7cqw;right:var(--safe-r);top:44cqh;bottom:20cqh;display:grid;grid-template-columns:.7fr 2.6fr;gap:4cqw}
.s04-old{border-right:1px solid rgba(255,91,46,.35);position:relative}
.s04-old .rail{position:absolute;left:0;right:1.5cqw;top:50%;height:1px;background:rgba(255,91,46,.5)}
.s04-head{position:absolute;right:0;top:-4px;width:8px;height:8px;border-radius:50%;background:var(--old-amber);box-shadow:0 0 14px var(--old-amber)}
.s04-old .ticks{position:absolute;left:0;right:1.5cqw;top:50%;height:12cqh;display:flex;align-items:center;justify-content:space-between}
.s04-old .ticks i{width:1px;height:var(--h);background:rgba(255,91,46,.55);display:block}
.s04-new{position:relative}
.s04-lanes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(12,1fr);gap:.6cqw;align-items:stretch}
.s04-lane{position:relative;border-left:1px solid rgba(46,230,255,.22);overflow:hidden}
.s04-lane i{position:absolute;left:0;right:0;height:2px;background:var(--cyan);top:var(--p);opacity:.75}
.s04-lane:nth-child(3n) i{background:var(--emerald)}
.s04-nums{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:6;display:flex;justify-content:space-between;align-items:flex-end;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh}
.s04-nums b{display:block;font:800 clamp(22px,4.2cqw,48px)/.8 var(--font-display);letter-spacing:-.05em}
.s04-nums .old b{color:var(--old-amber)}.s04-nums .new b{color:var(--cyan)}
.s04-nums span{font:400 8px/1.3 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s04-nums .r{text-align:right}
.s04-nums .r em{font-style:normal;color:var(--cool-paper)}
@media(max-width:620px){.s04-title{font-size:clamp(38px,11cqw,58px)}.s04-grid{top:42cqh;bottom:25cqh;grid-template-columns:1fr;gap:2cqh}.s04-old{height:8cqh;border-right:0;border-bottom:1px solid rgba(255,91,46,.35)}.s04-old .rail{right:0;top:50%}.s04-old .ticks{right:0}.s04-new{height:18cqh}.s04-nums{font-size:7px;flex-wrap:wrap;gap:.5em}.s04-nums b{font-size:24px}}
`;
const style=document.createElement('style');style.id='scene-p04-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p04',n:'04',title:'Руки'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s04';root.replaceChildren(scene);
 let ticks='';for(let i=0;i<119;i++){ticks+=`<i style="--h:${.8+(i*13)%3}cqh"></i>`}
 // 213 505 calls; 1 packet = 1 000 => 214 packets over 12 lanes.
 let lanes='';for(let l=0;l<12;l++){let inner='';for(let k=0;k<18;k++){inner+=`<i style="--p:${5+k*5+l*2}%"></i>`}lanes+=`<div class="s04-lane">${inner}</div>`}
 scene.innerHTML=`<div class="s04-kicker mono">04 · руки</div><div class="s04-side">два контура<br>31.12.2026</div><h2 class="s04-title">Одна рука.<br><em>Коммутатор.</em></h2><div class="s04-grid"><div class="s04-old"><div class="rail"></div><i class="s04-head"></i><div class="ticks">${ticks}</div></div><div class="s04-new"><div class="s04-lanes">${lanes}</div></div></div><div class="s04-nums"><div class="old"><b>5 947</b><span>вызовов · terminal 57,4 %</span></div><div class="r new"><b>213 505</b><span>вызовов · 1 пакет = 1 000</span></div><div class="r"><em>×35,9</em><span>плотность</span></div></div>`;
 const oldTicks=[...scene.querySelectorAll('.s04-old .ticks i')];
 const packets=[...scene.querySelectorAll('.s04-lane i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s04-kicker,.s04-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s04-title'),{opacity:0,y:16,duration:.5,ease:'power2.out'},.1)
   .from(oldTicks,{scaleY:0,duration:.3,stagger:.01,ease:'power1.out'},.35)
   .from(scene.querySelectorAll('.s04-lane'),{scaleY:0,transformOrigin:'top',duration:.6,stagger:.04,ease:'expo.out'},.55)
   .from(packets,{opacity:0,y:-10,duration:.35,stagger:.004,ease:'power2.out'},.8)
   .from(scene.querySelector('.s04-nums'),{opacity:0,y:10,duration:.45,ease:'power2.out'},1.15);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>{
   const t=gsap.timeline({repeat:-1});
   t.to(packets,{y:10,duration:.8,stagger:{each:.008,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'},0)
    .to(scene.querySelector('.s04-head'),{x:-6,duration:1.2,yoyo:true,repeat:1,ease:'sine.inOut'},0);
   return t;
 },meta:{...meta,data}};
}

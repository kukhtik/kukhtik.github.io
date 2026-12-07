const CSS = `
.s06{background:#07060a;color:var(--cool-paper)}
.s06-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--cyan)}
.s06-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s06-title{position:absolute;left:7cqw;top:14cqh;z-index:6;font:800 clamp(36px,6.8cqw,86px)/.9 var(--font-display);letter-spacing:-.07em}
.s06-title em{font-style:normal;color:var(--cyan)}
.s06-racks{position:absolute;left:7cqw;right:var(--safe-r);top:47cqh;bottom:18cqh;display:grid;grid-template-columns:1fr 1fr;gap:6cqw}
.s06-rack{position:relative;display:grid;grid-template-columns:repeat(6,1fr);gap:.8cqw;align-content:start}
.s06-slot{height:3.4cqh;border:1px solid rgba(241,237,229,.18);background:rgba(241,237,229,.03);opacity:.35}
.s06-slot.on{border-color:rgba(255,91,46,.55);background:rgba(255,91,46,.22);opacity:1}
.s06-rack.new .s06-slot.on{border-color:rgba(46,230,255,.55);background:rgba(46,230,255,.16)}
.s06-rack h3{position:absolute;top:-3.2cqh;left:0;font:400 8px/1.3 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:rgba(238,244,248,.5)}
.s06-rack.new h3{left:auto;right:0;color:rgba(46,230,255,.7)}
.s06-total{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:6;display:flex;justify-content:space-between;align-items:flex-end;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.52);text-transform:uppercase}
.s06-total b{display:block;font:800 clamp(28px,5.2cqw,60px)/.8 var(--font-display);letter-spacing:-.05em;color:var(--old-paper)}
.s06-total .new b{color:var(--cyan)}
.s06-total span{display:block;margin-top:.8cqh}
.s06-seam{position:absolute;left:50%;top:40cqh;bottom:22cqh;width:1px;background:linear-gradient(180deg,transparent,rgba(46,230,255,.35),transparent);transform-origin:top;z-index:3}
@media(max-width:620px){.s06-title{font-size:clamp(36px,10.6cqw,54px)}.s06-racks{top:39cqh;bottom:25cqh;gap:3cqw}.s06-slot{height:2.4cqh}.s06-total{font-size:7px;flex-wrap:wrap;gap:.5em}.s06-total b{font-size:30px}.s06-seam{top:39cqh;bottom:27cqh}}
`;
const style=document.createElement('style');style.id='scene-p06-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p06',n:'06',title:'Профили'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s06';root.replaceChildren(scene);
 const oldSlots=Array.from({length:33},(_,i)=>`<i class="s06-slot ${i<25?'on':''}"></i>`).join('');
 const newSlots=Array.from({length:24},(_,i)=>`<i class="s06-slot ${i<21?'on':''}"></i>`).join('');
 scene.innerHTML=`<div class="s06-kicker mono">06 · профили</div><div class="s06-side">слоты, не карточки<br>31.12.2026</div><h2 class="s06-title">Две стойки.<br><em>Один шов.</em></h2><div class="s06-seam"></div><div class="s06-racks"><div class="s06-rack old"><h3>старая / 33 слота</h3>${oldSlots}</div><div class="s06-rack new"><h3>новая / 24 слота</h3>${newSlots}</div></div><div class="s06-total"><div><b>25 / 33</b><span>активных</span></div><div class="new"><b>21 / 24</b><span>активных</span></div><div><b>8</b><span>тёмных у старой</span></div></div>`;
 const lit=[...scene.querySelectorAll('.s06-slot.on')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s06-kicker,.s06-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s06-title'),{opacity:0,y:16,duration:.5,ease:'power2.out'},.1)
   .from(scene.querySelector('.s06-rack.old'),{opacity:0,x:-18,duration:.6,ease:'power2.out'},.25)
   .from(scene.querySelector('.s06-rack.new'),{opacity:0,x:18,duration:.6,ease:'power2.out'},.35)
   .from(scene.querySelector('.s06-seam'),{scaleY:0,duration:.7,ease:'expo.out'},.4)
   .from(lit,{opacity:0,scale:.6,duration:.35,stagger:.018,ease:'power2.out'},.65)
   .from(scene.querySelector('.s06-total'),{opacity:0,y:8,duration:.4,ease:'power2.out'},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(lit,{opacity:.55,duration:.8,stagger:{each:.02,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

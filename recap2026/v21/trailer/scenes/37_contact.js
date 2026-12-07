const CSS=`
.s37{background:#050508;color:var(--old-paper)}
.s37-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s37-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s37-title em{font-style:normal;color:var(--cyan)}
.s37-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s37-contact{position:absolute;left:7cqw;right:var(--safe-r);top:44cqh;bottom:21cqh;display:flex;align-items:center;justify-content:space-between;gap:2cqw}
.s37-screen{position:relative;width:27cqw;height:25cqh;border:1px solid rgba(241,237,229,.25);background:#080706}
.s37-screen.new{border-color:rgba(46,230,255,.35);background:#05080d}
.s37-screen i{position:absolute;left:8%;right:8%;height:1px;background:rgba(241,237,229,.2);top:var(--y)}
.s37-screen.new i{background:rgba(46,230,255,.35)}
.s37-wire{position:relative;flex:1;height:1px;background:rgba(255,91,46,.35)}
.s37-wire:before,.s37-wire:after{content:"";position:absolute;top:-4px;width:8px;height:8px;border-radius:50%;background:var(--old-amber);box-shadow:0 0 14px var(--old-amber)}
.s37-wire:before{left:0}.s37-wire:after{right:0;background:var(--cyan);box-shadow:0 0 14px var(--cyan)}
.s37-pulse{position:absolute;left:0;top:-3px;width:7px;height:7px;border-radius:50%;background:var(--old-paper);box-shadow:0 0 16px var(--cyan)}
.s37-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s37-foot b{color:var(--cool-paper);font-weight:500}
@media(max-width:620px){.s37-title{font-size:clamp(31px,8.4cqw,48px)}.s37-contact{top:43cqh;bottom:24cqh;gap:1cqw}.s37-screen{width:31cqw;height:21cqh}.s37-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s37-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p37-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p37',n:'37',title:'Контакт'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s37';root.replaceChildren(scene);
 const a=Array.from({length:5},(_,i)=>`<i style="--y:${22+i*14}%"></i>`).join(''); const b=Array.from({length:5},(_,i)=>`<i style="--y:${26+i*13}%"></i>`).join('');
 scene.innerHTML=`<div class="s37-kicker mono">37 · контакт</div><div class="s37-side">один провод<br>31.12.2026</div><h2 class="s37-title">Контакт.<br><em>Не слияние.</em></h2><div class="s37-contact"><div class="s37-screen old">${a}</div><div class="s37-wire"><i class="s37-pulse"></i></div><div class="s37-screen new">${b}</div></div><div class="s37-foot"><span><b>1</b> линия</span><span><b>2</b> машины</span><span>без суммы</span></div>`;
 const pulse=scene.querySelector('.s37-pulse'),wire=scene.querySelector('.s37-wire');
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s37-kicker,.s37-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s37-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelectorAll('.s37-screen'),{opacity:0,scale:.9,duration:.6,stagger:.12,ease:'power2.out'},.25).from(wire,{scaleX:0,duration:.8,ease:'power2.inOut'},.45).from(pulse,{opacity:0,scale:0,duration:.3},.9).from(scene.querySelector('.s37-foot'),{opacity:0,duration:.35},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.timeline({repeat:-1}).fromTo(pulse,{x:0,opacity:0},{x:()=>wire.clientWidth-7,opacity:1,duration:2.4,ease:'none'}).to(pulse,{opacity:0,duration:.2}),meta:{...meta,data}};
}

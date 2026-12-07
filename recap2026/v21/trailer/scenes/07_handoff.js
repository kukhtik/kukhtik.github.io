const CSS = `
.s07{background:#070504;color:var(--old-paper)}
.s07-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s07-title{position:absolute;left:7cqw;top:15cqh;z-index:7;font:800 clamp(36px,6.8cqw,86px)/.9 var(--font-display);letter-spacing:-.07em}
.s07-title em{font-style:normal;color:var(--old-amber)}
.s07-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s07-link{position:absolute;left:18cqw;right:18cqw;top:55cqh;height:18cqh;z-index:4}
.s07-link svg{width:100%;height:100%;overflow:visible}
.s07-link path{fill:none;stroke:rgba(255,91,46,.55);stroke-width:1.5;stroke-dasharray:4 5}
.s07-end{position:absolute;top:57cqh;width:32cqw;height:29cqh;transform:translateY(-50%);border:1px solid rgba(241,237,229,.22);background:#090705;overflow:hidden}
.s07-end.old{left:5cqw;border-color:rgba(255,91,46,.45)}
.s07-end.new{right:5cqw;border-color:rgba(46,230,255,.35);background:#05080d}
.s07-end b{position:absolute;left:2cqw;top:1.4cqh;font:400 8px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:rgba(241,237,229,.5)}
.s07-end.new b{color:var(--cyan)}
.s07-end i{position:absolute;left:2cqw;right:2cqw;height:1px;background:rgba(241,237,229,.18);top:var(--y)}
.s07-end.old i{background:rgba(255,91,46,.5)}
.s07-end.date{...}
.s07-date{position:absolute;bottom:1.6cqh;left:2cqw;font:800 clamp(16px,2.2cqw,26px)/1 var(--font-display);letter-spacing:-.04em;color:var(--old-paper)}
.s07-end.new .s07-date{right:2cqw;left:auto;color:var(--cyan)}
.s07-packet{position:absolute;width:7px;height:7px;border-radius:50%;background:var(--old-amber);z-index:8;box-shadow:0 0 14px var(--old-amber);top:58cqh;left:20cqw}
.s07-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.6cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s07-copy b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s07-title{font-size:clamp(31px,8.4cqw,48px)}.s07-end{width:40cqw;height:26cqh;top:52cqh}.s07-end.old{left:2cqw}.s07-end.new{right:2cqw}.s07-link{left:8cqw;right:8cqw;top:52cqh;height:26cqh}.s07-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s07-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p07-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p07',n:'07',title:'Передача'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s07';root.replaceChildren(scene);
 let o='',n='';for(let i=0;i<6;i++){o+=`<i style="--y:${22+i*10}%"></i>`;n+=`<i style="--y:${25+i*9}%"></i>`}
 scene.innerHTML=`<div class="s07-kicker mono">07 · передача</div><div class="s07-side">последний сигнал<br>07.12.2026</div><h2 class="s07-title">Сигнал<br><em>меняет машину.</em></h2><div class="s07-end old"><b>старая</b>${o}<span class="s07-date">03.12</span></div><div class="s07-end new"><b>новая</b>${n}<span class="s07-date">07.12</span></div><div class="s07-link"><svg viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 100 C300 30 700 170 1000 100"/></svg></div><i class="s07-packet"></i><div class="s07-copy"><span><b>03.12</b> последний коммит старой</span><span><b>07.12</b> снимок новой</span><span>07 / 46</span></div>`;
 const packet=scene.querySelector('.s07-packet');
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s07-kicker,.s07-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s07-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1)
   .from(scene.querySelector('.s07-end.old'),{opacity:0,x:-26,duration:.6,ease:'power2.out'},.2)
   .from(scene.querySelector('.s07-end.new'),{opacity:0,x:26,duration:.6,ease:'power2.out'},.35)
   .fromTo(packet,{x:0,opacity:0},{x:()=>innerWidth*.58,opacity:1,duration:1.2,ease:'power2.inOut'},.8)
   .from(scene.querySelector('.s07-copy'),{opacity:0,duration:.35},1.5);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.timeline({repeat:-1}).fromTo(packet,{x:0,opacity:0},{x:()=>innerWidth*.58,opacity:1,duration:2.6,ease:'none'}).to(packet,{opacity:0,duration:.2}),meta:{...meta,data}};
}

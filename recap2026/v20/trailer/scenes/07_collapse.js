const CSS = `
.s7{background:radial-gradient(90% 80% at 50% 20%,#14110f,#090a0c 66%)}
.s7-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--orange)}
.s7-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s7-field{position:absolute;left:6cqw;right:6cqw;top:17cqh;bottom:30cqh;z-index:2;display:grid;grid-template-columns:repeat(20,1fr);grid-auto-rows:1fr;gap:1px;overflow:hidden}
.s7-tile{background:rgba(241,237,229,.10);border:1px solid rgba(241,237,229,.13);color:rgba(241,237,229,.38);font:400 5px/1 var(--font-mono);display:flex;align-items:center;justify-content:center;will-change:transform}
.s7-tile:nth-child(7n){border-color:rgba(255,91,46,.3);color:rgba(255,91,46,.55)}
.s7-tile:nth-child(13n){background:rgba(202,255,74,.07);border-color:rgba(202,255,74,.2)}
.s7-cut{position:absolute;left:6cqw;right:6cqw;top:58cqh;height:2px;background:var(--orange);z-index:5;transform-origin:left;box-shadow:0 0 16px rgba(255,91,46,.5)}
.s7-num{position:absolute;left:7cqw;right:7cqw;bottom:13cqh;z-index:8;text-align:center;color:var(--paper);font:800 clamp(40px,12cqw,112px)/.8 var(--font-display);letter-spacing:-.08em;white-space:nowrap}
.s7-num i{font-style:normal;color:var(--orange)}
.s7-sub{position:absolute;left:7cqw;right:7cqw;bottom:6.5cqh;z-index:8;display:flex;justify-content:space-between;gap:2em;font:400 8px/1.3 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.s7-sub b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-collapse-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'collapse',n:'07',title:'Минус миллион'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s7';root.replaceChildren(scene);root=scene;
 const tiles=Array.from({length:340},(_,i)=>`<div class="s7-tile">${i%5===0?'legacy':''}</div>`).join('');
 root.innerHTML=`<div class="s7-kicker mono">${data.tag}</div><div class="s7-note">один коммит<br>git commit</div><div class="s7-field">${tiles}</div><div class="s7-cut"></div><div class="s7-num">−1 342 <i>225</i></div><div class="s7-sub"><span>строк удалено · <b>legacy</b></span><span>2026</span></div>`;
 const field=root.querySelector('.s7-field');
 const tileEls=[...root.querySelectorAll('.s7-tile')];
 const cut=root.querySelector('.s7-cut');
 const num=root.querySelector('.s7-num');
 const sub=root.querySelector('.s7-sub');
 const tl=gsap.timeline({paused:true});
 gsap.set(num,{opacity:0,scale:.82,y:18});
 gsap.set(tileEls,{opacity:0,scale:.55});
 tl.to(tileEls,{opacity:1,scale:1,duration:.28,stagger:{each:.004,from:'random'},ease:'power2.out'},0)
   .fromTo(cut,{scaleX:0},{scaleX:1,duration:.58,ease:'expo.inOut'},.8)
   .to(tileEls.slice(0,306),{y:()=>innerHeight*.6,opacity:0,rotation:()=> (Math.random()>.5?1:-1)*18,duration:.52,stagger:{each:.002,from:'random'},ease:'power2.in'},1.05)
   .to(field,{opacity:.18,duration:.4},1.35)
   .to(num,{opacity:1,scale:1,y:0,duration:.55,ease:'expo.out'},1.45)
   .from(sub,{opacity:0,y:12,duration:.4,ease:'power2.out'},1.7);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(num,{scale:1.015,duration:2.2,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

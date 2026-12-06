const CSS = `
.s30{background:radial-gradient(80% 70% at 50% 38%,#15120f,#090a0c 66%)}
.s30-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--orange)}
.s30-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s30-mosaic{position:absolute;left:7cqw;right:7cqw;top:17cqh;bottom:23cqh;z-index:2;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(5,1fr);gap:.8cqw}
.s30-tile{position:relative;border:1px solid rgba(241,237,229,.14);background:rgba(241,237,229,.035);display:flex;align-items:flex-end;padding:.5em;font:400 5px/1 var(--font-mono);color:rgba(241,237,229,.4);will-change:transform}
.s30-tile.hot{background:rgba(255,91,46,.12);border-color:rgba(255,91,46,.4)}
.s30-tile:nth-child(3n){background:rgba(202,255,74,.045);border-color:rgba(202,255,74,.22)}
.s30-title{position:absolute;left:7cqw;bottom:17.5cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s30-title b{display:block;color:var(--paper);font:800 clamp(36px,8.5cqw,82px)/.8 var(--font-display);letter-spacing:-.06em;margin-bottom:.4em}
.s30-stats{position:absolute;right:var(--safe-r);bottom:6.5cqh;z-index:6;text-align:right;display:flex;gap:3cqw;align-items:flex-end}
.s30-stats div{font:400 7px/1.3 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.s30-stats b{display:block;color:var(--paper);font:800 clamp(16px,3.4cqw,28px)/1 var(--font-display);margin-bottom:.45em}
.s30-stats .hot b{color:var(--orange)}
`;
const style=document.createElement('style');style.id='scene-final-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'final',n:'30',title:'Год собран'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s30';root.replaceChildren(scene);root=scene;
 const tiles=Array.from({length:30},(_,i)=>`<div class="s30-tile${i%7===0?' hot':''}">${String(i+1).padStart(2,'0')}</div>`).join('');
 root.innerHTML=`<div class="s30-kicker mono">${data.tag}</div><div class="s30-note">30 экранов<br>один год</div><div class="s30-mosaic">${tiles}</div><div class="s30-title"><b>Год<br>собран.</b>2026</div><div class="s30-stats"><div><b>30</b>экранов</div><div><b>1 884</b>коммита</div><div class="hot"><b>341 634</b>сообщения</div></div>`;
 const tileEls=[...root.querySelectorAll('.s30-tile')];
 const title=root.querySelector('.s30-title');
 const stats=root.querySelector('.s30-stats');
 const tl=gsap.timeline({paused:true});
 gsap.set(tileEls,{opacity:0,scale:.4});
 tl.to(tileEls,{opacity:1,scale:1,duration:.42,stagger:{each:.045,from:'center'},ease:'back.out(1.6)'},0)
   .from(title,{opacity:0,y:18,duration:.55,ease:'power2.out'},1.0)
   .from(stats,{opacity:0,y:16,duration:.5,ease:'power2.out'},1.15)
   .to(tileEls[0],{scale:1.06,duration:.2,ease:'power2.out'},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s30-tile.hot'),{opacity:.65,duration:1.6,repeat:-1,yoyo:true,stagger:.06,ease:'sine.inOut'}),meta:{...meta,data}};
}

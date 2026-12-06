const CSS = `
.s25{background:radial-gradient(90% 80% at 50% 0%,#141016,#090a0c 66%)}
.s25-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:#ff9ac4}
.s25-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s25-shelf{position:absolute;left:8cqw;right:8cqw;top:25cqh;height:38cqh;z-index:2;display:flex;align-items:flex-end;gap:1.1cqw;border-bottom:2px solid rgba(241,237,229,.42)}
.s25-book{position:relative;flex:1;height:var(--h);background:linear-gradient(180deg,rgba(255,154,196,.5),rgba(255,154,196,.08));border:1px solid rgba(255,154,196,.35);transform-origin:bottom;will-change:transform}
.s25-book:nth-child(3n){background:linear-gradient(180deg,rgba(138,166,255,.5),rgba(138,166,255,.08));border-color:rgba(138,166,255,.4)}
.s25-book:nth-child(3n+1){background:linear-gradient(180deg,rgba(202,255,74,.38),rgba(202,255,74,.06));border-color:rgba(202,255,74,.3)}
.s25-book.hot{background:linear-gradient(180deg,var(--orange),rgba(255,91,46,.12));border-color:var(--orange)}
.s25-book span{position:absolute;left:50%;bottom:1em;transform:translateX(-50%) rotate(-90deg);transform-origin:center;font:400 6px/1 var(--font-mono);color:var(--ink);white-space:nowrap}
.s25-open{position:absolute;left:8cqw;right:8cqw;top:18cqh;height:3px;z-index:4;background:var(--lime);transform-origin:left;box-shadow:0 0 14px rgba(202,255,74,.4)}
.s25-open span{position:absolute;right:0;top:-1.8em;font:400 8px/1 var(--font-mono);color:var(--lime)}
.s25-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s25-big b{display:block;color:var(--paper);font:800 clamp(34px,8cqw,78px)/.8 var(--font-display);margin-bottom:.4em}
.s25-side{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s25-side b{display:block;color:var(--lime);font:800 clamp(24px,5.4cqw,52px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-skills-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'skills',n:'25',title:'Полка навыков'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s25';root.replaceChildren(scene);root=scene;
 const books=Array.from({length:data.installed},(_,i)=>`<div class="s25-book${i===5?' hot':''}" style="--h:${38+(i*17)%52}%"><span>${i===5?data.top:'skill'}</span></div>`).join('');
 root.innerHTML=`<div class="s25-kicker mono">${data.tag}</div><div class="s25-note">35 открытий<br>3 плагина</div><div class="s25-open"><span>35 открытий</span></div><div class="s25-shelf">${books}</div><div class="s25-big"><b>19</b>установлено</div><div class="s25-side"><b>12</b>hyperframes</div>`;
 const bookEls=[...root.querySelectorAll('.s25-book')];
 const open=root.querySelector('.s25-open');
 const big=root.querySelector('.s25-big');
 const side=root.querySelector('.s25-side');
 const tl=gsap.timeline({paused:true});
 gsap.set(bookEls,{scaleY:0,opacity:0});
 tl.fromTo(open,{scaleX:0},{scaleX:1,duration:1.0,ease:'expo.inOut'},0)
   .to(bookEls,{scaleY:1,opacity:1,duration:.6,stagger:.045,ease:'back.out(1.5)'},.25)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.1)
   .from(side,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelector('.s25-book.hot'),{scaleY:1.04,duration:1.3,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

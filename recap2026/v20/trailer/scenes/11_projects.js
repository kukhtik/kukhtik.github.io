const CSS = `
.s11{background:radial-gradient(90% 80% at 50% 0%,#170f0e,#090a0c 66%)}
.s11-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--orange)}
.s11-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s11-map{position:absolute;left:7cqw;right:7cqw;top:17cqh;bottom:25cqh;z-index:2;display:flex;flex-direction:column;gap:1.1cqw}
.s11-row{display:flex;gap:1.1cqw;min-height:0}
.s11-tile{position:relative;min-width:0;border:1px solid rgba(241,237,229,.2);background:rgba(241,237,229,.06);padding:1.2cqw;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;flex:var(--f);will-change:transform}
.s11-tile b{font:700 clamp(8px,1.8cqw,18px)/1 var(--font-display);letter-spacing:-.04em;color:var(--paper);display:block;width:100%;min-width:0;overflow-wrap:anywhere;word-break:break-word;white-space:normal}
.s11-tile span{font:400 6.5px/1.2 var(--font-mono);color:var(--muted);margin-top:.55em}
.s11-tile.top{background:linear-gradient(145deg,rgba(255,91,46,.26),rgba(255,91,46,.06));border-color:rgba(255,91,46,.55)}
.s11-tile.top b{color:#ffd0c1}
.s11-tail{display:flex;gap:.55cqw;height:8cqh}
.s11-tail .s11-tile{flex:1;padding:.4cqw;background:rgba(241,237,229,.035)}
.s11-tail .s11-tile b{font-size:5.4px;font-weight:400;color:var(--muted);line-height:1.05;padding-right:2px;overflow-wrap:anywhere;word-break:break-word}
.s11-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s11-big b{display:block;color:var(--orange);font:800 clamp(34px,8cqw,78px)/.8 var(--font-display);margin-bottom:.4em}
.s11-tailn{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s11-tailn b{display:block;color:var(--paper);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-projects-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'projects',n:'11',title:'Три проекта'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s11';root.replaceChildren(scene);root=scene;
 const top=data.items.slice(0,3), mid=data.items.slice(3,7), tail=data.items.slice(7);
 const tile=(x,cl='')=>`<div class="s11-tile ${cl}" style="--f:${x[1]}"><b>${x[0]}</b><span>${x[1]} коммитов</span></div>`;
 const topRow=`<div class="s11-row" style="flex:1.6">${top.map(x=>tile(x,'top')).join('')}</div>`;
 const midRow=`<div class="s11-row" style="flex:.72">${mid.map(x=>tile(x)).join('')}</div>`;
 const tailRow=`<div class="s11-tail">${tail.map(x=>tile(x)).join('')}</div>`;
 root.innerHTML=`<div class="s11-kicker mono">${data.tag}</div><div class="s11-note">1 884 коммита<br>14 проектов</div><div class="s11-map">${topRow}${midRow}${tailRow}</div><div class="s11-big"><b>71,7 %</b>топ-3 · 1 350</div><div class="s11-tailn"><b>50</b>хвост из семи</div>`;
 const tiles=[...root.querySelectorAll('.s11-tile')];
 const tl=gsap.timeline({paused:true});
 gsap.set(tiles,{opacity:0,scaleY:.1,transformOrigin:'bottom'});
 tl.to(tiles,{opacity:1,scaleY:1,duration:.58,stagger:.035,ease:'power4.out'},0)
   .from(root.querySelector('.s11-big'),{opacity:0,y:16,duration:.45,ease:'power2.out'},.9)
   .from(root.querySelector('.s11-tailn'),{opacity:0,y:16,duration:.45,ease:'power2.out'},1.0);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s11-tile.top'),{scaleY:1.025,duration:1.7,repeat:-1,yoyo:true,stagger:.1,ease:'sine.inOut'}),meta:{...meta,data}};
}

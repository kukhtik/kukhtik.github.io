const CSS = `
.s19{background:radial-gradient(90% 80% at 50% 0%,#151015,#090a0c 66%)}
.s19-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:#ff9ac4}
.s19-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s19-tower{position:absolute;left:50%;bottom:20cqh;width:min(46cqw,38cqh);height:55cqh;transform:translateX(-50%);display:flex;flex-direction:column-reverse;border:1px solid rgba(241,237,229,.2);z-index:2;overflow:hidden}
.s19-layer{position:relative;height:var(--h);background:var(--c);display:flex;align-items:center;justify-content:space-between;padding:0 1.3cqw;min-height:2px;will-change:transform}
.s19-layer b{font:700 clamp(9px,1.8cqw,15px)/1 var(--font-mono);color:var(--ink);white-space:nowrap}
.s19-layer span{font:400 7px/1 var(--font-mono);color:rgba(9,10,12,.65)}
.s19-label{position:absolute;left:calc(50% + min(24cqw,20cqh) + 2cqw);bottom:20cqh;height:55cqh;z-index:5;display:flex;flex-direction:column-reverse;justify-content:flex-start;gap:0}
.s19-leg{height:var(--h);display:flex;align-items:center;font:400 8px/1 var(--font-mono);color:var(--muted);white-space:nowrap}
.s19-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s19-big b{display:block;color:var(--paper);font:800 clamp(28px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s19-top2{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s19-top2 b{display:block;color:var(--orange);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-models-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'models',n:'19',title:'Три лагеря'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s19';root.replaceChildren(scene);root=scene;
 const colors=['#8a6dff','#ff9ac4','#8aa6ff','#caff4a','#6b6861'];
 const layers=data.items.map(([n,v,s],i)=>`<div class="s19-layer" style="--h:${s}%;--c:${colors[i]}"><b>${n}</b><span>${s} %</span></div>`).join('');
 const labels=data.items.map(([n,v,s],i)=>`<div class="s19-leg" style="--h:${s}%">${v.toLocaleString('ru-RU')} вызовов</div>`).join('');
 root.innerHTML=`<div class="s19-kicker mono">${data.tag}</div><div class="s19-note">121 485 вызовов<br>6 моделей</div><div class="s19-tower">${layers}</div><div class="s19-label">${labels}</div><div class="s19-big"><b>55,2 %</b>DeepSeek</div><div class="s19-top2"><b>78,2 %</b>топ-2</div>`;
 const layerEls=[...root.querySelectorAll('.s19-layer')];
 const big=root.querySelector('.s19-big');
 const top2=root.querySelector('.s19-top2');
 const tl=gsap.timeline({paused:true});
 gsap.set(layerEls,{scaleY:0,opacity:.4});
 tl.to(layerEls,{scaleY:1,opacity:1,duration:.7,stagger:.1,ease:'power4.out'},0)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.0)
   .from(top2,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.1);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(layerEls[0],{opacity:.7,duration:1.4,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

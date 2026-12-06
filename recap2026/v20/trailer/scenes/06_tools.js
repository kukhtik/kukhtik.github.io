const CSS = `
.s6{background:radial-gradient(100% 85% at 50% 0%,#10150f,#090a0c 66%)}
.s6-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--lime)}
.s6-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s6-stack{position:absolute;left:7cqw;right:7cqw;top:20cqh;bottom:16cqh;z-index:2}
.s6-row{position:absolute;left:0;right:0;display:grid;grid-template-columns:4cqw 20cqw minmax(0,1fr) 11cqw;align-items:center;gap:1.2cqw;will-change:transform}
.s6-row .n{width:4cqw;font:400 8px/1 var(--font-mono);color:#67645d}
.s6-row .track{position:relative;height:clamp(10px,2.2cqh,22px);min-width:0;border-left:1px solid var(--line);background:rgba(241,237,229,.035)}
.s6-row .bar{position:absolute;left:0;top:0;bottom:0;width:var(--w);background:rgba(241,237,229,.76);transform-origin:left;will-change:transform}
.s6-row .name{z-index:2;font:700 clamp(7px,1.4cqw,10px)/1 var(--font-mono);color:var(--paper);white-space:nowrap;overflow:visible}
.s6-row .val{text-align:right;font:400 clamp(8px,1.5cqw,11px)/1 var(--font-mono);color:var(--muted)}
.s6-row.big .track{height:100%;border-color:rgba(255,91,46,.5)}
.s6-row.big .bar{background:linear-gradient(90deg,var(--orange),#ff8b62)}
.s6-row.big .name{color:var(--orange)}
.s6-row.big .val{color:var(--orange);font-weight:700}
.s6-row.big .n{color:var(--orange)}
.s6-axis{position:absolute;left:7cqw;right:7cqw;bottom:9cqh;height:1px;background:var(--line);z-index:3;transform-origin:left}
.s6-foot{position:absolute;left:7cqw;right:7cqw;bottom:5.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.3 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.s6-foot b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-tools-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'tools',n:'06',title:'Захват шкалы'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s6';root.replaceChildren(scene);root=scene;
 const max=data.tools[0][1];
 const rows=data.tools.map((t,i)=>{
  const [name,val,share]=t; const top=[8,18,29,40,51][i]; const h=i===0?10:9;
  const w=(val/max*57.4).toFixed(1);
  return `<div class="s6-row${i===0?' big':''}" data-i="${i}" style="top:${top}%;height:${h}%"><span class="n">0${i+1}</span><span class="name">${name}</span><div class="track"><div class="bar" style="--w:${w}%"></div></div><span class="val">${val.toLocaleString('ru-RU')}${share?` · ${share}%`:''}</span></div>`;
 }).join('');
 root.innerHTML=`<div class="s6-kicker mono">${data.tag}</div><div class="s6-note">5 947 вызовов<br>за 18 дней</div><div class="s6-stack">${rows}</div><div class="s6-axis"></div><div class="s6-foot"><span>terminal <b>6,9×</b> больше второго</span><span>state.db · tools</span></div>`;
 const rowEls=[...root.querySelectorAll('.s6-row')];
 const bars=[...root.querySelectorAll('.s6-row .bar')];
 const axis=root.querySelector('.s6-axis');
 const tl=gsap.timeline({paused:true});
 gsap.set(bars,{scaleX:0});
 tl.from(axis,{scaleX:0,duration:.55,ease:'expo.out'},0)
   .from(rowEls,{x:-26,opacity:0,stagger:.07,duration:.42,ease:'power2.out'},.08)
   .to(bars,{scaleX:1,duration:.65,stagger:.07,ease:'power3.out'},.35)
   .to(rowEls[0],{top:'0%',height:'55%',duration:.7,ease:'expo.inOut'},1.15)
   .to(rowEls.slice(1),{top:(i)=>`${58+i*9.2}%`,height:'8%',duration:.6,ease:'power2.inOut'},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(rowEls[0],{scaleX:1.012,duration:1.8,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

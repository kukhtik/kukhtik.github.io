const CSS = `
.s35{--paper:#eef4f8;--muted:#8ba6b5;background:radial-gradient(110% 90% at 50% 28%,#0a1a20,#05080d 70%)}
.s35-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--cyan)}
.s35-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s35-ring{position:absolute;left:7cqw;top:21cqh;width:min(50cqw,42cqh);aspect-ratio:1;z-index:2;will-change:transform}
.s35-ring svg{width:100%;height:100%;display:block;overflow:visible}
.s35-track{fill:none;stroke:rgba(245,249,255,.075);stroke-width:14}
.s35-arc{fill:none;stroke-width:14;stroke-linecap:butt}
.s35-core{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none}
.s35-core b{font:800 clamp(24px,5.2cqw,58px)/.8 var(--font-display);color:var(--paper)}
.s35-core span{font:400 7px/1.2 var(--font-mono);color:var(--muted);margin-top:.7em;text-transform:uppercase;letter-spacing:.09em}
.s35-legend{position:absolute;left:58cqw;right:var(--safe-r);top:23cqh;z-index:4;display:flex;flex-direction:column;gap:1.1cqh}
.s35-row{display:grid;grid-template-columns:8px minmax(0,1fr) auto;align-items:center;gap:1.2cqw;padding-bottom:.7cqh;border-bottom:1px solid rgba(245,249,255,.07)}
.s35-row i{width:7px;height:7px;background:var(--c);display:block}
.s35-row .nm{font:700 clamp(7px,1.15cqw,10px)/1.1 var(--font-mono);color:var(--paper);white-space:nowrap}
.s35-row .vl{font:400 clamp(6.5px,1.05cqw,9px)/1.1 var(--font-mono);color:var(--muted);text-align:right;white-space:nowrap}
.s35-row .vl b{color:var(--c);font-weight:700}
.s35-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s35-big b{display:block;color:var(--paper);font:800 clamp(28px,6.4cqw,64px)/.8 var(--font-display);margin-bottom:.4em}
.s35-share{position:absolute;right:var(--safe-r);bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s35-share b{display:block;color:var(--cyan);font:800 clamp(24px,5.4cqw,54px)/.8 var(--font-display);margin-bottom:.4em}
.s35-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:4.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.2 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.07em}
.s35-foot b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-tools2-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'tools2',n:'35',title:'Пять каналов'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s35';root.replaceChildren(scene);root=scene;
 const C=2*Math.PI*82;
 let start=0;
 const arcs=data.items.map(([name,v,s],i)=>{
  const len=C*s/100;
  const color=['#2ee6ff','#45f08f','#f5f9ff','#8ba6b5','#4a6874'][i];
  const el=`<circle class="s35-arc" data-i="${i}" cx="100" cy="100" r="82" stroke="${color}" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${len.toFixed(2)}" transform="rotate(${(start*3.6-90).toFixed(2)} 100 100)"/>`;
  start+=s;
  return el;
 }).join('');
 const rows=data.items.map(([name,v,s],i)=>{
  const color=['#2ee6ff','#45f08f','#f5f9ff','#8ba6b5','#4a6874'][i];
  return `<div class="s35-row" style="--c:${color}"><i></i><span class="nm">${name}</span><span class="vl"><b>${s.toFixed(2).replace('.',',')}%</b></span></div>`;
 }).join('');
 root.innerHTML=`
  <div class="s35-kicker mono">${data.tag}</div>
  <div class="s35-note">${data.total.toLocaleString('ru-RU')} вызовов<br>23 профиля · 139 дней</div>
  <div class="s35-ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="s35-track" cx="100" cy="100" r="82"/>${arcs}</svg><div class="s35-core"><b>5</b><span>каналов</span></div></div>
  <div class="s35-legend">${rows}</div>
  <div class="s35-big"><b>${data.total.toLocaleString('ru-RU')}</b>вызовов инструментов</div>
  <div class="s35-share"><b>${data.items[0][2].toFixed(2).replace('.',',')}%</b>terminal</div>
  <div class="s35-foot"><span>топ-5 <b>${data.top5_share.toFixed(1).replace('.',',')}%</b></span><span>state.db · tools</span></div>`;
 const ring=root.querySelector('.s35-ring');
 const arcEls=[...root.querySelectorAll('.s35-arc')];
 const rowEls=[...root.querySelectorAll('.s35-row')];
 const big=root.querySelector('.s35-big');
 const share=root.querySelector('.s35-share');
 const foot=root.querySelector('.s35-foot');
 const tl=gsap.timeline({paused:true});
 tl.from(ring,{opacity:0,scale:.92,duration:.55,ease:'expo.out'},0)
   .to(arcEls,{strokeDashoffset:0,duration:.85,stagger:.08,ease:'expo.out'},.1)
   .from(rowEls,{opacity:0,x:18,stagger:.06,duration:.4,ease:'power2.out'},.35)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2)
   .from(share,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.35)
   .from(foot,{opacity:0,duration:.35,ease:'power2.out'},1.55);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(arcEls[0],{opacity:.62,duration:1.6,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

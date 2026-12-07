const CSS = `
.s36{--paper:#eef4f8;--muted:#8ba6b5;background:radial-gradient(90% 80% at 18% 24%,#0b2229,#05080d 68%)}
.s36-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--cyan)}
.s36-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s36-split{position:absolute;left:7cqw;right:var(--safe-r);top:20cqh;bottom:24cqh;z-index:2;display:flex;gap:1.2cqw;align-items:stretch}
.s36-main{position:relative;flex:0 0 55.78%;min-width:0;overflow:hidden;border:1px solid rgba(46,230,255,.42);background:linear-gradient(155deg,rgba(14,63,74,.92),rgba(6,18,23,.96));transform-origin:left center;will-change:transform;padding:clamp(10px,2.2cqw,24px);display:flex;flex-direction:column;justify-content:space-between}
.s36-core{display:flex;flex-direction:column;justify-content:center;flex:1;min-height:0}
.s36-main::after{content:"";position:absolute;right:0;top:0;bottom:0;width:1px;background:var(--cyan);opacity:.7}
.s36-model{display:block;font:700 clamp(7px,1.3cqw,11px)/1.2 var(--font-mono);color:var(--cyan);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s36-num{display:block;font:800 clamp(26px,6.4cqw,64px)/.8 var(--font-display);color:var(--paper);white-space:nowrap}
.s36-share{display:block;margin-top:1.4cqh;font:800 clamp(20px,4.6cqw,46px)/.8 var(--font-display);color:var(--cyan)}
.s36-cap{display:block;font:400 clamp(7px,1.2cqw,10px)/1.3 var(--font-mono);color:var(--muted);max-width:96%}
.s36-right{display:flex;flex-direction:column;gap:1.2cqh;flex:1;min-width:0}
.s36-cell{position:relative;flex:1;min-height:0;overflow:hidden;border:1px solid rgba(245,249,255,.12);border-left:2px solid var(--c);background:rgba(245,249,255,.035);padding:clamp(6px,1.5cqw,16px);display:flex;flex-direction:column;justify-content:space-between}
.s36-cell .nm{font:700 clamp(6px,1.15cqw,10px)/1.2 var(--font-mono);color:var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s36-cell .vl{font:800 clamp(13px,2.8cqw,28px)/.9 var(--font-display);color:var(--paper);white-space:nowrap}
.s36-cell .pc{font:400 clamp(6px,1.05cqw,9px)/1 var(--font-mono);color:var(--muted);white-space:nowrap}
.s36-total{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s36-total b{display:block;color:var(--paper);font:800 clamp(28px,6.2cqw,62px)/.8 var(--font-display);margin-bottom:.4em}
.s36-top3{position:absolute;right:var(--safe-r);bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s36-top3 b{display:block;color:var(--cyan);font:800 clamp(24px,5.2cqw,52px)/.8 var(--font-display);margin-bottom:.4em}
.s36-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:4.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.2 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.07em}
.s36-foot b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-models2-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'models2',n:'36',title:'Один переплёт'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s36';root.replaceChildren(scene);root=scene;
 const [top,beam,mini,rest]=data.items;
 const colors=['#2ee6ff','#45f08f','#f5f9ff','#8ba6b5'];
 const cells=[beam,mini,rest].map((it,i)=>{
  const [n,v,s]=it;
  return `<div class="s36-cell" style="--c:${colors[i+1]}"><span class="nm">${n}</span><span class="vl">${v.toLocaleString('ru-RU')}</span><span class="pc">${s.toFixed(2).replace('.',',')}% вызовов</span></div>`;
 }).join('');
 root.innerHTML=`
  <div class="s36-kicker mono">${data.tag}</div>
  <div class="s36-note">${data.total.toLocaleString('ru-RU')} вызовов<br>23 профиля · 07.12.2026</div>
  <div class="s36-split">
   <div class="s36-main"><span class="s36-model">${top[0]}</span><div class="s36-core"><span class="s36-num">${top[1].toLocaleString('ru-RU')}</span><span class="s36-share">${top[2].toFixed(2).replace('.',',')}%</span></div><span class="s36-cap">один переплёт держит половину книги</span></div>
   <div class="s36-right">${cells}</div>
  </div>
  <div class="s36-total"><b>${data.total.toLocaleString('ru-RU')}</b>вызовов моделей</div>
  <div class="s36-top3"><b>${data.top3_share.toFixed(1).replace('.',',')}%</b>топ-3</div>
  <div class="s36-foot"><span>deepseek · beam · minimax</span><span>state.db · models</span></div>`;
 const main=root.querySelector('.s36-main');
 const cellEls=[...root.querySelectorAll('.s36-cell')];
 const total=root.querySelector('.s36-total');
 const top3=root.querySelector('.s36-top3');
 const foot=root.querySelector('.s36-foot');
 const tl=gsap.timeline({paused:true});
 tl.from(main,{scaleX:0,duration:.78,ease:'expo.out'},0)
   .from(cellEls,{opacity:0,x:22,stagger:.12,duration:.48,ease:'power2.out'},.42)
   .from(total,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2)
   .from(top3,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.35)
   .from(foot,{opacity:0,duration:.35,ease:'power2.out'},1.55);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(main,{borderColor:'rgba(46,230,255,.72)',duration:1.7,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

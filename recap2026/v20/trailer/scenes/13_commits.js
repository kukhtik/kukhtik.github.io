const CSS = `
.s13{background:radial-gradient(90% 80% at 50% 0%,#14120d,#090a0c 66%)}
.s13-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--lime)}
.s13-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s13-grid{position:absolute;left:7cqw;right:7cqw;top:18cqh;bottom:24cqh;z-index:2;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr);gap:1.2cqw}
.s13-m{position:relative;border:1px solid rgba(241,237,229,.16);background:rgba(241,237,229,.03);overflow:hidden;padding:1.1cqw;display:flex;flex-direction:column;justify-content:space-between}
.s13-m .fill{position:absolute;left:0;right:0;bottom:0;height:var(--h);background:linear-gradient(180deg,rgba(202,255,74,.58),rgba(202,255,74,.12));transform-origin:bottom;will-change:transform}
.s13-m.hot .fill{background:linear-gradient(180deg,rgba(255,91,46,.75),rgba(255,91,46,.18))}
.s13-m .lab{position:relative;z-index:2;font:400 8px/1 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.12em}
.s13-m .v{position:relative;z-index:2;font:700 clamp(16px,3.5cqw,32px)/1 var(--font-display);letter-spacing:-.04em;color:var(--paper);margin-top:auto}
.s13-m.hot .v{color:var(--orange)}
.s13-m.zero .v{color:#625e57}
.s13-total{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s13-total b{display:block;color:var(--paper);font:800 clamp(34px,8cqw,78px)/.8 var(--font-display);margin-bottom:.4em}
.s13-peak{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s13-peak b{display:block;color:var(--orange);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-commits-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'commits',n:'13',title:'Год по месяцам'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s13';root.replaceChildren(scene);root=scene;
 const max=Math.max(...data.values);
 const cells=data.values.map((v,i)=>`<div class="s13-m${v===0?' zero':''}${i===9?' hot':''}"><div class="fill" style="--h:${v/max*100}%"></div><span class="lab">${data.months[i]}</span><span class="v">${v || '0'}</span></div>`).join('');
 root.innerHTML=`<div class="s13-kicker mono">${data.tag}</div><div class="s13-note">Desktop-срез<br>216 дней</div><div class="s13-grid">${cells}</div><div class="s13-total"><b>1 311</b>коммитов за год</div><div class="s13-peak"><b>429</b>октябрь</div>`;
 const fills=[...root.querySelectorAll('.s13-m .fill')];
 const cellsEls=[...root.querySelectorAll('.s13-m')];
 const total=root.querySelector('.s13-total');
 const peak=root.querySelector('.s13-peak');
 const tl=gsap.timeline({paused:true});
 gsap.set(fills,{scaleY:0});
 tl.from(cellsEls,{opacity:0,scale:.9,duration:.4,stagger:.035,ease:'power2.out'},0)
   .to(fills,{scaleY:1,duration:.8,stagger:.06,ease:'expo.out'},.25)
   .from(total,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2)
   .from(peak,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.3)
   .to(cellsEls[9],{scale:1.035,duration:.2,ease:'power2.out'},1.4)
   .to(cellsEls[9],{scale:1,duration:.2,ease:'power2.inOut'},1.6);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelector('.s13-m.hot .fill'),{opacity:.7,duration:1.5,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

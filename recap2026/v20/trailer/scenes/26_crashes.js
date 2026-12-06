const CSS = `
.s26{background:radial-gradient(90% 80% at 50% 45%,#160e0e,#090a0c 66%)}
.s26-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--orange)}
.s26-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s26-ecg{position:absolute;left:3cqw;right:3cqw;top:28cqh;height:35cqh;z-index:2}
.s26-ecg svg{width:100%;height:100%;overflow:visible}
.s26-path{fill:none;stroke:var(--orange);stroke-width:1.8;filter:drop-shadow(0 0 10px rgba(255,91,46,.35))}
.s26-baseline{stroke:rgba(241,237,229,.2);stroke-width:1}
.s26-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s26-big b{display:block;color:var(--paper);font:800 clamp(40px,10cqw,96px)/.8 var(--font-display);margin-bottom:.4em}
.s26-rate{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s26-rate b{display:block;color:var(--orange);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s26-days{position:absolute;left:7cqw;top:14cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s26-days b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-crashes-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'crashes',n:'26',title:'Осциллограмма'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s26';root.replaceChildren(scene);root=scene;
 let d='M0 100 ';
 for(let i=0;i<90;i++){const x=i*4.5;const base=100+Math.sin(i*.7)*4;if(i%9===0)d+=`L${x} ${base} L${x+1.5} 20 L${x+3} 100 `;else d+=`L${x} ${base} `;}
 root.innerHTML=`<div class="s26-kicker mono">${data.tag}</div><div class="s26-days"><b>71 день</b> журнала</div><div class="s26-ecg"><svg viewBox="0 0 400 200" preserveAspectRatio="none" role="img" aria-label="211 падений"><line class="s26-baseline" x1="0" y1="100" x2="400" y2="100"/><path class="s26-path" d="${d}"/></svg></div><div class="s26-big"><b>211</b>падений</div><div class="s26-rate"><b>2,97</b>в день</div>`;
 const path=root.querySelector('.s26-path');
 const big=root.querySelector('.s26-big');
 const rate=root.querySelector('.s26-rate');
 const len=path.getTotalLength?path.getTotalLength():1200;
 const tl=gsap.timeline({paused:true});
 gsap.set(path,{strokeDasharray:len,strokeDashoffset:len});
 tl.to(path,{strokeDashoffset:0,duration:1.8,ease:'power2.inOut'},0)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.1)
   .from(rate,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2)
   .to(path,{opacity:.65,duration:.15,repeat:2,yoyo:true},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(path,{opacity:.55,duration:1.2,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

const CSS = `
.s15{background:radial-gradient(90% 80% at 50% 0%,#11140f,#090a0c 66%)}
.s15-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--lime)}
.s15-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s15-grid{position:absolute;left:9cqw;right:9cqw;top:18cqh;bottom:24cqh;z-index:2;display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);gap:1.2cqw}
.s15-cell{position:relative;border:1px solid rgba(241,237,229,.15);background:rgba(241,237,229,.035);will-change:transform}
.s15-cell.media{background:rgba(241,237,229,.16);border-color:rgba(241,237,229,.35)}
.s15-cell.root{border-color:rgba(202,255,74,.55)}
.s15-cell span{position:absolute;left:4px;top:4px;font:400 5px/1 var(--font-mono);color:rgba(241,237,229,.5)}
.s15-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s15-big b{display:block;color:var(--paper);font:800 clamp(38px,9cqw,86px)/.8 var(--font-display);margin-bottom:.4em}
.s15-media{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s15-media b{display:block;color:var(--lime);font:800 clamp(24px,5.4cqw,52px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-files-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'files',n:'15',title:'Сорок тысяч следов'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s15';root.replaceChildren(scene);root=scene;
 const cells=Array.from({length:64},(_,i)=>`<div class="s15-cell${i<11?' media':''}${i%31===0?' root':''}"><span>${i===0?'root':''}</span></div>`).join('');
 root.innerHTML=`<div class="s15-kicker mono">${data.tag}</div><div class="s15-note">2 корня<br>64 463 файла</div><div class="s15-grid">${cells}</div><div class="s15-big"><b>64 463</b>файла</div><div class="s15-media"><b>11 476</b>медиа</div>`;
 const cellEls=[...root.querySelectorAll('.s15-cell')];
 const big=root.querySelector('.s15-big');
 const media=root.querySelector('.s15-media');
 const tl=gsap.timeline({paused:true});
 gsap.set(cellEls,{opacity:0,scale:.3});
 tl.to(cellEls,{opacity:1,scale:1,duration:.35,stagger:{each:.014,from:'start'},ease:'back.out(1.5)'},0)
   .from(big,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.0)
   .from(media,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.1);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s15-cell.media'),{opacity:.6,duration:1.6,repeat:-1,yoyo:true,stagger:.03,ease:'sine.inOut'}),meta:{...meta,data}};
}

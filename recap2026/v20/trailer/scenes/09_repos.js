const CSS = `
.s9{background:radial-gradient(90% 80% at 50% 0%,#0d1412,#090a0c 64%)}
.s9-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--lime)}
.s9-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s9-field{position:absolute;left:7cqw;right:7cqw;top:18cqh;bottom:21cqh;z-index:2;display:grid;grid-template-columns:repeat(10,1fr);grid-auto-rows:1fr;gap:1.2cqw}
.s9-repo{position:relative;border:1px solid rgba(241,237,229,.16);background:rgba(241,237,229,.035);display:flex;align-items:flex-end;padding:.55em;font:400 6px/1 var(--font-mono);color:rgba(241,237,229,.55);will-change:transform}
.s9-repo.pub{background:rgba(202,255,74,.13);border-color:rgba(202,255,74,.42);color:#e3f5b5}
.s9-repo.new::after{content:'';position:absolute;right:4px;top:4px;width:4px;height:4px;border-radius:50%;background:var(--orange)}
.s9-repo.fork{background:rgba(138,166,255,.16);border-color:rgba(138,166,255,.5);color:#c5d2ff}
.s9-pub{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s9-pub b{display:block;color:var(--lime);font:800 clamp(26px,6cqw,54px)/.8 var(--font-display);margin-bottom:.45em}
.s9-priv{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s9-priv b{display:block;color:var(--paper);font:800 clamp(34px,8cqw,78px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-repos-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'repos',n:'09',title:'59 репозиториев'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s9';root.replaceChildren(scene);root=scene;
 const cells=Array.from({length:data.repos},(_,i)=>`<div class="s9-repo${i<data.public?' pub':''}${i<data.created?' new':''}${i>=data.public+data.private? ' fork':''}">${i<data.public?'pub':'repo'}${i<2?'':' · 2026'}</div>`).join('');
 root.innerHTML=`<div class="s9-kicker mono">${data.tag}</div><div class="s9-note">созданы в 2026<br><b>57</b> из 59</div><div class="s9-field">${cells}</div><div class="s9-pub"><b>${data.public}</b>публичных</div><div class="s9-priv"><b>${data.private}</b>приватных</div>`;
 const cellsEls=[...root.querySelectorAll('.s9-repo')];
 const tl=gsap.timeline({paused:true});
 gsap.set(cellsEls,{opacity:0,y:-16,scale:.82});
 tl.to(cellsEls,{opacity:1,y:0,scale:1,duration:.35,stagger:{each:.012,from:'start'},ease:'power2.out'},0)
   .from(root.querySelector('.s9-pub'),{opacity:0,y:12,duration:.4,ease:'power2.out'},.7)
   .from(root.querySelector('.s9-priv'),{opacity:0,y:12,duration:.4,ease:'power2.out'},.8)
   .to([...root.querySelectorAll('.s9-repo.new')].slice(0,8),{borderColor:'rgba(255,91,46,.7)',duration:.25,stagger:.015},1.0);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s9-repo.new'),{opacity:.72,duration:1.2,repeat:-1,yoyo:true,stagger:.02,ease:'sine.inOut'}),meta:{...meta,data}};
}

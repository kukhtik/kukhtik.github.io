const CSS = `
.s39{--paper:#eef4f8;--muted:#8ba6b5;background:radial-gradient(100% 90% at 50% 18%,#0a1a20,#05080d 70%)}
.s39-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--cyan)}
.s39-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s39-map{position:absolute;left:7cqw;right:var(--safe-r);top:19cqh;height:46cqh;z-index:2}
.s39-node{position:absolute;width:clamp(4px,.72cqw,8px);height:clamp(4px,.72cqw,8px);border-radius:50%;background:var(--cyan);box-shadow:0 0 9px rgba(46,230,255,.55);transform:translate(-50%,-50%)}
.s39-node.old{background:#5a707c;box-shadow:none;opacity:.42}
.s39-legend{position:absolute;left:7cqw;top:68cqh;z-index:4;display:flex;gap:2.2cqw;font:400 8px/1.2 var(--font-mono);color:var(--muted)}
.s39-legend span{display:flex;align-items:center;gap:.7cqw;white-space:nowrap}
.s39-legend i{width:5px;height:5px;border-radius:50%;background:var(--cyan);display:block}
.s39-legend i.old{background:#5a707c;opacity:.5}
.s39-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s39-big b{display:block;color:var(--paper);font:800 clamp(30px,6.4cqw,64px)/.8 var(--font-display);margin-bottom:.4em}
.s39-contrib{position:absolute;right:var(--safe-r);bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s39-contrib b{display:block;color:var(--green);font:800 clamp(28px,5.8cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s39-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:4.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.2 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.07em}
.s39-foot b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-github-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'github',n:'39',title:'Созвездие'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s39';root.replaceChildren(scene);root=scene;
 const nodes=Array.from({length:data.total},(_,i)=>{
  const f1=Math.sin(i*12.9898)*43758.5453; const r1=f1-Math.floor(f1);
  const f2=Math.sin(i*78.233)*12345.6789; const r2=f2-Math.floor(f2);
  const x=(6+r1*88).toFixed(2);
  const y=(8+r2*84).toFixed(2);
  return `<i class="s39-node${i<data.old?' old':''}" style="left:${x}%;top:${y}%"></i>`;
 }).join('');
 root.innerHTML=`
  <div class="s39-kicker mono">${data.tag}</div>
  <div class="s39-note">60 репозиториев<br>15 public · 45 private</div>
  <div class="s39-map">${nodes}</div>
  <div class="s39-legend"><span><i></i>58 создано</span><span><i class="old"></i>2 старше</span></div>
  <div class="s39-big"><b>${data.created}</b>создано в 2026</div>
  <div class="s39-contrib"><b>${data.contributions}</b>вкладов за год</div>
  <div class="s39-foot"><span>github api · <b>60</b> репозиториев</span><span>07.12.2026</span></div>`;
 const nodeEls=[...root.querySelectorAll('.s39-node')];
 const newNodes=[...root.querySelectorAll('.s39-node:not(.old)')];
 const legend=root.querySelector('.s39-legend');
 const big=root.querySelector('.s39-big');
 const contrib=root.querySelector('.s39-contrib');
 const foot=root.querySelector('.s39-foot');
 const tl=gsap.timeline({paused:true});
 tl.from(nodeEls,{opacity:0,scale:.3,duration:.32,stagger:{each:.008,from:'random'},ease:'power2.out'},0)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},.7)
   .from(contrib,{opacity:0,y:16,duration:.45,ease:'power2.out'},.85)
   .from(legend,{opacity:0,duration:.4,ease:'power2.out'},1.0)
   .from(foot,{opacity:0,duration:.35,ease:'power2.out'},1.15);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(newNodes,{opacity:.55,duration:1.6,repeat:-1,yoyo:true,stagger:{each:.02,from:'random'},ease:'sine.inOut'}),meta:{...meta,data}};
}

const CSS=`
.s17{background:#060608;color:var(--cool-paper)}
.s17-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s17-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s17-title em{font-style:normal;color:var(--cyan)}
.s17-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s17-tree{position:absolute;left:7cqw;right:var(--safe-r);top:41cqh;bottom:20cqh;z-index:4}
.s17-node{position:absolute;left:var(--x);top:var(--y);width:var(--s);height:var(--s);border-radius:50%;background:var(--cyan);transform:translate(-50%,-50%);opacity:.8}
.s17-node.root{background:var(--cool-paper);box-shadow:0 0 20px var(--cyan)}
.s17-edge{position:absolute;left:var(--x);top:var(--y);width:var(--l);height:1px;background:rgba(46,230,255,.25);transform:rotate(var(--r));transform-origin:left}
.s17-nums{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s17-nums b{display:block;font:800 clamp(20px,3.8cqw,42px)/.8 var(--font-display);letter-spacing:-.05em;color:var(--cool-paper)}
.s17-nums .hot{color:var(--cyan)}
@media(max-width:620px){.s17-title{font-size:clamp(31px,8.4cqw,48px)}.s17-tree{top:40cqh;bottom:24cqh}.s17-node{width:var(--s);height:var(--s)}.s17-nums{font-size:7px;flex-wrap:wrap;gap:.5em}.s17-nums b{font-size:22px}.s17-nums span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p17-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p17',n:'17',title:'Codex'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s17';root.replaceChildren(scene);
 // 267 threads / 10 => 27 nodes; 245 spawn edges noted, not drawn one-to-one.
 let nodes='',edges='';const pts=[[50,12]];
 for(let i=0;i<5;i++){pts.push([18+i*16,36])}
 for(let i=0;i<7;i++){pts.push([10+i*13,63])}
 for(let i=0;i<14;i++){pts.push([9+(i%7)*13,84])}
 pts.forEach(([x,y],i)=>{nodes+=`<i class="s17-node ${i===0?'root':''}" style="--x:${x}%;--y:${y}%;--s:${i===0?9:i<6?6:4}px"></i>`});
 pts.forEach(([x,y],i)=>{if(i===0)return;const p=pts[Math.max(0,Math.floor((i-1)/5))];const dx=x-p[0],dy=y-p[1];edges+=`<i class="s17-edge" style="--x:${p[0]}%;--y:${p[1]}%;--l:${Math.hypot(dx,dy)}%;--r:${Math.atan2(dy,dx)}rad"></i>`});
 scene.innerHTML=`<div class="s17-kicker mono">17 · Codex</div><div class="s17-side">267 threads / 245 edges<br>3,74 млрд токенов</div><h2 class="s17-title">Дерево,<br><em>которого не было.</em></h2><div class="s17-tree">${edges}${nodes}</div><div class="s17-nums"><span><b>3,74</b> млрд</span><span><b>267</b> threads</span><span class="hot"><b>245</b> spawn-edges</span></div>`;
 const allNodes=[...scene.querySelectorAll('.s17-node')],allEdges=[...scene.querySelectorAll('.s17-edge')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s17-kicker,.s17-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s17-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(allEdges,{scaleX:0,opacity:0,duration:.5,stagger:.02,ease:'power2.out'},.35).from(allNodes,{scale:0,opacity:0,duration:.35,stagger:.025,ease:'back.out(1.5)'},.55).from(scene.querySelector('.s17-nums'),{opacity:0,duration:.4},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(allNodes,{opacity:.45,duration:.7,stagger:{each:.03,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

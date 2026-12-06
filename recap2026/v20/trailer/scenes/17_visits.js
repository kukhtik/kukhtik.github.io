const CSS = `
.s17{background:radial-gradient(90% 80% at 50% 48%,#0d1118,#090a0c 66%)}
.s17-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s17-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s17-map{position:absolute;left:50%;top:50%;width:min(90cqw,76cqh);aspect-ratio:1;transform:translate(-50%,-50%);z-index:2}
.s17-map svg{width:100%;height:100%;overflow:visible}
.s17-node{fill:rgba(241,237,229,.45);stroke:rgba(241,237,229,.2);stroke-width:1}
.s17-node.hot{fill:var(--blue);stroke:var(--blue);filter:drop-shadow(0 0 8px rgba(138,166,255,.5))}
.s17-link{stroke:rgba(138,166,255,.18);stroke-width:1;stroke-dasharray:2 5}
.s17-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s17-big b{display:block;color:var(--paper);font:800 clamp(34px,8cqw,78px)/.8 var(--font-display);margin-bottom:.4em}
.s17-domain{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s17-domain b{display:block;color:var(--blue);font:800 clamp(24px,5.4cqw,52px)/.8 var(--font-display);margin-bottom:.4em}
.s17-months{position:absolute;left:7cqw;top:14cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s17-months b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-visits-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'visits',n:'17',title:'Маршрут привычек'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s17';root.replaceChildren(scene);root=scene;
 const nodes=Array.from({length:28},(_,i)=>{const a=i/28*Math.PI*2+0.2;const r=55+(i%5)*28;const x=200+Math.cos(a)*r;const y=200+Math.sin(a)*r;return {x,y,i};});
 const links=nodes.slice(0,14).map((n,i)=>{const m=nodes[(i*3+7)%nodes.length];return `<line class="s17-link" x1="${n.x}" y1="${n.y}" x2="${m.x}" y2="${m.y}"/>`}).join('');
 const circles=nodes.map((n,i)=>`<circle class="s17-node${i%7===0?' hot':''}" cx="${n.x}" cy="${n.y}" r="${i%7===0?5+(i%3):1.5+(i%4)}" data-i="${i}"/>`).join('');
 root.innerHTML=`<div class="s17-kicker mono">${data.tag}</div><div class="s17-months"><b>8 месяцев</b> маршрута</div><div class="s17-map"><svg viewBox="0 0 400 400" role="img" aria-label="208 доменов и 4 330 визитов">${links}${circles}</svg></div><div class="s17-big"><b>4 330</b>визитов</div><div class="s17-domain"><b>208</b>доменов</div>`;
 const nodeEls=[...root.querySelectorAll('.s17-node')];
 const linkEls=[...root.querySelectorAll('.s17-link')];
 const big=root.querySelector('.s17-big');
 const domain=root.querySelector('.s17-domain');
 const tl=gsap.timeline({paused:true});
 gsap.set(nodeEls,{opacity:0,scale:.2,transformOrigin:'200px 200px'});
 gsap.set(linkEls,{opacity:0});
 tl.to(nodeEls,{opacity:1,scale:1,duration:.45,stagger:{each:.03,from:'random'},ease:'back.out(1.6)'},0)
   .to(linkEls,{opacity:1,duration:.5,stagger:.03,ease:'power2.out'},.4)
   .from(big,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.1)
   .from(domain,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s17-node.hot'),{scale:1.3,duration:1.4,repeat:-1,yoyo:true,stagger:.12,ease:'sine.inOut'}),meta:{...meta,data}};
}

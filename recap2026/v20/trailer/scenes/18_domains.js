const CSS = `
.s18{background:radial-gradient(90% 80% at 50% 40%,#12131a,#090a0c 66%)}
.s18-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s18-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s18-line{position:absolute;left:10cqw;right:10cqw;top:48cqh;height:2px;background:var(--blue);z-index:2;transform-origin:left;box-shadow:0 0 14px rgba(138,166,255,.4)}
.s18-stop{position:absolute;top:47.4cqh;width:1.2cqw;height:1.2cqw;border-radius:50%;background:var(--ink);border:2px solid var(--blue);transform:translate(-50%,-50%);z-index:4}
.s18-stop.hot{width:2.2cqw;height:2.2cqw;background:var(--orange);border-color:var(--orange);box-shadow:0 0 14px rgba(255,91,46,.6)}
.s18-lab{position:absolute;top:40.5cqh;transform:translateX(-50%);z-index:5;text-align:center;font:400 7px/1.3 var(--font-mono);color:var(--paper);white-space:nowrap}
.s18-lab b{display:block;color:var(--orange);font:800 clamp(14px,3cqw,28px)/1 var(--font-display);margin-bottom:.35em}
.s18-lab small{display:block;color:var(--muted);font-size:7px}
.s18-stop:nth-of-type(even)+.s18-lab{top:51.5cqh}
.s18-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s18-big b{display:block;color:var(--paper);font:800 clamp(38px,9cqw,84px)/.8 var(--font-display);margin-bottom:.4em}
.s18-side{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s18-side b{display:block;color:var(--blue);font:800 clamp(22px,5cqw,48px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-domains-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'domains',n:'18',title:'Пять остановок'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s18';root.replaceChildren(scene);root=scene;
 const max=data.items[0][1];
 const stops=data.items.map(([name,val],i)=>{const x=16+i*17;return {name,val,x,i}});
 const stopHtml=stops.map((s,i)=>`<div class="s18-stop${i===0?' hot':''}" style="left:${s.x}%"></div><div class="s18-lab" style="left:${s.x}%"><b>${s.val}</b><small>${s.name}</small></div>`).join('');
 root.innerHTML=`<div class="s18-kicker mono">${data.tag}</div><div class="s18-note">208 доменов<br>8 месяцев</div><div class="s18-line"></div>${stopHtml}<div class="s18-big"><b>436</b>opencode.ai</div><div class="s18-side"><b>5</b>остановок</div>`;
 const line=root.querySelector('.s18-line');
 const stopEls=[...root.querySelectorAll('.s18-stop')];
 const labs=[...root.querySelectorAll('.s18-lab')];
 const big=root.querySelector('.s18-big');
 const side=root.querySelector('.s18-side');
 const tl=gsap.timeline({paused:true});
 gsap.set(stopEls,{scale:0,opacity:0});
 gsap.set(labs,{opacity:0,y:8});
 tl.fromTo(line,{scaleX:0},{scaleX:1,duration:1.0,ease:'expo.inOut'},0)
   .to(stopEls,{scale:1,opacity:1,duration:.35,stagger:.13,ease:'back.out(2)'},.35)
   .to(labs,{opacity:1,y:0,duration:.35,stagger:.13,ease:'power2.out'},.5)
   .from(big,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.2)
   .from(side,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.3)
   .to(stopEls[0],{scale:1.35,duration:.2,ease:'power2.out'},1.5);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(stopEls,{scale:1.12,duration:1.4,repeat:-1,yoyo:true,stagger:.08,ease:'sine.inOut'}),meta:{...meta,data}};
}

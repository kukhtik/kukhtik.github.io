const CSS = `
.s22{background:radial-gradient(90% 80% at 50% 45%,#12101a,#090a0c 66%)}
.s22-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:#ff9ac4}
.s22-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s22-spiral{position:absolute;left:50%;top:48%;width:min(80cqw,66cqh);aspect-ratio:1;transform:translate(-50%,-50%);z-index:2}
.s22-spiral svg{width:100%;height:100%;overflow:visible}
.s22-path{fill:none;stroke:rgba(255,154,196,.62);stroke-width:1.5;stroke-linecap:round;filter:drop-shadow(0 0 8px rgba(255,154,196,.2))}
.s22-dot{fill:var(--orange)}
.s22-big{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);z-index:5;text-align:center;white-space:nowrap}
.s22-big b{display:block;font:800 clamp(46px,12cqw,116px)/.8 var(--font-display);letter-spacing:-.08em;color:var(--paper)}
.s22-big small{display:block;font:400 8px/1.3 var(--font-mono);letter-spacing:.12em;color:var(--muted);text-transform:uppercase;margin-top:.8em}
.s22-title{position:absolute;left:7cqw;right:7cqw;bottom:8cqh;z-index:6;font:400 clamp(11px,1.8cqw,14px)/1.35 var(--font-body);color:var(--muted);max-width:42ch}
.s22-title b{color:var(--paper);font-weight:500}
.s22-date{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s22-date b{display:block;color:var(--orange);font:700 14px/1 var(--font-mono);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-session-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'session',n:'22',title:'1 014 сообщений'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s22';root.replaceChildren(scene);root=scene;
 let path='';for(let i=0;i<260;i++){const a=i*.12;const r=2+i*.62;const x=200+Math.cos(a)*r;const y=200+Math.sin(a)*r;path+=`${i?'L':'M'}${x.toFixed(1)} ${y.toFixed(1)} `;}
 const dots=Array.from({length:18},(_,i)=>{const a=i*.7;const r=45+i*8;return `<circle class="s22-dot" cx="${200+Math.cos(a)*r}" cy="${200+Math.sin(a)*r}" r="${i%4===0?2.4:1}"/>`}).join('');
 root.innerHTML=`<div class="s22-kicker mono">${data.tag}</div><div class="s22-note">1 декабря<br>2026</div><div class="s22-spiral"><svg viewBox="0 0 400 400" role="img" aria-label="Спираль сессии 1 014 сообщений"><path class="s22-path" d="${path}"/>${dots}</svg><div class="s22-big"><b>1 014</b><small>сообщений</small></div></div><div class="s22-title"><b>${data.title}.</b> Один разговор длиной в 1 014 витков.</div><div class="s22-date"><b>01.12</b>2026</div>`;
 const spiral=root.querySelector('.s22-path');
 const dotEls=[...root.querySelectorAll('.s22-dot')];
 const big=root.querySelector('.s22-big');
 const title=root.querySelector('.s22-title');
 const date=root.querySelector('.s22-date');
 const len=spiral.getTotalLength?spiral.getTotalLength():1200;
 const tl=gsap.timeline({paused:true});
 gsap.set(spiral,{strokeDasharray:len,strokeDashoffset:len});
 gsap.set(dotEls,{opacity:0,scale:.2});
 tl.to(spiral,{strokeDashoffset:0,duration:1.6,ease:'power2.inOut'},0)
   .to(dotEls,{opacity:1,scale:1,duration:.35,stagger:.04,ease:'back.out(1.5)'},.3)
   .from(big,{scale:.5,opacity:0,duration:.55,ease:'back.out(1.7)'},.7)
   .from(title,{opacity:0,y:14,duration:.45,ease:'power2.out'},1.2)
   .from(date,{opacity:0,y:14,duration:.4,ease:'power2.out'},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(dotEls,{opacity:.55,duration:1.5,repeat:-1,yoyo:true,stagger:.03,ease:'sine.inOut'}),meta:{...meta,data}};
}

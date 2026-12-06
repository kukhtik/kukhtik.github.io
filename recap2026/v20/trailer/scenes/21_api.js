const CSS = `
.s21{background:radial-gradient(90% 80% at 50% 40%,#0c1217,#090a0c 66%)}
.s21-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s21-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s21-pipes{position:absolute;left:5cqw;right:5cqw;top:18cqh;height:58cqh;z-index:2}
.s21-pipes svg{width:100%;height:100%;overflow:visible}
.s21-main{fill:none;stroke:rgba(138,166,255,.35);stroke-width:12;stroke-linecap:square}
.s21-term{fill:none;stroke:var(--orange);stroke-width:18;stroke-linecap:square;filter:drop-shadow(0 0 12px rgba(255,91,46,.35))}
.s21-thin{fill:none;stroke:rgba(241,237,229,.22);stroke-width:3}
.s21-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s21-big b{display:block;color:var(--paper);font:800 clamp(32px,7.5cqw,72px)/.8 var(--font-display);margin-bottom:.4em}
.s21-termn{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s21-termn b{display:block;color:var(--orange);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s21-share{position:absolute;left:7cqw;top:14cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s21-share b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-api-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'api',n:'21',title:'Трубы вызовов'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s21';root.replaceChildren(scene);root=scene;
 root.innerHTML=`<div class="s21-kicker mono">${data.tag}</div><div class="s21-share"><b>131 505</b> API-вызовов</div><div class="s21-pipes"><svg viewBox="0 0 400 260" role="img" aria-label="API и terminal: трубы вызовов"><path class="s21-main" d="M10 180 H150 Q170 180 170 160 V80 Q170 60 190 60 H390"/><path class="s21-term" d="M10 210 H250 Q275 210 275 185 V130 H390"/><path class="s21-thin" d="M10 230 H110 Q130 230 130 210 V160 H390"/><path class="s21-thin" d="M10 240 H70 Q90 240 90 220 V40 H390"/></svg></div><div class="s21-big"><b>131 505</b>API-вызовов</div><div class="s21-termn"><b>57,4 %</b>terminal · 96 702</div>`;
 const main=root.querySelector('.s21-main');
 const term=root.querySelector('.s21-term');
 const thins=[...root.querySelectorAll('.s21-thin')];
 const big=root.querySelector('.s21-big');
 const termn=root.querySelector('.s21-termn');
 const share=root.querySelector('.s21-share');
 const tl=gsap.timeline({paused:true});
 gsap.set([main,term,...thins],{strokeDasharray:600,strokeDashoffset:600});
 tl.to(main,{strokeDashoffset:0,duration:1.1,ease:'expo.inOut'},0)
   .to(thins,{strokeDashoffset:0,duration:.8,stagger:.15,ease:'power2.out'},.15)
   .to(term,{strokeDashoffset:0,duration:1.0,ease:'expo.inOut'},.55)
   .from(share,{opacity:0,y:-8,duration:.35,ease:'power2.out'},.2)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2)
   .from(termn,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(term,{opacity:.72,duration:1.3,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

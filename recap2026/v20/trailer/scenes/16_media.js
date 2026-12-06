const CSS = `
.s16{background:radial-gradient(90% 80% at 50% 0%,#17100f,#090a0c 66%)}
.s16-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--orange)}
.s16-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s16-strip{position:absolute;left:-8cqw;right:-8cqw;top:30cqh;height:36cqh;background:#111;border-top:1.2cqh solid #0b0b0b;border-bottom:1.2cqh solid #0b0b0b;z-index:2;overflow:hidden;transform:rotate(-3deg)}
.s16-strip::before,.s16-strip::after{content:'';position:absolute;left:0;right:0;height:1.2cqh;background:repeating-linear-gradient(90deg,transparent 0 8cqw,#2a2a2a 8cqw 8.8cqw);z-index:3}
.s16-strip::before{top:-1.2cqh}.s16-strip::after{bottom:-1.2cqh}
.s16-reel{position:absolute;left:0;top:1.8cqh;display:flex;gap:1.2cqw;height:calc(100% - 3.6cqh);will-change:transform}
.s16-frame{position:relative;width:13cqw;height:100%;border:1px solid rgba(241,237,229,.22);background:linear-gradient(140deg,rgba(241,237,229,.14),rgba(241,237,229,.02));flex:0 0 auto;overflow:hidden}
.s16-frame.v{height:120%;top:-10%;background:linear-gradient(140deg,rgba(255,91,46,.28),rgba(255,91,46,.04));border-color:rgba(255,91,46,.45)}
.s16-frame span{position:absolute;left:4px;bottom:4px;font:400 5px/1 var(--font-mono);color:rgba(241,237,229,.5)}
.s16-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s16-big b{display:block;color:var(--paper);font:800 clamp(38px,9cqw,88px)/.8 var(--font-display);margin-bottom:.4em}
.s16-min{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s16-min b{display:block;color:var(--orange);font:800 clamp(24px,5.4cqw,52px)/.8 var(--font-display);margin-bottom:.4em}
`;
const style=document.createElement('style');style.id='scene-media-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'media',n:'16',title:'Плёнка года'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s16';root.replaceChildren(scene);root=scene;
 const frames=Array.from({length:24},(_,i)=>`<div class="s16-frame${i%5<2?' v':''}"><span>${String(i+1).padStart(3,'0')}</span></div>`).join('');
 root.innerHTML=`<div class="s16-kicker mono">${data.tag}</div><div class="s16-note">119 видео<br>89 вертикальных</div><div class="s16-strip"><div class="s16-reel">${frames}</div></div><div class="s16-big"><b>119</b>видео на плёнке</div><div class="s16-min"><b>53,5</b>минуты</div>`;
 const reel=root.querySelector('.s16-reel');
 const framesEls=[...root.querySelectorAll('.s16-frame')];
 const big=root.querySelector('.s16-big');
 const min=root.querySelector('.s16-min');
 const tl=gsap.timeline({paused:true});
 gsap.set(reel,{x:'14cqw'});
 gsap.set(framesEls,{opacity:0,scale:.85});
 tl.to(framesEls,{opacity:1,scale:1,duration:.3,stagger:.025,ease:'power2.out'},0)
   .to(reel,{x:'-8cqw',duration:1.7,ease:'power3.out'},.1)
   .from(big,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.2)
   .from(min,{opacity:0,y:18,duration:.45,ease:'power2.out'},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(reel,{x:'-=1.2cqw',duration:5,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

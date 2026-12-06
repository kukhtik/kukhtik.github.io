const CSS = `
.s10{background:radial-gradient(90% 80% at 50% 50%,#111018,#090a0c 64%)}
.s10-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s10-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s10-map{position:absolute;left:50%;top:50%;width:min(86cqw,74cqh);aspect-ratio:1;transform:translate(-50%,-50%);z-index:2}
.s10-map svg{width:100%;height:100%;overflow:visible}
.s10-voice{fill:rgba(241,237,229,.25);stroke:rgba(241,237,229,.45);stroke-width:1}
.s10-voice.top{fill:rgba(138,166,255,.7);stroke:var(--blue)}
.s10-link{stroke:rgba(138,166,255,.36);stroke-width:1;stroke-dasharray:2 4}
.s10-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:4;text-align:center;white-space:nowrap}
.s10-core b{display:block;font:800 clamp(48px,13cqw,124px)/.75 var(--font-display);letter-spacing:-.08em;color:var(--paper)}
.s10-core small{display:block;font:400 8px/1.3 var(--font-mono);color:var(--muted);letter-spacing:.12em;text-transform:uppercase;margin-top:.8em}
.s10-top{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s10-top b{display:block;color:var(--blue);font:800 clamp(30px,7cqw,68px)/.8 var(--font-display);margin-bottom:.4em}
.s10-sessions{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s10-sessions b{display:block;color:var(--paper);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s10-list{position:absolute;left:7cqw;top:14cqh;z-index:6;font:400 7px/1.5 var(--font-mono);color:var(--muted);display:grid;gap:1.2cqh}
.s10-list span b{color:var(--paper);font-weight:500;margin-right:.6em}
`;
const style=document.createElement('style');style.id='scene-profiles-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'profiles',n:'10',title:'25 голосов'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s10';root.replaceChildren(scene);root=scene;
 const pts=Array.from({length:data.count},(_,i)=>{
  const a=(i/data.count)*Math.PI*2 - Math.PI/2;
  const top=i<5; const r=top?78:150+(i%4)*10;
  const size=top?8+(5-i)*2.5:2.5+(i%5)*1.2;
  return `<circle class="s10-voice${top?' top':''}" cx="${200+Math.cos(a)*r}" cy="${200+Math.sin(a)*r}" r="${size}" data-i="${i}"/>`;
 }).join('');
 const links=Array.from({length:5},(_,i)=>{const a=(i/data.count)*Math.PI*2-Math.PI/2;const r=78;return `<line class="s10-link" x1="200" y1="200" x2="${200+Math.cos(a)*r}" y2="${200+Math.sin(a)*r}"/>`}).join('');
 root.innerHTML=`<div class="s10-kicker mono">${data.tag}</div><div class="s10-note">2 135 сессий<br>25 профилей</div><div class="s10-list">${data.items.slice(0,5).map(([n,v])=>`<span><b>${n}</b>${v.toLocaleString('ru-RU')}</span>`).join('')}</div><div class="s10-map"><svg viewBox="0 0 400 400" role="img" aria-label="25 профилей, топ-5 в ядре">${links}${pts}</svg><div class="s10-core"><b>25</b><small>голосов · 2 135 сессий</small></div></div><div class="s10-top"><b>59,8 %</b>топ-5 профилей</div><div class="s10-sessions"><b>2 135</b>сессий</div>`;
 const voices=[...root.querySelectorAll('.s10-voice')];
 const linksEls=[...root.querySelectorAll('.s10-link')];
 const core=root.querySelector('.s10-core');
 const tl=gsap.timeline({paused:true});
 gsap.set(voices,{opacity:0,scale:.2,transformOrigin:'200px 200px'});
 gsap.set(linksEls,{scaleX:0,transformOrigin:'200px 200px'});
 tl.from(core,{scale:.4,opacity:0,duration:.55,ease:'back.out(1.7)'},0)
   .to(voices,{opacity:1,scale:1,duration:.5,stagger:{each:.035,from:'random'},ease:'back.out(1.6)'},.2)
   .to(linksEls,{scaleX:1,duration:.7,stagger:.05,ease:'expo.out'},.7)
   .from(root.querySelector('.s10-top'),{opacity:0,y:14,duration:.4,ease:'power2.out'},1.1)
   .from(root.querySelector('.s10-sessions'),{opacity:0,y:14,duration:.4,ease:'power2.out'},1.2)
   .from(root.querySelector('.s10-list'),{opacity:0,x:-12,duration:.4,ease:'power2.out'},1.0);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s10-voice.top'),{scale:1.16,duration:1.2,repeat:-1,yoyo:true,stagger:.08,ease:'sine.inOut'}),meta:{...meta,data}};
}

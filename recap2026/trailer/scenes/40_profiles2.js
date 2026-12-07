const CSS = `
.s40{--paper:#eef4f8;--muted:#8ba6b5;background:radial-gradient(100% 85% at 22% 24%,#0b2029,#05080d 70%)}
.s40-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--cyan)}
.s40-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s40-rack{position:absolute;left:7cqw;top:20cqh;bottom:24cqh;width:46cqw;z-index:2;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(6,1fr);gap:.9cqw}
.s40-slot{position:relative;border:1px solid rgba(245,249,255,.12);background:rgba(245,249,255,.035);min-width:0}
.s40-slot.on{border-color:rgba(46,230,255,.42);background:rgba(46,230,255,.07)}
.s40-slot.idle{border-color:rgba(245,249,255,.18);opacity:.58}
.s40-slot.empty{border-style:dashed;border-color:rgba(245,249,255,.2);opacity:.32}
.s40-slot .led{position:absolute;left:1cqw;top:1cqh;width:4px;height:4px;border-radius:50%;background:var(--cyan);box-shadow:0 0 6px rgba(46,230,255,.7)}
.s40-slot.idle .led{background:var(--muted);box-shadow:none}
.s40-slot.empty .led{display:none}
.s40-slot b{position:absolute;left:1cqw;bottom:1cqh;font:400 clamp(6px,1.05cqw,9px)/1 var(--font-mono);color:var(--muted)}
.s40-slot.on b{color:var(--paper)}
.s40-big{position:absolute;left:56cqw;right:var(--safe-r);top:20cqh;z-index:4;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s40-big b{display:block;color:var(--paper);font:800 clamp(30px,6.6cqw,66px)/.8 var(--font-display);margin-bottom:.4em}
.s40-rows{position:absolute;left:56cqw;right:var(--safe-r);top:38cqh;z-index:4}
.s40-row{display:flex;justify-content:space-between;align-items:baseline;gap:1.2cqw;border-top:1px solid rgba(245,249,255,.1);padding:1.05cqh 0;font:400 clamp(6px,1.05cqw,9px)/1.2 var(--font-mono);color:var(--muted)}
.s40-row b{color:var(--paper);font:800 clamp(14px,2.8cqw,28px)/.9 var(--font-display);white-space:nowrap}
.s40-row.hot b{color:var(--cyan)}
.s40-meta{position:absolute;left:56cqw;right:var(--safe-r);top:66cqh;z-index:4;font:400 clamp(6px,1.05cqw,9px)/1.3 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.s40-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:4.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.2 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.07em}
.s40-foot b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-profiles2-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'profiles2',n:'40',title:'Стойка'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s40';root.replaceChildren(scene);root=scene;
 const slots=Array.from({length:data.total},(_,i)=>{
  const cls=i<data.active?'on':(i<data.active+data.silent?'idle':'empty');
  const num=String(i+1).padStart(2,'0');
  return `<div class="s40-slot ${cls}"><i class="led"></i><b>${cls==='empty'?'—':num}</b></div>`;
 }).join('');
 root.innerHTML=`
  <div class="s40-kicker mono">${data.tag}</div>
  <div class="s40-note">24 профиля<br>23 state.db</div>
  <div class="s40-rack">${slots}</div>
  <div class="s40-big"><b>${data.active}</b>активных</div>
  <div class="s40-rows">
   <div class="s40-row hot"><span>state.db</span><b>${data.state}</b></div>
   <div class="s40-row"><span>профилей</span><b>${data.total}</b></div>
   <div class="s40-row"><span>сообщений</span><b>${data.messages.toLocaleString('ru-RU')}</b></div>
  </div>
  <div class="s40-meta">2 тихих · 1 без state</div>
  <div class="s40-foot"><span>hermes · <b>profiles</b></span><span>07.12.2026</span></div>`;
 const slotEls=[...root.querySelectorAll('.s40-slot')];
 const big=root.querySelector('.s40-big');
 const rows=root.querySelector('.s40-rows');
 const metaEl=root.querySelector('.s40-meta');
 const foot=root.querySelector('.s40-foot');
 const tl=gsap.timeline({paused:true});
 tl.from(slotEls,{opacity:0,y:12,stagger:.015,duration:.38,ease:'power2.out'},0)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},.55)
   .from(rows,{opacity:0,x:18,duration:.5,ease:'power2.out'},.7)
   .from(metaEl,{opacity:0,duration:.4,ease:'power2.out'},1.05)
   .from(foot,{opacity:0,duration:.35,ease:'power2.out'},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s40-slot.on .led'),{opacity:.35,duration:1.4,repeat:-1,yoyo:true,stagger:.05,ease:'sine.inOut'}),meta:{...meta,data}};
}

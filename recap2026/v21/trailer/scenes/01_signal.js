const CSS = `
.s01{background:#070504;color:var(--old-paper)}
.s01-room{position:absolute;left:5cqw;right:var(--safe-r);top:22cqh;bottom:11cqh;perspective:1000px;perspective-origin:50% 30%}
.s01-desk{position:absolute;left:0;right:0;bottom:0;height:62%;background:linear-gradient(180deg,#1a110c,#080604);transform:rotateX(58deg);transform-origin:bottom;border-top:1px solid rgba(241,237,229,.18)}
.s01-desk:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(241,237,229,.04) 0 1px,transparent 1px 7vw);opacity:.6}
.s01-screen{position:absolute;bottom:34%;width:33%;height:43%;border:1px solid rgba(241,237,229,.35);background:#0a0806;box-shadow:0 22px 50px rgba(0,0,0,.5);overflow:hidden}
.s01-screen.old{left:10%;transform:rotateY(8deg);border-color:rgba(255,91,46,.55)}
.s01-screen.new{right:10%;transform:rotateY(-8deg);border-color:rgba(46,230,255,.35);background:#05080d}
.s01-screen:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(241,237,229,.12) 0 1px,transparent 1px 7px);opacity:.25}
.s01-screen.old:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent,rgba(255,91,46,.18));animation:none}
.s01-boot{position:absolute;left:8%;right:8%;height:1px;background:var(--old-amber);top:var(--y);opacity:var(--o)}
.s01-led{position:absolute;right:6%;bottom:6%;width:5px;height:5px;border-radius:50%;background:var(--old-amber);box-shadow:0 0 14px var(--old-amber)}
.s01-screen.new .s01-led{background:var(--cyan);box-shadow:0 0 14px var(--cyan);opacity:.45}
.s01-pool{position:absolute;bottom:-2%;height:11%;border-radius:50%;background:radial-gradient(ellipse at center,rgba(255,91,46,.22),transparent 70%);filter:none}
.s01-pool.old{left:5%;width:40%;background:radial-gradient(ellipse at center,rgba(255,91,46,.28),transparent 70%)}
.s01-pool.new{right:5%;width:48%;background:radial-gradient(ellipse at center,rgba(46,230,255,.13),transparent 70%)}
.s01-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--old-amber)}
.s01-title{position:absolute;left:7cqw;top:14cqh;z-index:6;font:800 clamp(38px,7.2cqw,92px)/.88 var(--font-display);letter-spacing:-.07em}
.s01-title em{font-style:normal;color:var(--old-amber)}
.s01-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.4 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:rgba(241,237,229,.45)}
.s01-side b{display:block;color:var(--cool-paper);font-weight:400}
.s01-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:6;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.6cqh;font:400 8px/1.4 var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:rgba(241,237,229,.52)}
.s01-copy b{color:var(--old-paper);font-weight:500}
.s01-copy .new{color:rgba(46,230,255,.7)}
@media(max-width:620px){.s01-room{left:4cqw;right:var(--safe-r);top:26cqh;bottom:16cqh}.s01-screen{width:36%;height:45%;bottom:38%}.s01-screen.old{left:2%}.s01-screen.new{right:2%}.s01-title{font-size:clamp(31px,8.4cqw,48px);top:15cqh;max-width:13ch}.s01-side{font-size:7px}.s01-copy{font-size:7px;flex-wrap:wrap;bottom:9cqh;gap:.5em}.s01-copy span:nth-child(2){display:none}}
`;
const style=document.createElement('style');style.id='scene-p01-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p01',n:'01',title:'Комната'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s01';root.replaceChildren(scene);
 let lines='';for(let i=0;i<7;i++){lines+=`<i class="s01-boot" style="--y:${12+i*10}%;--o:${.25+(i%3)*.18}"></i>`}
 scene.innerHTML=`<div class="s01-room"><div class="s01-desk"></div><div class="s01-screen old">${lines}<i class="s01-led"></i></div><div class="s01-screen new"><i class="s01-led"></i></div><i class="s01-pool old"></i><i class="s01-pool new"></i></div><div class="s01-kicker mono">01 · комната</div><div class="s01-side">31.12.2026<br><b>23:47</b></div><h2 class="s01-title">Одна комната.<br><em>Две машины.</em></h2><div class="s01-copy"><span><b>старая</b> ещё светится</span><span class="new"><b>новая</b> ещё тёмная</span><span>01 / 46</span></div>`;
 const oldScreen=scene.querySelector('.s01-screen.old'), newScreen=scene.querySelector('.s01-screen.new');
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s01-room'),{scale:.9,opacity:0,duration:1.0,ease:'expo.out'},0)
   .from(scene.querySelectorAll('.s01-screen'),{y:30,opacity:0,duration:.8,stagger:.12,ease:'expo.out'},.25)
   .from(scene.querySelectorAll('.s01-boot'),{scaleX:0,transformOrigin:'left',duration:.6,stagger:.06,ease:'power2.out'},.55)
   .from(scene.querySelector('.s01-kicker,.s01-side'),{opacity:0,y:8,duration:.35,stagger:.08},.7)
   .from(scene.querySelector('.s01-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.8)
   .from(scene.querySelector('.s01-copy'),{opacity:0,duration:.4,ease:'power2.out'},1.2)
   .to(newScreen,{borderColor:'rgba(238,244,248,.18)',duration:.8},1.1);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>{
   const t=gsap.timeline({repeat:-1});
   t.to(scene.querySelector('.s01-screen.new .s01-led'),{opacity:1,duration:.55,yoyo:true,repeat:1,ease:'sine.inOut'})
    .to(scene.querySelector('.s01-screen.old .s01-led'),{opacity:.45,duration:.7,yoyo:true,repeat:1,ease:'sine.inOut'},.2)
    .to(scene.querySelectorAll('.s01-boot'),{opacity:.45,duration:.5,stagger:{each:.04,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'},.1);
   return t;
 },meta:{...meta,data}};
}

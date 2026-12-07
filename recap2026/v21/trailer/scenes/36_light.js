const CSS=`
.s36{background:#050508;color:var(--cool-paper)}
.s36-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s36-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s36-title em{font-style:normal;color:var(--cyan)}
.s36-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s36-screens{position:absolute;left:7cqw;right:var(--safe-r);top:44cqh;bottom:21cqh;display:flex;align-items:center;justify-content:space-around}
.s36-screen{position:relative;width:34cqw;height:30cqh;border:1px solid rgba(238,244,248,.18);background:#08090b;overflow:hidden}
.s36-screen.old{opacity:.45}
.s36-screen.new{border-color:rgba(46,230,255,.4);box-shadow:0 0 60px rgba(46,230,255,.12)}
.s36-screen:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(46,230,255,.18),transparent)}
.s36-screen.old:before{background:linear-gradient(180deg,rgba(255,91,46,.06),transparent)}
.s36-screen i{position:absolute;left:8%;right:8%;height:1px;background:rgba(238,244,248,.2);top:var(--y)}
.s36-screen.new i{background:rgba(46,230,255,.4)}
.s36-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s36-copy b{color:var(--cyan);font-weight:500}
@media(max-width:620px){.s36-title{font-size:clamp(31px,8.4cqw,48px)}.s36-screens{top:43cqh;bottom:25cqh}.s36-screen{width:41cqw;height:24cqh}.s36-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s36-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p36-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p36',n:'36',title:'Свет'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s36';root.replaceChildren(scene);
 const lines='';const oldL=Array.from({length:5},(_,i)=>`<i style="--y:${22+i*13}%"></i>`).join('');const newL=Array.from({length:7},(_,i)=>`<i style="--y:${16+i*11}%"></i>`).join('');
 scene.innerHTML=`<div class="s36-kicker mono">36 · свет</div><div class="s36-side">после тишины<br>31.12.2026</div><h2 class="s36-title">Старая<br><em>гаснет.</em></h2><div class="s36-screens"><div class="s36-screen old">${oldL}</div><div class="s36-screen new">${newL}</div></div><div class="s36-copy"><span><b>старая</b> гаснет</span><span><b>новая</b> светит</span><span>не замена</span></div>`;
 const oldS=scene.querySelector('.s36-screen.old'),newS=scene.querySelector('.s36-screen.new');
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s36-kicker,.s36-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s36-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from([oldS,newS],{opacity:0,scale:.9,duration:.8,stagger:.1,ease:'power2.out'},.25).from(scene.querySelectorAll('.s36-screen i'),{scaleX:0,duration:.5,stagger:.025,ease:'power1.out'},.55).from(scene.querySelector('.s36-copy'),{opacity:0,duration:.35},1.45);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(newS,{opacity:.75,duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

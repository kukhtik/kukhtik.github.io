const CSS=`
.s43{background:#050506;color:var(--cool-paper)}
.s43-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s43-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s43-title em{font-style:normal;color:var(--cyan)}
.s43-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.4);text-transform:uppercase}
.s43-screen{position:absolute;left:50%;top:50%;width:48cqw;height:27cqh;transform:translate(-50%,-50%);border:1px solid rgba(238,244,248,.2);background:#08090b;z-index:4}
.s43-screen:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(238,244,248,.045) 0 1px,transparent 1px 8px)}
.s43-cursor{position:absolute;left:8%;top:24%;width:8px;height:1.2em;background:var(--cyan);box-shadow:0 0 12px var(--cyan)}
.s43-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.12);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s43-copy b{color:var(--cool-paper);font-weight:500}
@media(max-width:620px){.s43-title{font-size:clamp(31px,8.4cqw,48px)}.s43-screen{width:67cqw;height:25cqh}.s43-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s43-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p43-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p43',n:'43',title:'Курсор'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s43';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s43-kicker mono">43 · курсор</div><div class="s43-side">пустой экран<br>31.12.2026</div><h2 class="s43-title">Курсор<br><em>мигает.</em></h2><div class="s43-screen"><i class="s43-cursor"></i></div><div class="s43-copy"><span><b>0</b> строк</span><span><b>1</b> курсор</span><span>конец</span></div>`;
 const cur=scene.querySelector('.s43-cursor');
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s43-kicker,.s43-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s43-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s43-screen'),{opacity:0,scale:.94,duration:.8,ease:'power2.out'},.25).from(cur,{scaleY:0,duration:.4,ease:'power2.out'},.65).from(scene.querySelector('.s43-copy'),{opacity:0,duration:.35},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(cur,{opacity:0,duration:.55,yoyo:true,repeat:-1,ease:'steps(1)'}),meta:{...meta,data}};
}

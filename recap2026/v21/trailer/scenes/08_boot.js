const CSS = `
.s08{background:#05080b;color:var(--cool-paper)}
.s08-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s08-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(36px,6.8cqw,86px)/.9 var(--font-display);letter-spacing:-.07em}
.s08-title em{font-style:normal;color:var(--cyan)}
.s08-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s08-term{position:absolute;left:7cqw;right:var(--safe-r);top:42cqh;bottom:19cqh;border:1px solid rgba(46,230,255,.25);background:rgba(46,230,255,.03);padding:2.4cqw;overflow:hidden}
.s08-term:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(238,244,248,.045) 0 1px,transparent 1px 8px);pointer-events:none}
.s08-ln{position:relative;z-index:2;font:400 clamp(8px,1.1cqw,12px)/1.8 var(--font-mono);color:rgba(238,244,248,.55);white-space:nowrap}
.s08-ln b{color:var(--emerald);font-weight:400}
.s08-ln.hot{color:var(--cyan)}
.s08-bar{position:absolute;left:2.4cqw;right:2.4cqw;bottom:2.4cqw;height:2px;background:rgba(238,244,248,.12)}
.s08-bar i{display:block;height:100%;width:0;background:var(--cyan)}
.s08-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.6cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s08-copy b{color:var(--cyan);font-weight:500}
@media(max-width:620px){.s08-title{font-size:clamp(31px,8.4cqw,48px)}.s08-term{top:38cqh;bottom:24cqh;padding:3cqw}.s08-ln{font-size:7px;white-space:normal}.s08-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s08-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p08-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p08',n:'08',title:'Новый старт'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s08';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s08-kicker mono">08 · новый старт</div><div class="s08-side">boot sequence<br>07.12.2026</div><h2 class="s08-title">Новая<br><em>запускается.</em></h2><div class="s08-term"><div class="s08-ln">$ boot --profile kukhtik</div><div class="s08-ln">&gt; mount skills <b>2 285</b></div><div class="s08-ln">&gt; mcp servers <b>8</b> / profiles <b>7</b></div><div class="s08-ln">&gt; profiles <b>24</b> · state.db <b>23</b></div><div class="s08-ln hot">&gt; ready. not a copy.<i class="s08-cursor">_</i></div><div class="s08-bar"><i></i></div></div><div class="s08-copy"><span><b>08:14</b> первый запуск</span><span><b>24</b> профиля</span><span>08 / 46</span></div>`;
 const lines=[...scene.querySelectorAll('.s08-ln')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s08-kicker,.s08-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s08-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1)
   .from(scene.querySelector('.s08-term'),{opacity:0,y:18,duration:.5,ease:'power2.out'},.25)
   .from(lines,{opacity:0,x:-8,duration:.35,stagger:.18,ease:'power2.out'},.55)
   .to(scene.querySelector('.s08-bar i'),{width:'100%',duration:1.1,ease:'power2.inOut'},.6)
   .from(scene.querySelector('.s08-copy'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelector('.s08-cursor'),{opacity:0,duration:.55,yoyo:true,repeat:-1,ease:'steps(1)'}),meta:{...meta,data}};
}

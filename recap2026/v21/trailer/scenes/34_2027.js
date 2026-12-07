const CSS=`
.s34{background:#050508;color:var(--cool-paper)}
.s34-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s34-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s34-title em{font-style:normal;color:var(--cyan)}
.s34-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s34-door{position:absolute;left:50%;top:46cqh;width:28cqw;height:39cqh;transform:translate(-50%,-50%);border:1px solid rgba(46,230,255,.45);background:linear-gradient(180deg,rgba(46,230,255,.1),transparent);overflow:hidden}
.s34-door:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(46,230,255,.2),transparent);transform:translateX(-100%);z-index:2}
.s34-door i{position:absolute;left:0;right:0;bottom:0;height:var(--h);background:rgba(46,230,255,.12);border-top:1px solid rgba(46,230,255,.3)}
.s34-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s34-copy b{color:var(--cyan);font-weight:500}
@media(max-width:620px){.s34-title{font-size:clamp(31px,8.4cqw,48px)}.s34-door{width:52cqw;height:36cqh;top:47cqh}.s34-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s34-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p34-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p34',n:'34',title:'2027'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s34';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s34-kicker mono">34 · 2027</div><div class="s34-side">без обещаний<br>31.12.2026</div><h2 class="s34-title">Следующая<br><em>дверь.</em></h2><div class="s34-door">${[18,26,34,42,50,58,66].map((h,i)=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="s34-copy"><span><b>2027</b> не рейтинг</span><span><b>0</b> обещаний</span><span>открыто</span></div>`;
 const door=scene.querySelector('.s34-door'),bands=[...scene.querySelectorAll('.s34-door i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s34-kicker,.s34-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s34-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(door,{scaleY:0,transformOrigin:'bottom',duration:.9,ease:'expo.out'},.25).from(bands,{opacity:0,y:12,duration:.4,stagger:.08,ease:'power2.out'},.65).from(scene.querySelector('.s34-copy'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(bands,{opacity:.55,duration:.9,stagger:.1,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

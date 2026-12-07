const CSS=`
.s33{background:#070504;color:var(--old-paper)}
.s33-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s33-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s33-title em{font-style:normal;color:var(--old-amber)}
.s33-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s33-questions{position:absolute;left:7cqw;right:var(--safe-r);top:44cqh;bottom:20cqh;display:flex;flex-direction:column;justify-content:space-around}
.s33-q{display:flex;align-items:center;gap:2cqw;border-bottom:1px solid var(--old-line);padding-bottom:1.8cqh}
.s33-q span{font:400 8px/1.2 var(--font-mono);color:var(--old-amber);min-width:4cqw}
.s33-q b{font:400 clamp(18px,3.4cqw,38px)/1 var(--font-display);letter-spacing:-.04em;color:var(--old-paper);font-weight:400}
.s33-gap{flex:1;height:1px;background:rgba(241,237,229,.15)}
.s33-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s33-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s33-title{font-size:clamp(31px,8.4cqw,48px)}.s33-questions{top:43cqh;bottom:24cqh}.s33-q{gap:1.2cqw;padding-bottom:1.4cqh}.s33-q b{font-size:18px}.s33-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s33-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p33-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p33',n:'33',title:'Вопросы'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s33';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s33-kicker mono">33 · вопросы</div><div class="s33-side">без ответов<br>31.12.2026</div><h2 class="s33-title">Три<br><em>вопроса.</em></h2><div class="s33-questions"><div class="s33-q"><span>01</span><b>Что чистить?</b><i class="s33-gap"></i></div><div class="s33-q"><span>02</span><b>Что мерить?</b><i class="s33-gap"></i></div><div class="s33-q"><span>03</span><b>Что не складывать?</b><i class="s33-gap"></i></div></div><div class="s33-foot"><span><b>3</b> вопроса</span><span>ответы — в 2027</span><span>без рейтинга</span></div>`;
 const qs=[...scene.querySelectorAll('.s33-q')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s33-kicker,.s33-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s33-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(qs,{opacity:0,x:-18,duration:.5,stagger:.15,ease:'power2.out'},.3).from(scene.querySelectorAll('.s33-gap'),{scaleX:0,transformOrigin:'left',duration:.6,stagger:.15,ease:'power2.inOut'},.6).from(scene.querySelector('.s33-foot'),{opacity:0,duration:.35},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelectorAll('.s33-gap'),{opacity:.35,duration:.9,stagger:.15,yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

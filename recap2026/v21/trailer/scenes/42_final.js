const CSS=`
.s42{background:radial-gradient(75% 85% at 50% 48%,#1a110c,#050508 72%);color:var(--old-paper)}
.s42-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s42-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s42-title em{font-style:normal;color:var(--cyan)}
.s42-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s42-room{position:absolute;left:7cqw;right:var(--safe-r);top:43cqh;bottom:20cqh;display:flex;align-items:flex-end;justify-content:center;gap:5cqw}
.s42-machine{position:relative;width:30cqw;height:30cqh;border:1px solid rgba(241,237,229,.3);background:#090705;box-shadow:0 22px 50px rgba(0,0,0,.4)}
.s42-machine.new{border-color:rgba(46,230,255,.4);background:#05080d}
.s42-machine:before{content:"";position:absolute;left:8%;right:8%;top:12%;height:1px;background:rgba(241,237,229,.22)}
.s42-machine.new:before{background:rgba(46,230,255,.3)}
.s42-machine:after{content:"";position:absolute;left:0;right:0;bottom:-14%;height:14%;background:linear-gradient(180deg,rgba(255,91,46,.2),transparent)}
.s42-machine.new:after{background:linear-gradient(180deg,rgba(46,230,255,.15),transparent)}
.s42-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s42-copy b{color:var(--old-paper);font-weight:500}
.s42-copy .new{color:var(--cyan)}
@media(max-width:620px){.s42-title{font-size:clamp(31px,8.4cqw,48px)}.s42-room{top:43cqh;bottom:24cqh;gap:3cqw}.s42-machine{width:37cqw;height:24cqh}.s42-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s42-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p42-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p42',n:'42',title:'Финал'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s42';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s42-kicker mono">42 · финал</div><div class="s42-side">не замена<br>31.12.2026</div><h2 class="s42-title">Обе<br><em>в кадре.</em></h2><div class="s42-room"><div class="s42-machine old"></div><div class="s42-machine new"></div></div><div class="s42-copy"><span><b>старая</b> ещё здесь</span><span class="new"><b>новая</b> уже здесь</span><span>42 / 46</span></div>`;
 const ms=[...scene.querySelectorAll('.s42-machine')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s42-kicker,.s42-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s42-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(ms,{opacity:0,y:24,duration:.8,stagger:.15,ease:'expo.out'},.25).from(scene.querySelector('.s42-copy'),{opacity:0,duration:.35},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(ms,{opacity:.75,duration:1.5,stagger:.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

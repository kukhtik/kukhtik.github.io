const CSS=`
.s41{background:#050508;color:var(--cool-paper)}
.s41-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s41-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s41-title em{font-style:normal;color:var(--cyan)}
.s41-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s41-lens{position:absolute;left:50%;top:48%;width:27cqw;height:27cqw;transform:translate(-50%,-50%);border:1px solid rgba(46,230,255,.5);border-radius:50%;z-index:4}
.s41-lens:before{content:"";position:absolute;inset:14%;border:1px solid rgba(46,230,255,.3);border-radius:50%}
.s41-lens:after{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;border-radius:50%;background:var(--cool-paper);transform:translate(-50%,-50%);box-shadow:0 0 24px var(--cyan)}
.s41-ray{position:absolute;left:50%;top:48%;width:32cqw;height:1px;background:linear-gradient(90deg,rgba(46,230,255,.45),transparent);transform-origin:left;z-index:3}
.s41-ray.left{transform:rotate(196deg)}
.s41-ray.right{transform:rotate(-16deg)}
.s41-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s41-copy b{color:var(--cyan);font-weight:500}
@media(max-width:620px){.s41-title{font-size:clamp(31px,8.4cqw,48px)}.s41-lens{width:42cqw;height:42cqw}.s41-ray{width:40cqw}.s41-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s41-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p41-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p41',n:'41',title:'Свидетель'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s41';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s41-kicker mono">41 · свидетель</div><div class="s41-side">один взгляд<br>31.12.2026</div><h2 class="s41-title">Кто<br><em>видел.</em></h2><i class="s41-ray left"></i><i class="s41-ray right"></i><div class="s41-lens"></div><div class="s41-copy"><span><b>1</b> взгляд</span><span><b>2</b> машины</span><span>без рейтинга</span></div>`;
 const lens=scene.querySelector('.s41-lens'),rays=[...scene.querySelectorAll('.s41-ray')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s41-kicker,.s41-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s41-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(rays,{scaleX:0,opacity:0,duration:.8,stagger:.15,ease:'power2.out'},.3).from(lens,{scale:0,opacity:0,duration:.7,ease:'expo.out'},.55).from(scene.querySelector('.s41-copy'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(lens,{scale:1.04,duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

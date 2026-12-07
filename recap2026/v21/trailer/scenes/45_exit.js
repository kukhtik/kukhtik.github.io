const CSS=`
.s45{background:var(--old-paper);color:#160f0a}
.s45-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:#a53418}
.s45-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s45-title em{font-style:normal;color:#a53418}
.s45-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(22,15,10,.5);text-transform:uppercase}
.s45-url{position:absolute;left:7cqw;right:var(--safe-r);top:47cqh;z-index:7;font:400 clamp(12px,2.4cqw,26px)/1.4 var(--font-mono);color:#160f0a;border-top:1px solid rgba(22,15,10,.3);border-bottom:1px solid rgba(22,15,10,.3);padding:2cqh 0;word-break:break-all}
.s45-url b{color:#a53418;font-weight:500}
.s45-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;font:400 8px/1.4 var(--font-mono);color:rgba(22,15,10,.55);text-transform:uppercase}
.s45-copy b{color:#160f0a;font-weight:500}
@media(max-width:620px){.s45-title{font-size:clamp(31px,8.4cqw,48px)}.s45-url{top:45cqh;font-size:10px;line-height:1.6}.s45-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s45-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p45-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p45',n:'45',title:'Выход'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s45';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s45-kicker mono">45 · выход</div><div class="s45-side">адрес<br>31.12.2026</div><h2 class="s45-title">Выход<br><em>есть.</em></h2><div class="s45-url">kukhto.is-a.dev/<b>recap2026/v21/trailer/</b></div><div class="s45-copy"><span><b>2026</b> одна комната</span><span><b>46</b> кадров</span><span>конец</span></div>`;
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s45-kicker,.s45-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s45-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s45-url'),{clipPath:'inset(0 100% 0 0)',duration:.8,ease:'expo.out'},.3).from(scene.querySelector('.s45-copy'),{opacity:0,duration:.35},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelector('.s45-url'),{opacity:.7,duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

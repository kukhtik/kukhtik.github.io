const CSS=`
.s20{background:#080604;color:var(--old-paper)}
.s20-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s20-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s20-title em{font-style:normal;color:var(--old-amber)}
.s20-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s20-axis{position:absolute;left:7cqw;right:var(--safe-r);top:52cqh;height:1px;background:rgba(241,237,229,.2)}
.s20-mark{position:absolute;left:var(--x);top:43cqh;bottom:32cqh;width:1px;background:var(--old-amber);z-index:5}
.s20-mark:after{content:"";position:absolute;left:-4px;top:0;width:9px;height:9px;border-radius:50%;background:var(--old-paper);box-shadow:0 0 16px var(--old-amber)}
.s20-mark.new{background:var(--cyan)}
.s20-mark span{position:absolute;left:1.2cqw;top:0;font:400 8px/1.3 var(--font-mono);color:var(--old-amber);white-space:nowrap}
.s20-mark.new span{color:var(--cyan)}
.s20-mark b{position:absolute;left:1.2cqw;bottom:-25cqh;font:800 clamp(20px,3.6cqw,38px)/.8 var(--font-display);letter-spacing:-.04em;white-space:nowrap}
.s20-months{position:absolute;left:7cqw;right:var(--safe-r);top:54cqh;display:flex;justify-content:space-between;font:400 7px/1 var(--font-mono);color:rgba(241,237,229,.4);text-transform:uppercase}
.s20-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s20-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s20-title{font-size:clamp(31px,8.4cqw,48px)}.s20-mark{top:41cqh;bottom:34cqh}.s20-mark b{font-size:18px}.s20-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s20-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p20-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p20',n:'20',title:'Пик'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s20';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s20-kicker mono">20 · пик</div><div class="s20-side">два дня<br>31.12.2026</div><h2 class="s20-title">Два пика.<br><em>Не одна кривая.</em></h2><div class="s20-axis"></div><div class="s20-mark" style="--x:32%"><span>22.10 · старая</span><b>1 311</b></div><div class="s20-mark new" style="--x:71%"><span>16.11 · новая</span><b>2 390</b></div><div class="s20-months"><span>янв</span><span>апр</span><span>июл</span><span>окт</span><span>дек</span></div><div class="s20-foot"><span><b>1 311</b> коммитов в 2026</span><span><b>2,39</b> млрд токенов / нед</span><span>не сумма</span></div>`;
 const marks=[...scene.querySelectorAll('.s20-mark')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s20-kicker,.s20-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s20-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s20-axis'),{scaleX:0,transformOrigin:'left',duration:.8,ease:'power2.inOut'},.3).from(marks,{scaleY:0,transformOrigin:'top',duration:.8,stagger:.2,ease:'expo.out'},.55).from(scene.querySelector('.s20-foot'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(marks,{opacity:.55,duration:.8,stagger:.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

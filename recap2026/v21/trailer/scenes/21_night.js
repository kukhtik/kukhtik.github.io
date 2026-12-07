const CSS=`
.s21{background:radial-gradient(70% 80% at 50% 48%,#0b0b16,#050508 70%);color:var(--cool-paper)}
.s21-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s21-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s21-title em{font-style:normal;color:var(--cyan)}
.s21-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s21-dials{position:absolute;left:7cqw;right:var(--safe-r);top:42cqh;bottom:20cqh;display:flex;justify-content:space-around;align-items:center}
.s21-dial{position:relative;width:29cqw;height:29cqw;border:1px solid rgba(238,244,248,.2);border-radius:50%;transform:rotate(-90deg)}
.s21-dial.new{border-color:rgba(46,230,255,.35)}
.s21-tick{position:absolute;left:50%;top:0;width:1px;height:5px;background:rgba(238,244,248,.3);transform-origin:0 calc(14.5cqw);transform:rotate(var(--a))}
.s21-hand{position:absolute;left:50%;top:50%;width:1px;height:37%;background:var(--old-amber);transform-origin:bottom;transform:translate(-50%,-100%) rotate(var(--a))}
.s21-dial.new .s21-hand{background:var(--cyan);box-shadow:0 0 10px var(--cyan)}
.s21-dial b{position:absolute;left:50%;bottom:-5cqh;transform:translateX(-50%);font:800 clamp(18px,3.2cqw,32px)/.8 var(--font-display);letter-spacing:-.04em;white-space:nowrap}
.s21-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s21-copy b{color:var(--cool-paper);font-weight:500}
.s21-copy .hot{color:var(--cyan)}
@media(max-width:620px){.s21-title{font-size:clamp(31px,8.4cqw,48px)}.s21-dials{top:42cqh;bottom:23cqh;right:calc(var(--safe-r) + 5cqw)}.s21-dial{width:29cqw;height:29cqw}.s21-tick{transform-origin:0 calc(14.5cqw)}.s21-dial b{font-size:20px}.s21-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s21-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p21-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p21',n:'21',title:'Ночь'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s21';root.replaceChildren(scene);
 const ticks=Array.from({length:24},(_,i)=>`<i class="s21-tick" style="--a:${i*15}deg"></i>`).join('');
 scene.innerHTML=`<div class="s21-kicker mono">21 · ночь</div><div class="s21-side">24 часа<br>31.12.2026</div><h2 class="s21-title">Один полдень.<br><em>Другая ночь.</em></h2><div class="s21-dials"><div class="s21-dial old">${ticks}<i class="s21-hand" style="--a:210deg"></i><b>14:00</b></div><div class="s21-dial new">${ticks}<i class="s21-hand" style="--a:15deg"></i><b>00:15</b></div></div><div class="s21-copy"><span><b>старая</b> пик в 14:00</span><span><b>новая</b> ночь плотнее</span><span class="hot">не сумма</span></div>`;
 const hands=[...scene.querySelectorAll('.s21-hand')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s21-kicker,.s21-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s21-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelectorAll('.s21-dial'),{opacity:0,scale:.8,duration:.7,stagger:.12,ease:'expo.out'},.25).from(scene.querySelectorAll('.s21-tick'),{scaleY:0,duration:.25,stagger:.015},.55).from(hands,{rotate:-90,duration:.9,stagger:.2,ease:'power3.out'},.7).from(scene.querySelector('.s21-copy'),{opacity:0,duration:.35},1.5);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(hands,{opacity:.55,duration:1.2,stagger:.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

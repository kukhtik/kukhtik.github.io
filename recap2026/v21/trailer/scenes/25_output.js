const CSS=`
.s25{background:#080604;color:var(--old-paper)}
.s25-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s25-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s25-title em{font-style:normal;color:var(--old-amber)}
.s25-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s25-streams{position:absolute;left:7cqw;right:var(--safe-r);top:45cqh;bottom:20cqh;display:flex;flex-direction:column;justify-content:space-around}
.s25-row{display:grid;grid-template-columns:13cqw 1fr 15cqw;gap:2cqw;align-items:center}
.s25-row span{font:400 8px/1.3 var(--font-mono);color:rgba(241,237,229,.55);text-transform:uppercase}
.s25-track{height:2.2cqh;background:rgba(241,237,229,.08);overflow:hidden}
.s25-track i{display:block;height:100%;width:var(--w);background:var(--old-amber);transform-origin:left}
.s25-row.new .s25-track i{background:var(--cyan)}
.s25-row b{font:400 8px/1.3 var(--font-mono);text-align:right;color:var(--cool-paper)}
.s25-row.new b{color:var(--cyan)}
.s25-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s25-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s25-title{font-size:clamp(31px,8.4cqw,48px)}.s25-streams{top:43cqh;bottom:24cqh}.s25-row{grid-template-columns:18cqw 1fr 19cqw;gap:1cqw}.s25-row span,.s25-row b{font-size:7px}.s25-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s25-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p25-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p25',n:'25',title:'Выход'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s25';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s25-kicker mono">25 · выход</div><div class="s25-side">output-токены<br>31.12.2026</div><h2 class="s25-title">Узкий поток.<br><em>Широкий поток.</em></h2><div class="s25-streams"><div class="s25-row old"><span>старая</span><div class="s25-track"><i style="--w:0.8%"></i></div><b>1,31 млн</b></div><div class="s25-row new"><span>новая</span><div class="s25-track"><i style="--w:100%"></i></div><b>165,7 млн</b></div></div><div class="s25-foot"><span><b>×126,5</b> output</span><span><b>165,7</b> млн у новой</span><span>не сумма</span></div>`;
 const bars=[...scene.querySelectorAll('.s25-track i')];gsap.set(bars,{scaleX:0});
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s25-kicker,.s25-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s25-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).to(bars,{scaleX:1,duration:1.0,stagger:.2,ease:'expo.out'},.35).from(scene.querySelector('.s25-foot'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(bars[1],{opacity:.65,duration:1.5,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

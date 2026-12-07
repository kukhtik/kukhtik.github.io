const CSS = `
.s10{background:#080604;color:var(--old-paper)}
.s10-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s10-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(36px,6.8cqw,86px)/.9 var(--font-display);letter-spacing:-.07em}
.s10-title em{font-style:normal;color:var(--old-amber)}
.s10-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s10-pair{position:absolute;left:7cqw;right:var(--safe-r);top:47cqh;bottom:18cqh;display:grid;grid-template-columns:1fr 1fr;gap:5cqw}
.s10-reel{position:relative;border-left:1px solid rgba(241,237,229,.2);padding-left:1.4cqw}
.s10-reel.new{border-color:rgba(46,230,255,.3)}
.s10-grid{position:absolute;left:1.4cqw;right:0;bottom:3cqh;display:grid;grid-template-columns:repeat(8,1fr);gap:.5cqw;align-content:end}
.s10-grid i{height:2.4cqh;background:rgba(255,91,46,.5);opacity:0;transform:scaleY(.3);transform-origin:bottom}
.s10-reel.new .s10-grid i{background:rgba(46,230,255,.45)}
.s10-reel h3{position:absolute;top:-3cqh;left:0;font:400 8px/1.3 var(--font-mono);color:rgba(241,237,229,.55);text-transform:uppercase;letter-spacing:.08em}
.s10-reel.new h3{left:auto;right:0;color:rgba(46,230,255,.65)}
.s10-num{position:absolute;left:0;bottom:0;font:800 clamp(28px,5.2cqw,58px)/.8 var(--font-display);letter-spacing:-.05em}
.s10-reel.new .s10-num{left:auto;right:0;color:var(--cyan)}
.s10-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s10-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s10-title{font-size:clamp(31px,8.4cqw,48px)}.s10-pair{top:41cqh;bottom:24cqh;gap:3cqw}.s10-grid{grid-template-columns:repeat(6,1fr);gap:.4cqw}.s10-grid i{height:2cqh}.s10-num{font-size:30px}.s10-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s10-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p10-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p10',n:'10',title:'Сессии'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s10';root.replaceChildren(scene);
 const oldDots=Array.from({length:43},()=>'<i></i>').join('');
 const newDots=Array.from({length:62},()=>'<i></i>').join('');
 scene.innerHTML=`<div class="s10-kicker mono">10 · сессии</div><div class="s10-side">2 135 / 3 104<br>1 шаг = 50</div><h2 class="s10-title">Два года<br><em>разговоров.</em></h2><div class="s10-pair"><div class="s10-reel old"><h3>старая</h3><div class="s10-grid">${oldDots}</div><span class="s10-num">2 135</span></div><div class="s10-reel new"><h3>новая</h3><div class="s10-grid">${newDots}</div><span class="s10-num">3 104</span></div></div><div class="s10-foot"><span><b>43</b> шага</span><span><b>62</b> шага</span><span>не сумма</span></div>`;
 const a=[...scene.querySelectorAll('.s10-reel.old i')], b=[...scene.querySelectorAll('.s10-reel.new i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s10-kicker,.s10-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s10-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1)
   .to(a,{opacity:1,scaleY:1,duration:.35,stagger:.018,ease:'power2.out'},.4)
   .to(b,{opacity:1,scaleY:1,duration:.35,stagger:.014,ease:'power2.out'},.75)
   .from(scene.querySelector('.s10-foot'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to([...a,...b],{opacity:.45,duration:.7,stagger:{each:.01,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

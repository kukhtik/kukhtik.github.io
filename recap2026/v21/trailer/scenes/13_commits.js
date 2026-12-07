const CSS=`
.s13{background:#080604;color:var(--old-paper)}
.s13-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s13-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s13-title em{font-style:normal;color:var(--old-amber)}
.s13-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s13-blocks{position:absolute;left:7cqw;right:var(--safe-r);top:47cqh;bottom:18cqh;display:grid;grid-template-columns:1fr 1fr;gap:7cqw}
.s13-col{position:relative;display:grid;grid-template-columns:repeat(10,1fr);gap:.45cqw;align-content:end;border-bottom:1px solid rgba(241,237,229,.25)}
.s13-col.new{border-color:rgba(46,230,255,.3)}
.s13-col i{height:1.35cqh;background:rgba(255,91,46,.65);transform-origin:bottom;opacity:.85}
.s13-col.new i{background:rgba(46,230,255,.55)}
.s13-col h3{position:absolute;top:-3cqh;left:0;font:400 8px/1.3 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s13-col.new h3{left:auto;right:0;color:rgba(46,230,255,.7)}
.s13-num{position:absolute;left:0;bottom:-1.4cqh;font:800 clamp(28px,5cqw,56px)/.8 var(--font-display);letter-spacing:-.05em}
.s13-col.new .s13-num{left:auto;right:0;color:var(--cyan)}
.s13-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s13-foot b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s13-title{font-size:clamp(31px,8.4cqw,48px)}.s13-blocks{top:37cqh;bottom:23cqh;gap:3cqw}.s13-col{grid-template-columns:repeat(7,1fr)}.s13-col i{height:1.1cqh}.s13-num{font-size:30px}.s13-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s13-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p13-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p13',n:'13',title:'Коммиты'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s13';root.replaceChildren(scene);
 const cells=n=>Array.from({length:n},()=>'<i></i>').join('');
 scene.innerHTML=`<div class="s13-kicker mono">13 · коммиты</div><div class="s13-side">1 клетка = 50<br>31.12.2026</div><h2 class="s13-title">Два поля<br><em>коммитов.</em></h2><div class="s13-blocks"><div class="s13-col old"><h3>старая</h3>${cells(38)}<span class="s13-num">1 884</span></div><div class="s13-col new"><h3>новая</h3>${cells(132)}<span class="s13-num">6 619</span></div></div><div class="s13-foot"><span><b>38 / 132</b> клетки</span><span><b>×3,5</b> коммитов</span><span>не сумма</span></div>`;
 const a=[...scene.querySelectorAll('.s13-col.old i')],b=[...scene.querySelectorAll('.s13-col.new i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s13-kicker,.s13-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s13-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(a,{scaleY:0,opacity:0,duration:.3,stagger:.012,ease:'power1.out'},.3).from(b,{scaleY:0,opacity:0,duration:.3,stagger:.005,ease:'power1.out'},.65).from(scene.querySelector('.s13-foot'),{opacity:0,duration:.35},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to([...a,...b],{opacity:.45,duration:.7,stagger:{each:.01,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

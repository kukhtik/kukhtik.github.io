const CSS = `
.s03{background:#080604;color:var(--old-paper)}
.s03-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--old-amber)}
.s03-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s03-title{position:absolute;left:7cqw;top:15cqh;z-index:6;font:800 clamp(38px,7.2cqw,92px)/.88 var(--font-display);letter-spacing:-.07em}
.s03-title em{font-style:normal;color:var(--old-amber)}
.s03-walls{position:absolute;left:7cqw;right:var(--safe-r);top:50cqh;bottom:18cqh;display:grid;grid-template-columns:1fr 1fr;gap:5cqw}
.s03-wall{position:relative;display:grid;grid-template-columns:repeat(10,1fr);grid-auto-rows:1fr;gap:.5cqw;align-content:end;border-bottom:1px solid rgba(241,237,229,.3)}
.s03-wall.new{border-color:rgba(46,230,255,.3)}
.s03-wall i{display:block;min-height:1.5cqh;background:rgba(255,91,46,.7);transform-origin:bottom;opacity:.8}
.s03-wall.new i{background:rgba(46,230,255,.65)}
.s03-wall i:nth-child(7n){background:rgba(241,237,229,.42)}
.s03-wall.new i:nth-child(7n){background:rgba(69,240,143,.5)}
.s03-num{position:absolute;bottom:1.4cqh;left:0;font:800 clamp(30px,5.4cqw,62px)/.8 var(--font-display);letter-spacing:-.06em}
.s03-wall.new .s03-num{left:auto;right:0;color:var(--cool-paper)}
.s03-label{position:absolute;top:-3.2cqh;left:0;font:400 8px/1.3 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:rgba(241,237,229,.55)}
.s03-wall.new .s03-label{left:auto;right:0;color:rgba(46,230,255,.7)}
.s03-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:6;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.6cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.52);text-transform:uppercase}
.s03-copy b{color:var(--old-paper);font-weight:500}
.s03-copy .new{color:rgba(46,230,255,.7)}
@media(max-width:620px){.s03-title{font-size:clamp(31px,8.4cqw,48px);max-width:14ch}.s03-walls{top:44cqh;bottom:25cqh;gap:3cqw}.s03-wall{grid-template-columns:repeat(8,1fr);gap:.4cqw}.s03-wall i{min-height:1cqh}.s03-num{font-size:28px}.s03-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s03-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p03-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p03',n:'03',title:'Память'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s03';root.replaceChildren(scene);
 // 1 cell = 5 000 messages: 341 634 -> 68 cells; 450 377 -> 90 cells.
 const oldCells=Array.from({length:68},()=>'<i></i>').join('');
 const newCells=Array.from({length:90},()=>'<i></i>').join('');
 scene.innerHTML=`<div class="s03-kicker mono">03 · память</div><div class="s03-side">одна ночь / две памяти<br>31.12.2026</div><h2 class="s03-title">Память<br><em>не резиновая.</em></h2><div class="s03-walls"><div class="s03-wall old"><span class="s03-label">старая</span>${oldCells}<span class="s03-num">341 634</span></div><div class="s03-wall new"><span class="s03-label">новая</span>${newCells}<span class="s03-num">450 377</span></div></div><div class="s03-copy"><span><b>1 клетка</b> = 5 000 сообщений</span><span><b>68 / 90</b> клеток</span><span class="new">шире, не полнее</span></div>`;
 const oldEls=[...scene.querySelectorAll('.s03-wall.old i')];
 const newEls=[...scene.querySelectorAll('.s03-wall.new i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s03-kicker,.s03-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s03-title'),{opacity:0,y:16,duration:.5,ease:'power2.out'},.1)
   .from(oldEls,{scaleY:0,opacity:0,duration:.38,stagger:.009,ease:'power2.out'},.3)
   .from(newEls,{scaleY:0,opacity:0,duration:.38,stagger:.007,ease:'power2.out'},.7)
   .from(scene.querySelectorAll('.s03-num'),{opacity:0,y:12,duration:.45,stagger:.1,ease:'power2.out'},1.0)
   .from(scene.querySelector('.s03-copy'),{opacity:0,duration:.35},1.25);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to([...oldEls,...newEls],{opacity:.55,duration:.6,stagger:{each:.01,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

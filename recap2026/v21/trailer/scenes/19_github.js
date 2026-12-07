const CSS=`
.s19{background:#06080b;color:var(--cool-paper)}
.s19-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s19-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s19-title em{font-style:normal;color:var(--cyan)}
.s19-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s19-field{position:absolute;left:7cqw;right:var(--safe-r);top:42cqh;bottom:20cqh;display:grid;grid-template-columns:1fr 1fr;gap:6cqw}
.s19-cluster{position:relative;border:1px solid rgba(238,244,248,.12);overflow:hidden}
.s19-cluster.new{border-color:rgba(46,230,255,.25)}
.s19-dot{position:absolute;width:5px;height:5px;border-radius:50%;background:rgba(255,91,46,.7);transform:translate(-50%,-50%)}
.s19-cluster.new .s19-dot{background:rgba(46,230,255,.65)}
.s19-cluster.new .s19-dot.new{background:var(--emerald);box-shadow:0 0 10px var(--emerald)}
.s19-cluster b{position:absolute;left:1.2cqw;bottom:1.2cqh;font:800 clamp(24px,4.2cqw,46px)/.8 var(--font-display);color:var(--old-paper)}
.s19-cluster.new b{color:var(--cyan)}
.s19-cluster span{position:absolute;left:1.2cqw;top:1.2cqh;font:400 7px/1.3 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s19-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s19-foot b{color:var(--cyan);font-weight:500}
@media(max-width:620px){.s19-title{font-size:clamp(31px,8.4cqw,48px)}.s19-field{top:41cqh;bottom:24cqh;gap:3cqw}.s19-cluster b{font-size:26px}.s19-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s19-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p19-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p19',n:'19',title:'GitHub'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s19';root.replaceChildren(scene);
 const cloud=(n,newFrom)=>Array.from({length:n},(_,i)=>`<i class="s19-dot ${i>=newFrom?'new':''}" style="left:${8+(i*37)%84}%;top:12+(i*53)%76%"></i>`).join('');
 scene.innerHTML=`<div class="s19-kicker mono">19 · GitHub</div><div class="s19-side">59 / 60 репозиториев<br>58 новых</div><h2 class="s19-title">Два неба.<br><em>Одно имя.</em></h2><div class="s19-field"><div class="s19-cluster old"><span>старая</span>${cloud(59,59)}<b>59</b></div><div class="s19-cluster new"><span>новая</span>${cloud(60,2)}<b>60</b></div></div><div class="s19-foot"><span><b>59</b> у старой</span><span><b>60</b> у новой</span><span><b>58</b> новых</span></div>`;
 const dots=[...scene.querySelectorAll('.s19-dot')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s19-kicker,.s19-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s19-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelectorAll('.s19-cluster'),{opacity:0,y:16,duration:.55,stagger:.12,ease:'power2.out'},.25).from(dots,{scale:0,opacity:0,duration:.35,stagger:{each:.008,from:'random'},ease:'back.out(1.5)'},.55).from(scene.querySelector('.s19-foot'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelectorAll('.s19-cluster.new .s19-dot.new'),{opacity:.45,duration:.7,stagger:.03,yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

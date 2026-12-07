const CSS=`
.s22{background:#080604;color:var(--old-paper)}
.s22-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s22-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s22-title em{font-style:normal;color:var(--old-amber)}
.s22-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s22-shelf{position:absolute;left:7cqw;right:var(--safe-r);top:44cqh;bottom:20cqh;display:grid;grid-template-columns:repeat(11,1fr);gap:.7cqw;align-items:end;border-bottom:1px solid rgba(241,237,229,.3)}
.s22-shelf i{display:block;height:var(--h);background:linear-gradient(180deg,rgba(255,91,46,.8),rgba(255,91,46,.2));border:1px solid rgba(241,237,229,.2);transform-origin:bottom}
.s22-shelf i:nth-child(5n){background:linear-gradient(180deg,rgba(202,255,74,.5),rgba(202,255,74,.1))}
.s22-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s22-copy b{color:var(--old-paper);font-weight:500}
.s22-num{position:absolute;right:var(--safe-r);top:34cqh;z-index:7;text-align:right;font:800 clamp(34px,7cqw,84px)/.8 var(--font-display);letter-spacing:-.07em;color:var(--old-paper)}
.s22-num small{display:block;font:400 8px/1.3 var(--font-mono);color:var(--old-amber);letter-spacing:.1em;text-transform:uppercase;margin-top:1.2cqh}
@media(max-width:620px){.s22-title{font-size:clamp(31px,8.4cqw,48px)}.s22-shelf{top:43cqh;bottom:25cqh;gap:.5cqw}.s22-num{top:37cqh;font-size:36px}.s22-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s22-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p22-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p22',n:'22',title:'Медиа'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s22';root.replaceChildren(scene);
 const hs=['32%','48%','27%','61%','39%','74%','44%','56%','30%','68%','50%'];
 scene.innerHTML=`<div class="s22-kicker mono">22 · медиа</div><div class="s22-side">11 476 файлов<br>1 блок = 1 000</div><h2 class="s22-title">Тяжёлая<br><em>полка.</em></h2><div class="s22-num">11 476<small>медиафайлов</small></div><div class="s22-shelf">${hs.map(h=>`<i style="--h:${h}"></i>`).join('')}</div><div class="s22-copy"><span><b>11,48 тыс.</b> медиа</span><span><b>11</b> блоков</span><span>старая</span></div>`;
 const bars=[...scene.querySelectorAll('.s22-shelf i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s22-kicker,.s22-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s22-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s22-num'),{opacity:0,x:20,duration:.5,ease:'power2.out'},.25).from(bars,{scaleY:0,duration:.7,stagger:.06,ease:'expo.out'},.45).from(scene.querySelector('.s22-copy'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(bars,{opacity:.6,duration:.8,stagger:.05,yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

const CSS=`
.s18{background:#080604;color:var(--old-paper)}
.s18-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s18-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s18-title em{font-style:normal;color:var(--old-amber)}
.s18-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s18-week{position:absolute;left:7cqw;right:var(--safe-r);top:45cqh;bottom:20cqh;display:grid;grid-template-columns:repeat(7,1fr);gap:1.4cqw;align-items:end;border-bottom:1px solid rgba(241,237,229,.25)}
.s18-day{position:relative;height:100%;display:flex;flex-direction:column;justify-content:flex-end;min-width:0}
.s18-day i{display:block;height:var(--h);background:rgba(241,237,229,.1);border-top:1px solid rgba(241,237,229,.2)}
.s18-day.peak i{background:linear-gradient(180deg,var(--old-amber),#9f2f13);border-color:var(--old-amber)}
.s18-day span{position:absolute;bottom:-2.2cqh;left:0;font:400 7px/1 var(--font-mono);color:rgba(241,237,229,.5)}
.s18-day b{position:absolute;left:0;bottom:var(--h);font:400 7px/1.2 var(--font-mono);color:var(--old-amber);margin-bottom:.4cqh}
.s18-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s18-copy b{color:var(--old-paper);font-weight:500}
.s18-copy .hot{color:var(--old-amber)}
@media(max-width:620px){.s18-title{font-size:clamp(31px,8.4cqw,48px)}.s18-week{top:43cqh;bottom:24cqh;gap:1cqw}.s18-day span{font-size:6px}.s18-day b{font-size:6px}.s18-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s18-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p18-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p18',n:'18',title:'Ollama'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s18';root.replaceChildren(scene);
 const days=['пн','вт','ср','чт','пт','сб','вс'];
 const hs=['18%','24%','20%','32%','28%','100%','44%'];
 scene.innerHTML=`<div class="s18-kicker mono">18 · Ollama</div><div class="s18-side">107 181 вызов<br>пик 2,39 млрд</div><h2 class="s18-title">Одна неделя.<br><em>Один пик.</em></h2><div class="s18-week">${days.map((d,i)=>`<div class="s18-day ${i===5?'peak':''}"><b>${i===5?'2,39':''}</b><i style="--h:${hs[i]}"></i><span>${d}</span></div>`).join('')}</div><div class="s18-copy"><span><b>107 181</b> вызов</span><span><b>14,82</b> млрд</span><span class="hot"><b>2,39</b> млрд / нед</span></div>`;
 const bars=[...scene.querySelectorAll('.s18-day i')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s18-kicker,.s18-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s18-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(bars,{scaleY:0,transformOrigin:'bottom',duration:.75,stagger:.1,ease:'expo.out'},.35).from(scene.querySelector('.s18-copy'),{opacity:0,duration:.35},1.4);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(scene.querySelector('.s18-day.peak i'),{opacity:.7,duration:1.3,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

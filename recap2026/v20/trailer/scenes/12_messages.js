const CSS = `
.s12{background:radial-gradient(90% 80% at 50% 40%,#161016,#090a0c 64%)}
.s12-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:#ff9ac4}
.s12-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s12-river{position:absolute;left:0;right:var(--safe-r);top:25cqh;z-index:2;display:flex;flex-direction:column;gap:2.5cqh;overflow:hidden}
.s12-band{position:relative;height:16cqh;margin-left:auto;margin-right:0;background:linear-gradient(90deg,rgba(255,154,196,.05),rgba(255,154,196,.52));border-left:1px solid rgba(255,154,196,.7);transform-origin:right;will-change:transform}
.s12-band:nth-child(2){background:linear-gradient(90deg,rgba(138,166,255,.04),rgba(138,166,255,.42));border-color:rgba(138,166,255,.7)}
.s12-band:nth-child(3){background:linear-gradient(90deg,rgba(202,255,74,.04),rgba(202,255,74,.35));border-color:rgba(202,255,74,.65)}
.s12-band span{position:absolute;right:2.5cqw;top:50%;transform:translateY(-50%);font:700 clamp(10px,2.1cqw,17px)/1 var(--font-mono);color:var(--paper);text-align:right;white-space:nowrap}
.s12-band span b{display:block;font:800 clamp(18px,4.4cqw,40px)/.9 var(--font-display);letter-spacing:-.05em;margin-bottom:.3em}
.s12-legacy{position:absolute;left:0;top:18cqh;width:100%;height:2px;background:linear-gradient(90deg,transparent,rgba(241,237,229,.28));z-index:3;transform-origin:left}
.s12-legacy span{position:absolute;right:2.5cqw;top:-1.8em;font:400 8px/1 var(--font-mono);color:var(--muted)}
.s12-total{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s12-total b{display:block;color:var(--paper);font:800 clamp(40px,11cqw,104px)/.78 var(--font-display);letter-spacing:-.08em;margin-bottom:.45em}
.s12-total i{font-style:normal;color:#ff9ac4}
`;
const style=document.createElement('style');style.id='scene-messages-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'messages',n:'12',title:'Живой след'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s12';root.replaceChildren(scene);root=scene;
 const bands=[["текущие",data.current,96.6],["легаси",data.legacy,3.4]].map(([m,v,w])=>`<div class="s12-band" style="width:${w}%"><span><b>${v.toLocaleString('ru-RU')}</b>${m}</span></div>`).join('');
 root.innerHTML=`<div class="s12-kicker mono">${data.tag}</div><div class="s12-note">329 982 + 11 652<br>25 профилей</div><div class="s12-legacy"><span>легаси · 11 652</span></div><div class="s12-river">${bands}</div><div class="s12-total"><b>341 <i>634</i></b>живой след</div>`;
 const bandEls=[...root.querySelectorAll('.s12-band')];
 const legacy=root.querySelector('.s12-legacy');
 const total=root.querySelector('.s12-total');
 const tl=gsap.timeline({paused:true});
 gsap.set(bandEls,{scaleX:0,opacity:.4});
 tl.from(legacy,{scaleX:0,duration:.55,ease:'expo.out'},0)
   .to(bandEls,{scaleX:1,opacity:1,duration:.8,stagger:.14,ease:'expo.inOut'},.2)
   .from(total,{opacity:0,y:18,duration:.5,ease:'power2.out'},1.1)
   .to(bandEls[1],{scaleX:1.03,duration:.2,ease:'power2.out'},1.45)
   .to(bandEls[1],{scaleX:1,duration:.2,ease:'power2.inOut'},1.65);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s12-band'),{opacity:.75,duration:1.5,repeat:-1,yoyo:true,stagger:.2,ease:'sine.inOut'}),meta:{...meta,data}};
}

const CSS = `
.s38{--paper:#eef4f8;--muted:#8ba6b5;background:#eef4f8;color:#0b1a22}
.s38::before{background:linear-gradient(180deg,rgba(0,0,0,.025),transparent 30%,rgba(0,0,0,.04))}
.s38-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:#0f6b7a}
.s38-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:#496570}
.s38-sheet{position:absolute;left:7cqw;top:20cqh;bottom:22cqh;width:48cqw;z-index:2;display:flex;flex-direction:column;gap:1.2cqh;padding:1.8cqw;background:rgba(255,255,255,.62);border:1px solid rgba(11,26,34,.18);box-shadow:0 18px 40px rgba(11,26,34,.06);transform-origin:top center;will-change:transform}
.s38-sheet-head{display:flex;justify-content:space-between;gap:1cqw;font:700 clamp(6px,1.15cqw,9px)/1 var(--font-mono);color:#0f6b7a;text-transform:uppercase;letter-spacing:.08em;white-space:nowrap}
.s38-grid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(10,1fr);grid-auto-rows:1fr;gap:2px}
.s38-box{background:#d4e2e8;border:1px solid rgba(11,26,34,.12)}
.s38-box.hot{background:#0f6b7a;border-color:#0f6b7a}
.s38-barcode{height:3.2cqh;min-height:10px;background:repeating-linear-gradient(90deg,#0b1a22 0 2px,transparent 2px 4px,#0b1a22 4px 5px,transparent 5px 9px);opacity:.78}
.s38-summary{position:absolute;left:59cqw;right:var(--safe-r);top:21cqh;z-index:4}
.s38-big{font:400 8px/1.3 var(--font-mono);color:#496570}
.s38-big b{display:block;color:#0b1a22;font:800 clamp(30px,6.6cqw,66px)/.8 var(--font-display);margin-bottom:.4em}
.s38-row{display:flex;justify-content:space-between;align-items:baseline;gap:1.2cqw;border-top:1px solid rgba(11,26,34,.16);padding:1.05cqh 0;font:400 clamp(6px,1.05cqw,9px)/1.2 var(--font-mono);color:#496570}
.s38-row b{color:#0b1a22;font:800 clamp(15px,3cqw,30px)/.9 var(--font-display);white-space:nowrap}
.s38-row.hot b{color:#0f6b7a}
.s38-meta{display:flex;justify-content:space-between;gap:1cqw;margin-top:1.5cqh;font:400 clamp(6px,1cqw,8px)/1.2 var(--font-mono);color:#496570;text-transform:uppercase;letter-spacing:.06em}
.s38-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:4.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.2 var(--font-mono);color:#496570;text-transform:uppercase;letter-spacing:.07em}
.s38-foot b{color:#0b1a22;font-weight:500}
@media (min-width:900px){.s38-grid{grid-template-columns:repeat(19,1fr)}}
`;
const style=document.createElement('style');style.id='scene-skills2-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'skills2',n:'38',title:'Приёмная ведомость'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s38';root.replaceChildren(scene);root=scene;
 const boxes=Array.from({length:data.imported},()=>'<div class="s38-box"></div>').join('');
 root.innerHTML=`
  <div class="s38-kicker mono">${data.tag}</div>
  <div class="s38-note">${data.imported} SKILL.md<br>07.12.2026</div>
  <div class="s38-sheet">
   <div class="s38-sheet-head"><span>SKILLS / CATALOG</span><span>${data.one_pass}</span></div>
   <div class="s38-grid">${boxes}</div>
   <div class="s38-barcode"></div>
  </div>
  <div class="s38-summary">
   <div class="s38-big"><b>${data.imported}</b>SKILL.md в каталоге</div>
   <div class="s38-row hot"><span>включено в каталоге</span><b>${data.enabled}</b></div>
   <div class="s38-row"><span>файлов</span><b>${data.files.toLocaleString('ru-RU')}</b></div>
   <div class="s38-row"><span>объём</span><b>${data.size}</b></div>
   <div class="s38-meta"><span>${data.files.toLocaleString('ru-RU')} / ${data.size}</span><span>07.12.2026</span></div>
  </div>
  <div class="s38-foot"><span>skills · catalog</span><span><b>${data.imported}</b> · ${data.enabled}</span></div>`;
 const sheet=root.querySelector('.s38-sheet');
 const boxEls=[...root.querySelectorAll('.s38-box')];
 const summary=root.querySelector('.s38-summary');
 const foot=root.querySelector('.s38-foot');
 const tl=gsap.timeline({paused:true});
 tl.from(sheet,{scaleY:0,duration:.7,ease:'expo.out'},0)
   .from(boxEls,{opacity:0,scale:.5,stagger:.004,duration:.34,ease:'power1.out'},.22)
   .from(summary,{opacity:0,x:18,duration:.5,ease:'power2.out'},.9)
   .from(foot,{opacity:0,duration:.35,ease:'power2.out'},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelector('.s38-row.hot b'),{opacity:.62,duration:1.5,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

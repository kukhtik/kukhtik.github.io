const CSS = `
.s29{background:radial-gradient(80% 70% at 50% 100%,#10150e,#090a0c 66%)}
.s29-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--lime)}
.s29-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s29-year{position:absolute;left:7cqw;top:26cqh;z-index:6;font:800 clamp(84px,25cqw,230px)/.7 var(--font-display);letter-spacing:-.1em;color:var(--paper);white-space:nowrap}
.s29-year i{font-style:normal;color:var(--lime)}
.s29-horizon{position:absolute;left:0;right:0;bottom:31cqh;height:1px;background:linear-gradient(90deg,transparent,rgba(202,255,74,.75),transparent);z-index:2;transform-origin:left}
.s29-block{position:absolute;left:7cqw;right:calc(var(--safe-r) + 8cqw);bottom:35cqh;height:13cqh;background:rgba(202,255,74,.18);border-left:2px solid var(--lime);border-top:1px solid rgba(202,255,74,.5);z-index:3;transform-origin:left}
.s29-block span{position:absolute;left:1.2cqw;top:1.2cqh;font:400 7px/1.3 var(--font-mono);color:#dcefb0;text-transform:uppercase;letter-spacing:.08em}
.s29-empty{position:absolute;right:var(--safe-r);bottom:35cqh;width:5cqw;height:13cqh;border:1px dashed rgba(241,237,229,.3);z-index:3;display:flex;align-items:center;justify-content:center;color:var(--muted);font:400 7px/1.3 var(--font-mono);text-align:center}
.s29-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:6;display:flex;justify-content:space-between;gap:2em;font:400 8px/1.3 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.s29-foot b{display:block;color:var(--paper);font:800 clamp(20px,4.6cqw,42px)/.9 var(--font-display);margin-bottom:.45em}
.s29-foot .hot b{color:var(--lime)}
`;
const style=document.createElement('style');style.id='scene-future-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'future',n:'29',title:'Следующий год'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s29';root.replaceChildren(scene);root=scene;
 root.innerHTML=`<div class="s29-kicker mono">${data.tag}</div><div class="s29-note">после 30 экранов<br>следующий</div><div class="s29-year">20<i>27</i></div><div class="s29-horizon"></div><div class="s29-block"><span>VETKA · 93,2 % добавленных строк</span></div><div class="s29-empty">cron<br>0</div><div class="s29-foot"><div><b>93,2 %</b>VETKA в строках</div><div class="hot"><b>0</b>cron-задач</div></div>`;
 const year=root.querySelector('.s29-year');
 const horizon=root.querySelector('.s29-horizon');
 const block=root.querySelector('.s29-block');
 const empty=root.querySelector('.s29-empty');
 const foot=root.querySelector('.s29-foot');
 const tl=gsap.timeline({paused:true});
 gsap.set(block,{scaleX:0});
 tl.from(year,{y:34,opacity:0,duration:.7,ease:'expo.out'},0)
   .fromTo(horizon,{scaleX:0},{scaleX:1,duration:.9,ease:'expo.inOut'},.4)
   .to(block,{scaleX:1,duration:.9,ease:'expo.out'},.7)
   .from(empty,{opacity:0,scale:.7,duration:.4,ease:'power2.out'},1.2)
   .from(foot,{opacity:0,y:16,duration:.5,ease:'power2.out'},1.0);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(empty,{opacity:.45,duration:1.6,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

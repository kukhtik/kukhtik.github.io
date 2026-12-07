const CSS = `
.s37{--paper:#eef4f8;--muted:#8ba6b5;background:radial-gradient(100% 85% at 78% 20%,#0b1c23,#05080d 70%)}
.s37-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--cyan)}
.s37-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s37-tank-label{position:absolute;left:7cqw;top:18cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s37-tank-label b{display:block;color:var(--cyan);font:800 clamp(17px,3.6cqw,36px)/.8 var(--font-display);margin-bottom:.45em;white-space:nowrap}
.s37-tank{position:absolute;left:7cqw;top:22cqh;bottom:24cqh;width:18cqw;z-index:2;border:1px solid rgba(46,230,255,.38);background:repeating-linear-gradient(180deg,rgba(245,249,255,.04) 0 1px,transparent 1px 10%);overflow:hidden}
.s37-fill{position:absolute;left:0;right:0;bottom:0;height:88.2%;background:linear-gradient(180deg,rgba(46,230,255,.86),rgba(69,240,143,.26));transform-origin:bottom;will-change:transform}
.s37-fill::after{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(245,249,255,.75)}
.s37-tank-cap{position:absolute;left:1.2cqw;right:1.2cqw;bottom:1.4cqh;z-index:4;color:#041014}
.s37-tank-cap b{display:block;font:800 clamp(12px,2.6cqw,26px)/.8 var(--font-display);white-space:nowrap}
.s37-tank-cap span{display:block;margin-top:.3em;font:700 clamp(6px,1.15cqw,9px)/1.1 var(--font-mono);text-transform:uppercase;letter-spacing:.06em}
.s37-meters{position:absolute;left:34cqw;right:var(--safe-r);top:24cqh;z-index:4}
.s37-meter{margin-bottom:2.4cqh}
.s37-meter .top{display:flex;justify-content:space-between;align-items:baseline;gap:1cqw;margin-bottom:.7cqh}
.s37-meter .nm{font:700 clamp(7px,1.25cqw,10px)/1 var(--font-mono);color:var(--paper);white-space:nowrap}
.s37-meter .val{font:400 clamp(6px,1.05cqw,9px)/1 var(--font-mono);color:var(--muted);white-space:nowrap}
.s37-meter .track{position:relative;height:clamp(8px,1.7cqh,16px);border-left:1px solid rgba(245,249,255,.25);background:rgba(245,249,255,.05);overflow:hidden}
.s37-meter .bar{position:absolute;left:0;top:0;bottom:0;width:var(--w);min-width:2px;background:var(--c);transform-origin:left;will-change:transform}
.s37-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s37-big b{display:block;color:var(--paper);font:800 clamp(22px,4.8cqw,46px)/.8 var(--font-display);margin-bottom:.4em;white-space:nowrap}
.s37-ratio{position:absolute;right:var(--safe-r);bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s37-ratio b{display:block;color:var(--green);font:800 clamp(24px,5.4cqw,54px)/.8 var(--font-display);margin-bottom:.4em;white-space:nowrap}
.s37-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:4.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.2 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.07em}
.s37-foot b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-tokens2-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'tokens2',n:'37',title:'Бак кэша'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s37';root.replaceChildren(scene);root=scene;
 const meters=[['input','вход',data.input,'#2ee6ff',11.3],['output','выход',data.output,'#45f08f',.94],['reasoning','reasoning',data.reasoning,'#f5f9ff',1.09]];
 const rows=meters.map(([k,label,v,c,w])=>`<div class="s37-meter"><div class="top"><span class="nm">${label}</span><span class="val">${v.toLocaleString('ru-RU')}</span></div><div class="track"><div class="bar" style="--w:${w}%;--c:${c}"></div></div></div>`).join('');
 root.innerHTML=`
  <div class="s37-kicker mono">${data.tag}</div>
  <div class="s37-note">302 сессии<br>1 480 сообщений</div>
  <div class="s37-tank-label"><b>31,6 млн</b>токенов из кэша</div>
  <div class="s37-tank"><div class="s37-fill"></div><div class="s37-tank-cap"><b>${data.cache_share.toFixed(1).replace('.',',')}%</b><span>кэш</span></div></div>
  <div class="s37-meters">${rows}</div>
  <div class="s37-big"><b>35,8 млн</b>всего токенов OpenCode</div>
  <div class="s37-ratio"><b>${data.cache_x.toFixed(1).replace('.',',')}×</b>кэш / вход</div>
  <div class="s37-foot"><span>cost <b>$${data.cost.toFixed(3).replace('.',',')}</b></span><span>opencode · 13.09–27.11</span></div>`;
 const fill=root.querySelector('.s37-fill');
 const bars=[...root.querySelectorAll('.s37-meter .bar')];
 const tankLabel=root.querySelector('.s37-tank-label');
 const big=root.querySelector('.s37-big');
 const ratio=root.querySelector('.s37-ratio');
 const foot=root.querySelector('.s37-foot');
 const tl=gsap.timeline({paused:true});
 gsap.set(bars,{scaleX:0});
 tl.from(fill,{scaleY:0,duration:1.0,ease:'expo.out'},0)
   .from(tankLabel,{opacity:0,y:12,duration:.45,ease:'power2.out'},.1)
   .to(bars,{scaleX:1,duration:.65,stagger:.12,ease:'power3.out'},.25)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2)
   .from(ratio,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.35)
   .from(foot,{opacity:0,duration:.35,ease:'power2.out'},1.55);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(fill,{opacity:.78,duration:1.7,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

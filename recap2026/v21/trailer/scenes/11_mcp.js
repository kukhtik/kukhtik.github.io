const CSS = `
.s11{background:#06080b;color:var(--cool-paper)}
.s11-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s11-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(36px,6.8cqw,86px)/.9 var(--font-display);letter-spacing:-.07em}
.s11-title em{font-style:normal;color:var(--cyan)}
.s11-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s11-bus{position:absolute;left:7cqw;right:var(--safe-r);top:45cqh;bottom:20cqh}
.s11-empty{position:absolute;left:0;top:50%;width:17cqw;height:12cqh;border:1px dashed rgba(255,91,46,.35);transform:translateY(-50%);display:grid;place-items:center;font:400 8px/1.3 var(--font-mono);color:rgba(255,91,46,.65);text-transform:uppercase}
.s11-core{position:absolute;left:25cqw;top:50%;width:2px;height:1px;background:var(--cyan);transform:translateY(-50%)}
.s11-sockets{position:absolute;left:31cqw;right:0;top:0;bottom:0;display:grid;grid-template-columns:repeat(8,1fr);gap:1.2cqw;align-content:center}
.s11-socket{position:relative;height:9cqh;border:1px solid rgba(46,230,255,.35);background:rgba(46,230,255,.05);padding:.8cqw;display:flex;flex-direction:column;justify-content:space-between;min-width:0}
.s11-socket b{font:400 7px/1.05 var(--font-mono);color:var(--cyan);white-space:normal;overflow:visible}
.s11-socket span{font:400 6px/1.1 var(--font-mono);color:rgba(238,244,248,.45);white-space:normal;overflow:visible}
.s11-socket:after{content:"";position:absolute;left:50%;top:-1.2cqh;width:1px;height:1.2cqh;background:var(--cyan);opacity:.5}
.s11-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s11-foot b{color:var(--cyan);font-weight:500}
@media(max-width:620px){.s11-title{font-size:clamp(31px,8.4cqw,48px)}.s11-bus{top:42cqh;bottom:24cqh}.s11-empty{width:20cqw;height:9cqh;font-size:7px}.s11-core{left:23cqw}.s11-sockets{left:28cqw;grid-template-columns:repeat(4,1fr);gap:1.4cqw}.s11-socket{height:7cqh;padding:.7cqw}.s11-socket b{font-size:5.4px;white-space:normal;overflow:visible;line-height:1.05}.s11-socket span{font-size:5.4px}.s11-foot{font-size:7px;flex-wrap:wrap;gap:.5em}.s11-foot span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p11-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p11',n:'11',title:'MCP'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s11';root.replaceChildren(scene);
 const servers=['open-design','eu5-corpus','eu5-instrument','cv','rust-verify','rust-tools','rust-redteam','experimental'];
 const sockets=servers.map((s,i)=>`<div class="s11-socket"><b>${s}</b><span>${i<2?'stdio':'config'} · p${i+1}</span></div>`).join('');
 scene.innerHTML=`<div class="s11-kicker mono">11 · MCP</div><div class="s11-side">8 серверов / 7 профилей<br>конфигурация</div><h2 class="s11-title">Пусто.<br><em>И восемь гнёзд.</em></h2><div class="s11-bus"><div class="s11-empty">старая<br>0</div><i class="s11-core"></i><div class="s11-sockets">${sockets}</div></div><div class="s11-foot"><span><b>0</b> у старой</span><span><b>8</b> серверов</span><span><b>7</b> профилей</span></div>`;
 const sock=[...scene.querySelectorAll('.s11-socket')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s11-kicker,.s11-side'),{opacity:0,y:8,duration:.3,stagger:.08},0)
   .from(scene.querySelector('.s11-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1)
   .from(scene.querySelector('.s11-empty'),{opacity:0,x:-16,duration:.55,ease:'power2.out'},.3)
   .from(scene.querySelector('.s11-core'),{scaleX:0,transformOrigin:'left',duration:.8,ease:'power2.inOut'},.55)
   .from(sock,{opacity:0,y:14,duration:.45,stagger:.08,ease:'power2.out'},.7)
   .from(scene.querySelector('.s11-foot'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(sock,{opacity:.6,duration:.7,stagger:{each:.08,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

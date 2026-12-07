const CSS = `
.s42{--paper:#eef4f8;--muted:#8ba6b5;background:radial-gradient(100% 85% at 50% 18%,#0b1c23,#05080d 70%)}
.s42-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--cyan)}
.s42-note{position:absolute;right:var(--safe-r);top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s42-grid{position:absolute;left:7cqw;right:var(--safe-r);top:20cqh;bottom:24cqh;z-index:2;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:1.2cqw}
.s42-cell{position:relative;border:1px solid rgba(245,249,255,.12);background:rgba(245,249,255,.035);padding:clamp(8px,1.7cqw,18px);display:flex;flex-direction:column;justify-content:space-between;min-width:0}
.s42-cell .lbl{font:400 clamp(6px,1.05cqw,9px)/1.2 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.s42-cell b{display:block;color:var(--paper);font:800 clamp(28px,5.6cqw,56px)/.8 var(--font-display);white-space:nowrap}
.s42-cell .sub{font:400 clamp(6px,1.05cqw,9px)/1.3 var(--font-mono);color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s42-cell .track{height:3px;background:rgba(245,249,255,.1);overflow:hidden}
.s42-cell .fill{display:block;height:100%;width:var(--w);background:var(--c);transform-origin:left}
.s42-cell.amber b{color:#ffb020}
.s42-foot{position:absolute;left:7cqw;right:var(--safe-r);bottom:4.5cqh;z-index:6;display:flex;justify-content:space-between;font:400 8px/1.2 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.07em}
.s42-foot b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-headroom-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'headroom',n:'42',title:'Запас'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s42';root.replaceChildren(scene);root=scene;
 const cells=[
  ['потоки',data.threads,'12 ядер · 24 потока','100%','var(--cyan)',''],
  ['RAM',String(data.ram)+' ГБ','WSL видит 19 GiB','59%','var(--cyan)',''],
  ['VRAM',String(data.vram)+' ГБ','RTX 5070','100%','var(--green)',''],
  ['диск',data.disk_pct+'%','227 ГБ свободно',data.disk_pct+'%','#ffb020',' amber']
 ];
 const html=cells.map(([lbl,val,sub,w,c,cls])=>`<div class="s42-cell${cls}"><span class="lbl">${lbl}</span><b>${val}</b><span class="sub">${sub}</span><div class="track"><i class="fill" style="--w:${w};--c:${c}"></i></div></div>`).join('');
 root.innerHTML=`
  <div class="s42-kicker mono">${data.tag}</div>
  <div class="s42-note">Ubuntu 26.04.1<br>07.12.2026</div>
  <div class="s42-grid">${html}</div>
  <div class="s42-foot"><span>lscpu · free · nvidia-smi · df</span><span><b>запас</b> второго контура</span></div>`;
 const cellEls=[...root.querySelectorAll('.s42-cell')];
 const fills=[...root.querySelectorAll('.s42-cell .fill')];
 const foot=root.querySelector('.s42-foot');
 const tl=gsap.timeline({paused:true});
 gsap.set(fills,{scaleX:0});
 tl.from(cellEls,{opacity:0,y:18,stagger:.12,duration:.5,ease:'power2.out'},0)
   .to(fills,{scaleX:1,duration:.7,stagger:.1,ease:'power3.out'},.45)
   .from(foot,{opacity:0,duration:.35,ease:'power2.out'},1.1);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelector('.s42-cell.amber b'),{opacity:.7,duration:1.6,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

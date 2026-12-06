const CSS = `
.s3{background:radial-gradient(100% 80% at 50% 0%,#10130e,#090a0c 62%)}
.s3-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--lime)}
.s3-chart{position:absolute;left:7cqw;right:7cqw;top:21cqh;bottom:25cqh;z-index:2}
.s3-bars{position:absolute;inset:0;display:flex;align-items:flex-end;gap:1.4cqw}
.s3-col{position:relative;flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;will-change:transform}
.s3-bar{width:100%;height:var(--h);min-height:1px;background:linear-gradient(180deg,rgba(241,237,229,.92),rgba(241,237,229,.36));transform-origin:bottom;will-change:transform}
.s3-col:nth-child(4) .s3-bar{background:linear-gradient(180deg,var(--orange),rgba(255,91,46,.3))}
.s3-col:nth-child(n+6) .s3-bar{background:rgba(241,237,229,.12);height:2px!important}
.s3-v{position:absolute;bottom:calc(var(--h) + 1.3cqh);font:700 clamp(8px,1.75cqw,13px)/1 var(--font-mono);color:var(--paper);white-space:nowrap}
.s3-col:nth-child(n+6) .s3-v{bottom:1.4cqh;color:var(--orange)}
.s3-d{position:absolute;bottom:-7cqh;font:400 8px/1 var(--font-mono);color:var(--muted);text-transform:uppercase;letter-spacing:.12em}
.s3-base{position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--line);z-index:3;transform-origin:left}
.s3-flat{position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--orange);z-index:4;transform-origin:left;box-shadow:0 0 16px rgba(255,91,46,.55)}
.s3-peak{position:absolute;left:7cqw;top:13cqh;z-index:6;font:400 9px/1.3 var(--font-mono);color:var(--muted)}
.s3-peak b{display:block;color:var(--orange);font:800 clamp(34px,8cqw,80px)/.8 var(--font-display);letter-spacing:-.06em;margin-bottom:.45em}
.s3-zero{position:absolute;right:7cqw;top:13cqh;z-index:6;text-align:right;font:400 9px/1.3 var(--font-mono);color:var(--muted)}
.s3-zero b{display:block;color:var(--paper);font:800 clamp(26px,6cqw,62px)/.8 var(--font-display);letter-spacing:-.06em;margin-bottom:.45em}
.s3-foot{position:absolute;left:7cqw;right:7cqw;bottom:7cqh;z-index:6;font:400 clamp(10px,1.7cqw,13px)/1.35 var(--font-body);color:var(--muted);max-width:42ch}
.s3-foot b{color:var(--paper);font-weight:500}
`;
const style=document.createElement('style'); style.id='scene-week-style'; style.textContent=CSS; document.head.appendChild(style);
export const meta={key:'week',n:'03',title:'Четверг. И два нуля'};
export function createScene(root,data){
  const scene = document.createElement('section');
  scene.className = 'scene s3';
  root.replaceChildren(scene);
  root = scene;
  const max=Math.max(...data.counts); const bars=data.counts.map((v,i)=>`<div class="s3-col" style="--v:${v};--h:${v/max*84}%"><span class="s3-v">${v? v.toLocaleString('ru-RU'):'0'}</span><div class="s3-bar"></div><span class="s3-d">${data.days[i]}</span></div>`).join('');
  root.innerHTML=`<div class="s3-kicker mono">${data.tag}</div><div class="s3-peak"><b>3 908</b>пик четверга</div><div class="s3-zero"><b>0</b>сб · вс</div><div class="s3-chart"><div class="s3-bars">${bars}</div><div class="s3-base"></div><div class="s3-flat"></div></div><div class="s3-foot"><b>Семь дней.</b> Ни одного выходного сообщения: суббота и воскресенье — две пустые колонны.</div>`;
  const cols=[...root.querySelectorAll('.s3-col')];
  const peak=root.querySelector('.s3-peak');
  const zero=root.querySelector('.s3-zero');
  const base=root.querySelector('.s3-base');
  const flat=root.querySelector('.s3-flat');
  const foot=root.querySelector('.s3-foot');
  const tl=gsap.timeline({paused:true});
  tl.from(base,{scaleX:0,duration:.55,ease:'expo.out'},0)
    .from(peak,{opacity:0,y:-10,duration:.4,ease:'power2.out'},.2)
    .from(zero,{opacity:0,y:-10,duration:.4,ease:'power2.out'},.3)
    .from(cols,{scaleY:0,transformOrigin:'bottom',stagger:.085,duration:.62,ease:'power4.out'},.18)
    .to(cols[3],{scaleY:1.06,duration:.2,ease:'power2.out'},1.05)
    .to(cols[3],{scaleY:1,duration:.22,ease:'elastic.out(1,.5)'},1.25)
    .to(flat,{scaleX:1,duration:.65,ease:'expo.inOut'},1.28)
    .from(foot,{opacity:0,y:12,duration:.45,ease:'power2.out'},1.35)
    .to(zero,{scale:1.06,duration:.2,ease:'power2.out'},1.75)
    .to(zero,{scale:1,duration:.2,ease:'power2.inOut'},1.95);
  tl.progress(0).pause();
  const peakNum = root.querySelector('.s3-peak b');
  return {timeline:tl, idle:()=>gsap.to(peakNum,{scale:1.04,duration:1.6,repeat:-1,yoyo:true,ease:'sine.inOut',transformOrigin:'left center'}),meta:{...meta,data}};
}

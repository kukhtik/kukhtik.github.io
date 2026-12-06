const CSS = `
.s5{background:radial-gradient(90% 80% at 50% 48%,#101210,#090a0c 64%)}
.s5-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--lime)}
.s5-clock{position:absolute;left:50%;top:50%;width:min(84cqw,70cqh);aspect-ratio:1;transform:translate(-50%,-50%);z-index:2}
.s5-clock svg{width:100%;height:100%;overflow:visible}
.s5-dial{fill:none;stroke:rgba(241,237,229,.18);stroke-width:1}
.s5-spoke{stroke:rgba(241,237,229,.72);stroke-width:1.6;stroke-linecap:round}
.s5-spoke.dead{stroke:rgba(241,237,229,.10);stroke-width:1}
.s5-spoke.peak{stroke:var(--orange);stroke-width:7;filter:drop-shadow(0 0 9px rgba(255,91,46,.4))}
.s5-beam line{stroke:rgba(202,255,74,.62);stroke-width:1.2;stroke-dasharray:3 5}
.s5-core{fill:var(--ink);stroke:rgba(241,237,229,.3);stroke-width:1}
.s5-peak{position:absolute;left:7cqw;bottom:7cqh;z-index:6;font:400 9px/1.3 var(--font-mono);color:var(--muted)}
.s5-peak b{display:block;color:var(--orange);font:800 clamp(34px,8cqw,78px)/.8 var(--font-display);letter-spacing:-.06em;margin-bottom:.5em}
.s5-dead{position:absolute;right:7cqw;bottom:7cqh;z-index:6;text-align:right;font:400 9px/1.3 var(--font-mono);color:var(--muted)}
.s5-dead b{display:block;color:var(--paper);font:800 clamp(26px,5.4cqw,52px)/.8 var(--font-display);letter-spacing:-.06em;margin-bottom:.5em}
.s5-tick{fill:var(--muted);font:7px var(--font-mono);letter-spacing:.08em}
.s5-note{position:absolute;left:7cqw;top:13cqh;z-index:6;font:400 9px/1.3 var(--font-mono);color:var(--muted)}
`;
const style=document.createElement('style');style.id='scene-clock-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'clock',n:'05',title:'Час пика'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s5';root.replaceChildren(scene);root=scene;
 const max=Math.max(...data.hours);
 const geo=data.hours.map((v,i)=>{const a=(i*15-90)*Math.PI/180;const len=38+(v/max)*142;const inner=48;return {a,x1:200+Math.cos(a)*inner,y1:200+Math.sin(a)*inner,x2:200+Math.cos(a)*(inner+len),y2:200+Math.sin(a)*(inner+len),v,i}});
 const spokes=geo.map(g=>`<line class="s5-spoke${g.i===14?' peak':''}${g.v===0?' dead':''}" x1="${g.x1}" y1="${g.y1}" x2="${g.x1}" y2="${g.y1}" data-i="${g.i}"/>`).join('');
 const texts=[[0,0],[6,6],[12,12],[18,18]].map(([h])=>{const a=(h*15-90)*Math.PI/180;const r=194;return `<text class="s5-tick" x="${200+Math.cos(a)*r}" y="${200+Math.sin(a)*r+2}" text-anchor="middle">${String(h).padStart(2,'0')}:00</text>`}).join('');
 root.innerHTML=`<div class="s5-kicker mono">${data.tag}</div><div class="s5-note">24 часа · сообщения</div><div class="s5-clock"><svg viewBox="0 0 400 400" role="img" aria-label="Ритм суток: пик 14:00"><circle class="s5-dial" cx="200" cy="200" r="184"/><g class="s5-beam"><line x1="200" y1="200" x2="200" y2="20"/></g>${spokes}${texts}<circle class="s5-core" cx="200" cy="200" r="34"/></svg></div><div class="s5-peak"><b>14:00</b>1 242 сообщения</div><div class="s5-dead"><b>0</b>05–07 · 23:00</div>`;
 const lines=[...root.querySelectorAll('.s5-spoke')];
 const beam=root.querySelector('.s5-beam');
 const peak=root.querySelector('.s5-spoke.peak');
 const tl=gsap.timeline({paused:true});
 gsap.set(beam,{svgOrigin:'200 200'});
 gsap.set(lines,{opacity:0});
 tl.from(root.querySelector('.s5-clock'),{scale:.55,opacity:0,duration:.5,ease:'expo.out'},0)
   .from(root.querySelector('.s5-note'),{opacity:0,y:-8,duration:.35,ease:'power2.out'},.1)
   .fromTo(beam,{rotation:0},{rotation:330,duration:2.2,ease:'power2.inOut'},.2)
   .to(lines,{opacity:1,duration:.12,stagger:.018},.25);
 geo.forEach((g,i)=>{tl.to(lines[i],{attr:{x2:g.x2,y2:g.y2},duration:.6,ease:'expo.out'},.26+i*.025)});
 tl.from(root.querySelector('.s5-peak'),{opacity:0,y:18,duration:.45,ease:'power2.out'},1.5)
   .from(root.querySelector('.s5-dead'),{opacity:0,y:18,duration:.45,ease:'power2.out'},1.6)
   .to(peak,{scale:1.06,duration:.2,ease:'power2.out'},1.65)
   .to(peak,{scale:1,duration:.2,ease:'power2.inOut'},1.85);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(peak,{opacity:.55,duration:1.3,repeat:-1,yoyo:true,ease:'sine.inOut'}),meta:{...meta,data}};
}

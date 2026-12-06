const CSS = `
.s4{background:radial-gradient(90% 80% at 50% 42%,#0d1114,#090a0c 64%)}
.s4-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s4-orbit{position:absolute;left:50%;top:50%;width:min(84cqw,72cqh);aspect-ratio:1;transform:translate(-50%,-50%);z-index:2}
.s4-orbit svg{width:100%;height:100%;overflow:visible}
.s4-ring{fill:none;stroke:rgba(241,237,229,.24);stroke-width:1.2}
.s4-ring.hot{stroke:var(--orange);stroke-width:7;filter:drop-shadow(0 0 12px rgba(255,91,46,.25))}
.s4-ring.cool{stroke:rgba(138,166,255,.65);stroke-width:2}
.s4-tick{stroke:rgba(241,237,229,.45);stroke-width:1}
.s4-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;z-index:5;white-space:nowrap}
.s4-core b{display:block;font:800 clamp(20px,5.4cqw,46px)/.84 var(--font-display);letter-spacing:-.06em;color:var(--paper)}
.s4-core small{display:block;font:400 7.5px/1.3 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-top:.8em}
.s4-outer{position:absolute;right:7cqw;top:13cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s4-outer b{display:block;color:var(--paper);font:600 clamp(15px,3cqw,28px)/1 var(--font-display);letter-spacing:-.04em;margin-bottom:.45em}
.s4-share{position:absolute;left:7cqw;bottom:7cqh;z-index:6;font:400 9px/1.3 var(--font-mono);color:var(--muted)}
.s4-share b{display:block;color:var(--lime);font:600 clamp(18px,3.4cqw,30px)/1 var(--font-display);letter-spacing:-.04em;margin-bottom:.45em}
.s4-mult{position:absolute;right:7cqw;bottom:7cqh;z-index:6;text-align:right;color:var(--orange);font:800 clamp(38px,12cqw,110px)/.78 var(--font-display);letter-spacing:-.08em}
.s4-mult small{display:block;color:var(--muted);font:400 8px/1.3 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;margin-top:.8em}
.s4-sat{fill:var(--orange)}
`;
const style=document.createElement('style'); style.id='scene-cache-style'; style.textContent=CSS; document.head.appendChild(style);
export const meta={key:'cache',n:'04',title:'Восемнадцать оборотов'};
export function createScene(root,data){
  const scene = document.createElement('section');
  scene.className = 'scene s4';
  root.replaceChildren(scene);
  root = scene;
  const sat=Array.from({length:19},(_,i)=>{const a=i/19*Math.PI*2;return `<circle class="s4-sat" cx="${200+Math.cos(a)*168}" cy="${200+Math.sin(a)*168}" r="${i===0?3.2:1.5}" opacity="${i===0?1:.5}"/>`}).join('');
  root.innerHTML=`<div class="s4-kicker mono">${data.tag}</div><div class="s4-outer"><b>1,066 млрд</b>токенов из кэша</div><div class="s4-orbit"><svg viewBox="0 0 400 400" role="img" aria-label="Кольцо кэша в 18,6 раза больше нового ввода"><g id="s4-spin"><circle class="s4-ring" cx="200" cy="200" r="184" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/><circle class="s4-ring hot" cx="200" cy="200" r="150" pathLength="100" stroke-dasharray="18.6 81.4" stroke-dashoffset="0"/><circle class="s4-ring cool" cx="200" cy="200" r="112" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>${sat}</g></svg><div class="s4-core"><b>57,38 млн</b><small>нового ввода</small></div></div><div class="s4-share"><b>94,9 %</b>всех токенов — из кэша</div><div class="s4-mult">18,6×<small>кэш / ввод</small></div>`;
  const spin=root.querySelector('#s4-spin');
  const rings=root.querySelectorAll('.s4-ring');
  const core=root.querySelector('.s4-core');
  const outer=root.querySelector('.s4-outer');
  const share=root.querySelector('.s4-share');
  const mult=root.querySelector('.s4-mult');
  const tl=gsap.timeline({paused:true});
  gsap.set(spin,{svgOrigin:'200 200'});
  tl.from(core,{scale:.2,opacity:0,duration:.6,ease:'back.out(1.8)'},0)
    .from(outer,{opacity:0,x:18,duration:.45,ease:'power2.out'},.22)
    .fromTo(rings[0],{strokeDashoffset:100},{strokeDashoffset:0,duration:.8,ease:'expo.out'},.3)
    .fromTo(rings[1],{strokeDashoffset:100},{strokeDashoffset:0,duration:1.1,ease:'power3.out'},.5)
    .fromTo(rings[2],{strokeDashoffset:100},{strokeDashoffset:0,duration:.9,ease:'expo.out'},.62)
    .from(spin,{rotation:-38,duration:1.7,ease:'power2.inOut'},.55)
    .to(spin,{rotation:18.6*360,duration:.9,ease:'none'},1.55)
    .from(share,{opacity:0,y:12,duration:.45,ease:'power2.out'},1.45)
    .from(mult,{opacity:0,scale:.55,duration:.55,ease:'back.out(1.8)'},1.55);
  tl.progress(0).pause();
  return {timeline:tl,meta:{...meta,data}};
}

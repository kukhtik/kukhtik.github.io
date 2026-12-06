const CSS = `
.s4{background:radial-gradient(90% 80% at 50% 42%,#0d1114,#090a0c 64%)}
.s4-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s4-orbit{position:absolute;left:50%;top:50%;width:min(84cqw,72cqh);aspect-ratio:1;transform:translate(-50%,-50%);z-index:2}
.s4-orbit svg{width:100%;height:100%;overflow:visible}
.s4-ring{fill:none;stroke:rgba(255,91,46,.58);stroke-width:1.2}
.s4-ring.cache{stroke:rgba(255,91,46,.58)}
.s4-ring.hot{stroke:var(--orange);stroke-width:8;filter:drop-shadow(0 0 14px rgba(255,91,46,.32))}
.s4-ring.input{stroke:var(--blue);stroke-width:2.4}
.s4-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;z-index:5;white-space:nowrap}
.s4-core b{display:block;font:800 clamp(15px,3.3cqw,28px)/.86 var(--font-display);letter-spacing:-.06em;color:var(--paper)}
.s4-core small{display:block;font:400 6.5px/1.3 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-top:.7em}
.s4-outer{position:absolute;right:7cqw;top:13cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s4-outer b{display:block;color:var(--paper);font:600 clamp(15px,3cqw,28px)/1 var(--font-display);letter-spacing:-.04em;margin-bottom:.45em}
.s4-share{position:absolute;left:7cqw;bottom:7cqh;z-index:6;font:400 9px/1.3 var(--font-mono);color:var(--muted)}
.s4-share b{display:block;color:var(--lime);font:600 clamp(18px,3.4cqw,30px)/1 var(--font-display);letter-spacing:-.04em;margin-bottom:.45em}
.s4-mult{position:absolute;right:7cqw;bottom:7cqh;z-index:6;text-align:right;color:var(--orange);font:800 clamp(38px,12cqw,110px)/.78 var(--font-display);letter-spacing:-.08em}
.s4-mult small{display:block;color:var(--muted);font:400 8px/1.3 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;margin-top:.8em}
.s4-gap{stroke:rgba(138,166,255,.5);stroke-width:1.2}
`;
const style=document.createElement('style'); style.id='scene-cache-style'; style.textContent=CSS; document.head.appendChild(style);
export const meta={key:'cache',n:'04',title:'Восемнадцать оборотов'};
export function createScene(root,data){
  const scene = document.createElement('section');
  scene.className = 'scene s4';
  root.replaceChildren(scene);
  root = scene;
  // 18 cache rings = 18.6x; the 5.1% gap is the new input, not the cache.
  const cacheRings=Array.from({length:18},(_,i)=>{
    const r=84+i*5.6;
    return `<circle class="s4-ring cache" cx="200" cy="200" r="${r}" pathLength="100" stroke-dasharray="94.9 5.1" stroke-dashoffset="100" transform="rotate(${i*4} 200 200)" opacity="${(.3+(i/18)*.46).toFixed(2)}"/>`;
  }).join('');
  root.innerHTML=`<div class="s4-kicker mono">${data.tag}</div><div class="s4-outer"><b>1,066 млрд</b>токенов из кэша</div><div class="s4-orbit"><svg viewBox="0 0 400 400" role="img" aria-label="Кэш 94,9 процента, ввод 5,1 процента"><g id="s4-spin"><circle class="s4-ring hot" cx="200" cy="200" r="184" pathLength="100" stroke-dasharray="94.9 5.1" stroke-dashoffset="100"/>${cacheRings}<circle class="s4-ring input" cx="200" cy="200" r="41" pathLength="100" stroke-dasharray="5.1 94.9" stroke-dashoffset="100"/></g></svg><div class="s4-core"><b>57,38 млн</b><small>нового ввода</small></div></div><div class="s4-share"><b>94,9 %</b>всех токенов — из кэша</div><div class="s4-mult">18,6×<small>кэш / ввод</small></div>`;
  const spin=root.querySelector('#s4-spin');
  const rings=[...root.querySelectorAll('.s4-ring')];
  const core=root.querySelector('.s4-core');
  const outer=root.querySelector('.s4-outer');
  const share=root.querySelector('.s4-share');
  const mult=root.querySelector('.s4-mult');
  gsap.set(spin,{svgOrigin:'200 200'});
  gsap.set(core,{opacity:0,scale:.2});
  gsap.set([outer,share,mult],{opacity:0,y:12});
  const tl=gsap.timeline({paused:true});
  tl.to(core,{opacity:1,scale:1,duration:.6,ease:'back.out(1.8)'},0)
    .to(outer,{opacity:1,y:0,duration:.45,ease:'power2.out'},.22)
    .fromTo(rings,{strokeDashoffset:100},{strokeDashoffset:0,duration:1.25,stagger:.025,ease:'power3.out'},.28)
    .fromTo(spin,{rotation:-24},{rotation:24,duration:1.7,ease:'power2.inOut'},.42)
    .to(share,{opacity:1,y:0,duration:.45,ease:'power2.out'},1.45)
    .to(mult,{opacity:1,y:0,duration:.55,ease:'back.out(1.8)'},1.55);
  tl.progress(0).pause();
  return {timeline:tl, idle:()=>gsap.to(spin,{rotation:'+=8',duration:10,repeat:-1,ease:'none'}), meta:{...meta,data}};
}

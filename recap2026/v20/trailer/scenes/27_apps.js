const CSS = `
.s27{background:radial-gradient(90% 80% at 50% 0%,#14120f,#090a0c 66%)}
.s27-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--lime)}
.s27-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s27-code{position:absolute;left:6cqw;right:6cqw;top:27cqh;height:24cqh;z-index:2;display:flex;align-items:stretch;gap:1px;overflow:hidden;border-top:1px solid rgba(241,237,229,.22);border-bottom:1px solid rgba(241,237,229,.22)}
.s27-bar{flex:1;background:rgba(241,237,229,.12);transform-origin:bottom;will-change:transform}
.s27-bar.new{background:rgba(202,255,74,.7)}
.s27-bar.ms{background:rgba(138,166,255,.55)}
.s27-big{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s27-big b{display:block;color:var(--paper);font:800 clamp(36px,8.5cqw,82px)/.8 var(--font-display);margin-bottom:.4em}
.s27-new{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s27-new b{display:block;color:var(--lime);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s27-ms{position:absolute;left:7cqw;top:14cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s27-ms b{color:var(--blue);font-weight:500}
`;
const style=document.createElement('style');style.id='scene-apps-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'apps',n:'27',title:'Штрих-код установок'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s27';root.replaceChildren(scene);root=scene;
 const bars=Array.from({length:data.total},(_,i)=>`<div class="s27-bar${i<data.new?' new':''}${i<data.microsoft?' ms':''}" style="height:${20+(i*37)%80}%"></div>`).join('');
 root.innerHTML=`<div class="s27-kicker mono">${data.tag}</div><div class="s27-ms"><b>154</b> Microsoft</div><div class="s27-code">${bars}</div><div class="s27-big"><b>285</b>программ</div><div class="s27-new"><b>157</b>поставлено в 2026</div>`;
 const barEls=[...root.querySelectorAll('.s27-bar')];
 const big=root.querySelector('.s27-big');
 const nw=root.querySelector('.s27-new');
 const tl=gsap.timeline({paused:true});
 gsap.set(barEls,{scaleY:0,opacity:.3});
 tl.to(barEls,{scaleY:1,opacity:1,duration:.6,stagger:{each:.003,from:'start'},ease:'power3.out'},0)
   .from(big,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.1)
   .from(nw,{opacity:0,y:16,duration:.45,ease:'power2.out'},1.2);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(root.querySelectorAll('.s27-bar.new'),{opacity:.6,duration:1.4,repeat:-1,yoyo:true,stagger:.004,ease:'sine.inOut'}),meta:{...meta,data}};
}

const CSS = `
.s8{background:var(--paper);color:var(--ink)}
.s8::before{background:linear-gradient(180deg,rgba(0,0,0,.035),transparent 30%,rgba(0,0,0,.05))}
.s8-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--orange)}
.s8-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:#6f6b63}
.s8-specs{position:absolute;left:7cqw;top:18cqh;width:39cqw;z-index:5}
.s8-spec{display:flex;justify-content:space-between;gap:1.5em;border-top:1px solid rgba(9,10,12,.22);padding:1.15cqh 0;font:400 8px/1.3 var(--font-mono);color:#6f6b63;text-transform:uppercase;letter-spacing:.06em}
.s8-spec b{color:var(--ink);font-weight:700;text-transform:none;letter-spacing:0;font-size:1.18em}
.s8-disk{position:absolute;right:9cqw;top:17cqh;width:min(24cqw,28cqh);height:58cqh;border:1px solid rgba(9,10,12,.4);z-index:4;overflow:hidden;background:rgba(241,237,229,.6)}
.s8-fill{position:absolute;left:0;right:0;bottom:0;height:96.6%;background:linear-gradient(180deg,#ffd0c2 0%,var(--orange) 34%,#d93416 100%);transform-origin:bottom}
.s8-red{position:absolute;left:0;right:0;top:0;height:18%;border-bottom:1px solid rgba(9,10,12,.6);background:repeating-linear-gradient(135deg,rgba(255,91,46,.35) 0 4px,transparent 4px 8px);z-index:2}
.s8-dlabel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-90deg);z-index:4;white-space:nowrap;font:700 8px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--ink)}
.s8-dfoot{position:absolute;right:9cqw;top:77cqh;width:min(24cqw,28cqh);text-align:center;font:400 8px/1.4 var(--font-mono);color:#6f6b63;white-space:nowrap}
.s8-dfoot b{display:block;color:var(--orange);font:700 10px/1.2 var(--font-mono);margin-bottom:.35em}
.s8-crash{position:absolute;left:7cqw;bottom:8cqh;z-index:5;display:flex;align-items:flex-end;gap:3cqw}
.s8-crash b{font:800 clamp(42px,10cqw,94px)/.78 var(--font-display);letter-spacing:-.08em;color:var(--orange)}
.s8-crash span{font:400 8px/1.4 var(--font-mono);color:#6f6b63;text-transform:uppercase;letter-spacing:.08em;max-width:13ch}
.s8-crash span i{display:block;color:var(--ink);font-style:normal;font-weight:700}
.s8-badge{position:absolute;right:9cqw;bottom:8cqh;width:min(24cqw,28cqh);height:14cqh;border:2px solid var(--orange);transform:rotate(-4deg);display:flex;align-items:center;justify-content:center;color:var(--orange);font:800 clamp(16px,3.8cqw,28px)/.9 var(--font-display);letter-spacing:-.04em;text-align:center;z-index:6}
.s8-badge small{display:block;font:400 6px/1.3 var(--font-mono);letter-spacing:.14em;text-transform:uppercase;margin-top:.6em}
`;
const style=document.createElement('style');style.id='scene-hardware-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'hardware',n:'08',title:'Красная зона'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s8';root.replaceChildren(scene);root=scene;
 root.innerHTML=`<div class="s8-kicker mono">${data.tag}</div><div class="s8-note">snapshot · 03.12.2026</div><div class="s8-specs"><div class="s8-spec"><span>cpu</span><b>${data.cpu}</b></div><div class="s8-spec"><span>ram</span><b>${data.ram}</b></div><div class="s8-spec"><span>gpu</span><b>${data.gpu}</b></div><div class="s8-spec"><span>машинный возраст</span><b>${data.age}</b></div></div><div class="s8-disk"><div class="s8-fill"></div><div class="s8-red"></div><span class="s8-dlabel">C: · 96,6 %</span></div><div class="s8-dfoot"><b>8,07 ГБ свободно</b>229,80 / 237,87 ГБ</div><div class="s8-crash"><b>211</b><span>падений<br><i>45 загрузок</i></span></div><div class="s8-badge">≈ 9 ЛЕТ<small>машинный возраст</small></div>`;
 const specs=root.querySelectorAll('.s8-spec');
 const fill=root.querySelector('.s8-fill');
 const red=root.querySelector('.s8-red');
 const crash=root.querySelector('.s8-crash b');
 const badge=root.querySelector('.s8-badge');
 const tl=gsap.timeline({paused:true});
 gsap.set(specs,{opacity:0,x:-14});
 gsap.set(fill,{scaleY:0});
 tl.to(specs,{opacity:1,x:0,duration:.38,stagger:.08,ease:'power2.out'},.1)
   .from(root.querySelector('.s8-disk'),{opacity:0,x:20,duration:.45,ease:'power2.out'},.3)
   .to(fill,{scaleY:1,duration:1.05,ease:'expo.inOut'},.55)
   .fromTo(red,{opacity:0},{opacity:1,duration:.2,ease:'steps(2)'},1.15)
   .from(root.querySelector('.s8-dfoot'),{opacity:0,y:8,duration:.35,ease:'power2.out'},1.1)
   .from(crash,{scale:.2,opacity:0,duration:.4,ease:'back.out(2)'},1.25)
   .to(crash,{x:3,duration:.06,repeat:3,yoyo:true,ease:'none'},1.65)
   .from(badge,{scale:1.4,opacity:0,rotation:-14,duration:.5,ease:'back.out(1.8)'},1.62);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(crash,{y:-2,duration:.9,repeat:-1,yoyo:true,ease:'steps(2)'}),meta:{...meta,data}};
}

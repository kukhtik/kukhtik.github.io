const CSS = `
.s24{background:radial-gradient(90% 80% at 50% 0%,#101216,#090a0c 66%)}
.s24-kicker{position:absolute;left:7cqw;top:7cqh;z-index:6;color:var(--blue)}
.s24-note{position:absolute;right:7cqw;top:7cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s24-cols{position:absolute;left:16cqw;right:16cqw;top:18cqh;bottom:25cqh;z-index:2;display:flex;align-items:flex-start;gap:10cqw}
.s24-col{position:relative;width:50%;height:100%;overflow:hidden;border-top:1px solid rgba(138,166,255,.4);border-bottom:1px solid rgba(138,166,255,.2);will-change:transform}
.s24-col.machine{border-color:rgba(255,91,46,.45)}
.s24-text{position:absolute;left:0;right:0;top:0;font:400 5px/1.35 var(--font-mono);color:rgba(138,166,255,.55);word-break:break-all;will-change:transform}
.s24-col.machine .s24-text{color:rgba(255,91,46,.58)}
.s24-text b{font-weight:400;color:rgba(241,237,229,.35)}
.s24-user{position:absolute;left:7cqw;bottom:8cqh;z-index:6;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s24-user b{display:block;color:var(--blue);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s24-machine{position:absolute;right:7cqw;bottom:8cqh;z-index:6;text-align:right;font:400 8px/1.3 var(--font-mono);color:var(--muted)}
.s24-machine b{display:block;color:var(--orange);font:800 clamp(26px,6cqw,58px)/.8 var(--font-display);margin-bottom:.4em}
.s24-ratio{position:absolute;left:50%;top:12cqh;transform:translateX(-50%);z-index:6;font:800 clamp(20px,4.5cqw,40px)/.8 var(--font-display);color:var(--paper);letter-spacing:-.05em}
.s24-ratio i{font-style:normal;color:var(--orange)}
`;
const style=document.createElement('style');style.id='scene-chars-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'chars',n:'24',title:'Две реки текста'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s24';root.replaceChildren(scene);root=scene;
 const text='я пишу код и прошу машину проверить гипотезу. '.repeat(20);
 const machineText='ответ инструмент лог diff patch shell token context. '.repeat(26);
 root.innerHTML=`<div class="s24-kicker mono">${data.tag}</div><div class="s24-note">541 913 / 821 361<br>символов</div><div class="s24-ratio">1 : <i>1,5</i></div><div class="s24-cols"><div class="s24-col user"><div class="s24-text">${text}</div></div><div class="s24-col machine"><div class="s24-text">${machineText}</div></div></div><div class="s24-user"><b>541 913</b>ты написал</div><div class="s24-machine"><b>821 361</b>машина ответила</div>`;
 const cols=[...root.querySelectorAll('.s24-col')];
 const texts=[...root.querySelectorAll('.s24-text')];
 const ratio=root.querySelector('.s24-ratio');
 const user=root.querySelector('.s24-user');
 const machine=root.querySelector('.s24-machine');
 const tl=gsap.timeline({paused:true});
 gsap.set(texts,{y:'-30%'});
 tl.from(cols,{opacity:0,scaleY:.2,duration:.55,stagger:.12,ease:'power2.out'},0)
   .to(texts,{y:'0%',duration:1.4,ease:'power2.out'},.2)
   .from(ratio,{scale:.4,opacity:0,duration:.5,ease:'back.out(1.8)'},.8)
   .from(user,{opacity:0,y:14,duration:.4,ease:'power2.out'},1.2)
   .from(machine,{opacity:0,y:14,duration:.4,ease:'power2.out'},1.3);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(texts,{y:'-=1.5%',duration:5,repeat:-1,yoyo:true,stagger:.4,ease:'sine.inOut'}),meta:{...meta,data}};
}

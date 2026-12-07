const CSS=`
.s24{background:#070504;color:var(--old-paper)}
.s24-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--old-amber)}
.s24-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s24-title em{font-style:normal;color:var(--old-amber)}
.s24-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.45);text-transform:uppercase}
.s24-forest{position:absolute;left:7cqw;right:var(--safe-r);top:40cqh;bottom:20cqh;display:grid;grid-template-columns:repeat(16,1fr);gap:.5cqw;align-items:end}
.s24-tree{position:relative;height:100%;display:flex;align-items:flex-end;justify-content:center}
.s24-tree i{display:block;width:1px;height:var(--h);background:rgba(255,91,46,.55)}
.s24-tree i:after{content:"";position:absolute;bottom:var(--h);left:50%;width:5px;height:5px;border:1px solid var(--old-amber);transform:translateX(-50%) rotate(45deg)}
.s24-tree:nth-child(7n) i:after{border-color:var(--old-lime)}
.s24-num{position:absolute;right:var(--safe-r);top:33cqh;z-index:7;text-align:right;font:800 clamp(30px,6.4cqw,76px)/.8 var(--font-display);letter-spacing:-.06em}
.s24-num small{display:block;font:400 8px/1.3 var(--font-mono);color:var(--old-amber);letter-spacing:.1em;text-transform:uppercase;margin-top:1.2cqh}
.s24-copy{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid var(--old-line);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(241,237,229,.5);text-transform:uppercase}
.s24-copy b{color:var(--old-paper);font-weight:500}
@media(max-width:620px){.s24-title{font-size:clamp(31px,8.4cqw,48px)}.s24-forest{top:39cqh;bottom:24cqh;grid-template-columns:repeat(10,1fr);gap:.8cqw}.s24-num{top:37cqh;font-size:34px}.s24-copy{font-size:7px;flex-wrap:wrap;gap:.5em}.s24-copy span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p24-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p24',n:'24',title:'Файлы'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s24';root.replaceChildren(scene);
 let trees='';for(let i=0;i<64;i++){trees+=`<div class="s24-tree"><i style="--h:${30+(i*23)%64}%"></i></div>`}
 scene.innerHTML=`<div class="s24-kicker mono">24 · файлы</div><div class="s24-side">64 463 файла<br>1 блок = 1 000</div><h2 class="s24-title">Лес.<br><em>Не таблица.</em></h2><div class="s24-num">64 463<small>файла</small></div><div class="s24-forest">${trees}</div><div class="s24-copy"><span><b>64,5 тыс.</b> файлов</span><span><b>64</b> блока</span><span>старая</span></div>`;
 const treesEl=[...scene.querySelectorAll('.s24-tree')];
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s24-kicker,.s24-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s24-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).from(scene.querySelector('.s24-num'),{opacity:0,x:18,duration:.5,ease:'power2.out'},.25).from(treesEl,{scaleY:0,transformOrigin:'bottom',duration:.6,stagger:.012,ease:'power2.out'},.45).from(scene.querySelector('.s24-copy'),{opacity:0,duration:.35},1.35);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(treesEl,{opacity:.55,duration:.8,stagger:{each:.015,from:'random'},yoyo:true,repeat:1,ease:'sine.inOut'}),meta:{...meta,data}};
}

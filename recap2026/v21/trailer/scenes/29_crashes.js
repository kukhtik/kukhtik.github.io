const CSS=`
.s29{background:#06080b;color:var(--cool-paper)}
.s29-kicker{position:absolute;left:7cqw;top:7cqh;z-index:7;color:var(--cyan)}
.s29-title{position:absolute;left:7cqw;top:14cqh;z-index:7;font:800 clamp(34px,6.4cqw,82px)/.9 var(--font-display);letter-spacing:-.07em}
.s29-title em{font-style:normal;color:var(--cyan)}
.s29-side{position:absolute;right:var(--safe-r);top:7cqh;z-index:7;text-align:right;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.45);text-transform:uppercase}
.s29-osc{position:absolute;left:7cqw;right:var(--safe-r);top:45cqh;bottom:21cqh;display:grid;grid-template-rows:1fr 1fr;gap:3cqh}
.s29-line{position:relative;border-left:1px solid rgba(238,244,248,.15);border-bottom:1px solid rgba(238,244,248,.15)}
.s29-line svg{width:100%;height:100%;overflow:visible}
.s29-line path{fill:none;stroke-width:1.5;stroke-linejoin:round}
.s29-line.old path{stroke:rgba(255,91,46,.8)}
.s29-line.new path{stroke:rgba(46,230,255,.8)}
.s29-nums{position:absolute;left:7cqw;right:var(--safe-r);bottom:8cqh;z-index:7;display:flex;justify-content:space-between;gap:2em;border-top:1px solid rgba(238,244,248,.15);padding-top:1.4cqh;font:400 8px/1.4 var(--font-mono);color:rgba(238,244,248,.5);text-transform:uppercase}
.s29-nums b{display:block;font:800 clamp(20px,3.6cqw,40px)/.8 var(--font-display);letter-spacing:-.04em;color:var(--cool-paper)}
.s29-nums .hot{color:var(--old-amber)}
@media(max-width:620px){.s29-title{font-size:clamp(31px,8.4cqw,48px)}.s29-osc{top:43cqh;bottom:25cqh;gap:2cqh}.s29-nums{font-size:7px;flex-wrap:wrap;gap:.5em}.s29-nums b{font-size:22px}.s29-nums span:nth-child(3){display:none}}
`;
const style=document.createElement('style');style.id='scene-p29-style';style.textContent=CSS;document.head.appendChild(style);
export const meta={key:'p29',n:'29',title:'Падения'};
export function createScene(root,data){
 const scene=document.createElement('section');scene.className='scene s29';root.replaceChildren(scene);
 scene.innerHTML=`<div class="s29-kicker mono">29 · падения</div><div class="s29-side">211 / 71 день<br>40 / 5 у новой</div><h2 class="s29-title">Две<br><em>осциллограммы.</em></h2><div class="s29-osc"><div class="s29-line old"><svg viewBox="0 0 1000 160" preserveAspectRatio="none"><path d="M0 90 L80 90 L95 40 L110 130 L125 60 L140 90 L260 90 L280 30 L295 140 L310 55 L325 90 L440 90 L455 45 L470 125 L485 65 L500 90 L620 90 L635 35 L650 135 L665 55 L680 90 L800 90 L815 40 L830 130 L845 65 L860 90 L1000 90"/></svg></div><div class="s29-line new"><svg viewBox="0 0 1000 160" preserveAspectRatio="none"><path d="M0 85 L100 85 L115 68 L130 85 L240 85 L255 72 L270 85 L380 85 L395 66 L410 85 L520 85 L535 74 L550 85 L660 85 L675 68 L690 85 L800 85 L815 74 L830 85 L1000 85"/></svg></div></div><div class="s29-nums"><span class="hot"><b>211</b> за 71 день</span><span><b>40</b> приложения</span><span><b>5</b> ядра</span></div>`;
 const paths=[...scene.querySelectorAll('.s29-line path')];paths.forEach(p=>{const l=p.getTotalLength();gsap.set(p,{strokeDasharray:l,strokeDashoffset:l})});
 const tl=gsap.timeline({paused:true});
 tl.from(scene.querySelector('.s29-kicker,.s29-side'),{opacity:0,y:8,duration:.3,stagger:.08},0).from(scene.querySelector('.s29-title'),{opacity:0,y:16,duration:.55,ease:'power2.out'},.1).to(paths,{strokeDashoffset:0,duration:1.1,stagger:.2,ease:'power2.inOut'},.4).from(scene.querySelector('.s29-nums'),{opacity:0,duration:.35},1.5);
 tl.progress(0).pause();
 return {timeline:tl,idle:()=>gsap.to(paths,{opacity:.6,duration:1.3,stagger:.2,yoyo:true,repeat:-1,ease:'sine.inOut'}),meta:{...meta,data}};
}

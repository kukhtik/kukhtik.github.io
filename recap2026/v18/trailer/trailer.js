(() => {
  'use strict';
  const q=new URLSearchParams(location.search);
  const STATIC=q.has('static')||q.has('scene');
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const map=$('#map'), info=$('#info'), fill=$('#r-fill');
  let N=[], nodes=[], i=0, timer=null, playing=false;
  const AUTO=5600, cats={start:'старт',projects:'проекты',people:'люди',machine:'машина',life:'жизнь',end:'финал'};

  function camera(n){
    const w=innerWidth,h=innerHeight,z=w<700?1.08:1.35;
    map.style.setProperty('--zoom',z);
    map.style.setProperty('--cam-x',`${-(n.x/100-.5)*w*z}px`);
    map.style.setProperty('--cam-y',`${-(n.y/100-.5)*h*z}px`);
  }
  function infoFor(n){
    $('#i-cat').textContent=cats[n.cat]||n.cat;
    $('#i-title').textContent=n.title.replace(/\s+/g,' ');
    $('#i-value').textContent=n.value||'';
    $('#i-note').textContent=n.note||'';
    $('#i-stats').innerHTML=(n.stats||[]).map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
    info.style.animation='none'; void info.offsetWidth; info.style.animation='';
  }
  function show(n,user=false){
    i=Math.max(0,Math.min(N.length-1,n));
    const o=N[i];
    nodes.forEach(({n,el})=>el.classList.toggle('focus',n.i===o.i));
    camera(o);infoFor(o);
    fill.style.strokeDashoffset=String(283*(1-(i/(N.length-1))));
    window.__story={i,playing,static:STATIC};
    if(user)stop();else schedule();
  }
  function schedule(){clearTimeout(timer);if(!playing||STATIC)return;timer=setTimeout(()=>{if(!playing)return;if(i<N.length-1){show(i+1);}else stop();},AUTO);}
  function start(){playing=true;schedule();}
  function stop(){playing=false;clearTimeout(timer);}

  function render(nodesData){
    N=nodesData;
    nodes=N.map(n=>{
      const el=document.createElement('button');
      el.className='node';el.dataset.cat=n.cat;el.style.setProperty('--x',n.x+'%');el.style.setProperty('--y',n.y+'%');
      el.setAttribute('aria-label',n.title);
      el.innerHTML=`${n.image?`<span class="frame"><img src="../trailer/media/${n.image}" alt=""></span>`:`<span class="glyph" style="--c:var(--c)">${n.value||'•'}</span>`}${n.value?`<span class="num">${n.value}</span>`:''}<span class="tag">${n.title.replace(/\s+/g,' ').slice(0,28)}</span>`;
      el.addEventListener('click',e=>{e.stopPropagation();show(n.i,true);});
      map.appendChild(el);return{n,el};
    });
    window.__map={count:nodes.length};
  }
  function bind(){
    $('#prev').addEventListener('click',()=>show(i-1,true));
    $('#next').addEventListener('click',()=>show(i+1,true));
    addEventListener('keydown',e=>{
      if(['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(i+1,true);}
      if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(i-1,true);}
      if(e.key==='Home'){e.preventDefault();show(0,true);}
      if(e.key==='End'){e.preventDefault();show(N.length-1,true);}
    });
    addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>30)show(i+(e.deltaY>0?1:-1),true);},{passive:true});
    let sy=0,down=false,swiped=false;
    addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;down=true;sy=e.clientY;stop();});
    addEventListener('pointerup',e=>{if(!down)return;down=false;const d=e.clientY-sy;if(Math.abs(d)>48){swiped=true;show(i+(d<0?1:-1),true);}setTimeout(()=>swiped=false,80);});
    addEventListener('click',e=>{if(swiped||e.target.closest('button'))return;show(i+1,true);});
    addEventListener('resize',()=>camera(N[i]));
  }
  fetch('../map.json').then(r=>r.json()).then(d=>{
    render(d);bind();const s=q.get('scene');show(s!==null?Number(s):0,true);
    if(!STATIC&&s===null)start();
  }).catch(e=>{console.error(e);document.body.textContent='карта недоступна';});
})();

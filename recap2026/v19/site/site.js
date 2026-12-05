(() => {
  'use strict';
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const space=$('#space'), map=$('#map'), detail=$('#detail');
  const fmt=n=>Number(n).toLocaleString('ru-RU').replace(/\u00a0/g,' ');
  let nodes=[], zoom=1, camX=0, camY=0, drag=null, moved=false;
  const cats={start:'старт',projects:'проекты',people:'люди',machine:'машина',life:'жизнь',end:'финал'};

  function apply(){map.style.setProperty('--zoom',zoom);map.style.setProperty('--cam-x',camX+'px');map.style.setProperty('--cam-y',camY+'px');}
  function setZoom(z){zoom=Math.max(.55,Math.min(2.2,z));apply();}
  function open(n){
    detail.hidden=false;
    $('#d-img').className='d-img'+(n.image?' has':'');
    $('#d-img').style.backgroundImage=n.image?`url('../trailer/media/${n.image}')`:'';
    $('#d-cat').textContent=cats[n.cat]||n.cat;
    $('#d-title').innerHTML=n.title.replace(/\s+/g,' ').trim();
    $('#d-value').textContent=n.value||'';
    $('#d-note').textContent=n.note||'';
    $('#d-stats').innerHTML=(n.stats||[]).map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
    nodes.forEach(x=>x.el.classList.toggle('focus',x.n.i===n.i));
  }
  function close(){detail.hidden=true;nodes.forEach(x=>x.el.classList.remove('focus'));}

  function render(data){
    nodes=data.map(n=>{
      const el=document.createElement('button');
      el.className='node';el.dataset.cat=n.cat;el.dataset.i=n.i;
      el.style.setProperty('--x',n.x+'%');el.style.setProperty('--y',n.y+'%');
      el.setAttribute('aria-label',n.title);
      el.innerHTML=`<span class="plate"></span>${n.image?`<span class="frame"><img src="../trailer/media/${n.image}" alt=""></span>`:''}${n.value?`<span class="num">${n.value}</span>`:''}<span class="tag">${n.title.replace(/\s+/g,' ').slice(0,36)}</span>`;
      el.addEventListener('click',e=>{e.stopPropagation();if(!moved)open(n);});
      map.appendChild(el);return{n,el};
    });
    window.__map={count:nodes.length};
  }

  function filter(cat,term=''){
    const q=term.trim().toLowerCase();
    nodes.forEach(({n,el})=>{
      const ok=(cat==='all'||n.cat===cat)&&(!q||(n.title+' '+n.note+' '+n.value).toLowerCase().includes(q));
      el.style.display=ok?'':'none';
    });
  }

  function bind(){
    space.addEventListener('pointerdown',e=>{if(e.target.closest('.node'))return;drag={x:e.clientX,y:e.clientY,cx:camX,cy:camY};moved=false;space.style.cursor='grabbing';});
    addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;camX=drag.cx+dx;camY=drag.cy+dy;apply();});
    addEventListener('pointerup',()=>{drag=null;space.style.cursor='grab';setTimeout(()=>moved=false,50);});
    space.addEventListener('wheel',e=>{e.preventDefault();setZoom(zoom*(e.deltaY>0?.9:1.1));},{passive:false});
    space.addEventListener('click',e=>{if(!e.target.closest('.node')&&!moved)close();});
    $('#close').addEventListener('click',close);
    $$('.f').forEach(b=>b.addEventListener('click',()=>{$$('.f').forEach(x=>x.classList.remove('on'));b.classList.add('on');filter(b.dataset.cat,$('#search').value);}));
    $('#search').addEventListener('input',e=>{const on=$('.f.on');filter(on?on.dataset.cat:'all',e.target.value);});
    addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='0')setZoom(1);});
  }

  fetch('../map.json').then(r=>r.json()).then(d=>{render(d);bind();}).catch(e=>{console.error(e);space.textContent='карта недоступна';});
})();

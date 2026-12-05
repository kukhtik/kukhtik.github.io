(() => {
  'use strict';
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const fmt = n => Number(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
  const MONTHS = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
  let data=null, monthIdx=9, projectIdx=0, profileIdx=0;

  function countUp(el){
    if(!el||el.dataset.done)return;el.dataset.done='1';
    const to=Number(el.dataset.count);
    if(!Number.isFinite(to))return;
    const t0=performance.now(),dur=900,dec=String(to).includes('.')?2:0;
    const step=now=>{const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);const v=to*e;el.textContent=dec?fmt(Number(v.toFixed(dec))):fmt(Math.round(v));if(p<1)requestAnimationFrame(step);else el.textContent=dec?fmt(to):fmt(to)};
    requestAnimationFrame(step);
  }

  function renderYear(){
    const max=Math.max(1,...Object.values(data.commits_by_month).map(Number));
    $('#year-bars').innerHTML=MONTHS.map((m,i)=>{
      const key=String(i+1).padStart(2,'0'),v=Number(data.commits_by_month[key])||0;
      return `<div class="year-bar"><b>${v||''}</b><i style="--h:${v?Math.max(2,v/max*100):1}%;--i:${i}"></i><span>${m}</span></div>`;
    }).join('');
    $('#month-chart').innerHTML=MONTHS.map((m,i)=>{
      const key=String(i+1).padStart(2,'0'),v=Number(data.commits_by_month[key])||0;
      return `<button class="month-col${i===monthIdx?' on':''}" data-month="${i}"><b>${v||''}</b><i style="--h:${v?Math.max(3,v/max*100):2}%;--i:${i}"></i><span>${m}</span></button>`;
    }).join('');
    $$('.month-col').forEach(b=>b.addEventListener('click',()=>setMonth(Number(b.dataset.month))));
  }

  function setMonth(i){
    monthIdx=i;
    $$('.month-col').forEach(b=>b.classList.toggle('on',Number(b.dataset.month)===i));
    const v=Number(data.commits_by_month[String(i+1).padStart(2,'0')])||0;
    $('#month-value').textContent=fmt(v);
    $('#month-name').textContent=MONTHS[i];
  }

  function renderProjects(){
    const order=[0,1,2,3,4,5,6,7,8,9,10,11,12,13];
    const spans=[
      [1,5,1,5],[5,7,1,3],[7,9,1,3],[5,7,3,5],[7,9,3,5],[1,3,5,7],
      [3,5,5,7],[5,7,5,7],[7,9,5,7],[1,2,7,9],[2,3,7,9],[3,4,7,9],
      [4,5,7,9],[5,9,7,9]
    ];
    $('#treemap').innerHTML=order.map(i=>{
      const p=data.projects[i], [c1,c2,r1,r2]=spans[i];
      return `<button class="tm${i===projectIdx?' on':''}" data-project="${i}" style="grid-column:${c1}/${c2};grid-row:${r1}/${r2}"><b>${String(i+1).padStart(2,'0')} · ${fmt(p.commits)}</b><span>${p.name.replaceAll('_',' ')}</span></button>`;
    }).join('');
    $$('.tm').forEach(b=>b.addEventListener('click',()=>setProject(Number(b.dataset.project))));
  }

  function setProject(i){
    projectIdx=i;const p=data.projects[i];if(!p)return;
    $$('.tm').forEach(b=>b.classList.toggle('on',Number(b.dataset.project)===i));
    $('#p-index').textContent=`${String(i+1).padStart(2,'0')} / ${data.projects.length}`;
    $('#p-name').textContent=p.name.replaceAll('_',' ');
    $('#p-note').textContent=p.description||'';
    $('#p-commits').textContent=fmt(p.commits);
    $('#p-lines').textContent=`+${(p.lines_added/1e6).toFixed(1).replace('.',',')} млн`;
    $('#p-files').textContent=fmt(p.files_changed);
  }

  function renderBubbles(){
    const max=Math.max(...data.profiles.map(p=>p.messages));
    $('#bubbles').innerHTML=data.profiles.map((p,i)=>{
      const a=i*2.399,r=8+(i%5)*4,size=Math.max(28,Math.sqrt(p.messages/max)*72);
      const x=50+Math.cos(a)*r,y=50+Math.sin(a)*r;
      return `<button class="bubble${i===profileIdx?' on':''}" data-profile="${i}" style="--x:${x}%;--y:${y}%;--s:${size}px" title="${p.name} · ${fmt(p.messages)}">${p.name.slice(0,2)}</button>`;
    }).join('');
    $$('.bubble').forEach(b=>b.addEventListener('click',()=>setProfile(Number(b.dataset.profile))));
  }

  function setProfile(i){
    profileIdx=i;const p=data.profiles[i];if(!p)return;
    $$('.bubble').forEach(b=>b.classList.toggle('on',Number(b.dataset.profile)===i));
    $('#a-index').textContent=`${String(i+1).padStart(2,'0')} / ${data.profiles.length}`;
    $('#a-name').textContent=p.name;$('#a-role').textContent=p.role||'—';
    $('#a-messages').textContent=fmt(p.messages);$('#a-sessions').textContent=fmt(p.sessions);$('#a-days').textContent=fmt(p.active_days);$('#a-top').textContent=`${p.top_tool} · ${p.top_model}`;
  }

  function renderModels(){
    const max=Math.max(...data.models.map(m=>m.calls));
    $('#model-bars').innerHTML=data.models.map((m,i)=>`<button class="model-row${i===0?' on':''}" data-model="${i}"><span>${m.name}</span><b>${fmt(m.calls)}</b><i style="--w:${m.share}%"></i></button>`).join('');
    $$('.model-row').forEach(b=>b.addEventListener('click',()=>setModel(Number(b.dataset.model))));
  }

  function setModel(i){
    const m=data.models[i];if(!m)return;
    $$('.model-row').forEach(b=>b.classList.toggle('on',Number(b.dataset.model)===i));
    $('#m-name').textContent=m.name;$('#m-calls').textContent=fmt(m.calls);
  }

  function renderCrash(){
    const vals=[data.crashes.sep,data.crashes.oct,data.crashes.nov],max=Math.max(...vals);
    $('#crash-bars').innerHTML=vals.map(v=>`<i style="--h:${v/max*100}%"></i>`).join('');
    $('#crash-total').textContent=fmt(data.crashes.total);
  }

  function bindNav(){
    const sections=$$('section[id]');
    const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){$$('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.nav===e.target.id));}})},{rootMargin:'-40% 0px -55% 0px'});
    sections.forEach(s=>io.observe(s));
  }

  function bindReveal(){
    const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');})},{threshold:.25});
    $$('.section,.overview').forEach(s=>io.observe(s));
    $$('.overview [data-count]').forEach(countUp);
  }

  fetch('../data.json').then(r=>r.json()).then(d=>{
    data=d;renderYear();setMonth(9);renderProjects();setProject(0);renderBubbles();setProfile(0);renderModels();setModel(0);renderCrash();bindNav();bindReveal();window.__data={months:12,projects:data.projects.length,profiles:data.profiles.length};
  }).catch(e=>{console.error(e);$('#p-note').textContent='данные недоступны';});
})();

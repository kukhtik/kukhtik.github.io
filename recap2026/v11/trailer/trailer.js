(() => {
  'use strict';
  const q = new URLSearchParams(location.search);
  const STATIC = q.has('static') || q.has('scene');
  if (STATIC) document.documentElement.classList.add('static');
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const phone = $('#phone');
  const progress = $('#progress');
  const counter = $('#counter');
  const label = $('#label');
  const playBtn = $('#play');
  const fmt = (n, dec) => Number(n).toLocaleString('ru-RU', dec ? {minimumFractionDigits:dec, maximumFractionDigits:dec} : undefined).replace(/\u00a0/g, ' ');
  let S = [];
  let scenes = [];
  let i = 0, playing = false, timer = null;
  const DUR = 3600;
  const MONTHS = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];

  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const clean = s => String(s ?? '').replace(/<[^>]+>/g, ' ');
  function counterSpan(v, suffix='') {
    if (String(v)==='2026'||String(v)==='2027') return String(v);
    const raw=String(v).replace(/\s/g,'').replace(',','.');
    if (!/^\d+(\.\d+)?$/.test(raw)) return v;
    const dec=raw.includes('.')?1:0;
    return `<span class="count" data-to="${raw}" data-dec="${dec}" data-suffix="${suffix}">${v}${suffix}</span>`;
  }
  function statsHtml(st) {
    if (!st) return '';
    return `<div class="stats">${st.map(([b,s])=>`<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('')}</div>`;
  }
  function artHtml(kind) {
    if (!kind) return '';
    if (kind==='orb') return '<div class="art"><div class="orb"></div></div>';
    if (kind==='ring') return '<div class="art"><div class="ring"></div></div>';
    if (kind==='donut') return '<div class="art"><div class="donut"></div></div>';
    if (kind==='grid') return '<div class="art grid-art">'+Array.from({length:80},(_,i)=>`<i class="${i%13===0?'hot':''}"></i>`).join('')+'</div>';
    if (kind==='constellation') return '<div class="art const-art">'+Array.from({length:15},(_,i)=>`<i style="--a:${i*24}deg;--r:${20+(i%4)*7}px"></i>`).join('')+'<b>15</b></div>';
    if (kind==='tape') return '<div class="art tape-art">'+Array.from({length:5},()=>'<i></i>').join('')+'</div>';
    if (kind==='wave') return '<div class="art wave-art">'+Array.from({length:16},(_,i)=>`<i style="--h:${20+(i*17)%65}%"></i>`).join('')+'</div>';
    if (kind==='bars') return '<div class="art bars-art">'+Array.from({length:12},(_,i)=>`<i style="--h:${20+(i*29)%70}%"></i>`).join('')+'</div>';
    return '';
  }
  function sceneHtml(s, n) {
    const id=`t${String(n+1).padStart(2,'0')}`;
    const top=`<div class="scene-top"><span>${String(n+1).padStart(2,'0')} / 30</span><span>${esc(s.chapter)} · 2026</span></div>`;
    const bottom=`<div class="scene-bottom"><span>${esc(s.eyebrow)}</span><span>2026</span></div>`;
    let main='';
    if (s.type==='cover') {
      main=`<div class="scene-main"><span class="kicker">${esc(s.eyebrow)}</span><h2 class="cover-title">${s.title}</h2><h2 class="big">${counterSpan(s.value)}</h2><div class="unit">${esc(s.unit)}</div><p class="note">${esc(s.note)}</p>${statsHtml(s.stats)}</div>`;
    } else if (s.type==='list') {
      main=`<div class="scene-main"><h2 class="list-title">${s.title}</h2><div class="rows">${s.rows.map(([name,val,sub],k)=>`<div class="row"><span class="rn">${String(k+1).padStart(2,'0')}</span><span class="rname">${esc(name)}<em>${esc(sub)}</em></span><span class="rval">${esc(val)}</span></div>`).join('')}</div>${statsHtml(s.stats)}</div>`;
    } else if (s.type==='chart') {
      const max=Math.max(...s.chart);
      main=`<div class="scene-main"><h2 class="chart-title">${s.title}</h2><div class="bars">${s.chart.map((v,k)=>`<div class="bar" style="--h:${v?Math.max(3,v/max*100):2}%;--i:${k}"><b>${v||''}</b><i></i><span>${MONTHS[k]}</span></div>`).join('')}</div>${statsHtml(s.stats)}</div>`;
    } else if (s.type==='split') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><div class="quote">${s.quote}<span>${esc(s.cite)}</span></div>${statsHtml(s.stats)}</div>`;
    } else if (s.type==='quiz') {
      main=`<div class="scene-main"><h2 class="quiz-title">${s.title}</h2><p class="quiz-note">${esc(s.question)}</p><div class="choices" data-quiz>${s.options.map(o=>`<button class="choice-btn" data-option="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="answer" aria-live="polite"></div></div>`;
    } else if (s.type==='final') {
      main=`<div class="scene-main"><h2 class="final-title">${s.title}</h2><p class="note">${esc(s.note)}</p>${statsHtml(s.stats)}<a class="link" href="../site/">Открыть весь год ↗</a></div>`;
    } else if (s.type==='switches') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="quiz-note">${esc(s.note)}</p><div class="switch-list">${s.switches.map((x,k)=>`<button class="switch-row" data-switch="${esc(x)}"><i></i><b>${esc(x)}</b></button>`).join('')}</div></div>`;
    } else {
      main=`<div class="scene-main"><span class="kicker">${esc(s.eyebrow)}</span><h2 class="big">${counterSpan(s.value, s.suffix||'')}</h2><div class="unit">${esc(s.unit)}</div><p class="note">${esc(s.note)}</p>${statsHtml(s.stats)}</div>`;
    }
    return `<section class="scene ${s.type}" data-theme="${s.theme}" id="${id}" data-chapter="${esc(s.chapter)}">${top}${main}${artHtml(s.art)}${bottom}</section>`;
  }

  function fit() {
    const r=$('#stage').getBoundingClientRect();
    const s=Math.max(.1,Math.min((r.width-26)/1080,(r.height-10)/1920));
    phone.style.setProperty('--s',String(s));
    phone.style.transform=`scale(${s})`;
    window.__cutFit={s,box:[Math.round(r.width),Math.round(r.height)]};
  }

  function paint() {
    scenes.forEach((s,k)=>s.classList.toggle('on',k===i));
    $$('.progress button').forEach((b,k)=>b.classList.toggle('on',k===i));
    counter.textContent=`${String(i+1).padStart(2,'0')} / 30`;
    label.textContent=`${S[i].chapter.toUpperCase()} · 2026`;
    window.__cut={i,playing,static:STATIC};
  }
  function countUp(el) {
    if (!el || el.dataset.done) return;
    el.dataset.done='1';
    const to=Number(el.dataset.to), dec=Number(el.dataset.dec||0), suff=el.dataset.suffix||'';
    if (!Number.isFinite(to)) return;
    if (STATIC) { el.textContent=fmt(to,dec)+suff; return; }
    const t0=performance.now(), dur=850;
    const step=now=>{const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,3); el.textContent=fmt(dec?Number((to*e).toFixed(dec)):Math.round(to*e),dec)+suff; if(p<1) requestAnimationFrame(step); else el.textContent=fmt(to,dec)+suff;};
    requestAnimationFrame(step);
  }
  function show(n, user=false) {
    i=Math.max(0,Math.min(S.length-1,n));
    paint();
    scenes[i].querySelectorAll('.count').forEach(countUp);
    if (user) { stop(); }
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer=setTimeout(()=>{ if(!playing) return; if(i<S.length-1){i++;paint();scenes[i].querySelectorAll('.count').forEach(countUp);schedule();} else stop(); },DUR);
  }
  function play() {
    if (i===S.length-1) { i=0; paint(); }
    playing=true; playBtn.textContent='❚❚'; playBtn.setAttribute('aria-pressed','true'); schedule();
  }
  function stop() {
    playing=false; clearTimeout(timer); playBtn.textContent='▶'; playBtn.setAttribute('aria-pressed','false');
  }
  function bind() {
    $('#prev').addEventListener('click',()=>show(i-1,true));
    $('#next').addEventListener('click',()=>show(i+1,true));
    playBtn.addEventListener('click',()=>playing?stop():play());
    addEventListener('keydown',e=>{
      if(['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(i+1,true);}
      if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(i-1,true);}
      if(e.key==='Home'){e.preventDefault();show(0,true);}
      if(e.key==='End'){e.preventDefault();show(S.length-1,true);}
    });
    addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>24) show(i+(e.deltaY>0?1:-1),true);},{passive:true});
    let sy=0,down=false;
    phone.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;down=true;sy=e.clientY;});
    phone.addEventListener('pointerup',e=>{if(!down)return;down=false;const d=e.clientY-sy;if(Math.abs(d)>45)show(i+(d<0?1:-1),true);});
    addEventListener('resize',fit);
    const quiz=$('[data-quiz]');
    $$('[data-switch]').forEach(b=>b.addEventListener('click',()=>{stop();b.classList.toggle('on');}));
    if(quiz) quiz.querySelectorAll('.choice-btn').forEach(b=>b.addEventListener('click',()=>{
      stop(); const ok=b.dataset.option==='Октябрь';
      quiz.querySelectorAll('.choice-btn').forEach(x=>x.classList.remove('right','wrong'));
      b.classList.add(ok?'right':'wrong');
      quiz.parentElement.querySelector('.answer').innerHTML=ok?'<b>Октябрь.</b> 429 коммитов. VETKA, NPT и контур сошлись в одной точке.':'Почти. Рекорд — <b>Октябрь</b>, 429 коммитов.';
    }));
  }

  fetch('scenes.json').then(r=>r.json()).then(data=>{
    S=data;
    phone.innerHTML=S.map(sceneHtml).join('');
    scenes=$$('.scene');
    progress.innerHTML=S.map((s,k)=>`<button data-go="${k}" aria-label="Кадр ${k+1}: ${esc(s.chapter)}"></button>`).join('');
    $$('.progress button').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.go),true)));
    bind(); fit();
    const start=q.get('scene'); show(start!==null?Number(start):0,true);
    if(!STATIC && start===null){ play(); }
    else { stop(); }
    setTimeout(fit,250);
  }).catch(err=>{console.error(err); phone.textContent='нужен HTTP-сервер';});
})();

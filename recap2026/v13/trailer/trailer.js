(() => {
  'use strict';
  const q = new URLSearchParams(location.search);
  const STATIC = q.has('static') || q.has('scene');
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const stage = $('#stage');
  const progress = $('#progress');
  const fmt = (n, dec) => Number(n).toLocaleString('ru-RU', dec ? {minimumFractionDigits:dec,maximumFractionDigits:dec} : undefined).replace(/\u00a0/g,' ');
  const MONTHS = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let S=[], scenes=[], i=0, timer=null, playing=false;
  const AUTO=5200, DUR=850;

  function counterSpan(v, suffix='') {
    if (String(v)==='2026'||String(v)==='2027') return String(v);
    const raw=String(v).replace(/\s/g,'').replace(',','.');
    if (!/^\d+(\.\d+)?$/.test(raw)) return esc(v);
    const dec=raw.includes('.')?1:0;
    return `<span class="count" data-to="${raw}" data-dec="${dec}" data-suffix="${esc(suffix)}">${esc(v)}${esc(suffix)}</span>`;
  }
  function stats(st) {
    if (!st) return '';
    return `<div class="stats">${st.map(([b,s])=>`<div class="stat"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>`;
  }
  function art(kind) {
    if (!kind) return '';
    if (kind==='orb') return '<div class="art"><div class="orb"></div></div>';
    if (kind==='ring') return '<div class="art"><div class="ring"></div></div>';
    if (kind==='donut') return '<div class="art"><div class="donut"></div></div>';
    if (kind==='grid') return '<div class="art grid-art">'+Array.from({length:64},(_,i)=>`<i class="${i%13===0?'hot':''}"></i>`).join('')+'</div>';
    if (kind==='constellation') return '<div class="art const-art">'+Array.from({length:15},(_,i)=>`<i style="--a:${i*24}deg;--r:${22+(i%4)*8}%"></i>`).join('')+'<b>15</b></div>';
    if (kind==='tape') return '<div class="art tape-art">'+Array.from({length:5},()=>'<i></i>').join('')+'</div>';
    if (kind==='wave') return '<div class="art wave-art">'+Array.from({length:16},(_,i)=>`<i style="--h:${20+(i*17)%65}%"></i>`).join('')+'</div>';
    if (kind==='bars') return '<div class="art bars-art">'+Array.from({length:12},(_,i)=>`<i style="--h:${20+(i*29)%70}%"></i>`).join('')+'</div>';
    if (kind==='stack') return '<div class="art stack-art"><i></i><i></i><i></i></div>';
    return '';
  }
  function sceneHtml(s,n) {
    const type=s.type;
    let main='';
    if (type==='cover') {
      main=`<div class="scene-main"><span class="kicker">${esc(s.eyebrow)}</span><h2 class="cover-title">${s.title}</h2><h2 class="big">${counterSpan(s.value)}</h2><div class="unit">${esc(s.unit)}</div><p class="note">${esc(s.note)}</p>${stats(s.stats)}</div>`;
    } else if (type==='list') {
      main=`<div class="scene-main"><h2 class="list-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="rows">${s.rows.map(([name,val,sub],k)=>`<div class="row" style="--k:${k}"><span class="rn">${String(k+1).padStart(2,'0')}</span><span class="rname">${esc(name)}<em>${esc(sub)}</em></span><span class="rval">${esc(val)}</span></div>`).join('')}</div>${stats(s.stats)}</div>`;
    } else if (type==='chart') {
      const max=Math.max(...s.chart);
      main=`<div class="scene-main"><h2 class="chart-title">${s.title}</h2><div class="bars">${s.chart.map((v,k)=>`<div class="bar" style="--h:${v?Math.max(3,v/max*100):2}%;--i:${k}"><b>${v||''}</b><i></i><span>${MONTHS[k]}</span></div>`).join('')}</div><p class="note">${esc(s.note)}</p>${stats(s.stats)}</div>`;
    } else if (type==='split') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><div class="quote">${s.quote}<span>${esc(s.cite)}</span></div>${stats(s.stats)}</div>`;
    } else if (type==='quiz') {
      main=`<div class="scene-main"><h2 class="quiz-title">${s.title}</h2><p class="note">${esc(s.question)}</p><div class="choices" data-quiz>${s.options.map(o=>`<button class="choice-btn" data-option="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="answer" aria-live="polite"></div>${stats(s.stats)}</div>`;
    } else if (type==='switches') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="switch-list">${s.switches.map(x=>`<button class="switch-row" data-switch="${esc(x)}"><i></i><b>${esc(x)}</b></button>`).join('')}</div></div>`;
    } else if (type==='empty') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="empty-months">${['янв','фев','мар','апр'].map((m,k)=>`<div class="em-col"><b>0</b><span>${m}</span><i style="--i:${k}"></i></div>`).join('')}</div><p class="empty-caption">Первый коммит — 1 мая</p>${stats(s.stats)}</div>`;
    } else if (type==='stack') {
      const total=s.items.reduce((a,x)=>a+x[1],0);
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="stack-visual">${s.items.map((x,k)=>`<i style="--w:${x[1]/total*100}%;--i:${k}" title="${esc(x[0])}"><b>${esc(x[0])}</b><span>${x[1]}</span></i>`).join('')}</div>${stats(s.stats)}</div>`;
    } else if (type==='range') {
      const low=Number(s.low),high=Number(s.high),best=Number(s.best);
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="range-visual"><div class="range-track"><i class="range-fill" style="--l:${low/60*100}%;--r:${high/60*100}%"></i><b class="range-best" style="--b:${best/60*100}%">${best}</b></div><div class="range-labels"><span>48</span><span>53</span><span>57</span><span>млрд</span></div></div>${stats(s.stats)}</div>`;
    } else if (type==='splitstat') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="splitstat-box"><div><b>${esc(s.a[0])}</b><span>${esc(s.a[1])}</span></div><div class="splitstat-rule"><i style="--w:${s.share[0]}"></i></div><div><b>${esc(s.b[0])}</b><span>${esc(s.b[1])}</span></div><em>${esc(s.share[1])}</em></div>${stats(s.stats)}</div>`;
    } else if (type==='filegrid') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="file-cells">${Array.from({length:64},(_,k)=>`<i class="${k%6===0?'hot':''}" style="--i:${k}"></i>`).join('')}</div>${stats(s.stats)}</div>`;
    } else if (type==='media') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="media-strip">${Array.from({length:24},(_,k)=>`<i style="--i:${k}"></i>`).join('')}</div><div class="media-caption"><span>119 видео</span><span>53,5 минуты</span></div>${stats(s.stats)}</div>`;
    } else if (type==='profilegrid') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="profile-grid">${Array.from({length:25},(_,k)=>`<i style="--i:${k}">${String(k+1).padStart(2,'0')}</i>`).join('')}</div>${stats(s.stats)}</div>`;
    } else if (type==='textwall') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="wall">${Array.from({length:9},(_,k)=>`<span style="--i:${k}">${'сообщение '.repeat(8)}</span>`).join('')}</div>${stats(s.stats)}</div>`;
    } else if (type==='breakdown') {
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="breakdown-list">${s.items.map((x,k)=>`<div class="b-item" style="--w:${x.share}%;--k:${k}"><span class="b-rank">${String(k+1).padStart(2,'0')}</span><span class="b-name">${esc(x.name)}<em>${esc(x.sub)}</em></span><b class="b-val">${esc(x.value.toLocaleString('ru-RU').replace(/\u00a0/g,' '))}</b><i class="b-bar"></i><span class="b-share">${String(x.share).replace('.',',')} %</span></div>`).join('')}</div>${stats(s.stats)}</div>`;
    } else if (type==='timeline') {
      const max=Math.max(...s.chart);
      main=`<div class="scene-main"><h2 class="split-title">${s.title}</h2><p class="note">${esc(s.note)}</p><div class="timeline-box"><div class="tl-bars">${s.chart.map((v,k)=>`<div class="tl-col" style="--h:${v/max*100}%;--i:${k}"><b>${v}</b><i></i><span>${esc(s.labels[k])}</span></div>`).join('')}</div><div class="tl-axis"><span>2,97 / день</span><span>71 день</span></div></div>${stats(s.stats)}</div>`;
    } else if (type==='final') {
      main=`<div class="scene-main"><h2 class="final-title">${s.title}</h2><p class="note">${esc(s.note)}</p>${stats(s.stats)}<a class="link" href="../site/">Открыть данные года ↗</a></div>`;
    } else {
      main=`<div class="scene-main"><span class="kicker">${esc(s.eyebrow)}</span><h2 class="big">${counterSpan(s.value,s.suffix||'')}</h2><div class="unit">${esc(s.unit)}</div><p class="note">${esc(s.note)}</p>${stats(s.stats)}</div>`;
    }
    const isNum = type.startsWith('number');
    let layout = 'left';
    if (type==='cover' || type==='final' || type==='quiz' || type==='switches') layout='center';
    else if (isNum && (s.art==='ring' || s.art==='donut')) layout='center';
    else if (isNum) layout = ['left','right','center','offset'][n%4];
    else if (['list','breakdown','timeline','stack','filegrid','media','profilegrid','textwall','range','splitstat'].includes(type)) layout='wide';
    const ghost = isNum && s.value ? `<div class="ghost" aria-hidden="true">${esc(String(s.value))}</div>` : '';
    return `<section class="scene ${type} layout-${layout}" data-theme="${esc(s.theme)}" style="--gx:${25+(n*17)%70}%;--gy:${12+(n*29)%64}%;--gx2:${70-(n*13)%60}%;--gy2:${78-(n*11)%50}%">${ghost}${main}${art(s.art)}</section>`;
  }

  function paint() {
    scenes.forEach((s,k)=>s.classList.toggle('on',k===i));
    $$('#progress i').forEach((b,k)=>b.classList.toggle('on',k<=i));
    window.__story={i,playing,static:STATIC};
  }
  function countUp(el) {
    if (!el || el.dataset.done) return;
    el.dataset.done='1';
    const to=Number(el.dataset.to), dec=Number(el.dataset.dec||0), suff=el.dataset.suffix||'';
    if (!Number.isFinite(to)) return;
    if (STATIC) { el.textContent=fmt(to,dec)+suff; return; }
    const t0=performance.now();
    const step=now=>{const p=Math.min(1,(now-t0)/DUR),e=1-Math.pow(1-p,3);el.textContent=fmt(dec?Number((to*e).toFixed(dec)):Math.round(to*e),dec)+suff;if(p<1)requestAnimationFrame(step);else el.textContent=fmt(to,dec)+suff;};
    requestAnimationFrame(step);
  }
  function show(n, user=false) {
    i=Math.max(0,Math.min(S.length-1,n));
    paint();
    scenes[i].querySelectorAll('.count').forEach(countUp);
    if (user) stop();
    else schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing || STATIC) return;
    timer=setTimeout(()=>{ if(!playing) return; if(i<S.length-1){i++;paint();scenes[i].querySelectorAll('.count').forEach(countUp);schedule();} else stop(); },AUTO);
  }
  function start() { playing=true; schedule(); }
  function stop() { playing=false; clearTimeout(timer); }

  function bind() {
    $('#prev').addEventListener('click',()=>show(i-1,true));
    $('#next').addEventListener('click',()=>show(i+1,true));
    addEventListener('keydown',e=>{
      if(['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(i+1,true);}
      if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(i-1,true);}
      if(e.key==='Home'){e.preventDefault();show(0,true);}
      if(e.key==='End'){e.preventDefault();show(S.length-1,true);}
    });
    addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>30){show(i+(e.deltaY>0?1:-1),true);}},{passive:true});
    let sy=0,down=false,swiped=false;
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;down=true;sy=e.clientY;stop();});
    stage.addEventListener('pointerup',e=>{if(!down)return;down=false;const d=e.clientY-sy;if(Math.abs(d)>45){swiped=true;show(i+(d<0?1:-1),true);}});
    stage.addEventListener('click',e=>{if(swiped){swiped=false;return;}if(e.target.closest('button,a'))return;if(e.clientX<innerWidth*.22)show(i-1,true);else show(i+1,true);});
    $('#story').addEventListener('pointermove',e=>{
      const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
      scenes[i]?.style.setProperty('--px',x.toFixed(3));
      scenes[i]?.style.setProperty('--py',y.toFixed(3));
    });
    $$('[data-switch]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();stop();b.classList.toggle('on');}));
    $$('[data-quiz]').forEach(qz=>{
      qz.querySelectorAll('.choice-btn').forEach(b=>b.addEventListener('click',e=>{
        e.stopPropagation();stop();
        qz.querySelectorAll('.choice-btn').forEach(x=>x.classList.remove('right','wrong'));
        const ok=b.dataset.option===S[i].answer;
        b.classList.add(ok?'right':'wrong');
        const a=qz.parentElement.querySelector('.answer');
        if(a)a.innerHTML=ok?`<b>${esc(S[i].answer)}.</b> ${esc(S[i].answerText||'')}`:`Почти. <b>${esc(S[i].answer)}.</b> ${esc(S[i].answerText||'')}`;
      }));
    });
    addEventListener('resize',()=>{});
  }

  fetch('scenes.json').then(r=>r.json()).then(data=>{
    S=data;
    stage.innerHTML=S.map(sceneHtml).join('');
    scenes=$$('.scene');
    progress.innerHTML=S.map(()=>'<i></i>').join('');
    bind();
    const startAt=q.get('scene');
    show(startAt!==null?Number(startAt):0,true);
    if(!STATIC && startAt===null) start();
    setTimeout(()=>{const c=$('.scene.on .count');if(c)countUp(c);},120);
  }).catch(err=>{console.error(err);stage.textContent='нужен HTTP-сервер';});
})();

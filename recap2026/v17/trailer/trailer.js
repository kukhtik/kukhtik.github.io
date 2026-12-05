(() => {
  'use strict';
  const q = new URLSearchParams(location.search);
  const STATIC = q.has('static') || q.has('scene');
  const $ = (s,r=document)=>r.querySelector(s);
  const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
  const story=$('#story'), stage=$('#stage'), progress=$('#progress');
  const fmt=n=>Number(n).toLocaleString('ru-RU').replace(/\u00a0/g,' ');
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MONTHS=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
  const AUTO=5600;
  let S=[],scenes=[],i=0,timer=null,playing=false;

  const head=(s,extra='')=>`<div class="copy"><span class="eyebrow">${esc(s.eyebrow||'')}</span><h2>${s.title||''}</h2>${s.note?`<p>${esc(s.note)}</p>`:''}${extra}</div>`;
  const cap=(s,left='')=>`<div class="caption"><span>${left||esc(s.eyebrow||'')}</span><b>2026</b></div>`;

  function cover(s){
    const imgs=['neuro.jpg','geo.jpg','shved.jpg','pena.jpg','cad.png','chat.jpg'];
    return `<div class="cover-collage">${imgs.map((x,k)=>`<i style="--i:${k};background-image:url('media/${x}')"></i>`).join('')}</div><div class="cover-world"></div><div class="cover-copy"><span class="eyebrow">2026 · итоги</span><h2>${s.title}</h2><div class="num" style="font-size:clamp(80px,15vw,220px);margin-top:18px">${s.value}</div><p>${esc(s.unit)}</p><p style="margin-top:18px">${esc(s.note)}</p></div><div class="cover-orbit"><div class="cover-ball"></div></div><div class="cover-ribbon">тридцать экранов · один год</div>`;
  }
  function calendar(s){
    const vals=[0,0,0,0,199,244,61,62,239,429,39,38];
    return `<div class="world-grid"></div><div class="cal">${vals.map((v,k)=>`<div class="cal-month ${v===0?'zero':''} ${v===199?'first':''}"><b>${v}</b><span>${MONTHS[k]}</span></div>`).join('')}</div><div class="cal-note"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div>${cap(s,'янв — дек · 1 311 Desktop')}`;
  }
  function tower(s){
    return `<div class="tower-grid"></div><div class="may-tower"><b>${esc(s.value)}</b></div><div class="tower-label"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title||'Май'}</h2><p>${esc(s.note)}</p></div>${cap(s,'первый настоящий месяц')}`;
  }
  function treemap(s){
    const spans=[[1,5,1,5],[5,7,1,3],[7,9,1,3],[5,7,3,5],[7,9,3,5],[1,3,5,7],[3,5,5,7],[5,7,5,7],[7,9,5,7],[1,2,7,9],[2,3,7,9],[3,4,7,9],[4,5,7,9],[5,9,7,9]];
    const items=s.items||[];
    return `<div class="tm-head"><h2>${s.title}</h2></div><div class="tm-side"><b>${items.length}</b>проектов</div><div class="tm-grid">${items.map((x,k)=>{const [c1,c2,r1,r2]=spans[k]||[1,2,1,2];return `<div class="tm-block ${k<3?'hot':''}" style="grid-column:${c1}/${c2};grid-row:${r1}/${r2}"><b>${x[2]} %</b><span>${esc(x[0])}</span></div>`}).join('')}</div>${cap(s,'площадь = коммиты')}`;
  }
  function towers(s){
    const items=s.items||[],max=Math.max(...items.map(x=>x[1]));
    return `<div class="tower-row">${items.map((x,k)=>`<div class="tower-col ${k<3?'hot':''}"><b>${x[1]}</b><i style="--h:${x[1]/max*100}%"></i><span>${esc(x[0])}</span></div>`).join('')}</div><div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div>${cap(s,'1 884 коммита · 14 проектов')}`;
  }
  function layers(s){
    return `<div class="layer-stack"><div class="layer-line"></div><div class="layer-line"></div><div class="layer-line"></div><div class="layer-line"></div><div class="layer-line"></div></div><div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title||'VETKA'}</h2><p>${esc(s.note)}</p><div class="mini"><b>${esc(s.value)}</b><span>коммитов</span></div></div><div class="layer-cut">−1,34 млн<br><small>одним коммитом</small></div>${cap(s,'VETKA_DWG · 4,43 млн строк')}`;
  }
  function github(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="repo-wall">${Array.from({length:59},(_,k)=>`<i class="${k<15?'pub':''} ${k<57?'new':''}" style="--i:${k}"></i>`).join('')}</div><div class="repo-legend"><span><i class="pub"></i> 15 public</span><span><i></i> 44 private</span><span>57 новых</span></div>${cap(s,'59 репозиториев')}`;
  }
  function crowd(s){
    const items=s.items||[],max=Math.max(...items.map(x=>x[1]));
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="crowd-field">${items.map((x,k)=>{const size=Math.max(38,Math.sqrt(x[1]/max)*150),a=k*2.399,r=6+(k%5)*5;return `<i class="${k<5?'hot':''}" style="--x:${50+Math.cos(a)*r}%;--y:${50+Math.sin(a)*r}%;--s:${size}px;--i:${k}"><b>${esc(x[0].slice(0,2))}</b><span>${fmt(x[1])}</span></i>`}).join('')}</div>${cap(s,'25 профилей · 2 135 сессий')}`;
  }
  function river(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title||'Весь контур'}</h2><p>${esc(s.note)}</p></div><div class="river-field">${Array.from({length:120},(_,k)=>`<i style="--i:${k};--x:${(k*37)%100}%;--y:${(k*61)%100}%;--s:${2+(k%4)}px"></i>`).join('')}</div><div class="river-num">${esc(s.value)}<span>сообщений</span></div>${cap(s,'2 135 сессий · 131 505 API')}`;
  }
  function profile(s){
    return `<div class="profile-ring"><div class="profile-core"><b>${esc(s.value)}</b><span>сообщений</span></div></div><div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title||'wnn'}</h2><p>${esc(s.note)}</p></div>${cap(s,'один профиль · 339 сессий')}`;
  }
  function gauge(s){
    const low=48,high=57,best=53;
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="gauge-wrap"><div class="gauge-arc"><i style="--l:${low/60*100}%;--r:${high/60*100}%"></i><b style="--b:${best/60*100}%">${best}</b></div><div class="gauge-scale"><span>48</span><span>53</span><span>57</span><em>млрд</em></div></div><div class="gauge-num">${esc(s.value)}<span>измерено</span></div>${cap(s,'14,3 недели')}`;
  }
  function cache(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title||'Кэш'}</h2><p>${esc(s.note)}</p></div><div class="cache-rings"><i class="c1"></i><i class="c2"></i><i class="c3"></i><b>93,3<small>%</small></b></div>${cap(s,'24,68 млрд из кэша')}`;
  }
  function pipes(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="pipe-set"><div class="pipe p1"><b>131 505</b><span>API</span></div><div class="pipe p2"><b>96 702</b><span>terminal</span></div><div class="pipe p3"><b>57,4 %</b><span>unique</span></div></div>${cap(s,'168 388 unique')}`;
  }
  function terminal(s){
    return `<div class="term"><div class="term-bar"><i></i><i></i><i></i><span>terminal · 2026</span></div><div class="term-body"><p><b>$</b> 96 702 вызова</p><p><b>&gt;</b> 57,4 % уникальных инструментов</p><p><b>&gt;</b> второй — execute_code</p><p class="cursor">_</p></div></div><div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div>${cap(s,'один инструмент')}`;
  }
  function archive(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="archive-grid">${Array.from({length:64},(_,k)=>`<i class="${k<11?'hot':''}" style="--i:${k}"></i>`).join('')}</div><div class="archive-legend"><span><i class="hot"></i> 11 476 медиа</span><span>один блок ≈ 1 000 файлов</span></div>${cap(s,'64 463 файла')}`;
  }
  function film(s){
    const imgs=s.images||['neuro.jpg','geo.jpg','shved.jpg','pena.jpg','cad.png','chat.jpg'];
    const n=imgs.length*3;
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="film-strip">${Array.from({length:n},(_,k)=>`<i style="--i:${k};background-image:url('media/${imgs[k%imgs.length]}')"></i>`).join('')}</div><div class="film-meta"><span>${esc(s.value)}</span><span>${s.value==='119'?'53,5 минуты':'11 476 медиа'}</span></div>${cap(s,'плёнка года')}`;
  }
  function ecg(s){
    const pts=[[0,68],[6,68],[10,68],[13,42],[15,76],[18,68],[25,68],[29,68],[32,18],[35,90],[38,68],[46,68],[49,68],[52,55],[55,68],[60,68],[64,68],[67,30],[70,82],[74,68],[82,68],[86,68],[90,48],[94,68],[100,68]];
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><svg class="ecg-line" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts.map(p=>p.join(',')).join(' ')}"/></svg><div class="ecg-labels"><span>сен · 80</span><span>окт · 42</span><span>ноя · 89</span></div><div class="ecg-num">211<span>за 71 день</span></div>${cap(s,'2,97 падения в день')}`;
  }
  function subway(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title||'Браузер'}</h2><p>${esc(s.note)}</p></div><svg class="subway-map" viewBox="0 0 100 70" preserveAspectRatio="none"><path d="M8 55 L26 55 L38 32 L58 32 L70 16 L92 16"/><path d="M26 55 L40 66 L62 66 L74 48 L92 48"/><circle cx="8" cy="55" r="1.8"/><circle cx="26" cy="55" r="1.8"/><circle cx="38" cy="32" r="1.8"/><circle cx="58" cy="32" r="2.6"/><circle cx="70" cy="16" r="1.8"/><circle cx="40" cy="66" r="1.8"/><circle cx="62" cy="66" r="1.8"/><circle cx="74" cy="48" r="1.8"/><circle cx="92" cy="48" r="1.8"/></svg><div class="subway-labels"><span>github</span><span>docs</span><span>4 330</span></div>${cap(s,'208 доменов')}`;
  }
  function camps(s){
    const items=s.items||[];
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="camp-field">${items.map((x,k)=>`<div class="camp c${k}" style="--s:${Math.max(80,Math.sqrt(x[1]/67085)*270)}px"><b>${esc(x[0])}</b><span>${x[2]} %</span></div>`).join('')}</div><div class="camp-foot"><span>121 485 вызовов в логах</span><span>131 505 API всего</span></div>${cap(s,'топ-2 — 78,2 %')}`;
  }
  function skills(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title||'Навыки'}</h2><p>${esc(s.note)}</p></div><div class="skill-wall">${Array.from({length:28},(_,k)=>`<i style="--i:${k}">${['git','python','css','svg','cad','llm','rag','ci','test','deploy','sql','http','ux','docs','video','audio','3d','api','cli','agent','prompt','eval','rag','web','ml','cad','ops','ui'][k]}</i>`).join('')}</div><div class="skill-num">${esc(s.value)}<span>навыков</span></div>${cap(s,'реестр года')}`;
  }
  function profiles(s){
    const items=s.items||[];
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="people-grid">${items.map((x,k)=>`<i class="${k<5?'hot':''}" style="--i:${k}">${esc(x[0].slice(0,2))}<b>${fmt(x[1])}</b></i>`).join('')}</div>${cap(s,'25 профилей · 2 135 сессий')}`;
  }
  function months(s){
    const vals=s.chart||[],max=Math.max(...vals);
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="month-bars">${vals.map((v,k)=>`<div class="mo ${v===0?'zero':''} ${k===9?'hot':''}"><b>${v}</b><i style="--h:${v?Math.max(3,v/max*100):2}%"></i><span>${MONTHS[k]}</span></div>`).join('')}</div><div class="months-num">1 311<span>Desktop-срез</span></div>${cap(s,'0 — 199 — 429')}`;
  }
  function storm(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="storm-field">${Array.from({length:16},(_,k)=>`<span style="--i:${k};--y:${(k*17)%100}%;--r:${k%3===0?'-6':k%3===1?'3':'0'}deg">${'сообщение '.repeat(3)}</span>`).join('')}</div><div class="storm-num">${esc(s.value)}<span>символов</span></div>${cap(s,'18 ноября')}`;
  }
  function quiz(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.question)}</p></div><div class="quiz-box"><div class="choices" data-quiz>${s.options.map(o=>`<button class="choice-btn" data-option="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="answer"></div></div>${cap(s,'проверка')}`;
  }
  function switches(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="switch-list">${s.switches.map(x=>`<button class="switch-row" data-switch="${esc(x)}"><i></i><span>${esc(x)}</span></button>`).join('')}</div>${cap(s,'решения на 2027')}`;
  }
  function range(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p></div><div class="range-big"><span>48</span><i></i><span>57</span><b>53</b></div><div class="range-cap"><span>низкий</span><span>лучшая оценка</span><span>высокий</span></div><div class="range-num">${esc(s.value||'26,59')}<span>млрд измерено</span></div>${cap(s,'14,3 недели')}`;
  }
  function future(s){
    return `<div class="copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title||'2027'}</h2><p>${esc(s.note)}</p></div><div class="future-road">${Array.from({length:8},(_,k)=>`<i style="--i:${k}"></i>`).join('')}</div><div class="future-year">2027</div>${cap(s,'следующий год')}`;
  }
  function final(s){
    const imgs=['neuro.jpg','geo.jpg','shved.jpg','pena.jpg','cad.png','chat.jpg'];
    return `<div class="final-mosaic">${Array.from({length:30},(_,k)=>`<i style="--i:${k};background-image:url('media/${imgs[k%imgs.length]}')"></i>`).join('')}</div><div class="final-copy"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2><p>${esc(s.note)}</p><a class="link" href="../site/">Открыть данные года ↗</a></div>${cap(s,'30 экранов')}`;
  }

  function sceneHtml(s,n){
    const body=({
      cover:()=>cover(s),calendar:()=>calendar(s),tower:()=>tower(s),treemap:()=>treemap(s),towers:()=>towers(s),
      layers:()=>layers(s),github:()=>github(s),crowd:()=>crowd(s),river:()=>river(s),profile:()=>profile(s),
      gauge:()=>gauge(s),cache:()=>cache(s),pipes:()=>pipes(s),terminal:()=>terminal(s),archive:()=>archive(s),
      film:()=>film(s),ecg:()=>ecg(s),subway:()=>subway(s),camps:()=>camps(s),skills:()=>skills(s),
      profiles:()=>profiles(s),months:()=>months(s),storm:()=>storm(s),quiz:()=>quiz(s),switches:()=>switches(s),
      range:()=>range(s),future:()=>future(s),final:()=>final(s)
    }[s.type]||(()=>`<div class="copy"><h2>${s.title||''}</h2><p>${esc(s.note||'')}</p></div>`))();
    const photo=s.image?`<div class="photo" style="background-image:url('media/${s.image}')"></div>`:'';
    return `<section class="scene ${s.type} motion-${['cut','wipe','zoom','flip','slide'][n%5]}" data-world="${s.world||'start'}" data-theme="${esc(s.theme||'ink')}">${photo}${body}</section>`;
  }

  function paint(){
    scenes.forEach((s,k)=>s.classList.toggle('on',k===i));
    $$('#progress i').forEach((b,k)=>b.classList.toggle('on',k<=i));
    window.__story={i,playing,static:STATIC};
  }
  function show(n,user=false){
    i=Math.max(0,Math.min(S.length-1,n));
    paint();
    if(user)stop();else schedule();
  }
  function schedule(){
    clearTimeout(timer);if(!playing||STATIC)return;
    timer=setTimeout(()=>{if(!playing)return;if(i<S.length-1){i++;paint();schedule();}else stop();},AUTO);
  }
  function start(){playing=true;schedule()}
  function stop(){playing=false;clearTimeout(timer)}

  function bind(){
    $('#prev').addEventListener('click',()=>show(i-1,true));
    $('#next').addEventListener('click',()=>show(i+1,true));
    addEventListener('keydown',e=>{
      if(['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(i+1,true);}
      if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(i-1,true);}
      if(e.key==='Home'){e.preventDefault();show(0,true);}
      if(e.key==='End'){e.preventDefault();show(S.length-1,true);}
    });
    addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>30)show(i+(e.deltaY>0?1:-1),true)},{passive:true});
    addEventListener('pointermove',e=>{const s=scenes[i];if(!s)return;s.style.setProperty('--px',((e.clientX/innerWidth)-.5).toFixed(3));s.style.setProperty('--py',((e.clientY/innerHeight)-.5).toFixed(3));},{passive:true});
    let sy=0,down=false,swiped=false;
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;down=true;sy=e.clientY;stop()});
    stage.addEventListener('pointerup',e=>{if(!down)return;down=false;const d=e.clientY-sy;if(Math.abs(d)>45){swiped=true;show(i+(d<0?1:-1),true)}});
    stage.addEventListener('click',e=>{if(swiped){swiped=false;return}if(e.target.closest('button,a'))return;if(e.clientX<innerWidth*.2)show(i-1,true);else show(i+1,true)});
    let dx0=0, drag=false;
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;dx0=e.clientX;drag=true;});
    stage.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-dx0;if(Math.abs(d)>72){swiped=true;show(i+(d<0?1:-1),true);drag=false;}});
    stage.addEventListener('pointerup',()=>{drag=false;});
    $$('[data-switch]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();stop();b.classList.toggle('on')}));
    $$('[data-quiz]').forEach(qz=>{
      qz.querySelectorAll('.choice-btn').forEach(b=>b.addEventListener('click',e=>{
        e.stopPropagation();stop();
        qz.querySelectorAll('.choice-btn').forEach(x=>x.classList.remove('right','wrong'));
        const ok=b.dataset.option===S[i].answer;b.classList.add(ok?'right':'wrong');
        const a=qz.parentElement.querySelector('.answer');
        if(a)a.innerHTML=ok?`<b>${esc(S[i].answer)}.</b> ${esc(S[i].answerText||'')}`:`Почти. <b>${esc(S[i].answer)}.</b> ${esc(S[i].answerText||'')}`;
      }));
    });
  }

  // living atmosphere: dust and a light that follows the pointer
  function ambient(){
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c=document.createElement('canvas');c.id='ambient';c.setAttribute('aria-hidden','true');story.prepend(c);
    const light=document.createElement('div');light.id='light';light.setAttribute('aria-hidden','true');story.append(light);
    const ctx=c.getContext('2d');let w=0,h=0,dpr=1,ps=[];
    function size(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*dpr;c.height=h*dpr;c.style.width=w+'px';c.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);ps=Array.from({length:44},(_,k)=>({x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*1.8,v:.08+Math.random()*.22,a:.1+Math.random()*.35,s:k%3}))}
    function tick(t){ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='screen';for(const p of ps){p.y-=p.v;if(p.y<-10){p.y=h+10;p.x=Math.random()*w}const col=p.s===0?'217,255,63':p.s===1?'255,94,168':'255,255,255';ctx.fillStyle=`rgba(${col},${p.a})`;ctx.beginPath();ctx.arc(p.x+Math.sin((t/4000)+p.x)*8,p.y,p.r,0,7);ctx.fill()}requestAnimationFrame(tick)}
    addEventListener('resize',size);size();requestAnimationFrame(tick);
    addEventListener('pointermove',e=>{light.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`},{passive:true});
  }
  ambient();

  fetch('scenes.json').then(r=>r.json()).then(data=>{
    S=data;stage.innerHTML=S.map(sceneHtml).join('');scenes=$$('.scene');
    progress.innerHTML=S.map(()=>'<i></i>').join('');
    bind();
    const startAt=q.get('scene');show(startAt!==null?Number(startAt):0,true);
    if(!STATIC&&startAt===null)start();
  }).catch(e=>{console.error(e);stage.textContent='нужен HTTP-сервер'});
})();

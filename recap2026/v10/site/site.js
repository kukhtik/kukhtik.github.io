(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const STATIC = params.has('static') || params.has('shot');
  if (STATIC) document.documentElement.classList.add('static');
  if (params.has('motion')) document.documentElement.classList.add('force-motion');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const story = $('#story');
  const rail = $('#rail');
  const chapter = $('#chapter');
  const chapterName = $('#chapter-name');
  const fmt = (n, dec) => Number(n).toLocaleString('ru-RU', dec ? {minimumFractionDigits:dec, maximumFractionDigits:dec} : undefined).replace(/\u00a0/g, ' ');

  const S = [
    {theme:'ink',type:'cover',chapter:'год',eyebrow:'2026 · итоги',title:'Год<br><em>в цифрах</em>',value:'2026',unit:'тридцать экранов',note:'Машина, агенты, репозитории и привычки. Один год, собранный из следов.',art:'orb',stats:[['1 884','коммита'],['59','репозиториев'],['341 634','сообщения']]},
    {theme:'cobalt',type:'number',variant:'split',chapter:'тишина',eyebrow:'01 · январь — апрель',value:'0',unit:'коммитов до мая',note:'Машина включалась, но работы ещё не было. 29 файлов и 7 установок за четыре месяца.',art:'ring',stats:[['29','файлов'],['7','установок'],['4','месяца']]},
    {theme:'acid',type:'number',variant:'full',chapter:'старт',eyebrow:'02 · май',value:'199',unit:'коммитов в мае',note:'Первый настоящий месяц. Visual Studio, Python, JDK — и 1 059 новых файлов.',art:'orb',stats:[['113','установок'],['1 059','файлов'],['72 %','месяца']]},
    {theme:'coral',type:'list',chapter:'проекты',eyebrow:'03 · 14 проектов',art:'stack',title:'Год<br><em>проектов</em>',note:'Четырнадцать репозиториев. Один забрал почти весь объём.',rows:[['VETKA_DWG','508','77,8 % строк'],['NPT','446','CAD / Python'],['engineer','396','13 репозиториев']],stats:[['14','проектов'],['1 884','коммита'],['13,9 ГБ','код']]},
    {theme:'ink',type:'number wide',variant:'offset',chapter:'коммиты',eyebrow:'04 · весь год',value:'1 884',unit:'коммита',note:'В 14 репозиториях. 1 311 видны по календарю; остальные — в старой части архива.',stats:[['1 900–2 000','оценка'],['14','репозиториев'],['1 311','в календаре']]},
    {theme:'cobalt',type:'number',variant:'left',chapter:'VETKA',eyebrow:'05 · главный проект',value:'508',unit:'коммитов в VETKA',note:'77,8 % всех добавленных строк года. Один проект — почти весь след.',art:'ring',stats:[['+4,43 млн','строк'],['3,1 ГБ','репозиторий'],['7a73ffdd','пик']]},
    {theme:'mint',type:'split',chapter:'GitHub',eyebrow:'06 · 59 репозиториев',title:'GitHub<br><em>2026</em>',quote:'15 публичных.<br>44 приватных.<br>57 новых за год.',cite:'репозитории · GitHub',stats:[['59','всего'],['15','public'],['44','private']]},
    {theme:'violet',type:'list',chapter:'профили',eyebrow:'07 · 25 профилей',title:'Двадцать пять<br><em>операторов</em>',note:'Не один агент, а целый контур: 2 135 сессий и разные роли.',rows:[['wnn','57 272','сообщений'],['research','53 170','сообщений'],['cad','35 469','сообщений']],stats:[['25','профилей'],['2 135','сессий'],['329 982','сообщения']]},
    {theme:'pink',type:'number wide',variant:'full',chapter:'сообщения',eyebrow:'08 · весь контур',value:'341 634',unit:'сообщения',note:'329 982 текущих и 11 652 легаси. Не «активность» — живой след разговоров.',stats:[['329 982','сейчас'],['11 652','легаси'],['25','профилей']]},
    {theme:'coral',type:'number',variant:'right',chapter:'WNN',eyebrow:'09 · главный профиль',value:'57 272',unit:'сообщений в wnn',note:'339 сессий. Больше всех говорит с машиной — и получает ответы.',art:'orb',stats:[['339','сессий'],['436,2 млн','входа'],['3,49 млрд','кэша']]},
    {theme:'cream',type:'number',variant:'offset',chapter:'токены',eyebrow:'10 · измерено',value:'26,59',unit:'млрд токенов',note:'14,3 недели наблюдения. Оценка полного года — около 53 млрд.',art:'orb',stats:[['1,86 млрд','в неделю'],['47,8–56,9','сценарии'],['≈53','оценка']]},
    {theme:'cobalt',type:'number',variant:'split',chapter:'кэш',eyebrow:'11 · чтение',value:'93,3',unit:'% из кэша',note:'24,68 млрд токенов пришли из кэша. Это не экономия — это способ думать быстрее.',suffix:' %',art:'donut',stats:[['24,68 млрд','кэш'],['1,77 млрд','вход'],['126,7 млн','выход']]},
    {theme:'acid',type:'number wide',variant:'full',chapter:'API',eyebrow:'12 · вызовы',value:'131 505',unit:'API-вызовов',note:'Каждый вызов — маленький шаг. 96 702 из них — terminal.',stats:[['96 702','terminal'],['24 896','execute'],['14 232','patch']]},
    {theme:'mint',type:'number',variant:'right',chapter:'tools',eyebrow:'13 · инструменты',value:'96 702',unit:'terminal-вызовов',note:'57,4 % всех вызовов инструментов. Терминал — главный орган чувств агента.',art:'ring',stats:[['24 896','execute'],['14 232','patch'],['12 836','read']]},
    {theme:'mint',type:'number wide',variant:'offset',chapter:'файлы',eyebrow:'14 · два корня',art:'grid',value:'64 463',unit:'файла',note:'49 501 в C:/work, 14 962 в Desktop и Downloads. Полный диск — 71–77 тысяч.',stats:[['49 501','C:/work'],['14 962','Desktop+DL'],['2 851','в декабре']]},
    {theme:'violet',type:'number',variant:'gallery',chapter:'медиа',eyebrow:'14 · картинки и видео',value:'11 476',unit:'медиафайлов',note:'Скриншоты, видео, ассеты. Год оставил после себя не только код.',art:'tape',stats:[['119','видео'],['53,5 мин','длина'],['2,45 ГБ','видео']]},
    {theme:'red',type:'number',variant:'split',chapter:'диск',eyebrow:'15 · C:',value:'8,07',unit:'ГБ свободно',note:'3,4 % из 237,87 ГБ. Место закончилось раньше, чем год.',suffix:' ГБ',art:'ring',stats:[['3,4 %','свободно'],['3','лунки'],['8,07','ГБ']]},
    {theme:'ink',type:'number wide',variant:'full',chapter:'падения',eyebrow:'16 · 71 день',value:'211',unit:'падений',note:'Сентябрь — 80. Октябрь — 42. Ноябрь — 89. Машина держалась.',stats:[['80','сентябрь'],['42','октябрь'],['89','ноябрь']]},
    {theme:'cobalt',type:'list',chapter:'браузер',eyebrow:'17 · 4 330 визитов',title:'Браузер<br><em>как привычка</em>',note:'208 доменов за восемь месяцев. Не работа — маршрут.',rows:[['github.com','1 567','URL'],['docs','208','доменов'],['4 330','визитов','всего']],stats:[['4 330','визитов'],['208','доменов'],['8','месяцев']]},
    {theme:'violet',type:'list',chapter:'модели',eyebrow:'18 · 15 моделей',art:'constellation',title:'Кто<br><em>думал</em>',note:'DeepSeek — 57,8 % вызовов. MiniMax и Beam делят остальное.',rows:[['DeepSeek','67 085','57,8 %'],['MiniMax','27 905','24,0 %'],['Beam','11 699','10,1 %']],stats:[['15','моделей'],['131 505','вызовов'],['57,8 %','DeepSeek']]},
    {theme:'pink',type:'number wide',variant:'offset',chapter:'навыки',eyebrow:'19 · 708 навыков',value:'708',unit:'навыков',note:'61 общий и 647 копий. 311 разных имён — библиотека росла быстрее, чем чистилась.',stats:[['61','общих'],['647','копий'],['311','имён']]},
    {theme:'mint',type:'number',variant:'right',chapter:'harness',eyebrow:'20 · 33 профиля',value:'33',unit:'профиля',note:'31 Telegram-маршрут. 708 навыков. И ноль cron-задач.',art:'ring',stats:[['31','Telegram'],['708','навыков'],['0','cron']]},
    {theme:'acid',type:'chart',chapter:'месяцы',eyebrow:'21 · календарь',title:'Год<br><em>по месяцам</em>',note:'Май включил год. Октябрь стал самым громким.',chart:[0,0,0,0,199,244,61,62,239,429,39,38],stats:[['429','октябрь'],['244','июнь'],['0','янв–апр']]},
    {theme:'coral',type:'number',variant:'gallery',chapter:'видео',eyebrow:'22 · 119 файлов',value:'119',unit:'видео',note:'89 вертикальных. 53,5 минуты. 2,45 ГБ памяти о годе.',art:'orb',stats:[['89','вертикальных'],['53,5','минуты'],['2,45 ГБ','диск']]},
    {theme:'ink',type:'number wide',variant:'quote',chapter:'одно сообщение',eyebrow:'23 · самое длинное',value:'140 203',unit:'символа',note:'Один разговор 18 ноября. 1 014 сообщений в сессии — рекорд года.',stats:[['1 865','сообщений'],['1 014','в сессии'],['18.11','дата']]},
    {theme:'acid',type:'quiz',chapter:'проверка',eyebrow:'24 · вопрос',title:'Какой месяц был<br><em>самым громким?</em>',question:'429 коммитов — это рекорд года. Выбери месяц.',options:['Май','Сентябрь','Октябрь'],answer:'Октябрь',answerText:'429 коммитов. VETKA, NPT и агентский контур сошлись в одной точке.'},
    {theme:'ink',type:'switches',chapter:'решения',eyebrow:'25 · три переключателя',title:'Что делаем<br><em>в 2027?</em>',note:'Выбери решения. Они попадут в финальную карточку.',switches:['Освободить C:','Разгрузить VETKA','Включить автоматизацию']},
    {theme:'coral',type:'split',chapter:'оценка',eyebrow:'26 · диапазон',title:'Не точное<br><em>число</em>',quote:'26,59 млрд<br>измерено.<br>≈53 млрд — оценка.',cite:'токены · 14,3 недели',stats:[['26,59','измерено'],['53','оценка'],['28,4','недели контура']]},
    {theme:'cobalt',type:'number wide',variant:'timeline',chapter:'2027',eyebrow:'27 · дальше',value:'2027',unit:'следующий год',note:'C: — 8,07 ГБ. VETKA — 77,8 % строк. Автоматизация — 0 cron. Три решения уже видны.',stats:[['C:','8,07 ГБ'],['VETKA','77,8 %'],['cron','0']]},
    {theme:'ink',type:'final',chapter:'финал',eyebrow:'28 · конец',title:'Год<br><em>собран.</em>',note:'30 экранов. 1 884 коммита. 341 634 сообщения. Один год, который можно листать.',art:'orb',stats:[['30','экранов'],['1 884','коммита'],['341 634','сообщения']]}
  ];

  const MONTHS = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];

  function art(kind) {
    if (!kind) return '';
    if (kind === 'orb') return '<div class="art"><div class="orb" aria-hidden="true"></div></div>';
    if (kind === 'ring') return '<div class="art"><div class="ring" aria-hidden="true"><i></i></div></div>';
    if (kind === 'donut') return '<div class="art"><div class="donut-art" aria-hidden="true"><span>93,3<i>%</i></span></div></div>';
    if (kind === 'grid') return '<div class="art"><div class="grid-art" aria-hidden="true">' + Array.from({length:96},(_,i)=>`<i class="${i%11===0?'hot':''}"></i>`).join('') + '</div></div>';
    if (kind === 'constellation') return '<div class="art"><div class="constellation-art" aria-hidden="true">' + Array.from({length:15},(_,i)=>`<i style="--a:${i*24}deg;--r:${30+(i%4)*7}%"></i>`).join('') + '<b>15</b></div></div>';
    if (kind === 'tape') return '<div class="art"><div class="tape-art" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>';
    if (kind === 'stack') return '<div class="art"><div class="stack-art" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>';
    if (kind === 'wave') return '<div class="art"><div class="wave-art" aria-hidden="true">' + Array.from({length:20},(_,i)=>`<i style="--h:${18+(i*17)%67}%"></i>`).join('') + '</div></div>';
    return '';
  }
  function statHtml(stats) {
    if (!stats) return '';
    return `<div class="stats">${stats.map(([b,s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`;
  }
  function meta(s, i) {
    return `<div class="scene-meta"><span>${String(i+1).padStart(2,'0')} / 30</span><span>${s.chapter} · 2026</span></div>`;
  }
  function counter(value, suffix = '') {
    if (String(value) === '2026' || String(value) === '2027') return String(value);
    const raw = String(value).replace(/\s/g, '').replace(',', '.');
    if (!/^\d+(\.\d+)?$/.test(raw)) return value;
    return `<span class="count" data-to="${raw}" data-dec="${raw.includes('.') ? 1 : 0}" data-suffix="${suffix}">${value}${suffix}</span>`;
  }
  function sceneHtml(s, i) {
    const aura = '<div class="aura" aria-hidden="true"><i></i><i></i></div>';
    const id = `s${String(i+1).padStart(2,'0')}`;
    const type = s.type;
    let inner = '';
    if (type === 'cover') {
      inner = `<div class="inner"><div class="copy"><span class="eyebrow reveal">${s.eyebrow}</span><h2 class="cover-title reveal d1">${s.title}</h2><h2 class="huge reveal d1">${counter(s.value)}</h2><div class="unit reveal d2">${s.unit}</div><p class="note reveal d3">${s.note}</p><div class="scroll-cue reveal d4">первый экран</div></div>${art(s.art)}<div class="stats reveal d3">${s.stats.map(([b,x])=>`<div><b>${b}</b><span>${x}</span></div>`).join('')}</div></div>`;
    } else if (type === 'number' || type === 'number wide') {
      const cls = (type.includes('wide') ? 'number wide' : 'number') + (s.variant ? ' ' + s.variant : '');
      inner = `<div class="inner"><div class="copy"><span class="eyebrow reveal">${s.eyebrow}</span><h2 class="huge reveal d1">${counter(s.value, s.suffix || '')}</h2><div class="unit reveal d2">${s.unit}</div><p class="note reveal d3">${s.note}</p></div>${art(s.art)}${statHtml(s.stats)}</div>`;
      return `<section class="scene ${cls}" data-theme="${s.theme}" id="${id}">${meta(s,i)}${aura}${inner}</section>`;
    } else if (type === 'list') {
      inner = `<div class="inner"><div class="copy"><span class="eyebrow reveal">${s.eyebrow}</span><h2 class="title reveal d1">${s.title}</h2><p class="note reveal d2">${s.note}</p></div>${art(s.art)}<div class="reveal d2"><div class="list-rows">${s.rows.map(([name,val,sub])=>`<div class="list-row"><span class="ln">${name === 'DeepSeek' || name === 'wnn' ? '01' : '—'}</span><span class="lname">${name}<em>${sub}</em></span><span class="lval">${val}</span></div>`).join('')}</div>${statHtml(s.stats)}</div></div>`;
    } else if (type === 'chart') {
      const max = Math.max(...s.chart);
      inner = `<div class="inner"><div class="copy"><span class="eyebrow reveal">${s.eyebrow}</span><h2 class="title reveal d1">${s.title}</h2><p class="note reveal d2">${s.note}</p>${statHtml(s.stats)}</div><div class="reveal d2"><div class="bars">${s.chart.map((v,i)=>`<div class="bar" style="--h:${v ? Math.max(4, v/max*100) : 3}%;--i:${i}"><b>${v || ''}</b><i></i><span>${MONTHS[i]}</span></div>`).join('')}</div></div></div>`;
    } else if (type === 'split') {
      inner = `<div class="inner"><div class="copy"><span class="eyebrow reveal">${s.eyebrow}</span><h2 class="title reveal d1">${s.title}</h2>${statHtml(s.stats)}</div><div class="quote reveal d2">${s.quote}<span>${s.cite}</span></div></div>`;
    } else if (type === 'quiz') {
      inner = `<div class="inner"><span class="eyebrow reveal">${s.eyebrow}</span><h2 class="title reveal d1">${s.title}</h2><p class="note reveal d2">${s.question}</p><div class="choices reveal d2" data-quiz>${s.options.map(o=>`<button class="choice-btn" type="button" data-option="${o}">${o}</button>`).join('')}</div><div class="answer reveal d3" aria-live="polite"></div></div>`;
    } else if (type === 'switches') {
      inner = `<div class="inner"><div class="copy"><span class="eyebrow reveal">${s.eyebrow}</span><h2 class="title reveal d1">${s.title}</h2><p class="note reveal d2">${s.note}</p></div><div class="switch-list reveal d2">${s.switches.map(t=>`<button class="switch-row" type="button" data-switch="${t}"><i></i><b>${t}</b></button>`).join('')}</div></div>`;
    } else if (type === 'final') {
      inner = `<div class="inner"><div class="copy"><span class="eyebrow reveal">${s.eyebrow}</span><h2 class="title reveal d1">${s.title}</h2><p class="note reveal d2">${s.note}</p><div class="share reveal d3"><button class="share-btn" type="button" id="share">Поделиться итогом</button><span class="share-note" id="share-note">30 экранов · 2026</span></div>${statHtml(s.stats)}</div>${art(s.art)}</div>`;
    }
    return `<section class="scene ${type}" data-theme="${s.theme}" id="${id}">${meta(s,i)}${aura}${inner}</section>`;
  }

  story.innerHTML = S.map(sceneHtml).join('');
  rail.innerHTML = S.map((s,i)=>`<button type="button" data-go="${i}" aria-label="Экран ${i+1}: ${s.chapter}"><b>${String(i+1).padStart(2,'0')}</b></button>`).join('');

  function countUp(el) {
    if (!el || el.dataset.done) return;
    el.dataset.done = '1';
    const to = Number(el.dataset.to);
    const dec = Number(el.dataset.dec || 0);
    const suffix = el.dataset.suffix || '';
    if (!Number.isFinite(to)) return;
    if (STATIC && !params.has('motion')) { el.textContent = fmt(to, dec) + suffix; return; }
    const t0 = performance.now(), dur = 900;
    const from = 0;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      const v = from + (to - from) * e;
      el.textContent = fmt(dec ? Number(v.toFixed(dec)) : Math.round(v), dec) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(dec ? to : Math.round(to), dec) + suffix;
    };
    requestAnimationFrame(tick);
  }

  function setActive(i) {
    const scenes = $$('.scene');
    scenes.forEach((s, j) => s.classList.toggle('active', j === i));
    $$('.rail button').forEach((b, j) => b.classList.toggle('on', j === i));
    chapter.textContent = `${String(i+1).padStart(2,'0')} / 30`;
    chapterName.textContent = S[i].chapter;
    $$('.scene')[i].querySelectorAll('.count').forEach(countUp);
    document.body.dataset.theme = S[i].theme;
    window.__year = {i, static: STATIC, scene: S[i].type};
  }

  let active = 0;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && e.intersectionRatio > .55) {
        const i = $$('.scene').indexOf(e.target);
        if (i >= 0 && i !== active) { active = i; setActive(i); }
      }
    });
  }, {threshold:[.55,.7]});
  $$('.scene').forEach(s => io.observe(s));
  setActive(0);

  $$('.rail button').forEach(b => b.addEventListener('click', () => {
    $$('.scene')[Number(b.dataset.go)].scrollIntoView({behavior: STATIC ? 'auto' : 'smooth'});
  }));

  function initQuiz() {
    const q = $('[data-quiz]'); if (!q) return;
    const answer = q.closest('.scene').querySelector('.answer');
    q.querySelectorAll('.choice-btn').forEach(b => b.addEventListener('click', () => {
      const ok = b.dataset.option === S[25].answer;
      q.querySelectorAll('.choice-btn').forEach(x => { x.classList.remove('right','wrong'); });
      b.classList.add(ok ? 'right' : 'wrong');
      if (ok) answer.innerHTML = `<b>${S.find(x => x.type === 'quiz').answer}.</b> ${S.find(x => x.type === 'quiz').answerText}`;
      else answer.innerHTML = `Почти. Рекорд — <b>${S.find(x => x.type === 'quiz').answer}</b>. ${S.find(x => x.type === 'quiz').answerText}`;
    }));
  }
  initQuiz();

  const chosen = new Set();
  $$('[data-switch]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.switch;
    if (chosen.has(k)) chosen.delete(k); else chosen.add(k);
    b.classList.toggle('on', chosen.has(k));
    const note = $('#share-note');
    if (note) note.textContent = chosen.size ? [...chosen].join(' · ') : '30 экранов · 2026';
  }));

  const share = $('#share');
  if (share) share.addEventListener('click', async () => {
    const text = chosen.size ? `2026: ${[...chosen].join(' · ')}` : '2026 — год в цифрах';
    try {
      if (navigator.share) await navigator.share({title:'2026 — год в цифрах', text, url: location.href});
      else { await navigator.clipboard.writeText(text + ' ' + location.href); $('#share-note').textContent = 'ссылка скопирована'; }
    } catch { $('#share-note').textContent = 'ссылка: ' + location.href; }
  });

  function go(delta) {
    const next = Math.max(0, Math.min(S.length - 1, active + delta));
    if (next !== active) $$('.scene')[next].scrollIntoView({behavior: STATIC ? 'auto' : 'smooth'});
  }
  addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
    if (e.key === 'Home') { e.preventDefault(); $$('.scene')[0].scrollIntoView({behavior:'auto'}); }
    if (e.key === 'End') { e.preventDefault(); $$('.scene')[S.length-1].scrollIntoView({behavior:'auto'}); }
  });
  let lastY = 0;
  addEventListener('scroll', () => { if (scrollY > 30) $('#scroll-hint').style.opacity = '0'; }, {passive:true});
  const shot = Number(params.get('shot'));
  if (Number.isFinite(shot) && shot > 0) {
    requestAnimationFrame(() => $$('.scene')[Math.min(S.length-1, shot-1)]?.scrollIntoView({behavior:'auto'}));
  }
})();

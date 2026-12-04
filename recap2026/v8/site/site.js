(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => Number(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
  const MONTHS = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
  const ROOMS = ['chronicle','works','objects','body','models','year','agent','next'];
  let data = null;
  let active = 'chronicle';
  let monthIdx = 9;
  let projectIdx = 0;
  let objectIdx = 0;
  let modelIdx = 0;
  let profileIdx = 0;

  function show(id, updateHash = true) {
    if (!ROOMS.includes(id)) id = 'chronicle';
    const current = $('.room.on');
    const next = document.getElementById('room-' + id);
    if (!next) return;
    if (current && current !== next) {
      current.hidden = true;
      current.classList.remove('on');
      current.setAttribute('aria-hidden', 'true');
    }
    next.hidden = false;
    next.classList.add('on');
    next.removeAttribute('aria-hidden');
    active = id;
    $$('.reel').forEach(b => b.classList.toggle('on', b.dataset.room === id));
    if (updateHash) history.replaceState(null, '', '#' + id);
    window.__archive = {room: id};
  }

  function bind() {
    $$('.reel').forEach(b => b.addEventListener('click', () => show(b.dataset.room)));
    addEventListener('hashchange', () => show(location.hash.slice(1) || 'chronicle', false));
    show(location.hash.slice(1) || 'chronicle', false);
  }

  function renderMonths() {
    const max = Math.max(1, ...Object.values(data.commits_by_month).map(Number));
    const wrap = $('#months');
    wrap.innerHTML = MONTHS.map((m, i) => {
      const key = String(i + 1).padStart(2, '0');
      const v = Number(data.commits_by_month[key]) || 0;
      return `<button class="month${i === monthIdx ? ' on' : ''}" data-month="${i}">
        <span class="m-name">${String(i + 1).padStart(2, '0')} ${m}</span>
        <span class="m-track" style="--w:${v ? Math.max(2, v / max * 100) : 1}%"></span>
        <span class="m-val">${fmt(v)}</span></button>`;
    }).join('');
    $$('.month').forEach(b => b.addEventListener('click', () => setMonth(Number(b.dataset.month))));
  }

  function setMonth(i) {
    monthIdx = i;
    $$('.month').forEach(b => b.classList.toggle('on', Number(b.dataset.month) === i));
    const v = Number(data.commits_by_month[String(i + 1).padStart(2, '0')]) || 0;
    const notes = {
      4: 'Май: 199 коммитов, 113 установок, 1 059 файлов. Год включился.',
      9: 'Октябрь: 429 коммитов — самый громкий месяц.',
      8: 'Сентябрь: 239 коммитов, 80 падений. Машина работала на пределе.'
    };
    $('#ch-note').textContent = notes[i] || `${MONTHS[i]}: ${fmt(v)} коммитов.`;
  }

  function renderProjects() {
    const wrap = $('#projects');
    wrap.innerHTML = data.projects.map((p, i) => `<button class="project${i === projectIdx ? ' on' : ''}" data-project="${i}">
      <span class="pn"><span>${String(i + 1).padStart(2, '0')}</span><b>${p.commits}</b></span>
      <h3>${p.name.replaceAll('_', ' ')}</h3>
      <i>${p.first?.slice(0, 7) || '—'}</i></button>`).join('');
    $$('.project').forEach(b => b.addEventListener('click', () => setProject(Number(b.dataset.project))));
  }

  function setProject(i) {
    projectIdx = i;
    const p = data.projects[i];
    if (!p) return;
    $$('.project').forEach(b => b.classList.toggle('on', Number(b.dataset.project) === i));
    $('#project-index').textContent = `${String(i + 1).padStart(2, '0')} / ${data.projects.length}`;
    $('#project-name').textContent = p.name.replaceAll('_', ' ');
    $('#project-note').textContent = p.description || '';
    $('#project-commits').textContent = fmt(p.commits);
    $('#project-lines').textContent = `+${(p.lines_added / 1e6).toFixed(1).replace('.', ',')} млн`;
    $('#project-size').textContent = `${(p.size_mb / 1024).toFixed(1).replace('.', ',')} ГБ`;
  }

  function renderObjects() {
    $('#cans').innerHTML = data.museum.map((o, i) => `<button class="can${i === objectIdx ? ' on' : ''}" data-object="${i}" aria-label="${o.title}">${o.n}</button>`).join('');
    $$('.can').forEach(b => b.addEventListener('click', () => setObject(Number(b.dataset.object))));
    setObject(0);
  }

  function setObject(i) {
    objectIdx = i;
    const o = data.museum[i];
    if (!o) return;
    $$('.can').forEach(b => b.classList.toggle('on', Number(b.dataset.object) === i));
    $('#object-index').textContent = `объект ${o.n} / 06`;
    $('#object-num').textContent = o.n;
    $('#object-title').textContent = o.title;
    $('#object-text').textContent = o.text;
    $('#object-value').textContent = o.value;
    $('#object-unit').textContent = o.unit;
  }

  function renderBody() {
    const holes = $('#holes');
    const free = new Set([4, 48, 93]);
    const hot = new Set([2, 33, 71, 96]);
    holes.innerHTML = Array.from({length: 100}, (_, i) =>
      `<i class="${free.has(i) ? 'free' : hot.has(i) ? 'hot' : ''}"></i>`).join('');
    $('#disk-free').textContent = `${String(data.disk.free).replace('.', ',')} ГБ`;
    $('#disk-pct').textContent = `${String(data.disk.pct).replace('.', ',')} %`;
    $('#crash-total').textContent = fmt(data.crashes.total);
  }

  function renderModels() {
    const max = Math.max(...data.models.map(m => m.calls));
    $('#model-list').innerHTML = data.models.map((m, i) => `<button class="model-row${i === modelIdx ? ' on' : ''}" data-model="${i}">
      <span>${m.name}</span><b>${fmt(m.calls)}</b><i style="--w:${m.share}%"></i></button>`).join('');
    $$('.model-row').forEach(b => b.addEventListener('click', () => setModel(Number(b.dataset.model))));
    setModel(0);
  }

  function setModel(i) {
    modelIdx = i;
    const m = data.models[i];
    if (!m) return;
    $$('.model-row').forEach(b => b.classList.toggle('on', Number(b.dataset.model) === i));
    $('#lens-core b').textContent = m.name;
    $('#lens-calls').textContent = fmt(m.calls);
  }

  function renderYear() {
    const max = Math.max(1, ...Object.values(data.commits_by_month).map(Number));
    $('#year-rows').innerHTML = MONTHS.map((m, i) => {
      const v = Number(data.commits_by_month[String(i + 1).padStart(2, '0')]) || 0;
      return `<div class="year-row"><span class="yr">${String(i + 1).padStart(2, '0')} ${m}</span><span class="yb" style="--w:${v ? Math.max(2, v / max * 100) : 1}%"></span><b>${fmt(v)}</b></div>`;
    }).join('');
  }

  function renderProfiles() {
    $('#profiles').innerHTML = data.profiles.map((p, i) => `<button class="profile${i === profileIdx ? ' on' : ''}" data-profile="${i}"><span>${p.name}</span><b>${fmt(p.messages)}</b></button>`).join('');
    $$('.profile').forEach(b => b.addEventListener('click', () => setProfile(Number(b.dataset.profile))));
    setProfile(0);
  }

  function setProfile(i) {
    profileIdx = i;
    const p = data.profiles[i];
    if (!p) return;
    $$('.profile').forEach(b => b.classList.toggle('on', Number(b.dataset.profile) === i));
    $('#agent-index').textContent = `${String(i + 1).padStart(2, '0')} / ${data.profiles.length}`;
    $('#agent-initial').textContent = (p.name[0] || '?').toUpperCase();
    $('#agent-name').textContent = p.name;
    $('#agent-role').textContent = p.role || '—';
    $('#agent-messages').textContent = fmt(p.messages);
    $('#agent-sessions').textContent = fmt(p.sessions);
    $('#agent-model').textContent = (p.top_model || '—').replace('deepseek-v4.1-flash', 'deepseek');
  }

  fetch('../data.json').then(r => r.json()).then(d => {
    data = d;
    renderMonths(); setMonth(9);
    renderProjects(); setProject(0);
    renderObjects();
    renderBody();
    renderModels();
    renderYear();
    renderProfiles();
    bind();
    window.__archive = {room: active};
  }).catch(() => {
    $('#ch-note').textContent = 'Данные недоступны: нужен HTTP-сервер.';
    bind();
  });
})();

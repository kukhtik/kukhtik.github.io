(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const calm = params.has('calm') || params.has('static');
  if (calm) document.documentElement.classList.add('calm');
  const $ = (s, r=document) => r.querySelector(s);
  const fmt = n => Number(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
  const mon = n => n >= 1e9 ? (n/1e9).toFixed(2).replace('.', ',') + ' млрд' : (n/1e6).toFixed(1).replace('.', ',') + ' млн';
  const MONTHS = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
  let data = null;
  let view = 'orbit';
  const labels = {orbit:'орбита',stack:'стек',vault:'хранилище',body:'тело',models:'модели',year:'год',agent:'агент',next:'дальше'};
  const order = Object.keys(labels);
  let orbitIdx = 4, projectIdx = 0, objectIdx = 5, agentIdx = 0;

  function count(el, target, suffix='') {
    if (!el) return;
    if (calm) { el.textContent = fmt(target) + suffix; return; }
    const t0 = performance.now();
    const dur = 650;
    const from = target > 1000 ? target - Math.min(target * .1, 4000) : 0;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (target - from) * e) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target) + suffix;
    };
    requestAnimationFrame(tick);
  }

  function animateIn(room) {
    room.classList.remove('in');
    void room.offsetWidth;
    room.classList.add('in');
  }

  function show(id, push=true) {
    if (!labels[id]) id = 'orbit';
    const current = $('.room.on');
    const next = document.getElementById(id);
    if (!next) return;
    if (current && current !== next) {
      current.hidden = true;
      current.classList.remove('on');
      roomShow(current, false);
    }
    next.hidden = false;
    next.classList.add('on');
    roomShow(next, true);
    view = id;
    document.querySelectorAll('.rail button').forEach(b => {
      b.classList.toggle('on', b.dataset.view === id);
    });
    $('#status-room').textContent = `${String(order.indexOf(id)+1).padStart(2,'0')} / 08 · ${labels[id]}`;
    animateIn(next);
    if (push && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    if (data) activate(id);
    window.__site = {view:id, calm};
  }

  function roomShow(el, on) {
    if (!el) return;
    if (on) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
  }

  function activate(id) {
    if (id === 'orbit') {
      count($('#orbit-value'), Number(data.commits_by_month[String(orbitIdx+1).padStart(2,'0')]) || 0);
    }
    if (id === 'stack') setProject(projectIdx, false);
    if (id === 'vault') setObject(objectIdx, false);
    if (id === 'body') { count($('#disk-free'), data.disk.free); }
    if (id === 'year') renderYear();
    if (id === 'agent') setAgent(agentIdx, false);
  }

  function placeRing(ring, selector, radius=.43) {
    if (!ring) return;
    const r = Math.round(ring.clientWidth * radius);
    ring.querySelectorAll(selector).forEach(n => n.style.setProperty('--r', r + 'px'));
  }

  function renderOrbit() {
    const ring = $('#orbit-ring');
    ring.innerHTML = MONTHS.map((m, i) => `<button class="orbit-node" data-month="${i}" style="--a:${i*30}deg" aria-label="${m}"><b>${String(i+1).padStart(2,'0')}</b></button>`).join('');
    ring.querySelectorAll('.orbit-node').forEach(b => b.addEventListener('click', () => setMonth(Number(b.dataset.month))));
    placeRing(ring, '.orbit-node');
    setMonth(4, false);
    addEventListener('resize', () => placeRing(ring, '.orbit-node'));
  }

  function setMonth(i, animate=true) {
    orbitIdx = i;
    const key = String(i+1).padStart(2,'0');
    const value = Number(data?.commits_by_month[key]) || 0;
    const label = i === 4 ? 'май · старт' : (i < 4 ? 'до старта' : 'после старта');
    $('#orbit-value').textContent = fmt(value);
    $('#orbit-label').textContent = label;
    document.querySelectorAll('.orbit-node').forEach(b => b.classList.toggle('on', Number(b.dataset.month) === i));
    if (animate) count($('#orbit-value'), value);
    if (window.__site) window.__site.orbit = i;
  }

  function renderStack() {
    const deck = $('#stack-deck');
    const projects = data.projects.slice(0, 14);
    deck.innerHTML = projects.map((p, i) => {
      const angle = (i - 6.5) * 2.5;
      const x = (i - 6.5) * 10;
      const y = i * 1.7;
      return `<button class="stack-card" data-project="${i}" style="--x:${x};--y:${y};--r:${angle};--i:${i}">
        <span class="pnum">${String(i+1).padStart(2,'0')} · ${p.commits}</span>
        <h3>${p.name.replaceAll('_',' ')}</h3>
        <div class="pmeta"><span>${p.first?.slice(0,7) || '—'}</span><b>${fmt(p.commits)}</b></div>
      </button>`;
    }).join('');
    deck.querySelectorAll('.stack-card').forEach(b => b.addEventListener('click', () => setProject(Number(b.dataset.project))));
    setProject(0, false);
  }

  function setProject(i, animate=true) {
    projectIdx = i;
    const p = data.projects[i];
    if (!p) return;
    $('#stack-index').textContent = `${String(i+1).padStart(2,'0')} / ${data.projects.length}`;
    $('#stack-name').textContent = p.name.replaceAll('_',' ');
    $('#stack-desc').textContent = p.description || '';
    $('#stack-commits').textContent = fmt(p.commits);
    $('#stack-lines').textContent = `+${mon(p.lines_added)} / −${mon(p.lines_deleted)}`;
    const mb = Number(p.size_mb);
    $('#stack-size').textContent = mb >= 1024 ? `${(mb/1024).toFixed(1).replace('.', ',')} ГБ` : `${mb.toFixed(1).replace('.', ',')} МБ`;
    const top = Math.max(...data.projects.map(x => x.commits));
    $('#stack-bar').style.setProperty('--p', Math.max(3, p.commits / top * 100) + '%');
    document.querySelectorAll('.stack-card').forEach(b => b.classList.toggle('on', Number(b.dataset.project) === i));
    if (animate && window.__site) window.__site.project = i;
  }

  function renderVault() {
    const ring = $('#vault-orbit');
    ring.innerHTML = data.museum.map((o, i) => `<button class="vault-node" data-object="${i}" style="--a:${i*60}deg;--i:${i}" aria-label="${o.title}">${o.n}</button>`).join('');
    ring.querySelectorAll('.vault-node').forEach(b => b.addEventListener('click', () => setObject(Number(b.dataset.object))));
    placeRing(ring, '.vault-node', .43);
    setObject(5, false);
    addEventListener('resize', () => placeRing(ring, '.vault-node', .43));
  }

  function setObject(i, animate=true) {
    objectIdx = i;
    const o = data.museum[i];
    $('#object-num').textContent = o.n;
    $('#object-kicker').textContent = `ОБЪЕКТ ${o.n} / 06`;
    $('#object-title').textContent = o.title;
    $('#object-text').textContent = o.text;
    $('#object-value').textContent = o.value;
    $('#object-unit').textContent = o.unit;
    document.querySelectorAll('.vault-node').forEach(b => b.classList.toggle('on', Number(b.dataset.object) === i));
  }

  function renderBody() {
    const field = $('#cell-field');
    const free = new Set([3, 47, 91]);
    const part = 68;
    const hot = new Set([5, 33, 74, 96]);
    field.innerHTML = Array.from({length:100}, (_, i) =>
      `<i class="${free.has(i) ? 'free' : i === part ? 'part' : hot.has(i) ? 'hot' : ''}" style="--i:${i}"></i>`
    ).join('');
    $('#disk-free').textContent = `${String(data.disk.free).replace('.', ',')} ГБ`;
    $('#disk-pct').textContent = `${String(data.disk.pct).replace('.', ',')} %`;
  }

  function renderModels() {
    const map = $('#model-map');
    const models = data.models;
    const max = models[0].calls;
    models.forEach((m, i) => {
      if (i === 0) return;
      const a = i * (360 / (models.length - 1));
      const r = Math.round(map.clientWidth * .36);
      const el = document.createElement('button');
      el.className = 'model-node';
      el.dataset.model = i;
      el.style.cssText = `--a:${a}deg;--r:${r}px;--s:${Math.max(12, Math.sqrt(m.calls/max)*36)}px;--d:${-i * .7}s`;
      el.setAttribute('aria-label', m.name);
      el.addEventListener('click', () => setModel(i));
      map.appendChild(el);
    });
    $('#model-list').innerHTML = models.map((m, i) =>
      `<button class="model-row" data-model-list="${i}"><span>${m.name}</span><b>${fmt(m.calls)}</b><i style="--w:${m.share}%"></i></button>`
    ).join('');
    document.querySelectorAll('[data-model-list]').forEach(b => b.addEventListener('click', () => setModel(Number(b.dataset.modelList))));
    setModel(0, false);
  }

  function setModel(i, animate=true) {
    const m = data.models[i]; if (!m) return;
    const core = $('.model-core');
    core.querySelector('b').textContent = m.name;
    core.querySelector('i').textContent = fmt(m.calls);
    document.querySelectorAll('.model-node').forEach(n => n.style.outline = Number(n.dataset.model) === i ? '2px solid #f5f0e6' : '');
    document.querySelectorAll('.model-row').forEach(n => n.style.color = Number(n.dataset.modelList) === i ? 'var(--cyan)' : '');
  }

  function renderYear() {
    const max = Math.max(1, ...Object.values(data.commits_by_month).map(Number));
    const list = $('#year-list');
    if (list.dataset.rendered === '1') return;
    list.innerHTML = MONTHS.map((m, i) => {
      const v = Number(data.commits_by_month[String(i+1).padStart(2,'0')]) || 0;
      return `<div class="year-row" style="--i:${i}"><span>${String(i+1).padStart(2,'0')} ${m}</span><i style="--w:${v ? Math.max(2, v/max*100) : 1}%"></i><b>${fmt(v)}</b></div>`;
    }).join('');
    list.dataset.rendered = '1';
    list.addEventListener('scroll', () => {
      const p = list.scrollTop / Math.max(1, list.scrollHeight - list.clientHeight) * 100;
      $('#year-progress').style.setProperty('--p', p + '%');
    });
  }

  function renderAgent() {
    const fig = $('.agent-figure');
    if (fig && !fig.querySelector('.agent-dots')) {
      const dots = document.createElement('div');
      dots.className = 'agent-dots';
      dots.setAttribute('aria-hidden', 'true');
      dots.innerHTML = Array.from({length:25}, (_, i) => {
        const a = i * (360 / 25);
        const r = 78 + (i % 4) * 18;
        return `<i style="--a:${a}deg;--r:${r}px;--d:${-i * .17}s"></i>`;
      }).join('');
      fig.appendChild(dots);
    }
    const rail = $('#agent-rail');
    rail.innerHTML = data.profiles.map((p, i) => `<button class="agent-chip" data-profile="${p.name}" style="--i:${i}"><span>${p.name}</span><b>${fmt(p.messages)}</b></button>`).join('');
    rail.querySelectorAll('.agent-chip').forEach(b => b.addEventListener('click', () => {
      const i = data.profiles.findIndex(p => p.name === b.dataset.profile);
      setAgent(i);
    }));
    setAgent(0, false);
  }

  function setAgent(i, animate=true) {
    const p = data.profiles[i]; if (!p) return;
    agentIdx = i;
    $('#agent-initial').textContent = (p.name[0] || '?').toUpperCase();
    $('#agent-name').textContent = p.name;
    $('#agent-index').textContent = `${String(i+1).padStart(2,'0')} / 25`;
    $('#agent-role').textContent = p.role || '—';
    $('#agent-value').textContent = fmt(p.messages);
    $('#agent-sessions').textContent = fmt(p.sessions);
    $('#agent-days').textContent = fmt(p.active_days);
    $('#agent-model').textContent = (p.top_model || '—').replace('deepseek-v4.1-flash','deepseek');
    document.querySelectorAll('.agent-chip').forEach(b => b.classList.toggle('on', b.dataset.profile === p.name));
  }

  function bind() {
    document.querySelectorAll('.rail button').forEach(b => b.addEventListener('click', () => show(b.dataset.view)));
    addEventListener('hashchange', () => show(location.hash.slice(1) || 'orbit', false));
    const initial = location.hash.slice(1) || 'orbit';
    show(initial, false);
    if (params.has('tour')) {
      let ti = 0;
      setInterval(() => { ti = (ti + 1) % order.length; show(order[ti], false); }, 1800);
    }
    // pointer parallax for the project deck: cards move a little, the data stays still
    const deck = $('#stack-deck');
    if (deck) deck.addEventListener('pointermove', e => {
      const r = deck.getBoundingClientRect();
      deck.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5) * 18);
      deck.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5) * 12);
    });
  }

  fetch('../data.json').then(r => r.json()).then(d => {
    data = d;
    renderOrbit(); renderStack(); renderVault(); renderBody(); renderModels(); renderAgent();
    bind();
  }).catch(() => {
    bind();
    $('#status-room').textContent = 'данные недоступны · нужен HTTP-сервер';
  });
})();

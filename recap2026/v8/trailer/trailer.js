(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const contact = $('#contact');
  const thread = $('#thread');
  const gate = $('#gate');
  const gatePrint = $('#gate-print');
  const addBtn = $('#add');
  const playBtn = $('#play');
  const clearBtn = $('#clear');
  const cutList = $('#cut-list');
  const cutCount = $('#cut-count');
  const hint = $('#cut-hint');
  const status = $('#sheet-status');
  const gateIndex = $('#gate-index');
  const crank = $('#crank');
  const dial = $('.crank-dial');
  const lightbox = $('#lightbox');
  const lightboxCard = $('#lightbox-card');
  let frames = [];
  let active = -1;
  let cut = [];
  let playing = false;
  let playTimer = null;
  let playQueue = [];
  let playAt = 0;
  let dragY = null;

  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const clean = s => String(s ?? '').replace(/<[^>]+>/g, ' ');
  const label = f => f.chapter || f.kicker || '';

  function frameNode(f, i) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'frame';
    b.dataset.i = String(i);
    b.setAttribute('aria-label', `Кадр ${String(f.n).padStart(2, '0')}. ${clean(f.value)}. ${f.unit || ''}`);
    b.innerHTML = `<span class="fnum"><span>${String(f.n).padStart(2, '0')}</span><b>${esc(label(f))}</b></span>
      <span class="fval">${f.value}</span>
      <span class="flabel">${esc(f.unit || f.note || '')}</span>
      <span class="order" aria-hidden="true"></span>`;
    b.addEventListener('click', () => select(i));
    b.addEventListener('dblclick', e => { e.preventDefault(); addCut(i); });
    return b;
  }

  function renderContact() {
    contact.querySelectorAll('.frame').forEach(n => n.remove());
    const frag = document.createDocumentFragment();
    frames.forEach((f, i) => frag.appendChild(frameNode(f, i)));
    contact.appendChild(frag);
    requestAnimationFrame(renderThread);
  }

  function renderThread() {
    thread.innerHTML = '';
    if (cut.length < 2) return;
    const pts = cut.map(i => {
      const n = contact.querySelector(`.frame[data-i="${i}"]`);
      if (!n) return null;
      return `${n.offsetLeft + n.offsetWidth / 2},${n.offsetTop + n.offsetHeight / 2}`;
    }).filter(Boolean).join(' ');
    if (!pts) return;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    line.setAttribute('points', pts);
    thread.appendChild(line);
  }

  function renderGate() {
    if (active < 0) return;
    const f = frames[active];
    gateIndex.textContent = `${String(active + 1).padStart(2, '0')} / 30`;
    gatePrint.innerHTML = `<div class="gate-kicker">КАДР ${String(f.n).padStart(2, '0')} · ${esc(label(f))}</div>
      <div class="gate-value">${f.value}</div>
      <div class="gate-note">${esc(f.note || '')}</div>
      <div class="gate-stats">${(f.stats || []).map(s => `<div><b>${esc(s.b)}</b><span>${esc(s.s)}</span></div>`).join('')}</div>`;
    gate.dataset.state = 'closed';
    void gate.offsetWidth;
    gate.dataset.state = 'open';
    addBtn.disabled = false;
    const inCut = cut.includes(active);
    addBtn.innerHTML = `${inCut ? 'Убрать из монтажа' : 'Взять в монтаж'} <span>${inCut ? '−' : '+'}</span>`;
    crank.setAttribute('aria-valuenow', String(active + 1));
    dial.style.transform = `rotate(${active * 12}deg)`;
    status.textContent = `кадр ${String(active + 1).padStart(2, '0')} · ${label(f)}`;
  }

  function select(i, opts = {}) {
    if (!frames.length) return;
    active = Math.max(0, Math.min(frames.length - 1, i));
    if (!opts.keepPlay) stop();
    $$('.frame').forEach(n => n.classList.toggle('active', Number(n.dataset.i) === active));
    renderGate();
    window.__bench = {active, cut:[...cut], playing};
  }

  function addCut(i = active) {
    if (i < 0) return;
    const at = cut.indexOf(i);
    if (at >= 0) {
      cut.splice(at, 1);
      hint.textContent = `Кадр ${String(frames[i].n).padStart(2, '0')} убран.`;
    } else if (cut.length >= 5) {
      hint.textContent = 'В монтаже уже пять кадров. Убери один, чтобы взять другой.';
      return;
    } else {
      cut.push(i);
      hint.textContent = `Кадр ${String(frames[i].n).padStart(2, '0')} в монтаже.`;
    }
    syncCut();
    select(i, {keepPlay: true});
    window.__bench = {active, cut:[...cut], playing};
  }

  function syncCut() {
    $$('.frame').forEach(n => {
      const i = Number(n.dataset.i);
      const at = cut.indexOf(i);
      n.classList.toggle('in-cut', at >= 0);
      const order = n.querySelector('.order');
      if (order) order.textContent = at >= 0 ? String(at + 1) : '';
    });
    cutCount.textContent = `${cut.length} / 5`;
    cutList.innerHTML = '';
    if (!cut.length) {
      const li = document.createElement('li');
      li.className = 'cut-empty';
      li.textContent = 'пока пусто — собери свой ряд';
      cutList.appendChild(li);
    } else {
      cut.forEach((i, at) => {
        const f = frames[i];
        const li = document.createElement('li');
        li.dataset.i = String(i);
        li.innerHTML = `<span class="cn">${String(at + 1).padStart(2, '0')}</span><span class="cv">${esc(clean(f.value))}</span><span class="cx">×</span>`;
        li.addEventListener('click', () => addCut(i));
        cutList.appendChild(li);
      });
    }
    playBtn.disabled = cut.length === 0;
    clearBtn.disabled = cut.length === 0;
    renderThread();
  }

  function stop() {
    playing = false;
    clearTimeout(playTimer);
    playTimer = null;
    playBtn.innerHTML = 'Проявить монтаж <span>▶</span>';
    playBtn.setAttribute('aria-pressed', 'false');
    window.__bench = {active, cut:[...cut], playing};
  }

  function play() {
    if (!cut.length) {
      hint.textContent = 'Сначала собери монтаж: хотя бы один кадр.';
      return;
    }
    stop();
    playing = true;
    playQueue = [...cut];
    playAt = 0;
    playBtn.innerHTML = 'Пауза <span>❚❚</span>';
    playBtn.setAttribute('aria-pressed', 'true');
    const step = () => {
      if (!playing) return;
      if (playAt >= playQueue.length) { stop(); hint.textContent = 'Монтаж проявлен.'; return; }
      select(playQueue[playAt], {keepPlay: true});
      playAt++;
      playTimer = setTimeout(step, 1750);
    };
    hint.textContent = 'Проявляю твой монтаж.';
    step();
  }

  function clearCut() {
    stop();
    cut = [];
    syncCut();
    hint.textContent = 'Монтаж очищен.';
    window.__bench = {active, cut:[...cut], playing};
  }

  function openLightbox() {
    if (active < 0) return;
    const f = frames[active];
    lightboxCard.innerHTML = `<div class="gate-kicker">КАДР ${String(f.n).padStart(2, '0')} · ${esc(label(f))}</div>
      <div class="gate-value">${f.value}</div>
      <div class="gate-note">${esc(f.note || '')}</div>
      <div class="gate-stats">${(f.stats || []).map(s => `<div><b>${esc(s.b)}</b><span>${esc(s.s)}</span></div>`).join('')}</div>`;
    lightbox.hidden = false;
    document.body.classList.add('lightboxed');
  }

  function bind() {
    addBtn.addEventListener('click', () => addCut(active));
    $('#step-prev').addEventListener('click', () => select(active - 1));
    $('#step-next').addEventListener('click', () => select(active + 1));
    playBtn.addEventListener('click', () => playing ? stop() : play());
    clearBtn.addEventListener('click', clearCut);
    gatePrint.addEventListener('click', openLightbox);
    $('#lightbox-close').addEventListener('click', () => { lightbox.hidden = true; document.body.classList.remove('lightboxed'); });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) { lightbox.hidden = true; document.body.classList.remove('lightboxed'); } });
    crank.addEventListener('pointerdown', e => { dragY = e.clientY; crank.setPointerCapture(e.pointerId); });
    crank.addEventListener('pointermove', e => {
      if (dragY === null) return;
      const d = e.clientY - dragY;
      if (Math.abs(d) < 16) return;
      select(active + (d < 0 ? 1 : -1));
      dragY = e.clientY;
    });
    crank.addEventListener('pointerup', () => { dragY = null; });
    crank.addEventListener('pointercancel', () => { dragY = null; });
    crank.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(active + 1); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(active - 1); }
    });
    addEventListener('keydown', e => {
      if (lightbox.hidden === false) {
        if (e.key === 'Escape') { lightbox.hidden = true; document.body.classList.remove('lightboxed'); }
        return;
      }
      if (e.key === 'Escape') { lightbox.hidden = true; document.body.classList.remove('lightboxed'); }
      if (e.key === 'ArrowRight' && document.activeElement?.classList.contains('frame')) { e.preventDefault(); select(active + 1); }
      if (e.key === 'ArrowLeft' && document.activeElement?.classList.contains('frame')) { e.preventDefault(); select(active - 1); }
      if (e.key === 'ArrowDown' && document.activeElement?.classList.contains('frame')) { e.preventDefault(); select(active + 6); }
      if (e.key === 'ArrowUp' && document.activeElement?.classList.contains('frame')) { e.preventDefault(); select(active - 6); }
      if (e.key === 'p' || e.key === 'P' || e.key === 'з' || e.key === 'З') { e.preventDefault(); playing ? stop() : play(); }
      if (e.key === 'a' || e.key === 'A' || e.key === 'ф' || e.key === 'Ф') { e.preventDefault(); addCut(active); }
    });
    addEventListener('resize', renderThread);
    contact.addEventListener('scroll', renderThread, {passive:true});
  }

  fetch('../frames.json').then(r => r.json()).then(data => {
    frames = data;
    renderContact();
    syncCut();
    bind();
    select(0);
    status.textContent = 'выбери кадр';
  }).catch(err => {
    status.textContent = 'нужен HTTP-сервер';
    console.error(err);
  });
})();

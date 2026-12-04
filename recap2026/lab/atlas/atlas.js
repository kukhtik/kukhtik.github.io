(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const calm = params.has('calm') || params.has('static');
  if (calm) document.documentElement.classList.add('calm');

  const MONTHS = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
  const COMMITS = [0,0,0,0,199,244,61,62,239,429,39,38];
  const MAY = {installs:113, files:1059, share:'72 %', note:'Visual Studio, Python, JDK. Первый коммит — 1 мая.', stamp:'май · стек'};

  const $ = (s, r=document) => r.querySelector(s);
  const strip = $('.month-strip');
  const plate = $('#plate');
  let active = 4;

  function pad(n) { return String(n + 1).padStart(2, '0'); }
  function fmt(n) { return Number(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' '); }
  function max() { return Math.max(1, ...COMMITS); }

  function renderButtons() {
    strip.innerHTML = MONTHS.map((m, i) =>
      `<button class="month" data-month="${i}" aria-pressed="${i === active}" type="button"><span>${pad(i)}</span>${m}</button>`
    ).join('');
    strip.querySelectorAll('.month').forEach(b => b.addEventListener('click', () => {
      select(Number(b.dataset.month), true);
    }));
  }

  function renderChart() {
    const top = max();
    $('#atlas-chart').innerHTML = COMMITS.map((v, i) =>
      `<i class="${i === active ? 'on' : ''}" style="--h:${v ? Math.max(2, (v / top) * 100) : 1};--i:${i}" title="${MONTHS[i]}: ${fmt(v)}"></i>`
    ).join('');
  }

  function commit(i) {
    active = i;
    const meta = i === 4 ? MAY : null;
    $('#atlas-index').textContent = `${pad(i)} / 12`;
    $('#atlas-month').textContent = MONTHS[i];
    $('#atlas-kicker').textContent = i === 4 ? 'МЕСЯЦ · СТАРТ' : 'МЕСЯЦ';
    $('#atlas-value').textContent = fmt(COMMITS[i]);
    $('#atlas-installs').textContent = meta ? fmt(meta.installs) : '—';
    $('#atlas-files').textContent = meta ? fmt(meta.files) : '—';
    $('#atlas-share').textContent = meta ? meta.share : '—';
    $('#atlas-note').textContent = meta ? meta.note : 'В этом месяце нет дополнительного среза — только коммиты.';
    $('#atlas-stamp').textContent = meta ? meta.stamp : `${MONTHS[i]} · ${fmt(COMMITS[i])}`;
    strip.querySelectorAll('.month').forEach(b => {
      const on = Number(b.dataset.month) === i;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    renderChart();
    window.__atlas = {month: i, value: COMMITS[i], calm};
  }

  function select(i, animate) {
    if (!animate || calm) { commit(i); return; }
    plate.classList.remove('turn');
    void plate.offsetWidth;
    if (document.startViewTransition) {
      document.startViewTransition(() => { commit(i); plate.classList.add('turn'); });
    } else {
      commit(i);
      plate.classList.add('turn');
    }
  }

  renderButtons();
  commit(4);

  fetch('../data.json').then(r => r.json()).then(data => {
    // Data is already mirrored in COMMITS for first paint; assert the snapshot
    // is the same so the probe cannot silently drift from the real dataset.
    const fromData = Object.values(data.commits_by_month).map(Number);
    if (fromData.length === 12 && fromData.join(',') === COMMITS.join(',')) {
      window.__atlasData = {snapshot:data.snapshot, commits:fromData, total:data.totals};
    }
  }).catch(() => { /* static file:// fallback: initial May plate remains */ });
})();

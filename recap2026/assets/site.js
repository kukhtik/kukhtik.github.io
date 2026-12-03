(function () {
  'use strict';
  const views = Array.from(document.querySelectorAll('.view'));
  const tabs = Array.from(document.querySelectorAll('.tabs a'));
  const ids = views.map(v => v.id);
  let playTimer = null;

  function stopPlay() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    const b = document.querySelector('[data-play]');
    if (b) b.textContent = '▶ провести год';
  }

  function switchView(id, opts) {
    if (!ids.includes(id)) {
      if (location.hash.startsWith('#rsec-')) id = 'report';
      else id = 'almanac';
    }
    views.forEach(v => {
      const on = v.id === id;
      v.hidden = !on;
      v.classList.toggle('on', on);
      v.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    tabs.forEach(a => {
      const on = a.dataset.view === id;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.body.dataset.view = id;
    stopPlay();
    if (!opts || !opts.keepScroll) window.scrollTo(0, 0);
    if (location.hash.startsWith('#rsec-')) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  function hashView() {
    const h = location.hash.replace('#', '');
    if (ids.includes(h)) return h;
    if (h.startsWith('rsec-')) return 'report';
    return 'almanac';
  }

  tabs.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.dataset.view;
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    switchView(id);
  }));
  document.querySelector('.brand').addEventListener('click', e => {
    e.preventDefault();
    if (location.hash !== '#almanac') history.pushState(null, '', '#almanac');
    switchView('almanac');
  });
  window.addEventListener('hashchange', () => switchView(hashView(), { keepScroll: location.hash.startsWith('#rsec-') }));

  /* almanac */
  const months = Array.from(document.querySelectorAll('.month'));
  const panels = Array.from(document.querySelectorAll('.month-panel'));
  function selectMonth(i, scroll) {
    months.forEach(b => {
      const on = +b.dataset.month === i;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    panels.forEach(p => { p.hidden = +p.dataset.month !== i; });
    if (scroll) {
      const p = panels.find(x => +x.dataset.month === i);
      if (p) p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  months.forEach(b => b.addEventListener('click', () => {
    stopPlay();
    selectMonth(+b.dataset.month, window.matchMedia('(max-width:760px)').matches);
  }));
  const playBtn = document.querySelector('[data-play]');
  if (playBtn) playBtn.addEventListener('click', () => {
    if (playTimer) { stopPlay(); return; }
    let i = 4;
    selectMonth(i, false);
    playBtn.textContent = '■ стоп';
    playTimer = setInterval(() => {
      i += 1;
      if (i > 11) { stopPlay(); return; }
      selectMonth(i, false);
    }, 1100);
  });

  /* museum */
  const objTabs = Array.from(document.querySelectorAll('.obj-tab'));
  const objs = Array.from(document.querySelectorAll('.obj'));
  function selectObj(i) {
    objTabs.forEach(b => {
      const on = +b.dataset.obj === i;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    objs.forEach(o => { o.hidden = +o.dataset.obj !== i; });
  }
  objTabs.forEach(b => b.addEventListener('click', () => selectObj(+b.dataset.obj)));
  window.addEventListener('keydown', e => {
    if (document.body.dataset.view !== 'museum') return;
    const cur = objTabs.findIndex(b => b.classList.contains('on'));
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); selectObj((cur + 1) % objTabs.length); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); selectObj((cur - 1 + objTabs.length) % objTabs.length); }
  });

  /* print */
  document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));

  /* reveal */
  const revealTargets = Array.from(document.querySelectorAll('.rsec,.chk-block,.char-block,.qa'));
  if ('IntersectionObserver' in window) {
    revealTargets.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealTargets.forEach(el => io.observe(el));

    const rlinks = Array.from(document.querySelectorAll('.report-index a'));
    const rsecs = Array.from(document.querySelectorAll('.rsec'));
    if (rsecs.length) {
      const io2 = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          rlinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
        });
      }, { rootMargin: '-12% 0px -70% 0px' });
      rsecs.forEach(s => io2.observe(s));
    }
  }

  /* boot */
  selectMonth(4, false);
  const alList = document.querySelector('.al-list');
  if (alList) {
    const act = alList.querySelector('.month.on');
    if (act) requestAnimationFrame(() => { alList.scrollTop = Math.max(0, act.offsetTop - 60); });
  }
  selectObj(0);
  switchView(hashView(), { keepScroll: location.hash.startsWith('#rsec-') });
})();

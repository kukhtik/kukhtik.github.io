(() => {
  'use strict';
  const screens = [...document.querySelectorAll('.screen')];
  const trailer = document.body.classList.contains('mode-trailer');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(location.search);
  const staticMode = params.has('static') || reduced;

  if (staticMode) screens.forEach(s => s.classList.add('in'));

  // site progress + active nav
  const bar = document.querySelector('#progress i');
  const navLinks = [...document.querySelectorAll('.top nav a')];
  function siteTick() {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? Math.min(1, scrollY / max) * 100 : 0) + '%';
    const y = scrollY + innerHeight * 0.3;
    let current = screens[0];
    for (const s of screens) if (s.offsetTop <= y) current = s;
    navLinks.forEach(a => a.classList.toggle('on', a.dataset.chapter === current.dataset.chapter));
  }

  // trailer rail + counter
  const rail = document.getElementById('rail');
  const counter = document.getElementById('counter');
  let dots = [];
  if (trailer && rail) {
    screens.forEach((s, i) => {
      const d = document.createElement('i');
      d.title = s.id;
      d.addEventListener('click', () => s.scrollIntoView({ behavior: staticMode ? 'auto' : 'smooth' }));
      rail.appendChild(d); dots.push(d);
    });
  }
  function setActive(i) {
    if (counter) counter.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(screens.length).padStart(2, '0');
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
  }

  // reveal + active
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) en.target.classList.add('in');
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    screens.forEach(s => io.observe(s));

    const io2 = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const i = screens.indexOf(en.target);
          setActive(i);
          if (trailer) history.replaceState(null, '', '#' + en.target.id);
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    screens.forEach(s => io2.observe(s));
  }

  // keyboard: only move, never autoplay
  addEventListener('keydown', e => {
    if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
      const i = screens.findIndex(s => s.getBoundingClientRect().top > innerHeight * 0.35);
      e.preventDefault();
      (screens[Math.max(0, i)] || screens[screens.length - 1]).scrollIntoView({ behavior: staticMode ? 'auto' : 'smooth' });
    }
    if (['ArrowUp', 'PageUp'].includes(e.key)) {
      const i = screens.findIndex(s => s.getBoundingClientRect().bottom > innerHeight * 0.65);
      e.preventDefault();
      (screens[Math.max(0, i - 1)] || screens[0]).scrollIntoView({ behavior: staticMode ? 'auto' : 'smooth' });
    }
    if (e.key === 'Home') { e.preventDefault(); screens[0].scrollIntoView(); }
    if (e.key === 'End') { e.preventDefault(); screens[screens.length - 1].scrollIntoView(); }
  });

  // hash / debug scene
  const q = params.get('scene');
  if (q !== null) {
    const i = Math.max(0, Math.min(screens.length - 1, parseInt(q, 10) || 0));
    setTimeout(() => screens[i].scrollIntoView({ behavior: 'auto' }), 40);
  } else if (location.hash) {
    const el = document.getElementById(location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'auto' }), 40);
  }

  addEventListener('scroll', siteTick, { passive: true });
  addEventListener('resize', siteTick);
  siteTick();
  if (trailer) setActive(0);

  // quiz
  document.querySelectorAll('[data-quiz]').forEach(q => {
    const res = q.parentElement.querySelector('.qres');
    q.addEventListener('click', e => {
      const b = e.target.closest('.qopt');
      if (!b || q.classList.contains('done')) return;
      q.classList.add('done');
      const ok = b.dataset.ok === '1';
      q.querySelectorAll('.qopt').forEach(o => {
        if (o.dataset.ok === '1') o.classList.add('correct');
        else if (o === b) o.classList.add('wrong');
      });
      if (res) res.textContent = ok ? 'Верно. 340. Остальные 10 970 — машина.' : 'Мимо. Твоих — 340. Остальные 10 970 — машина.';
    });
  });
})();

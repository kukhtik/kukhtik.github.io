(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const calm = params.has('calm') || params.has('static');
  if (calm) document.documentElement.classList.add('calm');

  const fmt = (v, dec) => dec
    ? v.toFixed(dec).replace('.', ',')
    : Math.round(v).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');

  function numberTarget(el) {
    const raw = el.textContent.trim();
    const m = raw.match(/-?[\d\s.,]+/);
    if (!m) return null;
    const token = m[0].trim();
    const value = parseFloat(token.replace(/\s/g, '').replace(',', '.'));
    if (!isFinite(value)) return null;
    const frac = token.includes(',') ? (token.split(',')[1] || '').length : 0;
    return { value, frac, suffix: raw.replace(m[0], '').trim() };
  }

  function animateNumber(el, duration = 700) {
    if (calm || el.dataset.counted === '1') return;
    const t = numberTarget(el);
    if (!t || Math.abs(t.value) < 2) return;
    el.dataset.counted = '1';
    const start = performance.now();
    // Start near the final value: a year report must never show a misleading
    // half-total for a whole second just to prove that it can count.
    const from = t.value > 1000 ? Math.max(0, t.value - Math.min(t.value * 0.12, 5000)) : 0;
    const finalText = fmt(t.value, t.frac) + (t.suffix ? ' ' + t.suffix : '');
    setTimeout(() => { el.textContent = finalText; }, duration + 80);
    const step = now => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (t.value - from) * eased, t.frac) + (t.suffix ? ' ' + t.suffix : '');
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(t.value, t.frac) + (t.suffix ? ' ' + t.suffix : '');
    };
    requestAnimationFrame(step);
  }

  function animateDonut(view) {
    const d = view.querySelector('.donut');
    if (!d || calm) return;
    const target = parseFloat(getComputedStyle(d).getPropertyValue('--p')) || 94.9;
    d.style.setProperty('--p', '0');
    d.getBoundingClientRect();
    let start = null;
    const step = now => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / 1100);
      const eased = 1 - Math.pow(1 - p, 3);
      d.style.setProperty('--p', (target * eased).toFixed(2));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function animateView(view, initial = false) {
    if (!view) return;
    if (!initial) {
      view.querySelectorAll('.tot b').forEach((el, i) => setTimeout(() => animateNumber(el), 100 + i * 65));
    }
    view.querySelectorAll('.m-bars i').forEach((el, i) => el.style.setProperty('--i', i));
    const activeMonth = view.querySelector('.month.on .m-bars');
    if (activeMonth) {
      activeMonth.classList.remove('run');
      void activeMonth.offsetWidth;
      activeMonth.classList.add('run');
    }
    const grid = view.querySelector('.disk-grid');
    if (grid) [...grid.children].forEach((el, i) => el.style.setProperty('--i', i));
    animateDonut(view);
    window.__siteMotion = {view: view.id, at: performance.now(), calm};
  }

  function activeView() {
    return document.querySelector('.view.on:not([hidden])') || document.querySelector('.view.on');
  }

  // site.js runs first (both defer); it switches views and sets hidden. Observe
  // the resulting attribute changes and animate the newly visible view.
  let queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const v = activeView();
      if (v) {
        const initial = !navigated && v.id === initialViewId;
        animateView(v, initial);
      }
    });
  }

  let navigated = false;
  const initialViewId = (activeView() || {}).id;
  function markNavigation() { navigated = true; setTimeout(queue, 0); }

  new MutationObserver(queue).observe(document.querySelector('main'), {
    subtree: true, attributes: true, attributeFilter: ['hidden', 'class']
  });
  document.querySelectorAll('.tabs a').forEach(a => a.addEventListener('click', () => { markNavigation(); }));
  addEventListener('hashchange', markNavigation);

  queue();
})();

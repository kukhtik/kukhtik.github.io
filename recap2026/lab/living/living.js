(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const calm = params.has('calm') || params.has('static');
  if (calm) document.documentElement.classList.add('calm');

  const NS = 'http://www.w3.org/2000/svg';
  const fmt = n => Number(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
  const money = n => n >= 1e9 ? (n / 1e9).toFixed(2).replace('.', ',') + ' млрд' : (n / 1e6).toFixed(1).replace('.', ',') + ' млн';
  const $ = s => document.querySelector(s);
  const map = $('#map');
  const links = $('#links');
  const nodes = $('#nodes');
  const labels = $('#labels');
  let profiles = [];

  function build(data) {
    profiles = data.profiles;
    const max = Math.max(...profiles.map(p => p.messages));
    const cx = 390, cy = 300;
    const top = profiles[0]?.name;
    const coords = profiles.map((p, i) => {
      // Deterministic phyllotaxis: the layout is data-independent, so the same
      // profile keeps its place across reloads and probes.
      const a = -Math.PI / 2 + i * 2.399963229728653;
      const r = 54 + 236 * Math.sqrt(i / Math.max(1, profiles.length - 1));
      return {x: cx + Math.cos(a) * r * 1.16, y: cy + Math.sin(a) * r * 0.76};
    });

    links.innerHTML = profiles.map((p, i) => {
      const c = coords[i];
      return `<line data-line="${p.name}" x1="${cx}" y1="${cy}" x2="${c.x.toFixed(1)}" y2="${c.y.toFixed(1)}"></line>`;
    }).join('');

    nodes.innerHTML = profiles.map((p, i) => {
      const c = coords[i];
      const r = 3.8 + 10 * Math.sqrt(p.messages / max);
      return `<g class="node" data-profile="${p.name}" tabindex="0" role="button" aria-label="${p.name}: ${fmt(p.messages)} сообщений">
        <circle class="halo" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${(r + 3).toFixed(1)}"></circle>
        <circle class="core" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${r.toFixed(1)}"></circle>
      </g>`;
    }).join('');

    labels.innerHTML = profiles.slice(1, 6).map((p, i) => {
      const c = coords[i + 1];
      return `<text x="${(c.x + 9).toFixed(1)}" y="${(c.y + 3).toFixed(1)}">${p.name}</text>`;
    }).join('') + (profiles.length > 1 ? `<text id="active-label" x="${(coords[0].x + 9).toFixed(1)}" y="${(coords[0].y + 3).toFixed(1)}"></text>` : '');

    nodes.querySelectorAll('.node').forEach((g, i) => {
      const p = profiles[i];
      g.addEventListener('click', () => select(p.name));
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(p.name); }
      });
    });
    window.__living = {count: profiles.length, calm};
    select(top);
  }

  function select(name) {
    const i = profiles.findIndex(p => p.name === name);
    if (i < 0) return;
    const p = profiles[i];
    $('#living-index').textContent = `${String(i + 1).padStart(2, '0')} / ${profiles.length}`;
    $('#living-name').textContent = p.name;
    $('#living-role').textContent = p.role || '—';
    $('#living-value').textContent = `${fmt(p.messages)} сообщений`;
    $('#living-sessions').textContent = fmt(p.sessions);
    $('#living-days').textContent = fmt(p.active_days);
    $('#living-cache').textContent = money(p.cache);
    $('#living-model').textContent = (p.top_model || '—').replace('deepseek-v4.1-flash', 'deepseek');
    $('#living-state').textContent = name === 'mpt' ? 'cached' : 'active';
    $('#state-badge').textContent = name === 'mpt' ? 'cached' : 'focus';
    $('#state-badge').classList.toggle('burst', name !== 'mpt');
    nodes.querySelectorAll('.node').forEach(g => {
      const on = g.dataset.profile === name;
      g.classList.toggle('on', on);
      g.setAttribute('aria-current', on ? 'true' : 'false');
    });
    links.querySelectorAll('line').forEach(line => {
      line.classList.toggle('on', line.dataset.line === name);
    });
    const activeLabel = $('#active-label');
    if (activeLabel) {
      const c = nodes.querySelector(`[data-profile="${name}"] .core`);
      if (c) {
        activeLabel.setAttribute('x', Number(c.getAttribute('cx')) + 9);
        activeLabel.setAttribute('y', Number(c.getAttribute('cy')) + 3);
        activeLabel.textContent = name;
        activeLabel.classList.add('on');
      }
    }
    window.__living.selected = name;
  }

  fetch('../data.json').then(r => r.json()).then(build).catch(() => {
    // Without HTTP, keep the page readable but do not fabricate 25 nodes.
    $('#living-name').textContent = 'данные недоступны';
    $('#living-role').textContent = 'нужен HTTP-сервер';
  });
})();

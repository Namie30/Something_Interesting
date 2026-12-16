// map.js — "Projects" map of Georgia
// ───────────────────────────────────────────────────────────────
// To move a pin, change data-lat / data-lon on its <g class="pin"> in
// index.html. This script re-projects it with the same equirectangular
// projection that was used to draw the region outlines:
//   x = (lon − 39.9) × cos(42.3°) × K      y = (43.65 − lat) × K
// To add a site: copy a <g class="pin"> and a .site-item, bump data-site,
// and add an entry to SITES below.
// ───────────────────────────────────────────────────────────────
(() => {
  const map = document.getElementById('geoMap');
  if (!map) return;

  const LON0 = 39.9, LAT1 = 43.65;
  const C = Math.cos(42.3 * Math.PI / 180);
  const K = 1000 / ((46.8 - 39.9) * C);
  const project = (lat, lon) => [(lon - LON0) * C * K, (LAT1 - lat) * K];

  // Region each site sits in (highlighted on the map); null = don't highlight.
  const SITES = {
    1: { name: 'proj.s1.name', note: 'proj.s1.note', model: 'BN-200', region: 'samegrelo-zemo-svaneti' },
    2: { name: 'proj.s2.name', note: 'proj.s2.note', model: 'BN-200', region: 'samegrelo-zemo-svaneti' },
    3: { name: 'proj.s3.name', note: 'proj.s3.note', model: 'BN-108', region: 'kakheti' },
  };

  const lang = () => localStorage.getItem('bionova-lang') || document.documentElement.lang || 'en';
  const t = (key, fb) => (window.bionovaI18n?.T?.[lang()]?.[key]) ?? fb ?? key;

  const tip   = document.getElementById('mapTip');
  const pins  = Array.from(map.querySelectorAll('.pin'));
  const items = Array.from(document.querySelectorAll('.site-item'));
  const regions = Array.from(map.querySelectorAll('.geo-region'));

  // Place pins from lat/lon
  pins.forEach((pin, i) => {
    const lat = parseFloat(pin.dataset.lat), lon = parseFloat(pin.dataset.lon);
    if (isFinite(lat) && isFinite(lon)) {
      const [x, y] = project(lat, lon);
      pin.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    }
    pin.style.setProperty('--i', i);
    const s = SITES[pin.dataset.site];
    if (s && s.region) map.querySelector(`.geo-region[data-region="${s.region}"]`)?.classList.add('has-site');
  });

  // Tooltip helpers
  function showTipAt(el, html) {
    if (!tip) return;
    const fr = map.getBoundingClientRect();
    const r  = el.getBoundingClientRect();
    tip.innerHTML = html;
    tip.style.left = (r.left + r.width / 2 - fr.left) + 'px';
    tip.style.top  = (r.top - fr.top) + 'px';
    tip.classList.add('show');
  }
  function hideTip() { tip?.classList.remove('show'); }

  function siteHTML(id) {
    const s = SITES[id];
    if (!s) return '';
    return `<b>${t(s.name)}</b><small>${t(s.note)}</small><br>` +
           `<span class="model-tag">${s.model}</span><span class="status"><span class="status-dot"></span>${t('proj.status', 'Under construction')}</span>`;
  }

  function hot(id, on) {
    pins.forEach(p => p.classList.toggle('is-hot', on && p.dataset.site === String(id)));
    items.forEach(b => b.classList.toggle('is-hot', on && b.dataset.site === String(id)));
    const s = SITES[id];
    regions.forEach(r => r.classList.toggle('is-hot', !!(on && s && s.region === r.dataset.region)));
    if (on) {
      const pin = pins.find(p => p.dataset.site === String(id));
      if (pin) showTipAt(pin.querySelector('.pin-dot') || pin, siteHTML(id));
    } else hideTip();
  }

  pins.forEach(pin => {
    const id = pin.dataset.site;
    pin.addEventListener('mouseenter', () => hot(id, true));
    pin.addEventListener('mouseleave', () => hot(id, false));
    pin.addEventListener('focus', () => hot(id, true));
    pin.addEventListener('blur', () => hot(id, false));
    pin.addEventListener('click', () => hot(id, true));
  });
  items.forEach(btn => {
    const id = btn.dataset.site;
    btn.addEventListener('mouseenter', () => hot(id, true));
    btn.addEventListener('mouseleave', () => hot(id, false));
    btn.addEventListener('focus', () => hot(id, true));
    btn.addEventListener('blur', () => hot(id, false));
    btn.addEventListener('click', () => hot(id, true));
  });

  // Region hover → name tooltip
  regions.forEach(r => {
    r.addEventListener('mouseenter', () => {
      if (map.querySelector('.pin.is-hot')) return;
      const name = r.dataset['name' + (lang() === 'ka' ? 'Ka' : 'En')] || r.dataset.nameEn;
      const extra = r.classList.contains('has-site') ? `<small>${t('proj.region.site', 'BioNova site under construction')}</small>` : '';
      const bb = r.getBBox();
      // Anchor the tip on the region's visual centre
      const svg = map.querySelector('svg');
      const pt  = svg.createSVGPoint(); pt.x = bb.x + bb.width / 2; pt.y = bb.y + bb.height / 2;
      const sp  = pt.matrixTransform(svg.getScreenCTM());
      const fr  = map.getBoundingClientRect();
      if (!tip) return;
      tip.innerHTML = `<b>${name}</b>${extra}`;
      tip.style.left = (sp.x - fr.left) + 'px';
      tip.style.top  = (sp.y - fr.top + 10) + 'px';
      tip.classList.add('show');
    });
    r.addEventListener('mouseleave', () => { if (!map.querySelector('.pin.is-hot')) hideTip(); });
  });

  map.addEventListener('mouseleave', hideTip);
  document.addEventListener('langchange', hideTip);

  // Fade-in: effects.js adds .reveal/.in-view to the map; pins fade in after it (CSS).
})();

// effects.js — scroll progress, sticky header, reveals, counters, marquee
document.addEventListener('DOMContentLoaded', function () {

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = typeof IntersectionObserver !== 'undefined';
  if (!reduced) document.body.classList.add('fx');

  /* 1. Scroll progress + compact header */
  var bar = document.getElementById('scrollProgress');
  var header = document.getElementById('siteHeader');
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? Math.min(y / h * 100, 100) : 0) + '%';
    if (header) header.classList.toggle('is-scrolled', y > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. Scroll reveal (siblings stagger) */
  if (!reduced && hasIO) {
    var sel = [
      '.sec-head', '.flow-step', '.tabs > .tab-list', '.projects-copy', '.geo-map',
      '.plan', '.spotlight', '.carbon-strip', '.contact-grid > *', '.impact-stats', '.founder'
    ].join(',');
    var groups = new Map();
    document.querySelectorAll(sel).forEach(function (el) {
      var p = el.parentElement;
      if (!groups.has(p)) groups.set(p, []);
      groups.get(p).push(el);
    });
    groups.forEach(function (els) {
      els.forEach(function (el, i) {
        el.classList.add('reveal');
        if (i) el.style.transitionDelay = (i * 0.08) + 's';
      });
    });
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-view'); rev.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { rev.observe(el); });
  }

  /* 3. Count-up numbers: <b class="count" data-count data-prefix data-suffix> */
  var counters = document.querySelectorAll('.count[data-count]');
  if (counters.length && hasIO && !reduced) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, to = parseFloat(el.dataset.count) || 0;
        var pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
        var t0 = performance.now(), dur = 1400;
        (function f(now) {
          var p = Math.min((now - t0) / dur, 1);
          el.textContent = pre + Math.round(to * (1 - Math.pow(1 - p, 3))) + suf;
          if (p < 1) requestAnimationFrame(f);
        })(t0);
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* 4. Partners marquee — duplicate the logos once for a seamless loop */
  var track = document.querySelector('.marquee-track');
  if (track && !reduced) {
    Array.prototype.slice.call(track.children).forEach(function (img) {
      var c = img.cloneNode(true);
      c.alt = ''; c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
    });
  }

  /* 5. One gold glint across the $100K spotlight */
  var spot = document.getElementById('achSpotlight');
  if (spot && hasIO && !reduced) {
    var sio = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { spot.classList.add('spot-glint'); sio.disconnect(); }
    }, { threshold: 0.5 });
    sio.observe(spot);
  }

  /* 6. Calculator headline numbers pulse when they change */
  if (!reduced && typeof MutationObserver !== 'undefined') {
    ['totalOut', 'paybackOut', 'lifeOut'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var last = 0;
      new MutationObserver(function () {
        var now = Date.now();
        if (now - last < 300) return;      // don't restart on every animation frame
        last = now;
        el.classList.remove('num-tick'); void el.offsetWidth; el.classList.add('num-tick');
      }).observe(el, { childList: true, characterData: true, subtree: true });
    });
  }
  /* 7. Hero parallax — layers drift at different speeds (desktop only) */
  var hero = document.getElementById('hero');
  if (hero && !reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var pxImg = hero.querySelector('.hero-top-image');
    var pxContent = hero.querySelector('.hero-content');
    var pxOrbit = hero.querySelector('.sdg-orbit');
    var ticking = false;
    function parallax() {
      ticking = false;
      var y = window.scrollY || 0, h = hero.offsetHeight || 1;
      if (y > h) return;
      var p = Math.min(y / h, 1);
      if (pxImg) { pxImg.style.scale = 1 + p * 0.09; pxImg.style.translate = '0 ' + (y * 0.16).toFixed(1) + 'px'; }
      if (pxOrbit) pxOrbit.style.translate = '0 ' + (y * 0.12).toFixed(1) + 'px';
      if (pxContent) { pxContent.style.translate = '0 ' + (y * 0.3).toFixed(1) + 'px'; pxContent.style.opacity = Math.max(0, 1 - p * 1.2).toFixed(3); }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
    parallax();
  }
});

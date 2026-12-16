// ════════════════════════════════════════════════
//  slider.js — BioNova main site
//  Tabs, rails, award dialog, mobile nav, returns
//  calculator, hero particles, typing slogan, misc.
// ════════════════════════════════════════════════

const BN_REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const bnLang = () => localStorage.getItem('bionova-lang') || document.documentElement.lang || 'en';
const bnT = (key, fb) => (window.bionovaI18n?.T?.[bnLang()]?.[key]) ?? fb;

/* ─────────────────────────────────────────────
   Tabs — any [role=tab] with aria-controls.
   Siblings are the other tabs in the same tablist.
───────────────────────────────────────────── */
(() => {
  function activate(tab, focus) {
    const list = tab.closest('[role="tablist"]');
    if (!list) return;
    list.querySelectorAll('[role="tab"]').forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) return;
      panel.hidden = !on;
      panel.classList.toggle('is-active', on);
    });
    if (focus) tab.focus();
    document.dispatchEvent(new CustomEvent('tabchange', { detail: { id: tab.id } }));
  }

  document.querySelectorAll('[role="tab"]').forEach(tab => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const tabs = Array.from(tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]'));
      const i = tabs.indexOf(tab);
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      activate(next, true);
    });
  });

  // Buttons that jump to a tab, e.g. "Calculate my returns"
  document.querySelectorAll('[data-goto-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = document.getElementById(btn.dataset.gotoTab);
      if (!tab) return;
      activate(tab);
      tab.closest('section')?.scrollIntoView({ behavior: BN_REDUCED ? 'auto' : 'smooth', block: 'start' });
    });
  });

  // Nav links that point at a tab panel's section still work as plain anchors.
  window.bnActivateTab = activate;
})();

/* ─────────────────────────────────────────────
   Team heading follows the active people tab
───────────────────────────────────────────── */
(() => {
  const title = document.getElementById('teamTitle');
  if (!title) return;
  const sync = () => {
    const tab = document.querySelector('.team-toggle [role="tab"].is-active');
    if (tab) title.textContent = tab.textContent;
  };
  document.addEventListener('tabchange', sync);
  document.addEventListener('langchange', sync);
})();

/* ─────────────────────────────────────────────
   Rails (awards / press) — prev / next buttons
───────────────────────────────────────────── */
(() => {
  document.querySelectorAll('.tab-row').forEach(row => {
    const scope = row.parentElement;
    const prev = row.querySelector('[data-rail-prev]');
    const next = row.querySelector('[data-rail-next]');
    const visibleRail = () => scope.querySelector('.tab-panel:not([hidden]) .rail');

    function sync() {
      const r = visibleRail();
      if (!r || !prev || !next) return;
      prev.disabled = r.scrollLeft <= 4;
      next.disabled = r.scrollLeft + r.clientWidth >= r.scrollWidth - 4;
    }
    function go(dir) {
      const r = visibleRail();
      if (!r) return;
      const card = r.firstElementChild;
      const step = card ? card.getBoundingClientRect().width + 16 : r.clientWidth * .8;
      r.scrollBy({ left: dir * step * (window.innerWidth > 900 ? 2 : 1), behavior: BN_REDUCED ? 'auto' : 'smooth' });
    }
    prev?.addEventListener('click', () => go(-1));
    next?.addEventListener('click', () => go(1));
    scope.querySelectorAll('.rail').forEach(r => r.addEventListener('scroll', sync, { passive: true }));
    document.addEventListener('tabchange', () => requestAnimationFrame(sync));
    window.addEventListener('resize', sync);
    sync();
  });
})();

/* ─────────────────────────────────────────────
   Award dialog (cards without an external link)
───────────────────────────────────────────── */
(() => {
  const dlg   = document.getElementById('achDialog');
  const img   = document.getElementById('achDialogImg');
  const title = document.getElementById('achDialogTitle');
  const text  = document.getElementById('achDialogText');
  if (!dlg) return;
  img?.addEventListener('error', () => { img.style.display = 'none'; });

  document.querySelectorAll('.ach-card').forEach(card => {
    card.addEventListener('click', e => {
      const href = card.getAttribute('href');
      if (href && href !== '#') return;          // external link — let it open
      e.preventDefault();
      if (img) { img.style.display = ''; img.src = card.dataset.img || ''; img.alt = card.dataset.title || ''; }
      if (title) title.textContent = card.dataset.title || '';
      if (text)  text.textContent  = card.dataset.text  || '';
      dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', '');
    });
  });
  dlg.querySelector('.ach-close')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();

/* ─────────────────────────────────────────────
   App KPIs — count up when the App tab is shown
───────────────────────────────────────────── */
(() => {
  const wrap = document.getElementById('appKpis');
  if (!wrap || !('IntersectionObserver' in window)) return;
  // One BN-108 at full load (1.41696 t manure/day), same model as the calculator.
  const vals = [['kpi-gas', 109.9, 1], ['kpi-elec', 218.1, 1], ['kpi-fert', 3404, 0]];
  const io = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    vals.forEach(([id, to, dp]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (BN_REDUCED) { el.textContent = dp ? to.toFixed(dp) : to.toLocaleString(); return; }
      const t0 = performance.now(), dur = 1200;
      (function f(now) {
        const p = Math.min((now - t0) / dur, 1), v = to * (1 - Math.pow(1 - p, 3));
        el.textContent = dp ? v.toFixed(dp) : Math.round(v).toLocaleString();
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    });
  }, { threshold: .4 });
  io.observe(wrap);
})();

/* ─────────────────────────────────────────────
   Mobile nav — close after choosing a link
───────────────────────────────────────────── */
(() => {
  const toggle = document.getElementById('nav-toggle');
  document.querySelectorAll('.site-nav a[href^="#"]').forEach(a =>
    a.addEventListener('click', () => { if (toggle) toggle.checked = false; }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && toggle) toggle.checked = false; });
})();


/* ══════════════════════════════════════════════════
   RETURNS CALCULATOR — BN-108 techno-economic model
   ─────────────────────────────────────────────────
     working volume = 108 m³ × (1 − 18% freeboard)   = 88.56 m³
     slurry/day     = working / 25 d HRT             = 3.5424 m³/day
     TS load        = slurry × 10% target TS         = 0.35424 t/day
     CAPACITY       = TS load / 25% manure TS        = 1.41696 t manure/day

   Everything downstream runs off *processed* manure (capped at units ×
   capacity), never off what the herd produces. At 20 kg/cow/day one unit
   serves ~70 cows.

   Revenue cases:
     conservative (default) — electricity + solid fertilizer
     upside                 — adds liquid digestate + carbon credits, both of
                              which assume 100% sell-through
══════════════════════════════════════════════════ */
(() => {
  const $ = (id) => document.getElementById(id);
  const animalBtns   = document.querySelectorAll('.segmented [data-animal]');
  const scenarioBtns = document.querySelectorAll('.segmented [data-scenario]');
  const herdEl     = $('herd');
  const herdOut    = $('herdOut');
  const tariffEl   = $('tariff');
  const currencyEl = $('currency');
  const advForm    = $('advForm');
  const root       = $('calcResults2');

  if (!herdEl || !tariffEl || !root) return;

  const out = {
    biogas:  $('biogasOut'),  kwh: $('kwhOut'),
    solidKg: $('solidKgOut'), liquidL: $('liquidLOut'),
    opex:    $('opexOut'),    opexCur: $('opexCur'),
    reco:    $('recoModel'),  recoHint: $('recoHint'),
    elec:    $('elecOut'),    solid: $('solidOut'),
    liquid:  $('liquidOut'),  carbon: $('carbonOut'),
    elecBar: $('elecBar'),    solidBar: $('solidBar'),
    liquidBar: $('liquidBar'), carbonBar: $('carbonBar'),
    total:   $('totalOut'),   totalCur: $('totalCur'),
    life:    $('lifeOut'),    lifeCur: $('lifeCur'),
    payback: $('paybackOut'),
    netSub:  $('netBreakdown'),
    derived: $('advDerived'),
  };

  const t = bnT;
  const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : '{' + k + '}'));

  // ── Fixed plant constants (from the techno-economic model) ──
  const UNIT = {
    label:     'BN-108',
    tankM3:    108,
    priceUSD:  35000,   // production price
    freeboard: 0.18,
  };
  const SLURRY_TS        = 0.10;
  const VS_DESTRUCTION   = 0.50;
  const SOLID_SELLABLE   = 0.65;
  const CH4_KWH_PER_M3   = 10;
  const CARBON_T_PER_TPD = 80;
  const WATER_USD_M3     = 0.40;
  const LABOUR_USD       = 2000;
  const ADMIN_USD        = 1000;
  const MAINT_RATE       = 0.025;
  const INSURANCE_RATE   = 0.008;
  const LIFESPAN         = 15;

  const animalManure = { cow: 20, buffalo: 25, pig: 5, mixed: 16 };
  const sym   = { USD: 'USD', GEL: 'GEL', EUR: 'EUR' };
  const rates = { USD: 1, GEL: 2.63, EUR: 0.92 };

  const state = {
    animal: 'cow', herd: 100, currency: 'GEL', scenario: 'conservative',
    tariff: 0.14, manure: 20, ts: 25, vs: 80, ch4Yield: 225, ch4Share: 58,
    gensetEff: 38, parasitic: 10, hrt: 25,
    solidPrice: 0.89, liquidPrice: 0.04, carbonPrice: 26.3, opDays: 330,
  };

  const A = { biogas:0, kwh:0, solidKg:0, liquidL:0, elec:0, solid:0, liquid:0,
              carbon:0, revenue:0, opex:0, net:0, capex:0, life:0, payYrs:0 };
  let target = { ...A };
  let raf = null;

  const money = (n) => Math.round(n).toLocaleString(undefined, { maximumFractionDigits: 0 });

  function fmtPayback(yrs) {
    if (!isFinite(yrs) || yrs <= 0) return '—';
    if (yrs < 1) return '≈ ' + Math.max(1, Math.round(yrs * 12)) + ' ' + t('calc.unit.mo', 'mo');
    return yrs.toFixed(1) + ' ' + t('calc.unit.yrs', 'yrs');
  }

  function model() {
    const ts       = state.ts / 100;
    const vs       = state.vs / 100;
    const ch4Share = state.ch4Share / 100;
    const eff      = state.gensetEff / 100;
    const keep     = 1 - state.parasitic / 100;

    const workingM3    = UNIT.tankM3 * (1 - UNIT.freeboard);
    const slurryPerDay = workingM3 / Math.max(1, state.hrt);
    const tsLoad       = slurryPerDay * SLURRY_TS;
    const capTpd       = ts > 0 ? tsLoad / ts : 0;

    const vsPerT     = 1000 * ts * vs;
    const ch4PerT    = vsPerT * state.ch4Yield / 1000;
    const biogasPerT = ch4Share > 0 ? ch4PerT / ch4Share : 0;
    const kwhPerT    = ch4PerT * CH4_KWH_PER_M3 * eff * keep;
    const solidPerT  = (1000 * ts - vsPerT * VS_DESTRUCTION) * SOLID_SELLABLE;
    const slurryPerT = SLURRY_TS > 0 ? ts / SLURRY_TS : 0;
    const liquidPerT = Math.max(0, slurryPerT - solidPerT / 1000);
    const waterPerT  = Math.max(0, slurryPerT - 1);

    return { workingM3, slurryPerDay, capTpd, biogasPerT, kwhPerT, solidPerT, liquidPerT, waterPerT };
  }

  function paint() {
    if (out.biogas)  out.biogas.textContent  = A.biogas.toFixed(1);
    if (out.kwh)     out.kwh.textContent     = A.kwh.toFixed(1);
    if (out.solidKg) out.solidKg.textContent = A.solidKg.toFixed(1);
    if (out.liquidL) out.liquidL.textContent = money(A.liquidL);
    if (out.opex)    out.opex.textContent    = money(A.opex);
    if (out.elec)    out.elec.textContent    = money(A.elec);
    if (out.solid)   out.solid.textContent   = money(A.solid);
    if (out.liquid)  out.liquid.textContent  = money(A.liquid);
    if (out.carbon)  out.carbon.textContent  = money(A.carbon);
    if (out.total)   out.total.textContent   = money(A.net);
    if (out.life)    out.life.textContent    = money(A.life);
    if (out.payback) out.payback.textContent = fmtPayback(A.payYrs);

    if (out.netSub) {
      const c = sym[state.currency];
      out.netSub.textContent = fill(
        t('calc.net.sub', '{cur} {rev} revenue − {cur} {opex} running costs'),
        { cur: c, rev: money(A.revenue), opex: money(A.opex) }
      );
    }

    const mx = Math.max(A.elec, A.solid, A.liquid, A.carbon, 1);
    if (out.elecBar)   out.elecBar.style.width   = (A.elec   / mx * 100) + '%';
    if (out.solidBar)  out.solidBar.style.width  = (A.solid  / mx * 100) + '%';
    if (out.liquidBar) out.liquidBar.style.width = (A.liquid / mx * 100) + '%';
    if (out.carbonBar) out.carbonBar.style.width = (A.carbon / mx * 100) + '%';
  }

  function tick() {
    let moving = false;
    for (const k in target) {
      const tv = target[k];
      if (!isFinite(tv)) { A[k] = tv; continue; }
      const d = tv - A[k];
      if (Math.abs(d) > Math.abs(tv) * 0.002 + 0.01) { A[k] += d * 0.2; moving = true; }
      else A[k] = tv;
    }
    paint();
    raf = moving ? requestAnimationFrame(tick) : null;
  }
  function startAnim() {
    if (BN_REDUCED) { Object.assign(A, target); paint(); return; }
    if (raf == null) raf = requestAnimationFrame(tick);
  }

  function updateReco(units, processed, available, util) {
    if (out.reco) out.reco.textContent = units + ' × ' + UNIT.label + ' · $' + (units * UNIT.priceUSD).toLocaleString('en-US');
    if (out.recoHint) {
      out.recoHint.textContent = fill(
        t('calc.reco.dyn', 'Digesting {proc} of {avail} t/day · {util}% utilisation'),
        { proc: processed.toFixed(2), avail: available.toFixed(2), util: Math.round(util * 100) }
      );
    }
    const card = out.reco && out.reco.closest('.calc-reco');
    if (card) card.classList.toggle('reco-underused', util < 0.6);
  }

  function updateDerived(m) {
    if (!out.derived) return;
    const rows = [
      [t('calc.dv.work',   'Working volume'),      m.workingM3.toFixed(2) + ' m³'],
      [t('calc.dv.slurry', 'Slurry fed'),          m.slurryPerDay.toFixed(4) + ' m³/day'],
      [t('calc.dv.cap',    'Capacity per unit'),   m.capTpd.toFixed(5) + ' t manure/day'],
      [t('calc.dv.water',  'Dilution water'),      (m.capTpd * m.waterPerT).toFixed(5) + ' m³/day'],
      [t('calc.dv.gas',    'Biogas per t manure'), m.biogasPerT.toFixed(4) + ' m³'],
      [t('calc.dv.kwh',    'Net power per t'),     m.kwhPerT.toFixed(2) + ' kWh'],
      [t('calc.dv.solid',  'Solid fert. per t'),   m.solidPerT.toFixed(2) + ' kg'],
      [t('calc.dv.liquid', 'Liquid per t'),        m.liquidPerT.toFixed(4) + ' m³'],
    ];
    out.derived.innerHTML =
      '<span class="adv-derived-title">' + t('calc.dv.title', 'Derived from the values above') + '</span>' +
      rows.map(([k, v]) => `<span class="adv-derived-row"><b>${k}</b><i>${v}</i></span>`).join('');
  }

  function setCurrencyLabels() {
    const c = sym[state.currency];
    root.querySelectorAll('[data-cur]').forEach(e => { e.textContent = c; });
    [out.opexCur, out.totalCur, out.lifeCur].forEach(e => { if (e) e.textContent = c; });
  }

  function recalc() {
    const m    = model();
    const rate = rates[state.currency] || 1;
    const usd  = (v) => v / rate;

    const available = state.herd * state.manure / 1000;
    const units     = m.capTpd > 0 ? Math.max(1, Math.ceil(available / m.capTpd)) : 1;
    const processed = m.capTpd > 0 ? Math.min(available, units * m.capTpd) : 0;
    const util      = m.capTpd > 0 ? processed / (units * m.capTpd) : 0;
    const capexUSD  = units * UNIT.priceUSD;

    const biogas   = processed * m.biogasPerT;
    const netKWh   = processed * m.kwhPerT;
    const solidKg  = processed * m.solidPerT;
    const liquidM3 = processed * m.liquidPerT;
    const waterM3  = processed * m.waterPerT;

    const D = state.opDays;
    const elecUSD   = netKWh   * D * usd(state.tariff);
    const solidUSD  = solidKg  * D * usd(state.solidPrice);
    const liquidUSD = liquidM3 * 1000 * D * usd(state.liquidPrice);
    const carbonUSD = processed * CARBON_T_PER_TPD * usd(state.carbonPrice);

    const upside  = state.scenario === 'upside';
    const revUSD  = elecUSD + solidUSD + (upside ? liquidUSD + carbonUSD : 0);

    const opexUSD = capexUSD * (MAINT_RATE + INSURANCE_RATE)
                  + waterM3 * D * WATER_USD_M3
                  + LABOUR_USD * units + ADMIN_USD;

    const netUSD  = revUSD - opexUSD;
    const payYrs  = netUSD > 0 ? capexUSD / netUSD : NaN;
    const lifeUSD = netUSD * LIFESPAN - capexUSD;

    updateReco(units, processed, available, util);
    updateDerived(m);
    root.querySelectorAll('.stream.is-upside').forEach(li => li.classList.toggle('is-off', !upside));

    target = {
      biogas, kwh: netKWh, solidKg, liquidL: liquidM3 * 1000,
      elec: elecUSD * rate, solid: solidUSD * rate, liquid: liquidUSD * rate, carbon: carbonUSD * rate,
      revenue: revUSD * rate, opex: opexUSD * rate, net: netUSD * rate,
      capex: capexUSD * rate, life: lifeUSD * rate, payYrs,
    };
    startAnim();
  }

  function pick(btns, btn) {
    btns.forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
  }

  animalBtns.forEach(btn => btn.addEventListener('click', () => {
    pick(animalBtns, btn);
    state.animal = btn.dataset.animal;
    state.manure = animalManure[state.animal];
    if ($('manure')) $('manure').value = state.manure;
    recalc();
  }));
  scenarioBtns.forEach(btn => btn.addEventListener('click', () => {
    pick(scenarioBtns, btn);
    state.scenario = btn.dataset.scenario;
    recalc();
  }));

  function paintRange() {
    const p = (herdEl.value - herdEl.min) / (herdEl.max - herdEl.min) * 100;
    herdEl.style.background = `linear-gradient(90deg, var(--brand-500) ${p}%, var(--line) ${p}%)`;
  }
  herdEl.addEventListener('input', () => {
    state.herd = parseInt(herdEl.value || '0', 10);
    herdOut.textContent = state.herd.toString();
    paintRange();
    recalc();
  });
  tariffEl.addEventListener('input', () => {
    state.tariff = parseFloat(tariffEl.value || '0');
    recalc();
  });
  currencyEl.addEventListener('change', () => {
    const prev = rates[state.currency];
    const next = rates[currencyEl.value];
    const conv = (v, dp) => parseFloat(((v / prev) * next).toFixed(dp));
    state.tariff      = conv(state.tariff, 5);
    state.solidPrice  = conv(state.solidPrice, 4);
    state.liquidPrice = conv(state.liquidPrice, 5);
    state.carbonPrice = conv(state.carbonPrice, 2);
    state.currency    = currencyEl.value;
    tariffEl.value = state.tariff;
    if ($('solidPrice'))  $('solidPrice').value  = state.solidPrice;
    if ($('liquidPrice')) $('liquidPrice').value = state.liquidPrice;
    if ($('carbonPrice')) $('carbonPrice').value = state.carbonPrice;
    setCurrencyLabels();
    recalc();
  });
  advForm?.addEventListener('input', () => {
    const num = (id, fb) => { const el = $(id); const v = parseFloat(el && el.value); return isFinite(v) ? v : fb; };
    ['manure','ts','vs','ch4Yield','ch4Share','gensetEff','parasitic','hrt','solidPrice','liquidPrice','carbonPrice','opDays']
      .forEach(k => { state[k] = num(k, state[k]); });
    recalc();
  });

  // Copy-my-estimate
  const copyBtn = $('calcCopyBtn');
  const copyLbl = $('calcCopyLbl');
  copyBtn?.addEventListener('click', async () => {
    const c = sym[state.currency];
    const upside = state.scenario === 'upside';
    const units  = out.reco ? out.reco.textContent : UNIT.label;
    const lines = [
      `BioNova estimate, ${state.herd} ${state.animal}`,
      `Sizing: ${units}`,
      `⚡ Electricity:      ${money(target.elec)} ${c}/yr`,
      `🌱 Solid fertilizer: ${money(target.solid)} ${c}/yr`,
    ];
    if (upside) {
      lines.push(`💧 Liquid digestate: ${money(target.liquid)} ${c}/yr  (upside)`);
      lines.push(`🌍 Carbon credits:   ${money(target.carbon)} ${c}/yr  (upside)`);
    }
    lines.push(
      `─ Revenue:       ${money(target.revenue)} ${c}/yr`,
      `─ Running costs: ${money(target.opex)} ${c}/yr`,
      `─ Net income:    ${money(target.net)} ${c}/yr`,
      `Upfront (production price): ${money(target.capex)} ${c}`,
      `Pays for itself in: ${fmtPayback(target.payYrs)}`,
      `Case: ${upside ? 'conservative + upside' : 'conservative'}`
    );
    try { await navigator.clipboard.writeText(lines.join('\n')); } catch (_) { /* clipboard blocked */ }
    if (copyLbl) {
      copyLbl.textContent = t('calc.copied', 'Copied!');
      copyBtn.classList.add('is-copied');
      setTimeout(() => { copyLbl.textContent = t('calc.copy', 'Copy my estimate'); copyBtn.classList.remove('is-copied'); }, 1600);
    }
  });

  document.addEventListener('langchange', () => { setCurrencyLabels(); recalc(); });

  const seed = ['manure','ts','vs','ch4Yield','ch4Share','gensetEff','parasitic','hrt','solidPrice','liquidPrice','carbonPrice','opDays'];
  seed.forEach(id => { if ($(id)) $(id).value = state[id]; });

  herdOut.textContent = herdEl.value;
  paintRange();
  setCurrencyLabels();
  recalc();
})();


/* ══════════════════════════════════════════════════
   HERO PARTICLE SYSTEM
   Cinematic fireflies, spores, motes + ring pulses
   Scoped to #heroParticles canvas inside #hero
   Auto-pauses via IntersectionObserver when off-screen
══════════════════════════════════════════════════ */
(function heroParticles() {
  const canvas = document.getElementById('heroParticles');
  const heroEl = document.getElementById('hero');
  if (!canvas || !heroEl || BN_REDUCED) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles, rings, frame = 0, lastRing = 0, active = true;

  // ── Weighted color palette ──────────────────────
  const PAL = [
    { r:62,  g:207, b:106, w:38 }, // spring green  — most common
    { r:100, g:220, b:145, w:22 }, // teal green
    { r:168, g:230, b:191, w:18 }, // misty sage
    { r:45,  g:138, b:82,  w:12 }, // deep sage
    { r:201, g:168, b:76,  w:6  }, // warm gold      — rare
    { r:240, g:245, b:255, w:4  }, // star white     — rare
  ];
  const PAL_W = PAL.reduce((s, c) => s + c.w, 0);
  const col = () => {
    let r = Math.random() * PAL_W;
    for (const c of PAL) { r -= c.w; if (r <= 0) return c; }
    return PAL[0];
  };
  const rnd = (a, b) => a + Math.random() * (b - a);

  // ── Canvas matches hero element size ───────────
  const resize = () => {
    W = canvas.width  = heroEl.offsetWidth  || window.innerWidth;
    H = canvas.height = heroEl.offsetHeight || window.innerHeight;
  };

  // ── Particle factories ──────────────────────────

  // Fireflies: large glowing orbs, drift upward slowly
  const makeFF = () => {
    const c = col(), big = Math.random() < 0.06;
    const r = big ? rnd(3, 5.5) : rnd(0.9, 2.8);
    return {
      k:'ff', x:rnd(0,W), y:rnd(H*.2,H*1.05),
      r, vx:rnd(-.16,.16), vy:rnd(-.28,-.75),
      a:0, aT:rnd(.22, big?.5:.78), aS:rnd(.003,.010), fading:false,
      c, life:0, max:rnd(220,500), glow:big?rnd(16,34):rnd(5,16),
      sP:rnd(0,Math.PI*2), sF:rnd(.016,.042), sA:rnd(.004,.015),
    };
  };

  // Spores: fast-rising tiny sparks
  const makeSP = () => {
    const c = col();
    return {
      k:'sp', x:rnd(0,W), y:rnd(H*.55,H*1.08),
      r:rnd(.5,1.7), vx:rnd(-.07,.07), vy:rnd(-.55,-1.3),
      a:0, aT:rnd(.15,.52), aS:rnd(.005,.016), fading:false,
      c, life:0, max:rnd(110,250), glow:rnd(3,10),
      sP:rnd(0,Math.PI*2), sF:rnd(.04,.09), sA:rnd(.003,.012),
    };
  };

  // Motes: slow ambient drift
  const makeMO = () => ({
    k:'mo', x:rnd(-20,W+20), y:rnd(H*.08,H*.82),
    r:rnd(.3,1.1), vx:rnd(-.22,.22), vy:rnd(-.1,.1),
    a:0, aT:rnd(.06,.24), aS:rnd(.002,.006), fading:false,
    c:{r:62,g:207,b:106}, life:0, max:rnd(450,950), glow:rnd(8,22),
    sP:rnd(0,Math.PI*2), sF:rnd(.005,.014), sA:rnd(.01,.03),
  });

  // Ring pulses
  const makeRing = () => ({
    x:rnd(W*.15,W*.85), y:rnd(H*.35,H*.8),
    r:rnd(18,55), maxR:rnd(110,280),
    a:rnd(.04,.11), spd:rnd(.38,1.1),
    c: Math.random() < .18 ? {r:201,g:168,b:76} : {r:62,g:207,b:106},
  });

  // ── Spawn full initial pool ─────────────────────
  const spawnAll = (n = 90) => {
    particles = [];
    for (let i=0; i<n*.50|0; i++) { const p=makeFF(); p.life=Math.random()*p.max*.8; particles.push(p); }
    for (let i=0; i<n*.30|0; i++) { const p=makeSP(); p.life=Math.random()*p.max*.5; particles.push(p); }
    for (let i=0; i<n*.20|0; i++) { const p=makeMO(); p.life=Math.random()*p.max*.6; particles.push(p); }
    rings = [];
    for (let i=0; i<3; i++) { const rg=makeRing(); rg.r+=rg.maxR*Math.random()*.4; rings.push(rg); }
  };

  const reborn = k => {
    const p = k==='ff' ? makeFF() : k==='sp' ? makeSP() : makeMO();
    p.y = rnd(H*.85, H*1.05); // respawn from bottom edge
    return p;
  };

  // ── Draw particle (3-layer radial bloom) ────────
  const drawP = p => {
    if (p.a < .005) return;
    const {r, g, b} = p.c;
    ctx.save();
    ctx.globalAlpha = p.a;

    // Outer bloom
    const bloom = ctx.createRadialGradient(p.x,p.y,0, p.x,p.y, p.r+p.glow*1.9);
    bloom.addColorStop(0,    `rgba(${r},${g},${b},0.55)`);
    bloom.addColorStop(0.35, `rgba(${r},${g},${b},0.16)`);
    bloom.addColorStop(0.75, `rgba(${r},${g},${b},0.04)`);
    bloom.addColorStop(1,    `rgba(${r},${g},${b},0)`);
    ctx.beginPath(); ctx.arc(p.x,p.y, p.r+p.glow*1.9, 0, Math.PI*2);
    ctx.fillStyle = bloom; ctx.fill();

    // Inner halo
    const halo = ctx.createRadialGradient(p.x,p.y,0, p.x,p.y, p.r+p.glow);
    halo.addColorStop(0,   `rgba(${r},${g},${b},0.90)`);
    halo.addColorStop(0.5, `rgba(${r},${g},${b},0.32)`);
    halo.addColorStop(1,   `rgba(${r},${g},${b},0)`);
    ctx.beginPath(); ctx.arc(p.x,p.y, p.r+p.glow, 0, Math.PI*2);
    ctx.fillStyle = halo; ctx.fill();

    // Solid core
    ctx.beginPath(); ctx.arc(p.x,p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle  = `rgba(${r},${g},${b},1)`;
    ctx.shadowBlur = p.r * 4;
    ctx.shadowColor= `rgba(${r},${g},${b},0.85)`;
    ctx.fill();
    ctx.restore();
  };

  // ── Draw expanding ring ─────────────────────────
  const drawRing = rg => {
    const prog = rg.r / rg.maxR;
    const a    = rg.a * (1-prog) * (1-prog);
    if (a < .003) return;
    const {r,g,b} = rg.c;
    ctx.save();
    ctx.globalAlpha  = a;
    ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI*2);
    ctx.strokeStyle  = `rgba(${r},${g},${b},1)`;
    ctx.lineWidth    = Math.max(0.3, 1.6 * (1-prog));
    ctx.shadowBlur   = 14;
    ctx.shadowColor  = `rgba(${r},${g},${b},0.6)`;
    ctx.stroke();
    ctx.restore();
  };

  // ── Main animation loop ─────────────────────────
  const loop = () => {
    requestAnimationFrame(loop);
    if (!active) return;

    ctx.clearRect(0, 0, W, H);
    frame++;

    // Update rings
    rings.forEach((rg, i) => {
      rg.r += rg.spd;
      if (rg.r > rg.maxR) { rings[i] = makeRing(); return; }
      drawRing(rg);
    });
    // Occasionally spawn a new ring
    if (frame - lastRing > (180 + Math.random() * 200 | 0)) {
      if (rings.length < 8) rings.push(makeRing());
      lastRing = frame;
    }

    // Update particles
    particles.forEach((p, i) => {
      // Alpha lifecycle
      p.a = p.fading
        ? Math.max(p.a - p.aS * 0.65, 0)
        : Math.min(p.a + p.aS, p.aT);

      p.life++;
      if (p.life > p.max * 0.74) p.fading = true;
      if (p.life > p.max || (p.fading && p.a <= 0.005)) {
        particles[i] = reborn(p.k);
        return;
      }

      // Organic movement with sinusoidal sway
      p.vx += Math.sin(p.life * p.sF + p.sP) * p.sA;
      p.vx *= 0.994; // gentle drag
      p.x  += p.vx;
      p.y  += p.vy;

      // Motes: extra gentle bob
      if (p.k === 'mo') {
        p.vy += Math.cos(p.life * 0.018) * 0.0018;
        p.vy *= 0.998;
      }

      drawP(p);
    });
  };

  // ── IntersectionObserver: pause when off-screen ─
  new IntersectionObserver(
    entries => { active = entries[0].isIntersecting; },
    { threshold: 0.05 }
  ).observe(heroEl);

  // ── Mouse: scatter fireflies near cursor ────────
  heroEl.addEventListener('mousemove', e => {
    if (particles.length >= 130 || Math.random() > 0.045) return;
    const rect = heroEl.getBoundingClientRect();
    const p = makeFF();
    p.x  = e.clientX - rect.left + rnd(-25, 25);
    p.y  = e.clientY - rect.top  + rnd(-25, 25);
    p.vy = rnd(-0.5, -1.1);
    p.aT = rnd(0.35, 0.70);
    particles.push(p);
  });

  // ── Touch: spore trail on drag ───────────────────
  heroEl.addEventListener('touchmove', e => {
    const rect = heroEl.getBoundingClientRect();
    const t = e.touches[0];
    for (let i = 0; i < 4; i++) {
      if (particles.length >= 145) break;
      const s = makeSP();
      s.x  = t.clientX - rect.left + rnd(-18, 18);
      s.y  = t.clientY - rect.top  + rnd(-10, 10);
      s.vy = rnd(-0.7, -1.6);
      s.aT = rnd(0.4, 0.8);
      particles.push(s);
    }
  }, { passive: true });

  // ── Init ────────────────────────────────────────
  resize();
  spawnAll(90);
  loop();

  let rT; window.addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { resize(); spawnAll(90); }, 150); });

})(); // end heroParticles


/* ══════════════════════════════════════════════════
   BACK-TO-TOP
══════════════════════════════════════════════════ */
(() => {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 600), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: BN_REDUCED ? 'auto' : 'smooth' }));
})();


/* ══════════════════════════════════════════════════
   SCROLL SPY — highlight active nav link
══════════════════════════════════════════════════ */
(() => {
  const links = Array.from(document.querySelectorAll('.site-nav ul a[href^="#"]'));
  const sections = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if (!sections.length) return;
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle('nav-active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  sections.forEach(s => spy.observe(s));
})();


/* ══════════════════════════════════════════════════
   TYPING SLOGAN — cycles the hero phrases
══════════════════════════════════════════════════ */
(() => {
  const el = document.querySelector('#hero .slogan');
  if (!el) return;
  const SETS = window.BIONOVA_PHRASES || { en: [el.textContent] };
  let phrases = SETS[bnLang()] || SETS.en;
  el.textContent = phrases[0];
  if (BN_REDUCED) {
    document.addEventListener('langchange', e => { el.textContent = (SETS[e.detail.lang] || SETS.en)[0]; });
    return;
  }

  let idx = 0, ch = phrases[0].length, del = false, gen = 0;
  const later = (fn, ms, g) => setTimeout(() => { if (g === gen) fn(g); }, ms);

  function step(g) {
    const ph = phrases[idx];
    if (!del) {
      el.textContent = ph.slice(0, ++ch);
      if (ch >= ph.length) { del = true; return later(step, 2400, g); }
      return later(step, 46, g);
    }
    el.textContent = ph.slice(0, --ch);
    if (ch <= 0) { del = false; idx = (idx + 1) % phrases.length; return later(step, 350, g); }
    later(step, 22, g);
  }

  document.addEventListener('langchange', e => {
    phrases = SETS[e.detail.lang] || SETS.en;
    idx = 0; ch = 0; del = false; gen++;
    el.textContent = '';
    later(step, 200, gen);
  });
  del = true;
  later(step, 2400, gen);
})();


/* ══════════════════════════════════════════════════
   SDG TOOLTIP — screen-space
══════════════════════════════════════════════════ */
(() => {
  const tip = document.createElement('div');
  tip.className = 'sdg-screen-tip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  const place = n => { const r = n.getBoundingClientRect(); tip.style.left = (r.left + r.width / 2) + 'px'; tip.style.top = (r.bottom + 10) + 'px'; };
  document.querySelectorAll('.sdg-node').forEach(node => {
    const show = () => { if (!node.dataset.sdg) return; tip.textContent = node.dataset.sdg; place(node); tip.classList.add('visible'); };
    const hide = () => tip.classList.remove('visible');
    node.addEventListener('mouseenter', show); node.addEventListener('focus', show);
    node.addEventListener('mouseleave', hide); node.addEventListener('blur', hide);
  });
  window.addEventListener('scroll', () => tip.classList.remove('visible'), { passive: true });
})();


/* ─────────────────────────────────────────────
   Book a call — opens the Google Calendar booking page in a dialog.
   Google collects the name + email and sends the invite; no server needed.
───────────────────────────────────────────── */
(() => {
  const dlg   = document.getElementById('bookDialog');
  const frame = document.getElementById('bookFrame');
  const load  = document.getElementById('bookLoading');
  if (!dlg || !frame || typeof dlg.showModal !== 'function') return; // links still open the page in a new tab

  frame.addEventListener('load', () => { if (frame.src) load?.classList.add('is-done'); });

  document.querySelectorAll('[data-book]').forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault();
    const toggle = document.getElementById('nav-toggle');
    if (toggle) toggle.checked = false;
    if (!frame.src) frame.src = frame.dataset.src;
    dlg.showModal();
    document.documentElement.classList.add('book-open');
  }));

  const close = () => dlg.close();
  dlg.querySelector('.book-close')?.addEventListener('click', close);
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });   // click on the backdrop
  dlg.addEventListener('close', () => document.documentElement.classList.remove('book-open'));
})();

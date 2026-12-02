/* === SYNASTRIA: PRAWDZIWY PODGLĄD RAPORTU (AUTO-SCROLL Z KADRÓW) === */
(function () {
  'use strict';
  const BASE = '/kalkulator-synastrii/';
  const FALLBACK_MANIFEST = {
    couple: 'Zofia × Jakub',
    width: 940,
    files: Array.from({ length: 8 }, (_, i) => ({ file: `sample-report-${i + 1}.jpg`, height: i === 7 ? 1159 : 1600 }))
  };

  let manifestCache = null;
  let hideTimer = null;
  let rafId = null;
  let lastTs = 0;
  let userPaused = false;
  let hoverPaused = false;
  let endPauseUntil = 0;
  let accum = 0;

  function loadManifest() {
    if (manifestCache) return Promise.resolve(manifestCache);
    return fetch(`${BASE}sample-report-manifest.json?v=2.0`)
      .then((r) => (r.ok ? r.json() : FALLBACK_MANIFEST))
      .catch(() => FALLBACK_MANIFEST)
      .then((data) => { manifestCache = data && data.files ? data : FALLBACK_MANIFEST; return manifestCache; });
  }

  function ensurePortal() {
    let bd = document.getElementById('syn-sample-backdrop');
    let p = document.getElementById('syn-sample-portal');
    if (bd && p) return { bd, p };
    bd = document.createElement('div');
    bd.id = 'syn-sample-backdrop';
    bd.className = 'syn-no-print';
    p = document.createElement('div');
    p.id = 'syn-sample-portal';
    p.className = 'syn-no-print';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-label', 'Przykładowy podgląd raportu synastrii');
    p.innerHTML = `
      <div class="syn-sp-head">
        <div>
          <span class="syn-sp-kicker">PODGLĄD PEŁNEJ ANALIZY &bull; PRZYKŁADOWA PARA</span>
          <div class="syn-sp-title" id="syn-sp-title">Zofia &times; Jakub (7 Rozdziałów &bull; Ekran i PDF A4)</div>
        </div>
        <button type="button" class="syn-sp-close" id="syn-sp-close" aria-label="Zamknij">&times;</button>
      </div>
      <div class="syn-sample-viewport" id="syn-sp-viewport">
        <div class="syn-sp-loading">Ładowanie kadrów raportu...</div>
      </div>
      <div class="syn-sp-foot">
        <div class="syn-sp-foot-left">
          <button type="button" class="syn-sp-toggle" id="syn-sp-toggle">Pauza</button>
          <span class="syn-sp-hint">Zatrzymaj kursorem albo przewiń ręcznie</span>
        </div>
        <button type="button" class="syn-sp-cta" id="syn-sp-cta">Otwórz taki raport dla Was — 39 zł &rarr;</button>
      </div>`;
    document.body.appendChild(bd);
    document.body.appendChild(p);
    return { bd, p };
  }

  function initSamplePreview() {
    const trig = document.getElementById('syn-sample-preview-trigger');
    if (!trig || trig.dataset.bound === '1') return;
    trig.dataset.bound = '1';
    const { bd, p } = ensurePortal();
    const vp = p.querySelector('#syn-sp-viewport');
    const toggleBtn = p.querySelector('#syn-sp-toggle');
    const titleEl = p.querySelector('#syn-sp-title');

    function syncToggleLabel() {
      if (toggleBtn) toggleBtn.textContent = userPaused ? 'Wznów' : 'Pauza';
    }

    function stopScroll() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      lastTs = 0;
    }

    function tick(ts) {
      if (!p.classList.contains('is-open')) { stopScroll(); return; }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.08, (ts - lastTs) / 1000);
      lastTs = ts;
      if (!userPaused && !hoverPaused && vp) {
        const max = vp.scrollHeight - vp.clientHeight;
        if (max > 4) {
          if (vp.scrollTop >= max - 2) {
            if (!endPauseUntil) endPauseUntil = ts + 1400;
            else if (ts >= endPauseUntil) { vp.scrollTop = 0; endPauseUntil = 0; accum = 0; }
          } else {
            endPauseUntil = 0;
            accum += 52 * dt;
            if (accum >= 1) {
              const step = Math.floor(accum);
              accum -= step;
              vp.scrollTop = Math.min(max, vp.scrollTop + step);
            }
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    function renderImagesIfNeeded() {
      if (vp.dataset.loaded === '1') { vp.scrollTop = 0; return Promise.resolve(); }
      return loadManifest().then((m) => {
        if (titleEl && m.couple) titleEl.textContent = `${m.couple} (7 Rozdziałów • Ekran i PDF A4)`;
        const w = m.width || 940;
        vp.innerHTML = m.files.map((f, idx) =>
          `<img class="syn-sample-reel-img" src="${BASE}${f.file}" width="${w}" height="${f.height}" ${idx > 1 ? 'loading="lazy"' : ''} decoding="async" alt="Przykładowa karta raportu synastrii — strona ${idx + 1}" />`
        ).join('');
        vp.dataset.loaded = '1';
        vp.scrollTop = 0;
      });
    }

    function close() {
      stopScroll();
      p.classList.remove('is-open', 'is-modal');
      bd.classList.remove('is-open');
      trig.setAttribute('aria-expanded', 'false');
    }

    function open(asModal) {
      clearTimeout(hideTimer);
      userPaused = false;
      hoverPaused = false;
      endPauseUntil = 0;
      accum = 0;
      syncToggleLabel();
      if (asModal) {
        p.style.left = ''; p.style.top = '';
        p.classList.add('is-modal'); bd.classList.add('is-open');
      } else {
        p.classList.remove('is-modal'); bd.classList.remove('is-open');
        const r = trig.getBoundingClientRect();
        const pw = Math.min(560, window.innerWidth - 28);
        const ph = Math.min(540, window.innerHeight - 24);
        const left = Math.max(14, Math.min(window.innerWidth - pw - 14, r.left + r.width / 2 - pw / 2));
        const top = (r.top >= ph + 16) ? (r.top - ph - 10) : Math.min(window.innerHeight - ph - 14, r.bottom + 10);
        p.style.left = `${Math.round(left)}px`;
        p.style.top = `${Math.round(Math.max(12, top))}px`;
      }
      p.classList.add('is-open');
      trig.setAttribute('aria-expanded', 'true');
      renderImagesIfNeeded().then(() => { stopScroll(); rafId = requestAnimationFrame(tick); });
    }

    const canHover = () => window.matchMedia && window.matchMedia('(hover: hover)').matches && window.innerWidth > 768;
    trig.addEventListener('mouseenter', () => { if (canHover()) open(false); });
    trig.addEventListener('mouseleave', () => { if (canHover()) hideTimer = setTimeout(close, 220); });
    p.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    p.addEventListener('mouseleave', () => { if (canHover() && !p.classList.contains('is-modal')) hideTimer = setTimeout(close, 220); });
    trig.addEventListener('click', (e) => {
      e.preventDefault();
      if (p.classList.contains('is-open') && p.classList.contains('is-modal')) close();
      else open(true);
    });

    if (!p.dataset.eventsBound) {
      p.dataset.eventsBound = '1';
      vp.addEventListener('mouseenter', () => { hoverPaused = true; });
      vp.addEventListener('mouseleave', () => { hoverPaused = false; });
      vp.addEventListener('touchstart', () => { userPaused = true; syncToggleLabel(); }, { passive: true });
      vp.addEventListener('wheel', () => { if (!userPaused) { userPaused = true; syncToggleLabel(); } }, { passive: true });
      toggleBtn.addEventListener('click', () => { userPaused = !userPaused; syncToggleLabel(); });
      p.querySelector('#syn-sp-close').addEventListener('click', close);
      bd.addEventListener('click', close);
      p.querySelector('#syn-sp-cta').addEventListener('click', () => {
        close();
        const payBtn = document.getElementById('syn-paywall-checkout-btn');
        if (payBtn) payBtn.click();
      });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && p.classList.contains('is-open')) close(); });
    }
  }

  window.__INIT_SYN_SAMPLE_PREVIEW__ = initSamplePreview;
})();

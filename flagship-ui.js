(function () {
  'use strict';

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }

  function renderSynIcon(iconId, extraCls) {
    const cls = extraCls ? `syn-cross-icon ${extraCls}` : 'syn-cross-icon';
    return `<div class="${cls}"><svg width="1.15em" height="1.15em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#${escHtml(iconId)}"/></svg></div>`;
  }

  function renderSynCard(item) {
    const checkout = item.checkout ? ` data-luxe-checkout="${escHtml(item.checkout)}"` : '';
    return `
      <a href="${escHtml(item.href)}" class="syn-cross-card"${checkout}>
        ${renderSynIcon(item.icon)}
        <div class="syn-cross-text">
          <span class="syn-cross-title">${escHtml(item.title)}</span>
          <span class="syn-cross-desc">${escHtml(item.desc)}</span>
        </div>
        <span class="syn-cross-arrow">&rarr;</span>
      </a>
    `;
  }

  function initNavbarAndPopover() {
    const nav = document.getElementById('navbar');
    const onScroll = () => { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const trigger = document.getElementById('nav-calc-trigger');
    const popover = document.getElementById('calc-popover');
    if (!trigger || !popover) return;

    let closeTimer = null;
    let pinned = false;
    const setOpen = (open) => {
      clearTimeout(closeTimer);
      popover.classList.toggle('is-open', open);
      popover.setAttribute('aria-hidden', open ? 'false' : 'true');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) pinned = false;
    };
    const scheduleClose = () => {
      if (pinned) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => setOpen(false), 220);
    };

    trigger.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const willOpen = !popover.classList.contains('is-open') || !pinned;
      pinned = willOpen;
      setOpen(willOpen);
    });
    trigger.addEventListener('mouseenter', () => setOpen(true));
    trigger.addEventListener('mouseleave', scheduleClose);
    popover.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    popover.addEventListener('mouseleave', scheduleClose);
    popover.addEventListener('wheel', () => clearTimeout(closeTimer), { passive: true });
    popover.addEventListener('touchstart', () => clearTimeout(closeTimer), { passive: true });
    document.addEventListener('click', (e) => { if (!popover.contains(e.target) && !trigger.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  function initHeroQuickPreview(initialChart) {
    const form = document.getElementById('hero-quick-form');
    const dateInput = document.getElementById('hero-birth-date');
    const timeInput = document.getElementById('hero-birth-time');
    const cityInput = document.getElementById('hero-birth-city');
    const cityList = document.getElementById('neo-cities-list');
    const resetBtn = document.getElementById('hero-quick-reset');
    const out = document.getElementById('hero-quick-result');

    if (cityList && window.ACG_CITIES_DB && Array.isArray(window.ACG_CITIES_DB.allCities)) {
      cityList.innerHTML = window.ACG_CITIES_DB.allCities
        .map(c => `<option value="${escHtml(c.name)}"></option>`)
        .join('');
    }
    if (!form || !dateInput || !out || !window.FlagshipWheel) return;

    const fillTodayInputs = () => {
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      dateInput.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      if (timeInput) timeInput.value = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      if (cityInput) cityInput.value = 'Warszawa';
    };

    const renderTriadResult = (res) => {
      if (!res) return;
      out.hidden = false;
      const ascChip = res.hasTime && res.ascendant
        ? `<span class="neo-triad-chip">AC Ascendent: ${escHtml(res.ascendant.signName)} ${escHtml(res.ascendant.degStr)} (${escHtml(res.houseSystem)})</span>`
        : `<span class="neo-triad-chip">Bez godziny: osie AC/MC ukryte</span>`;
      out.innerHTML = `
        <div class="neo-quick-triad">
          <span class="neo-triad-chip">☉ Słońce: ${escHtml(res.sun.signName)} ${escHtml(res.sun.degStr)}</span>
          <span class="neo-triad-chip">☽ Księżyc: ${escHtml(res.moon.signName)} ${escHtml(res.moon.degStr)}</span>
          ${ascChip}
          <span class="neo-triad-chip">♀ Wenus: ${escHtml(res.venus.signName)} ${escHtml(res.venus.degStr)}</span>
          <span class="neo-triad-chip">${escHtml(res.cityName)}</span>
        </div>
      `;
    };

    fillTodayInputs();
    if (initialChart) renderTriadResult(initialChart);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = window.FlagshipWheel.setChart({
        date: dateInput.value,
        time: timeInput ? timeInput.value : '',
        city: cityInput ? cityInput.value : 'Warszawa'
      });
      if (!res) return;
      if (resetBtn) resetBtn.hidden = false;
      renderTriadResult(res);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        fillTodayInputs();
        const todayRes = window.FlagshipWheel.resetToday();
        resetBtn.hidden = true;
        renderTriadResult(todayRes);
      });
    }
  }

  function initMagazineEssays(essays) {
    const mount = document.getElementById('mag-essays-mount');
    const bar = document.getElementById('essay-filters');
    if (!mount || !bar || !Array.isArray(essays)) return;

    let filter = 'all';
    const render = () => {
      const list = filter === 'all' ? essays : essays.filter(e => e.cat === filter);
      const lead = list[0];
      const rest = list.slice(1);
      if (!lead) return;

      const listHtml = rest.length
        ? rest.map((e, idx) => `
            <a href="${escHtml(e.href)}" class="neo-mag-item">
              ${renderSynIcon(e.icon)}
              <div style="min-width:0;flex:1;">
                <div class="neo-mag-item-meta">0${idx + 2} &bull; ${escHtml(e.catLabel)} &bull; ${escHtml(e.time)}</div>
                <h3 class="neo-mag-item-title">${escHtml(e.title)}</h3>
              </div>
              <span class="syn-cross-arrow">&rarr;</span>
            </a>
          `).join('')
        : `<div class="neo-mag-item"><p style="margin:0;color:var(--muted);font-size:0.9rem;">Pełne archiwum kategorii znajdziesz w Redakcji Bloga.</p></div>`;

      mount.innerHTML = `
        <a href="${escHtml(lead.href)}" class="neo-mag-cover">
          <div class="neo-mag-photo">
            <img src="${escHtml(lead.image)}" alt="${escHtml(lead.title)}" loading="lazy">
          </div>
          <div class="neo-mag-cover-body">
            <div>
              <div class="neo-mag-item-meta" style="color:var(--champagne);margin-bottom:8px;">01 &bull; Cover Story &bull; ${escHtml(lead.catLabel)} &bull; ${escHtml(lead.time)}</div>
              <h3 style="font-family:var(--font-serif);font-size:1.55rem;line-height:1.25;color:var(--ivory);margin:0 0 10px;">${escHtml(lead.title)}</h3>
              <p style="margin:0;font-size:0.93rem;color:var(--muted);line-height:1.65;">${escHtml(lead.excerpt)}</p>
            </div>
            <span class="neo-essay-link" style="margin-top:12px;">Czytaj esej otwierający &rarr;</span>
          </div>
        </a>
        <div class="neo-mag-list">${listHtml}</div>
      `;
    };

    bar.querySelectorAll('[data-essay-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        filter = btn.getAttribute('data-essay-filter');
        bar.querySelectorAll('[data-essay-filter]').forEach(b => b.classList.toggle('is-active', b === btn));
        render();
      });
    });
    render();
  }

  function initZodiacFilter(signs) {
    const grid = document.getElementById('zodiac-matrix-grid');
    const bar = document.getElementById('zodiac-filters');
    if (!grid || !bar || !Array.isArray(signs)) return;

    let filter = 'all';
    const render = () => {
      const items = filter === 'all' ? signs : signs.filter(z => z.element === filter);
      grid.innerHTML = items.map(z => `
        <a class="neo-zodiac-card" href="${escHtml(z.href)}">
          ${renderSynIcon('zodiac-' + z.id)}
          <div style="min-width:0;">
            <h3 class="neo-zodiac-name">${escHtml(z.name)}</h3>
            <span class="neo-zodiac-meta">${escHtml(z.dates)}</span>
          </div>
        </a>
      `).join('');
    };

    bar.querySelectorAll('[data-zodiac-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        filter = btn.getAttribute('data-zodiac-filter');
        bar.querySelectorAll('[data-zodiac-filter]').forEach(b => b.classList.toggle('is-active', b === btn));
        render();
      });
    });
    render();
  }

  function initExtras() {
    const copyBtn = document.getElementById('copy-consult-btn');
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener('click', () => {
        const tpl = 'Temat: Konsultacja 1:1\nData urodzenia: RRRR-MM-DD\nGodzina: GG:MM (z aktu urodzenia)\nMiejscowość: ...\nCel analizy (urodzeniowy / synastria): ...';
        navigator.clipboard.writeText(tpl).then(() => {
          const orig = copyBtn.textContent;
          copyBtn.textContent = 'Skopiowano szablon zgłoszenia';
          setTimeout(() => { copyBtn.textContent = orig; }, 2200);
        }).catch(() => {});
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const t = document.querySelector(href);
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
      });
    });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); } });
      }, { threshold: 0.08 });
      document.querySelectorAll('.neo-reveal').forEach(el => obs.observe(el));
    } else {
      document.querySelectorAll('.neo-reveal').forEach(el => el.classList.add('is-visible'));
    }
  }

  function boot() {
    const data = window.NEO_FLAGSHIP_DATA || {};
    initNavbarAndPopover();
    const initialChart = typeof window.initFlagshipWheel === 'function' ? window.initFlagshipWheel() : null;
    initHeroQuickPreview(initialChart);
    initMagazineEssays(data.ESSAYS);
    initZodiacFilter(data.ZODIAC_SIGNS);
    initExtras();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

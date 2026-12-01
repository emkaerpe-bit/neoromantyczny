(function () {
  'use strict';
  const path = window.location.pathname || '';
  if (!/^\/blog\/prezent-dla-/i.test(path)) return;

  const STORAGE_KEY = 'neo_gift_slidein_seen_v1';
  const COOLDOWN_MS = 24 * 60 * 60 * 1000;
  const TRIGGER_PCT = 45;
  const HIDE_NEAR_END_PCT = 88;
  const CHECKOUT_URL = 'https://buy.stripe.com/dRmaEQbv34rJa4mdKWcwg07?utm_source=blog_slidein&utm_medium=cta';

  function isInCooldown() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && typeof parsed.ts === 'number' && (Date.now() - parsed.ts) < COOLDOWN_MS);
    } catch (_e) { return false; }
  }

  function recordSeen(action) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ts: Date.now(), action, slug: path })); } catch (_e) {}
  }

  function ensureCss() {
    if (document.getElementById('neo-gift-popup-css')) return;
    const link = document.createElement('link');
    link.id = 'neo-gift-popup-css';
    link.rel = 'stylesheet';
    link.href = '/blog/gift-popup.css?v=1';
    document.head.appendChild(link);
  }

  function isCookieBannerVisible() {
    const b = document.getElementById('neo-cookie-banner');
    return Boolean(b && !b.hidden && b.offsetParent !== null);
  }

  function mountPopup() {
    if (document.getElementById('neo-gift-slidein')) return null;
    const backdrop = document.createElement('div');
    backdrop.id = 'neo-gift-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    const box = document.createElement('aside');
    box.id = 'neo-gift-slidein';
    box.setAttribute('data-nosnippet', '');
    box.setAttribute('role', 'complementary');
    box.setAttribute('aria-label', 'Zodiakalny Prezentownik');

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'neo-gs-close';
    closeBtn.setAttribute('aria-label', 'Zamknij propozycję');
    closeBtn.textContent = '\u00D7';

    const body = document.createElement('div');
    body.className = 'neo-gs-body';

    const coverWrap = document.createElement('div');
    coverWrap.className = 'neo-gs-cover-wrap';
    const coverFrame = document.createElement('div');
    coverFrame.className = 'neo-gs-cover-frame';
    const cover = document.createElement('img');
    cover.className = 'neo-gs-cover';
    cover.src = '/hero_mockup.webp';
    cover.alt = 'Ok\u0142adka e-booka Zodiakalny Prezentownik';
    cover.width = 128;
    cover.height = 200;
    cover.loading = 'lazy';
    coverFrame.appendChild(cover);
    coverWrap.appendChild(coverFrame);

    const copy = document.createElement('div');
    copy.className = 'neo-gs-copy';
    const kicker = document.createElement('p');
    kicker.className = 'neo-gs-kicker';
    kicker.textContent = 'Zodiakalny Prezentownik \u2022 136 stron PDF';
    const title = document.createElement('h4');
    title.className = 'neo-gs-title';
    title.textContent = 'Przesta\u0144 zgadywa\u0107 i zacznij trafia\u0107!';
    const desc = document.createElement('p');
    desc.className = 'neo-gs-desc';
    desc.textContent = 'Poznaj sekret udanych prezent\u00F3w dla wszystkich 12 znak\u00F3w (dla Niej i dla Niego) i zapomnij o nietrafionych prezentach przez ca\u0142y rok.';
    copy.append(kicker, title, desc);

    const actions = document.createElement('div');
    actions.className = 'neo-gs-actions';
    const cta = document.createElement('a');
    cta.className = 'neo-gs-cta';
    cta.href = CHECKOUT_URL;
    cta.rel = 'nofollow noopener';
    cta.setAttribute('data-luxe-checkout', 'prezentownik');
    cta.textContent = 'Odbierz Prezentownik \u2022 37 z\u0142 \u2192';
    const meta = document.createElement('p');
    meta.className = 'neo-gs-meta';
    meta.textContent = 'Natychmiastowy dost\u0119p PDF \u2022 7 dni gwarancji';
    actions.append(cta, meta);

    body.append(coverWrap, copy, actions);
    box.append(closeBtn, body);
    document.body.append(backdrop, box);
    return { backdrop, box, closeBtn };
  }

  function init() {
    ensureCss();
    if (isInCooldown()) return;
    const ui = mountPopup();
    if (!ui) return;
    const article = document.querySelector('article') || document.querySelector('main');
    if (!article) return;

    let shownOnce = false, dismissed = false, rafPending = false;
    const setVisible = (v) => {
      ui.box.classList.toggle('is-visible', v);
      ui.backdrop.classList.toggle('is-visible', v);
      document.body.classList.toggle('neo-gift-popup-open', v);
    };
    const dismiss = () => { dismissed = true; setVisible(false); recordSeen('dismissed'); };

    ui.closeBtn.addEventListener('click', dismiss);
    ui.backdrop.addEventListener('click', dismiss);
    window.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#neo-gift-slidein .neo-gs-cta')) {
        dismissed = true; setVisible(false); recordSeen('clicked');
      }
    }, true);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && ui.box.classList.contains('is-visible')) dismiss();
    });

    const evaluateScroll = () => {
      rafPending = false;
      if (dismissed) return;
      const rect = article.getBoundingClientRect();
      const total = article.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const pct = Math.min(100, Math.max(0, Math.round(((window.scrollY - (rect.top + window.scrollY)) / total) * 100)));
      if (!shownOnce && pct >= TRIGGER_PCT && pct < HIDE_NEAR_END_PCT && !isCookieBannerVisible()) {
        shownOnce = true; setVisible(true); recordSeen('shown');
      } else if (shownOnce) setVisible(pct < HIDE_NEAR_END_PCT);
    };
    window.addEventListener('scroll', () => {
      if (!rafPending) { rafPending = true; requestAnimationFrame(evaluateScroll); }
    }, { passive: true });
    setTimeout(evaluateScroll, 450);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

(function() {
  'use strict';

  const _neoEsc = (x) => String(x || "").replace(/[&<>"']/g, (m) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));
  // biome-ignore lint/security/noSecrets: public Stripe Publishable Key designed for frontend
  const STRIPE_PK = 'pk_live_51UYWld665tgVOXNONMRtB5ENfc0M22rrNXL5BIRvTw4BNSt3oYOuUtIjFhT3mf6On5QJ3PqkYdMLKSSsESvdJQNA00phk5bG3f';
  let stripeInstance = null;
  let stripeElementsInstance = null;
  let paymentElement = null;
  let isStripeLoading = false;
  let isStripeReady = false;
  let activeProduct = 'prezentownik';
  let activeOrderBump = '';
  let activePromoCode = '';
  let activePromoDiscountGrosze = 0;
  let activePromoLabel = '';
  let isDeferredMode = false;
  let activeCallback = null;
  let activeChartHash = '';
  let activePairLabel = '';
  let activeChartParams = '';
  let modalEventsBound = false;
  let lastFocusedEl = null;

  const UNLOCKS_STORAGE_KEY = 'neo_chart_unlocks_v1';
  const LEGACY_UNLOCK_KEYS = ['neo_saturn_unlocked', 'neo_dispositor_unlocked', 'neo_acg_unlocked', 'neo_synastry_unlocked', 'neo_chiron_unlocked'];
  try {
    LEGACY_UNLOCK_KEYS.forEach((k) => { localStorage.removeItem(k); });
  } catch (e) {}

  function normLocToken(val) {
    const map = { 'ą':'a','ć':'c','ę':'e','ł':'l','ń':'n','ó':'o','ś':'s','ź':'z','ż':'z' };
    return String(val || '')
      .split('(')[0]
      .trim()
      .toLowerCase()
      .replace(/[ąćęłńóśźż]/g, (c) => map[c] || c)
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'pl';
  }

  function formatCoordsOrCity(city, lat, lon) {
    if (lat != null && lon != null && !isNaN(Number(lat)) && !isNaN(Number(lon))) {
      return Number(lat).toFixed(2) + ',' + Number(lon).toFixed(2);
    }
    return normLocToken(city);
  }

  function sha256Hex(str) {
    const bytes = typeof TextEncoder !== 'undefined'
      ? new TextEncoder().encode(String(str || ''))
      : Array.from(unescape(encodeURIComponent(String(str || ''))), (c) => c.charCodeAt(0));
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const bitLen = bytes.length * 8;
    const padLen = ((bytes.length + 9 + 63) >> 6) << 6;
    const msg = new Uint8Array(padLen);
    msg.set(bytes);
    msg[bytes.length] = 0x80;
    const view = new DataView(msg.buffer);
    view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padLen - 4, bitLen >>> 0, false);
    const w = new Uint32Array(64);
    const r = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < padLen; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = r(e, 6) ^ r(e, 11) ^ r(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = r(a, 2) ^ r(a, 13) ^ r(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map((x) => x.toString(16).padStart(8, '0')).join('');
  }

  const NeoChartLock = {
    buildHash(productKey, inputs) {
      const p = String(productKey || 'calc').replace(/[^a-z0-9_-]/gi, '').toLowerCase();
      const d = inputs || {};
      let raw;
      if (p === 'synastria' || p === 'moon_phase') {
        const dA = String(d.dateA || '').trim();
        const tA = String(d.timeA || '12:00').trim();
        const cA = formatCoordsOrCity(d.cityA, d.latA, d.lonA);
        const dB = String(d.dateB || '').trim();
        const tB = String(d.timeB || '12:00').trim();
        const cB = formatCoordsOrCity(d.cityB, d.latB, d.lonB);
        raw = `${p}|${dA}|${tA}|${cA}|${dB}|${tB}|${cB}`;
      } else {
        const dt = String(d.date || '').trim();
        const tm = String(d.time || '12:00').trim();
        const loc = formatCoordsOrCity(d.city, d.lat, d.lon);
        raw = `${p}|${dt}|${tm}|${loc}`;
      }
      return `${p}_${sha256Hex('neo_chart_v2|' + raw).slice(0, 32)}`;
    },
    readStore() {
      try {
        const raw = localStorage.getItem(UNLOCKS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return (parsed && typeof parsed === 'object') ? parsed : {};
      } catch (e) {
        return {};
      }
    },
    writeStore(store) {
      try { localStorage.setItem(UNLOCKS_STORAGE_KEY, JSON.stringify(store)); } catch (e) {}
    },
    clearProduct(productKey) {
      const st = this.readStore();
      delete st[productKey];
      this.writeStore(st);
    },
    getEntry(productKey, chartHash) {
      if (!productKey || !chartHash) return null;
      const st = this.readStore();
      const entry = st[productKey] && st[productKey][chartHash];
      const validShape = Boolean(
        entry &&
        typeof entry.pi === 'string' && /^pi_[a-zA-Z0-9_]+$/.test(entry.pi) &&
        typeof entry.token === 'string' && /^[a-f0-9]{64}$/i.test(entry.token) &&
        !/^([a-f0-9])\1+$/i.test(entry.token) &&
        typeof entry.ts === 'number' && entry.ts > 0 && entry.ts <= Date.now() + 60000
      );
      return validShape ? entry : null;
    },
    isUnlocked(productKey, chartHash) {
      try {
        const sp = new URLSearchParams(window.location.search);
        if (sp.get('reset') === '1' || sp.get('lock') === '1') {
          this.clearProduct(productKey);
          try {
            sp.delete('reset');
            sp.delete('lock');
            const qs = sp.toString();
            window.history.replaceState({}, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
          } catch (err) {}
          return false;
        }
      } catch (e) {}
      const entry = this.getEntry(productKey, chartHash);
      if (entry) {
        this.verifyIntegrityAsync(productKey, chartHash, entry);
      }
      return Boolean(entry);
    },
    _verifiedCache: new Set(),
    verifyIntegrityAsync(productKey, chartHash, entry, onResult) {
      const done = (ok, data) => {
        if (typeof onResult === 'function') {
          try { onResult(Boolean(ok), data || null); } catch (_e) {}
        }
      };
      try {
        if (['localhost', '127.0.0.1'].includes(window.location.hostname)) {
          done(true, entry);
          return;
        }
        const cacheKey = `${productKey}|${chartHash}|${entry.token}|${entry.orderBump || ''}`;
        if (this._verifiedCache.has(cacheKey)) {
          done(true, entry);
          return;
        }
        fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: 'check_token',
            paymentIntentId: entry.pi,
            product: productKey,
            orderBump: entry.orderBump || '',
            chartHash,
            unlockTs: entry.ts,
            unlockToken: entry.token
          })
        }).then((r) => {
          if (r.status === 400 || r.status === 402 || r.status === 403) {
            const st = this.readStore();
            if (st[productKey]) {
              delete st[productKey][chartHash];
              this.writeStore(st);
            }
            done(false, null);
            if (typeof onResult !== 'function') window.location.reload();
            return null;
          }
          return r.ok ? r.json() : null;
        }).then((data) => {
          if (!data) {
            done(false, null);
            return;
          }
          if (data.verified === false) {
            const st = this.readStore();
            if (st[productKey]) {
              delete st[productKey][chartHash];
              this.writeStore(st);
            }
            done(false, null);
            if (typeof onResult !== 'function') window.location.reload();
            return;
          }
          if (data.verified && data.unlockToken && data.unlockTs) {
            this.markUnlocked(productKey, chartHash, data);
            this._verifiedCache.add(`${productKey}|${chartHash}|${data.unlockToken}|${data.orderBump || ''}`);
            done(true, data);
            return;
          }
          done(false, null);
        }).catch(() => { done(false, null); });
      } catch (_e) { done(false, null); }
    },
    markUnlocked(productKey, chartHash, verifyData) {
      const targetHash = (verifyData && verifyData.chartHash) || chartHash;
      if (!productKey || !targetHash || !verifyData || !verifyData.verified) return false;
      if (!/^pi_[a-zA-Z0-9_]+$/.test(verifyData.paymentIntentId || '')) return false;
      if (!/^[a-f0-9]{64}$/i.test(verifyData.unlockToken || '')) return false;
      const rawDl = String(verifyData.downloadUrl || '');
      const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      const safeDl = (/^https:\/\//i.test(rawDl) || (isLocalHost && /^\/test-download\//.test(rawDl))) ? rawDl : '';
      const st = this.readStore();
      if (!st[productKey] || typeof st[productKey] !== 'object') st[productKey] = {};
      st[productKey][targetHash] = {
        pi: verifyData.paymentIntentId,
        token: verifyData.unlockToken,
        ts: Number(verifyData.unlockTs) || Date.now(),
        orderBump: verifyData.orderBump || '',
        downloadUrl: safeDl
      };
      this.writeStore(st);
      return true;
    },
    _proBundlePromises: {},
    loadProBundle(productKey, chartHash, lockEntry, isLoadedFn) {
      if (typeof isLoadedFn === 'function' && isLoadedFn()) {
        return Promise.resolve(true);
      }
      if (!productKey || !chartHash || !lockEntry || !lockEntry.pi || !lockEntry.token || !lockEntry.ts) {
        return Promise.resolve(false);
      }
      const cacheKey = `${productKey}|${chartHash}`;
      if (this._proBundlePromises[cacheKey]) return this._proBundlePromises[cacheKey];
      const endpoint = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
        ? '/.netlify/functions/get-pro-bundle'
        : '/api/pro-bundle';
      this._proBundlePromises[cacheKey] = fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: productKey,
          paymentIntentId: lockEntry.pi,
          chartHash,
          unlockTs: lockEntry.ts,
          unlockToken: lockEntry.token,
          orderBump: lockEntry.orderBump || ''
        })
      }).then((r) => (r.ok ? r.json() : null)).then((data) => {
        if (!data || !data.ok || typeof data.script !== 'string') return false;
        const s = document.createElement('script');
        s.textContent = data.script;
        document.head.appendChild(s);
        s.remove();
        return typeof isLoadedFn === 'function' ? Boolean(isLoadedFn()) : true;
      }).catch(() => false).finally(() => {
        delete this._proBundlePromises[cacheKey];
      });
      return this._proBundlePromises[cacheKey];
    }
  };
  window.NeoChartLock = NeoChartLock;

  const PRODUCTS_CONFIG = {
    'prezentownik': {
      tag: 'NATYCHMIASTOWY DOSTĘP (PDF)',
      title: 'Zodiakalny Prezentownik',
      sub: 'Praktyczny podręcznik trafionych prezentów dla 12 znaków zodiaku.',
      price: '47,00 PLN',
      btn: 'Zapłać 47,00 PLN i Odbierz E-book &rarr;',
      successHeading: 'Płatność zakończona pomyślnie!',
      successSub: 'Twój e-book Zodiakalny Prezentownik jest gotowy do pobrania.',
      // biome-ignore lint/security/noSecrets: public Stripe Payment Link URL
      directUrl: 'https://buy.stripe.com/dRmaEQbv34rJa4mdKWcwg07'
    },
    'synastria': {
      tag: 'PEŁNY RAPORT (7 ROZDZIAŁÓW)',
      title: 'Raport Synastrii Partnerskiej',
      sub: 'Kompletna analiza relacyjna dla Waszej pary + wersja PDF A4.',
      price: '50,00 PLN',
      btn: 'Zapłać 50,00 PLN i Odblokuj Raport &rarr;',
      successHeading: 'Raport został odblokowany!',
      successSub: 'Wszystkie 7 rozdziałów analizy partnerskiej jest już aktywnych.',
      unlockKey: 'neo_synastry_unlocked',
      // biome-ignore lint/security/noSecrets: public Stripe Payment Link URL
      directUrl: 'https://buy.stripe.com/aFa28k1Ut3nF6SadKWcwg0a'
    },
    'astrokartografia': {
      tag: 'ATLAS ASTROKARTOGRAFICZNY',
      title: 'Pełny Raport Relokacyjny',
      sub: 'Dostęp do wszystkich linii planetarnych i stref mocy.',
      price: '39,00 PLN',
      btn: 'Zapłać 39,00 PLN i Odblokuj Atlas &rarr;',
      successHeading: 'Atlas został odblokowany!',
      successSub: 'Wszystkie strefy relokacji są aktywne na mapie.',
      unlockKey: 'neo_acg_unlocked',
      directUrl: 'https://buy.stripe.com/cNi8wI2YxaQ7a4meP0cwg0b'
    },
    'dyspozytorzy': {
      tag: 'ARCHITEKTURA PODŚWIADOMOŚCI',
      title: 'Raport Władcy Horoskopu',
      sub: 'Pełna matryca łańcuchów dyspozycji i protokół zasilania władcy.',
      price: '29,00 PLN',
      btn: 'Zapłać 29,00 PLN i Odbierz Raport &rarr;',
      successHeading: 'Raport został odblokowany!',
      successSub: 'Analiza psychologii głębi i władcy horoskopu jest gotowa.',
      unlockKey: 'neo_dispositor_unlocked',
      // biome-ignore lint/security/noSecrets: public Stripe Payment Link URL
      directUrl: 'https://buy.stripe.com/bJeeV67eN0bt7We4amcwg04'
    },
    'saturn': {
      tag: 'THE CHRONOS PROTOCOL • ZAMKNIĘTY RAPORT TRANSFORMACJI',
      title: 'Protokół Przetrwania Powrotu Saturna',
      sub: 'Indywidualna instrukcja przejścia tranzytu 28–30 r.ż., kalendarz 3 fal i Kodeks Rezyliencji.',
      price: '47,00 PLN',
      btn: 'Zapłać 47,00 PLN i Odblokuj Raport &rarr;',
      successHeading: 'Raport został odblokowany!',
      successSub: 'Wszystkie 5 rozdziałów Protokołu Chronosa jest już aktywnych.',
      unlockKey: 'neo_saturn_unlocked',
      // biome-ignore lint/security/noSecrets: public Stripe Payment Link URL
      directUrl: 'https://buy.stripe.com/bJecMY8iRe2jdgy9uGcwg03'
    },
    'solariusz': {
      tag: 'SOLARIUSZ ROCZNY • PROFEKCJA I RELOKACJA',
      title: 'Pełny Raport Solariusza (Solar Return)',
      sub: 'Prognoza 12 miesięcy, Władca Roku wg Dorotheusa, aspekty do Radixu i mapa 4 przesileń roku.',
      price: '39,00 PLN',
      btn: 'Zapłać 39,00 PLN i Odblokuj Raport &rarr;',
      successHeading: 'Raport został odblokowany!',
      successSub: 'Wszystkie 6 rozdziałów Solariusza jest już aktywnych.',
      unlockKey: 'neo_solar_unlocked'
    },
    'moon_phase': {
      tag: 'ANALIZA FAZ KSIĘŻYCA W RELACJI',
      title: 'Sprawdź czy Wasze Księżyce tworzą razem Pełnię',
      sub: 'Poznaj ukryte potrzeby Waszych Księżyców oraz odblokuj kartę wyniku w formacie PNG.',
      price: '17,00 PLN',
      btn: 'Zapłać 17,00 PLN i Odblokuj Wynik &rarr;',
      successHeading: 'Raport Księżycowy odblokowany!',
      successSub: 'Wasze tarcze Księżyca, opis dopasowania i plakat 9:16 są już gotowe poniżej.',
      unlockKey: 'neo_moon_unlocked'
    }
  };

  const ORDER_BUMPS_CONFIG = {
    'prezentownik_bump': {
      allowedFor: ['synastria', 'moon_phase', 'astrokartografia'],
      kicker: 'JEDNORAZOWY DODATEK DO ZAMÓWIENIA • OSZCZĘDZASZ 20 ZŁ',
      title: 'Dodaj e-book „Zodiakalny Prezentownik” (PDF, 136 str.)',
      desc: 'Przyszykuj się na Walentynki z Zodiakalnym Prezentownikiem i pożegnaj nietrafione prezenty.',
      cover: '/hero_mockup.webp',
      amountGrosze: 2700,
      oldPrice: '47,00 PLN',
      price: '27,00 PLN',
      omnibus: 'Najniższa cena e-booka z ostatnich 30 dni przed obniżką: 47,00 PLN.',
      shortLabel: 'Zodiakalny Prezentownik (PDF)'
    }
  };

  function getMoonPhaseCreditEntry() {
    try {
      const store = NeoChartLock.readStore();
      const map = store && store.moon_phase;
      if (!map || typeof map !== 'object') return null;
      const keys = Object.keys(map);
      for (let i = 0; i < keys.length; i++) {
        const ch = keys[i];
        const entry = NeoChartLock.getEntry('moon_phase', ch);
        if (entry) {
          return {
            pi: entry.pi,
            token: entry.token,
            ts: entry.ts,
            chartHash: ch,
            orderBump: entry.orderBump || ''
          };
        }
      }
    } catch (_e) {}
    return null;
  }

  function getProductAmountGrosze(productKey) {
    const prod = PRODUCTS_CONFIG[productKey] || PRODUCTS_CONFIG['prezentownik'];
    const num = parseFloat(String(prod.price || '0').replace(',', '.')) || 0;
    const base = Math.round(num * 100);
    if (productKey === 'synastria' && getMoonPhaseCreditEntry()) {
      return Math.max(100, base - 1700);
    }
    return base;
  }

  function getActiveBumpConfig() {
    const cfg = activeOrderBump ? ORDER_BUMPS_CONFIG[activeOrderBump] : null;
    return (cfg && cfg.allowedFor.includes(activeProduct)) ? cfg : null;
  }

  function getCurrentTotalGrosze() {
    const bump = getActiveBumpConfig();
    const baseTotal = getProductAmountGrosze(activeProduct) + (bump ? bump.amountGrosze : 0);
    return activePromoCode ? Math.max(200, baseTotal - activePromoDiscountGrosze) : baseTotal;
  }

  function formatPln(grosze) {
    return (Number(grosze || 0) / 100).toFixed(2).replace('.', ',') + ' PLN';
  }

  function ensureModalCssLoaded() {
    if (document.querySelector('link[href*="luxe-checkout.css"]') || document.getElementById('neo-luxe-checkout-css')) return;
    const l = document.createElement('link');
    l.id = 'neo-luxe-checkout-css';
    l.rel = 'stylesheet';
    l.href = '/luxe-checkout.css?v=7.0';
    document.head.appendChild(l);
  }

  function ensureModalMounted() {
    ensureModalCssLoaded();
    if (document.getElementById('luxe-stripe-modal')) {
      if (!modalEventsBound) bindModalEvents();
      return;
    }

    const modalHtml = `
    <div class="luxe-modal-backdrop" id="luxe-stripe-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="luxe-modal-heading">
      <div class="luxe-modal-card">
        <button type="button" class="luxe-modal-close" id="luxe-stripe-modal-close" aria-label="Zamknij">&times;</button>
        
        <div id="luxe-checkout-body">
          <div class="luxe-card-tag" id="luxe-modal-tag">BEZPOŚREDNIA PŁATNOŚĆ</div>
          <h3 class="luxe-card-heading" id="luxe-modal-heading">Zodiakalny Prezentownik</h3>
          <p class="luxe-card-sub" id="luxe-modal-sub">Dostęp natychmiast po opłaceniu.</p>
          
          <div id="luxe-modal-promo" style="display:none;margin:0 0 0.65rem;padding:0.42rem 0.75rem;border-radius:0.6rem;background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.32);font-family:'JetBrains Mono',monospace;font-size:10.5px;color:#F5E4A0;line-height:1.4;"></div>

          <div class="luxe-order-summary">
            <div class="luxe-order-left">
              <div id="luxe-modal-pair" class="luxe-modal-pair" style="display:none;"></div>
              <span class="luxe-onetime-pill">JEDNORAZOWO &bull; ZERO SUBSKRYPCJI</span>
              <div id="luxe-order-breakdown" class="luxe-order-lines" style="display:none;"></div>
            </div>
            <div class="luxe-order-right">
              <span class="luxe-badge-price" id="luxe-modal-price">47,00 PLN</span>
            </div>
          </div>

          <div id="luxe-order-bump-slot" style="display:none;"></div>

          <div class="luxe-promo-wrap" id="luxe-promo-wrap">
            <div class="luxe-promo-row">
              <input type="text" id="luxe-promo-input" class="luxe-promo-input" placeholder="Kod promocyjny (opcjonalnie)" maxlength="40" autocomplete="off" spellcheck="false" aria-label="Kod promocyjny" />
              <button type="button" id="luxe-promo-apply-btn" class="luxe-promo-btn">Zastosuj</button>
            </div>
            <div id="luxe-promo-status" class="luxe-promo-status" style="display:none;"></div>
          </div>

          <div id="luxe-email-wrap" class="luxe-email-wrap" style="display:none;">
            <label for="luxe-customer-email" class="luxe-email-label">E-mail do kopii e-booka PDF (opcjonalnie)</label>
            <input type="email" id="luxe-customer-email" class="luxe-email-input" placeholder="np. anna@example.com" autocomplete="email" inputmode="email" maxlength="120" />
            <div class="luxe-email-hint">Link PDF wyświetli się od razu po płatności — jeśli podasz adres, wyślemy też kopię na maila.</div>
          </div>

          <div id="luxe-stripe-loader" class="luxe-stripe-loader">
            <div class="luxe-stripe-spinner"></div>
            <span>Ładowanie bezpiecznej kasy BLIK / Karta...</span>
          </div>

          <div id="luxe-payment-element-mount"></div>
          <label id="luxe-send-email-wrap" class="luxe-send-email-check" style="display:none;">
            <input type="checkbox" id="luxe-send-email-cb" />
            <span>Wyślij mi link do raportu PDF na maila wraz z potwierdzeniem płatności</span>
          </label>
          <div id="luxe-stripe-error"></div>

          <button type="button" id="luxe-stripe-submit-btn" class="luxe-btn-submit" style="display:none;">
            <span id="luxe-submit-label">Zapłać i Odbierz &rarr;</span>
          </button>
          <div id="luxe-local-sim-box" class="luxe-test-env-banner" style="display:none;">
            <div class="luxe-test-env-pill">TRYB TESTOWY LOCALHOST &bull; ZERO OPŁATY</div>
            <button type="button" id="luxe-local-sim-pay" class="luxe-btn-test">
              Symuluj płatność testową 0 zł &rarr;
            </button>
          </div>
          <div id="luxe-modal-omnibus" style="display:none;margin-top:0.45rem;text-align:center;font-size:10.5px;color:rgba(250,248,245,0.46);"></div>

          <div class="luxe-antifear-box">
            <div><span>&#10003;</span> <strong>Jednorazowa opłata bez abonamentu</strong> — karta nie jest zapisywana do cyklicznych opłat.</div>
            <div><span>&#10003;</span> <strong>Natychmiastowy dostęp po opłaceniu</strong> — po zatwierdzeniu BLIK-a strona sama wraca i odblokowuje pełny raport / pobieranie PDF.</div>
            <div><span>&#10003;</span> <strong>Pomoc w razie problemów</strong> — gdyby cokolwiek poszło nie tak, napisz na <a href="mailto:kontakt@neoromantyczny.pl">kontakt@neoromantyczny.pl</a> (odpowiadamy do 24h).</div>
          </div>

          <div class="luxe-stripe-footer">
            <svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg>SSL 256-bit • Szyfrowane płatności Stripe.com<br>
            <span style="font-size:0.73rem;opacity:0.86;line-height:1.5;display:inline-block;margin-top:0.25rem;">Sprzedawca: Michał Krupiński, Neoromantyczny &bull; Pomoc: <a href="mailto:kontakt@neoromantyczny.pl" style="color:#C9A84C;text-decoration:underline;">kontakt@neoromantyczny.pl</a> &bull; <a href="/polityka-prywatnosci/" style="color:#C9A84C;text-decoration:underline;">Polityka Prywatności</a></span>
          </div>
        </div>

        <div id="luxe-checkout-success" style="display:none;text-align:center;padding:1.5rem 0.5rem;">
          <div style="font-size:42px;margin-bottom:0.75rem;color:#C9A84C;"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><polygon points="15.5,4 17.3,14.2 25.5,16 17.3,17.8 15.5,28 13.7,17.8 5.5,16 13.7,14.2" stroke-width="1.25" fill="currentColor" fill-opacity="0.18"/><path d="M10.8 11.3l9.4 9.4M20.2 11.3l-9.4 9.4" stroke-width="0.85" opacity="0.75"/><circle cx="24.5" cy="7.5" r="1.1" stroke="none" fill="currentColor"/></svg></div>
          <h3 class="luxe-card-heading" id="luxe-success-heading" style="font-size:1.5rem;">Płatność zakończona!</h3>
          <p class="luxe-card-sub" id="luxe-success-sub" style="margin-bottom:1.5rem;">Twój dostęp został aktywowany.</p>
          <a href="/success" id="luxe-success-download-btn" class="luxe-btn-download">
            Pobierz Materiały &rarr;
          </a>
          <a href="#" id="luxe-success-bump-btn" class="luxe-btn-download" style="display:none;margin-top:0.75rem;background:transparent;color:#C9A84C;border:1px solid rgba(201,168,76,0.55);box-shadow:none;">
            Pobierz Zodiakalny Prezentownik (PDF) &darr;
          </a>
        </div>
      </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
    bindModalEvents();
  }

  function bindModalEvents() {
    if (modalEventsBound) return;
    modalEventsBound = true;
    const modal = document.getElementById('luxe-stripe-modal');
    const closeBtn = document.getElementById('luxe-stripe-modal-close');
    const submitBtn = document.getElementById('luxe-stripe-submit-btn');

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      const m = document.getElementById('luxe-stripe-modal');
      if (e.key === 'Escape' && m && m.classList.contains('is-active')) closeModal();
    });
    if (submitBtn) submitBtn.addEventListener('click', handleSubmit);
    const simBtn = document.getElementById('luxe-local-sim-pay');
    if (simBtn) simBtn.addEventListener('click', runLocalSimulatedCheckout);
    const promoBtn = document.getElementById('luxe-promo-apply-btn');
    const promoInput = document.getElementById('luxe-promo-input');
    if (promoBtn) {
      promoBtn.addEventListener('click', () => {
        if (activePromoCode && promoInput && promoInput.value.trim().toLowerCase() === activePromoCode) {
          clearPromoState(true);
        } else {
          applyPromoCode(promoInput ? promoInput.value : '');
        }
      });
    }
    if (promoInput) {
      promoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyPromoCode(promoInput.value);
        }
      });
    }
  }

  function getCompactChartParams(productKey, opts) {
    if (opts && opts.chartParams) return String(opts.chartParams).slice(0, 420);
    try {
      const readJson = (k) => { const r = localStorage.getItem(k); return r ? JSON.parse(r) : null; };
      if (productKey === 'synastria') {
        const d = readJson('neoromantyczny_synastry_v5');
        if (d && d.dateA && d.dateB) {
          return `A:${d.dateA} ${d.timeA || '12:00'} ${d.cityA || ''} | B:${d.dateB} ${d.timeB || '12:00'} ${d.cityB || ''}`.slice(0, 420);
        }
      } else if (productKey === 'dyspozytorzy') {
        const d = readJson('neo_dispositor_last_input');
        if (d && d.date) return `${d.date} ${d.time || '12:00'} ${d.city || ''}`.slice(0, 420);
      } else if (productKey === 'saturn') {
        const d = readJson('neo_saturn_last_input');
        if (d && d.date) return `${d.date} ${d.time || '12:00'} ${d.city || ''}`.slice(0, 420);
      } else if (productKey === 'astrokartografia') {
        const d = readJson('neo_acg_last_input');
        if (d && d.date) {
          const coords = (typeof d.lat === 'number' && typeof d.lon === 'number') ? `|${d.lat.toFixed(4)},${d.lon.toFixed(4)}` : '';
          return `${d.date} ${d.time || '12:00'} ${d.cityName || d.birthText || ''}${coords}`.slice(0, 420);
        }
      } else if (productKey === 'solariusz') {
        const d = readJson('neo_solar_last_input');
        if (d && d.birthDate) {
          const bc = d.birthCity && (d.birthCity.name || d.birthCity);
          const rc = d.relocCity && (d.relocCity.name || d.relocCity);
          return `${d.birthDate} ${d.birthTime || '12:00'} ${bc || ''} | rok:${d.targetYear || ''}${rc ? ' reloc:' + rc : ''}`.slice(0, 420);
        }
      } else if (productKey === 'moon_phase') {
        const d = readJson('neo_moon_last_input');
        if (d && d.dateA && d.dateB) {
          return `A:${d.dateA} ${d.timeA || '12:00'} | B:${d.dateB} ${d.timeB || '12:00'}`.slice(0, 420);
        }
      }
    } catch (_e) {}
    return '';
  }

  function syncModalTotals() {
    const prod = PRODUCTS_CONFIG[activeProduct] || PRODUCTS_CONFIG['prezentownik'];
    const bump = getActiveBumpConfig();
    const hasMoonCredit = activeProduct === 'synastria' && Boolean(getMoonPhaseCreditEntry());
    const hasPromoDiscount = Boolean(activePromoCode && activePromoDiscountGrosze > 0);
    const totalGrosze = getCurrentTotalGrosze();
    const totalLabel = formatPln(totalGrosze);

    const priceEl = document.getElementById('luxe-modal-price');
    const breakdownEl = document.getElementById('luxe-order-breakdown');
    const labelEl = document.getElementById('luxe-submit-label');
    const omniEl = document.getElementById('luxe-modal-omnibus');
    const simBtn = document.getElementById('luxe-local-sim-pay');

    if (priceEl) {
      const strikePrice = (hasMoonCredit || hasPromoDiscount) ? prod.price : (!bump && prod.oldPrice ? prod.oldPrice : '');
      priceEl.innerHTML = strikePrice
        ? `<s style="opacity:0.52;color:rgba(250,248,245,0.7);font-weight:400;margin-right:6px;">${_neoEsc(strikePrice)}</s>${_neoEsc(totalLabel)}`
        : _neoEsc(totalLabel);
    }
    if (breakdownEl) {
      if (bump || hasMoonCredit || hasPromoDiscount) {
        let lines = `<div class="luxe-order-line"><span>${_neoEsc(prod.title)}</span><strong>${_neoEsc(prod.price)}</strong></div>`;
        if (hasMoonCredit) {
          lines += `<div class="luxe-order-line" style="color:#4ADE80;"><span>Rabat: Fazy Księżyca (17 zł)</span><strong>-17,00 PLN</strong></div>`;
        }
        if (bump) {
          lines += `<div class="luxe-order-line"><span>+ ${_neoEsc(bump.shortLabel)}</span><strong>+${_neoEsc(bump.price)}</strong></div>`;
        }
        if (hasPromoDiscount) {
          lines += `<div class="luxe-order-line" style="color:#4ADE80;"><span>${_neoEsc(activePromoLabel || ('Kod: ' + activePromoCode.toUpperCase()))}</span><strong>-${_neoEsc(formatPln(activePromoDiscountGrosze))}</strong></div>`;
        }
        breakdownEl.innerHTML = lines;
        breakdownEl.style.display = 'flex';
      } else {
        breakdownEl.innerHTML = '';
        breakdownEl.style.display = 'none';
      }
    }
    if (labelEl) {
      labelEl.innerHTML = (bump || hasMoonCredit || hasPromoDiscount)
        ? `Zapłać ${_neoEsc(totalLabel)} i Odblokuj Raport &rarr;`
        : prod.btn;
    }
    if (omniEl) {
      const omniText = (bump && bump.omnibus) ? bump.omnibus : (prod.omnibus || '');
      omniEl.textContent = omniText;
      omniEl.style.display = omniText ? 'block' : 'none';
    }
    if (simBtn) {
      simBtn.innerHTML = `Symuluj płatność testową 0 zł (${_neoEsc(totalLabel)}) &rarr;`;
    }
    const emailWrap = document.getElementById('luxe-email-wrap');
    if (emailWrap) {
      const needsEbookEmail = activeProduct === 'prezentownik' || activeOrderBump === 'prezentownik_bump';
      emailWrap.style.display = needsEbookEmail ? 'block' : 'none';
    }
  }

  function getValidatedCustomerEmail() {
    const emailWrap = document.getElementById('luxe-email-wrap');
    const input = document.getElementById('luxe-customer-email');
    if (!emailWrap || emailWrap.style.display === 'none' || !input) return '';
    input.classList.remove('is-invalid');
    const val = String(input.value || '').trim().slice(0, 120);
    if (!val) return '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
      input.classList.add('is-invalid');
      input.focus();
      throw new Error('Podaj poprawny adres e-mail albo zostaw pole puste.');
    }
    return val;
  }

  function renderOrderBumpSlot(productKey) {
    const slot = document.getElementById('luxe-order-bump-slot');
    if (!slot) return;
    const entry = Object.entries(ORDER_BUMPS_CONFIG).find(([, cfg]) => cfg.allowedFor.includes(productKey));
    if (!entry) {
      slot.innerHTML = '';
      slot.style.display = 'none';
      return;
    }
    const [bumpKey, cfg] = entry;
    slot.innerHTML = `
      <label class="luxe-bump-card" id="luxe-bump-card" for="luxe-bump-checkbox">
        <div class="luxe-bump-row">
          <input type="checkbox" class="luxe-bump-check" id="luxe-bump-checkbox" />
          <img class="luxe-bump-thumb" src="${_neoEsc(cfg.cover)}" alt="" width="42" height="62" />
          <div class="luxe-bump-copy">
            <div class="luxe-bump-kicker">${_neoEsc(cfg.kicker)}</div>
            <div class="luxe-bump-title">${_neoEsc(cfg.title)}</div>
            <div class="luxe-bump-desc">${_neoEsc(cfg.desc)}</div>
            <div class="luxe-bump-price-row">
              <span class="luxe-bump-old">${_neoEsc(cfg.oldPrice)}</span>
              <span class="luxe-bump-new">+${_neoEsc(cfg.price)} jednorazowo</span>
            </div>
          </div>
        </div>
      </label>`;
    slot.style.display = 'block';
    const cb = document.getElementById('luxe-bump-checkbox');
    const card = document.getElementById('luxe-bump-card');
    if (cb) {
      cb.addEventListener('change', () => {
        activeOrderBump = cb.checked ? bumpKey : '';
        if (card) card.classList.toggle('is-checked', cb.checked);
        if (activePromoCode) {
          applyPromoCode(activePromoCode, { silent: true });
          return;
        }
        syncModalTotals();
        if (isDeferredMode && stripeElementsInstance && typeof stripeElementsInstance.update === 'function') {
          stripeElementsInstance.update({ amount: getCurrentTotalGrosze() });
        }
      });
    }
  }

  function clearPromoState(clearInput) {
    activePromoCode = '';
    activePromoDiscountGrosze = 0;
    activePromoLabel = '';
    const input = document.getElementById('luxe-promo-input');
    const btn = document.getElementById('luxe-promo-apply-btn');
    const status = document.getElementById('luxe-promo-status');
    if (clearInput && input) input.value = '';
    if (btn) btn.textContent = 'Zastosuj';
    if (status) {
      status.textContent = '';
      status.className = 'luxe-promo-status';
      status.style.display = 'none';
    }
    syncModalTotals();
    if (isDeferredMode && stripeElementsInstance && typeof stripeElementsInstance.update === 'function') {
      stripeElementsInstance.update({ amount: getCurrentTotalGrosze() });
    }
  }

  async function applyPromoCode(rawCode, opts) {
    const code = String(rawCode || '').trim().toLowerCase();
    const status = document.getElementById('luxe-promo-status');
    const btn = document.getElementById('luxe-promo-apply-btn');
    const silent = Boolean(opts && opts.silent);
    if (!code) {
      clearPromoState(false);
      return;
    }
    if (btn && !silent) {
      btn.disabled = true;
      btn.textContent = '...';
    }
    try {
      const payload = {
        action: 'validate_promo',
        product: activeProduct,
        promoCode: code
      };
      if (activeOrderBump) payload.orderBump = activeOrderBump;
      if (activeProduct === 'synastria') {
        const credit = getMoonPhaseCreditEntry();
        if (credit) payload.moonCredit = credit;
      }
      const res = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        activePromoCode = '';
        activePromoDiscountGrosze = 0;
        activePromoLabel = '';
        if (status) {
          status.textContent = data.error || 'Nieprawidłowy kod promocyjny.';
          status.className = 'luxe-promo-status is-err';
          status.style.display = 'block';
        }
        if (btn) btn.textContent = 'Zastosuj';
      } else {
        activePromoCode = data.promoCode || code;
        activePromoDiscountGrosze = Number(data.promoDiscount) || 0;
        activePromoLabel = data.label || '';
        if (status) {
          status.textContent = `${activePromoLabel || 'Kod aktywowany'} — nowa cena: ${formatPln(data.totalAmount)}`;
          status.className = 'luxe-promo-status is-ok';
          status.style.display = 'block';
        }
        if (btn) btn.textContent = 'Usuń';
      }
    } catch (_err) {
      if (status && !silent) {
        status.textContent = 'Nie udało się zweryfikować kodu. Spróbuj ponownie.';
        status.className = 'luxe-promo-status is-err';
        status.style.display = 'block';
      }
      if (btn) btn.textContent = 'Zastosuj';
    } finally {
      if (btn) btn.disabled = false;
      syncModalTotals();
      if (isDeferredMode && stripeElementsInstance && typeof stripeElementsInstance.update === 'function') {
        stripeElementsInstance.update({ amount: getCurrentTotalGrosze() });
      }
    }
  }

  function openModal(productKey = 'prezentownik', callback = null, opts = null) {
    activeProduct = productKey || 'prezentownik';
    activeOrderBump = '';
    activePromoCode = '';
    activePromoDiscountGrosze = 0;
    activePromoLabel = '';
    activeCallback = callback;
    activeChartHash = (opts && opts.chartHash) ? String(opts.chartHash).slice(0, 140) : `${activeProduct}|default`;
    activePairLabel = (opts && opts.pair) ? String(opts.pair).slice(0, 80) : '';
    activeChartParams = getCompactChartParams(activeProduct, opts);

    ensureModalMounted();

    const modal = document.getElementById('luxe-stripe-modal');
    if (!modal) return;

    // Reset view
    const cBody = document.getElementById('luxe-checkout-body');
    const sBody = document.getElementById('luxe-checkout-success');
    const sBumpBtn = document.getElementById('luxe-success-bump-btn');
    if (cBody) cBody.style.display = 'block';
    if (sBody) sBody.style.display = 'none';
    if (sBumpBtn) sBumpBtn.style.display = 'none';

    // Apply Product Text
    const prod = PRODUCTS_CONFIG[activeProduct] || PRODUCTS_CONFIG['prezentownik'];
    const tagEl = document.getElementById('luxe-modal-tag');
    const headEl = document.getElementById('luxe-modal-heading');
    const subEl = document.getElementById('luxe-modal-sub');
    const promoEl = document.getElementById('luxe-modal-promo');
    const pairEl = document.getElementById('luxe-modal-pair');

    if (tagEl) tagEl.innerText = prod.tag;
    if (headEl) headEl.innerText = prod.title;
    if (subEl) subEl.innerText = prod.sub;
    if (pairEl) {
      if (activePairLabel) {
        pairEl.textContent = `Raport dla pary: ${activePairLabel}`;
        pairEl.style.display = 'block';
      } else {
        pairEl.textContent = '';
        pairEl.style.display = 'none';
      }
    }
    if (promoEl) {
      promoEl.textContent = prod.promoNote || '';
      promoEl.style.display = prod.promoNote ? 'block' : 'none';
    }
    renderOrderBumpSlot(activeProduct);
    clearPromoState(true);
    syncModalTotals();

    lastFocusedEl = document.activeElement;
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-active');
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('luxe-stripe-modal-close');
    if (closeBtn) closeBtn.focus();

    // Track checkout initiation (consent-gated, deduped)
    trackBeginCheckout(activeProduct);

    // Mount or re-mount Stripe
    initStripe(activeProduct);
  }

  function closeModal() {
    const modal = document.getElementById('luxe-stripe-modal');
    if (!modal) return;
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function showSuccess(verifiedDownloadUrl, verifyData) {
    const prod = PRODUCTS_CONFIG[activeProduct] || PRODUCTS_CONFIG['prezentownik'];
    const cBody = document.getElementById('luxe-checkout-body');
    const sBody = document.getElementById('luxe-checkout-success');
    const sHead = document.getElementById('luxe-success-heading');
    const sSub = document.getElementById('luxe-success-sub');
    const sBtn = document.getElementById('luxe-success-download-btn') || document.getElementById('luxe-download-btn');
    const sBumpBtn = document.getElementById('luxe-success-bump-btn');

    if (prod.unlockKey) {
      NeoChartLock.markUnlocked(activeProduct, activeChartHash, Object.assign({}, verifyData, { downloadUrl: verifiedDownloadUrl || (verifyData && verifyData.downloadUrl) || '' }));
    }

    const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    const dlUrl = (verifiedDownloadUrl && (/^https:\/\//i.test(verifiedDownloadUrl) || (isLocalHost && /^\/test-download\//.test(verifiedDownloadUrl)))) ? verifiedDownloadUrl : '';
    const hasBump = Boolean(verifyData && verifyData.orderBump === 'prezentownik_bump');

    if (sHead) sHead.innerText = hasBump ? 'Pakiet został odblokowany!' : prod.successHeading;
    if (sSub) sSub.innerText = hasBump ? `${prod.successSub} Dodatek Zodiakalny Prezentownik (PDF) jest gotowy do pobrania poniżej.` : prod.successSub;
    if (sBumpBtn) {
      if (prod.unlockKey && hasBump && dlUrl) {
        sBumpBtn.href = dlUrl;
        sBumpBtn.setAttribute('target', '_blank');
        sBumpBtn.setAttribute('rel', 'noopener noreferrer');
        sBumpBtn.style.display = 'inline-flex';
      } else {
        sBumpBtn.style.display = 'none';
      }
    }
    if (sBtn) {
      sBtn.innerHTML = prod.unlockKey ? 'Przejdź do Raportu &rarr;' : 'Pobierz Zodiakalny Prezentownik (PDF) &darr;';
      sBtn.href = dlUrl || '/success';
      if (!prod.unlockKey && dlUrl) {
        sBtn.setAttribute('target', '_blank');
        sBtn.setAttribute('rel', 'noopener noreferrer');
      } else {
        sBtn.removeAttribute('target');
        sBtn.removeAttribute('rel');
      }
      if (prod.unlockKey) {
        sBtn.onclick = (e) => {
          e.preventDefault();
          closeModal();
          try { sessionStorage.setItem('neo_just_unlocked', activeProduct); } catch (err) {}
          window.location.reload();
        };
      } else {
        sBtn.onclick = null;
      }
    }

    if (cBody) cBody.style.display = 'none';
    if (sBody) sBody.style.display = 'block';

    if (typeof activeCallback === 'function') {
      activeCallback(activeProduct, activeChartHash, verifyData);
    }
  }

  async function ensureStripeLoaded() {
    if (typeof window.Stripe !== 'undefined') return true;

    let failed = false;
    let s = document.querySelector('script[src*="js.stripe.com"]');
    if (!s) {
      s = document.createElement('script');
      s.src = 'https://js.stripe.com/v3/';
      s.async = true;
      s.addEventListener('error', () => { failed = true; }, { once: true });
      document.head.appendChild(s);
    } else {
      s.addEventListener('error', () => { failed = true; }, { once: true });
    }

    const start = Date.now();
    while (Date.now() - start < 6000) {
      if (typeof window.Stripe !== 'undefined') return true;
      if (failed) return false;
      await new Promise(r => setTimeout(r, 80));
    }
    return typeof window.Stripe !== 'undefined';
  }

  function readCookieVal(name) {
    try {
      const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
      return m ? decodeURIComponent(m[1]).slice(0, 140) : '';
    } catch (_e) {
      return '';
    }
  }

  function buildIntentPayload(productKey, orderBumpKey, customerEmail) {
    const consent = window.neoConsent && typeof window.neoConsent.get === 'function' ? window.neoConsent.get() : null;
    const intentPayload = {
      product: productKey,
      chartHash: activeChartHash,
      pair: activePairLabel,
      chartParams: activeChartParams
    };
    if (orderBumpKey) intentPayload.orderBump = orderBumpKey;
    if (activePromoCode) intentPayload.promoCode = activePromoCode;
    if (productKey === 'synastria') {
      const credit = getMoonPhaseCreditEntry();
      if (credit) intentPayload.moonCredit = credit;
    }
    if (customerEmail) intentPayload.customerEmail = customerEmail;
    const sendEmailCb = document.getElementById('luxe-send-email-cb');
    const prodCfg = PRODUCTS_CONFIG[productKey];
    if (sendEmailCb && sendEmailCb.checked && prodCfg && prodCfg.unlockKey) {
      intentPayload.sendReportEmail = true;
      intentPayload.returnPath = String(window.location.pathname || '/').slice(0, 100);
    }
    if (consent && consent.marketing === true) {
      intentPayload.metaConsent = true;
      const fbpVal = readCookieVal('_fbp');
      const fbcVal = readCookieVal('_fbc');
      if (fbpVal) intentPayload.fbp = fbpVal;
      if (fbcVal) intentPayload.fbc = fbcVal;
      intentPayload.sourceUrl = window.location.href.slice(0, 300);
    }
    return intentPayload;
  }

  async function createPaymentIntentOnServer(productKey, orderBumpKey, customerEmail) {
    const res = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildIntentPayload(productKey, orderBumpKey, customerEmail))
    });
    const data = await res.json();
    if (!res.ok || data.error) {
      throw new Error(data.error || 'Nie udało się nawiązać bezpiecznego połączenia ze Stripe.');
    }
    return data;
  }

  async function runLocalSimulatedCheckout() {
    const simBtn = document.getElementById('luxe-local-sim-pay');
    const errorBox = document.getElementById('luxe-stripe-error');
    if (errorBox) errorBox.innerHTML = '';
    let customerEmail = '';
    try {
      customerEmail = getValidatedCustomerEmail();
    } catch (valErr) {
      if (errorBox) errorBox.textContent = valErr.message;
      return;
    }
    if (simBtn) {
      simBtn.disabled = true;
      simBtn.textContent = 'Symulowanie płatności testowej...';
    }
    try {
      const intentData = await createPaymentIntentOnServer(activeProduct, activeOrderBump, customerEmail);
      const piId = intentData.paymentIntentId || String(intentData.clientSecret || '').split('_secret_')[0] || ('pi_sim_' + Date.now());
      const verifyData = await verifyPaymentOnServer(piId, activeProduct, activeChartHash, activeOrderBump);
      showSuccess(verifyData && verifyData.downloadUrl, verifyData);
    } catch (err) {
      if (errorBox) errorBox.textContent = 'Błąd symulacji: ' + (err && err.message ? err.message : 'nieznany');
    } finally {
      if (simBtn) {
        simBtn.disabled = false;
        syncModalTotals();
      }
    }
  }

  async function initStripe(productKey) {
    const loader = document.getElementById('luxe-stripe-loader');
    const errorBox = document.getElementById('luxe-stripe-error');
    const submitBtn = document.getElementById('luxe-stripe-submit-btn');
    const simBox = document.getElementById('luxe-local-sim-box');
    const mount = document.getElementById('luxe-payment-element-mount');
    const isLocalPreview = ['localhost', '127.0.0.1'].includes(window.location.hostname);

    if (loader) loader.style.display = 'flex';
    if (errorBox) errorBox.innerHTML = '';
    if (submitBtn) submitBtn.style.display = 'none';
    const sendEmailWrap = document.getElementById('luxe-send-email-wrap');
    const sendEmailCb = document.getElementById('luxe-send-email-cb');
    if (sendEmailWrap) sendEmailWrap.style.display = 'none';
    if (sendEmailCb) sendEmailCb.checked = false;
    if (simBox) simBox.style.display = 'none';
    if (mount) mount.innerHTML = '';
    isStripeReady = false;
    isDeferredMode = false;

    try {
      await ensureStripeLoaded();
      if (typeof window.Stripe === 'undefined') {
        throw new Error('Biblioteka Stripe nie mogła zostać załadowana (sprawdź połączenie lub wyłącz bloker skryptów).');
      }
      if (!stripeInstance) {
        stripeInstance = window.Stripe(STRIPE_PK, { locale: 'pl' });
      }

      isDeferredMode = true;
      stripeElementsInstance = stripeInstance.elements({
        mode: 'payment',
        amount: getCurrentTotalGrosze(),
        currency: 'pln',
        appearance: {
          theme: 'night',
          variables: {
            colorPrimary: '#C9A84C',
            colorBackground: '#13131A',
            colorText: '#FAF8F5',
            colorDanger: '#FB7185',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            borderRadius: '12px',
            fontSizeBase: '16px'
          }
        }
      });

      paymentElement = stripeElementsInstance.create('payment', {
        layout: 'tabs',
        paymentMethodOrder: ['blik', 'p24', 'google_pay', 'apple_pay', 'card', 'klarna']
      });
      paymentElement.mount(mount);
      paymentElement.on('ready', () => {
        if (loader) loader.style.display = 'none';
        if (submitBtn) submitBtn.style.display = 'flex';
        const prodCfg = PRODUCTS_CONFIG[productKey];
        if (sendEmailWrap && prodCfg && prodCfg.unlockKey) {
          sendEmailWrap.style.display = 'flex';
        }
        if (simBox && isLocalPreview) {
          simBox.style.display = 'block';
          syncModalTotals();
        }
        isStripeReady = true;
      });
      paymentElement.on('loaderror', () => {
        if (loader) loader.style.display = 'none';
        if (submitBtn) submitBtn.style.display = 'none';
        if (simBox && isLocalPreview) {
          simBox.style.display = 'block';
          syncModalTotals();
        }
        const prod = PRODUCTS_CONFIG[productKey] || PRODUCTS_CONFIG['prezentownik'];
        if (errorBox) {
          errorBox.innerHTML = `
            <div style="padding:0.85rem; border:1px solid rgba(201,168,76,0.3); background:rgba(201,168,76,0.06); border-radius:10px; margin-top:0.75rem; font-size:0.85rem; color:#FAF8F5; text-align:center; line-height:1.5;">
              <p style="margin:0 0 0.5rem; color:rgba(250,248,245,0.85);">Formularz płatności Stripe nie mógł zostać wyrenderowany (sprawdź połączenie lub bloker skryptów).</p>
              ${prod && prod.directUrl ? `
                <p style="margin:0 0 0.75rem; font-size:0.8rem; color:rgba(250,248,245,0.65);">Możesz bezpiecznie sfinalizować transakcję w nowej karcie:</p>
                <a href="${prod.directUrl}" target="_blank" rel="noopener noreferrer" class="luxe-btn-submit" style="display:inline-flex; align-items:center; justify-content:center; text-decoration:none; padding:0.75rem 1.4rem; font-size:0.88rem;">
                  Przejdź do Kasy Stripe (${prod.price}) &rarr;
                </a>
              ` : ''}
            </div>
          `;
        }
      });

    } catch (err) {
      if (loader) loader.style.display = 'none';
      const prod = PRODUCTS_CONFIG[productKey] || PRODUCTS_CONFIG['prezentownik'];
      const isLocalPreview = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      if (errorBox) {
        errorBox.innerHTML = isLocalPreview
          ? `<div class="luxe-local-blik-preview">
              <div class="luxe-local-head">
                <span class="luxe-local-pill">TRYB PODGLĄDU LOKALNEGO</span>
                <span>Na produkcji (Netlify) w tym miejscu ładuje się prawdziwy formularz Stripe ze wszystkimi aktywnymi metodami.</span>
              </div>
              <div class="luxe-local-tabs" role="tablist">
                <button type="button" class="luxe-local-tab is-active" data-method="blik">BLIK</button>
                <button type="button" class="luxe-local-tab" data-method="gpay">G Pay / Apple Pay</button>
                <button type="button" class="luxe-local-tab" data-method="p24">Przelewy24</button>
                <button type="button" class="luxe-local-tab" data-method="card">Karta</button>
                <button type="button" class="luxe-local-tab" data-method="klarna">Klarna</button>
              </div>
              <div id="luxe-local-method-body" class="luxe-local-blik-box">
                <span style="font-size:0.78rem;color:rgba(250,248,245,0.78);">Wpisz 6-cyfrowy kod BLIK z aplikacji banku (1. domyślna zakładka na produkcji):</span>
                <div class="luxe-local-code-mock">_ _ _ &nbsp; _ _ _</div>
              </div>
              <button type="button" id="luxe-local-free-unlock" class="luxe-btn-submit" style="width:100%;justify-content:center;padding:0.78rem 1.2rem;font-size:0.84rem;margin-top:0.75rem;">
                Odblokuj testowo za 0 zł (localhost) &rarr;
              </button>
            </div>`
          : `
          <div style="padding:0.85rem; border:1px solid rgba(201,168,76,0.3); background:rgba(201,168,76,0.06); border-radius:10px; margin-top:0.75rem; font-size:0.85rem; color:#FAF8F5; text-align:center; line-height:1.5;">
            <p style="margin:0 0 0.5rem; color:rgba(250,248,245,0.85);"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>${_neoEsc(err.message)}</p>
            ${prod && prod.directUrl ? `
              <p style="margin:0 0 0.75rem; font-size:0.8rem; color:rgba(250,248,245,0.65);">Możesz bezpiecznie sfinalizować transakcję w nowej karcie:</p>
              <a href="${prod.directUrl}" target="_blank" rel="noopener noreferrer" class="luxe-btn-submit" style="display:inline-flex; align-items:center; justify-content:center; text-decoration:none; padding:0.75rem 1.4rem; font-size:0.88rem;">
                Przejdź do Kasy Stripe (${prod.price}) &rarr;
              </a>
            ` : ''}
          </div>
        `;
      }
      if (isLocalPreview) {
        const localBodies = {
          blik: '<span style="font-size:0.78rem;color:rgba(250,248,245,0.78);">Wpisz 6-cyfrowy kod BLIK z aplikacji banku (1. domyślna zakładka na produkcji):</span><div class="luxe-local-code-mock">_ _ _ &nbsp; _ _ _</div>',
          gpay: `<span style="font-size:0.78rem;color:rgba(250,248,245,0.78);">Szybka płatność portfelem Google Pay lub Apple Pay jednym kliknięciem:</span><div class="luxe-local-code-mock" style="letter-spacing:0.06em;font-size:0.84rem;color:#FAF8F5;">G Pay / &#63743; Pay &bull; ${_neoEsc(prod.price)}</div>`,
          p24: '<span style="font-size:0.78rem;color:rgba(250,248,245,0.78);">Przelewy24 — szybki przelew z polskiego banku (mBank, PKO, ING, Pekao, Santander...):</span><div class="luxe-local-code-mock" style="letter-spacing:0.04em;font-size:0.82rem;color:#FAF8F5;">Wybierz swój bank &rarr;</div>',
          card: '<span style="font-size:0.78rem;color:rgba(250,248,245,0.78);">Płatność kartą Visa / Mastercard (jednorazowa, bez zapisu do subskrypcji):</span><div class="luxe-local-code-mock" style="letter-spacing:0.08em;font-size:0.82rem;">•••• •••• •••• •••• &nbsp; MM/RR &nbsp; CVC</div>',
          klarna: '<span style="font-size:0.78rem;color:rgba(250,248,245,0.78);">Klarna — zapłać teraz albo odrocz płatność o 30 dni (jeśli aktywne w Stripe):</span><div class="luxe-local-code-mock" style="letter-spacing:0.04em;font-size:0.82rem;color:#FAF8F5;">Zapłać z Klarna &rarr;</div>'
        };
        const tabs = errorBox ? errorBox.querySelectorAll('.luxe-local-tab') : [];
        const bodyEl = document.getElementById('luxe-local-method-body');
        tabs.forEach((tab) => {
          tab.addEventListener('click', () => {
            tabs.forEach((t) => t.classList.remove('is-active'));
            tab.classList.add('is-active');
            const m = tab.getAttribute('data-method') || 'blik';
            if (bodyEl && localBodies[m]) bodyEl.innerHTML = localBodies[m];
          });
        });
        const freeBtn = document.getElementById('luxe-local-free-unlock');
        if (freeBtn) {
          freeBtn.addEventListener('click', () => {
            runLocalSimulatedCheckout();
          });
        }
      }
    }
  }

  function buildReturnUrl(productKey, chartHash, orderBump) {
    if (productKey === 'prezentownik') {
      return `${window.location.origin}/success?product=prezentownik`;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete('payment_intent');
    url.searchParams.delete('payment_intent_client_secret');
    url.searchParams.delete('redirect_status');
    url.searchParams.set('luxe_product', productKey);
    if (chartHash) url.searchParams.set('luxe_chart', chartHash);
    if (orderBump) url.searchParams.set('luxe_bump', orderBump);
    else url.searchParams.delete('luxe_bump');
    return url.toString();
  }

  let lastBeginKey = '';
  let lastBeginTs = 0;

  function trackBeginCheckout(productKey) {
    try {
      const c = window.neoConsent && typeof window.neoConsent.get === 'function' ? window.neoConsent.get() : null;
      if (!c) return;
      const now = Date.now();
      if (lastBeginKey === productKey && now - lastBeginTs < 1500) return;
      lastBeginKey = productKey;
      lastBeginTs = now;
      const prod = PRODUCTS_CONFIG[productKey] || PRODUCTS_CONFIG['prezentownik'];
      const numericPrice = parseFloat(String(prod.price || '0').replace(',', '.')) || 0;
      if (c.analytics && typeof window.gtag === 'function') {
        window.gtag('event', 'begin_checkout', {
          currency: 'PLN',
          value: numericPrice,
          items: [{ item_id: productKey, item_name: prod.title || productKey, price: numericPrice, quantity: 1 }]
        });
      }
      if (c.analytics && typeof window.clarity === 'function') {
        window.clarity('set', 'checkout_product', productKey);
        window.clarity('event', 'begin_checkout');
      }
      if (c.marketing && typeof window.fbq === 'function') {
        const icId = 'ic-' + productKey + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
        window.fbq('track', 'InitiateCheckout', {
          content_name: prod.title || productKey,
          content_ids: [productKey],
          content_type: 'product',
          num_items: 1,
          value: numericPrice,
          currency: 'PLN'
        }, { eventID: icId });
      }
    } catch (_e) {}
  }

  const PENDING_PURCHASE_KEY = 'neo_pending_purchase_v1';

  function queuePendingPurchase(paymentIntentId, productKey, amountGrosze, orderBump) {
    if (!paymentIntentId || !productKey) return;
    try {
      sessionStorage.setItem(PENDING_PURCHASE_KEY, JSON.stringify({
        paymentIntentId,
        productKey,
        amountGrosze: Number(amountGrosze) || 0,
        orderBump: orderBump || ''
      }));
    } catch (_e) {}
  }

  function trackGa4Purchase(paymentIntentId, productKey, amountGrosze, orderBump) {
    if (!paymentIntentId) return;
    const prod = PRODUCTS_CONFIG[productKey] || PRODUCTS_CONFIG['prezentownik'];
    const basePrice = parseFloat(String(prod.price || '0').replace(',', '.')) || 0;
    const bumpCfg = orderBump ? ORDER_BUMPS_CONFIG[orderBump] : null;
    const bumpPrice = bumpCfg ? Number((bumpCfg.amountGrosze / 100).toFixed(2)) : 0;
    const numericPrice = (Number(amountGrosze) > 0) ? Number((Number(amountGrosze) / 100).toFixed(2)) : (basePrice + bumpPrice);
    const items = [{ item_id: productKey, item_name: prod.title || productKey, price: basePrice, quantity: 1 }];
    const contentIds = [productKey];
    if (bumpCfg) {
      items.push({ item_id: orderBump, item_name: bumpCfg.shortLabel || orderBump, price: bumpPrice, quantity: 1 });
      contentIds.push(orderBump);
    }
    let consentBound = false;

    function tryFire(consentOverride) {
      let doneGads = false;
      const c = consentOverride || (window.neoConsent && typeof window.neoConsent.get === 'function' ? window.neoConsent.get() : null);
      const hasDecision = Boolean(c && typeof c.marketing === 'boolean');
      const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      let doneGa = Boolean(hasDecision && !c.analytics);
      let doneFb = Boolean(isLocal || (hasDecision && !c.marketing));

      try {
        if (typeof window.gtag === 'function') {
          const gadsKey = 'neo_gads_tx_' + paymentIntentId;
          if (!sessionStorage.getItem(gadsKey)) {
            sessionStorage.setItem(gadsKey, '1');
            window.gtag('event', 'conversion', {
              send_to: 'AW-18591369003/fph2CIfR870dEKuOh6FF',
              value: numericPrice || 47.0,
              currency: 'PLN',
              transaction_id: paymentIntentId
            });
          }
          doneGads = true;
        }
        if (typeof window.gtag === 'function' && (!c || c.analytics)) {
          const dedupeKey = 'neo_ga4_tx_' + paymentIntentId;
          if (!sessionStorage.getItem(dedupeKey)) {
            sessionStorage.setItem(dedupeKey, '1');
            window.gtag('event', 'purchase', {
              transaction_id: paymentIntentId,
              value: numericPrice,
              currency: 'PLN',
              items: items
            });
            if (typeof window.clarity === 'function') {
              window.clarity('set', 'purchased_product', bumpCfg ? `${productKey}+${orderBump}` : productKey);
              window.clarity('event', 'purchase');
            }
          }
          doneGa = true;
        }
        if (!isLocal && c && c.marketing && typeof window.fbq === 'function') {
          const fbKey = 'neo_fb_tx_' + paymentIntentId;
          if (!sessionStorage.getItem(fbKey)) {
            sessionStorage.setItem(fbKey, '1');
            window.fbq('track', 'Purchase', {
              content_name: prod.title || productKey,
              content_ids: contentIds,
              content_type: 'product',
              num_items: contentIds.length,
              value: numericPrice,
              currency: 'PLN'
            }, { eventID: paymentIntentId });
          }
          doneFb = true;
        }
      } catch (_e) {}

      if (doneGads && doneGa && doneFb) {
        try { sessionStorage.removeItem(PENDING_PURCHASE_KEY); } catch (_e) {}
      }
      return doneGads && doneGa && doneFb;
    }

    if (typeof window.addEventListener === 'function') {
      window.addEventListener('neo:fbq-ready', () => { tryFire(null); }, { once: true });
    }

    let tries = 0;
    (function poll() {
      if (!consentBound && window.neoConsent && typeof window.neoConsent.onChange === 'function') {
        consentBound = true;
        window.neoConsent.onChange(function (st) {
          if (!tryFire(st) && st && st.marketing) {
            setTimeout(() => { tryFire(st); }, 300);
          }
        });
      }
      if (!tryFire(null) && ++tries < 40) {
        setTimeout(poll, 250);
      }
    })();
  }

  function flushPendingPurchase() {
    try {
      const raw = sessionStorage.getItem(PENDING_PURCHASE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.paymentIntentId && parsed.productKey) {
        trackGa4Purchase(parsed.paymentIntentId, parsed.productKey, parsed.amountGrosze, parsed.orderBump);
      }
    } catch (_e) {}
  }

  async function verifyPaymentOnServer(paymentIntentId, productKey, chartHash, orderBump, deferTrackUntilReload) {
    const res = await fetch('/api/verify-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paymentIntentId,
        product: productKey,
        orderBump: orderBump || '',
        chartHash: chartHash || ''
      })
    });
    const data = await res.json();
    if (!res.ok || !data.verified) {
      throw new Error(data.error || 'Płatność nie została jeszcze potwierdzona przez Stripe.');
    }
    const verifiedBump = data.orderBump || orderBump || '';
    queuePendingPurchase(paymentIntentId, productKey, data.amount, verifiedBump);
    if (!deferTrackUntilReload) {
      trackGa4Purchase(paymentIntentId, productKey, data.amount, verifiedBump);
    }
    return data;
  }

  async function handleSubmit() {
    if (!stripeInstance || !stripeElementsInstance) return;
    const submitBtn = document.getElementById('luxe-stripe-submit-btn');
    const errorBox = document.getElementById('luxe-stripe-error');

    if (submitBtn) {
      submitBtn.disabled = true;
      // biome-ignore lint/security/noSecrets: inline SVG spinner markup
      submitBtn.innerHTML = '<span id="luxe-submit-label"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M8.5 5.2h15M8.5 26.8h15" stroke-width="1.65"/><path d="M9.8 5.2v21.6M22.2 5.2v21.6" stroke-width="0.8" opacity="0.45"/><path d="M11.8 5.2c0 5.4 4.2 8.2 4.2 10.8c0-2.6 4.2-5.4 4.2-10.8" stroke-width="1.45"/><path d="M11.8 26.8c0-5.4 4.2-8.2 4.2-10.8c0 2.6 4.2 5.4 4.2 10.8" stroke-width="1.45"/><path d="M13.5 26.8L16 23.2l2.5 3.6Z" stroke="none" fill="currentColor" fill-opacity="0.42"/></svg>Autoryzacja płatności...</span>';
    }
    if (errorBox) errorBox.innerHTML = '';

    try {
      const customerEmail = getValidatedCustomerEmail();
      const { error: submitError } = await stripeElementsInstance.submit();
      if (submitError) {
        if (errorBox) errorBox.innerHTML = `<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>${_neoEsc(submitError.message)}`;
        if (submitBtn) {
          submitBtn.disabled = false;
          syncModalTotals();
        }
        return;
      }

      const intentData = await createPaymentIntentOnServer(activeProduct, activeOrderBump, customerEmail);
      if (intentData.simulated) {
        const piId = intentData.paymentIntentId || String(intentData.clientSecret || '').split('_secret_')[0];
        const verifyData = await verifyPaymentOnServer(piId, activeProduct, activeChartHash, activeOrderBump, false);
        showSuccess(verifyData && verifyData.downloadUrl, verifyData);
        return;
      }

      const { error, paymentIntent } = await stripeInstance.confirmPayment({
        elements: stripeElementsInstance,
        clientSecret: intentData.clientSecret,
        confirmParams: { return_url: buildReturnUrl(activeProduct, activeChartHash, activeOrderBump) },
        redirect: 'if_required'
      });

      if (error) {
        if (errorBox) errorBox.innerHTML = `<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>${_neoEsc(error.message)}`;
        if (submitBtn) {
          submitBtn.disabled = false;
          syncModalTotals();
        }
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        const verifyData = await verifyPaymentOnServer(paymentIntent.id, activeProduct, activeChartHash, activeOrderBump, false);
        showSuccess(verifyData && verifyData.downloadUrl, verifyData);
      } else if (paymentIntent && paymentIntent.status === 'processing') {
        // biome-ignore lint/security/noSecrets: inline SVG waiting status markup
        if (errorBox) errorBox.innerHTML = '<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M8.5 5.2h15M8.5 26.8h15" stroke-width="1.65"/><path d="M9.8 5.2v21.6M22.2 5.2v21.6" stroke-width="0.8" opacity="0.45"/><path d="M11.8 5.2c0 5.4 4.2 8.2 4.2 10.8c0-2.6 4.2-5.4 4.2-10.8" stroke-width="1.45"/><path d="M11.8 26.8c0-5.4 4.2-8.2 4.2-10.8c0 2.6 4.2 5.4 4.2 10.8" stroke-width="1.45"/><path d="M13.5 26.8L16 23.2l2.5 3.6Z" stroke="none" fill="currentColor" fill-opacity="0.42"/></svg>Płatność jest w trakcie przetwarzania przez bank. Odśwież stronę za chwilę.';
      }
    } catch (err) {
      if (errorBox) errorBox.innerHTML = `<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>Błąd: ${_neoEsc(err.message)}`;
      if (submitBtn) {
        submitBtn.disabled = false;
        syncModalTotals();
      }
    }
  }

  async function handleRedirectReturn() {
    const params = new URLSearchParams(window.location.search);
    const paymentIntentId = params.get('payment_intent');
    const redirectStatus = params.get('redirect_status');
    const productKey = params.get('luxe_product');
    const chartHashParam = params.get('luxe_chart') || '';
    const bumpParam = params.get('luxe_bump') || '';
    if (!paymentIntentId || !productKey || redirectStatus !== 'succeeded') {
      flushPendingPurchase();
      return;
    }

    try {
      const prod = PRODUCTS_CONFIG[productKey];
      const willReload = Boolean(prod && prod.unlockKey);
      const verifyData = await verifyPaymentOnServer(paymentIntentId, productKey, chartHashParam, bumpParam, willReload);
      if (prod && prod.unlockKey) {
        NeoChartLock.markUnlocked(productKey, verifyData.chartHash || chartHashParam, verifyData);
      }
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete('payment_intent');
      cleanUrl.searchParams.delete('payment_intent_client_secret');
      cleanUrl.searchParams.delete('redirect_status');
      cleanUrl.searchParams.delete('luxe_product');
      cleanUrl.searchParams.delete('luxe_chart');
      cleanUrl.searchParams.delete('luxe_bump');
      window.history.replaceState({}, '', cleanUrl.toString());
      if (willReload) {
        try {
          sessionStorage.setItem('neo_just_unlocked', productKey);
          sessionStorage.setItem('neo_just_unlocked_chart', (verifyData && verifyData.chartHash) || chartHashParam || '');
          if (verifyData && verifyData.chartParams) {
            sessionStorage.setItem('neo_just_unlocked_params', String(verifyData.chartParams));
          }
        } catch (e) {}
        window.location.reload();
      }
    } catch (err) {
      console.error('Weryfikacja płatności nie powiodła się:', err);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    handleRedirectReturn();
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-luxe-checkout], .js-open-checkout, a[href*="buy.stripe.com"]:not(#luxe-stripe-modal a)');
      if (btn) {
        e.preventDefault();
        const prod = btn.getAttribute('data-luxe-checkout') || btn.getAttribute('data-product') || 'prezentownik';
        openModal(prod);
      }
    });
  });

  window.openLuxeCheckout = openModal;
  window.closeLuxeCheckout = closeModal;
  window.trackLuxePurchase = trackGa4Purchase;
  window.trackLuxeBeginCheckout = trackBeginCheckout;
})();

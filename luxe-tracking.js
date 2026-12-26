(function () {
  'use strict';
  if (window.__neoGlobalTrackingBound) return;
  window.__neoGlobalTrackingBound = true;

  var clarityBooted = false;
  var fbDone = false;

  function bootClarity(c) {
    if (window.__neoHasInlineTracking) return;
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;
    if (!clarityBooted) {
      clarityBooted = true;
      (function (c2, l, a, r, i, t, y) {
        c2[a] = c2[a] || function () { (c2[a].q = c2[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, 'clarity', 'script', 'vwqhwp92jz');
    }
    try {
      var rawPath = (location.pathname || '/').replace(/\/index\.html$/i, '/').replace(/\.html$/i, '');
      var cleanPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
      var pageSlug = cleanPath === '/' ? 'home' : cleanPath.replace(/^\/+/, '');
      var pageGroup = 'landing';
      // Regex on slug (no leading slash) so Googlebot does not extract URL-like strings (e.g. 404 on partial paths)
      if (/^kalkulator[-]/.test(pageSlug)) pageGroup = 'kalkulator';
      else if (pageSlug === 'blog') pageGroup = 'blog-hub';
      else if (/^blog[/]/.test(pageSlug)) pageGroup = 'blog-artykul';
      else if (/^(zodiakalny[-]prezentownik|konsultacja[-])/.test(pageSlug)) pageGroup = 'oferta';
      else if (/^sukces[-]/.test(pageSlug)) pageGroup = 'sukces-zakupu';

      window.clarity('consentv2', {
        ad_Storage: c && c.marketing ? 'granted' : 'denied',
        analytics_Storage: c && c.analytics ? 'granted' : 'denied'
      });
      window.clarity('set', 'page_slug', pageSlug);
      window.clarity('set', 'page_path', cleanPath);
      window.clarity('set', 'page_group', pageGroup);
      if (document.title) {
        window.clarity('set', 'page_title', document.title.replace(/\s*[|–—-]\s*Neoromantyczny.*$/i, '').trim());
      }
    } catch (_e) {}
  }

  function boot(c) {
    if (window.__neoHasInlineTracking) return;
    bootClarity(c);
    var isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (!isLocal && c && c.marketing && !fbDone) {
      fbDone = true;
      !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
        n.queue = []; t = b.createElement(e); t.async = !0; t.src = v;
        s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      var pvId = 'pv-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);
      window.fbq('init', '2083061389142070');
      window.fbq('track', 'PageView', {}, { eventID: pvId });
      window.pixelPageViewId = pvId;
      try { window.dispatchEvent(new CustomEvent('neo:fbq-ready')); } catch (_e) {}
    }
  }

  document.addEventListener('click', function (e) {
    var cta = e.target.closest('a[href*="stripe.com"]:not([data-luxe-checkout]):not(.js-open-checkout):not(#luxe-stripe-modal a)');
    if (!cta) return;
    var c = window.neoConsent ? window.neoConsent.get() : null;
    var prod = cta.getAttribute('data-luxe-checkout') || cta.getAttribute('data-product') || 'prezentownik';
    var isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (!isLocal && c && c.marketing && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: prod,
        content_ids: [prod],
        content_type: 'product',
        currency: 'PLN'
      });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'begin_checkout', { currency: 'PLN', item_id: prod });
    }
    if (typeof window.clarity === 'function') {
      window.clarity('set', 'checkout_product', prod);
      window.clarity('event', 'begin_checkout');
    }
  });

  if (window.neoConsent) {
    bootClarity(window.neoConsent.get());
    window.neoConsent.onChange(boot, { priority: true });
  }

  var CALC_META_MAP = {
    'kalkulator-synastrii': { id: 'synastria', name: 'Pełny Raport Synastrii Partnerskiej', value: 67.0 },
    'kalkulator-astrokartografii': { id: 'astrokartografia', name: 'Atlas Astrokartograficzny', value: 39.0 },
    'kalkulator-dyspozytorow': { id: 'dyspozytorzy', name: 'Raport Władcy Horoskopu', value: 29.0 },
    'kalkulator-powrotu-saturna': { id: 'saturn', name: 'Protokół Powrotu Saturna', value: 47.0 },
    'kalkulator-solariusza': { id: 'solariusz', name: 'Pełny Raport Solariusza', value: 39.0 },
    'kalkulator-faz-ksiezyca': { id: 'moon_phase', name: 'Księżycowy Raport Faz Księżyca', value: 17.0 },
    'kalkulator-prezentowy': { id: 'prezentownik', name: 'Zodiakalny Prezentownik', value: 47.0 },
    'kalkulator-ascendentu': { id: 'ascendent', name: 'Kalkulator Ascendentu', value: null }
  };

  function bindMicroConversions() {
    var raw = (location.pathname || '/').replace(/\/index\.html$/i, '/').replace(/\.html$/i, '');
    var slug = raw === '/' ? 'home' : raw.replace(/^\/+|\/+$/g, '');
    var isCalc = /^kalkulator[-]/.test(slug);
    var calcMeta = CALC_META_MAP[slug] || null;
    var calcCount = 0;
    var paywallSent = false;
    var s50 = false;
    var s90 = false;
    var tooltipCount = 0;
    var citySelectSent = false;

    function fire(name, params) {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
      if (typeof window.clarity === 'function') window.clarity('event', name);
    }

    function fireMeta(method, eventName, params, eventId) {
      var isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      if (isLocal) return;
      var c = window.neoConsent && typeof window.neoConsent.get === 'function' ? window.neoConsent.get() : null;
      if (!c || !c.marketing || typeof window.fbq !== 'function') return;
      if (eventId) window.fbq(method, eventName, params || {}, { eventID: eventId });
      else window.fbq(method, eventName, params || {});
    }

    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (isCalc || (form && form.id === 'hero-quick-form')) {
        calcCount += 1;
        var calcName = (form && form.id === 'hero-quick-form') ? 'hero-quick-chart' : slug;
        if (typeof window.clarity === 'function') {
          window.clarity('set', 'calculator_used', calcName);
          window.clarity('set', 'calculator_runs', String(calcCount));
        }
        fire('calculator_submit', { calculator: calcName, run_number: calcCount });
        if (form && form.id === 'hero-quick-form') fire('hero_chart_calculated', { run_number: calcCount });
        if (calcMeta) {
          if (calcCount === 1) {
            var vcParams = {
              content_name: calcMeta.name,
              content_ids: [calcMeta.id],
              content_type: 'product',
              content_category: slug
            };
            if (typeof calcMeta.value === 'number') {
              vcParams.value = calcMeta.value;
              vcParams.currency = 'PLN';
            }
            fireMeta('track', 'ViewContent', vcParams, 'vc-' + calcMeta.id + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8));
          }
          fireMeta('trackCustom', 'CalculatorCalculated', {
            calculator: slug,
            content_ids: [calcMeta.id],
            run_number: calcCount
          });
          if (slug === 'kalkulator-synastrii') {
            fireMeta('trackCustom', 'SynastryCalculated', { content_ids: ['synastria'], run_number: calcCount });
          }
        }
      }
    }, true);

    document.addEventListener('click', function (e) {
      if (e.target.closest('.syn-info-pill, .syn-tooltip-btn, [data-syn-tooltip]')) {
        tooltipCount += 1;
        if (tooltipCount <= 5) fire('synastry_tooltip_open', { page_slug: slug, count: tooltipCount });
        return;
      }
      if (!citySelectSent && e.target.closest('.syn-autocomplete-item, .neo-city-item, [data-city-option]')) {
        citySelectSent = true;
        fire('city_autocomplete_select', { page_slug: slug });
        return;
      }
      var actEl = e.target.closest('#syn-share-btn, #syn-share-whatsapp-btn, #syn-card-916-btn, #syn-print-pdf-top, #syn-print-pdf-bottom');
      if (actEl) {
        var actName = actEl.id.replace(/^syn-/, '');
        fire('report_action', { page_slug: slug, action: actName });
        if (typeof window.clarity === 'function') window.clarity('event', 'report_action_' + actName);
      }
    });

    if (typeof IntersectionObserver === 'function') {
      var isSynastry = (slug === 'kalkulator-synastrii');
      var pwSelector = isSynastry
        ? '#syn-paywall-checkout-btn'
        : '[data-luxe-checkout], .js-open-checkout, .paywall-blur, .lock-overlay, #paywall, .locked-section, a[href*="stripe.com"], #syn-loss-gate, #syn-paywall-checkout-btn, .syn-btn-paywall, #syn-locked-dossier';
      var pwThreshold = isSynastry ? 0.75 : 0.25;
      var observedSet = new WeakSet();
      var obs = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          var ent = entries[i];
          if (ent.isIntersecting && !paywallSent) {
            if (isSynastry) {
              var rect = ent.boundingClientRect;
              if (!rect || rect.height <= 0 || ent.intersectionRatio < 0.75 || ent.target.closest('.is-unlocked')) {
                continue;
              }
            }
            paywallSent = true;
            if (typeof window.clarity === 'function') window.clarity('set', 'saw_paywall', 'true');
            fire('paywall_view', { page_slug: slug });
            if (calcMeta && typeof calcMeta.value === 'number') {
              fireMeta('trackCustom', 'PaywallView', {
                content_name: calcMeta.name,
                content_ids: [calcMeta.id],
                content_type: 'product',
                value: calcMeta.value,
                currency: 'PLN',
                page_slug: slug
              });
            }
            obs.disconnect();
            if (mutObs) mutObs.disconnect();
            break;
          }
        }
      }, { threshold: pwThreshold });

      function attachPaywallTargets() {
        if (paywallSent) return;
        var pwTargets = document.querySelectorAll(pwSelector);
        for (var j = 0; j < pwTargets.length; j++) {
          if (!observedSet.has(pwTargets[j])) {
            observedSet.add(pwTargets[j]);
            obs.observe(pwTargets[j]);
          }
        }
      }

      var mutObs = null;
      attachPaywallTargets();
      if (isCalc && typeof MutationObserver === 'function' && document.body) {
        mutObs = new MutationObserver(function () {
          attachPaywallTargets();
        });
        mutObs.observe(document.body, { childList: true, subtree: true });
      }
    }

    window.addEventListener('scroll', function () {
      var doc = document.documentElement;
      var max = (doc.scrollHeight || 0) - (window.innerHeight || 0);
      if (max <= 0) return;
      var pct = ((window.scrollY || doc.scrollTop || 0) / max) * 100;
      if (!s50 && pct >= 50) { s50 = true; fire('scroll_50', { page_slug: slug }); }
      if (!s90 && pct >= 90) { s90 = true; fire('scroll_90', { page_slug: slug }); }
    }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindMicroConversions);
  else bindMicroConversions();
})();

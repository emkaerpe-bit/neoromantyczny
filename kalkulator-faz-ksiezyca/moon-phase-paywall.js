/**
 * NEOROMANTYCZNY — MOON PHASE PAYWALL & ZERO-TRUST PRO LOADER (17 PLN)
 */
(function () {
  const IS_LOCAL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  let localTestBypass = false;
  let currentHash = '';
  let verifiedHash = '';
  let lastState = null;

  function isProLoaded() {
    return typeof window.renderMoonPhasePro === 'function';
  }

  function isUnlocked() {
    if (IS_LOCAL && localTestBypass && isProLoaded()) return true;
    if (verifiedHash && verifiedHash === currentHash && isProLoaded()) return true;
    if (IS_LOCAL) {
      return Boolean(window.NeoChartLock && window.NeoChartLock.isUnlocked('moon_phase', currentHash) && isProLoaded());
    }
    return false;
  }

  function loadAndUnlock(targetHash, entry, shouldScroll) {
    if (!window.NeoChartLock || typeof window.NeoChartLock.loadProBundle !== 'function') return;
    window.NeoChartLock.loadProBundle('moon_phase', targetHash, entry, isProLoaded).then((loaded) => {
      if (loaded && currentHash === targetHash) {
        verifiedHash = targetHash;
        renderZone(shouldScroll);
      }
    });
  }

  function verifyLockIfPresent(shouldScroll) {
    if (!currentHash || !window.NeoChartLock) return;
    if (verifiedHash && verifiedHash === currentHash && isProLoaded()) return;
    const entry = typeof window.NeoChartLock.getEntry === 'function'
      ? window.NeoChartLock.getEntry('moon_phase', currentHash)
      : null;
    if (!entry) return;
    if (IS_LOCAL) {
      if (!isProLoaded()) loadAndUnlock(currentHash, entry, shouldScroll);
      return;
    }
    if (typeof window.NeoChartLock.verifyIntegrityAsync === 'function') {
      const targetHash = currentHash;
      window.NeoChartLock.verifyIntegrityAsync('moon_phase', targetHash, entry, (ok, vData) => {
        if (!ok) return;
        const freshEntry = (vData && vData.unlockToken) ? {
          pi: vData.paymentIntentId || entry.pi,
          token: vData.unlockToken,
          ts: vData.unlockTs,
          orderBump: vData.orderBump || entry.orderBump || ''
        } : entry;
        loadAndUnlock(targetHash, freshEntry, shouldScroll);
      });
    }
  }

  function renderZone(shouldScroll) {
    const lockedBox = document.getElementById('moonPaywallLocked');
    const unlockedWrap = document.getElementById('moonUnlockedContent');
    const unlockedProBox = document.getElementById('moonPaywallUnlocked');
    const zone = document.getElementById('moonPaywallZone');
    const lockedTitle = document.getElementById('lockedStageTitle');
    if (!lockedBox || !unlockedWrap || !lastState) return;

    if (lockedTitle) {
      lockedTitle.textContent = `Księżyce ${lastState.nameA} & ${lastState.nameB} zostały obliczone`;
    }

    if (isUnlocked()) {
      lockedBox.style.display = 'none';
      unlockedWrap.style.display = 'block';
      unlockedWrap.classList.add('is-unlocked');
      if (typeof window.renderMoonUnlockedStage === 'function') {
        window.renderMoonUnlockedStage(lastState);
      }
      if (unlockedProBox && zone) {
        const proHtml = window.renderMoonPhasePro(lastState);
        if (proHtml) {
          zone.classList.add('is-unlocked');
          unlockedProBox.style.display = 'block';
          unlockedProBox.innerHTML = proHtml;
        } else {
          zone.classList.remove('is-unlocked');
          unlockedProBox.style.display = 'none';
          unlockedProBox.innerHTML = '';
        }
      }
      if (shouldScroll) {
        unlockedWrap.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    } else {
      lockedBox.style.display = 'block';
      unlockedWrap.style.display = 'none';
      unlockedWrap.classList.remove('is-unlocked');
      if (unlockedProBox && zone) {
        zone.classList.remove('is-unlocked');
        unlockedProBox.style.display = 'none';
        unlockedProBox.innerHTML = '';
      }
    }
  }

  function ensureLocalTestBar() {
    if (!IS_LOCAL || !document.body) return;
    let bar = document.getElementById('moon-local-test-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'moon-local-test-bar';
      bar.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9998;display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:999px;background:rgba(14,12,18,0.94);border:1px solid rgba(212,175,55,0.45);box-shadow:0 10px 28px rgba(0,0,0,0.45);font-family:Inter,system-ui,sans-serif;font-size:12px;color:#f4efe6;backdrop-filter:blur(10px);';
      bar.innerHTML = '<span id="moon-test-status" style="color:#d4af37;font-weight:600;letter-spacing:0.03em;"></span><button type="button" id="moon-test-toggle" style="cursor:pointer;border:1px solid rgba(212,175,55,0.55);background:rgba(212,175,55,0.14);color:#f7e7b4;padding:5px 11px;border-radius:999px;font-size:11px;font-weight:600;"></button>';
      document.body.appendChild(bar);
      const toggleBtn = document.getElementById('moon-test-toggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          localTestBypass = !localTestBypass;
          ensureLocalTestBar();
          if (localTestBypass && !isProLoaded() && window.NeoChartLock && currentHash) {
            loadAndUnlock(currentHash, { pi: 'pi_local_preview', token: 'local_preview', ts: Date.now() }, false);
            return;
          }
          renderZone(false);
        });
      }
    }
    const statusEl = document.getElementById('moon-test-status');
    const toggleBtn = document.getElementById('moon-test-toggle');
    if (statusEl) statusEl.textContent = localTestBypass ? 'LOCALHOST · ODBLOKOWANY' : 'LOCALHOST · PAYWALL';
    if (toggleBtn) toggleBtn.textContent = localTestBypass ? 'Symuluj Paywall (17 PLN)' : 'Odblokuj testowo';
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (IS_LOCAL) ensureLocalTestBar();
    const btn = document.getElementById('moonUnlockBtn');
    if (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (typeof window.openLuxeCheckout !== 'function') return;
        window.openLuxeCheckout('moon_phase', function (_prod, _hash, vData) {
          const entry = (vData && vData.unlockToken) ? {
            pi: vData.paymentIntentId,
            token: vData.unlockToken,
            ts: vData.unlockTs,
            orderBump: vData.orderBump || ''
          } : (window.NeoChartLock && window.NeoChartLock.getEntry('moon_phase', currentHash));
          loadAndUnlock(currentHash, entry, true);
        }, { chartHash: currentHash });
      });
    }
  });

  window.MoonPhasePaywall = {
    isUnlocked: isUnlocked,
    update: function (state, shouldScroll) {
      lastState = state;
      currentHash = (window.NeoChartLock && typeof window.NeoChartLock.buildHash === 'function')
        ? window.NeoChartLock.buildHash('moon_phase', { dateA: state.dateA, timeA: state.timeA || '12:00', dateB: state.dateB, timeB: state.timeB || '12:00' })
        : `${state.dateA}|${state.dateB}`;
      renderZone(Boolean(shouldScroll));
      verifyLockIfPresent(Boolean(shouldScroll));
    }
  };
})();

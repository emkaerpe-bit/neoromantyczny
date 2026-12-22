/* === SYNASTRIA — LEKKI MONTAŻ 3 CIEMNYCH KÓŁ PRZED PAYWALLEM === */
(function () {
  'use strict';

  function install() {
    if (typeof window.__SYNASTRY_REPORT_MOUNT__ !== 'function' || window.__SYN_V5_WHEELS_HOOKED__) return;
    const prev = window.__SYNASTRY_REPORT_MOUNT__;
    window.__SYN_V5_WHEELS_HOOKED__ = true;
    window.__SYNASTRY_REPORT_MOUNT__ = function (mountEl, d, forceUnlock = false) {
      prev(mountEl, d, forceUnlock);
      const core = window.__SYN_V5__ && window.__SYN_V5__.core;
      const tw = window.__SYN_V5__ && window.__SYN_V5__.threeWheels;
      const root = document.getElementById('syn-results');
      if (!core || !tw || !root || !d || !d.cA || !d.cB) return;

      const mountOnlyWheels = () => {
        const chartA = core.buildChart(d.cA);
        const chartB = core.buildChart(d.cB);
        const natalA = core.buildAspects(chartA.bodies, chartA.bodies, true, chartA, chartA);
        const natalB = core.buildAspects(chartB.bodies, chartB.bodies, true, chartB, chartB);
        const synAB = core.buildAspects(chartA.bodies, chartB.bodies, false, chartA, chartB);
        tw.mountThreeWheelsPrePaywall(root, { chartA, chartB, natalA, natalB, synAB }, d, mountOnlyWheels);
      };
      mountOnlyWheels();
    };
  }

  install();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install);
  }
})();

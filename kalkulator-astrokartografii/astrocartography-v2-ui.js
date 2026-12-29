/**
 * ASTROKARTOGRAFIA V2 — KONTROLER ZAKŁADEK I PORZĄDKU LAYOUTU
 * Bez modyfikacji istniejących plików silnika v1.
 */
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('[data-v2-tab]');
    const panes = {
      reloc: document.getElementById('v2PaneReloc'),
      parans: document.getElementById('v2PaneParans'),
      localspace: document.getElementById('v2PaneLocalSpace'),
      transits: document.getElementById('v2PaneTransits'),
      data: document.getElementById('v2PaneData')
    };

    function activateTab(key) {
      tabBtns.forEach(b => b.classList.toggle('is-active', b.getAttribute('data-v2-tab') === key));
      Object.keys(panes).forEach(k => {
        if (panes[k]) panes[k].classList.toggle('is-active', k === key);
      });
    }

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => activateTab(btn.getAttribute('data-v2-tab')));
    });

    // Przenosi dynamicznie wyrenderowane panele do odpowiednich zakładek (zero zmian w silnikach v1)
    function organizeRenderedPanels() {
      const moves = [
        ['acgParansMount', panes.parans],
        ['acgLocalSpaceMount', panes.localspace],
        ['acgTransitsMount', panes.transits],
        ['acgAstraTablesMount', panes.data]
      ];
      moves.forEach(([id, target]) => {
        const el = document.getElementById(id);
        if (el && target && !target.contains(el)) {
          target.appendChild(el);
        }
      });
    }

    const relocRoot = document.getElementById('acgRelocationMount');
    if (relocRoot) {
      const obs = new MutationObserver(() => organizeRenderedPanels());
      obs.observe(relocRoot, { childList: true });
    }
    setInterval(organizeRenderedPanels, 900);

    // Mobilne zwijanie prawego panelu warstw
    const mobBtn = document.getElementById('v2MobileLayersBtn');
    const sidebar = document.getElementById('v2Sidebar');
    if (mobBtn && sidebar) {
      mobBtn.addEventListener('click', () => {
        const collapsed = sidebar.classList.toggle('is-collapsed-mobile');
        mobBtn.textContent = collapsed ? 'Warstwy & Filtry ▾' : 'Ukryj warstwy ▴';
      });
    }
  });
})();

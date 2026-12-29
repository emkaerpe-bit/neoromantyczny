/**
 * NEOROMANTYCZNY — ASTRA-ENGINE ANALYTICAL TABLES (PORT: TriangularAspectGrid, TransitNatalAspectGrid, AnalysisLaboratory)
 * Adaptacja w palecie Midnight Luxe pod modułem relokacyjnym kalkulatora astrokartografii.
 */
(function () {
  const KEYS = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
  const ASPECTS = [
    { name: 'Koniunkcja', sym: '☌', angle: 0,   orb: 8, color: '#E5C384' },
    { name: 'Sekstyl',    sym: '⚹', angle: 60,  orb: 6, color: '#38BDF8' },
    { name: 'Kwadratura', sym: '□', angle: 90,  orb: 7, color: '#FB7185' },
    { name: 'Trygon',     sym: '△', angle: 120, orb: 8, color: '#34D399' },
    { name: 'Opozycja',   sym: '☍', angle: 180, orb: 8, color: '#F97316' }
  ];
  const EL_MAP = [0,1,2,3,0,1,2,3,0,1,2,3];
  const MOD_MAP = [0,1,2,0,1,2,0,1,2,0,1,2];
  const EL_META = [
    { name: 'Ogień', color: '#F97316' },
    { name: 'Ziemia', color: '#34D399' },
    { name: 'Powietrze', color: '#38BDF8' },
    { name: 'Woda', color: '#818CF8' }
  ];
  const MOD_META = [
    { name: 'Kardynalne', color: '#E5C384' },
    { name: 'Stałe', color: '#F472B6' },
    { name: 'Zmienne', color: '#22D3EE' }
  ];

  function norm360(x) { return ((x % 360) + 360) % 360; }
  function angDiff(a, b) {
    const d = Math.abs(norm360(a) - norm360(b));
    return d > 180 ? 360 - d : d;
  }
  function svgP(k, s, c) {
    return typeof window.ACG_PLANET_SVG === 'function' ? window.ACG_PLANET_SVG(k, s, c) : k;
  }
  function findAspect(l1, l2, maxScale) {
    const d = angDiff(l1, l2);
    const mult = maxScale || 1;
    let best = null;
    ASPECTS.forEach(a => {
      const orb = Math.abs(d - a.angle);
      if (orb <= a.orb * mult && (!best || orb < best.orb)) best = { ...a, orb };
    });
    return best;
  }

  function buildElementalPanel(chart) {
    const els = [0,0,0,0], mods = [0,0,0];
    let total = 0;
    KEYS.forEach(k => {
      const p = chart.planets[k];
      if (!p) return;
      const w = (k === 'sun' || k === 'moon') ? 3 : 1;
      const s = Math.floor(norm360(p.lon) / 30);
      els[EL_MAP[s]] += w;
      mods[MOD_MAP[s]] += w;
      total += w;
    });
    const domEl = els.indexOf(Math.max(...els));
    const domMod = mods.indexOf(Math.max(...mods));
    const bar = (m, val) => {
      const pct = total ? Math.round((val / total) * 100) : 0;
      return `<div style="margin-bottom:0.45rem;">
        <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.72rem;margin-bottom:0.18rem;">
          <span style="color:${m.color};">${m.name}</span><span style="color:rgba(250,248,245,0.72);">${val} pkt (${pct}%)</span>
        </div>
        <div style="height:5px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;">
          <div style="height:100%;width:${pct}%;background:${m.color};border-radius:99px;"></div>
        </div>
      </div>`;
    };
    return `<div class="acg-grid-2" style="gap:1rem;margin:0 0 1.15rem;">
      <div style="background:rgba(255,255,255,0.025);border:1px solid rgba(201,169,110,0.2);border-radius:0.9rem;padding:0.95rem 1.05rem;">
        <div class="acg-kicker" style="margin-bottom:0.55rem;">Synteza Żywiołów • Dominanta: <span style="color:${EL_META[domEl].color};">${EL_META[domEl].name}</span></div>
        ${EL_META.map((m, i) => bar(m, els[i])).join('')}
      </div>
      <div style="background:rgba(255,255,255,0.025);border:1px solid rgba(201,169,110,0.2);border-radius:0.9rem;padding:0.95rem 1.05rem;">
        <div class="acg-kicker" style="margin-bottom:0.55rem;">Synteza Jakości • Dominanta: <span style="color:${MOD_META[domMod].color};">${MOD_META[domMod].name}</span></div>
        ${MOD_META.map((m, i) => bar(m, mods[i])).join('')}
      </div>
    </div>`;
  }

  function buildTriangularGrid(chart) {
    const meta = window.ACG_DATA.PLANET_META;
    const list = KEYS.filter(k => chart.planets[k]);
    let rows = '';
    list.forEach((k1, r) => {
      let cells = `<td style="background:rgba(201,169,110,0.06);text-align:center;padding:4px 6px;border:1px solid rgba(255,255,255,0.07);">${svgP(k1, 13, meta[k1].color)}</td>`;
      list.forEach((k2, c) => {
        if (c > r) {
          cells += `<td style="border:1px solid rgba(255,255,255,0.03);background:transparent;"></td>`;
        } else if (c === r) {
          cells += `<td style="background:rgba(201,169,110,0.09);text-align:center;padding:4px;border:1px solid rgba(201,169,110,0.22);">${svgP(k1, 12, meta[k1].color)}</td>`;
        } else {
          const asp = findAspect(chart.planets[k1].lon, chart.planets[k2].lon, 1);
          const title = asp ? `${meta[k1].name} ${asp.name} ${meta[k2].name} (orb ${asp.orb.toFixed(1)}°)` : '';
          cells += `<td title="${title}" style="text-align:center;padding:3px 2px;border:1px solid rgba(255,255,255,0.07);background:rgba(255,255,255,0.015);min-width:34px;cursor:${asp ? 'help' : 'default'};">
            ${asp ? `<div style="color:${asp.color};font-size:13px;line-height:1;font-weight:700;">${asp.sym}</div><div style="font-family:'JetBrains Mono',monospace;font-size:8px;color:rgba(250,248,245,0.58);">${asp.orb.toFixed(0)}°</div>` : ''}
          </td>`;
        }
      });
      rows += `<tr>${cells}</tr>`;
    });
    return `<div style="background:rgba(255,255,255,0.02);border:1px solid rgba(201,169,110,0.22);border-radius:0.9rem;overflow:hidden;margin-bottom:1.15rem;">
      <div style="padding:0.55rem 0.9rem;background:rgba(201,169,110,0.08);border-bottom:1px solid rgba(201,169,110,0.2);font-family:'JetBrains Mono',monospace;font-size:0.7rem;letter-spacing:0.16em;text-transform:uppercase;color:#E5C384;">Macierz Aspektów Urodzeniowych (Triangular Grid • Astra-Engine)</div>
      <div style="overflow-x:auto;padding:0.6rem;">
        <table style="border-collapse:collapse;width:100%;max-width:640px;margin:0 auto;"><tbody>${rows}</tbody></table>
      </div>
    </div>`;
  }

  function buildCrossGrid(chart, relocAsc, relocMc, dateStr) {
    if (!window.ACG_TRANSITS || typeof window.ACG_TRANSITS.calcTransitsAt !== 'function') return '';
    const useDate = dateStr || `${new Date().getUTCFullYear()}-${String(new Date().getUTCMonth() + 1).padStart(2, '0')}-${String(new Date().getUTCDate()).padStart(2, '0')}`;
    const [y, m, d] = useDate.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    const tr = window.ACG_TRANSITS.calcTransitsAt(dt, 52.23, 21.01);
    if (!tr) return '';
    const meta = window.ACG_DATA.PLANET_META;
    const cols = [
      { key: 'ASC', label: 'ASC', lon: relocAsc },
      { key: 'MC',  label: 'MC',  lon: relocMc },
      { key: 'DC',  label: 'DC',  lon: norm360(relocAsc + 180) },
      { key: 'IC',  label: 'IC',  lon: norm360(relocMc + 180) },
      { key: 'sun', label: '☉', lon: chart.planets.sun.lon },
      { key: 'moon',label: '☽', lon: chart.planets.moon.lon },
      { key: 'venus',label:'♀', lon: chart.planets.venus.lon },
      { key: 'jupiter',label:'♃',lon: chart.planets.jupiter.lon }
    ];
    const tKeys = ['sun','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
    const head = `<tr><th style="padding:5px 7px;border:1px solid rgba(255,255,255,0.08);font-family:'JetBrains Mono',monospace;font-size:9px;color:rgba(250,248,245,0.5);">TR \\ REL</th>${cols.map(c => `<th style="padding:5px 6px;border:1px solid rgba(255,255,255,0.08);font-family:'JetBrains Mono',monospace;font-size:9.5px;color:#E5C384;">${c.key === 'jupiter' ? svgP('jupiter',12,'#34D399') : c.label}</th>`).join('')}</tr>`;
    const body = tKeys.map(tk => {
      const cells = cols.map(c => {
        const asp = findAspect(tr[tk], c.lon, 0.55);
        const title = asp ? `${meta[tk].name} (t) ${asp.name} ${c.key} (orb ${asp.orb.toFixed(1)}°)` : '';
        return `<td title="${title}" style="text-align:center;padding:4px 3px;border:1px solid rgba(255,255,255,0.06);cursor:${asp ? 'help' : 'default'};">
          ${asp ? `<span style="color:${asp.color};font-size:13px;font-weight:700;">${asp.sym}</span><div style="font-family:'JetBrains Mono',monospace;font-size:7.5px;color:rgba(250,248,245,0.56);">${asp.orb.toFixed(1)}°</div>` : '<span style="color:rgba(255,255,255,0.12);font-size:9px;">·</span>'}
        </td>`;
      }).join('');
      return `<tr><td style="padding:4px 7px;border:1px solid rgba(255,255,255,0.08);background:rgba(255,255,255,0.02);white-space:nowrap;font-family:'JetBrains Mono',monospace;font-size:9.5px;color:${meta[tk].color};">${svgP(tk, 12, meta[tk].color)} ${meta[tk].name}</td>${cells}</tr>`;
    }).join('');
    return `<div style="background:rgba(255,255,255,0.02);border:1px solid rgba(201,169,110,0.22);border-radius:0.9rem;overflow:hidden;">
      <div style="padding:0.55rem 0.9rem;background:rgba(201,169,110,0.08);border-bottom:1px solid rgba(201,169,110,0.2);font-family:'JetBrains Mono',monospace;font-size:0.7rem;letter-spacing:0.16em;text-transform:uppercase;color:#E5C384;">Siatka Krzyżowa: Tranzyty (${useDate}) × Osie Relokacyjne &amp; Światła</div>
      <div style="overflow-x:auto;padding:0.6rem;">
        <table style="border-collapse:collapse;width:100%;"><thead>${head}</thead><tbody>${body}</tbody></table>
      </div>
    </div>`;
  }

  function renderAstraSuite(container, chart, relocAsc, relocMc, dateStr) {
    if (!container || !chart) return;
    const isPaid = typeof window.ACG_IS_PAID === 'function' ? window.ACG_IS_PAID() : false;
    const lockedWrap = isPaid
      ? `${buildTriangularGrid(chart)}${buildCrossGrid(chart, relocAsc, relocMc, dateStr)}`
      : `<div style="position:relative;border-radius:0.9rem;overflow:hidden;">
          <div style="filter:blur(6px);opacity:0.4;pointer-events:none;user-select:none;max-height:260px;overflow:hidden;">
            ${buildTriangularGrid(chart)}${buildCrossGrid(chart, relocAsc, relocMc, dateStr)}
          </div>
          <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:1rem;background:radial-gradient(circle,rgba(12,14,24,0.72) 0%,rgba(10,12,20,0.92) 100%);text-align:center;">
            <div style="max-width:440px;">
              <div class="acg-badge" style="margin-bottom:0.45rem;">🔒 Panel PRO Astra-Engine</div>
              <p style="margin:0;font-size:0.84rem;color:#FAF8F5;line-height:1.55;">Pełna <strong>Macierz Aspektów 10×10</strong> oraz <strong>Siatka Krzyżowa Tranzytów</strong> są dostępne w Pełnym Atlasie Relokacyjnym (39 PLN).</p>
            </div>
          </div>
        </div>`;
    container.innerHTML = `<div style="margin-top:1.4rem;padding-top:1.3rem;border-top:1px solid rgba(201,169,110,0.22);">
      <div class="acg-kicker" style="margin-bottom:0.75rem;">Panel Analityczny Astra-Engine • Precision J2000.0</div>
      ${buildElementalPanel(chart)}
      ${lockedWrap}
    </div>`;
  }

  window.ACG_ASTRA_TABLES = { renderAstraSuite, buildCrossGrid };
})();

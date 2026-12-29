/**
 * NEOROMANTYCZNY — LINIE ASPEKTÓW NA MAPIE (TRYGONY △ / KWADRATURY □ DO OSI MC)
 * Opcjonalna warstwa dla zaawansowanych (standard Astro Gold / Solar Fire).
 */
(function () {
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const norm360 = x => ((x % 360) + 360) % 360;
  const norm180 = x => { let d = norm360(x); return d > 180 ? d - 360 : d; };

  function eclipticToRA(lonDeg, epsDeg) {
    const l = lonDeg * DEG, e = epsDeg * DEG;
    return norm360(Math.atan2(Math.sin(l) * Math.cos(e), Math.cos(l)) * RAD);
  }

  function computeAspectMeridians(chart, activePlanetsSet, mode) {
    if (!chart || !chart.planets || !Number.isFinite(chart.gast) || !Number.isFinite(chart.eps)) return [];
    if (!mode || mode === 'off') return [];
    const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
    const keys = activePlanetsSet ? Array.from(activePlanetsSet) : Object.keys(chart.planets);
    const defs = mode === 'trine'
      ? [{ angle: 120, sym: '△', name: 'Trygon', color: '#34D399', hex: 0x34D399 }]
      : mode === 'square'
        ? [{ angle: 90, sym: '□', name: 'Kwadratura', color: '#FB7185', hex: 0xFB7185 }]
        : [
            { angle: 120, sym: '△', name: 'Trygon', color: '#34D399', hex: 0x34D399 },
            { angle: 90, sym: '□', name: 'Kwadratura', color: '#FB7185', hex: 0xFB7185 }
          ];

    const lines = [];
    keys.forEach(pk => {
      const p = chart.planets[pk];
      const m = meta[pk];
      if (!p || !m) return;
      defs.forEach(def => {
        [+def.angle, -def.angle].forEach(offset => {
          const targetLon = norm360(p.lon + offset);
          const ra = eclipticToRA(targetLon, chart.eps);
          const mcLon = norm180(ra - chart.gast);
          lines.push({
            planetKey: pk,
            planetName: m.name,
            sym: def.sym,
            aspectName: def.name,
            dir: offset > 0 ? '+' : '−',
            lon: mcLon,
            color: def.color,
            hex: def.hex
          });
        });
      });
    });
    return lines;
  }

  window.ACG_ASPECT_LINES = { computeAspectMeridians };
})();

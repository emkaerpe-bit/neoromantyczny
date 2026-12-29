/**
 * NEOROMANTYCZNY — BRIDGE DO KOŁA RADIX Z NOWEJ SYNASTRII V5
 * + karty Macierz Efemeryd i Analiza Żywiołów i Jakości (Midnight Luxe).
 */
window.__SYN_V5__ = window.__SYN_V5__ || { settings: { houseSystem: 'auto', orbProfile: 'standard' } };

(function () {
  const SIGNS_PL = ['Baran', 'Byk', 'Bliźnięta', 'Rak', 'Lew', 'Panna', 'Waga', 'Skorpion', 'Strzelec', 'Koziorożec', 'Wodnik', 'Ryby'];
  const SIGNS_SHORT = ['Bar', 'Byk', 'Bli', 'Rak', 'Lew', 'Pan', 'Wag', 'Sko', 'Str', 'Koz', 'Wod', 'Ryb'];
  const SIGNS_EN = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  const PLANET_SYM = {
    sun: '☉', moon: '☽', mercury: '☿', venus: '♀', mars: '♂',
    jupiter: '♃', saturn: '♄', uranus: '♅', neptune: '♆', pluto: '♇'
  };
  const ASPECT_DEFS = [
    { key: 'conj', sym: '☌', name: 'Koniunkcja', deg: 0, orb: 8, pol: 'intense' },
    { key: 'sext', sym: '⚹', name: 'Sekstyl', deg: 60, orb: 6, pol: 'harm' },
    { key: 'sq', sym: '□', name: 'Kwadratura', deg: 90, orb: 7, pol: 'tens' },
    { key: 'tri', sym: '△', name: 'Trygon', deg: 120, orb: 8, pol: 'harm' },
    { key: 'quinc', sym: '⚻', name: 'Kwinkunks', deg: 150, orb: 2, pol: 'tens' },
    { key: 'opp', sym: '☍', name: 'Opozycja', deg: 180, orb: 8, pol: 'tens' }
  ];

  const norm360 = x => ((x % 360) + 360) % 360;
  function fmtDM(lon) {
    const d = norm360(lon) % 30;
    let di = Math.floor(d), mi = Math.round((d - di) * 60);
    if (mi === 60) { mi = 0; di = (di + 1) % 30; }
    return { di, mi: String(mi).padStart(2, '0') };
  }
  function glyph(key, size, color) {
    return typeof window.ACG_PLANET_SVG === 'function' ? window.ACG_PLANET_SVG(key, size, color || '#E5C384') : key;
  }

  function buildV5Chart(chart, ascLon, mcLon, housesResult) {
    const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
    const getDig = (window.ACG_RELOCATION && window.ACG_RELOCATION.getDignity) || (() => ({ label: 'Peregryn' }));
    const keys = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']
      .filter(k => chart.planets && chart.planets[k]);
    const bodies = {};
    keys.forEach(k => {
      const p = chart.planets[k];
      const lon = norm360(p.lon);
      const sIdx = Math.floor(lon / 30);
      const dm = fmtDM(lon);
      const dig = getDig(k, SIGNS_EN[sIdx]);
      bodies[k] = {
        key: k,
        label: (meta[k] && meta[k].name) || k,
        short: PLANET_SYM[k] || k.charAt(0).toUpperCase(),
        lon,
        deg: dm.di,
        sign: SIGNS_PL[sIdx],
        signIdx: sIdx,
        fmt: `${dm.di}°${dm.mi}'`,
        house: housesResult && typeof housesResult.houseOf === 'function' ? housesResult.houseOf(lon) : null,
        isRx: Boolean(p.isRetrograde || (typeof p.speed === 'number' && p.speed < 0)),
        condition: { digLabel: dig ? dig.label : 'Peregryn' }
      };
    });
    const houses = {
      asc: norm360(ascLon),
      dsc: norm360(ascLon + 180),
      mc: norm360(mcLon),
      ic: norm360(mcLon + 180),
      cusps: (housesResult && housesResult.cusps) || {},
      sys: (housesResult && housesResult.system) || 'Placidus'
    };
    return { hasTime: true, houses, bodies };
  }

  function computeV5Aspects(bodies) {
    const list = Object.values(bodies);
    const out = [];
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        let d = Math.abs(list[i].lon - list[j].lon) % 360;
        if (d > 180) d = 360 - d;
        for (let k = 0; k < ASPECT_DEFS.length; k++) {
          const a = ASPECT_DEFS[k];
          const orb = Math.abs(d - a.deg);
          if (orb <= a.orb) {
            out.push({
              aKey: list[i].key,
              bKey: list[j].key,
              aLabel: list[i].label,
              bLabel: list[j].label,
              key: a.key,
              sym: a.sym,
              name: a.name,
              orb,
              pol: a.pol,
              isPartile: orb <= 1.0
            });
            break;
          }
        }
      }
    }
    return out.sort((x, y) => x.orb - y.orb);
  }

  function renderV5Radix(chart, ascLon, mcLon, housesResult, ownerName, accent) {
    const v5 = window.__SYN_V5__;
    if (!v5 || !v5.threeWheels || typeof v5.threeWheels.renderSingleDarkWheel !== 'function') return '';
    const v5Chart = buildV5Chart(chart, ascLon, mcLon, housesResult);
    const asps = computeV5Aspects(v5Chart.bodies);
    return v5.threeWheels.renderSingleDarkWheel(v5Chart, asps, ownerName, accent || '#C9A96E');
  }

  function renderEphemerisCard(chart) {
    const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
    const keys = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']
      .filter(k => chart.planets && chart.planets[k]);
    const rows = keys.map(k => {
      const p = chart.planets[k];
      const dm = fmtDM(p.lon);
      const sIdx = Math.floor(norm360(p.lon) / 30);
      const col = (meta[k] && meta[k].color) || '#E5C384';
      const retro = (p.isRetrograde || (typeof p.speed === 'number' && p.speed < 0)) ? '<span class="acg-astra-eph-r">R</span>' : '';
      return `<div class="acg-astra-eph-row">
        <span style="display:flex;justify-content:center;">${glyph(k, 12, col)}</span>
        <span class="acg-astra-eph-name">${(meta[k] && meta[k].name) || k}</span>
        <span class="acg-astra-eph-pos"><span>${dm.di}°</span><span class="acg-astra-eph-sign">${SIGNS_SHORT[sIdx]}</span><span>${dm.mi}'</span>${retro}</span>
      </div>`;
    }).join('');
    return `<div class="acg-astra-card">
      <div class="acg-astra-card-head">— Macierz Efemeryd</div>
      <div class="acg-astra-eph-list">${rows}</div>
    </div>`;
  }

  function renderElementsMatrixCard(chart) {
    const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
    const els = [
      { label: 'Ogień', signs: ['Aries', 'Leo', 'Sagittarius'] },
      { label: 'Ziemia', signs: ['Taurus', 'Virgo', 'Capricorn'] },
      { label: 'Powietrze', signs: ['Gemini', 'Libra', 'Aquarius'] },
      { label: 'Woda', signs: ['Cancer', 'Scorpio', 'Pisces'] }
    ];
    const quals = [
      { label: 'Kardynalna', signs: ['Aries', 'Cancer', 'Libra', 'Capricorn'] },
      { label: 'Stała', signs: ['Taurus', 'Leo', 'Scorpio', 'Aquarius'] },
      { label: 'Zmienna', signs: ['Gemini', 'Virgo', 'Sagittarius', 'Pisces'] }
    ];
    const keys = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']
      .filter(k => chart.planets && chart.planets[k]);
    const body = els.map(el => `<tr>
      <td class="acg-astra-eq-el">${el.label}</td>
      ${quals.map(q => {
        const match = keys.filter(k => {
          const sEn = SIGNS_EN[Math.floor(norm360(chart.planets[k].lon) / 30)];
          return el.signs.includes(sEn) && q.signs.includes(sEn);
        });
        return `<td><div class="acg-astra-eq-glyphs">${match.map(k => glyph(k, 13, (meta[k] && meta[k].color) || '#E5C384')).join('')}</div></td>`;
      }).join('')}
    </tr>`).join('');
    return `<div class="acg-astra-card">
      <div class="acg-astra-card-head">— Analiza Żywiołów i Jakości</div>
      <table class="acg-astra-eq-table">
        <thead><tr><th></th>${quals.map(q => `<th>${q.label}</th>`).join('')}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>`;
  }

  window.ACG_ASTRA_WHEEL = { renderV5Radix, renderEphemerisCard, renderElementsMatrixCard, fmtDM };
})();

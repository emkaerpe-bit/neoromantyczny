(function (w) {
  'use strict';

  const DEG = Math.PI / 180;
  const CX = 300, CY = 300;
  const R_OUTER = 275, R_ZODIAC_IN = 236, R_INNER = 100;
  const R_LEVELS = [206, 174, 144];
  const ROMAN_HOUSES = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  const WHEEL_KEYS = new Set(['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto','node']);

  const SIGN_NAMES = ['Baran','Byk','Bliźnięta','Rak','Lew','Panna','Waga','Skorpion','Strzelec','Koziorożec','Wodnik','Ryby'];
  const SIGN_LOCATIVE = ['Baranie','Byku','Bliźniętach','Raku','Lwie','Pannie','Wadze','Skorpionie','Strzelcu','Koziorożcu','Wodniku','Rybach'];
  const SIGN_SVG_PATHS = [
    '<path d="M 8.5 13.5 C 7.5 8.5, 14 7.5, 16 14.5 L 16 25 M 23.5 13.5 C 24.5 8.5, 18 7.5, 16 14.5"/>',
    '<circle cx="16" cy="19" r="5.2"/><path d="M 8.5 9.5 C 10.5 14, 21.5 14, 23.5 9.5"/>',
    '<path d="M 8.5 9 C 12.5 11.2, 19.5 11.2, 23.5 9 M 8.5 23 C 12.5 20.8, 19.5 20.8, 23.5 23 M 12.8 10.3 L 12.8 21.7 M 19.2 10.3 L 19.2 21.7"/>',
    '<circle cx="10.2" cy="13.5" r="3.2"/><circle cx="21.8" cy="18.5" r="3.2"/><path d="M 7.5 11.7 C 11 7.6, 19.5 7.6, 25 11 M 24.5 20.3 C 21 24.4, 12.5 24.4, 7 21"/>',
    '<circle cx="10.5" cy="18.5" r="3"/><path d="M 12.8 16.2 C 11.5 9.5, 19.5 7.5, 20.5 13.5 C 21.2 17.5, 18.5 22, 22 22.5 C 23.5 22.7, 24.5 21.5, 24.5 20.2"/>',
    '<path d="M 7.5 11.5 C 8.5 9.5, 10 9.5, 10 12 L 10 21 M 10 13 C 10 9.5, 14.2 9.5, 14.2 13 L 14.2 21 M 14.2 13 C 14.2 9.5, 18.4 9.5, 18.4 13 L 18.4 20.5 C 18.4 23.5, 21 24.5, 23 23 M 18.4 15 C 21.5 12.5, 24.5 14.5, 22.5 18.5 C 21 21, 17.5 22.5, 15.8 24"/>',
    '<path d="M 7.5 18.5 L 12.2 18.5 A 4.8 4.8 0 1 1 19.8 18.5 L 24.5 18.5 M 7.5 22.5 L 24.5 22.5"/>',
    '<path d="M 7.5 11.5 C 8.5 9.5, 10 9.5, 10 12 L 10 21 M 10 13 C 10 9.5, 14.2 9.5, 14.2 13 L 14.2 21 M 14.2 13 C 14.2 9.5, 18.4 9.5, 18.4 13 L 18.4 20 C 18.4 23, 21.5 23, 24 19.5 M 21.2 19.2 L 24.2 19.2 L 24.2 22.2"/>',
    '<path d="M 8.5 23.5 L 23.5 8.5 M 16.5 8.5 L 23.5 8.5 L 23.5 15.5 M 11.5 14.5 L 17.5 20.5"/>',
    '<path d="M 7.5 11.5 L 10 10 L 13.2 20.5 L 16.8 11.5 C 18 9, 21.5 9.5, 21.5 13.5 C 21.5 18, 24.2 21, 21 23.5 C 18.5 25, 16.2 23, 17.2 20.5 C 18.2 18.5, 21.5 18.8, 24 21"/>',
    '<path d="M 7.5 14.5 L 10.5 11.5 L 13.2 14.5 L 16 11.5 L 18.8 14.5 L 21.5 11.5 L 24.5 14.5 M 7.5 20.5 L 10.5 17.5 L 13.2 20.5 L 16 17.5 L 18.8 20.5 L 21.5 17.5 L 24.5 20.5"/>',
    '<path d="M 10 8.5 C 14.5 12.5, 14.5 19.5, 10 23.5 M 22 8.5 C 17.5 12.5, 17.5 19.5, 22 23.5 M 7.5 16 L 24.5 16"/>'
  ];

  const PLANET_META = {
    sun:     { name: 'Słońce',         glyph: '☉', color: '#B4821E', role: 'Świadoma tożsamość i oś witalności (zaledwie 30% całego kosmogramu).' },
    moon:    { name: 'Księżyc',        glyph: '☽', color: '#5F6678', role: 'Potrzeba emocjonalnego domu, kojenia napięć i poczucia bezpieczeństwa w parze.' },
    mercury: { name: 'Merkury',        glyph: '☿', color: '#B86A1B', role: 'Styl rozmowy, kod ironii i sposób rozwiązywania sporów przy jednym stole.' },
    venus:   { name: 'Wenus',          glyph: '♀', color: '#39784B', role: 'Język estetyki, czułości i prezentów trafiających w zmysłowy gust.' },
    mars:    { name: 'Mars',           glyph: '♂', color: '#A83838', role: 'Impuls pożądania, stawianie granic oraz sposób przeżywania gniewu w relacji.' },
    jupiter: { name: 'Jowisz',         glyph: '♃', color: '#784696', role: 'Horyzont wspólnych planów, zaufania i ekspansji poza ciasną rutynę.' },
    saturn:  { name: 'Saturn',         glyph: '♄', color: '#6E5B49', role: 'Architekt trwałych zobowiązań, dojrzałości i tranzytu 28–30 r.ż.' },
    uranus:  { name: 'Uran',           glyph: '♅', color: '#1F7D8C', role: 'Potrzeba wolności, nagłych zwrotów akcji i wyjścia poza schemat.' },
    neptune: { name: 'Neptun',         glyph: '♆', color: '#336BA8', role: 'Wrażliwość, idealizacja partnera oraz cienka granica między intuicją a złudzeniem.' },
    pluto:   { name: 'Pluton',         glyph: '♇', color: '#743D82', role: 'Głębia transformacji, lęk przed utratą kontroli i magnetyzm kryzysów.' },
    node:    { name: 'Węzeł Północny', glyph: '☊', color: '#4B5799', role: 'Kierunek rozwoju i lekcje relacyjne, których dopiero uczysz się w dorosłości.' }
  };

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }
  function polar(r, deg) { const rad = deg * DEG; return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) }; }
  function toSVG(lng, asc) { return (((asc - lng + 180) % 360) + 360) % 360; }
  function angDist(a, b) { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  function signedDelta(a, b) { return ((a - b + 540) % 360) - 180; }

  function placePlanets(planets, asc) {
    const items = planets.map(p => ({ ...p, trueSa: toSVG(p.longitude, asc), nudgedSa: toSVG(p.longitude, asc), r: R_LEVELS[0] }));
    items.sort((a, b) => a.trueSa - b.trueSa);

    const clusters = [];
    let cur = [items[0]];
    for (let i = 1; i < items.length; i++) {
      if (angDist(items[i].trueSa, items[i - 1].trueSa) < 12.0) cur.push(items[i]);
      else { clusters.push(cur); cur = [items[i]]; }
    }
    if (clusters.length > 0 && angDist(items[items.length - 1].trueSa, items[0].trueSa) < 12.0) {
      if (cur !== clusters[0]) clusters[0] = cur.concat(clusters[0]);
    } else {
      clusters.push(cur);
    }

    clusters.forEach(cl => {
      if (cl.length === 1) { cl[0].r = R_LEVELS[0]; }
      else {
        cl.forEach((p, idx) => {
          p.r = R_LEVELS[idx % R_LEVELS.length];
          const sp = (idx - (cl.length - 1) / 2) * 5.0;
          p.nudgedSa = (p.trueSa + sp + 360) % 360;
        });
      }
    });

    for (let pass = 0; pass < 36; pass++) {
      let moved = false;
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = polar(items[i].r, items[i].nudgedSa), b = polar(items[j].r, items[j].nudgedSa);
          if (Math.hypot(b.x - a.x, b.y - a.y) < 34.0) {
            const d1 = signedDelta(items[i].nudgedSa, items[i].trueSa);
            const d2 = signedDelta(items[j].nudgedSa, items[j].trueSa);
            if (d1 > -14) items[i].nudgedSa = (items[i].nudgedSa - 1.1 + 360) % 360;
            if (d2 < 14) items[j].nudgedSa = (items[j].nudgedSa + 1.1) % 360;
            moved = true;
          }
        }
      }
      if (!moved) break;
    }
    return items.map(p => { const pos = polar(p.r, p.nudgedSa); return { ...p, px: pos.x, py: pos.y }; });
  }

  function describeSector(rIn, rOut, signIdx, asc) {
    const a1 = toSVG(signIdx * 30, asc), a2 = toSVG((signIdx + 1) * 30, asc);
    const p1 = polar(rIn, a1), p2 = polar(rOut, a1), p3 = polar(rOut, a2), p4 = polar(rIn, a2);
    return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} A ${rOut} ${rOut} 0 0 0 ${p3.x.toFixed(1)} ${p3.y.toFixed(1)} L ${p4.x.toFixed(1)} ${p4.y.toFixed(1)} A ${rIn} ${rIn} 0 0 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Z`;
  }

  function computeAspectChords(placed) {
    const defs = [
      { ang: 60, orb: 4.5, color: 'rgba(57, 120, 75, 0.34)', dash: 'none' },
      { ang: 90, orb: 5.5, color: 'rgba(168, 56, 56, 0.34)', dash: '3,3' },
      { ang: 120, orb: 5.5, color: 'rgba(201, 169, 110, 0.56)', dash: 'none' },
      { ang: 180, orb: 5.5, color: 'rgba(168, 56, 56, 0.42)', dash: '5,3' }
    ];
    let html = '';
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const diff = angDist(placed[i].longitude, placed[j].longitude);
        for (const asp of defs) {
          if (Math.abs(diff - asp.ang) <= asp.orb) {
            const p1 = polar(R_INNER - 2, placed[i].trueSa), p2 = polar(R_INNER - 2, placed[j].trueSa);
            html += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${asp.color}" stroke-width="1.15" ${asp.dash !== 'none' ? `stroke-dasharray="${asp.dash}"` : ''} />`;
            break;
          }
        }
      }
    }
    return html;
  }

  function renderHousesAndAxes(cusps, asc) {
    if (!cusps) return '';
    let html = '';
    for (let h = 1; h <= 12; h++) {
      const cLon = cusps[h] || 0;
      const aCusp = toSVG(cLon, asc);
      const isAxis = h === 1 || h === 4 || h === 7 || h === 10;
      const pIn = polar(R_INNER, aCusp), pOut = polar(isAxis ? R_OUTER : R_ZODIAC_IN, aCusp);
      html += `<line x1="${pIn.x.toFixed(1)}" y1="${pIn.y.toFixed(1)}" x2="${pOut.x.toFixed(1)}" y2="${pOut.y.toFixed(1)}" stroke="${isAxis ? '#B8A456' : 'rgba(180,150,95,0.34)'}" stroke-width="${isAxis ? '1.55' : '0.7'}" />`;

      const nextLon = cusps[h === 12 ? 1 : h + 1] || 0;
      const midLon = (cLon + ((nextLon - cLon + 360) % 360) / 2) % 360;
      const pNum = polar(R_INNER + 12, toSVG(midLon, asc));
      html += `<text x="${pNum.x.toFixed(1)}" y="${(pNum.y + 3).toFixed(1)}" text-anchor="middle" font-size="8.2" fill="rgba(90,78,58,0.62)" font-family="'JetBrains Mono', monospace">${ROMAN_HOUSES[h - 1]}</text>`;
    }
    const axes = [
      { label: 'AC', lon: cusps[1] }, { label: 'DC', lon: cusps[7] },
      { label: 'MC', lon: cusps[10] }, { label: 'IC', lon: cusps[4] }
    ];
    axes.forEach(ax => {
      const p = polar(R_OUTER + 12, toSVG(ax.lon, asc));
      html += `<text x="${p.x.toFixed(1)}" y="${(p.y + 3.5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#C9A96E" font-family="'JetBrains Mono', monospace">${ax.label}</text>`;
    });
    return html;
  }

  function renderWheelSvg(state) {
    const { placed, sunSignIdx, selectedKey, centerTag, asc, cusps, hasTime } = state;
    let ticks = '';
    for (let d = 0; d < 360; d += 2.5) {
      const sa = toSVG(d, asc), isMain = d % 30 === 0, isTen = d % 10 === 0, isFive = d % 5 === 0;
      const r2 = isMain ? R_OUTER : (isTen ? R_ZODIAC_IN + 9 : (isFive ? R_ZODIAC_IN + 6 : R_ZODIAC_IN + 3.5));
      const p1 = polar(R_ZODIAC_IN, sa), p2 = polar(r2, sa);
      ticks += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="#B8A456" stroke-width="${isMain ? '1.1' : '0.65'}" opacity="${isMain ? '0.9' : '0.55'}" />`;
    }
    let signs = '';
    for (let i = 0; i < 12; i++) {
      const isSun = i === sunSignIdx;
      if (isSun) signs += `<path d="${describeSector(R_ZODIAC_IN, R_OUTER, i, asc)}" fill="#C9A96E" fill-opacity="0.22" />`;
      const mid = polar((R_ZODIAC_IN + R_OUTER) / 2, toSVG(i * 30 + 15, asc));
      signs += `<g transform="translate(${(mid.x - 9.5).toFixed(1)}, ${(mid.y - 9.5).toFixed(1)}) scale(0.6)" fill="none" stroke="${isSun ? '#8B6B28' : '#5A4E3A'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SIGN_SVG_PATHS[i]}</g>`;
    }

    const houses = hasTime ? renderHousesAndAxes(cusps, asc) : '';
    const chords = computeAspectChords(placed);
    let nodes = '';
    placed.forEach(p => {
      const isSel = p.key === selectedKey;
      const rim = polar(R_ZODIAC_IN, p.trueSa), tick = polar(R_ZODIAC_IN - 4, p.trueSa), ctrl = polar((R_ZODIAC_IN + p.r) / 2, p.trueSa);
      const glyph = p.key === 'jupiter'
        ? `<g transform="translate(${p.px.toFixed(1)}, ${p.py.toFixed(1)}) translate(-0.8,-0.8) scale(0.8)" style="pointer-events:none;"><path d="M-5,-4 C-5,-8 1,-8 1,-4 C1,1 -5,1 -5,4 L7,4 M3,-4 L3,10" stroke="${p.color}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`
        : `<text x="${p.px.toFixed(1)}" y="${(p.py + 4).toFixed(1)}" text-anchor="middle" font-size="12" fill="${p.color}" font-family="'JetBrains Mono','Segoe UI Symbol',sans-serif" font-weight="700" style="pointer-events:none;">${escHtml(p.glyph)}</text>`;

      const degLabel = `${p.deg}°${p.isRetrograde ? 'R' : ''}`;
      nodes += `
        <line x1="${rim.x.toFixed(1)}" y1="${rim.y.toFixed(1)}" x2="${tick.x.toFixed(1)}" y2="${tick.y.toFixed(1)}" stroke="#B8A456" stroke-width="1.1" />
        <path d="M ${tick.x.toFixed(1)} ${tick.y.toFixed(1)} Q ${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${p.px.toFixed(1)} ${p.py.toFixed(1)}" fill="none" stroke="${isSel ? '#C9A96E' : 'rgba(140,110,60,0.45)'}" stroke-width="${isSel ? '1.4' : '0.75'}" stroke-dasharray="1.5,2" />
        <g class="neo-planet-node ${isSel ? 'is-active' : ''}" data-planet="${escHtml(p.key)}" tabindex="0" role="button" aria-label="${escHtml(p.name)} w znaku ${escHtml(p.signName)} ${escHtml(p.degStr)}">
          ${isSel ? `<circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="15.5" fill="#C9A96E" fill-opacity="0.24" stroke="#C9A96E" stroke-width="1.5" />` : ''}
          <circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="11.5" fill="#FFFFFF" stroke="${isSel ? '#8B6B28' : '#B8A456'}" stroke-width="${isSel ? '1.6' : '1'}" />
          ${glyph}
          <rect x="${(p.px - 14.5).toFixed(1)}" y="${(p.py + 12.2).toFixed(1)}" width="29" height="10.5" rx="5" fill="#FAF8F5" stroke="#C8B57A" stroke-width="0.6" />
          <text x="${p.px.toFixed(1)}" y="${(p.py + 19.6).toFixed(1)}" text-anchor="middle" font-size="6.8" fill="#4A3F2B" font-family="'JetBrains Mono', monospace" font-weight="600">${escHtml(degLabel)}</text>
        </g>
      `;
    });

    return `
      <svg class="neo-wheel-svg" viewBox="8 8 584 584" role="img" aria-label="Mapa nieba Astra Engine w standardzie Light Luxury Ivory i Gold">
        <circle cx="${CX}" cy="${CY}" r="${R_OUTER}" fill="#FAF8F5" stroke="#C8B57A" stroke-width="1.5" />
        <circle cx="${CX}" cy="${CY}" r="${R_ZODIAC_IN}" fill="#FAF6EE" stroke="#B8A456" stroke-width="0.8" />
        ${signs}${ticks}
        <circle cx="${CX}" cy="${CY}" r="${R_INNER}" fill="#FFFFFF" stroke="#C9BEB1" stroke-width="0.6" />
        ${houses}${chords}${nodes}
      </svg>
    `;
  }

  const state = { planets: [], placed: [], sunSignIdx: 0, selectedKey: 'venus', centerTag: 'TRANZYT DZIŚ', asc: 0, cusps: null, hasTime: false, reportNoticeVisible: false };

  function renderWheelState() {
    const mount = document.getElementById('flagship-wheel-mount');
    const readout = document.getElementById('wheel-planet-readout');
    if (!mount || !readout || !state.placed.length) return;
    mount.innerHTML = renderWheelSvg(state);

    readout.innerHTML = `
      <button type="button" id="natal-report-cta" class="neo-btn-primary" style="width:100%;">
        <span>Pobierz pełny raport o horoskopie natalnym</span>
        <span aria-hidden="true">&rarr;</span>
      </button>
      <div id="natal-report-notice" class="neo-readout-notice"${state.reportNoticeVisible ? '' : ' hidden'} role="status" aria-live="polite">
        Możliwość pobrania pełnego raportu o horoskopie natalnym jest obecnie w produkcji.
      </div>
    `;

    const ctaBtn = document.getElementById('natal-report-cta');
    const notice = document.getElementById('natal-report-notice');
    if (ctaBtn && notice) {
      ctaBtn.addEventListener('click', () => {
        state.reportNoticeVisible = true;
        notice.hidden = false;
      });
    }

    mount.querySelectorAll('.neo-planet-node').forEach(node => {
      const pick = () => {
        const k = node.getAttribute('data-planet');
        if (k && k !== state.selectedKey) { state.selectedKey = k; renderWheelState(); }
      };
      node.addEventListener('click', pick);
      node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
  }

  function applyChart(opts, tag) {
    if (!w.__DISPOSITOR_ENGINE__ || !opts || !opts.date) return null;
    const chart = w.__DISPOSITOR_ENGINE__.calcAllPlanets(opts.date, opts.time || '', opts.city || 'Warszawa');
    const filtered = chart.planets.filter(p => WHEEL_KEYS.has(p.key)).map(p => {
      const signIdx = Math.floor(p.longitude / 30) % 12;
      return { ...p, ...PLANET_META[p.key], signIdx, signLoc: SIGN_LOCATIVE[signIdx], degStr: p.degreeInSign };
    });

    let cusps = null, houseSystem = null;
    const asc = chart.hasTime && chart.ascLon !== null ? chart.ascLon : 0;
    if (chart.hasTime) {
      if (Math.abs(chart.city.lat) >= 66.55) {
        cusps = {};
        const baseSign = Math.floor(asc / 30);
        for (let h = 1; h <= 12; h++) cusps[h] = ((baseSign + h - 1) % 12) * 30;
        houseSystem = 'Whole Sign';
      } else if (w.SaturnPlacidus) {
        cusps = w.SaturnPlacidus.calcPlacidusCusps(chart.jd, chart.city.lat, chart.city.lon);
        houseSystem = 'Placidus';
      }
    }

    state.planets = filtered;
    state.placed = placePlanets(filtered, asc);
    state.sunSignIdx = filtered[0].signIdx;
    state.asc = asc;
    state.cusps = cusps;
    state.hasTime = chart.hasTime;
    state.centerTag = tag;
    renderWheelState();

    const ascDeg = Math.floor(asc % 30), ascMin = Math.floor((asc % 1) * 60);
    return {
      sun: filtered[0], moon: filtered[1], venus: filtered[3],
      hasTime: chart.hasTime, cityName: chart.city.name, houseSystem,
      ascendant: chart.hasTime ? { signName: chart.ascSign.name, degStr: `${ascDeg}°${ascMin < 10 ? '0' : ''}${ascMin}'` } : null
    };
  }

  w.FlagshipWheel = {
    init() {
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      return applyChart({ date, time, city: 'Warszawa' }, 'TRANZYT DZIŚ');
    },
    setChart(opts) { state.selectedKey = 'sun'; return applyChart(opts, 'TWÓJ UKŁAD'); },
    resetToday() { state.selectedKey = 'venus'; return this.init(); }
  };
  w.initFlagshipWheel = w.FlagshipWheel.init;
})(window);

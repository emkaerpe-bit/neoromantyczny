/**
 * NEOROMANTYCZNY — MODUŁ RELOKACYJNY (PORT Z ASTRA-ENGINE: RelocationAtlas + astroDignities)
 * Porównuje kosmogram urodzeniowy z relokowanym (koła Ivory & Gold + przesunięcia domów 10 planet).
 */
(function () {
  const SIGNS_EN = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
  const SIGNS_PL = ['Baran','Byk','Bliźnięta','Rak','Lew','Panna','Waga','Skorpion','Strzelec','Koziorożec','Wodnik','Ryby'];
  const SIGN_GLYPHS = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
  const ANGULAR = new Set([1, 4, 7, 10]);

  // Port z astra-engine/src/utils/astroDignities.js
  const RULERS = { sun:'Leo', moon:'Cancer', mercury:['Gemini','Virgo'], venus:['Taurus','Libra'], mars:['Aries','Scorpio'], jupiter:['Sagittarius','Pisces'], saturn:['Capricorn','Aquarius'], uranus:'Aquarius', neptune:'Pisces', pluto:'Scorpio' };
  const EXALT = { sun:'Aries', moon:'Taurus', mercury:'Virgo', venus:'Pisces', mars:'Capricorn', jupiter:'Cancer', saturn:'Libra' };
  const OPP = { Aries:'Libra', Taurus:'Scorpio', Gemini:'Sagittarius', Cancer:'Capricorn', Leo:'Aquarius', Virgo:'Pisces', Libra:'Aries', Scorpio:'Taurus', Sagittarius:'Gemini', Capricorn:'Cancer', Aquarius:'Leo', Pisces:'Virgo' };

  function getDignity(planetKey, signEn) {
    const r = RULERS[planetKey];
    if (Array.isArray(r) ? r.includes(signEn) : r === signEn) return { label:'Domicyl', color:'#34D399' };
    if (Array.isArray(r) ? r.some(x => OPP[x] === signEn) : (r && OPP[r] === signEn)) return { label:'Wygnanie', color:'#FB7185' };
    if (EXALT[planetKey] === signEn) return { label:'Wywyższenie', color:'#FBBF24' };
    if (EXALT[planetKey] && OPP[EXALT[planetKey]] === signEn) return { label:'Upadek', color:'#F97316' };
    return { label:'Peregryn', color:'rgba(250,248,245,0.48)' };
  }

  function norm360(x) { return ((x % 360) + 360) % 360; }
  function degInSign(lon) {
    const d = norm360(lon) % 30;
    const di = Math.floor(d);
    const mi = Math.round((d - di) * 60);
    return `${di}°${String(mi).padStart(2, '0')}'`;
  }
  function wholeSignHouse(lon, ascLon) {
    const pIdx = Math.floor(norm360(lon) / 30);
    const aIdx = Math.floor(norm360(ascLon) / 30);
    return ((pIdx - aIdx + 12) % 12) + 1;
  }
  function svgP(key, size, color) {
    return typeof window.ACG_PLANET_SVG === 'function' ? window.ACG_PLANET_SVG(key, size, color) : key;
  }

  const ZODIAC_SVG_PATHS = [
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

  function declusterRing(items, minGap) {
    const sorted = items.map(it => ({ ...it, displayLon: norm360(it.lon) })).sort((a, b) => a.displayLon - b.displayLon);
    for (let pass = 0; pass < 8; pass++) {
      for (let i = 0; i < sorted.length; i++) {
        const cur = sorted[i];
        const nxt = sorted[(i + 1) % sorted.length];
        let diff = nxt.displayLon - cur.displayLon;
        if (i === sorted.length - 1) diff += 360;
        if (diff < minGap) {
          const push = (minGap - diff) / 2;
          cur.displayLon = norm360(cur.displayLon - push);
          nxt.displayLon = norm360(nxt.displayLon + push);
        }
      }
    }
    return sorted;
  }

  function computeHouses(chart, lat, lon, fallbackAsc) {
    const useWholeSign = Math.abs(lat) >= 66.55 || !window.SaturnPlacidus;
    if (useWholeSign) {
      const s = Math.floor(norm360(fallbackAsc) / 30) * 30;
      const cusps = {};
      for (let i = 1; i <= 12; i++) cusps[i] = norm360(s + (i - 1) * 30);
      return { system: 'Whole Sign', cusps, houseOf: (pLon) => wholeSignHouse(pLon, fallbackAsc) };
    }
    const cusps = window.SaturnPlacidus.calcPlacidusCusps(chart.jd, lat, lon);
    return {
      system: 'Placidus',
      cusps,
      houseOf: (pLon) => window.SaturnPlacidus.getPlanetHousePlacidus(pLon, cusps, lat, cusps.armc, cusps.eps)
    };
  }

  // Koło zodiakalne Midnight Luxe przeniesione 1:1 z kalkulator-synastrii/synastry-engine.js (z domami Placidusa)
  function renderWheelSVG(chart, ascLon, mcLon, label, accentColor, houseCusps) {
    const strokeAccent = accentColor || '#C9A96E';
    const cx = 160, cy = 160, rOuter = 138, rMid = 104, rInner = 74;
    const DEG = Math.PI / 180;
    const ang = lon => (180 - (lon - ascLon)) * DEG;

    let ticks = '';
    for (let i = 0; i < 12; i++) {
      const sLon = i * 30;
      const a1 = ang(sLon);
      const aMid = ang(sLon + 15);
      const x1 = cx + rMid * Math.cos(a1), y1 = cy + rMid * Math.sin(a1);
      const x2 = cx + rOuter * Math.cos(a1), y2 = cy + rOuter * Math.sin(a1);
      const gx = cx + ((rOuter + rMid) / 2) * Math.cos(aMid);
      const gy = cy + ((rOuter + rMid) / 2) * Math.sin(aMid);
      ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(201,169,110,0.22)" stroke-width="0.8"/>`;
      ticks += `<g transform="translate(${(gx - 7).toFixed(1)},${(gy - 7).toFixed(1)}) scale(0.4375)" fill="none" stroke="rgba(201,169,110,0.82)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${ZODIAC_SVG_PATHS[i]}</g>`;
    }

    // Wierzchołki domów (Placidus lub Whole Sign fallback dla |lat| >= 66.55°)
    let housesSvg = '';
    for (let h = 1; h <= 12; h++) {
      const cLon = (houseCusps && isFinite(houseCusps[h])) ? houseCusps[h] : norm360(ascLon + (h - 1) * 30);
      const nLon = (houseCusps && isFinite(houseCusps[h === 12 ? 1 : h + 1])) ? houseCusps[h === 12 ? 1 : h + 1] : norm360(cLon + 30);
      const span = norm360(nLon - cLon);
      const a1 = ang(cLon);
      const aMid = ang(cLon + span / 2);
      const isAng = ANGULAR.has(h);
      const x1 = cx + 30 * Math.cos(a1), y1 = cy + 30 * Math.sin(a1);
      const x2 = cx + rMid * Math.cos(a1), y2 = cy + rMid * Math.sin(a1);
      const hx = cx + (rInner - 13) * Math.cos(aMid);
      const hy = cy + (rInner - 13) * Math.sin(aMid);
      housesSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isAng ? 'rgba(201,169,110,0.52)' : 'rgba(255,255,255,0.12)'}" stroke-width="${isAng ? '1.15' : '0.65'}"/>`;
      housesSvg += `<text x="${hx.toFixed(1)}" y="${(hy + 2.5).toFixed(1)}" text-anchor="middle" fill="${isAng ? '#E5C384' : 'rgba(250,248,245,0.44)'}" font-size="7.2" font-weight="${isAng ? '700' : '400'}" font-family="JetBrains Mono,monospace">${h}</text>`;
    }

    const keys = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'].filter(k => chart.planets[k]);
    const meta = window.ACG_DATA.PLANET_META;
    const pList = declusterRing(keys.map(k => ({ k, lon: chart.planets[k].lon })), 15);

    let leaders = '';
    let dots = '';
    pList.forEach(p => {
      const aDisp = ang(p.displayLon);
      const px = cx + rMid * Math.cos(aDisp), py = cy + rMid * Math.sin(aDisp);
      const diff = Math.abs(p.displayLon - p.lon);
      const aDiff = diff > 180 ? 360 - diff : diff;
      if (aDiff > 1.8) {
        const aTrue = ang(p.lon);
        const tx1 = cx + (rMid - 3) * Math.cos(aTrue), ty1 = cy + (rMid - 3) * Math.sin(aTrue);
        const tx2 = cx + (rMid + 3) * Math.cos(aTrue), ty2 = cy + (rMid + 3) * Math.sin(aTrue);
        leaders += `<line x1="${tx1.toFixed(1)}" y1="${ty1.toFixed(1)}" x2="${tx2.toFixed(1)}" y2="${ty2.toFixed(1)}" stroke="${strokeAccent}" stroke-width="1.1" stroke-opacity="0.6"/>`;
        leaders += `<line x1="${tx2.toFixed(1)}" y1="${ty2.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${strokeAccent}" stroke-width="0.7" stroke-dasharray="1.5,1.5" stroke-opacity="0.45"/>`;
      }
      dots += `<g><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="9.2" fill="#0D0D12" stroke="${strokeAccent}" stroke-width="1.2"/>` +
              `<g transform="translate(${(px - 5.5).toFixed(1)},${(py - 5.5).toFixed(1)})">${svgP(p.k, 11, strokeAccent)}</g></g>`;
    });

    const aAsc = ang(ascLon), aMc = ang(mcLon);
    const ascX = cx + rOuter * Math.cos(aAsc), ascY = cy + rOuter * Math.sin(aAsc);
    const mcX = cx + rOuter * Math.cos(aMc), mcY = cy + rOuter * Math.sin(aMc);
    const ascSign = SIGNS_PL[Math.floor(norm360(ascLon) / 30)];

    return `<svg viewBox="0 0 320 320" style="width:100%;max-width:295px;height:auto;margin:0 auto;display:block;">
      <circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="none" stroke="rgba(201,169,110,0.45)" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="${rMid}" fill="rgba(255,255,255,0.015)" stroke="rgba(201,169,110,0.3)" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${rInner}" fill="rgba(13,13,18,0.92)" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
      ${ticks}${housesSvg}
      <line x1="${cx}" y1="${cy}" x2="${ascX.toFixed(1)}" y2="${ascY.toFixed(1)}" stroke="${strokeAccent}" stroke-width="1.2" stroke-opacity="0.55"/>
      <line x1="${cx}" y1="${cy}" x2="${mcX.toFixed(1)}" y2="${mcY.toFixed(1)}" stroke="#C9A96E" stroke-width="1.1" stroke-dasharray="3,2.5" stroke-opacity="0.55"/>
      ${leaders}${dots}
      <circle cx="${cx}" cy="${cy}" r="30" fill="#0D0D12" stroke="rgba(201,169,110,0.38)" stroke-width="1"/>
      <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="${strokeAccent}" font-size="7.5" font-weight="700" font-family="JetBrains Mono,monospace">ASC</text>
      <text x="${cx}" y="${cy + 10}" text-anchor="middle" fill="#FAF8F5" font-size="9.5" font-family="Playfair Display,serif">${ascSign}</text>
      <text x="${cx}" y="313" text-anchor="middle" fill="rgba(250,248,245,0.68)" font-size="9" font-family="JetBrains Mono,monospace">${label}</text>
    </svg>`;
  }

  function formatBirthBadge() {
    const dEl = document.getElementById('acgDate');
    const tEl = document.getElementById('acgTime');
    const rawDate = dEl && dEl.value ? dEl.value : '';
    const rawTime = tEl && tEl.value ? tEl.value : '';
    let dateLabel = rawDate || 'Data urodzenia';
    if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
      const [y, m, d] = rawDate.split('-').map(Number);
      dateLabel = new Date(y, m - 1, d).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
    }
    return rawTime ? `${dateLabel} • ${rawTime}` : dateLabel;
  }

  function renderComparison(chart, birthCity, targetCity, computeAscMC, options) {
    const mount = document.getElementById('acgRelocationMount');
    if (!mount || !chart || !birthCity || !targetCity || typeof computeAscMC !== 'function') return;

    const relocEmpty = Boolean(options && options.relocEmpty);
    const natal = computeAscMC(chart.gast, chart.eps, birthCity.lat, birthCity.lon);
    const reloc = computeAscMC(chart.gast, chart.eps, targetCity.lat, targetCity.lon);
    const nH = computeHouses(chart, birthCity.lat, birthCity.lon, natal.ascLon);
    const rH = computeHouses(chart, targetCity.lat, targetCity.lon, reloc.ascLon);
    const nAscS = Math.floor(norm360(natal.ascLon) / 30), rAscS = Math.floor(norm360(reloc.ascLon) / 30);
    const nMcS  = Math.floor(norm360(natal.mcLon) / 30),  rMcS  = Math.floor(norm360(reloc.mcLon) / 30);
    const meta = window.ACG_DATA.PLANET_META;
    const keys = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'].filter(k => chart.planets[k]);

    const angularMoves = [];
    const rows = keys.map((k) => {
      const p = chart.planets[k];
      const sIdx = Math.floor(norm360(p.lon) / 30);
      const nh = nH.houseOf(p.lon);
      const rh = rH.houseOf(p.lon);
      const dig = getDignity(k, SIGNS_EN[sIdx]);
      const shifted = nh !== rh;
      const toAng = shifted && ANGULAR.has(rh);
      if (toAng) angularMoves.push(`${meta[k].name} (Dom ${rh})`);
      const rowStyle = toAng ? 'background:rgba(201,169,110,0.09);' : '';
      return `<tr style="${rowStyle}">
        <td style="color:${meta[k].color};font-weight:600;white-space:nowrap;">${svgP(k, 13, meta[k].color)} ${meta[k].name}</td>
        <td>${degInSign(p.lon)} ${SIGNS_PL[sIdx]}</td>
        <td style="color:${dig.color};font-size:0.76rem;">${dig.label}</td>
        <td>Dom ${nh}</td>
        <td style="font-weight:${toAng ? '700' : '500'};color:${toAng ? '#E5C384' : '#FAF8F5'};">Dom ${rh} ${toAng ? '★ KĄTOWY' : (shifted ? '→ przesunięty' : '— bez zmian')}</td>
      </tr>`;
    }).join('');

    const summary = angularMoves.length
      ? `W mieście <strong>${targetCity.name}</strong> do silnych domów kątowych (I / IV / VII / X) przesuwają się: <strong style="color:#E5C384;">${angularMoves.join(', ')}</strong>.`
      : `W mieście <strong>${targetCity.name}</strong> żadna planeta nie wchodzi bezpośrednio do nowego domu kątowego — sprawdź główne linie MC/IC/AC/DC powyżej.`;

    const aw = window.ACG_ASTRA_WHEEL;
    const badgeStr = formatBirthBadge();
    const relocCap = `ASC ${degInSign(reloc.ascLon)} ${SIGNS_PL[rAscS]} • MC ${degInSign(reloc.mcLon)} ${SIGNS_PL[rMcS]} • ${rH.system}`;
    const natalCap = `ASC ${degInSign(natal.ascLon)} ${SIGNS_PL[nAscS]} • MC ${degInSign(natal.mcLon)} ${SIGNS_PL[nMcS]} • ${nH.system}`;

    const astraStageHtml = aw ? `
      <div class="acg-astra-shell" id="acgAstraShell">
        <div class="acg-astra-topbar">
          <div class="acg-astra-brand">
            <span class="acg-astra-dot"></span>
            <span>Ad Astra v3.0 [Relokacja] Professional</span>
          </div>
          <div class="acg-astra-tabs" role="tablist">
            <button type="button" class="acg-astra-tab active" data-astra-tab="reloc">Relokowany • ${targetCity.name}</button>
            <button type="button" class="acg-astra-tab" data-astra-tab="natal">Urodzeniowy • ${birthCity.name}</button>
            <button type="button" class="acg-astra-tab" data-astra-tab="dual">Porównanie (2 koła)</button>
          </div>
        </div>
        <div id="acgAstraStage"></div>
      </div>` : '';

    const extraMountsHtml = ['acgParansMount', 'acgLocalSpaceMount', 'acgTransitsMount', 'acgAstraTablesMount']
      .map(id => (document.getElementById(id) ? '' : `<div id="${id}"></div>`))
      .join('');

    if (relocEmpty) {
      mount.innerHTML = extraMountsHtml;
    } else {
      mount.innerHTML = `<div style="margin-top:1.5rem;padding-top:1.4rem;border-top:1px solid rgba(201,169,110,0.22);">
      <div class="acg-kicker">Moduł Relokacyjny (Ad Astra v3.0) • Porównanie Urodzeniowy vs Relokowany</div>
      <h4 style="font-family:'Playfair Display',Georgia,serif;font-size:1.3rem;color:#FAF8F5;margin:0 0 0.55rem;">${birthCity.name} → ${targetCity.name}: Przesunięcie Osi i Domów (${rH.system})</h4>
      <p style="font-size:0.86rem;color:rgba(250,248,245,0.82);margin:0 0 1rem;line-height:1.6;">${summary}</p>
      ${astraStageHtml}
      <div class="acg-ephemeris-scroll" style="margin-top:1.35rem;">
        <table class="acg-ephemeris-table">
          <thead><tr><th>Planeta</th><th>Pozycja</th><th>Godność</th><th>Dom Urodzeniowy</th><th>Dom w ${targetCity.name}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      ${extraMountsHtml}
    </div>`;
    }

    if (!relocEmpty && aw) {
      const stage = document.getElementById('acgAstraStage');
      const ephHtml = aw.renderEphemerisCard(chart);
      const eqHtml = aw.renderElementsMatrixCard(chart);
      const relocSvg = aw.renderV5Radix(chart, reloc.ascLon, reloc.mcLon, rH, `Relokacja • ${targetCity.name}`, '#C9A96E');
      const natalSvg = aw.renderV5Radix(chart, natal.ascLon, natal.mcLon, nH, `Urodzeniowy • ${birthCity.name}`, '#FAF8F5');
      const wheelBox = (svg, barId, cap) => `
        <div class="acg-astra-wheel-wrap">
          <div class="v5-dark-wheel-wrap v5-wheel-stage" data-bar="${barId}" style="width:100%;max-width:480px;">
            ${svg}
            <div class="v5-wheel-tooltip" style="display:none;" aria-live="polite"></div>
          </div>
          <div class="acg-astra-wheel-cap">${cap}</div>
          <div id="${barId}" class="v5-iw-readout" style="width:100%;max-width:480px;">Najedź na znak, planetę, dom, oś lub linię aspektu, aby zobaczyć definicję.</div>
        </div>`;
      const drawStage = (mode) => {
        if (!stage) return;
        if (mode === 'dual') {
          stage.innerHTML = `<div class="acg-astra-dual">
            <div>
              <div class="acg-astra-city" style="margin:0 0 0.45rem;text-align:center;">Urodzeniowy • ${birthCity.name}</div>
              ${wheelBox(natalSvg, 'acgV5BarNatalDual', natalCap)}
            </div>
            <div>
              <div class="acg-astra-city" style="margin:0 0 0.45rem;text-align:center;color:#E5C384;">Relokowany • ${targetCity.name}</div>
              ${wheelBox(relocSvg, 'acgV5BarRelocDual', relocCap)}
            </div>
          </div>`;
        } else {
          const isReloc = mode !== 'natal';
          const cityLabel = isReloc ? `${targetCity.name}${targetCity.country ? ', ' + targetCity.country : ''}` : `${birthCity.name}${birthCity.country ? ', ' + birthCity.country : ''}`;
          stage.innerHTML = `<div class="acg-astra-layout">
            <div class="acg-astra-left">
              <div>
                <div class="acg-astra-meta-pill">${badgeStr}</div>
                <div class="acg-astra-city">${cityLabel}</div>
              </div>
              ${ephHtml}
              ${eqHtml}
            </div>
            ${wheelBox(isReloc ? relocSvg : natalSvg, isReloc ? 'acgV5BarReloc' : 'acgV5BarNatal', isReloc ? relocCap : natalCap)}
          </div>`;
        }
        if (window.__SYN_V5__ && window.__SYN_V5__.wheelDefs && typeof window.__SYN_V5__.wheelDefs.bindWheelTooltips === 'function') {
          window.__SYN_V5__.wheelDefs.bindWheelTooltips(stage);
        }
      };
      drawStage('reloc');
      mount.querySelectorAll('[data-astra-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          mount.querySelectorAll('[data-astra-tab]').forEach(b => b.classList.toggle('active', b === btn));
          drawStage(btn.getAttribute('data-astra-tab'));
        });
      });
    }

    const parMount = document.getElementById('acgParansMount');
    if (parMount && window.ACG_PARANS && typeof window.ACG_PARANS.renderParansPanel === 'function') {
      window.ACG_PARANS.renderParansPanel(parMount, chart, targetCity);
    }
    const lsMount = document.getElementById('acgLocalSpaceMount');
    if (lsMount && window.ACG_LOCALSPACE && typeof window.ACG_LOCALSPACE.renderLocalSpaceTable === 'function') {
      window.ACG_LOCALSPACE.renderLocalSpaceTable(lsMount, chart, birthCity);
    }
    const trMount = document.getElementById('acgTransitsMount');
    if (trMount && window.ACG_TRANSITS && typeof window.ACG_TRANSITS.renderTimingSection === 'function') {
      window.ACG_TRANSITS.renderTimingSection(trMount, chart, targetCity, reloc.ascLon, reloc.mcLon);
    }
    const atMount = document.getElementById('acgAstraTablesMount');
    if (atMount && window.ACG_ASTRA_TABLES && typeof window.ACG_ASTRA_TABLES.renderAstraSuite === 'function') {
      window.ACG_ASTRA_TABLES.renderAstraSuite(atMount, chart, reloc.ascLon, reloc.mcLon);
    }
  }

  window.ACG_RELOCATION = { renderComparison, getDignity };
})();

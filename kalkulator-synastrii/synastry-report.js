/**
 * NEOROMANTYCZNY — SILNIK PEŁNEGO RAPORTU SYNASTRII, KOMPOZYTU I KOSMOBIOLOGII EBERTINA
 * Architektura Ground Truth: Efemerydy JPL/Meeus, Midpointy Krótkiego Łuku, Tarcza 90°, Davison & Paywall CRO
 */
(function () {
  const _neoEsc = (x) => String(x || "").replace(/[&<>"']/g, (m) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const ZODIAC_NAMES = ['Baran','Byk','Bliźnięta','Rak','Lew','Panna','Waga','Skorpion','Strzelec','Koziorożec','Wodnik','Ryby'];
  const ZODIAC_GEN = ['Barana','Byka','Bliźniąt','Raka','Lwa','Panny','Wagi','Skorpiona','Strzelca','Koziorożca','Wodnika','Ryb'];
  const ZODIAC_GLYPHS = ["<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 8.5 13.5 C 7.5 8.5, 14 7.5, 16 14.5 L 16 25 M 23.5 13.5 C 24.5 8.5, 18 7.5, 16 14.5\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"19\" r=\"5.2\"/><path d=\"M 8.5 9.5 C 10.5 14, 21.5 14, 23.5 9.5\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 8.5 9 C 12.5 11.2, 19.5 11.2, 23.5 9 M 8.5 23 C 12.5 20.8, 19.5 20.8, 23.5 23 M 12.8 10.3 L 12.8 21.7 M 19.2 10.3 L 19.2 21.7\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><circle cx=\"10.2\" cy=\"13.5\" r=\"3.2\"/><circle cx=\"21.8\" cy=\"18.5\" r=\"3.2\"/><path d=\"M 7.5 11.7 C 11 7.6, 19.5 7.6, 25 11 M 24.5 20.3 C 21 24.4, 12.5 24.4, 7 21\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"18.5\" r=\"3\"/><path d=\"M 12.8 16.2 C 11.5 9.5, 19.5 7.5, 20.5 13.5 C 21.2 17.5, 18.5 22, 22 22.5 C 23.5 22.7, 24.5 21.5, 24.5 20.2\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 7.5 11.5 C 8.5 9.5, 10 9.5, 10 12 L 10 21 M 10 13 C 10 9.5, 14.2 9.5, 14.2 13 L 14.2 21 M 14.2 13 C 14.2 9.5, 18.4 9.5, 18.4 13 L 18.4 20.5 C 18.4 23.5, 21 24.5, 23 23 M 18.4 15 C 21.5 12.5, 24.5 14.5, 22.5 18.5 C 21 21, 17.5 22.5, 15.8 24\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 7.5 18.5 L 12.2 18.5 A 4.8 4.8 0 1 1 19.8 18.5 L 24.5 18.5 M 7.5 22.5 L 24.5 22.5\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 7.5 11.5 C 8.5 9.5, 10 9.5, 10 12 L 10 21 M 10 13 C 10 9.5, 14.2 9.5, 14.2 13 L 14.2 21 M 14.2 13 C 14.2 9.5, 18.4 9.5, 18.4 13 L 18.4 20 C 18.4 23, 21.5 23, 24 19.5 M 21.2 19.2 L 24.2 19.2 L 24.2 22.2\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 8.5 23.5 L 23.5 8.5 M 16.5 8.5 L 23.5 8.5 L 23.5 15.5 M 11.5 14.5 L 17.5 20.5\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 7.5 11.5 L 10 10 L 13.2 20.5 L 16.8 11.5 C 18 9, 21.5 9.5, 21.5 13.5 C 21.5 18, 24.2 21, 21 23.5 C 18.5 25, 16.2 23, 17.2 20.5 C 18.2 18.5, 21.5 18.8, 24 21\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 7.5 14.5 L 10.5 11.5 L 13.2 14.5 L 16 11.5 L 18.8 14.5 L 21.5 11.5 L 24.5 14.5 M 7.5 20.5 L 10.5 17.5 L 13.2 20.5 L 16 17.5 L 18.8 20.5 L 21.5 17.5 L 24.5 20.5\"/></svg>","<svg width=\"1.05em\" height=\"1.05em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;\" aria-hidden=\"true\"><path d=\"M 10 8.5 C 14.5 12.5, 14.5 19.5, 10 23.5 M 22 8.5 C 17.5 12.5, 17.5 19.5, 22 23.5 M 7.5 16 L 24.5 16\"/></svg>"];
  const ELEMENTS = ['Ogień','Ziemia','Powietrze','Woda'];
  const MODALITIES = ['Kardynalna','Stała','Zmienna'];
  const RULERS = ['Mars','Wenus','Merkury','Księżyc','Słońce','Merkury','Wenus','Pluton (Mars)','Jowisz','Saturn','Uran (Saturn)','Neptun (Jowisz)'];

  function norm360(d) { return ((d % 360) + 360) % 360; }

  function solveKepler(M_deg, e) {
    let Mk = norm360(M_deg) * DEG;
    let E = Mk;
    for (let i = 0; i < 7; i++) E = E - (E - e * Math.sin(E) - Mk) / (1 - e * Math.cos(E));
    return E;
  }

  function helioXY(a, e, I, L, wbar, Omega) {
    const w = (wbar - Omega) * DEG, Om = Omega * DEG, inc = I * DEG;
    const E = solveKepler(L - wbar, e);
    const xv = a * (Math.cos(E) - e);
    const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
    const x = (Math.cos(w) * Math.cos(Om) - Math.sin(w) * Math.sin(Om) * Math.cos(inc)) * xv
            + (-Math.sin(w) * Math.cos(Om) - Math.cos(w) * Math.sin(Om) * Math.cos(inc)) * yv;
    const y = (Math.cos(w) * Math.sin(Om) + Math.sin(w) * Math.cos(Om) * Math.cos(inc)) * xv
            + (-Math.sin(w) * Math.sin(Om) + Math.cos(w) * Math.cos(Om) * Math.cos(inc)) * yv;
    return { x, y };
  }

  function calcExtendedBodies(dateStr, timeStr, baseChart) {
    let jd = baseChart && baseChart.jd;
    if (!jd) {
      const [y, m, d] = dateStr.split('-').map(Number);
      const hasTime = Boolean(timeStr && timeStr.includes(':'));
      const [hh, mm] = hasTime ? timeStr.split(':').map(Number) : [12, 0];
      const tzOffset = (m >= 4 && m <= 10) ? 2 : 1;
      const utcDate = new Date(Date.UTC(y, m - 1, d, hh - tzOffset, mm, 0));
      jd = utcDate.getTime() / 86400000 + 2440587.5;
    }
    const T = (jd - 2451545.0) / 36525.0;

    const earthH = helioXY(1.00000261 + 0.00000562 * T, 0.01671123 - 0.00004392 * T, -0.00001531 - 0.01294668 * T, 100.46457166 + 35999.37244981 * T, 102.93768193 + 0.32327364 * T, 0.0);
    const mercH  = helioXY(0.38709927 + 0.00000037 * T, 0.20563593 + 0.00001906 * T, 7.00497902 - 0.00594749 * T, 252.25032350 + 149472.67411175 * T, 77.45779628 + 0.16047689 * T, 48.33076593 - 0.12534081 * T);
    const jupH   = helioXY(5.20288700 - 0.00011607 * T, 0.04838624 - 0.00013253 * T, 1.30439695 - 0.00183714 * T, 34.39644051 + 3034.74612775 * T, 14.72847983 + 0.21252668 * T, 100.47390909 + 0.20469106 * T);
    const satH   = helioXY(9.53667594 - 0.00125060 * T, 0.05386179 - 0.00050991 * T, 2.48599187 + 0.00193609 * T, 49.95424423 + 1222.49362201 * T, 92.59887831 - 0.41897216 * T, 113.66242448 - 0.28867794 * T);
    const plutoH = helioXY(39.48211675 - 0.00031596 * T, 0.24882730 + 0.00005170 * T, 17.14001206 + 0.00004818 * T, 238.92903833 + 145.20780515 * T, 224.06891629 - 0.04062942 * T, 110.30393684 - 0.01183482 * T);

    let mercury = norm360(Math.atan2(mercH.y - earthH.y, mercH.x - earthH.x) * RAD);
    let jupiter = norm360(Math.atan2(jupH.y - earthH.y, jupH.x - earthH.x) * RAD);
    let saturn  = norm360(Math.atan2(satH.y - earthH.y, satH.x - earthH.x) * RAD);
    let pluto   = norm360(Math.atan2(plutoH.y - earthH.y, plutoH.x - earthH.x) * RAD);
    let node    = norm360(125.04452 - 1934.136261 * T + 0.0020708 * T * T);
    let sun     = baseChart.sun;
    let moon    = baseChart.moon;
    let venus   = baseChart.venus;
    let mars    = baseChart.mars;
    const lilith = norm360(83.3532465 + 180.0 + 4069.0137287 * T - 0.0103200 * T * T);

    // Prefer unified open-source astronomy-engine (MIT) + True Node from V5 core when loaded
    if (typeof window !== 'undefined' && window.__SYN_V5__ && window.__SYN_V5__.core && typeof window.__SYN_V5__.core.rawLons === 'function') {
      const v5L = window.__SYN_V5__.core.rawLons(jd);
      if (v5L.sun != null) sun = v5L.sun;
      if (v5L.moon != null) moon = v5L.moon;
      if (v5L.mercury != null) mercury = v5L.mercury;
      if (v5L.venus != null) venus = v5L.venus;
      if (v5L.mars != null) mars = v5L.mars;
      if (v5L.jupiter != null) jupiter = v5L.jupiter;
      if (v5L.saturn != null) saturn = v5L.saturn;
      if (v5L.pluto != null) pluto = v5L.pluto;
      if (v5L.node != null) node = v5L.node;
    }

    return {
      jd,
      sun,
      moon,
      mercury,
      venus,
      mars,
      jupiter,
      saturn,
      pluto,
      lilith,
      node,
      asc: baseChart.asc,
      hasTime: baseChart.hasTime
    };
  }

  function formatPos(lon) {
    const n = norm360(lon);
    const idx = Math.floor(n / 30);
    const rem = n % 30;
    const deg = Math.floor(rem);
    const min = Math.floor((rem - deg) * 60);
    return {
      lon: n,
      idx,
      name: ZODIAC_NAMES[idx],
      gen: ZODIAC_GEN[idx],
      glyph: ZODIAC_GLYPHS[idx],
      element: ELEMENTS[idx % 4],
      modality: MODALITIES[idx % 3],
      ruler: RULERS[idx],
      deg,
      min,
      formatted: `${String(deg).padStart(2, '0')}°${String(min).padStart(2, '0')}'`
    };
  }

  // Short-Arc Midpoint (Ebertin / Composite Standard)
  function shortArcMidpoint(lon1, lon2) {
    const a = norm360(lon1), b = norm360(lon2);
    const diff = Math.abs(a - b);
    let mp = (a + b) / 2;
    if (diff > 180) mp = norm360(mp + 180);
    return norm360(mp);
  }

  function jdToDateString(jd) {
    const ms = (jd - 2440587.5) * 86400000;
    const dt = new Date(ms);
    return dt.toLocaleDateString('pl-PL', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  window.__SYNASTRY_DEEP_UTILS__ = {
    ZODIAC_NAMES, ZODIAC_GEN, ZODIAC_GLYPHS, ELEMENTS, MODALITIES, RULERS,
    norm360, calcExtendedBodies, formatPos, shortArcMidpoint, jdToDateString
  };
})();

(function () {
  const U = window.__SYNASTRY_DEEP_UTILS__;

  const getPairTexts = () => (typeof window !== 'undefined' && window.__SYN_PAIR_TEXTS__) || {};
  // Pary planetarne ładowane dynamicznie po weryfikacji płatności

  const JUPITER_GLYPH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:-2px;" xmlns="http://www.w3.org/2000/svg"><g transform="translate(12,12)"><path d="M-5,-4 C-5,-8 1,-8 1,-4 C1,1 -5,1 -5,4 L7,4 M3,-4 L3,10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g></svg>';

  function buildFullDossier(d) {
    const extA = U.calcExtendedBodies(d.dateA, document.getElementById('timeA')?.value || '', d.cA);
    const extB = U.calcExtendedBodies(d.dateB, document.getElementById('timeB')?.value || '', d.cB);

    const bodyDefs = [
      { key: 'sun', label: 'Słońce', glyph: '☉', role: 'Tożsamość i Kurs' },
      { key: 'moon', label: 'Księżyc', glyph: '☽', role: 'Emocje i Dom' },
      { key: 'mercury', label: 'Merkury', glyph: '☿', role: 'Słowo i Spór' },
      { key: 'venus', label: 'Wenus', glyph: '♀', role: 'Bliskość i Smak' },
      { key: 'mars', label: 'Mars', glyph: '♂', role: 'Pragnienie i Impuls' },
      { key: 'jupiter', label: 'Jowisz', glyph: JUPITER_GLYPH, role: 'Rozmach i Szczęście' },
      { key: 'saturn', label: 'Saturn', glyph: '♄', role: 'Granice i Trwałość' },
      { key: 'pluto', label: 'Pluton', glyph: '♇', role: 'Głębia i Wpływ' },
      { key: 'lilith', label: 'Lilith', glyph: '⚸', role: 'Pragnienie i Tabu' },
      { key: 'node', label: 'Węzeł Płn.', glyph: '☊', role: 'Kierunek Wzrostu' }
    ];

    const posA = {}, posB = {};
    const elemCount = { 'Ogień': 0, 'Ziemia': 0, 'Powietrze': 0, 'Woda': 0 };
    const modCount  = { 'Kardynalna': 0, 'Stała': 0, 'Zmienna': 0 };

    bodyDefs.forEach(b => {
      posA[b.key] = U.formatPos(extA[b.key]);
      posB[b.key] = U.formatPos(extB[b.key]);
      if (b.key !== 'pluto' && b.key !== 'lilith') {
        elemCount[posA[b.key].element]++;
        elemCount[posB[b.key].element]++;
        modCount[posA[b.key].modality]++;
        modCount[posB[b.key].modality]++;
      }
    });

    const fullAspects = [];
    const tabooAspects = [];
    const PERSONAL_KEYS = new Set(['sun', 'moon', 'mercury', 'venus', 'mars']);
    const EROTIC_CORE_KEYS = new Set(['sun', 'moon', 'venus', 'mars']);
    const SLOW_KEYS = new Set(['jupiter', 'saturn', 'pluto', 'node']);

    const elemCompat = (el1, el2) => {
      if (el1 === el2) return 1.0;
      if ((el1 === 'Ogień' && el2 === 'Powietrze') || (el1 === 'Powietrze' && el2 === 'Ogień')) return 0.65;
      if ((el1 === 'Ziemia' && el2 === 'Woda') || (el1 === 'Woda' && el2 === 'Ziemia')) return 0.65;
      return -0.55;
    };

    // 1. Bazowa Komunikacja (Merkury A x Merkury B + pomost emocjonalny Merkury x Księżyc)
    let commScore = 56;
    commScore += elemCompat(posA.mercury.element, posB.mercury.element) * 8.0;
    commScore += elemCompat(posA.mercury.element, posB.moon.element) * 3.5;
    commScore += elemCompat(posB.mercury.element, posA.moon.element) * 3.5;
    commScore += (elemCount['Powietrze'] - 3.5) * 1.4;
    const mercDiff = Math.abs(extA.mercury - extB.mercury);
    const mercAngle = mercDiff > 180 ? 360 - mercDiff : mercDiff;
    if (Math.abs(mercAngle - 150) <= 5.0) commScore -= 5.5;

    // 2. Bazowa Trwałość (Saturn + żywioł Ziemi + jakość Stała + stabilność Słońc i Księżyców)
    let saturnBond = 54;
    saturnBond += (elemCount['Ziemia'] - 3.5) * 2.0;
    if (modCount['Stała'] >= 4 && modCount['Stała'] <= 7) saturnBond += 4.5;
    else if (modCount['Stała'] <= 1) saturnBond -= 5.0;
    else if (modCount['Stała'] >= 9) saturnBond -= 2.5;
    saturnBond += elemCompat(posA.sun.element, posB.sun.element) * 3.5;
    saturnBond += elemCompat(posA.moon.element, posB.moon.element) * 4.0;

    // 3. Bazowy Indeks Obsesji i Tabu (Pluton x Lilith + sygnatura Skorpiona)
    let obsessionScore = 36;
    ['sun', 'moon', 'venus', 'mars'].forEach(k => {
      if (posA[k].name === 'Skorpion') obsessionScore += 3.5;
      if (posB[k].name === 'Skorpion') obsessionScore += 3.5;
    });
    if (posA.lilith.name === 'Skorpion') obsessionScore += 2.5;
    if (posB.lilith.name === 'Skorpion') obsessionScore += 2.5;

    let karmaHits = 0;
    const orbWeight = (orb, maxOrb) => Math.max(0.15, Math.pow(1 - (orb / maxOrb), 1.4));

    for (const bA of bodyDefs) {
      for (const bB of bodyDefs) {
        // Odrzucenie pokoleniowego szumu (wolna planeta do wolnej planety, np. Pluton-Pluton, Saturn-Pluton)
        if (SLOW_KEYS.has(bA.key) && SLOW_KEYS.has(bB.key)) continue;
        if (bA.key === 'lilith' && bB.key === 'lilith' && Math.abs(extA.jd - extB.jd) < 150) continue;

        const diff = Math.abs(extA[bA.key] - extB[bB.key]);
        const angle = diff > 180 ? 360 - diff : diff;
        const hasLum = (bA.key === 'sun' || bA.key === 'moon' || bB.key === 'sun' || bB.key === 'moon');
        const hasLilith = (bA.key === 'lilith' || bB.key === 'lilith');
        const hasPlutoOrSat = (bA.key === 'pluto' || bB.key === 'pluto' || bA.key === 'saturn' || bB.key === 'saturn');

        const maxConj = hasLilith ? 5.2 : (hasLum ? 10.0 : (hasPlutoOrSat ? 6.5 : 8.0));
        const maxTrine = hasLilith ? 4.6 : (hasLum ? 7.0 : (hasPlutoOrSat ? 5.6 : 6.0));
        const maxSext = hasLilith ? 3.8 : (hasLum ? 5.5 : (hasPlutoOrSat ? 4.5 : 4.5));
        const maxSq = hasLilith ? 4.6 : (hasLum ? 7.0 : (hasPlutoOrSat ? 5.6 : 6.0));
        const maxOpp = hasLilith ? 5.2 : (hasLum ? 9.0 : (hasPlutoOrSat ? 6.5 : 8.0));
        const maxQuinc = hasLilith ? 0 : 2.0;

        let asp = null;
        if (angle <= maxConj) asp = { name: 'Koniunkcja', sym: '☌', exact: 0, orb: angle, maxOrb: maxConj, tone: 'intense', color: '#C9A96E' };
        else if (Math.abs(angle - 120) <= maxTrine) asp = { name: 'Trygon', sym: '△', exact: 120, orb: Math.abs(angle - 120), maxOrb: maxTrine, tone: 'harmony', color: '#34D399' };
        else if (Math.abs(angle - 60) <= maxSext) asp = { name: 'Sekstyl', sym: '⚹', exact: 60, orb: Math.abs(angle - 60), maxOrb: maxSext, tone: 'harmony', color: '#34D399' };
        else if (Math.abs(angle - 90) <= maxSq) asp = { name: 'Kwadratura', sym: '□', exact: 90, orb: Math.abs(angle - 90), maxOrb: maxSq, tone: 'friction', color: '#FB7185' };
        else if (Math.abs(angle - 180) <= maxOpp) asp = { name: 'Opozycja', sym: '☍', exact: 180, orb: Math.abs(angle - 180), maxOrb: maxOpp, tone: 'polar', color: '#F59E0B' };
        else if (maxQuinc > 0 && Math.abs(angle - 150) <= maxQuinc) asp = { name: 'Kwinkunks', sym: '⚻', exact: 150, orb: Math.abs(angle - 150), maxOrb: maxQuinc, tone: 'friction', color: '#F59E0B' };

        if (asp) {
          const pairKey = [bA.key, bB.key].sort().join('-');
          const isHarm = asp.tone === 'harmony' || asp.tone === 'intense';
          const w = orbWeight(asp.orb, asp.maxOrb);

          // A) Algorytm Merkurego (Komunikacja)
          if (bA.key === 'mercury' || bB.key === 'mercury') {
            const other = bA.key === 'mercury' ? bB.key : bA.key;
            if (['mercury', 'sun', 'moon', 'venus', 'jupiter', 'node'].includes(other)) {
              const mWeight = other === 'mercury' ? 1.35 : (other === 'moon' || other === 'sun' ? 1.15 : 0.95);
              if (asp.tone === 'harmony' || asp.tone === 'intense') commScore += 11.0 * w * mWeight;
              else if (asp.tone === 'polar') commScore -= 4.5 * w * mWeight;
              else commScore -= 8.0 * w * mWeight;
            } else if (other === 'mars') {
              if (asp.tone === 'harmony') commScore += 5.5 * w;
              else if (asp.tone === 'intense') commScore -= 4.5 * w;
              else commScore -= 9.5 * w;
            } else if (other === 'saturn') {
              if (asp.tone === 'harmony') commScore += 6.5 * w;
              else if (asp.tone === 'intense') commScore -= 4.0 * w;
              else commScore -= 10.5 * w;
            } else if (other === 'pluto' || other === 'lilith') {
              if (asp.tone === 'harmony') commScore += 4.0 * w;
              else commScore -= 5.5 * w;
            }
          }

          // B) Algorytm Saturna (Trwałość i Granice — tylko kontakty z planetami osobistymi i Węzłem)
          if (bA.key === 'saturn' || bB.key === 'saturn') {
            const other = bA.key === 'saturn' ? bB.key : bA.key;
            if (PERSONAL_KEYS.has(other) || other === 'node') {
              const coreWeight = (other === 'sun' || other === 'moon' || other === 'venus') ? 1.3 : 0.85;
              if (asp.tone === 'harmony') saturnBond += 13.0 * w * coreWeight;
              else if (asp.tone === 'intense') saturnBond += (other === 'mars' ? 2.5 : (other === 'moon' ? 6.5 : 10.5)) * w * coreWeight;
              else if (asp.tone === 'polar') saturnBond -= 6.5 * w * coreWeight;
              else if (asp.tone === 'friction') saturnBond -= 9.5 * w * coreWeight;
            }
          }

          // C) Aktywacje Węzła Północnego (tylko z planetami osobistymi lub Lilith)
          if ((bA.key === 'node' && PERSONAL_KEYS.has(bB.key)) || (bB.key === 'node' && PERSONAL_KEYS.has(bA.key))) {
            karmaHits++;
            if (asp.tone === 'harmony' || asp.tone === 'intense') saturnBond += 3.5 * w;
          }

          // D) Algorytm Obsesji i Tabu (Pluton x Lilith w kontakcie z planetami osobistymi lub nawzajem)
          const isPlutoOrLilithA = (bA.key === 'pluto' || bA.key === 'lilith');
          const isPlutoOrLilithB = (bB.key === 'pluto' || bB.key === 'lilith');
          let isTabooHit = false;
          if (isPlutoOrLilithA || isPlutoOrLilithB) {
            const other = isPlutoOrLilithA ? bB.key : bA.key;
            const validTabooPair = EROTIC_CORE_KEYS.has(other)
              || (other === 'mercury' && (asp.tone === 'intense' || asp.tone === 'friction' || asp.tone === 'polar'))
              || (isPlutoOrLilithA && isPlutoOrLilithB && !(bA.key === 'pluto' && bB.key === 'pluto'));

            if (validTabooPair) {
              isTabooHit = true;
              const mult = (other === 'venus' || other === 'mars') ? 1.4
                         : (other === 'moon' || other === 'lilith' || other === 'pluto') ? 1.15
                         : (other === 'sun' ? 1.0 : 0.65);
              const basePts = asp.tone === 'intense' ? 16.5
                            : (asp.tone === 'friction' || asp.tone === 'polar') ? 14.0
                            : 7.5;
              obsessionScore += basePts * w * mult;
            }
          }

          const dirCtx = (window.SynNlgComposer && window.SynNlgComposer.resolveDirectionalAspect)
            ? window.SynNlgComposer.resolveDirectionalAspect({ bA, bB }, d)
            : { actor: { nom: d.nameA, gen: d.nameA, acc: d.nameA, ins: d.nameA }, reactor: { nom: d.nameB, gen: d.nameB, dat: d.nameB } };
          const pairEntry = getPairTexts()[pairKey];
          const M = window.SynPlMorphology;
          const elGA = M ? M.elemGen(posA[bA.key].element) : posA[bA.key].element;
          const elGB = M ? M.elemGen(posB[bB.key].element) : posB[bB.key].element;
          const customDesc = typeof pairEntry === 'function'
            ? pairEntry(dirCtx, isHarm)
            : (isHarm
              ? `Jakości ${elGA} i ${elGB} płynnie się tu dopełniają, więc porozumienie rodzi się bez zbędnego siłowania.`
              : `Zderzenie żywiołów ${elGA} i ${elGB} obnaża odmienne tempo reakcji i wymaga jasnych ustaleń wprost.`);

          const item = {
            bA, bB, posA: posA[bA.key], posB: posB[bB.key],
            ...asp,
            orbStr: `${asp.orb.toFixed(1)}°`,
            desc: customDesc
          };
          fullAspects.push(item);
          if (isTabooHit) {
            tabooAspects.push(item);
          }
        }
      }
    }

    fullAspects.sort((a, b) => a.orb - b.orb);
    tabooAspects.sort((a, b) => a.orb - b.orb);

    const HOUSE_MEANINGS = (window.__SYN_COMPOSITE_TEXTS__ && window.__SYN_COMPOSITE_TEXTS__.HOUSE_MEANINGS) || {};

    const buildCuspsFor = (chart) => {
      if (!chart || !chart.hasTime || !chart.city) return null;
      const lat = Number(chart.city.lat) || 52.05, lon = Number(chart.city.lon) || 20.43;
      const hasSP = typeof window !== 'undefined' && window.SaturnPlacidus && typeof window.SaturnPlacidus.calcPlacidusCusps === 'function';
      if (hasSP && Math.abs(lat) < 66.55) {
        const cu = window.SaturnPlacidus.calcPlacidusCusps(chart.jd, lat, lon);
        return { sys: 'Placidus', cusps: cu, asc: cu[1], houseOf: (pLon) => window.SaturnPlacidus.getPlanetHousePlacidus(pLon, cu, lat, cu.armc, cu.eps) };
      }
      const ascBase = hasSP ? window.SaturnPlacidus.calcPlacidusCusps(chart.jd, lat, lon)[1] : chart.asc;
      const s0 = Math.floor(U.norm360(ascBase) / 30) * 30;
      const cu = {};
      for (let h = 1; h <= 12; h++) cu[h] = U.norm360(s0 + (h - 1) * 30);
      return { sys: 'Whole Sign', cusps: cu, asc: ascBase, houseOf: (pLon) => ((Math.floor(U.norm360(pLon) / 30) - Math.floor(s0 / 30) + 12) % 12) + 1 };
    };
    const isNearCusp = (pLon, cuspsObj, h) => {
      if (!cuspsObj || !cuspsObj.cusps) return { nearCusp: false, nextHouse: h === 12 ? 1 : h + 1, distToNext: 99 };
      const nextH = h === 12 ? 1 : h + 1;
      const nextCusp = cuspsObj.cusps[nextH];
      const dist = U.norm360(nextCusp - pLon);
      return { nearCusp: dist >= 0 && dist <= 2.0, nextHouse: nextH, distToNext: dist };
    };
    const houseOverlays = [];
    const overlayTargets = [
      { key: 'sun', label: 'Słońce', glyph: '☉' },
      { key: 'moon', label: 'Księżyc', glyph: '☽' },
      { key: 'venus', label: 'Wenus', glyph: '♀' },
      { key: 'mars', label: 'Mars', glyph: '♂' },
      { key: 'lilith', label: 'Lilith', glyph: '⚸' }
    ];

    const cuspsObjA = buildCuspsFor(d.cA);
    if (extA.hasTime && extA.asc !== null && cuspsObjA) {
      const ascPosA = U.formatPos(cuspsObjA.asc);
      overlayTargets.forEach(t => {
        const h = cuspsObjA.houseOf(extB[t.key]);
        const nc = isNearCusp(extB[t.key], cuspsObjA, h);
        const deltaDeg = U.norm360(extB[t.key] - cuspsObjA.asc).toFixed(1);
        const cuspStart = U.formatPos(cuspsObjA.cusps[h]);
        const cuspEnd = U.formatPos(cuspsObjA.cusps[h === 12 ? 1 : h + 1]);
        houseOverlays.push({
          owner: d.nameA, guest: d.nameB, body: t, bodyPos: posB[t.key],
          ascPos: ascPosA, cuspStart, cuspEnd, deltaDeg, houseSys: cuspsObjA.sys,
          nearCusp: nc.nearCusp, nextHouse: nc.nextHouse, distToNext: nc.distToNext,
          house: h, meaning: HOUSE_MEANINGS[h]
        });
      });
    }
    const cuspsObjB = buildCuspsFor(d.cB);
    if (extB.hasTime && extB.asc !== null && cuspsObjB) {
      const ascPosB = U.formatPos(cuspsObjB.asc);
      overlayTargets.forEach(t => {
        const h = cuspsObjB.houseOf(extA[t.key]);
        const nc = isNearCusp(extA[t.key], cuspsObjB, h);
        const deltaDeg = U.norm360(extA[t.key] - cuspsObjB.asc).toFixed(1);
        const cuspStart = U.formatPos(cuspsObjB.cusps[h]);
        const cuspEnd = U.formatPos(cuspsObjB.cusps[h === 12 ? 1 : h + 1]);
        houseOverlays.push({
          owner: d.nameB, guest: d.nameA, body: t, bodyPos: posA[t.key],
          ascPos: ascPosB, cuspStart, cuspEnd, deltaDeg, houseSys: cuspsObjB.sys,
          nearCusp: nc.nearCusp, nextHouse: nc.nextHouse, distToNext: nc.distToNext,
          house: h, meaning: HOUSE_MEANINGS[h]
        });
      });
    }

    // Composite & Davison & Ebertin Midpoints
    const compSun  = U.formatPos(U.shortArcMidpoint(extA.sun, extB.sun));
    const compMoon = U.formatPos(U.shortArcMidpoint(extA.moon, extB.moon));
    const compVen  = U.formatPos(U.shortArcMidpoint(extA.venus, extB.venus));
    const compMar  = U.formatPos(U.shortArcMidpoint(extA.mars, extB.mars));
    const meanJD   = (extA.jd + extB.jd) / 2;
    const davisonDate = U.jdToDateString(meanJD);

    const mpSunMoonA = U.formatPos(U.shortArcMidpoint(extA.sun, extA.moon));
    const mpSunMoonB = U.formatPos(U.shortArcMidpoint(extB.sun, extB.moon));
    const mpVenMarA  = U.formatPos(U.shortArcMidpoint(extA.venus, extA.mars));
    const mpVenMarB  = U.formatPos(U.shortArcMidpoint(extB.venus, extB.mars));

    // Ebertin 90° Dial Cross-Hits (Orb <= 2.5° on 90° dial)
    const dial90Diff = (x, y) => {
      const d90 = Math.abs((x % 90) - (y % 90));
      return d90 > 45 ? 90 - d90 : d90;
    };
    const ebertinMarriageDelta = dial90Diff(mpSunMoonA.lon, mpSunMoonB.lon);
    const ebertinDesireDelta   = dial90Diff(mpVenMarA.lon, mpVenMarB.lon);

    if (ebertinMarriageDelta <= 4.5) saturnBond += (5.0 - ebertinMarriageDelta);
    if (ebertinDesireDelta <= 4.5) obsessionScore += (5.5 - ebertinDesireDelta);

    // Wpływ Nakładki Domów (jeśli podano godzinę urodzenia)
    if (houseOverlays.length > 0) {
      houseOverlays.forEach(o => {
        if (o.house === 3) commScore += 2.5;
        if (o.house === 7 || o.house === 4) saturnBond += 2.5;
        if (o.house === 8) obsessionScore += 4.5;
      });
    }

    const clamp = (v, min, max) => Math.max(min, Math.min(max, Math.round(v)));
    const commFinal = clamp(commScore, 34, 96);
    const saturnFinal = clamp(saturnBond, 35, 95);
    const obsessionFinal = clamp(obsessionScore, 29, 96);
    const totalIndex = clamp((d.syn.chemistry * 0.3 + d.syn.security * 0.3 + commFinal * 0.2 + saturnFinal * 0.2), 42, 97);

    return {
      bodyDefs, posA, posB, elemCount, modCount,
      fullAspects: fullAspects.slice(0, 16),
      tabooAspects: tabooAspects.slice(0, 6),
      houseOverlays,
      compSun, compMoon, compVen, compMar, davisonDate, meanJD, jdA: extA.jd, jdB: extB.jd,
      mpSunMoonA, mpSunMoonB, mpVenMarA, mpVenMarB,
      ebertinMarriageDelta, ebertinDesireDelta,
      commFinal, saturnFinal, obsessionFinal, karmaHits, totalIndex
    };
  }

  window.__SYNASTRY_BUILD_DOSSIER__ = buildFullDossier;
})();

(function () {
  const CT = () => (typeof window !== 'undefined' && window.__SYN_COMPOSITE_TEXTS__) || {};
  const COMPOSITE_ARCHETYPES = new Proxy([], {
    get(_, prop) {
      const arr = CT().COMPOSITE_ARCHETYPES || [];
      return Reflect.get(arr, prop);
    }
  });
  function getVerdict(d, dos) {
    return CT().getVerdict ? CT().getVerdict(d, dos) : { title: '', summary: '' };
  }

  function buildMidpointCardDef(def, signObj, type) {
    const map = (CT().MIDPOINT_SIGN_DESCRIPTIONS) || {};
    const list = map[type] || [];
    const signText = list[signObj.idx] || '';
    const genLabel = (signObj.gen || signObj.name).toUpperCase();
    return `
      <div style="line-height:1.55;color:rgba(250,248,245,0.92);">${def}</div>
      <div style="margin-top:0.65rem;padding:0.6rem 0.75rem;background:rgba(201,169,110,0.08);border:1px solid rgba(201,169,110,0.28);border-radius:0.65rem;">
        <div style="font-family:'JetBrains Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:0.12em;color:var(--champagne);font-weight:700;margin-bottom:0.25rem;">
          ✦ ZNAK: ${(signObj.name || '').toUpperCase()} (${signObj.glyph})
        </div>
        <div style="font-size:0.79rem;line-height:1.55;color:rgba(250,248,245,0.95);">${signText}</div>
      </div>`;
  }

  function renderTooltipCard(tag, bodyHtml, defText, basisText = '', extraStyle = '') {
    return `
      <div class="syn-stat-box syn-has-tooltip" tabindex="0" ${extraStyle ? `style="${extraStyle}"` : ''}>
        <div class="syn-tag-row">
          <div class="syn-card-tag">${tag}</div>
          <span class="syn-info-pill">ⓘ OBJAŚNIENIE</span>
        </div>
        ${bodyHtml}
        <div class="syn-tooltip-pop" role="tooltip">
          <span class="syn-tt-label">✦ Działanie w tej parze</span>
          <div class="syn-tt-def">${defText}</div>
          ${basisText ? `
            <span class="syn-tt-label" style="margin-top:0.65rem;"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><circle cx="16" cy="16" r="4" stroke-width="1.5"/><circle cx="16" cy="16" r="8.2" stroke-width="2.2" stroke-dasharray="2.4 4.05"/><circle cx="16" cy="16" r="10.8" stroke-width="0.7" opacity="0.45"/></svg>Skąd pochodzi ten wynik</span>
            <div style="font-size:0.77rem;line-height:1.52;color:rgba(201,169,110,0.92);">${basisText}</div>
          ` : ''}
        </div>
      </div>`;
  }

  window.__SYNASTRY_NARRATIVES__ = { COMPOSITE_ARCHETYPES, getVerdict, renderTooltipCard, buildMidpointCardDef };
})();

(function () {
  const N = window.__SYNASTRY_NARRATIVES__;

  function renderChaptersOneToFour(d, dos, verdict, unlocked = false) {
    const priceDisplay = '50 zł';
    const planetRows = dos.bodyDefs.map(b => {
      const pA = dos.posA[b.key];
      const pB = dos.posB[b.key];
      return `
        <tr>
          <td data-label="Punkt:"><span class="syn-glyph">${b.glyph}</span> <strong>${b.label}</strong> <span style="opacity:0.55;font-size:0.75rem;">(${b.role})</span></td>
          <td data-label="${d.nameA}:"><span class="syn-glyph">${pA.glyph}</span> ${pA.name} <span style="font-family:'JetBrains Mono',monospace;color:#C9A96E;font-size:0.78rem;">${pA.formatted}</span></td>
          <td data-label="${d.nameB}:"><span class="syn-glyph">${pB.glyph}</span> ${pB.name} <span style="font-family:'JetBrains Mono',monospace;color:#C9A96E;font-size:0.78rem;">${pB.formatted}</span></td>
          <td data-label="Żywioły:" style="font-size:0.78rem;opacity:0.8;">${pA.element} × ${pB.element}</td>
        </tr>`;
    }).join('');

    const aspectRows = dos.fullAspects.map(a => {
      const tip = (window.__GET_ASPECT_MUGOL_TIP__ && window.__GET_ASPECT_MUGOL_TIP__(a.name)) || {
        title: `${a.name} (${a.sym})`,
        desc: 'Wzajemne oddziaływanie energii planetarnych w Waszej relacji.'
      };
      return `
        <tr>
          <td data-label="Planeta:"><strong>${d.nameA}:</strong> <span class="syn-glyph">${a.bA.glyph}</span> ${a.bA.label} (${a.posA.name})</td>
          <td data-label="Aspekt:" style="color:${a.color};font-family:'JetBrains Mono',monospace;font-weight:600;">
            <span class="syn-asp-badge" tabindex="0">
              <span style="white-space:nowrap;">${a.sym} ${a.name} (${a.orbStr}) <span class="syn-info-pill" style="font-size:8px;padding:1px 5px;margin-left:2px;">ⓘ</span></span>
              <span class="syn-asp-tip">
                <strong style="color:${a.color};display:block;margin-bottom:3px;font-size:0.8rem;">${tip.title}</strong>
                ${tip.desc}
              </span>
            </span>
          </td>
          <td data-label="Partner:"><strong>${d.nameB}:</strong> <span class="syn-glyph">${a.bB.glyph}</span> ${a.bB.label} (${a.posB.name})</td>
          <td data-label="Znaczenie:" style="font-size:0.8rem;opacity:0.86;">${a.desc}</td>
        </tr>`;
    }).join('');

    const tabooAspectRows = (dos.tabooAspects || []).map(a => {
      const tip = (window.__GET_ASPECT_MUGOL_TIP__ && window.__GET_ASPECT_MUGOL_TIP__(a.name)) || {
        title: `${a.name} (${a.sym})`,
        desc: 'Wzajemne oddziaływanie energii planetarnych w Waszej relacji.'
      };
      return `
        <tr>
          <td data-label="Planeta:"><strong>${d.nameA}:</strong> <span class="syn-glyph">${a.bA.glyph}</span> ${a.bA.label} (${a.posA.name})</td>
          <td data-label="Aspekt:" style="color:${a.color};font-family:'JetBrains Mono',monospace;font-weight:600;">
            <span class="syn-asp-badge" tabindex="0">
              <span style="white-space:nowrap;">${a.sym} ${a.name} (${a.orbStr}) <span class="syn-info-pill" style="font-size:8px;padding:1px 5px;margin-left:2px;">ⓘ</span></span>
              <span class="syn-asp-tip">
                <strong style="color:${a.color};display:block;margin-bottom:3px;font-size:0.8rem;">${tip.title}</strong>
                ${tip.desc}
              </span>
            </span>
          </td>
          <td data-label="Partner:"><strong>${d.nameB}:</strong> <span class="syn-glyph">${a.bB.glyph}</span> ${a.bB.label} (${a.posB.name})</td>
          <td data-label="Znaczenie:" style="font-size:0.8rem;opacity:0.86;">${a.desc}</td>
        </tr>`;
    }).join('');

    const compArchText = N.COMPOSITE_ARCHETYPES[dos.compSun.idx];

    const marriageResonance = dos.ebertinMarriageDelta <= 4.5
      ? 'Na tarczy kosmobiologicznej Wasze punkty woli i emocji zbiegają się niemal w jednym miejscu, więc łatwo łapiecie wspólny rytm w zwykłych sprawach.'
      : 'Wasze punkty na tarczy leżą w osobnych rejonach — porozumienie przy stole i zaufanie nie spadają tu z nieba, lecz wyrastają z rozmów wprost i wzajemnej cierpliwości.';

    const T = N.renderTooltipCard;
    const M = N.buildMidpointCardDef;
    const Morph = window.SynPlMorphology;
    const atA = Morph ? Morph.atPerson(d.nameA, d.genderA) : ('u ' + d.nameA);
    const atB = Morph ? Morph.atPerson(d.nameB, d.genderB) : ('u ' + d.nameB);
    const genA = Morph ? Morph.inflectName(d.nameA, d.genderA).gen : d.nameA;
    const genB = Morph ? Morph.inflectName(d.nameB, d.genderB).gen : d.nameB;
    const isAnonA = !d.nameA || d.nameA === 'Ona' || d.nameA === 'On';
    const isAnonB = !d.nameB || d.nameB === 'Ona' || d.nameB === 'On';
    const personGenA = isAnonA ? (d.genderA === 'f' ? 'partnerki' : 'partnera') : genA;
    const personNomB = isAnonB ? (d.genderB === 'f' ? 'partnerka' : 'partner') : d.nameB;
    const personGenB = isAnonB ? (d.genderB === 'f' ? 'partnerki' : 'partnera') : genB;

    let lossTitle = 'To dopiero początek. Zobacz, co naprawdę dzieje się między Wami pod powierzchnią.';
    let lossDesc = 'Na starcie łatwo przeoczyć drobiazgi, o które po miesiącach rozbijają się nawet najbardziej zgrane pary. Otwórz pełną analizę, żeby zagrać w otwarte karty — poznaj czułe punkty bliskiej osoby, kalendarz na najbliższy rok i fundament Waszej relacji:';
    if (d.syn.friction >= 58 || dos.obsessionFinal >= 75 || d.syn.security < 58 || dos.commFinal < 58) {
      lossTitle = 'Sama chemia to za mało. Kto u Was rozdaje karty, a kto szybciej nabiera wody w usta?';
      lossDesc = 'Gdy opadają pierwsze emocje, między Wami łatwo dolać oliwy do ognia albo zamieść sprawę pod dywan. W pełnym raporcie widzisz czarno na białym, co odpala spięcia, jakie trzy zdania szybko studzą złość i czy ten związek przetrwa próbę czasu:';
    }

    return `
      <!-- ROZDZIAŁ I (WIDOCZNY WSTĘP — 14% RAPORTU) -->
      <div class="syn-report-chapter" style="border-color:rgba(201,169,110,0.35);">
        <div class="syn-chapter-num">ROZDZIAŁ I • GŁÓWNA SYNTEZA I UKŁAD ŻYWIOŁÓW</div>
        <h4 class="syn-chapter-title">${verdict.title}</h4>
        <p style="font-size:0.95rem;line-height:1.7;color:rgba(250,248,245,0.9);margin-bottom:1.25rem;">${verdict.summary}</p>
        <div class="syn-pill-grid">
          ${T(
            'DIALOG I TON SPORU (MERKURY)',
            `<div style="font-size:1.35rem;font-family:'JetBrains Mono',monospace;color:#C9A96E;font-weight:700;">${dos.commFinal}%</div>
             <div style="font-size:0.78rem;opacity:0.65;margin-top:0.2rem;">Sposób rozmowy i tempo wymiany zdań</div>`,
            'Pokazuje lekkość dialogu, wspólne poczucie humoru oraz zdolność rozbrajania nieporozumień bez kilkudniowego chłodu.',
            'Wskaźnik łączy żywioły Merkurego i Księżyca oraz ścisłość kątów do planet osobistych. Miękkie kontakty ze Słońcem, Księżycem, Wenus i Jowiszem otwierają dialog, a tarcia z Marsem lub Saturnem przypominają o ostrożniejszym tonie przy zmęczeniu.'
          )}
          ${T(
            'WIERNOŚĆ I GRANICE (SATURN)',
            `<div style="font-size:1.35rem;font-family:'JetBrains Mono',monospace;color:#34D399;font-weight:700;">${dos.saturnFinal}%</div>
             <div style="font-size:0.78rem;opacity:0.65;margin-top:0.2rem;">Słowność na lata i trwałe oparcie</div>`,
            'Odsłania fundament lojalności oraz cierpliwości. To kotwica, która trzyma związek w chudszym roku i pod presją obowiązków.',
            'Liczony na podstawie żywiołu Ziemi i jakości Stałej, rezonansu Osi Małżeństwa oraz aspektów Saturna do planet osobistych i Węzła Północnego. Miękkie kąty wzmacniają stałość, a napięcia wyznaczają lekcje granic.'
          )}
          ${T(
            'PUNKT CZASU DAVISONA',
            `<div style="font-size:1rem;font-family:'Playfair Display',serif;color:#FAF8F5;font-weight:700;margin-top:0.15rem;">${dos.davisonDate}</div>
             <div style="font-size:0.78rem;opacity:0.65;margin-top:0.2rem;">Astronomiczny środek Waszego czasu</div>`,
            'Data wyznaczająca wspólny kierunek duetu — pokazuje, w którą stronę razem dojrzewacie.'
          )}
          ${T(
            'ROZKŁAD ŻYWIOŁÓW PARY (16 PUNKTÓW)',
            `<div style="font-size:0.82rem;font-family:'JetBrains Mono',monospace;color:#FAF8F5;margin-top:0.25rem;">
               <svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.22em 0 0;color:#C9A96E" aria-hidden="true"><path d="M16.5 4.8C13.8 9.2 9.5 13 9.5 18.2a6.5 6.5 0 0 0 13 0c0-3.2-1.8-5.6-3.2-7.8c-.4 1.6-1.4 2.5-2.3 2.5c.2-2.6-.2-5.4-.5-8.1Z" stroke-width="1.65"/><path d="M16 15.8c1.2 1.8 1.5 3.3 1 4.6a1.8 1.8 0 0 1-2.5-.2c-.3-1.4.4-2.8 1.5-4.4Z" stroke-width="0.9" fill="currentColor" fill-opacity="0.28"/><line x1="11" y1="26.8" x2="21" y2="26.8" stroke-width="1" opacity="0.65"/></svg>${dos.elemCount['Ogień']} • <svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.22em 0 0;color:#C9A96E" aria-hidden="true"><path d="M9.5 26.8C12 20 14.5 13.5 20.5 6" stroke-width="1.6"/><path d="M17.2 11.2c-4.8-.8-7.5-3.2-6.8-6.4c3.5.4 6 2.5 6.8 6.4Z" stroke-width="1.45"/><path d="M14.2 17.8c4.6-1 8-.2 9.5 2.5c-3 2-6.5 1.2-9.5-2.5Z" stroke-width="1.45"/><path d="M11.8 22.5c-3.8-.5-6-.2-6.8 2.2c2.8 1.4 5.2.5 6.8-2.2Z" stroke-width="1.15" opacity="0.75"/></svg>${dos.elemCount['Ziemia']} • <svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.22em 0 0;color:#C9A96E" aria-hidden="true"><path d="M4.8 13.5c4.5-2.5 10.2-2 15.2-2a3.2 3.2 0 1 0-3-4.2" stroke-width="1.65"/><path d="M6.5 18.2h17a3 3 0 1 1-2.6 4.4" stroke-width="1.35"/><path d="M5.5 23.2c3.2 0 6.8 0 9.5 0a2 2 0 1 1-1.8 2.9" stroke-width="0.95" opacity="0.7"/></svg>${dos.elemCount['Powietrze']} • <svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.22em 0 0;color:#C9A96E" aria-hidden="true"><path d="M4.5 20.5c3.5-4.8 6.2-6 9.5-4.5c2.2 1 2.2 4.2 0 4.5c-1.8.2-2.6-1.2-1.8-2.2" stroke-width="1.65"/><path d="M12.5 22c4.5 1.8 8.8.8 14.5-2.5" stroke-width="1.5"/><path d="M22.2 6.5c1.8 2.8 2.8 4.4 2.8 5.8a2.8 2.8 0 1 1-5.6 0c0-1.4 1-3 2.8-5.8Z" stroke-width="1.3" fill="currentColor" fill-opacity="0.22"/></svg>${dos.elemCount['Woda']}
             </div>
             <div style="font-size:0.76rem;opacity:0.65;margin-top:0.2rem;">Kardynalne: ${dos.modCount['Kardynalna']} | Stałe: ${dos.modCount['Stała']} | Zmienne: ${dos.modCount['Zmienna']}</div>`,
            'Wspólny przekrój temperamentów: Ogień budzi zapał i ruch, Ziemia trzyma konkret i dotyk, Powietrze nakręca rozmowę, a Woda pogłębia czułość.'
          )}
          ${T(
            'MAGNETYZM I STREFY TABU (♇ PLUTON × ⚸ LILITH)',
            `<div style="font-size:1.35rem;font-family:'JetBrains Mono',monospace;color:#FB7185;font-weight:700;">${dos.obsessionFinal}%</div>
             <div style="font-size:0.78rem;opacity:0.7;margin-top:0.2rem;">♇ ${dos.posA.pluto.name}/${dos.posB.pluto.name} • ⚸ Lilith: ${dos.posA.lilith.name} × ${dos.posB.lilith.name}</div>`,
            'Mierzy siłę zmysłowego napięcia, pokusę wyłączności i obszary, gdzie zwykła grzeczność pęka pierwsza.',
            'Odrzuca pokoleniowe tło Plutona i bada wyłącznie osobiste zwarcia Plutona i Lilith ze Słońcem, Księżycem, Wenus oraz Marsem. Im ściślejszy orb i silniejsza oś Skorpiona, tym mocniejszy ładunek.'
          )}
          ${T(
            'SIATKA DOMÓW PARTNERSKICH (NAKŁADKA)',
            dos.houseOverlays.length > 0
              ? `<div style="font-size:0.92rem;font-family:'Playfair Display',serif;color:#C9A96E;font-weight:700;margin-top:0.15rem;">Aktywne Domy: ${dos.houseOverlays.slice(0, 3).map(o => `${o.body.glyph}→${o.house}. Dom`).join(' • ')}</div>
                 <div style="font-size:0.76rem;opacity:0.7;margin-top:0.2rem;">Wyliczono wejście planet w 12 domów Ascendentu</div>`
              : `<div style="font-size:0.9rem;font-family:'Playfair Display',serif;color:rgba(250,248,245,0.75);margin-top:0.15rem;">Podaj godzinę urodzenia wyżej ↑</div>
                 <div style="font-size:0.76rem;opacity:0.65;margin-top:0.2rem;">Odsłania 7. Dom Związku oraz 8. Dom Intymności</div>`,
            'Wskazuje, które rejony Twojego życia (m.in. 4. dom korzeni, 7. dom przymierza czy 8. dom intymności) najmocniej pobudzają planety partnera.',
            'Wymaga wpisania godziny urodzenia przynajmniej u jednego z Was, aby wyliczyć precyzyjny stopień Ascendentu i siatkę dwunastu domów.'
          )}
        </div>
        ${!unlocked && typeof window.__SYNASTRY_PREVIEW_CARDS__ === 'function' ? window.__SYNASTRY_PREVIEW_CARDS__() : ''}
      </div>

      <!-- LOSS AVERSION POPUP / GATEWAY (POKAZUJE ILE % CIĘ OMINĘŁO) -->
      <div class="syn-loss-gate" id="syn-loss-gate"${!unlocked ? ' style="margin-top:0.25rem;"' : ''}>
        <div class="syn-loss-badge">
          <span class="syn-loss-dot"></span>
          <span><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>ZAMKNIĘTE 86% RAPORTU WASZEJ RELACJI</span>
        </div>
        <h4 class="syn-loss-title">${lossTitle}</h4>
        <p class="syn-loss-desc">
          ${lossDesc}
        </p>
        <div class="syn-loss-meter">
          <div class="syn-loss-meter-labels">
            <span>Widoczne teraz: <strong style="color:#C9A96E;">14% (zarys)</strong></span>
            <span>Pozostało do otwarcia: <strong style="color:#FB7185;">86% pełnej analizy</strong></span>
          </div>
          <div class="syn-loss-bar">
            <div class="syn-loss-bar-fill" style="width:14%;"></div>
          </div>
        </div>
        <div class="syn-loss-grid">
          <div class="syn-loss-item">
            <span class="syn-loss-icon"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg></span>
            <div><strong>Skąd się bierze między Wami chłód? <span class="syn-loss-planet">(Księżyc ☽ i Mars ♂)</span></strong><p>Co zamyka serce ${atB} w kryzysie (${d.moonA.name} &times; ${d.moonB.name}), jakich słów unikać w nerwach oraz trzy gotowe zdania przerywające impas.</p></div>
          </div>
          <div class="syn-loss-item">
            <span class="syn-loss-icon"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg></span>
            <div><strong>Indeks Tabu i Obsesji <span style="color:#FB7185;">${dos.obsessionFinal}%</span> — <span class="syn-loss-planet">Wpływy Plutona i Lilith</span></strong><p>Skryte pragnienia, zazdrość, układ sił i jasna odpowiedź, kogo ta więź przyciąga mocniej (${dos.posA.lilith.name} &times; ${dos.posB.lilith.name}).</p></div>
          </div>
          <div class="syn-loss-item">
            <span class="syn-loss-icon"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg></span>
            <div><strong>Komu zależy mocniej, a kto się cofa? <span class="syn-loss-planet">(Bilans Inicjatywy)</span></strong><p>Rozkład zaangażowania między Wami — sprawdź, kto nadaje kierunek relacji, a kto boleśniej odczuwa każdy chłód.</p></div>
          </div>
          <div class="syn-loss-item">
            <span class="syn-loss-icon"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg></span>
            <div><strong>Czego w bliskości naprawdę szuka ${personNomB}? <span class="syn-loss-planet">(Wenus ♀ ${d.venB.name}${d.cB && d.cB.hasTime ? ' i Oś 12M' : ''})</span></strong><p>Język miłości i klucz do trafionych prezentów dla Wenus (${dos.posB.venus.name}), ważne tranzyty na najbliższy rok i pięć pytań na wieczór.</p></div>
          </div>
        </div>
        <div class="syn-loss-extra-note">+ W pełnym raporcie także: wspólny Kompozyt pary, próba Saturna (1, 3 i 7 lat), pełna tabela aspektów oraz gotowy PDF A4.</div>
        <div class="syn-sample-trigger-wrap">
          <button type="button" class="syn-sample-trigger" id="syn-sample-preview-trigger" aria-haspopup="dialog" aria-expanded="false">
            <span class="syn-sample-thumbs" aria-hidden="true">
              <img src="/kalkulator-synastrii/sample-report-1.jpg" alt="" width="28" height="40" loading="lazy" />
              <img src="/kalkulator-synastrii/sample-report-2.jpg" alt="" width="28" height="40" loading="lazy" />
              <img src="/kalkulator-synastrii/sample-report-3.jpg" alt="" width="28" height="40" loading="lazy" />
            </span>
            <span class="syn-sample-trigger-copy">
              <span class="syn-sample-trigger-text">Zobacz przykład gotowego raportu (PDF A4)</span>
              <span class="syn-sample-trigger-hint">~12 stron analizy &bull; kliknij, aby podejrzeć 7 rozdziałów</span>
            </span>
          </button>
        </div>
        <div style="margin-top:1.15rem;text-align:center;">
          <div class="syn-price-anchor">Konsultacja synastrii 1:1 u astrologa to koszt 350–500 zł. Tu otwierasz pełną księgę Waszej relacji od razu za <strong>${priceDisplay}</strong>.</div>
          <button type="button" class="syn-btn-paywall syn-loss-cta" id="syn-paywall-checkout-btn">
            <span>Odkryj sekret Waszej relacji!</span>
          </button>
          <div class="syn-trust-strip">
            <span>&#10003; Płatność jednorazowa — bez subskrypcji i ukrytych dopłat</span>
            <span>&#10003; Szybki BLIK, Przelewy24, Apple Pay lub karta (Stripe SSL)</span>
            <span>&#10003; Pełna treść od razu na ekranie + gotowy wydruk PDF A4</span>
            <span>&#10003; W razie kłopotu z dostępem napisz: <a href="mailto:kontakt@neoromantyczny.pl">kontakt@neoromantyczny.pl</a></span>
          </div>
        </div>
      </div>

      <!-- ZABLOKOWANA CZĘŚĆ DOSSIER (ROZDZIAŁY II - VII) -->
      <div class="syn-locked-content" id="syn-locked-dossier">
        ${!unlocked ? `
        <div class="syn-report-chapter"><div class="syn-chapter-num">ROZDZIAŁ II • PEŁNA EFEMERYDA 10 PUNKTÓW I SIATKA ASPEKTÓW</div><p style="opacity:0.65;">Kompletne zestawienie pozycji planetarnych oraz porównanie stylu rozmowy, gniewu i bliskości 1:1 odsłonią się zaraz po odblokowaniu.</p></div>
        <div class="syn-report-chapter"><div class="syn-chapter-num">ROZDZIAŁ III • KOMPOZYT PARY I DAVISON</div><p style="opacity:0.65;">Wspólna oś duetu, punkty środkowe Słońce/Księżyc/Wenus/Mars oraz lustro ról dla każdego z Was.</p></div>
        <div class="syn-report-chapter"><div class="syn-chapter-num">ROZDZIAŁ IV • KOSMOBIOLOGIA EBERTINA, PLUTON/LILITH I DOMY</div><p style="opacity:0.65;">Osie małżeństwa i pożądania, dynamika Plutona oraz nakładka dwunastu domów partnerskich otwierają się bez czekania.</p></div>` : `
        <div class="syn-report-chapter">
          <div class="syn-chapter-num">ROZDZIAŁ II • PEŁNA EFEMERYDA 10 PUNKTÓW (Z PLUTONEM I LILITH) ORAZ ASPEKTY</div>
          <h4 class="syn-chapter-title">Pozycje Planetarne i Ścisłe Kąty Międzyplanetarne</h4>
          <div class="syn-table-wrap">
            <table class="syn-table">
              <thead>
                <tr><th>Punkt / Planeta</th><th>${d.nameA} (Osoba I)</th><th>${d.nameB} (Osoba II)</th><th>Dialog Żywiołów</th></tr>
              </thead>
              <tbody>${planetRows}</tbody>
            </table>
          </div>
          <div class="syn-table-wrap" style="margin-top:1.25rem;">
            <table class="syn-table">
              <thead>
                <tr><th>Planeta (${d.nameA})</th><th>Aspekt i Orb</th><th>Planeta (${d.nameB})</th><th>Znaczenie w relacji</th></tr>
              </thead>
              <tbody>${aspectRows}</tbody>
            </table>
          </div>
        </div>

        <div class="syn-report-chapter">
          <div class="syn-chapter-num">ROZDZIAŁ III • HOROSKOP KOMPOZYTOWY I WYKRES DAVISONA</div>
          <h4 class="syn-chapter-title">Kim jesteście jako „My”? Wspólny środek ciężkości pary</h4>
          <p style="font-size:0.92rem;line-height:1.68;color:rgba(250,248,245,0.88);margin-bottom:1rem;">
            ${compArchText} Główny kierunek Waszego duetu wyznacza Słońce kompozytowe (<strong>${dos.compSun.name}</strong>).
          </p>
          <div class="syn-pill-grid">
            ${T(
              'SŁOŃCE KOMPOZYTOWE (KIERUNEK DUETU)',
              `<div style="font-size:1.1rem;font-family:'Playfair Display',serif;color:#FAF8F5;font-weight:700;"><span class="syn-glyph">${dos.compSun.glyph}</span> ${dos.compSun.name} (${dos.compSun.formatted})</div>
               <div style="font-size:0.78rem;opacity:0.75;margin-top:0.35rem;">Wspólny cel pary i wizerunek przed światem (${dos.compSun.element}).</div>`,
              M('Punkt środkowy obu Słońc — wspólny cel i sprawy, w których najlepiej działacie razem.', dos.compSun, 'compSun')
            )}
            ${T(
              'KSIĘŻYC KOMPOZYTOWY (KLIMAT DOMU)',
              `<div style="font-size:1.1rem;font-family:'Playfair Display',serif;color:#FAF8F5;font-weight:700;"><span class="syn-glyph">${dos.compMoon.glyph}</span> ${dos.compMoon.name} (${dos.compMoon.formatted})</div>
               <div style="font-size:0.78rem;opacity:0.75;margin-top:0.35rem;">Domowa atmosfera po pracy i szukanie ukojenia (${dos.compMoon.element}).</div>`,
              M('Punkt środkowy obu Księżyców — temperatura za zamkniętymi drzwiami i sposób wygaszania napięcia.', dos.compMoon, 'compMoon')
            )}
            ${T(
              'WENUS KOMPOZYTOWA (JĘZYK CZUŁOŚCI)',
              `<div style="font-size:1.1rem;font-family:'Playfair Display',serif;color:#FAF8F5;font-weight:700;"><span class="syn-glyph">${dos.compVen.glyph}</span> ${dos.compVen.name} (${dos.compVen.formatted})</div>
               <div style="font-size:0.78rem;opacity:0.75;margin-top:0.35rem;">Styl randek, dotyku i małych gestów (${dos.compVen.name}).</div>`,
              M('Punkt środkowy obu Wenus — wspólny gust, troska oraz gesty niosące ciepło w zwykłym tygodniu.', dos.compVen, 'compVenus')
            )}
            ${T(
              'MARS KOMPOZYTOWY (IMPULS I SPÓR)',
              `<div style="font-size:1.1rem;font-family:'Playfair Display',serif;color:#FAF8F5;font-weight:700;"><span class="syn-glyph">${dos.compMar.glyph}</span> ${dos.compMar.name} (${dos.compMar.formatted})</div>
               <div style="font-size:0.78rem;opacity:0.75;margin-top:0.35rem;">Inicjatywa działania, żar i temperatura sporu (${dos.compMar.name}).</div>`,
              M('Punkt środkowy obu Marsów — iskra pożądania, dynamika decyzji oraz sposób rozładowania gniewu.', dos.compMar, 'compMars')
            )}
          </div>
        </div>

        <div class="syn-report-chapter">
          <div class="syn-chapter-num">ROZDZIAŁ IV • KOSMOBIOLOGIA EBERTINA (TARCZA 90° • OSIE PRZYMIERZA I POŻĄDANIA)</div>
          <h4 class="syn-chapter-title">Punkty Czułe Słońce/Księżyc (☉/☽) i Wenus/Mars (♀/♂)</h4>
          <p style="font-size:0.9rem;line-height:1.68;color:rgba(250,248,245,0.86);margin-bottom:1rem;">
            W kosmobiologii tarczy 90° liczą się dwa główne punkty środkowe: oś między Słońcem a Księżycem oraz oś między Wenus a Marsem. ${marriageResonance}
          </p>
          <div class="syn-pill-grid">
            ${T(
              `OŚ MAŁŻEŃSTWA ☉/☽ (${d.nameA})`,
              `<div style="font-size:1rem;color:#C9A96E;font-weight:600;"><span class="syn-glyph">${dos.mpSunMoonA.glyph}</span> ${dos.mpSunMoonA.name} ${dos.mpSunMoonA.formatted} <span style="opacity:0.65;font-size:0.8rem;">(Mod 90°: ${(dos.mpSunMoonA.lon % 90).toFixed(1)}°)</span></div>
               <div style="font-size:0.76rem;opacity:0.7;margin-top:0.3rem;">Przymierze i lojalność ${atA}.</div>`,
              M(`Punkt środkowy Słońce/Księżyc ${atA} — wyznacza fundament oparcia w trwałej więzi.`, dos.mpSunMoonA, 'marriage')
            )}
            ${T(
              `OŚ MAŁŻEŃSTWA ☉/☽ (${d.nameB})`,
              `<div style="font-size:1rem;color:#C9A96E;font-weight:600;"><span class="syn-glyph">${dos.mpSunMoonB.glyph}</span> ${dos.mpSunMoonB.name} ${dos.mpSunMoonB.formatted} <span style="opacity:0.65;font-size:0.8rem;">(Mod 90°: ${(dos.mpSunMoonB.lon % 90).toFixed(1)}°)</span></div>
               <div style="font-size:0.76rem;opacity:0.7;margin-top:0.3rem;">Przymierze i lojalność ${atB}.</div>`,
              M(`Punkt środkowy Słońce/Księżyc ${atB} — wskazuje grunt sprzyjający wierności na lata.`, dos.mpSunMoonB, 'marriage')
            )}
            ${T(
              `OŚ POŻĄDANIA ♀/♂ (${d.nameA})`,
              `<div style="font-size:1rem;color:#FAF8F5;font-weight:600;"><span class="syn-glyph">${dos.mpVenMarA.glyph}</span> ${dos.mpVenMarA.name} ${dos.mpVenMarA.formatted} <span style="opacity:0.65;font-size:0.8rem;">(Mod 90°: ${(dos.mpVenMarA.lon % 90).toFixed(1)}°)</span></div>
               <div style="font-size:0.76rem;opacity:0.7;margin-top:0.3rem;">Temperament i chemia (${dos.mpVenMarA.element}).</div>`,
              M(`Punkt środkowy Wenus/Mars ${atA} — podpowiada, jaki dotyk i rytm najszybciej przełamują dystans.`, dos.mpVenMarA, 'desire')
            )}
            ${T(
              `OŚ POŻĄDANIA ♀/♂ (${d.nameB})`,
              `<div style="font-size:1rem;color:#FAF8F5;font-weight:600;"><span class="syn-glyph">${dos.mpVenMarB.glyph}</span> ${dos.mpVenMarB.name} ${dos.mpVenMarB.formatted} <span style="opacity:0.65;font-size:0.8rem;">(Mod 90°: ${(dos.mpVenMarB.lon % 90).toFixed(1)}°)</span></div>
               <div style="font-size:0.76rem;opacity:0.7;margin-top:0.3rem;">Temperament i dynamika zbliżeń (${dos.mpVenMarB.element}, Δ90°: ${dos.ebertinDesireDelta.toFixed(1)}°).</div>`,
              M(`Punkt środkowy Wenus/Mars ${atB} — opisuje rodzaj śmiałości i czułości, na który ${(d.nameB === 'Ona' || d.nameB === 'On') ? (d.genderB === 'f' ? 'partnerka' : 'partner') : d.nameB} reaguje najżywiej.`, dos.mpVenMarB, 'desire')
            )}
          </div>
        </div>

        <div class="syn-report-chapter" style="border-color:rgba(251,113,133,0.35);background:rgba(251,113,133,0.03);">
          <div class="syn-chapter-num" style="color:#FB7185;">ROZDZIAŁ IV-B • GŁĘBOKI MAGNETYZM: PLUTON (♇) I LILITH (⚸)</div>
          <h4 class="syn-chapter-title">Wskaźnik Intensywności i Sfera Tabu (${dos.obsessionFinal}%)</h4>
          <div class="syn-mono-meta" style="font-family:'JetBrains Mono',monospace;font-size:0.78rem;color:rgba(250,248,245,0.75);margin-bottom:0.75rem;">
            <strong>${d.nameA}:</strong> ⚸ Lilith ${dos.posA.lilith.name} (${dos.posA.lilith.formatted}) &bull; ♇ Pluton ${dos.posA.pluto.name} (${dos.posA.pluto.formatted}) &nbsp;|&nbsp;
            <strong>${d.nameB}:</strong> ⚸ Lilith ${dos.posB.lilith.name} (${dos.posB.lilith.formatted}) &bull; ♇ Pluton ${dos.posB.pluto.name} (${dos.posB.pluto.formatted})
          </div>
          <p style="font-size:0.9rem;line-height:1.68;color:rgba(250,248,245,0.88);margin-bottom:1rem;">
            Wenus i Mars prowadzą widoczny dialog pragnienia, za to <strong>Pluton</strong> oraz <strong>Czarny Księżyc Lilith</strong> sięgają do zazdrości, układu wpływów i tęsknot przemilczanych w zwykły dzień. Tu widać najbardziej osobisty, trudny do zignorowania wymiar Waszego przyciągania — oswojony przynosi niezwykle głębokie oddanie.
          </p>
          <div class="syn-grid-2" style="margin-bottom:0;">
            <div class="syn-stat-box" style="border-color:rgba(251,113,133,0.3);">
              <div class="syn-card-tag" style="color:#FB7185;">⚸ KOD LILITH: ${d.nameA} (${dos.posA.lilith.name})</div>
              <p style="font-size:0.86rem;line-height:1.62;margin-top:0.35rem;">
                Lilith ${atA} jest w znaku ${dos.posA.lilith.gen}. To miejsce, w którym nie znosi kontroli ani narzuconych zasad — próba ograniczenia swobody od razu budzi opór.
              </p>
            </div>
            <div class="syn-stat-box" style="border-color:rgba(251,113,133,0.3);">
              <div class="syn-card-tag" style="color:#FB7185;">⚸ KOD LILITH: ${d.nameB} (${dos.posB.lilith.name})</div>
              <p style="font-size:0.86rem;line-height:1.62;margin-top:0.35rem;">
                Lilith ${atB} w znaku ${dos.posB.lilith.gen} pokazuje to, co najbardziej przyciąga i czego nie da się oswoić. Namiętność zostaje, dopóki jest tu miejsce na własną przestrzeń i nieprzewidywalność.
              </p>
            </div>
          </div>
          ${dos.tabooAspects.length > 0 ? `
            <div style="margin-top:1.35rem;">
              <div class="syn-card-tag" style="color:#FB7185;margin-bottom:0.6rem;font-weight:700;">
                <svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M18.2 4.5L9 16.5h6.5l-2 11L23 14.5h-6.5l1.7-10Z" stroke-width="1.65" fill="currentColor" fill-opacity="0.14"/></svg>AKTYWNE STYKI PLUTON / LILITH W WASZEJ SIATCE (${dos.tabooAspects.length})
              </div>
              <div class="syn-table-wrap">
                <table class="syn-table">
                  <thead>
                    <tr>
                      <th>Planeta (${d.nameA})</th>
                      <th>Aspekt i Orb</th>
                      <th>Planeta (${d.nameB})</th>
                      <th>Działanie między Wami</th>
                    </tr>
                  </thead>
                  <tbody>${tabooAspectRows}</tbody>
                </table>
              </div>
            </div>
          ` : `
            <div style="margin-top:1.15rem;padding:0.9rem 1.1rem;background:rgba(0,0,0,0.25);border-radius:0.85rem;border:1px dashed rgba(251,113,133,0.25);font-size:0.85rem;line-height:1.6;color:rgba(250,248,245,0.78);">
              Brak ciasnych zwarć napięciowych Plutona i Lilith poniżej progu orbu — więź obywa się bez męczących cichych gier o władzę.
            </div>
          `}
        </div>

        <div class="syn-report-chapter">
          <div class="syn-chapter-num">ROZDZIAŁ IV-C • NAKŁADKA DOMÓW PARTNERSKICH (HOUSE OVERLAYS)</div>
          <h4 class="syn-chapter-title" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.6rem;">
            <span>Które pola zwykłego życia uruchamiają planety partnera?</span>
            <span class="syn-asp-badge" tabindex="0" style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:#C9A96E;">
              <span class="syn-info-pill" style="font-size:9px;padding:0.2rem 0.65rem;cursor:help;">ⓘ JAK TO CZYTAĆ?</span>
              <span class="syn-asp-tip">
                <strong style="color:#C9A96E;display:block;margin-bottom:4px;font-size:0.82rem;">✦ Czym są Domy Partnerskie?</strong>
                Po wpisaniu godziny urodzenia koło dzieli się na <strong>12 Domów</strong>, czyli dwanaście sfer życia (np. 1. Dom — wejście w kontakt, 4. Dom — gniazdo i korzenie, 5. Dom — randki i radość, 7. Dom — stałe przymierze, 8. Dom — głębokie zaufanie i namiętność).<br/><br/>
                Tabela wskazuje wprost, <strong>w jaki obszar Twojego horoskopu wpadają planety partnera</strong> — i co rozbudzają najsilniej.
              </span>
            </span>
          </h4>
          ${dos.houseOverlays.length > 0 ? `
            <p style="font-size:0.9rem;line-height:1.68;color:rgba(250,248,245,0.86);margin-bottom:1rem;">
              Zestawienie niżej pokazuje, do którego domu w kosmogramie gospodarza trafiają planety partnera i co tam uruchamiają:
            </p>
            <div class="syn-table-wrap">
              <table class="syn-table">
                <thead>
                  <tr><th>Planeta</th><th>Wchodzi do Domu</th><th>W horoskopie osoby</th><th>Efekt w relacji</th></tr>
                </thead>
                <tbody>
                  ${dos.houseOverlays.map(o => `
                    <tr>
                      <td data-label="Planeta:"><strong>${o.guest}:</strong> <span class="syn-glyph">${o.body.glyph}</span> ${o.body.label} <span style="opacity:0.7;font-size:0.78rem;">(${o.bodyPos.name})</span></td>
                      <td data-label="W Domu:" style="color:#C9A96E;font-family:'JetBrains Mono',monospace;font-weight:700;">
                        <span class="syn-asp-badge" tabindex="0">
                          <span style="white-space:nowrap;">${o.house}. DOM${o.nearCusp ? ` <span style="font-size:0.68rem;color:#F59E0B;font-weight:600;" title="Pogranicze ${o.house}. i ${o.nextHouse}. domu (${o.distToNext.toFixed(1)}° do kuspy)">(${o.house}/${o.nextHouse})</span>` : ''} <span class="syn-info-pill" style="font-size:8px;padding:1px 5px;margin-left:3px;">ⓘ</span></span>
                          <span class="syn-asp-tip">
                            <strong style="color:#C9A96E;display:block;margin-bottom:4px;font-size:0.82rem;">${o.body.glyph} ${o.body.label} (${o.guest}) w ${o.house}. Domu (${o.owner})</strong>
                            ${o.meaning}<br/><br/>
                            <span style="opacity:0.85;font-size:0.76rem;">Planeta <strong>${o.body.label}</strong> (${o.guest}) aktywuje sferę <strong>${o.house}. Domu</strong> (${o.owner}) i rozgrzewa ten temat między Wami.</span>
                          </span>
                        </span>
                      </td>
                      <td data-label="W horoskopie:"><strong>${o.owner}</strong></td>
                      <td data-label="Wpływ na relację:" style="font-size:0.81rem;opacity:0.88;">${o.meaning}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : `
            <p style="font-size:0.9rem;line-height:1.68;color:rgba(250,248,245,0.82);">
              Aby otworzyć mapę dwunastu domów partnerskich — w tym siódmy dom przymierza, ósmy dom intymności i piąty dom radości — podaj godzinę urodzenia przynajmniej u jednego z Was w formularzu wyżej.
            </p>
          `}
        </div>`}`;
  }

  window.__SYNASTRY_RENDER_CH1_4__ = renderChaptersOneToFour;
})();

(function () {
  const _neoEsc = (x) => String(x || "").replace(/[&<>"']/g, (m) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));
  let isReportUnlocked = false;
  let currentSynHash = '';
  let lastSynMountEl = null;
  let lastSynRawData = null;

  function getSynChartHash(d) {
    if (!window.NeoChartLock || !d) return '';
    return window.NeoChartLock.buildHash('synastria', {
      dateA: d.dateA, timeA: d.timeA, cityA: d.cityA,
      latA: d.cA && d.cA.city && d.cA.city.lat, lonA: d.cA && d.cA.city && d.cA.city.lon,
      dateB: d.dateB, timeB: d.timeB, cityB: d.cityB,
      latB: d.cB && d.cB.city && d.cB.city.lat, lonB: d.cB && d.cB.city && d.cB.city.lon
    });
  }

  function renderChaptersFiveToSevenAndPaywall(d, dos, verdict, unlocked = false, rawD = null, lockEntry = null) {
    const mailD = rawD || d;
    const priceDisplay = '50 zł';
    const hasPrezentownikBump = Boolean(unlocked && lockEntry && lockEntry.orderBump === 'prezentownik_bump');
    const isLocalHost = typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location.hostname);
    const bumpDownloadUrl = (lockEntry && lockEntry.downloadUrl) || (isLocalHost ? '/test-download/zodiakalny-prezentownik-preview.html' : '');
    const isFemA = d.genderA === 'f';
    const isFemB = d.genderB === 'f';
    const gp = (typeof window !== 'undefined' && window.__SYN_GIFT_PROFILES__) || [];
    const getProf = (body, key) => {
      const p = body.profile || (typeof body.idx === 'number' ? gp[body.idx] : null);
      return (p && p[key]) || { openKey: '', conflict: '', secretGift: '', venusGift: '' };
    };
    const profSunA = getProf(d.sunA, isFemA ? 'f' : 'm');
    const profSunB = getProf(d.sunB, isFemB ? 'f' : 'm');
    const profMoonA = getProf(d.moonA, isFemA ? 'f' : 'm');
    const profMoonB = getProf(d.moonB, isFemB ? 'f' : 'm');
    const profVenA = getProf(d.venA, isFemA ? 'f' : 'm');
    const profVenB = getProf(d.venB, isFemB ? 'f' : 'm');

    const mailSubject = encodeURIComponent(`Konsultacja Synastrii Partnerskiej 1:1: ${mailD.nameA} (${mailD.sunA.name}) & ${mailD.nameB} (${mailD.sunB.name})`);
    const mailBody = encodeURIComponent(
      `Dzień dobry,\n\nProszę o prywatną analizę synastrii partnerskiej 1:1:\n` +
      `- Osoba 1 (${mailD.nameA}): ur. ${mailD.dateA} | Słońce: ${mailD.sunA.name}, Księżyc: ${mailD.moonA.name}, Wenus: ${mailD.venA.name}, Mars: ${mailD.marA.name}\n` +
      `- Osoba 2 (${mailD.nameB}): ur. ${mailD.dateB} | Słońce: ${mailD.sunB.name}, Księżyc: ${mailD.moonB.name}, Wenus: ${mailD.venB.name}, Mars: ${mailD.marB.name}\n` +
      `- Wyliczone indeksy: Zgodność całkowita ${dos.totalIndex}%, Chemia ${mailD.syn.chemistry}%, Bezpieczeństwo ${mailD.syn.security}%, Napięcie ${mailD.syn.friction}%\n\n` +
      `Najważniejsze pytanie dotyczące naszej relacji:\n`
    );

    const Morph = (typeof window !== 'undefined' && window.SynPlMorphology) || null;
    const atB = Morph ? Morph.atPerson(d.nameB, d.genderB) : ('u ' + d.nameB);
    const isAnonB = !d.nameB || d.nameB === 'Ona' || d.nameB === 'On';
    const personGenB = isAnonB ? (d.genderB === 'f' ? 'partnerki' : 'partnera') : (Morph ? Morph.inflectName(d.nameB, d.genderB).gen : d.nameB);
    const ch1_4 = window.__SYNASTRY_RENDER_CH1_4__(d, dos, verdict, unlocked);

    return `
      ${unlocked && typeof window.__SYNASTRY_LOCKED_TOP_CARDS__ === 'function' ? window.__SYNASTRY_LOCKED_TOP_CARDS__() : ''}
      <section class="syn-paywall-section ${isReportUnlocked ? 'is-unlocked' : ''}" id="syn-dossier-section">
        ${unlocked ? `
        <div class="syn-paywall-header">
          <div>
            <div class="syn-card-tag">✦ PEŁNA ANALIZA SYNASTRII • 7 ROZDZIAŁÓW</div>
            <h3 style="font-family:'Playfair Display',Georgia,serif;font-size:1.75rem;color:#FAF8F5;margin:0.2rem 0 0 0;">
              Pełny Raport Relacji: ${d.nameA} <span style="color:#C9A96E;">&times;</span> ${d.nameB}
            </h3>
          </div>
          <div style="display:flex;align-items:center;gap:0.85rem;flex-wrap:wrap;">
            <div style="background:rgba(201,169,110,0.14);border:1px solid rgba(201,169,110,0.4);padding:0.5rem 1.1rem;border-radius:9999px;font-family:'JetBrains Mono',monospace;font-size:11px;color:#C9A96E;font-weight:700;">
              SPÓJNOŚĆ UKŁADU: ${dos.totalIndex}%
            </div>
            <button type="button" id="syn-print-pdf-top" class="syn-btn-secondary syn-no-print" style="${isReportUnlocked ? 'display:inline-flex;' : 'display:none;'}">
              <span>⤓ Zapisz / Drukuj PDF (A4)</span>
            </button>
          </div>
        </div>
        ${hasPrezentownikBump && bumpDownloadUrl ? `
        <div id="syn-bump-fulfillment-card" class="syn-no-print" style="margin:0 0 1rem;padding:0.55rem 0.9rem;border-radius:0.75rem;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.35);display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
          <img src="/hero_mockup.webp" alt="Okładka Zodiakalnego Prezentownika" width="28" height="40" style="border-radius:4px;border:1px solid rgba(201,168,76,0.4);object-fit:cover;flex-shrink:0;" />
          <div style="flex:1;min-width:190px;">
            <div class="syn-card-tag" style="color:#34D399;font-size:9.5px;margin-bottom:0.08rem;">&#10003; DODATEK ODBLOKOWANY &bull; ZODIAKALNY PREZENTOWNIK (PDF)</div>
            <div style="font-family:'Playfair Display',Georgia,serif;font-size:0.9rem;font-weight:600;color:#FAF8F5;margin:0;">Twój e-book (136 stron) jest gotowy do pobrania</div>
          </div>
          <a href="${_neoEsc(bumpDownloadUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;padding:0.46rem 0.95rem;border-radius:9999px;background:rgba(201,168,76,0.18);border:1px solid rgba(201,168,76,0.6);color:#E8D399;font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;text-decoration:none;white-space:nowrap;">
            <span>⤓ Pobierz Prezentownik (PDF)</span>
          </a>
        </div>
        ` : ''}
        ` : ''}

        <div class="syn-teaser-body">
          ${ch1_4}

            ${!unlocked ? `
            <div class="syn-report-chapter"><div class="syn-chapter-num">ROZDZIAŁ V–VII • KRYZYSY, OŚ WĘZŁÓW I ZŁOTY PREZENT</div><p style="opacity:0.65;">Zdania gaszące napięcie, próg trwałości Saturna oraz prezentowy kod Wenus otwierają się natychmiast po odblokowaniu.</p></div>
          </div>` : `
            <div class="syn-report-chapter">
              <div class="syn-chapter-num">ROZDZIAŁ V • ROZBROJENIE SPORU I POWRÓT DO ZGODY</div>
              <h4 class="syn-chapter-title">Co gasi złość i otwiera dialog po spięciu</h4>
              <p style="font-size:0.9rem;line-height:1.68;color:rgba(250,248,245,0.86);margin-bottom:1rem;">
                W ostrej chwili <strong>${(d.nameA === 'Ona' || d.nameA === 'On') ? ((d.nameB === 'Ona' || d.nameB === 'On') && d.genderA === d.genderB ? 'pierwsza osoba' : (d.genderA === 'f' ? 'partnerka' : 'partner')) : d.nameA}</strong> reaguje przez ${dos.posA.moon.idx === dos.posA.mars.idx ? `Księżyc i Marsa (${dos.posA.moon.name})` : `Księżyc (${dos.posA.moon.name}) oraz Marsa (${dos.posA.mars.name})`}, natomiast <strong>${(d.nameB === 'Ona' || d.nameB === 'On') ? (d.genderB === 'f' ? 'partnerka' : 'partner') : d.nameB}</strong> odzyskuje równowagę przez ${dos.posB.moon.idx === dos.posB.mars.idx ? `Księżyc i Marsa (${dos.posB.moon.name})` : `Księżyc (${dos.posB.moon.name}) oraz Marsa (${dos.posB.mars.name})`}. Gdy robi się gęsto, sięgnijcie po zdania z kart poniżej i omijajcie wypisane zapalniki:
              </p>
              <div class="syn-grid-2" style="margin-bottom:0;">
                <div class="syn-stat-box">
                  <div class="syn-card-tag">WEJŚCIE W DIALOG — ${d.nameA} (☉ ${d.sunA.name} • ☽ ${dos.posA.moon.name} • ♂ ${dos.posA.mars.name})</div>
                  <p style="font-size:0.86rem;line-height:1.62;margin-top:0.4rem;">${profSunA.openKey}</p>
                  <p style="font-size:0.82rem;opacity:0.86;line-height:1.58;margin-top:0.55rem;border-top:1px solid rgba(255,255,255,0.08);padding-top:0.5rem;"><strong style="color:#C9A96E;">Odruch w napięciu (☽ ${dos.posA.moon.name}):</strong> ${profMoonA.conflict}</p>
                </div>
                <div class="syn-stat-box">
                  <div class="syn-card-tag">WEJŚCIE W DIALOG — ${d.nameB} (☉ ${d.sunB.name} • ☽ ${dos.posB.moon.name} • ♂ ${dos.posB.mars.name})</div>
                  <p style="font-size:0.86rem;line-height:1.62;margin-top:0.4rem;">${profSunB.openKey}</p>
                  <p style="font-size:0.82rem;opacity:0.86;line-height:1.58;margin-top:0.55rem;border-top:1px solid rgba(255,255,255,0.08);padding-top:0.5rem;"><strong style="color:#C9A96E;">Odruch w napięciu (☽ ${dos.posB.moon.name}):</strong> ${profMoonB.conflict}</p>
                </div>
              </div>
            </div>

            <div class="syn-report-chapter">
              <div class="syn-chapter-num">ROZDZIAŁ VI • KIERUNEK WĘZŁÓW (☊) I PRÓBA SATURNA (♄)</div>
              <h4 class="syn-chapter-title">Wspólny Kierunek, Granice i Horyzont na Lata</h4>
              <div class="syn-mono-meta" style="font-family:'JetBrains Mono',monospace;font-size:0.78rem;color:#C9A96E;margin-bottom:0.65rem;">
                ☊ Węzły: ${d.nameA} (${dos.posA.node.name} ${dos.posA.node.formatted}) &bull; ${d.nameB} (${dos.posB.node.name} ${dos.posB.node.formatted}) &nbsp;|&nbsp; ♄ Saturn: ${dos.posA.saturn.name} &times; ${dos.posB.saturn.name} (${dos.saturnFinal}%)
              </div>
              <p style="font-size:0.9rem;line-height:1.68;color:rgba(250,248,245,0.88);">
                Kierunek wzrostu w tej relacji wytycza Węzeł Północny (${dos.posA.node.name} oraz ${dos.posB.node.name}), za to Saturn weryfikuje słowność, granice i cierpliwość wtedy, gdy opada pierwsza fala emocji.
              </p>
            </div>

            <div class="syn-report-chapter" id="syn-gift-chapter" style="border-color:rgba(201,169,110,0.5);background:rgba(201,169,110,0.05);">
              <div class="syn-chapter-num">ROZDZIAŁ VII • ZŁOTY KOD PREZENTOWY I ZMYSŁOWY KLUCZ WENUS</div>
              <h4 class="syn-chapter-title">Który gest i prezent trafia prosto w gust?</h4>
              <div class="syn-grid-2" style="margin-bottom:0;">
                <div class="syn-stat-box" style="border-color:rgba(201,169,110,0.4);">
                  <div class="syn-card-tag">ZŁOTY PODARUNEK — ${d.nameB} (${d.sunB.name} / Wenus: ${d.venB.name})</div>
                  <p style="font-size:0.95rem;line-height:1.65;color:#FAF8F5;font-family:'Playfair Display',serif;font-style:italic;margin-top:0.4rem;">„${profSunB.secretGift}”</p>
                  <p style="font-size:0.82rem;opacity:0.75;margin-top:0.5rem;">${profVenB.venusGift}</p>
                </div>
                <div class="syn-stat-box" style="border-color:rgba(201,169,110,0.4);">
                  <div class="syn-card-tag">ZŁOTY PODARUNEK — ${d.nameA} (${d.sunA.name} / Wenus: ${d.venA.name})</div>
                  <p style="font-size:0.95rem;line-height:1.65;color:#FAF8F5;font-family:'Playfair Display',serif;font-style:italic;margin-top:0.4rem;">„${profSunA.secretGift}”</p>
                  <p style="font-size:0.82rem;opacity:0.75;margin-top:0.5rem;">${profVenA.venusGift}</p>
                </div>
              </div>
              <div class="syn-no-print" style="margin-top:1.5rem;text-align:center;display:flex;flex-wrap:wrap;justify-content:center;gap:1rem;">
                <button type="button" id="syn-print-pdf-bottom" class="syn-btn-main" style="padding:0.95rem 2.2rem;font-size:0.85rem;">
                  <span>⤓ Zapisz Pełny Raport Synastrii (PDF / Druk A4)</span>
                </button>
                ${hasPrezentownikBump && bumpDownloadUrl ? `
                <a href="${_neoEsc(bumpDownloadUrl)}" target="_blank" rel="noopener noreferrer" class="syn-btn-secondary" style="border-color:rgba(201,168,76,0.65);color:#F5E4A0;">
                  <span>⤓ Pobierz Zodiakalny Prezentownik (PDF)</span>
                </a>
                ` : ''}
                <a href="mailto:kontakt@neoromantyczny.pl?subject=Indywidualna%20Analiza%20Synastrii" class="syn-btn-secondary">
                  <span>✦ Zamów Konsultację Indywidualną 1:1 z Astrologiem &rarr;</span>
                </a>
              </div>
            </div>
          </div>`}
        </div>

        <!-- LOSS AVERSION POPUP MODAL (#syn-loss-modal) -->
        <div class="syn-modal-backdrop" id="syn-loss-modal" role="dialog" aria-modal="true" aria-hidden="true">
          <div class="syn-modal-card">
            <button type="button" class="syn-modal-close" id="syn-loss-modal-close" aria-label="Zamknij">&times;</button>
            <div class="syn-loss-badge">
              <span class="syn-loss-dot"></span>
              <span><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg>OTWÓRZ CAŁĄ ANALIZĘ (ROZDZIAŁY II–VII)</span>
            </div>
            <h3 class="syn-loss-title">Konkretne odpowiedzi o Waszej relacji masz na wyciągnięcie ręki</h3>
            <p class="syn-loss-desc">
              Przeglądasz teraz jedynie krótki zarys. Odsłoń sześć pozostałych rozdziałów z pełnym obrazem obu horoskopów:
            </p>
            <div class="syn-loss-meter">
              <div class="syn-loss-meter-labels">
                <span>Podgląd startowy: <strong style="color:#C9A96E;">14% (zarys)</strong></span>
                <span>Zamknięte przed Tobą: <strong style="color:#FB7185;">86% treści analizy</strong></span>
              </div>
              <div class="syn-loss-bar">
                <div class="syn-loss-bar-fill" style="width:14%;"></div>
              </div>
            </div>
            <div class="syn-loss-grid">
              <div class="syn-loss-item">
                <span class="syn-loss-icon"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg></span>
                <div><strong>Co błyskawicznie gasi kłótnię? <span class="syn-loss-planet">(Bezpiecznik sporu)</span></strong><p>Trzy zdania rozbrajające gniew ${atB} i lista zapalników do unikania</p></div>
              </div>
              <div class="syn-loss-item">
                <span class="syn-loss-icon"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg></span>
                <div><strong>Ładunek Plutona i Lilith: <span style="color:#FB7185;">${dos.obsessionFinal}%</span> <span class="syn-loss-planet">(Układ sił)</span></strong><p>Zazdrość, wyłączność i jasna odpowiedź, kto trzyma przewagę emocji</p></div>
              </div>
              <div class="syn-loss-item">
                <span class="syn-loss-icon"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg></span>
                <div><strong>Język zmysłów i bliskości ${personGenB} <span class="syn-loss-planet">(Wenus ♀ ${d.venB.name})</span></strong><p>Co otwiera dotyk bez słów, klimat randek i celny podarunek</p></div>
              </div>
              <div class="syn-loss-item">
                <span class="syn-loss-icon"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg></span>
                <div><strong>Horyzont na rok, trzy i siedem lat <span class="syn-loss-planet">(Saturn ♄ i Węzły ☊)</span></strong><p>Ocena wierności, wspólnych finansów i szans na trwałe przymierze</p></div>
              </div>
            </div>
            <div style="margin-top:0.8rem;text-align:center;">
              <button type="button" class="syn-btn-paywall syn-loss-cta" id="syn-loss-modal-cta">
                <span>Odblokuj Cały Raport (${priceDisplay} jednorazowo) &rarr;</span>
              </button>
              <div style="font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(250,248,245,0.72);margin-top:0.45rem;line-height:1.5;">
                Jednorazowa opłata 50 zł (zero abonamentu) &bull; BLIK / Karta &bull; Pomoc techniczna: kontakt@neoromantyczny.pl
              </div>
            </div>
          </div>
        </div>

        <!-- STRIPE DIRECT CHECKOUT MODAL (#syn-stripe-modal) -->
        <div class="syn-modal-backdrop" id="syn-stripe-modal" role="dialog" aria-modal="true" aria-hidden="true">
          <div class="syn-modal-card syn-stripe-card">
            <button type="button" class="syn-modal-close" id="syn-stripe-modal-close" aria-label="Zamknij">&times;</button>
            <div class="syn-stripe-header">
              <div class="syn-card-tag">BEZPOŚREDNIA PŁATNOŚĆ</div>
              <h3 class="syn-card-heading" style="font-size:1.45rem;margin:0.25rem 0 0.35rem;">Dostęp do Pełnej Analizy Synastrii</h3>
              <p style="font-size:0.85rem;color:rgba(250,248,245,0.75);margin:0;">
                Natychmiastowy dostęp do 7 rozdziałów dla pary <strong>${d.nameA} &times; ${d.nameB}</strong>.
              </p>
              <div class="syn-stripe-badges">
                <span class="syn-stripe-badge"> Apple Pay</span>
                <span class="syn-stripe-badge">G Pay</span>
                <span class="syn-stripe-badge">BLIK</span>
                <span class="syn-stripe-badge">Karta / Link</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#34D399;font-weight:700;margin-left:auto;">50,00 PLN</span>
              </div>
            </div>

            <div id="syn-payment-element-mount">
              <div class="syn-stripe-loader" id="syn-stripe-loader">
                <div class="syn-stripe-spinner"></div>
                <span>Łączenie z bezpieczną bramką...</span>
              </div>
            </div>

            <div id="syn-stripe-error"></div>

            <div style="margin-top:1rem;text-align:center;">
              <button type="button" class="syn-btn-paywall syn-loss-cta" id="syn-stripe-submit-btn" style="display:none;width:100%;">
                <span>Opłać 50,00 PLN i Otwórz Raport &rarr;</span>
              </button>
              <div style="font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(250,248,245,0.6);margin-top:0.6rem;">
                <svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M7.5 13.5h17l-1 12.2a1.8 1.8 0 0 1-1.8 1.6h-11.4a1.8 1.8 0 0 1-1.8-1.6l-1-12.2Z" stroke-width="1.65"/><path d="M11.2 13.5v-3.2a4.8 4.8 0 0 1 9.6 0v3.2" stroke-width="1.6"/><circle cx="16" cy="18.8" r="1.3" stroke="none" fill="currentColor"/><line x1="16" y1="20" x2="16" y2="22.8" stroke-width="1.2"/></svg>Szyfrowanie 256-bit SSL • Realizacja przez Stripe.com
              </div>
            </div>
          </div>
        </div>
      </section>`;
  }

  let verifiedUnlockHash = '';
  let proLoadPromise = null;

  function ensureSynastryProLoaded(chartHash, lockEntry) {
    if (window.__SYN_PAIR_TEXTS__ && window.__SYN_V3_DATA__) {
      return Promise.resolve(true);
    }
    if (!lockEntry || !lockEntry.pi || !lockEntry.token || !lockEntry.ts) {
      return Promise.resolve(false);
    }
    if (proLoadPromise) return proLoadPromise;
    const endpoint = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? '/.netlify/functions/get-synastry-pro'
      : '/api/synastry-pro';
    proLoadPromise = fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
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
      return Boolean(window.__SYN_PAIR_TEXTS__ && window.__SYN_V3_DATA__);
    }).catch(() => false).finally(() => {
      proLoadPromise = null;
    });
    return proLoadPromise;
  }

  window.__SYNASTRY_REPORT_MOUNT__ = function (mountEl, d) {
    if (!mountEl || !window.__SYNASTRY_BUILD_DOSSIER__) return;
    lastSynMountEl = mountEl;
    lastSynRawData = d;
    currentSynHash = getSynChartHash(d);
    const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    const lockEntry = (window.NeoChartLock && typeof window.NeoChartLock.getEntry === 'function')
      ? window.NeoChartLock.getEntry('synastria', currentSynHash)
      : null;
    const hasProLoaded = Boolean(window.__SYN_PAIR_TEXTS__ && window.__SYN_V3_DATA__);
    const isServerVerified = Boolean(verifiedUnlockHash && verifiedUnlockHash === currentSynHash && hasProLoaded);
    isReportUnlocked = Boolean(isServerVerified || (isLocalHost && lockEntry && hasProLoaded));
    if (lockEntry && !hasProLoaded && isLocalHost) {
      const localHash = currentSynHash;
      ensureSynastryProLoaded(localHash, lockEntry).then((loaded) => {
        if (loaded && lastSynMountEl && lastSynRawData && getSynChartHash(lastSynRawData) === localHash) {
          verifiedUnlockHash = localHash;
          window.__SYNASTRY_REPORT_MOUNT__(lastSynMountEl, lastSynRawData);
        }
      });
    } else if (lockEntry && !isServerVerified && !isLocalHost && window.NeoChartLock) {
      const verifyingHash = currentSynHash;
      window.NeoChartLock.verifyIntegrityAsync('synastria', verifyingHash, lockEntry, (ok, verifiedData) => {
        if (!ok) return;
        const entry = (verifiedData && verifiedData.unlockToken) ? {
          pi: verifiedData.paymentIntentId || lockEntry.pi,
          token: verifiedData.unlockToken,
          ts: verifiedData.unlockTs,
          orderBump: verifiedData.orderBump || lockEntry.orderBump || ''
        } : lockEntry;
        ensureSynastryProLoaded(verifyingHash, entry).then((loaded) => {
          if (loaded && lastSynMountEl && lastSynRawData && getSynChartHash(lastSynRawData) === verifyingHash) {
            verifiedUnlockHash = verifyingHash;
            window.__SYNASTRY_REPORT_MOUNT__(lastSynMountEl, lastSynRawData);
          }
        });
      });
    }
    const safeD = { ...d, nameA: _neoEsc(d.nameA), nameB: _neoEsc(d.nameB) };
    const dos = window.__SYNASTRY_BUILD_DOSSIER__(safeD);
    const verdict = window.__SYNASTRY_NARRATIVES__.getVerdict(safeD, dos);
    mountEl.innerHTML = renderChaptersFiveToSevenAndPaywall(safeD, dos, verdict, isReportUnlocked, d, lockEntry);

    const section = document.getElementById('syn-dossier-section');
    const paywallBtn = document.getElementById('syn-paywall-checkout-btn');
    const printTop = document.getElementById('syn-print-pdf-top');
    const printBot = document.getElementById('syn-print-pdf-bottom');

    const performUnlock = async (instant = false, verifyData = null) => {
      const entry = (verifyData && verifyData.unlockToken) ? {
        pi: verifyData.paymentIntentId,
        token: verifyData.unlockToken,
        ts: verifyData.unlockTs,
        orderBump: verifyData.orderBump || ''
      } : ((window.NeoChartLock && window.NeoChartLock.getEntry('synastria', currentSynHash)) || lockEntry);
      const loaded = await ensureSynastryProLoaded(currentSynHash, entry);
      if (!loaded) return;
      verifiedUnlockHash = currentSynHash || '__verified__';
      if (!isReportUnlocked && lastSynMountEl && lastSynRawData) {
        window.__SYNASTRY_REPORT_MOUNT__(lastSynMountEl, lastSynRawData);
        const scrollTarget = lastSynMountEl || document.getElementById('syn-dossier-section');
        if (scrollTarget && !instant) scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      isReportUnlocked = true;
      if (section) section.classList.add('is-unlocked');
      if (printTop) printTop.style.display = 'inline-flex';
      const scrollTarget = lastSynMountEl || mountEl || section;
      if (!instant && scrollTarget) {
        scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (paywallBtn) {
      paywallBtn.addEventListener('click', () => {
        closeLossModal();
        if (typeof window.openLuxeCheckout === 'function') {
          window.openLuxeCheckout('synastria', (_prod, _hash, vData) => {
            performUnlock(false, vData);
          }, { chartHash: currentSynHash, pair: `${d.nameA} x ${d.nameB}` });
          return;
        }
        openStripeCheckout();
      });
    }

    const stripeModal = document.getElementById('syn-stripe-modal');
    const stripeModalClose = document.getElementById('syn-stripe-modal-close');
    const stripeSubmitBtn = document.getElementById('syn-stripe-submit-btn');
    const stripeErrorBox = document.getElementById('syn-stripe-error');
    const stripeLoader = document.getElementById('syn-stripe-loader');
    const stripeMount = document.getElementById('syn-payment-element-mount');

    const STRIPE_PK = 'pk_live_51UYWld665tgVOXNONMRtB5ENfc0M22rrNXL5BIRvTw4BNSt3oYOuUtIjFhT3mf6On5QJ3PqkYdMLKSSsESvdJQNA00phk5bG3f';
    let stripeInstance = null;
    let stripeElementsInstance = null;
    let isStripeLoading = false;

    const closeStripeModal = () => {
      if (!stripeModal) return;
      stripeModal.classList.remove('is-active');
      stripeModal.setAttribute('aria-hidden', 'true');
    };

    if (stripeModalClose) stripeModalClose.addEventListener('click', closeStripeModal);
    if (stripeModal) {
      stripeModal.addEventListener('click', (e) => {
        if (e.target === stripeModal) closeStripeModal();
      });
    }

    const openStripeCheckout = async () => {
      if (isReportUnlocked || !stripeModal) return;
      closeLossModal();
      if (typeof window.trackLuxeBeginCheckout === 'function') {
        window.trackLuxeBeginCheckout('synastria');
      }
      stripeModal.classList.add('is-active');
      stripeModal.setAttribute('aria-hidden', 'false');

      if (stripeElementsInstance) return;
      if (isStripeLoading) return;
      isStripeLoading = true;

      try {
        if (typeof window.Stripe === 'undefined') {
          throw new Error('Biblioteka Stripe.js nie została załadowana. Sprawdź połączenie.');
        }

        stripeInstance = window.Stripe(STRIPE_PK, { locale: 'pl' });

        const endpoint = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
          ? '/api/create-payment-intent'
          : '/.netlify/functions/create-payment-intent';

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ product: 'synastria', pair: `${d.nameA} x ${d.nameB}`, chartHash: currentSynHash })
        });

        const data = await res.json();
        if (!res.ok || !data.clientSecret) {
          throw new Error(data.error || 'Nie udało się zainicjalizować sesji płatności Stripe.');
        }

        const appearance = {
          theme: 'night',
          variables: {
            colorPrimary: '#C9A96E',
            colorBackground: '#14141F',
            colorText: '#FAF8F5',
            colorDanger: '#FB7185',
            fontFamily: 'Inter, sans-serif',
            borderRadius: '10px'
          }
        };

        stripeElementsInstance = stripeInstance.elements({
          clientSecret: data.clientSecret,
          appearance
        });

        const paymentElement = stripeElementsInstance.create('payment', {
          layout: 'tabs'
        });

        paymentElement.mount(stripeMount);
        paymentElement.on('ready', () => {
          if (stripeLoader) stripeLoader.style.display = 'none';
          if (stripeSubmitBtn) stripeSubmitBtn.style.display = 'block';
        });

      } catch (err) {
        if (stripeLoader) stripeLoader.style.display = 'none';
        if (stripeErrorBox) {
          stripeErrorBox.innerHTML = `<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>${_neoEsc(err.message)}`;
        }
      } finally {
        isStripeLoading = false;
      }
    };

    if (stripeSubmitBtn) {
      stripeSubmitBtn.addEventListener('click', async () => {
        if (!stripeInstance || !stripeElementsInstance) return;
        stripeSubmitBtn.disabled = true;
        stripeSubmitBtn.innerHTML = '<span><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M8.5 5.2h15M8.5 26.8h15" stroke-width="1.65"/><path d="M9.8 5.2v21.6M22.2 5.2v21.6" stroke-width="0.8" opacity="0.45"/><path d="M11.8 5.2c0 5.4 4.2 8.2 4.2 10.8c0-2.6 4.2-5.4 4.2-10.8" stroke-width="1.45"/><path d="M11.8 26.8c0-5.4 4.2-8.2 4.2-10.8c0 2.6 4.2 5.4 4.2 10.8" stroke-width="1.45"/><path d="M13.5 26.8L16 23.2l2.5 3.6Z" stroke="none" fill="currentColor" fill-opacity="0.42"/></svg>Autoryzacja płatności (BLIK / Apple Pay)...</span>';
        if (stripeErrorBox) stripeErrorBox.innerHTML = '';

        try {
          const { error, paymentIntent } = await stripeInstance.confirmPayment({
            elements: stripeElementsInstance,
            confirmParams: {
              return_url: (() => {
                const u = new URL(window.location.href);
                u.searchParams.delete('payment_intent');
                u.searchParams.delete('payment_intent_client_secret');
                u.searchParams.delete('redirect_status');
                u.searchParams.set('luxe_product', 'synastria');
                if (currentSynHash) u.searchParams.set('luxe_chart', currentSynHash);
                return u.toString();
              })()
            },
            redirect: 'if_required'
          });

          if (error) {
            stripeErrorBox.innerHTML = `<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>${_neoEsc(error.message)}`;
            stripeSubmitBtn.disabled = false;
            stripeSubmitBtn.innerHTML = '<span>Zapłać 50,00 PLN i Odblokuj Raport &rarr;</span>';
          } else if (paymentIntent && paymentIntent.status === 'succeeded') {
            const verifyUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
              ? '/api/verify-payment'
              : '/.netlify/functions/verify-payment';
            const vRes = await fetch(verifyUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ paymentIntentId: paymentIntent.id, product: 'synastria', chartHash: currentSynHash })
            });
            const vData = await vRes.json();
            if (!vRes.ok || !vData.verified) {
              throw new Error(vData.error || 'Płatność nie została jeszcze potwierdzona przez Stripe.');
            }
            if (window.NeoChartLock) window.NeoChartLock.markUnlocked('synastria', currentSynHash, vData);
            if (typeof window.trackLuxePurchase === 'function') {
              window.trackLuxePurchase(paymentIntent.id, 'synastria');
            }
            closeStripeModal();
            performUnlock(false, vData);
          } else if (paymentIntent && paymentIntent.status === 'processing') {
            stripeErrorBox.innerHTML = '<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M8.5 5.2h15M8.5 26.8h15" stroke-width="1.65"/><path d="M9.8 5.2v21.6M22.2 5.2v21.6" stroke-width="0.8" opacity="0.45"/><path d="M11.8 5.2c0 5.4 4.2 8.2 4.2 10.8c0-2.6 4.2-5.4 4.2-10.8" stroke-width="1.45"/><path d="M11.8 26.8c0-5.4 4.2-8.2 4.2-10.8c0 2.6 4.2 5.4 4.2 10.8" stroke-width="1.45"/><path d="M13.5 26.8L16 23.2l2.5 3.6Z" stroke="none" fill="currentColor" fill-opacity="0.42"/></svg>Płatność jest w trakcie przetwarzania przez bank. Odśwież stronę za chwilę.';
          }
        } catch (e) {
          stripeErrorBox.innerHTML = `<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>Błąd połączenia: ${_neoEsc(e.message)}`;
          stripeSubmitBtn.disabled = false;
          stripeSubmitBtn.innerHTML = '<span>Zapłać 39,00 PLN i Odblokuj Raport &rarr;</span>';
        }
      });
    }

    if (typeof window !== 'undefined' && isReportUnlocked) {
      try {
        if (sessionStorage.getItem('neo_just_unlocked') === 'synastria') {
          sessionStorage.removeItem('neo_just_unlocked');
          setTimeout(() => {
            const scrollTarget = lastSynMountEl || mountEl || section;
            if (scrollTarget) scrollTarget.scrollIntoView({ behavior: 'auto', block: 'start' });
          }, 60);
        }
      } catch (e) {}
    }

    const modal = document.getElementById('syn-loss-modal');
    const modalClose = document.getElementById('syn-loss-modal-close');
    const modalCta = document.getElementById('syn-loss-modal-cta');
    const lockedDossier = document.getElementById('syn-locked-dossier');

    let modalHasTriggered = false;
    const openLossModal = () => {
      if (isReportUnlocked || !modal) return;
      modal.classList.add('is-active');
      modal.setAttribute('aria-hidden', 'false');
    };
    const closeLossModal = () => {
      if (!modal) return;
      modal.classList.remove('is-active');
      modal.setAttribute('aria-hidden', 'true');
    };

    if (modalClose) modalClose.addEventListener('click', closeLossModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLossModal();
      });
    }
    if (!window.__synLossEscBound) {
      window.__synLossEscBound = true;
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const activeMod = document.getElementById('syn-loss-modal');
          if (activeMod && activeMod.classList.contains('is-active')) {
            activeMod.classList.remove('is-active');
            activeMod.setAttribute('aria-hidden', 'true');
          }
        }
      });
    }
    if (modalCta && paywallBtn) {
      modalCta.addEventListener('click', () => {
        closeLossModal();
        paywallBtn.click();
      });
    }
    if (lockedDossier) {
      lockedDossier.addEventListener('click', () => {
        if (!isReportUnlocked) openLossModal();
      });
    }

    // Inteligentny pasek sticky: pojawia się po minięciu paywalla (scroll_90 lub powrót w górę), znika gdy główne CTA jest w kadrze
    const oldSticky = document.getElementById('syn-sticky-bar');
    if (oldSticky) oldSticky.remove();
    if (window.__synStickyScrollFn) {
      window.removeEventListener('scroll', window.__synStickyScrollFn);
      window.__synStickyScrollFn = null;
    }
    if (!isReportUnlocked && paywallBtn) {
      const bar = document.createElement('div');
      bar.id = 'syn-sticky-bar';
      bar.className = 'syn-sticky-bar syn-no-print';
      bar.innerHTML = `
        <div class="syn-sticky-text">
          <span class="syn-sticky-title">${_neoEsc(d.nameA)} &times; ${_neoEsc(d.nameB)} &bull; Pełny Raport (7 Rozdziałów)</span>
          <span class="syn-sticky-sub">Jednorazowo 50 zł &bull; BLIK / Karta &bull; PDF A4</span>
        </div>
        <div class="syn-sticky-actions">
          <button type="button" class="syn-sticky-cta" id="syn-sticky-cta-btn">Odblokuj &rarr;</button>
          <button type="button" class="syn-sticky-close" id="syn-sticky-close-btn" aria-label="Ukryj pasek">&times;</button>
        </div>`;
      document.body.appendChild(bar);
      let stickyDismissed = false;
      let hasPassedPaywall = false;
      const syncSticky = () => {
        if (stickyDismissed || isReportUnlocked) { bar.classList.remove('is-visible'); return; }
        const rect = paywallBtn.getBoundingClientRect();
        const vh = window.innerHeight || 700;
        const inView = rect.top < vh - 40 && rect.bottom > 40;
        if (rect.top < vh) hasPassedPaywall = true;
        bar.classList.toggle('is-visible', hasPassedPaywall && !inView);
      };
      bar.querySelector('#syn-sticky-cta-btn').addEventListener('click', () => paywallBtn.click());
      bar.querySelector('#syn-sticky-close-btn').addEventListener('click', () => {
        stickyDismissed = true;
        bar.classList.remove('is-visible');
      });
      window.__synStickyScrollFn = syncSticky;
      window.addEventListener('scroll', syncSticky, { passive: true });
      syncSticky();
    }

    if (window.__synGiftObserver) {
      window.__synGiftObserver.disconnect();
      window.__synGiftObserver = null;
    }
    const giftChapter = document.getElementById('syn-gift-chapter');
    const hasPrezentownikBump = Boolean(isReportUnlocked && lockEntry && lockEntry.orderBump === 'prezentownik_bump');
    if (isReportUnlocked && giftChapter && !hasPrezentownikBump) {
      const GIFT_KEY = 'neo_syn_gift_slidein_seen_v1';
      const COOLDOWN_MS = 24 * 60 * 60 * 1000;
      let inCooldown = false;
      try {
        const raw = localStorage.getItem(GIFT_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        inCooldown = Boolean(parsed && typeof parsed.ts === 'number' && (Date.now() - parsed.ts) < COOLDOWN_MS);
      } catch (_e) {}

      if (!inCooldown && 'IntersectionObserver' in window) {
        if (!document.getElementById('neo-gift-popup-css')) {
          const link = document.createElement('link');
          link.id = 'neo-gift-popup-css';
          link.rel = 'stylesheet';
          link.href = '/blog/gift-popup.css?v=1';
          document.head.appendChild(link);
        }
        const recordGiftSeen = (action) => {
          try { localStorage.setItem(GIFT_KEY, JSON.stringify({ ts: Date.now(), action, slug: '/kalkulator-synastrii/' })); } catch (_e) {}
        };
        const showSynGiftSlidein = () => {
          const cookieBanner = document.getElementById('neo-cookie-banner');
          if (cookieBanner && !cookieBanner.hidden && cookieBanner.offsetParent !== null) return;
          if (!document.getElementById('neo-gift-slidein')) {
            const backdrop = document.createElement('div');
            backdrop.id = 'neo-gift-backdrop';
            backdrop.className = 'syn-no-print';
            backdrop.setAttribute('aria-hidden', 'true');

            const box = document.createElement('aside');
            box.id = 'neo-gift-slidein';
            box.className = 'syn-no-print';
            box.setAttribute('data-nosnippet', '');
            box.setAttribute('role', 'complementary');
            box.setAttribute('aria-label', 'Zodiakalny Prezentownik');
            box.innerHTML = `
              <button type="button" class="neo-gs-close" aria-label="Zamknij propozycję">&times;</button>
              <div class="neo-gs-body">
                <div class="neo-gs-cover-wrap"><div class="neo-gs-cover-frame"><img class="neo-gs-cover" src="/hero_mockup.webp" alt="Okładka e-booka Zodiakalny Prezentownik" width="128" height="200" loading="lazy"></div></div>
                <div class="neo-gs-copy">
                  <p class="neo-gs-kicker">Zodiakalny Prezentownik &bull; 136 stron PDF</p>
                  <h4 class="neo-gs-title">Chcesz wkraść się do głowy bliskiej osoby?</h4>
                  <p class="neo-gs-desc">Odkryj Zodiakalny Prezentownik i naucz się dawać dokładnie to, czego naprawdę pragnie.</p>
                </div>
                <div class="neo-gs-actions">
                  <a class="neo-gs-cta" href="https://buy.stripe.com/dRmaEQbv34rJa4mdKWcwg07?utm_source=synastria_slidein&amp;utm_medium=cta" rel="nofollow noopener" data-luxe-checkout="prezentownik">Odbierz Prezentownik &bull; 47 zł &rarr;</a>
                  <p class="neo-gs-meta">Natychmiastowy dostęp PDF &bull; 7 dni gwarancji</p>
                </div>
              </div>`;
            document.body.append(backdrop, box);

            const setVis = (v) => {
              box.classList.toggle('is-visible', v);
              backdrop.classList.toggle('is-visible', v);
              document.body.classList.toggle('neo-gift-popup-open', v);
            };
            const dismiss = (act = 'dismissed') => { setVis(false); recordGiftSeen(act); };
            box.querySelector('.neo-gs-close').addEventListener('click', () => dismiss('dismissed'));
            backdrop.addEventListener('click', () => dismiss('dismissed'));
            box.querySelector('.neo-gs-cta').addEventListener('click', () => dismiss('clicked'));
            if (!window.__synGiftEscBound) {
              window.__synGiftEscBound = true;
              document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && box.classList.contains('is-visible')) dismiss('dismissed');
              });
            }
          }
          const b = document.getElementById('neo-gift-slidein');
          const d = document.getElementById('neo-gift-backdrop');
          if (b && d) {
            requestAnimationFrame(() => {
              b.classList.add('is-visible');
              d.classList.add('is-visible');
              document.body.classList.add('neo-gift-popup-open');
            });
            recordGiftSeen('shown');
          }
        };

        window.__synGiftObserver = new IntersectionObserver((entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              obs.disconnect();
              window.__synGiftObserver = null;
              showSynGiftSlidein();
              break;
            }
          }
        }, { threshold: 0.28 });
        window.__synGiftObserver.observe(giftChapter);
      }
    }

    const triggerPrint = () => {
      if (!isReportUnlocked) return;
      closeLossModal();
      if (section) section.classList.add('is-unlocked');
      window.print();
    };
    if (printTop) printTop.addEventListener('click', triggerPrint);
    if (printBot) printBot.addEventListener('click', triggerPrint);
    if (typeof window.__INIT_SYN_SAMPLE_PREVIEW__ === 'function') window.__INIT_SYN_SAMPLE_PREVIEW__();
  };

  // GLOBAL PORTAL FLOATING TOOLTIP (ALWAYS #1 LAYER ON DOCUMENT.BODY)
  function initPortalTooltip() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    let portal = document.getElementById('syn-portal-tooltip');
    if (!portal) {
      if (!document.body) return;
      portal = document.createElement('div');
      portal.id = 'syn-portal-tooltip';
      document.body.appendChild(portal);
    }
    document.body.classList.add('has-syn-portal');
    if (window.__SYN_PORTAL_BOUND__) return;
    window.__SYN_PORTAL_BOUND__ = true;

    let activeAnchor = null;

    function positionPortal(anchor) {
      if (!portal || !anchor) return;
      const rect = anchor.getBoundingClientRect();
      const pRect = portal.getBoundingClientRect();
      let left = rect.left + (rect.width / 2) - (pRect.width / 2);
      const minLeft = 14;
      const maxLeft = Math.max(minLeft, window.innerWidth - pRect.width - 14);
      left = Math.max(minLeft, Math.min(maxLeft, left));

      let top;
      if (rect.top >= pRect.height + 18) {
        top = rect.top - pRect.height - 10;
      } else {
        top = rect.bottom + 10;
      }
      top = Math.max(12, Math.min(window.innerHeight - pRect.height - 12, top));
      portal.style.left = `${Math.round(left)}px`;
      portal.style.top = `${Math.round(top)}px`;
    }

    function showTooltip(anchor) {
      activeAnchor = anchor;
      let html = '';
      const tipEl = anchor.querySelector('.syn-tooltip-pop, .syn-asp-tip');
      if (tipEl) {
        html = tipEl.innerHTML;
      }
      if (!html) return;
      portal.innerHTML = html;
      portal.classList.add('is-visible');
      positionPortal(anchor);
    }

    function hideTooltip(target) {
      if (activeAnchor && (!target || activeAnchor === target || activeAnchor.contains(target))) {
        portal.classList.remove('is-visible');
        activeAnchor = null;
      }
    }

    document.addEventListener('mouseover', (e) => {
      const anchor = e.target.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip, .syn-info-pill');
      if (anchor) showTooltip(anchor.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip') || anchor);
    });

    document.addEventListener('mouseout', (e) => {
      const anchor = e.target.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip, .syn-info-pill');
      if (anchor) hideTooltip(anchor.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip') || anchor);
    });

    document.addEventListener('focusin', (e) => {
      const anchor = e.target.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip, .syn-info-pill');
      if (anchor) showTooltip(anchor.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip') || anchor);
    });

    document.addEventListener('focusout', (e) => {
      const anchor = e.target.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip, .syn-info-pill');
      if (anchor) hideTooltip(anchor.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip') || anchor);
    });

    document.addEventListener('click', (e) => {
      const raw = e.target.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip, .syn-info-pill');
      if (raw) {
        const anchor = raw.closest('.syn-asp-badge, .syn-stat-box.syn-has-tooltip') || raw;
        showTooltip(anchor);
      } else if (activeAnchor) {
        portal.classList.remove('is-visible');
        activeAnchor = null;
      }
    });

    window.addEventListener('scroll', () => {
      if (activeAnchor) portal.classList.remove('is-visible');
    }, { passive: true });

    window.addEventListener('resize', () => {
      if (activeAnchor) positionPortal(activeAnchor);
    }, { passive: true });
  }

  window.__INIT_PORTAL_TOOLTIP__ = initPortalTooltip;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortalTooltip);
  } else {
    initPortalTooltip();
  }
})();

/* === SYNASTRIA V5 — SILNIK ASTRONOMICZNY, STOS KONDYCJI PLANET I 3 MACIERZE ASPEKTÓW === */
(function () {
  'use strict';
  const DEG = Math.PI / 180, RAD = 180 / Math.PI;
  const norm = (d) => ((d % 360) + 360) % 360;
  const sep = (a, b) => { let d = Math.abs(norm(a) - norm(b)); return d > 180 ? 360 - d : d; };
  const sDiff = (a, b) => { let d = norm(a) - norm(b); if (d > 180) d -= 360; if (d < -180) d += 360; return d; };

  const SIGNS = ['Baran','Byk','Bliźnięta','Rak','Lew','Panna','Waga','Skorpion','Strzelec','Koziorożec','Wodnik','Ryby'];
  const SIGNS_GEN = ['Barana','Byka','Bliźniąt','Raka','Lwa','Panny','Wagi','Skorpiona','Strzelca','Koziorożca','Wodnika','Ryb'];
  const SIGN_EL = ['Ogień','Ziemia','Powietrze','Woda'];
  const SIGN_MOD = ['Kardynalna','Stała','Zmienna'];
  const TRAD_RULER = ['mars','venus','mercury','moon','sun','mercury','venus','mars','jupiter','saturn','saturn','jupiter'];
  const MOD_RULER = ['mars','venus','mercury','moon','sun','mercury','venus','pluto','jupiter','saturn','uranus','neptune'];
  const JUP_SVG = '<svg width="1.02em" height="1.02em" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:-0.16em;"><path d="M7 8C7 4 13 4 13 8C13 13 7 13 7 16L19 16M15 8L15 22" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const BODIES = [
    { key: 'sun', label: 'Słońce', short: '☉', glyph: '☉', orb: 10, w: 3.0, core: true },
    { key: 'moon', label: 'Księżyc', short: '☽', glyph: '☽', orb: 10, w: 3.0, core: true },
    { key: 'mercury', label: 'Merkury', short: '☿', glyph: '☿', orb: 8, w: 2.2, core: true },
    { key: 'venus', label: 'Wenus', short: '♀', glyph: '♀', orb: 8, w: 2.3, core: true },
    { key: 'mars', label: 'Mars', short: '♂', glyph: '♂', orb: 8, w: 2.3, core: true },
    { key: 'jupiter', label: 'Jowisz', short: JUP_SVG, glyph: JUP_SVG, orb: 6, w: 1.6, core: true },
    { key: 'saturn', label: 'Saturn', short: '♄', glyph: '♄', orb: 6, w: 1.7, core: true },
    { key: 'uranus', label: 'Uran', short: '♅', glyph: '♅', orb: 5, w: 1.1, core: true },
    { key: 'neptune', label: 'Neptun', short: '♆', glyph: '♆', orb: 5, w: 1.1, core: true },
    { key: 'pluto', label: 'Pluton', short: '♇', glyph: '♇', orb: 5, w: 1.2, core: true },
    { key: 'chiron', label: 'Chiron', short: '⚷', glyph: '⚷', orb: 5, w: 0.9, core: false },
    { key: 'node', label: 'Węzeł Płn.', short: '☊', glyph: '☊', orb: 5, w: 0.9, core: false }
  ];
  const BMAP = Object.fromEntries(BODIES.map((b) => [b.key, b]));

  const DIGNITY = {
    sun: { dom: [4], ex: [0], det: [10], fall: [6] }, moon: { dom: [3], ex: [1], det: [9], fall: [7] },
    mercury: { dom: [2, 5], ex: [5], det: [8, 11], fall: [11] }, venus: { dom: [1, 6], ex: [11], det: [0, 7], fall: [5] },
    mars: { dom: [0, 7], ex: [9], det: [1, 6], fall: [3] }, jupiter: { dom: [8, 11], ex: [3], det: [2, 5], fall: [9] },
    saturn: { dom: [9, 10], ex: [6], det: [3, 4], fall: [0] }, uranus: { dom: [10], ex: [7], det: [4], fall: [1] },
    neptune: { dom: [11], ex: [3], det: [5], fall: [9] }, pluto: { dom: [7], ex: [4], det: [1], fall: [10] }
  };
  const TRIP_DAY = { Ogień: 'sun', Ziemia: 'venus', Powietrze: 'saturn', Woda: 'venus' };
  const TRIP_NIGHT = { Ogień: 'jupiter', Ziemia: 'moon', Powietrze: 'mercury', Woda: 'mars' };
  const CHALDEAN = ['mars', 'sun', 'venus', 'mercury', 'moon', 'saturn', 'jupiter'];
  const PERSONAL = ['sun', 'moon', 'mercury', 'venus', 'mars'];
  const LUMS = ['sun', 'moon'];
  const ASPS = [
    { key: 'conj', name: 'Koniunkcja', deg: 0, sym: '☌', pol: 'intense', color: '#E8D399', orb: 8.0, lumOrb: 10.0 },
    { key: 'sext', name: 'Sekstyl', deg: 60, sym: '∗', pol: 'harm', color: '#34D399', orb: 4.5, lumOrb: 5.5 },
    { key: 'sq', name: 'Kwadratura', deg: 90, sym: '□', pol: 'tens', color: '#FB7185', orb: 6.0, lumOrb: 7.0 },
    { key: 'tri', name: 'Trygon', deg: 120, sym: '△', pol: 'harm', color: '#34D399', orb: 6.0, lumOrb: 7.0 },
    { key: 'quinc', name: 'Kwinkunks', deg: 150, sym: '⚻', pol: 'tens', color: '#F59E0B', orb: 2.0, lumOrb: 2.0 },
    { key: 'opp', name: 'Opozycja', deg: 180, sym: '☍', pol: 'tens', color: '#F59E0B', orb: 8.0, lumOrb: 9.0 }
  ];
  const symLabel = (k) => BMAP[k] ? `${BMAP[k].short} ${BMAP[k].label}` : String(k || '');
  const getSettings = () => (window.__SYN_V5__ && window.__SYN_V5__.settings) || { houseSystem: 'auto', orbProfile: 'standard' };

  function helio(a, e, I, L, wb, Om) {
    const w = (wb - Om) * DEG, o = Om * DEG, inc = I * DEG;
    let Mk = norm(L - wb) * DEG, E = Mk;
    for (let i = 0; i < 6; i++) E -= (E - e * Math.sin(E) - Mk) / (1 - e * Math.cos(E));
    const xv = a * (Math.cos(E) - e), yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
    return { x: (Math.cos(w) * Math.cos(o) - Math.sin(w) * Math.sin(o) * Math.cos(inc)) * xv + (-Math.sin(w) * Math.cos(o) - Math.cos(w) * Math.sin(o) * Math.cos(inc)) * yv, y: (Math.cos(w) * Math.sin(o) + Math.sin(w) * Math.cos(o) * Math.cos(inc)) * xv + (-Math.sin(w) * Math.sin(o) + Math.cos(w) * Math.cos(o) * Math.cos(inc)) * yv };
  }

  function rawLons(jd) {
    const T = (jd - 2451545.0) / 36525.0, out = {};
    if (typeof window !== 'undefined' && window.Astronomy) {
      try {
        const A = window.Astronomy, t = A.MakeTime(new Date((jd - 2440587.5) * 86400000));
        const g = (b) => norm(A.SphereFromVector(A.RotateVector(A.Rotation_EQJ_ECT(t), A.GeoVector(b, t, true))).lon);
        ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'].forEach((n) => { out[n.toLowerCase()] = g(n); });
      } catch (_e) {}
    }
    const eH = helio(1.0000026 + 0.0000056 * T, 0.0167112 - 0.0000439 * T, 0, 100.4646 + 35999.3724 * T, 102.9377 + 0.3233 * T, 0);
    const fb = (k, p) => { if (out[k] == null) { const h = helio(...p); out[k] = norm(Math.atan2(h.y - eH.y, h.x - eH.x) * RAD); } };
    fb('mercury', [0.3871, 0.2056, 7.005, 252.250 + 149472.674 * T, 77.458, 48.331]);
    fb('venus', [0.7233, 0.0068, 3.395, 181.979 + 58517.815 * T, 131.602, 76.680]);
    fb('mars', [1.5237, 0.0934, 1.850, -4.553 + 19140.303 * T, -23.944, 49.560]);
    fb('jupiter', [5.2029, 0.0484, 1.304, 34.396 + 3034.746 * T, 14.728, 100.474]);
    fb('saturn', [9.5367, 0.0539, 2.486, 49.954 + 1222.494 * T, 92.599, 113.662]);
    fb('uranus', [19.1892, 0.0473, 0.773, 313.238 + 428.468 * T, 170.954, 74.017]);
    fb('neptune', [30.0699, 0.0086, 1.770, -55.120 + 218.486 * T, 44.965, 131.784]);
    fb('pluto', [39.4821, 0.2488, 17.140, 238.929 + 145.208 * T, 224.069, 110.304]);
    if (out.sun == null) { const L0 = norm(280.46646 + 36000.76983 * T), M = norm(357.52911 + 35999.05029 * T); out.sun = norm(L0 + (1.9146 - 0.0048 * T) * Math.sin(M * DEG)); }
    if (out.moon == null) { const Lp = norm(218.31645 + 481267.88123 * T), Mp = norm(134.96340 + 477198.86751 * T); out.moon = norm(Lp + 6.28877 * Math.sin(Mp * DEG)); }
    if (typeof window !== 'undefined' && window.__SYN_V3_DATA__ && typeof window.__SYN_V3_DATA__.calcChironLon === 'function') {
      out.chiron = window.__SYN_V3_DATA__.calcChironLon(jd);
    } else {
      const chH = helio(13.65, 0.3806, 6.94, 217.58 + 713.58 * T, 188.86, 209.38);
      out.chiron = norm(Math.atan2(chH.y - eH.y, chH.x - eH.x) * RAD);
    }
    const meanN = 125.04452 - 1934.136261 * T + 0.0020708 * T * T;
    const nD = (297.8502 + 445267.1114 * T) * DEG, nF = (93.2721 + 483202.0175 * T) * DEG;
    out.node = norm(meanN - 1.4979 * Math.sin(2 * (nD - nF)) - 0.1226 * Math.sin(2 * nD));
    return out;
  }

  function calcHouses(c) {
    if (!c || !c.hasTime || !c.city) return null;
    const lat = Number(c.city.lat) || 52.05, lon = Number(c.city.lon) || 20.43;
    const hsPref = getSettings().houseSystem || 'auto';
    const useWS = hsPref === 'WholeSign' || Math.abs(lat) >= 66.55 || !window.SaturnPlacidus;
    if (!useWS) {
      const cu = window.SaturnPlacidus.calcPlacidusCusps(c.jd, lat, lon);
      return { sys: 'Placidus', cusps: cu, asc: cu[1], dsc: cu[7], mc: cu[10], ic: cu[4], houseOf: (pLon) => window.SaturnPlacidus.getPlanetHousePlacidus(pLon, cu, lat, cu.armc, cu.eps) };
    }
    let ascLon = c.asc || 0;
    if (window.SaturnPlacidus) {
      try { ascLon = window.SaturnPlacidus.calcPlacidusCusps(c.jd, lat, lon)[1]; } catch (_e) {}
    }
    const baseSign = Math.floor(norm(ascLon) / 30), cu = {};
    for (let h = 1; h <= 12; h++) cu[h] = ((baseSign + h - 1) % 12) * 30;
    return { sys: 'Whole Sign', cusps: cu, asc: ascLon, dsc: norm(ascLon + 180), mc: cu[10], ic: cu[4], houseOf: (pLon) => ((Math.floor(norm(pLon) / 30) - baseSign + 12) % 12) + 1 };
  }

  function evaluateCondition(key, p, isDay, house, allBodies) {
    const dig = DIGNITY[key], tags = []; let score = 0, status = 'neutral', digLabel = 'Peregryn (0)';
    if (dig) {
      if (dig.dom.includes(p.signIdx)) { score += 5; status = 'strong'; digLabel = 'Domicyl (+5)'; tags.push({ t: 'Domicyl +5', c: 'gold' }); }
      else if (dig.ex.includes(p.signIdx)) { score += 4; status = 'strong'; digLabel = 'Wywyższenie (+4)'; tags.push({ t: 'Wywyższenie +4', c: 'gold' }); }
      else if (dig.fall.includes(p.signIdx)) { score -= 4; status = 'tense'; digLabel = 'Upadek (-4)'; tags.push({ t: 'Upadek -4', c: 'rose' }); }
      else if (dig.det.includes(p.signIdx)) { score -= 5; status = 'tense'; digLabel = 'Wygnanie (-5)'; tags.push({ t: 'Wygnanie -5', c: 'rose' }); }
      else {
        const el = SIGN_EL[p.signIdx % 4];
        if ((isDay ? TRIP_DAY[el] : TRIP_NIGHT[el]) === key) { score += 3; status = 'good'; digLabel = 'Troistość (+3)'; tags.push({ t: 'Troistość +3', c: 'emerald' }); }
        else if (CHALDEAN[(p.signIdx * 3 + Math.floor(p.deg / 10)) % 7] === key) { score += 1; digLabel = 'Dekanat (+1)'; tags.push({ t: 'Dekanat +1', c: 'silver' }); }
        else tags.push({ t: 'Peregryn 0', c: 'silver' });
      }
    }
    const sunDist = key !== 'sun' && allBodies.sun != null ? sep(p.lon, allBodies.sun) : 99;
    let sunRel = 'swobodna';
    if (key !== 'sun' && key !== 'node' && key !== 'chiron') {
      if (sunDist <= 0.283) { sunRel = 'cazimi'; score += 4; tags.push({ t: 'Cazimi ✦', c: 'gold' }); }
      else if (sunDist <= 8.5) { sunRel = 'combust'; score -= 2; tags.push({ t: 'Spalona', c: 'rose' }); }
      else if (sunDist <= 17) { sunRel = 'beams'; score -= 1; tags.push({ t: 'Pod promieniami', c: 'amber' }); }
    }
    if (p.isRx) { score -= 1; tags.push({ t: 'Rx (wsteczna)', c: 'violet' }); }
    let ang = null, angLabel = 'bez godziny';
    if (house) {
      if ([1, 4, 7, 10].includes(house)) { ang = 'angular'; score += 3; angLabel = 'Dom kątowy'; tags.push({ t: `${house}. dom (kątowy)`, c: 'emerald' }); }
      else if ([2, 5, 8, 11].includes(house)) { ang = 'succedent'; score += 1; angLabel = 'Dom następujący'; tags.push({ t: `${house}. dom (następ.)`, c: 'silver' }); }
      else { ang = 'cadent'; angLabel = 'Dom upadający'; tags.push({ t: `${house}. dom (upadaj.)`, c: 'silver' }); }
    }
    const dispKey = TRAD_RULER[p.signIdx], modDispKey = MOD_RULER[p.signIdx];
    return { score, status, digLabel, sunRel, sunDist, isRx: p.isRx, ang, angLabel, house, dispKey, modDispKey, vitalityPct: Math.max(18, Math.min(98, Math.round(54 + score * 4.6))), tags };
  }

  function fmtLonShort(lon) {
    const n = norm(lon), idx = Math.floor(n / 30), d = Math.floor(n % 30);
    return `${String(d).padStart(2, '0')}° ${SIGNS_GEN[idx]}`;
  }

  function buildAspects(srcA, srcB, sameChart, chartA, chartB) {
    const out = [], listA = BODIES, listB = BODIES;
    const mult = (getSettings().orbProfile === 'tight' ? 0.75 : 1.0) * (sameChart ? 0.9 : 1.0);
    const mwA = chartA && !chartA.hasTime ? chartA.moonWindow : null;
    const mwB = chartB && !chartB.hasTime ? chartB.moonWindow : null;
    for (let i = 0; i < listA.length; i++) {
      for (let j = sameChart ? i + 1 : 0; j < listB.length; j++) {
        const a = srcA[listA[i].key], b = srcB[listB[j].key];
        if (!a || !b) continue;
        const hasLum = LUMS.includes(a.key) || LUMS.includes(b.key);
        const isPersA = PERSONAL.includes(a.key), isPersB = PERSONAL.includes(b.key);
        const priorityTier = (isPersA && isPersB) ? 1 : ((isPersA || isPersB) ? 2 : 3);
        const sp = sep(a.lon, b.lon);
        for (const t of ASPS) {
          const maxOrb = (hasLum ? t.lumOrb : t.orb) * mult;
          const orb = Math.abs(sp - t.deg);
          if (orb <= maxOrb) {
            const spNext = sep(a.lon + (a.speed || 0) * 0.1, b.lon + (b.speed || 0) * 0.1);
            const timeDep = Boolean((a.key === 'moon' && mwA) || (b.key === 'moon' && mwB));
            let moonCertain = true;
            if (timeDep) {
              const lonsA = (a.key === 'moon' && mwA) ? [mwA.minLon, mwA.maxLon] : [a.lon];
              const lonsB = (b.key === 'moon' && mwB) ? [mwB.minLon, mwB.maxLon] : [b.lon];
              moonCertain = lonsA.every((la) => lonsB.every((lb) => Math.abs(sep(la, lb) - t.deg) <= maxOrb));
            }
            out.push({ aKey: a.key, bKey: b.key, aLabel: a.label, bLabel: b.label, aShort: a.short, bShort: b.short, aGlyph: a.glyph, bGlyph: b.glyph, aSign: a.sign, bSign: b.sign, key: t.key, name: t.name, sym: t.sym, deg: t.deg, pol: t.pol, color: t.color, orb, exactSep: sp, priorityTier, timeDependent: timeDep, moonCertain, isDoubleWhammy: false, isPartile: orb < 1.0, isApplying: Math.abs(spNext - t.deg) < orb, sameChart });
            break;
          }
        }
      }
    }
    return out.sort((x, y) => x.orb - y.orb);
  }

  function buildChart(c) {
    const l0 = rawLons(c.jd), l1 = rawLons(c.jd + 0.01), houses = calcHouses(c);
    const isDay = houses ? sDiff(l0.sun, houses.asc) < 0 : true;
    const bodies = {};
    BODIES.forEach((b) => {
      const lon = norm(l0[b.key]), idx = Math.floor(lon / 30), rem = lon % 30;
      const deg = Math.floor(rem), min = Math.floor((rem - deg) * 60);
      const speed = sDiff(l1[b.key], l0[b.key]) / 0.01;
      const isRx = ['sun','moon'].includes(b.key) ? false : speed < 0;
      const house = houses ? houses.houseOf(lon) : null;
      bodies[b.key] = { key: b.key, label: b.label, short: b.short, glyph: b.glyph, lon, signIdx: idx, sign: SIGNS[idx], signGen: SIGNS_GEN[idx], element: SIGN_EL[idx % 4], modality: SIGN_MOD[idx % 3], deg, min, fmt: `${String(deg).padStart(2, '0')}°${String(min).padStart(2, '0')}'`, speed, isRx, house };
    });
    Object.values(bodies).forEach((p) => { p.condition = evaluateCondition(p.key, p, isDay, p.house, l0); });
    let moonWindow = null;
    if (!houses) {
      const mStart = norm(rawLons(c.jd - 0.5).moon), mEnd = norm(rawLons(c.jd + 0.4993).moon);
      const st = fmtLonShort(mStart), en = fmtLonShort(mEnd);
      moonWindow = { minLon: mStart, maxLon: mEnd, startText: st, endText: en, rangeText: `${st} – ${en}`, spansSigns: Math.floor(mStart / 30) !== Math.floor(mEnd / 30) };
    }
    return { hasTime: Boolean(houses), isDay, houses, bodies, moonWindow };
  }

  window.__SYN_V5__ = window.__SYN_V5__ || {};
  window.__SYN_V5__.settings = window.__SYN_V5__.settings || { houseSystem: 'auto', orbProfile: 'standard' };
  window.__SYN_V5__.core = { BODIES, BMAP, PERSONAL, SIGNS, SIGNS_GEN, SIGN_EL, SIGN_MOD, TRAD_RULER, MOD_RULER, ASPS, norm, sep, symLabel, rawLons, buildChart, buildAspects };
})();

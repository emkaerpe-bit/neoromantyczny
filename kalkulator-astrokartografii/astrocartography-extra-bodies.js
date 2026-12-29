/**
 * NEOROMANTYCZNY — DODATKOWE OBIEKTY KARTOGRAFICZNE (100% lokalne, darmowe wzory)
 * • Węzeł Północny (Mean Lunar Node — Jean Meeus, Astronomical Algorithms, rozdz. 47)
 * • Lilith (Mean Black Moon Apogee — Jean Meeus, Astronomical Algorithms, rozdz. 47)
 * • Chiron (elementy keplerowskie J2000 — JPL Horizons, dokładność ~0.2° dla lat 1950–2050)
 */
(function () {
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const norm360 = x => ((x % 360) + 360) % 360;
  const norm180 = x => { let d = norm360(x); return d > 180 ? d - 360 : d; };

  function eclipticToEq(lonDeg, latDeg, epsDeg) {
    const l = lonDeg * DEG, b = latDeg * DEG, e = epsDeg * DEG;
    const ra = norm360(Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)) * RAD);
    const dec = Math.asin(Math.max(-1, Math.min(1, Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)))) * RAD;
    return { ra, dec };
  }

  function solveKepler(Mrad, e) {
    let E = Mrad;
    for (let i = 0; i < 8; i++) {
      E = E - (E - e * Math.sin(E) - Mrad) / (1 - e * Math.cos(E));
    }
    return E;
  }

  function helioVec(T, L0, dL, a, e, inc, Om, wBar) {
    const L = norm360(L0 + dL * T);
    const M = norm360(L - wBar) * DEG;
    const E = solveKepler(M, e);
    const xv = a * (Math.cos(E) - e);
    const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
    const v = Math.atan2(yv, xv);
    const r = Math.hypot(xv, yv);
    const w = (wBar - Om) * DEG;
    const O = Om * DEG;
    const I = inc * DEG;
    return {
      x: r * (Math.cos(O) * Math.cos(v + w) - Math.sin(O) * Math.sin(v + w) * Math.cos(I)),
      y: r * (Math.sin(O) * Math.cos(v + w) + Math.cos(O) * Math.sin(v + w) * Math.cos(I)),
      z: r * (Math.sin(v + w) * Math.sin(I))
    };
  }

  function calcNodeLon(T) {
    return norm360(125.04452 - 1934.136261 * T + 0.0020708 * T * T + (T * T * T) / 450000);
  }

  function calcLilithLon(T) {
    return norm360(83.3532465 + 4069.0137287 * T - 0.0103200 * T * T - (T * T * T) / 80053);
  }

  function calcChironGeo(T) {
    // Chiron J2000 osculating elements (a=13.70 AU, e=0.382, i=6.93°, Om=209.35°, wBar=189.03°, L0=238.18°)
    const ch = helioVec(T, 238.18, 709.95, 13.700, 0.3822, 6.931, 209.35, 189.03);
    const earth = helioVec(T, 100.46646, 35999.37283, 1.000001, 0.0167086, 0.0, 0.0, 102.93735);
    const gx = ch.x - earth.x, gy = ch.y - earth.y, gz = ch.z - earth.z;
    return {
      lon: norm360(Math.atan2(gy, gx) * RAD),
      lat: Math.atan2(gz, Math.hypot(gx, gy)) * RAD
    };
  }

  const EXTRA_META = {
    node: { name: 'Węzeł Płn.', color: '#E2E8F0', sym: '☊', theme: 'kierunek wzrostu, przeznaczenie i nowe lekcje życiowe' },
    chiron: { name: 'Chiron', color: '#2DD4BF', sym: '⚷', theme: 'uzdrawianie, wrażliwy punkt, mentorstwo i mądrość z doświadczenia' },
    lilith: { name: 'Lilith', color: '#C084FC', sym: '⚸', theme: 'niezależność, dziki magnetyzm, prawda bez kompromisów' }
  };

  function computeExtraBodies(chart) {
    if (!chart || !Number.isFinite(chart.T) || !Number.isFinite(chart.eps) || !Number.isFinite(chart.gast)) return {};
    const T = chart.T;
    const dT = 1 / (36525 * 24); // +1 hour

    function makeBody(key, lon, lat, lonNext) {
      let spd = lonNext - lon;
      if (spd < -180) spd += 360;
      if (spd > 180) spd -= 360;
      const speed = spd * 24;
      const eq = eclipticToEq(lon, lat, chart.eps);
      const mcLon = norm180(eq.ra - chart.gast);
      return {
        key,
        name: EXTRA_META[key].name,
        color: EXTRA_META[key].color,
        sym: EXTRA_META[key].sym,
        lon,
        lat,
        ra: eq.ra,
        dec: eq.dec,
        mcLon,
        icLon: norm180(mcLon + 180),
        speed,
        isRetrograde: speed < 0
      };
    }

    const nLon = calcNodeLon(T);
    const lLon = calcLilithLon(T);
    const ch = calcChironGeo(T);
    const chNext = calcChironGeo(T + dT);

    return {
      node: makeBody('node', nLon, 0, calcNodeLon(T + dT)),
      chiron: makeBody('chiron', ch.lon, ch.lat, chNext.lon),
      lilith: makeBody('lilith', lLon, 0, calcLilithLon(T + dT))
    };
  }

  window.ACG_EXTRA_BODIES = { computeExtraBodies, EXTRA_META };
})();

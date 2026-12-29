/**
 * NEOROMANTYCZNY — SILNIK ASTROKARTOGRAFII SFERYCZNEJ & RELOKACJI (MEEUS / JIM LEWIS STANDARD)
 * 1. Konwersja strefy czasowej IANA (Intl.DateTimeFormat) -> dokładny UTC i Dzień Juliański (JD).
 * 2. Nutacja (Δψ, Δε), Nachylenie Ekliptyki (ε) i Pozorny Czas Gwiazdowy Greenwich (GAST).
 * 3. Współrzędne ekliptyczne (λ, β) -> Równikowe: Rektascensja (α) i Deklinacja (δ).
 * 4. Ortodroma Haversine (km) do krzywych MC, IC, AC i DC oraz wysokość horyzontalna h°.
 */
(function () {
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const EARTH_RADIUS_KM = 6371.0;

  function norm360(x) {
    return ((x % 360) + 360) % 360;
  }

  function norm180(x) {
    let a = ((x + 180) % 360 + 360) % 360 - 180;
    return a === -180 ? 180 : a;
  }

  function getTzOffsetHours(timeZone, y, m, d, hh, mm) {
    try {
      const tz = timeZone || 'Europe/Warsaw';
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        hour12: false
      });
      const offsetAt = (utcMs) => {
        const parts = {};
        fmt.formatToParts(new Date(utcMs)).forEach(p => { parts[p.type] = p.value; });
        const hr = parseInt(parts.hour, 10) === 24 ? 0 : parseInt(parts.hour, 10);
        const localAsUtc = Date.UTC(
          parseInt(parts.year, 10),
          parseInt(parts.month, 10) - 1,
          parseInt(parts.day, 10),
          hr,
          parseInt(parts.minute, 10),
          0
        );
        return (localAsUtc - utcMs) / 3600000;
      };
      // 2-pass refinement handles exact DST transition boundaries (CET/CEST, EST/EDT, etc.)
      const localMs = Date.UTC(y, m - 1, d, hh, mm, 0);
      const off1 = offsetAt(localMs);
      const off2 = offsetAt(localMs - off1 * 3600000);
      return off2;
    } catch (e) {
      const isSummer = m >= 4 && m <= 9;
      return isSummer ? 2 : 1;
    }
  }

  function computeJulianDay(y, m, d, utHours) {
    let Y = y, M = m;
    if (M <= 2) { Y -= 1; M += 12; }
    const A = Math.floor(Y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + d + (utHours / 24.0) + B - 1524.5;
  }

  function computeNutationAndObliquity(T) {
    const omega = norm360(125.04452 - 1934.136261 * T);
    const Lsun = norm360(280.4665 + 36000.7698 * T);
    const Lmoon = norm360(218.3165 + 481267.8813 * T);
    const dPsiArcsec = -17.20 * Math.sin(omega * DEG) - 1.32 * Math.sin(2 * Lsun * DEG) - 0.23 * Math.sin(2 * Lmoon * DEG) + 0.21 * Math.sin(2 * omega * DEG);
    const dEpsArcsec = 9.20 * Math.cos(omega * DEG) + 0.57 * Math.cos(2 * Lsun * DEG) + 0.10 * Math.cos(2 * Lmoon * DEG) - 0.09 * Math.cos(2 * omega * DEG);
    const eps0 = 23.4392911 - 0.0130042 * T;
    const eps = eps0 + (dEpsArcsec / 3600.0);
    const dPsi = dPsiArcsec / 3600.0;
    return { eps, dPsi };
  }

  function computeGAST(jd, T, eps, dPsi) {
    const gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T);
    const eqEq = dPsi * Math.cos(eps * DEG);
    return norm360(gmst + eqEq);
  }

  function eclipticToEquatorial(lonDeg, latDeg, epsDeg) {
    const lam = lonDeg * DEG;
    const bet = (latDeg || 0) * DEG;
    const eps = epsDeg * DEG;
    const sinDec = Math.sin(bet) * Math.cos(eps) + Math.cos(bet) * Math.sin(eps) * Math.sin(lam);
    const dec = Math.asin(Math.max(-1, Math.min(1, sinDec))) * RAD;
    const y = Math.sin(lam) * Math.cos(eps) - Math.tan(bet) * Math.sin(eps);
    const x = Math.cos(lam);
    const ra = norm360(Math.atan2(y, x) * RAD);
    return { ra, dec };
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const dLat = (lat2 - lat1) * DEG;
    const dLon = norm180(lon2 - lon1) * DEG;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * DEG) * Math.cos(lat2 * DEG) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
  }

  function heliocentric3D(T, L0, L1, a, e, iDeg, omDeg, wBarDeg) {
    const L = norm360(L0 + L1 * T);
    const M = norm360(L - wBarDeg) * DEG;
    const E = M + e * Math.sin(M) * (1.0 + e * Math.cos(M));
    const xv = a * (Math.cos(E) - e);
    const yv = a * Math.sqrt(1.0 - e * e) * Math.sin(E);
    const v = Math.atan2(yv, xv) * RAD;
    const r = Math.sqrt(xv * xv + yv * yv);
    const u = (v + wBarDeg - omDeg) * DEG;
    const om = omDeg * DEG;
    const inc = iDeg * DEG;
    const x = r * (Math.cos(om) * Math.cos(u) - Math.sin(om) * Math.sin(u) * Math.cos(inc));
    const y = r * (Math.sin(om) * Math.cos(u) + Math.cos(om) * Math.sin(u) * Math.cos(inc));
    const z = r * (Math.sin(u) * Math.sin(inc));
    return { x, y, z };
  }

  function computeAllPlanets(dateStr, timeStr, birthCity) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const [hh, mm] = (timeStr || '12:00').split(':').map(Number);
    const tzName = (birthCity && birthCity.tz) ? birthCity.tz : 'Europe/Warsaw';
    const tzOffset = getTzOffsetHours(tzName, y, m, d, hh, mm);
    const utHours = hh + (mm / 60.0) - tzOffset;

    const jd = computeJulianDay(y, m, d, utHours);
    const T = (jd - 2451545.0) / 36525.0;
    const { eps, dPsi } = computeNutationAndObliquity(T);

    // Darmowy lokalny silnik VSOP87 / ELP-based (Astronomy Engine, MIT — dokładność < 1' względem JPL/NOVAS)
    if (window.Astronomy && typeof window.Astronomy.GeoVector === 'function') {
      const Astro = window.Astronomy;
      const utcMs = Date.UTC(y, m - 1, d, 0, 0, 0) + utHours * 3600000;
      const dateObj = new Date(utcMs);
      const dtPrev = new Date(utcMs - 1800000); // -30 min
      const dtNext = new Date(utcMs + 1800000); // +30 min
      const gast = norm360(Astro.SiderealTime(dateObj) * 15);
      const hasEqdRot = typeof Astro.Rotation_EQJ_EQD === 'function' && typeof Astro.RotateVector === 'function';
      const eqjToEqd = hasEqdRot ? Astro.Rotation_EQJ_EQD(dateObj) : null;
      const names = [
        ['sun', 'Sun'], ['moon', 'Moon'], ['mercury', 'Mercury'],
        ['venus', 'Venus'], ['mars', 'Mars'], ['jupiter', 'Jupiter'],
        ['saturn', 'Saturn'], ['uranus', 'Uranus'], ['neptune', 'Neptune'],
        ['pluto', 'Pluto']
      ];
      const planets = {};
      names.forEach(([key, aName]) => {
        // Czyste pozycje geocentryczne (bez paralaksy topocentrycznej Księżyca — standard Astro-Seek / Swiss Ephemeris)
        const geoVec = Astro.GeoVector(aName, dateObj, true);
        const eqVec = eqjToEqd ? Astro.RotateVector(eqjToEqd, geoVec) : geoVec;
        const eq = Astro.EquatorFromVector(eqVec);
        const ec = Astro.Ecliptic(geoVec);
        const lon = norm360(ec.elon);

        // Prędkość kątowa (°/dobę) i detekcja retrogradacji (R) metodą różnicy centralnej
        const lonPrev = norm360(Astro.Ecliptic(Astro.GeoVector(aName, dtPrev, true)).elon);
        const lonNext = norm360(Astro.Ecliptic(Astro.GeoVector(aName, dtNext, true)).elon);
        let dLon = lonNext - lonPrev;
        if (dLon < -180) dLon += 360;
        if (dLon > 180) dLon -= 360;
        const speed = dLon * 24; // °/dobę

        const ra = norm360(eq.ra * 15);
        const dec = eq.dec;
        const mcLon = norm180(ra - gast);
        const icLon = norm180(mcLon + 180);
        planets[key] = {
          key,
          lon,
          lat: ec.elat,
          ra,
          dec,
          mcLon,
          icLon,
          speed,
          isRetrograde: speed < 0
        };
      });
      return { jd, T, eps, dPsi, gast, tzOffset, tzName, planets };
    }

    const gast = computeGAST(jd, T, eps, dPsi);
    const earth = heliocentric3D(T, 100.46646, 35999.37283, 1.000001, 0.0167086, 0.0, 0.0, 102.93735);
    const sunLon = norm360(Math.atan2(-earth.y, -earth.x) * RAD + dPsi);

    const Lp = norm360(218.3164477 + 481267.88123421 * T);
    const D = norm360(297.8501921 + 445267.1114034 * T) * DEG;
    const Ms = norm360(357.5291092 + 35999.0502909 * T) * DEG;
    const Mm = norm360(134.9633964 + 477198.8675055 * T) * DEG;
    const F = norm360(93.2720950 + 483202.0175233 * T) * DEG;
    const moonLon = norm360(
      Lp + 6.288774 * Math.sin(Mm) + 1.274027 * Math.sin(2 * D - Mm) +
      0.658314 * Math.sin(2 * D) + 0.213618 * Math.sin(2 * Mm) -
      0.185116 * Math.sin(Ms) - 0.114332 * Math.sin(2 * F) + dPsi
    );
    const moonLat = 5.128122 * Math.sin(F) + 0.280602 * Math.sin(Mm + F) +
                    0.277693 * Math.sin(Mm - F) + 0.173237 * Math.sin(2 * D - F);

    const rawElements = {
      mercury: [252.2509, 149472.6746, 0.387098, 0.205630, 7.005, 48.331, 77.456],
      venus:   [181.9798,  58517.8156, 0.723332, 0.006772, 3.395, 76.680, 131.564],
      mars:    [355.4330,  19140.2993, 1.523679, 0.093400, 1.850, 49.558, 336.060],
      jupiter: [ 34.3515,   3034.9057, 5.202603, 0.048498, 1.303, 100.464, 14.331],
      saturn:  [ 50.0774,   1222.1138, 9.554909, 0.055508, 2.485, 113.665, 93.057],
      uranus:  [314.0550,    428.4669, 19.218446, 0.046381, 0.773, 74.006, 173.005],
      neptune: [304.3487,    218.4862, 30.110387, 0.009456, 1.770, 131.784, 48.124],
      pluto:   [238.9288,    145.2078, 39.48168, 0.248808, 17.140, 110.303, 224.067]
    };

    const bodies = {
      sun: { lon: sunLon, lat: 0.0 },
      moon: { lon: moonLon, lat: moonLat }
    };

    Object.keys(rawElements).forEach(k => {
      const p = heliocentric3D(T, ...rawElements[k]);
      const gx = p.x - earth.x;
      const gy = p.y - earth.y;
      const gz = p.z - earth.z;
      const distXY = Math.sqrt(gx * gx + gy * gy);
      bodies[k] = {
        lon: norm360(Math.atan2(gy, gx) * RAD + dPsi),
        lat: Math.atan2(gz, distXY) * RAD
      };
    });

    const planets = {};
    Object.keys(bodies).forEach(k => {
      const eq = eclipticToEquatorial(bodies[k].lon, bodies[k].lat, eps);
      const mcLon = norm180(eq.ra - gast);
      const icLon = norm180(mcLon + 180);
      planets[k] = {
        key: k,
        lon: bodies[k].lon,
        lat: bodies[k].lat,
        ra: eq.ra,
        dec: eq.dec,
        mcLon,
        icLon
      };
    });

    return { jd, T, eps, dPsi, gast, tzOffset, tzName, planets };
  }

  function getAcDcLonAtLat(planet, latDeg) {
    const val = -Math.tan(latDeg * DEG) * Math.tan(planet.dec * DEG);
    if (val < -1 || val > 1) return null;
    const H0 = Math.acos(val) * RAD;
    return {
      acLon: norm180(planet.mcLon - H0),
      dcLon: norm180(planet.mcLon + H0)
    };
  }

  function computeAscendantAndMC(gast, eps, latDeg, lonDeg) {
    const lst = norm360(gast + lonDeg);
    const ramc = lst * DEG;
    const e = eps * DEG;
    const phi = latDeg * DEG;
    const mcLon = norm360(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(e)) * RAD);
    const y = Math.cos(ramc);
    const x = -Math.sin(ramc) * Math.cos(e) - Math.tan(phi) * Math.sin(e);
    const ascLon = norm360(Math.atan2(y, x) * RAD);
    return { ascLon, mcLon, lst };
  }

  function distanceToAcDcCurveKm(planet, axis, cityLat, cityLon) {
    // 1. Sample along the oblique AC/DC horizon curve around cityLat (-16° to +16°) for exact minimum Haversine distance
    let minKm = Infinity;
    const minLat = Math.max(-64, cityLat - 16);
    const maxLat = Math.min(64, cityLat + 16);
    for (let lat = minLat; lat <= maxLat; lat += 1.0) {
      const acdc = getAcDcLonAtLat(planet, lat);
      if (!acdc) continue;
      const curveLon = axis === 'AC' ? acdc.acLon : acdc.dcLon;
      const dKm = haversineKm(cityLat, cityLon, lat, curveLon);
      if (dKm < minKm) minKm = dKm;
    }
    return Math.round(minKm);
  }

  function scoreCityForChart(city, chart) {
    const reloc = computeAscendantAndMC(chart.gast, chart.eps, city.lat, city.lon);
    const ascSignIdx = Math.floor(reloc.ascLon / 30);
    const mcSignIdx = Math.floor(reloc.mcLon / 30);

    const activeLines = [];

    Object.keys(chart.planets).forEach(pKey => {
      const p = chart.planets[pKey];

      // Exact geodesic distance to MC and IC meridians
      const distMC = Math.round(haversineKm(city.lat, city.lon, city.lat, p.mcLon));
      const distIC = Math.round(haversineKm(city.lat, city.lon, city.lat, p.icLon));
      activeLines.push({ planet: pKey, axis: 'MC', distKm: distMC, lonDiff: Math.abs(norm180(city.lon - p.mcLon)) });
      activeLines.push({ planet: pKey, axis: 'IC', distKm: distIC, lonDiff: Math.abs(norm180(city.lon - p.icLon)) });

      // Exact geodesic cross-track distance to oblique AC and DC horizon curves
      const distAC = distanceToAcDcCurveKm(p, 'AC', city.lat, city.lon);
      const distDC = distanceToAcDcCurveKm(p, 'DC', city.lat, city.lon);
      if (isFinite(distAC)) {
        activeLines.push({ planet: pKey, axis: 'AC', distKm: distAC, lonDiff: distAC / 85 });
      }
      if (isFinite(distDC)) {
        activeLines.push({ planet: pKey, axis: 'DC', distKm: distDC, lonDiff: distDC / 85 });
      }
    });

    activeLines.sort((a, b) => a.distKm - b.distKm);

    function proximityWeight(km) {
      return Math.max(0, 100 * Math.exp(-(km * km) / (650 * 650)));
    }

    // Zasada Czystości Linii (Jim Lewis Standard): jeśli przez miasto przebiega silna linia Saturna lub Plutona (<360 km),
    // nakładamy tłumienie na linie dobroczynne w tym samym punkcie, aby nie polecać strefy ciężaru jako „lekkiego sukcesu”.
    const minMaleficKm = Math.min(
      ...activeLines.filter(l => l.planet === 'saturn' || l.planet === 'pluto').map(l => l.distKm)
    );
    const maleficPenalty = minMaleficKm < 360 ? Math.round(48 * (1 - minMaleficKm / 360)) : 0;

    function bestLineFromSet(pairs, applyMaleficShield) {
      let best = null;
      let bestScore = -1;
      pairs.forEach(([pk, ax, mult]) => {
        const found = activeLines.find(l => l.planet === pk && l.axis === ax);
        if (found) {
          let sc = proximityWeight(found.distKm) * mult;
          if (applyMaleficShield && maleficPenalty > 0) {
            sc = Math.max(5, sc - maleficPenalty);
          }
          if (sc > bestScore) {
            bestScore = sc;
            best = { ...found, score: Math.round(sc), maleficPenalty };
          }
        }
      });
      return best;
    }

    const loveBest = bestLineFromSet([
      ['venus', 'DC', 1.22], ['venus', 'AC', 1.18], ['venus', 'MC', 1.10],
      ['moon', 'DC', 1.04],  ['sun', 'DC', 1.00],   ['jupiter', 'DC', 0.98], ['neptune', 'DC', 0.94]
    ], true);

    const wealthBest = bestLineFromSet([
      ['jupiter', 'MC', 1.24], ['jupiter', 'AC', 1.16], ['sun', 'MC', 1.14],
      ['mercury', 'MC', 1.10], ['venus', 'MC', 1.04],   ['jupiter', 'DC', 1.00], ['mercury', 'AC', 0.98]
    ], true);

    const homeBest = bestLineFromSet([
      ['moon', 'IC', 1.20], ['venus', 'IC', 1.18], ['jupiter', 'IC', 1.14],
      ['sun', 'IC', 1.05],  ['moon', 'AC', 1.00],  ['venus', 'AC', 0.96]
    ], true);

    const shadowBest = bestLineFromSet([
      ['saturn', 'MC', 1.18], ['saturn', 'AC', 1.16], ['pluto', 'MC', 1.15],
      ['pluto', 'AC', 1.15],  ['saturn', 'IC', 1.12], ['pluto', 'DC', 1.10],
      ['mars', 'AC', 0.98],   ['uranus', 'AC', 0.95], ['uranus', 'MC', 0.92]
    ], false);

    const pSignIdx = Math.floor(chart.planets[activeLines[0].planet].lon / 30);
    const relocHouse = ((pSignIdx - ascSignIdx + 12) % 12) + 1;

    return {
      city,
      ascSignIdx,
      mcSignIdx,
      lst: reloc.lst,
      closest: activeLines[0],
      secondClosest: activeLines[1],
      relocHouse,
      loveBest,
      wealthBest,
      homeBest,
      shadowBest
    };
  }

  const VIEWPORTS = {
    world:    { lonMin: -180, lonMax: 180, latMin: -72, latMax: 78, w: 1120, h: 590, padL: 48, padR: 48, padT: 40, padB: 40 },
    europe:   { lonMin: -24,  lonMax: 44,  latMin: 27,  latMax: 66, w: 1120, h: 590, padL: 48, padR: 48, padT: 40, padB: 40 },
    namerica: { lonMin: -140, lonMax: -52, latMin: 14,  latMax: 62, w: 1120, h: 590, padL: 48, padR: 48, padT: 40, padB: 40 },
    samerica: { lonMin: -86,  lonMax: -32, latMin: -56, latMax: 16, w: 1120, h: 590, padL: 48, padR: 48, padT: 40, padB: 40 },
    africa:   { lonMin: -22,  lonMax: 60,  latMin: -36, latMax: 38, w: 1120, h: 590, padL: 48, padR: 48, padT: 40, padB: 40 },
    asia:     { lonMin: 58,   lonMax: 150, latMin: -12, latMax: 56, w: 1120, h: 590, padL: 48, padR: 48, padT: 40, padB: 40 },
    oceania:  { lonMin: 110,  lonMax: 180, latMin: -48, latMax: 0,  w: 1120, h: 590, padL: 48, padR: 48, padT: 40, padB: 40 }
  };

  function buildZoomedViewport(regionMode, zoomState) {
    const base = VIEWPORTS[regionMode || 'world'] || VIEWPORTS.world;
    const z = (zoomState && zoomState.zoom > 1) ? Math.min(8, zoomState.zoom) : 1;
    if (z <= 1.001) return { ...base, zoom: 1 };
    const lonSpan = (base.lonMax - base.lonMin) / z;
    const latSpan = (base.latMax - base.latMin) / z;
    let cLon = zoomState.lon;
    let cLat = zoomState.lat;
    const halfLon = lonSpan / 2;
    const halfLat = latSpan / 2;
    cLon = Math.max(-180 + halfLon, Math.min(180 - halfLon, cLon));
    cLat = Math.max(-72 + halfLat, Math.min(78 - halfLat, cLat));
    return {
      ...base,
      lonMin: cLon - halfLon,
      lonMax: cLon + halfLon,
      latMin: cLat - halfLat,
      latMax: cLat + halfLat,
      zoom: z
    };
  }

  function innerW(vp) { return vp.w - vp.padL - vp.padR; }
  function innerH(vp) { return vp.h - vp.padT - vp.padB; }

  function lonToX(lon, vp) {
    return vp.padL + ((lon - vp.lonMin) / (vp.lonMax - vp.lonMin)) * innerW(vp);
  }

  function latToY(lat, vp) {
    return vp.padT + ((vp.latMax - lat) / (vp.latMax - vp.latMin)) * innerH(vp);
  }

  function svgPlanet(key, size, color) {
    if (typeof window.ACG_PLANET_SVG === 'function') return window.ACG_PLANET_SVG(key, size, color);
    const meta = window.ACG_DATA && window.ACG_DATA.PLANET_META && window.ACG_DATA.PLANET_META[key];
    return meta ? meta.symbol : key;
  }

  function renderWorldMapSVG(chart, filterCategory, scoredCities, regionMode, customPlanets, zoomState, customPoint) {
    const data = window.ACG_DATA;
    const wm = window.ACG_WORLDMAP;
    const vp = buildZoomedViewport(regionMode, zoomState);
    const isEuro = (regionMode === 'europe') || vp.zoom >= 2.2;
    const iw = innerW(vp);
    const ih = innerH(vp);

    let allowedPlanets = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    if (Array.isArray(customPlanets) && customPlanets.length) {
      allowedPlanets = customPlanets;
    } else if (filterCategory === 'love') {
      allowedPlanets = ['venus', 'moon', 'sun', 'neptune'];
    } else if (filterCategory === 'wealth') {
      allowedPlanets = ['jupiter', 'sun', 'mercury', 'venus'];
    } else if (filterCategory === 'shadow') {
      allowedPlanets = ['saturn', 'pluto', 'mars', 'uranus'];
    }

    let gridSvg = '';
    const lonSpan = vp.lonMax - vp.lonMin;
    const latSpan = vp.latMax - vp.latMin;
    const lonStep = lonSpan <= 35 ? 5 : (lonSpan <= 80 ? 10 : 15);
    const latStep = latSpan <= 25 ? 5 : (latSpan <= 55 ? 10 : 15);

    for (let lon = Math.ceil(vp.lonMin / lonStep) * lonStep; lon <= vp.lonMax; lon += lonStep) {
      const x = lonToX(lon, vp).toFixed(1);
      const isPrime = lon === 0;
      const showLabel = lonSpan <= 80 || (lon % 30 === 0);
      gridSvg += `<line x1="${x}" y1="${vp.padT}" x2="${x}" y2="${vp.padT + ih}" stroke="${isPrime ? 'rgba(201,169,110,0.28)' : 'rgba(255,255,255,0.05)'}" stroke-width="${isPrime ? '1' : '0.6'}"/>`;
      if (showLabel && lon > vp.lonMin + 0.5 && lon < vp.lonMax - 0.5) {
        const lbl = lon > 0 ? `${lon}°E` : (lon < 0 ? `${Math.abs(lon)}°W` : '0°');
        gridSvg += `<text x="${x}" y="${vp.padT + ih + 12}" text-anchor="middle" fill="rgba(250,248,245,0.42)" font-size="8" font-family="JetBrains Mono,monospace">${lbl}</text>`;
      }
    }

    for (let lat = Math.ceil(vp.latMin / latStep) * latStep; lat <= vp.latMax; lat += latStep) {
      const y = latToY(lat, vp).toFixed(1);
      const isEq = lat === 0;
      gridSvg += `<line x1="${vp.padL}" y1="${y}" x2="${vp.padL + iw}" y2="${y}" stroke="${isEq ? 'rgba(201,169,110,0.3)' : 'rgba(255,255,255,0.05)'}" stroke-width="${isEq ? '1' : '0.6'}"/>`;
      if (latSpan <= 55 || lat % 30 === 0 || isEq) {
        const lbl = lat > 0 ? `${lat}°N` : (lat < 0 ? `${Math.abs(lat)}°S` : '0°');
        gridSvg += `<text x="${vp.padL + 5}" y="${Number(y) - 3}" text-anchor="start" fill="rgba(250,248,245,0.36)" font-size="7.5" font-family="JetBrains Mono,monospace" style="paint-order:stroke;stroke:#0B0F1A;stroke-width:2.5px;">${lbl}</text>`;
      }
    }

    let landSvg = '';
    if (wm && wm.LAND_POLYGONS) {
      wm.LAND_POLYGONS.forEach(poly => {
        const d = wm.polyToPath(poly.pts, lon => lonToX(lon, vp), lat => latToY(lat, vp));
        landSvg += `<path d="${d}" fill="rgba(201,169,110,0.085)" stroke="rgba(201,169,110,0.30)" stroke-width="${isEuro ? '1.1' : '0.8'}" stroke-linejoin="round"/>`;
      });
    }
    if (wm && wm.WATER_POLYGONS) {
      wm.WATER_POLYGONS.forEach(poly => {
        const d = wm.polyToPath(poly.pts, lon => lonToX(lon, vp), lat => latToY(lat, vp));
        landSvg += `<path d="${d}" fill="#0B0F1A" stroke="rgba(201,169,110,0.28)" stroke-width="${isEuro ? '1' : '0.7'}" stroke-linejoin="round"/>`;
      });
    }
    if (wm && wm.COUNTRY_BORDERS && wm.lineToPath) {
      wm.COUNTRY_BORDERS.forEach((pts, idx) => {
        const d = wm.lineToPath(pts, lon => lonToX(lon, vp), lat => latToY(lat, vp));
        const isPL = idx === 0;
        landSvg += `<path d="${d}" fill="${isPL ? 'rgba(201,169,110,0.05)' : 'none'}" stroke="${isPL ? 'rgba(229,195,132,0.48)' : 'rgba(250,248,245,0.10)'}" stroke-width="${isPL ? (isEuro ? '1.1' : '0.75') : '0.55'}" ${isPL ? '' : 'stroke-dasharray="2,2.5"'} stroke-linejoin="round"/>`;
      });
    }

    let linesSvg = '';
    const topLabels = [];
    const botLabels = [];
    const leftLabels = [];
    const rightLabels = [];
    const verticalLineXs = [];

    allowedPlanets.forEach(pKey => {
      const p = chart.planets[pKey];
      const meta = data.PLANET_META[pKey];
      if (!p || !meta) return;

      if (p.mcLon >= vp.lonMin && p.mcLon <= vp.lonMax) {
        const xMC = lonToX(p.mcLon, vp);
        verticalLineXs.push(xMC);
        linesSvg += `<g class="acg-map-line" data-planet="${pKey}" data-axis="MC" style="cursor:pointer;">
          <line x1="${xMC.toFixed(1)}" y1="${vp.padT}" x2="${xMC.toFixed(1)}" y2="${vp.padT + ih}" stroke="transparent" stroke-width="9"/>
          <line x1="${xMC.toFixed(1)}" y1="${vp.padT}" x2="${xMC.toFixed(1)}" y2="${vp.padT + ih}" stroke="${meta.color}" stroke-width="1.5" opacity="0.90"/>
        </g>`;
        topLabels.push({ x: xMC, key: pKey, axis: 'MC', color: meta.color });
      }

      if (p.icLon >= vp.lonMin && p.icLon <= vp.lonMax) {
        const xIC = lonToX(p.icLon, vp);
        verticalLineXs.push(xIC);
        linesSvg += `<g class="acg-map-line" data-planet="${pKey}" data-axis="IC" style="cursor:pointer;">
          <line x1="${xIC.toFixed(1)}" y1="${vp.padT}" x2="${xIC.toFixed(1)}" y2="${vp.padT + ih}" stroke="transparent" stroke-width="9"/>
          <line x1="${xIC.toFixed(1)}" y1="${vp.padT}" x2="${xIC.toFixed(1)}" y2="${vp.padT + ih}" stroke="${meta.color}" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.70"/>
        </g>`;
        botLabels.push({ x: xIC, key: pKey, axis: 'IC', color: meta.color });
      }

      ['acLon', 'dcLon'].forEach(curveKey => {
        const axisCode = curveKey === 'acLon' ? 'AC' : 'DC';
        const isSolid = axisCode === 'AC';
        let dPath = '';
        let prevX = null;
        let leftHit = null;
        let rightHit = null;
        const maxLat = Math.max(-74, vp.latMin - 2);
        const topLat = Math.min(76, vp.latMax + 2);
        const step = vp.zoom >= 2.5 ? 0.8 : 1.5;

        for (let lat = maxLat; lat <= topLat; lat += step) {
          const acdc = getAcDcLonAtLat(p, lat);
          if (!acdc) continue;
          const lon = acdc[curveKey];
          const x = lonToX(lon, vp);
          const y = latToY(lat, vp);
          if (prevX !== null && Math.abs(x - prevX) > iw * 0.35) {
            dPath += ` M ${x.toFixed(1)} ${y.toFixed(1)}`;
          } else {
            dPath += (dPath === '' ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`);
          }
          if (lat >= vp.latMin && lat <= vp.latMax) {
            if (!leftHit || lon < leftHit.lon) leftHit = { lon, y };
            if (!rightHit || lon > rightHit.lon) rightHit = { lon, y };
          }
          prevX = x;
        }
        if (dPath) {
          linesSvg += `<g class="acg-map-line" data-planet="${pKey}" data-axis="${axisCode}" style="cursor:pointer;">
            <path d="${dPath}" fill="none" stroke="transparent" stroke-width="8"/>
            <path d="${dPath}" fill="none" stroke="${meta.color}" stroke-width="${isSolid ? '1.4' : '1.05'}" ${isSolid ? '' : 'stroke-dasharray="5,3.5"'} opacity="${isSolid ? '0.86' : '0.66'}"/>
          </g>`;
          if (vp.zoom <= 1.2 && regionMode !== 'europe') {
            if (leftHit && Math.abs(leftHit.lon - vp.lonMin) < 14) leftLabels.push({ y: leftHit.y, key: pKey, axis: axisCode, color: meta.color });
            if (rightHit && Math.abs(rightHit.lon - vp.lonMax) < 14) rightLabels.push({ y: rightHit.y, key: pKey, axis: axisCode, color: meta.color });
          }
        }
      });
    });

    function spreadAndRenderH(items, yGlyph, yAxis, tickY1, tickY2) {
      items.sort((a, b) => a.x - b.x);
      let prev = -999;
      let out = '';
      items.forEach(it => {
        const lx = Math.max(vp.padL + 10, Math.min(vp.padL + iw - 10, Math.max(it.x, prev + 22)));
        prev = lx;
        out += `<line x1="${it.x.toFixed(1)}" y1="${tickY1}" x2="${lx.toFixed(1)}" y2="${tickY2}" stroke="${it.color}" stroke-width="0.9" opacity="0.7"/>`;
        out += `<g transform="translate(${(lx - 6.5).toFixed(1)},${(yGlyph - 6.5).toFixed(1)})">${svgPlanet(it.key, 13, it.color)}</g>`;
        out += `<text x="${lx.toFixed(1)}" y="${yAxis}" text-anchor="middle" fill="${it.color}" font-size="7.2" font-weight="700" font-family="JetBrains Mono,monospace">${it.axis}</text>`;
      });
      return out;
    }

    function spreadAndRenderV(items, xGlyph, xAxis, tickX) {
      items.sort((a, b) => a.y - b.y);
      let prev = -999;
      let out = '';
      items.forEach(it => {
        const ly = Math.max(vp.padT + 10, Math.min(vp.padT + ih - 10, Math.max(it.y, prev + 18)));
        prev = ly;
        out += `<line x1="${tickX}" y1="${it.y.toFixed(1)}" x2="${tickX + (xGlyph < tickX ? -4 : 4)}" y2="${ly.toFixed(1)}" stroke="${it.color}" stroke-width="0.8" opacity="0.65"/>`;
        out += `<g transform="translate(${(xGlyph - 6).toFixed(1)},${(ly - 6).toFixed(1)})">${svgPlanet(it.key, 12, it.color)}</g>`;
        out += `<text x="${xAxis}" y="${(ly + 2.5).toFixed(1)}" text-anchor="middle" fill="${it.color}" font-size="6.8" font-weight="700" font-family="JetBrains Mono,monospace">${it.axis}</text>`;
      });
      return out;
    }

    const frameLabelsSvg =
      spreadAndRenderH(topLabels, 15, 29, vp.padT, vp.padT - 7) +
      spreadAndRenderH(botLabels, vp.h - 24, vp.h - 6, vp.padT + ih, vp.padT + ih + 7) +
      spreadAndRenderV(leftLabels, 14, 30, vp.padL) +
      spreadAndRenderV(rightLabels, vp.w - 14, vp.w - 30, vp.padL + iw);

    // Bezkolizyjny układ pinów i etykiet miast (8 kandydatów + unikanie linii MC/IC + linie wiodące)
    let pinsSvg = '';
    if (scoredCities && scoredCities.length) {
      const topSet = new Set([
        scoredCities.slice().sort((a, b) => (b.loveBest?.score || 0) - (a.loveBest?.score || 0))[0]?.city.name,
        scoredCities.slice().sort((a, b) => (b.wealthBest?.score || 0) - (a.wealthBest?.score || 0))[0]?.city.name,
        scoredCities.slice().sort((a, b) => (b.homeBest?.score || 0) - (a.homeBest?.score || 0))[0]?.city.name,
        scoredCities.slice().sort((a, b) => (b.shadowBest?.score || 0) - (a.shadowBest?.score || 0))[0]?.city.name
      ]);

      const visible = scoredCities
        .filter(sc => {
          if (sc.city.lon < vp.lonMin || sc.city.lon > vp.lonMax || sc.city.lat < vp.latMin || sc.city.lat > vp.latMax) return false;
          if (sc.city.isPL && !topSet.has(sc.city.name) && vp.zoom < 1.5 && regionMode !== 'europe') {
            const majorPL = new Set(['Warszawa','Kraków','Wrocław','Gdańsk','Poznań','Łódź','Szczecin','Lublin','Rzeszów','Białystok','Katowice','Olsztyn','Zakopane']);
            return majorPL.has(sc.city.name);
          }
          return true;
        })
        .map(sc => ({
          sc,
          cx: lonToX(sc.city.lon, vp),
          cy: latToY(sc.city.lat, vp),
          isTop: topSet.has(sc.city.name),
          shortName: sc.city.name.split('(')[0].split('&')[0].trim()
        }));

      // TOP miasta rysowane i układane jako pierwsze
      visible.sort((a, b) => (b.isTop ? 1 : 0) - (a.isTop ? 1 : 0));

      const occupiedBoxes = [];
      const topDotBoxes = visible.filter(v => v.isTop).map(v => ({ x1: v.cx - 8, y1: v.cy - 8, x2: v.cx + 8, y2: v.cy + 8 }));

      function boxesOverlap(a, b) {
        return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
      }

      function pickLabelBox(v) {
        const fs = v.isTop ? 9.8 : 8.2;
        const w = v.shortName.length * fs * 0.56 + 10;
        const h = fs + 5;
        const candidates = [
          { dx: 0,  dy: -14, anchor: 'middle' },
          { dx: 0,  dy: 17,  anchor: 'middle' },
          { dx: 12, dy: 3,   anchor: 'start'  },
          { dx: -12,dy: 3,   anchor: 'end'    },
          { dx: 16, dy: -16, anchor: 'start'  },
          { dx: -16,dy: -16, anchor: 'end'    },
          { dx: 16, dy: 20,  anchor: 'start'  },
          { dx: -16,dy: 20,  anchor: 'end'    },
          { dx: 0,  dy: -28, anchor: 'middle' },
          { dx: 0,  dy: 32,  anchor: 'middle' }
        ];

        let best = null;
        let bestCost = Infinity;

        candidates.forEach((cand, idx) => {
          const lx = v.cx + cand.dx;
          const ly = v.cy + cand.dy;
          let x1 = lx - w / 2, x2 = lx + w / 2;
          if (cand.anchor === 'start') { x1 = lx; x2 = lx + w; }
          if (cand.anchor === 'end')   { x1 = lx - w; x2 = lx; }
          const box = { x1, y1: ly - h + 2, x2, y2: ly + 3 };

          if (box.x1 < vp.padL + 4 || box.x2 > vp.padL + iw - 4 || box.y1 < vp.padT + 4 || box.y2 > vp.padT + ih - 4) return;
          if (occupiedBoxes.some(o => boxesOverlap(box, o))) return;
          if (topDotBoxes.some(d => !(Math.abs(d.x1 + 8 - v.cx) < 1 && Math.abs(d.y1 + 8 - v.cy) < 1) && boxesOverlap(box, d))) return;

          // Kara za przecinanie pionowej linii MC/IC — etykiety unikają linii!
          const lineHits = verticalLineXs.filter(vx => vx > box.x1 - 2 && vx < box.x2 + 2).length;
          const cost = lineHits * 120 + idx * 10;
          if (cost < bestCost) {
            bestCost = cost;
            best = { lx, ly, anchor: cand.anchor, box, moved: Math.hypot(cand.dx, cand.dy) > 19 };
          }
        });
        return best;
      }

      visible.forEach(v => {
        const c = v.sc.city;
        const pColor = data.PLANET_META[v.sc.closest.planet]?.color || '#C9A96E';
        const wantLabel = v.isTop || isEuro || vp.zoom >= 1.8;
        const placed = wantLabel ? pickLabelBox(v) : null;
        if (placed) occupiedBoxes.push({ x1: placed.box.x1 - 2, y1: placed.box.y1 - 2, x2: placed.box.x2 + 2, y2: placed.box.y2 + 2 });

        let leaderSvg = '';
        if (placed && placed.moved) {
          leaderSvg = `<line x1="${v.cx.toFixed(1)}" y1="${v.cy.toFixed(1)}" x2="${placed.lx.toFixed(1)}" y2="${(placed.ly - 3).toFixed(1)}" stroke="${v.isTop ? pColor : 'rgba(250,248,245,0.45)'}" stroke-width="0.75" opacity="0.75"/>`;
        }

        pinsSvg += `<g class="acg-city-pin" data-city="${c.name}" style="cursor:pointer;">
          ${leaderSvg}
          ${v.isTop ? `<circle cx="${v.cx.toFixed(1)}" cy="${v.cy.toFixed(1)}" r="7.5" fill="${pColor}" opacity="0.22"/>` : ''}
          <circle cx="${v.cx.toFixed(1)}" cy="${v.cy.toFixed(1)}" r="${v.isTop ? '3.8' : (vp.zoom >= 1.8 ? '2.6' : '2.0')}" fill="${v.isTop ? pColor : '#FAF8F5'}" stroke="#07080E" stroke-width="1"/>
          ${placed ? `<text x="${placed.lx.toFixed(1)}" y="${placed.ly.toFixed(1)}" text-anchor="${placed.anchor}" fill="${v.isTop ? '#FAF8F5' : 'rgba(250,248,245,0.78)'}" font-size="${v.isTop ? '9.8' : '8.2'}" font-weight="${v.isTop ? '600' : '400'}" font-family="Inter,sans-serif" style="paint-order:stroke;stroke:#0B0F1A;stroke-width:3.2px;stroke-linejoin:round;">${v.shortName}</text>` : ''}
        </g>`;
      });
    }

    let customPinSvg = '';
    if (customPoint && customPoint.lon >= vp.lonMin && customPoint.lon <= vp.lonMax && customPoint.lat >= vp.latMin && customPoint.lat <= vp.latMax) {
      const px = lonToX(customPoint.lon, vp).toFixed(1);
      const py = latToY(customPoint.lat, vp).toFixed(1);
      customPinSvg = `<g class="acg-custom-target" style="pointer-events:none;">
        <circle cx="${px}" cy="${py}" r="11" fill="rgba(229,195,132,0.16)" stroke="#E5C384" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="${(Number(px) - 15).toFixed(1)}" y1="${py}" x2="${(Number(px) + 15).toFixed(1)}" y2="${py}" stroke="#E5C384" stroke-width="0.9" opacity="0.85"/>
        <line x1="${px}" y1="${(Number(py) - 15).toFixed(1)}" x2="${px}" y2="${(Number(py) + 15).toFixed(1)}" stroke="#E5C384" stroke-width="0.9" opacity="0.85"/>
        <circle cx="${px}" cy="${py}" r="3.4" fill="#E5C384" stroke="#07080E" stroke-width="1.1"/>
      </g>`;
    }

    return `<svg viewBox="0 0 ${vp.w} ${vp.h}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" style="display:block; background:#090C14; user-select:none; touch-action:${vp.zoom > 1 ? 'none' : 'auto'}; cursor:${vp.zoom > 1 ? 'grab' : 'crosshair'};">
      <defs>
        <clipPath id="acgViewportClip"><rect x="${vp.padL}" y="${vp.padT}" width="${iw}" height="${ih}"/></clipPath>
      </defs>
      <rect x="${vp.padL}" y="${vp.padT}" width="${iw}" height="${ih}" fill="#0B0F1A" stroke="rgba(201,169,110,0.45)" stroke-width="1.2"/>
      ${gridSvg}
      <g clip-path="url(#acgViewportClip)">
        ${landSvg}
        ${linesSvg}
        ${pinsSvg}
        ${customPinSvg}
      </g>
      <rect x="${vp.padL}" y="${vp.padT}" width="${iw}" height="${ih}" fill="none" stroke="rgba(201,169,110,0.55)" stroke-width="1.2"/>
      ${frameLabelsSvg}
    </svg>`;
  }

  function formatLonLat(deg, posChar, negChar) {
    const abs = Math.abs(deg);
    const d = Math.floor(abs);
    const m = Math.round((abs - d) * 60);
    return `${d}°${String(m).padStart(2, '0')}' ${deg >= 0 ? posChar : negChar}`;
  }

  function inferContinent(city) {
    if (!city) return '—';
    if (city.continent) return city.continent;
    const tz = city.tz || '';
    if (city.isPL || tz.startsWith('Europe/')) return 'Europa';
    if (tz.startsWith('Africa/')) return 'Afryka';
    if (tz.startsWith('Australia/') || tz.startsWith('Pacific/')) return 'Australia i Oceania';
    if (tz.startsWith('Asia/') || tz.startsWith('Indian/')) return 'Azja';
    if (tz.startsWith('Atlantic/')) return city.lat > 45 ? 'Europa' : 'Afryka';
    if (tz.startsWith('America/')) {
      return city.lat < 13 ? 'Ameryka Południowa' : 'Ameryka Północna';
    }
    return city.lon >= -25 && city.lon <= 45 && city.lat >= 34 ? 'Europa' : 'Świat';
  }

  function ensureCityTooltip() {
    let tip = document.getElementById('acgCityTooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'acgCityTooltip';
      tip.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;display:none;min-width:190px;padding:0.65rem 0.85rem;border-radius:0.75rem;background:rgba(11,15,26,0.94);border:1px solid rgba(201,169,110,0.48);box-shadow:0 12px 32px rgba(0,0,0,0.55);backdrop-filter:blur(8px);font-family:Inter,sans-serif;font-size:0.78rem;line-height:1.45;color:#FAF8F5;';
      document.body.appendChild(tip);
    }
    return tip;
  }

  function showCityTooltip(city, clientX, clientY) {
    if (!city) return;
    const tip = ensureCityTooltip();
    const esc = (s) => String(s || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    tip.innerHTML = `
      <div style="font-family:'Playfair Display',Georgia,serif;font-size:0.95rem;color:#E5C384;font-weight:600;margin-bottom:0.2rem;">${esc(city.name)}</div>
      <div style="color:rgba(250,248,245,0.88);">Kraj: <strong>${esc(city.shortCountry || city.country)}</strong></div>
      <div style="color:rgba(250,248,245,0.78);">Kontynent: <strong>${esc(inferContinent(city))}</strong></div>
      <div style="margin-top:0.22rem;font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#C9A96E;">${formatLonLat(city.lat, 'N', 'S')}, ${formatLonLat(city.lon, 'E', 'W')}</div>
    `;
    tip.style.display = 'block';
    const x = Math.min(window.innerWidth - 220, clientX + 14);
    const y = Math.min(window.innerHeight - 120, clientY + 14);
    tip.style.left = `${Math.max(8, x)}px`;
    tip.style.top = `${Math.max(8, y)}px`;
  }

  function showLineTooltip(lineInfo, clientX, clientY) {
    if (!lineInfo) return;
    const tip = ensureCityTooltip();
    const esc = (s) => String(s || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    const data = window.ACG_DATA || {};
    const meta = (data.PLANET_META || {})[lineInfo.planetKey] || {};
    const pName = meta.name || lineInfo.name || lineInfo.planetKey;
    const accent = lineInfo.color || meta.color || '#E5C384';
    const angle = lineInfo.angle || 'MC';
    const isZenith = angle === 'ZENITH';
    const angleTitle = isZenith
      ? 'Punkt Zenitalny (Sub-stellar)'
      : ((data.AXIS_NAMES || {})[angle] || angle);
    const interpMap = (data.LINE_INTERPRETATIONS || {})[lineInfo.planetKey] || {};
    const interp = isZenith
      ? (interpMap.MC || 'Strefa maksymalnej siły tej planety dokładnie nad Twoją głową (koniunkcja z zenitem).')
      : (interpMap[angle] || '');
    const styleNote = isZenith
      ? 'Kropka na linii MC • szczyt intensywności'
      : (lineInfo.dashed ? 'Linia przerywana (oś wewnętrzna: IC / DC)' : 'Linia ciągła (oś zewnętrzna: MC / AC)');
    const iconHtml = typeof data.svgPlanet === 'function' ? data.svgPlanet(lineInfo.planetKey, 15, accent) : '';

    tip.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.42rem;font-family:'Playfair Display',Georgia,serif;font-size:0.96rem;color:${esc(accent)};font-weight:600;margin-bottom:0.18rem;">
        ${iconHtml}<span>${esc(pName)} &bull; ${esc(isZenith ? 'ZENIT' : angle)}</span>
      </div>
      <div style="font-size:0.74rem;color:#E5C384;font-weight:600;margin-bottom:0.28rem;">${esc(angleTitle)}</div>
      ${interp ? `<div style="color:rgba(250,248,245,0.88);font-size:0.75rem;line-height:1.45;max-width:255px;">${esc(interp)}</div>` : ''}
      <div style="margin-top:0.32rem;font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:rgba(201,169,110,0.78);">${esc(styleNote)}</div>
    `;
    tip.style.display = 'block';
    const x = Math.min(window.innerWidth - 290, clientX + 14);
    const y = Math.min(window.innerHeight - 170, clientY + 14);
    tip.style.left = `${Math.max(8, x)}px`;
    tip.style.top = `${Math.max(8, y)}px`;
  }

  function hideCityTooltip() {
    const tip = document.getElementById('acgCityTooltip');
    if (tip) tip.style.display = 'none';
  }

  window.ACG_CITY_TOOLTIP = { show: showCityTooltip, showLine: showLineTooltip, hide: hideCityTooltip, getContinent: inferContinent };

  function renderEphemerisTable(chart) {
    const data = window.ACG_DATA;
    const signs = data.ZODIAC_SIGNS;
    const metaEl = document.getElementById('acgSiderealMeta');
    if (metaEl) {
      const tzSign = chart.tzOffset >= 0 ? `+${chart.tzOffset}` : `${chart.tzOffset}`;
      metaEl.textContent = `JD: ${chart.jd.toFixed(4)} • Strefa: ${chart.tzName} (UTC${tzSign}h) • GAST: ${chart.gast.toFixed(2)}° • Nachylenie ε: ${chart.eps.toFixed(4)}°`;
    }
    const order = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    let rows = '';
    order.forEach(k => {
      const p = chart.planets[k];
      if (!p) return;
      const pm = data.PLANET_META[k];
      const sIdx = Math.floor(p.lon / 30);
      const sDeg = p.lon % 30;
      const degInt = Math.floor(sDeg);
      const minInt = Math.round((sDeg - degInt) * 60);
      rows += `<tr>
        <td style="color:${pm.color}; font-weight:600; white-space:nowrap;">${svgPlanet(k, 14, pm.color)} ${pm.name}</td>
        <td>${degInt}°${String(minInt).padStart(2, '0')}' ${signs[sIdx]} (${p.lon.toFixed(2)}°)</td>
        <td>${p.ra.toFixed(2)}° (${(p.ra / 15).toFixed(2)}h)</td>
        <td>${p.dec >= 0 ? '+' : ''}${p.dec.toFixed(2)}°</td>
        <td style="color:#E5C384;">${formatLonLat(p.mcLon, 'E', 'W')}</td>
        <td style="color:rgba(250,248,245,0.65);">${formatLonLat(p.icLon, 'E', 'W')}</td>
      </tr>`;
    });

    return `<table class="acg-ephemeris-table">
      <thead>
        <tr>
          <th>Planeta</th>
          <th>Długość Ekliptyczna (λ)</th>
          <th>Rektascensja (α)</th>
          <th>Deklinacja (δ)</th>
          <th>Południk Zenitu (Linia MC)</th>
          <th>Południk Nadiru (Linia IC)</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>` + renderBundlesCallout(chart);
  }

  function renderBundlesCallout(chart) {
    const data = window.ACG_DATA;
    const keys = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'].filter(k => chart.planets[k]);
    const bundles = [];
    for (let i = 0; i < keys.length; i++) {
      for (let j = i + 1; j < keys.length; j++) {
        const p1 = chart.planets[keys[i]];
        const p2 = chart.planets[keys[j]];
        const m1 = data.PLANET_META[keys[i]];
        const m2 = data.PLANET_META[keys[j]];
        const diffMC = Math.abs(norm180(p1.mcLon - p2.mcLon));
        const diffOpp = Math.abs(norm180(p1.mcLon - p2.icLon));
        if (diffMC <= 5.5) {
          bundles.push(`<strong>${svgPlanet(keys[i], 13, m1.color)} ${m1.name} MC</strong> oraz <strong>${svgPlanet(keys[j], 13, m2.color)} ${m2.name} MC</strong> (koniunkcja południkowa Δ = ${diffMC.toFixed(1)}° w okolicach południka ${formatLonLat(p1.mcLon, 'E', 'W')})`);
        } else if (diffOpp <= 5.5) {
          bundles.push(`<strong>${svgPlanet(keys[i], 13, m1.color)} ${m1.name} MC</strong> oraz <strong>${svgPlanet(keys[j], 13, m2.color)} ${m2.name} IC</strong> (opozycja 180° na osi zenit–nadir, Δ = ${diffOpp.toFixed(1)}° w okolicach południka ${formatLonLat(p1.mcLon, 'E', 'W')})`);
        }
      }
    }
    if (!bundles.length) return '';
    return `<div style="margin-top:0.95rem; padding:0.9rem 1.15rem; background:rgba(201,169,110,0.07); border:1px solid rgba(201,169,110,0.26); border-radius:0.85rem; font-size:0.83rem; line-height:1.65; color:rgba(250,248,245,0.86);">
      <strong style="color:#E5C384;">✦ Dlaczego niektóre Twoje linie biegną blisko siebie przez te same kraje? (Wiązki Aspektów Urodzeniowych):</strong><br>
      W momencie Twoich narodzin wybrane planety tworzyły na niebie ścisłą koniunkcję lub opozycję (180°). W astronomii sferycznej oznacza to, że ich południki górowania (MC) i dołowania (IC) nakładają się na ten sam korytarz geograficzny: ${bundles.join(' • ')}. Nasz algorytm automatycznie oddziela w rankingach czyste linie dobroczynne (Wenus, Jowisz) od korytarzy obciążonych Saturnem lub Plutonem.
    </div>`;
  }

  function renderCityCardHtml(sc, lineObj, categoryLabel, accentColor) {
    const data = window.ACG_DATA;
    const pMeta = data.PLANET_META[lineObj.planet];
    const axName = data.AXIS_NAMES[lineObj.axis];
    const interp = (data.LINE_INTERPRETATIONS[lineObj.planet] && data.LINE_INTERPRETATIONS[lineObj.planet][lineObj.axis]) || '';
    const ascSign = data.ZODIAC_SIGNS[sc.ascSignIdx];
    const mcSign = data.ZODIAC_SIGNS[sc.mcSignIdx];

    return `
      <div class="acg-kicker" style="color:${accentColor};">${categoryLabel}</div>
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; margin-bottom:0.65rem;">
        <div>
          <h3 class="acg-h3" style="margin-bottom:0.2rem; font-size:1.35rem;">${sc.city.name}</h3>
          <div style="font-size:0.8rem; color:rgba(250,248,245,0.62);">${sc.city.country} • ${formatLonLat(sc.city.lat, 'N', 'S')}, ${formatLonLat(sc.city.lon, 'E', 'W')}</div>
        </div>
        <span style="background:rgba(201,169,110,0.12); border:1px solid ${pMeta.color}; color:${pMeta.color}; font-family:'JetBrains Mono',monospace; font-size:11px; padding:0.3rem 0.65rem; border-radius:99px; white-space:nowrap;">
          ${svgPlanet(lineObj.planet, 13, pMeta.color)} ${pMeta.name} ${lineObj.axis} (${lineObj.distKm} km)
        </span>
      </div>
      <p style="font-size:0.82rem; color:#E5C384; font-style:italic; margin-bottom:0.65rem;">„${sc.city.vibe}”</p>
      <p style="font-size:0.88rem; line-height:1.65; color:rgba(250,248,245,0.86); margin-bottom:0.85rem;">${interp}</p>
      <div style="padding-top:0.7rem; border-top:1px solid rgba(255,255,255,0.08); font-family:'JetBrains Mono',monospace; font-size:10.5px; color:rgba(250,248,245,0.68); display:flex; flex-wrap:wrap; gap:0.75rem;">
        <span>Relokacyjny ASC: <strong style="color:#FAF8F5;">${ascSign}</strong></span>
        <span>Relokacyjne MC: <strong style="color:#FAF8F5;">${mcSign}</strong></span>
        <span>Oś: <strong style="color:#FAF8F5;">${axName}</strong></span>
      </div>
    `;
  }

  function renderDossierRowHtml(sc, lineObj, rankIdx) {
    const data = window.ACG_DATA;
    const pMeta = data.PLANET_META[lineObj.planet];
    const interp = (data.LINE_INTERPRETATIONS[lineObj.planet] && data.LINE_INTERPRETATIONS[lineObj.planet][lineObj.axis]) || '';
    const ascSign = data.ZODIAC_SIGNS[sc.ascSignIdx];

    return `
      <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(201,169,110,0.2); border-radius:1rem; padding:1.1rem 1.25rem; margin-bottom:0.9rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.4rem;">
          <div style="font-family:'Playfair Display',Georgia,serif; font-size:1.12rem; color:#FAF8F5; font-weight:600;">
            #${rankIdx + 1} ${sc.city.name} <span style="font-size:0.82rem; font-family:'Inter',sans-serif; color:rgba(250,248,245,0.55); font-weight:400;">(${sc.city.country})</span>
          </div>
          <span style="font-family:'JetBrains Mono',monospace; font-size:10.5px; color:${pMeta.color}; border:1px solid ${pMeta.color}; padding:0.2rem 0.55rem; border-radius:99px;">
            ${svgPlanet(lineObj.planet, 12, pMeta.color)} ${pMeta.name} ${lineObj.axis} • ${lineObj.distKm} km
          </span>
        </div>
        <p style="font-size:0.84rem; line-height:1.6; color:rgba(250,248,245,0.82); margin-bottom:0.45rem;">${interp}</p>
        <div style="font-family:'JetBrains Mono',monospace; font-size:10px; color:rgba(201,169,110,0.88);">
          ✦ Horoskop Relokacyjny w tym mieście: Ascendent przesuwa się w znak <strong>${ascSign}</strong> • Klimat: ${sc.city.vibe}
        </div>
      </div>
    `;
  }

  function renderCityTesterOutput(sc) {
    const data = window.ACG_DATA;
    const p1 = data.PLANET_META[sc.closest.planet];
    const p2 = data.PLANET_META[sc.secondClosest.planet];
    const i1 = (data.LINE_INTERPRETATIONS[sc.closest.planet] && data.LINE_INTERPRETATIONS[sc.closest.planet][sc.closest.axis]) || '';
    const i2 = (data.LINE_INTERPRETATIONS[sc.secondClosest.planet] && data.LINE_INTERPRETATIONS[sc.secondClosest.planet][sc.secondClosest.axis]) || '';
    const ascSign = data.ZODIAC_SIGNS[sc.ascSignIdx];
    const mcSign = data.ZODIAC_SIGNS[sc.mcSignIdx];

    let intensityBadge = 'Wpływ Subtelny (Tło Relokacyjne)';
    let intensityColor = '#94A3B8';
    if (sc.closest.distKm <= 250) {
      intensityBadge = '<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M18.2 4.5L9 16.5h6.5l-2 11L23 14.5h-6.5l1.7-10Z" stroke-width="1.65" fill="currentColor" fill-opacity="0.14"/></svg>Ścisła Strefa Mocy (Zenit / Koniunkcja z Osią)';
      intensityColor = '#34D399';
    } else if (sc.closest.distKm <= 600) {
      intensityBadge = '✦ Silne Pole Magnetyczne Linii';
      intensityColor = '#E5C384';
    }

    return `
      <div class="acg-grid-2" style="margin-bottom:0;">
        <div style="background:rgba(255,255,255,0.025); border:1px solid rgba(201,169,110,0.22); border-radius:1rem; padding:1.25rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
            <span class="acg-kicker" style="margin:0; color:${p1.color};">Główna Linia: ${svgPlanet(sc.closest.planet, 13, p1.color)} ${p1.name} na osi ${sc.closest.axis} (${sc.closest.distKm} km)</span>
            <span style="font-family:'JetBrains Mono',monospace; font-size:10px; color:${intensityColor}; border:1px solid ${intensityColor}; padding:0.18rem 0.55rem; border-radius:99px;">${intensityBadge}</span>
          </div>
          <h4 style="font-family:'Playfair Display',Georgia,serif; font-size:1.3rem; color:#FAF8F5; margin-bottom:0.35rem;">${sc.city.name} (${sc.city.country})</h4>
          <div style="font-family:'JetBrains Mono',monospace; font-size:10.5px; color:rgba(201,169,110,0.82); margin-bottom:0.55rem;">
            Współrzędne: ${formatLonLat(sc.city.lat, 'N', 'S')}, ${formatLonLat(sc.city.lon, 'E', 'W')} • Lokalny Czas Gwiazdowy LST: ${sc.lst.toFixed(1)}°
          </div>
          <p style="font-size:0.88rem; line-height:1.65; color:rgba(250,248,245,0.86); margin-bottom:0.85rem;">${i1}</p>
          <div style="font-size:0.82rem; color:rgba(250,248,245,0.72); border-top:1px solid rgba(255,255,255,0.08); padding-top:0.65rem;">
            <strong>Drugi wektor w tym regionie:</strong> ${svgPlanet(sc.secondClosest.planet, 13, p2.color)} ${p2.name} ${sc.secondClosest.axis} (odległość ortodromiczna: ${sc.secondClosest.distKm} km) — ${i2}
          </div>
        </div>
        <div style="background:rgba(255,255,255,0.025); border:1px solid rgba(201,169,110,0.22); border-radius:1rem; padding:1.25rem; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div class="acg-kicker">Twój Horoskop Relokacyjny po Lądowaniu</div>
            <h4 style="font-family:'Playfair Display',Georgia,serif; font-size:1.2rem; color:#FAF8F5; margin-bottom:0.6rem;">Nowy Ascendent: ${ascSign} • Nowe MC: ${mcSign}</h4>
            <p style="font-size:0.86rem; line-height:1.65; color:rgba(250,248,245,0.82); margin-bottom:0.9rem;">
              Po przyjeździe do miasta <strong>${sc.city.name}</strong> Twoja lokalna oś horyzontu przesuwa się w znak <strong>${ascSign}</strong>, a szczyt 10. domu (Kariera i Status) trafia w znak <strong>${mcSign}</strong>. Główna planeta tego miejsca (${p1.name}) operuje w Twoim <strong>${sc.relocHouse}. domu relokacyjnym</strong>.
            </p>
          </div>
          <div style="background:rgba(201,169,110,0.08); border:1px solid rgba(201,169,110,0.24); border-radius:0.85rem; padding:0.85rem 1rem; font-size:0.82rem; color:#E5C384;">
            ✦ <strong>Charakter miejsca:</strong> ${sc.city.vibe}
          </div>
        </div>
      </div>
    `;
  }

  function createCityAutocomplete(inputEl, dropdownEl, pool, onSelect, options) {
    if (!inputEl || !dropdownEl) return;
    const enableRemote = Boolean(options && options.enableRemote);
    const norm = window.ACG_CITIES_DB ? window.ACG_CITIES_DB.normalize : (s => (s || '').toLowerCase());
    const esc = (s) => String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    let currentMatches = [];
    let activeIdx = -1;
    let remoteSeq = 0;

    function bindItems() {
      dropdownEl.querySelectorAll('.acg-autocomplete-item').forEach(item => {
        item.addEventListener('mousedown', (e) => {
          e.preventDefault();
          const chosen = currentMatches[Number(item.getAttribute('data-idx'))];
          if (chosen) selectItem(chosen);
        });
      });
      const remoteBtn = dropdownEl.querySelector('[data-remote-search-btn]');
      if (remoteBtn) {
        remoteBtn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          fetchRemoteCities(inputEl.value.trim());
        });
      }
    }

    async function fetchRemoteCities(rawQuery) {
      const q = String(rawQuery || '').trim();
      if (q.length < 2) return;
      const seq = ++remoteSeq;
      const remoteBtn = dropdownEl.querySelector('[data-remote-search-btn]');
      if (remoteBtn) remoteBtn.textContent = 'Szukam w globalnej bazie...';
      try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=pl&format=json`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const json = await res.json();
        if (seq !== remoteSeq) return;
        const results = Array.isArray(json.results) ? json.results : [];
        if (!results.length) {
          dropdownEl.innerHTML = `<div class="acg-autocomplete-empty">Nie znaleziono miasta „${esc(q)}” ani lokalnie, ani w globalnej bazie miast.</div>`;
          dropdownEl.classList.add('is-open');
          return;
        }
        const mapped = results.map(r => {
          const region = r.admin1 ? `, ${r.admin1}` : '';
          const countryName = r.country || r.country_code || 'Świat';
          return {
            name: String(r.name || q),
            country: `${countryName}${region}`,
            shortCountry: String(r.country_code || countryName),
            lat: Number(r.latitude),
            lon: Number(r.longitude),
            tz: String(r.timezone || 'UTC'),
            isRemote: true
          };
        }).filter(c => Number.isFinite(c.lat) && Number.isFinite(c.lon));
        currentMatches = mapped;
        activeIdx = mapped.length ? 0 : -1;
        dropdownEl.innerHTML = `<div class="acg-autocomplete-empty" style="padding:0.4rem 0.85rem;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.08em;color:#C9A96E;border-bottom:1px solid rgba(201,169,110,0.18);">Wyniki z globalnej bazy miast</div>` +
          mapped.map((c, idx) => `
            <div class="acg-autocomplete-item ${idx === 0 ? 'is-active' : ''}" data-idx="${idx}" role="option">
              <div>
                <span class="acg-autocomplete-name">${esc(c.name)}</span>
                <span class="acg-autocomplete-country">(${esc(c.country)})</span>
              </div>
              <span class="acg-autocomplete-coords">${formatLonLat(c.lat, 'N', 'S')}, ${formatLonLat(c.lon, 'E', 'W')}</span>
            </div>
          `).join('');
        dropdownEl.classList.add('is-open');
        bindItems();
      } catch (_err) {
        if (seq !== remoteSeq) return;
        dropdownEl.innerHTML = `<div class="acg-autocomplete-empty">Nie udało się połączyć z globalną wyszukiwarką miast dla „${esc(q)}”.</div>`;
        dropdownEl.classList.add('is-open');
      }
    }

    function renderList(query) {
      const raw = String(query || '').trim();
      const q = norm(raw);
      if (!q) {
        currentMatches = pool.slice(0, 45);
      } else {
        const starts = [];
        const contains = [];
        pool.forEach(c => {
          const nName = norm(c.name);
          const nCountry = norm(c.country);
          if (nName.startsWith(q)) starts.push(c);
          else if (nName.includes(q) || nCountry.includes(q)) contains.push(c);
        });
        currentMatches = starts.concat(contains).slice(0, 50);
      }

      activeIdx = currentMatches.length ? 0 : -1;
      const remoteFooter = (enableRemote && raw.length >= 2)
        ? `<div data-remote-search-btn="1" style="padding:0.62rem 0.85rem;border-top:1px solid rgba(201,169,110,0.22);background:rgba(201,169,110,0.08);color:#E5C384;font-size:0.78rem;font-weight:600;cursor:pointer;text-align:center;">⌕ Szukaj „${esc(raw)}” w globalnej bazie miast (spoza mapy)</div>`
        : '';

      if (!currentMatches.length) {
        dropdownEl.innerHTML = `<div class="acg-autocomplete-empty">Nie znaleziono miasta „${esc(raw)}” na mapie.</div>${remoteFooter}`;
        dropdownEl.classList.add('is-open');
        bindItems();
        return;
      }

      dropdownEl.innerHTML = currentMatches.map((c, idx) => `
        <div class="acg-autocomplete-item ${idx === 0 ? 'is-active' : ''}" data-idx="${idx}" role="option">
          <div>
            <span class="acg-autocomplete-name">${esc(c.name)}</span>
            <span class="acg-autocomplete-country">(${esc(c.country)})</span>
          </div>
          <span class="acg-autocomplete-coords">${formatLonLat(c.lat, 'N', 'S')}, ${formatLonLat(c.lon, 'E', 'W')}</span>
        </div>
      `).join('') + remoteFooter;
      dropdownEl.classList.add('is-open');
      bindItems();
    }

    function selectItem(city) {
      inputEl.value = `${city.name} (${city.shortCountry || city.country})`;
      dropdownEl.classList.remove('is-open');
      if (onSelect) onSelect(city);
    }

    inputEl.addEventListener('focus', () => {
      inputEl.select();
      renderList('');
    });

    inputEl.addEventListener('input', () => {
      renderList(inputEl.value);
    });

    inputEl.addEventListener('keydown', (e) => {
      if (!dropdownEl.classList.contains('is-open')) return;
      const items = dropdownEl.querySelectorAll('.acg-autocomplete-item');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIdx = Math.min(currentMatches.length - 1, activeIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIdx = Math.max(0, activeIdx - 1);
      } else if (e.key === 'Enter' && activeIdx >= 0 && currentMatches[activeIdx]) {
        e.preventDefault();
        selectItem(currentMatches[activeIdx]);
        return;
      } else if (e.key === 'Escape') {
        dropdownEl.classList.remove('is-open');
        return;
      }
      items.forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
      if (items[activeIdx]) items[activeIdx].scrollIntoView({ block: 'nearest' });
    });

    document.addEventListener('mousedown', (e) => {
      if (!inputEl.contains(e.target) && !dropdownEl.contains(e.target)) {
        dropdownEl.classList.remove('is-open');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const db = window.ACG_CITIES_DB;
    const data = window.ACG_DATA;
    const allBirthPool = db ? db.allCities : data.BIRTH_CITIES;
    const allRelocPool = db ? db.worldCities.concat(db.plCities) : data.WORLD_CITIES;

    let selectedBirthCity = allBirthPool[0];
    let selectedTesterCity = allRelocPool[0];
    let currentChart = null;
    let currentScored = [];
    let currentPinCities = [];
    let currentFilter = 'all';
    let currentRegion = 'world';
    let mapZoomState = { zoom: 1, lon: 0, lat: 3 };
    let isDraggingMap = false;
    let dragStart = null;
    let dragMoved = false;
    let customMapPoint = null;
    let mapRafId = null;

    function resetZoomForRegion() {
      const base = VIEWPORTS[currentRegion] || VIEWPORTS.world;
      mapZoomState = {
        zoom: 1,
        lon: (base.lonMin + base.lonMax) / 2,
        lat: (base.latMin + base.latMax) / 2
      };
      updateZoomLabel();
    }

    function updateZoomLabel() {
      const el = document.getElementById('acgZoomLevel');
      if (el) el.textContent = `${mapZoomState.zoom.toFixed(1)}×`;
    }

    function applyZoom(factor, focusLon, focusLat) {
      const base = VIEWPORTS[currentRegion] || VIEWPORTS.world;
      const oldZ = mapZoomState.zoom;
      const newZ = Math.max(1, Math.min(8, oldZ * factor));
      if (newZ <= 1.01) {
        resetZoomForRegion();
      } else {
        const curVp = buildZoomedViewport(currentRegion, mapZoomState);
        const fLon = isFinite(focusLon) ? focusLon : (curVp.lonMin + curVp.lonMax) / 2;
        const fLat = isFinite(focusLat) ? focusLat : (curVp.latMin + curVp.latMax) / 2;
        const lonSpan = (base.lonMax - base.lonMin) / newZ;
        const latSpan = (base.latMax - base.latMin) / newZ;
        const relX = (fLon - curVp.lonMin) / (curVp.lonMax - curVp.lonMin);
        const relY = (curVp.latMax - fLat) / (curVp.latMax - curVp.latMin);
        mapZoomState = {
          zoom: newZ,
          lon: fLon - (relX - 0.5) * lonSpan,
          lat: fLat + (relY - 0.5) * latSpan
        };
        updateZoomLabel();
      }
      scheduleMapRefresh();
    }

    function scheduleMapRefresh() {
      if (mapRafId) return;
      mapRafId = requestAnimationFrame(() => {
        mapRafId = null;
        refreshMap();
      });
    }
    const ALL_PLANET_KEYS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    const FILTER_SETS = {
      all: ALL_PLANET_KEYS,
      love: ['venus', 'moon', 'sun', 'neptune'],
      wealth: ['jupiter', 'sun', 'mercury', 'venus'],
      shadow: ['saturn', 'pluto', 'mars', 'uranus']
    };
    let activePlanets = new Set(ALL_PLANET_KEYS);

    const FREE_PLANET_KEYS = new Set(ALL_PLANET_KEYS);
    function renderPlanetToggles() {
      const mount = document.getElementById('acgPlanetToggles');
      if (!mount) return;
      mount.innerHTML = ALL_PLANET_KEYS.map(pk => {
        const m = data.PLANET_META[pk];
        if (!m) return '';
        const on = activePlanets.has(pk);
        return `<button type="button" class="acg-pill-btn ${on ? 'active' : ''}" data-planet-toggle="${pk}" style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.32rem 0.7rem;font-size:0.74rem;border-color:${on ? m.color : 'rgba(255,255,255,0.12)'};color:${on ? m.color : 'rgba(250,248,245,0.42)'};background:${on ? m.color + '18' : 'transparent'};">${svgPlanet(pk, 13, on ? m.color : 'rgba(250,248,245,0.42)')}<span>${m.name}</span></button>`;
      }).join('');
      mount.querySelectorAll('[data-planet-toggle]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pk = btn.getAttribute('data-planet-toggle');
          if (activePlanets.has(pk) && activePlanets.size > 1) activePlanets.delete(pk);
          else activePlanets.add(pk);
          renderPlanetToggles();
          refreshMap();
        });
      });
    }

    const birthInput = document.getElementById('acgCityInput');
    const birthDropdown = document.getElementById('acgCityDropdown');
    createCityAutocomplete(birthInput, birthDropdown, allBirthPool, (city) => {
      selectedBirthCity = city;
    }, { enableRemote: true });

    const testerInput = document.getElementById('cityTesterInput');
    const testerDropdown = document.getElementById('cityTesterDropdown');
    function selectRelocationCity(city, scrollToReloc) {
      if (!city) return;
      selectedTesterCity = city;
      if (testerInput) testerInput.value = `${city.name} (${city.shortCountry || city.country})`;
      if (currentChart) {
        const sc = scoreCityForChart(city, currentChart);
        const outEl = document.getElementById('cityTesterOutput');
        if (outEl) outEl.innerHTML = renderCityTesterOutput(sc);
        if (window.ACG_RELOCATION) window.ACG_RELOCATION.renderComparison(currentChart, selectedBirthCity, city, computeAscendantAndMC);
        const insp = document.getElementById('acgMapInspector');
        if (insp) {
          const safeCity = String(city.name || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
          const safeCountry = String(city.shortCountry || city.country || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
          insp.innerHTML = `✦ Wygenerowano horoskop relokacyjny dla: <strong style="color:#E5C384;">${safeCity} (${safeCountry})</strong> &bull; przewiń poniżej do widoku Ad Astra v3.0`;
        }
        if (scrollToReloc) {
          const target = document.getElementById('acgRelocationMount') || document.getElementById('cityTesterOutput');
          if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        }
      }
    }
    window.ACG_ON_GLOBE_CITY_CLICK = (city) => selectRelocationCity(city, true);

    createCityAutocomplete(testerInput, testerDropdown, allRelocPool, (city) => {
      selectRelocationCity(city, false);
    }, { enableRemote: true });

    function renderFilterDefinitionBox(chart, filterKey, activeHover) {
      const defBox = document.getElementById('acgFilterDefinitionBox');
      if (!defBox || !chart) return;

      const FILTER_DEFS = {
        all: {
          badge: '✦ KOMPLETNA SIATKA ASTROKARTOGRAFICZNA • 4 OSIE KĄTOWE',
          color: '#E5C384',
          title: 'O co chodzi w tym widoku? Wszystkie Twoje Główne Osie Mocy na Ziemi',
          desc: 'Widzisz rzut swojego nieba urodzeniowego na kulę ziemską. Każda linia łączy miejsca na Ziemi, w których w ułamku sekundy Twoich narodzin dana planeta znajdowała się dokładnie na jednej z 4 osi kardynalnych: górowała w zenicie nad głową (MC), dołowała pod stopami (IC), wschodziła na wschodnim horyzoncie (AC) lub zachodziła na zachodzie (DC).',
          planets: ['venus', 'jupiter', 'sun', 'moon', 'mercury', 'saturn', 'pluto']
        },
        love: {
          badge: '♀ FILTR RELACYJNY • WENUS, KSIĘŻYC I SŁOŃCE',
          color: '#F472B6',
          title: 'O co chodzi w Liniach Miłości i Domu? (Wenus / Księżyc / Słońce)',
          desc: 'Ten widok izoluje planety odpowiadające za uczucia, magnetyzm cielesny, małżeństwo oraz poczucie bezpieczeństwa. Najważniejsza dla miłości jest linia przerywana DC (Descendent – 7. dom partnerstwa: gdzie najłatwiej spotkać miłość życia i gdzie lecieć w podróż poślubną), linia ciągła AC (Ascendent – 1. dom: gdzie budzi się Twój osobisty urok) oraz linia IC (4. dom: gdzie najłatwiej stworzyć spokojny dom).',
          planets: ['venus', 'moon', 'sun']
        },
        wealth: {
          badge: `${svgPlanet('jupiter', 13, '#34D399')} FILTR EKSPANSJI • JOWISZ, SŁOŃCE, MERKURY I WENUS`,
          color: '#34D399',
          title: 'O co chodzi w Liniach Pieniędzy i Kariery? (Jowisz / Słońce / Merkury)',
          desc: 'Ten widok pokazuje wektory sukcesu finansowego, awansu, handlu i autorytetu. Kluczowa jest tu pionowa linia ciągła MC (Medium Coeli – szczyt 10. domu kariery i statusu społecznego), na której planeta stoi w samym zenicie, otwierając drzwi do dużych pieniędzy, inwestorów i rozpoznawalności, oraz łukowata linia AC (1. dom rozmachu i inicjatywy).',
          planets: ['jupiter', 'sun', 'mercury', 'venus']
        },
        shadow: {
          badge: '<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>FILTR STREF CIENIA • SATURN, PLUTON I MARS',
          color: '#FB7185',
          title: 'O co chodzi w Strefach Cienia i Ciężaru? (Saturn / Pluton / Mars)',
          desc: 'Ten widok ujawnia miejsca, w których w chwili Twoich narodzin na osiach kątowych (MC, IC, AC, DC) stały planety tarcia, dyscypliny i gwałtownej transformacji. Na linii Saturna (♄) życie zdejmuje różowe okulary: pojawia się ciężka praca, opóźnienia, chłód emocjonalny i surowe egzaminy dojrzałości. Na linii Plutona (♇) dochodzi do głębokich kryzysów, obsesji i palenia starych mostów, a linia Marsa (♂) przynosi adrenalinę, pośpiech i spory.',
          planets: ['saturn', 'pluto', 'mars']
        }
      };

      const cfg = FILTER_DEFS[filterKey] || FILTER_DEFS.all;
      const pillsHtml = cfg.planets.map(pk => {
        const p = chart.planets[pk];
        const m = data.PLANET_META[pk];
        if (!p || !m) return '';
        const sIdx = Math.floor(p.lon / 30);
        const sDeg = Math.floor(p.lon % 30);
        return `<span style="display:inline-flex; align-items:center; gap:0.35rem; background:rgba(255,255,255,0.04); border:1px solid ${m.color}55; border-radius:99px; padding:0.22rem 0.65rem; font-family:'JetBrains Mono',monospace; font-size:10.5px; color:#FAF8F5;">
          <strong style="color:${m.color};">${svgPlanet(pk, 13, m.color)} ${m.name}</strong> (${sDeg}° ${data.ZODIAC_SIGNS[sIdx]}) • Zenit MC: <strong style="color:#E5C384;">${formatLonLat(p.mcLon, 'E', 'W')}</strong> • Dekl. δ: ${p.dec >= 0 ? '+' : ''}${p.dec.toFixed(1)}°
        </span>`;
      }).join('');

      let hoverFormulaHtml = '';
      if (activeHover && chart.planets[activeHover.planet]) {
        const hp = chart.planets[activeHover.planet];
        const hm = data.PLANET_META[activeHover.planet];
        const ax = activeHover.axis;
        const isMeridian = (ax === 'MC' || ax === 'IC');
        const lonVal = ax === 'MC' ? hp.mcLon : hp.icLon;
        hoverFormulaHtml = `<div style="margin-top:0.75rem; padding:0.65rem 0.9rem; background:rgba(201,169,110,0.11); border-left:3px solid ${hm.color}; border-radius:0.5rem; font-size:0.81rem; color:#FAF8F5;">
          <strong style="color:${hm.color};"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><circle cx="14" cy="13.8" r="7.5" stroke-width="1.65"/><circle cx="14" cy="13.8" r="5.2" stroke-width="0.75" opacity="0.45"/><path d="M19.3 19.1l6.8 6.8" stroke-width="1.85"/><path d="M10.8 11.2a4 4 0 0 1 4-1.2" stroke-width="0.85" opacity="0.75"/></svg>Aktywna linia pod kursorem — ${svgPlanet(activeHover.planet, 13, hm.color)} ${hm.name} ${ax} (${data.AXIS_NAMES[ax]}):</strong>
          ${isMeridian
            ? `Jest to <strong>pionowy południk geograficzny ${formatLonLat(lonVal, 'E', 'W')}</strong>. Wyznaczono go z równania <code>λ_${ax} = α − GAST${ax === 'IC' ? ' + 180°' : ''}</code>, gdzie Rektascensja ${hm.name} wynosi <strong>α = ${hp.ra.toFixed(2)}°</strong>, a Czas Gwiazdowy Greenwich <strong>GAST = ${chart.gast.toFixed(2)}°</strong>.`
            : `Jest to <strong>łukowata krzywa horyzontu (${ax === 'AC' ? 'wschodu' : 'zachodu'})</strong>. Wyznaczono ją dla każdej szerokości geograficznej φ z równania półłuku dziennego <code>cos H₀ = −tan(φ) · tan(${hp.dec.toFixed(2)}°)</code> wokół południka ${formatLonLat(hp.mcLon, 'E', 'W')}.`}
        </div>`;
      }

      defBox.innerHTML = `
        <div class="acg-grid-2" style="margin-bottom:0.65rem; gap:1.1rem;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:10px; letter-spacing:0.14em; text-transform:uppercase; color:${cfg.color}; margin-bottom:0.3rem;">${cfg.badge}</div>
            <h4 style="font-family:'Playfair Display',Georgia,serif; font-size:1.18rem; color:#FAF8F5; margin:0 0 0.45rem 0;">${cfg.title}</h4>
            <p style="font-size:0.83rem; line-height:1.62; color:rgba(250,248,245,0.82); margin:0;">${cfg.desc}</p>
          </div>
          <div style="background:rgba(255,255,255,0.025); border:1px solid rgba(201,169,110,0.2); border-radius:0.85rem; padding:0.85rem 1rem;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:10px; letter-spacing:0.14em; text-transform:uppercase; color:#C9A96E; margin-bottom:0.35rem;"><svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><circle cx="16" cy="16" r="4" stroke-width="1.5"/><circle cx="16" cy="16" r="8.2" stroke-width="2.2" stroke-dasharray="2.4 4.05"/><circle cx="16" cy="16" r="10.8" stroke-width="0.7" opacity="0.45"/></svg>Na jakiej podstawie tworzy się taka linia na mapie?</div>
            <div style="font-size:0.8rem; line-height:1.58; color:rgba(250,248,245,0.82);">
              <div style="margin-bottom:0.35rem;">• <strong>Pionowe linie proste (MC ciągła / IC przerywana):</strong> powstają z różnicy <em>Rektascensji planety (α)</em> i <em>Czasu Gwiazdowego Ziemi (GAST)</em> w minucie Twoich narodzin (<code>λ_MC = α − GAST</code>). Wskazują dokładny południk, nad którym planeta stała pionowo w zenicie (MC) lub pod stopami po drugiej stronie globu (IC).</div>
              <div>• <strong>Ukośne fale i łuki (AC ciągła / DC przerywana):</strong> powstają z <em>Deklinacji planety (δ)</em> i kąta nachylenia lokalnego horyzontu (<code>cos H₀ = −tan φ · tan δ</code>). Łączą wszystkie miejsca na Ziemi, w których planeta dokładnie w tej sekundzie wschodziła nad horyzont (AC) lub zachodziła (DC).</div>
            </div>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.45rem; padding-top:0.6rem; border-top:1px solid rgba(255,255,255,0.07);">
          ${pillsHtml}
        </div>
        ${hoverFormulaHtml}
      `;
    }

    function refreshMap() {
      if (!currentChart) return;
      renderFilterDefinitionBox(currentChart, currentFilter, null);
      const mapMount = document.getElementById('acgMapMount');
      const customList = Array.from(activePlanets);
      mapMount.innerHTML = renderWorldMapSVG(currentChart, currentFilter, currentPinCities.length ? currentPinCities : currentScored, currentRegion, isPaidUnlocked() ? customList : customList.filter(k => FREE_PLANET_KEYS.has(k)), mapZoomState, customMapPoint);
      updateZoomLabel();
      if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setChart === 'function') {
        window.ACG_GLOBE3D.setChart(currentChart, activePlanets);
      }

      const inspector = document.getElementById('acgMapInspector');
      mapMount.querySelectorAll('.acg-map-line').forEach(el => {
        el.addEventListener('mouseenter', () => {
          const pk = el.getAttribute('data-planet');
          const ax = el.getAttribute('data-axis');
          const pm = data.PLANET_META[pk];
          const txt = data.LINE_INTERPRETATIONS[pk]?.[ax] || '';
          renderFilterDefinitionBox(currentChart, currentFilter, { planet: pk, axis: ax });
          if (inspector && pm) {
            inspector.innerHTML = `<strong style="color:${pm.color};">${svgPlanet(pk, 14, pm.color)} Linia ${pm.name} na osi ${ax} (${data.AXIS_NAMES[ax]}):</strong> ${txt}`;
          }
        });
      });

      const findPin = (name) => currentScored.find(s => s.city.name === name) || currentPinCities.find(s => s.city.name === name);
      mapMount.querySelectorAll('.acg-city-pin').forEach(el => {
        el.addEventListener('mouseenter', (e) => {
          const found = findPin(el.getAttribute('data-city'));
          if (found) showCityTooltip(found.city, e.clientX, e.clientY);
        });
        el.addEventListener('mousemove', (e) => {
          const found = findPin(el.getAttribute('data-city'));
          if (found) showCityTooltip(found.city, e.clientX, e.clientY);
        });
        el.addEventListener('mouseleave', hideCityTooltip);
        el.addEventListener('click', () => {
          const cName = el.getAttribute('data-city');
          const found = findPin(cName);
          if (found) {
            selectedTesterCity = found.city;
            customMapPoint = { lat: found.city.lat, lon: found.city.lon };
            if (testerInput) testerInput.value = `${found.city.name} (${found.city.shortCountry || found.city.country})`;
            document.getElementById('cityTesterOutput').innerHTML = renderCityTesterOutput(found);
            if (window.ACG_RELOCATION) window.ACG_RELOCATION.renderComparison(currentChart, selectedBirthCity, found.city, computeAscendantAndMC);
            refreshMap();
            if (inspector) {
              const pm = data.PLANET_META[found.closest.planet];
              inspector.innerHTML = `<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 26.8S23 19.5 23 13a7 7 0 1 0-14 0c0 6.5 7 13.8 7 13.8Z" stroke-width="1.6"/><circle cx="16" cy="13" r="2.2" stroke="none" fill="currentColor" opacity="0.85"/></svg><strong>${cName} (${found.city.country}):</strong> Najbliższa linia: <span style="color:${pm.color}; font-weight:600;">${svgPlanet(found.closest.planet, 13, pm.color)} ${pm.name} ${found.closest.axis}</span> (${found.closest.distKm} km) • ASC: <strong>${data.ZODIAC_SIGNS[found.ascSignIdx]}</strong> • <span style="color:#E5C384;">Kliknij dwukrotnie, aby przejść do karty wyniku →</span>`;
            }
          }
        });
        el.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          const target = document.getElementById('acgRelocationMount') || document.getElementById('cityTesterOutput');
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    function pickDiverseTop5(list, propKey, usedCityNames) {
      const sorted = [...list].sort((a, b) => (b[propKey]?.score || 0) - (a[propKey]?.score || 0));
      const picked = [];
      const lineCounts = {};
      const countryCounts = {};

      for (const item of sorted) {
        if (picked.length >= 5) break;
        const cName = item.city.name;
        if (usedCityNames.has(cName)) continue;
        const lineObj = item[propKey];
        if (!lineObj) continue;
        const lineKey = `${lineObj.planet}_${lineObj.axis}`;
        const countryKey = item.city.shortCountry || item.city.country;

        if ((lineCounts[lineKey] || 0) >= 2) continue;
        if ((countryCounts[countryKey] || 0) >= 1) continue;

        picked.push(item);
        usedCityNames.add(cName);
        lineCounts[lineKey] = (lineCounts[lineKey] || 0) + 1;
        countryCounts[countryKey] = (countryCounts[countryKey] || 0) + 1;
      }
      return picked;
    }

    let lastRankedDossier = null;

    function renderCuriosityCardHtml(sc, lineObj, categoryLabel, accentColor, teaserLine) {
      const m = window.ACG_DATA.PLANET_META[lineObj.planet] || { name: lineObj.planet, color: accentColor };
      const dist = Math.round(lineObj.distKm);
      const lockSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
      return `<div style="display:flex;flex-direction:column;flex:1;height:100%;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.85rem;flex-wrap:wrap;">
          <div style="font-family:'Playfair Display',Georgia,serif;font-size:1.3rem;color:rgba(250,248,245,0.42);letter-spacing:0.05em;filter:blur(5.5px);user-select:none;line-height:1.15;" aria-hidden="true">Miasto Ukryte</div>
          <span style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.28rem 0.72rem;border-radius:999px;border:1px solid ${accentColor}55;background:${accentColor}14;color:${accentColor};font-family:'JetBrains Mono',monospace;font-size:0.7rem;font-weight:700;white-space:nowrap;">${svgPlanet(lineObj.planet, 12, accentColor)} ${m.name} ${lineObj.axis} (${dist} km)</span>
        </div>
        <p style="font-size:0.85rem;line-height:1.62;color:rgba(250,248,245,0.82);margin:0 0 1rem;">${teaserLine}</p>
        <div style="margin-top:auto;padding-top:0.8rem;border-top:1px solid rgba(255,255,255,0.06);">
          <div style="font-size:0.74rem;color:rgba(229,195,132,0.85);margin-bottom:0.85rem;line-height:1.4;">Oś: <strong>${window.ACG_DATA.AXIS_NAMES[lineObj.axis] || lineObj.axis}</strong></div>
          <button type="button" class="acg-pill-btn" data-curiosity-unlock="1" style="width:100%;display:inline-flex;align-items:center;justify-content:center;gap:0.45rem;border-color:rgba(201,169,110,0.7);color:#0D0D12;background:linear-gradient(135deg,#E8D399,#C9A96E);font-weight:700;padding:0.65rem 0.9rem;font-size:0.76rem;white-space:nowrap;border-radius:999px;">${lockSvg}<span>Odkryj miasto w Atlasie PRO • 39 PLN</span><span aria-hidden="true">→</span></button>
        </div>
      </div>`;
    }

    function renderTopThreeCards(isUnl) {
      if (!lastRankedDossier) return;
      const { loveRanked, wealthRanked, shadowRanked } = lastRankedDossier;
      const loveEl = document.getElementById('freeLoveCard');
      const wealthEl = document.getElementById('freeWealthCard');
      const shadowEl = document.getElementById('freeShadowCard');
      if (!loveEl || !wealthEl || !shadowEl) return;

      const loveLbl = `${svgPlanet('venus', 13, '#F472B6')} Twoje Miasto Miłości Nr 1`;
      const wealthLbl = `${svgPlanet('jupiter', 13, '#34D399')} Twoja Stolica Pieniędzy Nr 1`;
      const shadowLbl = '<svg width="1.12em" height="1.12em" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.28em 0 0" aria-hidden="true"><path d="M16 5.2L26.8 25.5H5.2L16 5.2Z" stroke-width="1.55"/><line x1="16" y1="12.2" x2="16" y2="19.2" stroke-width="1.35"/><circle cx="16" cy="22.3" r="1.05" stroke="none" fill="currentColor"/></svg>Strefa Ciężaru Nr 1 (Unikaj)';

      if (isUnl) {
        loveEl.innerHTML = renderCityCardHtml(loveRanked[0], loveRanked[0].loveBest, loveLbl, '#F472B6');
        wealthEl.innerHTML = renderCityCardHtml(wealthRanked[0], wealthRanked[0].wealthBest, wealthLbl, '#34D399');
        shadowEl.innerHTML = renderCityCardHtml(shadowRanked[0], shadowRanked[0].shadowBest, shadowLbl, '#FB7185');
        return;
      }

      loveEl.innerHTML = renderCuriosityCardHtml(
        loveRanked[0], loveRanked[0].loveBest, loveLbl, '#F472B6',
        `W odległości zaledwie <strong>${Math.round(loveRanked[0].loveBest.distKm)} km</strong> od Twojej ścisłej linii magnetyzmu i czułości leży jedno konkretne miasto na świecie.`
      );
      wealthEl.innerHTML = renderCuriosityCardHtml(
        wealthRanked[0], wealthRanked[0].wealthBest, wealthLbl, '#34D399',
        `Twoja najsilniejsza linia awansu i pieniędzy przecina to miasto z dokładnością do <strong>${Math.round(wealthRanked[0].wealthBest.distKm)} km</strong>.`
      );
      shadowEl.innerHTML = renderCuriosityCardHtml(
        shadowRanked[0], shadowRanked[0].shadowBest, shadowLbl, '#FB7185',
        `Uwaga: zaledwie <strong>${Math.round(shadowRanked[0].shadowBest.distKm)} km</strong> od ciężkiej osi leży miasto, które potrafi wyczerpać relację i zdrowie.`
      );
      [loveEl, wealthEl, shadowEl].forEach(el => {
        const b = el.querySelector('[data-curiosity-unlock]');
        if (b) b.addEventListener('click', () => {
          const mainUnlock = document.getElementById('acgUnlockBtn');
          if (mainUnlock) mainUnlock.click();
        });
      });
    }

    function renderDossierContent(isUnl) {
      if (!lastRankedDossier) return;
      renderTopThreeCards(isUnl);
      const { loveRanked, wealthRanked, homeRanked, shadowRanked } = lastRankedDossier;
      if (!isUnl) {
        const skel = [1, 2, 3].map(n => '<div style="padding:0.85rem;margin-bottom:0.65rem;border:1px solid rgba(255,255,255,0.08);border-radius:0.85rem;background:rgba(255,255,255,0.02);opacity:0.65;"><strong>Pozycja TOP #' + n + '</strong> • Dane odblokowane po zakupie Atlasu</div>').join('');
        document.getElementById('dossierLoveList').innerHTML = skel;
        document.getElementById('dossierWealthList').innerHTML = skel;
        document.getElementById('dossierHomeList').innerHTML = skel;
        document.getElementById('dossierShadowList').innerHTML = skel;
        document.getElementById('dossierRemoteActivation').innerHTML = '<div style="padding:1rem;border:1px solid rgba(255,255,255,0.08);border-radius:1rem;opacity:0.65;">Protokół zdalnej aktywacji linii Wenus i Jowisza dostępny po odblokowaniu raportu.</div>';
        const exLocked = document.getElementById('dossierExtraModes');
        if (exLocked) exLocked.innerHTML = '<div style="margin-top:1.25rem;padding:1rem;border:1px solid rgba(201,169,110,0.2);border-radius:1rem;opacity:0.65;">Rankingi miast z osi <strong>Węzła Północnego, Chirona, Lilith, Paranów i Local Space</strong> dostępne po odblokowaniu raportu PRO.</div>';
        return;
      }
      document.getElementById('dossierLoveList').innerHTML = loveRanked.slice(0, 5).map((sc, i) => renderDossierRowHtml(sc, sc.loveBest, i)).join('');
      document.getElementById('dossierWealthList').innerHTML = wealthRanked.slice(0, 5).map((sc, i) => renderDossierRowHtml(sc, sc.wealthBest, i)).join('');
      document.getElementById('dossierHomeList').innerHTML = homeRanked.slice(0, 5).map((sc, i) => renderDossierRowHtml(sc, sc.homeBest, i)).join('');
      document.getElementById('dossierShadowList').innerHTML = shadowRanked.slice(0, 5).map((sc, i) => renderDossierRowHtml(sc, sc.shadowBest, i)).join('');

      document.getElementById('dossierRemoteActivation').innerHTML = `
        <div class="acg-grid-2" style="margin-bottom:0;">
          <div style="background:rgba(244,114,182,0.06); border:1px solid rgba(244,114,182,0.28); border-radius:1rem; padding:1.25rem;">
            <div class="acg-kicker" style="color:#F472B6;">Zdalna Aktywacja Linii Wenus (${loveRanked[0].city.name})</div>
            <p style="font-size:0.86rem; line-height:1.65; color:rgba(250,248,245,0.85); margin:0;">
              Twoja najsilniejsza linia magnetyzmu przebiega przez <strong>${loveRanked[0].city.name} (${loveRanked[0].city.country})</strong>. Otocz się estetyką, muzyką, perfumami lub kuchnią tego regionu w swojej sypialni i na randkach — w astrokartografii rezonans kulturowy miejsca uruchamia tę samą oś 7. domu bez pakowania walizek.
            </p>
          </div>
          <div style="background:rgba(52,211,153,0.06); border:1px solid rgba(52,211,153,0.28); border-radius:1rem; padding:1.25rem;">
            <div class="acg-kicker" style="color:#34D399;">Zdalna Aktywacja Linii Jowisza (${wealthRanked[0].city.name})</div>
            <p style="font-size:0.86rem; line-height:1.65; color:rgba(250,248,245,0.85); margin:0;">
              Twój wektor ekspansji finansowej kulminuje w pobliżu miasta <strong>${wealthRanked[0].city.name} (${wealthRanked[0].city.country})</strong>. Szukaj klientów, pracodawców, rynków zbytu lub partnerów biznesowych powiązanych z tym krajem — kontrakty z tego kierunku geograficznego idą najłatwiej.
            </p>
          </div>
        </div>
      `;
      if (window.ACG_DOSSIER_PRO && typeof window.ACG_DOSSIER_PRO.renderProDossier === 'function') {
        window.ACG_DOSSIER_PRO.renderProDossier(currentChart, selectedBirthCity);
      }
    }

    function runCalculation(dateStr, timeStr) {
      currentChart = computeAllPlanets(dateStr, timeStr, selectedBirthCity);
      const worldPool = db ? db.worldCities : data.WORLD_CITIES;
      currentScored = worldPool.map(c => scoreCityForChart(c, currentChart));
      const plScored = (db && db.plCities) ? db.plCities.slice(0, 42).map(c => scoreCityForChart(c, currentChart)) : [];
      currentPinCities = currentScored.concat(plScored);

      const usedCities = new Set();
      // Najpierw wyznaczamy czarną listę Saturna/Plutona, aby żadne miasto ze ścisłej strefy cienia nie trafiło do kategorii pozytywnych
      const shadowRanked = pickDiverseTop5(currentScored, 'shadowBest', usedCities);
      const loveRanked = pickDiverseTop5(currentScored, 'loveBest', usedCities);
      const wealthRanked = pickDiverseTop5(currentScored, 'wealthBest', usedCities);
      const homeRanked = pickDiverseTop5(currentScored, 'homeBest', usedCities);

      refreshMap();
      renderPlanetToggles();

      const ephMount = document.getElementById('acgEphemerisMount');
      if (ephMount) ephMount.innerHTML = renderEphemerisTable(currentChart);

      const startTesterCity = loveRanked[1] ? loveRanked[1].city : selectedTesterCity;
      selectedTesterCity = startTesterCity;
      if (testerInput) testerInput.value = '';
      const testerOutEl = document.getElementById('cityTesterOutput');
      if (testerOutEl) testerOutEl.innerHTML = '';
      if (window.ACG_RELOCATION) window.ACG_RELOCATION.renderComparison(currentChart, selectedBirthCity, startTesterCity, computeAscendantAndMC, { relocEmpty: true });

      lastRankedDossier = { loveRanked, wealthRanked, homeRanked, shadowRanked };
      const wrapEl = document.getElementById('acgPaywallWrap');
      renderDossierContent(Boolean(wrapEl && wrapEl.classList.contains('is-unlocked')));

      const resSec = document.getElementById('acgResultsSection');
      resSec.classList.add('is-visible');
      const wrap3d = document.getElementById('acgGlobe3DWrap');
      if (wrap3d && wrap3d.style.display !== 'none') {
        mountGlobeIfPaid();
      }
      if (!window.__ACG_SUPPRESS_SUBMIT_SCROLL__) {
        resSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.__ACG_SUPPRESS_SUBMIT_SCROLL__ = false;
    }

    document.querySelectorAll('.acg-pill-btn[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.acg-pill-btn[data-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        activePlanets = new Set(FILTER_SETS[currentFilter] || ALL_PLANET_KEYS);
        renderPlanetToggles();
        refreshMap();
      });
    });

    document.querySelectorAll('.acg-pill-btn[data-region]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.acg-pill-btn[data-region]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentRegion = btn.getAttribute('data-region') || 'world';
        resetZoomForRegion();
        refreshMap();
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.focusRegion === 'function') {
          window.ACG_GLOBE3D.focusRegion(currentRegion);
        }
      });
    });

    function isPaidUnlocked() {
      const pw = document.getElementById('acgPaywallWrap');
      return Boolean(pw && pw.classList.contains('is-unlocked'));
    }
    window.ACG_IS_PAID = isPaidUnlocked;

    function syncGlobeLockUI() {
      const paid = isPaidUnlocked();
      const badge = document.getElementById('acgGlobeProBadge');
      const lockOv = document.getElementById('acgGlobeLockOverlay');
      if (badge) {
        badge.textContent = '3D';
        badge.style.color = '#34D399';
        badge.style.borderColor = 'rgba(52,211,153,0.48)';
        badge.style.background = 'rgba(52,211,153,0.14)';
      }
      if (lockOv) lockOv.style.display = 'none';
      document.querySelectorAll('[data-globe-skin]').forEach(btn => {
        const skin = btn.getAttribute('data-globe-skin');
        const label = btn.getAttribute('data-skin-label') || btn.textContent.replace(/\s*🔒.*$/, '').trim();
        btn.setAttribute('data-skin-label', label);
        const locked = !paid && skin !== 'obsidian';
        btn.textContent = locked ? `${label} 🔒` : label;
        btn.style.opacity = locked ? '0.68' : '1';
      });
      const pb = document.getElementById('acgParansToggleBtn');
      const pCats = document.getElementById('acgParansCatPills');
      if (!paid) {
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setParansVisible === 'function') {
          window.ACG_GLOBE3D.setParansVisible(false);
        }
        if (pb) {
          pb.classList.remove('active');
          pb.textContent = 'Parany 🔒';
        }
        if (pCats) pCats.style.display = 'none';
      } else if (pb && !pb.classList.contains('active')) {
        pb.textContent = 'Parany: OFF';
      }
      if (!paid && window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setSkin === 'function') {
        const activeBtn = document.querySelector('[data-globe-skin].active');
        if (activeBtn && activeBtn.getAttribute('data-globe-skin') !== 'obsidian') {
          document.querySelectorAll('[data-globe-skin]').forEach(b => b.classList.toggle('active', b.getAttribute('data-globe-skin') === 'obsidian'));
          window.ACG_GLOBE3D.setSkin('obsidian');
        }
      }
    }

    async function mountGlobeIfPaid() {
      const mount3d = document.getElementById('acgGlobe3DMount');
      if (!mount3d) return;
      try {
        if (!window.ACG_GLOBE3D) {
          await import('/kalkulator-astrokartografii/astrocartography-globe3d.js?v=22');
        }
        if (window.ACG_GLOBE3D) {
          if (typeof window.ACG_GLOBE3D.setOnCityClick === 'function') {
            window.ACG_GLOBE3D.setOnCityClick((city) => selectRelocationCity(city, true));
          }
          window.ACG_GLOBE3D.setChart(currentChart, activePlanets);
          window.ACG_GLOBE3D.init(mount3d);
        }
      } catch (err) {
        console.error('Błąd inicjalizacji Globusu 3D:', err);
      }
    }

    // Przełącznik trybu Mapa 2D (FREE) / Globus 3D (PAID)
    document.querySelectorAll('.acg-pill-btn[data-viewmode]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const mode = btn.getAttribute('data-viewmode');
        document.querySelectorAll('.acg-pill-btn[data-viewmode]').forEach(b => b.classList.toggle('active', b === btn));
        const wrap2d = document.getElementById('acgMap2DWrap');
        const wrap3d = document.getElementById('acgGlobe3DWrap');
        syncGlobeLockUI();
        if (mode === '3d') {
          if (wrap2d) wrap2d.style.display = 'none';
          if (wrap3d) wrap3d.style.display = 'block';
          await mountGlobeIfPaid();
        } else {
          hideCityTooltip();
          if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.stopLoop === 'function') window.ACG_GLOBE3D.stopLoop();
          if (wrap3d) wrap3d.style.display = 'none';
          if (wrap2d) wrap2d.style.display = 'block';
        }
      });
    });

    const globeUnlockBtn = document.getElementById('acgGlobeUnlockBtn');
    if (globeUnlockBtn) {
      globeUnlockBtn.addEventListener('click', () => {
        const mainUnlock = document.getElementById('acgUnlockBtn');
        if (mainUnlock) mainUnlock.click();
      });
    }

    const globeRotateBtn = document.getElementById('acgGlobeRotateBtn');
    const syncRotateBtn = (active) => {
      if (!globeRotateBtn) return;
      globeRotateBtn.classList.toggle('active', active);
      globeRotateBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      globeRotateBtn.textContent = active ? '↻ Wirowanie: ON' : '❚❚ Wirowanie: OFF';
    };
    if (globeRotateBtn) {
      globeRotateBtn.addEventListener('click', () => {
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setAutoRotate === 'function') {
          const next = !window.ACG_GLOBE3D.isAutoRotate();
          window.ACG_GLOBE3D.setAutoRotate(next);
          syncRotateBtn(next);
        }
      });
      window.addEventListener('acg:autorotate', (e) => {
        if (e && e.detail && typeof e.detail.active === 'boolean') syncRotateBtn(e.detail.active);
      });
    }

    document.querySelectorAll('[data-globe-skin]').forEach(btn => {
      btn.addEventListener('click', () => {
        const skin = btn.getAttribute('data-globe-skin');
        if (!isPaidUnlocked() && skin !== 'obsidian') {
          const mainUnlock = document.getElementById('acgUnlockBtn');
          if (mainUnlock) mainUnlock.click();
          return;
        }
        document.querySelectorAll('[data-globe-skin]').forEach(b => b.classList.toggle('active', b === btn));
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setSkin === 'function') {
          window.ACG_GLOBE3D.setSkin(skin);
        }
      });
    });

    const paransBtn = document.getElementById('acgParansToggleBtn');
    const paransCatsWrap = document.getElementById('acgParansCatPills');
    if (paransBtn) {
      let paransOn = false;
      paransBtn.addEventListener('click', () => {
        if (!isPaidUnlocked()) {
          const mainUnlock = document.getElementById('acgUnlockBtn');
          if (mainUnlock) mainUnlock.click();
          return;
        }
        paransOn = !paransOn;
        paransBtn.classList.toggle('active', paransOn);
        paransBtn.textContent = paransOn ? 'Parany: ON' : 'Parany: OFF';
        if (paransCatsWrap) paransCatsWrap.style.display = paransOn ? 'flex' : 'none';
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setParansVisible === 'function') {
          window.ACG_GLOBE3D.setParansVisible(paransOn);
        }
      });
    }
    if (paransCatsWrap) {
      const catBg = {
        all: 'rgba(229,195,132,0.14)',
        romantic: 'rgba(244,114,182,0.16)',
        benefic: 'rgba(52,211,153,0.16)',
        mental: 'rgba(56,189,248,0.16)',
        mystic: 'rgba(167,139,250,0.16)',
        tension: 'rgba(251,113,133,0.16)'
      };
      paransCatsWrap.querySelectorAll('[data-paran-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-paran-cat') || 'all';
          paransCatsWrap.querySelectorAll('[data-paran-cat]').forEach(b => {
            const isAct = b === btn;
            b.classList.toggle('active', isAct);
            b.style.background = isAct ? (catBg[b.getAttribute('data-paran-cat')] || 'rgba(229,195,132,0.14)') : 'transparent';
          });
          if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setParansFilter === 'function') {
            window.ACG_GLOBE3D.setParansFilter(cat);
          }
        });
      });
    }

    const extrasBtn = document.getElementById('acgExtrasToggleBtn');
    if (extrasBtn) {
      let extrasOn = false;
      extrasBtn.addEventListener('click', () => {
        extrasOn = !extrasOn;
        extrasBtn.classList.toggle('active', extrasOn);
        extrasBtn.textContent = extrasOn ? '☊ Węzeł / Chiron / Lilith: ON' : '☊ Węzeł / Chiron / Lilith';
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setExtrasVisible === 'function') {
          window.ACG_GLOBE3D.setExtrasVisible(extrasOn);
        }
      });
    }
    const localSpaceBtn = document.getElementById('acgLocalSpaceToggleBtn');
    if (localSpaceBtn) {
      let lsOn = false;
      localSpaceBtn.addEventListener('click', () => {
        lsOn = !lsOn;
        localSpaceBtn.classList.toggle('active', lsOn);
        localSpaceBtn.textContent = lsOn ? 'Local Space: ON' : 'Local Space';
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setLocalSpaceVisible === 'function') {
          window.ACG_GLOBE3D.setLocalSpaceVisible(lsOn, selectedBirthCity);
        }
      });
    }
    const aspLinesBtn = document.getElementById('acgAspectLinesBtn');
    if (aspLinesBtn) {
      const modes = [
        ['off', 'Aspekty: OFF'],
        ['trine', 'Aspekty: △ Trygony'],
        ['square', 'Aspekty: □ Kwadratury'],
        ['both', 'Aspekty: △ + □']
      ];
      let mIdx = 0;
      aspLinesBtn.addEventListener('click', () => {
        mIdx = (mIdx + 1) % modes.length;
        const [mode, label] = modes[mIdx];
        aspLinesBtn.classList.toggle('active', mode !== 'off');
        aspLinesBtn.textContent = label;
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.setAspectLinesMode === 'function') {
          window.ACG_GLOBE3D.setAspectLinesMode(mode);
        }
      });
    }

    const zoomInBtn = document.getElementById('acgZoomIn');
    const zoomOutBtn = document.getElementById('acgZoomOut');
    const zoomResetBtn = document.getElementById('acgZoomReset');
    if (zoomInBtn) zoomInBtn.addEventListener('click', () => applyZoom(1.45));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => applyZoom(1 / 1.45));
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => { resetZoomForRegion(); refreshMap(); });

    const mapMountEl = document.getElementById('acgMapMount');
    if (mapMountEl) {
      mapMountEl.addEventListener('wheel', (e) => {
        if (!currentChart) return;
        e.preventDefault();
        const svg = mapMountEl.querySelector('svg');
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        const vp = buildZoomedViewport(currentRegion, mapZoomState);
        const sx = ((e.clientX - rect.left) / rect.width) * vp.w;
        const sy = ((e.clientY - rect.top) / rect.height) * vp.h;
        const focusLon = vp.lonMin + ((sx - vp.padL) / innerW(vp)) * (vp.lonMax - vp.lonMin);
        const focusLat = vp.latMax - ((sy - vp.padT) / innerH(vp)) * (vp.latMax - vp.latMin);
        applyZoom(e.deltaY < 0 ? 1.25 : 1 / 1.25, focusLon, focusLat);
      }, { passive: false });

      mapMountEl.addEventListener('pointerdown', (e) => {
        dragMoved = false;
        if (!currentChart || mapZoomState.zoom <= 1.01) return;
        if (e.target.closest('.acg-city-pin')) return;
        isDraggingMap = true;
        dragStart = { x: e.clientX, y: e.clientY, lon: mapZoomState.lon, lat: mapZoomState.lat };
        mapMountEl.setPointerCapture && mapMountEl.setPointerCapture(e.pointerId);
      });

      mapMountEl.addEventListener('pointermove', (e) => {
        if (!isDraggingMap || !dragStart) return;
        if (Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y) > 4) dragMoved = true;
        const svg = mapMountEl.querySelector('svg');
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        const vp = buildZoomedViewport(currentRegion, mapZoomState);
        const dLon = ((e.clientX - dragStart.x) / (rect.width * (innerW(vp) / vp.w))) * (vp.lonMax - vp.lonMin);
        const dLat = ((e.clientY - dragStart.y) / (rect.height * (innerH(vp) / vp.h))) * (vp.latMax - vp.latMin);
        mapZoomState.lon = dragStart.lon - dLon;
        mapZoomState.lat = dragStart.lat + dLat;
        scheduleMapRefresh();
      });

      const endDrag = () => { isDraggingMap = false; dragStart = null; };
      mapMountEl.addEventListener('pointerup', endDrag);
      mapMountEl.addEventListener('pointercancel', endDrag);

      function handleMapPointSelect(e, shouldScroll) {
        if (!currentChart || dragMoved) return;
        if (e.target.closest('.acg-city-pin')) return;
        const svg = mapMountEl.querySelector('svg');
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        const vp = buildZoomedViewport(currentRegion, mapZoomState);
        const sx = ((e.clientX - rect.left) / rect.width) * vp.w;
        const sy = ((e.clientY - rect.top) / rect.height) * vp.h;
        if (sx < vp.padL || sx > vp.padL + innerW(vp) || sy < vp.padT || sy > vp.padT + innerH(vp)) return;

        const clickLon = Math.max(-180, Math.min(180, vp.lonMin + ((sx - vp.padL) / innerW(vp)) * (vp.lonMax - vp.lonMin)));
        const clickLat = Math.max(-72, Math.min(78, vp.latMax - ((sy - vp.padT) / innerH(vp)) * (vp.latMax - vp.latMin)));

        let nearest = null;
        let nearestKm = Infinity;
        allRelocPool.forEach(c => {
          const d = haversineKm(clickLat, clickLon, c.lat, c.lon);
          if (d < nearestKm) { nearestKm = d; nearest = c; }
        });
        const distRound = Math.round(nearestKm);
        const customCity = {
          name: `Punkt ${formatLonLat(clickLat, 'N', 'S')}, ${formatLonLat(clickLon, 'E', 'W')}`,
          country: nearest ? `${distRound} km od: ${nearest.name}` : 'Własne współrzędne',
          shortCountry: 'Mapa',
          lat: clickLat,
          lon: clickLon,
          vibe: nearest ? `Najbliższe miasto referencyjne: ${nearest.name} (${nearest.country}) — ${nearest.vibe}` : 'Współrzędne wybrane bezpośrednio na mapie.'
        };
        customMapPoint = { lat: clickLat, lon: clickLon };
        const scored = scoreCityForChart(customCity, currentChart);
        if (testerInput) testerInput.value = customCity.name;
        const outEl = document.getElementById('cityTesterOutput');
        if (outEl) outEl.innerHTML = renderCityTesterOutput(scored);
        if (window.ACG_RELOCATION) window.ACG_RELOCATION.renderComparison(currentChart, selectedBirthCity, customCity, computeAscendantAndMC);
        const insp = document.getElementById('acgMapInspector');
        if (insp) {
          const pm = data.PLANET_META[scored.closest.planet];
          insp.innerHTML = `<strong>${customCity.name}</strong> (${customCity.country}) • Najbliższa linia: <span style="color:${pm.color};font-weight:600;">${svgPlanet(scored.closest.planet, 13, pm.color)} ${pm.name} ${scored.closest.axis}</span> (${scored.closest.distKm} km) • ASC: <strong>${data.ZODIAC_SIGNS[scored.ascSignIdx]}</strong> • <span style="color:#E5C384;">Kliknij dwukrotnie, aby przejść do karty wyniku →</span>`;
        }
        refreshMap();
        if (shouldScroll) {
          const target = document.getElementById('acgRelocationMount') || outEl;
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      // 1 klik = wybór miejsca na mapie, 2 kliki = przejście do karty wyniku (działa też po refreshMap)
      mapMountEl.addEventListener('click', (e) => handleMapPointSelect(e, false));
      mapMountEl.addEventListener('dblclick', (e) => {
        if (!currentChart || dragMoved) return;
        if (e.target.closest('.acg-city-pin')) {
          const target = document.getElementById('acgRelocationMount') || document.getElementById('cityTesterOutput');
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        handleMapPointSelect(e, true);
      });
    }

    const form = document.getElementById('acgForm');
    const paywallWrap = document.getElementById('acgPaywallWrap');
    const unlockBtn = document.getElementById('acgUnlockBtn');
    let currentAcgHash = '';
    let verifiedAcgHash = '';

    const isProLoaded = () => Boolean(window.ACG_DOSSIER_PRO && typeof window.ACG_DOSSIER_PRO.renderProDossier === 'function');

    function applyUnlockedUI(shouldScroll) {
      verifiedAcgHash = currentAcgHash;
      if (paywallWrap) paywallWrap.classList.add('is-unlocked');
      renderDossierContent(true);
      syncGlobeLockUI();
      renderPlanetToggles();
      refreshMap();
      if (currentChart && window.ACG_RELOCATION && selectedTesterCity) {
        window.ACG_RELOCATION.renderComparison(currentChart, selectedBirthCity, selectedTesterCity, computeAscendantAndMC);
      }
      const wrap3d = document.getElementById('acgGlobe3DWrap');
      if (wrap3d && wrap3d.style.display !== 'none') mountGlobeIfPaid();
      if (shouldScroll && paywallWrap) {
        setTimeout(() => { paywallWrap.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 60);
      }
    }

    function loadProAndUnlock(targetHash, entry, shouldScroll) {
      if (isProLoaded()) {
        if (currentAcgHash === targetHash) applyUnlockedUI(shouldScroll);
        return Promise.resolve(true);
      }
      if (!window.NeoChartLock || typeof window.NeoChartLock.loadProBundle !== 'function') {
        return Promise.resolve(false);
      }
      return window.NeoChartLock.loadProBundle('astrokartografia', targetHash, entry, isProLoaded).then((loaded) => {
        if (loaded && currentAcgHash === targetHash) {
          applyUnlockedUI(shouldScroll);
        }
        return loaded;
      });
    }

    function syncAcgLockState(d, t, birthCity, options) {
      const shouldScroll = Boolean(options && options.shouldScroll);
      const fallbackHash = (options && options.fallbackHash) ? String(options.fallbackHash) : '';
      currentAcgHash = window.NeoChartLock
        ? window.NeoChartLock.buildHash('astrokartografia', {
            date: d,
            time: t || '12:00',
            city: birthCity ? birthCity.name : '',
            lat: birthCity && birthCity.lat,
            lon: birthCity && birthCity.lon
          })
        : '';
      const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      const isServerVerified = Boolean(verifiedAcgHash && verifiedAcgHash === currentAcgHash && isProLoaded());
      let resolvedHash = currentAcgHash;
      let entry = (currentAcgHash && window.NeoChartLock && typeof window.NeoChartLock.getEntry === 'function')
        ? window.NeoChartLock.getEntry('astrokartografia', currentAcgHash)
        : null;
      if (!entry && fallbackHash && window.NeoChartLock && typeof window.NeoChartLock.getEntry === 'function') {
        const fbEntry = window.NeoChartLock.getEntry('astrokartografia', fallbackHash);
        if (fbEntry) {
          entry = fbEntry;
          resolvedHash = fallbackHash;
          currentAcgHash = fallbackHash;
        }
      }

      if (isLocalHost) {
        const localUnl = Boolean(window.NeoChartLock && window.NeoChartLock.isUnlocked('astrokartografia', currentAcgHash));
        if (localUnl && isProLoaded()) {
          applyUnlockedUI(shouldScroll);
          return true;
        }
        if (paywallWrap) paywallWrap.classList.remove('is-unlocked');
        if (localUnl) {
          if (entry) {
            loadProAndUnlock(currentAcgHash, entry, shouldScroll);
          } else {
            fetch('/api/pro-bundle', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ product: 'astrokartografia' })
            }).then(r => (r.ok ? r.json() : null)).then(data => {
              if (data && data.ok && typeof data.script === 'string') {
                const s = document.createElement('script');
                s.textContent = data.script;
                document.head.appendChild(s);
                s.remove();
                if (isProLoaded()) applyUnlockedUI(shouldScroll);
              }
            }).catch(() => {});
          }
        }
        return false;
      }

      if (paywallWrap) paywallWrap.classList.toggle('is-unlocked', isServerVerified);
      if (!isServerVerified && entry && window.NeoChartLock && typeof window.NeoChartLock.verifyIntegrityAsync === 'function') {
        const targetHash = currentAcgHash;
        window.NeoChartLock.verifyIntegrityAsync('astrokartografia', targetHash, entry, (ok, vData) => {
          if (!ok || currentAcgHash !== targetHash) return;
          const freshEntry = (vData && vData.unlockToken) ? {
            pi: vData.paymentIntentId || entry.pi,
            token: vData.unlockToken,
            ts: vData.unlockTs,
            orderBump: vData.orderBump || entry.orderBump || ''
          } : entry;
          loadProAndUnlock(targetHash, freshEntry, shouldScroll);
        });
      }
      return isServerVerified;
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const dateEl = document.getElementById('acgDate');
      const timeEl = document.getElementById('acgTime');
      const d = dateEl ? dateEl.value : '';
      const t = (timeEl && timeEl.value) ? timeEl.value : '12:00';
      if (!d) {
        if (dateEl) {
          dateEl.focus();
          dateEl.style.boxShadow = '0 0 0 3px rgba(251, 113, 133, 0.45)';
          setTimeout(() => { dateEl.style.boxShadow = ''; }, 2500);
        }
        return;
      }
      if (birthInput && birthInput.value.trim() && db) {
        const q = db.normalize(birthInput.value.split('(')[0].trim());
        const exact = allBirthPool.find(c => db.normalize(c.name) === q || db.normalize(c.name).startsWith(q));
        if (exact) selectedBirthCity = exact;
      }
      if (!selectedBirthCity) selectedBirthCity = allBirthPool[0];
      try {
        localStorage.setItem('neo_acg_last_input', JSON.stringify({
          date: d,
          time: t,
          birthText: birthInput ? birthInput.value : '',
          cityName: selectedBirthCity ? selectedBirthCity.name : '',
          lat: selectedBirthCity ? selectedBirthCity.lat : null,
          lon: selectedBirthCity ? selectedBirthCity.lon : null,
          tz: selectedBirthCity ? selectedBirthCity.tz : '',
          country: selectedBirthCity ? (selectedBirthCity.shortCountry || selectedBirthCity.country || '') : ''
        }));
      } catch (err) {}
      syncAcgLockState(d, t, selectedBirthCity);
      try {
        runCalculation(d, t);
      } catch (err) {
        console.error('Błąd obliczeń astrokartografii:', err);
      }
    });

    function unlockAtlas(...args) {
      const verifyData = (args.length >= 3 && args[2] && typeof args[2] === 'object')
        ? args[2]
        : (args[0] && typeof args[0] === 'object' ? args[0] : null);
      const storedEntry = (currentAcgHash && window.NeoChartLock && typeof window.NeoChartLock.getEntry === 'function')
        ? window.NeoChartLock.getEntry('astrokartografia', currentAcgHash)
        : null;
      const entry = (verifyData && verifyData.unlockToken) ? {
        pi: verifyData.paymentIntentId || (storedEntry && storedEntry.pi),
        token: verifyData.unlockToken,
        ts: verifyData.unlockTs,
        orderBump: verifyData.orderBump || (storedEntry && storedEntry.orderBump) || ''
      } : storedEntry;
      if (entry && currentAcgHash && !isProLoaded()) {
        loadProAndUnlock(currentAcgHash, entry, true);
        return;
      }
      applyUnlockedUI(true);
    }

    syncGlobeLockUI();

    // Lokalny przełącznik testowy FREE / PAID (wyłącznie na localhost / 127.0.0.1 — niewidoczny na produkcji)
    if (['localhost', '127.0.0.1'].includes(window.location.hostname)) {
      const bar = document.createElement('div');
      bar.className = 'acg-no-print';
      bar.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:99998;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:rgba(11,15,26,0.94);border:1px solid rgba(201,169,110,0.48);box-shadow:0 10px 28px rgba(0,0,0,0.6);font-family:JetBrains Mono,monospace;font-size:10px;';
      bar.innerHTML = '<span style="color:rgba(250,248,245,0.6);">DEV TRYB:</span><button type="button" id="acgDevFree" style="padding:3px 9px;border-radius:999px;border:1px solid rgba(201,169,110,0.4);background:#C9A96E;color:#0B0F19;font-weight:700;cursor:pointer;">FREE</button><button type="button" id="acgDevPaid" style="padding:3px 9px;border-radius:999px;border:1px solid rgba(201,169,110,0.3);background:transparent;color:#FAF8F5;cursor:pointer;">PAID</button>';
      document.body.appendChild(bar);
      const bFree = bar.querySelector('#acgDevFree');
      const bPaid = bar.querySelector('#acgDevPaid');
      const applyDev = async (paid) => {
        if (paid && !isProLoaded()) {
          try {
            const res = await fetch('/api/pro-bundle', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ product: 'astrokartografia' })
            });
            const data = res.ok ? await res.json() : null;
            if (data && data.ok && typeof data.script === 'string') {
              const s = document.createElement('script');
              s.textContent = data.script;
              document.head.appendChild(s);
              s.remove();
            }
          } catch (_e) {}
        }
        if (paywallWrap) paywallWrap.classList.toggle('is-unlocked', paid);
        renderDossierContent(paid);
        syncGlobeLockUI();
        renderPlanetToggles();
        refreshMap();
        if (currentChart && window.ACG_RELOCATION && selectedTesterCity) {
          window.ACG_RELOCATION.renderComparison(currentChart, selectedBirthCity, selectedTesterCity, computeAscendantAndMC);
        }
        bFree.style.background = paid ? 'transparent' : '#C9A96E';
        bFree.style.color = paid ? '#FAF8F5' : '#0B0F19';
        bPaid.style.background = paid ? '#34D399' : 'transparent';
        bPaid.style.color = paid ? '#0B0F19' : '#FAF8F5';
        const wrap3d = document.getElementById('acgGlobe3DWrap');
        if (wrap3d && wrap3d.style.display !== 'none') mountGlobeIfPaid();
      };
      bFree.addEventListener('click', () => applyDev(false));
      bPaid.addEventListener('click', () => applyDev(true));
    }

    try {
      const justUnlocked = sessionStorage.getItem('neo_just_unlocked') === 'astrokartografia';
      const unlockedChartFallback = justUnlocked ? (sessionStorage.getItem('neo_just_unlocked_chart') || '') : '';
      const unlockedParamsRaw = justUnlocked ? (sessionStorage.getItem('neo_just_unlocked_params') || '') : '';
      let parsed = null;
      const savedAcg = justUnlocked ? localStorage.getItem('neo_acg_last_input') : null;
      if (savedAcg) {
        parsed = JSON.parse(savedAcg);
      } else if (unlockedParamsRaw) {
        const [mainPart, coordsPart] = unlockedParamsRaw.split('|');
        const m = String(mainPart || '').trim().match(/^(\d{4}-\d{2}-\d{2})\s+(\d{1,2}:\d{2})\s*(.*)$/);
        if (m) {
          let latVal = null, lonVal = null;
          if (coordsPart) {
            const c = coordsPart.split(',');
            if (c.length === 2 && Number.isFinite(parseFloat(c[0])) && Number.isFinite(parseFloat(c[1]))) {
              latVal = parseFloat(c[0]);
              lonVal = parseFloat(c[1]);
            }
          }
          parsed = { date: m[1], time: m[2], cityName: (m[3] || '').trim(), birthText: (m[3] || '').trim(), lat: latVal, lon: lonVal };
        }
      }
      if (parsed && parsed.date) {
        const dateEl = document.getElementById('acgDate');
        const timeEl = document.getElementById('acgTime');
        if (dateEl) dateEl.value = parsed.date;
        if (timeEl && parsed.time) timeEl.value = parsed.time;
        if (birthInput && (parsed.birthText || parsed.cityName)) birthInput.value = parsed.birthText || parsed.cityName;
        if (parsed.cityName && Array.isArray(allBirthPool)) {
          const match = allBirthPool.find(c => c.name === parsed.cityName);
          if (match) selectedBirthCity = match;
        }
        if ((!selectedBirthCity || (parsed.cityName && selectedBirthCity.name !== parsed.cityName)) && typeof parsed.lat === 'number' && typeof parsed.lon === 'number') {
          selectedBirthCity = {
            name: parsed.cityName || 'Wybrane miejsce',
            country: parsed.country || '',
            shortCountry: parsed.country || '',
            lat: parsed.lat,
            lon: parsed.lon,
            tz: parsed.tz || 'UTC'
          };
        }
        if (!selectedBirthCity && Array.isArray(allBirthPool)) selectedBirthCity = allBirthPool[0];
        window.__ACG_SUPPRESS_SUBMIT_SCROLL__ = true;
        runCalculation(parsed.date, parsed.time || '12:00');
        syncAcgLockState(parsed.date, parsed.time || '12:00', selectedBirthCity, { shouldScroll: true, fallbackHash: unlockedChartFallback });
        sessionStorage.removeItem('neo_just_unlocked');
        sessionStorage.removeItem('neo_just_unlocked_chart');
        sessionStorage.removeItem('neo_just_unlocked_params');
      }
    } catch (err) {}
    if (unlockBtn) unlockBtn.addEventListener('click', () => {
      if (typeof window.openLuxeCheckout === 'function') {
        window.openLuxeCheckout('astrokartografia', unlockAtlas, { chartHash: currentAcgHash });
      }
    });
  });
})();

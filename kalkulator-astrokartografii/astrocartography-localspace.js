/**
 * NEOROMANTYCZNY — LOCAL SPACE (LINIE AZYMUTALNE Z MIEJSCA URODZENIA)
 * Pokazuje kierunki świata (N/NE/E/SE/S/SW/W/NW + dokładny kąt azymutu °)
 * świetne do krótkich wyjazdów i aranżacji wnętrz (feng shui).
 */
(function () {
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const norm360 = x => ((x % 360) + 360) % 360;
  const esc = s => String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const COMPASS_PL = [
    ['N', 'Północ'], ['NE', 'Północny wschód'], ['E', 'Wschód'], ['SE', 'Południowy wschód'],
    ['S', 'Południe'], ['SW', 'Południowy zachód'], ['W', 'Zachód'], ['NW', 'Północny zachód']
  ];

  const HOME_TIP = {
    sun: 'Gabinet, strefa pracy twórczej, najjaśniejsze okno w mieszkaniu.',
    moon: 'Sypialnia, kącik odpoczynku, miejsce codziennego resetu.',
    mercury: 'Biurko, biblioteczka, półka z książkami i sprzętem.',
    venus: 'Salon, jadalnia, lustro, sztuka, perfumy i kwiaty.',
    mars: 'Strefa treningu, kuchnia lub wejście — energia ruchu.',
    jupiter: 'Przestrzeń reprezentacyjna, planowanie podróży i finansów.',
    saturn: 'Archiwum, dokumenty, porządek, minimalistyczna ściana.',
    uranus: 'Strefa technologii, projektów i świeżych pomysłów.',
    neptune: 'Muzyka, kąpiel, medytacja, nastrojowe światło.',
    pluto: 'Strefa głębokiej koncentracji i całkowitej prywatności.'
  };

  function azToCompass(az) {
    const idx = Math.round(norm360(az) / 45) % 8;
    return COMPASS_PL[idx];
  }

  function computeLocalSpace(chart, birthCity) {
    if (!chart || !chart.planets || !birthCity) return [];
    const phi = birthCity.lat * DEG;
    const lst = norm360(chart.gast + birthCity.lon);
    const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
    const keys = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto']
      .filter(k => chart.planets[k]);

    return keys.map(k => {
      const p = chart.planets[k];
      const H = norm360(lst - p.ra) * DEG;
      const dec = p.dec * DEG;
      // Azymut liczony od Północy zgodnie z ruchem wskazówek zegara (0°=N, 90°=E, 180°=S, 270°=W)
      const sinAz = -Math.sin(H) * Math.cos(dec);
      const cosAz = Math.sin(dec) * Math.cos(phi) - Math.cos(dec) * Math.sin(phi) * Math.cos(H);
      const az = norm360(Math.atan2(sinAz, cosAz) * RAD);
      const alt = Math.asin(Math.max(-1, Math.min(1, Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H)))) * RAD;
      const [code, label] = azToCompass(az);
      return {
        key: k,
        name: (meta[k] && meta[k].name) || k,
        color: (meta[k] && meta[k].color) || '#E5C384',
        azimuth: az,
        altitude: alt,
        dirCode: code,
        dirLabel: label,
        homeTip: HOME_TIP[k] || ''
      };
    });
  }

  // Punkty koła wielkiego (great circle) startującego z miasta urodzenia pod kątem azymutu
  function traceGreatCircle(latDeg, lonDeg, azDeg, maxDistDeg = 180, stepDeg = 4) {
    const phi1 = latDeg * DEG, lam1 = lonDeg * DEG, brng = azDeg * DEG;
    const pts = [];
    for (let dDeg = 0; dDeg <= maxDistDeg; dDeg += stepDeg) {
      const d = dDeg * DEG;
      const sinPhi2 = Math.sin(phi1) * Math.cos(d) + Math.cos(phi1) * Math.sin(d) * Math.cos(brng);
      const phi2 = Math.asin(Math.max(-1, Math.min(1, sinPhi2)));
      const y = Math.sin(brng) * Math.sin(d) * Math.cos(phi1);
      const x = Math.cos(d) - Math.sin(phi1) * sinPhi2;
      let lon2 = (lam1 + Math.atan2(y, x)) * RAD;
      while (lon2 > 180) lon2 -= 360;
      while (lon2 < -180) lon2 += 360;
      pts.push([lon2, phi2 * RAD]);
    }
    return pts;
  }

  function renderLocalSpaceTable(container, chart, birthCity) {
    if (!container || !chart || !birthCity) return;
    const rows = computeLocalSpace(chart, birthCity);
    const svgP = (k, s, c) => (typeof window.ACG_PLANET_SVG === 'function' ? window.ACG_PLANET_SVG(k, s, c) : k);
    const body = rows.map(r => `<tr>
      <td style="color:${r.color};font-weight:600;white-space:nowrap;">${svgP(r.key, 12, r.color)} ${esc(r.name)}</td>
      <td style="font-family:'JetBrains Mono',monospace;color:#E5C384;font-weight:700;">${r.azimuth.toFixed(1)}°</td>
      <td style="font-weight:600;white-space:nowrap;">${esc(r.dirCode)} <span style="opacity:0.65;font-weight:400;">(${esc(r.dirLabel)})</span></td>
      <td style="font-size:0.76rem;color:rgba(250,248,245,0.78);">${esc(r.homeTip)}</td>
    </tr>`).join('');
    container.innerHTML = `<div style="margin-top:1.35rem;padding-top:1.25rem;border-top:1px solid rgba(201,169,110,0.22);">
      <div class="acg-kicker" style="margin:0 0 0.2rem;">Local Space (Linie Azymutalne) • Punkt startowy: ${esc(birthCity.name)}</div>
      <h5 style="font-family:'Playfair Display',Georgia,serif;font-size:1.12rem;color:#FAF8F5;margin:0 0 0.35rem;">Kierunki Świata i Azymuty z Miejsca Urodzenia</h5>
      <p style="font-size:0.8rem;color:rgba(250,248,245,0.72);margin:0 0 0.8rem;line-height:1.55;">Kierunki kompasowe wyprowadzone z Twojego horyzontu urodzeniowego — przydatne do weekendowych wypadów z kraju oraz aranżacji mieszkania (np. gdzie ustawić biurko Jowisza lub sypialnię Wenus).</p>
      <div class="acg-ephemeris-scroll">
        <table class="acg-ephemeris-table">
          <thead><tr><th>Planeta</th><th>Azymut</th><th>Kierunek</th><th>Zastosowanie we wnętrzu / podróże</th></tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    </div>`;
  }

  window.ACG_LOCALSPACE = { computeLocalSpace, traceGreatCircle, renderLocalSpaceTable };
})();

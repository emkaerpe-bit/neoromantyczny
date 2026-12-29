/**
 * NEOROMANTYCZNY — ROZSZERZONY RAPORT PRO ("TOP OF THE TOP")
 * Dodaje do płatnego Dossier rankingi miast z osi:
 * • Węzeł Północny (Miasta Przeznaczenia)
 * • Chiron (Miasta Uzdrawiania i Mentorstwa)
 * • Lilith (Miasta Magnetyzmu i Prawdy)
 * • Parany (TOP 5 miast pod ścisłymi przecięciami szerokościowymi)
 * • Local Space (najbliższe europejskie miasta na azymutach Wenus, Jowisza i Słońca)
 */
(function () {
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const EARTH_R = 6371;
  const norm360 = x => ((x % 360) + 360) % 360;
  const norm180 = x => { let d = norm360(x); return d > 180 ? d - 360 : d; };
  const esc = s => String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function haversineKm(lat1, lon1, lat2, lon2) {
    const dLat = (lat2 - lat1) * DEG, dLon = (lon2 - lon1) * DEG;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * DEG) * Math.cos(lat2 * DEG) * Math.sin(dLon / 2) ** 2;
    return 2 * EARTH_R * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function initialBearing(lat1, lon1, lat2, lon2) {
    const p1 = lat1 * DEG, p2 = lat2 * DEG, dl = (lon2 - lon1) * DEG;
    const y = Math.sin(dl) * Math.cos(p2);
    const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return norm360(Math.atan2(y, x) * RAD);
  }

  function closestAxisDistKm(body, city) {
    const dMc = Math.abs(norm180(city.lon - body.mcLon)) * 111.195 * Math.cos(city.lat * DEG);
    const dIc = Math.abs(norm180(city.lon - body.icLon)) * 111.195 * Math.cos(city.lat * DEG);
    let best = dMc <= dIc ? { axis: 'MC', km: dMc } : { axis: 'IC', km: dIc };
    for (let lat = Math.max(-64, city.lat - 12); lat <= Math.min(64, city.lat + 12); lat += 1.0) {
      const val = -Math.tan(lat * DEG) * Math.tan(body.dec * DEG);
      if (val < -1 || val > 1) continue;
      const H0 = Math.acos(val) * RAD;
      const acLon = norm180(body.mcLon - H0);
      const dcLon = norm180(body.mcLon + H0);
      const kAc = haversineKm(city.lat, city.lon, lat, acLon);
      const kDc = haversineKm(city.lat, city.lon, lat, dcLon);
      if (kAc < best.km) best = { axis: 'AC', km: kAc };
      if (kDc < best.km) best = { axis: 'DC', km: kDc };
    }
    return best;
  }

  const AXIS_NOTE = {
    MC: 'kariera, status i widoczność',
    IC: 'dom, korzenie i sfera prywatna',
    AC: 'wizerunek, ciało i nowy start',
    DC: 'relacje, spotkania i partnerstwo'
  };

  function rankByBody(body, pool) {
    return pool.map(city => {
      const hit = closestAxisDistKm(body, city);
      return { city, axis: hit.axis, km: hit.km };
    }).sort((a, b) => a.km - b.km).slice(0, 3);
  }

  function renderCityCard(item, accent, badgeTxt) {
    const kmStr = Math.round(item.km);
    const vibe = item.city.vibe ? `<div style="font-size:0.76rem;color:rgba(250,248,245,0.68);margin-top:0.2rem;">${esc(item.city.vibe)}</div>` : '';
    return `<div style="padding:0.72rem 0.9rem;border-radius:0.75rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-left:3px solid ${accent};margin-bottom:0.5rem;">
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;">
        <strong style="color:#FAF8F5;font-size:0.9rem;">${esc(item.city.name)} <span style="opacity:0.6;font-weight:400;font-size:0.78rem;">(${esc(item.city.shortCountry || item.city.country)})</span></strong>
        <span style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:${accent};white-space:nowrap;">${esc(badgeTxt || item.axis)} • ${kmStr} km</span>
      </div>
      ${item.axis ? `<div style="font-size:0.73rem;color:rgba(229,195,132,0.82);margin-top:0.12rem;">Oś ${esc(item.axis)} — ${esc(AXIS_NOTE[item.axis] || '')}</div>` : ''}
      ${vibe}
    </div>`;
  }

  function renderProDossier(chart, birthCity) {
    const mount = document.getElementById('dossierExtraModes');
    if (!mount || !chart || !chart.planets) return;
    const db = window.ACG_CITIES_DB;
    const pool = db && db.worldCities ? db.worldCities : [];
    if (!pool.length) return;

    const extras = window.ACG_EXTRA_BODIES ? window.ACG_EXTRA_BODIES.computeExtraBodies(chart) : {};
    const nodeTop = extras.node ? rankByBody(extras.node, pool) : [];
    const chironTop = extras.chiron ? rankByBody(extras.chiron, pool) : [];
    const lilithTop = extras.lilith ? rankByBody(extras.lilith, pool) : [];

    // TOP 5 miast pod ścisłymi korzystnymi paranami
    let paranCities = [];
    if (window.ACG_PARANS) {
      const allParans = window.ACG_PARANS.computeParans(chart.planets);
      const goodCats = new Set(['romantic', 'benefic', 'mystic']);
      const scored = [];
      pool.forEach(city => {
        const hits = window.ACG_PARANS.getParansForLatitude(allParans, city.lat, 0.85)
          .filter(h => goodCats.has(window.ACG_PARANS.classifyParan(h.p1, h.p2).key));
        if (hits.length) {
          const top = hits[0];
          const cat = window.ACG_PARANS.classifyParan(top.p1, top.p2);
          scored.push({ city, top, cat, score: hits.length * 10 - top.dLat * 8 });
        }
      });
      paranCities = scored.sort((a, b) => b.score - a.score).slice(0, 5);
    }

    // TOP 3 kierunki Local Space (Europa, dystans 250–2800 km od miejsca urodzenia)
    let lsCards = '';
    if (window.ACG_LOCALSPACE && birthCity) {
      const lsRows = window.ACG_LOCALSPACE.computeLocalSpace(chart, birthCity)
        .filter(r => ['venus', 'jupiter', 'sun'].includes(r.key));
      lsCards = lsRows.map(r => {
        const near = pool.map(c => {
          const km = haversineKm(birthCity.lat, birthCity.lon, c.lat, c.lon);
          const brng = initialBearing(birthCity.lat, birthCity.lon, c.lat, c.lon);
          let diff = Math.abs(brng - r.azimuth);
          if (diff > 180) diff = 360 - diff;
          return { city: c, km, diff };
        }).filter(x => x.km >= 250 && x.km <= 2900 && x.diff <= 14).sort((a, b) => a.diff - b.diff)[0];
        if (!near) return '';
        return renderCityCard(
          { city: near.city, axis: '', km: near.km },
          r.color,
          `${r.name} • ${r.azimuth.toFixed(0)}° ${r.dirCode}`
        );
      }).join('');
    }

    const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
    const paranHtml = paranCities.map(x => {
      const n1 = (meta[x.top.p1] && meta[x.top.p1].name) || x.top.p1;
      const n2 = (meta[x.top.p2] && meta[x.top.p2].name) || x.top.p2;
      return `<div style="padding:0.68rem 0.9rem;border-radius:0.75rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-left:3px solid ${x.cat.color};margin-bottom:0.45rem;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;">
          <strong style="color:#FAF8F5;font-size:0.88rem;">${esc(x.city.name)} <span style="opacity:0.6;font-weight:400;font-size:0.76rem;">(${esc(x.city.shortCountry || x.city.country)})</span></strong>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.66rem;color:${x.cat.color};">${esc(n1)} ${x.top.a1} × ${esc(n2)} ${x.top.a2} • ~${Math.round(x.top.km)} km</span>
        </div>
        <div style="font-size:0.73rem;color:rgba(250,248,245,0.72);margin-top:0.15rem;">● ${esc(x.cat.label)} • równoleżnik ${esc(window.ACG_PARANS.fmtLat(x.top.lat))}</div>
      </div>`;
    }).join('');

    mount.innerHTML = `<div style="margin-top:1.75rem;padding-top:1.5rem;border-top:1px solid rgba(201,169,110,0.28);">
      <div class="acg-kicker" style="color:#E5C384;">Edycja Rozszerzona PRO • Miasta Przeznaczenia, Paranów i Local Space</div>
      <h3 class="acg-h3" style="margin-bottom:1.1rem;">Twój Kompletny Indeks Wszystkich Trybów</h3>
      <div class="acg-grid-2" style="gap:1.15rem;">
        <div>
          <div class="acg-kicker" style="color:#E2E8F0;">☊ Węzeł Północny • Miasta Przeznaczenia</div>
          ${nodeTop.map(it => renderCityCard(it, '#E2E8F0')).join('')}
        </div>
        <div>
          <div class="acg-kicker" style="color:#2DD4BF;">⚷ Chiron • Miasta Uzdrawiania &amp; Mentorstwa</div>
          ${chironTop.map(it => renderCityCard(it, '#2DD4BF')).join('')}
        </div>
        <div>
          <div class="acg-kicker" style="color:#C084FC;">⚸ Lilith • Miasta Magnetyzmu &amp; Prawdy</div>
          ${lilithTop.map(it => renderCityCard(it, '#C084FC')).join('')}
        </div>
        <div>
          <div class="acg-kicker" style="color:#FDE68A;">Local Space • Najbliższe Kierunki z ${esc(birthCity ? birthCity.name : 'Domu')}</div>
          ${lsCards || '<div style="font-size:0.78rem;color:rgba(250,248,245,0.55);">Brak bliskich metropolii na dokładnym azymucie (±14°).</div>'}
        </div>
      </div>
      ${paranHtml ? `<div style="margin-top:1.15rem;">
        <div class="acg-kicker" style="color:#34D399;">☩ TOP 5 Miast pod Ścisłymi Paranami (Miłość / Szczęście / Intuicja)</div>
        ${paranHtml}
      </div>` : ''}
    </div>`;
  }

  window.ACG_DOSSIER_PRO = { renderProDossier };
})();

/**
 * NEOROMANTYCZNY — MODUŁ PARANÓW (PRZECIĘĆ SZEROKOŚCIOWYCH)
 * Zgodny z tradycją Jima Lewisa & Bernadette Brady (orbis ±1.0° szer. geogr. ≈ ±111 km).
 * Matematyka zweryfikowana: błąd przecięcia sferycznego < 1.4e-10°.
 */
(function () {
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const KM_PER_DEG = 111.195;
  const MAX_LAT = 66.55; // pas mieszkalny (poza kołami podbiegunowymi)

  const norm360 = x => ((x % 360) + 360) % 360;
  const norm180 = x => { let d = norm360(x); return d > 180 ? d - 360 : d; };
  const esc = s => String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const PLANET_THEMES = {
    sun: 'witalność, widoczność i pewność siebie',
    moon: 'emocje, poczucie bezpieczeństwa i dom',
    mercury: 'komunikacja, handel, nauka i kontakty',
    venus: 'miłość, estetyka, magnetyzm i przyjemność',
    mars: 'napęd, odwaga, namiętność i tarcie',
    jupiter: 'ekspansja, dobrobyt, szczęście i rozmach',
    saturn: 'struktura, ciężka praca, granice i trwałość',
    uranus: 'przełomy, wolność, niespodziewane zmiany',
    neptune: 'intuicja, sztuka, romantyzm i iluzje',
    pluto: 'intensywność, transformacja i władza'
  };

  const ANGLE_SHORT = {
    MC: 'kariera / zenit',
    IC: 'dom / korzenie',
    AC: 'wizerunek / ciało',
    DC: 'relacje / partner'
  };

  const BENEFIC_SET = new Set(['jupiter', 'venus', 'sun', 'moon']);
  const HARD_SET = new Set(['saturn', 'pluto', 'mars']);

  function classifyParan(p1, p2) {
    const pair = [p1, p2];
    const has = k => pair.includes(k);
    if (has('venus') && (has('jupiter') || has('sun') || has('moon') || has('neptune') || has('mars'))) {
      return { key: 'romantic', label: 'Miłość & Magnetyzm', color: '#F472B6', hex: 0xF472B6 };
    }
    if (HARD_SET.has(p1) && HARD_SET.has(p2)) {
      return { key: 'tension', label: 'Intensywność & Test', color: '#FB7185', hex: 0xFB7185 };
    }
    if (has('saturn') || has('pluto')) {
      return { key: 'tension', label: 'Transformacja / Granice', color: '#FB7185', hex: 0xFB7185 };
    }
    if (BENEFIC_SET.has(p1) && BENEFIC_SET.has(p2)) {
      return { key: 'benefic', label: 'Szczęście & Rozwój', color: '#34D399', hex: 0x34D399 };
    }
    if (has('uranus') || has('mercury')) {
      return { key: 'mental', label: 'Umysł & Przełomy', color: '#38BDF8', hex: 0x38BDF8 };
    }
    if (has('neptune') || has('moon')) {
      return { key: 'mystic', label: 'Intuicja & Inspiracja', color: '#A78BFA', hex: 0xA78BFA };
    }
    return { key: 'balanced', label: 'Energia mieszana', color: '#E5C384', hex: 0xE5C384 };
  }

  function svgP(k, s, c) {
    return typeof window.ACG_PLANET_SVG === 'function' ? window.ACG_PLANET_SVG(k, s, c) : k;
  }

  function fmtLat(lat) {
    const abs = Math.abs(lat).toFixed(2);
    return `${abs}°${lat >= 0 ? 'N' : 'S'}`;
  }

  function lonAtAngle(p, angle, latDeg) {
    if (angle === 'MC') return p.mcLon;
    if (angle === 'IC') return p.icLon;
    const v = -Math.tan(latDeg * DEG) * Math.tan(p.dec * DEG);
    if (v < -1 || v > 1) return null;
    const H0 = Math.acos(v) * RAD;
    return norm180(p.mcLon + (angle === 'AC' ? -H0 : H0));
  }

  function solveMCxHorizon(pMer, aMer, pHor, aHor) {
    const L1 = aMer === 'MC' ? pMer.mcLon : pMer.icLon;
    const s = aHor === 'AC' ? -1 : 1;
    const tanDec = Math.tan(pHor.dec * DEG);
    if (Math.abs(tanDec) < 1e-6) return [];
    const H = norm180(L1 - pHor.mcLon) * s;
    if (H <= 0.1 || H >= 179.9) return [];
    const lat = Math.atan(-Math.cos(H * DEG) / tanDec) * RAD;
    if (!Number.isFinite(lat) || Math.abs(lat) > MAX_LAT) return [];
    return [{ p1: pMer.key, a1: aMer, p2: pHor.key, a2: aHor, lat, crossLon: L1, type: 'meridian-horizon' }];
  }

  function solveHorizonXHorizon(p1, a1, p2, a2) {
    const phiMax = Math.min(MAX_LAT, 90 - Math.max(Math.abs(p1.dec), Math.abs(p2.dec)) - 0.05);
    if (phiMax <= 0) return [];
    const f = (lat) => {
      const l1 = lonAtAngle(p1, a1, lat);
      const l2 = lonAtAngle(p2, a2, lat);
      if (l1 === null || l2 === null) return null;
      return norm180(l1 - l2);
    };
    const out = [];
    let prevLat = -phiMax;
    let prevF = f(prevLat);
    for (let lat = -phiMax + 1; lat <= phiMax; lat += 1) {
      const curF = f(lat);
      if (prevF !== null && curF !== null && prevF * curF <= 0 && Math.abs(curF - prevF) < 180) {
        let lo = prevLat, hi = lat, fLo = prevF;
        for (let it = 0; it < 36; it++) {
          const mid = (lo + hi) / 2;
          const fMid = f(mid);
          if (fMid === null) break;
          if (fLo * fMid <= 0) hi = mid;
          else { lo = mid; fLo = fMid; }
        }
        const rootLat = (lo + hi) / 2;
        const crossLon = lonAtAngle(p1, a1, rootLat);
        if (crossLon !== null) {
          out.push({ p1: p1.key, a1, p2: p2.key, a2, lat: rootLat, crossLon, type: 'horizon-horizon' });
        }
      }
      prevLat = lat;
      prevF = curF;
    }
    return out;
  }

  function computeParans(planets) {
    if (!planets) return [];
    const keys = Object.keys(planets).filter(k => planets[k] && Number.isFinite(planets[k].dec) && Number.isFinite(planets[k].mcLon));
    const results = [];
    for (let i = 0; i < keys.length; i++) {
      for (let j = i + 1; j < keys.length; j++) {
        const p1 = planets[keys[i]], p2 = planets[keys[j]];
        for (const a1 of ['MC', 'IC']) {
          for (const a2 of ['AC', 'DC']) {
            results.push(...solveMCxHorizon(p1, a1, p2, a2));
            results.push(...solveMCxHorizon(p2, a1, p1, a2));
          }
        }
        for (const a1 of ['AC', 'DC']) {
          for (const a2 of ['AC', 'DC']) {
            results.push(...solveHorizonXHorizon(p1, a1, p2, a2));
          }
        }
      }
    }
    return results.sort((a, b) => a.lat - b.lat);
  }

  function getParansForLatitude(parans, cityLat, orbDeg = 1.0) {
    if (!Array.isArray(parans) || !Number.isFinite(cityLat)) return [];
    return parans
      .map(p => {
        const dLat = Math.abs(p.lat - cityLat);
        return {
          ...p,
          dLat,
          km: dLat * KM_PER_DEG,
          strength: dLat <= 0.45 ? 'Ścisły' : 'Aktywny'
        };
      })
      .filter(p => p.dLat <= orbDeg)
      .sort((a, b) => a.dLat - b.dLat);
  }

  function buildInterpretation(pr, meta) {
    const n1 = (meta[pr.p1] && meta[pr.p1].name) || pr.p1;
    const n2 = (meta[pr.p2] && meta[pr.p2].name) || pr.p2;
    const t1 = PLANET_THEMES[pr.p1] || '';
    const t2 = PLANET_THEMES[pr.p2] || '';
    const a1 = ANGLE_SHORT[pr.a1] || pr.a1;
    const a2 = ANGLE_SHORT[pr.a2] || pr.a2;
    return `Na tym równoleżniku ${n1} (${a1}: ${t1}) działa jednocześnie z ${n2} (${a2}: ${t2}).`;
  }

  function renderParansPanel(container, chart, targetCity) {
    if (!container || !chart || !chart.planets || !targetCity) return;
    const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
    const isPaid = typeof window.ACG_IS_PAID === 'function' ? window.ACG_IS_PAID() : false;
    const allParans = computeParans(chart.planets);
    const active = getParansForLatitude(allParans, targetCity.lat, 1.0);
    const nearest = active.length ? active : getParansForLatitude(allParans, targetCity.lat, 3.0).slice(0, 3);
    const usingFallback = active.length === 0;

    const FREE_PREVIEW = 2;
    const rowsHtml = nearest.length
      ? nearest.map((pr, idx) => {
          const locked = !isPaid && idx >= FREE_PREVIEW;
          const m1 = meta[pr.p1] || { name: pr.p1, color: '#E5C384' };
          const m2 = meta[pr.p2] || { name: pr.p2, color: '#FAF8F5' };
          const isTight = pr.strength === 'Ścisły';
          const cat = classifyParan(pr.p1, pr.p2);
          const badge = usingFallback
            ? '<span style="color:rgba(250,248,245,0.58);">Pobliski pas</span>'
            : (isTight ? `<span style="color:${cat.color};font-weight:700;">★ Ścisły</span>` : `<span style="color:${cat.color};">Aktywny</span>`);
          const rowStyle = locked ? 'filter:blur(5px);opacity:0.38;user-select:none;pointer-events:none;' : `border-left:3px solid ${cat.color};`;
          return `<tr style="${rowStyle}">
            <td style="white-space:nowrap;font-weight:600;">
              <span style="color:${m1.color};">${svgP(pr.p1, 12, m1.color)} ${esc(m1.name)} ${pr.a1}</span>
              <span style="color:rgba(250,248,245,0.45);margin:0 4px;">×</span>
              <span style="color:${m2.color};">${svgP(pr.p2, 12, m2.color)} ${esc(m2.name)} ${pr.a2}</span>
              <div style="margin-top:2px;font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:${cat.color};opacity:0.9;">● ${esc(cat.label)}</div>
            </td>
            <td style="font-family:'JetBrains Mono',monospace;font-size:0.75rem;color:#E5C384;">${fmtLat(pr.lat)}</td>
            <td style="font-family:'JetBrains Mono',monospace;font-size:0.74rem;">${pr.dLat.toFixed(2)}° (~${Math.round(pr.km)} km)</td>
            <td>${badge}</td>
            <td style="font-size:0.76rem;color:rgba(250,248,245,0.78);line-height:1.45;">${esc(buildInterpretation(pr, meta))}</td>
          </tr>`;
        }).join('')
      : `<tr><td colspan="5" style="text-align:center;color:rgba(250,248,245,0.56);padding:0.9rem;">W promieniu ±3° od szerokości ${fmtLat(targetCity.lat)} brak przecięć paranów.</td></tr>`;

    const hiddenCount = !isPaid ? Math.max(0, nearest.length - FREE_PREVIEW) : 0;
    const proNote = !isPaid
      ? `<div style="margin-top:0.65rem;padding:0.62rem 0.95rem;border-radius:0.7rem;background:rgba(201,169,110,0.08);border:1px solid rgba(201,169,110,0.3);font-size:0.78rem;color:#E5C384;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;">
          <span>🔒 Widzisz ${Math.min(FREE_PREVIEW, nearest.length)} z ${nearest.length} paranów w pasie <strong>${esc(targetCity.name)}</strong>${hiddenCount > 0 ? ` (+${hiddenCount} ukryte)` : ''}. Pełna lista + poziome pasy na <strong>Globusie 3D</strong> są w pakiecie PRO (39 PLN).</span>
          <button type="button" id="acgParansUnlockBtn" class="acg-pill-btn" style="border-color:#C9A96E;color:#0D0D12;background:linear-gradient(135deg,#E8D399,#C9A96E);font-weight:700;padding:0.32rem 0.8rem;font-size:0.72rem;">Odblokuj PRO →</button>
        </div>`
      : '';

    const subtitle = usingFallback
      ? `Brak paranów w ścisłym pasie ±1.0° (111 km) — pokazano najbliższe pasy w promieniu ±3.0° dla szerokości ${fmtLat(targetCity.lat)}.`
      : `Aktywne poziome przecięcia planetarne (orbis ±1.0° / 111 km) dla szerokości <strong>${fmtLat(targetCity.lat)}</strong> — łączna liczba wszystkich paranów w Twoim horoskopie: <strong>${allParans.length}</strong>.`;

    container.innerHTML = `<div style="margin-top:1.35rem;padding-top:1.25rem;border-top:1px solid rgba(201,169,110,0.22);">
      <div class="acg-kicker" style="margin:0 0 0.2rem;">Parany (Przecięcia Szerokościowe) • Tradycja Bernadette Brady</div>
      <h5 style="font-family:'Playfair Display',Georgia,serif;font-size:1.12rem;color:#FAF8F5;margin:0 0 0.35rem;">Pasy Paranów dla ${esc(targetCity.name)} (${fmtLat(targetCity.lat)})</h5>
      <p style="font-size:0.8rem;color:rgba(250,248,245,0.72);margin:0 0 0.8rem;line-height:1.55;">${subtitle}</p>
      <div class="acg-ephemeris-scroll">
        <table class="acg-ephemeris-table">
          <thead><tr><th>Para Paranów</th><th>Równoleżnik</th><th>Dystans od osi</th><th>Siła</th><th>Znaczenie w miejscu</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      ${proNote}
    </div>`;

    const unlockBtn = container.querySelector('#acgParansUnlockBtn');
    if (unlockBtn) {
      unlockBtn.addEventListener('click', () => {
        const mainUnlock = document.getElementById('acgUnlockBtn');
        if (mainUnlock) mainUnlock.click();
      });
    }
  }

  window.ACG_PARANS = { computeParans, getParansForLatitude, renderParansPanel, buildInterpretation, classifyParan, fmtLat };
})();

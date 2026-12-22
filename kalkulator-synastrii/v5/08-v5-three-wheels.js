/* === SYNASTRIA V5 — 3 BEZKOLIZYJNE KOŁA MIDNIGHT LUXE 620×620 Z HOVER DEFINICJAMI === */
(function () {
  'use strict';
  const esc = (x) => String(x || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const S = 620, CX = 310, CY = 310, R_OUT = 278, R_ZIN = 236, R_DIV = 160, R_IN = 84, R_HIN = 64;
  const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  const PATHS = ['<path d="M 8.5 13.5 C 7.5 8.5, 14 7.5, 16 14.5 L 16 25 M 23.5 13.5 C 24.5 8.5, 18 7.5, 16 14.5"/>','<circle cx="16" cy="19" r="5.2"/><path d="M 8.5 9.5 C 10.5 14, 21.5 14, 23.5 9.5"/>','<path d="M 8.5 9 C 12.5 11.2, 19.5 11.2, 23.5 9 M 8.5 23 C 12.5 20.8, 19.5 20.8, 23.5 23 M 12.8 10.3 L 12.8 21.7 M 19.2 10.3 L 19.2 21.7"/>','<circle cx="10.2" cy="13.5" r="3.2"/><circle cx="21.8" cy="18.5" r="3.2"/><path d="M 7.5 11.7 C 11 7.6, 19.5 7.6, 25 11 M 24.5 20.3 C 21 24.4, 12.5 24.4, 7 21"/>','<circle cx="10.5" cy="18.5" r="3"/><path d="M 12.8 16.2 C 11.5 9.5, 19.5 7.5, 20.5 13.5 C 21.2 17.5, 18.5 22, 22 22.5 C 23.5 22.7, 24.5 21.5, 24.5 20.2"/>','<path d="M 7.5 11.5 C 8.5 9.5, 10 9.5, 10 12 L 10 21 M 10 13 C 10 9.5, 14.2 9.5, 14.2 13 L 14.2 21 M 14.2 13 C 14.2 9.5, 18.4 9.5, 18.4 13 L 18.4 20.5 C 18.4 23.5, 21 24.5, 23 23 M 18.4 15 C 21.5 12.5, 24.5 14.5, 22.5 18.5 C 21 21, 17.5 22.5, 15.8 24"/>','<path d="M 7.5 18.5 L 12.2 18.5 A 4.8 4.8 0 1 1 19.8 18.5 L 24.5 18.5 M 7.5 22.5 L 24.5 22.5"/>','<path d="M 7.5 11.5 C 8.5 9.5, 10 9.5, 10 12 L 10 21 M 10 13 C 10 9.5, 14.2 9.5, 14.2 13 L 14.2 21 M 14.2 13 C 14.2 9.5, 18.4 9.5, 18.4 13 L 18.4 20 C 18.4 23, 21.5 23, 24 19.5 M 21.2 19.2 L 24.2 19.2 L 24.2 22.2"/>','<path d="M 8.5 23.5 L 23.5 8.5 M 16.5 8.5 L 23.5 8.5 L 23.5 15.5 M 11.5 14.5 L 17.5 20.5"/>','<path d="M 7.5 11.5 L 10 10 L 13.2 20.5 L 16.8 11.5 C 18 9, 21.5 9.5, 21.5 13.5 C 21.5 18, 24.2 21, 21 23.5 C 18.5 25, 16.2 23, 17.2 20.5 C 18.2 18.5, 21.5 18.8, 24 21"/>','<path d="M 7.5 14.5 L 10.5 11.5 L 13.2 14.5 L 16 11.5 L 18.8 14.5 L 21.5 11.5 L 24.5 14.5 M 7.5 20.5 L 10.5 17.5 L 13.2 20.5 L 16 17.5 L 18.8 20.5 L 21.5 17.5 L 24.5 20.5"/>','<path d="M 10 8.5 C 14.5 12.5, 14.5 19.5, 10 23.5 M 22 8.5 C 17.5 12.5, 17.5 19.5, 22 23.5 M 7.5 16 L 24.5 16"/>'];

  const polar = (r, deg) => ({ x: CX + r * Math.cos(deg * Math.PI / 180), y: CY + r * Math.sin(deg * Math.PI / 180) });
  const toSVG = (lng, asc) => (((asc - lng + 180) % 360) + 360) % 360;
  const chordCol = (a) => a.pol === 'harm' ? '#34D399' : (a.pol === 'intense' ? '#C9A96E' : '#FB7185');

  function sectorArc(r1, r2, a1, a2) {
    const span = ((a1 - a2) + 360) % 360, lg = span > 180 ? 1 : 0;
    const p1 = polar(r1, a1), p2 = polar(r2, a1), p3 = polar(r2, a2), p4 = polar(r1, a2);
    return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} A ${r2} ${r2} 0 ${lg} 0 ${p3.x.toFixed(1)} ${p3.y.toFixed(1)} L ${p4.x.toFixed(1)} ${p4.y.toFixed(1)} A ${r1} ${r1} 0 ${lg} 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Z`;
  }

  function relaxBoxes(items, minX, minY) {
    for (let pass = 0; pass < 90; pass++) {
      let moved = false;
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const a = polar(items[i].r, items[i].sa), b = polar(items[j].r, items[j].sa);
        if (Math.abs(a.x - b.x) < minX && Math.abs((a.y + 4.5) - (b.y + 4.5)) < minY) {
          let d = ((items[j].sa - items[i].sa + 540) % 360) - 180;
          if (Math.abs(d) < 0.01) d = (i % 2 === 0) ? 1 : -1;
          const step = d >= 0 ? 1.1 : -1.1;
          items[i].sa = (items[i].sa - step + 360) % 360;
          items[j].sa = (items[j].sa + step + 360) % 360;
          moved = true;
        }
      }
      if (!moved) break;
    }
    return items.map((p) => ({ ...p, ...polar(p.r, p.sa) }));
  }

  function placeNoCollide(list, asc, levels) {
    const items = list.map((p) => ({ ...p, trueSa: toSVG(p.lon, asc), sa: toSVG(p.lon, asc), r: levels[0] })).sort((a, b) => a.trueSa - b.trueSa);
    const chosen = [];
    items.forEach((it) => {
      let bestR = levels[0], bestMin = -1;
      levels.forEach((lv) => {
        const pt = polar(lv, it.sa);
        let mn = 9999;
        chosen.forEach((c) => { const cp = polar(c.r, c.sa); mn = Math.min(mn, Math.hypot(pt.x - cp.x, pt.y - cp.y)); });
        if (mn > bestMin) { bestMin = mn; bestR = lv; }
      });
      it.r = bestR; chosen.push(it);
    });
    return relaxBoxes(items, 32, 36);
  }

  function wheelFrame(sunIdx, asc, housesObj, hasTime, isBi) {
    const D = window.__SYN_V5__.wheelDefs;
    let ticks = '', signs = '', houses = '';
    for (let d = 0; d < 360; d += 5) {
      const sa = toSVG(d, asc), main = d % 30 === 0, ten = d % 10 === 0;
      const p1 = polar(R_ZIN, sa), p2 = polar(main ? R_OUT : (ten ? R_ZIN + 9 : R_ZIN + 5), sa);
      ticks += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${main ? 'rgba(201,169,110,0.42)' : 'rgba(201,169,110,0.2)'}" stroke-width="${main ? '1.2' : '0.7'}" style="pointer-events:none;"/>`;
    }
    for (let i = 0; i < 12; i++) {
      const isS = i === sunIdx, sd = D.SIGNS_DEF[i];
      const a1 = toSVG(i * 30, asc), a2 = toSVG((i + 1) * 30, asc);
      const m = polar((R_ZIN + R_OUT) / 2, toSVG(i * 30 + 15, asc));
      signs += `<g class="v5-w-hit v5-sign-hit" tabindex="0" data-wtype="sign" data-wtitle="Znak: ${esc(sd[0])}" data-wmeta="${esc(sd[1])}" data-wdesc="${esc(sd[2])}" data-wcol="#E8D399" data-wx="${(m.x / S).toFixed(3)}" data-wy="${(m.y / S).toFixed(3)}"><path class="v5-sector-bg" d="${sectorArc(R_ZIN, R_OUT, a1, a2)}" fill="${isS ? 'rgba(201,169,110,0.16)' : 'rgba(255,255,255,0.008)'}"/><g transform="translate(${(m.x - 11.2).toFixed(1)},${(m.y - 11.2).toFixed(1)}) scale(0.7)" fill="none" stroke="${isS ? '#F5E4A0' : '#D9BC78'}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none;">${PATHS[i]}</g></g>`;
    }
    if (hasTime && housesObj && housesObj.cusps) {
      for (let h = 1; h <= 12; h++) {
        const cLon = housesObj.cusps[h] || 0, nLon = housesObj.cusps[h === 12 ? 1 : h + 1] || 0, ax = [1, 4, 7, 10].includes(h);
        const a1 = toSVG(cLon, asc), a2 = toSVG(nLon, asc), hd = D.HOUSES_DEF[h - 1];
        const mid = (cLon + ((nLon - cLon + 360) % 360) / 2) % 360, pm = polar(74, toSVG(mid, asc));
        const p1 = polar(R_HIN, a1), p2 = polar(ax ? R_OUT : R_ZIN, a1);
        houses += `<g class="v5-w-hit v5-house-hit" tabindex="0" data-wtype="house" data-wtitle="${esc(hd[0])} — ${esc(hd[1])}" data-wmeta="Sektor ${ROMAN[h - 1]}" data-wdesc="${esc(hd[2])}" data-wcol="#C9A96E" data-wx="${(pm.x / S).toFixed(3)}" data-wy="${(pm.y / S).toFixed(3)}"><path class="v5-sector-bg" d="${sectorArc(R_HIN, R_IN, a1, a2)}" fill="rgba(255,255,255,0.015)" stroke="rgba(201,169,110,0.22)" stroke-width="0.65"/><text x="${pm.x.toFixed(1)}" y="${(pm.y + 3.5).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="rgba(232,211,153,0.78)" font-family="JetBrains Mono,monospace" style="pointer-events:none;">${ROMAN[h - 1]}</text></g><line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${ax ? 'rgba(201,169,110,0.58)' : 'rgba(201,169,110,0.16)'}" stroke-width="${ax ? '1.4' : '0.65'}" style="pointer-events:none;"/>`;
      }
      [['AC', housesObj.asc], ['DC', housesObj.dsc], ['MC', housesObj.mc], ['IC', housesObj.ic]].forEach(([lbl, lon]) => {
        const p = polar(R_OUT + 18, toSVG(lon, asc)), ad = D.AXES_DEF[lbl];
        houses += `<g class="v5-w-hit v5-axis-hit" tabindex="0" data-wtype="axis" data-wtitle="${esc(ad[0])}" data-wmeta="Oś główna horoskopu" data-wdesc="${esc(ad[1])}" data-wcol="#F5E4A0" data-wx="${(p.x / S).toFixed(3)}" data-wy="${(p.y / S).toFixed(3)}"><rect x="${(p.x - 14).toFixed(1)}" y="${(p.y - 9).toFixed(1)}" width="28" height="18" rx="6" fill="rgba(16,16,24,0.92)" stroke="rgba(201,169,110,0.65)" stroke-width="1"/><text x="${p.x.toFixed(1)}" y="${(p.y + 3.8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#F5E4A0" font-family="JetBrains Mono,monospace" style="pointer-events:none;">${lbl}</text></g>`;
      });
    }
    const divRing = isBi ? `<circle cx="${CX}" cy="${CY}" r="${R_DIV}" fill="none" stroke="rgba(201,169,110,0.22)" stroke-width="0.9" stroke-dasharray="3,4" style="pointer-events:none;"/>` : '';
    return `<circle cx="${CX}" cy="${CY}" r="${R_OUT}" fill="rgba(13,13,18,0.94)" stroke="rgba(201,169,110,0.5)" stroke-width="1.5"/><circle cx="${CX}" cy="${CY}" r="${R_ZIN}" fill="rgba(255,255,255,0.015)" stroke="rgba(201,169,110,0.34)" stroke-width="1"/>${signs}${ticks}${divRing}<circle cx="${CX}" cy="${CY}" r="${R_IN}" fill="rgba(10,10,15,0.95)" stroke="rgba(255,255,255,0.16)" stroke-width="1"/><circle cx="${CX}" cy="${CY}" r="${R_HIN}" fill="rgba(8,8,12,0.98)" stroke="rgba(201,169,110,0.2)" stroke-width="0.8"/>${houses}`;
  }

  function planetNode(p, accent, owner, rimR) {
    const D = window.__SYN_V5__.wheelDefs;
    const glyph = p.key === 'jupiter'
      ? `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) translate(-0.9,-0.9) scale(0.8)" style="pointer-events:none;"><path d="M-5,-4 C-5,-8 1,-8 1,-4 C1,1 -5,1 -5,4 L7,4 M3,-4 L3,10" stroke="${accent}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`
      : `<text x="${p.x.toFixed(1)}" y="${(p.y + 4.2).toFixed(1)}" text-anchor="middle" font-size="12.5" fill="${accent}" font-family="Arial,'Segoe UI Symbol',sans-serif" font-weight="700" style="pointer-events:none;">${esc(p.short)}</text>`;
    const rim = polar(rimR, p.trueSa), tk = polar(rimR - 4, p.trueSa), ct = polar((rimR + p.r) / 2, p.trueSa);
    const meta = `${p.sign} ${p.fmt}${p.house ? ` • ${p.house}. dom` : ''}${p.isRx ? ' • Rx' : ''} • ${p.condition.digLabel}`;
    const desc = D.PLANETS_DEF[p.key] || 'Kluczowy punkt w strukturze kosmogramu.';
    return `<line x1="${rim.x.toFixed(1)}" y1="${rim.y.toFixed(1)}" x2="${tk.x.toFixed(1)}" y2="${tk.y.toFixed(1)}" stroke="${accent}" stroke-opacity="0.52" stroke-width="0.95" style="pointer-events:none;"/><path d="M ${tk.x.toFixed(1)} ${tk.y.toFixed(1)} Q ${ct.x.toFixed(1)} ${ct.y.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="0.75" stroke-dasharray="2,2" style="pointer-events:none;"/><g class="v5-w-hit v5-planet-hit" tabindex="0" data-wtype="planet" data-wtitle="${esc(owner)}: ${esc(p.label)}" data-wmeta="${esc(meta)}" data-wdesc="${esc(desc)}" data-wcol="${accent}" data-wx="${(p.x / S).toFixed(3)}" data-wy="${(p.y / S).toFixed(3)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="12" fill="#0D0D12" stroke="${accent}" stroke-width="1.45" class="syn-node-circle"/>${glyph}<rect x="${(p.x - 13.5).toFixed(1)}" y="${(p.y + 12.2).toFixed(1)}" width="27" height="10.2" rx="4.5" fill="#151520" stroke="rgba(201,169,110,0.45)" stroke-width="0.65"/><text x="${p.x.toFixed(1)}" y="${(p.y + 19.6).toFixed(1)}" text-anchor="middle" font-size="7.1" fill="#E8D399" font-family="JetBrains Mono,monospace" font-weight="600" style="pointer-events:none;">${p.deg}°${p.isRx ? 'R' : ''}</text></g>`;
  }

  function aspectLine(a, p1, p2, titlePrefix, ownerLabel) {
    const D = window.__SYN_V5__.wheelDefs, col = chordCol(a);
    const mx = ((p1.x + p2.x) / 2 / S).toFixed(3), my = ((p1.y + p2.y) / 2 / S).toFixed(3);
    const meta = `${ownerLabel} • ${a.sym} ${a.name} • orb ${a.orb.toFixed(1)}°${a.isPartile ? ' ✦' : ''}`;
    return `<g class="v5-w-hit v5-asp-hit" tabindex="0" data-wtype="aspect" data-wtitle="${esc(titlePrefix)}: ${esc(a.aLabel)} ${a.sym} ${esc(a.bLabel)}" data-wmeta="${esc(meta)}" data-wdesc="${esc(D.ASPECTS_DEF[a.key] || '')}" data-wcol="${col}" data-wx="${mx}" data-wy="${my}"><line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="transparent" stroke-width="12"/><line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${col}" stroke-opacity="${a.isPartile ? '0.94' : '0.62'}" stroke-width="${a.isPartile ? '2' : '1.15'}" class="syn-aspect-visible-line"${a.pol === 'tens' ? ' stroke-dasharray="3.5,2.5"' : ''} style="pointer-events:none;"/></g>`;
  }

  function renderSingleDarkWheel(chart, natalAsps, ownerName, accent) {
    const asc = chart.hasTime ? chart.houses.asc : 0;
    const placed = placeNoCollide(Object.values(chart.bodies).filter((p) => p.key !== 'chiron'), asc, [202, 166, 130]);
    const pMap = Object.fromEntries(placed.map((p) => [p.key, p]));
    const chords = natalAsps.filter((a) => a.orb <= 5 && pMap[a.aKey] && pMap[a.bKey]).slice(0, 18).map((a) => aspectLine(a, polar(R_HIN - 2, pMap[a.aKey].trueSa), polar(R_HIN - 2, pMap[a.bKey].trueSa), 'Aspekt natalny', ownerName)).join('');
    return `<svg class="v5-dark-wheel-svg v5-wheel-svg" viewBox="0 0 ${S} ${S}" role="img" aria-label="Koło kosmogramu: ${esc(ownerName)}">${wheelFrame(chart.bodies.sun.signIdx, asc, chart.houses, chart.hasTime, false)}${chords}${placed.map((p) => planetNode(p, accent, ownerName, R_ZIN)).join('')}</svg>`;
  }

  function renderSynastryDarkBiWheel(chartA, chartB, synAsps, nameA, nameB) {
    const asc = chartA.hasTime ? chartA.houses.asc : (chartB.hasTime ? chartB.houses.asc : 0);
    const hasT = chartA.hasTime || chartB.hasTime, hObj = chartA.hasTime ? chartA.houses : (chartB.hasTime ? chartB.houses : null);
    const listA = placeNoCollide(Object.values(chartA.bodies).filter((p) => p.key !== 'chiron'), asc, [134, 108]);
    const listB = placeNoCollide(Object.values(chartB.bodies).filter((p) => p.key !== 'chiron'), asc, [208, 180]);
    relaxBoxes(listA.concat(listB), 30, 34);
    const mA = Object.fromEntries(listA.map((p) => [p.key, p])), mB = Object.fromEntries(listB.map((p) => [p.key, p]));
    const chords = synAsps.filter((a) => a.orb <= 5 && mA[a.aKey] && mB[a.bKey]).slice(0, 22).map((a) => aspectLine(a, polar(R_HIN - 2, mA[a.aKey].trueSa), polar(R_HIN - 2, mB[a.bKey].trueSa), 'Aspekt synastrii', `${nameA} × ${nameB}`)).join('');
    return `<svg class="v5-dark-wheel-svg v5-wheel-svg" viewBox="0 0 ${S} ${S}" role="img" aria-label="Koło synastrii: ${esc(nameA)} i ${esc(nameB)}">${wheelFrame(chartA.bodies.sun.signIdx, asc, hObj, hasT, true)}${chords}${listA.map((p) => planetNode(p, '#FAF8F5', nameA, R_DIV)).join('')}${listB.map((p) => planetNode(p, '#C9A96E', nameB, R_ZIN)).join('')}</svg>`;
  }

  function renderAuditBar(res, nA, nB) {
    const s = window.__SYN_V5__.settings || { houseSystem: 'auto', orbProfile: 'standard' };
    const isWS = s.houseSystem === 'WholeSign';
    const isTight = s.orbProfile === 'tight';
    const qBadge = (chart, name, tz) => chart.hasTime
      ? `<span class="v5-badge v5-b-emerald">✓ ${esc(name)}: godzina podana (${esc((tz || 'IANA').split(',')[0])})</span>`
      : `<span class="v5-badge v5-b-amber">⚠ ${esc(name)}: brak godziny • ☽ Okno 24h: ${esc(chart.moonWindow ? chart.moonWindow.rangeText : '—')}</span>`;
    return `<div id="v5-audit-bar" class="v5-audit-bar">
      <div class="v5-audit-status">
        <span class="v5-audit-lbl">Audyt danych:</span>
        ${qBadge(res.chartA, nA, (res.dRef && res.dRef.cA && res.dRef.cA.tzLabel) || 'IANA')}
        ${qBadge(res.chartB, nB, (res.dRef && res.dRef.cB && res.dRef.cB.tzLabel) || 'IANA')}
      </div>
      <div class="v5-audit-ctrls">
        <span class="v5-audit-lbl">Domy:</span>
        <button type="button" class="v5-pill${!isWS ? ' is-active' : ''}" data-hs="Placidus">Placidus</button>
        <button type="button" class="v5-pill${isWS ? ' is-active' : ''}" data-hs="WholeSign">Whole Sign</button>
        <span class="v5-audit-lbl" style="margin-left:0.35rem;">Orby:</span>
        <button type="button" class="v5-pill${!isTight ? ' is-active' : ''}" data-orb="standard">Standardowe</button>
        <button type="button" class="v5-pill${isTight ? ' is-active' : ''}" data-orb="tight">Ścisłe</button>
      </div>
    </div>`;
  }

  function mountThreeWheelsPrePaywall(root, res, d, onSettingsChange) {
    root.querySelectorAll('.v5-wheels-triad-top, #v5-audit-bar').forEach((el) => el.remove());
    res.dRef = d;
    const nA = String(d.rawNameA || d.nameA || 'Osoba 1'), nB = String(d.rawNameB || d.nameB || 'Osoba 2');
    const oldBox = document.getElementById('syn-wheel-container');
    if (oldBox && oldBox.parentNode) {
      const cleanBox = oldBox.cloneNode(false);
      cleanBox.className = 'syn-wheel-container v5-wheel-stage';
      cleanBox.setAttribute('data-bar', 'syn-wheel-active-info');
      cleanBox.innerHTML = `${renderSynastryDarkBiWheel(res.chartA, res.chartB, res.synAB, nA, nB)}<div class="v5-wheel-tooltip" style="display:none;" aria-live="polite"></div>`;
      oldBox.parentNode.replaceChild(cleanBox, oldBox);
      cleanBox.closest('.syn-grid-2')?.classList.add('v5-syn-wheel-grid');
    }
    const cardHtml = (chart, nat, name, tag, id, dot) => `<div class="v5-card v5-wheel-card-dark"><div class="v5-tag" style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;"><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${dot};margin-right:6px;"></i>${tag} • ${esc(name)}</span><span style="opacity:0.75;">${chart.hasTime ? esc(chart.houses.sys) : 'Bez godziny'}</span></div><div style="text-align:center;font-size:0.8rem;color:rgba(250,248,245,0.78);margin-bottom:0.65rem;">☉ <strong>${esc(chart.bodies.sun.sign)}</strong> &bull; ☽ <strong>${esc(chart.bodies.moon.sign)}</strong>${chart.hasTime ? ` &bull; ASC <strong>${esc(window.__SYN_V5__.core.SIGNS[Math.floor(chart.houses.asc / 30)])}</strong>` : ''}</div><div class="v5-dark-wheel-wrap v5-wheel-stage" data-bar="${id}">${renderSingleDarkWheel(chart, nat, name, dot)}<div class="v5-wheel-tooltip" style="display:none;" aria-live="polite"></div></div><div id="${id}" class="v5-iw-readout">Najedź na znak, planetę, dom, oś lub linię aspektu, aby zobaczyć definicję.</div></div>`;
    const row = document.createElement('div');
    row.className = 'v5-wheels-triad-top';
    row.innerHTML = `${renderAuditBar(res, nA, nB)}<div class="v5-grid-2 v5-wheels-triad">${cardHtml(res.chartA, res.natalA, nA, 'KOŁO I (OSOBA 1)', 'v5-iw-bar-a', '#FAF8F5')}${cardHtml(res.chartB, res.natalB, nB, 'KOŁO II (OSOBA 2)', 'v5-iw-bar-b', '#C9A96E')}</div><div class="v5-triad-arrow">▼ &nbsp; KOŁO III: SYNASTRIA (${esc(nA.toUpperCase())} × ${esc(nB.toUpperCase())}) I RUBRYKA PARY &nbsp; ▼</div>`;
    const wheelCard = document.getElementById('syn-wheel-container')?.closest('.syn-card');
    if (wheelCard && wheelCard.parentNode) wheelCard.parentNode.insertBefore(row, wheelCard);
    row.querySelectorAll('#v5-audit-bar [data-hs]').forEach((btn) => btn.addEventListener('click', () => {
      window.__SYN_V5__.settings.houseSystem = btn.getAttribute('data-hs');
      if (typeof onSettingsChange === 'function') onSettingsChange();
    }));
    row.querySelectorAll('#v5-audit-bar [data-orb]').forEach((btn) => btn.addEventListener('click', () => {
      window.__SYN_V5__.settings.orbProfile = btn.getAttribute('data-orb');
      if (typeof onSettingsChange === 'function') onSettingsChange();
    }));
    window.__SYN_V5__.wheelDefs?.bindWheelTooltips(root);
  }

  window.__SYN_V5__.threeWheels = { renderSingleDarkWheel, renderSynastryDarkBiWheel, mountThreeWheelsPrePaywall };
})();

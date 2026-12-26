/**
 * SILNIK ASTRONOMICZNY I WIZUALNY: KALKULATOR FAZ KSIĘŻYCA DNIA NARODZIN
 * Oblicza długości ekliptyczne Słońca i Księżyca (Meeus ELP2000), kąt fazy ψ,
 * % oświetlenia tarczy, wiek Księżyca oraz indeks dopełnienia pary.
 */

(function () {
  'use strict';

  const ZODIAC_SIGNS = [
    'Baran', 'Byk', 'Bliźnięta', 'Rak', 'Lew', 'Panna',
    'Waga', 'Skorpion', 'Strzelec', 'Koziorożec', 'Wodnik', 'Ryby'
  ];

  function norm360(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function d2r(deg) {
    return (deg * Math.PI) / 180;
  }

  function toJulianDay(dateStr, timeStr) {
    const parts = (dateStr || '1996-06-15').split('-').map(Number);
    const tParts = (timeStr || '12:00').split(':').map(Number);
    let Y = parts[0] || 1996;
    let M = parts[1] || 6;
    const D = (parts[2] || 15) + ((tParts[0] || 12) + (tParts[1] || 0) / 60 - 1) / 24;
    if (M <= 2) {
      Y -= 1;
      M += 12;
    }
    const A = Math.floor(Y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + D + B - 1524.5;
  }

  function calculateLunarProfile(dateStr, timeStr) {
    const jd = toJulianDay(dateStr, timeStr);
    const T = (jd - 2451545.0) / 36525.0;

    // Słońce (długość ekliptyczna)
    const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
    const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
    const C = (1.914602 - 0.004817 * T) * Math.sin(d2r(M))
            + 0.019993 * Math.sin(d2r(2 * M))
            + 0.000289 * Math.sin(d2r(3 * M));
    const sunLon = norm360(L0 + C);

    // Księżyc (Meeus rozdział 47 — główne wyrazy okresowe ELP2000)
    const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
    const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
    const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
    const F = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T);

    let dL = 6.288774 * Math.sin(d2r(Mp))
           + 1.274027 * Math.sin(d2r(2 * D - Mp))
           + 0.658314 * Math.sin(d2r(2 * D))
           + 0.213618 * Math.sin(d2r(2 * Mp))
           - 0.185596 * Math.sin(d2r(M))
           - 0.114336 * Math.sin(d2r(2 * F))
           + 0.058793 * Math.sin(d2r(2 * D - 2 * Mp))
           + 0.057212 * Math.sin(d2r(2 * D - M - Mp))
           + 0.053320 * Math.sin(d2r(2 * D + Mp))
           + 0.045874 * Math.sin(d2r(2 * D - M))
           - 0.040923 * Math.sin(d2r(M - Mp))
           - 0.034720 * Math.sin(d2r(D))
           - 0.030383 * Math.sin(d2r(M + Mp));

    const moonLon = norm360(Lp + dL);
    const phaseAngle = norm360(moonLon - sunLon); // 0 = Nów, 180 = Pełnia
    const illumFraction = (1 - Math.cos(d2r(phaseAngle))) / 2;
    const illuminationPct = Math.round(illumFraction * 1000) / 10;
    const lunarAgeDays = Math.round((phaseAngle / 360) * 29.53059 * 10) / 10;

    const moonSignIdx = Math.floor(moonLon / 30) % 12;
    const sunSignIdx = Math.floor(sunLon / 30) % 12;
    const moonDeg = Math.floor(moonLon % 30);
    const sunDeg = Math.floor(sunLon % 30);

    const phases = (window.MOON_PHASE_DATA && window.MOON_PHASE_DATA.phases) || [];
    const phaseIndex = Math.min(7, Math.floor(norm360(phaseAngle + 22.5) / 45) % 8);
    const phaseObj = phases[phaseIndex] || phases[0];

    return {
      dateStr,
      timeStr: timeStr || '12:00',
      sunLon,
      moonLon,
      phaseAngle,
      illumFraction,
      illuminationPct,
      lunarAgeDays,
      moonSign: ZODIAC_SIGNS[moonSignIdx],
      moonDeg,
      sunSign: ZODIAC_SIGNS[sunSignIdx],
      sunDeg,
      phaseIndex,
      phase: phaseObj
    };
  }
  /**
   * Zwraca ścieżkę SVG oświetlonej części tarczy Księżyca o promieniu R w punkcie (cx, cy)
   * dla dowolnego kąta fazy ψ ∈ [0, 360).
   */
  function getTerminatorPath(cx, cy, R, phaseAngle) {
    const psi = norm360(phaseAngle);
    if (psi < 1.5 || psi > 358.5) {
      return ''; // Nów (prawie pełny cień)
    }
    if (Math.abs(psi - 180) < 1.5) {
      return `M ${cx} ${cy - R} A ${R} ${R} 0 1 1 ${cx} ${cy + R} A ${R} ${R} 0 1 1 ${cx} ${cy - R} Z`;
    }

    const isWaxing = psi < 180;
    const cosPsi = Math.cos(d2r(psi));
    const rx = Math.max(0.5, Math.abs(cosPsi) * R);

    // Półokrąg zewnętrzny (prawy dla przybywającego, lewy dla ubywającego)
    const outerSweep = isWaxing ? 1 : 0;
    // Półelipsa terminatora od dołu (cy + R) do góry (cy - R)
    let innerSweep;
    if (isWaxing) {
      innerSweep = psi < 90 ? 0 : 1;
    } else {
      innerSweep = psi < 270 ? 0 : 1;
    }

    return `M ${cx} ${cy - R} A ${R} ${R} 0 0 ${outerSweep} ${cx} ${cy + R} A ${rx.toFixed(2)} ${R} 0 0 ${innerSweep} ${cx} ${cy - R} Z`;
  }

  const MOON_TEX_URL = '/kalkulator-faz-ksiezyca/moon-realistic.webp';

  function buildMoonSVG(phaseAngle, idPrefix, isGoldAccent) {
    const size = 200;
    const cx = 100, cy = 100, R = 84;
    const pathD = getTerminatorPath(cx, cy, R, phaseAngle);
    const glow = isGoldAccent ? 'rgba(218, 182, 108, 0.35)' : 'rgba(226, 232, 245, 0.28)';

    return `<svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="overflow:visible;filter:drop-shadow(0 0 14px ${glow})">
      <defs>
        <filter id="soft_${idPrefix}" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
        <mask id="mask_${idPrefix}">
          <rect x="0" y="0" width="${size}" height="${size}" fill="black" />
          ${pathD ? `<path d="${pathD}" fill="white" filter="url(#soft_${idPrefix})" />` : ''}
        </mask>
      </defs>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="#090A10" stroke="rgba(201,169,110,0.28)" stroke-width="1.2" />
      <image href="${MOON_TEX_URL}" x="${cx - R}" y="${cy - R}" width="${R * 2}" height="${R * 2}" opacity="0.08" />
      ${pathD ? `<g mask="url(#mask_${idPrefix})">
        <image href="${MOON_TEX_URL}" x="${cx - R}" y="${cy - R}" width="${R * 2}" height="${R * 2}" />
        ${isGoldAccent ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#D8B36A" opacity="0.28" style="mix-blend-mode:color" />` : ''}
      </g>` : ''}
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1" />
    </svg>`;
  }

  function buildCompositeMoonSVG(angleA, angleB, mergePct) {
    const size = 240;
    const cy = 120, R = 88;
    const offset = (1 - mergePct / 100) * 34;
    const cxA = 120 - offset;
    const cxB = 120 + offset;
    const pathA = getTerminatorPath(cxA, cy, R, angleA);
    const pathB = getTerminatorPath(cxB, cy, R, angleB);

    return `<svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">
      <defs>
        <filter id="comp_soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
        <mask id="comp_maskA">
          <rect x="0" y="0" width="${size}" height="${size}" fill="black" />
          ${pathA ? `<path d="${pathA}" fill="white" filter="url(#comp_soft)" />` : ''}
        </mask>
        <mask id="comp_maskB">
          <rect x="0" y="0" width="${size}" height="${size}" fill="black" />
          ${pathB ? `<path d="${pathB}" fill="white" filter="url(#comp_soft)" />` : ''}
        </mask>
      </defs>
      <circle cx="120" cy="${cy}" r="${R + 8}" fill="none" stroke="rgba(201,169,110,0.22)" stroke-dasharray="3 5" />
      <circle cx="${cxA}" cy="${cy}" r="${R}" fill="#090A10" opacity="0.9" />
      <circle cx="${cxB}" cy="${cy}" r="${R}" fill="#090A10" opacity="0.6" />
      ${pathA ? `<g mask="url(#comp_maskA)" opacity="0.92">
        <image href="${MOON_TEX_URL}" x="${cxA - R}" y="${cy - R}" width="${R * 2}" height="${R * 2}" />
      </g>` : ''}
      ${pathB ? `<g mask="url(#comp_maskB)" opacity="0.88" style="mix-blend-mode:screen">
        <image href="${MOON_TEX_URL}" x="${cxB - R}" y="${cy - R}" width="${R * 2}" height="${R * 2}" />
        <circle cx="${cxB}" cy="${cy}" r="${R}" fill="#D8B36A" opacity="0.32" style="mix-blend-mode:color" />
      </g>` : ''}
      <circle cx="120" cy="${cy}" r="${R}" fill="none" stroke="rgba(201,169,110,0.55)" stroke-width="1.5" />
    </svg>`;
  }
  function computeSoulmateMetrics(moonA, moonB) {
    const a1 = moonA.phaseAngle;
    const a2 = moonB.phaseAngle;
    let angleDiff = Math.abs(a1 - a2);
    if (angleDiff > 180) angleDiff = 360 - angleDiff;

    // Numeryczna integracja oświetlenia złożonej tarczy po 360 południkach
    let litUnionBins = 0;
    const N = 180;
    for (let i = 0; i < N; i++) {
      const lon = -90 + (180 * (i + 0.5)) / N; // widoczna półkula [-90, +90]
      const litA = isMeridianLit(lon, a1);
      const litB = isMeridianLit(lon, a2);
      if (litA || litB) litUnionBins++;
    }
    const unionCoveragePct = Math.round((litUnionBins / N) * 100);

    // Indeks Dopełnienia Tarczy (uwzględnia opozycję faz 180° + rezonans znaków Księżyca)
    const oppositionCloseness = 1 - Math.abs(180 - angleDiff) / 180; // 1.0 gdy różnica 180°
    const twinCloseness = 1 - angleDiff / 180; // 1.0 gdy ta sama faza

    let compositeKey = 'quarter_bridge';
    if (angleDiff >= 135 && ((a1 < 180 && a2 >= 180) || (a2 < 180 && a1 >= 180))) {
      compositeKey = 'yin_yang_full';
    } else if (angleDiff <= 32) {
      compositeKey = 'twin_phase';
    } else if ((moonA.illumFraction < 0.2 && moonB.illumFraction > 0.8) || (moonB.illumFraction < 0.2 && moonA.illumFraction > 0.8)) {
      compositeKey = 'axis_new_full';
    } else if (moonA.illumFraction > 0.68 && moonB.illumFraction > 0.68) {
      compositeKey = 'double_luminance';
    } else if (moonA.illumFraction < 0.35 && moonB.illumFraction < 0.35) {
      compositeKey = 'crescent_sanctuary';
    }

    // Wyliczenie uczciwego, zróżnicowanego wyniku rezonansu (62% – 99%)
    const baseHarmony = Math.max(oppositionCloseness * 96, twinCloseness * 91, (unionCoveragePct / 100) * 94);
    const signDiff = Math.abs(ZODIAC_SIGNS.indexOf(moonA.moonSign) - ZODIAC_SIGNS.indexOf(moonB.moonSign));
    const signMod = (signDiff === 4 || signDiff === 8 || signDiff === 6 || signDiff === 2 || signDiff === 10) ? 5 : (signDiff === 0 ? 4 : -2);
    const resonanceScore = Math.min(99, Math.max(62, Math.round(baseHarmony * 0.65 + unionCoveragePct * 0.3 + signMod)));

    const composites = (window.MOON_PHASE_DATA && window.MOON_PHASE_DATA.composites) || {};
    return {
      angleDiff: Math.round(angleDiff),
      unionCoveragePct,
      resonanceScore,
      compositeKey,
      composite: composites[compositeKey] || composites.quarter_bridge
    };
  }

  function isMeridianLit(lonDeg, phaseAngle) {
    const psi = norm360(phaseAngle);
    if (psi <= 1 || psi >= 359) return false;
    if (Math.abs(psi - 180) <= 1) return true;
    const termLon = psi < 180 ? 90 - psi : 270 - psi;
    if (psi < 180) {
      return lonDeg >= termLon;
    } else {
      return lonDeg <= termLon;
    }
  }
  function drawCanvasMoon(ctx, cx, cy, R, phaseAngle, isGold) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = '#12141E';
    ctx.fill();
    ctx.strokeStyle = 'rgba(201, 169, 110, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const psi = norm360(phaseAngle);
    if (psi > 1.5 && psi < 358.5) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const steps = 160;
      const grad = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.1, cx, cy, R);
      if (isGold) {
        grad.addColorStop(0, '#FFF5DC');
        grad.addColorStop(0.7, '#E0BD7C');
        grad.addColorStop(1, '#9E7B3B');
      } else {
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.75, '#D5DCEE');
        grad.addColorStop(1, '#8D98B3');
      }
      ctx.fillStyle = grad;

      for (let i = 0; i < steps; i++) {
        const y = cy - R + (2 * R * i) / steps;
        const dy = (y - cy) / R;
        const halfChord = Math.sqrt(Math.max(0, 1 - dy * dy)) * R;
        const termX = Math.cos(d2r(psi)) * halfChord;
        let xStart, xEnd;
        if (psi < 180) {
          xStart = cx + termX;
          xEnd = cx + halfChord;
        } else {
          xStart = cx - halfChord;
          xEnd = cx - termX;
        }
        if (xEnd > xStart) {
          ctx.fillRect(xStart, y, xEnd - xStart, (2 * R) / steps + 1.5);
        }
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function downloadSoulmatePoster(state) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 0, 1920);
    bg.addColorStop(0, '#07070C');
    bg.addColorStop(0.5, '#10111C');
    bg.addColorStop(1, '#06060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.strokeStyle = 'rgba(201, 169, 110, 0.32)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 984, 1824);

    ctx.fillStyle = '#C9A96E';
    ctx.font = '600 24px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NEOROMANTYCZNY.PL  •  SOULMATE MOON PHASE', 540, 130);

    ctx.fillStyle = '#F4EFEA';
    ctx.font = '500 54px "Playfair Display", Georgia, serif';
    ctx.fillText(`${state.nameA}  &  ${state.nameB}`, 540, 220);

    // Dwie tarcze osobiste
    drawCanvasMoon(ctx, 310, 470, 135, state.moonA.phaseAngle, false);
    drawCanvasMoon(ctx, 770, 470, 135, state.moonB.phaseAngle, true);

    ctx.fillStyle = '#E5C384';
    ctx.font = '600 28px "Playfair Display", Georgia, serif';
    ctx.fillText(state.nameA, 310, 660);
    ctx.fillText(state.nameB, 770, 660);

    ctx.fillStyle = 'rgba(244,239,234,0.75)';
    ctx.font = '400 22px Montserrat, sans-serif';
    ctx.fillText(`${state.moonA.phase.name} (${state.moonA.illuminationPct}%)`, 310, 700);
    ctx.fillText(`${state.moonB.phase.name} (${state.moonB.illuminationPct}%)`, 770, 700);
    ctx.fillText(`Księżyc: ${state.moonA.moonSign} ${state.moonA.moonDeg}°`, 310, 735);
    ctx.fillText(`Księżyc: ${state.moonB.moonSign} ${state.moonB.moonDeg}°`, 770, 735);

    // Złożona tarcza w centrum
    ctx.save();
    drawCanvasMoon(ctx, 540, 1060, 210, state.moonA.phaseAngle, false);
    ctx.globalCompositeOperation = 'screen';
    drawCanvasMoon(ctx, 540, 1060, 210, state.moonB.phaseAngle, true);
    ctx.restore();

    ctx.fillStyle = '#C9A96E';
    ctx.font = '600 26px Montserrat, sans-serif';
    ctx.fillText(`WSPÓLNA TARCZA: ${state.metrics.unionCoveragePct}% BLASKU PEŁNI`, 540, 1355);

    ctx.fillStyle = '#F4EFEA';
    ctx.font = '600 44px "Playfair Display", Georgia, serif';
    ctx.fillText(state.metrics.composite.title.split('(')[0].trim(), 540, 1425);

    ctx.fillStyle = '#E5C384';
    ctx.font = '600 68px "Playfair Display", Georgia, serif';
    ctx.fillText(`Rezonans Nocy: ${state.metrics.resonanceScore}%`, 540, 1545);

    ctx.fillStyle = 'rgba(244,239,234,0.6)';
    ctx.font = '400 22px Montserrat, sans-serif';
    ctx.fillText('Sprawdź Wasze Księżyce: neoromantyczny.pl/kalkulator-faz-ksiezyca', 540, 1795);

    const link = document.createElement('a');
    link.download = `ksiezyce-${state.nameA.toLowerCase()}-${state.nameB.toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }
  let currentState = null;

  function pickGenderText(val, gender) {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return val[gender === 'm' ? 'm' : 'f'] || val.f || val.m || '';
  }

  function renderAppResults() {
    const nameA = (document.getElementById('nameA').value || 'Osoba 1').trim();
    const genderA = (document.getElementById('genderA')?.value === 'm') ? 'm' : 'f';
    const dateA = document.getElementById('dateA').value;
    const rawTimeA = document.getElementById('timeA').value || '';
    const timeA = rawTimeA || '12:00';

    const nameB = (document.getElementById('nameB').value || 'Osoba 2').trim();
    const genderB = (document.getElementById('genderB')?.value === 'f') ? 'f' : 'm';
    const dateB = document.getElementById('dateB').value;
    const rawTimeB = document.getElementById('timeB').value || '';
    const timeB = rawTimeB || '12:00';

    if (!dateA || !dateB) {
      return;
    }

    const moonA = calculateLunarProfile(dateA, timeA);
    const moonB = calculateLunarProfile(dateB, timeB);
    const metrics = computeSoulmateMetrics(moonA, moonB);

    currentState = { nameA, genderA, dateA, timeA, rawTimeA, nameB, genderB, dateB, timeB, rawTimeB, moonA, moonB, metrics };

    try {
      localStorage.setItem('neo_moon_last_input', JSON.stringify({
        nameA: nameA !== 'Osoba 1' ? nameA : '',
        genderA,
        dateA,
        timeA: rawTimeA,
        nameB: nameB !== 'Osoba 2' ? nameB : '',
        genderB,
        dateB,
        timeB: rawTimeB
      }));
    } catch (_e) {}

    const justUnlocked = sessionStorage.getItem('neo_just_unlocked') === 'moon_phase';
    if (justUnlocked) {
      try { sessionStorage.removeItem('neo_just_unlocked'); } catch (_e) {}
    }

    const resWrap = document.getElementById('moonResults');
    resWrap.classList.add('visible');
    if (!justUnlocked) {
      resWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (window.MoonPhasePaywall && typeof window.MoonPhasePaywall.update === 'function') {
      window.MoonPhasePaywall.update(currentState, justUnlocked);
    }
  }

  window.renderMoonUnlockedStage = function (state) {
    if (!state || !window.MoonPhasePaywall || !window.MoonPhasePaywall.isUnlocked()) return;
    const { nameA, dateA, timeA, nameB, dateB, timeB, moonA, moonB, metrics } = state;

    document.getElementById('svgMoonA').innerHTML = buildMoonSVG(moonA.phaseAngle, 'personA', false);
    document.getElementById('svgMoonB').innerHTML = buildMoonSVG(moonB.phaseAngle, 'personB', true);
    document.getElementById('svgComposite').innerHTML = buildCompositeMoonSVG(moonA.phaseAngle, moonB.phaseAngle, 100);

    const slider = document.getElementById('mergeSlider');
    if (slider) slider.value = 100;

    document.getElementById('lblNameA').textContent = nameA;
    const _mSvg = {"new_moon":"<svg width=\"1.12em\" height=\"1.12em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.3em 0 0;color:#C9A96E\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"9.2\" stroke-width=\"1.2\" stroke-dasharray=\"1.6 2.8\" opacity=\"0.72\"/><circle cx=\"16\" cy=\"16\" r=\"11.4\" stroke-width=\"0.65\" opacity=\"0.35\"/><circle cx=\"16\" cy=\"16\" r=\"1.3\" stroke=\"none\" fill=\"currentColor\" opacity=\"0.85\"/></svg>","waxing_crescent":"<svg width=\"1.12em\" height=\"1.12em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.3em 0 0;color:#C9A96E\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"9.2\" stroke-width=\"0.75\" stroke-dasharray=\"1.3 2.7\" opacity=\"0.38\"/><path d=\"M16 6.8A9.2 9.2 0 0 1 16 25.2A5.2 9.2 0 0 0 16 6.8Z\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.32\"/></svg>","first_quarter":"<svg width=\"1.12em\" height=\"1.12em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.3em 0 0;color:#C9A96E\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"9.2\" stroke-width=\"0.75\" stroke-dasharray=\"1.3 2.7\" opacity=\"0.38\"/><path d=\"M16 6.8A9.2 9.2 0 0 1 16 25.2V6.8Z\" stroke-width=\"1.55\" fill=\"currentColor\" fill-opacity=\"0.34\"/></svg>","waxing_gibbous":"<svg width=\"1.12em\" height=\"1.12em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.3em 0 0;color:#C9A96E\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"9.2\" stroke-width=\"0.75\" stroke-dasharray=\"1.3 2.7\" opacity=\"0.38\"/><path d=\"M16 6.8A9.2 9.2 0 0 1 16 25.2A4.4 9.2 0 0 1 16 6.8Z\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.34\"/></svg>","full_moon":"<svg width=\"1.12em\" height=\"1.12em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.3em 0 0;color:#C9A96E\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"8.6\" stroke-width=\"1.65\" fill=\"currentColor\" fill-opacity=\"0.28\"/><path d=\"M12 12.2a5.8 5.8 0 0 1 6.2-1.2\" stroke-width=\"0.85\" opacity=\"0.65\"/><path d=\"M16 4.2v1.6M16 26.2v1.6M4.2 16h1.6M26.2 16h1.6\" stroke-width=\"0.95\" opacity=\"0.7\"/></svg>","waning_gibbous":"<svg width=\"1.12em\" height=\"1.12em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.3em 0 0;color:#C9A96E\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"9.2\" stroke-width=\"0.75\" stroke-dasharray=\"1.3 2.7\" opacity=\"0.38\"/><path d=\"M16 6.8A9.2 9.2 0 0 0 16 25.2A4.4 9.2 0 0 0 16 6.8Z\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.34\"/></svg>","last_quarter":"<svg width=\"1.12em\" height=\"1.12em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.3em 0 0;color:#C9A96E\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"9.2\" stroke-width=\"0.75\" stroke-dasharray=\"1.3 2.7\" opacity=\"0.38\"/><path d=\"M16 6.8A9.2 9.2 0 0 0 16 25.2V6.8Z\" stroke-width=\"1.55\" fill=\"currentColor\" fill-opacity=\"0.34\"/></svg>","waning_crescent":"<svg width=\"1.12em\" height=\"1.12em\" viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:inline-block;vertical-align:-0.18em;flex-shrink:0;margin:0 0.3em 0 0;color:#C9A96E\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"9.2\" stroke-width=\"0.75\" stroke-dasharray=\"1.3 2.7\" opacity=\"0.38\"/><path d=\"M16 6.8A9.2 9.2 0 0 0 16 25.2A5.2 9.2 0 0 1 16 6.8Z\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.32\"/></svg>"};
    const _esc = (x) => String(x || '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
    document.getElementById('lblPhaseA').innerHTML = (_mSvg[moonA.phase.id] || '') + _esc(moonA.phase.name);
    document.getElementById('lblMetaA').textContent = `Oświetlenie: ${moonA.illuminationPct}% • Księżyc: ${moonA.moonSign} ${moonA.moonDeg}° • Słońce: ${moonA.sunSign}`;

    document.getElementById('lblNameB').textContent = nameB;
    document.getElementById('lblPhaseB').innerHTML = (_mSvg[moonB.phase.id] || '') + _esc(moonB.phase.name);
    document.getElementById('lblMetaB').textContent = `Oświetlenie: ${moonB.illuminationPct}% • Księżyc: ${moonB.moonSign} ${moonB.moonDeg}° • Słońce: ${moonB.sunSign}`;

    document.getElementById('valResonance').textContent = `${metrics.resonanceScore}%`;
    document.getElementById('valUnionLight').textContent = `${metrics.unionCoveragePct}%`;
    document.getElementById('valAngleDiff').textContent = `${metrics.angleDiff}°`;

    // Archetyp Pary (zwięzły opis wyniku)
    document.getElementById('compBadge').textContent = metrics.composite.badge;
    document.getElementById('compTitle').textContent = metrics.composite.title;
    document.getElementById('compBody').innerHTML = `
      <p>${metrics.composite.summary}</p>
      <p><strong>W praktyce:</strong> ${metrics.composite.advice}</p>
    `;

    // Krótkie portrety obu osób (z odmianą m/k)
    const signDataA = (window.MOON_PHASE_DATA.moonSigns && window.MOON_PHASE_DATA.moonSigns[moonA.moonSign]) || {};
    const signDataB = (window.MOON_PHASE_DATA.moonSigns && window.MOON_PHASE_DATA.moonSigns[moonB.moonSign]) || {};
    const gA = state.genderA === 'm' ? 'm' : 'f';
    const gB = state.genderB === 'f' ? 'f' : 'm';

    document.getElementById('cardTitleA').textContent = `${nameA} — ${moonA.phase.name}`;
    document.getElementById('cardBodyA').innerHTML = `
      <p>${pickGenderText(moonA.phase.loveStyle, gA)}</p>
      <p><strong>Księżyc w znaku ${moonA.moonSign}:</strong> ${pickGenderText(signDataA.need, gA)}</p>
    `;

    document.getElementById('cardTitleB').textContent = `${nameB} — ${moonB.phase.name}`;
    document.getElementById('cardBodyB').innerHTML = `
      <p>${pickGenderText(moonB.phase.loveStyle, gB)}</p>
      <p><strong>Księżyc w znaku ${moonB.moonSign}:</strong> ${pickGenderText(signDataB.need, gB)}</p>
    `;

    // Dynamiczne przekazanie danych pary wprost do Synastrii (jednorazowy handoff przez sessionStorage, bez PII w URL)
    try {
      const synState = {
        nameA: nameA !== 'Osoba 1' ? nameA : '',
        genderA: gA,
        dateA: dateA,
        timeA: state.rawTimeA || '',
        cityA: '',
        nameB: nameB !== 'Osoba 2' ? nameB : '',
        genderB: gB,
        dateB: dateB,
        timeB: state.rawTimeB || '',
        cityB: ''
      };
      sessionStorage.setItem('neo_moon_to_synastry', JSON.stringify(synState));
      localStorage.setItem('neoromantyczny_synastry_v5', JSON.stringify(synState));
    } catch (e) {}

    const q = new URLSearchParams();
    q.set('autoscroll', '1');
    const qs = q.toString();
    const synUrl = qs ? `/kalkulator-synastrii/?${qs}` : `/kalkulator-synastrii/`;

    const synLink = document.getElementById('synastryCrossLink');
    if (synLink) synLink.href = synUrl;

    const synCtaTitle = document.getElementById('synastryCtaTitle');
    if (synCtaTitle) {
      synCtaTitle.textContent = `Księżyce ${nameA} (${moonA.moonSign}) i ${nameB} (${moonB.moonSign}) to dopiero połowa obrazu`;
    }

    const synCtaText = document.getElementById('synastryCtaText');
    if (synCtaText) {
      synCtaText.textContent = `Sam Księżyc daje Wam ${metrics.resonanceScore}% rezonansu i pokazuje jedynie małą cząstkę Waszych złożonych osobowości. O trwałości Waszej relacji decydują jednak Wenus, Mars, Saturn i Lilith. Zapłacone tu 17 zł odliczy się automatycznie od pełnego, 7-rozdziałowego Raportu Synastrii (50 zł zamiast 67 zł).`;
    }
  };

  function setGenderValue(targetId, val) {
    const inp = document.getElementById(targetId);
    if (inp) inp.value = val;
    document.querySelectorAll(`.gender-btn[data-target="${targetId}"]`).forEach((b) => {
      b.classList.toggle('is-active', b.dataset.val === val);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.gender-btn').forEach((btn) => {
      btn.addEventListener('click', function () {
        setGenderValue(btn.dataset.target, btn.dataset.val);
      });
    });

    const form = document.getElementById('moonPhaseForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        renderAppResults();
      });
    }

    const slider = document.getElementById('mergeSlider');
    if (slider) {
      slider.addEventListener('input', function () {
        if (!currentState) return;
        const pct = Number(slider.value);
        document.getElementById('svgComposite').innerHTML = buildCompositeMoonSVG(
          currentState.moonA.phaseAngle,
          currentState.moonB.phaseAngle,
          pct
        );
      });
    }

    const btnPoster = document.getElementById('btnDownloadPoster');
    if (btnPoster) {
      btnPoster.addEventListener('click', function () {
        if (currentState) downloadSoulmatePoster(currentState);
      });
    }

    // Auto-run if shared via viral URL (?dA=YYYY-MM-DD&dB=YYYY-MM-DD) — strip PII from URL immediately
    const urlP = new URLSearchParams(window.location.search);
    const dA = urlP.get('dA');
    const dB = urlP.get('dB');
    if (dA && dB) {
      const nA = urlP.get('nA');
      const nB = urlP.get('nB');
      if (nA && document.getElementById('nameA')) document.getElementById('nameA').value = nA.slice(0, 40);
      if (nB && document.getElementById('nameB')) document.getElementById('nameB').value = nB.slice(0, 40);
      if (document.getElementById('dateA')) document.getElementById('dateA').value = dA;
      if (document.getElementById('dateB')) document.getElementById('dateB').value = dB;
      try {
        ['dA', 'dB', 'nA', 'nB', 'tA', 'tB'].forEach((k) => urlP.delete(k));
        const cleanQs = urlP.toString();
        window.history.replaceState({}, '', window.location.pathname + (cleanQs ? '?' + cleanQs : '') + window.location.hash);
      } catch (_e) {}
      renderAppResults();
    } else if (sessionStorage.getItem('neo_just_unlocked') === 'moon_phase') {
      try {
        const saved = JSON.parse(localStorage.getItem('neo_moon_last_input') || 'null');
        if (saved && saved.dateA && saved.dateB) {
          if (saved.nameA && document.getElementById('nameA')) document.getElementById('nameA').value = saved.nameA;
          if (saved.nameB && document.getElementById('nameB')) document.getElementById('nameB').value = saved.nameB;
          if (document.getElementById('dateA')) document.getElementById('dateA').value = saved.dateA;
          if (document.getElementById('dateB')) document.getElementById('dateB').value = saved.dateB;
          if (saved.genderA) setGenderValue('genderA', saved.genderA);
          if (saved.genderB) setGenderValue('genderB', saved.genderB);
          if (saved.timeA && document.getElementById('timeA')) document.getElementById('timeA').value = saved.timeA;
          if (saved.timeB && document.getElementById('timeB')) document.getElementById('timeB').value = saved.timeB;
          renderAppResults();
        }
      } catch (_e) {}
    }
  });
})();

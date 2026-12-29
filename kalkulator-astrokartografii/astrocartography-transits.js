/**
 * NEOROMANTYCZNY — RAMY CZASOWE I TRANZYTY RELOKACYJNE (100% browser JS via Astronomy-Engine)
 * Liczy aktualne tranzyty na wybraną datę względem osi relokacyjnych (ASC/MC/DC/IC) i planet natalnych
 * oraz skanuje najbliższe 12 miesięcy w poszukiwaniu najlepszych okien wyjazdowych.
 */
(function () {
  const SIGNS_PL = ['Baran','Byk','Bliźnięta','Rak','Lew','Panna','Waga','Skorpion','Strzelec','Koziorożec','Wodnik','Ryby'];
  const ASPECTS = [
    { name: 'Koniunkcja', sym: '☌', angle: 0,   tone: 'strong' },
    { name: 'Sekstyl',    sym: '⚹', angle: 60,  tone: 'good'   },
    { name: 'Kwadratura', sym: '□', angle: 90,  tone: 'hard'   },
    { name: 'Trygon',     sym: '△', angle: 120, tone: 'good'   },
    { name: 'Opozycja',   sym: '☍', angle: 180, tone: 'hard'   }
  ];
  const PLANET_NAMES = [
    ['sun','Sun'], ['moon','Moon'], ['mercury','Mercury'], ['venus','Venus'], ['mars','Mars'],
    ['jupiter','Jupiter'], ['saturn','Saturn'], ['uranus','Uranus'], ['neptune','Neptune'], ['pluto','Pluto']
  ];
  const BENEFICS = new Set(['jupiter', 'venus', 'sun']);
  const MALEFICS = new Set(['saturn', 'pluto', 'mars']);

  function norm360(x) { return ((x % 360) + 360) % 360; }
  function angDiff(a, b) {
    const d = Math.abs(norm360(a) - norm360(b));
    return d > 180 ? 360 - d : d;
  }
  function svgP(k, s, c) {
    return typeof window.ACG_PLANET_SVG === 'function' ? window.ACG_PLANET_SVG(k, s, c) : k;
  }
  function fmtDate(d) {
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
  }
  function fmtMonthPL(d) {
    const m = ['Sty','Lut','Mar','Kwi','Maj','Cze','Lip','Sie','Wrz','Paź','Lis','Gru'];
    return `${m[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  }

  function calcTransitsAt(dateObj) {
    if (!window.Astronomy) return null;
    const Astro = window.Astronomy;
    const out = {};
    PLANET_NAMES.forEach(([key, name]) => {
      // Pozycje geocentryczne (bez paralaksy Księżyca) — spójne 1:1 z kołem radix i Astro-Seek
      const geoVec = Astro.GeoVector(name, dateObj, true);
      const ec = Astro.Ecliptic(geoVec);
      out[key] = norm360(ec.elon);
    });
    return out;
  }

  function findAngleAspects(transits, relocAsc, relocMc, maxOrb) {
    const angles = [
      { key: 'ASC', lon: relocAsc },
      { key: 'MC',  lon: relocMc },
      { key: 'DC',  lon: norm360(relocAsc + 180) },
      { key: 'IC',  lon: norm360(relocMc + 180) }
    ];
    const hits = [];
    Object.keys(transits).forEach(pk => {
      if (pk === 'moon') return;
      angles.forEach(ang => {
        const d = angDiff(transits[pk], ang.lon);
        ASPECTS.forEach(asp => {
          const orb = Math.abs(d - asp.angle);
          if (orb <= maxOrb) {
            hits.push({ planet: pk, target: ang.key, aspect: asp, orb });
          }
        });
      });
    });
    return hits.sort((a, b) => a.orb - b.orb);
  }

  function scan12Months(startDate, lat, lon, relocAsc, relocMc) {
    const windows = [];
    for (let i = 0; i < 12; i++) {
      const dt = new Date(Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth() + i, 15, 12, 0, 0));
      const tr = calcTransitsAt(dt, lat, lon);
      if (!tr) continue;
      const hits = findAngleAspects(tr, relocAsc, relocMc, 4.0);
      let score = 0;
      const notes = [];
      hits.forEach(h => {
        const w = (4.5 - h.orb);
        if (BENEFICS.has(h.planet) && (h.aspect.tone === 'good' || h.aspect.tone === 'strong')) {
          score += w * 2.2;
          notes.push(`${window.ACG_DATA.PLANET_META[h.planet].name} ${h.aspect.sym} ${h.target}`);
        } else if (MALEFICS.has(h.planet) && (h.aspect.tone === 'hard' || h.aspect.tone === 'strong')) {
          score -= w * 1.8;
          notes.push(`${window.ACG_DATA.PLANET_META[h.planet].name} ${h.aspect.sym} ${h.target} (!)`);
        }
      });
      windows.push({ label: fmtMonthPL(dt), dateStr: fmtDate(dt), score, notes: notes.slice(0, 3) });
    }
    const peak = windows.filter(w => w.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
    const caution = windows.filter(w => w.score < 0).sort((a, b) => a.score - b.score).slice(0, 2);
    return { peak, caution };
  }

  function addDays(dateObj, days) {
    const out = new Date(dateObj.getTime());
    out.setUTCDate(out.getUTCDate() + days);
    return out;
  }

  function scanDateRange(fromDate, toDate, lat, lon, relocAsc, relocMc, maxOrb) {
    const startMs = fromDate.getTime();
    const endMs = Math.max(startMs, toDate.getTime());
    const totalDays = Math.round((endMs - startMs) / 86400000);
    const step = totalDays <= 45 ? 1 : (totalDays <= 180 ? 2 : (totalDays <= 400 ? 4 : Math.ceil(totalDays / 100)));
    const map = new Map();

    for (let day = 0; day <= totalDays; day += step) {
      const dt = addDays(fromDate, day);
      const ds = fmtDate(dt);
      const tr = calcTransitsAt(dt, lat, lon);
      if (!tr) continue;
      const hits = findAngleAspects(tr, relocAsc, relocMc, maxOrb || 3.5);
      hits.forEach(h => {
        const key = `${h.planet}|${h.aspect.name}|${h.target}`;
        const prev = map.get(key);
        if (!prev) {
          map.set(key, {
            planet: h.planet,
            aspect: h.aspect,
            target: h.target,
            firstDate: ds,
            lastDate: ds,
            peakDate: ds,
            minOrb: h.orb
          });
        } else {
          prev.lastDate = ds;
          if (h.orb < prev.minOrb) {
            prev.minOrb = h.orb;
            prev.peakDate = ds;
          }
        }
      });
    }
    return {
      totalDays: totalDays + 1,
      hits: Array.from(map.values()).sort((a, b) => a.minOrb - b.minOrb)
    };
  }

  function parseUTCDate(ds) {
    const [y, m, d] = String(ds || '').split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  }

  function renderTimingSection(container, chart, targetCity, relocAsc, relocMc, fromDateStr, toDateStr) {
    if (!container || !window.Astronomy) return;
    const meta = window.ACG_DATA.PLANET_META;
    const today = new Date();
    const useFrom = fromDateStr || fmtDate(today);
    const dtFrom = parseUTCDate(useFrom) || new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), 12, 0, 0));
    let useTo = toDateStr || fmtDate(addDays(dtFrom, 13));
    let dtTo = parseUTCDate(useTo) || addDays(dtFrom, 13);
    if (dtTo.getTime() < dtFrom.getTime()) {
      dtTo = new Date(dtFrom.getTime());
      useTo = fmtDate(dtTo);
    }

    const isPaid = typeof window.ACG_IS_PAID === 'function' ? window.ACG_IS_PAID() : false;
    const rangeRes = scanDateRange(dtFrom, dtTo, targetCity.lat, targetCity.lon, relocAsc, relocMc, 3.6);
    const angleHits = rangeRes.hits.slice(0, 10);
    const scan = scan12Months(dtFrom, targetCity.lat, targetCity.lon, relocAsc, relocMc);
    const dayWord = rangeRes.totalDays === 1 ? 'dzień' : 'dni';

    const rowsHtml = angleHits.length
      ? angleHits.map((h, idx) => {
          const pm = meta[h.planet];
          const isGood = BENEFICS.has(h.planet) && h.aspect.tone !== 'hard';
          const isHard = MALEFICS.has(h.planet) && h.aspect.tone !== 'good';
          const badge = isGood ? '<span style="color:#34D399;">Sprzyja</span>' : (isHard ? '<span style="color:#FB7185;">Napięcie</span>' : '<span style="color:#E5C384;">Aktywne</span>');
          const lockTr = !isPaid && idx >= 2 ? 'filter:blur(5px);opacity:0.42;user-select:none;pointer-events:none;' : '';
          const spanTxt = h.firstDate === h.lastDate ? h.firstDate : `${h.firstDate} → ${h.lastDate}`;
          return `<tr style="${lockTr}">
            <td style="color:${pm.color};font-weight:600;white-space:nowrap;">${svgP(h.planet, 13, pm.color)} ${pm.name} (t)</td>
            <td>${h.aspect.sym} ${h.aspect.name}</td>
            <td style="color:#E5C384;font-weight:600;">Relok. ${h.target}</td>
            <td style="font-size:0.74rem;white-space:nowrap;">
              <div>${spanTxt}</div>
              <div style="color:rgba(201,169,110,0.78);font-size:0.66rem;">kulminacja: ${h.peakDate}</div>
            </td>
            <td>${h.minOrb.toFixed(2)}°</td>
            <td>${badge}</td>
          </tr>`;
        }).join('')
      : `<tr><td colspan="6" style="text-align:center;color:rgba(250,248,245,0.55);padding:0.9rem;">Brak ścisłych tranzytów (&le;3.6°) na osie relokacyjne w okresie ${useFrom} → ${useTo}. Wydłuż zakres dat lub sprawdź okna w skanie 12 miesięcy poniżej.</td></tr>`;

    const peakHtml = scan.peak.length
      ? scan.peak.map((w, idx) => {
          const lk = !isPaid && idx >= 1 ? 'filter:blur(5px);opacity:0.45;user-select:none;pointer-events:none;' : '';
          return `<div style="padding:0.45rem 0.7rem;border-radius:0.6rem;background:rgba(52,211,153,0.09);border:1px solid rgba(52,211,153,0.28);font-size:0.78rem;${lk}">
          <strong style="color:#34D399;">${w.label}</strong> — ${w.notes.join(' • ') || 'harmonijne tło'}
        </div>`;
        }).join('')
      : `<div style="font-size:0.78rem;color:rgba(250,248,245,0.55);">Neutralny okres — wybór daty zależy od celów podróży.</div>`;

    const cautHtml = scan.caution.length
      ? scan.caution.map(w => {
          const lk = !isPaid ? 'filter:blur(5px);opacity:0.45;user-select:none;pointer-events:none;' : '';
          return `<div style="padding:0.45rem 0.7rem;border-radius:0.6rem;background:rgba(251,113,133,0.09);border:1px solid rgba(251,113,133,0.28);font-size:0.78rem;${lk}">
          <strong style="color:#FB7185;">${w.label}</strong> — ${w.notes.join(' • ')}
        </div>`;
        }).join('')
      : `<div style="font-size:0.78rem;color:rgba(250,248,245,0.55);">Brak ciężkich tranzytów Saturna/Plutona na osie tego miejsca.</div>`;

    container.innerHTML = `<div style="margin-top:1.35rem;padding-top:1.25rem;border-top:1px solid rgba(201,169,110,0.22);">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:0.75rem;margin-bottom:0.85rem;">
        <div>
          <div class="acg-kicker" style="margin:0 0 0.2rem;">Ramy Czasowe Pobytu i Tranzyty Relokacyjne</div>
          <h5 style="font-family:'Playfair Display',Georgia,serif;font-size:1.12rem;color:#FAF8F5;margin:0;">Pobyt ${useFrom} → ${useTo} (${rangeRes.totalDays} ${dayWord}) • osie w ${targetCity.name}</h5>
        </div>
        <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
          <label style="display:inline-flex;align-items:center;gap:0.32rem;font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:rgba(229,195,132,0.85);">Od:
            <input type="date" id="acgTransitFromInput" value="${useFrom}" class="acg-input" style="padding:0.35rem 0.5rem;font-size:0.76rem;width:auto;">
          </label>
          <label style="display:inline-flex;align-items:center;gap:0.32rem;font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:rgba(229,195,132,0.85);">Do:
            <input type="date" id="acgTransitToInput" value="${useTo}" class="acg-input" style="padding:0.35rem 0.5rem;font-size:0.76rem;width:auto;">
          </label>
          <button type="button" class="acg-pill-btn" data-tr-dur="6" style="padding:0.3rem 0.58rem;font-size:0.7rem;">7 dni</button>
          <button type="button" class="acg-pill-btn" data-tr-dur="13" style="padding:0.3rem 0.58rem;font-size:0.7rem;">14 dni</button>
          <button type="button" class="acg-pill-btn" data-tr-dur="29" style="padding:0.3rem 0.58rem;font-size:0.7rem;">1 mies.</button>
          <button type="button" class="acg-pill-btn" data-tr-dur="89" style="padding:0.3rem 0.58rem;font-size:0.7rem;">3 mies.</button>
        </div>
      </div>
      <div class="acg-ephemeris-scroll" style="margin-bottom:0.9rem;">
        <table class="acg-ephemeris-table">
          <thead><tr><th>Planeta tranzytowa</th><th>Aspekt</th><th>Oś Relokacyjna</th><th>Aktywność (Od → Do)</th><th>Min. orbis</th><th>Charakter</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <div class="acg-grid-2" style="gap:0.85rem;margin:0;">
        <div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#34D399;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.4rem;">✦ Najlepsze okna wyjazdowe (12 mies.)</div>
          <div style="display:flex;flex-direction:column;gap:0.35rem;">${peakHtml}</div>
        </div>
        <div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#FB7185;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.4rem;">Okna podwyższonego napięcia</div>
          <div style="display:flex;flex-direction:column;gap:0.35rem;">${cautHtml}</div>
        </div>
      </div>
    </div>`;

    const fromInp = container.querySelector('#acgTransitFromInput');
    const toInp = container.querySelector('#acgTransitToInput');
    const rerender = (newFrom, newTo) => {
      renderTimingSection(container, chart, targetCity, relocAsc, relocMc, newFrom, newTo);
      const atMount = document.getElementById('acgAstraTablesMount');
      if (atMount && window.ACG_ASTRA_TABLES) window.ACG_ASTRA_TABLES.renderAstraSuite(atMount, chart, relocAsc, relocMc, newFrom);
    };
    if (fromInp) fromInp.addEventListener('change', () => rerender(fromInp.value, toInp ? toInp.value : useTo));
    if (toInp) toInp.addEventListener('change', () => rerender(fromInp ? fromInp.value : useFrom, toInp.value));
    container.querySelectorAll('[data-tr-dur]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dur = Number(btn.getAttribute('data-tr-dur')) || 13;
        const base = parseUTCDate(fromInp ? fromInp.value : useFrom) || dtFrom;
        rerender(fmtDate(base), fmtDate(addDays(base, dur)));
      });
    });
  }

  window.ACG_TRANSITS = { renderTimingSection, calcTransitsAt, scan12Months, scanDateRange };
})();

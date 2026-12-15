/* === SYNASTRIA V3 — WARSTWA UI, MODALE CRO, KARTA 9:16 I OKŁADKA PDF === */
(function () {
  'use strict';

  const esc = (x) => String(x || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function makeV3Badge(aspName, sym, color, orb) {
    const tip = (window.__GET_ASPECT_MUGOL_TIP__ && window.__GET_ASPECT_MUGOL_TIP__(aspName)) || {
      title: `${aspName} (${sym})`,
      desc: 'Wzajemny kąt i tarcie między punktami kosmogramów.'
    };
    return `<span class="syn-asp-badge" tabindex="0"><span style="white-space:nowrap;">${sym} ${aspName} (${orb.toFixed(1)}&deg;) <span class="syn-info-pill" style="font-size:8px;padding:1px 5px;margin-left:2px;">ⓘ</span></span><span class="syn-asp-tip"><strong style="color:${color};display:block;margin-bottom:3px;font-size:0.8rem;">${tip.title}</strong>${tip.desc}</span></span>`;
  }

  function findChapter(dossier, prefix) {
    if (!dossier) return null;
    return Array.from(dossier.querySelectorAll('.syn-report-chapter')).find((el) => {
      const tag = el.querySelector('.syn-chapter-num');
      return tag && tag.textContent.includes(prefix);
    }) || null;
  }

  function fillRoundRect(ctx, x, y, w, h, r) {
    if (w <= 0) return;
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
    ctx.fill();
  }

  function getBiWheelDataUrl() {
    const svgEl = document.querySelector('#syn-wheel-container svg');
    if (!svgEl) return null;
    const clone = svgEl.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', '540');
    clone.setAttribute('height', '540');
    clone.setAttribute('style', "font-family:Arial,'Segoe UI Symbol','Apple Symbols',sans-serif;");
    const xml = new XMLSerializer().serializeToString(clone);
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  }

  function drawCoupleCardCanvas(canvas, d, dos, onReady) {
    const ctx = canvas.getContext('2d');
    const W = 1080, H = 1920;
    canvas.width = W; canvas.height = H;

    const grad = ctx.createRadialGradient(540, 520, 60, 540, 960, 1280);
    grad.addColorStop(0, '#1B1A26');
    grad.addColorStop(0.55, '#101018');
    grad.addColorStop(1, '#08080D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(201, 169, 110, 0.42)';
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, W - 96, H - 96);
    ctx.strokeStyle = 'rgba(201, 169, 110, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(66, 66, W - 132, H - 132);

    const nA = String(d.rawNameA || d.nameA || 'Osoba A');
    const nB = String(d.rawNameB || d.nameB || 'Osoba B');

    ctx.textAlign = 'center';
    ctx.fillStyle = '#C9A96E';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText('NEOROMANTYCZNY • PROFIL RELACJI', W / 2, 128);

    let titleSize = 66;
    const titleTxt = `${nA}  ×  ${nB}`;
    ctx.font = `700 ${titleSize}px "Playfair Display", Georgia, serif`;
    while (ctx.measureText(titleTxt).width > W - 180 && titleSize > 38) {
      titleSize -= 4;
      ctx.font = `700 ${titleSize}px "Playfair Display", Georgia, serif`;
    }
    ctx.fillStyle = '#FAF8F5';
    ctx.fillText(titleTxt, W / 2, 206);

    ctx.fillStyle = 'rgba(250, 248, 245, 0.74)';
    ctx.font = '400 26px Inter, sans-serif';
    ctx.fillText(`Słońce wspólnego horoskopu: ${dos.compSun.name}  •  Spójność: ${dos.totalIndex}%`, W / 2, 258);

    ctx.fillStyle = 'rgba(250, 248, 245, 0.65)';
    ctx.font = '400 22px Inter, sans-serif';
    ctx.fillText(`Biel: ${nA}   •   Złoto: ${nB}`, W / 2, 858);

    ctx.strokeStyle = 'rgba(201, 169, 110, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(115, 890); ctx.lineTo(W - 115, 890); ctx.stroke();

    const drawCol = (x, title, sun, moon, ven) => {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#C9A96E';
      ctx.font = '700 30px "Playfair Display", Georgia, serif';
      ctx.fillText(title, x, 935);
      ctx.fillStyle = '#FAF8F5';
      ctx.font = '400 25px Inter, sans-serif';
      ctx.fillText(`☉ Słońce: ${sun}`, x, 980);
      ctx.fillText(`☽ Księżyc: ${moon}`, x, 1018);
      ctx.fillText(`♀ Wenus: ${ven}`, x, 1056);
    };
    drawCol(300, nA, d.sunA.name, d.moonA.name, d.venA.name);
    drawCol(780, nB, d.sunB.name, d.moonB.name, d.venB.name);

    ctx.strokeStyle = 'rgba(201, 169, 110, 0.2)';
    ctx.beginPath(); ctx.moveTo(115, 1094); ctx.lineTo(W - 115, 1094); ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#C9A96E';
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText('WSKAŹNIKI TEMPERAMENTU PARY', 115, 1142);

    const zTag = (window.__SYN_EXPAND_PANELS__ && window.__SYN_EXPAND_PANELS__.zoneTag) || ((s, isF) => {
      if (isF) return s >= 76 ? 'Ostre spięcie' : s >= 56 ? 'Wyraźne tarcie' : s >= 45 ? 'Umiarkowany zgrzyt' : 'Spokojny przebieg';
      return s >= 76 ? 'Główny filar' : s >= 56 ? 'Silne wsparcie' : s >= 45 ? 'Równowaga sił' : 'Cichszy ton';
    });

    const bars = [
      { label: 'Chemia i Przyciąganie (Wenus–Mars)', val: d.syn.chemistry, c1: '#C9A96E', c2: '#FDE68A', tc: '#C9A96E', isF: false },
      { label: 'Bezpieczeństwo i Oparcie (Księżyc–Słońce)', val: d.syn.security, c1: '#059669', c2: '#34D399', tc: '#34D399', isF: false },
      { label: 'Napięcie i Tarcie (Mars–Księżyc)', val: d.syn.friction, c1: '#E11D48', c2: '#FB7185', tc: '#FB7185', isF: true },
      { label: 'Wspólny Język i Humor (Merkury)', val: dos.commFinal, c1: '#2563EB', c2: '#60A5FA', tc: '#60A5FA', isF: false },
      { label: 'Słowność i Próba Czasu (Saturn / Węzły)', val: dos.saturnFinal, c1: '#7C3AED', c2: '#A78BFA', tc: '#A78BFA', isF: false }
    ];
    const barX = 115, barW = W - 230;
    bars.forEach((b, idx) => {
      const y = 1200 + idx * 116;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FAF8F5';
      ctx.font = '600 25px Inter, sans-serif';
      ctx.fillText(b.label, barX, y);

      const pctTxt = `${b.val}%`;
      ctx.textAlign = 'right';
      ctx.fillStyle = b.tc;
      ctx.font = '700 27px "JetBrains Mono", monospace';
      ctx.fillText(pctTxt, W - barX, y);
      const pctW = ctx.measureText(pctTxt).width;

      ctx.fillStyle = 'rgba(250, 248, 245, 0.65)';
      ctx.font = '400 21px Inter, sans-serif';
      ctx.fillText(`(${zTag(b.val, b.isF)})`, W - barX - pctW - 14, y - 1);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
      fillRoundRect(ctx, barX, y + 20, barW, 18, 9);
      const bGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      bGrad.addColorStop(0, b.c1);
      bGrad.addColorStop(1, b.c2);
      ctx.fillStyle = bGrad;
      fillRoundRect(ctx, barX, y + 20, Math.round((barW * b.val) / 100), 18, 9);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(250, 248, 245, 0.54)';
    ctx.font = '400 23px "JetBrains Mono", monospace';
    ctx.fillText('NEOROMANTYCZNY.PL/KALKULATOR-SYNASTRII', W / 2, 1808);

    const svgUrl = getBiWheelDataUrl();
    if (svgUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 270, 290, 540, 540);
        if (onReady) onReady();
      };
      img.onerror = () => { if (onReady) onReady(); };
      img.src = svgUrl;
    } else if (onReady) {
      onReady();
    }
  }

  function openCoupleCardModal(d, dos) {
    let mod = document.getElementById('syn-card916-modal');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'syn-card916-modal';
      mod.className = 'syn-modal-backdrop syn-no-print';
      mod.setAttribute('role', 'dialog');
      mod.setAttribute('aria-modal', 'true');
      mod.innerHTML = `
        <div class="syn-modal-card syn-v3-card916-modal">
          <button type="button" class="syn-modal-close" id="syn-c916-close" aria-label="Zamknij">&times;</button>
          <div class="syn-card-tag">KARTA PARY 9:16 • PRYWATNE DANE UKRYTE</div>
          <h3 class="syn-card-heading" style="font-size:1.3rem;margin:0.2rem 0 0.7rem;">Zapisz kartę na telefon lub wyślij bliskiej osobie</h3>
          <div class="syn-v3-c916-preview"><canvas id="syn-c916-canvas"></canvas></div>
          <div style="margin-top:0.85rem;text-align:center;">
            <a id="syn-c916-dl" class="syn-btn-main" style="display:inline-flex;text-decoration:none;" download="karta-pary-neoromantyczny.png" href="#">
              <span>⤓ Pobierz kartę PNG (1080&times;1920)</span>
            </a>
          </div>
        </div>`;
      document.body.appendChild(mod);
      mod.querySelector('#syn-c916-close').addEventListener('click', () => mod.classList.remove('is-active'));
      mod.addEventListener('click', (e) => { if (e.target === mod) mod.classList.remove('is-active'); });
    }
    const cvs = mod.querySelector('#syn-c916-canvas');
    const dl = mod.querySelector('#syn-c916-dl');
    const syncDl = () => {
      try { if (dl) dl.href = cvs.toDataURL('image/png'); } catch (_) {}
    };
    drawCoupleCardCanvas(cvs, d, dos, syncDl);
    syncDl();
    mod.classList.add('is-active');
  }

  function injectCoupleCardButton(d, dos) {
    const wc = document.getElementById('syn-wheel-container');
    if (!wc) return;
    const old = document.getElementById('syn-v3-card-btn-wrap');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'syn-v3-card-btn-wrap';
    wrap.className = 'syn-no-print';
    wrap.style.cssText = 'margin-top:0.85rem;text-align:center;';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'syn-btn-secondary syn-v3-card-btn';
    btn.innerHTML = '<span>✦ Zapisz Kartę Pary 9:16 na telefon</span>';
    btn.addEventListener('click', () => openCoupleCardModal(d, dos));
    wrap.appendChild(btn);
    const bar = wc.parentElement && wc.parentElement.querySelector('.syn-wheel-info-bar');
    if (bar) bar.insertAdjacentElement('afterend', wrap);
    else wc.insertAdjacentElement('afterend', wrap);
  }
  function renderDualTimelineAndCover(d, dos, dossier, V3, nA, nB) {
    const ch6 = findChapter(dossier, 'ROZDZIAŁ VI');
    if (ch6) {
      const dual = V3.calcDualTransits12M(d, dos);
      const legend = `<div class="syn-v3-tl-legend"><span style="color:#34D399;">● Czas Zbliżenia</span><span style="color:#C9A96E;">● Punkt Zwrotny</span><span style="color:#FB7185;">● Okno Próby</span><span style="color:rgba(250,248,245,0.5);">● Równy Kurs</span></div>`;
      const pills = dual.months.map((m) => `<button type="button" class="syn-v3-month-pill is-${m.kind}" data-mkey="${m.key}" title="${esc(m.full)}"><span class="syn-v3-m-lbl">${esc(m.label)}</span><span class="syn-v3-m-dot"></span></button>`).join('');
      const tlMap = {
        jupiter: {
          harmony: 'Więcej powietrza i zaufania — świetny moment na daleki wyjazd lub śmiały ruch naprzód.',
          intense: 'Optymizm pomaga ruszyć sprawy, które długo stały w miejscu.',
          friction: 'Rośnie pokusa obietnic bez pokrycia oraz lekkiej ręki do wydatków — sprawdzajcie rachunek.',
          polar: 'Macie różne wyobrażenia o skali planów — ustalcie realny limit, zanim ruszycie dalej.'
        },
        saturn: {
          harmony: 'Dobre tygodnie na twarde umowy, urządzanie domu i spokojne krzepnięcie ufności.',
          intense: 'Pora na poważną rozmowę o tym, dokąd zmierzacie i na jakich zasadach.',
          friction: 'Więcej obowiązków i chłodu w środku tygodnia — nie zamiatajcie drobnych tarć pod dywan.',
          polar: 'Test cierpliwości i podziału ciężarów; wygracie wtedy, gdy nazwiecie zmęczenie otwarcie.'
        },
        uranus: {
          harmony: 'Nowe bodźce wyrywają z przyzwyczajeń i przywracają ciekawość siebie poza grafikiem.',
          intense: 'Nagłe przetasowanie planów zmusza do wyjścia z utartej ścieżki na lepsze.',
          friction: 'Nasilona potrzeba przestrzeni i swobody — odpuśćcie pilnowanie każdego ruchu.',
          polar: 'Niespodziewana zmiana kursu sprawdza elastyczność; reagujcie bez nerwowego uporu.'
        },
        pluto: {
          harmony: 'Szczera rozmowa oczyszcza atmosferę i wzmacnia lojalność.',
          intense: 'Przemilczane tematy wychodzą na jaw — to dobry czas na szczerość.',
          friction: 'Zazdrość albo gra o wpływ pod powierzchnią; zamiast śledzić nastrój, zapytajcie wprost.',
          polar: 'Starcie sił staje się namacalne — szanujcie własne granice bez cichego szantażu.'
        }
      };
      const trRows = dual.transits.length
        ? dual.transits.map((w) => {
            const targetTxt = w.tag === 'Kompozyt' ? `<span class="syn-glyph">${w.cGlyph}</span> ${w.cLabel} kompozytu` : `<strong>${esc(w.owner)}:</strong> <span class="syn-glyph">${w.cGlyph}</span> ${w.cLabel}`;
            const pMap = tlMap[w.tKey] || tlMap.saturn;
            const kindTxt = pMap[w.tone] || pMap.friction;
            return `<tr data-mkey="${w.mKey}"><td data-label="Okres:"><strong>${esc(w.month)}:</strong> <span class="syn-glyph">${w.tGlyph}</span> ${esc(w.tLabel)}</td><td data-label="Aspekt:" style="color:${w.color};font-family:'JetBrains Mono',monospace;font-weight:600;">${makeV3Badge(w.aspect, w.sym, w.color, w.orb)}</td><td data-label="Cel:">${targetTxt}</td><td data-label="Wpływ:" style="font-size:0.81rem;opacity:0.88;">${kindTxt}</td></tr>`;
          }).join('')
        : '<tr><td colspan="4">Brak ścisłych tranzytów wolnych planet w tym roku — spokojne okno na umacnianie domu i własnych planów.</td></tr>';
      const newBox = `<div class="syn-v3-timeline-wrap"><div class="syn-card-tag" style="color:#C9A96E;margin-bottom:0.45rem;">DWUTOROWA MAPA 12 MIESIĘCY (KOMPOZYT + ${nA.toUpperCase()} + ${nB.toUpperCase()})</div>${legend}<div class="syn-v3-month-strip">${pills}</div><div class="syn-table-wrap"><table class="syn-table syn-v3-12m-table"><thead><tr><th>Okres i tranzyt</th><th>Aspekt i orb</th><th>Kompozyt / Osoba</th><th>Wpływ na miesiąc</th></tr></thead><tbody>${trRows}</tbody></table></div></div>`;
      const old12m = Array.from(ch6.children).find((el) => el.textContent && el.textContent.includes('KLIMAT RELACJI NA 12 MIESIĘCY'));
      if (old12m) old12m.outerHTML = newBox;
      else ch6.insertAdjacentHTML('beforeend', newBox);
      ch6.querySelectorAll('.syn-v3-month-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const was = btn.classList.contains('is-selected');
          ch6.querySelectorAll('.syn-v3-month-pill').forEach((b) => b.classList.remove('is-selected'));
          const rows = ch6.querySelectorAll('.syn-v3-12m-table tbody tr[data-mkey]');
          if (was) { rows.forEach((r) => { r.style.display = ''; }); return; }
          btn.classList.add('is-selected');
          const mk = btn.getAttribute('data-mkey');
          let shown = 0;
          rows.forEach((r) => {
            const match = r.getAttribute('data-mkey') === mk;
            r.style.display = match ? '' : 'none';
            if (match) shown++;
          });
          if (!shown) rows.forEach((r) => { r.style.display = ''; });
        });
      });
    }

    const sec = document.getElementById('syn-dossier-section');
    if (sec && !sec.querySelector('#syn-print-cover')) {
      const today = new Date().toLocaleDateString('pl-PL', { day: '2-digit', month: 'long', year: 'numeric' });
      const cover = `<div id="syn-print-cover" class="syn-v3-print-cover"><div class="syn-v3-pc-tag">NEOROMANTYCZNY • PEŁNA KSIĘGA RELACJI</div><div class="syn-v3-pc-names">${nA} <span style="color:#C9A96E;">&times;</span> ${nB}</div><div class="syn-v3-pc-sub">${esc(d.sunA.name)} &bull; ${esc(d.moonA.name)} &nbsp;|&nbsp; ${esc(d.sunB.name)} &bull; ${esc(d.moonB.name)}</div><div class="syn-v3-pc-score">INDEKS SPÓJNOŚCI: ${dos.totalIndex}%</div><div class="syn-v3-pc-toc"><div>I. Synteza Główna i Układ Żywiołów</div><div>II. Efemeryda 11 Punktów (z Chironem) i Siatka Aspektów</div><div>III. Horoskop Kompozytu, Davison 3D i Lustro Osobiste</div><div>IV. Kosmobiologia 90°, Pluton, Lilith i Osie AC/DC/MC/IC</div><div>V. Rozmowa pod Presją, Chiron i Odruchy Przywiązania</div><div>VI. Węzły Księżycowe, Próba Saturna i Kalendarz 12M</div><div>VII. Prywatny Kod Wenus i Pięć Pytań na Wieczór</div></div><div class="syn-v3-pc-foot">Wygenerowano: ${esc(today)} &bull; neoromantyczny.pl</div></div>`;
      sec.insertAdjacentHTML('afterbegin', cover);
    }
  }
  function injectProCore(d, dos) {
    const V3 = window.__SYN_V3_DATA__;
    const dossier = document.getElementById('syn-locked-dossier');
    if (!V3 || !dossier) return;
    dossier.querySelectorAll('.syn-v3-pro-block, #syn-v3-chiron-row').forEach((el) => el.remove());

    const nA = esc(d.nameA), nB = esc(d.nameB);
    const att = V3.buildAttachmentAndChiron(d, dos);
    const angA = V3.calcAnglesAndVertex(d.cA);
    const angB = V3.calcAnglesAndVertex(d.cB);

    const ch2 = findChapter(dossier, 'ROZDZIAŁ II •');
    if (ch2) {
      const tbody2 = ch2.querySelector('.syn-table tbody');
      if (tbody2) {
        const row = `<tr id="syn-v3-chiron-row"><td data-label="Punkt:"><span class="syn-glyph">⚷</span> <strong>Chiron</strong> <span style="opacity:0.55;font-size:0.75rem;">(Wrażliwe Miejsce)</span></td><td data-label="${nA}:"><span class="syn-glyph">${att.chiPosA.glyph}</span> ${att.chiPosA.name} <span style="font-family:'JetBrains Mono',monospace;color:#C9A96E;font-size:0.78rem;">${att.chiPosA.formatted}</span></td><td data-label="${nB}:"><span class="syn-glyph">${att.chiPosB.glyph}</span> ${att.chiPosB.name} <span style="font-family:'JetBrains Mono',monospace;color:#C9A96E;font-size:0.78rem;">${att.chiPosB.formatted}</span></td><td data-label="Żywioły:" style="font-size:0.78rem;opacity:0.8;">${att.chiPosA.element} &times; ${att.chiPosB.element}</td></tr>`;
        tbody2.insertAdjacentHTML('beforeend', row);
      }
    }

    const ch3 = findChapter(dossier, 'ROZDZIAŁ III •');
    if (ch3) {
      const compAsp = V3.computeCompositeAspects(dos);
      const aspRows = compAsp.aspects.length
        ? compAsp.aspects.map((x) => `<tr><td data-label="Punkt I:"><span class="syn-glyph">${x.a.glyph}</span> ${x.a.label} <span style="opacity:0.7;font-size:0.78rem;">(${x.a.pos.name})</span></td><td data-label="Aspekt:" style="color:${x.asp.color};font-family:'JetBrains Mono',monospace;font-weight:600;">${makeV3Badge(x.asp.name, x.asp.sym, x.asp.color, x.orb)}</td><td data-label="Punkt II:"><span class="syn-glyph">${x.b.glyph}</span> ${x.b.label} <span style="opacity:0.7;font-size:0.78rem;">(${x.b.pos.name})</span></td><td data-label="Wpływ:" style="font-size:0.81rem;opacity:0.88;">${x.text}</td></tr>`).join('')
        : '<tr><td colspan="4">Brak ścisłych kątów wewnątrz Kompozytu poniżej przyjętego progu.</td></tr>';
      ch3.insertAdjacentHTML('beforeend', `<div class="syn-v3-pro-block" style="margin-top:1.15rem;"><div class="syn-card-tag" style="color:#C9A96E;margin-bottom:0.45rem;">WEWNĘTRZNA SIATKA KOMPOZYTU (CO PRACUJE W RDZENIU RELACJI)</div><div class="syn-table-wrap"><table class="syn-table"><thead><tr><th>Pierwszy Punkt</th><th>Aspekt i Orb</th><th>Drugi Punkt</th><th>Wewnętrzna dynamika pary</th></tr></thead><tbody>${aspRows}</tbody></table></div><p style="font-size:0.85rem;line-height:1.62;color:rgba(250,248,245,0.86);margin:0.65rem 0 0;">${esc(compAsp.summary)}</p></div>`);

      const mirror = V3.buildAsymmetricMirror(d, dos, angA, angB);
      ch3.insertAdjacentHTML('afterend', `<div class="syn-report-chapter syn-v3-pro-block"><div class="syn-chapter-num">ROZDZIAŁ III-B &bull; PODWÓJNE LUSTRO: ZWIĄZEK A OSOBA</div><h4 class="syn-chapter-title">Co ta relacja porusza u każdego z Was z osobna?</h4><div class="syn-grid-2" style="margin-bottom:0;"><div class="syn-stat-box"><div class="syn-card-tag">CO PORUSZA U ${esc(mirror.cardA.whoGen || mirror.cardA.who).toUpperCase()}</div><div class="syn-mono-meta" style="font-size:0.74rem;color:#C9A96E;margin:0.35rem 0 0.45rem;">${esc(mirror.cardA.meta)}</div><p style="font-size:0.85rem;line-height:1.62;margin:0;">${esc(mirror.cardA.body)}</p></div><div class="syn-stat-box"><div class="syn-card-tag">CO PORUSZA U ${esc(mirror.cardB.whoGen || mirror.cardB.who).toUpperCase()}</div><div class="syn-mono-meta" style="font-size:0.74rem;color:#C9A96E;margin:0.35rem 0 0.45rem;">${esc(mirror.cardB.meta)}</div><p style="font-size:0.85rem;line-height:1.62;margin:0;">${esc(mirror.cardB.body)}</p></div></div></div>`);
    }

    const ch4c = findChapter(dossier, 'ROZDZIAŁ IV-C');
    if (ch4c) {
      const angContacts = V3.buildAngleContacts(d, dos, angA, angB);
      if (angContacts.available) {
        const rows = angContacts.hits.length
          ? angContacts.hits.map((h) => `<tr><td data-label="Planeta:"><strong>${esc(h.guest)}:</strong> <span class="syn-glyph">${h.body.glyph}</span> ${h.body.label} <span style="opacity:0.7;font-size:0.78rem;">(${h.bodySign})</span></td><td data-label="Aspekt:" style="color:${h.color};font-family:'JetBrains Mono',monospace;font-weight:600;">${makeV3Badge(h.aspName, h.sym, h.color, h.orb)}</td><td data-label="Oś:"><strong>${esc(h.owner)}:</strong> ${h.angleLabel} <span style="opacity:0.7;font-size:0.78rem;">(${h.angleSign})</span></td><td data-label="Wpływ:" style="font-size:0.81rem;opacity:0.88;">${h.note}</td></tr>`).join('')
          : '<tr><td colspan="4">Brak ścisłych koniunkcji planet z osiami AC, DC, MC, IC oraz punktem Vertex.</td></tr>';
        ch4c.insertAdjacentHTML('beforeend', `<div class="syn-v3-pro-block" style="margin-top:1.15rem;"><div class="syn-card-tag" style="color:#C9A96E;margin-bottom:0.45rem;">STYK PLANET Z OSIAMI URODZENIOWYMI (AC / DC / MC / IC I VERTEX)</div><div class="syn-table-wrap"><table class="syn-table"><thead><tr><th>Planeta partnera</th><th>Aspekt i Orb</th><th>Oś / Punkt</th><th>Co odpala w relacji</th></tr></thead><tbody>${rows}</tbody></table></div></div>`);
      }
    }

    const ch5 = findChapter(dossier, 'ROZDZIAŁ V •');
    if (ch5) {
      const chiRows = att.chiHits.length
        ? att.chiHits.map((h) => `<tr><td data-label="Planeta:"><strong>${esc(h.pOwner)}:</strong> <span class="syn-glyph">${h.body.glyph}</span> ${h.body.label} <span style="opacity:0.7;font-size:0.78rem;">(${h.pSign})</span></td><td data-label="Aspekt:" style="color:${h.asp.color};font-family:'JetBrains Mono',monospace;font-weight:600;">${makeV3Badge(h.asp.name, h.asp.sym, h.asp.color, h.orb)}</td><td data-label="Chiron:"><strong>${esc(h.cOwner)}:</strong> <span class="syn-glyph">⚷</span> Chiron <span style="opacity:0.7;font-size:0.78rem;">(${h.chiSign})</span></td><td data-label="Wpływ:" style="font-size:0.81rem;opacity:0.88;">${h.note}</td></tr>`).join('')
        : '<tr><td colspan="4">Brak ścisłych aspektów planet osobistych do Chirona — relacja nie drapie gwałtownie dawnych blizn.</td></tr>';
      const M = window.SynPlMorphology;
      const gA = M ? M.inferGender(d.nameA, d.genderA) : d.genderA, gB = M ? M.inferGender(d.nameB, d.genderB) : d.genderB;
      const bothV3 = M ? M.pairBoth(gA, gB) : 'oboje';
      ch5.insertAdjacentHTML('afterend', `<div class="syn-report-chapter syn-v3-pro-block"><div class="syn-chapter-num">ROZDZIAŁ V-A &bull; CHIRON (⚷) I ODRUCHY POD PRESJĄ</div><h4 class="syn-chapter-title">Jak ${bothV3} osłaniacie czułe punkty i wracacie do zgody?</h4><div class="syn-grid-2" style="margin-bottom:0.9rem;"><div class="syn-stat-box"><div class="syn-card-tag">ODRUCH PRZYWIĄZANIA — ${nA} (${esc(att.attA.style).toUpperCase()})</div><p style="font-size:0.84rem;line-height:1.6;margin:0.35rem 0 0.45rem;">${esc(att.attA.desc)}</p><p style="font-size:0.81rem;line-height:1.58;margin:0;padding-top:0.45rem;border-top:1px solid rgba(255,255,255,0.08);"><strong style="color:#C9A96E;">⚷ Chiron (${att.chiPosA.name}):</strong> ${esc(att.chironTextA)}</p></div><div class="syn-stat-box"><div class="syn-card-tag">ODRUCH PRZYWIĄZANIA — ${nB} (${esc(att.attB.style).toUpperCase()})</div><p style="font-size:0.84rem;line-height:1.6;margin:0.35rem 0 0.45rem;">${esc(att.attB.desc)}</p><p style="font-size:0.81rem;line-height:1.58;margin:0;padding-top:0.45rem;border-top:1px solid rgba(255,255,255,0.08);"><strong style="color:#C9A96E;">⚷ Chiron (${att.chiPosB.name}):</strong> ${esc(att.chironTextB)}</p></div></div><div class="syn-stat-box" style="margin-bottom:0.9rem;"><div class="syn-card-tag">WSPÓLNA PĘTLA W NAPIĘCIU</div><p style="font-size:0.85rem;line-height:1.62;margin:0.35rem 0 0;">${esc(att.loopNote)}</p></div><div class="syn-table-wrap"><table class="syn-table"><thead><tr><th>Planeta partnera</th><th>Aspekt i Orb</th><th>Chiron osoby</th><th>Co porusza albo koi</th></tr></thead><tbody>${chiRows}</tbody></table></div></div>`);
    }

    renderDualTimelineAndCover(d, dos, dossier, V3, nA, nB);
  }

  function installV3Hook() {
    if (typeof window.__SYNASTRY_REPORT_MOUNT__ !== 'function' || window.__SYN_V3_HOOKED__) return;
    const prevMount = window.__SYNASTRY_REPORT_MOUNT__;
    window.__SYN_V3_HOOKED__ = true;
    window.__SYNASTRY_REPORT_MOUNT__ = function (mountEl, d, forceUnlock = false) {
      prevMount(mountEl, d, forceUnlock);
      const sec = document.getElementById('syn-dossier-section');
      const isUnl = Boolean(sec && sec.classList.contains('is-unlocked'));
      if (window.__SYNASTRY_BUILD_DOSSIER__) {
        const safeD = { ...d, nameA: esc(d.nameA), nameB: esc(d.nameB), rawNameA: d.nameA, rawNameB: d.nameB };
        const dos = window.__SYNASTRY_BUILD_DOSSIER__(safeD);
        injectCoupleCardButton(safeD, dos);
        if (isUnl) injectProCore(safeD, dos);
      }
    };
  }
  installV3Hook();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      installV3Hook();
    });
  }
})();

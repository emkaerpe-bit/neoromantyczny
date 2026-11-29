/* === SYNASTRIA V3 — WARSTWA UI, MODALE CRO, KARTA 9:16 I OKŁADKA PDF === */
(function () {
  'use strict';

  const esc = (x) => String(x || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const isLocal = () => typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  function makeV3Badge(aspName, sym, color, orb) {
    const tip = (window.__GET_ASPECT_MUGOL_TIP__ && window.__GET_ASPECT_MUGOL_TIP__(aspName)) || {
      title: `${aspName} (${sym})`,
      desc: 'Wzajemne oddziaływanie planet w tym układzie.'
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

  function renderLocalTestBadge() {
    if (!isLocal()) return;
    const header = document.querySelector('#synastry-app .syn-hero');
    if (!header || header.querySelector('.syn-v3-dev-pill')) return;
    const pill = document.createElement('div');
    pill.className = 'syn-v3-dev-pill syn-no-print';
    pill.textContent = 'WERSJA TESTOWA V3 • CHIRON • KOMPOZYT • OSIE • 12M';
    header.appendChild(pill);
  }

  function openSampleModal() {
    let mod = document.getElementById('syn-sample-modal');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'syn-sample-modal';
      mod.className = 'syn-modal-backdrop syn-no-print';
      mod.setAttribute('role', 'dialog');
      mod.setAttribute('aria-modal', 'true');
      mod.innerHTML = `
        <div class="syn-modal-card syn-v3-sample-card">
          <button type="button" class="syn-modal-close" id="syn-sample-close" aria-label="Zamknij">&times;</button>
          <div class="syn-card-tag">PRZYKŁADOWE STRONY Z RAPORTU • JULIA &times; KACPER</div>
          <h3 class="syn-card-heading" style="font-size:1.35rem;margin:0.25rem 0 0.7rem;">Tak wygląda pełna analiza po odblokowaniu</h3>
          <div class="syn-v3-sample-grid">
            <div class="syn-stat-box">
              <div class="syn-card-tag">FR. ROZDZIAŁU III-B • CO ZWIĄZEK BUDZI U JULII</div>
              <p style="font-size:0.82rem;line-height:1.58;margin:0.35rem 0 0;">Dla Julii ten układ porusza sprawy czwartego domu i potrzebę spokojnego gniazda. Relacja zachęca do nazywania zmęczenia wprost bez zamykania drzwi na kilka dni.</p>
            </div>
            <div class="syn-stat-box">
              <div class="syn-card-tag">FR. ROZDZIAŁU V-A • PĘTLA PRZYWIĄZANIA (⚷ CHIRON)</div>
              <p style="font-size:0.82rem;line-height:1.58;margin:0.35rem 0 0;">Pod presją Julia szuka szybkiego potwierdzenia bliskości, a Kacper potrzebuje kwadransa ciszy. Prosta umowa na podanie godziny powrotu do rozmowy wycisza spór w kilka minut.</p>
            </div>
            <div class="syn-stat-box">
              <div class="syn-card-tag">FR. ROZDZIAŁU VI • OŚ CZASU 12 MIESIĘCY</div>
              <p style="font-size:0.82rem;line-height:1.58;margin:0.35rem 0 0;">Kolorowa oś roku wskazuje z góry miesiące sprzyjające wspólnym decyzjom oraz tygodnie pod wpływem Saturna, kiedy lepiej odłożyć ostre tematy na spokojniejszy weekend.</p>
            </div>
          </div>
          <div style="margin-top:1rem;text-align:center;">
            <button type="button" class="syn-btn-paywall" id="syn-sample-go-paywall" style="max-width:340px;margin:0 auto;">
              <span>Odblokuj swój pełny raport &rarr;</span>
            </button>
          </div>
        </div>`;
      document.body.appendChild(mod);
      mod.querySelector('#syn-sample-close').addEventListener('click', () => mod.classList.remove('is-active'));
      mod.addEventListener('click', (e) => { if (e.target === mod) mod.classList.remove('is-active'); });
      mod.querySelector('#syn-sample-go-paywall').addEventListener('click', () => {
        mod.classList.remove('is-active');
        const payBtn = document.getElementById('syn-paywall-checkout-btn');
        if (payBtn) payBtn.click();
      });
    }
    mod.classList.add('is-active');
  }

  function injectSampleButton(isUnl) {
    if (isUnl) return;
    const gate = document.getElementById('syn-loss-gate');
    const payBtn = document.getElementById('syn-paywall-checkout-btn');
    if (!gate || !payBtn || gate.querySelector('#syn-open-sample-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'syn-open-sample-btn';
    btn.className = 'syn-btn-secondary syn-no-print syn-v3-sample-trigger';
    btn.innerHTML = '<span>✦ Zobacz 3 przykładowe strony raportu przed zakupem</span>';
    btn.addEventListener('click', openSampleModal);
    payBtn.insertAdjacentElement('afterend', btn);
  }
  function drawCoupleCardCanvas(canvas, d, dos) {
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

    ctx.textAlign = 'center';
    ctx.fillStyle = '#C9A96E';
    ctx.font = '600 28px "JetBrains Mono", monospace';
    ctx.fillText('NEOROMANTYCZNY • KARTA PARY', W / 2, 160);

    ctx.fillStyle = '#FAF8F5';
    ctx.font = '700 84px "Playfair Display", Georgia, serif';
    ctx.fillText(`${d.nameA}  ×  ${d.nameB}`, W / 2, 320);

    ctx.fillStyle = 'rgba(250, 248, 245, 0.68)';
    ctx.font = '400 32px Inter, sans-serif';
    ctx.fillText(`Słońce w kompozycie: ${dos.compSun.name}`, W / 2, 395);

    ctx.beginPath();
    ctx.arc(W / 2, 680, 185, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(201, 169, 110, 0.52)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#C9A96E';
    ctx.font = '700 116px "Playfair Display", Georgia, serif';
    ctx.fillText(`${dos.totalIndex}%`, W / 2, 705);
    ctx.fillStyle = 'rgba(250, 248, 245, 0.72)';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText('ZGODNOŚĆ KOSMOGRAMÓW', W / 2, 765);

    const drawCol = (x, title, sun, moon, ven) => {
      ctx.fillStyle = '#C9A96E';
      ctx.font = '700 34px "Playfair Display", Georgia, serif';
      ctx.fillText(title, x, 995);
      ctx.fillStyle = '#FAF8F5';
      ctx.font = '400 30px Inter, sans-serif';
      ctx.fillText(`☉ Słońce: ${sun}`, x, 1055);
      ctx.fillText(`☽ Księżyc: ${moon}`, x, 1105);
      ctx.fillText(`♀ Wenus: ${ven}`, x, 1155);
    };
    drawCol(300, d.nameA, d.sunA.name, d.moonA.name, d.venA.name);
    drawCol(780, d.nameB, d.sunB.name, d.moonB.name, d.venB.name);

    const bars = [
      { label: 'CHEMIA I MAGNETYZM', val: d.syn.chemistry, color: '#C9A96E' },
      { label: 'BEZPIECZEŃSTWO EMOCJI', val: d.syn.security, color: '#34D399' },
      { label: 'TRWAŁOŚĆ SATURNA', val: dos.saturnFinal, color: '#A78BFA' }
    ];
    bars.forEach((b, idx) => {
      const y = 1310 + idx * 128;
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(250, 248, 245, 0.85)';
      ctx.font = '600 25px "JetBrains Mono", monospace';
      ctx.fillText(b.label, 140, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = b.color;
      ctx.fillText(`${b.val}%`, W - 140, y);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(140, y + 22, W - 280, 18);
      ctx.fillStyle = b.color;
      ctx.fillRect(140, y + 22, Math.round(((W - 280) * b.val) / 100), 18);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(250, 248, 245, 0.56)';
    ctx.font = '400 26px "JetBrains Mono", monospace';
    ctx.fillText('NEOROMANTYCZNY.PL/KALKULATOR-SYNASTRII', W / 2, 1790);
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
          <div class="syn-card-tag">KARTA PARY 9:16 • BEZ DAT I MIAST URODZENIA</div>
          <h3 class="syn-card-heading" style="font-size:1.3rem;margin:0.2rem 0 0.7rem;">Pobierz grafikę na telefon lub WhatsApp</h3>
          <div class="syn-v3-c916-preview"><canvas id="syn-c916-canvas"></canvas></div>
          <div style="margin-top:0.85rem;text-align:center;">
            <a id="syn-c916-dl" class="syn-btn-main" style="display:inline-flex;text-decoration:none;" download="karta-pary-neoromantyczny.png" href="#">
              <span>⤓ Zapisz obraz PNG (1080&times;1920)</span>
            </a>
          </div>
        </div>`;
      document.body.appendChild(mod);
      mod.querySelector('#syn-c916-close').addEventListener('click', () => mod.classList.remove('is-active'));
      mod.addEventListener('click', (e) => { if (e.target === mod) mod.classList.remove('is-active'); });
    }
    const cvs = mod.querySelector('#syn-c916-canvas');
    drawCoupleCardCanvas(cvs, d, dos);
    const dl = mod.querySelector('#syn-c916-dl');
    if (dl) dl.href = cvs.toDataURL('image/png');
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
    btn.innerHTML = '<span>✦ Pobierz Kartę Pary 9:16 (Stories / WhatsApp)</span>';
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
      const legend = `<div class="syn-v3-tl-legend"><span style="color:#34D399;">● Okno Bliskości</span><span style="color:#C9A96E;">● Czas Przełomu</span><span style="color:#FB7185;">● Okno Próby</span><span style="color:rgba(250,248,245,0.5);">● Spokojny Rytm</span></div>`;
      const pills = dual.months.map((m) => `<button type="button" class="syn-v3-month-pill is-${m.kind}" data-mkey="${m.key}" title="${esc(m.full)}"><span class="syn-v3-m-lbl">${esc(m.label)}</span><span class="syn-v3-m-dot"></span></button>`).join('');
      const trRows = dual.transits.length
        ? dual.transits.map((w) => {
            const targetTxt = w.tag === 'Kompozyt' ? `<span class="syn-glyph">${w.cGlyph}</span> ${w.cLabel} kompozytu` : `<strong>${esc(w.owner)}:</strong> <span class="syn-glyph">${w.cGlyph}</span> ${w.cLabel}`;
            const kindTxt = w.tone === 'harmony' ? 'Wspólny impet, otwarte rozmowy oraz sprzyjający klimat dla ważnych decyzji.' : (w.tone === 'intense' ? 'Mocne skupienie uwagi na tym punkcie horoskopu przynosi przełom.' : 'Warto zostawić więcej cierpliwości w rozmowie i nie działać pod wpływem nagłych emocji.');
            return `<tr data-mkey="${w.mKey}"><td data-label="Okres:"><strong>${esc(w.month)}:</strong> <span class="syn-glyph">${w.tGlyph}</span> ${esc(w.tLabel)}</td><td data-label="Aspekt:" style="color:${w.color};font-family:'JetBrains Mono',monospace;font-weight:600;">${makeV3Badge(w.aspect, w.sym, w.color, w.orb)}</td><td data-label="Cel:">${targetTxt}</td><td data-label="Wpływ:" style="font-size:0.81rem;opacity:0.88;">${kindTxt}</td></tr>`;
          }).join('')
        : '<tr><td colspan="4">Brak ścisłych tranzytów wolnych planet przez najbliższe dwanaście miesięcy — spokojny rok budowania wspólnych planów.</td></tr>';
      const newBox = `<div class="syn-v3-timeline-wrap"><div class="syn-card-tag" style="color:#C9A96E;margin-bottom:0.45rem;">DWUTOROWA OŚ CZASU 12M (KOMPOZYT + ${nA.toUpperCase()} + ${nB.toUpperCase()})</div>${legend}<div class="syn-v3-month-strip">${pills}</div><div class="syn-table-wrap"><table class="syn-table syn-v3-12m-table"><thead><tr><th>Okres &amp; Tranzyt</th><th>Aspekt &amp; Orb</th><th>Kompozyt / Osoba</th><th>Znaczenie w miesiącu</th></tr></thead><tbody>${trRows}</tbody></table></div></div>`;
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
      const cover = `<div id="syn-print-cover" class="syn-v3-print-cover"><div class="syn-v3-pc-tag">NEOROMANTYCZNY • DOSSIER RELACJI</div><div class="syn-v3-pc-names">${nA} <span style="color:#C9A96E;">&times;</span> ${nB}</div><div class="syn-v3-pc-sub">${esc(d.sunA.name)} &bull; ${esc(d.moonA.name)} &nbsp;|&nbsp; ${esc(d.sunB.name)} &bull; ${esc(d.moonB.name)}</div><div class="syn-v3-pc-score">INDEKS ZGODNOŚCI: ${dos.totalIndex}%</div><div class="syn-v3-pc-toc"><div>I. Synteza Główna i Bilans Żywiołów</div><div>II. Efemeryda 11 Punktów (z Chironem) i Aspektarium</div><div>III. Horoskop Kompozytowy, Davison 3D i Lustro Osobiste</div><div>IV. Kosmobiologia 90°, Pluton/Lilith oraz Osie AC/DC/MC/IC</div><div>V. Rozmowa w Stresie, Chiron i Style Przywiązania</div><div>VI. Węzły, Test Saturna i Oś Czasu 12 Miesięcy</div><div>VII. Złoty Kod Wenus i Pytania na Wieczór we Dwoje</div></div><div class="syn-v3-pc-foot">Wygenerowano: ${esc(today)} &bull; neoromantyczny.pl</div></div>`;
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
        const row = `<tr id="syn-v3-chiron-row"><td data-label="Punkt:"><span class="syn-glyph">⚷</span> <strong>Chiron</strong> <span style="opacity:0.55;font-size:0.75rem;">(Czuły Punkt)</span></td><td data-label="${nA}:"><span class="syn-glyph">${att.chiPosA.glyph}</span> ${att.chiPosA.name} <span style="font-family:'JetBrains Mono',monospace;color:#C9A96E;font-size:0.78rem;">${att.chiPosA.formatted}</span></td><td data-label="${nB}:"><span class="syn-glyph">${att.chiPosB.glyph}</span> ${att.chiPosB.name} <span style="font-family:'JetBrains Mono',monospace;color:#C9A96E;font-size:0.78rem;">${att.chiPosB.formatted}</span></td><td data-label="Żywioły:" style="font-size:0.78rem;opacity:0.8;">${att.chiPosA.element} &times; ${att.chiPosB.element}</td></tr>`;
        tbody2.insertAdjacentHTML('beforeend', row);
      }
    }

    const ch3 = findChapter(dossier, 'ROZDZIAŁ III •');
    if (ch3) {
      const compAsp = V3.computeCompositeAspects(dos);
      const aspRows = compAsp.aspects.length
        ? compAsp.aspects.map((x) => `<tr><td data-label="Punkt I:"><span class="syn-glyph">${x.a.glyph}</span> ${x.a.label} <span style="opacity:0.7;font-size:0.78rem;">(${x.a.pos.name})</span></td><td data-label="Aspekt:" style="color:${x.asp.color};font-family:'JetBrains Mono',monospace;font-weight:600;">${makeV3Badge(x.asp.name, x.asp.sym, x.asp.color, x.orb)}</td><td data-label="Punkt II:"><span class="syn-glyph">${x.b.glyph}</span> ${x.b.label} <span style="opacity:0.7;font-size:0.78rem;">(${x.b.pos.name})</span></td><td data-label="Wpływ:" style="font-size:0.81rem;opacity:0.88;">${x.text}</td></tr>`).join('')
        : '<tr><td colspan="4">Brak ścisłych kątów wewnętrznych w Kompozycie poniżej przyjętego progu.</td></tr>';
      ch3.insertAdjacentHTML('beforeend', `<div class="syn-v3-pro-block" style="margin-top:1.15rem;"><div class="syn-card-tag" style="color:#C9A96E;margin-bottom:0.45rem;">ASPEKTARIUM WEWNĘTRZNE KOMPOZYTU (JAK DZIAŁA WASZE „MY”)</div><div class="syn-table-wrap"><table class="syn-table"><thead><tr><th>Punkt Kompozytu</th><th>Aspekt &amp; Orb</th><th>Drugi Punkt</th><th>Wewnętrzna dynamika pary</th></tr></thead><tbody>${aspRows}</tbody></table></div><p style="font-size:0.85rem;line-height:1.62;color:rgba(250,248,245,0.86);margin:0.65rem 0 0;">${esc(compAsp.summary)}</p></div>`);

      const mirror = V3.buildAsymmetricMirror(d, dos, angA, angB);
      ch3.insertAdjacentHTML('afterend', `<div class="syn-report-chapter syn-v3-pro-block"><div class="syn-chapter-num">ROZDZIAŁ III-B &bull; ASYMETRYCZNE LUSTRO: ZWIĄZEK A OSOBA</div><h4 class="syn-chapter-title">Co ta relacja budzi w każdej ze stron osobno?</h4><div class="syn-grid-2" style="margin-bottom:0;"><div class="syn-stat-box"><div class="syn-card-tag">ZWIĄZEK A ${esc(mirror.cardA.who).toUpperCase()}</div><div class="syn-mono-meta" style="font-size:0.74rem;color:#C9A96E;margin:0.35rem 0 0.45rem;">${esc(mirror.cardA.meta)}</div><p style="font-size:0.85rem;line-height:1.62;margin:0;">${esc(mirror.cardA.body)}</p></div><div class="syn-stat-box"><div class="syn-card-tag">ZWIĄZEK A ${esc(mirror.cardB.who).toUpperCase()}</div><div class="syn-mono-meta" style="font-size:0.74rem;color:#C9A96E;margin:0.35rem 0 0.45rem;">${esc(mirror.cardB.meta)}</div><p style="font-size:0.85rem;line-height:1.62;margin:0;">${esc(mirror.cardB.body)}</p></div></div></div>`);
    }

    const ch4c = findChapter(dossier, 'ROZDZIAŁ IV-C');
    if (ch4c) {
      const angContacts = V3.buildAngleContacts(d, dos, angA, angB);
      if (angContacts.available) {
        const rows = angContacts.hits.length
          ? angContacts.hits.map((h) => `<tr><td data-label="Planeta:"><strong>${esc(h.guest)}:</strong> <span class="syn-glyph">${h.body.glyph}</span> ${h.body.label} <span style="opacity:0.7;font-size:0.78rem;">(${h.bodySign})</span></td><td data-label="Aspekt:" style="color:${h.color};font-family:'JetBrains Mono',monospace;font-weight:600;">${makeV3Badge(h.aspName, h.sym, h.color, h.orb)}</td><td data-label="Oś:"><strong>${esc(h.owner)}:</strong> ${h.angleLabel} <span style="opacity:0.7;font-size:0.78rem;">(${h.angleSign})</span></td><td data-label="Wpływ:" style="font-size:0.81rem;opacity:0.88;">${h.note}</td></tr>`).join('')
          : '<tr><td colspan="4">Brak ścisłych koniunkcji planet partnera z osiami AC, DC, MC, IC oraz Vertex.</td></tr>';
        ch4c.insertAdjacentHTML('beforeend', `<div class="syn-v3-pro-block" style="margin-top:1.15rem;"><div class="syn-card-tag" style="color:#C9A96E;margin-bottom:0.45rem;">KONTAKTY Z OSIAMI HOROSKOPU (AC / DC / MC / IC &amp; VERTEX)</div><div class="syn-table-wrap"><table class="syn-table"><thead><tr><th>Planeta partnera</th><th>Aspekt &amp; Orb</th><th>Oś / Punkt</th><th>Wpływ na relację</th></tr></thead><tbody>${rows}</tbody></table></div></div>`);
      }
    }

    const ch5 = findChapter(dossier, 'ROZDZIAŁ V •');
    if (ch5) {
      const chiRows = att.chiHits.length
        ? att.chiHits.map((h) => `<tr><td data-label="Planeta:"><strong>${esc(h.pOwner)}:</strong> <span class="syn-glyph">${h.body.glyph}</span> ${h.body.label} <span style="opacity:0.7;font-size:0.78rem;">(${h.pSign})</span></td><td data-label="Aspekt:" style="color:${h.asp.color};font-family:'JetBrains Mono',monospace;font-weight:600;">${makeV3Badge(h.asp.name, h.asp.sym, h.asp.color, h.orb)}</td><td data-label="Chiron:"><strong>${esc(h.cOwner)}:</strong> <span class="syn-glyph">⚷</span> Chiron <span style="opacity:0.7;font-size:0.78rem;">(${h.chiSign})</span></td><td data-label="Wpływ:" style="font-size:0.81rem;opacity:0.88;">${h.note}</td></tr>`).join('')
        : '<tr><td colspan="4">Brak ścisłych aspektów planet osobistych do Chirona partnera — więź nie uruchamia gwałtownie dawnych urazów.</td></tr>';
      const M = window.SynPlMorphology;
      const gA = M ? M.inferGender(d.nameA, d.genderA) : d.genderA, gB = M ? M.inferGender(d.nameB, d.genderB) : d.genderB;
      const bothV3 = M ? M.pairBoth(gA, gB) : 'oboje';
      ch5.insertAdjacentHTML('afterend', `<div class="syn-report-chapter syn-v3-pro-block"><div class="syn-chapter-num">ROZDZIAŁ V-A &bull; CHIRON (⚷) I STYLE PRZYWIĄZANIA W STRESIE</div><h4 class="syn-chapter-title">Jak ${bothV3} chronicie się przed zranieniem i szukacie bliskości?</h4><div class="syn-grid-2" style="margin-bottom:0.9rem;"><div class="syn-stat-box"><div class="syn-card-tag">STYL WIĘZI — ${nA} (${esc(att.attA.style).toUpperCase()})</div><p style="font-size:0.84rem;line-height:1.6;margin:0.35rem 0 0.45rem;">${esc(att.attA.desc)}</p><p style="font-size:0.81rem;line-height:1.58;margin:0;padding-top:0.45rem;border-top:1px solid rgba(255,255,255,0.08);"><strong style="color:#C9A96E;">⚷ Chiron (${att.chiPosA.name}):</strong> ${esc(att.chironTextA)}</p></div><div class="syn-stat-box"><div class="syn-card-tag">STYL WIĘZI — ${nB} (${esc(att.attB.style).toUpperCase()})</div><p style="font-size:0.84rem;line-height:1.6;margin:0.35rem 0 0.45rem;">${esc(att.attB.desc)}</p><p style="font-size:0.81rem;line-height:1.58;margin:0;padding-top:0.45rem;border-top:1px solid rgba(255,255,255,0.08);"><strong style="color:#C9A96E;">⚷ Chiron (${att.chiPosB.name}):</strong> ${esc(att.chironTextB)}</p></div></div><div class="syn-stat-box" style="margin-bottom:0.9rem;"><div class="syn-card-tag">PĘTLA PRZYWIĄZANIA W STRESIE</div><p style="font-size:0.85rem;line-height:1.62;margin:0.35rem 0 0;">${esc(att.loopNote)}</p></div><div class="syn-table-wrap"><table class="syn-table"><thead><tr><th>Planeta partnera</th><th>Aspekt &amp; Orb</th><th>Chiron osoby</th><th>Wrażliwość w relacji</th></tr></thead><tbody>${chiRows}</tbody></table></div></div>`);
    }

    renderDualTimelineAndCover(d, dos, dossier, V3, nA, nB);
  }

  function installV3Hook() {
    if (typeof window.__SYNASTRY_REPORT_MOUNT__ !== 'function' || window.__SYN_V3_HOOKED__) return;
    const prevMount = window.__SYNASTRY_REPORT_MOUNT__;
    window.__SYN_V3_HOOKED__ = true;
    window.__SYNASTRY_REPORT_MOUNT__ = function (mountEl, d, forceUnlock = false) {
      prevMount(mountEl, d, forceUnlock);
      renderLocalTestBadge();
      const sec = document.getElementById('syn-dossier-section');
      const isUnl = Boolean(sec && sec.classList.contains('is-unlocked'));
      if (window.__SYNASTRY_BUILD_DOSSIER__) {
        const safeD = { ...d, nameA: esc(d.nameA), nameB: esc(d.nameB) };
        const dos = window.__SYNASTRY_BUILD_DOSSIER__(safeD);
        injectCoupleCardButton(safeD, dos);
        injectSampleButton(isUnl);
        if (isUnl) injectProCore(safeD, dos);
      }
    };
  }
  installV3Hook();
  setTimeout(renderLocalTestBadge, 60);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      installV3Hook();
      setTimeout(renderLocalTestBadge, 60);
    });
  }
})();

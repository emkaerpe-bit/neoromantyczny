import http from 'http';
import https from 'https';
import crypto from 'crypto';

const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const SALES_NOTIFY_EMAIL = process.env.SALES_NOTIFY_EMAIL || 'kontakt@neoromantyczny.pl';
const SALES_FROM_EMAIL = process.env.SALES_FROM_EMAIL || 'Neoromantyczny <kontakt@neoromantyczny.pl>';
const EBOOK_URL = process.env.EBOOK_URL || '';
const META_CAPI_TOKEN = process.env.META_CAPI_TOKEN;
const META_PIXEL_ID = process.env.META_PIXEL_ID || '2083061389142070';
const WEBHOOK_TOLERANCE_SEC = 300;

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function verifyStripeSignature(rawBody, sigHeader, secret) {
  if (!sigHeader || !secret) return false;
  const parts = String(sigHeader).split(',');
  let timestamp = '';
  const signatures = [];
  for (const part of parts) {
    const [k, v] = part.split('=');
    if (k === 't' && v) timestamp = v.trim();
    if (k === 'v1' && v) signatures.push(v.trim());
  }
  const tsNum = Number(timestamp);
  if (!timestamp || !Number.isFinite(tsNum) || signatures.length === 0) return false;
  const ageSec = Math.abs(Math.floor(Date.now() / 1000) - tsNum);
  if (ageSec > WEBHOOK_TOLERANCE_SEC) return false;

  const expected = crypto
    .createHmac('sha256', secret.trim())
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');
  const expectedBuf = Buffer.from(expected, 'hex');

  return signatures.some((sig) => {
    if (!/^[a-f0-9]{64}$/i.test(sig)) return false;
    const sigBuf = Buffer.from(sig.toLowerCase(), 'hex');
    return sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf);
  });
}

function formatWarsawDateTime(unixSec) {
  const dateObj = new Date(unixSec ? unixSec * 1000 : Date.now());
  const parts = new Intl.DateTimeFormat('pl-PL', {
    timeZone: 'Europe/Warsaw',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).formatToParts(dateObj);
  const map = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }
  const dateOnly = `${map.day}.${map.month}.${map.year}`;
  const full = `${dateOnly}, ${map.hour}:${map.minute}:${map.second}`;
  return { dateOnly, full };
}

function resolvePaymentMethod(pi) {
  const charge = (pi && typeof pi.latest_charge === 'object' && pi.latest_charge)
    ? pi.latest_charge
    : (pi && pi.charges && Array.isArray(pi.charges.data) && pi.charges.data[0]) || null;
  const fromCharge = charge && charge.payment_method_details && charge.payment_method_details.type;
  if (fromCharge) return String(fromCharge);
  if (pi && Array.isArray(pi.payment_method_types) && pi.payment_method_types[0]) {
    return String(pi.payment_method_types[0]);
  }
  return 'nieznana';
}

function resolveCustomerEmail(pi) {
  const charge = (pi && typeof pi.latest_charge === 'object' && pi.latest_charge) ? pi.latest_charge : null;
  const meta = (pi && pi.metadata && typeof pi.metadata === 'object') ? pi.metadata : {};
  return pi?.receipt_email
    || charge?.billing_details?.email
    || meta.email
    || meta.customer_email
    || 'brak – płatność BLIK/anonimowa';
}

function buildSaleEmail(pi) {
  const amountStr = ((Number(pi?.amount) || 0) / 100).toFixed(2);
  const currency = String(pi?.currency || 'pln').toUpperCase();
  const meta = (pi && pi.metadata && typeof pi.metadata === 'object') ? pi.metadata : {};
  const productDesc = pi?.description || meta.product || 'Produkt Neoromantyczny';
  const productKey = meta.product || 'brak';
  const { dateOnly, full: dateTimeFull } = formatWarsawDateTime(pi?.created);
  const method = resolvePaymentMethod(pi);
  const customerEmail = resolveCustomerEmail(pi);
  const piId = pi?.id || 'brak';
  const stripeUrl = `https://dashboard.stripe.com/payments/${encodeURIComponent(piId)}`;
  const ledgerLine = `${dateOnly} | ${amountStr} ${currency} | ${productDesc} | ${piId}`;
  const subject = `💰 Nowa sprzedaż: ${amountStr} ${currency} – ${productDesc}`;

  const metaEntries = Object.entries(meta);
  const metaText = metaEntries.length
    ? metaEntries.map(([k, v]) => `- ${k}: ${v}`).join('\n')
    : '(brak metadanych)';
  const metaHtml = metaEntries.length
    ? metaEntries.map(([k, v]) => `<tr><td style="padding:6px 10px;border:1px solid #e5e7eb;font-family:monospace;">${escHtml(k)}</td><td style="padding:6px 10px;border:1px solid #e5e7eb;font-family:monospace;word-break:break-all;">${escHtml(v)}</td></tr>`).join('')
    : '<tr><td colspan="2" style="padding:8px;border:1px solid #e5e7eb;">(brak metadanych)</td></tr>';

  const text = [
    `NOWA SPRZEDAŻ — NEOROMANTYCZNY.PL`,
    `====================================`,
    `Kwota i waluta: ${amountStr} ${currency}`,
    `Data i godzina (Europe/Warsaw): ${dateTimeFull}`,
    `Produkt (description): ${productDesc}`,
    `Produkt (metadata.product): ${productKey}`,
    `Metoda płatności: ${method}`,
    `E-mail klienta: ${customerEmail}`,
    `Payment Intent ID: ${piId}`,
    `Podgląd w Stripe: ${stripeUrl}`,
    ``,
    `DANE DO ODTWORZENIA RAPORTU (METADATA)`,
    `--------------------------------------`,
    metaText,
    ``,
    `KOPIUJ DO EWIDENCJI SPRZEDAŻY`,
    `-----------------------------`,
    ledgerLine
  ].join('\n');

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;color:#111827;line-height:1.5;">
    <h2 style="margin:0 0 16px;color:#0D0D12;">💰 Nowa sprzedaż: ${escHtml(amountStr)} ${escHtml(currency)}</h2>
    <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
      <tr><td style="padding:7px 10px;border:1px solid #e5e7eb;font-weight:600;width:40%;">Kwota i waluta</td><td style="padding:7px 10px;border:1px solid #e5e7eb;">${escHtml(amountStr)} ${escHtml(currency)}</td></tr>
      <tr><td style="padding:7px 10px;border:1px solid #e5e7eb;font-weight:600;">Data (Europe/Warsaw)</td><td style="padding:7px 10px;border:1px solid #e5e7eb;">${escHtml(dateTimeFull)}</td></tr>
      <tr><td style="padding:7px 10px;border:1px solid #e5e7eb;font-weight:600;">Produkt</td><td style="padding:7px 10px;border:1px solid #e5e7eb;">${escHtml(productDesc)}<br><small style="color:#6b7280;">metadata.product: ${escHtml(productKey)}</small></td></tr>
      <tr><td style="padding:7px 10px;border:1px solid #e5e7eb;font-weight:600;">Metoda płatności</td><td style="padding:7px 10px;border:1px solid #e5e7eb;">${escHtml(method)}</td></tr>
      <tr><td style="padding:7px 10px;border:1px solid #e5e7eb;font-weight:600;">E-mail klienta</td><td style="padding:7px 10px;border:1px solid #e5e7eb;">${escHtml(customerEmail)}</td></tr>
      <tr><td style="padding:7px 10px;border:1px solid #e5e7eb;font-weight:600;">Payment Intent ID</td><td style="padding:7px 10px;border:1px solid #e5e7eb;font-family:monospace;">${escHtml(piId)}<br><a href="${escHtml(stripeUrl)}" target="_blank" rel="noopener noreferrer" style="color:#9a7b2c;">Otwórz transakcję w Stripe &rarr;</a></td></tr>
    </table>
    <h3 style="margin:20px 0 8px;font-size:15px;">Dane do odtworzenia raportu (metadata)</h3>
    <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:13px;">
      ${metaHtml}
    </table>
    <h3 style="margin:20px 0 8px;font-size:15px;">Kopiuj do ewidencji sprzedaży</h3>
    <pre style="background:#f3f4f6;padding:10px 12px;border-radius:6px;font-family:monospace;font-size:12px;overflow-x:auto;">${escHtml(ledgerLine)}</pre>
  </div>`;

  return { subject, text, html };
}

function fetchChargeSafe(chargeId) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey || !chargeId || typeof chargeId !== 'string') return Promise.resolve(null);
  return new Promise((resolve) => {
    const req = https.request({
      hostname: 'api.stripe.com',
      port: 443,
      path: `/v1/charges/${encodeURIComponent(chargeId)}`,
      method: 'GET',
      headers: { Authorization: 'Bearer ' + secretKey.trim() }
    }, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => {
        try {
          resolve(res.statusCode >= 200 && res.statusCode < 300 ? JSON.parse(body) : null);
        } catch (_e) {
          resolve(null);
        }
      });
    });
    req.on('error', () => resolve(null));
    req.end();
  });
}

function buildCustomerEbookEmail(pi, downloadUrl) {
  const meta = (pi && pi.metadata && typeof pi.metadata === 'object') ? pi.metadata : {};
  const productKey = meta.product || '';
  const bumpKey = meta.order_bump || '';
  const includesEbook = productKey === 'prezentownik' || bumpKey === 'prezentownik_bump';
  const email = resolveCustomerEmail(pi);
  if (!includesEbook || !downloadUrl || !email || !email.includes('@')) {
    return null;
  }
  const safeUrl = escHtml(downloadUrl);
  const subject = 'Twój e-book: Zodiakalny Prezentownik (PDF) — Neoromantyczny';
  const text = [
    'Dziękujemy za zakup w Neoromantyczny.pl!',
    '',
    'Twój e-book „Zodiakalny Prezentownik” (136 stron PDF) jest gotowy do pobrania:',
    downloadUrl,
    '',
    'Jeśli przycisk lub link nie działa, odpisz na tego maila lub napisz na kontakt@neoromantyczny.pl.',
    'Pozdrawiamy, Michał Krupiński / Neoromantyczny'
  ].join('\n');

  const html = `
  <div style="background:#0D0D12;color:#FAF8F5;font-family:Inter,Arial,sans-serif;padding:32px 18px;">
    <div style="max-width:560px;margin:0 auto;background:#15151E;border:1px solid rgba(201,168,76,0.42);border-radius:18px;padding:30px 26px;">
      <div style="font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#C9A84C;text-transform:uppercase;margin-bottom:16px;text-align:center;">NEOROMANTYCZNY &bull; NATYCHMIASTOWY DOSTĘP PDF</div>
      <div style="text-align:center;margin:0 0 18px;">
        <img src="https://neoromantyczny.pl/hero_mockup.png" alt="Okładka e-booka Zodiakalny Prezentownik" width="140" style="display:inline-block;width:140px;max-width:100%;height:auto;border-radius:10px;border:1px solid rgba(201,168,76,0.45);" />
      </div>
      <h1 style="font-family:Georgia,serif;font-size:24px;line-height:1.25;margin:0 0 14px;color:#FAF8F5;text-align:center;">Twój <em>Zodiakalny Prezentownik</em> jest gotowy</h1>
      <p style="font-size:15px;line-height:1.6;color:rgba(250,248,245,0.82);margin:0 0 22px;">Dziękujemy za zamówienie. Kliknij przycisk poniżej, aby pobrać pełne wydanie e-booka (136 stron PDF):</p>
      <div style="text-align:center;margin:24px 0;">
        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#C9A84C;color:#0D0D12;font-weight:700;font-size:15px;text-decoration:none;padding:14px 28px;border-radius:999px;">Pobierz Zodiakalny Prezentownik (PDF) &rarr;</a>
      </div>
      <p style="font-size:12px;line-height:1.55;color:rgba(250,248,245,0.58);margin:18px 0 0;word-break:break-all;">Bezpośredni link: <a href="${safeUrl}" style="color:#C9A84C;">${safeUrl}</a></p>
      <hr style="border:0;border-top:1px solid rgba(255,255,255,0.08);margin:22px 0;">
      <p style="font-size:12px;color:rgba(250,248,245,0.55);margin:0;">W razie pytań odpisz na tego maila lub napisz na <a href="mailto:kontakt@neoromantyczny.pl" style="color:#C9A84C;">kontakt@neoromantyczny.pl</a>.</p>
    </div>
  </div>`;

  return { to: [email], replyTo: SALES_NOTIFY_EMAIL, subject, text, html };
}

function buildCustomerReportEmail(pi) {
  const meta = (pi && pi.metadata && typeof pi.metadata === 'object') ? pi.metadata : {};
  const productKey = String(meta.product || '').trim();
  if (meta.send_report_email !== '1' || !productKey || productKey === 'prezentownik') {
    return null;
  }
  const email = resolveCustomerEmail(pi);
  if (!email || !email.includes('@')) {
    return null;
  }

  const DEFAULT_PATHS = {
    synastria: '/kalkulator-synastrii/',
    astrokartografia: '/kalkulator-astrokartografii/',
    dyspozytorzy: '/kalkulator-dyspozytorow/',
    saturn: '/kalkulator-powrotu-saturna/',
    solariusz: '/kalkulator-solariusza/',
    moon_phase: '/kalkulator-faz-ksiezyca/'
  };
  const rawPath = (typeof meta.return_path === 'string' && /^\/kalkulator-[a-z0-9-]+\/?$/i.test(meta.return_path.trim()))
    ? meta.return_path.trim()
    : (DEFAULT_PATHS[productKey] || '/');
  const chartHash = String(meta.chart_hash || '').replace(/[^a-zA-Z0-9_|:.,-]/g, '').slice(0, 140);
  const bumpKey = String(meta.order_bump || '').trim();
  const piId = String(pi?.id || '').trim();

  const u = new URL(`https://neoromantyczny.pl${rawPath}`);
  u.searchParams.set('luxe_product', productKey);
  if (piId) u.searchParams.set('payment_intent', piId);
  u.searchParams.set('redirect_status', 'succeeded');
  if (chartHash) u.searchParams.set('luxe_chart', chartHash);
  if (bumpKey) u.searchParams.set('luxe_bump', bumpKey);
  const reportUrl = u.toString();

  const amountStr = ((Number(pi?.amount) || 0) / 100).toFixed(2);
  const currency = String(pi?.currency || 'pln').toUpperCase();
  const { full: dateTimeFull } = formatWarsawDateTime(pi?.created);
  const productDesc = pi?.description || 'Raport Astrologiczny Neoromantyczny';
  const chartParams = String(meta.chart_params || '').trim();

  const safeUrl = escHtml(reportUrl);
  const isMoon = productKey === 'moon_phase';
  const subject = isMoon
    ? `Wasze Księżyce i plakat 9:16 są gotowe — Neoromantyczny`
    : `Potwierdzenie płatności i dostęp do raportu PDF — Neoromantyczny`;
  const headingHtml = isMoon
    ? `Wasze Księżyce i plakat <em>9:16</em> są gotowe`
    : `Twój raport i wersja <em>PDF A4</em> są gotowe`;
  const introText = isMoon
    ? `Dziękujemy za opłacenie zamówienia. Poniżej znajdziesz potwierdzenie transakcji oraz bezpośredni przycisk powrotu do Waszych tarcz Księżyca, analizy dopasowania i plakatu 9:16 na Stories:`
    : `Dziękujemy za opłacenie zamówienia. Poniżej znajdziesz potwierdzenie transakcji oraz bezpośredni przycisk powrotu do pełnej treści raportu i wydruku PDF:`;
  const ctaLabel = isMoon
    ? `Otwórz Wasze Księżyce i Plakat 9:16 &rarr;`
    : `Otwórz Raport i Zapisz PDF (A4) &rarr;`;
  const moonCreditText = isMoon
    ? `\nMasz już 17 zł rabatu na Pełny Raport Synastrii (33 zł zamiast 50 zł) — zapłacone tutaj 17 zł odliczy się automatycznie w kalkulatorze: https://neoromantyczny.pl/kalkulator-synastrii/\n`
    : '';
  const moonCreditHtml = isMoon
    ? `
      <div style="background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.38);border-radius:12px;padding:14px 16px;margin:20px 0 0;font-size:13px;line-height:1.55;">
        <div style="color:#C9A84C;font-weight:700;margin-bottom:4px;">Masz już 17 zł rabatu na Pełny Raport Synastrii</div>
        <div style="color:rgba(250,248,245,0.85);">Zapłacone tutaj <strong>17 zł</strong> odliczy się automatycznie od pełnego, 7-rozdziałowego Raportu Synastrii (<strong>33 zł zamiast 50 zł</strong>) dla tej samej pary.</div>
        <div style="margin-top:8px;"><a href="https://neoromantyczny.pl/kalkulator-synastrii/" style="color:#C9A84C;font-weight:600;text-decoration:none;">Przejdź do Kalkulatora Synastrii &rarr;</a></div>
      </div>`
    : '';
  const text = [
    'Dziękujemy za zakup w Neoromantyczny.pl!',
    '',
    `Produkt: ${productDesc}`,
    `Kwota: ${amountStr} ${currency}`,
    `Data: ${dateTimeFull}`,
    `ID transakcji: ${piId}`,
    chartParams ? `Parametry obliczeń: ${chartParams}` : '',
    '',
    isMoon
      ? 'Kliknij poniższy link, aby otworzyć Wasze tarcze Księżyca, analizę dopasowania i plakat 9:16:'
      : 'Kliknij poniższy link, aby otworzyć swój odblokowany raport i zapisać go jako PDF A4:',
    reportUrl,
    moonCreditText,
    'W razie pytań odpisz na tego maila lub napisz na kontakt@neoromantyczny.pl.',
    'Pozdrawiamy, Michał Krupiński / Neoromantyczny'
  ].filter(Boolean).join('\n');

  const html = `
  <div style="background:#0D0D12;color:#FAF8F5;font-family:Inter,Arial,sans-serif;padding:32px 18px;">
    <div style="max-width:560px;margin:0 auto;background:#15151E;border:1px solid rgba(201,168,76,0.42);border-radius:18px;padding:30px 26px;">
      <div style="font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#C9A84C;text-transform:uppercase;margin-bottom:14px;text-align:center;">NEOROMANTYCZNY &bull; POTWIERDZENIE PŁATNOŚCI</div>
      <h1 style="font-family:Georgia,serif;font-size:23px;line-height:1.25;margin:0 0 12px;color:#FAF8F5;text-align:center;">${headingHtml}</h1>
      <p style="font-size:14px;line-height:1.6;color:rgba(250,248,245,0.82);margin:0 0 18px;">${introText}</p>
      <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(201,168,76,0.25);border-radius:12px;padding:14px 16px;margin-bottom:20px;font-size:13px;line-height:1.55;">
        <div><strong>Produkt:</strong> ${escHtml(productDesc)}</div>
        <div><strong>Kwota:</strong> ${escHtml(amountStr)} ${escHtml(currency)}</div>
        <div><strong>Data:</strong> ${escHtml(dateTimeFull)}</div>
        ${chartParams ? `<div><strong>Dane raportu:</strong> ${escHtml(chartParams)}</div>` : ''}
        <div style="font-family:monospace;font-size:11px;color:rgba(250,248,245,0.62);margin-top:4px;">ID: ${escHtml(piId)}</div>
      </div>
      <div style="text-align:center;margin:22px 0;">
        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#C9A84C;color:#0D0D12;font-weight:700;font-size:15px;text-decoration:none;padding:14px 28px;border-radius:999px;">${ctaLabel}</a>
      </div>
      <p style="font-size:12px;line-height:1.55;color:rgba(250,248,245,0.58);margin:16px 0 0;word-break:break-all;">Bezpośredni link: <a href="${safeUrl}" style="color:#C9A84C;">${safeUrl}</a></p>
      ${moonCreditHtml}
      <hr style="border:0;border-top:1px solid rgba(255,255,255,0.08);margin:20px 0;">
      <p style="font-size:12px;color:rgba(250,248,245,0.55);margin:0;">W razie pytań odpisz na tego maila lub napisz na <a href="mailto:kontakt@neoromantyczny.pl" style="color:#C9A84C;">kontakt@neoromantyczny.pl</a>.</p>
    </div>
  </div>`;

  return { to: [email], replyTo: SALES_NOTIFY_EMAIL, subject, text, html };
}

function sendResendEmail({ to = [SALES_NOTIFY_EMAIL], replyTo, subject, text, html }) {
  if (!RESEND_API_KEY) {
    console.warn('[stripe-webhook] Brak RESEND_API_KEY – pominięto wysyłkę maila. Treść:\n' + text);
    return Promise.resolve({ skipped: true });
  }
  const payloadObj = {
    from: SALES_FROM_EMAIL,
    to,
    subject,
    text,
    html
  };
  if (replyTo) payloadObj.reply_to = replyTo;
  const payload = JSON.stringify(payloadObj);
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'api.resend.com',
      port: 443,
      path: '/emails',
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY.trim(),
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ sent: true, statusCode: res.statusCode });
        } else {
          reject(new Error(`Resend HTTP ${res.statusCode}: ${body.slice(0, 200)}`));
        }
      });
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function sendMetaCapiPurchase(pi) {
  const token = META_CAPI_TOKEN && META_CAPI_TOKEN.trim();
  const meta = (pi && pi.metadata && typeof pi.metadata === 'object') ? pi.metadata : {};
  if (!token || meta.meta_consent !== '1' || !pi?.id) {
    return Promise.resolve({ skipped: true });
  }
  const userData = {};
  if (meta.meta_fbp) userData.fbp = String(meta.meta_fbp).slice(0, 120);
  if (meta.meta_fbc) userData.fbc = String(meta.meta_fbc).slice(0, 120);
  const email = resolveCustomerEmail(pi);
  if (email && email.includes('@')) {
    userData.em = [crypto.createHash('sha256').update(email.trim().toLowerCase()).digest('hex')];
  }
  const productKey = meta.product || 'prezentownik';
  const bumpKey = meta.order_bump ? String(meta.order_bump).slice(0, 60) : '';
  const eventObj = {
    event_name: 'Purchase',
    event_time: Number(pi?.created) || Math.floor(Date.now() / 1000),
    event_id: pi.id,
    action_source: 'website',
    user_data: userData,
    custom_data: {
      currency: String(pi?.currency || 'pln').toUpperCase(),
      value: Number(((Number(pi?.amount) || 0) / 100).toFixed(2)),
      content_name: pi?.description || productKey,
      content_ids: bumpKey ? [productKey, bumpKey] : [productKey],
      content_type: 'product',
      num_items: bumpKey ? 2 : 1
    }
  };
  if (meta.meta_source_url && /^https:\/\/(www\.)?neoromantyczny\.pl\//i.test(meta.meta_source_url)) {
    eventObj.event_source_url = String(meta.meta_source_url).slice(0, 300);
  }
  const payload = JSON.stringify({ data: [eventObj] });
  return new Promise((resolve) => {
    const req = https.request({
      hostname: 'graph.facebook.com',
      port: 443,
      path: `/v21.0/${encodeURIComponent(META_PIXEL_ID)}/events?access_token=${encodeURIComponent(token)}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          console.error(`[stripe-webhook] Meta CAPI HTTP ${res.statusCode}: ${body.slice(0, 160)}`);
        }
        resolve({ statusCode: res.statusCode });
      });
    });
    req.on('error', (err) => {
      console.error('[stripe-webhook] Błąd połączenia Meta CAPI:', err?.message || 'network');
      resolve({ error: true });
    });
    req.write(payload);
    req.end();
  });
}

function recordSaleToLedger(pi, event) {
  const secret = (STRIPE_WEBHOOK_SECRET || process.env.ADMIN_PASSWORD || '').trim();
  if (!secret) return Promise.resolve({ skipped: true });
  const host = event?.headers?.host || 'neoromantyczny.pl';
  const proto = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host) ? 'http' : 'https';
  const baseUrl = process.env.URL || `${proto}://${host}`;
  const target = new URL('/api/sales-ledger/record', baseUrl);
  const meta = (pi && pi.metadata && typeof pi.metadata === 'object') ? pi.metadata : {};
  const bodyStr = JSON.stringify({
    id: pi?.id || '',
    created: pi?.created || Math.floor(Date.now() / 1000),
    amount: Number(pi?.amount) || 0,
    currency: String(pi?.currency || 'pln').toUpperCase(),
    product: pi?.description || meta.product || 'Produkt Neoromantyczny',
    productKey: meta.product || '',
    method: resolvePaymentMethod(pi),
    email: resolveCustomerEmail(pi),
    chartHash: meta.chart_hash || '',
    chartParams: meta.chart_params || ''
  });
  const ts = String(Math.floor(Date.now() / 1000));
  const sig = crypto.createHmac('sha256', `${secret}:neo_ledger_v1`).update(`${ts}.${bodyStr}`, 'utf8').digest('hex');
  const transport = target.protocol === 'http:' ? http : https;
  return new Promise((resolve) => {
    const req = transport.request(target, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(bodyStr),
        'x-neo-ledger-ts': ts,
        'x-neo-ledger-sig': sig
      }
    }, (res) => {
      let out = '';
      res.on('data', (c) => { out += c; });
      res.on('end', () => resolve({ statusCode: res.statusCode, out: out.slice(0, 120) }));
    });
    req.on('error', (err) => {
      console.error('[stripe-webhook] Błąd zapisu do ewidencji:', err?.message || err);
      resolve({ error: true });
    });
    req.write(bodyStr);
    req.end();
  });
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }
  if (!STRIPE_WEBHOOK_SECRET) {
    console.error('[stripe-webhook] Brak zmiennej STRIPE_WEBHOOK_SECRET');
    return { statusCode: 500, body: JSON.stringify({ error: 'Webhook secret not configured' }) };
  }

  const rawBody = event.isBase64Encoded
    ? Buffer.from(event.body || '', 'base64').toString('utf8')
    : (event.body || '');
  const sigHeader = event.headers?.['stripe-signature'] || event.headers?.['Stripe-Signature'] || '';

  if (!verifyStripeSignature(rawBody, sigHeader, STRIPE_WEBHOOK_SECRET)) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid Stripe signature' }) };
  }

  let stripeEvent;
  try {
    stripeEvent = JSON.parse(rawBody);
  } catch (_e) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON payload' }) };
  }

  if (stripeEvent.type === 'payment_intent.succeeded') {
    try {
      const pi = stripeEvent.data?.object || {};
      if (typeof pi.latest_charge === 'string') {
        const expandedCharge = await fetchChargeSafe(pi.latest_charge);
        if (expandedCharge) pi.latest_charge = expandedCharge;
      }
      const emailData = buildSaleEmail(pi);
      const customerEmailData = buildCustomerEbookEmail(pi, EBOOK_URL);
      const customerReportData = buildCustomerReportEmail(pi);
      const tasks = [
        sendResendEmail(emailData).catch((err) => {
          console.error('[stripe-webhook] Błąd wysyłki e-maila:', err?.message || err);
        }),
        recordSaleToLedger(pi, event).catch((err) => {
          console.error('[stripe-webhook] Błąd zapisu do ewidencji:', err?.message || err);
        }),
        sendMetaCapiPurchase(pi).catch((err) => {
          console.error('[stripe-webhook] Błąd Meta CAPI:', err?.message || 'error');
        })
      ];
      if (customerEmailData) {
        tasks.push(
          sendResendEmail(customerEmailData).catch((err) => {
            console.error('[stripe-webhook] Błąd wysyłki e-booka do klienta:', err?.message || err);
          })
        );
      }
      if (customerReportData) {
        tasks.push(
          sendResendEmail(customerReportData).catch((err) => {
            console.error('[stripe-webhook] Błąd wysyłki raportu do klienta:', err?.message || err);
          })
        );
      }
      await Promise.allSettled(tasks);
    } catch (err) {
      console.error('[stripe-webhook] Błąd obsługi powiadomienia e-mail:', err?.message || err);
    }
  }

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ received: true })
  };
}

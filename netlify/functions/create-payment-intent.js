import https from 'https';
import crypto from 'crypto';

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;

function getUnlockHmacKey() {
  const custom = process.env.UNLOCK_HMAC_SECRET;
  if (custom && custom.trim()) return custom.trim();
  return crypto.createHmac('sha256', STRIPE_SECRET_KEY.trim()).update('neo_unlock_hmac_v2').digest();
}

function verifyMoonCredit(credit) {
  if (!credit || typeof credit !== 'object') return false;
  const pi = String(credit.pi || '');
  const token = String(credit.token || '');
  const ts = Number(credit.ts) || 0;
  const chartHash = String(credit.chartHash || '').replace(/[^a-zA-Z0-9_|:.,-]/g, '').slice(0, 140);
  const bumpKey = String(credit.orderBump || '').trim();
  const nowMs = Date.now();
  if (!/^pi_[a-zA-Z0-9_]+$/.test(pi) || !/^[a-f0-9]{64}$/i.test(token)) return false;
  if (ts <= 0 || ts > nowMs + 60000 || (nowMs - ts) > 30 * 24 * 60 * 60 * 1000) return false;
  const boundHash = chartHash || 'moon_phase';
  const payload = bumpKey
    ? `moon_phase|${boundHash}|${pi}|${ts}|${bumpKey}`
    : `moon_phase|${boundHash}|${pi}|${ts}`;
  const expectedHex = crypto.createHmac('sha256', getUnlockHmacKey()).update(payload).digest('hex');
  const aBuf = Buffer.from(token.toLowerCase(), 'hex');
  const bBuf = Buffer.from(expectedHex, 'hex');
  return aBuf.length === bBuf.length && crypto.timingSafeEqual(aBuf, bBuf);
}

const PRODUCTS = {
  'prezentownik': { amount: '4700', description: 'Zodiakalny Prezentownik (E-book PDF)' },
  'synastria': { amount: '6700', description: 'Pełny Raport Synastrii Partnerskiej (7 Rozdziałów + PDF A4)' },
  'astrokartografia': { amount: '3900', description: 'Atlas Astrokartograficzny (Pełny Raport Relokacyjny)' },
  'dyspozytorzy': { amount: '2900', description: 'Architektura Podświadomości: Raport Władcy Horoskopu' },
  'saturn': { amount: '4700', description: 'Protokół Przetrwania Powrotu Saturna (The Chronos Protocol)' },
  'solariusz': { amount: '3900', description: 'Pełny Raport Solariusza (6 Rozdziałów + PDF A4)' },
  'moon_phase': { amount: '1700', description: 'Księżycowy Raport Cienia i Przywiązania (Soulmate Moon Phase PRO)' }
};

const ORDER_BUMPS = {
  'prezentownik_bump': {
    amount: 2700,
    allowedFor: ['synastria', 'moon_phase'],
    description: 'Zodiakalny Prezentownik (E-book PDF — Order Bump)'
  }
};

const PROMO_CODES = {
  'admin': { type: 'fixed_price', targetAmount: 200, label: 'Kod promocyjny: ADMIN (2,00 PLN)' },
  'skorpion': { type: 'discount', discountAmount: 1700, label: 'Kod promocyjny: SKORPION (-17,00 PLN)' }
};

function computePricing(productKey, orderBumpKey, moonCreditApplied, promoCodeRaw) {
  const prod = PRODUCTS[productKey] || PRODUCTS['synastria'];
  const bump = orderBumpKey ? ORDER_BUMPS[orderBumpKey] : null;
  const baseTotal = Number(prod.amount) + (bump ? bump.amount : 0);
  const moonDiscount = (productKey === 'synastria' && moonCreditApplied) ? 1700 : 0;
  const afterMoon = Math.max(200, baseTotal - moonDiscount);
  const normalizedPromo = String(promoCodeRaw || '').trim().toLowerCase();
  const promoCfg = normalizedPromo && PROMO_CODES[normalizedPromo] ? PROMO_CODES[normalizedPromo] : null;

  let totalAmount = afterMoon;
  let promoDiscount = 0;
  if (promoCfg) {
    if (promoCfg.type === 'fixed_price') {
      promoDiscount = Math.max(0, afterMoon - promoCfg.targetAmount);
      totalAmount = promoCfg.targetAmount;
    } else if (promoCfg.type === 'discount') {
      totalAmount = Math.max(200, afterMoon - promoCfg.discountAmount);
      promoDiscount = Math.max(0, afterMoon - totalAmount);
    }
  }
  return {
    totalAmount,
    moonDiscount,
    promoCode: promoCfg ? normalizedPromo : '',
    promoDiscount,
    promoLabel: promoCfg ? promoCfg.label : ''
  };
}

const ipRateBuckets = new Map();
const RATE_WINDOW_MS = 60000;
const RATE_MAX_REQ = 15;

function isRateLimited(event) {
  const hdrs = (event && event.headers) || {};
  const rawIp = hdrs['x-nf-client-connection-ip'] || hdrs['client-ip'] || hdrs['x-forwarded-for'] || 'unknown';
  const ip = String(rawIp).split(',')[0].trim();
  const now = Date.now();
  if (ipRateBuckets.size > 500) {
    for (const [k, v] of ipRateBuckets.entries()) {
      if (now - v.start > RATE_WINDOW_MS) ipRateBuckets.delete(k);
    }
  }
  const bucket = ipRateBuckets.get(ip);
  if (!bucket || now - bucket.start > RATE_WINDOW_MS) {
    ipRateBuckets.set(ip, { start: now, count: 1 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_MAX_REQ;
}

function isAllowedOrigin(event) {
  const origin = (event && event.headers && (event.headers.origin || event.headers.Origin)) || '';
  const isDevEnv = process.env.NETLIFY_DEV === 'true' || (typeof process.env.CONTEXT === 'string' && process.env.CONTEXT !== 'production');
  if (/^https:\/\/(www\.)?neoromantyczny\.pl$/.test(origin)) return true;
  if (isDevEnv && (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) || /^https:\/\/[a-z0-9-]+\.netlify\.app$/.test(origin))) {
    return true;
  }
  return false;
}

function getCorsHeaders(event) {
  const origin = (event && event.headers && (event.headers.origin || event.headers.Origin)) || '';
  const allowOrigin = isAllowedOrigin(event) ? origin : 'https://neoromantyczny.pl';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8'
  };
}

export async function handler(event, context) {
  const corsHeaders = getCorsHeaders(event);

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: corsHeaders, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  if (!isAllowedOrigin(event)) {
    return { statusCode: 403, headers: corsHeaders, body: JSON.stringify({ error: 'Niedozwolone źródło żądania.' }) };
  }

  if (isRateLimited(event)) {
    return { statusCode: 429, headers: corsHeaders, body: JSON.stringify({ error: 'Zbyt wiele prób. Odczekaj chwilę i spróbuj ponownie.' }) };
  }

  if (event.body && event.body.length > 4096) {
    return { statusCode: 413, headers: corsHeaders, body: JSON.stringify({ error: 'Zbyt duży rozmiar żądania.' }) };
  }

  if (!STRIPE_SECRET_KEY) {
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Usługa płatności jest chwilowo niedostępna.' })
    };
  }

  let productKey = 'synastria';
  let orderBumpKey = '';
  let customerEmail = '';
  let chartHash = '';
  let chartParams = '';
  let metaConsent = false;
  let metaFbp = '';
  let metaFbc = '';
  let metaSourceUrl = '';
  let moonCreditApplied = false;
  let promoCode = '';
  let action = '';
  let sendReportEmail = false;
  let returnPath = '';
  if (event.body) {
    try {
      const payload = JSON.parse(event.body);
      if (payload.action === 'validate_promo') {
        action = 'validate_promo';
      }
      if (payload.product !== undefined) {
        if (!PRODUCTS[payload.product]) {
          return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Nieznany produkt.' }) };
        }
        productKey = payload.product;
      } else if (payload.pair) {
        productKey = 'synastria';
      }
      if (payload.orderBump !== undefined && payload.orderBump !== null && String(payload.orderBump).trim() !== '') {
        const candidateBump = String(payload.orderBump).trim();
        const bumpCfg = ORDER_BUMPS[candidateBump];
        if (!bumpCfg || !bumpCfg.allowedFor.includes(productKey)) {
          return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Nieprawidłowy dodatek do zamówienia.' }) };
        }
        orderBumpKey = candidateBump;
      }
      if (payload.promoCode !== undefined && payload.promoCode !== null && String(payload.promoCode).trim() !== '') {
        const candidatePromo = String(payload.promoCode).trim().toLowerCase().slice(0, 40);
        if (!PROMO_CODES[candidatePromo]) {
          return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ valid: false, error: 'Nieprawidłowy kod promocyjny.' }) };
        }
        promoCode = candidatePromo;
      }
      if (payload.customerEmail !== undefined && payload.customerEmail !== null && String(payload.customerEmail).trim() !== '') {
        const candidateEmail = String(payload.customerEmail).trim().slice(0, 120);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(candidateEmail)) {
          return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Nieprawidłowy adres e-mail.' }) };
        }
        customerEmail = candidateEmail;
      }
      if (payload.chartHash) {
        chartHash = String(payload.chartHash).replace(/[^a-zA-Z0-9_|:.,-]/g, '').slice(0, 140);
      }
      if (payload.chartParams) {
        chartParams = String(payload.chartParams).replace(/[\r\n\t]+/g, ' ').trim().slice(0, 450);
      }
      if (productKey === 'synastria' && verifyMoonCredit(payload.moonCredit)) {
        moonCreditApplied = true;
      }
      if (payload.sendReportEmail === true) {
        sendReportEmail = true;
        if (typeof payload.returnPath === 'string' && /^\/kalkulator-[a-z0-9-]+\/?$/i.test(payload.returnPath.trim())) {
          returnPath = payload.returnPath.trim().slice(0, 100);
        }
      }
      if (payload.metaConsent === true) {
        metaConsent = true;
        if (typeof payload.fbp === 'string') {
          metaFbp = payload.fbp.replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 120);
        }
        if (typeof payload.fbc === 'string') {
          metaFbc = payload.fbc.replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 120);
        }
        if (typeof payload.sourceUrl === 'string' && /^https:\/\/(www\.)?neoromantyczny\.pl\//i.test(payload.sourceUrl)) {
          metaSourceUrl = payload.sourceUrl.trim().slice(0, 300);
        }
      }
    } catch (e) {
      return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Nieprawidłowy format JSON.' }) };
    }
  }

  if (action === 'validate_promo') {
    if (!promoCode) {
      return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ valid: false, error: 'Wpisz kod promocyjny.' }) };
    }
    const pricing = computePricing(productKey, orderBumpKey, moonCreditApplied, promoCode);
    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({
        valid: true,
        promoCode: pricing.promoCode,
        promoDiscount: pricing.promoDiscount,
        totalAmount: pricing.totalAmount,
        label: pricing.promoLabel
      })
    };
  }

  if (productKey !== 'prezentownik' && !chartHash) {
    return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Brak identyfikatora wykresu.' }) };
  }

  return new Promise((resolve) => {
    const prod = PRODUCTS[productKey] || PRODUCTS['synastria'];
    const bump = orderBumpKey ? ORDER_BUMPS[orderBumpKey] : null;
    const pricing = computePricing(productKey, orderBumpKey, moonCreditApplied, promoCode);
    const totalAmount = pricing.totalAmount;
    const description = bump ? `${prod.description} + ${bump.description}` : prod.description;

    const params = {
      amount: String(totalAmount),
      currency: 'pln',
      'automatic_payment_methods[enabled]': 'true',
      description: description,
      'metadata[product]': productKey
    };
    if (orderBumpKey) {
      params['metadata[order_bump]'] = orderBumpKey;
    }
    if (moonCreditApplied) {
      params['metadata[moon_credit]'] = '1700';
    }
    if (pricing.promoCode) {
      params['metadata[promo_code]'] = pricing.promoCode;
      params['metadata[promo_discount]'] = String(pricing.promoDiscount);
    }
    if (sendReportEmail) {
      params['metadata[send_report_email]'] = '1';
      if (returnPath) params['metadata[return_path]'] = returnPath;
    }
    if (customerEmail) {
      params.receipt_email = customerEmail;
      params['metadata[customer_email]'] = customerEmail;
    }
    if (chartHash) {
      params['metadata[chart_hash]'] = chartHash;
    }
    if (chartParams) {
      params['metadata[chart_params]'] = chartParams;
    }
    if (metaConsent) {
      params['metadata[meta_consent]'] = '1';
      if (metaFbp) params['metadata[meta_fbp]'] = metaFbp;
      if (metaFbc) params['metadata[meta_fbc]'] = metaFbc;
      if (metaSourceUrl) params['metadata[meta_source_url]'] = metaSourceUrl;
    }
    const postData = new URLSearchParams(params).toString();

    const options = {
      hostname: 'api.stripe.com',
      port: 443,
      path: '/v1/payment_intents',
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + STRIPE_SECRET_KEY.trim(),
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({
              statusCode: 200,
              headers: corsHeaders,
              body: JSON.stringify({
                clientSecret: parsed.client_secret,
                amount: parsed.amount,
                currency: parsed.currency,
                product: productKey,
                orderBump: orderBumpKey || ''
              })
            });
          } else {
            const safeMsg = res.statusCode >= 500
              ? 'Błąd operatora płatności. Spróbuj ponownie za chwilę.'
              : (parsed.error?.message || 'Błąd Stripe API');
            resolve({
              statusCode: res.statusCode,
              headers: corsHeaders,
              body: JSON.stringify({ error: safeMsg })
            });
          }
        } catch (e) {
          resolve({
            statusCode: 500,
            headers: corsHeaders,
            body: JSON.stringify({ error: 'Błąd przetwarzania odpowiedzi Stripe.' })
          });
        }
      });
    });

    req.on('error', (_err) => {
      resolve({
        statusCode: 500,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Błąd połączenia z operatorem płatności Stripe.' })
      });
    });

    req.write(postData);
    req.end();
  });
}

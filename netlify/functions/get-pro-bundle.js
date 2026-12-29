import fs from 'fs';
import path from 'path';
import {
  verifyUnlockToken,
  createRateLimiter,
  isAllowedOrigin,
  getCorsHeaders,
  respond
} from './_unlock-auth.js';

const PRO_BASE_DIR = typeof __dirname !== 'undefined'
  ? __dirname
  : path.resolve(process.cwd(), 'netlify', 'functions');
const isRateLimited = createRateLimiter(20, 60000);

const PRO_BUNDLES = {
  synastria: [
    path.join('pro-data', 'synastry-texts-pro.js'),
    path.join('pro-data', 'synastry-v3-data.js')
  ],
  saturn: [
    path.join('pro-data', 'saturn', 'saturn-data-protocol-2.js'),
    path.join('pro-data', 'saturn', 'saturn-data-protocol-3.js'),
    path.join('pro-data', 'saturn', 'saturn-render-protocol-full.js')
  ],
  moon_phase: [
    path.join('pro-data', 'moon-phase-pro.js')
  ],
  astrokartografia: [
    path.join('pro-data', 'astrokartografia-pro.js')
  ]
};

const bundleCache = new Map();
function loadProBundle(productKey) {
  if (bundleCache.has(productKey)) return bundleCache.get(productKey);
  const files = PRO_BUNDLES[productKey];
  if (!files) return null;
  const script = files.map((rel) => fs.readFileSync(path.join(PRO_BASE_DIR, rel), 'utf8')).join('\n;\n');
  bundleCache.set(productKey, script);
  return script;
}

export async function handler(event) {
  const headers = getCorsHeaders(event);

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }
  if (event.httpMethod !== 'POST') {
    return respond(headers, 405, { ok: false, error: 'Method Not Allowed' });
  }
  if (!isAllowedOrigin(event)) {
    return respond(headers, 403, { ok: false, error: 'Niedozwolone źródło żądania.' });
  }
  if (isRateLimited(event)) {
    return respond(headers, 429, { ok: false, error: 'Zbyt wiele prób. Odczekaj chwilę.' });
  }
  if (event.body && event.body.length > 4096) {
    return respond(headers, 413, { ok: false, error: 'Zbyt duży rozmiar żądania.' });
  }
  if (!process.env.STRIPE_SECRET_KEY && !process.env.UNLOCK_HMAC_SECRET) {
    return respond(headers, 500, { ok: false, error: 'Usługa jest chwilowo niedostępna.' });
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (_e) {
    return respond(headers, 400, { ok: false, error: 'Nieprawidłowy format JSON.' });
  }

  const productKey = String(body.product || 'synastria').trim();
  if (!PRO_BUNDLES[productKey]) {
    return respond(headers, 400, { ok: false, error: 'Nieznany produkt.' });
  }

  const paymentIntentId = String(body.paymentIntentId || '');
  const chartHash = String(body.chartHash || '').replace(/[^a-zA-Z0-9_|:.,-]/g, '').slice(0, 140);
  const orderBump = String(body.orderBump || '').trim();
  const unlockTs = Number(body.unlockTs) || 0;
  const unlockToken = String(body.unlockToken || '');

  if (!/^pi_[a-zA-Z0-9_]+$/.test(paymentIntentId) || !chartHash) {
    return respond(headers, 400, { ok: false, error: 'Brak wymaganych parametrów odblokowania.' });
  }

  const { valid } = verifyUnlockToken({
    productKey,
    boundHash: chartHash,
    paymentIntentId,
    ts: unlockTs,
    token: unlockToken,
    bumpKey: orderBump
  });

  if (!valid) {
    return respond(headers, 403, { ok: false, error: 'Nieprawidłowy lub wygasły token dostępu.' });
  }

  try {
    const script = loadProBundle(productKey);
    return respond(headers, 200, { ok: true, product: productKey, script });
  } catch (_e) {
    return respond(headers, 500, { ok: false, error: 'Błąd ładowania modułu raportu.' });
  }
}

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

let cachedBundle = null;
function loadProBundle() {
  if (cachedBundle) return cachedBundle;
  const proTexts = fs.readFileSync(path.join(PRO_BASE_DIR, 'pro-data', 'synastry-texts-pro.js'), 'utf8');
  const v3Data = fs.readFileSync(path.join(PRO_BASE_DIR, 'pro-data', 'synastry-v3-data.js'), 'utf8');
  cachedBundle = `${proTexts}\n;\n${v3Data}`;
  return cachedBundle;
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

  const paymentIntentId = String(body.paymentIntentId || '');
  const chartHash = String(body.chartHash || '').replace(/[^a-zA-Z0-9_|:.,-]/g, '').slice(0, 140);
  const orderBump = String(body.orderBump || '').trim();
  const unlockTs = Number(body.unlockTs) || 0;
  const unlockToken = String(body.unlockToken || '');

  if (!/^pi_[a-zA-Z0-9_]+$/.test(paymentIntentId) || !chartHash) {
    return respond(headers, 400, { ok: false, error: 'Brak wymaganych parametrów odblokowania.' });
  }

  const { valid } = verifyUnlockToken({
    productKey: 'synastria',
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
    const script = loadProBundle();
    return respond(headers, 200, { ok: true, script });
  } catch (_e) {
    return respond(headers, 500, { ok: false, error: 'Błąd ładowania modułu raportu.' });
  }
}

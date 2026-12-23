import crypto from 'crypto';

export const CHECK_TOKEN_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export function getUnlockHmacKey() {
  const custom = process.env.UNLOCK_HMAC_SECRET;
  if (custom && custom.trim()) return custom.trim();
  const stripeKey = (process.env.STRIPE_SECRET_KEY || '').trim();
  return crypto.createHmac('sha256', stripeKey).update('neo_unlock_hmac_v2').digest();
}

export function signUnlockToken(productKey, boundHash, paymentIntentId, ts, bumpKey) {
  const payload = bumpKey
    ? `${productKey}|${boundHash}|${paymentIntentId}|${ts}|${bumpKey}`
    : `${productKey}|${boundHash}|${paymentIntentId}|${ts}`;
  return crypto.createHmac('sha256', getUnlockHmacKey()).update(payload).digest('hex');
}

export function verifyUnlockToken({ productKey, boundHash, paymentIntentId, ts, token, bumpKey = '' }) {
  const nowMs = Date.now();
  const numTs = Number(ts) || 0;
  const tokenFresh = numTs > 0 && numTs <= nowMs + 60000 && (nowMs - numTs) <= CHECK_TOKEN_MAX_AGE_MS;
  if (!tokenFresh || !/^[a-f0-9]{64}$/i.test(String(token || ''))) {
    return { valid: false, expectedHex: '' };
  }
  const expectedHex = signUnlockToken(productKey, boundHash, paymentIntentId, numTs, bumpKey);
  const aBuf = Buffer.from(String(token).toLowerCase(), 'hex');
  const bBuf = Buffer.from(expectedHex, 'hex');
  const valid = aBuf.length === bBuf.length && crypto.timingSafeEqual(aBuf, bBuf);
  return { valid, expectedHex };
}

export function createRateLimiter(maxReq = 20, windowMs = 60000) {
  const buckets = new Map();
  return function isRateLimited(event) {
    const hdrs = (event && event.headers) || {};
    const rawIp = hdrs['x-nf-client-connection-ip'] || hdrs['client-ip'] || hdrs['x-forwarded-for'] || 'unknown';
    const ip = String(rawIp).split(',')[0].trim();
    const now = Date.now();
    if (buckets.size > 500) {
      for (const [k, v] of buckets.entries()) {
        if (now - v.start > windowMs) buckets.delete(k);
      }
    }
    const bucket = buckets.get(ip);
    if (!bucket || now - bucket.start > windowMs) {
      buckets.set(ip, { start: now, count: 1 });
      return false;
    }
    bucket.count += 1;
    return bucket.count > maxReq;
  };
}

export function isAllowedOrigin(event) {
  const origin = (event && event.headers && (event.headers.origin || event.headers.Origin)) || '';
  const isDevEnv = process.env.NETLIFY_DEV === 'true' || (typeof process.env.CONTEXT === 'string' && process.env.CONTEXT !== 'production');
  if (/^https:\/\/(www\.)?neoromantyczny\.pl$/.test(origin)) return true;
  if (isDevEnv && (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) || /^https:\/\/[a-z0-9-]+\.netlify\.app$/.test(origin))) {
    return true;
  }
  return false;
}

export function getCorsHeaders(event) {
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

export function respond(headers, statusCode, payload) {
  return { statusCode, headers, body: JSON.stringify(payload) };
}

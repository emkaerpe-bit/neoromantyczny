import { getStore } from "https://esm.sh/@netlify/blobs@8.1.0";

const STORE_NAME = "blog-live-cms";
const RATE_LIMIT_STORE = "neo-rate-limits";
const COOKIE_NAME = "neo_cms_session";
const ADMIN_JS = `(function(){
const auth=document.getElementById('auth'),panel=document.getElementById('panel'),list=document.getElementById('list'),err=document.getElementById('err'),pw=document.getElementById('pw'),q=document.getElementById('q');
localStorage.removeItem('neo_admin_token');let posts=[],overrides=new Set();
async function load(){
  const r=await fetch('/api/live-cms',{credentials:'same-origin'});
  if(!r.ok){localStorage.removeItem('neo_cms_ui');auth.style.display='block';panel.style.display='none';return;}
  localStorage.setItem('neo_cms_ui','1');const d=await r.json();overrides=new Set(d.overrides||[]);auth.style.display='none';panel.style.display='block';err.textContent='';
  const b=await fetch('/blog/').then(x=>x.text());const doc=new DOMParser().parseFromString(b,'text/html');
  posts=Array.from(doc.querySelectorAll('.blog-article-card')).map(a=>{const h=a.getAttribute('href')||'';return{href:h,slug:h.split('/blog/').pop().split('/')[0],title:(a.querySelector('h2')||{}).textContent||''};});
  render();
}
const esc=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
function render(){
  const f=(q.value||'').toLowerCase();const rows=posts.filter(p=>p.title.toLowerCase().includes(f)||p.slug.toLowerCase().includes(f));
  list.innerHTML=rows.map(p=>'<div class="row"><div><div style="font-weight:600">'+esc(p.title)+(overrides.has(p.slug)?'<span class="badge">LIVE</span>':'')+'</div><div style="font-size:12px;opacity:.5">'+esc(p.href)+'</div></div><div style="display:flex;gap:8px">'+(overrides.has(p.slug)?'<button class="ghost reset-btn" data-slug="'+esc(p.slug)+'">Przywróć oryginał</button>':'')+'<a class="btn" href="'+esc(p.href)+'?edit=1">Edytuj na żywo →</a></div></div>').join('')||'Brak wyników.';
}
list.onclick=async function(e){const b=e.target.closest('.reset-btn');if(!b)return;const s=b.dataset.slug;if(!confirm('Przywrócić oryginalny plik HTML dla '+s+'?'))return;await fetch('/api/live-cms?slug='+encodeURIComponent(s),{method:'DELETE',credentials:'same-origin'});load();};
document.getElementById('login').onclick=async()=>{const r=await fetch('/api/live-cms/login',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({password:pw.value.trim()})});if(!r.ok){err.textContent=r.status===429?'Zbyt wiele prób. Odczekaj 10 minut.':'Nieprawidłowe hasło.';return;}await load();};
pw.onkeydown=e=>{if(e.key==='Enter')document.getElementById('login').click();};
document.getElementById('logout').onclick=async()=>{await fetch('/api/live-cms/logout',{method:'POST',credentials:'same-origin'});localStorage.removeItem('neo_cms_ui');location.reload();};
q.oninput=render;load();
})();`;
const ADMIN_HTML = `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Neoromantyczny Live CMS</title><meta name="robots" content="noindex,nofollow"/>
<style>body{margin:0;background:#0D0D12;color:#FAF8F5;font-family:system-ui,-apple-system,sans-serif;padding:32px 20px}.wrap{max-width:880px;margin:0 auto}h1{font-family:Georgia,serif;color:#C9A84C;margin:0 0 8px}p.sub{color:rgba(250,248,245,.6);margin:0 0 24px}.card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:20px;margin-bottom:16px}input{background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18);color:#FAF8F5;padding:10px 14px;border-radius:10px;width:100%;box-sizing:border-box;font-size:14px}button,a.btn{background:#C9A84C;color:#0D0D12;border:none;padding:9px 16px;border-radius:999px;font-weight:700;font-size:13px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}.ghost{background:rgba(255,255,255,.08);color:#FAF8F5;border:1px solid rgba(255,255,255,.15)}.row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.07)}.badge{font-size:10px;padding:3px 8px;border-radius:999px;background:rgba(201,168,76,.18);color:#C9A84C;border:1px solid rgba(201,168,76,.4);margin-left:8px}</style></head>
<body><div class="wrap"><h1>Neoromantyczny • Live CMS (0s Redeploy)</h1><p class="sub">Edycja artykułów blogowych na żywo w pamięci Netlify Blobs + Edge SSR. Na dowolnym artykule możesz też użyć skrótu Ctrl+Shift+E.</p>
<div id="auth" class="card"><div style="display:flex;gap:10px"><input id="pw" type="password" placeholder="Hasło administratora"/><button id="login">Zaloguj</button></div><div id="err" style="color:#f87171;font-size:13px;margin-top:8px"></div></div>
<div id="panel" style="display:none"><div class="card" style="display:flex;gap:10px;align-items:center"><input id="q" placeholder="Szukaj artykułu po tytule lub adresie..."/><a class="btn" href="/admin/ewidencja/">Ewidencja sprzedaży &rarr;</a><button id="logout" class="ghost">Wyloguj</button></div><div id="list" class="card">Ładowanie listy artykułów...</div></div></div>
<script src="/api/live-cms/app.js" defer></script></body></html>`;

const jsonRes = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    ...extra
  }
});

const cmsLoginFails = new Map();
const CMS_FAIL_WINDOW_MS = 600000;
const CMS_MAX_FAILS = 5;

function getClientIp(request) {
  const raw = request.headers.get("x-nf-client-connection-ip") || request.headers.get("x-forwarded-for") || "unknown";
  return raw.split(",")[0].trim();
}

async function hashIpKey(ip) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("neo_rl:" + ip));
  return "login_" + Array.from(new Uint8Array(buf)).slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function isLoginLocked(ip) {
  const now = Date.now();
  const rec = cmsLoginFails.get(ip);
  if (rec) {
    if (now - rec.start > CMS_FAIL_WINDOW_MS) cmsLoginFails.delete(ip);
    else if (rec.count >= CMS_MAX_FAILS) return true;
  }
  try {
    const key = await hashIpKey(ip);
    const bRec = await getStore(RATE_LIMIT_STORE).get(key, { type: "json" });
    if (bRec && now - bRec.start <= CMS_FAIL_WINDOW_MS && bRec.count >= CMS_MAX_FAILS) {
      cmsLoginFails.set(ip, bRec);
      return true;
    }
  } catch (_e) {}
  return false;
}

async function recordLoginFail(ip) {
  const now = Date.now();
  if (cmsLoginFails.size > 500) {
    for (const [k, v] of cmsLoginFails.entries()) {
      if (now - v.start > CMS_FAIL_WINDOW_MS) cmsLoginFails.delete(k);
    }
  }
  const rec = cmsLoginFails.get(ip);
  const next = (!rec || now - rec.start > CMS_FAIL_WINDOW_MS) ? { start: now, count: 1 } : { start: rec.start, count: rec.count + 1 };
  cmsLoginFails.set(ip, next);
  try {
    const key = await hashIpKey(ip);
    await getStore(RATE_LIMIT_STORE).setJSON(key, next);
  } catch (_e) {}
}

async function clearLoginFail(ip) {
  cmsLoginFails.delete(ip);
  try {
    const key = await hashIpKey(ip);
    await getStore(RATE_LIMIT_STORE).delete(key);
  } catch (_e) {}
}

function timingSafeEqualStr(a, b) {
  const enc = new TextEncoder();
  const ba = enc.encode(String(a || ""));
  const bb = enc.encode(String(b || ""));
  const maxLen = Math.max(ba.length, bb.length, 1);
  let diff = ba.length ^ bb.length;
  for (let i = 0; i < maxLen; i++) diff |= (ba[i % (ba.length || 1)] ^ bb[i % (bb.length || 1)]);
  return diff === 0;
}

async function signSessionToken(secret, ttlSec = 86400) {
  const exp = Math.floor(Date.now() / 1000) + ttlSec;
  const nonce = crypto.randomUUID();
  const payload = `${exp}.${nonce}`;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret + ":neo_cms_hmac_v2"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const hex = Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${payload}.${hex}`;
}

async function verifySessionToken(token, secret) {
  if (!token || !secret) return false;
  const parts = String(token).split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, hex] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000) || !nonce || !/^[a-f0-9]{64}$/i.test(hex)) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret + ":neo_cms_hmac_v2"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${expStr}.${nonce}`));
  const expectedHex = Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
  return timingSafeEqualStr(hex, expectedHex);
}

function getCookie(req, name) {
  const raw = req.headers.get("cookie") || "";
  const m = raw.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  try { return m ? decodeURIComponent(m[1]) : ""; } catch (_e) { return ""; }
}

function decodeHtmlEntities(str) {
  const named = { colon: ":", tab: "\t", newline: "\n", amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " " };
  return String(str || "")
    .replace(/&([a-z]+);/gi, (m, name) => named[name.toLowerCase()] ?? m)
    .replace(/&#(\d+);?/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-f]+);?/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function sanitizeCmsHtml(html) {
  let out = String(html || "");
  for (let i = 0; i < 2; i++) {
    out = out
      .replace(/<(script|iframe|object|embed|form)\b[\s\S]*?<\/\1\s*>/gi, "")
      .replace(/<\/?(script|iframe|object|embed|base|meta|form|link|animate|set)\b[^>]*>/gi, "")
      .replace(/(?:^|[\s/"'<>`])on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, " ")
      .replace(/(?:^|[\s/"'<>`])srcdoc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, " ");
  }
  out = out.replace(/(\b(?:href|src|xlink:href|action|formaction)\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi, (m, pfx, q1, q2, q3) => {
    const rawVal = q1 ?? q2 ?? q3 ?? "";
    const norm = decodeHtmlEntities(rawVal).replace(/[\u0000-\u0020]+/g, "").toLowerCase();
    const isSafe = norm === "" || /^(https?:\/\/|mailto:|tel:|\/(?!\/)|\.\/|\.\.\/|#)/.test(norm);
    if (!isSafe) return `${pfx}"#blocked"`;
    return m;
  });
  return out.replace(/javascript:|vbscript:|data:\s*text\/html/gi, "");
}

function applyLiveOverride(html, doc) {
  let out = html;
  if (doc.h1) {
    const safeH1 = String(doc.h1).replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "\"": "&quot;" }[c]));
    const h1Open = out.indexOf("<h1");
    const h1Start = h1Open !== -1 ? out.indexOf(">", h1Open) : -1;
    const h1End = h1Start !== -1 ? out.indexOf("</h1>", h1Start) : -1;
    if (h1Start !== -1 && h1End !== -1) out = out.slice(0, h1Start + 1) + safeH1 + out.slice(h1End);
  }
  if (doc.articleInnerHtml) {
    const artOpen = out.indexOf("<article");
    const artStart = artOpen !== -1 ? out.indexOf(">", artOpen) : -1;
    const artEnd = artStart !== -1 ? out.indexOf("</article>", artStart) : -1;
    if (artStart !== -1 && artEnd !== -1) out = out.slice(0, artStart + 1) + sanitizeCmsHtml(doc.articleInnerHtml) + out.slice(artEnd);
  }
  return out;
}

const CONSOLIDATED_TO_HOME = new Set([
  "/blog/bledy-prezentowe-zodiakara.html",
  "/blog/jak-wybrac-prezent-dla-zodiakary.html",
  "/blog/prezent-dla-zodiakary-jak-sie-nie-wyglupic.html",
  "/blog/prezent-na-swieta-i-mikolajki-dla-znaku-zodiaku.html",
  "/blog/zywioly-zodiaku-prezenty.html"
]);
// Renamed articles: .html -> final target in ONE hop (edge runs before _redirects)
const RENAMED_HTML = {
  "/blog/prezent-na-ostatnia-chwile-i-jego-konsekwencje-gdy-czas-spotyka-sie-z-jakoscia.html": "/blog/luksusowy-prezent-last-minute",
  "/blog/psychologia-relacji-prezenty.html": "/blog/psychologia-obdarowywania"
};

export default async (request, context) => {
  try {
    const url = new URL(request.url);
    const path = url.pathname || "/";

    if (path.endsWith(".html")) {
      if (CONSOLIDATED_TO_HOME.has(path)) {
        url.pathname = "/prezent-dla-zodiakary/";
        return Response.redirect(url.toString(), 301);
      }
      if (RENAMED_HTML[path]) {
        url.pathname = RENAMED_HTML[path];
        return Response.redirect(url.toString(), 301);
      }
      url.pathname = path === "/index.html" ? "/" : path.endsWith("/index.html") ? path.slice(0, -10) : path.slice(0, -5);
      return Response.redirect(url.toString(), 301);
    }
    if (path === "/api/live-cms/app.js" && request.method === "GET") {
      return new Response(ADMIN_JS, {
        status: 200,
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "no-referrer"
        }
      });
    }
    if (path === "/admin" || path === "/admin/") {
      return new Response(ADMIN_HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow",
          "X-Frame-Options": "DENY",
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "no-referrer",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
          "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
          "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none';"
        }
      });
    }

    const expected = (typeof Netlify !== "undefined" && Netlify.env ? Netlify.env.get("ADMIN_PASSWORD") : "") || "";
    const secFlag = url.protocol === "https:" ? "; Secure" : "";
    const isAllowedOrigin = (req) => {
      const org = req.headers.get("origin") || "";
      if (/^https:\/\/(www\.)?neoromantyczny\.pl$/.test(org)) return true;
      return (url.hostname === "localhost" || url.hostname === "127.0.0.1") && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(org);
    };

    if (path === "/api/live-cms/login" && request.method === "POST") {
      if (!expected) return jsonRes({ error: "CMS not configured" }, 503);
      if (!isAllowedOrigin(request)) return jsonRes({ error: "Forbidden origin" }, 403);
      const ip = getClientIp(request);
      if (await isLoginLocked(ip)) return jsonRes({ error: "Too many login attempts. Try again later." }, 429);
      const body = await request.json().catch(() => ({}));
      if (!timingSafeEqualStr(String(body.password || ""), expected)) {
        await recordLoginFail(ip);
        return jsonRes({ error: "Unauthorized" }, 401);
      }
      await clearLoginFail(ip);
      const tok = await signSessionToken(expected, 86400);
      return jsonRes({ ok: true }, 200, { "Set-Cookie": `${COOKIE_NAME}=${tok}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400${secFlag}` });
    }
    if (path === "/api/live-cms/logout" && request.method === "POST") {
      if (!isAllowedOrigin(request)) return jsonRes({ error: "Forbidden origin" }, 403);
      return jsonRes({ ok: true }, 200, { "Set-Cookie": `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secFlag}` });
    }
    if (path === "/api/live-cms") {
      if (!expected) return jsonRes({ error: "CMS not configured" }, 503);
      const okAuth = await verifySessionToken(getCookie(request, COOKIE_NAME), expected);
      if (!okAuth) return jsonRes({ error: "Unauthorized" }, 401);
      if ((request.method === "POST" || request.method === "DELETE") && !isAllowedOrigin(request)) {
        return jsonRes({ error: "Forbidden origin" }, 403);
      }
      const store = getStore(STORE_NAME);
      if (request.method === "GET") {
        const slug = url.searchParams.get("slug");
        if (slug) return jsonRes({ override: await store.get(slug, { type: "json" }) });
        const { blobs } = await store.list();
        return jsonRes({ overrides: (blobs || []).map((b) => b.key) });
      }
      if (request.method === "POST") {
        const body = await request.json();
        if (!body.slug || !/^[a-z0-9-]+$/.test(body.slug) || !body.articleInnerHtml || body.articleInnerHtml.length < 50) return jsonRes({ error: "Invalid payload" }, 400);
        const record = { slug: body.slug, h1: String(body.h1 || ""), articleInnerHtml: sanitizeCmsHtml(body.articleInnerHtml), updatedAt: new Date().toISOString() };
        await store.setJSON(body.slug, record);
        return jsonRes({ ok: true, slug: body.slug, updatedAt: record.updatedAt });
      }
      if (request.method === "DELETE") {
        const slug = url.searchParams.get("slug");
        if (!slug || !/^[a-z0-9-]+$/.test(slug)) return jsonRes({ error: "Invalid slug" }, 400);
        await store.delete(slug);
        return jsonRes({ ok: true, deleted: slug });
      }
      return jsonRes({ error: "Method not allowed" }, 405);
    }

    const res = await context.next();
    const rawSlug = path.startsWith("/blog/") ? path.slice(6).replace(/\/$/, "") : "";
    if ((request.method === "GET" || request.method === "HEAD") && rawSlug && !rawSlug.includes("/") && !rawSlug.includes(".") && res.ok && (res.headers.get("content-type") || "").includes("text/html")) {
      const doc = await getStore(STORE_NAME).get(decodeURIComponent(rawSlug), { type: "json" });
      if (doc) {
        const headers = new Headers(res.headers);
        headers.delete("content-length"); headers.delete("etag");
        headers.set("Cache-Control", "public, max-age=0, must-revalidate");
        headers.set("Netlify-CDN-Cache-Control", "public, max-age=0, must-revalidate");
        headers.set("X-Live-CMS", "override");
        return new Response(request.method === "HEAD" ? null : applyLiveOverride(await res.text(), doc), { status: res.status, headers });
      }
    }
    return res;
  } catch (_err) {
    return await context.next();
  }
};

export const config = {
  path: ["/admin", "/admin/*", "/api/live-cms", "/api/live-cms/*", "/*.html", "/blog/*.html"],
  onError: "bypass"
};

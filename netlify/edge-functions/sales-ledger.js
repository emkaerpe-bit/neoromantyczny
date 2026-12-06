import { getStore } from "https://esm.sh/@netlify/blobs@8.1.0";

const LEDGER_STORE = "neo-sales-ledger";
const COOKIE_NAME = "neo_cms_session";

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

function timingSafeEqualStr(a, b) {
  const enc = new TextEncoder();
  const ba = enc.encode(String(a || ""));
  const bb = enc.encode(String(b || ""));
  const maxLen = Math.max(ba.length, bb.length, 1);
  let diff = ba.length ^ bb.length;
  for (let i = 0; i < maxLen; i++) diff |= (ba[i % (ba.length || 1)] ^ bb[i % (bb.length || 1)]);
  return diff === 0;
}

function getCookie(req, name) {
  const raw = req.headers.get("cookie") || "";
  const m = raw.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  try { return m ? decodeURIComponent(m[1]) : ""; } catch (_e) { return ""; }
}

async function signHmacHex(secret, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function verifySessionToken(token, secret) {
  if (!token || !secret) return false;
  const parts = String(token).split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, hex] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000) || !nonce || !/^[a-f0-9]{64}$/i.test(hex)) return false;
  const expectedHex = await signHmacHex(secret + ":neo_cms_hmac_v2", `${expStr}.${nonce}`);
  return timingSafeEqualStr(hex.toLowerCase(), expectedHex);
}

async function verifyWebhookForwardSig(rawBody, tsHeader, sigHeader, secret) {
  if (!secret || !tsHeader || !sigHeader) return false;
  const ts = Number(tsHeader);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = await signHmacHex(secret + ":neo_ledger_v1", `${tsHeader}.${rawBody}`);
  return timingSafeEqualStr(String(sigHeader).toLowerCase(), expected);
}

function getWarsawParts(unixSec) {
  const d = new Date((unixSec || Math.floor(Date.now() / 1000)) * 1000);
  const parts = new Intl.DateTimeFormat("pl-PL", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).formatToParts(d);
  const m = {};
  for (const p of parts) if (p.type !== "literal") m[p.type] = p.value;
  return {
    year: Number(m.year),
    month: Number(m.month),
    day: Number(m.day),
    monthKey: `${m.year}-${m.month}`,
    dateStr: `${m.day}.${m.month}.${m.year}`,
    dateTimeStr: `${m.day}.${m.month}.${m.year}, ${m.hour}:${m.minute}:${m.second}`
  };
}

function getWeekMeta(year, month, day) {
  const utc = new Date(Date.UTC(year, month - 1, day));
  const dow = (utc.getUTCDay() + 6) % 7; // 0 = Pon, 6 = Nie
  const mon = new Date(utc.getTime() - dow * 86400000);
  const sun = new Date(mon.getTime() + 6 * 86400000);
  const thu = new Date(mon.getTime() + 3 * 86400000);
  const jan1 = new Date(Date.UTC(thu.getUTCFullYear(), 0, 1));
  const isoWeek = Math.ceil((((thu - jan1) / 86400000) + 1) / 7);
  const fmt = (dt) => `${String(dt.getUTCDate()).padStart(2, "0")}.${String(dt.getUTCMonth() + 1).padStart(2, "0")}`;
  const key = `${mon.getUTCFullYear()}-${String(mon.getUTCMonth() + 1).padStart(2, "0")}-${String(mon.getUTCDate()).padStart(2, "0")}`;
  return {
    weekKey: key,
    weekLabel: `Tydzień ${isoWeek} (${fmt(mon)} – ${fmt(sun)})`
  };
}

function normalizeRecord(input) {
  const created = Number(input.created) || Math.floor(Date.now() / 1000);
  const wp = getWarsawParts(created);
  const wm = getWeekMeta(wp.year, wp.month, wp.day);
  const amount = Math.round(Number(input.amount) || 0);
  return {
    id: String(input.id || `manual_${created}`).slice(0, 100),
    created,
    monthKey: wp.monthKey,
    weekKey: wm.weekKey,
    weekLabel: wm.weekLabel,
    dateStr: wp.dateStr,
    dateTimeStr: wp.dateTimeStr,
    amount,
    currency: String(input.currency || "PLN").toUpperCase().slice(0, 6),
    product: String(input.product || "Produkt Neoromantyczny").slice(0, 160),
    productKey: String(input.productKey || "").slice(0, 40),
    method: String(input.method || "nieznana").slice(0, 32),
    email: String(input.email || "brak – płatność BLIK/anonimowa").slice(0, 120),
    chartHash: String(input.chartHash || "").slice(0, 140),
    chartParams: String(input.chartParams || "").slice(0, 450)
  };
}

async function saveSaleToBlob(record) {
  const store = getStore(LEDGER_STORE);
  const blobKey = `month_${record.monthKey}`;
  const existing = (await store.get(blobKey, { type: "json" })) || [];
  const filtered = existing.filter((r) => r.id !== record.id);
  filtered.push(record);
  filtered.sort((a, b) => b.created - a.created);
  await store.setJSON(blobKey, filtered);
  return filtered.length;
}

const LEDGER_JS = `(function(){
const auth=document.getElementById('auth'),panel=document.getElementById('panel'),err=document.getElementById('err'),pw=document.getElementById('pw');
const monthSel=document.getElementById('monthSelect'),kpiSum=document.getElementById('kpiSum'),kpiCount=document.getElementById('kpiCount'),kpiAvg=document.getElementById('kpiAvg');
const weeksWrap=document.getElementById('weeksWrap'),addBox=document.getElementById('addBox');
let currentRows=[],currentMonth='';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pln=gr=>(Number(gr||0)/100).toFixed(2).replace('.',',')+' PLN';

async function load(month){
  const q=month?'?month='+encodeURIComponent(month):'';
  const r=await fetch('/api/sales-ledger'+q,{credentials:'same-origin'});
  if(!r.ok){auth.style.display='block';panel.style.display='none';return;}
  auth.style.display='none';panel.style.display='block';err.textContent='';
  const d=await r.json();
  currentMonth=d.month;
  currentRows=d.records||[];
  const months=d.months&&d.months.length?d.months:[d.month];
  monthSel.innerHTML=months.map(m=>'<option value="'+esc(m)+'"'+(m===d.month?' selected':'')+'>'+esc(m)+'</option>').join('');
  render();
}

function render(){
  const totalGr=currentRows.reduce((s,r)=>s+(Number(r.amount)||0),0);
  const cnt=currentRows.length;
  kpiSum.textContent=pln(totalGr);
  kpiCount.textContent=String(cnt);
  kpiAvg.textContent=cnt?pln(Math.round(totalGr/cnt)):'0,00 PLN';
  if(!cnt){weeksWrap.innerHTML='<div class="card" style="opacity:.7">Brak zapisanych sprzedaży w tym miesiącu.</div>';return;}
  const groups=new Map();
  for(const r of currentRows){
    const wk=r.weekKey||r.dateStr;
    if(!groups.has(wk))groups.set(wk,{label:r.weekLabel||wk,rows:[],sum:0});
    const g=groups.get(wk);g.rows.push(r);g.sum+=Number(r.amount)||0;
  }
  const sorted=Array.from(groups.entries()).sort((a,b)=>b[0].localeCompare(a[0]));
  weeksWrap.innerHTML=sorted.map(([,g])=>{
    const trs=g.rows.map(r=>{
      const amt=(Number(r.amount||0)/100).toFixed(2);
      const ledger=r.dateStr+' | '+amt+' '+r.currency+' | '+r.product+' | '+r.id;
      const stripeUrl='https://dashboard.stripe.com/payments/'+encodeURIComponent(r.id);
      const metaInfo=[r.chartParams,r.chartHash?'hash: '+r.chartHash:''].filter(Boolean).join(' • ');
      return '<tr>'+
        '<td style="white-space:nowrap">'+esc(r.dateTimeStr)+'</td>'+
        '<td><strong>'+esc(r.product)+'</strong>'+(metaInfo?'<div class="muted">'+esc(metaInfo)+'</div>':'')+'</td>'+
        '<td style="white-space:nowrap;color:#C9A84C;font-weight:700">'+esc(amt)+' '+esc(r.currency)+'</td>'+
        '<td><span class="pill">'+esc(r.method)+'</span></td>'+
        '<td>'+esc(r.email)+'</td>'+
        '<td style="white-space:nowrap"><a class="lnk" href="'+esc(stripeUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(r.id.slice(0,18))+'…</a> '+
        '<button class="ghost sm copy-btn" data-line="'+esc(ledger)+'">Kopiuj</button> '+
        '<button class="ghost sm del-btn" data-id="'+esc(r.id)+'" title="Usuń wpis">&times;</button></td>'+
      '</tr>';
    }).join('');
    return '<div class="card"><div class="wk-head"><h3>'+esc(g.label)+'</h3><div class="wk-sum">'+esc(String(g.rows.length))+' szt. &bull; <strong>'+esc(pln(g.sum))+'</strong></div></div>'+
      '<div class="tbl-wrap"><table><thead><tr><th>Data (Warszawa)</th><th>Produkt / Dane PDF</th><th>Kwota</th><th>Metoda</th><th>E-mail</th><th>Stripe / Akcje</th></tr></thead><tbody>'+trs+'</tbody></table></div></div>';
  }).join('');
}

weeksWrap.onclick=async e=>{
  const cp=e.target.closest('.copy-btn');
  if(cp){navigator.clipboard&&navigator.clipboard.writeText(cp.dataset.line||'');cp.textContent='Skopiowano';setTimeout(()=>cp.textContent='Kopiuj',1200);return;}
  const dl=e.target.closest('.del-btn');
  if(dl){if(!confirm('Usunąć wpis '+dl.dataset.id+' z ewidencji?'))return;await fetch('/api/sales-ledger?month='+encodeURIComponent(currentMonth)+'&id='+encodeURIComponent(dl.dataset.id),{method:'DELETE',credentials:'same-origin'});load(currentMonth);}
};
monthSel.onchange=()=>load(monthSel.value);
document.getElementById('login').onclick=async()=>{
  const r=await fetch('/api/live-cms/login',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({password:pw.value.trim()})});
  if(!r.ok){err.textContent=r.status===429?'Zbyt wiele prób. Odczekaj 10 minut.':'Nieprawidłowe hasło.';return;}
  await load();
};
pw.onkeydown=e=>{if(e.key==='Enter')document.getElementById('login').click();};
document.getElementById('logout').onclick=async()=>{await fetch('/api/live-cms/logout',{method:'POST',credentials:'same-origin'});location.reload();};
document.getElementById('toggleAdd').onclick=()=>{addBox.style.display=addBox.style.display==='none'?'block':'none';};
document.getElementById('saveManual').onclick=async()=>{
  const dt=document.getElementById('mDate').value,amt=Number(document.getElementById('mAmount').value),prod=document.getElementById('mProduct').value.trim(),pi=document.getElementById('mPi').value.trim(),meth=document.getElementById('mMethod').value.trim()||'blik',em=document.getElementById('mEmail').value.trim();
  if(!dt||!amt||!prod){alert('Uzupełnij datę, kwotę i produkt.');return;}
  const created=Math.floor(new Date(dt+'T12:00:00+01:00').getTime()/1000);
  await fetch('/api/sales-ledger',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({id:pi||undefined,created,amount:Math.round(amt*100),currency:'PLN',product:prod,method:meth,email:em})});
  addBox.style.display='none';load(dt.slice(0,7));
};
document.getElementById('exportCsv').onclick=()=>{
  const hdr=['Data','Tydzien','Produkt','Kwota_PLN','Metoda','Email','PaymentIntent_ID','Dane_PDF'];
  const lines=[hdr.join(';')].concat(currentRows.map(r=>[r.dateTimeStr,r.weekLabel,r.product,(Number(r.amount||0)/100).toFixed(2),r.method,r.email,r.id,r.chartParams||r.chartHash].map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')));
  const blob=new Blob(['\\uFEFF'+lines.join('\\n')],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ewidencja-sprzedazy-'+currentMonth+'.csv';a.click();
};
load();
})();`;

const LEDGER_HTML = `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Ewidencja Sprzedaży • Neoromantyczny</title><meta name="robots" content="noindex,nofollow"/>
<style>body{margin:0;background:#0D0D12;color:#FAF8F5;font-family:system-ui,-apple-system,sans-serif;padding:28px 18px}.wrap{max-width:1120px;margin:0 auto}.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px}h1{font-family:Georgia,serif;color:#C9A84C;margin:0;font-size:26px}p.sub{color:rgba(250,248,245,.6);margin:4px 0 0;font-size:13px}.card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:18px;margin-bottom:16px}.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-bottom:16px}.kpi{background:rgba(201,168,76,.07);border:1px solid rgba(201,168,76,.22);border-radius:14px;padding:14px 16px}.kpi .lbl{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:rgba(250,248,245,.6)}.kpi .val{font-size:22px;font-weight:700;color:#C9A84C;margin-top:4px}.bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}input,select{background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18);color:#FAF8F5;padding:9px 12px;border-radius:10px;font-size:13px;box-sizing:border-box}button,a.btn{background:#C9A84C;color:#0D0D12;border:none;padding:9px 15px;border-radius:999px;font-weight:700;font-size:13px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}.ghost{background:rgba(255,255,255,.08);color:#FAF8F5;border:1px solid rgba(255,255,255,.15)}.sm{padding:4px 9px;font-size:11px}.wk-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px}.wk-head h3{margin:0;font-size:15px;color:#F5E4A0}.wk-sum{font-size:13px;color:rgba(250,248,245,.8)}.tbl-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:9px 10px;border-bottom:1px solid rgba(255,255,255,.07);vertical-align:top}th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:rgba(250,248,245,.55)}.pill{font-size:11px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.09)}.muted{font-size:11px;color:rgba(250,248,245,.55);margin-top:3px;word-break:break-word}.lnk{color:#C9A84C;text-decoration:none;font-family:monospace;font-size:12px}.grid-add{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:10px}</style></head>
<body><div class="wrap"><div class="top"><div><h1>Ewidencja Sprzedaży</h1><p class="sub">Automatyczny rejestr transakcji Stripe z podziałem na miesiące i tygodnie (strefa Europe/Warsaw).</p></div><div style="display:flex;gap:8px"><a class="ghost btn" href="/admin/">&larr; Live CMS</a></div></div>
<div id="auth" class="card"><div style="display:flex;gap:10px"><input id="pw" type="password" placeholder="Hasło administratora" style="flex:1"/><button id="login">Zaloguj</button></div><div id="err" style="color:#f87171;font-size:13px;margin-top:8px"></div></div>
<div id="panel" style="display:none">
<div class="card bar"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><label style="font-size:13px;opacity:.75">Miesiąc:</label><select id="monthSelect"></select><button id="toggleAdd" class="ghost">+ Dodaj ręcznie</button><button id="exportCsv" class="ghost">Eksport CSV</button></div><button id="logout" class="ghost">Wyloguj</button></div>
<div id="addBox" class="card" style="display:none"><div class="grid-add"><input id="mDate" type="date"/><input id="mAmount" type="number" step="0.01" placeholder="Kwota PLN (np. 39.00)"/><input id="mProduct" placeholder="Nazwa produktu"/><input id="mMethod" placeholder="Metoda (blik/card)"/><input id="mEmail" placeholder="E-mail (opcjonalnie)"/><input id="mPi" placeholder="PaymentIntent ID (opcjonalnie)"/></div><button id="saveManual">Zapisz wpis</button></div>
<div class="kpis"><div class="kpi"><div class="lbl">Przychód miesiąca</div><div class="val" id="kpiSum">0,00 PLN</div></div><div class="kpi"><div class="lbl">Liczba sprzedaży</div><div class="val" id="kpiCount">0</div></div><div class="kpi"><div class="lbl">Średnia wartość</div><div class="val" id="kpiAvg">0,00 PLN</div></div></div>
<div id="weeksWrap">Ładowanie ewidencji...</div>
</div></div><script src="/api/sales-ledger/app.js" defer></script></body></html>`;

export default async (request) => {
  const url = new URL(request.url);
  const path = url.pathname || "/";

  if (path === "/api/sales-ledger/app.js" && request.method === "GET") {
    return new Response(LEDGER_JS, {
      status: 200,
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer"
      }
    });
  }

  if (path === "/admin/ewidencja" || path === "/admin/ewidencja/") {
    return new Response(LEDGER_HTML, {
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

  const getEnv = (k) => (typeof Netlify !== "undefined" && Netlify.env ? Netlify.env.get(k) : "") || "";
  const adminPw = getEnv("ADMIN_PASSWORD");
  const webhookSecret = getEnv("STRIPE_WEBHOOK_SECRET");

  if (path === "/api/sales-ledger/record" && request.method === "POST") {
    const rawBody = await request.text();
    const ts = request.headers.get("x-neo-ledger-ts") || "";
    const sig = request.headers.get("x-neo-ledger-sig") || "";
    const secret = webhookSecret || adminPw;
    const okSig = await verifyWebhookForwardSig(rawBody, ts, sig, secret);
    if (!okSig) return jsonRes({ error: "Invalid signature" }, 401);
    const body = JSON.parse(rawBody || "{}");
    const rec = normalizeRecord(body);
    const count = await saveSaleToBlob(rec);
    return jsonRes({ ok: true, id: rec.id, monthKey: rec.monthKey, count });
  }

  if (path === "/api/sales-ledger") {
    if (!adminPw) return jsonRes({ error: "Admin password not configured" }, 503);
    const okAuth = await verifySessionToken(getCookie(request, COOKIE_NAME), adminPw);
    if (!okAuth) return jsonRes({ error: "Unauthorized" }, 401);

    const store = getStore(LEDGER_STORE);
    const currentMonthKey = getWarsawParts().monthKey;

    if (request.method === "GET") {
      const { blobs } = await store.list({ prefix: "month_" });
      const monthsSet = new Set((blobs || []).map((b) => b.key.replace(/^month_/, "")));
      monthsSet.add(currentMonthKey);
      const months = Array.from(monthsSet).sort((a, b) => b.localeCompare(a));
      const reqMonth = url.searchParams.get("month") || currentMonthKey;
      const month = /^\d{4}-\d{2}$/.test(reqMonth) ? reqMonth : currentMonthKey;
      const records = (await store.get(`month_${month}`, { type: "json" })) || [];
      return jsonRes({ month, months, records });
    }

    if (request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const rec = normalizeRecord(body);
      const count = await saveSaleToBlob(rec);
      return jsonRes({ ok: true, record: rec, count });
    }

    if (request.method === "DELETE") {
      const month = url.searchParams.get("month") || "";
      const id = url.searchParams.get("id") || "";
      if (!/^\d{4}-\d{2}$/.test(month) || !id) return jsonRes({ error: "Invalid params" }, 400);
      const existing = (await store.get(`month_${month}`, { type: "json" })) || [];
      const next = existing.filter((r) => r.id !== id);
      await store.setJSON(`month_${month}`, next);
      return jsonRes({ ok: true, deleted: id });
    }
    return jsonRes({ error: "Method not allowed" }, 405);
  }

  return jsonRes({ error: "Not found" }, 404);
};

export const config = {
  path: ["/admin/ewidencja", "/admin/ewidencja/", "/api/sales-ledger", "/api/sales-ledger/*"],
  onError: "bypass"
};

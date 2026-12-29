/**
 * NEOROMANTYCZNY — PROCEDURALNE SKÓRKI GLOBUSU 3D (100% offline CanvasTexture, zero CDN)
 * Obsługuje: obsidian (Midnight Luxe), antique (Antyczna Mapa / Pergamin), ivory (Ivory Atlas), blueprint (Cyjanotypia).
 */
(function () {
  const cache = {};
  let naturalEarthCountries = null;
  let neLoadStarted = false;

  function decodeTopoJson(topo) {
    if (!topo || !topo.arcs || !topo.objects || !topo.objects.countries) return null;
    const scale = (topo.transform && topo.transform.scale) || [1, 1];
    const trans = (topo.transform && topo.transform.translate) || [0, 0];
    const decodedArcs = topo.arcs.map(arc => {
      let x = 0, y = 0;
      return arc.map(pt => {
        x += pt[0];
        y += pt[1];
        return [x * scale[0] + trans[0], y * scale[1] + trans[1]];
      });
    });
    const stitchRing = (arcIndices) => {
      const ring = [];
      arcIndices.forEach(idx => {
        const rev = idx < 0;
        const arc = decodedArcs[rev ? ~idx : idx];
        if (!arc) return;
        const seq = rev ? arc.slice().reverse() : arc;
        for (let i = ring.length ? 1 : 0; i < seq.length; i++) ring.push(seq[i]);
      });
      return ring;
    };
    const countries = [];
    (topo.objects.countries.geometries || []).forEach(g => {
      const isPL = g.id === '616' || (g.properties && g.properties.name === 'Poland');
      const rings = [];
      if (g.type === 'Polygon') {
        (g.arcs || []).forEach(r => rings.push(stitchRing(r)));
      } else if (g.type === 'MultiPolygon') {
        (g.arcs || []).forEach(poly => (poly || []).forEach(r => rings.push(stitchRing(r))));
      }
      if (rings.length) countries.push({ isPL, rings });
    });
    return countries;
  }

  function ensureNaturalEarth() {
    if (neLoadStarted || naturalEarthCountries) return;
    neLoadStarted = true;
    fetch('/kalkulator-astrokartografii/world-data.json')
      .then(r => (r.ok ? r.json() : null))
      .then(topo => {
        const decoded = decodeTopoJson(topo);
        if (!decoded) return;
        naturalEarthCountries = decoded;
        Object.keys(cache).forEach(k => delete cache[k]);
        if (window.ACG_GLOBE3D && typeof window.ACG_GLOBE3D.refreshSkin === 'function') {
          window.ACG_GLOBE3D.refreshSkin();
        }
      })
      .catch(() => {});
  }

  function lonToX(lon, W) { return ((lon + 180) / 360) * W; }
  function latToY(lat, H) { return ((90 - lat) / 180) * H; }

  function tracePoly(ctx, pts, W, H) {
    if (!pts || pts.length < 3) return;
    ctx.beginPath();
    ctx.moveTo(lonToX(pts[0][0], W), latToY(pts[0][1], H));
    for (let i = 1; i < pts.length; i++) {
      if (Math.abs(pts[i][0] - pts[i - 1][0]) > 180) ctx.moveTo(lonToX(pts[i][0], W), latToY(pts[i][1], H));
      else ctx.lineTo(lonToX(pts[i][0], W), latToY(pts[i][1], H));
    }
    ctx.closePath();
  }

  function traceLine(ctx, pts, W, H) {
    if (!pts || pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(lonToX(pts[0][0], W), latToY(pts[0][1], H));
    for (let i = 1; i < pts.length; i++) {
      if (Math.abs(pts[i][0] - pts[i - 1][0]) > 180) ctx.moveTo(lonToX(pts[i][0], W), latToY(pts[i][1], H));
      else ctx.lineTo(lonToX(pts[i][0], W), latToY(pts[i][1], H));
    }
  }

  function drawGrain(ctx, color, count, alpha, W, H, S) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    for (let i = 0; i < count; i++) {
      const x = Math.random() * W;
      const y = Math.random() * H;
      const sz = (Math.random() * 1.8 + 0.4) * S;
      ctx.fillRect(x, y, sz, sz);
    }
    ctx.restore();
  }

  function drawRhumbLines(ctx, cx, cy, color, alpha, S) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 0.8 * S;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * 900 * S, cy + Math.sin(a) * 900 * S);
      ctx.stroke();
    }
    ctx.restore();
  }

  const SKINS = {
    obsidian: {
      ocean1: '#142F52', ocean2: '#09182D', land: '#101016', landStroke: '#E8C988',
      water: '#102746', waterStroke: 'rgba(110,175,235,0.62)', border: 'rgba(201,169,110,0.32)', plFill: 'rgba(229,195,132,0.22)',
      grid: 'rgba(120,180,235,0.14)', eq: 'rgba(229,195,132,0.44)', grain: '#7AB8F0',
      rhumb: '#7AB8F0', rimColor: 0x60A5FA, rimOpacity: 0.14, lineTint: 0xE5C384,
      lineOpacity: 0.28, borderOpacity: 0.28, cityColor: 0xFAF8F5, plCityColor: 0xFBBF24
    },
    antique: {
      ocean1: '#D8C39A', ocean2: '#B89B6B', land: '#E9D9B8', landStroke: '#5B4022',
      water: '#C6AE81', border: 'rgba(91,64,34,0.42)', plFill: 'rgba(148,100,45,0.22)',
      grid: 'rgba(72,49,24,0.24)', eq: 'rgba(120,52,26,0.48)', grain: '#5B4022',
      rhumb: '#5B4022', rimColor: 0xD4AF37, rimOpacity: 0.14, lineTint: 0x5B4022,
      lineOpacity: 0.25, borderOpacity: 0.18, cityColor: 0x3D2812, plCityColor: 0x9A3412
    },
    ivory: {
      ocean1: '#F4EFE4', ocean2: '#E7DEC9', land: '#FAF7F0', landStroke: '#B89852',
      water: '#ECE3D0', border: 'rgba(160,130,72,0.34)', plFill: 'rgba(201,169,110,0.25)',
      grid: 'rgba(160,130,72,0.20)', eq: 'rgba(160,130,72,0.45)', grain: '#A88A52',
      rhumb: null, rimColor: 0xC9A96E, rimOpacity: 0.16, lineTint: 0xB89852,
      lineOpacity: 0.28, borderOpacity: 0.15, cityColor: 0x4A3D28, plCityColor: 0x9E751C
    },
    blueprint: {
      ocean1: '#0E2A47', ocean2: '#07182B', land: '#14395E', landStroke: '#8ECBFF',
      water: '#0A2038', border: 'rgba(142,203,255,0.30)', plFill: 'rgba(229,195,132,0.24)',
      grid: 'rgba(142,203,255,0.16)', eq: 'rgba(229,195,132,0.45)', grain: '#8ECBFF',
      rhumb: '#8ECBFF', rimColor: 0x60A5FA, rimOpacity: 0.16, lineTint: 0x8ECBFF,
      lineOpacity: 0.45, borderOpacity: 0.22, cityColor: 0xE0F2FE, plCityColor: 0xFBBF24
    }
  };

  function getTextureCanvas(skinName, maxTexSize) {
    ensureNaturalEarth();
    const use8K = (typeof maxTexSize === 'number' ? maxTexSize >= 8192 : false) && (typeof window !== 'undefined' ? window.innerWidth >= 768 : true);
    const W = use8K ? 8192 : 4096;
    const H = use8K ? 4096 : 2048;
    const S = W / 2048;
    const cacheKey = skinName + '_' + W;
    if (cache[cacheKey]) return cache[cacheKey];
    const cfg = SKINS[skinName];
    if (!cfg) return null;

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(W / 2, H / 2, 120 * S, W / 2, H / 2, W * 0.62);
    grad.addColorStop(0, cfg.ocean1);
    grad.addColorStop(1, cfg.ocean2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    if (cfg.rhumb) {
      drawRhumbLines(ctx, W * 0.24, H * 0.54, cfg.rhumb, skinName === 'antique' ? 0.12 : (skinName === 'obsidian' ? 0.055 : 0.08), S);
      drawRhumbLines(ctx, W * 0.72, H * 0.62, cfg.rhumb, skinName === 'antique' ? 0.12 : (skinName === 'obsidian' ? 0.055 : 0.08), S);
    }

    // Subtelna tekstura prądów / batymetrii oceanicznej dla Obsydianu
    if (skinName === 'obsidian') {
      ctx.save();
      ctx.strokeStyle = 'rgba(140,205,255,0.15)';
      ctx.lineWidth = 1.2 * S;
      for (let y = 28 * S; y < H; y += 22 * S) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 28 * S) {
          const wave = Math.sin((x / W) * Math.PI * 10 + (y / S) * 0.05) * 4.5 * S;
          if (x === 0) ctx.moveTo(x, y + wave);
          else ctx.lineTo(x, y + wave);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Siatka geograficzna
    ctx.strokeStyle = cfg.grid;
    ctx.lineWidth = 0.9 * S;
    for (let lon = -180; lon <= 180; lon += 15) {
      ctx.beginPath(); ctx.moveTo(lonToX(lon, W), 0); ctx.lineTo(lonToX(lon, W), H); ctx.stroke();
    }
    for (let lat = -75; lat <= 75; lat += 15) {
      ctx.strokeStyle = lat === 0 ? cfg.eq : cfg.grid;
      ctx.lineWidth = (lat === 0 ? 1.8 : 0.9) * S;
      ctx.beginPath(); ctx.moveTo(0, latToY(lat, H)); ctx.lineTo(W, latToY(lat, H)); ctx.stroke();
    }

    const wm = window.ACG_WORLDMAP;
    if (naturalEarthCountries) {
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      // 1. Miękka poświata przybrzeżna dla Obsydianu (wysokorozdzielcze Natural Earth)
      if (skinName === 'obsidian') {
        ctx.save();
        ctx.strokeStyle = 'rgba(96,175,250,0.42)';
        ctx.lineWidth = 3.2 * S;
        naturalEarthCountries.forEach(c => {
          c.rings.forEach(r => {
            tracePoly(ctx, r, W, H);
            ctx.stroke();
          });
        });
        ctx.restore();
      }
      // 2. Wypełnienie wszystkich krajów (realne wyspy i archipelagi)
      naturalEarthCountries.forEach(c => {
        ctx.fillStyle = c.isPL ? cfg.plFill : cfg.land;
        c.rings.forEach(r => {
          tracePoly(ctx, r, W, H);
          ctx.fill();
        });
      });
      // 3. Delikatne granice państw
      ctx.strokeStyle = cfg.border;
      ctx.lineWidth = (skinName === 'obsidian' ? 0.72 : 0.68) * S;
      naturalEarthCountries.forEach(c => {
        c.rings.forEach(r => {
          tracePoly(ctx, r, W, H);
          ctx.stroke();
        });
      });
      // 4. Wyraźniejszy złoty/brązowy obrys kontynentu Polski
      ctx.strokeStyle = cfg.landStroke;
      ctx.lineWidth = (skinName === 'obsidian' ? 1.35 : 1.15) * S;
      naturalEarthCountries.forEach(c => {
        if (!c.isPL) return;
        c.rings.forEach(r => {
          tracePoly(ctx, r, W, H);
          ctx.stroke();
        });
      });
    } else if (wm) {
      // Lądy — miękka poświata linii brzegowej (Obsydian) + ostry kontur
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      if (skinName === 'obsidian') {
        ctx.save();
        ctx.fillStyle = cfg.land;
        ctx.strokeStyle = 'rgba(96,175,250,0.44)';
        ctx.lineWidth = 4.6 * S;
        (wm.LAND_POLYGONS || []).forEach(poly => {
          tracePoly(ctx, poly.pts, W, H);
          ctx.stroke();
          ctx.fill();
        });
        ctx.restore();
      }
      ctx.fillStyle = cfg.land;
      ctx.strokeStyle = cfg.landStroke;
      ctx.lineWidth = (skinName === 'antique' ? 1.6 : (skinName === 'obsidian' ? 1.8 : 1.25)) * S;
      (wm.LAND_POLYGONS || []).forEach(poly => {
        tracePoly(ctx, poly.pts, W, H);
        ctx.fill();
        ctx.stroke();
      });
      // Morza wewnętrzne (wyraźne odcięcie wody od lądu)
      ctx.fillStyle = cfg.water;
      ctx.strokeStyle = cfg.waterStroke || cfg.landStroke;
      ctx.lineWidth = (skinName === 'obsidian' ? 1.2 : (skinName === 'antique' ? 1.6 : 1.25)) * S;
      (wm.WATER_POLYGONS || []).forEach(poly => {
        tracePoly(ctx, poly.pts, W, H);
        ctx.fill();
        ctx.stroke();
      });
      // Granice państw
      ctx.strokeStyle = cfg.border;
      ctx.lineWidth = (skinName === 'obsidian' ? 0.95 : 0.85) * S;
      (wm.COUNTRY_BORDERS || []).forEach((pts, idx) => {
        traceLine(ctx, pts, W, H);
        if (idx === 0) {
          ctx.fillStyle = cfg.plFill;
          ctx.fill();
        }
        ctx.stroke();
      });
    }

    if (skinName === 'obsidian') {
      drawGrain(ctx, cfg.grain, 2600, 0.045, W, H, S);
      drawGrain(ctx, '#E5C384', 900, 0.028, W, H, S);
    } else if (skinName === 'antique') {
      drawGrain(ctx, cfg.grain, 4800, 0.08, W, H, S);
      drawGrain(ctx, '#FFFFFF', 1400, 0.06, W, H, S);
    } else if (skinName === 'ivory') {
      drawGrain(ctx, cfg.grain, 2200, 0.04, W, H, S);
    } else if (skinName === 'blueprint') {
      drawGrain(ctx, cfg.grain, 1600, 0.035, W, H, S);
    }

    cache[cacheKey] = canvas;
    return canvas;
  }

  window.ACG_GLOBE_SKINS = { SKINS, getTextureCanvas };
})();

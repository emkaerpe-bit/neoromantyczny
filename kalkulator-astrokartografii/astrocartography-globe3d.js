/**
 * NEOROMANTYCZNY — GLOBUS 3D (PORT Z ASTRA-ENGINE: RelocationAtlas.jsx)
 * Renderuje interaktywny globus 3D w stylu Midnight Luxe z konturami z window.ACG_WORLDMAP,
 * siatką geograficzną, poświatą atmosfery i polem gwiazd (bez linii planetarnych — etap 1).
 */
import * as THREE from './vendor/three.module.min.js';
import { OrbitControls } from './vendor/OrbitControls.js';

const R = 100;
const R_LINES = R + 1.05;
const R_ZENITH = R + 1.4;
let initialized = false;
let renderer, scene, camera, controls, rafId, globeGroup, acgLinesGroup, paransGroup, extrasGroup, localSpaceGroup, aspectLinesGroup, cityPinMeshes = [], resizeHandler;
let acgLineHitTargets = [], acgZenithHitTargets = [], paranHitTargets = [], extraHitTargets = [], localSpaceHitTargets = [], aspectHitTargets = [];
let showParansLayer = false;
let activeParanCat = 'all';
let showExtrasLayer = false;
let showLocalSpaceLayer = false;
let localSpaceBirthCity = null;
let aspectLinesMode = 'off';
let hoveredCityMarker = null, hoveredLineObj = null, hoveredLineBaseOpacity = null;
let sphereMesh, haloMesh, continentsGroup, graticuleGroup, worldCityMat, worldRingMat, plCityMat, plRingMat, hitPinMat;
let currentSkin = 'obsidian';
const raycaster = new THREE.Raycaster();
raycaster.params.Line.threshold = 2.8;
const pointerNDC = new THREE.Vector2();
const _tmpWorldPos = new THREE.Vector3();
const _tmpNormal = new THREE.Vector3();
const _tmpToCam = new THREE.Vector3();
let autoRotate = true;
let lastChart = null;
let lastActivePlanets = null;
let onCityClickCb = null;
let pointerDownXY = null;

function latLonToVec3(lat, lon, radius = R) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function buildPolyline(pts, radius, material, closed = false) {
  const coords = closed && pts.length ? pts.concat([pts[0]]) : pts;
  const vectors = coords.map(([lon, lat]) => latLonToVec3(lat, lon, radius));
  const geo = new THREE.BufferGeometry().setFromPoints(vectors);
  return new THREE.Line(geo, material);
}

function buildGraticule() {
  const group = new THREE.Group();
  const matMinor = new THREE.LineBasicMaterial({ color: 0xC9A96E, transparent: true, opacity: 0.11 });
  const matPrime = new THREE.LineBasicMaterial({ color: 0xE5C384, transparent: true, opacity: 0.28 });

  for (let lat = -60; lat <= 60; lat += 30) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 4) pts.push([lon, lat]);
    group.add(buildPolyline(pts, R + 0.15, lat === 0 ? matPrime : matMinor, false));
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const pts = [];
    for (let lat = -85; lat <= 85; lat += 4) pts.push([lon, lat]);
    group.add(buildPolyline(pts, R + 0.15, lon === 0 ? matPrime : matMinor, false));
  }
  return group;
}

function buildContinents() {
  const group = new THREE.Group();
  const wm = window.ACG_WORLDMAP;
  if (!wm) return group;

  const landMat = new THREE.LineBasicMaterial({ color: 0xE5C384, transparent: true, opacity: 0.72 });
  const waterMat = new THREE.LineBasicMaterial({ color: 0xC9A96E, transparent: true, opacity: 0.42 });
  const borderMat = new THREE.LineBasicMaterial({ color: 0xFAF8F5, transparent: true, opacity: 0.16 });
  const plMat = new THREE.LineBasicMaterial({ color: 0xFBBF24, transparent: true, opacity: 0.85 });

  (wm.LAND_POLYGONS || []).forEach(poly => {
    if (poly.pts && poly.pts.length > 2) {
      group.add(buildPolyline(poly.pts, R + 0.35, landMat, true));
    }
  });
  (wm.WATER_POLYGONS || []).forEach(poly => {
    if (poly.pts && poly.pts.length > 2) {
      group.add(buildPolyline(poly.pts, R + 0.36, waterMat, true));
    }
  });
  (wm.COUNTRY_BORDERS || []).forEach((pts, idx) => {
    if (pts && pts.length > 1) {
      group.add(buildPolyline(pts, R + 0.4, idx === 0 ? plMat : borderMat, false));
    }
  });
  return group;
}

function buildCityPins(cities) {
  const group = new THREE.Group();
  cityPinMeshes = [];

  const worldCoreGeo = new THREE.CircleGeometry(0.46, 16);
  const worldRingGeo = new THREE.RingGeometry(0.76, 1.02, 20);
  worldCityMat = new THREE.MeshBasicMaterial({ color: 0xFAF8F5, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false });
  worldRingMat = new THREE.MeshBasicMaterial({ color: 0xE5C384, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false });

  const plCoreGeo = new THREE.CircleGeometry(0.38, 16);
  const plRingGeo = new THREE.RingGeometry(0.62, 0.84, 20);
  plCityMat = new THREE.MeshBasicMaterial({ color: 0xFBBF24, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false });
  plRingMat = new THREE.MeshBasicMaterial({ color: 0xFDE68A, transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false });

  const hitGeo = new THREE.SphereGeometry(1.18, 8, 8);
  hitPinMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });

  function addPin(c, radius, coreGeo, coreMat, ringGeo, ringMat) {
    const pos = latLonToVec3(c.lat, c.lon, radius);
    const marker = new THREE.Group();
    marker.position.copy(pos);
    marker.lookAt(pos.clone().multiplyScalar(2));

    const core = new THREE.Mesh(coreGeo, coreMat);
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.z = -0.02;
    marker.add(core);
    marker.add(ring);
    group.add(marker);

    const hit = new THREE.Mesh(hitGeo, hitPinMat);
    hit.position.copy(pos);
    hit.userData.city = c;
    hit.userData.marker = marker;
    group.add(hit);
    cityPinMeshes.push(hit);
  }

  const worldList = cities || (window.ACG_CITIES_DB ? window.ACG_CITIES_DB.worldCities : []);
  worldList.forEach(c => addPin(c, R + 0.56, worldCoreGeo, worldCityMat, worldRingGeo, worldRingMat));

  const plList = window.ACG_CITIES_DB ? (window.ACG_CITIES_DB.plCities || []).slice(0, 24) : [];
  plList.forEach(c => addPin(c, R + 0.59, plCoreGeo, plCityMat, plRingGeo, plRingMat));

  return group;
}

function clearGroup(group) {
  if (!group) return;
  while (group.children.length > 0) {
    const obj = group.children.pop();
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) obj.material.dispose();
  }
}

function fillVec3Buffer(arr, idx, lat, lon, r) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  arr[idx]     = -r * Math.sin(phi) * Math.cos(theta);
  arr[idx + 1] =  r * Math.cos(phi);
  arr[idx + 2] =  r * Math.sin(phi) * Math.sin(theta);
}

function buildMeridianLine(lon, colorHex, dashed) {
  const steps = 91; // -90..+90 co 2°
  const positions = new Float32Array(steps * 3);
  for (let i = 0; i < steps; i++) {
    fillVec3Buffer(positions, i * 3, -90 + i * 2, lon, R_LINES);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = dashed
    ? new THREE.LineDashedMaterial({ color: colorHex, dashSize: 2.3, gapSize: 1.8, transparent: true, opacity: 0.72 })
    : new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.92 });
  const line = new THREE.Line(geo, mat);
  if (dashed) line.computeLineDistances();
  return line;
}

function buildHorizonCurve(mcLon, decDeg, isAC, colorHex, dashed) {
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const phiMax = Math.max(1, 90 - Math.abs(decDeg) - 0.05);
  const step = 1.5;
  const lats = [];
  for (let lat = -phiMax; lat < phiMax; lat += step) lats.push(lat);
  lats.push(phiMax);

  const positions = new Float32Array(lats.length * 3);
  const tanDec = Math.tan(decDeg * DEG);
  for (let i = 0; i < lats.length; i++) {
    const lat = lats[i];
    const cosH = Math.max(-1, Math.min(1, -Math.tan(lat * DEG) * tanDec));
    const H0 = Math.acos(cosH) * RAD;
    const lon = isAC ? (mcLon - H0) : (mcLon + H0);
    fillVec3Buffer(positions, i * 3, lat, lon, R_LINES);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = dashed
    ? new THREE.LineDashedMaterial({ color: colorHex, dashSize: 2.6, gapSize: 1.8, transparent: true, opacity: 0.68 })
    : new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.88 });
  const line = new THREE.Line(geo, mat);
  if (dashed) line.computeLineDistances();
  return line;
}

function renderACGLines() {
  if (!acgLinesGroup) return;
  clearHoverLine();
  clearGroup(acgLinesGroup);
  acgLineHitTargets = [];
  acgZenithHitTargets = [];
  if (!lastChart || !lastChart.planets || !window.ACG_DATA) return;

  const meta = window.ACG_DATA.PLANET_META || {};
  const keys = lastActivePlanets
    ? Array.from(lastActivePlanets)
    : ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];

  const zGeo = new THREE.SphereGeometry(1.15, 12, 12);

  function addAxisLine(lineObj, info) {
    lineObj.userData.acgLine = info;
    acgLinesGroup.add(lineObj);
    acgLineHitTargets.push(lineObj);
  }

  keys.forEach(pk => {
    const p = lastChart.planets[pk];
    const m = meta[pk];
    if (!p || !m) return;
    const colorHex = m.color || '#E5C384';
    const color = new THREE.Color(colorHex);

    // MC (ciągła) i IC (przerywana)
    addAxisLine(buildMeridianLine(p.mcLon, color, false), { planetKey: pk, name: m.name, color: colorHex, angle: 'MC', dashed: false });
    addAxisLine(buildMeridianLine(p.icLon, color, true), { planetKey: pk, name: m.name, color: colorHex, angle: 'IC', dashed: true });

    // AC (ciągła) i DC (przerywana)
    addAxisLine(buildHorizonCurve(p.mcLon, p.dec, true, color, false), { planetKey: pk, name: m.name, color: colorHex, angle: 'AC', dashed: false });
    addAxisLine(buildHorizonCurve(p.mcLon, p.dec, false, color, true), { planetKey: pk, name: m.name, color: colorHex, angle: 'DC', dashed: true });

    // Punkt Zenitalny (sub-stellar: lat = dec, lon = mcLon)
    const zMesh = new THREE.Mesh(zGeo.clone(), new THREE.MeshBasicMaterial({ color }));
    zMesh.position.copy(latLonToVec3(p.dec, p.mcLon, R_ZENITH));
    zMesh.userData.acgLine = { planetKey: pk, name: m.name, color: colorHex, angle: 'ZENITH', dashed: false };
    acgLinesGroup.add(zMesh);
    acgZenithHitTargets.push(zMesh);
  });
  zGeo.dispose();
}

function isFrontFacing(hitPoint) {
  if (!globeGroup || !camera) return true;
  globeGroup.getWorldPosition(_tmpWorldPos);
  _tmpNormal.subVectors(hitPoint, _tmpWorldPos).normalize();
  _tmpToCam.subVectors(camera.position, hitPoint).normalize();
  return _tmpNormal.dot(_tmpToCam) > 0.04;
}

function pickFrontHit(targets) {
  if (!targets || !targets.length) return null;
  const hits = raycaster.intersectObjects(targets, false);
  for (let i = 0; i < hits.length; i++) {
    if (isFrontFacing(hits[i].point)) return hits[i];
  }
  return null;
}

function clearHoverCity() {
  if (hoveredCityMarker) {
    hoveredCityMarker.scale.set(1, 1, 1);
    hoveredCityMarker = null;
  }
}

function clearHoverLine() {
  if (hoveredLineObj) {
    if (hoveredLineObj.isLine && hoveredLineObj.material && hoveredLineBaseOpacity !== null) {
      hoveredLineObj.material.opacity = hoveredLineBaseOpacity;
    } else if (hoveredLineObj.isMesh) {
      hoveredLineObj.scale.set(1, 1, 1);
    }
    hoveredLineObj = null;
    hoveredLineBaseOpacity = null;
  }
}

function renderParansLayer() {
  if (!paransGroup) return;
  clearGroup(paransGroup);
  paranHitTargets = [];
  if (!showParansLayer || !lastChart || !lastChart.planets || !window.ACG_PARANS) return;
  const parans = window.ACG_PARANS.computeParans(lastChart.planets);
  const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
  const rPar = R + 0.92;
  const dotGeo = new THREE.SphereGeometry(0.95, 10, 10);

  // Deduplicate close latitudes (within 0.65°) for clean parallel rings while keeping all crossing dots
  const drawnLats = [];
  parans.forEach(pr => {
    const m1 = meta[pr.p1] || { name: pr.p1, color: '#E5C384' };
    const m2 = meta[pr.p2] || { name: pr.p2, color: '#FAF8F5' };
    const cat = typeof window.ACG_PARANS.classifyParan === 'function'
      ? window.ACG_PARANS.classifyParan(pr.p1, pr.p2)
      : { key: 'balanced', label: 'Energia mieszana', color: '#E5C384', hex: 0xE5C384 };
    if (activeParanCat !== 'all' && cat.key !== activeParanCat) return;
    if (!drawnLats.some(l => Math.abs(l - pr.lat) < 0.65)) {
      drawnLats.push(pr.lat);
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 4) pts.push([lon, pr.lat]);
      const mat = new THREE.LineDashedMaterial({ color: cat.hex, dashSize: 2.3, gapSize: 2.3, transparent: true, opacity: 0.56 });
      const ring = buildPolyline(pts, rPar, mat, false);
      ring.computeLineDistances();
      ring.userData.paran = { ...pr, cat };
      paransGroup.add(ring);
      paranHitTargets.push(ring);
    }
    const dotMat = new THREE.MeshBasicMaterial({ color: cat.hex });
    const dot = new THREE.Mesh(dotGeo.clone(), dotMat);
    dot.position.copy(latLonToVec3(pr.lat, pr.crossLon, rPar + 0.35));
    dot.userData.paran = { ...pr, n1: m1.name, n2: m2.name, c1: m1.color, c2: m2.color, cat };
    paransGroup.add(dot);
    paranHitTargets.push(dot);
  });
  dotGeo.dispose();
}

function renderExtrasLayer() {
  if (!extrasGroup) return;
  clearGroup(extrasGroup);
  extraHitTargets = [];
  if (!showExtrasLayer || !lastChart || !window.ACG_EXTRA_BODIES) return;
  const extras = window.ACG_EXTRA_BODIES.computeExtraBodies(lastChart);
  const eMeta = window.ACG_EXTRA_BODIES.EXTRA_META || {};
  Object.keys(extras).forEach(k => {
    const b = extras[k];
    const col = new THREE.Color(b.color);
    const mc = buildMeridianLine(b.mcLon, col, false);
    const ic = buildMeridianLine(b.icLon, col, true);
    const ac = buildHorizonCurve(b.mcLon, b.dec, true, col, false);
    const dc = buildHorizonCurve(b.mcLon, b.dec, false, col, true);
    [[mc, 'MC', false], [ic, 'IC', true], [ac, 'AC', false], [dc, 'DC', true]].forEach(([ln, ang, dsh]) => {
      ln.userData.acgExtraLine = {
        planetKey: k, name: b.name, color: b.color, angle: ang, dashed: dsh,
        theme: (eMeta[k] && eMeta[k].theme) || ''
      };
      extrasGroup.add(ln);
      extraHitTargets.push(ln);
    });
  });
}

function renderLocalSpaceLayer() {
  if (!localSpaceGroup) return;
  clearGroup(localSpaceGroup);
  localSpaceHitTargets = [];
  if (!showLocalSpaceLayer || !lastChart || !localSpaceBirthCity || !window.ACG_LOCALSPACE) return;
  const rows = window.ACG_LOCALSPACE.computeLocalSpace(lastChart, localSpaceBirthCity);
  const rLS = R + 1.28;
  const origin = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xFDE68A })
  );
  origin.position.copy(latLonToVec3(localSpaceBirthCity.lat, localSpaceBirthCity.lon, rLS + 0.25));
  localSpaceGroup.add(origin);

  rows.forEach(row => {
    const pts = window.ACG_LOCALSPACE.traceGreatCircle(localSpaceBirthCity.lat, localSpaceBirthCity.lon, row.azimuth, 140, 4);
    const mat = new THREE.LineDashedMaterial({ color: new THREE.Color(row.color), dashSize: 3.0, gapSize: 1.8, transparent: true, opacity: 0.78 });
    const ln = buildPolyline(pts, rLS, mat, false);
    ln.computeLineDistances();
    ln.userData.acgLocalSpace = { ...row, originName: localSpaceBirthCity.name };
    localSpaceGroup.add(ln);
    localSpaceHitTargets.push(ln);
  });
}

function renderAspectLinesLayer() {
  if (!aspectLinesGroup) return;
  clearGroup(aspectLinesGroup);
  aspectHitTargets = [];
  if (!lastChart || aspectLinesMode === 'off' || !window.ACG_ASPECT_LINES) return;
  const lines = window.ACG_ASPECT_LINES.computeAspectMeridians(lastChart, lastActivePlanets, aspectLinesMode);
  lines.forEach(l => {
    const mat = new THREE.LineDashedMaterial({ color: l.hex, dashSize: 1.6, gapSize: 2.2, transparent: true, opacity: 0.48 });
    const steps = 91;
    const positions = new Float32Array(steps * 3);
    for (let i = 0; i < steps; i++) fillVec3Buffer(positions, i * 3, -90 + i * 2, l.lon, R + 0.96);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const line = new THREE.Line(geo, mat);
    line.computeLineDistances();
    line.userData.acgAspectLine = l;
    aspectLinesGroup.add(line);
    aspectHitTargets.push(line);
  });
}

function setChart(chart, activePlanetsSet) {
  lastChart = chart;
  lastActivePlanets = activePlanetsSet ? new Set(activePlanetsSet) : null;
  if (initialized && acgLinesGroup) renderACGLines();
  if (initialized && paransGroup) renderParansLayer();
  if (initialized && extrasGroup) renderExtrasLayer();
  if (initialized && localSpaceGroup) renderLocalSpaceLayer();
  if (initialized && aspectLinesGroup) renderAspectLinesLayer();
}

function init(mountEl) {
  if (!mountEl) return;
  if (initialized) {
    resize(mountEl);
    startLoop();
    return;
  }

  const w = mountEl.clientWidth || 960;
  const h = mountEl.clientHeight || 520;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, w / h, 1, 2500);
  camera.position.set(0, 85, 290);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  mountEl.innerHTML = '';
  mountEl.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 135;
  controls.maxDistance = 460;
  function notifyAutoRotate() {
    try { window.dispatchEvent(new CustomEvent('acg:autorotate', { detail: { active: autoRotate } })); } catch (_e) {}
  }

  controls.addEventListener('start', () => {
    if (autoRotate) {
      autoRotate = false;
      notifyAutoRotate();
    }
  });

  // Pole gwiazd (Astra-Engine style)
  const starPos = [];
  for (let i = 0; i < 3200; i++) {
    const r = 650 + Math.random() * 900;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    starPos.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th));
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xFAF8F5, size: 1.4, transparent: true, opacity: 0.65 })));

  // Światło
  scene.add(new THREE.AmbientLight(0x8899bb, 0.7));
  const keyLight = new THREE.DirectionalLight(0xE5C384, 1.3);
  keyLight.position.set(220, 140, 200);
  scene.add(keyLight);

  globeGroup = new THREE.Group();
  // Obrót początkowy tak, aby Europa była od przodu
  globeGroup.rotation.y = -Math.PI * 0.58;

  // Rdzeń globu
  sphereMesh = new THREE.Mesh(
    new THREE.SphereGeometry(R, 96, 96),
    new THREE.MeshStandardMaterial({ color: 0x0B0F1C, roughness: 0.72, metalness: 0.25 })
  );
  globeGroup.add(sphereMesh);

  // Poświata atmosfery
  haloMesh = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.035, 48, 48),
    new THREE.MeshBasicMaterial({ color: 0xC9A96E, transparent: true, opacity: 0.08, side: THREE.BackSide })
  );
  globeGroup.add(haloMesh);

  graticuleGroup = buildGraticule();
  continentsGroup = buildContinents();
  globeGroup.add(graticuleGroup);
  globeGroup.add(continentsGroup);
  globeGroup.add(buildCityPins());
  acgLinesGroup = new THREE.Group();
  globeGroup.add(acgLinesGroup);
  paransGroup = new THREE.Group();
  globeGroup.add(paransGroup);
  extrasGroup = new THREE.Group();
  globeGroup.add(extrasGroup);
  localSpaceGroup = new THREE.Group();
  globeGroup.add(localSpaceGroup);
  aspectLinesGroup = new THREE.Group();
  globeGroup.add(aspectLinesGroup);
  setSkin(currentSkin);
  if (lastChart) {
    renderACGLines();
    renderParansLayer();
    renderExtrasLayer();
    renderLocalSpaceLayer();
    renderAspectLinesLayer();
  }
  scene.add(globeGroup);

  resizeHandler = () => resize(mountEl);
  window.addEventListener('resize', resizeHandler);

  renderer.domElement.addEventListener('pointermove', (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);

    const cityHit = pickFrontHit(cityPinMeshes);
    if (cityHit && cityHit.object.userData.city && window.ACG_CITY_TOOLTIP) {
      clearHoverLine();
      const marker = cityHit.object.userData.marker;
      if (hoveredCityMarker !== marker) {
        clearHoverCity();
        if (marker) {
          marker.scale.set(1.55, 1.55, 1.55);
          hoveredCityMarker = marker;
        }
      }
      renderer.domElement.style.cursor = 'pointer';
      window.ACG_CITY_TOOLTIP.show(cityHit.object.userData.city, e.clientX, e.clientY);
      return;
    }

    clearHoverCity();
    const zenithHit = pickFrontHit(acgZenithHitTargets);
    const lineHit = zenithHit || pickFrontHit(acgLineHitTargets);
    if (lineHit && lineHit.object.userData.acgLine && window.ACG_CITY_TOOLTIP && typeof window.ACG_CITY_TOOLTIP.showLine === 'function') {
      const obj = lineHit.object;
      if (hoveredLineObj !== obj) {
        clearHoverLine();
        hoveredLineObj = obj;
        if (obj.isLine && obj.material) {
          hoveredLineBaseOpacity = obj.material.opacity;
          obj.material.opacity = 1.0;
        } else if (obj.isMesh) {
          obj.scale.set(1.45, 1.45, 1.45);
        }
      }
      renderer.domElement.style.cursor = 'help';
      window.ACG_CITY_TOOLTIP.showLine(obj.userData.acgLine, e.clientX, e.clientY);
      return;
    }

    const paranHit = showParansLayer ? pickFrontHit(paranHitTargets) : null;
    if (paranHit && paranHit.object.userData.paran && window.ACG_PARANS) {
      clearHoverLine();
      const pr = paranHit.object.userData.paran;
      const meta = (window.ACG_DATA && window.ACG_DATA.PLANET_META) || {};
      const m1 = meta[pr.p1] || { name: pr.p1, color: '#E5C384' };
      const m2 = meta[pr.p2] || { name: pr.p2, color: '#FAF8F5' };
      const tip = document.getElementById('acgCityTooltip') || (() => {
        const el = document.createElement('div');
        el.id = 'acgCityTooltip';
        el.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;display:none;min-width:210px;padding:0.65rem 0.85rem;border-radius:0.75rem;background:rgba(11,15,26,0.94);border:1px solid rgba(201,169,110,0.48);box-shadow:0 12px 32px rgba(0,0,0,0.55);backdrop-filter:blur(8px);font-family:Inter,sans-serif;font-size:0.78rem;line-height:1.45;color:#FAF8F5;';
        document.body.appendChild(el);
        return el;
      })();
      const esc = s => String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
      const desc = window.ACG_PARANS.buildInterpretation(pr, meta);
      const cat = pr.cat || (typeof window.ACG_PARANS.classifyParan === 'function' ? window.ACG_PARANS.classifyParan(pr.p1, pr.p2) : { label: 'Paran', color: '#E5C384' });
      tip.innerHTML = `<div style="font-family:'Playfair Display',Georgia,serif;font-size:0.92rem;color:${esc(cat.color)};font-weight:600;margin-bottom:0.15rem;">Paran: ${esc(m1.name)} ${esc(pr.a1)} × ${esc(m2.name)} ${esc(pr.a2)}</div><div style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:${esc(cat.color)};margin-bottom:0.18rem;">● ${esc(cat.label)} &bull; ${esc(window.ACG_PARANS.fmtLat(pr.lat))} (±111 km)</div><div style="font-size:0.74rem;color:rgba(250,248,245,0.86);max-width:250px;">${esc(desc)}</div>`;
      tip.style.display = 'block';
      tip.style.left = `${Math.max(8, Math.min(window.innerWidth - 280, e.clientX + 14))}px`;
      tip.style.top = `${Math.max(8, Math.min(window.innerHeight - 140, e.clientY + 14))}px`;
      renderer.domElement.style.cursor = 'help';
      return;
    }

    const showCustomTip = (html, e) => {
      const tip = document.getElementById('acgCityTooltip') || (() => {
        const el = document.createElement('div');
        el.id = 'acgCityTooltip';
        el.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;display:none;min-width:210px;padding:0.65rem 0.85rem;border-radius:0.75rem;background:rgba(11,15,26,0.94);border:1px solid rgba(201,169,110,0.48);box-shadow:0 12px 32px rgba(0,0,0,0.55);backdrop-filter:blur(8px);font-family:Inter,sans-serif;font-size:0.78rem;line-height:1.45;color:#FAF8F5;';
        document.body.appendChild(el);
        return el;
      })();
      tip.innerHTML = html;
      tip.style.display = 'block';
      tip.style.left = `${Math.max(8, Math.min(window.innerWidth - 290, e.clientX + 14))}px`;
      tip.style.top = `${Math.max(8, Math.min(window.innerHeight - 145, e.clientY + 14))}px`;
      renderer.domElement.style.cursor = 'help';
    };
    const escTip = s => String(s || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

    const lsHit = showLocalSpaceLayer ? pickFrontHit(localSpaceHitTargets) : null;
    if (lsHit && lsHit.object.userData.acgLocalSpace) {
      clearHoverLine();
      const r = lsHit.object.userData.acgLocalSpace;
      showCustomTip(`<div style="font-family:'Playfair Display',Georgia,serif;font-size:0.93rem;color:${escTip(r.color)};font-weight:600;margin-bottom:0.15rem;">Local Space: ${escTip(r.name)}</div><div style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:#E5C384;margin-bottom:0.22rem;">Azymut ${r.azimuth.toFixed(1)}° (${escTip(r.dirCode)} — ${escTip(r.dirLabel)}) z: ${escTip(r.originName)}</div><div style="font-size:0.74rem;color:rgba(250,248,245,0.88);max-width:255px;">${escTip(r.homeTip)}</div>`, e);
      return;
    }

    const extraHit = showExtrasLayer ? pickFrontHit(extraHitTargets) : null;
    if (extraHit && extraHit.object.userData.acgExtraLine) {
      clearHoverLine();
      const ex = extraHit.object.userData.acgExtraLine;
      const axLbl = ex.angle === 'MC' ? 'Medium Coeli (kariera)' : (ex.angle === 'IC' ? 'Imum Coeli (dom)' : (ex.angle === 'AC' ? 'Ascendent (wizerunek)' : 'Descendent (relacje)'));
      showCustomTip(`<div style="font-family:'Playfair Display',Georgia,serif;font-size:0.93rem;color:${escTip(ex.color)};font-weight:600;margin-bottom:0.15rem;">${escTip(ex.name)} • ${escTip(ex.angle)}</div><div style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:#E5C384;margin-bottom:0.22rem;">${escTip(axLbl)}</div><div style="font-size:0.74rem;color:rgba(250,248,245,0.88);max-width:255px;">${escTip(ex.theme)}</div>`, e);
      return;
    }

    const aspHit = aspectLinesMode !== 'off' ? pickFrontHit(aspectHitTargets) : null;
    if (aspHit && aspHit.object.userData.acgAspectLine) {
      clearHoverLine();
      const al = aspHit.object.userData.acgAspectLine;
      const desc = al.aspectName === 'Trygon'
        ? 'Południk harmonijnego trygonu (120°) do osi kariery i statusu (MC) — łatwy przepływ i naturalne wsparcie.'
        : 'Południk dynamicznej kwadratury (90°) do osi MC — silne napięcie motywujące do przełomu i pracy nad celem.';
      showCustomTip(`<div style="font-family:'Playfair Display',Georgia,serif;font-size:0.93rem;color:${escTip(al.color)};font-weight:600;margin-bottom:0.15rem;">${escTip(al.planetName)} ${escTip(al.sym)} MC (${escTip(al.aspectName)})</div><div style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:${escTip(al.color)};margin-bottom:0.22rem;">Linia aspektu • południk ${al.lon.toFixed(1)}°</div><div style="font-size:0.74rem;color:rgba(250,248,245,0.88);max-width:255px;">${escTip(desc)}</div>`, e);
      return;
    }

    clearHoverLine();
    renderer.domElement.style.cursor = 'grab';
    window.ACG_CITY_TOOLTIP && window.ACG_CITY_TOOLTIP.hide();
  });
  renderer.domElement.addEventListener('pointerleave', () => {
    clearHoverCity();
    clearHoverLine();
    window.ACG_CITY_TOOLTIP && window.ACG_CITY_TOOLTIP.hide();
  });
  renderer.domElement.addEventListener('pointerdown', (e) => {
    pointerDownXY = { x: e.clientX, y: e.clientY };
  });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!pointerDownXY) return;
    const dist = Math.hypot(e.clientX - pointerDownXY.x, e.clientY - pointerDownXY.y);
    pointerDownXY = null;
    if (dist > 6) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const cityHit = pickFrontHit(cityPinMeshes);
    if (cityHit && cityHit.object.userData.city) {
      const city = cityHit.object.userData.city;
      const fn = onCityClickCb || window.ACG_ON_GLOBE_CITY_CLICK;
      if (typeof fn === 'function') fn(city);
    }
  });

  initialized = true;
  startLoop();
}

function resize(mountEl) {
  if (!renderer || !camera || !mountEl) return;
  const w = mountEl.clientWidth || 960;
  const h = mountEl.clientHeight || 520;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

function startLoop() {
  if (rafId) return;
  const tick = () => {
    rafId = requestAnimationFrame(tick);
    if (autoRotate && globeGroup) globeGroup.rotation.y += 0.0011;
    controls && controls.update();
    renderer && renderer.render(scene, camera);
  };
  tick();
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function setSkin(skinName) {
  currentSkin = skinName || 'obsidian';
  if (!sphereMesh) return;
  const skins = window.ACG_GLOBE_SKINS;
  const cfg = skins && skins.SKINS ? skins.SKINS[currentSkin] : null;
  if (!cfg) {
    if (sphereMesh.material.map) {
      sphereMesh.material.map.dispose();
      sphereMesh.material.map = null;
    }
    sphereMesh.material.color.setHex(0x0B0F1C);
    sphereMesh.material.roughness = 0.72;
    sphereMesh.material.metalness = 0.25;
    sphereMesh.material.needsUpdate = true;
    haloMesh.material.color.setHex(0xC9A96E);
    haloMesh.material.opacity = 0.08;
    if (continentsGroup) continentsGroup.visible = true;
    if (graticuleGroup) graticuleGroup.visible = true;
    if (worldCityMat) worldCityMat.color.setHex(0xFAF8F5);
    if (worldRingMat) worldRingMat.color.setHex(0xE5C384);
    if (plCityMat) plCityMat.color.setHex(0xFBBF24);
    if (plRingMat) plRingMat.color.setHex(0xFDE68A);
    return;
  }
  const maxTex = renderer && renderer.capabilities ? renderer.capabilities.maxTextureSize : 4096;
  const canvas = skins.getTextureCanvas(currentSkin, maxTex);
  if (!canvas) return;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer && renderer.capabilities ? Math.min(16, renderer.capabilities.getMaxAnisotropy()) : 8;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  if (sphereMesh.material.map) sphereMesh.material.map.dispose();
  sphereMesh.material.map = tex;
  sphereMesh.material.color.setHex(0xFFFFFF);
  if (currentSkin === 'obsidian') {
    sphereMesh.material.emissiveMap = tex;
    sphereMesh.material.emissive.setHex(0xFFFFFF);
    sphereMesh.material.emissiveIntensity = 0.34;
  } else {
    sphereMesh.material.emissiveMap = null;
    sphereMesh.material.emissive.setHex(0x000000);
    sphereMesh.material.emissiveIntensity = 0;
  }
  sphereMesh.material.roughness = currentSkin === 'antique' ? 0.92 : (currentSkin === 'ivory' ? 0.85 : (currentSkin === 'obsidian' ? 0.68 : 0.75));
  sphereMesh.material.metalness = currentSkin === 'obsidian' ? 0.08 : (currentSkin === 'blueprint' ? 0.15 : 0.04);
  sphereMesh.material.needsUpdate = true;
  haloMesh.material.color.setHex(cfg.rimColor);
  haloMesh.material.opacity = cfg.rimOpacity;
  // W trybie teksturowanym kontynenty i siatka są już wypalone na teksturze 2048x1024 -> ostrzejszy obraz
  if (continentsGroup) continentsGroup.visible = false;
  if (graticuleGroup) graticuleGroup.visible = false;
  if (worldCityMat) worldCityMat.color.setHex(cfg.cityColor);
  if (worldRingMat) worldRingMat.color.setHex(currentSkin === 'obsidian' ? 0xE5C384 : cfg.cityColor);
  if (plCityMat) plCityMat.color.setHex(cfg.plCityColor);
  if (plRingMat) plRingMat.color.setHex(currentSkin === 'obsidian' ? 0xFDE68A : cfg.plCityColor);
}

window.ACG_GLOBE3D = {
  init,
  stopLoop,
  setChart,
  setSkin,
  refreshSkin: () => setSkin(currentSkin),
  setAutoRotate: (v) => {
    autoRotate = Boolean(v);
    try { window.dispatchEvent(new CustomEvent('acg:autorotate', { detail: { active: autoRotate } })); } catch (_e) {}
  },
  isAutoRotate: () => autoRotate,
  setOnCityClick: (fn) => { onCityClickCb = typeof fn === 'function' ? fn : null; },
  setParansVisible: (v) => { showParansLayer = Boolean(v); renderParansLayer(); },
  setParansFilter: (catKey) => { activeParanCat = catKey || 'all'; renderParansLayer(); },
  setExtrasVisible: (v) => { showExtrasLayer = Boolean(v); renderExtrasLayer(); },
  setLocalSpaceVisible: (v, birthCity) => {
    showLocalSpaceLayer = Boolean(v);
    if (birthCity) localSpaceBirthCity = birthCity;
    renderLocalSpaceLayer();
  },
  setAspectLinesMode: (mode) => { aspectLinesMode = mode || 'off'; renderAspectLinesLayer(); },
  focusRegion: (regionKey) => {
    if (!initialized || !camera || !globeGroup || !controls) return;
    const centers = {
      world:    { lat: 18, lon: 15, dist: 290 },
      europe:   { lat: 48, lon: 12, dist: 205 },
      namerica: { lat: 39, lon: -96, dist: 225 },
      samerica: { lat: -18, lon: -58, dist: 225 },
      africa:   { lat: 6, lon: 22, dist: 230 },
      asia:     { lat: 28, lon: 102, dist: 235 },
      oceania:  { lat: -24, lon: 146, dist: 225 }
    };
    const cfg = centers[regionKey] || centers.world;
    autoRotate = regionKey === 'world';
    try { window.dispatchEvent(new CustomEvent('acg:autorotate', { detail: { active: autoRotate } })); } catch (_e) {}
    const localVec = latLonToVec3(cfg.lat, cfg.lon, cfg.dist);
    localVec.applyAxisAngle(new THREE.Vector3(0, 1, 0), globeGroup.rotation.y);
    camera.position.copy(localVec);
    controls.update();
  }
};

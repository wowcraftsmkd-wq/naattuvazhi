// The countryside around a Kerala town: paddy fields (vayal) with their bunds, rice that sways in the wind,
// egrets walking in the wet plots, a scarecrow; and laterite ponds (kulam) with stone steps, a small tiled
// bathing shelter and water lilies. Placed only on open land the town left empty: never on a road, a river,
// a building or a landmark.
import * as THREE from 'three';

const col = c => new THREE.Color(c);
const CELL = 36, PLOT = 12;

// ---------- textures ----------
function canvasTex(w, h, draw, repeat = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// rice seen from above: many thin leaf tips, transparent between them
function riceTopTex(density, seed) {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return canvasTex(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.lineCap = 'round';
    for (let i = 0; i < density; i++) {
      const x = r() * w, y = r() * h, a = r() * Math.PI * 2, L = 5 + r() * 9; const v = 0.75 + r() * 0.5;
      g.strokeStyle = `rgba(${255 * v | 0},${255 * v | 0},${255 * v | 0},1)`; g.lineWidth = 1.6 + r() * 1.2;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke();
    }
  });
}
// a clump of rice seen from the side: blades rising from one root, bending outward
const riceSideTex = () => canvasTex(128, 128, (g, w, h) => {
  g.clearRect(0, 0, w, h); g.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x0 = w / 2 + (Math.random() - 0.5) * 30, lean = (Math.random() - 0.5) * 90, top = 8 + Math.random() * 40; const v = 0.7 + Math.random() * 0.5;
    g.strokeStyle = `rgba(${255 * v | 0},${255 * v | 0},${255 * v | 0},1)`; g.lineWidth = 2 + Math.random() * 1.6;
    g.beginPath(); g.moveTo(x0, h); g.quadraticCurveTo(x0 + lean * 0.2, h * 0.55, x0 + lean, top); g.stroke();
  }
}, false);
const lateriteTex = () => canvasTex(128, 128, (g, w, h) => {
  g.fillStyle = '#a8553a'; g.fillRect(0, 0, w, h);
  for (let row = 0; row < 4; row++) for (let k = 0; k < 3; k++) {
    const bx = k * 48 - (row % 2) * 24, by = row * 32; const v = 0.85 + Math.random() * 0.25;
    g.fillStyle = `rgb(${168 * v | 0},${86 * v | 0},${58 * v | 0})`; g.fillRect(bx + 2, by + 2, 44, 28);
    g.fillStyle = 'rgba(60,20,10,.35)'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(bx + 4 + Math.random() * 40, by + 4 + Math.random() * 24, 0.8 + Math.random() * 1.6, 0, 7); g.fill(); }
  }
  g.fillStyle = 'rgba(70,90,40,.35)'; for (let i = 0; i < 30; i++) g.fillRect(Math.random() * w, Math.random() * h, 3 + Math.random() * 6, 2); // a little moss
});
const potFaceTex = () => canvasTex(128, 128, (g, w, h) => {
  g.fillStyle = '#f3efe6'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.lineWidth = 5; g.strokeStyle = '#111';
  g.beginPath(); g.arc(44, 52, 9, 0, 7); g.fill(); g.beginPath(); g.arc(84, 52, 9, 0, 7); g.fill();
  g.beginPath(); g.moveTo(26, 34); g.lineTo(58, 40); g.moveTo(102, 34); g.lineTo(70, 40); g.stroke();
  g.strokeStyle = '#b3261e'; g.lineWidth = 7; g.beginPath(); g.moveTo(34, 88); g.quadraticCurveTo(64, 74, 94, 88); g.stroke(); // a big moustache-grin, the classic kolam
  g.fillStyle = '#b3261e'; g.beginPath(); g.arc(64, 70, 5, 0, 7); g.fill();
}, false);

// every vertex of these geometries carries a colour, so one material draws them all
function colored(geo, c) { const n = geo.attributes.position.count; const a = new Float32Array(n * 3); const cc = col(c); for (let i = 0; i < n; i++) { a[i * 3] = cc.r; a[i * 3 + 1] = cc.g; a[i * 3 + 2] = cc.b; } geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo; }
function merge(geos) {
  let n = 0; for (const g of geos) n += (g.index ? g.index.count : g.attributes.position.count);
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), cl = new Float32Array(n * 3); let o = 0;
  for (const g0 of geos) {
    const g = g0.index ? g0.toNonIndexed() : g0; const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, C = g.attributes.color;
    for (let i = 0; i < P.count; i++, o++) {
      pos.set([P.getX(i), P.getY(i), P.getZ(i)], o * 3); if (N) nor.set([N.getX(i), N.getY(i), N.getZ(i)], o * 3);
      if (U) uv.set([U.getX(i), U.getY(i)], o * 2); if (C) cl.set([C.getX(i), C.getY(i), C.getZ(i)], o * 3); else cl.set([1, 1, 1], o * 3);
    }
  }
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); m.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); m.setAttribute('color', new THREE.BufferAttribute(cl, 3));
  m.computeBoundingSphere(); return m;
}
const at = (geo, x, y, z, ry = 0) => { geo.rotateY(ry); geo.translate(x, y, z); return geo; };

// rice leans in the wind: the higher a vertex sits, the more it moves
function windy(mat, uTime, local) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = uTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      ${local ? 'vec4 wp = instanceMatrix * vec4(position, 1.0); float hgt = position.y;' : 'vec3 wp = position; float hgt = position.y;'}
      float wv = sin(uTime * 1.6 + wp.x * 0.19 + wp.z * 0.11) + 0.5 * sin(uTime * 2.9 + wp.x * 0.43 - wp.z * 0.37);
      transformed.x += wv * 0.07 * hgt; transformed.z += wv * 0.045 * hgt;`);
  };
  return mat;
}

export function buildCountryside(scene, W, { R, overlaps, occ, bigPlots, quality, centre }) {
  const low = quality === 'low';
  const uTime = { value: 0 };
  const out = { palms: [], cells: [], ponds: [], fields: [], update: () => { } };
  const b = W.bounds;
  const nearPlace = (x, z, r) => W.places.some(p => Math.hypot(p.x - x, p.z - z) < r) || bigPlots.some(q => Math.abs(q.x - x) < q.w / 2 + r && Math.abs(q.z - z) < q.d / 2 + r);

  // ================= PADDY FIELDS =================
  const ok = new Map();
  const i0 = Math.floor((b.minX - 120) / CELL), i1 = Math.ceil((b.maxX + 120) / CELL), j0 = Math.floor((b.minZ - 120) / CELL), j1 = Math.ceil((b.maxZ + 120) / CELL);
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const x = i * CELL + CELL / 2, z = j * CELL + CELL / 2;
    if (Math.hypot(x - centre[0], z - centre[1]) < 230) continue; // the busy town centre stays built up
    if (W.roadDist(x, z).d < CELL * 0.72) continue;
    if (W.inRiver(x, z, CELL * 0.72)) continue;
    if (overlaps(x, z, CELL * 0.72)) continue;
    if (nearPlace(x, z, 30)) continue;
    ok.set(i + ',' + j, [i, j]);
  }
  // join neighbouring open cells into fields; the biggest open stretches become vayals
  const seen = new Set(), groups = [];
  for (const [k, c] of ok) {
    if (seen.has(k)) continue; const g = []; const q = [c]; seen.add(k);
    while (q.length && g.length < 14) { const [i, j] = q.shift(); g.push([i, j]); for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const kk = (i + di) + ',' + (j + dj); if (ok.has(kk) && !seen.has(kk)) { seen.add(kk); q.push(ok.get(kk)); } } }
    if (g.length >= 3) groups.push(g);
  }
  // fields closest to town first, so players find them on a short walk or drive
  const gd = g => Math.hypot(g[0][0] * CELL - centre[0], g[0][1] * CELL - centre[1]);
  groups.sort((a, b) => gd(a) - gd(b));
  // how much paddy a place has: plenty in Kuttanad and the Palakkad plains, none up in the high range
  const CAP = Math.round((low ? 48 : 96) * (W.paddyFactor ?? 1)); let used = 0; const cellMap = new Map();
  const STAGES = ['green', 'green', 'young', 'gold', 'green', 'young'];
  for (const g of groups) {
    if (used >= CAP) break; const cells = g.slice(0, CAP - used); used += cells.length;
    const stage = STAGES[out.fields.length % STAGES.length];
    const f = { stage, cells: [], birds: [] }; out.fields.push(f);
    f.c = [cells.reduce((a, c) => a + c[0], 0) / cells.length * CELL + CELL / 2, cells.reduce((a, c) => a + c[1], 0) / cells.length * CELL + CELL / 2];
    for (const [i, j] of cells) {
      const plots = [];
      for (let p = 0; p < 9; p++) {
        let st = stage; const r = R();
        if (stage === 'young' && r < 0.3) st = 'water'; // just ploughed and flooded, waiting for the seedlings
        if (stage === 'gold' && r < 0.25) st = 'cut';   // already harvested: stubble and sheaves
        if (stage === 'green' && r < 0.08) st = 'young';
        plots.push(st);
      }
      const cell = { i, j, x: i * CELL, z: j * CELL, plots, field: f }; f.cells.push(cell); out.cells.push(cell); cellMap.set(i + ',' + j, cell);
      occ.push([cell.x + CELL / 2, cell.z + CELL / 2, CELL * 0.71]); // nothing else grows or gets built here
    }
  }
  // ================= ESTATES: tea in the high range, rubber in the midland hills =================
  if (W.tea || W.rubber) {
    const ECAP = low ? 36 : 80; const ecells = [];
    for (const g of groups) for (const [i, j] of g) { if (ecells.length >= ECAP) break; if (!cellMap.has(i + ',' + j)) ecells.push([i, j]); }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc3 = new THREE.Vector3(), cc = new THREE.Color();
    if (W.tea) {
      // tea bushes clipped flat on top, in rows that follow the slope, with silver oaks for shade
      const bushGeo = new THREE.SphereGeometry(0.62, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2); bushGeo.scale(1.35, 0.8, 0.95);
      const per = low ? 120 : 260; const N = ecells.length * per;
      const bushes = new THREE.InstancedMesh(bushGeo, new THREE.MeshLambertMaterial({ color: '#ffffff' }), N); bushes.count = 0;
      const oaks = [];
      for (const [i, j] of ecells) {
        const x0 = i * CELL, z0 = j * CELL; const tilt = R() * 0.6 - 0.3; const rowGap = low ? 2.0 : 1.6, step = low ? 1.25 : 1.0;
        for (let rz = 0.8; rz < CELL - 0.6; rz += rowGap) for (let rx = 0.6; rx < CELL - 0.6; rx += step) {
          if (bushes.count >= N) break; const x = x0 + rx + Math.sin(rz * 0.4) * 0.3, z = z0 + rz + rx * tilt * 0.1;
          if (W.roadDist(x, z).d < 1.5) continue;
          v.set(x, 0, z); e.set(0, R() * 6.28, 0); q.setFromEuler(e); const s = 0.85 + R() * 0.3; sc3.set(s, s * (0.9 + R() * 0.25), s);
          m4.compose(v, q, sc3); bushes.setMatrixAt(bushes.count, m4); cc.set('#2f6b2a').offsetHSL((R() - 0.5) * 0.03, 0, (R() - 0.5) * 0.08); bushes.setColorAt(bushes.count, cc); bushes.count++;
        }
        if (R() < 0.5) oaks.push([x0 + 4 + R() * (CELL - 8), z0 + 4 + R() * (CELL - 8)]);
        occ.push([x0 + CELL / 2, z0 + CELL / 2, CELL * 0.71]);
      }
      bushes.instanceMatrix.needsUpdate = true; if (bushes.instanceColor) bushes.instanceColor.needsUpdate = true; bushes.receiveShadow = true; scene.add(bushes);
      const trunk = new THREE.MeshLambertMaterial({ color: '#8b8378' }), crown = new THREE.MeshLambertMaterial({ color: '#4f6b3a' });
      for (const [x, z] of oaks) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.25, 11, 6), trunk); t.position.set(x, 5.5, z); scene.add(t); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4 + R(), 0), crown); c.position.set(x + (R() - 0.5) * 1.6, 7 + k * 1.8, z + (R() - 0.5) * 1.6); c.scale.y = 0.6; scene.add(c); } }
    } else {
      // rubber: straight rows of slim grey trunks, each with its tapping cut and coconut-shell cup
      const per = low ? 10 : 20; const N = ecells.length * per;
      const tGeo = new THREE.CylinderGeometry(0.16, 0.22, 7, 6); tGeo.translate(0, 3.5, 0);
      const cGeo = new THREE.IcosahedronGeometry(2.2, 0); cGeo.scale(1, 0.7, 1);
      const trunks = new THREE.InstancedMesh(tGeo, new THREE.MeshLambertMaterial({ color: '#7d7468' }), N); trunks.count = 0;
      const crowns = new THREE.InstancedMesh(cGeo, new THREE.MeshLambertMaterial({ color: '#ffffff' }), N * 2); crowns.count = 0;
      const cups = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 6, 4, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#5a3b22' }), N); cups.count = 0;
      for (const [i, j] of ecells) {
        const x0 = i * CELL, z0 = j * CELL;
        for (let rx = 2.5; rx < CELL; rx += 5) for (let rz = 2.5; rz < CELL; rz += 5) {
          if (trunks.count >= N) break; const x = x0 + rx, z = z0 + rz; if (W.roadDist(x, z).d < 2) continue;
          const lean = (R() - 0.5) * 0.08; v.set(x, 0, z); e.set(lean, 0, lean); q.setFromEuler(e); sc3.set(1, 0.9 + R() * 0.3, 1); m4.compose(v, q, sc3); trunks.setMatrixAt(trunks.count, m4);
          v.set(x + 0.2, 1.2, z); sc3.set(1, 1, 1); m4.compose(v, new THREE.Quaternion(), sc3); cups.setMatrixAt(cups.count++, m4);
          for (let k = 0; k < 2; k++) { v.set(x + (R() - 0.5) * 1.5, 7 + k * 1.3 + R(), z + (R() - 0.5) * 1.5); e.set(0, R() * 6, 0); q.setFromEuler(e); const s = 0.8 + R() * 0.4; sc3.set(s, s, s); m4.compose(v, q, sc3); crowns.setMatrixAt(crowns.count, m4); cc.set('#3b6b2c').offsetHSL(0, 0, (R() - 0.5) * 0.1); crowns.setColorAt(crowns.count++, cc); }
          trunks.count++;
        }
        occ.push([x0 + CELL / 2, z0 + CELL / 2, CELL * 0.71]);
      }
      for (const m of [trunks, crowns, cups]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.castShadow = !low && m === crowns; scene.add(m); }
    }
    out.estates = ecells.length; out.estateCells = ecells.map(([i, j]) => [i * CELL + CELL / 2, j * CELL + CELL / 2]);
  }
  const inField = (x, z) => cellMap.get(Math.floor(x / CELL) + ',' + Math.floor(z / CELL));
  const plotAt = (x, z) => {
    const c = inField(x, z); if (!c) return null; const u = x - c.x, v = z - c.z; const pu = Math.floor(u / PLOT), pv = Math.floor(v / PLOT);
    const lu = u - pu * PLOT, lv = v - pv * PLOT; if (lu < 0.45 || lu > PLOT - 0.45 || lv < 0.45 || lv > PLOT - 0.45) return null; // on a bund
    return c.plots[pv * 3 + pu];
  };
  out.plotAt = plotAt;

  if (out.cells.length) {
    // ---- beds: wet mud, standing water, green rice, ripe gold, harvested stubble ----
    const BED = { water: '#4f6f6a', young: '#3f5534', green: '#1f3a12', gold: '#5e5020', cut: '#86744a' };
    const bedGeos = { water: [], other: [] };
    for (const c of out.cells) for (let p = 0; p < 9; p++) {
      const st = c.plots[p]; const px = c.x + (p % 3) * PLOT + PLOT / 2, pz = c.z + Math.floor(p / 3) * PLOT + PLOT / 2;
      const g = new THREE.PlaneGeometry(PLOT - 0.7, PLOT - 0.7); g.rotateX(-Math.PI / 2); g.translate(px, 0.03, pz); colored(g, BED[st]);
      (st === 'water' || st === 'young' ? bedGeos.water : bedGeos.other).push(g);
    }
    if (bedGeos.other.length) { const m = new THREE.Mesh(merge(bedGeos.other), new THREE.MeshLambertMaterial({ vertexColors: true })); m.receiveShadow = true; scene.add(m); }
    // standing water in the young and newly flooded plots catches the sky
    const wetMat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 110, specular: 0x9fc3d6 });
    if (bedGeos.water.length) { const m = new THREE.Mesh(merge(bedGeos.water), wetMat); m.receiveShadow = true; scene.add(m); }

    // ---- rice: stacked see-through layers, so a field has depth from any angle ----
    const SH = { young: { n: 2, top: 0.28, c0: '#4f8f2a', c1: '#86c046', d: 'sparse' }, green: { n: 5, top: 0.85, c0: '#1d4a12', c1: '#5ea431', d: 'dense' }, gold: { n: 5, top: 0.88, c0: '#6e5e1e', c1: '#d4b04a', d: 'dense' }, cut: { n: 1, top: 0.12, c0: '#a8935a', c1: '#c9b276', d: 'sparse' } };
    const texDense = riceTopTex(1400, 7), texSparse = riceTopTex(420, 11);
    for (const [st, s] of Object.entries(SH)) {
      const geos = [];
      for (const c of out.cells) for (let p = 0; p < 9; p++) {
        if (c.plots[p] !== st) continue; const px = c.x + (p % 3) * PLOT + PLOT / 2, pz = c.z + Math.floor(p / 3) * PLOT + PLOT / 2;
        for (let k = 0; k < s.n; k++) {
          const y = s.top * (k + 1) / s.n; const g = new THREE.PlaneGeometry(PLOT - 0.8, PLOT - 0.8); g.rotateX(-Math.PI / 2);
          const uv = g.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * 5 + k * 0.37, uv.getY(q) * 5 + k * 0.61);
          g.translate(px, y, pz); colored(g, col(s.c0).lerp(col(s.c1), (k + 1) / s.n)); geos.push(g);
        }
      }
      if (!geos.length) continue;
      // lower layers thick, upper layers thin: from the road you see depth and the tips moving, not a carpet
      const lowG = geos.filter((_, i) => i % s.n < Math.ceil(s.n / 2)), highG = geos.filter((_, i) => i % s.n >= Math.ceil(s.n / 2));
      for (const [gs, tx] of [[lowG, s.d === 'dense' ? texDense : texSparse], [highG, texSparse]]) {
        if (!gs.length) continue; const mat = windy(new THREE.MeshLambertMaterial({ vertexColors: true, map: tx, alphaTest: 0.45, side: THREE.DoubleSide }), uTime, false);
        const m = new THREE.Mesh(merge(gs), mat); m.receiveShadow = true; scene.add(m);
      }
    }

    // ---- bunds (varambu): low earth ridges with grass on top, between every plot ----
    const bund = [];
    const addBund = (x, z, len, along) => { const g = new THREE.BoxGeometry(along ? len : 0.8, 0.42, along ? 0.8 : len); g.translate(x, 0.21, z); colored(g, '#6a4a2c'); bund.push(g); const t = new THREE.BoxGeometry(along ? len : 0.6, 0.04, along ? 0.6 : len); t.translate(x, 0.43, z); colored(t, '#8a7446'); bund.push(t); for (const e of [-0.36, 0.36]) { const f = new THREE.BoxGeometry(along ? len : 0.12, 0.06, along ? 0.12 : len); f.translate(x + (along ? 0 : e), 0.44, z + (along ? e : 0)); colored(f, '#4c7a2a'); bund.push(f); } };
    for (const c of out.cells) {
      for (let k = 0; k <= 3; k++) {
        if (k < 3 || !cellMap.has((c.i + 1) + ',' + c.j)) addBund(c.x + k * PLOT, c.z + CELL / 2, CELL + 0.7, false);
        if (k < 3 || !cellMap.has(c.i + ',' + (c.j + 1))) addBund(c.x + CELL / 2, c.z + k * PLOT, CELL + 0.7, true);
      }
    }
    const bm = new THREE.Mesh(merge(bund), new THREE.MeshLambertMaterial({ vertexColors: true })); bm.receiveShadow = true; bm.castShadow = !low; scene.add(bm);

    // ---- coconut palms along the outer edge of every field ----
    for (const c of out.cells) {
      const edges = [[1, 0, c.x + CELL, c.z, 0, 1], [-1, 0, c.x, c.z, 0, 1], [0, 1, c.x, c.z + CELL, 1, 0], [0, -1, c.x, c.z, 1, 0]];
      for (const [di, dj, ex, ez, ax, az] of edges) {
        if (cellMap.has((c.i + di) + ',' + (c.j + dj))) continue;
        for (let t = 3; t < CELL; t += 7 + R() * 6) { if (R() < 0.45) continue; const x = ex + ax * t + di * (2 + R() * 2), z = ez + az * t + dj * (2 + R() * 2); if (W.roadDist(x, z).d < 3 || W.inRiver(x, z, 2)) continue; out.palms.push([x, z, R() * 6.28, 0.8 + R() * 0.5]); }
      }
    }

    // ---- harvested plots: sheaves of cut paddy (katta) stacked on the stubble ----
    const sheaves = [];
    for (const c of out.cells) for (let p = 0; p < 9; p++) if (c.plots[p] === 'cut') {
      const px = c.x + (p % 3) * PLOT + PLOT / 2, pz = c.z + Math.floor(p / 3) * PLOT + PLOT / 2;
      for (let k = 0; k < 4; k++) { const g = new THREE.CylinderGeometry(0.22, 0.32, 0.7, 7); g.rotateZ(Math.PI / 2 * (R() < 0.5 ? 1 : 0)); at(g, px + (R() - 0.5) * 8, 0.3, pz + (R() - 0.5) * 8, R() * 6); colored(g, R() < 0.5 ? '#d8b659' : '#c9a548'); sheaves.push(g); }
    }
    if (sheaves.length) { const m = new THREE.Mesh(merge(sheaves), new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = !low; scene.add(m); }

    // ---- close-up rice clumps around the player, so the field is full and alive at your feet ----
    const NT = low ? 1500 : 2800; const sideTex = riceSideTex();
    const tg = new THREE.PlaneGeometry(0.85, 0.95); tg.translate(0, 0.47, 0); const tg2 = tg.clone(); tg2.rotateY(Math.PI / 2); const tuftGeo = merge([tg, tg2]);
    const tuftMat = windy(new THREE.MeshLambertMaterial({ map: sideTex, alphaTest: 0.5, side: THREE.DoubleSide, vertexColors: true }), uTime, true);
    const tufts = new THREE.InstancedMesh(tuftGeo, tuftMat, NT); tufts.count = 0; tufts.frustumCulled = false; scene.add(tufts);
    const TCOL = { young: [col('#6fb83a'), 0.42], green: [col('#3f8a24'), 1.0], gold: [col('#c9a640'), 1.05] };
    const dm = new THREE.Object3D(); let lastX = 1e9, lastZ = 1e9;
    const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
    const fillTufts = (px, pz) => {
      let n = 0; const step = 0.62, rad = low ? 12 : 16;
      for (let gx = Math.floor((px - rad) / step); gx <= (px + rad) / step && n < NT; gx++) for (let gz = Math.floor((pz - rad) / step); gz <= (pz + rad) / step && n < NT; gz++) {
        const h = hash(gx, gz); const x = gx * step + (h - 0.5) * 0.6, z = gz * step + (hash(gz, gx) - 0.5) * 0.6;
        if ((x - px) ** 2 + (z - pz) ** 2 > rad * rad) continue; const st = plotAt(x, z); const tc = st && TCOL[st]; if (!tc) continue;
        if (st === 'young' && h > 0.55) continue;
        dm.position.set(x, 0.02, z); dm.rotation.set(0, h * 6.28, 0); const s = tc[1] * (0.8 + h * 0.4); dm.scale.set(s, s, s); dm.updateMatrix(); tufts.setMatrixAt(n, dm.matrix);
        tufts.setColorAt(n, tc[0].clone().multiplyScalar(0.85 + hash(gz * 3, gx) * 0.3)); n++;
      }
      tufts.count = n; tufts.instanceMatrix.needsUpdate = true; if (tufts.instanceColor) tufts.instanceColor.needsUpdate = true;
    };
    out._tufts = (px, pz) => { if (Math.hypot(px - lastX, pz - lastZ) < 4) return; lastX = px; lastZ = pz; fillTufts(px, pz); };

    // ---- scarecrow (nokkukuthi) in the bigger fields: a painted clay pot head and an old shirt ----
    const potMat = new THREE.MeshLambertMaterial({ map: potFaceTex() }), sc = [];
    for (const f of out.fields) {
      if (f.cells.length < 4) continue; const c = f.cells[Math.floor(f.cells.length / 2)]; const x = c.x + PLOT, z = c.z + PLOT; // on a bund crossing
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = R() * 6.28;
      const wood = new THREE.MeshLambertMaterial({ color: '#6b4a2b' });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.3, 6), wood); pole.position.y = 1.15; g.add(pole);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.5, 6), wood); bar.rotation.z = Math.PI / 2; bar.position.y = 1.55; g.add(bar);
      const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.7, 0.26), new THREE.MeshLambertMaterial({ color: ['#c0392b', '#2e86c1', '#f4d03f', '#ecf0f1'][Math.floor(R() * 4)] })); shirt.position.y = 1.3; g.add(shirt);
      const mundu = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.5, 8, 1, true), new THREE.MeshLambertMaterial({ color: '#f5f1e4', side: THREE.DoubleSide })); mundu.position.y = 0.72; g.add(mundu);
      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), potMat); pot.position.y = 2.0; pot.rotation.y = -Math.PI / 2; g.add(pot);
      const straw = new THREE.MeshLambertMaterial({ color: '#d8bf6a' }); for (const sx of [-0.78, 0.78]) { const h = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 5), straw); h.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2; h.position.set(sx, 1.55, 0); g.add(h); }
      g.traverse(o => { o.castShadow = !low; }); scene.add(g); sc.push(g); W.addCollider(x, z, 0.2, 0.2, 0, 2.2);
    }
    out.scarecrows = sc;

    // ---- egrets (kokku): white herons that walk the wet plots and take off when you come close ----
    const white = new THREE.MeshLambertMaterial({ color: '#fbfbf7' }), yellow = new THREE.MeshLambertMaterial({ color: '#e8b923' }), dark = new THREE.MeshLambertMaterial({ color: '#2a2a2a' });
    const makeEgret = () => {
      const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), white); body.scale.set(0.8, 0.75, 1.5); body.position.y = 0.62; g.add(body);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.42, 6), white); neck.position.set(0, 0.85, 0.16); neck.rotation.x = 0.5; g.add(neck);
      const head = new THREE.Group(); head.position.set(0, 1.04, 0.27); g.add(head);
      head.add(new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), white)); const bk = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.2, 5), yellow); bk.rotation.x = Math.PI / 2; bk.position.z = 0.13; head.add(bk);
      for (const sx of [-0.05, 0.05]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 4), dark); l.position.set(sx, 0.27, -0.02); g.add(l); }
      const wings = []; for (const sx of [-1, 1]) { const w = new THREE.Group(); w.position.set(0.1 * sx, 0.68, 0); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.3), new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide })); p.rotation.x = -Math.PI / 2; p.position.x = 0.31 * sx; w.add(p); w.scale.set(0.35, 1, 1); g.add(w); wings.push(w); }
      g.userData = { head, wings }; return g;
    };
    const wetPlot = f => { for (let k = 0; k < 20; k++) { const c = f.cells[Math.floor(R() * f.cells.length)]; const p = Math.floor(R() * 9); if (['water', 'young', 'cut', 'green'].includes(c.plots[p])) return [c.x + (p % 3) * PLOT + 1 + R() * (PLOT - 2), c.z + Math.floor(p / 3) * PLOT + 1 + R() * (PLOT - 2)]; } return null; };
    let birdBudget = low ? 24 : 44;
    for (const f of out.fields) {
      const nb = Math.min(birdBudget, 2 + Math.floor(f.cells.length / 2)); birdBudget -= nb;
      for (let k = 0; k < nb; k++) { const p = wetPlot(f); if (!p) continue; const m = makeEgret(); m.position.set(p[0], 0, p[1]); m.rotation.y = R() * 6.28; scene.add(m); f.birds.push({ m, x: p[0], z: p[1], tx: p[0], tz: p[1], st: 'walk', t: R() * 4, peck: 0, f }); }
    }
    out.birds = out.fields.flatMap(f => f.birds);
    out._birds = (dt, t, pp, night) => {
      for (const b of out.birds) {
        const m = b.m; m.visible = night < 0.6; if (!m.visible) continue; // at night they roost in the trees
        const dP = Math.hypot(pp.x - b.x, pp.z - b.z);
        if (b.st === 'walk') {
          if (dP < 6.5) { const p = wetPlot(b.f) || [b.x, b.z]; b.st = 'fly'; b.sx = b.x; b.sz = b.z; b.tx = p[0]; b.tz = p[1]; b.ft = 0; b.fd = Math.max(8, Math.hypot(p[0] - b.x, p[1] - b.z)); continue; }
          b.t -= dt;
          if (b.t <= 0) { b.t = 2 + Math.random() * 5; if (Math.random() < 0.55) { b.tx = b.x + (Math.random() - 0.5) * 5; b.tz = b.z + (Math.random() - 0.5) * 5; if (!plotAt(b.tx, b.tz)) { b.tx = b.x; b.tz = b.z; } } else b.peck = 1.2; }
          const dx = b.tx - b.x, dz = b.tz - b.z, L = Math.hypot(dx, dz);
          if (L > 0.05 && b.peck <= 0) { const s = Math.min(L, dt * 0.45); b.x += dx / L * s; b.z += dz / L * s; m.rotation.y = Math.atan2(dx, dz); m.position.y = Math.abs(Math.sin(t * 6)) * 0.015; }
          b.peck = Math.max(0, b.peck - dt); m.userData.head.position.y = 1.04 - (b.peck > 0 ? Math.max(0, Math.sin(b.peck * 6)) * 0.6 : 0);
          m.userData.wings.forEach(w => { w.rotation.z = 0; w.scale.x = 0.35; });
        } else {
          b.ft += dt * 7 / b.fd; const k = Math.min(1, b.ft);
          b.x = b.sx + (b.tx - b.sx) * k; b.z = b.sz + (b.tz - b.sz) * k; m.position.y = Math.sin(k * Math.PI) * Math.min(7, b.fd * 0.25);
          m.rotation.y = Math.atan2(b.tx - b.sx, b.tz - b.sz); const fl = Math.sin(t * 16) * 0.9;
          m.userData.wings.forEach((w, i) => { w.scale.x = 1; w.rotation.z = (i ? -1 : 1) * fl; }); m.userData.head.position.y = 1.0;
          if (k >= 1) { b.st = 'walk'; b.t = 1; m.position.y = 0; }
        }
        m.position.x = b.x; m.position.z = b.z;
      }
    };
  }

  // ================= PONDS (KULAM) =================
  const NP = low ? 4 : 7; const latTex = lateriteTex(); const latMat = new THREE.MeshLambertMaterial({ map: latTex });
  const capMat = new THREE.MeshLambertMaterial({ color: '#c9b9a4' }); const deepMat = new THREE.MeshLambertMaterial({ color: '#1d2b22' });
  const pondWater = new THREE.MeshPhongMaterial({ color: '#2f5f52', shininess: 120, specular: 0x9ec6d8, transparent: true, opacity: 0.9 });
  const maskMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
  const lilyMat = new THREE.MeshLambertMaterial({ color: '#3f7f2e', side: THREE.DoubleSide }), flowerMats = [new THREE.MeshLambertMaterial({ color: '#f59bbf' }), new THREE.MeshLambertMaterial({ color: '#fff7f0' })];
  const tileMat = new THREE.MeshLambertMaterial({ color: '#b8562f' }), postMat = new THREE.MeshLambertMaterial({ color: '#efe6d6' });
  for (let tries = 0; tries < 2500 && out.ponds.length < NP; tries++) {
    const x = b.minX + R() * (b.maxX - b.minX), z = b.minZ + R() * (b.maxZ - b.minZ);
    if (Math.hypot(x - centre[0], z - centre[1]) < 110) continue;
    const rd = W.roadDist(x, z); if (rd.d < 13 || rd.d > 40 || !rd.road || rd.road.main) continue; // beside a lane or a smaller road, the way village ponds are
    if (W.inRiver(x, z, 22) || overlaps(x, z, 15) || nearPlace(x, z, 20) || inField(x, z)) continue;
    if (out.ponds.some(p => Math.hypot(p.x - x, p.z - z) < 160)) continue;
    const w = 13 + Math.floor(R() * 7), d = 10 + Math.floor(R() * 5);
    const rot = Math.atan2(rd.cx - x, rd.cz - z); // its steps face the road
    out.ponds.push({ x, z, w, d, rot, cos: Math.cos(rot), sin: Math.sin(rot) }); occ.push([x, z, Math.hypot(w, d) / 2 + 2.5]);
  }
  for (const p of out.ponds) {
    const g = new THREE.Group(); g.position.set(p.x, 0, p.z); g.rotation.y = p.rot; scene.add(g);
    const { w, d } = p, D = 2.4, WL = -0.85, sw = 4.2; // depth, water level, width of the steps
    // the opening in the ground (the ground is simply not drawn here), then the pit walls, floor and water
    const mask = new THREE.Mesh(new THREE.PlaneGeometry(w, d), maskMat); mask.rotation.x = -Math.PI / 2; mask.position.y = 0.002; mask.renderOrder = -0.9; g.add(mask);
    const wall = (ww, x, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(ww, D), latMat); latTex.repeat.set(1, 1); m.position.set(x, -D / 2, z); m.rotation.y = ry; g.add(m); };
    wall(w, 0, -d / 2, 0); wall(w, 0, d / 2, Math.PI); wall(d, -w / 2, 0, Math.PI / 2); wall(d, w / 2, 0, -Math.PI / 2);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), deepMat); floor.rotation.x = -Math.PI / 2; floor.position.y = -D; g.add(floor);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(w, d), pondWater); water.rotation.x = -Math.PI / 2; water.position.y = WL; water.renderOrder = 1; g.add(water);
    // laterite rim with a pale coping, open where the steps go down
    const rim = (len, x, z, along) => { const m = new THREE.Mesh(new THREE.BoxGeometry(along ? len : 1.1, 0.32, along ? 1.1 : len), latMat); m.position.set(x, 0.16, z); g.add(m); const c = new THREE.Mesh(new THREE.BoxGeometry(along ? len : 1.16, 0.05, along ? 1.16 : len), capMat); c.position.set(x, 0.345, z); g.add(c); m.receiveShadow = c.receiveShadow = true; };
    rim(w + 2.2, 0, -d / 2 - 0.55, true); rim(d, -w / 2 - 0.55, 0, false); rim(d, w / 2 + 0.55, 0, false);
    const side = (w + 2.2 - sw) / 2; rim(side, -(sw / 2 + side / 2), d / 2 + 0.55, true); rim(side, sw / 2 + side / 2, d / 2 + 0.55, true);
    // the stone steps (kalppadavu), going down into the water
    for (let k = 0; k < 7; k++) { const top = -0.05 - k * 0.24; const st = new THREE.Mesh(new THREE.BoxGeometry(sw, top + D, 0.5), latMat); st.position.set(0, (top - D) / 2, d / 2 - 0.25 - k * 0.5); g.add(st); const cp = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.04, 0.52), capMat); cp.position.set(0, top + 0.02, d / 2 - 0.25 - k * 0.5); g.add(cp); }
    // a small tiled bathing shelter (kulappura) over the steps at some ponds
    if (R() < 0.55) {
      for (const [px, pz] of [[-sw / 2, d / 2 + 1.0], [sw / 2, d / 2 + 1.0], [-sw / 2, d / 2 - 2.2], [sw / 2, d / 2 - 2.2]]) { const bot = pz < d / 2 ? WL : 0, h = 2.75 - bot; const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, h, 8), postMat); post.position.set(px, bot + h / 2, pz); g.add(post); }
      for (const s of [-1, 1]) { const roof = new THREE.Mesh(new THREE.BoxGeometry(sw / 2 + 0.9, 0.08, 4.4), tileMat); roof.position.set(s * (sw / 4 + 0.25), 3.0, d / 2 - 0.6); roof.rotation.z = -s * 0.5; roof.castShadow = !low; g.add(roof); }
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 4.5), tileMat); ridge.position.set(0, 3.27, d / 2 - 0.6); g.add(ridge);
      const lp = (x, z) => { const c = Math.cos(p.rot), s = Math.sin(p.rot); return [p.x + x * c + z * s, p.z - x * s + z * c]; };
      for (const px of [-sw / 2, sw / 2]) { const q = lp(px, d / 2 + 1.0); W.addCollider(q[0], q[1], 0.15, 0.15, 0, 3); }
    }
    // water lilies (aambal): round pads and a few pink and white flowers
    const pads = []; const np = 10 + Math.floor(R() * 16);
    for (let k = 0; k < np; k++) { const r = 0.25 + R() * 0.25; const pg = new THREE.CircleGeometry(r, 9, 0.35, Math.PI * 2 - 0.35); pg.rotateX(-Math.PI / 2); pg.rotateY(R() * 6.28); const ax = (R() - 0.5) * (w - 2), az = (R() - 0.5) * (d - 2); if (az > d / 2 - 4 && Math.abs(ax) < sw / 2 + 0.5) continue; pg.translate(ax, WL + 0.02, az); pads.push(pg); if (R() < 0.35) { const fl = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.16, 6), flowerMats[R() < 0.6 ? 0 : 1]); fl.position.set(ax + 0.05, WL + 0.1, az); fl.rotation.x = Math.PI; g.add(fl); } }
    if (pads.length) { const m = new THREE.Mesh(merge(pads), lilyMat); g.add(m); }
    // palms lean over the pond, the way they do
    for (let k = 0; k < 5; k++) { const a = R() * 6.28, rr = Math.hypot(w, d) / 2 + 2.5 + R() * 3; const px = p.x + Math.cos(a) * rr, pz = p.z + Math.sin(a) * rr; if (W.roadDist(px, pz).d > 3 && !W.inRiver(px, pz)) out.palms.push([px, pz, R() * 6.28, 0.8 + R() * 0.4]); }
  }
  const inPond = (x, z, m = 0) => { for (const p of out.ponds) { const dx = x - p.x, dz = z - p.z; const lx = dx * p.cos - dz * p.sin, lz = dx * p.sin + dz * p.cos; if (Math.abs(lx) < p.w / 2 + m && Math.abs(lz) < p.d / 2 + m) return true; } return false; };
  out.inPond = inPond;
  // distance to the nearest field or pond (for the frogs and crickets at night)
  out.wetDist = (x, z) => {
    let best = 1e9; for (const p of out.ponds) best = Math.min(best, Math.hypot(p.x - x, p.z - z) - Math.max(p.w, p.d) / 2);
    if (inField(x, z)) return 0; for (const c of out.cells) { const dx = Math.max(c.x - x, 0, x - c.x - CELL), dz = Math.max(c.z - z, 0, z - c.z - CELL); best = Math.min(best, Math.hypot(dx, dz)); }
    return best;
  };
  out.update = (dt, t, pp, night) => {
    uTime.value = t; out._tufts?.(pp.x, pp.z); out._birds?.(dt, t, pp, night);
    pondWater.color.set(night > 0.5 ? '#0f2a26' : '#2f5f52');
  };
  return out;
}

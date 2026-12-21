// The tourist place itself, built by its kind: a Kerala temple with its tank, a sea fort, a waterfall, a dam and its
// garden, a forest with elephants, a lighthouse on the rocks… Original simple models with the feel of the place.
import * as THREE from 'three';
import { lam } from './gfx.js';

const M = {}; const mat = (c, o = {}) => (M[c + JSON.stringify(o)] ||= lam({ color: c, ...o }));
const BOX = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), CONE4 = new THREE.ConeGeometry(1, 1, 4, 1), CONE = new THREE.ConeGeometry(1, 1, 16), SPH = new THREE.SphereGeometry(1, 14, 10), ICO = new THREE.IcosahedronGeometry(1, 1);

export function buildSpot(town, W, scene, { occ, R }) {
  const sp = town.spot; if (!sp) return null;
  const g = new THREE.Group(); const rot = Math.atan2(sp.dv[0], sp.dv[1]); g.position.set(sp.F[0], 0, sp.F[1]); g.rotation.y = rot; scene.add(g);
  const cr = Math.cos(rot), sr = Math.sin(rot);
  const toW = (x, z) => [sp.F[0] + x * cr + z * sr, sp.F[1] - x * sr + z * cr];
  const put = (geo, color, x, y, z, sx, sy, sz, ry = 0, o) => { const m = new THREE.Mesh(geo, typeof color === 'string' ? mat(color, o) : color); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.y = ry; g.add(m); return m; };
  const box = (c, x, z, w, h, d, y = 0, ry = 0, solid = true) => { const m = put(BOX, c, x, y + h / 2, z, w, h, d, ry); if (solid && h > 0.6) { const [wx, wz] = toW(x, z); W.addCollider(wx, wz, w / 2, d / 2, -(rot + ry), h); } return m; };
  const cyl = (c, x, z, r, h, y = 0, solid = true, r2) => { const m = put(r2 != null ? new THREE.CylinderGeometry(r2, r, 1, 16) : CYL, c, x, y + h / 2, z, r2 != null ? 1 : r, h, r2 != null ? 1 : r); if (solid && h > 0.6) { const [wx, wz] = toW(x, z); W.addCollider(wx, wz, r * 0.8, r * 0.8, 0, h); } return m; };
  const roof4 = (c, x, z, w, d, h, y) => put(CONE4, c, x, y + h / 2, z, w * 0.72, h, d * 0.72, Math.PI / 4); // hipped Kerala roof
  const cone = (c, x, z, r, h, y) => put(CONE, c, x, y + h / 2, z, r, h, r);
  const water = (x, z, w, d, y = 0.06) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), W.waterMat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); g.add(m); return m; };
  const claim = (x, z, r) => { const [wx, wz] = toW(x, z); occ.push([wx, wz, r]); };
  const ups = []; const id = sp.id, t = sp.type;
  const LAT = '#a0522d', TILE = '#9c3d1f', COPPER = '#6f8f7a', WHITE = '#f3efe4', GOLD = '#d4a017', ROCK = '#6b6560', WOOD = '#6b4423';
  const tank = (x, z, s) => { box(LAT, x, z - s / 2 - 0.6, s + 2.4, 0.5, 1.2, 0, 0, false); box(LAT, x, z + s / 2 + 0.6, s + 2.4, 0.5, 1.2, 0, 0, false); box(LAT, x - s / 2 - 0.6, z, 1.2, 0.5, s, 0, 0, false); box(LAT, x + s / 2 + 0.6, z, 1.2, 0.5, s, 0, 0, false);
    for (let k = 1; k <= 3; k++) { const i = s - k * 2; for (const [dx, dz, w2, d2] of [[0, -i / 2, i, 0.9], [0, i / 2, i, 0.9], [-i / 2, 0, 0.9, i], [i / 2, 0, 0.9, i]]) box(k % 2 ? '#8a4a2a' : '#a65f36', x + dx, z + dz, w2, 0.36 - k * 0.09, d2, 0, 0, false); } water(x, z, s - 6.2, s - 6.2, 0.04); claim(x, z, s * 0.75); const [wx, wz] = toW(x, z); W.addCollider(wx, wz, s / 2, s / 2, -rot, 1); };
  const keralaHall = (x, z, w, d, h, wall = WHITE, roofC = TILE, tiers = 2, ry = 0) => {
    box(wall, x, z, w, h, d, 0, ry); box('#5a4632', x, z, w + 0.4, 0.5, d + 0.4, 0, ry, false);
    let y = h, ww = w + 3, dd = d + 3; for (let k = 0; k < tiers; k++) { const rh = 2.6 - k * 0.4; const r = roof4(roofC, x, z, ww, dd, rh, y); r.rotation.y += ry; y += rh * 0.55; ww *= 0.62; dd *= 0.62; if (k < tiers - 1) { const b = box(wall, x, z, ww * 0.8, 1.2, dd * 0.8, y - 0.3, ry, false); y += 0.9; } }
    return y; };
  const tree = (x, z, s = 1, c = '#2f6b2a') => { put(CYL, '#5a3d24', x, 2 * s, z, 0.25 * s, 4 * s, 0.25 * s); put(SPH, c, x, 5.2 * s, z, 2.4 * s, 2.2 * s, 2.4 * s); };
  const palm = (x, z, h = 9) => { const tr = put(CYL, '#8a6a45', x, h / 2, z, 0.22, h, 0.22); tr.rotation.z = 0.08; for (let k = 0; k < 6; k++) { const l = put(BOX, '#3f8f2f', x + Math.sin(k) * 1.6, h, z + Math.cos(k) * 1.6, 0.4, 0.08, 3.4, k); l.rotation.x = 0.4; } };
  const rail = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(x1 - x0, z1 - z0); for (let k = 0; k <= L; k += 2) put(BOX, '#d9d4c7', x0 + (x1 - x0) * k / L, 0.5, z0 + (z1 - z0) * k / L, 0.12, 1, 0.12); put(BOX, '#d9d4c7', (x0 + x1) / 2, 1.0, (z0 + z1) / 2, 0.1, 0.1, L, ry); };
  const rocks = (x, z, n, s, c = ROCK) => { for (let k = 0; k < n; k++) { const m = put(ICO, c, x + (R() - 0.5) * s * 2, 0, z + (R() - 0.5) * s, 1 + R() * 2.5, 0.8 + R() * 1.8, 1 + R() * 2.5); m.rotation.set(R() * 3, R() * 3, 0); } };
  const elephant = (x, z) => { const e = new THREE.Group(); const c = mat('#5e5a57');
    const add = (geo, px, py, pz, sx, sy, sz) => { const m = new THREE.Mesh(geo, c); m.position.set(px, py, pz); m.scale.set(sx, sy, sz); e.add(m); return m; };
    add(SPH, 0, 2.1, 0, 1.3, 1.2, 2.0); add(SPH, 0, 2.6, 1.9, 0.85, 0.9, 0.85); for (const [lx, lz] of [[-0.7, 1], [0.7, 1], [-0.7, -1], [0.7, -1]]) add(CYL, lx, 0.8, lz, 0.32, 1.6, 0.32);
    const tr = add(CYL, 0, 1.8, 2.6, 0.18, 1.6, 0.18); tr.rotation.x = 0.25; add(SPH, -0.9, 2.7, 1.7, 0.1, 0.7, 0.6); add(SPH, 0.9, 2.7, 1.7, 0.1, 0.7, 0.6);
    e.position.set(x, 0, z); g.add(e); return e; };
  const lighthouse = (x, z, h = 26) => { for (let k = 0; k < 6; k++) cyl(k % 2 ? '#ffffff' : '#c62828', x, z, 2.4 - k * 0.18, h / 6, k * h / 6, k === 0); box('#333', x, z, 3.6, 0.3, 3.6, h, 0, false); const lamp = put(SPH, mat('#ffe9a8', { emissive: '#ffcc55' }), x, h + 1.3, z, 1, 1.1, 1); cone('#c62828', x, z, 1.6, 1.4, h + 2.2); ups.push((dt, tt) => { lamp.material.emissiveIntensity = 0.6 + 0.4 * Math.sin(tt * 2); }); };
  const forest = (r0, r1, n, c) => { const geo = new THREE.ConeGeometry(1, 1, 7); const im = new THREE.InstancedMesh(geo, mat(c || '#2c5e26'), n); const tr = new THREE.InstancedMesh(CYL, mat('#4a3220'), n); const o = new THREE.Object3D(); let k = 0;
    for (let i = 0; i < n * 3 && k < n; i++) { const a = R() * 6.283, d = r0 + R() * (r1 - r0); const x = Math.sin(a) * d, z = Math.cos(a) * d; if (z > 30 && Math.abs(x) < 40) continue; if (z > 60) continue; const s = 0.8 + R() * 0.9;
      o.position.set(x, 7 * s + 3, z); o.scale.set(3.2 * s, 12 * s, 3.2 * s); o.rotation.set(0, R() * 3, 0); o.updateMatrix(); im.setMatrixAt(k, o.matrix); o.position.set(x, 2, z); o.scale.set(0.35 * s, 4, 0.35 * s); o.updateMatrix(); tr.setMatrixAt(k, o.matrix); k++; }
    im.count = tr.count = k; g.add(im, tr); };
  const birds = (n, r, h) => { const bs = []; for (let k = 0; k < n; k++) { const b = put(BOX, '#f5f5f0', 0, h, 0, 0.9, 0.06, 0.25); bs.push([b, R() * 6.28, r * (0.5 + R() * 0.5), h + R() * 10]); } ups.push((dt, tt) => bs.forEach(([b, ph, rr, hh]) => { const a = tt * 0.25 + ph; b.position.set(Math.sin(a) * rr, hh + Math.sin(tt * 2 + ph), Math.cos(a) * rr - 40); b.rotation.y = a + Math.PI / 2; b.rotation.z = Math.sin(tt * 9 + ph) * 0.5; })); };
  const board = (x, z) => { box('#5a4632', x - 1.6, z, 0.15, 2.2, 0.15, 0, 0, false); box('#5a4632', x + 1.6, z, 0.15, 2.2, 0.15, 0, 0, false); box('#0b3d2e', x, z, 3.6, 1.4, 0.12, 1.4, 0, false); };

  // ---------- by kind ----------
  if (t === 'temple') {
    const s = 56; claim(0, 0, 40);
    box(LAT, 0, -s / 2, s, 2.4, 1); box(LAT, -s / 2, 0, 1, 2.4, s); box(LAT, s / 2, 0, 1, 2.4, s); box(LAT, -s / 4 - 4, s / 2, s / 2 - 8, 2.4, 1); box(LAT, s / 4 + 4, s / 2, s / 2 - 8, 2.4, 1);
    keralaHall(0, s / 2, 12, 7, 4.2, LAT, TILE, 2); // gopuram at the gate
    const sh = id === 'sp-padmanabha'; if (sh) { let y = 0; for (let k = 0; k < 7; k++) { box(k % 2 ? '#c9b48a' : '#b39c6e', 0, s / 2 + 6, 14 - k * 1.4, 3, 6 - k * 0.5, y, 0, k === 0); y += 3; } }
    cyl(WHITE, 0, -6, 5.5, 4); cone(COPPER, 0, -6, 7, 5.5, 4); put(SPH, GOLD, 0, 10.2, -6, 0.5, 0.8, 0.5); // round sreekovil, copper roof
    box('#e8dcc4', 0, 6, 7, 0.6, 7, 0, 0, false); for (const [px, pz] of [[-3, 3], [3, 3], [-3, 9], [3, 9]]) cyl('#7a5a3a', px, pz, 0.2, 3, 0.6); roof4(TILE, 0, 6, 9, 9, 2.4, 3.4); // namaskara mandapam
    cyl(GOLD, 0, 16, 0.35, 14); box(GOLD, 0, 16, 1.6, 0.4, 1.6, 14, 0, false); // dhwajasthambham
    cyl('#5a4632', 6, 18, 0.7, 5); for (let k = 0; k < 8; k++) put(new THREE.TorusGeometry(1, 0.1, 6, 16), '#3d2f22', 6, 0.8 + k * 0.55, 18, 1.1 - k * 0.05, 1.1 - k * 0.05, 1).rotation.x = Math.PI / 2; // deepasthambham
    if (id === 'sp-ananthapura') { water(0, -6, 30, 30, 0.04); } else tank(-s / 2 - 22, 4, 26);
    if (id === 'sp-thirunavaya') water(0, -s / 2 - 40, 260, 50, 0.04);
  } else if (t === 'mosque') {
    claim(0, 0, 30); const top = keralaHall(0, -4, 16, 22, 5.5, WHITE, TILE, id === 'sp-kuttichira' ? 3 : 2);
    box(WOOD, 0, 7.1, 10, 3, 0.3, 5.5, 0, false); // carved wooden gable front
    const cres = put(new THREE.TorusGeometry(0.7, 0.14, 6, 16, Math.PI * 1.4), GOLD, 0, top + 1.2, -4, 1, 1, 1); cres.rotation.z = 0.6; cyl(GOLD, 0, -4, 0.08, 1.2, top, false);
    tank(-22, 0, 18); box(LAT, 0, 18, 30, 1.2, 0.8, 0, 0, false);
  } else if (t === 'church') {
    claim(0, 0, 30); box(WHITE, 0, -8, 12, 8, 28);
    const nave = put(new THREE.CylinderGeometry(1, 1, 1, 3), TILE, 0, 9.6, -8, 7.5, 28, 4); nave.rotation.set(Math.PI / 2, 0, 0); nave.rotation.z = Math.PI; nave.scale.set(7.4, 28, 3.6);
    box(WHITE, 0, 6.5, 14, 15, 1.5); box('#e2d9c6', 0, 6.5, 6, 18, 1.6, 0, 0, false); box(GOLD, 0, 7.4, 0.4, 3, 0.4, 18); box(GOLD, 0, 7.4, 1.8, 0.4, 0.4, 19.6, 0, false);
    box('#6b4423', 0, 7.35, 3.2, 4.4, 0.2, 0, 0, false); cyl('#888', 0, 20, 0.3, 10); box('#888', 0, 20, 2.4, 0.3, 0.3, 8.2, 0, false); // kodimaram cross
    if (id === 'sp-malayattoor') rocks(0, -40, 14, 18);
  } else if (t === 'palace' || t === 'museum') {
    claim(0, 0, 36); const napier = id === 'sp-napier'; const wall = napier ? '#b5523b' : t === 'museum' ? '#efe6d2' : WHITE;
    for (const [x, z, w, d] of [[0, -16, 40, 10], [0, 16, 40, 10], [-16, 0, 10, 22], [16, 0, 10, 22]]) keralaHall(x, z, w, d, napier ? 7 : 5, wall, napier ? '#4e5d6c' : TILE, napier ? 3 : 1);
    box('#9a8a6a', 0, 0, 22, 0.1, 22, 0, 0, false); // courtyard
    keralaHall(0, 26, 10, 6, 4.5, wall, TILE, 2); board(10, 34);
    if (napier) for (let k = -18; k <= 18; k += 4) box('#f2e3c0', k, 21.2, 1, 7, 0.3, 0, 0, false);
  } else if (t === 'fort') {
    const sea = W.rivers.some(r => r.sea); const stone = id === 'sp-palakkadfort' ? '#7d7a74' : LAT; const W2 = id === 'sp-bekal' ? 150 : 110, D2 = id === 'sp-bekal' ? 110 : 80;
    claim(0, 0, Math.max(W2, D2) * 0.7);
    const wall = (x, z, w, d) => { box(stone, x, z, w, 7, d); for (let k = -w / 2 + 1; k < w / 2; k += 3) if (d < 4) box(stone, x + k, z, 1.4, 1, d, 7, 0, false); };
    wall(0, -D2 / 2, W2, 3); wall(-W2 / 2, 0, 3, D2); wall(W2 / 2, 0, 3, D2); wall(-W2 / 4 - 4, D2 / 2, W2 / 2 - 8, 3); wall(W2 / 4 + 4, D2 / 2, W2 / 2 - 8, 3);
    for (const [x, z] of [[-W2 / 2, -D2 / 2], [W2 / 2, -D2 / 2], [-W2 / 2, D2 / 2], [W2 / 2, D2 / 2], [0, -D2 / 2 - 6]]) { cyl(stone, x, z, 7, 9); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; box(stone, x + Math.sin(a) * 6.5, z + Math.cos(a) * 6.5, 1.6, 1.1, 1.2, 9, a, false); } }
    box('#4a3a2a', 0, D2 / 2, 6, 5, 3.4, 0, 0, false); box(stone, 0, D2 / 2, 9, 2.2, 3.6, 5, 0, false); // gate
    if (!sea) { const mw = 10; water(0, -D2 / 2 - 12, W2 + 44, mw, 0.04); water(-W2 / 2 - 12, 0, mw, D2 + 14, 0.04); water(W2 / 2 + 12, 0, mw, D2 + 14, 0.04); water(-W2 / 4 - 10, D2 / 2 + 12, W2 / 2 + 2, mw, 0.04); water(W2 / 4 + 10, D2 / 2 + 12, W2 / 2 + 2, mw, 0.04); box('#6b4423', 0, D2 / 2 + 12, 5, 0.4, mw + 2, 0, 0, false); }
    if (id === 'sp-thangassery') lighthouse(W2 / 2 + 24, 10, 34);
    for (let k = 0; k < 8; k++) tree((R() - 0.5) * W2 * 0.6, (R() - 0.5) * D2 * 0.6, 0.9, '#3a7a2e');
  } else if (t === 'falls') {
    const wide = { 'sp-athirappilly': 90, 'sp-vazhachal': 70, 'sp-perunthenaruvi': 60 }[id] || 34, H = { 'sp-vazhachal': 8, 'sp-perunthenaruvi': 7, 'sp-athirappilly': 26, 'sp-palaruvi': 40 }[id] || 24;
    {
      claim(0, -10, wide * 0.8);
      for (let k = -wide / 2 - 30; k <= wide / 2 + 30; k += 9) { const hh = H + 6 + R() * 8 + (Math.abs(k) > wide / 2 ? 6 : 0); box(ROCK, k, -42 - R() * 4, 10, hh, 14); }
      const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const c2 = cv.getContext('2d'); for (let k = 0; k < 140; k++) { c2.fillStyle = `rgba(255,255,255,${0.35 + Math.random() * 0.6})`; c2.fillRect(Math.random() * 64, Math.random() * 256, 2 + Math.random() * 4, 18 + Math.random() * 40); }
      const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(wide / 8, 1.5);
      const fallM = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.92, color: '#e8f4f8', depthWrite: false });
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(wide, H), fallM); sheet.position.set(0, H / 2, -34.5); g.add(sheet);
      const pool = new THREE.Mesh(new THREE.CircleGeometry(wide * 0.55 + 10, 32), W.waterMat); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.05, -20); g.add(pool); { const [wx, wz] = toW(0, -20); W.addCollider(wx, wz, wide * 0.5, 12, -rot, 1); }
      const mists = []; for (let k = 0; k < 7; k++) { const m = put(SPH, mat('#ffffff', { transparent: true, opacity: 0.25, depthWrite: false }), (R() - 0.5) * wide * 0.8, 2, -30 + R() * 6, 6, 4, 4); mists.push([m, R() * 6]); }
      ups.push((dt, tt) => { tex.offset.y = (tex.offset.y + dt * 1.6) % 1; mists.forEach(([m, p]) => { const s = 5 + Math.sin(tt * 1.5 + p) * 1.5; m.scale.set(s, s * 0.7, s * 0.7); }); });
      rocks(0, -8, 14, wide * 0.5); rail(-14, 6, 14, 6);
    }
    forest(60, 260, 520, '#2b5d24'); birds(6, 50, 22);
  } else if (t === 'dam') {
    claim(0, -20, 90); const arch = id === 'sp-idukkidam'; const L2 = arch ? 200 : 300, H = arch ? 40 : 26;
    if (arch) { for (let k = -10; k <= 10; k++) { const a = k / 10 * 0.6; box('#b9b4aa', Math.sin(a) * 160, -70 + (1 - Math.cos(a)) * 160, 17, H, 8, 0, -a); } }
    else { box('#bdb8ad', 0, -50, L2, H, 12); for (let k = -L2 / 2 + 20; k < L2 / 2 - 10; k += 18) { box('#6f6a62', k, -43.8, 9, 7, 0.6, H - 9, 0, false); } box('#d6d0c4', 0, -50, L2, 1.2, 13, H, 0, false); }
    const fl = ['#e63946', '#ffb703', '#ff70a6', '#ffffff', '#8338ec', '#fb5607'];
    for (let i = -4; i <= 4; i++) for (let j = 0; j < 4; j++) if (Math.abs(i) > 0 || j > 1) box(fl[(i + j + 8) % fl.length], i * 12, -10 + j * 10, 7, 0.5, 5, 0, 0, false);
    cyl('#d6d0c4', 0, 0, 5, 0.8, 0, false); const jet = put(CONE, mat('#dff3ff', { transparent: true, opacity: 0.7 }), 0, 3, 0, 0.5, 5, 0.5); ups.push((dt, tt) => { jet.scale.y = 5 + Math.sin(tt * 3) * 1.2; jet.position.y = jet.scale.y / 2 + 0.8; });
    for (let k = -3; k <= 3; k++) tree(k * 22, 28, 0.9); forest(150, 320, 260);
  } else if (t === 'wild') {
    forest(40, 280, 700, '#28561f'); claim(0, 0, 30);
    // watch tower
    for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) box(WOOD, 18 + x, -10 + z, 0.4, 9, 0.4, 0, 0, true); box(WOOD, 18, -10, 6, 0.4, 6, 9, 0, false); roof4('#7a5a2a', 18, -10, 7, 7, 2.4, 11.4);
    const herd = []; if (!['sp-kumarakom', 'sp-thattekad', 'sp-kadalundi', 'sp-silentvalley'].includes(id)) for (let k = 0; k < 3; k++) { const e = elephant(-20 + k * 9, -50 + R() * 10); herd.push([e, R() * 6.28, 18 + k * 6]); }
    ups.push((dt, tt) => herd.forEach(([e, p, r]) => { const a = tt * 0.03 + p; e.position.set(Math.sin(a) * r - 10, 0, Math.cos(a) * r - 60); e.rotation.y = a + Math.PI / 2; }));
    birds(['sp-kumarakom', 'sp-thattekad', 'sp-kadalundi'].includes(id) ? 26 : 8, 70, 18); board(-10, 30);
  } else if (t === 'hill' || t === 'view') {
    claim(0, 0, 22); box('#7a6a55', 0, -10, 14, 0.8, 10, 0, 0, false); rail(-7, -15, 7, -15); rail(-7, -15, -7, -5); rail(7, -15, 7, -5);
    cyl('#444', 2, -12, 0.08, 1.4, 0.8, false); put(CYL, '#222', 2, 2.3, -12, 0.12, 0.8, 0.12).rotation.x = 1.2; // telescope
    box(WOOD, -3, -8, 3, 0.5, 0.8, 0.8, 0, false); rocks(0, -40, t === 'view' ? 18 : 8, 30); if (t === 'view') { const big = put(ICO, ROCK, 0, 6, -55, 18, 16, 14); big.rotation.y = 0.5; const [wx, wz] = toW(0, -55); W.addCollider(wx, wz, 15, 12, 0, 20); }
    if (['sp-anamudi', 'sp-agasthya', 'sp-chembra', 'sp-paithalmala'].includes(id)) { const pk = put(new THREE.ConeGeometry(1, 1, 9), '#4f6f3a', 0, 60, -260, 120, 120, 120); }
    const mists = []; for (let k = 0; k < 10; k++) { const m = put(SPH, mat('#ffffff', { transparent: true, opacity: 0.18, depthWrite: false }), (R() - 0.5) * 300, 12 + R() * 20, -80 - R() * 200, 30, 8, 18); mists.push([m, R() * 6]); }
    ups.push((dt, tt) => mists.forEach(([m, p]) => { m.position.x += Math.sin(tt * 0.05 + p) * dt * 2; }));
    if (!town.tea) forest(80, 260, 260, '#3a6a2e');
  } else if (t === 'cave') {
    claim(0, -30, 40); for (let k = 0; k < 9; k++) { const m = put(ICO, k % 2 ? '#5d5852' : '#6e6862', (R() - 0.5) * 60, 8 + R() * 10, -50 - R() * 20, 14 + R() * 10, 12 + R() * 10, 12 + R() * 8); m.rotation.set(R(), R() * 3, R()); }
    { const [wx, wz] = toW(0, -55); W.addCollider(wx, wz, 32, 16, -rot, 30); }
    box('#111', 0, -36, 5, 6, 0.4, 0, 0, false); for (let k = 0; k < 10; k++) box(LAT, 0, -2 - k * 3.4, 3, 0.25, 1.6, k * 0.02, 0, false); forest(70, 220, 240);
  } else if (t === 'park') {
    claim(0, -10, 40); tank(0, -12, 40); for (let k = -3; k <= 3; k++) { tree(k * 9, 14, 0.8); box(WOOD, k * 9 + 4, 11, 2.4, 0.5, 0.7, 0.5, 0, false); }
    for (let k = -2; k <= 2; k++) { cyl('#333', k * 14, 20, 0.1, 4, 0, false); put(SPH, mat('#fff4c2', { emissive: '#ffcc66' }), k * 14, 4.2, 20, 0.35, 0.35, 0.35); }
  }
  // by the water
  if (t === 'beach') {
    claim(0, 0, 20);
    if (id === 'sp-kovalam') { rocks(36, -60, 12, 10, '#4d4844'); lighthouse(36, -60, 28); }
    if (id === 'sp-chinesenets' || id === 'sp-beypore') for (let k = 0; k < 4; k++) { const x = -30 + k * 20, z = -78; const f = new THREE.Group(); const p1 = new THREE.Mesh(CYL, mat(WOOD)); p1.scale.set(0.2, 14, 0.2); p1.position.set(0, 7, 0); p1.rotation.x = -0.6; const p2 = p1.clone(); p2.rotation.set(-0.6, 0, 0.5); const p3 = p1.clone(); p3.rotation.set(-0.6, 0, -0.5);
      const net = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), mat('#3a3a3a', { transparent: true, opacity: 0.35, side: THREE.DoubleSide })); net.position.set(0, 6, -9); net.rotation.x = -1.2; f.add(p1, p2, p3, net); f.position.set(x, 0, z); g.add(f); }
    if (id === 'sp-varkalacliff') for (let k = -60; k <= 60; k += 10) box('#b5532a', k, -30 - R() * 4, 10, 6 + R() * 5, 8);
    const um = ['#e63946', '#1d3557', '#ffb703', '#2a9d8f']; for (let k = 0; k < 6; k++) { const x = -40 + k * 16, z = -60 + R() * 10; cyl('#ddd', x, z, 0.06, 2.4, 0, false); cone(um[k % 4], x, z, 1.8, 0.8, 2.3); }
    for (let k = 0; k < 10; k++) palm(-60 + k * 13 + R() * 4, -10 + R() * 18, 8 + R() * 4);
    cyl('#f7f1e1', 30, -20, 0.8, 4, 0, true); box('#c62828', 30, -20, 2.4, 1.2, 2.4, 4, 0, false); // lifeguard post
  }
  if (t === 'island' || id === 'sp-kuruva') {
    const isl = put(new THREE.CylinderGeometry(1, 1.05, 1, 24), '#5f8f3a', 0, 0.3, -110, 70, 0.8, 70); for (let k = 0; k < 16; k++) { const a = R() * 6.283, d = R() * 58; palm(Math.sin(a) * d, -110 + Math.cos(a) * d, 8 + R() * 4); }
  }
  if (id === 'sp-veli') for (let k = 0; k < 18; k++) box('#e0a030', -30 + k * 3.4, -70, 3, 0.25, 3, 0.1, 0, false);
  if (id === 'sp-thekkady' || id === 'sp-gavi') { const b = new THREE.Group(); const hull = new THREE.Mesh(BOX, mat('#f2f2f2')); hull.scale.set(4, 1.4, 14); hull.position.y = 0.7; const cab = new THREE.Mesh(BOX, mat('#2a9d8f')); cab.scale.set(3.6, 2, 9); cab.position.y = 2.3; b.add(hull, cab); b.position.set(0, 0, -160); g.add(b); ups.push((dt, tt) => { b.position.x = Math.sin(tt * 0.04) * 120; b.rotation.y = Math.cos(tt * 0.04) > 0 ? Math.PI / 2 : -Math.PI / 2; }); }
  return { update: (dt, tt) => ups.forEach(f => f(dt, tt)) };
}

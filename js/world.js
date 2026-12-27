// Builds a town's 3D world from its data in towns.js.
import * as THREE from 'three';
import { lam, phong, G, grassTex, tileTex, forestTex, paverTex, concreteTex, skyMaterial, waterMaterial, foliageTex, FOL } from './gfx.js';
import { buildCountryside } from './countryside.js';
import { qVehicle } from './character.js';
import { buildSpot } from './spots.js';
import { TEAMS as SEVENS_TEAMS } from './sevens.js';

const FONT = '"Anek Malayalam", "Noto Sans Malayalam", sans-serif';

// ---------- small helpers ----------
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const col = c => new THREE.Color(c);
const lerp = (a, b, t) => a + (b - a) * t;

export function boardTexture(en, ml, bg, fg, opts = {}) {
  const W = opts.w || 1024, H = opts.h || 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // subtle panel shading and frame, like a real flex board
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(1, 'rgba(0,0,0,.14)');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = H * 0.03; g.strokeRect(0, 0, W, H);
  if (opts.style === 'band') { g.fillStyle = opts.band || fg; g.fillRect(0, H * 0.9, W, H * 0.1); g.fillRect(0, 0, W, H * 0.05); }
  if (opts.style === 'frame') { g.strokeStyle = opts.band || fg; g.lineWidth = H * 0.045; g.strokeRect(H * 0.07, H * 0.07, W - H * 0.14, H - H * 0.14); }
  if (opts.style === 'split') { g.fillStyle = opts.band || fg; g.fillRect(0, 0, H * 0.32, H); g.fillRect(W - H * 0.32, 0, H * 0.32, H); }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const fit = (text, weight, size, maxW) => { let s = size; do { g.font = `${weight} ${s}px ${FONT}`; s -= 2; } while (g.measureText(text).width > maxW && s > 10); };
  if (opts.wordmark) {
    fit(en, 700, H * 0.5, W * 0.86); g.fillText(en, W / 2, H * 0.40);
    if (ml) { fit(ml, 500, H * 0.2, W * 0.86); g.globalAlpha = .85; g.fillText(ml, W / 2, H * 0.78); g.globalAlpha = 1; }
  } else if (en && ml) {
    fit(en, 800, H * 0.44, W * 0.9); g.fillText(en, W / 2, H * 0.36);
    fit(ml, 600, H * 0.3, W * 0.9); g.fillText(ml, W / 2, H * 0.76);
  } else {
    fit(ml || en, 700, H * 0.6, W * 0.9); g.fillText(ml || en, W / 2, H * 0.54);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// Polyline helpers (game units)
function segInfo(pts) {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz);
    segs.push({ ax, az, bx, bz, dx: dx / L, dz: dz / L, L });
  }
  return segs;
}
function distSeg(x, z, s) {
  const px = x - s.ax, pz = z - s.az; let t = px * s.dx + pz * s.dz; t = Math.max(0, Math.min(s.L, t));
  const cx = s.ax + s.dx * t, cz = s.az + s.dz * t; return { d: Math.hypot(x - cx, z - cz), cx, cz, t };
}

function ribbon(pts, width, y, color, opts = {}) {
  // triangle strip with mitred joins
  const pos = [], uv = [], idx = []; let acc = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]; const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
    let nx = -dz, nz = dx; let m = 1;
    if (i > 0 && i < pts.length - 1) {
      const d1x = p[0] - a[0], d1z = p[1] - a[1], l1 = Math.hypot(d1x, d1z) || 1;
      const nx1 = -d1z / l1, nz1 = d1x / l1; m = 1 / Math.max(0.5, nx * nx1 + nz * nz1);
    }
    if (i > 0) acc += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    const hw = width / 2 * m;
    pos.push(p[0] + nx * hw, y, p[1] + nz * hw, p[0] - nx * hw, y, p[1] - nz * hw);
    uv.push(0, acc / (opts.uvLen || width), 1, acc / (opts.uvLen || width));
    if (i < pts.length - 1) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const m = opts.material || lam({ color });
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; return mesh;
}

// average the normals of triangles that share a corner, so a hill reads as one smooth slope
function smoothNormals(g) {
  const p = g.attributes.position, n = g.attributes.normal, acc = new Map(); const key = i => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
  for (let i = 0; i < p.count; i++) { const k = key(i); const a = acc.get(k) || [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); acc.set(k, a); }
  for (let i = 0; i < p.count; i++) { const a = acc.get(key(i)); const l = Math.hypot(a[0], a[1], a[2]) || 1; n.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); }
  n.needsUpdate = true;
}

function roadTexture(main) {
  // painted-style road: clean smooth tarmac with a soft sheen where the wheels run, crisp kerb lines and lane paint
  const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 256, 0); bg.addColorStop(0, '#666970'); bg.addColorStop(0.5, '#72757b'); bg.addColorStop(1, '#666970'); g.fillStyle = bg; g.fillRect(0, 0, 256, 512);
  for (const x of main ? [50, 92, 164, 206] : [72, 184]) { const gr = g.createLinearGradient(x - 16, 0, x + 16, 0); gr.addColorStop(0, 'rgba(30,32,38,0)'); gr.addColorStop(0.5, 'rgba(30,32,38,0.18)'); gr.addColorStop(1, 'rgba(30,32,38,0)'); g.fillStyle = gr; g.fillRect(x - 16, 0, 32, 512); }
  g.fillStyle = '#f4f1e8'; g.fillRect(6, 0, 6, 512); g.fillRect(244, 0, 6, 512);
  if (main) { g.fillStyle = '#f6c431'; g.fillRect(124, 0, 8, 250); } else { g.fillStyle = '#ecebe4'; g.fillRect(125, 0, 6, 190); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// merge simple geometries with per-part vertex colours (for instanced trees, etc.)
function mergeColored(parts) {
  const pos = [], nor = [], colr = [], uvs = [], idx = []; let off = 0;
  for (const [geo, color, mat4, rect] of parts) { // rect: the part's place in the foliage atlas (u0, v0, u1, v1)
    const g = geo.index ? geo.toNonIndexed() : geo; if (mat4) g.applyMatrix4(mat4);
    const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv; const c = col(color); const r = rect || [0.875, 0.75, 0.875, 0.75];
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); colr.push(c.r, c.g, c.b); const u = uv ? uv.getX(i) : 0.5, v = uv ? uv.getY(i) : 0.5; uvs.push(r[0] + u * (r[2] - r[0]), r[1] + v * (r[3] - r[1])); idx.push(off + i); }
    off += p.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx); return g;
}
const M4 = () => new THREE.Matrix4();

function palmGeometry() {
  // a tall coconut palm: ringed trunk that leans and curves, two layers of long drooping fronds, a bunch of coconuts
  const parts = []; const segs = 8; let x = 0, y = 0; const lean = 0.6;
  for (let i = 0; i < segs; i++) {
    const h = 1.25; const g = new THREE.CylinderGeometry(0.16 - i * 0.008, 0.2 - i * 0.008, h, 7, 1, true);
    const m = M4().makeRotationZ(-lean * (i / segs) * 0.5).setPosition(x, y + h / 2, 0); const b = FOL.bark, v0 = b[1] + (i % 4) * 0.22;
    parts.push([g, i % 2 ? '#a8957c' : '#b5a18a', m, [b[0], v0, b[2], v0 + 0.2]]); x += Math.sin(lean * (i / segs) * 0.5) * h; y += h * 0.98;
  }
  for (let ring = 0; ring < 2; ring++) for (let k = 0; k < 9; k++) {
    const a = (k / 9 + ring * 0.055) * Math.PI * 2; const len = ring ? 3.4 : 4.4; const g = new THREE.PlaneGeometry(1.9, len, 2, 4);
    // the frond droops along its length and its leaflets fold down into a shallow V either side of the midrib
    const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const yy = pa.getY(i) + len / 2; const xx = pa.getX(i); pa.setY(i, yy); pa.setZ(i, -(ring ? 0.1 : 0.16) * yy * yy - Math.abs(xx) * 0.32); }
    g.computeVertexNormals();
    const m = M4().makeRotationY(a + (k % 3 - 1) * 0.08).multiply(M4().makeRotationX((ring ? -0.5 : -1.0) + (k % 2) * 0.12)).setPosition(x, y, 0);
    parts.push([g, ring ? '#dcebc4' : (k % 2 ? '#bcd2a0' : '#c9dcae'), m, FOL.frond]);
  }
  for (let k = 0; k < 5; k++) { const a = k * 1.25; parts.push([new THREE.IcosahedronGeometry(0.2, 0), k % 2 ? '#8fb33a' : '#a3b844', M4().setPosition(x + Math.cos(a) * 0.25, y - 0.35, Math.sin(a) * 0.25), [0.875, 0.75, 0.875, 0.75]]); }
  return mergeColored(parts);
}
// a leafy canopy: a dark solid core with cut-out leaf cards around it, each card lit as if it were part of a round crown
function canopy(parts, cx, cy, cz, r, n, R, tint) {
  parts.push([new THREE.IcosahedronGeometry(r * 0.78, 1), '#5d7a44', M4().setPosition(cx, cy, cz), [0.875, 0.75, 0.875, 0.75]]);
  for (let i = 0; i < n; i++) {
    const u = R() * 2 - 1, th = R() * 6.283, sq = Math.sqrt(1 - u * u); const d = new THREE.Vector3(sq * Math.cos(th), u * 0.85 + 0.1, sq * Math.sin(th)).normalize();
    const sz = r * (1.05 + R() * 0.5); const g = new THREE.PlaneGeometry(sz, sz);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d); const m = M4().compose(new THREE.Vector3(cx + d.x * r * 0.78, cy + d.y * r * 0.78, cz + d.z * r * 0.78), q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), R() * 6.28)), new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(m); const p = g.attributes.position, nn = g.attributes.normal; for (let k = 0; k < p.count; k++) { const v = new THREE.Vector3(p.getX(k) - cx, p.getY(k) - cy, p.getZ(k) - cz).normalize(); nn.setXYZ(k, v.x, v.y, v.z); }
    parts.push([g, tint[i % tint.length], null, FOL.leaves]);
  }
}
function treeGeometry() {
  const parts = []; let s = 99; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  parts.push([new THREE.CylinderGeometry(0.22, 0.38, 3.4, 7), '#6e5640', M4().setPosition(0, 1.7, 0), FOL.bark]);
  parts.push([new THREE.CylinderGeometry(0.1, 0.16, 1.8, 5), '#6e5640', M4().makeRotationZ(0.7).setPosition(0.6, 3.6, 0), FOL.bark]);
  const lo = G.q === 'low', tint = ['#ffffff', '#e4f0d4', '#f2f7e6', '#d4e4c0'];
  canopy(parts, 0, 4.6, 0, 2.3, lo ? 10 : 18, R, tint);
  canopy(parts, 1.3, 5.3, 0.6, 1.7, lo ? 6 : 12, R, tint);
  canopy(parts, -1.2, 5.0, -0.5, 1.6, lo ? 6 : 11, R, tint);
  if (!lo) canopy(parts, 0.2, 6.3, -0.7, 1.4, 9, R, tint);
  return mergeColored(parts);
}
function bananaGeometry() {
  const parts = [[new THREE.CylinderGeometry(0.16, 0.2, 2.2, 6), '#b6c27a', M4().setPosition(0, 1.1, 0), FOL.bark]];
  for (let k = 0; k < 7; k++) { const g = new THREE.PlaneGeometry(1.0, 2.5, 1, 4); const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const yy = pa.getY(i) + 1.25; pa.setZ(i, -0.12 * yy * yy); } g.computeVertexNormals(); g.translate(0, 1.25, 0); const m = M4().makeRotationY(k * 0.9).multiply(M4().makeRotationX(-0.55 - (k % 3) * 0.15)).setPosition(0, 2.3, 0); g.applyMatrix4(m); parts.push([g, k % 2 ? '#ffffff' : '#e2eed0', null, FOL.banana]); }
  return mergeColored(parts);
}

// the inside of a glass showroom, seen through the front: tube lights, mullions and rows of goods (fridges, TVs, washing machines)
let _show = null;
function showroomTex() {
  if (_show) return _show;
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, 256); bg.addColorStop(0, '#d8d2c4'); bg.addColorStop(0.55, '#a59f92'); bg.addColorStop(1, '#5e5a52'); g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 4; i++) { g.fillStyle = '#fffdf2'; g.fillRect(30 + i * 125, 14, 80, 6); }
  let s = 5; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let x = 10; x < 500; x += 34 + R() * 10) { const k = R(); if (k < 0.4) { g.fillStyle = '#f2f2ee'; g.fillRect(x, 120, 28, 110); g.fillStyle = '#c9c9c4'; g.fillRect(x, 165, 28, 2); g.fillRect(x + 23, 130, 2, 28); }
    else if (k < 0.7) { g.fillStyle = '#e9e9e4'; g.fillRect(x, 170, 30, 60); g.fillStyle = '#444'; g.beginPath(); g.arc(x + 15, 200, 10, 0, 7); g.fill(); g.fillStyle = '#7fb3d5'; g.beginPath(); g.arc(x + 15, 200, 7, 0, 7); g.fill(); }
    else { g.fillStyle = '#1b1d22'; g.fillRect(x, 95, 34, 22); g.fillStyle = R() < 0.5 ? '#3a7bd5' : '#e0663a'; g.fillRect(x + 2, 97, 30, 18); g.fillStyle = '#6b5a45'; g.fillRect(x - 2, 140, 38, 90); } }
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 232, 512, 24);
  g.fillStyle = '#c9cdd2'; for (let x = 0; x <= 512; x += 128) g.fillRect(x - 3, 0, 6, 256); g.fillRect(0, 0, 512, 6); g.fillRect(0, 250, 512, 6);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return (_show = t);
}

// ---------- the world ----------
// a flat sign readable from both sides (the back is a mirrored copy, so text never reads backwards)
function twoSidedBoard(w, h, tex, nightMats) {
  const g = new THREE.Group(); const mat = new THREE.MeshBasicMaterial({ map: tex });
  const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, h + 0.2, 0.12), lam({ color: '#2b2f36' })); g.add(back);
  for (const k of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.z = k * 0.07; if (k < 0) m.rotation.y = Math.PI; g.add(m); }
  nightMats.push([mat, null, null, true]); return g;
}

export async function buildWorld(scene, town, quality) {
  const S = town.scale; const R = rng(1234); const R2 = rng(4321);
  const W = { shops: [], colliders: [], grid: new Map(), roads: [], rivers: [], places: [], boards: [], lights: [], nightMats: [], uNight: { value: 0 }, uWet: { value: 0 }, bounds: null, labels: [] };
  const sc = p => [p[0] * S, p[1] * S];
  const CELL = 24;
  function addCollider(x, z, hw, hd, rot, h = 6) {
    const c = { x, z, hw, hd, cos: Math.cos(rot), sin: Math.sin(rot), r: Math.hypot(hw, hd), h };
    W.colliders.push(c);
    const x0 = Math.floor((x - c.r) / CELL), x1 = Math.floor((x + c.r) / CELL), z0 = Math.floor((z - c.r) / CELL), z1 = Math.floor((z + c.r) / CELL);
    for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) { const k = i + ',' + j; if (!W.grid.has(k)) W.grid.set(k, []); W.grid.get(k).push(c); }
    return c;
  }
  W.nearColliders = (x, z) => W.grid.get(Math.floor(x / CELL) + ',' + Math.floor(z / CELL)) || [];
  W.addCollider = addCollider;
  W.removeColliders = list => { const set = new Set(list); W.colliders = W.colliders.filter(c => !set.has(c)); for (const [k, a] of W.grid) { const b = a.filter(c => !set.has(c)); if (b.length) W.grid.set(k, b); else W.grid.delete(k); } };

  // ---- roads ----
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  for (const r of town.roads) {
    const pts = r.pts.map(sc); const w = r.w * 0.8;
    pts.forEach(([x, z]) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); });
    W.roads.push({ ...r, gpts: pts, hw: w / 2, segs: segInfo(pts) });
  }
  W.bounds = { minX: minX - 60, maxX: maxX + 60, minZ: minZ - 60, maxZ: maxZ + 60 };
  W.roadDist = (x, z, skip) => {
    let best = { d: 1e9 };
    for (const r of W.roads) { if (r === skip) continue; for (const s of r.segs) { const q = distSeg(x, z, s); const d = q.d - r.hw; if (d < best.d) best = { d, road: r, seg: s, cx: q.cx, cz: q.cz }; } }
    return best;
  };
  // junctions: where one road meets another. The corner between them is drivable too, so turning in
  // doesn't scrape an invisible edge (real junctions have rounded, wider corners)
  W.junctions = [];
  for (const r of W.roads) for (const [x, z] of r.gpts) {
    const o = W.roadDist(x, z, r); if (!o.road || o.d > 1.5) continue;
    if (W.junctions.some(j => Math.hypot(j.x - x, j.z - z) < 4)) continue;
    W.junctions.push({ x, z, r: Math.max(r.hw, o.road.hw) + (r.lane || o.road.lane ? 2.5 : 4.5) });
  }
  W.junctionFill = (x, z) => { let f = 0; for (const j of W.junctions) { const d = Math.hypot(j.x - x, j.z - z); if (d < j.r) f = Math.max(f, Math.min(2, (j.r - d) * 0.45)); } return f; };
  for (const r of town.rivers) { const pts = r.pts.map(sc); W.rivers.push({ ...r, gpts: pts, hw: r.w * S / 2, segs: segInfo(pts) }); }
  W.riverDist = (x, z) => { let b = 1e9; for (const r of W.rivers) for (const sg of r.segs) b = Math.min(b, distSeg(x, z, sg).d - r.hw); return b; };
  W.inRiver = (x, z, m = 0) => { for (const r of W.rivers) for (const s of r.segs) if (distSeg(x, z, s).d < r.hw + m) return true; return false; };

  // ground
  const gw = maxX - minX + 1400, gd = maxZ - minZ + 1400; const gg = new THREE.PlaneGeometry(gw, gd, Math.ceil(gw / 30), Math.ceil(gd / 30)); gg.rotateX(-Math.PI / 2);
  const gc = []; const pa = gg.attributes.position; const warm = (c) => c.lerp(col('#74c043'), 0.42).offsetHSL(0, 0.12, 0.03); // lush, sunny, painted greens, the bright green of Kerala after the rains
  const c1 = warm(col(town.palette.grass)), c2 = warm(col(town.palette.grass2)), c3 = col('#a8935a');
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i); const n = (Math.sin(x * 0.03) + Math.sin(z * 0.025 + 1.3) + Math.sin((x + z) * 0.011)) / 3; const c = c1.clone().lerp(c2, 0.5 + n * 0.5); if (Math.abs(n) > 0.85) c.lerp(c3, 0.16); gc.push(c.r, c.g, c.b); }
  gg.setAttribute('color', new THREE.Float32BufferAttribute(gc, 3));
  const gtex = grassTex().clone(); gtex.repeat.set(gw / 9, gd / 9); gtex.needsUpdate = true;
  const ground = new THREE.Mesh(gg, lam({ vertexColors: true, map: gtex, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc })); ground.receiveShadow = true; ground.position.set((minX + maxX) / 2, 0, (minZ + maxZ) / 2); scene.add(ground);

  // rivers: banks + water
  const waterMat = waterMaterial(town.palette.water);
  W.waterMat = waterMat;
  for (const r of W.rivers) {
    if (r.sea) { scene.add(ribbon(r.gpts, r.hw * 2 + 120, 0.015, '#e2cf9e')); scene.add(ribbon(r.gpts, r.hw * 2 + 30, 0.025, '#cdb98a')); }
    else scene.add(ribbon(r.gpts, r.hw * 2 + (r.lake ? 14 : 8), 0.02, r.lake ? '#7a6a44' : '#8a6a3f'));
    const wm = ribbon(r.gpts, r.hw * 2, 0.04, null, { material: waterMat }); scene.add(wm);
  }

  // road surfaces
  const mainTex = roadTexture(true), sideTex = roadTexture(false);
  const roadMatMain = lam({ map: mainTex, roughness: 0.9, metalness: 0 });
  const roadMatSide = lam({ map: sideTex, roughness: 0.92, metalness: 0 });
  W.roadMats = [roadMatMain, roadMatSide];
  const laneMat = lam({ color: '#8f8a80', roughness: 0.95, metalness: 0 }); W.roadMats.push(laneMat);
  const pmats = new Map(); const paverMat = w => { const k = Math.round(w); if (!pmats.has(k)) { const t = paverTex().clone(); t.repeat.set(k / 2.2, k / 2.2); t.needsUpdate = true; pmats.set(k, lam({ map: t, color: '#e4ddd0', roughness: 0.95 })); } return pmats.get(k); };
  for (const r of W.roads) {
    if (r.lane) { // a narrow concrete lane with red laterite earth on both sides
      scene.add(ribbon(r.gpts, r.hw * 2 + 2.4, 0.045, '#a95b3b'));
      scene.add(ribbon(r.gpts, r.hw * 2, 0.07, null, { material: laneMat })); continue;
    }
    scene.add(ribbon(r.gpts, r.hw * 2 + 5, 0.05, null, { material: paverMat(r.hw * 2 + 5) })); // footpath / shoulder
    const m = ribbon(r.gpts, r.hw * 2, r.main ? 0.09 : 0.08, null, { material: r.main ? roadMatMain : roadMatSide, uvLen: r.hw * 4 });
    scene.add(m);
  }
  // bridges where roads cross rivers
  const railMat = lam({ color: '#d9d4c7' });
  for (const r of W.roads) for (const s of r.segs) for (const rv of W.rivers) {
    for (let t = 0; t < s.L; t += 1.5) {
      const x = s.ax + s.dx * t, z = s.az + s.dz * t;
      let inR = false; for (const q of rv.segs) if (distSeg(x, z, q).d < rv.hw + 2) inR = true;
      if (inR) for (const side of [-1, 1]) {
        const nx = -s.dz * side * (r.hw + 0.6), nz = s.dx * side * (r.hw + 0.6);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.1, 1.6), railMat); post.position.set(x + nx, 0.6, z + nz); post.rotation.y = Math.atan2(s.dx, s.dz); scene.add(post);
        addCollider(x + nx, z + nz, 0.25, 0.9, -Math.atan2(s.dx, s.dz), 1);
      }
    }
  }

  // ---- materials for buildings ----
  const bodyMat = lam({ vertexColors: false });
  bodyMat.onBeforeCompile = sh => {
    sh.uniforms.uNight = W.uNight;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vLoc; varying vec3 vLN; varying vec3 vSz;')
      .replace('#include <project_vertex>', `#include <project_vertex>
#ifdef USE_INSTANCING
 vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vWP = (modelMatrix * instanceMatrix * vec4(transformed,1.0)).xyz;
#else
 vec3 isc = vec3(1.0); vWP = (modelMatrix * vec4(transformed,1.0)).xyz;
#endif
 vLoc = transformed * isc; vLN = objectNormal; vSz = isc;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWP; varying vec3 vLoc; varying vec3 vLN; varying vec3 vSz; uniform float uNight;
float h21(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float inR(vec2 p, vec4 r){ return step(r.x,p.x)*step(p.x,r.y)*step(r.z,p.y)*step(p.y,r.w); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float vert = 1.0 - step(0.5, abs(vLN.y));
        float sideX = step(0.5, abs(vLN.x));
        float along = mix(vLoc.x, vLoc.z, sideX); float faceW = mix(vSz.x, vSz.z, sideX);
        float yy = vLoc.y; float Hh = vSz.y;
        float fl = floor(yy / 3.4); float fy = fract(yy / 3.4);
        float nW = max(1.0, floor(faceW / 2.8)); float u = (along + faceW * 0.5) / (faceW / nW); float fx = fract(u); float ci = floor(u);
        float inside = vert * step(0.5, fl) * step(yy, Hh - 0.7) * step(0.3, faceW);
        vec2 q = vec2(fx, fy);
        // tall windows with a round arch on top, like the old Kerala shop rows
        float arc = step(length(vec2((fx - 0.5) * 1.0, (fy - 0.62) * 1.35)), 0.26);
        float win = inside * max(inR(q, vec4(0.24, 0.76, 0.3, 0.62)), arc * step(0.62, fy));
        float arcF = step(length(vec2((fx - 0.5) * 1.0, (fy - 0.62) * 1.35)), 0.31);
        float frame = inside * max(inR(q, vec4(0.2, 0.8, 0.26, 0.62)), arcF * step(0.62, fy)) * (1.0 - win);
        float shut = inside * (inR(q, vec4(0.07, 0.2, 0.3, 0.62)) + inR(q, vec4(0.8, 0.93, 0.3, 0.62)));
        float sill = inside * inR(q, vec4(0.15, 0.85, 0.25, 0.29));
        float hh = h21(vec2(ci, fl) + floor(vWP.xz * 0.02));
        float lit = uNight * step(0.5, hh);
        // glass: dark with a sky glint at the top, some with curtains
        vec3 glass = mix(vec3(0.10,0.14,0.18), vec3(0.42,0.52,0.6), smoothstep(0.45, 0.74, fy) * 0.7);
        glass = mix(glass, vec3(0.55 + 0.3*h21(vec2(ci+3.0, fl)), 0.35 + 0.3*h21(vec2(fl, ci)), 0.3), step(0.72, hh) * step(fy, 0.6) * 0.8);
        vec3 wc = mix(glass, vec3(1.0,0.8,0.45), lit);
        // plaster: blotchy, with monsoon streaks running down under each window and a darker line at each floor slab
        float pn = vn(vWP.xz * 0.9 + vWP.y * 0.7) * 0.6 + vn(vWP.xz * 4.0 + vWP.y * 3.0) * 0.4;
        diffuseColor.rgb *= mix(0.95, 1.02, pn);
        float streak = inside * step(0.26, fx) * step(fx, 0.74) * step(fy, 0.25) * (1.0 - fy / 0.25) * (0.4 + 0.6 * vn(vec2(fx * 18.0 + ci * 7.0, fl)));
        diffuseColor.rgb *= 1.0 - 0.08 * streak;
        diffuseColor.rgb *= 1.0 - 0.12 * vert * step(0.5, fl) * (1.0 - smoothstep(0.0, 0.06, fy));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93,0.92,0.88), frame * 0.95);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72,0.7,0.66), sill * (1.0 - win) * 0.9);
        diffuseColor.rgb = mix(diffuseColor.rgb, wc, win * 0.95);
        float sh2 = h21(floor(vWP.xz * 0.05) + 7.0);
        vec3 shC = sh2 < 0.33 ? vec3(0.25,0.42,0.32) : (sh2 < 0.66 ? vec3(0.24,0.36,0.52) : vec3(0.42,0.26,0.15));
        shC *= 0.85 + 0.15 * step(0.5, fract(fy * 22.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, shC, shut * 0.95);
        diffuseColor.rgb = mix(diffuseColor.rgb, shC * 1.25, frame * 0.35);
        // weathering near the ground, like monsoon splash, and stains on the terrace
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.9, vWP.y)) * mix(1.0, 0.92, step(0.5, vLN.y) * vn(vWP.xz * 0.6));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 0.12, win * (1.0 - lit));')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += wc * win * lit * 0.9;');
  };
  W.bodyMat = bodyMat;
  const plainMat = lam();
  const unit = new THREE.BoxGeometry(1, 1, 1); unit.translate(0, 0.5, 0);
  const bodies = [], slabs = [], shutters = [], fronts = [], roofs = [], tanks = [], mumty = [], leanTos = [], pillars = [];
  const SHOP_COLORS = ['#f3e3c3', '#f2c98a', '#e9b77a', '#f6dfa8', '#e8a98a', '#d9e3c4', '#bcd6d0', '#f4ede0', '#efd2b5', '#e3c07e', '#c9d8b6', '#f0c4a8', '#e7d7b8', '#d6c3a5', '#f7f1e3']; // warm limewash colours of old Kerala towns
  const HOUSE_COLORS = ['#f7efdc', '#f3e2bd', '#e9efd9', '#f6d9b3', '#dfe9d6', '#f2d6c6', '#e8e3cf', '#fbefe2', '#e5e9f0'];

  // occupancy so buildings don't overlap
  const occ = [];
  const overlaps = (x, z, r) => { for (const o of occ) if (Math.hypot(o[0] - x, o[1] - z) < o[2] + r) return true; return false; };

  const boardGroups = new Map(); // texture key -> {tex, list:[matrix]}
  function addBoard(key, texFn, x, y, z, rot, w, h) {
    if (!boardGroups.has(key)) boardGroups.set(key, { tex: texFn(), list: [] });
    const m = M4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rot, 0)), new THREE.Vector3(w, h, 1));
    boardGroups.get(key).list.push(m);
  }

  // A shop / building facing the road. (x,z) centre, rot = facing angle (front faces +z local rotated)
  function building(x, z, w, d, floors, rot, color, kind, board) {
    const H = floors * 3.4 + 0.4;
    bodies.push([x, z, w, d, H, rot, color]);
    const fwd = [Math.sin(rot), Math.cos(rot)];
    // roof parapet slab / sunshades
    slabs.push([x, z, w + 0.3, d + 0.3, 0.45, rot, H]);
    for (let f = 1; f < floors; f++) slabs.push([x + fwd[0] * (d / 2 + 0.35), z + fwd[1] * (d / 2 + 0.35), w, 0.8, 0.14, rot, f * 3.4 + 2.5]);
    // ground floor: open shop or shutter
    const fx = x + fwd[0] * (d / 2 + 0.02), fz = z + fwd[1] * (d / 2 + 0.02);
    if (kind === 'shop') {
      if (R() < 0.75) fronts.push([fx, fz, w * 0.86, 2.6, rot]); else shutters.push([fx, fz, w * 0.86, 2.6, rot]);
      const hv = Math.sin(x * 4.1 + z * 9.7) * 9731.17;
      if (hv - Math.floor(hv) < 0.6) { // an old-style verandah: a tiled lean-to on round white pillars
        leanTos.push([x + fwd[0] * (d / 2 + 0.95), z + fwd[1] * (d / 2 + 0.95), w + 0.3, rot]);
        const rt = [Math.cos(rot), -Math.sin(rot)], n = w > 6.5 ? 3 : 2;
        for (let i = 0; i < n; i++) { const o = n === 2 ? (i ? 1 : -1) * (w / 2 - 0.3) : (i - 1) * (w / 2 - 0.3); pillars.push([x + fwd[0] * (d / 2 + 1.7) + rt[0] * o, z + fwd[1] * (d / 2 + 1.7) + rt[1] * o]); }
      } else slabs.push([x + fwd[0] * (d / 2 + 0.7), z + fwd[1] * (d / 2 + 0.7), w, 1.4, 0.12, rot, 2.9]);
    }
    // older Kerala shop rows: many low shops still wear a Mangalore-tile roof with deep eaves
    const hx = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453, hf = hx - Math.floor(hx), tiled = kind === 'shop' && w > 3.5 && d > 3.5 && (floors <= 2 ? hf < 0.85 : floors === 3 && hf < 0.35);
    if (tiled) roofs.push([x, z, w * 1.22, d * 1.22, Math.min(w, d) * 0.36, rot, H - 0.35]);
    if (!tiled && kind !== 'house' && w > 4 && d > 4) { // flat terrace: black water tank, often a stair room
      const rt = [Math.cos(rot), -Math.sin(rot)], ox = (R2() - 0.5) * w * 0.5, oz = -(0.15 + R2() * 0.2) * d;
      if (R2() < 0.7) tanks.push([x + rt[0] * ox + fwd[0] * oz, z + rt[1] * ox + fwd[1] * oz, H + 0.45, R2() < 0.8 ? '#1e1f22' : '#2f6fb5']);
      if (R2() < 0.4) mumty.push([x - rt[0] * ox * 0.8 + fwd[0] * oz, z - rt[1] * ox * 0.8 + fwd[1] * oz, 2.4, 2.6, 2.4, rot, H + 0.45]);
    }
    if (kind === 'house') {
      roofs.push([x, z, w * 1.25, d * 1.25, Math.min(w, d) * 0.42, rot, H - 0.4]);
      shutters.push([fx, fz, 1.2, 2.2, rot]);
      const hv = Math.sin(x * 3.3 + z * 7.1) * 6151.3;
      if (hv - Math.floor(hv) < 0.65 && w > 5) { // a front verandah (ummarappadi) under its own tiled slope, on two pillars
        const vw = Math.min(w * 0.7, 6), rt = [Math.cos(rot), -Math.sin(rot)];
        leanTos.push([x + fwd[0] * (d / 2 + 0.95), z + fwd[1] * (d / 2 + 0.95), vw, rot]);
        for (const sd of [-1, 1]) pillars.push([x + fwd[0] * (d / 2 + 1.7) + rt[0] * sd * (vw / 2 - 0.25), z + fwd[1] * (d / 2 + 1.7) + rt[1] * sd * (vw / 2 - 0.25)]);
      }
    }
    if (board) {
      const bw = Math.min(w * 0.95, board.w || w * 0.95), bh = board.h || Math.max(1.1, bw * 0.25);
      addBoard(board.key, board.tex, x + fwd[0] * (d / 2 + 0.75), board.y || 3.55 + bh / 2, z + fwd[1] * (d / 2 + 0.75), rot, bw, bh);
    }
    addCollider(x, z, w / 2, d / 2, -rot, H);
    occ.push([x, z, Math.max(w, d) / 2 + 0.5]);
    return H;
  }

  // ---- real places ----
  const facing = (x, z) => { const q = W.roadDist(x, z); const ang = Math.atan2(q.cx - x, q.cz - z); return { q, ang }; };
  const bigPlots = [];
  for (const p of town.places) {
    let [x, z] = sc(p.at); const [w, d] = p.size.map(v => v * (p.kind === 'bus' || p.kind === 'depot' ? S : 1));
    let { q, ang } = facing(x, z);
    // move so the front sits just off the road edge
    const want = d / 2 + 3.2;
    if (q.d < want || (q.d < 40 && p.kind !== 'bus' && p.kind !== 'depot')) { const nx = (x - q.cx), nz = (z - q.cz); const L = Math.hypot(nx, nz) || 1; const base = q.road.hw; x = q.cx + nx / L * (base + want); z = q.cz + nz / L * (base + want); ({ q, ang } = facing(x, z)); }
    const rot = ang; const texKey = 'place:' + p.id;
    const texFn = () => boardTexture(p.en, p.ml, p.bg, p.fg, { wordmark: p.kind === 'media' });
    W.places.push({ id: p.id, x, z, en: p.en, ml: p.ml, kind: p.kind });
    if (p.kind === 'bus' || p.kind === 'depot') {
      bigPlots.push({ p, x, z, w, d, rot, texKey, texFn });
      occ.push([x, z, Math.max(w, d) / 2]);
      continue;
    }
    if (p.kind === 'view') {
      addBoard(texKey, texFn, x, 2.6, z, rot, 5, 1.3);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2), plainMat); post.position.set(x, 1.1, z); scene.add(post);
      continue;
    }
    W.shops.push({ id: p.id, real: true, x: x + Math.sin(rot) * (d / 2 + 2), z: z + Math.cos(rot) * (d / 2 + 2), rot, ml: p.ml, en: p.en, kind: p.kind, bg: p.bg, fg: p.fg, door: [x + Math.sin(rot) * (d / 2), z + Math.cos(rot) * (d / 2)], w });
    const floors = Math.max(1, Math.round((p.h || 8) / 3.4));
    const color = p.kind === 'big' ? '#eef3f7' : p.kind === 'cinema' ? '#d9c7a3' : p.kind === 'school' ? '#f4e3b2' : p.kind === 'hotel' ? '#f1ece4' : p.kind === 'media' ? '#1d2a4d' : SHOP_COLORS[Math.floor(R() * SHOP_COLORS.length)];
    const H = building(x, z, w, d, floors, rot, color, p.kind === 'shop' || p.kind === 'media' ? 'shop' : 'civic', null);
    // the place's own board: big ones on the facade top, shops at first floor
    const fwd = [Math.sin(rot), Math.cos(rot)];
    const bw = Math.min(w * 0.92, 18), bh = bw * 0.25;
    const by = p.kind === 'shop' ? 3.6 + bh / 2 : Math.max(3.6 + bh / 2, H - bh / 2 - 0.4);
    addBoard(texKey, texFn, x + fwd[0] * (d / 2 + 0.3), by, z + fwd[1] * (d / 2 + 0.3), rot, bw, bh);
    if (p.kind === 'big' || p.kind === 'cinema') { // glass showroom front / poster panels
      // a showroom front you can see into: aluminium mullions, ceiling tube lights and goods on display; by day the glass
      // shows the shop faintly behind the sky's reflection, at night the inside glows
      const st = showroomTex(); const t2 = st.clone(); t2.repeat.set(Math.max(1, Math.round(w * 0.9 / 6)), 1); t2.needsUpdate = true;
      const gm = phong({ color: '#d4e4ee', map: t2, emissive: '#000000', emissiveMap: t2, shininess: 120 });
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, 3), gm);
      glass.position.set(x + fwd[0] * (d / 2 + 0.03), 1.6, z + fwd[1] * (d / 2 + 0.03)); glass.rotation.y = rot; scene.add(glass); W.nightMats.push([gm, '#1c2a34', '#c9b28a']);
    }
    if (p.kind === 'cinema') {
      for (let i = 0; i < 3; i++) {
        const pc = document.createElement('canvas'); pc.width = 128; pc.height = 192; const g = pc.getContext('2d');
        const hue = [12, 200, 280][i]; const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, `hsl(${hue},80%,45%)`); gr.addColorStop(1, `hsl(${hue + 40},70%,15%)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 192);
        g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(64, 80, 30, 0, 7); g.fill(); g.font = `700 22px ${FONT}`; g.textAlign = 'center'; g.fillText(['ഉടൻ', 'ഇന്ന്', 'ഹൗസ്ഫുൾ'][i], 64, 160);
        const t = new THREE.CanvasTexture(pc); t.colorSpace = THREE.SRGBColorSpace;
        const pm = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.6), new THREE.MeshBasicMaterial({ map: t }));
        const side = (i - 1) * 3.2; pm.position.set(x + fwd[0] * (d / 2 + 0.05) + Math.cos(rot) * side, 6.2, z + fwd[1] * (d / 2 + 0.05) - Math.sin(rot) * side); pm.rotation.y = rot; scene.add(pm);
      }
    }
    if (p.kind === 'school') { // compound ground in front
      const yard = new THREE.Mesh(new THREE.PlaneGeometry(w, 14), lam({ color: '#c49a6c' })); yard.rotation.x = -Math.PI / 2; yard.rotation.z = rot; yard.position.set(x - fwd[0] * (d / 2 + 8), 0.03, z - fwd[1] * (d / 2 + 8)); scene.add(yard);
    }
    if (p.id === 'align') { // a big roadside hoarding near the bus stand too
      W.alignAt = [x, z, rot];
    }
  }

  // ---- bus stand / depot plots ----
  const busTex = (route, livery) => boardTexture(route, '', livery[0], livery[1], { w: 512, h: 96 });
  W.busMeshes = [];
  for (const b of bigPlots) {
    const { p, x, z, w, d, rot } = b; const fwd = [Math.sin(rot), Math.cos(rot)], right = [Math.cos(rot), -Math.sin(rot)];
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lam({ color: p.kind === 'bus' ? '#efe8da' : '#c9c2b6', map: (() => { const t = (p.kind === 'bus' ? concreteTex() : paverTex()).clone(); t.repeat.set(w / (p.kind === 'bus' ? 8 : 3), d / (p.kind === 'bus' ? 8 : 3)); t.needsUpdate = true; return t; })() }));
    pad.rotation.x = -Math.PI / 2; pad.rotation.z = rot; pad.position.set(x, 0.07, z); pad.receiveShadow = true; scene.add(pad);
    // back building (shopping complex / office) with the main board
    const bx = x - fwd[0] * (d / 2 - 6), bz = z - fwd[1] * (d / 2 - 6);
    const H = building(bx, bz, w * 0.9, 10, p.kind === 'bus' ? 3 : 2, rot, p.kind === 'bus' ? '#e8e2d0' : '#f3e1b9', 'shop', null);
    addBoard(b.texKey, b.texFn, bx + fwd[0] * 5.3, H - 1.6, bz + fwd[1] * 5.3, rot, Math.min(w * 0.6, 26), Math.min(w * 0.6, 26) * 0.25);
    // a long shelter on pillars
    const sh = new THREE.Group();
    const roofM = lam({ color: p.kind === 'bus' ? '#2a6f97' : '#b3001b' });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w * 0.8, 0.3, 6), roofM); roof.position.y = 4.4; sh.add(roof);
    for (let i = -3; i <= 3; i++) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 4.4), plainMat); pl.position.set(i * w * 0.8 / 6.5, 2.2, 0); sh.add(pl); }
    const bench = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, 0.5, 0.8), lam({ color: '#555' })); bench.position.y = 0.25; bench.position.z = -1.8; sh.add(bench);
    sh.rotation.y = rot; sh.position.set(x - fwd[0] * (d / 2 - 17), 0, z - fwd[1] * (d / 2 - 17)); scene.add(sh);
    addCollider(sh.position.x, sh.position.z, w * 0.4, 0.4, -rot, 1);
    // parked buses
    const n = p.kind === 'bus' ? 4 : 5;
    for (let i = 0; i < n; i++) {
      const livery = p.kind === 'depot' ? ['#b3001b', '#ffe27a'] : [['#0077b6', '#ffffff'], ['#f72585', '#ffffff'], ['#2a9d8f', '#ffffff'], ['#ff8800', '#ffffff']][i % 4];
      const route = p.kind === 'depot' ? 'KSRTC' : (town.busRoutes || ['പാലക്കാട്', 'പെരിന്തൽമണ്ണ', 'അട്ടപ്പാടി', 'കോഴിക്കോട്'])[i % (town.busRoutes || [0,0,0,0]).length];
      const bus = makeBus(livery, route);
      const off = (i - (n - 1) / 2) * 7;
      bus.position.set(x + right[0] * off + fwd[0] * 2, 0, z + right[1] * off + fwd[1] * 2); bus.rotation.y = rot + Math.PI / 2 + Math.PI / 2; scene.add(bus);
      addCollider(bus.position.x, bus.position.z, 1.3, 5.6, -(bus.rotation.y), 3.4);
    }
  }

  // ---- the town's playground, the club with its carrom board and the ATM beside the bank ----
  // (game-own names; the football ground and the club open lobbies for matches)
  const inPaddy = (x, z, m = 0) => (W.paddy || []).some(([px, pz, pw, pd]) => Math.abs(x - px) < pw / 2 + m && Math.abs(z - pz) < pd / 2 + m);
  const rectFree = (x, z, w, d, rot, clear) => {
    const fw = [Math.sin(rot), Math.cos(rot)], rt = [Math.cos(rot), -Math.sin(rot)];
    for (let a = -0.5; a <= 0.5001; a += 0.125) for (let b = -0.5; b <= 0.5001; b += 0.125) {
      const px = x + rt[0] * a * w + fw[0] * b * d, pz = z + rt[1] * a * w + fw[1] * b * d;
      if (W.roadDist(px, pz).d < clear || W.inRiver(px, pz, 4) || inPaddy(px, pz, 2) || overlaps(px, pz, 0.6)) return false;
      for (const bp of bigPlots) if (Math.abs(px - bp.x) < bp.w / 2 + 3 && Math.abs(pz - bp.z) < bp.d / 2 + 3) return false;
    }
    return true;
  };
  // find a free plot facing a road, starting near (x0,z0) and spiralling out
  const findPlot = (x0, z0, w, d, gap) => {
    for (let r = 0; r < 420; r += 8) for (let k = 0; k < Math.max(1, Math.round(r / 6)); k++) {
      const a = k / Math.max(1, Math.round(r / 6)) * Math.PI * 2 + r * 0.37; let x = x0 + Math.cos(a) * r, z = z0 + Math.sin(a) * r;
      let { q, ang } = facing(x, z); const want = d / 2 + gap + q.road.hw;
      const nx = x - q.cx, nz = z - q.cz, L = Math.hypot(nx, nz) || 1; x = q.cx + nx / L * want; z = q.cz + nz / L * want; ({ q, ang } = facing(x, z));
      if (rectFree(x, z, w, d, ang, gap * 0.6)) return { x, z, rot: ang };
    }
    return null;
  };
  const reserve = (x, z, w, d, rot) => { const rt = [Math.cos(rot), -Math.sin(rot)], fw = [Math.sin(rot), Math.cos(rot)]; const r = Math.min(w, d) / 2 + 1; const n = Math.ceil(Math.max(w, d) / Math.min(w, d)); for (let i = 0; i < n; i++) { const t = n === 1 ? 0 : (i / (n - 1) - 0.5) * (Math.max(w, d) - Math.min(w, d)); occ.push(w >= d ? [x + rt[0] * t, z + rt[1] * t, r] : [x + fw[0] * t, z + fw[1] * t, r]); } };
  W.findPlot = findPlot; W.reserve = reserve; // for the town life (tea stall, auto stand, thattukada) placed after the town is built
  const near = id => W.places.find(p => p.id === id);
  W.sport = {};
  if (!town.spot) { // football ground (sevens size, 62 × 40 m) near the high school
    const sch = near('ktm') || near('busstand') || { x: 0, z: 0 };
    const gw = 62, gd = 40; const spot = findPlot(sch.x, sch.z, gw, gd + 8, 5);
    if (spot) {
      const { x, z, rot } = spot; reserve(x, z, gw + 4, gd + 10, rot);
      const fw = [Math.sin(rot), Math.cos(rot)], rt = [Math.cos(rot), -Math.sin(rot)];
      const pc = document.createElement('canvas'); pc.width = 620; pc.height = 400; const g = pc.getContext('2d');
      for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#4f9a3c' : '#58a544'; g.fillRect(i * 62, 0, 62, 400); }
      for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${120 + Math.random() * 60},${100 + Math.random() * 40},60,${0.15 + Math.random() * 0.25})`; const ex = Math.random() < 0.5 ? 40 + Math.random() * 60 : 520 + Math.random() * 60; g.beginPath(); g.ellipse(ex, 150 + Math.random() * 100, 4 + Math.random() * 10, 3 + Math.random() * 6, 0, 0, 7); g.fill(); } // worn goal mouths
      g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 4; g.strokeRect(20, 20, 580, 360); g.beginPath(); g.moveTo(310, 20); g.lineTo(310, 380); g.stroke();
      g.beginPath(); g.arc(310, 200, 55, 0, 7); g.stroke(); g.strokeRect(20, 110, 80, 180); g.strokeRect(520, 110, 80, 180); g.strokeRect(20, 160, 30, 80); g.strokeRect(570, 160, 30, 80);
      g.fillStyle = '#fff'; for (const [cx, cy] of [[310, 200], [80, 200], [540, 200]]) { g.beginPath(); g.arc(cx, cy, 3.5, 0, 7); g.fill(); }
      const tex = new THREE.CanvasTexture(pc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const pitch = new THREE.Mesh(new THREE.PlaneGeometry(gw, gd), lam({ map: tex })); pitch.rotation.x = -Math.PI / 2; pitch.rotation.z = rot; pitch.position.set(x, 0.05, z); pitch.receiveShadow = true; scene.add(pitch);
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(gw + 4, gd + 8), lam({ color: '#b98a5a' })); edge.rotation.x = -Math.PI / 2; edge.rotation.z = rot; edge.position.set(x, 0.035, z); scene.add(edge);
      const postM = lam({ color: '#f4f4f4' }); const netM = new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: 0.35 });
      for (const sd of [-1, 1]) { // goals at both ends
        const gx = x + rt[0] * sd * (gw / 2 - 2), gz = z + rt[1] * sd * (gw / 2 - 2); const goal = new THREE.Group();
        for (const k of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 8), postM); p.position.set(0, 1.1, k * 2.5); goal.add(p); }
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.1, 8).rotateX(Math.PI / 2), postM); bar.position.y = 2.2; goal.add(bar);
        const net = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 5, 4, 6, 12), netM); net.position.set(sd * 0.7, 1.1, 0); goal.add(net);
        goal.position.set(gx, 0, gz); goal.rotation.y = rot; scene.add(goal);
        for (const k of [-1, 1]) addCollider(gx + fw[0] * k * 2.5, gz + fw[1] * k * 2.5, 0.15, 0.15, 0, 2.2);
      }
      const benchM = lam({ color: '#1f6f8b' });
      for (const k of [-1, 1]) { const bx = x - fw[0] * (gd / 2 + 2.6) + rt[0] * k * 9, bz = z - fw[1] * (gd / 2 + 2.6) + rt[1] * k * 9; const bn = new THREE.Mesh(new THREE.BoxGeometry(7, 0.45, 0.7), benchM); bn.position.set(bx, 0.45, bz); bn.rotation.y = rot; scene.add(bn); addCollider(bx, bz, 3.5, 0.35, -rot, 0.6); }
      // flag poles at the corners and the ground's own board facing the road
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const fx = x + rt[0] * a * gw / 2 + fw[0] * b * gd / 2, fz = z + rt[1] * a * gw / 2 + fw[1] * b * gd / 2; const fp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5), postM); fp.position.set(fx, 0.75, fz); scene.add(fp); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.3), new THREE.MeshBasicMaterial({ color: '#ff3b30', side: THREE.DoubleSide })); fl.position.set(fx + 0.22, 1.35, fz); scene.add(fl); }
      const bx = x + fw[0] * (gd / 2 + 3.5), bz = z + fw[1] * (gd / 2 + 3.5);
      const bt = town.id === 'mannarkkad' ? boardTexture('MANNARKKAD SEVENS 🏆', 'മണ്ണാർക്കാട് സെവൻസ് • കളിക്കാൻ ടാപ്പ് ചെയ്യൂ', '#0a5c2e', '#ffffff') : boardTexture('FOOTBALL GROUND ⚽', 'ഫുട്ബോൾ ഗ്രൗണ്ട് • കളിക്കാൻ ടാപ്പ് ചെയ്യൂ', '#0a5c2e', '#ffffff');
      const bb = twoSidedBoard(9, 2.2, bt, W.nightMats); bb.position.set(bx, 3.6, bz); bb.rotation.y = rot; scene.add(bb);
      for (const k of [-3.8, 3.8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.6), lam({ color: '#666' })); p.position.set(bx + rt[0] * k, 1.8, bz + rt[1] * k); scene.add(p); }
      addCollider(bx, bz, 4.2, 0.3, -rot, 3);
      W.places.push({ id: 'ground', x, z, en: 'FOOTBALL GROUND', ml: 'ഫുട്ബോൾ ഗ്രൗണ്ട്', kind: 'ground', rot, w: gw, d: gd });
      W.sport.ground = { x, z, rot, w: gw, d: gd };
      if (town.id === 'mannarkkad') { // മണ്ണാർക്കാട് സെവൻസ്: floodlight towers, a packed bamboo gallery, the entrance arch and the 20-team vote board
        const at = (a, b) => [x + rt[0] * a + fw[0] * b, z + rt[1] * a + fw[1] * b];
        const steel = lam({ color: '#8a9099' }), lampM = new THREE.MeshBasicMaterial({ color: '#fffbe6' });
        const gc = document.createElement('canvas'); gc.width = gc.height = 128; { const g2 = gc.getContext('2d'); const gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(0.3, 'rgba(255,240,190,0.45)'); gr.addColorStop(1, 'rgba(255,240,190,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128); }
        const glowM = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.2 }); W.sevensGlow = glowM;
        { const poolM = new THREE.MeshBasicMaterial({ map: glowM.map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, color: '#fff6d8' }); W.sevensPool = poolM; // the floodlights' pool of light on the grass at night
          const pool = new THREE.Mesh(new THREE.PlaneGeometry(gw * 1.25, gd * 1.5), poolM); pool.rotation.x = -Math.PI / 2; pool.rotation.z = rot; pool.position.set(x, 0.09, z); scene.add(pool); }
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const [px, pz] = at(a * (gw / 2 + 3), b * (gd / 2 + 4.6)); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 18, 8), steel); pole.position.set(px, 9, pz); pole.castShadow = true; scene.add(pole);
          const head = new THREE.Group(); head.add(new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.5, 0.3), steel)); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.95), lampM); l.position.set(-1.3 + i * 1.3, -0.56 + j * 1.12, 0.17); head.add(l); }
          head.position.set(px, 18.6, pz); head.lookAt(x, 0, z); scene.add(head); const sp = new THREE.Sprite(glowM); sp.scale.set(16, 16, 1); sp.position.set(px, 18.6, pz); scene.add(sp); addCollider(px, pz, 0.4, 0.4, 0, 18); }
        // a bamboo-and-tin gallery behind the benches, full of fans in bright shirts
        const GL = gw * 0.78, base = gd / 2 + 4.2, wood = lam({ color: '#a77c45' }), tin = lam({ color: '#8d99a3' });
        for (let k = 0; k < 4; k++) { const [cx, cz] = at(0, -(base + k * 0.95)); const st = new THREE.Mesh(new THREE.BoxGeometry(GL, 0.55 + k * 0.55, 0.95), wood); st.position.set(cx, (0.55 + k * 0.55) / 2, cz); st.rotation.y = rot; st.receiveShadow = true; scene.add(st); }
        for (const a of [-GL / 2, -GL / 6, GL / 6, GL / 2]) { const [cx, cz] = at(a, -(base + 3.6)); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 5.2, 6), wood); p.position.set(cx, 2.6, cz); scene.add(p); }
        { const [cx, cz] = at(0, -(base + 1.6)); const roof = new THREE.Mesh(new THREE.BoxGeometry(GL + 1, 0.08, 4.6), tin); roof.position.set(cx, 5.2, cz); roof.rotation.set(0, rot, 0); roof.rotateX(-0.12); scene.add(roof); }
        { const [cx, cz] = at(0, -(base + 1.4)); addCollider(cx, cz, GL / 2, 2.1, -rot, 3); }
        const fans = []; for (let k = 0; k < 4; k++) for (let a = -GL / 2 + 0.4; a < GL / 2 - 0.4; a += 0.62) if (Math.random() < 0.88) fans.push([a + (Math.random() - 0.5) * 0.2, k]);
        const body = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.62, 0.3), lam({ color: '#ffffff' }), fans.length), headI = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 8, 6), lam({ color: '#6b4429' }), fans.length);
        const SH = ['#f4d35e', '#ee964b', '#f95738', '#ffffff', '#4cc9f0', '#90be6d', '#b5179e', '#e63946', '#3a86ff', '#2ec4b6'].map(c => new THREE.Color(c)); const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), V = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1);
        fans.forEach(([a, k], i) => { const [cx, cz] = at(a, -(base + k * 0.95)); const y = 0.55 + k * 0.55; M4.compose(V.set(cx, y + 0.31, cz), Q, S1); body.setMatrixAt(i, M4); body.setColorAt(i, SH[i % SH.length]); M4.compose(V.set(cx, y + 0.78, cz), Q, S1); headI.setMatrixAt(i, M4); });
        body.instanceMatrix.needsUpdate = true; if (body.instanceColor) body.instanceColor.needsUpdate = true; scene.add(body); scene.add(headI);
        // the entrance arch on the road side
        { const [ax, az] = at(-(gw / 2 - 5), gd / 2 + 6.5); const pil = lam({ color: '#d62828' }); for (const k of [-5.2, 5.2]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.7, 6, 0.7), pil); p.position.set(ax + rt[0] * k, 3, az + rt[1] * k); scene.add(p); addCollider(ax + rt[0] * k, az + rt[1] * k, 0.4, 0.4, -rot, 6); }
          const at2 = boardTexture('MANNARKKAD SEVENS', 'മണ്ണാർക്കാട് സെവൻസ് • ജനുവരി 9', '#b3121b', '#ffffff', { style: 'band', band: '#ffd23f' }); const ab = twoSidedBoard(11, 2.4, at2, W.nightMats); ab.position.set(ax, 6.4, az); ab.rotation.y = rot; scene.add(ab);
          for (let i = 0; i < 14; i++) { const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.7), new THREE.MeshBasicMaterial({ color: ['#ffd23f', '#e63946', '#3a86ff', '#2ec4b6', '#ffffff'][i % 5], side: THREE.DoubleSide })); fl.position.set(ax + rt[0] * (-5.2 + i * 0.8), 4.9 - Math.sin(i / 13 * Math.PI) * 0.4, az + rt[1] * (-5.2 + i * 0.8)); fl.rotation.y = rot; scene.add(fl); } }
        // the vote board: every team with its votes, redrawn whenever new counts come in
        { const [vx, vz] = at(gw / 2 - 7, gd / 2 + 6.5); const vc = document.createElement('canvas'); vc.width = 1024; vc.height = 512; let vt = null;
          const drawVotes = (cnt = {}) => { const g2 = vc.getContext('2d'); const bgd = g2.createLinearGradient(0, 0, 0, 512); bgd.addColorStop(0, '#0b1a3a'); bgd.addColorStop(1, '#13284f'); g2.fillStyle = bgd; g2.fillRect(0, 0, 1024, 512); g2.fillStyle = '#ffd23f'; g2.fillRect(0, 0, 1024, 70);
            g2.fillStyle = '#13202b'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.font = `800 40px ${FONT}`; g2.fillText('🗳️ ഇഷ്ട ടീം വോട്ട് • VOTE YOUR TEAM', 512, 37);
            const L = SEVENS_TEAMS.slice().sort((a, b) => (cnt[b.id] || 0) - (cnt[a.id] || 0)); const tot = Math.max(1, ...L.map(t => cnt[t.id] || 0)); g2.textAlign = 'left';
            L.forEach((t, i) => { const col = i < 10 ? 0 : 1, row = i % 10, x0 = 24 + col * 500, y0 = 80 + row * 39; const n = cnt[t.id] || 0; g2.fillStyle = 'rgba(255,255,255,0.07)'; g2.fillRect(x0, y0, 476, 34); g2.fillStyle = t.c; g2.globalAlpha = 0.55; g2.fillRect(x0, y0, 476 * n / tot, 34); g2.globalAlpha = 1; g2.fillStyle = t.c; g2.fillRect(x0, y0, 8, 34);
              g2.fillStyle = '#fff'; g2.font = `700 22px ${FONT}`; g2.fillText(`${i + 1}. ${t.s[0]}`, x0 + 18, y0 + 18); g2.textAlign = 'right'; g2.font = `800 23px ${FONT}`; g2.fillStyle = '#ffd23f'; g2.fillText(String(n), x0 + 466, y0 + 18); g2.textAlign = 'left'; });
            g2.fillStyle = 'rgba(255,255,255,0.75)'; g2.font = `600 19px ${FONT}`; g2.textAlign = 'center'; g2.fillText('അടുത്ത് ചെന്ന് 🗳️ അമർത്തി വോട്ട് ചെയ്യൂ • ഒരാൾക്ക് ഒരു വോട്ട്', 512, 497); if (vt) vt.needsUpdate = true; };
          drawVotes(); vt = new THREE.CanvasTexture(vc); vt.colorSpace = THREE.SRGBColorSpace; vt.anisotropy = 4; W.sevensBoard = drawVotes;
          const vb = twoSidedBoard(10.4, 5.2, vt, W.nightMats); vb.position.set(vx, 4.4, vz); vb.rotation.y = rot; scene.add(vb);
          for (const k of [-4.6, 4.6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.9), lam({ color: '#555' })); p.position.set(vx + rt[0] * k, 0.95, vz + rt[1] * k); scene.add(p); }
          addCollider(vx, vz, 5.2, 0.3, -rot, 8); W.sport.vote = { x: vx + fw[0] * 2.5, z: vz + fw[1] * 2.5 };
          W.places.push({ id: 'voteboard', x: vx, z: vz, en: 'TEAM VOTE', ml: 'ടീം വോട്ട്', kind: 'board' }); }
      }
    }
  }
  if (!town.spot) { // arts & sports club near the bus stand: an open-front shed with a carrom board and a club flag
    const bs = near('busstand') || { x: 0, z: 0 };
    const cw = 9, cd = 7; const spot = findPlot(bs.x + 40, bs.z + 60, cw, cd, 3.4);
    if (spot) {
      const { x, z, rot } = spot; reserve(x, z, cw + 2, cd + 2, rot);
      const fw = [Math.sin(rot), Math.cos(rot)], rt = [Math.cos(rot), -Math.sin(rot)];
      const shed = new THREE.Group(); const wallM = lam({ color: '#e9c46a' });
      const back = new THREE.Mesh(new THREE.BoxGeometry(cw, 3.2, 0.25), wallM); back.position.set(0, 1.6, -cd / 2); shed.add(back);
      for (const k of [-1, 1]) { const sw = new THREE.Mesh(new THREE.BoxGeometry(0.25, 3.2, cd), wallM); sw.position.set(k * cw / 2, 1.6, 0); shed.add(sw); }
      const half = new THREE.Mesh(new THREE.BoxGeometry(cw, 1, 0.25), wallM); half.position.set(-cw / 4 - 0.8, 0.5, cd / 2); half.scale.x = 0.4; shed.add(half);
      const roofG = new THREE.ConeGeometry(0.7072, 1, 4, 1); roofG.rotateY(Math.PI / 4); roofG.translate(0, 0.5, 0); const rf = new THREE.Mesh(roofG, lam({ color: '#a4452c', flatShading: true })); rf.scale.set(cw + 1.6, 2, cd + 1.6); rf.position.y = 3.2; shed.add(rf);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(cw, cd), lam({ color: '#c9c1b2' })); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.06; shed.add(floor);
      // the carrom board on its stand: wooden frame, ply top, four pockets
      const cb = new THREE.Group(); const wood = lam({ color: '#5a3a1c' });
      const ct = document.createElement('canvas'); ct.width = ct.height = 128; const cg = ct.getContext('2d'); cg.fillStyle = '#e8cf9a'; cg.fillRect(0, 0, 128, 128); cg.strokeStyle = '#7a1f1f'; cg.lineWidth = 2; cg.strokeRect(18, 18, 92, 92); cg.beginPath(); cg.arc(64, 64, 16, 0, 7); cg.stroke(); cg.fillStyle = '#111'; for (const [px, py] of [[6, 6], [122, 6], [6, 122], [122, 122]]) { cg.beginPath(); cg.arc(px, py, 6, 0, 7); cg.fill(); } cg.fillStyle = '#c1121f'; cg.beginPath(); cg.arc(64, 64, 3, 0, 7); cg.fill(); for (let i = 0; i < 12; i++) { cg.fillStyle = i % 2 ? '#222' : '#f5f0e6'; const a = i / 12 * 6.28; cg.beginPath(); cg.arc(64 + Math.cos(a) * 9, 64 + Math.sin(a) * 9, 2.6, 0, 7); cg.fill(); }
      const ctx2 = new THREE.CanvasTexture(ct); ctx2.colorSpace = THREE.SRGBColorSpace;
      const top = new THREE.Mesh(new THREE.BoxGeometry(1, 0.04, 1), [wood, wood, lam({ map: ctx2 }), wood, wood, wood]); top.position.y = 0.78; cb.add(top);
      for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const fr = new THREE.Mesh(new THREE.BoxGeometry(a ? 0.07 : 1.1, 0.07, a ? 1.1 : 0.07), wood); fr.position.set(a * 0.535, 0.81, b * 0.535); cb.add(fr); }
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.18, 0.76, 8), wood); leg.position.y = 0.38; cb.add(leg);
      cb.position.set(0, 0, -0.4); shed.add(cb);
      for (const [px, pz] of [[-1, -0.4], [1, -0.4], [0, -1.4], [0, 0.6]]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.45, 10), lam({ color: '#3a86ff' })); st.position.set(px, 0.22, pz); shed.add(st); }
      shed.position.set(x, 0, z); shed.rotation.y = rot; scene.add(shed);
      addCollider(x - fw[0] * cd / 2, z - fw[1] * cd / 2, cw / 2, 0.2, -rot, 3); for (const k of [-1, 1]) addCollider(x + rt[0] * k * cw / 2, z + rt[1] * k * cw / 2, 0.2, cd / 2, -rot, 3);
      const bt = boardTexture('NAATTUVAZHI ARTS & SPORTS CLUB', 'നാട്ടുവഴി ആർട്സ് & സ്പോർട്സ് ക്ലബ്', '#7a1f1f', '#ffd60a');
      addBoard('place:club', () => bt, x + fw[0] * (cd / 2 + 0.35), 3.0, z + fw[1] * (cd / 2 + 0.35), rot, 7.6, 1.5);
      const fx = x + rt[0] * (cw / 2 + 1.5) + fw[0] * (cd / 2), fz = z + rt[1] * (cw / 2 + 1.5) + fw[1] * (cd / 2);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 6), lam({ color: '#ddd' })); pole.position.set(fx, 3, fz); scene.add(pole);
      const fc = document.createElement('canvas'); fc.width = 96; fc.height = 64; const fg = fc.getContext('2d'); fg.fillStyle = '#7a1f1f'; fg.fillRect(0, 0, 96, 32); fg.fillStyle = '#ffd60a'; fg.fillRect(0, 32, 96, 32); fg.fillStyle = '#fff'; fg.beginPath(); fg.arc(48, 32, 11, 0, 7); fg.fill();
      const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace; const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.85, 6, 1), new THREE.MeshBasicMaterial({ map: ft, side: THREE.DoubleSide })); flag.position.set(fx + 0.66, 5.5, fz); scene.add(flag); W.clubFlag = flag;
      W.places.push({ id: 'club', x: x + fw[0] * 1.5, z: z + fw[1] * 1.5, en: 'ARTS & SPORTS CLUB', ml: 'ആർട്സ് & സ്പോർട്സ് ക്ലബ്', kind: 'club', rot });
      W.sport.club = { x, z, rot };
    }
  }
  // ATM kiosks: one beside the bank, one by the bus stand where everyone passes
  W.sport.atms = [];
  const atmKiosk = (x, z, rot, ml) => {
    occ.push([x, z, 2.4]); const fw = [Math.sin(rot), Math.cos(rot)];
    const k = new THREE.Group(); const glassM = phong({ color: '#9cc9e8', transparent: true, opacity: 0.45, shininess: 120 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 3), lam({ color: '#f3f5f8' })); body.position.y = 1.5; k.add(body);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.4), glassM); door.position.set(-0.4, 1.22, 1.51); k.add(door);
    const machine = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.7, 0.5), lam({ color: '#2b2f36' })); machine.position.set(0.9, 0.85, 1.75); k.add(machine);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.38), new THREE.MeshBasicMaterial({ color: '#4cc9f0' })); scr.position.set(0.9, 1.35, 2.01); k.add(scr);
    const awn = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.15, 1.2), lam({ color: '#1a4fa0' })); awn.position.set(0, 3.05, 1.9); k.add(awn);
    k.position.set(x, 0, z); k.rotation.y = rot; scene.add(k); addCollider(x, z, 1.5, 1.5, -rot, 3);
    addBoard('place:atm', () => boardTexture('ATM', 'എ ടി എം • 24 മണിക്കൂർ', '#1a4fa0', '#ffffff'), x + fw[0] * 1.56, 2.6, z + fw[1] * 1.56, rot, 2.8, 0.8);
    const at = { x: x + fw[0] * 2.6, z: z + fw[1] * 2.6 };
    W.places.push({ id: 'atm' + W.sport.atms.length, x: at.x, z: at.z, en: 'ATM', ml, kind: 'atm', rot }); W.sport.atms.push(at);
  };
  { const bank = near('sbi'), sb = town.places.find(p => p.id === 'sbi');
    if (bank && sb) { const rot = facing(bank.x, bank.z).ang, fw = [Math.sin(rot), Math.cos(rot)], rt = [Math.cos(rot), -Math.sin(rot)];
      for (const sd of [1, -1]) { const x = bank.x + rt[0] * sd * (sb.size[0] / 2 + 2.6) + fw[0] * (sb.size[1] / 2 - 1.8), z = bank.z + rt[1] * sd * (sb.size[0] / 2 + 2.6) + fw[1] * (sb.size[1] / 2 - 1.8);
        if (W.roadDist(x, z).d > 3 && !overlaps(x, z, 1.6)) { atmKiosk(x, z, rot, 'എ ടി എം (ബാങ്കിന് അടുത്ത്)'); break; } } } }
  { const b = bigPlots.find(q => q.p.kind === 'bus'); // front corner of the bus stand yard, facing the road
    if (b) { const fw = [Math.sin(b.rot), Math.cos(b.rot)], rt = [Math.cos(b.rot), -Math.sin(b.rot)]; const x = b.x + rt[0] * (b.w / 2 - 5) + fw[0] * (b.d / 2 - 4), z = b.z + rt[1] * (b.w / 2 - 5) + fw[1] * (b.d / 2 - 4); atmKiosk(x, z, b.rot, 'എ ടി എം (ബസ് സ്റ്റാൻഡ്)'); } }

  // ---- frontage: rows of shops and houses along the roads ----
  // each kind of shop comes in a few board designs, so two neighbouring hotels never look the same
  const ALT = [['#1d3557', '#f1faee'], ['#264653', '#e9c46a'], ['#7f0000', '#ffe8a3'], ['#ffb703', '#023047'], ['#2b9348', '#ffffff'], ['#6a040f', '#ffffff'], ['#3a0ca3', '#ffd60a'], ['#003049', '#fcbf49'], ['#ffffff', '#c1121f'], ['#fefae0', '#283618']];
  const fillerKeys = town.fillers.map((f, i) => {
    const alt = ALT[(i * 3 + 1) % ALT.length], alt2 = ALT[(i * 7 + 4) % ALT.length];
    const pal = [[f[2], f[3], 'plain', f[3]], ['#fffdf5', f[2], 'band', f[2]], [alt[0], alt[1], 'frame', alt[1]], [alt2[0], alt2[1], 'split', f[2]]];
    return { ml: f[0], en: f[1], bg: f[2], fg: f[3], vars: pal.map(([bg, fg, style, band], v) => ({ bg, fg, key: `fill:${i}:${v}`, tex: () => boardTexture(f[1], f[0], bg, fg, { w: 768, h: 192, style, band }) })) };
  });
  const FOODY = new Set(['HOTEL', 'MEALS READY', 'THATTUKADA', 'FAMILY RESTAURANT', 'COOL BAR', 'VEG HOTEL', 'BIRIYANI HOUSE', 'TEA STALL', 'TEA SHOP', 'BAKERY', 'JUICE CORNER']);
  const AWN = ['#d62828', '#2a9d8f', '#f77f00', '#3a86ff', '#8338ec', '#2b9348', '#ffbe0b', '#e5383b', '#006d77'];
  const hsh = (x, z, k) => (Math.floor(Math.abs(x * 73.1 + z * 37.7 + k * 11.3)) * 2654435761 >>> 0);
  const pickBoard = (f, x, z, w) => { const v = f.vars[hsh(x, z, 1) % f.vars.length]; const h = [1.1, 1.35, 1.6, 1.25][hsh(x, z, 2) % 4]; return { b: { key: v.key, tex: v.tex, h: Math.min(h, w * 0.4) }, v }; };
  const awnings = [];
  const addAwning = (f, x, z, w, d, rot) => { if (hsh(x, z, 3) % 10 >= (FOODY.has(f.en) ? 8 : 3)) return; const fw = [Math.sin(rot), Math.cos(rot)]; awnings.push([x + fw[0] * (d / 2 + 0.75), z + fw[1] * (d / 2 + 0.75), w * 0.92, rot, AWN[hsh(x, z, 4) % AWN.length]]); };
  let fillIdx = 0; const laneWalls = []; W.vplots = [];
  for (const r of W.roads) {
    if (r.bare) continue; // the road in to a tourist place: no shops along it
    for (const s of r.segs) {
      let t = 3;
      while (t < s.L - 3) {
        const main = !!r.main; const w = main ? 6 + R() * 7 : 7 + R() * 5; const d = main ? 9 + R() * 5 : 8 + R() * 3;
        if (r.lane) { // houses set back behind laterite compound walls, a gate opening in each wall
          for (const side of [-1, 1]) {
            if (R() < 0.3) { // an empty yard on the lane: a free plot where a player can build their own house (no random draw, so the town stays the same)
              const nx = -s.dz * side, nz = s.dx * side, pw = 10, pd = 10, off = r.hw + 5 + pd / 2;
              const x = s.ax + s.dx * (t + w / 2) + nx * off, z = s.az + s.dz * (t + w / 2) + nz * off, rot = Math.atan2(-nx, -nz);
              if (W.vplots.length < 160 && !(W.roadDist(x, z, r).d < pd / 2 + 4 || W.roadDist(x, z).d < pd / 2 + 2.5 || W.inRiver(x, z, 12) || overlaps(x, z, 6.2) || W.vplots.some(q => Math.hypot(q.x - x, q.z - z) < 13))) {
                W.vplots.push({ x, z, w: pw, d: pd, rot, gx: s.ax + s.dx * (t + w / 2) + nx * (r.hw + 1.4), gz: s.az + s.dz * (t + w / 2) + nz * (r.hw + 1.4) }); occ.push([x, z, 6.4]); }
              continue; }
            const nx = -s.dz * side, nz = s.dx * side; const hw2 = 6 + R() * 3, hd2 = 7 + R() * 2; const off = r.hw + 5 + hd2 / 2;
            const x = s.ax + s.dx * (t + w / 2) + nx * off, z = s.az + s.dz * (t + w / 2) + nz * off; const rot = Math.atan2(-nx, -nz);
            if (W.roadDist(x, z, r).d < hd2 / 2 + 4 || W.roadDist(x, z).d < hd2 / 2 + 2.5 || W.inRiver(x, z, 12) || overlaps(x, z, Math.max(hw2, hd2) / 2)) continue;
            building(x, z, hw2, hd2, R() < 0.3 ? 2 : 1, rot, HOUSE_COLORS[Math.floor(R() * HOUSE_COLORS.length)], 'house', null);
            const wx = s.ax + s.dx * (t + w / 2) + nx * (r.hw + 1.4), wz = s.az + s.dz * (t + w / 2) + nz * (r.hw + 1.4);
            for (const k of [-1, 1]) { const L2 = w / 2 - 0.9; const cx = wx + s.dx * k * (0.9 + L2 / 2), cz = wz + s.dz * k * (0.9 + L2 / 2); laneWalls.push([cx, cz, L2, rot]); addCollider(cx, cz, L2 / 2, 0.15, -rot, 1.2); }
          }
          t += w + 2 + R() * 5; continue;
        }
        for (const side of [-1, 1]) {
          if (!main && R() < 0.35) continue;
          const nx = -s.dz * side, nz = s.dx * side; const off = r.hw + 3.2 + d / 2 + (main ? 0 : 2 + R() * 4);
          const x = s.ax + s.dx * (t + w / 2) + nx * off, z = s.az + s.dz * (t + w / 2) + nz * off;
          const rot = Math.atan2(-nx, -nz);
          const other = W.roadDist(x, z, r); if (other.d < d / 2 + 4) continue;
          if (W.roadDist(x, z).d < d / 2 + 2.5) continue;
          if (W.inRiver(x, z, Math.max(w, d) / 2 + 6) || W.inRiver(x - nx * d / 2, z - nz * d / 2, 6)) continue;
          if (overlaps(x, z, Math.max(w, d) / 2)) continue;
          if (main) {
            const floors = 1 + Math.floor(R() * R() * 4);
            const hasBoard = R() < 0.8; const f = fillerKeys[(fillIdx++) % fillerKeys.length]; const pb = pickBoard(f, x, z, w);
            building(x, z, w, d, floors, rot, SHOP_COLORS[Math.floor(R() * SHOP_COLORS.length)], 'shop', hasBoard ? pb.b : null);
            if (hasBoard) { addAwning(f, x, z, w, d, rot); W.shops.push({ id: 's' + W.shops.length, x: x - nx * (d / 2 + 1.5), z: z - nz * (d / 2 + 1.5), rot, ml: f.ml, en: f.en, bg: pb.v.bg, fg: pb.v.fg, door: [x - nx * d / 2, z - nz * d / 2], w }); }
          } else {
            const isShop = R() < 0.25; const f = fillerKeys[(fillIdx++) % fillerKeys.length]; const pb = pickBoard(f, x, z, w);
            building(x, z, w, d, isShop ? 1 + Math.floor(R() * 2) : 1 + (R() < 0.3 ? 1 : 0), rot, isShop ? SHOP_COLORS[Math.floor(R() * SHOP_COLORS.length)] : HOUSE_COLORS[Math.floor(R() * HOUSE_COLORS.length)], isShop ? 'shop' : 'house', isShop && R() < 0.7 ? pb.b : null);
            if (isShop) { addAwning(f, x, z, w, d, rot); W.shops.push({ id: 's' + W.shops.length, x: x - nx * (d / 2 + 1.5), z: z - nz * (d / 2 + 1.5), rot, ml: f.ml, en: f.en, bg: pb.v.bg, fg: pb.v.fg, door: [x - nx * d / 2, z - nz * d / 2], w }); }
          }
        }
        t += w + (r.main ? 0.4 + R() * 1.2 : 3 + R() * 6);
      }
    }
  }

  // instanced building parts
  const dummy = new THREE.Object3D();
  function inst(list, geo, mat, fn, shadow = true) {
    if (!list.length) return null;
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((e, i) => { fn(e, dummy); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); if (e.color) im.setColorAt(i, col(e.color)); });
    im.castShadow = shadow; im.receiveShadow = true; scene.add(im); return im;
  }
  // laterite compound walls along the lanes, with a coping on top
  inst(laneWalls, new THREE.BoxGeometry(1, 1.15, 0.28).translate(0, 0.575, 0), lam({ color: '#b5603f' }), (l, o) => { o.position.set(l[0], 0, l[1]); o.rotation.set(0, l[3], 0); o.scale.set(l[2], 1, 1); });
  inst(laneWalls, new THREE.BoxGeometry(1, 0.08, 0.36).translate(0, 1.19, 0), lam({ color: '#d9d4c7' }), (l, o) => { o.position.set(l[0], 0, l[1]); o.rotation.set(0, l[3], 0); o.scale.set(l[2], 1, 1); }, false);
  W.bodies = bodies; W.roofs = roofs; // the real map draws the same buildings
  const bodyIM = new THREE.InstancedMesh(unit, bodyMat, bodies.length);
  bodies.forEach((b, i) => { const [x, z, w, d, H, rot, c] = b; dummy.position.set(x, 0, z); dummy.rotation.set(0, rot, 0); dummy.scale.set(w, H, d); dummy.updateMatrix(); bodyIM.setMatrixAt(i, dummy.matrix); bodyIM.setColorAt(i, col(c)); });
  bodyIM.castShadow = true; bodyIM.receiveShadow = true; scene.add(bodyIM);
  // striped cloth awnings in many colours over many shop fronts (more over hotels and tea shops)
  if (awnings.length) {
    const at = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 8; const g = c.getContext('2d'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#dcdcdc'; g.fillRect(i * 8, 0, 8, 8); } const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); return t; })();
    const ag = new THREE.BoxGeometry(1, 0.06, 1.5); ag.rotateX(0.35); const aIM = new THREE.InstancedMesh(ag, lam({ map: at }), awnings.length);
    awnings.forEach((a, i) => { dummy.position.set(a[0], 2.75, a[1]); dummy.rotation.set(0, a[3], 0); dummy.scale.set(a[2], 1, 1); dummy.updateMatrix(); aIM.setMatrixAt(i, dummy.matrix); aIM.setColorAt(i, col(a[4])); });
    scene.add(aIM);
  }
  { const tg = new THREE.CylinderGeometry(0.62, 0.62, 1.15, G.q === 'low' ? 8 : 14).translate(0, 0.58 + 0.3, 0); const st = new THREE.BoxGeometry(1.4, 0.3, 1.4).translate(0, 0.15, 0);
    inst(tanks.map(t => Object.assign(t, { color: t[3] })), tg, lam({ color: '#ffffff', roughness: 0.55 }), (t, o) => { o.position.set(t[0], t[2], t[1]); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); });
    inst(tanks.map(t => [t[0], t[1], t[2]]), st, lam({ color: '#9b968c' }), (t, o) => { o.position.set(t[0], t[2], t[1]); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); }, false);
    inst(mumty, unit, lam({ color: '#e7e2d6' }), (s, o) => { o.position.set(s[0], s[6], s[1]); o.rotation.set(0, s[5], 0); o.scale.set(s[2], s[3], s[4]); }); }
  inst(slabs, unit, lam({ color: '#d8d4cc' }), (s, o) => { o.position.set(s[0], s[6], s[1]); o.rotation.set(0, s[5], 0); o.scale.set(s[2], s[4], s[3]); });
  const shutterTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#7d8590'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#5f6670'; for (let i = 0; i < 64; i += 4) g.fillRect(0, i, 64, 1.5); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 3); return t; })();
  inst(shutters, new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), lam({ map: shutterTex }), (s, o) => { o.position.set(s[0], 0.12, s[1]); o.rotation.set(0, s[4], 0); o.scale.set(s[2], s[3], 1); }, false);
  const frontMat = lam({ color: '#ffffff', emissive: '#3a2a10' });
  const frontTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#3b2f25'; g.fillRect(0, 0, 128, 64); const cols = ['#e63946', '#f4a261', '#2a9d8f', '#e9c46a', '#8ecae6', '#ffb4a2', '#cdb4db']; for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) { g.fillStyle = cols[(i * 3 + r) % cols.length]; g.fillRect(i * 8 + 1, 6 + r * 14, 6, 9); } g.fillStyle = '#c9a66b'; g.fillRect(0, 58, 128, 6); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  frontMat.map = frontTex; frontMat.emissiveMap = frontTex; W.nightMats.push([frontMat, '#2a2010', '#f0c890']); // a warm lit shop at night, the goods still showing
  inst(fronts, new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), frontMat, (s, o) => { o.position.set(s[0], 0.12, s[1]); o.rotation.set(0, s[4], 0); o.scale.set(s[2], s[3], 1); }, false);
  // every shop has a real doorway: an open door with the lit shop inside, a frame and a coir doormat
  const doorTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 96; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 96); gr.addColorStop(0, '#fff2cf'); gr.addColorStop(1, '#c79a5a'); g.fillStyle = gr; g.fillRect(0, 0, 64, 96); g.fillStyle = 'rgba(80,50,20,.55)'; for (let r = 0; r < 3; r++) g.fillRect(4, 18 + r * 22, 56, 3); const cols = ['#e63946', '#2a9d8f', '#f4a261', '#8ecae6', '#e9c46a']; for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { g.fillStyle = cols[(i + r) % 5]; g.fillRect(5 + i * 8, 8 + r * 22, 6, 10); } g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 70, 64, 26); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const doorMat = lam({ map: doorTex, emissiveMap: doorTex, emissive: '#2a1a08' }); W.nightMats.push([doorMat, '#2a1a08', '#d8b080']);
  const dl = [], fl = [], ml = [];
  for (const s of W.shops) { if (!s.door) continue; const [dx, dz] = s.door, r = s.rot, f = [Math.sin(r), Math.cos(r)], rt = [Math.cos(r), -Math.sin(r)]; const dw = Math.min(1.8, (s.w || 4) * 0.4);
    dl.push([dx + f[0] * 0.06, dz + f[1] * 0.06, dw, 2.35, r]);
    fl.push([dx + f[0] * 0.08 + rt[0] * (dw / 2 + 0.06), dz + f[1] * 0.08 + rt[1] * (dw / 2 + 0.06), 0.12, 2.45, 0.14, r], [dx + f[0] * 0.08 - rt[0] * (dw / 2 + 0.06), dz + f[1] * 0.08 - rt[1] * (dw / 2 + 0.06), 0.12, 2.45, 0.14, r], [dx + f[0] * 0.08, dz + f[1] * 0.08, dw + 0.24, 0.12, 0.14, r, 2.4]);
    ml.push([dx + f[0] * 0.75, dz + f[1] * 0.75, dw * 0.9, 0.8, r]); s.doorW = dw; }
  inst(dl, new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), doorMat, (s, o) => { o.position.set(s[0], 0.12, s[1]); o.rotation.set(0, s[4], 0); o.scale.set(s[2], s[3], 1); }, false);
  inst(fl, unit, lam({ color: '#5a3a22' }), (s, o) => { o.position.set(s[0], s[6] || 0.12, s[1]); o.rotation.set(0, s[5], 0); o.scale.set(s[2], s[3], s[4]); }, false);
  inst(ml, new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), lam({ color: '#8a5a2b' }), (s, o) => { o.position.set(s[0], 0.14, s[1]); o.rotation.set(0, s[4], 0); o.scale.set(s[2], 1, s[3]); }, false);
  // Kerala tiled hip roofs
  const roofGeo = (() => { // a Kerala hip roof: a gentle eave skirt, then a steeper hip up to a short ridge
    const P = [], U = []; const tri = (a, b, c, ua, ub, uc) => { P.push(...a, ...b, ...c); U.push(...ua, ...ub, ...uc); };
    const q = (a, b, c, d, ua, ub, uc, ud) => { tri(a, b, c, ua, ub, uc); tri(a, c, d, ua, uc, ud); };
    const E = 0.5, B = 0.38, yb = 0.2, R = 0.16;
    for (let k = 0; k < 4; k++) { const rot = (v) => { const [x, y, z] = v; const c = [[1, 0], [0, 1], [-1, 0], [0, -1]][k]; return [x * c[0] - z * c[1], y, x * c[1] + z * c[0]]; };
      q(rot([-E, 0, E]), rot([E, 0, E]), rot([B, yb, B]), rot([-B, yb, B]), [0, 0], [1, 0], [0.88, 0.3], [0.12, 0.3]); }
    // upper hip: front/back trapezoids to the ridge, triangles on the ends
    q([-B, yb, B], [B, yb, B], [R, 1, 0], [-R, 1, 0], [0, 0.3], [1, 0.3], [0.66, 1.3], [0.34, 1.3]);
    q([B, yb, -B], [-B, yb, -B], [-R, 1, 0], [R, 1, 0], [0, 0.3], [1, 0.3], [0.66, 1.3], [0.34, 1.3]);
    tri([B, yb, B], [B, yb, -B], [R, 1, 0], [0, 0.3], [1, 0.3], [0.5, 1.3]);
    tri([-B, yb, -B], [-B, yb, B], [-R, 1, 0], [0, 0.3], [1, 0.3], [0.5, 1.3]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return g; })();
  const tileM = (rx, ry) => { const t = tileTex().clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; };
  { const lg = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2 + 0.32); // the verandah's lean-to, sloping down to the street
    inst(leanTos, lg, lam({ color: '#ffffff', map: tileM(4, 2), side: THREE.DoubleSide }), (s, o) => { o.position.set(s[0], 3.0, s[1]); o.rotation.set(0, s[3], 0); o.scale.set(s[2], 1, 1.9); });
    inst(leanTos, new THREE.BoxGeometry(1, 0.1, 0.1), lam({ color: '#6b3f22' }), (s, o) => { o.position.set(s[0] + Math.sin(s[3]) * 0.9, 2.7, s[1] + Math.cos(s[3]) * 0.9); o.rotation.set(0, s[3], 0); o.scale.set(s[2], 1, 1); }, false);
    const pg = new THREE.CylinderGeometry(0.15, 0.18, 2.62, G.q === 'low' ? 6 : 10).translate(0, 1.31, 0);
    inst(pillars, pg, lam({ color: '#f4f0e6' }), (s, o) => { o.position.set(s[0], 0.1, s[1]); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); }); }
  inst(roofs, roofGeo, lam({ color: '#ffffff', map: tileM(7, 5), flatShading: true, side: THREE.DoubleSide }), (s, o) => { const sw = s[3] > s[2]; o.position.set(s[0], s[6], s[1]); o.rotation.set(0, s[5] + (sw ? Math.PI / 2 : 0), 0); o.scale.set(sw ? s[3] : s[2], Math.min(s[4] * 1.05, 3.2), sw ? s[2] : s[3]); }); // ridge along the long side

  // boards: one instanced mesh per board design (unlit so they glow at night like real flex boards)
  const boardGeo = new THREE.PlaneGeometry(1, 1);
  { // plain backs so a sign seen from behind never shows its words backwards
    const all = [...boardGroups.values()].flatMap(g => g.list);
    const backIM = new THREE.InstancedMesh(new THREE.BoxGeometry(1.04, 1.06, 0.08).translate(0, 0, -0.05), lam({ color: '#2f343b' }), all.length);
    all.forEach((m, i) => backIM.setMatrixAt(i, m)); scene.add(backIM);
  }
  for (const [key, g] of boardGroups) {
    const mat = new THREE.MeshBasicMaterial({ map: g.tex });
    W.nightMats.push([mat, null, null, true]);
    const im = new THREE.InstancedMesh(boardGeo, mat, g.list.length); g.list.forEach((m, i) => im.setMatrixAt(i, m)); scene.add(im);
    // board frames
  }

  // Creator Kerala hoarding at the bus stand junction: tells shop owners they can add their shop
  if (W.alignAt) {
    const [ax, az, arot] = W.alignAt; const q = W.roadDist(ax, az);
    const hx = ax + Math.cos(arot) * 14, hz = az - Math.sin(arot) * 14;
    const tex = boardTexture('ക്രിയേറ്റർ കേരള', 'നിങ്ങളുടെ കട നാട്ടുവഴിയിൽ ചേർക്കൂ • ☰ ➕', '#0b1530', '#ffffff');
    const hb = twoSidedBoard(12, 3.4, tex, W.nightMats); hb.position.set(hx, 7.5, hz); hb.rotation.y = arot; scene.add(hb);
    for (const k of [-4, 4]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 6), lam({ color: '#555' })); pole.position.set(hx + Math.cos(arot) * k, 3, hz - Math.sin(arot) * k); scene.add(pole); }
    addCollider(hx, hz, 4.5, 0.4, -arot, 2);
  }

  // ---- signs: welcome arches + green direction boards ----
  for (const sg of town.signs) {
    const [x, z] = sc(sg.at); const road = W.roads.find(r => r.id === sg.road) || W.roads[0];
    let best = null; for (const s of road.segs) { const q = distSeg(x, z, s); if (!best || q.d < best.q.d) best = { q, s }; }
    const { q, s } = best; const across = Math.atan2(s.dx, s.dz);
    if (sg.kind === 'arch') {
      const span = road.hw * 2 + 6; const g = new THREE.Group(); const pm = lam({ color: '#f2efe6' });
      for (const k of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8, 1.2), pm); p.position.set(k * span / 2, 4, 0); p.castShadow = true; g.add(p); }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 1.2, 2.6, 0.8), lam({ color: '#0a6b3d' })); beam.position.y = 8.6; g.add(beam);
      const tex = boardTexture(sg.en, sg.ml, '#0a6b3d', '#ffffff');
      for (const k of [-1, 1]) { const bm = new THREE.Mesh(new THREE.PlaneGeometry(span * 0.9, 2.3), new THREE.MeshBasicMaterial({ map: tex })); bm.position.set(0, 8.6, k * 0.42); bm.rotation.y = k < 0 ? Math.PI : 0; g.add(bm); W.nightMats.push([bm.material, null, null, true]); }
      g.position.set(q.cx, 0, q.cz); g.rotation.y = across; scene.add(g);
      for (const k of [-1, 1]) addCollider(q.cx + Math.cos(across) * k * span / 2, q.cz - Math.sin(across) * k * span / 2, 0.7, 0.7, 0, 8);
    } else {
      const nx = -s.dz, nz = s.dx; const side = (x - q.cx) * nx + (z - q.cz) * nz > 0 ? 1 : -1; const off = road.hw + 2.5;
      const gx = q.cx + nx * side * off, gz = q.cz + nz * side * off;
      const tex = boardTexture(sg.en, sg.ml, '#0b6e3a', '#ffffff');
      const bm = twoSidedBoard(6.5, 1.8, tex, W.nightMats); bm.position.set(gx, 4.2, gz); bm.rotation.y = across; scene.add(bm);
      for (const k of [-2.6, 2.6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.2), lam({ color: '#888' })); p.position.set(gx + Math.cos(across) * k, 2.1, gz - Math.sin(across) * k); scene.add(p); }
    }
  }

  // ---- street lights along the main road ----
  // KSEB concrete electric posts with sagging wires along the roads
  if (G.q !== 'low') {
    const posts = [], wire = [];
    for (const r of W.roads) { if (r.lane || (!r.main && R2() < 0.35)) continue; let prev = null, acc = 0;
      for (const s of r.segs) for (let t = (acc % 34 ? 34 - acc % 34 : 3); t < s.L; t += 34) {
        const nx = -s.dz, nz = s.dx, off = r.hw + 2.3; const x = s.ax + s.dx * t + nx * off, z = s.az + s.dz * t + nz * off;
        if (overlaps(x, z, 0.4)) { prev = null; continue; }
        const a = Math.atan2(s.dx, s.dz); posts.push([x, z, a]);
        if (prev && Math.hypot(prev[0] - x, prev[1] - z) < 48) for (const [k, hy] of [[-0.55, 7.35], [0, 7.6], [0.55, 7.35]]) {
          const ax = prev[0] + Math.cos(prev[2]) * k, az = prev[1] - Math.sin(prev[2]) * k, bx = x + Math.cos(a) * k, bz = z - Math.sin(a) * k; const sag = 0.55;
          for (let i = 0; i < 6; i++) { const u0 = i / 6, u1 = (i + 1) / 6; wire.push(ax + (bx - ax) * u0, hy - sag * 4 * u0 * (1 - u0), az + (bz - az) * u0, ax + (bx - ax) * u1, hy - sag * 4 * u1 * (1 - u1), az + (bz - az) * u1); }
        }
        prev = [x, z, a];
      }
      acc += 0; }
    const pg = new THREE.CylinderGeometry(0.11, 0.17, 8, 4).rotateY(Math.PI / 4).translate(0, 4, 0);
    inst(posts, pg, lam({ color: '#b9b5ab' }), (p, o) => { o.position.set(p[0], 0, p[1]); o.rotation.set(0, p[2], 0); o.scale.set(1, 1, 1); });
    inst(posts, new THREE.BoxGeometry(1.5, 0.1, 0.12).translate(0, 7.55, 0), lam({ color: '#6b6b6b' }), (p, o) => { o.position.set(p[0], 0, p[1]); o.rotation.set(0, p[2], 0); o.scale.set(1, 1, 1); }, false);
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3));
    const wl = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: '#1b1d20', transparent: true, opacity: 0.85 })); scene.add(wl);
  }
  const lights = [];
  for (const r of W.roads) { if (r.lane || (!r.main && R() < 0.5)) continue; for (const s of r.segs) for (let t = 6; t < s.L; t += r.main ? 26 : 40) { const side = (Math.floor(t / 26) % 2) ? 1 : -1; const nx = -s.dz * side, nz = s.dx * side; const x = s.ax + s.dx * t + nx * (r.hw + 1.2), z = s.az + s.dz * t + nz * (r.hw + 1.2); if (overlaps(x, z, 0.3)) continue; lights.push([x, z, Math.atan2(-nx, -nz)]); } }
  { // a dark green lamp post with a fluted base, a curved arm and a hanging lantern, like the old town lamps
    const at = (l, o) => { o.position.set(l[0], 0, l[1]); o.rotation.set(0, l[2], 0); o.scale.set(1, 1, 1); };
    const iron = lam({ color: '#284236', roughness: 0.5, metalness: 0.3 });
    inst(lights, new THREE.CylinderGeometry(0.08, 0.13, 6.6, 8).translate(0, 3.3, 0), iron, at, false);
    inst(lights, new THREE.CylinderGeometry(0.2, 0.26, 0.8, 8).translate(0, 0.4, 0), iron, at, false);
    const arm = new THREE.TorusGeometry(0.7, 0.045, 6, 10, Math.PI / 2); arm.rotateZ(Math.PI / 2); arm.rotateY(-Math.PI / 2); arm.translate(0, 6.6, 0.7);
    inst(lights, arm, iron, at, false);
    inst(lights, new THREE.BoxGeometry(0.07, 0.07, 0.75).translate(0, 7.3, 1.07), iron, at, false);
    inst(lights, new THREE.ConeGeometry(0.26, 0.22, 6).translate(0, 7.18, 1.42), iron, at, false); }
  const lampMat = new THREE.MeshBasicMaterial({ color: '#555b60' }); W.lampMat = lampMat;
  inst(lights, new THREE.CylinderGeometry(0.17, 0.11, 0.34, 6).translate(0, 6.9, 1.42), lampMat, (l, o) => { o.position.set(l[0], 0, l[1]); o.rotation.set(0, l[2], 0); o.scale.set(1, 1, 1); }, false);
  // glow sprites (shown at night)
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,220,150,1)'); gr.addColorStop(.3, 'rgba(255,190,110,.5)'); gr.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const glowGeo = new THREE.BufferGeometry(); const gp = []; lights.forEach(l => gp.push(l[0] + Math.sin(l[2]) * 1.4, 6.8, l[1] + Math.cos(l[2]) * 1.4));
  glowGeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  const glowMat = new THREE.PointsMaterial({ map: glowTex, size: 7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const glows = new THREE.Points(glowGeo, glowMat); scene.add(glows); W.glowMat = glowMat;
  // pools of light on the road at night
  const poolGeo = new THREE.BufferGeometry(); const pp = []; lights.forEach(l => pp.push(l[0] + Math.sin(l[2]) * 2.5, 0.15, l[1] + Math.cos(l[2]) * 2.5)); poolGeo.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3));
  const poolMat = new THREE.PointsMaterial({ map: glowTex, size: 16, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }); scene.add(new THREE.Points(poolGeo, poolMat)); W.poolMat = poolMat;
  for (const l of lights) addCollider(l[0], l[1], 0.2, 0.2, 0, 7);

  // ---- highways to the next towns: keep driving out of town on the road that leads there ----
  W.highways = []; const hwTrees = [];
  {
    const angd = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
    const clearAt = (x, z) => {
      if (W.inRiver(x, z, 7)) return false;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const c of W.grid.get((Math.floor(x / CELL) + i) + ',' + (Math.floor(z / CELL) + j)) || []) if (c.h > 1.5 && Math.hypot(c.x - x, c.z - z) < c.r + 7) return false;
      for (const pl of W.places) if (Math.hypot(pl.x - x, pl.z - z) < 25) return false;
      return true;
    };
    const mainMat = W.roadMats[0];
    for (const w of town.ways || []) {
      const d = [Math.sin(w.ang), Math.cos(w.ang)], nrm = [d[1], -d[0]];
      let p0 = null, best = -1e9;
      for (const r of W.roads) { if (r.lane) continue; for (const [x, z] of r.gpts) { if (angd(Math.atan2(x, z), w.ang) > 0.6) continue; const pr = x * d[0] + z * d[1]; if (pr > best) { best = pr; p0 = [x, z]; } } }
      if (!p0) continue;
      const pts = [p0]; let off = 0; const STEP = 30, L = 660;
      for (let k = 1; k <= L / STEP; k++) {
        const t = k * STEP, wig = Math.sin(k * 0.55 + w.ang * 3) * 9 * Math.min(1, k / 4); let ok = null;
        for (const o of [0, 8, -8, 16, -16, 28, -28]) { const x = p0[0] + d[0] * t + nrm[0] * (wig + off + o), z = p0[1] + d[1] * t + nrm[1] * (wig + off + o); if (clearAt(x, z)) { ok = [x, z]; off += o * 0.7; break; } }
        if (!ok) break; pts.push(ok);
      }
      if (pts.length < 8) continue;
      const hw = 4.6, road = { id: 'hw_' + w.id, main: true, highway: w.id, w: hw * 2 / 0.8, gpts: pts, pts: pts.map(([x, z]) => [x / S, z / S]), hw, segs: segInfo(pts) };
      W.roads.push(road);
      scene.add(ribbon(pts, hw * 2 + 5, 0.05, null, { material: paverMat(hw * 2 + 5) }));
      scene.add(ribbon(pts, hw * 2, 0.09, null, { material: mainMat, uvLen: hw * 4 }));
      const total = road.segs.reduce((a, sg) => a + sg.L, 0);
      const at = u => { let t = u; for (const sg of road.segs) { if (t <= sg.L) return { x: sg.ax + sg.dx * t, z: sg.az + sg.dz * t, dx: sg.dx, dz: sg.dz }; t -= sg.L; } const sg = road.segs[road.segs.length - 1]; return { x: sg.ax + sg.dx * sg.L, z: sg.az + sg.dz * sg.L, dx: sg.dx, dz: sg.dz }; };
      // green direction board where the highway starts, like the PWD/NH boards
      { const q = at(40), side = hw + 3; const g = new THREE.Group(); const tex = boardTexture(('➜ ' + (w.en || '')).toUpperCase() + '  ' + w.km + ' KM', w.ml + ' • ' + w.km + ' കി.മീ', '#0b6b3a', '#ffffff', { w: 1024, h: 256 });
        const bm = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.25), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })); bm.position.y = 3.6; g.add(bm);
        for (const k of [-2, 2]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4.2, 6), lam({ color: '#c8ccd0' })); pole.position.set(k, 2.1, -0.05); g.add(pole); }
        g.position.set(q.x - q.dz * side, 0, q.z + q.dx * side); g.rotation.y = Math.atan2(-q.dx, -q.dz); scene.add(g); W.nightMats.push([bm.material, null, null, true]); }
      // milestones: white stones with a yellow top and the distance left
      for (let u = 120, i = 0; u < total - 40; u += 180, i++) {
        const q = at(u), km = Math.max(1, w.km - Math.round(u / 1000)); const c = document.createElement('canvas'); c.width = 64; c.height = 96; const g2 = c.getContext('2d');
        g2.fillStyle = '#f4f1e8'; g2.fillRect(0, 0, 64, 96); g2.fillStyle = '#f2c230'; g2.fillRect(0, 0, 64, 30); g2.fillStyle = '#111'; g2.font = 'bold 15px sans-serif'; g2.textAlign = 'center'; g2.fillText((w.en || '').slice(0, 7).toUpperCase(), 32, 22); g2.font = 'bold 30px sans-serif'; g2.fillText(String(km), 32, 70);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.7, 0.18), [lam({ color: '#eee' }), lam({ color: '#eee' }), lam({ color: '#f2c230' }), lam({ color: '#eee' }), lam({ map: t }), lam({ map: t })]);
        m.position.set(q.x - q.dz * (hw + 1.4), 0.35, q.z + q.dx * (hw + 1.4)); m.rotation.y = Math.atan2(q.dx, q.dz); scene.add(m);
      }
      // coconut palms and the odd mango tree lining the way, like any Kerala highway
      for (let u = 70; u < total; u += 11 + R2() * 12) for (const sd of [-1, 1]) { if (R2() < 0.35) continue; const q = at(u), o = hw + 5 + R2() * 6; const x = q.x - q.dz * o * sd, z = q.z + q.dx * o * sd; if (clearAt(x, z)) hwTrees.push([x, z, R2() * 6.28, 0.85 + R2() * 0.4]); }
      W.highways.push({ id: w.id, ml: w.ml, en: w.en, km: w.km, road, total, at, end: pts[pts.length - 1] });
    }
  }

  // ---- the countryside: paddy fields and village ponds on the open land around town ----
  const bsP = W.places.find(p => p.id === 'busstand'); const centre = bsP ? [bsP.x, bsP.z] : [town.spawn[0] * S, town.spawn[1] * S];
  // ---- boats: fishing vallams pulled up on the beach, kettuvallam houseboats on the backwater ----
  W.boats = [];
  { const wood = lam({ color: '#5a3a1e' }), thatch = lam({ color: '#c9a15a', side: THREE.DoubleSide }), rib = lam({ color: '#7a5530' });
    const paints = ['#1d5fa8', '#c1272d', '#118a7e', '#f2b134'].map(c => lam({ color: c }));
    const edge = (rv, x, z) => { let b = null; for (const sg of rv.segs) { const q = distSeg(x, z, sg); if (!b || q.d < b.d) b = { ...q, sg }; } const dx = x - b.cx, dz = z - b.cz, L = Math.hypot(dx, dz) || 1; return { ex: b.cx + dx / L * rv.hw, ez: b.cz + dz / L * rv.hw, nx: dx / L, nz: dz / L, tx: b.sg.dx, tz: b.sg.dz }; };
    const hull = (len, wid, h, mat) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(wid, h, len * 0.7), mat); b.position.y = h / 2; g.add(b);
      for (const k of [-1, 1]) { const tip = new THREE.Mesh(new THREE.ConeGeometry(wid / 2, len * 0.15, 4, 1), mat); tip.rotation.x = k * Math.PI / 2; tip.rotation.y = Math.PI / 4; tip.scale.set(1, 1, h / wid * 1.4); tip.position.set(0, h / 2, k * (len * 0.35 + len * 0.075)); g.add(tip);
        const prow = new THREE.Mesh(new THREE.BoxGeometry(0.12, h * 1.6, 0.12), mat); prow.position.set(0, h * 1.1, k * len * 0.48); prow.rotation.x = -k * 0.5; g.add(prow); }
      return g; };
    for (const rv of W.rivers) {
      if (rv.sea) { const bp = W.places.find(p => p.id === 'beach') || { x: 0, z: 0 };
        for (let i = 0; i < 6; i++) { const e = edge(rv, bp.x, bp.z); const along = (i - 2.5) * 14 + (R() - 0.5) * 5, up = 12 + R() * 22;
          const g = hull(9, 1.5, 0.75, paints[i % paints.length]); const x = e.ex + e.tx * along + e.nx * up, z = e.ez + e.tz * along + e.nz * up; g.position.set(x, 0.02, z); g.rotation.y = Math.atan2(e.nx, e.nz) + (R() - 0.5) * 0.4; g.rotation.z = (R() - 0.5) * 0.12; scene.add(g); addCollider(x, z, 0.8, 4.4, -g.rotation.y, 1); } }
      if (rv.lake) { const jp = W.places.find(p => p.id === 'jetty'); const e = jp ? edge(rv, jp.x, jp.z) : null;
        if (e) { const deck = new THREE.Mesh(new THREE.BoxGeometry(4, 0.25, 22), lam({ color: '#8b6b45' })); const a = Math.atan2(e.nx, e.nz); deck.position.set(e.ex - e.nx * 9, 0.55, e.ez - e.nz * 9); deck.rotation.y = a; scene.add(deck);
          for (let k = 0; k < 6; k++) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.6, 6), wood); post.position.set(e.ex - e.nx * (k * 4 - 1) + e.tx * 2 * (k % 2 ? 1 : -1), 0.1, e.ez - e.nz * (k * 4 - 1) + e.tz * 2 * (k % 2 ? 1 : -1)); scene.add(post); } }
        // kettuvallams: long hulls with curved thatch roofs, drifting slowly along the kayal
        for (let i = 0; i < 4; i++) { const sg = rv.segs[Math.min(rv.segs.length - 1, 1 + (i % (rv.segs.length - 1)))]; const t = sg.L * (0.2 + R() * 0.6), off = (R() - 0.5) * rv.hw;
          const g = hull(20, 3.6, 1.1, wood); const roof = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 12, 10, 1, true, -Math.PI / 2, Math.PI), thatch); roof.rotation.x = Math.PI / 2; roof.rotation.z = Math.PI / 2; roof.rotation.order = 'ZXY'; roof.position.y = 1.5; roof.scale.set(1, 1, 0.85); g.add(roof);
          for (let k = -2; k <= 2; k++) { const r2 = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.06, 4, 10, Math.PI), rib); r2.position.set(0, 1.5, k * 2.8); g.add(r2); }
          const x = sg.ax + sg.dx * t - sg.dz * off, z = sg.az + sg.dz * t + sg.dx * off; g.position.set(x, 0.1, z); g.rotation.y = Math.atan2(sg.dx, sg.dz); scene.add(g);
          W.boats.push({ g, x0: x, z0: z, dx: sg.dx, dz: sg.dz, ph: R() * 6.28, sp: 0.6 + R() * 0.6, span: Math.min(sg.L * 0.3, 120) }); } }
    }
  }
  const SP = buildSpot(town, W, scene, { occ, R }); W.spotScene = SP;
  W.paddyFactor = town.paddy ?? 1; W.tea = !!town.tea; W.rubber = !!town.rubber;
  const CS = buildCountryside(scene, W, { R, overlaps, occ, bigPlots, quality, centre }); W.country = CS;
  if (SP) { const up1 = CS.update; CS.update = (dt, t, ...a) => { up1(dt, t, ...a); SP.update(dt, t); }; }
  if (W.boats.length) { const up0 = CS.update; CS.update = (dt, t, ...a) => { up0(dt, t, ...a); for (const b of W.boats) { const u = Math.sin(t * 0.02 * b.sp + b.ph) * b.span; b.g.position.set(b.x0 + b.dx * u, 0.1 + Math.sin(t * 1.3 + b.ph) * 0.06, b.z0 + b.dz * u); b.g.rotation.z = Math.sin(t * 0.9 + b.ph) * 0.02; } }; }
  { const inRiv = W.inRiver; W.inRiver = (x, z, m = 0) => inRiv(x, z, m) || CS.inPond(x, z, m); }

  // ---- trees: coconut palms everywhere, mango/jack trees, banana groves ----
  const palms = [], trees = [], bananas = [];
  const { minX: bx0, maxX: bx1, minZ: bz0, maxZ: bz1 } = W.bounds;
  const tryPlace = (x, z, clear) => { if (W.roadDist(x, z).d < clear) return false; if (W.inRiver(x, z)) return false; if (overlaps(x, z, 1.2)) return false; for (const b of bigPlots) if (Math.hypot(b.x - x, b.z - z) < Math.max(b.w, b.d) / 2 + 2) return false; if (W.paddy) for (const [px, pz, pw, pd] of W.paddy) if (Math.abs(x - px) < pw / 2 && Math.abs(z - pz) < pd / 2) return false; return true; };
  const N = quality === 'low' ? 1400 : 2400;
  for (let i = 0; i < N; i++) {
    const x = lerp(bx0 - 150, bx1 + 150, R()), z = lerp(bz0 - 150, bz1 + 150, R());
    if (!tryPlace(x, z, 3.5)) continue; const k = R();
    if (k < 0.62) palms.push([x, z, R() * 6.28, 0.8 + R() * 0.5]); else if (k < 0.85) trees.push([x, z, R() * 6.28, 0.7 + R() * 0.6]); else bananas.push([x, z, R() * 6.28, 0.8 + R() * 0.4]);
  }
  // river banks are lined with palms
  for (const rv of W.rivers) for (const s of rv.segs) for (let t = 0; t < s.L; t += rv.sea ? 11 : 7) for (const side of [-1, 1]) { if (rv.sea) { const cx = s.ax + s.dx * t, cz = s.az + s.dz * t, px = cx - s.dz * side * (rv.hw + 30), pz = cz + s.dx * side * (rv.hw + 30); if (Math.hypot(px, pz) > Math.hypot(cx, cz) || Math.hypot(px, pz) > 2200) continue; } const off = rv.hw + (rv.sea ? 45 + R() * 30 : 4 + R() * 4); const x = s.ax + s.dx * t - s.dz * side * off, z = s.az + s.dz * t + s.dx * side * off; if (tryPlace(x, z, 3)) palms.push([x, z, R() * 6.28, 0.9 + R() * 0.4]); }
  palms.push(...CS.palms, ...hwTrees);
  W.palmG = palmGeometry(); W.treeG = treeGeometry();
  const vcMat = lam({ vertexColors: true, side: THREE.DoubleSide, map: foliageTex(), alphaTest: 0.45 }); W.folMat = vcMat;
  // leaves are lit the same from both sides (sun shines through them), so the back of a frond or a grass blade is never black
  vcMat.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize( vNormal );'); };
  // ground cover. A coarse mask marks bare ground (roads with their footpaths, buildings, plots, rivers) so
  // grass tufts only grow on open ground; a pool of tufts follows the player, so the ground near you is never a flat carpet.
  { const GC = 2, gx0 = bx0 - 160, gz0 = bz0 - 160, GWd = Math.ceil((bx1 - bx0 + 320) / GC), GHt = Math.ceil((bz1 - bz0 + 320) / GC); const bare = new Uint8Array(GWd * GHt);
    const mark = (x, z, r) => { const i0 = Math.max(0, Math.floor((x - r - gx0) / GC)), i1 = Math.min(GWd - 1, Math.floor((x + r - gx0) / GC)), j0 = Math.max(0, Math.floor((z - r - gz0) / GC)), j1 = Math.min(GHt - 1, Math.floor((z + r - gz0) / GC));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const cx = gx0 + (i + 0.5) * GC - x, cz = gz0 + (j + 0.5) * GC - z; if (cx * cx + cz * cz < r * r) bare[j * GWd + i] = 1; } };
    for (const r of W.roads) for (const sg of r.segs) for (let t = 0; t <= sg.L; t += 1.5) mark(sg.ax + sg.dx * t, sg.az + sg.dz * t, r.hw + 2.6);
    for (const rv of W.rivers) for (const sg of rv.segs) for (let t = 0; t <= sg.L; t += 2) mark(sg.ax + sg.dx * t, sg.az + sg.dz * t, rv.hw + 1);
    for (const o of occ) mark(o[0], o[1], o[2] + 0.4);
    for (const b of bigPlots) mark(b.x, b.z, Math.max(b.w, b.d) / 2 + 2);
    for (const p of W.places) if (p.w && p.d) mark(p.x, p.z, Math.max(p.w, p.d) / 2 + 1);
    W.bare = []; W.grassAt = (x, z) => { for (const b of W.bare) if ((x - b[0]) ** 2 + (z - b[1]) ** 2 < b[2] * b[2]) return false; const i = Math.floor((x - gx0) / GC), j = Math.floor((z - gz0) / GC); return i >= 0 && j >= 0 && i < GWd && j < GHt && !bare[j * GWd + i] && !CS.inPond?.(x, z, 1); };
    const cross = (w, h, rect, nq) => { const ps = []; for (let k = 0; k < nq; k++) { const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0); g.rotateY(k * Math.PI / nq + (k % 2) * 0.3); const n = g.attributes.normal; for (let j = 0; j < n.count; j++) n.setXYZ(j, 0, 1, 0); ps.push([g, '#ffffff', null, rect]); } return mergeColored(ps); };
    const NT = quality === 'low' ? 1800 : 3200, RAD = quality === 'low' ? 34 : 46;
    const tuftIM = new THREE.InstancedMesh(cross(0.9, 0.55, FOL.tuft, 2), vcMat, NT); tuftIM.count = 0; tuftIM.frustumCulled = false; tuftIM.receiveShadow = true; scene.add(tuftIM);
    const h2 = (i, j, k) => { let h = (i * 374761393 + j * 668265263 + k * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
    let lx = 1e9, lz = 1e9; const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), sc3 = new THREE.Vector3();
    W.groundTick = (x, z) => { if (Math.hypot(x - lx, z - lz) < 7) return; lx = x; lz = z; let n = 0; const S2 = 1.15, i0 = Math.floor((x - RAD) / S2), i1 = Math.floor((x + RAD) / S2), j0 = Math.floor((z - RAD) / S2), j1 = Math.floor((z + RAD) / S2);
      for (let j = j0; j <= j1 && n < NT; j++) for (let i = i0; i <= i1 && n < NT; i++) { if (h2(i, j, 1) > 0.55) continue; const px = (i + h2(i, j, 2)) * S2, pz = (j + h2(i, j, 3)) * S2; const dx = px - x, dz = pz - z; if (dx * dx + dz * dz > RAD * RAD || !W.grassAt(px, pz)) continue;
        const s = 0.5 + h2(i, j, 4) * 0.75; q.setFromAxisAngle(up, h2(i, j, 5) * 6.28); m4.compose(v.set(px, 0, pz), q, sc3.set(s, s * (0.75 + h2(i, j, 6) * 0.6), s)); tuftIM.setMatrixAt(n++, m4); }
      tuftIM.count = n; tuftIM.instanceMatrix.needsUpdate = true; };
    // chembarathi bushes in the yards around the houses
    const bushes = []; for (let i = 0; i < 9000 && bushes.length < (quality === 'low' ? 700 : 1600); i++) { const x = lerp(bx0 - 60, bx1 + 60, R()), z = lerp(bz0 - 60, bz1 + 60, R()); if (!W.grassAt(x, z) || W.grassAt(x + 4, z) && W.grassAt(x - 4, z) && W.grassAt(x, z + 4) && W.grassAt(x, z - 4)) continue; bushes.push([x, z, R() * 6.28, 0.7 + R() * 0.6]); }
    // coconut palms and the odd mango tree in every yard near you. Their places come from a hash of the ground,
    // so the same palm stands in the same yard every time you pass, but only the ones near you cost anything to draw.
    { const NP = quality === 'low' ? 260 : 420, NTr = quality === 'low' ? 70 : 120, RR = quality === 'low' ? 105 : 140, CEL = 8.5;
      const pIM = new THREE.InstancedMesh(W.palmG, vcMat, NP), tIM = new THREE.InstancedMesh(W.treeG, vcMat, NTr);
      for (const im of [pIM, tIM]) { im.count = 0; im.frustumCulled = false; im.castShadow = true; im.receiveShadow = true; scene.add(im); }
      const yard = (x, z) => W.grassAt(x, z) && W.grassAt(x + 1.6, z) && W.grassAt(x - 1.6, z) && W.grassAt(x, z + 1.6) && W.grassAt(x, z - 1.6) && !(W.grassAt(x + 8, z) && W.grassAt(x - 8, z) && W.grassAt(x, z + 8) && W.grassAt(x, z - 8));
      // the same yard palms for the real map, over the whole town at once
      W.yardTrees = (x0, z0, x1, z1, max = 30000) => { const out = []; for (let j = Math.floor(z0 / CEL); j <= Math.floor(z1 / CEL) && out.length < max; j++) for (let i = Math.floor(x0 / CEL); i <= Math.floor(x1 / CEL); i++) { const hp = h2(i, j, 11); if (hp > 0.62) continue; const px = (i + 0.15 + h2(i, j, 12) * 0.7) * CEL, pz = (j + 0.15 + h2(i, j, 13) * 0.7) * CEL; if (!yard(px, pz)) continue; out.push([px, pz, 0, hp < 0.5 ? 0.75 + h2(i, j, 14) * 0.45 : 0.6 + h2(i, j, 14) * 0.4, hp < 0.5]); } return out; };
      let ax = 1e9, az = 1e9; W.nearTrees = [];
      const tick0 = W.groundTick; W.groundTick = (x, z) => { tick0(x, z); if (Math.hypot(x - ax, z - az) < 14) return; ax = x; az = z; let np = 0, nt = 0; W.nearTrees = [];
        const i0 = Math.floor((x - RR) / CEL), i1 = Math.floor((x + RR) / CEL), j0 = Math.floor((z - RR) / CEL), j1 = Math.floor((z + RR) / CEL);
        for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const hp = h2(i, j, 11); if (hp > 0.62) continue; const px = (i + 0.15 + h2(i, j, 12) * 0.7) * CEL, pz = (j + 0.15 + h2(i, j, 13) * 0.7) * CEL; const dx = px - x, dz = pz - z; if (dx * dx + dz * dz > RR * RR || !yard(px, pz)) continue;
          const isPalm = hp < 0.5, s = isPalm ? 0.75 + h2(i, j, 14) * 0.45 : 0.6 + h2(i, j, 14) * 0.4; q.setFromAxisAngle(up, h2(i, j, 15) * 6.28); m4.compose(v.set(px, 0, pz), q, sc3.set(s, s, s));
          if (isPalm && np < NP) { pIM.setMatrixAt(np++, m4); W.nearTrees.push([px, pz, 0.3]); } else if (!isPalm && nt < NTr) { tIM.setMatrixAt(nt++, m4); W.nearTrees.push([px, pz, 0.45]); } }
        pIM.count = np; tIM.count = nt; pIM.instanceMatrix.needsUpdate = tIM.instanceMatrix.needsUpdate = true; }; }
    inst(bushes, cross(1.6, 1.4, FOL.bush, 3), vcMat, (t, o) => { o.position.set(t[0], 0, t[1]); o.rotation.set(0, t[2], 0); o.scale.setScalar(t[3]); }, false); }
  // trees in 200 m blocks, each block its own batch: the phone skips blocks behind the camera or far in the haze
  W.treeChunks = W.treeChunks || [];
  const placeTrees = (list, geo) => { const cells = new Map(); for (const t of list) { const k = Math.floor(t[0] / 200) + ',' + Math.floor(t[1] / 200); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(t); }
    for (const part of cells.values()) { const im = inst(part, geo, vcMat, (t, o) => { o.position.set(t[0], 0, t[1]); o.rotation.set(0, t[2], 0); o.scale.setScalar(t[3]); }); if (!im) continue; im.computeBoundingSphere?.(); im.frustumCulled = true; let cx = 0, cz = 0; for (const t of part) { cx += t[0]; cz += t[1]; } W.treeChunks.push({ im, x: cx / part.length, z: cz / part.length }); } };
  placeTrees(palms, W.palmG); placeTrees(trees, W.treeG); placeTrees(bananas, bananaGeometry());
  W.mapTrees = { palms, trees }; // for the real map
  for (const t of palms) addCollider(t[0], t[1], 0.3, 0.3, 0, 8);
  for (const t of trees) addCollider(t[0], t[1], 0.5, 0.5, 0, 8);

  // ---- distant hills (Western Ghats / Attappadi) ----
  const hillMat = lam(G.q === 'low' ? { color: '#b8d4a4', flatShading: true, fog: false } : { color: '#b8d4a4', map: (() => { const t = forestTex().clone(); t.repeat.set(26, 10); t.needsUpdate = true; return t; })(), fog: false, roughness: 1 });
  W.hillMat = hillMat;
  // keep hills off the playable town: push each one outward until no road, river or place sits under it
  const keyPts = [];
  for (const r of [...W.roads, ...W.rivers]) for (const sg of r.segs) for (let t = 0; t <= sg.L; t += 20) keyPts.push([sg.ax + sg.dx * t, sg.az + sg.dz * t]);
  for (const pl of W.places) if (pl.kind !== 'view') keyPts.push([pl.x, pl.z]);
  const cx0 = (bx0 + bx1) / 2, cz0 = (bz0 + bz1) / 2;
  for (const h of town.hills) {
    let hx = h[0] * S, hz = h[1] * S; const rad = h[2] * S * 2 * 1.15 + 25;
    let dx = hx - cx0, dz = hz - cz0; const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
    for (let k = 0; k < 60 && h[2] >= 100 && keyPts.some(q => Math.hypot(q[0] - hx, q[1] - hz) < rad); k++) { hx += dx * 25; hz += dz * 25; }
    h.wx = hx; h.wz = hz;
  }
  for (const { 0: _hx, 1: _hz, 2: hr, wx, wz } of town.hills) {
    const hx = wx / S, hz = wz / S;
    const g = new THREE.IcosahedronGeometry(1, G.q === 'low' ? 3 : 5); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = 1 + 0.12 * Math.sin(x * 4.1 + z * 3.3) + 0.08 * Math.sin(x * 9.7 - z * 7.1); p.setXYZ(i, x * n, Math.max(0, y) * 0.42 * n, z * n); }
    g.computeVertexNormals(); if (G.q !== 'low') smoothNormals(g); const m = new THREE.Mesh(g, hillMat); m.scale.setScalar(hr * S * 2); m.position.set(hx * S, -2, hz * S); scene.add(m);
  }

  // ---- sky dome ----
  const skyU = { top: { value: col('#4a90d9') }, bottom: { value: col('#cfe8f5') } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 32, 16), skyMaterial(skyU));
  sky.renderOrder = -1; scene.add(sky); W.sky = sky; W.skyU = skyU;

  W.spawn = [town.spawn[0] * S, town.spawn[1] * S, town.spawn[2]];
  if (town.id === 'mannarkkad') { // the town in its season: Christmas stars on the shopfronts, bunting over the main roads near the stand, sevens flex boards
    const bs = W.places.find(p => p.id === 'busstand') || { x: 0, z: 0 };
    // star lanterns (nakshatram) hanging at shop fronts, lit at night
    const starShape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.2 : 0.48; const px = Math.cos(a) * r, py = Math.sin(a) * r; if (i) starShape.lineTo(px, py); else starShape.moveTo(px, py); }
    const starG = new THREE.ExtrudeGeometry(starShape, { depth: 0.12, bevelEnabled: false }); starG.translate(0, 0, -0.06);
    const SC = ['#ff3b3b', '#ffd23f', '#3ad7ff', '#ff7ad9', '#ffffff', '#7dff7a'].map(c => new THREE.MeshBasicMaterial({ color: c }));
    const tailM = new THREE.MeshBasicMaterial({ color: '#fff2b0', side: THREE.DoubleSide }); W.stars = [];
    W.shops.filter((s, i) => i % 2 === 0 && s.door).slice(0, 80).forEach((s, i) => { const ox = s.x - s.door[0], oz = s.z - s.door[1], L = Math.hypot(ox, oz) || 1; const st = new THREE.Group(); st.add(new THREE.Mesh(starG, SC[i % SC.length]));
      for (const k of [-0.12, 0.12]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.7), tailM); t.position.set(k, -0.75, 0); st.add(t); }
      st.position.set(s.door[0] + ox / L * 1.4, 3.1, s.door[1] + oz / L * 1.4); st.rotation.y = s.rot; st.scale.setScalar(1.8); scene.add(st); W.stars.push(st); });
    // bunting strung across the main roads around the bus stand
    const pos = [], col = [], rope = []; const BC = ['#e63946', '#ffd23f', '#2a9d8f', '#3a86ff', '#ffffff', '#f77f00'].map(c => new THREE.Color(c));
    for (const r of W.roads) { if (!r.main || r.highway || !r.gpts) continue; let acc = 0, next = 10;
      for (let i = 1; i < r.gpts.length; i++) { const [ax, az] = r.gpts[i - 1], [bx, bz] = r.gpts[i]; const sl = Math.hypot(bx - ax, bz - az); if (!sl) continue;
        while (next <= acc + sl) { const t = (next - acc) / sl, cx = ax + (bx - ax) * t, cz = az + (bz - az) * t; next += 16; if (Math.hypot(cx - bs.x, cz - bs.z) > 140) continue;
          const nx = -(bz - az) / sl, nz = (bx - ax) / sl, half = r.hw + 1.2, N = 14; let px = 0, pz = 0, py = 0;
          for (let k = 0; k <= N; k++) { const u = k / N * 2 - 1, x = cx + nx * half * u, z = cz + nz * half * u, y = 5.6 - (1 - u * u) * 0.8; if (k) { rope.push(px, py, pz, x, y, z); const c = BC[k % BC.length]; const mx = (px + x) / 2, mz = (pz + z) / 2; pos.push(px, py, pz, x, y, z, mx, Math.min(py, y) - 0.45, mz); for (let q = 0; q < 3; q++) col.push(c.r, c.g, c.b); } px = x; py = y; pz = z; } }
        acc += sl; } }
    if (pos.length) { const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); scene.add(new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
      const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rope, 3)); scene.add(new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: '#333333' }))); }
    // sevens flex boards at the roadside near the stand, the way every tournament fills the town
    const ft = boardTexture('MANNARKKAD SEVENS • JAN 9', 'മണ്ണാർക്കാട് സെവൻസ് • 20 ടീമുകൾ • ഗ്രൗണ്ടിൽ വോട്ട് ചെയ്യൂ', '#b3121b', '#ffffff', { style: 'band', band: '#ffd23f' }); let placed = 0;
    for (const r of W.roads) { if (placed >= 5 || !r.main || r.highway || !r.gpts) continue; for (let i = 1; i < r.gpts.length && placed < 5; i += 3) { const [ax, az] = r.gpts[i - 1], [bx, bz] = r.gpts[i]; const sl = Math.hypot(bx - ax, bz - az); if (sl < 8) continue; const cx = (ax + bx) / 2, cz = (az + bz) / 2; const d = Math.hypot(cx - bs.x, cz - bs.z); if (d < 25 || d > 220) continue;
        const nx = -(bz - az) / sl, nz = (bx - ax) / sl, fx = cx + nx * (r.hw + 2.6), fz = cz + nz * (r.hw + 2.6); if (W.shops.some(s => Math.hypot(s.x - fx, s.z - fz) < 5) || W.roadDist(fx, fz).d < 1.5) continue;
        const th = Math.atan2(nx, nz); const b = twoSidedBoard(6, 1.6, ft, W.nightMats); b.position.set(fx, 3.4, fz); b.rotation.y = th; scene.add(b);
        for (const k of [-2.6, 2.6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6), lam({ color: '#5a5a5a' })); p.position.set(fx + (bx - ax) / sl * k, 1.3, fz + (bz - az) / sl * k); scene.add(p); }
        addCollider(fx, fz, 2.8, 0.25, -th, 4); placed++; } }
  }
  W.paths = W.roads.filter(r => !r.highway).map(r => ({ id: r.id, main: r.main, lane: !!r.lane, hw: r.hw, pts: r.gpts, segs: r.segs, L: r.segs.reduce((a, s) => a + s.L, 0) }));
  return W;
}

// ---------- vehicles & characters ----------
export function makeBus(livery, route) {
  const [c1, c2] = livery;
  // the pack's city bus (Quaternius, CC0), painted as a KSRTC or a private bus, with its route board
  const ksrtc = c1 === '#b3001b' && c2 === '#ffe27a';
  const qb = qVehicle('Bus', 11, ksrtc ? { Bottom: '#b3001b', Top: '#f3ecd6', Material: '#151515', Bumper: '#f2c230', Windows: '#22303c', Lights: '#fff3c4', Details: '#2a2a2a' } : { Bottom: c1, Top: c2 === '#ffffff' ? '#f6f3ea' : c2, Material: '#151515', Bumper: '#d9d9d9', Windows: '#22303c', Lights: '#fff3c4', Details: '#2a2a2a' });
  if (qb) {
    qb.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(qb); const top = bb.max.y, front = bb.max.z;
    const tex = boardTexture(route, '', '#111', '#ffd60a', { w: 512, h: 96 });
    const rb = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.34), new THREE.MeshBasicMaterial({ map: tex })); rb.position.set(0, top - 0.32, front + 0.03); qb.add(rb);
    if (!ksrtc) { const side = boardTexture(route, '', '#ffffff', c1, { w: 512, h: 96 }); for (const sx of [-1, 1]) { const sb = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.42), new THREE.MeshBasicMaterial({ map: side })); sb.position.set(sx * (bb.max.x + 0.02), top - 0.25, 1.2); sb.rotation.y = sx * Math.PI / 2; qb.add(sb); } }
    return qb;
  }
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.6, 11), lam({ color: c1 })); body.position.y = 1.85; body.castShadow = true; g.add(body);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.35, 11.02), lam({ color: c2 })); stripe.position.y = 1.15; g.add(stripe);
  const win = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.9, 9.6), phong({ color: '#1c2833', shininess: 80 })); win.position.set(0, 2.45, -0.3); g.add(win);
  const ws = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.2, 0.1), phong({ color: '#2c3e50', shininess: 100 })); ws.position.set(0, 2.35, 5.52); g.add(ws);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.2, 10.4), lam({ color: '#eeeeee' })); roof.position.y = 3.25; g.add(roof);
  const tex = boardTexture(route, '', '#111', '#ffd60a', { w: 512, h: 96 });
  const rb = new THREE.Mesh(new THREE.PlaneGeometry(2, 0.38), new THREE.MeshBasicMaterial({ map: tex })); rb.position.set(0, 3.0, 5.56); g.add(rb);
  const wg = new THREE.CylinderGeometry(0.55, 0.55, 0.4, 12); wg.rotateZ(Math.PI / 2); const wm = lam({ color: '#1a1a1a' });
  for (const [x, z] of [[-1.1, 3.6], [1.1, 3.6], [-1.1, -3.4], [1.1, -3.4]]) { const w = new THREE.Mesh(wg, wm); w.position.set(x, 0.55, z); g.add(w); }
  for (const x of [-0.8, 0.8]) { const hl = new THREE.Mesh(new THREE.CircleGeometry(0.16, 10), new THREE.MeshBasicMaterial({ color: '#fff6d0' })); hl.position.set(x, 0.95, 5.52); g.add(hl); }
  return g;
}

// a steering wheel the driver holds; turns with the steering
function addSteerWheel(g, x, y, z, r, tilt, c) {
  const m = phong({ color: c, shininess: 40 });
  const col = new THREE.Group(); col.position.set(x, y, z); col.rotation.x = tilt; g.add(col);
  const sw = new THREE.Group(); col.add(sw);
  sw.add(new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.11, 8, 28), m));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.28, r * 0.28, r * 0.18, 12).rotateX(Math.PI / 2), m); sw.add(hub);
  for (const a of [Math.PI / 2 + 0.0, Math.PI * 7 / 6, -Math.PI / 6]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(r * 0.9, r * 0.12, r * 0.06), m); sp.position.set(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, 0); sp.rotation.z = a; sw.add(sp); }
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.08, r * 0.08, 0.5, 6).rotateX(Math.PI / 2), m); shaft.position.z = 0.25; col.add(shaft);
  g.userData.steer = sw; g.userData.steerAxis = 'z';
}
// a handlebar (bike, auto) that turns around its stem
function addBar(g, x, y, z, w, mirrors, c) {
  const bar = new THREE.Group(); bar.position.set(x, y, z); g.add(bar);
  const dark = lam({ color: '#2a2a2a' }), grip = lam({ color: '#111' }), chrome = phong({ color: '#c9ced6', shininess: 120 });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, w, 8).rotateZ(Math.PI / 2), chrome); bar.add(rod);
  for (const sx of [-1, 1]) { const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.13, 8).rotateZ(Math.PI / 2), grip); gr.position.x = sx * (w / 2 - 0.06); bar.add(gr);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.025), chrome); lever.position.set(sx * (w / 2 - 0.12), -0.01, 0.06); bar.add(lever);
    if (mirrors) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.22, 5), chrome); st.position.set(sx * (w / 2 - 0.16), 0.11, -0.02); st.rotation.z = -sx * 0.25; bar.add(st); const mi = new THREE.Mesh(new THREE.CircleGeometry(0.05, 12), phong({ color: '#a7c4d8', shininess: 150, side: THREE.DoubleSide })); mi.position.set(sx * (w / 2 - 0.13), 0.23, -0.02); bar.add(mi); } }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 8), dark); stem.position.y = -0.17; bar.add(stem);
  const meter = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 14).rotateX(Math.PI / 2 - 0.5), phong({ color: '#0d1b2a', emissive: '#0b2a40' })); meter.position.set(0, 0.04, 0.03); bar.add(meter);
  g.userData.steer = bar; g.userData.steerAxis = 'y';
}
const wheelGeo = (r, w) => { const g = new THREE.CylinderGeometry(r, r, w, 12); g.rotateZ(Math.PI / 2); return g; };
const tyreMat = lam({ color: '#161616' });
export const VEHICLES = {
  auto: { ml: 'ഓട്ടോ', maxF: 17, maxR: 5, acc: 9, brake: 18, turn: 2.4, r: 1.3, seat: [0, 0.75, 0.25], len: 2.7, sound: 'auto' },
  car: { ml: 'കാർ', maxF: 34, maxR: 8, acc: 13, brake: 24, turn: 1.9, r: 1.6, seat: [-0.38, 0.55, 0.0], len: 4, sound: 'car' },
  bike: { ml: 'ബൈക്ക്', maxF: 30, maxR: 3, acc: 15, brake: 22, turn: 2.6, r: 0.9, seat: [0, 0.98, -0.12], len: 1.9, sound: 'bike' },
  jeep: { ml: 'ജീപ്പ്', maxF: 26, maxR: 7, acc: 11, brake: 20, turn: 1.8, r: 1.7, seat: [-0.45, 0.95, -0.1], len: 3.9, sound: 'car' },
  bus: { ml: 'ബസ്', maxF: 21, maxR: 4, acc: 4.5, brake: 13, turn: 0.95, r: 1.5, seat: [-0.75, 1.25, 4.35], len: 11, sound: 'bus', long: [-4.2, -1.4, 1.4, 4.2] },
};
// how each vehicle is steered: a steering wheel (car, jeep, bus) or a handlebar (auto, bike)
export const STEER = { car: { grip: 'wheel', max: 1.9 }, jeep: { grip: 'wheel', max: 1.9 }, bus: { grip: 'wheel', max: 2.6 }, auto: { grip: 'bar', max: 0.6 }, bike: { grip: 'bar', max: 0.55 } };
export function makeVehicle(type, color) {
  if (type === 'bus') {
    const g = makeBus([color || '#0077b6', '#ffffff'], 'മണ്ണാർക്കാട്'); g.userData.wheels = []; g.userData.front = [];
    g.children.forEach(m => { if (m.geometry?.type === 'CylinderGeometry' && m.position.y < 0.6) { g.userData.wheels.push(m); if (m.position.z > 0) g.userData.front.push(m); } });
    // dashboard, driver seat and a big flat bus steering wheel
    const dash = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.5, 0.5), lam({ color: '#2b2b2b' })); dash.position.set(0, 1.35, 5.15); g.add(dash);
    const seatM = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.55), lam({ color: '#7a2a2a' })); seatM.position.set(-0.75, 1.2, 4.3); g.add(seatM);
    addSteerWheel(g, -0.75, 1.72, 4.88, 0.27, 1.05, '#151515');
    return g;
  }
  const g = new THREE.Group(); const L = (c) => lam({ color: c }); const P = (c) => G.q === 'low' ? lam({ color: c, shininess: 90 }) : lam({ color: c, roughness: 0.28, metalness: 0.25, envMapIntensity: 1.3 }); // glossy paint that catches the sky
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  g.userData.wheels = []; g.userData.front = [];
  const wheel = (r, w, x, y, z) => { const m = add(wheelGeo(r, w), tyreMat, x, y, z); g.userData.wheels.push(m); return m; };
  if (type === 'auto') {
    const body = color || '#f6c90e';
    // one curved body shell (side profile pulled across), an arched black hood, like a Kerala auto
    const side = (pts, w, mat, y0 = 0) => { const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) sh.lineTo(p[0], p[1]); const geo = new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2, steps: 1 }); geo.rotateY(-Math.PI / 2); geo.translate(w / 2, y0, 0); geo.computeVertexNormals(); return add(geo, mat, 0, 0, 0); };
    side([[-1.2, 0.32], [-1.2, 1.02], [0.55, 1.02], [0.95, 0.98], [1.3, 0.78], [1.36, 0.45], [1.15, 0.32]], 1.28, P(body));
    side([[0.5, 0.98], [0.95, 0.94], [1.28, 0.76], [1.32, 0.6], [0.5, 0.6]], 1.32, P('#' + new THREE.Color(body).multiplyScalar(0.62).getHexString()));
    const hood = new THREE.CylinderGeometry(0.7, 0.7, 2.25, 18, 1, true, -Math.PI / 2, Math.PI); hood.rotateX(-Math.PI / 2); hood.scale(1, 0.55, 1);
    const hm = add(hood, lam({ color: '#141414', side: THREE.DoubleSide }), 0, 1.6, -0.18); hm.castShadow = true;
    add(new THREE.BoxGeometry(1.36, 0.62, 0.06), L('#141414'), 0, 1.33, -1.28);
    for (const x of [-0.66, 0.66]) { add(new THREE.BoxGeometry(0.05, 0.62, 0.05), L('#141414'), x, 1.33, 0.85); add(new THREE.BoxGeometry(0.05, 0.62, 0.05), L('#141414'), x, 1.33, -0.5); }
    add(new THREE.BoxGeometry(1.32, 0.06, 0.12), L('#d9d9d9'), 0, 0.42, 1.38);
    const ws = add(new THREE.BoxGeometry(1.2, 0.62, 0.04), phong({ color: '#9ecae1', transparent: true, opacity: 0.45 }), 0, 1.34, 0.9); ws.rotation.x = -0.12;
    add(new THREE.BoxGeometry(1.36, 0.08, 0.6), L('#111'), 0, 1.06, -0.2);
    g.userData.front.push(wheel(0.3, 0.2, 0, 0.3, 1.05)); wheel(0.3, 0.2, -0.62, 0.3, -0.75); wheel(0.3, 0.2, 0.62, 0.3, -0.75);
    addBar(g, 0, 1.12, 0.72, 0.72, false, '#222');
    add(new THREE.CircleGeometry(0.12, 10), new THREE.MeshBasicMaterial({ color: '#fff7c2' }), 0, 0.85, 1.41);
  } else if (type === 'car') {
    // a rounded hatchback: one curved body shell, a tinted glass cabin with a painted roof and pillars, dark wheel arches
    const c = color || '#d62828', dk = '#' + new THREE.Color(c).multiplyScalar(0.5).getHexString();
    const ext = (pts, w, mat) => { const sh = new THREE.Shape(); pts.forEach(([u, v], k) => k ? sh.lineTo(u, v) : sh.moveTo(u, v)); const geo = new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3 }); geo.rotateY(-Math.PI / 2); geo.translate(w / 2, 0, 0); geo.computeVertexNormals(); return add(geo, mat, 0, 0, 0); };
    ext([[-1.9, 0.36], [-1.92, 0.92], [-1.55, 1.0], [1.25, 0.98], [1.88, 0.8], [1.92, 0.5], [1.8, 0.36]], 1.62, P(c));
    const gl = phong({ color: '#1c2a36', shininess: 140, specular: '#9fc3e1', transparent: true, opacity: 0.88 });
    ext([[-1.5, 0.98], [-1.22, 1.46], [0.3, 1.48], [0.92, 0.98]], 1.48, gl);
    const roof = add(new THREE.BoxGeometry(1.5, 0.07, 1.42), P(c), 0, 1.53, -0.45); roof.castShadow = true;
    for (const x of [-0.76, 0.76]) { add(new THREE.BoxGeometry(0.06, 0.5, 0.1), P(c), x, 1.24, -0.42); add(new THREE.BoxGeometry(0.06, 0.06, 2.2), P(c), x, 0.99, -0.3); }
    for (const z of [1.25, -1.25]) for (const x of [-0.82, 0.82]) add(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 14, 1, true, 0, Math.PI).rotateZ(Math.PI / 2), lam({ color: dk, side: THREE.DoubleSide }), x, 0.36, z);
    for (const [x, z] of [[-0.82, 1.25], [0.82, 1.25], [-0.82, -1.25], [0.82, -1.25]]) { const w = wheel(0.34, 0.24, x, 0.34, z); if (z > 0) g.userData.front.push(w); }
    add(new THREE.BoxGeometry(0.9, 0.16, 0.05), L('#1c1c1c'), 0, 0.62, 1.95);
    for (const zz of [1.96, -1.96]) add(new THREE.BoxGeometry(1.7, 0.14, 0.12), L('#2a2a2a'), 0, 0.42, zz);
    add(new THREE.BoxGeometry(1.5, 0.28, 0.4), L('#1b1b1b'), 0, 1.0, 0.62);
    addSteerWheel(g, -0.38, 1.12, 0.46, 0.19, 0.5, '#1b1b1b');
    for (const x of [-0.6, 0.6]) { add(new THREE.BoxGeometry(0.34, 0.12, 0.05), new THREE.MeshBasicMaterial({ color: '#fff8d8' }), x, 0.78, 1.95); add(new THREE.BoxGeometry(0.34, 0.11, 0.05), new THREE.MeshBasicMaterial({ color: '#c1121f' }), x, 0.82, -1.95); }
  } else if (type === 'bike') {
    // a commuter bike: round tank, long black seat, side panel, engine, forks, mudguards and a silver exhaust
    const c = color || '#1d3557', dk = '#' + new THREE.Color(c).multiplyScalar(0.6).getHexString(), chrome = lam({ color: '#c9ccd1', roughness: 0.3, metalness: 0.6 });
    const tank = add(new THREE.SphereGeometry(1, 14, 10), P(c), 0, 0.98, 0.18); tank.scale.set(0.2, 0.15, 0.34);
    const seatG = new THREE.CapsuleGeometry(0.12, 0.55, 4, 10); seatG.rotateX(Math.PI / 2); const st = add(seatG, L('#151515'), 0, 0.98, -0.38); st.scale.set(1, 0.55, 1);
    add(new THREE.BoxGeometry(0.34, 0.24, 0.5), P(c), 0, 0.76, -0.42);
    add(new THREE.BoxGeometry(0.28, 0.32, 0.42), L('#4a4d52'), 0, 0.52, 0.04);
    add(new THREE.BoxGeometry(0.1, 0.1, 1.1), L('#2a2a2a'), 0, 0.55, -0.1);
    for (const sx of [-0.09, 0.09]) { const f = add(new THREE.CylinderGeometry(0.025, 0.025, 0.85, 6), chrome, sx, 0.72, 0.64); f.rotation.x = 0.35; }
    const hl = add(new THREE.CylinderGeometry(0.1, 0.09, 0.1, 12).rotateX(Math.PI / 2), P(dk), 0, 1.08, 0.66);
    for (const [z, r] of [[0.72, 0.36], [-0.62, 0.36]]) { const mg = add(new THREE.CylinderGeometry(r, r, 0.14, 12, 1, true, -Math.PI * 0.15, Math.PI * 0.75).rotateZ(Math.PI / 2), lam({ color: c, side: THREE.DoubleSide }), 0, 0.32, z); mg.rotation.y = z > 0 ? 0 : Math.PI; }
    const ex = add(new THREE.CylinderGeometry(0.05, 0.06, 0.8, 8).rotateX(Math.PI / 2), chrome, 0.17, 0.4, -0.45); ex.rotation.x = 0.12;
    addBar(g, 0, 1.2, 0.5, 0.78, true, c);
    g.userData.front.push(wheel(0.32, 0.12, 0, 0.32, 0.72)); wheel(0.32, 0.12, 0, 0.32, -0.62);
    add(new THREE.CircleGeometry(0.08, 10), new THREE.MeshBasicMaterial({ color: '#fff7c2' }), 0, 1.08, 0.715);
  } else { // jeep: the Kerala hill jeep, low bonnet, high tub, flared arches, canvas hood
    const c = color || '#386641', dk = '#' + new THREE.Color(c).multiplyScalar(0.55).getHexString();
    const sh = new THREE.Shape(); [[-1.85, 0.5], [-1.85, 1.32], [0.32, 1.32], [0.42, 1.2], [1.8, 1.12], [1.9, 0.95], [1.9, 0.55], [1.8, 0.5]].forEach(([u, v], i) => i ? sh.lineTo(u, v) : sh.moveTo(u, v));
    const bg = new THREE.ExtrudeGeometry(sh, { depth: 1.62, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 }); bg.rotateY(-Math.PI / 2); bg.translate(0.81, 0, 0); bg.computeVertexNormals(); add(bg, P(c), 0, 0, 0);
    for (const z of [1.2, -1.2]) for (const x of [-0.84, 0.84]) add(new THREE.CylinderGeometry(0.56, 0.56, 0.34, 14, 1, true, 0, Math.PI).rotateZ(Math.PI / 2), lam({ color: dk, side: THREE.DoubleSide }), x, 0.5, z);
    add(new THREE.BoxGeometry(1.1, 0.42, 0.06), L('#1c1c1c'), 0, 0.88, 1.97);
    for (let i = -3; i <= 3; i++) add(new THREE.BoxGeometry(0.05, 0.34, 0.04), L('#8d9196'), i * 0.14, 0.88, 2.0);
    add(new THREE.BoxGeometry(1.9, 0.12, 0.16), L('#2b2b2b'), 0, 0.55, 2.0);
    const hood = new THREE.CylinderGeometry(0.84, 0.84, 2.0, 16, 1, true, -Math.PI / 2, Math.PI); hood.rotateX(-Math.PI / 2); hood.scale(1, 0.5, 1);
    add(hood, lam({ color: '#d6ccaa', side: THREE.DoubleSide }), 0, 1.82, -0.78);
    add(new THREE.BoxGeometry(1.68, 0.5, 0.05), lam({ color: '#c9bf9c' }), 0, 1.57, -1.78);
    const fw = add(new THREE.BoxGeometry(1.6, 0.55, 0.05), phong({ color: '#9ecae1', transparent: true, opacity: .4 }), 0, 1.6, 0.34); fw.rotation.x = -0.12;
    add(new THREE.CylinderGeometry(0.4, 0.4, 0.25, 12).rotateX(Math.PI / 2), tyreMat, 0, 1.0, -1.98);
    for (const [x, z] of [[-0.85, 1.2], [0.85, 1.2], [-0.85, -1.2], [0.85, -1.2]]) { const w = wheel(0.42, 0.3, x, 0.42, z); if (z > 0) g.userData.front.push(w); }
    add(new THREE.BoxGeometry(1.7, 0.3, 0.35), L('#2b2b2b'), 0, 1.3, 0.55);
    addSteerWheel(g, -0.45, 1.42, 0.36, 0.2, 0.6, '#1b1b1b');
    for (const x of [-0.6, 0.6]) add(new THREE.CircleGeometry(0.14, 10), new THREE.MeshBasicMaterial({ color: '#fff7c2' }), x, 1.0, 1.86);
  }
  return g;
}

export { SKIN, SHIRT, LOWER, TOPS, BOTTOMS, FEET, HAIR, normLook, lookKey, makeCharacter, animateCharacter, setGear, makeFood, holdFood, showHead } from './character.js';

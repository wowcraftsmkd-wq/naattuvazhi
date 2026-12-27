// Run Kerala Run: real-looking people from Mixamo (Adobe), each with its own textures, moved by Mixamo's motion-captured
// moves (fast run, running jump, slide, stumble, fall, cheer, idle, walk). Dressed for Kerala by the game: a folded mundu
// or a lungi in place of trousers, a kameez over churidar pants, shirt colours. Each person is one small file
// (models/mx/*.glb, 1.4 to 3 MB), loaded only when needed; everyone shares the one moves file.
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/gltf/GLTFLoader.js';
import { clone as skelClone } from '../vendor/gltf/SkeletonUtils.js';
import { clothSkirt } from '../js/character.js';

const BASE = '../models/mx/'; const VER = '1';
const HIPS = { brian: 99.16, timmy: 64.03, roth: 98.99, elizabeth: 99.97, martha: 97.76, joe: 99.57, jody: 93.83, bryce: 96.37 }, YBOT = 99.79;
// who wears what: hide = parts taken off, tint = colour on a part (the part's own texture shows through), skirt = cloth from the waist
export const MXP = {
  appu: { m: 'bryce', tint: { Shirt: '#c62828' }, hide: /Shorts/, skirt: ['mundu', { mundu: 'kasavu', folded: true }] },
  ammu: { m: 'jody', tint: { Shirt: '#9cc9ee', Zipper: '#9cc9ee', Pants: '#f6f6f2', Sneakers: '#1c1c1e' }, skirt: ['kameez', { c: '#9cc9ee', len: 0.5 }] }, // school churidar and black school shoes
  street: [
    { m: 'brian', tint: { Shirt: '#f5f5f0' }, hide: /Pants/, skirt: ['mundu', { mundu: 'lungi' }] },   // white shirt and a kalli mundu
    { m: 'elizabeth', tint: { Shirt: '#d9628f', Pants: '#f6f1e6' }, hide: /Heels/, sandal: '#6b4226', skirt: ['kameez', { c: '#d9628f', len: 0.5 }] }, // pink churidar, flat sandals
    { m: 'joe' },                                                                                     // office man
    { m: 'martha', tint: { Suit: '#7b2d8b' }, hide: /Pants|Heels/, sandal: '#3b2a20', skirt: ['saree', { c: '#7b2d8b', bd: '#f2c14e' }] }, // purple saree under a jacket
    { m: 'roth', tint: { Shirt: '#f3e9d2' }, hide: /Pants|Shoe/, sandal: '#7a5233', skirt: ['mundu', { mundu: 'kasavu' }] },  // set-mundu (kasavu) with a cream blouse
  ],
};
const loader = new GLTFLoader(); const SRC = {}, WAIT = {}; let MOVES = null; const CLIPS = {};
export const mxReady = name => !!SRC[name];
export const movesReady = () => !!MOVES;
export function loadMxMoves() { return new Promise(res => loader.load(BASE + 'moves.glb?v=' + VER, g => { MOVES = {}; for (const c of g.animations) MOVES[c.name] = c; res(true); }, undefined, () => res(false))); }
export function loadMx(name) {
  if (SRC[name]) return Promise.resolve(true); if (WAIT[name]) return WAIT[name];
  return (WAIT[name] = new Promise(res => loader.load(BASE + name + '.glb?v=' + VER, g => { SRC[name] = g.scene; res(true); }, undefined, () => res(false))));
}
// the moves fitted to one person's hip height (the moves were made on a figure with hips at 99.8 cm)
function clipsFor(name, pre, rest) {
  if (CLIPS[name]) return CLIPS[name]; const k = (HIPS[name] || YBOT) / YBOT; const out = {};
  for (const [n, c] of Object.entries(MOVES)) { const cc = c.clone(); for (const t of cc.tracks) t.name = t.name.replace(/^mixamorig\d*/, pre); for (const t of cc.tracks) if (/Hips\.position$/.test(t.name)) { const v = t.values = t.values.slice(); for (let i = 0; i < v.length; i += 3) { v[i] = rest.x; v[i + 1] *= k; v[i + 2] = rest.z; }  /* body stays over its own feet: no drift sideways or forward */ } out[n] = cc; }
  return (CLIPS[name] = out);
}
const LITE = () => globalThis.NV_LOOK !== 'natural';
// a part to be re-dyed keeps only a soft trace of its folds and stitching (stripes and denim go), so the new colour reads true
const SOFT = new Map();
function softMap(map) {
  if (!map || !map.image) return map; if (SOFT.has(map)) return SOFT.get(map);
  const im = map.image, w = Math.min(512, im.width || 512), c = document.createElement('canvas'); c.width = c.height = w; const x = c.getContext('2d'); x.drawImage(im, 0, 0, w, w);
  const d = x.getImageData(0, 0, w, w), p = d.data; for (let i = 0; i < p.length; i += 4) { const l = (p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11) / 255; const v = Math.round(255 * (0.82 + 0.18 * l)); p[i] = p[i + 1] = p[i + 2] = v; } x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.flipY = map.flipY; t.colorSpace = map.colorSpace; t.wrapS = map.wrapS; t.wrapT = map.wrapT; SOFT.set(map, t); return t;
}
const ONCE = { jump: 1, slide: 1, stumble: 1, fall: 1 };
// A mundu, lungi, saree or kameez made for this one person and skinned to their own skeleton, so it moves exactly with the hips
// and legs in every move (running, sliding, falling flat). It is shaped from the body itself: at each height and direction around
// the body it sits just outside the skin (and outside the trousers it replaces), and every cloth point takes its bone weights from
// the nearest body points, smoothed round each ring so the cloth between the legs shares both legs instead of tearing.
const CLOTH_BONES = ['Hips', 'Spine', 'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'RightUpLeg', 'RightLeg', 'RightFoot'];
const boneBase = n => n.replace(/^mixamorig\d*:?/, '').replace(/_\d+$/, '');
const toCloth = n => n === 'LeftToeBase' || n === 'LeftToe_End' ? 'LeftFoot' : n === 'RightToeBase' || n === 'RightToe_End' ? 'RightFoot' : /^Spine\d/.test(n) ? 'Spine' : CLOTH_BONES.includes(n) ? n : 'Hips';
function skinnedCloth(model, bones, cfg) {
  const [kind, o] = cfg.skirt; const proto = clothSkirt(kind, o); const mat = proto.material; proto.geometry.dispose();
  model.updateMatrixWorld(true);
  const cb = CLOTH_BONES.map(n => bones[n]); if (cb.some(b => !b)) return null; const ci = Object.fromEntries(CLOTH_BONES.map((n, i) => [n, i]));
  // body points in the rest pose, in the person's own space (metres), with their bone weights moved onto the cloth bones
  const P = [], W = []; const v = new THREE.Vector3();
  model.traverse(m => { if (!m.isSkinnedMesh || /Hair|Shoe|Sneaker|Heel|Tie|Belt|Zipper/i.test(m.name)) return; const g = m.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight; const n = g.attributes.position.count; const step = n > 9000 ? 2 : 1;
    for (let i = 0; i < n; i += step) { m.getVertexPosition(i, v); m.localToWorld(v); const w = new Float32Array(8); for (let k = 0; k < 4; k++) { const bw = sw.getComponent(i, k); if (!bw) continue; const bn = boneBase(m.skeleton.bones[si.getComponent(i, k)].name); w[ci[toCloth(bn)]] += bw; } P.push(v.x, v.y, v.z); W.push(w); } });
  const hipsY = bones.Hips.getWorldPosition(new THREE.Vector3()).y; const kneeY = bones.LeftLeg.getWorldPosition(new THREE.Vector3()).y; const ankY = bones.LeftFoot.getWorldPosition(new THREE.Vector3()).y;
  const cx = bones.Hips.getWorldPosition(new THREE.Vector3()).x, cz = bones.Hips.getWorldPosition(new THREE.Vector3()).z;
  const top = hipsY + (kind === 'kameez' ? 0.1 : 0.07); const bot = kind === 'kameez' ? kneeY + 0.05 : kind === 'saree' ? ankY + 0.02 : o.folded ? kneeY - 0.02 : ankY + 0.06;
  const RS = 32, HS = Math.max(8, Math.round((top - bot) / 0.045)); const nP = P.length / 3;
  // how far the body reaches from the middle, in each of RS directions, around each ring
  const R = []; for (let h = 0; h <= HS; h++) { const y = top - (top - bot) * h / HS; const r = new Float32Array(RS).fill(0.06);
    for (let i = 0; i < nP; i++) { const py = P[i * 3 + 1]; if (Math.abs(py - y) > 0.035) continue; const dx = P[i * 3] - cx, dz = P[i * 3 + 2] - cz; const d = Math.hypot(dx, dz); const a = ((Math.atan2(dx, dz) / (Math.PI * 2)) + 1) % 1; const j = Math.round(a * RS) % RS;
      for (const jj of [j - 1, j, j + 1]) { const q = (jj + RS) % RS; if (d > r[q]) r[q] = d; } }
    R.push(r); }
  // cloth hangs: below the widest ring it never pulls in tighter than a straight fall (a little taper for a mundu), the hem spreads a bit, the round is kept smooth
  for (let h = 1; h <= HS; h++) for (let j = 0; j < RS; j++) R[h][j] = Math.max(R[h][j], R[h - 1][j] * (kind === 'kameez' ? 1.0 : 0.985));
  for (let h = 0; h <= HS; h++) { for (let it = 0; it < 3; it++) { const r = R[h], c = Float32Array.from(r); for (let j = 0; j < RS; j++) r[j] = Math.max(c[j], (c[(j + RS - 1) % RS] + c[j] * 2 + c[(j + 1) % RS]) / 4); } }
  const pos = [], uv = [], sI = [], sW = [], idx = []; const gap = kind === 'kameez' ? 0.022 : 0.018;
  for (let h = 0; h <= HS; h++) { const t = h / HS, y = top - (top - bot) * t; for (let j = 0; j <= RS; j++) { const a = (j % RS) / RS * Math.PI * 2; const r = R[h][j % RS] + gap + (kind !== 'kameez' && !o.folded ? 0.02 * Math.max(0, (t - 0.8) / 0.2) : 0);
      const x = cx + r * Math.sin(a), z = cz + r * Math.cos(a) * (kind === 'kameez' ? 1 : 0.96); pos.push(x, y, z); uv.push(j / RS, 1 - t);
      // weights from the 10 nearest body points
      const best = []; for (let i = 0; i < nP; i++) { const d = (P[i * 3] - x) ** 2 + (P[i * 3 + 1] - y) ** 2 * 4 + (P[i * 3 + 2] - z) ** 2; if (best.length < 10) { best.push([d, i]); best.sort((p, q) => p[0] - q[0]); } else if (d < best[9][0]) { best[9] = [d, i]; best.sort((p, q) => p[0] - q[0]); } }
      const w = new Float32Array(8); for (const [d, i] of best) { const k = 1 / (Math.sqrt(d) + 0.01); for (let b = 0; b < 8; b++) w[b] += W[i][b] * k; }
      const tot = w.reduce((p, q) => p + q, 0) || 1; const hip = Math.max(0, 1 - t / 0.18); for (let b = 0; b < 8; b++) w[b] = w[b] / tot * (1 - hip); w[0] += hip; // waistband rides with the hips
      if (kind !== 'kameez' && !o.folded) { const av = 0.5 * t; for (const [l, r] of [[2, 5], [3, 6], [4, 7]]) { const m = (w[l] + w[r]) / 2; w[l] += (m - w[l]) * av; w[r] += (m - w[r]) * av; } } /* a long cloth swings as one piece with both legs, not stretched round each */
      if (kind === 'kameez') { const keep = 0.6; for (let b = 0; b < 8; b++) w[b] *= keep; w[0] += 1 - keep; } // a kameez panel lags the legs a little, as stiff cloth does
      sW.push(w); } }
  // smooth round each ring (the cloth between the legs shares both), more towards the hem
  const RW = RS + 1; const S1 = RS / 4, S2 = RS * 3 / 4; const slitRow = h => kind === 'kameez' && h / HS > 0.3; // a kameez is open at both sides below the hips
  for (let h = 0; h <= HS; h++) { const n = 2 + Math.round(6 * h / HS); for (let it = 0; it < n; it++) { const row = sW.slice(h * RW, h * RW + RW).map(w => Float32Array.from(w)); for (let j = 0; j < RS; j++) { const cut = slitRow(h); const a = cut && (j === S1 + 1 || j === S2 + 1) ? row[j] : row[(j + RS - 1) % RS], b = row[j], c = cut && (j === S1 || j === S2) ? row[j] : row[(j + 1) % RS]; const o2 = sW[h * RW + j]; for (let k = 0; k < 8; k++) o2[k] = (a[k] + b[k] * 2 + c[k]) / 4; } sW[h * RW + RS] = Float32Array.from(sW[h * RW]); } }
  const SI = [], SW = []; for (const w of sW) { const order = [...w.keys()].sort((p, q) => w[q] - w[p]).slice(0, 4); const tot = order.reduce((p, k) => p + w[k], 0) || 1; for (const k of order) { SI.push(k); SW.push(w[k] / tot); } }
  for (let h = 0; h < HS; h++) for (let j = 0; j < RS; j++) { if (slitRow(h + 1) && (j === S1 || j === S2)) continue; const a = h * RW + j, b = a + 1, c = a + RW, d = c + 1; idx.push(a, c, b, b, c, d); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(SW, 4)); geo.setIndex(idx); geo.computeVertexNormals();
  const m2 = LITE() ? new THREE.MeshLambertMaterial({ map: mat.map, color: mat.color, side: THREE.DoubleSide }) : mat;
  const mesh = new THREE.SkinnedMesh(geo, m2); mesh.castShadow = true; mesh.frustumCulled = false; mesh.name = 'cloth';
  const sk = new THREE.Skeleton(cb); // inverses from this rest pose
  mesh.bind(sk, new THREE.Matrix4()); return mesh;
}
// Flat Kerala chappals in place of high heels: a sole under each foot, from heel to toe, filled up to the sole of the person's own
// (heel-shaped) foot so they stand at the same height, with a strap over the toes; fixed to the foot bone so it steps with the foot.
function chappals(model, bones, color) {
  model.updateMatrixWorld(true); const v = new THREE.Vector3(); const out = [];
  const mat = LITE() ? new THREE.MeshLambertMaterial({ vertexColors: true }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  const strapM = LITE() ? new THREE.MeshLambertMaterial({ color: new THREE.Color(color).multiplyScalar(0.6) }) : new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.6), roughness: 0.7 });
  for (const side of ['Left', 'Right']) {
    const foot = bones[side + 'Foot']; if (!foot) continue; const pts = [];
    model.traverse(m => { if (!m.isSkinnedMesh || !m.visible) return; const g = m.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
      for (let i = 0; i < g.attributes.position.count; i++) { let w = 0; for (let k = 0; k < 4; k++) { const bn = boneBase(m.skeleton.bones[si.getComponent(i, k)].name); if (bn === side + 'Foot' || bn === side + 'ToeBase' || bn === side + 'Toe_End') w += sw.getComponent(i, k); } if (w > 0.5) { m.getVertexPosition(i, v); m.localToWorld(v); pts.push(v.clone()); } } });
    if (pts.length < 10) continue;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    const under = z => { let y = 1e9; for (const p of pts) if (Math.abs(p.z - z) < 0.02) y = Math.min(y, p.y); return y < 1e8 ? y : 0.02; }; // the foot's underside along its length
    const zb = z0 - 0.005, zt = z1 + 0.008, hb = Math.max(0.012, under(z0 + 0.03)), ht = Math.max(0.012, under(z1 - 0.03)), xm = (x0 + x1) / 2, hw = (x1 - x0) / 2 + 0.006;
    // a rounded sole outline (narrow heel, wider toes); its top follows the foot from heel to toe, darker at the edge
    const N = 24, P = [], C = [], I = []; const top = new THREE.Color(color).multiplyScalar(1.25), edge = new THREE.Color(color).multiplyScalar(0.55);
    for (let k = 0; k < N; k++) { const a = k / N * Math.PI * 2; const zz = (zb + zt) / 2 + Math.cos(a) * (zt - zb) / 2; const f = (zz - zb) / (zt - zb); const w = hw * (0.78 + 0.22 * Math.sin(Math.min(1, f * 1.3) * Math.PI / 2)); const xx = xm + Math.sin(a) * w; const hy = hb + (ht - hb) * Math.min(1, f * 1.15);
      P.push(xx, 0, zz, xx, hy, zz); C.push(edge.r, edge.g, edge.b, top.r, top.g, top.b); }
    P.push(xm, 0, (zb + zt) / 2, xm, (hb + ht) / 2, (zb + zt) / 2); C.push(edge.r, edge.g, edge.b, top.r, top.g, top.b); const cb = N * 2, ct = N * 2 + 1;
    for (let k = 0; k < N; k++) { const a = k * 2, b = ((k + 1) % N) * 2; I.push(a, b, a + 1, b, b + 1, a + 1, cb, b, a, ct, a + 1, b + 1); }
    // the centre of the top follows the arch too
    P[ct * 3 + 1] = Math.max(hb, ht) * 0.5 + Math.min(hb, ht) * 0.5;
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); geo.setIndex(I); geo.computeVertexNormals();
    const sole = new THREE.Mesh(geo, mat); sole.castShadow = true; model.add(sole);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 0.006, 0.014, 0.022), strapM); strap.position.set(xm, ht + 0.028, z1 - 0.055); strap.rotation.x = -0.25; model.add(strap);
    foot.attach(sole); foot.attach(strap); out.push(sole, strap);
  }
  return out;
}
export function makeMx(cfg) {
  const src = SRC[cfg.m]; if (!src || !MOVES) return null;
  const body = new THREE.Group(); const model = skelClone(src); body.add(model);
  // each Mixamo person names its bones with its own number (mixamorig1Hips, mixamorig7Hips…): the moves are renamed to match
  const bones = {}; let pre = 'mixamorig'; model.traverse(o => { if (!o.isBone) return; const m = o.name.match(/^(mixamorig\d*):?(.+)$/); if (!m) return; if (m[2] === 'Hips' && !bones.Hips) pre = m[1]; if (!bones[m[2]]) bones[m[2]] = o; });
  model.traverse(o => {
    if (!o.isMesh) return; o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false;
    if (cfg.hide && cfg.hide.test(o.name)) { o.visible = false; return; }
    const part = Object.keys(cfg.tint || {}).find(k => o.name.includes(k));
    let m = o.material; if (LITE() || part) { const nm = LITE() ? new THREE.MeshLambertMaterial({ map: m.map, color: m.color, alphaTest: m.alphaTest, side: m.side }) : m.clone(); if (part) { nm.color = new THREE.Color(cfg.tint[part]); nm.map = softMap(m.map); } o.material = nm; }
  });
  const u = body.userData; u.bones = { thigh_l: bones.LeftUpLeg, calf_l: bones.LeftLeg, foot_l: bones.LeftFoot, thigh_r: bones.RightUpLeg, calf_r: bones.RightLeg, foot_r: bones.RightFoot, pelvis: bones.Hips }; u.skirts = [];
  u.handR = bones.RightHand;
  if (cfg.sandal) chappals(model, bones, cfg.sandal);
  if (cfg.skirt) { const sk = skinnedCloth(model, bones, cfg); if (sk) { body.add(sk); u.cloth = sk; } }
  const mixer = new THREE.AnimationMixer(model); const acts = {};
  for (const [n, c] of Object.entries(clipsFor(cfg.m, pre, bones.Hips.position))) { const a = mixer.clipAction(c); if (ONCE[n]) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; } acts[n] = a; }
  u.mixer = mixer; u.acts = acts; u.mxp = true;
  return body;
}
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const FIT = { jump: 0.85, slide: 0.95, stumble: 0.75, fall: 1.4 };
export function animMx(body, st, dt, speed, t, far, holder) {
  const u = body.userData; const key = { run: 'run', jump: 'jump', slide: 'slide', stumble: 'stumble', fall: 'fall', cheer: 'cheer', idle: 'idle', walk: 'walk' }[st] || 'idle';
  const a = u.acts[key] || u.acts.run;
  if (holder.st !== st) { const prev = holder.cur; a.reset(); a.setEffectiveWeight(1); a.play(); if (prev && prev !== a) prev.crossFadeTo(a, ONCE[key] || ONCE[holder.st] ? 0.1 : 0.2, false); holder.cur = a; holder.st = st; }
  if (key === 'run') a.timeScale = clamp(speed / 9, 0.85, 1.35); else if (key === 'walk') a.timeScale = clamp(speed / 1.3, 0.7, 1.4); else if (FIT[key]) a.timeScale = a.getClip().duration / FIT[key];
  u.mixer.update(dt);
}

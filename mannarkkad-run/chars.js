// Mannarkkad Run: cartoon people and the dog, built in code. Chunky, friendly proportions (a big head, big eyes,
// short body), Kerala clothes, and lively animation done by hand: squash and stretch, arms pumping, a tucked jump,
// a slide on the back, a stumble with flailing arms. Each body part is one merged mesh, so a person costs few draws.
// Built facing +z (the face looks along +z), like the other people models in Naattuvazhi.
import * as THREE from 'three';
import { MB } from './scene.js';

const R = Math.random, pick = a => a[(R() * a.length) | 0];
const INK = new THREE.MeshBasicMaterial({ color: '#2a1d14', side: THREE.BackSide });
function piv(parent, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }
function part(parent, mb, ink = 0) { ink = 0; /* natural light: no cartoon outline */ const g = mb.build(true); parent.add(g); if (ink) g.children.forEach(m => { const o = new THREE.Mesh(m.geometry, INK); o.scale.setScalar(1 + ink); o.castShadow = false; m.add(o); }); return g; }
function cap(mb, r, len, x, y, z, col, seg = 8) { const g = new THREE.CapsuleGeometry(r, len, 4, seg); return mb.geo(g, col, x, y, z); }

export const SKINS = ['#8a5634', '#a26a3e', '#c1844f', '#d9a06a', '#6b4129'];
// kind: boy | girl | man | woman | oldman | kid | saree
export function makeChibi(o = {}) {
  const kind = o.kind || 'boy', fem = kind === 'girl' || kind === 'woman' || kind === 'saree';
  const skin = o.skin || pick(SKINS), hair = o.hair || (kind === 'oldman' ? '#d8d4cc' : '#1c1410');
  const shirt = o.shirt || pick(['#3d6fb6', '#e8e4d8', '#7fb2d9', '#c0392b', '#2a9d55', '#f2c14e']);
  const low = o.low || (fem ? pick(['#f4d35e', '#ffffff', '#1f2a4d']) : '#f5f2e8');
  const ink = o.ink ? 0.045 : 0;
  const root = new THREE.Group(); const S = kind === 'kid' ? 0.78 : 1;
  const body = piv(root, 0, 0.6 * S, 0); body.scale.setScalar(S);   // hips
  const u = { kind, body, S, ph: R() * 6, blinkT: 1 + R() * 3, land: 0, st: 'idle', lean: 0 };
  // ---- hips and the lower garment
  { const mb = new MB();
    if (kind === 'boy' || kind === 'man') { // a mundu folded up to the knee for running, gold kasavu border
      mb.cyl(0.19, 0.25, 0.3, 0, -0.13, 0, low, 14); mb.cyl(0.252, 0.252, 0.03, 0, -0.27, 0, '#d4a52a', 14); mb.cyl(0.2, 0.2, 0.06, 0, 0.0, 0, low, 14);
      mb.box(0.1, 0.16, 0.05, 0.08, -0.06, 0.2, low, 0, 0, 0.3); // the tuck in front
    } else if (kind === 'oldman') { mb.cyl(0.2, 0.27, 0.56, 0, -0.27, 0, low, 14); for (let i = 0; i < 5; i++) mb.cyl(0.205 + i * 0.013, 0.205 + i * 0.013, 0.025, 0, -0.06 - i * 0.11, 0, '#1f4e79', 14); }
    else if (kind === 'saree' || kind === 'woman') { mb.cyl(0.2, 0.3, 0.6, 0, -0.29, 0, low, 14); mb.cyl(0.302, 0.302, 0.05, 0, -0.57, 0, '#d4a52a', 14); }
    else if (kind === 'girl') { mb.cyl(0.18, 0.27, 0.36, 0, -0.16, 0, shirt, 14); mb.cyl(0.272, 0.272, 0.03, 0, -0.33, 0, '#ffffff', 14); } // the kameez skirt
    else { mb.cyl(0.19, 0.22, 0.22, 0, -0.08, 0, low, 12); } // kid's shorts
    u.hipMesh = part(body, mb, ink); }
  // ---- legs: thigh pivot at the hip, knee pivot, sandal
  u.legs = []; const legC = kind === 'girl' ? low : skin, longCloth = kind === 'saree' || kind === 'woman' || kind === 'oldman';
  for (const sx of [-1, 1]) {
    const th = piv(body, sx * 0.1, -0.04, 0); const mb = new MB(); cap(mb, 0.075, 0.2, 0, -0.16, 0, kind === 'kid' ? low : legC); part(th, mb, longCloth ? 0 : ink);
    const kn = piv(th, 0, -0.3, 0); const m2 = new MB(); cap(m2, 0.068, 0.2, 0, -0.14, 0, legC); m2.box(0.13, 0.05, 0.22, 0, -0.29, 0.04, pick(['#2f6fd6', '#5b3a22', '#1a1a1a'])); part(kn, m2, longCloth ? 0 : ink);
    if (longCloth) { th.visible = !(kind === 'saree' || kind === 'woman'); }
    u.legs.push({ th, kn });
  }
  // ---- torso
  const chest = piv(body, 0, 0.04, 0); u.chest = chest;
  { const mb = new MB();
    const top = kind === 'saree' ? '#c8961f' : shirt;
    const g = new THREE.CapsuleGeometry(0.19, 0.16, 4, 12); g.scale(1.08, 1, 0.82); mb.geo(g, top, 0, 0.2, 0);
    if (kind === 'boy' || kind === 'man' || kind === 'oldman' || kind === 'kid') { // shirt: collar, buttons, pocket
      for (const sx of [-1, 1]) mb.box(0.11, 0.035, 0.08, sx * 0.065, 0.4, 0.11, '#ffffff', 0, -0.35, sx * 0.4);
      for (let i = 0; i < 3; i++) mb.sph(0.012, 0, 0.32 - i * 0.075, 0.165, '#f3f0e6', 1, 1, 0.6, 5);
      mb.box(0.075, 0.07, 0.01, 0.085, 0.27, 0.158, shirtShade(top));
      if (o.bag !== false && kind === 'boy') { mb.box(0.03, 0.5, 0.02, 0, 0.2, 0.16, '#6d4c34', 0, 0, 0.75); mb.box(0.03, 0.5, 0.02, 0, 0.2, -0.16, '#6d4c34', 0, 0, -0.75); mb.box(0.2, 0.18, 0.08, -0.2, -0.02, -0.06, '#8d6e4f'); mb.box(0.2, 0.05, 0.085, -0.2, 0.06, -0.06, '#6d4c34'); } // a cloth shoulder bag
    }
    if (kind === 'girl') { mb.box(0.36, 0.06, 0.3, 0, 0.36, 0, o.shawl || '#f4d35e', 0, 0, 0); for (const sx of [-1, 1]) mb.box(0.07, 0.5, 0.03, sx * 0.08, 0.15, -0.16, o.shawl || '#f4d35e', 0, 0.12, 0); }
    if (kind === 'saree') { mb.box(0.12, 0.5, 0.3, 0.09, 0.15, 0, low, 0, 0, -0.45); }
    if (kind === 'woman') { mb.box(0.36, 0.06, 0.3, 0, 0.36, 0, o.shawl || '#ffffff'); }
    part(chest, mb, ink); }
  // ---- arms
  u.arms = []; const sleeve = kind === 'saree' ? '#c8961f' : shirt;
  for (const sx of [-1, 1]) {
    const sh = piv(chest, sx * 0.24, 0.34, 0); const mb = new MB(); cap(mb, 0.065, 0.12, 0, -0.1, 0, skin); mb.cyl(0.078, 0.085, 0.13, 0, -0.06, 0, sleeve, 10); part(sh, mb, ink);
    const el = piv(sh, 0, -0.22, 0); const m2 = new MB(); cap(m2, 0.058, 0.12, 0, -0.09, 0, skin); m2.sph(0.075, 0, -0.22, 0, skin, 1, 1, 1, 8);
    if (fem && kind !== 'girl') m2.cyl(0.062, 0.062, 0.025, 0, -0.14, 0, '#d4a52a', 8); // bangles
    part(el, m2, ink);
    u.arms.push({ sh, el, hand: piv(el, 0, -0.22, 0) });
  }
  // ---- head: big and round, with big eyes
  const neck = piv(chest, 0, 0.42, 0); const head = piv(neck, 0, 0.27, 0); u.head = head;
  { const mb = new MB(); const HR = kind === 'kid' ? 0.3 : 0.28;
    mb.sph(HR, 0, 0, 0, skin, 1, 1, 0.95, 18);
    for (const sx of [-1, 1]) mb.sph(0.055, sx * HR * 0.98, -0.01, 0, skin, 0.6, 1, 1, 8);  // ears
    mb.sph(0.035, 0, -0.04, HR * 0.97, shirtShade(skin), 1, 0.8, 0.8, 8); // nose
    // mouth: a happy open smile
    const sm = new THREE.TorusGeometry(0.06, 0.017, 6, 12, Math.PI); sm.rotateZ(Math.PI); mb.geo(sm, '#7a2a20', 0, -0.1, HR * 0.9);
    mb.sph(0.028, 0, -0.13, HR * 0.88, '#e57373', 1.4, 0.6, 0.6, 6);
    // cheeks
    for (const sx of [-1, 1]) mb.sph(0.04, sx * 0.15, -0.075, HR * 0.82, '#e9917a', 1, 0.6, 0.4, 6);
    // eyebrows
    for (const sx of [-1, 1]) mb.box(0.08, 0.018, 0.02, sx * 0.095, 0.115, HR * 0.9, hair, 0, 0, -sx * 0.12);
    // hair
    if (kind === 'oldman') { mb.sph(HR * 1.02, 0, 0.01, -0.02, hair, 1.02, 0.7, 1, 14); mb.sph(HR * 0.8, 0, 0.12, 0.0, skin, 1, 0.7, 1, 12); mb.box(0.12, 0.03, 0.03, 0, -0.065, HR * 0.95, hair); }
    else if (fem) {
      mb.sph(HR * 1.06, 0, 0.04, -0.02, hair, 1.02, 0.92, 1.04, 16);
      mb.sph(0.07, -0.13, 0.2, 0.18, hair, 1.4, 0.7, 0.8, 8); mb.sph(0.07, 0.13, 0.2, 0.18, hair, 1.4, 0.7, 0.8, 8); // centre parting
      mb.sph(0.013, 0, 0.09, HR * 0.97, '#b3122e', 1, 1, 0.5, 5); // pottu
      // a long plait down the back with jasmine
      for (let i = 0; i < 5; i++) mb.sph(0.06 - i * 0.006, 0, -0.12 - i * 0.09, -HR * 0.95, hair, 1, 1.1, 1, 7);
      for (let i = 0; i < 6; i++) mb.sph(0.024, Math.cos(i) * 0.1, -0.02 + Math.sin(i * 1.3) * 0.03, -HR * 0.95 - 0.02, '#ffffff', 1, 1, 1, 5);
    } else {
      mb.sph(HR * 1.05, 0, 0.05, -0.03, hair, 1.02, 0.85, 1.05, 16);
      for (let i = 0; i < 5; i++) mb.sph(0.08, -0.16 + i * 0.075, 0.2 + (i === 1 ? 0.03 : 0), 0.2, hair, 1, 0.7, 0.7, 8); // a puffy front with a side parting
      if (kind === 'man') mb.box(0.14, 0.03, 0.03, 0, -0.06, HR * 0.95, hair); // moustache
    }
    part(head, mb, ink * 0.8);
    // eyes: whites, dark pupils, shine; lids for blinking
    u.eyes = [];
    for (const sx of [-1, 1]) { const e = piv(head, sx * 0.095, 0.02, HR * 0.86); const em = new MB(); em.sph(0.062, 0, 0, 0, '#ffffff', 0.9, 1.1, 0.5, 10); em.sph(0.04, 0, -0.005, 0.025, '#2b1a10', 1, 1.1, 0.5, 9); em.sph(0.013, 0.015, 0.02, 0.045, '#ffffff', 1, 1, 0.5, 5); part(e, em); u.eyes.push(e); }
  }
  // what the hand holds
  root.userData = u; u.handR = u.arms[1].hand; u.handL = u.arms[0].hand;
  if (kind === 'oldman' && o.umbrella !== false) { const mb = new MB(); mb.cyl(0.012, 0.012, 0.9, 0, 0.35, 0, '#3e2723', 5); const d = new THREE.SphereGeometry(0.5, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2.3); d.scale(1, 0.5, 1); mb.geo(d, '#151515', 0, 0.8, 0); part(u.handL, mb); u.arms[0].hold = true; }
  root.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return root;
}
function shirtShade(hex) { const c = new THREE.Color(hex); c.multiplyScalar(0.8); return '#' + c.getHexString(); }

const lerp = (a, b, t) => a + (b - a) * t;
// st: idle | walk | run | jump | slide | stumble | cheer | fall
export function animChibi(ch, st, dt, speed = 0, t = 0) {
  const u = ch.userData; if (!u.body) return;
  if (st !== u.st) { if ((u.st === 'jump' && st === 'run') || st === 'jump') u.land = 1; u.st = st; }
  const k = Math.min(1, dt * 14);
  const P = {}; // target pose: lean, bob, thighs, knees, shoulders, elbows, head tilt, squash
  if (st === 'run' || st === 'stumble') {
    u.ph += dt * (5.5 + speed * 0.42); const p = u.ph, s = Math.sin(p), c = Math.cos(p);
    P.lean = 0.22; P.bob = Math.abs(s) * 0.07; P.th = [-s * 0.95, s * 0.95]; P.kn = [Math.max(0, s) * 1.5 + 0.2, Math.max(0, -s) * 1.5 + 0.2];
    P.sh = [s * 1.0, -s * 1.0]; P.el = [-1.3, -1.3]; P.side = [0.12, 0.12]; P.head = -0.08 + Math.sin(p * 2) * 0.04; P.sq = 1 + Math.cos(p * 2) * 0.045; P.twist = s * 0.12;
    if (st === 'stumble') { const f = Math.sin(t * 22); P.sh = [-2.2 + f * 0.6, -2.0 - f * 0.6]; P.side = [0.6 + f * 0.3, 0.6 - f * 0.3]; P.el = [-0.5, -0.5]; P.head = 0.25 + f * 0.1; P.lean = -0.15; }
  } else if (st === 'jump') {
    P.lean = 0.1; P.bob = 0.05; P.th = [-1.2, -0.5]; P.kn = [1.7, 1.1]; P.sh = [-2.6, -2.4]; P.el = [-0.3, -0.3]; P.side = [0.35, 0.35]; P.head = -0.15; P.sq = 1.06; P.twist = 0;
  } else if (st === 'slide') {
    P.lean = -1.15; P.bob = -0.32; P.th = [-1.45, -1.25]; P.kn = [0.25, 0.5]; P.sh = [-0.4, -0.2]; P.el = [-0.6, -0.6]; P.side = [0.7, 0.7]; P.head = 0.55; P.sq = 1; P.twist = 0;
  } else if (st === 'walk') {
    u.ph += dt * (3.2 + speed * 1.2); const s = Math.sin(u.ph);
    P.lean = 0.04; P.bob = Math.abs(s) * 0.025; P.th = [-s * 0.45, s * 0.45]; P.kn = [Math.max(0, s) * 0.5 + 0.05, Math.max(0, -s) * 0.5 + 0.05]; P.sh = [s * 0.4, -s * 0.4]; P.el = [-0.35, -0.35]; P.side = [0.08, 0.08]; P.head = 0; P.sq = 1; P.twist = s * 0.05;
  } else if (st === 'cheer') {
    u.ph += dt * 9; const s = Math.sin(u.ph);
    P.lean = -0.05; P.bob = Math.abs(s) * 0.06; P.th = [0, 0]; P.kn = [0.1, 0.1]; P.sh = [-2.9 + s * 0.25, -2.9 - s * 0.25]; P.el = [-0.3, -0.3]; P.side = [0.3 + s * 0.15, 0.3 - s * 0.15]; P.head = -0.12; P.sq = 1 + Math.abs(s) * 0.04; P.twist = 0;
  } else if (st === 'fall') {
    P.lean = -1.4; P.bob = -0.45; P.th = [-1.6, -1.1]; P.kn = [0.3, 0.9]; P.sh = [-2.8, -2.6]; P.el = [-0.2, -0.2]; P.side = [0.9, 0.9]; P.head = 0.4; P.sq = 1; P.twist = 0;
  } else { // idle: breathe, sway, look around
    u.ph += dt * 1.6; const s = Math.sin(u.ph);
    P.lean = 0; P.bob = s * 0.01; P.th = [0, 0]; P.kn = [0.05, 0.05]; P.sh = [0.05 + s * 0.05, 0.05 - s * 0.05]; P.el = [-0.25, -0.25]; P.side = [0.1, 0.1]; P.head = Math.sin(u.ph * 0.5) * 0.08; P.sq = 1 + s * 0.012; P.twist = Math.sin(u.ph * 0.37) * 0.25;
  }
  // landing and take-off squash, settling with a bounce
  if (u.land > 0) u.land = Math.max(0, u.land - dt * 4.5);
  const sqk = u.land > 0 ? Math.sin(u.land * Math.PI) * 0.22 : 0;
  const sq = P.sq - sqk;
  u.body.rotation.x = lerp(u.body.rotation.x, P.lean, k); u.body.position.y = lerp(u.body.position.y, 0.6 * u.S + P.bob * u.S, k);
  u.body.scale.set(u.S * (1 + (1 - sq) * 0.6), u.S * sq, u.S * (1 + (1 - sq) * 0.6));
  u.chest.rotation.y = lerp(u.chest.rotation.y, P.twist, k);
  for (let i = 0; i < 2; i++) {
    const L = u.legs[i]; L.th.rotation.x = lerp(L.th.rotation.x, P.th[i], k); L.kn.rotation.x = lerp(L.kn.rotation.x, P.kn[i], k);
    const A = u.arms[i]; if (A.hold) { A.sh.rotation.x = lerp(A.sh.rotation.x, -1.2, k); A.el.rotation.x = -0.6; continue; }
    A.sh.rotation.x = lerp(A.sh.rotation.x, P.sh[i], k); A.sh.rotation.z = lerp(A.sh.rotation.z, (i ? 1 : -1) * P.side[i], k); A.el.rotation.x = lerp(A.el.rotation.x, P.el[i], k);
  }
  u.head.rotation.x = lerp(u.head.rotation.x, P.head, k);
  if (st === 'idle') u.head.rotation.y = lerp(u.head.rotation.y, Math.sin(u.ph * 0.3) * 0.4, k * 0.3); else u.head.rotation.y *= 0.9;
  // blink
  u.blinkT -= dt; const bl = u.blinkT < 0.12 ? 0.1 : 1; if (u.blinkT < 0) u.blinkT = 2 + R() * 3; for (const e of u.eyes) e.scale.y = bl;
}

// ---------- Tiger, the bus stand dog: chunky, floppy-eared, tongue out, a red collar ----------
export function makeTiger() {
  const g = new THREE.Group(); const body = piv(g, 0, 0, 0);
  const C = '#c9853f', L = '#f2d3a6', D = '#5a3418';
  { const mb = new MB(); const bg = new THREE.CapsuleGeometry(0.2, 0.42, 4, 10); bg.rotateX(Math.PI / 2); mb.geo(bg, C, 0, 0.6, -0.02); mb.sph(0.17, 0, 0.55, 0.2, L, 1, 0.9, 1, 10); mb.cyl(0.155, 0.155, 0.05, 0, 0.72, 0.28, '#d32f2f', 12, 0, 0.6); mb.sph(0.035, 0, 0.62, 0.38, '#f2c230', 1, 1, 0.6, 6); part(body, mb, 0.05); }
  const head = piv(body, 0, 0.86, 0.36);
  { const mb = new MB(); mb.sph(0.21, 0, 0, 0, C, 1.05, 0.95, 1, 14); mb.sph(0.12, 0, -0.07, 0.17, L, 1.05, 0.8, 1.05, 10); mb.sph(0.045, 0, -0.02, 0.29, '#1a1a1a', 1.2, 0.9, 0.8, 8);
    const sm = new THREE.TorusGeometry(0.045, 0.012, 5, 10, Math.PI); sm.rotateZ(Math.PI); mb.geo(sm, '#3a1d10', 0, -0.1, 0.25);
    for (const sx of [-1, 1]) { mb.sph(0.065, sx * 0.08, 0.06, 0.16, '#ffffff', 0.9, 1.05, 0.5, 9); mb.sph(0.042, sx * 0.08, 0.055, 0.19, '#2b1a10', 1, 1.05, 0.5, 8); mb.sph(0.013, sx * 0.08 + 0.012, 0.075, 0.21, '#ffffff', 1, 1, 0.5, 5); mb.box(0.07, 0.016, 0.02, sx * 0.085, 0.14, 0.16, D, 0, 0, -sx * 0.25); }
    part(head, mb, 0.04); }
  const ears = []; for (const sx of [-1, 1]) { const e = piv(head, sx * 0.15, 0.12, -0.02); const mb = new MB(); const eg = new THREE.SphereGeometry(0.09, 8, 6); eg.scale(0.55, 1.2, 0.35); mb.geo(eg, D, 0, -0.08, 0); part(e, mb); e.rotation.z = sx * 0.5; ears.push(e); }
  const tongue = piv(head, 0, -0.14, 0.24); { const mb = new MB(); mb.sph(0.04, 0, -0.03, 0.02, '#ef7a8a', 1, 1.4, 0.5, 8); part(tongue, mb); }
  const legs = []; for (const [x, z] of [[-0.11, 0.24], [0.11, 0.24], [-0.11, -0.26], [0.11, -0.26]]) { const p = piv(body, x, 0.52, z); const mb = new MB(); cap(mb, 0.06, 0.28, 0, -0.22, 0, C); mb.sph(0.075, 0, -0.45, 0.03, L, 1, 0.6, 1.2, 8); part(p, mb, 0.04); legs.push(p); }
  const tail = piv(body, 0, 0.72, -0.36); { const mb = new MB(); const tg = new THREE.TorusGeometry(0.12, 0.04, 6, 10, Math.PI * 1.2); tg.rotateY(Math.PI / 2); mb.geo(tg, C, 0, 0.1, -0.05); part(tail, mb); }
  g.userData = { body, head, legs, tail, tongue, ears, ph: 0 }; g.scale.setScalar(1.08);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}
export function animTiger(d, dt, speed) {
  const u = d.userData; u.ph += dt * (4 + speed * 0.6); const p = u.ph, a = Math.min(1, speed / 5) * 1.0;
  u.legs[0].rotation.x = Math.sin(p) * a; u.legs[1].rotation.x = Math.sin(p + 0.6) * a; u.legs[2].rotation.x = Math.sin(p + Math.PI) * a; u.legs[3].rotation.x = Math.sin(p + Math.PI + 0.6) * a;
  u.body.position.y = Math.abs(Math.sin(p)) * 0.1 * a + (a < 0.1 ? Math.sin(p * 0.5) * 0.01 : 0); u.body.rotation.x = Math.sin(p) * 0.1 * a;
  u.head.rotation.x = -Math.sin(p) * 0.12 * a + (a < 0.1 ? Math.sin(p * 0.3) * 0.1 : 0);
  for (let i = 0; i < 2; i++) u.ears[i].rotation.x = -0.3 - Math.sin(p + 1) * 0.5 * a;
  u.tail.rotation.y = Math.sin(p * 2.4) * 0.6; u.tongue.rotation.x = Math.sin(p * 2) * 0.25;
}

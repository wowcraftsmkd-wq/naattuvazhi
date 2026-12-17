// Walk-in shop interiors. Every shop has a room you walk into through its door:
// the things it sells stand on its shelves (walk up to one to buy it), the owner stands at the counter,
// and each kind of shop is dressed like the real thing (a tea shop has its glass snack cupboard,
// benches and the chettan pulling tea; a textile shop has racks and mannequins; and so on).
// All rooms are built at one far-away spot, so everyone inside the same shop sees each other.
import * as THREE from 'three';
import { makeCharacter, animateCharacter, makeFood, TOPS, BOTTOMS } from './character.js';
import { makeVehicle } from './world.js';

const RW = 12, RD = 10, RH = 3.6; // room width (x), depth (z), height
const mats = {};
const M = (c, o = {}) => mats[c + JSON.stringify(o)] ||= new THREE.MeshLambertMaterial({ color: c, emissive: new THREE.Color(c).multiplyScalar(o.glow ?? 0.18), transparent: !!o.op, opacity: o.op ?? 1, side: o.ds ? THREE.DoubleSide : THREE.FrontSide, depthWrite: o.op ? false : true });
const P = (c, sh = 90) => mats['p' + c + sh] ||= new THREE.MeshPhongMaterial({ color: c, shininess: sh, emissive: new THREE.Color(c).multiplyScalar(0.12) });
function hashStr(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// floors: several kinds, so shops don't all share one tile
const tileTexs = {};
const FLOORS = [
  ['#e7e1d6', '#d8d0c2', '#b9ae9c', 'check'],   // 0 beige tiles
  ['#cfe3d4', '#b9d4c1', '#94b3a0', 'check'],   // 1 green tiles (meals hotels)
  ['#a0442c', '#963c26', '#6e2a19', 'plain'],   // 2 red oxide floor, old Kerala style
  ['#b8b8b4', '#a9a9a4', '#8c8c88', 'speck'],   // 3 grey granite
  ['#9c6b3f', '#8a5d36', '#6b4626', 'plank'],   // 4 wooden planks
  ['#f4f4f4', '#1f1f1f', '#888888', 'check'],   // 5 black and white (fast food)
  ['#f3efe6', '#ebe5d8', '#cfc6b4', 'speck'],   // 6 white vitrified tiles
];
function floorTex(v = 0) {
  if (tileTexs[v]) return tileTexs[v];
  const [a, b, line, kind] = FLOORS[v] || FLOORS[0];
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  if (kind === 'plank') { for (let j = 0; j < 8; j++) { g.fillStyle = j % 2 ? a : b; g.fillRect(0, j * 32, 256, 32); g.fillStyle = line; g.fillRect(0, j * 32, 256, 2); g.fillRect(((j * 97) % 200) + 20, j * 32, 2, 32); } }
  else {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = kind === 'check' && (i + j) % 2 ? b : a; g.fillRect(i * 64, j * 64, 64, 64); }
    if (kind === 'speck') { for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(${k % 3 ? '60,60,60' : '255,255,255'},.18)`; g.fillRect((k * 37) % 256, (k * 91) % 256, 2, 2); } }
    g.strokeStyle = line; g.lineWidth = kind === 'plain' ? 1 : 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(RW / 2, RD / 2); t.colorSpace = THREE.SRGBColorSpace; return (tileTexs[v] = t);
}
// how a shop is dressed inside: floor, wall, lower wall tiles, furniture colours. Same kind of shop, different look per shop.
const pickOf = (R, arr) => arr[Math.floor(R() * arr.length)];
function styleFor(catKey, cat, R) {
  const S = { floor: pickOf(R, [0, 3, 6]), wall: cat.wall || '#f2efe8', dado: null, chair: '#c1121f', table: '#e9ecef', bench: '#6b4423' };
  const food = { hotel: 1, veghotel: 1, restaurant: 1, ktdc: 1, biriyani: 1, fastfood: 1, finedine: 1, tea: 1, thattukada: 1, bakery: 1, juice: 1, sweets: 1 }[catKey];
  if (catKey === 'hotel') Object.assign(S, { floor: pickOf(R, [1, 2, 0, 6]), wall: pickOf(R, ['#eaf4f0', '#fff3b0', '#d8f3dc', '#cde7f0', '#f8edeb', '#e0fbfc']), dado: pickOf(R, ['#2d6a4f', '#1d7874', '#3a86ff', '#7f5539', '#457b9d']), chair: pickOf(R, ['#1d7874', '#e63946', '#3a86ff', '#606c38', '#f4a261']), table: pickOf(R, ['#c9ced3', '#e9ecef', '#f1faee', '#ced4da']) });
  if (catKey === 'veghotel') Object.assign(S, { floor: pickOf(R, [6, 1]), wall: pickOf(R, ['#fff8e1', '#fefae0', '#f1faee']), dado: pickOf(R, ['#2d6a4f', '#bc6c25']), chair: pickOf(R, ['#2d6a4f', '#bc6c25']), table: '#c9ced3' });
  if (catKey === 'restaurant' || catKey === 'ktdc') Object.assign(S, { floor: pickOf(R, [4, 3, 6]), wall: pickOf(R, ['#f3e9da', '#eef5e6', '#fdf0d5', '#e9edc9']), dado: pickOf(R, [null, '#7f5539', '#606c38']), chair: pickOf(R, ['#6f4518', '#8b5e34', '#3a5a40']), table: pickOf(R, ['#8b5a2b', '#a47148', '#6f4518']) });
  if (catKey === 'biriyani') Object.assign(S, { floor: pickOf(R, [2, 3, 0]), wall: pickOf(R, ['#fbeee0', '#ffe5b4', '#ffd6a5', '#fff1e6']), dado: pickOf(R, ['#9d0208', '#6a040f', '#bb3e03']), chair: pickOf(R, ['#9d0208', '#e85d04', '#370617']), table: pickOf(R, ['#fefae0', '#e9ecef', '#ffba08']) });
  if (catKey === 'fastfood') Object.assign(S, { floor: 5, wall: pickOf(R, ['#ffffff', '#fff1f0']), dado: '#d00000', chair: '#d00000', table: '#ffffff' });
  if (catKey === 'finedine') Object.assign(S, { floor: 4, wall: pickOf(R, ['#4a3526', '#2f3e46', '#3c2a21']), dado: '#1b1b1b', chair: '#7b2d26', table: '#2b2118' });
  if (catKey === 'tea') Object.assign(S, { floor: pickOf(R, [2, 3, 0]), wall: pickOf(R, ['#f6ead2', '#e9f5db', '#fde2e4', '#dbe7e4', '#fff3b0']), dado: pickOf(R, [null, '#6b705c', '#3d5a80', '#7f5539']), bench: pickOf(R, ['#6b4423', '#3d5a80', '#2d6a4f', '#5c4033']), table: pickOf(R, ['#8d6e4c', '#adb5bd', '#5c4033']) });
  if (catKey === 'thattukada') Object.assign(S, { floor: 2, wall: pickOf(R, ['#2b2b2b', '#1b263b', '#3a3a3a']), dado: '#ffbe0b', bench: pickOf(R, ['#023e8a', '#d00000']), table: '#adb5bd' });
  if (!food && R() < 0.5) S.dado = pickOf(R, ['#adb5bd', '#c9ada7', '#a3b18a', '#90a8c3']);
  return S;
}
function textTex(lines, bg, fg, w = 512, h = 128) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const n = lines.length; lines.forEach((t, i) => { let fs = Math.floor(h / (n + 0.6)); g.font = `700 ${fs}px "Anek Malayalam", sans-serif`; while (g.measureText(t).width > w * 0.92 && fs > 10) { fs -= 2; g.font = `700 ${fs}px "Anek Malayalam", sans-serif`; } g.fillText(t, w / 2, h * (i + 0.5) / n + 4); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- small models of what a shop sells ----------
export function itemModel(model, value) {
  const g = new THREE.Group(); const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  const box = (w, h, d, c, x, y, z) => add(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? M(c) : c, x, y + h / 2, z);
  const wear = typeof value === 'string' && /^[tbf]:\d+$/.test(value) ? value : null;
  switch (model) {
    case 'tv': box(1.1, 0.66, 0.06, P('#111'), 0, 0.35, 0); add(new THREE.PlaneGeometry(1.02, 0.58), M('#2b6cb0', { glow: 0.6 }), 0, 0.68, 0.035); box(0.3, 0.03, 0.2, '#222', 0, 0.3, 0); box(0.04, 0.06, 0.04, '#222', 0, 0.32, 0); break;
    case 'fridge': box(0.65, 1.6, 0.65, P('#c9d1d9'), 0, 0, 0); box(0.03, 0.4, 0.04, '#888', 0.25, 0.9, 0.34); box(0.66, 0.02, 0.01, '#9aa3ad', 0, 1.05, 0.33); break;
    case 'washer': box(0.6, 0.85, 0.6, P('#f2f4f6'), 0, 0, 0); add(new THREE.CircleGeometry(0.2, 20), M('#5c7a99', { glow: 0.3 }), 0, 0.42, 0.305); break;
    case 'ac': box(0.95, 0.3, 0.22, P('#f6f7f8'), 0, 0.9, 0); box(0.8, 0.03, 0.01, '#aab', 0, 0.95, 0.115); break;
    case 'mixie': box(0.22, 0.2, 0.22, P('#e63946'), 0, 0, 0); add(new THREE.CylinderGeometry(0.08, 0.1, 0.2, 10), M('#cfe8f5', { op: 0.7 }), 0, 0.3, 0); break;
    case 'fan': add(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 10), P('#8a5a2b'), 0, 0.5, 0); for (let i = 0; i < 3; i++) { const b = add(new THREE.BoxGeometry(0.55, 0.01, 0.1), P('#8a5a2b'), 0, 0.5, 0); b.rotation.y = i * 2.09; b.geometry.translate(0.3, 0, 0); } break;
    case 'stove': box(0.6, 0.08, 0.36, P('#1c1c1c'), 0, 0, 0); for (const x of [-0.15, 0.15]) add(new THREE.TorusGeometry(0.06, 0.015, 6, 12).rotateX(Math.PI / 2), M('#555'), x, 0.09, 0); break;
    case 'iron': box(0.12, 0.08, 0.22, P('#3a86ff'), 0, 0, 0); break;
    case 'phone': box(0.08, 0.16, 0.012, P('#0b0b0d'), 0, 0.02, 0); add(new THREE.PlaneGeometry(0.07, 0.14), M('#3a86ff', { glow: 0.7 }), 0, 0.1, 0.007); break;
    case 'laptop': box(0.34, 0.02, 0.24, P('#b0b7bf'), 0, 0, 0); { const s = add(new THREE.BoxGeometry(0.34, 0.22, 0.012), P('#b0b7bf'), 0, 0.12, -0.12); s.rotation.x = -0.25; } break;
    case 'pc': box(0.5, 0.32, 0.04, P('#111'), 0, 0.12, 0); add(new THREE.PlaneGeometry(0.46, 0.28), M('#4cc9f0', { glow: 0.6 }), 0, 0.28, 0.022); box(0.15, 0.12, 0.12, '#333', 0, 0, 0); break;
    case 'printer': box(0.42, 0.2, 0.32, P('#e6e8ea'), 0, 0, 0); box(0.3, 0.01, 0.12, '#fff', 0, 0.2, 0.1); break;
    case 'bike': { const b = makeVehicle('bike', '#d62828'); b.scale.setScalar(0.95); g.add(b); break; }
    case 'helmet': add(new THREE.SphereGeometry(0.15, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.6), P('#c62828'), 0, 0.05, 0); break;
    case 'tools': box(0.3, 0.05, 0.18, '#c1121f', 0, 0, 0); box(0.25, 0.02, 0.02, '#9aa1a8', 0, 0.06, 0); break;
    case 'bottle': add(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 10), M('#f4d35e'), 0, 0.11, 0); add(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 8), M('#c1121f'), 0, 0.24, 0); break;
    case 'bucket': add(new THREE.CylinderGeometry(0.1, 0.08, 0.16, 12), M('#d00000'), 0, 0.08, 0); add(new THREE.SphereGeometry(0.09, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M('#c47f2c'), 0, 0.15, 0); break;
    case 'burger': add(new THREE.CylinderGeometry(0.08, 0.08, 0.04, 12), M('#d08c3f'), 0, 0.02, 0); add(new THREE.CylinderGeometry(0.085, 0.085, 0.03, 12), M('#5a2e12'), 0, 0.055, 0); add(new THREE.SphereGeometry(0.08, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), M('#d08c3f'), 0, 0.07, 0); break;
    case 'cup': case 'tea': case 'juice': case 'icecream': case 'sweet': g.add(makeFood(model)); g.children[0].position.y = 0.05; g.scale.setScalar(1.6); break;
    case 'snack': for (let i = 0; i < 4; i++) { const s = add(new THREE.SphereGeometry(0.05, 8, 6), M('#e09f3e'), -0.09 + i * 0.06, 0.03, 0); s.scale.set(1.4, 0.6, 0.8); } break;
    case 'cake': add(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 16), M('#f7d6e0'), 0, 0.06, 0); add(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 16), M('#7b3f1d'), 0, 0.13, 0); break;
    case 'chips': box(0.16, 0.22, 0.06, '#ffd60a', 0, 0, 0); break;
    case 'leaf': add(new THREE.BoxGeometry(0.45, 0.01, 0.28), M('#2f8f2f'), 0, 0.01, 0); add(new THREE.SphereGeometry(0.08, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M('#f6efe0'), 0, 0.02, 0).scale.y = 0.5; break;
    case 'fish': add(new THREE.SphereGeometry(0.05, 8, 6), M('#ff8800', { glow: 0.4 }), 0, 0.15, 0).scale.set(1.5, 0.8, 0.5); break;
    case 'tank': add(new THREE.BoxGeometry(0.7, 0.45, 0.35), M('#6ec6ff', { op: 0.45, glow: 0.5 }), 0, 0.23, 0); for (let i = 0; i < 4; i++) add(new THREE.SphereGeometry(0.03, 6, 5), M(['#ff8800', '#ffd60a', '#e63946', '#4cc9f0'][i], { glow: 0.5 }), -0.2 + i * 0.13, 0.15 + (i % 2) * 0.12, 0).scale.set(1.6, 0.8, 0.5); break;
    case 'flex': box(0.9, 0.6, 0.03, '#0b1530', 0, 0.3, 0); add(new THREE.PlaneGeometry(0.84, 0.54), new THREE.MeshBasicMaterial({ map: textTex(['നിങ്ങളുടെ', 'ഫ്ലക്സ്'], '#0b1530', '#ffffff', 256, 160) }), 0, 0.6, 0.02); break;
    case 'ticket': box(0.2, 0.01, 0.1, '#ffd166', 0, 0, 0); break;
    case 'sack': add(new THREE.CylinderGeometry(0.17, 0.2, 0.42, 10), M('#e9dcc0'), 0, 0.21, 0); break;
    case 'bed': box(1.0, 0.4, 1.9, '#f1f1f1', 0, 0, 0); box(1.0, 0.12, 0.35, '#8ecae6', 0, 0.4, -0.7); break;
    case 'chain': add(new THREE.TorusGeometry(0.09, 0.01, 6, 20), P('#ffcc33', 120), 0, 0.12, 0); box(0.26, 0.04, 0.2, '#5a1838', 0, 0, 0); break;
    case 'ring': add(new THREE.TorusGeometry(0.035, 0.009, 6, 14), P('#ffcc33', 120), 0, 0.08, 0); box(0.14, 0.05, 0.14, '#5a1838', 0, 0, 0); break;
    case 'watch': add(new THREE.CylinderGeometry(0.035, 0.035, 0.012, 14).rotateX(Math.PI / 2), P('#2b2d42'), 0, 0.08, 0); box(0.14, 0.04, 0.1, '#222', 0, 0, 0); break;
    case 'umbrella': add(new THREE.CylinderGeometry(0.03, 0.04, 0.6, 8), M('#111'), 0, 0.3, 0); break;
    case 'book': box(0.2, 0.04, 0.28, '#386641', 0, 0, 0); box(0.2, 0.04, 0.28, '#bc4749', 0, 0.04, 0); break;
    case 'camera': add(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), M('#333'), 0, 0.6, 0); box(0.2, 0.13, 0.12, '#111', 0, 1.2, 0); break;
    case 'chair': box(0.6, 0.5, 0.6, '#2b2d42', 0, 0, 0); box(0.6, 0.6, 0.1, '#2b2d42', 0, 0.5, -0.25); break;
    case 'fruit': add(new THREE.SphereGeometry(0.07, 8, 6), M('#ffd60a'), -0.05, 0.07, 0); add(new THREE.SphereGeometry(0.07, 8, 6), M('#fb8500'), 0.06, 0.07, 0.03); break;
    case 'desk': box(0.9, 0.05, 0.5, '#8d6e4c', 0, 0.72, 0); box(0.05, 0.72, 0.45, '#6b4f35', -0.42, 0, 0); box(0.05, 0.72, 0.45, '#6b4f35', 0.42, 0, 0); break;
    case 'shoe': box(0.11, 0.08, 0.26, '#3a2616', -0.07, 0, 0); box(0.11, 0.08, 0.26, '#3a2616', 0.07, 0, 0); break;
    case 'shirt': case 'pants': case 'mundu': {
      let c = '#ddd'; if (wear) { const [k, n] = wear.split(':'); c = (k === 't' ? TOPS[+n] : BOTTOMS[+n])?.c || c; }
      if (model === 'shirt') { add(new THREE.CylinderGeometry(0.005, 0.005, 0.5, 4).rotateZ(Math.PI / 2), M('#999'), 0, 0.98, 0); box(0.46, 0.62, 0.06, c, 0, 0.32, 0); box(0.62, 0.16, 0.06, c, 0, 0.78, 0); }
      else if (model === 'pants') { box(0.16, 0.85, 0.06, c, -0.09, 0, 0); box(0.16, 0.85, 0.06, c, 0.09, 0, 0); box(0.36, 0.12, 0.06, c, 0, 0.8, 0); }
      else { for (let i = 0; i < 3; i++) box(0.36, 0.05, 0.24, c, 0, i * 0.05, 0); box(0.36, 0.012, 0.03, '#d4a52a', 0, 0.15, 0.1); }
      break;
    }
    default: box(0.2, 0.15, 0.14, '#f4a261', 0, 0, 0); box(0.2, 0.02, 0.14, '#e76f51', 0, 0.15, 0);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return g;
}

// ---------- the room ----------
// origin: where the room's centre stands in the world. Returns everything main.js needs.
export function buildRoom(origin, shop, cat, catKey) {
  const R = rng(hashStr(shop.id)); const g = new THREE.Group(); g.position.set(origin.x, 0, origin.z);
  const ox = origin.x, oz = origin.z;
  const add = (geo, m, x, y, z, parent = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const box = (w, h, d, c, x, y, z, parent) => add(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? M(c) : c, x, y + h / 2, z, parent);
  const colliders = []; const solid = (x, z, hw, hd) => colliders.push({ x: ox + x, z: oz + z, hw, hd });
  const spots = []; const seats = []; const npcs = []; const anims = [];
  const ST = styleFor(catKey, cat, R); const wall = ST.wall;
  // floor, ceiling, walls (front wall has a doorway)
  add(new THREE.PlaneGeometry(RW, RD).rotateX(-Math.PI / 2), mats['floor' + ST.floor] ||= new THREE.MeshLambertMaterial({ map: floorTex(ST.floor), emissive: '#2a2620' }), 0, 0.01, 0);
  // lower wall tiles in their own colour (common in Kerala hotels and shops)
  if (ST.dado) { const dm = M(ST.dado, { glow: 0.2, ds: true }); const DH = 1.15;
    add(new THREE.PlaneGeometry(RW, DH), dm, 0, DH / 2, -RD / 2 + 0.01); add(new THREE.PlaneGeometry(RD, DH).rotateY(Math.PI / 2), dm, -RW / 2 + 0.01, DH / 2, 0); add(new THREE.PlaneGeometry(RD, DH).rotateY(-Math.PI / 2), dm, RW / 2 - 0.01, DH / 2, 0);
    for (const sx of [-1, 1]) add(new THREE.PlaneGeometry(RW / 2 - 1.1, DH).rotateY(Math.PI), dm, sx * (RW / 4 + 0.55), DH / 2, RD / 2 - 0.01); }
  add(new THREE.PlaneGeometry(RW, RD).rotateX(Math.PI / 2), M('#f7f7f2', { glow: 0.35 }), 0, RH, 0);
  const wm = M(wall, { glow: 0.28, ds: true });
  add(new THREE.PlaneGeometry(RW, RH), wm, 0, RH / 2, -RD / 2);
  add(new THREE.PlaneGeometry(RD, RH).rotateY(Math.PI / 2), wm, -RW / 2, RH / 2, 0);
  add(new THREE.PlaneGeometry(RD, RH).rotateY(-Math.PI / 2), wm, RW / 2, RH / 2, 0);
  for (const sx of [-1, 1]) add(new THREE.PlaneGeometry(RW / 2 - 1.1, RH).rotateY(Math.PI), wm, sx * (RW / 4 + 0.55), RH / 2, RD / 2);
  add(new THREE.PlaneGeometry(2.2, RH - 2.6).rotateY(Math.PI), wm, 0, 2.6 + (RH - 2.6) / 2, RD / 2);
  // daylight through the open door
  add(new THREE.PlaneGeometry(2.2, 2.6).rotateY(Math.PI), new THREE.MeshBasicMaterial({ color: '#fff6dc' }), 0, 1.3, RD / 2 + 0.02);
  // skirting and tube lights
  for (const [w, x, z, ry] of [[RW, 0, -RD / 2 + 0.02, 0], [RD, -RW / 2 + 0.02, 0, Math.PI / 2], [RD, RW / 2 - 0.02, 0, -Math.PI / 2]]) { const s = add(new THREE.PlaneGeometry(w, 0.12), M('#6b5b4b'), x, 0.06, z); s.rotation.y = ry; }
  for (const x of [-3, 3]) box(1.2, 0.05, 0.08, M('#ffffff', { glow: 1 }), x, RH - 0.08, 0);
  // shop name above the counter
  const nameTex = textTex([shop.ml], shop.bg || '#0b1530', shop.fg || '#ffffff', 768, 128);
  add(new THREE.PlaneGeometry(4.5, 0.75), new THREE.MeshBasicMaterial({ map: nameTex }), 0, RH - 0.55, -RD / 2 + 0.03);
  // a wall clock and a calendar, as in any Kerala shop
  add(new THREE.CircleGeometry(0.22, 20), M('#ffffff', { glow: 0.5 }), 3.4, 2.75, -RD / 2 + 0.03); add(new THREE.RingGeometry(0.2, 0.23, 20), M('#222'), 3.4, 2.75, -RD / 2 + 0.035);
  const hand = box(0.02, 0.16, 0.01, '#111', 3.4, 2.72, -RD / 2 + 0.04); anims.push(t => { hand.rotation.z = -t * 0.1; });
  box(0.45, 0.6, 0.01, '#fff', -3.6, 2.2, -RD / 2 + 0.03); box(0.45, 0.2, 0.012, '#c1121f', -3.6, 2.6, -RD / 2 + 0.035);

  // counter and owner
  const counterZ = -RD / 2 + 2.0;
  const counter = (w = 3.2, glass = false) => {
    box(w, 0.95, 0.65, glass ? M('#cfe8f5', { op: 0.35, glow: 0.4 }) : P('#7a4e2d', 30), 0, 0, counterZ);
    if (glass) { box(w, 0.04, 0.65, P('#d9d9d9'), 0, 0.95, counterZ); box(w, 0.08, 0.65, P('#5a3a22', 20), 0, 0, counterZ); }
    else box(w + 0.1, 0.05, 0.75, P('#3d2b1f', 40), 0, 0.95, counterZ);
    solid(0, counterZ, w / 2, 0.4);
  };
  const keeper = (look, x = 0, z = counterZ - 0.75) => { const ch = makeCharacter(look); ch.position.set(x, 0, z); g.add(ch); npcs.push(ch); return ch; };
  const sk = Math.floor(R() * 5);
  const ownerLook = { sx: 0, age: 1 + Math.floor(R() * 2.4), sk, top: Math.floor(R() * 8), bot: [0, 2, 4, 5][Math.floor(R() * 4)], mu: R() < 0.7 ? 1 : 0, beard: R() < 0.3 ? 1 : 0, hair: Math.floor(R() * 3), ft: 1 };

  // where each thing for sale stands: shelves along the side walls
  const items = cat.items || [];
  const placeItems = (list, slots) => list.forEach((it, i) => {
    const s = slots[i % slots.length]; const m = itemModel(it[4], it[3]); m.position.set(s[0], s[1], s[2]); m.rotation.y = s[3] || 0; g.add(m);
    const tagT = textTex([it[0], it[1] ? it[1] + ' കോയിൻ' : 'ഫ്രീ'], '#0b1530', '#ffd46b', 384, 128);
    const tag = add(new THREE.PlaneGeometry(0.7, 0.23), new THREE.MeshBasicMaterial({ map: tagT, transparent: true }), s[0], s[1] + (s[4] || 0.55), s[2]); tag.rotation.y = s[3] || 0;
    spots.push({ x: ox + s[0] + Math.sin(s[3] || 0) * 0.9, z: oz + s[2] + Math.cos(s[3] || 0) * 0.9, r: 1.0, kind: 'item', item: it });
  });
  // side wall shelves: slots facing into the room
  const sideSlots = (h = 0.95, lift = 0.6) => {
    const out = [];
    for (let i = 0; i < 5; i++) { const z = -2.6 + i * 1.5; out.push([-RW / 2 + 0.7, h, z, Math.PI / 2, lift]); out.push([RW / 2 - 0.7, h, z, -Math.PI / 2, lift]); }
    return out;
  };
  const shelfUnits = (h = 0.9, color = '#8d6e4c') => { for (const sx of [-1, 1]) { box(0.9, h, 7.6, P(color, 20), sx * (RW / 2 - 0.5), 0, -0.6 + 0.6); solid(sx * (RW / 2 - 0.5), 0, 0.5, 3.9); box(0.25, 2.2, 7.6, P(color, 20), sx * (RW / 2 - 0.12), h, 0); for (const y of [1.6, 2.3]) box(0.45, 0.04, 7.6, P(color, 20), sx * (RW / 2 - 0.3), y, 0); } };
  const decoStock = (colors) => { for (const sx of [-1, 1]) for (const y of [1.64, 2.34]) for (let z = -3.6; z < 3.7; z += 0.32) box(0.22, 0.18 + R() * 0.2, 0.22, colors[Math.floor(R() * colors.length)], sx * (RW / 2 - 0.32), y, z); };
  const bench = (x, z, len = 2.4, rot = 0) => { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = rot; g.add(b); box(len, 0.06, 0.38, P(ST.bench, 20), 0, 0.42, 0, b); for (const lx of [-len / 2 + 0.15, len / 2 - 0.15]) box(0.08, 0.42, 0.32, '#4a2f1a', lx, 0, 0, b); solid(x, z, rot ? 0.25 : len / 2, rot ? len / 2 : 0.25); for (let i = 0; i < Math.max(1, Math.floor(len / 0.8)); i++) { const sxl = -len / 2 + 0.45 + i * 0.8; seats.push({ x: ox + x + Math.cos(rot) * sxl, z: oz + z - Math.sin(rot) * sxl, yaw: rot + Math.PI, y: -0.47 }); } };
  const table = (x, z, w = 1.4, d = 0.8, c = ST.table) => { box(w, 0.05, d, P(c, 30), x, 0.74, z); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.05, 0.74, 0.05, '#555', x + a * (w / 2 - 0.08), 0, z + b * (d / 2 - 0.08)); solid(x, z, w / 2, d / 2); };
  const chairAt = (x, z, yaw) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = yaw; g.add(c); box(0.44, 0.05, 0.42, P(ST.chair, 30), 0, 0.44, 0, c); box(0.44, 0.45, 0.05, P(ST.chair, 30), 0, 0.46, -0.2, c); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.04, 0.44, 0.04, '#333', a * 0.19, 0, b * 0.18, c); seats.push({ x: ox + x, z: oz + z, yaw, y: -0.46 }); };
  const mirror = (x, z, rot, w = 1.2, h = 1.6, y = 0.9) => { const m = add(new THREE.PlaneGeometry(w, h), P('#bcd4e6', 160), x, y + h / 2, z); m.rotation.y = rot; const f = add(new THREE.PlaneGeometry(w + 0.12, h + 0.12), M('#6b4f35'), x - Math.sin(rot) * 0.005, y + h / 2, z - Math.cos(rot) * 0.005); f.rotation.y = rot; };
  const customer = (look, seat, held) => { const ch = makeCharacter(look); ch.position.set(seat.x - ox, seat.y, seat.z - oz); ch.rotation.y = seat.yaw; g.add(ch); animateCharacter(ch, 0, 0, true); ch.userData.seatedNpc = true; if (held) { const f = makeFood(held); f.position.set(0, -0.34, 0.06); ch.userData.fore[0].add(f); ch.userData.held = f; } npcs.push(ch); seat.taken = true; return ch; };

  const room = catKey === 'tea' || catKey === 'thattukada' ? 'tea' : cat.room || 'store';
  if (room === 'tea') {
    // ----- chayakkada -----
    // glass snack cupboard on the counter with pazhampori, vada, samosa
    box(3.4, 0.95, 0.7, P('#6b4423', 20), 0, 0, counterZ); solid(0, counterZ, 1.7, 0.4);
    box(1.6, 0.6, 0.55, M('#d7eef7', { op: 0.35, glow: 0.4 }), -0.8, 0.95, counterZ); box(1.6, 0.03, 0.55, P('#c9a46b'), -0.8, 1.27, counterZ);
    for (let i = 0; i < 7; i++) { const s = add(new THREE.SphereGeometry(0.06, 8, 6), M(['#e09f3e', '#c9772b', '#d9a441'][i % 3]), -1.45 + i * 0.2, 1.02, counterZ + (i % 2 ? 0.08 : -0.08)); s.scale.set(1.6, 0.6, 0.8); }
    for (let i = 0; i < 6; i++) add(new THREE.TorusGeometry(0.045, 0.02, 6, 10).rotateX(Math.PI / 2), M('#a0662f'), -1.45 + i * 0.22, 1.29 - 0.15, counterZ);
    // steel tea urn, kettle, glasses on a tray
    const urn = add(new THREE.CylinderGeometry(0.22, 0.25, 0.6, 16), P('#c9ced6', 140), 1.0, 0.95 + 0.3, counterZ); add(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 10), P('#222'), 1.0, 1.58, counterZ);
    add(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 6).rotateZ(Math.PI / 2), P('#c9ced6'), 1.25, 1.05, counterZ + 0.15);
    box(0.6, 0.02, 0.35, P('#c9ced6', 140), 0.3, 0.95, counterZ + 0.05);
    for (let i = 0; i < 6; i++) add(new THREE.CylinderGeometry(0.03, 0.025, 0.09, 8), M('#e8f4f8', { op: 0.6, glow: 0.4 }), 0.12 + (i % 3) * 0.12, 1.02, counterZ - 0.05 + Math.floor(i / 3) * 0.12);
    // a wall shelf of biscuit jars and a radio
    box(3.6, 0.04, 0.35, P('#6b4423', 20), 0, 1.7, -RD / 2 + 0.2);
    for (let i = 0; i < 8; i++) { add(new THREE.CylinderGeometry(0.11, 0.11, 0.26, 12), M('#e8f4f8', { op: 0.55, glow: 0.4 }), -1.6 + i * 0.45, 1.85, -RD / 2 + 0.22); add(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 10), M(['#d9a441', '#c1121f', '#f4d35e', '#8d5524'][i % 4]), -1.6 + i * 0.45, 1.8, -RD / 2 + 0.22); }
    box(0.4, 0.22, 0.14, '#3d2b1f', 2.1, 1.74, -RD / 2 + 0.2);
    // price board
    const tk = catKey === 'thattukada';
    const pl = items.slice(0, 4).map(it => it[0] + ' ' + it[1]);
    add(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({ map: textTex(pl.length ? pl : ['ചായ 12'], pickOf(R, ['#1d3b2a', '#111111', '#3d1f0f', '#0b3954']), tk ? '#ffd60a' : '#ffffff', 320, 220) }), -3.4, 1.4, -RD / 2 + 0.03);
    if (tk) {
      // the thattukada stove: a big black tawa with dosa and egg, gas cylinder below, string lights above
      box(1.3, 0.9, 0.7, P('#5c5c5c', 60), 2.6, 0, counterZ); solid(2.6, counterZ, 0.65, 0.4);
      add(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 24), P('#1a1a1a', 60), 2.6, 0.93, counterZ);
      add(new THREE.CircleGeometry(0.2, 18).rotateX(-Math.PI / 2), M('#e9c46a', { glow: 0.3 }), 2.5, 0.96, counterZ);
      add(new THREE.CircleGeometry(0.08, 14).rotateX(-Math.PI / 2), M('#ffd60a', { glow: 0.5 }), 2.75, 0.962, counterZ + 0.1);
      add(new THREE.CylinderGeometry(0.16, 0.16, 0.55, 14), P('#c1121f', 60), 3.4, 0.28, counterZ + 0.1);
      for (let i = 0; i < 18; i++) add(new THREE.SphereGeometry(0.05, 6, 5), M(['#ffd60a', '#ff006e', '#3a86ff', '#38b000'][i % 4], { glow: 1 }), -RW / 2 + 0.6 + i * 0.63, RH - 0.25 - Math.sin(i / 17 * Math.PI) * 0.3, 0);
    }
    // long benches and narrow tables (layout differs from shop to shop)
    const lay = Math.floor(R() * 3);
    if (lay === 0) {
      table(-3.2, 0.6, 2.6, 0.55); bench(-3.2, 1.25, 2.6); bench(-3.2, -0.05, 2.6, Math.PI);
      table(3.2, 0.6, 2.6, 0.55); bench(3.2, 1.25, 2.6); bench(3.2, -0.05, 2.6, Math.PI);
      bench(-4.6, 3.4, 2.0, -Math.PI / 2); bench(4.6, 3.4, 2.0, Math.PI / 2);
    } else if (lay === 1) {
      // one long table down the middle, benches both sides, a bench along the wall
      table(0, 1.6, 4.6, 0.6); bench(0, 2.3, 4.6); bench(0, 0.9, 4.6, Math.PI);
      bench(-4.7, 1.0, 3.0, -Math.PI / 2); bench(4.7, 1.0, 3.0, Math.PI / 2);
    } else {
      // small square tables with plastic chairs
      for (const [x, z] of [[-3.4, 0.4], [3.4, 0.4], [-3.4, 3.0], [0, 3.0], [3.4, 3.0]]) { table(x, z, 0.9, 0.9); chairAt(x, z - 0.7, 0); chairAt(x, z + 0.7, Math.PI); }
    }
    // newspaper on the table
    if (lay === 0) box(0.42, 0.01, 0.3, '#f1ede2', -2.6, 0.79, 0.6);
    // the tea maker pulling tea: one jug high, one low, the tea pouring between
    const tm = keeper({ sx: 0, age: 2, sk, top: 6, bot: 2, mu: 1, hair: 1, ft: 1 }, 0.3, counterZ - 0.75);
    tm.rotation.y = 0; const u = tm.userData;
    const jug = () => { const j = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.14, 10), P('#d0d4da', 140)); return j; };
    const j1 = jug(), j2 = jug(); j1.position.set(0, -0.34, 0.05); j2.position.set(0, -0.34, 0.05); u.fore[0].add(j1); u.fore[1].add(j2);
    const stream = add(new THREE.CylinderGeometry(0.012, 0.012, 1, 6), M('#c48a4a', { glow: 0.3 }), 0.3, 1.2, counterZ - 0.4);
    anims.push((t) => {
      const k = 0.5 + 0.5 * Math.sin(t * 1.6);
      u.arms[0].rotation.set(-2.3 + k * 0.4, 0, 0.25); u.fore[0].rotation.x = -0.3; // right hand high
      u.arms[1].rotation.set(-0.9, 0, -0.2); u.fore[1].rotation.x = -0.6; // left hand low
      const top = 1.95 + k * 0.15, bot = 1.0; stream.scale.y = top - bot; stream.position.y = (top + bot) / 2;
    });
    // regulars sitting with tea and newspaper
    const pick = () => seats.filter(s => !s.taken)[Math.floor(R() * seats.filter(s => !s.taken).length)];
    customer({ sx: 0, age: 3, sk: Math.floor(R() * 5), top: 0, bot: 0, mu: 1, beard: 1, ft: 1 }, pick(), 'tea');
    customer({ sx: 0, age: 2, sk: Math.floor(R() * 5), top: 4, bot: 2, mu: 1, ft: 1 }, pick(), 'tea');
    if (R() < 0.6) customer({ sx: 0, age: 1, sk: Math.floor(R() * 5), top: 7, bot: 4, hair: 2, ft: 3 }, pick(), 'cup');
    // the counter is also where you buy
    items.forEach((it, i) => spots.push({ x: ox - 1.3 + (i % 4) * 0.9, z: oz + counterZ + 0.9 + Math.floor(i / 4) * 0.5, r: 0.55, kind: 'item', item: it }));
  } else if (room === 'textile') {
    counter(3.6); keeper({ ...ownerLook, top: 0, bot: 1 });
    // racks of shirts and stacks of mundu, saree shelves at the back
    const wearItems = items.filter(it => it[2] === 'wear');
    const slots = []; for (let i = 0; i < 6; i++) { slots.push([-RW / 2 + 0.6, 0.0, -2.8 + i * 1.25, Math.PI / 2, 1.25]); slots.push([RW / 2 - 0.6, 0.0, -2.8 + i * 1.25, -Math.PI / 2, 1.25]); }
    for (const sx of [-1, 1]) { box(0.06, 1.05, 7.4, '#9aa1a8', sx * (RW / 2 - 0.35), 0.0, 0.0); solid(sx * (RW / 2 - 0.35), 0.2, 0.35, 3.8); }
    for (const sx of [-1, 1]) for (let y = 1.5; y < 3.2; y += 0.42) for (let z = -3.6; z < 3.7; z += 0.36) box(0.3, 0.1 + R() * 0.06, 0.3, ['#c1121f', '#f7f2e2', '#2a6f97', '#d9628f', '#3a5ba0', '#f4d35e', '#1f6fa8'][Math.floor(R() * 7)], sx * (RW / 2 - 0.2), y, z);
    placeItems(wearItems.length ? wearItems : items, slots);
    // mannequins in a mundu-shirt and a saree, mirror and trial room
    const m1 = makeCharacter({ sx: 0, age: 1, sk: 3, top: 9, bot: 1, ft: 0 }); m1.position.set(-1.8, 0, 2.6); m1.rotation.y = Math.PI; g.add(m1); solid(-1.8, 2.6, 0.3, 0.3);
    const m2 = makeCharacter({ sx: 1, age: 1, sk: 3, top: 13, bot: 8, hair: 1, ft: 0 }); m2.position.set(1.8, 0, 2.6); m2.rotation.y = Math.PI; g.add(m2); solid(1.8, 2.6, 0.3, 0.3);
    for (const m of [m1, m2]) { box(0.6, 0.08, 0.6, P('#222'), m.position.x, 0, m.position.z); }
    mirror(RW / 2 - 0.02, -3.9, -Math.PI / 2, 1.0, 1.8, 0.4);
    box(1.2, 2.3, 0.04, '#7b2cbf', -RW / 2 + 1.2, 0, -RD / 2 + 0.05);
  } else if (room === 'diner') {
    counter(2 + R() * 1.4); keeper({ ...ownerLook, top: catKey === 'fastfood' ? 13 : 0, bot: 0 });
    // wash basin (left or right wall)
    const bs = R() < 0.5 ? 1 : -1; box(0.6, 0.85, 0.4, P('#f1f1f1'), bs * (RW / 2 - 0.5), 0, -RD / 2 + 1.4); mirror(bs * (RW / 2 - 0.02), -RD / 2 + 1.4, -bs * Math.PI / 2, 0.5, 0.6, 1.2);
    // tables: the layout changes from shop to shop
    const LAYS = [[[-3.5, -0.6], [0, 0.6], [3.5, -0.6], [-3.5, 2.6], [3.5, 2.6]], [[-3.2, -0.4], [0, -0.4], [3.2, -0.4], [-3.2, 2.4], [0, 2.4], [3.2, 2.4]], [[-2.4, 0.2], [2.4, 0.2], [-2.4, 2.8], [2.4, 2.8]], [[-3.8, 0], [-1.3, 1.2], [1.3, 0], [3.8, 1.2], [0, 3.2]]];
    const lay = LAYS[Math.floor(R() * LAYS.length)];
    const steel = catKey === 'hotel' || catKey === 'veghotel', booth = catKey === 'finedine', stools = catKey === 'fastfood';
    for (const [x, z] of lay) {
      if (booth) { table(x, z, 1.3, 0.8); for (const sd of [-1, 1]) { box(1.4, 0.45, 0.5, P(ST.chair, 20), x, 0, z + sd * 0.75); box(1.4, 0.6, 0.14, P(ST.chair, 20), x, 0.45, z + sd * 0.98); seats.push({ x: ox + x - 0.35, z: oz + z + sd * 0.72, yaw: sd < 0 ? 0 : Math.PI, y: -0.46 }, { x: ox + x + 0.35, z: oz + z + sd * 0.72, yaw: sd < 0 ? 0 : Math.PI, y: -0.46 }); }
        add(new THREE.CylinderGeometry(0.01, 0.01, 1.1, 4), M('#222'), x, RH - 0.55, z); add(new THREE.ConeGeometry(0.22, 0.2, 14, 1, true), M('#d4a373', { glow: 0.6, ds: true }), x, RH - 1.15, z); }
      else if (steel && R() < 0.6) { table(x, z, 1.6, 0.7); bench(x, z - 0.65, 1.6, 0); bench(x, z + 0.65, 1.6, Math.PI); for (const lx of [-0.4, 0.4]) add(new THREE.CircleGeometry(0.2, 3, 0, Math.PI).rotateX(-Math.PI / 2), M('#2d6a4f', { glow: 0.3, ds: true }), x + lx, 0.775, z); }
      else if (stools) { add(new THREE.CylinderGeometry(0.45, 0.45, 0.04, 20), P(ST.table, 60), x, 1.02, z); add(new THREE.CylinderGeometry(0.05, 0.05, 1.0, 8), P('#222'), x, 0.5, z); solid(x, z, 0.45, 0.45); for (const a of [0, 2.1, 4.2]) { const sx = x + Math.sin(a) * 0.85, sz = z + Math.cos(a) * 0.85; add(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 14), P(ST.chair, 40), sx, 0.72, sz); add(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6), P('#333'), sx, 0.35, sz); seats.push({ x: ox + sx, z: oz + sz, yaw: a + Math.PI, y: -0.2 }); } }
      else { table(x, z, 1.3, 0.8); chairAt(x - 0.4, z - 0.65, 0); chairAt(x + 0.4, z - 0.65, 0); chairAt(x - 0.4, z + 0.65, Math.PI); chairAt(x + 0.4, z + 0.65, Math.PI); }
      if (!stools) add(new THREE.CylinderGeometry(0.07, 0.06, 0.22, 10), P(steel ? '#c9ced6' : '#e8f4f8', 140), x, 0.88, z);
    }
    // what each kind of eatery has on show
    if (catKey === 'biriyani') for (let i = 0; i < 3; i++) { const px = -RW / 2 + 1.2 + i * 1.1; add(new THREE.CylinderGeometry(0.42, 0.34, 0.6, 18), P('#b87333', 120), px, 0.3, -RD / 2 + 0.8); add(new THREE.CylinderGeometry(0.44, 0.44, 0.05, 18), P('#8a5a2b', 80), px, 0.62, -RD / 2 + 0.8); solid(px, -RD / 2 + 0.8, 0.45, 0.45); }
    if (catKey === 'fastfood' || catKey === 'restaurant') add(new THREE.PlaneGeometry(2.4, 0.9), new THREE.MeshBasicMaterial({ map: textTex(items.slice(0, 3).map(it => it[0] + ' ' + it[1]), catKey === 'fastfood' ? '#d00000' : '#283618', '#ffffff', 480, 180) }), 3.0, 2.3, -RD / 2 + 0.03);
    if (R() < 0.6) for (const sx of [-1, 1]) { const pz = 3.9; add(new THREE.CylinderGeometry(0.2, 0.16, 0.4, 10), P('#8d5524', 20), sx * (RW / 2 - 0.45), 0.2, pz); add(new THREE.SphereGeometry(0.35, 8, 6), M('#3a7d44'), sx * (RW / 2 - 0.45), 0.7, pz); }
    if (R() < 0.7) { const fan = new THREE.Group(); fan.position.set(0, RH - 0.25, 1.2); g.add(fan); for (let i = 0; i < 3; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.12), M('#8d99ae')); bl.position.x = 0.45; const h = new THREE.Group(); h.rotation.y = i * 2.094; h.add(bl); fan.add(h); } anims.push(t => { fan.rotation.y = t * 6; }); }
    const seatsFree = () => seats.filter(s => !s.taken);
    customer({ sx: 0, age: 1, sk: Math.floor(R() * 5), top: 2, bot: 4, mu: 1, ft: 3 }, seatsFree()[2], 'biriyani');
    customer({ sx: 1, age: 1, sk: Math.floor(R() * 5), top: 11, bot: 8, hair: 0, ft: 2 }, seatsFree()[3], 'plate');
    const back = []; for (let i = 0; i < Math.min(8, items.length); i++) back.push([-3.2 + i * 0.9, 0.98, counterZ, 0, 0.5]);
    for (let i = 0; i < Math.min(8, items.length); i++) { const it = items[i]; const m = itemModel(it[4] === 'plate' ? 'leaf' : it[4], it[3]); m.position.set(back[i][0] * 0.4, 0.98, counterZ + 0.05); m.scale.setScalar(0.7); g.add(m); }
    items.forEach((it, i) => spots.push({ x: ox - 1.2 + (i % 4) * 0.8, z: oz + counterZ + 0.9 + Math.floor(i / 4) * 0.5, r: 0.5, kind: 'item', item: it }));
  } else if (room === 'jewel') {
    // red velvet walls, glass counters with gold
    for (const sx of [-1, 1]) { box(0.8, 0.95, 6.5, M('#cfe8f5', { op: 0.3, glow: 0.5 }), sx * (RW / 2 - 1.3), 0, 0); box(0.8, 0.04, 6.5, P('#e8e8e8'), sx * (RW / 2 - 1.3), 0.95, 0); solid(sx * (RW / 2 - 1.3), 0, 0.45, 3.3); for (let z = -2.9; z < 3; z += 0.45) add(new THREE.TorusGeometry(0.1, 0.012, 6, 16).rotateX(Math.PI / 2), P('#ffcc33', 140), sx * (RW / 2 - 1.3), 0.6, z); }
    counter(3.6, true); keeper({ ...ownerLook, top: 0, bot: 5, ft: 4 }); keeper({ sx: 1, age: 1, sk, top: 13, bot: 8, hair: 1, ft: 2 }, -RW / 2 + 0.5, 0).rotation.y = Math.PI / 2;
    const slots = []; for (let i = 0; i < 6; i++) slots.push([-1.4 + i * 0.56, 0.99, counterZ, 0, 0.35]);
    placeItems(items, slots);
    for (const sx of [-1, 1]) chairAt(sx * 0.9, counterZ + 1.1, Math.PI);
  } else if (room === 'barber') {
    keeper({ ...ownerLook, top: 0, bot: 4 }, -1.4, -2.2).rotation.y = Math.PI / 2;
    for (const x of [-2.5, 0.5]) { const c = itemModel('chair'); c.position.set(x, 0, -3.3); c.rotation.y = Math.PI; g.add(c); solid(x, -3.3, 0.35, 0.35); mirror(x, -RD / 2 + 0.03, 0, 1.0, 1.2, 1.0); box(1.1, 0.05, 0.3, P('#ececec'), x, 0.95, -RD / 2 + 0.2); }
    bench(-3.5, 3.4, 2.6); bench(3.5, 3.4, 2.6);
    add(new THREE.CylinderGeometry(0.08, 0.08, 0.7, 12), M('#e63946', { glow: 0.5 }), -RW / 2 + 0.3, 2.2, -RD / 2 + 0.3);
    items.forEach((it, i) => spots.push({ x: ox + [-2.5, 0.5][i % 2], z: oz - 2.4, r: 0.55, kind: 'item', item: it, multi: true }));
  } else if (room === 'class') {
    box(5, 1.4, 0.05, '#1e4d2b', 0, 1.0, -RD / 2 + 0.05); add(new THREE.PlaneGeometry(4.6, 1.2), new THREE.MeshBasicMaterial({ map: textTex(['ഇന്നത്തെ ക്ലാസ്', 'കേരളം: നാട്, പുഴകൾ, മലകൾ'], '#1e4d2b', '#f1f1f1', 512, 160), transparent: true }), 0, 1.7, -RD / 2 + 0.09);
    keeper({ sx: 1, age: 2, sk, top: 14, bot: 8, hair: 1, ft: 2 }, -1.8, -RD / 2 + 1.0);
    for (let r = 0; r < 3; r++) for (const x of [-3, 0, 3]) { const d = itemModel('desk'); d.position.set(x, 0, -1.6 + r * 1.6); g.add(d); solid(x, -1.6 + r * 1.6, 0.45, 0.25); bench(x, -1.05 + r * 1.6, 1.4); }
    items.forEach((it, i) => spots.push({ x: ox - 1.5 + i * 1.5, z: oz - RD / 2 + 2.2, r: 0.7, kind: 'item', item: it }));
  } else if (room === 'clinic' || room === 'bank') {
    counter(4, room === 'bank'); if (room === 'bank') box(4, 0.9, 0.03, M('#cfe8f5', { op: 0.35, glow: 0.4 }), 0, 0.98, counterZ + 0.1);
    keeper(room === 'clinic' ? { sx: 0, age: 2, sk, top: 0, bot: 5, mu: 1, gl: 1, ft: 4 } : { ...ownerLook, top: 1, bot: 5, ft: 4 });
    if (room === 'clinic') { keeper({ sx: 1, age: 1, sk: (sk + 2) % 5, top: 19, bot: 9, hair: 1, ft: 2 }, 3.5, 0).rotation.y = -Math.PI / 2; const b = itemModel('bed'); b.position.set(4.4, 0, -2.4); g.add(b); solid(4.4, -2.4, 0.5, 0.95); box(0.02, 2.0, 2.6, '#8ecae6', 3.6, 0.1, -2.4); }
    else { add(new THREE.PlaneGeometry(1.2, 0.5), new THREE.MeshBasicMaterial({ map: textTex(['ടോക്കൺ 27'], '#111', '#ff3b30', 256, 96) }), -3.5, 2.6, -RD / 2 + 0.03); }
    for (let i = 0; i < 4; i++) chairAt(-3.8 + i * 0.6, 2.6, Math.PI); for (let i = 0; i < 4; i++) chairAt(2.0 + i * 0.6, 2.6, Math.PI);
    items.forEach((it, i) => spots.push({ x: ox - 1.5 + (i % 3) * 1.5, z: oz + counterZ + 0.9, r: 0.65, kind: 'item', item: it }));
  } else if (room === 'bikes') {
    counter(2.4); keeper({ ...ownerLook, top: 1, bot: 5 });
    for (const [x, z, ry] of [[-3.5, -1.0, 0.6], [-3.5, 1.8, 0.6], [3.5, -1.0, -0.6], [3.5, 1.8, -0.6]]) { const b = makeVehicle('bike', ['#1d3557', '#d00000', '#f6f6f6', '#111111'][Math.floor(R() * 4)]); b.position.set(x, 0, z); b.rotation.y = ry; g.add(b); solid(x, z, 0.5, 1.0); }
    const slots = [[-1.2, 0.98, counterZ, 0, 0.5], [-0.4, 0.98, counterZ, 0, 0.5], [0.4, 0.98, counterZ, 0, 0.5], [1.2, 0.98, counterZ, 0, 0.5], [0, 0, 1.0, Math.PI, 1.3]];
    placeItems(items.filter(it => it[4] !== 'bike'), slots.slice(0, 4)); const tr = items.find(it => it[4] === 'bike'); if (tr) spots.push({ x: ox - 3.5, z: oz - 1.0 + 1.3, r: 1.2, kind: 'item', item: tr });
  } else if (room === 'aquarium') {
    keeper(ownerLook, 0, counterZ - 0.75); counter(2.6);
    for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const tk = itemModel('tank'); tk.position.set(sx * (RW / 2 - 0.5), 0.9 + (i % 2) * 0.7, -2.5 + i * 1.6); tk.rotation.y = -sx * Math.PI / 2; tk.scale.setScalar(1.6); g.add(tk); box(0.8, 0.9, 1.4, P('#3d2b1f'), sx * (RW / 2 - 0.5), 0, -2.5 + i * 1.6); solid(sx * (RW / 2 - 0.5), -2.5 + i * 1.6, 0.45, 0.75); }
    const slots = [[-1.0, 0.98, counterZ, 0, 0.5], [-0.3, 0.98, counterZ, 0, 0.5], [0.4, 0.98, counterZ, 0, 0.5], [1.1, 0.98, counterZ, 0, 0.5], [0, 0, 1.5, Math.PI, 0.8]];
    placeItems(items, slots);
  } else if (room === 'office') {
    // a working agency office: desks with screens, printer, a waiting sofa
    counter(2.4); keeper({ ...ownerLook, top: 2, bot: 4, ft: 3 });
    for (const [x, z] of [[-3.6, -1.6], [-3.6, 1.0], [3.6, -1.6], [3.6, 1.0]]) { const d = itemModel('desk'); d.position.set(x, 0, z); g.add(d); solid(x, z, 0.5, 0.3); const pc = itemModel('pc'); pc.position.set(x, 0.77, z - 0.1); g.add(pc); chairAt(x, z + 0.55, Math.PI); }
    keeper({ sx: 0, age: 1, sk: (sk + 1) % 5, top: 6, bot: 4, hair: 2, ft: 3 }, -3.6, 1.55).rotation.y = Math.PI;
    const slots = [[-1.0, 0.98, counterZ, 0, 0.5], [-0.3, 0.98, counterZ, 0, 0.5], [0.4, 0.98, counterZ, 0, 0.5], [1.1, 0.98, counterZ, 0, 0.5], [-1.6, 0, 3.6, Math.PI, 1.1], [1.6, 0, 3.6, Math.PI, 1.1]];
    placeItems(items, slots);
  } else if (room === 'studio') {
    box(4, 3, 0.05, '#e9ecef', 0, 0, -RD / 2 + 0.3); keeper({ ...ownerLook, top: 2, bot: 4 }, 0, 1.5).rotation.y = Math.PI;
    const cam = itemModel('camera'); cam.position.set(0, 0, 1.0); g.add(cam); chairAt(0, -RD / 2 + 1.4, 0);
    items.forEach((it, i) => spots.push({ x: ox - 0.6 + i * 1.2, z: oz - RD / 2 + 2.2, r: 0.7, kind: 'item', item: it }));
  } else if (room === 'lobby') {
    counter(3.2); keeper({ ...ownerLook, top: 0, bot: 5, ft: 4 });
    for (const x of [-3.5, 3.5]) { box(2.0, 0.45, 0.8, P('#7a2a2a', 20), x, 0, 2.6); box(2.0, 0.5, 0.2, P('#7a2a2a', 20), x, 0.45, 2.95); solid(x, 2.7, 1.0, 0.45); for (const dx of [-0.5, 0.5]) seats.push({ x: ox + x + dx, z: oz + 2.6, yaw: Math.PI, y: -0.5 }); }
    if (catKey === 'cinema') for (const [x, c] of [[-3.5, '#e63946'], [3.5, '#3a86ff']]) add(new THREE.PlaneGeometry(1.4, 2.0), new THREE.MeshBasicMaterial({ map: textTex(['ഇന്നത്തെ', 'സിനിമ'], c, '#ffffff', 256, 360) }), x, 2.0, -RD / 2 + 0.04);
    items.forEach((it, i) => spots.push({ x: ox - 1.2 + (i % 3) * 1.2, z: oz + counterZ + 0.9 + Math.floor(i / 3) * 0.5, r: 0.55, kind: 'item', item: it }));
  } else if (room === 'showroom') {
    counter(2.4); keeper({ ...ownerLook, top: 1, bot: 5, ft: 4 }); keeper({ sx: 0, age: 1, sk: (sk + 2) % 5, top: 8, bot: 5, hair: 1, ft: 3 }, -2.0, 2.0).rotation.y = Math.PI;
    // podiums along the walls
    const slots = []; for (let i = 0; i < 5; i++) { slots.push([-RW / 2 + 0.9, 0.3, -3.0 + i * 1.55, Math.PI / 2, 1.0]); slots.push([RW / 2 - 0.9, 0.3, -3.0 + i * 1.55, -Math.PI / 2, 1.0]); }
    for (const s of slots.slice(0, items.length)) { box(0.9, 0.3, 0.9, P('#ffffff', 60), s[0], 0, s[2]); solid(s[0], s[2], 0.5, 0.5); }
    placeItems(items, slots);
  } else if (room === 'cafe') {
    // bakery / sweets / juice: glass display counter full of puffs and cakes, menu board, small tables to sit and eat
    counter(4.2, true); keeper({ ...ownerLook, top: 0, bot: 0, mu: 0 }); if (R() < 0.6) keeper({ sx: 1, age: 1, sk: (sk + 1) % 5, top: 13, bot: 8, hair: 1, ft: 2 }, -1.4, counterZ - 0.75);
    // trays inside the glass
    const tray = catKey === 'juice' ? ['juice', 'icecream', 'cup'] : catKey === 'sweets' ? ['sweet', 'sweet', 'chips'] : ['puff', 'cake', 'bun', 'puff'];
    for (let i = 0; i < 12; i++) { const f = makeFood(tray[i % tray.length]); f.position.set(-1.85 + i * 0.335, 0.45 + (i % 2) * 0.28, counterZ + 0.05); f.scale.setScalar(1.6); g.add(f); }
    if (catKey === 'bakery') { const c = itemModel('cake'); c.position.set(1.6, 0.99, counterZ); g.add(c); for (let i = 0; i < 4; i++) box(0.28, 0.14, 0.16, '#d08c3f', -RW / 2 + 1.0 + i * 0.4, 1.6, -RD / 2 + 0.25); }
    if (catKey === 'juice') { for (let i = 0; i < 3; i++) add(new THREE.CylinderGeometry(0.12, 0.1, 0.35, 12), M(['#ff9f1c', '#e63946', '#90be6d'][i], { op: 0.8, glow: 0.3 }), 0.9 + i * 0.35, 1.15, counterZ - 0.1); }
    // back shelf with jars
    box(4.6, 0.04, 0.3, P('#8d6e4c', 20), 0, 1.5, -RD / 2 + 0.2); for (let i = 0; i < 9; i++) add(new THREE.CylinderGeometry(0.09, 0.09, 0.26, 10), M(['#e9c46a', '#f4a261', '#e76f51', '#ffd6a5'][i % 4], { op: 0.85 }), -2.0 + i * 0.5, 1.65, -RD / 2 + 0.2);
    // menu board with prices
    add(new THREE.PlaneGeometry(2.6, 1.0), new THREE.MeshBasicMaterial({ map: textTex(['മെനു', ...items.filter(it => it[2] === 'energy').slice(0, 3).map(it => it[0] + '  ' + it[1])], '#3d2314', '#ffe8a3', 480, 200) }), -3.6, 2.0, -RD / 2 + 0.04);
    // round tables with two chairs each: sit and eat
    const rt = (x, z) => { add(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 20), P(ST.table === '#e9ecef' ? '#ffffff' : ST.table, 60), x, 0.76, z); add(new THREE.CylinderGeometry(0.05, 0.05, 0.76, 8), P('#333'), x, 0.38, z); add(new THREE.CylinderGeometry(0.22, 0.22, 0.03, 12), P('#333'), x, 0.015, z); solid(x, z, 0.42, 0.42); chairAt(x, z - 0.7, 0); chairAt(x, z + 0.7, Math.PI); };
    for (const [x, z] of [[-3.4, 0.4], [3.4, 0.4], [-3.4, 3.0], [3.4, 3.0]]) rt(x, z);
    if (R() < 0.7) { const fan = new THREE.Group(); fan.position.set(0, RH - 0.25, 1.5); g.add(fan); for (let i = 0; i < 3; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.12), M('#8d99ae')); bl.position.x = 0.45; const h = new THREE.Group(); h.rotation.y = i * 2.094; h.add(bl); fan.add(h); } anims.push(t => { fan.rotation.y = t * 6; }); }
    const free = () => seats.filter(s => !s.taken);
    customer({ sx: 0, age: 1, sk: Math.floor(R() * 5), top: 2, bot: 4, mu: 1, ft: 3 }, free()[1], tray[0]);
    if (R() < 0.6) customer({ sx: 1, age: 0, sk: Math.floor(R() * 5), top: 11, bot: 8, hair: 0, ft: 2 }, free()[4], catKey === 'juice' ? 'juice' : 'icecream');
    // buy at the counter front
    items.forEach((it, i) => spots.push({ x: ox - 1.65 + (i % 4) * 1.1, z: oz + counterZ + 0.9 + Math.floor(i / 4) * 0.55, r: 0.5, kind: 'item', item: it }));
  } else {
    // store or counter shop: wall shelves full of stock, a counter
    counter(3.2); keeper(ownerLook);
    shelfUnits(0.95, '#8d6e4c'); decoStock(['#e63946', '#f4a261', '#2a9d8f', '#e9c46a', '#264653', '#ffffff', '#8ecae6']);
    placeItems(items, sideSlots(0.95, 0.55));
  }
  // the counter is where you give stars and see the full list
  spots.push({ x: ox, z: oz + counterZ + 0.8, r: 0.9, kind: 'counter' });
  // way out
  spots.push({ x: ox, z: oz + RD / 2 - 0.6, r: 1.1, kind: 'door' });
  for (const n of npcs) if (!n.userData.seatedNpc) animateCharacter(n, 0, 0, false);

  const bounds = { minX: ox - RW / 2 + 0.35, maxX: ox + RW / 2 - 0.35, minZ: oz - RD / 2 + 0.35, maxZ: oz + RD / 2 - 0.35 };
  return {
    group: g, spots, seats, npcs, bounds, entry: { x: ox, z: oz + RD / 2 - 1.3, yaw: Math.PI }, height: RH,
    // keep the player inside the walls and out of counters and tables
    collide(p, r = 0.35) {
      for (const c of colliders) {
        const dx = p.x - c.x, dz = p.z - c.z; const px = Math.max(-c.hw, Math.min(c.hw, dx)), pz = Math.max(-c.hd, Math.min(c.hd, dz));
        let ex = dx - px, ez = dz - pz; const d = Math.hypot(ex, ez);
        if (d < r) { if (d < 1e-4) { const ox2 = c.hw - Math.abs(dx), oz2 = c.hd - Math.abs(dz); if (ox2 < oz2) p.x = c.x + Math.sign(dx || 1) * (c.hw + r); else p.z = c.z + Math.sign(dz || 1) * (c.hd + r); } else { p.x += ex / d * (r - d); p.z += ez / d * (r - d); } }
      }
      p.x = Math.max(bounds.minX, Math.min(bounds.maxX, p.x)); p.z = Math.max(bounds.minZ, Math.min(bounds.maxZ + 0.3, p.z));
    },
    update(t) { for (const a of anims) a(t); },
  };
}

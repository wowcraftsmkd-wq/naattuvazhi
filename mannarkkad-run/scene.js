// Mannarkkad Run: everything you see on the road. Streets are built in pieces as you run, from simple coloured
// blocks merged into one mesh per piece (one draw each, so phones stay smooth), in the same clean painted
// look as Naattuvazhi. Local coordinates of a road piece: x across the road (+x is the right side), y up, z = -s
// where s is the distance along the road.
import * as THREE from 'three';
import { mergeGeometries } from '../vendor/gltf/BufferGeometryUtils.js';
import { lam } from '../js/gfx.js';
import { qVehicle } from '../js/character.js';

export const LANE = 2.4, ROAD = 4.6, FRONT = 7.2;
const R = Math.random, pick = a => a[(R() * a.length) | 0], rr = (a, b) => a + R() * (b - a);
const FONT = '"Anek Malayalam","Noto Sans Malayalam",sans-serif';
export const VC = grain(lam({ vertexColors: true }));
export const VCD = grain(lam({ vertexColors: true, side: THREE.DoubleSide }));
// a fine grain and broad patches of wear on every painted surface (drawn in the shader from the world position, so it
// costs no texture): asphalt, plaster and leaves stop looking like flat plastic
function grain(m) {
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWg;').replace('#include <project_vertex>', '#include <project_vertex>\nvWg = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWg;
float gh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ vec2 q = vWg.xz + vWg.y * 0.7; float fine = gn(q * 9.0) * 0.6 + gn(q * 23.0) * 0.4; float broad = gn(q * 0.35) * 0.65 + gn(q * 1.3) * 0.35;
  diffuseColor.rgb *= 0.9 + 0.1 * fine; diffuseColor.rgb *= 0.93 + 0.1 * broad; }`);
  };
  m.customProgramCacheKey = () => 'vcGrain' + m.side; return m;
}
export const GLOW = new THREE.MeshBasicMaterial({ vertexColors: true });
const _c = new THREE.Color();

// ---------- a bag of coloured blocks that becomes one mesh ----------
export class MB {
  constructor() { this.g = []; this.l = []; }
  _push(geo, col, x, y, z, ry, rx, rz, lit) {
    if (rz) geo.rotateZ(rz); if (rx) geo.rotateX(rx); if (ry) geo.rotateY(ry); geo.translate(x, y, z);
    _c.set(col); const n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); if (geo.index == null) geo = geo.toNonIndexed(); (lit ? this.l : this.g).push(geo.index ? geo : geo); return geo;
  }
  box(w, h, d, x, y, z, col, ry = 0, rx = 0, rz = 0, lit = false) { return this._push(new THREE.BoxGeometry(w, h, d), col, x, y, z, ry, rx, rz, lit); }
  cyl(rt, rb, h, x, y, z, col, seg = 8, ry = 0, rx = 0, rz = 0) { return this._push(new THREE.CylinderGeometry(rt, rb, h, seg), col, x, y, z, ry, rx, rz); }
  sph(r, x, y, z, col, sx = 1, sy = 1, sz = 1, seg = 8) { const g = new THREE.SphereGeometry(r, seg, Math.max(4, seg - 2)); g.scale(sx, sy, sz); return this._push(g, col, x, y, z, 0, 0, 0); }
  cone(r, h, x, y, z, col, seg = 7, ry = 0, rx = 0, rz = 0) { return this._push(new THREE.ConeGeometry(r, h, seg), col, x, y, z, ry, rx, rz); }
  geo(g, col, x, y, z, ry = 0, rx = 0, rz = 0) { return this._push(g, col, x, y, z, ry, rx, rz); }
  build(shadow = true) {
    const out = new THREE.Group();
    for (const [list, mat] of [[this.g, VC], [this.l, GLOW]]) {
      if (!list.length) continue;
      const fixed = list.map(g => { const h = g.index ? g : g; for (const k of Object.keys(h.attributes)) if (!['position', 'normal', 'color'].includes(k)) h.deleteAttribute(k); return h.index ? h.toNonIndexed() : h; });
      const m = mergeGeometries(fixed, false); if (!m) continue; m.computeBoundingSphere();
      const mesh = new THREE.Mesh(m, mat); mesh.castShadow = shadow && mat === VC; mesh.receiveShadow = mat === VC; out.add(mesh);
      fixed.forEach(g => g.dispose());
    }
    return out;
  }
}

// ---------- boards: a flex board drawn in code, Malayalam big, English small ----------
const BCACHE = new Map();
export function boardTex(ml, en, bg, fg, style = 0, w = 512, h = 128) {
  const key = [ml, en, bg, fg, style, w, h].join('|'); if (BCACHE.has(key)) return BCACHE.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, bg); gr.addColorStop(1, shade(bg, -0.18)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (style === 1) { g.fillStyle = fg; g.fillRect(0, h * 0.88, w, h * 0.12); g.fillRect(0, 0, w, h * 0.06); }
  if (style === 2) { g.strokeStyle = fg; g.lineWidth = h * 0.05; g.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16); }
  if (style === 3) { g.fillStyle = shade(fg, 0); g.beginPath(); g.arc(h * 0.5, h * 0.5, h * 0.32, 0, 7); g.fill(); }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const fit = (t, wt, size, maxW) => { let s = size; do { g.font = `${wt} ${s}px ${FONT}`; s -= 2; } while (g.measureText(t).width > maxW && s > 10); };
  const x0 = style === 3 ? w / 2 + h * 0.3 : w / 2, mw = (style === 3 ? w - h * 1.1 : w - h * 0.3);
  if (en) { fit(ml, 800, h * 0.56, mw); g.fillText(ml, x0, h * 0.42); fit(en, 600, h * 0.2, mw); g.globalAlpha = 0.9; g.fillText(en.toUpperCase(), x0, h * 0.8); g.globalAlpha = 1; }
  else { fit(ml, 800, h * 0.62, mw); g.fillText(ml, x0, h * 0.53); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; BCACHE.set(key, t); return t;
}
function shade(hex, k) { const c = new THREE.Color(hex); const hsl = {}; c.getHSL(hsl); c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l + k))); return '#' + c.getHexString(); }
const BMAT = new Map();
function boardMat(tex) { if (!BMAT.has(tex)) BMAT.set(tex, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); return BMAT.get(tex); }
const PLANE = new THREE.PlaneGeometry(1, 1);
export function board(parent, tex, w, h, x, y, z, ry) { const m = new THREE.Mesh(PLANE, boardMat(tex)); m.scale.set(w, h, 1); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; }

export const SHOPS = [
  ['ഹോട്ടൽ രുചി', 'Hotel Ruchi', '#c1121f', '#fff3c4'], ['മലബാർ ടീ സ്റ്റാൾ', 'Malabar Tea Stall', '#1b5e20', '#ffe082'], ['ശ്രീ ഗണേഷ് ടെക്സ്റ്റൈൽസ്', 'Sree Ganesh Textiles', '#6a1b9a', '#ffffff'],
  ['ഫാത്തിമ ഫാൻസി', 'Fathima Fancy', '#ad1457', '#ffffff'], ['സഫ മൊബൈൽസ്', 'Safa Mobiles', '#0d47a1', '#ffffff'], ['ജനത മെഡിക്കൽസ്', 'Janatha Medicals', '#ffffff', '#1b7f3b'],
  ['ബിസ്മി സ്റ്റോഴ്സ്', 'Bismi Stores', '#f9a825', '#3e2723'], ['കൃഷ്ണ ജ്വല്ലറി', 'Krishna Jewellery', '#4a148c', '#ffd54f'], ['ന്യൂ സ്റ്റാർ ഫുട്‌വെയർ', 'New Star Footwear', '#212121', '#ffeb3b'],
  ['മാതാ ബുക്ക് സ്റ്റാൾ', 'Matha Book Stall', '#e65100', '#ffffff'], ['ഗ്രീൻ വാലി ബേക്കറി', 'Green Valley Bakery', '#2e7d32', '#ffffff'], ['കൂൾ ബാർ', 'Cool Bar · Juice', '#00acc1', '#ffffff'],
  ['കേരള ലോട്ടറി ഏജൻസി', 'Lottery Agency', '#fdd835', '#b71c1c'], ['റോയൽ ഹാർഡ്‌വെയേഴ്സ്', 'Royal Hardwares', '#37474f', '#ffca28'], ['ഫ്രണ്ട്സ് സ്റ്റുഡിയോ', 'Friends Photo Studio', '#000000', '#ff4081'],
  ['സിറ്റി ടൈലേഴ്സ്', 'City Tailors', '#5d4037', '#ffe0b2'], ['എവർഗ്രീൻ ഇലക്ട്രിക്കൽസ്', 'Evergreen Electricals', '#1565c0', '#fff59d'], ['മലയാളി മെസ്സ്', 'Malayali Mess · Meals Ready', '#b71c1c', '#ffffff'],
  ['ഹാപ്പി ചിക്കൻ സ്റ്റാൾ', 'Happy Chicken', '#ff6f00', '#ffffff'], ['സ്റ്റാർ ബാഗ് ഹൗസ്', 'Star Bag House', '#283593', '#ffffff'], ['ആയിഷ ഫ്രൂട്ട്സ്', 'Ayisha Fruits', '#43a047', '#fffde7'],
  ['പുതിയ പാത്രക്കട', 'Steel & Vessels', '#90a4ae', '#102027'], ['അമ്മ ഹോട്ടൽ', 'Amma Hotel · Porotta Beef', '#d84315', '#fff8e1'], ['വിന്നേഴ്സ് സ്പോർട്സ്', 'Winners Sports', '#1b5e20', '#ffffff'],
];
const MARKET = [['ആയിഷ ഫ്രൂട്ട്സ്', 'Fruits', '#43a047', '#fffde7'], ['പച്ചക്കറി', 'Vegetables', '#2e7d32', '#ffffff'], ['മീൻ മാർക്കറ്റ്', 'Fish Market', '#0277bd', '#ffffff'], ['പലചരക്ക്', 'Grocery', '#f57f17', '#3e2723'], ['ഉണക്കമീൻ', 'Dry Fish', '#6d4c41', '#ffffff'], ['വാഴക്കുല', 'Banana', '#f9a825', '#1b5e20']];
const WALLS = ['#f2e3b3', '#cfe8cf', '#f5c6c6', '#f7efe1', '#bfdcef', '#f6d68b', '#e7d4f2', '#d8e8b0', '#f2c9a0', '#e3e3e3', '#a8d5c8'];

let NIGHT = false; export function setNight(v) { NIGHT = v; }

// ---------- one shop building on one side ----------
function shop(mb, grp, side, s0, w, kind) {
  const zc = -(s0 + w / 2), fx = side * FRONT, wall = pick(WALLS), floors = kind === 'market' ? 1 : (R() < 0.5 ? 2 : (R() < 0.6 ? 1 : 3));
  const H = floors * 3.3 + 0.5, D = 7, ry = side > 0 ? -Math.PI / 2 : Math.PI / 2;
  mb.box(D, H, w - 0.15, side * (FRONT + D / 2), H / 2, zc, wall);
  // ground floor shop front: dark inside, a half-rolled shutter, a sunshade slab, the board
  const ow = w - 0.9;
  mb.box(0.1, 2.5, ow, fx - side * 0.02, 1.3, zc, NIGHT ? '#c9984f' : '#3b332c', 0, 0, 0, NIGHT);
  mb.box(0.16, 0.7, ow, fx - side * 0.06, 2.25, zc, '#9aa3a8');
  for (let i = 0; i < 4; i++) mb.box(0.17, 0.03, ow, fx - side * 0.07, 2.0 + i * 0.16, zc, '#7d868c');
  mb.box(1.3, 0.14, w + 0.1, fx - side * 0.6, 2.95, zc, shade(wall, 0.08));
  mb.box(0.12, 0.95, w - 0.3, fx - side * 0.04, 3.55, zc, shade(wall, -0.25));
  const S = kind === 'market' ? pick(MARKET) : pick(SHOPS);
  board(grp, boardTex(S[0], S[1], S[2], S[3], (R() * 4) | 0), w - 0.5, 0.82, fx - side * 0.11, 3.55, zc, ry);
  // goods out front
  const g = R();
  if (kind === 'market' || g < 0.3) { // fruit and vegetable piles on a low table
    mb.box(0.9, 0.7, ow * 0.8, fx - side * 0.8, 0.35 + 0.18, zc, '#8d6e4f');
    for (let i = 0; i < 7; i++) mb.sph(0.22, fx - side * rr(0.55, 1.05), 0.98, zc + rr(-ow * 0.35, ow * 0.35), pick(['#f57f17', '#c62828', '#fdd835', '#7cb342', '#fb8c00', '#2e7d32']), 1, 0.8, 1, 6);
    if (R() < 0.6) for (let i = 0; i < 3; i++) { const z = zc + rr(-ow * 0.4, ow * 0.4); mb.cyl(0.12, 0.16, 0.7, fx - side * 0.9, 2.45, z, '#e8c33a', 7); } // banana bunches hanging
  } else if (g < 0.55) { for (let i = 0; i < 3; i++) mb.box(0.5, rr(0.4, 0.9), 0.5, fx - side * rr(0.5, 1.1), 0.45, zc + rr(-ow * 0.35, ow * 0.35), pick(['#d7ccc8', '#bcaaa4', '#ffcc80', '#90caf9'])); }
  else if (g < 0.7) { for (let i = 0; i < 2; i++) { const z = zc + rr(-ow * 0.3, ow * 0.3); mb.box(0.42, 0.05, 0.42, fx - side * 1.0, 0.45, z, '#e53935'); mb.box(0.42, 0.45, 0.05, fx - side * 1.2, 0.68, z, '#e53935'); } } // red plastic chairs at a tea shop
  // upper floors: windows with sunshades, a parapet, sometimes a sloped tiled roof
  for (let f = 1; f < floors; f++) {
    const y = f * 3.3 + 1.5; const nw = Math.max(1, Math.floor(w / 2.4));
    mb.box(0.2, 0.2, w - 0.1, fx - side * 0.06, f * 3.3 + 0.15, zc, shade(wall, -0.16)); // the floor's band
    const lit = NIGHT && R() < 0.6, fr = pick(['#efe9dc', '#e2d6bf', '#cfd8dc', '#6d4c41']);
    for (let i = 0; i < nw; i++) { const z = zc - w / 2 + (i + 0.5) * w / nw;
      mb.box(0.1, 1.5, 1.32, fx - side * 0.01, y, z, fr); // frame
      mb.box(0.1, 1.28, 1.1, fx - side * 0.04, y, z, lit ? '#d9b16a' : '#2d4a5e', 0, 0, 0, lit); // glass
      mb.box(0.12, 1.28, 0.04, fx - side * 0.05, y, z, fr); mb.box(0.12, 0.04, 1.1, fx - side * 0.05, y + 0.2, z, fr); // the window's cross bars
      for (const dz of [-0.3, 0.3]) mb.box(0.03, 1.2, 0.025, fx - side * 0.1, y, z + dz, '#3a3a3a'); // a grill
      mb.box(0.24, 0.07, 1.42, fx - side * 0.1, y - 0.78, z, shade(wall, -0.2)); // sill
      mb.box(0.7, 0.08, 1.5, fx - side * 0.34, y + 0.85, z, shade(wall, -0.12)); }
  }
  for (const k of [-1, 1]) mb.box(0.24, H, 0.3, fx - side * 0.05, H / 2, zc + k * (w / 2 - 0.2), shade(wall, -0.1)); // corner pillars
  if (R() < 0.62 && kind !== 'market') { // a Kerala tiled roof: two slopes of terracotta with rows of tiles, eaves and a ridge
    const rw = w + 0.6, tile = pick(['#b5523b', '#a8452f', '#c0603f']), dark = '#7f3322';
    for (const k of [-1, 1]) { const cx = side * (FRONT + D / 2) + k * side * D * 0.27, cy = H + 1.0, rz = k * side * 0.52, cs = Math.cos(rz), sn = Math.sin(rz);
      mb.box(D * 0.66, 0.16, rw, cx, cy, zc, tile, 0, 0, rz);
      for (let j = 0; j < 7; j++) { const t = -D * 0.31 + j * D * 0.1; mb.box(0.07, 0.09, rw, cx + t * cs - 0.1 * sn, cy + t * sn + 0.1 * cs, zc, dark, 0, 0, rz); }
      for (let j = 0; j < Math.floor(rw / 0.6); j++) { const z = zc - rw / 2 + 0.3 + j * 0.6; mb.box(D * 0.64, 0.05, 0.05, cx - 0.09 * sn, cy + 0.09 * cs, z, shade(tile, -0.12), 0, 0, rz); } }
    mb.box(0.34, 0.34, rw, side * (FRONT + D / 2), H + 1.76, zc, dark);
    mb.box(D + 0.4, 0.12, rw, side * (FRONT + D / 2), H + 0.1, zc, shade(wall, -0.2)); }
  else { mb.box(D, 0.5, w - 0.15, side * (FRONT + D / 2), H + 0.25, zc, shade(wall, -0.06)); if (R() < 0.3) { mb.cyl(0.6, 0.6, 1.1, side * (FRONT + 4), H + 1.0, zc, '#2b6cb0', 10); } } // a blue water tank on the terrace
  // night: a tube light in the shop front
  if (NIGHT) mb.box(0.06, 0.06, ow * 0.7, fx - side * 0.3, 2.78, zc, '#fffbe6', 0, 0, 0, true);
}

function palm(mb, x, z, h = rr(6, 9)) {
  const lean = rr(-0.18, 0.18), n = 4; let px = x, py = 0;
  for (let i = 0; i < n; i++) { const sh = h / n; const a = lean * (i + 1) / n; mb.cyl(0.17 - i * 0.02, 0.2 - i * 0.02, sh + 0.1, px + Math.sin(a) * sh / 2, py + sh / 2, z, '#8a6d4e', 6, 0, 0, -a); px += Math.sin(a) * sh; py += Math.cos(a) * sh; }
  for (let k = 0; k < 11; k++) { const a = k / 11 * Math.PI * 2 + rr(-0.2, 0.2); const g = new THREE.ConeGeometry(0.42, 3.4, 6); g.scale(1, 1, 0.16); g.translate(0, 1.6, 0); g.rotateX(Math.PI / 2 + 0.75); g.rotateY(a); mb.geo(g, k % 2 ? '#3f8f3a' : '#2f7a30', px, py, z); }
  mb.sph(0.35, px, py - 0.25, z, '#6b8e23', 1, 1, 1, 6);
}
function tree(mb, x, z, s = 1, y0 = 0) { mb.cyl(0.16 * s, 0.26 * s, 2.6 * s, x, y0 + 1.3 * s, z, '#6d4c34', 8); const c = pick(['#3c8d40', '#2e7d32', '#4e9a3c', '#357a38']); mb.sph(1.45 * s, x, y0 + 3.2 * s, z, c, 1, 0.85, 1, 12); for (let i = 0; i < 4; i++) { const a = i * 1.7 + R(); mb.sph(rr(0.8, 1.05) * s, x + Math.cos(a) * 0.9 * s, y0 + rr(3.3, 4.1) * s, z + Math.sin(a) * 0.9 * s, pick(['#58a64a', '#46953f', c]), 1, 0.85, 1, 10); } }
function post(mb, x, z, light) {
  mb.box(0.2, 7.2, 0.2, x, 3.6, z, '#b8b8b0'); mb.box(1.6, 0.12, 0.12, x, 6.9, z, '#8f8f88', Math.PI / 2);
  if (light) { const sd = Math.sign(-x); mb.box(1.4, 0.08, 0.08, x + sd * 0.7, 6.0, z, '#8f8f88'); mb.box(0.5, 0.12, 0.25, x + sd * 1.35, 5.95, z, NIGHT ? '#fff2c0' : '#dfe6e9', 0, 0, 0, NIGHT); }
}

// ---------- the road and footpaths for a stretch ----------
function road(mb, s0, s1, theme) {
  const L = s1 - s0, zc = -(s0 + L / 2);
  mb.box(ROAD * 2, 0.06, L, 0, 0.0, zc, theme === 'ghat' ? '#44474b' : '#3d4146');
  for (let s = Math.ceil(s0 / 5) * 5; s < s1; s += 5) for (const x of [-LANE / 2, LANE / 2]) mb.box(0.12, 0.02, 2.2, x, 0.04, -(s + 1.1), '#e9e6da');
  for (const x of [-ROAD + 0.25, ROAD - 0.25]) mb.box(0.14, 0.02, L, x, 0.04, zc, theme === 'ghat' || theme === 'bridge' ? '#f2c230' : '#e9e6da');
  if (theme === 'bridge' || theme === 'ghat') return;
  // a used road: tar patches, a manhole, oil drips down the middle of the lanes, a crack or two
  for (let i = 0; i < Math.round(L / 9); i++) { const pw = rr(0.7, 2.4), pl = rr(0.8, 3.2); mb.box(pw, 0.012, pl, rr(-ROAD + 0.8, ROAD - 0.8), 0.036, -(s0 + R() * L), pick(['#373a3f', '#42464b', '#34373b']), rr(-0.2, 0.2)); }
  if (R() < 0.5) { { const mx = pick([-LANE, 0, LANE]) * 0.9 + rr(-0.3, 0.3), mz = -(s0 + R() * L); mb.cyl(0.38, 0.38, 0.016, mx, 0.038, mz, '#6b6e72', 16); mb.cyl(0.3, 0.3, 0.02, mx, 0.04, mz, '#55585c', 16); } }
  for (let i = 0; i < Math.round(L / 6); i++) { const x = pick([-LANE, 0, LANE]) + rr(-0.15, 0.15); mb.cyl(rr(0.15, 0.32), rr(0.15, 0.32), 0.008, x, 0.035, -(s0 + R() * L), '#34363a', 9); }
  for (let i = 0; i < Math.round(L / 14); i++) mb.box(0.03, 0.01, rr(0.8, 2), rr(-ROAD + 0.5, ROAD - 0.5), 0.037, -(s0 + R() * L), '#24262a', rr(-0.8, 0.8));
  for (const side of [-1, 1]) {
    mb.box(FRONT - ROAD, 0.2, L, side * (ROAD + (FRONT - ROAD) / 2), 0.1, zc, theme === 'market' ? '#a59d8f' : '#bdb6a8');
    // painted curb: yellow and black blocks
    for (let s = Math.ceil(s0); s < s1; s += 1) mb.box(0.16, 0.22, 1, side * (ROAD + 0.08), 0.11, -(s + 0.5), (Math.floor(s) % 2) ? '#f2c230' : '#2a2a2a');
  }
}

// ---------- life on the footpath: parked scooters and bikes, tea-shop chairs, a blue drum, a bucket, flower pots ----------
function scooter(mb, x, z, a, col, bike) {
  const c = Math.cos(a), sn = Math.sin(a), P = (lx, lz) => [x + lx * c + lz * sn, z - lx * sn + lz * c];
  const at = (w, h, d, lx, y, lz, cl) => { const [px, pz] = P(lx, lz); mb.box(w, h, d, px, y, pz, cl, a); };
  for (const lz of [-0.62, 0.62]) { const [px, pz] = P(0, lz); mb.cyl(0.25, 0.25, 0.1, px, 0.25, pz, '#1b1b1b', 12, a, 0, Math.PI / 2); mb.cyl(0.12, 0.12, 0.11, px, 0.25, pz, '#9e9e9e', 8, a, 0, Math.PI / 2); }
  if (bike) { at(0.24, 0.24, 0.55, 0, 0.82, 0.12, col); at(0.12, 0.3, 0.9, 0, 0.5, -0.05, '#2b2b2b'); at(0.28, 0.1, 0.62, 0, 0.92, -0.32, '#1c1c1c'); at(0.08, 0.5, 0.08, 0, 0.75, 0.6, '#3a3a3a'); }
  else { at(0.34, 0.42, 0.86, 0, 0.5, -0.12, col); at(0.3, 0.08, 0.5, 0, 0.3, 0.2, '#4a4a4a'); at(0.36, 0.72, 0.14, 0, 0.66, 0.5, col); at(0.3, 0.1, 0.6, 0, 0.79, -0.28, '#1e1e1e'); }
  at(0.64, 0.05, 0.05, 0, 1.08, 0.52, '#222'); at(0.14, 0.1, 0.07, 0, 0.96, 0.6, '#fffbe0'); at(0.1, 0.05, 0.05, 0, 0.6, -0.72, '#c62828');
}
function streetLife(mb, s0, s1, theme) {
  const L = s1 - s0, VC2 = ['#c62828', '#1565c0', '#f5f5f5', '#212121', '#6d4c41', '#00897b', '#9e9e9e', '#ad1457'];
  for (const side of [-1, 1]) {
    let s = s0 + rr(1, 6);
    while (s < s1 - 1) {
      const r = R(), x = side * (ROAD + rr(0.7, 1.3)), z = -s;
      if (r < 0.42) { // a row of parked two-wheelers, nose to the shops
        const n = 1 + Math.floor(R() * 3); for (let i = 0; i < n && s < s1 - 1; i++) { scooter(mb, side * (ROAD + 1.05), -s, side > 0 ? -Math.PI / 2 + 0.35 : Math.PI / 2 - 0.35, pick(VC2), R() < 0.4); s += 0.85; }
      } else if (r < 0.55) { // red plastic chairs and a stool outside a tea shop
        const col = pick(['#d32f2f', '#1976d2', '#f9a825']); for (let i = 0; i < 2; i++) { const zz = z - i * 0.6; mb.box(0.42, 0.05, 0.42, x, 0.45, zz, col); mb.box(0.42, 0.45, 0.05, x + side * 0.2, 0.7, zz, col, Math.PI / 2); for (const dx of [-0.17, 0.17]) for (const dz of [-0.17, 0.17]) mb.box(0.04, 0.45, 0.04, x + dx, 0.22, zz + dz, col); }
      } else if (r < 0.63) { mb.cyl(0.3, 0.3, 0.85, x, 0.53, z, '#1565c0', 12); mb.cyl(0.31, 0.31, 0.05, x, 0.97, z, '#0d47a1', 12); }   // the blue water drum
      else if (r < 0.7) { mb.cyl(0.18, 0.14, 0.3, x, 0.35, z, '#e65100', 8); mb.sph(0.2, x, 0.6, z, '#2e7d32', 1, 0.7, 1, 6); }   // a flower pot
      else if (r < 0.76) { mb.box(0.5, 0.6, 0.4, x, 0.5, z, '#8d6e63'); mb.box(0.52, 0.04, 0.42, x, 0.82, z, '#5d4037'); }   // a wooden crate
      s += rr(2.5, 6.5);
    }
  }
}

// ---------- scenery for one piece of road (one mesh, its boards, and what lives in it) ----------
export function buildChunk(seg, s0, s1, theme, opts = {}) {
  const grp = new THREE.Group(); const mb = new MB();
  road(mb, s0, s1, theme);
  const L = s1 - s0;
  if (theme === 'bridge') {
    const zc = -(s0 + L / 2);
    mb.box(ROAD * 2 + 2.6, 1.0, L, 0, -0.5, zc, '#c9c2b5');
    for (const side of [-1, 1]) {
      mb.box(1.3, 0.3, L, side * (ROAD + 0.65), 0.15, zc, '#d9d3c6');
      for (let s = Math.ceil(s0 / 2.5) * 2.5; s < s1; s += 2.5) mb.box(0.18, 1.0, 0.18, side * (ROAD + 1.2), 0.75, -s, '#f4f1ea');
      mb.box(0.16, 0.14, L, side * (ROAD + 1.2), 1.28, zc, '#f4f1ea'); mb.box(0.12, 0.1, L, side * (ROAD + 1.2), 0.75, zc, '#f4f1ea');
      if (Math.floor(s0 / 30) !== Math.floor(s1 / 30)) { const s = Math.floor(s1 / 30) * 30; mb.box(0.16, 5.5, 0.16, side * (ROAD + 1.1), 2.75, -s, '#cfd8dc'); mb.box(1.2, 0.08, 0.1, side * (ROAD + 0.55), 5.45, -s, '#cfd8dc'); mb.box(0.45, 0.1, 0.22, side * (ROAD + 0.0), 5.4, -s, NIGHT ? '#fff2c0' : '#eceff1', 0, 0, 0, NIGHT); }
      // banks far out: sand, palms, the town's backs
      mb.box(20, 1.2, L, side * 46, -2.4, zc, '#c8b48a'); mb.box(40, 3.5, L, side * 66, -1.4, zc, '#4d8b3d');
      for (let i = 0; i < Math.round(L / 9); i++) palm(mb, side * rr(42, 60), -(s0 + R() * L), rr(7, 11));
    }
    // piers under the deck
    if (Math.floor(s0 / 40) !== Math.floor(s1 / 40)) { const s = Math.floor(s1 / 40) * 40; mb.box(ROAD * 2, 4, 1.6, 0, -3, -s, '#b0a899'); }
  } else if (theme === 'ghat') {
    const zc = -(s0 + L / 2);
    mb.box(1.4, 0.06, L, -(ROAD + 0.7), 0.0, zc, '#8d7b5a'); mb.box(2, 0.06, L, ROAD + 1.0, 0.0, zc, '#8d7b5a');
    // left: rock cut wall with trees on top; right: crash barrier and a drop to the valley
    for (let s = s0; s < s1; s += 3) { const h = rr(5, 9); mb.box(rr(2.2, 3.2), h, 3.2, -(ROAD + 2.6 + rr(0, 0.6)), h / 2, -(s + 1.5), pick(['#8a7f72', '#7d7468', '#968a7a', '#6f675d']), rr(-0.1, 0.1)); if (R() < 0.45) tree(mb, -(ROAD + rr(4, 7)), -(s + 1.5), rr(1, 1.4), h - 0.5); }
    for (let s = Math.ceil(s0 / 2) * 2; s < s1; s += 2) mb.box(0.15, 0.7, 0.15, ROAD + 0.6, 0.35, -s, '#5d5d5d');
    for (let s = Math.ceil(s0 / 2) * 2; s < s1; s += 2) mb.box(0.08, 0.32, 2, ROAD + 0.55, 0.62, -(s + 1), (Math.floor(s / 2) % 2) ? '#f2c230' : '#202020');
    mb.box(12, 1, L, ROAD + 8, -4, zc, '#4f7d3a');
    for (let i = 0; i < Math.round(L / 4); i++) tree(mb, ROAD + rr(3, 22), -(s0 + R() * L), rr(1.0, 1.9), -rr(2, 7));
    if (R() < 0.35) { const s = rr(s0, s1); const m = new THREE.Group(); const mm = new MB(); mm.sph(0.2, 0, 0.32, 0, '#6d5135', 1, 1.2, 1); mm.sph(0.13, 0, 0.62, 0.05, '#7b5d40'); mm.sph(0.07, 0, 0.6, 0.15, '#d9b38c'); mm.cyl(0.03, 0.02, 0.5, 0, 0.3, -0.25, '#6d5135', 5, 0, 0.9); m.add(mm.build()); m.position.set(ROAD + 0.6, 0.95, -s); m.rotation.y = -Math.PI / 2 + rr(-0.5, 0.5); grp.add(m); } // a monkey sitting on the barrier
    if (Math.floor(s0 / 120) !== Math.floor(s1 / 120)) { const s = Math.floor(s1 / 120) * 120; mb.box(0.12, 2.2, 0.12, -(ROAD + 1.1), 1.1, -s, '#eeeeee'); board(grp, boardTex('അട്ടപ്പാടി ചുരം', 'Drive slow · Ghat road', '#1b5e20', '#ffffff', 2), 1.8, 0.7, -(ROAD + 1.0), 2.4, -s, Math.PI / 2); }
  } else {
    // town, market and bus stand: shops along both sides, with lanes in between
    for (const side of [-1, 1]) {
      if (theme === 'stand' && side < 0 && !opts.noStand) { standSide(mb, grp, s0, s1); continue; }
      let s = s0; while (s < s1 - 1) {
        let w = Math.min(rr(4.5, 8.5), s1 - s); if (w < 2.5) break;
        if (R() < 0.12 && w > 4) { // a gap: a side lane with a palm or two
          mb.box(7, 0.08, w, side * (FRONT + 3.5), 0.03, -(s + w / 2), '#8f8a7e'); palm(mb, side * (FRONT + rr(2, 5)), -(s + w / 2), rr(6, 9)); if (R() < 0.5) tree(mb, side * (FRONT + 6), -(s + w * 0.3));
        } else shop(mb, grp, side, s, w, theme);
        if (theme === 'market' && R() < 0.55) { // plastic sheet over the footpath, on bamboo poles
          const col = pick(['#1e63c6', '#ff7a1a', '#2e9e4f', '#d8312b']); mb.box(2.3, 0.04, w - 0.3, side * (FRONT - 1.2), 2.65, -(s + w / 2), col, 0, 0, side * 0.12); for (const z of [s + 0.3, s + w - 0.3]) mb.cyl(0.04, 0.04, 2.6, side * (FRONT - 2.3), 1.3, -z, '#c9a46a', 5);
        }
        s += w;
      }
      // electric posts, wires and street lights on the footpath
      for (let s2 = Math.ceil(s0 / 32) * 32 + (side > 0 ? 16 : 0); s2 < s1; s2 += 32) post(mb, side * (ROAD + 0.9), -s2, true);
      for (const y of [6.55, 6.85]) mb.box(0.03, 0.03, L, side * (ROAD + 0.9 + (y > 6.7 ? 0.5 : -0.5)), y, -(s0 + L / 2), '#2b2b2b');
    }
    if (!(theme === 'stand' && !opts.noStand)) streetLife(mb, s0, s1, theme);
    // festival buntings strung across the road now and then
    if (R() < (theme === 'market' ? 0.6 : 0.3)) { const s = rr(s0 + 2, s1 - 2), y = 5.2; const cols = ['#e53935', '#fdd835', '#43a047', '#1e88e5', '#fb8c00', '#ffffff']; mb.box((ROAD + 0.9) * 2, 0.02, 0.02, 0, y + 0.18, -s, '#444');
      for (let x = -ROAD - 0.6, i = 0; x < ROAD + 0.7; x += 0.42, i++) mb.cone(0.15, 0.3, x, y - Math.sin((x + ROAD) / (2 * ROAD + 1.8) * Math.PI) * 0.45, -s, cols[i % cols.length], 3, 0, Math.PI, 0); }
    // the trees behind everything, so gaps never show the empty world
    for (const side of [-1, 1]) { const zc = -(s0 + L / 2); mb.box(3, 7, L, side * (FRONT + 10), 3.5, zc, '#3f7a3a'); for (let i = 0; i < Math.round(L / 7); i++) mb.sph(rr(2, 3.2), side * (FRONT + rr(9, 12)), rr(6.5, 8.5), -(s0 + R() * L), pick(['#3c8d40', '#2e7d32', '#4e9a3c']), 1, 0.8, 1, 6); }
  }
  grp.add(mb.build(theme !== 'bridge'));
  return grp;
}

// ---------- the bus stand side: the stand building, shelters, buses waiting ----------
const BUSLIV = [['#1d5fbf', '#f4f1e6'], ['#c62828', '#fff3c4'], ['#2e7d32', '#ffffff'], ['#6a1b9a', '#ffd54f'], ['#ef6c00', '#ffffff'], ['#00838f', '#ffffff']];
const ROUTES = ['പാലക്കാട്', 'പെരിന്തൽമണ്ണ', 'അട്ടപ്പാടി', 'കോഴിക്കോട്', 'തൃശ്ശൂർ', 'ചെർപ്പുളശ്ശേരി', 'കോങ്ങാട്', 'ആനക്കട്ടി'];
export function busModel(liv, route) {
  const qb = qVehicle('Bus', 10.5, { Bottom: liv[0], Top: liv[1], Material: '#151515', Bumper: '#202020', Windows: '#22303c', Lights: '#fff3c4', Details: '#2a2a2a' });
  if (!qb) { const g = new THREE.Group(); const mb = new MB(); mb.box(2.5, 2.6, 10.5, 0, 1.75, 0, liv[0]); mb.box(2.52, 0.8, 9.6, 0, 2.3, 0, '#22303c'); mb.box(2.54, 0.35, 10.52, 0, 1.0, 0, liv[1]); for (const z of [3.4, -3.4]) for (const x of [-1.1, 1.1]) mb.cyl(0.5, 0.5, 0.35, x, 0.5, z, '#151515', 10, 0, 0, Math.PI / 2); g.add(mb.build()); return g; }
  qb.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(qb);
  board(qb, boardTex(route, '', '#111111', '#ffd60a', 0, 512, 96), 1.9, 0.34, 0, bb.max.y - 0.32, bb.max.z + 0.04, 0);
  for (const sx of [-1, 1]) board(qb, boardTex(route, '', '#ffffff', liv[0], 1, 512, 96), 3.2, 0.42, sx * (bb.max.x + 0.02), bb.max.y - 0.55, 1.5, sx * Math.PI / 2);
  return qb;
}
function standSide(mb, grp, s0, s1) {
  const L = s1 - s0, zc = -(s0 + L / 2);
  mb.box(18, 0.08, L, -(FRONT + 9), 0.02, zc, '#4a4e52'); // the bus yard
  mb.box(0.25, 0.25, L, -(FRONT + 0.1), 0.12, zc, '#d9d3c6');
  // a long shelter roof on pillars with benches, at the back of the yard
  mb.box(5, 0.25, L, -(FRONT + 15), 4.0, zc, '#e7e2d6'); mb.box(5.2, 0.1, L + 0.2, -(FRONT + 15), 4.18, zc, '#c0392b');
  for (let s = Math.ceil(s0 / 6) * 6; s < s1; s += 6) { mb.box(0.35, 4, 0.35, -(FRONT + 13), 2, -s, '#d9d3c6'); mb.box(0.35, 4, 0.35, -(FRONT + 17), 2, -s, '#d9d3c6'); mb.box(0.5, 0.45, 3, -(FRONT + 14.5), 0.25, -(s + 3), '#6d4c41'); }
  mb.box(6, 6, L, -(FRONT + 20.5), 3, zc, '#f2e3b3');
  for (let s = s0; s < s1 - 12; s += rr(13, 17)) { const b = busModel(pick(BUSLIV), pick(ROUTES)); b.position.set(-(FRONT + rr(4.5, 8)), 0, -(s + 6)); b.rotation.y = R() < 0.5 ? Math.PI : 0; grp.add(b); }
  if (Math.floor(s0 / 200) !== Math.floor(s1 / 200) || s0 < 1) { const s = s0 < 1 ? 18 : Math.floor(s1 / 200) * 200; mb.box(0.3, 5, 0.3, -(FRONT + 1), 2.5, -s + 4, '#9e9e9e'); mb.box(0.3, 5, 0.3, -(FRONT + 1), 2.5, -s - 4, '#9e9e9e'); board(grp, boardTex('മണ്ണാർക്കാട് ബസ് സ്റ്റാൻഡ്', 'Mannarkkad Bus Stand', '#0d47a1', '#ffffff', 1, 1024, 192), 8.4, 1.6, -(FRONT + 0.8), 5.2, -s, Math.PI / 2); }
}

// ---------- a junction: crossing, corner buildings, a wall straight ahead, and the open side roads ----------
export function buildJunction(L, open, theme, names) {
  const grp = new THREE.Group(); const mb = new MB();
  const W = ROAD + 2.6; // half size of the crossing
  if (theme === 'ghat') {
    mb.box(W * 2, 0.06, W * 2, 0, 0, -L, '#44474b');
    // straight ahead: the hillside, a big rock and a crash barrier
    for (let x = -14; x <= 14; x += 3) { const h = rr(6, 10); mb.box(3.2, h, 3, x, h / 2, -(L + W + 2 + rr(0, 1)), pick(['#8a7f72', '#7d7468', '#968a7a'])); if (R() < 0.5) tree(mb, x, -(L + W + 4), 1.2, h - 0.5); }
    for (let x = -W; x <= W; x += 2) mb.box(2, 0.32, 0.08, x + 1, 0.62, -(L + W - 0.2), (Math.round(x / 2) % 2) ? '#f2c230' : '#202020');
    for (const side of [-1, 1]) if (!open.includes(side)) { for (let s = -W; s <= W; s += 3) { const h = rr(6, 9); mb.box(3, h, 3.2, side * (W + 1.6), h / 2, -(L + s), pick(['#8a7f72', '#7d7468'])); } }
    for (const side of open) { const L2 = 46; mb.box(L2, 0.06, ROAD * 2, side * (W + L2 / 2), 0, -L, '#44474b'); for (let x = W; x < W + L2; x += 3) { const h = rr(5, 9); mb.box(3, h, 2.6, side * (x + 1.5), h / 2, -(L + ROAD + 2.2), pick(['#8a7f72', '#7d7468', '#968a7a'])); if (R() < 0.6) tree(mb, side * (x + 1.5), -(L - ROAD - 5), rr(1, 1.6), -2); } }
  } else {
    mb.box(W * 2, 0.06, W * 2, 0, 0, -L, '#3d4146');
    for (let i = -3; i <= 3; i++) mb.box(0.5, 0.02, 3, i * 1.2, 0.04, -(L - W + 2), '#f0f0f0'); // zebra crossing before the junction
    // straight ahead: a shopping complex facing you, with a big board
    const fw = 26; mb.box(fw, 10.5, 8, 0, 5.25, -(L + W + 4.6), '#efe6cf');
    for (let f = 0; f < 3; f++) for (let i = 0; i < 8; i++) mb.box(2, 1.4, 0.1, -fw / 2 + 1.6 + i * 3.2, 1.6 + f * 3.3, -(L + W + 0.55), NIGHT && R() < 0.6 ? '#d9b16a' : '#33536b', 0, 0, 0, NIGHT);
    mb.box(W * 2 + 4, 0.2, 2, 0, 0.1, -(L + W + 0.0), '#bdb6a8');
    board(grp, boardTex(names?.front?.[0] || 'ന്യൂ സിറ്റി കോംപ്ലക്സ്', names?.front?.[1] || 'New City Complex', '#0d47a1', '#ffffff', 1, 1024, 192), 12, 2, 0, 8.6, -(L + W + 0.5), 0);
    // the corners and closed sides
    for (const side of [-1, 1]) {
      if (!open.includes(side)) { mb.box(8, 8, W * 2 + 2, side * (W + 4), 4, -L, pick(WALLS)); mb.box(2.6, 0.2, W * 2, side * (W + 0.6), 0.1, -L, '#bdb6a8'); for (let i = 0; i < 3; i++) mb.box(0.1, 2.4, 2.6, side * (W - 0.02), 1.3, -(L - W + 2 + i * 3.8), NIGHT ? '#c9984f' : '#3b332c', 0, 0, 0, NIGHT); board(grp, boardTex(...pick(SHOPS).slice(0, 4)), 9, 1.0, side * (W - 0.1), 3.4, -L, side > 0 ? -Math.PI / 2 : Math.PI / 2); }
      else { // an open side road: shops along it for a stretch, so the turn shows the street you'll run down
        const L2 = 50; mb.box(L2, 0.06, ROAD * 2, side * (W + L2 / 2), 0, -L, '#3d4146');
        for (const k of [-1, 1]) { mb.box(L2, 0.2, FRONT - ROAD, side * (W + L2 / 2), 0.1, -(L + k * (ROAD + (FRONT - ROAD) / 2)), '#bdb6a8'); let x = W + 1; while (x < W + L2 - 3) { const w = rr(5, 8); const h = rr(4, 8); mb.box(w - 0.2, h, 7, side * (x + w / 2), h / 2, -(L + k * (FRONT + 3.5)), pick(WALLS)); mb.box(w - 0.9, 2.4, 0.1, side * (x + w / 2), 1.3, -(L + k * (FRONT - 0.02)), NIGHT ? '#c9984f' : '#3b332c', 0, 0, 0, NIGHT); const S = pick(SHOPS); board(grp, boardTex(S[0], S[1], S[2], S[3], 1), w - 0.6, 0.8, side * (x + w / 2), 3.5, -(L + k * (FRONT - 0.11)), k > 0 ? 0 : Math.PI); x += w; } }
        for (const k of [-1, 1]) mb.box(L2, 7, 3, side * (W + L2 / 2), 3.5, -(L + k * (FRONT + 10)), '#3f7a3a');
      }
      // corner buildings (always)
      for (const k of [1]) { mb.box(8, 9, 8, side * (W + 4.2), 4.5, -(L + k * (W + 4.2)), pick(WALLS)); }
      mb.box(8, 9, 8, side * (W + 4.2), 4.5, -(L - W - 4.2), pick(WALLS));
    }
  }
  // direction boards before the junction: arrows with real nearby places
  const sgn = (open.length === 2 ? '⬅  ' + names.l + '      ' + names.r + '  ➡' : open[0] < 0 ? '⬅  ' + names.l : names.r + '  ➡');
  const postZ = -(L - 26); mb.box(0.15, 4.2, 0.15, -2.8, 2.1, postZ, '#8c8c8c'); mb.box(0.15, 4.2, 0.15, 2.8, 2.1, postZ, '#8c8c8c');
  board(grp, boardTex(sgn, '', '#0b6b2e', '#ffffff', 2, 1024, 160), 6.4, 1.0, 0, 4.4, postZ + 0.1, 0);
  grp.add(mb.build());
  return grp;
}

// ---------- vehicles, animals and things in the way ----------
export function makeAuto(color = '#f6c90e') {
  const g = new THREE.Group(); const mb = new MB(); const dk = '#' + new THREE.Color(color).multiplyScalar(0.62).getHexString();
  const side = (pts, w, col) => { const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) sh.lineTo(p[0], p[1]); const geo = new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 1 }); geo.rotateY(-Math.PI / 2); geo.translate(w / 2, 0, 0); mb.geo(geo, col, 0, 0, 0); };
  side([[-1.2, 0.32], [-1.2, 1.02], [0.55, 1.02], [0.95, 0.98], [1.3, 0.78], [1.36, 0.45], [1.15, 0.32]], 1.28, color);
  side([[0.5, 0.98], [0.95, 0.94], [1.28, 0.76], [1.32, 0.6], [0.5, 0.6]], 1.32, dk);
  const hood = new THREE.CylinderGeometry(0.7, 0.7, 2.25, 14, 1, true, -Math.PI / 2, Math.PI); hood.rotateX(-Math.PI / 2); hood.scale(1, 0.55, 1);
  const hm = new THREE.Mesh(hood, lam({ color: '#141414', side: THREE.DoubleSide })); hm.position.set(0, 1.6, -0.18); hm.castShadow = true; g.add(hm);
  mb.box(1.36, 0.62, 0.06, 0, 1.33, -1.28, '#141414');
  for (const x of [-0.66, 0.66]) { mb.box(0.05, 0.62, 0.05, x, 1.33, 0.85, '#141414'); mb.box(0.05, 0.62, 0.05, x, 1.33, -0.5, '#141414'); }
  mb.box(1.32, 0.06, 0.12, 0, 0.42, 1.38, '#d9d9d9'); mb.box(1.2, 0.6, 0.04, 0, 1.34, 0.9, '#9ecae1', 0, -0.12); mb.box(1.36, 0.08, 0.6, 0, 1.06, -0.2, '#111');
  for (const [x, z] of [[0, 1.05], [-0.62, -0.75], [0.62, -0.75]]) mb.cyl(0.3, 0.3, 0.2, x, 0.3, z, '#161616', 12, 0, 0, Math.PI / 2);
  mb.box(0.24, 0.24, 0.04, 0, 0.85, 1.41, '#fff7c2');
  // a driver
  mb.sph(0.15, 0, 1.45, 0.45, '#7a4b2a'); mb.box(0.42, 0.5, 0.3, 0, 1.1, 0.4, pick(['#e8e1cf', '#7fb2d9', '#ffffff']));
  g.add(mb.build()); g.rotation.y = 0; const holder = new THREE.Group(); g.rotation.y = Math.PI; holder.add(g); // built facing +z; holder faces -z (forward)
  return holder;
}
export function makeCart() { // a fruit cart on two cycle wheels, with a beach umbrella
  const g = new THREE.Group(); const mb = new MB();
  mb.box(1.5, 0.12, 2.2, 0, 0.95, 0, '#8d6e4f'); mb.box(1.5, 0.35, 0.08, 0, 1.15, 1.08, '#6d4c34'); mb.box(1.5, 0.35, 0.08, 0, 1.15, -1.08, '#6d4c34'); for (const x of [-0.74, 0.74]) mb.box(0.08, 0.35, 2.2, x, 1.15, 0, '#6d4c34');
  for (let i = 0; i < 22; i++) mb.sph(0.16, rr(-0.6, 0.6), 1.2 + R() * 0.2, rr(-0.95, 0.95), pick(['#f57f17', '#fdd835', '#c62828', '#7cb342', '#fb8c00']), 1, 0.85, 1, 6);
  for (const x of [-0.8, 0.8]) { const t = new THREE.TorusGeometry(0.42, 0.04, 6, 16); mb.geo(t, '#222', x, 0.45, 0.2, Math.PI / 2); }
  mb.cyl(0.03, 0.03, 0.95, 0, 0.5, -1.0, '#444'); mb.cyl(0.03, 0.03, 1.6, 0.6, 1.7, 0.9, '#ddd');
  const um = new THREE.ConeGeometry(1.25, 0.5, 8); mb.geo(um, '#e53935', 0.6, 2.55, 0.9); const um2 = new THREE.ConeGeometry(1.27, 0.5, 8, 1, true, 0, Math.PI / 4); mb.geo(um2, '#ffffff', 0.6, 2.56, 0.9);
  g.add(mb.build()); return g;
}
export function makeCow(lying = false) {
  const g = new THREE.Group(); const mb = new MB(); const c = pick(['#f1ece2', '#8d6e4f', '#d8cbb5']); const y = lying ? -0.55 : 0;
  mb.box(0.75, 0.75, 1.7, 0, 1.15 + y, 0, c); mb.box(0.6, 0.55, 0.5, 0, 1.35 + y, 1.05, c); mb.box(0.4, 0.3, 0.35, 0, 1.2 + y, 1.4, '#e8b4a0');
  for (const x of [-0.22, 0.22]) { mb.cone(0.05, 0.3, x, 1.75 + y, 1.0, '#e9e1c8', 5, 0, 0, -x * 2); mb.box(0.25, 0.08, 0.12, x * 1.7, 1.55 + y, 0.95, c); }
  if (!lying) for (const [x, z] of [[-0.25, 0.6], [0.25, 0.6], [-0.25, -0.6], [0.25, -0.6]]) mb.box(0.16, 0.8, 0.16, x, 0.4, z, c);
  mb.box(0.06, 0.7, 0.06, 0, 1.1 + y, -0.9, c); mb.sph(0.12, 0, 0.92 + y, 0.25, '#e8b4a0');
  if (c === '#f1ece2') for (let i = 0; i < 3; i++) mb.box(0.77, 0.3, 0.3, 0, 1.25 + y, rr(-0.6, 0.6), '#5d4037');
  g.add(mb.build()); return g;
}
export function makeGoat() { const g = new THREE.Group(); const mb = new MB(); const c = pick(['#f5f5f5', '#3e2723', '#8d6e4f']); mb.box(0.35, 0.38, 0.8, 0, 0.62, 0, c); mb.box(0.25, 0.25, 0.3, 0, 0.85, 0.48, c); for (const x of [-0.08, 0.08]) mb.cone(0.03, 0.18, x, 1.05, 0.42, '#bdbdbd', 4, 0, -0.4); for (const [x, z] of [[-0.12, 0.3], [0.12, 0.3], [-0.12, -0.3], [0.12, -0.3]]) mb.box(0.08, 0.45, 0.08, x, 0.22, z, c); g.add(mb.build()); return g; }
export function makeBarricade() { // police style crowd barrier, yellow and black
  const g = new THREE.Group(); const mb = new MB(); const w = 2.2;
  for (const x of [-w / 2 + 0.1, w / 2 - 0.1]) { mb.box(0.08, 1.0, 0.08, x, 0.5, 0, '#333'); mb.box(0.08, 0.06, 0.7, x, 0.03, 0, '#333'); }
  for (let i = 0; i < 6; i++) mb.box(w / 6, 0.32, 0.06, -w / 2 + (i + 0.5) * w / 6, 0.78, 0, i % 2 ? '#202020' : '#f2c230');
  mb.box(w, 0.05, 0.05, 0, 0.45, 0, '#333'); g.add(mb.build()); board(g, boardTex('പോലീസ്', 'Police', '#ffffff', '#1a237e', 0, 256, 96), 0.7, 0.25, 0, 0.78, 0.04, 0); return g;
}
export function makePothole(water = false) {
  const g = new THREE.Group(); const geo = new THREE.CircleGeometry(1, 14); const p = geo.attributes.position; for (let i = 1; i < p.count; i++) { const k = 0.8 + Math.random() * 0.35; p.setX(i, p.getX(i) * k); p.setY(i, p.getY(i) * k); }
  geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: water ? '#55636e' : '#1d1f21' })); m.scale.set(0.95, 1, 0.75); m.position.y = 0.05; g.add(m);
  const rim = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.12, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#5b5f63' })); rim.scale.set(0.95, 1, 0.75); rim.position.y = 0.045; g.add(rim);
  if (water) { const hl = new THREE.Mesh(new THREE.CircleGeometry(0.35, 10).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#a9c2d6', transparent: true, opacity: 0.6 })); hl.position.set(0.2, 0.055, -0.1); g.add(hl); }
  return g;
}
const BANNERS = [['സെവൻസ് ഫുട്ബോൾ ടൂർണമെന്റ്', 'Sevens Football · Mannarkkad', '#0b3d91', '#ffd54f'], ['മണ്ണാർക്കാട് ഫെസ്റ്റ് 2026', 'Mannarkkad Fest', '#b71c1c', '#ffffff'], ['വ്യാപാരോത്സവം', 'Shopping Festival · Big Offers', '#ff6f00', '#ffffff'], ['സ്വാഗതം', 'Welcome to Mannarkkad', '#1b5e20', '#ffffff'], ['ക്രിയേറ്റർ കേരള', 'Creator Kerala', '#111111', '#ffcc00'], ['മെഗാ മെഡിക്കൽ ക്യാമ്പ്', 'Free Medical Camp · Sunday', '#00695c', '#ffffff']];
export function makeBanner(width, ghat = false) { // a flex banner on two bamboo poles: slide under it
  const g = new THREE.Group(); const mb = new MB();
  if (ghat) { // a fallen tree leaning across the road
    mb.cyl(0.28, 0.36, width + 2, 0, 1.55, 0, '#6d4c34', 8, 0, 0, Math.PI / 2 + 0.04); for (let i = 0; i < 6; i++) mb.sph(rr(0.5, 0.9), rr(-width / 2, width / 2), 1.9 + R() * 0.4, rr(-0.4, 0.4), pick(['#3c8d40', '#2e7d32', '#58a64a']), 1, 0.7, 1, 6);
    mb.sph(0.6, -width / 2 - 0.6, 0.6, 0, '#7d7468'); mb.sph(0.6, width / 2 + 0.6, 0.6, 0, '#7d7468'); g.add(mb.build()); return g;
  }
  for (const x of [-width / 2, width / 2]) mb.cyl(0.06, 0.07, 3.2, x, 1.6, 0, '#c9a46a', 6);
  mb.box(width, 0.04, 0.03, 0, 2.9, 0, '#444'); g.add(mb.build());
  const B = pick(BANNERS); board(g, boardTex(B[0], B[1], B[2], B[3], 1, 1024, 256), width - 0.1, 1.15, 0, 1.95, 0.02, 0); board(g, boardTex(B[0], B[1], B[2], B[3], 1, 1024, 256), width - 0.1, 1.15, 0, 1.95, -0.02, Math.PI);
  return g;
}
export function makeLog(width) { const g = new THREE.Group(); const mb = new MB(); mb.cyl(0.32, 0.36, width, 0, 0.33, 0, '#6d4c34', 9, 0, 0, Math.PI / 2); for (const x of [-width / 2, width / 2]) mb.cyl(0.3, 0.3, 0.02, x, 0.33, 0, '#c8a27a', 9, 0, 0, Math.PI / 2); g.add(mb.build()); return g; }
export function makeRock() { const g = new THREE.Group(); const mb = new MB(); mb.sph(1.0, 0, 0.75, 0, '#7d7468', 1.1, 0.8, 1, 7); mb.sph(0.6, 0.6, 0.45, 0.4, '#8a7f72', 1, 0.8, 1, 6); g.add(mb.build()); return g; }
export function makeCar() { // a rounded hatchback: curved body, tinted glass cabin, dark arches
  const c = pick(['#d62828', '#f1f1f1', '#1d3557', '#9a9a9a', '#2a9d8f', '#e9c46a', '#5e548e']), dk = '#' + new THREE.Color(c).multiplyScalar(0.5).getHexString();
  const g = new THREE.Group(); const mb = new MB();
  const ext = (pts, w, col) => { const sh = new THREE.Shape(); pts.forEach(([u, v], k) => k ? sh.lineTo(u, v) : sh.moveTo(u, v)); const geo = new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 1 }); geo.rotateY(-Math.PI / 2); geo.translate(w / 2, 0, 0); mb.geo(geo, col, 0, 0, 0); };
  ext([[-1.9, 0.36], [-1.92, 0.92], [-1.55, 1.0], [1.25, 0.98], [1.88, 0.8], [1.92, 0.5], [1.8, 0.36]], 1.62, c);
  ext([[-1.5, 0.98], [-1.22, 1.46], [0.3, 1.48], [0.92, 0.98]], 1.48, '#1c2a36');
  mb.box(1.5, 0.07, 1.42, 0, 1.53, -0.45, c);
  for (const [x, z] of [[-0.82, 1.25], [0.82, 1.25], [-0.82, -1.25], [0.82, -1.25]]) mb.cyl(0.34, 0.34, 0.24, x, 0.34, z, '#161616', 12, 0, 0, Math.PI / 2);
  for (const zz of [1.98, -1.98]) mb.box(1.7, 0.14, 0.12, 0, 0.42, zz, '#2a2a2a');
  for (const x of [-0.6, 0.6]) { mb.box(0.34, 0.12, 0.05, x, 0.78, 1.97, '#fff8d8'); mb.box(0.34, 0.11, 0.05, x, 0.82, -1.97, '#c1121f'); }
  mb.box(0.6, 0.14, 0.03, 0, 0.6, -1.99, '#f4f4f4'); mb.box(0.6, 0.14, 0.03, 0, 0.6, 1.99, '#f4f4f4');
  g.add(mb.build()); g.rotation.y = Math.PI; const h = new THREE.Group(); h.add(g); return h; }
export function makeJeep() { // the Kerala hill jeep with a canvas top
  const g = new THREE.Group(); const mb = new MB(); const c = pick(['#386641', '#e8e2cf', '#7a1f2b', '#1d3557']);
  mb.box(1.7, 0.75, 3.8, 0, 0.9, 0, c); mb.box(1.6, 0.25, 1.4, 0, 1.35, 1.1, c); mb.box(1.72, 0.95, 2.1, 0, 1.75, -0.7, '#d6ccaa'); mb.box(1.5, 0.5, 0.05, 0, 1.6, 0.36, '#9ecae1');
  for (const [x, z] of [[-0.85, 1.2], [0.85, 1.2], [-0.85, -1.2], [0.85, -1.2]]) mb.cyl(0.42, 0.42, 0.3, x, 0.42, z, '#161616', 12, 0, 0, Math.PI / 2);
  mb.box(1.1, 0.4, 0.06, 0, 0.95, 1.92, '#1c1c1c'); for (const x of [-0.6, 0.6]) mb.box(0.25, 0.25, 0.04, x, 1.0, 1.95, '#fff7c2');
  g.add(mb.build()); const h = new THREE.Group(); g.rotation.y = Math.PI; h.add(g); return h;
}

// ---------- the dog: a Kerala street dog, built from blocks, galloping ----------
export function makeDog() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const C = '#b5793f', L2 = '#e8c9a0', D = '#4a2f1b'; const m = c => lam({ color: c });
  const add = (geo, mat, x, y, z, p = body) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; };
  add(new THREE.BoxGeometry(0.34, 0.3, 0.78), m(C), 0, 0.62, 0);
  add(new THREE.BoxGeometry(0.3, 0.2, 0.3), m(L2), 0, 0.55, 0.28);
  const head = new THREE.Group(); head.position.set(0, 0.84, 0.44); body.add(head);
  add(new THREE.BoxGeometry(0.26, 0.24, 0.26), m(C), 0, 0, 0, head); add(new THREE.BoxGeometry(0.16, 0.13, 0.2), m(L2), 0, -0.05, 0.2, head); add(new THREE.BoxGeometry(0.07, 0.06, 0.05), m(D), 0, -0.01, 0.31, head);
  for (const x of [-0.09, 0.09]) { const e = add(new THREE.ConeGeometry(0.06, 0.14, 4), m(D), x, 0.17, -0.03, head); e.rotation.z = -x * 2; add(new THREE.SphereGeometry(0.025, 6, 4), m('#111'), x * 0.8, 0.05, 0.13, head); }
  const tongue = add(new THREE.BoxGeometry(0.05, 0.015, 0.08), m('#e57373'), 0, -0.12, 0.25, head);
  const legs = []; for (const [x, z] of [[-0.11, 0.28], [0.11, 0.28], [-0.11, -0.28], [0.11, -0.28]]) { const p = new THREE.Group(); p.position.set(x, 0.55, z); body.add(p); add(new THREE.BoxGeometry(0.09, 0.5, 0.09), m(C), 0, -0.25, 0, p); add(new THREE.BoxGeometry(0.1, 0.06, 0.13), m(L2), 0, -0.52, 0.02, p); legs.push(p); }
  const tail = new THREE.Group(); tail.position.set(0, 0.72, -0.38); body.add(tail); const tm = add(new THREE.CylinderGeometry(0.03, 0.05, 0.35, 5), m(C), 0, 0.15, -0.05, tail); tm.rotation.x = -0.5;
  g.userData = { body, head, legs, tail, tongue, ph: 0 }; g.scale.setScalar(1.25);
  return g;
}
export function animateDog(d, dt, speed) {
  const u = d.userData; u.ph += dt * (4 + speed * 0.55); const p = u.ph;
  const a = Math.min(1, speed / 6) * 0.95;
  u.legs[0].rotation.x = Math.sin(p) * a; u.legs[1].rotation.x = Math.sin(p + 0.5) * a; u.legs[2].rotation.x = Math.sin(p + Math.PI) * a; u.legs[3].rotation.x = Math.sin(p + Math.PI + 0.5) * a;
  u.body.position.y = Math.abs(Math.sin(p)) * 0.08 * a; u.body.rotation.x = Math.sin(p) * 0.08 * a; u.head.rotation.x = -Math.sin(p) * 0.1 * a;
  u.tail.rotation.z = Math.sin(p * 2.2) * 0.6; u.tongue.visible = speed > 2;
}
export function makePothi() { // the lunch: rice wrapped in banana leaf, tied with string
  const g = new THREE.Group(); const mb = new MB(); mb.box(0.22, 0.1, 0.16, 0, 0, 0, '#3f8f3a'); mb.box(0.225, 0.02, 0.165, 0, 0.051, 0, '#5aa64e'); mb.box(0.012, 0.105, 0.17, 0, 0, 0, '#f5f0e1'); mb.box(0.225, 0.105, 0.012, 0, 0, 0, '#f5f0e1'); g.add(mb.build(true)); return g;
}

// ---------- power-ups ----------
export function makeChaya() { const g = new THREE.Group(); const mb = new MB(); mb.cyl(0.13, 0.1, 0.3, 0, 0.15, 0, '#7a4a24', 12); mb.cyl(0.132, 0.132, 0.05, 0, 0.29, 0, '#e9d3a8', 12); mb.cyl(0.1, 0.1, 0.02, 0, 0.005, 0, '#6b3f1d', 12); g.add(mb.build(false)); const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.112, 0.34, 14, 1, true), new THREE.MeshBasicMaterial({ color: '#d8f1ff', transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); gl.position.y = 0.16; g.add(gl); return g; }
export function makeUmbrella(open = false) { const g = new THREE.Group(); const mb = new MB(); const dome = new THREE.SphereGeometry(0.62, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2.4); dome.scale(1, 0.55, 1); mb.geo(dome, '#151515', 0, 0.95, 0); mb.cyl(0.015, 0.015, 1.0, 0, 0.5, 0, '#5d4037', 5); const hk = new THREE.TorusGeometry(0.07, 0.018, 5, 10, Math.PI); mb.geo(hk, '#5d4037', 0.07, 0.02, 0, 0, 0, Math.PI); g.add(mb.build(open)); return g; }
export function makeMagnet() { const g = new THREE.Group(); const mb = new MB(); const t = new THREE.TorusGeometry(0.22, 0.08, 8, 14, Math.PI); mb.geo(t, '#d32f2f', 0, 0.12, 0, 0, 0, Math.PI); for (const x of [-0.22, 0.22]) mb.box(0.17, 0.14, 0.17, x, 0.06, 0, '#e0e0e0'); g.add(mb.build(false)); return g; }
export function glowRing() { const m = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.75, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd24a', transparent: true, opacity: 0.5, depthWrite: false })); m.position.y = 0.06; return m; }

// ---------- far hills on the horizon (unlit, beyond the fog) ----------
export function makeHills() {
  // the Western Ghats round Mannarkkad: three rings of rolling ridges, the far ones fading into blue haze
  const g = new THREE.Group(); const H = (t, k) => { let h = 0; for (const [f, a, p] of [[3, 0.5, k], [7, 0.3, k * 2.1], [13, 0.14, k * 3.7], [29, 0.06, k * 5.3]]) h += a * (0.5 + 0.5 * Math.sin(t * f + p)); return h; };
  const L = [[300, 105, '#9db8c6', '#c9d8de', 3.1], [250, 78, '#6f9a86', '#a9c2b6', 1.7], [205, 48, '#4c7d4e', '#86a87e', 0.4]];
  for (const [r, hmax, top, bot, k] of L) {
    const N = 160, pos = [], col = [], idx = [], ct = new THREE.Color(top), cb = new THREE.Color(bot), c = new THREE.Color();
    for (let i = 0; i <= N; i++) { const t = i / N * Math.PI * 2, h = 10 + hmax * H(t, k), x = Math.cos(t) * r, z = Math.sin(t) * r;
      pos.push(x, -12, z, x, h, z); c.copy(cb); col.push(c.r, c.g, c.b); c.copy(ct).lerp(cb, 0.15); col.push(c.r, c.g, c.b); }
    for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.renderOrder = -1; g.add(m);
  }
  return g;
}

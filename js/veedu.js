// നാട്ടിൽ ഒരു വീട് (my house in my naadu): every town's lanes keep a number of empty yards. Any player can claim one, free,
// and build their own house on it: pick a Kerala style (tiled, terrace, Gulf villa, nalukettu), a colour and a house
// name. The house stands on the real map for everyone, with the name on the gate. Districts and towns race on a live
// board, friends visit and leave a ❤️, and each player gets a share card and a link that lands people at their gate.
// One house per phone (a replaceable signed note, so a new one replaces the old). No server, nothing to pay.
import * as THREE from 'three';
import { lam } from './gfx.js';
import { KTOWNS, DISTRICTS } from './kerala.js';
import { cleanName, validHouse } from './net.js';

export const STYLES = [
  { id: 0, ic: '🏡', ml: 'ഓടിട്ട വീട്', en: 'Tiled house' },
  { id: 1, ic: '🏢', ml: 'ടെറസ് വീട്', en: 'Terrace house' },
  { id: 2, ic: '🕌', ml: 'ഗൾഫ് വില്ല', en: 'Gulf villa' },
  { id: 3, ic: '🛕', ml: 'നാലുകെട്ട്', en: 'Nalukettu' },
];
export const WALLS = ['#f8f4ea', '#a7d8f2', '#ffd966', '#b8e8c6', '#f7bccb', '#ffc8a0', '#cdbdf2', '#93d48d'];
const CODES = { mannarkkad: 'MKD', palakkad: 'PKD', kozhikode: 'KKD', thrissur: 'TCR', ernakulam: 'EKM', kochi: 'COK', malappuram: 'MLP', kannur: 'KNR', kollam: 'KLM', alappuzha: 'ALP', kottayam: 'KTM', thiruvananthapuram: 'TVM', kasaragod: 'KSD', wayanad: 'WYD', idukki: 'IDK', pathanamthitta: 'PTA' };
export const townCode = id => CODES[id] || String(id || 'NAD').replace(/[^a-z]/g, '').slice(0, 3).toUpperCase();
export const plotName = (town, i) => townCode(town) + '-' + String(i + 1).padStart(3, '0');
export const distOf = townId => KTOWNS.find(t => t.id === townId)?.d || '';
export const distMl = id => DISTRICTS.find(d => d.id === id)?.ml || id;
const NORTH_SOUTH = ['kasaragod', 'kannur', 'wayanad', 'kozhikode', 'malappuram', 'palakkad', 'thrissur', 'ernakulam', 'idukki', 'kottayam', 'alappuzha', 'pathanamthitta', 'kollam', 'thiruvananthapuram'];

// ---------- house meshes: every part painted with its own colour, merged into one piece (one draw per house) ----------
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
function part(list, geo, col, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo; if (g !== geo) geo.dispose();
  g.applyMatrix4(new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V3(sx, sy, sz)));
  const n = g.attributes.position.count, a = new Float32Array(n * 3), c = new THREE.Color(col); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); list.push(g);
}
const box = (L, c, x, y, z, w, h, d, ry = 0) => part(L, new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry);
const cyl = (L, c, x, y, z, r, h, n = 10) => part(L, new THREE.CylinderGeometry(r, r, h, n), c, x, y + h / 2, z);
// a hipped roof of Mangalore tiles with deep eaves: a four-sided pyramid squashed to the house's plan
const hip = (L, c, x, y, z, w, d, h) => part(L, new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4), c, x, y + h / 2, z, 0, w, h, d);
function mergeAll(L) { let n = 0; for (const g of L) n += g.attributes.position.count; const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3); let o = 0;
  for (const g of L) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); col.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; g.dispose(); }
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); m.setAttribute('color', new THREE.BufferAttribute(col, 3)); m.computeBoundingSphere(); return m; }
function shade(c, k) { return '#' + new THREE.Color(c).multiplyScalar(k).getHexString(); }

// plot-local coordinates: the plot is 10 × 10 m, centred on 0, its gate on the lane at +z
export function houseGeometry(style, wall) {
  const L = [], W = WALLS[wall % WALLS.length] || WALLS[0], trim = shade(W, 0.78), tile = '#c4532e', tile2 = '#a9431f', wood = '#7a4a2b', glass = '#3d6f8f', white = '#fbf8f0', pil = '#f1ece0';
  // the yard: swept red earth, a path of laterite slabs to the door, a green edge
  box(L, '#d79a6a', 0, 0, 0, 9.6, 0.05, 9.6); box(L, '#8bc56a', 0, 0.01, 0, 9.9, 0.03, 9.9);
  for (let i = 0; i < 4; i++) box(L, '#b9774f', 0, 0.06, 4.1 - i * 1.0, 1.1, 0.04, 0.7);
  // the compound wall in laterite with a white coping, a gate opening with two pillars
  const cw = '#c97a52';
  for (const [x, z, w, d] of [[-5, 0, 0.25, 10], [5, 0, 0.25, 10], [0, -5, 10, 0.25], [-3.1, 5, 3.8, 0.25], [3.1, 5, 3.8, 0.25]]) { box(L, cw, x, 0, z, w, 1.05, d); box(L, white, x, 1.05, z, w + 0.08, 0.1, d + 0.08); }
  for (const sd of [-1, 1]) { box(L, white, sd * 1.15, 0, 5, 0.5, 1.6, 0.5); box(L, tile, sd * 1.15, 1.6, 5, 0.62, 0.12, 0.62); }
  box(L, '#2f3b46', -0.55, 0.05, 5.02, 1.05, 1.2, 0.06); box(L, '#2f3b46', 0.55, 0.05, 5.02, 1.05, 1.2, 0.06); // the iron gate, two leaves
  // a coconut palm in the corner and chembarathi bushes in flower
  const palm = (x, z, h) => { for (let i = 0; i < 6; i++) cyl(L, i % 2 ? '#8a6a4a' : '#7a5c3e', x + Math.sin(i * 0.5) * 0.08 * i, i * h / 6, z, 0.16 - i * 0.012, h / 6 + 0.02, 7);
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; part(L, new THREE.ConeGeometry(0.28, 2.6, 4, 1), k % 2 ? '#4f9a3a' : '#3f8a32', x + 0.35 + Math.cos(a) * 1.05, h - 0.1, z + Math.sin(a) * 1.05, -a, 1, 1, 0.25, 0, Math.PI / 2 - 0.35); } };
  palm(-3.9, 3.7, 6.2);
  for (const [x, z] of [[3.6, 3.7], [-3.8, -3.4], [3.9, -3.6], [2.4, 4.2]]) { part(L, new THREE.SphereGeometry(0.55, 8, 6), '#3f8f3c', x, 0.45, z, 0, 1, 0.8, 1); for (let k = 0; k < 4; k++) part(L, new THREE.SphereGeometry(0.09, 5, 4), '#e0263a', x + Math.cos(k * 1.7) * 0.4, 0.7, z + Math.sin(k * 1.7) * 0.4); }
  // a tulasi thara by the path: a small plinth with a basil plant
  box(L, white, 1.9, 0, 2.2, 0.55, 0.65, 0.55); part(L, new THREE.SphereGeometry(0.3, 7, 5), '#4a9a3e', 1.9, 0.85, 2.2, 0, 1, 0.8, 1);
  const win = (x, y, z, ry, w = 0.9, h = 1.0) => { box(L, white, x, y - 0.06, z, w + 0.2, h + 0.12, 0.08, ry); box(L, glass, x, y, z, w, h, 0.1, ry); box(L, white, x, y, z + 0.02, 0.07, h, 0.12, ry); };
  const door = (x, z, w = 1.05) => { box(L, white, x, 0, z, w + 0.24, 2.3, 0.08); box(L, wood, x, 0, z + 0.03, w, 2.15, 0.1); part(L, new THREE.SphereGeometry(0.05, 6, 4), '#e3b341', x + w * 0.35, 1.05, z + 0.1); };
  const steps = (x, z, w) => { box(L, '#b9b2a2', x, 0, z + 0.35, w, 0.18, 0.7); box(L, '#c8c1b1', x, 0.18, z + 0.15, w, 0.18, 0.4); };
  if (style === 0) { // ഓടിട്ട വീട്: one storey, tiled hip roof, a sit-out on two round pillars
    box(L, trim, 0, 0, -1.2, 7, 0.45, 5.6); box(L, W, 0, 0.45, -1.2, 6.8, 2.8, 5.4);
    hip(L, tile, 0, 3.15, -1.2, 8.4, 6.8, 2.1); box(L, tile2, 0, 3.12, -1.2, 8.45, 0.1, 6.85);
    box(L, trim, 0, 0, 2.05, 4.2, 0.45, 1.6); for (const sd of [-1, 1]) cyl(L, pil, sd * 1.8, 0.45, 2.7, 0.14, 2.5, 10);
    part(L, new THREE.BoxGeometry(4.6, 0.12, 2.0), tile, 0, 3.0, 2.15, 0, 1, 1, 1, 0.32); door(0, 1.52); steps(0, 2.85, 1.6); win(-2.2, 1.7, 1.53, 0); win(2.2, 1.7, 1.53, 0);
  } else if (style === 1) { // ടെറസ് വീട്: two storeys, concrete flat roof, a balcony and a black water tank
    box(L, trim, 0, 0, -1.3, 7, 0.4, 5.6); box(L, W, 0, 0.4, -1.3, 6.8, 2.9, 5.4); box(L, white, 0, 3.3, -1.3, 7.3, 0.25, 5.9); box(L, W, -0.3, 3.55, -1.6, 6.2, 2.7, 4.8); box(L, white, -0.3, 6.25, -1.6, 6.7, 0.3, 5.3);
    box(L, white, 0, 3.55, 1.35, 6.8, 0.9, 0.12); for (let i = -3; i <= 3; i++) box(L, white, i, 3.55, 1.35, 0.1, 1.0, 0.16); // balcony railing
    cyl(L, '#1f2124', 2.0, 6.55, -2.6, 0.55, 1.0, 12); box(L, white, -1.8, 6.55, -3.2, 2.2, 2.0, 2.2); door(0, 1.42); steps(0, 2.75, 1.7); win(-2.3, 1.7, 1.42, 0); win(2.3, 1.7, 1.42, 0); win(-1.6, 4.9, 0.82, 0, 1.1); win(1.2, 4.9, 0.82, 0, 1.1);
    for (const sd of [-1, 1]) box(L, white, sd * 2.3, 2.75, 1.55, 1.3, 0.1, 0.5); // sunshades over the windows
  } else if (style === 2) { // ഗൾഫ് വില്ല: two storeys, a parapet with domes, a portico on four pillars, arched windows
    box(L, trim, 0, 0, -1.4, 8, 0.4, 5.4); box(L, W, 0, 0.4, -1.4, 7.8, 5.8, 5.2); box(L, trim, 0, 6.2, -1.4, 8.1, 0.3, 5.5);
    for (let i = -3; i <= 3; i++) box(L, white, i * 1.25, 6.5, 1.25, 0.35, 0.5, 0.25); for (const sd of [-1, 1]) { part(L, new THREE.SphereGeometry(0.55, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#e3b341', sd * 3.4, 6.5, 0.9); cyl(L, white, sd * 3.4, 6.5, 0.9, 0.56, 0.12); }
    box(L, white, 0, 3.0, 2.2, 4.6, 0.3, 3.0); for (const [x, z] of [[-2.1, 3.5], [2.1, 3.5], [-2.1, 1.3], [2.1, 1.3]]) cyl(L, white, x, 0.4, z, 0.18, 2.6, 12);
    door(0, 1.22, 1.5); steps(0, 2.6, 2.2);
    for (const [x, y] of [[-2.6, 1.8], [2.6, 1.8], [-2.6, 4.6], [0, 4.6], [2.6, 4.6]]) { win(x, y, 1.22, 0, 0.9, 1.1); box(L, '#e3b341', x, y + 0.62, 1.24, 1.2, 0.16, 0.1); }
  } else { // നാലുകെട്ട്: wide and low, a tall steep tiled roof with a gable, a long wooden verandah
    box(L, '#8a5a3a', 0, 0, -1.0, 8.4, 0.6, 6.0); box(L, W, 0, 0.6, -1.0, 8.0, 2.6, 5.6);
    hip(L, tile, 0, 3.1, -1.0, 9.8, 7.4, 3.0); box(L, tile2, 0, 3.08, -1.0, 9.85, 0.1, 7.45);
    part(L, new THREE.ConeGeometry(1.3, 1.6, 3, 1), '#6b3f22', 0, 5.0, 2.0, 0, 1.4, 1, 0.35); // the gable face, in dark wood
    for (let i = -3; i <= 3; i++) cyl(L, wood, i * 1.25, 0.6, 1.85, 0.12, 2.5, 8);
    box(L, wood, 0, 0.6, 2.05, 8.2, 0.45, 0.2); door(0, 1.82, 1.3); steps(0, 2.4, 2.0); win(-2.6, 1.8, 1.83, 0); win(2.6, 1.8, 1.83, 0);
  }
  // a letter box and a little lamp on the gate pillar
  box(L, '#c62828', -1.75, 0.75, 5.22, 0.36, 0.4, 0.2); part(L, new THREE.SphereGeometry(0.14, 8, 6), '#fff4c2', -1.15, 1.85, 5);
  return mergeAll(L);
}
const HOUSE_CACHE = new Map();
export function houseGeo(style, wall) { const k = style + ':' + wall; if (!HOUSE_CACHE.has(k)) HOUSE_CACHE.set(k, houseGeometry(style, wall)); return HOUSE_CACHE.get(k); }

// the name board on the gate, and a floating sign over the house you can read from down the lane
function nameTex(hn, owner, big) {
  const c = document.createElement('canvas'); c.width = big ? 640 : 512; c.height = big ? 180 : 160; const g = c.getContext('2d');
  const r = 26; g.fillStyle = big ? '#14532d' : '#1f2a44'; g.beginPath(); g.roundRect(4, 4, c.width - 8, c.height - 8, r); g.fill(); g.lineWidth = 8; g.strokeStyle = '#ffd54a'; g.stroke();
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  let fs = big ? 66 : 58; g.font = `800 ${fs}px "Anek Malayalam","Anek Latin",sans-serif`; while (g.measureText(hn).width > c.width - 50 && fs > 26) { fs -= 3; g.font = `800 ${fs}px "Anek Malayalam","Anek Latin",sans-serif`; }
  g.fillText(hn, c.width / 2, c.height * (owner ? 0.4 : 0.52));
  if (owner) { g.fillStyle = '#ffd54a'; g.font = `600 ${big ? 38 : 32}px "Anek Malayalam","Anek Latin",sans-serif`; g.fillText(owner, c.width / 2, c.height * 0.76); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function plotSignTex(code) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 300; const g = c.getContext('2d');
  g.fillStyle = '#ffd54a'; g.beginPath(); g.roundRect(6, 6, 500, 288, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = '#14532d'; g.stroke();
  g.fillStyle = '#14532d'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 76px "Anek Malayalam",sans-serif'; g.fillText('വീട് വെക്കാം', 256, 92);
  g.fillStyle = '#c1121f'; g.beginPath(); g.roundRect(120, 150, 272, 56, 28); g.fill(); g.fillStyle = '#fff'; g.font = '800 40px "Anek Latin","Anek Malayalam",sans-serif'; g.fillText('FREE 🔑', 256, 180);
  g.fillStyle = '#14532d'; g.font = '700 42px "Anek Latin",sans-serif'; g.fillText(code || '', 256, 252);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export { cleanName, validHouse };
// who holds each plot: the first claim wins; a later claim of the same plot is left without a plot
export function assign(list, nPlots) {
  const byPlot = new Map(), losers = []; for (const v of [...list].sort((a, b) => a.at - b.at || (a.pk < b.pk ? -1 : 1))) { if (v.p >= nPlots) { losers.push(v); continue; } if (byPlot.has(v.p)) losers.push(v); else byPlot.set(v.p, v); }
  return { byPlot, losers };
}
// the live board: houses per district and per town, from every town's notes
export function board(all) {
  const d = {}, t = {}; for (const v of all) { if (v.d) d[v.d] = (d[v.d] || 0) + 1; t[v.town] = (t[v.town] || 0) + 1; }
  return { d, t, total: all.length, order: NORTH_SOUTH.slice(), rank: Object.entries(d).sort((a, b) => b[1] - a[1]).map(x => x[0]) };
}

export function initVeedu(C) {
  const { scene, W, town, Net, acc } = C; const plots = W.vplots || []; const N = plots.length;
  const mat = lam({ vertexColors: true }); const fwd = p => [Math.sin(p.rot), Math.cos(p.rot)];
  const toWorld = (p, lx, lz) => { const c = Math.cos(p.rot), s = Math.sin(p.rot); return [p.x + lx * c + lz * s, p.z - lx * s + lz * c]; };
  plots.forEach((p, i) => { p.i = i; p.code = plotName(town.id, i); [p.gx, p.gz] = toWorld(p, 0, 5.6); W.bare?.push([p.x, p.z, 6.6]); });
  let mine = null, houses = new Map(), likes = {}, myLikes = new Set(JSON.parse(localStorage.getItem('nv_vlikes') || '[]')), all = [], loaded = false, hidden = new Set();
  try { const s = JSON.parse(localStorage.getItem('nv_veedu') || 'null'); if (s && s.v === 1) mine = validHouse(s.h, acc.pk); } catch { }

  // ---------- free plots: fresh red earth with white pegs, a yellow sign, and a gold house turning slowly above ----------
  const grp = new THREE.Group(); scene.add(grp);
  const soil = new THREE.InstancedMesh(new THREE.BoxGeometry(9.4, 0.06, 9.4), lam({ color: '#c97f52' }), Math.max(1, N));
  const pegG = new THREE.BoxGeometry(0.14, 0.7, 0.14); pegG.translate(0, 0.35, 0); const pegs = new THREE.InstancedMesh(pegG, lam({ color: '#f3efe6' }), Math.max(1, N * 4));
  const postG = new THREE.BoxGeometry(0.12, 1.9, 0.12); postG.translate(0, 0.95, 0); const posts = new THREE.InstancedMesh(postG, lam({ color: '#6b4a2b' }), Math.max(1, N * 2));
  const signM = new THREE.MeshBasicMaterial({ map: plotSignTex(''), side: THREE.DoubleSide, toneMapped: false }); const signs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.7, 1.0), signM, Math.max(1, N));
  const keyG = (() => { const L = []; box(L, '#ffd54a', 0, 0, 0, 0.7, 0.5, 0.6); part(L, new THREE.ConeGeometry(0.62, 0.45, 4).rotateY(Math.PI / 4), '#ff8a1f', 0, 0.72, 0); box(L, '#c1121f', 0, 0, 0.31, 0.2, 0.32, 0.02); return mergeAll(L); })();
  const keys = new THREE.InstancedMesh(keyG, lam({ vertexColors: true, emissive: '#5a3a00' }), Math.max(1, N));
  for (const im of [soil, pegs, posts, signs, keys]) { im.count = 0; im.frustumCulled = false; grp.add(im); } soil.receiveShadow = true;
  const nearSign = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.0), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false })); nearSign.visible = false; grp.add(nearSign); let nearSignFor = -1;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s1 = new THREE.Vector3(1, 1, 1);
  let freeList = [];
  function drawPlots() {
    freeList = plots.filter(p => !houses.has(p.i)); let np = 0, nk = 0;
    soil.count = pegs.count = posts.count = signs.count = keys.count = 0;
    freeList.forEach((p, k) => {
      q.setFromEuler(e.set(0, p.rot, 0)); soil.setMatrixAt(k, m4.compose(v.set(p.x, 0.02, p.z), q, s1));
      for (const [lx, lz] of [[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5]]) { const [x, z] = toWorld(p, lx, lz); pegs.setMatrixAt(np++, m4.compose(v.set(x, 0, z), q, s1)); }
      const [sx, sz] = toWorld(p, 2.6, 4.3); for (const o of [-0.7, 0.7]) { const [x, z] = toWorld(p, 2.6 + o, 4.3); posts.setMatrixAt(nk++, m4.compose(v.set(x, 0, z), q, s1)); }
      signs.setMatrixAt(k, m4.compose(v.set(sx, 1.55, sz), q, s1)); p.sign = [sx, sz];
    });
    soil.count = keys.count = signs.count = freeList.length; pegs.count = np; posts.count = nk;
    for (const im of [soil, pegs, posts, signs]) im.instanceMatrix.needsUpdate = true; nearSignFor = -1;
  }

  // ---------- claimed plots: the house, its gate board, a floating sign, a collider ----------
  const built = new Map(); // plot index -> { g, cols, key }
  function buildHouse(h) {
    const p = plots[h.p]; if (!p) return; const key = [h.st, h.c, h.hn, h.n].join('|'); const old = built.get(h.p); if (old && old.key === key) return; if (old) unbuild(h.p);
    const g = new THREE.Group(); g.position.set(p.x, 0, p.z); g.rotation.y = p.rot;
    const m = new THREE.Mesh(houseGeo(h.st, h.c), mat); m.castShadow = true; m.receiveShadow = true; g.add(m);
    const bt = nameTex(h.hn, h.n ? '🔑 ' + h.n : '', false); const board = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.39), new THREE.MeshBasicMaterial({ map: bt, toneMapped: false })); board.position.set(1.15, 1.15, 5.27); g.add(board);
    const st = nameTex('🏠 ' + h.hn, h.n, true); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, toneMapped: false, depthTest: true })); sp.scale.set(4.2, 1.18, 1); sp.position.set(0, h.st === 0 || h.st === 3 ? 7.6 : 8.4, -1); g.add(sp);
    const mineH = h.pk === acc.pk; if (mineH) { const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.45), lam({ color: '#ffd54a', emissive: '#7a5200' })); star.position.set(0, sp.position.y + 1.1, -1); g.add(star); g.userData.star = star; }
    scene.add(g);
    const cols = []; const add = (lx, lz, hw, hd) => { const [x, z] = toWorld(p, lx, lz); cols.push(W.addCollider(x, z, hw, hd, -p.rot, 4)); };
    const body = [[0, -1.2, 3.5, 2.8], [0, -1.3, 3.5, 2.8], [0, -1.4, 4, 2.7], [0, -1.0, 4.1, 2.9]][h.st]; add(body[0], body[1], body[2], body[3]);
    add(-5, 0, 0.15, 5); add(5, 0, 0.15, 5); add(0, -5, 5, 0.15); add(-3.1, 5, 1.9, 0.15); add(3.1, 5, 1.9, 0.15);
    built.set(h.p, { g, cols, key, h, sp });
  }
  function unbuild(i) { const b = built.get(i); if (!b) return; scene.remove(b.g); b.g.traverse(o => { if (o.material?.map) o.material.map.dispose(); }); W.removeColliders?.(b.cols); built.delete(i); }
  function apply(list) {
    const here = list.filter(h => h.town === town.id && !hidden.has(h.pk));
    if (mine && mine.town === town.id && !here.some(h => h.pk === acc.pk)) here.push(mine); // mine shows at once, even before the relays answer
    const { byPlot, losers } = assign(here, N); houses = byPlot;
    if (mine && losers.some(l => l.pk === acc.pk) && mine.town === town.id) { mine.lost = true; } else if (mine) mine.lost = false;
    for (const i of [...built.keys()]) if (!byPlot.has(i)) unbuild(i);
    for (const [, h] of byPlot) buildHouse(h);
    drawPlots();
  }
  async function refresh() {
    try { const [L, H, LK] = await Promise.all([Net.fetchVeedus(), C.adminPk ? Net.fetchHidden(C.adminPk).catch(() => []) : [], Net.fetchVeeduLikes().catch(() => ({}))]);
      hidden = new Set((H || []).filter(x => String(x).startsWith('veedu:')).map(x => String(x).slice(6))); likes = LK || {};
      all = L.filter(h => !hidden.has(h.pk)); const mineNet = all.find(h => h.pk === acc.pk); if (mineNet && (!mine || mineNet.at >= (mine.at || 0))) { mine = mineNet; saveLocal(); }
      loaded = true; apply(all); C.onChange?.();
    } catch (err) { console.warn('veedu', err); apply(all); }
  }
  const saveLocal = () => localStorage.setItem('nv_veedu', JSON.stringify({ v: 1, h: mine }));
  apply([]); refresh(); setInterval(() => { if (!document.hidden) refresh(); }, 90000);

  // ---------- each frame: the gold houses turn and bob over free plots; the nearest sign shows its plot number ----------
  let t0 = 0;
  function tick(dt, me) {
    t0 += dt; const fl = freeList; const near = me ? me : null;
    for (let k = 0; k < fl.length; k++) { const p = fl[k]; q.setFromEuler(e.set(0, t0 * 1.2 + k, 0)); keys.setMatrixAt(k, m4.compose(v.set(p.x, 3.2 + Math.sin(t0 * 2 + k) * 0.25, p.z), q, s1)); }
    keys.instanceMatrix.needsUpdate = true;
    for (const b of built.values()) if (b.g.userData.star) b.g.userData.star.rotation.y += dt * 2;
    if (near) { let best = null, bd = 30; for (const p of fl) { const d = Math.hypot(p.sign[0] - near.x, p.sign[1] - near.z); if (d < bd) { bd = d; best = p; } }
      if (best && best.i !== nearSignFor) { nearSignFor = best.i; nearSign.material.map?.dispose(); nearSign.material.map = plotSignTex(best.code); nearSign.material.needsUpdate = true; nearSign.position.set(best.sign[0], 1.551, best.sign[1]); nearSign.rotation.set(0, best.rot, 0); nearSign.translateZ(0.01); nearSign.visible = true; }
      else if (!best) { nearSign.visible = false; nearSignFor = -1; } }
  }

  // ---------- what the action button offers near a plot or a house ----------
  function nearest(me, r = 7.5) { let best = null, bd = r; for (const p of plots) { const d = Math.min(Math.hypot(p.gx - me.x, p.gz - me.z), Math.hypot(p.x - me.x, p.z - me.z) * 1.2); if (d < bd) { bd = d; best = p; } } return best; }
  function prompt(me) {
    const p = nearest(me); if (!p) return null; const h = houses.get(p.i);
    if (!h) return [`🏠 ഇവിടെ വീട് വെക്കാം • ${p.code}`, () => builder(p)];
    if (h.pk === acc.pk) return ['🏠 എന്റെ വീട്', () => myPanel()];
    return [`${myLikes.has(h.pk) ? '❤️' : '🤍'} ${h.hn}`, () => visit(h)];
  }
  async function visit(h) {
    if (myLikes.has(h.pk)) { C.toast(`🏠 ${h.hn} • ${h.n} • ❤️ ${likes[h.pk] || 1}`); return; }
    myLikes.add(h.pk); localStorage.setItem('nv_vlikes', JSON.stringify([...myLikes].slice(-500))); likes[h.pk] = (likes[h.pk] || 0) + 1; C.sfx?.coin?.();
    C.toast(`❤️ ${h.n || 'അവരുടെ'} വീടിന് നിങ്ങളുടെ ലൈക്ക്!`); Net.saveVeeduLike(acc, h.pk).catch(() => { });
  }

  // ---------- building your house ----------
  const esc = C.esc;
  function builder(p, edit) {
    const prof = C.profile(); const prev = edit && mine ? mine : null;
    const st = { st: prev?.st ?? 0, c: prev?.c ?? (prof.n.length % WALLS.length), d: prev?.d || distOf(C.homeTown()) || distOf(town.id) || 'palakkad', hn: prev?.hn || (prof.n + '-ന്റെ വീട്') };
    const taken = houses.get(p.i); if (taken && taken.pk !== acc.pk) { C.toast('ഈ പ്ലോട്ട് ഇപ്പോൾ മറ്റൊരാൾ എടുത്തു. അടുത്തത് നോക്കാം'); return; }
    C.openPanel(`<div class="vd"><div class="vdBadge">🔑 ${esc(p.code)} • ${esc(town.ml)}</div><h2>${prev ? '✏️ വീട് മാറ്റാം' : '🏠 നിന്റെ വീട് ഇവിടെ'}</h2>
      <label class="vdL">വീട്ടുപേര്</label><input id="vdName" maxlength="28" value="${esc(st.hn)}" placeholder="ഉദാ: ഫാത്തിമ മൻസിൽ">
      <label class="vdL">ഏത് തരം വീട്?</label><div class="vdStyles">${STYLES.map(s => `<button data-st="${s.id}" class="${s.id === st.st ? 'on' : ''}"><i>${s.ic}</i><span>${s.ml}</span></button>`).join('')}</div>
      <label class="vdL">ചുമരിന്റെ നിറം</label><div class="vdCols">${WALLS.map((c, i) => `<button data-c="${i}" style="background:${c}" class="${i === st.c ? 'on' : ''}" aria-label="നിറം ${i + 1}"></button>`).join('')}</div>
      <label class="vdL">നിന്റെ ജില്ല (സ്കോർബോർഡിൽ)</label><select id="vdDist">${NORTH_SOUTH.map(d => `<option value="${d}" ${d === st.d ? 'selected' : ''}>${esc(distMl(d))}</option>`).join('')}</select>
      <button id="vdGo" class="vdGo">${prev ? '✅ സേവ് ചെയ്യാം' : '🔑 വീട് വെക്കാം (ഫ്രീ)'}</button>
      <p class="muted vdNote">ഒരു ഫോണിന് ഒരു വീട്. പേര് എല്ലാവർക്കും കാണാം, മോശം പേരുകൾ ഞങ്ങൾ മാറ്റും.</p></div>`);
    const body = document.getElementById('panelBody');
    body.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { st.st = +b.dataset.st; body.querySelectorAll('[data-st]').forEach(x => x.classList.toggle('on', x === b)); preview(); });
    body.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { st.c = +b.dataset.c; body.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); preview(); });
    let ghost = null; const preview = () => { if (ghost) scene.remove(ghost); ghost = new THREE.Mesh(houseGeo(st.st, st.c), mat); ghost.position.set(p.x, 0, p.z); ghost.rotation.y = p.rot; if (!houses.has(p.i) || edit) { const b = built.get(p.i); if (b) b.g.visible = false; scene.add(ghost); } };
    preview(); C.onPanelClose?.(() => { if (ghost) scene.remove(ghost); const b = built.get(p.i); if (b) b.g.visible = true; });
    document.getElementById('vdGo').onclick = async () => {
      const hn = cleanName(document.getElementById('vdName').value) || st.hn; st.d = document.getElementById('vdDist').value;
      const was = mine; mine = { pk: acc.pk, town: town.id, p: p.i, hn, n: cleanName(prof.n, 20), st: st.st, c: st.c, d: st.d, at: prev && prev.town === town.id && prev.p === p.i ? prev.at : Date.now() };
      saveLocal(); if (ghost) scene.remove(ghost); ghost = null; C.closePanel();
      if (was && was.town === town.id && was.p !== p.i) unbuild(was.p);
      apply(all.filter(h => h.pk !== acc.pk).concat([mine]));
      Net.saveVeedu(acc, { town: mine.town, p: mine.p, hn: mine.hn, n: mine.n, st: mine.st, c: mine.c, d: mine.d, at: mine.at }).then(ok => { if (!ok) C.toast('നെറ്റ് കിട്ടിയില്ല. വീട് ഈ ഫോണിൽ ഉണ്ട്, പിന്നീട് എല്ലാവർക്കും കാണാം'); });
      if (!prev) celebrate(p); else C.toast('✅ വീട് മാറ്റി');
    };
  }
  function celebrate(p) {
    C.sfx?.win?.(); C.confetti?.(); C.orbit?.(p.x, p.z, 4200);
    setTimeout(() => { C.toast('🎉 വീട് റെഡി! ഇനി കൂട്ടുകാരെ കാണിക്കാം'); myPanel(true); }, 4300);
  }

  // ---------- my house: share, visit, change, move; the board ----------
  function myPanel(fresh) {
    if (!mine) { introPanel(); return; } const B = board(all.some(h => h.pk === acc.pk) ? all : all.concat([mine])); const dc = B.d[mine.d] || 1, rk = B.rank.indexOf(mine.d) + 1 || 1;
    const nb = plots[mine.p] && mine.town === town.id ? [...houses.values()].filter(h => h.pk !== acc.pk && Math.hypot(plots[h.p].x - plots[mine.p].x, plots[h.p].z - plots[mine.p].z) < 60).slice(0, 6) : [];
    C.openPanel(`<div class="vd"><div class="vdBadge">🏠 ${esc(plotName(mine.town, mine.p))} • ${esc(C.townMl(mine.town))}</div><h2>${esc(mine.hn)}</h2>
      ${mine.lost ? '<p class="vdWarn">ഈ പ്ലോട്ട് നിങ്ങൾക്ക് മുമ്പേ മറ്റൊരാൾ എടുത്തിരുന്നു. അടുത്തുള്ള ഫ്രീ പ്ലോട്ടിൽ വീണ്ടും വെക്കാം.</p>' : ''}
      <div class="vdStats"><div><b>${dc}</b><small>${esc(distMl(mine.d))} ജില്ലയിൽ വീട്</small></div><div><b>#${rk}</b><small>ജില്ലാ റാങ്ക്</small></div><div><b>❤️ ${likes[acc.pk] || 0}</b><small>ലൈക്ക്</small></div></div>
      ${nb.length ? `<p class="muted">🏘️ അയൽക്കാർ: ${nb.map(h => `<span data-notr>${esc(h.n)}</span>`).join(', ')}</p>` : '<p class="muted">🏘️ അയൽക്കാർ ഇനിയും വന്നിട്ടില്ല. കൂട്ടുകാരെ വിളിച്ച് അടുത്ത പ്ലോട്ടിൽ വീട് വെപ്പിക്കാം!</p>'}
      <button id="vdShare" class="vdGo">📤 ${fresh ? 'എന്റെ വീട് കൂട്ടുകാരെ കാണിക്കാം' : 'ഷെയർ കാർഡ്'}</button>
      <div class="list"><button id="vdHome" class="lrow"><span>🧭 വീട്ടിലേക്ക് പോകാം</span><b>➜</b></button><button id="vdEdit" class="lrow"><span>✏️ പേര്, നിറം, തരം മാറ്റാം</span><b>➜</b></button><button id="vdBoard" class="lrow"><span>🏆 നിന്റെ ജില്ല എവിടെ? (സ്കോർബോർഡ്)</span><b>➜</b></button></div></div>`);
    document.getElementById('vdShare').onclick = () => { C.closePanel(); shareCard(); };
    document.getElementById('vdHome').onclick = () => { C.closePanel(); goMine(); };
    document.getElementById('vdEdit').onclick = () => { if (mine.town !== town.id || mine.lost) { C.toast('വീടുള്ള ടൗണിൽ പോയാൽ മാറ്റാം'); goMine(); return; } builder(plots[mine.p], true); };
    document.getElementById('vdBoard').onclick = () => boardPanel();
  }
  function introPanel() {
    const B = board(all), my = distOf(C.homeTown()) || distOf(town.id); const free = freeList.length;
    C.openPanel(`<div class="vd"><div class="vdHero"><b>🏠 നിന്റെ നാട്ടിൽ ഒരു വീട്</b><span>ഫ്രീ ആയി. നിന്റെ പേരിൽ. ശരിക്കുള്ള ${esc(town.ml)} മാപ്പിൽ.</span></div>
      <div class="vdStats"><div><b>${free}</b><small>ഫ്രീ പ്ലോട്ട് ബാക്കി</small></div><div><b>${B.d[my] || 0}</b><small>${esc(distMl(my))} ജില്ലയിൽ വീട്</small></div><div><b>${B.total}</b><small>കേരളത്തിൽ ആകെ</small></div></div>
      ${free ? '<button id="vdNear" class="vdGo">⚡ അടുത്തുള്ള ഫ്രീ പ്ലോട്ടിലേക്ക്</button><p class="muted">മഞ്ഞ ബോർഡും കറങ്ങുന്ന സ്വർണ്ണ വീടും ഉള്ള സ്ഥലങ്ങളാണ് ഫ്രീ പ്ലോട്ടുകൾ.</p>' : '<p class="vdWarn">ഈ ടൗണിലെ പ്ലോട്ടുകൾ എല്ലാം തീർന്നു. അടുത്ത ടൗണിൽ നോക്കാം.</p>'}
      <div class="list"><button id="vdBoard" class="lrow"><span>🏆 നിന്റെ ജില്ല എവിടെ? (സ്കോർബോർഡ്)</span><b>➜</b></button></div></div>`);
    const nb = document.getElementById('vdNear'); if (nb) nb.onclick = () => { C.closePanel(); goFree(); };
    document.getElementById('vdBoard').onclick = () => boardPanel();
  }
  function boardPanel() {
    const B = board(all.some(h => h.pk === acc.pk) || !mine ? all : all.concat([mine])); const top = Math.max(1, ...Object.values(B.d)); const my = mine?.d || distOf(C.homeTown());
    const rows = B.order.map(d => { const n = B.d[d] || 0, r = B.rank.indexOf(d); const medal = n && r >= 0 && r < 3 ? ['🥇', '🥈', '🥉'][r] : '';
      return `<div class="vdTile ${d === my ? 'me' : ''}"><div class="vdTn">${medal} ${esc(distMl(d))}</div><div class="vdTc"><b>${n}</b> <small>വീട്</small></div><div class="vdBar"><i style="width:${Math.round(n / top * 100)}%"></i></div></div>`; }).join('');
    const towns = Object.entries(B.t).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([t, n], i) => `<div class="lrow"><span>${i + 1}. ${esc(C.townMl(t))}</span><b>${n} 🏠</b></div>`).join('');
    const loved = all.filter(h => likes[h.pk]).sort((a, b) => likes[b.pk] - likes[a.pk]).slice(0, 5).map((h, i) => `<div class="lrow"><span>${i + 1}. <span data-notr>${esc(h.hn)}</span> <small class="muted">${esc(C.townMl(h.town))}</small></span><b>❤️ ${likes[h.pk]}</b></div>`).join('');
    let chase = ''; if (my) { const r = B.rank.indexOf(my); const n = B.d[my] || 0; if (r > 0) { const ahead = B.rank[r - 1]; chase = `${esc(distMl(my))} #${r + 1}. ${esc(distMl(ahead))}-നെ പിടിക്കാൻ ${B.d[ahead] - n + 1} വീട് കൂടി!`; } else if (r === 0) chase = `${esc(distMl(my))} ഇപ്പോൾ ഒന്നാമത്! 🏆`; else chase = `${esc(distMl(my))}-ൽ ഇനിയും വീടില്ല. ആദ്യത്തെ വീട് നിന്റേതാകട്ടെ!`; }
    C.openPanel(`<div class="vd"><h2>🏆 നിന്റെ ജില്ല എവിടെ?</h2><p class="muted">${loaded ? 'ലൈവ്' : 'നോക്കുന്നു…'} • കേരളത്തിൽ ആകെ ${B.total} വീട്</p>
      ${chase ? `<div class="vdChase">${chase}</div>` : ''}<div class="vdGrid">${rows}</div>
      <button id="vdInvite" class="vdGo">📣 ജില്ലക്കാരെ വിളിക്കാം</button>
      ${towns ? `<h3>🏙️ കൂടുതൽ വീടുള്ള ടൗണുകൾ</h3><div class="list">${towns}</div>` : ''}${loved ? `<h3>❤️ കൂടുതൽ ലൈക്ക് കിട്ടിയ വീടുകൾ</h3><div class="list">${loved}</div>` : ''}</div>`);
    document.getElementById('vdInvite').onclick = () => { const url = link(); const text = `🏠 ${distMl(my)} ജില്ലയ്ക്ക് ഒരു വീട് കൂടി! നാട്ടുവഴിയിൽ ഫ്രീ ആയി നിന്റെ പേരിൽ ഒരു വീട് വെക്കാം: ${url}`; if (navigator.share) navigator.share({ text, url }).catch(() => { }); else { navigator.clipboard?.writeText(text); C.toast('ലിങ്ക് കോപ്പി ചെയ്തു'); } };
  }
  const link = () => C.gameUrl + `?town=${mine?.town || town.id}&go=1&veedu=${acc.pk.slice(0, 16)}&ref=${acc.pk}`;
  function goMine() { if (!mine) return; if (mine.town !== town.id) { C.goTown(mine.town, '&veedu=' + acc.pk.slice(0, 16)); return; } const p = plots[mine.p]; if (p) C.landAt(p.gx, p.gz, '🏠 ' + mine.hn); }
  function goFree() { const me = C.me(); const best = [...freeList].sort((a, b) => Math.hypot(a.gx - me.x, a.gz - me.z) - Math.hypot(b.gx - me.x, b.gz - me.z))[0]; if (best) { C.landAt(best.gx, best.gz); C.toast(`🔑 ${best.code}: ബോർഡിന് അടുത്ത് ബട്ടൺ അമർത്തൂ`); } }
  function goTo(pk16) { const h = [...houses.values()].find(x => x.pk.startsWith(pk16)); if (!h) return false; const p = plots[h.p]; C.landAt(p.gx, p.gz); C.toast(h.pk === acc.pk ? '🏠 നിന്റെ വീട്' : `🏠 ${h.n}-ന്റെ വീട്ടിൽ എത്തി • ${h.hn}`); return true; }

  // ---------- the share card: a picture of the house, its name, the district's count, how to get one ----------
  async function shareCard() {
    if (!mine) return; const p = plots[mine.p]; let shot = null;
    if (p && mine.town === town.id && C.snapAt) { const [fx, fz] = fwd(p); shot = C.snapAt(p.x + fx * 13 + fz * 7, 6.5, p.z + fz * 13 - fx * 7, p.x, 2.4, p.z); }
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 0, 1350); bg.addColorStop(0, '#7cc4f0'); bg.addColorStop(1, '#14532d'); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1350);
    if (shot) { const img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = shot; }); if (img) { const s = Math.max(1080 / img.width, 1000 / img.height); g.drawImage(img, (1080 - img.width * s) / 2, 120 + (1000 - img.height * s) / 2, img.width * s, img.height * s); } }
    const gr = g.createLinearGradient(0, 760, 0, 1350); gr.addColorStop(0, 'rgba(10,40,24,0)'); gr.addColorStop(0.45, 'rgba(10,40,24,.92)'); gr.addColorStop(1, 'rgba(10,40,24,1)'); g.fillStyle = gr; g.fillRect(0, 700, 1080, 650);
    const pill = (x, y, w, h, fill, text, fg, font) => { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill(); g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x + w / 2, y + h / 2 + 2); };
    g.fillStyle = '#14532d'; g.fillRect(0, 0, 1080, 120); g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '800 64px "Anek Malayalam"'; g.fillText('നാട്ടുവഴി', 48, 64);
    pill(640, 30, 392, 64, '#ffd54a', 'എന്റെ വീട് റെഡി! 🔑', '#14532d', '800 38px "Anek Malayalam"');
    g.textAlign = 'left'; g.fillStyle = '#ffd54a'; g.font = '700 40px "Anek Malayalam"'; g.fillText(`🏠 ${plotName(mine.town, mine.p)} • ${C.townMl(mine.town)}`, 48, 1000);
    let fs = 92; g.font = `800 ${fs}px "Anek Malayalam"`; while (g.measureText(mine.hn).width > 984 && fs > 50) { fs -= 4; g.font = `800 ${fs}px "Anek Malayalam"`; } g.fillStyle = '#fff'; g.fillText(mine.hn, 48, 1090);
    const B = board(all.some(h => h.pk === acc.pk) ? all : all.concat([mine])); const n = B.d[mine.d] || 1;
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(48, 1150, 300, 150, 22); g.fill(); g.fillStyle = '#14532d'; g.textAlign = 'center'; g.font = '700 30px "Anek Malayalam"'; g.fillText(distMl(mine.d), 198, 1185); g.font = '800 66px "Anek Latin"'; g.fillText(String(n), 168, 1252); g.font = '700 30px "Anek Malayalam"'; g.fillText('വീട്', 262, 1258);
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '700 40px "Anek Malayalam"'; g.fillText('നിനക്കും ഫ്രീ വീട് വേണോ? 👇', 380, 1190);
    g.fillStyle = '#ffd54a'; g.font = '700 34px "Anek Latin","Anek Malayalam"'; g.fillText('DM "VEEDU" @creator_kerala__', 380, 1244); g.fillStyle = '#cfe8d6'; g.font = '500 28px "Anek Latin"'; g.fillText(C.gameUrl.replace(/^https?:\/\//, ''), 380, 1290);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9)); const file = new File([blob], 'ente-veedu.jpg', { type: 'image/jpeg' }); const url = link();
    const text = `🏠 ${mine.hn}: നാട്ടുവഴിയിൽ എന്റെ വീട്, ${C.townMl(mine.town)}. വന്ന് ഒരു ❤️ തന്നിട്ട് പോ! ${url}`;
    if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], text }); return; } catch { } }
    if (navigator.share) { try { await navigator.share({ text, url }); return; } catch { } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ente-veedu.jpg'; a.click(); navigator.clipboard?.writeText(text); C.toast('കാർഡ് ഡൗൺലോഡ് ചെയ്തു, ലിങ്ക് കോപ്പി ചെയ്തു');
  }

  // houses and free plots for the real map
  function marks() { const out = []; for (const [i, h] of houses) { const p = plots[i]; out.push({ x: p.x, z: p.z, gx: p.gx, gz: p.gz, hn: h.hn, n: h.n, mine: h.pk === acc.pk }); } for (const p of freeList) out.push({ x: p.x, z: p.z, gx: p.gx, gz: p.gz, free: true, code: p.code }); return out; }
  return { tick, prompt, panel: () => (mine ? myPanel() : introPanel()), boardPanel, goMine, goFree, goTo, marks, refresh, shareCard, mine: () => mine, plots, ready: () => loaded, freeCount: () => freeList.length, builder };
}

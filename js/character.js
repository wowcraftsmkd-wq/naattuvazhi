// Characters and what they wear. Clothes look and move like the real thing:
// a mundu is one wrapped cloth that swings with the legs and can be folded up to the knee,
// pants have two legs that bend at the knee, shirts have a collar and buttons.
import * as THREE from 'three';

export const SKIN = ['#8d5524', '#a0662f', '#c68642', '#e0ac69', '#5c3a1e'];
// sx: 0 man, 1 woman. g: who wears it (m men, w women, nothing = both)
// Tops: kind shirt | tee | kurta | jersey | churidar | saree | purdah | wtop; pat check
export const TOPS = [
  { ml: 'വെള്ള ഷർട്ട്', c: '#f3f3ee', kind: 'shirt', g: 'm' }, { ml: 'ആകാശനീല ഷർട്ട്', c: '#8ec5ea', kind: 'shirt', g: 'm' },
  { ml: 'കറുപ്പ് ഷർട്ട്', c: '#25252a', kind: 'shirt', g: 'm' }, { ml: 'മെറൂൺ ഷർട്ട്', c: '#7a1f2b', kind: 'shirt', g: 'm' },
  { ml: 'നീല ചെക്ക് ഷർട്ട്', c: '#3d6fb6', kind: 'shirt', g: 'm', pat: ['#3d6fb6', '#dfe9f7', '#1c3766'] }, { ml: 'ചുവപ്പ് ചെക്ക് ഷർട്ട്', c: '#b8323a', kind: 'shirt', g: 'm', pat: ['#b8323a', '#f4d9d2', '#5a1418'] },
  { ml: 'മഞ്ഞ ടീ ഷർട്ട്', c: '#ffc93c', kind: 'tee' }, { ml: 'പച്ച ടീ ഷർട്ട്', c: '#2a9d55', kind: 'tee' },
  { ml: 'ഫുട്ബോൾ ജേഴ്സി', c: '#1f5fbf', kind: 'jersey' }, { ml: 'കുർത്ത', c: '#efe3c8', kind: 'kurta', g: 'm' },
  { ml: 'ചുരിദാർ (പച്ച)', c: '#2a9d8f', kind: 'churidar', dup: '#f4d35e', g: 'w' }, { ml: 'ചുരിദാർ (പിങ്ക്)', c: '#d9628f', kind: 'churidar', dup: '#fff4f8', g: 'w' },
  { ml: 'ചുരിദാർ (നീല)', c: '#3a5ba0', kind: 'churidar', dup: '#f2c6de', g: 'w' },
  { ml: 'കസവ് സാരി', c: '#f7f2e2', kind: 'saree', bd: '#d4a52a', bl: '#c8961f', g: 'w' }, { ml: 'ചുവപ്പ് സാരി', c: '#b3122e', kind: 'saree', bd: '#f2c14e', bl: '#8f0d24', g: 'w' },
  { ml: 'നീല സാരി', c: '#1f6fa8', kind: 'saree', bd: '#f4f1de', bl: '#174f7a', g: 'w' },
  { ml: 'പർദ്ദ', c: '#141416', kind: 'purdah', sc: '#141416', g: 'w' }, { ml: 'പർദ്ദ + കളർ തട്ടം', c: '#1d1f2b', kind: 'purdah', sc: '#7d4f8e', g: 'w' },
  { ml: 'ടോപ്പ് (മഞ്ഞ)', c: '#f6bd60', kind: 'wtop', g: 'w' }, { ml: 'ടോപ്പ് (വെള്ള)', c: '#f1f1ee', kind: 'wtop', g: 'w' },
];
// Bottoms: mundu types, pants types, leggings and a long skirt
export const BOTTOMS = [
  { ml: 'വെള്ള മുണ്ട്', mundu: 'white', c: '#f6f5ee', g: 'm' }, { ml: 'കസവ് മുണ്ട്', mundu: 'kasavu', c: '#f7f2e2', g: 'm' },
  { ml: 'കള്ളിമുണ്ട്', mundu: 'lungi', c: '#2a6f97', g: 'm' }, { ml: 'കാവി മുണ്ട്', mundu: 'kaavi', c: '#c9662a', g: 'm' },
  { ml: 'ജീൻസ്', pants: 'jeans', c: '#2b4c7e' }, { ml: 'ഫോർമൽ പാന്റ്', pants: 'formal', c: '#34343e', g: 'm' },
  { ml: 'ട്രാക്ക് പാന്റ്', pants: 'track', c: '#1d1f2e' }, { ml: 'ഷോർട്സ്', pants: 'shorts', c: '#6b705c', g: 'm' },
  { ml: 'ലെഗ്ഗിൻസ് (കറുപ്പ്)', pants: 'leggings', c: '#1a1a1d', g: 'w' }, { ml: 'ലെഗ്ഗിൻസ് (വെള്ള)', pants: 'leggings', c: '#ecebe4', g: 'w' },
  { ml: 'നീളൻ പാവാട', skirt: 'pavada', c: '#6a2c91', g: 'w' },
];
export const FEET = [{ ml: 'ചെരുപ്പില്ല' }, { ml: 'ചെരുപ്പ്', c: '#2f6fd6' }, { ml: 'സാൻഡൽ', c: '#5b3a22' }, { ml: 'സ്പോർട്സ് ഷൂസ്', c: '#f2f2f2' }, { ml: 'ഫോർമൽ ഷൂസ്', c: '#16120f' }];
export const HAIR = ['സൈഡ് പാർട്ടിംഗ്', 'ഷോർട്ട്', 'സ്പൈക്ക്'];
export const HAIR_W = ['പിന്നിയിട്ട മുടി', 'കൊണ്ട കെട്ടിയ മുടി', 'അഴിച്ചിട്ട മുടി'];
export const AGES = ['കുട്ടി', 'യുവാവ്', 'മധ്യവയസ്', 'പ്രായമായവർ'];
export const AGES_W = ['കുട്ടി', 'യുവതി', 'മധ്യവയസ്', 'പ്രായമായവർ'];
const fits = (item, sx) => !item.g || item.g === (sx ? 'w' : 'm');
export const topsFor = sx => TOPS.map((t, i) => [t, i]).filter(([t]) => fits(t, sx));
export const botsFor = sx => BOTTOMS.map((b, i) => [b, i]).filter(([b]) => fits(b, sx));
export const fitsLook = (kind, idx, sx) => fits(kind === 't' ? TOPS[idx] : BOTTOMS[idx], sx);
// Old names kept so older saved players still load
export const SHIRT = TOPS.map(t => t.c);
export const LOWER = BOTTOMS.map(b => ({ ml: b.ml, c: b.c, mundu: !!b.mundu }));

// Fills in every look field, turns old saved looks (sh, lw) into the new ones,
// and keeps clothes right for a man or a woman.
const KEYS = ['sx', 'age', 'sk', 'mu', 'hair', 'beard', 'top', 'bot', 'ft', 'md', 'gl', 'watch', 'gold', 'silver', 'hel', 'um', 'face'];
export function normLook(p = {}) {
  const L = { sx: p.sx ? 1 : 0, age: p.age != null ? clampI(p.age, 0, 3) : 1, sk: (p.sk | 0) % SKIN.length, mu: p.mu ? 1 : 0, hair: (p.hair ?? 0) % 3, beard: p.beard ? 1 : 0 };
  const oldTop = [0, 5, 2, 7, 6, 3, 6, 7, 2, 3];
  L.top = p.top != null ? p.top % TOPS.length : oldTop[(p.sh | 0) % 10];
  L.bot = p.bot != null ? p.bot % BOTTOMS.length : [0, 2, 4, 5][(p.lw | 0) % 4];
  L.ft = p.ft != null ? p.ft % FEET.length : 1;
  L.md = p.md ? 1 : 0;
  for (const k of ['gl', 'watch', 'gold', 'silver', 'hel', 'um', 'face']) L[k] = p[k] ? 1 : 0;
  if (p.g) L.gold = 1;
  if (!fits(TOPS[L.top], L.sx)) L.top = L.sx ? 10 : 0;
  if (!fits(BOTTOMS[L.bot], L.sx)) L.bot = L.sx ? 8 : 0;
  if (L.sx) { L.mu = 0; L.beard = 0; L.md = 0; }
  if (L.age === 0) { L.mu = 0; L.beard = 0; }
  return L;
}
function clampI(v, a, b) { v = v | 0; return v < a ? a : v > b ? b : v; }
export const lookKey = L => KEYS.map(k => ((L[k] | 0) % 36).toString(36)).join('');
export function decodeLook(s) { if (typeof s !== 'string') return null; const L = {}; KEYS.forEach((k, i) => L[k] = parseInt(s[i] || '0', 36) || 0); return normLook(L); }

// A photo of the player's face, softened at the edges into their skin colour,
// so it can sit on the front of the head.
export function faceTexture(img, skinIdx = 2) {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  g.fillStyle = SKIN[skinIdx % SKIN.length]; g.fillRect(0, 0, N, N);
  const t = document.createElement('canvas'); t.width = t.height = N; const tg = t.getContext('2d');
  tg.drawImage(img, 0, 0, N, N);
  tg.globalCompositeOperation = 'destination-in';
  tg.save(); tg.translate(N / 2, N * 0.54); tg.scale(0.78, 1);
  const gr = tg.createRadialGradient(0, 0, N * 0.3, 0, 0, N * 0.5); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  tg.fillStyle = gr; tg.beginPath(); tg.arc(0, 0, N * 0.5, 0, Math.PI * 2); tg.fill(); tg.restore();
  g.drawImage(t, 0, 0);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

// ---------- cloth textures ----------
const texCache = {};
function canvasTex(key, w, h, draw, rx = 1, ry = 1) {
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace;
  return texCache[key] = t;
}
function weave(g, w, h, base, a = 0.05) { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(0,0,0,${a})`; g.fillRect(0, y, w, 1); } }
function munduTex(kind) {
  return canvasTex('mundu-' + kind, 128, 128, (g, w, h) => {
    if (kind === 'lungi') {
      g.fillStyle = '#1f5f86'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(20,120,70,.55)' : 'rgba(255,255,255,.35)'; g.fillRect(i * 16, 0, 5, h); g.fillRect(0, i * 16, w, 5); }
      g.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 8; i++) { g.fillRect(i * 16 + 9, 0, 2, h); g.fillRect(0, i * 16 + 9, w, 2); }
    } else {
      weave(g, w, h, kind === 'kaavi' ? '#c9662a' : '#f6f5ee', kind === 'kaavi' ? 0.08 : 0.035);
      // the border runs along the hem (bottom of the texture)
      if (kind === 'kasavu') { g.fillStyle = '#d4a52a'; g.fillRect(0, h - 16, w, 10); g.fillRect(2, 0, 5, h); g.fillStyle = '#f2cf62'; g.fillRect(0, h - 14, w, 3); g.fillRect(3, 0, 2, h); g.fillStyle = '#b8861b'; g.fillRect(0, h - 5, w, 2); }
      else if (kind === 'white') { g.fillStyle = '#c9c4ae'; g.fillRect(0, h - 7, w, 2); g.fillRect(3, 0, 1, h); }
      else { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(3, 0, 1, h); }
    }
  }, kind === 'lungi' ? 3 : 1, 1);
}
function checkTex(p) { return canvasTex('chk-' + p[0], 64, 64, (g, w, h) => { g.fillStyle = p[0]; g.fillRect(0, 0, w, h); g.fillStyle = p[1] + 'aa'; g.fillRect(0, 20, w, 8); g.fillRect(20, 0, 8, h); g.fillStyle = p[2] + '88'; g.fillRect(0, 50, w, 4); g.fillRect(50, 0, 4, h); }, 2, 2); }
function denimTex() { return canvasTex('denim', 64, 64, (g, w, h) => { g.fillStyle = '#2b4c7e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.08)'; g.fillRect(Math.random() * w, Math.random() * h, 3, 1); } }, 2, 3); }
function jerseyTex(num) { return canvasTex('jer' + num, 128, 128, (g, w, h) => { g.fillStyle = '#1f5fbf'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 10, h); g.fillRect(w - 10, 0, 10, h); g.font = '900 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num), w / 2, h / 2 + 6); }); }

const M = {}; const mat = (c, o = {}) => { const k = c + JSON.stringify(o); return M[k] || (M[k] = new THREE.MeshLambertMaterial({ color: c, ...o })); };
const matT = (key, map, o = {}) => M[key] || (M[key] = new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide, ...o }));

function sareeTex(c, bd) {
  return canvasTex('saree-' + c + bd, 128, 128, (g, w, h) => {
    weave(g, w, h, c, 0.05);
    g.fillStyle = bd; g.fillRect(0, h - 18, w, 12); g.fillRect(0, h - 3, w, 3);
    g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 6; i++) g.fillRect(52 + i * 5, 0, 1, h - 20); // pleat lines
  });
}
// A wrapped cloth below the waist (mundu, saree, purdah, skirt, the lower kameez): one open tube,
// wider at the hem, whose vertices follow the legs every frame.
function makeSkirt(m, len, top, bot, folded, RS = 20) {
  const HS = Math.max(3, Math.round(len / 0.15));
  const geo = new THREE.CylinderGeometry(top, bot, len, RS, HS, true);
  geo.translate(0, -len / 2, 0);
  const pos = geo.attributes.position; const base = Float32Array.from(pos.array);
  for (let i = 0; i < pos.count; i++) { pos.setZ(i, base[i * 3 + 2] * 0.86); base[i * 3 + 2] *= 0.86; }
  const mesh = new THREE.Mesh(geo, m);
  mesh.castShadow = true; mesh.userData = { base, len, folded, top, bot };
  return mesh;
}
function makeMundu(kind, folded) { return makeSkirt(matT('mundu-' + kind, munduTex(kind), {}), folded ? 0.46 : 0.88, 0.235, folded ? 0.25 : 0.27, folded); }
// Where a leg is (z) at a height y below the hip: thigh to the knee, shin to the foot.
const TH = 0.46, SH = 0.46;
function legZ(a, b, y) {
  const ky = -Math.cos(a) * TH, kz = -Math.sin(a) * TH;
  const fy = ky - Math.cos(a + b) * SH, fz = kz - Math.sin(a + b) * SH;
  if (y >= ky) return ky < -1e-3 ? kz * (y / ky) : kz;
  if (y >= fy) return kz + (fz - kz) * ((y - ky) / (fy - ky || -1e-3));
  return fz;
}
// The cloth wraps both legs at every height: its front stays ahead of the front leg,
// its back stays behind the back leg, so a leg never comes out through the cloth.
function bendMundu(m, a0, b0, a1, b1, t) {
  const { base, len, top, bot } = m.userData; const pos = m.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
    const f = Math.min(1, Math.max(0, -y / len));
    const rz = (top + (bot - top) * f) * 0.86;
    const zl = legZ(a0, b0, y), zr = legZ(a1, b1, y);
    const front = Math.max(zl, zr) + 0.13, back = Math.min(zl, zr) - 0.13;
    const give = m.userData.give ?? 1; const c = (front + back) / 2 * Math.min(1, f * 3 + 0.2) * give, h = rz + Math.max(0, (front - back) / 2 / 0.84 - rz) * give;
    const k = z / rz; // -1 back .. 1 front
    const spread = 1 - Math.min(0.12, Math.abs(zl - zr) * 0.12 * f);
    const flutter = Math.sin(t * 5 + x * 9 + y * 6) * 0.004 * f * f;
    pos.setXYZ(i, x * spread + flutter, y + Math.abs(zl - zr) * 0.12 * f * f, c + k * h + flutter);
  }
  pos.needsUpdate = true; m.geometry.computeVertexNormals();
}

export function makeCharacter(look0, opts = {}) {
  const L = normLook(look0);
  const F = L.sx === 1, age = L.age;
  const g = new THREE.Group();
  const skin = mat(SKIN[L.sk]);
  const hairC = age === 3 ? '#cfcbc4' : age === 2 ? '#2e2a27' : '#16110d';
  const hairM = mat(hairC);
  const top = TOPS[L.top], bot = BOTTOMS[L.bot];
  const topMat = top.pat ? matT('top' + L.top, checkTex(top.pat)) : top.kind === 'jersey' ? matT('jer', jerseyTex(10)) : mat(top.c);
  const add = (geo, m, x, y, z, parent = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };
  const hips = new THREE.Group(); hips.position.y = 0.95; g.add(hips);
  const u = { legs: [], shins: [], arms: [], fore: [], hips, mundu: null, skirts: [], extra: {}, sx: L.sx, age };
  // what covers the legs: a long cloth from the top (saree, purdah), a mundu, a skirt, or pants
  const longCloth = top.kind === 'saree' || top.kind === 'purdah' ? top : bot.skirt ? bot : null;

  // ----- legs: thigh + knee + shin + foot -----
  let legMat = skin, shinMat = skin;
  if (longCloth) { legMat = shinMat = mat(top.kind === 'purdah' ? '#202024' : '#3a2a30'); }
  else if (bot.pants) {
    legMat = bot.pants === 'jeans' ? matT('denim', denimTex()) : mat(bot.c);
    shinMat = bot.pants === 'shorts' ? skin : legMat;
  }
  const feetDef = FEET[L.ft]; const lw = F ? 0.1 : 0.11, slim = bot.pants === 'leggings' ? 0.88 : 1;
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sx * lw, 0, 0); hips.add(leg);
    add(new THREE.CylinderGeometry(0.1 * slim, 0.085 * slim, 0.46, 8), legMat, 0, -0.23, 0, leg);
    if (bot.pants === 'shorts' && !longCloth) add(new THREE.CylinderGeometry(0.108, 0.104, 0.3, 8), mat(bot.c), 0, -0.15, 0, leg);
    const shin = new THREE.Group(); shin.position.y = -0.46; leg.add(shin);
    add(new THREE.CylinderGeometry(0.083 * slim, 0.07 * slim, 0.44, 8), shinMat, 0, -0.22, 0, shin);
    if (longCloth) add(new THREE.CylinderGeometry(0.066, 0.06, 0.12, 8), skin, 0, -0.39, 0, shin); // ankle shows under the cloth
    if (bot.pants === 'track' && !longCloth) add(new THREE.BoxGeometry(0.012, 0.86, 0.03), mat('#ffffff'), sx * 0.095, 0.0, 0, leg).position.y = -0.43;
    if ((bot.pants === 'formal' || bot.pants === 'jeans') && !longCloth) add(new THREE.CylinderGeometry(0.075, 0.08, 0.04, 8), legMat, 0, -0.43, 0, shin);
    // foot
    const foot = new THREE.Group(); foot.position.y = -0.46; shin.add(foot);
    add(new THREE.BoxGeometry(0.11, 0.05, 0.24), skin, 0, -0.02, 0.05, foot);
    if (L.ft === 1) { add(new THREE.BoxGeometry(0.13, 0.02, 0.27), mat(feetDef.c), 0, -0.055, 0.05, foot); add(new THREE.BoxGeometry(0.1, 0.012, 0.02), mat('#e8eef9'), 0, -0.02, 0.1, foot); }
    else if (L.ft === 2) { add(new THREE.BoxGeometry(0.13, 0.03, 0.27), mat('#3a2616'), 0, -0.055, 0.05, foot); for (const zz of [0.0, 0.1]) add(new THREE.BoxGeometry(0.125, 0.02, 0.03), mat(F ? '#c0392b' : feetDef.c), 0, -0.01, zz, foot); }
    else if (L.ft === 3) { add(new THREE.BoxGeometry(0.135, 0.1, 0.28), mat('#f2f2f2'), 0, -0.02, 0.05, foot); add(new THREE.BoxGeometry(0.14, 0.03, 0.29), mat('#d6302f'), 0, -0.065, 0.05, foot); }
    else if (L.ft === 4) { add(new THREE.BoxGeometry(0.13, 0.09, 0.28), mat('#16120f', {}), 0, -0.025, 0.05, foot); }
    if (F && L.silver) add(new THREE.TorusGeometry(0.075, 0.01, 5, 12), new THREE.MeshPhongMaterial({ color: '#dfe3e8', shininess: 120 }), 0, -0.4, 0, shin).rotation.x = Math.PI / 2; // anklet
    u.legs.push(leg); u.shins.push(shin);
  }
  // ----- the cloth below the waist -----
  if (longCloth) {
    const m = top.kind === 'saree' ? matT('saree-' + top.c + top.bd, sareeTex(top.c, top.bd)) : top.kind === 'purdah' ? mat(top.c, { side: THREE.DoubleSide }) : matT('skirt-' + bot.c, sareeTex(bot.c, '#f2c14e'));
    const sk = makeSkirt(m, 0.9, 0.24, top.kind === 'purdah' ? 0.31 : 0.28, false); sk.position.y = 0.03; hips.add(sk); u.skirts.push(sk); u.tight = true;
    if (top.kind === 'saree') { // the pleats in front and the tuck at the waist
      add(new THREE.TorusGeometry(0.24, 0.022, 6, 18), m, 0, 0.02, 0, hips).scale.set(1, 1, 0.86);
    }
  } else if (bot.mundu) {
    const mu = makeMundu(bot.mundu, L.md); hips.add(mu); u.mundu = mu; u.skirts.push(mu); u.tight = !L.md;
    // the tucked roll at the waist and the front edge where it overlaps
    add(new THREE.TorusGeometry(0.235, 0.028, 6, 18), matT('mundu-' + bot.mundu, munduTex(bot.mundu)), 0, -0.02, 0, hips).scale.set(1, 1, 0.86);
  } else {
    // pants seat and waistband
    add(new THREE.BoxGeometry(F ? 0.42 : 0.42, 0.2, 0.27), bot.pants === 'shorts' ? mat(bot.c) : legMat, 0, -0.06, 0, hips);
    if (bot.pants === 'jeans' || bot.pants === 'formal') { add(new THREE.BoxGeometry(0.44, 0.045, 0.285), mat('#2a1d14'), 0, 0.03, 0, hips); add(new THREE.BoxGeometry(0.06, 0.04, 0.01), mat('#c9a96a'), 0, 0.03, 0.145, hips); }
    if (bot.pants === 'track') add(new THREE.BoxGeometry(0.44, 0.04, 0.285), mat('#ffffff'), 0, 0.03, 0, hips);
  }

  // ----- body and top -----
  const TW = F ? 0.42 : 0.5, TD = age === 2 && !F ? 0.33 : 0.29;
  const long = top.kind === 'kurta';
  let torso;
  if (top.kind === 'churidar') {
    torso = add(new THREE.BoxGeometry(TW, 0.6, 0.27), topMat, 0, 1.27, 0);
    // the kameez falls to the knee and swings with the legs
    const km = makeSkirt(mat(top.c, { side: THREE.DoubleSide }), 0.52, 0.225, 0.31, true, 16); km.position.y = 0.05; km.userData.give = 0.3; hips.add(km); u.skirts.push(km);
    // dupatta: over both shoulders, hanging in front
    const dm = mat(top.dup, { side: THREE.DoubleSide });
    for (const sx of [-1, 1]) { const d = add(new THREE.BoxGeometry(0.11, 0.62, 0.012), dm, sx * 0.15, 1.3, 0.15); d.rotation.set(0.06, 0, sx * -0.08); }
    add(new THREE.BoxGeometry(0.36, 0.05, 0.11), dm, 0, 1.56, 0.1).rotation.x = 0.5;
    add(new THREE.BoxGeometry(0.4, 0.5, 0.012), dm, 0, 1.3, -0.15);
  } else if (top.kind === 'saree') {
    const bm = mat(top.bl);
    torso = add(new THREE.BoxGeometry(TW, 0.3, 0.27), bm, 0, 1.43, 0); // blouse
    add(new THREE.BoxGeometry(TW - 0.02, 0.32, 0.26), matT('saree-' + top.c + top.bd, sareeTex(top.c, top.bd)), 0, 1.13, 0);
    // the pallu: across the chest from the right hip to the left shoulder, then down the back
    const pm = matT('pallu-' + top.c + top.bd, sareeTex(top.c, top.bd));
    const p1 = add(new THREE.BoxGeometry(0.2, 0.74, 0.02), pm, 0.01, 1.3, 0.15); p1.rotation.z = -0.55;
    const p2 = add(new THREE.BoxGeometry(0.24, 0.8, 0.02), pm, -0.13, 1.2, -0.15); p2.rotation.z = 0.08;
    add(new THREE.BoxGeometry(0.14, 0.06, 0.3), pm, -0.17, 1.58, 0);
  } else if (top.kind === 'purdah') {
    torso = add(new THREE.BoxGeometry(TW + 0.02, 0.66, 0.29), topMat, 0, 1.25, 0);
  } else if (top.kind === 'wtop') {
    torso = add(new THREE.BoxGeometry(TW, 0.66, 0.27), topMat, 0, 1.26, 0);
    add(new THREE.TorusGeometry(0.08, 0.014, 5, 12), topMat, 0, 1.585, 0.02).rotation.x = Math.PI / 2;
  } else {
    torso = add(new THREE.BoxGeometry(TW, long ? 0.86 : 0.6, TD), topMat, 0, long ? 1.16 : 1.28, 0);
  }
  if (F) { const b = add(new THREE.SphereGeometry(0.11, 10, 8), top.kind === 'saree' ? mat(top.bl) : topMat, 0, 1.37, 0.075); b.scale.set(1.55, 0.62, 0.42); }
  if (top.kind === 'shirt') {
    // collar, button strip, buttons and a pocket
    for (const sx of [-1, 1]) { const c = add(new THREE.BoxGeometry(0.13, 0.05, 0.1), topMat, sx * 0.07, 1.6, 0.12); c.rotation.set(-0.4, 0, sx * 0.5); }
    add(new THREE.BoxGeometry(0.045, 0.58, 0.012), topMat, 0, 1.28, TD / 2 + 0.003);
    for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.011, 5, 4), mat('#e8e2d0'), 0, 1.52 - i * 0.12, TD / 2 + 0.011);
    add(new THREE.BoxGeometry(0.11, 0.12, 0.012), topMat, -0.13, 1.4, TD / 2 + 0.005);
    // worn out over a mundu: shirt tail
    if (bot.mundu) add(new THREE.BoxGeometry(0.5, 0.06, TD + 0.01), topMat, 0, 0.96, 0);
  } else if (top.kind === 'tee' || top.kind === 'jersey') {
    add(new THREE.TorusGeometry(0.085, 0.018, 5, 12), mat(top.kind === 'jersey' ? '#ffffff' : top.c), 0, 1.585, 0.02).rotation.x = Math.PI / 2;
    if (top.kind === 'jersey') { const n = add(new THREE.PlaneGeometry(0.3, 0.3), matT('jer', jerseyTex(10)), 0, 1.3, -0.148); n.rotation.y = Math.PI; }
  } else if (long) {
    add(new THREE.BoxGeometry(0.035, 0.32, 0.012), mat('#c9b48a'), 0, 1.45, 0.148);
    for (let i = 0; i < 3; i++) add(new THREE.SphereGeometry(0.011, 5, 4), mat('#8a6a3a'), 0, 1.55 - i * 0.09, 0.156);
  }
  // ----- arms: sleeve + forearm + hand -----
  const fullSleeve = top.kind === 'kurta' || top.kind === 'purdah';
  const sleeveLen = fullSleeve ? 0.62 : top.kind === 'churidar' ? 0.45 : top.kind === 'shirt' ? 0.32 : top.kind === 'saree' ? 0.12 : 0.2;
  const sleeveMat = top.kind === 'saree' ? mat(top.bl) : topMat;
  const AX = F ? 0.27 : 0.32;
  for (const sx of [-1, 1]) {
    const arm = new THREE.Group(); arm.position.set(sx * AX, 1.55, 0); g.add(arm);
    add(new THREE.CylinderGeometry(F ? 0.052 : 0.06, F ? 0.048 : 0.055, 0.3, 7), skin, 0, -0.15, 0, arm);
    add(new THREE.CylinderGeometry(F ? 0.068 : 0.078, F ? 0.063 : 0.072, Math.min(sleeveLen, 0.31), 7), sleeveMat, 0, -Math.min(sleeveLen, 0.31) / 2 + 0.02, 0, arm);
    if (top.kind === 'shirt') add(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 7), topMat, 0, -0.3, 0, arm); // folded cuff
    const fore = new THREE.Group(); fore.position.y = -0.3; arm.add(fore);
    add(new THREE.CylinderGeometry(F ? 0.046 : 0.052, F ? 0.04 : 0.045, 0.28, 7), skin, 0, -0.14, 0, fore);
    if (sleeveLen > 0.31) { const fl = Math.min(0.28, sleeveLen - 0.3); add(new THREE.CylinderGeometry(F ? 0.058 : 0.06, 0.056, fl, 7), topMat, 0, -fl / 2, 0, fore); }
    add(new THREE.SphereGeometry(F ? 0.044 : 0.05, 7, 6), skin, 0, -0.31, 0.01, fore);
    if (sx < 0 && L.watch) add(new THREE.BoxGeometry(0.1, 0.035, 0.11), mat('#222', {}), 0, -0.24, 0, fore);
    if (F && L.gold) add(new THREE.TorusGeometry(0.05, 0.009, 5, 12), new THREE.MeshPhongMaterial({ color: '#ffcc33', emissive: '#4a2c00', shininess: 120 }), 0, -0.25, 0, fore).rotation.x = Math.PI / 2; // bangle
    u.arms.push(arm); u.fore.push(fore);
  }
  // ----- head and face -----
  add(new THREE.CylinderGeometry(F ? 0.06 : 0.07, F ? 0.07 : 0.08, 0.1, 8), skin, 0, 1.62, 0);
  const head = add(new THREE.SphereGeometry(0.19, 16, 14), skin, 0, 1.79, 0); head.scale.set(F ? 0.9 : 0.95, 1.08, 1);
  const faceParts = [];
  const fa = (o) => { faceParts.push(o); return o; };
  for (const sx of [-1, 1]) {
    fa(add(new THREE.SphereGeometry(0.024, 8, 6), mat('#f4f1ea'), sx * 0.063, 1.81, 0.162)).scale.set(1.15, 0.8, 0.6);
    fa(add(new THREE.SphereGeometry(0.014, 6, 5), mat('#2b1a10'), sx * 0.063, 1.81, 0.176));
    fa(add(new THREE.BoxGeometry(0.06, F ? 0.009 : 0.015, 0.02), hairM, sx * 0.066, 1.855, 0.172)).rotation.z = sx * (F ? -0.2 : -0.12);
    if (F) fa(add(new THREE.BoxGeometry(0.05, 0.007, 0.012), mat('#120c08'), sx * 0.063, 1.826, 0.18)); // lashes
    add(new THREE.SphereGeometry(0.04, 6, 5), skin, sx * (F ? 0.17 : 0.185), 1.79, 0).scale.set(0.5, 1, 0.8);
    if (F && !(top.kind === 'purdah')) add(new THREE.SphereGeometry(0.016, 6, 5), new THREE.MeshPhongMaterial({ color: '#ffcc33', emissive: '#4a2c00', shininess: 120 }), sx * 0.172, 1.735, 0.01);
  }
  // nose: bridge + tip; lips with their own colour
  fa(add(new THREE.BoxGeometry(0.03, 0.07, 0.03), skin, 0, 1.775, 0.183)).rotation.x = -0.25;
  fa(add(new THREE.SphereGeometry(0.022, 8, 6), skin, 0, 1.745, 0.19)).scale.set(1.25, 0.85, 1);
  fa(add(new THREE.BoxGeometry(0.066, 0.014, 0.012), mat(F ? '#a8484c' : '#7a3a30'), 0, 1.703, 0.172));
  fa(add(new THREE.BoxGeometry(0.056, 0.012, 0.012), mat(F ? '#b85a5c' : '#8a4a3c'), 0, 1.69, 0.168));
  if (age === 3) for (const sx of [-1, 1]) fa(add(new THREE.BoxGeometry(0.05, 0.005, 0.006), mat('#7a5638'), sx * 0.11, 1.74, 0.15)).rotation.z = sx * 0.5; // smile lines
  // the player's own photo as the face
  if (opts.face) {
    const fm = new THREE.Mesh(new THREE.SphereGeometry(0.1935, 20, 16, Math.PI / 2 - 0.95, 1.9, 0.6, 1.45), new THREE.MeshLambertMaterial({ map: opts.face }));
    fm.position.set(0, 1.79, 0); fm.scale.copy(head.scale); g.add(fm); faceParts.forEach(o => o.visible = false); u.faceMesh = fm;
  }
  // hair
  if (top.kind === 'purdah') {
    // thattam: covers the hair, ears and neck, the face stays open
    const sm = mat(top.sc, { side: THREE.DoubleSide });
    const hj = add(new THREE.SphereGeometry(0.215, 16, 12, Math.PI / 2 + 0.78, Math.PI * 2 - 1.56, 0, Math.PI * 0.82), sm, 0, 1.8, -0.005); hj.scale.set(0.95, 1.08, 1.02);
    add(new THREE.SphereGeometry(0.2, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.4), sm, 0, 1.82, -0.005).scale.set(0.97, 1.08, 1.03);
    add(new THREE.ConeGeometry(0.33, 0.3, 14, 1, true), sm, 0, 1.52, 0).scale.set(1, 1, 0.8);
  } else if (F) {
    add(new THREE.SphereGeometry(0.198, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), hairM, 0, 1.815, -0.012).scale.set(0.93, 1.08, 1.02);
    add(new THREE.BoxGeometry(0.008, 0.004, 0.13), skin, 0, 2.0, 0.07); // the parting
    add(new THREE.SphereGeometry(0.2, 12, 10), hairM, 0, 1.75, -0.05).scale.set(0.95, 1.08, 0.82);
    if (L.hair === 0) { // a long plait down the back, with jasmine
      for (let i = 0; i < 8; i++) add(new THREE.SphereGeometry(0.055 - i * 0.004, 7, 5), hairM, 0, 1.6 - i * 0.075, -0.19 - i * 0.004);
      if (age < 3) for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.018, 5, 4), mat('#ffffff'), (i - 2) * 0.04, 1.7 - Math.abs(i - 2) * 0.015, -0.2);
    } else if (L.hair === 1) add(new THREE.SphereGeometry(0.085, 10, 8), hairM, 0, 1.79, -0.21);
    else add(new THREE.BoxGeometry(0.34, 0.46, 0.06), hairM, 0, 1.5, -0.14);
  } else {
    const thin = age === 3; // older men: hair thins at the top
    const cap = add(new THREE.SphereGeometry(0.198, 14, 8, 0, Math.PI * 2, thin ? 0.35 : 0, Math.PI * (L.hair === 1 || thin ? 0.42 : 0.5) - (thin ? 0.35 : 0)), hairM, 0, L.hair === 1 ? 1.82 : 1.815, -0.012); cap.scale.set(0.96, 1.08, 1.02);
    if (L.hair === 0 && !thin) { add(new THREE.SphereGeometry(0.09, 8, 6), hairM, 0.07, 1.95, 0.08).scale.set(1.4, 0.55, 1); }
    if (L.hair === 2 && !thin) for (let i = 0; i < 7; i++) { const s = add(new THREE.ConeGeometry(0.04, 0.09, 4), hairM, (i % 3 - 1) * 0.07, 1.98, 0.08 - Math.floor(i / 3) * 0.08); s.rotation.x = -0.3; }
    if (L.beard) { const b = add(new THREE.SphereGeometry(0.17, 12, 8, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), hairM, 0, 1.79, 0.02); b.scale.set(0.98, 1.12, 1.05); }
    if (L.mu || L.beard) fa(add(new THREE.BoxGeometry(0.13, 0.026, 0.03), hairM, 0, 1.722, 0.18));
  }
  // accessories
  if (L.gl) { for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.075, 0.045, 0.01), mat('#0b0b0b', { transparent: true, opacity: 0.92 }), sx * 0.066, 1.812, 0.19); add(new THREE.BoxGeometry(0.2, 0.012, 0.01), mat('#111'), 0, 1.83, 0.192); }
  else if (age >= 2 && !opts.face) { for (const sx of [-1, 1]) add(new THREE.TorusGeometry(0.03, 0.004, 4, 12), mat('#5a4632'), sx * 0.064, 1.81, 0.19); add(new THREE.BoxGeometry(0.04, 0.006, 0.006), mat('#5a4632'), 0, 1.815, 0.192); } // reading spectacles
  if (L.gold) { const t = add(new THREE.TorusGeometry(F ? 0.1 : 0.12, 0.016, 6, 18), new THREE.MeshPhongMaterial({ color: '#ffcc33', emissive: '#4a2c00', shininess: 120 }), 0, 1.55, 0.05); t.rotation.x = Math.PI / 2 - 0.35; }
  if (L.silver && !F) { const t = add(new THREE.TorusGeometry(0.115, 0.01, 6, 18), new THREE.MeshPhongMaterial({ color: '#dfe3e8', shininess: 120 }), 0, 1.56, 0.04); t.rotation.x = Math.PI / 2 - 0.35; }
  if (L.hel) { const h = add(new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), mat('#c62828'), 0, 1.8, -0.01); h.visible = false; const v = add(new THREE.BoxGeometry(0.3, 0.1, 0.03), mat('#101820', { transparent: true, opacity: .7 }), 0, 1.8, 0.21); v.visible = false; u.extra.helmet = [h, v]; }
  if (L.um) {
    const um = new THREE.Group(); um.position.set(0.3, 1.2, 0.2); g.add(um);
    add(new THREE.CylinderGeometry(0.012, 0.012, 1.0, 5), mat('#2b2b2b'), 0, 0.5, 0, um);
    add(new THREE.TorusGeometry(0.04, 0.01, 4, 8, Math.PI), mat('#3a2616'), 0.04, 0, 0, um).rotation.z = Math.PI;
    const can = add(new THREE.ConeGeometry(0.66, 0.24, 10, 1, true), new THREE.MeshLambertMaterial({ color: '#141414', side: THREE.DoubleSide }), 0, 1.06, 0, um);
    can.castShadow = false; um.visible = false; u.extra.umbrella = um;
  }
  // age: a child is smaller; older people walk a little slower
  const sc = age === 0 ? 0.64 : age === 3 ? 0.97 : 1; g.scale.setScalar(sc); u.scale = sc;
  u.walk = age === 3 ? 0.75 : age === 0 ? 1.1 : 1;
  u.torso = torso; u.head = head; u.look = L;
  u.headParts = g.children.filter(o => o.isMesh && o.position.y >= 1.6);
  g.userData = u;
  return g;
}

// gear: { helmet, umbrella }
export function setGear(ch, gear = {}) {
  const e = ch.userData.extra; if (!e) return;
  e.helmet?.forEach(m => m.visible = !!gear.helmet); ch.userData.helmetOn = !!gear.helmet;
  if (e.umbrella) e.umbrella.visible = !!gear.umbrella;
  ch.userData.umb = !!gear.umbrella;
}

export function animateCharacter(ch, phase, amt, seated, t = performance.now() / 1000) {
  const u = ch.userData; const s = Math.sin(phase) * amt;
  if (seated) {
    const sp = u.straddle ? 0.3 : 0;
    u.legs.forEach((l, i) => l.rotation.set(-1.45 + (u.straddle ? 0.35 : 0), 0, (i ? 1 : -1) * sp)); u.shins.forEach(sh => sh.rotation.x = u.straddle ? 1.6 : 1.35);
    u.hips.position.y = 0.95;
    const st = u.steer || 0;
    if (u.grip === 'bar') { // handlebar: hands out wide, one pushes while the other pulls
      u.arms[0].rotation.set(-1.05 + st * 0.3, 0, -0.06); u.arms[1].rotation.set(-1.05 - st * 0.3, 0, 0.06);
      u.fore.forEach(f => f.rotation.x = -0.2);
    } else if (u.grip === 'wheel') { // steering wheel: both hands on the rim, turning together
      u.arms[0].rotation.set(-1.05 - st * 0.3, 0, 0.12 + st * 0.12); u.arms[1].rotation.set(-1.05 + st * 0.3, 0, -0.12 + st * 0.12);
      u.fore.forEach(f => f.rotation.x = -0.55);
    } else {
      u.arms.forEach(a => a.rotation.set(-0.35, 0, 0)); u.fore.forEach(f => f.rotation.x = -1.1);
      if (u.held) { // sitting at a table with food: the hand rests, then lifts to the mouth for each bite; the other hand rests on the table
        const e = Math.sin(Math.min(1, u.eat || 0) * Math.PI); const idle = Math.sin(t * 1.3) * 0.04;
        u.arms[0].rotation.set(-0.7 - e * 0.5 + idle, 0, 0.1 + e * 0.22); u.fore[0].rotation.x = -0.9 - e * 1.25;
        u.arms[1].rotation.set(-0.55, 0, -0.08); u.fore[1].rotation.x = -0.75;
      }
    }
    for (const m of u.skirts) bendMundu(m, -1.45, 1.35, -1.45, 1.35, t); return;
  }
  u.hips.position.y = 0.95 + Math.abs(Math.cos(phase)) * 0.04 * amt;
  const tight = u.tight; const amp = (tight ? 0.3 : 0.65) * (u.age === 3 ? 0.75 : 1), knee = tight ? 0.45 : 0.9;
  const l0 = s * amp, l1 = -s * amp;
  u.legs[0].rotation.set(l0, 0, 0); u.legs[1].rotation.set(l1, 0, 0);
  // the knee bends when the leg swings back and lifts
  u.shins[0].rotation.x = Math.max(0, Math.sin(phase + 1.2)) * knee * amt;
  u.shins[1].rotation.x = Math.max(0, Math.sin(phase + 1.2 + Math.PI)) * knee * amt;
  u.arms.forEach(a => { a.rotation.y = 0; a.rotation.z = 0; });
  if (u.umb) { u.arms[1].rotation.x = -0.35; u.fore[1].rotation.x = -1.0; u.arms[0].rotation.x = s * 0.6; }
  else { u.arms[0].rotation.x = -s * 0.7; u.arms[1].rotation.x = s * 0.7; u.fore[0].rotation.x = -0.2 - Math.max(0, -s) * 0.4; u.fore[1].rotation.x = -0.2 - Math.max(0, s) * 0.4; }
  if (u.held && !u.umb) { // holding food: right hand in front; while eating it goes up to the mouth
    const e = Math.sin(Math.min(1, u.eat || 0) * Math.PI);
    u.arms[0].rotation.set(-0.55 - e * 0.55, 0, 0.12 + e * 0.2); u.fore[0].rotation.x = -1.0 - e * 1.15;
  }
  for (const m of u.skirts) bendMundu(m, l0, u.shins[0].rotation.x, l1, u.shins[1].rotation.x, t);
}

// ---------- food you hold and eat ----------
const foodMats = {};
const fm = c => foodMats[c] ||= new THREE.MeshLambertMaterial({ color: c });
export function makeFood(model = 'plate') {
  const g = new THREE.Group(); const add = (geo, c, x, y, z) => { const m = new THREE.Mesh(geo, fm(c)); m.position.set(x, y, z); g.add(m); return m; };
  if (model === 'icecream') { add(new THREE.ConeGeometry(0.035, 0.12, 10).rotateX(Math.PI), '#d9a35b', 0, 0, 0); add(new THREE.SphereGeometry(0.04, 10, 8), '#ffd1dc', 0, 0.07, 0); add(new THREE.SphereGeometry(0.034, 10, 8), '#7b3f1d', 0, 0.12, 0); }
  else if (model === 'cup') { add(new THREE.CylinderGeometry(0.04, 0.03, 0.06, 10), '#ffffff', 0, 0, 0); add(new THREE.SphereGeometry(0.04, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#f6e3b4', 0, 0.03, 0); add(new THREE.BoxGeometry(0.008, 0.07, 0.015), '#c49a6c', 0.015, 0.06, 0); }
  else if (model === 'tea') { add(new THREE.CylinderGeometry(0.03, 0.025, 0.08, 10), '#e7d7c0', 0, 0, 0); add(new THREE.CylinderGeometry(0.028, 0.028, 0.012, 10), '#b9773a', 0, 0.032, 0); }
  else if (model === 'juice') { add(new THREE.CylinderGeometry(0.035, 0.028, 0.12, 10), '#ff9f1c', 0, 0.02, 0); add(new THREE.CylinderGeometry(0.004, 0.004, 0.1, 5), '#e63946', 0.012, 0.1, 0); }
  else if (model === 'puff') { const b = add(new THREE.BoxGeometry(0.11, 0.035, 0.08), '#e0a44a', 0, 0, 0); b.rotation.y = 0.3; add(new THREE.BoxGeometry(0.1, 0.01, 0.07), '#f2c879', 0, 0.022, 0).rotation.y = 0.3; }
  else if (model === 'cake') { add(new THREE.BoxGeometry(0.08, 0.06, 0.1), '#f7d6e0', 0, 0, 0); add(new THREE.BoxGeometry(0.082, 0.014, 0.102), '#7b3f1d', 0, 0.035, 0); add(new THREE.SphereGeometry(0.012, 8, 6), '#e63946', 0, 0.05, 0); }
  else if (model === 'bun') { add(new THREE.SphereGeometry(0.05, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#d08c3f', 0, 0, 0); }
  else if (model === 'sweet') { add(new THREE.BoxGeometry(0.12, 0.05, 0.09), '#fff1c1', 0, 0, 0); for (let i = 0; i < 3; i++) add(new THREE.SphereGeometry(0.018, 8, 6), '#f4a259', -0.03 + i * 0.03, 0.03, 0); }
  else if (model === 'chicken') { add(new THREE.SphereGeometry(0.04, 8, 6), '#a0522d', 0, 0.02, 0).scale.set(1, 1.4, 1); add(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 5), '#f5f5f5', 0, -0.04, 0); }
  else if (model === 'biriyani') { add(new THREE.CylinderGeometry(0.09, 0.07, 0.03, 14), '#c0c0c0', 0, 0, 0); add(new THREE.SphereGeometry(0.075, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#f2c14e', 0, 0.01, 0).scale.y = 0.5; }
  else { add(new THREE.CylinderGeometry(0.1, 0.08, 0.02, 14), '#2f8f2f', 0, 0, 0); add(new THREE.SphereGeometry(0.06, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#f6efe0', 0, 0.01, 0).scale.y = 0.5; }
  g.userData.model = model; return g;
}
// put food (or nothing) in the right hand
export function holdFood(ch, model) {
  const u = ch.userData; if (u.held) { u.held.parent?.remove(u.held); u.held = null; }
  if (!model) return null;
  const f = makeFood(model); f.position.set(0, -0.34, 0.06); u.fore[0].add(f); u.held = f; u.eat = 0; return f;
}

// hide the head when the camera sits inside it (driver's view)
export function showHead(ch, on) { (ch.userData.headParts || []).forEach(m => m.visible = on && !(ch.userData.extra?.helmet?.includes(m) && !ch.userData.helmetOn)); }

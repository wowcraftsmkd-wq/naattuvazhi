// Characters and what they wear. Clothes look and move like the real thing:
// a mundu is one wrapped cloth that swings with the legs and can be folded up to the knee,
// pants have two legs that bend at the knee, shirts have a collar and buttons.
import * as THREE from 'three';
import { lam, phong } from './gfx.js';
import { GLTFLoader } from '../vendor/gltf/GLTFLoader.js';
import { clone as skelClone } from '../vendor/gltf/SkeletonUtils.js';
import { mergeGeometries } from '../vendor/gltf/BufferGeometryUtils.js';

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
  { ml: 'സ്കൂൾ യൂണിഫോം', c: '#8fbfe8', kind: 'churidar', dup: '#1f3b73', g: 'w' },
];
// Bottoms: mundu types, pants types, leggings and a long skirt
export const BOTTOMS = [
  { ml: 'വെള്ള മുണ്ട്', mundu: 'white', c: '#f6f5ee', g: 'm' }, { ml: 'കസവ് മുണ്ട്', mundu: 'kasavu', c: '#f7f2e2', g: 'm' },
  { ml: 'കള്ളിമുണ്ട്', mundu: 'lungi', c: '#2a6f97', g: 'm' }, { ml: 'കാവി മുണ്ട്', mundu: 'kaavi', c: '#c9662a', g: 'm' },
  { ml: 'ജീൻസ്', pants: 'jeans', c: '#2b4c7e' }, { ml: 'ഫോർമൽ പാന്റ്', pants: 'formal', c: '#34343e', g: 'm' },
  { ml: 'ട്രാക്ക് പാന്റ്', pants: 'track', c: '#1d1f2e' }, { ml: 'ഷോർട്സ്', pants: 'shorts', c: '#6b705c', g: 'm' },
  { ml: 'ലെഗ്ഗിൻസ് (കറുപ്പ്)', pants: 'leggings', c: '#1a1a1d', g: 'w' }, { ml: 'ലെഗ്ഗിൻസ് (വെള്ള)', pants: 'leggings', c: '#ecebe4', g: 'w' },
  { ml: 'നീളൻ പാവാട', skirt: 'pavada', c: '#6a2c91', g: 'w' },
  { ml: 'നേവി പാന്റ്', pants: 'formal', c: '#1f2a4d', g: 'm' },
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
// cotton: a fine uneven grain and soft vertical folds where the cloth hangs (no hard stripes, which read as ribbing)
function weave(g, w, h, base, a = 0.05) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const R = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  for (let i = 0; i < w * h / 6; i++) { g.fillStyle = R() < 0.5 ? `rgba(0,0,0,${a * 0.5})` : `rgba(255,255,255,${a * 0.6})`; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1); }
  for (let i = 0; i < 9; i++) { const x = R() * w, fw = 6 + R() * 14; const gr = g.createLinearGradient(x - fw, 0, x + fw, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, `rgba(0,0,0,${a * 1.6})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - fw, h * 0.15 * R(), fw * 2, h); }
}
function munduTex(kind) {
  return canvasTex('mundu2-' + kind, 256, 256, (g, w, h) => {
    if (kind === 'lungi') {
      g.fillStyle = '#1f5f86'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(20,120,70,.55)' : 'rgba(255,255,255,.35)'; g.fillRect(i * 16, 0, 5, h); g.fillRect(0, i * 16, w, 5); }
      g.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 8; i++) { g.fillRect(i * 16 + 9, 0, 2, h); g.fillRect(0, i * 16 + 9, w, 2); }
    } else {
      weave(g, w, h, kind === 'kaavi' ? '#c9662a' : '#f7f5ec', kind === 'kaavi' ? 0.09 : 0.05);
      // the soft vertical folds of a hanging cloth, deeper towards the hem
      for (let i = 0; i < 11; i++) { const x = (i + 0.5) / 11 * w + Math.sin(i * 7.1) * 6, fw = 7 + (i % 3) * 4; const gr = g.createLinearGradient(x - fw, 0, x + fw, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.45, 'rgba(70,60,40,0.13)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - fw, h * 0.15, fw * 2, h * 0.85); }
      // the kara (border) runs along the hem and down the front edge where the cloth overlaps;
      // a soft shadow beside the front edge shows the overlap
      const sh = g.createLinearGradient(0, 0, 22, 0); sh.addColorStop(0, 'rgba(0,0,0,.16)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(8, 0, 22, h);
      if (kind === 'kasavu') { g.fillStyle = '#c9971f'; g.fillRect(0, h - 26, w, 16); g.fillRect(2, 0, 7, h); g.fillStyle = '#f0cd5c'; g.fillRect(0, h - 23, w, 4); g.fillRect(4, 0, 2, h); g.fillStyle = '#9c7214'; g.fillRect(0, h - 8, w, 3); }
      else if (kind === 'white') { g.fillStyle = '#b9b39a'; g.fillRect(0, h - 12, w, 3); g.fillRect(0, h - 6, w, 1); g.fillRect(3, 0, 2, h); }
      else { g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(3, 0, 2, h); g.fillStyle = 'rgba(255,220,160,.5)'; g.fillRect(0, h - 10, w, 3); }
    }
  }, kind === 'lungi' ? 3 : 1, 1);
}
function checkTex(p) { return canvasTex('chk-' + p[0], 64, 64, (g, w, h) => { g.fillStyle = p[0]; g.fillRect(0, 0, w, h); g.fillStyle = p[1] + 'aa'; g.fillRect(0, 20, w, 8); g.fillRect(20, 0, 8, h); g.fillStyle = p[2] + '88'; g.fillRect(0, 50, w, 4); g.fillRect(50, 0, 4, h); }, 2, 2); }
function denimTex() { return canvasTex('denim', 64, 64, (g, w, h) => { g.fillStyle = '#2b4c7e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.08)'; g.fillRect(Math.random() * w, Math.random() * h, 3, 1); } }, 2, 3); }
function jerseyTex(num) { return canvasTex('jer' + num, 128, 128, (g, w, h) => { g.fillStyle = '#1f5fbf'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(w * 0.25 - 4, 0, 8, h); g.fillRect(w * 0.75 - 4, 0, 8, h); g.font = '900 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num), w / 2, h / 2 + 6); }); }

const M = {}; const mat = (c, o = {}) => { const k = c + JSON.stringify(o); return M[k] || (M[k] = lam({ color: c, ...o })); };
const matT = (key, map, o = {}) => M[key] || (M[key] = lam({ map, side: THREE.DoubleSide, ...o }));

function dupTex(c) {
  return canvasTex('dup-' + c, 256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = c;
    const P = (u, v) => [u * w, (1 - v) * h];
    for (const sh of [0, 1]) { // the U across the front, from shoulder to shoulder (u=0 is the front, so it wraps the seam)
      g.beginPath();
      for (let i = 0; i <= 20; i++) { const u = -0.17 + 0.34 * i / 20, v = 0.74 + 0.26 * Math.pow(Math.abs(u) / 0.17, 1.6); g.lineTo(...P(u + sh, Math.min(1, v))); }
      for (let i = 20; i >= 0; i--) { const u = -0.11 + 0.22 * i / 20, v = 0.84 + 0.16 * Math.pow(Math.abs(u) / 0.11, 1.6); g.lineTo(...P(u + sh, Math.min(1, v))); }
      g.closePath(); g.fill();
    }
    g.fillRect(...P(0.11, 1), 0.3 * w, 0.08 * h); g.fillRect(...P(0.59, 1), 0.3 * w, 0.08 * h); // over the shoulders
    g.fillRect(...P(0.36, 1), 0.1 * w, h); g.fillRect(...P(0.54, 1), 0.1 * w, h); // the ends down the back
    g.fillStyle = 'rgba(255,255,255,0.25)'; for (const u of [0.36, 0.45, 0.54, 0.63]) g.fillRect(u * w, 0.92 * h, 0.01 * w, 0.08 * h); // a little fringe
  });
}
function palluTex(c, bd, end) {
  return canvasTex('pallu2-' + c + bd + (end ? 'e' : ''), 256, 256, (g, w, h) => {
    if (end) { weave(g, w, h, c, 0.05); g.fillStyle = bd; g.fillRect(0, h - 40, w, 26); g.fillRect(0, 0, 14, h); g.fillRect(w - 14, 0, 14, h); return; }
    g.clearRect(0, 0, w, h);
    const band = (pts) => { g.beginPath(); pts.forEach(([u, v], i) => i ? g.lineTo(u * w, (1 - v) * h) : g.moveTo(u * w, (1 - v) * h)); g.closePath(); g.fill(); };
    const pat = g.createLinearGradient(0, 0, w, 0); pat.addColorStop(0, c); pat.addColorStop(1, c);
    for (const sh of [0, 1, -1]) {
      g.fillStyle = c;
      band([[-0.2 + sh, 0.0], [-0.04 + sh, 0.0], [0.3 + sh, 0.9], [0.15 + sh, 0.9]]); // across the front, right hip to left shoulder
      band([[0.15 + sh, 0.86], [0.48 + sh, 0.86], [0.48 + sh, 1.0], [0.15 + sh, 1.0]]); // over the shoulder
      band([[0.33 + sh, 0.0], [0.48 + sh, 0.0], [0.48 + sh, 1.0], [0.33 + sh, 1.0]]); // down the back
      g.fillStyle = bd; // the border along the lower edge of the band, as on a real pallu
      band([[-0.04 + sh, 0.0], [0.0 + sh, 0.0], [0.33 + sh, 0.88], [0.3 + sh, 0.9]]);
      band([[0.45 + sh, 0.0], [0.48 + sh, 0.0], [0.48 + sh, 0.9], [0.45 + sh, 0.9]]);
    }
  });
}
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
  // a real mundu is fuller over the seat and hips, falls in a little towards the knees and opens out at the hem
  const prof = t => 1 + 0.1 * Math.sin(Math.min(1, t / 0.35) * Math.PI) * (t < 0.35 ? 1 : 0) - 0.05 * Math.sin(Math.max(0, Math.min(1, (t - 0.3) / 0.5)) * Math.PI) + (folded ? 0 : 0.03 * Math.max(0, (t - 0.85) / 0.15));
  for (let i = 0; i < pos.count; i++) { const t = -base[i * 3 + 1] / len, k = prof(t); base[i * 3] *= k; base[i * 3 + 2] *= 0.86 * k; pos.setX(i, base[i * 3]); pos.setZ(i, base[i * 3 + 2]); }
  const mesh = new THREE.Mesh(geo, m);
  mesh.castShadow = true; mesh.userData = { base, len, folded, top, bot };
  return mesh;
}
function makeMundu(kind, folded) { return makeSkirt(matT('mundu2-' + kind, munduTex(kind), { side: THREE.DoubleSide }), folded ? 0.46 : 0.8, 0.215, folded ? 0.235 : 0.255, folded, 26); }
// Where a leg is (z) at a height y below the hip: thigh to the knee, shin to the foot.
const TH = 0.46, SH = 0.46;
function legZ(a, b, y) {
  const ky = -Math.cos(a) * TH, kz = -Math.sin(a) * TH;
  const fy = ky - Math.cos(a + b) * SH, fz = kz - Math.sin(a + b) * SH;
  if (y >= ky) return ky < -1e-3 ? kz * (y / ky) : kz;
  if (y >= fy) return kz + (fz - kz) * ((y - ky) / (fy - ky || -1e-3));
  return fz;
}
// The cloth wraps both legs at every height. For each ring of the cloth we look at where the thighs and
// shins really are at that height (with their thickness), so the cloth is always outside them: in front of
// the front leg, behind the back leg, over the lap when seated, and wide enough when the legs are apart on a bike.
// Only the very front edge below the knee is held in, where a mundu's two edges overlap, so a long stride
// opens it a little at the shin as a real one does. The thigh never shows, from any side.
const LR = 0.115; // leg radius + cloth gap
function legSpan(a, b, sp, sx, y, out) {
  const kx = sx * 0.11 + sx * Math.sin(sp) * TH, ky = -Math.cos(a) * TH * Math.cos(sp), kz = -Math.sin(a) * TH;
  const fx = kx, fy = ky - Math.cos(a + b) * SH, fz = kz - Math.sin(a + b) * SH;
  const seg = (x0, y0, z0, x1, y1, z1) => {
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, py = y0 + (y1 - y0) * t; const dy = Math.abs(py - y); if (dy > LR) continue;
      const w = Math.sqrt(LR * LR - dy * dy), pz = z0 + (z1 - z0) * t, px = x0 + (x1 - x0) * t;
      out.zmax = Math.max(out.zmax, pz + w); out.zmin = Math.min(out.zmin, pz - w); out.xmax = Math.max(out.xmax, Math.abs(px) + w);
    }
  };
  seg(sx * 0.11, 0.06, 0, kx, ky, kz); seg(kx, ky, kz, fx, fy, fz);
}
function bendMundu(m, a0, b0, a1, b1, t, sp = 0, seated = false) {
  const { base, len, top, bot } = m.userData; const pos = m.geometry.attributes.position;
  const give = m.userData.give ?? 1, cap = m.userData.cap ?? 1.32;
  const rows = new Map();
  for (let i = 0; i < pos.count; i++) {
    const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
    const f = Math.min(1, Math.max(0, -y / len));
    const r0 = top + (bot - top) * f, rz = r0 * 0.86;
    let R = rows.get(y);
    if (!R) {
      const o = { zmax: -1e9, zmin: 1e9, xmax: 0 }; legSpan(a0, b0, sp, -1, y, o); legSpan(a1, b1, sp, 1, y, o);
      const front = Math.max(rz, (o.zmax + 0.02) * give + rz * (1 - give)), back = Math.max(rz, (-o.zmin + 0.02) * give + rz * (1 - give));
      const capF = seated ? 1e9 : rz * cap + Math.max(0, 0.62 - f) * 3; // the thigh always covered; at most the shin shows at the front edge
      R = { front: Math.min(front, capF, rz * 3.2), back: Math.min(back, rz * 2.2), xs: Math.min(1.7, Math.max(1, (o.xmax + 0.02) / r0 * give + (1 - give))) };
      rows.set(y, R);
    }
    const k = z / rz, sn = x / r0; // -1 back .. 1 front; -1 right .. 1 left
    // when the legs reach far forward (seated) the front of the cloth goes squarer, so it covers the knees at the sides too
    const pf = 1 - 0.5 * Math.min(1, Math.max(0, (R.front / rz - 1.2) / 1.2));
    const kk = k >= 0 ? Math.pow(k, pf) : k, ss = k >= 0 ? Math.sign(sn) * Math.pow(Math.abs(sn), pf) : sn;
    const flutter = Math.sin(t * 5 + x * 9 + y * 6) * 0.004 * f * f;
    const lift = seated && k > 0 ? Math.max(0, 1 - f / 0.2) * 0.1 * Math.pow(k, 0.5) : 0; // over the lap: the cloth lies on the thighs
    pos.setXYZ(i, ss * r0 * R.xs + flutter, y + lift, (k >= 0 ? kk * R.front : k * R.back) + flutter);
  }
  pos.needsUpdate = true; m.geometry.computeVertexNormals();
}

export function makeCharacter(look0, opts = {}) {
  if (rigReady() && !opts.face && !opts.old) return makeQCharacter(look0);
  const L = normLook(look0);
  const F = L.sx === 1, age = L.age;
  const g = new THREE.Group();
  const skin = mat(SKIN[L.sk], { emissive: new THREE.Color(SKIN[L.sk]).multiplyScalar(0.1).getStyle() });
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
    add(new THREE.SphereGeometry(0.086 * slim, 10, 8), shinMat, 0, 0, 0, shin);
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
    if (F && L.silver) add(new THREE.TorusGeometry(0.075, 0.01, 5, 12), phong({ color: '#dfe3e8', shininess: 120 }), 0, -0.4, 0, shin).rotation.x = Math.PI / 2; // anklet
    u.legs.push(leg); u.shins.push(shin);
  }
  // ----- the cloth below the waist -----
  if (longCloth) {
    const m = top.kind === 'saree' ? matT('saree-' + top.c + top.bd, sareeTex(top.c, top.bd)) : top.kind === 'purdah' ? mat(top.c, { side: THREE.DoubleSide }) : matT('skirt-' + bot.c, sareeTex(bot.c, '#f2c14e'));
    const sk = makeSkirt(m, 0.92, top.kind === 'purdah' ? 0.22 : 0.198, top.kind === 'purdah' ? 0.31 : 0.27, false, 26); sk.position.y = 0.05; sk.userData.cap = 1.75; hips.add(sk); u.skirts.push(sk); u.tight = true;
  } else if (bot.mundu) {
    const mu = makeMundu(bot.mundu, L.md); hips.add(mu); u.mundu = mu; u.skirts.push(mu); u.tight = !L.md;
    // the tucked roll at the waist and the front edge where it overlaps
    const mm = matT('mundu2-' + bot.mundu, munduTex(bot.mundu));
    add(new THREE.TorusGeometry(0.212, 0.024, 6, 22), mm, 0, -0.005, 0, hips).scale.set(1, 1, 0.86);
  } else {
    // pants seat and waistband
    { const seat = add(new THREE.SphereGeometry(0.16, 16, 10, 0, Math.PI * 2, Math.PI * 0.25, Math.PI * 0.5), bot.pants === 'shorts' ? mat(bot.c) : legMat, 0, -0.04, 0, hips); seat.scale.set(1.38, 0.95, 0.82); }
    add(new THREE.CylinderGeometry(0.15 * 1.0, 0.16, 0.1, 18, 1, true), bot.pants === 'shorts' ? mat(bot.c) : legMat, 0, 0.0, 0, hips).scale.set(1.4, 1, 0.82);
    if (bot.pants === 'jeans' || bot.pants === 'formal') { add(new THREE.CylinderGeometry(0.152, 0.152, 0.035, 18, 1, true), mat('#2a1d14', { side: THREE.DoubleSide }), 0, 0.04, 0, hips).scale.set(1.41, 1, 0.83); add(new THREE.BoxGeometry(0.05, 0.035, 0.01), mat('#c9a96a'), 0, 0.04, 0.128, hips); }
    if (bot.pants === 'track') add(new THREE.CylinderGeometry(0.152, 0.152, 0.035, 18, 1, true), mat('#ffffff', { side: THREE.DoubleSide }), 0, 0.04, 0, hips).scale.set(1.41, 1, 0.83);
  }

  // ----- body and top -----
  // The body is turned on a lathe from a real side profile (waist, belly, chest, shoulders), then
  // flattened front to back, so it reads as a person and not a box. Every top is the same shape
  // made a little bigger, so cloth sits on the body and falls past the waist where it should.
  const XS = F ? 1.32 : 1.4, ZS = F ? 0.8 : 0.8;
  const belly = age === 2 && !F ? 0.02 : 0;
  const prof = F
    ? [[0.128, 0.9], [0.134, 0.98], [0.118, 1.08], [0.13, 1.2], [0.152, 1.33], [0.15, 1.43], [0.132, 1.51], [0.1, 1.565], [0.058, 1.6]]
    : [[0.148, 0.9], [0.15, 0.98], [0.148 + belly, 1.08], [0.156 + belly * 0.6, 1.2], [0.17, 1.33], [0.174, 1.43], [0.158, 1.51], [0.11, 1.565], [0.064, 1.6]];
  const rAt = y => { if (y <= prof[0][1]) return prof[0][0]; for (let i = 1; i < prof.length; i++) if (y <= prof[i][1]) { const [r0, y0] = prof[i - 1], [r1, y1] = prof[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return prof[prof.length - 1][0]; };
  // a lathe shell: from y0 up to y1, `off` outside the skin, flaring by `flare` towards the hem
  const shell = (y0, y1, off, flare = 0, hemR) => {
    const pts = []; const n = 14;
    for (let i = 0; i <= n; i++) { const y = y0 + (y1 - y0) * i / n; const f = Math.max(0, 1 - (y - y0) / Math.max(0.001, Math.min(0.35, y1 - y0))); let r = rAt(y) + off + flare * f * f; if (hemR && y < prof[0][1]) r = hemR + (rAt(prof[0][1]) + off - hemR) * (y - y0) / (prof[0][1] - y0); pts.push(new THREE.Vector2(r, y)); }
    const geo = new THREE.LatheGeometry(pts, 22); geo.scale(XS, 1, ZS); return geo;
  };
  const frontZ = (y, off) => (rAt(y) + off) * ZS;
  const shellMesh = (geo, m) => { const o = new THREE.Mesh(geo, m); o.castShadow = true; g.add(o); return o; };
  const dbl = m => { m.side = THREE.DoubleSide; return m; };
  const long = top.kind === 'kurta';
  const overMundu = !!bot.mundu || !!bot.skirt;
  let torso;
  if (top.kind === 'saree') {
    torso = shellMesh(shell(0.98, 1.6, 0), skin); // the midriff shows between blouse and saree
    shellMesh(shell(1.27, 1.59, 0.008), mat(top.bl));
    const sm = matT('saree-' + top.c + top.bd, sareeTex(top.c, top.bd));
    shellMesh(shell(0.88, 1.17, 0.012, 0.03), sm);
    // the pallu: across the chest from the right hip to the left shoulder, then down the back.
    // It is painted on a thin shell that follows the body, so it lies on the cloth instead of floating.
    shellMesh(shell(0.94, 1.6, 0.028), lam({ map: palluTex(top.c, top.bd), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
    const tail = add(new THREE.PlaneGeometry(0.2, 0.42), lam({ map: palluTex(top.c, top.bd, true), side: THREE.DoubleSide }), 0.075, 0.78, -frontZ(0.95, 0.035)); tail.rotation.x = 0.06; // the end hangs at the back
  } else {
    // where the top ends: a kurta to the knee, a shirt or tee worn out over a mundu just below the waist
    const hem = long ? 0.62 : top.kind === 'churidar' ? 0.93 : top.kind === 'purdah' ? 0.9 : overMundu ? 0.82 : top.kind === 'wtop' ? 0.9 : 0.92;
    const flare = long ? 0.05 : top.kind === 'purdah' ? 0.02 : overMundu ? 0.034 : 0.014; // a shirt worn out over the mundu hangs a little loose at the hem, so the two never merge into one tube
    const tm = top.pat ? matT('top' + L.top, checkTex(top.pat)) : top.kind === 'jersey' ? matT('jer', jerseyTex(10)) : mat(top.c);
    torso = shellMesh(shell(hem, 1.6, 0.014, flare, long ? 0.2 : null), dbl(tm.clone ? tm : tm));
    // inside the hem, a slightly darker lining so the open bottom never shows the sky
    shellMesh(shell(hem + 0.004, hem + 0.06, 0.008), mat(new THREE.Color(top.c).multiplyScalar(0.55).getStyle(), { side: THREE.BackSide }));
  }
  if (F) for (const sx of [-1, 1]) { const b = add(new THREE.SphereGeometry(0.068, 14, 10), top.kind === 'saree' ? mat(top.bl) : topMat, sx * 0.058, 1.375, frontZ(1.375, 0.014) - 0.045); b.scale.set(1.08, 0.85, 0.55); }
  if (top.kind === 'churidar') {
    // the kameez falls to the knee and swings with the legs
    const km = makeSkirt(mat(top.c, { side: THREE.DoubleSide }), 0.52, 0.225, 0.31, true, 16); km.position.y = 0.05; km.userData.give = 0.3; hips.add(km); u.skirts.push(km);
    // dupatta: over both shoulders, hanging in front
    // painted on a thin shell that follows the body: a soft U across the chest, over both shoulders, the two ends down the back
    shellMesh(shell(0.96, 1.6, 0.03), lam({ map: dupTex(top.dup), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
  }
  if (top.kind === 'shirt') {
    // a real shirt: collar band and spread collar points, a button strip with buttons, a chest pocket, a back yoke seam
    const fz = y => frontZ(y, 0.02);
    add(new THREE.TorusGeometry(0.078, 0.017, 6, 18, Math.PI * 1.55), topMat, 0, 1.585, -0.005).rotation.set(Math.PI / 2 - 0.15, 0, Math.PI / 2 + Math.PI * 0.225);
    for (const sx of [-1, 1]) { const c = add(new THREE.BoxGeometry(0.085, 0.07, 0.008), topMat, sx * 0.045, 1.555, fz(1.555) + 0.004); c.rotation.set(-0.35, sx * -0.35, sx * 0.65); }
    add(new THREE.BoxGeometry(0.036, 1.52 - (overMundu ? 0.84 : 0.95), 0.006), mat(new THREE.Color(top.c).multiplyScalar(0.9).getStyle()), 0, (1.52 + (overMundu ? 0.84 : 0.95)) / 2, frontZ(1.2, 0.02)).rotation.x = -0.02;
    const btn = mat(top.c === '#25252a' ? '#8a8a8a' : '#e8e2d0');
    for (let i = 0; i < 6; i++) { const y = 1.5 - i * 0.11; if (y < (overMundu ? 0.88 : 0.98)) break; add(new THREE.CylinderGeometry(0.009, 0.009, 0.006, 8), btn, 0, y, fz(y) + 0.006).rotation.x = Math.PI / 2; }
    const pk = add(new THREE.BoxGeometry(0.1, 0.11, 0.006), topMat, -0.1, 1.36, fz(1.36) - 0.004); pk.rotation.y = -0.18;
    add(new THREE.BoxGeometry(0.1, 0.012, 0.007), mat(new THREE.Color(top.c).multiplyScalar(0.8).getStyle()), -0.1, 1.41, fz(1.41)).rotation.y = -0.18;
    add(new THREE.BoxGeometry(0.24, 0.006, 0.006), mat(new THREE.Color(top.c).multiplyScalar(0.85).getStyle()), 0, 1.47, -frontZ(1.47, 0.02));
  } else if (top.kind === 'tee' || top.kind === 'jersey' || top.kind === 'wtop') {
    add(new THREE.TorusGeometry(0.078, 0.014, 6, 16), mat(top.kind === 'jersey' ? '#ffffff' : new THREE.Color(top.c).multiplyScalar(0.85).getStyle()), 0, 1.585, 0.0).rotation.x = Math.PI / 2 - 0.2;
  } else if (long) {
    add(new THREE.CylinderGeometry(0.075, 0.08, 0.05, 16, 1, true), mat(top.c, { side: THREE.DoubleSide }), 0, 1.6, 0); // band collar
    add(new THREE.BoxGeometry(0.032, 0.3, 0.006), mat('#c9b48a'), 0, 1.44, frontZ(1.44, 0.02));
    for (let i = 0; i < 3; i++) add(new THREE.CylinderGeometry(0.009, 0.009, 0.006, 8), mat('#8a6a3a'), 0, 1.54 - i * 0.08, frontZ(1.54 - i * 0.08, 0.026)).rotation.x = Math.PI / 2;
  }
  // ----- arms: shoulder + sleeve + upper arm + forearm + hand -----
  const fullSleeve = top.kind === 'kurta' || top.kind === 'purdah';
  const sleeveLen = fullSleeve ? 0.62 : top.kind === 'churidar' ? 0.42 : top.kind === 'shirt' ? 0.26 : top.kind === 'saree' ? 0.1 : top.kind === 'wtop' ? 0.12 : 0.2;
  const sleeveMat = top.kind === 'saree' ? mat(top.bl) : topMat;
  const AX = F ? 0.214 : 0.252, AY = 1.495; // the arms hang outside the shoulders, so a person never reads as a pillar
  const ua = F ? 0.05 : 0.058, fa0 = F ? 0.043 : 0.05;
  for (const sx of [-1, 1]) {
    const arm = new THREE.Group(); arm.position.set(sx * AX, AY, 0); g.add(arm);
    add(new THREE.SphereGeometry(F ? 0.058 : 0.066, 12, 10), sleeveMat, 0, -0.01, 0, arm).scale.set(1, 0.85, 0.95); // the shoulder, under the cloth
    add(new THREE.CylinderGeometry(ua, ua * 0.86, 0.3, 10), skin, 0, -0.15, 0, arm);
    const sl = Math.min(sleeveLen, 0.3);
    add(new THREE.CylinderGeometry(ua + 0.016, ua + 0.022, sl, 12, 1, true), dbl(sleeveMat.clone()), 0, -sl / 2 + 0.01, 0, arm);
    if (top.kind === 'shirt') add(new THREE.TorusGeometry(ua + 0.02, 0.007, 5, 14), topMat, 0, -sl + 0.012, 0, arm).rotation.x = Math.PI / 2; // turned-back sleeve hem
    const fore = new THREE.Group(); fore.position.y = -0.3; arm.add(fore);
    add(new THREE.SphereGeometry(ua * 0.88, 8, 6), skin, 0, 0, 0, fore); // elbow
    add(new THREE.CylinderGeometry(fa0, fa0 * 0.78, 0.26, 10), skin, 0, -0.13, 0, fore);
    if (sleeveLen > 0.3) { const fl = Math.min(0.27, sleeveLen - 0.3); add(new THREE.CylinderGeometry(fa0 + 0.014, fa0 + 0.012, fl, 10, 1, true), dbl(topMat.clone()), 0, -fl / 2, 0, fore); }
    // hand: palm and fingers in one rounded piece, and a thumb
    const hand = new THREE.Group(); hand.position.set(0, -0.28, 0.005); fore.add(hand);
    add(new THREE.CapsuleGeometry(F ? 0.026 : 0.03, F ? 0.05 : 0.058, 4, 8), skin, 0, -0.035, 0, hand).scale.set(1.25, 1, 0.62);
    const th = add(new THREE.CapsuleGeometry(0.011, 0.03, 3, 6), skin, -sx * 0.024 * 0 + (sx < 0 ? 0.03 : -0.03), -0.02, 0.016, hand); th.rotation.set(0.3, 0, sx < 0 ? -0.5 : 0.5);
    if (sx < 0 && L.watch) { add(new THREE.CylinderGeometry(fa0 * 0.8 + 0.008, fa0 * 0.8 + 0.008, 0.025, 12), mat('#2a2a2a'), 0, -0.235, 0, fore); add(new THREE.CylinderGeometry(0.019, 0.019, 0.01, 12), phong({ color: '#c9ced6', shininess: 120 }), 0, -0.235, fa0 * 0.8 + 0.012, fore).rotation.x = Math.PI / 2; }
    if (F && L.gold) add(new THREE.TorusGeometry(fa0 * 0.82 + 0.008, 0.007, 5, 14), phong({ color: '#ffcc33', emissive: '#4a2c00', shininess: 120 }), 0, -0.24, 0, fore).rotation.x = Math.PI / 2; // bangle
    u.arms.push(arm); u.fore.push(fore);
  }
  // ----- head and face -----
  add(new THREE.CylinderGeometry(F ? 0.05 : 0.058, F ? 0.058 : 0.068, 0.14, 12), skin, 0, 1.585, -0.005); // neck
  const headFrom = g.children.length;
  const head = add(new THREE.SphereGeometry(0.19, 16, 14), skin, 0, 1.79, 0); head.scale.set(F ? 0.9 : 0.95, 1.08, 1);
  const faceParts = [];
  const fa = (o) => { faceParts.push(o); return o; };
  for (const sx of [-1, 1]) {
    fa(add(new THREE.SphereGeometry(0.024, 8, 6), mat('#f4f1ea'), sx * 0.063, 1.81, 0.162)).scale.set(1.15, 0.8, 0.6);
    fa(add(new THREE.SphereGeometry(0.014, 6, 5), mat('#2b1a10'), sx * 0.063, 1.81, 0.176));
    fa(add(new THREE.BoxGeometry(0.06, F ? 0.009 : 0.015, 0.02), hairM, sx * 0.066, 1.855, 0.172)).rotation.z = sx * (F ? -0.2 : -0.12);
    if (F) fa(add(new THREE.BoxGeometry(0.05, 0.007, 0.012), mat('#120c08'), sx * 0.063, 1.826, 0.18)); // lashes
    add(new THREE.SphereGeometry(0.04, 6, 5), skin, sx * (F ? 0.17 : 0.185), 1.79, 0).scale.set(0.5, 1, 0.8);
    if (F && !(top.kind === 'purdah')) add(new THREE.SphereGeometry(0.016, 6, 5), phong({ color: '#ffcc33', emissive: '#4a2c00', shininess: 120 }), sx * 0.172, 1.735, 0.01);
  }
  // nose: bridge + tip; lips with their own colour
  fa(add(new THREE.BoxGeometry(0.03, 0.07, 0.03), skin, 0, 1.775, 0.183)).rotation.x = -0.25;
  fa(add(new THREE.SphereGeometry(0.022, 8, 6), skin, 0, 1.745, 0.19)).scale.set(1.25, 0.85, 1);
  fa(add(new THREE.BoxGeometry(0.066, 0.014, 0.012), mat(F ? '#a8484c' : '#7a3a30'), 0, 1.703, 0.172));
  fa(add(new THREE.BoxGeometry(0.056, 0.012, 0.012), mat(F ? '#b85a5c' : '#8a4a3c'), 0, 1.69, 0.168));
  if (age === 3) for (const sx of [-1, 1]) fa(add(new THREE.BoxGeometry(0.05, 0.005, 0.006), mat('#7a5638'), sx * 0.11, 1.74, 0.15)).rotation.z = sx * 0.5; // smile lines
  // the player's own photo as the face
  if (opts.face) {
    const fm = new THREE.Mesh(new THREE.SphereGeometry(0.1935, 20, 16, Math.PI / 2 - 0.95, 1.9, 0.6, 1.45), lam({ map: opts.face }));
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
    const fc = add(new THREE.SphereGeometry(0.198, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hairM, 0, 1.815, -0.02); fc.scale.set(0.95, 1.08, 1.03); fc.rotation.x = -0.32; // hairline tilted up at the forehead, so the eyes and brows show
    add(new THREE.BoxGeometry(0.008, 0.004, 0.13), skin, 0, 2.0, 0.07); // the parting
    add(new THREE.SphereGeometry(0.2, 12, 10), hairM, 0, 1.75, -0.05).scale.set(0.95, 1.08, 0.82);
    if (L.hair === 0) { // a long plait down the back, with jasmine
      for (let i = 0; i < 8; i++) add(new THREE.SphereGeometry(0.055 - i * 0.004, 7, 5), hairM, 0, 1.6 - i * 0.075, -0.19 - i * 0.004);
      if (age < 3) for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.018, 5, 4), mat('#ffffff'), (i - 2) * 0.04, 1.7 - Math.abs(i - 2) * 0.015, -0.2);
    } else if (L.hair === 1) add(new THREE.SphereGeometry(0.085, 10, 8), hairM, 0, 1.79, -0.21);
    else add(new THREE.BoxGeometry(0.34, 0.46, 0.06), hairM, 0, 1.5, -0.14);
  } else {
    const thin = age === 3; // older men: hair thins at the top
    const cap = add(new THREE.SphereGeometry(0.198, 14, 8, 0, Math.PI * 2, thin ? 0.35 : 0, Math.PI * (L.hair === 1 || thin ? 0.42 : 0.5) - (thin ? 0.35 : 0)), hairM, 0, L.hair === 1 ? 1.82 : 1.815, -0.02); cap.scale.set(0.97, 1.08, 1.03); cap.rotation.x = thin ? -0.1 : -0.3; // the hairline sits above the brows
    if (L.hair === 0 && !thin) { add(new THREE.SphereGeometry(0.09, 8, 6), hairM, 0.07, 1.95, 0.08).scale.set(1.4, 0.55, 1); }
    if (L.hair === 2 && !thin) for (let i = 0; i < 7; i++) { const s = add(new THREE.ConeGeometry(0.04, 0.09, 4), hairM, (i % 3 - 1) * 0.07, 1.98, 0.08 - Math.floor(i / 3) * 0.08); s.rotation.x = -0.3; }
    if (L.beard) { const b = add(new THREE.SphereGeometry(0.17, 12, 8, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), hairM, 0, 1.79, 0.02); b.scale.set(0.98, 1.12, 1.05); }
    if (L.mu || L.beard) fa(add(new THREE.BoxGeometry(0.13, 0.026, 0.03), hairM, 0, 1.722, 0.18));
  }
  // accessories
  if (L.gl) { for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.075, 0.045, 0.01), mat('#0b0b0b', { transparent: true, opacity: 0.92 }), sx * 0.066, 1.812, 0.19); add(new THREE.BoxGeometry(0.2, 0.012, 0.01), mat('#111'), 0, 1.83, 0.192); }
  else if (age >= 2 && !opts.face) { for (const sx of [-1, 1]) add(new THREE.TorusGeometry(0.03, 0.004, 4, 12), mat('#5a4632'), sx * 0.064, 1.81, 0.19); add(new THREE.BoxGeometry(0.04, 0.006, 0.006), mat('#5a4632'), 0, 1.815, 0.192); } // reading spectacles
  if (L.gold) { const t = add(new THREE.TorusGeometry(F ? 0.1 : 0.12, 0.016, 6, 18), phong({ color: '#ffcc33', emissive: '#4a2c00', shininess: 120 }), 0, 1.55, 0.05); t.rotation.x = Math.PI / 2 - 0.35; t.name = 'chain'; }
  if (L.silver && !F) { const t = add(new THREE.TorusGeometry(0.115, 0.01, 6, 18), phong({ color: '#dfe3e8', shininess: 120 }), 0, 1.56, 0.04); t.rotation.x = Math.PI / 2 - 0.35; t.name = 'chain'; }
  if (L.hel) { const h = add(new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), mat('#c62828'), 0, 1.8, -0.01); h.visible = false; const v = add(new THREE.BoxGeometry(0.3, 0.1, 0.03), mat('#101820', { transparent: true, opacity: .7 }), 0, 1.8, 0.21); v.visible = false; u.extra.helmet = [h, v]; }
  // the head is a real size for the body (about an eighth of the height): everything above the neck
  // is built at a comfortable working size, then scaled down around the top of the neck
  const HS = 0.8, HP = 1.62; const headG = new THREE.Group(); headG.position.y = HP; headG.scale.setScalar(HS); g.add(headG);
  const headMeshes = g.children.slice(headFrom).filter(o => o.isMesh && o.name !== 'chain' && o !== headG);
  for (const o of headMeshes) { o.position.y -= HP; headG.add(o); }
  if (L.gold) for (const o of g.children) if (o.name === 'chain') { o.scale.setScalar(F ? 0.85 : 0.78); o.position.set(0, 1.555, 0.035); }
  if (L.silver && !F) for (const o of g.children) if (o.name === 'chain') { o.position.set(0, 1.56, 0.03); }
  if (L.um) {
    const um = new THREE.Group(); um.position.set(0.3, 1.2, 0.2); g.add(um);
    add(new THREE.CylinderGeometry(0.012, 0.012, 1.0, 5), mat('#2b2b2b'), 0, 0.5, 0, um);
    add(new THREE.TorusGeometry(0.04, 0.01, 4, 8, Math.PI), mat('#3a2616'), 0.04, 0, 0, um).rotation.z = Math.PI;
    const can = add(new THREE.ConeGeometry(0.66, 0.24, 10, 1, true), lam({ color: '#141414', side: THREE.DoubleSide }), 0, 1.06, 0, um);
    can.castShadow = false; um.visible = false; u.extra.umbrella = um;
  }
  // age: a child is smaller; older people walk a little slower
  const sc = age === 0 ? 0.64 : age === 3 ? 0.97 : 1; g.scale.setScalar(sc); u.scale = sc;
  u.walk = age === 3 ? 0.75 : age === 0 ? 1.1 : 1;
  u.torso = torso; u.head = head; u.look = L;
  u.headParts = headMeshes; u.headG = headG;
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
  if (ch.userData.rig) return animateRig(ch, phase, amt, seated, t);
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
    for (const m of u.skirts) bendMundu(m, u.legs[0].rotation.x, u.shins[0].rotation.x, u.legs[1].rotation.x, u.shins[1].rotation.x, t, sp, true); return;
  }
  u.hips.position.y = 0.95 + Math.abs(Math.cos(phase)) * 0.04 * amt;
  const tight = u.tight; const amp = (tight ? 0.3 : 0.65) * (u.age === 3 ? 0.75 : 1), knee = tight ? 0.45 : 0.9;
  const l0 = s * amp, l1 = -s * amp;
  u.legs[0].rotation.set(l0, 0, 0); u.legs[1].rotation.set(l1, 0, 0);
  // the knee bends when the leg swings back and lifts
  u.shins[0].rotation.x = Math.max(0, Math.sin(phase + 1.2)) * knee * amt;
  u.shins[1].rotation.x = Math.max(0, Math.sin(phase + 1.2 + Math.PI)) * knee * amt;
  u.arms.forEach((a, i) => { a.rotation.y = 0; a.rotation.z = (i ? 1 : -1) * 0.07; });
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
const fm = c => foodMats[c] ||= lam({ color: c });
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
  const f = makeFood(model); if (u.rig && u.handR) { let k = 1; if (u.q) { ch.updateMatrixWorld(true); const a = new THREE.Vector3(), b = new THREE.Vector3(); u.handR.getWorldScale(a); ch.getWorldScale(b); k = b.x / (a.x || 1); } f.scale.setScalar(k); f.position.set(0, 0.09, 0.03).multiplyScalar(k); u.handR.add(f); } else { f.position.set(0, -0.31, 0.06); u.fore[0].add(f); } u.held = f; u.eat = 0; return f;
}

// hide the head when the camera sits inside it (driver's view)
export function showHead(ch, on) { (ch.userData.headParts || []).forEach(m => m.visible = on && !(ch.userData.extra?.helmet?.includes(m) && !ch.userData.helmetOn)); }

// a soft dark ink line round the body, like a drawn character: each part gets a back-facing copy pushed out a
// little along its normals. It shares the part's geometry, so the mundu's sway and every pose carry over.
const INK = new THREE.MeshBasicMaterial({ color: '#2a1d14', side: THREE.BackSide });
INK.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += normalize(normal) * 0.014;'); };
const INK_HIDE = new THREE.MeshBasicMaterial({ color: '#2a1d14', side: THREE.BackSide });
INK_HIDE.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vB = position; transformed += normalize(normal) * 0.014;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB;').replace('void main() {', 'void main() {\n if (vB.y < 0.97 && vB.y > 0.13 && abs(vB.x) < 0.3) discard;'); };
export function addOutline(g) {
  const parts = []; g.traverse(o => { if (o.isMesh && !o.userData.ink && !o.userData.noInk && !o.material?.transparent && o.geometry?.attributes?.normal) parts.push(o); });
  for (const o of parts) {
    if (o.isSkinnedMesh) { const m = new THREE.SkinnedMesh(o.geometry, o.material?.userData?.U?.uHide?.value ? INK_HIDE : INK); m.bind(o.skeleton, o.bindMatrix); m.userData.ink = true; m.frustumCulled = false; m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); o.parent.add(m); continue; }
    const m = new THREE.Mesh(o.geometry, INK); m.userData.ink = true; m.castShadow = false; m.raycast = () => { }; o.add(m); }
  return g;
}

// ================= real animated people =================
// Body and animations: Quaternius "Universal Base Characters" and "Universal Animation Library" (CC0).
// The game dresses them itself: the shirt, kurta, churidar top or blouse is painted onto the body by height and
// reach (so it moves with every muscle), and a real mundu, saree or pavada hangs from the waist and swings with the legs.
const RIG = { m: null, f: null, clips: null, loading: null, hip: { m: [0.17, 0.13], f: [0.18, 0.13] }, head: {} };
export const rigReady = () => !!Q.ready;
export function loadRig(base = 'models/') { return loadQ(base); }
export function loadRigUBC(base = 'models/') { return loadUBC(base); }
export const ubcReady = () => !!(RIG.m && RIG.f && RIG.clips);
function loadUBC(base = 'models/') {
  if (RIG.loading) return RIG.loading;
  const L = new GLTFLoader(); const get = u => new Promise((res, rej) => L.load(base + u + '?v=20261224b', res, undefined, rej));
  RIG.loading = Promise.all([get('char_m.glb'), get('char_f.glb'), get('anims.glb')]).then(([m, f, a]) => {
    RIG.m = m; RIG.f = f; RIG.clips = {};
    // the animations were made on a skeleton whose bones point other ways, so each clip is moved over pose by pose:
    // every bone takes the same turn in the world that it had on the animation skeleton
    const base = a.animations.map(c => { c.tracks = c.tracks.filter(tr => !/^(root|Armature|RootNode)\./.test(tr.name)); return c; });
    const done = new Set(); // clips can share one array of keys (the sitting ones do): scale each array only once
    for (const c of base) for (const tr of c.tracks) if (/pelvis\.position$/.test(tr.name) && !done.has(tr.values)) { done.add(tr.values); for (let i = 0; i < tr.values.length; i++) tr.values[i] *= 100; } // the animation file is in centimetres
    for (const k of ['m', 'f']) { RIG.clips[k] = {}; for (const c of base) RIG.clips[k][c.name] = c; }
    // how wide the hips are, so the mundu fits the body it is tied on
    for (const [k, g] of [['m', m], ['f', f]]) g.scene.traverse(o => { if (o.isSkinnedMesh && /Superhero/.test(o.material?.name || '')) { const p = o.geometry.attributes.position; let mx = 0, mz = 0; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0.88 && y < 1.0) { mx = Math.max(mx, Math.abs(p.getX(i))); mz = Math.max(mz, Math.abs(p.getZ(i))); } } if (mx) RIG.hip[k] = [mx, mz];
      // the head's size and centre, for the hair the game puts on
      let n = 0, cx = 0, cy = 0, cz = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 1.6) { const x = p.getX(i), z = p.getZ(i); n++; cx += x; cy += y; cz += z; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } }
      if (n) RIG.head[k] = { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 + 0.02, cz: (z0 + z1) / 2, rx: (x1 - x0) / 2, ry: (y1 - y0) / 2, rz: (z1 - z0) / 2, top: y1 }; } });
    return true;
  }).catch(e => { console.warn('people models', e); RIG.loading = null; return false; });
  return RIG.loading;
}
const hex = c => new THREE.Color(c);
function clothes(L) {
  const T = TOPS[L.top] || TOPS[0], B = BOTTOMS[L.bot] || BOTTOMS[0], F = FEET[L.ft] || FEET[0];
  const k = T.kind; const o = { top: hex(T.c), low: hex(B.c), feet: F.c ? hex(F.c) : null, sleeve: 0.5, neck: 1.5, hem: 0.98, vneck: 0, pat: 0, pat2: hex(T.pat?.[1] || T.c), whole: 0 };
  if (k === 'tee' || k === 'jersey') { o.sleeve = 0.36; o.neck = 1.53; }
  if (k === 'shirt') { o.sleeve = 0.52; o.vneck = 1; o.pat = T.pat ? 1 : 0; }
  if (k === 'kurta') { o.sleeve = 0.7; o.hem = 0.55; o.vneck = 1; }
  if (k === 'churidar') { o.sleeve = 0.6; o.hem = 0.55; o.neck = 1.48; }
  if (k === 'saree') { o.sleeve = 0.44; o.neck = 1.47; o.hem = 1.2; o.top = hex(T.bl || T.c); }
  if (k === 'wtop') { o.sleeve = 0.5; o.neck = 1.48; o.hem = 0.9; }
  if (k === 'purdah') { o.whole = 1; o.top = hex(T.c); }
  return { o, T, B, k };
}
function bodyMat(src, L, sx) {
  const { o } = clothes(L);
  const m = lam({ map: src.map }); m.name = 'rigBody';
  const skin = new THREE.Color(SKIN[L.sk] || SKIN[2]), base = new THREE.Color(sx ? '#a86d48' : '#9a6440');
  const U = { uTop: { value: o.top }, uLow: { value: o.low }, uFeet: { value: o.feet || new THREE.Color(0, 0, 0) }, uHasFeet: { value: o.feet ? 1 : 0 }, uSkin: { value: new THREE.Vector3(skin.r / base.r, skin.g / base.g, skin.b / base.b).clampScalar(0.55, 1.9) },
    uC: { value: new THREE.Vector4(o.sleeve, o.neck, o.hem, o.vneck) }, uPat: { value: o.pat }, uPat2: { value: o.pat2 }, uWhole: { value: o.whole }, uHide: { value: 0 }, uHideLo: { value: 0.13 }, uHideHi: { value: 0.97 }, uLowMin: { value: 0.085 }, uShirt: { value: 0 }, uSkinC: { value: skin.clone().multiplyScalar(0.92) } };
  m.userData.U = U;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBind; uniform vec4 uC; uniform float uWhole;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind = position;')
      // cloth hangs smooth: under the shirt or top the body's muscles don't show, so the light falls on it like on cotton
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        { float y = position.y, ax = abs(position.x);
          float torso = step(uC.z - 0.02, y) * step(y, uC.y) * step(ax, 0.24); if (uWhole > 0.5) torso = step(0.1, y) * step(y, 1.5) * step(ax, 0.26);
          float arm = step(0.22, ax) * step(ax, uC.x) * step(1.2, y);
          vec3 tn = normalize(vec3(position.x * 0.9, 0.12, position.z * 1.35)); vec3 an = normalize(vec3(0.0, y - 1.42, position.z));
          objectNormal = normalize(mix(objectNormal, tn, 0.85 * torso)); objectNormal = normalize(mix(objectNormal, an, 0.8 * arm)); }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBind; uniform vec3 uTop, uLow, uFeet, uSkin, uPat2; uniform float uHasFeet, uPat, uWhole, uHide, uHideLo, uHideHi, uLowMin, uShirt; uniform vec4 uC; uniform vec3 uSkinC;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        float y = vBind.y, ax = abs(vBind.x), fz = vBind.z;
        if (uHide > 0.5 && y < uHideHi && y > uHideLo && ax < 0.3) discard; // under the mundu or saree only the cloth shows, so a leg never pokes through it
        if (uShirt > 0.5 && y > max(uC.z, 0.86) + 0.025 && ax < uC.x - 0.025 && ((ax < 0.16 && y < uC.y - 0.03) || (ax >= 0.16 && y < 1.58)) && !(uC.w > 0.5 && vBind.z > 0.0 && ax < 0.07 && y > uC.y - 0.15 + ax * 1.6)) discard; // under the real shirt the body isn't drawn
        float lum = dot(diffuseColor.rgb, vec3(0.33));
        float head = step(1.53, y) * step(ax, 0.16);
        float neckCut = mix(uC.y, uC.y - 0.07 * smoothstep(0.0, 0.07, 0.07 - ax) * step(0.0, fz), uC.w);
        float hand = step(0.74, ax);
        float topLim = mix(neckCut, 1.62, smoothstep(0.075, 0.1, ax)); // the neckline is cut only at the throat: the shoulders stay covered up to the top
        float topA = step(uC.z, y) * step(y, topLim) * step(ax, uC.x) * (1.0 - head);
        float lowA = step(y, uC.z) * step(uLowMin, y);
        float feetA = step(y, 0.085) * uHasFeet;
        if (uWhole > 0.5) { topA = (1.0 - head) * (1.0 - hand) * step(0.05, y); lowA = 0.0; }
        vec3 shade = vec3(0.97 + 0.05 * lum); // cloth is an even colour, not tinted by the body's skin texture
        vec3 topC = uTop;
        if (uPat > 0.5) { float ch = step(0.5, fract(vBind.x * 22.0)) + step(0.5, fract(vBind.y * 22.0)); topC = mix(uTop, uPat2, 0.35 * mod(ch, 2.0)); }
        // a shirt's button strip, collar and pocket
        float placket = uC.w * topA * step(0.0, fz) * step(ax, 0.006);
        topC *= 1.0 - 0.25 * placket;
        float collar = topA * smoothstep(neckCut - 0.035, neckCut, y);
        topC *= 1.0 - 0.12 * collar;
        float hemLine = topA * (1.0 - smoothstep(uC.z, uC.z + 0.02, y));
        topC *= 1.0 - 0.18 * hemLine;
        vec3 skinC = diffuseColor.rgb * uSkin;
        skinC = mix(skinC, uSkinC * (0.86 + 0.3 * lum), step(0.68, ax) * step(0.9, y)); // the base model's hands are pale gloves: paint them in skin
        vec3 col = skinC;
        col = mix(col, uLow * shade, lowA * (1.0 - topA));
        col = mix(col, topC * shade, topA);
        col = mix(col, uFeet * shade, feetA);
        diffuseColor.rgb = col;`);
  };
  m.customProgramCacheKey = () => 'rigBody6';
  return m;
}
export function makeRigCharacter(L0) {
  const L = normLook(L0); const sx = L.sx === 1 ? 'f' : 'm'; const src = RIG[sx];
  const g = new THREE.Group(); const model = skelClone(src.scene); g.add(model);
  const bones = {}; model.traverse(o => { if (o.isBone) bones[o.name] = o; });
  model.traverse(o => {
    if (!o.isMesh) return; o.castShadow = true;
    const n = o.material?.name || '';
    if (/Superhero/.test(n)) o.material = bodyMat(o.material, L, L.sx === 1);
    else if (/Hair/.test(n)) o.material = lam({ map: o.material.map, color: L.age === 3 ? '#b9b4ad' : '#3a2a20' });
    else o.material = lam({ map: o.material.map });
  });
  addRigHair(model, L, sx);
  addRigShirt(model, L);
  const { T, B, k } = clothes(L);
  const u = g.userData; u.rig = true; u.look = L; u.age = L.age; u.bones = bones; u.skirts = [];
  const dummy = () => new THREE.Object3D(); u.legs = [dummy(), dummy()]; u.shins = [dummy(), dummy()]; u.arms = [dummy(), dummy()]; u.fore = [dummy(), dummy()]; u.hips = dummy(); u.handR = bones.hand_r;
  // the mundu, saree or pavada: real cloth from the waist, swinging with the legs
  const hip = RIG.hip[sx]; const hipR = Math.max(hip[0], hip[1] / 0.86) + 0.02;
  let sk = null;
  if (B.mundu) { sk = makeMundu(B.mundu, L.md); }
  else if (k === 'saree') { sk = makeSkirt(matT('saree-' + L.top, sareeTex(T.c, T.bd), { side: THREE.DoubleSide }), 0.98, 0.2, 0.27, false, 26); }
  else if (B.skirt) { sk = makeSkirt(mat(B.c, { side: THREE.DoubleSide }), 0.9, 0.2, 0.27, false, 22); }
  if (sk) { model.traverse(o => { if (o.material?.name === 'rigBody') o.material.userData.U.uHide.value = 1; }); const s = hipR / 0.215 * 0.86; sk.scale.set(s, 1, s); sk.userData.s0 = s; sk.position.y = 1.02; sk.userData.give = 0.75; sk.userData.cap = 1.7; g.add(sk); u.skirts.push(sk); u.skirtMesh = sk; }
  if (!sk && B.pants) addRigPants(model, L, B);
  u.tight = !sk || !!L.md;
  // animations
  const mixer = new THREE.AnimationMixer(model); const acts = {};
  for (const [key, clip] of Object.entries({ idle: 'Idle_Loop', walk: 'Walk_Loop', run: 'Jog_Fwd_Loop', sprint: 'Sprint_Loop', sit: 'Sitting_Idle_Loop', drive: 'Driving_Loop', talk: 'Idle_Talking_Loop', dance: 'Dance_Loop', jump: 'Jump_Loop' })) { const c = RIG.clips[sx][clip]; if (c) acts[key] = mixer.clipAction(c); }
  u.mixer = mixer; u.acts = acts; u.cur = null; u.lastT = 0; u.spd = 0; u.lastP = new THREE.Vector3(); u.model = model;
  play(g, 'idle', 0); mixer.update(Math.random() * 2);
  return g;
}
function play(g, key, fade = 0.25) { const u = g.userData; if (u.cur === key || !u.acts[key]) return; const a = u.acts[key]; a.reset().setEffectiveWeight(1).play(); if (u.cur && u.acts[u.cur]) u.acts[u.cur].crossFadeTo(a, fade, false); u.cur = key; }
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
function legAngles(g, side) {
  const b = g.userData.bones; const th = b['thigh_' + side], ca = b['calf_' + side], fo = b['foot_' + side]; if (!th || !ca || !fo) return [0, 0];
  th.getWorldPosition(_a); ca.getWorldPosition(_b); fo.getWorldPosition(_c); g.worldToLocal(_a); g.worldToLocal(_b); g.worldToLocal(_c);
  const a = Math.atan2((_b.z - _a.z), -(_b.y - _a.y)), t2 = Math.atan2((_c.z - _b.z), -(_c.y - _b.y));
  const sideA = Math.max(Math.abs(Math.atan2(_b.x - _a.x, -(_b.y - _a.y))), Math.abs(Math.atan2(_c.x - _a.x, -(_c.y - _a.y))) * 0.9);
  return [a, t2 - a, sideA];
}
// how far each person is from the camera: far ones skip their outline and move fewer times a second, so a busy street stays smooth on a phone
let EYE = null; export function setCharEye(v) { EYE = v; }
export function animateRig(ch, phase, amt, seated, t) {
  const u = ch.userData; const dt = u.lastT ? Math.min(0.1, Math.max(0, t - u.lastT)) : 0.016; u.lastT = t;
  ch.getWorldPosition(_a); const moved = u.lastP.distanceTo(_a); u.lastP.copy(_a); if (dt > 0 && moved < 30) u.spd += (moved / dt - u.spd) * Math.min(1, dt * 6);
  let key = 'idle';
  if (seated) key = u.grip ? 'drive' : 'sit';
  else if (amt > 0.04 || u.spd > 0.6) { const s = Math.max(u.spd, amt * 1.6); key = s > 5.5 ? 'run' : 'walk'; const a = u.acts[key]; if (a) a.timeScale = key === 'walk' ? Math.min(2.2, Math.max(0.6, s / 1.5)) : Math.min(1.8, Math.max(0.7, s / 4.2)); }
  else if (u.talk) key = 'talk';
  const far = EYE ? _a.distanceTo(EYE) : 0;
  const ink = far < 28; if (u.inkOn !== ink) { u.inkOn = ink; ch.traverse(o => { if (o.userData.ink) o.visible = ink; }); }
  u.acc = (u.acc || 0) + dt; if (far > 42 && u.acc < (far > 70 ? 0.15 : 0.08)) return;
  play(ch, key); u.mixer.update(u.acc); u.acc = 0;
  if (u.eyes && far < 30) { u.blinkAt -= dt; const b = u.blinkAt < 0 ? Math.max(0.08, Math.abs(u.blinkAt + 0.07) / 0.07) : 1; u.eyes.scale.y = Math.min(1, b); if (u.blinkAt < -0.14) u.blinkAt = 2 + Math.random() * 4; }
  // sitting: the hips sit at the seat height the game expects
  if (seated) { u.bones.pelvis.getWorldPosition(_b); ch.worldToLocal(_b); u.model.position.y += (0.92 - (_b.y - u.model.position.y) - u.model.position.y) * 0.5; } else u.model.position.y *= 0.5;
  for (const m of u.skirts) { if (m.userData.s0) { const k = m.userData.s0 * (seated ? 0.8 : 1); m.scale.x = m.scale.z = k; } const [a0, b0, s0] = legAngles(ch, 'l'), [a1, b1, s1] = legAngles(ch, 'r'); bendMundu(m, a0, b0, a1, b1, t, Math.min(0.3, Math.max(0, Math.max(s0, s1) * 0.8 - 0.05)), seated); }
}

// the mundu, saree or kameez of a rigged person swinging with the legs, for pages that run the animation themselves
export function rigSkirts(ch, t, seated = false) { const u = ch.userData; for (const m of u.skirts || []) { if (m.userData.s0) { const k = m.userData.s0 * (seated ? 0.8 : 1); m.scale.x = m.scale.z = k; } const [a0, b0, s0] = legAngles(ch, 'l'), [a1, b1, s1] = legAngles(ch, 'r'); bendMundu(m, a0, b0, a1, b1, t, Math.min(0.3, Math.max(0, Math.max(s0, s1) * 0.8 - 0.05)), seated); } }
export function playRig(ch, key, fade = 0.2) { play(ch, key, fade); }
// Kerala cloth for other people models (the Mixamo people in Run Kerala Run): a mundu or lungi (folded to the knee or full),
// a saree's skirt, or a kameez falling to the knee over churidar pants; swings with the legs through rigSkirts
export function clothSkirt(kind, o = {}) {
  if (kind === 'mundu') return makeMundu(o.mundu || 'white', !!o.folded);
  if (kind === 'saree') return makeSkirt(matT('saree-mx-' + (o.c || '') + (o.bd || ''), sareeTex(o.c || '#b3122e', o.bd || '#f2c14e'), { side: THREE.DoubleSide }), 0.98, 0.2, 0.27, false, 26);
  return makeSkirt(lam({ color: new THREE.Color(o.c || '#7fb2d9'), side: THREE.DoubleSide }), o.len || 0.5, 0.205, 0.23, true, 18);
}

// hair, moustache and beard: drawn by the game and tied to the head bone, so they follow every nod and turn
const HAIRC = ['#1b1410', '#2b1d14', '#b9b4ad'];
// shirts, tees, kurtas and tops: a real cloth shell over the body, not paint on the skin. It is cut from the body itself
// (same bones, so it moves with every step), pushed out a little and smoothed so the muscles don't show through,
// with a collar and buttons for a shirt. Made once per cut and kept.
const SHELLS = new Map();
function shellGeo(body, o, kind) {
  const key = body.geometry.uuid + '|' + o.sleeve + '|' + o.hem + '|' + o.neck + '|' + o.vneck; if (SHELLS.has(key)) return SHELLS.get(key);
  const g = body.geometry, P = g.attributes.position, N = g.attributes.normal, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, I = g.index.array;
  const lo = Math.max(o.hem, 0.86) - 0.01, n = P.count, keep = new Int32Array(n).fill(-1);
  const inside = i => { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), ax = Math.abs(x);
    if (y < lo || ax > o.sleeve) return false; if (ax < 0.3 && y < lo + 0.0) return false;
    if (ax < 0.16 && y > o.neck - 0.01) return false; if (ax > 0.16 && y > 1.6) return false; // the head and neck stay bare
    if (o.vneck && z > 0 && ax < 0.055 && y > o.neck - 0.13 + ax * 1.6) return false; // the open collar's V
    return true; };
  const tris = []; for (let t = 0; t < I.length; t += 3) { const a = I[t], b = I[t + 1], c = I[t + 2]; if (inside(a) && inside(b) && inside(c)) tris.push(a, b, c); }
  const map = []; for (const v of tris) if (keep[v] < 0) { keep[v] = map.length; map.push(v); }
  const m = map.length; const pos = new Float32Array(m * 3), nor = new Float32Array(m * 3), base = new Float32Array(m * 3);
  map.forEach((v, k) => { pos.set([P.getX(v), P.getY(v), P.getZ(v)], k * 3); base.set([P.getX(v), P.getY(v), P.getZ(v)], k * 3); nor.set([N.getX(v), N.getY(v), N.getZ(v)], k * 3); });
  const idx = tris.map(v => keep[v]); const nb = Array.from({ length: m }, () => new Set()); for (let t = 0; t < idx.length; t += 3) for (let e = 0; e < 3; e++) { nb[idx[t + e]].add(idx[t + (e + 1) % 3]); nb[idx[t + e]].add(idx[t + (e + 2) % 3]); }
  // the cut edges (hem, cuffs, neck) stay where they are; everything else is smoothed like cloth, a few times
  const ec = new Map(); for (let t = 0; t < idx.length; t += 3) for (let e = 0; e < 3; e++) { const a = idx[t + e], b = idx[t + (e + 1) % 3], kk = a < b ? a * m + b : b * m + a; ec.set(kk, (ec.get(kk) || 0) + 1); }
  const edge = new Uint8Array(m); for (const [kk, c] of ec) if (c === 1) { edge[Math.floor(kk / m)] = 1; edge[kk % m] = 1; }
  const tmp = new Float32Array(m * 3);
  for (let it = 0; it < 14; it++) { for (let k = 0; k < m; k++) { if (edge[k]) { tmp[k * 3] = pos[k * 3]; tmp[k * 3 + 1] = pos[k * 3 + 1]; tmp[k * 3 + 2] = pos[k * 3 + 2]; continue; } let sx = 0, sy = 0, sz = 0, c = 0; for (const q of nb[k]) { sx += pos[q * 3]; sy += pos[q * 3 + 1]; sz += pos[q * 3 + 2]; c++; } const w = c ? 0.55 : 0; tmp[k * 3] = pos[k * 3] + ((c ? sx / c : 0) - pos[k * 3]) * w; tmp[k * 3 + 1] = pos[k * 3 + 1] + ((c ? sy / c : 0) - pos[k * 3 + 1]) * w * 0.4; tmp[k * 3 + 2] = pos[k * 3 + 2] + ((c ? sz / c : 0) - pos[k * 3 + 2]) * w; } pos.set(tmp); }
  // then make sure every point sits outside the skin, a little looser at the hem
  for (let k = 0; k < m; k++) { const y = base[k * 3 + 1]; const gap = 0.02 + (y < lo + 0.06 ? 0.012 : 0) + (kind === 'kurta' ? 0.006 : 0); const dx = pos[k * 3] - base[k * 3], dy = pos[k * 3 + 1] - base[k * 3 + 1], dz = pos[k * 3 + 2] - base[k * 3 + 2]; const d = dx * nor[k * 3] + dy * nor[k * 3 + 1] + dz * nor[k * 3 + 2]; if (d < gap) { pos[k * 3] += nor[k * 3] * (gap - d); pos[k * 3 + 1] += nor[k * 3 + 1] * (gap - d); pos[k * 3 + 2] += nor[k * 3 + 2] * (gap - d); } }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('aBind', new THREE.BufferAttribute(base, 3)); out.setIndex(idx);
  // cloth normals: the body's own normals, smoothed out over the shirt many times, so the light falls in broad soft bands, never in muscle-shaped patches
  let nn = new Float32Array(nor), nt = new Float32Array(m * 3);
  for (let it = 0; it < 30; it++) { for (let k = 0; k < m; k++) { let sx = nn[k * 3], sy = nn[k * 3 + 1], sz = nn[k * 3 + 2]; for (const q of nb[k]) { sx += nn[q * 3]; sy += nn[q * 3 + 1]; sz += nn[q * 3 + 2]; } const l = Math.hypot(sx, sy, sz) || 1; nt[k * 3] = sx / l; nt[k * 3 + 1] = sy / l; nt[k * 3 + 2] = sz / l; } [nn, nt] = [nt, nn]; }
  out.setAttribute('normal', new THREE.BufferAttribute(nn, 3));
  const si = new Uint16Array(m * 4), sw = new Float32Array(m * 4); map.forEach((v, k) => { for (let e = 0; e < 4; e++) { si[k * 4 + e] = SI.getComponent(v, e); sw[k * 4 + e] = SW.getComponent(v, e); } });
  out.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); out.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  SHELLS.set(key, out); return out;
}
function addRigShirt(model, L) {
  let body = null; model.traverse(o => { if (o.isSkinnedMesh && o.material?.name === 'rigBody') body = o; }); if (!body) return;
  const { o, k } = clothes(L); if (o.whole || !body.geometry.index) return;
  const geo = shellGeo(body, o, k); if (!geo.index.count) return;
  const m = lam({ color: o.top }); m.name = 'rigShirt';
  const U = { uPat: { value: o.pat }, uPat2: { value: o.pat2 }, uV: { value: o.vneck }, uNeck: { value: o.neck }, uHem: { value: Math.max(o.hem, 0.86) } };
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aBind; varying vec3 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB = aBind;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB; uniform float uPat, uV, uNeck, uHem; uniform vec3 uPat2;').replace('#include <color_fragment>', `#include <color_fragment>
      float ax = abs(vB.x), y = vB.y;
      if (uPat > 0.5) { float c = step(0.5, fract(vB.x * 16.0)) + step(0.5, fract(y * 16.0)); diffuseColor.rgb = mix(diffuseColor.rgb, uPat2, 0.38 * mod(c, 2.0)); }
      float front = step(0.0, vB.z);
      // a shirt's button strip with buttons, its pocket, and a darker hem and cuff
      float strip = uV * front * step(ax, 0.011) * step(y, uNeck - 0.08);
      diffuseColor.rgb *= 1.0 - 0.22 * strip;
      float btn = strip * step(fract((y - uHem) / 0.085), 0.18); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.92, 0.88), btn * 0.8);
      float pocket = uV * front * step(0.05, vB.x) * step(vB.x, 0.12) * step(1.24, y) * step(y, 1.34); diffuseColor.rgb *= 1.0 - 0.1 * pocket;
      float hemL = 1.0 - smoothstep(uHem, uHem + 0.025, y); diffuseColor.rgb *= 1.0 - 0.15 * hemL;
      float collar = smoothstep(uNeck - 0.05, uNeck, y) * step(ax, 0.16) + uV * front * step(ax, 0.075) * smoothstep(0.0, 0.03, y - (uNeck - 0.19 + ax * 1.6)) * step(y, uNeck); diffuseColor.rgb *= 1.0 - 0.18 * min(1.0, collar);`); };
  m.customProgramCacheKey = () => 'rigShirt2';
  body.material.userData.U.uShirt.value = 1;
  const sh = new THREE.SkinnedMesh(geo, m); sh.bind(body.skeleton, body.bindMatrix); sh.position.copy(body.position); sh.quaternion.copy(body.quaternion); sh.scale.copy(body.scale); sh.castShadow = true; sh.frustumCulled = false; body.parent.add(sh);
  // the collar line is drawn darker on the cloth (see the shader)
}

// trousers, track pants and shorts: real cloth tubes round each leg, tied to the hip, thigh and shin bones so they bend at the knee,
// a little looser than the leg (formal pants hang straight, jeans sit closer); the bare body under them is not drawn
const _m4 = new THREE.Matrix4(), _v = new THREE.Vector3();
function addRigPants(model, L, B) {
  let body = null; model.traverse(o => { if (o.isSkinnedMesh && o.material?.name === 'rigBody') body = o; }); if (!body) return;
  const sk = body.skeleton, bi = n => sk.bones.findIndex(b => b.name === n), bpos = i => { _m4.copy(sk.boneInverses[i]).invert(); return new THREE.Vector3().setFromMatrixPosition(_m4); };
  const iP = bi('pelvis'); if (iP < 0) return; const pos = body.geometry.attributes.position;
  const kind = B.pants, loose = { formal: 0.022, track: 0.022, shorts: 0.026, jeans: 0.012, leggings: 0.003 }[kind] ?? 0.016;
  const U = body.material.userData.U; const parts = [];
  for (const side of ['l', 'r']) {
    const iT = bi('thigh_' + side), iK = bi('calf_' + side), iF = bi('foot_' + side); if (iT < 0 || iK < 0 || iF < 0) return;
    const H = bpos(iT), K = bpos(iK), F = bpos(iF);
    const yTop = H.y + 0.06, yBot = kind === 'shorts' ? K.y + 0.07 : F.y + 0.035;
    const cen = y => { const a = y >= K.y ? H : K, b = y >= K.y ? K : F; const t = (a.y - y) / ((a.y - b.y) || 1); return [a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t]; };
    // how wide the leg is at each height (from the body itself), so the cloth always sits outside it
    const NB = 18, dl = Array.from({ length: NB }, () => []); const sgn = Math.sign(H.x);
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); if (Math.sign(x) !== sgn || y > yTop + 0.02 || y < yBot - 0.03 || Math.abs(x) > 0.3) continue; const b = Math.min(NB - 1, Math.max(0, Math.round((y - yBot) / (yTop - yBot) * (NB - 1)))); const [cx, cz] = cen(y); const d = Math.hypot(x - cx, z - cz); if (d < 0.16) dl[b].push(d); }
    const rad = dl.map(a => { if (!a.length) return 0.06; a.sort((p, q) => p - q); return Math.min(0.1, a[Math.floor(a.length * 0.8)]); }); // most of the leg, not a stray hip or knee point
    for (let k = 0; k < 2; k++) for (let b = 1; b < NB - 1; b++) rad[b] = Math.max(rad[b], (rad[b - 1] + rad[b + 1]) / 2 * 0.98);
    const SEG = 14, ROWS = 26, vx = [], wi = [], ww = [], idx = [];
    for (let r = 0; r <= ROWS; r++) {
      const t = r / ROWS, y = yTop - (yTop - yBot) * t, b = Math.min(NB - 1, Math.round((1 - t) * (NB - 1))); const [cx, cz] = cen(y);
      let rr = rad[b] + loose + (kind === 'formal' ? 0.012 * t : 0); if (kind !== 'shorts' && kind !== 'leggings') rr = Math.max(rr, 0.055 + loose); rr = Math.min(rr, 0.115 + loose); if (r === 0) rr *= 1.04;
      // which bones carry this ring: the hip at the top, the thigh, both at the knee, the shin below
      let ws; if (y > H.y - 0.02) { const w = Math.min(1, (y - (H.y - 0.02)) / 0.08); ws = [[iP, w], [iT, 1 - w]]; } else if (y > K.y + 0.05) ws = [[iT, 1]]; else if (y > K.y - 0.05) { const w = (y - (K.y - 0.05)) / 0.1; ws = [[iT, w], [iK, 1 - w]]; } else ws = [[iK, 1]];
      for (let sgi = 0; sgi < SEG; sgi++) { const a = sgi / SEG * Math.PI * 2; vx.push(cx + Math.cos(a) * rr, y, cz + Math.sin(a) * rr * 0.95); wi.push(ws[0][0], ws[1]?.[0] ?? 0, 0, 0); ww.push(ws[0][1], ws[1]?.[1] ?? 0, 0, 0); }
    }
    for (let r = 0; r < ROWS; r++) for (let sgi = 0; sgi < SEG; sgi++) { const a = r * SEG + sgi, b = r * SEG + (sgi + 1) % SEG, c = a + SEG, d = b + SEG; idx.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(vx, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(wi, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(ww, 4)); parts.push(geo);
    if (side === 'l') { U.uHide.value = 1; U.uHideHi.value = H.y - 0.02; U.uHideLo.value = yBot + 0.012; if (kind === 'shorts') U.uLowMin.value = yBot + 0.01; }
  }
  // the seat of the trousers, round the hips and between the legs
  { const g2 = new THREE.CylinderGeometry(0.16, 0.15, 0.16, 16, 1, true); const hp = bpos(iP); g2.scale(1, 1, 0.82); g2.translate(hp.x, hp.y - 0.02, hp.z); const n = g2.attributes.position.count; const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = iP; sw[i * 4] = 1; } g2.deleteAttribute('uv'); g2.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g2.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); parts.push(g2); }
  const geo = mergeGeometries(parts.map(g => { if (g.attributes.uv) g.deleteAttribute('uv'); return g; }), false); if (!geo) return;
  const col = new THREE.Color(B.c); const m = lam({ color: col, side: THREE.DoubleSide }); m.name = 'rigPants';
  const p = new THREE.SkinnedMesh(geo, m); p.bind(sk, body.bindMatrix); p.position.copy(body.position); p.quaternion.copy(body.quaternion); p.scale.copy(body.scale); p.frustumCulled = false; p.castShadow = true; body.parent.add(p);
}
function addRigHair(model, L, sx) {
  let body = null; model.traverse(o => { if (o.isSkinnedMesh && o.material?.name === 'rigBody') body = o; }); const hd = RIG.head[sx]; if (!body || !hd) return;
  const hi = body.skeleton.bones.findIndex(b => b.name === 'Head'); if (hi < 0) return;
  const col = L.age === 3 ? HAIRC[2] : HAIRC[0]; const m = lam({ color: col }); const parts = [];
  const put = (geo, x, y, z, sx_ = 1, sy = 1, sz = 1, rx = 0) => { geo.scale(sx_, sy, sz); if (rx) geo.rotateX(rx); geo.translate(x, y, z); parts.push(geo); };
  const { cx, cy, cz, rx, ry, rz } = hd;
  if (L.sx === 1) {
    put(new THREE.SphereGeometry(1, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.6), cx, cy + ry * 0.12, cz - rz * 0.06, rx * 1.12, ry * 1.0, rz * 1.14);
    if (L.hair === 1) put(new THREE.SphereGeometry(0.075, 14, 10), cx, cy - ry * 0.1, cz - rz * 1.15); // a bun at the back
    else if (L.hair === 0) { put(new THREE.CylinderGeometry(0.035, 0.018, 0.55, 8), cx, cy - ry * 0.4 - 0.27, cz - rz * 1.0); put(new THREE.SphereGeometry(0.04, 10, 8), cx, cy - ry * 0.2, cz - rz * 1.0); } // a long plait down the back
    else put(new THREE.CylinderGeometry(rx * 1.05, rx * 1.15, 0.36, 18, 1, true, Math.PI * 0.55, Math.PI * 0.9), cx, cy - ry * 0.55, cz - rz * 0.15, 1, 1, 0.9); // open hair over the back
  } else {
    if (L.age === 3) { // an old man: bald on top, a grey ring of hair round the back and over the ears
      put(new THREE.SphereGeometry(1, 18, 10, Math.PI * 0.35, Math.PI * 1.3, Math.PI * 0.3, Math.PI * 0.3), cx, cy - ry * 0.02, cz - rz * 0.02, rx * 1.06, ry * 1.04, rz * 1.1);
    } else {
    put(new THREE.SphereGeometry(1, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), cx, cy + ry * 0.05, cz - rz * 0.05, rx * 1.08, ry * (L.hair === 2 ? 1.18 : 1.02), rz * 1.12);
    put(new THREE.SphereGeometry(1, 18, 10, Math.PI * 0.62, Math.PI * 0.76, Math.PI * 0.45, Math.PI * 0.27), cx, cy - ry * 0.05, cz - rz * 0.02, rx * 1.07, ry * 1.05, rz * 1.12); // short at the back, down to the nape
    put(new THREE.BoxGeometry(rx * 1.9, ry * 0.3, rz * 0.5), cx, cy + ry * 0.35, cz + rz * 0.72); // the front fringe line
    }
    if (L.mu) put(new THREE.BoxGeometry(0.048, 0.011, 0.016), cx, cy - ry * 0.52, cz + rz * 0.98);
    if (L.beard) put(new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), cx, cy - ry * 0.35, cz + rz * 0.12, rx * 1.02, ry * 0.95, rz * 1.02);
  }
  const one = mergeGeometries(parts, false); // all of it in one piece: one draw instead of four or five
  for (const geo of one ? [one] : parts) {
    const n = geo.attributes.position.count; const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = hi; sw[i * 4] = 1; }
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    const h = new THREE.SkinnedMesh(geo, m); h.bind(body.skeleton, body.bindMatrix); h.position.copy(body.position); h.quaternion.copy(body.quaternion); h.scale.copy(body.scale); h.frustumCulled = false; h.castShadow = true; body.parent.add(h);
  }
}

function retarget(srcScene0, clip, tgtScene0) {
  const src = srcScene0.clone(true), tgt = skelClone(tgtScene0); src.updateMatrixWorld(true); tgt.updateMatrixWorld(true);
  const sB = {}, tB = {}; src.traverse(o => { sB[o.name] = o; }); tgt.traverse(o => { if (o.isBone) tB[o.name] = o; });
  const names = []; tgt.traverse(o => { if (o.isBone && sB[o.name]) names.push(o.name); }); // parents before children
  const q = new THREE.Quaternion(), Qs0 = {}, Qt0 = {}; for (const n of names) { Qs0[n] = sB[n].getWorldQuaternion(new THREE.Quaternion()).invert(); Qt0[n] = tB[n].getWorldQuaternion(new THREE.Quaternion()); }
  const parQ = {}; for (const n of names) { const p = tB[n].parent; parQ[n] = p ? p.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion(); }
  const mixer = new THREE.AnimationMixer(src); const act = mixer.clipAction(clip); act.play();
  const fps = 30, N = Math.max(2, Math.round(clip.duration * fps) + 1); const times = new Float32Array(N); const vals = {}; for (const n of names) vals[n] = new Float32Array(N * 4); const pv = new Float32Array(N * 3);
  const W = {}, tmp = new THREE.Vector3(), pInv = new THREE.Matrix4();
  for (let i = 0; i < N; i++) {
    const t = Math.min(clip.duration, i / fps); times[i] = t; mixer.setTime(t); src.updateMatrixWorld(true);
    for (const n of names) {
      const ws = sB[n].getWorldQuaternion(q).clone(); const wt = ws.multiply(Qs0[n]).multiply(Qt0[n]); W[n] = wt;
      const pn = tB[n].parent?.name; const pw = W[pn] || parQ[n]; const loc = pw.clone().invert().multiply(wt);
      vals[n].set([loc.x, loc.y, loc.z, loc.w], i * 4);
    }
    if (sB.pelvis && tB.pelvis) { sB.pelvis.getWorldPosition(tmp); const par = tB.pelvis.parent; par.updateMatrixWorld(true); pInv.copy(par.matrixWorld).invert(); tmp.applyMatrix4(pInv); pv.set([tmp.x, tmp.y, tmp.z], i * 3); }
  }
  const tracks = names.map(n => new THREE.QuaternionKeyframeTrack(n + '.quaternion', times, vals[n]));
  if (sB.pelvis && tB.pelvis) tracks.push(new THREE.VectorKeyframeTrack('pelvis.position', times, pv));
  return new THREE.AnimationClip(clip.name, clip.duration, tracks);
}


// ================= the people (Quaternius "Animated Men" and "Animated Women", CC0) =================
// Six stylised low-poly people that share one look and one set of animations. The game dresses them:
// every cloth part has its own material, so the shirt, the trousers, the skin and the hair take the player's
// own colours, and a real mundu, saree or kameez hangs from the hips and swings with the legs.
const Q = { ready: false, loading: null, src: {}, clips: {}, info: {}, veh: {} };
// a pack vehicle, turned so it faces +z, standing on the ground, scaled to a real length; paint(name -> colour) recolours its parts
export function qVehicle(name, len, paint = {}, yaw = 0) {
  const src = Q.veh[name]; if (!src) return null;
  const inner = src.clone(true); const g = new THREE.Group(); const piv = new THREE.Group(); piv.rotation.y = yaw; piv.add(inner); g.add(piv);
  g.updateMatrixWorld(true); let box = new THREE.Box3().setFromObject(piv); let sz = box.getSize(new THREE.Vector3());
  if (sz.x > sz.z) { piv.rotation.y += Math.PI / 2; g.updateMatrixWorld(true); box = new THREE.Box3().setFromObject(piv); sz = box.getSize(new THREE.Vector3()); } // long side along z
  const k = len / Math.max(sz.z, 0.001); piv.scale.setScalar(k); g.updateMatrixWorld(true); box.setFromObject(piv); const c = box.getCenter(new THREE.Vector3());
  piv.position.set(-c.x, -box.min.y, -c.z);
  inner.traverse(o => { if (!o.isMesh) return; o.castShadow = true; const mats = Array.isArray(o.material) ? o.material : [o.material]; const out = mats.map(m => { const pc = paint[m.name]; const nm = lam({ color: pc ? new THREE.Color(pc) : m.color, map: m.map || null }); nm.name = m.name; return nm; }); o.material = Array.isArray(o.material) ? out : out[0]; });
  return g;
}
const QFILES = { m_shirt: 'm', m_tee: 'm', m_long: 'm', f_casual: 'f', f_dress: 'f', f_alt: 'f' };
function loadQ(base) {
  if (Q.loading) return Q.loading;
  const L = new GLTFLoader(); const get = u => new Promise((res, rej) => L.load(base + 'q/' + u + '.glb?v=20261225a', res, undefined, rej));
  // vehicles from the Quaternius packs (CC0): the city bus and school bus, cars
  const getV = u => new Promise(res => L.load(base + 'v/' + u + '.glb?v=20261225a', g => res(g), undefined, () => res(null)));
  const vehP = Promise.all(['Bus', 'SchoolBus', 'SimpleCarHigh', 'SimpleCarShort', 'BasicCar'].map(n => getV(n).then(g => { if (g) Q.veh[n] = g.scene; })));
  Q.loading = Promise.all([vehP, ...Object.keys(QFILES).map(k => get(k).then(g => [k, g]))]).then(([, ...list]) => {
    for (const [k, g] of list) {
      Q.src[k] = g.scene;
      if (g.animations.length) { // a clip that leaves a bone out (the women's idle has no right upper arm) would leave it in the
        // T-pose; give every clip a still key for each bone the other clips move, at the pose the file stands in
        const rest = {}; g.scene.traverse(o => { if (o.isBone) rest[o.name] = o.quaternion.clone(); });
        const used = new Set(); for (const c of g.animations) for (const t of c.tracks) if (t.name.endsWith('.quaternion')) used.add(t.name);
        for (const c of g.animations) { const has = new Set(c.tracks.map(t => t.name)); for (const n of used) if (!has.has(n)) { const b = n.slice(0, -11); const other = g.animations.find(x => x !== c && x.tracks.some(t => t.name === n) && /Idle|Standing/.test(x.name)) || g.animations.find(x => x.tracks.some(t => t.name === n)); const tr = other.tracks.find(t => t.name === n); const q = rest[b] && c.name !== 'Idle' ? rest[b].toArray() : Array.from(tr.values.slice(0, 4)); c.tracks.push(new THREE.QuaternionKeyframeTrack(n, [0], q)); } }
        Q.clips[QFILES[k]] = Object.fromEntries(g.animations.map(c => [c.name, c])); }
      // measure each person once: height, hips, so clothes and mundu fit and everyone stands at a real height
      g.scene.updateMatrixWorld(true); const v = new THREE.Vector3(); let hips = null;
      g.scene.traverse(o => { if (o.isBone && o.name === 'Hips') hips = o; if (o.isSkinnedMesh) o.skeleton.pose(); }); g.scene.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(g.scene, true);
      const H = box.max.y - box.min.y; const hy = hips ? hips.getWorldPosition(v).y : H * 0.53;
      Q.info[k] = { H, minY: box.min.y, hipY: hy, hipR: 0, };
      { const c = hips ? hips.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(); let fz = 0, fn = 0;
        g.scene.traverse(o => { if (!o.isSkinnedMesh) return; const p = o.geometry.attributes.position, bp = new Float32Array(p.count * 3);
          for (let i = 0; i < p.count; i++) { o.getVertexPosition(i, v); v.applyMatrix4(o.matrixWorld); bp[i * 3] = (v.x - c.x) / H; bp[i * 3 + 1] = (v.y - box.min.y) / H; bp[i * 3 + 2] = (v.z - c.z) / H; if (/Shoes/.test(o.material?.name || '') && (v.y - box.min.y) / H < 0.06) { fz += bp[i * 3 + 2]; fn++; } }
          o.geometry.setAttribute('bp', new THREE.BufferAttribute(bp, 3)); });
        if (fn && fz / fn < 0) g.scene.traverse(o => { if (o.isSkinnedMesh) { const a = o.geometry.attributes.bp.array; for (let i = 0; i < a.length; i += 3) { a[i + 2] *= -1; a[i] *= -1; } } }); }
      // how wide the hips are, from the trouser cloth around hip height
      g.scene.traverse(o => { if (o.isSkinnedMesh && /Pants|Dress/.test(o.material?.name || '')) { const p = o.geometry.attributes.position; let r = 0; const c = hips ? hips.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(); for (let i = 0; i < p.count; i++) { o.getVertexPosition(i, v); v.applyMatrix4(o.matrixWorld); if (Math.abs(v.y - hy) < H * 0.05) r = Math.max(r, Math.hypot(v.x - c.x, (v.z - c.z) / 0.86)); } Q.info[k].hipR = Math.max(Q.info[k].hipR, r); } });
    }
    Q.ready = !!(Q.clips.m && Q.clips.f); return Q.ready;
  }).catch(e => { console.warn('people models', e); return false; });
  return Q.loading;
}
function qModelFor(L) {
  const T = TOPS[L.top] || TOPS[0], B = BOTTOMS[L.bot] || BOTTOMS[0], k = T.kind;
  if (L.sx === 1) return k === 'saree' || k === 'purdah' || B.skirt ? 'f_dress' : k === 'wtop' ? 'f_alt' : 'f_casual';
  if (k === 'kurta' || k === 'jersey') return 'm_long';
  if ((k === 'tee') && (B.pants === 'shorts')) return 'm_tee';
  if (k === 'tee') return 'm_shirt';
  return 'm_shirt';
}
const QVC = lam({ vertexColors: true }); QVC.name = 'qPeople';
QVC.onBeforeCompile = sh => {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 bp; attribute vec2 pat; attribute vec3 c2; attribute vec3 c3; varying vec3 vBp; varying vec2 vPat; varying vec3 vC2; varying vec3 vC3;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\n vBp = bp; vPat = pat; vC2 = c2; vC3 = c3;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBp; varying vec2 vPat; varying vec3 vC2; varying vec3 vC3;')
    .replace('#include <color_fragment>', `#include <color_fragment>
  { float id = floor(vPat.x + 0.5); float hy = vPat.y; float x = vBp.x, y = vBp.y, z = vBp.z; vec3 col = diffuseColor.rgb;
    if (id == 1.0) { float u = x + 0.6 * z; float a = step(0.5, fract(u / 0.032)), b = step(0.5, fract(y / 0.032));
      col = mix(col, mix(col, vC2, 0.55), max(a, b)); col = mix(col, vC2, a * b * 0.6);
      float ln = max(step(0.93, fract(u / 0.096)), step(0.93, fract(y / 0.096))); col = mix(col, vC3, ln * 0.85); }
    else if (id == 2.0) { if (y < hy + 0.02) col = vC2; else if (y < 0.84) {
      if (z > 0.0) { float d = abs(x - (-0.1 + (y - hy) * 0.62)); if (d < 0.062) col = d > 0.049 ? vC3 : vC2; }
      else if (x > -0.012) col = x < 0.012 ? vC3 : vC2; } }
    else if (id == 3.0 && y > hy) { float ax = abs(x);
      if ((z > 0.02 && abs(y - (0.685 + 3.2 * x * x)) < 0.034) || (y > 0.8 && ax > 0.05 && ax < 0.13) || (z < -0.035 && ax > 0.045 && ax < 0.095 && y > hy + 0.05)) col = vC2; }
    else if (id == 4.0) { if (y > 0.29) col = vC2; }
    else if (id == 5.0) { if (abs(x) < 0.12 && y > 0.05 && y < hy + 0.03) col = vC2; }
    diffuseColor.rgb = col; }`);
};
QVC.customProgramCacheKey = () => 'qPeople2';
// ---------- the toon head: a big round friendly face, built once per kind of person and shared ----------
// skull, jaw, ears, nose, mouth, brows, hair and extras are one painted piece (one draw); the eyes are a second piece so
// they can blink; a thin dark shell gives the head the same ink outline as the body
const TOONH = new Map(); let THM = null;
const thMats = () => THM || (THM = { m: lam({ vertexColors: true, side: THREE.DoubleSide }), e: lam({ vertexColors: true }), ink: new THREE.MeshBasicMaterial({ color: '#2a1d14', side: THREE.BackSide }) });
const _thM = new THREE.Matrix4(), _thQ = new THREE.Quaternion(), _thO = new THREE.Vector3(), _thU = new THREE.Vector3(0, 1, 0);
function thPart(list, geo, col, pos, rot, scl, face) {
  const g = geo.index ? geo : geo; const q = face ? (() => { _thM.lookAt(new THREE.Vector3(...pos), _thO, _thU); return new THREE.Quaternion().setFromRotationMatrix(_thM); })() : new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot || [0, 0, 0])));
  if (face && rot) q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)));
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...pos), q, new THREE.Vector3(...(scl || [1, 1, 1]))));
  const n = g.attributes.position.count, a = new Float32Array(n * 3), c = new THREE.Color(col); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); list.push(g); }
const onS = (x, y, z, r) => { const l = Math.hypot(x, y, z); return [x / l * r, y / l * r, z / l * r]; };
export const TOON_R = { adult: 0.172, kid: 0.2 };
function toonHeadKey(L, T) { return [L.sx, L.age, L.sk, L.hair, L.mu, L.beard, L.gl, T.kind, T.sc || T.c, L.ex | 0].join('|'); }
function toonHead(L, T) {
  const key = toonHeadKey(L, T); if (TOONH.has(key)) return TOONH.get(key);
  const kid = L.age === 0, F = L.sx === 1, R = kid ? TOON_R.kid : TOON_R.adult, k = T.kind;
  const skin = new THREE.Color(SKIN[L.sk] || SKIN[2]), sk2 = skin.clone().multiplyScalar(0.9), hair = new THREE.Color(L.age === 3 ? '#cfc9c0' : L.age === 2 ? '#2b221c' : '#18110d');
  const blush = skin.clone().lerp(new THREE.Color('#ef8b7c'), 0.38), lip = skin.clone().lerp(new THREE.Color('#7a2a22'), 0.75);
  const P = [], S = (r, w = 18, h = 12, ...a) => new THREE.SphereGeometry(r, w, h, ...a);
  // the face
  thPart(P, S(R, 26, 18), skin, [0, 0, 0], null, [1, 1.03, 0.98]);
  thPart(P, S(R * 0.8, 20, 12), skin, [0, -R * 0.3, R * 0.1], null, [1.04, 0.8, 0.92]);
  for (const sd of [-1, 1]) { thPart(P, S(R * 0.2, 10, 8), sk2, [sd * R * 0.97, -R * 0.06, R * 0.02], null, [0.45, 1, 0.75]); }
  thPart(P, S(R * 0.1, 10, 8), sk2, onS(0, -0.15, 1, R * 0.985), null, [0.9, 0.78, 0.8], true);
  if (F || kid) for (const sd of [-1, 1]) thPart(P, S(R * 0.11, 10, 6), blush, onS(sd * 0.56, -0.22, 0.8, R * 0.965), null, [1.2, 0.75, 0.3], true);
  // the mouth: a smile, or a big open laugh for some (decided per kind of person, so a crowd has both)
  const ex = (L.sk + L.hair + L.top + (L.age | 0) * 3) % 3;
  if (ex === 0) { const sm = new THREE.TorusGeometry(R * 0.15, R * 0.027, 6, 14, Math.PI * 0.78); thPart(P, sm, lip, onS(0, -0.38, 0.92, R * 1.0), [0, 0, -Math.PI / 2 - Math.PI * 0.39], null, true); }
  else { thPart(P, S(R * 0.13, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), '#6e1f1f', onS(0, -0.37, 0.93, R * 1.0), null, [1.2, 0.9, 0.35], true);
    thPart(P, new THREE.BoxGeometry(R * 0.24, R * 0.045, R * 0.04), '#fbf7ee', onS(0, -0.385, 0.92, R * 1.012), null, null, true);
    if (ex === 2) thPart(P, S(R * 0.06, 8, 6), '#d9675d', onS(0, -0.45, 0.89, R * 0.985), null, [1.2, 0.6, 0.4], true); }
  // brows
  for (const sd of [-1, 1]) thPart(P, new THREE.BoxGeometry(R * 0.27, R * (F ? 0.035 : 0.06), R * 0.05), hair, onS(sd * 0.36, 0.29, 0.89, R * 1.0), [0, 0, sd * (F ? 0.1 : 0.06)], null, true);
  // hair
  const st = L.hair | 0;
  if (k === 'purdah') { const sc = new THREE.Color(T.sc || T.c); thPart(P, S(R * 1.14, 26, 18, Math.PI / 2 + 0.78, Math.PI * 2 - 1.56, 0, Math.PI * 0.86), sc, [0, R * 0.02, -R * 0.02], null, [1, 1.06, 1.02]); thPart(P, S(R * 0.95, 20, 10, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), sc, [0, -R * 0.55, -R * 0.08], null, [1.15, 1.1, 1.05]); }
  else if (F) {
    thPart(P, S(R * 1.07, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), hair, [0, R * 0.02, -R * 0.02], [-0.22, 0, 0]);
    thPart(P, S(R * 0.5, 14, 10), hair, [0, R * 0.62, R * 0.42], [0, 0, 0], [1.7, 0.5, 0.7]); // the fringe, parted in the middle
    for (const sd of [-1, 1]) thPart(P, S(R * 0.4, 12, 10), hair, [sd * R * 0.86, -R * 0.25, -R * 0.08], null, [0.42, 1.25, 0.65]);
    if (kid) { for (const sd of [-1, 1]) { thPart(P, S(R * 0.33, 12, 10), hair, [sd * R * 1.02, R * 0.12, -R * 0.42], [0, 0, sd * 0.5], [0.55, 1.1, 0.55]); thPart(P, S(R * 0.12, 8, 6), '#e63e6d', [sd * R * 0.93, R * 0.38, -R * 0.36], null, [1.3, 0.8, 1]); } }
    else { thPart(P, S(R * 0.96, 20, 12), hair, [0, -R * 0.42, -R * 0.4], null, [1.02, 1.45, 0.62]);
      if (st === 1) { thPart(P, S(R * 0.4, 14, 10), hair, [0, R * 0.05, -R * 1.02]); for (let i = 0; i < 7; i++) { const a = -1.1 + i * 0.37; thPart(P, S(R * 0.07, 6, 5), '#fffdf2', [Math.sin(a) * R * 0.45, R * 0.05 + Math.cos(a) * R * 0.2, -R * 1.12]); } } // a bun with a jasmine string round it
      else thPart(P, S(R * 0.28, 12, 10), hair, [0, -R * 1.55, -R * 0.55], null, [0.85, 1.7, 0.8]); }
  } else if (L.age === 3 && st !== 0) {
    thPart(P, S(R * 1.05, 24, 8, Math.PI * 0.9, Math.PI * 1.2, Math.PI * 0.36, Math.PI * 0.26), hair, [0, 0, 0]); // a fringe of grey round the back, bald on top
  } else {
    thPart(P, S(R * 1.065, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.47), hair, [0, R * 0.03, -R * 0.03], [-0.34, 0, 0]);
    if (st === 2) for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; thPart(P, S(R * 0.26, 10, 8), hair, onS(Math.cos(a) * 0.55, 0.85, Math.sin(a) * 0.55 - 0.1, R * 0.98)); } // curly
    else thPart(P, S(R * 0.45, 14, 10), hair, [R * (st ? -0.18 : 0.14), R * 0.8, R * 0.5], [0.2, 0, st ? -0.25 : 0.25], [1.45, 0.55, 0.85]); // a side-swept quiff
  }
  if (L.mu || L.beard) for (const sd of [-1, 1]) thPart(P, S(R * 0.13, 10, 6), hair, onS(sd * 0.11, -0.27, 0.95, R * 0.975), [0, 0, -sd * 0.28], [1.35, 0.5, 0.55], true);
  if (L.beard) thPart(P, S(R * 0.84, 20, 10, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48), hair, [0, -R * 0.24, R * 0.05], null, [1.08, 1, 1]);
  if (L.gl) { for (const sd of [-1, 1]) thPart(P, new THREE.TorusGeometry(R * 0.17, R * 0.022, 6, 16), '#141414', onS(sd * 0.37, 0.03, 0.93, R * 1.06), null, null, true); thPart(P, new THREE.BoxGeometry(R * 0.2, R * 0.03, R * 0.03), '#141414', [0, R * 0.08, R * 1.04]); }
  if (F && k !== 'purdah') thPart(P, S(R * 0.045, 8, 6), '#b3122e', onS(0, 0.4, 0.92, R * 1.0), null, [1, 1.25, 0.4], true); // pottu
  const main = mergeGeometries(P, false); P.forEach(g => g.dispose());
  // the eyes, drawn about their own height so a blink squashes them where they are
  const E = [], ey = R * 0.04;
  for (const sd of [-1, 1]) { const p = onS(sd * 0.37, 0.04, 0.93, R * 0.975); p[1] -= ey; const eg = [];
    thPart(eg, S(R * (F || kid ? 0.215 : 0.2), 16, 12), '#ffffff', [0, 0, 0], null, [0.8, 1, 0.34]);
    thPart(eg, S(R * 0.135, 12, 8), '#24150e', [sd * -R * 0.01, -R * 0.012, R * 0.05], null, [0.92, 1, 0.32]);
    thPart(eg, S(R * 0.038, 6, 5), '#ffffff', [R * 0.035, R * 0.045, R * 0.085]);
    if (F) thPart(eg, new THREE.BoxGeometry(R * 0.3, R * 0.04, R * 0.03), '#1a1210', [sd * R * 0.03, R * 0.19, R * 0.03], [0, 0, -sd * 0.18]);
    const one = mergeGeometries(eg, false); eg.forEach(g => g.dispose()); _thM.lookAt(new THREE.Vector3(p[0], p[1] + ey, p[2]), _thO, _thU); one.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromRotationMatrix(_thM), new THREE.Vector3(1, 1, 1))); E.push(one); }
  const eyes = mergeGeometries(E, false); E.forEach(g => g.dispose());
  const ink = new THREE.SphereGeometry(R * 1.045, 20, 14); ink.scale(1.02, 1.07, 1.0);
  const hel = new THREE.SphereGeometry(R * 1.22, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.6);
  const out = { main, eyes, ink, hel, R, ey }; TOONH.set(key, out); return out;
}
function addToonHead(g, model, bones, L, T, u) {
  const head = bones['Head']; if (!head) return;
  model.updateMatrixWorld(true); const hp = head.getWorldPosition(new THREE.Vector3()); const hinv = head.matrixWorld.clone().invert(); const hs = head.getWorldScale(new THREE.Vector3()); const hq = head.getWorldQuaternion(new THREE.Quaternion()).invert();
  const H = toonHead(L, T), M = thMats(); const grp = new THREE.Group();
  const kid = L.age === 0; grp.position.set(hp.x, hp.y + (kid ? 0.15 : 0.13), hp.z + 0.012).applyMatrix4(hinv); grp.quaternion.copy(hq); grp.scale.setScalar(1 / (hs.x || 1)); head.add(grp);
  const m = new THREE.Mesh(H.main, M.m); m.castShadow = true; m.frustumCulled = false; grp.add(m);
  const e = new THREE.Mesh(H.eyes, M.e); e.position.y = H.ey; e.frustumCulled = false; grp.add(e);
  const ink = new THREE.Mesh(H.ink, M.ink); ink.userData.ink = true; ink.frustumCulled = false; ink.raycast = () => { }; grp.add(ink);
  u.eyes = e; u.toonHead = grp; u.blinkAt = Math.random() * 4;
  const hm = new THREE.Mesh(H.hel, qmat(new THREE.Color('#c62828'))); hm.position.y = H.R * 0.05; hm.visible = false; grp.add(hm); u.extra = { helmet: [hm] };
}
// the model's own head (and its hair, eyes and brows) folds away inside the toon head
function foldHead(mg, skel) {
  const hi = skel.bones.findIndex(b => b.name === 'Head'); if (hi < 0) return; const si = mg.attributes.skinIndex.array, sw = mg.attributes.skinWeight.array, p = mg.attributes.position;
  const sel = []; let cx = 0, cy = 0, cz = 0; for (let i = 0; i < p.count; i++) { let w = 0; for (let c = 0; c < 4; c++) if (si[i * 4 + c] === hi) w += sw[i * 4 + c]; if (w > 0.5) { sel.push(i); cx += p.getX(i); cy += p.getY(i); cz += p.getZ(i); } }
  if (!sel.length) return; cx /= sel.length; cy /= sel.length; cz /= sel.length; for (const i of sel) p.setXYZ(i, cx, cy, cz); p.needsUpdate = true; }
export const TOON_HEADS = { on: true };
const QINK = new Map(); function qInk(w) { const k = w.toFixed(5); if (!QINK.has(k)) { const m = new THREE.MeshBasicMaterial({ color: '#2a1d14', side: THREE.BackSide }); m.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += normalize(normal) * ' + w.toFixed(6) + ';'); }; m.customProgramCacheKey = () => 'qink' + k; QINK.set(k, m); } return QINK.get(k); }
const QM = new Map(); const qmat = (c, o = {}) => { const key = (c.getHexString ? c.getHexString() : c) + JSON.stringify(o); if (!QM.has(key)) QM.set(key, lam({ color: c, ...o })); return QM.get(key); };
export function makeQCharacter(L0) {
  const L = normLook(L0); const key = qModelFor(L); const sx = QFILES[key]; const info = Q.info[key];
  const T = TOPS[L.top] || TOPS[0], B = BOTTOMS[L.bot] || BOTTOMS[0], F = FEET[L.ft] || FEET[0], k = T.kind;
  const g = new THREE.Group(); const model = skelClone(Q.src[key]); g.add(model);
  const S = (L.sx ? 1.62 : 1.72) / info.H; model.scale.multiplyScalar(S); model.position.y = -info.minY * S;
  const skin = new THREE.Color(SKIN[L.sk] || SKIN[2]), hair = new THREE.Color(L.age === 3 ? '#c9c4bc' : '#1d1612');
  const top = new THREE.Color(T.c), low = new THREE.Color(B.c);
  const wrap = B.mundu || k === 'saree' || k === 'purdah' || B.skirt;
  const lowC = B.mundu ? new THREE.Color(B.mundu === 'lungi' ? '#2a6f97' : B.mundu === 'kaavi' ? '#c9662a' : '#f4f1e6') : k === 'saree' ? new THREE.Color(T.c) : k === 'purdah' ? new THREE.Color(T.c) : k === 'churidar' ? new THREE.Color(T.dup || '#f3efe6') : low;
  const bones = {};
  model.traverse(o => {
    if (o.isBone) bones[o.name] = o;
    if (!o.isMesh) return; o.castShadow = true; o.frustumCulled = false;
    const n = o.material?.name || ''; o.userData.mname = n;
    let c = null;
    if (/^Skin/.test(n)) c = skin; else if (/Hair|Eyebrows/.test(n)) c = hair; else if (/Eyes/.test(n)) c = null;
    else if (n === 'Shirt2' || n === 'Jacket' || n === 'LightJacket') c = k === 'tee' ? top : top; else if (n === 'Shirt') c = key === 'm_shirt' && k === 'shirt' ? top.clone().multiplyScalar(0.9) : top;
    else if (n === 'Dress') c = k === 'saree' ? new THREE.Color(T.bl || T.c) : k === 'purdah' ? new THREE.Color(T.c) : B.skirt ? top : top;
    else if (n === 'Pants') c = lowC; else if (/Shoes/.test(n)) c = F.c ? new THREE.Color(F.c) : skin; else if (/Socks/.test(n)) c = F.c ? new THREE.Color('#e9e6dd') : skin;
    if (c) o.material = qmat(c); else o.material = qmat(new THREE.Color('#1a1210'));
    if (T.pat && n === 'Shirt') o.material = qmat(new THREE.Color(T.pat[1]).lerp(top, 0.4)); // a check shirt: the inner panel in its lighter stripe colour
  });
  // how each outfit is worn, painted on the body: the mundu or saree covers the legs (so nothing pokes through the cloth),
  // the kameez reaches the knee over the churidar, the saree's pallu crosses the blouse to the left shoulder and hangs down
  // the back, the churidar's shawl lies across the chest and over both shoulders, the belt matches what is worn
  const hy = (info.hipY - info.minY) / info.H, bord = new THREE.Color(T.bd || '#d4a52a'), dupC = new THREE.Color(T.dup || '#f3efe6');
  const beltC = wrap || k === 'churidar' ? lowC : new THREE.Color('#3a2618'); const chkA = new THREE.Color(T.pat ? T.pat[0] : T.c), chkB = T.pat ? new THREE.Color(T.pat[0]).lerp(new THREE.Color(T.pat[1]), 0.55) : chkA, chkC = T.pat ? new THREE.Color(T.pat[2]) : chkA;
  // per part: the base colour, and a rule the shader draws per pixel in body space (so bands and checks stay crisp):
  // 1 checks, 2 saree with pallu, 3 churidar shawl, 4 churidar legs, 5 bare legs under a wrap
  const part = (n, c) => {
    if (k === 'churidar' && /Pants/.test(n)) return [dupC, 4, top, top];
    if (k === 'churidar' && /^Skin/.test(n)) return [c, 5, dupC, dupC];
    if (wrap && /^Skin/.test(n)) return [c, 5, lowC, lowC];
    if (k === 'shirt' && /Shirt/.test(n)) return T.pat ? [chkA, 1, new THREE.Color(T.pat[1]), chkC] : [top, 0, top, top];
    if (k === 'saree' && /Dress/.test(n)) return [c, 2, lowC, bord];
    if (k === 'churidar' && /Shirt|Dress/.test(n)) return [c, 3, dupC, dupC];
    return [c, 0, c, c]; };
  const EYE = new THREE.Color('#1a1210');
  const dress = (n, x, y, z, c) => (/Hair2|Eyes/.test(n) && y < 0.78) ? beltC : (/Shoes|Socks/.test(n) && y > 0.85) ? EYE : c; // the belt and buckle match the cloth; some models keep the eyes in the shoe colour
  // all the cloth parts become one piece with the colours painted on its corners: one draw per person instead of eight
  { const meshes = []; model.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); });
    if (meshes.length > 1) { const geos = meshes.map(o => { const g2 = new THREE.BufferGeometry(); for (const a of ['position', 'normal', 'skinIndex', 'skinWeight', 'bp']) if (o.geometry.attributes[a]) g2.setAttribute(a, o.geometry.attributes[a]); g2.setIndex(o.geometry.index);
      const n = g2.attributes.position.count, c0 = o.material.color || new THREE.Color('#888'), nm = o.userData.mname || ''; const [c, id, c2, c3] = part(nm, c0);
      const arr = new Float32Array(n * 3), pa = new Float32Array(n * 2), a2 = new Float32Array(n * 3), a3 = new Float32Array(n * 3), bp = g2.attributes.bp;
      if (!bp) g2.setAttribute('bp', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      for (let i = 0; i < n; i++) { const cc = bp ? dress(nm, bp.getX(i), bp.getY(i), bp.getZ(i), c) : c; arr.set([cc.r, cc.g, cc.b], i * 3); pa.set([id, hy], i * 2); a2.set([c2.r, c2.g, c2.b], i * 3); a3.set([c3.r, c3.g, c3.b], i * 3); }
      g2.setAttribute('pat', new THREE.BufferAttribute(pa, 2)); g2.setAttribute('c2', new THREE.BufferAttribute(a2, 3)); g2.setAttribute('c3', new THREE.BufferAttribute(a3, 3)); g2.setAttribute('color', new THREE.BufferAttribute(arr, 3)); return g2; });
      const mg = mergeGeometries(geos, false);
      if (mg && TOON_HEADS.on) foldHead(mg, meshes[0].skeleton);
      if (mg) { const first = meshes[0]; const one = new THREE.SkinnedMesh(mg, QVC); one.bind(first.skeleton, first.bindMatrix); one.position.copy(first.position); one.quaternion.copy(first.quaternion); one.scale.copy(first.scale); one.castShadow = true; one.frustumCulled = false; one.userData.noInk = true; const par = first.parent; par.add(one); for (const o of meshes) o.parent.remove(o);
        // its outline, as thick on screen as everyone else's even though the model is built at another scale
        g.updateMatrixWorld(true); const ws = one.getWorldScale(new THREE.Vector3()).x || 1; const ink = new THREE.SkinnedMesh(mg, qInk(0.013 / ws)); ink.bind(first.skeleton, first.bindMatrix); ink.position.copy(one.position); ink.quaternion.copy(one.quaternion); ink.scale.copy(one.scale); ink.frustumCulled = false; ink.userData.ink = true; ink.raycast = () => { }; par.add(ink); } } }
  // the names the rest of the game uses for bones
  const al = { pelvis: 'Hips', thigh_l: 'UpperLegL', calf_l: 'LowerLegL', foot_l: 'FootL', thigh_r: 'UpperLegR', calf_r: 'LowerLegR', foot_r: 'FootR', hand_r: 'PalmR', Head: 'Head', spine_03: 'Torso' };
  for (const [a, b] of Object.entries(al)) if (bones[b]) bones[a] = bones[b];
  const u = g.userData; u.rig = true; u.q = true; u.look = L; u.age = L.age; u.bones = bones; u.model = model; u.skirts = [];
  const dummy = () => new THREE.Object3D(); u.legs = [dummy(), dummy()]; u.shins = [dummy(), dummy()]; u.arms = [dummy(), dummy()]; u.fore = [dummy(), dummy()]; u.hips = dummy(); u.handR = bones['PalmR'];
  // the mundu, saree, pavada or purdah: real cloth from the waist down, swinging with the legs
  const hipY = info.hipY * S + model.position.y, hipR = Math.min(0.155, Math.max(0.115, info.hipR * S + 0.012));
  let sk = null;
  if (B.mundu) sk = makeMundu(B.mundu, L.md);
  else if (k === 'saree') sk = makeSkirt(matT('saree-' + L.top, sareeTex(T.c, T.bd), { side: THREE.DoubleSide }), 0.98, 0.2, 0.27, false, 26);
  else if (k === 'purdah') sk = makeSkirt(qmat(new THREE.Color(T.c), { side: THREE.DoubleSide }), 0.98, 0.21, 0.3, false, 22);
  else if (B.skirt) sk = makeSkirt(mat(B.c, { side: THREE.DoubleSide }), 0.9, 0.2, 0.27, false, 22);
  else if (k === 'churidar' || k === 'kurta') sk = makeSkirt(qmat(top, { side: THREE.DoubleSide }), 0.5, 0.205, 0.23, true, 18); // the kameez or kurta falls to the knee
  if (sk) { const s = hipR / 0.215; const len = sk.userData.len; const want = (k === 'churidar' || k === 'kurta') ? Math.min(len, hipY * 0.6) : hipY + 0.1 - 0.07; sk.scale.set(s, want / len, s); sk.userData.s0 = s; sk.position.y = hipY + ((k === 'churidar' || k === 'kurta') ? 0.14 : 0.1); sk.userData.give = 0.7; sk.userData.cap = 1.6; g.add(sk); u.skirts.push(sk); u.skirtMesh = sk; }
  u.tight = !sk || !!L.md;
  if (L.age === 0) g.scale.setScalar(0.66);
  // animations: idle, walk, run, sitting (also used at a steering wheel), clapping for a dance
  const mixer = new THREE.AnimationMixer(model); const acts = {}; const C = Q.clips[sx];
  for (const [a, c] of Object.entries({ idle: 'Idle', walk: 'Walk', run: 'Run', sprint: 'Run', sit: 'Sitting', drive: 'Sitting', talk: 'Idle', dance: 'Clapping', jump: 'Jump' })) if (C[c]) acts[a] = mixer.clipAction(C[c]);
  u.mixer = mixer; u.acts = acts; u.cur = null; u.spd = 0; u.lastP = new THREE.Vector3(); play(g, 'idle', 0); mixer.update(0);
  // extras go on after the first pose, so they take the head's animated size
  // a moustache, a beard, and a pottu or jasmine for women, tied to the head
  const head = bones['Head'];
  if (head) { model.updateMatrixWorld(true); const hp = head.getWorldPosition(new THREE.Vector3()); const hinv = head.matrixWorld.clone().invert(); const hs = head.getWorldScale(new THREE.Vector3()); const hq = head.getWorldQuaternion(new THREE.Quaternion()).invert();
    const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(hp.x + x, hp.y + y, hp.z + z).applyMatrix4(hinv); o.quaternion.copy(hq); o.scale.setScalar(1 / (hs.x || 1)); o.userData.base = o.scale.clone(); head.add(o); return o; };
    const neck = bones['Neck'];
    if (neck && (k === 'shirt' || k === 'kurta')) { const np = neck.getWorldPosition(new THREE.Vector3()), ninv = neck.matrixWorld.clone().invert(), ns = neck.getWorldScale(new THREE.Vector3()), nq = neck.getWorldQuaternion(new THREE.Quaternion()).invert();
      const cg = new THREE.CylinderGeometry(0.064, 0.086, 0.062, 14, 1, true, Math.PI * 0.16, Math.PI * 1.68); const cm = qmat(T.pat ? new THREE.Color(T.pat[2]) : top.clone().multiplyScalar(k === 'shirt' && top.getHSL({}).l > 0.85 ? 0.96 : 0.86), { side: THREE.DoubleSide });
      const o = new THREE.Mesh(cg, cm); const gp = model.getWorldPosition(new THREE.Vector3()); o.position.set(np.x, np.y - 0.012, np.z - 0.004).applyMatrix4(ninv); o.quaternion.copy(nq); o.scale.setScalar(1 / (ns.x || 1)); neck.add(o);
      if (k === 'shirt') for (const sd of [-1, 1]) { const lp = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.008, 0.055), cm); lp.position.set(np.x + sd * 0.034, np.y - 0.035, np.z + 0.055).applyMatrix4(ninv); lp.quaternion.copy(nq).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.9, 0, sd * 0.5))); lp.scale.setScalar(1 / (ns.x || 1)); neck.add(lp); } }
    const hm = qmat(hair);
    if (TOON_HEADS.on) addToonHead(g, model, bones, L, T, u); else {
    if (L.mu || L.beard) add(new THREE.BoxGeometry(0.06, 0.012, 0.02), hm, 0, 0.035, 0.105);
    if (L.beard) { const b = add(new THREE.SphereGeometry(0.085, 12, 8, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), hm, 0, 0.09, 0.02); b.scale.multiply(new THREE.Vector3(1, 1.1, 1.1)); }
    if (L.sx === 1 && k !== 'purdah') add(new THREE.SphereGeometry(0.008, 6, 5), qmat(new THREE.Color('#b3122e')), 0, 0.13, 0.108);
    if (k === 'purdah') { const sc = add(new THREE.SphereGeometry(0.125, 16, 12, Math.PI / 2 + 0.8, Math.PI * 2 - 1.6, 0, Math.PI * 0.8), qmat(new THREE.Color(T.sc || T.c), { side: THREE.DoubleSide }), 0, 0.09, -0.005); sc.scale.multiply(new THREE.Vector3(1, 1.1, 1.05)); }
    if (L.gl) { const gm = qmat(new THREE.Color('#0d0d0d')); add(new THREE.BoxGeometry(0.1, 0.022, 0.01), gm, 0, 0.1, 0.112); } }
  }
  if (L.age === 0) g.scale.setScalar(0.66);
  return g;
}

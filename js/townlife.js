// ================= TOWN LIFE: the town's day by the real Kerala clock =================
// From the Mannarkkad world bible: how many buses, autos, jeeps, pickups and school vans are out at each hour (IST),
// the morning school rush, the slow hot noon, the busy evening, the night thattukada and the monsoon. Plus the people
// who make the bus stand feel real: conductors calling out the route at the bay, the tea stall regulars with their
// glasses and the newspaper, autos waiting at the stand, students walking in groups, the evening crowd on the bridge.
// Walk close and you see what they're saying, in the town's own Malayalam (subtitle bubbles, no voice yet).
// Everything follows the clock, so every phone sees the same town. Only what's near you is drawn.
import { lam } from './gfx.js';
import { qVehicle } from './character.js';

const IST = 5.5 * 3600e3;
export const istH = (now = Date.now()) => ((((now + IST) / 3600e3) % 24) + 24) % 24;
// school days: not Sundays or Saturdays, not the Christmas break or the April-May summer holidays
export function schoolDay(now = Date.now()) {
  const d = new Date(now + IST), wd = d.getUTCDay(), m = d.getUTCMonth() + 1, day = d.getUTCDate();
  if (wd === 0 || wd === 6) return false; if ((m === 12 && day >= 21) || (m === 1 && day <= 1)) return false; if (m === 4 || m === 5) return false;
  return true;
}
const curve = (h, pts) => { // straight lines between [hour, value] points
  if (h <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (h <= pts[i][0]) { const [a, va] = pts[i - 1], [b, vb] = pts[i]; return va + (vb - va) * (h - a) / (b - a || 1); }
  return pts[pts.length - 1][1];
};
// the day matrix: 0..1 shares of each kind of traffic out on the road, and how many people at each gathering
const DAY = {
  bus: [[0, 0], [5.5, 0], [6.5, 0.4], [7.5, 0.8], [8.5, 1], [9.5, 0.8], [11, 0.6], [12, 0.5], [14.5, 0.5], [15.5, 0.8], [16.5, 1], [18.5, 0.9], [20, 0.6], [21.5, 0.35], [22.5, 0.1], [23.5, 0]],
  ksrtc: [[0, 0.2], [5, 0.2], [6.5, 0.6], [8.5, 1], [12, 0.6], [16.5, 1], [20, 0.6], [22, 0.5], [24, 0.2]], // one long-distance KSRTC still runs at night
  small: [[0, 0.1], [5, 0.1], [6.5, 0.4], [8.5, 1], [10, 0.8], [12, 0.6], [14.5, 0.55], [16.5, 1], [19, 0.9], [21, 0.5], [23, 0.2], [24, 0.1]],
  jeep: [[0, 0], [5.5, 0], [6.5, 0.6], [8, 1], [10, 0.6], [12, 0.3], [16, 0.6], [18, 0.5], [20, 0.1], [21, 0]], // milk, papers and Attappadi jeeps in the morning
  pickup: [[0, 0], [6, 0.2], [9, 0.5], [11, 1], [14.5, 1], [16, 0.4], [19, 0.2], [20, 0]], // banana and rubber loads at noon
  van: [[0, 0], [8, 0], [8.4, 1], [9.5, 1], [9.8, 0], [15.3, 0], [15.5, 1], [16.75, 1], [17, 0]],
  stand: [[0, 0.3], [6, 0.4], [8.5, 0.7], [12, 0.9], [15, 0.6], [17, 0.4], [20, 0.6], [22, 0.5], [24, 0.3]], // autos waiting at the stand
  tea: [[0, 2], [1, 0], [5.5, 0], [6, 2], [7, 5], [9, 6], [10.5, 3], [12, 2], [14.5, 2], [15.5, 4], [17, 6], [19, 6], [21, 7], [22.5, 5], [24, 2]], // the night crowd at the counter, like any town tea shop
  students: [[0, 0], [7.8, 0], [8.2, 1], [9.4, 1], [9.7, 0], [15.4, 0], [15.6, 1], [17, 1], [17.6, 0.3], [18.5, 0]],
  kids: [[0, 0], [9.5, 0], [10.5, 0.5], [12.5, 0.3], [15, 0.6], [17.5, 0.6], [18.5, 0]], // holidays: kids out playing, no uniform
  bridge: [[0, 0], [16.8, 0], [17.5, 4], [18.5, 6], [19.5, 5], [20.5, 1], [21, 0]],
  thattu: [[0, 3], [0.5, 0], [19, 0], [20, 6], [21.5, 9], [23, 6], [24, 3]],
};
export function slotName(h) {
  return h >= 7.5 && h < 9.5 ? 'morning' : h >= 12 && h < 14.5 ? 'noon' : h >= 15.5 && h < 18.5 ? 'evening' : h >= 18.5 && h < 20 ? 'dusk' : (h >= 20 && h < 23.5) ? 'night' : (h >= 23.5 || h < 5.5) ? 'late' : 'day';
}
export function plan(rain = 0, now = Date.now()) {
  const h = istH(now), P = { h, slot: slotName(h), rain: rain > 0.3, school: schoolDay(now) };
  for (const k in DAY) P[k] = curve(h, DAY[k]);
  if (!P.school) { P.van = 0; P.students = 0; } else P.kids = 0;
  if (P.rain) { P.small *= 0.7; P.bridge = 0; P.kids = 0; P.tea = Math.min(8, P.tea + 2); } // in the rain people crowd under the tea stall's tarp
  return P;
}

// ---------- what people say (from the world bible, section 5) ----------
const LINES = {
  conductor: [
    { t: d => `${d}, ${d}… കേറിക്കോ, കേറിക്കോ, ഇപ്പൊ എടുക്കും!` },
    { t: d => `${d}… ആരേലും ഇണ്ടോ?` },
    { t: () => 'അങ്ങട്ട് നീങ്ങി നിക്കിം, പിന്നില് സ്ഥലം ഇണ്ട്… ഇണ്ടെന്നേയ്!' },
    { t: () => 'ചില്ലറ ഇല്ലേ? അമ്പത് രൂപക്ക് ഞാനെവിടുന്ന് ബാക്കി തരാനാ മാഷേ?' },
    { t: () => 'കൺസഷൻ ഉള്ളോര് പിന്നിലേക്ക് പോട്ടെ, മുന്നിൽ തിരക്കാക്കല്ലേ മക്കളേ', when: P => P.school && (P.slot === 'morning' || P.slot === 'evening') },
    { t: () => 'മഴക്ക് ഷട്ടറ് താഴ്ത്തിക്കോളിം, സീറ്റ് നനഞ്ഞാൽ പിന്നെ എന്നെ പറയരുത്', when: P => P.rain },
    { t: () => 'അവസാന വണ്ടിയാ… ഇനി രാവിലെ ആറരക്കേ ഉള്ളൂ', when: P => P.h >= 20.5 },
  ],
  student: [
    { t: () => 'ടാ ഓട്, ഓട്! ആ ബസ് പോവ്വാ!', when: P => P.slot === 'morning' },
    { t: () => 'ഹോംവർക്ക് ചെയ്തോ? ഇല്ല. നീയോ? ഞാനും ഇല്ല.', when: P => P.h < 12 },
    { t: () => 'ഇന്ന് പി.ടി. പീരിയഡ് ഇണ്ടോ? മഴയാണെങ്കി ക്ലാസിലിരിക്കണ്ടി വരും', when: P => P.h < 12 },
    { t: () => 'ഒരു ലൈം, ഐസ് കൂടുതല്… കാശ് നാളെ തരാം ഇക്കാ', when: P => P.h >= 15 },
    { t: () => 'സെവൻസ് കാണാൻ പോണുണ്ടോ? ഞമ്മളെ ടീം ഇക്കൊല്ലം കപ്പടിക്കും', when: P => P.h >= 15 },
    { t: () => 'ഉമ്മാനോട് പറയല്ലേ, ഞാൻ ബേക്കറീല് കേറീന്ന്', when: P => P.h >= 15 },
    { t: () => 'അയ്യോ കുട എടുക്കാൻ മറന്ന്!', when: P => P.rain },
    { t: () => 'ടീച്ചർ വരണ്ണ്ട്, നേരെ നിക്ക്!', when: P => P.slot === 'morning' },
  ],
  kid: [
    { t: () => 'സെവൻസ് കാണാൻ പോണുണ്ടോ? ഞമ്മളെ ടീം ഇക്കൊല്ലം കപ്പടിക്കും' },
    { t: () => 'ഉമ്മാനോട് പറയല്ലേ, ഞാൻ ബേക്കറീല് കേറീന്ന്' },
    { t: () => 'ഒരു ലൈം, ഐസ് കൂടുതല്… കാശ് നാളെ തരാം ഇക്കാ' },
  ],
  tea: [
    { t: () => 'ഒരു ചായ… മധുരം കൊറച്ച്, കടുപ്പം കൂട്ടി' },
    { t: () => 'ഇന്നത്തെ പത്രം കണ്ടോ? …ഹാ, ഇനി എന്ത് പറയാനാ', when: P => P.h < 12 },
    { t: () => 'ഈ ചൂട് കണ്ടിട്ട് മഴ ഇപ്പൊന്നും വരും തോന്നണില്ല', when: P => P.h >= 11 && P.h < 16 && !P.rain },
    { t: () => 'നീ ഇപ്പൊ എവിടാ പണി? …ഗൾഫിലേക്ക് പോവാൻ നോക്കണ്ണ്ട്, വിസ ശരിയാവട്ടെ', when: P => P.h >= 15 },
    { t: () => 'കുന്തിപ്പുഴയില് വെള്ളം കൂടീട്ടുണ്ട്, പാലത്തിന്റെ അടുത്ത് പോണ്ട കുട്ട്യോളേ', when: P => P.rain },
    { t: () => 'പൂരത്തിന് ഇക്കൊല്ലം ആനേം മേളോം ഗംഭീരാവും ന്നാ കേട്ടത്', when: () => { const m = new Date(Date.now() + IST).getUTCMonth() + 1; return m === 2 || m === 3; } },
    { t: () => 'ചേട്ടാ, പഴംപൊരി ചൂടുള്ളതുണ്ടോ? …ഇപ്പൊ എടുത്തതാ, നോക്ക്', when: P => P.h >= 15 },
    { t: () => 'അട്ടപ്പാടീക്ക് ജീപ്പ് ഇപ്പൊ പോയോ? …ആ, അടുത്തത് പത്ത് മിനിറ്റ് കഴിഞ്ഞ്', when: P => P.h < 11 },
    { t: () => 'പറ്റ് ബുക്കില് എഴുതിക്കോ, ഒന്നാം തിയ്യതി തീർക്കാം' },
    { t: () => 'ഇത് പെട്ടെന്ന് നിക്കൂല, ചായ കുടിച്ചിട്ട് പോവാം', when: P => P.rain },
  ],
  auto: [
    { t: () => 'എങ്ങോട്ടാ? കേറിക്കോ, മീറ്ററൊന്നും നോക്കണ്ട, ന്യായം തന്നാ മതി' },
    { t: () => 'ഓട്ടോ വേണോ? ബസ് സ്റ്റാൻഡീന്ന് എവിടേക്കും പോവാം' },
  ],
  thattu: [{ t: () => 'രണ്ട് ദോശ, ഒരു ഓംലെറ്റ്, മുളക് കൂട്ടി!' }, { t: () => 'ഒരു ചായ… മധുരം കൊറച്ച്, കടുപ്പം കൂട്ടി' }],
  bridge: [{ t: () => 'നീ ഇപ്പൊ എവിടാ പണി? …ഗൾഫിലേക്ക് പോവാൻ നോക്കണ്ണ്ട്, വിസ ശരിയാവട്ടെ' }, { t: () => 'ഈ കാറ്റ് കൊള്ളാൻ തന്നെ ഇവിടെ വരണം' }, { t: () => 'സെവൻസ് കാണാൻ പോണുണ്ടോ? ഞമ്മളെ ടീം ഇക്കൊല്ലം കപ്പടിക്കും' }],
};

// ---------- props built in code, in the game's painted style ----------
function canvasTex(THREE, w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const FONT = '"Anek Malayalam", sans-serif';
export function makePickup(THREE, col = '#e9edf0') {
  const g = new THREE.Group(); const L = c => lam({ color: c });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(1.7, 0.6, 4.6), L(col), 0, 0.75, 0);
  add(new THREE.BoxGeometry(1.66, 0.75, 1.5), L(col), 0, 1.4, 1.2);
  add(new THREE.BoxGeometry(1.5, 0.5, 0.05), L('#2a3540'), 0, 1.45, 1.96);
  add(new THREE.BoxGeometry(1.7, 0.5, 2.6), L('#5a5a5a'), 0, 1.25, -0.9).scale.set(1, 1, 1);
  add(new THREE.BoxGeometry(1.5, 0.55, 2.4), L('#3e3a34'), 0, 1.3, -0.9);
  const load = Math.random() < 0.5; // green banana bunches or rubber sheets
  for (let i = 0; i < 6; i++) add(load ? new THREE.CylinderGeometry(0.22, 0.26, 0.6, 7) : new THREE.BoxGeometry(0.7, 0.1, 0.9), L(load ? '#6f9a2c' : '#8a6a3a'), -0.4 + (i % 2) * 0.8, 1.7, -1.7 + Math.floor(i / 2) * 0.8);
  g.userData.wheels = [];
  for (const [x, z] of [[-0.85, 1.4], [0.85, 1.4], [-0.85, -1.4], [0.85, -1.4]]) { const w = add(new THREE.CylinderGeometry(0.36, 0.36, 0.25, 12).rotateZ(Math.PI / 2), L('#1b1b1b'), x, 0.36, z); g.userData.wheels.push(w); }
  return g;
}
export function makeSchoolVan(THREE, name = 'സ്കൂൾ ബസ്') {
  const qv = qVehicle('SchoolBus', 7, { Yellow: '#f2b705', Wheel: '#151515', Windows: '#22303c', Bumper: '#d9d9d9', Lights: '#fff3c4', Details: '#2a2a2a' });
  if (qv) { qv.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(qv); const t = canvasTex(THREE, 512, 96, (x, w, h) => { x.fillStyle = '#f2b705'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a1f1f'; x.font = `bold 52px ${FONT}`; x.textAlign = 'center'; x.fillText(name, w / 2, 66); });
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.6), lam({ map: t })); b.position.set(sx * (bb.max.x + 0.02), bb.max.y * 0.5, -0.6); b.rotation.y = sx * Math.PI / 2; qv.add(b); }
    qv.userData.wheels = []; return qv; }
  const g = new THREE.Group(); const L = c => lam({ color: c });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  const side = canvasTex(THREE, 512, 128, (x, w, h) => { x.fillStyle = '#f2b705'; x.fillRect(0, 0, w, h); x.fillStyle = '#1b1b1b'; x.fillRect(0, h - 18, w, 6); x.fillStyle = '#7a1f1f'; x.font = `bold 54px ${FONT}`; x.textAlign = 'center'; x.fillText(name, w / 2, 76); });
  const yl = L('#f2b705'), sm = lam({ map: side });
  add(new THREE.BoxGeometry(1.9, 1.7, 5.2), [sm, sm, yl, yl, yl, yl], 0, 1.35, 0);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.02, 0.55, 4.2), L('#2a3540'), s * 0.96, 1.75, -0.2);
  add(new THREE.BoxGeometry(1.7, 0.6, 0.04), L('#2a3540'), 0, 1.7, 2.61);
  g.userData.wheels = [];
  for (const [x, z] of [[-0.9, 1.7], [0.9, 1.7], [-0.9, -1.7], [0.9, -1.7]]) { const w = add(new THREE.CylinderGeometry(0.38, 0.38, 0.26, 12).rotateZ(Math.PI / 2), L('#1b1b1b'), x, 0.38, z); g.userData.wheels.push(w); }
  return g;
}
// The tea shop by the bus stand, as it looks at night in a Kerala town: a steel counter with a soda fridge front, a
// glass showcase of fried snacks, sweet jars, strips of snack and shampoo packets hanging behind, a price board and a
// QR card, gas cylinders, red soda crates, a blue bin with a yellow lid, plastic chairs, interlock tiles, and a row of
// warm filament bulbs with two bright white ones. Most of it is painted into one piece, so it costs a few draws.
function teaParts(THREE) {
  const L = []; const C = (geo, col, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1) => { const g = geo.index ? geo.toNonIndexed() : geo; g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(sx, sy, sz))); const c = new THREE.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); L.push(g); };
  const B = (col, x, y, z, w, h, d, ry) => C(new THREE.BoxGeometry(w, h, d), col, x, y + h / 2, z, ry);
  const Cy = (col, x, y, z, r, h, n = 10, r2) => C(new THREE.CylinderGeometry(r, r2 ?? r, h, n), col, x, y + h / 2, z);
  // the shop box: back wall, side walls, roof sheet, a yellow fascia
  B('#3b4148', 0, 0, -0.75, 3.4, 2.7, 0.12); for (const x of [-1.7, 1.7]) B('#4a5058', x, 0, -0.05, 0.1, 2.7, 1.5);
  B('#aeb6bd', 0, 2.7, 0.35, 3.8, 0.08, 2.6); B('#ffd60a', 0, 2.42, 1.62, 3.8, 0.36, 0.06);
  // the counter: steel top, a fridge front in blue and white
  B('#d7dde2', 0.35, 0, 0.35, 2.5, 0.95, 0.75); B('#2a6fdb', 0.35, 0.08, 0.735, 2.4, 0.62, 0.02); B('#ffffff', 0.35, 0.5, 0.74, 2.4, 0.1, 0.02); B('#eef2f5', 0.35, 0.95, 0.35, 2.58, 0.04, 0.82);
  // sweet jars along the front of the counter, lids in many colours
  const lid = ['#e63946', '#2a9d8f', '#f4a261', '#3a86ff', '#ffbe0b', '#8338ec', '#06d6a0', '#ef476f'], sw = ['#f94144', '#f9c74f', '#90be6d', '#f8961e', '#43aa8b', '#f3722c', '#ffafcc', '#577590'];
  for (let i = 0; i < 8; i++) { const x = -0.6 + i * 0.27; Cy(sw[i], x, 0.99, 0.6, 0.095, 0.2, 8); Cy('#e9f3f7', x, 0.99, 0.6, 0.105, 0.26, 8); Cy(lid[i], x, 1.25, 0.6, 0.1, 0.05, 8); }
  Cy('#c9ccd1', 1.25, 0.99, 0.2, 0.17, 0.45, 12); Cy('#c9ccd1', 1.25, 1.44, 0.2, 0.05, 0.12, 8); // the steel tea urn
  for (let i = 0; i < 4; i++) Cy('#e9f3f7', 0.4 + i * 0.16, 0.99, 0.15, 0.04, 0.09, 6); // glasses on the counter
  // the glass showcase on the left: three shelves of fried snacks
  B('#c0a060', -1.2, 0, 0.5, 0.95, 0.75, 0.75); B('#e8eef2', -1.2, 0.75, 0.5, 0.95, 0.04, 0.75); B('#e8eef2', -1.2, 1.15, 0.5, 0.95, 0.03, 0.75); B('#e8eef2', -1.2, 1.55, 0.5, 0.95, 0.04, 0.75); B('#d4af37', -1.2, 0.68, 0.88, 0.95, 0.07, 0.01);
  for (let i = 0; i < 5; i++) { C(new THREE.SphereGeometry(0.06, 6, 4), '#c7731f', -1.55 + i * 0.17, 0.82, 0.5, 0, 1.8, 0.7, 1); C(new THREE.ConeGeometry(0.07, 0.08, 3), '#b5651d', -1.55 + i * 0.17, 1.22, 0.55, i, 1.2, 1, 1); Cy('#a0522d', -1.55 + i * 0.17, 1.59, 0.5, 0.06, 0.04, 8); }
  // gas cylinders, soda crates with bottles, the bin
  for (const [x, cz] of [[-1.95, 1.05], [-1.95, 1.5]]) { Cy('#c0392b', x, 0, cz, 0.19, 0.75, 12); C(new THREE.SphereGeometry(0.19, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#c0392b', x, 0.75, cz); Cy('#555b61', x, 0.92, cz, 0.07, 0.08, 8); }
  for (let k = 0; k < 3; k++) { const x = 1.95 + (k % 2) * 0.05, y = k * 0.3; B('#d62828', x, y, 0.4, 0.45, 0.3, 0.32); for (let b = 0; b < 4; b++) Cy('#3c1f14', x - 0.13 + (b % 2) * 0.26, y + 0.28, 0.32 + Math.floor(b / 2) * 0.16, 0.035, 0.14, 6); }
  B('#1f4fa8', 2.0, 0, 1.15, 0.45, 0.7, 0.45); B('#ffd60a', 2.0, 0.7, 1.15, 0.5, 0.1, 0.5);
  // plastic chairs in black lattice, and a bench for the regulars
  for (const [x, z, r] of [[-1.6, 2.9, 0.4], [1.3, 3.1, -0.5]]) { B('#202326', x, 0.42, z, 0.45, 0.05, 0.45, r); B('#202326', x - Math.sin(r) * 0.2, 0.42, z - Math.cos(r) * 0.2, 0.45, 0.48, 0.05, r); for (const [a, b] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]]) B('#202326', x + a * Math.cos(r) + b * Math.sin(r), 0, z - a * Math.sin(r) + b * Math.cos(r), 0.04, 0.42, 0.04, r); }
  B('#7a4b25', 0, 0.42, 2.3, 2.4, 0.08, 0.4); for (const x of [-1, 1]) B('#4a2d16', x, 0, 2.3, 0.08, 0.42, 0.35);
  // the bulb wires
  B('#2a2a2a', 0, 2.6, 1.0, 3.4, 0.02, 0.02); B('#2a2a2a', 0, 2.6, 0.2, 3.4, 0.02, 0.02);
  return L;
}
function makeTeaStall(THREE) {
  const g = new THREE.Group(); const parts = teaParts(THREE); let n = 0; for (const q of parts) n += q.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3); let o = 0; for (const q of parts) { pos.set(q.attributes.position.array, o * 3); nor.set(q.attributes.normal.array, o * 3); col.set(q.attributes.color.array, o * 3); o += q.attributes.position.count; q.dispose(); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeBoundingSphere();
  const body = new THREE.Mesh(geo, lam({ vertexColors: true })); body.castShadow = true; body.receiveShadow = true; g.add(body);
  // the floor of interlock tiles
  const tiles = canvasTex(THREE, 256, 256, (x, w, h) => { x.fillStyle = '#b9b0a2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8f877a'; x.lineWidth = 4; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const cx = i * 64 + (j % 2) * 32, cy = j * 64; x.beginPath(); x.moveTo(cx + 8, cy + 4); x.bezierCurveTo(cx + 40, cy - 8, cx + 70, cy + 20, cx + 56, cy + 34); x.bezierCurveTo(cx + 70, cy + 56, cx + 30, cy + 70, cx + 8, cy + 60); x.bezierCurveTo(cx - 6, cy + 40, cx + 14, cy + 20, cx + 8, cy + 4); x.stroke(); } });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(3, 3); const fl = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 4.6), lam({ map: tiles })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.015, 1.3); fl.receiveShadow = true; g.add(fl);
  // packet strips hanging on the back wall, the price board and the QR card
  const strips = canvasTex(THREE, 512, 192, (x, w, h) => { x.fillStyle = '#3b4148'; x.fillRect(0, 0, w, h); const P = ['#1d4ed8', '#f59e0b', '#dc2626', '#16a34a', '#facc15', '#7c3aed', '#ef4444', '#0ea5e9', '#f97316', '#e11d48'];
    for (let c = 0; c < 16; c++) { const col = P[(c * 7) % P.length]; for (let r = 0; r < 6; r++) { x.fillStyle = col; x.fillRect(c * 32 + 3, r * 30 + 4, 26, 26); x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(c * 32 + 7, r * 30 + 10, 18, 6); x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(c * 32 + 3, r * 30 + 26, 26, 4); } } });
  const st = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.82), lam({ map: strips })); st.position.set(-0.2, 1.85, -0.68); g.add(st);
  const price = canvasTex(THREE, 256, 320, (x, w, h) => { x.fillStyle = '#fff8e1'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a1f1f'; x.font = `bold 40px ${FONT}`; x.textAlign = 'center'; x.fillText('ചായക്കട', w / 2, 50); x.font = `600 30px ${FONT}`; x.textAlign = 'left'; [['ചായ', 12], ['കട്ടൻ', 10], ['കാപ്പി', 15], ['പഴംപൊരി', 12], ['സമൂസ', 15], ['സോഡ', 20]].forEach(([n, r], i) => { x.fillStyle = '#1d2a3c'; x.fillText(n, 20, 100 + i * 36); x.textAlign = 'right'; x.fillText('₹' + r, w - 20, 100 + i * 36); x.textAlign = 'left'; }); });
  const pb = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.7), lam({ map: price })); pb.position.set(1.25, 1.95, -0.68); g.add(pb);
  const qr = canvasTex(THREE, 128, 160, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#0b3d91'; x.fillRect(0, 0, w, 30); x.fillStyle = '#fff'; x.font = 'bold 18px sans-serif'; x.textAlign = 'center'; x.fillText('UPI', w / 2, 22); x.fillStyle = '#111'; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if ((i * 7 + j * 13 + i * j) % 3 === 0 || (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5)) x.fillRect(14 + i * 11, 40 + j * 11, 10, 10); });
  const qm = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.32), lam({ map: qr })); qm.position.set(1.75, 1.35, 0.79); g.add(qm);
  const board = canvasTex(THREE, 512, 96, (x, w, h) => { x.fillStyle = '#ffd60a'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a1f1f'; x.font = `bold 52px ${FONT}`; x.textAlign = 'center'; x.fillText('ചായക്കട • കൂൾ ബാർ', w / 2, 64); });
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 0.34), new THREE.MeshBasicMaterial({ map: board, toneMapped: false })); bd.position.set(0, 2.6, 1.66); g.add(bd);
  // the bulbs: warm filament ones in a row and two bright white LEDs; at night each wears a soft glow
  const warm = new THREE.MeshBasicMaterial({ color: '#8c8a7a' }), led = new THREE.MeshBasicMaterial({ color: '#9aa0a6' }); const glows = [];
  const glowTex = canvasTex(THREE, 64, 64, (x, w) => { const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(0.35, 'rgba(255,210,140,.45)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, w); });
  const bulbG = new THREE.SphereGeometry(0.07, 8, 6); bulbG.scale(1, 1.35, 1);
  for (const [x, z, w] of [[-1.4, 1.0, 1], [-0.7, 1.0, 1], [0, 1.0, 0], [0.7, 1.0, 1], [1.4, 1.0, 1], [-1.0, 0.2, 1], [0.4, 0.2, 0], [1.2, 0.2, 1]]) {
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 4), warm); wire.position.set(x, 2.46, z); g.add(wire);
    const b = new THREE.Mesh(w ? bulbG : new THREE.SphereGeometry(0.1, 8, 6), w ? warm : led); b.position.set(x, 2.28, z); g.add(b);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: w ? '#ffcc80' : '#e8f4ff', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.scale.setScalar(w ? 0.75 : 1.3); sp.position.copy(b.position); sp.visible = false; g.add(sp); glows.push(sp); }
  // a pool of warm light on the tiles at night
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(6, 5), new THREE.MeshBasicMaterial({ map: glowTex, color: '#ffbf70', transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.03, 1.2); pool.visible = false; g.add(pool);
  const urn = body; g.userData = { bulb: { material: { color: { set: v => { const on = v === '#fff4c2'; warm.color.set(on ? '#ffe2a0' : '#8c8a7a'); led.color.set(on ? '#ffffff' : '#9aa0a6'); glows.forEach(s => s.visible = on); pool.visible = on; } } } }, steam: urn };
  return g;
}
function makeThattukada(THREE) {
  const g = new THREE.Group(); const L = c => lam({ color: c });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(2.2, 0.9, 1.0), L('#2e5e8c'), 0, 0.75, 0); // the cart
  for (const x of [-0.9, 0.9]) add(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 12).rotateZ(Math.PI / 2), L('#222'), x, 0.3, 0);
  add(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 16), L('#2b2b2b'), -0.4, 1.23, 0); // the dosa tawa
  add(new THREE.CylinderGeometry(0.16, 0.12, 0.3, 10), L('#c9ccd1'), 0.6, 1.36, 0);
  for (const x of [-1.05, 1.05]) add(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 6), L('#444'), x, 2.0, 0.4);
  const tarp = add(new THREE.PlaneGeometry(2.6, 2.4), lam({ color: '#c0392b', side: THREE.DoubleSide }), 0, 2.75, 1.0); tarp.rotation.x = -Math.PI / 2 + 0.2;
  const lamp = add(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: '#d8ffe8' }), 0, 2.55, 0.6); // the tube light's green-white
  const tube = add(new THREE.BoxGeometry(1.1, 0.06, 0.06), new THREE.MeshBasicMaterial({ color: '#e8fff4' }), 0, 2.6, 0.5);
  const stools = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 1.1 + 0.9; stools.push(add(new THREE.CylinderGeometry(0.2, 0.16, 0.42, 10), L(['#e63946', '#2a9d8f', '#3a86ff'][i % 3]), Math.cos(a) * 2.2, 0.21, 1.4 + Math.sin(a) * 1.2)); }
  g.userData = { lamp, tube, stools };
  return g;
}

export function initTownLife(C) {
  // C: { THREE, scene, W, town, camera, makeCharacter, normLook, animateCharacter, holdFood, addOutline, at(), rain(), npcs }
  const { THREE, scene, W } = C;
  const bs = W.places.find(p => p.id === 'busstand'); const nh = (W.paths || []).find(p => p.main);
  if (!bs || !nh || !W.findPlot) return { update() { }, plan: () => plan(C.rain()) };
  const people = []; // every townlife person: { ch, role, home: fn -> {x,z,ry,act}, show }
  const mk = (look, role) => { let ch = C.makeCharacter(C.normLook(look)); ch = C.addOutline ? C.addOutline(ch) : ch; ch.visible = false; scene.add(ch); const p = { ch, role, said: 0 }; people.push(p); return p; };
  const fw = r => [Math.sin(r), Math.cos(r)], rtv = r => [Math.cos(r), -Math.sin(r)];

  // ---- the tea stall by the bus stand, with its regulars ----
  let tea = null; { const s = W.findPlot(bs.x - 26, bs.z + 18, 4.4, 5.2, 0.6); if (s) {
    W.reserve(s.x, s.z, 4.6, 5.4, s.rot); const F0 = fw(s.rot); const tx = s.x - F0[0] * 1.6, tz = s.z - F0[1] * 1.6; const m = makeTeaStall(THREE); m.position.set(tx, 0, tz); m.rotation.y = s.rot; scene.add(m); // counter at the back, bench on the road side
    W.addCollider?.(tx + F0[0] * 0.3, tz + F0[1] * 0.3, 1.4, 0.5, -s.rot, 1.2); W.bare?.push([tx + F0[0] * 1.3, tz + F0[1] * 1.3, 3.3]);
    tea = { m, x: tx, z: tz, rot: s.rot, men: [] };
    const looks = [{ age: 3, top: 0, bot: 0, mu: 1 }, { age: 2, top: 4, bot: 2, mu: 1, beard: 1 }, { age: 3, top: 9, bot: 0, mu: 1, gl: 1 }, { age: 2, top: 1, bot: 0, mu: 1 }, { age: 1, top: 5, bot: 4 }, { age: 2, top: 3, bot: 3, mu: 1 }, { age: 3, top: 0, bot: 2, beard: 1 }, { age: 1, top: 6, bot: 6 }];
    // where each one sits or stands, in the stall's own frame (counter at z=0, bench at z=2.3)
    const SPOTS = [[-0.7, 2.3, Math.PI, 'sit'], [0.1, 2.3, Math.PI, 'sit'], [0.9, 2.3, Math.PI, 'sit'], [1.7, 1.2, -Math.PI / 2, 'sit'], [1.7, 1.9, -Math.PI / 2, 'sit'], [-1.6, 1.4, Math.PI * 0.75, 'stand'], [-0.4, 3.2, Math.PI, 'stand'], [0.6, 3.3, Math.PI * 1.1, 'stand']];
    looks.forEach((L, i) => { const p = mk({ sx: 0, sk: (i * 3) % 5, hair: i % 3, ft: 1 + (i % 2), ...L }, 'tea'); p.spot = SPOTS[i]; p.cup = i % 3 !== 2; tea.men.push(p); });
    tea.boss = mk({ sx: 0, age: 2, top: 0, bot: 2, mu: 1, sk: 3, ft: 0 }, 'tea'); tea.boss.spot = [0, -0.5, 0, 'stand'];
  } }
  // ---- the auto stand: a row of autos waiting by the stand, drivers sitting in them ----
  let stand = null; { const s = W.findPlot(bs.x + 30, bs.z - 22, 14, 3.4, 0.3); if (s && C.makeVehicle) {
    W.reserve(s.x, s.z, 14, 3.4, s.rot); stand = { autos: [] }; const R = rtv(s.rot);
    for (let i = 0; i < 5; i++) { const m = C.makeVehicle('auto', ['#f6c90e', '#111111', '#2a9d8f', '#f6c90e', '#1d3557'][i]); const x = s.x + R[0] * (i - 2) * 2.6, z = s.z + R[1] * (i - 2) * 2.6; m.position.set(x, 0, z); m.rotation.y = s.rot; m.visible = false; scene.add(m);
      const d = mk({ sx: 0, age: 1 + (i % 2), top: [1, 3, 4, 0, 5][i], bot: [2, 0, 4, 3, 2][i], mu: i % 2, sk: (i * 2) % 5, ft: 1 }, 'auto'); d.ch.position.set(0, 0.75 - 0.95, 0.25); m.add(d.ch); d.ch.userData.grip = 'bar'; d.inVeh = m; d.idx = i;
      W.addCollider?.(x, z, 0.7, 1.3, -s.rot, 1.6); stand.autos.push({ m, d, x, z });
    }
  } }
  // ---- Kunthipuzha bridge: the evening crowd at the railing, and the night thattukada at its end ----
  let bridge = null, thattu = null; {
    const pts = []; let s = 0; for (const g of nh.segs) { for (let k = 0; k < g.L; k += 3) { const x = g.ax + g.dx * k, z = g.az + g.dz * k; if (W.inRiver?.(x, z)) pts.push({ x, z, dx: g.dx, dz: g.dz, s: s + k }); } s += g.L; }
    if (pts.length) { // the longest run of river points is the bridge
      let best = [], cur = [pts[0]]; for (let i = 1; i < pts.length; i++) { if (pts[i].s - pts[i - 1].s <= 4) cur.push(pts[i]); else { if (cur.length > best.length) best = cur; cur = [pts[i]]; } } if (cur.length > best.length) best = cur;
      const mid = best[best.length >> 1]; bridge = { spots: [] };
      for (let i = 0; i < 6; i++) { const q = best[Math.min(best.length - 1, Math.max(0, (best.length >> 1) + (i >> 1) * 2 - 2))]; const side = i % 2 ? 1 : -1; const off = nh.hw + 0.55; const x = q.x + q.dz * off * side, z = q.z - q.dx * off * side; const ry = Math.atan2(q.dz * side, -q.dx * side);
        const p = mk({ sx: i === 3 ? 1 : 0, age: 1 + (i % 3 === 2 ? 1 : 0), top: [0, 6, 4, 13, 1, 7][i], bot: [0, 4, 2, 0, 4, 6][i], mu: i % 2, sk: (i * 2 + 1) % 5, hair: i % 3, ft: 1 }, 'bridge'); p.at = [x, z, ry]; p.i = i; bridge.spots.push(p); }
      const end = best[best.length - 1]; const tp = W.findPlot(end.x + end.dx * 22, end.z + end.dz * 22, 5, 5.6, 0.5);
      if (tp) { W.reserve(tp.x, tp.z, 5, 5.6, tp.rot); const F0 = fw(tp.rot); const tx = tp.x - F0[0] * 1.6, tz = tp.z - F0[1] * 1.6; const m = makeThattukada(THREE); m.position.set(tx, 0, tz); m.rotation.y = tp.rot; m.visible = false; scene.add(m); thattu = { m, x: tx, z: tz, rot: tp.rot, men: [] };
        for (let i = 0; i < 9; i++) { const p = mk({ sx: 0, age: 1 + (i % 3), top: [7, 0, 2, 4, 6, 1, 3, 5, 8][i], bot: [4, 2, 0, 6, 4, 2, 0, 4, 7][i], mu: i % 3 === 0 ? 1 : 0, sk: i % 5, hair: i % 3, ft: 1 }, 'thattu'); p.i = i; thattu.men.push(p); }
        thattu.cook = mk({ sx: 0, age: 2, top: 0, bot: 2, mu: 1, sk: 4 }, 'thattu'); }
    }
  }
  // ---- students: groups walking between the stand and the school or college ----
  const mes = W.places.find(p => p.id === 'mes' || p.kind === 'school');
  const proj = (x, z) => { let best = 1e9, bs_ = 0, s = 0; for (const g of nh.segs) { const t = Math.max(0, Math.min(g.L, (x - g.ax) * g.dx + (z - g.az) * g.dz)); const px = g.ax + g.dx * t, pz = g.az + g.dz * t; const d = Math.hypot(px - x, pz - z); if (d < best) { best = d; bs_ = s + t; } s += g.L; } return { s: bs_, d: best }; };
  const sA = proj(bs.x, bs.z).s; let sB = mes ? proj(mes.x, mes.z) : null; sB = sB && sB.d < 120 ? sB.s : Math.min(nh.L, sA + 600);
  const groups = []; for (let gi = 0; gi < 4; gi++) { const kids = gi < 2; const grp = { gi, kids, members: [], off: gi * 0.27 + 0.05, speed: 1.05 + gi * 0.06, side: gi % 2 ? 1 : -1 };
    for (let k = 0; k < 4; k++) { const girl = (gi + k) % 2 === 1; const L = girl ? { sx: 1, age: kids ? 0 : 1, top: kids ? 20 : [10, 11, 18][k % 3], bot: kids ? 9 : 8, hair: k % 3, sk: (gi + k * 2) % 5, ft: 1 } : { sx: 0, age: kids ? 0 : 1, top: kids ? 1 : [6, 7, 4][k % 3], bot: kids ? 11 : 4, hair: (k + 1) % 3, sk: (gi * 2 + k) % 5, ft: 3 };
      const p = mk(L, kids ? 'student' : 'kid'); p.k = k; p.L = L; grp.members.push(p); if (kids) addBag(p.ch, ['#1d3557', '#7a1f1f', '#2a9d8f', '#e76f51'][(gi + k) % 4]); }
    groups.push(grp); }
  function addBag(ch, col) { const u = ch.userData; const spine = u.bones?.spine_03 || u.bones?.spine_02; const bag = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.14), lam({ color: col })); bag.position.set(0, 1.28, -0.2); ch.add(bag); if (spine) { ch.updateMatrixWorld(true); spine.attach(bag); } }
  // ---- conductors: one at the door of each bus waiting in the bay ----
  const conductors = []; for (let i = 0; i < 4; i++) { const p = mk({ sx: 0, age: 1 + (i % 2), top: [3, 1, 5, 0][i], bot: 5, mu: i % 2, sk: (i * 3) % 5, hair: i % 3, ft: 2 }, 'conductor'); const bag = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.08), lam({ color: '#3a2618' })); bag.position.set(0.18, 0.95, 0.12); p.ch.add(bag); p.bus = null; conductors.push(p); }

  // ---------- the speech bubble ----------
  const bub = document.createElement('div'); bub.id = 'talkBub'; bub.className = 'hidden'; document.body.appendChild(bub);
  let speaker = null, sayT = 0, nextSay = 3; const roleCool = {}; const v3 = new THREE.Vector3();
  function say(p, P) {
    const pool = (LINES[p.role === 'student' && !P.school ? 'kid' : p.role] || []).filter(l => !l.when || l.when(P)); if (!pool.length) return;
    const l = pool[Math.floor(Math.random() * pool.length)]; bub.textContent = l.t(p.dest || 'മണ്ണാർക്കാട്'); bub.classList.remove('hidden'); speaker = p; sayT = Math.min(6, 2.6 + bub.textContent.length * 0.05); p.ch.userData.talk = true; roleCool[p.role] = 22 + Math.random() * 14;
  }

  let P = plan(C.rain()), planT = 0; const NEAR = 90;
  const SEAT = 0.47 - 0.92; // a bench is lower than a vehicle seat: drop the sitting body so the hips sit on the plank
  const place = (p, x, z, ry) => { p.ch.position.set(x, 0, z); p.ch.rotation.y = ry; };
  function showIf(p, on, me) { const vis = on && Math.hypot(p.ch.position.x - me.x, p.ch.position.z - me.z) < NEAR; p.ch.visible = vis; return vis; }
  function update(dt, t) {
    planT -= dt; if (planT <= 0) { planT = 2; P = plan(C.rain()); }
    const me = C.at(); const T = Date.now() / 1000;
    // tea stall
    if (tea) {
      const n = Math.round(P.tea), dTea = Math.hypot(tea.x - me.x, tea.z - me.z); tea.m.userData.bulb.material.color.set(C.night() ? '#fff4c2' : '#8c8a7a');
      const F = fw(tea.rot), R = rtv(tea.rot);
      const put = (p, sp) => { const x = tea.x + R[0] * sp[0] + F[0] * sp[1], z = tea.z + R[1] * sp[0] + F[1] * sp[1]; place(p, x, z, tea.rot + sp[2]); if (sp[3] === 'sit') p.ch.position.y = SEAT; };
      tea.men.forEach((p, i) => { const on = i < n && dTea < NEAR; put(p, p.spot); if (!showIf(p, on, me)) return; if (p.cup && !p.ch.userData.held && C.holdFood) C.holdFood(p.ch, 'cup'); C.animateCharacter(p.ch, 0, 0, p.spot[3] === 'sit', t); });
      put(tea.boss, tea.boss.spot); if (showIf(tea.boss, P.tea > 0.5 && dTea < NEAR, me)) { C.animateCharacter(tea.boss.ch, 0, 0, false, t); }
    }
    // auto stand
    if (stand) { const n = Math.round(P.stand * stand.autos.length); stand.autos.forEach((a, i) => { const on = i < n && Math.hypot(a.x - me.x, a.z - me.z) < NEAR; a.m.visible = on; a.d.ch.visible = on; if (on) C.animateCharacter(a.d.ch, 0, 0, true, t); }); }
    // bridge crowd
    if (bridge) { const n = Math.round(P.bridge); bridge.spots.forEach(p => { place(p, p.at[0], p.at[1], p.at[2]); if (!showIf(p, p.i < n, me)) return; C.animateCharacter(p.ch, 0, 0, false, t); }); }
    // night thattukada
    if (thattu) { const n = Math.round(P.thattu), on = n > 0 && Math.hypot(thattu.x - me.x, thattu.z - me.z) < NEAR + 40; thattu.m.visible = on; const F = fw(thattu.rot), R = rtv(thattu.rot);
      thattu.men.forEach(p => { if (!on || p.i >= n) { p.ch.visible = false; return; } p.ch.visible = true; const st = thattu.m.userData.stools[p.i % 6]; const seated = p.i < 6; const lx = seated ? st.position.x : -1.2 + (p.i - 6) * 1.2, lz = seated ? st.position.z : 3.2;
        place(p, thattu.x + R[0] * lx + F[0] * lz, thattu.z + R[1] * lx + F[1] * lz, thattu.rot + Math.PI + (seated ? Math.atan2(-lx, -(lz - 0.4)) * 0.0 : 0)); p.ch.rotation.y = Math.atan2(thattu.x - p.ch.position.x, thattu.z - p.ch.position.z);
        if (!p.ch.userData.held && C.holdFood) C.holdFood(p.ch, p.i % 2 ? 'plate' : 'cup'); if (seated) p.ch.position.y = SEAT - 0.04; C.animateCharacter(p.ch, 0, 0, seated, t); });
      thattu.cook.ch.visible = on; if (on) { place(thattu.cook, thattu.x - F[0] * 0.8, thattu.z - F[1] * 0.8, thattu.rot); C.animateCharacter(thattu.cook.ch, 0, 0, false, t); } }
    // students and kids walking in groups along the main road, between the stand and the school
    const share = P.school ? P.students : P.kids; const len = Math.abs(sB - sA) || 400, lo = Math.min(sA, sB);
    for (const g of groups) { const on = P.school ? g.gi < Math.round(share * groups.length + 0.2) : !g.kids && g.gi - 2 < Math.round(share * 2 + 0.2);
      let s = (T * g.speed + g.off * 2 * len) % (2 * len), back = false; if (s > len) { s = 2 * len - s; back = true; } const ps = { x: 0, z: 0 }, pd = { x: 0, z: 0 };
      let acc = lo + s; for (const sg of nh.segs) { if (acc <= sg.L) { ps.x = sg.ax + sg.dx * acc; ps.z = sg.az + sg.dz * acc; pd.x = sg.dx; pd.z = sg.dz; break; } acc -= sg.L; }
      if (back) { pd.x = -pd.x; pd.z = -pd.z; } const off = nh.hw + 1.0 + (g.side > 0 ? 0 : 0.2);
      g.members.forEach((p, k) => { const lat = off + (k % 2) * 0.7, along = -Math.floor(k / 2) * 0.9 + (k % 2) * 0.25; const x = ps.x + pd.z * lat * g.side + pd.x * along, z = ps.z - pd.x * lat * g.side + pd.z * along;
        p.ch.position.set(x, 0, z); if (!showIf(p, on, me)) return; p.ch.rotation.y = Math.atan2(pd.x, pd.z); C.animateCharacter(p.ch, T * g.speed * 5.2 + k, 0.7, false, t); C.setGear?.(p.ch, { umbrella: P.rain }); });
    }
    // conductors stand at the door of any bus waiting in the bay and call out its route
    const waiting = (C.npcs || []).filter(n => n.kind === 'bus' && n.wait && !n.gone && n.mesh.visible);
    conductors.forEach((c, i) => { const n = waiting[i]; if (!n) { if (c.bus) { c.bus.mesh.remove(c.ch); scene.add(c.ch); c.bus = null; } c.ch.visible = false; return; }
      if (c.bus !== n) { c.ch.parent?.remove(c.ch); n.mesh.add(c.ch); c.bus = n; c.dest = n.name; } c.ch.position.set(1.75, 0, 3.0); c.ch.rotation.y = Math.PI / 2 * (n.wait.w < 1.5 ? 1 : 0.6); c.ch.visible = true; c.dest = n.name; C.animateCharacter(c.ch, 0, 0, false, t); });
    // what the nearest person is saying
    for (const r in roleCool) roleCool[r] -= dt;
    if (speaker) { sayT -= dt; const vis = speaker.ch.visible && speaker.ch.parent; if (sayT <= 0 || !vis) { speaker.ch.userData.talk = false; speaker = null; bub.classList.add('hidden'); } else { speaker.ch.getWorldPosition(v3); v3.y += speaker.ch.userData.age === 0 ? 1.45 : 2.05; v3.project(C.camera); if (v3.z > 1) bub.classList.add('hidden'); else { bub.classList.remove('hidden'); bub.style.transform = `translate(${(v3.x * 0.5 + 0.5) * innerWidth}px, ${(-v3.y * 0.5 + 0.5) * innerHeight}px) translate(-50%, -100%)`; } } }
    else { nextSay -= dt; if (nextSay <= 0 && !C.busy?.()) { nextSay = 1.2; let best = null, bd = 9; for (const p of people) { if (!p.ch.visible || (roleCool[p.role] > 0)) continue; p.ch.getWorldPosition(v3); const d = Math.hypot(v3.x - me.x, v3.z - me.z); if (d < bd) { bd = d; best = p; } } if (best) say(best, P); } }
  }
  return { update, plan: () => P, people, tea, stand, bridge, thattu, groups, conductors, say: () => { nextSay = 0; } };
}

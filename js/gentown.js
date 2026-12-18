// നാട്ടുവഴി — a playable model of a Kerala town that hasn't been traced street by street yet.
// What is real: the town's name, taluk and district, where it is in Kerala, which way the
// neighbouring towns and the sea lie, and the kind of land around it (coast, backwater, high range,
// rubber country, Palakkad plains). The streets, shops and buildings here are a model laid out the way
// Kerala towns usually are; the game says so on screen. Every town is the same for every player
// (the layout comes from a seed made from the town's id).
import { KTOWNS, DISTRICTS } from './kerala.js';

const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const byId = id => KTOWNS.find(t => t.id === id);
// metres from one town to another, x east and z south
const offset = (a, b) => [(b.at[0] - a.at[0]) * 111320 * Math.cos(a.at[1] * Math.PI / 180), -(b.at[1] - a.at[1]) * 110570];

const FEEL = {
  coast: { grass: '#6a9a3e', grass2: '#8aa75a', soil: '#c9a46a', water: '#2a7f9e', hills: 2, paddy: 0.6 },
  backwater: { grass: '#5b9a3a', grass2: '#4a8a30', soil: '#9a7a4a', water: '#2e6f6a', hills: 0, paddy: 1.7 },
  high: { grass: '#4f7f36', grass2: '#3f6f2e', soil: '#8a5a32', water: '#3a7f9a', hills: 14, paddy: 0 },
  rubber: { grass: '#557f34', grass2: '#456f2c', soil: '#a3592f', water: '#2f7fa0', hills: 7, paddy: 0.5 },
  plains: { grass: '#6f9a3a', grass2: '#8a9a48', soil: '#a86b3c', water: '#2f7fa0', hills: 5, paddy: 1.6 },
  midland: { grass: '#5f8f3a', grass2: '#4d7a2e', soil: '#a86b3c', water: '#2f7fa0', hills: 5, paddy: 1 },
};

export function townMeta(id) { return byId(id); }

export function genTown(id) {
  const T = byId(id); if (!T) return null;
  const R = rng(hash(id)); const F = FEEL[T.feel] || FEEL.midland;
  const D = DISTRICTS.find(d => d.id === T.d);
  const sea = T.feel === 'coast' ? Math.min(900, Math.max(380, T.coastKm * 1000)) : 0; // how far the beach is, in this model
  const seaV = [Math.sin(T.seaDir), Math.cos(T.seaDir)];
  const toSea = (x, z) => x * seaV[0] + z * seaV[1];
  const lake = T.feel === 'backwater' ? Math.min(520, Math.max(260, T.coastKm * 1000 * 0.35)) : 0;

  // the neighbouring towns, by the real direction they lie in
  const near = T.near.map(byId).filter(Boolean).map(o => { const [dx, dz] = offset(T, o); return { o, ang: Math.atan2(dx, dz), km: Math.hypot(dx, dz) / 1000 }; });
  const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
  const A = near[0];
  // the other end of the main road: the neighbour that lies most nearly the opposite way
  const opp = n => Math.abs(Math.abs(angDiff(n.ang, A.ang)) - Math.PI);
  let B = near.slice(1).sort((p, q) => opp(p) - opp(q))[0];
  if (Math.abs(angDiff(B.ang, A.ang)) < 1.6) B = { o: null, ang: A.ang + Math.PI, km: 0 };
  const C = near.slice(1).find(n => n !== B && Math.abs(angDiff(n.ang, A.ang)) > 0.7 && Math.abs(angDiff(n.ang, B.ang)) > 0.7) || null;

  // a road leaving the centre in a direction, bending a little as Kerala roads do; it stops short of the sea
  const road = (x0, z0, ang, len, wob = 0.1, step = 70) => {
    const pts = [[Math.round(x0), Math.round(z0)]]; let x = x0, z = z0, a = ang;
    for (let s = step; s <= len; s += step) {
      a += (R() - 0.5) * wob * 2 + angDiff(ang, a) * 0.35; const nx = x + Math.sin(a) * step, nz = z + Math.cos(a) * step;
      if (sea && toSea(nx, nz) > sea - 90) break;
      if (lake && toSea(nx, nz) > lake + 260) break;
      x = nx; z = nz; pts.push([Math.round(x), Math.round(z)]);
    }
    return pts;
  };
  const at = (pts, s) => { // the point s metres along a polyline, with its direction
    for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1]; const L = Math.hypot(bx - ax, bz - az); if (s <= L || i === pts.length - 2) { const t = Math.min(1, s / L); return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, dx: (bx - ax) / L, dz: (bz - az) / L }; } s -= L; }
    return { x: pts[0][0], z: pts[0][1], dx: 1, dz: 0 };
  };
  const plen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

  const ML = T.ml, EN = T.en.toUpperCase();
  const roads = [];
  const half1 = road(0, 0, A.ang, 1500), half2 = road(0, 0, B.ang, 1300);
  const main = [...half2.slice().reverse(), ...half1.slice(1)];
  const mlTo = n => n?.o ? n.o.ml : '';
  roads.push({ id: 'main', ml: B.o ? `${mlTo(B)} – ${mlTo(A)} റോഡ്` : `${mlTo(A)} റോഡ്`, w: 14, main: true, pts: main });
  const mainCentre = half2.length - 1; // index of the town centre in main
  const second = C ? road(0, 0, C.ang, 1000, 0.12) : null;
  if (second && second.length > 3) roads.push({ id: 'second', ml: `${mlTo(C)} റോഡ്`, w: 11, pts: second });
  // a road that joins the main road and the second road, so the centre has a loop
  let loop = null;
  if (second && second.length > 6) {
    const p = at(half1, 520), q = at(second, 420);
    const mx = (p.x + q.x) / 2 + (R() - 0.5) * 80, mz = (p.z + q.z) / 2 + (R() - 0.5) * 80;
    loop = [[Math.round(p.x), Math.round(p.z)], [Math.round(mx), Math.round(mz)], [Math.round(q.x), Math.round(q.z)]];
    roads.push({ id: 'link', ml: 'ബൈപാസ് റോഡ്', w: 9, pts: loop });
  }
  // side roads off the main road
  const names = ['ക്ഷേത്രം റോഡ്', 'പള്ളി റോഡ്', 'ആശുപത്രി റോഡ്', 'മാർക്കറ്റ് റോഡ്', 'സ്കൂൾ റോഡ്', 'സ്റ്റേഷൻ റോഡ്'];
  const sides = [];
  const mainLen = plen(main);
  for (let i = 0, k = 0; i < 4 && k < 20; k++) {
    const s = mainLen * (0.25 + R() * 0.5); const p = at(main, s); const side = R() < 0.5 ? 1 : -1;
    const ang = Math.atan2(-p.dz * side, p.dx * side) + (R() - 0.5) * 0.5;
    if (sides.some(q => Math.abs(q.s - s) < 160)) continue;
    const pts = road(p.x, p.z, ang, 320 + R() * 320, 0.14, 55); if (pts.length < 4) continue;
    sides.push({ s }); roads.push({ id: 'side' + i, ml: names[i], w: 9, pts }); i++;
  }
  // ഇടവഴികൾ: narrow lanes off every road
  const lanes = [];
  for (let k = 0; k < 40 && lanes.length < 13; k++) {
    const r = roads[Math.floor(R() * roads.length)]; const L = plen(r.pts); const s = 40 + R() * Math.max(10, L - 80); const p = at(r.pts, s); const side = R() < 0.5 ? 1 : -1;
    if (lanes.some(q => Math.hypot(q[0][0] - p.x, q[0][1] - p.z) < 70)) continue;
    const ang = Math.atan2(-p.dz * side, p.dx * side) + (R() - 0.5) * 0.4;
    const off = r.w / 2 * 0.8; const pts = road(p.x - p.dz * side * off * 0, p.z + p.dx * side * off * 0, ang, 110 + R() * 110, 0.3, 45);
    if (pts.length >= 3) lanes.push(pts);
  }
  lanes.forEach((pts, i) => roads.push({ id: 'lane' + i, ml: 'ഇടവഴി', w: 4.5, lane: true, pts }));

  // water: the sea beyond the beach, or the backwater (kayal) with a canal through town
  const rivers = [];
  const perp = [seaV[1], -seaV[0]];
  const line = (d, w, ext) => [-1, -0.5, 0, 0.5, 1].map(k => [Math.round(seaV[0] * d + perp[0] * k * ext), Math.round(seaV[1] * d + perp[1] * k * ext)]);
  if (sea) rivers.push({ ml: 'അറബിക്കടൽ', w: 3000, sea: true, pts: line(sea + 1500, 3000, 5000) });
  if (lake) {
    const w = 180; const pts = line(lake + w / 2, w, 2600).map(([x, z], i) => [x + Math.round((R() - 0.5) * 60), z + Math.round((R() - 0.5) * 60)]);
    rivers.push({ ml: 'കായൽ', w, lake: true, pts });
    // a canal running alongside the main road, as in Alappuzha and Kuttanad
    const cpts = main.filter((_, i) => i % 2 === 0).map(([x, z], i, arr) => { const j = Math.min(arr.length - 2, i); const dx = arr[j + 1][0] - arr[j][0], dz = arr[j + 1][1] - arr[j][1], L = Math.hypot(dx, dz) || 1; return [Math.round(x - dz / L * 95), Math.round(z + dx / L * 95)]; });
    rivers.push({ ml: 'തോട്', w: 22, canal: true, pts: cpts.filter(([x, z]) => toSea(x, z) < lake) });
  }

  // the places every taluk town has, laid out along the main road near the centre
  const places = [];
  const put = (id, kind, s, side, size, h, en, ml, bg, fg, onRoad = main) => {
    const p = at(onRoad, s); const nx = -p.dz * side, nz = p.dx * side; const off = 14 * 0.8 / 2 + size[1] / 2 + 4;
    places.push({ id, kind, at: [Math.round(p.x + nx * off), Math.round(p.z + nz * off)], size, h, en, ml, bg, fg });
  };
  const c = plen(half2); // the centre, as a distance along the main road
  put('busstand', 'bus', c - 60, 1, [110, 64], 0, `${EN} BUS STAND`, `${ML} ബസ് സ്റ്റാൻഡ്`, '#0f4c81', '#ffffff');
  put('taluk', 'civic', c + 110, -1, [30, 20], 10, 'TALUK OFFICE', 'താലൂക്ക് ഓഫീസ്', '#f5efe0', '#7a1f1f');
  put('police', 'civic', c + 190, 1, [22, 16], 9, 'POLICE STATION', 'പോലീസ് സ്റ്റേഷൻ', '#ffffff', '#1a3d8f');
  put('post', 'civic', c - 190, -1, [16, 12], 7, 'POST OFFICE', 'പോസ്റ്റ് ഓഫീസ്', '#c8102e', '#ffffff');
  put('hospital', 'civic', c + 320, -1, [34, 22], 13, 'GOVT. HOSPITAL', 'സർക്കാർ ആശുപത്രി', '#ffffff', '#c8102e');
  put('market', 'big', c - 300, 1, [30, 20], 8, 'MARKET', 'ചന്ത', '#2b9348', '#ffffff');
  put('school', 'school', c + 470, 1, [48, 22], 10, 'GOVT. HIGHER SECONDARY SCHOOL', 'ഗവ. ഹയർ സെക്കൻഡറി സ്കൂൾ', '#f5efe0', '#1f3a7a');
  put('bank', 'civic', c + 40, -1, [22, 14], 10, 'BANK', 'ബാങ്ക്', '#1a4fa0', '#ffffff');
  if (T.feel === 'coast') { const p = [Math.round(seaV[0] * (sea - 40)), Math.round(seaV[1] * (sea - 40))]; places.push({ id: 'beach', kind: 'view', at: p, size: [10, 10], en: `${EN} BEACH`, ml: `${ML} ബീച്ച്`, bg: '#0077b6', fg: '#ffffff' }); }
  if (T.feel === 'backwater') { const p = [Math.round(seaV[0] * (lake - 30)), Math.round(seaV[1] * (lake - 30))]; places.push({ id: 'jetty', kind: 'view', at: p, size: [10, 10], en: 'BOAT JETTY', ml: 'ബോട്ട് ജെട്ടി', bg: '#2e6f6a', fg: '#ffffff' }); }
  if (T.feel === 'high') places.push({ id: 'viewpoint', kind: 'view', at: (() => { const p = at(half1, Math.min(plen(half1) - 30, 1100)); return [Math.round(p.x + 60), Math.round(p.z + 60)]; })(), size: [10, 10], en: 'VIEW POINT', ml: 'വ്യൂ പോയിന്റ്', bg: '#2d6a4f', fg: '#ffffff' });

  // welcome arches at both ends of town, and green boards pointing to the real neighbouring towns
  const signs = [];
  const archS = [Math.max(120, c - 900), Math.min(mainLen - 120, c + 1000)];
  for (const s of archS) { const p = at(main, s); signs.push({ kind: 'arch', at: [Math.round(p.x), Math.round(p.z)], road: 'main', ml: `സ്വാഗതം • ${ML}`, en: `WELCOME TO ${EN}` }); }
  { const p = at(main, c - 140); signs.push({ kind: 'green', at: [Math.round(p.x - p.dz * 12), Math.round(p.z + p.dx * 12)], road: 'main', ml: B.o ? `← ${B.o.ml}   ${A.o.ml} →` : `${A.o.ml} →`, en: B.o ? `← ${B.o.en.toUpperCase()}    ${A.o.en.toUpperCase()} →` : `${A.o.en.toUpperCase()} →` }); }
  if (second && second.length > 3) { const p = at(second, 60); signs.push({ kind: 'green', at: [Math.round(p.x - p.dz * 10), Math.round(p.z + p.dx * 10)], road: 'second', ml: `↑ ${C.o.ml}`, en: `↑ ${C.o.en.toUpperCase()}` }); }
  if (sea) { const p = at(half1, 200); signs.push({ kind: 'green', at: [Math.round(p.x - p.dz * 12), Math.round(p.z + p.dx * 12)], road: 'main', ml: 'ബീച്ച്', en: 'BEACH' }); }

  // parked vehicles near the bus stand and along the main road
  const vehicles = [];
  { const bs = at(main, c - 60); const ang = Math.atan2(bs.dx, bs.dz);
    for (let i = 0; i < 3; i++) vehicles.push(['auto', Math.round(bs.x + bs.dx * (8 + i * 4) - bs.dz * 8), Math.round(bs.z + bs.dz * (8 + i * 4) + bs.dx * 8), ang + 1.57]);
    vehicles.push(['car', Math.round(bs.x - bs.dx * 30 - bs.dz * 9), Math.round(bs.z - bs.dz * 30 + bs.dx * 9), ang]);
    vehicles.push(['bike', Math.round(bs.x + bs.dx * 30 + bs.dz * 9), Math.round(bs.z + bs.dz * 30 - bs.dx * 9), ang]);
    for (const [t, s] of [['auto', c + 260], ['car', c + 420], ['bike', c - 250], [T.feel === 'high' ? 'jeep' : 'auto', c + 600]]) { const p = at(main, s); vehicles.push([t, Math.round(p.x - p.dz * 8), Math.round(p.z + p.dx * 8), Math.atan2(p.dx, p.dz)]); }
  }
  // races: the loop through the bypass, and a run from arch to arch
  const races = [];
  if (loop) { const cps = [...half1.filter((_, i) => i > 0 && i % 2 === 0 && plen(half1.slice(0, i + 1)) < 520), loop[0], loop[1], loop[2], ...second.filter((_, i) => i > 0 && plen(second.slice(0, i + 1)) < 420).reverse(), [0, 0]]; races.push({ id: 'loop', ml: 'നഗരം ചുറ്റി', en: 'Town loop', laps: 1, start: [Math.round(at(main, c - 40).x), Math.round(at(main, c - 40).z)], cps }); }
  { const s0 = archS[0] + 30, s1 = archS[1] - 30; const cps = []; for (let s = s0 + 140; s < s1; s += 140) { const p = at(main, s); cps.push([Math.round(p.x), Math.round(p.z)]); } const p0 = at(main, s0); races.push({ id: 'sprint', ml: `${B.o ? B.o.ml + ' ഭാഗം' : 'ടൗൺ'} → ${A.o.ml} ഭാഗം`, en: 'Arch to arch', laps: 1, start: [Math.round(p0.x), Math.round(p0.z)], cps }); }

  // hills: the Ghats are to the east; the high range is all around; none on the sea side
  const hills = [];
  for (let i = 0; i < F.hills; i++) {
    let a = T.feel === 'high' ? R() * Math.PI * 2 : Math.PI / 2 + (R() - 0.5) * 2.4; // east, in game axes
    if (sea && Math.abs(angDiff(a, T.seaDir)) < 1.2) a += Math.PI;
    const d = (T.feel === 'high' ? 900 : 1300) + R() * 700; hills.push([Math.round(Math.sin(a) * d), Math.round(Math.cos(a) * d), Math.round((T.feel === 'high' ? 300 : 220) + R() * 260)]);
  }

  const busRoutes = [...new Set([A.o?.ml, B.o?.ml, C?.o?.ml, ...near.map(n => n.o.ml)].filter(Boolean))].slice(0, 4);
  return {
    id, ready: true, model: true, name: T.en, ml: ML, region: D?.ml || 'കേരളം', district: T.d, taluk: T.taluk, feel: T.feel, at: T.at,
    scale: 1, palette: { grass: F.grass, grass2: F.grass2, soil: F.soil, road: '#3b3d42', water: F.water },
    spawn: [0, 0, A.ang], roads, rivers, places, signs, vehicles, races, hills, busRoutes,
    paddy: F.paddy, tea: T.feel === 'high', rubber: T.feel === 'rubber',
    near: near.map(n => ({ id: n.o.id, ml: n.o.ml, km: Math.round(n.km) })),
  };
}

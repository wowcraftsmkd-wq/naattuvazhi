// A tourist place as a small playable scene: the road in from the nearest town, a parking area, a welcome arch,
// and the place itself built by its kind (js/spots.js). Where it is, which towns are near and which way the sea
// lies are real; the scene itself is a model.
import { KTOWNS, DISTRICTS, COAST } from './kerala.js';
import { SPOTS } from './tourism.js';

const off = (a, b) => [(b[0] - a[0]) * 111320 * Math.cos(a[1] * Math.PI / 180), -(b[1] - a[1]) * 110570];
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// the towns nearest a place, nearest first, with how far (km) and which way (angle, x east z south)
export function nearTowns(at, n = 4) {
  return KTOWNS.map(t => { const [dx, dz] = off(at, t.at); return { t, km: Math.hypot(dx, dz) / 1000, ang: Math.atan2(dx, dz) }; }).sort((a, b) => a.km - b.km).slice(0, n);
}
// direction to the sea from a point: towards the nearest point of the coastline
function seaDir(at) {
  let best = 1e9, dir = -Math.PI / 2;
  for (const c of COAST) { const [dx, dz] = off(at, c); const d = Math.hypot(dx, dz); if (d < best) { best = d; dir = Math.atan2(dx, dz); } }
  return { dir, km: best / 1000 };
}
const PAL = {
  beach: { grass: '#6a9a3e', grass2: '#8aa75a', soil: '#c9a46a', water: '#2a7f9e' },
  backwater: { grass: '#5b9a3a', grass2: '#4a8a30', soil: '#9a7a4a', water: '#2e6f6a' },
  hill: { grass: '#4f7f36', grass2: '#3f6f2e', soil: '#8a5a32', water: '#3a7f9a' },
  forest: { grass: '#3f7030', grass2: '#355f28', soil: '#7a5030', water: '#2f6f7a' },
  town: { grass: '#5f8f3a', grass2: '#4d7a2e', soil: '#a86b3c', water: '#2f7fa0' },
};
const palOf = t => ({ beach: 'beach', backwater: 'backwater', island: 'backwater', lake: 'backwater', hill: 'hill', view: 'hill', wild: 'forest', falls: 'forest', cave: 'hill', dam: 'forest' })[t] || 'town';

export function genSpot(id) {
  const S = SPOTS.find(s => s.id === id); if (!S) return null;
  const R = rng(hash(id)); const D = DISTRICTS.find(d => d.id === S.d);
  const near = nearTowns(S.at, 4); const N0 = near[0];
  const sd = seaDir(S.at);
  const t = S.type;
  // which way the road comes in from: from the nearest town; by the sea, always from the land side
  let a = N0.ang; if (t === 'beach' || (sd.km < 2 && (t === 'fort' || t === 'church' || t === 'mosque'))) a = sd.dir + Math.PI;
  const dv = [Math.sin(a), Math.cos(a)], pv = [dv[1], -dv[0]];
  const P = (along, side) => [Math.round(dv[0] * along + pv[0] * side), Math.round(dv[1] * along + pv[1] * side)];
  // the road in: from 700 m out to the parking, with a gentle bend
  const bend = (R() - 0.5) * 90; const main = [P(720, bend), P(520, bend * 0.6), P(330, -bend * 0.4), P(160, 0), P(70, 0)];
  const roads = [
    { id: 'in', ml: `${N0.t.ml} – ${S.ml} റോഡ്`, w: 10, main: true, bare: true, pts: main },
    { id: 'park', ml: 'പാർക്കിംഗ്', w: 8, bare: true, link: true, pts: [P(70, 0), P(70, 26), P(34, 26), P(34, -26), P(70, -26), P(70, 0)] },
  ];
  const rivers = [];
  const seaLine = (d, ext) => [-1, -0.5, 0, 0.5, 1].map(k => P(-d, 0).map((v, i) => v + pv[i] * k * ext));
  if (t === 'beach' || (sd.km < 1.5 && (t === 'fort' || t === 'church' || t === 'mosque'))) rivers.push({ ml: 'അറബിക്കടൽ', w: 3000, sea: true, pts: seaLine((t === 'beach' ? 70 : 150) + 1500, 5000) });
  const lakeW = { backwater: 220, island: 320, lake: 200 }[t] || (id === 'sp-thekkady' || id === 'sp-gavi' ? 240 : 0);
  if (lakeW) rivers.push({ ml: t === 'lake' || id === 'sp-thekkady' ? 'തടാകം' : 'കായൽ', w: lakeW, lake: true, pts: seaLine(40 + lakeW / 2, 2400).map(([x, z]) => [x + Math.round((R() - 0.5) * 40), z + Math.round((R() - 0.5) * 40)]) });
  if (t === 'dam') rivers.push({ ml: 'ജലാശയം', w: 420, lake: true, pts: seaLine(150 + 210, 2400) });
  if (t === 'falls') rivers.push({ ml: 'പുഴ', w: 16, pts: [P(-95, 0), P(-60, 60), P(-40, 200), P(-60, 420), P(-30, 800)] });
  if (t === 'dam') rivers.push({ ml: 'പുഴ', w: 14, pts: [P(-128, 0), P(-90, 70), P(-60, 260), P(-90, 600)] });
  // the place's board by the parking; beach and backwater places double as the beach / jetty the game knows
  const pid = t === 'beach' ? 'beach' : lakeW ? 'jetty' : 'spot';
  const places = [{ id: pid, kind: 'view', at: P(22, 30), size: [5, 1], en: S.en.toUpperCase(), ml: S.ml, bg: '#0b3d2e', fg: '#ffffff' }];
  if (pid !== 'spot') places.push({ id: 'spot', kind: 'view', at: P(22, -30), size: [5, 1], en: S.en.toUpperCase(), ml: S.ml, bg: '#0b3d2e', fg: '#ffffff' });
  const signs = [{ kind: 'arch', at: P(300, 0), road: 'in', ml: `സ്വാഗതം • ${S.ml}`, en: `WELCOME • ${S.en.toUpperCase()}` }];
  const vehicles = [['car', ...P(48, 18), a + Math.PI / 2], ['bike', ...P(56, -18), a - Math.PI / 2], ['auto', ...P(200, 9), a + Math.PI]];
  // hills: all around in the high range and forest, behind the place elsewhere; none on the sea side
  const hills = []; const nh = { hill: 16, view: 14, wild: 12, falls: 12, dam: 12, cave: 10 }[t] ?? (sd.km < 3 ? 2 : 5);
  for (let i = 0; i < nh; i++) {
    let ha = R() * Math.PI * 2; if (sd.km < 3 && Math.cos(ha - sd.dir) > 0.2) ha += Math.PI;
    const r = Math.round(({ hill: 150, view: 150, wild: 130, falls: 120, dam: 130, cave: 110 }[t] || 160) + R() * 110); // the game draws a hill twice this wide
    const d = 2.3 * r + 260 + R() * 520; hills.push([Math.round(Math.sin(ha) * d), Math.round(Math.cos(ha) * d), r]);
  }
  const tea = t === 'hill' && ['idukki', 'palakkad', 'thiruvananthapuram', 'wayanad'].includes(S.d);
  return {
    id, ready: true, model: true, spotOf: S, name: S.en, ml: S.ml, region: D?.ml || 'കേരളം', district: S.d, at: S.at,
    scale: 1, palette: PAL[palOf(t)], spawn: [...P(52, 0), a + Math.PI],
    roads, rivers, places, signs, vehicles, races: [], hills, busRoutes: near.slice(0, 3).map(n => n.t.ml),
    paddy: t === 'backwater' || t === 'island' ? 1.2 : t === 'beach' ? 0.3 : 0, tea, rubber: false,
    near: near.map(n => ({ id: n.t.id, ml: n.t.ml, km: Math.round(n.km) })),
    spot: { type: t, id, toward: a + Math.PI, F: P(-90, 0), dv, pv },
  };
}

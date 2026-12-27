// നാട്ടുവഴി — the real map. MapLibre GL on OpenStreetMap (OpenFreeMap tiles, no key, no billing) with real hills from
// the open Terrain Tiles. The town itself is drawn from the game's own world (roads, rivers, paddy fields, ponds and every
// building with its height and tiled roof), placed on the real ground, so a tap on the map lands you on the same spot in
// the game. Outside the town the real OpenStreetMap roads, forests and rivers carry on, and every town and tourist place
// of Kerala sits on it. Only towns and main places are named, never shops.
import { KTOWNS } from './kerala.js';

const ML_JS = 'vendor/maplibre/maplibre-gl.js?v=5242', ML_CSS = 'vendor/maplibre/maplibre-gl.css?v=5242';
const OMT = 'https://tiles.openfreemap.org/planet';
const DEM = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
const KERALA = [[74.75, 8.1], [77.55, 12.9]];
let box = null, map = null, loading = null, markers = [];

function loadML() {
  if (window.maplibregl) return Promise.resolve(window.maplibregl);
  if (loading) return loading;
  loading = new Promise((res, rej) => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ML_CSS; document.head.appendChild(l);
    const s = document.createElement('script'); s.src = ML_JS; s.async = true;
    s.onload = () => window.maplibregl ? res(window.maplibregl) : rej(new Error('maplibre missing'));
    s.onerror = () => rej(new Error('maplibre load')); document.head.appendChild(s);
    setTimeout(() => rej(new Error('maplibre timeout')), 20000);
  });
  loading.catch(() => { loading = null; });
  return loading;
}
export function realMapOK() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
export function realMapOpen() { return !!box; }

// game metres (x east, z south) around the town's origin <-> longitude / latitude
export function geo(origin) {
  const [lon0, lat0] = origin; const kx = 111320 * Math.cos(lat0 * Math.PI / 180), kz = 110574;
  return { ll: (x, z) => [lon0 + x / kx, lat0 - z / kz], xz: (lon, lat) => ({ x: (lon - lon0) * kx, z: (lat0 - lat) * kz }) };
}
const FC = f => ({ type: 'FeatureCollection', features: f });
function rect(G, x, z, w, d, rot) { // a rotated w × d box around (x, z), as the game turns it (three.js rotation.y)
  const c = Math.cos(rot), s = Math.sin(rot); const P = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, b]) => G.ll(x + a * c + b * s, z - a * s + b * c));
  P.push(P[0]); return [P];
}
function circle(G, x, z, r, n = 18) { const P = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; P.push(G.ll(x + Math.cos(a) * r, z + Math.sin(a) * r)); } return [P]; }

// everything the town map draws, straight from the built world
export function townGeoJSON(W, G) {
  const b = W.bounds;
  // the town's ground, fading out at its edge into the real map around it
  const box_ = m => [[G.ll(b.minX - m, b.minZ - m), G.ll(b.maxX + m, b.minZ - m), G.ll(b.maxX + m, b.maxZ + m), G.ll(b.minX - m, b.maxZ + m), G.ll(b.minX - m, b.minZ - m)]];
  const ground = FC([0, 40, 80, 120].map((m, i) => ({ type: 'Feature', properties: { o: i ? 0.3 : 1 }, geometry: { type: 'Polygon', coordinates: box_(m) } })));
  const MT = W.mapTrees || {}; let yt = []; try { yt = W.yardTrees?.(b.minX, b.minZ, b.maxX, b.maxZ) || []; } catch (e) { }
  const trees = FC([...(MT.palms || []).map(t => [t, 'p']), ...(MT.trees || []).map(t => [t, 't']), ...yt.map(t => [t, t[4] ? 'p' : 't'])].map(([t, k]) => ({ type: 'Feature', properties: { k, s: t[3] || 1 }, geometry: { type: 'Point', coordinates: G.ll(t[0], t[1]) } })));
  const line = r => ({ type: 'LineString', coordinates: r.gpts.map(p => G.ll(p[0], p[1])) });
  const roads = FC(W.roads.filter(r => r.gpts?.length > 1).map(r => ({ type: 'Feature', properties: { w: r.hw * 2, k: r.lane ? 'lane' : r.main ? 'main' : 'road' }, geometry: line(r) })));
  const rivers = FC((W.rivers || []).filter(r => r.gpts?.length > 1 && !r.sea).map(r => ({ type: 'Feature', properties: { w: r.hw * 2 }, geometry: line(r) })));
  const C = W.country || {};
  const fields = FC((C.cells || []).map(c => ({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: rect(G, c.x + 18, c.z + 18, 35.4, 35.4, 0) } })));
  const ponds = FC((C.ponds || []).map(p => ({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: rect(G, p.x, p.z, p.w, p.d, p.rot || 0) } })));
  const bodies = FC((W.bodies || []).map(([x, z, w, d, H, rot, c]) => ({ type: 'Feature', properties: { h: H, c }, geometry: { type: 'Polygon', coordinates: rect(G, x, z, w, d, rot) } })));
  const roofs = FC((W.roofs || []).map(([x, z, w, d, h, rot, y]) => ({ type: 'Feature', properties: { b: y, h: y + Math.min(h * 0.6, 2.2) }, geometry: { type: 'Polygon', coordinates: rect(G, x, z, w * 0.86, d * 0.86, rot) } })));
  const yards = FC((W.sport ? [W.sport.ground] : []).filter(Boolean).map(g => ({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: rect(G, g.x, g.z, g.w, g.d, g.rot || 0) } })));
  return { ground, roads, rivers, fields, ponds, bodies, roofs, yards, trees };
}

// metres to pixels at this latitude: a road is as wide on the map as in the game at every zoom
const MW = (k = 1) => ['interpolate', ['exponential', 2], ['zoom'], 10, ['*', ['get', 'w'], 0.0067 * k], 20, ['*', ['get', 'w'], 6.82 * k]];

export function mapStyle(T, { terrain = true, osm = true } = {}) {
  const S = { version: 8, sources: {}, layers: [] };
  S.sources.dem = { type: 'raster-dem', tiles: [DEM], encoding: 'terrarium', tileSize: 256, maxzoom: 12, attribution: 'ഉയരം: <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a>' };
  if (osm) S.sources.omt = { type: 'vector', url: OMT, attribution: '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>' };
  const L = l => S.layers.push(l);
  L({ id: 'bg', type: 'background', paint: { 'background-color': '#c4db92' } });
  if (osm) {
    L({ id: 'land-wood', type: 'fill', source: 'omt', 'source-layer': 'landcover', filter: ['in', ['get', 'class'], ['literal', ['wood', 'forest']]], paint: { 'fill-color': '#8fbb6c', 'fill-opacity': 0.9 } });
    L({ id: 'land-grass', type: 'fill', source: 'omt', 'source-layer': 'landcover', filter: ['in', ['get', 'class'], ['literal', ['grass', 'farmland', 'wetland', 'scrub']]], paint: { 'fill-color': '#bfd88d', 'fill-opacity': 0.85 } });
    L({ id: 'land-town', type: 'fill', source: 'omt', 'source-layer': 'landuse', filter: ['in', ['get', 'class'], ['literal', ['residential', 'commercial', 'retail']]], paint: { 'fill-color': '#e9dcc0', 'fill-opacity': 0.6 } });
    L({ id: 'water', type: 'fill', source: 'omt', 'source-layer': 'water', paint: { 'fill-color': '#7cc0dc' } });
    L({ id: 'waterway', type: 'line', source: 'omt', 'source-layer': 'waterway', paint: { 'line-color': '#7cc0dc', 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.6, 14, 3, 18, 10] } });
  }
  if (terrain) L({ id: 'hills', type: 'hillshade', source: 'dem', paint: { 'hillshade-shadow-color': '#4d5f38', 'hillshade-highlight-color': '#fff3cf', 'hillshade-accent-color': '#6e7f4c', 'hillshade-exaggeration': 0.45, 'hillshade-illumination-direction': 315 } });
  if (osm) {
    const big = ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary']]];
    L({ id: 'road-case', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 9, filter: big, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#c8b78c', 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 9, 1.4, 14, 6, 18, 26] } });
    L({ id: 'road-minor', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 12, filter: ['in', ['get', 'class'], ['literal', ['tertiary', 'minor', 'service', 'track']]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fbf5e6', 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 12, 0.6, 15, 2.5, 18, 9] } });
    L({ id: 'road-big', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 7, filter: big, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fffaf0', 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 7, 0.6, 14, 4.2, 18, 22] } });
  }
  if (T) {
    for (const k of Object.keys(T)) S.sources['t-' + k] = { type: 'geojson', data: T[k], buffer: 64, tolerance: 0.2 };
    L({ id: 't-ground', type: 'fill', source: 't-ground', paint: { 'fill-color': '#c2da8c', 'fill-opacity': ['get', 'o'] } });
    L({ id: 't-fields', type: 'fill', source: 't-fields', paint: { 'fill-color': '#9fcf5c', 'fill-outline-color': '#82ad48' } });
    L({ id: 't-yards', type: 'fill', source: 't-yards', paint: { 'fill-color': '#7fbf55' } });
    L({ id: 't-ponds', type: 'fill', source: 't-ponds', paint: { 'fill-color': '#5fb0d2', 'fill-outline-color': '#b5603f' } });
    L({ id: 't-rivers', type: 'line', source: 't-rivers', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#68b6d6', 'line-width': MW() } });
    L({ id: 't-road-case', type: 'line', source: 't-roads', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['match', ['get', 'k'], 'lane', '#c98a5c', '#b9ab88'], 'line-width': ['interpolate', ['exponential', 2], ['zoom'], 10, ['+', 1, ['*', ['get', 'w'], 0.01]], 20, ['*', ['+', ['get', 'w'], 6], 6.82]] } });
    L({ id: 't-roads', type: 'line', source: 't-roads', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['match', ['get', 'k'], 'lane', '#efe2c4', 'main', '#77797f', '#8b8d92'], 'line-width': MW() } });
    L({ id: 't-centre', type: 'line', source: 't-roads', minzoom: 15.5, filter: ['==', ['get', 'k'], 'main'], paint: { 'line-color': '#f2c230', 'line-dasharray': [3, 3], 'line-width': ['interpolate', ['exponential', 2], ['zoom'], 15.5, 0.6, 20, 4] } });
    // coconut palms and mango trees as round crowns lying on the ground, sized in metres
    L({ id: 't-trees', type: 'circle', source: 't-trees', minzoom: 13, paint: { 'circle-color': ['match', ['get', 'k'], 'p', '#4f8a3a', '#3f7a35'], 'circle-opacity': 0.92, 'circle-stroke-color': '#2e5a26', 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 14, 0, 17, 1],
      'circle-radius': ['interpolate', ['exponential', 2], ['zoom'], 13, ['*', ['get', 's'], 0.4], 16, ['*', ['get', 's'], 2.6], 20, ['*', ['get', 's'], ['match', ['get', 'k'], 'p', 34, 40]]], 'circle-pitch-alignment': 'map', 'circle-pitch-scale': 'map' } });
    L({ id: 't-bodies', type: 'fill-extrusion', source: 't-bodies', minzoom: 13.5, paint: { 'fill-extrusion-color': ['get', 'c'], 'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-base': 0, 'fill-extrusion-opacity': 1, 'fill-extrusion-vertical-gradient': true } });
    L({ id: 't-roofs', type: 'fill-extrusion', source: 't-roofs', minzoom: 13.5, paint: { 'fill-extrusion-color': '#c4532e', 'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-base': ['get', 'b'], 'fill-extrusion-opacity': 1 } });
  }
  S.light = { anchor: 'map', color: '#fff1d6', intensity: 0.4, position: [1.3, 225, 35] };
  S.sky = { 'sky-color': '#79b5ea', 'horizon-color': '#f8e6c2', 'fog-color': '#f4e5c8', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.75, 'atmosphere-blend': 0.6 };
  if (terrain) S.terrain = { source: 'dem', exaggeration: 1.5 };
  return S;
}

const CSS = `#rmap{position:fixed;inset:0;z-index:60;background:#e4dcbd;font-family:"Anek Malayalam","Anek Latin",sans-serif;touch-action:none}
#rmap .rmCv{position:absolute;inset:0}
#rmap .rmTop{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 10px 8px;background:linear-gradient(#0f1b2bcc,#0f1b2b00);color:#fff;z-index:3;pointer-events:none}
#rmap .rmTop b{font-size:19px;font-weight:800;text-shadow:0 2px 6px #0008}#rmap .rmTop span{font-size:12px;opacity:.85;margin-right:auto}
#rmap .rmTop button{pointer-events:auto;border:0;border-radius:12px;padding:8px 11px;font:700 14px "Anek Malayalam",sans-serif;background:#ffffffee;color:#13223a;box-shadow:0 2px 8px #0004}
#rmap .rmTop .rmX{background:#13223a;color:#fff;font-size:18px;padding:6px 12px}
#rmap .rmPop{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(92vw,380px);background:#fffdf6;color:#1d2a3c;border-radius:18px;padding:12px 14px;box-shadow:0 8px 28px #0006;z-index:4}
#rmap .rmPop b{display:block;font-size:18px}#rmap .rmPop small{display:block;opacity:.7;margin:2px 0 8px}
#rmap .rmPop div{display:flex;gap:8px;flex-wrap:wrap}#rmap .rmPop button{flex:1;border:0;border-radius:12px;padding:10px 8px;font:700 15px "Anek Malayalam",sans-serif;background:#22c55e;color:#fff}
#rmap .rmPop button.alt{background:#e8eef6;color:#13223a}
#rmap .rmHint{position:absolute;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#13223acc;color:#fff;font-size:13px;padding:6px 12px;border-radius:20px;z-index:2;white-space:nowrap;pointer-events:none}
#rmap .rmLoad{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:17px;color:#13223a;z-index:5;background:#e4dcbd}
.rmk{font-family:"Anek Malayalam","Anek Latin",sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 2px 3px #0006)}
.rmk span{background:#fffdf6;color:#1d2a3c;border-radius:10px;padding:2px 8px;font-size:13px;font-weight:700;white-space:nowrap;border:2px solid #1d2a3c}
.rmk i{font-style:normal;font-size:20px;line-height:1}.rmk.town span{background:#13223a;color:#fff;border-color:#fff;font-size:14px}.rmk.town.cur span{background:#f2c230;color:#13223a}
.rmk.spot span{font-size:12px;border-width:1px}.rmk.ppl img{width:30px;height:30px;border-radius:50%;border:2px solid #fff;object-fit:cover}.rmk.ppl span{font-size:11px;padding:1px 6px}
.rmMe{width:20px;height:20px;border-radius:50%;background:#2f7bff;border:3px solid #fff;box-shadow:0 0 0 0 #2f7bff88;animation:rmP 1.6s infinite}
@keyframes rmP{0%{box-shadow:0 0 0 0 #2f7bff99}100%{box-shadow:0 0 0 18px #2f7bff00}}
#rmap .maplibregl-ctrl-attrib{font-size:10px}`;

export function closeRealMap() {
  markers.forEach(m => m.remove()); markers = [];
  try { map?.remove(); } catch (e) { }
  map = null; box?.remove(); box = null;
}

// opts: { mode: 'town' | 'kerala', origin, W, me: {x, z}, townId, townMl, homeId, spots, people: [{x, z, n, img}],
//         describe(x, z), onLand(x, z, name), onWalk(x, z, name), onWay(x, z, name), onTown(id), fallback(), esc, tr }
export async function openRealMap(o) {
  closeRealMap();
  const esc = o.esc || (s => String(s)), tr = o.tr || (s => s);
  if (!document.getElementById('rmCss')) { const st = document.createElement('style'); st.id = 'rmCss'; st.textContent = CSS; document.head.appendChild(st); }
  box = document.createElement('div'); box.id = 'rmap';
  const town = !!(o.W && o.origin) && o.mode !== 'kerala';
  box.innerHTML = `<div class="rmCv"></div><div class="rmTop"><b>${esc(town ? o.townMl || '' : 'കേരളം')}</b><span>${town ? 'യഥാർത്ഥ മാപ്പ് • 3D' : '14 ജില്ലകൾ • ' + KTOWNS.length + ' ടൗണുകൾ'}</span>
    ${o.origin ? `<button class="rmZ">${town ? '🗺️ കേരളം' : '🏙️ ' + esc(o.townMl || 'ടൗൺ')}</button>` : ''}<button class="rmP">2D</button><button class="rmX" aria-label="അടയ്ക്കാം">✕</button></div>
    <div class="rmHint">${town ? 'തൊട്ടാൽ അവിടെ ഇറങ്ങാം • രണ്ട് വിരൽ കൊണ്ട് തിരിക്കാം' : 'ടൗണിൽ തൊട്ടാൽ അങ്ങോട്ട് പോകാം'}</div><div class="rmPop hidden" style="display:none"></div><div class="rmLoad">മാപ്പ് വരുന്നു…</div>`;
  document.body.appendChild(box);
  const me = box; const fail = (e) => { if (box !== me) return; console.warn('real map', e); closeRealMap(); o.fallback?.(); };
  box.querySelector('.rmX').onclick = () => { closeRealMap(); o.onClose?.(); };
  if (!realMapOK()) { fail('no webgl'); return; }
  let ml; try { ml = await loadML(); } catch (e) { fail(e); return; }
  if (box !== me) return;
  const G = o.origin ? geo(o.origin) : null;
  let T = null; try { if (town || (o.W && o.origin)) T = townGeoJSON(o.W, G); } catch (e) { console.warn('town map data', e); }
  const centre = town && o.me ? G.ll(o.me.x, o.me.z) : null;
  const lite = (navigator.hardwareConcurrency || 4) <= 4 || /iPhone|iPad|Android/.test(navigator.userAgent) && Math.min(screen.width, screen.height) < 400;
  try {
    map = new ml.Map({ container: box.querySelector('.rmCv'), style: mapStyle(T, { terrain: true }), center: centre || [76.3, 10.5], zoom: centre ? 15.6 : 6.6, pitch: centre ? 58 : 0, bearing: centre ? -18 : 0,
      maxPitch: 75, maxBounds: [[73.8, 7.2], [78.6, 13.8]], antialias: !lite, pixelRatio: Math.min(devicePixelRatio || 1, lite ? 1.5 : 2), fadeDuration: 0, attributionControl: { compact: true }, dragRotate: true, touchPitch: true, maxTileCacheSize: 200 });
  } catch (e) { fail(e); return; }
  if (!centre) map.fitBounds(KERALA, { padding: 30, duration: 0 });
  let loaded = false; const to = setTimeout(() => { if (!loaded) fail('map load timeout'); }, 25000);
  map.on('error', e => { if (!loaded && /webgl|context/i.test(String(e?.error?.message || ''))) fail(e.error); });
  map.on('load', () => { loaded = true; clearTimeout(to); box?.querySelector('.rmLoad')?.remove(); });
  map.on('webglcontextlost', () => fail('context lost'));

  const pop = box.querySelector('.rmPop');
  const hidePop = () => { pop.style.display = 'none'; };
  const showPop = (html, bind) => { pop.innerHTML = html; pop.style.display = 'block'; bind(); };
  const fmtD = d => d < 1000 ? Math.round(d) + ' മീ' : (d / 1000).toFixed(1) + ' കി.മീ';
  const placePop = (x, z, name, exact) => {
    const d = o.me ? Math.hypot(x - o.me.x, z - o.me.z) : 0; const walk = o.onWalk && d < 1500 && !o.inVehicle;
    showPop(`<b>${esc(name)}</b><small>${fmtD(d)} ദൂരം</small><div><button class="pGo">ഇവിടെ ഇറങ്ങാം ⬇️</button>${walk ? '<button class="alt pWalk">നടന്ന് 🚶</button>' : ''}<button class="alt pWay">വഴി 🧭</button></div>`, () => {
      pop.querySelector('.pGo').onclick = () => { closeRealMap(); o.onLand?.(x, z, name, exact); };
      const w = pop.querySelector('.pWalk'); if (w) w.onclick = () => { closeRealMap(); o.onWalk(x, z, name); };
      pop.querySelector('.pWay').onclick = () => { closeRealMap(); o.onWay?.(x, z, name); };
    });
  };
  const townPop = t => {
    const here = t.id === o.townId;
    showPop(`<b>${esc(t.ml)}</b><small>${esc(tr(t.en || ''))}${t.d ? ' • ' + esc(t.d) : ''}</small><div>${here ? '<button class="pIn">ടൗണിലേക്ക് 🏙️</button>' : '<button class="pTown">അങ്ങോട്ട് പോകാം 🚌</button>'}</div>`, () => {
      const a = pop.querySelector('.pTown'); if (a) a.onclick = () => { closeRealMap(); o.onTown?.(t.id); };
      const b = pop.querySelector('.pIn'); if (b) b.onclick = () => { hidePop(); flyTown(); };
    });
  };
  const mk = (ll, html, cls, onTap, minZ = 0, maxZ = 24) => {
    const el = document.createElement('div'); el.className = 'rmk ' + cls; el.innerHTML = html;
    el.addEventListener('click', ev => { ev.stopPropagation(); onTap(); });
    const m = new ml.Marker({ element: el, anchor: 'bottom' }).setLngLat(ll).addTo(map); m._z = [minZ, maxZ]; markers.push(m); return m;
  };
  // towns and tourist places of Kerala (seen when zoomed out), the main places of this town (seen close)
  for (const t of KTOWNS) mk(t.at, `<span>${esc(t.ml)}</span>`, 'town' + (t.id === o.townId ? ' cur' : ''), () => townPop(t), 0, 11.5);
  for (const s of o.spots || []) mk(s.at, `<i>${s.icon || '📍'}</i><span>${esc(s.ml)}</span>`, 'spot', () => { showPop(`<b>${s.icon || '📍'} ${esc(s.ml)}</b><small>${esc(s.info?.ml || '')}</small><div><button class="pTown">അങ്ങോട്ട് പോകാം 🚌</button></div>`, () => { pop.querySelector('.pTown').onclick = () => { closeRealMap(); o.onTown?.(s.id); }; }); }, 8.5, 12.5);
  if (G && o.W) {
    const ICON = { bus: '🚌', depot: '🚍', civic: '🏛️', school: '🏫', green: '🌳', view: '🔭', viewpoint: '🔭', cinema: '🎬', arch: '⛩️', ground: '⚽' };
    for (const p of o.W.places || []) { if (!ICON[p.kind]) continue; mk(G.ll(p.x, p.z), `<i>${ICON[p.kind]}</i><span>${esc(p.ml)}</span>`, 'place', () => placePop(p.x, p.z, p.ml, false), 14.2); }
    // players' houses (with their names) and the free plots where a house can still go
    for (const h of o.homes || []) { if (h.free) mk(G.ll(h.x, h.z), '<i>🔑</i>', 'spot', () => placePop(h.gx, h.gz, '🔑 ' + h.code + ' • ഫ്രീ പ്ലോട്ട്', true), 16); else mk(G.ll(h.x, h.z), `<i>🏠</i><span>${esc(h.hn)}</span>`, h.mine ? 'town cur' : 'place', () => placePop(h.gx, h.gz, '🏠 ' + h.hn + (h.n ? ' • ' + h.n : ''), true), h.mine ? 13 : 15.2); }
    for (const r of o.people || []) mk(G.ll(r.x, r.z), `<img src="${esc(r.img || '')}" alt=""><span>${esc(r.n || '')}</span>`, 'ppl', () => placePop(r.x + 2, r.z + 2, '👤 ' + (r.n || ''), true), 13);
    if (o.me) { const el = document.createElement('div'); el.className = 'rmMe'; markers.push(Object.assign(new ml.Marker({ element: el }).setLngLat(G.ll(o.me.x, o.me.z)).addTo(map), { _z: [0, 24] })); }
  }
  const vis = () => { const z = map.getZoom(); for (const m of markers) { const on = z >= m._z[0] && z < m._z[1]; const el = m.getElement(); if (el._on !== on) { el._on = on; el.style.display = on ? '' : 'none'; } } };
  map.on('zoom', vis); vis();

  // a tap on open ground in town: say what is there (field, pond, river, road) and offer to land
  map.on('click', e => {
    if (!G || !o.W) { hidePop(); return; }
    const p = G.xz(e.lngLat.lng, e.lngLat.lat), b = o.W.bounds;
    if (p.x < b.minX || p.x > b.maxX || p.z < b.minZ || p.z > b.maxZ) { hidePop(); return; }
    const name = o.describe?.(p.x, p.z) || '📍 ഇവിടെ'; placePop(p.x, p.z, name, true);
  });
  map.on('dragstart', hidePop);
  const flyTown = () => { if (!G) return; const c = o.me ? G.ll(o.me.x, o.me.z) : o.origin; map.flyTo({ center: c, zoom: 15.6, pitch: 58, bearing: -18, duration: 2200, essential: true }); setTop(true); };
  const flyKerala = () => { map.fitBounds(KERALA, { padding: 30, pitch: 0, bearing: 0, duration: 2200 }); setTop(false); };
  let inTown = town;
  const setTop = t => { inTown = t; const z = box?.querySelector('.rmZ'); if (z) z.textContent = t ? '🗺️ കേരളം' : '🏙️ ' + (o.townMl || 'ടൗൺ'); const tb = box?.querySelector('.rmTop b'); if (tb) tb.textContent = t ? (o.townMl || '') : 'കേരളം'; };
  const zb = box.querySelector('.rmZ'); if (zb) zb.onclick = () => { hidePop(); inTown ? flyKerala() : flyTown(); };
  const pb = box.querySelector('.rmP'); pb.onclick = () => { const flat = map.getPitch() > 5; map.easeTo({ pitch: flat ? 0 : 58, duration: 700 }); pb.textContent = flat ? '3D' : '2D'; };
  setTimeout(() => { const h = box?.querySelector('.rmHint'); if (h) h.style.display = 'none'; }, 6000);
}

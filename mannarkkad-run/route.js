// Run Kerala Run: "the next route, your town?" A map of Kerala (MapLibre GL, drawn from the game's own district shapes,
// with real hill shading of the Western Ghats from the free AWS terrain tiles: no map company, no key, no bill).
// Each town shows how many want it as the next route. One vote per phone (the same private key the game uses), plus the
// Instagram comment counts the admin types in on the dashboard. ?reel=1 flies over the leaders for a screen recording.
import { KTOWNS, DISTRICTS, COAST } from '../js/kerala.js';
import * as Net from '../js/net.js';
import { ADMIN_PK } from '../js/listings.js';

const $ = id => document.getElementById(id);
const QS = new URLSearchParams(location.search), REEL = QS.has('reel');
const EN = (() => { try { return localStorage.getItem('nv_lang') === 'en'; } catch (e) { return false; } })();
const URL_SELF = 'https://wowcraftsmkd-wq.github.io/naattuvazhi/mannarkkad-run/route.html';
const R1 = 'mannarkkad'; // Route 1 is ready
const TOWN = Object.fromEntries(KTOWNS.map(t => [t.id, t]));
const DNAME = Object.fromEntries(DISTRICTS.map(d => [d.id, EN ? d.en : d.ml]));
const nm = t => EN ? t.en : t.ml;
if (REEL) document.body.classList.add('reel');
if (EN) { $('head').innerHTML = '<h1>Which town is the next route?</h1><p><b>Route 1: Mannarkkad is ready</b> · vote for your town</p>'; $('bVote').textContent = '🗳️ Vote for my town'; $('note').textContent = 'One vote per phone · Instagram comments count too'; $('bBack').innerHTML = '← <span>Game</span>'; $('q').placeholder = 'Search your town'; }

// ---------------- votes ----------------
let acc = null; try { acc = Net.account(); } catch (e) { }
let my = (() => { try { return localStorage.getItem('nv_route_my') || ''; } catch (e) { return ''; } })();
let V = { app: {}, ig: {}, voters: 0 };
try { const c = JSON.parse(localStorage.getItem('nv_route_cache') || 'null'); if (c && c.app) V = c; } catch (e) { }
const total = id => (V.app[id] || 0) + (V.ig[id] || 0);
const ranked = () => KTOWNS.filter(t => t.id !== R1 && total(t.id) > 0).sort((a, b) => total(b.id) - total(a.id));
async function loadVotes() {
  const [a, ig] = await Promise.all([Net.fetchRouteVotes().catch(() => null), ADMIN_PK ? Net.fetchRouteIG(ADMIN_PK).catch(() => ({})) : {}]);
  if (a) { V.app = a.count; V.voters = a.voters; if (acc && a.byPk[acc.pk]) { my = a.byPk[acc.pk]; try { localStorage.setItem('nv_route_my', my); } catch (e) { } } }
  V.ig = ig || {}; try { localStorage.setItem('nv_route_cache', JSON.stringify(V)); } catch (e) { }
  render(true);
}

// ---------------- the map ----------------
const KB = [[74.82, 8.15], [77.45, 12.82]];
const rings = []; for (const d of DISTRICTS) for (const r of d.poly) rings.push(r);
const TINTS = ['#3f7d52', '#4a8a5a', '#43804f', '#518f5f', '#3a744a', '#4d8656', '#467f51'];
const districts = { type: 'FeatureCollection', features: DISTRICTS.map((d, i) => ({ type: 'Feature', properties: { c: TINTS[i % TINTS.length] }, geometry: { type: 'Polygon', coordinates: d.poly } })) };
const mask = { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[60, 0], [95, 0], [95, 25], [60, 25], [60, 0]], ...rings.map(r => r.slice().reverse())] } };
const coast = { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: COAST } };
const townsGeo = () => ({ type: 'FeatureCollection', features: KTOWNS.map(t => ({ type: 'Feature', properties: { id: t.id, v: total(t.id), r1: t.id === R1 ? 1 : 0, me: t.id === my ? 1 : 0 }, geometry: { type: 'Point', coordinates: t.at } })) });
const DEM = { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 12, attribution: 'Terrain: <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank">Mapzen / AWS Open Data</a> · Kerala shapes: OpenStreetMap contributors' };
const style = {
  version: 8,
  sources: { dist: { type: 'geojson', data: districts }, mask: { type: 'geojson', data: mask }, coast: { type: 'geojson', data: coast }, towns: { type: 'geojson', data: townsGeo() }, dem: DEM, dem3: { ...DEM } },
  layers: [
    { id: 'bg', type: 'background', paint: { 'background-color': '#0b1d2c' } },
    // the land coloured by its real height (sea blue below 0 m, paddy green on the coast, forest green up the Ghats, rock at the peaks)
    { id: 'relief', type: 'color-relief', source: 'dem', paint: { 'color-relief-color': ['interpolate', ['linear'], ['elevation'], -60, '#0c2638', -1, '#14405c', 0, '#1d5574', 1, '#6aa15e', 40, '#5c9a55', 250, '#4b8a4d', 700, '#3c7444', 1300, '#5d7a4c', 2000, '#9a9070', 2600, '#c9bfa4'] } },
    { id: 'shade', type: 'hillshade', source: 'dem', paint: { 'hillshade-exaggeration': 0.75, 'hillshade-shadow-color': '#0f2a1b', 'hillshade-highlight-color': '#fff2cf', 'hillshade-accent-color': '#2e5b3b', 'hillshade-illumination-direction': 315 } },
    { id: 'dline', type: 'line', source: 'dist', paint: { 'line-color': 'rgba(255,255,255,0.28)', 'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.6, 10, 1.4] } },
    { id: 'sea', type: 'fill', source: 'mask', paint: { 'fill-color': '#0b1d2c', 'fill-opacity': 0.82 } },
    { id: 'glow', type: 'line', source: 'coast', paint: { 'line-color': '#5cc8ff', 'line-width': 6, 'line-blur': 6, 'line-opacity': 0.45 } },
    { id: 'coastL', type: 'line', source: 'coast', paint: { 'line-color': '#a6e3ff', 'line-width': 1.3, 'line-opacity': 0.9 } },
    { id: 'dots', type: 'circle', source: 'towns', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 6, 2.4, 10, 5], 'circle-color': '#fff3c4', 'circle-opacity': 0.85, 'circle-stroke-width': 1, 'circle-stroke-color': '#3a2a0a' } },
    { id: 'halo', type: 'circle', source: 'towns', filter: ['any', ['>', ['get', 'v'], 0], ['==', ['get', 'r1'], 1]], paint: { 'circle-radius': ['+', 10, ['*', 4.2, ['sqrt', ['get', 'v']]]], 'circle-color': ['case', ['==', ['get', 'r1'], 1], '#5ee38f', '#ffc21a'], 'circle-opacity': 0.28, 'circle-blur': 0.6 } },
    { id: 'core', type: 'circle', source: 'towns', filter: ['any', ['>', ['get', 'v'], 0], ['==', ['get', 'r1'], 1]], paint: { 'circle-radius': ['+', 5, ['*', 1.6, ['sqrt', ['get', 'v']]]], 'circle-color': ['case', ['==', ['get', 'r1'], 1], '#5ee38f', '#ffd24a'], 'circle-stroke-width': 2, 'circle-stroke-color': '#1b1406' } },
  ],
};
const portrait = innerWidth < innerHeight;
const pad = () => portrait ? { top: 110, bottom: REEL ? 40 : 250, left: 14, right: 14 } : { top: 70, bottom: 20, left: 30, right: innerWidth >= 900 ? 440 : 350 };
// on a phone held upright, turn the map so Kerala's long coast stands straight up the screen: it fills the screen
function homeView() { const p = pad(); if (!portrait) return { bounds: KB, fitBoundsOptions: { padding: p } }; const h = innerHeight - p.top - p.bottom; const z = Math.log2(77000 * h / 600000); return { center: [76.28, 10.5], zoom: z, bearing: -25 }; }
const flyHome = (o = {}) => { const v = homeView(); if (v.bounds) map.fitBounds(v.bounds, { padding: pad(), bearing: 0, ...o }); else map.easeTo({ center: v.center, zoom: v.zoom, bearing: v.bearing, ...o }); };
const map = new maplibregl.Map({ container: 'map', style, ...homeView(), attributionControl: { compact: true }, dragRotate: false, pitchWithRotate: false, maxPitch: 70, minZoom: 5.2, maxZoom: 12.5, fadeDuration: 0 });
map.touchZoomRotate.disableRotation();
map.on('load', () => {
  window.__routeOK = 1; clearTimeout(window.__routeBoot);
  if (REEL || QS.has('t3d')) try { map.setTerrain({ source: 'dem3', exaggeration: 1.6 }); } catch (e) { }
  map.easeTo({ pitch: 24, duration: 1600 });
  render(false); if (REEL) setTimeout(tour, 1800);
});
map.on('click', 'core', e => { const id = e.features?.[0]?.properties?.id; if (id) focus(id); });
map.on('click', 'dots', e => { const id = e.features?.[0]?.properties?.id; if (id && !REEL) openPick(id); });

// labels: little flags over the towns people want (Malayalam needs a real font, so these are page elements)
const labels = new Map();
function setLabels(pop) {
  const show = new Set([R1, ...ranked().slice(0, portrait ? 7 : 14).map(t => t.id)]); if (my) show.add(my);
  for (const [id, m] of labels) if (!show.has(id)) { m.remove(); labels.delete(id); }
  for (const id of show) {
    const t = TOWN[id]; if (!t) continue; const n = total(id);
    let m = labels.get(id);
    if (!m) { const el = document.createElement('div'); el.className = 'tl'; el.onclick = ev => { ev.stopPropagation(); focus(id); }; m = new maplibregl.Marker({ element: el, anchor: 'bottom' }).setLngLat(t.at).addTo(map); labels.set(id, m); }
    const el = m.getElement(); const old = el.dataset.n;
    el.classList.add('tl'); el.classList.toggle('r1', id === R1); el.classList.toggle('me', id === my); // keep the map's own marker classes
    el.innerHTML = `<div class="p">${nm(t)}${id === R1 ? '<b>✓ Route 1</b>' : `<b>${n}</b>`}</div><div class="t"></div>`;
    if (pop && old !== String(n)) { el.classList.add('pop'); setTimeout(() => el.classList.remove('pop'), 800); }
    el.dataset.n = n;
  }
  declutter();
}
// flags that would sit on top of each other: the town with fewer votes steps aside (Route 1 and your own town always show)
let declT = 0; function declutter() { if (declT) return; declT = requestAnimationFrame(() => { declT = 0; const order = [R1, my, ...ranked().map(t => t.id)].filter((v, i, a) => v && a.indexOf(v) === i); const kept = [];
  for (const id of order) { const m = labels.get(id); if (!m) continue; const p = m.getElement().querySelector('.p'); if (!p) continue; m.getElement().style.visibility = 'visible'; const r = p.getBoundingClientRect();
    const hit = kept.some(k => r.left < k.right - 2 && r.right > k.left + 2 && r.top < k.bottom - 1 && r.bottom > k.top + 1); if (hit && id !== R1 && id !== my) m.getElement().style.visibility = 'hidden'; else kept.push(r); } }); }
map.on('move', declutter);
function render(pop) {
  if (map.loaded() || map.isStyleLoaded()) { try { map.getSource('towns').setData(townsGeo()); } catch (e) { } setLabels(pop); }
  const list = ranked(); const top = list.slice(0, portrait && innerHeight < 900 ? 3 : 5); const mx = Math.max(1, ...top.map(t => total(t.id)));
  const sum = KTOWNS.reduce((a, t) => a + total(t.id), 0);
  $('tot').textContent = sum ? (EN ? `${sum} votes` : `${sum} വോട്ടുകൾ`) : '';
  $('rows').innerHTML = top.length ? top.map((t, i) => `<div class="row${t.id === my ? ' me' : ''}"><i>${i + 1}</i><div><div class="nm">${nm(t)} <span style="opacity:.55;font-size:12px">${DNAME[t.d] || ''}</span></div><div class="bar"><u data-w="${Math.round(total(t.id) / mx * 100)}"></u></div></div><b>${total(t.id)}</b></div>`).join('')
    : `<div class="empty">${EN ? 'Be the first: vote for your town!' : 'ആദ്യത്തെ വോട്ട് നിങ്ങളുടേതാകട്ടെ!'}</div>`;
  requestAnimationFrame(() => document.querySelectorAll('.row .bar u').forEach(u => u.style.width = u.dataset.w + '%'));
  $('bVote').textContent = my && TOWN[my] ? (EN ? `✓ Your vote: ${nm(TOWN[my])} · change` : `✓ നിങ്ങളുടെ വോട്ട്: ${nm(TOWN[my])} · മാറ്റാം`) : (EN ? '🗳️ Vote for my town' : '🗳️ എന്റെ നാടിന് വോട്ട്');
  const tn = my && TOWN[my] ? nm(TOWN[my]) : '';
  const txt = EN ? `Run Kerala Run: ${tn ? 'make ' + tn + ' the next route' : 'which town is the next route'}? Vote here 👉 ` : `റൺ കേരള റൺ: ${tn ? 'അടുത്ത റൂട്ട് ' + tn + ' ആക്കാൻ' : 'അടുത്ത റൂട്ട് നിങ്ങളുടെ നാടാക്കാൻ'} വോട്ട് ചെയ്യൂ 👉 `;
  $('bShare').href = 'https://wa.me/?text=' + encodeURIComponent(txt + URL_SELF);
}
function focus(id) { const t = TOWN[id]; if (!t) return; map.flyTo({ center: t.at, zoom: 9.6, pitch: 55, duration: 1600, essential: true, padding: pad() }); }
let toastT = 0; function toast(b, s) { $('toast').querySelector('b').textContent = b; $('toast').querySelector('span').textContent = s; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 2600); }

// ---------------- voting ----------------
function fill(q = '') {
  const k = q.trim().toLowerCase(); const by = {};
  for (const t of KTOWNS) { if (t.id === R1) continue; if (k && !t.en.toLowerCase().includes(k) && !t.ml.includes(q.trim())) continue; (by[t.d] ||= []).push(t); }
  $('list').innerHTML = DISTRICTS.filter(d => by[d.id]).map(d => `<div class="d">${DNAME[d.id]}</div>` + by[d.id].sort((a, b) => nm(a).localeCompare(nm(b))).map(t => `<button data-id="${t.id}" class="${t.id === my ? 'on' : ''}">${nm(t)}${t.id === my ? ' ✓' : ''}<span>${total(t.id) || ''}</span></button>`).join('')).join('') || `<div class="empty">${EN ? 'Not found. Pick the nearest town.' : 'കിട്ടിയില്ല. അടുത്തുള്ള ടൗൺ തിരഞ്ഞെടുക്കൂ.'}</div>`;
}
function openPick(pre) { fill(''); $('q').value = ''; $('pick').classList.remove('hide'); if (pre) { const b = $('list').querySelector(`[data-id="${pre}"]`); b && b.scrollIntoView({ block: 'center' }); } }
const closePick = () => $('pick').classList.add('hide');
$('bVote').onclick = () => openPick(my); $('pX').onclick = closePick; $('pick').onclick = e => { if (e.target.id === 'pick') closePick(); };
$('q').oninput = e => fill(e.target.value);
$('list').onclick = async e => {
  const b = e.target.closest('button[data-id]'); if (!b) return; const id = b.dataset.id; closePick();
  if (id === my) { focus(id); return; }
  if (my && V.app[my] > 0) V.app[my]--; V.app[id] = (V.app[id] || 0) + 1; my = id;
  try { localStorage.setItem('nv_route_my', my); localStorage.setItem('nv_route_cache', JSON.stringify(V)); } catch (e2) { }
  render(true); focus(id);
  toast(EN ? 'Vote counted!' : 'വോട്ട് എണ്ണി!', EN ? `${nm(TOWN[id])} → next route? Share it with your friends` : `${nm(TOWN[id])} അടുത്ത റൂട്ട് ആകാൻ കൂട്ടുകാരോടും പറയൂ`);
  if (acc) Net.saveRouteVote(acc, id);
};

// ---------------- reel mode: fly over the leaders ----------------
async function tour() {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (;;) {
    flyHome({ pitch: 30, duration: 2200 }); await wait(3200);
    const r1 = TOWN[R1]; map.flyTo({ center: r1.at, zoom: 10, pitch: 58, bearing: -15, duration: 2600 }); await wait(3600);
    for (const t of ranked().slice(0, 5)) { map.flyTo({ center: t.at, zoom: 9.8, pitch: 58, bearing: (Math.random() - 0.5) * 40, duration: 2400 }); await wait(2600); const el = labels.get(t.id)?.getElement(); if (el) { el.classList.add('pop'); setTimeout(() => el.classList.remove('pop'), 800); } await wait(1300); }
  }
}

render(false); loadVotes(); setInterval(() => { if (!document.hidden && !REEL) loadVotes(); }, 45000);
window.__route = { V, render, total, map };

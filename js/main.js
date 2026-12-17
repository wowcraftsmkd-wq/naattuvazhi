import * as THREE from 'three';
import { TOWNS, townById } from './towns.js';
import { buildWorld, makeVehicle, makeCharacter, animateCharacter, VEHICLES, makeBus, SKIN, SHIRT, LOWER } from './world.js';
import * as Net from './net.js';
import { CATS, catOf, Wallet } from './shops.js';

const $ = id => document.getElementById(id);
const isTouch = matchMedia('(pointer: coarse)').matches;
const QUALITY = isTouch ? 'low' : 'high';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerpA = (a, b, t) => { let d = ((b - a + Math.PI) % (Math.PI * 2)); if (d < 0) d += Math.PI * 2; return a + (d - Math.PI) * t; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LIVE_URL = 'https://wowcraftsmkd-wq.github.io/naattuvazhi/';
const PREVIEW = !!window.claude || !/github\.io$/.test(location.hostname) && /claude/.test(location.hostname);
const GAME_URL = PREVIEW ? LIVE_URL : location.origin + location.pathname.replace(/index\.html$/, '');

function toast(msg) { const d = document.createElement('div'); d.textContent = msg; $('toast').appendChild(d); setTimeout(() => d.remove(), 2700); }

// ================= ACCOUNT & PROFILE =================
const ACC = Net.account();
let profile = null; try { profile = JSON.parse(localStorage.getItem('nv_profile') || 'null'); } catch { }
const saveProfileLocal = () => localStorage.setItem('nv_profile', JSON.stringify(profile));
function defaultAvatar(name, color = '#2a6f97') {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 128, 128); gr.addColorStop(0, color); gr.addColorStop(1, '#0b1530'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#fff'; g.font = '700 64px "Anek Malayalam", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((name || '?').trim().slice(0, 1).toUpperCase(), 64, 70);
  return c.toDataURL('image/png');
}
const avatarOf = p => p?.photo || defaultAvatar(p?.n, SHIRT[(p?.sh ?? 2) % SHIRT.length]);
const homeName = id => (townById(id)?.ml) || id || '';

// ================= HOME SCREEN =================
const draft = { sk: 2, sh: 1, lw: 1, mu: 1, photo: null };
let editingLook = false;
function setupHome() {
  $('loading').classList.add('hidden'); $('home').classList.remove('hidden');
  const sel = $('cHome'); sel.innerHTML = '';
  const gulf = TOWNS.filter(t => t.region === 'ഗൾഫ്'); const kerala = TOWNS.filter(t => !gulf.includes(t));
  for (const [label, list] of [['കേരളം', kerala], ['ഗൾഫ്', gulf]]) { const og = document.createElement('optgroup'); og.label = label; list.forEach(t => { const o = document.createElement('option'); o.value = t.id; o.textContent = t.ml; og.appendChild(o); }); sel.appendChild(og); }
  sel.value = 'mannarkkad';
  const sw = (el, arr, key) => { el.innerHTML = ''; arr.forEach((c, i) => { const b = document.createElement('button'); b.style.background = c; if (draft[key] === i) b.classList.add('on'); b.onclick = () => { draft[key] = i; sw(el, arr, key); }; el.appendChild(b); }); };
  const chips = (el, arr, key) => { el.innerHTML = ''; arr.forEach((t, i) => { const b = document.createElement('button'); b.textContent = t; if (draft[key] === i) b.classList.add('on'); b.onclick = () => { draft[key] = i; chips(el, arr, key); }; el.appendChild(b); }); };
  const drawLook = () => { sw($('cSkin'), SKIN, 'sk'); sw($('cShirt'), SHIRT, 'sh'); chips($('cLower'), LOWER.map(l => l.ml), 'lw'); chips($('cMu'), ['ഇല്ല', 'ഉണ്ട്'], 'mu'); };
  drawLook();
  setupCrop();
  $('cGo').onclick = async () => {
    const n = $('cName').value.trim().replace(/\s+/g, ' ');
    if (!editingLook && (n.length < 2)) { toast('പേര് കുറഞ്ഞത് 2 അക്ഷരം വേണം'); return; }
    if (!editingLook) profile = { n, home: $('cHome').value, created: Date.now() };
    Object.assign(profile, { sk: draft.sk, sh: draft.sh, lw: draft.lw, mu: draft.mu, photo: draft.photo || null });
    saveProfileLocal(); Net.saveProfile(ACC, profile);
    editingLook = false; showMe();
  };
  $('cRestore').onclick = () => {
    openPanel(`<h2>🔑 പഴയ അക്കൗണ്ട്</h2><p class="muted">പഴയ ഫോണിൽ ☰ മെനുവിൽ കാണുന്ന അക്കൗണ്ട് കോഡ് ഇവിടെ ഇടൂ</p><input id="rCode" autocomplete="off" style="width:100%;font-size:16px;padding:12px;border-radius:12px;border:1px solid var(--line);background:#0003;color:var(--txt)"><button class="primary" id="rGo" style="margin-top:10px;width:100%">അക്കൗണ്ട് എടുക്കാം</button>`);
    $('rGo').onclick = () => { const c = $('rCode').value; closePanel(); restoreAcc(c); };
  };
  async function restoreAcc(code) {
    if (!code || !code.trim()) return;
    if (!Net.importAccount(code.trim().toLowerCase())) { toast('കോഡ് ശരിയല്ല'); return; }
    toast('അക്കൗണ്ട് തിരയുന്നു…'); const acc = Net.account(); const p = await Net.fetchProfile(acc.pk);
    if (p && p.n) { profile = p; saveProfileLocal(); location.reload(); } else toast('ഈ കോഡിന് അക്കൗണ്ട് കിട്ടിയില്ല');
  }
  $('lookBtn').onclick = () => { editingLook = true; Object.assign(draft, { sk: profile.sk, sh: profile.sh, lw: profile.lw, mu: profile.mu, photo: profile.photo }); drawLook(); showPhoto(draft.photo); $('cName').value = profile.n; $('cName').disabled = true; $('cHome').value = profile.home; $('cHome').disabled = true; $('create').classList.remove('hidden'); $('me').classList.add('hidden'); $('cGo').textContent = 'സേവ് ചെയ്യാം'; $('cRestore').classList.add('hidden'); };
  $('invite').href = waLink();
  $('play').onclick = () => startGame('mannarkkad');
  if (profile) showMe(); else { $('create').classList.remove('hidden'); }
  loadLeaderboard();
}
function showPhoto(src) { if (src) { $('cAvatar').src = src; $('cAvatarHint').style.display = 'none'; } else { $('cAvatar').removeAttribute('src'); $('cAvatarHint').style.display = ''; } }
function showMe() {
  $('create').classList.add('hidden'); $('me').classList.remove('hidden');
  $('meAvatar').src = avatarOf(profile); $('meName').textContent = profile.n; $('meHome').textContent = 'നാട്: ' + homeName(profile.home); $('meCoins').textContent = Wallet.get();
  const tw = $('towns'); tw.innerHTML = '';
  TOWNS.forEach(t => { const d = document.createElement('div'); d.innerHTML = esc(t.ml) + (t.ready ? '' : '<small>ഉടൻ വരുന്നു</small>'); if (t.ready) d.classList.add('on'); else d.onclick = () => toast(t.ml + ' ഉടൻ വരുന്നു'); tw.appendChild(d); });
}
function setupCrop() {
  const cv = $('cropCv'), g = cv.getContext('2d'); let img = null, zoom = 1, ox = 0, oy = 0, drag = null;
  const draw = () => { if (!img) return; g.fillStyle = '#000'; g.fillRect(0, 0, 240, 240); const s = Math.max(240 / img.width, 240 / img.height) * zoom; const w = img.width * s, h = img.height * s; ox = clamp(ox, 240 - w, 0); oy = clamp(oy, 240 - h, 0); g.drawImage(img, ox, oy, w, h); const out = document.createElement('canvas'); out.width = out.height = 128; out.getContext('2d').drawImage(cv, 0, 0, 240, 240, 0, 0, 128, 128); draft.photo = out.toDataURL('image/jpeg', 0.78); showPhoto(draft.photo); };
  $('cPhoto').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { img = new Image(); img.onload = () => { zoom = 1; const s = Math.max(240 / img.width, 240 / img.height); ox = (240 - img.width * s) / 2; oy = (240 - img.height * s) / 2; $('cropZoom').value = 1; $('cropBox').classList.remove('hidden'); draw(); }; img.src = r.result; }; r.readAsDataURL(f); };
  $('cropZoom').oninput = e => { const z = +e.target.value; const cx = 120, cy = 120; ox = cx - (cx - ox) * z / zoom; oy = cy - (cy - oy) * z / zoom; zoom = z; draw(); };
  cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (!drag) return; const k = 240 / cv.clientWidth; ox += (e.clientX - drag[0]) * k; oy += (e.clientY - drag[1]) * k; drag = [e.clientX, e.clientY]; draw(); };
  cv.onpointerup = () => drag = null;
  $('cPhotoRemove').onclick = () => { draft.photo = null; img = null; showPhoto(null); $('cropBox').classList.add('hidden'); $('cPhoto').value = ''; };
}
async function loadLeaderboard() {
  const lb = $('lb'); const r = await Net.fetchLeaderboard();
  const towns = r.towns.length ? r.towns : [];
  if (!towns.length) { lb.innerHTML = '<div class="muted small">ആദ്യത്തെ പോയിന്റ് നിങ്ങളുടെ നാടിന് നേടൂ! കളിക്കുന്ന ഓരോ മിനിറ്റിനും റേസിനും പോയിന്റ്.</div>'; return; }
  const max = towns[0][1] || 1;
  lb.innerHTML = towns.slice(0, 8).map(([t, p], i) => `<div class="t"><b>${i + 1}</b><span>${esc(homeName(t))}</span><i><u style="width:${Math.max(4, p / max * 100)}%"></u></i><small>${p}</small></div>`).join('') + (r.players.length ? `<div class="muted small" style="margin-top:8px">മുന്നിൽ: ${r.players.slice(0, 3).map(p => esc(p.n) + ' (' + esc(homeName(p.home)) + ')').join(', ')}</div>` : '');
}
function waLink() {
  const txt = `ഞാൻ നാട്ടുവഴിയിൽ മണ്ണാർക്കാട്ടിലുണ്ട് 🚗🛺 നീയും വാ, ഒരുമിച്ച് വണ്ടി ഓടിക്കാം, റേസ് ചെയ്യാം, സംസാരിക്കാം! ഇൻസ്റ്റാൾ വേണ്ട, ലിങ്ക് തുറന്നാൽ മതി:\n${GAME_URL}?town=mannarkkad`;
  return 'https://wa.me/?text=' + encodeURIComponent(txt);
}

// ================= GAME =================
let renderer, scene, camera, W, town, sun, hemi, clock;
const me = { pos: new THREE.Vector3(), yaw: 0, vel: new THREE.Vector3(), char: null, veh: null, bus: null, energy: 100, phase: 0, anim: 0, talking: false, horn: 0, parked: null, race: null };
const remotes = new Map();
const vehicles = [];
const npcs = [];
const input = { x: 0, y: 0, run: false, keys: new Set() };
const cam = { yaw: 0, pitch: 0.42, dist: 9, lastDrag: 0 };
let net = null, ratings = { shops: {}, mine: {} };
let started = false;

async function startGame(townId) {
  if (started) return; started = true;
  town = townById(townId);
  $('home').classList.add('hidden'); $('loading').classList.remove('hidden'); $('loadMsg').textContent = town.ml + ' ഒരുക്കുന്നു…';
  const setBar = p => $('loadBar').style.width = p + '%';
  initAudio();
  try { await Promise.race([Promise.all([document.fonts.load('700 40px "Anek Malayalam"'), document.fonts.load('600 40px "Anek Malayalam"'), document.fonts.load('800 40px "Anek Malayalam"')]), new Promise(r => setTimeout(r, 4000))]); } catch { }
  setBar(20); await new Promise(r => setTimeout(r, 30));

  renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: !isTouch, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch ? 1.5 : 2)); renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = QUALITY === 'high'; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene = new THREE.Scene(); scene.fog = new THREE.Fog('#cfe8f5', 120, 620);
  camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.3, 2200);
  hemi = new THREE.HemisphereLight('#dff1ff', '#5f7a3a', 1.1); scene.add(hemi);
  sun = new THREE.DirectionalLight('#fff2d6', 2.2); sun.castShadow = QUALITY === 'high';
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 400 }); sun.shadow.bias = -0.0006;
  scene.add(sun); scene.add(sun.target);
  setBar(35); await new Promise(r => setTimeout(r, 30));
  W = await buildWorld(scene, town, QUALITY);
  setBar(80);

  // parked vehicles
  const S = town.scale;
  town.vehicles.forEach(([t, x, z, yaw], i) => {
    const colors = { auto: ['#f6c90e', '#111111', '#2a9d8f'], car: ['#d62828', '#ffffff', '#1d3557', '#6c757d'], bike: ['#1d3557', '#d00000', '#111111'], jeep: ['#386641', '#6b705c'] }[t];
    const c = colors[i % colors.length]; const mesh = makeVehicle(t, c);
    const v = { id: 'v' + i, type: t, color: c, mesh, x: x * S, z: z * S, yaw, home: [x * S, z * S, yaw], speed: 0, driver: null, ts: 0 };
    placeVeh(v); scene.add(mesh); vehicles.push(v);
  });
  // traffic
  makeTraffic();
  // me
  rebuildMyChar();
  // start on the footpath in front of the bus stand, facing it
  const bs = W.places.find(p => p.kind === 'bus');
  if (bs) { const q = W.roadDist(bs.x, bs.z); const dx = bs.x - q.cx, dz = bs.z - q.cz, L = Math.hypot(dx, dz) || 1; me.pos.set(q.cx + dx / L * (q.road.hw + 2.5), 0, q.cz + dz / L * (q.road.hw + 2.5)); me.yaw = Math.atan2(dx, dz); }
  else { me.pos.set(W.spawn[0], 0, W.spawn[1]); me.yaw = W.spawn[2]; }
  collide(me.pos, 0.4); cam.yaw = me.yaw + Math.PI + 0.5;
  const q = new URLSearchParams(location.search);
  clock = new THREE.Clock();
  setupInput(); setupHud();
  setBar(100);
  $('loading').classList.add('hidden'); $('hud').classList.remove('hidden');
  const bonus = Wallet.daily(); if (bonus) toast(`ഇന്നത്തെ സമ്മാനം: +${bonus} കോയിൻ 🎁`);
  toast(town.ml + 'ലേക്ക് സ്വാഗതം!');
  connectNet();
  Net.fetchRatings(town.id).then(r => ratings = r);
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });
  window.__nv = { me, W, vehicles, npcs, remotes, cam };
  renderer.setAnimationLoop(frame);
  setInterval(tickSlow, 1000);
}

function rebuildMyChar() {
  const wasParent = me.char?.parent;
  if (me.char) me.char.parent?.remove(me.char);
  me.char = makeCharacter({ sk: profile.sk, sh: profile.sh, lw: profile.lw, mu: profile.mu });
  if (profile.gold) addGold(me.char);
  (me.veh ? me.veh.mesh : scene).add(me.char);
  if (me.veh) seat(me.char, me.veh.type);
}
function addGold(ch) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 6, 16), new THREE.MeshPhongMaterial({ color: '#ffcc33', emissive: '#553300', shininess: 120 })); t.rotation.x = Math.PI / 2 - 0.3; t.position.set(0, 1.55, 0.06); ch.add(t); }
function seat(ch, type) { const s = VEHICLES[type].seat; ch.position.set(s[0], s[1] - 0.55, s[2]); ch.rotation.set(0, 0, 0); animateCharacter(ch, 0, 0, true); }

// ---------- traffic: buses and autos that everyone sees in the same place ----------
function makeTraffic() {
  const nh = W.paths.find(p => p.main); if (!nh) return;
  const liveries = [[['#0077b6', '#ffffff'], 'പാലക്കാട്'], [['#b3001b', '#ffe27a'], 'KSRTC'], [['#f72585', '#ffffff'], 'പെരിന്തൽമണ്ണ'], [['#2a9d8f', '#ffffff'], 'കോഴിക്കോട്'], [['#ff8800', '#ffffff'], 'അട്ടപ്പാടി'], [['#b3001b', '#ffe27a'], 'KSRTC']];
  liveries.forEach(([l, r], i) => { const m = makeBus(l, r); scene.add(m); npcs.push({ kind: 'bus', mesh: m, path: nh, speed: 9 + (i % 3), off: i / liveries.length, name: r, r: 2.6, pos: new THREE.Vector3(), dir: new THREE.Vector3(), stop: i % 2 }); });
  const side = W.paths.filter(p => !p.main);
  for (let i = 0; i < 10; i++) { const p = i < 4 ? nh : side[i % side.length]; const m = makeVehicle(i % 4 === 3 ? 'bike' : 'auto', ['#f6c90e', '#111', '#2a9d8f'][i % 3]); const ch = makeCharacter({ sk: i, sh: i + 3, lw: i % 4, mu: i % 2 }); seat(ch, i % 4 === 3 ? 'bike' : 'auto'); m.add(ch); scene.add(m); npcs.push({ kind: i % 4 === 3 ? 'bike' : 'auto', mesh: m, path: p, speed: 7 + (i % 4) * 1.5, off: (i * 0.137) % 1, r: 1.4, pos: new THREE.Vector3(), dir: new THREE.Vector3() }); }
}
function pathPoint(path, s, out, dir) {
  for (const g of path.segs) { if (s <= g.L) { out.set(g.ax + g.dx * s, 0, g.az + g.dz * s); dir.set(g.dx, 0, g.dz); return; } s -= g.L; }
  const g = path.segs[path.segs.length - 1]; out.set(g.bx, 0, g.bz); dir.set(g.dx, 0, g.dz);
}
function updateTraffic() {
  const T = Date.now() / 1000;
  for (const n of npcs) {
    const L = n.path.L; let s = (T * n.speed + n.off * 2 * L) % (2 * L); let back = false;
    if (s > L) { s = 2 * L - s; back = true; }
    pathPoint(n.path, s, n.pos, n.dir); if (back) n.dir.negate();
    const lane = n.path.hw * (n.kind === 'bus' ? 0.5 : 0.55);
    n.pos.x += n.dir.z * lane; n.pos.z += -n.dir.x * lane; // keep left, as in India
    n.mesh.position.copy(n.pos); n.mesh.rotation.y = Math.atan2(n.dir.x, n.dir.z);
    if (n.mesh.userData.wheels) n.mesh.userData.wheels.forEach(w => w.rotation.x = T * n.speed * 2);
  }
}

// ---------- vehicles ----------
function placeVeh(v) { v.mesh.position.set(v.x, 0, v.z); v.mesh.rotation.y = v.yaw; }
function nearestVehicle(r = 3.6) {
  let best = null, bd = r;
  for (const v of vehicles) { if (v.driver && v.driver !== ACC.pid) continue; const d = Math.hypot(v.x - me.pos.x, v.z - me.pos.z); if (d < bd) { bd = d; best = v; } }
  return best;
}
function enterVehicle(v) {
  if (me.bus) return; me.veh = v; v.driver = ACC.pid; v.speed = 0; scene.remove(me.char); v.mesh.add(me.char); seat(me.char, v.type);
  $('bVeh').classList.add('on'); $('speed').classList.remove('hidden'); sfx.door(); engineOn(v.type);
}
function exitVehicle() {
  const v = me.veh; if (!v) return; v.mesh.remove(me.char); scene.add(me.char); me.char.position.set(0, 0, 0);
  const side = new THREE.Vector3(Math.cos(v.yaw), 0, -Math.sin(v.yaw)).multiplyScalar(-1.9);
  me.pos.set(v.x + side.x, 0, v.z + side.z); me.yaw = v.yaw; v.driver = null; v.speed = 0;
  me.parked = { id: v.id, x: +v.x.toFixed(2), z: +v.z.toFixed(2), yaw: +v.yaw.toFixed(3), t: v.type, c: v.color, ts: Date.now() };
  me.veh = null; $('bVeh').classList.remove('on'); $('speed').classList.add('hidden'); sfx.door(); engineOff();
  if (me.race) endRace(false);
}
function spawnOwnVehicle(type) {
  const id = 'own-' + ACC.pid; let v = vehicles.find(x => x.id === id);
  const color = profile.vc || ['#e63946', '#1d3557', '#ffb703', '#2a9d8f', '#ffffff'][Math.floor(Math.random() * 5)];
  if (v && v.type !== type) { scene.remove(v.mesh); vehicles.splice(vehicles.indexOf(v), 1); v = null; }
  if (!v) { v = { id, type, color, mesh: makeVehicle(type, color), x: 0, z: 0, yaw: 0, speed: 0, driver: null, own: true }; scene.add(v.mesh); vehicles.push(v); }
  if (me.veh) exitVehicle();
  const rp = roadPlace(me.pos.x, me.pos.z, me.yaw);
  if (rp) { v.x = rp.x; v.z = rp.z; v.yaw = rp.yaw; }
  else { v.x = me.pos.x + Math.sin(me.yaw) * 3; v.z = me.pos.z + Math.cos(me.yaw) * 3; v.yaw = me.yaw; }
  placeVeh(v); enterVehicle(v);
}

// put a vehicle on the nearest road, in the left lane, facing the way you were looking
function roadPlace(x, z, prefYaw) {
  const q = W.roadDist(x, z); if (!q.road || q.d > 40) return null;
  let dx = q.seg.dx, dz = q.seg.dz; if (Math.sin(prefYaw) * dx + Math.cos(prefYaw) * dz < 0) { dx = -dx; dz = -dz; }
  const lane = q.road.hw * 0.5; return { x: q.cx + dz * lane, z: q.cz - dx * lane, yaw: Math.atan2(dx, dz) };
}

// ---------- collisions ----------
const _near = new Set();
function collide(p, r, h = 1) {
  _near.clear();
  for (const dx of [-r, r]) for (const dz of [-r, r]) for (const c of W.nearColliders(p.x + dx, p.z + dz)) _near.add(c);
  let hit = false;
  for (const c of _near) {
    if (c.h < h * 0.3) continue;
    const dx = p.x - c.x, dz = p.z - c.z; if (dx * dx + dz * dz > (c.r + r) ** 2) continue;
    const lx = dx * c.cos + dz * c.sin, lz = -dx * c.sin + dz * c.cos;
    const cx = clamp(lx, -c.hw, c.hw), cz = clamp(lz, -c.hd, c.hd);
    let px = lx - cx, pz = lz - cz; let d = Math.hypot(px, pz);
    if (d >= r) continue; hit = true;
    if (d < 1e-4) { // inside: push out along the shortest axis
      const ox = c.hw - Math.abs(lx), oz = c.hd - Math.abs(lz);
      if (ox < oz) { px = Math.sign(lx) || 1; pz = 0; d = 0; const push = ox + r; const wx = px * push, wz = 0; p.x += wx * c.cos - wz * c.sin; p.z += wx * c.sin + wz * c.cos; }
      else { px = 0; pz = Math.sign(lz) || 1; const push = oz + r; const wz = pz * push; p.x += -wz * c.sin; p.z += wz * c.cos; }
      continue;
    }
    const k = (r - d) / d; const wx = px * k, wz = pz * k;
    p.x += wx * c.cos - wz * c.sin; p.z += wx * c.sin + wz * c.cos;
  }
  // moving traffic
  for (const n of npcs) {
    const segs = n.kind === 'bus' ? [-3.6, 0, 3.6] : [0];
    for (const o of segs) { const x = n.pos.x + n.dir.x * o, z = n.pos.z + n.dir.z * o; const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz), rr = r + (n.kind === 'bus' ? 1.5 : 1); if (d < rr && d > 1e-4) { p.x += dx / d * (rr - d); p.z += dz / d * (rr - d); hit = true; } }
  }
  // other parked vehicles
  for (const v of vehicles) { if (v === me.veh || v.driver) continue; const vr = VEHICLES[v.type].r; const dx = p.x - v.x, dz = p.z - v.z, d = Math.hypot(dx, dz); if (d < vr + r && d > 1e-4) { p.x += dx / d * (vr + r - d); p.z += dz / d * (vr + r - d); hit = true; } }
  const b = W.bounds; p.x = clamp(p.x, b.minX - 100, b.maxX + 100); p.z = clamp(p.z, b.minZ - 100, b.maxZ + 100);
  return hit;
}
const blockedByWater = (x, z) => W.inRiver(x, z) && W.roadDist(x, z).d > 0.5;

// ================= INPUT =================
function setupInput() {
  addEventListener('keydown', e => {
    if (document.activeElement === $('chatInput')) { if (e.key === 'Enter') sendChat(); if (e.key === 'Escape') closeChat(); return; }
    if (!$('panel').classList.contains('hidden')) { if (e.key === 'Escape') closePanel(); return; }
    input.keys.add(e.code);
    if (e.code === 'KeyE') vehButton();
    if (e.code === 'KeyH') horn();
    if (e.code === 'KeyV' && !e.repeat) micDown();
    if (e.code === 'KeyT') { e.preventDefault(); openChat(); }
    if (e.code === 'KeyR') racePanel();
    if (e.code === 'KeyF' || e.code === 'Enter') $('promptBtn').click();
  });
  addEventListener('keyup', e => { input.keys.delete(e.code); if (e.code === 'KeyV') micUp(); });
  // joystick
  const joy = $('joy'), knob = $('joyKnob'); let jid = null, jc = [0, 0];
  joy.addEventListener('pointerdown', e => { jid = e.pointerId; joy.setPointerCapture(jid); const r = joy.getBoundingClientRect(); jc = [r.left + r.width / 2, r.top + r.height / 2]; move(e); });
  const move = e => { if (e.pointerId !== jid) return; let dx = e.clientX - jc[0], dy = e.clientY - jc[1]; const L = Math.hypot(dx, dy), m = 60; if (L > m) { dx *= m / L; dy *= m / L; } knob.style.transform = `translate(${dx}px,${dy}px)`; input.x = dx / m; input.y = -dy / m; input.run = L > m * 0.98 && me.energy > 5 && !me.veh ? input.run : input.run; };
  joy.addEventListener('pointermove', move);
  const up = e => { if (e.pointerId !== jid) return; jid = null; knob.style.transform = ''; input.x = input.y = 0; };
  joy.addEventListener('pointerup', up); joy.addEventListener('pointercancel', up);
  // camera drag / pinch / wheel on the canvas
  const cv = $('c'); const pts = new Map(); let pinch = 0;
  cv.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture(e.pointerId); resumeAudio(); });
  cv.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return;
    if (pts.size === 2) { const [a, b] = [...pts.values()]; const d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); pts.set(e.pointerId, [e.clientX, e.clientY]); const [c, d] = [...pts.values()]; const d1 = Math.hypot(c[0] - d[0], c[1] - d[1]); cam.dist = clamp(cam.dist * d0 / d1, 4, 40); return; }
    cam.yaw -= (e.clientX - p[0]) * 0.006; cam.pitch = clamp(cam.pitch + (e.clientY - p[1]) * 0.004, 0.08, 1.3); cam.lastDrag = performance.now();
    pts.set(e.pointerId, [e.clientX, e.clientY]);
  });
  const cup = e => pts.delete(e.pointerId); cv.addEventListener('pointerup', cup); cv.addEventListener('pointercancel', cup);
  cv.addEventListener('wheel', e => { cam.dist = clamp(cam.dist * (1 + e.deltaY * 0.001), 4, 40); }, { passive: true });
  // buttons
  const hold = (el, down, upf) => { el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); down(); }); const u = () => upf(); el.addEventListener('pointerup', u); el.addEventListener('pointercancel', u); };
  $('bVeh').onclick = vehButton; $('bHorn').onclick = horn;
  hold($('bMic'), micDown, micUp);
  hold($('bRun'), () => { input.run = true; $('bRun').classList.add('on'); }, () => { input.run = false; $('bRun').classList.remove('on'); });
  $('bChat').onclick = openChat; $('bRace').onclick = racePanel; $('bBus').onclick = busPanel;
  $('bShare').onclick = sharePanel; $('bMenu').onclick = menuPanel; $('panelX').onclick = closePanel;
  $('panel').addEventListener('pointerdown', e => { if (e.target === $('panel')) closePanel(); });
  $('chatSend').onclick = sendChat;
}
function readInput() {
  const k = input.keys; let x = input.x, y = input.y;
  if (k.has('KeyW') || k.has('ArrowUp')) y = 1; if (k.has('KeyS') || k.has('ArrowDown')) y = -1;
  if (k.has('KeyA') || k.has('ArrowLeft')) x = -1; if (k.has('KeyD') || k.has('ArrowRight')) x = 1;
  return { x, y, run: input.run || k.has('ShiftLeft') || k.has('ShiftRight'), brake: k.has('Space') };
}

// ================= HUD & PANELS =================
function setupHud() {
  $('hAvatar').src = avatarOf(profile);
  const q = ['ഹായ്! 👋', 'ചായ കുടിക്കാൻ വരുന്നോ? ☕', 'റേസിന് വാ! 🏁', 'എവിടെയാ?', 'ബസ് സ്റ്റാൻഡിൽ വാ', '😂😂', '👍', 'പോട്ടെ, പിന്നെ കാണാം'];
  $('quick').innerHTML = ''; q.forEach(t => { const b = document.createElement('button'); b.textContent = t; b.onclick = () => { $('chatInput').value = t; sendChat(); }; $('quick').appendChild(b); });
  drawMinimapBase();
}
function openPanel(html) { $('panelBody').innerHTML = html; $('panel').classList.remove('hidden'); }
function closePanel() { $('panel').classList.add('hidden'); }
function openChat() { $('chatBar').classList.remove('hidden'); setTimeout(() => $('chatInput').focus(), 50); }
function closeChat() { $('chatBar').classList.add('hidden'); $('chatInput').blur(); }
function chatLine(name, text) { const d = document.createElement('div'); d.innerHTML = `<b>${esc(name)}:</b> ${esc(text)}`; $('chatLog').appendChild(d); while ($('chatLog').children.length > 6) $('chatLog').firstChild.remove(); }
function sendChat() {
  const t = $('chatInput').value.trim().slice(0, 120); if (!t) { closeChat(); return; }
  const c = { mid: ACC.pid + Date.now().toString(36), pid: ACC.pid, n: profile.n, t, ts: Date.now() };
  net?.chat(c); chatLine(profile.n, t); me.bubble = { t, until: performance.now() + 6000 }; $('chatInput').value = ''; closeChat();
}

// ---------- shops ----------
let nearShop = null;
function shopPanel(shop) {
  const cat = CATS[catOf(shop)]; const r = ratings.shops[shop.id]; const mineKey = ACC.pk + ':' + shop.id;
  const mine = ratings.mine[mineKey] || +(localStorage.getItem('nv_rate_' + town.id + '_' + shop.id) || 0);
  const avg = r ? (r.sum / r.n).toFixed(1) : null;
  const items = cat.items.map((it, i) => `<button data-i="${i}">${esc(it[0])}<small>${it[1] ? it[1] + ' കോയിൻ' : 'ഫ്രീ'}</small></button>`).join('');
  openPanel(`<div class="shopHead"><div class="ic">${cat.icon}</div><div><h2>${esc(shop.ml)}</h2><div>${esc(shop.real ? shop.en : cat.ml)}</div></div></div>
    <div class="avg">${avg ? `<b>★ ${avg}</b> • ${r.n} പേർ സ്റ്റാർ കൊടുത്തു` : 'ഇതുവരെ ആരും സ്റ്റാർ കൊടുത്തിട്ടില്ല'}</div>
    ${mine ? `<div class="stars">${[1, 2, 3, 4, 5].map(i => `<button class="${i <= mine ? 'on' : ''}" disabled>★</button>`).join('')}<span class="muted small">നിങ്ങൾ കൊടുത്തു</span></div>`
      : `<div class="stars" id="starRow">${[1, 2, 3, 4, 5].map(i => `<button data-s="${i}">★</button>`).join('')}</div><button class="primary" id="giveStar" disabled>സ്റ്റാർ കൊടുക്കാം</button><div class="muted small" style="margin-top:6px">ഒരാൾക്ക് ഒരു കടയ്ക്ക് ഒരു തവണ മാത്രം.</div>`}
    ${cat.items.length ? `<h3>${esc(cat.ml)} • നിങ്ങളുടെ കയ്യിൽ <span style="color:var(--acc)" id="pCoins">${Wallet.get()}</span> കോയിൻ</h3><div class="items">${items}</div>` : ''}`);
  let pick = 0;
  $('panelBody').querySelectorAll('[data-s]').forEach(b => b.onclick = () => { pick = +b.dataset.s; $('panelBody').querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', +x.dataset.s <= pick)); $('giveStar').disabled = false; $('giveStar').textContent = `${pick} സ്റ്റാർ കൊടുക്കാം`; });
  const gs = $('giveStar'); if (gs) gs.onclick = async () => {
    if (!pick) return; localStorage.setItem('nv_rate_' + town.id + '_' + shop.id, pick); ratings.mine[mineKey] = pick; const rr = ratings.shops[shop.id] ||= { sum: 0, n: 0 }; rr.sum += pick; rr.n++;
    Net.saveRating(ACC, town.id, shop.id, pick); addPoints(2); toast(`${shop.ml}: ${pick} ★ കൊടുത്തു. നന്ദി!`); shopPanel(shop);
  };
  $('panelBody').querySelectorAll('[data-i]').forEach(b => b.onclick = () => buy(shop, cat.items[+b.dataset.i]));
  Net.fetchRatings(town.id).then(r => { ratings = r; });
}
function buy(shop, it) {
  const [name, price, fx, val] = it;
  if (fx === 'balance') { const bag = Wallet.bag(); toast(`ബാലൻസ്: ${Wallet.get()} കോയിൻ`); const list = Object.entries(bag).map(([k, n]) => `${k} ×${n}`).join(', '); if (list) toast('ബാഗിൽ: ' + list); return; }
  if (!Wallet.spend(price)) { toast('കോയിൻ തികയില്ല. റേസ് ചെയ്ത് കോയിൻ നേടൂ 🏁'); return; }
  sfx.coin();
  if (fx === 'energy') { me.energy = Math.min(100, me.energy + val); toast(`${name} 😋 ഊർജ്ജം കൂടി`); }
  else if (fx === 'shirt') { profile.sh = val; saveProfileLocal(); rebuildMyChar(); Net.saveProfile(ACC, profile); toast('പുതിയ ഷർട്ട് 👕'); }
  else if (fx === 'lower') { profile.lw = val; saveProfileLocal(); rebuildMyChar(); Net.saveProfile(ACC, profile); toast(name + ' ഉടുത്തു'); }
  else if (fx === 'gold') { profile.gold = true; saveProfileLocal(); rebuildMyChar(); Wallet.addItem(name); Net.saveProfile(ACC, profile); toast('സ്വർണ മാല ഇട്ടു ✨'); }
  else if (fx === 'shave') { profile.mu = profile.mu ? 0 : 1; saveProfileLocal(); rebuildMyChar(); Net.saveProfile(ACC, profile); toast(profile.mu ? 'മീശ വെച്ചു' : 'മീശ എടുത്തു'); }
  else if (fx === 'item') { Wallet.addItem(val); toast(`${val} വാങ്ങി 🛍️`); }
  else if (fx === 'photo') { closePanel(); shareCard(); return; }
  else if (fx === 'ride') { closePanel(); travelTo(val); return; }
  else if (fx === 'movie') { closePanel(); fade('🎬 സിനിമ കാണുന്നു…', 3500, () => { me.energy = 100; toast('സിനിമ കണ്ടു! അടിപൊളി 🍿'); }); addPoints(3); return; }
  const pc = $('pCoins'); if (pc) pc.textContent = Wallet.get(); updateCoins();
}
function fade(text, ms, then) { const f = $('fade'); f.textContent = text; f.classList.remove('hidden'); setTimeout(() => { f.classList.add('hidden'); then?.(); }, ms); }
function travelTo(placeId) {
  const p = W.places.find(x => x.id === placeId) || W.places[0]; if (me.veh) exitVehicle();
  fade('🚌 ബസ് യാത്ര… ' + p.ml, 2200, () => { const q = W.roadDist(p.x, p.z); me.pos.set(q.cx + (p.x - q.cx) * 0.4, 0, q.cz + (p.z - q.cz) * 0.4); collide(me.pos, 0.4); cam.yaw = Math.atan2(me.pos.x - p.x, me.pos.z - p.z); toast(p.ml + ' എത്തി'); });
}

// ---------- bus ----------
function nearestBus(r = 9) { let b = null, bd = r; for (const n of npcs) if (n.kind === 'bus') { const d = n.pos.distanceTo(me.pos); if (d < bd) { bd = d; b = n; } } return b; }
function boardBus(n) { if (!Wallet.spend(10)) { toast('ബസ് ടിക്കറ്റിന് 10 കോയിൻ വേണം'); return; } if (me.veh) exitVehicle(); me.bus = n; me.char.visible = false; toast(`${n.name} ബസ്സിൽ കയറി 🎫 (10 കോയിൻ)`); sfx.bell(); updateCoins(); }
function leaveBus() { const n = me.bus; if (!n) return; me.bus = null; me.char.visible = true; const side = new THREE.Vector3(n.dir.z, 0, -n.dir.x).multiplyScalar(3.2); me.pos.copy(n.pos).add(side); collide(me.pos, 0.4); sfx.bell(); toast('ബസ്സിൽ നിന്ന് ഇറങ്ങി'); }
function busPanel() {
  const dests = [['busstand', 'മണ്ണാർക്കാട് ബസ് സ്റ്റാൻഡ്'], ['ksrtc', 'കെഎസ്ആർടിസി ഡിപ്പോ'], ['shivasakthi', 'ശിവശക്തി സിനിമാസ്'], ['capital', 'കോടതിപ്പടി'], ['kfc', 'കുന്തിപ്പുഴ പാലം'], ['mes', 'എം ഇ എസ് കല്ലടി കോളേജ്'], ['gmart', 'നന്ദിലത്ത് ജി-മാർട്ട്'], ['viewpoint', 'നോട്ടമല വ്യൂ പോയിന്റ്']];
  openPanel(`<h2>🚌 ബസ് യാത്ര</h2><p class="muted">റോഡിലൂടെ പോകുന്ന ബസ്സിന്റെ അടുത്ത് ചെന്നാൽ നേരിട്ട് കയറാം (10 കോയിൻ). അല്ലെങ്കിൽ ടിക്കറ്റ് എടുത്ത് നേരെ എത്താം:</p><div class="list">${dests.map(([id, n]) => `<button data-d="${id}"><span>${n}</span><b style="color:var(--acc)">25</b></button>`).join('')}</div>`);
  $('panelBody').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (!Wallet.spend(25)) { toast('ടിക്കറ്റിന് 25 കോയിൻ വേണം'); return; } updateCoins(); closePanel(); travelTo(b.dataset.d); });
}

// ---------- vehicle menu ----------
function vehButton() {
  if (me.bus) { leaveBus(); return; }
  if (me.veh) { exitVehicle(); return; }
  const v = nearestVehicle(); if (v) { enterVehicle(v); return; }
  openPanel(`<h2>🚗 നിങ്ങളുടെ വണ്ടി</h2><p class="muted">അടുത്ത് വണ്ടി ഇല്ല. നിങ്ങളുടെ സ്വന്തം വണ്ടി എടുക്കാം:</p><div class="items">${Object.entries(VEHICLES).map(([k, v]) => `<button data-v="${k}">${{ auto: '🛺', car: '🚗', bike: '🏍️', jeep: '🚙' }[k]} ${v.ml}<small>ഫ്രീ</small></button>`).join('')}</div>
    <h3>വണ്ടിയുടെ നിറം</h3><div class="sw" id="vcol">${['#e63946', '#1d3557', '#ffb703', '#2a9d8f', '#ffffff', '#111111', '#7b2cbf', '#f6c90e'].map(c => `<button data-c="${c}" style="background:${c}" class="${profile.vc === c ? 'on' : ''}"></button>`).join('')}</div>`);
  $('panelBody').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { profile.vc = b.dataset.c; saveProfileLocal(); $('panelBody').querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); });
  $('panelBody').querySelectorAll('[data-v]').forEach(b => b.onclick = () => { closePanel(); spawnOwnVehicle(b.dataset.v); });
}

// ---------- races ----------
let ring = null, arrow = null;
function racePanel() {
  if (me.race) { endRace(false); return; }
  openPanel(`<h2>🏁 റേസ്</h2><p class="muted">യഥാർത്ഥ റോഡുകളിലൂടെ. ജയിച്ചാൽ കോയിനും നാടിന് പോയിന്റും.</p><div class="list">${town.races.map(r => { const b = +localStorage.getItem('nv_best_' + r.id) || 0; return `<button data-r="${r.id}"><span>${esc(r.ml)}</span><small class="muted">${b ? 'മികച്ചത് ' + b.toFixed(1) + 's' : 'പുതിയത്'}</small></button>`; }).join('')}</div>`);
  $('panelBody').querySelectorAll('[data-r]').forEach(b => b.onclick = () => { closePanel(); startRace(town.races.find(r => r.id === b.dataset.r)); });
}
function startRace(r) {
  const S = town.scale; const cps = r.cps.map(p => new THREE.Vector3(p[0] * S, 0, p[1] * S)); const st = new THREE.Vector3(r.start[0] * S, 0, r.start[1] * S);
  if (!me.veh) spawnOwnVehicle(profile.rv || 'car');
  const v = me.veh; const rp = roadPlace(st.x, st.z, Math.atan2(cps[0].x - st.x, cps[0].z - st.z)); v.x = rp ? rp.x : st.x; v.z = rp ? rp.z : st.z; v.yaw = rp ? rp.yaw : Math.atan2(cps[0].x - v.x, cps[0].z - v.z); v.speed = 0; placeVeh(v); cam.yaw = v.yaw + Math.PI;
  if (!ring) { ring = new THREE.Mesh(new THREE.TorusGeometry(6, 0.5, 8, 32), new THREE.MeshBasicMaterial({ color: '#ffc93c', transparent: true, opacity: .85 })); scene.add(ring); arrow = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.8, 8).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffc93c' })); scene.add(arrow); }
  ring.visible = arrow.visible = true;
  me.race = { r, cps, i: 0, t0: 0, frozen: true };
  $('raceHud').classList.remove('hidden'); $('raceName').textContent = r.ml; $('raceTime').textContent = '0.0'; $('raceCp').textContent = `0 / ${cps.length}`;
  let n = 3; const c = $('count'); c.classList.remove('hidden'); c.textContent = n; sfx.beep(0);
  const iv = setInterval(() => { n--; if (n > 0) { c.textContent = n; sfx.beep(0); } else { clearInterval(iv); c.textContent = 'പോ!'; sfx.beep(1); me.race.frozen = false; me.race.t0 = performance.now(); setTimeout(() => c.classList.add('hidden'), 700); } }, 800);
}
function updateRace() {
  const R = me.race; if (!R) return; const cp = R.cps[R.i];
  ring.position.set(cp.x, 4, cp.z); ring.rotation.y = R.i + 1 < R.cps.length ? Math.atan2(R.cps[R.i + 1].x - cp.x, R.cps[R.i + 1].z - cp.z) : 0; ring.rotation.y += performance.now() * 0.0005 * 0;
  const p = me.veh ? me.veh.mesh.position : me.pos; arrow.position.set(p.x, 4.2, p.z); arrow.lookAt(cp.x, 4.2, cp.z);
  if (R.frozen) return;
  const t = (performance.now() - R.t0) / 1000; $('raceTime').textContent = t.toFixed(1);
  if (Math.hypot(p.x - cp.x, p.z - cp.z) < 9) { R.i++; sfx.beep(1); $('raceCp').textContent = `${R.i} / ${R.cps.length}`; if (R.i >= R.cps.length) finishRace(t); }
}
function finishRace(t) {
  const id = me.race.r.id; const best = +localStorage.getItem('nv_best_' + id) || 0; let coins = 50, msg = `${me.race.r.ml}: ${t.toFixed(1)} സെക്കന്റ്!`;
  if (!best || t < best) { localStorage.setItem('nv_best_' + id, t.toFixed(2)); coins += 100; msg += ' പുതിയ റെക്കോർഡ് 🏆'; }
  Wallet.add(coins); addPoints(10); updateCoins(); toast(msg); toast(`+${coins} കോയിൻ`); sfx.win();
  net?.chat({ mid: ACC.pid + Date.now().toString(36), pid: ACC.pid, n: profile.n, t: `🏁 ${me.race.r.ml} ${t.toFixed(1)}s`, ts: Date.now() });
  endRace(true);
}
function endRace() { me.race = null; if (ring) ring.visible = arrow.visible = false; $('raceHud').classList.add('hidden'); }

// ---------- share ----------
function sharePanel() {
  openPanel(`<h2>📤 കൂട്ടുകാരെ വിളിക്കാം</h2><p class="muted">ലിങ്ക് തുറന്നാൽ അവർ നേരെ മണ്ണാർക്കാട്ടിൽ നിങ്ങളുടെ അടുത്തെത്തും. ഇൻസ്റ്റാൾ വേണ്ട.</p><div class="list"><a id="sWa" class="lrow" target="_blank" rel="noopener"><span>വാട്‌സ്ആപ്പിൽ അയക്കാം</span><b>💬</b></a><button id="sCard"><span>സ്റ്റാറ്റസ് / ഇൻസ്റ്റ കാർഡ് ഉണ്ടാക്കാം</span><b>🖼️</b></button><button id="sCopy"><span>ലിങ്ക് കോപ്പി ചെയ്യാം</span><b>🔗</b></button></div>`);
  $('sWa').href = waLink(); $('sCard').onclick = () => { closePanel(); shareCard(); };
  $('sCopy').onclick = () => { navigator.clipboard?.writeText(GAME_URL + '?town=' + town.id).then(() => toast('ലിങ്ക് കോപ്പി ചെയ്തു')); };
}
async function shareCard() {
  renderer.render(scene, camera); const shot = renderer.domElement.toDataURL('image/jpeg', 0.9);
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d');
  const img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = shot; });
  const s = Math.max(1080 / img.width, 1350 / img.height); g.drawImage(img, (1080 - img.width * s) / 2, (1350 - img.height * s) / 2, img.width * s, img.height * s);
  const gr = g.createLinearGradient(0, 700, 0, 1350); gr.addColorStop(0, 'rgba(11,21,48,0)'); gr.addColorStop(1, 'rgba(11,21,48,.95)'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1350);
  const gt = g.createLinearGradient(0, 0, 0, 260); gt.addColorStop(0, 'rgba(11,21,48,.85)'); gt.addColorStop(1, 'rgba(11,21,48,0)'); g.fillStyle = gt; g.fillRect(0, 0, 1080, 260);
  g.fillStyle = '#fff'; g.font = '800 96px "Anek Malayalam"'; g.textAlign = 'left'; g.fillText('നാട്ടുവഴി', 60, 130);
  g.font = '500 40px "Anek Malayalam"'; g.fillStyle = '#ffd46b'; g.fillText(town.ml + 'ിൽ ഞാനുണ്ട്. നീയും വാ!', 60, 190);
  const av = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = avatarOf(profile); });
  g.save(); g.beginPath(); g.arc(150, 1090, 90, 0, 7); g.clip(); g.drawImage(av, 60, 1000, 180, 180); g.restore(); g.strokeStyle = '#ffc93c'; g.lineWidth = 8; g.beginPath(); g.arc(150, 1090, 92, 0, 7); g.stroke();
  g.fillStyle = '#fff'; g.font = '700 64px "Anek Malayalam"'; g.fillText(profile.n, 270, 1080); g.font = '500 38px "Anek Malayalam"'; g.fillStyle = '#c9d3f5'; g.fillText('നാട്: ' + homeName(profile.home), 270, 1135);
  const best = town.races.map(r => [r.ml, +localStorage.getItem('nv_best_' + r.id)]).filter(x => x[1]);
  if (best.length) { g.fillStyle = '#ffc93c'; g.font = '600 36px "Anek Malayalam"'; g.fillText('🏁 ' + best[0][0] + ': ' + best[0][1].toFixed(1) + 's', 270, 1185); }
  g.fillStyle = '#fff'; g.font = '500 32px "Anek Malayalam"'; g.fillText(GAME_URL.replace(/^https?:\/\//, ''), 60, 1290);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9)); const file = new File([blob], 'naattuvazhi.jpg', { type: 'image/jpeg' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], text: 'നാട്ടുവഴിയിൽ വാ! ' + GAME_URL + '?town=' + town.id }); return; } catch { } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'naattuvazhi.jpg'; a.click(); toast('കാർഡ് ഡൗൺലോഡ് ചെയ്തു');
}
function menuPanel() {
  const bag = Wallet.bag(); const items = Object.entries(bag);
  openPanel(`<div class="meRow"><img class="avatar" src="${avatarOf(profile)}"><div class="grow"><div class="meName">${esc(profile.n)}</div><div class="muted">നാട്: ${esc(homeName(profile.home))} • ${Wallet.get()} കോയിൻ • ${+localStorage.getItem('nv_pts') || 0} പോയിന്റ്</div></div></div>
  <h3>ബാഗ്</h3><div class="muted">${items.length ? items.map(([k, n]) => esc(k) + ' ×' + n).join(' • ') : 'ഒന്നുമില്ല. കടകളിൽ കയറി വാങ്ങൂ.'}</div>
  <h3>അക്കൗണ്ട് കോഡ്</h3><div class="muted small">പുതിയ ഫോണിലേക്ക് മാറുമ്പോൾ ഈ കോഡ് വേണം. ആർക്കും കൊടുക്കരുത്.</div><div class="list"><button id="mCode"><span>കോഡ് കോപ്പി ചെയ്യാം</span><b>🔑</b></button></div>
  <h3>സഹായം</h3><div class="muted small">നടക്കാൻ: ഇടത് വട്ടം / WASD • ക്യാമറ: സ്ക്രീൻ വലിക്കൂ • 🚗 വണ്ടി (E) • 📯 ഹോൺ (H) • 🎤 സംസാരിക്കാൻ അമർത്തിപ്പിടിക്കൂ (V) • ⚡ ഓടാൻ (Shift) • 💬 ചാറ്റ് (T) • 🏁 റേസ് (R)</div>
  <div class="list" style="margin-top:12px"><button id="mHome"><span>ഹോം സ്ക്രീനിലേക്ക്</span><b>🏠</b></button></div>`);
  $('mCode').onclick = () => navigator.clipboard?.writeText(Net.exportAccount()).then(() => toast('കോഡ് കോപ്പി ചെയ്തു. സുരക്ഷിതമായി വെക്കൂ'));
  $('mHome').onclick = () => location.href = location.pathname;
}
function updateCoins() { $('hCoins').textContent = Wallet.get(); }
function addPoints(n) { const p = (+localStorage.getItem('nv_pts') || 0) + n; localStorage.setItem('nv_pts', p); }
let lastScoreSave = 0;
function saveScoreSoon(force) { const now = Date.now(); if (!force && now - lastScoreSave < 120000) return; lastScoreSave = now; Net.saveScore(ACC, { n: profile.n, home: profile.home, pts: +localStorage.getItem('nv_pts') || 0 }); }

// ================= NETWORK =================
function myState() {
  const v = me.veh; const p = v ? { x: v.x, z: v.z, y: v.yaw } : { x: me.pos.x, z: me.pos.z, y: me.yaw };
  return { id: ACC.pid, pk: ACC.pk, n: profile.n, hm: profile.home, sk: profile.sk, sh: profile.sh, lw: profile.lw, mu: profile.mu, g: profile.gold ? 1 : 0, x: +p.x.toFixed(2), z: +p.z.toFixed(2), y: +p.y.toFixed(3), a: +me.anim.toFixed(2), v: v ? { t: v.type, id: v.id, c: v.color, s: +v.speed.toFixed(1) } : null, b: me.bus ? 1 : 0, tk: me.talking ? 1 : 0, hn: me.horn, pv: me.parked, ts: Date.now() };
}
function myProfileMsg() { return { pid: ACC.pid, pk: ACC.pk, n: profile.n, hm: profile.home, photo: profile.photo || null }; }
function connectNet() {
  if (PREVIEW) { $('bMic').classList.add('hidden'); setTimeout(() => toast('ഇത് ടെസ്റ്റ് പേജ്: ഒറ്റയ്ക്ക് കളിക്കാം. ഒരുമിച്ചുള്ള കളിയും വോയിസും ലൈവ് ലിങ്കിൽ.'), 1500); return; }
  net = Net.joinTown(town.id, ACC, {
    onState(d, via) {
      if (!d || d.id === ACC.pid || typeof d.x !== 'number') return;
      let r = remotes.get(d.id);
      if (!r) { r = addRemote(d); }
      if (d.ts && r.ts && d.ts < r.ts) return; // older
      r.ts = d.ts || Date.now(); r.seen = performance.now(); r.via = via;
      const lookKey = [d.sk, d.sh, d.lw, d.mu, d.g].join(','); if (lookKey !== r.lookKey) { r.lookKey = lookKey; rebuildRemoteChar(r, d); }
      r.tx = d.x; r.tz = d.z; r.ty = d.y; r.a = d.a || 0; r.talk = !!d.tk; r.onBus = !!d.b;
      if (d.n && d.n !== r.n) { r.n = String(d.n).slice(0, 20); r.hm = d.hm; r.tagName.innerHTML = `${esc(r.n)} <small>${esc(homeName(r.hm))}</small>`; if (!r.photoSet) r.img.src = avatarOf({ n: r.n, sh: d.sh }); }
      if (d.hn && d.hn !== r.hn) { if (r.hn !== undefined) sfx.horn(r.vehType || 'car', distVol(r.group.position)); r.hn = d.hn; }
      setRemoteVehicle(r, d.v);
      if (d.pv && d.pv.ts > (r.pvTs || 0)) { r.pvTs = d.pv.ts; const pv = vehicles.find(x => x.id === d.pv.id); if (pv && pv.driver !== ACC.pid && !pv.own) { pv.x = d.pv.x; pv.z = d.pv.z; pv.yaw = d.pv.yaw; placeVeh(pv); } }
      if (!r.profileAsked && d.pk) { r.profileAsked = true; Net.fetchProfile(d.pk).then(p => { if (p?.photo && !r.photoSet) { r.img.src = p.photo; r.photoSet = true; } }); }
    },
    onChat(c) { const r = remotes.get(c.pid); const n = c.n || r?.n || '?'; chatLine(n, c.t); if (r) r.bubble = { t: c.t, until: performance.now() + 6000 }; sfx.pop(); },
    onProfile(p) { const r = remotes.get(p.pid); if (r && p.photo && typeof p.photo === 'string' && p.photo.startsWith('data:image/')) { r.img.src = p.photo; r.photoSet = true; } },
    onProfileRequest(send) { send(myProfileMsg()); },
    onLeave(pid) { const r = remotes.get(pid); if (r && r.via === 'p2p') r.seen = performance.now() - 4000; },
    onStream(stream, getPid) { const a = new Audio(); a.srcObject = stream; a.autoplay = true; a.playsInline = true; a.play().catch(() => { }); voices.push({ a, getPid }); },
  });
  setInterval(() => net.state(myState()), 100);
  setTimeout(() => net.profile(myProfileMsg()), 3000);
}
const voices = [];
function addRemote(d) {
  const group = new THREE.Group(); scene.add(group);
  const tag = document.createElement('div'); tag.className = 'tag'; tag.innerHTML = '<div class="bub hidden"></div><img><div class="nm"></div>'; $('tags').appendChild(tag);
  const r = { id: d.id, group, tag, img: tag.querySelector('img'), tagName: tag.querySelector('.nm'), bub: tag.querySelector('.bub'), tx: d.x, tz: d.z, ty: d.y, phase: 0, seen: performance.now() };
  group.position.set(d.x, 0, d.z); remotes.set(d.id, r);
  r.img.src = avatarOf({ n: d.n, sh: d.sh });
  return r;
}
function rebuildRemoteChar(r, d) { if (r.char) r.char.parent?.remove(r.char); r.char = makeCharacter({ sk: d.sk | 0, sh: d.sh | 0, lw: d.lw | 0, mu: d.mu | 0 }); if (d.g) addGold(r.char); (r.veh || r.group).add(r.char); if (r.veh) seat(r.char, r.vehType); }
function setRemoteVehicle(r, v) {
  const key = v ? v.t + v.c + v.id : '';
  if (key === r.vehKey) return; r.vehKey = key;
  if (r.vehId) { const pv = vehicles.find(x => x.id === r.vehId); if (pv) { pv.driver = null; pv.mesh.visible = true; } }
  if (r.veh) { r.group.remove(r.veh); r.veh = null; }
  r.vehId = null;
  if (v && VEHICLES[v.t]) {
    r.veh = makeVehicle(v.t, typeof v.c === 'string' && /^#[0-9a-f]{3,6}$/i.test(v.c) ? v.c : null); r.vehType = v.t; r.group.add(r.veh);
    const pv = vehicles.find(x => x.id === v.id); if (pv && pv.driver !== ACC.pid) { pv.driver = r.id; pv.mesh.visible = false; r.vehId = v.id; }
  }
  if (r.char) { r.char.parent?.remove(r.char); (r.veh || r.group).add(r.char); if (r.veh) seat(r.char, r.vehType); else { r.char.position.set(0, 0, 0); } }
}
function removeRemote(r) { scene.remove(r.group); r.tag.remove(); if (r.vehId) { const pv = vehicles.find(x => x.id === r.vehId); if (pv) { pv.driver = null; pv.mesh.visible = true; } } remotes.delete(r.id); }
function distVol(p) { const d = p.distanceTo(me.veh ? me.veh.mesh.position : me.pos); return clamp(1 - d / 70, 0, 1); }

// ---------- voice ----------
let micStream = null;
async function micDown() {
  resumeAudio();
  if (!micStream) {
    try { micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); micStream.getAudioTracks().forEach(t => t.enabled = false); net?.voice(micStream); toast('മൈക്ക് റെഡി. അമർത്തിപ്പിടിച്ച് സംസാരിക്കൂ 🎤'); return; }
    catch { toast('മൈക്ക് അനുവദിച്ചില്ല. ബ്രൗസർ സെറ്റിംഗ്സിൽ മൈക്ക് ഓൺ ചെയ്യൂ'); return; }
  }
  micStream.getAudioTracks().forEach(t => t.enabled = true); me.talking = true; $('bMic').classList.add('on');
}
function micUp() { if (micStream) micStream.getAudioTracks().forEach(t => t.enabled = false); me.talking = false; $('bMic').classList.remove('on'); }

// ================= AUDIO =================
let AC = null, eng = null, rainGain = null;
const sfx = { door() { }, coin() { }, horn() { }, beep() { }, win() { }, bell() { }, pop() { } };
function initAudio() {
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  const master = AC.createGain(); master.gain.value = 0.7; master.connect(AC.destination);
  const tone = (f, dur, type = 'sine', vol = 0.2, at = 0, slide = 0) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, AC.currentTime + at); if (slide) o.frequency.linearRampToValueAtTime(f + slide, AC.currentTime + at + dur); g.gain.setValueAtTime(0, AC.currentTime + at); g.gain.linearRampToValueAtTime(vol, AC.currentTime + at + 0.01); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + at + dur); o.connect(g); g.connect(master); o.start(AC.currentTime + at); o.stop(AC.currentTime + at + dur + 0.05); };
  sfx.door = () => { tone(140, 0.12, 'square', 0.12); tone(90, 0.15, 'square', 0.1, 0.06); };
  sfx.coin = () => { tone(988, 0.08, 'square', 0.12); tone(1319, 0.25, 'square', 0.12, 0.08); };
  sfx.horn = (t = 'car', vol = 1) => { if (vol <= 0.02) return; if (t === 'auto') { tone(620, 0.18, 'square', 0.18 * vol); tone(620, 0.22, 'square', 0.18 * vol, 0.24); } else if (t === 'bike') tone(760, 0.35, 'square', 0.15 * vol); else { tone(410, 0.5, 'sawtooth', 0.13 * vol); tone(515, 0.5, 'sawtooth', 0.11 * vol); } };
  sfx.beep = (hi) => tone(hi ? 880 : 520, 0.25, 'square', 0.15);
  sfx.win = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.2, i * 0.12));
  sfx.bell = () => { tone(1568, 0.5, 'sine', 0.2); tone(2093, 0.5, 'sine', 0.1, 0.02); };
  sfx.pop = () => tone(700, 0.08, 'sine', 0.12, 0, 300);
  // engine
  const o1 = AC.createOscillator(), o2 = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(), lfo = AC.createOscillator(), lfoG = AC.createGain();
  o1.type = 'sawtooth'; o2.type = 'square'; lp.type = 'lowpass'; lp.frequency.value = 600; g.gain.value = 0; lfo.frequency.value = 18; lfoG.gain.value = 0;
  o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(master); lfo.connect(lfoG); lfoG.connect(g.gain); o1.start(); o2.start(); lfo.start();
  eng = { o1, o2, g, lp, lfo, lfoG, on: false, type: 'car' };
  // rain noise
  const buf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const ch = buf.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  const src = AC.createBufferSource(); src.buffer = buf; src.loop = true; const rf = AC.createBiquadFilter(); rf.type = 'lowpass'; rf.frequency.value = 1400; rainGain = AC.createGain(); rainGain.gain.value = 0; src.connect(rf); rf.connect(rainGain); rainGain.connect(master); src.start();
}
function resumeAudio() { if (AC && AC.state !== 'running') AC.resume().catch(() => { }); voices.forEach(v => v.a.play().catch(() => { })); }
function engineOn(t) { if (!eng) return; eng.on = true; eng.type = t; eng.lfoG.gain.value = t === 'auto' ? 0.05 : t === 'bike' ? 0.03 : 0.01; }
function engineOff() { if (!eng) return; eng.on = false; }
function updateEngine(speed) {
  if (!eng) return; const t = AC.currentTime; const s = Math.abs(speed);
  const base = { auto: 55, car: 38, bike: 60, jeep: 34 }[eng.type] || 40;
  eng.o1.frequency.setTargetAtTime(base + s * (eng.type === 'bike' ? 7 : 4.5), t, 0.08); eng.o2.frequency.setTargetAtTime((base + s * 4.5) * 0.5, t, 0.08);
  eng.lp.frequency.setTargetAtTime(400 + s * 40, t, 0.1); eng.lfo.frequency.setTargetAtTime(eng.type === 'auto' ? 14 + s : 30, t, 0.1);
  eng.g.gain.setTargetAtTime(eng.on ? 0.06 + Math.min(0.08, s * 0.004) : 0, t, 0.15);
}
function horn() { resumeAudio(); me.horn = (me.horn + 1) % 1000; sfx.horn(me.veh ? me.veh.type : 'bike', 1); }

// ================= WORLD TIME, WEATHER =================
const DAY_MS = 24 * 60 * 1000;
let rainLines = null, raining = 0;
function hash1(n) { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }
function updateEnvironment(dt) {
  const now = Date.now(); const t = ((now / DAY_MS) + 0.3) % 1; // shared clock: everyone has the same time of day
  const ang = (t - 0.25) * Math.PI * 2; const sunUp = Math.sin(ang);
  const night = clamp(1 - (sunUp + 0.12) / 0.3, 0, 1);
  const rainNow = hash1(Math.floor(now / (5 * 60 * 1000))) < 0.22 ? 1 : 0; raining += (rainNow - raining) * Math.min(1, dt * 0.3);
  W.uNight.value = night;
  const p = me.veh ? me.veh.mesh.position : me.pos;
  sun.position.set(p.x + Math.cos(ang) * 120, Math.max(8, sunUp * 160), p.z + 60); sun.target.position.copy(p);
  sun.intensity = (1 - night) * 2.4 * (1 - raining * 0.5) + 0.05; sun.color.setHSL(0.1, 0.6, 0.5 + 0.35 * clamp(sunUp * 2, 0, 1));
  hemi.intensity = 0.75 + (1 - night) * 0.5 * (1 - raining * 0.3); hemi.color.set(night > 0.5 ? '#9fb4e8' : '#dff1ff');
  const dayTop = new THREE.Color('#3d8fdc'), dayBot = new THREE.Color('#d4ecf7'), duskTop = new THREE.Color('#33407a'), duskBot = new THREE.Color('#ff9e6b'), nightTop = new THREE.Color('#050a1c'), nightBot = new THREE.Color('#152447'), rainC = new THREE.Color('#7d8a96');
  const dusk = clamp(1 - Math.abs(sunUp) / 0.25, 0, 1) * (1 - night * 0.6);
  const top = dayTop.clone().lerp(duskTop, dusk).lerp(nightTop, night).lerp(rainC.clone().multiplyScalar(1 - night * 0.8), raining * 0.7);
  const bot = dayBot.clone().lerp(duskBot, dusk).lerp(nightBot, night).lerp(rainC.clone().multiplyScalar(1 - night * 0.8), raining * 0.8);
  W.skyU.top.value.copy(top); W.skyU.bottom.value.copy(bot); scene.fog.color.copy(bot); scene.fog.far = 620 - raining * 300; scene.fog.near = 120 - raining * 80;
  W.sky.position.copy(camera.position);
  W.glowMat.opacity = night; W.poolMat.opacity = night * 0.45; W.lampMat.color.set(night > 0.3 ? '#fff3c4' : '#555b60');
  for (const [m, a, b, basic] of W.nightMats) { if (basic) continue; m.emissive.set(a).lerp(new THREE.Color(b), night); }
  W.roadMats.forEach(m => m.roughness = 0.9 - raining * 0.55);
  W.waterMat.color.set(night > 0.5 ? '#123a4c' : town.palette.water);
  renderer.toneMappingExposure = 1.05 + night * 0.45; W.hillMat && W.hillMat.color.set(night > 0.5 ? '#2c4660' : '#557d58');
  // rain drops near the camera
  if (!rainLines) { const n = isTouch ? 700 : 1600; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 6), 3)); rainLines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#cfe3ff', transparent: true, opacity: 0.45 })); rainLines.frustumCulled = false; scene.add(rainLines); rainLines.userData.seed = Array.from({ length: n }, () => [Math.random() * 60 - 30, Math.random() * 30, Math.random() * 60 - 30]); }
  rainLines.visible = raining > 0.05; if (AC && rainGain) rainGain.gain.setTargetAtTime(raining * 0.12, AC.currentTime, 0.5);
  if (rainLines.visible) { const a = rainLines.geometry.attributes.position.array; const c = camera.position; rainLines.userData.seed.forEach((s, i) => { s[1] -= dt * 28; if (s[1] < 0) s[1] += 30; const x = c.x + s[0], y = s[1], z = c.z + s[2]; a.set([x, y, z, x + 0.1, y + 0.9, z], i * 6); }); rainLines.geometry.attributes.position.needsUpdate = true; rainLines.material.opacity = 0.45 * raining; }
}

// ================= MINIMAP =================
let mmBase = null, mmScale = 1;
function drawMinimapBase() {
  const b = W.bounds; const w = b.maxX - b.minX, h = b.maxZ - b.minZ; mmScale = 1200 / Math.max(w, h);
  mmBase = document.createElement('canvas'); mmBase.width = Math.ceil(w * mmScale); mmBase.height = Math.ceil(h * mmScale); const g = mmBase.getContext('2d');
  g.fillStyle = '#4f7d3c'; g.fillRect(0, 0, mmBase.width, mmBase.height);
  const P = (x, z) => [(x - b.minX) * mmScale, (z - b.minZ) * mmScale];
  g.lineCap = g.lineJoin = 'round';
  for (const r of W.rivers) { g.strokeStyle = '#3a8fb7'; g.lineWidth = r.hw * 2 * mmScale; g.beginPath(); r.gpts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...P(...p))); g.stroke(); }
  for (const r of W.roads) { g.strokeStyle = r.main ? '#ffd166' : '#f1f1f1'; g.lineWidth = Math.max(3, r.hw * 2 * mmScale); g.beginPath(); r.gpts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...P(...p))); g.stroke(); }
  g.fillStyle = '#0f4c81'; for (const p of W.places) { const [x, y] = P(p.x, p.z); g.fillRect(x - 3, y - 3, 6, 6); }
}
function drawMinimap() {
  const cv = $('minimap'), g = cv.getContext('2d'); const b = W.bounds; const p = me.veh ? me.veh.mesh.position : me.pos; const R = 150; // metres shown each side
  const k = cv.width / (2 * R);
  g.save(); g.clearRect(0, 0, 300, 300); g.beginPath(); g.arc(150, 150, 150, 0, 7); g.clip(); g.fillStyle = '#4f7d3c'; g.fillRect(0, 0, 300, 300);
  g.translate(150, 150); g.rotate(cam.yaw - Math.PI); g.scale(k / mmScale, k / mmScale);
  g.drawImage(mmBase, -(p.x - b.minX) * mmScale, -(p.z - b.minZ) * mmScale);
  g.restore();
  g.save(); g.translate(150, 150); g.rotate(cam.yaw - Math.PI);
  const dot = (x, z, c, r = 6) => { g.fillStyle = c; g.beginPath(); g.arc((x - p.x) * k, (z - p.z) * k, r, 0, 7); g.fill(); };
  for (const n of npcs) if (n.kind === 'bus') dot(n.pos.x, n.pos.z, '#e63946', 5);
  for (const r of remotes.values()) dot(r.group.position.x, r.group.position.z, '#06d6a0', 8);
  if (me.race) { const c = me.race.cps[me.race.i]; dot(c.x, c.z, '#ffc93c', 10); }
  g.restore();
  // me arrow
  const yaw = me.veh ? me.veh.yaw : me.yaw; g.save(); g.translate(150, 150); g.rotate(-(yaw - cam.yaw) + Math.PI); g.fillStyle = '#fff'; g.strokeStyle = '#0b1530'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -16); g.lineTo(11, 12); g.lineTo(0, 6); g.lineTo(-11, 12); g.closePath(); g.stroke(); g.fill(); g.restore();
  g.fillStyle = '#fff'; g.font = '700 22px sans-serif'; g.textAlign = 'center'; const nx = Math.sin(cam.yaw - Math.PI) * -130, ny = Math.cos(cam.yaw - Math.PI) * -130; g.fillText('N', 150 + nx, 158 + ny);
}

// ================= MAIN LOOP =================
const tmpV = new THREE.Vector3(); let slowT = 0;
function frame() {
  const dt = Math.min(0.05, clock.getDelta());
  updateTraffic();
  const inp = readInput(); const panelOpen = !$('panel').classList.contains('hidden') || document.activeElement === $('chatInput');
  const ix = panelOpen ? 0 : inp.x, iy = panelOpen ? 0 : inp.y;
  if (me.bus) {
    me.pos.copy(me.bus.pos); me.yaw = Math.atan2(me.bus.dir.x, me.bus.dir.z);
  } else if (me.veh) {
    const v = me.veh, spec = VEHICLES[v.type]; const frozen = me.race?.frozen;
    const off = W.roadDist(v.x, v.z).d > 1.5; const maxF = spec.maxF * (off ? 0.55 : 1);
    if (!frozen) {
      if (iy > 0.1) v.speed += (v.speed < 0 ? spec.brake : spec.acc) * iy * dt; else if (iy < -0.1) v.speed -= (v.speed > 0 ? spec.brake : spec.acc * 0.6) * -iy * dt; else v.speed *= Math.pow(0.55, dt);
      if (inp.brake) v.speed *= Math.pow(0.05, dt);
    } else v.speed = 0;
    v.speed = clamp(v.speed, -spec.maxR, maxF);
    const steer = -ix * spec.turn * clamp(Math.abs(v.speed) / 7, 0, 1) * Math.sign(v.speed || 1);
    v.yaw += steer * dt;
    const nx = v.x + Math.sin(v.yaw) * v.speed * dt, nz = v.z + Math.cos(v.yaw) * v.speed * dt;
    if (blockedByWater(nx, nz)) { v.speed *= -0.3; } else { tmpV.set(nx, 0, nz); if (collide(tmpV, spec.r, 1.5)) { if (Math.abs(v.speed) > 8) { sfx.door(); } v.speed *= 0.6; } v.x = tmpV.x; v.z = tmpV.z; }
    placeVeh(v); v.mesh.userData.wheels?.forEach(w => w.rotation.x += v.speed * dt / 0.33);
    if (v.type === 'bike') v.mesh.rotation.z = clamp(steer * 0.18, -0.35, 0.35);
    me.pos.set(v.x, 0, v.z); me.yaw = v.yaw; updateEngine(v.speed);
    $('spdN').textContent = Math.round(Math.abs(v.speed) * 3.6);
  } else {
    // walk relative to the camera
    const len = Math.min(1, Math.hypot(ix, iy)); let spd = 0;
    if (len > 0.05) {
      const camF = new THREE.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)), camR = new THREE.Vector3(-camF.z, 0, camF.x);
      const dir = camF.multiplyScalar(iy).add(camR.multiplyScalar(ix)).normalize();
      const run = inp.run && me.energy > 1; spd = (run ? 8.5 : 4.3) * len; if (run) me.energy = Math.max(0, me.energy - dt * 6);
      const nx = me.pos.x + dir.x * spd * dt, nz = me.pos.z + dir.z * spd * dt;
      if (!blockedByWater(nx, nz)) { me.pos.x = nx; me.pos.z = nz; }
      me.yaw = lerpA(me.yaw, Math.atan2(dir.x, dir.z), Math.min(1, dt * 12));
    } else me.energy = Math.min(100, me.energy + dt * 1.5);
    collide(me.pos, 0.4, 1);
    me.anim = spd / 8.5; me.phase += dt * (3 + spd * 1.6);
    me.char.position.copy(me.pos); me.char.rotation.y = me.yaw; animateCharacter(me.char, me.phase, Math.min(1, spd / 4.3), false);
    updateEngine(0);
  }
  $('hEnergy').style.width = me.energy + '%';
  updateRace();
  // remotes
  const now = performance.now();
  for (const r of remotes.values()) {
    if (now - r.seen > 6000) { removeRemote(r); continue; }
    const k = Math.min(1, dt * 8); const gp = r.group.position; const moved = Math.hypot(r.tx - gp.x, r.tz - gp.z);
    if (moved > 60) gp.set(r.tx, 0, r.tz); else { gp.x += (r.tx - gp.x) * k; gp.z += (r.tz - gp.z) * k; }
    r.group.rotation.y = lerpA(r.group.rotation.y, r.ty, k); r.group.visible = !r.onBus;
    if (r.char && !r.veh) { r.phase += dt * (3 + r.a * 14); animateCharacter(r.char, r.phase, Math.min(1, r.a * 2), false); }
    if (r.veh) r.veh.userData.wheels?.forEach(w => w.rotation.x += dt * 8);
  }
  for (const v of voices) { const pid = v.getPid(); const r = pid && remotes.get(pid); v.a.volume = r ? clamp(1.15 - r.group.position.distanceTo(me.pos) / 60, 0, 1) : 0.6; }
  // camera
  const target = me.veh ? me.veh.mesh.position : me.bus ? me.bus.pos : me.pos;
  if ((me.veh || me.bus) && now - cam.lastDrag > 1800) { const behind = (me.veh ? me.veh.yaw : me.yaw) + Math.PI; cam.yaw = lerpA(cam.yaw, behind, Math.min(1, dt * 2.2)); }
  const dist = me.bus ? Math.max(cam.dist, 16) : me.veh ? Math.max(cam.dist, 8) : cam.dist;
  const want = new THREE.Vector3(target.x + Math.sin(cam.yaw) * Math.cos(cam.pitch) * dist, 1.6 + Math.sin(cam.pitch) * dist, target.z + Math.cos(cam.yaw) * Math.cos(cam.pitch) * dist);
  camBlock(target, want);
  camera.position.lerp(want, Math.min(1, dt * 10)); camera.lookAt(target.x, 1.6, target.z);
  updateEnvironment(dt);
  slowT += dt; if (slowT > 0.2) { slowT = 0; updatePrompt(); drawMinimap(); }
  updateTags();
  renderer.render(scene, camera);
}

// pull the camera in front of any building between it and the player
function camBlock(t, want) {
  const sx = t.x, sz = t.z, sy = 1.6; const dx = want.x - sx, dy = want.y - sy, dz = want.z - sz; const L = Math.hypot(dx, dy, dz); const n = Math.ceil(L / 0.6);
  for (let i = 2; i <= n; i++) {
    const f = i / n, x = sx + dx * f, y = sy + dy * f, z = sz + dz * f;
    for (const c of W.nearColliders(x, z)) {
      if (y > c.h + 0.5) continue; const lx = (x - c.x) * c.cos + (z - c.z) * c.sin, lz = -(x - c.x) * c.sin + (z - c.z) * c.cos;
      if (Math.abs(lx) < c.hw + 0.3 && Math.abs(lz) < c.hd + 0.3) { const k = Math.max(0.15, (i - 1.5) / n); want.set(sx + dx * k, Math.max(sy + dy * k, 2.2), sz + dz * k); return; }
    }
  }
}

// what's nearby: shops, vehicles, buses
function updatePrompt() {
  const pb = $('promptBtn'); let show = null;
  if (me.bus) show = ['ബസ്സിൽ നിന്ന് ഇറങ്ങാം', leaveBus];
  else if (!me.veh) {
    let best = null, bd = 4.5; for (const s of W.shops) { const d = Math.hypot(s.x - me.pos.x, s.z - me.pos.z); if (d < bd) { bd = d; best = s; } }
    nearShop = best;
    const v = nearestVehicle(); const bus = nearestBus(9);
    const stand = W.places.find(pl => (pl.id === 'busstand' || pl.id === 'ksrtc') && Math.hypot(pl.x - me.pos.x, pl.z - me.pos.z) < 16);
    if (best) show = [`കയറാം: ${best.ml}`, () => shopPanel(best)];
    else if (stand) show = [`🎫 ${stand.ml}: ടിക്കറ്റ് എടുക്കാം`, busPanel];
    else if (v) show = [`${VEHICLES[v.type].ml}യിൽ കയറാം`, () => enterVehicle(v)];
    else if (bus) show = [`${bus.name} ബസ്സിൽ കയറാം (10)`, () => boardBus(bus)];
  }
  if (show) { pb.textContent = show[0]; pb.onclick = show[1]; $('prompt').classList.remove('hidden'); } else $('prompt').classList.add('hidden');
  // where am I
  const p = me.pos; let place = null, pd = 45; for (const pl of W.places) { const d = Math.hypot(pl.x - p.x, pl.z - p.z); if (d < pd) { pd = d; place = pl; } }
  const q = W.roadDist(p.x, p.z); $('hPlace').textContent = place ? place.ml : (q.d < 8 && q.road ? q.road.ml : town.ml);
  $('hOnlineN').textContent = remotes.size + 1;
  const dot = $('hOnline').querySelector('.dot'); dot.className = 'dot ' + (net?.status.p2p > 0 ? 'ok' : net?.status.relay ? 'mid' : '');
}
let myTag = null;
function updateTags() {
  const w = innerWidth, h = innerHeight; const v3 = new THREE.Vector3();
  const place = (el, pos, y, maxD = 110) => {
    v3.set(pos.x, y, pos.z); const d = v3.distanceTo(camera.position); v3.project(camera);
    if (v3.z > 1 || d > maxD) { el.style.display = 'none'; return; }
    el.style.display = ''; const s = clamp(1.25 - d / 90, 0.55, 1); el.style.transform = `translate(${(v3.x * 0.5 + 0.5) * w}px, ${(-v3.y * 0.5 + 0.5) * h}px) translate(-50%,-100%) scale(${s})`; el.style.left = el.style.top = '0';
  };
  for (const r of remotes.values()) {
    place(r.tag, r.group.position, r.veh ? 3.2 : 2.6); r.tag.classList.toggle('talk', r.talk);
    const b = r.bubble && performance.now() < r.bubble.until ? r.bubble.t : ''; r.bub.textContent = b; r.bub.classList.toggle('hidden', !b);
  }
  if (!myTag) { myTag = document.createElement('div'); myTag.className = 'tag me'; myTag.innerHTML = '<div class="bub hidden"></div><img><div class="nm"></div>'; myTag.querySelector('img').src = avatarOf(profile); myTag.querySelector('.nm').textContent = profile.n; $('tags').appendChild(myTag); }
  if (me.bus) myTag.style.display = 'none'; else place(myTag, me.veh ? me.veh.mesh.position : me.pos, me.veh ? 3.2 : 2.6, 60);
  myTag.classList.toggle('talk', me.talking);
  const mb = myTag.querySelector('.bub'); const t = me.bubble && performance.now() < me.bubble.until ? me.bubble.t : ''; mb.textContent = t; mb.classList.toggle('hidden', !t);
}
let playSec = 0;
function tickSlow() {
  playSec++; if (playSec % 60 === 0) { addPoints(1); Wallet.add(5); updateCoins(); }
  saveScoreSoon(playSec === 20);
  updateCoins();
}

// ================= BOOT =================
const params = new URLSearchParams(location.search);
setupHome();
if (profile && params.get('town') === 'mannarkkad' && params.get('go') === '1') startGame('mannarkkad');

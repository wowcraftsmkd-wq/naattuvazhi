import * as THREE from 'three';
import { TOWNS, townById, fixHome } from './towns.js';
import { DISTRICTS, KTOWNS, TALUKS } from './kerala.js';
import { openKeralaMap, closeKeralaMap, keralaMapOpen } from './keralamap.js';
import { openRealMap, closeRealMap, realMapOpen } from './realmap.js';
import { initVeedu } from './veedu.js';
import { buildWorld, makeVehicle, VEHICLES, STEER, makeBus, boardTexture } from './world.js';
import { SKIN, TOPS, BOTTOMS, FEET, HAIR, HAIR_W, AGES, AGES_W, topsFor, botsFor, fitsLook, normLook, lookKey, decodeLook, faceTexture, makeCharacter, addOutline, loadRig, rigReady, setCharEye, animateCharacter, setGear, holdFood, showHead } from './character.js';
import { buildRoom } from './interior.js';
import * as Net from './net.js';
import { CATS, catOf, Wallet, QUIZ, todaysMissions } from './shops.js';
import { openLobby } from './arena.js';
import { lam, setGfx, G, makeEnv, makeComposer } from './gfx.js';
import { GULF, KERALA_AIRPORTS, gulfCountry } from './regions.js';
import { openATM } from './atm.js';
import { PINS, LISTINGS, ADDED, OFFERS, TOWN_EVENTS, ADMIN_PK, REMOVED } from './listings.js';
import { initLang, tr, nm, learn, LANG, onLang } from './i18n.js';
import { initRides } from './rides.js';
import { SPOTS, SPOT_ICON, SPOT_KIND } from './tourism.js';
import { initWork } from './work.js';
import { initPeople } from './people.js';
import { initStreet } from './street.js';
import { initTownLife, plan as dayPlan, makePickup, makeSchoolVan } from './townlife.js';
initLang();
for (const t of [...KTOWNS, ...DISTRICTS, ...TALUKS, ...SPOTS]) learn(t.ml, t.en);
for (const [ml, en] of Object.values(SPOT_KIND)) learn(ml, en);
// iPhone ignores "no zoom" in the page settings, so stop the page zoom here: pinching anywhere never zooms the page or the buttons,
// a pinch on the game itself zooms only the game camera (handled on the canvas)
for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, e => e.preventDefault(), { passive: false });
// iPhone also pulls the whole page down (or pinches it smaller) when a finger drags on the game: the page must never move.
// Only lists and sheets that really scroll may move under a finger; everything else is the game's.
const canScroll = t => {
  for (let el = t?.nodeType === 1 ? t : t?.parentElement; el && el !== document.body; el = el.parentElement) {
    if (/INPUT|TEXTAREA|SELECT/.test(el.tagName)) return true;
    if (el.id === 'c' || el.id === 'hud') return false;
    if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) { const o = getComputedStyle(el); if (/auto|scroll/.test(o.overflowY + o.overflowX)) return true; }
  }
  return false;
};
document.addEventListener('touchstart', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
document.addEventListener('touchmove', e => { if (e.touches.length > 1 || (e.scale && e.scale !== 1) || !canScroll(e.target)) e.preventDefault(); }, { passive: false });
document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });
// if the page got zoomed anyway (some in-app browsers), put it straight back to normal size
{ const meta = document.querySelector('meta[name=viewport]'); const base = meta?.content || '';
  window.visualViewport?.addEventListener('resize', () => { if (Math.abs(visualViewport.scale - 1) > 0.01 && meta) { meta.content = base + ',x=1'; requestAnimationFrame(() => { meta.content = base; }); window.scrollTo(0, 0); } });
  addEventListener('scroll', () => { if (scrollX || scrollY) window.scrollTo(0, 0); }, { passive: true }); }

const $ = id => document.getElementById(id);
const isTouch = matchMedia('(pointer: coarse)').matches;
// graphics: low / medium / high, picked in the menu (phones start on medium, computers on high)
const GFX = ['low', 'med', 'high'].includes(localStorage.getItem('nv_gfx')) ? localStorage.getItem('nv_gfx') : isTouch ? 'med' : 'high';
const QUALITY = GFX === 'high' ? 'high' : 'low';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerpA = (a, b, t) => { let d = ((b - a + Math.PI) % (Math.PI * 2)); if (d < 0) d += Math.PI * 2; return a + (d - Math.PI) * t; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LIVE_URL = 'https://wowcraftsmkd-wq.github.io/naattuvazhi/';
const PREVIEW = !!window.claude || !/github\.io$/.test(location.hostname) && /claude/.test(location.hostname);
const GAME_URL = PREVIEW ? LIVE_URL : location.origin + location.pathname.replace(/index\.html$/, '');

function confetti() { const box = document.createElement('div'); box.className = 'confetti'; const C = ['#ffd54a', '#e63946', '#2a9d8f', '#3a86ff', '#ff8fab', '#8ac926', '#ffffff']; for (let i = 0; i < 90; i++) { const s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.background = C[i % C.length]; s.style.animationDelay = (Math.random() * 0.8) + 's'; s.style.animationDuration = (2.2 + Math.random() * 1.6) + 's'; s.style.transform = `rotate(${Math.random() * 360}deg)`; box.appendChild(s); } document.body.appendChild(box); setTimeout(() => box.remove(), 4500); }
function toast(msg) { const d = document.createElement('div'); d.textContent = msg; $('toast').appendChild(d); setTimeout(() => d.remove(), 2700); }

const ORIGIN = { lat: 10.9925, lon: 76.4590 };
const toLatLon = (x, z) => { const lat = ORIGIN.lat - z / 110574; return [lat, ORIGIN.lon + x / (111320 * Math.cos(lat * Math.PI / 180))]; };
const toXZ = (lat, lon) => [(lon - ORIGIN.lon) * 111320 * Math.cos(lat * Math.PI / 180), (ORIGIN.lat - lat) * 110574];
const fmtD = m => m >= 1000 ? (m / 1000).toFixed(1) + ' കി.മീ' : Math.round(m) + ' മീ';

// ================= ACCOUNT & PROFILE =================
const ACC = Net.account();
let profile = null; try { profile = JSON.parse(localStorage.getItem('nv_profile') || 'null'); } catch { }
if (profile) profile.look = normLook(profile.look || profile);
const saveProfileLocal = () => localStorage.setItem('nv_profile', JSON.stringify(profile));
// a child's photo stays on their own phone: others see the cartoon face
const isKid = p => (p?.look?.age ?? 1) === 0;
const pubProfile = p => isKid(p) ? { ...p, photo: null, look: { ...p.look, face: 0 } } : p;
const saveProfile = () => { saveProfileLocal(); Net.saveProfile(ACC, pubProfile(profile)); };
function defaultAvatar(name, color = '#2a6f97') {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 128, 128); gr.addColorStop(0, color); gr.addColorStop(1, '#0b1530'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#fff'; g.font = '700 64px "Anek Malayalam", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((name || '?').trim().slice(0, 1).toUpperCase(), 64, 70);
  return c.toDataURL('image/png');
}

const avatarOf = p => p?.photo || defaultAvatar(p?.n, TOPS[(p?.look?.top ?? p?.top ?? 0) % TOPS.length].c);
const homeName = id => (TOWNS.find(t => t.id === fixHome(id))?.ml) || id || '';

// faces made from a player's own photo
const faceCache = new Map();
function withFace(photo, cb) {
  if (!photo) return; let e = faceCache.get(photo);
  if (!e) { e = { img: new Image(), ok: false, wait: [], tex: {} }; faceCache.set(photo, e); e.img.onload = () => { e.ok = true; e.wait.splice(0).forEach(f => f()); }; e.img.src = photo; }
  if (e.ok) cb(); else e.wait.push(cb);
}
function faceTex(photo, sk) { const e = photo && faceCache.get(photo); return e?.ok ? (e.tex[sk] ||= faceTexture(e.img, sk)) : null; }
function charFor(look, photo) { const f = look.face ? faceTex(photo, look.sk) : null; return addOutline(makeCharacter(look, f ? { face: f } : {})); }

// ================= HOME SCREEN =================
const draft = { look: normLook({ sx: 0, age: 1, sk: 2, top: 1, bot: 0, ft: 1, mu: 1 }), photo: null };
let editingLook = false, lookView = null, prevT = 0;
function lookPreview() {
  if (lookView) return lookView;
  const cv = $('lookCv'); const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.outputColorSpace = THREE.SRGBColorSpace;
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#ffffff', '#6a6458', 1.5)); const dl = new THREE.DirectionalLight('#fff4e0', 1.8); dl.position.set(2, 4, 3); sc.add(dl);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(0.7, 32).rotateX(-Math.PI / 2), lam({ color: '#2a3550' })); sc.add(floor);
  const cm = new THREE.PerspectiveCamera(28, 0.8, 0.1, 50); cm.position.set(0, 1.25, 4.1); cm.lookAt(0, 0.9, 0);
  const holder = new THREE.Group(); sc.add(holder); let yaw = 0.5, drag = null, ch = null, alive = true;
  cv.onpointerdown = e => { drag = e.clientX; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (drag == null) return; yaw += (e.clientX - drag) * 0.012; drag = e.clientX; };
  cv.onpointerup = cv.onpointercancel = () => drag = null;
  const loop = () => {
    if (!alive) return; const w = cv.clientWidth, h = cv.clientHeight;
    if (w && h) { if (cv.width !== Math.round(w * r.getPixelRatio())) { r.setSize(w, h, false); cm.aspect = w / h; cm.updateProjectionMatrix(); } holder.rotation.y = yaw; if (drag == null) yaw += 0.005; if (ch) animateCharacter(ch, 0, 0, false); r.render(sc, cm); }
    requestAnimationFrame(loop);
  };
  lookView = { set(look, face) { if (ch) holder.remove(ch); ch = makeCharacter(look, face ? { face } : {}); holder.add(ch); }, dispose() { alive = false; r.dispose(); lookView = null; } };
  loop(); return lookView;
}
function refreshPreview() {
  clearTimeout(prevT); prevT = setTimeout(() => {
    const v = lookPreview(), L = draft.look; const f = L.face ? faceTex(draft.photo, L.sk) : null;
    v.set(L, f); if (L.face && draft.photo && !f) withFace(draft.photo, refreshPreview);
  }, 60);
}
function drawLook() {
  const L = draft.look; const el = $('lookRows'); el.innerHTML = '';
  const row = (label, opts, cur, set) => {
    const d = document.createElement('div'); d.className = 'lrow2'; d.innerHTML = `<span>${label}</span><div class="chips"></div>`; const c = d.querySelector('.chips');
    opts.forEach(([txt, val, color]) => { const b = document.createElement('button'); if (color) { b.className = 'sw1'; b.style.background = color; b.title = txt; } else b.textContent = txt; if (val === cur) b.classList.add('on'); b.onclick = () => { set(val); draft.look = normLook(draft.look); drawLook(); }; c.appendChild(b); });
    el.appendChild(d);
  };
  row('ആര്', [['പുരുഷൻ', 0], ['സ്ത്രീ', 1]], L.sx, v => { L.sx = v; if (!fitsLook('t', L.top, v)) L.top = v ? 10 : 0; if (!fitsLook('b', L.bot, v)) L.bot = v ? 8 : 0; });
  row('പ്രായം', (L.sx ? AGES_W : AGES).map((a, i) => [a, i]), L.age, v => L.age = v);
  row('നിറം', SKIN.map((c, i) => ['', i, c]), L.sk, v => L.sk = v);
  row('മുകളിൽ', topsFor(L.sx).map(([t, i]) => [t.ml, i]), L.top, v => L.top = v);
  row('താഴെ', botsFor(L.sx).map(([b, i]) => [b.ml, i]), L.bot, v => L.bot = v);
  if (TOPS[L.top].kind !== 'purdah') row('മുടി', (L.sx ? HAIR_W : HAIR).map((h, i) => [h, i]), L.hair, v => L.hair = v);
  if (!L.sx && L.age) { row('മീശ', [['ഇല്ല', 0], ['ഉണ്ട്', 1]], L.mu, v => L.mu = v); row('താടി', [['ഇല്ല', 0], ['ഉണ്ട്', 1]], L.beard, v => L.beard = v); }
  row('ചെരുപ്പ്', FEET.map((f, i) => [f.ml, i]), L.ft, v => L.ft = v);
  row('കണ്ണട', [['ഇല്ല', 0], ['ഉണ്ട്', 1]], L.gl, v => L.gl = v);
  row('മുഖം', [['സാധാരണ മുഖം', 0], ['എന്റെ ഫോട്ടോയിലെ മുഖം', 1]], L.face, v => { L.face = v; if (v && !draft.photo) toast('മുകളിലെ വട്ടത്തിൽ തൊട്ട് ഫോട്ടോ ചേർക്കൂ'); });
  refreshPreview();
}
function setupHome() {
  loadRig().then(ok => { if (ok && $('create') && !$('create').classList.contains('hidden')) refreshPreview(); });
  $('loading').classList.add('hidden'); $('home').classList.remove('hidden');
  const sel = $('cHome'); sel.innerHTML = '';
  const gulf = TOWNS.filter(t => t.region === 'ഗൾഫ്');
  const groups = DISTRICTS.map(d => [d.ml + ' ജില്ല', TOWNS.filter(t => t.district === d.id).sort((a, b) => a.ml.localeCompare(b.ml, 'ml'))]);
  for (const [label, list] of [...groups, ['ഗൾഫ് (ഉടൻ)', gulf]]) { const og = document.createElement('optgroup'); og.label = label; list.forEach(t => { const o = document.createElement('option'); o.value = t.id; o.textContent = t.ml; og.appendChild(o); }); sel.appendChild(og); }
  sel.value = fixHome(profile?.home) && townById(profile?.home) ? fixHome(profile.home) : 'mannarkkad';
  setupCrop();
  $('cGo').onclick = async () => {
    const n = $('cName').value.trim().replace(/\s+/g, ' ');
    if (!editingLook && (n.length < 2)) { toast('പേര് കുറഞ്ഞത് 2 അക്ഷരം വേണം'); return; }
    if (!editingLook && !draft.photo && !$('cGo').dataset.asked) { $('cGo').dataset.asked = '1'; $('create').querySelector('.avatarPick')?.classList.add('want'); $('create').querySelector('.photoRow')?.scrollIntoView?.({ behavior: 'smooth', block: 'center' }); toast(draft.look.age === 0 ? '📷 ഫോട്ടോ ഇടാം: കുട്ടികളുടെ ഫോട്ടോ ഈ ഫോണിൽ മാത്രം. ഇല്ലാതെ കയറാൻ ഒന്നുകൂടി അമർത്തൂ' : '📷 നിങ്ങളുടെ ഫോട്ടോ ഗാലറിയിൽ നിന്ന് ഇടൂ. എല്ലാവർക്കും നിങ്ങളെ തിരിച്ചറിയാം. ഇല്ലാതെ കയറാൻ ഒന്നുകൂടി അമർത്തൂ'); return; }
    if (!editingLook) profile = { n, home: $('cHome').value, created: Date.now() };
    for (const k of ['sk', 'sh', 'lw', 'mu', 'g']) delete profile[k];
    profile.look = normLook(draft.look); if (!draft.photo) profile.look.face = 0; profile.photo = draft.photo || null;
    saveProfile();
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
    if (p && p.n) { profile = p; profile.look = normLook(p.look || p); saveProfileLocal(); location.reload(); } else toast('ഈ കോഡിന് അക്കൗണ്ട് കിട്ടിയില്ല');
  }
  $('lookBtn').onclick = () => {
    editingLook = true; draft.look = { ...profile.look }; draft.photo = profile.photo || null; showPhoto(draft.photo); drawLook();
    $('cName').value = profile.n; $('cName').disabled = true; $('cHome').value = profile.home; $('cHome').disabled = true;
    $('create').classList.remove('hidden'); $('me').classList.add('hidden'); $('cGo').textContent = 'സേവ് ചെയ്യാം'; $('cRestore').classList.add('hidden');
  };
  $('invite').href = waLink();
  $('play').onclick = () => safeStart(homeId());
  if (profile) showMe(); else { $('create').classList.remove('hidden'); drawLook(); }
  loadLeaderboard();
}
const homeId = () => { const h = fixHome(profile?.home); const t = h && townById(h); return t && t.ready ? h : 'mannarkkad'; };
function showPhoto(src) { if (src) { document.querySelector('.avatarPick')?.classList.remove('want'); $('cAvatar').src = src; $('cAvatarHint').style.display = 'none'; } else { $('cAvatar').removeAttribute('src'); $('cAvatarHint').style.display = ''; } }
function showMe() {
  $('create').classList.add('hidden'); $('me').classList.remove('hidden');
  $('meAvatar').src = avatarOf(profile); $('meName').textContent = profile.n; $('meHome').textContent = 'നാട്: ' + homeName(profile.home); $('meCoins').textContent = Wallet.get();
  const tw = $('towns'); tw.innerHTML = '';
  const h = homeId(), hk = KTOWNS.find(t => t.id === h);
  const list = [h, ...(hk ? hk.near : []), ...(h !== 'mannarkkad' ? ['mannarkkad'] : [])].filter((v, i, a) => a.indexOf(v) === i).slice(0, 5);
  list.forEach((id, i) => { const t = townById(id); if (!t) return; const d = document.createElement('div'); d.innerHTML = esc(t.ml) + (i === 0 ? '<small>എന്റെ നാട്</small>' : ''); if (i === 0) d.classList.add('on'); d.onclick = () => safeStart(id); tw.appendChild(d); });
  const m = document.createElement('div'); m.className = 'map'; m.innerHTML = '🗺️ കേരളം<small>' + KTOWNS.length + ' ടൗണുകൾ</small>'; m.onclick = () => openKeralaReal({ home: h, onTown: id => safeStart(id), fallback: () => openKeralaMap({ spots: SPOTS, current: null, home: h, esc, onPick: id => safeStart(id) }) }); tw.appendChild(m);
  const ht = townById(h); $('play').textContent = 'കയറാം: ' + (ht ? ht.ml : 'മണ്ണാർക്കാട്');
}
function setupCrop() {
  const cv = $('cropCv'), g = cv.getContext('2d'); let img = null, zoom = 1, ox = 0, oy = 0, drag = null;
  const draw = () => { if (!img) return; g.fillStyle = '#000'; g.fillRect(0, 0, 240, 240); const s = Math.max(240 / img.width, 240 / img.height) * zoom; const w = img.width * s, h = img.height * s; ox = clamp(ox, 240 - w, 0); oy = clamp(oy, 240 - h, 0); g.drawImage(img, ox, oy, w, h); const out = document.createElement('canvas'); out.width = out.height = 160; out.getContext('2d').drawImage(cv, 0, 0, 240, 240, 0, 0, 160, 160); draft.photo = out.toDataURL('image/jpeg', 0.8); showPhoto(draft.photo); refreshPreview(); };
  $('cPhoto').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { img = new Image(); img.onload = () => { zoom = 1; const s = Math.max(240 / img.width, 240 / img.height); ox = (240 - img.width * s) / 2; oy = (240 - img.height * s) / 2; $('cropZoom').value = 1; $('cropBox').classList.remove('hidden'); if (!draft.photo) { draft.look.face = 1; } draw(); drawLook(); }; img.src = r.result; }; r.readAsDataURL(f); };
  $('cropZoom').oninput = e => { const z = +e.target.value; const cx = 120, cy = 120; ox = cx - (cx - ox) * z / zoom; oy = cy - (cy - oy) * z / zoom; zoom = z; draw(); };
  cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (!drag) return; const k = 240 / cv.clientWidth; ox += (e.clientX - drag[0]) * k; oy += (e.clientY - drag[1]) * k; drag = [e.clientX, e.clientY]; draw(); };
  cv.onpointerup = () => drag = null;
  $('cPhotoRemove').onclick = () => { draft.photo = null; draft.look.face = 0; img = null; showPhoto(null); $('cropBox').classList.add('hidden'); $('cPhoto').value = ''; drawLook(); };
}
async function loadLeaderboard() {
  const lb = $('lb'); // a slow or blocked network never leaves the start screen stuck on "loading"
  const r = await Promise.race([Net.fetchLeaderboard().catch(() => null), new Promise(res => setTimeout(() => res(null), 9000))]);
  if (!r) { lb.innerHTML = `<div class="muted small">${tr('പോയിന്റ് നില ഇപ്പോൾ കിട്ടുന്നില്ല. കളി തുടങ്ങാം, പിന്നെ നോക്കാം.')}</div>`; return; }
  const towns = r.towns.length ? r.towns : [];
  if (!towns.length) { lb.innerHTML = '<div class="muted small">ആദ്യത്തെ പോയിന്റ് നിങ്ങളുടെ നാടിന് നേടൂ! കളിക്കുന്ന ഓരോ മിനിറ്റിനും റേസിനും പോയിന്റ്.</div>'; return; }
  const max = towns[0][1] || 1;
  lb.innerHTML = towns.slice(0, 8).map(([t, p], i) => `<div class="t"><b>${i + 1}</b><span>${esc(homeName(t))}</span><i><u style="width:${Math.max(4, p / max * 100)}%"></u></i><small>${p}</small></div>`).join('') + (r.players.length ? `<div class="muted small" style="margin-top:8px">മുന്നിൽ: ${r.players.slice(0, 3).map(p => esc(p.n) + ' (' + esc(homeName(p.home)) + ')').join(', ')}</div>` : '');
}
function waLink() {
  const T = TOWNS.find(t => t.id === homeId()) || TOWNS[0];
  const txt = LANG === 'en' ? `I'm in ${T.name || tr(T.ml)} on Naattuvazhi 🚗🛺 Come join, let's drive, race and talk together! No install, just open the link: ${GAME_URL}${inviteQ()}`
    : `ഞാൻ നാട്ടുവഴിയിൽ ${T.mlIn || T.ml + ' ടൗണിൽ'} ഉണ്ട് 🚗🛺 നീയും വാ, ഒരുമിച്ച് വണ്ടി ഓടിക്കാം, റേസ് ചെയ്യാം, സംസാരിക്കാം! ഇൻസ്റ്റാൾ വേണ്ട, ലിങ്ക് തുറന്നാൽ മതി: ${GAME_URL}${inviteQ()}`;
  return 'https://wa.me/?text=' + encodeURIComponent(txt);
}




// ================= GAME =================
let renderer, scene, camera, W, town, sun, hemi, fill, clock, ENV = null, POST = null, envT = 0, MASTER = null;
const me = { pos: new THREE.Vector3(), yaw: 0, char: null, veh: null, bus: null, room: null, sit: null, energy: 100, phase: 0, anim: 0, talking: false, horn: 0, parked: null, race: null, bites: 0, biteVal: 0, eatT: 0, wp: null, job: null };
const remotes = new Map();
const vehicles = [];
const npcs = [];
const input = { x: 0, y: 0, run: false, keys: new Set(), gas: 0, brake: 0, sl: 0, sr: 0, tilt: 0 };
const cam = { yaw: 0, pitch: 0.34, dist: 8.5, lastDrag: 0, first: false };
let Work = null, People = null, Street = null, Life = null;
let net = null, ratings = { shops: {}, mine: {} }; let Rides = null; let Veedu = null, orbitUntil = 0, panelCloseCb = null;
let started = false;

// Shops whose spot the Creator Kerala team pinned by GPS, owner names they verified, owner-added shops,
// and shops that owners sent from inside the game and Creator Kerala approved on the dashboard
function applyLocalData(t) {
  if (t.id === 'mannarkkad') {
    for (const p of t.places) {
      const pin = PINS[p.id]; if (pin) p.at = toXZ(pin[0], pin[1]);
      const l = LISTINGS[p.id]; if (l) { if (l.ml) p.ml = l.ml; if (l.en) p.en = l.en; }
    }
    for (const a of ADDED) if (!t.places.some(p => p.id === a.id)) t.places.push({ kind: 'shop', size: [12, 10], h: 7, bg: '#1d3557', fg: '#ffffff', ...a, at: a.lat ? toXZ(a.lat, a.lon) : a.at });
  }
  for (const d of approvedShops(t.id)) {
    const sh = d.shop; if (!sh) continue;
    if (sh.id) { const p = t.places.find(q => q.id === sh.id); if (p && sh.name) { p.ml = sh.name; p.en = sh.name; } continue; }
    const id = ownShopId(d); if (t.places.some(p => p.id === id) || !(sh.lat && sh.lon)) continue;
    t.places.push({ kind: 'shop', id, size: [11, 9], h: 6.5, bg: '#14213d', fg: '#ffffff', ml: sh.name, en: sh.name, cat: sh.type, at: toXZ(+sh.lat, +sh.lon), owned: true });
  }
}
// ---- decisions from the Creator Kerala dashboard (signed by its key; read at start, kept for slow networks) ----
let DECS = (() => { try { return JSON.parse(localStorage.getItem('nv_decs') || '[]'); } catch { return []; } })();
const ownShopId = d => 'own-' + d.owner.slice(0, 6) + '-' + d.req;
const approvedShops = townId => DECS.filter(d => d.ok && d.shop && (!d.town || d.town === townId));
async function loadDecisions(ms = 3500) {
  if (!ADMIN_PK) return;
  const got = await Promise.race([Net.fetchDecisions(ADMIN_PK, ms), new Promise(r => setTimeout(() => r(null), ms + 800))]);
  if (!got || !got.length) return; DECS = got; try { localStorage.setItem('nv_decs', JSON.stringify(got)); } catch { }
  // my own request: approved, rejected or removed
  const m = myShopSaved(); if (!m?.req) return;
  const d = got.find(x => x.owner === ACC.pk && x.req === m.req); if (!d) return;
  const st = d.ok ? 'ok' : 'no'; if (m.status === st) return;
  m.status = st; localStorage.setItem('nv_myshop', JSON.stringify(m));
  setTimeout(() => toast(d.ok ? `✔️ ${m.name}: ക്രിയേറ്റർ കേരള നിങ്ങളുടെ കട ഉറപ്പാക്കി. ഇനി ഓഫറുകൾ ഇടാം 🏷️` : `${m.name}: ഇപ്പോൾ കട ചേർക്കാൻ പറ്റിയില്ല.${d.note ? ' ' + d.note : ''}`), 2500);
}
// the shop this player owns (approved), or null
function myOwned() {
  const d = DECS.filter(x => x.ok && x.owner === ACC.pk && x.shop && (!x.town || x.town === town.id)).sort((a, b) => (b.at || 0) - (a.at || 0))[0]; if (!d) return null;
  const id = d.shop.id || ownShopId(d); const s = W?.shops.find(q => q.id === id);
  return { id, n: s ? shopNm(s) : d.shop.name, x: s ? (s.door ? s.door[0] : s.x) : 0, z: s ? (s.door ? s.door[1] : s.z) : 0 };
}

function hasWebGL() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }
function safeStart(townId) {
  const fail = () => { const m = $('loadMsg'); if (m) m.innerHTML = 'ഈ ബ്രൗസറിൽ 3D ഓടുന്നില്ല.<br>ഫോണിൽ Chrome-ൽ തുറന്ന് നോക്കൂ, അല്ലെങ്കിൽ പേജ് ഒന്ന് റീലോഡ് ചെയ്യൂ.'; };
  startGame(townId).catch(e => { console.error(e); fail(); });
}
async function startGame(townId) {
  if (started) return; started = true;
  lookView?.dispose();
  await Promise.race([loadRig(), new Promise(r => setTimeout(r, 25000))]); // real animated people: wait a moment for them, else the drawn ones
  town = townById(townId);
  // the Creator Kerala decisions are kept on the phone: when we have them, fetch fresh ones in the background instead of
  // waiting up to 4 seconds on every load (that wait made every trip between towns slow)
  const decsP = DECS.length ? (loadDecisions().catch(() => { }), Promise.resolve()) : loadDecisions();
  $('home').classList.add('hidden'); $('loading').classList.remove('hidden'); $('loadMsg').textContent = params.get('from') ? '🛣️ ' + town.ml + '…' : town.ml + ' ഒരുക്കുന്നു…';
  // on a trip, the loading screen shows the road from where you were to where you're going
  { const from = params.get('from'), nn = params.get('nn'), veh = params.get('veh'); const A = from && placeById(from);
    if (A || nn) { const icon = nn ? '✨' : ({ auto: '🛺', car: '🚗', bike: '🏍️', jeep: '🚙', bus: '🚌' })[veh] || '🚌';
      $('loadMsg').innerHTML = `<div class="trip"><span>${esc(A ? A.ml : '')}</span><div class="road"><i>${icon}</i></div><span>${esc(nn ? nn + ' • ' + town.ml : town.ml)}</span></div>`; } }
  const setBar = p => $('loadBar').style.width = p + '%';
  initAudio();
  try { await Promise.race([Promise.all([document.fonts.load('700 40px "Anek Malayalam"'), document.fonts.load('600 40px "Anek Malayalam"'), document.fonts.load('800 40px "Anek Malayalam"')]), new Promise(r => setTimeout(r, 4000))]); } catch { }
  if (profile.photo && profile.look.face) await new Promise(r => { withFace(profile.photo, r); setTimeout(r, 1500); });
  await decsP; applyLocalData(town);
  setBar(20); await new Promise(r => setTimeout(r, 30));

  renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: GFX !== 'low', // smooth edges on phones too: on an iPhone's GPU this costs almost nothing
    powerPreference: 'high-performance', stencil: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, GFX === 'low' ? 1 : GFX === 'med' ? 1.5 : 2)); renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; // keeps the painted colours clean and bright
  renderer.shadowMap.enabled = GFX !== 'low'; renderer.shadowMap.type = THREE.PCFSoftShadowMap; setGfx(GFX, renderer);
  scene = new THREE.Scene(); scene.fog = new THREE.Fog('#f7e7c6', 90, 560);
  camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.3, 2200); setCharEye(camera.position);
  hemi = new THREE.HemisphereLight('#dff1ff', '#6e6a44', 1.1); // warm bounce light off laterite and grass scene.add(hemi);
  fill = new THREE.DirectionalLight('#fff6ea', 0.4); scene.add(fill); scene.add(fill.target); // a soft light from where you look, so faces and clothes facing the camera are never in shadow
  sun = new THREE.DirectionalLight('#fff2d6', 2.2); sun.castShadow = GFX !== 'low';
  { const hq = GFX === 'high', e = hq ? 75 : 48; sun.shadow.mapSize.set(hq ? 2048 : 1024, hq ? 2048 : 1024); Object.assign(sun.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: 1, far: 400 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04; }
  ENV = makeEnv(renderer);
  scene.add(sun); scene.add(sun.target);
  setBar(35); await new Promise(r => setTimeout(r, 30));
  town.ways = neighWays(); // the roads out of town that lead on to the next towns
  W = await buildWorld(scene, town, QUALITY);
  for (const s of W.shops) {
    const a = ADDED.find(x => x.id === s.id); if (a?.cat) s.cat = a.cat;
    const l = LISTINGS[s.id]; if (l) { if (l.ml) s.ml = l.ml; if (l.en) s.en = l.en; if (l.photo) s.photo = l.photo; }
  }
  for (const d of approvedShops(town.id)) {
    const s = W.shops.find(q => q.id === (d.shop.id || ownShopId(d))); if (!s) continue;
    if (!d.shop.id && d.shop.type) s.cat = d.shop.type; if (d.shop.photo) s.photo = d.shop.photo; s.verified = true;
  }
  W.shops.forEach((s, i) => s.idx = i);
  setBar(80);

  // parked vehicles
  const S = town.scale;
  town.vehicles.forEach(([t, x, z, yaw], i) => {
    const colors = { auto: ['#f6c90e', '#111111', '#2a9d8f'], car: ['#d62828', '#ffffff', '#1d3557', '#6c757d'], bike: ['#1d3557', '#d00000', '#111111'], jeep: ['#386641', '#6b705c'], bus: ['#0077b6'] }[t];
    const c = colors[i % colors.length]; const mesh = makeVehicle(t, c);
    const v = { id: 'v' + i, type: t, color: c, mesh, x: x * S, z: z * S, yaw, home: [x * S, z * S, yaw], speed: 0, driver: null, ts: 0 };
    placeVeh(v); scene.add(mesh); vehicles.push(v);
  });
  // a private bus parked by the bus stand that anyone can drive
  const bsP = W.places.find(p => p.id === 'busstand');
  if (bsP) { const rp = roadPlace(bsP.x + 30, bsP.z + 20, 0.8); if (rp) { const mesh = makeVehicle('bus', '#0077b6'); const v = { id: 'vbus', type: 'bus', color: '#0077b6', mesh, x: rp.x, z: rp.z, yaw: rp.yaw, speed: 0, driver: null }; placeVeh(v); scene.add(mesh); vehicles.push(v); } }
  makeTraffic();
  loadFlex();
  rebuildMyChar();
  // start on the footpath in front of the bus stand, facing it
  const bs = W.places.find(p => p.kind === 'bus');
  if (bs) { const q = W.roadDist(bs.x, bs.z); const dx = bs.x - q.cx, dz = bs.z - q.cz, L = Math.hypot(dx, dz) || 1; me.pos.set(q.cx + dx / L * (q.road.hw + 2.5), 0, q.cz + dz / L * (q.road.hw + 2.5)); me.yaw = Math.atan2(dx, dz); }
  else { me.pos.set(W.spawn[0], 0, W.spawn[1]); me.yaw = W.spawn[2]; }
  collide(me.pos, 0.4); cam.yaw = me.yaw + Math.PI + 0.5;
  clock = new THREE.Clock();
  setupInput(); setupHud(); setupDrive(); setupOffers(); setupSky();
  setBar(100);
  $('loading').classList.add('hidden'); $('hud').classList.remove('hidden');
  const bonus = Wallet.daily(); if (bonus) toast(`ഇന്നത്തെ സമ്മാനം: +${bonus} കോയിൻ 🎁`);
  toast(town.id === 'mannarkkad' ? 'മണ്ണാർക്കാട്ടേക്ക് സ്വാഗതം!' : 'സ്വാഗതം • ' + town.ml);
  connectNet();
  Net.fetchRatings(town.id).then(r => ratings = r);
  loadHiddenPhotos(); setInterval(loadHiddenPhotos, 5 * 60e3); photoNudge();
  if (town.id === 'mannarkkad') { const vb = () => Net.fetchVotes().then(v => W.sevensBoard?.(v.count)).catch(() => { }); setTimeout(vb, 4000); setInterval(vb, 3 * 60e3); }
  const fit = () => { renderer.setSize(innerWidth, innerHeight); POST?.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  makeComposer(renderer, scene, camera).then(p => { POST = p; });
  addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 300));
  window.__nv = { town: () => town, voiceT: { voices, voiceNearby, nearCount, setNet: n => { net = n; } }, ctl: { spotDV: () => town.spot, skyPick, startAuto, stopAuto, landAt, edgeTown, neigh: () => NEIGH, edge: () => edgeR, input, drive, steerInput, setSteerStyle }, slapT: { pid: () => ACC.pid, onRemoteSlap, doSlap, slapTarget, addRemote, myState, updateSlap }, useATM, playArena, inGround, updatePrompt, me, W, vehicles, npcs, remotes, cam, sky, enterShop, leaveShop, buy, openSky: () => enterSky(), zoomCam: k => zoomCam(k), skyPeople, skyPickPerson, skyGo, setWaypoint, startJob, joinEvent, eatBite, drive, lp: (x, y) => longPressAt(x, y), offers: () => liveOffers, shopPanel, myShopHere, ownerPanel, input, decs: () => DECS, owned: () => myOwned(), netOffers: () => loadNetOffers() };
  renderer.setAnimationLoop(frame);
  setInterval(tickSlow, 1000);
  for (const x of [...W.shops, ...W.places]) learn(x.ml, x.en);
  Work = initWork({ THREE, scene, W, me, Wallet, toast, sfx, $, openPanel, closePanel, myXZ, setWaypoint, clearWaypoint, spawnOwnVehicle, exitVehicle, catOf, mission, addPoints, updateCoins, fmtD,
    makeCharacter, npcLook, normLook, animateCharacter, labelSprite, hasHelmet: () => !!profile.look?.hel, giveHelmet: () => { profile.look.hel = 1; saveProfileLocal(); gearKey = ''; applyGear(); }, isFemale: () => profile.look?.sx === 1, raining: () => raining,
    saveScore: () => saveScoreSoon(), fetchBoard: () => Net.fetchLeaderboard(), homeName, homeId: () => profile.home, townId: () => town.id });
  People = initPeople({ DISTRICTS, Net, ACC, profile, saveProfile: saveProfileLocal, town, $, toast, sfx, openPanel, closePanel, remotes, me, myXZ, mySec: () => mySec, placeById, avatarOf, decodeLook, photoOk, reportPhoto,
    lookKey: () => lookKey(effLook()), lvl: () => Work?.lvl() || 1, homeName, enterSky, exitSky, skyGo, skyOn: () => sky.on, fade, landAt, params, tr, gameUrl: GAME_URL,
    activity: () => { if (document.body.classList.contains('inArena')) return 'game'; if (me.race) return 'race'; if (sky.on) return 'map'; const j = Work?.job(); if (j) return 'j:' + j.kind; if (me.room) return 'shop'; if (me.bus) return 'busride'; if (me.veh) return me.veh.type; return 'walk'; } });
  window.__nv.people = People;
  Rides = initRides({ scene, W, me, toast, audio: () => AC,
    seatMe(mesh, seat) { me.rideSeat = { mesh, seat }; rebuildMyChar(); },
    unseatMe(x, z, yaw) { me.rideSeat = null; me.pos.set(x, 0, z); collide(me.pos, 0.4); me.yaw = yaw; rebuildMyChar(); me.char.position.copy(me.pos); cam.yaw = yaw + Math.PI; },
    sitPose: ch => animateCharacter(ch, 0, 0, true) });
  Rides.place(town); window.__nv.rides = Rides;
  try { Veedu = initVeedu({ scene, W, town, Net, acc: ACC, adminPk: ADMIN_PK, esc, toast, openPanel, closePanel, sfx, gameUrl: GAME_URL, profile: () => profile, homeTown: () => homeId(), townMl: id => homeName(id) || id,
    me: () => me.pos, landAt: (x, z, n) => landAt(x, z, n), goTown: (id, extra) => fade('🏠 …', 700, () => { location.href = location.pathname + '?town=' + id + '&go=1' + (extra || ''); }),
    onPanelClose: f => { panelCloseCb = f; }, confetti, orbit: (x, z, ms) => { orbitUntil = performance.now() + ms; const dx = x - me.pos.x, dz = z - me.pos.z; if (Math.hypot(dx, dz) > 0.5) me.yaw = Math.atan2(dx, dz); },
    snapAt: (px, py, pz, tx, ty, tz) => { const P = camera.position.clone(), Q = camera.quaternion.clone(); camera.position.set(px, py, pz); camera.lookAt(tx, ty, tz); renderer.render(scene, camera); let u = null; try { u = renderer.domElement.toDataURL('image/jpeg', 0.9); } catch { } camera.position.copy(P); camera.quaternion.copy(Q); return u; },
    onChange: () => { $('bVeedu')?.classList.toggle('has', !!Veedu?.mine()); } }); window.__nv.veedu = Veedu; $('bVeedu')?.classList.toggle('has', !!Veedu.mine()); const vq = new URLSearchParams(location.search).get('veedu'); if (vq) { let tries = 0; const go = () => { if (/^[0-9a-f]{16}$/.test(vq) && Veedu.goTo(vq)) return; if (++tries < 12 && /^[0-9a-f]{16}$/.test(vq)) { setTimeout(go, 1500); return; } if (!Veedu.mine()) Veedu.panel(); }; setTimeout(go, 1800); } } catch (e) { console.warn('veedu', e); }
  for (const [id, k] of [['bUp', 'up'], ['bDown', 'down']]) { const b = $(id); if (!b) continue; const on = v => e => { e.preventDefault(); input[k] = v; b.classList.toggle('on', v); }; b.onpointerdown = on(true); b.onpointerup = b.onpointercancel = b.onpointerleave = on(false); }
  Street = initStreet({ THREE, scene, W, makeCharacter, normLook, npcLook, animateCharacter, setGear, low: GFX === 'low', night: () => W.uNight.value > 0.55, rain: () => raining, at: () => myXZ(), share: () => dayPlan(raining).small, sfx }); window.__nv.street = Street;
  try { Life = initTownLife({ THREE, scene, W, town, camera, makeCharacter, normLook, animateCharacter, holdFood, addOutline, setGear, makeVehicle, npcs, night: () => W.uNight.value > 0.55, rain: () => raining, at: () => myXZ(), busy: () => busyOverlay() || !$('panel').classList.contains('hidden') }); window.__nv.life = Life; } catch (e) { console.warn('town life', e); }
  window.__nv.work = Work; window.__nv.photo = { panel: photoPanel, report: reportPhoto, ok: photoOk, setHidden: h => { HIDDENP = h; }, load: loadHiddenPhotos, pub: () => pubProfile(profile) }; window.__nv.hw = { tick: highwayTick, going: () => hwGoing }; window.__nv.view = { scene, camera, render: () => renderer.render(scene, camera) };
  setupNeighbours(); handleArrive();
  claimReferral(); setTimeout(() => checkRefs(false), 6000); setInterval(() => checkRefs(false), 300000);
  if (town.spotOf) setTimeout(spotCard, 1400); handleEventLink(); handlePlayLink(); if (params.get('sevens')) { const g = W.sport?.ground; if (g && town.id === 'mannarkkad') { const fw = [Math.sin(g.rot), Math.cos(g.rot)]; me.pos.set(g.x + fw[0] * (g.d / 2 + 6), 0, g.z + fw[1] * (g.d / 2 + 6)); collide(me.pos, 0.4); cam.yaw = Math.atan2(me.pos.x - g.x, me.pos.z - g.z); } setTimeout(() => openSevensPanel(params.get('sevens') === 'vote' ? 'vote' : ''), 1600); }
}

// ---------- my character ----------
function effLook() { const L = { ...profile.look }; if (me.veh?.type === 'bike' && BOTTOMS[L.bot].mundu) L.md = 1; return L; }
function rebuildMyChar() {
  const held = me.char?.userData.held?.userData.model;
  if (me.char) me.char.parent?.remove(me.char);
  me.char = charFor(effLook(), profile.photo);
  (me.veh ? me.veh.mesh : me.rideSeat ? me.rideSeat.mesh : scene).add(me.char);
  if (me.veh) seat(me.char, me.veh.type); else if (me.rideSeat) { const s = me.rideSeat.seat; me.char.position.set(s[0], s[1], s[2]); me.char.rotation.set(0, 0, 0); }
  if (held) holdFood(me.char, held);
  if (me.veh && cam.first) showHead(me.char, false);
  applyGear();
}
let gearKey = '';
function applyGear() {
  if (!me.char) return; const L = profile.look;
  const g = { helmet: !!(me.veh?.type === 'bike' && L.hel), umbrella: !!(!me.veh && !me.room && !me.bus && L.um && raining > 0.3 && !me.char.userData.held) };
  const k = +g.helmet + 2 * g.umbrella; if (k === gearKey && me.char.userData.gearSet) return; gearKey = k; me.char.userData.gearSet = 1; setGear(me.char, g);
}
const gearBits = () => (me.veh?.type === 'bike' && profile.look.hel ? 1 : 0) | (me.char?.userData.umb ? 2 : 0);
function seat(ch, type) {
  const s = VEHICLES[type].seat; ch.position.set(s[0], s[1] - 0.95, s[2]); ch.rotation.set(0, 0, 0);
  const u = ch.userData; u.grip = STEER[type]?.grip; u.straddle = type === 'bike'; u.steer = 0; animateCharacter(ch, 0, 0, true);
}
function npcLook(i) {
  const w = i % 5 === 4;
  return normLook(w ? { sx: 1, age: 1 + (i % 2), sk: i % 5, top: [10, 11, 12, 18, 16][i % 5], bot: [8, 9, 10][i % 3], hair: i % 3, ft: 1 }
    : { sx: 0, age: 1 + (i % 3), sk: (i * 3) % 5, top: [0, 1, 4, 5, 6, 2, 9][i % 7], bot: [0, 2, 4, 5, 3][i % 5], hair: i % 3, mu: i % 3 !== 2 ? 1 : 0, beard: i % 4 === 1 ? 1 : 0, ft: 1 + (i % 2), gl: i % 6 === 0 ? 1 : 0 });
}

// ---------- traffic: buses and autos that everyone sees in the same place ----------
function makeTraffic() {
  const nh = W.paths.find(p => p.main); if (!nh) return;
  const liveries = [[['#0077b6', '#ffffff'], 'പാലക്കാട്'], [['#b3001b', '#ffe27a'], 'KSRTC'], [['#f72585', '#ffffff'], 'പെരിന്തൽമണ്ണ'], [['#2a9d8f', '#ffffff'], 'കോഴിക്കോട്'], [['#ff8800', '#ffffff'], 'അട്ടപ്പാടി'], [['#b3001b', '#ffe27a'], 'KSRTC']];
  if (town.busRoutes) { let k = 0; for (const lv of liveries) if (lv[1] !== 'KSRTC') lv[1] = town.busRoutes[k++ % town.busRoutes.length]; }
  liveries.forEach(([l, r], i) => { const m = makeBus(l, r); const d = makeCharacter(npcLook(i * 7 + 1)); d.position.set(-0.75, 1.25 - 0.95, 4.35); d.userData.grip = 'wheel'; animateCharacter(d, 0, 0, true); m.add(d); scene.add(m); npcs.push({ kind: 'bus', mesh: m, path: nh, speed: 9 + (i % 3), off: i / liveries.length, name: r, r: 2.6, pos: new THREE.Vector3(), dir: new THREE.Vector3(), stop: i % 2 }); });
  const side = W.paths.filter(p => !p.main && !p.lane);
  for (let i = 0; i < 12; i++) {
    const p = i < 4 || !side.length ? nh : side[i % side.length]; const type = i % 4 === 3 ? 'bike' : i % 6 === 5 ? 'car' : 'auto';
    const m = makeVehicle(type, { auto: ['#f6c90e', '#111111', '#2a9d8f'], bike: ['#1d3557', '#d00000', '#111111'], car: ['#ffffff', '#6c757d', '#d62828'] }[type][i % 3]);
    const L = npcLook(i); if (type === 'auto') { L.sx = 0; } const ch = makeCharacter(normLook(L)); seat(ch, type); m.add(ch);
    scene.add(m); npcs.push({ kind: type, mesh: m, path: p, speed: 7 + (i % 4) * 1.5, off: (i * 0.137) % 1, r: 1.4, pos: new THREE.Vector3(), dir: new THREE.Vector3() });
  }
  // more of what really runs here (world bible): high-range jeeps, pickups with banana and rubber loads, school vans
  const mes = W.places.find(p => p.id === 'mes' || p.kind === 'school');
  const nearMes = mes ? side.filter(p => p.segs.some(g => Math.hypot(g.ax - mes.x, g.az - mes.z) < 260)) : [];
  for (let i = 0; i < 7; i++) {
    const kind = i < 3 ? 'jeep' : i < 5 ? 'pickup' : 'van';
    const m = kind === 'jeep' ? makeVehicle('jeep', ['#4b5e2a', '#e9e3d0', '#7a1f1f'][i]) : kind === 'pickup' ? makePickup(THREE, ['#e9edf0', '#2a4d7a'][i - 3]) : makeSchoolVan(THREE, i === 5 ? 'സ്കൂൾ ബസ്' : 'ഇംഗ്ലീഷ് മീഡിയം സ്കൂൾ');
    const ch = makeCharacter(npcLook(i * 5 + 3)); if (kind === 'jeep') seat(ch, 'jeep'); else { ch.position.set(-0.45, 1.0 - 0.95, kind === 'van' ? 1.7 : 1.2); ch.userData.grip = 'wheel'; animateCharacter(ch, 0, 0, true); } m.add(ch);
    const p = kind === 'van' && nearMes.length ? nearMes[i % nearMes.length] : kind === 'jeep' ? nh : (side.length ? side[(i * 3) % side.length] : nh);
    scene.add(m); npcs.push({ kind, mesh: m, path: p, speed: kind === 'van' ? 5.5 : 8 + i % 2, off: (i * 0.211 + 0.07) % 1, r: kind === 'jeep' ? 1.6 : 1.7, pos: new THREE.Vector3(), dir: new THREE.Vector3() });
  }
  // buses wait in the stand bay for 40 to 90 seconds each way, with the conductor calling, then honk and pull out
  const bsP = W.places.find(p => p.id === 'busstand');
  if (bsP) { let best = 1e9, bs_ = 0, acc = 0; for (const g of nh.segs) { const t = clamp((bsP.x - g.ax) * g.dx + (bsP.z - g.az) * g.dz, 0, g.L); const d = Math.hypot(g.ax + g.dx * t - bsP.x, g.az + g.dz * t - bsP.z); if (d < best) { best = d; bs_ = acc + t; } acc += g.L; }
    if (best < 90) npcs.forEach((n, i) => { if (n.kind === 'bus') { n.sStand = bs_ + ((i % 3) - 1) * 13; n.dwell = 40 + hash1(i * 7.3 + 1) * 50; } }); }
  npcs.forEach((n, i) => { n.idx = i; n.ks = n.kind === 'bus' ? (n.name === 'KSRTC' ? 'ksrtc' : 'bus') : n.kind === 'auto' || n.kind === 'bike' || n.kind === 'car' ? 'small' : n.kind; });
}
// where a bus is on its out-and-back run, with a wait in the stand bay each way
function busRun(n, tt) {
  const L = n.path.L, v = n.speed, D = n.dwell, u0 = clamp(n.sStand, 1, L - 1), u1 = 2 * L - u0, P = 2 * L / v + 2 * D;
  let tau = ((tt + n.off * P) % P + P) % P; const t0 = u0 / v;
  if (tau < t0) return [tau * v, -1]; tau -= t0; if (tau < D) return [u0, tau]; tau -= D;
  const t1 = (u1 - u0) / v; if (tau < t1) return [u0 + tau * v, -1]; tau -= t1; if (tau < D) return [u1, tau]; tau -= D; return [u1 + tau * v, -1];
}
function pathPoint(path, s, out, dir) {
  for (const g of path.segs) { if (s <= g.L) { out.set(g.ax + g.dx * s, 0, g.az + g.dz * s); dir.set(g.dx, 0, g.dz); return; } s -= g.L; }
  const g = path.segs[path.segs.length - 1]; out.set(g.bx, 0, g.bz); dir.set(g.dx, 0, g.dz);
}
let trafficPlan = {}, trafficT = 0; let chunkT = 0;
function updateTraffic(dt = 0.016) {
  const T = Date.now() / 1000; const mp = me.veh ? me.veh : me.pos; const mx = mp.x, mz = mp.z;
  trafficT -= dt; if (trafficT <= 0) { trafficT = 2; trafficPlan = dayPlan(raining); }
  for (const n of npcs) {
    // how much of each kind is out right now follows the real clock (school rush, slow noon, busy evening, quiet night)
    const out = n === me.bus || hash1(n.idx * 13.7 + 3) < (trafficPlan[n.ks] ?? 1);
    if (!out) { if (!n.gone) { n.gone = true; n.mesh.visible = false; n.pos.set(1e6, 0, 1e6); n.wait = null; } continue; }
    if (n.gone) { n.gone = false; n.mesh.visible = true; }
    // traffic waits when you're in front of it, and stops for a while after a crash
    if (n.hold > 0) n.hold -= dt;
    let wait = n.hold > 0;
    if (!wait && n.dir.lengthSq() > 0) { const dx = mx - n.pos.x, dz = mz - n.pos.z; const al = dx * n.dir.x + dz * n.dir.z; if (al > 0 && al < (n.kind === 'bus' ? 11 : 6.5) && Math.abs(dx * n.dir.z - dz * n.dir.x) < 2.2) wait = true; }
    if (wait) n.lag = (n.lag || 0) + dt;
    // honking, the Kerala way: when you block them, and now and then when passing close by
    n.hk = (n.hk || 0) - dt; const pd = Math.hypot(n.pos.x - mx, n.pos.z - mz);
    if (n.hk <= 0 && pd < 70 && !me.room) {
      const blocked = wait && n.hold <= 0, chance = blocked ? 0.9 : (n.kind === 'auto' || n.kind === 'bus' ? 0.05 : 0.02) * dt * 60;
      if (Math.random() < chance) { sfx.horn(n.kind === 'bus' ? 'bus' : n.kind, Math.max(0, 1 - pd / 70) * 0.55); n.hk = blocked ? 2.5 + Math.random() * 2 : 6 + Math.random() * 10; } else if (!blocked) n.hk = 1;
    }
    const L = n.path.L; let s, back = false, bay = 0;
    if (n.sStand != null) { const [u, w] = busRun(n, T - (n.lag || 0)); s = u; if (w >= 0) { n.wait = { w, D: n.dwell }; bay = Math.min(1, w / 3, (n.dwell - w) / 3); if (n.dwell - w < 1.6 && !n.honked) { n.honked = true; const pd0 = Math.hypot(n.pos.x - mx, n.pos.z - mz); if (pd0 < 80) sfx.horn('bus', Math.max(0, 1 - pd0 / 80) * 0.6); } } else { n.wait = null; n.honked = false; } }
    else s = ((T - (n.lag || 0)) * n.speed + n.off * 2 * L) % (2 * L);
    if (s > L) { s = 2 * L - s; back = true; }
    pathPoint(n.path, s, n.pos, n.dir); if (back) n.dir.negate();
    const lane = n.path.hw * (n.kind === 'bus' ? 0.5 + bay * 0.55 : 0.55);
    n.pos.x += n.dir.z * lane; n.pos.z += -n.dir.x * lane; // keep left, as in India
    n.mesh.position.copy(n.pos); n.mesh.rotation.y = Math.atan2(n.dir.x, n.dir.z);
    if (n.knock) { const kn = n.knock; kn.t = Math.max(0, kn.t - dt * 0.6); const e = kn.t; n.mesh.position.x += kn.x * e; n.mesh.position.z += kn.z * e; n.mesh.rotation.y += kn.r * e; n.pos.x += kn.x * e; n.pos.z += kn.z * e; if (!e) n.knock = null; }
    if (n.mesh.userData.wheels) n.mesh.userData.wheels.forEach(w => w.rotation.x = T * n.speed * 2);
  }
}


// ---------- vehicles ----------
function placeVeh(v) { v.mesh.position.set(v.x, 0, v.z); v.mesh.rotation.y = v.yaw; }
// distance to the driver's door, so a long bus is entered at the front
function doorDist(v) { const s = VEHICLES[v.type].seat; const fx = v.x + Math.sin(v.yaw) * s[2], fz = v.z + Math.cos(v.yaw) * s[2]; return Math.hypot(fx - me.pos.x, fz - me.pos.z); }
function nearestVehicle(r = 3.6) {
  let best = null, bd = r;
  for (const v of vehicles) { if (v.driver && v.driver !== ACC.pid) continue; const d = doorDist(v); if (d < bd) { bd = d; best = v; } }
  return best;
}
function applySteer(mesh, type, s) {
  const u = mesh.userData; (u.front || []).forEach(w => { w.rotation.order = 'YXZ'; w.rotation.y = -s * 0.5; });
  const st = u.steer, S = STEER[type]; if (st && S) { if (u.steerAxis === 'y') st.rotation.y = -s * S.max; else st.rotation.z = s * S.max; }
}
function enterVehicle(v) {
  if (me.bus || me.room || Rides?.active()) return; if (me.char.userData.held) { toast('കയ്യിലുള്ളത് കഴിച്ച് തീർത്തു 😋'); finishFood(); }
  me.veh = v; v.driver = ACC.pid; v.speed = 0; me.char.parent?.remove(me.char); rebuildMyChar();
  drive.type = v.type; drive.grip = STEER[v.type].grip; drive.max = STEER[v.type].max; drive.ang = 0;
  outState = ''; v.pull = false; updateOutBtn(v);
  document.body.classList.add('driving'); $('bVeh').classList.add('on'); $('speed').classList.remove('hidden'); sfx.door(); engineOn(v.type);
  if (cam.first) setFirst(true);
  if (v.type === 'bus') toast('ബസ് ഓടിക്കുന്നു 🚌 വലിയ വണ്ടിയാണ്, പതുക്കെ തിരിക്കൂ');
}
function exitVehicle() {
  const v = me.veh; if (!v) return; const spec = VEHICLES[v.type];
  if (cam.first) setFirst(false, true);
  me.veh = null; v.mesh.remove(me.char); applySteer(v.mesh, v.type, 0);
  const s = spec.seat; const fx = v.x + Math.sin(v.yaw) * s[2], fz = v.z + Math.cos(v.yaw) * s[2];
  const side = new THREE.Vector3(-Math.cos(v.yaw), 0, Math.sin(v.yaw)).multiplyScalar(spec.r + 0.6 + (v.type === 'bus' ? 0.4 : 0));
  me.pos.set(fx + side.x, 0, fz + side.z); collide(me.pos, 0.4); me.yaw = v.yaw; v.driver = null; v.speed = 0; v.dir = 1; $('pGear')?.classList.remove('rev');
  me.parked = { id: v.id, x: +v.x.toFixed(2), z: +v.z.toFixed(2), yaw: +v.yaw.toFixed(3), t: v.type, c: v.color, ts: Date.now() };
  rebuildMyChar(); me.char.position.copy(me.pos);
  document.body.classList.remove('driving'); $('bVeh').classList.remove('on'); $('speed').classList.add('hidden'); sfx.door(); engineOff();
  if (me.race) endRace(false);
  if (me.job?.pax && me.job.stage === 'ride') { toast('യാത്രക്കാരൻ ഇറങ്ങിപ്പോയി'); endJob(); }
}
function spawnOwnVehicle(type) {
  if (Rides?.active()) { toast('ആദ്യം ഇറങ്ങൂ'); return null; }
  if (me.room) { const R = dropRoom(); me.pos.set(R.out.x, 0, R.out.z); }
  if (me.bus) leaveBus();
  const id = 'own-' + ACC.pid; let v = vehicles.find(x => x.id === id);
  const color = profile.vc || ['#e63946', '#1d3557', '#ffb703', '#2a9d8f', '#ffffff'][Math.floor(Math.random() * 5)];
  if (v && v.type !== type) { scene.remove(v.mesh); vehicles.splice(vehicles.indexOf(v), 1); v = null; }
  if (me.veh) exitVehicle();
  if (!v) { v = { id, type, color, mesh: makeVehicle(type, color), x: 0, z: 0, yaw: 0, speed: 0, driver: null, own: true }; scene.add(v.mesh); vehicles.push(v); }
  const rp = roadPlace(me.pos.x, me.pos.z, me.yaw);
  if (rp) { v.x = rp.x; v.z = rp.z; v.yaw = rp.yaw; }
  else { v.x = me.pos.x + Math.sin(me.yaw) * 3; v.z = me.pos.z + Math.cos(me.yaw) * 3; v.yaw = me.yaw; }
  placeVeh(v); enterVehicle(v); return v;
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
  let treeHit = false; // the yard palms and trees near you are solid too
  if (W.nearTrees) for (const t of W.nearTrees) { const dx = p.x - t[0], dz = p.z - t[1], rr = t[2] + r, d2 = dx * dx + dz * dz; if (d2 < rr * rr && d2 > 1e-6) { const d = Math.sqrt(d2); p.x = t[0] + dx / d * rr; p.z = t[1] + dz / d * rr; treeHit = true; } }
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
  return hit || treeHit;
}
const blockedByWater = (x, z) => W.inRiver(x, z) && W.roadDist(x, z).d > 0.5;

// ================= INPUT =================
function setupInput() {
  $('bExitRoom').onclick = () => { if (!$('panel').classList.contains('hidden')) closePanel(); leaveShop(); };
  // the phone's back gesture (and Escape) closes whatever is open on top, one layer at a time, instead of leaving the game
  try { history.pushState({ nv: 1 }, ''); } catch { }
  addEventListener('popstate', () => { if (backLayer()) { try { history.pushState({ nv: 1 }, ''); } catch { } } });
  $("bMode").onclick = nextDriveMode; setDriveMode(driveMode);
  addEventListener('keydown', e => {
    if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') { if (document.activeElement === $('chatInput')) { if (e.key === 'Enter') sendChat(); if (e.key === 'Escape') closeChat(); } return; }
    if (e.key === 'Escape' || (e.key === 'Backspace' && me.room)) { e.preventDefault(); backLayer(); return; }
    if (!$('panel').classList.contains('hidden')) return;
    if (sky.on) { if (e.code === 'KeyM') exitSky(); return; }
    if (busyOverlay()) return;
    input.keys.add(e.code);
    if (e.code === 'KeyE') vehButton();
    if (e.code === 'KeyH') horn();
    if (e.code === 'KeyV' && !e.repeat) micDown();
    if (e.code === 'KeyT') { e.preventDefault(); openChat(); }
    if (e.code === 'KeyG' && me.veh) toggleGear();
    if (e.code === 'KeyR') racePanel();
    if (e.code === 'KeyM') openTownMap();
    if (e.code === 'KeyC' && me.veh) setFirst(!cam.first);
    if (e.code === 'KeyQ' && me.char?.userData.held) eatBite();
    if (e.code === 'KeyX') doSlap();
    if (e.code === 'KeyF' || e.code === 'Enter') $('promptBtn').click();
  });
  addEventListener('keyup', e => { input.keys.delete(e.code); if (e.code === 'KeyV') micUp(); });
  // joystick (walking)
  // floating joystick, as in the big mobile games: put your left thumb down anywhere in the lower-left and the stick appears under it.
  // A small dead zone stops drifting; speed follows how far you push; pushing past the ring runs
  const joy = $('joy'), knob = $('joyKnob'), zone = $('joyZone'); let jid = null, jc = [0, 0];
  const joyHome = () => { joy.style.left = joy.style.top = joy.style.bottom = ''; };
  const start = e => { if (jid !== null) return; jid = e.pointerId; try { e.currentTarget.setPointerCapture(jid); } catch { } resumeAudio();
    if (e.currentTarget === zone) { const r = joy.getBoundingClientRect(), hw = r.width / 2; const x = clamp(e.clientX, hw + 6, innerWidth * 0.5), y = clamp(e.clientY, hw + 60, innerHeight - hw - 6); joy.style.left = (x - hw) + 'px'; joy.style.top = (y - hw) + 'px'; joy.style.bottom = 'auto'; jc = [x, y]; }
    else { const r = joy.getBoundingClientRect(); jc = [r.left + r.width / 2, r.top + r.height / 2]; }
    joy.classList.add('on'); stopAuto(); move(e); };
  const move = e => { if (e.pointerId !== jid) return; let dx = e.clientX - jc[0], dy = e.clientY - jc[1]; const L = Math.hypot(dx, dy), m = 56; input.joyFull = L > m * 1.3; if (L > m) { dx *= m / L; dy *= m / L; } knob.style.transform = `translate(${dx}px,${dy}px)`; knob.classList.toggle('run', input.joyFull);
    const l = Math.min(1, L / m), dz = 0.14, k = l < dz ? 0 : Math.pow((l - dz) / (1 - dz), 1.25) / (l || 1); input.x = dx / m * k; input.y = -dy / m * k; };
  const up = e => { if (e.pointerId !== jid) return; jid = null; knob.style.transform = ''; knob.classList.remove('run'); joy.classList.remove('on'); joyHome(); input.joyFull = false; input.x = input.y = 0; };
  for (const el of [zone, joy]) { el.addEventListener('pointerdown', start); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); }
  // camera drag / pinch / wheel on the canvas; in the sky view the same touches pan and zoom the map
  const cv = $('c'); const pts = new Map(); let downAt = null, moved = 0;
  let lpT = 0; const lpClear = () => { clearTimeout(lpT); lpT = 0; };
  cv.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture(e.pointerId); resumeAudio(); downAt = [e.clientX, e.clientY, performance.now()]; moved = 0;
    lpClear(); if (pts.size === 1 && !sky.on) { const at = [e.clientX, e.clientY]; lpT = setTimeout(() => { lpT = 0; if (moved < 12 && pts.size === 1) longPressAt(at[0], at[1]); }, 650); } });
  cv.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()]; const d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); pts.set(e.pointerId, [e.clientX, e.clientY]); const [c, d] = [...pts.values()]; const d1 = Math.hypot(c[0] - d[0], c[1] - d[1]); moved += 99;
      if (sky.on) skyZoom(d0 / d1); else zoomCam(d0 / d1);
      return;
    }
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; moved += Math.abs(dx) + Math.abs(dy);
    if (sky.on) skyPan(dx, dy);
    else { const ks = 2.6 / Math.max(320, Math.min(innerWidth, innerHeight)); cam.yaw -= dx * ks; cam.pitch = clamp(cam.pitch + dy * ks * 0.7, me.room ? 0.05 : 0.08, 1.25); cam.lastDrag = performance.now(); }
    pts.set(e.pointerId, [e.clientX, e.clientY]);
  });
  const cup = e => { lpClear(); pts.delete(e.pointerId); if (sky.on && downAt && moved < 12 && performance.now() - downAt[2] < 600 && !pts.size) skyTap(e.clientX, e.clientY); downAt = null; };
  cv.addEventListener('pointerup', cup); cv.addEventListener('pointercancel', e => { lpClear(); pts.delete(e.pointerId); downAt = null; });
  cv.addEventListener('wheel', e => { const k = 1 + e.deltaY * 0.001; if (sky.on) skyZoom(k); else zoomCam(k); }, { passive: true });
  $('minimap').addEventListener('click', () => openTownMap());
  // buttons
  // a pedal or arrow stays pressed while your thumb is on it, even if it slides a little; it can never get stuck down
  const holds = [];
  const hold = (el, down, upf) => { let on = false; el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { } on = true; down(); if (navigator.vibrate) navigator.vibrate(8); }); const u = () => { if (!on) return; on = false; upf(); }; for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(ev, u); el.addEventListener('contextmenu', e => e.preventDefault()); holds.push(u); };
  const releaseAll = () => { holds.forEach(u => u()); input.keys.clear(); };
  addEventListener('blur', releaseAll); document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });
  // iPhone: two thumbs on the screen (steering and accelerator) must never zoom the page
  for (const ev of ['gesturestart', 'gesturechange']) document.addEventListener(ev, e => e.preventDefault(), { passive: false });
  $('bVeh').onclick = vehButton; $('bHorn').onclick = horn;
  hold($('bMic'), micDown, micUp);
  { // run button: tap = run stays on (tap again to walk), hold = run while held
    const b = $('bRun'); let t0 = 0, was = false;
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); t0 = performance.now(); was = !!input.runLock; input.run = true; b.classList.add('on'); });
    const u = () => { if (!input.run) return; input.run = false; if (performance.now() - t0 < 320) { input.runLock = !was; toast(input.runLock ? '🏃 ഓട്ടം ഓൺ' : '🚶 നടത്തം'); } else input.runLock = false; b.classList.toggle('on', !!input.runLock); };
    b.addEventListener('pointerup', u); b.addEventListener('pointercancel', u);
  }
  hold($('pGas'), () => { input.gas = 1; $('pGas').classList.add('on'); }, () => { input.gas = 0; $('pGas').classList.remove('on'); });
  $('pGear').addEventListener('pointerdown', e => { e.preventDefault(); toggleGear(); });
  hold($('pBrake'), () => { input.brake = 1; $('pBrake').classList.add('on'); }, () => { input.brake = 0; $('pBrake').classList.remove('on'); });
  hold($('sL'), () => { input.sl = 1; $('sL').classList.add('on'); }, () => { input.sl = 0; $('sL').classList.remove('on'); });
  hold($('sR'), () => { input.sr = 1; $('sR').classList.add('on'); }, () => { input.sr = 0; $('sR').classList.remove('on'); });
  $('bSteer').onclick = nextSteerStyle; setSteerStyle(steerStyle === 'tilt' ? 'btn' : steerStyle);
  $('bRepair').onclick = repairVeh; $('bOut').onclick = outButton;
  $('bView').onclick = () => setFirst(!cam.first);
  $('bChat').onclick = () => $('chatBar').classList.contains('hidden') ? openChat() : closeChat(); $('bRace').onclick = racePanel; $('bBus').onclick = busPanel;
  $('bSlap').onclick = doSlap;
  $('bShare').onclick = sharePanel; $('bMenu').onclick = menuPanel; $('panelX').onclick = closePanel;
  // Side drawer: ☰ opens it, any item (or a tap on the town) closes it.
  $('bMore').onclick = (e) => { e.stopPropagation(); document.body.classList.toggle('drawer'); };
  $('drawer').addEventListener('click', () => document.body.classList.remove('drawer'), true);
  $('c').addEventListener('pointerdown', () => { document.body.classList.remove('drawer'); if (!$('chatBar').classList.contains('hidden') && !$('chatInput').value.trim()) closeChat(); });
  $('hAvatar').onclick = e => { e.stopPropagation(); photoPanel(); }; $('hGoal').onclick = () => Work?.panel(); $('hOnline').onclick = () => People?.panel(); $('hKerala').onclick = () => People?.districtPanel(); $('bPeople').onclick = () => People?.panel(); $('bPaint').onclick = () => playArena('paintball'); $('bHen').onclick = openHen; if ($('bVeedu')) $('bVeedu').onclick = () => Veedu?.panel(); $('bPaint').classList.toggle('hidden', pbOff()); $('meterX').onclick = () => Work?.stop(); $('bSky').onclick = () => enterSky(); $('bGo').onclick = () => goPanel(); $('bRain').onclick = rainPanel; $('bEvent').onclick = eventPanel; $('bOffer').onclick = () => offerPanel(); $('bMission').onclick = missionPanel; $('bJob').onclick = jobPanel;
  $('bEat').onclick = eatBite; $('bAddShop').onclick = () => myShopHere();
  $('autoX').onclick = () => stopAuto();
  $('wpX').onclick = () => { stopAuto(); if (me.job) { endJob(); toast('ജോലി നിർത്തി'); } else clearWaypoint(); };
  $('panel').addEventListener('pointerdown', e => { if (e.target === $('panel')) closePanel(); });
  $('chatSend').onclick = sendChat;
}
function zoomCam(k) {
  if (me.room) { cam.dist = clamp(cam.dist * k, 1.6, 3.2); return; }
  const lim = me.veh?.type === 'bus' ? 60 : 30;
  // zooming out past the farthest camera opens the overview of the whole place and everyone in it; pinching never closes it (✕ or back does)
  if (k > 1 && cam.dist * k > lim && cam.dist >= lim - 0.5) { if (performance.now() - (cam.skyAt || 0) > 700) { cam.skyAt = performance.now(); enterSky(180); } return; }
  cam.dist = clamp(cam.dist * k, 3, lim);
  // pulling back also tilts the view down a little, so it opens out over the town instead of the world looking smaller
  if (!me.room && k > 1 && cam.dist > 14) cam.pitch = Math.min(1.05, Math.max(cam.pitch, 0.42 + (cam.dist - 14) / (lim - 14) * 0.5));
}
function readInput() {
  const k = input.keys; let x = input.x, y = input.y;
  if (k.has('KeyW') || k.has('ArrowUp')) y = 1; if (k.has('KeyS') || k.has('ArrowDown')) y = -1;
  if (k.has('KeyA') || k.has('ArrowLeft')) x = -1; if (k.has('KeyD') || k.has('ArrowRight')) x = 1;
  if (me.veh) { if (input.gas) y = 1; else if (input.brake) y = -1; }
  return { x, y, run: input.run || input.runLock || input.joyFull || k.has('ShiftLeft') || k.has('ShiftRight'), brake: k.has('Space') };
}

// ---------- the steering on screen: each vehicle has its own ----------
// car, jeep: a round steering wheel • bus: a big flat bus wheel • auto, bike: a handlebar
const drive = { ang: 0, held: false, max: 2.6, grip: 'wheel', type: 'car' };
function setupDrive() {
  const cv = $('driveCv'); let pid = null, last = 0, startX = 0, base = 0;
  const center = () => { const r = cv.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  let downT = 0, downXY = [0, 0];
  cv.addEventListener('pointerdown', e => { e.preventDefault(); if (steerStyle !== 'wheel') { horn(); return; } downT = performance.now(); downXY = [e.clientX, e.clientY]; pid = e.pointerId; cv.setPointerCapture(pid); drive.held = true; const [cx, cy] = center(); last = Math.atan2(e.clientX - cx, -(e.clientY - cy)); startX = e.clientX; base = drive.ang; resumeAudio(); });
  cv.addEventListener('pointermove', e => {
    if (e.pointerId !== pid) return;
    if (drive.grip === 'wheel') { const [cx, cy] = center(); const a = Math.atan2(e.clientX - cx, -(e.clientY - cy)); if (Math.hypot(e.clientX - cx, e.clientY - cy) < cv.getBoundingClientRect().width * 0.16) { last = a; return; } let d = a - last; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; last = a; drive.ang = clamp(drive.ang + d, -drive.max, drive.max); }
    else drive.ang = clamp(base + (e.clientX - startX) / 90 * drive.max, -drive.max, drive.max);
  });
  const up = e => { if (e.pointerId !== pid) return; pid = null; drive.held = false;
    // a quick tap on the middle of the wheel sounds the horn, as in a real car
    const r = cv.getBoundingClientRect(), [cx, cy] = center();
    if (performance.now() - downT < 280 && Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) < 10 && Math.hypot(downXY[0] - cx, downXY[1] - cy) < r.width * 0.24) horn(); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
}
// returns -1..1 (right is positive) and lets the wheel turn back by itself when let go
function steerInput(dt, kx, spd = 0) {
  if (!drive.held) {
    let tgt = 0; const bx = (input.sr ? 1 : 0) - (input.sl ? 1 : 0); const key = bx || (Math.abs(kx) > 0.1 ? Math.sign(kx) : 0);
    // ◀ ▶ and keys: a tap turns a little, holding turns more and more (like turning a real wheel hand over hand)
    if (key) { if (key !== drive.dir) { drive.dir = key; drive.holdT = 0; } drive.holdT = Math.min(1, (drive.holdT || 0) + dt / 0.5); tgt = key * (0.42 + 0.58 * Math.pow(drive.holdT, 1.4)); }
    else { drive.dir = 0; drive.holdT = 0; if (steerStyle === 'tilt') tgt = input.tilt; }
    const want = tgt * drive.max; const back = Math.abs(want) < Math.abs(drive.ang) || Math.sign(want) !== Math.sign(drive.ang);
    const rate = drive.max * (back ? 6 : 3.8 / (1 + spd / 28)) * dt; // turns in slower when fast, comes back to the middle quickly
    drive.ang += clamp(want - drive.ang, -rate, rate);
  }
  return drive.ang / drive.max;
}
// three ways to steer, as in the big mobile driving games: ◀ ▶ buttons, a steering wheel, or tilting the phone
let steerStyle = localStorage.getItem('nv_steer') || 'btn';
const STEER_ML = { btn: '◀▶ ബട്ടൺ', wheel: '☸️ വീൽ', tilt: '📱 ചരിക്കൽ' };
function setSteerStyle(st) {
  steerStyle = st; localStorage.setItem('nv_steer', st); document.body.dataset.steer = st; $('bSteer').textContent = STEER_ML[st];
  if (st === 'tilt') startTilt();
}
function nextSteerStyle() { const o = ['btn', 'wheel', 'tilt']; setSteerStyle(o[(o.indexOf(steerStyle) + 1) % 3]); toast('സ്റ്റിയറിംഗ്: ' + STEER_ML[steerStyle]); }
let tiltOn = false;
function startTilt() {
  if (tiltOn) return;
  const go = () => {
    tiltOn = true; let got = false;
    addEventListener('deviceorientation', e => {
      if (e.gamma == null) return; got = true;
      const ang = (screen.orientation?.angle ?? window.orientation ?? 0) | 0; // landscape: the phone is tilted like a wheel
      const v = ang === 90 ? e.beta : ang === -90 || ang === 270 ? -e.beta : e.gamma;
      input.tilt = clamp((v || 0) / 28, -1, 1); if (Math.abs(input.tilt) < 0.06) input.tilt = 0;
    });
    setTimeout(() => { if (!got && steerStyle === 'tilt') { toast('ഈ ഫോണിൽ ചരിക്കൽ കിട്ടുന്നില്ല, ബട്ടൺ ഉപയോഗിക്കൂ'); setSteerStyle('btn'); tiltOn = false; } }, 1500);
  };
  const DOE = window.DeviceOrientationEvent;
  if (DOE && typeof DOE.requestPermission === 'function') DOE.requestPermission().then(r => { if (r === 'granted') go(); else setSteerStyle('btn'); }).catch(() => setSteerStyle('btn'));
  else go();
}
function drawDrive() {
  const cv = $('driveCv'), g = cv.getContext('2d'), S = cv.width; g.clearRect(0, 0, S, S); g.save(); g.translate(S / 2, S / 2); g.lineCap = 'round';
  const t = drive.type;
  if (drive.grip === 'wheel') {
    g.rotate(drive.ang); const bus = t === 'bus'; const R = bus ? 96 : 82;
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = bus ? 18 : 22; g.beginPath(); g.arc(3, 4, R, 0, 7); g.stroke();
    g.strokeStyle = bus ? '#202020' : '#151515'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, R + (bus ? 7 : 9), -2.6, -0.5); g.stroke();
    if (!bus) { g.strokeStyle = '#5a5a5a'; g.lineWidth = 22; for (const a of [-2.6, -0.54]) { g.beginPath(); g.arc(0, 0, R, a, a + 0.5); g.stroke(); } } // leather grips
    g.strokeStyle = '#2d2d2d'; g.lineWidth = bus ? 10 : 16; const spokes = bus ? [0, Math.PI / 2, Math.PI, -Math.PI / 2] : [-Math.PI / 2 - 0.25, Math.PI / 2 + 0.25, Math.PI];
    for (const a of spokes) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * (R - 6), Math.sin(a) * (R - 6) * (bus ? 1 : 1)); g.stroke(); }
    g.fillStyle = '#262626'; g.beginPath(); g.arc(0, 0, bus ? 26 : 30, 0, 7); g.fill(); g.fillStyle = '#9aa3ad'; g.font = '700 16px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('📯', 0, 1);
    g.fillStyle = '#ffc93c'; g.fillRect(-5, -R - 11, 10, 22); // top mark shows how far it is turned
  } else {
    g.rotate(drive.ang * 0.9); const auto = t === 'auto'; const L = auto ? 92 : 100;
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 14; g.beginPath(); g.moveTo(-L + 3, 8); g.quadraticCurveTo(0, auto ? 12 : -14, L + 3, 8); g.stroke();
    g.strokeStyle = '#c9ced4'; g.lineWidth = 11; g.beginPath(); g.moveTo(-L, 4); g.quadraticCurveTo(0, auto ? 8 : -18, L, 4); g.stroke();
    g.strokeStyle = '#111'; g.lineWidth = 20; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * (L - 34), 4); g.lineTo(sx * L, 4); g.stroke(); } // rubber grips
    g.strokeStyle = '#333'; g.lineWidth = 4; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * (L - 40), -4); g.lineTo(sx * (L - 6), -16); g.stroke(); } // brake levers
    if (auto) { g.fillStyle = '#222'; g.fillRect(-22, -6, 44, 30); g.fillStyle = '#f6c90e'; g.fillRect(-18, -2, 36, 10); }
    else { g.fillStyle = '#1c1c1c'; g.beginPath(); g.ellipse(0, -10, 30, 22, 0, 0, 7); g.fill(); g.strokeStyle = '#e63946'; g.lineWidth = 3; g.beginPath(); g.arc(0, -10, 16, Math.PI, Math.PI + 1.2 + Math.min(1.9, Math.abs(me.veh?.speed || 0) / 16)); g.stroke(); }
    g.rotate(-drive.ang * 0.9); g.font = '28px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('📯', 0, 52); // tap the handle for the horn
  }
  g.restore();
}
// driver's eye view: the camera sits in your seat, your own head hidden
function setFirst(on, keep) {
  cam.first = on; if (me.char) showHead(me.char, !on);
  camera.near = on ? 0.05 : 0.3; camera.updateProjectionMatrix(); $('bView').classList.toggle('on', on);
  if (!on && !keep) cam.lastDrag = 0;
}

// ================= HUD & PANELS =================
function setupHud() {
  $('hAvatar').src = avatarOf(profile);
  const q = ['ഹായ്! 👋', 'ചായ കുടിക്കാൻ വരുന്നോ? ☕', 'റേസിന് വാ! 🏁', 'എവിടെയാ?', 'ബസ് സ്റ്റാൻഡിൽ വാ', '😂😂', '👍', 'പോട്ടെ, പിന്നെ കാണാം'];
  $('quick').innerHTML = ''; q.forEach(t => { const b = document.createElement('button'); b.textContent = t; b.onclick = () => { $('chatInput').value = t; sendChat(); }; $('quick').appendChild(b); });
  drawMinimapBase();
}
function openPanel(html) { if (panelCloseCb) { const f = panelCloseCb; panelCloseCb = null; try { f(); } catch { } } $('panelBody').innerHTML = html; $('panel').classList.remove('hidden'); }
function closePanel() { $('panel').classList.add('hidden'); if (panelCloseCb) { const f = panelCloseCb; panelCloseCb = null; try { f(); } catch { } } if (myShopPin?.visible && myShopSaved()?.status !== 'pending') myShopPin.visible = false; }
// close the top-most thing that is open; false when nothing was open
function backLayer() {
  if (!$('panel').classList.contains('hidden')) { closePanel(); return true; }
  if (busyOverlay()) { const b = ['wgClose', 'atmX', 'arHome', 'cExit', 'fExit', 'arBack', 'henX'].map(i => document.getElementById(i)).find(x => x && !x.closest('.hidden')); if (b) { b.click(); return true; } }
  if (!$('chatBar').classList.contains('hidden')) { closeChat(); return true; }
  if (realMapOpen()) { closeRealMap(); return true; }
  if (sky.on) { exitSky(); return true; }
  if (me.room) { leaveShop(); return true; }
  if (me.bus) { leaveBus(); return true; }
  return false;
}
function openChat() { $('chatBar').classList.remove('hidden'); setTimeout(() => $('chatInput').focus(), 50); }
function closeChat() { $('chatBar').classList.add('hidden'); $('chatInput').blur(); }
function chatLine(name, text) { const d = document.createElement('div'); d.innerHTML = `<b>${esc(name)}:</b> ${esc(text)}`; $('chatLog').appendChild(d); while ($('chatLog').children.length > 6) $('chatLog').firstChild.remove(); }
function sendChat() {
  const t = $('chatInput').value.trim().slice(0, 120); if (!t) { closeChat(); return; }
  const c = { mid: ACC.pid + Date.now().toString(36), pid: ACC.pid, n: profile.n, t, ts: Date.now() };
  net?.chat(c); chatLine(profile.n, t); me.bubble = { t, until: performance.now() + 6000 }; $('chatInput').value = ''; closeChat();
}


// ================= SHOPS =================
let nearShop = null;
const shopCat = shop => CATS[catOf(shop)];
// what the shop sells, without clothes that don't fit you (women's clothes for women, and so on)
function shopItems(shop) {
  const cat = shopCat(shop), sx = profile.look.sx;
  return cat.items.filter(it => { if (it[2] === 'ride') return !W || W.places.some(p => p.id === it[3]); if (it[2] !== 'wear') return true; const m = /^([tb]):(\d+)$/.exec(it[3]); return !m || fitsLook(m[1], +m[2], sx); });
}
function starsHtml(shop) {
  const r = ratings.shops[shop.id]; const mineKey = ACC.pk + ':' + shop.id;
  const mine = ratings.mine[mineKey] || +(localStorage.getItem('nv_rate_' + town.id + '_' + shop.id) || 0);
  const avg = r ? (r.sum / r.n).toFixed(1) : null;
  return `<div class="avg">${avg ? `<b>★ ${avg}</b> • ${r.n} പേർ സ്റ്റാർ കൊടുത്തു` : 'ഇതുവരെ ആരും സ്റ്റാർ കൊടുത്തിട്ടില്ല'}</div>
    ${mine ? `<div class="stars">${[1, 2, 3, 4, 5].map(i => `<button class="${i <= mine ? 'on' : ''}" disabled>★</button>`).join('')}<span class="muted small">നിങ്ങൾ കൊടുത്തു</span></div>`
      : `<div class="stars" id="starRow">${[1, 2, 3, 4, 5].map(i => `<button data-s="${i}">★</button>`).join('')}</div><button class="primary" id="giveStar" disabled>സ്റ്റാർ കൊടുക്കാം</button><div class="muted small" style="margin-top:6px">ഒരാൾക്ക് ഒരു കടയ്ക്ക് ഒരു തവണ മാത്രം.</div>`}`;
}
function bindStars(shop, again) {
  let pick = 0; const mineKey = ACC.pk + ':' + shop.id;
  $('panelBody').querySelectorAll('[data-s]').forEach(b => b.onclick = () => { pick = +b.dataset.s; $('panelBody').querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', +x.dataset.s <= pick)); $('giveStar').disabled = false; $('giveStar').textContent = `${pick} സ്റ്റാർ കൊടുക്കാം`; });
  const gs = $('giveStar'); if (gs) gs.onclick = () => {
    if (!pick) return; localStorage.setItem('nv_rate_' + town.id + '_' + shop.id, pick); ratings.mine[mineKey] = pick; const rr = ratings.shops[shop.id] ||= { sum: 0, n: 0 }; rr.sum += pick; rr.n++;
    Net.saveRating(ACC, town.id, shop.id, pick); addPoints(2); mission('star'); toast(`${shop.ml}: ${pick} ★ കൊടുത്തു. നന്ദി!`); again();
  };
}
// the card you see at the door (or by the counter inside)
function shopPanel(shop) {
  const cat = shopCat(shop); const inside = me.room?.shop === shop;
  const items = shopItems(shop).map((it, i) => `<button data-i="${i}">${esc(it[0])}<small>${it[1] ? it[1] + ' കോയിൻ' : 'ഫ്രീ'}</small></button>`).join('');
  openPanel(`${shop.photo ? `<img class="shopPhoto" src="${esc(shop.photo)}" alt="">` : ''}<div class="shopHead"><div class="ic">${cat.icon}</div><div><h2>${esc(shop.ml)}</h2><div>${esc(shop.real ? shop.en : cat.ml)}</div></div></div>
    ${!inside && cat.room ? `<button class="primary" id="goIn">ഉള്ളിലേക്ക് കയറാം 🚪</button>` : ''}
    ${shopOffersHtml(shop)}
    ${starsHtml(shop)}
    ${items ? `<h3>${esc(cat.ml)} • നിങ്ങളുടെ കയ്യിൽ <span style="color:var(--acc)" id="pCoins">${Wallet.get()}</span> കോയിൻ</h3><div class="items">${items}</div>` : ''}
    ${myOwned()?.id === shop.id ? `<h3>നിങ്ങളുടെ കട ✔️</h3><div class="list"><button class="lrow" id="spOffers"><span>എന്റെ കടയിലെ ഓഫർ ഇടാം</span><b>🏷️</b></button></div>`
      : `<h3>ഇത് നിങ്ങളുടെ കടയാണോ?</h3><div class="muted small">ശരിയായ പേരും ബോർഡിന്റെ ഫോട്ടോയും ഇവിടെ നിന്ന് തന്നെ അയക്കാം. ക്രിയേറ്റർ കേരള ഉറപ്പാക്കിയാൽ ഗെയിമിൽ മാറും, പിന്നെ നിങ്ങൾക്ക് തന്നെ ഓഫറുകൾ ഇടാം.</div>
    <div class="list"><button class="lrow" id="spClaim"><span>ഇത് എന്റെ കടയാണ്</span><b>🏪</b></button></div>`}`);
  const spc = $('spClaim'); if (spc) spc.onclick = () => myShopHere(shop.door ? shop.door[0] : shop.x, shop.door ? shop.door[1] : shop.z, 'claim', shop);
  const spo = $('spOffers'); if (spo) spo.onclick = () => ownerPanel();
  bindOfferBtns();
  bindStars(shop, () => shopPanel(shop));
  const list = shopItems(shop);
  $('panelBody').querySelectorAll('[data-i]').forEach(b => b.onclick = () => buy(shop, list[+b.dataset.i]));
  const gi = $('goIn'); if (gi) gi.onclick = () => { closePanel(); enterShop(shop); };
  Net.fetchRatings(town.id).then(r => { ratings = r; });
}
function confirmBuy(it, go) {
  openPanel(`<h2>${esc(it[0])}</h2><p>${it[1]} കോയിൻ. വാങ്ങണോ?</p><div class="list"><button id="cYes"><span>വാങ്ങാം</span><b>✔️</b></button><button id="cNo"><span>വേണ്ട</span><b>✖️</b></button></div>`);
  $('cYes').onclick = go; $('cNo').onclick = closePanel;
}
// tea stalls, thattukadas and bus conductors only take cash, like at home; everyone else takes UPI
const CASH_ONLY = new Set(['tea', 'thattukada']);
function payCash(v) {
  if (Wallet.spendCash(v)) return true;
  if (Wallet.bank() >= v) toast(`ഇവിടെ ക്യാഷ് മാത്രം 💵 കയ്യിൽ ${Wallet.cash()} ഉള്ളൂ. ബസ് സ്റ്റാൻഡിലെയോ ബാങ്കിനടുത്തെയോ ATM-ൽ നിന്ന് എടുക്കൂ 🏧`);
  else toast('കോയിൻ തികയില്ല. റേസ്, ഓട്ടോ ഓട്ടം, ഡെലിവറി ചെയ്ത് കോയിൻ നേടൂ 🏁');
  return false;
}
function buy(shop, it, ok) {
  const [name, price, fx, val, model] = it;
  if (fx === 'balance') return balancePanel();
  if (fx === 'quiz') return quizPanel(shop);
  if (fx === 'fd') return fdPanel();
  if (fx === 'flex') return flexPanel(shop, it);
  if (fx === 'wear') { const m = /^([tb]):(\d+)$/.exec(val); if (m && !fitsLook(m[1], +m[2], profile.look.sx)) { toast('ഇത് നിങ്ങൾക്ക് ചേരില്ല'); return; } }
  if (price >= 1000 && !ok) { confirmBuy(it, () => { closePanel(); buy(shop, it, true); }); return; }
  const cashOnly = CASH_ONLY.has(catOf(shop));
  if (cashOnly ? !payCash(price) : !Wallet.spend(price)) { if (!cashOnly) toast('കോയിൻ തികയില്ല. റേസ്, ഓട്ടോ ഓട്ടം, ഡെലിവറി ചെയ്ത് കോയിൻ നേടൂ 🏁'); return; }
  sfx.coin(); const L = profile.look;
  if (fx === 'energy') {
    const fm = foodModel(model, name); if (me.char.userData.held) finishFood();
    holdFood(me.char, fm); me.bites = 3; me.biteVal = val; updateEatBtn(); closePanel();
    // inside an eatery: take the nearest free seat at a table, so you sit and eat like everyone else
    const fr = me.room && !me.sit ? me.room.room.seats.filter(s => !s.taken) : [];
    if (fr.length) {
      const p = me.pos; fr.sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
      fade('🪑', 260, () => { sitDown(fr[0]); cam.yaw = me.yaw + Math.PI; cam.dist = 2.4; cam.pitch = 0.3; });
      toast(`${name} വാങ്ങി, ടേബിളിൽ ഇരുന്നു. 'കഴിക്കുക' അമർത്തൂ 😋`);
    } else toast(`${name} വാങ്ങി. 'കഴിക്കുക' അമർത്തൂ 😋`);
    if (/ചായ|കാപ്പി|tea/i.test(name) || catOf(shop) === 'tea') mission('tea');
  }
  else if (fx === 'wear') {
    const [k, n] = String(val).split(':');
    if (k === 't') L.top = +n; else if (k === 'b') L.bot = +n; else if (k === 'f') L.ft = +n;
    else if (k === 'chain') L.gold = 1; else if (k === 'silver') L.silver = 1; else if (k === 'watch') L.watch = 1; else if (k === 'helmet') L.hel = 1; else if (k === 'glasses') L.gl = 1; else if (k === 'umbrella') L.um = 1;
    if (TOPS[L.top]?.purdah) L.hair = L.hair; profile.look = normLook(L); saveProfile(); rebuildMyChar(); Wallet.addItem(name); mission('wear'); toast(`${name} ഇട്ടു ✨`);
  }
  else if (fx === 'hair') { L.hair = +val; profile.look = normLook(L); saveProfile(); rebuildMyChar(); toast('മുടി വെട്ടി 💈'); }
  else if (fx === 'beard') { L.beard = L.beard ? 0 : 1; profile.look = normLook(L); saveProfile(); rebuildMyChar(); toast(L.beard ? 'താടി വെച്ചു' : 'താടി എടുത്തു'); }
  else if (fx === 'mu') { L.mu = L.mu ? 0 : 1; profile.look = normLook(L); saveProfile(); rebuildMyChar(); toast(L.mu ? 'മീശ വെച്ചു' : 'മീശ എടുത്തു'); }
  else if (fx === 'home') { Wallet.addHome(name); toast(`${name} വീട്ടിലേക്ക് അയച്ചു 🏠`); }
  else if (fx === 'item') { Wallet.addItem(val || name); toast(`${val || name} വാങ്ങി 🛍️`); }
  else if (fx === 'photo') { closePanel(); shareCard(); return; }
  else if (fx === 'ride') { closePanel(); travelTo(val); return; }
  else if (fx === 'movie') { closePanel(); fade('🎬 സിനിമ കാണുന്നു…', 3500, () => { me.energy = 100; toast('സിനിമ കണ്ടു! അടിപൊളി 🍿'); }); addPoints(3); return; }
  else if (fx === 'stay') { closePanel(); fade('😴 ഉറങ്ങുന്നു…', 3000, () => { me.energy = 100; toast('നന്നായി ഉറങ്ങി, ഊർജ്ജം ഫുൾ'); }); return; }
  else if (fx === 'cls') { closePanel(); fade('📖 ക്ലാസ്സിൽ…', 2500, () => { addPoints(5); toast('ക്ലാസ് കഴിഞ്ഞു +5 പോയിന്റ്'); }); return; }
  else if (fx === 'checkup') { me.energy = 100; toast('ഡോക്ടറെ കണ്ടു. എല്ലാം ഓക്കെ 🩺'); }
  else if (fx === 'testride') { closePanel(); spawnOwnVehicle('bike'); toast('ടെസ്റ്റ് റൈഡ് 🏍️'); return; }
  else if (fx === 'service') { toast(`${name} കഴിഞ്ഞു 🔧`); }
  else if (fx === 'meet') { toast(`${name}: ബുക്ക് ചെയ്തു ✔️`); }
  else Wallet.addItem(name);
  const pc = $('pCoins'); if (pc) pc.textContent = Wallet.get(); updateCoins();
}
function balancePanel() {
  const bag = Object.entries(Wallet.bag()), home = Object.entries(Wallet.home()); const fd = +(localStorage.getItem('nv_fd') || 0);
  openPanel(`<h2>🏦 അക്കൗണ്ട്</h2><p>ബാങ്കിൽ <b>${Wallet.bank()}</b> • കയ്യിൽ ക്യാഷ് <b>${Wallet.cash()}</b> കോയിൻ${fd ? ` • എഫ്ഡി <b>${fd}</b>` : ''}</p><p class="muted">ചായക്കട, തട്ടുകട, ബസ്: ക്യാഷ് മാത്രം. ബാക്കി എല്ലായിടത്തും UPI. ക്യാഷ് ATM-ൽ നിന്ന് എടുക്കാം 🏧</p><h3>ബാഗിൽ</h3><div class="muted">${bag.length ? bag.map(([k, n]) => esc(k) + ' ×' + n).join(' • ') : 'ഒന്നുമില്ല'}</div><h3>വീട്ടിൽ</h3><div class="muted">${home.length ? home.map(([k, n]) => esc(k) + ' ×' + n).join(' • ') : 'ഒന്നുമില്ല'}</div>`);
}
// fixed deposit: put coins away, get 10% more back after a day
function fdPanel() {
  const fd = JSON.parse(localStorage.getItem('nv_fd2') || 'null'); const now = Date.now();
  if (fd) { const ready = now - fd.t > 86400e3; openPanel(`<h2>🏦 ഫിക്സഡ് ഡെപ്പോസിറ്റ്</h2><p>${fd.a} കോയിൻ. ${ready ? `ഇപ്പോൾ ${Math.round(fd.a * 1.1)} ആയി.` : 'നാളെ 10% കൂടി കിട്ടും.'}</p><div class="list"><button id="fdOut"><span>${ready ? 'എടുക്കാം' : 'ഇപ്പോൾ എടുക്കാം (പലിശ ഇല്ല)'}</span><b>💰</b></button></div>`); $('fdOut').onclick = () => { Wallet.add(ready ? Math.round(fd.a * 1.1) : fd.a); localStorage.removeItem('nv_fd2'); updateCoins(); closePanel(); toast('എഫ്ഡി എടുത്തു'); }; return; }
  openPanel(`<h2>🏦 ഫിക്സഡ് ഡെപ്പോസിറ്റ്</h2><p class="muted">ഒരു ദിവസം വെച്ചാൽ 10% പലിശ.</p><div class="items">${[500, 1000, 5000].map(a => `<button data-a="${a}">${a}<small>കോയിൻ</small></button>`).join('')}</div>`);
  $('panelBody').querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const a = +b.dataset.a; if (!Wallet.spend(a)) { toast('കോയിൻ തികയില്ല'); return; } localStorage.setItem('nv_fd2', JSON.stringify({ a, t: Date.now() })); updateCoins(); closePanel(); toast(`${a} കോയിൻ എഫ്ഡി ഇട്ടു`); });
}
function quizPanel(shop) {
  const q = QUIZ[Math.floor(Math.random() * QUIZ.length)]; const order = q[1].map((o, i) => [o, i]).sort(() => Math.random() - 0.5);
  openPanel(`<h2>🎓 ക്വിസ്</h2><p>${esc(q[0])}</p><div class="list">${order.map(([o, i]) => `<button data-q="${i}"><span>${esc(o)}</span></button>`).join('')}</div>`);
  $('panelBody').querySelectorAll('[data-q]').forEach(b => b.onclick = () => { if (+b.dataset.q === q[2]) { Wallet.add(100); addPoints(5); updateCoins(); mission('quiz'); sfx.win(); toast('ശരിയുത്തരം! +100 കോയിൻ'); } else toast('തെറ്റി. ശരി: ' + q[1][q[2]]); closePanel(); });
}
// your own flex board, hung by the road near the shop where you ordered it
let flexMeshes = [];
function loadFlex() {
  flexMeshes.forEach(m => scene.remove(m)); flexMeshes = [];
  let f = null; try { f = JSON.parse(localStorage.getItem('nv_flex') || 'null'); } catch { }
  if (!f || !f.text) return;
  const tex = boardTexture(f.text, profile.n, '#0b1530', '#ffffff'); const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.2), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
  m.position.set(f.x, 3.2, f.z); m.rotation.y = f.yaw; scene.add(m); flexMeshes.push(m);
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.2, 0.12), lam({ color: '#555' })); pole.position.set(f.x, 1.6, f.z); scene.add(pole); flexMeshes.push(pole);
}
function flexPanel(shop, it) {
  openPanel(`<h2>🎨 നിങ്ങളുടെ ഫ്ലക്സ്</h2><p class="muted">റോഡരികിൽ നിങ്ങളുടെ പേരിൽ ഒരു ഫ്ലക്സ് (${it[1]} കോയിൻ). എല്ലാവർക്കും കാണാം.</p><input id="flexT" maxlength="28" placeholder="ഫ്ലക്സിൽ എഴുതേണ്ടത്"><button class="primary" id="flexGo">വെക്കാം</button>`);
  $('flexGo').onclick = () => {
    const t = $('flexT').value.trim(); if (!t) return; if (!Wallet.spend(it[1])) { toast('കോയിൻ തികയില്ല'); return; }
    const p = me.room ? { x: shop.x, z: shop.z } : me.pos; const q = W.roadDist(p.x, p.z); const ang = Math.atan2(q.cx - p.x, q.cz - p.z);
    localStorage.setItem('nv_flex', JSON.stringify({ text: t.slice(0, 28), x: p.x + (q.cx - p.x) * 0.5, z: p.z + (q.cz - p.z) * 0.5, yaw: ang })); loadFlex(); updateCoins(); closePanel(); toast('ഫ്ലക്സ് വെച്ചു 🎉');
  };
}

// ---------- eating ----------
function foodModel(m, name) {
  if (m && m !== 'plate') return m;
  if (/ഐസ്ക്രീം/.test(name)) return 'icecream'; if (/ചായ/.test(name)) return 'tea'; if (/ജ്യൂസ്|ഷേക്ക്|സർബത്ത്|വെള്ളം|ഫലൂദ|കാപ്പി/.test(name)) return 'juice';
  if (/ബിരിയാണി/.test(name)) return 'biriyani'; if (/ചിക്കൻ/.test(name)) return 'chicken'; if (/ബൺ|പഫ്സ്|കേക്ക്|ബർഗർ/.test(name)) return 'bun'; if (/ലഡു|ജിലേബി|ഹൽവ|സ്വീറ്റ്/.test(name)) return 'sweet';
  return 'plate';
}
function updateEatBtn() { const on = !!me.char?.userData.held && !me.veh; $('bEat').classList.toggle('hidden', !on); if (on) $('bEat').textContent = `😋 കഴിക്കുക (${me.bites})`; }
function eatBite() {
  if (!me.char?.userData.held || me.eatT > 0) return; me.eatT = 0.9; me.char.userData.eat = 0.0001; sfx.pop();
  me.energy = Math.min(100, me.energy + me.biteVal / 3); me.bites--;
  if (me.bites <= 0) setTimeout(() => { finishFood(); toast('കഴിച്ചു തീർത്തു 😋 ഊർജ്ജം കൂടി'); }, 900);
  updateEatBtn();
}
function finishFood() { if (me.char) holdFood(me.char, null); me.bites = 0; updateEatBtn(); }

// ---------- walking inside a shop ----------
// every shop's room sits in its own fixed spot far outside the town, the same for everyone, so friends inside see each other
function roomOrigin(shop) { return { x: W.bounds.maxX + 600 + (shop.idx % 20) * 30, z: W.bounds.minZ + Math.floor(shop.idx / 20) * 30 }; }
function enterShop(shop) {
  const key = catOf(shop), cat = CATS[key]; if (!cat.room) { shopPanel(shop); return; }
  if (me.room || me.entering || sky.on || busyOverlay()) return; if (me.bus) leaveBus();
  if (me.veh) exitVehicle(); me.entering = true;
  fade('🚪 ' + shop.ml, 450, () => {
    me.entering = false; const room = buildRoom(roomOrigin(shop), shop, { ...cat, items: shopItems(shop) }, key); scene.add(room.group);
    me.room = { shop, room, out: { x: me.pos.x, z: me.pos.z, yaw: me.yaw }, t0: performance.now() };
    me.pos.set(room.entry.x, 0, room.entry.z); me.yaw = room.entry.yaw; cam.yaw = me.yaw + Math.PI; cam.dist = 2.6; cam.pitch = 0.35;
    scene.fog.near = 400; document.body.classList.add('inroom'); mission('enter'); applyGear();
    toast(`🚪 ${shop.ml}: ഉള്ളിൽ കയറി. സാധനത്തിന്റെ അടുത്ത് ചെന്ന് വാങ്ങാം`);
  });
}
function leaveShop() {
  const R = me.room; if (!R || R.leaving) return; R.leaving = true; standUp();
  if (!$('panel').classList.contains('hidden')) closePanel();
  fade('🚪', 350, () => {
    if (me.room !== R) return; dropRoom(); const s = R.shop; const o = R.out; const dx = o.x - s.x, dz = o.z - s.z;
    // back where you went in, a step out from the door, facing the street
    me.pos.set(o.x, 0, o.z); me.yaw = Math.hypot(dx, dz) > 0.5 ? Math.atan2(dx, dz) : o.yaw + Math.PI; me.pos.x += Math.sin(me.yaw) * 0.8; me.pos.z += Math.cos(me.yaw) * 0.8; collide(me.pos, 0.4); me.char?.position.copy(me.pos); cam.yaw = me.yaw + Math.PI; cam.dist = 8.5; cam.pitch = 0.34;
  });
}
// take the room away at once (also used when a ticket or a test ride takes you straight out of the shop)
function dropRoom() {
  const R = me.room; if (!R) return null; standUp(); me.sit = null;
  scene.remove(R.room.group); R.room.group.traverse(o => { o.geometry?.dispose(); });
  me.room = null; scene.fog.near = 90; document.body.classList.remove('inroom'); applyGear(); return R;
}
function sitDown(s) { me.sit = s; me.pos.set(s.x, 0, s.z); me.yaw = s.yaw; }
function standUp() { if (!me.sit) return; const s = me.sit; me.sit = null; me.pos.x -= Math.sin(s.yaw) * 0.7; me.pos.z -= Math.cos(s.yaw) * 0.7; }


// ================= NEIGHBOURING TOWNS: walk, drive or take the bus on to the next town =================
let NEIGH = [], edgeR = 1e9; const edgeGo = { t: 0, id: '' };
const placeById = id => KTOWNS.find(k => k.id === id) || SPOTS.find(k => k.id === id);
const kmBetween = (a, b) => Math.hypot((b[0] - a[0]) * 111320 * Math.cos(a[1] * Math.PI / 180), (b[1] - a[1]) * 110570) / 1000;
const hereAt = () => (town.spotOf || KTOWNS.find(k => k.id === town.id))?.at;
// tourist places within reach of where you are, nearest first
const spotsNear = (maxKm = 45, n = 6) => { const at = hereAt(); if (!at) return []; return SPOTS.filter(s => s.id !== town.id).map(s => ({ s, km: kmBetween(at, s.at) })).filter(x => x.km <= maxKm).sort((a, b) => a.km - b.km).slice(0, n); };
function neighWays() {
  const T = town.spotOf ? { at: town.spotOf.at, near: town.near.map(n => n.id) } : KTOWNS.find(k => k.id === town.id); const out = [];
  if (T) for (const id of T.near) { const o = KTOWNS.find(k => k.id === id); if (!o) continue; const c = Math.cos(T.at[1] * Math.PI / 180); const dx = (o.at[0] - T.at[0]) * 111320 * c, dz = -(o.at[1] - T.at[1]) * 110540; out.push({ id, ml: o.ml, en: o.en, ang: Math.atan2(dx, dz), km: Math.max(1, Math.round(Math.hypot(dx, dz) / 1000)) }); }
  return out;
}
// on the highway out of town: drive on past the last milestone and you roll straight into the next town, same vehicle, same speed
let hwLast = 1e9, hwGoing = false;
function highwayTick() {
  if (!W.highways?.length || me.room || sky.on || me.bus || hwGoing) return;
  const p = myXZ(); const q = W.roadDist(p.x, p.z); const h = q.road?.highway && W.highways.find(x => x.id === q.road.highway);
  if (!h || q.d > 6) { hwLast = 1e9; return; }
  const dEnd = Math.hypot(h.end[0] - p.x, h.end[1] - p.z); const closing = dEnd < hwLast - 0.05; hwLast = dEnd;
  if (dEnd < 45 && closing) { hwGoing = true; goTown(h.id); }
}
function setupNeighbours() {
  const T = town.spotOf ? { at: town.spotOf.at, near: town.near.map(n => n.id) } : KTOWNS.find(k => k.id === town.id); NEIGH = [];
  if (T) for (const id of T.near) { const o = KTOWNS.find(k => k.id === id); if (!o) continue; const c = Math.cos(T.at[1] * Math.PI / 180); const dx = (o.at[0] - T.at[0]) * 111320 * c, dz = -(o.at[1] - T.at[1]) * 110540; NEIGH.push({ id, ml: o.ml, ang: Math.atan2(dx, dz), km: Math.max(1, Math.round(Math.hypot(dx, dz) / 1000)) }); }
  let m = 0; for (const r of W.roads) for (const [x, z] of r.gpts) m = Math.max(m, Math.hypot(x, z)); edgeR = Math.max(250, m * 0.72);
  // each way out of town has its own edge: the far end of the roads that lead towards that town
  for (const n of NEIGH) { let rm = 0; for (const r of W.roads) for (const [x, z] of r.gpts) { const a = Math.atan2(x, z); if (Math.abs(Math.atan2(Math.sin(a - n.ang), Math.cos(a - n.ang))) < 0.55) rm = Math.max(rm, Math.hypot(x, z)); } n.edge = Math.max(220, (rm || m) * 0.8); }
  // the next towns show at the edge of the map view, in their real direction
  if (sky.tags) for (const { s: sp, km } of spotsNear(30, 5)) { const T0 = hereAt(); const c = Math.cos(T0[1] * Math.PI / 180); const dx = (sp.at[0] - T0[0]) * 111320 * c, dz = -(sp.at[1] - T0[1]) * 110540; const a = Math.atan2(dx, dz), R = edgeR * 1.3;
    const p = { ml: (SPOT_ICON[sp.type] || '📍') + ' ' + sp.ml, x: Math.sin(a) * R, z: Math.cos(a) * R, town: sp.id, km: Math.max(1, Math.round(km)) }; const d = document.createElement('div'); d.className = 'stag next spot'; d.textContent = p.ml; d.onclick = e => { e.stopPropagation(); skyPick({ ...p, ml: sp.ml }); }; $('skyTags').appendChild(d); sky.tags.push({ el: d, p, pri: 2 }); }
  if (sky.tags) for (const n of NEIGH) { const R = edgeR * 1.12; const p = { ml: '➜ ' + n.ml, x: Math.sin(n.ang) * R, z: Math.cos(n.ang) * R, town: n.id, km: n.km, pri: 2.5 }; const d = document.createElement('div'); d.className = 'stag next'; d.textContent = p.ml; d.onclick = e => { e.stopPropagation(); skyPick({ ...p, ml: n.ml }); }; $('skyTags').appendChild(d); sky.tags.push({ el: d, p, pri: 2.5 }); }
}
// at the edge of town, on the way to a neighbouring town: a small chip offers to go on there
function edgeTown() {
  const p = myXZ(), r = Math.hypot(p.x, p.z); if (!NEIGH.length) return null;
  const a = Math.atan2(p.x, p.z); let best = null, bd = 0.6; for (const n of NEIGH) { const d = Math.abs(Math.atan2(Math.sin(a - n.ang), Math.cos(a - n.ang))); if (d < bd && r > n.edge) { bd = d; best = n; } }
  return best;
}
function goTown(id) {
  const n = placeById(id); if (!n) return; const vt = me.veh ? me.veh.type : '';
  if (sky.on) exitSky(); const spd = me.veh ? Math.round(Math.abs(me.veh.speed || 0)) : 0; fade((vt ? '🛣️ ' : '🚌 ') + n.ml + '…', vt ? 700 : 1100, () => { location.href = location.pathname + '?town=' + id + '&go=1&from=' + town.id + (vt ? '&veh=' + vt + (spd ? '&spd=' + spd : '') : ''); });
}
// go anywhere in Kerala from wherever you are: every town and tourist place, nearest first, by district, with a search
function goPanel(q = '') {
  const at = hereAt(); const all = [...KTOWNS.map(t => ({ t, spot: false })), ...SPOTS.map(t => ({ t, spot: true }))].filter(x => x.t.id !== town.id)
    .map(x => ({ ...x, km: at ? kmBetween(at, x.t.at) : 0 }));
  const qq = q.trim().toLowerCase(); const hit = x => !qq || x.t.ml.includes(q.trim()) || (x.t.en || '').toLowerCase().includes(qq);
  const on = People?.countByTown() || {};
  const row = x => `<button data-t="${x.t.id}"><span>${x.spot ? (SPOT_ICON[x.t.type] || '📍') : '🏙️'} ${esc(x.t.ml)} <small class="muted">${Math.max(1, Math.round(x.km))} കി.മീ${on[x.t.id] ? ' • 👥 ' + on[x.t.id] : ''}</small></span><b>➜</b></button>`;
  const near = all.filter(hit).sort((a, b) => a.km - b.km);
  let body = `<h2>🧭 എവിടേക്കും പോകാം</h2><p class="muted small">കേരളത്തിലെ ${KTOWNS.length} ടൗണുകളും ${SPOTS.length} ടൂറിസ്റ്റ് കേന്ദ്രങ്ങളും. തൊട്ടാൽ ഇവിടെ നിന്ന് നേരെ അങ്ങോട്ട്, നിങ്ങളുടെ വണ്ടിയോടെ.</p>
    <input id="goQ" class="msIn" placeholder="സ്ഥലം തിരയൂ… / Search…" value="${esc(q)}"><div class="list" style="margin-top:8px"><button id="goMap"><span>🗺️ കേരള മാപ്പിൽ നോക്കാം</span><b>➜</b></button></div><details class="gulfSoon"><summary>✈️ ഗൾഫ് <small class="muted">അടുത്ത അപ്ഡേറ്റിൽ</small></summary><div class="list">${GULF.map(c => `<button data-gulf="${c.id}"><span>${c.flag} ${esc(c.ml)} <small class="muted">${c.cities.map(x => esc(x.ml)).join(' • ')}</small></span><b>🔜</b></button>`).join('')}</div></details>`;
  if (qq) body += `<div class="list">${near.slice(0, 40).map(row).join('') || '<div class="muted">ഒന്നും കിട്ടിയില്ല</div>'}</div>`;
  else { body += `<h3>📍 അടുത്തുള്ളവ</h3><div class="list">${near.slice(0, 8).map(row).join('')}</div>`;
    for (const d of DISTRICTS) { const xs = all.filter(x => (x.t.d) === d.id).sort((a, b) => a.spot - b.spot || a.km - b.km); if (!xs.length) continue;
      body += `<details><summary>${esc(d.ml)} <small class="muted">${xs.length}</small></summary><div class="list">${xs.map(row).join('')}</div></details>`; } }
  openPanel(body);
  const qi = $('goQ'); qi.oninput = () => { clearTimeout(goPanel.t); goPanel.t = setTimeout(() => { const v = qi.value; goPanel(v); const n = $('goQ'); n.focus(); n.setSelectionRange(v.length, v.length); }, 250); };
  $('panelBody').querySelectorAll('[data-gulf]').forEach(b => b.onclick = () => { const c = gulfCountry(b.dataset.gulf); toast(`✈️ ${c.flag} ${c.ml} അടുത്ത അപ്ഡേറ്റിൽ വരും • ${KERALA_AIRPORTS.map(a => a.ml.split(' ')[0]).join(', ')} എയർപോർട്ടിൽ നിന്ന് ഫ്ലൈറ്റിൽ പോകാം`); });
  $('goMap').onclick = () => { closePanel(); openKeralaReal({ inGame: true }); };
  $('panelBody').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { closePanel(); goTown(b.dataset.t); });
}
// a tourist place: a short card about it, with the towns nearby
function spotCard() {
  const S = town.spotOf; if (!S) return; const k = SPOT_KIND[S.type] || ['', ''];
  const D = DISTRICTS.find(d => d.id === S.d);
  openPanel(`<h2>${SPOT_ICON[S.type] || '📍'} ${esc(S.ml)}</h2><p class="muted small">${esc(k[0])} • ${esc(D ? D.ml + ' ജില്ല' : '')}</p><p data-notr>${esc(LANG === 'en' ? S.info.en : S.info.ml)}</p>
    <h3>🛣️ അടുത്ത ടൗണുകൾ</h3><div class="list">${town.near.slice(0, 3).map(n => `<button data-t="${n.id}"><span>${esc(n.ml)} <small class="muted">${n.km} കി.മീ</small></span><b>➜</b></button>`).join('')}</div>`);
  $('panelBody').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { closePanel(); goTown(b.dataset.t); });
}
// arriving from the town next door: you come in on its side of town, in the same vehicle you left in
function handleArrive() {
  const from = params.get('from'), vt = params.get('veh'); if (!from) return;
  try { history.replaceState(null, '', location.pathname + '?town=' + town.id); } catch { }
  const hw = W.highways?.find(x => x.id === from), spd = +params.get('spd') || 0;
  if (hw) { const u = Math.max(30, hw.total - 150), a = hw.at(u); const lane = hw.road.hw * 0.5; me.pos.set(a.x - a.dz * lane, 0, a.z + a.dx * lane); me.yaw = Math.atan2(-a.dx, -a.dz); me.char?.position.copy(me.pos); cam.yaw = me.yaw + Math.PI;
    if (vt && VEHICLES[vt]) setTimeout(() => { const v = spawnOwnVehicle(vt); if (v && spd) v.speed = Math.min(spd, 22); }, 300);
    setTimeout(() => toast(`🛣️ ${hw.ml} ഭാഗത്ത് നിന്ന് • ${town.ml}`), 900); return; }
  const n = NEIGH.find(x => x.id === from); if (n) { const R = (n.edge || edgeR) * 0.95; const q = W.roadDist(Math.sin(n.ang) * R, Math.cos(n.ang) * R); if (q.road) { me.pos.set(q.cx, 0, q.cz); me.yaw = Math.atan2(-q.cx, -q.cz); collide(me.pos, 0.4); me.char?.position.copy(me.pos); cam.yaw = me.yaw + Math.PI; } }
  if (vt && VEHICLES[vt]) setTimeout(() => spawnOwnVehicle(vt), 300);
  if (n) setTimeout(() => toast(`${KTOWNS.find(k => k.id === from)?.ml || ''} ഭാഗത്ത് നിന്ന് എത്തി`), 900);
}

// ================= SKY VIEW: zoom out over the town, tap a place to go there =================
const sky = { on: false, x: 0, z: 0, h: 520, fly: null, sel: null, tags: [] };
function setupSky() {
  const box = $('skyTags'); box.innerHTML = '';
  // only the main places (bus stand, junctions, bridges, hospital, cinema, view point…), never shop names:
  // tap one and you fly straight down into it
  const add = (p, cls) => { const d = document.createElement('div'); d.className = 'stag ' + cls; d.textContent = p.ml; d.onclick = e => { e.stopPropagation(); skyPick(p); }; box.appendChild(d); sky.tags.push({ el: d, p, pri: cls === 'town' ? 3 : p.pri || 1 }); };
  const main = { bus: 3, depot: 2, cinema: 1, view: 2, civic: 2, big: 2, arch: 2, green: 1 };
  W.places.forEach(p => { if (main[p.kind]) add({ ml: p.ml.split('•')[0].trim(), x: p.x, z: p.z, id: p.id, pri: main[p.kind] }, 'big'); });
  // ponds and paddy fields too, so you can pick one and go straight there
  (W.country?.ponds || []).forEach(p => add({ ml: '🏞️ കുളം', x: p.x, z: p.z, free: 'pond', pri: 0.6 }, 'pond'));
  (W.country?.fields || []).filter(f => f.c).slice(0, 8).forEach(f => add({ ml: '🌾 പാടം', x: f.c[0], z: f.c[1], free: 'field', pri: 0.5 }, 'field'));
  $('skyKerala').onclick = () => { exitSky(); openKeralaReal({ inGame: true }); };
  $('skyClose').onclick = exitSky; $('skyMe').onclick = () => { const p = myXZ(); sky.x = p.x; sky.z = p.z; };
}
const myXZ = () => me.veh ? { x: me.veh.x, z: me.veh.z } : me.pos;
function enterSky(h0) {
  if (sky.on || me.room || me.race) { if (me.room) toast('ആദ്യം കടയിൽ നിന്ന് പുറത്തിറങ്ങൂ'); return; }
  closePanel(); const p = myXZ(); sky.on = true; sky.x = p.x; sky.z = p.z; sky.h = h0 || 520; sky.fly = null; sky.sel = null;
  sky.from = { t: 0, x: camera.position.x, y: camera.position.y, z: camera.position.z, lx: p.x, lz: p.z };
  // the overview has no walking or driving: let go of the joystick, pedals and steering so nothing keeps moving underneath
  Object.assign(input, { x: 0, y: 0, run: false, gas: 0, brake: 0, sl: 0, sr: 0 }); input.keys.clear(); $('joy').classList.remove('on'); $('joy').style.display = ''; skyPeople();
  camera.far = 6000; camera.updateProjectionMatrix(); document.body.classList.add('sky'); offerSprites.forEach(o => o.visible = false); $('skyPop').classList.add('hidden');
  if (me.veh) me.veh.speed = 0;
}
function exitSky() { sky.on = false; $('skyPeople').innerHTML = ''; sky.ppl = []; offerSprites.forEach(o => o.visible = true); camera.far = 2200; camera.updateProjectionMatrix(); document.body.classList.remove('sky'); $('skyPop').classList.add('hidden'); }
function skyPan(dx, dy) { const k = sky.h / innerHeight * 1.15; sky.x -= dx * k; sky.z -= dy * k; const b = W.bounds; sky.x = clamp(sky.x, b.minX, b.maxX); sky.z = clamp(sky.z, b.minZ, b.maxZ); }
function skyZoom(k) { sky.h = clamp(sky.h * k, 120, 1400); } // the map stays open until ✕ or back
function skyCam() {
  const tx = sky.x, ty = sky.h, tz = sky.z + sky.h * 0.35;
  if (sky.from) { // fly smoothly up from where the camera was into the overview
    const f = sky.from; f.t = Math.min(1, f.t + 1 / 40); const e = f.t * f.t * (3 - 2 * f.t);
    camera.position.set(f.x + (tx - f.x) * e, f.y + (ty - f.y) * e, f.z + (tz - f.z) * e); const lx = f.lx + (sky.x - f.lx) * e, lz = f.lz + (sky.z - f.lz) * e; camera.lookAt(lx, 0, lz);
    if (f.t >= 1) sky.from = null; return;
  }
  camera.position.set(tx, ty, tz); camera.lookAt(sky.x, 0, sky.z);
}
const _ray = new THREE.Raycaster(), _ndc = new THREE.Vector2(), _plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), _hit = new THREE.Vector3();
function skyTap(cx, cy) {
  _ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); _ray.setFromCamera(_ndc, camera); if (!_ray.ray.intersectPlane(_plane, _hit)) return;
  let best = null, bd = sky.h * 0.06; for (const t of sky.tags) { const d = Math.hypot(t.p.x - _hit.x, t.p.z - _hit.z); if (d < bd) { bd = d; best = t.p; } }
  if (best) { skyPick(best); return; }
  const C = W.country, x = _hit.x, z = _hit.z;
  const pond = C?.inPond?.(x, z, 14), field = !pond && C?.plotAt?.(x, z);
  skyPick({ ml: describeAt(x, z), x, z, free: pond ? 'pond' : field ? 'field' : 'spot' });
}
function describeAt(x, z) {
  const C = W.country; const pond = C?.inPond?.(x, z, 14), field = !pond && C?.plotAt?.(x, z);
  return pond ? '🏞️ കുളം' : field ? '🌾 പാടം' : W.inRiver(x, z) ? '🌊 ' + (W.rivers.find(r => r.segs.some(sg => { const k = clamp((x - sg.ax) * sg.dx + (z - sg.az) * sg.dz, 0, sg.L); return Math.hypot(sg.ax + sg.dx * k - x, sg.az + sg.dz * k - z) < r.hw; }))?.ml || 'പുഴയോരം') : W.roadDist(x, z).road?.ml || 'ഈ സ്ഥലം';
}
// the real map (MapLibre on OpenStreetMap with real hills). The town on it is the game's own, so a tap lands right there.
// If the phone can't show it, the old 3D overview opens instead.
function townOrigin(id) { return (KTOWNS.find(t => t.id === id) || SPOTS.find(t => t.id === id))?.at || null; }
function mapSpots() { return SPOTS.map(s => ({ ...s, icon: SPOT_ICON[s.type] || '📍' })); }
function openTownMap() {
  if (!W || !town || me.race) return; if (me.room) { toast('ആദ്യം കടയിൽ നിന്ന് പുറത്തിറങ്ങൂ'); return; }
  const origin = townOrigin(town.id); if (!origin) { enterSky(); return; }
  closePanel(); if (sky.on) exitSky(); Object.assign(input, { x: 0, y: 0, run: false, gas: 0, brake: 0, sl: 0, sr: 0 }); input.keys.clear(); if (me.veh) me.veh.speed = 0;
  const ppl = []; for (const r of remotes.values()) if (!r.room) ppl.push({ x: r.group.position.x, z: r.group.position.z, n: r.n || '', img: r.img?.src || '' });
  openRealMap({ mode: 'town', origin, W, me: myXZ(), townId: town.id, townMl: town.ml, spots: mapSpots(), people: ppl, homes: Veedu?.marks() || [], esc, inVehicle: !!(me.veh || me.bus),
    describe: describeAt, onLand: (x, z, name, exact) => fade('⬇️ ' + name, 500, () => arrive({ x, z, name, exact })),
    onWalk: (x, z, name) => startAuto(x, z, name), onWay: (x, z, name) => setWaypoint(x, z, name), onTown: id => goTown(id), fallback: () => enterSky() });
}
function openKeralaReal({ inGame, home, onTown, fallback } = {}) {
  const g = inGame && W && town; const origin = g ? townOrigin(town.id) : null;
  openRealMap({ mode: 'kerala', origin, W: g ? W : null, me: g ? myXZ() : null, townId: g ? town.id : home, townMl: g ? town.ml : '', spots: mapSpots(), esc,
    describe: g ? describeAt : null, onLand: (x, z, name, exact) => fade('⬇️ ' + name, 500, () => arrive({ x, z, name, exact })), onWalk: g ? (x, z, name) => startAuto(x, z, name) : null, onWay: (x, z, name) => setWaypoint(x, z, name),
    onTown: onTown || (id => goTown(id)), fallback: fallback || (() => openKeralaMap({ current: town?.id, home: homeId(), esc, spots: SPOTS, onPick: id => goTown(id) })) });
}
function skyPick(p) {
  sky.sel = p; const pop = $('skyPop'); const d = Math.hypot(p.x - myXZ().x, p.z - myXZ().z);
  if (p.town) { pop.innerHTML = `<b>➜ ${esc(p.ml)}</b><small>${p.km} കി.മീ അകലെ • അടുത്ത ടൗൺ</small><div><button id="spTown">അങ്ങോട്ട് പോകാം 🚌</button></div>`; pop.classList.remove('hidden'); $('spTown').onclick = () => goTown(p.town); return; }
  const walk = !me.veh && !me.bus && d < 1500;
  pop.innerHTML = `<b>${esc(p.ml)}</b><small>${fmtD(d)} ദൂരം</small><div><button id="spGo">ഇവിടെ എത്താം ⬇️</button>${walk ? '<button id="spWalk">നടന്ന് പോകാം 🚶</button>' : ''}<button id="spWay">വഴി കാണിക്കൂ 🧭</button>${p.id || p.free === 'pond' || p.free === 'field' ? '' : '<button id="spMine">ഇവിടെ എന്റെ കട 🏪</button>'}</div>`;
  pop.classList.remove('hidden');
  $('spGo').onclick = () => skyGo(p.x, p.z, p.ml, !p.id); $('spWay').onclick = () => { setWaypoint(p.x, p.z, p.ml); exitSky(); };
  const sw = $('spWalk'); if (sw) sw.onclick = () => { $('skyPop').classList.add('hidden'); exitSky(); startAuto(p.x, p.z, p.ml); };
  const sm = $('spMine'); if (sm) sm.onclick = () => myShopHere(p.x, p.z);
}
// walk by yourself to a spot picked on the map; touching the joystick (or ✕) stops it. If the way is blocked it hops you there
function startAuto(x, z, name) { me.auto = { x, z, name, t: 0, best: 1e9, stuck: 0 }; setWaypoint(x, z, name); $('autoHud').classList.remove('hidden'); cam.lastDrag = 0; }
function stopAuto() { if (!me.auto) return; me.auto = null; $('autoHud').classList.add('hidden'); clearWaypoint(); }
// put you exactly on a spot you picked (next to the pond, in the field…), never in the water or inside a wall
function landAt(x, z, name) {
  Rides?.forceExit();
  if (me.room) dropRoom(); if (me.bus) leaveBus();
  if (me.veh) { const rp = roadPlace(x, z, me.veh.yaw) || { x, z, yaw: me.veh.yaw }; Object.assign(me.veh, { x: rp.x, z: rp.z, yaw: rp.yaw, speed: 0 }); placeVeh(me.veh); cam.yaw = rp.yaw + Math.PI; return; }
  const q = W.roadDist(x, z); let px = x, pz = z; const wet = (a, b) => blockedByWater(a, b) || W.country?.inPond?.(a, b, 0.6);
  if (wet(px, pz)) { const dx = q.cx - px, dz = q.cz - pz, L = Math.hypot(dx, dz) || 1; for (let k = 0; k < 400 && wet(px, pz); k++) { px += dx / L * 0.8; pz += dz / L * 0.8; } }
  me.pos.set(px, 0, pz); collide(me.pos, 0.4); const fx = x - me.pos.x, fz = z - me.pos.z; me.yaw = Math.hypot(fx, fz) > 0.5 ? Math.atan2(fx, fz) : me.yaw; cam.yaw = me.yaw + Math.PI; me.char?.position.copy(me.pos);
  if (name) toast(name + ' എത്തി');
}
// fly down to the place, then stand by the road in front of it (or park your vehicle there)
function skyGo(x, z, name, exact) {
  $('skyPop').classList.add('hidden'); sky.fly = { t: 0, x0: sky.x, z0: sky.z, h0: sky.h, x, z, name, exact };
}
function skyFlyStep(dt) {
  const f = sky.fly; f.t = Math.min(1, f.t + dt / 1.6); const e = f.t * f.t * (3 - 2 * f.t);
  sky.x = f.x0 + (f.x - f.x0) * e; sky.z = f.z0 + (f.z - f.z0) * e; sky.h = f.h0 + (30 - f.h0) * e;
  if (f.t >= 1) { sky.fly = null; exitSky(); arrive(f); }
}
function arrive(f) {
  {
    if (f.exact && !me.veh) { landAt(f.x, f.z, f.name); return; }
    if (me.veh) { const rp = roadPlace(f.x, f.z, me.veh.yaw) || { x: f.x, z: f.z, yaw: me.veh.yaw }; Object.assign(me.veh, { x: rp.x, z: rp.z, yaw: rp.yaw, speed: 0 }); placeVeh(me.veh); cam.yaw = rp.yaw + Math.PI; }
    else if (me.bus) { leaveBus(); }
    if (!me.veh) { const q = W.roadDist(f.x, f.z); const dx = f.x - q.cx, dz = f.z - q.cz, L = Math.hypot(dx, dz) || 1; const k = q.road ? Math.min(L, q.road.hw + 2.5) : 0; me.pos.set(q.cx + dx / L * k, 0, q.cz + dz / L * k); collide(me.pos, 0.4); me.yaw = Math.atan2(dx, dz); cam.yaw = me.yaw + Math.PI; }
    toast((f.name || '') + ' എത്തി');
    const vp = W.places.find(p => p.id === 'viewpoint'); if (vp && Math.hypot(vp.x - f.x, vp.z - f.z) < 60) mission('view');
  }
}
// everyone in this place shows on the overview as a face with their name; tap one to go next to them
function skyPeople() {
  const box = $('skyPeople'); box.innerHTML = ''; sky.ppl = [];
  for (const r of remotes.values()) {
    if (r.room) continue; const el = document.createElement('div'); el.className = 'sppl';
    el.innerHTML = `<img src="${esc(r.img.src)}"><span data-notr>${esc(r.n || '')}</span>`; el.onclick = ev => { ev.stopPropagation(); skyPickPerson(r); };
    box.appendChild(el); sky.ppl.push({ r, el });
  }
  const n = sky.ppl.length; $('skyCount').textContent = n ? '👥 ' + n : ''; $('skyCount').classList.toggle('hidden', !n);
}
function skyPickPerson(r) {
  const gp = r.group.position, d = Math.hypot(gp.x - myXZ().x, gp.z - myXZ().z), pop = $('skyPop'); sky.sel = null;
  const walk = !me.veh && !me.bus && d < 1500;
  pop.innerHTML = `<b data-notr>👤 ${esc(r.n || '')}</b><small>${fmtD(d)} ദൂരം</small><div><button id="spPer">അടുത്തേക്ക് പോകാം ⬇️</button>${walk ? '<button id="spPerW">നടന്ന് പോകാം 🚶</button>' : ''}<button id="spPerC">${People?.isFriend(r.pk) ? '⭐' : '☆'} കൂട്ടുകാർ</button></div>`;
  pop.classList.remove('hidden');
  const near = () => { const a = Math.random() * Math.PI * 2; return { x: r.group.position.x + Math.sin(a) * 3, z: r.group.position.z + Math.cos(a) * 3 }; };
  $('spPer').onclick = () => { const q = near(); skyGo(q.x, q.z, r.n || '', true); };
  $('spPerC').onclick = () => { if (!r.pk) { toast('ഒരു നിമിഷം കഴിഞ്ഞ് നോക്കൂ'); return; } People?.toggleFriend({ pk: r.pk, n: r.n || '', home: r.hm || '' }); skyPickPerson(r); };
  const w = $('spPerW'); if (w) w.onclick = () => { const q = near(); $('skyPop').classList.add('hidden'); exitSky(); startAuto(q.x, q.z, r.n || ''); };
}
function updateSkyPeople() {
  if (!sky.on || !sky.ppl) return; const v3 = new THREE.Vector3(), w = innerWidth, h = innerHeight;
  if (sky.ppl.length !== [...remotes.values()].filter(r => !r.room).length) { skyPeople(); }
  for (const { r, el } of sky.ppl) {
    const gp = r.group.position; v3.set(gp.x, 0, gp.z).project(camera);
    if (v3.z > 1 || Math.abs(v3.x) > 1.05 || Math.abs(v3.y) > 1.05) { el.style.display = 'none'; continue; }
    el.style.display = ''; el.style.transform = `translate(${(v3.x * 0.5 + 0.5) * w}px,${(-v3.y * 0.5 + 0.5) * h}px) translate(-50%,-100%)`;
  }
}
function updateSkyTags() {
  const v3 = new THREE.Vector3(); const w = innerWidth, h = innerHeight; const placed = [];
  // most important first; a name that would sit on top of another one is left out
  const order = sky.tags.slice().sort((a, b) => b.pri - a.pri);
  for (const t of order) {
    v3.set(t.p.x, 0, t.p.z).project(camera); if (v3.z > 1 || Math.abs(v3.x) > 1.05 || Math.abs(v3.y) > 1.05) { t.el.style.display = 'none'; continue; }
    const x = (v3.x * 0.5 + 0.5) * w, y = (-v3.y * 0.5 + 0.5) * h; const hw = Math.min(140, 9 * t.p.ml.length + 24) / 2;
    if (placed.some(q => Math.abs(q.x - x) < q.hw + hw + 6 && Math.abs(q.y - y) < 34)) { t.el.style.display = 'none'; continue; }
    placed.push({ x, y, hw }); t.el.style.display = ''; t.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
  }
  const me3 = myXZ(); v3.set(me3.x, 0, me3.z).project(camera); const mk = $('skyMeDot'); mk.style.transform = `translate(${(v3.x * 0.5 + 0.5) * w}px,${(-v3.y * 0.5 + 0.5) * h}px) translate(-50%,-50%)`;
}
// a shop owner can add their shop: from the ➕ button (where they stand), the menu, the sky map,
// or by long-pressing an empty spot, or claim a shop that is already in the game ("ഇത് എന്റെ കടയാണ്").
// The details go, sealed, to the Creator Kerala dashboard; only after approval does the shop change for everyone.
const MS_TYPES = [['hotel', 'ഹോട്ടൽ'], ['thattukada', 'തട്ടുകട'], ['tea', 'ചായക്കട'], ['bakery', 'ബേക്കറി'], ['restaurant', 'റെസ്റ്റോറന്റ്'], ['juice', 'ജ്യൂസ് / കൂൾബാർ'], ['textile', 'തുണിക്കട'], ['mobile', 'മൊബൈൽ ഷോപ്പ്'], ['medical', 'മെഡിക്കൽ സ്റ്റോർ'], ['super', 'സൂപ്പർ മാർക്കറ്റ്'], ['jewellery', 'ജ്വല്ലറി'], ['hardware', 'ഹാർഡ്‌വെയർ'], ['electrical', 'ഇലക്ട്രിക്കൽസ്'], ['footwear', 'ഫൂട്ട്‌വെയർ'], ['fancy', 'ഫാൻസി സ്റ്റോർ'], ['barber', 'ബാർബർ / ബ്യൂട്ടി പാർലർ'], ['studio', 'സ്റ്റുഡിയോ'], ['media', 'ഓഫീസ് / സർവീസ്'], ['other', 'മറ്റുള്ളവ']];
let myShopPin = null, myShopGhost = null;
function myShopSaved() { try { return JSON.parse(localStorage.getItem('nv_myshop') || 'null'); } catch { return null; } }
function showMyShopGhost() {
  const m = myShopSaved(); if (myShopGhost) { scene.remove(myShopGhost); myShopGhost = null; } if (!m || m.status !== 'pending' || m.shop) return;
  myShopGhost = labelSprite('🏪 ' + m.name + ' • പരിശോധനയിൽ', 'rgba(255,255,255,.92)', '#3a3a3a');
  myShopGhost.scale.set(9, 2.25, 1); myShopGhost.position.set(m.x, 5.2, m.z); scene.add(myShopGhost);
}
function placePin(x, z) {
  if (!myShopPin) { myShopPin = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 30, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#2ec4b6', transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide })); scene.add(myShopPin); }
  myShopPin.position.set(x, 15, z); myShopPin.visible = true;
}
// long-press on the ground while walking: add my shop at that spot
function longPressAt(cx, cy) {
  if (sky.on || me.veh || me.room || me.race || !$('panel').classList.contains('hidden')) return;
  _ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); _ray.setFromCamera(_ndc, camera);
  if (!_ray.ray.intersectPlane(_plane, _hit)) return;
  const x = _hit.x, z = _hit.z; navigator.vibrate?.(25);
  const q = W.roadDist(x, z); if (q.road && q.d < 0.5) { toast('ഇത് റോഡാണ്. റോഡിന്റെ സൈഡിലുള്ള സ്ഥലത്ത് അമർത്തിപ്പിടിക്കൂ'); return; }
  if (W.inRiver(x, z)) { toast('ഇത് പുഴയാണ് 🙂'); return; }
  myShopHere(x, z, 'press');
}
function photoData(file, maxChars = 30000) {
  return new Promise(res => {
    const im = new Image(); im.onload = () => {
      let side = 520, q = 0.7, out = '';
      for (let k = 0; k < 8; k++) {
        const c = document.createElement('canvas'), f = Math.min(1, side / Math.max(im.width, im.height)); c.width = Math.round(im.width * f); c.height = Math.round(im.height * f);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); out = c.toDataURL('image/jpeg', q); if (out.length <= maxChars) break; side *= 0.82; q = Math.max(0.45, q - 0.06);
      }
      res(out.length <= maxChars ? out : '');
    };
    im.onerror = () => res(''); im.src = URL.createObjectURL(file);
  });
}
function myShopHere(x, z, how, claim) {
  const p = x === undefined ? myXZ() : { x, z }; const [lat, lon] = toLatLon(p.x, p.z);
  placePin(p.x, p.z);
  const prev = myShopSaved();
  if (prev?.req && prev.status === 'pending' && !claim) { ownerPanel(); return; }
  const near = claim || W.shops.filter(s => !s.mine && Math.hypot(s.x - p.x, s.z - p.z) < 10).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
  const where = claim ? 'ഗെയിമിലുള്ള ഈ കട' : how === 'press' ? 'നിങ്ങൾ അമർത്തിയ സ്ഥലം' : x === undefined ? 'നിങ്ങൾ ഇപ്പോൾ നിൽക്കുന്ന സ്ഥലം' : 'മാപ്പിൽ തൊട്ട സ്ഥലം';
  const ready = !!ADMIN_PK;
  openPanel(`<h2>${claim ? '🏪 ഇത് എന്റെ കടയാണ്' : '➕ എന്റെ കട ചേർക്കാം'}</h2>
  <div class="msStep"><b>1</b><div><div>സ്ഥലം: ${where} <span class="muted small">(നീല തൂൺ)</span></div>${claim ? `<div class="muted small">ഇപ്പോഴത്തെ പേര്: ${esc(shopNm(claim))}</div>` : `<div class="muted small">വേറെ സ്ഥലമാണെങ്കിൽ: ഇത് അടച്ച്, നിലത്ത് ആ സ്ഥലത്ത് വിരൽ അമർത്തിപ്പിടിക്കൂ. അല്ലെങ്കിൽ 🗺️ മാപ്പിൽ തൊടൂ.</div>${near ? `<div class="muted small">അടുത്തുള്ള കട: ${esc(shopNm(near))}. അത് നിങ്ങളുടേതാണെങ്കിൽ ആ കടയിൽ തൊട്ട് "ഇത് എന്റെ കടയാണ്" അമർത്തൂ.</div>` : ''}`}</div></div>
  <div class="msStep"><b>2</b><div class="grow"><input id="msName" class="msIn" maxlength="40" placeholder="കടയുടെ ശരിയായ പേര്" value="${esc(claim ? shopNm(claim) : prev?.name || '')}">${claim ? '' : `<select id="msType" class="msIn">${MS_TYPES.map(([k, ml]) => `<option value="${k}"${prev?.type === k ? ' selected' : ''}>${ml}</option>`).join('')}</select>`}</div></div>
  <div class="msStep"><b>3</b><div class="grow"><input id="msOwner" class="msIn" maxlength="40" placeholder="ഉടമയുടെ പേര്" value="${esc(prev?.ownerName || profile.n || '')}"><input id="msPhone" class="msIn" type="tel" inputmode="tel" maxlength="16" placeholder="ഫോൺ നമ്പർ (ഉറപ്പാക്കാൻ മാത്രം)" value="${esc(prev?.phone || '')}"><div class="muted small">ഫോൺ നമ്പർ ക്രിയേറ്റർ കേരളക്ക് മാത്രമേ കാണൂ. ഗെയിമിൽ ആർക്കും കാണില്ല.</div></div></div>
  <div class="msStep"><b>4</b><div class="grow"><label class="msPhoto"><input id="msPhoto" type="file" accept="image/*" hidden><span id="msPhotoTxt">📷 ബോർഡിന്റെ ഫോട്ടോ എടുക്കാം</span></label><img id="msPrev" class="hidden"></div></div>
  <label class="msChk"><input id="msOk" type="checkbox"> ഞാനാണ് ഈ കടയുടെ ഉടമ (അല്ലെങ്കിൽ ഉടമ പറഞ്ഞിട്ടാണ് അയക്കുന്നത്)</label>
  <button id="msSend" class="msSend">ക്രിയേറ്റർ കേരളക്ക് അയക്കാം ✔️</button>
  <div class="muted small">ക്രിയേറ്റർ കേരള നോക്കി ഉറപ്പാക്കിയാൽ കട എല്ലാവർക്കും ഗെയിമിൽ കാണാം, നിങ്ങൾക്ക് തന്നെ ഓഫറുകൾ ഇടാം. അതുവരെ നിങ്ങൾക്ക് മാത്രം "പരിശോധനയിൽ" എന്ന് കാണും.</div>
  ${ready ? '' : '<div class="muted small">കട ചേർക്കൽ ഉടൻ തുടങ്ങും. ഇപ്പോൾ അയക്കാൻ പറ്റില്ല.</div>'}`);
  let photo = '';
  $('msPhoto').onchange = async e => {
    const f = e.target.files?.[0]; if (!f) return; $('msPhotoTxt').textContent = 'ഫോട്ടോ ഒരുക്കുന്നു…';
    photo = await photoData(f); if (!photo) { $('msPhotoTxt').textContent = '📷 ഈ ഫോട്ടോ പറ്റിയില്ല, വേറെ എടുക്കൂ'; return; }
    const im = $('msPrev'); im.src = photo; im.classList.remove('hidden'); $('msPhotoTxt').textContent = '📷 ഫോട്ടോ മാറ്റാം';
  };
  $('msSend').onclick = async () => {
    const name = $('msName').value.trim(), ownerName = $('msOwner').value.trim(), phone = $('msPhone').value.replace(/[^\d+]/g, '');
    const type = claim ? (claim.cat || '') : $('msType').value;
    if (!name) { $('msName').focus(); toast('കടയുടെ പേര് എഴുതൂ'); return; }
    if (!ownerName) { $('msOwner').focus(); toast('ഉടമയുടെ പേര് എഴുതൂ'); return; }
    if (phone.replace(/\D/g, '').length < 10) { $('msPhone').focus(); toast('ശരിയായ ഫോൺ നമ്പർ എഴുതൂ'); return; }
    if (!photo) { toast('ബോർഡിന്റെ ഫോട്ടോ ചേർക്കൂ 📷'); return; }
    if (!$('msOk').checked) { toast('നിങ്ങളുടെ കടയാണെന്ന് ടിക്ക് ചെയ്യൂ'); return; }
    if (!ready) { toast('കട ചേർക്കൽ ഉടൻ തുടങ്ങും 🙂'); return; }
    const btn = $('msSend'); btn.disabled = true; btn.textContent = 'അയക്കുന്നു…';
    const req = { town: town.id, name, type, shop: claim ? claim.id : '', was: claim ? shopNm(claim) : '', lat: +lat.toFixed(6), lon: +lon.toFixed(6), ownerName, phone, photo, game: profile.n || '' };
    const id = await Net.submitRequest(ACC, ADMIN_PK, req);
    if (!id) { btn.disabled = false; btn.textContent = 'ക്രിയേറ്റർ കേരളക്ക് അയക്കാം ✔️'; toast('നെറ്റ് കിട്ടിയില്ല. ഒന്നുകൂടി നോക്കൂ'); return; }
    localStorage.setItem('nv_myshop', JSON.stringify({ req: id, status: 'pending', name, type, shop: req.shop, x: p.x, z: p.z, ownerName, phone, at: Date.now() }));
    showMyShopGhost(); sfx.win?.(); closePanel(); toast('✔️ അയച്ചു. ക്രിയേറ്റർ കേരള ഉറപ്പാക്കിയാൽ ഗെയിമിൽ കാണിക്കും');
  };
}

// ================= WAYPOINT =================
let wpBeam = null;
function setWaypoint(x, z, name) {
  me.wp = { x, z, name };
  if (!wpBeam) { wpBeam = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 60, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#ffc93c', transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide })); scene.add(wpBeam); }
  wpBeam.position.set(x, 30, z); wpBeam.visible = true; $('wpHud').classList.remove('hidden'); updateWp();
}
function clearWaypoint() { me.wp = null; if (wpBeam) wpBeam.visible = false; $('wpHud').classList.add('hidden'); }
function updateWp() {
  if (!me.wp) return; const p = myXZ(); const d = Math.hypot(me.wp.x - p.x, me.wp.z - p.z);
  $('wpTxt').textContent = me.wp.name + ' • ' + fmtD(d);
  if (!me.job && d < 14) { toast(me.wp.name + ' എത്തി ✔️'); clearWaypoint(); }
}

// ================= JOBS: auto fares and food delivery =================
function jobPanel() { Work.panel(); }
function oldJobPanel() {
  if (me.job) { openPanel(`<h2>💼 ജോലി</h2><p>${esc(jobText())}</p><div class="list"><button id="jStop"><span>ജോലി നിർത്താം</span><b>✖️</b></button></div>`); $('jStop').onclick = () => { endJob(); closePanel(); }; return; }
  openPanel(`<h2>💼 ജോലി ചെയ്ത് കോയിൻ നേടാം</h2><div class="list"><button id="jAuto"><span>🛺 ഓട്ടോ ഓട്ടം: യാത്രക്കാരനെ എത്തിക്കാം</span><b>₹</b></button><button id="jDel"><span>🏍️ ഫുഡ് ഡെലിവറി: ഹോട്ടലിൽ നിന്ന് വീട്ടിലേക്ക്</span><b>₹</b></button></div>`);
  $('jAuto').onclick = () => { closePanel(); startJob('auto'); }; $('jDel').onclick = () => { closePanel(); startJob('deliver'); };
}
function startJob(kind) { Work.start(kind === 'deliver' ? 'deliver' : kind); }
function oldStartJob(kind) {
  const type = kind === 'auto' ? 'auto' : 'bike';
  if (!me.veh || me.veh.type !== type) spawnOwnVehicle(type);
  const p = myXZ(); const pool = W.shops.filter(s => Math.hypot(s.x - p.x, s.z - p.z) > 120 && Math.hypot(s.x - p.x, s.z - p.z) < 700);
  const foodShops = W.shops.filter(s => ['hotel', 'restaurant', 'biriyani', 'fastfood', 'bakery', 'tea'].includes(catOf(s)));
  const A = kind === 'deliver' ? (foodShops.sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0] || pool[0]) : pool[Math.floor(Math.random() * pool.length)];
  if (!A) { toast('ഇപ്പോൾ ജോലി ഇല്ല'); return; }
  const far = W.shops.filter(s => s !== A && Math.hypot(s.x - A.x, s.z - A.z) > 250 && Math.hypot(s.x - A.x, s.z - A.z) < 1200);
  const B = far[Math.floor(Math.random() * far.length)] || W.shops[0];
  me.job = { kind, A, B, stage: 'pick', pax: false, dist: Math.hypot(B.x - A.x, B.z - A.z) };
  setWaypoint(A.x, A.z, A.ml); $('jobHud').classList.remove('hidden'); $('jobHud').textContent = jobText();
  toast(kind === 'auto' ? `യാത്രക്കാരൻ കാത്തുനിൽക്കുന്നു: ${A.ml}` : `ഫുഡ് എടുക്കേണ്ടത്: ${A.ml}`);
}
const jobPay = j => Math.round(j.kind === 'auto' ? 40 + j.dist * 0.08 : 30 + j.dist * 0.06);
function jobText() { const j = me.job; if (!j) return ''; return j.stage === 'pick' ? (j.kind === 'auto' ? '🛺 യാത്രക്കാരനെ എടുക്കാൻ' : '🏍️ ഫുഡ് എടുക്കാൻ') : (j.kind === 'auto' ? `🛺 ഇറക്കാൻ (${jobPay(j)} കോയിൻ)` : `🏍️ എത്തിക്കാൻ (${jobPay(j)} കോയിൻ)`); }
function jobCheck(d) {
  const j = me.job; const slow = !me.veh || Math.abs(me.veh.speed) < 3;
  if (d > 14 || !slow) return;
  if (j.stage === 'pick') { j.stage = 'ride'; j.pax = j.kind === 'auto'; sfx.bell(); toast(j.kind === 'auto' ? 'യാത്രക്കാരൻ കയറി. ' + j.B.ml + 'ലേക്ക്' : 'ഫുഡ് എടുത്തു. ' + j.B.ml + 'ലേക്ക്'); setWaypoint(j.B.x, j.B.z, j.B.ml); }
  else { const pay = jobPay(j); Wallet.add(pay); addPoints(3); updateCoins(); sfx.win(); toast(`എത്തിച്ചു! +${pay} കോയിൻ`); mission(j.kind === 'auto' ? 'auto' : 'deliver'); endJob(); }
  $('jobHud').textContent = jobText();
}
function endJob() { me.job = null; clearWaypoint(); $('jobHud').classList.add('hidden'); }

// ================= TOWN EVENTS: one every 20 minutes, the same for everyone =================
const EV_MS = 20 * 60 * 1000;
const EVENTS = [
  { k: 'race', ml: 'നഗരം ചുറ്റി റേസ്', icon: '🏁' }, { k: 'bus', ml: 'ബസ് സ്റ്റാൻഡിൽ കൂട്ടം കൂടൽ', icon: '🚌', at: 'busstand' },
  { k: 'tea', ml: 'ചായക്കടയിൽ ഒരു ചായ', icon: '☕' }, { k: 'view', ml: 'നോട്ടമല വ്യൂ പോയിന്റിൽ സൂര്യാസ്തമയം', icon: '⛰️', at: 'viewpoint' }, { k: 'cinema', ml: 'ശിവശക്തിയിൽ സിനിമ', icon: '🎬', at: 'shivasakthi' },
];
const evPool = () => EVENTS.filter(e => !e.at || !W || W.places.some(p => p.id === e.at));
const evOf = slot => { const L = evPool(); return L[((slot % L.length) + L.length) % L.length]; };
const evTime = slot => new Date(slot * EV_MS).toLocaleTimeString('ml-IN', { hour: 'numeric', minute: '2-digit' });
function evPlace(ev) {
  if (ev.at) return W.places.find(p => p.id === ev.at);
  if (ev.k === 'tea') { const p = myXZ(); return W.shops.filter(s => catOf(s) === 'tea').sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; }
  return null;
}
function eventPanel() {
  const now = Math.floor(Date.now() / EV_MS); const rows = [now, now + 1, now + 2].map(s => { const e = evOf(s); return `<button data-ev="${s}"><span>${e.icon} ${esc(e.ml)}</span><small class="muted">${s === now ? 'ഇപ്പോൾ' : evTime(s)}</small></button>`; }).join('');
  openPanel(`${townEventsHtml()}<h2>📅 ടൗൺ ഇവന്റുകൾ</h2><p class="muted">ഓരോ 20 മിനിറ്റിലും ഒന്ന്. ചേർന്നാൽ +50 കോയിൻ. കൂട്ടുകാർക്ക് ലിങ്ക് അയച്ചാൽ അവർ നേരെ ഇവന്റിലെത്തും.</p><div class="list">${rows}</div><div class="list"><a id="evWa" class="lrow" target="_blank" rel="noopener"><span>ഇപ്പോഴത്തെ ഇവന്റിലേക്ക് വിളിക്കാം</span><b>💬</b></a></div>`);
  const e = evOf(now); $('evWa').href = 'https://wa.me/?text=' + encodeURIComponent(tr(`${e.icon} ${e.ml}: നാട്ടുവഴിയിൽ ഇപ്പോൾ. വാ! ${GAME_URL}${inviteQ()}&ev=${now}&go=1`));
  bindTownEvents();
  $('panelBody').querySelectorAll('[data-ev]').forEach(b => b.onclick = () => { const s = +b.dataset.ev; if (s !== now) { toast(`തുടങ്ങുന്നത്: ${evTime(s)}`); return; } closePanel(); joinEvent(s); });
}
function joinEvent(slot) {
  const ev = evOf(slot);
  if (!localStorage.getItem('nv_ev_' + slot)) { localStorage.setItem('nv_ev_' + slot, '1'); Wallet.add(50); updateCoins(); mission('event'); toast(`${ev.ml}: ചേർന്നു +50 കോയിൻ`); }
  if (ev.k === 'race') { startRace(town.races[0]); return; }
  const p = evPlace(ev); if (p) { setWaypoint(p.x, p.z, p.ml); toast(p.ml + 'ലേക്ക് വഴി കാണിക്കുന്നു 🧭'); }
}
function handleEventLink() { const ev = params.get('ev'); if (ev && +ev === Math.floor(Date.now() / EV_MS)) setTimeout(() => joinEvent(+ev), 1200); else if (ev) setTimeout(() => toast('ആ ഇവന്റ് കഴിഞ്ഞു. 📅 നോക്കൂ'), 1200); }

// ================= REAL SHOP OFFERS & MANNARKKAD PROGRAMMES =================
// Offers are real deals at real shops: added by Creator Kerala (listings.js), or posted by owners it has approved.
// They are not coin items: the player saves one and shows it at the shop. Each one ends by itself.
const ymd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dateMl = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('ml-IN', { day: 'numeric', month: 'short' }); };
let liveOffers = [], netOffers = [], hiddenOffers = [];
const shopNm = s => (s.ml.includes('•') && s.en) ? s.en : s.ml; // a board that shows a tagline: use the shop's own name
const offerSeen = new Set(); let offerToastT = 0;
const savedOffers = () => { try { return JSON.parse(localStorage.getItem('nv_offers') || '[]'); } catch { return []; } };
const isSaved = id => savedOffers().some(o => o.id === id);
function placeAt(ref) {
  if (Array.isArray(ref)) { const [x, z] = toXZ(ref[0], ref[1]); return { x, z, ml: '' }; }
  const p = W.places.find(q => q.id === ref) || W.shops.find(q => q.id === ref); return p ? { x: p.x, z: p.z, ml: p.ml } : null;
}
const offerBoards = [];
function buildOffers() {
  const today = ymd();
  const mineIds = new Set(ownOffers().map(o => o.id));
  const all = [...OFFERS, ...ownOffers(), ...netOffers.filter(o => !mineIds.has(o.id))].filter(o => !REMOVED.includes(o.id) && !hiddenOffers.includes(o.id));
  liveOffers = all.filter(o => o.from <= today && today <= o.to).map(o => {
    const shopObj = o.shop && W.shops.find(s => s.id === o.shop); if (!shopObj) return null;
    const at = shopObj.door ? { x: shopObj.door[0], z: shopObj.door[1] } : { x: shopObj.x, z: shopObj.z };
    return { ...o, shop: shopObj.id, shopObj, at };
  }).filter(Boolean).sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.own ? 1 : 0) - (a.own ? 1 : 0));
  // a "special offer" board above each shop that has one; the featured slot gets a bigger gold board
  for (const b of offerBoards.splice(0)) { scene.remove(b); const i = offerSprites.indexOf(b); if (i >= 0) offerSprites.splice(i, 1); }
  const done = new Set();
  for (const o of liveOffers) {
    if (done.has(o.shop)) continue; done.add(o.shop);
    const spr = labelSprite(o.featured ? '⭐ സ്പെഷ്യൽ ഓഫർ' : '🏷️ സ്പെഷ്യൽ ഓഫർ', o.featured ? '#ffc93c' : '#ff8c42', '#111');
    const sc = o.featured ? 1.35 : 1; spr.scale.set(7 * sc, 1.75 * sc, 1); spr.position.set(o.at.x, (o.shopObj.h || 6) + 4.5, o.at.z); spr.userData.bob = Math.random() * 6; scene.add(spr); offerSprites.push(spr); offerBoards.push(spr);
  }
}
function setupOffers() {
  buildOffers(); showMyShopGhost(); loadNetOffers(); setInterval(loadNetOffers, 5 * 60000); pollRain(); setInterval(pollRain, 90000);
  // today's programmes: a sign, a light beam and a small crowd at the place
  todaysEvents().forEach((e, k) => {
    if (!e.at) return; const spr = labelSprite(`${e.icon || '🎉'} ${e.title} • ${e.time || ''}`, '#ff4fa3', '#fff'); spr.scale.set(12, 1.8, 1); spr.position.set(e.at.x, 10, e.at.z); scene.add(spr); offerSprites.push(spr);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + k, r = 5 + (i % 3) * 1.6; const c = makeCharacter(npcLook(i * 5 + 3 + k)); c.position.set(e.at.x + Math.cos(a) * r, 0, e.at.z + Math.sin(a) * r); c.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); animateCharacter(c, 0, 0, false); scene.add(c); }
  });
  checkReminders(); setInterval(checkReminders, 60000);
}
const offerSprites = [];
function labelSprite(text, bg, fg) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
  g.font = '700 54px "Anek Malayalam", sans-serif'; const w = Math.min(500, g.measureText(text).width + 60);
  g.fillStyle = bg; g.beginPath(); g.roundRect((512 - w) / 2, 10, w, 108, 54); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 5; g.stroke();
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 66, 470);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: true, transparent: true }));
}
// near a shop with an offer, and walking, stopped or rolling slowly: show the offer card once
function checkOffers() {
  if (sky.on || me.room || me.race || !liveOffers.length) return;
  if (offerToastT && performance.now() > offerToastT) hideOfferToast();
  const fast = me.veh && Math.abs(me.veh.speed) > 2.8; if (fast) return;
  const p = myXZ(); let best = null, bd = me.veh ? 22 : 16;
  for (const o of liveOffers) { const d = Math.hypot(o.at.x - p.x, o.at.z - p.z); if (d < bd && !offerSeen.has(o.id)) { bd = d; best = o; } }
  if (best) { offerSeen.add(best.id); showOfferToast(best); }
}
function offerLine(o) { return `${esc(o.title)}${o.price ? ` <b class="price">${esc(o.price)}</b>` : ''}`; }
// ---- approved shop owners post their own offers ----
// Approval comes from the Creator Kerala dashboard (a signed decision). An owner's offer is signed by the owner's
// own account; players show it only if that account is the approved owner of that very shop.
function ownOffers() { const o = myOwned(); if (!o) return []; try { return JSON.parse(localStorage.getItem('nv_myoffers') || '[]').filter(x => x.shop === o.id && !x.del); } catch { return []; } }
async function loadNetOffers() {
  if (!ADMIN_PK || !town) return;
  const owners = new Map(approvedShops(town.id).map(d => [d.shop.id || ownShopId(d), d.owner]));
  const [list, hid] = await Promise.all([Net.fetchOffers(town.id), Net.fetchHidden(ADMIN_PK)]);
  netOffers = list.filter(o => o.shop && owners.get(o.shop) === o.by && typeof o.title === 'string' && /^\d{4}-\d\d-\d\d$/.test(o.from) && /^\d{4}-\d\d-\d\d$/.test(o.to))
    .map(o => ({ id: String(o.id).slice(0, 40), shop: o.shop, title: o.title.slice(0, 60), price: String(o.price || '').slice(0, 20), photo: /^data:image\/jpeg;base64,/.test(o.photo || '') ? o.photo : '', from: o.from, to: o.to, own: true }));
  hiddenOffers = hid; buildOffers();
}
function ownerPanel() {
  const o = myOwned(), m = myShopSaved();
  if (!o) {
    const pending = m?.req && m.status === 'pending', no = m?.req && m.status === 'no';
    openPanel(`<h2>🏪 എന്റെ കട</h2>
      ${pending ? `<div class="offer"><div class="grow"><div class="ot">${esc(m.name)} • പരിശോധനയിൽ ⏳</div><div class="muted small">${new Date(m.at).toLocaleDateString('ml-IN', { day: 'numeric', month: 'short' })}ന് അയച്ചു. ക്രിയേറ്റർ കേരള ഉറപ്പാക്കിയാൽ ഇവിടെ ഓഫറുകൾ ഇടാം.</div></div></div>
        <div class="list"><button id="ocChk" class="lrow"><span>ഇപ്പോൾ നോക്കാം</span><b>🔄</b></button><button id="ocAdd" class="lrow"><span>വിവരം മാറ്റി വീണ്ടും അയക്കാം</span><b>✏️</b></button></div>`
      : `<p class="muted">${no ? 'കഴിഞ്ഞ തവണ അയച്ചത് ഉറപ്പാക്കാൻ പറ്റിയില്ല. ശരിയായ വിവരവും ഫോട്ടോയും വെച്ച് വീണ്ടും അയക്കാം.' : 'നിങ്ങളുടെ കട ഗെയിമിൽ ചേർക്കൂ. ക്രിയേറ്റർ കേരള ഉറപ്പാക്കിയാൽ കട എല്ലാവർക്കും കാണാം, ഓഫറുകൾ നിങ്ങൾക്ക് തന്നെ ഇടാം.'}</p>
        <div class="list"><button id="ocAdd" class="lrow"><span>➕ എന്റെ കട ചേർക്കാം</span><b>🏪</b></button></div>
        <p class="muted small">കട ഗെയിമിൽ ഇപ്പോൾ തന്നെ ഉണ്ടെങ്കിൽ: ആ കടയുടെ അടുത്ത് പോയി "ഇത് എന്റെ കടയാണ്" അമർത്തൂ.</p>`}`);
    $('ocAdd').onclick = () => { if (pending) { localStorage.setItem('nv_myshop', JSON.stringify({ ...m, status: 'redo' })); } myShopHere(); };
    const ck = $('ocChk'); if (ck) ck.onclick = async () => { ck.querySelector('span').textContent = 'നോക്കുന്നു…'; await loadDecisions(5000); const n = myShopSaved(); if (n?.status === 'pending') toast('ഇതുവരെ ഉറപ്പാക്കിയിട്ടില്ല. കുറച്ച് കഴിഞ്ഞ് നോക്കൂ'); else if (n?.status === 'ok') toast('✔️ ഉറപ്പായി! ഗെയിം ഒന്ന് റീലോഡ് ചെയ്താൽ കട എല്ലാവർക്കും കാണുന്ന പോലെ വരും'); ownerPanel(); };
    return;
  }
  const today = ymd(), wk = new Date(Date.now() + 7 * 864e5); const to7 = `${wk.getFullYear()}-${String(wk.getMonth() + 1).padStart(2, '0')}-${String(wk.getDate()).padStart(2, '0')}`;
  const mine = ownOffers();
  openPanel(`<h2>🏷️ ${esc(o.n)}: എന്റെ ഓഫറുകൾ</h2><p class="muted small">✔️ ക്രിയേറ്റർ കേരള ഉറപ്പാക്കിയ കട</p>
    <div class="list">${mine.map(x => `<div class="offer"><div class="grow"><div class="ot">${esc(x.title)}${x.price ? ' • ' + esc(x.price) : ''}</div><div class="muted small">${dateMl(x.from)} മുതൽ ${dateMl(x.to)} വരെ${x.to < today ? ' • കഴിഞ്ഞു' : ''}${hiddenOffers.includes(x.id) ? ' • ക്രിയേറ്റർ കേരള എടുത്ത് മാറ്റി' : ''}</div></div><div class="obtn"><button data-del="${x.id}">🗑️ മാറ്റാം</button></div></div>`).join('') || '<p class="muted small">ഇതുവരെ ഓഫറുകൾ ഇട്ടിട്ടില്ല.</p>'}</div>
    <h3>പുതിയ ഓഫർ ഇടാം</h3>
    <input id="ofT" class="msIn" maxlength="60" placeholder="ഓഫർ (ഉദാ: മൊബൈൽ കേസ് എല്ലാം)">
    <input id="ofP" class="msIn" maxlength="20" placeholder="വില (ഉദാ: ₹50) അല്ലെങ്കിൽ 20% കുറവ്">
    <div class="msRow"><label>മുതൽ<input id="ofF" type="date" class="msIn" value="${today}" min="${today}"></label><label>വരെ<input id="ofTo" type="date" class="msIn" value="${to7}" min="${today}"></label></div>
    <label class="msPhoto"><input id="ofPh" type="file" accept="image/*" hidden><span id="ofPhT">📷 ഓഫറിന്റെ ഫോട്ടോ (വേണമെങ്കിൽ)</span></label><img id="ofPrev" class="hidden">
    <label class="msChk"><input id="ofOk" type="checkbox"> ഇത് എന്റെ കടയിലെ യഥാർത്ഥ ഓഫറാണ്</label>
    <button id="ofGo" class="msSend">ഓഫർ ഇടാം 🏷️</button>
    <p class="muted small">ഇട്ട ഉടൻ കടയുടെ മുകളിൽ "സ്പെഷ്യൽ ഓഫർ" ബോർഡ് വരും, അടുത്ത് വരുന്ന എല്ലാവർക്കും ഓഫർ കാർഡും. തെറ്റായ ഓഫറുകൾ ക്രിയേറ്റർ കേരള എടുത്ത് മാറ്റും.</p>`);
  let photo = '';
  $('ofPh').onchange = async e => { const f = e.target.files?.[0]; if (!f) return; photo = await photoData(f, 26000); if (!photo) { toast('ഈ ഫോട്ടോ പറ്റിയില്ല'); return; } $('ofPrev').src = photo; $('ofPrev').classList.remove('hidden'); $('ofPhT').textContent = '📷 ഫോട്ടോ മാറ്റാം'; };
  $('ofGo').onclick = async () => {
    const title = $('ofT').value.trim(), price = $('ofP').value.trim(), from = $('ofF').value || today, to = $('ofTo').value || to7;
    if (!title) { toast('ഓഫർ എന്താണെന്ന് എഴുതൂ'); $('ofT').focus(); return; }
    if (to < from) { toast('തീയതി ശരിയാക്കൂ'); return; }
    if (!$('ofOk').checked) { toast('ഇത് യഥാർത്ഥ ഓഫറാണെന്ന് ടിക്ക് ചെയ്യൂ'); return; }
    const of = { id: 'o-' + ACC.pk.slice(0, 6) + '-' + Date.now().toString(36), shop: o.id, title, price, photo, from, to };
    $('ofGo').disabled = true; $('ofGo').textContent = 'ഇടുന്നു…';
    const ok = await Net.publishOffer(ACC, town.id, of);
    if (!ok) { $('ofGo').disabled = false; $('ofGo').textContent = 'ഓഫർ ഇടാം 🏷️'; toast('നെറ്റ് കിട്ടിയില്ല. ഒന്നുകൂടി നോക്കൂ'); return; }
    const list = JSON.parse(localStorage.getItem('nv_myoffers') || '[]'); list.unshift({ ...of, own: true });
    localStorage.setItem('nv_myoffers', JSON.stringify(list.slice(0, 30))); buildOffers(); sfx.coin(); toast('✔️ ഓഫർ ഇട്ടു. എല്ലാവർക്കും കാണാം'); ownerPanel();
  };
  $('panelBody').querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    const all = JSON.parse(localStorage.getItem('nv_myoffers') || '[]'); const x = all.find(q => q.id === b.dataset.del); if (!x) return;
    b.disabled = true; const ok = await Net.publishOffer(ACC, town.id, { id: x.id, del: true }); if (!ok) { b.disabled = false; toast('നെറ്റ് കിട്ടിയില്ല'); return; }
    localStorage.setItem('nv_myoffers', JSON.stringify(all.filter(q => q.id !== x.id))); netOffers = netOffers.filter(q => q.id !== x.id); buildOffers(); ownerPanel();
  });
}
function showOfferToast(o) {
  const el = $('offerToast'); sfx.bell?.();
  el.className = o.featured ? 'feat' : '';
  el.innerHTML = `<div class="oh"><b>${o.featured ? '⭐' : '🏷️'} സ്പെഷ്യൽ ഓഫർ</b><span class="real">${o.demo ? 'ഡെമോ' : 'കടയിലെ യഥാർത്ഥ ഓഫർ'}</span><button class="ox" id="oX">✕</button></div>
    <div class="os">${esc(shopNm(o.shopObj))}</div>${o.photo ? `<img class="oph" src="${o.photo}">` : ''}<div class="ot">${offerLine(o)}</div><div class="muted small">${dateMl(o.to)} വരെ</div>
    <div class="ob"><button id="oSave" class="primary">${isSaved(o.id) ? '✔️ സേവ് ചെയ്തു' : 'ഓഫർ സേവ് ചെയ്യാം'}</button><button id="oAll">എല്ലാ ഓഫറുകളും</button></div>`;
  $('oX').onclick = hideOfferToast; $('oSave').onclick = () => { saveOffer(o); $('oSave').textContent = '✔️ സേവ് ചെയ്തു'; offerToastT = performance.now() + 2500; };
  $('oAll').onclick = () => { hideOfferToast(); offerPanel(); };
  offerToastT = performance.now() + 14000;
}
function hideOfferToast() { $('offerToast').className = 'hidden'; offerToastT = 0; }
function saveOffer(o) {
  const list = savedOffers(); if (!list.some(x => x.id === o.id)) { list.unshift({ id: o.id, shop: o.shop, shopMl: shopNm(o.shopObj), title: o.title, price: o.price, to: o.to, demo: !!o.demo, at: ymd() }); localStorage.setItem('nv_offers', JSON.stringify(list.slice(0, 60))); }
  sfx.coin(); toast('ഓഫർ സേവ് ചെയ്തു. 🏷️ ഓഫറുകളിൽ കാണാം');
}
function offerCode(id) { let h = 0; for (const c of id + ACC.pid) h = (h * 31 + c.charCodeAt(0)) >>> 0; return 'NV-' + h.toString(36).toUpperCase().slice(0, 6); }
function offerPanel(tab) {
  const today = ymd(); const mine = savedOffers();
  const rows = liveOffers.map(o => `<div class="offer ${o.featured ? 'feat' : ''}"><div class="grow"><div class="os">${o.featured ? '⭐ ' : ''}${esc(shopNm(o.shopObj))}${o.demo ? ' <span class="real">ഡെമോ</span>' : ''}</div><div class="ot">${offerLine(o)}</div><div class="muted small">${dateMl(o.to)} വരെ</div></div>
    <div class="obtn"><button data-save="${o.id}">${isSaved(o.id) ? '✔️' : 'സേവ്'}</button><button data-go="${o.id}">🧭 വഴി</button></div></div>`).join('') || '<p class="muted">ഇപ്പോൾ ഓഫറുകൾ ഒന്നുമില്ല.</p>';
  const saved = mine.map(o => `<button class="lrow" data-show="${o.id}"><span>${esc(o.shopMl)}: ${esc(o.title)}${o.price ? ' • ' + esc(o.price) : ''}</span><small class="muted">${o.to < today ? 'കാലാവധി കഴിഞ്ഞു' : dateMl(o.to) + ' വരെ'}</small></button>`).join('');
  openPanel(`<h2>🏷️ മണ്ണാർക്കാട്ടിലെ ഓഫറുകൾ</h2><p class="muted small">ഇത് കടകളിലെ യഥാർത്ഥ ഓഫറുകളാണ്, ഗെയിം കോയിൻ അല്ല. ക്രിയേറ്റർ കേരള ഉറപ്പാക്കിയ കടകൾ മാത്രം. സേവ് ചെയ്ത് കടയിൽ കാണിക്കാം.</p>
    ${rows}
    <h3>എന്റെ സേവ് ചെയ്ത ഓഫറുകൾ</h3>${saved ? `<div class="list">${saved}</div>` : '<p class="muted small">ഒന്നുമില്ല. കടയുടെ അടുത്ത് പോകുമ്പോൾ ഓഫർ കാണിക്കും.</p>'}
    <h3>നിങ്ങളുടെ കടയിൽ ഓഫർ ഉണ്ടോ?</h3><p class="muted small">കട ഗെയിമിൽ ചേർത്ത് ക്രിയേറ്റർ കേരള ഉറപ്പാക്കിയാൽ ഓഫറുകൾ നിങ്ങൾക്ക് തന്നെ ഇടാം.</p>
    <div class="list"><button class="lrow" id="opMine"><span>${myOwned() ? 'എന്റെ കടയിലെ ഓഫർ ഇടാം' : 'എന്റെ കട ചേർക്കാം'}</span><b>🏪</b></button></div>`);
  $('opMine').onclick = () => ownerPanel();
  bindOfferBtns();
  $('panelBody').querySelectorAll('[data-show]').forEach(b => b.onclick = () => offerCard(mine.find(o => o.id === b.dataset.show)));
  if (tab) offerCard(mine.find(o => o.id === tab));
}
function bindOfferBtns() {
  $('panelBody').querySelectorAll('[data-save]').forEach(b => b.onclick = () => { const o = liveOffers.find(x => x.id === b.dataset.save); if (o) { saveOffer(o); b.textContent = '✔️'; } });
  $('panelBody').querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const o = liveOffers.find(x => x.id === b.dataset.go); if (o) { closePanel(); setWaypoint(o.at.x, o.at.z, shopNm(o.shopObj)); toast(shopNm(o.shopObj) + 'ലേക്ക് വഴി കാണിക്കുന്നു 🧭'); } });
}
// the card the player shows at the real shop
function offerCard(o) {
  if (!o) return; const done = o.to < ymd();
  openPanel(`<div class="ocard ${done ? 'done' : ''}"><div class="real">${o.demo ? 'ഡെമോ' : 'നാട്ടുവഴി ഓഫർ'}</div><h2>${esc(o.title)}</h2>${o.price ? `<div class="big">${esc(o.price)}</div>` : ''}
    <div>${esc(o.shopMl)}</div><div class="muted">${done ? 'കാലാവധി കഴിഞ്ഞു' : dateMl(o.to) + ' വരെ'}</div><div class="code">${offerCode(o.id)}</div><div class="muted small">${esc(profile.n || '')} • കടയിൽ ഈ സ്ക്രീൻ കാണിക്കൂ</div></div>
    <div class="list"><button class="lrow" id="oBack"><span>എല്ലാ ഓഫറുകളും</span><b>🏷️</b></button></div>`);
  $('oBack').onclick = () => offerPanel();
}
function shopOffersHtml(shop) {
  const list = liveOffers.filter(o => o.shop === shop.id); if (!list.length) return '';
  return `<h3>🏷️ സ്പെഷ്യൽ ഓഫർ</h3>` + list.map(o => `<div class="offer ${o.featured ? 'feat' : ''}"><div class="grow"><div class="ot">${offerLine(o)}${o.demo ? ' <span class="real">ഡെമോ</span>' : ''}</div><div class="muted small">കടയിലെ യഥാർത്ഥ ഓഫർ • ${dateMl(o.to)} വരെ</div></div><div class="obtn"><button data-save="${o.id}">${isSaved(o.id) ? '✔️' : 'സേവ്'}</button></div></div>`).join('');
}
// ---- Mannarkkad programmes: festivals, sales, sevens matches, meetings ----
function evList() {
  const today = ymd();
  return TOWN_EVENTS.filter(e => (e.town || 'mannarkkad') === (town?.id || 'mannarkkad')).map(e => ({ ...e, date: e.date === 'today' ? today : e.date, at: placeAt(e.place) })).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
}
const upcomingEvents = () => { const t = ymd(); return evList().filter(e => e.date >= t); };
const todaysEvents = () => { const t = ymd(); return evList().filter(e => e.date === t); };
const evDateMl = e => (e.date === ymd() ? 'ഇന്ന്' : dateMl(e.date)) + (e.time ? ' ' + e.time : '');
const reminders = () => { try { return JSON.parse(localStorage.getItem('nv_remind') || '[]'); } catch { return []; } };
function townEventsHtml() {
  const rem = reminders();
  const rows = upcomingEvents().map(e => `<div class="offer ev"><div class="grow"><div class="ot">${e.icon || '🎉'} ${esc(e.title)}${e.demo ? ' <span class="real">ഡെമോ</span>' : ''}</div><div class="muted small">${evDateMl(e)} • ${esc(e.placeMl || e.at?.ml || '')}</div></div>
    <div class="obtn"><button data-rem="${e.id}">${rem.includes(e.id) ? '🔔 ✔️' : '🔔 ഓർമ്മിപ്പിക്കൂ'}</button>${e.at ? `<button data-evgo="${e.id}">🧭 പോകാം</button>` : ''}</div></div>`).join('');
  return `<h2>🎉 മണ്ണാർക്കാട് പരിപാടികൾ</h2>${rows || '<p class="muted small">വരുന്ന പരിപാടികൾ ഇല്ല.</p>'}
    <p class="muted small">ഉത്സവം, സെയിൽ, സെവൻസ് മത്സരം, പരിപാടി എന്തുമാകട്ടെ: ക്രിയേറ്റർ കേരള ചേർക്കുന്ന പരിപാടികൾ ഇവിടെയും മാപ്പിലും വരും.</p>`;
}
function bindTownEvents() {
  const list = evList();
  $('panelBody').querySelectorAll('[data-rem]').forEach(b => b.onclick = () => { const r = reminders(); const id = b.dataset.rem; const on = !r.includes(id); localStorage.setItem('nv_remind', JSON.stringify(on ? [...r, id] : r.filter(x => x !== id))); b.textContent = on ? '🔔 ✔️' : '🔔 ഓർമ്മിപ്പിക്കൂ'; toast(on ? 'ആ ദിവസം ഗെയിം തുറക്കുമ്പോൾ ഓർമ്മിപ്പിക്കും 🔔' : 'ഓർമ്മപ്പെടുത്തൽ മാറ്റി'); });
  $('panelBody').querySelectorAll('[data-evgo]').forEach(b => b.onclick = () => { const e = list.find(x => x.id === b.dataset.evgo); if (e?.at) { closePanel(); setWaypoint(e.at.x, e.at.z, e.title); toast('പരിപാടി സ്ഥലത്തേക്ക് വഴി കാണിക്കുന്നു 🧭'); } });
}
function checkReminders() {
  const r = reminders(); if (!r.length) return;
  for (const e of todaysEvents()) if (r.includes(e.id) && !sessionStorage.getItem('nv_rem_' + e.id)) { sessionStorage.setItem('nv_rem_' + e.id, '1'); toast(`🔔 ഇന്ന് ${e.time || ''}: ${e.title}`); }
}

// ================= DAILY MISSIONS =================
function misState() { const { day } = todaysMissions(); try { return JSON.parse(localStorage.getItem('nv_mis_' + day) || '{}'); } catch { return {}; } }
function mission(id) {
  const { day, list } = todaysMissions(); const m = list.find(x => x.id === id); if (!m) return;
  const st = misState(); if ((st[id] || 0) >= m.n) return; st[id] = (st[id] || 0) + 1; localStorage.setItem('nv_mis_' + day, JSON.stringify(st));
  if (st[id] >= m.n) { Wallet.add(150); addPoints(10); updateCoins(); sfx.win(); toast(`ദൗത്യം പൂർത്തിയായി: ${m.ml} +150 കോയിൻ 🎉`); }
}
function missionPanel() {
  const { list } = todaysMissions(); const st = misState();
  openPanel(`<h2>📋 ഇന്നത്തെ ദൗത്യങ്ങൾ</h2><p class="muted">ഓരോന്നിനും 150 കോയിൻ. എല്ലാവർക്കും ഒരേ ദൗത്യങ്ങൾ, നാളെ പുതിയത്.</p><div class="list">${list.map(m => { const n = Math.min(m.n, st[m.id] || 0); return `<div class="lrow"><span>${n >= m.n ? '✅' : '⬜'} ${esc(m.ml)}</span><small>${n}/${m.n}</small></div>`; }).join('')}</div>`);
}

// ================= BUS (ride one on the road, or buy a ticket) =================
function fade(text, ms, then) { const f = $('fade'); f.textContent = text; f.classList.remove('hidden'); setTimeout(() => { f.classList.add('hidden'); then?.(); }, ms); }
function travelTo(placeId) {
  const p = W.places.find(x => x.id === placeId) || W.places[0]; if (me.veh) exitVehicle(); if (me.room) dropRoom(); if (me.bus) leaveBus();
  fade('🚌 ബസ് യാത്ര… ' + p.ml, 2200, () => { const q = W.roadDist(p.x, p.z); me.pos.set(q.cx + (p.x - q.cx) * 0.4, 0, q.cz + (p.z - q.cz) * 0.4); collide(me.pos, 0.4); cam.yaw = Math.atan2(me.pos.x - p.x, me.pos.z - p.z); toast(p.ml + ' എത്തി'); mission('bus'); });
}
function nearestBus(r = 9) { let b = null, bd = r; for (const n of npcs) if (n.kind === 'bus') { const d = n.pos.distanceTo(me.pos); if (d < bd) { bd = d; b = n; } } return b; }
function boardBus(n) { if (!payCash(10)) return; if (me.veh) exitVehicle(); if (me.char.userData.held) finishFood(); me.bus = n; me.char.visible = false; toast(`${n.name} ബസ്സിൽ കയറി 🎫 (10 കോയിൻ)`); sfx.bell(); updateCoins(); mission('bus'); }
function leaveBus() { const n = me.bus; if (!n) return; me.bus = null; me.char.visible = true; const side = new THREE.Vector3(n.dir.z, 0, -n.dir.x).multiplyScalar(3.2); me.pos.copy(n.pos).add(side);
  // on a bridge, step off on the dry side, or walk along to the end of the bridge, never into the river
  if (blockedByWater(me.pos.x, me.pos.z)) { me.pos.copy(n.pos).sub(side); for (let k = 0; k < 40 && blockedByWater(me.pos.x, me.pos.z); k++) me.pos.addScaledVector(n.dir, 2); }
  collide(me.pos, 0.4); sfx.bell(); toast('ബസ്സിൽ നിന്ന് ഇറങ്ങി'); }
function busPanel() {
  const dests = [['busstand', 'മണ്ണാർക്കാട് ബസ് സ്റ്റാൻഡ്'], ['ksrtc', 'കെഎസ്ആർടിസി ഡിപ്പോ'], ['shivasakthi', 'ശിവശക്തി സിനിമാസ്'], ['capital', 'കോടതിപ്പടി'], ['kfc', 'കുന്തിപ്പുഴ പാലം'], ['mes', 'എം ഇ എസ് കല്ലടി കോളേജ്'], ['gmart', 'നന്ദിലത്ത് ജി-മാർട്ട്'], ['viewpoint', 'നോട്ടമല വ്യൂ പോയിന്റ്']].filter(([id]) => W.places.some(p => p.id === id));
  openPanel(`<h2>🚌 ബസ് യാത്ര</h2><p class="muted">റോഡിലൂടെ പോകുന്ന ബസ്സിന്റെ അടുത്ത് ചെന്നാൽ നേരിട്ട് കയറാം (10 കോയിൻ). അല്ലെങ്കിൽ ടിക്കറ്റ് എടുത്ത് നേരെ എത്താം:</p><div class="list">${dests.map(([id, n]) => `<button data-d="${id}"><span>${n}</span><b style="color:var(--acc)">25</b></button>`).join('')}</div>`);
  $('panelBody').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (!payCash(25)) return; updateCoins(); closePanel(); travelTo(b.dataset.d); });
  { const ns = spotsNear(45, 6); if (ns.length) { const h = document.createElement('div'); h.innerHTML = `<h3>🏞️ അടുത്തുള്ള ടൂറിസ്റ്റ് കേന്ദ്രങ്ങൾ</h3><div class="list">${ns.map(({ s: sp, km }) => `<button data-t="${sp.id}"><span>${SPOT_ICON[sp.type] || '📍'} ${esc(sp.ml)} <small class="muted">${Math.max(1, Math.round(km))} കി.മീ</small></span><b style="color:var(--acc)">40</b></button>`).join('')}</div>`; $('panelBody').appendChild(h);
    h.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (!payCash(40)) return; updateCoins(); closePanel(); goTown(b.dataset.t); }); } }
  if (NEIGH.length) { const h = document.createElement('div'); h.innerHTML = `<h3>🛣️ അടുത്ത ടൗണുകളിലേക്ക്</h3><div class="list">${NEIGH.map(n => `<button data-t="${n.id}"><span>${esc(n.ml)} <small class="muted">${n.km} കി.മീ</small></span><b style="color:var(--acc)">40</b></button>`).join('')}</div>`; $('panelBody').appendChild(h);
    h.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (!payCash(40)) return; updateCoins(); closePanel(); goTown(b.dataset.t); }); }
}
function vehButton() {
  if (me.bus) { leaveBus(); return; }
  if (me.veh) { exitVehicle(); return; }
  if (me.room) { toast('കടയുടെ ഉള്ളിൽ വണ്ടി പറ്റില്ല 🙂'); return; }
  const v = nearestVehicle(); if (v) { enterVehicle(v); return; }
  const icons = { auto: '🛺', car: '🚗', bike: '🏍️', jeep: '🚙', bus: '🚌' };
  openPanel(`<h2>🚗 നിങ്ങളുടെ വണ്ടി</h2><p class="muted">അടുത്ത് വണ്ടി ഇല്ല. നിങ്ങളുടെ സ്വന്തം വണ്ടി എടുക്കാം:</p><div class="items">${Object.entries(VEHICLES).map(([k, v]) => `<button data-v="${k}">${icons[k] || '🚗'} ${v.ml}<small>ഫ്രീ</small></button>`).join('')}</div>
    <h3>വണ്ടിയുടെ നിറം</h3><div class="sw" id="vcol">${['#e63946', '#1d3557', '#ffb703', '#2a9d8f', '#ffffff', '#111111', '#7b2cbf', '#f6c90e'].map(c => `<button data-c="${c}" style="background:${c}" class="${profile.vc === c ? 'on' : ''}"></button>`).join('')}</div>`);
  $('panelBody').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { profile.vc = b.dataset.c; saveProfileLocal(); $('panelBody').querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); });
  $('panelBody').querySelectorAll('[data-v]').forEach(b => b.onclick = () => { closePanel(); spawnOwnVehicle(b.dataset.v); });
}

// ---------- races ----------
let ring = null, arrow = null;
function racePanel() {
  if (me.race) { endRace(false); toast('റേസ് നിർത്തി'); return; }
  openPanel(`<h2>🏁 റേസ്</h2><p class="muted">ടൗണിലെ റോഡുകളിലൂടെ. ജയിച്ചാൽ കോയിനും നാടിന് പോയിന്റും.</p><div class="list">${town.races.map(r => { const b = +localStorage.getItem('nv_best_' + r.id) || 0; return `<button data-r="${r.id}"><span>${esc(r.ml)}</span><small class="muted">${b ? 'മികച്ചത് ' + b.toFixed(1) + 's' : 'പുതിയത്'}</small></button>`; }).join('')}</div>`);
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
  const RR = me.race; const iv = setInterval(() => { if (me.race !== RR) { clearInterval(iv); c.classList.add('hidden'); return; } n--; if (n > 0) { c.textContent = n; sfx.beep(0); } else { clearInterval(iv); c.textContent = 'പോ!'; sfx.beep(1); RR.frozen = false; RR.t0 = performance.now(); setTimeout(() => c.classList.add('hidden'), 700); } }, 800);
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
  Wallet.add(coins); addPoints(10); mission('race'); updateCoins(); toast(msg); toast(`+${coins} കോയിൻ`); sfx.win();
  net?.chat({ mid: ACC.pid + Date.now().toString(36), pid: ACC.pid, n: profile.n, t: `🏁 ${me.race.r.ml} ${t.toFixed(1)}s`, ts: Date.now() });
  endRace(true);
}
function endRace() { me.race = null; if (ring) ring.visible = arrow.visible = false; $('raceHud').classList.add('hidden'); }
// ---------- share ----------
// ---- invites: a link with your key in it; when a friend joins by it, you get 200 and they get 300 ----
const REF_GIVE = 200, REF_GET = 300, IG_URL = 'https://www.instagram.com/creator_kerala__/';
const refPaid = () => { try { return JSON.parse(localStorage.getItem('nv_refpaid') || '[]'); } catch { return []; } };
async function checkRefs(quiet) {
  let L = []; try { L = await Net.fetchMyRefs(ACC.pk); } catch { return; } const paid = new Set(refPaid()); const day = new Date().toDateString();
  let today = +(localStorage.getItem('nv_refday') === day ? localStorage.getItem('nv_refn') || 0 : 0); localStorage.setItem('nv_refcount', L.length);
  for (const r of L) { if (paid.has(r.pk)) continue; paid.add(r.pk); if (today >= 10) continue; today++; Wallet.add(REF_GIVE, 'invite'); updateCoins(); if (!quiet) { sfx.win(); toast(`🎉 ${r.n || 'ഒരു കൂട്ടുകാരൻ'} • നിങ്ങളുടെ ലിങ്കിൽ നിന്ന് ചേർന്നു! +${REF_GIVE} കോയിൻ`); } }
  localStorage.setItem('nv_refpaid', JSON.stringify([...paid].slice(-500))); localStorage.setItem('nv_refday', day); localStorage.setItem('nv_refn', today);
}
// a new player who came by a friend's link: say so once, and get the welcome bonus
function claimReferral() {
  const ref = params.get('ref') || localStorage.getItem('nv_refby'); if (!ref || !/^[0-9a-f]{64}$/.test(ref) || ref === ACC.pk || localStorage.getItem('nv_refdone')) return;
  if (Date.now() - (profile.created || 0) > 3 * 86400e3) return; // only for new players
  localStorage.setItem('nv_refdone', '1'); Net.claimRef(ACC, ref, { n: profile.n, home: profile.home }).catch(() => { });
  Wallet.add(REF_GET, 'invite'); updateCoins(); setTimeout(() => { sfx.win(); toast(`🎁 കൂട്ടുകാരന്റെ ലിങ്കിൽ നിന്ന് വന്നതിന് +${REF_GET} കോയിൻ!`); }, 2500);
}
function sharePanel() {
  const n = +(localStorage.getItem('nv_refcount') || 0), ig = localStorage.getItem('nv_igf');
  openPanel(`<h2>📤 കൂട്ടുകാരെ വിളിക്കാം</h2><p class="muted">ലിങ്ക് തുറന്നാൽ അവർ നേരെ നിങ്ങളുടെ അടുത്തെത്തും. ഒന്നും ഇൻസ്റ്റാൾ ചെയ്യേണ്ട.</p>
    <div class="refBox"><div><b>🎁 ഓരോ കൂട്ടുകാരനും +${REF_GIVE} കോയിൻ</b><small class="muted">നിങ്ങളുടെ ലിങ്കിൽ നിന്ന് ചേരുന്നവർക്ക് +${REF_GET} കോയിൻ</small></div><div class="refN"><b>${n}</b><small>പേർ ചേർന്നു</small></div></div>
    <div class="list"><a id="sWa" class="lrow" target="_blank" rel="noopener"><span>വാട്‌സ്ആപ്പിൽ അയക്കാം</span><b>💬</b></a><button id="sNative"><span>മറ്റ് ആപ്പുകളിൽ ഷെയർ ചെയ്യാം (ഇൻസ്റ്റ, ടെലിഗ്രാം…)</span><b>📲</b></button><button id="sCard"><span>സ്റ്റാറ്റസ് / ഇൻസ്റ്റ കാർഡ് ഉണ്ടാക്കാം</span><b>🖼️</b></button><button id="sCopy"><span>ലിങ്ക് കോപ്പി ചെയ്യാം</span><b>🔗</b></button></div>
    <div class="list"><a id="sIg" class="lrow" href="${IG_URL}" target="_blank" rel="noopener"><span>📸 @creator_kerala__ ഇൻസ്റ്റയിൽ ഫോളോ ചെയ്യൂ ${ig ? '✅' : '• +100 കോയിൻ'}</span><b>➜</b></a></div>
    <h3>🏆 കൂടുതൽ കൂട്ടുകാരെ കൊണ്ടുവന്നവർ</h3><div id="sBoard" class="list"><div class="lrow"><span class="muted">നോക്കുന്നു…</span></div></div>`);
  $('sNative').onclick = () => { const url = GAME_URL + inviteQ(); if (navigator.share) navigator.share({ title: 'നാട്ടുവഴി', text: tr('നാട്ടുവഴിയിൽ വാ, ഒരുമിച്ച് കളിക്കാം 🚗🛺'), url }).catch(() => { }); else navigator.clipboard?.writeText(url).then(() => toast('ലിങ്ക് കോപ്പി ചെയ്തു')); };
  $('sIg').onclick = () => { if (!localStorage.getItem('nv_igf')) setTimeout(() => { localStorage.setItem('nv_igf', '1'); Wallet.add(100, 'follow'); updateCoins(); sfx.win(); toast('📸 ഫോളോ ചെയ്തതിന് നന്ദി! +100 കോയിൻ'); }, 4000); };
  (async () => { let B = [], LB = null; try { [B, LB] = await Promise.all([Net.fetchRefBoard(), Net.fetchLeaderboard().catch(() => null)]); } catch { }
    const el = $('sBoard'); if (!el) return; const names = new Map((LB?.all || []).filter(p => p.pk).map(p => [p.pk, p]));
    const nm = async pk => names.get(pk)?.n || (await Net.fetchProfile(pk).catch(() => null))?.n || 'കളിക്കാരൻ';
    const rows = await Promise.all(B.slice(0, 8).map(async ([pk, c], i) => `<div class="lrow"><span>${['🥇', '🥈', '🥉'][i] || i + 1 + '.'} <span data-notr>${esc(await nm(pk))}</span>${pk === ACC.pk ? ' (നിങ്ങൾ)' : ''}</span><b>${c}</b></div>`));
    if ($('sBoard')) $('sBoard').innerHTML = rows.join('') || '<div class="lrow"><span class="muted">ഇതുവരെ ആരുമില്ല. ആദ്യം നിങ്ങളാകാം 💪</span></div>'; })();
  $('sWa').href = waLink(); $('sCard').onclick = () => { closePanel(); shareCard(); };
  $('sCopy').onclick = () => { navigator.clipboard?.writeText(GAME_URL + inviteQ()).then(() => toast('ലിങ്ക് കോപ്പി ചെയ്തു')); };
}
async function shareCard() {
  renderer.render(scene, camera); const shot = renderer.domElement.toDataURL('image/jpeg', 0.9);
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d');
  const img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = shot; });
  const s = Math.max(1080 / img.width, 1350 / img.height); g.drawImage(img, (1080 - img.width * s) / 2, (1350 - img.height * s) / 2, img.width * s, img.height * s);
  const gr = g.createLinearGradient(0, 700, 0, 1350); gr.addColorStop(0, 'rgba(11,21,48,0)'); gr.addColorStop(1, 'rgba(11,21,48,.95)'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1350);
  const gt = g.createLinearGradient(0, 0, 0, 260); gt.addColorStop(0, 'rgba(11,21,48,.85)'); gt.addColorStop(1, 'rgba(11,21,48,0)'); g.fillStyle = gt; g.fillRect(0, 0, 1080, 260);
  g.fillStyle = '#fff'; g.font = '800 96px "Anek Malayalam"'; g.textAlign = 'left'; g.fillText(tr('നാട്ടുവഴി'), 60, 130);
  g.font = '500 40px "Anek Malayalam"'; g.fillStyle = '#ffd46b'; g.fillText(LANG === 'en' ? `I'm in ${town.name || tr(town.ml)}. You come too!` : (town.mlIn ? town.mlIn + ' ഞാനുണ്ട്. നീയും വാ!' : town.ml + ' • ഞാനുണ്ട്. നീയും വാ!'), 60, 190);
  const av = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = avatarOf(profile); });
  g.save(); g.beginPath(); g.arc(150, 1090, 90, 0, 7); g.clip(); g.drawImage(av, 60, 1000, 180, 180); g.restore(); g.strokeStyle = '#ffc93c'; g.lineWidth = 8; g.beginPath(); g.arc(150, 1090, 92, 0, 7); g.stroke();
  g.fillStyle = '#fff'; g.font = '700 64px "Anek Malayalam"'; g.fillText(profile.n, 270, 1080); g.font = '500 38px "Anek Malayalam"'; g.fillStyle = '#c9d3f5'; g.fillText(tr('നാട്: ' + homeName(profile.home)), 270, 1135);
  const best = town.races.map(r => [r.ml, +localStorage.getItem('nv_best_' + r.id)]).filter(x => x[1]);
  if (best.length) { g.fillStyle = '#ffc93c'; g.font = '600 36px "Anek Malayalam"'; g.fillText('🏁 ' + tr(best[0][0]) + ': ' + best[0][1].toFixed(1) + 's', 270, 1185); }
  g.fillStyle = '#fff'; g.font = '500 32px "Anek Malayalam"'; g.fillText(GAME_URL.replace(/^https?:\/\//, ''), 60, 1290);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9)); const file = new File([blob], 'naattuvazhi.jpg', { type: 'image/jpeg' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], text: 'നാട്ടുവഴിയിൽ വാ! ' + GAME_URL + inviteQ() }); return; } catch { } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'naattuvazhi.jpg'; a.click(); toast('കാർഡ് ഡൗൺലോഡ് ചെയ്തു');
}

// ================= EASY DRIVING =================
// assist (default): when you let go of the steering, the vehicle keeps to its lane and follows the bends by itself
// auto: it also drives itself along the road (to your map point if you set one); you just brake if you want
// manual: only your hands. In every mode the road edge pushes you back, so no vehicle ever runs into shops.
let driveMode = localStorage.getItem('nv_drive') || 'assist';
const MODE_ML = { assist: 'സഹായം', auto: 'ഓട്ടോ ഡ്രൈവ്', manual: 'മാനുവൽ' };
function setDriveMode(m) { driveMode = m; localStorage.setItem('nv_drive', m); $('bMode').textContent = { assist: '🅰️ സഹായം', auto: '🤖 ഓട്ടോ', manual: '✋ മാനുവൽ' }[m]; $('bMode').classList.toggle('on', m !== 'manual'); }
function nextDriveMode() { const order = ['assist', 'auto', 'manual']; setDriveMode(order[(order.indexOf(driveMode) + 1) % 3]); toast('ഡ്രൈവിംഗ്: ' + MODE_ML[driveMode]); }
function projSeg(x, z, s) { const t = clamp((x - s.ax) * s.dx + (z - s.az) * s.dz, 0, s.L); const cx = s.ax + s.dx * t, cz = s.az + s.dz * t; return { t, cx, cz, d: Math.hypot(x - cx, z - cz) }; }
function aheadOnRoad(r, si, t, fwd, look) {
  let s = r.segs[si], rem = look;
  if (fwd) { let avail = s.L - t; while (rem > avail && si < r.segs.length - 1) { rem -= avail; si++; s = r.segs[si]; t = 0; avail = s.L; } t = Math.min(s.L, t + rem); }
  else { let avail = t; while (rem > avail && si > 0) { rem -= avail; si--; s = r.segs[si]; t = s.L; avail = s.L; } t = Math.max(0, t - rem); }
  return { x: s.ax + s.dx * t, z: s.az + s.dz * t, dx: fwd ? s.dx : -s.dx, dz: fwd ? s.dz : -s.dz };
}
// which road am I following: the one that best matches where I'm heading (and where my map point is)
function followRoad(v, want) {
  const hx = Math.sin(v.yaw), hz = Math.cos(v.yaw); let best = null, bs = -1e9;
  for (const r of W.roads) {
    if (r.lane && v.type !== 'bike') continue;
    r.segs.forEach((s, si) => {
      const q = projSeg(v.x, v.z, s); const d = q.d - r.hw; if (d > 7) return;
      const al = s.dx * hx + s.dz * hz; let sc = Math.abs(al) - Math.max(0, d) * 0.12 + (r === v.lastRoad ? 0.25 : 0);
      if (want) sc += Math.abs(s.dx * want[0] + s.dz * want[1]) * 0.35 * (Math.sign(al) === Math.sign(s.dx * want[0] + s.dz * want[1]) ? 1 : -1);
      if (sc > bs) { bs = sc; best = { r, si, t: q.t, fwd: al >= 0, d }; }
    });
  }
  if (best) v.lastRoad = best.r; return best;
}
function assistSteer(v, dt, side) {
  const w = me.wp && driveMode === 'auto' ? (() => { const dx = me.wp.x - v.x, dz = me.wp.z - v.z, L = Math.hypot(dx, dz) || 1; return [dx / L, dz / L]; })() : null;
  const f = followRoad(v, w); if (!f) return null;
  const look = 7 + Math.abs(v.speed) * 0.55; const a = aheadOnRoad(f.r, f.si, f.t, f.fwd, look);
  const lane = side ? Math.max(0, f.r.hw - (HALFW[v.type] || 0.9) - 0.15) : f.r.lane ? 0 : Math.min(f.r.hw * 0.5, Math.max(0, f.r.hw - 1.2));
  const tx = a.x + a.dz * lane, tz = a.z - a.dx * lane;
  let err = Math.atan2(tx - v.x, tz - v.z) - v.yaw; err = Math.atan2(Math.sin(err), Math.cos(err));
  return { s: clamp(-err * 2.4, -1, 1), err };
}
// keep every vehicle on the road: its front and back corners can't pass the road edge (no kerbs, no footpaths)
const HALFW = { car: 0.95, jeep: 1.0, bus: 1.3, auto: 0.75, bike: 0.45 };
function keepOnRoad(v, dt) {
  const spec = VEHICLES[v.type], half = HALFW[v.type] || 0.9, L = spec.len || 3;
  const hx = Math.sin(v.yaw), hz = Math.cos(v.yaw); let scraped = 0;
  for (const off of [L * 0.4, 0, -L * 0.4]) {
    const px = v.x + hx * off, pz = v.z + hz * off; const q = W.roadDist(px, pz); if (!q.road) continue;
    const allowed = Math.max(0.15, q.road.hw - half) - q.road.hw + W.junctionFill(px, pz); const over = q.d - allowed; if (over <= 0) continue;
    const dx = px - q.cx, dz = pz - q.cz, D = Math.hypot(dx, dz) || 1;
    if (over < 14) {
      v.x -= dx / D * over; v.z -= dz / D * over;
      // only when you are heading into the edge: ease the nose back along the road so you slide along it.
      // Driving along the edge, or turning away from it, is left alone
      const outward = (hx * dx + hz * dz) / D * Math.sign(v.speed || 1);
      if (outward > 0.05) {
        scraped = Math.max(scraped, outward);
        const sg = q.seg; if (sg) { const al = sg.dx * hx + sg.dz * hz; const ty = Math.atan2(sg.dx * Math.sign(al || 1), sg.dz * Math.sign(al || 1)); v.yaw = lerpA(v.yaw, ty, Math.min(1, dt * (1.5 + 4 * outward))); }
      }
    } else { const k = Math.min(over, 6 * dt); v.x -= dx / D * k; v.z -= dz / D * k; }
  }
  if (scraped) { v.speed *= Math.pow(1 - 0.5 * scraped, dt); if (Math.abs(v.speed) > 7 && scraped > 0.3 && Math.random() < dt * 6) { spark(v.x, 0.3, v.z, 0.2); if (!v.scrT || performance.now() - v.scrT > 900) { v.scrT = performance.now(); sfx.scrape?.(Math.min(1, Math.abs(v.speed) / 20)); } } }
}
// shops and walls: a bus is checked at several points along its length
function collideVeh(v, nx, nz, spec) {
  const hx = Math.sin(v.yaw), hz = Math.cos(v.yaw); let sx = 0, sz = 0, hit = false; const offs = spec.long || [0];
  for (const o of offs) { tmpV.set(nx + hx * o, 0, nz + hz * o); const x0 = tmpV.x, z0 = tmpV.z; if (collide(tmpV, spec.r, 1.5)) hit = true; sx += tmpV.x - x0; sz += tmpV.z - z0; }
  return { x: nx + sx / offs.length, z: nz + sz / offs.length, hit };
}
function trafficAhead(v, dist) {
  const hx = Math.sin(v.yaw), hz = Math.cos(v.yaw);
  for (const n of npcs) { const dx = n.pos.x - v.x, dz = n.pos.z - v.z; const along = dx * hx + dz * hz; if (along > 0 && along < dist && Math.abs(dx * hz - dz * hx) < 2.4) return true; }
  return false;
}
// how each vehicle handles: wheelbase and the most the front wheels turn
// gears: where each gear tops out (part of top speed), how hard it pulls, how heavy the vehicle feels
const GEARS = {
  car: { acc: 7, tops: [0.2, 0.38, 0.58, 0.8, 1], ratio: [1, 0.78, 0.6, 0.47, 0.37], shift: 0.2, weight: 6 },
  jeep: { acc: 5.6, tops: [0.2, 0.4, 0.62, 0.84, 1], ratio: [1, 0.76, 0.58, 0.45, 0.36], shift: 0.25, weight: 5 },
  bike: { acc: 7.4, tops: [0.18, 0.36, 0.56, 0.78, 1], ratio: [1, 0.8, 0.63, 0.5, 0.4], shift: 0.12, weight: 7.5 },
  auto: { acc: 4.2, tops: [0.25, 0.5, 0.76, 1], ratio: [1, 0.74, 0.55, 0.42], shift: 0.25, weight: 6 },
  bus: { acc: 2.6, tops: [0.16, 0.33, 0.54, 0.77, 1], ratio: [1, 0.76, 0.58, 0.45, 0.35], shift: 0.4, weight: 3 },
};
// round speedometer: needle, km/h and the gear you're in
function drawDial(v, spec, rev) {
  const cv = $('spdDial'); if (!cv) return; const g = cv.getContext('2d'), S = cv.width, R = S / 2 - 6; g.clearRect(0, 0, S, S);
  const top = Math.ceil(spec.maxF * 3.6 / 20) * 20; const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25; const ang = k => a0 + (a1 - a0) * k;
  g.save(); g.translate(S / 2, S / 2);
  g.fillStyle = 'rgba(8,14,32,.78)'; g.beginPath(); g.arc(0, 0, R + 4, 0, 7); g.fill();
  g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(0, 0, R - 4, a0, a1); g.stroke();
  const k = clamp(Math.abs(v.speed) * 3.6 / top, 0, 1); g.strokeStyle = k > 0.85 ? '#ef476f' : '#ffc93c'; g.beginPath(); g.arc(0, 0, R - 4, a0, ang(k)); g.stroke();
  g.fillStyle = '#cfd6ea'; g.font = '600 9px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let x = 0; x <= top; x += 20) { const a = ang(x / top); g.fillRect(Math.cos(a) * (R - 12) - 1, Math.sin(a) * (R - 12) - 1, 2, 2); if (x % 40 === 0) g.fillText(x, Math.cos(a) * (R - 22), Math.sin(a) * (R - 22)); }
  g.rotate(ang(k)); g.strokeStyle = '#ff4d4d'; g.lineWidth = 3; g.beginPath(); g.moveTo(-6, 0); g.lineTo(R - 10, 0); g.stroke(); g.rotate(-ang(k));
  g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill();
  // rev counter: a thin bar under the number
  g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(-22, 30, 44, 4); g.fillStyle = (v.rpm || 0) > 0.9 ? '#ef476f' : '#06d6a0'; g.fillRect(-22, 30, 44 * (v.rpm || 0), 4);
  g.restore();
}
const LATG = { car: 10, jeep: 9, bus: 5, auto: 6, bike: 10.5 }; // most sideways pull (m/s²) each vehicle takes in a bend
const HANDLE = { car: { wb: 2.6, a: 0.62 }, jeep: { wb: 2.5, a: 0.6 }, bus: { wb: 6.2, a: 0.62 }, auto: { wb: 1.9, a: 0.7 }, bike: { wb: 1.35, a: 0.55 } };
// D/R gear: switch only when (nearly) stopped, like a real vehicle. Keyboard: R
function toggleGear() {
  const v = me.veh; if (!v) return;
  if (Math.abs(v.speed) > 1.2) { toast('ആദ്യം ബ്രേക്ക് പിടിച്ച് നിർത്തൂ, എന്നിട്ട് ഗിയർ മാറ്റാം'); return; }
  v.dir = v.dir === -1 ? 1 : -1; v.speed = 0; v.g = 1; $('pGear').classList.toggle('rev', v.dir === -1); navigator.vibrate?.(15); sfx.door?.();
  toast(v.dir === -1 ? 'റിവേഴ്സ് ഗിയർ (R): ആക്സിലറേറ്റർ അമർത്തിയാൽ പിന്നോട്ട്' : 'ഡ്രൈവ് (D): മുന്നോട്ട്');
}
function driveStep(v, inp, dt, ix, iy) {
  const spec = VEHICLES[v.type]; const frozen = me.race?.frozen; const H = HANDLE[v.type] || HANDLE.car;
  const sUser = steerInput(dt, ix, Math.abs(v.speed)); const userSteering = drive.held || Math.abs(ix) > 0.1 || input.sl || input.sr || (steerStyle === 'tilt' && Math.abs(input.tilt) > 0.08);
  // after you let go, the help comes in slowly over most of a second, so the car never jerks out of your hands
  v.offT = userSteering ? 0 : Math.min(2, (v.offT || 0) + dt); const handsOff = driveMode === 'auto' ? Math.min(1, v.offT / 0.35) : clamp((v.offT - 0.8) / 0.9, 0, 1);
  const as = driveMode !== 'manual' && Math.abs(v.speed) > 1.2 && v.speed > 0 ? assistSteer(v, dt) : null;
  let s = sUser;
  // lane help: only when your hands are off and you're already going along the road, so it never fights you
  if (as && handsOff > 0 && (driveMode === 'auto' || Math.abs(as.err) < 0.3)) { const k = driveMode === 'auto' ? 1 : 0.55; s = sUser + (as.s * k - sUser) * handsOff; drive.ang += (s * drive.max - drive.ang) * Math.min(1, dt * 4); }
  // pedals: brake always brings you to a stop and holds you there; the D/R gear decides which way the accelerator drives
  let gas = iy > 0.1 ? iy : 0, brk = iy < -0.1 ? -iy : 0; if (inp.brake) brk = 1; const R = v.dir === -1;
  // pull over: steer to the left edge, slow down, stop, then get out
  if (v.pull) {
    if (gas || brk && v.speed < 0.3) { v.pull = false; updateOutBtn(v); }
    else {
      const ps = Math.abs(v.speed) > 0.8 ? assistSteer(v, dt, true) : null; if (ps) { s = ps.s; drive.ang += (s * drive.max - drive.ang) * Math.min(1, dt * 5); }
      gas = 0; brk = v.speed > 4 ? 0.55 : v.speed > 0.3 ? 0.3 : 0;
      if (Math.abs(v.speed) < 0.3) { v.speed = 0; v.pull = false; toast('വണ്ടി സൈഡാക്കി 🅿️'); setTimeout(() => { if (me.veh === v && Math.abs(v.speed) < 0.5) exitVehicle(); }, 350); }
    }
  }
  // pedals press in smoothly, so speed rises and falls smoothly too
  v.gasL = (v.gasL || 0) + (gas - (v.gasL || 0)) * Math.min(1, dt * (gas > (v.gasL || 0) ? 3.5 : 8)); v.brkL = (v.brkL || 0) + (brk - (v.brkL || 0)) * Math.min(1, dt * (brk > (v.brkL || 0) ? 6 : 10));
  gas = v.gasL < 0.02 ? 0 : v.gasL; const brkRaw = brk; brk = v.brkL < 0.02 ? 0 : v.brkL;
  if (driveMode === 'auto' && !R && !frozen && !v.pull && !(brk && v.speed <= 0.3)) {
    let tgt = Math.min(spec.maxF * 0.55, v.type === 'bus' ? 11 : 14) * (1 - Math.min(0.6, Math.abs(as?.err || 0) * 1.2));
    if (trafficAhead(v, 10 + Math.abs(v.speed))) tgt = 0;
    if (me.wp && Math.hypot(me.wp.x - v.x, me.wp.z - v.z) < 18 && !me.job) tgt = 0;
    if (brk) tgt = 0;
    gas = v.speed < tgt - 0.5 ? 1 : 0; brk = v.speed > tgt + 1 ? Math.max(brk, 0.5) : brk;
  }
  const dead = (v.dmg || 0) >= 100; const maxF = spec.maxF * (dead ? 0.25 : 1); const GB = GEARS[v.type] || GEARS.car;
  if (Math.abs(v.speed) < 0.3 && brkRaw) v.stopT = (v.stopT || 0) + dt; else if (!brkRaw) v.stopT = 0;
  const rev = R;
  // gearbox: 1st pulls hard, each higher gear pulls less, so speed keeps building while you hold the accelerator
  v.g ||= 1; const tops = GB.tops; const sp = Math.max(0, v.speed);
  if (v.g < tops.length && sp > tops[v.g - 1] * maxF && !v.shiftT) { v.g++; v.shiftT = GB.shift; }
  else if (v.g > 1 && sp < tops[v.g - 2] * maxF * 0.82) v.g--;
  if (v.shiftT) { v.shiftT = Math.max(0, v.shiftT - dt); }
  const lo = v.g > 1 ? tops[v.g - 2] * maxF : 0, hi = tops[v.g - 1] * maxF; v.rpm = rev ? clamp(-v.speed / spec.maxR, 0.2, 1) : clamp(0.22 + 0.78 * (sp - lo) / Math.max(1, hi - lo), 0.18, 1);
  const v0 = v.speed;
  if (!frozen) {
    const drag = (0.35 + 0.012 * Math.abs(v.speed) + 0.0007 * v.speed * v.speed) * (v.type === 'bus' ? 1.3 : 1); // rolling and air
    if (gas && R) { // reverse gear: backs up slowly, up to the reverse limit
      if (v.speed > 0.2) v.speed -= spec.brake * 0.45 * gas * dt; else v.speed -= GB.acc * 0.55 * gas * (1 - clamp(-v.speed / spec.maxR, 0, 1)) * dt;
    } else if (gas) {
      if (v.speed < -0.2) v.speed += spec.brake * 0.45 * gas * dt;
      else if (!v.shiftT) { const tq = 0.78 + 0.5 * v.rpm * (1.35 - v.rpm); v.speed += GB.acc * GB.ratio[v.g - 1] * tq * gas * (1 - Math.pow(clamp(sp / maxF, 0, 1), 3)) * dt; }
    }
    if (brk) { const d = spec.brake * 0.42 * Math.max(brk, brkRaw ? 0.6 : 0) * dt; if (Math.abs(v.speed) <= d + 0.05) v.speed = 0; else v.speed -= Math.sign(v.speed) * d; } // firm stop, and it stays stopped
    if (!gas && !brk) { const eb = drag + 0.35; v.speed = v.speed > 0 ? Math.max(0, v.speed - eb * dt) : Math.min(0, v.speed + eb * dt); } // engine braking when you let go
    else if (gas) v.speed -= Math.sign(v.speed) * drag * 0.35 * dt;
    if (brkRaw && !gas && Math.abs(v.speed) < 0.4) v.speed = 0; // holding the brake: no creeping at all
    if (R && v.speed < -0.3) { v.beepT = (v.beepT || 0) - dt; if (v.beepT <= 0) { v.beepT = 0.7; sfx.revBeep?.(); } } else v.beepT = 0;
  } else v.speed = 0;
  v.speed = clamp(v.speed, -spec.maxR, maxF); v.accel = (v.speed - v0) / Math.max(dt, 1e-3);
  // steering like a real vehicle: full lock when slow; when fast the wheels turn only as much as the tyres can hold,
  // so a tap at 60 km/h changes lane instead of spinning you round
  const sp2 = v.speed * v.speed; const lockMax = sp2 < 1 ? H.a : Math.min(H.a, Math.atan((LATG[v.type] || 7) * H.wb / sp2));
  const ang = s * lockMax;
  const yawRate = -v.speed / H.wb * Math.tan(ang);
  v.yawV = (v.yawV || 0) + (yawRate - (v.yawV || 0)) * Math.min(1, dt * (GEARS[v.type] || GEARS.car).weight); v.yaw += v.yawV * dt;
  const nx = v.x + Math.sin(v.yaw) * v.speed * dt, nz = v.z + Math.cos(v.yaw) * v.speed * dt;
  if (blockedByWater(nx, nz)) v.speed *= -0.3;
  else { const sp0 = Math.abs(v.speed); const c = collideVeh(v, nx, nz, spec); if (c.hit) { if (sp0 > 6) crash(v, sp0 * 0.5, c.x, c.z); v.speed *= 0.6; } v.x = c.x; v.z = c.z; }
  vehicleHits(v, spec);
  keepOnRoad(v, dt);
  placeVeh(v); applySteer(v.mesh, v.type, s); if (me.char) me.char.userData.steer = s;
  // weight: the body rolls out on bends and dips when you brake; a bike leans into the bend
  const lat = (v.yawV || 0) * v.speed; const u = v.mesh.userData; v.mesh.rotation.order = 'YXZ';
  const rollT = v.type === 'bike' ? clamp(-lat * 0.05, -0.5, 0.5) : clamp(lat * (v.type === 'bus' ? 0.006 : v.type === 'auto' ? 0.014 : 0.009), -0.09, 0.09);
  const pitchT = v.type === 'bike' ? 0 : clamp(-(v.accel || 0) * 0.006, -0.05, 0.05);
  u.roll = (u.roll || 0) + (rollT - (u.roll || 0)) * Math.min(1, dt * 5); u.pitch = (u.pitch || 0) + (pitchT - (u.pitch || 0)) * Math.min(1, dt * 4);
  const jo = u.jolt || 0; if (jo > 0) u.jolt = Math.max(0, jo - dt);
  v.mesh.rotation.z = u.roll; v.mesh.rotation.x = u.pitch + (jo > 0 ? Math.sin(performance.now() / 25) * jo * 0.08 : 0);
  v.mesh.position.y = jo > 0 ? Math.abs(Math.sin(performance.now() / 40)) * jo * 0.12 : 0;
  u.wheels?.forEach(w => w.rotation.x += v.speed * dt / 0.33);
  me.pos.set(v.x, 0, v.z); me.yaw = v.yaw; updateEngine(dead ? v.speed * 0.3 : v.speed, v.rpm, v.shiftT > 0);
  $('spdN').textContent = Math.round(Math.abs(v.speed) * 3.6);
  $('gear').textContent = rev ? 'R' : Math.abs(v.speed) < 0.3 && !gas ? 'D' : v.g; $('gear').className = rev ? 'r' : ''; $('pGear').classList.toggle('rev', rev); drawDial(v, spec, rev);
  const d = v.dmg || 0; $('dmgBar').style.width = d + '%'; $('dmgBar').style.background = d > 70 ? '#ef476f' : d > 40 ? '#ffb703' : '#06d6a0';
  $('bRepair').classList.toggle('hidden', d < 40); updateOutBtn(v);
  if (d > 40 && Math.random() < dt * (d / 25)) puff(v.x + Math.sin(v.yaw) * (spec.len || 3) * 0.45, (v.type === 'bus' ? 2.2 : 1.1), v.z + Math.cos(v.yaw) * (spec.len || 3) * 0.45, d >= 100 ? '#333' : '#999');
}

// one clear button: moving = pull over and get out, stopped = get out
let outState = '';
function updateOutBtn(v) {
  const st = v.pull ? 'pull' : Math.abs(v.speed) < 1.4 ? 'out' : 'park'; if (st === outState) return; outState = st;
  const b = $('bOut'); b.textContent = st === 'out' ? '🚪 ഇറങ്ങാം' : st === 'pull' ? '🅿️ സൈഡാക്കുന്നു…' : '🅿️ സൈഡാക്കി ഇറങ്ങാം'; b.className = 'outb ' + st;
}
function outButton() { const v = me.veh; if (!v) return; if (Math.abs(v.speed) < 1.4) { v.speed = 0; exitVehicle(); } else { v.pull = !v.pull; updateOutBtn(v); } }

// ================= CRASHES between vehicles =================
// every vehicle is a few circles along its length; when two overlap they bounce apart
const _pa = [], _pb = [];
function circles(x, z, yaw, long, out) { out.length = 0; const hx = Math.sin(yaw), hz = Math.cos(yaw); for (const o of long) out.push(x + hx * o, z + hz * o); return out; }
function vehicleHits(v, spec) {
  const myL = spec.long || (spec.len > 3 ? [-spec.len * 0.25, spec.len * 0.25] : [0]); const myR = spec.long ? spec.r : (spec.len > 3 ? spec.r * 0.85 : spec.r);
  const hx = Math.sin(v.yaw), hz = Math.cos(v.yaw);
  const test = (ox, oz, oyaw, olong, orr, ovx, ovz, onHit) => {
    if (Math.abs(ox - v.x) > 16 || Math.abs(oz - v.z) > 16) return;
    circles(v.x, v.z, v.yaw, myL, _pa); circles(ox, oz, oyaw, olong, _pb);
    let best = null;
    for (let i = 0; i < _pa.length; i += 2) for (let j = 0; j < _pb.length; j += 2) {
      const dx = _pa[i] - _pb[j], dz = _pa[i + 1] - _pb[j + 1], d = Math.hypot(dx, dz), pen = myR + orr - d;
      if (pen > 0 && (!best || pen > best.pen)) best = { pen, nx: d > 1e-3 ? dx / d : -hx, nz: d > 1e-3 ? dz / d : -hz, px: (_pa[i] + _pb[j]) / 2, pz: (_pa[i + 1] + _pb[j + 1]) / 2 };
    }
    if (!best) return;
    const share = onHit ? onHit.share : 1;
    v.x += best.nx * best.pen * share; v.z += best.nz * best.pen * share;
    const rvx = v.speed * hx - ovx, rvz = v.speed * hz - ovz; const impact = -(rvx * best.nx + rvz * best.nz);
    if (impact > 0) {
      v.speed += 1.4 * impact * (best.nx * hx + best.nz * hz);
      v.yawV = (v.yawV || 0) + (best.nx * hz - best.nz * hx) * impact * 0.08; // a side hit spins you a little
      if (impact > 2.2) crash(v, impact, best.px, best.pz);
      onHit?.fn(best, impact);
    }
  };
  for (const n of npcs) {
    const sp = n.hold > 0 ? 0 : n.speed; const big = n.kind === 'bus';
    test(n.pos.x, n.pos.z, n.mesh.rotation.y, big ? [-4.2, -1.4, 1.4, 4.2] : n.kind === 'bike' ? [0] : [-0.6, 0.6], big ? 1.5 : n.kind === 'bike' ? 0.9 : 1.1, n.dir.x * sp, n.dir.z * sp,
      { share: 1, fn: (b, imp) => { n.knock = { x: -b.nx * Math.min(1.6, imp * 0.12), z: -b.nz * Math.min(1.6, imp * 0.12), r: (Math.random() - 0.5) * Math.min(0.6, imp * 0.05), t: 1 }; if (imp > 1.5) { n.hold = Math.max(n.hold || 0, 2.5); if (!n.honkT || performance.now() - n.honkT > 3000) { n.honkT = performance.now(); setTimeout(() => sfx.horn(n.kind, 0.7), 350); } } } });
  }
  for (const o of vehicles) {
    if (o === v || !o.mesh.visible) continue; const os = VEHICLES[o.type];
    test(o.x, o.z, o.yaw, os.long || (os.len > 3 ? [-os.len * 0.25, os.len * 0.25] : [0]), os.long ? os.r : os.len > 3 ? os.r * 0.85 : os.r, (o.vx || 0), (o.vz || 0),
      { share: o.type === 'bus' ? 0.9 : 0.55, fn: (b, imp) => { const m = o.type === 'bus' ? 0.15 : o.type === 'bike' ? 0.9 : 0.5; o.vx = (o.vx || 0) - b.nx * imp * m; o.vz = (o.vz || 0) - b.nz * imp * m; o.spin = (o.spin || 0) + (Math.random() - 0.5) * imp * 0.15; o.dmg = Math.min(100, (o.dmg || 0) + imp * 1.5); } });
  }
  for (const r of remotes.values()) {
    if (!r.veh || !r.group.visible) continue; const os = VEHICLES[r.vehType]; const g = r.group.position;
    test(g.x, g.z, r.group.rotation.y, os.long || (os.len > 3 ? [-os.len * 0.25, os.len * 0.25] : [0]), os.long ? os.r : os.len > 3 ? os.r * 0.85 : os.r, 0, 0, null);
  }
}
// parked vehicles that got pushed slide and stop
function updatePushed(dt) {
  for (const o of vehicles) {
    if (o === me.veh || (!o.vx && !o.vz && !o.spin)) continue;
    const k = Math.pow(0.08, dt); o.x += o.vx * dt; o.z += o.vz * dt; o.yaw += (o.spin || 0) * dt; o.vx *= k; o.vz *= k; o.spin = (o.spin || 0) * k;
    tmpV.set(o.x, 0, o.z); if (collide(tmpV, VEHICLES[o.type].r, 1.5)) { o.vx *= -0.3; o.vz *= -0.3; } o.x = tmpV.x; o.z = tmpV.z;
    if (Math.abs(o.vx) + Math.abs(o.vz) < 0.05) { o.vx = o.vz = 0; o.spin = 0; }
    placeVeh(o);
  }
}
let crashT = 0, crashTold = 0;
function crash(v, impact, x, z) {
  const now = performance.now(); if (now - crashT < 250) return; crashT = now; if (v === me.veh && impact > 3) Work?.onCrash();
  const k = Math.min(1, impact / 14);
  sfx.crash(k); cam.shake = Math.max(cam.shake || 0, 0.25 + k * 0.9);
  const fl = $('hitFlash'); if (fl) { fl.style.opacity = (0.25 + k * 0.5).toFixed(2); setTimeout(() => fl.style.opacity = 0, 90); }
  for (let i = 0; i < 3 + k * 8; i++) shard(x, 0.9, z);
  try { navigator.vibrate?.(Math.round(40 + k * 160)); } catch { }
  v.dmg = Math.min(100, (v.dmg || 0) + impact * 1.4);
  for (let i = 0; i < 6 + k * 14; i++) spark(x, 0.7 + Math.random() * 0.6, z, k);
  v.mesh.userData.jolt = 0.25 + k * 0.4;
  if (impact > 6 && now - crashTold > 4000) { crashTold = now; toast(v.dmg >= 100 ? '💥 വണ്ടി കേടായി! 🔧 അമർത്തി ശരിയാക്കൂ' : '💥 ഇടിച്ചു!'); }
}
function repairVeh() {
  const v = me.veh; if (!v || !(v.dmg > 0)) return; const cost = Math.max(20, Math.round(v.dmg * 1.5));
  if (!Wallet.spend(cost)) { toast(`റിപ്പയറിന് ${cost} കോയിൻ വേണം`); return; }
  v.dmg = 0; updateCoins(); sfx.coin(); toast(`🔧 വണ്ടി ശരിയാക്കി (${cost} കോയിൻ)`);
}
// sparks and smoke
const fxs = []; let fxGeo = null;
function fxMesh(color, size) { fxGeo ||= new THREE.BoxGeometry(1, 1, 1); const m = new THREE.Mesh(fxGeo, new THREE.MeshBasicMaterial({ color, transparent: true })); m.scale.setScalar(size); scene.add(m); return m; }
function spark(x, y, z, k) { if (fxs.length > 120) return; const m = fxMesh(Math.random() < 0.5 ? '#ffd166' : '#ff8c1a', 0.08 + Math.random() * 0.06); m.position.set(x, y, z); fxs.push({ m, vx: (Math.random() - 0.5) * 9 * (0.5 + k), vy: 2 + Math.random() * 5, vz: (Math.random() - 0.5) * 9 * (0.5 + k), life: 0.35 + Math.random() * 0.3, g: 14 }); }
function shard(x, y, z) { if (fxs.length > 120) return; const m = fxMesh(Math.random() < 0.6 ? '#bfe3ff' : '#6b7280', 0.07 + Math.random() * 0.08); m.position.set(x, y, z); fxs.push({ m, vx: (Math.random() - 0.5) * 6, vy: 1 + Math.random() * 3, vz: (Math.random() - 0.5) * 6, life: 1.2, g: 12 }); }
function puff(x, y, z, color) { if (fxs.length > 120) return; const m = fxMesh(color, 0.35); m.material.opacity = 0.55; m.position.set(x + (Math.random() - 0.5) * 0.4, y, z + (Math.random() - 0.5) * 0.4); fxs.push({ m, vx: (Math.random() - 0.5) * 0.6, vy: 1.2, vz: (Math.random() - 0.5) * 0.6, life: 1.4, g: -0.3, grow: 1.4 }); }
function updateFx(dt) {
  for (let i = fxs.length - 1; i >= 0; i--) {
    const f = fxs[i]; f.life -= dt; if (f.life <= 0) { scene.remove(f.m); f.m.material.dispose(); fxs.splice(i, 1); continue; }
    f.vy -= f.g * dt; f.m.position.x += f.vx * dt; f.m.position.y = Math.max(0.05, f.m.position.y + f.vy * dt); f.m.position.z += f.vz * dt;
    if (f.grow) { f.m.scale.multiplyScalar(1 + f.grow * dt); f.m.material.opacity = Math.min(0.55, f.life * 0.5); } else f.m.rotation.x += dt * 10;
  }
}

// ================= MENU & SHARE =================
function menuPanel() {
  const bag = Object.entries(Wallet.bag());
  openPanel(`<div class="meRow"><img class="avatar" src="${avatarOf(profile)}"><div class="grow"><div class="meName">${esc(profile.n)}</div><div class="muted">നാട്: ${esc(homeName(profile.home))} • ${Wallet.get()} കോയിൻ • ${+localStorage.getItem('nv_pts') || 0} പോയിന്റ് • 📤 ${+localStorage.getItem('nv_refcount') || 0} കൂട്ടുകാരെ കൊണ്ടുവന്നു</div></div></div>
  <div class="list"><button id="mSevens" class="hi"><span>🏆 മണ്ണാർക്കാട് സെവൻസ്</span><b>⚽</b></button><button id="mPhoto" class="hi"><span>📷 എന്റെ ഫോട്ടോ ${profile.photo ? 'മാറ്റാം' : 'ഇടാം'}</span><b>${profile.photo ? '🖼️' : '+50 🪙'}</b></button><button id="mLook"><span>എന്റെ രൂപം മാറ്റാം</span><b>🧍</b></button><button id="mSky"><span>മാപ്പ് (ആകാശത്ത് നിന്ന്)</span><b>🗺️</b></button><button id="mMine" class="hi"><span>➕ എന്റെ കട ചേർക്കാം</span><b>🏪</b></button><button id="mOwner"><span>🏪 എന്റെ കട • ഓഫർ ഇടാം</span><b>🏷️</b></button><button id="mDrive"><span>ഡ്രൈവിംഗ്: ${MODE_ML[driveMode]}</span><b>🚗</b></button><button id="mGfx"><span>ഗ്രാഫിക്സ്: ${({ low: 'കുറവ് (വേഗം)', med: 'ഇടത്തരം', high: 'കൂടിയത് (ഭംഗി)' })[GFX]}</span><b>🖼️</b></button><button id="mAb"><span>🌍 ഗൾഫിൽ നിന്നാണോ കളിക്കുന്നത്: ${gulfCountry(profile.ab) ? gulfCountry(profile.ab).flag + ' ' + gulfCountry(profile.ab).ml : 'അല്ല'}</span><b>✈️</b></button><button id="mPb"><span>പെയിന്റ്ബോൾ: ${pbOff() ? 'ഓഫ്' : 'ഓൺ'}</span><b>🎨</b></button><button id="mSlap"><span>തമാശ അടി: ${slapOff() ? 'ഓഫ് (ആർക്കും അടിക്കാൻ പറ്റില്ല)' : 'ഓൺ'}</span><b>${slapOff() ? '🚫' : '👋'}</b></button></div>
  <h3>ബാഗ്</h3><div class="muted">${bag.length ? bag.map(([k, n]) => esc(k) + ' ×' + n).join(' • ') : 'ഒന്നുമില്ല. കടകളിൽ കയറി വാങ്ങൂ.'}</div>
  <h3>അക്കൗണ്ട് കോഡ്</h3><div class="muted small">പുതിയ ഫോണിലേക്ക് മാറുമ്പോൾ ഈ കോഡ് വേണം. ആർക്കും കൊടുക്കരുത്.</div><div class="list"><button id="mCode"><span>കോഡ് കോപ്പി ചെയ്യാം</span><b>🔑</b></button></div>
  <h3>സഹായം</h3><div class="muted small">നടക്കാൻ: ഇടത് വട്ടം / WASD • ക്യാമറ: സ്ക്രീൻ വലിക്കൂ • സൂം ഔട്ട് ചെയ്താൽ എല്ലാവരെയും കാണാം • 🚗 വണ്ടി (E) • വണ്ടിയിൽ: സ്റ്റിയറിംഗ് വിരൽ കൊണ്ട് തിരിക്കൂ, വലത് പെഡൽ ഓടാൻ • 👁 ഡ്രൈവർ കാഴ്ച (C) • 📯 ഹോൺ (H) • 🎤 സംസാരിക്കാൻ അമർത്തിപ്പിടിക്കൂ (V) • 💬 ചാറ്റ് (T) • 🏁 റേസ് (R) • 🗺️ മാപ്പ് (M)</div>
  <h3>🌐 ഭാഷ / Language</h3><div class="langSw" data-notr><button data-lang="ml" class="${LANG === 'ml' ? 'on' : ''}">മലയാളം</button><button data-lang="mg" class="${LANG === 'mg' ? 'on' : ''}">Manglish</button><button data-lang="en" class="${LANG === 'en' ? 'on' : ''}">English</button></div>
  <div class="list" style="margin-top:12px"><button id="mHome"><span>ഹോം സ്ക്രീനിലേക്ക്</span><b>🏠</b></button></div>`);
  $('mLook').onclick = () => { location.href = location.pathname; };
  $('mPhoto').onclick = photoPanel; $('mSevens').onclick = () => openSevensPanel();
  $('mSky').onclick = () => openTownMap(); $('mMine').onclick = () => myShopHere(); $('mOwner').onclick = () => ownerPanel(); $('mDrive').onclick = () => { nextDriveMode(); menuPanel(); }; $('mGfx').onclick = () => { const L = ['low', 'med', 'high']; const nx = L[(L.indexOf(GFX) + 1) % 3]; localStorage.setItem('nv_gfx', nx); toast('🖼️ ' + ({ low: 'കുറവ്', med: 'ഇടത്തരം', high: 'കൂടിയത്' })[nx] + '…'); setTimeout(() => { location.href = location.pathname + '?town=' + town.id + '&go=1'; }, 600); };
  $('mPb').onclick = () => { localStorage.setItem('nv_nopb', pbOff() ? '0' : '1'); toast(pbOff() ? '🎨 പെയിന്റ്ബോൾ ഓഫ്' : '🎨 പെയിന്റ്ബോൾ ഓൺ'); $('bPaint').classList.toggle('hidden', pbOff()); menuPanel(); };
  $('mAb').onclick = () => { const L = ['', ...GULF.map(c => c.id)]; profile.ab = L[(L.indexOf(profile.ab || '') + 1) % L.length]; saveProfileLocal(); const c = gulfCountry(profile.ab);
    toast(c ? `${c.flag} ${c.ml} • നിങ്ങളുടെ പേരിനൊപ്പം കൊടി കാണിക്കും` : '🌍 ഗൾഫ് കൊടി മാറ്റി'); People?.beat?.(); People?.showCount?.(); if (myTag) myTag.querySelector('.nm').textContent = (c ? c.flag + ' ' : '') + profile.n; menuPanel(); };
  $('mSlap').onclick = () => { localStorage.setItem('nv_noslap', slapOff() ? '0' : '1'); toast(slapOff() ? 'തമാശ അടി ഓഫ്. ആർക്കും നിങ്ങളെ അടിക്കാൻ പറ്റില്ല' : 'തമാശ അടി ഓൺ 👋'); menuPanel(); };
  $('mCode').onclick = () => navigator.clipboard?.writeText(Net.exportAccount()).then(() => toast('കോഡ് കോപ്പി ചെയ്തു. സുരക്ഷിതമായി വെക്കൂ'));
  $('mHome').onclick = () => location.href = location.pathname;
}
function updateCoins() { $('hCoins').textContent = Wallet.get(); }
function addPoints(n) { const p = (+localStorage.getItem('nv_pts') || 0) + n; localStorage.setItem('nv_pts', p); }
let lastScoreSave = 0;
function saveScoreSoon(force) { const now = Date.now(); if (!force && now - lastScoreSave < 120000) return; lastScoreSave = now; Net.saveScore(ACC, { n: profile.n, home: profile.home, pts: +localStorage.getItem('nv_pts') || 0, ...(Work?.scoreExtra() || {}) }); }

// ================= NETWORK =================
function myState() {
  const v = me.veh; const p = v ? { x: v.x, z: v.z, y: v.yaw } : { x: me.pos.x, z: me.pos.z, y: me.yaw };
  return { id: ACC.pid, pk: ACC.pk, n: profile.n, hm: profile.home, ab: profile.ab || '', lk: lookKey(effLook()), gr: gearBits(), f: me.char?.userData.held?.userData.model || 0, e: me.char?.userData.eat > 0 ? 1 : 0, in: me.room ? me.room.shop.id : 0, st: v ? +(me.char?.userData.steer || 0).toFixed(2) : 0, sit: me.sit ? 1 : 0,
    x: +p.x.toFixed(2), z: +p.z.toFixed(2), y: +p.y.toFixed(3), a: +me.anim.toFixed(2), v: v ? { t: v.type, id: v.id, c: v.color, s: +v.speed.toFixed(1) } : null, rd: Rides?.state() || undefined, b: me.bus ? 1 : 0, tk: me.talking ? 1 : 0, hn: me.horn, pv: me.parked, sl: me.slap && Date.now() < me.slap.until ? { to: me.slap.to, k: me.slap.k } : 0, ns: slapOff() ? 1 : 0, dz: me.dizzy > 0 ? 1 : 0, ts: Date.now() };
}
function myProfileMsg() { return { pid: ACC.pid, pk: ACC.pk, n: profile.n, hm: profile.home, photo: isKid(profile) ? null : (profile.photo || null) }; }
let mySec = 1;
const secLabel = () => mySec > 1 ? ` · ഭാഗം ${mySec}` : '';
const inviteQ = () => `?town=${town?.id || homeId() || 'mannarkkad'}${mySec > 1 ? '&s=' + mySec : ''}&ref=${ACC.pk}`;
async function connectNet() {
  if (PREVIEW) { $('bMic').classList.add('hidden'); setTimeout(() => toast('ഇത് ടെസ്റ്റ് പേജ്: ഒറ്റയ്ക്ക് കളിക്കാം. ഒരുമിച്ചുള്ള കളിയും വോയിസും ലൈവ് ലിങ്കിൽ.'), 1500); return; }
  // A busy town is split into sections of up to 20 so every phone stays smooth. Friends invited by link
  // land in the inviter's section when it has room.
  const want = parseInt(params.get('s')) || 0;
  try { mySec = await Promise.race([Net.pickSection(town.id, want), new Promise(r => setTimeout(() => r(want || 1), 3500))]); } catch { mySec = want || 1; }
  if (want && mySec !== want) toast(`കൂട്ടുകാരുടെ ഭാഗം ഫുള്ളാണ് (20 പേർ). നിങ്ങൾ ഭാഗം ${mySec}-ൽ`);
  else if (mySec > 1) toast(`${town.ml} തിരക്കിലാണ്. നിങ്ങൾ ഭാഗം ${mySec}-ൽ`);
  const beat = () => Net.hereBeat(ACC, town.id, mySec).catch(() => { }); beat(); setInterval(beat, 60000);
  net = Net.joinTown(town.id, ACC, {
    onState(d, via) {
      if (!d || d.id === ACC.pid || typeof d.x !== 'number') return;
      let r = remotes.get(d.id); if (!r) r = addRemote(d);
      if (d.ts && r.ts && d.ts < r.ts) return;
      r.ts = d.ts || Date.now(); r.seen = performance.now(); r.via = via;
      const lk = String(d.lk || '') + '|' + (d.gr | 0) + '|' + (r.photo ? 1 : 0); if (lk !== r.lookKey) { r.lookKey = lk; r.look = decodeLook(d.lk) || normLook({}); rebuildRemoteChar(r, d); }
      if ((d.f || 0) !== (r.food || 0)) { r.food = d.f || 0; if (r.char) holdFood(r.char, r.food || null); }
      if (r.char) { r.char.userData.eat = d.e ? (r.char.userData.eat || 0.0001) : r.char.userData.eat; r.char.userData.steer = d.st || 0; }
      r.room = d.in || 0; r.sit = !!d.sit; if (d.pk && /^[0-9a-f]{64}$/.test(d.pk)) r.pk = d.pk;
      r.tx = d.x; r.tz = d.z; r.ty = d.y; r.a = d.a || 0; r.talk = !!d.tk; r.onBus = !!d.b; r.steer = d.st || 0;
      if (d.n && (d.n !== r.n || (d.ab || '') !== (r.ab || ''))) { r.n = String(d.n).slice(0, 20); r.hm = d.hm; r.ab = /^[a-z]{2}$/.test(d.ab || '') ? d.ab : ''; r.tagName.innerHTML = `${gulfCountry(r.ab) ? gulfCountry(r.ab).flag + ' ' : ''}${esc(r.n)} <small>${esc(homeName(r.hm))}</small>`; if (!r.photoSet) r.img.src = avatarOf({ n: r.n, look: r.look }); }
      if (d.hn && d.hn !== r.hn) { if (r.hn !== undefined) sfx.horn(r.vehType || 'car', distVol(r.group.position)); r.hn = d.hn; }
      setRemoteVehicle(r, d.v); Rides?.remote(r, d.rd);
      r.ns = !!d.ns; r.dz = !!d.dz; onRemoteSlap(r, d.sl);
      if (d.pv && d.pv.ts > (r.pvTs || 0)) { r.pvTs = d.pv.ts; const pv = vehicles.find(x => x.id === d.pv.id); if (pv && pv.driver !== ACC.pid && !pv.own) { pv.x = d.pv.x; pv.z = d.pv.z; pv.yaw = d.pv.yaw; placeVeh(pv); } }
      if (!r.profileAsked && d.pk) { r.profileAsked = true; Net.fetchProfile(d.pk).then(p => { if (p?.photo) setRemotePhoto(r, p.photo); }); }
    },
    onChat(c) { const r = remotes.get(c.pid); const n = c.n || r?.n || '?'; chatLine(n, c.t); if (r) r.bubble = { t: c.t, until: performance.now() + 6000 }; sfx.pop(); },
    onProfile(p) { const r = remotes.get(p.pid); if (r && p.photo) setRemotePhoto(r, p.photo); },
    onProfileRequest(send) { send(myProfileMsg()); },
    onLeave(pid) { const r = remotes.get(pid); if (r && r.via === 'p2p') r.seen = performance.now() - 4000; },
    onStream(stream, getPid) { const old = voices.find(v => v.id === stream.id); if (old) { old.a.srcObject = stream; old.a.play().catch(() => { }); return; } const a = new Audio(); a.srcObject = stream; a.autoplay = true; a.playsInline = true; a.volume = 0; a.play().catch(() => { }); voices.push({ a, getPid, id: stream.id }); },
  }, mySec);
  setInterval(() => net.state(myState()), 100);
  setTimeout(() => net.profile(myProfileMsg()), 3000);
}
function setRemotePhoto(r, photo) {
  if (!photoOk(photo) || r.photo === photo) return; r.img.src = photo; r.photoSet = true; r.photo = photo;
  if (r.look?.face) withFace(photo, () => { r.lookKey = ''; }); else r.lookKey = '';
}
function clearRemotePhoto(r) { r.photo = null; r.photoSet = false; r.img.src = avatarOf({ n: r.n, look: r.look }); r.lookKey = ''; }

// ================= PROFILE PHOTO =================
// Every player can put up a photo from the gallery (or the camera). It is cut to a circle, made small (160 px) and kept
// with the profile on the free relays, the same as the name. Players can report a photo; the admin dashboard can
// take any photo down, and a taken-down photo never shows again. A child's photo stays on their own phone.
let HIDDENP = new Set(); const myReported = new Set(JSON.parse(localStorage.getItem('nv_prep') || '[]'));
const photoOk = ph => typeof ph === 'string' && ph.startsWith('data:image/') && ph.length < 60000 && !HIDDENP.has(Net.phash(ph)) && !myReported.has(Net.phash(ph));
function refreshMyAvatar() { const a = avatarOf(profile); $('hAvatar').src = a; myTag?.querySelector('img')?.setAttribute('src', a); }
async function loadHiddenPhotos() {
  try { HIDDENP = (await Net.fetchHiddenPhotos(ADMIN_PK)).hidden; } catch { return; }
  for (const r of remotes.values()) if (r.photo && !photoOk(r.photo)) clearRemotePhoto(r);
  if (profile.photo && HIDDENP.has(Net.phash(profile.photo))) { profile.photo = null; profile.look.face = 0; saveProfile(); rebuildMyChar(); refreshMyAvatar(); toast('📷 നിങ്ങളുടെ ഫോട്ടോ അഡ്മിൻ മാറ്റി. വേറെ ഫോട്ടോ ഇടാം'); }
}
async function reportPhoto(pk, n, photo) {
  if (!photo) return; const h = Net.phash(photo); myReported.add(h); localStorage.setItem('nv_prep', JSON.stringify([...myReported].slice(-200)));
  for (const r of remotes.values()) if (r.photo === photo) clearRemotePhoto(r);
  const ok = await Net.reportPhoto(ACC, pk, { n, h }); toast(ok ? '🚩 റിപ്പോർട്ട് ചെയ്തു. ഇനി ഈ ഫോട്ടോ നിങ്ങൾക്ക് കാണില്ല. അഡ്മിൻ നോക്കും' : 'നെറ്റ് കിട്ടിയില്ല. ഒന്നുകൂടി നോക്കൂ');
}
function photoPanel() {
  const kid = isKid(profile);
  openPanel(`<h2>📷 എന്റെ ഫോട്ടോ</h2>
    <div class="phWrap"><canvas id="phCv" width="240" height="240" class="hidden"></canvas><img id="phNow" src="${esc(avatarOf(profile))}" alt=""></div>
    <input id="phZoom" class="hidden" type="range" min="1" max="3" step="0.01" value="1"><p id="phDrag" class="muted small hidden">വലിച്ച് നീക്കി മുഖം വട്ടത്തിനുള്ളിലാക്കൂ</p>
    <p class="muted small">${kid ? 'കുട്ടികളുടെ ഫോട്ടോ ഈ ഫോണിൽ മാത്രം കാണും. മറ്റുള്ളവർക്ക് കാർട്ടൂൺ മുഖം.' : 'ഫോട്ടോ എല്ലാ കളിക്കാർക്കും കാണാം. മോശം ഫോട്ടോ അഡ്മിൻ മാറ്റും.'}</p>
    <input id="phFile" type="file" accept="image/*" hidden>
    <div class="list"><button id="phPick" class="hi"><span>🖼️ ${profile.photo ? 'ഫോട്ടോ മാറ്റാം (ഗാലറി / ക്യാമറ)' : 'ഗാലറിയിൽ നിന്ന് ഫോട്ടോ ഇടാം'}</span><b>${localStorage.getItem('nv_photo_bonus') ? '➜' : '+50 🪙'}</b></button>
    <button id="phSave" class="hidden"><span>✔️ ഈ ഫോട്ടോ ഇടാം</span><b>💾</b></button>
    <button id="phFace"><span>🙂 കഥാപാത്രത്തിന്റെ മുഖം: ${profile.look.face ? 'എന്റെ ഫോട്ടോ' : 'സാധാരണ മുഖം'}</span><b>🔁</b></button>
    ${profile.photo ? '<button id="phDel"><span>🗑️ ഫോട്ടോ കളയാം</span><b>✕</b></button>' : ''}</div>`);
  const cv = $('phCv'), g = cv.getContext('2d'); let img = null, zoom = 1, ox = 0, oy = 0, drag = null, out = null;
  const draw = () => { if (!img) return; g.fillStyle = '#000'; g.fillRect(0, 0, 240, 240); const s = Math.max(240 / img.width, 240 / img.height) * zoom; const w = img.width * s, h = img.height * s; ox = clamp(ox, 240 - w, 0); oy = clamp(oy, 240 - h, 0); g.drawImage(img, ox, oy, w, h);
    const o = document.createElement('canvas'); o.width = o.height = 160; o.getContext('2d').drawImage(cv, 0, 0, 240, 240, 0, 0, 160, 160); out = o.toDataURL('image/jpeg', 0.8); };
  $('phPick').onclick = () => $('phFile').click();
  $('phFile').onchange = e => { const f = e.target.files?.[0]; if (!f) return; const rd = new FileReader();
    rd.onload = () => { img = new Image(); img.onload = () => { zoom = 1; const s = Math.max(240 / img.width, 240 / img.height); ox = (240 - img.width * s) / 2; oy = (240 - img.height * s) / 2; $('phZoom').value = 1;
      for (const id of ['phCv', 'phZoom', 'phDrag', 'phSave']) $(id).classList.remove('hidden'); $('phNow').classList.add('hidden'); draw(); };
      img.onerror = () => toast('📷 ഈ ഫോട്ടോ പറ്റിയില്ല, വേറെ എടുക്കൂ'); img.src = rd.result; };
    rd.readAsDataURL(f); };
  $('phZoom').oninput = e => { const z = +e.target.value; ox = 120 - (120 - ox) * z / zoom; oy = 120 - (120 - oy) * z / zoom; zoom = z; draw(); };
  cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture?.(e.pointerId); };
  cv.onpointermove = e => { if (!drag) return; const k = 240 / (cv.clientWidth || 240); ox += (e.clientX - drag[0]) * k; oy += (e.clientY - drag[1]) * k; drag = [e.clientX, e.clientY]; draw(); };
  cv.onpointerup = cv.onpointercancel = () => { drag = null; };
  $('phSave').onclick = () => { if (!out) return; const first = !profile.photo; profile.photo = out; if (first) profile.look.face = 1; saveProfile(); net?.profile(myProfileMsg()); rebuildMyChar(); refreshMyAvatar(); People?.beat?.();
    if (!localStorage.getItem('nv_photo_bonus')) { localStorage.setItem('nv_photo_bonus', '1'); Wallet.add(50, 'photo'); updateCoins(); toast('📷 ഫോട്ടോ ഇട്ടു! +50 കോയിൻ'); } else toast('📷 ഫോട്ടോ മാറ്റി'); photoPanel(); };
  $('phFace').onclick = () => { if (!profile.photo) { toast('ആദ്യം ഫോട്ടോ ഇടൂ 📷'); return; } profile.look.face = profile.look.face ? 0 : 1; saveProfile(); rebuildMyChar(); photoPanel(); };
  if ($('phDel')) $('phDel').onclick = () => { profile.photo = null; profile.look.face = 0; saveProfile(); net?.profile(myProfileMsg()); rebuildMyChar(); refreshMyAvatar(); toast('🗑️ ഫോട്ടോ കളഞ്ഞു'); photoPanel(); };
}
// players who joined before photos were asked for: a gentle reminder now and then (not for children)
function photoNudge() {
  if (profile.photo || isKid(profile)) return; const last = +localStorage.getItem('nv_photo_nudge') || 0; if (Date.now() - last < 3 * 864e5) return;
  localStorage.setItem('nv_photo_nudge', Date.now()); setTimeout(() => { if (busyOverlay() || !$('panel').classList.contains('hidden') || me.room) return; photoPanel(); }, 9000);
}
const voices = [];
const HEAR = 10; // metres: how far a voice carries
// every second: link my microphone only to the players near me (a little further than 10 m, so a voice is ready as they walk up)
let voiceT = 0;
function voiceNearby() { if (!net?.voiceNear) return; const mp = myXZ(), myRoom = me.room?.shop.id || 0, s = new Set(); for (const [pid, r] of remotes) { if ((r.room || 0) !== myRoom) continue; const d = Math.hypot(r.group.position.x - mp.x, r.group.position.z - mp.z); if (d < (r.vlink ? 30 : 22)) { s.add(pid); r.vlink = true; } else r.vlink = false; } net.voiceNear(s); }
const nearCount = () => { const mp = myXZ(), myRoom = me.room?.shop.id || 0; let n = 0; for (const r of remotes.values()) if ((r.room || 0) === myRoom && Math.hypot(r.group.position.x - mp.x, r.group.position.z - mp.z) < HEAR) n++; return n; };
function addRemote(d) {
  const group = new THREE.Group(); scene.add(group);
  const tag = document.createElement('div'); tag.className = 'tag'; tag.innerHTML = '<div class="bub hidden"></div><img><div class="nm"></div>'; $('tags').appendChild(tag);
  const r = { id: d.id, group, tag, img: tag.querySelector('img'), tagName: tag.querySelector('.nm'), bub: tag.querySelector('.bub'), tx: d.x, tz: d.z, ty: d.y, phase: 0, seen: performance.now() };
  group.position.set(d.x, 0, d.z); remotes.set(d.id, r); r.img.src = avatarOf({ n: d.n }); r.img.onclick = e => { e.stopPropagation(); People?.card(r.id); };
  return r;
}
function rebuildRemoteChar(r, d) {
  if (r.char) r.char.parent?.remove(r.char);
  r.char = charFor(r.look, r.photo); (r.veh || r.group).add(r.char); if (r.veh) seat(r.char, r.vehType);
  setGear(r.char, { helmet: !!((d.gr | 0) & 1), umbrella: !!((d.gr | 0) & 2) }); if (r.food) holdFood(r.char, r.food);
}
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
  if (r.char) { r.char.parent?.remove(r.char); (r.veh || r.group).add(r.char); if (r.veh) seat(r.char, r.vehType); else { r.char.position.set(0, 0, 0); r.char.rotation.set(0, 0, 0); r.char.userData.grip = null; r.char.userData.straddle = false; } }
}
function removeRemote(r) { scene.remove(r.group); r.tag.remove(); if (r.vehId) { const pv = vehicles.find(x => x.id === r.vehId); if (pv) { pv.driver = null; pv.mesh.visible = true; } } remotes.delete(r.id); }
function distVol(p) { const d = p.distanceTo(me.veh ? me.veh.mesh.position : me.pos); return clamp(1 - d / 70, 0, 1); }

// ---------- voice ----------
let micStream = null;
let micHeld = false;
async function micDown() {
  resumeAudio(); micHeld = true;
  if (!micStream) {
    try { micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); micStream.getAudioTracks().forEach(t => t.enabled = false); net?.voice(micStream); toast('മൈക്ക് റെഡി. അമർത്തിപ്പിടിച്ച് സംസാരിക്കൂ 🎤'); return; }
    catch { toast('മൈക്ക് അനുവദിച്ചില്ല. ബ്രൗസർ സെറ്റിംഗ്സിൽ മൈക്ക് ഓൺ ചെയ്യൂ'); return; }
  }
  if (!micHeld) return; // let go while the phone was still asking for the mic: don't leave it on
  micStream.getAudioTracks().forEach(t => t.enabled = true); me.talking = true; $('bMic').classList.add('on'); voiceNearby();
  const n = nearCount(); $('bMic').dataset.n = n; const now = performance.now();
  if (!n && now - (micDown.warn || -1e9) > 20000) { micDown.warn = now; toast('🎤 10 മീറ്ററിനുള്ളിൽ ആരുമില്ല. അടുത്ത് ചെന്ന് സംസാരിക്കൂ'); }
}
function micUp() { micHeld = false; if (micStream) micStream.getAudioTracks().forEach(t => t.enabled = false); me.talking = false; $('bMic').classList.remove('on'); delete $('bMic').dataset.n; }
// ================= AUDIO =================
let AC = null, eng = null, rainGain = null;
const sfx = { door() { }, coin() { }, horn() { }, beep() { }, win() { }, bell() { }, pop() { }, crash() { } };
function initAudio() {
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  const master = AC.createGain(); master.gain.value = 0.7; master.connect(AC.destination); MASTER = master;
  const tone = (f, dur, type = 'sine', vol = 0.2, at = 0, slide = 0) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, AC.currentTime + at); if (slide) o.frequency.linearRampToValueAtTime(f + slide, AC.currentTime + at + dur); g.gain.setValueAtTime(0, AC.currentTime + at); g.gain.linearRampToValueAtTime(vol, AC.currentTime + at + 0.01); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + at + dur); o.connect(g); g.connect(master); o.start(AC.currentTime + at); o.stop(AC.currentTime + at + dur + 0.05); };
  // a street dog's woof and a crow's caw
  sfx.bark = (v = 1) => { tone(520, 0.09, 'sawtooth', 0.11 * v, 0, -260); tone(480, 0.1, 'sawtooth', 0.1 * v, 0.17, -240); };
  sfx.caw = (v = 1) => { tone(820, 0.22, 'sawtooth', 0.05 * v, 0, -330); tone(780, 0.2, 'sawtooth', 0.045 * v, 0.3, -320); };
  sfx.door = () => { tone(140, 0.12, 'square', 0.12); tone(90, 0.15, 'square', 0.1, 0.06); };
  sfx.coin = () => { tone(988, 0.08, 'square', 0.12); tone(1319, 0.25, 'square', 0.12, 0.08); };
  sfx.horn = (t = 'car', vol = 1) => { if (vol <= 0.02) return; if (t === 'auto') { tone(620, 0.18, 'square', 0.18 * vol); tone(620, 0.22, 'square', 0.18 * vol, 0.24); } else if (t === 'bike') tone(760, 0.35, 'square', 0.15 * vol); else { tone(410, 0.5, 'sawtooth', 0.13 * vol); tone(515, 0.5, 'sawtooth', 0.11 * vol); } };
  sfx.beep = (hi) => tone(hi ? 880 : 520, 0.25, 'square', 0.15);
  sfx.slap = (v = 1) => { tone(2200, 0.05, 'square', 0.22 * v, 0, -1400); tone(300, 0.08, 'triangle', 0.25 * v, 0, -150); tone(520, 0.45, 'sine', 0.12 * v, 0.08, 520); };
  sfx.revBeep = () => { tone(1150, 0.32, 'square', 0.05); };
  sfx.win = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.2, i * 0.12));
  sfx.bell = () => { tone(1568, 0.5, 'sine', 0.2); tone(2093, 0.5, 'sine', 0.1, 0.02); };
  sfx.pop = () => tone(700, 0.08, 'sine', 0.12, 0, 300);
  const nbuf = AC.createBuffer(1, AC.sampleRate * 0.6, AC.sampleRate); { const c = nbuf.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / c.length, 2.2); }
  sfx.scrape = (k = 0.5) => { // side of the vehicle rubbing the kerb: a short gritty rasp
    const n = AC.createBufferSource(); n.buffer = nbuf; const f = AC.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1800; const g = AC.createGain(); const t = AC.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.08 * k, t + 0.04); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4); n.connect(f); f.connect(g); g.connect(master); n.start(t); n.stop(t + 0.45);
  };
  sfx.crash = (k = 0.5) => { // a thud, crunching metal and glass
    const n = AC.createBufferSource(); n.buffer = nbuf; const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700 + Math.random() * 900; f.Q.value = 0.7; const g = AC.createGain(); g.gain.value = 0.25 + k * 0.6; n.connect(f); f.connect(g); g.connect(master); n.start();
    tone(85, 0.28, 'sine', 0.35 + k * 0.4, 0, -45); tone(220 + Math.random() * 140, 0.14, 'square', 0.05 + k * 0.08, 0.02, -80);
    if (k > 0.5) { tone(2600, 0.09, 'triangle', 0.05, 0.05); tone(3300, 0.08, 'triangle', 0.04, 0.1); }
  };
  // engine
  const o1 = AC.createOscillator(), o2 = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(), lfo = AC.createOscillator(), lfoG = AC.createGain();
  o1.type = 'sawtooth'; o2.type = 'square'; lp.type = 'lowpass'; lp.frequency.value = 600; g.gain.value = 0; lfo.frequency.value = 18; lfoG.gain.value = 0;
  o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(master); lfo.connect(lfoG); lfoG.connect(g.gain); o1.start(); o2.start(); lfo.start();
  eng = { o1, o2, g, lp, lfo, lfoG, on: false, type: 'car' };
  // rain noise
  const buf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const ch = buf.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  const src = AC.createBufferSource(); src.buffer = buf; src.loop = true; const rf = AC.createBiquadFilter(); rf.type = 'lowpass'; rf.frequency.value = 1400; rainGain = AC.createGain(); rainGain.gain.value = 0; src.connect(rf); rf.connect(rainGain); rainGain.connect(master); src.start();
}
// flowing water: a soft, slowly moving rush that grows as you come near the river
let riverG = null;
function makeRiverSound() {
  if (!AC || riverG) return; const len = AC.sampleRate * 3; const b = AC.createBuffer(1, len, AC.sampleRate); const c = b.getChannelData(0); let last = 0;
  for (let i = 0; i < len; i++) { last = last * 0.97 + (Math.random() * 2 - 1) * 0.03; c[i] = last * 9 + (Math.random() * 2 - 1) * 0.08; }
  const src = AC.createBufferSource(); src.buffer = b; src.loop = true; const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.6;
  const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = 0.23; lg.gain.value = 350; lfo.connect(lg); lg.connect(bp.frequency); lfo.start();
  riverG = AC.createGain(); riverG.gain.value = 0; src.connect(bp); bp.connect(riverG); riverG.connect(AC.destination); src.start();
}
function updateRiverSound() {
  if (!AC) return; makeRiverSound(); if (!riverG) return; const p = myXZ(); const d = me.room ? 999 : W.riverDist(p.x, p.z);
  riverG.gain.setTargetAtTime(d < 70 ? 0.22 * Math.pow(1 - Math.max(0, d) / 70, 1.6) : 0, AC.currentTime, 0.4);
}
// night by the fields and ponds: frogs croaking and crickets, louder the closer you are
let nightG = null, frogT = 0;
function makeNightSound() {
  if (!AC || nightG) return; nightG = AC.createGain(); nightG.gain.value = 0; nightG.connect(AC.destination);
  // crickets: a high, pulsing chirr
  const o = AC.createOscillator(); o.type = 'sine'; o.frequency.value = 4400; const am = AC.createGain(); am.gain.value = 0; const lfo = AC.createOscillator(); lfo.frequency.value = 27; const lg = AC.createGain(); lg.gain.value = 0.5;
  lfo.connect(lg); lg.connect(am.gain); const slow = AC.createOscillator(); slow.frequency.value = 0.7; const sg = AC.createGain(); sg.gain.value = 0.35; slow.connect(sg); sg.connect(am.gain);
  const cg = AC.createGain(); cg.gain.value = 0.05; o.connect(am); am.connect(cg); cg.connect(nightG); o.start(); lfo.start(); slow.start();
}
function frogCroak(vol) {
  // a frog: a short, throaty, falling pulse train, two or three times
  const t0 = AC.currentTime, n = 2 + Math.floor(Math.random() * 3), f = 140 + Math.random() * 120;
  for (let i = 0; i < n; i++) {
    const t = t0 + i * (0.16 + Math.random() * 0.05); const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.25, t); o.frequency.exponentialRampToValueAtTime(f * 0.8, t + 0.12);
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
    o.connect(lp); lp.connect(g); g.connect(nightG); o.start(t); o.stop(t + 0.15);
  }
}
function updateNightSound(dt) {
  if (!AC || !W.country) return; makeNightSound(); if (!nightG) return; const p = myXZ(); const night = W.uNight.value;
  const d = me.room ? 999 : W.country.wetDist(p.x, p.z); const k = night > 0.4 && d < 90 ? Math.pow(1 - Math.max(0, d) / 90, 1.3) * Math.min(1, (night - 0.4) * 3) : 0;
  nightG.gain.setTargetAtTime(k, AC.currentTime, 0.6);
  if (k > 0.05 && (frogT -= dt) <= 0) { frogT = 0.4 + Math.random() * 1.8; frogCroak(0.03 + Math.random() * 0.03); }
}
function resumeAudio() { if (AC && AC.state !== 'running') AC.resume().catch(() => { }); voices.forEach(v => v.a.play().catch(() => { })); }
function engineOn(t) { if (!eng) return; eng.on = true; eng.type = t; eng.lfoG.gain.value = t === 'auto' ? 0.05 : t === 'bike' ? 0.03 : 0.01; }
function engineOff() { if (!eng) return; eng.on = false; }
function updateEngine(speed, rpm, shifting) {
  if (!eng) return; const t = AC.currentTime; const s = Math.abs(speed);
  const base = { auto: 55, car: 38, bike: 60, jeep: 34, bus: 30 }[eng.type] || 40;
  if (rpm != null) { const span = { auto: 90, car: 130, bike: 190, jeep: 110, bus: 70 }[eng.type] || 120; const f = base + (shifting ? 0.35 : rpm) * span; eng.o1.frequency.setTargetAtTime(f, t, shifting ? 0.03 : 0.07); eng.o2.frequency.setTargetAtTime(f * 0.5, t, 0.07); }
  else { eng.o1.frequency.setTargetAtTime(base + s * (eng.type === 'bike' ? 7 : 4.5), t, 0.08); eng.o2.frequency.setTargetAtTime((base + s * 4.5) * 0.5, t, 0.08); }
  eng.lp.frequency.setTargetAtTime(260 + s * 22, t, 0.12); eng.lfo.frequency.setTargetAtTime(eng.type === 'auto' ? 14 + s : 30, t, 0.1);
  eng.g.gain.setTargetAtTime(eng.on ? (eng.type === 'bus' ? 0.03 : 0.018) + Math.min(0.025, s * 0.0012) : 0, t, 0.2);
}
function horn() { resumeAudio(); me.horn = (me.horn + 1) % 1000; sfx.horn(me.veh ? me.veh.type : 'bike', 1); }
// ================= WORLD TIME, WEATHER =================
// ---- rain vote: each player says rain or no rain; the town gets rain only while most recent votes want it ----
let rainCount = { yes: 0, no: 0 };
async function pollRain() { if (!town) return; const v = await Net.fetchRainVotes(town.id); const mine = localStorage.getItem('nv_rainvote_' + town.id); const at = +localStorage.getItem('nv_rainvote_at') || 0;
  // count my own fresh vote even before the relays have it
  if (mine && Date.now() - at < 30 * 60000 && v.yes + v.no === 0) v[mine === 'y' ? 'yes' : 'no']++;
  rainCount = v; const want = v.yes > v.no ? 1 : 0; if (want !== rainVote && v.yes + v.no) toast(want ? '🌧️ കൂടുതൽ പേർ മഴ ചോദിച്ചു. മഴ വരുന്നു…' : '☀️ മഴ മാറി'); rainVote = want; }
function rainPanel() {
  const mine = localStorage.getItem('nv_rainvote_' + town.id), fresh = Date.now() - (+localStorage.getItem('nv_rainvote_at') || 0) < 30 * 60000;
  openPanel(`<h2>🌦️ ${esc(town.ml)}: മഴ വേണോ?</h2><p class="muted">കൂടുതൽ പേർ മഴ വേണം എന്ന് പറഞ്ഞാൽ ഈ പട്ടണത്തിൽ എല്ലാവർക്കും മഴ പെയ്യും. ഒരു വോട്ട് 30 മിനിറ്റ് നിൽക്കും.</p>
    <div class="msRow"><div class="offer"><div class="grow"><div class="ot">🌧️ മഴ വേണം</div><div class="muted small">${rainCount.yes} പേർ</div></div></div><div class="offer"><div class="grow"><div class="ot">☀️ വേണ്ട</div><div class="muted small">${rainCount.no} പേർ</div></div></div></div>
    <div class="list"><button id="rvY" class="${fresh && mine === 'y' ? 'hi' : ''}"><span>🌧️ മഴ വേണം${fresh && mine === 'y' ? ' ✔️' : ''}</span><b></b></button><button id="rvN" class="${fresh && mine === 'n' ? 'hi' : ''}"><span>☀️ മഴ വേണ്ട${fresh && mine === 'n' ? ' ✔️' : ''}</span><b></b></button></div>
    <p class="muted small">ഇപ്പോൾ: ${rainVote ? 'മഴ 🌧️' : 'മഴ ഇല്ല ☀️'} • സമയം കേരളത്തിലെ ശരിക്കുള്ള സമയം പോലെ</p>`);
  const vote = async y => { localStorage.setItem('nv_rainvote_' + town.id, y ? 'y' : 'n'); localStorage.setItem('nv_rainvote_at', Date.now()); toast('വോട്ട് ചെയ്തു ✔️'); await Net.saveRainVote(ACC, town.id, y); await pollRain(); rainPanel(); };
  $('rvY').onclick = () => vote(true); $('rvN').onclick = () => vote(false);
}
// the sky follows the real clock in Kerala (IST): real night is night in the game, real day is day
let rainLines = null, raining = 0, rainVote = 0;
const istDay = (now = Date.now()) => (((now / 1000 + 5.5 * 3600) % 86400) + 86400) % 86400 / 86400;
function hash1(n) { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }
function updateEnvironment(dt) {
  const t = istDay(); // sunrise about 6:30, sunset about 6:20 in the evening
  const ang = (t - 0.269) * Math.PI * 2; const sunUp = Math.sin(ang);
  const night = clamp(1 - (sunUp + 0.12) / 0.3, 0, 1);
  raining += (rainVote - raining) * Math.min(1, dt * 0.15); // rain only when most players in the town want it
  updateRiverSound();
  updateNightSound(dt);
  W.uNight.value = night; if (W.stars) { const t = performance.now() / 1000; for (let i = 0; i < W.stars.length; i++) W.stars[i].rotation.z = Math.sin(t * 1.3 + i) * 0.09; } if (W.sevensGlow) { W.sevensGlow.opacity = 0.05 + night * 0.6; W.sevensPool.opacity = night * 0.5; }
  const p = me.veh ? me.veh.mesh.position : me.pos;
  sun.position.set(p.x + Math.cos(ang) * 120, Math.max(8, sunUp * 160), p.z + 60); sun.target.position.copy(p);
  sun.intensity = (1 - night) * 2.0 * (1 - raining * 0.5) + 0.05; sun.color.setHSL(0.085, 0.75, 0.55 + 0.22 * clamp(sunUp * 2, 0, 1)); // warm Kerala sun, golden low in the sky
  hemi.intensity = (0.75 + (1 - night) * 0.5 * (1 - raining * 0.3)) * (ENV ? 0.72 : 1); hemi.color.set(night > 0.5 ? '#9fb4e8' : '#e8f1ff'); hemi.groundColor.set(night > 0.5 ? '#3a3a40' : '#8a6e4a');
  // inside a shop the tube lights are on, day or night: bright, neutral light so faces and clothes show their real colours
  if (me.room) { hemi.intensity = 1.55; hemi.color.set('#fffaf0'); sun.intensity = Math.max(sun.intensity, 0.9); }
  fill.position.copy(camera.position); fill.target.position.set(me.pos.x, 1.2, me.pos.z); fill.intensity = me.room ? 1.0 : 0.3;
  const dayTop = new THREE.Color('#3a8fe8'), dayBot = new THREE.Color('#f7e7c6'), duskTop = new THREE.Color('#4f7fd0'), duskBot = new THREE.Color('#ffb26a'), nightTop = new THREE.Color('#050a1c'), nightBot = new THREE.Color('#152447'), rainC = new THREE.Color('#7d8a96');
  const dusk = clamp(1 - Math.abs(sunUp) / 0.38, 0, 1) * (1 - night * 0.6); // a long golden hour, morning and evening
  const top = dayTop.clone().lerp(duskTop, dusk).lerp(nightTop, night).lerp(rainC.clone().multiplyScalar(1 - night * 0.8), raining * 0.7);
  const bot = dayBot.clone().lerp(duskBot, dusk).lerp(nightBot, night).lerp(rainC.clone().multiplyScalar(1 - night * 0.8), raining * 0.8);
  W.skyU.top.value.copy(top); W.skyU.bottom.value.copy(bot);
  if (W.skyU.sunDir) { W.skyU.sunDir.value.set(Math.cos(ang), sunUp, 0.35).normalize(); W.skyU.cloud.value = 0.35 + raining * 0.65; W.skyU.night.value = night; }
  // light from the whole sky: refreshed now and then as the day turns, so walls, glass and water pick up its colour
  if (ENV && (envT -= dt) <= 0) { envT = 8; const tex = ENV.update(top, bot, new THREE.Color(night > 0.5 ? '#1a2418' : '#5d6b45')); if (tex) { scene.environment = tex; scene.environmentIntensity = 0.55 * (1 - night * 0.75); } } scene.fog.color.copy(bot); scene.fog.far = 560 - raining * 260; scene.fog.near = 90 - raining * 50;
  W.sky.position.copy(camera.position);
  W.glowMat.opacity = night; W.poolMat.opacity = night * 0.45; W.lampMat.color.set(night > 0.3 ? '#fff3c4' : '#555b60');
  for (const [m, a, b, basic] of W.nightMats) { if (basic) continue; m.emissive.set(a).lerp(new THREE.Color(b), night); }
  W.roadMats.forEach(m => m.roughness = 0.9 - raining * 0.55);
  W.waterMat.color.set(night > 0.5 ? '#123a4c' : town.palette.water);
  renderer.toneMappingExposure = me.room ? 1.05 : 1.08 + night * 0.6; W.hillMat && W.hillMat.color.set(night > 0.5 ? '#2c4660' : '#b8d4a4');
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
  // paddy fields and ponds
  if (W.country) { g.fillStyle = '#86b84a'; for (const c of W.country.cells) { const [x, y] = P(c.x, c.z); g.fillRect(x, y, 36 * mmScale + 0.5, 36 * mmScale + 0.5); } g.fillStyle = '#3a8fb7'; for (const pd of W.country.ponds) { const [x, y] = P(pd.x, pd.z); g.beginPath(); g.arc(x, y, Math.max(2, pd.w / 2 * mmScale), 0, 7); g.fill(); } }
  for (const r of W.roads) { g.strokeStyle = r.lane ? '#d9c3a5' : r.main ? '#ffd166' : '#f1f1f1'; g.lineWidth = Math.max(r.lane ? 1.5 : 3, r.hw * 2 * mmScale); g.beginPath(); r.gpts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...P(...p))); g.stroke(); }
  g.fillStyle = '#0f4c81'; for (const p of W.places) { const [x, y] = P(p.x, p.z); g.fillRect(x - 3, y - 3, 6, 6); }
}
function drawMinimap() {
  const cv = $('minimap'), g = cv.getContext('2d'); const b = W.bounds; const p = myXZ(); const R = 150;
  const k = cv.width / (2 * R);
  g.save(); g.clearRect(0, 0, 300, 300); g.beginPath(); g.arc(150, 150, 150, 0, 7); g.clip(); g.fillStyle = '#4f7d3c'; g.fillRect(0, 0, 300, 300);
  g.translate(150, 150); g.rotate(cam.yaw - Math.PI); g.scale(k / mmScale, k / mmScale);
  g.drawImage(mmBase, -(p.x - b.minX) * mmScale, -(p.z - b.minZ) * mmScale);
  g.restore();
  g.save(); g.translate(150, 150); g.rotate(cam.yaw - Math.PI);
  const dot = (x, z, c, r = 6) => { let dx = (x - p.x) * k, dz = (z - p.z) * k; const L = Math.hypot(dx, dz); if (L > 138) { dx *= 138 / L; dz *= 138 / L; } g.fillStyle = c; g.beginPath(); g.arc(dx, dz, r, 0, 7); g.fill(); };
  for (const n of npcs) if (n.kind === 'bus') { const dx = n.pos.x - p.x, dz = n.pos.z - p.z; if (Math.hypot(dx, dz) < R) dot(n.pos.x, n.pos.z, '#e63946', 5); }
  for (const r of remotes.values()) if (!r.room) dot(r.group.position.x, r.group.position.z, '#06d6a0', 8);
  for (const o of liveOffers) dot(o.at.x, o.at.z, o.featured ? '#ffc93c' : '#ff8c42', 5);
  for (const e of todaysEvents()) if (e.at) dot(e.at.x, e.at.z, '#ff4fa3', 7);
  if (me.race) { const c = me.race.cps[me.race.i]; dot(c.x, c.z, '#ffc93c', 10); }
  if (me.wp) { dot(me.wp.x, me.wp.z, '#0b1530', 11); dot(me.wp.x, me.wp.z, '#ffc93c', 8); }
  g.restore();
  const yaw = me.veh ? me.veh.yaw : me.yaw; g.save(); g.translate(150, 150); g.rotate(-(yaw - cam.yaw) + Math.PI); g.fillStyle = '#fff'; g.strokeStyle = '#0b1530'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -16); g.lineTo(11, 12); g.lineTo(0, 6); g.lineTo(-11, 12); g.closePath(); g.stroke(); g.fill(); g.restore();
  g.fillStyle = '#fff'; g.font = '700 22px sans-serif'; g.textAlign = 'center'; const nx = Math.sin(cam.yaw - Math.PI) * -130, ny = Math.cos(cam.yaw - Math.PI) * -130; g.fillText('N', 150 + nx, 158 + ny);
}

// ================= MAIN LOOP =================
const tmpV = new THREE.Vector3(); let slowT = 0;
function frame() {
  const dt = Math.min(0.05, clock.getDelta()); const t = performance.now() / 1000;
  updateTraffic(dt); updatePushed(dt); updateFx(dt); Veedu?.tick(dt, me.pos); if (orbitUntil > performance.now()) cam.yaw += dt * 1.1;
  const inp = readInput(); const panelOpen = !$('panel').classList.contains('hidden') || document.activeElement === $('chatInput') || sky.on || realMapOpen() || busyOverlay();
  const ix = panelOpen ? 0 : inp.x, iy = panelOpen ? 0 : inp.y;
  if (Rides?.active()) { // flying the helicopter or taking the thoni down the river
    Rides.step(dt, ix, iy, t, cam.yaw, !panelOpen && (input.up || input.keys.has('KeyE') || input.keys.has('PageUp')), !panelOpen && (input.down || input.keys.has('KeyQ') || input.keys.has('PageDown')));
    const p = Rides.xz(); me.pos.set(p.x, 0, p.z); me.yaw = p.y; if (me.char) animateCharacter(me.char, 0, 0, true, t);
  } else if (me.bus) {
    me.pos.copy(me.bus.pos); me.yaw = Math.atan2(me.bus.dir.x, me.bus.dir.z);
  } else if (me.veh) {
    driveStep(me.veh, inp, dt, ix, iy); if (me.char) animateCharacter(me.char, 0, 0, true, t);
    drawDrive();
  } else {
    const R = me.room?.room; let spd = 0;
    if (me.sit) {
      if (Math.hypot(ix, iy) > 0.4) standUp();
      else { me.char.position.set(me.sit.x, me.sit.y ?? 0, me.sit.z); me.char.rotation.y = me.sit.yaw; animateCharacter(me.char, 0, 0, true, t); }
    }
    if (!me.sit) {
      let len = Math.min(1, Math.hypot(ix, iy)); me.walkLen = len; me.walkFwd = len > 0.05 ? iy / len : 0;
      if (me.auto && (len > 0.15 || R)) stopAuto();
      let autoDir = null;
      if (me.auto && len <= 0.15) { // walking by itself to the spot you picked on the map
        const a = me.auto, dx = a.x - me.pos.x, dz = a.z - me.pos.z, D = Math.hypot(dx, dz);
        if (D < 2.2) { const nm = a.name; stopAuto(); toast((nm || 'സ്ഥലം') + ' എത്തി'); }
        else { autoDir = new THREE.Vector3(dx / D, 0, dz / D); len = 1; me.walkLen = 1; me.walkFwd = 1; a.t += dt; if (a.t > 1.2) { if (a.best - D < 1) { a.stuck += a.t; } else { a.stuck = 0; a.best = D; } a.t = 0; }
          $('autoTxt').textContent = `🚶 ${a.name || ''} • ${fmtD(D)}`;
          if (a.stuck > 2.4) { const nm = a.name, tx = a.x, tz = a.z; stopAuto(); fade('🚶 ' + (nm || ''), 700, () => landAt(tx, tz, nm)); } }
      }
      if (len > 0.05) {
        const camF = new THREE.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)), camR = new THREE.Vector3(-camF.z, 0, camF.x);
        const dir = autoDir || camF.multiplyScalar(iy).add(camR.multiplyScalar(ix)).normalize();
        const run = (inp.run || autoDir) && !R; spd = (run ? (me.energy > 1 || autoDir ? 9.5 : 6.8) : R ? 2.2 : 4.6) * len; if (autoDir) me.energy = Math.min(100, me.energy + dt * 3); if (run) me.energy = Math.max(0, me.energy - dt * 3); if (!R && W.country?.plotAt(me.pos.x, me.pos.z)) spd *= 0.65; // wading through the paddy is slower than the bund
        const nx = me.pos.x + dir.x * spd * dt, nz = me.pos.z + dir.z * spd * dt;
        if (R || !blockedByWater(nx, nz)) { me.pos.x = nx; me.pos.z = nz; }
        me.yaw = lerpA(me.yaw, Math.atan2(dir.x, dir.z), Math.min(1, dt * 12));
      } else me.energy = Math.min(100, me.energy + dt * 1.5);
      if (R) R.collide(me.pos, 0.35); else collide(me.pos, 0.4, 1);
      me.anim = spd / 9.5; me.phase += dt * (3 + spd * 1.6);
      me.char.position.copy(me.pos); me.char.rotation.y = me.yaw; animateCharacter(me.char, me.phase, Math.min(1, spd / 4.3), false, t);
    }
    updateEngine(0);
  }
  // eating
  if (me.eatT > 0) { me.eatT -= dt; const u = me.char.userData; u.eat = me.eatT > 0 ? 1 - me.eatT / 0.9 : 0; }
  me.room?.room.update(t);
  $('hEnergy').style.width = me.energy + '%';
  updateRace(); updateSlap(dt, t); Rides?.idle(dt);
  // remotes
  const now = performance.now(); const myRoom = me.room?.shop.id || 0;
  for (const r of remotes.values()) {
    if (now - r.seen > 6000) { removeRemote(r); continue; }
    const k = Math.min(1, dt * 8); const gp = r.group.position; const moved = Math.hypot(r.tx - gp.x, r.tz - gp.z);
    if (moved > 60) gp.set(r.tx, 0, r.tz); else { gp.x += (r.tx - gp.x) * k; gp.z += (r.tz - gp.z) * k; }
    r.group.rotation.y = lerpA(r.group.rotation.y, r.ty, k); r.group.visible = !r.onBus && (r.room || 0) === myRoom;
    if (r.rideMesh) Rides?.remoteStep(r, dt);
    else if (r.char && !r.veh) { r.phase += dt * (3 + r.a * 14); animateCharacter(r.char, r.phase, Math.min(1, r.a * 2), r.sit, t); slapPose(r.char, r, dt, t); }
    if (r.veh) { r.veh.userData.wheels?.forEach(w => w.rotation.x += dt * 8); applySteer(r.veh, r.vehType, r.steer || 0); if (r.char) animateCharacter(r.char, 0, 0, true, t); }
  }
  // voices: only players within 10 m are heard, full when close, fading smoothly to silence at 10 m
  { const mp = myXZ(); for (const v of voices) { const pid = v.getPid(); const r = pid && remotes.get(pid); const d = r && (r.room || 0) === myRoom ? Math.hypot(r.group.position.x - mp.x, r.group.position.z - mp.z) : 1e9; r && (r.dist = d);
    const k = d >= HEAR ? 0 : d <= 2.5 ? 1 : (HEAR - d) / (HEAR - 2.5); const vol = k * k * (3 - 2 * k); v.a.volume = vol; v.a.muted = vol < 0.01; } }
  // camera
  if (sky.on) { if (sky.fly) skyFlyStep(dt); skyCam(); updateSkyTags(); updateSkyPeople(); }
  else if (me.veh && cam.first) {
    const v = me.veh, s = VEHICLES[v.type].seat; const ey = s[1] + 0.62 + (v.type === 'bike' ? 0.1 : 0);
    const c = Math.cos(v.yaw), si = Math.sin(v.yaw); const sx = s[0], sz = s[2] + 0.05;
    camera.position.set(v.x + sx * c + sz * si, ey, v.z - sx * si + sz * c);
    camera.lookAt(camera.position.x + si * 10, ey - 0.6, camera.position.z + c * 10);
  } else {
    const riding = !!Rides?.active(); const target = riding ? Rides.camTarget() : me.veh ? me.veh.mesh.position : me.bus ? me.bus.pos : me.pos; const ty = riding ? target.y : 0;
    // chase camera: swings round behind you a moment after a bend, pulls back a little as you speed up
    const vsp = me.veh ? Math.abs(me.veh.speed) : 0;
    // after you look around with a finger, the camera eases back behind you by itself
    const sinceDrag = now - cam.lastDrag;
    if ((me.veh || me.bus || riding) && sinceDrag > 900) { const moving = !me.veh || Math.abs(me.veh.speed) > 0.6; const behind = (me.veh ? me.veh.yaw + (me.veh.speed < -0.5 ? Math.PI : 0) : me.yaw) + Math.PI; const ease = Math.min(1, (sinceDrag - 900) / 800);
      if (moving) cam.yaw = lerpA(cam.yaw, behind, Math.min(1, dt * ease * (me.veh ? 3.2 + vsp * 0.08 : 2.2))); }
    else if (!me.veh && !me.bus && !me.room && !me.sit && sinceDrag > 1200 && me.walkLen > 0.2 && me.walkFwd > -0.35) {
      // walking: like the big third-person games, the camera slowly swings round behind the way you are walking (never while you walk towards it)
      cam.yaw = lerpA(cam.yaw, me.yaw + Math.PI, Math.min(1, dt * 1.1 * me.walkLen * clamp(me.walkFwd + 0.15, 0, 1) * Math.min(1, (sinceDrag - 1200) / 1000)));
    }
    const dist = riding ? Math.max(cam.dist, Rides.camDist()) : me.room ? cam.dist : me.bus ? Math.max(cam.dist, 16) : me.veh ? Math.max(cam.dist, me.veh.type === 'bus' ? 17 : 8) + vsp * 0.1 : cam.dist;
    const portrait = innerHeight > innerWidth * 1.05; // an upright phone sees little to the sides, so it gets a wider view and looks further ahead
    const fovT = (me.veh ? 60 + Math.min(14, vsp * 0.4) : 60) + (portrait && !me.room ? 9 : 0); if (Math.abs(camera.fov - fovT) > 0.2) { camera.fov += (fovT - camera.fov) * Math.min(1, dt * 3); camera.updateProjectionMatrix(); }
    const eye = me.room ? 1.45 : 1.6; const pitch = me.room ? Math.min(cam.pitch, 0.6) : cam.pitch;
    const want = new THREE.Vector3(target.x + Math.sin(cam.yaw) * Math.cos(pitch) * dist, ty + eye + Math.sin(pitch) * dist, target.z + Math.cos(cam.yaw) * Math.cos(pitch) * dist);
    if (me.room) { const b = me.room.room.bounds; want.x = clamp(want.x, b.minX + 0.2, b.maxX - 0.2); want.z = clamp(want.z, b.minZ + 0.2, b.maxZ + 0.2); want.y = Math.min(want.y, me.room.room.height - 0.3); }
    else if (!riding || ty < 2) camBlock(target, want);
    camera.position.lerp(want, Math.min(1, dt * (me.veh ? 6 : 10)));
    if (me.veh) { const la = Math.min(5, vsp * 0.25); cam.look ||= new THREE.Vector3(); cam.look.lerp(tmpV.set(target.x + Math.sin(me.veh.yaw) * la * Math.sign(me.veh.speed || 1), eye, target.z + Math.cos(me.veh.yaw) * la * Math.sign(me.veh.speed || 1)), Math.min(1, dt * 8)); camera.lookAt(cam.look); }
    else { cam.look = null; const ah = me.room || me.sit ? 0 : portrait ? 2.4 : 1.2; camera.lookAt(target.x - Math.sin(cam.yaw) * ah, ty + eye + (me.room ? 0 : portrait ? 0.55 : 0.25), target.z - Math.cos(cam.yaw) * ah); }
  }
  if (cam.shake > 0.005 && !sky.on) { const k = cam.shake; camera.position.x += (Math.random() - 0.5) * k; camera.position.y += (Math.random() - 0.5) * k * 0.6; camera.position.z += (Math.random() - 0.5) * k; cam.shake *= Math.pow(0.004, dt); }
  updateEnvironment(dt);
  if (Work) { Work.update(dt); Work.camBlink(t); }
  if (Street && !me.room && !sky.on) Street.update(dt, t);
  if (Life && !me.room && !sky.on) Life.update(dt, t);
  if (W.treeChunks && (chunkT -= dt) <= 0) { chunkT = 0.4; const cp = camera.position; for (const c of W.treeChunks) c.im.visible = sky.on || Math.hypot(c.x - cp.x, c.z - cp.z) < 470; }
  if (!me.room) W.groundTick?.(me.pos.x, me.pos.z);
  if (W.country && !me.room) W.country.update(dt, t, me.veh ? me.veh.mesh.position : me.bus ? me.bus.pos : me.pos, W.uNight.value);
  if (sky.on) { scene.fog.near = 2500; scene.fog.far = 6000; }
  if (me.room) { scene.fog.near = 400; scene.fog.far = 800; if (rainLines) rainLines.visible = false; }
  if (wpBeam?.visible) wpBeam.material.opacity = 0.25 + Math.sin(t * 3) * 0.1;
  slowT += dt; if (slowT > 0.2) { slowT = 0; Work?.slow(); highwayTick(); updatePrompt(); checkOffers(); if (!sky.on) drawMinimap(); updateWp(); applyGear(); }
  updateTags();
  G.uTime.value = t;
  if (POST && !me.room) { try { POST.bloom.strength = 0.22 + W.uNight.value * 0.5; POST.render(); } catch (e) { console.warn('glow off', e); POST = null; renderer.render(scene, camera); } } else renderer.render(scene, camera);
  fpsGuard(dt);
}
// if the phone can't keep up in the first half minute, quietly drop the costly extras (glow, then shadows, then sharpness)
let fpsAcc = 0, fpsN = 0, fpsStep = 0, fpsDone = false;
function fpsGuard(dt) {
  if (fpsDone || sky.on || me.room || !dt) return; fpsAcc += dt; fpsN++;
  if (fpsAcc < 6) return; const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0;
  if (fps >= 26 || fpsStep >= 3) { if (performance.now() > 40000) fpsDone = true; return; }
  fpsStep++;
  if (POST) { POST = null; return; }
  if (renderer.shadowMap.enabled) { renderer.shadowMap.enabled = false; sun.castShadow = false; scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { m.needsUpdate = true; }); }); return; }
  renderer.setPixelRatio(1); renderer.setSize(innerWidth, innerHeight); fpsDone = true;
}

// pull the camera in front of any building between it and the player
function camBlock(t, want) {
  const sx = t.x, sz = t.z, sy = 1.6; const dx = want.x - sx, dy = want.y - sy, dz = want.z - sz; const L = Math.hypot(dx, dy, dz); const n = Math.ceil(L / 0.6);
  if (W.nearTrees) { const h2 = dx * dx + dz * dz; let best = 1; // a yard palm between you and the camera: the camera steps in front of it
    if (h2 > 0.01) for (const tr of W.nearTrees) { const f = ((tr[0] - sx) * dx + (tr[1] - sz) * dz) / h2; if (f * Math.sqrt(h2) < 3 || f >= best) continue; /* a palm right beside you never pulls the camera in onto your back */ const ex = sx + dx * f - tr[0], ez = sz + dz * f - tr[1]; if (ex * ex + ez * ez < (tr[2] + 0.45) ** 2) best = f; }
    if (best < 1) { const k = Math.max(0.15, best - 0.6 / Math.max(1, L)); want.set(sx + dx * k, sy + dy * k, sz + dz * k); } }
  for (let i = 2; i <= n; i++) {
    const f = i / n, x = sx + dx * f, y = sy + dy * f, z = sz + dz * f;
    for (const c of W.nearColliders(x, z)) {
      if (y > c.h + 0.5) continue; const lx = (x - c.x) * c.cos + (z - c.z) * c.sin, lz = -(x - c.x) * c.sin + (z - c.z) * c.cos;
      if (Math.abs(lx) < c.hw + 0.3 && Math.abs(lz) < c.hd + 0.3) { const k = Math.max(0.15, (i - 1.5) / n); want.set(sx + dx * k, Math.max(sy + dy * k, 2.2), sz + dz * k); return; }
    }
  }
}

// what's nearby: shops, vehicles, buses; inside a shop: the shelves, the counter, the seats, the door
// ---- the football ground, the club's carrom board and the ATM ----
const busyOverlay = () => document.body.classList.contains('inArena') || document.body.classList.contains('inHen') || document.body.classList.contains('inKv') || !!document.getElementById('atm') || !!Work?.gameOpen();
function inGround(p, m = 0) { const g = W.sport?.ground; if (!g) return false; const dx = p.x - g.x, dz = p.z - g.z; const a = dx * Math.cos(g.rot) - dz * Math.sin(g.rot), b = dx * Math.sin(g.rot) + dz * Math.cos(g.rot); return Math.abs(a) < g.w / 2 + m && Math.abs(b) < g.d / 2 + m; }
function useATM() { if (busyOverlay()) return; closePanel(); openATM({ pid: ACC.pid, name: profile.n, town: town.ml, toast, onDone: () => { updateCoins(); mission('atm'); } }); }
// 🐔 the voice game: opened only from its own button on the side of the screen, and played on its own screen
let henOpen = false;
async function openHen() {
  if (henOpen || busyOverlay()) return; if (me.veh) exitVehicle(); closePanel(); henOpen = true;
  try { const M = await import('./voicehen.js');
    M.openVoiceHen({ toast, onCoins: c => { Wallet.add(c, 'hen'); addPoints(3); updateCoins(); toast(`+${c} കോയിൻ ബാങ്കിലേക്ക്`); },
      sound: on => { if (MASTER) MASTER.gain.value = on ? 0.7 : 0; }, onClose: () => { henOpen = false; updateCoins(); } });
  } catch (e) { henOpen = false; toast('🐔 തുറക്കാൻ പറ്റിയില്ല. ഒന്നുകൂടി നോക്കൂ'); }
}
// 🏆 മണ്ണാർക്കാട് സെവൻസ്: the team you play for (your vote), the floodlight cup and the points table
async function openSevensPanel(view) {
  if (busyOverlay()) return; if (me.veh) exitVehicle();
  try { const M = await import('./sevens.js');
    const shops = W.shops.filter(s => s.real && s.en && s.en.length < 22).map(s => s.en).sort(() => Math.random() - 0.5).slice(0, 8);
    M.openSevens({ acc: ACC, profile, toast, openPanel, closePanel, town, adBoards: shops, view, voteUrl: GAME_URL + '?town=mannarkkad&sevens=vote&go=1', onVote: v => { if (v) W.sevensBoard?.(v.count); }, gameUrl: GAME_URL,
      onCoins: c => { Wallet.add(c, 'sevens'); addPoints(c >= 100 ? 10 : 4); updateCoins(); toast(`+${c} കോയിൻ ബാങ്കിലേക്ക്`); },
      onCup: () => { sfx.win?.(); addPoints(25); }, onClose: () => updateCoins(), playFriendly: () => playArena('football') });
  } catch (e) { console.warn(e); toast('🏆 തുറക്കാൻ പറ്റിയില്ല. ഒന്നുകൂടി നോക്കൂ'); }
}
function playArena(game) {
  if (busyOverlay()) return; if (me.veh) exitVehicle(); closePanel();
  const shops = W.shops.filter(s => s.real && s.en && s.en.length < 22).map(s => s.en); for (let i = shops.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shops[i], shops[j]] = [shops[j], shops[i]]; }
  if (game === 'paintball' && pbOff()) { toast('🎨 പെയിന്റ്ബോൾ ഓഫാണ്. ☰ മെനുവിൽ ഓൺ ചെയ്യാം'); return; }
  const tag = game === 'football' ? 'fb' : game === 'paintball' ? 'pb' : 'cr';
  openLobby({
    game, town: town.id, townMl: town.ml, sec: mySec, me: { pid: ACC.pid, n: profile.n },
    invite: () => `${GAME_URL}${inviteQ()}&play=${tag}`,
    announce: t => { const c = { mid: ACC.pid + Date.now().toString(36), pid: ACC.pid, n: profile.n, t, ts: Date.now() }; net?.chat(c); chatLine(profile.n, t); },
    adBoards: shops.slice(0, 8),
    onEnd: r => { if (r?.coins) { Wallet.add(r.coins, 'match'); addPoints(r.coins >= 100 ? 10 : 4); sfx.win(); toast(`+${r.coins} കോയിൻ ബാങ്കിലേക്ക്`); } if (game !== 'paintball') mission(game === 'football' ? 'football' : 'carrom'); updateCoins(); },
    onClose: () => { updateCoins(); },
  });
}
// a link with &play=fb or &play=cr lands you at the ground or the club with the lobby open
function handlePlayLink() {
  const pl = params.get('play'); if (!pl) return; if (pl === 'pb') { setTimeout(() => playArena('paintball'), 1400); return; } const p = pl === 'fb' ? W.sport?.ground : pl === 'cr' ? W.sport?.club : null; if (!p) return;
  const fw = [Math.sin(p.rot), Math.cos(p.rot)], off = pl === 'fb' ? p.d / 2 + 3 : 5;
  me.pos.set(p.x + fw[0] * off, 0, p.z + fw[1] * off); collide(me.pos, 0.4); cam.yaw = Math.atan2(me.pos.x - p.x, me.pos.z - p.z);
  setTimeout(() => playArena(pl === 'fb' ? 'football' : 'carrom'), 1400);
}
// ================= COMEDY SLAP =================
// A cartoon "thappu" between friends: the one hit spins with stars and slides back a little, nothing more.
// Anyone can switch it off in the menu; then nobody can slap them and the button never shows near them.
// Limits so nobody gets pestered: one slap every 4 s, and a player ignores more than 3 from the same person in 30 s.
const slapOff = () => localStorage.getItem('nv_noslap') === '1';
// paintball is a game you choose to join; it starts switched off for a child's profile, and anyone can switch it off
const pbOff = () => { const v = localStorage.getItem('nv_nopb'); return v === null ? profile.look?.age === 0 : v === '1'; };
let slapK = +(localStorage.getItem('nv_slapk') || 0), slapCool = 0; const slapFrom = new Map(); const starFx = [];
function slapTarget() {
  if (slapOff() || me.veh || me.room || me.bus || me.sit || me.dizzy > 0 || busyOverlay() || sky.on) return null;
  let best = null, bd = 2.3;
  for (const r of remotes.values()) { if (r.veh || r.onBus || r.room || r.sit || r.ns || !r.group.visible) continue; const d = Math.hypot(r.group.position.x - me.pos.x, r.group.position.z - me.pos.z); if (d < bd) { bd = d; best = r; } }
  return best;
}
function doSlap() {
  const r = slapTarget(); if (!r || slapCool > 0) return; resumeAudio();
  slapK = (slapK + 1) % 100000; localStorage.setItem('nv_slapk', slapK); slapCool = 4;
  me.slap = { to: r.id, k: slapK, until: Date.now() + 3000 }; me.swing = 0.45;
  me.yaw = Math.atan2(r.group.position.x - me.pos.x, r.group.position.z - me.pos.z);
  sfx.slap?.(1); addStars(r.group, 2.2); r.hitT = 0.7; // instant feedback on my screen; their own phone does the real slide
  if (!localStorage.getItem('nv_slap_tip')) { localStorage.setItem('nv_slap_tip', '1'); toast('😄 തമാശയ്ക്ക് മാത്രം. 4 സെക്കൻഡിൽ ഒന്ന്. ആർക്കും മെനുവിൽ നിന്ന് ഇത് ഓഫ് ചെയ്യാം'); }
}
function onRemoteSlap(r, sl) {
  // first sight: remember the counter so an old slap isn't replayed; after that any new counter is a fresh slap
  if (!sl || typeof sl.k !== 'number') { if (r.slK === undefined) r.slK = null; return; } if (r.slK === undefined) { r.slK = sl.k; return; } if (sl.k === r.slK) return; r.slK = sl.k;
  r.swing = 0.45; // their hand swings on everyone's screen
  if (sl.to !== ACC.pid) return;
  if (slapOff() || me.veh || me.room || me.bus || busyOverlay()) return;
  const now = Date.now(); const l = (slapFrom.get(r.id) || []).filter(x => now - x < 30000); if (l.length >= 3) return; l.push(now); slapFrom.set(r.id, l);
  getSlapped(r);
}
function getSlapped(r) {
  resumeAudio(); sfx.slap?.(1);
  const dx = me.pos.x - r.group.position.x, dz = me.pos.z - r.group.position.z, L = Math.hypot(dx, dz) || 1;
  me.knock = { vx: dx / L * 7, vz: dz / L * 7, t: 0.45 }; me.dizzy = 2.2; me.spin = 0;
  addStars(me.char, 2.4); $('dizzy')?.classList.add('on');
  const lines = ['😵 ഠപ്പേ!', '🤣 അയ്യോ!', '😵‍💫 കറങ്ങി പോയി', '⭐ നക്ഷത്രം കണ്ടു!', '😂 ഇതിന് തിരിച്ചു തരും'];
  me.bubble = { t: lines[Math.floor(Math.random() * lines.length)], until: performance.now() + 2500 };
  if (!localStorage.getItem('nv_slapped_tip')) { localStorage.setItem('nv_slapped_tip', '1'); toast(`${r.n || 'ഒരാൾ'} തമാശയ്ക്ക് ഒരു അടി തന്നു 😄 ഇത് വേണ്ടെങ്കിൽ ☰ മെനുവിൽ 'തമാശ അടി' ഓഫ് ചെയ്യാം`); }
}
function addStars(parent, y) {
  if (!parent) return; const g = new THREE.Group(); g.position.y = y;
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffd60a' : '#ffffff' })); m.userData.a = i / 5 * Math.PI * 2; g.add(m); }
  parent.add(g); starFx.push({ g, life: 2.2 });
}
function slapPose(ch, o, dt, t) {
  // a quick open-hand swing of the right arm, and a wobble on whoever was hit
  if (o.swing > 0) { o.swing -= dt; const k = Math.sin(Math.max(0, o.swing) / 0.45 * Math.PI); const u = ch.userData, arm = u.arms?.[0]; if (arm) { arm.rotation.x = -1.6 * k; arm.rotation.z = 0.9 * k; if (u.fore?.[0]) u.fore[0].rotation.x = -0.2; } }
  if (o.hitT > 0 || o.dz) { o.hitT = Math.max(0, (o.hitT || 0) - dt); ch.rotation.z = Math.sin(t * 18) * 0.18 * (o.dz ? 1 : o.hitT / 0.7); } else if (ch.rotation.z) ch.rotation.z = 0;
}
function updateSlap(dt, t) {
  if (slapCool > 0) slapCool -= dt;
  if (me.knock) { const k = me.knock; const nx = me.pos.x + k.vx * dt, nz = me.pos.z + k.vz * dt; if (!blockedByWater(nx, nz)) { me.pos.x = nx; me.pos.z = nz; } k.vx *= 0.86; k.vz *= 0.86; collide(me.pos, 0.4); if ((k.t -= dt) <= 0) me.knock = null; }
  if (me.dizzy > 0) { me.dizzy -= dt; if (me.char) { me.char.rotation.y = me.yaw + Math.sin(t * 9) * 0.6 * Math.min(1, me.dizzy); me.char.rotation.z = Math.sin(t * 14) * 0.15 * Math.min(1, me.dizzy); } if (me.dizzy <= 0) { $('dizzy')?.classList.remove('on'); if (me.char) me.char.rotation.z = 0; } }
  if (me.char) slapPose(me.char, me, dt, t);
  for (let i = starFx.length - 1; i >= 0; i--) { const f = starFx[i]; f.life -= dt; f.g.children.forEach(m => { const a = m.userData.a + t * 5; m.position.set(Math.cos(a) * 0.35, Math.sin(t * 7 + m.userData.a) * 0.05, Math.sin(a) * 0.35); m.rotation.y += dt * 6; }); if (f.life <= 0) { f.g.parent?.remove(f.g); f.g.children.forEach(m => { m.geometry.dispose(); m.material.dispose(); }); starFx.splice(i, 1); } }
  const b = $('bSlap'); if (b) { const tg = slapTarget(); b.classList.toggle('hidden', !tg); if (tg) { b.classList.toggle('cool', slapCool > 0); const txt = `👋 ${String(tg.n || '').slice(0, 10)}-ന് തമാശ അടി`; if (b.__src !== txt) { b.__src = txt; b.textContent = txt; } } }
}
function updatePrompt() {
  const pb = $('promptBtn'); let show = null;
  if (sky.on) { $('prompt').classList.add('hidden'); return; }
  if (me.bus) show = ['🚏 ഇറങ്ങാം', leaveBus];
  else if (Rides?.active()) show = Rides.exitPrompt();
  else if (me.room) {
    const R = me.room.room, p = me.pos; let best = null, bd = 1e9;
    { // walking back out through the doorway leaves the shop (once you have been inside, so you don't bounce straight out)
      const dr = R.spots.find(x => x.kind === 'door'); if (dr) { const dd = Math.hypot(dr.x - p.x, dr.z - p.z); if (dd > 1.6) me.room.wentIn = true; else if (me.room.wentIn && !me.sit && (dd < 0.55 || (p.z > dr.z + 0.3 && Math.abs(p.x - dr.x) < 1.0))) { leaveShop(); return; } }
    }
    for (const s of R.spots) { const d = Math.hypot(s.x - p.x, s.z - p.z); if (d < s.r && d < bd) { bd = d; best = s; } }
    let seat = null; if (!best && !me.sit) for (const s of R.seats) if (Math.hypot(s.x - p.x, s.z - p.z) < 0.9) { seat = s; break; }
    if (me.sit) show = ['🧍 എഴുന്നേൽക്കാം', standUp];
    else if (best?.kind === 'door') show = ['🚪 പുറത്തേക്ക്', leaveShop];
    else if (best?.kind === 'counter') show = ['🛎️ കൗണ്ടർ', () => shopPanel(me.room.shop)];
    else if (best?.kind === 'item') { const it = best.item; show = [`${it[0]} • ${it[1] ? '🪙' + it[1] : 'ഫ്രീ'}`, () => buy(me.room.shop, it)]; }
    else if (seat) show = ['🪑 ഇരിക്കാം', () => sitDown(seat)];
  } else if (!me.veh) {
    let best = null, bd = 4.5; for (const s of W.shops) { const d = Math.hypot(s.x - me.pos.x, s.z - me.pos.z); if (d < bd) { bd = d; best = s; } }
    nearShop = best;
    const v = nearestVehicle(); const bus = nearestBus(9);
    const stand = W.places.find(pl => (pl.id === 'busstand' || pl.id === 'ksrtc') && Math.hypot(pl.x - me.pos.x, pl.z - me.pos.z) < 16);
    const sp = W.sport || {}; const at = (sp.atms || []).some(a => Math.hypot(a.x - me.pos.x, a.z - me.pos.z) < 3.2);
    const cl = sp.club && Math.hypot(sp.club.x - me.pos.x, sp.club.z - me.pos.z) < 6.5;
    const gr = sp.ground && inGround(me.pos, 6); const vb = sp.vote && Math.hypot(me.pos.x - sp.vote.x, me.pos.z - sp.vote.z) < 6;
    const wkp = Work?.prompt(); const rdp = Rides?.prompt(); const vdp = Veedu?.prompt(me.pos);
    if (wkp) show = wkp;
    else if (vdp) show = vdp;
    else if (rdp) show = rdp;
    else if (at) show = ['🏧 ATM', useATM];
    else if (cl) show = ['🎯 ക്യാരംസ്', () => playArena('carrom')];
    else if (vb) show = ['🗳️ ടീം വോട്ട്', () => openSevensPanel('vote')];
    else if (gr) show = town.id === 'mannarkkad' ? ['🏆 സെവൻസ്', () => openSevensPanel()] : ['⚽ ഫുട്ബോൾ', () => playArena('football')];
    else if (best) show = [CATS[catOf(best)].room ? `🚪 ${best.ml}` : `🏪 ${best.ml}`, () => CATS[catOf(best)].room ? enterShop(best) : shopPanel(best)];
    else if (stand) show = ['🎫 ബസ് ടിക്കറ്റ്', busPanel];
    else if (v) show = [`${({auto:'🛺',car:'🚗',bike:'🏍️',jeep:'🚙',bus:'🚌'})[v.type] || '🚗'} കയറാം`, () => enterVehicle(v)];
    else if (bus) show = ['🚌 ബസ്സിൽ കയറാം',  () => boardBus(bus)];
    const vp = W.places.find(pl => pl.id === 'viewpoint'); if (vp && Math.hypot(vp.x - me.pos.x, vp.z - me.pos.z) < 40) mission('view');
  }
  let goChip = false; if (!show && !me.room && !me.bus) { const nt = edgeTown(); if (nt) { show = [`➜ ${nt.ml} • ${nt.km} കി.മീ`, () => goTown(nt.id)]; goChip = true;
    // driving on out of town towards it: on you go, after a short count (turn back to stay)
    const v = me.veh, p = myXZ(); const hwy = W.highways?.find(h => h.id === nt.id); if (hwy) show[0] = `🛣️ ${nt.ml} • ${nt.km} കി.മീ`; const out = !hwy && v && v.speed > 3 && (Math.sin(v.yaw) * p.x + Math.cos(v.yaw) * p.z) > 0;
    if (out) { edgeGo.t += 0.2; if (edgeGo.id !== nt.id) { edgeGo.id = nt.id; edgeGo.t = 0.2; } const left = Math.ceil(3 - edgeGo.t); show[0] = `➜ ${nt.ml} • ${left > 0 ? left : '🛣️'}`; if (edgeGo.t >= 3) { edgeGo.t = -99; goTown(nt.id); } } else edgeGo.t = 0; } else edgeGo.t = 0; }
  $('prompt').classList.toggle('go', goChip);
  if (show) { pb.textContent = show[0]; pb.onclick = show[1]; $('prompt').classList.remove('hidden'); } else $('prompt').classList.add('hidden');
  const p = myXZ(); let place = null, pd = 45; for (const pl of W.places) { const d = Math.hypot(pl.x - p.x, pl.z - p.z); if (d < pd) { pd = d; place = pl; } }
  const q = me.room ? null : W.roadDist(p.x, p.z); $('hPlace').textContent = me.room ? me.room.shop.ml : place ? place.ml : (q.d < 8 && q.road ? q.road.ml : town.ml);
  $('hOnlineN').textContent = (remotes.size + 1) + secLabel();
  const dot = $('hOnline').querySelector('.dot'); dot.className = 'dot ' + (net?.status.p2p > 0 ? 'ok' : net?.status.relay ? 'mid' : '');
  updateEatBtn();
}
let myTag = null;
function updateTags() {
  const w = innerWidth, h = innerHeight; const v3 = new THREE.Vector3();
  const place = (el, pos, y, maxD = 110) => {
    v3.set(pos.x, y, pos.z); const d = v3.distanceTo(camera.position); v3.project(camera);
    if (v3.z > 1 || d > maxD || sky.on) { el.style.display = 'none'; return; }
    el.style.display = ''; const s = clamp(1.25 - d / 90, 0.55, 1); el.style.transform = `translate(${(v3.x * 0.5 + 0.5) * w}px, ${(-v3.y * 0.5 + 0.5) * h}px) translate(-50%,-100%) scale(${s})`; el.style.left = el.style.top = '0';
  };
  for (const r of remotes.values()) {
    if (!r.group.visible) { r.tag.style.display = 'none'; continue; }
    place(r.tag, r.group.position, r.veh ? 3.2 : 2.6); r.tag.classList.toggle('talk', r.talk && (r.dist ?? 1e9) < HEAR);
    const b = r.bubble && performance.now() < r.bubble.until ? r.bubble.t : ''; r.bub.textContent = b; r.bub.classList.toggle('hidden', !b);
  }
  if (!myTag) { myTag = document.createElement('div'); myTag.className = 'tag me'; myTag.innerHTML = '<div class="bub hidden"></div><img><div class="nm"></div>'; myTag.querySelector('img').src = avatarOf(profile); myTag.querySelector('.nm').textContent = (gulfCountry(profile.ab) ? gulfCountry(profile.ab).flag + ' ' : '') + profile.n; $('tags').appendChild(myTag); }
  if (me.bus || cam.first || me.room) myTag.style.display = 'none'; else place(myTag, me.veh ? me.veh.mesh.position : me.pos, me.veh ? (me.veh.type === 'bus' ? 4 : 3.2) : 2.6, 60);
  myTag.classList.toggle('talk', me.talking);
  const mb = myTag.querySelector('.bub'); const tt = me.bubble && performance.now() < me.bubble.until ? me.bubble.t : ''; mb.textContent = tt; mb.classList.toggle('hidden', !tt);
}
let playSec = 0;
function tickSlow() {
  voiceNearby(); if (me.talking) $('bMic').dataset.n = nearCount();
  playSec++; if (playSec % 60 === 0) { addPoints(1); Wallet.add(5); updateCoins(); }
  saveScoreSoon(playSec === 20);
  updateCoins();
}

// ================= BOOT =================
const params = new URLSearchParams(location.search);
if (/^[0-9a-f]{64}$/.test(params.get('ref') || '') && !localStorage.getItem('nv_refby')) localStorage.setItem('nv_refby', params.get('ref'));
setupHome();
{ const pt = fixHome(params.get('town')); if (profile && pt && townById(pt)?.ready && (params.get('go') === '1' || params.get('sevens'))) safeStart(pt); }

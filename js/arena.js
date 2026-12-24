// Mini-games played on their own screen: a lobby at a place in town waits until the group is full
// (or the players choose to start with computer players filling the gaps), then the match opens.
// Football (5s, 7s, 11s) and carroms (2 or 4). Phones link straight to each other (WebRTC via Trystero).
import { joinRoom } from '../vendor/netlibs.js';
import { RELAYS } from './net.js';
import { tr } from './i18n.js';

const APP = 'naattuvazhi-v1';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

// ---------- sound (own little synth so the arena works on its own) ----------
let AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { } } if (AC?.state === 'suspended') AC.resume(); return AC; }
function noiseBuf(a) { const b = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
let NB = null;
const S = {
  tone(f, d, type = 'sine', v = 0.15, f2) { const a = ac(); if (!a) return; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + 0.02); },
  noise(d, v, lo, hi) { const a = ac(); if (!a) return; NB ||= noiseBuf(a); const t = a.currentTime, n = a.createBufferSource(); n.buffer = NB; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = (lo + hi) / 2; f.Q.value = (lo + hi) / 2 / (hi - lo); const g = a.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(v, t + d * 0.25); g.gain.exponentialRampToValueAtTime(0.001, t + d); n.connect(f).connect(g).connect(a.destination); n.start(t, Math.random() * 0.5); n.stop(t + d + 0.05); },
  whistle(long) { S.tone(2900, long ? 0.9 : 0.35, 'sine', 0.07); S.tone(3150, long ? 0.9 : 0.35, 'sine', 0.05); },
  kick(p = 1) { S.tone(140, 0.09, 'sine', 0.25 * p, 60); S.noise(0.05, 0.1 * p, 800, 2500); },
  cheer() { S.noise(1.8, 0.16, 500, 2600); S.noise(1.4, 0.08, 1500, 4000); },
  ooh() { S.noise(0.9, 0.08, 300, 900); },
  clack(p = 1) { S.tone(1900, 0.04, 'triangle', 0.12 * p); S.noise(0.03, 0.08 * p, 3000, 7000); },
  pocket() { S.tone(220, 0.18, 'sine', 0.18, 110); S.noise(0.12, 0.05, 200, 700); },
  pop() { S.tone(880, 0.08, 'sine', 0.08, 1320); },
};

// ---------- overlay ----------
let OV = null;
function overlay() {
  if (OV) return OV;
  OV = document.createElement('div'); OV.id = 'arena'; OV.className = 'hidden';
  OV.innerHTML = `<canvas id="arCv"></canvas><div id="arHud"></div><div id="arLobby" class="hidden"></div><div id="arBanner" class="hidden"></div>`;
  document.body.appendChild(OV); return OV;
}
function showOverlay(on) { overlay().classList.toggle('hidden', !on); document.body.classList.toggle('inArena', on); }

// ======================================================================
// LOBBY
// ======================================================================
const GAMES = {
  football: { ml: '⚽ ഫുട്ബോൾ ഗ്രൗണ്ട്', modes: [{ id: 5, ml: '5s', need: 10 }, { id: 7, ml: 'സെവൻസ് (7s)', need: 14 }, { id: 11, ml: '11s', need: 22 }], def: 7, unit: 'പേർ' },
  carrom: { ml: '🎯 ക്യാരംസ്', modes: [{ id: 2, ml: '2 പേർ', need: 2 }, { id: 4, ml: '4 പേർ (ടീം)', need: 4 }], def: 2, unit: 'പേർ' },
  paintball: { ml: '🎨 പെയിന്റ്ബോൾ', modes: [{ id: 3, ml: '3 vs 3', need: 6 }, { id: 5, ml: '5 vs 5', need: 10 }], def: 3, unit: 'പേർ' },
};

/** ctx: { game, town, townMl, sec, me:{pid,n}, invite(mode)->url, onEnd({coins,msg}), onClose(), announce(text) } */
export function openLobby(ctx) {
  const G = GAMES[ctx.game]; showOverlay(true); ac();
  const L = $('arLobby'); L._h = ''; L.classList.remove('hidden'); $('arHud').innerHTML = ''; $('arBanner').classList.add('hidden');
  let mode = +(localStorage.getItem('nv_mode_' + ctx.game) || G.def);
  const joinedAt = Date.now(); const peers = new Map(); // pid -> {n, mode, t, seen}
  let room = null, lb = null, gs = null, started = false, cdTimer = null, cdEnd = 0, iv = null, announced = false;
  try {
    room = joinRoom({ appId: APP, relayConfig: { urls: RELAYS } }, `mg-${ctx.game}-${ctx.town}-${ctx.sec}`);
    lb = room.makeAction('lb'); gs = room.makeAction('gs');
    lb.onMessage(d => { if (!d || !d.pid || d.pid === ctx.me.pid) return; if (d.gone) peers.delete(d.pid); else peers.set(d.pid, { n: String(d.n || '?').slice(0, 18), mode: d.mode | 0, t: +d.t || Date.now(), seen: performance.now() }); render(); });
    gs.onMessage(d => { if (started || !d || !Array.isArray(d.ps)) return; if (d.ps.some(p => p.pid === ctx.me.pid)) begin(d); });
    room.onPeerJoin(() => beat());
  } catch (e) { console.warn('lobby p2p', e); }
  const beat = () => { try { lb?.send({ pid: ctx.me.pid, n: ctx.me.n, mode, t: joinedAt }); } catch { } };
  iv = setInterval(() => { beat(); const now = performance.now(); for (const [k, p] of peers) if (now - p.seen > 5500) peers.delete(k); render(); }, 1500); beat();
  const waiting = () => { const a = [{ pid: ctx.me.pid, n: ctx.me.n, t: joinedAt }]; for (const [pid, p] of peers) if (p.mode === mode) a.push({ pid, n: p.n, t: p.t }); return a.sort((x, y) => x.t - y.t || (x.pid < y.pid ? -1 : 1)); };
  const need = () => G.modes.find(m => m.id === mode).need;
  function render() {
    if (started) return; const w = waiting(), n = need(); const full = w.length >= n;
    const others = G.modes.filter(m => m.id !== mode).map(m => { const c = [...peers.values()].filter(p => p.mode === m.id).length; return c ? `${m.ml}: ${c} പേർ` : ''; }).filter(Boolean).join(' • ');
    const H = `<div class="arCard"><h2>${G.ml}</h2><div class="muted">${esc(ctx.townMl)}${ctx.sec > 1 ? ' • ഭാഗം ' + ctx.sec : ''}</div>
      <div class="arChips">${G.modes.map(m => `<button data-m="${m.id}" class="${m.id === mode ? 'on' : ''}">${m.ml}</button>`).join('')}</div>
      <div class="arCount"><b>${Math.min(w.length, n)}</b> / ${n} ${G.unit}</div>
      <div class="arBar"><i style="width:${Math.min(100, w.length / n * 100)}%"></i></div>
      <div class="arList">${w.slice(0, 24).map((p, i) => `<span class="${p.pid === ctx.me.pid ? 'me' : ''}">${i + 1}. ${esc(p.n)}</span>`).join('')}</div>
      <div class="muted small" id="arCd">${full ? 'ടീം ഫുള്ളായി! തുടങ്ങുന്നു…' : `ഇനി ${n - w.length} പേർ കൂടി വന്നാൽ കളി താനേ തുടങ്ങും.`}${others ? '<br>മറ്റുള്ളവ: ' + others : ''}</div>
      <button class="primary" id="arStart" ${w.length < 2 ? 'disabled' : ''}>ഇപ്പോൾ തുടങ്ങാം${w.length < n ? ' (ബാക്കി കമ്പ്യൂട്ടർ)' : ''}</button>
      <button id="arSolo">കമ്പ്യൂട്ടറിനോട് ഒറ്റയ്ക്ക് കളിക്കാം</button>
      <a id="arWa" class="wa" target="_blank" rel="noopener">വാട്‌സ്ആപ്പിൽ ടീമിനെ വിളിക്കാം</a>
      <button id="arBack" class="ghost">പുറത്തേക്ക്</button></div>`;
    // only rebuild the card when something on it changed, so a tap is never lost to a redraw
    if (L._h !== H) { L._h = H; L.innerHTML = H;
    L.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = +b.dataset.m; localStorage.setItem('nv_mode_' + ctx.game, mode); beat(); render(); });
    $('arStart').onclick = () => sendStart(waiting().slice(0, n));
    $('arSolo').onclick = () => begin({ mid: ctx.me.pid + '-' + Date.now(), mode, ps: [{ pid: ctx.me.pid, n: ctx.me.n }], solo: 1 });
    $('arBack').onclick = () => close(true);
    const waTxt = ctx.game === 'paintball' ? `🎨 ${ctx.townMl}: പെയിന്റ്ബോൾ ${G.modes.find(m => m.id === mode).ml} കളിക്കാൻ ${n - w.length} പേർ കൂടി വേണം! വാ:` : ctx.game === 'football' ? `⚽ ${ctx.townMl} ഗ്രൗണ്ടിൽ ${G.modes.find(m => m.id === mode).ml} കളിക്കാൻ ${n - w.length} പേർ കൂടി വേണം! വാ:` : `🎯 ക്യാരംസ് കളിക്കാൻ ${n - w.length} പേർ കൂടി വേണം! വാ:`;
    $('arWa').href = 'https://wa.me/?text=' + encodeURIComponent(tr(waTxt) + '\n' + ctx.invite(mode));
    }
    if (full) { const iAmFirst = w[0].pid === ctx.me.pid; if (iAmFirst && !cdTimer) { cdEnd = Date.now() + 3000; cdTimer = setTimeout(() => { cdTimer = null; const w2 = waiting(); if (w2.length >= need() && !started) sendStart(w2.slice(0, need())); }, 3000); } }
    else if (cdTimer) { clearTimeout(cdTimer); cdTimer = null; }
    if (!announced && ctx.announce) { announced = true; ctx.announce(ctx.game === 'paintball' ? `🎨 പെയിന്റ്ബോൾ കളിക്കാൻ ടീം നോക്കുന്നു. വാ!` : ctx.game === 'football' ? `⚽ ഫുട്ബോൾ ഗ്രൗണ്ടിൽ ടീം നോക്കുന്നു. വാ!` : `🎯 ക്ലബ്ബിൽ ക്യാരംസ് കളിക്കാൻ ആളെ നോക്കുന്നു. വാ!`); }
  }
  function sendStart(ps) { if (started) return; const d = { mid: ctx.me.pid + '-' + Date.now().toString(36), mode, ps: ps.map(p => ({ pid: p.pid, n: p.n })) }; try { gs?.send(d); } catch { } begin(d); }
  function begin(d) {
    if (started) return; started = true; clearInterval(iv); if (cdTimer) clearTimeout(cdTimer);
    try { lb?.send({ pid: ctx.me.pid, gone: 1 }); } catch { }
    setTimeout(() => { try { room?.leave(); } catch { } }, 1500);
    L.classList.add('hidden');
    const m = { ...ctx, mode: d.mode | 0 || mode, mid: String(d.mid).slice(0, 60), ps: d.ps.slice(0, 22).map(p => ({ pid: String(p.pid).slice(0, 20), n: String(p.n || '?').slice(0, 18) })), solo: !!d.solo };
    if (ctx.game === 'football') football(m); else if (ctx.game === 'paintball') paintball(m); else carrom(m);
  }
  function close(back) { started = true; clearInterval(iv); if (cdTimer) clearTimeout(cdTimer); try { lb?.send({ pid: ctx.me.pid, gone: 1 }); } catch { } setTimeout(() => { try { room?.leave(); } catch { } }, 300); L.classList.add('hidden'); showOverlay(false); if (back) ctx.onClose?.(); }
  render();
}

// shared match plumbing: a room per match, a host (lowest live human), emoji reactions
function matchRoom(m, onMsg) {
  let room = null; const acts = {}; const seen = new Map(); // pid -> last heard
  try {
    room = joinRoom({ appId: APP, relayConfig: { urls: RELAYS } }, 'mx-' + m.mid);
    for (const k of ['mv', 'kk', 'ws', 'em', 'sh', 'rs', 'hi']) { const a = room.makeAction(k); acts[k] = a; a.onMessage((d, c) => { if (d && d.pid) seen.set(d.pid, performance.now()); onMsg(k, d, c); }); }
    room.onPeerJoin(() => send('hi', {}));
  } catch (e) { console.warn('match p2p', e); }
  const send = (k, d) => { try { acts[k]?.send({ ...d, pid: m.me.pid }); } catch { } };
  const humans = m.ps.map(p => p.pid);
  const host = () => { const now = performance.now(); for (const pid of humans) { if (pid === m.me.pid) return pid; if (now - (seen.get(pid) || -1e9) < 3500) return pid; } return m.me.pid; };
  const hb = setInterval(() => send('hi', {}), 1000); send('hi', {});
  return { send, host, isHost: () => host() === m.me.pid, leave() { clearInterval(hb); try { room?.leave(); } catch { } } };
}
function banner(html, ms = 2200) { const b = $('arBanner'); b.innerHTML = html; b.classList.remove('hidden'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; clearTimeout(banner.t); banner.t = setTimeout(() => b.classList.add('hidden'), ms); }
const EMOJI = ['😂', '👏', '🔥', '😮', '🙏'];

// ======================================================================
// FOOTBALL
// ======================================================================
const PITCH = { 5: { L: 46, W: 28, g: 4.2 }, 7: { L: 64, W: 40, g: 5.5 }, 11: { L: 100, W: 64, g: 7.3 } };
// formation slots per side as fractions (x: 0 own goal .. 1 halfway, y: -1..1)
const FORM = {
  5: [[0.04, 0], [0.35, -0.5], [0.35, 0.5], [0.75, -0.3], [0.8, 0.3]],
  7: [[0.03, 0], [0.3, -0.6], [0.28, 0], [0.3, 0.6], [0.6, -0.45], [0.6, 0.45], [0.85, 0]],
  11: [[0.02, 0], [0.25, -0.75], [0.22, -0.25], [0.22, 0.25], [0.25, 0.75], [0.52, -0.6], [0.5, 0], [0.52, 0.6], [0.8, -0.65], [0.86, 0], [0.8, 0.65]],
};
const TEAM = [{ ml: 'നീല', c: '#1e6fd9', c2: '#0b3c80' }, { ml: 'ചുവപ്പ്', c: '#e0322b', c2: '#7d1210' }];
const COMM_GOAL = ['ഗോൾ!!! എന്തൊരു ഷോട്ട്!', 'ഗോൾ!!! ഗ്രൗണ്ട് ഇളകി!', 'ഗോൾ!!! കീപ്പർ നോക്കി നിന്നു!', 'ഗോൾ!!! അടിപൊളി ഫിനിഷ്!'];
const COMM_MISS = ['അയ്യോ! തലനാരിഴയ്ക്ക് പുറത്ത്!', 'കീപ്പറുടെ കിടിലൻ സേവ്!', 'പോസ്റ്റിൽ തട്ടി!'];

function football(m) {
  const P = PITCH[m.mode] || PITCH[7], N = m.mode, HL = P.L / 2, HW = P.W / 2, GH = P.g / 2; const TM = m.teams || TEAM, SV = !!m.sevens, BK = m.botK || 1;
  const cv = $('arCv'), g = cv.getContext('2d'); const hud = $('arHud'); const atmo = SV ? makeAtmo(m, () => TM) : null;
  // players: humans alternate teams in lobby order, computer players fill the rest
  const pl = [];
  for (let t = 0; t < 2; t++) for (let i = 0; i < N; i++) pl.push({ team: t, slot: i, pid: null, n: '', bot: true, x: 0, y: 0, vx: 0, vy: 0, fx: t ? -1 : 1, fy: 0, num: i === 0 ? 1 : i + 1, cd: 0, em: null });
  const cnt = [0, 0]; m.ps.forEach((p, k) => { const t = p.t === 0 || p.t === 1 ? p.t : k % 2, i = cnt[t]++; const slot = i === 0 ? (N > 1 ? 1 : 0) : i === 1 && N > 1 ? 0 : i; // humans play outfield first, keeper last
    const q = pl.find(o => o.team === t && o.slot === slot && o.bot) || pl.find(o => o.team === t && o.bot); if (q) { q.bot = false; q.pid = p.pid; q.n = p.n; } });
  const meI = pl.findIndex(p => p.pid === m.me.pid); const ME = pl[meI];
  const ball = { x: 0, y: 0, vx: 0, vy: 0, own: -1, last: -1, spin: 0 };
  const st = { a: 0, b: 0, t: m.dur || (m.mode === 11 ? 300 : 240), ph: 'ko', phT: 3, ev: 0, evTxt: '', over: false };
  const formPos = (p, bx = 0) => { const f = FORM[N][p.slot] || [0.5, 0]; const side = p.team ? 1 : -1; // team 0 defends -x
    let x = side * (HL - f[0] * HL); if (p.slot !== 0) x += (bx - x) * 0.3; return { x: clamp(x, -HL + 1, HL - 1), y: f[1] * HW * 0.8 }; };
  const resetKO = () => { for (const p of pl) { const f = formPos(p); p.x = f.x * (p.slot === 0 ? 1 : 0.92); p.y = f.y; if (Math.sign(p.x) === 0) p.x = p.team ? 2 : -2; if (p.team === 0) p.x = Math.min(p.x, -1.2); else p.x = Math.max(p.x, 1.2); p.vx = p.vy = 0; } ball.x = ball.y = ball.vx = ball.vy = 0; ball.own = -1; st.ph = 'ko'; st.phT = 2.5; };
  resetKO();
  // input
  const inp = { x: 0, y: 0, shootHeld: false, charge: 0, sprint: false };
  const keys = new Set();
  const kd = e => { if (e.repeat) return; keys.add(e.code); if (e.code === 'KeyJ') doPass(); if (e.code === 'KeyK' || e.code === 'Space') inp.shootHeld = true; };
  const ku = e => { keys.delete(e.code); if ((e.code === 'KeyK' || e.code === 'Space') && inp.shootHeld) { inp.shootHeld = false; doShoot(); } };
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  hud.innerHTML = `<div class="arTop"><span class="tA">${TM[0].ml} <b id="fA">0</b></span><span id="fT">4:00</span><span class="tB"><b id="fB">0</b> ${TM[1].ml}</span></div>
    <button id="fExit" class="arX">✕</button><div class="arEm">${EMOJI.map(e => `<button data-e="${e}">${e}</button>`).join('')}</div>
    <div id="fStick" class="arStick"><i></i></div>${SV ? '<div id="arComm"></div>' : ''}
    <div class="arBtns"><button id="fPass">പാസ്</button><button id="fShoot" class="big">ഷൂട്ട്</button></div>
    <div class="arHint muted small">${ME ? `നിങ്ങൾ <b style="color:${TM[ME.team].c}">${TM[ME.team].ml}</b> ടീമിൽ, ${ME.slot === 0 ? 'ഗോളി' : 'നമ്പർ ' + ME.num}. ഇടത്ത് വലിച്ച് ഓടാം, ഫുൾ വലിച്ചാൽ സ്പ്രിന്റ്.` : ''}</div>`;
  // stick
  const stick = $('fStick'), knob = stick.querySelector('i'); let sid = null, so = null;
  const sDown = e => { sid = e.pointerId; so = { x: e.clientX, y: e.clientY }; stick.style.left = (e.clientX - 60) + 'px'; stick.style.top = (e.clientY - 60) + 'px'; stick.classList.add('on'); e.preventDefault(); };
  const sMove = e => { if (e.pointerId !== sid) return; let dx = e.clientX - so.x, dy = e.clientY - so.y; const L = Math.hypot(dx, dy), R = 50; if (L > R) { dx *= R / L; dy *= R / L; } knob.style.transform = `translate(${dx}px,${dy}px)`; const v = toWorldDir(dx / R, dy / R); inp.x = v.x; inp.y = v.y; inp.sprint = L > R * 0.95; };
  const sUp = e => { if (e.pointerId !== sid) return; sid = null; inp.x = inp.y = 0; inp.sprint = false; knob.style.transform = ''; stick.classList.remove('on'); };
  cv.addEventListener('pointerdown', e => { if (e.clientX < innerWidth * 0.5) sDown(e); }); addEventListener('pointermove', sMove); addEventListener('pointerup', sUp); addEventListener('pointercancel', sUp);
  const shootB = $('fShoot');
  shootB.addEventListener('pointerdown', e => { e.preventDefault(); ac(); inp.shootHeld = true; }); shootB.addEventListener('pointerup', e => { e.preventDefault(); if (inp.shootHeld) { inp.shootHeld = false; doShoot(); } }); shootB.addEventListener('pointercancel', () => { inp.shootHeld = false; inp.charge = 0; });
  $('fPass').addEventListener('pointerdown', e => { e.preventDefault(); ac(); doPass(); });
  hud.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const now = performance.now(); if (now - (b._t || 0) < 1500 || !ME) return; b._t = now; ME.em = { e: b.dataset.e, until: now + 2500 }; net.send('em', { i: meI, e: b.dataset.e }); S.pop(); });
  $('fExit').onclick = () => { if (st.over || confirm('മാച്ച് വിട്ട് പോകണോ?')) end(true); };
  // view: portrait phones see the pitch turned so you attack upwards
  const view = { portrait: false, scale: 10, cx: 0, cy: 0 };
  function toWorldDir(sx, sy) { if (!view.portrait) return { x: sx, y: sy }; const s = ME && ME.team === 1 ? -1 : 1; return { x: -sy * s, y: sx * s }; }
  // ---- network ----
  const net = matchRoom(m, (k, d) => {
    if (k === 'mv') { const p = pl[d.i | 0]; if (p && !p.bot && p.pid === d.pid && p !== ME) { p.tx = +d.x; p.ty = +d.y; p.vx = +d.vx || 0; p.vy = +d.vy || 0; p.fx = +d.fx || p.fx; p.fy = +d.fy || 0; p.heard = performance.now(); } }
    else if (k === 'kk' && net.isHost()) { const p = pl[d.i | 0]; if (p && p.pid === d.pid && Math.hypot(p.x - ball.x, p.y - ball.y) < 2.2) kickBall(d.i | 0, +d.dx, +d.dy, clamp(+d.p, 0, 32), true); }
    else if (k === 'ws' && !net.isHost()) { const b = d.b; if (Array.isArray(b)) { hostBall = { x: b[0], y: b[1], vx: b[2], vy: b[3], own: d.o, at: performance.now() }; } if (Array.isArray(d.bt)) for (const [i, x, y, fx, fy] of d.bt) { const p = pl[i]; if (p && (p.bot || performance.now() - (p.heard || 0) > 3000) && p !== ME) { p.tx = x; p.ty = y; p.fx = fx; p.fy = fy; } }
      st.a = d.sc[0]; st.b = d.sc[1]; st.t = d.t; if (d.ph !== st.ph && d.ph === 'ko') resetKO(); st.ph = d.ph; st.phT = d.pt; if (d.ev && d.ev !== st.ev) { st.ev = d.ev; onEvent(d.et, d.ex); } if (d.ph === 'end' && !st.over) finish(); }
    else if (k === 'em') { const p = pl[d.i | 0]; if (p && p.pid === d.pid && EMOJI.includes(d.e)) { p.em = { e: d.e, until: performance.now() + 2500 }; S.pop(); } }
  });
  let hostBall = null;
  // ---- actions ----
  function kickBall(i, dx, dy, pw, remote) {
    const p = pl[i]; const L = Math.hypot(dx, dy) || 1; ball.vx = dx / L * pw + p.vx * 0.3; ball.vy = dy / L * pw + p.vy * 0.3; ball.own = -1; ball.last = i; p.cd = 0.35;
    ball.x = p.x + dx / L * 0.9; ball.y = p.y + dy / L * 0.9; S.kick(pw / 26); if (!remote && !net.isHost()) net.send('kk', { i, dx, dy, p: pw });
  }
  function nearBall(p, r = 1.6) { return Math.hypot(p.x - ball.x, p.y - ball.y) < r; }
  function doPass() {
    if (!ME || st.ph !== 'play') return; if (!nearBall(ME)) { slide(); return; }
    let best = null, bs = -1e9; for (const q of pl) { if (q === ME || q.team !== ME.team) continue; const dx = q.x - ME.x, dy = q.y - ME.y, d = Math.hypot(dx, dy); if (d < 3 || d > 40) continue;
      const face = (dx * ME.fx + dy * ME.fy) / d; const fwd = (ME.team ? -dx : dx) / d; const s = face * 2 + fwd * 0.6 - d / 30; if (s > bs) { bs = s; best = q; } }
    if (!best) { doShoot(0.35); return; }
    const tx = best.x + best.vx * 0.45, ty = best.y + best.vy * 0.45; const d = Math.hypot(tx - ME.x, ty - ME.y); kickBall(meI, tx - ME.x, ty - ME.y, clamp(8 + d * 0.75, 10, 24));
  }
  function doShoot(force) {
    if (!ME || st.ph !== 'play') { inp.charge = 0; return; } const c = force ?? Math.max(0.25, inp.charge); inp.charge = 0;
    if (!nearBall(ME)) { slide(); return; }
    const gx = ME.team ? -HL : HL; let dx = ME.fx, dy = ME.fy; const tg = { x: gx - ME.x, y: clamp(ME.y + ME.fy * 6, -GH * 0.8, GH * 0.8) - ME.y }; const tl = Math.hypot(tg.x, tg.y);
    if ((dx * tg.x + dy * tg.y) / tl > 0.3) { dx = dx * 0.45 + tg.x / tl * 0.55; dy = dy * 0.45 + tg.y / tl * 0.55; } // gentle aim help when facing the goal
    kickBall(meI, dx, dy, 14 + c * 17);
  }
  function slide() { if (!ME || ME.cd > 0) return; const dx = ball.x - ME.x, dy = ball.y - ME.y, d = Math.hypot(dx, dy); if (d > 6) return; ME.vx += dx / d * 9; ME.vy += dy / d * 9; ME.cd = 0.8; ME.slide = 0.35; }
  // ---- simulation ----
  function moveToward(p, tx, ty, sp, dt) { const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy); const want = d > 0.3 ? sp : sp * d / 0.3; const vx = d ? dx / d * want : 0, vy = d ? dy / d * want : 0; p.vx += (vx - p.vx) * Math.min(1, dt * 6); p.vy += (vy - p.vy) * Math.min(1, dt * 6); }
  function botThink(p, i, dt) {
    const side = p.team ? 1 : -1, gx = side * HL, oppG = -gx; const nearestMate = (() => { let b = null, bd = 1e9; for (const q of pl) if (q.team === p.team && q.slot !== 0) { const d = Math.hypot(q.x - ball.x, q.y - ball.y); if (d < bd) { bd = d; b = q; } } return b; })();
    if (ball.own === i) { // with the ball
      const toG = Math.hypot(oppG - p.x, 0 - p.y);
      if (toG < Math.min(24, HL * 0.55) && Math.random() < dt * 2.5 * (p.team ? BK : 1)) { kickBall(i, oppG - p.x, rnd(-GH * 0.85, GH * 0.85) - p.y, rnd(19, 29), true); return; }
      const press = pl.some(q => q.team !== p.team && Math.hypot(q.x - p.x, q.y - p.y) < 2.4);
      if ((press && Math.random() < dt * 3) || Math.random() < dt * 0.35 || p.slot === 0) { let best = null, bs = -1e9; for (const q of pl) { if (q === p || q.team !== p.team) continue; const fwd = (q.x - p.x) * -side, d = Math.hypot(q.x - p.x, q.y - p.y); const open = Math.min(...pl.filter(o => o.team !== p.team).map(o => Math.hypot(o.x - q.x, o.y - q.y))); const s = fwd * 0.5 + open * 1.2 - d * 0.15; if (s > bs && d > 4) { bs = s; best = q; } } if (best) { const d = Math.hypot(best.x - p.x, best.y - p.y); kickBall(i, best.x + best.vx * 0.4 - p.x, best.y + best.vy * 0.4 - p.y, clamp(8 + d * 0.75, 10, 24), true); return; } }
      moveToward(p, oppG, clamp(p.y * 0.7, -HW * 0.6, HW * 0.6), 5.6 * (p.team ? BK : 1), dt); return;
    }
    if (p.slot === 0) { const ty = clamp(ball.y * 0.55, -GH * 0.9, GH * 0.9); const danger = Math.hypot(ball.x - gx, ball.y) < 10; moveToward(p, danger ? ball.x : gx - side * 1.2, danger ? ball.y : ty, danger ? 7 : 5, dt); return; }
    if (p === nearestMate) { moveToward(p, ball.x + ball.vx * 0.35, ball.y + ball.vy * 0.35, 6.2 * (p.team ? BK : 1), dt); return; }
    const f = formPos(p, ball.x); moveToward(p, f.x, f.y + (ball.y - f.y) * 0.25, 4.8, dt);
  }
  function step(dt) {
    const host = net.isHost();
    // me
    if (ME) {
      let ix = inp.x, iy = inp.y; if (keys.size) { ix = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0); iy = (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0); const v = toWorldDir(ix, iy); ix = v.x; iy = v.y; }
      const L = Math.hypot(ix, iy); if (L > 1) { ix /= L; iy /= L; }
      const sp = (inp.sprint || keys.has('ShiftLeft') ? 8.2 : 6.4) * (ball.own === meI ? 0.88 : 1);
      if (st.ph !== 'play') { ix = iy = 0; }
      if (!ME.slide) { ME.vx += (ix * sp - ME.vx) * Math.min(1, dt * 8); ME.vy += (iy * sp - ME.vy) * Math.min(1, dt * 8); } else ME.slide = Math.max(0, ME.slide - dt) || 0;
      if (L > 0.2) { ME.fx = ix / Math.max(L, 1e-3); ME.fy = iy / Math.max(L, 1e-3); const n = Math.hypot(ME.fx, ME.fy); ME.fx /= n; ME.fy /= n; }
      if (inp.shootHeld) inp.charge = Math.min(1, inp.charge + dt / 0.8);
    }
    for (let i = 0; i < pl.length; i++) {
      const p = pl[i]; p.cd = Math.max(0, p.cd - dt);
      if (p === ME) { }
      else if (p.bot && host) { if (st.ph === 'play') botThink(p, i, dt); else { const f = formPos(p); moveToward(p, st.ph === 'ko' ? p.x : f.x, st.ph === 'ko' ? p.y : f.y, 3, dt); } }
      else if (p.tx !== undefined) { p.x += p.vx * dt; p.y += p.vy * dt; p.x += (p.tx - p.x) * Math.min(1, dt * 8); p.y += (p.ty - p.y) * Math.min(1, dt * 8); p.tx += p.vx * dt; p.ty += p.vy * dt; continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.x = clamp(p.x, -HL - 1.5, HL + 1.5); p.y = clamp(p.y, -HW + 0.4, HW - 0.4);
      if (Math.hypot(p.vx, p.vy) > 0.6 && p !== ME) { const v = Math.hypot(p.vx, p.vy); p.fx = p.vx / v; p.fy = p.vy / v; }
    }
    // players don't stack on each other
    for (let i = 0; i < pl.length; i++) for (let j = i + 1; j < pl.length; j++) { const a = pl[i], b = pl[j]; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d > 0 && d < 0.9) { const k = (0.9 - d) / 2 / d; if (a === ME || a.bot) { a.x -= dx * k; a.y -= dy * k; } if (b === ME || b.bot) { b.x += dx * k; b.y += dy * k; } } }
    // ball
    if (st.ph === 'play') {
      if (ball.own >= 0) { const o = pl[ball.own]; ball.x = o.x + o.fx * 0.75; ball.y = o.y + o.fy * 0.75; ball.vx = o.vx; ball.vy = o.vy;
        if (host) for (let i = 0; i < pl.length; i++) { const q = pl[i]; if (q.team === o.team || q.cd > 0) continue; if (Math.hypot(q.x - ball.x, q.y - ball.y) < 0.85 && Math.random() < dt * (q.slide ? 12 : q.bot ? 1.6 : 4)) { ball.own = i; ball.last = i; o.cd = 0.6; S.kick(0.3); break; } }
        if (o === ME && !host) { /* my own dribble is shown locally */ }
      } else {
        ball.x += ball.vx * dt; ball.y += ball.vy * dt; const sp = Math.hypot(ball.vx, ball.vy); const f = Math.exp(-dt * (sp > 12 ? 0.55 : 1.1)); ball.vx *= f; ball.vy *= f;
        if (Math.abs(ball.y) > HW - 0.3) { ball.y = Math.sign(ball.y) * (HW - 0.3); ball.vy *= -0.6; S.kick(0.15); }
        if (Math.abs(ball.x) > HL - 0.3 && Math.abs(ball.y) > GH) { ball.x = Math.sign(ball.x) * (HL - 0.3); ball.vx *= -0.55; S.kick(0.15); if (host && sp > 14) emit('miss'); }
        if (Math.abs(ball.x) > HL + 1.6) { ball.x = Math.sign(ball.x) * (HL + 1.6); ball.vx = 0; ball.vy *= 0.3; }
        if (host) { for (let i = 0; i < pl.length; i++) { const q = pl[i]; if (q.cd > 0) continue; const r = q.slot === 0 && Math.abs(q.x) > HL - 5 ? 1.35 : 0.95; if (Math.hypot(q.x - ball.x, q.y - ball.y) < r && (sp < 17 || q.slot === 0)) { if (q.slot === 0 && sp > 12 && (q.team ? ball.vx > 0 : ball.vx < 0)) { ball.vx *= -0.4; ball.vy = rnd(-6, 6); q.cd = 0.5; S.kick(0.6); emit('save'); break; } ball.own = i; ball.last = i; break; } } }
        if (host && Math.abs(ball.x) > HL && Math.abs(ball.y) < GH) { const scorer = ball.x > 0 ? 0 : 1; if (scorer === 0) st.a++; else st.b++; const who = pl[ball.last]; emit('goal', `${scorer}|${who && who.team === scorer ? (who.n || ('നമ്പർ ' + who.num)) : 'സെൽഫ് ഗോൾ'}`); st.ph = 'goal'; st.phT = 3; }
      }
      // client: smoothly follow the host's ball
      if (!host && hostBall) { const age = (performance.now() - hostBall.at) / 1000; const own = hostBall.own; if (own === meI && ball.own !== meI && Math.hypot(ME.x - ball.x, ME.y - ball.y) < 2) ball.own = meI; else if (own !== meI) { ball.own = own; if (own < 0) { const hx = hostBall.x + hostBall.vx * age, hy = hostBall.y + hostBall.vy * age; const k = Math.min(1, dt * 7); ball.x += (hx - ball.x) * k; ball.y += (hy - ball.y) * k; ball.vx += (hostBall.vx - ball.vx) * k; ball.vy += (hostBall.vy - ball.vy) * k; } } }
      // a human client picks up a loose ball at their feet right away (the host agrees a moment later)
      if (!host && ME && ball.own < 0 && ME.cd <= 0 && nearBall(ME, 0.95) && Math.hypot(ball.vx, ball.vy) < 15) { ball.own = meI; ball.last = meI; }
    }
    ball.spin += Math.hypot(ball.vx, ball.vy) * dt; if (SV) atmo.tick(dt, st, ball, HL);
    if (host) {
      if (st.ph === 'play') { st.t -= dt; if (st.t <= 0) { st.t = 0; st.ph = 'end'; S.whistle(true); finish(); } }
      else if (st.ph === 'ko' || st.ph === 'goal') { st.phT -= dt; if (st.phT <= 0) { if (st.ph === 'goal') resetKO(); else { st.ph = 'play'; S.whistle(); } } }
    }
  }
  let evSeq = 0;
  function emit(type, extra = '') { evSeq = (evSeq + 1) % 1e6; st.ev = net.host() + ':' + evSeq; onEvent(type, extra); lastEv = { t: type, x: extra }; }
  let lastEv = { t: '', x: '' };
  function onEvent(type, extra) {
    if (SV) atmo.event(type, extra);
    if (type === 'goal') { const [t, who] = String(extra).split('|'); const mine = ME && +t === ME.team; banner(`<div class="big">ഗോൾ!</div><div>${esc(who)} • ${TM[+t]?.ml || ''}</div><div class="small">${pick(COMM_GOAL)}</div>`, 2800); S.cheer(); S.whistle(); if (mine) navigator.vibrate?.(80); }
    else if (type === 'save' || type === 'miss') { banner(`<div>${pick(COMM_MISS)}</div>`, 1400); S.ooh(); }
  }
  // network ticks
  let tick = 0;
  function netTick() {
    if (ME) net.send('mv', { i: meI, x: +ME.x.toFixed(2), y: +ME.y.toFixed(2), vx: +ME.vx.toFixed(2), vy: +ME.vy.toFixed(2), fx: +ME.fx.toFixed(2), fy: +ME.fy.toFixed(2) });
    if (net.isHost()) net.send('ws', { b: [+ball.x.toFixed(2), +ball.y.toFixed(2), +ball.vx.toFixed(2), +ball.vy.toFixed(2)], o: ball.own, bt: pl.map((p, i) => [i, +p.x.toFixed(2), +p.y.toFixed(2), +p.fx.toFixed(2), +p.fy.toFixed(2)]).filter((_, i) => pl[i].bot || pl[i] === ME), sc: [st.a, st.b], t: +st.t.toFixed(1), ph: st.ph, pt: +st.phT.toFixed(2), ev: st.ev, et: lastEv.t, ex: lastEv.x });
  }
  // ---- drawing ----
  const shops = (m.adBoards || []).slice(0, 12);
  function draw() {
    const w = cv.width = innerWidth * devicePixelRatio, h = cv.height = innerHeight * devicePixelRatio; view.portrait = h > w * 1.1;
    const vw = view.portrait ? 26 : 38; view.scale = (view.portrait ? w : w) / vw;
    const focus = ME || { x: ball.x, y: ball.y }; const fx = clamp(focus.x * 0.6 + ball.x * 0.4, -HL - 2, HL + 2), fy = clamp(focus.y * 0.6 + ball.y * 0.4, -HW - 2, HW + 2);
    view.cx += (fx - view.cx) * 0.12; view.cy += (fy - view.cy) * 0.12;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = SV ? '#081009' : '#1f4d22'; g.fillRect(0, 0, w, h);
    g.translate(w / 2, h / 2);
    if (view.portrait) g.rotate(ME && ME.team === 1 ? Math.PI / 2 : -Math.PI / 2);
    g.scale(view.scale, view.scale); g.translate(-view.cx, -view.cy);
    // stands and boards
    if (SV) atmo.stands(g, HL, HW, P); else { g.fillStyle = '#3b3b3b'; g.fillRect(-HL - 8, -HW - 8, P.L + 16, P.W + 16); }
    g.fillStyle = '#2e7d32'; g.fillRect(-HL - 4, -HW - 4, P.L + 8, P.W + 8);
    for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#3a8f3e' : '#33873a'; g.fillRect(-HL + i * P.L / 12, -HW, P.L / 12, P.W); }
    // ad boards with real town shop names (and Creator Kerala) along both touchlines
    const ads = SV ? ['MANNARKKAD SEVENS', 'CREATOR KERALA', ...shops] : ['CREATOR KERALA', ...shops];
    g.font = '700 1.1px "Anek Malayalam", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let side of [-1, 1]) for (let i = 0; i < Math.ceil(P.L / 9); i++) { const x = -HL + 4.5 + i * 9; if (x > HL) break; const a = ads[(i + (side > 0 ? 3 : 0)) % ads.length]; g.fillStyle = i % 2 ? '#0b1530' : '#ffffff'; g.fillRect(x - 4.2, side * (HW + 2.2) - 0.7, 8.4, 1.4); g.fillStyle = i % 2 ? '#ffffff' : '#0b1530'; g.save(); g.translate(x, side * (HW + 2.2)); if (side < 0) g.rotate(Math.PI); g.fillText(String(a).slice(0, 18), 0, 0.05); g.restore(); }
    // lines
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 0.15; g.strokeRect(-HL, -HW, P.L, P.W); g.beginPath(); g.moveTo(0, -HW); g.lineTo(0, HW); g.stroke();
    g.beginPath(); g.arc(0, 0, Math.min(9.15, P.W * 0.15), 0, Math.PI * 2); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 0.25, 0, 7); g.fill();
    for (const s of [-1, 1]) { const bw = Math.min(40.3, P.W * 0.62), bd = Math.min(16.5, P.L * 0.16), sw = Math.min(18.3, P.W * 0.3), sd = Math.min(5.5, P.L * 0.055); g.strokeRect(s > 0 ? HL - bd : -HL, -bw / 2, bd, bw); g.strokeRect(s > 0 ? HL - sd : -HL, -sw / 2, sd, sw); g.beginPath(); g.arc(s * (HL - bd * 0.68), 0, 0.2, 0, 7); g.fill();
      // goal with net
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(s > 0 ? HL : -HL - 1.6, -GH, 1.6, GH * 2); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 0.05; for (let k = -GH; k <= GH; k += 0.5) { g.beginPath(); g.moveTo(s * HL, k); g.lineTo(s * (HL + 1.6), k); g.stroke(); } for (let k = 0; k <= 1.6; k += 0.4) { g.beginPath(); g.moveTo(s * (HL + k), -GH); g.lineTo(s * (HL + k), GH); g.stroke(); }
      g.strokeStyle = '#fff'; g.lineWidth = 0.25; g.beginPath(); g.moveTo(s * HL, -GH); g.lineTo(s * (HL + 1.6), -GH); g.lineTo(s * (HL + 1.6), GH); g.lineTo(s * HL, GH); g.stroke(); g.lineWidth = 0.15; }
    // players
    const now = performance.now();
    for (let i = 0; i < pl.length; i++) { const p = pl[i]; const T = TM[p.team];
      g.fillStyle = 'rgba(0,0,0,0.28)'; g.beginPath(); g.ellipse(p.x + 0.15, p.y + 0.2, 0.6, 0.45, 0, 0, 7); g.fill();
      if (p === ME) { g.strokeStyle = '#ffd400'; g.lineWidth = 0.18; g.beginPath(); g.arc(p.x, p.y, 0.95, 0, 7); g.stroke(); g.fillStyle = '#ffd400'; g.beginPath(); g.moveTo(p.x + p.fx * 1.5, p.y + p.fy * 1.5); g.lineTo(p.x + p.fx * 1.05 - p.fy * 0.35, p.y + p.fy * 1.05 + p.fx * 0.35); g.lineTo(p.x + p.fx * 1.05 + p.fy * 0.35, p.y + p.fy * 1.05 - p.fx * 0.35); g.fill(); }
      g.fillStyle = p.slot === 0 ? (p.team ? '#ffb703' : '#2ec4b6') : T.c; g.beginPath(); g.arc(p.x, p.y, 0.55, 0, 7); g.fill(); g.strokeStyle = T.c2; g.lineWidth = 0.1; g.stroke();
      g.fillStyle = '#3b2314'; g.beginPath(); g.arc(p.x + p.fx * 0.12, p.y + p.fy * 0.12, 0.26, 0, 7); g.fill(); // head seen from above
      g.save(); g.translate(p.x, p.y); if (view.portrait) g.rotate(ME && ME.team === 1 ? -Math.PI / 2 : Math.PI / 2);
      g.fillStyle = '#fff'; g.font = '700 0.55px sans-serif'; g.fillText(p.num, 0, 0.95);
      if (!p.bot) { g.font = '600 0.62px "Anek Malayalam", sans-serif'; g.fillStyle = 'rgba(0,0,0,0.55)'; const tw = g.measureText(p.n).width + 0.4; g.fillRect(-tw / 2, -1.75, tw, 0.75); g.fillStyle = '#fff'; g.fillText(p.n, 0, -1.37); }
      if (p.em && p.em.until > now) { g.font = '1.3px sans-serif'; g.fillText(p.em.e, 0, -2.6); }
      g.restore();
    }
    if (SV) atmo.lights(g, HL, HW);
    // ball
    g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(ball.x + 0.12, ball.y + 0.15, 0.3, 0.22, 0, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(ball.x, ball.y, 0.3, 0, 7); g.fill(); g.fillStyle = '#222'; for (let k = 0; k < 3; k++) { const a = ball.spin * 1.7 + k * 2.1; g.beginPath(); g.arc(ball.x + Math.cos(a) * 0.15, ball.y + Math.sin(a) * 0.15, 0.08, 0, 7); g.fill(); }
    // charge meter
    if (inp.shootHeld && ME) { g.strokeStyle = '#ffd400'; g.lineWidth = 0.22; g.beginPath(); g.arc(ME.x, ME.y, 1.3, -Math.PI / 2, -Math.PI / 2 + inp.charge * Math.PI * 2); g.stroke(); }
    // mini map
    g.setTransform(1, 0, 0, 1, 0, 0); const mw = Math.min(w * 0.28, 220 * devicePixelRatio), mh = mw * P.W / P.L, mx = w / 2 - mw / 2, my = h - mh - 14 * devicePixelRatio;
    g.globalAlpha = 0.8; g.fillStyle = '#2e7d32'; g.fillRect(mx, my, mw, mh); g.strokeStyle = '#fff'; g.lineWidth = devicePixelRatio; g.strokeRect(mx, my, mw, mh);
    for (const p of pl) { g.fillStyle = p === ME ? '#ffd400' : TM[p.team].c; g.beginPath(); g.arc(mx + (p.x + HL) / P.L * mw, my + (p.y + HW) / P.W * mh, (p === ME ? 3.2 : 2.2) * devicePixelRatio, 0, 7); g.fill(); }
    g.fillStyle = '#fff'; g.beginPath(); g.arc(mx + (ball.x + HL) / P.L * mw, my + (ball.y + HW) / P.W * mh, 2 * devicePixelRatio, 0, 7); g.fill(); g.globalAlpha = 1;
    if (SV) atmo.screen(g, w, h);
    // hud text
    $('fA').textContent = st.a; $('fB').textContent = st.b; const s = Math.max(0, Math.ceil(st.t)); $('fT').textContent = st.ph === 'ko' ? 'കിക്കോഫ്…' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
  // ---- loop ----
  let last = performance.now(), raf = 0, alive = true, ntT = 0;
  function loop(t) { if (!alive) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; step(dt); ntT += dt; if (ntT > 0.075) { ntT = 0; netTick(); } draw(); raf = requestAnimationFrame(loop); }
  raf = requestAnimationFrame(loop); S.whistle();
  banner(`<div class="big">${m.title || (m.mode === 7 ? 'സെവൻസ്' : m.mode + 's')}</div><div>${TM[0].ml} vs ${TM[1].ml}</div><div class="small">${m.solo || m.ps.length < 2 ? 'കമ്പ്യൂട്ടർ ടീമുകളോടൊപ്പം' : m.ps.length + ' കളിക്കാർ + കമ്പ്യൂട്ടർ'}</div>`, 2400);
  function finish() {
    if (st.over) return; st.over = true; const my = ME ? (ME.team ? st.b : st.a) : 0, op = ME ? (ME.team ? st.a : st.b) : 0;
    if (m.onResult) { // the cup: penalties on a draw, then the cup decides what comes next
      const done = (pen) => { const mineWon = pen ? pen.win === (ME ? ME.team : 0) : my > op; end(false); m.onResult({ res: mineWon ? 'win' : 'loss', a: st.a, b: st.b, pen }); };
      if (st.a === st.b && m.knockout) setTimeout(() => { alive = false; cancelAnimationFrame(raf); $('arHud').innerHTML = ''; shootout(m, TM, ME ? ME.team : 0, pen => done(pen)); }, 1600);
      else setTimeout(() => done(null), 1600);
      return;
    }
    const res = my > op ? 'win' : my === op ? 'draw' : 'loss'; const humans = m.ps.length; const base = { win: 150, draw: 60, loss: 30 }[res]; const coins = Math.round((base + Math.min(5, my) * 20) * (humans > 1 ? 1 : 0.4));
    $('arLobby').classList.remove('hidden'); $('arLobby').innerHTML = `<div class="arCard"><h2>${res === 'win' ? 'ജയിച്ചു! 🏆' : res === 'draw' ? 'സമനില 🤝' : 'തോറ്റു, അടുത്ത തവണ 💪'}</h2><div class="arScore"><span style="color:${TM[0].c}">${TM[0].ml} ${st.a}</span> – <span style="color:${TM[1].c}">${st.b} ${TM[1].ml}</span></div><p>+${coins} കോയിൻ${humans > 1 ? '' : ' (കമ്പ്യൂട്ടറിനോട്)'}</p><button class="primary" id="arAgain">വീണ്ടും കളിക്കാം</button><button id="arHome">ടൗണിലേക്ക്</button></div>`;
    if (res === 'win') S.cheer();
    m.onEnd?.({ coins, game: 'football', res });
    $('arAgain').onclick = () => { end(false); openLobby(m); }; $('arHome').onclick = () => end(true);
  }
  function end(back) { alive = false; cancelAnimationFrame(raf); net.leave(); atmo?.stop(); removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('pointermove', sMove); removeEventListener('pointerup', sUp); removeEventListener('pointercancel', sUp); $('arHud').innerHTML = ''; $('arLobby').classList.add('hidden'); if (back) { showOverlay(false); m.onClose?.(); } }
  football.debug = { pl, ball, st, ME, step, net, draw }; // for tests
}

// ======================================================================
// CARROMS
// ======================================================================
const CB = { H: 37, rc: 1.59, rs: 2.1, rp: 2.25, base: 25.3, bl: 23.4 }; // centimetres, half board
const PK = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => ({ x: a * (CB.H - 2.4), y: b * (CB.H - 2.4) }));
function rackCoins() {
  const c = [{ c: 'q', x: 0, y: 0 }]; const ring = (r, n, off, cols) => { for (let i = 0; i < n; i++) { const a = off + i / n * Math.PI * 2; c.push({ c: cols[i % cols.length], x: Math.cos(a) * r, y: Math.sin(a) * r }); } };
  ring(CB.rc * 2.02, 6, 0, ['w', 'b']); ring(CB.rc * 4.04, 6, 0, ['w', 'w']); ring(CB.rc * 3.5, 6, Math.PI / 6, ['b', 'b']);
  return c.map(o => ({ ...o, vx: 0, vy: 0, in: false }));
}
// rotation for seat k (0 bottom, 1 right, 2 top, 3 left) in board coordinates (y down = towards seat 0)
const seatRot = k => [[1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0]][k & 3];
const toSeat = (k, x, y) => { const r = seatRot(k); return { x: r[0] * x + r[1] * y, y: r[2] * x + r[3] * y }; };
// physics: advance all bodies until settled; returns events
function carromSim(coins, striker, onStep) {
  const bodies = [...coins.filter(c => !c.in), striker]; const ev = { pocketed: [], hits: 0, firstHit: null }; const dt = 1 / 240;
  for (let it = 0; it < 240 * 12; it++) {
    let moving = false;
    for (const b of bodies) { if (b.in) continue; const r = b === striker ? CB.rs : CB.rc; const sp = Math.hypot(b.vx, b.vy); if (sp > 0) { const dec = (55 + sp * 0.9) * dt; const ns = Math.max(0, sp - dec); b.vx *= ns / sp; b.vy *= ns / sp; } b.x += b.vx * dt; b.y += b.vy * dt; if (sp > 0.4) moving = true;
      if (Math.abs(b.x) > CB.H - r) { b.x = Math.sign(b.x) * (CB.H - r); b.vx *= -0.72; ev.hits++; } if (Math.abs(b.y) > CB.H - r) { b.y = Math.sign(b.y) * (CB.H - r); b.vy *= -0.72; ev.hits++; }
      for (const p of PK) if (Math.hypot(b.x - p.x, b.y - p.y) < CB.rp) { b.in = true; b.vx = b.vy = 0; ev.pocketed.push(b === striker ? 's' : b); break; } }
    for (let i = 0; i < bodies.length; i++) { const a = bodies[i]; if (a.in) continue; for (let j = i + 1; j < bodies.length; j++) { const b = bodies[j]; if (b.in) continue; const ra = a === striker ? CB.rs : CB.rc, rb = b === striker ? CB.rs : CB.rc; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), R = ra + rb; if (d >= R || d === 0) continue;
      const nx = dx / d, ny = dy / d, ma = a === striker ? 3 : 1, mb = b === striker ? 3 : 1; const ov = R - d; a.x -= nx * ov * mb / (ma + mb); a.y -= ny * ov * mb / (ma + mb); b.x += nx * ov * ma / (ma + mb); b.y += ny * ov * ma / (ma + mb);
      const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv > 0) continue; const jn = -(1 + 0.9) * rv / (1 / ma + 1 / mb); a.vx -= jn * nx / ma; a.vy -= jn * ny / ma; b.vx += jn * nx / mb; b.vy += jn * ny / mb; if (!ev.firstHit && (a === striker || b === striker)) ev.firstHit = a === striker ? b : a; ev.hits++; if (onStep) onStep.hit?.(Math.min(1, Math.abs(rv) / 200)); } }
    if (onStep && it % 4 === 0 && onStep.frame?.(it) === false) return ev;
    if (!moving && it > 10) break;
  }
  for (const b of bodies) { b.vx = b.vy = 0; } return ev;
}
const teamOfSeat = (k, n) => n === 2 ? (k === 0 ? 'w' : 'b') : (k % 2 === 0 ? 'w' : 'b');

function carrom(m) {
  const n = m.mode === 4 ? 4 : 2; const cv = $('arCv'), g = cv.getContext('2d'), hud = $('arHud');
  // seats: humans in lobby order, computer fills the rest; with 2 players they face each other (seats 0 and 2 on the board)
  const seats = []; for (let k = 0; k < n; k++) { const h = m.ps[k]; seats.push(h ? { pid: h.pid, n: h.n, bot: false } : { pid: null, n: 'കമ്പ്യൂട്ടർ ' + (k + 1), bot: true }); }
  const boardSide = k => n === 2 ? k * 2 : k; // which edge of the board seat k sits at
  const mySeat = seats.findIndex(s => s.pid === m.me.pid); const view = mySeat >= 0 ? boardSide(mySeat) : 0;
  let S0 = { coins: rackCoins(), turn: 0, got: { w: 0, b: 0 }, queen: null, qPend: null, seq: 0, over: null };
  const st = S0; let striker = { x: 0, y: 0, vx: 0, vy: 0 }; let sx = 0; // striker slide position for the current shooter (-1..1)
  let anim = null; // running shot
  const placeStriker = (k, s) => { const p = toSeat(boardSide(k), s * CB.bl, CB.base); striker = { x: p.x, y: p.y, vx: 0, vy: 0, in: false }; };
  hud.innerHTML = `<div class="arTop"><span class="tA">⚪ <b id="cW">0</b></span><span id="cTurn"></span><span class="tB"><b id="cB">0</b> ⚫</span></div><button id="cExit" class="arX">✕</button>
    <div class="arEm">${EMOJI.map(e => `<button data-e="${e}">${e}</button>`).join('')}</div>
    <div class="cSlide"><input id="cSx" type="range" min="-1" max="1" step="0.01" value="0"><div class="muted small">സ്ട്രൈക്കർ നീക്കാം. പിന്നെ ബോർഡിൽ പിന്നോട്ട് വലിച്ച് വിടൂ.</div></div>`;
  const ems = {}; // seat -> {e, until}
  hud.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const now = performance.now(); if (now - (b._t || 0) < 1500 || mySeat < 0) return; b._t = now; ems[mySeat] = { e: b.dataset.e, until: now + 2500 }; net.send('em', { k: mySeat, e: b.dataset.e }); S.pop(); });
  $('cExit').onclick = () => { if (st.over || confirm('കളി വിട്ട് പോകണോ?')) end(true); };
  $('cSx').oninput = e => { sx = +e.target.value; if (st.turn === mySeat && !anim) placeStriker(mySeat, sx); };
  // ---- network ----
  const net = matchRoom(m, (k, d) => {
    if (k === 'sh' && d.seq === st.seq && (d.k | 0) === st.turn && !anim) { const s = seats[st.turn]; if (s.bot ? true : s.pid === d.pid) shoot(+d.s, +d.a, +d.p, false); }
    else if (k === 'rs' && d.st && d.st.seq > st.seq) { applyState(d.st); }
    else if (k === 'em' && seats[d.k | 0]?.pid === d.pid && EMOJI.includes(d.e)) { ems[d.k | 0] = { e: d.e, until: performance.now() + 2500 }; S.pop(); }
  });
  const pack = () => ({ coins: st.coins.map(c => [c.c, +c.x.toFixed(2), +c.y.toFixed(2), c.in ? 1 : 0]), turn: st.turn, got: st.got, queen: st.queen, qPend: st.qPend, seq: st.seq, over: st.over });
  function applyState(p) { anim = null; st.coins = p.coins.map(([c, x, y, i]) => ({ c, x, y, vx: 0, vy: 0, in: !!i })); st.turn = p.turn; st.got = p.got; st.queen = p.queen; st.qPend = p.qPend; st.seq = p.seq; st.over = p.over; newTurn(); }
  // ---- shooting ----
  let aim = null; // {x,y} drag point in board coords while aiming
  function shoot(s, a, p, mine) {
    placeStriker(st.turn, s); clearOverlap(); striker.vx = Math.cos(a) * p; striker.vy = Math.sin(a) * p; S.clack(1);
    if (mine) net.send('sh', { seq: st.seq, k: st.turn, s, a, p });
    const before = st.coins.map(c => c.in); const shooter = st.turn;
    const sim = { frames: [], ev: null }; // simulate now, play back frame by frame
    sim.ev = carromSim(st.coins, striker, { frame() { sim.frames.push([striker.x, striker.y, striker.in, ...st.coins.map(c => [c.x, c.y, c.in])]); }, hit(v) { sim.hits = (sim.hits || []); sim.hits.push([sim.frames.length, v]); } });
    sim.frames.push([striker.x, striker.y, striker.in, ...st.coins.map(c => [c.x, c.y, c.in])]);
    anim = { sim, i: 0, shooter, before, ev: sim.ev, auth: mine || (seats[shooter].bot && net.isHost()) };
    // reset bodies to the start so the playback shows the motion
  }
  function clearOverlap() { for (let tries = 0; tries < 20; tries++) { const hit = st.coins.find(c => !c.in && Math.hypot(c.x - striker.x, c.y - striker.y) < CB.rc + CB.rs); if (!hit) return; const along = toSeat(boardSide(st.turn), 1, 0); striker.x += along.x * 0.8; striker.y += along.y * 0.8; } }
  function settle() {
    const { ev, shooter } = anim; const team = teamOfSeat(shooter, n), opp = team === 'w' ? 'b' : 'w';
    const pocketed = ev.pocketed; const foul = pocketed.includes('s'); const own = pocketed.filter(c => c !== 's' && c.c === team).length; const theirs = pocketed.filter(c => c !== 's' && c.c === opp).length; const q = pocketed.some(c => c !== 's' && c.c === 'q');
    st.got[team] += own; st.got[opp] += theirs; let keep = own > 0; let msg = '';
    const toCentre = c => { c.in = false; c.x = rnd(-1, 1); c.y = rnd(-1, 1); };
    if (st.qPend === team) { if (own > 0) { st.queen = team; msg = 'ക്വീൻ കവർ ചെയ്തു! 👑'; } else { const qc = st.coins.find(c => c.c === 'q'); toCentre(qc); msg = 'ക്വീൻ തിരിച്ച് നടുവിലേക്ക്'; } st.qPend = null; }
    if (q) { if (own > 0) { st.queen = team; msg = 'ക്വീനും കവറും ഒരുമിച്ച്! 👑'; } else { st.qPend = team; keep = true; msg = 'ക്വീൻ വീണു! അടുത്ത അടിയിൽ കവർ ചെയ്യണം'; } }
    if (foul) { keep = false; msg = 'ഫൗൾ! സ്ട്രൈക്കർ പോക്കറ്റിൽ'; const back = st.coins.find(c => c.in && c.c === team); if (back) { toCentre(back); st.got[team]--; } if (st.qPend === team) { toCentre(st.coins.find(c => c.c === 'q')); st.qPend = null; } }
    if (st.got[team] >= 9 || st.got[opp] >= 9) { const winT = st.got[team] >= 9 ? team : opp; if (st.queen === null && st.coins.find(c => c.c === 'q').in === false) { /* queen left on board: still a win, queen points go nowhere */ } st.over = winT; }
    if (!keep && !st.over) st.turn = (st.turn + 1) % n;
    st.seq++; if (msg) banner(`<div>${msg}</div>`, 1600);
    if (anim.auth) net.send('rs', { st: pack() });
    anim = null; newTurn();
  }
  let turnStart = performance.now();
  function newTurn() {
    turnStart = performance.now(); sx = 0; $('cSx').value = 0; placeStriker(st.turn, 0); clearOverlap();
    $('cW').textContent = st.got.w; $('cB').textContent = st.got.b;
    const s = seats[st.turn]; $('cTurn').textContent = st.over ? '' : (st.turn === mySeat ? 'നിങ്ങളുടെ ഊഴം' : esc(s.n) + 'യുടെ ഊഴം') + ` (${teamOfSeat(st.turn, n) === 'w' ? '⚪' : '⚫'})`;
    hud.querySelector('.cSlide').style.visibility = st.turn === mySeat && !st.over ? 'visible' : 'hidden';
    if (st.turn === mySeat && !st.over) { S.tone(660, 0.12, 'sine', 0.08); navigator.vibrate?.(30); }
    if (st.over) finish();
  }
  // computer player: try many shots with the real physics and take one that pockets its own coin cleanly
  function botShot() {
    const team = teamOfSeat(st.turn, n); const targets = st.coins.filter(c => !c.in && (c.c === team || (c.c === 'q' && st.queen === null && st.got[team] >= 1)));
    let best = null, bs = -1e9;
    for (let tries = 0; tries < 70; tries++) {
      const s = rnd(-1, 1); const p0 = toSeat(boardSide(st.turn), s * CB.bl, CB.base); const tg = targets.length ? pick(targets) : pick(st.coins.filter(c => !c.in)); const pk = pick(PK);
      const ux = pk.x - tg.x, uy = pk.y - tg.y, ul = Math.hypot(ux, uy); const gx = tg.x - ux / ul * (CB.rc + CB.rs), gy = tg.y - uy / ul * (CB.rc + CB.rs);
      const a = Math.atan2(gy - p0.y, gx - p0.x) + rnd(-0.012, 0.012); const pw = clamp(150 + Math.hypot(gx - p0.x, gy - p0.y) * 2.2 + ul * 3, 170, 420);
      const cs = st.coins.map(c => ({ ...c })); const sk = { x: p0.x, y: p0.y, vx: Math.cos(a) * pw, vy: Math.sin(a) * pw, in: false }; const ev = carromSim(cs, sk);
      const own = ev.pocketed.filter(c => c !== 's' && c.c === team).length, bad = ev.pocketed.filter(c => c !== 's' && c.c !== team && c.c !== 'q').length, foul = ev.pocketed.includes('s');
      const sc = own * 10 - bad * 6 - (foul ? 15 : 0) + rnd(0, 2); if (sc > bs) { bs = sc; best = { s, a, p: pw }; } if (own > 0 && !foul && !bad && tries > 15) break;
    }
    return best;
  }
  // ---- input: pull back from the striker and let go ----
  const toBoard = (cx, cy) => { const w = innerWidth, h = innerHeight, sc = Math.min(w, h - 150) / (CB.H * 2 + 8); let x = (cx - w / 2) / sc, y = (cy - (h / 2 + 10)) / sc; const r = seatRot(view); return { x: r[0] * x + r[2] * y, y: r[1] * x + r[3] * y }; };
  let aimId = null;
  const pd = e => { if (st.turn !== mySeat || anim || st.over || e.target !== cv) return; aimId = e.pointerId; aim = toBoard(e.clientX, e.clientY); e.preventDefault(); ac(); };
  const pm = e => { if (e.pointerId !== aimId) return; aim = toBoard(e.clientX, e.clientY); };
  const pu = e => { if (e.pointerId !== aimId) return; aimId = null; if (!aim) return; const dx = striker.x - aim.x, dy = striker.y - aim.y, L = Math.hypot(dx, dy); aim = null; if (L < 2) return; const pw = clamp(L * 13, 60, 460); shoot(sx, Math.atan2(dy, dx), pw, true); };
  cv.addEventListener('pointerdown', pd); addEventListener('pointermove', pm); addEventListener('pointerup', pu); addEventListener('pointercancel', () => { aimId = null; aim = null; });
  // ---- drawing ----
  function draw(t) {
    const w = cv.width = innerWidth * devicePixelRatio, h = cv.height = innerHeight * devicePixelRatio; const sc = Math.min(innerWidth, innerHeight - 150) / (CB.H * 2 + 8) * devicePixelRatio;
    g.setTransform(1, 0, 0, 1, 0, 0); const bgG = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.7); bgG.addColorStop(0, '#5a3a22'); bgG.addColorStop(1, '#1d120a'); g.fillStyle = bgG; g.fillRect(0, 0, w, h);
    g.translate(w / 2, h / 2 + 10 * devicePixelRatio); g.scale(sc, sc); const r = seatRot(view); g.transform(r[0], r[1], r[2], r[3], 0, 0);
    const H = CB.H; // frame and plywood
    g.fillStyle = '#2b160a'; g.fillRect(-H - 4.2, -H - 4.2, H * 2 + 8.4, H * 2 + 8.4); g.fillStyle = '#4a2812'; g.fillRect(-H - 3.6, -H - 3.6, H * 2 + 7.2, H * 2 + 7.2);
    const wood = g.createLinearGradient(-H, -H, H, H); wood.addColorStop(0, '#f2d7a6'); wood.addColorStop(0.5, '#e9c88f'); wood.addColorStop(1, '#f0d29c'); g.fillStyle = wood; g.fillRect(-H, -H, H * 2, H * 2);
    g.strokeStyle = 'rgba(120,80,40,0.08)'; g.lineWidth = 0.25; for (let i = -H; i < H; i += 1.3) { g.beginPath(); g.moveTo(-H, i + Math.sin(i) * 0.6); g.lineTo(H, i + Math.cos(i * 0.7) * 0.6); g.stroke(); }
    g.strokeStyle = '#3a2412'; g.lineWidth = 0.22;
    for (let k = 0; k < 4; k++) { g.save(); const q = seatRot(k); g.transform(q[0], q[1], q[2], q[3], 0, 0); // baselines with end circles
      g.beginPath(); g.moveTo(-CB.bl, CB.base - 1.6); g.lineTo(CB.bl, CB.base - 1.6); g.moveTo(-CB.bl, CB.base + 1.6); g.lineTo(CB.bl, CB.base + 1.6); g.stroke();
      for (const s of [-1, 1]) { g.fillStyle = '#b3261e'; g.beginPath(); g.arc(s * CB.bl, CB.base, 1.6, 0, 7); g.fill(); g.stroke(); }
      g.beginPath(); g.moveTo(H - 6, H - 6); g.lineTo(H - 16, H - 16); g.stroke(); g.restore(); }
    g.beginPath(); g.arc(0, 0, 8.5, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 1.6, 0, 7); g.stroke();
    for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * Math.PI / 4); g.fillStyle = i % 2 ? '#1b1b1b' : '#b3261e'; g.beginPath(); g.moveTo(0, 2.2); g.lineTo(0.8, 5.5); g.lineTo(0, 7.9); g.lineTo(-0.8, 5.5); g.fill(); g.restore(); }
    for (const p of PK) { g.fillStyle = '#120b06'; g.beginPath(); g.arc(p.x, p.y, CB.rp + 0.2, 0, 7); g.fill(); g.strokeStyle = '#6b4423'; g.lineWidth = 0.3; g.stroke(); }
    // pieces
    const drawCoin = (x, y, c) => { g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.arc(x + 0.25, y + 0.3, CB.rc, 0, 7); g.fill(); const cg = g.createRadialGradient(x - 0.5, y - 0.5, 0.2, x, y, CB.rc); const base = c === 'w' ? ['#fffdf5', '#d8cfbf'] : c === 'b' ? ['#4a4a4a', '#111'] : ['#ff5a4e', '#a3130b']; cg.addColorStop(0, base[0]); cg.addColorStop(1, base[1]); g.fillStyle = cg; g.beginPath(); g.arc(x, y, CB.rc, 0, 7); g.fill(); g.strokeStyle = c === 'w' ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.18)'; g.lineWidth = 0.12; for (const rr of [0.55, 1.1]) { g.beginPath(); g.arc(x, y, rr, 0, 7); g.stroke(); } };
    if (anim) { const f = anim.sim.frames[Math.min(anim.i, anim.sim.frames.length - 1)]; for (let i = 0; i < st.coins.length; i++) { const [x, y, inn] = f[3 + i]; if (!inn) drawCoin(x, y, st.coins[i].c); } striker.x = f[0]; striker.y = f[1]; striker.in = f[2]; }
    else for (const c of st.coins) if (!c.in) drawCoin(c.x, c.y, c.c);
    if (!striker.in) { g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.arc(striker.x + 0.3, striker.y + 0.35, CB.rs, 0, 7); g.fill(); const sg = g.createRadialGradient(striker.x - 0.6, striker.y - 0.6, 0.2, striker.x, striker.y, CB.rs); sg.addColorStop(0, '#ffffff'); sg.addColorStop(1, '#9fc6e8'); g.fillStyle = sg; g.beginPath(); g.arc(striker.x, striker.y, CB.rs, 0, 7); g.fill(); g.strokeStyle = '#2b5f8a'; g.lineWidth = 0.2; g.beginPath(); g.arc(striker.x, striker.y, CB.rs * 0.6, 0, 7); g.stroke(); }
    if (aim && !anim) { const dx = striker.x - aim.x, dy = striker.y - aim.y, L = Math.hypot(dx, dy); if (L > 1) { const ux = dx / L, uy = dy / L, pw = clamp(L * 13, 60, 460) / 460; g.strokeStyle = 'rgba(255,255,255,0.85)'; g.setLineDash([1, 0.8]); g.lineWidth = 0.25; g.beginPath(); g.moveTo(striker.x, striker.y); g.lineTo(striker.x + ux * 60, striker.y + uy * 60); g.stroke(); g.setLineDash([]); g.strokeStyle = `hsl(${120 - pw * 120},90%,50%)`; g.lineWidth = 0.6; g.beginPath(); g.arc(striker.x, striker.y, CB.rs + 1, -Math.PI / 2, -Math.PI / 2 + pw * Math.PI * 2); g.stroke(); } }
    // player names round the board
    g.setTransform(1, 0, 0, 1, 0, 0);
    const now = performance.now();
    for (let k = 0; k < n; k++) { const side = (boardSide(k) - view + 4) % 4; const pos = [[w / 2, h - 30 * devicePixelRatio], [w - 12 * devicePixelRatio, h / 2], [w / 2, 70 * devicePixelRatio], [12 * devicePixelRatio, h / 2]][side];
      g.font = `600 ${14 * devicePixelRatio}px "Anek Malayalam", sans-serif`; g.textAlign = side === 1 ? 'right' : side === 3 ? 'left' : 'center'; g.fillStyle = st.turn === k ? '#ffd400' : '#fff';
      g.fillText(`${teamOfSeat(k, n) === 'w' ? '⚪' : '⚫'} ${seats[k].n}${k === mySeat ? ' ' + tr('(നിങ്ങൾ)') : ''}`, pos[0], pos[1]); if (ems[k] && ems[k].until > now) { g.font = `${26 * devicePixelRatio}px sans-serif`; g.fillText(ems[k].e, pos[0], pos[1] - 22 * devicePixelRatio); } }
  }
  let raf = 0, alive = true, last = performance.now(), hitI = 0;
  function loop(t) {
    if (!alive) return; const dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (anim) { const prev = anim.i; anim.i += dt * 60; // frames were taken every 4 sim steps of 1/240 s = 1/60 s
      const hits = anim.sim.hits || []; while (hitI < hits.length && hits[hitI][0] <= anim.i) { S.clack(hits[hitI][1]); hitI++; }
      const fr = anim.sim.frames; for (let i = Math.floor(prev); i < Math.min(fr.length - 1, Math.floor(anim.i)); i++) { const a = fr[i], b = fr[i + 1]; for (let j = 3; j < a.length; j++) if (!a[j][2] && b[j][2]) S.pocket(); if (!a[2] && b[2]) S.pocket(); }
      if (anim.i >= fr.length - 1) { hitI = 0; settle(); } }
    else if (!st.over) {
      const s = seats[st.turn], waited = (performance.now() - turnStart) / 1000;
      if ((s.bot && net.isHost() && waited > 1.4) || (!s.bot && s.pid !== m.me.pid && net.isHost() && waited > 35) || (st.turn === mySeat && waited > 60)) { const b = botShot(); if (b) { placeStriker(st.turn, b.s); shoot(b.s, b.a, b.p, true); } }
    }
    draw(t); raf = requestAnimationFrame(loop);
  }
  newTurn(); raf = requestAnimationFrame(loop);
  banner(`<div class="big">ക്യാരംസ്</div><div>${n === 4 ? '4 പേർ, രണ്ട് ടീം' : '2 പേർ'} • ⚪ vs ⚫</div><div class="small">ക്വീൻ എടുത്താൽ അടുത്ത അടിയിൽ കവർ ചെയ്യണം</div>`, 2600);
  function finish() {
    if (finish.done) return; finish.done = true; const myT = mySeat >= 0 ? teamOfSeat(mySeat, n) : null; const won = st.over === myT; const humans = m.ps.length;
    const coins = Math.round((won ? 120 : 30) * (humans > 1 ? 1 : 0.4)) + (st.queen === myT ? 30 : 0);
    $('arLobby').classList.remove('hidden'); $('arLobby').innerHTML = `<div class="arCard"><h2>${won ? 'ജയിച്ചു! 🏆' : 'തോറ്റു, അടുത്ത തവണ 💪'}</h2><div class="arScore">⚪ ${st.got.w} – ${st.got.b} ⚫</div><p>${st.queen ? 'ക്വീൻ: ' + (st.queen === 'w' ? '⚪' : '⚫') + ' • ' : ''}+${coins} കോയിൻ</p><button class="primary" id="arAgain">വീണ്ടും കളിക്കാം</button><button id="arHome">ടൗണിലേക്ക്</button></div>`;
    if (won) S.cheer(); m.onEnd?.({ coins, game: 'carrom', res: won ? 'win' : 'loss' });
    $('arAgain').onclick = () => { end(false); openLobby(m); }; $('arHome').onclick = () => end(true);
  }
  function end(back) { alive = false; cancelAnimationFrame(raf); net.leave(); cv.removeEventListener('pointerdown', pd); removeEventListener('pointermove', pm); removeEventListener('pointerup', pu); $('arHud').innerHTML = ''; $('arLobby').classList.add('hidden'); if (back) { showOverlay(false); m.onClose?.(); } }
  carrom.debug = { st, seats, botShot, shoot, get anim() { return anim; } };
}
export const _test = { carromSim, rackCoins, CB, PK, football, carrom };

// ======================================================================
// PAINTBALL: two teams with paint markers in a closed yard. Three paint hits and you're out until you respawn at your base.
// Cartoon paint only (no blood), on its own screen: nothing happens in the town streets, and only those who join play.
// ======================================================================
const PB = { L: 56, W: 34 };
const PBT = [{ ml: 'മഞ്ഞ', c: '#ffd60a', c2: '#a07800', paint: '#ffcf00' }, { ml: 'നീല', c: '#3a86ff', c2: '#123f8c', paint: '#2f7bff' }];
// cover: crates, tyre stacks, coconut trunks and an old auto, the same on both halves
const PB_COVER = (() => {
  const half = [{ t: 'box', x: -18, y: -8, w: 3, h: 3 }, { t: 'box', x: -18, y: 8, w: 3, h: 3 }, { t: 'tyre', x: -12, y: 0, r: 1.4 }, { t: 'box', x: -8, y: -12, w: 5, h: 2 }, { t: 'box', x: -8, y: 12, w: 5, h: 2 },
    { t: 'tree', x: -6, y: -4, r: 0.7 }, { t: 'tree', x: -6, y: 5, r: 0.7 }, { t: 'tyre', x: -14, y: -14, r: 1.2 }, { t: 'tyre', x: -14, y: 14, r: 1.2 }];
  const all = [...half]; for (const o of half) all.push({ ...o, x: -o.x, y: -o.y });
  all.push({ t: 'auto', x: 0, y: 0, w: 2.6, h: 4.2 }, { t: 'box', x: 0, y: -12.5, w: 2.4, h: 2.4 }, { t: 'box', x: 0, y: 12.5, w: 2.4, h: 2.4 });
  return all;
})();
function pbBlocked(x, y, rad = 0) {
  if (Math.abs(x) > PB.L / 2 - rad || Math.abs(y) > PB.W / 2 - rad) return true;
  for (const o of PB_COVER) { if (o.r) { if (Math.hypot(x - o.x, y - o.y) < o.r + rad) return true; } else if (Math.abs(x - o.x) < o.w / 2 + rad && Math.abs(y - o.y) < o.h / 2 + rad) return true; }
  return false;
}
function pbClearLine(ax, ay, bx, by) { const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 0.5); for (let i = 1; i < n; i++) { const k = i / n; if (pbBlocked(ax + (bx - ax) * k, ay + (by - ay) * k)) return false; } return true; }
const PB_SAY = ['സ്പ്ലാറ്റ്! 🎨', 'പെയിന്റിൽ കുളിച്ചു! 😂', 'കിടിലൻ ഷോട്ട്! 🎯', 'ഒളിച്ചിട്ടും കിട്ടി! 🙈'];

function paintball(m) {
  const N = m.mode === 5 ? 5 : 3, HL = PB.L / 2, HW = PB.W / 2, WIN = N === 5 ? 25 : 15;
  const cv = $('arCv'), g = cv.getContext('2d'), hud = $('arHud');
  const base = t => ({ x: (t ? 1 : -1) * (HL - 2.5), y: 0 });
  const pl = [];
  for (let t = 0; t < 2; t++) for (let i = 0; i < N; i++) { const b = base(t); pl.push({ team: t, pid: null, n: '', bot: true, x: b.x, y: b.y + (i - (N - 1) / 2) * 3, vx: 0, vy: 0, ax: t ? -1 : 1, ay: 0, hp: 3, out: 0, ammo: 10, rl: 0, cd: 0, tags: 0, em: null, think: 0, goal: null }); }
  m.ps.forEach((p, k) => { const t = k % 2; const q = pl.find(o => o.team === t && o.bot); if (q) { q.bot = false; q.pid = p.pid; q.n = p.n; } });
  pl.forEach((p, i) => { if (p.bot) p.n = ['അപ്പു', 'കുഞ്ഞാപ്പ', 'ടിന്റു', 'മോനു', 'ബിജു', 'ഷിബു', 'ചിക്കു', 'ജോമോൻ', 'റിയാസ്', 'പാച്ചു'][i % 10]; });
  const meI = pl.findIndex(p => p.pid === m.me.pid), ME = pl[meI];
  const st = { s: [0, 0], t: 180, ph: 'go', phT: 3, over: false }, balls = [], splats = [], feed = [];
  let bid = 0;
  // ---- input: left stick moves, right stick aims and fires while held ----
  const inp = { x: 0, y: 0, ax: 0, ay: 0, fire: false };
  const keys = new Set(); let mouse = null;
  const kd = e => { if (e.repeat) return; keys.add(e.code); if (e.code === 'KeyR' && ME && ME.ammo < 10 && !ME.rl) ME.rl = 1.4; };
  const ku = e => keys.delete(e.code);
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  hud.innerHTML = `<div class="arTop"><span class="tA">${PBT[0].ml} <b id="pA">0</b></span><span id="pT">3:00</span><span class="tB"><b id="pB">0</b> ${PBT[1].ml}</span></div>
    <button id="pExit" class="arX">✕</button><div class="arEm">${EMOJI.map(e => `<button data-e="${e}">${e}</button>`).join('')}</div>
    <div id="pStick" class="arStick"><i></i></div><div id="pAim" class="arStick aim"><i></i><span>🎯</span></div>
    <div class="pbInfo"><span id="pHp">❤️❤️❤️</span><span id="pAm">🎨 10</span><button id="pRl">↻</button></div>
    <div id="pFeed" class="pbFeed"></div><div id="pOut" class="pbOut hidden"></div>
    <div class="arHint muted small">${ME ? `നിങ്ങൾ <b style="color:${PBT[ME.team].c}">${PBT[ME.team].ml}</b> ടീമിൽ. ഇടത്ത് വലിച്ച് നീങ്ങാം, വലത് വലിച്ച് ഉന്നം വെച്ച് പിടിച്ചാൽ വെടി. 3 പെയിന്റ് കൊണ്ടാൽ പുറത്ത്, 3 സെക്കന്റിൽ തിരിച്ചു വരാം.` : ''}</div>`;
  const mkStick = (el, onv, onUp) => { const knob = el.querySelector('i'); let sid = null, so = null;
    const down = e => { sid = e.pointerId; so = { x: e.clientX, y: e.clientY }; el.classList.add('on'); e.preventDefault(); el.setPointerCapture?.(e.pointerId); ac(); };
    const move = e => { if (e.pointerId !== sid) return; let dx = e.clientX - so.x, dy = e.clientY - so.y; const L = Math.hypot(dx, dy), R = 50; if (L > R) { dx *= R / L; dy *= R / L; } knob.style.transform = `translate(${dx}px,${dy}px)`; onv(dx / R, dy / R); };
    const up = e => { if (e.pointerId !== sid) return; sid = null; knob.style.transform = ''; el.classList.remove('on'); onUp(); };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); };
  mkStick($('pStick'), (x, y) => { const v = toWorld(x, y); inp.x = v.x; inp.y = v.y; }, () => { inp.x = inp.y = 0; });
  mkStick($('pAim'), (x, y) => { const L = Math.hypot(x, y); if (L > 0.25) { const v = toWorld(x / L, y / L); inp.ax = v.x; inp.ay = v.y; inp.fire = L > 0.45; } }, () => { inp.fire = false; });
  const cvDown = e => { if (e.pointerType === 'mouse') { mouse = { x: e.clientX, y: e.clientY }; inp.fire = true; } };
  const cvMove = e => { if (e.pointerType === 'mouse') mouse = { x: e.clientX, y: e.clientY }; };
  const cvUp = e => { if (e.pointerType === 'mouse') inp.fire = false; };
  cv.addEventListener('pointerdown', cvDown); cv.addEventListener('pointermove', cvMove); cv.addEventListener('pointerup', cvUp);
  $('pRl').onclick = () => { if (ME && ME.ammo < 10 && !ME.rl) ME.rl = 1.4; };
  hud.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const now = performance.now(); if (now - (b._t || 0) < 1500 || !ME) return; b._t = now; ME.em = { e: b.dataset.e, until: now + 2500 }; net.send('em', { i: meI, e: b.dataset.e }); S.pop(); });
  $('pExit').onclick = () => { if (st.over || confirm('കളി വിട്ട് പോകണോ?')) end(true); };
  // portrait phones: the yard turns so your base is at the bottom
  const view = { portrait: false, scale: 10, cx: 0, cy: 0, rot: 0 };
  function toWorld(sx, sy) { if (!view.portrait) return { x: sx, y: sy }; const s = ME && ME.team === 1 ? -1 : 1; return { x: -sy * s, y: sx * s }; }
  // ---- network ----
  const net = matchRoom(m, (k, d) => {
    if (k === 'mv') { const p = pl[d.i | 0]; if (p && !p.bot && p.pid === d.pid && p !== ME) { p.tx = +d.x; p.ty = +d.y; p.ax = +d.ax || p.ax; p.ay = +d.ay || 0; p.out = +d.o || 0; p.hp = d.hp | 0 || p.hp; } }
    else if (k === 'sh') { if (d.pid !== m.me.pid) fireBall(d.i | 0, +d.x, +d.y, +d.dx, +d.dy, true); }
    else if (k === 'kk') { const v = pl[d.v | 0], by = pl[d.b | 0]; if (v && by && d.pid !== m.me.pid) onHit(v, by, !!d.o, true); }
    else if (k === 'ws') { if (net.isHost() || !Array.isArray(d.bt)) return; st.s = [d.s?.[0] | 0, d.s?.[1] | 0]; st.t = +d.t || st.t; st.ph = d.ph || st.ph;
      for (const [i, x, y, ax, ay, o, hp] of d.bt) { const p = pl[i]; if (p && p.bot) { p.tx = x; p.ty = y; p.ax = ax; p.ay = ay; p.out = o; p.hp = hp; } } }
    else if (k === 'em') { const p = pl[d.i | 0]; if (p && p.pid === d.pid) p.em = { e: String(d.e).slice(0, 4), until: performance.now() + 2500 }; }
  });
  function fireBall(i, x, y, dx, dy, remote) {
    const p = pl[i]; if (!p) return; const L = Math.hypot(dx, dy) || 1; balls.push({ id: ++bid, i, team: p.team, x, y, vx: dx / L * 30, vy: dy / L * 30, life: 1.1 });
    if (!remote) S.tone(260, 0.05, 'square', 0.05, 140); else S.tone(220, 0.04, 'square', 0.025, 120);
  }
  function shoot(p, i) {
    if (p.out || p.rl || p.cd > 0 || st.ph !== 'play') return; if (p.ammo <= 0) { p.rl = 1.4; return; }
    p.ammo--; p.cd = 0.24; const spread = p.bot ? 0.18 : 0.05; const a = Math.atan2(p.ay, p.ax) + (Math.random() - 0.5) * spread;
    const dx = Math.cos(a), dy = Math.sin(a), x = p.x + dx * 0.8, y = p.y + dy * 0.8; fireBall(i, x, y, dx, dy, false);
    if (p === ME || (p.bot && net.isHost())) net.send('sh', { i, x: +x.toFixed(2), y: +y.toFixed(2), dx: +dx.toFixed(3), dy: +dy.toFixed(3) });
    if (p.ammo <= 0) p.rl = 1.4;
  }
  function splat(x, y, col, big) { splats.push({ x, y, c: col, r: (big ? 1.1 : 0.55) * (0.8 + Math.random() * 0.5), a: Math.random() * 6 }); if (splats.length > 160) splats.shift(); }
  // a paint hit: the one who was hit decides (their own phone, or the host for computer players) and tells everyone
  function onHit(v, by, out, remote) {
    if (!remote) { v.hp--; if (v.hp <= 0) { out = true; v.out = 3; v.hp = 3; } }
    if (out) { st.s[by.team]++; by.tags++; addFeed(`${by.n} 🎨 ${v.n}`, PBT[by.team].c); if (by === ME) { S.cheer(); banner(`<div class="big">${pick(PB_SAY)}</div><div>${esc(v.n)}</div>`, 1100); } if (v === ME) { banner(`<div class="big">ഔട്ട്! 🎨</div><div class="small">${esc(by.n)} അടിച്ചു. 3 സെക്കന്റിൽ തിരിച്ചു വരും</div>`, 2200); navigator.vibrate?.(120); } }
    else if (v === ME) { navigator.vibrate?.(40); S.tone(180, 0.08, 'sawtooth', 0.06, 90); }
    splat(v.x, v.y, PBT[by.team].paint, out);
    if (!remote) net.send('kk', { v: pl.indexOf(v), b: pl.indexOf(by), o: out ? 1 : 0 });
    if (st.s[0] >= WIN || st.s[1] >= WIN) finish();
  }
  function addFeed(t, c) { feed.unshift({ t, c, until: performance.now() + 4000 }); feed.length = Math.min(feed.length, 4); $('pFeed').innerHTML = feed.map(f => `<div style="border-left:4px solid ${f.c}">${esc(f.t)}</div>`).join(''); }
  // ---- computer players: find cover near the enemy, peek, and shoot when they can see someone ----
  function botThink(p, i, dt) {
    const foes = pl.filter(o => o.team !== p.team && !o.out); let tgt = null, td = 1e9;
    for (const o of foes) { const d = Math.hypot(o.x - p.x, o.y - p.y); if (d < td && pbClearLine(p.x, p.y, o.x, o.y)) { td = d; tgt = o; } }
    p.think -= dt;
    if (!p.goal || p.think <= 0 || Math.hypot(p.goal.x - p.x, p.goal.y - p.y) < 1) {
      p.think = rnd(1.5, 3.5); const front = (p.team ? -1 : 1) * rnd(-6, 14);
      for (let k = 0; k < 12; k++) { const gx = clamp(front + rnd(-8, 8), -HL + 2, HL - 2), gy = rnd(-HW + 2, HW - 2); if (!pbBlocked(gx, gy, 0.7)) { p.goal = { x: gx, y: gy }; break; } }
    }
    const sp = tgt && td < 12 ? 3.2 : 5; let dx = (p.goal?.x ?? p.x) - p.x, dy = (p.goal?.y ?? p.y) - p.y; const L = Math.hypot(dx, dy) || 1;
    p.vx += (dx / L * sp - p.vx) * Math.min(1, dt * 4); p.vy += (dy / L * sp - p.vy) * Math.min(1, dt * 4);
    if (tgt && td < 26) { const lead = td / 30; p.ax = tgt.x + (tgt.vx || 0) * lead - p.x; p.ay = tgt.y + (tgt.vy || 0) * lead - p.y; const n = Math.hypot(p.ax, p.ay) || 1; p.ax /= n; p.ay /= n; if (Math.random() < dt * 3.2) shoot(p, i); }
    else { p.ax += (dx / L - p.ax) * 0.1; p.ay += (dy / L - p.ay) * 0.1; }
  }
  function moveP(p, dt) { const nx = p.x + p.vx * dt, ny = p.y + p.vy * dt; if (!pbBlocked(nx, p.y, 0.55)) p.x = nx; else p.vx = 0; if (!pbBlocked(p.x, ny, 0.55)) p.y = ny; else p.vy = 0; }
  // ---- the match ----
  let last = performance.now(), raf = 0, alive = true, ntT = 0;
  function step(dt) {
    const host = net.isHost();
    if (st.ph === 'go') { st.phT -= dt; if (st.phT <= 0) { st.ph = 'play'; S.whistle(true); banner('<div class="big">തുടങ്ങാം! 🎨</div>', 1200); } }
    else if (st.ph === 'play' && host) { st.t -= dt; if (st.t <= 0) { st.t = 0; finish(); } }
    else if (st.ph === 'play') st.t = Math.max(0, st.t - dt);
    for (let i = 0; i < pl.length; i++) {
      const p = pl[i]; p.cd = Math.max(0, p.cd - dt);
      if (p.rl) { p.rl = Math.max(0, p.rl - dt); if (!p.rl) { p.ammo = 10; if (p === ME) S.clack(); } }
      if (p.out) { if (p === ME || (p.bot && host)) { p.out = Math.max(0, p.out - dt); if (!p.out) { const b = base(p.team); p.x = b.x; p.y = b.y + rnd(-6, 6); p.ammo = 10; p.rl = 0; } } continue; }
      if (p === ME) {
        let ix = inp.x, iy = inp.y; if (keys.size) { ix = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0); iy = (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0); }
        const L = Math.hypot(ix, iy); if (L > 1) { ix /= L; iy /= L; } if (st.ph !== 'play') ix = iy = 0;
        p.vx += (ix * 6 - p.vx) * Math.min(1, dt * 9); p.vy += (iy * 6 - p.vy) * Math.min(1, dt * 9); moveP(p, dt);
        if (mouse) { const w = screenToWorld(mouse.x, mouse.y); const ax = w.x - p.x, ay = w.y - p.y, n = Math.hypot(ax, ay) || 1; p.ax = ax / n; p.ay = ay / n; }
        else if (inp.ax || inp.ay) { p.ax = inp.ax; p.ay = inp.ay; }
        else if (L > 0.3) { p.ax += (ix - p.ax) * 0.15; p.ay += (iy - p.ay) * 0.15; const n = Math.hypot(p.ax, p.ay) || 1; p.ax /= n; p.ay /= n; }
        if (inp.fire || keys.has('Space')) shoot(p, i);
      } else if (p.bot) { if (host) { if (st.ph === 'play') botThink(p, i, dt); else p.vx = p.vy = 0; moveP(p, dt); } else if (p.tx !== undefined) { p.x += (p.tx - p.x) * Math.min(1, dt * 10); p.y += (p.ty - p.y) * Math.min(1, dt * 10); } }
      else if (p.tx !== undefined) { p.vx = (p.tx - p.x) * 8; p.vy = (p.ty - p.y) * 8; p.x += (p.tx - p.x) * Math.min(1, dt * 10); p.y += (p.ty - p.y) * Math.min(1, dt * 10); }
    }
    // paint balls: fly, burst on cover or on a player
    for (let k = balls.length - 1; k >= 0; k--) {
      const b = balls[k]; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; let gone = b.life <= 0;
      if (!gone && pbBlocked(b.x, b.y)) { gone = true; splat(b.x, b.y, PBT[b.team].paint); S.noise(0.04, 0.03, 800, 2400); }
      if (!gone) for (const p of pl) { if (p.team === b.team || p.out || Math.hypot(p.x - b.x, p.y - b.y) > 0.6) continue; gone = true;
        if (p === ME || (p.bot && host)) onHit(p, pl[b.i], false, false); else splat(b.x, b.y, PBT[b.team].paint); break; }
      if (gone) balls.splice(k, 1);
    }
  }
  function netTick() {
    if (ME) net.send('mv', { i: meI, x: +ME.x.toFixed(2), y: +ME.y.toFixed(2), ax: +ME.ax.toFixed(2), ay: +ME.ay.toFixed(2), o: +ME.out.toFixed(1), hp: ME.hp });
    if (net.isHost()) net.send('ws', { s: st.s, t: +st.t.toFixed(1), ph: st.ph, bt: pl.map((p, i) => p.bot ? [i, +p.x.toFixed(2), +p.y.toFixed(2), +p.ax.toFixed(2), +p.ay.toFixed(2), +p.out.toFixed(1), p.hp] : null).filter(Boolean) });
  }
  function screenToWorld(sx, sy) {
    const w = innerWidth, h = innerHeight; let x = (sx - w / 2) * devicePixelRatio / view.scale, y = (sy - h / 2) * devicePixelRatio / view.scale;
    if (view.portrait) { const r = -view.rot; const c = Math.cos(r), s = Math.sin(r); const X = x * c - y * s, Y = x * s + y * c; x = X; y = Y; }
    return { x: x + view.cx, y: y + view.cy };
  }
  function draw() {
    const w = cv.width = innerWidth * devicePixelRatio, h = cv.height = innerHeight * devicePixelRatio; view.portrait = h > w * 1.1;
    view.scale = w / (view.portrait ? 24 : 36); view.rot = view.portrait ? (ME && ME.team === 1 ? Math.PI / 2 : -Math.PI / 2) : 0;
    const f = ME && !ME.out ? ME : { x: 0, y: 0 }; view.cx += (clamp(f.x + (ME ? ME.ax * 4 : 0), -HL + 6, HL - 6) - view.cx) * 0.1; view.cy += (clamp(f.y + (ME ? ME.ay * 3 : 0), -HW + 4, HW - 4) - view.cy) * 0.1;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#1d2b14'; g.fillRect(0, 0, w, h);
    g.translate(w / 2, h / 2); if (view.rot) g.rotate(view.rot); g.scale(view.scale, view.scale); g.translate(-view.cx, -view.cy);
    // the yard: red laterite earth and patches of grass inside a coconut-leaf fence
    g.fillStyle = '#8a4b2a'; g.fillRect(-HL - 3, -HW - 3, PB.L + 6, PB.W + 6); g.fillStyle = '#a65d34'; g.fillRect(-HL, -HW, PB.L, PB.W);
    for (let i = 0; i < 22; i++) { const x = ((i * 37) % 52) - 26, y = ((i * 23) % 30) - 15; g.fillStyle = 'rgba(80,130,50,.45)'; g.beginPath(); g.ellipse(x, y, 2.2 + (i % 3), 1.3 + (i % 2), i, 0, 7); g.fill(); }
    g.strokeStyle = '#5d7a2a'; g.lineWidth = 0.6; g.setLineDash([0.6, 0.4]); g.strokeRect(-HL - 0.3, -HW - 0.3, PB.L + 0.6, PB.W + 0.6); g.setLineDash([]);
    for (const t of [0, 1]) { const b = base(t); g.fillStyle = PBT[t].c + '40'; g.fillRect(b.x - 2.3, -8, 4.6, 16); g.strokeStyle = PBT[t].c; g.lineWidth = 0.15; g.strokeRect(b.x - 2.3, -8, 4.6, 16); }
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 0.12; g.beginPath(); g.moveTo(0, -HW); g.lineTo(0, HW); g.stroke();
    for (const s of splats) { g.fillStyle = s.c; g.globalAlpha = 0.85; g.beginPath(); for (let k = 0; k < 9; k++) { const a = s.a + k * 0.7, r = s.r * (k % 2 ? 0.55 : 1); g.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r); } g.closePath(); g.fill(); g.globalAlpha = 1; }
    for (const o of PB_COVER) {
      g.fillStyle = 'rgba(0,0,0,.3)';
      if (o.t === 'box') { g.fillRect(o.x - o.w / 2 + 0.3, o.y - o.h / 2 + 0.35, o.w, o.h); g.fillStyle = '#b07a3c'; g.fillRect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h); g.strokeStyle = '#6e4a20'; g.lineWidth = 0.12; g.strokeRect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h); g.beginPath(); g.moveTo(o.x - o.w / 2, o.y - o.h / 2); g.lineTo(o.x + o.w / 2, o.y + o.h / 2); g.stroke(); }
      else if (o.t === 'tyre') { g.beginPath(); g.arc(o.x + 0.3, o.y + 0.35, o.r, 0, 7); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(o.x, o.y, o.r, 0, 7); g.fill(); g.fillStyle = '#3a3a3a'; g.beginPath(); g.arc(o.x, o.y, o.r * 0.55, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(o.x, o.y, o.r * 0.3, 0, 7); g.fill(); }
      else if (o.t === 'tree') { g.beginPath(); g.arc(o.x + 1.2, o.y + 1.2, 3, 0, 7); g.fill(); g.fillStyle = '#6b4a2b'; g.beginPath(); g.arc(o.x, o.y, o.r, 0, 7); g.fill(); g.fillStyle = 'rgba(46,125,50,.85)'; for (let k = 0; k < 7; k++) { const a = k * 0.9; g.beginPath(); g.ellipse(o.x + Math.cos(a) * 1.6, o.y + Math.sin(a) * 1.6, 1.8, 0.45, a, 0, 7); g.fill(); } }
      else if (o.t === 'auto') { g.fillRect(o.x - o.w / 2 + 0.3, o.y - o.h / 2 + 0.3, o.w, o.h); g.fillStyle = '#2b2b2b'; g.fillRect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h); g.fillStyle = '#f6c90e'; g.fillRect(o.x - o.w / 2 + 0.15, o.y - o.h / 2 + 0.15, o.w - 0.3, o.h * 0.4); g.fillStyle = '#1d6b3a'; g.fillRect(o.x - o.w / 2 + 0.15, o.y + 0.05, o.w - 0.3, o.h / 2 - 0.2); }
    }
    const now = performance.now();
    for (const b of balls) { g.fillStyle = PBT[b.team].paint; g.beginPath(); g.arc(b.x, b.y, 0.18, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 0.05; g.stroke(); }
    for (const p of pl) {
      if (p.out) { g.globalAlpha = 0.35; }
      const T = PBT[p.team];
      g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(p.x + 0.15, p.y + 0.2, 0.62, 0.48, 0, 0, 7); g.fill();
      if (p === ME) { g.strokeStyle = '#fff'; g.lineWidth = 0.14; g.beginPath(); g.arc(p.x, p.y, 0.95, 0, 7); g.stroke(); }
      // the marker in their hands
      g.strokeStyle = '#222'; g.lineWidth = 0.22; g.beginPath(); g.moveTo(p.x + p.ax * 0.3, p.y + p.ay * 0.3); g.lineTo(p.x + p.ax * 1.05, p.y + p.ay * 1.05); g.stroke();
      g.fillStyle = T.c; g.beginPath(); g.arc(p.x, p.y, 0.55, 0, 7); g.fill(); g.strokeStyle = T.c2; g.lineWidth = 0.1; g.stroke();
      g.fillStyle = '#2b2b2b'; g.beginPath(); g.arc(p.x + p.ax * 0.1, p.y + p.ay * 0.1, 0.28, 0, 7); g.fill(); // mask seen from above
      for (let k = 0; k < 3 - p.hp; k++) { g.fillStyle = PBT[1 - p.team].paint; g.beginPath(); g.arc(p.x + (k - 1) * 0.3, p.y - 0.2 + k * 0.15, 0.18, 0, 7); g.fill(); }
      g.save(); g.translate(p.x, p.y); if (view.rot) g.rotate(-view.rot); g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '600 0.6px "Anek Malayalam", sans-serif'; g.fillStyle = 'rgba(0,0,0,.55)'; const tw = g.measureText(p.n).width + 0.4; g.fillRect(-tw / 2, -1.7, tw, 0.72); g.fillStyle = p.bot ? '#ddd' : '#fff'; g.fillText(p.n, 0, -1.33);
      if (p.out) { g.font = '700 0.8px sans-serif'; g.fillStyle = '#fff'; g.fillText(Math.ceil(p.out), 0, 0.05); }
      if (p.em && p.em.until > now) { g.font = '1.3px sans-serif'; g.fillText(p.em.e, 0, -2.6); }
      g.restore(); g.globalAlpha = 1;
    }
    // aim line for me
    if (ME && !ME.out) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 0.06; g.setLineDash([0.4, 0.4]); g.beginPath(); g.moveTo(ME.x + ME.ax, ME.y + ME.ay); g.lineTo(ME.x + ME.ax * 9, ME.y + ME.ay * 9); g.stroke(); g.setLineDash([]); }
    $('pA').textContent = st.s[0]; $('pB').textContent = st.s[1]; const s = Math.ceil(st.t); $('pT').textContent = st.ph === 'go' ? Math.ceil(st.phT) + '…' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    if (ME) { $('pHp').textContent = '❤️'.repeat(ME.hp) + '🤍'.repeat(3 - ME.hp); $('pAm').textContent = ME.rl ? '↻ …' : '🎨 ' + ME.ammo; const o = $('pOut'); if (ME.out) { o.classList.remove('hidden'); o.textContent = `🎨 ഔട്ട് • ${Math.ceil(ME.out)}`; } else o.classList.add('hidden'); }
    for (const f of feed) if (f.until < now) { feed.splice(feed.indexOf(f), 1); $('pFeed').innerHTML = feed.map(x => `<div style="border-left:4px solid ${x.c}">${esc(x.t)}</div>`).join(''); break; }
  }
  function loop(t) { if (!alive) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; step(dt); ntT += dt; if (ntT > 0.075) { ntT = 0; netTick(); } draw(); raf = requestAnimationFrame(loop); }
  raf = requestAnimationFrame(loop); S.whistle();
  banner(`<div class="big">🎨 പെയിന്റ്ബോൾ</div><div>${PBT[0].ml} vs ${PBT[1].ml} • ${N} vs ${N}</div><div class="small">${WIN} ഔട്ട് ആദ്യം നേടുന്നവർ ജയിക്കും</div>`, 2400);
  function finish() {
    if (st.over) return; st.over = true; st.ph = 'end';
    const my = ME ? st.s[ME.team] : 0, op = ME ? st.s[1 - ME.team] : 0; const res = my > op ? 'win' : my === op ? 'draw' : 'loss';
    const humans = m.ps.length; const coins = Math.round(({ win: 140, draw: 60, loss: 30 }[res] + Math.min(10, ME?.tags || 0) * 10) * (humans > 1 ? 1 : 0.4));
    const best = pl.slice().sort((a, b) => b.tags - a.tags)[0];
    $('arLobby').classList.remove('hidden'); $('arLobby').innerHTML = `<div class="arCard"><h2>${res === 'win' ? 'ജയിച്ചു! 🏆' : res === 'draw' ? 'സമനില 🤝' : 'തോറ്റു, അടുത്ത തവണ 💪'}</h2><div class="arScore"><span style="color:${PBT[0].c}">${st.s[0]}</span> : <span style="color:${PBT[1].c}">${st.s[1]}</span></div>
      <div class="muted">നിങ്ങൾ ഔട്ടാക്കിയത്: ${ME?.tags || 0} • മികച്ച കളിക്കാരൻ: ${esc(best?.n || '')} (${best?.tags || 0})</div><div class="arCoins">+${coins} കോയിൻ</div>
      <button class="primary" id="arAgain">ഒന്നുകൂടി കളിക്കാം</button><button id="arHome">പുറത്തേക്ക്</button></div>`;
    if (res === 'win') S.cheer(); m.onEnd?.({ coins, game: 'paintball', res });
    $('arAgain').onclick = () => { end(false); openLobby(m); }; $('arHome').onclick = () => end(true);
  }
  function end(back) { alive = false; cancelAnimationFrame(raf); net.leave(); removeEventListener('keydown', kd); removeEventListener('keyup', ku); cv.removeEventListener('pointerdown', cvDown); cv.removeEventListener('pointermove', cvMove); cv.removeEventListener('pointerup', cvUp); $('arHud').innerHTML = ''; $('arLobby').classList.add('hidden'); if (back) { showOverlay(false); m.onClose?.(); } }
  paintball.debug = { pl, st, ME, step, balls, shoot, onHit, finish }; // for tests
}
export const _pbDebug = () => paintball.debug; // tests

// ======================================================================
// SEVENS NIGHT: floodlights, packed galleries, chenda, fireworks and a commentator
// ======================================================================
function makeAtmo(m, getTM) {
  const crowd = []; let exc = 0, fw = [], lastAtk = 0, late = false, tAll = 0;
  const comm = (txt) => { const el = $('arComm'); if (!el) return; el.textContent = txt; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); };
  // chenda: a melam that keeps going, faster and louder after a goal
  const PAT = 'X.x.X.xxX.x.Xx.x'; let bi = 0;
  const drum = setInterval(() => { const c = PAT[bi++ % PAT.length]; const hot = exc > 0.3; if (c === 'X') { S.tone(95, 0.12, 'sine', hot ? 0.16 : 0.09, 60); S.noise(0.05, hot ? 0.06 : 0.035, 1800, 4200); } else if (c === 'x') S.noise(0.04, hot ? 0.05 : 0.025, 2500, 6000); }, 190);
  const murmur = setInterval(() => S.noise(2.4, 0.02 + exc * 0.05, 300, 1400), 2000);
  setTimeout(() => comm(tr('ഫ്ലഡ്‌ലൈറ്റിന് കീഴിൽ മണ്ണാർക്കാട് സെവൻസ്! ഗാലറി നിറഞ്ഞു, ചെണ്ട മുഴങ്ങുന്നു…')), 400);
  return {
    stop() { clearInterval(drum); clearInterval(murmur); },
    event(type, extra) {
      const TM = getTM();
      if (type === 'goal') { const [t, who] = String(extra).split('|'); exc = 1; comm(tr('ഗോൾ!!! ') + who + ' • ' + (TM[+t]?.ml || '') + tr('. ഗാലറിയിൽ വെടിക്കെട്ട്!'));
        for (let k = 0; k < 4; k++) setTimeout(() => { const x = 0.15 + Math.random() * 0.7, y = 0.12 + Math.random() * 0.3, col = pick(['#ffd23f', '#ff5964', '#35a7ff', '#6bf178', '#ffffff', '#ff9f1c']); for (let i = 0; i < 46; i++) { const a = Math.random() * Math.PI * 2, sp = 0.12 + Math.random() * 0.25; fw.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0, c: col }); } S.tone(180, 0.25, 'sawtooth', 0.05, 60); S.noise(0.4, 0.08, 400, 3000); }, k * 380); }
      else if (type === 'save') { exc = Math.max(exc, 0.5); comm(pick([tr('എന്തൊരു സേവ്! ഗോളി പറന്നു!'), tr('കീപ്പർ രക്ഷിച്ചു! ഗാലറി എഴുന്നേറ്റു!')])); }
      else if (type === 'miss') { exc = Math.max(exc, 0.4); comm(pick([tr('അയ്യോ! പോസ്റ്റിന് തൊട്ടുപുറത്ത്!'), tr('ഷോട്ട് ബാറിന് മുകളിലൂടെ! ഗാലറിയിൽ നെടുവീർപ്പ്.')])); }
    },
    tick(dt, st, ball, HL) {
      tAll += dt; exc = Math.max(0, exc - dt * 0.18); const TM = getTM();
      if (st.ph === 'play' && Math.abs(ball.x) > HL - 14 && tAll - lastAtk > 7) { lastAtk = tAll; const t = ball.x > 0 ? 0 : 1; exc = Math.max(exc, 0.35); comm(pick([`${TM[t].ml} ${tr('മുന്നേറുന്നു… ബോക്സിനടുത്ത്!')}`, `${tr('അപകടം!')} ${TM[t].ml} ${tr('ഗോൾമുഖത്ത്!')}`, `${TM[t].ml}${tr('യുടെ മിന്നൽ നീക്കം!')}`])); }
      if (!late && st.ph === 'play' && st.t < 30) { late = true; comm(tr('അവസാന 30 സെക്കൻഡ്! ഗാലറി മുഴുവൻ എഴുന്നേറ്റ് നിൽക്കുന്നു!')); }
    },
    stands(g, HL, HW, P) { // bamboo galleries on all four sides, packed with fans
      if (!crowd.length) { for (const side of [-1, 1]) for (let r = 0; r < 5; r++) for (let x = -HL - 6; x < HL + 6; x += 0.9) crowd.push({ x: x + Math.random() * 0.3, y: side * (HW + 4.5 + r * 1.1), r, c: pick(['#f4d35e', '#ee964b', '#f95738', '#ffffff', '#4cc9f0', '#90be6d', '#b5179e', '#e9edc9']), ph: Math.random() * 6.28 });
        for (const side of [-1, 1]) for (let r = 0; r < 3; r++) for (let y = -HW - 3; y < HW + 3; y += 0.9) crowd.push({ x: side * (HL + 5 + r * 1.1), y: y + Math.random() * 0.3, r, c: pick(['#f4d35e', '#f95738', '#ffffff', '#4cc9f0', '#90be6d']), ph: Math.random() * 6.28 }); }
      g.fillStyle = '#3a2a18'; g.fillRect(-HL - 9, -HW - 10.5, P.L + 18, 6.5); g.fillRect(-HL - 9, HW + 4, P.L + 18, 6.5); g.fillRect(-HL - 8.5, -HW - 4, 4.4, P.W + 8); g.fillRect(HL + 4.1, -HW - 4, 4.4, P.W + 8);
      g.strokeStyle = 'rgba(200,160,90,0.35)'; g.lineWidth = 0.08; for (let r = 0; r < 6; r++) for (const side of [-1, 1]) { const y = side * (HW + 4 + r * 1.1); g.beginPath(); g.moveTo(-HL - 9, y); g.lineTo(HL + 9, y); g.stroke(); }
      g.fillStyle = '#2e7d32'; g.fillRect(-HL - 4, -HW - 4, P.L + 8, P.W + 8);
      const t = performance.now() / 1000; for (const c of crowd) { const j = Math.max(0, Math.sin(t * (4 + exc * 6) + c.ph)) * (0.08 + exc * 0.35); g.fillStyle = c.c; g.beginPath(); g.arc(c.x, c.y - j, 0.32, 0, 7); g.fill(); g.fillStyle = '#3b2314'; g.beginPath(); g.arc(c.x, c.y - j - 0.12, 0.17, 0, 7); g.fill(); }
      // flags waving in the galleries
      for (let i = 0; i < 10; i++) { const x = -HL + (i + 0.5) * P.L / 10, side = i % 2 ? -1 : 1, y = side * (HW + 6.5); const wv = Math.sin(t * 3 + i) * 0.4; g.strokeStyle = '#ddd'; g.lineWidth = 0.08; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - side * 2.2); g.stroke(); const TM = getTM(); g.fillStyle = TM[i % 2].c; g.beginPath(); g.moveTo(x, y - side * 2.2); g.lineTo(x + 1.3 + wv * 0.3, y - side * (2.0 + wv * 0.1)); g.lineTo(x, y - side * 1.5); g.fill(); }
    },
    lights(g, HL, HW) { // four floodlight towers pouring light on the pitch
      g.save(); g.globalCompositeOperation = 'lighter';
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const x = sx * (HL + 6), y = sy * (HW + 9); const gr = g.createRadialGradient(x, y, 0, x, y, HL * 1.2); gr.addColorStop(0, 'rgba(255,250,220,0.22)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, HL * 1.2, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,240,0.95)'; g.fillRect(x - 1.2, y - 0.5, 2.4, 1); }
      g.restore();
    },
    screen(g, w, h) { // fireworks over the ground after a goal
      if (!fw.length) return; g.save(); g.globalCompositeOperation = 'lighter';
      for (const p of fw) { p.t += 0.016; p.x += p.vx * 0.016; p.y += p.vy * 0.016; p.vy += 0.25 * 0.016; const a = Math.max(0, 1 - p.t / 1.6); g.fillStyle = p.c; g.globalAlpha = a; g.beginPath(); g.arc(p.x * w, p.y * h, Math.max(1.5, w * 0.004), 0, 7); g.fill(); }
      g.restore(); fw = fw.filter(p => p.t < 1.6);
    },
  };
}

// ======================================================================
// PENALTY SHOOTOUT (a knockout draw): you take your team's kicks and keep goal for the others' kicks
// ======================================================================
function shootout(m, TM, myTeam, onDone) {
  const cv = $('arCv'), g = cv.getContext('2d'), hud = $('arHud'); const k = [[], []]; let turn = 0, phase = 'aim', anim = null, alive = true, raf = 0, msg = '';
  hud.innerHTML = `<div class="arTop"><span class="tA">${esc(TM[0].ml)} <b id="pA">0</b></span><span>${tr('പെനാൽറ്റി')}</span><span class="tB"><b id="pB">0</b> ${esc(TM[1].ml)}</span></div><div id="pDots" class="penDots"></div><div id="pMsg" class="penMsg"></div><div id="pBtns" class="penBtns"></div>`;
  const goals = t => k[t].filter(Boolean).length;
  const decided = () => { const a = goals(0), b = goals(1), na = k[0].length, nb = k[1].length; if (na <= 5 && nb <= 5) { if (a + (5 - na) < b || b + (5 - nb) < a) return true; return na === 5 && nb === 5 && a !== b; } return na === nb && a !== b; };
  const shooter = () => (k[0].length <= k[1].length ? 0 : 1);
  const COL = [-1, 0, 1];
  function ui() {
    $('pA').textContent = goals(0); $('pB').textContent = goals(1);
    $('pDots').innerHTML = [0, 1].map(t => `<div><b style="color:${TM[t].c}">${esc(TM[t].ml)}</b> ${Array.from({ length: Math.max(5, k[t].length) }, (_, i) => k[t][i] === undefined ? '⚪' : k[t][i] ? '🟢' : '🔴').join('')}</div>`).join('');
    const sh = shooter(); const mine = sh === myTeam; $('pMsg').textContent = msg || (mine ? tr('നിങ്ങളുടെ കിക്ക്: എവിടേക്ക് അടിക്കണം?') : tr('നിങ്ങളാണ് ഗോളി: ഏത് വശത്തേക്ക് ചാടണം?'));
    $('pBtns').innerHTML = phase !== 'aim' ? '' : (mine ? [['⬉', 0, 1], ['⬆', 1, 1], ['⬈', 2, 1], ['⬋', 0, 0], ['⬇', 1, 0], ['⬊', 2, 0]] : [['⬅', 0, 0], ['⏺', 1, 0], ['➡', 2, 0]]).map(([l, c, hi]) => `<button data-c="${c}" data-h="${hi}">${l}</button>`).join('');
    $('pBtns').querySelectorAll('button').forEach(b => b.onclick = () => take(+b.dataset.c, +b.dataset.h));
  }
  function take(c, hi) {
    if (phase !== 'aim') return; ac(); const sh = shooter(); const mine = sh === myTeam; let ballC, ballH, kc, scored;
    if (mine) { ballC = c; ballH = hi; kc = Math.random() < 0.3 ? 1 : pick([0, 2]); const miss = Math.random() < (hi ? 0.14 : 0.05); scored = !miss && !(kc === ballC && (ballH === 0 || Math.random() < 0.55)); msg = miss ? tr('പുറത്തേക്ക്! അയ്യോ…') : scored ? tr('ഗോൾ! വലയിൽ!') : tr('ഗോളി തടുത്തു!'); }
    else { kc = c; ballC = Math.random() < 0.22 ? 1 : pick([0, 2]); ballH = Math.random() < 0.4 ? 1 : 0; const miss = Math.random() < 0.1; scored = !miss && !(kc === ballC && Math.random() < 0.85); msg = miss ? tr('പുറത്തേക്ക്! രക്ഷപ്പെട്ടു!') : scored ? tr('ഗോൾ… അവർ അടിച്ചു') : tr('നിങ്ങൾ തടുത്തു! കിടിലൻ സേവ്!'); }
    phase = 'anim'; anim = { t: 0, ballC, ballH, kc, scored, sh }; S.kick(1); ui();
  }
  function after() {
    const a = anim; k[a.sh].push(a.scored); if (a.scored) S.cheer(); else S.ooh(); anim = null;
    if (decided()) { phase = 'done'; const win = goals(0) > goals(1) ? 0 : 1; msg = `${TM[win].ml} ${tr('ജയിച്ചു!')} (${goals(0)}–${goals(1)})`; ui(); S.whistle(true); setTimeout(() => { alive = false; cancelAnimationFrame(raf); hud.innerHTML = ''; onDone({ win, pa: goals(0), pb: goals(1) }); }, 2200); return; }
    setTimeout(() => { msg = ''; phase = 'aim'; ui(); }, 1100); ui();
  }
  function draw() {
    const w = cv.width = innerWidth * devicePixelRatio, h = cv.height = innerHeight * devicePixelRatio; g.setTransform(1, 0, 0, 1, 0, 0);
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#05080f'); sky.addColorStop(0.55, '#10202a'); sky.addColorStop(0.56, '#2f7d32'); sky.addColorStop(1, '#1d5a22'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) { const hs = k2 => { const v = Math.sin(i * 12.9898 + k2 * 78.233) * 43758.5453; return v - Math.floor(v); }; const x = hs(1) * w, y = h * (0.2 + hs(2) * 0.2); g.fillStyle = ['#f4d35e', '#f95738', '#fff', '#4cc9f0'][i % 4]; g.globalAlpha = 0.6; g.beginPath(); g.arc(x, y + Math.sin(performance.now() / 300 + i) * 2, w * 0.007, 0, 7); g.fill(); } g.globalAlpha = 1;
    for (const x of [0.08, 0.92]) { const gr = g.createRadialGradient(w * x, h * 0.12, 0, w * x, h * 0.12, w * 0.5); gr.addColorStop(0, 'rgba(255,250,220,0.5)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    const gw = Math.min(w * 0.8, h * 0.75), gx = (w - gw) / 2, gh = gw * 0.33, gy = h * 0.56 - gh;
    g.fillStyle = 'rgba(8,14,20,0.85)'; g.fillRect(gx, gy, gw, gh);
    g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 1; for (let i = 0; i <= 20; i++) { g.beginPath(); g.moveTo(gx + gw * i / 20, gy); g.lineTo(gx + gw * i / 20, gy + gh); g.stroke(); } for (let i = 0; i <= 7; i++) { g.beginPath(); g.moveTo(gx, gy + gh * i / 7); g.lineTo(gx + gw, gy + gh * i / 7); g.stroke(); }
    g.strokeStyle = '#fff'; g.lineWidth = gw * 0.02; g.beginPath(); g.moveTo(gx, gy + gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.lineTo(gx + gw, gy + gh); g.stroke();
    const sh = anim ? anim.sh : shooter(); const keeperTeam = 1 - sh; const kt = anim ? Math.min(1, anim.t / 0.45) : 0;
    const kx = gx + gw / 2 + (anim ? (anim.kc - 1) * gw * 0.3 * kt : Math.sin(performance.now() / 400) * gw * 0.03), ky = gy + gh * 0.55 - (anim && anim.kc !== 1 ? gh * 0.15 * kt : 0), kr = anim && anim.kc !== 1 ? (anim.kc - 1) * 1.1 * kt : 0;
    g.save(); g.translate(kx, ky); g.rotate(kr); g.fillStyle = TM[keeperTeam].c2 || '#333'; g.fillRect(-gw * 0.035, -gh * 0.25, gw * 0.07, gh * 0.5); g.fillStyle = '#ffb703'; g.fillRect(-gw * 0.07, -gh * 0.22, gw * 0.14, gh * 0.06); g.fillStyle = '#6b4226'; g.beginPath(); g.arc(0, -gh * 0.33, gw * 0.03, 0, 7); g.fill(); g.restore();
    let bx = w / 2, by = h * 0.86, br = gw * 0.035;
    if (anim) { const t = Math.min(1, anim.t / 0.5); const tx = gx + gw / 2 + (anim.ballC - 1) * gw * 0.36, ty = gy + gh * (anim.ballH ? 0.22 : 0.78); bx = bx + (tx - bx) * t; by = by + (ty - by) * t - Math.sin(t * Math.PI) * gh * 0.2; br *= 1 - t * 0.45; }
    g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(bx, h * 0.87, br, br * 0.35, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(bx, by, br, 0, 7); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(bx + br * 0.3, by - br * 0.2, br * 0.3, 0, 7); g.fill();
  }
  let last = performance.now();
  function loop(t) { if (!alive) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; if (anim) { anim.t += dt; if (anim.t > 0.9 && !anim.done) { anim.done = true; after(); } } draw(); raf = requestAnimationFrame(loop); }
  banner(`<div class="big">${tr('പെനാൽറ്റി!')}</div><div>${tr('സമനില. ഇനി ഷൂട്ടൗട്ട്')}</div>`, 2000); S.whistle(true); ui(); raf = requestAnimationFrame(loop);
  shootout.debug = { take, draw, state: () => ({ k, phase, msg }) };
}
// a card on the arena screen (used by the sevens cup between matches)
export function arenaCard(html) { showOverlay(true); const L = $('arLobby'); L._h = ''; L.classList.remove('hidden'); L.innerHTML = html; return L; }
export function arenaClose() { const L = $('arLobby'); if (L) L.classList.add('hidden'); showOverlay(false); }
export function playMatch(m) { showOverlay(true); $('arLobby').classList.add('hidden'); football(m); }
export { shootout };

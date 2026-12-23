// കൂവൽ കോഴി (Kooval Kozhi): a voice game. Your voice moves a nadan hen across a Kerala paddy field:
// talk softly and she walks, raise your voice a little and she jumps (louder = higher), keep shouting and she flaps to glide.
// Paddy bunds, coconut-log bridges over the thodu, a vallam that drifts, crabs, screwpine thorns,
// crows that swoop and coconuts that drop. Three levels and your best time for each. Opened only from its own
// button on the side of the game screen (kept on its own on purpose, so it can grow by itself).
// No mic, or the mic said no? Hold to walk and tap ചാടൂ to jump.
import { tr } from './i18n.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export const LEVELS = [
  { id: 1, ml: 'പാടവരമ്പ്', en: 'Paddy bunds', coins: 60 },
  { id: 2, ml: 'തോട് കടക്കാം', en: 'Cross the canal', coins: 90 },
  { id: 3, ml: 'കാക്കക്കൂട്ടം', en: 'Crow trouble', coins: 140 },
];
const WATER = 82, GRAV = 150; // world: 100 units tall, water line at 82

// ---------- the course for each level (same every time, so times compare fairly) ----------
function buildLevel(n) {
  const R = rng(1000 + n * 77); const plats = [], haz = [], grains = [], palms = [];
  let x = -20; const add = (w, y, kind = 'bund', extra = {}) => { const p = { x, w, y, kind, ...extra }; plats.push(p); x += w; return p; };
  const gap = (a, b) => { x += a + R() * (b - a); };
  add(46, 66); // start bund
  const segs = n === 1 ? 11 : n === 2 ? 14 : 16;
  for (let i = 0; i < segs; i++) {
    const hard = i / segs; gap(5 + n + hard * 3, 9 + n * 1.5 + hard * 3);
    const y = clamp(66 + (R() - 0.5) * (6 + n * 3), 58, 72);
    const r = R();
    if (n >= 2 && r < 0.22) { // coconut log bridge between two posts
      add(16 + R() * 8, y, 'log');
    } else if (n >= 2 && r < 0.36) { // a vallam drifting across a wide stretch of canal
      const w = 14; const x0 = x, span = 8 + R() * 6; plats.push({ x: x0, x0, span, w, y: 73, kind: 'boat', ph: R() * 6.28, sp: 0.45 + n * 0.1 }); x += w + span;
    } else {
      const w = Math.max(9, (n === 1 ? 22 : 18) - hard * 8 + R() * 10); const p = add(w, y);
      if (n >= 1 && i > 1 && R() < 0.3 + n * 0.1 && w > 21) haz.push({ kind: 'thorn', x: p.x + w * (0.46 + R() * 0.1), y: p.y, w: 3.2 });
      else if (n >= 2 && i > 1 && R() < 0.35 && w > 15) haz.push({ kind: 'crab', p, x: p.x + w * 0.6, y: p.y, dir: R() < 0.5 ? -1 : 1, sp: 3 + n });
      if (R() < 0.6) palms.push({ x: p.x + w * R(), y: p.y, h: 26 + R() * 10 });
    }
    if (R() < 0.75) grains.push({ x: x - 4 - R() * 6, y: 50 + R() * 8, got: false });
    if (n >= 2 && i > 2 && R() < (n === 3 ? 0.45 : 0.18)) haz.push({ kind: 'crow', trig: x - 40, y: 34 + R() * 10, on: false, done: false });
    if (n === 3 && i > 1 && R() < 0.3) haz.push({ kind: 'coconut', trig: x - 6, cx: x - 2, y: -10, vy: 0, on: false, warn: 0 });
  }
  gap(6, 8); const end = add(34, 66); const finish = end.x + 14;
  return { plats, haz, grains, palms, finish, len: finish + 10 };
}

// ---------- sound out (kept tiny and quiet so the mic doesn't hear the game itself) ----------
let AC = null;
const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { } } if (AC?.state === 'suspended') AC.resume(); return AC; };
function beep(f, d, v = 0.05, type = 'triangle', f2) { const a = ac(); if (!a) return; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.02); }

// ---------- the hen ----------
function drawHen(g, x, y, s, st) {
  g.save(); g.translate(x, y); g.scale(s, s); if (st.dead) g.rotate(st.spin || 0);
  const sq = st.squash || 0; g.scale(1 + sq * 0.15, 1 - sq * 0.15);
  // legs
  const ph = st.walk || 0; g.strokeStyle = '#e2a516'; g.lineWidth = 0.55; g.lineCap = 'round';
  for (const k of [0, Math.PI]) { const a = st.air ? 0.4 : Math.sin(ph + k) * 0.6; g.beginPath(); g.moveTo(0.2, -1.6); g.lineTo(0.2 + Math.sin(a) * 1.6, 0); g.lineTo(0.9 + Math.sin(a) * 1.6, 0); g.stroke(); }
  // tail: dark glossy feathers
  g.fillStyle = '#2d3b2a'; g.beginPath(); g.moveTo(-2.4, -3.6); g.quadraticCurveTo(-5.2, -7.2, -4.4, -3.2); g.quadraticCurveTo(-4.6, -2.4, -2.6, -2.2); g.fill();
  g.fillStyle = '#3f5a33'; g.beginPath(); g.moveTo(-2.2, -3.2); g.quadraticCurveTo(-4.4, -6.2, -3.6, -2.6); g.fill();
  // body
  const bg = g.createRadialGradient(0.6, -4.6, 0.5, 0, -3.4, 3.6); bg.addColorStop(0, '#e9a95a'); bg.addColorStop(0.6, '#b8652a'); bg.addColorStop(1, '#7c3e17');
  g.fillStyle = bg; g.beginPath(); g.ellipse(0, -3.4, 3.1, 2.35, -0.12, 0, Math.PI * 2); g.fill();
  // speckles
  g.fillStyle = 'rgba(70,30,10,0.35)'; for (const [a, b] of [[-1.2, -3.2], [0.2, -2.4], [-0.4, -4.2], [1.2, -3.0], [-1.8, -2.6]]) { g.beginPath(); g.arc(a, b, 0.22, 0, 7); g.fill(); }
  // wing (flaps when she flies)
  const fl = st.flap ? Math.sin(st.t * 30) * 0.8 : 0; g.save(); g.translate(-0.4, -3.6); g.rotate(-0.25 + fl);
  g.fillStyle = '#8a4519'; g.beginPath(); g.ellipse(-0.5, 0.2, 2.0, 1.15, 0.1, 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(60,25,5,0.6)'; g.lineWidth = 0.15; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-2 + i * 0.6, 0.6); g.lineTo(-0.6 + i * 0.6, 0.1); g.stroke(); } g.restore();
  // neck and head
  g.fillStyle = '#d98a3e'; g.beginPath(); g.ellipse(2.2, -5.4, 1.35, 1.45, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#d42a1f'; // comb
  for (const [a, b, r] of [[1.6, -6.9, 0.5], [2.2, -7.15, 0.55], [2.8, -6.95, 0.45]]) { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); }
  g.beginPath(); g.ellipse(3.2, -4.6, 0.32, 0.55, 0, 0, 7); g.fill(); // wattle
  g.fillStyle = '#f2b51b'; g.beginPath(); g.moveTo(3.35, -5.75); g.lineTo(4.55, -5.35); g.lineTo(3.35, -4.95); g.fill(); // beak
  g.fillStyle = '#fff'; g.beginPath(); g.arc(2.6, -5.75, 0.38, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(2.7, -5.75, st.dead ? 0.05 : 0.2, 0, 7); g.fill();
  if (st.dead) { g.strokeStyle = '#111'; g.lineWidth = 0.14; g.beginPath(); g.moveTo(2.4, -6); g.lineTo(2.95, -5.5); g.moveTo(2.95, -6); g.lineTo(2.4, -5.5); g.stroke(); }
  g.restore();
}

// ======================================================================
/** C: { onCoins(n), toast(text), sound(on), onClose() } */
export function openVoiceHen(C) {
  if ($('henWrap')) return;
  const W = document.createElement('div'); W.id = 'henWrap';
  W.innerHTML = `<video id="henVid" playsinline muted autoplay></video><canvas id="henCv"></canvas>
    <div id="henHud"><div class="hMic"><i>🎤</i><b><s id="henLv"></s></b></div><div id="henTime">0.00</div><button id="henX" aria-label="close">✕</button></div>
    <div id="henSub"></div>
    <div id="henTouch" class="hidden"><button id="henWalk">👣 ${tr('നടക്കൂ (അമർത്തിപ്പിടിക്കൂ)')}</button><button id="henJump">⬆️ ${tr('ചാടൂ')}</button></div>
    <div id="henCard"></div>`;
  document.body.appendChild(W); document.body.classList.add('inHen'); C.sound?.(false);
  const cv = $('henCv'), vid = $('henVid');
  let dpr = 1, VW = 100, sc = 1, oy = 0;
  const fit = () => { dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); sc = Math.min(cv.height / 100, cv.width / 72); VW = cv.width / sc; oy = cv.height - 100 * sc; }; // a phone held upright still sees enough of the way ahead
  fit(); const g = cv.getContext('2d'); addEventListener('resize', fit);

  const best = JSON.parse(localStorage.getItem('nv_hen_best') || '{}'); const saveBestLocal = () => localStorage.setItem('nv_hen_best', JSON.stringify(best));
  let unlocked = Math.max(1, +(localStorage.getItem('nv_hen_unl') || 1));
  let selfie = localStorage.getItem('nv_hen_selfie') === '1';

  // ---------- microphone ----------
  let stream = null, an = null, buf = null, floor = 0.012, calib = [], micOk = false, touchMode = false;
  let level = 0, raw = 0, touchWalk = false, touchJump = 0;
  async function startMic() {
    if (stream) return micOk;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }, video: selfie ? { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 1280 } } : false });
      const a = ac(); const src = a.createMediaStreamSource(new MediaStream(stream.getAudioTracks())); an = a.createAnalyser(); an.fftSize = 1024; src.connect(an); buf = new Float32Array(an.fftSize); micOk = true;
      if (selfie && stream.getVideoTracks().length) { vid.srcObject = new MediaStream(stream.getVideoTracks()); vid.play?.().catch(() => { }); W.classList.add('selfie'); }
    } catch (e) { micOk = false; }
    return micOk;
  }
  function stopMic() { try { stream?.getTracks().forEach(t => t.stop()); } catch { } stream = null; an = null; micOk = false; vid.srcObject = null; W.classList.remove('selfie'); }
  function readMic(dt) {
    if (touchMode) { raw = touchJump > 0 ? 0.85 : touchWalk ? 0.3 : 0; touchJump = Math.max(0, touchJump - dt); }
    else if (an) { an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; const rms = Math.sqrt(s / buf.length);
      if (calib) { calib.push(rms); if (calib.length > 40) { calib.sort((a, b) => a - b); floor = Math.max(0.006, calib[Math.floor(calib.length * 0.6)] * 1.4); calib = null; } }
      raw = clamp((rms - floor) / 0.085, 0, 1); } // tuned so a raised voice is enough to jump; soft talk stays a walk
    level += (raw - level) * Math.min(1, dt * (raw > level ? 18 : 6));
    const el = $('henLv'); if (el) el.style.width = (level * 100).toFixed(0) + '%';
  }

  // ---------- game state ----------
  let L = null, lvl = 1, st = 'menu', t0 = 0, tNow = 0, hen = null, cam = 0, raf = 0, last = 0, grains = 0, fx = [], warnUntil = 0;
  function reset(n) {
    lvl = n; L = buildLevel(n); grains = 0; fx = []; cam = 0; tNow = 0;
    cam = -VW * 0.32; hen = { x: 0, y: 66, vx: 0, vy: 0, ground: L.plats[0], air: false, walk: 0, flap: false, dead: false, spin: 0, squash: 0, t: 0, coyote: 0 };
  }
  function platAt(x, yPrev, yNow) {
    for (const p of L.plats) { const px = p.kind === 'boat' ? p.cx : p.x; if (x > px - 1.2 && x < px + p.w + 1.2 && yPrev <= p.y + 0.3 && yNow >= p.y) return p; }
    return null;
  }
  function die(why) { if (hen.dead) return; hen.dead = true; hen.vy = -40; hen.why = why; beep(220, 0.4, 0.06, 'sawtooth', 90); if (navigator.vibrate) navigator.vibrate(120); setTimeout(() => endCard(false), 1100); }
  function step(dt) {
    tNow += dt; hen.t += dt; readMic(dt);
    for (const p of L.plats) if (p.kind === 'boat') { const ox = p.cx; p.cx = p.x0 + (Math.sin(tNow * p.sp + p.ph) * 0.5 + 0.5) * p.span; p.dx = p.cx - (ox ?? p.cx); }
    if (!hen.dead) {
      const v = level;
      // walking speed follows your voice; in the air she keeps her way, a little more if you keep shouting
      const want = v > 0.08 ? 10 + 18 * v : 0; hen.vx += (want - hen.vx) * Math.min(1, dt * (hen.air ? 0.6 : 7));
      if (!hen.air && hen.vx > 1) hen.walk += dt * hen.vx * 0.9;
      if (!hen.air) { hen.coyote = 0.08; if (v > 0.42) { const k = (v - 0.42) / 0.58; hen.vy = -(44 + 36 * k); hen.vx = Math.max(hen.vx, 13 + 6 * k); hen.air = true; hen.ground = null; beep(660, 0.12, 0.04, 'triangle', 990); } }
      hen.flap = hen.air && v > 0.45 && hen.vy > -5; // flapping: falls slower while you keep the sound going
      hen.vy += GRAV * dt * (hen.flap ? 0.55 : 1);
      if (hen.ground?.kind === 'boat') hen.x += hen.ground.dx || 0;
      hen.x += hen.vx * dt; const yp = hen.y; hen.y += hen.vy * dt;
      if (hen.air && hen.vy > 0) { const p = platAt(hen.x, yp, hen.y); if (p) { hen.y = p.y; hen.vy = 0; hen.air = false; hen.ground = p; hen.squash = 1; } }
      if (!hen.air) { const p = hen.ground; const px = p.kind === 'boat' ? p.cx : p.x; if (hen.x < px - 1.4 || hen.x > px + p.w + 1.4) { hen.air = true; hen.ground = null; } else hen.y = p.y; }
      hen.squash = Math.max(0, hen.squash - dt * 5);
      if (hen.y > WATER - 1) { fx.push({ k: 'splash', x: hen.x, y: WATER, t: 0 }); beep(160, 0.5, 0.06, 'sine', 60); die('water'); }
      // hazards
      for (const h of L.haz) {
        if (h.kind === 'thorn' && Math.abs(hen.x - h.x) < h.w / 2 + 0.7 && hen.y > h.y - 2.0) die('thorn');
        if (h.kind === 'crab') { const p = h.p; h.x += h.dir * h.sp * dt; if (h.x < p.x + p.w * 0.4) { h.x = p.x + p.w * 0.4; h.dir = 1; } if (h.x > p.x + p.w - 2) { h.x = p.x + p.w - 2; h.dir = -1; } if (Math.abs(hen.x - h.x) < 2.0 && hen.y > h.y - 2.0) die('crab'); }
        if (h.kind === 'crow') { if (!h.on && !h.done && hen.x > h.trig) { h.on = true; h.x = hen.x + VW * 0.75 + 16; warnUntil = tNow + 2.2; beep(1200, 0.08, 0.03); beep(1500, 0.08, 0.03); }
          if (h.on) { h.x -= 24 * dt; h.yy = h.y + Math.sin(tNow * 4 + h.trig) * 4; if (h.x < hen.x - VW) { h.on = false; h.done = true; } if (Math.abs(hen.x - h.x) < 3 && Math.abs(hen.y - 3.6 - h.yy) < 3.2) die('crow'); } }
        if (h.kind === 'coconut') { if (!h.on && hen.x > h.trig - 18) { h.on = true; h.warn = 1.0; }
          if (h.on) { if (h.warn > 0) h.warn -= dt; else { h.vy += GRAV * 0.6 * dt; h.y += h.vy * dt; } const gy = (platAt(h.cx, -99, 99)?.y) || WATER; if (h.y > gy) { h.on = false; h.done = true; h.y = 999; fx.push({ k: 'thud', x: h.cx, y: gy, t: 0 }); } if (Math.abs(hen.x - h.cx) < 2.4 && Math.abs(hen.y - 3.5 - h.y) < 3.2) die('coconut'); } }
      }
      for (const gr of L.grains) if (!gr.got && Math.abs(hen.x - gr.x) < 2.6 && Math.abs(hen.y - 3.5 - gr.y) < 3.6) { gr.got = true; grains++; beep(1320, 0.07, 0.03, 'sine', 1760); fx.push({ k: 'plus', x: gr.x, y: gr.y, t: 0 }); }
      if (hen.x >= L.finish && !hen.air) win();
    } else { hen.vy += GRAV * dt; hen.y += hen.vy * dt; hen.spin += dt * 8; }
    cam += (hen.x - VW * 0.32 - cam) * Math.min(1, dt * 6);
    for (const f of fx) f.t += dt; fx = fx.filter(f => f.t < 1);
  }

  // ---------- drawing ----------
  const X = x => (x - cam) * sc, Y = y => oy + y * sc;
  function draw() {
    const w = cv.width, h = cv.height; g.setTransform(1, 0, 0, 1, 0, 0);
    if (selfie && micOk && vid.videoWidth) { // your own face behind the course, like a mirror
      g.save(); g.translate(w, 0); g.scale(-1, 1); const vr = vid.videoWidth / vid.videoHeight, cr = w / h; let dw = w, dh = h; if (vr > cr) dw = h * vr; else dh = w / vr; g.drawImage(vid, (w - dw) / 2, (h - dh) / 2, dw, dh); g.restore();
      const sh = g.createLinearGradient(0, h * 0.45, 0, h); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.35)'); g.fillStyle = sh; g.fillRect(0, 0, w, h);
    } else {
      const sky = g.createLinearGradient(0, 0, 0, h * 0.7); sky.addColorStop(0, '#7cc4f0'); sky.addColorStop(1, '#e6f4fb'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
      // sun, clouds, Western Ghats, distant palms (move slower than the course)
      g.fillStyle = 'rgba(255,236,170,0.9)'; g.beginPath(); g.arc(w * 0.82, h * 0.13, h * 0.045, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 4; i++) { const cx = ((i * 0.31 * w - cam * sc * 0.08) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * 0.15, cy = h * (0.1 + (i % 2) * 0.07); for (const [a, b, r] of [[0, 0, 1], [0.9, 0.15, 0.8], [-0.9, 0.2, 0.75]]) { g.beginPath(); g.arc(cx + a * h * 0.04, cy + b * h * 0.04, r * h * 0.04, 0, 7); g.fill(); } }
      for (const [k, col, hh] of [[0.15, '#7fa892', 0.26], [0.3, '#5f8f6a', 0.19]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, Y(62)); for (let i = 0; i <= 24; i++) { const xx = i / 24 * w, wx = (xx / sc + cam * k); g.lineTo(xx, Y(62 - hh * 100 * (0.55 + 0.45 * Math.sin(wx * 0.045) * Math.sin(wx * 0.021 + 1)))); } g.lineTo(w, Y(62)); g.fill(); }
      // paddy field band
      const pf = g.createLinearGradient(0, Y(58), 0, Y(80)); pf.addColorStop(0, '#9ccf4c'); pf.addColorStop(1, '#5f9a2c'); g.fillStyle = pf; g.fillRect(0, Y(60), w, Y(85) - Y(60));
      g.strokeStyle = 'rgba(40,90,20,0.25)'; g.lineWidth = sc * 0.25; for (let i = 0; i < 60; i++) { const xx = ((i * 9 - cam * 0.6) % (VW + 20) + VW + 20) % (VW + 20) - 10, yy = 62 + (i * 7 % 17); g.beginPath(); g.moveTo(xx * sc, Y(yy)); g.lineTo((xx - 0.6) * sc, Y(yy - 2.2)); g.moveTo(xx * sc, Y(yy)); g.lineTo((xx + 0.7) * sc, Y(yy - 2)); g.stroke(); }
    }
    // coconut palms by the course
    for (const p of L.palms) { const x = X(p.x); if (x < -h * 0.3 || x > w + h * 0.3) continue; const top = p.y - p.h;
      g.strokeStyle = '#8a6a46'; g.lineWidth = sc * 1.1; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, Y(p.y)); g.quadraticCurveTo(x + sc * 3, Y(p.y - p.h * 0.5), x + sc * 1.5, Y(top)); g.stroke();
      g.strokeStyle = '#2f7a2c'; g.lineWidth = sc * 0.7; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.5; g.beginPath(); g.moveTo(x + sc * 1.5, Y(top)); g.quadraticCurveTo(x + sc * 1.5 + Math.cos(a) * sc * 5, Y(top) + Math.sin(a) * sc * 5, x + sc * 1.5 + Math.cos(a) * sc * 9, Y(top) + sc * 3); g.stroke(); }
      g.fillStyle = '#6b8f2a'; for (const k of [-0.8, 0.8]) { g.beginPath(); g.arc(x + sc * (1.5 + k), Y(top + 1.4), sc * 0.9, 0, 7); g.fill(); } }
    // canal water (thodu): moving ripples and lilies
    const wy = Y(WATER); const wg = g.createLinearGradient(0, wy, 0, h); wg.addColorStop(0, '#3d8a8f'); wg.addColorStop(1, '#1f4f5c'); g.fillStyle = wg; g.fillRect(0, wy, w, h - wy);
    g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = sc * 0.35; g.beginPath(); for (let xx = 0; xx <= w; xx += sc * 2) { const wx = xx / sc + cam; g.lineTo(xx, wy + Math.sin(wx * 0.5 + tNow * 3) * sc * 0.5); } g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.18)'; for (let r = 0; r < 3; r++) { g.beginPath(); for (let xx = 0; xx <= w; xx += sc * 3) { const wx = xx / sc + cam * (0.9 - r * 0.1); g.lineTo(xx, wy + sc * (4 + r * 4) + Math.sin(wx * 0.3 + tNow * (2 - r * 0.4) + r) * sc * 0.6); } g.stroke(); }
    for (let i = 0; i < 9; i++) { const lx = ((i * 37 - cam) % (VW + 30) + VW + 30) % (VW + 30) - 15; g.fillStyle = '#3f8f3a'; g.beginPath(); g.ellipse(lx * sc, wy + sc * (6 + (i % 3) * 3.5), sc * 2, sc * 0.8, 0, 0, 7); g.fill(); if (i % 3 === 0) { g.fillStyle = '#f2a7c3'; g.beginPath(); g.arc(lx * sc + sc * 0.6, wy + sc * (5.4 + (i % 3) * 3.5), sc * 0.6, 0, 7); g.fill(); } }
    // platforms
    for (const p of L.plats) {
      const px = p.kind === 'boat' ? p.cx : p.x; const x0 = X(px), x1 = X(px + p.w); if (x1 < 0 || x0 > w) continue; const y = Y(p.y);
      if (p.kind === 'bund') { // paddy bund: grass top, wet mud down into the water
        const mg = g.createLinearGradient(0, y, 0, wy); mg.addColorStop(0, '#8a5a32'); mg.addColorStop(1, '#5a3a20'); g.fillStyle = mg; g.beginPath(); g.moveTo(x0 + sc, y); g.lineTo(x1 - sc, y); g.lineTo(x1 + sc * 0.6, wy + sc); g.lineTo(x0 - sc * 0.6, wy + sc); g.fill();
        g.fillStyle = '#4fa63a'; g.beginPath(); g.roundRect ? g.roundRect(x0, y - sc * 1.2, x1 - x0, sc * 2.4, sc * 1) : g.rect(x0, y - sc * 1.2, x1 - x0, sc * 2.4); g.fill();
        g.fillStyle = '#6cc24a'; for (let xx = x0 + sc; xx < x1 - sc; xx += sc * 1.6) { g.beginPath(); g.moveTo(xx, y - sc * 1.1); g.lineTo(xx + sc * 0.4, y - sc * 2.4); g.lineTo(xx + sc * 0.8, y - sc * 1.1); g.fill(); }
      } else if (p.kind === 'log') { // coconut trunk bridge on two posts
        g.fillStyle = '#6b4a2f'; for (const xx of [x0 + sc, x1 - sc * 2]) g.fillRect(xx, y, sc, wy - y + sc);
        const lg = g.createLinearGradient(0, y - sc * 1.3, 0, y + sc * 0.6); lg.addColorStop(0, '#b08a5f'); lg.addColorStop(1, '#6b4a2f'); g.fillStyle = lg; g.fillRect(x0, y - sc * 1.2, x1 - x0, sc * 1.8);
        g.strokeStyle = 'rgba(60,35,15,0.5)'; g.lineWidth = sc * 0.2; for (let xx = x0 + sc; xx < x1; xx += sc * 1.4) { g.beginPath(); g.moveTo(xx, y - sc * 1.2); g.lineTo(xx + sc * 0.4, y + sc * 0.6); g.stroke(); }
      } else { // vallam: a small wooden country boat rocking on the canal
        const rock = Math.sin(tNow * 2 + p.ph) * sc * 0.4; g.fillStyle = '#5a3a1e'; g.beginPath(); g.moveTo(x0 - sc * 2, y - sc + rock); g.quadraticCurveTo((x0 + x1) / 2, y + sc * 4 + rock, x1 + sc * 2, y - sc - rock); g.lineTo(x1, y + rock * 0.2); g.lineTo(x0, y - rock * 0.2); g.fill();
        g.fillStyle = '#1d5fa8'; g.fillRect(x0, y - sc * 0.4, x1 - x0, sc * 0.5);
      }
    }
    // finish: a hen coop with the chicks waiting and a little flag
    { const x = X(L.finish), y = Y(66); g.fillStyle = '#c9a15a'; g.fillRect(x - sc * 2, y - sc * 7, sc * 8, sc * 7); g.fillStyle = '#a4452c'; g.beginPath(); g.moveTo(x - sc * 3.2, y - sc * 7); g.lineTo(x + sc * 2, y - sc * 11); g.lineTo(x + sc * 7.2, y - sc * 7); g.fill();
      g.fillStyle = '#3b2a18'; g.fillRect(x + sc * 0.5, y - sc * 4.5, sc * 3, sc * 4.5);
      for (let i = 0; i < 3; i++) { const cx = x + sc * (7.5 + i * 1.8), cy = y - sc * 0.9 - Math.abs(Math.sin(tNow * 6 + i)) * sc * 0.6; g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(cx, cy, sc * 0.9, 0, 7); g.fill(); g.fillStyle = '#f29d1b'; g.beginPath(); g.moveTo(cx + sc * 0.8, cy - sc * 0.2); g.lineTo(cx + sc * 1.4, cy); g.lineTo(cx + sc * 0.8, cy + sc * 0.2); g.fill(); }
      g.strokeStyle = '#555'; g.lineWidth = sc * 0.3; g.beginPath(); g.moveTo(x - sc * 4, y); g.lineTo(x - sc * 4, y - sc * 10); g.stroke();
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { g.fillStyle = (r + c) % 2 ? '#111' : '#fff'; g.fillRect(x - sc * 4 + c * sc, y - sc * 10 + r * sc, sc, sc); } }
    // grains of paddy to collect
    for (const gr of L.grains) { if (gr.got) continue; const x = X(gr.x), y = Y(gr.y + Math.sin(tNow * 3 + gr.x) * 0.6); g.fillStyle = '#f2c230'; g.strokeStyle = '#a07a10'; g.lineWidth = sc * 0.2; g.beginPath(); g.ellipse(x, y, sc * 0.8, sc * 1.3, 0.5, 0, 7); g.fill(); g.stroke(); }
    // hazards
    for (const hz of L.haz) {
      if (hz.kind === 'thorn') { const x = X(hz.x), y = Y(hz.y); g.fillStyle = '#3b6b2a'; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x + k * sc * 0.8 - sc * 0.5, y); g.lineTo(x + k * sc * 0.8 + k * sc * 0.3, y - sc * (2.6 + (k % 2 ? 0 : 0.8))); g.lineTo(x + k * sc * 0.8 + sc * 0.5, y); g.fill(); } g.fillStyle = '#e8e2c8'; for (let k = -2; k <= 2; k++) { g.beginPath(); g.arc(x + k * sc * 0.8 + k * sc * 0.3, y - sc * (2.6 + (k % 2 ? 0 : 0.8)), sc * 0.18, 0, 7); g.fill(); } }
      if (hz.kind === 'crab') { const x = X(hz.x), y = Y(hz.y); g.fillStyle = '#d2462b'; g.beginPath(); g.ellipse(x, y - sc * 1, sc * 1.8, sc * 1.1, 0, 0, 7); g.fill(); g.strokeStyle = '#d2462b'; g.lineWidth = sc * 0.3; for (const k of [-1, 1]) { g.beginPath(); g.moveTo(x + k * sc * 1.5, y - sc * 1.2); g.lineTo(x + k * sc * 2.6, y - sc * 2.2 - Math.abs(Math.sin(tNow * 8)) * sc * 0.6); g.stroke(); for (let l = 0; l < 3; l++) { g.beginPath(); g.moveTo(x + k * sc * (0.4 + l * 0.5), y - sc * 0.4); g.lineTo(x + k * sc * (1.2 + l * 0.6), y + sc * 0.2); g.stroke(); } } g.fillStyle = '#111'; for (const k of [-0.5, 0.5]) { g.beginPath(); g.arc(x + k * sc, y - sc * 2.1, sc * 0.25, 0, 7); g.fill(); } }
      if (hz.kind === 'crow' && hz.on) { const x = X(hz.x), y = Y(hz.yy); const fl = Math.sin(tNow * 16) * sc * 1.6; g.fillStyle = '#1b1b1f'; g.beginPath(); g.ellipse(x, y, sc * 2.2, sc * 1.1, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - sc * 0.5, y); g.lineTo(x + sc * 0.8, y - sc * 0.4 - fl); g.lineTo(x + sc * 2.2, y); g.fill(); g.fillStyle = '#555'; g.beginPath(); g.arc(x - sc * 2, y - sc * 0.4, sc * 0.9, 0, 7); g.fill(); g.fillStyle = '#333'; g.beginPath(); g.moveTo(x - sc * 2.7, y - sc * 0.5); g.lineTo(x - sc * 4, y - sc * 0.2); g.lineTo(x - sc * 2.7, y); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - sc * 2.2, y - sc * 0.6, sc * 0.2, 0, 7); g.fill(); }
      if (hz.kind === 'coconut' && hz.on) { const x = X(hz.cx); if (hz.warn > 0) { const gy = Y((platAt(hz.cx, -99, 99)?.y) || WATER); g.fillStyle = `rgba(0,0,0,${0.15 + (1 - hz.warn) * 0.3})`; g.beginPath(); g.ellipse(x, gy, sc * (1 + (1 - hz.warn) * 1.4), sc * 0.5, 0, 0, 7); g.fill(); } else { g.fillStyle = '#6b8f2a'; g.beginPath(); g.arc(x, Y(hz.y), sc * 1.5, 0, 7); g.fill(); g.fillStyle = '#4f6e1e'; g.beginPath(); g.arc(x - sc * 0.4, Y(hz.y) - sc * 0.4, sc * 0.5, 0, 7); g.fill(); } }
    }
    // the hen
    drawHen(g, X(hen.x), Y(hen.y), sc * 1.05, hen);
    if (!hen.dead && level > 0.7) { g.font = `bold ${sc * 3}px "Anek Malayalam", sans-serif`; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = sc * 0.5; const t = tr('കൊക്കോ!'); g.strokeText(t, X(hen.x) + sc * 4, Y(hen.y - 9)); g.fillText(t, X(hen.x) + sc * 4, Y(hen.y - 9)); }
    for (const f of fx) { if (f.k === 'splash') { g.strokeStyle = `rgba(255,255,255,${1 - f.t})`; g.lineWidth = sc * 0.4; for (let k = 0; k < 6; k++) { const a = -Math.PI * (0.15 + k * 0.14); g.beginPath(); g.moveTo(X(f.x), Y(f.y)); g.lineTo(X(f.x) + Math.cos(a) * sc * 6 * f.t * 3, Y(f.y) + Math.sin(a) * sc * 6 * f.t * 3); g.stroke(); } }
      if (f.k === 'plus') { g.font = `bold ${sc * 2.6}px sans-serif`; g.fillStyle = `rgba(242,194,48,${1 - f.t})`; g.fillText('+1', X(f.x), Y(f.y - f.t * 6)); } }
    // the crow warning, like the yellow board before a bend
    if (tNow < warnUntil && Math.floor(tNow * 6) % 2 === 0) { const x = w - sc * 9, y = sc * 22; g.fillStyle = '#f2c230'; g.strokeStyle = '#111'; g.lineWidth = sc * 0.5; g.beginPath(); g.moveTo(x, y - sc * 4); g.lineTo(x + sc * 4.4, y + sc * 3.4); g.lineTo(x - sc * 4.4, y + sc * 3.4); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#111'; g.font = `bold ${sc * 4}px sans-serif`; g.textAlign = 'center'; g.fillText('!', x, y + sc * 2.6); g.font = `bold ${sc * 2}px "Anek Malayalam", sans-serif`; g.fillText(tr('കാക്ക!'), x, y + sc * 6.4); g.textAlign = 'left'; }
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop); const dt = Math.min(0.05, ((ts || performance.now()) - (last || ts || 0)) / 1000) || 0.016; last = ts || performance.now();
    if (st === 'play') { step(dt); $('henTime').textContent = tNow.toFixed(2); }
    else if (st === 'ready') { readMic(dt); }
    if (L) draw();
  }

  // ---------- screens ----------
  const card = (html) => { const c = $('henCard'); c.innerHTML = html; c.classList.toggle('hidden', !html); };
  const fmt = ms => (ms / 1000).toFixed(2);
  function menu() {
    st = 'menu'; reset(Math.min(unlocked, 3)); $('henSub').textContent = '';
    card(`<h2>🐔 ${tr('കൂവൽ കോഴി')}</h2><p>${tr('ശബ്ദം കൊണ്ട് കോഴിയെ നടത്താം. പതുക്കെ പറഞ്ഞാൽ നടക്കും, കുറച്ച് ശബ്ദം കൂട്ടിയാൽ ചാടും. ശബ്ദം തുടർന്നാൽ ചിറകടിച്ച് പറക്കും.')}</p>
      <div class="hLv">${LEVELS.map(l => `<button data-l="${l.id}" ${l.id > unlocked ? 'disabled' : ''}><b>${l.id}</b><span>${tr(l.ml)}</span><small>${best[l.id] ? '⏱ ' + fmt(best[l.id]) : l.id > unlocked ? '🔒' : '+' + l.coins + ' 🪙'}</small></button>`).join('')}</div>
      <label class="hSel"><input type="checkbox" id="henSelfie" ${selfie ? 'checked' : ''}> 📷 ${tr('സെൽഫി ക്യാമറ പിന്നിൽ (റീൽസിന്)')}</label>
      <p class="muted small">${tr('മൈക്ക് ചോദിക്കും: അനുവദിക്കൂ. ശബ്ദം ഫോണിൽ മാത്രം, എവിടേക്കും അയക്കില്ല.')}</p>
      <div class="hRow"><button id="henTouchBtn" class="ghost">🖐️ ${tr('മൈക്ക് ഇല്ലാതെ കളിക്കാം')}</button></div>`);
    $('henSelfie').onchange = e => { selfie = e.target.checked; localStorage.setItem('nv_hen_selfie', selfie ? '1' : '0'); stopMic(); };
    $('henCard').querySelectorAll('[data-l]').forEach(b => b.onclick = () => go(+b.dataset.l, false));
    $('henTouchBtn').onclick = () => go(Math.min(unlocked, 3), true);
  }
  async function go(n, touch) {
    ac(); touchMode = !!touch; reset(n);
    if (!touchMode) { card(`<p>🎤 ${tr('മൈക്ക് തുറക്കുന്നു…')}</p>`); const ok = await startMic(); if (!ok) { touchMode = true; C.toast?.(tr('🎤 മൈക്ക് കിട്ടിയില്ല. ടച്ച് കൊണ്ട് കളിക്കാം')); } }
    $('henTouch').classList.toggle('hidden', !touchMode); W.classList.toggle('touch', touchMode);
    calib = touchMode ? null : []; st = 'ready'; let n3 = 3;
    card(`<div class="hCount">${n3}</div><p>${touchMode ? tr('👣 അമർത്തിപ്പിടിച്ചാൽ നടക്കും • ⬆️ ചാടൂ') : tr('ഒന്ന് മിണ്ടാതിരിക്കൂ… മൈക്ക് ശരിയാക്കുന്നു')}</p>`);
    const tick = () => { n3--; if (st !== 'ready') return; if (n3 > 0) { const c = $('henCard').querySelector('.hCount'); if (c) c.textContent = n3; beep(520, 0.1, 0.04); setTimeout(tick, 800); } else { card(''); st = 'play'; tNow = 0; beep(880, 0.2, 0.05); $('henSub').textContent = tr(LEVELS[n - 1].ml); } };
    setTimeout(tick, 800);
  }
  function endCard(won) {
    st = 'over'; const lv = LEVELS[lvl - 1]; const ms = Math.round(tNow * 1000);
    if (!won) { card(`<div class="hFail">✖</div><h3>${tr({ water: 'തോട്ടിൽ വീണു! 💦', thorn: 'കൈതമുള്ള് കൊണ്ടു! 🌵', crab: 'ഞണ്ട് ഇറുക്കി! 🦀', crow: 'കാക്ക കൊത്തി! 🐦‍⬛', coconut: 'തേങ്ങ തലയിൽ വീണു! 🥥' }[hen.why] || 'പോയി!')}</h3><p class="muted">${tr('ലെവൽ')} ${lvl} • ${tr(lv.ml)} • ${(hen.x / L.finish * 100).toFixed(0)}%</p><div class="hRow"><button id="henRe">🔁 ${tr('വീണ്ടും')}</button><button id="henMenu" class="ghost">${tr('ലെവലുകൾ')}</button></div>`);
      $('henRe').onclick = () => go(lvl, touchMode); $('henMenu').onclick = menu; return; }
    const first = !best[lvl]; const rec = !best[lvl] || ms < best[lvl]; if (rec) { best[lvl] = ms; saveBestLocal(); }
    const today = new Date().toISOString().slice(0, 10); const pd = JSON.parse(localStorage.getItem('nv_hen_day') || '{}'); if (pd.d !== today) { pd.d = today; pd.n = 0; } pd.n++; localStorage.setItem('nv_hen_day', JSON.stringify(pd));
    let coins = Math.round((lv.coins + grains * 3) * (pd.n <= 6 ? 1 : 0.25) * (touchMode ? 0.6 : 1)); if (first) coins += 50; C.onCoins?.(coins);
    if (lvl >= unlocked && lvl < 3) { unlocked = lvl + 1; localStorage.setItem('nv_hen_unl', unlocked); }
    beep(784, 0.15, 0.05); setTimeout(() => beep(988, 0.15, 0.05), 150); setTimeout(() => beep(1318, 0.3, 0.05), 300);
    card(`<h2>🏁 ${fmt(ms)} ${tr('സെക്കൻഡ്')}</h2><p>${tr('ലെവൽ')} ${lvl} • ${tr(lv.ml)}${rec ? ' • 🎉 ' + tr('പുതിയ റെക്കോർഡ്!') : ' • ' + tr('മികച്ചത്') + ' ' + fmt(best[lvl])}</p>
      <p>🌾 ${grains} ${tr('നെന്മണി')} • <b>+${coins} ${tr('കോയിൻ')}</b>${touchMode ? ' <small class="muted">(' + tr('ടച്ച്') + ')</small>' : ''}</p>
      <div class="hRow">${lvl < 3 ? `<button id="henNext">➜ ${tr('അടുത്ത ലെവൽ')}</button>` : `<button id="henRe">🔁 ${tr('വീണ്ടും')}</button>`}</div><button id="henMenu" class="ghost">${tr('ലെവലുകൾ')}</button>`);
    $('henMenu').onclick = menu; if ($('henNext')) $('henNext').onclick = () => go(lvl + 1, touchMode); if ($('henRe')) $('henRe').onclick = () => go(lvl, touchMode);
  }
  function win() { if (st !== 'play') return; st = 'won'; hen.vx = 0; setTimeout(() => endCard(true), 500); }
  // ---------- touch play (no mic) ----------
  const wb = $('henWalk'), jb = $('henJump');
  const on = (el, ev, f) => el.addEventListener(ev, e => { e.preventDefault(); f(); }, { passive: false });
  on(wb, 'pointerdown', () => { touchWalk = true; }); on(wb, 'pointerup', () => { touchWalk = false; }); on(wb, 'pointercancel', () => { touchWalk = false; }); on(wb, 'pointerleave', () => { touchWalk = false; });
  on(jb, 'pointerdown', () => { touchJump = 0.22; });
  const key = e => { if (!touchMode || st !== 'play') return; if (e.code === 'ArrowRight' || e.code === 'KeyD') touchWalk = e.type === 'keydown'; if ((e.code === 'Space' || e.code === 'ArrowUp') && e.type === 'keydown') touchJump = 0.22; };
  addEventListener('keydown', key); addEventListener('keyup', key);
  const vis = () => { if (document.hidden && st === 'play') { st = 'over'; card(`<h3>⏸️ ${tr('നിർത്തിവെച്ചു')}</h3><div class="hRow"><button id="henRe">🔁 ${tr('വീണ്ടും')}</button><button id="henMenu" class="ghost">${tr('ലെവലുകൾ')}</button></div>`); $('henRe').onclick = () => go(lvl, touchMode); $('henMenu').onclick = menu; } };
  document.addEventListener('visibilitychange', vis);

  function close() { cancelAnimationFrame(raf); stopMic(); removeEventListener('resize', fit); removeEventListener('keydown', key); removeEventListener('keyup', key); document.removeEventListener('visibilitychange', vis); W.remove(); document.body.classList.remove('inHen'); C.sound?.(true); C.onClose?.(); }
  $('henX').onclick = close;
  menu(); raf = requestAnimationFrame(loop);
  openVoiceHen.debug = { setLevel: v => { touchMode = true; raw = v; level = v; }, step: (dt, v) => { if (v != null) { raw = v; level = v; touchMode = false; an = null; } st = 'play'; step(dt); }, state: () => ({ st, lvl, hen, t: tNow, grains, L }), go, menu, draw, endCard, close, win: () => win() };
}

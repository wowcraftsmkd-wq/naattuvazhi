// കൂവൽ കോഴി (Kooval Kozhi): a voice game. Your voice moves a nadan hen across a Kerala paddy field:
// talk softly and she walks, raise your voice a little and she jumps (louder = higher), keep shouting and she flaps to glide.
// Paddy bunds, coconut-log bridges over the thodu, a vallam that drifts, crabs, screwpine thorns,
// crows that swoop and coconuts that drop. Three levels and your best time for each. Opened only from its own
// button on the side of the game screen (kept on its own on purpose, so it can grow by itself).
// No mic, or the mic said no? Hold to walk and tap ചാടൂ to jump.
// Kids mode (henlearn.js): a picture or a letter waits at each gap; the child says its name and she jumps.
import { tr } from './i18n.js';
import { PACKS, pic, matches, makeListener, SR, APPLE, INAPP, spellParts } from './henlearn.js';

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
  const R = rng(1000 + n * 77); const plats = [], haz = [], grains = [], palms = []; let crabs = 0; const C2 = rng(5000 + n * 31);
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
      else if (n >= 2 && i > 1 && R() < 0.35 && w > 15) { crabs++; haz.push({ kind: 'crab', p, x: p.x + w * 0.6, y: p.y, dir: R() < 0.5 ? -1 : 1, sp: 3 + n }); }
      else if (i > 2 && w > 22 && crabs < 2 && C2() < 0.5) { crabs++; haz.push({ kind: 'crab', p, x: p.x + w * 0.5, y: p.y, dir: 1, sp: 2, lo: p.x + w * 0.42, hi: p.x + w * 0.58 }); } // every level gets a crab or two (own dice, so the course stays the same)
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

// ---------- the voice: Vishnu reads the game's lines out (level names, how you fell, the win, the crow) ----------
// small clips, fetched once and played through the same audio as the beeps. While a clip plays the mic is not read,
// so the voice never moves the hen; lines are only spoken when the mic is not deciding a jump.
const VOICE = {}; let voiceOn = localStorage.getItem('nv_hen_voice') !== '0', micQuietUntil = 0;
const VOICE_FILES = ['l1', 'l2', 'l3', 'go', 'water', 'thorn', 'crab', 'crow', 'coconut', 'win', 'rec', 'tired', 'kokko'];
function loadVoice() { const a = ac(); if (!a) return; for (const n of VOICE_FILES) if (!VOICE[n]) VOICE[n] = fetch('sounds/hen/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => new Promise((res, rej) => a.decodeAudioData(b, res, rej))).catch(() => null); }
function loadClip(key, url) { const a = ac(); if (!a || VOICE[key]) return; VOICE[key] = fetch(url).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => new Promise((res, rej) => a.decodeAudioData(b, res, rej))).catch(() => null); }
async function say(n, maxWait = 1200, force = false) {
  if ((!voiceOn && !force) || !VOICE[n]) return 0; const a = ac(); if (!a) return 0;
  const buf = await Promise.race([VOICE[n], new Promise(r => setTimeout(() => r(null), maxWait))]); if (!buf) return 0;
  const src = a.createBufferSource(), g = a.createGain(); g.gain.value = 0.95; src.buffer = buf; src.connect(g); g.connect(a.destination); src.start();
  micQuietUntil = performance.now() + buf.duration * 1000 + 250; return buf.duration;
}
const sayWait = async (n, maxWait, force) => { const d = await say(n, maxWait, force); if (d) await new Promise(r => setTimeout(r, d * 1000 + 120)); return d; };

// English names: the phone's own voice (free, no files)
function speakEn(text) { return new Promise(res => { const S = window.speechSynthesis; if (!S || !window.SpeechSynthesisUtterance) return res(0); try { S.cancel(); } catch { }
  const u = new SpeechSynthesisUtterance(text); u.lang = 'en-IN'; u.rate = 0.82; u.pitch = 1.08; const vs = S.getVoices?.() || []; u.voice = vs.find(v => /en-IN/i.test(v.lang)) || vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  let done = false; const fin = () => { if (!done) { done = true; res(1); } }; u.onend = fin; u.onerror = fin; setTimeout(fin, 900 + text.length * 160); try { S.speak(u); } catch { fin(); } }); }

// ---------- the rooster (drawn in world units: about 9 tall, feet at 0,0) ----------
function drawHen(g, x, y, s, st) {
  g.save(); g.translate(x, y); g.scale(s, s); if (st.dead) g.rotate(st.spin || 0);
  const sq = st.squash || 0, bob = st.air || st.dead ? 0 : Math.abs(Math.sin(st.walk || 0)) * 0.28;
  g.scale(1 + sq * 0.16, 1 - sq * 0.16); g.translate(0, -bob);
  const OL = 'rgba(45,18,6,0.9)'; g.lineJoin = 'round'; g.lineCap = 'round';
  // legs and toes
  const ph = st.walk || 0; g.strokeStyle = '#e9a514'; g.lineWidth = 0.5;
  for (const k of [0, Math.PI]) { const a = st.air ? (k ? 0.5 : -0.2) : Math.sin(ph + k) * 0.6; const fx = 0.2 + Math.sin(a) * 1.6;
    g.beginPath(); g.moveTo(0.1, -1.7); g.lineTo(fx, 0); g.moveTo(fx - 0.5, 0); g.lineTo(fx + 0.9, 0); g.moveTo(fx, 0); g.lineTo(fx + 0.6, -0.35); g.stroke(); }
  // sickle tail: glossy green-black feathers with a sheen
  const sway = Math.sin((st.t || 0) * 5) * 0.12 + (st.air ? 0.25 : 0);
  g.save(); g.translate(-2.3, -3.9); g.rotate(sway);
  for (const [len, lift, col] of [[4.6, 4.8, '#173126'], [5.4, 3.9, '#21463a'], [4.2, 2.6, '#2c5a44'], [3.2, 1.2, '#7a2a12']]) {
    g.fillStyle = col; g.strokeStyle = OL; g.lineWidth = 0.16; g.beginPath(); g.moveTo(0, 0.2); g.quadraticCurveTo(-len * 0.45, -lift * 1.25, -len, -lift * 0.35); g.quadraticCurveTo(-len * 0.7, -lift * 0.55, -0.1, 1.2); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(140,230,190,0.45)'; g.lineWidth = 0.12; g.beginPath(); g.moveTo(-0.3, -0.1); g.quadraticCurveTo(-len * 0.45, -lift * 1.05, -len * 0.85, -lift * 0.42); g.stroke(); }
  g.restore();
  // body
  const bg = g.createRadialGradient(0.8, -4.6, 0.3, 0, -3.3, 3.8); bg.addColorStop(0, '#f6c86a'); bg.addColorStop(0.45, '#de7a2e'); bg.addColorStop(1, '#8c3412');
  g.fillStyle = bg; g.strokeStyle = OL; g.lineWidth = 0.2; g.beginPath(); g.ellipse(0, -3.4, 3.2, 2.45, -0.12, 0, Math.PI * 2); g.fill(); g.stroke();
  // dark breast
  g.save(); g.beginPath(); g.ellipse(0, -3.4, 3.2, 2.45, -0.12, 0, Math.PI * 2); g.clip(); g.fillStyle = 'rgba(40,20,14,0.75)'; g.beginPath(); g.ellipse(2.2, -1.9, 1.9, 1.6, 0.4, 0, 7); g.fill(); g.restore();
  // wing: folded, or beating hard while she flies
  const fl = st.flap ? Math.sin((st.t || 0) * 32) * 1.0 : st.air ? -0.35 : 0;
  g.save(); g.translate(-0.3, -3.7); g.rotate(-0.2 + fl);
  const wg = g.createLinearGradient(-2.5, -1, 1, 1); wg.addColorStop(0, '#6e2c0e'); wg.addColorStop(1, '#b65a22'); g.fillStyle = wg; g.strokeStyle = OL; g.lineWidth = 0.16;
  g.beginPath(); g.moveTo(1.2, -0.6); g.quadraticCurveTo(-0.6, -1.4, -2.7, 0.1); g.quadraticCurveTo(-1.2, 1.6, 1.2, 0.8); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(30,60,45,0.85)'; g.lineWidth = 0.32; g.beginPath(); g.moveTo(-2.4, 0.4); g.quadraticCurveTo(-1, 1.2, 0.8, 0.7); g.stroke(); g.restore();
  // golden hackle down the neck
  const hg = g.createLinearGradient(1.6, -7, 1.6, -2.6); hg.addColorStop(0, '#ffd56a'); hg.addColorStop(1, '#e88a2a'); g.fillStyle = hg; g.strokeStyle = OL; g.lineWidth = 0.18;
  g.beginPath(); g.moveTo(1.2, -6.2); g.quadraticCurveTo(0.2, -4.2, 0.6, -2.7); g.lineTo(1.3, -3.4); g.lineTo(1.7, -2.6); g.lineTo(2.3, -3.6); g.lineTo(3.0, -3.0); g.quadraticCurveTo(3.3, -4.8, 3.1, -6.0); g.closePath(); g.fill(); g.stroke();
  // head
  g.fillStyle = '#e4913f'; g.beginPath(); g.ellipse(2.25, -5.95, 1.25, 1.2, 0, 0, 7); g.fill(); g.stroke();
  // comb: big and red
  g.fillStyle = '#e3261b'; g.beginPath(); g.moveTo(1.2, -6.6);
  for (const [a, b] of [[1.0, -7.7], [1.6, -7.1], [1.8, -8.3], [2.3, -7.3], [2.7, -8.2], [3.0, -7.1], [3.5, -7.6], [3.3, -6.6]]) g.lineTo(a, b);
  g.closePath(); g.fill(); g.stroke();
  // beak (opens while you crow) and wattles
  const op = st.open ? 0.45 : 0; g.fillStyle = '#f4b81c';
  g.beginPath(); g.moveTo(3.3, -6.3); g.lineTo(4.6, -6.0 - op * 0.4); g.lineTo(3.4, -5.75); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(3.35, -5.7); g.lineTo(4.35, -5.5 + op); g.lineTo(3.3, -5.25); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#d8231a'; g.beginPath(); g.ellipse(3.15, -4.8 + op * 0.4, 0.35, 0.65, 0.1, 0, 7); g.fill(); g.stroke();
  // eye
  g.fillStyle = '#fff'; g.beginPath(); g.arc(2.65, -6.1, 0.42, 0, 7); g.fill(); g.lineWidth = 0.1; g.stroke();
  if (st.dead) { g.strokeStyle = '#111'; g.lineWidth = 0.16; g.beginPath(); g.moveTo(2.35, -6.4); g.lineTo(2.95, -5.8); g.moveTo(2.95, -6.4); g.lineTo(2.35, -5.8); g.stroke(); }
  else { g.fillStyle = '#1a0f08'; g.beginPath(); g.arc(2.78, -6.1, 0.22, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(2.85, -6.2, 0.07, 0, 7); g.fill(); }
  g.restore();
}

// ======================================================================
/** C: { onCoins(n), toast(text), sound(on), onClose() } */
export function openVoiceHen(C) {
  if ($('henWrap')) return;
  const W = document.createElement('div'); W.id = 'henWrap';
  W.innerHTML = `<video id="henVid" playsinline muted autoplay></video><canvas id="henCv"></canvas>
    <div id="henHud"><div class="hMic"><i>🎤</i><b><s id="henLv"></s></b></div><div id="henTime">0.00</div><button id="henVoice" aria-label="voice">${voiceOn ? '🔊' : '🔇'}</button><button id="henX" aria-label="close">✕</button></div>
    <div id="henSub"></div><div id="henProg"><i>🐔</i><b>🏠</b></div>
    <div id="henTouch" class="hidden"><button id="henWalk">👣 ${tr('നടക്കൂ (അമർത്തിപ്പിടിക്കൂ)')}</button><button id="henJump">⬆️ ${tr('ചാടൂ')}</button></div>
    <div id="henAsk" class="hidden"></div><div id="henCard"></div>`;
  document.body.appendChild(W); document.body.classList.add('inHen'); C.sound?.(false);
  const cv = $('henCv'), vid = $('henVid'), pg = W.querySelector('#henProg i');
  let dpr = 1, VW = 100, sc = 1, oy = 0, BG = null;
  const fit = () => { dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); sc = Math.min(cv.height / 100, cv.width / 72); VW = cv.width / sc; oy = Math.min(cv.height - 100 * sc, cv.height * 0.74 - WATER * sc); BG = null; }; // a phone held upright still sees enough of the way ahead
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
    else if (an && performance.now() < micQuietUntil) { raw = 0; }
    else if (an) { an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; const rms = Math.sqrt(s / buf.length);
      if (calib) { calib.push(rms); if (calib.length > 40) { calib.sort((a, b) => a - b); floor = Math.max(0.006, calib[Math.floor(calib.length * 0.6)] * 1.4); calib = null; } }
      raw = clamp((rms - floor) / 0.085, 0, 1); } // tuned so a raised voice is enough to jump; soft talk stays a walk
    level += (raw - level) * Math.min(1, dt * (raw > level ? 18 : 6));
    const el = $('henLv'); if (el) el.style.width = (level * 100).toFixed(0) + '%';
  }

  // ---------- recording the run as a video (your face, the course and your voice) for reels ----------
  let rec = null, recChunks = [], recBlob = null, recOn = localStorage.getItem('nv_hen_rec') === '1';
  const canRec = () => !!(cv.captureStream && window.MediaRecorder);
  function recStart() {
    recBlob = null; if (!recOn || !canRec() || touchMode) return;
    try { const tracks = [...cv.captureStream(30).getVideoTracks(), ...(stream ? stream.getAudioTracks() : [])];
      const type = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported?.(t)) || '';
      rec = new MediaRecorder(new MediaStream(tracks), type ? { mimeType: type, videoBitsPerSecond: 5e6 } : undefined); recChunks = []; rec.ondataavailable = e => { if (e.data?.size) recChunks.push(e.data); }; rec.start(500); W.classList.add('rec');
    } catch { rec = null; }
  }
  function recStop() { return new Promise(res => { const r = rec; W.classList.remove('rec'); if (!r || r.state === 'inactive') { rec = null; return res(null); } r.onstop = () => { recBlob = recChunks.length ? new Blob(recChunks, { type: r.mimeType || 'video/mp4' }) : null; rec = null; res(recBlob); }; try { r.stop(); } catch { rec = null; res(null); } }); }
  async function shareRec() {
    if (!recBlob) return; const ext = /mp4/.test(recBlob.type) ? 'mp4' : 'webm'; const f = new File([recBlob], `kooval-kozhi-${Date.now()}.${ext}`, { type: recBlob.type });
    try { if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], title: tr('കൂവൽ കോഴി') }); return; } } catch (e) { if (e?.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }

  // ---------- game state ----------
  let L = null, lvl = 1, st = 'menu', t0 = 0, tNow = 0, hen = null, cam = 0, raf = 0, last = 0, grains = 0, fx = [], warnUntil = 0, noteAcc = 0, featherAcc = 0, loudSec = 0;
  const RR = Math.random;
  const burst = (k, x, y, n, o = {}) => { for (let i = 0; i < n; i++) fx.push({ k, x, y, t: 0, life: o.life || 0.8, vx: (o.vx || 0) + (RR() - 0.5) * (o.sx || 0), vy: (o.vy || 0) + (RR() - 0.5) * (o.sy || 0), gr: o.gr || 0, r: RR() * 6, s: RR(), c: o.c ? o.c[i % o.c.length] : '', ch: RR() < 0.5 ? '♪' : '♫' }); };
  function reset(n) {
    lvl = n; L = buildLevel(n); grains = 0; fx = []; cam = 0; tNow = 0; shake = 0;
    cam = -VW * 0.32; hen = { x: 0, y: 66, vx: 0, vy: 0, ground: L.plats[0], air: false, walk: 0, flap: false, dead: false, spin: 0, squash: 0, t: 0, coyote: 0 };
  }
  function platAt(x, yPrev, yNow) {
    for (const p of L.plats) { const px = p.kind === 'boat' ? p.cx : p.x; if (x > px - 1.2 && x < px + p.w + 1.2 && yPrev <= p.y + 0.3 && yNow >= p.y) return p; }
    return null;
  }
  function die(why) { if (hen.dead) return; hen.dead = true; shake = 1; hen.vy = -40; hen.why = why; beep(220, 0.4, 0.06, 'sawtooth', 90); if (navigator.vibrate) navigator.vibrate(120); setTimeout(() => endCard(false), 1100); }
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
      if (hen.air && hen.vy > 0) { const p = platAt(hen.x, yp, hen.y); if (p) { hen.y = p.y; hen.vy = 0; hen.air = false; hen.ground = p; hen.squash = 1; burst('dust', hen.x, hen.y - 0.3, 7, { sx: 14, vy: -2, sy: 3, life: 0.45 }); } }
      if (!hen.air) { const p = hen.ground; const px = p.kind === 'boat' ? p.cx : p.x; if (hen.x < px - 1.4 || hen.x > px + p.w + 1.4) { hen.air = true; hen.ground = null; } else hen.y = p.y; }
      hen.squash = Math.max(0, hen.squash - dt * 5);
      if (hen.y > WATER - 1) { burst('drop', hen.x, WATER, 16, { vy: -26, sy: 22, sx: 24, gr: 1, life: 0.9 }); burst('ring', hen.x, WATER + 0.5, 1, { life: 0.9 }); burst('feather', hen.x, hen.y - 4, 5, { sx: 10, vy: -8, sy: 6, life: 1.3, c: ['222,122,46', '40,80,60'] }); beep(160, 0.5, 0.06, 'sine', 60); die('water'); }
      // hazards
      for (const h of L.haz) {
        if (h.kind === 'thorn' && Math.abs(hen.x - h.x) < h.w / 2 + 0.7 && hen.y > h.y - 2.0) die('thorn');
        if (h.kind === 'crab') { const p = h.p; h.x += h.dir * h.sp * dt; const lo = h.lo ?? p.x + p.w * 0.4, hi = h.hi ?? p.x + p.w - 2; if (h.x < lo) { h.x = lo; h.dir = 1; } if (h.x > hi) { h.x = hi; h.dir = -1; } if (Math.abs(hen.x - h.x) < 2.0 && hen.y > h.y - 2.0) die('crab'); }
        if (h.kind === 'crow') { if (!h.on && !h.done && hen.x > h.trig) { h.on = true; h.x = hen.x + VW * 0.75 + 16; warnUntil = tNow + 2.2; beep(1200, 0.08, 0.03); beep(1500, 0.08, 0.03); }
          if (h.on) { h.x -= 24 * dt; h.yy = h.y + Math.sin(tNow * 4 + h.trig) * 4; if (h.x < hen.x - VW) { h.on = false; h.done = true; } if (Math.abs(hen.x - h.x) < 3 && Math.abs(hen.y - 3.6 - h.yy) < 3.2) die('crow'); } }
        if (h.kind === 'coconut') { if (!h.on && hen.x > h.trig - 18) { h.on = true; h.warn = 1.0; }
          if (h.on) { if (h.warn > 0) h.warn -= dt; else { h.vy += GRAV * 0.6 * dt; h.y += h.vy * dt; } const gy = (platAt(h.cx, -99, 99)?.y) || WATER; if (h.y > gy) { h.on = false; h.done = true; h.y = 999; burst(gy >= WATER ? 'drop' : 'dust', h.cx, gy, 8, { vy: -10, sy: 10, sx: 14, gr: gy >= WATER ? 1 : 0, life: 0.6 }); } if (Math.abs(hen.x - h.cx) < 2.4 && Math.abs(hen.y - 3.5 - h.y) < 3.2) die('coconut'); } }
      }
      for (const gr of L.grains) if (!gr.got && Math.abs(hen.x - gr.x) < 2.6 && Math.abs(hen.y - 3.5 - gr.y) < 3.6) { gr.got = true; grains++; beep(1320, 0.07, 0.03, 'sine', 1760); burst('plus', gr.x, gr.y, 1, { vy: -6, life: 1 }); burst('spark', gr.x, gr.y, 10, { sx: 22, sy: 22, life: 0.5 }); }
      if (hen.x >= L.finish && !hen.air) win();
    } else { hen.vy += GRAV * dt; hen.y += hen.vy * dt; hen.spin += dt * 8; }
    if (!hen.dead) { if (level > 0.45) loudSec += dt;
      noteAcc += dt * (level > 0.16 ? 2 + level * 12 : 0); while (noteAcc > 1) { noteAcc--; burst('note', hen.x + 5.2, hen.y - 8, 1, { vx: -2 - RR() * 5, vy: -9 - RR() * 6, sx: 3, life: 1.1 }); }
      if (hen.flap) { featherAcc += dt * 7; while (featherAcc > 1) { featherAcc--; burst('feather', hen.x - 1, hen.y - 3.5, 1, { vx: -6, vy: 3, sx: 4, sy: 3, life: 1.1, c: ['200,96,36', '246,200,106'] }); } } }
    cam += (hen.x - VW * 0.32 - cam) * Math.min(1, dt * 6); shake = Math.max(0, shake - dt * 2.5);
    for (const f of fx) { f.t += dt; if (f.gr) f.vy += GRAV * 0.5 * dt; f.x += f.vx * dt; f.y += f.vy * dt; if (f.k === 'feather') { f.vx *= 0.98; f.vy = Math.min(f.vy, 4); } } fx = fx.filter(f => f.t < f.life); if (fx.length > 260) fx.splice(0, fx.length - 260);
  }

  // ---------- drawing ----------
  const X = x => (x - cam) * sc, Y = y => oy + y * sc;
  // each level has its own light: morning mist, bright afternoon, sunset when the crows come home
  const LOOK = {
    1: { sky: ['#5aaee8', '#a6d6f2', '#fde6c0'], sun: [0.2, 0.3, '#fff4d0', 0.05], hills: ['#a6c3c2', '#73a090'], palms: '#3d6b45', field: ['#b2da62', '#5d9a2c'], water: ['#4f9ea3', '#1d4e5a'], glint: 'rgba(255,248,220,', bird: 'egret' },
    2: { sky: ['#2a88dc', '#74c0f0', '#e4f4fb'], sun: [0.82, 0.12, '#fffbe8', 0.045], hills: ['#86ad97', '#4c875c'], palms: '#2c6634', field: ['#a2d24e', '#4a8c22'], water: ['#2f8e98', '#134656'], glint: 'rgba(255,255,255,', bird: 'kite' },
    3: { sky: ['#262a66', '#c65a76', '#ffbb6a'], sun: [0.68, 0.44, '#ffd07a', 0.085], hills: ['#76557e', '#46375f'], palms: '#2b2242', field: ['#a49a3e', '#5a5522'], water: ['#8a5c78', '#271f43'], glint: 'rgba(255,200,120,', bird: 'crow', tint: 'rgba(255,130,60,0.08)', flies: true },
  };
  // BG: painted once per size/level, then just slid across
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return [c, c.getContext('2d')]; };
  function paintBG() {
    const w = cv.width, h = cv.height, P = LOOK[lvl] || LOOK[1], key = w + 'x' + h + ':' + lvl; if (BG?.key === key) return BG;
    const hor = Y(62);
    // sky + sun glow
    const [sk, s] = mk(w, Math.ceil(Y(86)));
    const gr = s.createLinearGradient(0, 0, 0, hor); gr.addColorStop(0, P.sky[0]); gr.addColorStop(0.62, P.sky[1]); gr.addColorStop(1, P.sky[2]); s.fillStyle = gr; s.fillRect(0, 0, w, sk.height);
    const [sx, sy, sc2, sr] = P.sun; const cx = w * sx, cy = h * sy * (lvl === 3 ? 1 : 1), R = h * sr;
    const glow = s.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 7); glow.addColorStop(0, lvl === 3 ? 'rgba(255,170,90,0.6)' : 'rgba(255,240,200,0.55)'); glow.addColorStop(1, lvl === 3 ? 'rgba(255,170,90,0)' : 'rgba(255,240,200,0)'); s.fillStyle = glow; s.fillRect(0, 0, w, sk.height);
    s.fillStyle = sc2; s.beginPath(); s.arc(cx, cy, R, 0, 7); s.fill();
    // a tile that repeats seamlessly: every wiggle fits a whole number of times in its width
    const T = Math.ceil(Math.max(w, h) * 1.6);
    const ridge = (col, base, amp, seed, mist) => { const [c, t] = mk(T, Math.ceil(base + 4)); t.fillStyle = col; t.beginPath(); t.moveTo(0, base + 4);
      for (let i = 0; i <= 160; i++) { const u = i / 160, a = u * Math.PI * 2; t.lineTo(u * T, base - amp * (0.55 + 0.25 * Math.sin(a * 2 + seed) + 0.15 * Math.sin(a * 5 + seed * 2) + 0.05 * Math.sin(a * 13 + seed))); }
      t.lineTo(T, base + 4); t.closePath(); t.fill();
      if (mist) { const m = t.createLinearGradient(0, base - amp * 0.5, 0, base); m.addColorStop(0, 'rgba(255,255,255,0)'); m.addColorStop(1, mist); t.fillStyle = m; t.globalCompositeOperation = 'source-atop'; t.fillRect(0, 0, T, base + 4); }
      return c; };
    const far = ridge(P.hills[0], hor, sc * 24, 1.3, 'rgba(255,255,255,0.55)'), near = ridge(P.hills[1], hor, sc * 14, 4.1, 'rgba(255,255,255,0.35)');
    // a line of coconut palms on the far bund
    const [pl, p] = mk(T, Math.ceil(hor + 2)); p.fillStyle = p.strokeStyle = P.palms; let r = 7;
    const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
    for (let i = 0; i < 26; i++) { const x = rnd() * T, hh = sc * (7 + rnd() * 7), lean = (rnd() - 0.5) * sc * 3; p.lineWidth = sc * 0.45; p.beginPath(); p.moveTo(x, hor); p.quadraticCurveTo(x + lean, hor - hh * 0.5, x + lean * 1.4, hor - hh); p.stroke();
      p.lineWidth = sc * 0.35; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.55; p.beginPath(); p.moveTo(x + lean * 1.4, hor - hh); p.quadraticCurveTo(x + lean * 1.4 + Math.cos(a) * sc * 2.4, hor - hh + Math.sin(a) * sc * 2.4, x + lean * 1.4 + Math.cos(a) * sc * 4, hor - hh + sc * 1.6); p.stroke(); } }
    p.fillRect(0, hor - sc * 1.2, T, sc * 1.4);
    // the paddy field: rows of young paddy, getting bigger towards you
    const top = Y(60), bot = Y(86); const [fd, f] = mk(T, Math.ceil(bot - top)); const fg = f.createLinearGradient(0, 0, 0, fd.height); fg.addColorStop(0, P.field[0]); fg.addColorStop(1, P.field[1]); f.fillStyle = fg; f.fillRect(0, 0, T, fd.height);
    for (let row = 0; row < 16; row++) { const yy = (row / 16) ** 1.5 * fd.height + sc * 0.6, sz = sc * (0.5 + row / 16 * 1.8); f.strokeStyle = `rgba(30,70,15,${0.18 + row / 16 * 0.2})`; f.lineWidth = Math.max(1, sz * 0.25);
      const step = sz * 2.2; for (let x = (row % 2) * step / 2; x < T; x += step) { f.beginPath(); f.moveTo(x, yy); f.lineTo(x - sz * 0.5, yy - sz * 1.6); f.moveTo(x, yy); f.lineTo(x + sz * 0.1, yy - sz * 1.9); f.moveTo(x, yy); f.lineTo(x + sz * 0.6, yy - sz * 1.5); f.stroke(); } }
    f.fillStyle = 'rgba(255,255,255,0.10)'; for (let i = 0; i < 6; i++) { f.fillRect(0, (i / 6) ** 1.5 * fd.height, T, Math.max(1, sc * 0.15)); }
    // vignette (and the sunset's warm cast)
    const [vg, v] = mk(w, h); const vr = v.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.35, w / 2, h * 0.5, Math.max(w, h) * 0.8); vr.addColorStop(0, 'rgba(0,0,0,0)'); vr.addColorStop(1, 'rgba(0,0,0,0.32)'); v.fillStyle = vr; v.fillRect(0, 0, w, h); if (P.tint) { v.fillStyle = P.tint; v.fillRect(0, 0, w, h); }
    // one fluffy cloud, drawn once
    const [cl, c] = mk(Math.ceil(h * 0.22), Math.ceil(h * 0.1)); const cr = cl.height * 0.34; c.fillStyle = lvl === 3 ? 'rgba(255,190,170,0.85)' : 'rgba(255,255,255,0.92)'; for (const [a, b, k] of [[0.3, 0.62, 0.9], [0.5, 0.45, 1.25], [0.7, 0.6, 0.95], [0.85, 0.7, 0.6], [0.15, 0.72, 0.6]]) { c.beginPath(); c.arc(a * cl.width, b * cl.height, cr * k, 0, 7); c.fill(); }
    BG = { key, P, sk, far, near, pl, fd, top, T, vg, cl }; return BG;
  }
  const slide = (img, k, y) => { const T = img.width, off = -(((cam * sc * k) % T) + T) % T; for (let x = off; x < cv.width; x += T) g.drawImage(img, x, y); };
  let shake = 0, banner = 0;
  function draw() {
    const w = cv.width, h = cv.height; g.setTransform(1, 0, 0, 1, 0, 0); const B = paintBG(), P = B.P;
    if (shake > 0) g.translate((Math.random() - 0.5) * sc * 2 * shake, (Math.random() - 0.5) * sc * 2 * shake);
    const cam0 = cam; const selfieOn = selfie && micOk && vid.videoWidth;
    if (selfieOn) { // your own face behind the course, like a mirror
      g.save(); g.translate(w, 0); g.scale(-1, 1); const vr = vid.videoWidth / vid.videoHeight, cr = w / h; let dw = w, dh = h; if (vr > cr) dw = h * vr; else dh = w / vr; g.drawImage(vid, (w - dw) / 2, (h - dh) / 2, dw, dh); g.restore();
      const sh = g.createLinearGradient(0, h * 0.45, 0, h); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.35)'); g.fillStyle = sh; g.fillRect(0, 0, w, h);
    } else {
      g.drawImage(B.sk, 0, 0);
      // clouds and birds drifting
      for (let i = 0; i < 4; i++) { const cw = B.cl.width, span = w + cw * 2, cx = ((i * span * 0.29 - cam * sc * 0.05 - tNow * sc * 0.6 * (1 + i * 0.3)) % span + span) % span - cw; g.globalAlpha = 0.75 + (i % 2) * 0.25; g.drawImage(B.cl, cx, h * (0.07 + (i % 3) * 0.06), cw * (0.7 + (i % 3) * 0.2), B.cl.height * (0.7 + (i % 3) * 0.2)); }
      g.globalAlpha = 1;
      slide(B.far, 0.1, 0); slide(B.near, 0.2, 0); slide(B.pl, 0.32, 0);
      for (let i = 0; i < 3; i++) { const span = w + sc * 40, bx = ((i * span * 0.37 - tNow * sc * (3 + i)) % span + span) % span - sc * 20, by = h * (0.18 + i * 0.05) + Math.sin(tNow * 1.3 + i) * sc; const fl = Math.sin(tNow * 7 + i * 2) * sc * 0.9;
        g.strokeStyle = P.bird === 'egret' ? 'rgba(255,255,255,0.95)' : P.bird === 'kite' ? 'rgba(80,50,30,0.8)' : 'rgba(20,15,30,0.85)'; g.lineWidth = sc * 0.35; g.beginPath(); g.moveTo(bx - sc * 1.6, by - fl); g.quadraticCurveTo(bx - sc * 0.6, by - sc * 0.6, bx, by); g.quadraticCurveTo(bx + sc * 0.6, by - sc * 0.6, bx + sc * 1.6, by - fl); g.stroke(); }
      slide(B.fd, 0.6, B.top);
      if (P.flies) for (let i = 0; i < 18; i++) { const span = VW + 20, fx0 = ((i * 13.7 - cam * 0.6) % span + span) % span - 10, fy = 64 + (i * 5.3 % 14) + Math.sin(tNow * 1.7 + i) * 1.5; const a = 0.4 + 0.6 * Math.abs(Math.sin(tNow * 2.3 + i * 1.7)); g.fillStyle = `rgba(255,240,140,${a})`; g.beginPath(); g.arc(fx0 * sc, Y(fy), sc * 0.28, 0, 7); g.fill(); g.fillStyle = `rgba(255,240,140,${a * 0.18})`; g.beginPath(); g.arc(fx0 * sc, Y(fy), sc * 1.1, 0, 7); g.fill(); }
    }
    // coconut palms by the course, with their shadow on the field
    for (const p of L.palms) { const x = X(p.x); if (x < -h * 0.3 || x > w + h * 0.3) continue; const top = p.y - p.h, tx = x + sc * 1.5;
      const tk = g.createLinearGradient(x - sc, 0, x + sc * 2, 0); tk.addColorStop(0, '#6d5136'); tk.addColorStop(1, '#a8845a'); g.strokeStyle = tk; g.lineWidth = sc * 1.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, Y(p.y)); g.quadraticCurveTo(x + sc * 3, Y(p.y - p.h * 0.5), tx, Y(top)); g.stroke();
      g.strokeStyle = 'rgba(60,40,20,0.35)'; g.lineWidth = sc * 0.18; for (let k = 2; k < p.h - 1; k += 1.6) { const u = k / p.h, xx = x + (tx - x) * u + sc * 3 * 2 * u * (1 - u) * 0.9; g.beginPath(); g.moveTo(xx - sc * 0.55, Y(p.y - k)); g.lineTo(xx + sc * 0.55, Y(p.y - k - 0.3)); g.stroke(); }
      const sw = Math.sin(tNow * 1.4 + p.x) * 0.08;
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.42 + sw, L2 = sc * (8 + (k % 2) * 2); g.strokeStyle = k % 2 ? '#2f7a2c' : '#3f9a34'; g.lineWidth = sc * 0.75; g.beginPath(); g.moveTo(tx, Y(top)); g.quadraticCurveTo(tx + Math.cos(a) * L2 * 0.55, Y(top) + Math.sin(a) * L2 * 0.55, tx + Math.cos(a) * L2, Y(top) + sc * 3.2 + Math.abs(Math.cos(a)) * sc); g.stroke(); }
      g.fillStyle = '#7a9a2c'; for (const k of [-0.9, 0, 0.9]) { g.beginPath(); g.arc(tx + sc * k, Y(top + 1.3 + Math.abs(k) * 0.3), sc * 0.85, 0, 7); g.fill(); } }
    // the canal: deep water, the sun's glitter, reflections, ripples and lilies
    const wy = Y(WATER); const wg = g.createLinearGradient(0, wy, 0, h); wg.addColorStop(0, P.water[0]); wg.addColorStop(1, P.water[1]); g.fillStyle = wg; g.fillRect(-sc * 4, wy, w + sc * 8, h - wy + sc * 4);
    for (const p of L.plats) { const px = p.kind === 'boat' ? p.cx : p.x; const x0 = X(px), x1 = X(px + p.w); if (x1 < 0 || x0 > w) continue; const rg = g.createLinearGradient(0, wy, 0, wy + sc * 9); rg.addColorStop(0, p.kind === 'bund' ? 'rgba(60,35,15,0.45)' : 'rgba(50,30,10,0.35)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(x0, wy, x1 - x0, sc * 9); }
    if (!selfieOn) { const sxp = w * P.sun[0]; for (let i = 0; i < 14; i++) { const yy = wy + sc * (1.5 + i * 1.1), ww = sc * (2 + Math.sin(tNow * 3 + i * 1.7) * 1.2 + i * 0.25), xx = sxp + Math.sin(i * 2.1 + tNow * 1.5) * sc * 2; g.fillStyle = P.glint + (0.55 - i * 0.03) + ')'; g.fillRect(xx - ww, yy, ww * 2, Math.max(1, sc * 0.3)); } }
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = sc * 0.35; g.beginPath(); for (let xx = 0; xx <= w; xx += sc * 2) { const wx = xx / sc + cam; g.lineTo(xx, wy + Math.sin(wx * 0.5 + tNow * 3) * sc * 0.5); } g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.16)'; for (let r = 0; r < 3; r++) { g.beginPath(); for (let xx = 0; xx <= w; xx += sc * 3) { const wx = xx / sc + cam * (0.9 - r * 0.1); g.lineTo(xx, wy + sc * (4 + r * 4) + Math.sin(wx * 0.3 + tNow * (2 - r * 0.4) + r) * sc * 0.6); } g.stroke(); }
    for (let i = 0; i < 9; i++) { const lx = ((i * 37 - cam) % (VW + 30) + VW + 30) % (VW + 30) - 15, ly = wy + sc * (6 + (i % 3) * 3.5) + Math.sin(tNow * 1.5 + i) * sc * 0.3; g.fillStyle = '#2f7f34'; g.beginPath(); g.ellipse(lx * sc, ly, sc * 2, sc * 0.8, 0, 0.35, Math.PI * 2); g.lineTo(lx * sc, ly); g.fill(); g.fillStyle = '#4fae46'; g.beginPath(); g.ellipse(lx * sc - sc * 0.3, ly - sc * 0.15, sc * 1.2, sc * 0.4, 0, 0, 7); g.fill(); if (i % 3 === 0) { g.fillStyle = '#f7b3cc'; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; g.beginPath(); g.ellipse(lx * sc + sc * 0.6 + Math.cos(a) * sc * 0.4, ly - sc * 0.7 + Math.sin(a) * sc * 0.25, sc * 0.35, sc * 0.2, a, 0, 7); g.fill(); } g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(lx * sc + sc * 0.6, ly - sc * 0.7, sc * 0.18, 0, 7); g.fill(); } }
    // platforms
    for (const p of L.plats) {
      const px = p.kind === 'boat' ? p.cx : p.x; const x0 = X(px), x1 = X(px + p.w); if (x1 < 0 || x0 > w) continue; const y = Y(p.y);
      if (p.kind === 'bund') { // paddy bund: grass top, layers of wet earth down into the water, foam where it meets the canal
        const mg = g.createLinearGradient(0, y, 0, wy); mg.addColorStop(0, '#93603a'); mg.addColorStop(0.55, '#6f4426'); mg.addColorStop(1, '#4a2c16'); g.fillStyle = mg; g.strokeStyle = 'rgba(40,20,8,0.7)'; g.lineWidth = Math.max(1, sc * 0.2);
        g.beginPath(); g.moveTo(x0 + sc, y); g.lineTo(x1 - sc, y); g.lineTo(x1 + sc * 0.6, wy + sc); g.lineTo(x0 - sc * 0.6, wy + sc); g.closePath(); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(40,20,8,0.28)'; g.lineWidth = sc * 0.3; for (let k = 1; k < 4; k++) { const yy = y + (wy - y) * k / 4; g.beginPath(); g.moveTo(x0 + sc * (1 - k * 0.4), yy); for (let xx = x0; xx < x1; xx += sc * 2) g.lineTo(xx + sc, yy + Math.sin(xx / sc + k * 3) * sc * 0.3); g.stroke(); }
        g.fillStyle = 'rgba(200,170,130,0.35)'; for (let xx = x0 + sc * 2; xx < x1 - sc * 2; xx += sc * 3.7) { const yy = y + ((xx / sc * 7.3) % ((wy - y) / sc - 2)) * sc + sc; g.beginPath(); g.ellipse(xx, yy, sc * 0.5, sc * 0.3, 0, 0, 7); g.fill(); }
        const gg = g.createLinearGradient(0, y - sc * 1.4, 0, y + sc * 1.2); gg.addColorStop(0, '#7ad254'); gg.addColorStop(1, '#3f9230'); g.fillStyle = gg; g.beginPath(); g.roundRect ? g.roundRect(x0, y - sc * 1.2, x1 - x0, sc * 2.4, sc * 1) : g.rect(x0, y - sc * 1.2, x1 - x0, sc * 2.4); g.fill(); g.strokeStyle = 'rgba(30,70,15,0.6)'; g.lineWidth = Math.max(1, sc * 0.18); g.stroke();
        for (let xx = x0 + sc * 0.6; xx < x1 - sc * 0.6; xx += sc * 1.3) { const sw = Math.sin(tNow * 2.2 + xx / sc * 0.7) * sc * 0.25; g.fillStyle = (xx / sc | 0) % 2 ? '#8fe05e' : '#5cb83f'; g.beginPath(); g.moveTo(xx, y - sc * 1.0); g.lineTo(xx + sc * 0.35 + sw, y - sc * 2.5); g.lineTo(xx + sc * 0.75, y - sc * 1.0); g.fill(); }
        for (let xx = x0 + sc * 3; xx < x1 - sc * 2; xx += sc * 7.3) { g.fillStyle = (xx / sc | 0) % 3 ? '#fff6a8' : '#ffffff'; g.beginPath(); g.arc(xx, y - sc * 1.5, sc * 0.3, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(255,255,255,0.55)'; for (const ex of [x0 - sc * 0.6, x1 + sc * 0.6]) { g.beginPath(); g.ellipse(ex, wy + sc * 0.6, sc * (1.4 + Math.sin(tNow * 3 + ex) * 0.3), sc * 0.35, 0, 0, 7); g.fill(); }
      } else if (p.kind === 'log') { // coconut trunk bridge on two posts
        g.fillStyle = '#5b3d24'; for (const xx of [x0 + sc, x1 - sc * 2]) { g.fillRect(xx, y, sc, wy - y + sc); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(xx + sc * 0.5, wy + sc * 0.5, sc * 1.1, sc * 0.3, 0, 0, 7); g.fill(); g.fillStyle = '#5b3d24'; }
        const lg = g.createLinearGradient(0, y - sc * 1.3, 0, y + sc * 0.6); lg.addColorStop(0, '#c09a68'); lg.addColorStop(0.5, '#8a6440'); lg.addColorStop(1, '#5b3d24'); g.fillStyle = lg; g.strokeStyle = 'rgba(40,20,8,0.7)'; g.lineWidth = Math.max(1, sc * 0.18); g.beginPath(); g.roundRect ? g.roundRect(x0, y - sc * 1.2, x1 - x0, sc * 1.8, sc * 0.9) : g.rect(x0, y - sc * 1.2, x1 - x0, sc * 1.8); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(60,35,15,0.5)'; g.lineWidth = sc * 0.2; for (let xx = x0 + sc; xx < x1; xx += sc * 1.4) { g.beginPath(); g.moveTo(xx, y - sc * 1.2); g.quadraticCurveTo(xx + sc * 0.5, y - sc * 0.3, xx + sc * 0.3, y + sc * 0.6); g.stroke(); }
        g.fillStyle = '#d9b583'; g.beginPath(); g.ellipse(x1 - sc * 0.2, y - sc * 0.3, sc * 0.45, sc * 0.9, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(90,55,25,0.8)'; g.lineWidth = sc * 0.12; g.beginPath(); g.ellipse(x1 - sc * 0.2, y - sc * 0.3, sc * 0.22, sc * 0.45, 0, 0, 7); g.stroke();
      } else { // vallam: a small wooden country boat rocking on the canal
        const rock = Math.sin(tNow * 2 + p.ph) * sc * 0.4; g.save(); g.translate((x0 + x1) / 2, y); g.rotate(rock / sc * 0.04);
        const half = (x1 - x0) / 2; const bgd = g.createLinearGradient(0, -sc, 0, sc * 3.5); bgd.addColorStop(0, '#7a5230'); bgd.addColorStop(1, '#3e2612'); g.fillStyle = bgd; g.strokeStyle = 'rgba(30,15,5,0.8)'; g.lineWidth = Math.max(1, sc * 0.2);
        g.beginPath(); g.moveTo(-half - sc * 2.4, -sc * 1.6); g.quadraticCurveTo(-half, sc * 3.6, 0, sc * 3.6); g.quadraticCurveTo(half, sc * 3.6, half + sc * 2.4, -sc * 1.6); g.lineTo(half, -sc * 0.1); g.lineTo(-half, -sc * 0.1); g.closePath(); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(255,220,170,0.25)'; g.lineWidth = sc * 0.18; for (const k of [0.8, 1.8, 2.7]) { g.beginPath(); g.moveTo(-half - sc * (1.5 - k * 0.4), sc * (k - 1)); g.quadraticCurveTo(0, sc * (k + 1.2), half + sc * (1.5 - k * 0.4), sc * (k - 1)); g.stroke(); }
        g.fillStyle = '#1d5fa8'; g.fillRect(-half, -sc * 0.45, half * 2, sc * 0.5); g.fillStyle = '#f2c230'; g.fillRect(-half, -sc * 0.45, half * 2, sc * 0.12); g.restore();
        g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse((x0 + x1) / 2, wy + sc * 0.5, half + sc * 2, sc * 0.4, 0, 0, 7); g.fill();
      }
    }
    // finish: a hen coop with the chicks waiting, a mother hen and a little flag
    { const x = X(L.finish), y = Y(66); g.strokeStyle = 'rgba(40,20,8,0.8)'; g.lineWidth = Math.max(1, sc * 0.2);
      const cw = g.createLinearGradient(0, y - sc * 7, 0, y); cw.addColorStop(0, '#e0b770'); cw.addColorStop(1, '#a87d3a'); g.fillStyle = cw; g.fillRect(x - sc * 2, y - sc * 7, sc * 8, sc * 7); g.strokeRect(x - sc * 2, y - sc * 7, sc * 8, sc * 7);
      g.strokeStyle = 'rgba(90,60,25,0.5)'; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x - sc * 2, y - sc * 7 + k * sc * 1.75); g.lineTo(x + sc * 6, y - sc * 7 + k * sc * 1.75); g.stroke(); }
      g.fillStyle = '#b4472b'; g.strokeStyle = 'rgba(40,20,8,0.8)'; g.beginPath(); g.moveTo(x - sc * 3.4, y - sc * 6.8); g.lineTo(x + sc * 2, y - sc * 11.2); g.lineTo(x + sc * 7.4, y - sc * 6.8); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#2b1d10'; g.fillRect(x + sc * 0.5, y - sc * 4.5, sc * 3, sc * 4.5);
      for (let i = 0; i < 4; i++) { const cx = x + sc * (7.5 + i * 1.8), cy = y - sc * 0.9 - Math.abs(Math.sin(tNow * 6 + i)) * sc * 0.6; g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(cx, cy, sc * 0.9, 0, 7); g.fill(); g.fillStyle = '#f29d1b'; g.beginPath(); g.moveTo(cx + sc * 0.8, cy - sc * 0.2); g.lineTo(cx + sc * 1.4, cy); g.lineTo(cx + sc * 0.8, cy + sc * 0.2); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(cx + sc * 0.35, cy - sc * 0.25, sc * 0.14, 0, 7); g.fill(); }
      g.strokeStyle = '#555'; g.lineWidth = sc * 0.3; g.beginPath(); g.moveTo(x - sc * 4, y); g.lineTo(x - sc * 4, y - sc * 10); g.stroke();
      const wave = k => Math.sin(tNow * 6 - k * 0.9) * sc * 0.35; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { g.fillStyle = (r + c) % 2 ? '#111' : '#fff'; g.fillRect(x - sc * 4 + c * sc, y - sc * 10 + r * sc + wave(c), sc, sc); } }
    // grains of paddy to collect: a little glow so they read on any background
    for (const gr of L.grains) { if (gr.got) continue; const x = X(gr.x), y = Y(gr.y + Math.sin(tNow * 3 + gr.x) * 0.6); const gl = g.createRadialGradient(x, y, 0, x, y, sc * 2.6); gl.addColorStop(0, 'rgba(255,230,120,0.55)'); gl.addColorStop(1, 'rgba(255,230,120,0)'); g.fillStyle = gl; g.fillRect(x - sc * 2.6, y - sc * 2.6, sc * 5.2, sc * 5.2);
      g.save(); g.translate(x, y); g.rotate(0.5 + Math.sin(tNow * 2 + gr.x) * 0.2); const gg = g.createLinearGradient(-sc, 0, sc, 0); gg.addColorStop(0, '#ffe27a'); gg.addColorStop(1, '#d49a18'); g.fillStyle = gg; g.strokeStyle = '#8a6208'; g.lineWidth = Math.max(1, sc * 0.18); g.beginPath(); g.ellipse(0, 0, sc * 0.8, sc * 1.35, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = 'rgba(140,100,10,0.6)'; g.beginPath(); g.moveTo(0, -sc * 1.2); g.lineTo(0, sc * 1.2); g.stroke(); g.restore(); }
    // hazards
    for (const hz of L.haz) {
      if (hz.kind === 'thorn') { const x = X(hz.x), y = Y(hz.y); // a screwpine (kaitha) clump: long spiky blades
        for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.3, L2 = sc * (4.8 - Math.abs(k) * 0.4); g.fillStyle = k % 2 ? '#3d7a2c' : '#2c5f22'; g.strokeStyle = 'rgba(20,40,10,0.8)'; g.lineWidth = Math.max(1, sc * 0.12); g.beginPath(); g.moveTo(x - sc * 0.4, y); g.lineTo(x + Math.cos(a) * L2, y + Math.sin(a) * L2); g.lineTo(x + sc * 0.4, y); g.closePath(); g.fill(); g.stroke();
          g.strokeStyle = '#efe6c4'; g.lineWidth = Math.max(1, sc * 0.1); for (let t = 0.35; t < 0.95; t += 0.2) { const px = x + Math.cos(a) * L2 * t, py = y + Math.sin(a) * L2 * t; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a + 1.3) * sc * 0.35, py + Math.sin(a + 1.3) * sc * 0.35); g.stroke(); } } }
      if (hz.kind === 'crab') { const x = X(hz.x), y = Y(hz.y), wk = Math.sin(tNow * 14) * sc * 0.25; g.strokeStyle = '#a8301b'; g.lineWidth = Math.max(1, sc * 0.28);
        for (const k of [-1, 1]) for (let l = 0; l < 3; l++) { g.beginPath(); g.moveTo(x + k * sc * (0.5 + l * 0.45), y - sc * 0.6); g.lineTo(x + k * sc * (1.3 + l * 0.6), y - sc * 0.9 + (l % 2 ? wk : -wk)); g.lineTo(x + k * sc * (1.6 + l * 0.6), y); g.stroke(); }
        const cbg = g.createRadialGradient(x - sc * 0.4, y - sc * 1.5, 0, x, y - sc * 1, sc * 2); cbg.addColorStop(0, '#ff7a52'); cbg.addColorStop(1, '#c2361e'); g.fillStyle = cbg; g.strokeStyle = 'rgba(60,10,5,0.8)'; g.lineWidth = Math.max(1, sc * 0.16); g.beginPath(); g.ellipse(x, y - sc * 1, sc * 1.8, sc * 1.1, 0, 0, 7); g.fill(); g.stroke();
        for (const k of [-1, 1]) { const pinch = Math.abs(Math.sin(tNow * 8)) * 0.5; g.fillStyle = '#e04a2b'; g.beginPath(); g.ellipse(x + k * sc * 2.6, y - sc * 2.2, sc * 0.8, sc * 0.55, k * (0.5 + pinch), 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#a8301b'; g.lineWidth = Math.max(1, sc * 0.25); g.beginPath(); g.moveTo(x + k * sc * 1.4, y - sc * 1.3); g.lineTo(x + k * sc * 2.2, y - sc * 2); g.stroke(); g.strokeStyle = 'rgba(60,10,5,0.8)'; g.lineWidth = Math.max(1, sc * 0.16); }
        for (const k of [-0.5, 0.5]) { g.strokeStyle = '#7a200f'; g.lineWidth = Math.max(1, sc * 0.15); g.beginPath(); g.moveTo(x + k * sc, y - sc * 1.8); g.lineTo(x + k * sc, y - sc * 2.4); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + k * sc, y - sc * 2.5, sc * 0.3, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(x + k * sc + hz.dir * sc * 0.08, y - sc * 2.5, sc * 0.16, 0, 7); g.fill(); } }
      if (hz.kind === 'crow' && hz.on) { const x = X(hz.x), y = Y(hz.yy); const fl = Math.sin(tNow * 16) * sc * 2;
        g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.ellipse(x, Y(66), sc * 2, sc * 0.4, 0, 0, 7); g.fill();
        g.fillStyle = '#17171c'; g.strokeStyle = 'rgba(0,0,0,0.9)'; g.lineWidth = Math.max(1, sc * 0.12); g.beginPath(); g.ellipse(x, y, sc * 2.3, sc * 1.15, 0, 0, 7); g.fill();
        g.beginPath(); g.moveTo(x + sc * 2, y - sc * 0.2); g.lineTo(x + sc * 3.8, y - sc * 0.8); g.lineTo(x + sc * 3.6, y + sc * 0.5); g.closePath(); g.fill();
        g.fillStyle = '#2a2a33'; g.beginPath(); g.moveTo(x - sc * 0.6, y - sc * 0.2); g.lineTo(x + sc * 0.4, y - sc * 0.5 - fl); g.lineTo(x + sc * 2.0, y - sc * 0.2 - fl * 0.6); g.lineTo(x + sc * 1.4, y + sc * 0.2); g.closePath(); g.fill();
        g.fillStyle = '#4a4a55'; g.beginPath(); g.arc(x - sc * 2.1, y - sc * 0.4, sc * 0.95, 0, 7); g.fill(); g.fillStyle = '#26262c'; g.beginPath(); g.moveTo(x - sc * 2.8, y - sc * 0.6); g.lineTo(x - sc * 4.3, y - sc * 0.25); g.lineTo(x - sc * 2.8, y + sc * 0.05); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(x - sc * 2.3, y - sc * 0.65, sc * 0.26, 0, 7); g.fill(); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(x - sc * 2.35, y - sc * 0.65, sc * 0.12, 0, 7); g.fill(); }
      if (hz.kind === 'coconut' && hz.on) { const x = X(hz.cx); if (hz.warn > 0) { const gy = Y((platAt(hz.cx, -99, 99)?.y) || WATER); g.fillStyle = `rgba(0,0,0,${0.15 + (1 - hz.warn) * 0.35})`; g.beginPath(); g.ellipse(x, gy, sc * (1 + (1 - hz.warn) * 1.6), sc * 0.5, 0, 0, 7); g.fill(); }
        else { const cy = Y(hz.y); const cg = g.createRadialGradient(x - sc * 0.5, cy - sc * 0.5, 0, x, cy, sc * 1.7); cg.addColorStop(0, '#a8c64a'); cg.addColorStop(1, '#4f6e1e'); g.fillStyle = cg; g.strokeStyle = 'rgba(20,35,5,0.8)'; g.lineWidth = Math.max(1, sc * 0.15); g.beginPath(); g.ellipse(x, cy, sc * 1.5, sc * 1.7, hz.vy * 0.01, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#6d5a2e'; g.beginPath(); g.arc(x, cy - sc * 1.5, sc * 0.35, 0, 7); g.fill(); } }
    }
    // the rooster, with a soft shadow on whatever is under her
    if (!hen.dead) { const below = platAt(hen.x, -99, 99) ? Math.min(...L.plats.filter(p => { const px = p.kind === 'boat' ? p.cx : p.x; return hen.x > px - 1.2 && hen.x < px + p.w + 1.2 && p.y >= hen.y - 0.5; }).map(p => p.y)) : WATER; if (isFinite(below)) { const hgt = Math.max(0, below - hen.y), a = Math.max(0, 0.35 - hgt * 0.012); g.fillStyle = `rgba(0,0,0,${a})`; g.beginPath(); g.ellipse(X(hen.x), Y(below), sc * Math.max(1.2, 3.2 - hgt * 0.05), sc * 0.55, 0, 0, 7); g.fill(); } }
    if (st === 'play') hen.open = !hen.dead && level > 0.45;
    drawHen(g, X(hen.x), Y(hen.y), sc * 1.2, hen);
    if (!hen.dead && ((level > 0.7 && st === 'play') || (st === 'menu' && hen.open))) { g.font = `800 ${sc * 3}px "Anek Malayalam", sans-serif`; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = sc * 0.6; g.lineJoin = 'round'; const t = tr('കൊക്കരക്കോ!'); g.strokeText(t, X(hen.x) + sc * 4, Y(hen.y - 10)); g.fillText(t, X(hen.x) + sc * 4, Y(hen.y - 10)); }
    // particles
    for (const f of fx) { const a = Math.max(0, 1 - f.t / f.life), x = X(f.x), y = Y(f.y);
      if (f.k === 'note') { g.font = `800 ${sc * (2.8 + f.s * 1.2)}px sans-serif`; g.fillStyle = `rgba(255,255,255,${a})`; g.strokeStyle = `rgba(40,30,20,${a * 0.7})`; g.lineWidth = sc * 0.45; g.strokeText(f.ch, x, y); g.fillText(f.ch, x, y); }
      else if (f.k === 'dust') { g.fillStyle = `rgba(230,210,180,${a * 0.7})`; g.beginPath(); g.arc(x, y, sc * (0.5 + f.t * 3), 0, 7); g.fill(); }
      else if (f.k === 'feather') { g.save(); g.translate(x, y); g.rotate(f.r + f.t * 4); g.fillStyle = `rgba(${f.c},${a})`; g.beginPath(); g.ellipse(0, 0, sc * 0.9, sc * 0.3, 0, 0, 7); g.fill(); g.restore(); }
      else if (f.k === 'drop') { g.fillStyle = `rgba(220,245,255,${a})`; g.beginPath(); g.arc(x, y, sc * 0.4, 0, 7); g.fill(); }
      else if (f.k === 'ring') { g.strokeStyle = `rgba(255,255,255,${a * 0.8})`; g.lineWidth = sc * 0.3; g.beginPath(); g.ellipse(x, y, sc * (1 + f.t * 12), sc * (0.3 + f.t * 3), 0, 0, 7); g.stroke(); }
      else if (f.k === 'spark') { g.fillStyle = `rgba(255,226,110,${a})`; g.beginPath(); g.arc(x, y, sc * 0.35, 0, 7); g.fill(); }
      else if (f.k === 'conf') { g.save(); g.translate(x, y); g.rotate(f.r + f.t * 9); g.fillStyle = f.c; g.globalAlpha = a; g.fillRect(-sc * 0.5, -sc * 0.25, sc, sc * 0.5); g.restore(); }
      else if (f.k === 'plus') { g.font = `800 ${sc * 2.6}px sans-serif`; g.fillStyle = `rgba(255,214,70,${a})`; g.strokeStyle = `rgba(80,50,0,${a * 0.6})`; g.lineWidth = sc * 0.3; g.strokeText('+1', x, y); g.fillText('+1', x, y); } }
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (!selfieOn) g.drawImage(B.vg, 0, 0);
    // the crow warning, like the yellow board before a bend
    if (tNow < warnUntil && Math.floor(tNow * 6) % 2 === 0) { const x = w - sc * 9, y = sc * 26; g.fillStyle = '#f2c230'; g.strokeStyle = '#111'; g.lineWidth = sc * 0.5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y - sc * 4); g.lineTo(x + sc * 4.4, y + sc * 3.4); g.lineTo(x - sc * 4.4, y + sc * 3.4); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#111'; g.font = `bold ${sc * 4}px sans-serif`; g.textAlign = 'center'; g.fillText('!', x, y + sc * 2.6); g.font = `bold ${sc * 2}px "Anek Malayalam", sans-serif`; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = sc * 0.4; g.strokeText(tr('കാക്ക!'), x, y + sc * 6.6); g.fillText(tr('കാക്ക!'), x, y + sc * 6.6); g.textAlign = 'left'; }
    // level banner when the run starts
    if (st === 'play' && tNow < 1.8) { const a = Math.min(1, tNow * 4, (1.8 - tNow) * 3), bw = Math.min(w * 0.9, sc * 60), bx = (w - bw) / 2, by = h * 0.3; g.globalAlpha = a; g.fillStyle = 'rgba(20,14,8,0.72)'; g.beginPath(); g.roundRect ? g.roundRect(bx, by, bw, sc * 11, sc * 3) : g.rect(bx, by, bw, sc * 11); g.fill(); g.textAlign = 'center'; g.fillStyle = '#ffd56a'; g.font = `700 ${sc * 2.6}px "Anek Malayalam", sans-serif`; g.fillText(tr('ലെവൽ') + ' ' + lvl, w / 2, by + sc * 4); g.fillStyle = '#fff'; g.font = `800 ${sc * 4.2}px "Anek Malayalam", sans-serif`; g.fillText(tr(LEVELS[lvl - 1].ml), w / 2, by + sc * 9); g.textAlign = 'left'; g.globalAlpha = 1; }
    // while recording: the time and the game's name go into the video too
    if (rec) { g.textAlign = 'center'; g.font = `800 ${sc * 5}px system-ui, sans-serif`; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = sc * 0.6; g.strokeText(tNow.toFixed(2), w / 2, sc * 13); g.fillText(tNow.toFixed(2), w / 2, sc * 13);
      g.font = `700 ${sc * 2.1}px "Anek Malayalam", sans-serif`; g.globalAlpha = 0.85; const tag = '🐔 ' + tr('കൂവൽ കോഴി') + ' • ' + tr('നാട്ടുവഴി') + ' • @creator_kerala__'; g.strokeText(tag, w / 2, h - sc * 4); g.fillText(tag, w / 2, h - sc * 4); g.globalAlpha = 1; g.textAlign = 'left';
      g.fillStyle = Math.floor(performance.now() / 500) % 2 ? '#e63946' : 'rgba(230,57,70,0.4)'; g.beginPath(); g.arc(sc * 3, sc * 17, sc * 1, 0, 7); g.fill(); }
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop); const dt = Math.min(0.05, ((ts || performance.now()) - (last || ts || 0)) / 1000) || 0.016; last = ts || performance.now();
    if (st === 'learn') { stepLearn(dt); if (pg) pg.style.left = (clamp(hen.x / L.finish, 0, 1) * 100).toFixed(1) + '%'; }
    else if (st === 'play') { step(dt); $('henTime').textContent = tNow.toFixed(2); if (pg) pg.style.left = (clamp(hen.x / L.finish, 0, 1) * 100).toFixed(1) + '%'; }
    else { if (st === 'ready') readMic(dt); else if (st === 'menu' && hen) { tNow += dt; hen.t += dt; hen.walk += dt * 5; const cyc = tNow % 4; if (cyc < 2.6) { hen.walk += dt * 4; hen.x += dt * 2.2; } hen.open = cyc > 2.9 && cyc < 3.8; if (hen.x > 20) hen.x = -6; cam = -VW * 0.3; } // in the menu she struts up and down her bund
      for (const f of fx) { f.t += dt; if (f.gr) f.vy += GRAV * 0.5 * dt; f.x += f.vx * dt; f.y += f.vy * dt; } fx = fx.filter(f => f.t < f.life); }
    if (L) draw();
  }

  // ---------- screens ----------
  const card = (html) => { const c = $('henCard'); c.innerHTML = html; c.classList.toggle('hidden', !html); };
  const fmt = ms => (ms / 1000).toFixed(2);
  function menu() {
    endLearn(); st = 'menu'; reset(Math.min(unlocked, 3)); $('henSub').textContent = '';
    card(`<h2>🐔 ${tr('കൂവൽ കോഴി')}</h2><p>${tr('ശബ്ദം കൊണ്ട് കോഴിയെ നടത്താം. പതുക്കെ പറഞ്ഞാൽ നടക്കും, കുറച്ച് ശബ്ദം കൂട്ടിയാൽ ചാടും. ശബ്ദം തുടർന്നാൽ ചിറകടിച്ച് പറക്കും.')}</p>
      <div class="hLv">${LEVELS.map(l => `<button data-l="${l.id}" ${l.id > unlocked ? 'disabled' : ''}><b>${l.id}</b><span>${tr(l.ml)}</span><small>${best[l.id] ? '⏱ ' + fmt(best[l.id]) : l.id > unlocked ? '🔒' : '+' + l.coins + ' 🪙'}</small></button>`).join('')}</div>
      <label class="hSel"><input type="checkbox" id="henSelfie" ${selfie ? 'checked' : ''}> 📷 ${tr('സെൽഫി ക്യാമറ പിന്നിൽ (റീൽസിന്)')}</label>
      ${canRec() ? `<label class="hSel"><input type="checkbox" id="henRecOn" ${recOn ? 'checked' : ''}> 🔴 ${tr('കളി വീഡിയോ ആയി റെക്കോർഡ് ചെയ്യാം')}</label>` : ''}
      <p class="muted small">${tr('മൈക്ക് ചോദിക്കും: അനുവദിക്കൂ. ശബ്ദം ഫോണിൽ മാത്രം, എവിടേക്കും അയക്കില്ല.')}</p>
      <div class="hRow"><button id="henTouchBtn" class="ghost">🖐️ ${tr('മൈക്ക് ഇല്ലാതെ കളിക്കാം')}</button></div>
      <button id="henKids" class="hKids">🧒 ${tr('കുട്ടികൾക്ക്: പേര് പറഞ്ഞാൽ കോഴി ചാടും')}<small>${tr('പഴങ്ങൾ • മൃഗങ്ങൾ • വണ്ടികൾ • അ ആ ഇ • A B C')}</small></button>`);
    $('henKids').onclick = learnMenu;
    $('henSelfie').onchange = e => { selfie = e.target.checked; localStorage.setItem('nv_hen_selfie', selfie ? '1' : '0'); stopMic(); };
    if ($('henRecOn')) $('henRecOn').onchange = e => { recOn = e.target.checked; localStorage.setItem('nv_hen_rec', recOn ? '1' : '0'); };
    $('henCard').querySelectorAll('[data-l]').forEach(b => b.onclick = () => go(+b.dataset.l, false));
    $('henTouchBtn').onclick = () => go(Math.min(unlocked, 3), true);
  }
  let goSeq = 0;
  async function go(n, touch) {
    ac(); touchMode = !!touch; reset(n);
    if (!touchMode) { card(`<p>🎤 ${tr('മൈക്ക് തുറക്കുന്നു…')}</p>`); const ok = await startMic(); if (!ok) { touchMode = true; C.toast?.(tr('🎤 മൈക്ക് കിട്ടിയില്ല. ടച്ച് കൊണ്ട് കളിക്കാം')); } }
    $('henTouch').classList.toggle('hidden', !touchMode); W.classList.toggle('touch', touchMode);
    loadVoice(); calib = null; st = 'ready'; card(`<div class="hCount">🐔</div><p>${tr('ലെവൽ')} ${n} • ${tr(LEVELS[n - 1].ml)}</p>`); const myGo = goSeq = (goSeq || 0) + 1;
    await sayWait('l' + n, 1500); if (myGo !== goSeq || st !== 'ready') return; // the level's name, said out loud before the mic is set
    calib = touchMode ? null : []; let n3 = 3;
    card(`<div class="hCount">${n3}</div><p>${touchMode ? tr('👣 അമർത്തിപ്പിടിച്ചാൽ നടക്കും • ⬆️ ചാടൂ') : tr('ഒന്ന് മിണ്ടാതിരിക്കൂ… മൈക്ക് ശരിയാക്കുന്നു')}</p>`);
    const tick = () => { n3--; if (st !== 'ready') return; if (n3 > 0) { const c = $('henCard').querySelector('.hCount'); if (c) c.textContent = n3; beep(520, 0.1, 0.04); setTimeout(tick, 800); } else { card(''); st = 'play'; tNow = 0; beep(880, 0.2, 0.05); if (touchMode) say('go'); recStart(); $('henSub').textContent = tr(LEVELS[n - 1].ml); } };
    setTimeout(tick, 800);
  }
  // a hoarse throat after a lot of crowing: suggest a chukku kaapi break, or carry on by touch
  const tired = () => !touchMode && loudSec > 75 ? `<p class="hTea">☕ ${tr('തൊണ്ട പോയോ? ഒരു ചുക്കുകാപ്പി കുടിച്ചിട്ട് വാ!')}<br><button id="henTea" class="ghost">🖐️ ${tr('ടച്ച് കൊണ്ട് തുടരാം')}</button></p>` : '';
  const recRow = () => recBlob ? `<button id="henSave">📥 ${tr('വീഡിയോ സേവ് / ഷെയർ ചെയ്യാം')}</button>` : '';
  const wireExtra = () => { if ($('henTea')) $('henTea').onclick = () => { loudSec = 0; go(lvl, true); }; if ($('henSave')) $('henSave').onclick = shareRec; };
  async function endCard(won) {
    st = 'over'; const lv = LEVELS[lvl - 1]; const ms = Math.round(tNow * 1000); await recStop();
    if (!won) { say({ water: 'water', thorn: 'thorn', crab: 'crab', crow: 'crow', coconut: 'coconut' }[hen.why] || 'water'); if (!touchMode && loudSec > 75) setTimeout(() => say('tired'), 2300); card(`<div class="hFail">✖</div><h3>${tr({ water: 'തോട്ടിൽ വീണു! 💦', thorn: 'കൈതമുള്ള് കൊണ്ടു! 🌵', crab: 'ഞണ്ട് ഇറുക്കി! 🦀', crow: 'കാക്ക കൊത്തി! 🐦‍⬛', coconut: 'തേങ്ങ തലയിൽ വീണു! 🥥' }[hen.why] || 'പോയി!')}</h3><p class="muted">${tr('ലെവൽ')} ${lvl} • ${tr(lv.ml)} • ${(hen.x / L.finish * 100).toFixed(0)}%</p><div class="hRow"><button id="henRe">🔁 ${tr('വീണ്ടും')}</button>${recRow()}<button id="henMenu" class="ghost">${tr('ലെവലുകൾ')}</button></div>${tired()}`);
      $('henRe').onclick = () => go(lvl, touchMode); $('henMenu').onclick = menu; wireExtra(); return; }
    const first = !best[lvl]; const isRec = !best[lvl] || ms < best[lvl]; if (isRec) { best[lvl] = ms; saveBestLocal(); }
    const today = new Date().toISOString().slice(0, 10); const pd = JSON.parse(localStorage.getItem('nv_hen_day') || '{}'); if (pd.d !== today) { pd.d = today; pd.n = 0; } pd.n++; localStorage.setItem('nv_hen_day', JSON.stringify(pd));
    let coins = Math.round((lv.coins + grains * 3) * (pd.n <= 6 ? 1 : 0.25) * (touchMode ? 0.6 : 1)); if (first) coins += 50; C.onCoins?.(coins);
    if (lvl >= unlocked && lvl < 3) { unlocked = lvl + 1; localStorage.setItem('nv_hen_unl', unlocked); }
    beep(784, 0.15, 0.05); setTimeout(() => beep(988, 0.15, 0.05), 150); setTimeout(() => beep(1318, 0.3, 0.05), 300);
    (async () => { await new Promise(r => setTimeout(r, 420)); await sayWait('win'); if (isRec && st === 'over') await sayWait('rec'); if (!touchMode && loudSec > 75 && st === 'over') say('tired'); })();
    card(`${isRec ? `<div class="hRec">🎉 ${tr('പുതിയ റെക്കോർഡ്!')}</div>` : ''}<h2>🏁 ${fmt(ms)} ${tr('സെക്കൻഡ്')}</h2><p>${tr('ലെവൽ')} ${lvl} • ${tr(lv.ml)}${isRec ? '' : ' • ' + tr('മികച്ചത്') + ' ' + fmt(best[lvl])}</p>
      <p>🌾 ${grains} ${tr('നെന്മണി')} • <b>+${coins} ${tr('കോയിൻ')}</b>${touchMode ? ' <small class="muted">(' + tr('ടച്ച്') + ')</small>' : ''}</p>
      <div class="hRow">${lvl < 3 ? `<button id="henNext">➜ ${tr('അടുത്ത ലെവൽ')}</button>` : `<button id="henRe">🔁 ${tr('വീണ്ടും')}</button>`}${recRow()}</div><button id="henMenu" class="ghost">${tr('ലെവലുകൾ')}</button>${tired()}`); wireExtra();
    $('henMenu').onclick = menu; if ($('henNext')) $('henNext').onclick = () => go(lvl + 1, touchMode); if ($('henRe')) $('henRe').onclick = () => go(lvl, touchMode);
  }
  function win() { if (st !== 'play') return; st = 'won'; hen.vx = 0; hen.open = true; crow(); burst('conf', hen.x + 6, hen.y - 8, 70, { vy: -42, sy: 30, sx: 46, gr: 1, life: 2.2, c: ['#ffd23f', '#e63946', '#3bb273', '#4d9de0', '#ff8c42', '#ffffff'] }); setTimeout(() => endCard(true), 1100); }
  // a little synthesized "kokkarakko" for the finish (the mic is not listening any more by then)
  function crow() { const a = ac(); if (!a) return; if (voiceOn && VOICE.kokko) { say('kokko'); return; } [[0, 520, 700, 0.14], [0.16, 700, 760, 0.12], [0.3, 760, 980, 0.18], [0.5, 980, 620, 0.45]].forEach(([d, f1, f2, len]) => setTimeout(() => beep(f1, len, 0.05, 'sawtooth', f2), d * 1000)); }
  // ---------- പഠിക്കാം: a picture or a letter waits at each gap; say its name and she jumps across ----------
  // No hazards, no clock. The mic is not opened by the game here: only the browser's own speech recognition listens,
  // and only while a picture is waiting. A grown-up can always tap ✓ if the child said it right.
  let mlNo = false, LRN = null, learnLang = localStorage.getItem('nv_hen_llang') || 'ml', learnListen = localStorage.getItem('nv_hen_listen') !== '0', srBad = '';
  const lstars = JSON.parse(localStorage.getItem('nv_hen_lstars') || '{}');
  const ask$ = $('henAsk'); const showAsk = html => { ask$.innerHTML = html; ask$.classList.toggle('hidden', !html); };
  const listener = makeListener({ onHeard: heard, onState: lstate });
  const packName = p => p.letters || p.spell === 'en' ? p.ml : learnLang === 'en' ? p.en : p.ml;
  function buildLearn(n) {
    const plats = [], palms = []; let x = -20; const R = rng(4242 + n); const add = (w, kind = 'bund') => { const p = { x, w, y: 66, kind }; plats.push(p); x += w; return p; };
    add(44); for (let i = 0; i < n - 1; i++) { x += 8; const p = add(24); if (R() < 0.7) palms.push({ x: p.x + 4 + R() * 16, y: 66, h: 24 + R() * 10 }); }
    x += 8; const end = add(34); const finish = end.x + 14; return { plats, haz: [], grains: [], palms, finish, len: finish + 10 };
  }
  function learnMenu() {
    endLearn(); st = 'menu'; reset(1); $('henSub').textContent = ''; W.classList.add('learn');
    const canHear = !!SR && !srBad;
    const note = !SR ? (INAPP ? tr('ഈ ആപ്പിനുള്ളിലെ ബ്രൗസറിൽ കേൾക്കാൻ പറ്റില്ല. Safari / Chrome-ൽ തുറന്നാൽ കേൾക്കും. ഇപ്പോൾ കുട്ടി പറഞ്ഞാൽ ✓ അമർത്തൂ.') : tr('ഈ ബ്രൗസറിൽ കേൾക്കാൻ പറ്റില്ല. കുട്ടി പറഞ്ഞാൽ ✓ അമർത്തൂ.'))
      : (APPLE ? tr('കുട്ടി പറയുന്നത് മനസ്സിലാക്കാൻ ഫോൺ ആ ശബ്ദം Apple-ലേക്ക് അയക്കും (ഫോണിൽ തന്നെയും ആകാം). ഗെയിം ഒന്നും സൂക്ഷിക്കുന്നില്ല. ഐഫോണിൽ മലയാളം വാക്ക് മംഗ്ലീഷ് പോലെയാണ് കേൾക്കുന്നത്, ചിലപ്പോൾ തെറ്റും: അപ്പോൾ ✓ അമർത്താം.')
        : tr('കുട്ടി പറയുന്നത് മനസ്സിലാക്കാൻ ബ്രൗസർ ആ ശബ്ദം Google-ലേക്ക് അയക്കും. ഗെയിം ഒന്നും സൂക്ഷിക്കുന്നില്ല, എവിടേക്കും അയക്കുന്നില്ല. വേണ്ടെങ്കിൽ ഇത് ഓഫാക്കി ✓ ഉപയോഗിക്കാം.'));
    card(`<h2>🧒 ${tr('പേര് പറയാം, കോഴി ചാടും')}</h2><p>${tr('ഓരോ തോടിനും മുന്നിൽ ഒരു ചിത്രം വരും. അതിന്റെ പേര് പറഞ്ഞാൽ കോഴി ചാടി കടക്കും.')}</p>
      <div class="hSeg">${[['ml', 'മലയാളം'], ['en', 'English']].map(([k, t]) => `<button data-ll="${k}" class="${learnLang === k ? 'on' : ''}" data-notr>${t}</button>`).join('')}</div>
      <div class="hPk">${PACKS.map(p => `<button data-p="${p.id}"><b data-notr>${p.icon}</b><span${p.letters || p.spell === 'en' ? ' data-notr' : ''}>${esc(packName(p))}</span><small>${lstars[p.id] ? '⭐'.repeat(lstars[p.id]) : p.spell ? tr('വലിച്ച് ചേർക്കാം') : p.items.length + ' ' + (p.letters ? tr('അക്ഷരം') : tr('ചിത്രം'))}</small></button>`).join('')}</div>
      ${SR ? `<label class="hSel"><input type="checkbox" id="henListen" ${learnListen && canHear ? 'checked' : ''} ${canHear ? '' : 'disabled'}> 🎤 ${tr('കുട്ടി പറയുന്നത് കേട്ട് നോക്കാം')}</label>` : ''}
      <p class="muted small">${note}</p>
      <div class="hRow"><button id="henBack" class="ghost">← ${tr('ലെവലുകൾ')}</button></div>`);
    $('henCard').querySelectorAll('[data-ll]').forEach(b => b.onclick = () => { learnLang = b.dataset.ll; localStorage.setItem('nv_hen_llang', learnLang); learnMenu(); });
    $('henCard').querySelectorAll('[data-p]').forEach(b => b.onclick = () => learnGo(b.dataset.p));
    if ($('henListen')) $('henListen').onchange = e => { learnListen = e.target.checked; localStorage.setItem('nv_hen_listen', learnListen ? '1' : '0'); };
    $('henBack').onclick = menu;
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function learnGo(pid) {
    const p = PACKS.find(q => q.id === pid); if (!p) return; endLearn(); ac(); loadVoice();
    const mode = p.letters === 'en' || p.spell === 'en' ? 'en' : p.letters === 'ml' || p.spell === 'ml' ? 'ml' : learnLang;
    let items = p.letters ? p.items.slice() : shuffle(p.items).slice(0, 8);
    if (p.spell) { const len = it => spellParts(it, p.spell).length, by = n => shuffle(p.items.filter(it => len(it) === n));
      items = (p.spell === 'en' ? [...by(3).slice(0, 4), ...by(4).slice(0, 4)] : [...by(2).slice(0, 2), ...by(3).slice(0, 4), ...by(4).slice(0, 2)]); } // short words first
    if (mode === 'ml') { for (const it of items) loadClip('L_' + it.k, 'sounds/hen/learn/' + it.k + '.mp3'); for (const n of ['ask', 'ok1', 'ok2', 'ok3', 'again', 'done']) loadClip('L_' + n, 'sounds/hen/learn/' + n + '.mp3'); }
    if (mode === 'en') window.speechSynthesis?.getVoices?.();
    reset(1); L = buildLearn(items.length); hen.ground = L.plats[0]; hen.x = 0; hen.y = 66; cam = -VW * 0.3;
    LRN = { p, items, i: 0, mode, right: 0, first: 0, tries: 0, asking: false, speaking: false, t0: performance.now() };
    W.classList.add('learn'); $('henTouch').classList.add('hidden'); card(''); showAsk(''); st = 'learn'; tNow = 0;
    $('henSub').textContent = packName(p);
  }
  function endLearn() { listener.stop(); showAsk(''); W.classList.remove('learn'); try { window.speechSynthesis?.cancel(); } catch { } if (LRN) LRN.asking = false; LRN = null; }
  const recLang = () => LRN.mode === 'en' ? 'en-IN' : (APPLE || mlNo) ? 'en-IN' : 'ml-IN';
  const matchMode = () => LRN.mode === 'en' ? 'en' : recLang() === 'ml-IN' ? 'ml' : 'mlLatin';
  const hearing = () => learnListen && !!SR && !srBad;
  function listen() { if (!LRN?.asking || LRN.speaking || LRN.p.spell || !hearing()) return; listener.start(recLang()); }
  function lstate(s, why) {
    const el = $('henHeard');
    if (s === 'listen' && el && LRN?.asking && !LRN.heardAny) { el.textContent = '🎤 ' + tr('പറയൂ…'); el.className = 'hHeard on'; }
    if (s === 'nolang' && LRN) { if (recLang() === 'ml-IN') { mlNo = true; listen(); } else { srBad = 'blocked'; lstate('blocked'); } return; } // no Malayalam here: listen in Indian English and match the Manglish
    if (s === 'blocked' || s === 'offline') { srBad = s; if (el) { el.textContent = s === 'offline' ? tr('നെറ്റ് ഇല്ല: കുട്ടി പറഞ്ഞാൽ ✓ അമർത്തൂ') : tr('🎤 കേൾക്കാൻ അനുവാദം കിട്ടിയില്ല: കുട്ടി പറഞ്ഞാൽ ✓ അമർത്തൂ'); el.className = 'hHeard'; } $('henSaid')?.classList.add('pulse'); }
    if (s === 'idle' && el && LRN?.asking) { el.textContent = tr('കുട്ടി പറഞ്ഞാൽ ✓ അമർത്തൂ'); el.className = 'hHeard'; }
  }
  function heard(list, fin) {
    if (!LRN?.asking || LRN.speaking) return; const it = LRN.items[LRN.i]; const el = $('henHeard');
    if (el && list[0]) { LRN.heardAny = true; el.textContent = '👂 ' + list[0]; el.className = 'hHeard on'; }
    if (matches(it, list, matchMode())) return correct();
    if (fin) { LRN.tries++; if (LRN.tries >= 2) $('henSaid')?.classList.add('pulse');
      if (LRN.tries === 2 || LRN.tries === 4) { el && (el.className = 'hHeard'); setTimeout(() => LRN?.asking && hearName(true), 500); } }
  }
  const nameOf = it => LRN.mode === 'en' ? (it.enOnly ? it.ml : it.en[0][0].toUpperCase() + it.en[0].slice(1)) : it.ml;
  async function hearName(again) {
    if (!LRN?.asking) return; const R = LRN, it = R.items[R.i]; R.speaking = true; listener.stop();
    if (R.mode === 'en') await speakEn(R.p.spell ? it.ml.toLowerCase() : it.enOnly ? `${it.L}. ${it.L} for ${it.ml}` : nameOf(it));
    else { if (again) await sayWait('L_again', 900, true); await sayWait('L_' + it.k, 1500, true); }
    if (LRN !== R) return; R.speaking = false; await new Promise(r => setTimeout(r, 250)); if (LRN === R) listen();
  }
  function ask() {
    if (LRN.p.spell) return askSpell();
    LRN.asking = true; LRN.tries = 0; LRN.heardAny = false; const it = LRN.items[LRN.i]; const ml = LRN.mode !== 'en', big = it.L;
    showAsk(`<div class="hQ">${LRN.i + 1} / ${LRN.items.length}</div>
      <div class="hPic">${pic(it.pic)}${big ? `<b class="hLet" data-notr>${esc(it.L)}</b>` : ''}</div>
      <div class="hName" data-notr>${big ? `<b>${esc(it.L)}</b> · ` : ''}${esc(nameOf(it))}</div>
      <div id="henHeard" class="hHeard">${hearing() ? '🎤 ' + tr('പറയൂ…') : tr('പേര് പറയൂ, എന്നിട്ട് ✓ അമർത്തൂ')}</div>
      <div class="hAskRow"><button id="henHear">🔊 ${tr('കേൾക്കാം')}</button><button id="henSaid" class="${hearing() ? '' : 'pulse'}">✓ ${tr('പറഞ്ഞു')}</button></div>`);
    $('henHear').onclick = () => hearName(false); $('henSaid').onclick = () => correct(true);
    const R = LRN; (async () => { if (R.i === 0 && voiceOn) { R.speaking = true; if (ml) await sayWait('L_ask', 900); else await speakEn(it.enOnly ? 'Say the letter!' : 'What is this? Say it!'); if (LRN !== R) return; R.speaking = false; } listen(); })();
  }
  // ---------- build the word: drag (or tap) each letter into its box ----------
  function askSpell() {
    const R = LRN, it = R.items[R.i], parts = spellParts(it, R.p.spell); R.asking = true; R.tries = 0; R.hint = 0;
    let order = shuffle(parts.map((_, i) => i)); for (let k = 0; k < 6 && parts.length > 1 && order.every((v, i) => parts[v] === parts[i]); k++) order = shuffle(order); // never already in order
    showAsk(`<div class="hQ">${R.i + 1} / ${R.items.length}</div>
      <div class="hPic sm">${pic(it.pic)}</div>
      <div class="hTiles" data-notr>${order.map(i => `<button class="hTile" data-c="${esc(parts[i])}">${esc(parts[i])}</button>`).join('')}</div>
      <div class="hSlots" data-notr>${parts.map((c, i) => `<div class="hSlot" data-i="${i}" data-c="${esc(c)}"></div>`).join('')}</div>
      <div id="henHeard" class="hHeard">${tr('അക്ഷരങ്ങൾ വലിച്ച് കള്ളിയിൽ വെക്കൂ')}</div>
      <div class="hAskRow"><button id="henHear">🔊 ${tr('കേൾക്കാം')}</button><button id="henHint" class="ghost">💡 ${tr('സഹായം')}</button></div>`);
    const box = ask$, slots = [...box.querySelectorAll('.hSlot')], tiles = [...box.querySelectorAll('.hTile')];
    const fit = () => { const n = parts.length, wmax = box.clientWidth - 28, sz = Math.min(R.p.spell === 'en' ? 64 : 70, Math.floor((wmax - (n - 1) * 8) / n)); box.style.setProperty('--tile', sz + 'px'); box.classList.toggle('long', parts.some(c => c.length > 2)); }; fit();
        const place = (t, s) => { const ph = document.createElement('span'); ph.className = 'hTile ph'; t.before(ph); s.dataset.f = '1'; t.classList.add('in'); t.style.transform = ''; t.disabled = true; s.appendChild(t); beep(880 + slots.indexOf(s) * 120, 0.09, 0.05); if (navigator.vibrate) navigator.vibrate(15); hintOff();
      if (slots.every(x => x.dataset.f)) done(); };
    const wrong = t => { R.tries++; t.style.transform = ''; t.classList.remove('wob'); void t.offsetWidth; t.classList.add('wob'); beep(200, 0.12, 0.04, 'triangle', 150); if (navigator.vibrate) navigator.vibrate([20, 40, 20]); if (R.tries >= 3 && !box.querySelector('.hTile.glow')) hint(false); };
    function hintOff() { box.querySelectorAll('.glow').forEach(e => e.classList.remove('glow')); }
    function hint(byButton) { hintOff(); const s = slots.find(x => !x.dataset.f); if (!s) return; const t = tiles.find(x => !x.disabled && x.dataset.c === s.dataset.c); if (!t) return; t.classList.add('glow'); s.classList.add('glow'); if (byButton) R.hint++; }
    async function done() { if (!R.asking || LRN !== R) return; box.querySelector('.hSlots').classList.add('win'); const el = $('henHeard'); if (el) { el.textContent = '✅'; el.className = 'hHeard ok'; }
      R.speaking = true; await new Promise(r => setTimeout(r, 250)); if (R.mode === 'en') await speakEn(it.ml.toLowerCase()); else await sayWait('L_' + it.k, 1500, true); R.speaking = false;
      if (LRN !== R) return; if (R.hint) R.tries += R.hint; correct(false); }
    // drag with a finger (or mouse); a plain tap sends the letter to its box if it is the next one that fits
    tiles.forEach(t => {
      let sx = 0, sy = 0, moved = false, id = null;
      t.onpointerdown = e => { if (t.disabled || !R.asking) return; e.preventDefault(); id = e.pointerId; try { t.setPointerCapture(id); } catch { } sx = e.clientX; sy = e.clientY; moved = false; t.classList.add('drag'); };
      t.onpointermove = e => { if (e.pointerId !== id) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; t.style.transform = `translate(${dx}px,${dy}px) scale(1.12)`;
        const hit = slots.find(s => { const r = s.getBoundingClientRect(); return e.clientX > r.left - 10 && e.clientX < r.right + 10 && e.clientY > r.top - 16 && e.clientY < r.bottom + 16; }); slots.forEach(s => s.classList.toggle('over', s === hit && !s.dataset.f)); };
      const up = e => { if (e.pointerId !== id) return; id = null; t.classList.remove('drag'); slots.forEach(s => s.classList.remove('over'));
        if (!moved) { const first = slots.find(x => !x.dataset.f); if (first && first.dataset.c === t.dataset.c) place(t, first); else wrong(t); return; } // a tap fills the boxes left to right
        const r0 = t.getBoundingClientRect(), cx = r0.left + r0.width / 2, cy = r0.top + r0.height / 2;
        let best = null, bd = 1e9; for (const s of slots) { if (s.dataset.f) continue; const r = s.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy); if (d < bd) { bd = d; best = s; } }
        const near = best && bd < Math.max(60, best.getBoundingClientRect().width * 1.1);
        if (near && best.dataset.c === t.dataset.c) place(t, best); else if (near) wrong(t); else t.style.transform = ''; };
      t.onpointerup = up; t.onpointercancel = e => { if (e.pointerId === id) { id = null; t.classList.remove('drag'); t.style.transform = ''; } };
    });
    $('henHear').onclick = () => hearName(false); $('henHint').onclick = () => hint(true);
    if (R.i === 0 && voiceOn && R.mode === 'en') { R.speaking = true; speakEn('Spell ' + it.ml.toLowerCase() + '!').then(() => { R.speaking = false; }); }
  }
  function correct(byHand) {
    if (!LRN?.asking) return; LRN.asking = false; listener.stop(); if (LRN.tries === 0 && !byHand) LRN.first++; else if (LRN.tries === 0) LRN.first += 0.75; LRN.right++;
    const box = ask$; box.classList.add('ok'); const el = $('henHeard'); if (el) { el.textContent = '✅'; el.className = 'hHeard ok'; }
    beep(988, 0.12, 0.05); setTimeout(() => beep(1318, 0.18, 0.05), 110); if (navigator.vibrate) navigator.vibrate(30);
    burst('spark', hen.x + 6, hen.y - 6, 18, { sx: 26, sy: 26, life: 0.6 });
    if (voiceOn) { if (LRN.mode === 'en') speakEn(['Great!', 'Super!', 'Well done!'][LRN.i % 3]); else say(['L_ok1', 'L_ok2', 'L_ok3'][LRN.i % 3], 600); }
    const R = LRN; setTimeout(() => { box.classList.remove('ok'); if (LRN !== R) return; showAsk(''); hen.air = true; hen.ground = null; hen.vy = -62; hen.vx = 16; hen.squash = 0; beep(660, 0.12, 0.04, 'triangle', 990); LRN.i++; }, 650);
  }
  function stepLearn(dt) {
    tNow += dt; hen.t += dt; if (!LRN) return;
    if (hen.air) { hen.vy += GRAV * dt; const yp = hen.y; hen.x += hen.vx * dt; hen.y += hen.vy * dt; hen.flap = hen.vy > 0;
      if (hen.vy > 0) { const p = platAt(hen.x, yp, hen.y); if (p) { hen.y = p.y; hen.vy = 0; hen.air = false; hen.ground = p; hen.vx = 6; hen.squash = 1; hen.flap = false; burst('dust', hen.x, hen.y - 0.3, 7, { sx: 14, vy: -2, sy: 3, life: 0.45 }); } }
      if (hen.y > WATER - 1) { const p = L.plats[Math.min(LRN.i, L.plats.length - 1)]; hen.x = p.x + 3; hen.y = 66; hen.vy = 0; hen.air = false; hen.ground = p; } }
    else { const gi = L.plats.indexOf(hen.ground), p = hen.ground;
      if (LRN.i < LRN.items.length && gi === LRN.i && hen.x >= p.x + p.w - 3) { hen.vx = 0; if (!LRN.asking && !ask$.classList.contains('ok')) ask(); hen.open = LRN.speaking; }
      else if (hen.x >= L.finish) { hen.vx = 0; learnWin(); }
      else { hen.vx += (10 - hen.vx) * Math.min(1, dt * 5); hen.walk += dt * hen.vx * 0.9; hen.x += hen.vx * dt; }
      hen.y = p.y; }
    hen.squash = Math.max(0, hen.squash - dt * 5);
    cam += (hen.x - VW * 0.32 - cam) * Math.min(1, dt * 6);
    for (const f of fx) { f.t += dt; if (f.gr) f.vy += GRAV * 0.5 * dt; f.x += f.vx * dt; f.y += f.vy * dt; } fx = fx.filter(f => f.t < f.life);
  }
  function learnWin() {
    if (st !== 'learn' || !LRN) return; st = 'over'; const R0 = LRN; listener.stop(); hen.open = true; crow();
    burst('conf', hen.x + 6, hen.y - 8, 70, { vy: -42, sy: 30, sx: 46, gr: 1, life: 2.2, c: ['#ffd23f', '#e63946', '#3bb273', '#4d9de0', '#ff8c42', '#ffffff'] });
    const n = R0.items.length, ratio = R0.first / n, stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1; const id = R0.p.id; const firstTime = !lstars[id]; if (!lstars[id] || stars > lstars[id]) { lstars[id] = stars; localStorage.setItem('nv_hen_lstars', JSON.stringify(lstars)); }
    const today = new Date().toISOString().slice(0, 10); const pd = JSON.parse(localStorage.getItem('nv_hen_lday') || '{}'); if (pd.d !== today) { pd.d = today; pd.n = 0; } pd.n++; localStorage.setItem('nv_hen_lday', JSON.stringify(pd));
    const coins = Math.round((n * 4 + stars * 5) * (pd.n <= 5 ? 1 : 0.25)) + (firstTime ? 20 : 0); C.onCoins?.(coins);
    setTimeout(async () => { if (!LRN || LRN !== R0) return; if (voiceOn) { if (R0.mode === 'en') speakEn('Well done! The hen is home!'); else say('L_done', 900); }
      LRN = null;
      card(`<div class="hStars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><h2>🏠 ${tr('കോഴി വീട്ടിലെത്തി!')}</h2><p data-notr>${esc(packName(R0.p))} • ${n} / ${n}</p>
        <p><b>+${coins} ${tr('കോയിൻ')}</b></p><div class="hRow"><button id="henLAgain">🔁 ${tr('വീണ്ടും')}</button><button id="henLMenu" class="ghost">🧒 ${tr('വേറെ ഒന്ന്')}</button></div><button id="henMenu" class="ghost">${tr('ലെവലുകൾ')}</button>`);
      $('henLAgain').onclick = () => learnGo(id); $('henLMenu').onclick = learnMenu; $('henMenu').onclick = menu; }, 1100);
  }

  // ---------- touch play (no mic) ----------
  const wb = $('henWalk'), jb = $('henJump');
  const on = (el, ev, f) => el.addEventListener(ev, e => { e.preventDefault(); f(); }, { passive: false });
  on(wb, 'pointerdown', () => { touchWalk = true; }); on(wb, 'pointerup', () => { touchWalk = false; }); on(wb, 'pointercancel', () => { touchWalk = false; }); on(wb, 'pointerleave', () => { touchWalk = false; });
  on(jb, 'pointerdown', () => { touchJump = 0.22; });
  const key = e => { if (!touchMode || st !== 'play') return; if (e.code === 'ArrowRight' || e.code === 'KeyD') touchWalk = e.type === 'keydown'; if ((e.code === 'Space' || e.code === 'ArrowUp') && e.type === 'keydown') touchJump = 0.22; };
  addEventListener('keydown', key); addEventListener('keyup', key);
  const vis = () => { if (document.hidden && st === 'learn') { LRN && (LRN.asking ? listener.stop() : 0); return; } if (!document.hidden && st === 'learn' && LRN?.asking) { listen(); return; } if (document.hidden && st === 'play') { st = 'over'; recStop(); card(`<h3>⏸️ ${tr('നിർത്തിവെച്ചു')}</h3><div class="hRow"><button id="henRe">🔁 ${tr('വീണ്ടും')}</button><button id="henMenu" class="ghost">${tr('ലെവലുകൾ')}</button></div>`); $('henRe').onclick = () => go(lvl, touchMode); $('henMenu').onclick = menu; } };
  document.addEventListener('visibilitychange', vis);

  function close() { endLearn(); cancelAnimationFrame(raf); try { rec?.stop(); } catch { } stopMic(); removeEventListener('resize', fit); removeEventListener('keydown', key); removeEventListener('keyup', key); document.removeEventListener('visibilitychange', vis); W.remove(); document.body.classList.remove('inHen'); C.sound?.(true); C.onClose?.(); }
  $('henX').onclick = close;
  $('henVoice').onclick = () => { voiceOn = !voiceOn; localStorage.setItem('nv_hen_voice', voiceOn ? '1' : '0'); $('henVoice').textContent = voiceOn ? '🔊' : '🔇'; if (voiceOn) { loadVoice(); say('kokko'); } C.toast?.(voiceOn ? tr('🔊 ശബ്ദം ഓൺ') : tr('🔇 ശബ്ദം ഓഫ്')); };
  menu(); raf = requestAnimationFrame(loop);
  openVoiceHen.debug = { learn: { spell: () => ask$.querySelectorAll('.hSlot').length, go: learnGo, menu: learnMenu, state: () => LRN, correct: () => correct(false), heard: (l, f) => heard(l, f), hearing }, setLevel: v => { touchMode = true; raw = v; level = v; }, step: (dt, v) => { if (v != null) { raw = v; level = v; touchMode = false; an = null; } st = 'play'; step(dt); }, state: () => ({ st, lvl, hen, t: tNow, grains, L }), go, menu, draw, endCard, close, win: () => win() };
}

// Sound for Mannarkkad Run: all made in the browser with Web Audio (nothing downloaded).
// The music is a soft, bouncy loop in a Kerala-friendly five-note scale (like Mohanam): warm plucks, round bass,
// a light shaker and a soft kick, with a little echo so it sounds roomy rather than beepy.
let ctx = null, master = null, musBus = null, sfxBus = null, verb = null, delay = null;
let musicOn = true, soundOn = true, playing = false, nextT = 0, step = 0, timer = null, intensity = 0, festival = 0;
const BPM = 112, SPB = 60 / BPM / 4; // sixteenth notes

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  master = ctx.createGain(); master.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.2;
  master.connect(comp); comp.connect(ctx.destination);
  musBus = ctx.createGain(); musBus.gain.value = musicOn ? 0.5 : 0; musBus.connect(master);
  sfxBus = ctx.createGain(); sfxBus.gain.value = soundOn ? 0.9 : 0; sfxBus.connect(master);
  // a soft room: a short noise impulse
  verb = ctx.createConvolver(); const len = ctx.sampleRate * 1.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  verb.buffer = ir; const vg = ctx.createGain(); vg.gain.value = 0.22; verb.connect(vg); vg.connect(master);
  // a dotted echo for the plucks
  delay = ctx.createDelay(1); delay.delayTime.value = SPB * 3; const fb = ctx.createGain(); fb.gain.value = 0.28; const dl = ctx.createBiquadFilter(); dl.type = 'lowpass'; dl.frequency.value = 2200;
  delay.connect(dl); dl.connect(fb); fb.connect(delay); const dg = ctx.createGain(); dg.gain.value = 0.3; dl.connect(dg); dg.connect(musBus);
}
export function setMusic(on) { musicOn = on; if (musBus) musBus.gain.setTargetAtTime(on ? 0.5 : 0, ctx.currentTime, 0.1); }
export function setSound(on) { soundOn = on; if (sfxBus) sfxBus.gain.setTargetAtTime(on ? 0.9 : 0, ctx.currentTime, 0.05); }
export function setIntensity(v) { intensity = v; }
export function setFestival(v) { festival = v; }
export const audioReady = () => !!ctx;

let noiseBuf = null;
function noise() { if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ctx.createBufferSource(); s.buffer = noiseBuf; return s; }
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function env(g, t, a, peak, d, sus = 0.0001) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(sus, 0.0001), t + a + d); }

// ---------- music ----------
// D Mohanam-like: D E F# A B
const SCALE = [0, 2, 4, 7, 9];
const ROOT = 62; // D4
const note = (deg, oct = 0) => ROOT + SCALE[((deg % 5) + 5) % 5] + 12 * (Math.floor(deg / 5) + oct);
// chord roots over 4 bars: D, Bm, G, A (in degrees of D major: 0, -1(B), G not in scale -> use E/A colours)
const BASS = [[38, 38, 50, 38], [35, 35, 47, 35], [43, 43, 55, 43], [45, 45, 57, 40]];
// melody phrases (scale degrees, null = rest), 16 steps per bar, 4 bars, two variations
const MEL = [
  [0, null, 2, null, 3, null, 2, 1, 0, null, null, 2, 1, null, 0, null, -1, null, 0, null, 2, null, 3, 4, 3, null, null, 2, null, null, null, null,
    1, null, 2, null, 4, null, 3, 2, 3, null, null, 4, 5, null, 4, null, 3, null, 2, null, 1, null, 2, 3, 2, null, null, null, 0, null, null, null],
  [5, null, 4, 3, 4, null, 2, null, 3, null, 2, 1, 2, null, null, null, 0, 1, 2, null, 3, null, 2, null, 4, null, 3, null, 2, null, null, null,
    3, null, 4, 5, 6, null, 5, 4, 5, null, 4, 3, 4, null, null, null, 2, null, 3, null, 1, null, 2, null, 0, null, null, null, null, null, null, null],
];
function pluck(t, m, vel = 0.25, dur = 0.5) {
  const f = mtof(m); const g = ctx.createGain(); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(6000, f * 6), t); lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.5), t + dur); lp.Q.value = 2;
  for (const [type, det, a] of [['triangle', -4, 1], ['triangle', 5, 0.8], ['sine', 1200, 0.25]]) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; const og = ctx.createGain(); og.gain.value = a; o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + 0.05); }
  lp.connect(g); env(g, t, 0.006, vel, dur); g.connect(musBus); g.connect(delay); g.connect(verb);
}
function bass(t, m, dur) {
  const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(m); const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = mtof(m - 12);
  const g = ctx.createGain(); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; o.connect(lp); o2.connect(lp); lp.connect(g); env(g, t, 0.01, 0.34, dur * 0.9, 0.05); g.gain.setTargetAtTime(0.0001, t + dur * 0.9, 0.03); g.connect(musBus);
  o.start(t); o2.start(t); o.stop(t + dur + 0.2); o2.stop(t + dur + 0.2);
}
function kick(t, v = 0.55) { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14); const g = ctx.createGain(); env(g, t, 0.003, v, 0.22); o.connect(g); g.connect(musBus); o.start(t); o.stop(t + 0.3); }
function shaker(t, v = 0.06) { const n = noise(); const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7000; const g = ctx.createGain(); env(g, t, 0.004, v, 0.05); n.connect(hp); hp.connect(g); g.connect(musBus); n.start(t, Math.random() * 0.5); n.stop(t + 0.08); }
function snap(t, v = 0.12) { const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 0.8; const g = ctx.createGain(); env(g, t, 0.002, v, 0.12); n.connect(bp); bp.connect(g); g.connect(musBus); g.connect(verb); n.start(t, Math.random() * 0.5); n.stop(t + 0.16); }
// chenda-like drum for the festival stretch and zone changes: a tight skin hit with a falling pitch
function chendaHit(t, v = 0.3, bus) { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(150, t + 0.08); const g = ctx.createGain(); env(g, t, 0.002, v, 0.12); o.connect(g); g.connect(bus || musBus); o.start(t); o.stop(t + 0.15);
  const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 1.5; const g2 = ctx.createGain(); env(g2, t, 0.001, v * 0.6, 0.06); n.connect(bp); bp.connect(g2); g2.connect(bus || musBus); n.start(t, Math.random() * 0.5); n.stop(t + 0.08); }
function pad(t, ms, dur) { for (const m of ms) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = (Math.random() - 0.5) * 12; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.03, t + dur * 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur); o.connect(lp); lp.connect(g); g.connect(musBus); g.connect(verb); o.start(t); o.stop(t + dur + 0.05); } }
const PADS = [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]];

function schedule() {
  while (nextT < ctx.currentTime + 0.12) {
    const s = step % 64, bar = Math.floor(s / 16), b = s % 16, t = nextT;
    const v = Math.floor(step / 128) % 2;
    // drums
    if (b % 4 === 0) kick(t, b === 0 ? 0.55 : 0.42);
    if (b === 4 || b === 12) snap(t, 0.1 + intensity * 0.05);
    if (b % 2 === 1 || intensity > 0.5) shaker(t, b % 2 ? 0.05 : 0.03);
    if (festival > 0 && (b % 2 === 0 || (b === 13 || b === 15))) chendaHit(t, b % 4 === 0 ? 0.26 : 0.16);
    // bass
    const bl = BASS[bar]; if (b === 0 || b === 6 || b === 8 || b === 14) bass(t, bl[[0, 6, 8, 14].indexOf(b)], SPB * (b === 0 || b === 8 ? 5 : 2));
    if (b === 0) pad(t, PADS[bar], SPB * 16);
    // melody (comes in once the run is under way)
    const d = MEL[v][s]; if (d != null && (step >= 32)) pluck(t, note(d), 0.16 + 0.05 * intensity, SPB * 5);
    // a light counter line at higher speed
    if (intensity > 0.6 && b % 4 === 2) pluck(t, note([0, 2, 3, 4][bar], 1), 0.06, SPB * 2);
    step++; nextT += SPB;
  }
}
export function startMusic() { if (!ctx || playing) return; playing = true; step = 0; nextT = ctx.currentTime + 0.08; timer = setInterval(schedule, 40); }
export function stopMusic() { playing = false; clearInterval(timer); timer = null; }

// ---------- sound effects ----------
let coinRun = 0, coinT = 0;
export function sfx(name, a = {}) {
  if (!ctx || !soundOn) return; const t = ctx.currentTime;
  if (name === 'coin') { // a soft bell; quick coins in a row climb the scale
    if (t - coinT < 0.35) coinRun = Math.min(coinRun + 1, 9); else coinRun = 0; coinT = t;
    const m = note(coinRun, 1) + 7; for (const [mul, v, d] of [[1, 0.16, 0.25], [2.01, 0.05, 0.15], [3.0, 0.03, 0.1]]) { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m) * mul; const g = ctx.createGain(); env(g, t, 0.003, v, d); o.connect(g); g.connect(sfxBus); g.connect(verb); o.start(t); o.stop(t + d + 0.05); }
  } else if (name === 'jump') { const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.setValueAtTime(500, t); bp.frequency.exponentialRampToValueAtTime(2400, t + 0.18); const g = ctx.createGain(); env(g, t, 0.02, 0.18, 0.2); n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + 0.3);
  } else if (name === 'slide') { const n = noise(); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(1800, t); lp.frequency.exponentialRampToValueAtTime(300, t + 0.4); const g = ctx.createGain(); env(g, t, 0.02, 0.16, 0.4); n.connect(lp); lp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + 0.5);
  } else if (name === 'land') { const o = ctx.createOscillator(); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.08); const g = ctx.createGain(); env(g, t, 0.002, 0.12, 0.08); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 0.12);
  } else if (name === 'lane') { const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = 2; const g = ctx.createGain(); env(g, t, 0.01, 0.05, 0.09); n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + 0.12);
  } else if (name === 'stumble') { const o = ctx.createOscillator(); o.type = 'square'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.18); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600; const g = ctx.createGain(); env(g, t, 0.003, 0.3, 0.2); o.connect(lp); lp.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 0.25); sfx('thud');
  } else if (name === 'thud') { const n = noise(); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400; const g = ctx.createGain(); env(g, t, 0.003, 0.5, 0.22); n.connect(lp); lp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + 0.3); kickFx(t);
  } else if (name === 'crash') { sfx('thud'); const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2500; bp.Q.value = 0.6; const g = ctx.createGain(); env(g, t + 0.02, 0.005, 0.25, 0.5); n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + 0.6);
  } else if (name === 'bark') { // a dog's "wuf": a rough tone with a quick pitch drop through a mouth-like filter, twice
    for (const dt of a.once ? [0] : [0, 0.22]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(420, t + dt); o.frequency.exponentialRampToValueAtTime(190, t + dt + 0.12); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 3; const n = noise(); const ng = ctx.createGain(); ng.gain.value = 0.25; n.connect(ng); ng.connect(bp); const g = ctx.createGain(); env(g, t + dt, 0.008, 0.32, 0.13); o.connect(bp); bp.connect(g); g.connect(sfxBus); o.start(t + dt); o.stop(t + dt + 0.2); n.start(t + dt); n.stop(t + dt + 0.2); }
  } else if (name === 'busHorn') { // a Kerala private bus's musical air horn: a short bright tune
    const tune = a.tune || [0, 4, 7, 12, 7]; tune.forEach((iv, i) => { const tt = t + i * 0.11; for (const det of [-6, 6]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(69 + iv); o.detune.value = det; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 1.1; const g = ctx.createGain(); env(g, tt, 0.01, 0.09, 0.1, 0.05); g.gain.setTargetAtTime(0.0001, tt + 0.1, 0.02); o.connect(bp); bp.connect(g); g.connect(sfxBus); o.start(tt); o.stop(tt + 0.18); } });
  } else if (name === 'autoHorn') { for (const dt of [0, 0.16]) { const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 520; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 2; const g = ctx.createGain(); env(g, t + dt, 0.005, 0.1, 0.1, 0.06); g.gain.setTargetAtTime(0.0001, t + dt + 0.11, 0.01); o.connect(bp); bp.connect(g); g.connect(sfxBus); o.start(t + dt); o.stop(t + dt + 0.16); }
  } else if (name === 'moo') { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(140, t); o.frequency.linearRampToValueAtTime(110, t + 0.7); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(400, t); lp.frequency.linearRampToValueAtTime(900, t + 0.3); lp.frequency.linearRampToValueAtTime(350, t + 0.8); const g = ctx.createGain(); env(g, t, 0.15, 0.22, 0.7); o.connect(lp); lp.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 0.95);
  } else if (name === 'power') { [0, 2, 4, 7].forEach((d, i) => pluckFx(t + i * 0.06, note(d, 1), 0.14));
  } else if (name === 'chaya') { [0, 2, 3, 4, 7].forEach((d, i) => pluckFx(t + i * 0.05, note(d, 1), 0.15)); const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(300, t); bp.frequency.exponentialRampToValueAtTime(3000, t + 0.5); const g = ctx.createGain(); env(g, t, 0.05, 0.12, 0.5); n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + 0.6);
  } else if (name === 'shield') { pluckFx(t, note(4, 1), 0.2); pluckFx(t + 0.08, note(2, 1), 0.15); sfx('thud');
  } else if (name === 'mission') { [0, 2, 4, 5, 7].forEach((d, i) => pluckFx(t + i * 0.08, note(d, 1), 0.16)); chendaHit(t + 0.45, 0.3, sfxBus);
  } else if (name === 'record') { [0, 4, 7, 9, 12].forEach((d, i) => pluckFx(t + i * 0.09, ROOT + d + 12, 0.18)); for (let i = 0; i < 6; i++) chendaHit(t + 0.5 + i * 0.08, 0.25, sfxBus);
  } else if (name === 'zone') { for (let i = 0; i < 4; i++) chendaHit(t + i * 0.09, 0.22, sfxBus);
  } else if (name === 'turn') { const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(800, t); bp.frequency.exponentialRampToValueAtTime(300, t + 0.25); const g = ctx.createGain(); env(g, t, 0.02, 0.15, 0.25); n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + 0.3);
  } else if (name === 'splash') { const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1200; bp.Q.value = 0.7; const g = ctx.createGain(); env(g, t, 0.005, 0.25, 0.35); n.connect(bp); bp.connect(g); g.connect(sfxBus); n.start(t); n.stop(t + 0.4);
  } else if (name === 'near') { pluckFx(t, note(3, 1), 0.08); pluckFx(t + 0.05, note(5, 1), 0.08);
  } else if (name === 'click') { pluckFx(t, note(2, 1), 0.08);
  } else if (name === 'count') { pluckFx(t, a.hi ? note(5, 1) : note(0, 1), 0.16);
  }
}
function kickFx(t) { const o = ctx.createOscillator(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15); const g = ctx.createGain(); env(g, t, 0.003, 0.4, 0.2); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 0.25); }
function pluckFx(t, m, v) { const f = mtof(m); const g = ctx.createGain(); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = f * 4; for (const det of [-5, 5]) { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = det; o.connect(lp); o.start(t); o.stop(t + 0.5); } lp.connect(g); env(g, t, 0.004, v, 0.35); g.connect(sfxBus); g.connect(verb); }

// ---------- the street around the runner: footsteps, breath, traffic, crowd, crows, wind ----------
// A low traffic rumble and a crowd murmur in the town, wind that rises with speed, rain on the road, and his own feet.
let amb = null;
function loopNoise(type, f, q, gain) { const s = ctx.createBufferSource(); s.buffer = (noise(), noiseBuf); s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0.0001; s.connect(fl); fl.connect(g); g.connect(sfxBus); s.start(0, Math.random()); return { s, fl, g, base: gain }; }
export function ambStart() {
  if (!ctx || amb) return;
  amb = { traffic: loopNoise('lowpass', 180, 0.7, 0.09), crowd: loopNoise('bandpass', 650, 0.9, 0.035), wind: loopNoise('highpass', 900, 0.5, 0.05), rain: loopNoise('highpass', 2600, 0.4, 0.05) };
  // the crowd murmur rises and falls like voices
  const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.7; lg.gain.value = 220; lfo.connect(lg); lg.connect(amb.crowd.fl.frequency); lfo.start();
}
export function ambSet(o) {
  if (!ctx || !amb) return; const t = ctx.currentTime, k = soundOn ? 1 : 0;
  const set = (n, v) => amb[n].g.gain.setTargetAtTime(Math.max(0.0001, v * amb[n].base * k), t, 0.4);
  set('traffic', o.on ? (o.town ? 1 : 0.35) : 0); set('crowd', o.on ? o.town * (0.6 + 0.4 * festival) : 0); set('wind', o.on ? Math.min(1, Math.max(0, (o.speed - 8) / 10)) : 0); set('rain', o.rain ? 1 : 0);
}
let stepN = 0;
export function footstep(o = {}) {
  if (!ctx || !soundOn) return; const t = ctx.currentTime; stepN++;
  // the heel: a soft low thump; on the bridge it is hollow and woody; on wet road a little splash
  const n = noise(); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = o.bridge ? 700 : 420; const g = ctx.createGain(); n.connect(lp); lp.connect(g); g.connect(sfxBus); env(g, t, 0.004, 0.12 + Math.random() * 0.04, 0.07); n.start(t, Math.random() * 0.5); n.stop(t + 0.12);
  const o2 = ctx.createOscillator(); o2.frequency.setValueAtTime(o.bridge ? 150 : 95, t); o2.frequency.exponentialRampToValueAtTime(50, t + 0.06); const g2 = ctx.createGain(); o2.connect(g2); g2.connect(sfxBus); env(g2, t, 0.003, 0.06, 0.06); o2.start(t); o2.stop(t + 0.1);
  if (o.wet) { const w = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2200; bp.Q.value = 1.2; const gw = ctx.createGain(); w.connect(bp); bp.connect(gw); gw.connect(sfxBus); env(gw, t + 0.01, 0.004, 0.05, 0.09); w.start(t, Math.random() * 0.5); w.stop(t + 0.14); }
  // breath on every second step, heavier the longer he runs
  if (stepN % 2 === 0 && o.breath > 0.05) { const b = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.8; const gb = ctx.createGain(); b.connect(bp); bp.connect(gb); gb.connect(sfxBus); env(gb, t + 0.02, 0.05, 0.035 * o.breath, 0.18); b.start(t, Math.random() * 0.5); b.stop(t + 0.3); }
}
export function streetSfx(kind) {
  if (!ctx || !soundOn) return; const t = ctx.currentTime;
  if (kind === 'crow') { for (const d of [0, 0.32]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(620, t + d); o.frequency.exponentialRampToValueAtTime(430, t + d + 0.22); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 3; const g = ctx.createGain(); o.connect(bp); bp.connect(g); g.connect(sfxBus); env(g, t + d, 0.02, 0.05, 0.2); o.start(t + d); o.stop(t + d + 0.3); } }
  else if (kind === 'farHorn') { const f = 380 + Math.random() * 200; for (const d of [0, 0.18]) { const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = f; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; const g = ctx.createGain(); o.connect(lp); lp.connect(g); g.connect(verb || sfxBus); env(g, t + d, 0.01, 0.025, 0.12); o.start(t + d); o.stop(t + d + 0.16); } }
  else if (kind === 'bell') { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = 1760; const g = ctx.createGain(); o.connect(g); g.connect(sfxBus); env(g, t, 0.003, 0.04, 0.25); o.start(t); o.stop(t + 0.3); const o3 = ctx.createOscillator(); o3.type = 'triangle'; o3.frequency.value = 1760; const g3 = ctx.createGain(); o3.connect(g3); g3.connect(sfxBus); env(g3, t + 0.12, 0.003, 0.04, 0.25); o3.start(t + 0.12); o3.stop(t + 0.42); }
  else if (kind === 'scrape') { const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.8; const g = ctx.createGain(); n.connect(bp); bp.connect(g); g.connect(sfxBus); env(g, t, 0.01, 0.12, 0.35); n.start(t, Math.random() * 0.5); n.stop(t + 0.4); }
  else if (kind === 'oof') { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.18); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; const g = ctx.createGain(); o.connect(lp); lp.connect(g); g.connect(sfxBus); env(g, t, 0.01, 0.06, 0.2); o.start(t); o.stop(t + 0.25); }
}

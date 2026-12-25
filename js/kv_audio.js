// ആമിയും കിട്ടുവും: കാട്ടുവഴി — sound, all made on the phone with Web Audio (nothing downloads):
// a soft flute-and-guitar tune in a Kerala pentatonic scale, town / market / river / rain ambience, and small sound effects.
// Kept smooth on purpose: soft attacks, warm low-pass, a little room echo, no square or buzzy tones.

export function makeAudio() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return dummy();
  let ac = null, master, musicBus, ambBus, sfxBus, verb, started = false, muted = false;
  const amb = {}; let musicOn = false, mood = 'town', nextT = 0, step = 0, timer = 0;
  function init() {
    if (ac) return; ac = new AC();
    master = ac.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ac.destination);
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.connect(master);
    verb = ac.createConvolver(); verb.buffer = impulse(2.2); const vg = ac.createGain(); vg.gain.value = 0.28; verb.connect(vg); vg.connect(comp);
    musicBus = ac.createGain(); musicBus.gain.value = 0.32; musicBus.connect(comp); musicBus.connect(verb);
    ambBus = ac.createGain(); ambBus.gain.value = 0.55; ambBus.connect(comp);
    sfxBus = ac.createGain(); sfxBus.gain.value = 0.7; sfxBus.connect(comp); const sv = ac.createGain(); sv.gain.value = 0.35; sfxBus.connect(sv); sv.connect(verb);
  }
  function impulse(sec) { const n = ac.sampleRate * sec, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); } return b; }
  let noiseBuf = null; function noise() { if (noiseBuf) return noiseBuf; const n = ac.sampleRate * 3; noiseBuf = ac.createBuffer(1, n, ac.sampleRate); const d = noiseBuf.getChannelData(0); let b = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b = (b + 0.02 * w) / 1.02; d[i] = w * 0.5 + b * 3; } return noiseBuf; }
  function nsrc(loop = true) { const s = ac.createBufferSource(); s.buffer = noise(); s.loop = loop; return s; }
  function env(gn, t, a, peak, d, rel = 0) { gn.gain.cancelScheduledValues(t); gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(peak, t + a); gn.gain.exponentialRampToValueAtTime(0.0001, t + a + d + rel); }

  // ---------------- music
  const SCALE = [0, 2, 4, 7, 9]; // mohanam-like pentatonic
  const ROOT = 62; // D
  const midi = m => 440 * Math.pow(2, (m - 69) / 12);
  function flute(t, m, dur, vol = 0.22) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), gn = ac.createGain(), lp = ac.createBiquadFilter(), vib = ac.createOscillator(), vg = ac.createGain();
    o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = midi(m); o2.frequency.value = midi(m) * 2.001;
    vib.frequency.value = 5.2; vg.gain.value = midi(m) * 0.006; vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
    const g2 = ac.createGain(); g2.gain.value = 0.12; o2.connect(g2); g2.connect(lp); o.connect(lp);
    lp.type = 'lowpass'; lp.frequency.value = 2600; lp.connect(gn); gn.connect(musicBus);
    // breath
    const br = nsrc(false), bf = ac.createBiquadFilter(), bg = ac.createGain(); bf.type = 'bandpass'; bf.frequency.value = midi(m) * 2; bf.Q.value = 6; br.connect(bf); bf.connect(bg); bg.connect(gn); env(bg, t, 0.05, 0.05, dur * 0.5);
    gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(vol, t + 0.09); gn.gain.setValueAtTime(vol, t + dur * 0.7); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
    for (const x of [o, o2, vib]) { x.start(t); x.stop(t + dur + 0.3); } br.start(t); br.stop(t + dur);
  }
  const pluckCache = new Map();
  function pluckBuf(m) { if (pluckCache.has(m)) return pluckCache.get(m); const f = midi(m), sr = ac.sampleRate, len = Math.floor(sr * 1.6), b = ac.createBuffer(1, len, sr), d = b.getChannelData(0); const p = Math.floor(sr / f); const ring = new Float32Array(p); for (let i = 0; i < p; i++) ring[i] = Math.random() * 2 - 1; let idx = 0; for (let i = 0; i < len; i++) { const nx = (idx + 1) % p; const v = (ring[idx] + ring[nx]) * 0.4985; d[i] = ring[idx]; ring[idx] = v; idx = nx; } pluckCache.set(m, b); return b; }
  function pluck(t, m, vol = 0.3) { const s = ac.createBufferSource(); s.buffer = pluckBuf(m); const gn = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; gn.gain.value = vol; s.connect(lp); lp.connect(gn); gn.connect(musicBus); s.start(t); }
  function drum(t, low = true, vol = 0.25) { // soft idakka-like tap
    const o = ac.createOscillator(), gn = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(low ? 150 : 260, t); o.frequency.exponentialRampToValueAtTime(low ? 70 : 140, t + 0.18); o.connect(gn); gn.connect(musicBus); env(gn, t, 0.005, vol, 0.22); o.start(t); o.stop(t + 0.3);
    const n = nsrc(false), f = ac.createBiquadFilter(), ng = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 1.2; n.connect(f); f.connect(ng); ng.connect(musicBus); env(ng, t, 0.002, vol * 0.25, 0.05); n.start(t); n.stop(t + 0.1);
  }
  const CHORDS = [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]]; // I vi IV V
  let phrase = [];
  function schedule() {
    if (!musicOn || !ac) return;
    const spb = mood === 'tense' ? 0.62 : 0.36; // seconds per eighth
    while (nextT < ac.currentTime + 0.6) {
      const t = nextT, bar = Math.floor(step / 8) % 4, s8 = step % 8;
      if (mood === 'tense') {
        if (s8 === 0) { pluck(t, ROOT - 12 + [0, -2, -4, -5][bar], 0.32); drum(t, true, 0.3); }
        if (s8 === 4) drum(t, false, 0.18);
        if (s8 === 2 || s8 === 6) pluck(t, ROOT + [3, 2, 0, 2][bar], 0.12);
      } else {
        const ch = CHORDS[bar];
        if ([0, 2, 3, 5, 6].includes(s8)) pluck(t, ROOT - 12 + ch[[0, 1, 2, 1, 2][[0, 2, 3, 5, 6].indexOf(s8)]] + (s8 === 0 ? -12 : 0), s8 === 0 ? 0.34 : 0.2);
        if (s8 === 0 && mood === 'happy') drum(t, true, 0.2); if (s8 === 4 && mood === 'happy') drum(t, false, 0.12);
        if (!phrase.length && s8 === 0 && Math.random() < 0.75) { let deg = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < 6; i++) { deg = Math.max(0, Math.min(9, deg + [-1, 1, 1, -1, 2, -2, 0][Math.floor(Math.random() * 7)])); phrase.push(Math.random() < 0.18 ? null : deg); } }
        if (s8 % 2 === 0 && phrase.length) { const d = phrase.shift(); if (d != null) { const m = ROOT + SCALE[d % 5] + 12 * Math.floor(d / 5); flute(t, m, spb * (phrase.length ? 1.9 : 3.6)); } }
      }
      nextT += spb; step++;
    }
    timer = setTimeout(schedule, 150);
  }

  // ---------------- ambience
  function ambNode(name) {
    if (amb[name]) return amb[name];
    const gn = ac.createGain(); gn.gain.value = 0; gn.connect(ambBus); const n = nsrc(); const f = ac.createBiquadFilter();
    if (name === 'town') { f.type = 'lowpass'; f.frequency.value = 420; }
    else if (name === 'market') { f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.6; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 0.4; lg.gain.value = 250; l.connect(lg); lg.connect(f.frequency); l.start(); }
    else if (name === 'river') { f.type = 'lowpass'; f.frequency.value = 900; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 0.15; lg.gain.value = 350; l.connect(lg); lg.connect(f.frequency); l.start(); }
    else if (name === 'rain') { f.type = 'highpass'; f.frequency.value = 1100; }
    else if (name === 'wind') { f.type = 'bandpass'; f.frequency.value = 400; f.Q.value = 0.8; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 0.2; lg.gain.value = 220; l.connect(lg); lg.connect(f.frequency); l.start(); }
    n.connect(f); f.connect(gn); n.start(); amb[name] = gn; return gn;
  }
  const birdTimers = [];
  function birds(on) { // a few soft birds now and then (not beeps: short glides)
    birdTimers.forEach(clearTimeout); birdTimers.length = 0; if (!on) return;
    const tick = () => { if (!ac || muted) { birdTimers.push(setTimeout(tick, 3000)); return; } const t = ac.currentTime + 0.05; const f0 = 2400 + Math.random() * 1600; for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++) chirp(t + i * 0.13, f0 * (1 + Math.random() * 0.1), f0 * 1.3, 0.09, 0.035, Math.random() * 1.4 - 0.7); birdTimers.push(setTimeout(tick, 2500 + Math.random() * 5000)); };
    birdTimers.push(setTimeout(tick, 1500));
  }
  function chirp(t, f0, f1, dur, vol, pan = 0) { const o = ac.createOscillator(), gn = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); env(gn, t, 0.012, vol, dur); o.connect(gn); if (p) { p.pan.value = pan; gn.connect(p); p.connect(sfxBus); } else gn.connect(sfxBus); o.start(t); o.stop(t + dur + 0.05); }

  // ---------------- sound effects
  const SFX = {
    tap(t) { const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 3; n.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, t, 0.002, 0.18, 0.04); n.start(t); n.stop(t + 0.08); },
    page(t) { const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'highpass'; f.frequency.setValueAtTime(800, t); f.frequency.linearRampToValueAtTime(3000, t + 0.25); n.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, t, 0.05, 0.12, 0.22); n.start(t); n.stop(t + 0.4); },
    pencil(t) { const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 5200; f.Q.value = 2; n.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, t, 0.01, 0.06, 0.08); n.start(t); n.stop(t + 0.12); },
    chime(t) { [0, 4, 7, 12].forEach((s, i) => { const o = ac.createOscillator(), gn = ac.createGain(); o.type = 'sine'; o.frequency.value = midi(ROOT + 12 + s); o.connect(gn); gn.connect(sfxBus); env(gn, t + i * 0.08, 0.01, 0.12, 1.1); o.start(t + i * 0.08); o.stop(t + i * 0.08 + 1.3); }); },
    found(t) { [7, 12, 16].forEach((s, i) => pluckS(t + i * 0.07, ROOT + s, 0.4)); },
    wrong(t) { [4, 2].forEach((s, i) => pluckS(t + i * 0.14, ROOT + s, 0.3)); },
    jar(t) { for (let i = 0; i < 4; i++) { const o = ac.createOscillator(), gn = ac.createGain(); o.type = 'sine'; o.frequency.value = 2600 + Math.random() * 1800; o.connect(gn); gn.connect(sfxBus); env(gn, t + i * 0.05, 0.002, 0.1, 0.25); o.start(t + i * 0.05); o.stop(t + i * 0.05 + 0.3); } const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 3000; n.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, t + 0.1, 0.01, 0.15, 0.4); n.start(t + 0.1); n.stop(t + 0.6); },
    chitter(t) { for (let i = 0; i < 6; i++) { const tt = t + i * 0.055; const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 3800 + Math.random() * 1200; f.Q.value = 9; n.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, tt, 0.004, 0.3, 0.035); n.start(tt); n.stop(tt + 0.06); } },
    dub(t) { const o = ac.createOscillator(), gn = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.2); o.connect(gn); gn.connect(sfxBus); env(gn, t, 0.005, 0.5, 0.25); o.start(t); o.stop(t + 0.35); },
    tok(t) { const o = ac.createOscillator(), gn = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(700, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.05); o.connect(gn); gn.connect(sfxBus); env(gn, t, 0.002, 0.35, 0.07); o.start(t); o.stop(t + 0.12); SFX.tap(t); },
    horn(t) { const f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'lowpass'; f.frequency.value = 900; f.connect(gn); gn.connect(sfxBus); for (const fr of [392, 494]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr; o.connect(f); o.start(t); o.stop(t + 0.75); } gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(0.08, t + 0.04); gn.gain.setValueAtTime(0.08, t + 0.55); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.75); },
    thunder(t) { const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(80, t + 2.5); n.connect(f); f.connect(gn); gn.connect(sfxBus); gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(0.9, t + 0.15); gn.gain.exponentialRampToValueAtTime(0.0001, t + 2.8); n.start(t); n.stop(t + 3); },
    splash(t) { const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'bandpass'; f.frequency.setValueAtTime(2000, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.4); n.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, t, 0.01, 0.35, 0.4); n.start(t); n.stop(t + 0.6); },
    whoosh(t) { const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'bandpass'; f.Q.value = 1.5; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.3); n.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, t, 0.08, 0.25, 0.25); n.start(t); n.stop(t + 0.5); },
    hornbill(t) { for (let i = 0; i < 4; i++) { const tt = t + i * 0.32; const o = ac.createOscillator(), f = ac.createBiquadFilter(), gn = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(300, tt); o.frequency.exponentialRampToValueAtTime(230, tt + 0.2); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 2; o.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, tt, 0.02, 0.07, 0.22); o.start(tt); o.stop(tt + 0.3); } },
    win(t) { [0, 4, 7, 12, 16].forEach((s, i) => pluckS(t + i * 0.11, ROOT + s, 0.42)); [0, 0.22, 0.44, 0.55].forEach((d, i) => drumS(t + d, i % 2 === 0)); setTimeout(() => SFX.chime(ac.currentTime), 650); },
    creak(t) { const o = ac.createOscillator(), f = ac.createBiquadFilter(), gn = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(90, t); o.frequency.linearRampToValueAtTime(140, t + 0.35); f.type = 'bandpass'; f.frequency.value = 600; f.Q.value = 6; o.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, t, 0.05, 0.06, 0.3); o.start(t); o.stop(t + 0.45); },
    eat(t) { for (let i = 0; i < 4; i++) { const n = nsrc(false), f = ac.createBiquadFilter(), gn = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 1500 + Math.random() * 800; f.Q.value = 3; n.connect(f); f.connect(gn); gn.connect(sfxBus); env(gn, t + i * 0.12, 0.003, 0.18, 0.05); n.start(t + i * 0.12); n.stop(t + i * 0.12 + 0.08); } },
  };
  function pluckS(t, m, vol) { const s = ac.createBufferSource(); s.buffer = pluckBuf(m); const gn = ac.createGain(); gn.gain.value = vol; s.connect(gn); gn.connect(sfxBus); s.start(t); }
  function drumS(t, low) { const o = ac.createOscillator(), gn = ac.createGain(); o.frequency.setValueAtTime(low ? 160 : 280, t); o.frequency.exponentialRampToValueAtTime(low ? 70 : 140, t + 0.18); o.connect(gn); gn.connect(sfxBus); env(gn, t, 0.004, 0.35, 0.2); o.start(t); o.stop(t + 0.3); }

  return {
    start() { init(); if (ac.state === 'suspended') ac.resume(); started = true; },
    get ok() { return !!ac; },
    mute(m) { muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : 0.9, ac.currentTime, 0.05); },
    get muted() { return muted; },
    music(on, md) { if (!ac) return; if (md) mood = md; if (on && !musicOn) { musicOn = true; nextT = ac.currentTime + 0.1; step = 0; schedule(); } else if (!on) { musicOn = false; clearTimeout(timer); } },
    setMood(md) { if (md !== mood) { mood = md; phrase = []; step = 0; } },
    amb(name, vol, ramp = 1.5) { if (!ac) return; const gn = ambNode(name); gn.gain.setTargetAtTime(vol * ({ town: 0.5, market: 0.35, river: 0.6, rain: 0.45, wind: 0.5 }[name] || 0.5), ac.currentTime, ramp / 3); },
    birds,
    sfx(name) { if (!ac || muted) return; const f = SFX[name]; if (f) f(ac.currentTime + 0.01); },
    bird(pan) { if (!ac || muted) return; const t = ac.currentTime + 0.02; for (let i = 0; i < 3; i++) chirp(t + i * 0.16, 3600, 4300, 0.08, 0.16, pan); }, // the kingfisher's sharp "chee-chee-chee"
    stop() { musicOn = false; clearTimeout(timer); birds(false); if (ac) { try { ac.close(); } catch { } } ac = null; },
  };
}
function dummy() { const f = () => { }; return { start: f, ok: false, mute: f, muted: true, music: f, setMood: f, amb: f, birds: f, sfx: f, bird: f, stop: f }; }

// ആമിയും കിട്ടുവും: കാട്ടുവഴി (Aamiyum Kittuvum: Kaattuvazhi) — a kids & family story adventure.
// Aami, a nine-year-old from Mannarkkad, finds Kittu, a Malabar giant squirrel who fell asleep in a banana pickup at
// Mukkali and woke up at the Mannarkkad bus stand, and takes him home towards Silent Valley. On the way she draws the
// birds and animals she meets in her grandfather's old "kaattupusthakam" (forest notebook).
// Level 1: Mannarkkad bus stand → the market road → Kunthipuzha. Opened from the 🌿 button on the side of
// നാട്ടുവഴി, or on its own page (kaattuvazhi.html). Everything is drawn and played in code; nothing extra downloads.
import * as A from './kv_art.js';
import { makeAudio } from './kv_audio.js';

const $ = id => document.getElementById(id);
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const GY = 74; // the ground line (feet), in units of a hundredth of the screen height
const KEY = 'kv_save1';
function pickLang() { try { const s = localStorage.getItem('nv_lang'); if (s === 'en' || s === 'ml') return s; if (localStorage.getItem('nv_profile')) return 'ml'; } catch { } return (navigator.languages || [navigator.language || '']).some(l => (l || '').toLowerCase().startsWith('ml')) ? 'ml' : 'en'; }

// who speaks: name and colour of the little name chip, and a voice pitch for the phone's own read-aloud (when it has one)
const WHO = {
  aami: { ml: 'ആമി', en: 'Aami', c: '#ea4f8c', p: 1.45, r: 1.0 },
  kittu: { ml: 'കിട്ടു', en: 'Kittu', c: '#b9572f', p: 1.9, r: 1.18 },
  achan: { ml: 'അച്ഛൻ', en: 'Achan', c: '#3c6fb0', p: 0.85, r: 0.95 },
  balettan: { ml: 'ബാലേട്ടൻ', en: 'Balettan', c: '#2e6b3a', p: 0.8, r: 0.95 },
  conductor: { ml: 'കണ്ടക്ടർ', en: 'Conductor', c: '#555', p: 0.9, r: 1.1 },
  lady: { ml: 'ബസ്സിലെ ചേച്ചി', en: 'Lady on the bus', c: '#8a3d8a', p: 1.15, r: 1.0 },
  kid: { ml: 'സ്കൂൾ കുട്ടി', en: 'School kid', c: '#d9662b', p: 1.6, r: 1.15 },
  januvechi: { ml: 'ജാനുവേച്ചി', en: 'Januvechi', c: '#9a4a1a', p: 1.05, r: 0.88 },
  ramettan: { ml: 'രാമേട്ടൻ', en: 'Ramettan', c: '#2a5a7a', p: 0.75, r: 0.88 },
  note: { ml: 'അപ്പൂപ്പന്റെ കുറിപ്പ്', en: "Grandpa's note", c: '#6b5030', p: 0.8, r: 0.9 },
};
// creatures for the notebook
const CREATURES = [
  { id: 'kittu', ml: 'മലയണ്ണാൻ', en: 'Malabar giant squirrel', zone: 1, main: true, noteMl: 'ഉയർന്ന മരങ്ങളിൽ ജീവിക്കും. ഒറ്റച്ചാട്ടത്തിൽ 6 മീറ്റർ വരെ. നിലത്തിറങ്ങുന്നത് അപൂർവം.', noteEn: 'Lives high in tall trees. Leaps up to 6 metres in one jump. Rarely comes down to the ground.' },
  { id: 'drongo', ml: 'ആനറാഞ്ചി', en: 'Black drongo', zone: 1, main: false, noteMl: 'കറുത്ത നിറം, രണ്ടായി പിരിഞ്ഞ വാൽ. ചെറിയ പക്ഷിയാണെങ്കിലും കാക്കയെപ്പോലും ഓടിക്കും.', noteEn: 'All black with a forked tail. Small, yet brave enough to chase away crows.' },
  { id: 'sunbird', ml: 'തേൻകുരുവി', en: 'Purple sunbird', zone: 2, main: false, noteMl: 'വളഞ്ഞ നീണ്ട കൊക്ക്. പൂക്കളിൽ നിന്ന് തേൻ കുടിക്കും. വെയിലിൽ തിളങ്ങുന്ന നീല-പർപ്പിൾ നിറം.', noteEn: 'Long curved beak for drinking nectar from flowers. Shines blue-purple in the sun.' },
  { id: 'kingfisher', ml: 'പൊന്മ', en: 'Kingfisher', zone: 3, main: true, noteMl: 'പുഴയിലെ മീൻപിടുത്തക്കാരൻ. വെള്ളം തെളിഞ്ഞ് ഒഴുകുന്നിടത്താണ് ഇവന്റെ ഇഷ്ടം.', noteEn: 'The fisher of the river. Likes places where the water runs clear.' },
  { id: 'heron', ml: 'കുളക്കൊക്ക്', en: 'Pond heron', zone: 3, main: true, noteMl: 'അനങ്ങാതെ നിന്നാൽ ആർക്കും കാണാൻ പറ്റില്ല. പറക്കുമ്പോൾ മാത്രം വെള്ള ചിറക് കാണാം.', noteEn: 'Stands so still you can hardly see it. Its white wings show only when it flies.' },
];
const ITEMS = { chips: { ml: 'ഉപ്പേരിപ്പൊതി', en: 'Banana chips', e: '🍌' }, umbrella: { ml: 'കാലൻകുട', en: 'Umbrella', e: '☂️' } };
const ZONES = [null,
  { ml: 'മണ്ണാർക്കാട് ബസ് സ്റ്റാൻഡ്', en: 'Mannarkkad bus stand', w: 250 },
  { ml: 'ചന്ത റോഡ്', en: 'The market road', w: 200 },
  { ml: 'കുന്തിപ്പുഴ', en: 'Kunthipuzha', w: 205 },
];

/** C: { onCoins(n), toast(text), sound(on), onClose(), standalone } */
export function openKaattuvazhi(C = {}) {
  if ($('kvWrap')) return;
  injectCss();
  let LANG = pickLang();
  const T = (ml, en) => LANG === 'en' ? en : ml;
  const W = document.createElement('div'); W.id = 'kvWrap';
  W.innerHTML = `<canvas id="kvCv"></canvas>
    <div id="kvHud"><button id="kvX" aria-label="close">✕</button><div id="kvGoal" class="hidden"></div><div class="kvR"><button id="kvSnd" aria-label="sound">🔊</button><button id="kvBook" aria-label="notebook">📖</button></div></div>
    <div id="kvPocket"></div>
    <div id="kvAct" class="hidden"></div>
    <div id="kvSay" class="hidden"><div class="who"></div><div class="txt"></div><i>▼</i></div>
    <div id="kvJournal" class="hidden"></div>
    <div id="kvCard" class="hidden"></div>
    <div id="kvFade"></div>`;
  document.body.appendChild(W); document.body.classList.add('inKv'); C.sound?.(false);
  const cv = $('kvCv'); const g = cv.getContext('2d');
  let dpr = 1, sc = 10, oy = 0, VW = 60;
  const chunks = new Map(); const CW = 60;
  function fit() { dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); sc = Math.min(cv.height / 100, cv.width / 64); VW = cv.width / sc; oy = Math.min(cv.height * 0.78 - GY * sc, cv.height - 82 * sc); chunks.clear(); }
  fit(); addEventListener('resize', fit);
  const au = makeAudio();

  // ---------------- save
  let save = {}; try { save = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { }
  save.creatures = save.creatures || []; save.items = save.items || []; save.stamps = save.stamps || [];
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { } };

  // ---------------- world state
  let zone = 0, ZW = 200, cam = 0, tNow = 0, dark = 0, rain = 0, rainbow = 0, fadeA = 0, closed = false;
  const aami = { x: 40, dir: 1, ph: 0, moving: false, target: null, speed: 17, mood: 'happy', talk: false, umbrella: false, wet: false, blink: 0, wave: false, vis: true };
  const kittu = { x: 0, y: GY, dir: 1, ph: 0, moving: false, follow: false, mood: 'happy', talk: false, vis: false, blink: 0, pose: 'stand', wave: false, path: null, wet: false };
  let npcs = []; let hots = []; let fx = []; let drops = []; let crumbs = [];
  let mode = 'explore'; // explore | say | cut | sketch | pole | card
  let hint = null, idle = 0, look = null, wrongs = 0, rescued = false;
  const W_ = {}; // per-zone things that move: bunch shake, mango, kingfisher, water level, pole...
  const waits = []; // {t, res}

  // ---------------- small async helpers for the story
  const wait = s => new Promise(res => waits.push({ t: tNow + s, res }));
  let walkRes = null;
  function walkTo(x, who = aami) { return new Promise(res => { who.target = clamp(x, 4, ZW - 4); who.onArrive = res; }); }
  function goal(ml, en) { const el = $('kvGoal'); if (!ml) { el.classList.add('hidden'); return; } el.textContent = T(ml, en); el.classList.remove('hidden'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  let hotRes = null, hotIds = null;
  function waitHot(ids) { hotIds = ids; mode = 'explore'; idle = 0; return new Promise(res => { hotRes = res; }); }
  function waitReach(x) { mode = 'explore'; return new Promise(res => { W_.reach = { x, res }; }); }
  let actRes = null;
  function actButton(label, cls = '') { const b = $('kvAct'); b.innerHTML = `<button class="${cls}">${label}</button>`; b.classList.remove('hidden'); return new Promise(res => { actRes = res; b.firstChild.onclick = e => { e.stopPropagation(); b.classList.add('hidden'); actRes = null; au.sfx('tap'); res(); }; }); }

  // ---------------- dialogue (with the phone's own read-aloud as a stand-in voice, when it has one for the language)
  let sayState = null;
  let voices = []; const loadVoices = () => { try { voices = speechSynthesis.getVoices() || []; } catch { voices = []; } };
  loadVoices(); try { speechSynthesis.onvoiceschanged = loadVoices; } catch { }
  function speak(text, who) {
    if (au.muted || !('speechSynthesis' in window)) return; const want = LANG === 'en' ? 'en' : 'ml';
    const v = voices.find(v => (v.lang || '').toLowerCase().startsWith(want + '-in')) || voices.find(v => (v.lang || '').toLowerCase().startsWith(want)); if (!v) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/[*_]/g, '')); u.voice = v; u.lang = v.lang; u.pitch = clamp(WHO[who]?.p || 1, 0, 2); u.rate = WHO[who]?.r || 1; u.volume = 0.95; speechSynthesis.speak(u); } catch { }
  }
  function say(who, ml, en, o = {}) {
    return new Promise(res => {
      const text = T(ml, en); const w = WHO[who] || WHO.note; const box = $('kvSay');
      box.querySelector('.who').textContent = T(w.ml, w.en); box.querySelector('.who').style.background = w.c;
      box.className = who === 'note' ? 'note' : ''; box.querySelector('.txt').textContent = '';
      const prevMode = mode === 'say' ? (sayState?.prev || 'cut') : mode; mode = 'say';
      sayState = { who, text, n: 0, done: false, res, prev: prevMode, mood: o.mood };
      setTalk(who, true, o.mood); speak(text, who);
    });
  }
  function setTalk(who, on, mood) {
    aami.talk = on && who === 'aami'; kittu.talk = on && who === 'kittu';
    for (const n of npcs) n.talk = on && n.id === who;
    if (on && mood) { if (who === 'aami') aami.mood = mood; if (who === 'kittu') kittu.mood = mood; }
  }
  function advanceSay() {
    const s = sayState; if (!s) return;
    if (!s.done) { s.n = s.text.length; s.done = true; $('kvSay').querySelector('.txt').textContent = s.text; setTalk(s.who, false); return; }
    au.sfx('tap'); try { speechSynthesis.cancel(); } catch { }
    $('kvSay').classList.add('hidden'); setTalk(s.who, false); mode = s.prev === 'say' ? 'cut' : s.prev; sayState = null; s.res();
  }

  // ---------------- notebook (journal)
  function addCreature(id) { if (!save.creatures.includes(id)) { save.creatures.push(id); store(); } }
  function addItem(id) { if (!save.items.includes(id)) { save.items.push(id); store(); } pocket(); popToast(`${ITEMS[id].e} ${T(ITEMS[id].ml, ITEMS[id].en)} ${T('സഞ്ചിയിൽ', 'in the bag')}`); }
  function pocket() { const p = $('kvPocket'); p.innerHTML = save.items.map(i => `<button data-i="${i}" class="${W_.pocketGlow === i ? 'glow' : ''}">${ITEMS[i].e}</button>`).join(''); p.querySelectorAll('button').forEach(b => b.onclick = e => { e.stopPropagation(); useItem(b.dataset.i); }); }
  let itemRes = null;
  function waitItem(id) { W_.pocketGlow = id; pocket(); mode = 'explore'; return new Promise(res => { itemRes = { id, res }; }); }
  function useItem(id) {
    if (itemRes && itemRes.id === id) { const r = itemRes; itemRes = null; W_.pocketGlow = null; pocket(); au.sfx('whoosh'); r.res(); return; }
    au.sfx('tap'); popToast(`${ITEMS[id].e} ${T(ITEMS[id].ml, ITEMS[id].en)}`);
  }
  function popToast(t) { const d = document.createElement('div'); d.className = 'kvToast'; d.textContent = t; W.appendChild(d); setTimeout(() => d.remove(), 2400); }
  let journalRes = null;
  function openJournal(tab = 'animals', highlight) {
    au.sfx('page'); const J = $('kvJournal'); J.classList.remove('hidden'); const prev = mode; mode = 'card';
    const tabs = [['animals', T('ജീവികൾ', 'Creatures')], ['bag', T('സഞ്ചി', 'Bag')], ['route', T('വഴി', 'Route')], ['grandpa', T('അപ്പൂപ്പന്റെ പേജ്', "Grandpa's page")]];
    const render = tb => {
      let body = '';
      if (tb === 'animals') body = `<div class="kvGrid">${CREATURES.map(c => { const has = save.creatures.includes(c.id); return `<div class="kvCr ${has ? '' : 'no'} ${highlight === c.id ? 'new' : ''}"><canvas data-c="${c.id}" width="220" height="170"></canvas><b>${has ? T(c.ml, c.en) : '? ? ?'}</b>${has ? `<small>${T(c.noteMl, c.noteEn)}</small>` : `<small>${c.main ? T('ലെവൽ 1-ൽ കാണാം', 'Found in level 1') : T('ഒളിച്ചിരിക്കുന്ന ബോണസ്', 'A hidden bonus')}</small>`}</div>`; }).join('')}</div><p class="kvCount">${save.creatures.length} / ${CREATURES.length} ${T('ജീവികൾ', 'creatures')}</p>`;
      else if (tb === 'bag') body = save.items.length ? `<div class="kvBag">${save.items.map(i => `<div><span>${ITEMS[i].e}</span><b>${T(ITEMS[i].ml, ITEMS[i].en)}</b></div>`).join('')}</div>` : `<p class="kvEmpty">${T('സഞ്ചി ഇപ്പോൾ കാലിയാണ്. വഴിയിൽ ആളുകൾ തരുന്നത് ഇവിടെ വരും.', 'The bag is empty. Things people give you on the way go here.')}</p>`;
      else if (tb === 'route') body = `<canvas class="kvRoute" width="640" height="420"></canvas>`;
      else body = `<div class="kvGp"><canvas class="kvMac" width="520" height="360"></canvas><p class="hand">"${T('ഇവനെ നേരിട്ട് കാണണം', 'You must see this one with your own eyes')}"<br><small>— ${T('അപ്പൂപ്പൻ', 'Grandpa')}</small></p><p class="kvEmpty">${T('സിംഹവാലൻ കുരങ്ങ്: സൈലന്റ് വാലിയിൽ മാത്രം കാണുന്ന അപൂർവ കുരങ്ങ്. വെള്ളി നിറത്തിലുള്ള കുഞ്ചിരോമം.', 'Lion-tailed macaque: a rare monkey of the Silent Valley rainforest, with a silver mane.')}</p></div>`;
      J.innerHTML = `<div class="kvBook"><div class="kvTabs">${tabs.map(([k, l]) => `<button data-t="${k}" class="${k === tb ? 'on' : ''}">${l}</button>`).join('')}</div><div class="kvPage">${body}</div><button class="kvClose">${T('പുസ്തകം അടയ്ക്കാം', 'Close the notebook')}</button></div>`;
      J.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { au.sfx('page'); render(b.dataset.t); });
      J.querySelector('.kvClose').onclick = () => { J.classList.add('hidden'); au.sfx('page'); mode = prev === 'card' ? 'explore' : prev; if (journalRes) { const r = journalRes; journalRes = null; r(); } };
      J.querySelectorAll('canvas[data-c]').forEach(c => thumb(c, c.dataset.c, save.creatures.includes(c.dataset.c)));
      const rc = J.querySelector('.kvRoute'); if (rc) routeMap(rc);
      const mc = J.querySelector('.kvMac'); if (mc) { const x = mc.getContext('2d'); paper(x, mc.width, mc.height); x.setTransform(11.5, 0, 0, 11.5, mc.width / 2, mc.height * 0.36); A.macaqueSketch(x); }
    };
    render(tab);
  }
  function waitJournal() { return new Promise(res => { journalRes = res; }); }
  function paper(x, w, h) { x.fillStyle = '#fbf3df'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,150,200,0.25)'; x.lineWidth = 1; for (let y = 24; y < h; y += 24) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } }
  function thumb(c, id, has) {
    const x = c.getContext('2d'); paper(x, c.width, c.height);
    x.save(); const s = 9; x.setTransform(s, 0, 0, s, c.width / 2, c.height * 0.86);
    if (!has) x.globalAlpha = 0.18;
    drawCreature(x, id, 0);
    x.restore(); if (!has) { x.fillStyle = 'rgba(80,60,40,0.55)'; x.font = '700 54px system-ui'; x.textAlign = 'center'; x.fillText('?', c.width / 2, c.height / 2 + 18); }
  }
  function drawCreature(x, id, t) {
    if (id === 'kittu') { x.translate(0, 0); A.drawKittu(x, { t, mood: 'happy', dir: 1 }); }
    else if (id === 'drongo') { x.scale(1.9, 1.9); x.translate(0, -5); A.drawDrongo(x, t); }
    else if (id === 'sunbird') { x.scale(2.6, 2.6); x.translate(0, -3); A.drawSunbird(x, t, false); }
    else if (id === 'kingfisher') { x.scale(2.0, 2.0); x.translate(-1, -4); A.drawKingfisher(x, t, 'perch'); }
    else if (id === 'heron') { x.scale(1.9, 1.9); x.translate(0, -4.5); A.drawHeron(x, t, true); }
  }
  function routeMap(c) {
    const x = c.getContext('2d'), w = c.width, h = c.height; paper(x, w, h);
    const pts = [[70, 330, 'ബസ് സ്റ്റാൻഡ്', 'Bus stand', 1], [190, 270, 'ചന്ത റോഡ്', 'Market road', 2], [300, 300, 'കുന്തിപ്പുഴ', 'Kunthipuzha', 3], [420, 200, 'കാഞ്ഞിരപ്പുഴ', 'Kanjirappuzha', 4], [560, 90, 'സൈലന്റ് വാലി', 'Silent Valley', 5]];
    x.fillStyle = 'rgba(90,140,70,0.18)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(330 + i * 40, 420); x.lineTo(380 + i * 34, 120 - (i % 3) * 30); x.lineTo(430 + i * 40, 420); x.fill(); }
    x.strokeStyle = 'rgba(70,130,180,0.55)'; x.lineWidth = 8; x.beginPath(); x.moveTo(300, 420); x.bezierCurveTo(280, 330, 360, 280, 600, 60); x.stroke();
    x.setLineDash([10, 10]); x.strokeStyle = '#6b4a2a'; x.lineWidth = 4; x.beginPath(); pts.forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py)); x.stroke(); x.setLineDash([]);
    const done = save.stamps.length;
    pts.forEach(([px, py, ml, en, n]) => { const got = save.stamps.includes(n); x.beginPath(); x.arc(px, py, got ? 18 : 12, 0, TAU); x.fillStyle = got ? '#d9662b' : (n <= 3 ? '#fff' : '#ddd'); x.fill(); x.strokeStyle = '#3a2418'; x.lineWidth = 3; x.stroke(); if (got) { x.fillStyle = '#fff'; x.font = '700 20px system-ui'; x.textAlign = 'center'; x.fillText('✓', px, py + 7); }
      x.fillStyle = n <= 3 ? '#3a2418' : 'rgba(58,36,24,0.45)'; x.font = '700 22px "Anek Malayalam", sans-serif'; x.textAlign = 'center'; x.fillText(T(ml, en) + (n > 3 ? ' 🔒' : ''), px, py - 28); });
    x.fillStyle = '#3a2418'; x.font = '600 18px "Anek Malayalam", sans-serif'; x.textAlign = 'left'; x.fillText(T(`ലെവൽ 1: ${done}/3 സ്ഥലം`, `Level 1: ${done}/3 places`), 16, 30);
  }

  // ---------------- sketching a creature into the notebook (trace the dotted outline with a finger)
  function outline(id) {
    const P = []; const add = (f, n) => { for (let i = 0; i <= n; i++) P.push(f(i / n)); };
    if (id === 'kittu') {
      add(k => [0.4 + Math.cos(k * TAU) * 3.6, -10.4 + Math.sin(k * TAU) * 3.2], 26); // head
      add(k => { const a = Math.PI * 0.15 + k * Math.PI * 1.7; return [0 + Math.cos(a) * 3.1, -4 + Math.sin(a) * 4.1]; }, 22); // body
      add(k => { const pts = [[-2.2, -2.2], [-7.2, -1.2], [-10.7, -5.2], [-9.7, -10.2], [-8.6, -14.6], [-4.2, -16.4], [-3.4, -13.8]]; const i = Math.min(pts.length - 2, Math.floor(k * (pts.length - 1))); const f = k * (pts.length - 1) - i; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; }, 26); // tail
    } else if (id === 'kingfisher') {
      add(k => [Math.cos(k * TAU) * 3.4, Math.sin(k * TAU) * 2.2], 24);
      add(k => [2.4 + Math.cos(k * TAU) * 2.0, -2.6 + Math.sin(k * TAU) * 1.9], 18);
      add(k => [lerp(4.0, 8.4, k), lerp(-3.0, -2.2, k)], 8);
      add(k => [lerp(-2.8, -5.2, k), lerp(0.8, 2.0, k)], 5);
    }
    return P;
  }
  function sketch(id) {
    return new Promise(res => {
      const pts = outline(id).map(p => ({ x: p[0], y: p[1], ink: false }));
      W_.sketch = { id, pts, done: false, t: 0, res, k: 0 }; mode = 'sketch'; goal('✏️ കുത്തുകളിലൂടെ വിരൽ ഓടിച്ച് വരയ്ക്കൂ', '✏️ Trace the dots with your finger to draw');
    });
  }
  function sketchRect() { const w = Math.min(cv.width * 0.86, cv.height * 0.62), h = w * 0.78; return { x: (cv.width - w) / 2, y: cv.height * 0.14, w, h, s: w / 26 }; }
  function sketchInk(px, py) {
    const S = W_.sketch; if (!S || S.done) return; const R = sketchRect(); const ox = R.x + R.w * (S.id === 'kittu' ? 0.62 : 0.42), oyy = R.y + R.h * (S.id === 'kittu' ? 0.86 : 0.55);
    let hit = 0; for (const p of S.pts) { if (p.ink) continue; const dx = ox + p.x * R.s - px, dy = oyy + p.y * R.s - py; if (dx * dx + dy * dy < (R.s * 1.5) ** 2) { p.ink = true; hit++; } }
    if (hit) { if (Math.random() < 0.5) au.sfx('pencil'); const k = S.pts.filter(p => p.ink).length / S.pts.length; S.k = k; if (k > 0.82) { S.done = true; S.pts.forEach(p => p.ink = true); au.sfx('chime'); setTimeout(() => { const r = S.res; W_.sketch = null; mode = 'cut'; goal(''); r(); }, 1500); } }
  }

  // ---------------- input
  let ptr = null;
  const toWorld = (px, py) => ({ x: px / sc + cam, y: (py - oy) / sc });
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); au.start(); const px = e.offsetX * dpr, py = e.offsetY * dpr;
    ptr = { id: e.pointerId, x0: px, y0: py, x: px, y: py, t0: performance.now(), moved: false, looking: false };
    try { cv.setPointerCapture(e.pointerId); } catch { }
    if (mode === 'sketch') sketchInk(px, py);
    if (mode === 'pole' && W_.pole) W_.pole.hold = true, W_.pole.px0 = px, W_.pole.drag0 = W_.pole.corr;
  }, { passive: false });
  cv.addEventListener('pointermove', e => {
    if (!ptr || e.pointerId !== ptr.id) return; const px = e.offsetX * dpr, py = e.offsetY * dpr; ptr.x = px; ptr.y = py;
    if (Math.hypot(px - ptr.x0, py - ptr.y0) > 12 * dpr) ptr.moved = true;
    if (mode === 'sketch') sketchInk(px, py);
    if (mode === 'pole' && W_.pole && W_.pole.hold) W_.pole.corr = W_.pole.drag0 + (px - W_.pole.px0) / (cv.width * 0.25);
    if (look) { const w = toWorld(px, py); look.x = w.x; look.y = w.y; }
  });
  const up = e => {
    if (!ptr || e.pointerId !== ptr.id) return; const p = ptr; ptr = null;
    if (mode === 'pole' && W_.pole) { W_.pole.hold = false; return; }
    if (look) { look = null; return; }
    if (mode === 'say') { advanceSay(); return; }
    if (mode === 'explore' && !p.moved) tapWorld(p.x, p.y);
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  $('kvSay').addEventListener('click', e => { e.stopPropagation(); au.start(); if (mode === 'say') advanceSay(); });
  function tapWorld(px, py) {
    idle = 0; const w = toWorld(px, py);
    // Kittu: a hint
    if (kittu.vis && hint && Math.abs(w.x - kittu.x) < 4 && w.y > kittu.y - 14 && w.y < kittu.y + 2) { au.sfx('chitter'); kittu.mood = 'happy'; const h = hint; say('kittu', h[0], h[1]).then(() => { mode = 'explore'; }); return; }
    if (hotIds) { const hit = hots.filter(h => hotIds.includes(h.id) && (!h.need || h.need()) && w.x > h.x - h.w / 2 && w.x < h.x + h.w / 2 && w.y > h.y - h.h && w.y < h.y + 1.5).sort((a, b) => (Math.abs(w.x - a.x) / a.w + Math.abs(w.y - (a.y - a.h / 2)) / a.h) - (Math.abs(w.x - b.x) / b.w + Math.abs(w.y - (b.y - b.h / 2)) / b.h))[0];
      if (hit) { au.sfx('tap'); sparkle(w.x, w.y, '#fff3a0', 8); const r = hotRes; const ids = hotIds; hotIds = null; hotRes = null; mode = 'cut'; const ax = hit.ax ?? hit.x; const go = Math.abs(aami.x - ax) > 3 ? walkTo(ax - Math.sign(ax - aami.x) * 2) : Promise.resolve(); go.then(() => { aami.dir = hit.x >= aami.x ? 1 : -1; r(hit.id); }); return; } }
    // otherwise walk there
    if (w.y > 40) { aami.target = clamp(w.x, 4, ZW - 4); au.sfx('tap'); ring(w.x, GY); }
  }
  // hold to look closely: a magnifier ring; hidden things inside it are found
  setInterval(() => { if (ptr && !ptr.moved && !look && mode === 'explore' && performance.now() - ptr.t0 > 380) { const w = toWorld(ptr.x, ptr.y); look = { x: w.x, y: w.y, t: 0 }; } }, 60);

  // ---------------- effects
  function sparkle(x, y, c, n = 10) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 4 + Math.random() * 8; fx.push({ k: 'sp', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, t: 0, life: 0.7 + Math.random() * 0.4, c }); } }
  function ring(x, y) { fx.push({ k: 'ring', x, y, t: 0, life: 0.5 }); }
  function words(x, y, s, c = '#fff') { fx.push({ k: 'word', x, y, s, t: 0, life: 1.4, c }); }
  function hearts(x, y) { for (let i = 0; i < 3; i++) fx.push({ k: 'heart', x: x + (Math.random() - 0.5) * 3, y, vx: (Math.random() - 0.5) * 2, vy: -5 - Math.random() * 3, t: -i * 0.2, life: 1.3 }); }
  async function fade(on) { const t0 = tNow; return new Promise(res => { W_.fade = { from: fadeA, to: on ? 1 : 0, t0, dur: 0.55, res }; }); }

  // ---------------- zones
  function setZone(n) {
    zone = n; ZW = Math.max(ZONES[n].w, VW + 2); cam = 0; hots = []; npcs = []; fx = []; crumbs = []; chunks.clear();
    for (const k of Object.keys(W_)) if (k !== 'fade') delete W_[k];
    dark = 0; rain = 0; rainbow = 0; aami.umbrella = false; aami.wet = false; kittu.wet = false; kittu.pose = 'stand'; kittu.y = GY;
    au.amb('town', n === 1 ? 1 : 0); au.amb('market', n === 2 ? 1 : 0); au.amb('river', n === 3 ? 1 : 0); au.amb('rain', 0); au.amb('wind', 0); au.birds(true); au.setMood('town');
  }
  const npc = (id, x, o) => { const n = { id, x, dir: -1, blink: 0, talk: false, ph: 0, moving: false, target: null, speed: 14, vis: true, ...o }; npcs.push(n); return n; };
  const hot = (id, x, y, w, h, o = {}) => { const hh = { id, x, y, w, h, ...o }; hots.push(hh); return hh; };
  // positions in zone 1
  const BUS = [{ x: 58, route: 'പെരിന്തൽമണ്ണ', name: 'Sree Murugan', col: '#f6f4ef', stripe: '#1e7d4a', stripe2: '#f2c230', top: '#1e7d4a' }, { x: 122, route: 'ചെർപ്പുളശ്ശേരി', name: 'Kalliyath', col: '#2c63b8', stripe: '#f6f4ef', stripe2: '#e94b3c', top: '#f2c230', nameCol: '#fff' }, { x: 186, route: 'പാലക്കാട്', name: 'Alankar', col: '#f6f4ef', stripe: '#c8302f', stripe2: '#1b5e9e', top: '#ffcf3f' }];
  const BS = 1.8, BL = 30; // bus scale and length (units before scaling)

  // ---------------- static scenery (cached in chunks)
  function drawStatic(x) {
    x.lineJoin = 'round'; x.lineCap = 'round';
    if (zone === 1) {
      // back row of town buildings
      const shops = [[-4, 20, 36, '#efdcbc', 'tile', 'ബേക്കറി', '#b8302f'], [17, 22, 42, '#d8e6ef', 'flat', 'മൊബൈൽസ്', '#1b4f8c'], [40, 18, 30, '#f3d9b8', 'tile', '', ''], [60, 26, 46, '#e9e0f2', 'flat', 'ടെക്സ്റ്റൈൽസ്', '#7a2b8a'], [88, 20, 34, '#f1e2c6', 'tile', 'ഹോട്ടൽ', '#c8302f'], [110, 24, 40, '#dfeee0', 'flat', 'മെഡിക്കൽസ്', '#2e7d32'], [136, 20, 32, '#f6e3c8', 'tile', '', ''], [158, 26, 44, '#e3e9f2', 'flat', 'ജ്വല്ലറി', '#b8860b'], [186, 20, 36, '#f1dcc0', 'tile', 'സ്റ്റോഴ്സ്', '#c8302f'], [208, 22, 40, '#e6f0e6', 'flat', 'ബുക്ക് സ്റ്റാൾ', '#1b4f8c'], [232, 22, 34, '#f3dcc6', 'tile', '', '']];
      for (const [sx, sw, sh, col, roof, sign, sbg] of shops) A.shop(x, sx, GY - 20, sw, sh, { wall: col, roof, sign, signBg: sbg, doors: 2, open: !!sign, shade: ['#5c8f8a', '#b8502c', '#3f6fa8'][Math.abs(Math.round(sx)) % 3] });
      // bus stand floor and shelter
      x.fillStyle = '#9a9488'; x.fillRect(-10, GY - 20, ZW + 20, 20); x.fillStyle = '#b3ada0'; x.fillRect(-10, GY - 1.2, ZW + 20, 70); x.fillStyle = '#8c867a'; x.fillRect(-10, GY - 1.2, ZW + 20, 0.6);
      for (let px = -6; px < ZW; px += 9) { x.fillStyle = 'rgba(0,0,0,0.05)'; x.fillRect(px, GY, 0.3, 70); }
      A.busShelter(x, 40, GY - 18, 170);
      // electric post and wire with the drongo
      A.elecPost(x, 38, GY - 18, 40); A.elecPost(x, 120, GY - 18, 40); A.elecWire(x, 38, 120, GY - 56); A.elecWire(x, 120, 210, GY - 56);
      // the three buses
      for (const b of BUS) { x.save(); x.translate(b.x, GY + 0.5); x.scale(BS, BS); A.bus(x, 0, 0, { len: BL, ...b }); x.restore(); }
      // painted bay numbers
      x.fillStyle = 'rgba(255,255,255,0.55)'; x.font = '700 3px system-ui'; BUS.forEach((b, i) => x.fillText(String(i + 1), b.x + 10, GY + 6));
    } else if (zone === 2) {
      const shops = [[-4, 22, 38, '#f1e2c6', 'tile', 'ടെയ്‌ലേഴ്സ്', '#3f6fa8'], [20, 24, 44, '#e3eef3', 'flat', 'സൂപ്പർമാർക്കറ്റ്', '#c8302f'], [46, 20, 34, '#f3d4b4', 'tile', '', ''], [68, 24, 40, '#ece3f1', 'flat', 'ഫാൻസി', '#8a3d8a'], [94, 22, 36, '#f6e3c8', 'tile', 'ഹാർഡ്‌വെയർ', '#5a5a5a'], [118, 24, 44, '#e1eee1', 'flat', 'ബാങ്ക്', '#1b4f8c'], [144, 20, 34, '#f3dcc6', 'tile', '', ''], [166, 24, 40, '#efe3d0', 'flat', 'ബേക്കറി', '#b8302f'], [192, 22, 36, '#e6eef6', 'tile', '', '']];
      for (const [sx, sw, sh, col, roof, sign, sbg] of shops) A.shop(x, sx, GY - 14, sw, sh, { wall: col, roof, sign, signBg: sbg, open: !!sign });
      x.fillStyle = '#a7a296'; x.fillRect(-10, GY - 14, ZW + 20, 14); x.fillStyle = '#6f6f6f'; x.fillRect(-10, GY - 1, ZW + 20, 70); x.fillStyle = '#c9c3b5'; x.fillRect(-10, GY - 1.6, ZW + 20, 1.2);
      x.strokeStyle = 'rgba(255,255,255,0.6)'; x.lineWidth = 0.5; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(-10, GY + 14); x.lineTo(ZW + 10, GY + 14); x.stroke(); x.setLineDash([]);
      A.stall(x, 16, GY, 18, { goods: 'veg', sign: 'പച്ചക്കറി', a1: '#2e8b57' });
      A.stall(x, 128, GY, 20, { goods: 'flowers', sign: 'പൂക്കട', a1: '#d6336c', signBg: '#a3195b' });
      A.auto(x, 168, GY + 0.5, 1.6, -1); A.auto(x, 186, GY + 0.5, 1.6, -1);
      A.palm(x, 58, GY - 14, 34, 0); A.palm(x, 152, GY - 14, 30, 1);
      // jackfruit mat
      x.fillStyle = '#c9a35c'; x.strokeStyle = A.INK; x.lineWidth = 0.25; A.rrp(x, 70, GY - 1.4, 30, 3, 0.6); x.fill(); x.stroke();
      x.strokeStyle = 'rgba(120,80,30,0.4)'; for (let i = 71; i < 100; i += 1.2) { x.beginPath(); x.moveTo(i, GY - 1.3); x.lineTo(i, GY + 1.5); x.stroke(); }
    } else if (zone === 3) {
      // far bank and the bridge
      x.fillStyle = '#6f9e55'; x.fillRect(-10, GY - 16, ZW + 20, 6); A.palm(x, 20, GY - 14, 28, 0); A.palm(x, 140, GY - 14, 26, 2); A.palm(x, 178, GY - 14, 30, 1);
      A.bridge(x, 40, GY - 26, 175);
      // near bank (grass and mud) on the left, the steps, the river on the right
      x.fillStyle = '#7fae5c'; x.beginPath(); x.moveTo(-10, GY - 1.2); x.lineTo(120, GY - 1.2); x.lineTo(124, GY + 70); x.lineTo(-10, GY + 70); x.closePath(); x.fill();
      x.fillStyle = '#9b7a52'; x.fillRect(-10, GY, 130, 70); x.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 30; i++) { x.beginPath(); x.ellipse((i * 37) % 120, GY + 4 + (i * 13) % 20, 1.2, 0.4, 0, 0, TAU); x.fill(); }
      for (let i = 0; i < 18; i++) { const gx = (i * 7.3) % 118; x.strokeStyle = '#4f8a3c'; x.lineWidth = 0.3; x.beginPath(); x.moveTo(gx, GY - 1); x.lineTo(gx - 0.4, GY - 3); x.moveTo(gx + 0.6, GY - 1); x.lineTo(gx + 1, GY - 2.6); x.stroke(); }
      A.tree(x, 36, GY - 1, 34, '#4f8a3c', 1);
      // steps (kadavu): five laterite steps going down into the water
      for (let i = 0; i < 6; i++) { const sx = 118 + i * 4.4, sy = GY + i * 1.7; x.fillStyle = i % 2 ? '#b0623f' : '#bf6e48'; x.strokeStyle = A.INK; x.lineWidth = 0.22; x.fillRect(sx, sy - 0.2, 40, 1.9); x.strokeRect(sx, sy - 0.2, 40, 1.9); }
      // the overhanging tree on the bank by the steps
      x.save(); x.strokeStyle = A.INK; x.lineWidth = 0.25; x.fillStyle = '#7b5536'; x.beginPath(); x.moveTo(108, GY); x.quadraticCurveTo(110, GY - 18, 112, GY - 24); x.lineTo(115, GY - 24); x.quadraticCurveTo(113, GY - 14, 113, GY); x.closePath(); x.fill(); x.stroke();
      for (const [bx, by, r] of [[112, GY - 30, 9], [104, GY - 27, 6], [120, GY - 28, 7], [110, GY - 36, 6]]) { x.beginPath(); x.ellipse(bx, by, r, r * 0.85, 0, 0, TAU); x.fillStyle = '#3f7a35'; x.fill(); x.stroke(); }
      x.restore();
      // the fisherman's little shed and his boat on the bank
      x.save(); x.strokeStyle = A.INK; x.lineWidth = 0.25; for (const px of [78, 96]) { x.fillStyle = '#7b5536'; x.fillRect(px, GY - 20, 0.9, 20); x.strokeRect(px, GY - 20, 0.9, 20); } x.fillStyle = '#c7a15a'; x.beginPath(); x.moveTo(75, GY - 19); x.lineTo(87, GY - 25); x.lineTo(99, GY - 19); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = 'rgba(100,70,20,0.5)'; for (let i = 76; i < 99; i += 1.3) { x.beginPath(); x.moveTo(i, GY - 19.2); x.lineTo(87, GY - 24.8); x.stroke(); } x.restore();
      A.boat(x, 24, GY + 0.2, 1.0);
      // the three long bamboo poles lying on the bank

    }
  }
  function chunk(i) {
    let c = chunks.get(i); if (c) { c.used = tNow; return c.cv; }
    const ccv = document.createElement('canvas'); ccv.width = Math.ceil(CW * sc); ccv.height = cv.height; const x = ccv.getContext('2d');
    x.setTransform(sc, 0, 0, sc, -i * CW * sc, oy); drawStatic(x);
    chunks.set(i, { cv: ccv, used: tNow }); if (chunks.size > 6) { let old = null; for (const [k, v] of chunks) if (!old || v.used < old[1].used) old = [k, v]; chunks.delete(old[0]); }
    return ccv;
  }

  // ---------------- drawing
  function skyCols() {
    const base = zone === 3 ? ['#f6c79a', '#a8d4ee'] : zone === 2 ? ['#ffd6a0', '#9fd0ee'] : ['#ffd9a8', '#a6d6f2'];
    const storm = ['#5b6672', '#8a96a0']; const k = Math.max(dark * 1.6, rain);
    return [mix(base[1], storm[0], k), mix(base[0], storm[1], k)];
  }
  function draw() {
    const w = cv.width, h = cv.height; g.setTransform(1, 0, 0, 1, 0, 0);
    const [top, bot] = skyCols(); A.drawSky(g, w, h, top, bot);
    // sun
    if (rain < 0.5 && dark < 0.3) { g.save(); g.globalAlpha = 1 - Math.max(rain * 2, dark * 3); const sx = w * 0.78 - cam * sc * 0.05, sy = oy + 18 * sc; const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 16 * sc); gr.addColorStop(0, 'rgba(255,245,200,0.95)'); gr.addColorStop(0.25, 'rgba(255,220,150,0.5)'); gr.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gr; g.fillRect(sx - 16 * sc, sy - 16 * sc, 32 * sc, 32 * sc); g.restore(); }
    // rainbow
    if (rainbow > 0) { g.save(); g.globalAlpha = rainbow * 0.55; g.setTransform(sc, 0, 0, sc, -cam * sc * 0.3, oy); const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#5e35b1']; cols.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 1.4; g.beginPath(); g.arc(120, GY + 10, 70 - i * 1.4, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); }); g.restore(); }
    // clouds
    g.save(); g.setTransform(sc, 0, 0, sc, -cam * sc * 0.08, oy); for (let i = 0; i < 9; i++) { const cx = ((i * 53 + tNow * 0.6) % 330) - 30, cy = -22 + (i % 5) * 9; g.fillStyle = mix('#ffffff', '#6b7680', Math.max(dark * 1.5, rain)); g.globalAlpha = 0.8; for (const [dx, dy, r] of [[0, 0, 5], [5, -2, 6], [11, 0, 5], [6, 2, 5]]) { g.beginPath(); g.ellipse(cx + dx, cy + dy, r * 1.3, r * 0.8, 0, 0, TAU); g.fill(); } } g.restore();
    // hills (Western Ghats far away), two layers
    g.save(); g.setTransform(sc, 0, 0, sc, -cam * sc * 0.15, oy); A.hills(g, -20, ZW * 0.3 + VW + 40, GY - 22, 22, mix('#8fb3c8', '#5a6a76', rain), 1.3, 5); g.restore();
    g.save(); g.setTransform(sc, 0, 0, sc, -cam * sc * 0.4, oy); A.hills(g, -20, ZW * 0.6 + VW + 40, GY - 16, 14, mix('#6f9e6a', '#4a5e52', rain), 4.2, 4); g.restore();
    // cached static scene
    const i0 = Math.floor(cam / CW), i1 = Math.floor((cam + VW) / CW);
    for (let i = i0; i <= i1; i++) g.drawImage(chunk(i), Math.round((i * CW - cam) * sc), 0);
    // live world
    g.setTransform(sc, 0, 0, sc, -cam * sc, oy);
    drawLive();
    drawFx();
    // weather and light
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (dark > 0 || rain > 0) { g.fillStyle = `rgba(30,40,60,${Math.min(0.42, dark * 0.6 + rain * 0.25)})`; g.fillRect(0, 0, w, h); }
    if (rain > 0) drawRain();
    if (W_.sketch) drawSketch();
    if (W_.pole && W_.pole.phase === 'balance') drawBalance();
    // soft vignette
    const vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(40,20,0,0.22)'); g.fillStyle = vg; g.fillRect(0, 0, w, h);
    $('kvFade').style.opacity = fadeA;
  }
  function act(a, f) { if (!a.vis) return; g.save(); g.translate(a.x, a.y ?? GY); f(a); g.restore(); }
  function drawLive() {
    const t = tNow;
    if (zone === 1) {
      // drongo on the wire
      if (!W_.drongoGone) { g.save(); g.translate(96, GY - 56 + 2.2 * 0.62); A.drawDrongo(g, t); g.restore(); }
      // tea stall with Balettan behind the counter
      const bal = npcs.find(n => n.id === 'balettan');
      A.teaStall(g, 8, GY, t, W_.spill);
      if (bal) { g.save(); g.beginPath(); g.rect(bal.x - 8, GY - 60, 16, 60 - 9.8); g.clip(); act(bal, n => A.drawPerson(g, { ...n, t, skin: '#9a6a44', shirt: '#f4f1e6', lower: 'mundu', towel: true, stache: true, hair: 'grey', h: 30 })); g.restore(); }
      // the banana bunch on the Palakkad bus roof
      const b3 = BUS[2]; if (!W_.bunchGone) A.bananaBunch(g, b3.x + 22, GY + 0.5 - 15 * BS - 1.6, 1.25, t, W_.shake);
      if (W_.tailPeek) { g.save(); g.translate(b3.x + 24, GY - 15 * BS - 3.6); g.rotate(Math.sin(t * 3) * 0.2); g.fillStyle = '#b9572f'; g.strokeStyle = A.INK; g.lineWidth = 0.22; g.beginPath(); g.ellipse(0, 0, 1.0, 2.2, 0.5, 0, TAU); g.fill(); g.stroke(); g.restore(); }
      // fur on the step of the Palakkad bus
      if (W_.fur) { const fx0 = b3.x + (BL - 6) * BS; g.save(); g.translate(fx0, GY - 1.3); g.strokeStyle = '#a8442a'; g.lineWidth = 0.18; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-0.6 + i * 0.25, 0); g.quadraticCurveTo(i * 0.3, -0.8, 0.5 + i * 0.25, -0.3); g.stroke(); } if (W_.furSeen) { g.globalAlpha = 0.5 + Math.sin(t * 5) * 0.3; g.strokeStyle = '#fff3a0'; g.lineWidth = 0.3; g.beginPath(); g.arc(0.3, -0.3, 1.6, 0, TAU); g.stroke(); } g.restore(); }
      // kids in the windows of the Cherpulassery bus
      if (W_.kids) { const b2 = BUS[1]; for (let i = 0; i < 2; i++) { g.save(); g.translate(b2.x + (2 + (i + 2) * 4.2 + 1.7) * BS, GY + 0.5 - 9.6 * BS); g.scale(0.55, 0.55); A.drawPerson(g, { t, skin: i ? '#b07850' : '#c48a5e', shirt: '#f6f6f6', lower: 'pants', hair: i ? 'short' : 'bun', h: 16, dir: 1, talk: W_.kidsTalk && i === 0, point: i === 0 }); g.restore(); } }
      // crumbs on the ground
      for (const c of crumbs) A.chipsCrumb(g, c.x, c.y, 0.45, c.glow);
    }
    if (zone === 2) {
      // the five jackfruits on the mat and the basket
      const J = W_.jack; if (J) { J.fruits.forEach((f, i) => { if (f.picked) return; g.save(); A.jackfruit(g, f.x, GY + 0.4, 1.15, f.ripe, t, f.knocked); g.restore(); }); g.save(); g.translate(108, GY); g.strokeStyle = A.INK; g.lineWidth = 0.25; g.fillStyle = '#b5884a'; g.beginPath(); g.moveTo(-4, -4); g.lineTo(4, -4); g.lineTo(3, 0); g.lineTo(-3, 0); g.closePath(); g.fill(); g.stroke(); J.fruits.filter(f => f.picked).forEach((f, i) => A.jackfruit(g, -1.5 + i * 3, -3.2, 0.7, true, t, false)); g.restore(); }
      // dried fish basket
      g.save(); g.translate(64, GY); g.strokeStyle = A.INK; g.lineWidth = 0.22; g.fillStyle = '#a07a44'; A.rrp(g, -3.4, -3, 6.8, 3, 0.6); g.fill(); g.stroke(); g.fillStyle = '#d9c8a0'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-2.4 + i * 1.2, -3.2, 0.9, 0.3, 0.3, 0, TAU); g.fill(); } g.restore();
      // sunbird at the hibiscus
      if (!W_.sunGone) { g.save(); g.translate(141, GY - 16 + Math.sin(t * 2) * 0.6); A.drawSunbird(g, t, true); g.restore(); }
    }
    if (zone === 3) {
      const wl = W_.water ?? (GY + 7.6);
      // kingfisher
      const KF = W_.kf; if (KF && KF.vis) { g.save(); g.translate(KF.x, KF.y); g.scale(KF.dir || 1, 1); A.drawKingfisher(g, t, KF.pose); g.restore(); }
      // the river (in front of the far bank, over the lower steps)
      A.water(g, 118, ZW + 10, wl, t, 70, mix('#4f8fa8', '#5d6f62', rain * 0.7));
      // rock in the river
      A.rock(g, 172, wl + 0.6, 7, 3.4 + (GY + 7.6 - wl) * 0.3);
      // floating mango
      if (W_.mango) A.mango(g, W_.mango.x, wl - 0.3 + Math.sin(t * 2) * 0.2, 1.1);
      // pond heron on the lowest step above water
      if (!W_.heronGone && W_.heron) { g.save(); g.translate(141, GY + 6.6 - 4.4); A.drawHeron(g, t, W_.heronSeen); g.restore(); }
      // branch over the water (bends when Kittu is on it)
      const br = branchTip(); g.save(); g.strokeStyle = A.INK; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(113, GY - 20); g.quadraticCurveTo(130, GY - 22 + (br.y - (GY - 14)) * 0.4, br.x, br.y); g.stroke(); g.strokeStyle = '#7b5536'; g.lineWidth = 1.0; g.stroke();
      for (let i = 0; i < 4; i++) { const lx = lerp(122, br.x, i / 3), ly = lerp(GY - 21, br.y, i / 3) - 1.2; g.fillStyle = '#3f7a35'; g.beginPath(); g.ellipse(lx, ly, 1.6, 0.8, 0.4 + i, 0, TAU); g.fill(); } g.restore();
      // the three bamboo poles lying on the bank (the long one goes once Aami picks it up)
      A.bamboo(g, 90, GY + 4.4, 100, GY + 4.2, 0.9); A.bamboo(g, 88, GY + 9.4, 104, GY + 9.2, 0.9); if (!W_.poleTaken) A.bamboo(g, 84, GY + 14.4, 117, GY + 14.0, 1.0);
      g.strokeStyle = '#5a3a1a'; g.lineWidth = 0.35; g.beginPath(); g.moveTo(103.2, GY + 8.6); g.lineTo(104.2, GY + 9.3); g.lineTo(103.4, GY + 9.9); g.stroke();
      // bamboo pole held by Aami
      const P = W_.pole; if (P && P.x0 != null) A.bamboo(g, P.x0, P.y0, P.x1, P.y1, 0.75);
      // Ramettan's boat when he comes to help
      if (W_.rescueBoat) { const rb = W_.rescueBoat; g.save(); A.boat(g, rb.x, wl + 0.6, 1.1); g.translate(rb.x - 2, wl - 1.4); A.drawPerson(g, { t, skin: '#8a5a38', shirt: null, lower: 'mundu', lowerCol: '#e8e0c8', tie: '#c8302f', stache: true, h: 24, dir: -1 }); g.restore(); }
    }
    // people, then Kittu and Aami (whoever is nearer the bottom is drawn last)
    for (const n of npcs) if (n.id !== 'balettan') act(n, n2 => A.drawPerson(g, { ...n2, t, ...n2.look }));
    const kd = () => act(kittu, k => { g.scale(1.0, 1.0); A.drawKittu(g, { ...k, t }); });
    const ad = () => act(aami, a => A.drawAami(g, { ...a, t }));
    if (kittu.y < GY - 2) { ad(); kd(); } else { kd(); ad(); }
    // where Kittu would point when you're stuck
    if (W_.hintTarget && mode === 'explore') { const ht = hots.find(h => h.id === W_.hintTarget); if (ht) { const a = 0.5 + Math.sin(t * 6) * 0.4; g.save(); g.globalAlpha = a; g.fillStyle = '#fff3a0'; g.strokeStyle = A.INK; g.lineWidth = 0.25; const yy = ht.y - ht.h - 3 + Math.sin(t * 5) * 1; g.beginPath(); g.moveTo(ht.x, yy + 3); g.lineTo(ht.x - 1.8, yy); g.lineTo(ht.x + 1.8, yy); g.closePath(); g.fill(); g.stroke(); g.restore(); } }
    // hold-to-look ring
    if (look) { g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 0.5; g.beginPath(); g.arc(look.x, look.y, 7, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(58,36,24,0.7)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(look.x + 5, look.y + 5); g.lineTo(look.x + 8.5, look.y + 8.5); g.stroke(); g.fillStyle = 'rgba(255,255,230,0.12)'; g.beginPath(); g.arc(look.x, look.y, 7, 0, TAU); g.fill(); g.restore(); }
  }
  function branchTip() { const P = W_.pole; const kOn = W_.kOnBranch ? 1 : 0; const swing = W_.swing ? Math.sin(tNow * 1.7) * 3.2 : Math.sin(tNow * 1.1) * 0.4; return { x: 150, y: GY - 14 + kOn * 2.6 + swing }; }
  function drawFx() {
    for (const f of fx) {
      const a = clamp(1 - f.t / f.life, 0, 1); if (f.t < 0) continue;
      if (f.k === 'sp') { g.fillStyle = f.c; g.globalAlpha = a; g.beginPath(); g.arc(f.x, f.y, 0.4 * a + 0.1, 0, TAU); g.fill(); }
      else if (f.k === 'ring') { g.strokeStyle = `rgba(255,255,255,${a * 0.8})`; g.lineWidth = 0.3; g.beginPath(); g.ellipse(f.x, f.y, 1 + f.t * 8, 0.4 + f.t * 2.5, 0, 0, TAU); g.stroke(); }
      else if (f.k === 'word') { g.globalAlpha = a; g.font = `800 3.4px "Anek Malayalam", system-ui`; g.textAlign = 'center'; g.lineWidth = 0.7; g.strokeStyle = 'rgba(40,20,10,0.75)'; g.strokeText(f.s, f.x, f.y - f.t * 3); g.fillStyle = f.c; g.fillText(f.s, f.x, f.y - f.t * 3); }
      else if (f.k === 'heart') { g.globalAlpha = a; g.fillStyle = '#ff6b8a'; g.save(); g.translate(f.x, f.y); g.scale(0.5, 0.5); g.beginPath(); g.moveTo(0, 1.5); g.bezierCurveTo(-3, -1, -1.5, -3.5, 0, -1.5); g.bezierCurveTo(1.5, -3.5, 3, -1, 0, 1.5); g.fill(); g.restore(); }
      else if (f.k === 'call') { g.strokeStyle = `rgba(255,255,255,${a * 0.55})`; g.lineWidth = 0.35; g.beginPath(); g.arc(f.x, f.y, 1 + f.t * 7, 0, TAU); g.stroke(); }
      g.globalAlpha = 1;
    }
  }
  function drawRain() {
    const w = cv.width, h = cv.height; g.strokeStyle = `rgba(210,225,240,${0.55 * rain})`; g.lineWidth = Math.max(1, dpr); g.beginPath();
    for (const d of drops) { const x = d.x * w, y = d.y * h; g.moveTo(x, y); g.lineTo(x - 0.25 * sc, y + 2.2 * sc); } g.stroke();
  }
  function drawSketch() {
    const S = W_.sketch, R = sketchRect(); g.save(); g.fillStyle = 'rgba(20,12,4,0.45)'; g.fillRect(0, 0, cv.width, cv.height);
    // the notebook page
    g.save(); g.translate(R.x, R.y); g.rotate(-0.015); g.fillStyle = '#fbf3df'; g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 20 * dpr; A.rrp(g, 0, 0, R.w, R.h, 12 * dpr); g.fill(); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(120,150,200,0.3)'; g.lineWidth = dpr; for (let y = 28 * dpr; y < R.h; y += 26 * dpr) { g.beginPath(); g.moveTo(10 * dpr, y); g.lineTo(R.w - 10 * dpr, y); g.stroke(); }
    g.strokeStyle = 'rgba(200,80,80,0.35)'; g.beginPath(); g.moveTo(40 * dpr, 0); g.lineTo(40 * dpr, R.h); g.stroke(); g.restore();
    const ox = R.x + R.w * (S.id === 'kittu' ? 0.62 : 0.42), oyy = R.y + R.h * (S.id === 'kittu' ? 0.86 : 0.55);
    if (S.done) { g.save(); g.globalAlpha = Math.min(1, (S.t || 0) * 1.5); g.translate(ox, oyy); g.scale(R.s, R.s); if (S.id === 'kittu') A.drawKittu(g, { t: tNow, mood: 'happy', dir: 1, wave: true }); else { g.scale(1.6, 1.6); A.drawKingfisher(g, tNow, 'perch'); } g.restore(); }
    for (let i = 0; i < S.pts.length; i++) { const p = S.pts[i]; const x = ox + p.x * R.s * (S.id === 'kingfisher' ? 1 : 1), y = oyy + p.y * R.s; if (p.ink) { const q = S.pts[i + 1]; if (q && q.ink && Math.hypot(q.x - p.x, q.y - p.y) < 2) { g.strokeStyle = '#3a2a1a'; g.lineWidth = 3.2 * dpr; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(ox + q.x * R.s, oyy + q.y * R.s); g.stroke(); } } else { g.fillStyle = 'rgba(58,42,26,0.55)'; g.beginPath(); g.arc(x, y, 2.6 * dpr, 0, TAU); g.fill(); } }
    // progress bar
    g.fillStyle = 'rgba(58,36,24,0.15)'; A.rrp(g, R.x + R.w * 0.2, R.y + R.h + 14 * dpr, R.w * 0.6, 10 * dpr, 5 * dpr); g.fill(); g.fillStyle = '#d9662b'; A.rrp(g, R.x + R.w * 0.2, R.y + R.h + 14 * dpr, R.w * 0.6 * S.k, 10 * dpr, 5 * dpr); g.fill();
    g.fillStyle = '#fff'; g.font = `700 ${18 * dpr}px "Anek Malayalam", sans-serif`; g.textAlign = 'center'; g.fillText(T(S.id === 'kittu' ? 'മലയണ്ണാൻ' : 'പൊന്മ', S.id === 'kittu' ? 'Malabar giant squirrel' : 'Kingfisher'), cv.width / 2, R.y + R.h + 46 * dpr);
    g.restore();
  }
  function drawBalance() {
    const P = W_.pole, w = cv.width, bw = Math.min(w * 0.7, 360 * dpr), bx = (w - bw) / 2, by = cv.height * 0.2;
    g.fillStyle = 'rgba(0,0,0,0.35)'; A.rrp(g, bx - 8 * dpr, by - 8 * dpr, bw + 16 * dpr, 30 * dpr, 15 * dpr); g.fill();
    const gr = g.createLinearGradient(bx, 0, bx + bw, 0); gr.addColorStop(0, '#e63946'); gr.addColorStop(0.3, '#f2c230'); gr.addColorStop(0.42, '#6cc24a'); gr.addColorStop(0.58, '#6cc24a'); gr.addColorStop(0.7, '#f2c230'); gr.addColorStop(1, '#e63946'); g.fillStyle = gr; A.rrp(g, bx, by, bw, 14 * dpr, 7 * dpr); g.fill();
    const mx = bx + bw * (0.5 + clamp(P.w, -1, 1) * 0.5); g.fillStyle = '#fff'; g.strokeStyle = '#3a2418'; g.lineWidth = 2 * dpr; g.beginPath(); g.arc(mx, by + 7 * dpr, 10 * dpr, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 6 * dpr; let fsz = 16 * dpr; const msg = [T('അമർത്തിപ്പിടിച്ചാൽ കിട്ടു ഓടും', 'Hold to make Kittu run'), T('ഇടത്തോട്ടും വലത്തോട്ടും നീക്കി കോൽ നേരെ നിർത്തൂ', 'Slide left or right to keep the pole steady')]; g.font = `700 ${fsz}px "Anek Malayalam", sans-serif`; while (Math.max(...msg.map(m => g.measureText(m).width)) > w * 0.92 && fsz > 9) { fsz -= dpr; g.font = `700 ${fsz}px "Anek Malayalam", sans-serif`; } msg.forEach((m, i) => g.fillText(m, w / 2, by + 44 * dpr + i * fsz * 1.35)); g.shadowBlur = 0;
  }
  function mix(a, b, k) { k = clamp(k, 0, 1); const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const r = Math.round(lerp(pa >> 16, pb >> 16, k)), gg = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, k)), bb = Math.round(lerp(pa & 255, pb & 255, k)); return '#' + ((1 << 24) | (r << 16) | (gg << 8) | bb).toString(16).slice(1); }

  // ---------------- update
  function moveActor(a, dt, run = 1) {
    if (a.target != null) { const d = a.target - a.x; if (Math.abs(d) < 0.4) { a.x = a.target; a.target = null; a.moving = false; const r = a.onArrive; a.onArrive = null; r?.(); } else { a.dir = Math.sign(d); a.x += Math.sign(d) * Math.min(Math.abs(d), a.speed * run * dt); a.moving = true; a.ph += dt * (a.speed * run) * 0.55; } }
    else a.moving = false;
    a.blink = (tNow % (3.2 + (a.x % 1))) < 0.12 ? 1 : 0;
  }
  let last = performance.now(), raf = 0;
  function loop(now) {
    if (closed) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; tNow += dt;
    for (let i = waits.length - 1; i >= 0; i--) if (tNow >= waits[i].t) { const w = waits.splice(i, 1)[0]; w.res(); }
    moveActor(aami, dt);
    // Kittu follows Aami, a little behind
    if (kittu.path) { const P = kittu.path; P.t += dt; const k = clamp(P.t / P.dur, 0, 1); const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; kittu.x = lerp(P.x0, P.x1, e); kittu.y = lerp(P.y0, P.y1, e) - Math.sin(k * Math.PI) * (P.arc || 0); kittu.dir = Math.sign(P.x1 - P.x0) || kittu.dir; kittu.moving = k < 1; kittu.ph += dt * 14; if (k >= 1) { kittu.path = null; kittu.moving = false; P.res?.(); } }
    else if (kittu.follow) { const want = aami.x - aami.dir * 5.5; kittu.target = Math.abs(want - kittu.x) > 2.5 ? want : null; kittu.speed = 22; moveActor(kittu, dt); if (!kittu.moving) kittu.dir = aami.x > kittu.x ? 1 : -1; }
    else moveActor(kittu, dt);
    kittu.blink = (tNow % 2.7) < 0.12 ? 1 : 0;
    for (const n of npcs) moveActor(n, dt);
    // camera
    const want = clamp(aami.x - VW * 0.45, 0, Math.max(0, ZW - VW)); cam = lerp(cam, want, 1 - Math.exp(-dt * 4)); if (W_.camLock != null) cam = lerp(cam, clamp(W_.camLock - VW / 2, 0, Math.max(0, ZW - VW)), 1 - Math.exp(-dt * 4));
    if (W_.reach && aami.x >= W_.reach.x) { const r = W_.reach.res; W_.reach = null; r(); }
    // effects
    for (const f of fx) { f.t += dt; if (f.vx != null) { f.x += f.vx * dt; f.y += f.vy * dt; if (f.k === 'sp') f.vy += 14 * dt; } } fx = fx.filter(f => f.t < f.life);
    if (rain > 0) { while (drops.length < 140) drops.push({ x: Math.random() * 1.2, y: Math.random(), v: 1.4 + Math.random() * 0.6 }); for (const d of drops) { d.y += d.v * dt; d.x -= 0.12 * dt; if (d.y > 1) { d.y = -0.05; d.x = Math.random() * 1.2; } } }
    if (W_.fade) { const F = W_.fade; const k = clamp((tNow - F.t0) / F.dur, 0, 1); fadeA = lerp(F.from, F.to, k); if (k >= 1) { W_.fade = null; F.res(); } }
    // hold-to-look reveals
    if (look) { look.t += dt; for (const h of hots) if (h.secret && !h.found && Math.hypot(h.x - look.x, (h.y - h.h / 2) - look.y) < 7.5) { h.found = true; h.onFind?.(); } }
    // idle hint: Kittu chitters and points
    if (mode === 'explore' && hint && hint[2]) { idle += dt; if (idle > 13 && !W_.hintTarget) { W_.hintTarget = hint[2]; au.sfx('chitter'); kittu.mood = 'happy'; } } else if (mode !== 'explore') { W_.hintTarget = null; }
    if (mode === 'explore' && idle < 1) W_.hintTarget = null;
    zoneTick(dt);
    if (sayState && !sayState.done) { sayState.n += dt * 38; const n = Math.floor(sayState.n); $('kvSay').querySelector('.txt').textContent = sayState.text.slice(0, n); if (n >= sayState.text.length) { sayState.done = true; setTalk(sayState.who, false); } $('kvSay').classList.remove('hidden'); }
    draw(); raf = requestAnimationFrame(loop);
  }
  function zoneTick(dt) {
    if (zone === 2 && W_.darken) dark = Math.min(0.3, dark + dt * 0.02);
    if (zone === 3) {
      if (W_.rising) { W_.water = (W_.water ?? GY + 7.6) - dt * W_.rising; if (W_.water < GY + 1.6 && !W_.flooded) { W_.flooded = true; W_.onFlood?.(); } }
      if (W_.mango) { W_.mango.x += dt * (W_.mango.v || 4); if (W_.mango.x > ZW + 10) W_.mango = null; }
      if (W_.kf && W_.kf.path) { const P = W_.kf.path; P.t += dt; const k = clamp(P.t / P.dur, 0, 1); W_.kf.x = lerp(P.x0, P.x1, k); W_.kf.y = lerp(P.y0, P.y1, k) + Math.sin(k * Math.PI) * (P.arc || 0); if (k >= 1) { W_.kf.path = null; P.res?.(); } }
      if (W_.callT != null && mode === 'explore') { W_.callT -= dt; if (W_.callT <= 0) { W_.callT = 3.2; const s = W_.callSpot; const pan = clamp((s.x - (cam + VW / 2)) / (VW / 2), -1, 1); au.bird(pan); fx.push({ k: 'call', x: s.x, y: s.y, t: 0, life: 1.1 }); fx.push({ k: 'call', x: s.x, y: s.y, t: -0.25, life: 1.1 }); } }
      const P = W_.pole; if (P) {
        const tip = branchTip();
        if (P.phase === 'aim') { P.x0 = aami.x + 1.5; P.y0 = GY - 9; const a = -0.25 + Math.sin(tNow * 0.9) * 0.05; P.x1 = P.x0 + Math.cos(a) * 18; P.y1 = P.y0 + Math.sin(a) * 18; }
        if (P.phase === 'balance') { P.x0 = aami.x + 1.5; P.y0 = GY - 9; P.x1 = tip.x; P.y1 = tip.y;
          P.v += (Math.random() - 0.5) * dt * 3.2 + P.w * dt * 0.9; P.v *= Math.pow(0.4, dt); P.w += P.v * dt - (P.corr - P.corrApplied) ; P.corrApplied = P.corr; P.w = clamp(P.w, -1.3, 1.3);
          if (P.hold && Math.abs(P.w) < 0.75) { P.k = Math.min(1, P.k + dt / 5.5); kittu.mood = 'scared'; } if (Math.abs(P.w) > 1.0) { P.k = Math.max(0, P.k - dt * 0.25); if (!P.warned) { P.warned = true; au.sfx('creak'); say('kittu', 'അയ്യോ! കോൽ ആടുന്നു!', 'Whoa! The pole is swinging!', { mood: 'scared' }).then(() => { mode = 'pole'; setTimeout(() => P.warned = false, 2500); }); } }
          kittu.x = lerp(P.x1, P.x0 + 2, P.k); kittu.y = lerp(P.y1, P.y0, P.k) - 0.6; kittu.pose = 'cling'; kittu.moving = P.hold && Math.abs(P.w) < 0.75; kittu.ph += dt * 10; kittu.dir = -1;
          if (P.k >= 1 && !P.won) { P.won = true; P.res?.(); } }
      }
    }
  }

  // ======================================================================== the story
  async function zone1() {
    setZone(1); aami.x = 44; aami.dir = 1; aami.vis = true; kittu.vis = false; kittu.follow = false;
    npc('balettan', 22, { look: {} }); const achan = npc('achan', 50, { look: { skin: '#a06c44', shirt: '#7fa7d8', lower: 'mundu', stache: true, hair: 'short', h: 34 }, dir: -1 });
    npc('lady', BUS[0].x + (BL - 9) * BS, { look: { skin: '#b4784e', lower: 'saree', lowerCol: '#7a3d8a', hair: 'bun', bindi: true, h: 30 }, dir: -1 });
    hot('busA', BUS[0].x + BL * BS * 0.5, GY, BL * BS, 30, { ax: BUS[0].x + (BL - 11) * BS }); hot('busB', BUS[1].x + BL * BS * 0.5, GY, BL * BS, 30, { ax: BUS[1].x + (BL - 11) * BS }); hot('busC', BUS[2].x + BL * BS * 0.5, GY, BL * BS, 30, { ax: BUS[2].x + (BL - 11) * BS });
    hot('roofC', BUS[2].x + 22, GY - 15 * BS + 4, 14, 12, { ax: BUS[2].x + 22 }); hot('drongo', 96, GY - 50, 8, 10, { ax: 96 });
    hot('furC', BUS[2].x + (BL - 6) * BS, GY, 6, 5, { secret: true, onFind: () => { W_.fur = true; W_.furSeen = true; au.sfx('found'); sparkle(BUS[2].x + (BL - 6) * BS, GY - 1, '#fff3a0'); } });
    await fade(false);
    await say('conductor', 'പാലക്കാട്, പാലക്കാട്! പെരിന്തൽമണ്ണ! കേറിക്കോ, കേറിക്കോ!', 'Palakkad, Palakkad! Perinthalmanna! Get in, get in!');
    au.sfx('horn');
    await say('achan', 'ആമീ, ഈ ബാഗൊന്ന് പിടിച്ചോ. മുക്കാലി ബസ്സിന്റെ കാര്യം ചോദിച്ചിട്ട് വരാം. സ്റ്റാൻഡ് വിട്ട് പോകരുത് ട്ടോ.', "Aami, hold this bag. I'll ask about the Mukkali bus. Don't leave the stand, okay?");
    await say('aami', 'ശരി അച്ഛാ!', 'Okay, Achan!', { mood: 'happy' });
    achan.target = -12; achan.speed = 12; await wait(1.2);
    await say('aami', 'അപ്പൂപ്പന്റെ കാട്ടുപുസ്തകം... ഇന്ന് ഇതിൽ ഒരു പുതിയ പേജെങ്കിലും വരയ്ക്കണം.', "Grandpa's forest notebook... I have to draw at least one new page in it today.");
    goal('📖 കാട്ടുപുസ്തകം തുറന്നു നോക്കൂ', '📖 Open the forest notebook'); $('kvBook').classList.add('glow'); mode = 'explore';
    await waitJournal(); $('kvBook').classList.remove('glow'); goal(''); mode = 'cut';
    await say('aami', 'സിംഹവാലൻ കുരങ്ങ്... അപ്പൂപ്പൻ ഒരിക്കൽ കാണിച്ചുതരാമെന്ന് പറഞ്ഞതായിരുന്നു.', 'The lion-tailed macaque... Grandpa once promised to show me one.', { mood: 'calm' });
    // the jar crash
    W_.spill = true; au.sfx('jar'); au.sfx('chitter'); kittu.vis = true; kittu.x = 16; kittu.y = GY - 10; kittu.mood = 'eat'; kittu.dir = 1;
    for (let i = 0; i < 9; i++) crumbs.push({ x: 12 + i * 1.3, y: GY - 9.6 + (i % 2) * 0.2, glow: false }); W_.camLock = 26;
    await wait(0.6);
    await say('balettan', 'ഹേയ്! ആരാ എന്റെ ഉപ്പേരി ഭരണിയിൽ? ...അയ്യോ, ഇതൊരു അണ്ണാനാ! ഇത്രേം വലിയ അണ്ണാനോ?!', "Hey! Who's in my chips jar? ...It's a squirrel! That big?!");
    aami.mood = 'wow';
    await say('aami', 'ചുവന്ന രോമം, നീണ്ട വാൽ... ഇത് സാധാരണ അണ്ണാനല്ല. അപ്പൂപ്പന്റെ പുസ്തകത്തിൽ പറയുന്ന മലയണ്ണാനാ!', "Red fur, a long tail... that's no ordinary squirrel. It's a Malabar giant squirrel, like in Grandpa's book!", { mood: 'wow' });
    // Kittu dashes away along the bus bays and up onto the roof of the Palakkad bus
    au.sfx('chitter'); kittu.mood = 'scared';
    const trail = []; for (let i = 0; i < 26; i++) { const k = i / 25; trail.push({ x: lerp(30, BUS[2].x + (BL - 6) * BS, k), y: GY + 1.5 + Math.sin(k * 7) * 1.2, glow: false }); }
    await kPath(16, GY - 10, 30, GY, 0.5, 4);
    W_.camLock = null; crumbs.push(...trail.filter((_, i) => i % 2 === 0));
    // decoy crumbs to the other two buses
    for (const b of [0, 1]) for (let i = 0; i < 4; i++) crumbs.push({ x: BUS[b].x + (BL - 8) * BS + i * 1.6 - 3, y: GY + 3 + i * 0.4, glow: false });
    kittu.vis = false; W_.fur = true; W_.shake = true; setTimeout(() => W_.shake = false, 1500);
    goal('🔎 ഉപ്പേരിത്തരി നോക്കി അവനെ കണ്ടുപിടിക്കൂ', '🔎 Follow the chips crumbs and find him');
    hint = ['ഉപ്പേരിത്തരി മൂന്ന് ബസ്സിലേക്കും പോകുന്നുണ്ട്. ബസ്സുകൾ തൊട്ടുനോക്ക്. പടിയിൽ അമർത്തിപ്പിടിച്ചാൽ ചെറിയ അടയാളവും കാണാം.', 'The crumbs go to all three buses. Tap the buses. Hold on a bus step to look closely for small clues.', 'busC'];
    let clue = 0;
    for (;;) {
      const id = await waitHot(['busA', 'busB', 'busC', 'roofC', 'drongo']);
      if (id === 'busA') { wrongs++; au.sfx('chitter'); await say('lady', 'മോളേ, ഇവിടെ അണ്ണാനൊന്നുമില്ല. എന്റെ കൊട്ടയിൽ കോഴിക്കുഞ്ഞുങ്ങളാ.', 'No squirrel here, dear. Just chicks in my basket.'); au.sfx('wrong'); }
      else if (id === 'busB') { W_.kids = true; W_.kidsTalk = true; await say('kid', 'ചേച്ചീ! വലിയ വാലുള്ള ഒന്ന് മോളിലേക്ക് ചാടി! ആ പാലക്കാട് ബസ്സിന്റെ മുകളിലേക്ക്!', "Didi! Something with a huge tail jumped up! Onto the top of that Palakkad bus!"); W_.kidsTalk = false; clue++; hint = ['കുട്ടികൾ പറഞ്ഞത് കേട്ടില്ലേ? പാലക്കാട് ബസ്സിന്റെ മുകളിൽ നോക്ക്!', 'Did you hear the kids? Look on top of the Palakkad bus!', 'roofC']; }
      else if (id === 'busC') { if (!W_.furSeen) { W_.furSeen = true; au.sfx('found'); } await say('aami', 'പടിയിൽ ഒരു രോമം... ചുവപ്പും തവിട്ടും! അവൻ ഇതിലാ കയറിയത്. പക്ഷേ അകത്ത് കാണുന്നില്ലല്ലോ...', "A hair on the step... red and brown! He got on this one. But he's not inside...", { mood: 'calm' }); clue++; W_.tailPeek = true; hint = ['ബസ്സിന്റെ മുകളിൽ വാഴക്കുല അനങ്ങുന്നുണ്ട്. അത് തൊട്ടുനോക്ക്!', "The banana bunch on the roof is moving. Tap it!", 'roofC']; }
      else if (id === 'drongo') { await bonus('drongo'); }
      else if (id === 'roofC') { break; }
    }
    W_.shake = true; au.sfx('chitter');
    await say('aami', 'മുകളിൽ വാഴക്കുലയ്ക്കിടയിൽ... ഒരു വാൽ! കണ്ടുപിടിച്ചു!', 'Up among the bananas... a tail! Found you!', { mood: 'wow' });
    W_.shake = false; W_.tailPeek = false; goal(''); hint = null;
    // Kittu climbs down
    kittu.vis = true; kittu.mood = 'scared'; await kPath(BUS[2].x + 22, GY - 15 * BS - 2, aami.x + 8, GY, 1.1, 8); kittu.dir = -1; aami.dir = 1;
    await say('aami', 'പേടിക്കണ്ട, ഞാൻ ഒന്നും ചെയ്യില്ല.', "Don't be scared, I won't hurt you.", { mood: 'calm' });
    au.sfx('chitter');
    await say('kittu', 'ഞാൻ ഉപ്പേരി എടുത്തതല്ല! അത് താനേ വീണതാ! ...ശരി, രണ്ടെണ്ണം എടുത്തു. മൂന്ന്.', "I didn't take the chips! They fell by themselves! ...Okay, I took two. Three.", { mood: 'scared' });
    await say('aami', 'നീ സംസാരിക്കുമോ?!', 'You can talk?!', { mood: 'wow' });
    await say('kittu', 'പിന്നല്ലാതെ! ഞാൻ കിട്ടു. സൈലന്റ് വാലിയിലെ ഏറ്റവും നല്ല ചാട്ടക്കാരൻ.', "Of course! I'm Kittu, the best jumper in Silent Valley.", { mood: 'proud' });
    await say('aami', 'സൈലന്റ് വാലിയിൽ നിന്ന് ഇവിടെ വരെയോ?', 'All the way from Silent Valley?');
    await say('kittu', 'മുക്കാലിയിൽ ഒരു പിക്കപ്പിൽ നല്ല പഴുത്ത വാഴക്കുല. ഒന്ന് രുചി നോക്കാൻ കയറി. വയറ് നിറഞ്ഞപ്പോ ഉറങ്ങിപ്പോയി. കണ്ണ് തുറന്നപ്പോ ഈ ബഹളം!', 'A pickup in Mukkali had ripe bananas. I hopped in for a taste, ate too much, fell asleep, and woke up in all this noise!', { mood: 'happy' });
    au.sfx('horn'); kittu.mood = 'scared'; await wait(0.5);
    await say('kittu', 'വാഴക്കുലയുള്ള ബസ്സിൽ കയറിയാൽ വീട്ടിലെത്തുമെന്ന് വിചാരിച്ചു...', 'I thought a bus with bananas would take me home...', { mood: 'sad' });
    await say('aami', 'ഇത് പാലക്കാട് ബസ്സാ! നീ നേരെ ഉൾട്ടാ പോയേനേ. ഞങ്ങളും മുക്കാലിയിലേക്കാ, ഞങ്ങളുടെ കൂടെ പോരെ. പക്ഷേ ഒരു കാര്യം: ഇനി ആരുടെ സാധനവും ചോദിക്കാതെ എടുക്കരുത്.', "That bus goes to Palakkad, the wrong way! We're going to Mukkali, come with us. But one rule: never take anything without asking.", { mood: 'happy' });
    await say('kittu', 'ചോദിച്ചാൽ തരുമോ?', 'Will they give if I ask?', { mood: 'happy' });
    await say('aami', 'ചോദിച്ചുനോക്ക്!', 'Try and see!', { mood: 'happy' });
    kittu.follow = true; kittu.mood = 'happy'; addCreature('kittu');
    // back to the tea stall to say sorry
    goal('☕ ബാലേട്ടനോട് സോറി പറയാം', '☕ Say sorry to Balettan'); hot('stall', 20, GY, 22, 26, { ax: 34 }); hint = ['ബാലേട്ടന്റെ ചായക്കടയിലേക്ക് പോകാം. ഞാൻ... ഒന്ന് സോറി പറയണം.', "Let's go to Balettan's tea stall. I... should say sorry.", 'stall'];
    await waitHot(['stall']); goal(''); hint = null;
    await say('aami', 'ബാലേട്ടാ, സോറി. അവൻ എടുത്തതിന്റെ കാശ് ഞാൻ തരാം.', "Sorry, Balettan. I'll pay for what he took.");
    await say('balettan', 'വേണ്ട മോളേ. കാട്ടിൽ നിന്ന് വന്ന വിരുന്നുകാരനല്ലേ. ഇതാ, ഒരു പൊതി കൂടി വെച്ചോ.', "No need, dear. He's a guest from the forest. Here, take a packet too.");
    addItem('chips'); au.sfx('found'); hearts(kittu.x, GY - 14);
    await say('kittu', 'എന്നെ വരയ്ക്കാനാണോ? എന്റെ നല്ല വശം ഇടത്താ.', 'Drawing me? My good side is the left.', { mood: 'proud' });
    await sketch('kittu'); addCreature('kittu');
    await say('note', 'മലയണ്ണാൻ. ഉയർന്ന മരങ്ങളിൽ ജീവിക്കും. ഒറ്റച്ചാട്ടത്തിൽ 6 മീറ്റർ വരെ. നിലത്തിറങ്ങുന്നത് അപൂർവം.', 'Malabar giant squirrel. Lives high in tall trees. Leaps up to 6 metres in one jump. Rarely comes down to the ground.');
    await say('kittu', 'അപൂർവം... പക്ഷേ ഉപ്പേരി കണ്ടാൽ ഇറങ്ങും.', 'Rarely... unless there are chips.', { mood: 'happy' });
    // Achan comes back
    achan.x = -8; achan.target = aami.x - 8; achan.speed = 13; achan.dir = 1; await wait(1.4);
    await say('achan', 'റോഡ് പണി കാരണം മുക്കാലി ബസ് ഇന്ന് സ്റ്റാൻഡിൽ കേറില്ലെന്ന്. കുന്തിപ്പുഴ പാലം കഴിഞ്ഞുള്ള സ്റ്റോപ്പിൽ നിന്ന് കിട്ടും. ...അല്ല, ഇതാരാ?', "Road work, so the Mukkali bus won't come into the stand today. We'll catch it past the Kunthipuzha bridge. ...Wait, who's this?");
    await say('aami', 'ഇവൻ കിട്ടു, സൈലന്റ് വാലിയിൽ നിന്ന് വഴി തെറ്റി വന്നതാ. മുക്കാലിയിൽ ഫോറസ്റ്റ് ഓഫീസിൽ ഏൽപ്പിക്കാം, അച്ഛാ.', "This is Kittu, lost from Silent Valley. Let's hand him to the forest office in Mukkali, Achan.");
    await say('achan', 'ശരി. പക്ഷേ അവനെ പിടിക്കാനോ തൊടാനോ നോക്കണ്ട, കാട്ടുമൃഗമാ. അവൻ തന്നെ കൂടെ വരട്ടെ.', "Okay. But don't grab or touch him, he's a wild animal. Let him come along on his own.");
    stamp(1);
    achan.target = ZW + 10; goal('➜ അച്ഛന്റെ കൂടെ നടക്കാം', '➜ Walk on with Achan'); hint = ['അങ്ങോട്ട്, വലത്തോട്ട്! അച്ഛൻ മുന്നിലുണ്ട്.', "That way, to the right! Achan's ahead.", null];
    await waitReach(ZW - 10); goal(''); hint = null; await fade(true);
  }
  async function zone2() {
    setZone(2); aami.x = 8; aami.dir = 1; kittu.vis = true; kittu.follow = true; kittu.x = 2; kittu.y = GY;
    const achan = npc('achan', 22, { look: { skin: '#a06c44', shirt: '#7fa7d8', lower: 'mundu', stache: true, hair: 'short', h: 34 }, dir: 1 });
    npc('januvechi', 104, { look: { skin: '#9a6440', lower: 'saree', lowerCol: '#e9e2cf', hair: 'greybun', h: 29, glasses: true }, dir: -1 });
    npc('vegman', 26, { look: { skin: '#8c5a38', shirt: '#e8c97a', lower: 'mundu', tie: '#2e7d32', stache: true, h: 31 }, dir: 1, id: 'vegman' });
    W_.jack = { fruits: [74, 79, 84, 89, 94].map((x, i) => ({ x, ripe: i === 1 || i === 4, knocked: false, picked: false })), got: 0 };
    W_.jack.fruits.forEach((f, i) => hot('j' + i, f.x, GY + 0.4, 4.6, 6.5, { ax: 67 }));
    hot('fish', 64, GY, 7, 4, { ax: 61 }); hot('sunbird', 141, GY - 13, 6, 6, { ax: 138 });
    achan.target = 150; achan.speed = 9;
    au.amb('market', 1);
    await fade(false);
    goal('🛒 ചന്ത റോഡിലൂടെ നടക്കാം', '🛒 Walk along the market road'); hint = ['ചക്കയുടെ മണം വരുന്നുണ്ട്... അങ്ങോട്ട് നടക്ക്!', "I can smell jackfruit... walk that way!", null];
    await waitReach(58); goal(''); hint = null; mode = 'cut'; aami.target = null; kittu.follow = false; kittu.target = 66;
    au.sfx('chitter');
    await say('kittu', 'ആ മണം... പഴുത്ത ചക്ക! ആമീ, ഒരു ചുള, ഒരേയൊരു ചുള...', 'That smell... ripe jackfruit! Aami, one piece, just one...', { mood: 'happy' });
    await say('aami', 'ചോദിക്കാതെ എടുക്കില്ലെന്ന് പറഞ്ഞതല്ലേ?', 'Didn\'t you promise to ask first?');
    await say('kittu', 'ശരി. ചോദിക്കാം.', "Fine. I'll ask.", { mood: 'proud' });
    kittu.target = 100; await wait(1.3); au.sfx('chitter'); words(kittu.x, GY - 16, '🐿️💬'); await wait(0.6);
    await say('januvechi', 'ഓ, കാട്ടിലെ വിരുന്നുകാരനോ! മോളേ, ഇന്നെനിക്കൊരു കഷ്ടപ്പാട്. ഇതിൽ ഏതാ പഴുത്തതെന്ന് നോക്കാൻ മോൻ ഇല്ല. കണ്ണും പഴയപോലെ കാണുന്നില്ല.', "Oh, a guest from the forest! Dear, I'm stuck today. My son isn't here to pick out the ripe ones, and my eyes aren't what they were.");
    await walkTo(70);
    await say('aami', 'ഞാൻ നോക്കാം! അമ്മമ്മ പഠിപ്പിച്ചിട്ടുണ്ട്.', "I'll check! Ammamma taught me.", { mood: 'happy' });
    kittu.follow = true;
    goal('🍈 ചക്കയിൽ തട്ടിനോക്കൂ. പഴുത്ത രണ്ടെണ്ണം കൊട്ടയിലാക്കൂ', '🍈 Knock on the jackfruits. Put the two ripe ones in the basket');
    hint = ['ഒന്ന് തൊട്ടാൽ തട്ടിനോക്കും, രണ്ടാമത് തൊട്ടാൽ കൊട്ടയിലാക്കും. "ഡബ്" ശബ്ദവും പരന്ന മുള്ളും ഉള്ളതാ പഴുത്തത്. എന്റെ മൂക്കും പറയും!', 'Tap once to knock, tap again to put it in the basket. A dull "dub" and flat spines mean ripe. My nose can tell you too!', 'j1'];
    let toldTok = false, toldDub = false, fishJoke = false;
    while (W_.jack.got < 2) {
      const ids = W_.jack.fruits.map((f, i) => f.picked ? null : 'j' + i).filter(Boolean); ids.push('fish'); if (!save.creatures.includes('sunbird')) ids.push('sunbird');
      const id = await waitHot(ids);
      if (id === 'sunbird') { await bonus('sunbird'); continue; }
      if (id === 'fish') { if (!fishJoke) { fishJoke = true; kittu.target = 64; await wait(0.6); await say('kittu', 'ഇതും പഴുത്തതാ! ...അല്ല, അത് ഉണക്കമീനാ. സോറി.', "This one's ripe too! ...No wait, that's dried fish. Sorry.", { mood: 'happy' }); } continue; }
      const i = +id.slice(1), f = W_.jack.fruits[i];
      if (!f.knocked) { f.knocked = true; if (f.ripe) { au.sfx('dub'); words(f.x, GY - 7, T('ഡബ്!', 'Dub!'), '#ffe08a'); kittu.target = f.x - 4; setTimeout(() => hearts(kittu.x, GY - 14), 600); if (!toldDub) { toldDub = true; await say('aami', 'ഡബ്... മുള്ളുകൾ പരന്നിട്ടുണ്ട്, മണവുമുണ്ട്. ഇത് റെഡി!', 'Dub... flat spines, sweet smell. This one is ready!', { mood: 'wow' }); await say('kittu', 'ഇത് തന്നെ! എന്റെ മൂക്ക് ഒരിക്കലും തെറ്റില്ല!', "That's the one! My nose is never wrong!", { mood: 'happy' }); } }
        else { au.sfx('tok'); words(f.x, GY - 7, T('ടക്!', 'Tock!'), '#fff'); if (!toldTok) { toldTok = true; await say('aami', 'ടക് ടക്... ഇത് കട്ടിയാ. ഇനിയും നാലഞ്ച് ദിവസം വേണം.', 'Tock tock... still hard. It needs a few more days.', { mood: 'calm' }); } } }
      else if (f.ripe) { f.picked = true; W_.jack.got++; au.sfx('found'); sparkle(108, GY - 4, '#ffe08a', 12); }
      else { wrongs++; au.sfx('wrong'); f.knocked = false; await say('januvechi', 'അത് ഇനിയും മൂക്കണം മോളേ. ഒന്നുകൂടി തട്ടിനോക്കിക്കോ.', "That one needs more time, dear. Knock again and listen."); }
    }
    goal(''); hint = null;
    await say('januvechi', 'മിടുക്കി! ഇതാ, രണ്ട് ചുള കൂട്ടുകാരന്. പിന്നെ ഈ കുട വെച്ചോ, ആകാശം കറുക്കുന്നുണ്ട്.', "Clever girl! Here, two pieces for your friend. And take this umbrella, the sky is getting dark.");
    addItem('umbrella'); kittu.mood = 'eat'; au.sfx('eat');
    await say('kittu', 'ചോദിച്ചാൽ... ശരിക്കും... കിട്ടും!', 'Ask and... you really... get!', { mood: 'eat' });
    await say('aami', 'പറഞ്ഞില്ലേ!', 'Told you!', { mood: 'happy' });
    kittu.mood = 'happy';
    W_.darken = true; au.amb('wind', 0.7); au.sfx('thunder');
    await say('achan', 'വേഗം നടന്നോ, മഴ വരുന്നുണ്ട്. പാലം കടന്നാൽ സ്റ്റോപ്പിൽ ഷെഡ്ഡുണ്ട്.', "Walk faster, rain's coming. There's a shelter at the stop past the bridge.");
    await say('aami', 'മണ്ണിന്റെ മണം... മഴ ശരിക്കും അടുത്തെത്തി.', 'The smell of wet earth... the rain is really close.', { mood: 'calm' });
    stamp(2); achan.target = ZW + 10; achan.speed = 13;
    goal('➜ കുന്തിപ്പുഴയിലേക്ക്', '➜ On to Kunthipuzha'); hint = ['പൂക്കടയിൽ ഒരു ചെറിയ പക്ഷി തേൻ കുടിക്കുന്നുണ്ട്, കണ്ടോ? അല്ലെങ്കിൽ നേരെ പുഴയിലേക്ക്!', 'A tiny bird is drinking nectar at the flower stall, see? Or straight on to the river!', save.creatures.includes('sunbird') ? null : 'sunbird'];
    for (;;) { const r = await Promise.race([waitReach(ZW - 10).then(() => 'end'), save.creatures.includes('sunbird') ? new Promise(() => { }) : waitHot(['sunbird'])]); if (r === 'end') break; await bonus('sunbird'); }
    goal(''); hint = null; await fade(true);
  }
  async function zone3() {
    setZone(3); aami.x = 10; aami.dir = 1; kittu.vis = true; kittu.follow = true; kittu.x = 4; dark = 0.25;
    const achan = npc('achan', 30, { look: { skin: '#a06c44', shirt: '#7fa7d8', lower: 'mundu', stache: true, hair: 'short', h: 34 }, dir: 1 });
    const ram = npc('ramettan', 88, { look: { skin: '#8a5a38', shirt: null, lower: 'mundu', lowerCol: '#e8e0c8', tie: '#c8302f', stache: true, hair: 'grey', h: 30 }, dir: -1 });
    W_.kf = { x: 40, y: GY - 22, vis: false, pose: 'perch', dir: 1 }; W_.heron = true;
    const spots = { tree: { x: 44, y: GY - 22 }, rock: { x: 172, y: GY + 2 }, pillar: { x: 186, y: GY - 14 } };
    await fade(false);
    await walkTo(56);
    await say('aami', 'കുന്തിപ്പുഴ! ഈ പുഴ സൈലന്റ് വാലിയിൽ നിന്നാ വരുന്നതെന്ന് അപ്പൂപ്പൻ പറയുമായിരുന്നു.', 'Kunthipuzha! Grandpa used to say this river comes from Silent Valley.', { mood: 'wow' });
    await say('kittu', 'ഈ വെള്ളത്തിന് എന്റെ വീടിന്റെ മണമുണ്ട്.', 'This water smells like home.', { mood: 'calm' });
    await say('achan', 'ഞാൻ ബസ് സ്റ്റോപ്പ് വരെ ഒന്ന് നോക്കിയിട്ട് വരാം. ഇവിടെ നിന്നോ, വെള്ളത്തിനടുത്ത് പോകരുത്.', "I'll go check the bus stop. Wait here, and don't go near the water.");
    achan.target = -14; achan.speed = 12;
    // where is the bird calling from?
    hot('tree', spots.tree.x, spots.tree.y + 4, 14, 12); hot('rock', spots.rock.x, spots.rock.y + 2, 10, 8, { ax: 116 }); hot('pillar', spots.pillar.x, spots.pillar.y + 6, 8, 18, { ax: 116 });
    W_.callSpot = spots.pillar; W_.callT = 0.8;
    au.sfx('chitter'); await say('kittu', 'കേട്ടോ? "ചീ ചീ ചീ"... ആരോ വിളിക്കുന്നു!', 'Hear that? "Chee chee chee"... someone is calling!', { mood: 'happy' });
    goal('👂 ആ വിളി എവിടെ നിന്നാ? കേട്ട് ആ സ്ഥലം തൊടൂ', '👂 Where is that call coming from? Listen and tap the spot');
    hint = ['ശബ്ദം വരുന്ന ഭാഗത്ത് ചെറിയ വളയങ്ങളും കാണാം. പാലത്തിന്റെ അടുത്താണെന്ന് തോന്നുന്നു!', 'You can see small rings where the sound comes from too. I think it\'s near the bridge!', 'pillar'];
    for (;;) { const id = await waitHot(['tree', 'rock', 'pillar']); if (id === 'pillar') break; wrongs++; au.sfx('wrong'); await say('kittu', 'അവിടെയല്ല! ചെവി കൂർപ്പിച്ച് ഒന്നുകൂടി കേൾക്ക്.', 'Not there! Prick up your ears and listen again.', { mood: 'happy' }); W_.callT = 0.3; }
    W_.callT = null; goal(''); hint = null;
    W_.kf.vis = true; W_.kf.x = 186; W_.kf.y = GY - 16; W_.kf.dir = -1; W_.camLock = 160; au.bird(0.6); await wait(0.9);
    W_.kf.pose = 'dive'; await kfPath(186, GY - 16, 176, GY + 7.8, 0.45); au.sfx('splash'); sparkle(176, GY + 7.6, '#cfe8ff', 14); W_.kf.pose = 'fish'; await kfPath(176, GY + 7.8, 186, GY - 16, 0.6); W_.kf.dir = -1;
    await say('aami', 'അതാ! നീല മിന്നൽ പോലെ! ഒരു മീനുമായി തിരിച്ചു!', 'There! Like a blue flash! And back with a fish!', { mood: 'wow' });
    W_.camLock = null; await sketch('kingfisher'); addCreature('kingfisher');
    await say('note', 'പൊന്മ. പുഴയിലെ മീൻപിടുത്തക്കാരൻ. വെള്ളം തെളിഞ്ഞ് ഒഴുകുന്നിടത്താണ് ഇവന്റെ ഇഷ്ടം.', 'Kingfisher. The fisher of the river. It likes places where the water runs clear.');
    // the pond heron hiding on the steps
    hot('heron', 141, GY + 6.6, 7, 8, { secret: true, ax: 118, onFind: () => { W_.heronSeen = true; au.sfx('found'); sparkle(141, GY + 3, '#fff3a0'); } });
    goal('🔎 പടവിൽ ആരോ അനങ്ങാതെ ഒളിച്ചിരിപ്പുണ്ട്. അമർത്തിപ്പിടിച്ച് നോക്കൂ', '🔎 Someone is hiding very still on the steps. Hold your finger there to look closely');
    hint = ['പടവിന്റെ താഴെ, വെള്ളത്തിനടുത്ത്... വിരൽ അമർത്തിപ്പിടിച്ച് നോക്ക്!', 'Down the steps, near the water... hold your finger on it!', 'heron'];
    await new Promise(res => { const h = hots.find(h => h.id === 'heron'); const old = h.onFind; h.onFind = () => { old(); res(); }; mode = 'explore'; hotIds = []; });
    mode = 'cut'; await say('aami', 'ഒരു കുളക്കൊക്ക്! കല്ലിന്റെ നിറമായതുകൊണ്ട് ഒട്ടും കാണാനില്ലായിരുന്നു.', 'A pond heron! It was the colour of the stones, so I could hardly see it.', { mood: 'wow' });
    au.sfx('page'); addCreature('heron'); popToast('📖 ' + T('കുളക്കൊക്ക് കാട്ടുപുസ്തകത്തിൽ', 'Pond heron in the notebook'));
    await say('note', 'കുളക്കൊക്ക്. അനങ്ങാതെ നിന്നാൽ ആർക്കും കാണാൻ പറ്റില്ല. പറക്കുമ്പോൾ മാത്രം വെള്ള ചിറക് കാണാം.', 'Pond heron. Stands so still you can hardly see it. Its white wings show only when it flies.');
    W_.heronGone = true; au.sfx('whoosh'); goal(''); hint = null;
    // the rain
    au.sfx('thunder'); au.amb('wind', 1); W_.raining = true; for (let k = 0; k < 20; k++) { rain = k / 20; dark = 0.12 + k / 60; await wait(0.05); } au.amb('rain', 1); au.setMood('tense');
    goal('☂️ സഞ്ചിയിൽ നിന്ന് കുട എടുക്കൂ', '☂️ Take the umbrella from the bag'); hint = ['ജാനുവേച്ചി തന്ന കുട! ഇടത് വശത്തുള്ള ☂️ തൊടൂ.', 'The umbrella Januvechi gave you! Tap the ☂️ on the left.', null];
    aami.wet = true; kittu.wet = true; await waitItem('umbrella'); aami.umbrella = true; aami.wet = false; goal(''); hint = null; mode = 'cut';
    // the mango
    W_.mango = { x: 100, v: 5 }; await wait(1.2); au.sfx('chitter');
    await say('kittu', 'മാങ്ങ! ആമീ നോക്ക്, ഒരു മുഴുവൻ മാങ്ങ ഒഴുകി വരുന്നു!', 'A mango! Look, a whole mango floating by!', { mood: 'happy' });
    await say('aami', 'കിട്ടൂ, വേണ്ട! വെള്ളം കൂടുകയാ!', 'Kittu, no! The water is rising!', { mood: 'worry' });
    kittu.follow = false; await kPath(kittu.x, GY, 150, GY - 14, 0.8, 8); W_.kOnBranch = true; kittu.pose = 'cling'; kittu.mood = 'scared'; au.sfx('creak'); W_.camLock = 136; W_.rising = 0.06;
    await say('kittu', 'ആമീ! കൊമ്പ് വഴുക്കുന്നു! നനഞ്ഞാൽ എനിക്ക് അത്ര ദൂരം ചാടാൻ പറ്റില്ല!', "Aami! The branch is slippery! I can't jump that far when I'm wet!", { mood: 'scared' });
    await say('aami', 'അനങ്ങാതിരി! ഞാൻ വെള്ളത്തിലിറങ്ങില്ല. പുഴ പൊങ്ങുമ്പോൾ ഇറങ്ങാൻ പാടില്ല. വേറെ വഴി നോക്കാം.', "Stay still! I won't go in the water, you never go in when the river rises. We'll find another way.", { mood: 'worry' });
    achan.x = -6; achan.target = 4; achan.dir = 1; await wait(0.6);
    await say('achan', 'ആമീ! വെള്ളത്തിനടുത്തേക്ക് പോകണ്ട! ഞാൻ വരുന്നു!', "Aami! Stay away from the water! I'm coming!");
    await say('ramettan', 'മോളേ, ഇറങ്ങണ്ട. ആ നീളമുള്ള മുളങ്കോൽ എടുത്ത് പടവിൽ നിന്ന് കൊമ്പിലേക്ക് നീട്ടിക്കൊടുക്ക്. അണ്ണാന് അതിലൂടെ ഓടി വരാം. വേഗം വേണം, വെള്ളം മൂന്നാം പടി എത്തിയാൽ കോലിന്റെ ചുവട് മുങ്ങും.', "Don't go in, dear. Take that long bamboo pole and reach it from the steps to the branch. He can run across. Hurry, once the water hits the third step the pole's base goes under.");
    W_.rising = 0.085; W_.onFlood = () => { W_.failed = true; };
    // choose the pole
    hot('p1', 95, GY + 6, 12, 4, { ax: 98 }); hot('p2', 96, GY + 11, 18, 4, { ax: 98 }); hot('p3', 100.5, GY + 16.2, 34, 4.4, { ax: 104 });
    goal('🎋 നീളമുള്ള മുളങ്കോൽ എടുക്കൂ', '🎋 Pick up the long bamboo pole'); hint = ['മൂന്നെണ്ണത്തിൽ ഏറ്റവും നീളമുള്ളത്, ഏറ്റവും താഴെ കിടക്കുന്നത്!', 'The longest of the three, lying at the bottom!', 'p3'];
    for (;;) { const id = await Promise.race([waitHot(['p1', 'p2', 'p3']), floodWatch()]); if (id === 'flood') break; if (id === 'p3') break; wrongs++; au.sfx('wrong'); await say('aami', id === 'p1' ? 'ഇത് ചെറുതാ, എത്തില്ല.' : 'ഇത് പൊട്ടിയതാ, ഒടിയും.', id === 'p1' ? "This one is short, it won't reach." : "This one is cracked, it'll snap.", { mood: 'worry' }); }
    if (!W_.failed) {
      goal(''); hint = null; W_.poleTaken = true; aami.umbrella = false; aami.wet = true; au.sfx('whoosh'); await walkTo(122); aami.dir = 1; W_.pole = { phase: 'aim', w: 0, v: 0, corr: 0, corrApplied: 0, k: 0 }; W_.swing = true;
      goal('🎋 കൊമ്പ് താഴേക്ക് വരുമ്പോൾ "നീട്ടൂ" അമർത്തൂ', '🎋 Press "Reach" when the branch swings low');
      for (;;) {
        const r = await Promise.race([actButton(T('🎋 നീട്ടൂ!', '🎋 Reach!'), 'big').then(() => 'go'), floodWatch()]); if (r === 'flood') break;
        const tip = branchTip(); if (tip.y > GY - 14 + 2.6 + 1.6) { W_.swing = false; break; }
        au.sfx('whoosh'); words(140, GY - 20, T('കിട്ടിയില്ല!', 'Missed!'));
      }
    }
    if (!W_.failed) {
      au.sfx('tap'); W_.pole.phase = 'balance'; mode = 'pole'; kittu.pose = 'cling';
      goal('🐿️ കിട്ടുവിനെ ഇക്കരെ എത്തിക്കൂ', '🐿️ Bring Kittu across');
      await say('kittu', 'വിറയ്ക്കുന്നു... ആമീ, കോൽ വിറയ്ക്കുന്നു...', "It's shaking... Aami, the pole is shaking...", { mood: 'scared' });
      await say('aami', 'എന്നെ മാത്രം നോക്ക്, താഴെ നോക്കണ്ട. ഒന്ന്... രണ്ട്... ഓടിക്കോ!', 'Look only at me, not down. One... two... run!', { mood: 'calm' });
      mode = 'pole';
      const res = await Promise.race([new Promise(r => { W_.pole.res = () => r('won'); }), floodWatch()]);
      if (res === 'won') { au.sfx('chitter'); W_.rising = 0; kittu.pose = 'stand'; kittu.y = GY; kittu.x = aami.x - 3; W_.kOnBranch = false; W_.pole = null; W_.swing = false; rescued = true; }
    }
    if (W_.failed && !rescued) {
      // Ramettan comes in his boat
      mode = 'cut'; W_.pole = null; actHide(); goal(''); W_.rising = 0;
      await say('ramettan', 'ഞാൻ എടുക്കാം, മോളേ! പേടിക്കണ്ട!', "I'll get him, dear! Don't worry!");
      ram.vis = false; W_.rescueBoat = { x: 120 }; for (let k = 0; k < 40; k++) { W_.rescueBoat.x = lerp(120, 148, k / 40); await wait(0.03); }
      await kPath(150, GY - 14, 147, GY + 4, 0.5, 3); await wait(0.4); for (let k = 0; k < 40; k++) { W_.rescueBoat.x = lerp(148, 128, k / 40); kittu.x = W_.rescueBoat.x - 1; await wait(0.03); }
      await kPath(kittu.x, GY + 4, aami.x - 3, GY, 0.5, 4); W_.kOnBranch = false; W_.rescueBoat = null; ram.vis = true; ram.x = 116; kittu.pose = 'stand';
    }
    W_.camLock = null; goal(''); hint = null; kittu.dir = 1; kittu.mood = 'happy'; aami.dir = -1; aami.umbrella = true; aami.wet = false;
    await say('kittu', 'ഞാൻ പേടിച്ചൊന്നുമില്ല. ചുമ്മാ... കാലൊന്ന് വിറച്ചതാ.', "I wasn't scared. My legs just... wobbled a bit.", { mood: 'proud' });
    await say('aami', 'ശരി ശരി, ധീരൻ കിട്ടു.', 'Sure, sure, brave Kittu.', { mood: 'happy' });
    await say('ramettan', rescued ? 'മിടുക്കി. പുഴയെ പേടിക്കണ്ട, പക്ഷേ ബഹുമാനിക്കണം. ഇപ്പോ ചെയ്തത് പോലെ.' : 'പുഴയെ പേടിക്കണ്ട, പക്ഷേ ബഹുമാനിക്കണം. മോൾ വെള്ളത്തിലിറങ്ങാഞ്ഞത് നന്നായി.', rescued ? "Well done. Don't fear the river, but respect it, like you just did." : "Don't fear the river, but respect it. Good that you stayed out of the water.");
    achan.target = aami.x - 9; await wait(0.8);
    await say('achan', 'എല്ലാരും ഓക്കെയല്ലേ? ആമീ, നീ വെള്ളത്തിലിറങ്ങാഞ്ഞത് നന്നായി.', 'Everyone okay? Good that you stayed out of the water, Aami.');
    await say('kittu', 'മാങ്ങ പോയി...', "The mango's gone...", { mood: 'sad' });
    goal('🍌 സഞ്ചിയിൽ നിന്ന് ഉപ്പേരിപ്പൊതി കിട്ടുവിന് കൊടുക്കൂ', '🍌 Give Kittu the banana chips from the bag'); hint = ['ബാലേട്ടൻ തന്ന പൊതി... 🍌 തൊടൂ!', 'The packet from Balettan... tap 🍌!', null];
    await waitItem('chips'); goal(''); hint = null; mode = 'cut'; kittu.mood = 'eat'; au.sfx('eat');
    await say('aami', 'മാങ്ങയില്ല, പക്ഷേ ബാലേട്ടന്റെ ഉപ്പേരിയുണ്ട്.', "No mango, but there's Balettan's chips.", { mood: 'happy' });
    hearts(kittu.x, GY - 14);
    await say('kittu', 'ആമീ... നീയാ എന്റെ ഏറ്റവും നല്ല കൂട്ടുകാരി.', "Aami... you're my best friend.", { mood: 'happy' });
    // the rain stops: a rainbow
    au.amb('rain', 0); au.amb('wind', 0); au.setMood('happy'); for (let k = 0; k <= 30; k++) { rain = 1 - k / 30; dark = 0.3 * (1 - k / 30); rainbow = k / 30; await wait(0.05); } aami.umbrella = false; kittu.wet = false;
    await say('aami', 'നോക്ക്, മഴവില്ല്! പാലത്തിന്റെ അപ്പുറം.', 'Look, a rainbow over the bridge!', { mood: 'wow' });
    au.sfx('horn'); await say('achan', 'അതാ മുക്കാലി ബസ്! വാ, വേഗം.', "There's the Mukkali bus! Come on, quick.");
    au.sfx('hornbill'); kittu.mood = 'scared'; await wait(1.4);
    await say('kittu', 'ആ വിളി കേട്ടോ? വേഴാമ്പലാ. പക്ഷേ ആ ശബ്ദത്തിൽ എന്തോ കുഴപ്പമുണ്ട്.', "Hear that call? A hornbill. But something's wrong in that sound.", { mood: 'scared' });
    await say('aami', 'എന്താണെങ്കിലും, നമ്മൾ കണ്ടുപിടിക്കും.', "Whatever it is, we'll find out.", { mood: 'happy' });
    stamp(3);
  }
  function actHide() { $('kvAct').classList.add('hidden'); }
  function floodWatch() { return new Promise(res => { const iv = setInterval(() => { if (W_.failed || closed) { clearInterval(iv); res('flood'); } if (rescued) clearInterval(iv); }, 120); }); }
  function kPath(x0, y0, x1, y1, dur, arc = 0) { return new Promise(res => { kittu.path = { x0, y0, x1, y1, dur, arc, t: 0, res }; }); }
  function kfPath(x0, y0, x1, y1, dur) { return new Promise(res => { W_.kf.path = { x0, y0, x1, y1, dur, t: 0, res }; }); }
  async function bonus(id) {
    const c = CREATURES.find(c => c.id === id); if (save.creatures.includes(id)) { await say('aami', T('ഇത് ഞാൻ വരച്ചതാ!', 'I already drew this one!'), 'I already drew this one!'); return; }
    au.sfx('found'); addCreature(id);
    await say('aami', id === 'drongo' ? 'കമ്പിയിലെ ആ കറുത്ത പക്ഷി, രണ്ടായി പിരിഞ്ഞ വാൽ... ആനറാഞ്ചി! ഒരു ബോണസ് പേജ്!' : 'പൂവിൽ നിന്ന് തേൻ കുടിക്കുന്ന കുഞ്ഞിപ്പക്ഷി... തേൻകുരുവി! ഒരു ബോണസ് പേജ്!', id === 'drongo' ? 'That black bird on the wire, with a forked tail... a drongo! A bonus page!' : 'A tiny bird drinking nectar... a sunbird! A bonus page!', { mood: 'wow' });
    au.sfx('page'); popToast('⭐ ' + T(c.ml + ' കാട്ടുപുസ്തകത്തിൽ', c.en + ' in the notebook'));
    if (id === 'drongo') W_.drongoGone = true; if (id === 'sunbird') W_.sunGone = true;
  }
  function stamp(n) { if (!save.stamps.includes(n)) { save.stamps.push(n); store(); } popToast('📍 ' + T(ZONES[n].ml + ' • സ്റ്റാമ്പ്', ZONES[n].en + ' • stamp')); au.sfx('chime'); }

  // ---------------- screens
  function card(html) { const c = $('kvCard'); c.innerHTML = html; c.classList.toggle('hidden', !html); }
  function title() {
    mode = 'card'; zone = 0; setZone(1); aami.x = 30; kittu.vis = true; kittu.x = 38; kittu.y = GY; kittu.follow = false; kittu.dir = -1; aami.dir = 1; aami.wave = true; kittu.wave = true; npcs = [];
    const has = save.zone && save.zone > 1 && save.zone <= 3;
    card(`<div class="kvTitle"><small>${T('ഒരു കാട്ടുയാത്ര തുടങ്ങുന്നു', 'A forest journey begins')}</small><h1>${T('ആമിയും കിട്ടുവും', 'Aami & Kittu')}</h1><h2>${T('കാട്ടുവഴി', 'Kaattuvazhi')}</h2><p>${T('ലെവൽ 1: മണ്ണാർക്കാട് ബസ് സ്റ്റാൻഡ് മുതൽ കുന്തിപ്പുഴ വരെ', 'Level 1: from Mannarkkad bus stand to Kunthipuzha')}</p>
      <div class="kvBtns"><button id="kvPlay" class="big">▶ ${has ? T('തുടക്കം മുതൽ', 'From the start') : T('കളിക്കാം', 'Play')}</button>${has ? `<button id="kvCont" class="big alt">⏩ ${T('തുടരാം', 'Continue')}: ${T(ZONES[save.zone].ml, ZONES[save.zone].en)}</button>` : ''}</div>
      <div class="kvLang"><button data-l="ml" class="${LANG === 'ml' ? 'on' : ''}">മലയാളം</button><button data-l="en" class="${LANG === 'en' ? 'on' : ''}">English</button></div>
      <p class="kvSmall">🔊 ${T('ശബ്ദം ഓൺ ആക്കി കളിക്കൂ', 'Play with sound on')} • 👆 ${T('തൊട്ടാൽ നടക്കും, അമർത്തിപ്പിടിച്ചാൽ സൂക്ഷിച്ച് നോക്കാം', 'Tap to walk, hold to look closely')}</p></div>`);
    $('kvPlay').onclick = () => { au.start(); au.music(true, 'town'); start(1); };
    if ($('kvCont')) $('kvCont').onclick = () => { au.start(); au.music(true, 'town'); start(save.zone); };
    $('kvCard').querySelectorAll('[data-l]').forEach(b => b.onclick = () => { LANG = b.dataset.l; try { localStorage.setItem('nv_lang', LANG); } catch { } au.sfx('tap'); chunks.clear(); title(); });
  }
  async function start(from) {
    card(''); aami.wave = false; kittu.wave = false; wrongs = 0; rescued = false; await fade(true);
    if (from === 1) { save.creatures = save.creatures.filter(c => c !== 'kittu' || save.done); save.items = []; save.stamps = save.stamps.filter(s => save.done); pocket(); }
    if (from > 1 && !save.items.includes('chips')) save.items.push('chips'); if (from > 2 && !save.items.includes('umbrella')) save.items.push('umbrella'); pocket();
    const zs = [null, zone1, zone2, zone3];
    for (let z = from; z <= 3; z++) { if (closed) return; save.zone = z; store(); if (z > 1) { aami.umbrella = false; } await zoneCard(z); await zs[z](); }
    if (!closed) finish();
  }
  async function zoneCard(n) {
    mode = 'card'; setZone(n); fadeA = 1;
    card(`<div class="kvZone"><small>${T('ലെവൽ 1', 'Level 1')} • ${n} / 3</small><h2>${T(ZONES[n].ml, ZONES[n].en)}</h2></div>`); au.sfx('page');
    await wait(1.8); card('');
  }
  function finish() {
    const first = !save.done; save.done = true; save.zone = 1; store();
    const mains = CREATURES.filter(c => c.main).every(c => save.creatures.includes(c.id));
    const stars = 1 + (rescued ? 1 : 0) + (save.creatures.length >= CREATURES.length ? 1 : 0);
    const coins = first ? 150 + save.creatures.length * 10 : 30; C.onCoins?.(coins);
    au.sfx('win'); au.music(false); mode = 'card'; sparkle(aami.x, GY - 20, '#ffd23f', 40);
    card(`<div class="kvEnd"><div class="kvStars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}">★</span>`).join('')}</div><h2>${T('ലെവൽ 1 പൂർത്തിയായി!', 'Level 1 complete!')}</h2>
      <p>${T('കിട്ടു സുരക്ഷിതൻ. മുക്കാലി ബസ് വന്നു. അടുത്തത്: കാഞ്ഞിരപ്പുഴ, വേഴാമ്പലിന്റെ വിളി.', 'Kittu is safe and the Mukkali bus is here. Next: Kanjirappuzha, and the hornbill\'s call.')}</p>
      <ul><li>📖 ${save.creatures.length} / ${CREATURES.length} ${T('ജീവികൾ', 'creatures')}</li><li>${rescued ? '🎋 ' + T('കിട്ടുവിനെ നീ തന്നെ രക്ഷിച്ചു', 'You saved Kittu yourself') : '🛶 ' + T('രാമേട്ടൻ സഹായിച്ചു (അടുത്ത തവണ നീ തന്നെ!)', 'Ramettan helped (next time, you!)')}</li>${C.onCoins ? `<li>🪙 +${coins} ${T('കോയിൻ', 'coins')}</li>` : ''}</ul>
      <p class="kvSmall">${stars < 3 ? T('മൂന്ന് നക്ഷത്രം കിട്ടാൻ: എല്ലാ ജീവികളെയും കണ്ടെത്തൂ, കിട്ടുവിനെ നീ തന്നെ രക്ഷിക്കൂ.', 'For three stars: find every creature and save Kittu yourself.') : T('എല്ലാ നക്ഷത്രവും! അടിപൊളി!', 'All the stars! Brilliant!')}</p>
      <div class="kvBtns"><button id="kvSee" class="big">📖 ${T('കാട്ടുപുസ്തകം കാണാം', 'See the notebook')}</button><button id="kvAgain" class="big alt">🔁 ${T('വീണ്ടും കളിക്കാം', 'Play again')}</button><button id="kvOut" class="ghost">${C.standalone ? T('നാട്ടുവഴി കളിക്കാം', 'Play Naattuvazhi') : T('നാട്ടുവഴിയിലേക്ക്', 'Back to Naattuvazhi')}</button></div></div>`);
    $('kvSee').onclick = () => openJournal('animals'); $('kvAgain').onclick = () => { au.music(true, 'town'); start(1); }; $('kvOut').onclick = () => close();
    aami.wave = true; kittu.wave = true;
  }

  // ---------------- HUD
  $('kvX').onclick = e => { e.stopPropagation(); close(); };
  $('kvBook').onclick = e => { e.stopPropagation(); au.start(); if (mode === 'card' && !journalRes && !$('kvCard').classList.contains('hidden')) { openJournal('animals'); return; } if (mode === 'sketch' || mode === 'pole') return; openJournal(journalRes ? 'grandpa' : 'animals'); };
  $('kvSnd').onclick = e => { e.stopPropagation(); au.start(); au.mute(!au.muted); $('kvSnd').textContent = au.muted ? '🔇' : '🔊'; if (au.muted) try { speechSynthesis.cancel(); } catch { } };
  const vis = () => { if (document.hidden) au.mute(true); else if ($('kvSnd').textContent === '🔊') au.mute(false); };
  document.addEventListener('visibilitychange', vis);
  const key = e => { if (e.code === 'Space' || e.code === 'Enter') { if (mode === 'say') { e.preventDefault(); advanceSay(); } } if (mode === 'explore' && (e.code === 'ArrowRight' || e.code === 'ArrowLeft')) aami.target = clamp(aami.x + (e.code === 'ArrowRight' ? 8 : -8), 4, ZW - 4); };
  addEventListener('keydown', key);

  function close() {
    if (closed) return; closed = true; cancelAnimationFrame(raf); au.stop(); try { speechSynthesis.cancel(); } catch { }
    removeEventListener('resize', fit); removeEventListener('keydown', key); document.removeEventListener('visibilitychange', vis);
    W.remove(); document.body.classList.remove('inKv'); C.sound?.(true); C.onClose?.();
  }
  pocket(); fadeA = 0;
  (document.fonts?.load ? Promise.all([document.fonts.load('700 20px "Anek Malayalam"'), document.fonts.load('800 20px "Anek Latin"')]).catch(() => { }) : Promise.resolve()).then(() => chunks.clear());
  title(); raf = requestAnimationFrame(loop);
  openKaattuvazhi.debug = { state: () => ({ zone, mode, aami: { ...aami }, kittu: { ...kittu }, cam, W: { ...W_ }, save, hint, sayText: sayState?.text }), start, advanceSay, tapWorld, toWorld: (x, y) => toWorld(x, y), worldToPx: (x, y) => ({ x: (x - cam) * sc / dpr, y: (y * sc + oy) / dpr }), useItem, close, setT: v => { tNow = v; }, get W_() { return W_; }, hots: () => hots, sketchDone: () => { const S = W_.sketch; if (S) { S.pts.forEach(p => p.ink = true); sketchInk(-1e6, -1e6); S.k = 1; S.done = true; au.sfx('chime'); setTimeout(() => { const r = S.res; W_.sketch = null; mode = 'cut'; goal(''); r(); }, 300); } }, act: () => $('kvAct').querySelector('button')?.click(), journalClose: () => $('kvJournal').querySelector('.kvClose')?.click(), skipTo: z => start(z) };
}

// ---------------- styles (kept here so the game stays in its own files)
function injectCss() {
  if (document.getElementById('kvCss')) return;
  const s = document.createElement('style'); s.id = 'kvCss';
  s.textContent = `
body.inKv #hud, body.inKv #tags, body.inKv #chatBar, body.inKv #joyZone, body.inKv #rbtns, body.inKv #bHen, body.inKv #bKv { visibility: hidden; }
#kvWrap { position: fixed; inset: 0; z-index: 61; background: #f6c79a; touch-action: none; user-select: none; -webkit-user-select: none; font-family: "Anek Malayalam", "Anek Latin", sans-serif; color: #2b1a10; overflow: hidden; }
#kvWrap .hidden { display: none !important; }
#kvCv { position: absolute; inset: 0; width: 100%; height: 100%; }
#kvFade { position: absolute; inset: 0; background: #2b1a10; opacity: 0; pointer-events: none; }
#kvHud { position: absolute; left: 0; right: 0; top: calc(10px + env(safe-area-inset-top)); display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 0 10px; pointer-events: none; z-index: 3; }
#kvHud button { pointer-events: auto; width: 44px; height: 44px; border-radius: 50%; border: 2px solid rgba(255,255,255,.7); background: rgba(43,26,16,.55); color: #fff; font-size: 20px; line-height: 1; box-shadow: 0 3px 10px rgba(0,0,0,.25); }
#kvHud .kvR { display: flex; gap: 8px; }
#kvBook.glow { animation: kvGlow 1s ease-in-out infinite; background: #d9662b; }
@keyframes kvGlow { 50% { transform: scale(1.15); box-shadow: 0 0 0 8px rgba(255,210,80,.45); } }
#kvGoal { flex: 1; max-width: 520px; margin: 0 auto; background: rgba(255,248,232,.94); border: 2px solid #3a2418; border-radius: 16px; padding: 8px 12px; font-weight: 700; font-size: 15px; line-height: 1.3; text-align: center; box-shadow: 0 4px 0 rgba(58,36,24,.25); }
#kvGoal.pop { animation: kvPop .45s ease-out; }
@keyframes kvPop { 0% { transform: scale(.7); opacity: 0; } 70% { transform: scale(1.05); } 100% { transform: scale(1); opacity: 1; } }
#kvPocket { position: absolute; left: calc(10px + env(safe-area-inset-left)); top: calc(66px + env(safe-area-inset-top)); display: flex; flex-direction: column; gap: 8px; z-index: 3; }
#kvPocket button { width: 48px; height: 48px; border-radius: 14px; border: 2px solid #3a2418; background: #fff3dc; font-size: 24px; box-shadow: 0 3px 0 rgba(58,36,24,.3); }
#kvPocket button.glow { animation: kvGlow 1s ease-in-out infinite; background: #ffd56a; }
#kvAct { position: absolute; left: 0; right: 0; bottom: calc(28px + env(safe-area-inset-bottom)); display: flex; justify-content: center; z-index: 4; }
#kvAct button { padding: 18px 34px; border-radius: 22px; border: 3px solid #3a2418; background: #f2a33a; color: #2b1a10; font: 800 22px "Anek Malayalam", "Anek Latin", sans-serif; box-shadow: 0 5px 0 #3a2418; }
#kvAct button:active { transform: translateY(4px); box-shadow: 0 1px 0 #3a2418; }
#kvSay { position: absolute; left: 50%; transform: translateX(-50%); bottom: calc(14px + env(safe-area-inset-bottom)); width: min(94vw, 640px); background: #fff8e8; border: 3px solid #3a2418; border-radius: 20px; padding: 18px 16px 14px; box-shadow: 0 6px 0 rgba(58,36,24,.35); z-index: 4; cursor: pointer; }
#kvSay .who { position: absolute; top: -15px; left: 16px; padding: 3px 12px; border-radius: 12px; color: #fff; font-weight: 800; font-size: 15px; border: 2px solid #3a2418; }
#kvSay .txt { font-size: 18px; line-height: 1.5; font-weight: 600; min-height: 2.6em; }
#kvSay i { position: absolute; right: 14px; bottom: 8px; font-style: normal; color: #d9662b; animation: kvBob 1s ease-in-out infinite; }
#kvSay.note { background: #fbf3df; } #kvSay.note .txt { font-style: italic; color: #4a3a2a; }
@keyframes kvBob { 50% { transform: translateY(3px); } }
#kvCard { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 5; pointer-events: none; }
#kvCard > div { pointer-events: auto; }
.kvTitle, .kvEnd { width: min(92vw, 460px); background: rgba(255,248,232,.95); border: 3px solid #3a2418; border-radius: 26px; padding: 18px 18px 16px; text-align: center; box-shadow: 0 8px 0 rgba(58,36,24,.35); margin-top: -18vh; }
.kvTitle small { color: #8a5a2b; font-weight: 700; } .kvTitle h1 { margin: 2px 0 0; font-size: 40px; line-height: 1.1; color: #c93b73; text-shadow: 2px 2px 0 #ffd56a; } .kvTitle h2 { margin: 0 0 6px; font-size: 30px; color: #2e6b3a; }
.kvTitle p, .kvEnd p { margin: 6px 0; line-height: 1.4; }
.kvBtns { display: flex; flex-direction: column; gap: 8px; margin: 12px 0 6px; }
.kvBtns button, .kvLang button, .kvClose { border: 3px solid #3a2418; border-radius: 18px; padding: 12px 14px; font: 800 19px "Anek Malayalam", "Anek Latin", sans-serif; background: #f2a33a; color: #2b1a10; box-shadow: 0 4px 0 #3a2418; }
.kvBtns button.alt { background: #8fd07a; } .kvBtns button.ghost { background: #fff; font-size: 16px; }
.kvLang { display: flex; gap: 6px; justify-content: center; margin: 4px 0; } .kvLang button { padding: 6px 14px; font-size: 15px; background: #fff; box-shadow: 0 2px 0 #3a2418; } .kvLang button.on { background: #ffd56a; }
.kvSmall { font-size: 13px; color: #6b4a2a; }
.kvZone { text-align: center; color: #fff6e0; text-shadow: 0 2px 8px rgba(0,0,0,.5); animation: kvPop .6s ease-out; } .kvZone small { font-weight: 700; font-size: 16px; opacity: .85; } .kvZone h2 { margin: 4px 0; font-size: 38px; }
.kvEnd { margin-top: 0; } .kvEnd ul { list-style: none; padding: 0; margin: 8px 0; text-align: left; display: inline-block; } .kvEnd li { margin: 4px 0; font-weight: 600; }
.kvStars span { font-size: 46px; color: #d9cfc0; text-shadow: 0 2px 0 #3a2418; margin: 0 4px; } .kvStars span.on { color: #ffc93c; animation: kvPop .6s ease-out both; } .kvStars span.on:nth-child(2) { animation-delay: .25s; } .kvStars span.on:nth-child(3) { animation-delay: .5s; }
#kvJournal { position: absolute; inset: 0; z-index: 6; background: rgba(30,18,8,.55); display: flex; align-items: center; justify-content: center; }
.kvBook { width: min(94vw, 680px); max-height: 92vh; overflow: auto; background: #fbf3df; border: 3px solid #3a2418; border-radius: 22px; padding: 12px; box-shadow: 0 8px 0 rgba(58,36,24,.4); background-image: linear-gradient(90deg, rgba(200,80,80,.25) 2px, transparent 2px); background-size: 100% 100%; background-position: 34px 0; background-repeat: no-repeat; }
.kvTabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; } .kvTabs button { flex: 1; min-width: 80px; padding: 8px 6px; border-radius: 12px; border: 2px solid #3a2418; background: #fff; font: 700 14px "Anek Malayalam", "Anek Latin", sans-serif; } .kvTabs button.on { background: #ffd56a; }
.kvGrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.kvCr { background: #fff; border: 2px solid #3a2418; border-radius: 14px; padding: 6px; display: flex; flex-direction: column; gap: 2px; text-align: center; transform: rotate(-.6deg); } .kvCr:nth-child(2n) { transform: rotate(.8deg); }
.kvCr canvas { width: 100%; border-radius: 8px; } .kvCr b { font-size: 16px; } .kvCr small { font-size: 12px; line-height: 1.3; color: #5a4030; } .kvCr.no { opacity: .75; } .kvCr.new { box-shadow: 0 0 0 4px #ffc93c; }
.kvCount { text-align: center; font-weight: 700; } .kvEmpty { text-align: center; color: #6b4a2a; } .kvBag { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; } .kvBag div { background: #fff; border: 2px solid #3a2418; border-radius: 14px; padding: 10px; text-align: center; display: flex; flex-direction: column; } .kvBag span { font-size: 40px; }
.kvRoute, .kvMac { width: 100%; border-radius: 12px; border: 2px solid #3a2418; } .kvGp .hand { text-align: center; font-size: 20px; font-style: italic; font-weight: 600; }
.kvClose { display: block; margin: 12px auto 2px; font-size: 16px; padding: 10px 18px; background: #fff; }
.kvToast { position: absolute; left: 50%; top: calc(64px + env(safe-area-inset-top)); transform: translateX(-50%); background: #2e6b3a; color: #fff; padding: 8px 14px; border-radius: 14px; font-weight: 700; z-index: 7; animation: kvToast 2.4s ease-out forwards; white-space: nowrap; }
@keyframes kvToast { 0% { opacity: 0; transform: translate(-50%, -10px); } 12% { opacity: 1; transform: translate(-50%, 0); } 85% { opacity: 1; } 100% { opacity: 0; } }
@media (max-width: 420px) { #kvSay .txt { font-size: 16px; } #kvGoal { font-size: 13px; } .kvTitle h1 { font-size: 34px; } }
`;
  document.head.appendChild(s);
}

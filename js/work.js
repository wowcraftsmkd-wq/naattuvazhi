// ================= WORK: earn coins, grow a level, keep a daily streak =================
// Every job pays in game coins only (no real money). One loop for everyone:
// pick a job → do it → coins + work points → today's goal → streak bonus → level up → spend on your own auto, bike, rod, boat, plots.
// Jobs: 🛺 auto with a running meter, 🏍️ food delivery against the clock, ☕ pulling tea at a tea shop,
// 🎣 fishing in the pond, river, backwater or sea, 🌾 farming in the paddy fields (grows while you're away), 🚌 town bus route.
// Also: AI cameras on main roads that fine speeding and riding without a helmet, and a weekly earners board per town.

const IST = 5.5 * 3600e3;
const dayKey = (t = Date.now()) => new Date(t + IST).toISOString().slice(0, 10);
const istHour = () => new Date(Date.now() + IST).getUTCHours();
const weekKey = () => { const d = Math.floor((Date.now() + IST) / 86400e3) + 3; return 'w' + Math.floor(d / 7); }; // Monday to Sunday, India time
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const stars = n => '⭐'.repeat(clamp(Math.round(n), 1, 5));

// ---------- level, titles, today's goal ----------
export const xpFor = l => 250 * l * (l - 1) / 2; // total work coins to reach level l
export const levelOf = xp => { let l = 1; while (xpFor(l + 1) <= xp) l++; return l; };
const TITLES = [[30, 'നാട്ടുവഴി ലെജൻഡ്'], [20, 'കേരള സ്റ്റാർ'], [16, 'ജില്ലാ സ്റ്റാർ'], [12, 'ടൗൺ സ്റ്റാർ'], [8, 'കവലയിലെ പേര്'], [5, 'നാട്ടിലെ താരം'], [3, 'സ്ഥിരം പണി'], [1, 'പുതുമുഖം']];
export const titleOf = l => TITLES.find(t => l >= t[0])[1];
export const goalFor = l => 500 + 50 * Math.min(l - 1, 10);

export const JOBS = {
  auto: { icon: '🛺', ml: 'ഓട്ടോ ഓട്ടം', sub: 'മീറ്റർ ചാർജ്: ₹30 മിനിമം, പിന്നെ കി.മീക്ക് ₹15. രാത്രി 10 മുതൽ 5 വരെ 50% കൂടുതൽ', lvl: 1, veh: 'auto', rent: 150 },
  deliver: { icon: '🏍️', ml: 'ഫുഡ് ഡെലിവറി', sub: 'ഹോട്ടലിൽ നിന്ന് എടുത്ത് സമയത്തിന് എത്തിക്കൂ. ചൂടോടെ എത്തിച്ചാൽ ബോണസ്', lvl: 1, veh: 'bike', rent: 60 },
  tea: { icon: '☕', ml: 'ചായ അടി', sub: 'ചായക്കടയിൽ നിന്ന് ചായ അടിക്കൂ. നല്ല പതയ്ക്ക് കൂടുതൽ', lvl: 1 },
  fish: { icon: '🎣', ml: 'മീൻപിടുത്തം', sub: 'കുളത്തിലും പുഴയിലും കായലിലും കടലിലും. പിടിച്ച മീൻ ഹോട്ടലിൽ വിൽക്കാം', lvl: 1 },
  farm: { icon: '🌾', ml: 'കൃഷി', sub: 'പാടത്ത് ഞാറ് നടൂ. നിങ്ങൾ ഇല്ലാത്തപ്പോഴും വളരും, വന്ന് കൊയ്യാം', lvl: 2 },
  bus: { icon: '🚌', ml: 'ബസ് ഓട്ടം', sub: 'സ്റ്റാൻഡിൽ നിന്ന് സ്റ്റോപ്പുകൾ ചുറ്റി തിരിച്ച്. ഓരോ സ്റ്റോപ്പിലും ടിക്കറ്റ് കാശ്', lvl: 4 },
};
// things to own: they end the daily rent, catch more fish, or give more land
export const BUY = {
  auto: { icon: '🛺', ml: 'സ്വന്തം ഓട്ടോ', sub: 'ദിവസ വാടക ₹150 വേണ്ട', price: 12000 },
  bike: { icon: '🏍️', ml: 'സ്വന്തം ബൈക്ക്', sub: 'ഡെലിവറി വാടക ₹60 വേണ്ട', price: 8000 },
  rod: { icon: '🎣', ml: 'നല്ല ചൂണ്ട', sub: 'മീൻ വേഗം കൊത്തും, പിടിക്കാൻ എളുപ്പം', price: 1500 },
  boat: { icon: '🛶', ml: 'വള്ളം', sub: 'കായലിലും കടലിലും വലിയ മീൻ', price: 6000 },
  plot: { icon: '🟫', ml: 'ഒരു കണ്ടം കൂടി', sub: 'ഒരേ സമയം ഒരു കൃഷി കൂടി', price: 2500 },
  helmet: { icon: '⛑️', ml: 'ഹെൽമെറ്റ് (ISI)', sub: 'ബൈക്കിൽ AI ക്യാമറ പിടിക്കില്ല', price: 1199 },
  sticker: { icon: '✍️', ml: 'ഓട്ടോയുടെ പിന്നിൽ പേര്', sub: 'കേരള ഓട്ടോ പോലെ ഒരു പേര് എഴുതാം', price: 400 },
};
export const STICKERS = ['അമ്മ', 'ചങ്ക് ബ്രോ', 'ഒറ്റക്കൊമ്പൻ', 'മിന്നൽ', 'സ്നേഹതീരം', 'കാറ്റാടി', 'നാട്ടുവഴി', 'പൊന്നോമന', 'തല', 'ഉയിര്'];

// ---------- fish: what lives where (₹ per kg in game coins) ----------
const FISH = {
  pond: [['തിലാപ്പിയ', 120, 0.2, 0.8], ['കട്ല', 160, 0.6, 3], ['വരാൽ', 260, 0.4, 2], ['കൂരി', 180, 0.2, 1]],
  river: [['വരാൽ', 260, 0.4, 2.2], ['കൂരി', 180, 0.2, 1.2], ['കല്ലേമുട്ടി', 140, 0.1, 0.5], ['മഞ്ഞക്കൂരി', 220, 0.3, 1.4], ['ആറ്റുകൊഞ്ച്', 500, 0.1, 0.4]],
  lake: [['കരിമീൻ', 450, 0.2, 0.7], ['ചെമ്മീൻ', 380, 0.1, 0.4], ['കണമ്പ്', 300, 0.4, 2], ['തിരുത', 340, 0.3, 1.5]],
  sea: [['മത്തി', 160, 0.1, 0.3], ['അയല', 220, 0.2, 0.5], ['നെയ്മീൻ', 650, 1.5, 6], ['ചൂര', 300, 1, 5], ['ആവോലി', 500, 0.3, 1.2]],
};
const BIG = { lake: [['കായൽ കരിമീൻ (വലുത്)', 520, 0.6, 1.1]], sea: [['വലിയ നെയ്മീൻ', 700, 4, 10], ['കേര', 420, 3, 9]] };
// crops: minutes to grow, seed cost, what the harvest pays
export const CROPS = {
  rice: { ml: 'നെല്ല്', icon: '🌾', min: 30, seed: 100, pay: 420 },
  veg: { ml: 'പയർ / വെണ്ട', icon: '🫛', min: 12, seed: 60, pay: 190 },
  banana: { ml: 'നേന്ത്രവാഴ', icon: '🍌', min: 120, seed: 250, pay: 1300 },
};

// ---------- what passengers say (from the player's side: ചേട്ടാ / ചേച്ചീ) ----------
const PAX = [
  { who: 'കോളേജ് വിദ്യാർത്ഥി', say: d => `{h}, ${d} വരെ. ക്ലാസ് തുടങ്ങാറായി, ഒന്ന് വേഗം!`, tipK: 0.5 },
  { who: 'അമ്മച്ചി', say: d => `മോനേ/മോളേ, ${d} വരെ ഒന്ന് പതുക്കെ പോണേ`, slow: 1, tipK: 1.5 },
  { who: 'ഓഫീസ് ജീവനക്കാരൻ', say: d => `${d}. മീറ്റർ ഇട്ടിട്ടില്ലേ? ഇട്ടോളൂ`, tipK: 1 },
  { who: 'ടൂറിസ്റ്റ്', say: d => `Hello! ${d}, please? 🙏`, tipK: 2 },
  { who: 'കച്ചവടക്കാരൻ', say: d => `${d} വരെ, ഒരു ചാക്ക് ഉണ്ട്. പിന്നിൽ വെക്കാം`, tipK: 0.8 },
  { who: 'ടീച്ചർ', say: d => `{h}, ${d}. മക്കളെ നോക്കാൻ പോണം`, tipK: 1.2 },
];
const DONE_SAY = ['നന്ദി {h}! 👍', 'അടിപൊളി ഡ്രൈവിംഗ് 👌', 'ചില്ലറ വെച്ചോളൂ 😊', 'ഇനിയും വിളിക്കാം 📞'];
const BAD_SAY = ['പതുക്കെ പോകാൻ പറഞ്ഞതല്ലേ 😠', 'എന്തൊരു ഡ്രൈവിംഗ്!', 'ഞാൻ വേറെ ഓട്ടോ പിടിക്കും 😤'];

export function initWork(C) {
  // C: { THREE, scene, W, me, town, Wallet, toast, sfx, $, openPanel, closePanel, myXZ, setWaypoint, clearWaypoint, spawnOwnVehicle,
  //      catOf, mission, addPoints, updateCoins, fmtD, makeCharacter, npcLook, normLook, animateCharacter, labelSprite, hasHelmet, isFemale,
  //      raining, saveScore, fetchBoard, homeName, townId }
  const { THREE, scene, W, me, Wallet, toast, $ } = C;
  const H = () => C.isFemale() ? 'ചേച്ചീ' : 'ചേട്ടാ';
  const fill = s => s.replace('{h}', H()).replace('മോനേ/മോളേ', C.isFemale() ? 'മോളേ' : 'മോനേ');

  // ---------- saved state ----------
  const load = () => { try { return JSON.parse(localStorage.getItem('nv_work') || '{}'); } catch { return {}; } };
  let S = Object.assign({ xp: 0, day: '', today: 0, goalDone: '', streak: 0, lastGoal: '', wk: '', week: 0, rent: {}, own: {}, fish: [], farm: {}, plots: 1, sticker: '', yday: null, jobs: {}, fineWarn: '', fines: 0 }, load());
  const save = () => { try { localStorage.setItem('nv_work', JSON.stringify(S)); } catch { } };
  function rollDay() {
    const d = dayKey();
    if (S.day !== d) { if (S.day) S.yday = { day: S.day, earned: S.today, goal: S.goalDone === S.day }; S.day = d; S.today = 0; save(); }
    const w = weekKey(); if (S.wk !== w) { S.wk = w; S.week = 0; save(); }
  }
  rollDay();
  const lvl = () => levelOf(S.xp);

  // ---------- paying out ----------
  // cash: auto fares, tea wages, fish money are paid in hand; UPI: delivery and bus pay into the bank
  function earn(amount, job, how = 'upi') {
    rollDay(); amount = Math.round(amount); if (amount <= 0) return 0;
    const before = lvl();
    if (how === 'cash') Wallet.setCash(Wallet.cash() + amount); else Wallet.add(amount, 'work');
    S.today += amount; S.xp += amount; S.week += amount; (S.jobs[job] ||= { n: 0, earned: 0 }).earned += amount; S.jobs[job].n++;
    C.addPoints(Math.max(1, Math.round(amount / 20))); save(); C.updateCoins(); hud();
    // today's goal → a bonus that grows with the streak
    if (S.goalDone !== S.day && S.today >= goalFor(lvl())) {
      const y = dayKey(Date.now() - 86400e3); S.streak = S.lastGoal === y ? S.streak + 1 : 1; S.lastGoal = S.day; S.goalDone = S.day;
      const bonus = 150 + 50 * Math.min(S.streak - 1, 6); Wallet.add(bonus, 'bonus'); save(); C.updateCoins();
      setTimeout(() => { C.sfx.win(); toast(`🎯 ഇന്നത്തെ ലക്ഷ്യം കഴിഞ്ഞു! +${bonus} ബോണസ് • 🔥 ${S.streak} ദിവസം തുടർച്ചയായി`); celebrate('🎯'); }, 900);
    }
    const after = lvl();
    if (after > before) setTimeout(() => { C.sfx.win(); toast(`⬆️ ലെവൽ ${after}: ${titleOf(after)}`); celebrate('⬆️ ' + after); const un = Object.values(JOBS).filter(j => j.lvl === after); if (un.length) setTimeout(() => toast('🔓 പുതിയ ജോലി: ' + un.map(j => j.icon + ' ' + j.ml).join(', ')), 1500); }, 1700);
    C.saveScore();
    return amount;
  }
  function pay(v) { if (!Wallet.spend(v)) return false; C.updateCoins(); return true; }
  function celebrate(txt) { const el = document.createElement('div'); el.className = 'wkCele'; el.textContent = txt; document.body.appendChild(el); setTimeout(() => el.remove(), 1600); }
  // a rented auto or bike: the day's rent comes out of the first fares until it is paid off
  function rentStart(kind) {
    const j = JOBS[kind]; if (!j.rent || S.own[j.veh] || S.rent[kind] === S.day) return;
    S.rent[kind] = S.day; (S.due ||= {})[kind] = j.rent; save(); toast(`🔑 ഇന്നത്തെ ${j.veh === 'auto' ? 'ഓട്ടോ' : 'ബൈക്ക്'} വാടക ₹${j.rent}: ആദ്യ ഓട്ടങ്ങളിൽ നിന്ന് കുറച്ച് കുറച്ചായി പോകും`);
  }
  function rentCut(kind, gross) { const due = S.due?.[kind] || 0; if (!due) return 0; const c = Math.min(due, Math.ceil(gross * 0.6)); S.due[kind] = due - c; save(); return c; }

  // ---------- HUD: today's goal and the job meter ----------
  function hud() {
    rollDay(); const g = goalFor(lvl()), k = Math.min(1, S.today / g), el = $('hGoal'); if (!el) return;
    el.innerHTML = `<i style="width:${(k * 100).toFixed(0)}%"></i><span>${S.goalDone === S.day ? '✅' : '🎯'} ${S.today}/${g}${S.streak && S.lastGoal >= dayKey(Date.now() - 86400e3) ? ' 🔥' + S.streak : ''}</span>`;
  }
  // the meter only changes a few times a second (each change is translated and redrawn)
  let mLast = '', mT = 0;
  const meter = (html) => { const m = $('meterHud'); if (!html) { mLast = ''; m.classList.add('hidden'); return; } const now = performance.now(); if (html === mLast || now - mT < 300) return; mLast = html; mT = now; m.querySelector('.mtx').innerHTML = html; m.classList.remove('hidden'); };

  // ---------- helpers for places ----------
  const P = () => C.myXZ();
  const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const doorOf = s => s.door ? { x: s.door[0], z: s.door[1] } : { x: s.x, z: s.z };
  const named = () => [...W.places.filter(p => !/^atm/.test(p.id)), ...W.shops];
  function placeBetween(from, a, b, pool = named()) {
    const L = pool.filter(s => { const d = dist(doorOf(s), from); return d > a && d < b; });
    return L.length ? pick(L) : null;
  }
  function roadside(pt) { // a spot on the road's edge next to a place
    const q = W.roadDist(pt.x, pt.z); if (!q.road || q.d > 60) return { x: pt.x, z: pt.z };
    const dx = pt.x - q.cx, dz = pt.z - q.cz, L = Math.hypot(dx, dz) || 1; const k = Math.min(L, q.road.hw + 1.1); return { x: q.cx + dx / L * k, z: q.cz + dz / L * k };
  }
  const placeName = s => s.ml || s.en || '';

  // ---------- people standing by the road ----------
  let pax = null; // { ch, tag, at }
  function spawnPerson(at, label, i = Math.floor(Math.random() * 999)) {
    const ch = C.makeCharacter(C.normLook(C.npcLook(i))); ch.position.set(at.x, 0, at.z); C.animateCharacter(ch, 0, 0, false);
    const tag = C.labelSprite(label, 'rgba(255,201,60,.95)', '#1a1a1a'); tag.scale.set(6, 1.5, 1); tag.position.set(0, 2.6, 0); ch.add(tag);
    // one arm up, waving the auto down
    const arm = ch.userData.arms?.[1] || ch.userData.fore?.[1]; if (arm) arm.rotation.x = -2.6;
    scene.add(ch); return { ch, tag, at };
  }
  function dropPerson() { if (!pax) return; pax.ch.parent?.remove(pax.ch); pax = null; }
  function seatInAuto(on) {
    if (!pax) return; const v = me.veh;
    if (on && v) { pax.ch.remove(pax.tag); v.mesh.add(pax.ch); pax.ch.position.set(0, 0.62 - 0.95 + 0.1, -0.55); pax.ch.rotation.set(0, 0, 0); C.animateCharacter(pax.ch, 0, 0, true); }
  }
  function walkAway(ch, x, z) { scene.add(ch); ch.position.set(x, 0, z); C.animateCharacter(ch, 0, 0, false); let t = 0; const id = setInterval(() => { t += 0.1; ch.position.x += Math.sin(ch.rotation.y) * 0.14; ch.position.z += Math.cos(ch.rotation.y) * 0.14; C.animateCharacter(ch, t * 9, 1, false); if (t > 5) { clearInterval(id); ch.parent?.remove(ch); } }, 100); }

  // ================= the job in hand =================
  let J = null; // current job
  const nightNow = () => { const h = istHour(); return h >= 22 || h < 5; };
  const autoFare = km => Math.round((km <= 1.5 ? 30 : 30 + (km - 1.5) * 15) * (nightNow() ? 1.5 : 1));

  function start(kind) {
    rollDay();
    const j = JOBS[kind]; if (!j) return;
    if (lvl() < j.lvl) { toast(`🔒 ലെവൽ ${j.lvl} ആകുമ്പോൾ ${j.ml} തുറക്കും`); return; }
    stop(true);
    if (kind === 'auto') return startAuto();
    if (kind === 'deliver') return startDeliver();
    if (kind === 'bus') return startBus();
    if (kind === 'tea') return startTea();
    if (kind === 'fish') return startFish();
    if (kind === 'farm') return startFarm();
  }
  function stop(quiet) {
    if (!J) return; const k = J.kind;
    if (k === 'auto' && J.stage === 'ride' && !quiet) { toast('യാത്രക്കാരൻ ഇറങ്ങിപ്പോയി 😤'); }
    if (pax) { if (pax.ch.parent && pax.ch.parent !== scene) { const p = P(); walkAway(pax.ch, p.x + 2, p.z); pax = null; } else dropPerson(); }
    if (J.box) J.box.parent?.remove(J.box);
    J = null; me.job = null; C.clearWaypoint(); meter(null);
  }

  // ---------- 🛺 auto ----------
  function startAuto() {
    if (!me.veh || me.veh.type !== 'auto') C.spawnOwnVehicle('auto');
    applySticker(); rentStart('auto');
    const p = P(); const s = placeBetween(p, 90, 520) || placeBetween(p, 40, 1500); if (!s) { toast('ഇപ്പോൾ യാത്രക്കാരില്ല'); return; }
    const at = roadside(doorOf(s)); const who = pick(PAX);
    pax = spawnPerson(at, '🙋 ഓട്ടോ!');
    J = me.job = { kind: 'auto', stage: 'pick', at, who, km: 0, over: 0, crash: 0, t: 0, stopT: 0 };
    C.setWaypoint(at.x, at.z, '🙋 ' + who.who); toast(`🛺 ${who.who} കൈ കാണിക്കുന്നു • ${placeName(s)}`);
    meter(`🛺 യാത്രക്കാരനെ എടുക്കാൻ • ${C.fmtD(dist(at, p))}`);
  }
  function autoBoard() {
    const p = P(); const d = placeBetween(p, 350, 1600) || placeBetween(p, 150, 3000); if (!d) { stop(); return; }
    const to = roadside(doorOf(d)); Object.assign(J, { stage: 'ride', to, dname: placeName(d), straight: dist(p, to), km: 0, t: 0 });
    seatInAuto(true); C.sfx.bell(); toast('🗣️ ' + fill(J.who.say(J.dname)));
    C.setWaypoint(to.x, to.z, J.dname);
  }
  function autoArrive() {
    const fare = autoFare(J.km); let st = 5;
    if (J.over > 3) st--; if (J.over > 10) st--; if (J.who.slow && J.over > 1) st--; st -= Math.min(2, J.crash); if (J.km * 1000 > J.straight * 2.2 + 300) st--;
    st = clamp(st, 1, 5);
    let tip = st >= 5 ? Math.round(fare * rnd(0.08, 0.2) * J.who.tipK) : st === 4 ? Math.round(fare * 0.05 * J.who.tipK) : 0; if (C.raining() > 0.3 && st >= 4) tip += 10;
    const rent = rentCut('auto', fare + tip); const got = earn(fare + tip - rent, 'auto', 'cash');
    rate('auto', st); C.mission('auto');
    const p = P(); if (pax) { const ch = pax.ch; ch.parent?.remove(ch); ch.rotation.y = (me.veh?.yaw || 0) + Math.PI / 2; walkAway(ch, p.x + Math.cos(me.veh?.yaw || 0) * 1.6, p.z - Math.sin(me.veh?.yaw || 0) * 1.6); pax = null; }
    C.sfx.coin(); toast(`🗣️ ${fill(st >= 4 ? pick(DONE_SAY) : pick(BAD_SAY))}`);
    setTimeout(() => toast([`💵 മീറ്റർ ₹${fare}`, tip && `ടിപ്പ് ₹${tip}`, rent && `വാടകയിലേക്ക് −₹${rent}`, `കിട്ടിയത് ${got} കോയിൻ`, stars(st)].filter(Boolean).join(' • ')), 700);
    J = null; me.job = null; C.clearWaypoint();
    meter(`🛺 അടുത്ത യാത്രക്കാരനെ നോക്കുന്നു…`); setTimeout(() => { if (!J && me.veh?.type === 'auto') startAuto(); else meter(null); }, 3200);
  }

  // ---------- 🏍️ delivery ----------
  const FOOD = ['hotel', 'restaurant', 'biriyani', 'fastfood', 'bakery', 'tea', 'juice'];
  const DISHES = ['ചിക്കൻ ബിരിയാണി', 'പൊറോട്ട + ബീഫ്', 'കപ്പ + മീൻകറി', 'ഷവർമ', 'മസാല ദോശ', 'അൽഫാം', 'ഊണ് (മീൻ പൊരിച്ചത്)', 'പഴംപൊരി + ചായ', 'കുഴിമന്തി'];
  const CUST = ['അനു', 'റഹീം', 'ജോസ്', 'ഫാത്തിമ', 'വിഷ്ണു', 'ലക്ഷ്മി', 'ഷിഫാന', 'അരുൺ', 'നിഖിൽ', 'സാറ'];
  function startDeliver() {
    if (!me.veh || me.veh.type !== 'bike') C.spawnOwnVehicle('bike');
    rentStart('deliver'); const p = P(); const foods = W.shops.filter(s => FOOD.includes(C.catOf(s))).sort((a, b) => dist(doorOf(a), p) - dist(doorOf(b), p));
    const A = foods.find(s => dist(doorOf(s), p) > 60) || foods[0]; if (!A) { toast('ഇപ്പോൾ ഓർഡർ ഇല്ല'); return; }
    const at = roadside(doorOf(A)); const dish = pick(DISHES), cust = pick(CUST);
    J = me.job = { kind: 'deliver', stage: 'pick', at, shop: placeName(A), dish, cust, crash: 0, over: 0 };
    if (!C.hasHelmet()) toast('⛑️ ഹെൽമെറ്റ് ഇല്ല! AI ക്യാമറ പിടിക്കും. 💼 ജോലി → ഹെൽമെറ്റ് വാങ്ങാം');
    C.setWaypoint(at.x, at.z, A.ml); toast(`📦 പുതിയ ഓർഡർ: ${dish} • എടുക്കേണ്ടത്: ${placeName(A)}`);
    meter(`🏍️ ${esc(dish)} എടുക്കാൻ • ${esc(placeName(A))}`);
  }
  function deliverPick() {
    const p = P(); const d = placeBetween(p, 300, 1500) || placeBetween(p, 120, 3000); if (!d) { stop(); return; }
    const to = roadside(doorOf(d)); const dd = dist(p, to);
    Object.assign(J, { stage: 'ride', to, dname: placeName(d), dd, left: Math.round(dd / 7 + 45), t0: performance.now() });
    // a food box on the back of the bike
    if (me.veh) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.42), new THREE.MeshStandardMaterial({ color: '#e63946', roughness: 0.7 })); b.position.set(0, 1.2, -0.55); me.veh.mesh.add(b); J.box = b; }
    C.sfx.bell(); toast(`🍱 എടുത്തു. എത്തിക്കേണ്ടത്: ${J.cust} • ${J.dname}`); C.setWaypoint(to.x, to.z, J.cust + ' • ' + J.dname);
  }
  function deliverDrop() {
    const used = (performance.now() - J.t0) / 1000, onTime = used <= J.left;
    let st = onTime ? 5 : used < J.left * 1.4 ? 4 : 3; st -= Math.min(2, J.crash); if (J.over > 6) st--; st = clamp(st, 1, 5);
    const base = Math.round(25 + J.dd / 1000 * 12), hot = onTime ? 20 : 0, tip = st >= 5 ? Math.round(rnd(5, 20)) : 0, rent = rentCut('deliver', base + hot + tip);
    const got = earn(Math.max(0, base + hot + tip - rent), 'deliver', 'upi'); rate('deliver', st); C.mission('deliver');
    if (J.box) J.box.parent?.remove(J.box);
    C.sfx.coin(); toast(`✅ ${J.cust} • ${onTime ? 'ചൂടോടെ കിട്ടി, താങ്ക്സ്!' : 'കുറച്ച് വൈകി, സാരമില്ല'} • ${stars(st)}`);
    setTimeout(() => toast([`📲 UPI ₹${base}`, hot && `ചൂട് ബോണസ് ₹${hot}`, tip && `ടിപ്പ് ₹${tip}`, rent && `ബൈക്ക് വാടകയിലേക്ക് −₹${rent}`, `കിട്ടിയത് ${got} കോയിൻ`].filter(Boolean).join(' • ')), 700);
    J = null; me.job = null; C.clearWaypoint(); meter('🏍️ അടുത്ത ഓർഡർ വരുന്നു…'); setTimeout(() => { if (!J && me.veh?.type === 'bike') startDeliver(); else meter(null); }, 3500);
  }

  // ---------- 🚌 bus route ----------
  function startBus() {
    const p = P(); const stand = W.places.find(x => x.id === 'busstand' || x.id === 'ksrtc');
    const pool = W.places.filter(x => !/^atm/.test(x.id) && x !== stand);
    if (pool.length < 2) { toast('ഈ സ്ഥലത്ത് ബസ് റൂട്ട് ഇല്ല'); return; }
    const first = stand || pool.sort((a, b) => dist(a, p) - dist(b, p))[0];
    const route = [first]; let cur = first; const left = pool.filter(x => x !== first);
    while (route.length < 5 && left.length) { left.sort((a, b) => dist(a, cur) - dist(b, cur)); const nx = left.find(x => dist(x, cur) > 180) || left[0]; left.splice(left.indexOf(nx), 1); route.push(nx); cur = nx; }
    route.push(first);
    if (!me.veh || me.veh.type !== 'bus') C.spawnOwnVehicle('bus');
    J = me.job = { kind: 'bus', stage: 'go', route: route.map(x => ({ ...roadside(x), ml: x.ml })), i: 0, pax: 0, cash: 0, wait: 0, crash: 0, over: 0 };
    busNext(true);
  }
  function busNext(first) {
    const s = J.route[J.i]; C.setWaypoint(s.x, s.z, '🚏 ' + s.ml);
    meter(`🚌 സ്റ്റോപ്പ് ${J.i + 1}/${J.route.length} • ${esc(s.ml)} • 👥 ${J.pax} • ₹${J.cash}`);
    if (first) toast(`🚌 റൂട്ട്: ${J.route.slice(0, -1).map(r => r.ml).join(' • ')} • തിരിച്ച്`);
  }
  function busStop() {
    const last = J.i === J.route.length - 1;
    const off = last ? J.pax : Math.floor(J.pax * rnd(0.2, 0.6)); const on = last ? 0 : Math.round(rnd(2, 9)); J.pax += on - off;
    const fare = on * (10 + Math.round(rnd(0, 3)) * 2); J.cash += fare; C.sfx.bell();
    toast(last ? `🚏 ${J.route[J.i].ml}: എല്ലാവരും ഇറങ്ങി` : `🚏 ${J.route[J.i].ml}: ${on} പേർ കയറി, ${off} പേർ ഇറങ്ങി • ടിക്കറ്റ് ₹${fare}`);
    if (last) {
      const cash = J.cash, bonus = Math.max(0, 100 - 40 * Math.min(2, J.crash)); const got = earn(cash + bonus, 'bus', 'upi'); rate('bus', 5 - Math.min(3, J.crash + (J.over > 8 ? 1 : 0))); C.mission('bus');
      setTimeout(() => toast(`🚌 റൂട്ട് കഴിഞ്ഞു! ടിക്കറ്റ് ₹${cash} + ബാറ്റ ₹${bonus} = ${got} കോയിൻ`), 600);
      J = null; me.job = null; C.clearWaypoint(); meter(null); return;
    }
    J.i++; busNext();
  }

  // ---------- ☕ tea ----------
  const teaShops = () => W.shops.filter(s => C.catOf(s) === 'tea' || C.catOf(s) === 'thattukada');
  function startTea() {
    const p = P(); const t = teaShops().sort((a, b) => dist(doorOf(a), p) - dist(doorOf(b), p))[0]; if (!t) { toast('ഇവിടെ ചായക്കട ഇല്ല'); return; }
    J = me.job = { kind: 'tea', stage: 'go', shop: t, at: doorOf(t) };
    if (dist(J.at, p) < 7) { teaGame(); return; }
    C.setWaypoint(J.at.x, J.at.z, '☕ ' + placeName(t)); toast(`☕ ചായ അടിക്കാൻ ആളെ വേണം • ${placeName(t)}`); meter(`☕ ${esc(placeName(t))} • ${C.fmtD(dist(J.at, p))}`);
  }

  // ---------- 🎣 fishing ----------
  // what kind of water is right here: the sea, a backwater/lake, a pond or a river
  function waterHere(m = 7) {
    const p = P(); if (me.veh || me.room || me.bus) return null;
    if (!W.inRiver(p.x, p.z, m) || W.inRiver(p.x, p.z, 0)) return null;
    if (W.country?.inPond?.(p.x, p.z, m)) return 'pond';
    for (const r of W.rivers) for (const s of r.segs) { const k = clamp((p.x - s.ax) * s.dx + (p.z - s.az) * s.dz, 0, s.L); if (Math.hypot(s.ax + s.dx * k - p.x, s.az + s.dz * k - p.z) < r.hw + m) return r.sea ? 'sea' : (r.lake || r.canal || /കായൽ|തടാകം|lake|backwater|kayal/i.test((r.ml || '') + (r.en || ''))) ? 'lake' : 'river'; }
    return 'river';
  }
  function nearestWater() {
    const p = P(); let best = null, bd = 1e9;
    for (const po of W.country?.ponds || []) { const d = Math.hypot(po.x - p.x, po.z - p.z) - Math.max(po.w, po.d) / 2; if (d < bd) { bd = d; best = { x: po.x, z: po.z, r: Math.max(po.w, po.d) / 2 }; } }
    for (const r of W.rivers) for (const s of r.segs) { const k = clamp((p.x - s.ax) * s.dx + (p.z - s.az) * s.dz, 0, s.L); const x = s.ax + s.dx * k, z = s.az + s.dz * k; const d = Math.hypot(x - p.x, z - p.z) - r.hw; if (d < bd) { bd = d; best = { x, z, r: r.hw }; } }
    if (!best) return null;
    // a dry spot on the bank, facing the player first, then all round
    const ok = (x, z) => W.inRiver(x, z, 6) && !W.inRiver(x, z, 0.5);
    const a0 = Math.atan2(p.x - best.x, p.z - best.z);
    for (let k = 0; k < 16; k++) { const a = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 8; for (let r = best.r + 1.5; r < best.r + 7; r += 1.5) { const x = best.x + Math.sin(a) * r, z = best.z + Math.cos(a) * r; if (ok(x, z)) return { x, z }; } }
    const dx = p.x - best.x, dz = p.z - best.z, L = Math.hypot(dx, dz) || 1; return { x: best.x + dx / L * (best.r + 3), z: best.z + dz / L * (best.r + 3) };
  }
  function startFish() {
    if (waterHere()) { fishGame(); return; }
    const w = nearestWater(); if (!w) { toast('ഇവിടെ അടുത്ത് വെള്ളമില്ല'); return; }
    J = me.job = { kind: 'fish', stage: 'go', at: w }; C.setWaypoint(w.x, w.z, '🎣 വെള്ളത്തിനരികിൽ'); meter(`🎣 വെള്ളത്തിനരികിലേക്ക് • ${C.fmtD(dist(w, P()))}`);
  }
  const fishValue = () => S.fish.reduce((a, f) => a + f.v, 0);
  const sellShops = () => W.shops.filter(s => ['hotel', 'restaurant', 'biriyani', 'super', 'fish', 'thattukada'].includes(C.catOf(s)));
  function sellFish() {
    if (!S.fish.length) return; const v = fishValue(), n = S.fish.length; S.fish = []; save();
    earn(v, 'fish', 'cash'); C.sfx.coin(); toast(`🐟 ${n} മീൻ വിറ്റു: ${v} കോയിൻ (കൈയിൽ കാശ്)`); refreshPanel();
  }

  // ---------- 🌾 farming: plots in the paddy fields, kept per town, growing in real time ----------
  const myPlots = () => (S.farm[C.townId()] ||= []);
  const growth = pl => { const c = CROPS[pl.crop]; return clamp((Date.now() - pl.t0) / (c.min * 60e3 * (pl.w ? 0.7 : 1)), 0, 1); };
  const minsLeft = pl => Math.max(0, Math.ceil(CROPS[pl.crop].min * (pl.w ? 0.7 : 1) * (1 - growth(pl))));
  const plotMeshes = new Map();
  function drawPlot(pl) {
    let g = plotMeshes.get(pl); const k = growth(pl), c = pl.crop;
    if (!g) {
      g = new THREE.Group(); g.position.set(pl.x, 0, pl.z);
      // your own plot: dark wet soil with a raised mud bund round it, standing clear of the field around
      const soil = new THREE.Mesh(new THREE.BoxGeometry(9, 0.55, 9), new THREE.MeshStandardMaterial({ color: '#5a3b20', roughness: 1 })); soil.position.y = 0.275; g.add(soil);
      const bm = new THREE.MeshStandardMaterial({ color: '#8a6a3a', roughness: 1 });
      for (const [bx, bz, bw, bd] of [[0, 4.7, 10, 0.6], [0, -4.7, 10, 0.6], [4.7, 0, 0.6, 10], [-4.7, 0, 0.6, 10]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.8, bd), bm); b.position.set(bx, 0.4, bz); g.add(b); }
      const flag = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.4, 6), bm); flag.position.set(-4.7, 1.2, -4.7); g.add(flag); const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshStandardMaterial({ color: '#2bd4ff', side: THREE.DoubleSide })); cl.position.set(-4.3, 2.1, -4.7); g.add(cl);
      const crop = new THREE.Group(); g.add(crop); g.userData.crop = crop;
      const mat = new THREE.MeshStandardMaterial({ color: '#58b33a', roughness: 0.9 }); g.userData.mat = mat;
      const n = c === 'banana' ? 4 : 49;
      for (let i = 0; i < n; i++) {
        const x = c === 'banana' ? (i % 2 - 0.5) * 4 : (i % 7 - 3) * 1.15, z = c === 'banana' ? (Math.floor(i / 2) - 0.5) * 4 : (Math.floor(i / 7) - 3) * 1.15;
        let m;
        if (c === 'banana') { m = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 2.8, 6), new THREE.MeshStandardMaterial({ color: '#8aa04a' })); tr.position.y = 1.3; m.add(tr); for (let l = 0; l < 5; l++) { const lf = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 2.4), mat); mat.side = THREE.DoubleSide; lf.position.set(0, 2.5, 0); lf.rotation.set(-0.9, l * 1.26, 0); lf.translateY(0.8); m.add(lf); } }
        else { m = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.3, 5), mat); m.position.y = 0.65; }
        const h = new THREE.Group(); h.position.set(x, 0.55, z); h.add(m); crop.add(h);
      }
      scene.add(g); plotMeshes.set(pl, g);
    }
    const s = 0.3 + 0.7 * k; g.userData.crop.children.forEach(h => h.scale.set(s, s, s));
    g.userData.mat.color.set(k >= 1 ? (c === 'rice' ? '#e0b93c' : c === 'banana' ? '#7fbf3f' : '#3f9b2f') : k > 0.6 && c === 'rice' ? '#9fbf3a' : '#58b33a');
    // a small sign over the plot
    const txt = k >= 1 ? `${CROPS[c].icon} കൊയ്യാം!` : `${CROPS[c].icon} ${minsLeft(pl)} മിനിറ്റ്`;
    if (g.userData.txt !== txt) { if (g.userData.sign) g.remove(g.userData.sign); const sg = C.labelSprite(txt, k >= 1 ? 'rgba(255,201,60,.95)' : 'rgba(8,14,32,.85)', k >= 1 ? '#1a1a1a' : '#fff'); sg.scale.set(7, 1.75, 1); sg.position.y = 4.2; g.add(sg); g.userData.sign = sg; g.userData.txt = txt; }
  }
  function drawPlots() { for (const pl of myPlots()) drawPlot(pl); for (const [pl, g] of plotMeshes) if (!myPlots().includes(pl)) { scene.remove(g); plotMeshes.delete(pl); } }
  function plotHere() { const p = P(); return myPlots().find(pl => dist(pl, p) < 6.5); }
  function canPlantHere() { const p = P(); if (me.veh || me.room || me.bus) return false; if (!W.country?.plotAt?.(p.x, p.z)) return false; return !myPlots().some(pl => dist(pl, p) < 10); }
  function startFarm() {
    const ready = myPlots().find(pl => growth(pl) >= 1); if (ready) { J = me.job = { kind: 'farm', stage: 'go', at: ready }; C.setWaypoint(ready.x, ready.z, '🌾 കൊയ്യാൻ'); meter('🌾 കൊയ്യാൻ റെഡി • ' + C.fmtD(dist(ready, P()))); return; }
    if (canPlantHere()) { plantPanel(); return; }
    // a spot that is really inside a paddy field (a field's middle can fall on a bund or outside its shape)
    const inField = c => { for (let r = 0; r < 60; r += 6) for (let k = 0; k < (r ? 8 : 1); k++) { const a = k * Math.PI / 4, x = c[0] + Math.sin(a) * r, z = c[1] + Math.cos(a) * r; if (W.country.plotAt(x, z) && W.country.plotAt(x + 4, z + 4) && W.country.plotAt(x - 4, z - 4) && !myPlots().some(pl => Math.hypot(pl.x - x, pl.z - z) < 12)) return { x, z }; } return null; };
    const p = P(); const fs = (W.country?.fields || []).filter(f => f.c).map(f => inField(f.c)).filter(Boolean).sort((a, b) => dist(a, p) - dist(b, p));
    if (!fs.length) { toast('ഈ സ്ഥലത്ത് പാടമില്ല. 🧭 പാടമുള്ള നാട്ടിലേക്ക് പോകാം'); return; }
    J = me.job = { kind: 'farm', stage: 'go', at: fs[0], plant: true }; C.setWaypoint(fs[0].x, fs[0].z, '🌾 പാടം'); meter('🌾 പാടത്തേക്ക് • ' + C.fmtD(dist(fs[0], P())));
  }
  function plantPanel() {
    const max = S.plots + Math.floor(lvl() / 4); const used = Object.values(S.farm).reduce((a, l) => a + l.length, 0);
    if (used >= max) { toast(`🟫 ${max} കണ്ടത്തിലും കൃഷി ഉണ്ട്. ഒന്ന് കൊയ്യൂ, അല്ലെങ്കിൽ ഒരു കണ്ടം കൂടി വാങ്ങൂ`); return; }
    C.openPanel(`<h2>🌾 എന്ത് നടണം?</h2><p class="muted">നിങ്ങൾ ഗെയിമിൽ ഇല്ലാത്തപ്പോഴും വളരും. ഒരു തവണ വെള്ളമൊഴിച്ചാൽ വേഗം വളരും.</p><div class="list">${Object.entries(CROPS).map(([k, c]) => `<button data-crop="${k}"><span>${c.icon} ${c.ml} <small class="muted">${c.min >= 60 ? c.min / 60 + ' മണിക്കൂർ' : c.min + ' മിനിറ്റ്'} • വിളവ് ${c.pay}</small></span><b style="color:var(--acc)">${c.seed}</b></button>`).join('')}</div>`);
    $('panelBody').querySelectorAll('[data-crop]').forEach(b => b.onclick = () => {
      const c = CROPS[b.dataset.crop]; if (!pay(c.seed)) { toast('കോയിൻ തികയില്ല'); return; }
      const p = P(); const pl = { x: p.x, z: p.z, crop: b.dataset.crop, t0: Date.now() }; myPlots().push(pl); save(); drawPlot(pl); C.closePanel(); C.sfx.pop();
      toast(`🌱 ${c.ml} നട്ടു. ${c.min >= 60 ? c.min / 60 + ' മണിക്കൂർ' : c.min + ' മിനിറ്റ്'} കഴിഞ്ഞ് കൊയ്യാം`); stop(true);
    });
  }
  function harvest(pl) {
    const c = CROPS[pl.crop]; const L = myPlots(); L.splice(L.indexOf(pl), 1); save(); drawPlots();
    const got = earn(c.pay, 'farm', 'upi'); C.sfx.coin(); toast(`${c.icon} ${c.ml} കൊയ്തു! സംഭരണത്തിൽ വിറ്റു: ${got} കോയിൻ`); stop(true);
  }
  function water(pl) { if (pl.w) return; pl.w = 1; save(); drawPlot(pl); C.sfx.pop(); toast('💧 വെള്ളമൊഴിച്ചു. ഇനി വേഗം വളരും'); }

  // ---------- mini-games: one overlay, drawn on a canvas ----------
  const ov = $('workGame'), cv = $('wgCv'), g2 = cv.getContext('2d'); let game = null;
  function openGame(title, sub, btn, gm) {
    game = gm; ov.classList.remove('hidden'); $('wgTitle').textContent = title; $('wgSub').textContent = sub; $('wgBtn').textContent = btn;
    const b = $('wgBtn'); const dn = e => { e.preventDefault(); game?.down?.(); }, up = e => { e.preventDefault(); game?.up?.(); };
    b.onpointerdown = dn; b.onpointerup = up; b.onpointercancel = up; b.onpointerleave = up; $('wgClose').onclick = () => closeGame(true);
    const loop = () => { if (!game) return; const now = performance.now(); const dt = Math.min(0.05, (now - (game.last || now)) / 1000); game.last = now; game.step(dt); game.draw(g2, cv.width, cv.height); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  function closeGame(cancel) { if (!game) return; const gm = game; game = null; ov.classList.add('hidden'); if (cancel) gm.cancel?.(); }
  const setBtn = t => { $('wgBtn').textContent = t; }, setSub = t => { $('wgSub').textContent = t; };

  // ☕ pulling tea: hold to lift the glass high, let go when the stream is in the gold band
  function teaGame() {
    meter(null); C.clearWaypoint(); const shop = J?.shop; J = me.job = { kind: 'tea', stage: 'play' };
    let i = 0, h = 0, holding = false, band = rnd(0.55, 0.8), res = '', resT = 0, total = 0, perfect = 0; const N = 6;
    const nextCup = () => { band = rnd(0.5, 0.82); h = 0; };
    openGame('☕ ചായ അടി', `കസ്റ്റമർ 1/${N}: അമർത്തിപ്പിടിച്ച് ഉയർത്തൂ, സ്വർണ്ണ വരയിൽ വിടൂ`, 'അമർത്തിപ്പിടിക്കൂ ✋', {
      down() { if (resT > 0 || i >= N) return; holding = true; },
      up() {
        if (!holding) return; holding = false; const d = Math.abs(h - band);
        const r = d < 0.04 ? ['അടിപൊളി പത! ☕✨', 15] : d < 0.1 ? ['നല്ല ചായ 👍', 10] : h > band ? ['തൂവിപ്പോയി 😅', 0] : ['പത പോരാ', 5];
        res = r[0]; total += r[1]; if (r[1] === 15) perfect++; resT = 1.1; i++; C.sfx.pop();
        setSub(i < N ? `കസ്റ്റമർ ${i + 1}/${N} • ഇതുവരെ ₹${total}` : `കഴിഞ്ഞു • ₹${total}`);
      },
      step(dt) { if (holding) h = Math.min(1.05, h + dt * 0.9); if (resT > 0) { resT -= dt; if (resT <= 0) { if (i >= N) finish(); else nextCup(); } } },
      draw(g, w, hh) {
        g.clearRect(0, 0, w, hh); g.fillStyle = '#3b2a1a'; g.fillRect(0, hh - 40, w, 40);
        const top = 30, bot = hh - 70, y = bot - (bot - top) * h, by = bot - (bot - top) * band;
        g.fillStyle = 'rgba(255,201,60,.35)'; g.fillRect(w * 0.15, by - 10, w * 0.7, 20); g.strokeStyle = '#ffc93c'; g.lineWidth = 2; g.strokeRect(w * 0.15, by - 10, w * 0.7, 20);
        // upper glass (in the hand) and the lower glass on the counter, with the tea stream between
        const gx = w / 2; g.fillStyle = '#d9c7a8'; g.fillRect(gx - 22, y - 34, 44, 34); g.fillStyle = '#c98b4a'; g.fillRect(gx - 20, y - 22, 40, 20);
        g.fillStyle = '#d9c7a8'; g.fillRect(gx - 24, bot - 6, 48, 44); g.fillStyle = '#c98b4a'; g.fillRect(gx - 22, bot + 6, 44, 30); g.fillStyle = '#f3e6cf'; g.fillRect(gx - 22, bot + 2, 44, 6 + 10 * Math.min(1, h));
        if (holding || resT > 0.8) { g.strokeStyle = '#b8743a'; g.lineWidth = 5; g.beginPath(); g.moveTo(gx + 14, y); g.quadraticCurveTo(gx + 8, (y + bot) / 2, gx, bot); g.stroke(); }
        if (resT > 0) { g.fillStyle = '#fff'; g.font = '700 22px "Anek Malayalam", sans-serif'; g.textAlign = 'center'; g.fillText(res, w / 2, 26); }
      },
      cancel() { J = null; me.job = null; },
    });
    function finish() {
      closeGame(); const got = earn(total + (perfect >= 4 ? 20 : 0), 'tea', 'cash'); rate('tea', clamp(1 + perfect, 1, 5)); C.mission('teajob');
      toast(`☕ ${N} ചായ: ${got} കോയിൻ കൂലി${perfect >= 4 ? ' (അടിപൊളി ബോണസ് ₹20)' : ''}`); J = null; me.job = null;
    }
  }

  // 🎣 fishing: cast, wait for the bite, strike, then keep the fish inside the green zone until the line comes in
  function fishGame() {
    meter(null); C.clearWaypoint(); const wt = waterHere() || 'river'; J = me.job = { kind: 'fish', stage: 'play' };
    const rod = S.own.rod ? 1 : 0, boat = S.own.boat ? 1 : 0;
    let st = 'cast', t = 0, wait = 0, fy = 0.5, fv = 0, zy = 0.4, zv = 0, hold = false, prog = 0.3, fish = null, msg = '';
    const pickFish = () => { const L = [...FISH[wt], ...(boat && BIG[wt] ? BIG[wt] : [])]; const f = pick(L); const kg = +(rnd(f[2], f[3])).toFixed(2); return { k: f[0], kg, v: Math.round(f[1] * kg) }; };
    const zoneH = 0.26 + rod * 0.08;
    openGame('🎣 മീൻപിടുത്തം', { pond: 'കുളം', river: 'പുഴ', lake: 'കായൽ', sea: 'കടൽ' }[wt] + ' • ചൂണ്ട ഇടാൻ തൊടൂ', 'ചൂണ്ട ഇടാം 🎣', {
      down() {
        if (st === 'cast') { st = 'wait'; wait = rnd(1.8, 5.5) * (rod ? 0.6 : 1); t = 0; setBtn('കാത്തിരിക്കൂ…'); setSub('പൊങ്ങ് നോക്കൂ. താഴ്ന്നാൽ ഉടനെ വലിക്കൂ'); C.sfx.pop(); return; }
        if (st === 'wait') { st = 'cast'; setBtn('ചൂണ്ട ഇടാം 🎣'); setSub('നേരത്തെ വലിച്ചു. മീൻ പോയി 😅'); return; }
        if (st === 'bite') { st = 'reel'; fish = pickFish(); prog = 0.3; fy = 0.5; zy = 0.4; setBtn('അമർത്തിപ്പിടിച്ചാൽ പച്ച മുകളിലേക്ക് ⬆️'); setSub('മീനിനെ പച്ചയ്ക്കുള്ളിൽ നിർത്തൂ'); navigator.vibrate?.(60); hold = true; return; }
        if (st === 'reel') hold = true;
        if (st === 'done') { st = 'cast'; setBtn('ചൂണ്ട ഇടാം 🎣'); setSub(`കൊട്ടയിൽ ${S.fish.length} മീൻ • ₹${fishValue()} • വീണ്ടും ഇടാം`); }
      },
      up() { hold = false; },
      step(dt) {
        t += dt;
        if (st === 'wait' && t > wait) { st = 'bite'; t = 0; setBtn('വലിക്കൂ! ⚡'); setSub('ഇപ്പോൾ!'); navigator.vibrate?.([40, 40, 40]); C.sfx.beep?.(); }
        else if (st === 'bite' && t > 0.95 - rod * 0.15 + 0.25) { st = 'cast'; setBtn('ചൂണ്ട ഇടാം 🎣'); setSub('വൈകിപ്പോയി, മീൻ ഇര തിന്ന് പോയി 🐟'); }
        else if (st === 'reel') {
          const wild = fish.kg > 3 ? 1.6 : fish.kg > 1 ? 1.2 : 0.9; fv += (Math.random() - 0.5) * dt * 9 * wild; fv *= 0.97; fy = clamp(fy + fv * dt, 0.03, 0.97); if (fy <= 0.03 || fy >= 0.97) fv *= -0.6;
          zv += (hold ? 2.6 : -2.2) * dt; zv *= 0.9; zy = clamp(zy + zv * dt, 0, 1 - zoneH); if (zy <= 0 || zy >= 1 - zoneH) zv = 0;
          const inZ = fy >= zy && fy <= zy + zoneH; prog = clamp(prog + (inZ ? 0.28 : -0.2 * wild) * dt, 0, 1);
          if (prog >= 1) { st = 'done'; S.fish.push(fish); save(); C.sfx.win(); msg = `${fish.k} • ${fish.kg} കി.ഗ്രാം • ₹${fish.v}`; setBtn('വീണ്ടും ഇടാം 🎣'); setSub('🐟 കിട്ടി! ' + msg); C.mission('fish'); rate('fish', 5); }
          else if (prog <= 0) { st = 'done'; msg = ''; setBtn('വീണ്ടും ഇടാം 🎣'); setSub('ചൂണ്ട പൊട്ടി, മീൻ രക്ഷപ്പെട്ടു 😩'); }
        }
      },
      draw(g, w, h) {
        g.clearRect(0, 0, w, h); const sea = wt === 'sea'; g.fillStyle = sea ? '#1f6f9a' : wt === 'lake' ? '#2b7f86' : '#2f6b4f'; g.fillRect(0, 0, w, h);
        for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); const yy = (i * 37 + t * 14) % h; g.moveTo(0, yy); g.quadraticCurveTo(w / 2, yy + 8 * Math.sin(t + i), w, yy); g.stroke(); }
        if (st === 'wait' || st === 'bite' || st === 'cast') {
          const dip = st === 'bite' ? 10 + 4 * Math.sin(t * 30) : 2 * Math.sin(t * 3); const bx = w * 0.62, by = h * 0.5 + dip;
          g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(w * 0.1, 0); g.quadraticCurveTo(w * 0.4, h * 0.2, bx, by - 8); g.stroke();
          if (st !== 'cast') { g.fillStyle = '#ef476f'; g.beginPath(); g.arc(bx, by - 6, 7, Math.PI, 0); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(bx, by - 6, 7, 0, Math.PI); g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(bx, by, 16 + (t * 20 % 12), 5, 0, 0, Math.PI * 2); g.stroke(); }
        }
        if (st === 'reel' || st === 'done') {
          const bx = w * 0.42, bw = 46, top = 14, bh = h - 28;
          g.fillStyle = 'rgba(8,14,32,.6)'; g.fillRect(bx, top, bw, bh);
          g.fillStyle = 'rgba(6,214,160,.55)'; g.fillRect(bx, top + bh * (1 - zy - zoneH), bw, bh * zoneH);
          g.font = '26px sans-serif'; g.textAlign = 'center'; g.fillText('🐟', bx + bw / 2, top + bh * (1 - fy) + 9);
          g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(bx + bw + 14, top, 12, bh); g.fillStyle = prog > 0.6 ? '#06d6a0' : '#ffc93c'; g.fillRect(bx + bw + 14, top + bh * (1 - prog), 12, bh * prog);
          if (st === 'done' && msg) { g.fillStyle = '#fff'; g.font = '700 20px "Anek Malayalam", sans-serif'; g.fillText('🎉', w * 0.8, h / 2); }
        }
      },
      cancel() { J = null; me.job = null; },
    });
  }

  // ---------- each frame while working ----------
  function rate(job, s) { const r = (S.jobs[job] ||= { n: 0, earned: 0 }); r.sum = (r.sum || 0) + s; r.cnt = (r.cnt || 0) + 1; save(); }
  const avg = job => { const r = S.jobs[job]; return r?.cnt ? r.sum / r.cnt : 0; };
  function update(dt) {
    if (!J) return; const v = me.veh, p = P(); const kmh = v ? Math.abs(v.speed) * 3.6 : 0;
    if (J.kind === 'auto' || J.kind === 'deliver' || J.kind === 'bus') {
      if (!v || (J.kind === 'auto' && v.type !== 'auto') || (J.kind === 'deliver' && v.type !== 'bike') || (J.kind === 'bus' && v.type !== 'bus')) { J.off = (J.off || 0) + dt; if (J.off > 25) { toast('വണ്ടിയിൽ നിന്ന് ഇറങ്ങിയതിനാൽ ജോലി നിർത്തി'); stop(); } return; }
      J.off = 0; if (kmh > (J.kind === 'bus' ? 50 : 55)) J.over += dt;
    }
    if (J.kind === 'auto') {
      if (J.stage === 'pick') { const d = dist(J.at, p); if (d < 10 && kmh < 6) { J.stopT += dt; if (J.stopT > 0.4) autoBoard(); } else J.stopT = 0; }
      else { J.km += Math.abs(v.speed) * dt / 1000; J.t += dt; const d = dist(J.to, p); meter(`🛺 <b>₹${autoFare(J.km)}</b> • ${J.km.toFixed(1)} കി.മീ${nightNow() ? ' • 🌙 രാത്രി' : ''} • ${esc(J.dname)} • ${C.fmtD(Math.round(d / 10) * 10)}`); if (d < 12 && kmh < 6) autoArrive(); }
    } else if (J.kind === 'deliver') {
      if (J.stage === 'pick') { if (dist(J.at, p) < 10 && kmh < 6) deliverPick(); }
      else { const used = (performance.now() - J.t0) / 1000, left = Math.round(J.left - used); meter(`🏍️ ${esc(J.dish)} → ${esc(J.cust)} • ${left >= 0 ? '⏱️ ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') : '⏱️ വൈകി'} • ${C.fmtD(Math.round(dist(J.to, p) / 10) * 10)}`); if (dist(J.to, p) < 12 && kmh < 6) deliverDrop(); }
    } else if (J.kind === 'bus') {
      const s = J.route[J.i]; if (dist(s, p) < 16 && kmh < 3) { J.wait += dt; meter(`🚏 ${esc(s.ml)} • ${J.i === J.route.length - 1 ? 'ആളുകൾ ഇറങ്ങുന്നു…' : 'ആളുകൾ കയറുന്നു…'} ${Math.max(0, 3 - J.wait).toFixed(0)}`); if (J.wait > 3) { J.wait = 0; busStop(); } } else J.wait = 0;
    } else if (J.stage === 'go' && J.at) {
      const d = dist(J.at, p); meter(`${JOBS[J.kind].icon} ${me.veh && d < 45 ? '🚶 വണ്ടിയിൽ നിന്ന് ഇറങ്ങി നടക്കൂ' : C.fmtD(d)}`);
      if (J.kind === 'tea' && d < 6 && !me.veh) teaGame();
      else if (J.kind === 'fish' && waterHere()) { J = me.job = null; C.clearWaypoint(); meter(null); fishGame(); }
      else if (J.kind === 'farm' && d < 7 && !me.veh) { const pl = plotHere(); J = me.job = null; C.clearWaypoint(); meter(null); if (pl && growth(pl) >= 1) harvest(pl); else if (canPlantHere()) plantPanel(); }
    }
  }
  function onCrash() { if (J && 'crash' in J) J.crash++; }

  // ---------- the button that shows when you walk up to something ----------
  function prompt() {
    if (me.veh || me.room || me.bus || game) return null; const p = P();
    const pl = plotHere(); if (pl) { const k = growth(pl); return k >= 1 ? [`${CROPS[pl.crop].icon} കൊയ്യാം`, () => harvest(pl)] : !pl.w ? [`💧 വെള്ളമൊഴിക്കാം • ${minsLeft(pl)} മിനിറ്റ്`, () => water(pl)] : null; }
    if (S.fish.length) { const sh = sellShops().find(s => dist(doorOf(s), p) < 6); if (sh) return [`🐟 മീൻ വിൽക്കാം • ₹${fishValue()}`, sellFish]; }
    if (waterHere(6)) return ['🎣 ചൂണ്ടയിടാം', () => fishGame()];
    if (canPlantHere() && lvl() >= JOBS.farm.lvl) return ['🌱 ഇവിടെ കൃഷി ചെയ്യാം', plantPanel];
    const ts = teaShops().find(s => dist(doorOf(s), p) < 4); if (ts && (!J || J.kind === 'tea')) return ['☕ ചായ അടിക്കാം (ജോലി)', () => { J = me.job = { kind: 'tea', stage: 'go', shop: ts, at: doorOf(ts) }; teaGame(); }];
    return null;
  }

  // ---------- 🛺 the name painted on the back of your own auto ----------
  function applySticker() {
    const v = me.veh; if (!v || v.type !== 'auto' || !S.sticker) return; if (v.mesh.userData.sticker === S.sticker) return;
    v.mesh.userData.stickerM?.parent?.remove(v.mesh.userData.stickerM);
    const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, 512, 160);
    g.font = '800 92px "Anek Malayalam", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffc93c'; g.strokeStyle = '#e63946'; g.lineWidth = 6; g.strokeText(S.sticker, 256, 86); g.fillText(S.sticker, 256, 86);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.34), new THREE.MeshBasicMaterial({ map: tx })); m.position.set(0, 0.95, -1.38); m.rotation.y = Math.PI; v.mesh.add(m);
    v.mesh.userData.sticker = S.sticker; v.mesh.userData.stickerM = m;
  }

  // ================= 🎥 AI cameras on the main roads =================
  const CAMS = []; const LIMIT = 50;
  (function placeCams() {
    let seed = 0; for (const ch of C.townId()) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0; const R = () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296);
    const segs = []; for (const r of W.roads) if (r.main && !r.lane) for (const s of r.segs) if (s.L > 60) segs.push({ r, s });
    segs.sort(() => R() - 0.5);
    for (const { r, s } of segs) {
      if (CAMS.length >= 5) break; const t = s.L * (0.3 + R() * 0.4); const x0 = s.ax + s.dx * t, z0 = s.az + s.dz * t;
      if (CAMS.some(c => Math.hypot(c.x - x0, c.z - z0) < 350)) continue;
      const side = R() < 0.5 ? 1 : -1, nx = -s.dz * side, nz = s.dx * side, x = x0 + nx * (r.hw + 1.6), z = z0 + nz * (r.hw + 1.6);
      const g = new THREE.Group(); g.position.set(x, 0, z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 6, 8), new THREE.MeshStandardMaterial({ color: '#9aa3ad', metalness: 0.5, roughness: 0.4 })); pole.position.y = 3; g.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, r.hw * 0.9), pole.material); arm.position.set(-nx * r.hw * 0.45, 5.9, -nz * r.hw * 0.45); arm.rotation.y = Math.atan2(nx, nz); g.add(arm);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.7), new THREE.MeshStandardMaterial({ color: '#f2c230', roughness: 0.5 })); box.position.set(-nx * r.hw * 0.85, 5.6, -nz * r.hw * 0.85); box.rotation.y = Math.atan2(s.dx, s.dz); g.add(box);
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff2a2a' })); led.position.copy(box.position).add(new THREE.Vector3(0, -0.12, 0)); g.add(led);
      const sign = C.labelSprite('⚠️ AI ക്യാമറ • 50', 'rgba(255,255,255,.95)', '#c1121f'); sign.scale.set(5, 1.25, 1); sign.position.set(0, 4.1, 0); g.add(sign);
      scene.add(g); CAMS.push({ x: x0, z: z0, g, led, last: 0 });
    }
  })();
  function camCheck() {
    const v = me.veh; if (!v) return; const now = performance.now();
    for (const c of CAMS) {
      if (Math.hypot(c.x - v.x, c.z - v.z) > 14 || now - c.last < 15000) continue;
      const kmh = Math.abs(v.speed) * 3.6, noHel = v.type === 'bike' && !C.hasHelmet() && kmh > 8;
      if (kmh <= LIMIT + 2 && !noHel) continue; c.last = now;
      const why = kmh > LIMIT + 2 ? `അമിത വേഗം (${Math.round(kmh)} km/h)` : 'ഹെൽമറ്റ് ഇല്ല'; const amt = kmh > LIMIT + 2 ? 300 : 200;
      flash(); C.sfx.pop();
      if (S.fineWarn !== S.day) { S.fineWarn = S.day; save(); toast(`📸 AI ക്യാമറ: ${why}. ഇന്ന് ആദ്യമായതിനാൽ മുന്നറിയിപ്പ് മാത്രം ⚠️`); continue; }
      const paid = Math.min(amt, Wallet.get()); Wallet.spend(paid, 'fine'); S.fines += paid; save(); C.updateCoins();
      toast(`📸 AI ക്യാമറ ചലാൻ: ${why} • −${paid} കോയിൻ`); if (J && 'over' in J) J.over += 4;
    }
  }
  function flash() { const f = document.createElement('div'); f.className = 'camFlash'; document.body.appendChild(f); setTimeout(() => f.remove(), 450); }
  function camBlink(t) { for (const c of CAMS) c.led.visible = Math.sin(t * 4 + c.x) > 0; }

  // ================= 💼 the work panel =================
  let panelOpen = false;
  function panel() {
    rollDay(); panelOpen = true; const L = lvl(), x0 = xpFor(L), x1 = xpFor(L + 1), g = goalFor(L), done = S.goalDone === S.day;
    const streakOn = S.streak && S.lastGoal >= dayKey(Date.now() - 86400e3);
    const plots = myPlots(); const allPlots = Object.values(S.farm).reduce((a, l) => a + l.length, 0); const maxPlots = S.plots + Math.floor(L / 4);
    const jobRow = ([k, j]) => { const lock = L < j.lvl; const a = avg(k); const rent = j.rent && !S.own[j.veh] ? ` • വാടക ₹${j.rent}/ദിവസം` : j.rent ? ' • സ്വന്തം വണ്ടി ✅' : '';
      return `<button data-job="${k}" class="${lock ? 'lock' : ''}"><span><b>${j.icon} ${j.ml}</b>${a ? ` <small>${stars(a)}</small>` : ''}<small class="muted wsub">${lock ? `🔒 ലെവൽ ${j.lvl} ആകുമ്പോൾ` : j.sub + rent}</small></span><b>${lock ? '🔒' : J?.kind === k ? '⏹️' : '▶️'}</b></button>`; };
    C.openPanel(`<div class="wkTop"><div class="wkLv"><b>${L}</b><small>ലെവൽ</small></div><div class="grow"><div class="wkT">${titleOf(L)}</div><div class="wkBar"><i style="width:${((S.xp - x0) / (x1 - x0) * 100).toFixed(0)}%"></i></div><small class="muted">അടുത്ത ലെവലിന് ${x1 - S.xp} കോയിൻ കൂടി</small></div></div>
      <div class="wkGoal ${done ? 'ok' : ''}"><div><b>${done ? '✅ ഇന്നത്തെ ലക്ഷ്യം കഴിഞ്ഞു' : '🎯 ഇന്നത്തെ ലക്ഷ്യം'}</b> <span>${S.today} / ${g}</span></div><div class="wkBar"><i style="width:${Math.min(100, S.today / g * 100).toFixed(0)}%"></i></div><small class="muted">${done ? 'നാളെയും ലക്ഷ്യം കഴിച്ചാൽ ബോണസ് കൂടും' : `ലക്ഷ്യം കഴിച്ചാൽ ബോണസ് ${150 + 50 * Math.min(streakOn ? S.streak : 0, 6)} കോയിൻ`}${streakOn ? ` • 🔥 ${S.streak} ദിവസം തുടർച്ചയായി` : ''}</small></div>
      ${S.yday && S.yday.day === dayKey(Date.now() - 86400e3) ? `<p class="muted small">ഇന്നലെ: ${S.yday.earned} കോയിൻ ${S.yday.goal ? '✅' : ''}</p>` : ''}
      ${J ? `<div class="list"><button id="wStop" class="hi"><span>⏹️ ഇപ്പോഴത്തെ ജോലി നിർത്താം (${JOBS[J.kind]?.icon || ''} ${JOBS[J.kind]?.ml || ''})</span><b>✖️</b></button></div>` : ''}
      <h3>💼 ജോലി തിരഞ്ഞെടുക്കൂ</h3><div class="list wkJobs">${Object.entries(JOBS).map(jobRow).join('')}</div>
      ${plots.length || allPlots ? `<h3>🌾 എന്റെ കൃഷി <small class="muted">${allPlots}/${maxPlots} കണ്ടം</small></h3><div class="list">${plots.map((pl, i) => `<button data-plot="${i}"><span>${CROPS[pl.crop].icon} ${CROPS[pl.crop].ml} <small class="muted">${growth(pl) >= 1 ? 'കൊയ്യാൻ റെഡി ✅' : minsLeft(pl) + ' മിനിറ്റ് കൂടി'}</small></span><b>🧭</b></button>`).join('') || '<div class="lrow"><span class="muted">ഈ നാട്ടിൽ കൃഷി ഇല്ല. മറ്റു നാട്ടിൽ ഉണ്ട്</span></div>'}</div>` : ''}
      ${S.fish.length ? `<h3>🧺 മീൻ കൊട്ട</h3><div class="list"><div class="lrow"><span>${S.fish.slice(-5).map(f => esc(f.k)).join(', ')}${S.fish.length > 5 ? '…' : ''} <small class="muted">${S.fish.length} മീൻ</small></span><b>₹${fishValue()}</b></div><button id="wSell"><span>🐟 ഹോട്ടലിലോ മാർക്കറ്റിലോ വിൽക്കാം</span><b>🧭</b></button></div>` : ''}
      <h3>🛒 സ്വന്തമാക്കാം</h3><div class="list">${Object.entries(BUY).map(([k, b]) => { const owned = k === 'plot' ? false : k === 'sticker' ? !!S.sticker : k === 'helmet' ? C.hasHelmet() : !!S.own[k]; return `<button data-buy="${k}" ${owned && k !== 'sticker' ? 'disabled' : ''}><span>${b.icon} ${b.ml} <small class="muted">${k === 'sticker' && S.sticker ? 'ഇപ്പോൾ: ' + esc(S.sticker) : b.sub}</small></span><b style="color:var(--acc)">${owned && k !== 'sticker' ? '✅' : b.price}</b></button>`; }).join('')}</div>
      <h3>🏆 ഈ ആഴ്ചയിലെ മികച്ച പണിക്കാർ</h3><div id="wBoard" class="list"><div class="lrow"><span class="muted">നോക്കുന്നു…</span></div></div>
      ${S.fines ? `<p class="muted small">📸 AI ക്യാമറ ചലാൻ ഇതുവരെ: ${S.fines} കോയിൻ</p>` : ''}`);
    const B = $('panelBody');
    B.querySelectorAll('[data-job]').forEach(b => b.onclick = () => { const k = b.dataset.job; if (J?.kind === k) { stop(); C.closePanel(); return; } C.closePanel(); start(k); });
    $('wStop') && ($('wStop').onclick = () => { stop(); C.closePanel(); });
    B.querySelectorAll('[data-plot]').forEach(b => b.onclick = () => { const pl = plots[+b.dataset.plot]; C.closePanel(); J = me.job = { kind: 'farm', stage: 'go', at: pl }; C.setWaypoint(pl.x, pl.z, CROPS[pl.crop].icon + ' ' + CROPS[pl.crop].ml); });
    $('wSell') && ($('wSell').onclick = () => { const p = P(); const s = sellShops().sort((a, b) => dist(doorOf(a), p) - dist(doorOf(b), p))[0]; if (!s) { toast('ഇവിടെ വാങ്ങാൻ ആളില്ല'); return; } C.closePanel(); const d = doorOf(s); C.setWaypoint(d.x, d.z, '🐟 ' + placeName(s)); });
    B.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => buyThing(b.dataset.buy));
    board();
  }
  function refreshPanel() { if (panelOpen && !$('panel').classList.contains('hidden') && $('panelBody').querySelector('.wkTop')) panel(); }
  function buyThing(k) {
    const b = BUY[k];
    if (k === 'sticker') {
      C.openPanel(`<h2>✍️ ഓട്ടോയുടെ പിന്നിലെ പേര്</h2><p class="muted">${S.sticker ? 'പേര് മാറ്റാൻ ഫ്രീ' : b.price + ' കോയിൻ'}. സ്വന്തം ഓട്ടോയിലും വാടക ഓട്ടോയിലും കാണും.</p><div class="items">${STICKERS.map(s => `<button data-st="${esc(s)}" data-notr>${esc(s)}</button>`).join('')}</div>`);
      $('panelBody').querySelectorAll('[data-st]').forEach(x => x.onclick = () => { if (!S.sticker && !pay(b.price)) { toast('കോയിൻ തികയില്ല'); return; } S.sticker = x.dataset.st; save(); if (me.veh?.type === 'auto') { me.veh.mesh.userData.sticker = ''; applySticker(); } C.sfx.win(); toast(`✍️ ഓട്ടോയുടെ പിന്നിൽ "${S.sticker}"`); panel(); });
      return;
    }
    if (k === 'plot') { if (!pay(b.price)) { toast(`കോയിൻ തികയില്ല (${b.price})`); return; } S.plots++; save(); C.sfx.win(); toast('🟫 ഒരു കണ്ടം കൂടി കിട്ടി'); panel(); return; }
    if (k === 'helmet') { if (C.hasHelmet()) return; if (!pay(b.price)) { toast(`കോയിൻ തികയില്ല (${b.price})`); return; } C.giveHelmet(); C.sfx.win(); toast('⛑️ ഹെൽമെറ്റ് കിട്ടി. ബൈക്കിൽ കയറുമ്പോൾ തനിയെ വെക്കും'); panel(); return; }
    if (S.own[k]) return; if (!pay(b.price)) { toast(`കോയിൻ തികയില്ല (${b.price}). ജോലി ചെയ്ത് നേടൂ 💪`); return; }
    S.own[k] = 1; save(); C.sfx.win(); celebrate(b.icon); toast(`${b.icon} ${b.ml} സ്വന്തമായി!`); panel();
  }
  async function board() {
    const el = $('wBoard'); if (!el) return; let r = null; try { r = await C.fetchBoard(); } catch { }
    if (!$('wBoard')) return; const wk = weekKey();
    const L = (r?.all || r?.players || []).filter(p => p.wk === wk && p.we > 0).sort((a, b) => b.we - a.we);
    const mine = L.filter(p => p.home === C.homeId()).slice(0, 5), all = L.slice(0, 5);
    const row = (p, i) => `<div class="lrow"><span>${['🥇', '🥈', '🥉'][i] || i + 1 + '.'} <span data-notr>${esc(p.n)}</span> <small class="muted">${esc(C.homeName(p.home))}${p.lvl ? ' • ലെ. ' + p.lvl : ''}</small></span><b>${p.we}</b></div>`;
    $('wBoard').innerHTML = L.length ? `${mine.length ? `<div class="lrow"><span class="muted">${esc(C.homeName(C.homeId()))}</span></div>${mine.map(row).join('')}` : ''}<div class="lrow"><span class="muted">കേരളം മുഴുവൻ</span></div>${all.map(row).join('')}` : `<div class="lrow"><span class="muted">ഈ ആഴ്ച ഇതുവരെ ആരുമില്ല. ആദ്യം നിങ്ങളാകാം 💪 • നിങ്ങൾ: ${S.week}</span></div>`;
  }

  // ---------- slow tick ----------
  let blinkT = 0;
  function slow() { camCheck(); if (Date.now() - blinkT > 30000) { blinkT = Date.now(); drawPlots(); hud(); } if (me.veh?.type === 'auto') applySticker(); }

  drawPlots(); hud();
  return {
    start, stop, panel, update, slow, prompt, onCrash, camBlink, hud,
    text: () => J ? `${JOBS[J.kind]?.icon || ''} ${JOBS[J.kind]?.ml || ''}` : '', job: () => J, state: () => S, lvl, CAMS,
    scoreExtra: () => { rollDay(); return { wk: S.wk, we: S.week, lvl: lvl() }; },
    gameOpen: () => !!game, _tea: () => teaGame(), _fish: () => fishGame(), _game: () => game, _waterHere: waterHere, _harvest: harvest, _plots: myPlots, _drawPlots: drawPlots,
  };
}

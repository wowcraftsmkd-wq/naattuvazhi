// മണ്ണാർക്കാട് സെവൻസ് in the game: the 20 teams of the real tournament (names only, no logos),
// your favourite team (which is also your one vote on the vote page), a quick cup under floodlights
// (quarter-final, semi-final, final, penalties on a draw), and a points table built from every player's cup record.
import { tr, LANG } from './i18n.js';
import * as Net from './net.js';
import { arenaCard, arenaClose, playMatch } from './arena.js';

export const START = Date.parse('2027-01-09T19:00:00+05:30');
// en/ml: the team as it plays; sp: the sponsor line (shown small). Colours are the game's own, not the clubs'.
export const TEAMS = [
  { id: 'almadeena', en: 'Al Madeena Cherpulasseri', ml: 'അൽ മദീന ചെർപ്പുളശ്ശേരി', s: ['അൽ മദീന', 'Al Madeena'], sp: '', c: '#1d4ed8', c2: '#0b1f5c' },
  { id: 'skyblue', en: 'Sky Blue Edappal', ml: 'സ്കൈ ബ്ലൂ എടപ്പാൾ', s: ['സ്കൈ ബ്ലൂ', 'Sky Blue'], sp: '', c: '#38bdf8', c2: '#075985' },
  { id: 'royaltravels', en: 'Royal Travels Kozhikode', ml: 'റോയൽ ട്രാവൽസ് കോഴിക്കോട്', s: ['റോയൽ ട്രാവൽസ്', 'Royal Travels'], sp: '', c: '#7c3aed', c2: '#3b0764' },
  { id: 'commandos', en: 'Commandos Mannarkkad', ml: 'കമാൻഡോസ് മണ്ണാർക്കാട്', s: ['കമാൻഡോസ്', 'Commandos'], sp: 'FC Kannur', c: '#f97316', c2: '#7c2d12' },
  { id: 'kfckalikavu', en: 'KFC Kalikavu', ml: 'കെഎഫ്സി കാളികാവ്', s: ['കെഎഫ്സി കാളികാവ്', 'KFC Kalikavu'], sp: 'Highcity Transport UAE', c: '#0ea5e9', c2: '#0c4a6e' },
  { id: 'mediguard', en: 'Mediguard Aricode', ml: 'മെഡിഗാർഡ് അരീക്കോട്', s: ['മെഡിഗാർഡ്', 'Mediguard'], sp: 'Zamala Play Boys', c: '#14b8a6', c2: '#134e4a' },
  { id: 'soccershornur', en: 'Soccer Shornur', ml: 'സോക്കർ ഷൊർണൂർ', s: ['സോക്കർ ഷൊർണൂർ', 'Soccer Shornur'], sp: '', c: '#dc2626', c2: '#7f1d1d' },
  { id: 'fckondotty', en: 'FC Kondotty', ml: 'എഫ്സി കൊണ്ടോട്ടി', s: ['എഫ്സി കൊണ്ടോട്ടി', 'FC Kondotty'], sp: 'PTL Crusher Cherekkad', c: '#e11d48', c2: '#111827' },
  { id: 'sastha', en: 'Sastha Medicals Thrissur', ml: 'ശാസ്താ മെഡിക്കൽസ് തൃശൂർ', s: ['ശാസ്താ', 'Sastha'], sp: '', c: '#2563eb', c2: '#f8fafc' },
  { id: 'townteam', en: 'Town Team Areacode', ml: 'ടൗൺ ടീം അരീക്കോട്', s: ['ടൗൺ ടീം', 'Town Team'], sp: 'Bright Event & Caters Edappal', c: '#facc15', c2: '#713f12' },
  { id: 'fifamanjeri', en: 'FIFA Manjeri', ml: 'ഫിഫ മഞ്ചേരി', s: ['ഫിഫ മഞ്ചേരി', 'FIFA Manjeri'], sp: 'Bianko Qatar', c: '#16a34a', c2: '#052e16' },
  { id: 'kdsfc', en: 'KDS FC Kizhissery', ml: 'കെഡിഎസ് എഫ്സി കിഴിശ്ശേരി', s: ['കെഡിഎസ്', 'KDS FC'], sp: 'Aloha Hospital', c: '#1e3a8a', c2: '#facc15' },
  { id: 'doroyal', en: 'Doro Royal Suits FC Mannarkkad', ml: 'ഡോറോ റോയൽ സ്യൂട്ട്സ് എഫ്സി മണ്ണാർക്കാട്', s: ['ഡോറോ റോയൽ', 'Doro Royal'], sp: 'Hayaz Gold & Diamonds', c: '#b91c1c', c2: '#fbbf24' },
  { id: 'essagroup', en: 'Essa Group Cherpulasseri', ml: 'എസ്സ ഗ്രൂപ്പ് ചെർപ്പുളശ്ശേരി', s: ['എസ്സ ഗ്രൂപ്പ്', 'Essa Group'], sp: '', c: '#0891b2', c2: '#083344' },
  { id: 'valanchery', en: 'Valanchery', ml: 'വളാഞ്ചേരി', s: ['വളാഞ്ചേരി', 'Valanchery'], sp: 'Bin Moosa Group', c: '#059669', c2: '#f0fdf4' },
  { id: 'eurosports', en: 'Euro Sports Padanna', ml: 'യൂറോ സ്പോർട്സ് പടന്ന', s: ['യൂറോ സ്പോർട്സ്', 'Euro Sports'], sp: 'Muza Hotel Mumbai', c: '#4338ca', c2: '#e0e7ff' },
  { id: 'gymkhana', en: 'Gymkhana Thrissur', ml: 'ജിംഖാന തൃശൂർ', s: ['ജിംഖാന', 'Gymkhana'], sp: 'Defence Memattupara', c: '#ea580c', c2: '#1c1917' },
  { id: 'luckysoccer', en: 'Lucky Soccer Kottappuram', ml: 'ലക്കി സോക്കർ കോട്ടപ്പുറം', s: ['ലക്കി സോക്കർ', 'Lucky Soccer'], sp: '', c: '#65a30d', c2: '#1a2e05' },
  { id: 'fctrikkaripur', en: 'FC Trikkaripur', ml: 'എഫ്സി തൃക്കരിപ്പൂർ', s: ['എഫ്സി തൃക്കരിപ്പൂർ', 'FC Trikkaripur'], sp: 'Unity Kaithakkad', c: '#9333ea', c2: '#faf5ff' },
  { id: 'fitwell', en: 'Fitwell Kozhikode', ml: 'ഫിറ്റ്‌വെൽ കോഴിക്കോട്', s: ['ഫിറ്റ്‌വെൽ', 'Fitwell'], sp: 'Kiwi Premium Ice Cream', c: '#ec4899', c2: '#500724' },
];
export const team = id => TEAMS.find(t => t.id === id);
export const tName = t => (LANG === 'en' ? t.en : t.ml);
export const tShort = t => (LANG === 'en' ? t.s[1] : t.s[0]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export const myTeam = () => localStorage.getItem('nv_7team') || '';
export function setMyTeam(acc, id, n) { localStorage.setItem('nv_7team', id); return Net.saveVote(acc, { team: id, n: String(n || '').slice(0, 24) }); }
const loadStats = () => { try { return { w: 0, d: 0, l: 0, gf: 0, cups: 0, ...JSON.parse(localStorage.getItem('nv_7st') || '{}') }; } catch { return { w: 0, d: 0, l: 0, gf: 0, cups: 0 }; } };
const saveStats = s => localStorage.setItem('nv_7st', JSON.stringify(s));
export function countdown(now = Date.now()) {
  const ms = START - now; if (ms <= 0) return tr('ടൂർണമെന്റ് തുടങ്ങി! ഇപ്പോൾ കളിക്കാം');
  const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5); return d > 0 ? `${tr('കിക്കോഫിന്')} ${d} ${tr('ദിവസം')} ${h} ${tr('മണിക്കൂർ')}` : `${tr('കിക്കോഫിന്')} ${h} ${tr('മണിക്കൂർ')}`;
}
// the points table: 3 for a win, 1 for a draw, 5 more for each cup, from everyone who plays for a team
export function table(stats) {
  const T = {}; for (const t of TEAMS) T[t.id] = { t, pts: 0, w: 0, d: 0, l: 0, cups: 0, fans: 0 };
  for (const s of stats) { const r = T[s.team]; if (!r) continue; r.w += s.w; r.d += s.d; r.l += s.l; r.cups += s.cups; r.fans++; r.pts += s.w * 3 + s.d + s.cups * 5; }
  return Object.values(T).sort((a, b) => b.pts - a.pts || b.cups - a.cups || b.fans - a.fans);
}

/** C: { acc, profile, toast, openPanel, closePanel, onCoins(n), gameUrl, voteUrl, town, playFriendly() } */
export function openSevens(C) {
  let votes = null, stats = null;
  const mt = () => team(myTeam());
  async function load() { try { [votes, stats] = await Promise.all([Net.fetchVotes(), Net.fetchSevensStats()]); C.onVote?.(votes); } catch { } if (open && C.view !== 'vote') render(); }
  let open = true;
  function render() {
    const m = mt(), S = loadStats(); const tb = stats ? table(stats) : null; const myRank = tb && m ? tb.findIndex(r => r.t.id === m.id) + 1 : 0;
    C.openPanel(`<div class="svHead"><div class="svTro">🏆</div><div><h2>${tr('മണ്ണാർക്കാട് സെവൻസ്')}</h2><div class="muted small">${esc(countdown())} • ${tr('ജനുവരി 9')}</div></div></div>
      ${m ? `<div class="svMy" style="--c:${m.c};--c2:${m.c2}"><span class="svJ">👕</span><div class="grow"><b data-notr>${esc(tName(m))}</b><small class="muted">${m.sp ? esc(m.sp) + ' • ' : ''}${tr('നിങ്ങളുടെ ടീം')}${myRank ? ' • ' + tr('പട്ടികയിൽ') + ' #' + myRank : ''}</small></div><button id="svChange" class="ghost">${tr('മാറ്റാം')}</button></div>`
        : `<div class="list"><button id="svChange" class="hi"><span>👕 ${tr('നിങ്ങളുടെ ടീം തിരഞ്ഞെടുക്കൂ (ഇതാണ് നിങ്ങളുടെ വോട്ട്)')}</span><b>➜</b></button></div>`}
      <div class="list">
        <button id="svCup" class="hi" ${m ? '' : 'disabled'}><span>⚡ ${tr('ഫ്ലഡ്‌ലൈറ്റ് കപ്പ് കളിക്കാം: ക്വാർട്ടർ, സെമി, ഫൈനൽ')}</span><b>🏆</b></button>
        <button id="svFr"><span>🤝 ${tr('കൂട്ടുകാരുമായി സെവൻസ് മാച്ച് (ഓൺലൈൻ)')}</span><b>⚽</b></button>
        <button id="svVote"><span>🗳️ ${tr('ടീം വോട്ട്: ആരാണ് മുന്നിൽ?')}</span><b>${votes ? votes.voters : '…'}</b></button>
        <a id="svWa" class="lrow" target="_blank" rel="noopener"><span>📤 ${tr('കൂട്ടുകാരെ വോട്ട് ചെയ്യാൻ വിളിക്കാം (WhatsApp)')}</span><b>💬</b></a>
      </div>
      <p class="muted small">${tr('എന്റെ റെക്കോർഡ്')}: ${S.w} ${tr('ജയം')} • ${S.d} ${tr('സമനില')} • ${S.l} ${tr('തോൽവി')} • 🏆 ${S.cups}</p>
      <h3>📊 ${tr('ടീം പോയിന്റ് പട്ടിക')} <small class="muted">${tr('ജയം 3 • സമനില 1 • കപ്പ് +5')}</small></h3>
      <div class="svTable">${tb ? tb.map((r, i) => `<div class="${m && r.t.id === m.id ? 'me' : ''}"><i>${i + 1}</i><s style="background:${r.t.c}"></s><span data-notr>${esc(tShort(r.t))}</span><b>${r.pts}</b><small>${votes ? '🗳️ ' + (votes.count[r.t.id] || 0) : ''}</small></div>`).join('') : `<div class="muted small">${tr('നോക്കുന്നു…')}</div>`}</div>
      <p class="muted small">${tr('ടീമുകളുടെ പേര് മാത്രമാണ് യഥാർത്ഥ ടൂർണമെന്റിൽ നിന്ന്. നിറങ്ങളും കളിയും ഗെയിമിന്റേത്.')}</p>`);
    const $ = id => document.getElementById(id);
    $('svChange').onclick = picker; if ($('svCup')) $('svCup').onclick = () => { if (mt()) startCup(); };
    $('svFr').onclick = () => { open = false; C.playFriendly(); };
    $('svVote').onclick = voteBoard; $('svWa').href = 'https://wa.me/?text=' + encodeURIComponent(tr('🏆 മണ്ണാർക്കാട് സെവൻസ്: 20 ടീമുകൾ. നിന്റെ ഇഷ്ട ടീമിന് വോട്ട് ചെയ്യ്! ഈ ലിങ്ക് തുറന്നാൽ നേരെ വോട്ട് ബോർഡിൽ എത്താം:') + ' ' + C.voteUrl);
  }
  function picker() {
    const cur = myTeam();
    C.openPanel(`<h2>👕 ${tr('ഏത് ടീമിനൊപ്പം?')}</h2><p class="muted small">${tr('ഒരാൾക്ക് ഒരു ടീം. ഇത് ടീം വോട്ടിൽ നിങ്ങളുടെ വോട്ടുമാകും. പിന്നീട് മാറ്റാം.')}</p>
      <div class="svPick">${TEAMS.map(t => `<button data-t="${t.id}" class="${t.id === cur ? 'on' : ''}" style="--c:${t.c};--c2:${t.c2}"><s></s><span data-notr>${esc(tName(t))}</span>${t.sp ? `<small data-notr>${esc(t.sp)}</small>` : ''}${votes ? `<em>🗳️ ${votes.count[t.id] || 0}</em>` : ''}</button>`).join('')}</div>`);
    document.querySelectorAll('.svPick [data-t]').forEach(b => b.onclick = () => { const t = team(b.dataset.t); if (t.id === cur) { render(); return; } C.toast(`🗳️ ${tName(t)} • ${tr('നിങ്ങളുടെ വോട്ട് ഈ ടീമിന്')}`); setMyTeam(C.acc, t.id, C.profile.n); if (votes) { if (cur) votes.count[cur] = Math.max(0, (votes.count[cur] || 1) - 1); votes.count[t.id] = (votes.count[t.id] || 0) + 1; } C.onVote?.(votes); render(); });
  }
  // the vote board: all 20 teams by votes, with your vote marked
  function voteBoard() {
    const cur = myTeam(); const cnt = votes?.count || {}; const tot = Math.max(1, Object.values(cnt).reduce((a, b) => a + b, 0)); const L = TEAMS.slice().sort((a, b) => (cnt[b.id] || 0) - (cnt[a.id] || 0));
    C.openPanel(`<h2>🗳️ ${tr('ഇഷ്ട ടീം വോട്ട്')}</h2><p class="muted small">${tr('ഒരാൾക്ക് ഒരു വോട്ട്. ടീമിൽ തൊട്ടാൽ വോട്ടാകും, പിന്നീട് മാറ്റാം.')} • ${votes ? votes.voters + ' ' + tr('പേർ വോട്ട് ചെയ്തു') : tr('നോക്കുന്നു…')}</p>
      <div class="svVotes">${L.map((t, i) => { const n = cnt[t.id] || 0; return `<button data-t="${t.id}" class="${t.id === cur ? 'on' : ''}" style="--c:${t.c};--p:${(n / tot * 100).toFixed(1)}%"><i>${i + 1}</i><span><b data-notr>${esc(tName(t))}</b>${t.sp ? `<small data-notr>${esc(t.sp)}</small>` : ''}</span><em>${n}${t.id === cur ? ' ✓' : ''}</em></button>`; }).join('')}</div>
      <div class="list"><button id="svBack" class="ghost"><span>← ${tr('സെവൻസ്')}</span></button></div>`);
    document.querySelectorAll('.svVotes [data-t]').forEach(b => b.onclick = () => { const t = team(b.dataset.t); if (t.id !== myTeam()) { const was = myTeam(); setMyTeam(C.acc, t.id, C.profile.n); if (votes) { if (was) votes.count[was] = Math.max(0, (votes.count[was] || 1) - 1); else votes.voters++; votes.count[t.id] = (votes.count[t.id] || 0) + 1; } C.toast(`🗳️ ${tName(t)} • ${tr('നിങ്ങളുടെ വോട്ട് ഈ ടീമിന്')}`); C.onVote?.(votes); } voteBoard(); });
    document.getElementById('svBack').onclick = render;
  }
  // ---------- the cup ----------
  const RN = ['ക്വാർട്ടർ ഫൈനൽ', 'സെമി ഫൈനൽ', 'ഫൈനൽ'];
  function startCup() {
    open = false; C.closePanel(); const me = mt(); const opp = shuffle(TEAMS.filter(t => t.id !== me.id)).slice(0, 3); let r = 0, coinsWon = 0;
    const today = new Date().toISOString().slice(0, 10); const day = JSON.parse(localStorage.getItem('nv_7day') || '{}'); if (day.d !== today) { day.d = today; day.n = 0; } day.n++; localStorage.setItem('nv_7day', JSON.stringify(day)); const mult = day.n <= 4 ? 1 : 0.3;
    const TM = t => ({ ml: tShort(t), c: t.c, c2: t.c2 });
    const bracket = () => `<div class="svBr">${RN.map((n, i) => `<div class="${i < r ? 'done' : i === r ? 'now' : ''}"><small>${tr(n)}</small><b data-notr>${esc(tShort(me))}</b> v <b data-notr>${esc(tShort(opp[i]))}</b></div>`).join('')}</div>`;
    const pre = () => { const L = arenaCard(`<div class="arCard svCard"><div class="svBig">🏆</div><h2>${tr(RN[r])}</h2><div class="svVs"><span style="--c:${me.c}">${esc(tName(me))}</span><i>vs</i><span style="--c:${opp[r].c}">${esc(tName(opp[r]))}</span></div>${bracket()}<p class="muted small">${tr('2:30 മിനിറ്റ് കളി. സമനിലയായാൽ പെനാൽറ്റി ഷൂട്ടൗട്ട്.')}</p><button class="primary" id="svGo">⚽ ${tr('കളി തുടങ്ങാം')}</button><button id="svQuit" class="ghost">${tr('പുറത്തേക്ക്')}</button></div>`);
      L.querySelector('#svGo').onclick = play; L.querySelector('#svQuit').onclick = () => { arenaClose(); C.onClose?.(); }; };
    const play = () => playMatch({ game: 'football', mode: 7, town: C.town.id, townMl: C.town.ml, sec: 1, me: { pid: C.acc.pid || 'me', n: C.profile.n }, ps: [{ pid: C.acc.pid || 'me', n: C.profile.n, t: 0 }], solo: true, mid: 'cup-' + Date.now().toString(36),
      sevens: true, teams: [TM(me), TM(opp[r])], dur: 150, knockout: true, botK: 0.94 + r * 0.06, title: tr(RN[r]), adBoards: C.adBoards || [], onClose: () => C.onClose?.(), onResult: res => result(res) });
    function result(res) {
      const S = loadStats(); const won = res.res === 'win'; const drew = res.a === res.b; if (won && !res.pen) S.w++; else if (drew) S.d++; else S.l++; S.gf += res.a;
      let coins = won ? [80, 120, 300][r] : 30; if (won && r === 2) { S.cups++; coins += 200; } coins = Math.round(coins * mult); coinsWon += coins; saveStats(S); C.onCoins?.(coins);
      Net.saveSevensStats(C.acc, { team: me.id, n: C.profile.n, town: C.town.id, ...S }).catch?.(() => { });
      const sc = `<div class="arScore"><span style="color:${me.c}">${esc(tShort(me))} ${res.a}</span> – <span style="color:${opp[r].c}">${res.b} ${esc(tShort(opp[r]))}</span></div>${res.pen ? `<div class="muted small">${tr('പെനാൽറ്റി')} ${res.pen.pa}–${res.pen.pb}</div>` : ''}`;
      if (won && r < 2) { r++; const L = arenaCard(`<div class="arCard svCard"><h2>✅ ${tr('ജയിച്ചു! അടുത്ത റൗണ്ടിലേക്ക്')}</h2>${sc}<p>+${coins} ${tr('കോയിൻ')}</p>${bracket()}<button class="primary" id="svNext">➜ ${tr(RN[r])}</button><button id="svQuit" class="ghost">${tr('പുറത്തേക്ക്')}</button></div>`); L.querySelector('#svNext').onclick = pre; L.querySelector('#svQuit').onclick = () => { arenaClose(); C.onClose?.(); }; return; }
      if (won) { const L = arenaCard(`<div class="arCard svCard svChamp"><div class="svBig">🏆</div><h2>${tr('ചാമ്പ്യന്മാർ!')}</h2><div class="svVs"><span style="--c:${me.c}">${esc(tName(me))}</span></div>${sc}<p>${tr('മണ്ണാർക്കാട് സെവൻസ് ഫ്ലഡ്‌ലൈറ്റ് കപ്പ്')} • +${coinsWon} ${tr('കോയിൻ')}</p><p class="muted small">${tr('നിങ്ങളുടെ ടീമിന് പട്ടികയിൽ +5 പോയിന്റ്')}</p><button class="primary" id="svAgain">🔁 ${tr('വീണ്ടും കപ്പ്')}</button><button id="svQuit" class="ghost">${tr('ടൗണിലേക്ക്')}</button></div>`); L.querySelector('#svAgain').onclick = startCup; L.querySelector('#svQuit').onclick = () => { arenaClose(); C.onClose?.(); }; C.onCup?.(); return; }
      const L = arenaCard(`<div class="arCard svCard"><h2>${tr('പുറത്തായി')} 💪</h2>${sc}<p>${tr(RN[r])} • +${coins} ${tr('കോയിൻ')}</p><button class="primary" id="svAgain">🔁 ${tr('വീണ്ടും കപ്പ്')}</button><button id="svQuit" class="ghost">${tr('ടൗണിലേക്ക്')}</button></div>`); L.querySelector('#svAgain').onclick = startCup; L.querySelector('#svQuit').onclick = () => { arenaClose(); C.onClose?.(); };
    }
    pre();
  }
  if (C.view === 'vote') { voteBoard(); load().then(() => open && voteBoard()); } else { render(); load(); }
  openSevens.debug = { startCup, picker, render, table, voteBoard };
}

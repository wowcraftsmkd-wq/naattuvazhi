// നാട്ടുവഴി in Malayalam or English. The game is written in Malayalam; when English is picked, every piece of text
// on screen is swapped for its English from i18n_en.js as it appears, and swapped back if Malayalam is picked again.
import { EN } from './i18n_en.js';

const ML = /[\u0D00-\u0D7F]/;
const KEY = 'nv_lang';
function pickDefault() {
  try { const s = localStorage.getItem(KEY); if (s === 'en' || s === 'ml' || s === 'mg') return s; if (localStorage.getItem('nv_profile')) return 'ml'; } catch { }
  const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(l => (l || '').toLowerCase());
  return langs.some(l => l.startsWith('ml')) ? 'ml' : 'mg'; // new players start in Manglish, the way friends text; English and Malayalam are one tap away
}
export let LANG = pickDefault();
const norm = s => s.replace(/\s+/g, ' ').trim();
const exact = new Map(); const pats = [];
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function addPair(k, v) {
  k = norm(k); if (!k || !v || !ML.test(k)) return;
  if (/\{\d\}/.test(k)) {
    let re = '^'; const order = [];
    for (const p of k.split(/(\{\d\})/)) { const m = p.match(/^\{(\d)\}$/); if (m) { re += '([\\s\\S]*?)'; order.push(+m[1]); } else re += escRe(p); }
    pats.push({ re: new RegExp(re + '$'), order, v, len: k.replace(/\{\d\}/g, '').length });
  } else if (!exact.has(k)) exact.set(k, v);
}
for (const [k, v] of Object.entries(EN)) addPair(k, v);
pats.sort((a, b) => b.len - a.len);
const titleCase = s => /[a-z]/.test(s) ? s : s.toLowerCase().replace(/(^|[\s(/&–-])([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/\b(Ksrtc|Sbi|Kfc|Atm|Iti|Pwd|Ktdc|Tvs|Mes|Ktm|Kseb|Hss|Gvhss)\b/g, w => w.toUpperCase());
// names that come with their own English (towns, districts, shops, places): learned while the game loads
const NAMES = new Map();
export function learn(ml, en) { if (!ml || !en || /•/.test(ml)) return; const k = norm(ml); if (!/\s/.test(k)) NAMES.set(k, titleCase(String(en).trim())); if (!exact.has(k)) exact.set(k, titleCase(String(en).trim())); cache.clear(); }
const cache = new Map();
function core(s) {
  let r = exact.get(s); if (r != null) return r;
  // a sentence with a name or number in it: only when every Malayalam part filled in is known too
  const fill = (p, m, loose) => { let ok = true; const out = p.v.replace(/\{(\d)\}/g, (_, n) => { const g = m[1 + p.order.indexOf(+n)] ?? ''; if (!ML.test(g)) return g; const t = core(norm(g)); if (t == null) { ok = ok && loose; return g; } return t; }); return ok ? out : null; };
  for (const p of pats) { const m = s.match(p.re); if (m) { const r = fill(p, m, false); if (r != null) return r; } }
  // emoji or a symbol in front: translate the rest
  const em = s.match(/^([^\u0D00-\u0D7F\w]+)([\s\S]+)$/u); if (em && ML.test(em[2])) { const t = core(em[2].trim()); if (t != null) return em[1] + t; }
  // a few parts joined by • or : or ,
  for (const sep of [' • ', ' · ', ': ', ', ', ' - ', ' – ', ' / ']) if (s.includes(sep)) { const parts = s.split(sep); const out = parts.map(p => ML.test(p) ? core(norm(p)) : p); if (out.every(x => x != null)) return out.join(sep); }
  // last: a sentence with a player's own name in it (the name stays as they wrote it)
  for (const p of pats) { const m = s.match(p.re); if (m) return fill(p, m, true); }
  return null;
}

// ---------- Manglish: Malayalam written in English letters, the way friends text ----------
// a rule-based reading of the script (consonant clusters, chillu letters, the final ് read as "u"), with the
// English words people write in Malayalam letters (ബസ്, കോയിൻ, ഷെയർ…) given back in their own spelling
const MG_WORD = { 'ബസ്': 'bus', 'ബസ്സ്': 'bus', 'കോയിൻ': 'coin', 'ഷെയർ': 'share', 'ലിങ്ക്': 'link', 'ഓട്ടോ': 'auto', 'ഗെയിം': 'game', 'ഫ്രീ': 'free', 'ഷോപ്പ്': 'shop', 'ടൗൺ': 'town', 'ടൗണിൽ': 'townil', 'മാപ്പ്': 'map', 'മാപ്പിൽ': 'mapil', 'ഡ്രൈവ്': 'drive', 'പ്ലോട്ട്': 'plot', 'ലൈക്ക്': 'like', 'സ്കോർബോർഡ്': 'scoreboard', 'ബോർഡ്': 'board', 'ബട്ടൺ': 'button', 'ഫോൺ': 'phone', 'വോട്ട്': 'vote', 'ക്യാരംസ്': 'carroms', 'ഫുട്ബോൾ': 'football', 'ടീം': 'team', 'ബൈക്ക്': 'bike', 'കാർ': 'car', 'ജീപ്പ്': 'jeep', 'ഹെൽമെറ്റ്': 'helmet', 'ലെവൽ': 'level', 'റേസ്': 'race', 'ഓഫർ': 'offer', 'ഇൻസ്റ്റ': 'Insta', 'ഇൻസ്റ്റയിൽ': 'Instayil', 'വാട്‌സ്ആപ്പിൽ': 'WhatsAppil', 'വാട്സ്ആപ്പ്': 'WhatsApp', 'കാർഡ്': 'card', 'സ്റ്റാൻഡ്': 'stand', 'ഹോട്ടൽ': 'hotel', 'ചാറ്റ്': 'chat', 'മെനു': 'menu', 'സെറ്റിംഗ്സ്': 'settings', 'ഗ്രാഫിക്സ്': 'graphics', 'ലോഡ്': 'load', 'ലൈവ്': 'live', 'റാങ്ക്': 'rank', 'സേവ്': 'save', 'ഫോട്ടോ': 'photo', 'വീഡിയോ': 'video', 'ജിം': 'gym', 'ബേക്കറി': 'bakery', 'സ്കൂൾ': 'school', 'കോളേജ്': 'college', 'ബാങ്ക്': 'bank', 'സ്റ്റേഷൻ': 'station', 'പോലീസ്': 'police', 'ഹോസ്പിറ്റൽ': 'hospital', 'ടിക്കറ്റ്': 'ticket', 'റോഡ്': 'road', 'ഗ്രൗണ്ട്': 'ground', 'മിഷൻ': 'mission', 'ലോബി': 'lobby', 'പെയിന്റ്ബോൾ': 'paintball', 'സെവൻസ്': 'sevens', 'കപ്പ്': 'cup', 'മാച്ച്': 'match', 'ഗോൾ': 'goal', 'ഷോ': 'show', 'ഡാൻസ്': 'dance', 'പാർട്ടി': 'party', 'ഓൺലൈൻ': 'online', 'ഓഫ്‌ലൈൻ': 'offline', 'ലോഗിൻ': 'login', 'പ്രൊഫൈൽ': 'profile', 'ഇൻവൈറ്റ്': 'invite', 'നെറ്റ്': 'net', 'സ്പീഡ്': 'speed', 'ബ്രേക്ക്': 'brake', 'ആക്സിലറേറ്റർ': 'accelerator', 'ഗിയർ': 'gear', 'റിവേഴ്സ്': 'reverse', 'സ്റ്റിയറിംഗ്': 'steering', 'ഹോൺ': 'horn', 'പെട്രോൾ': 'petrol', 'ജോബ്': 'job', 'ATM': 'ATM', 'കൗണ്ടർ': 'counter', 'പോയിന്റ്': 'point', 'ബോണസ്': 'bonus', 'ലക്കി': 'lucky', 'സൂപ്പർ': 'super', 'അടിപൊളി': 'adipoli', 'റെഡി': 'ready', 'ഓക്കെ': 'okay', 'ശരി': 'shari', 'ഡിഎം': 'DM', 'ടെസ്റ്റ്': 'test', 'ലിസ്റ്റ്': 'list', 'ക്ലബ്': 'club', 'വില്ല': 'villa', 'ടെറസ്': 'terrace', 'ഗൾഫ്': 'Gulf', 'ജില്ല': 'jilla', 'ജില്ലയിൽ': 'jillayil', 'കമ്പ്യൂട്ടർ': 'computer', 'കമ്പ്യൂട്ടറിൽ': 'computeril', 'ഡ്രസ്സ്': 'dress', 'സ്റ്റാർ': 'star', 'മീറ്റർ': 'meter', 'ക്രിയേറ്റർ': 'Creator', 'കേരള': 'Kerala', 'കേരളം': 'Keralam', 'ഇൻസ്റ്റാൾ': 'install', 'ഡൗൺലോഡ്': 'download', 'ക്യാമറ': 'camera', 'മൊബൈൽ': 'mobile', 'ഷോറൂം': 'showroom', 'ഐസ്ക്രീം': 'ice cream', 'ജ്യൂസ്': 'juice', 'സിനിമ': 'cinema', 'തിയേറ്റർ': 'theatre', 'പാർക്ക്': 'park', 'ബീച്ച്': 'beach', 'സോഡ': 'soda', 'ഫിഷ്': 'fish', 'ചിക്കൻ': 'chicken', 'ബിരിയാണി': 'biriyani', 'പൊറോട്ട': 'porotta', 'ടീ': 'tea', 'കോഫി': 'coffee', 'മാസ്': 'mass', 'സ്റ്റൈൽ': 'style', 'കളർ': 'colour', 'നമ്പർ': 'number', 'ഗ്യാസ്': 'gas', 'ലോറി': 'lorry', 'ട്രെയിൻ': 'train', 'മെട്രോ': 'metro', 'ഹെലികോപ്റ്റർ': 'helicopter', 'വാൻ': 'van', 'സ്കൂട്ടർ': 'scooter', 'റൈഡ്': 'ride', 'ടെസ്റ്റ്': 'test', 'പ്ലീസ്': 'please', 'താങ്ക്സ്': 'thanks', 'ഹായ്': 'hi', 'ബൈ': 'bye' };
const MG_STEM = (() => { const C = { 'ൺ': 'ണ', 'ൻ': 'ന', 'ർ': 'ര', 'ൽ': 'ല', 'ൾ': 'ള', 'ം': 'മ' }; const m = new Map(); for (const [k, v] of Object.entries(MG_WORD)) { if (k.length < 2) continue; const last = k[k.length - 1]; if (C[last]) m.set(k.slice(0, -1) + C[last], v); else if (last === '്') m.set(k.slice(0, -1), v); else m.set(k, v); } return [...m.entries()].sort((a, b) => b[0].length - a[0].length); })();
const MG_C = { 'ക': 'k', 'ഖ': 'kh', 'ഗ': 'g', 'ഘ': 'gh', 'ങ': 'ng', 'ച': 'ch', 'ഛ': 'chh', 'ജ': 'j', 'ഝ': 'jh', 'ഞ': 'nj', 'ട': 't', 'ഠ': 'th', 'ഡ': 'd', 'ഢ': 'dh', 'ണ': 'n', 'ത': 'th', 'ഥ': 'th', 'ദ': 'd', 'ധ': 'dh', 'ന': 'n', 'പ': 'p', 'ഫ': 'f', 'ബ': 'b', 'ഭ': 'bh', 'മ': 'm', 'യ': 'y', 'ര': 'r', 'ല': 'l', 'വ': 'v', 'ശ': 'sh', 'ഷ': 'sh', 'സ': 's', 'ഹ': 'h', 'ള': 'l', 'ഴ': 'zh', 'റ': 'r', 'ഺ': 't' };
const MG_V = { 'അ': 'a', 'ആ': 'aa', 'ഇ': 'i', 'ഈ': 'ee', 'ഉ': 'u', 'ഊ': 'oo', 'ഋ': 'ru', 'എ': 'e', 'ഏ': 'e', 'ഐ': 'ai', 'ഒ': 'o', 'ഓ': 'o', 'ഔ': 'au' };
const MG_S = { 'ാ': 'aa', 'ി': 'i', 'ീ': 'ee', 'ു': 'u', 'ൂ': 'oo', 'ൃ': 'ru', 'െ': 'e', 'േ': 'e', 'ൈ': 'ai', 'ൊ': 'o', 'ോ': 'o', 'ൌ': 'au', 'ൗ': 'au' };
const MG_CH = { 'ൺ': 'n', 'ൻ': 'n', 'ർ': 'r', 'ൽ': 'l', 'ൾ': 'l', 'ൿ': 'k' };
// doubled and joined consonants, written the way Malayalis spell them in English letters
const MG_J = [['ന്റ', 'nt'], ['ൻ്റ', 'nt'], ['റ്റ', 'tt'], ['ത്ത', 'th'], ['ച്ച', 'ch'], ['ച്ഛ', 'ch'], ['ക്ഷ', 'ksh'], ['ങ്ങ', 'ng'], ['ഞ്ഞ', 'nj'], ['ഞ്ച', 'nch'], ['ങ്ക', 'nk'], ['ന്ത', 'nth'], ['ണ്ട', 'nd'], ['ന്ദ', 'nd'], ['മ്പ', 'mb'], ['ണ്ണ', 'nn'], ['ന്ന', 'nn'], ['ശ്ശ', 'ss'], ['ട്ട', 'tt'], ['ക്ക', 'kk'], ['പ്പ', 'pp'], ['മ്മ', 'mm'], ['ല്ല', 'll'], ['ള്ള', 'll'], ['യ്യ', 'yy'], ['വ്വ', 'vv'], ['ജ്ജ', 'jj'], ['ബ്ബ', 'bb'], ['ദ്ദ', 'dd'], ['ഗ്ഗ', 'gg'], ['സ്സ', 'ss']];
function mgWord(w) {
  if (MG_WORD[w]) return MG_WORD[w]; const nmEn = NAMES.get(w); if (nmEn) return nmEn;
  for (const [k, v] of MG_STEM) if (w.length > k.length && w.startsWith(k) && w.length - k.length <= 9 && /^[\u0D3E-\u0D4C\u0D57]/.test(w.slice(k.length))) { const t = mgRead(w.slice(k.length), true); return (/^[aeiou]/.test(t) ? v.replace(/e$/, '') : v) + t; }
  for (const k of Object.keys(MG_WORD)) if (k.length > 2 && w.startsWith(k) && w.length - k.length <= 6 && /^(ും|ൽ|ന്|ക്ക്)$/.test(w.slice(k.length))) return MG_WORD[k] + mgRead(w.slice(k.length), true);
  return mgRead(w, false);
}
function mgRead(w, tail) {
  let o = '', i = 0; const n = w.length; let pend = false; // pend: a consonant waiting for its vowel
  const close = () => { if (pend) { o += 'a'; pend = false; } };
  while (i < n) {
    const ch = w[i]; let j = null;
    for (const [k, v] of MG_J) if (w.startsWith(k, i)) { j = [k, v]; break; }
    if (j) { close(); o += j[1]; pend = true; i += j[0].length; continue; }
    if (MG_C[ch]) { close(); o += ch === 'ട' && /[aeiou]$/.test(o) ? 'd' : MG_C[ch]; pend = true; i++; continue; }
    if (MG_S[ch]) { o += MG_S[ch]; pend = false; i++; continue; }
    if (ch === '്') { pend = false; if (i === n - 1 || !/[\u0D00-\u0D7F]/.test(w[i + 1] || '')) o += 'u'; i++; continue; }
    if (MG_V[ch]) { close(); o += MG_V[ch]; i++; continue; }
    if (MG_CH[ch]) { close(); o += MG_CH[ch]; i++; continue; }
    if (ch === 'ം') { close(); o += 'm'; i++; continue; }
    if (ch === 'ഃ') { close(); o += 'h'; i++; continue; }
    if (ch === '\u200c' || ch === '\u200d') { i++; continue; }
    close(); o += ch; i++;
  }
  close(); if (tail) return o;
  return o;
}
export function manglish(s) {
  if (!ML.test(s)) return s;
  let out = s.replace(/[\u0D00-\u0D7F\u200c\u200d]+/g, w => mgWord(w));
  out = out.replace(/(^[^A-Za-z]*|[.!?•]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase());
  return out;
}
// translate one piece of text (keeps the spaces around it); anything not known stays as it is
export function tr(s) {
  if (LANG === 'ml' || s == null) return s; s = String(s); if (!ML.test(s)) return s;
  if (LANG === 'mg') { const c0 = norm(s); let r0 = cache.get(c0); if (r0 === undefined) { r0 = manglish(c0); if (cache.size > 4000) cache.clear(); cache.set(c0, r0); } return s.match(/^\s*/)[0] + r0 + s.match(/\s*$/)[0]; }
  const c = norm(s); let r = cache.get(c);
  if (r === undefined) { r = core(c); if (cache.size > 4000) cache.clear(); cache.set(c, r); }
  if (r == null) return s;
  return s.match(/^\s*/)[0] + r + s.match(/\s*$/)[0];
}
// the name to show for a town, district or anything with .ml and .en
export const nm = o => !o ? '' : LANG === 'en' ? titleCase(o.en || o.name || '') || o.ml : o.ml;

// ---------- the page: swap text as it appears ----------
const SKIP = 'script,style,textarea,[data-notr],[translate="no"],.tag .nm,.bub,#chatLog,#meName';
const ATTRS = ['placeholder', 'title', 'aria-label', 'label'];
function doText(n) {
  const p = n.parentElement; if (!p || p.closest(SKIP)) return;
  if (LANG !== 'ml') { const v = n.nodeValue; if (!ML.test(v)) return; const t = tr(v); if (t !== v) { n.__ml = v; n.__en = t; n.nodeValue = t; } }
  else if (n.__ml != null && n.nodeValue === n.__en) { n.nodeValue = n.__ml; n.__ml = n.__en = null; }
}
function doEl(el) {
  if (el.closest(SKIP)) return;
  for (const a of ATTRS) { const v = el.getAttribute(a); if (v == null) continue; const o = el['__ml_' + a];
    if (LANG !== 'ml') { if (ML.test(v)) { const t = tr(v); if (t !== v) { el['__ml_' + a] = v; el.setAttribute(a, t); } } }
    else if (o != null) { el.setAttribute(a, o); el['__ml_' + a] = null; } }
}
export function translateTree(root) {
  if (!root) return;
  if (root.nodeType === 3) { doText(root); return; }
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  const w = document.createTreeWalker(root, 5 /* elements + text */); let n = root.nodeType === 1 ? root : w.nextNode();
  for (; n; n = w.nextNode()) { if (n.nodeType === 3) doText(n); else doEl(n); }
}
let obs = null, busy = false;
function startObserver() {
  if (obs || typeof MutationObserver === 'undefined') return;
  obs = new MutationObserver(list => {
    if (busy) return; busy = true;
    try { for (const m of list) { if (m.type === 'characterData') doText(m.target); else if (m.type === 'attributes') doEl(m.target); else m.addedNodes.forEach(translateTree); } } finally { busy = false; }
  });
  obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
let titleMl = null;
function applyPage() {
  document.documentElement.lang = LANG === 'ml' ? 'ml' : 'en';
  if (titleMl == null) titleMl = document.title; document.title = LANG !== 'ml' ? tr(titleMl) : titleMl;
  busy = true; try { translateTree(document.body); } finally { busy = false; }
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === LANG));
}
const listeners = [];
export const onLang = f => listeners.push(f);
export function setLang(l) {
  if (l !== 'en' && l !== 'ml' && l !== 'mg') return; if (LANG !== 'ml' && l !== 'ml' && l !== LANG) { LANG = 'ml'; cache.clear(); applyPage(); } LANG = l; try { localStorage.setItem(KEY, l); } catch { } cache.clear(); applyPage(); listeners.forEach(f => { try { f(l); } catch (e) { console.warn(e); } });
}
// browser pop-ups (confirm / alert / prompt) say their words in the chosen language too
for (const k of ['confirm', 'alert', 'prompt']) { const o = window[k]; if (typeof o === 'function') window[k] = (m, ...a) => o.call(window, tr(m), ...a); }
export function initLang() {
  applyPage(); startObserver();
  // the little മലയാളം | English switch: any button with data-lang
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-lang]'); if (b) { e.preventDefault(); setLang(b.dataset.lang); } }, true);
}

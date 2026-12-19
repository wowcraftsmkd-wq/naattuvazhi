// നാട്ടുവഴി in Malayalam or English. The game is written in Malayalam; when English is picked, every piece of text
// on screen is swapped for its English from i18n_en.js as it appears, and swapped back if Malayalam is picked again.
import { EN } from './i18n_en.js';

const ML = /[\u0D00-\u0D7F]/;
const KEY = 'nv_lang';
function pickDefault() {
  try { const s = localStorage.getItem(KEY); if (s === 'en' || s === 'ml') return s; if (localStorage.getItem('nv_profile')) return 'ml'; } catch { }
  const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(l => (l || '').toLowerCase());
  return langs.some(l => l.startsWith('ml')) ? 'ml' : 'en';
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
export function learn(ml, en) { if (!ml || !en || /•/.test(ml)) return; const k = norm(ml); if (!exact.has(k)) exact.set(k, titleCase(String(en).trim())); cache.clear(); }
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
// translate one piece of text (keeps the spaces around it); anything not known stays as it is
export function tr(s) {
  if (LANG !== 'en' || s == null) return s; s = String(s); if (!ML.test(s)) return s;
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
  if (LANG === 'en') { const v = n.nodeValue; if (!ML.test(v)) return; const t = tr(v); if (t !== v) { n.__ml = v; n.__en = t; n.nodeValue = t; } }
  else if (n.__ml != null && n.nodeValue === n.__en) { n.nodeValue = n.__ml; n.__ml = n.__en = null; }
}
function doEl(el) {
  if (el.closest(SKIP)) return;
  for (const a of ATTRS) { const v = el.getAttribute(a); if (v == null) continue; const o = el['__ml_' + a];
    if (LANG === 'en') { if (ML.test(v)) { const t = tr(v); if (t !== v) { el['__ml_' + a] = v; el.setAttribute(a, t); } } }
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
  document.documentElement.lang = LANG === 'en' ? 'en' : 'ml';
  if (titleMl == null) titleMl = document.title; document.title = LANG === 'en' ? tr(titleMl) : titleMl;
  busy = true; try { translateTree(document.body); } finally { busy = false; }
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === LANG));
}
const listeners = [];
export const onLang = f => listeners.push(f);
export function setLang(l) {
  if (l !== 'en' && l !== 'ml') return; LANG = l; try { localStorage.setItem(KEY, l); } catch { } cache.clear(); applyPage(); listeners.forEach(f => { try { f(l); } catch (e) { console.warn(e); } });
}
// browser pop-ups (confirm / alert / prompt) say their words in the chosen language too
for (const k of ['confirm', 'alert', 'prompt']) { const o = window[k]; if (typeof o === 'function') window[k] = (m, ...a) => o.call(window, tr(m), ...a); }
export function initLang() {
  applyPage(); startObserver();
  // the little മലയാളം | English switch: any button with data-lang
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-lang]'); if (b) { e.preventDefault(); setLang(b.dataset.lang); } }, true);
}

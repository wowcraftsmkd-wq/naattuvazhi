// The town ATM: a full-screen machine you walk up to. Card in, the game PIN printed on your own
// game card, pick an amount, hear it count, take the notes and the card back.
// Game coins only: it moves coins from your in-game bank balance to cash in hand. No real money,
// and you never type a real PIN (the four digits are shown on the game card itself).
import { Wallet } from './shops.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
const DAY_LIMIT = 10000;

let AC = null;
const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { } } if (AC?.state === 'suspended') AC.resume(); return AC; };
function tone(f, d, type = 'sine', v = 0.08, f2) { const a = ac(); if (!a) return; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + 0.02); }
function whirr(d) { const a = ac(); if (!a) return; const t = a.currentTime, n = a.createBufferSource(); const b = a.createBuffer(1, a.sampleRate * d, a.sampleRate); const c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i / 40)); n.buffer = b; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 2; const g = a.createGain(); g.gain.value = 0.05; n.connect(f).connect(g).connect(a.destination); n.start(t); }
const key = () => tone(1400, 0.07, 'square', 0.035);
const ok = () => { tone(880, 0.12, 'sine', 0.07); setTimeout(() => tone(1320, 0.16, 'sine', 0.07), 110); };
const err = () => tone(220, 0.35, 'sawtooth', 0.05);
const flick = () => tone(2400, 0.025, 'triangle', 0.05);

function css() {
  if ($('atmCss')) return;
  const st = document.createElement('style'); st.id = 'atmCss';
  st.textContent = `
#atm{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 30%,#24324f,#070b16 75%);font-family:var(--f)}
#atm .mach{width:min(94vw,430px);max-height:96vh;display:flex;flex-direction:column;gap:10px;background:linear-gradient(180deg,#d9dee6,#aeb6c2);border-radius:22px;padding:14px 14px 16px;box-shadow:0 30px 80px #000a,inset 0 2px 0 #fff8}
#atm .head{display:flex;align-items:center;justify-content:space-between;background:#123a7a;color:#fff;border-radius:12px;padding:7px 12px;font-weight:700;letter-spacing:.5px}
#atm .head small{font-weight:500;opacity:.85;font-size:12px}
#atm .scr{position:relative;background:linear-gradient(180deg,#0c4a8a,#06284d);border:6px solid #2b2f36;border-radius:12px;min-height:250px;color:#e9f3ff;padding:14px;overflow:hidden;box-shadow:inset 0 0 40px #0008}
#atm .scr:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,#fff1 0 1px,transparent 1px 3px);pointer-events:none}
#atm .scr h3{margin:0 0 6px;font-size:19px;color:#ffd60a}
#atm .scr p{margin:4px 0;font-size:15px;line-height:1.35}
#atm .opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
#atm .opts button{background:#e9f3ff;color:#06284d;border-radius:9px;padding:11px 8px;font-weight:700;font-size:15px;box-shadow:0 3px 0 #8fb3d9}
#atm .opts button:active{transform:translateY(2px);box-shadow:0 1px 0 #8fb3d9}
#atm .opts button[disabled]{opacity:.35}
#atm .opts .wide{grid-column:1/-1}
#atm .pin{display:flex;gap:12px;justify-content:center;margin:14px 0}
#atm .pin i{width:18px;height:18px;border-radius:50%;border:2px solid #9ec7ff;transition:background .15s}
#atm .pin i.f{background:#ffd60a;border-color:#ffd60a}
#atm .amt{font-size:34px;font-weight:700;text-align:center;margin:8px 0;color:#fff;letter-spacing:1px}
#atm .note{font-size:12px;opacity:.75;margin-top:8px}
#atm .bar2{height:6px;border-radius:9px;background:#ffffff22;overflow:hidden;margin:16px 0}
#atm .bar2 b{display:block;height:100%;width:0;background:#ffd60a;transition:width 2.2s linear}
#atm .slots{display:flex;gap:10px;align-items:stretch}
#atm .slotCard,#atm .slotCash{position:relative;flex:1;height:64px;background:#2b2f36;border-radius:10px;overflow:visible}
#atm .slotCard:before,#atm .slotCash:before{content:"";position:absolute;left:10%;right:10%;top:8px;height:6px;border-radius:4px;background:#0a0c10;box-shadow:0 0 6px #4cc9f099}
#atm .slotCash:before{top:auto;bottom:10px;height:10px}
#atm .lbl{position:absolute;bottom:4px;left:0;right:0;text-align:center;font-size:11px;color:#9aa4b5}
#atm .slotCard .lbl{bottom:4px}
#atm .gcard{position:absolute;left:50%;width:120px;height:76px;margin-left:-60px;border-radius:9px;background:linear-gradient(135deg,#ffc93c,#ff7b00 60%,#c1121f);color:#1b0f00;padding:7px 9px;box-sizing:border-box;font-size:10px;font-weight:700;box-shadow:0 8px 20px #0008;transition:transform .9s cubic-bezier(.5,.1,.3,1),opacity .9s;cursor:pointer}
#atm .gcard .chip{width:20px;height:15px;border-radius:3px;background:linear-gradient(135deg,#f1e2a8,#b89a3e);margin:4px 0}
#atm .gcard .pn{font-size:13px;letter-spacing:2px}
#atm .gcard.out{transform:translateY(-118px)} #atm .gcard.in{transform:translateY(-10px) scaleY(.15);opacity:0}
#atm .notes{position:absolute;left:50%;bottom:16px;width:150px;margin-left:-75px;height:0;cursor:pointer}
#atm .bill{position:absolute;left:0;bottom:0;width:150px;height:64px;border-radius:6px;box-shadow:0 2px 6px #0006;transform:translateY(0) scaleY(.1);transform-origin:bottom;opacity:0;transition:transform .5s ease-out,opacity .3s;display:grid;place-items:center;font-weight:800;font-size:15px;color:#1d2a1b;border:2px solid #fff6}
#atm .bill.out{opacity:1}
#atm .bill small{display:block;font-size:9px;font-weight:600;text-align:center}
#atm .foot{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#334}
#atm .foot button{background:#c1121f;color:#fff;border-radius:9px;padding:8px 14px;font-weight:700}
#atm .rcpt{background:#fffdf5;color:#222;font-family:ui-monospace,monospace;font-size:12px;padding:10px;border-radius:4px;margin-top:8px;white-space:pre;line-height:1.4;max-height:150px;overflow:auto}
#atm .tip{position:absolute;left:0;right:0;text-align:center;font-size:13px;color:#ffd60a;animation:atmB 1s infinite alternate}
@keyframes atmB{from{opacity:.4}to{opacity:1}}
`;
  document.head.appendChild(st);
}

const NOTE_COL = { 2000: '#e7a6c9', 500: '#b8b4a6', 200: '#f3c06b', 100: '#b7a6e0' };
function notesFor(v) { const out = []; for (const d of [2000, 500, 200, 100]) while (v >= d && out.length < 14) { out.push(d); v -= d; } return out; }
function cardPin(pid) { let h = 2166136261; for (const c of String(pid || 'me')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return String(1000 + (Math.abs(h) % 9000)); }
function today() { const d = new Date().toDateString(); const o = JSON.parse(localStorage.getItem('nv_atm_day') || '{}'); return o.d === d ? o.a : 0; }
function addToday(v) { localStorage.setItem('nv_atm_day', JSON.stringify({ d: new Date().toDateString(), a: today() + v })); }

/** ctx: { pid, name, town (ml), onDone(), toast(msg) } */
export function openATM(ctx) {
  css(); ac();
  const pin = cardPin(ctx.pid); const nm = String(ctx.name || '').slice(0, 16).toUpperCase();
  const el = document.createElement('div'); el.id = 'atm';
  el.innerHTML = `<div class="mach">
    <div class="head"><span>🏧 ATM</span><small>${esc(ctx.town || '')} • ഗെയിം കോയിൻ മാത്രം</small></div>
    <div class="scr" id="atmS"></div>
    <div class="slots">
      <div class="slotCard"><div class="gcard" id="atmCard"><div>നാട്ടുവഴി ഗെയിം കാർഡ്</div><div class="chip"></div><div class="pn">PIN ${pin}</div><div>${esc(nm)}</div></div><div class="lbl">കാർഡ്</div></div>
      <div class="slotCash"><div class="notes" id="atmNotes"></div><div class="lbl">ക്യാഷ്</div></div>
    </div>
    <div class="foot"><span>യഥാർത്ഥ പണമല്ല • ഒരു PIN-ഉം ടൈപ്പ് ചെയ്യേണ്ട</span><button id="atmX">റദ്ദാക്കുക</button></div></div>`;
  document.body.appendChild(el);
  const S = $('atmS'), card = $('atmCard'), notes = $('atmNotes');
  let closed = false, busy = false, cardIn = false;
  const show = h => { S.innerHTML = h; };
  const close = async () => {
    if (closed) return;
    if (cardIn) { await ejectCard(); }
    closed = true; el.remove(); ctx.onDone?.();
  };
  $('atmX').onclick = () => { if (!busy) close(); };
  card.classList.add('out');

  async function ejectCard() {
    show(`<h3>കാർഡ് എടുക്കൂ</h3><p>നന്ദി! വീണ്ടും വരിക 🙏</p><div class="tip" style="bottom:12px">⬇ കാർഡിൽ ടാപ്പ് ചെയ്യൂ</div>`);
    whirr(0.8); card.classList.remove('in'); card.classList.add('out'); cardIn = false;
    await new Promise(r => { const t = setTimeout(r, 6000); card.onclick = () => { clearTimeout(t); r(); }; });
    card.onclick = null; flick(); card.style.opacity = '0'; await wait(250);
  }

  // 1. insert the card
  show(`<h3>സ്വാഗതം 👋</h3><p>താഴെയുള്ള നിങ്ങളുടെ ഗെയിം കാർഡ് ടാപ്പ് ചെയ്ത് മെഷീനിൽ ഇടൂ.</p><p class="note">ഇവിടെ ഗെയിം കോയിൻ മാത്രം. ബാങ്ക് ബാലൻസിൽ നിന്ന് കയ്യിലേക്ക് ക്യാഷ് ആയി എടുക്കാം.</p><div class="tip" style="bottom:12px">⬇ കാർഡ് ടാപ്പ് ചെയ്യൂ</div>`);
  card.onclick = async () => {
    if (cardIn || busy) return; card.onclick = null; busy = true;
    card.classList.remove('out'); card.classList.add('in'); whirr(1.1); cardIn = true;
    show(`<h3>കാർഡ് വായിക്കുന്നു…</h3><div class="bar2"><b id="atmBar"></b></div>`);
    await wait(30); $('atmBar').style.width = '100%'; await wait(1500); busy = false; pinScreen();
  };

  // 2. the game PIN (printed on the card, so nobody ever types a real one)
  function pinScreen() {
    let typed = '';
    const pad = () => {
      const opts = [...'123456789'].map(d => `<button data-k="${d}">${d}</button>`).join('');
      show(`<h3>ഗെയിം PIN അമർത്തൂ</h3><p class="note">കാർഡിൽ എഴുതിയ ${pin} ആണ് നിങ്ങളുടെ ഗെയിം PIN. നിങ്ങളുടെ യഥാർത്ഥ ATM PIN ഇവിടെ ഒരിക്കലും ഇടരുത്.</p>
        <div class="pin">${[0, 1, 2, 3].map(i => `<i class="${i < typed.length ? 'f' : ''}"></i>`).join('')}</div>
        <div class="opts" style="grid-template-columns:repeat(3,1fr)">${opts}<button data-k="c" style="background:#ffd166">⌫</button><button data-k="0">0</button><button data-k="h" style="background:#c7f9cc">PIN ${pin}</button></div>`);
      S.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const k = b.dataset.k; key();
        if (k === 'c') typed = typed.slice(0, -1); else if (k === 'h') typed = pin; else if (typed.length < 4) typed += k;
        if (typed.length === 4) { if (typed === pin) { ok(); return menu(); } err(); typed = ''; pad(); S.querySelector('h3').textContent = 'PIN തെറ്റി, വീണ്ടും'; return; }
        pad();
      });
    };
    pad();
  }

  // 3. the menu
  function menu() {
    show(`<h3>എന്ത് ചെയ്യണം?</h3><p>${esc(ctx.name || '')}, നമസ്കാരം</p>
      <div class="opts"><button id="aW">💵 ക്യാഷ് എടുക്കുക</button><button id="aB">📊 ബാലൻസ്</button><button id="aM">🧾 മിനി സ്റ്റേറ്റ്മെന്റ്</button><button id="aQ">⏏️ കാർഡ് തിരികെ</button></div>`);
    $('aW').onclick = () => { key(); amounts(); };
    $('aB').onclick = () => { key(); balance(); };
    $('aM').onclick = () => { key(); statement(); };
    $('aQ').onclick = () => { key(); close(); };
  }
  function balance() {
    show(`<h3>ബാലൻസ്</h3><p>ബാങ്കിൽ: <b>${Wallet.bank()}</b> കോയിൻ</p><p>കയ്യിൽ ക്യാഷ്: <b>${Wallet.cash()}</b> കോയിൻ</p><p class="note">ഇന്ന് ഇനി എടുക്കാവുന്നത്: ${Math.max(0, DAY_LIMIT - today())}</p><div class="opts"><button class="wide" id="aBk">⬅ തിരികെ</button></div>`);
    $('aBk').onclick = () => { key(); menu(); };
  }
  const NAMES = { atm: 'ATM ക്യാഷ്', upi: 'UPI പേയ്മെന്റ്', credit: 'വരവ്', match: 'മത്സര സമ്മാനം', race: 'റേസ് സമ്മാനം' };
  function statement() {
    const l = Wallet.txns().slice(0, 8);
    const rows = l.length ? l.map(t => { const d = new Date(t.t); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${(NAMES[t.k] || t.k).padEnd(12, ' ').slice(0, 12)} ${t.a > 0 ? '+' : ''}${t.a}`; }).join('\n') : 'ഇടപാടുകൾ ഇല്ല';
    show(`<h3>മിനി സ്റ്റേറ്റ്മെന്റ്</h3><div class="rcpt">${esc(rows)}\n--------------------------\nബാലൻസ്: ${Wallet.bank()}</div><div class="opts"><button class="wide" id="aBk">⬅ തിരികെ</button></div>`);
    tone(1800, 0.4, 'sawtooth', 0.015);
    $('aBk').onclick = () => { key(); menu(); };
  }
  function amounts() {
    const left = Math.min(Wallet.bank(), DAY_LIMIT - today());
    const opts = [100, 200, 500, 1000, 2000, 5000].map(v => `<button data-v="${v}" ${v > left ? 'disabled' : ''}>${v}</button>`).join('');
    show(`<h3>എത്ര വേണം?</h3><p class="note">ബാങ്കിൽ ${Wallet.bank()} • ഇന്ന് ഇനി ${Math.max(0, DAY_LIMIT - today())} വരെ</p><div class="opts">${opts}<button class="wide" id="aO">✏️ മറ്റൊരു തുക</button><button class="wide" id="aBk">⬅ തിരികെ</button></div>`);
    S.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { key(); dispense(+b.dataset.v); });
    $('aO').onclick = () => { key(); other(); };
    $('aBk').onclick = () => { key(); menu(); };
  }
  function other() {
    let v = '';
    const pad = () => {
      show(`<h3>തുക (100-ന്റെ ഗുണിതം)</h3><div class="amt">${v || '0'}</div><div class="opts" style="grid-template-columns:repeat(3,1fr)">${[...'123456789'].map(d => `<button data-k="${d}">${d}</button>`).join('')}<button data-k="c" style="background:#ffd166">⌫</button><button data-k="0">0</button><button data-k="ok" style="background:#c7f9cc">ശരി</button></div>`);
      S.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const k = b.dataset.k; key();
        if (k === 'c') v = v.slice(0, -1); else if (k === 'ok') { const n = +v; if (!n || n % 100) { err(); v = ''; pad(); S.querySelector('h3').textContent = '100-ന്റെ ഗുണിതം വേണം (100, 300, 1500…)'; return; } return dispense(n); } else if (v.length < 5) v += k;
        pad();
      });
    };
    pad();
  }
  async function dispense(v) {
    if (v > Wallet.bank()) { err(); show(`<h3>ബാലൻസ് തികയില്ല</h3><p>ബാങ്കിൽ ${Wallet.bank()} കോയിൻ മാത്രം. മത്സരം, റേസ്, ഡെലിവറി ചെയ്ത് കോയിൻ നേടാം.</p><div class="opts"><button class="wide" id="aBk">⬅ തിരികെ</button></div>`); $('aBk').onclick = () => { key(); amounts(); }; return; }
    if (today() + v > DAY_LIMIT) { err(); show(`<h3>ഇന്നത്തെ പരിധി കഴിഞ്ഞു</h3><p>ഒരു ദിവസം ${DAY_LIMIT} വരെ. നാളെ വീണ്ടും വരൂ.</p><div class="opts"><button class="wide" id="aBk">⬅ തിരികെ</button></div>`); $('aBk').onclick = () => { key(); menu(); }; return; }
    busy = true;
    show(`<h3>ഇടപാട് നടക്കുന്നു…</h3><p>ദയവായി കാത്തിരിക്കൂ</p><div class="bar2"><b id="atmBar"></b></div>`);
    await wait(30); $('atmBar').style.width = '100%';
    await wait(900); whirr(1.6);
    // notes count out one by one
    const list = notesFor(v); notes.innerHTML = '';
    for (let i = 0; i < list.length; i++) { await wait(110); flick(); }
    await wait(500);
    if (!Wallet.withdraw(v)) { busy = false; err(); return menu(); }
    addToday(v);
    list.forEach((d, i) => { const b = document.createElement('div'); b.className = 'bill'; b.style.background = `linear-gradient(90deg,${NOTE_COL[d]},#fff8 50%,${NOTE_COL[d]})`; b.style.left = (i * 1.5) + 'px'; b.innerHTML = `<div>${d}<small>ഗെയിം കോയിൻ</small></div>`; notes.appendChild(b); requestAnimationFrame(() => { b.classList.add('out'); b.style.transform = `translateY(${-30 - i * 2}px) scaleY(1)`; }); });
    show(`<h3>ക്യാഷ് എടുക്കൂ 💵</h3><div class="amt">${v}</div><p class="note">ബാങ്കിൽ ബാക്കി ${Wallet.bank()} • കയ്യിൽ ${Wallet.cash()}</p><div class="tip" style="bottom:12px">⬇ നോട്ടുകൾ ടാപ്പ് ചെയ്യൂ</div>`);
    await new Promise(r => { const t = setTimeout(r, 8000); notes.onclick = () => { clearTimeout(t); r(); }; });
    notes.onclick = null; ok(); notes.querySelectorAll('.bill').forEach(b => { b.style.transform = 'translateY(80px) scaleY(1)'; b.style.opacity = '0'; });
    ctx.toast?.(`+${v} ക്യാഷ് കയ്യിൽ 💵`);
    await wait(400); notes.innerHTML = ''; busy = false;
    show(`<h3>രസീത് വേണോ?</h3><div class="opts"><button id="aR">🧾 വേണം</button><button id="aN">വേണ്ട</button><button class="wide" id="aMore">മറ്റൊരു ഇടപാട്</button></div>`);
    $('aR').onclick = () => { key(); const d = new Date(); tone(1800, 0.6, 'sawtooth', 0.015); show(`<h3>രസീത്</h3><div class="rcpt">ATM • ${esc(ctx.town || '')}\n${d.toLocaleString('en-IN')}\nകാർഡ് XXXX${pin.slice(-2)}\nഎടുത്തത്: ${v}\nബാങ്ക് ബാലൻസ്: ${Wallet.bank()}\n(ഗെയിം കോയിൻ മാത്രം)</div><div class="opts"><button class="wide" id="aQ2">⏏️ കാർഡ് തിരികെ</button></div>`); $('aQ2').onclick = () => { key(); close(); }; };
    $('aN').onclick = () => { key(); close(); };
    $('aMore').onclick = () => { key(); menu(); };
  }
  return { close };
}
export const _atmTest = { notesFor, cardPin };

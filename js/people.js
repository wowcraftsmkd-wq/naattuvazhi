// ================= PEOPLE: who's online anywhere in Kerala, friends, and jumping straight to someone =================
// Every player sends a small "I'm here" note about once a minute (see net.js onlineBeat). From those notes the game shows
// everyone online across Kerala: name, face, town, what they're doing. Tap one and you jump next to them, even in another
// town (and into their section of that town, so you really see each other). Friends (⭐) come first and you hear when
// they come online. Anyone can switch off "others can jump to me".

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ago = t => { const s = Math.max(0, Math.round(Date.now() / 1000 - t)); return s < 60 ? 'ഇപ്പോൾ' : Math.round(s / 60) + ' മിനിറ്റ് മുമ്പ്'; };

// what someone is doing, from the short code in their note
const ACT = {
  walk: '🚶 നടക്കുന്നു', auto: '🛺 ഓട്ടോ ഓടിക്കുന്നു', car: '🚗 കാർ ഓടിക്കുന്നു', bike: '🏍️ ബൈക്ക് ഓടിക്കുന്നു', jeep: '🚙 ജീപ്പ് ഓടിക്കുന്നു', bus: '🚌 ബസ് ഓടിക്കുന്നു',
  busride: '🚌 ബസ്സിൽ യാത്ര', shop: '🏪 കടയിൽ', race: '🏁 റേസിൽ', game: '⚽ കളിക്കുന്നു', map: '🗺️ മാപ്പ് നോക്കുന്നു',
  'j:auto': '🛺 ഓട്ടോ ഓട്ടം (ജോലി)', 'j:deliver': '🏍️ ഫുഡ് ഡെലിവറി', 'j:tea': '☕ ചായ അടിക്കുന്നു', 'j:fish': '🎣 മീൻ പിടിക്കുന്നു', 'j:farm': '🌾 കൃഷിയിൽ', 'j:bus': '🚌 ബസ് ഓട്ടം (ജോലി)',
};
export const actText = a => ACT[a] || ACT.walk;

import { GULF, gulfCountry } from './regions.js';
export function initPeople(C) {
  // C: { Net, ACC, profile, saveProfile, town, $, toast, sfx, openPanel, closePanel, remotes, me, myXZ, mySec, placeById, avatarOf, decodeLook,
  //      activity, homeName, lvl, enterSky, skyGo, exitSky, skyOn, fade, landAt, params }
  const { $, toast } = C;
  const FKEY = 'nv_friends';
  const friends = () => { try { return JSON.parse(localStorage.getItem(FKEY) || '[]'); } catch { return []; } };
  const isFriend = pk => friends().some(f => f.pk === pk);
  function toggleFriend(p) {
    let L = friends(); if (L.some(f => f.pk === p.pk)) { L = L.filter(f => f.pk !== p.pk); toast(`⭐ ${p.n} • കൂട്ടുകാരിൽ നിന്ന് മാറ്റി`); }
    else { L.unshift({ pk: p.pk, n: p.n, home: p.home }); toast(`⭐ ${p.n} • കൂട്ടുകാരായി. ഓൺലൈനിൽ വന്നാൽ അറിയിക്കും`); C.sfx.pop?.(); }
    localStorage.setItem(FKEY, JSON.stringify(L.slice(0, 100)));
  }
  const open = () => C.profile.jump !== false;

  // ---------- my own note, about once a minute and soon after I start doing something new ----------
  let lastAct = '', lastSent = 0;
  function beat(force) {
    const act = C.activity(); const now = Date.now();
    if (!force && act === lastAct && now - lastSent < 60000) return; if (!force && now - lastSent < 15000) return;
    lastAct = act; lastSent = now; const p = C.myXZ();
    C.Net.onlineBeat(C.ACC, { n: C.profile.n, home: C.profile.home, town: C.town.id, s: C.mySec(), x: Math.round(p.x), z: Math.round(p.z), act, open: open(), lk: C.lookKey(), lvl: C.lvl(), ab: C.profile.ab || '' }).catch(() => { });
  }

  // ---------- everyone online ----------
  let list = [], fetchedAt = 0;
  async function refresh() { try { list = (await C.Net.fetchOnline()).filter(p => p.pk !== C.ACC.pk && p.n); fetchedAt = Date.now(); } catch { } showCount(); return list; }
  // 🟢 everyone playing right now across Kerala (you included), on the top of the screen
  const total = () => merged().length + 1;
  const gulfN = () => merged().filter(p => p.ab).length + (C.profile.ab ? 1 : 0);
  function showCount() { const el = $('hKerala'); if (!el) return; const g = gulfN(); el.textContent = `🟢 ${total()} പേർ ഓൺലൈൻ${g ? ' • 🌍 ' + g : ''}`; }
  // how many are playing in each district, and in which towns: tap a district to see its people
  function districtOf(id) { return C.placeById(id)?.d || ''; }
  async function districtPanel() {
    const draw = () => {
      const all = [...merged(), { pid: '_me', n: C.profile.n, town: C.town.id, me: true }]; const by = {};
      for (const p of all) { const d = districtOf(p.town); (by[d] ||= []).push(p); }
      const max = Math.max(1, ...Object.values(by).map(L => L.length));
      const rows = C.DISTRICTS.map(d => ({ d, L: by[d.id] || [] })).sort((a, b) => b.L.length - a.L.length || C.DISTRICTS.indexOf(a.d) - C.DISTRICTS.indexOf(b.d));
      C.openPanel(`<h2>🟢 ${all.length} പേർ ഓൺലൈൻ <small class="muted">കേരളം മുഴുവൻ</small></h2><p class="muted small">ഓരോ മിനിറ്റിലും പുതുക്കും.</p>${(() => { const ab = {}; for (const p of all) { const a = p.me ? C.profile.ab : p.ab; if (a) ab[a] = (ab[a] || 0) + 1; } const k = Object.keys(ab); return k.length ? `<div class="lrow"><span>🌍 ഗൾഫിൽ നിന്ന് കളിക്കുന്നവർ</span><small class="muted">${k.map(c => (gulfCountry(c)?.flag || '') + ' ' + ab[c]).join(' • ')}</small></div>` : ''; })()}
        ${rows.map(({ d, L }) => { const towns = {}; for (const p of L) (towns[p.town] ||= []).push(p);
          return `<details ${L.length && rows.filter(r => r.L.length).length <= 3 ? 'open' : ''}><summary class="dRow"><span>${esc(d.ml)}</span><i class="dBar"><b style="width:${(L.length / max * 100).toFixed(0)}%"></b></i><b>${L.length}</b></summary>
            ${L.length ? `<div class="plist">${Object.entries(towns).sort((a, b) => b[1].length - a[1].length).map(([t, P]) => `<div class="lrow"><span>${esc(placeName(t))}</span><small class="muted">👥 ${P.length}</small></div>${P.filter(p => !p.me).map(p => `<div class="pRow" data-p="${esc(p.pid)}"><img src="${face(p)}" alt=""><span class="grow"><b data-notr>${esc(p.n)}</b><small class="muted">${esc(actText(p.act))}</small></span><button class="pGo" data-g="${esc(p.pid)}" ${p.open ? '' : 'disabled'}>${p.open ? 'അടുത്തേക്ക് ✨' : '🔒'}</button></div>`).join('')}`).join('')}</div>` : '<div class="muted small">ഇപ്പോൾ ആരുമില്ല</div>'}</details>`; }).join('')}
        <div class="list"><button id="dAll"><span>👥 എല്ലാവരെയും ലിസ്റ്റിൽ കാണാം • തിരയാം</span><b>➜</b></button></div>`);
      const B = $('panelBody'); B.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const p = merged().find(x => x.pid === b.dataset.g); if (p) jumpTo(p); });
      $('dAll').onclick = () => panel();
    };
    draw(); if (Date.now() - fetchedAt > 20000) { await refresh(); if ($('dAll')) draw(); }
  }
  // friends coming online: a quiet check every 90 seconds, only for your friends
  const seenOn = new Set();
  async function friendWatch() {
    const F = friends(); if (!F.length) return; let on = []; try { on = await C.Net.fetchOnlineOf(F.map(f => f.pk)); } catch { return; }
    for (const p of on) { if (!seenOn.has(p.pk)) { seenOn.add(p.pk); if (friendWatch.done) toast(`⭐ ${p.n} ഓൺലൈനിൽ വന്നു • ${placeName(p.town)}`); } }
    for (const pk of [...seenOn]) if (!on.some(p => p.pk === pk)) seenOn.delete(pk);
    friendWatch.done = true;
  }
  const placeName = id => C.placeById(id)?.ml || id;

  // live data from my own room is fresher than the notes: use it for people in my town and section
  function merged() {
    const out = new Map();
    for (const p of list) out.set(p.pid, { ...p });
    for (const r of C.remotes.values()) {
      if (!r.n) continue; const o = out.get(r.id) || { pid: r.id, pk: r.pk || '', n: r.n, home: r.hm || '', town: C.town.id, s: C.mySec(), act: 'walk', open: true, lk: '', t: Date.now() / 1000 };
      o.here = true; o.x = r.group.position.x; o.z = r.group.position.z; o.r = r; o.town = C.town.id; o.s = C.mySec(); if (!o.pk && r.pk) o.pk = r.pk; out.set(r.id, o);
    }
    return [...out.values()];
  }
  // profile photos for the lists: fetched a few at a time, kept for the session; reported or removed ones never show
  const PH = new Map(); // pk -> photo ('' while loading or when there is none)
  const photoOf = p => { const ph = (p.pk && PH.get(p.pk)) || p.r?.photo || ''; return ph && C.photoOk(ph) ? ph : ''; };
  const face = p => esc(photoOf(p) || p.r?.img?.src || C.avatarOf({ n: p.n, look: C.decodeLook(p.lk) || {} }));
  async function loadPhotos(L) {
    const need = L.map(p => p.pk).filter(pk => pk && !PH.has(pk)).slice(0, 60); if (!need.length) return; need.forEach(pk => PH.set(pk, ''));
    let m; try { m = await C.Net.fetchProfiles(need); } catch { return; }
    for (const [pk, o] of m) if (o.photo) PH.set(pk, o.photo);
    document.querySelectorAll('#panelBody img[data-pk]').forEach(im => { const ph = PH.get(im.dataset.pk); if (ph && C.photoOk(ph)) im.src = ph; });
  }

  // ---------- jumping next to someone ----------
  function jumpTo(p) {
    if (!p.open) { toast(`🔒 ${p.n} • ജമ്പ് ഓഫ് ചെയ്തിട്ടുണ്ട്`); return; }
    C.closePanel();
    const sameRoom = p.town === C.town.id && p.s === C.mySec();
    const a = Math.random() * Math.PI * 2, x = (p.r ? p.r.group.position.x : p.x) + Math.sin(a) * 3, z = (p.r ? p.r.group.position.z : p.z) + Math.cos(a) * 3;
    if (sameRoom) {
      // fly up over the town, glide across and come down beside them
      if (C.me.room || C.me.race) { C.landAt(x, z); toast(`✨ ${p.n} • അടുത്ത് എത്തി`); return; }
      if (!C.skyOn()) C.enterSky(150); C.skyGo(x, z, `✨ ${p.n} •`, true); return;
    }
    const t = C.placeById(p.town); if (!t) { toast('ആ സ്ഥലം കണ്ടില്ല'); return; }
    if (C.skyOn()) C.exitSky();
    C.fade(`✨ ${p.n} • ${t.ml}…`, 1100, () => { location.href = `${location.pathname}?town=${encodeURIComponent(p.town)}&go=1&s=${p.s}&nx=${Math.round(x)}&nz=${Math.round(z)}&nn=${encodeURIComponent(p.n)}&np=${p.pid}`; });
  }
  // arriving by a jump: land next to them; if they moved, follow them once they show up in the room
  function handleJumpArrival() {
    const nx = C.params.get('nx'), nz = C.params.get('nz'), nn = C.params.get('nn'), np = C.params.get('np'); if (nx === null || nz === null) return;
    try { history.replaceState(null, '', location.pathname + '?town=' + C.town.id); } catch { }
    C.landAt(+nx, +nz); setTimeout(() => toast(`✨ ${nn || ''} • അടുത്ത് എത്തി`), 900);
    if (np) { let tries = 0; const id = setInterval(() => { const r = C.remotes.get(np); if (r) { clearInterval(id); const g = r.group.position, me = C.myXZ(); if (Math.hypot(g.x - me.x, g.z - me.z) > 25) C.landAt(g.x + 2.5, g.z + 2.5); } else if (++tries > 20) clearInterval(id); }, 1000); }
  }

  // ---------- the people panel ----------
  let q = '';
  async function panel(query = q) {
    q = query; render(); if (Date.now() - fetchedAt > 20000) { await refresh(); render(); }
  }
  function render() {
    const all = merged(); const qq = q.trim().toLowerCase(); const hit = p => !qq || p.n.toLowerCase().includes(qq) || placeName(p.town).includes(q.trim());
    const F = all.filter(p => isFriend(p.pk) && hit(p)), here = all.filter(p => p.town === C.town.id && !isFriend(p.pk) && hit(p)), else_ = all.filter(p => p.town !== C.town.id && !isFriend(p.pk) && hit(p));
    const row = p => `<div class="pRow" data-p="${esc(p.pid)}"><img src="${face(p)}" data-pk="${esc(p.pk || '')}" alt=""><span class="grow"><b data-notr>${esc(p.n)}</b><small class="muted">${esc(placeName(p.town))}${p.s > 1 ? ' • ഭാഗം ' + p.s : ''} • ${esc(actText(p.act))}${p.lvl ? ' • ലെ. ' + p.lvl : ''}</small></span>
      <button class="pStar ${isFriend(p.pk) ? 'on' : ''}" data-f="${esc(p.pid)}" aria-label="കൂട്ടുകാർ">${isFriend(p.pk) ? '⭐' : '☆'}</button><button class="pGo" data-g="${esc(p.pid)}" ${p.open ? '' : 'disabled'}>${p.open ? 'അടുത്തേക്ക് ✨' : '🔒'}</button></div>`;
    // count by town for the rest of Kerala
    const byTown = {}; for (const p of else_) (byTown[p.town] ||= []).push(p);
    const towns = Object.entries(byTown).sort((a, b) => b[1].length - a[1].length);
    const total = all.length + 1;
    C.openPanel(`<h2>👥 ഓൺലൈനിൽ ഉള്ളവർ <small class="muted">${total} പേർ (നിങ്ങൾ ഉൾപ്പെടെ)</small></h2>
      <input id="pQ" class="msIn" placeholder="പേര് അല്ലെങ്കിൽ സ്ഥലം തിരയൂ… / Search…" value="${esc(q)}">
      <div class="list" style="margin-top:8px"><button id="pJump"><span>${open() ? '✅ മറ്റുള്ളവർക്ക് എന്റെ അടുത്തേക്ക് വരാം' : '🔒 മറ്റുള്ളവർക്ക് എന്റെ അടുത്തേക്ക് വരാൻ പറ്റില്ല'}</span><b>${open() ? 'ഓൺ' : 'ഓഫ്'}</b></button></div>
      ${F.length ? `<h3>⭐ കൂട്ടുകാർ</h3><div class="plist">${F.map(row).join('')}</div>` : ''}
      <h3>📍 ${esc(C.town.ml)} <small class="muted">${here.length}</small></h3><div class="plist">${here.map(row).join('') || '<div class="muted small">ഇപ്പോൾ ഇവിടെ വേറെ ആരുമില്ല</div>'}</div>
      <h3>🌴 കേരളം മുഴുവൻ <small class="muted">${else_.length}</small></h3>
      ${towns.map(([t, L]) => `<details ${towns.length <= 3 || qq ? 'open' : ''}><summary>${esc(placeName(t))} <small class="muted">👥 ${L.length}</small></summary><div class="plist">${L.map(row).join('')}</div></details>`).join('') || '<div class="muted small">' + (fetchedAt ? 'മറ്റു സ്ഥലങ്ങളിൽ ഇപ്പോൾ ആരുമില്ല' : 'നോക്കുന്നു…') + '</div>'}
      <div class="list"><a id="pInv" class="lrow" target="_blank" rel="noopener"><span>📤 കൂട്ടുകാരെ എന്റെ അടുത്തേക്ക് വിളിക്കാം (WhatsApp)</span><b>💬</b></a></div>
      <p class="muted small">⭐ അമർത്തിയാൽ കൂട്ടുകാരാകും. കൂട്ടുകാർ ഓൺലൈനിൽ വന്നാൽ അറിയിക്കും.</p>`);
    { const m = C.myXZ(); $('pInv').href = 'https://wa.me/?text=' + encodeURIComponent(C.tr(`🎮 ഞാൻ ഇപ്പോൾ നാട്ടുവഴിയിൽ ഉണ്ട് • ${C.town.ml}. ഈ ലിങ്ക് തുറന്നാൽ നേരെ എന്റെ അടുത്ത് എത്താം:`) + ` ${C.gameUrl}?town=${encodeURIComponent(C.town.id)}&go=1&s=${C.mySec()}&nx=${Math.round(m.x)}&nz=${Math.round(m.z)}&nn=${encodeURIComponent(C.profile.n)}&np=${C.ACC.pid}`); }
    const B = $('panelBody'); const byId = id => all.find(p => p.pid === id); loadPhotos(all);
    const inp = $('pQ'); inp.oninput = () => { q = inp.value; const pos = inp.selectionStart; render(); const i2 = $('pQ'); i2.focus(); try { i2.setSelectionRange(pos, pos); } catch { } };
    B.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const p = byId(b.dataset.g); if (p) jumpTo(p); });
    B.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const p = byId(b.dataset.f); if (!p || !p.pk) { toast('ഒരു നിമിഷം കഴിഞ്ഞ് നോക്കൂ'); return; } toggleFriend(p); render(); });
    $('pJump').onclick = () => { C.profile.jump = !open(); C.saveProfile(); beat(true); render(); toast(open() ? '✅ മറ്റുള്ളവർക്ക് ഇനി നിങ്ങളുടെ അടുത്തേക്ക് വരാം' : '🔒 ഇനി ആർക്കും നിങ്ങളുടെ അടുത്തേക്ക് ജമ്പ് ചെയ്യാൻ പറ്റില്ല'); };
  }
  // a small card for one person (tapping someone in the world or on the overview)
  function card(pid) {
    const p = merged().find(x => x.pid === pid); if (!p) return;
    C.openPanel(`<div class="meRow"><img class="avatar" src="${face(p)}" data-pk="${esc(p.pk || '')}"><div class="grow"><div class="meName" data-notr>${esc(p.n)}</div><div class="muted">${esc(C.homeName(p.home))} • ${esc(actText(p.act))}</div></div></div>
      <div class="list"><button id="cGo" ${p.open ? '' : 'disabled'}><span>${p.open ? '✨ അടുത്തേക്ക് പോകാം' : '🔒 ജമ്പ് ഓഫ് ചെയ്തിട്ടുണ്ട്'}</span><b>➜</b></button><button id="cStar"><span>${isFriend(p.pk) ? '⭐ കൂട്ടുകാരുടെ ലിസ്റ്റിൽ • മാറ്റാം' : '☆ കൂട്ടുകാരാക്കാം'}</span><b>⭐</b></button></div>`);
    $('cGo').onclick = () => jumpTo(p); $('cStar').onclick = () => { if (!p.pk) { toast('ഒരു നിമിഷം കഴിഞ്ഞ് നോക്കൂ'); return; } toggleFriend(p); card(pid); };
    const addReport = () => { const ph = photoOf(p); if (!ph || !p.pk || $('cRep')) return; const b = document.createElement('button'); b.id = 'cRep'; b.innerHTML = '<span>🚩 ഈ ഫോട്ടോ മോശമാണ് • റിപ്പോർട്ട്</span><b>⚠️</b>'; $('cStar').parentNode.appendChild(b);
      b.onclick = () => { if (!confirm(C.tr('ഈ ഫോട്ടോ റിപ്പോർട്ട് ചെയ്യണോ? അഡ്മിൻ നോക്കി മാറ്റും.'))) return; C.reportPhoto(p.pk, p.n, ph); C.closePanel(); }; };
    addReport(); loadPhotos([p]).then(addReport);
  }
  function countByTown() { const c = {}; for (const p of list) c[p.town] = (c[p.town] || 0) + 1; return c; }

  // start: my first note, a first look at who's online, then the regular beats
  setTimeout(() => { beat(true); refresh(); friendWatch(); }, 2500);
  setInterval(() => beat(false), 5000); setInterval(friendWatch, 90000); setInterval(async () => { if (Date.now() - fetchedAt > 50000) await refresh(); showCount(); }, 60000); setInterval(showCount, 5000);
  handleJumpArrival();
  return { panel, districtPanel, showCount, total, card, jumpTo, refresh, beat, countByTown, friends, isFriend, toggleFriend, list: () => list, merged, _setList: L => { list = L; fetchedAt = Date.now(); } };
}

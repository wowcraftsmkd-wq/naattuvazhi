// Networking: players in the same town see and hear each other.
// 1) Peer-to-peer (WebRTC via Trystero, signalling over public Nostr relays) for fast moves + voice.
// 2) Nostr relay fallback for moves + chat when a direct link can't be made (some mobile networks).
// 3) Nostr replaceable events for things that last: profiles, star ratings, town leaderboard.
// No accounts, servers or keys from any company: each phone makes its own private key = its account.
import { joinRoom, SimplePool, generateSecretKey, getPublicKey, finalizeEvent, verifyEvent, nip44 } from '../vendor/netlibs.js';

const APP = 'naattuvazhi-v1';
export const RELAYS = ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net', 'wss://relay.nostr.net', 'wss://offchain.pub'];
const K_STATE = 21717, K_CHAT = 21718, K_DATA = 30078;

const hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
const unhex = h => new Uint8Array(h.match(/../g).map(x => parseInt(x, 16)));

// ---------- the account (one per phone / browser) ----------
export function account() {
  let skh = localStorage.getItem('nv_sk');
  if (!skh) { skh = hex(generateSecretKey()); localStorage.setItem('nv_sk', skh); }
  const sk = unhex(skh); const pk = getPublicKey(sk);
  return { sk, pk, pid: pk.slice(0, 12) };
}
export function exportAccount() { return localStorage.getItem('nv_sk'); }
export function importAccount(code) { if (!/^[0-9a-f]{64}$/.test(code)) return false; localStorage.setItem('nv_sk', code); return true; }

let pool = null;
const getPool = () => (pool ||= new SimplePool());
function sign(acc, kind, tags, content) { return finalizeEvent({ kind, created_at: Math.floor(Date.now() / 1000), tags, content }, acc.sk); }
async function publish(acc, kind, tags, content) {
  const ev = sign(acc, kind, tags, content);
  try { await Promise.any(getPool().publish(RELAYS, ev)); return true; } catch { return false; }
}
async function query(filter, ms = 3500) {
  try { return await getPool().querySync(RELAYS, filter, { maxWait: ms }); } catch { return []; }
}

// ---------- lasting data ----------
export const saveProfile = (acc, p) => publish(acc, K_DATA, [['d', 'naattuvazhi:profile'], ['t', 'naattuvazhi-p1']], JSON.stringify(p));
export async function fetchProfile(pk) {
  const evs = await query({ kinds: [K_DATA], authors: [pk], '#d': ['naattuvazhi:profile'], limit: 1 });
  evs.sort((a, b) => b.created_at - a.created_at);
  for (const e of evs) { try { if (verifyEvent(e)) return JSON.parse(e.content); } catch { } }
  return null;
}
export const saveScore = (acc, s) => publish(acc, K_DATA, [['d', 'naattuvazhi:score'], ['t', 'naattuvazhi-lb1']], JSON.stringify(s));
export async function fetchLeaderboard() {
  const evs = await query({ kinds: [K_DATA], '#t': ['naattuvazhi-lb1'], limit: 500 });
  const byPk = new Map();
  for (const e of evs) { const o = byPk.get(e.pubkey); if (!o || o.created_at < e.created_at) byPk.set(e.pubkey, e); }
  const towns = new Map(), players = [];
  for (const e of byPk.values()) {
    let s; try { s = JSON.parse(e.content); } catch { continue; }
    if (!s || typeof s.pts !== 'number' || !s.home) continue; const pts = Math.max(0, Math.min(1e6, s.pts | 0));
    towns.set(s.home, (towns.get(s.home) || 0) + pts); players.push({ pk: e.pubkey, n: String(s.n || '').slice(0, 20), home: s.home, pts, wk: typeof s.wk === 'string' ? s.wk : '', we: Math.max(0, Math.min(1e6, s.we | 0)), lvl: Math.max(0, Math.min(99, s.lvl | 0)) });
  }
  return { towns: [...towns.entries()].sort((a, b) => b[1] - a[1]), all: players.slice(), players: players.sort((a, b) => b.pts - a.pts).slice(0, 20) };
}
// Star ratings: one per account per shop (a replaceable event keyed by the shop, so it can only exist once).
export const saveRating = (acc, town, shop, stars) => publish(acc, K_DATA, [['d', `naattuvazhi:rate:${town}:${shop}`], ['t', 'nv-rate-' + town]], JSON.stringify({ s: stars, shop }));
export async function fetchRatings(town) {
  const evs = await query({ kinds: [K_DATA], '#t': ['nv-rate-' + town], limit: 2000 }, 4000);
  const first = new Map(); // pubkey:shop -> earliest event (the first rating counts)
  for (const e of evs) {
    const d = (e.tags.find(t => t[0] === 'd') || [])[1] || ''; const shop = d.split(':')[3]; if (!shop) continue;
    const k = e.pubkey + ':' + shop; const o = first.get(k); if (!o || o.created_at > e.created_at) first.set(k, e);
  }
  const shops = {}; const mine = {};
  for (const [k, e] of first) {
    let s; try { s = JSON.parse(e.content).s | 0; } catch { continue; } if (s < 1 || s > 5) continue;
    const shop = k.split(':')[1]; const r = shops[shop] ||= { sum: 0, n: 0 }; r.sum += s; r.n++;
    mine[e.pubkey + ':' + shop] = s;
  }
  return { shops, mine };
}

// ---------- shop owners and the Creator Kerala dashboard ----------
// An owner's request (shop details, phone, board photo) is sealed so only the dashboard key can open it.
// The dashboard's decision (approve / reject / remove) is signed by that key; every player checks the signature.
// Approved owners post their own offers, signed by their own account; players show only offers from approved owners.
const newest = evs => { const m = new Map(); for (const e of evs) { const d = (e.tags.find(t => t[0] === 'd') || [])[1] || e.id; const k = e.pubkey + '|' + d; const o = m.get(k); if (!o || o.created_at < e.created_at) m.set(k, e); } return [...m.values()]; };
export async function submitRequest(acc, adminPk, req) {
  const ck = nip44.getConversationKey(acc.sk, adminPk); const id = Date.now().toString(36);
  const ok = await publish(acc, K_DATA, [['d', 'nv-req:' + id], ['t', 'nv-req1'], ['p', adminPk]], nip44.encrypt(JSON.stringify({ ...req, id }), ck));
  return ok ? id : null;
}
export async function fetchRequests(adminSk) {
  const adminPk = getPublicKey(adminSk);
  const evs = newest((await query({ kinds: [K_DATA], '#t': ['nv-req1'], '#p': [adminPk], limit: 500 }, 5000)).filter(verifyEvent));
  const out = [];
  for (const e of evs) { try { const r = JSON.parse(nip44.decrypt(e.content, nip44.getConversationKey(adminSk, e.pubkey))); out.push({ ...r, owner: e.pubkey, ev: e.id, at: e.created_at }); } catch { } }
  return out.sort((a, b) => b.at - a.at);
}
export function adminAccount(skh) { const sk = unhex(skh); return { sk, pk: getPublicKey(sk) }; }
export const newAdminKey = () => hex(generateSecretKey());
export const keyToPk = skh => getPublicKey(unhex(skh));
// decision: { ok, owner, req, shop: { id?, name, type, x, z, photo? } } — d is per owner request, so a later decision replaces it
export const publishDecision = (adminAcc, dec) => publish(adminAcc, K_DATA, [['d', `nv-dec:${dec.owner}:${dec.req}`], ['t', 'nv-dec1'], ['p', dec.owner]], JSON.stringify(dec));
export async function fetchDecisions(adminPk, ms = 3500) {
  if (!adminPk) return [];
  const evs = newest((await query({ kinds: [K_DATA], authors: [adminPk], '#t': ['nv-dec1'], limit: 1000 }, ms)).filter(verifyEvent));
  const out = []; for (const e of evs) { try { const d = JSON.parse(e.content); if (d && d.owner && d.req) out.push({ ...d, at: e.created_at }); } catch { } }
  return out;
}
// offers that approved owners post themselves; deleting = the same offer again with del: true
export const publishOffer = (acc, town, o) => publish(acc, K_DATA, [['d', 'nv-offer:' + o.id], ['t', 'nv-offer1-' + town]], JSON.stringify(o));
export async function fetchOffers(town) {
  const evs = newest((await query({ kinds: [K_DATA], '#t': ['nv-offer1-' + town], limit: 500 }, 4000)).filter(verifyEvent));
  const out = []; for (const e of evs) { try { const o = JSON.parse(e.content); if (o && o.id && !o.del) out.push({ ...o, by: e.pubkey }); } catch { } }
  return out;
}
// ---------- profile photos: fetched for lists, reported by players, removed by the admin ----------
// a short fingerprint of a photo, so a removed photo stays removed while a new one shows
export function phash(s) { let h = 0x811c9dc5; s = String(s || ''); for (let i = 0; i < s.length; i += 7) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16) + ':' + s.length; }
export async function fetchProfiles(pks) {
  const out = new Map(); if (!pks.length) return out;
  const evs = await query({ kinds: [K_DATA], authors: pks.slice(0, 100), '#d': ['naattuvazhi:profile'], limit: 200 }, 3500);
  for (const e of newest(evs)) { if (out.has(e.pubkey) || !verifyEvent(e)) continue; try { const o = JSON.parse(e.content); out.set(e.pubkey, { n: String(o.n || '').slice(0, 20), home: String(o.home || ''), photo: typeof o.photo === 'string' && o.photo.startsWith('data:image/') && o.photo.length < 60000 ? o.photo : '' }); } catch { } }
  return out;
}
// newest profiles, for the dashboard to look over
export async function fetchRecentProfiles(n = 60) {
  const evs = newest(await query({ kinds: [K_DATA], '#t': ['naattuvazhi-p1'], limit: n }, 5000)).filter(verifyEvent);
  return evs.map(e => { try { const o = JSON.parse(e.content); return { pk: e.pubkey, at: e.created_at, n: String(o.n || '').slice(0, 20), home: String(o.home || ''), photo: typeof o.photo === 'string' && o.photo.startsWith('data:image/') ? o.photo : '' }; } catch { return null; } }).filter(p => p && p.photo);
}
export const reportPhoto = (acc, pk, info) => publish(acc, K_DATA, [['d', 'nv-prep:' + pk], ['t', 'nv-prep1'], ['p', pk]], JSON.stringify(info));
export async function fetchPhotoReports() {
  const evs = newest(await query({ kinds: [K_DATA], '#t': ['nv-prep1'], limit: 500 }, 5000)).filter(verifyEvent);
  const by = new Map();
  for (const e of evs) { const pk = (e.tags.find(t => t[0] === 'p') || [])[1]; if (!pk) continue; let o = {}; try { o = JSON.parse(e.content); } catch { } const r = by.get(pk) || { pk, n: '', hashes: new Set(), by: new Set(), at: 0 }; r.by.add(e.pubkey); if (o.h) r.hashes.add(String(o.h)); if (o.n) r.n = String(o.n).slice(0, 20); r.at = Math.max(r.at, e.created_at); by.set(pk, r); }
  return [...by.values()].map(r => ({ ...r, count: r.by.size, hashes: [...r.hashes] })).sort((a, b) => b.count - a.count || b.at - a.at);
}
export const publishHidePhoto = (adminAcc, h, hide = true) => publish(adminAcc, K_DATA, [['d', 'nv-hidep:' + h], ['t', 'nv-hidep1']], JSON.stringify({ h, hide: !!hide }));
export async function fetchHiddenPhotos(adminPk) {
  if (!adminPk) return { hidden: new Set(), seen: new Set() };
  const evs = newest((await query({ kinds: [K_DATA], authors: [adminPk], '#t': ['nv-hidep1'], limit: 1000 }, 4000)).filter(verifyEvent));
  const hidden = new Set(), seen = new Set(); for (const e of evs) { try { const o = JSON.parse(e.content); seen.add(o.h); if (o.hide) hidden.add(o.h); } catch { } }
  return { hidden, seen };
}

// ---- the sevens: one favourite team per player (the vote), and each player's cup record ----
export const saveVote = (acc, v) => publish(acc, K_DATA, [['d', 'nv-7vote'], ['t', 'nv-7vote1']], JSON.stringify(v));
export async function fetchVotes() {
  const evs = await query({ kinds: [K_DATA], '#t': ['nv-7vote1'], limit: 5000 }, 4500); const last = new Map();
  for (const e of evs) { const o = last.get(e.pubkey); if (!o || e.created_at > o.created_at) last.set(e.pubkey, e); }
  const count = {}; const mine = {}; for (const [pk, e] of last) { try { const v = JSON.parse(e.content); if (v && typeof v.team === 'string' && v.team.length < 24) { count[v.team] = (count[v.team] || 0) + 1; mine[pk] = v.team; } } catch { } }
  return { count, voters: last.size, byPk: mine };
}
// Run Kerala Run's next route: one vote per phone (a replaceable event, so a new vote replaces the old), and the
// admin's hand count of Instagram comments per town (only the admin key's event is read)
export const saveRouteVote = (acc, town) => publish(acc, K_DATA, [['d', 'nv-route'], ['t', 'nv-route1']], JSON.stringify({ town }));
export async function fetchRouteVotes(ms = 4500) {
  const evs = await query({ kinds: [K_DATA], '#t': ['nv-route1'], limit: 5000 }, ms); const last = new Map();
  for (const e of evs) { const o = last.get(e.pubkey); if (!o || e.created_at > o.created_at) last.set(e.pubkey, e); }
  const count = {}, byPk = {}; for (const [pk, e] of last) { try { const v = JSON.parse(e.content); if (v && typeof v.town === 'string' && /^[a-z0-9_-]{2,30}$/.test(v.town)) { count[v.town] = (count[v.town] || 0) + 1; byPk[pk] = v.town; } } catch { } }
  return { count, voters: last.size, byPk };
}
export const publishRouteIG = (adminAcc, counts) => publish(adminAcc, K_DATA, [['d', 'nv-routeig'], ['t', 'nv-routeig1']], JSON.stringify({ counts, at: Date.now() }));
export async function fetchRouteIG(adminPk, ms = 4000) {
  const evs = await query({ kinds: [K_DATA], authors: [adminPk], '#d': ['nv-routeig'], limit: 3 }, ms); evs.sort((a, b) => b.created_at - a.created_at);
  for (const e of evs) { try { if (!verifyEvent(e)) continue; const v = JSON.parse(e.content); const out = {}; for (const [k, n] of Object.entries(v.counts || {})) if (/^[a-z0-9_-]{2,30}$/.test(k)) out[k] = Math.max(0, Math.min(1e6, n | 0)); return out; } catch { } }
  return {};
}
export const saveSevensStats = (acc, s) => publish(acc, K_DATA, [['d', 'nv-7st'], ['t', 'nv-7st1']], JSON.stringify(s));
export async function fetchSevensStats() {
  const evs = await query({ kinds: [K_DATA], '#t': ['nv-7st1'], limit: 3000 }, 4500); const last = new Map();
  for (const e of evs) { const o = last.get(e.pubkey); if (!o || e.created_at > o.created_at) last.set(e.pubkey, e); }
  const out = []; for (const [pk, e] of last) { try { const v = JSON.parse(e.content); if (v && typeof v.team === 'string') out.push({ pk, n: String(v.n || '').slice(0, 24), team: v.team, town: String(v.town || '').slice(0, 24), w: v.w | 0, d: v.d | 0, l: v.l | 0, gf: v.gf | 0, cups: v.cups | 0 }); } catch { } }
  return out;
}

// a house note, checked: names cleaned and cut short, numbers kept in range
export function cleanName(s, max = 28) { return String(s || '').replace(/[<>\n\r\t\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max); }
export function validHouse(v, pk) {
  if (!v || typeof v !== 'object' || typeof v.town !== 'string' || !/^[a-z0-9_-]{2,30}$/.test(v.town)) return null;
  const p = v.p | 0; if (p < 0 || p > 400) return null;
  return { pk, town: v.town, p, hn: cleanName(v.hn) || 'വീട്', n: cleanName(v.n, 20), st: Math.abs(v.st | 0) % 4, c: Math.abs(v.c | 0) % 8, d: /^[a-z]{3,20}$/.test(v.d || '') ? v.d : '', at: Math.max(0, +v.at || 0) };
}
// നാട്ടിൽ ഒരു വീട്: one house per phone (a replaceable note), and one ❤️ per visitor per house
export const saveVeedu = (acc, v) => publish(acc, K_DATA, [['d', 'nv-veedu'], ['t', 'nv-veedu1'], ['t', 'nv-veedu1-' + v.town]], JSON.stringify(v));
export async function fetchVeedus(town, ms = 4500) {
  const evs = await query({ kinds: [K_DATA], '#t': [town ? 'nv-veedu1-' + town : 'nv-veedu1'], limit: 5000 }, ms); const last = new Map();
  for (const e of evs) { const o = last.get(e.pubkey); if (!o || e.created_at > o.created_at) last.set(e.pubkey, e); }
  const out = [];
  for (const [pk, e] of last) { try { if (!verifyEvent(e)) continue; const v = validHouse(JSON.parse(e.content), pk); if (v) { v.at = Math.min(v.at || e.created_at * 1000, e.created_at * 1000 + 6e4); out.push(v); } } catch { } }
  return out;
}
export const saveVeeduLike = (acc, ownerPk) => publish(acc, K_DATA, [['d', 'nv-vlike:' + ownerPk], ['t', 'nv-vlike1'], ['p', ownerPk]], '1');
export async function fetchVeeduLikes(ms = 4000) {
  const evs = newest(await query({ kinds: [K_DATA], '#t': ['nv-vlike1'], limit: 5000 }, ms)); const c = {}; const seen = new Set();
  for (const e of evs) { const p = (e.tags.find(t => t[0] === 'p') || [])[1]; if (!p || !/^[0-9a-f]{64}$/.test(p) || p === e.pubkey) continue; const k = e.pubkey + p; if (seen.has(k)) continue; seen.add(k); c[p] = (c[p] || 0) + 1; }
  return c;
}

// offers the dashboard took down
export const publishHide = (adminAcc, offerId) => publish(adminAcc, K_DATA, [['d', 'nv-hide:' + offerId], ['t', 'nv-hide1']], JSON.stringify({ offer: offerId }));
export async function fetchHidden(adminPk) {
  if (!adminPk) return [];
  const evs = (await query({ kinds: [K_DATA], authors: [adminPk], '#t': ['nv-hide1'], limit: 500 })).filter(verifyEvent);
  return evs.map(e => { try { return JSON.parse(e.content).offer; } catch { return null; } }).filter(Boolean);
}

// ---------- weather vote: it rains in a town only when most players there want rain ----------
export const saveRainVote = (acc, town, yes) => publish(acc, K_DATA, [['d', 'nv-wx:' + town], ['t', 'nv-wx1-' + town]], JSON.stringify({ rain: !!yes }));
export async function fetchRainVotes(town, mins = 30) {
  const since = Math.floor(Date.now() / 1000) - mins * 60;
  const evs = newest((await query({ kinds: [K_DATA], '#t': ['nv-wx1-' + town], since, limit: 500 }, 3000)).filter(e => e.created_at >= since && verifyEvent(e)));
  let yes = 0, no = 0; for (const e of evs) { try { JSON.parse(e.content).rain ? yes++ : no++; } catch { } }
  return { yes, no };
}

// ---------- who is online anywhere in Kerala ----------
// Each player sends a small "I'm here" note about once a minute: name, home, the town and section they are in,
// a rough spot, what they're doing and whether others may jump to them. A note older than ~2.5 minutes means offline.
export const onlineBeat = (acc, p) => publish(acc, K_DATA, [['d', 'nv-on'], ['t', 'nv-on1']], JSON.stringify(p));
function readOnline(evs) {
  const out = [];
  for (const e of newest(evs)) {
    let o; try { o = JSON.parse(e.content); } catch { continue; } if (!o || typeof o.town !== 'string') continue;
    out.push({ pk: e.pubkey, pid: e.pubkey.slice(0, 12), t: e.created_at, n: String(o.n || '').slice(0, 20), home: String(o.home || ''), town: o.town.slice(0, 40), s: Math.max(1, o.s | 0),
      x: +o.x || 0, z: +o.z || 0, act: String(o.act || '').slice(0, 40), open: o.open !== false, lk: typeof o.lk === 'string' ? o.lk.slice(0, 40) : '', lvl: Math.max(0, Math.min(99, o.lvl | 0)), ab: /^[a-z]{2}$/.test(o.ab || '') ? o.ab : '' });
  }
  return out;
}
export async function fetchOnline(mins = 2.5) { return readOnline(await query({ kinds: [K_DATA], '#t': ['nv-on1'], since: Math.floor(Date.now() / 1000) - Math.round(mins * 60), limit: 500 }, 3500)); }
export async function fetchOnlineOf(pks, mins = 2.5) { if (!pks.length) return []; return readOnline(await query({ kinds: [K_DATA], authors: pks.slice(0, 100), '#t': ['nv-on1'], since: Math.floor(Date.now() / 1000) - Math.round(mins * 60) }, 3000)); }

// ---------- invites: who joined by whose link ----------
// A new player who came by a link says so once (signed by their own key). The inviter counts these notes.
export const claimRef = (acc, refPk, p) => publish(acc, K_DATA, [['d', 'nv-ref'], ['t', 'nv-ref1'], ['p', refPk]], JSON.stringify(p));
export async function fetchMyRefs(pk) {
  const evs = newest(await query({ kinds: [K_DATA], '#t': ['nv-ref1'], '#p': [pk], limit: 500 }, 3500));
  return evs.filter(e => verifyEvent(e) && e.pubkey !== pk).map(e => { let o = {}; try { o = JSON.parse(e.content); } catch { } return { pk: e.pubkey, n: String(o.n || '').slice(0, 20), home: String(o.home || ''), t: e.created_at }; });
}
export async function fetchRefBoard() {
  const evs = newest(await query({ kinds: [K_DATA], '#t': ['nv-ref1'], limit: 2000 }, 4000)); const c = {};
  for (const e of evs) { const p = (e.tags.find(t => t[0] === 'p') || [])[1]; if (p && /^[0-9a-f]{64}$/.test(p) && p !== e.pubkey) c[p] = (c[p] || 0) + 1; }
  return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 10);
}

// ---------- town sections ----------
// Every phone links straight to every other phone in its room, so a room stays small and smooth.
// When a town gets busy it opens more sections (ഭാഗം 2, 3, ...) of the same town; friends who
// come by an invite link land in the same section as the one who invited them, if it has room.
export const SECTION_CAP = 20;
export const hereBeat = (acc, town, sec) => publish(acc, K_DATA, [['d', 'nv-here:' + town], ['t', 'nv-here1-' + town]], JSON.stringify({ s: sec }));
export async function sectionCounts(town) {
  const evs = newest(await query({ kinds: [K_DATA], '#t': ['nv-here1-' + town], since: Math.floor(Date.now() / 1000) - 150 }, 2500));
  const c = {}; for (const e of evs) { try { const s = JSON.parse(e.content).s | 0; if (s >= 1 && s <= 999) c[s] = (c[s] || 0) + 1; } catch { } }
  return c;
}
export async function pickSection(town, want, me) {
  let c = {}; try { c = await sectionCounts(town); } catch { }
  if (me && c[me.s]) c[me.s]--; // don't count my own last beat
  if (want >= 1 && (c[want] || 0) < SECTION_CAP) return want;
  for (let s = 1; s < 1000; s++) if ((c[s] || 0) < SECTION_CAP) return s;
  return 1;
}

// ---------- live town room ----------
export function joinTown(town, acc, h, sec = 1) {
  const roomId = 'town-' + town + (sec > 1 ? '-' + sec : '');
  const peers = new Map(); // peerId -> pid
  let room = null, sendState = null, sendChat = null, sendProf = null, myStream = null;
  let lastRelayState = 0, closed = false; const seen = new Set();
  const status = { p2p: 0, relay: false };
  // voice goes only to players close by: my microphone is linked to a phone only while that player is near me
  const sentTo = new Set(); let nearPids = new Set();
  const syncVoice = () => {
    if (!room || !myStream) return;
    for (const [peerId, pid] of peers) {
      const want = nearPids.has(pid);
      if (want && !sentTo.has(peerId)) { sentTo.add(peerId); room.addStream(myStream, { target: peerId }).catch(() => sentTo.delete(peerId)); }
      else if (!want && sentTo.has(peerId)) { sentTo.delete(peerId); try { room.removeStream(myStream, peerId); } catch { } }
    }
  };

  try {
    room = joinRoom({ appId: APP, relayConfig: { urls: RELAYS } }, roomId);
    const st = room.makeAction('st'); sendState = (d) => st.send(d).catch(() => { });
    st.onMessage((d, ctx) => { if (d && d.id) { peers.set(ctx.peerId, d.id); h.onState(d, 'p2p', ctx.peerId); } });
    const ch = room.makeAction('ch'); sendChat = (d) => ch.send(d).catch(() => { });
    ch.onMessage((d) => { if (d && d.mid && !seen.has(d.mid)) { seen.add(d.mid); h.onChat(d); } });
    const pf = room.makeAction('pf'); sendProf = (d, target) => pf.send(d, target ? { target } : undefined).catch(() => { });
    pf.onMessage((d) => { if (d && d.pid) h.onProfile(d); });
    room.onPeerJoin(({ peerId }) => { status.p2p++; h.onProfileRequest?.((p) => sendProf(p, peerId)); syncVoice(); });
    room.onPeerLeave(({ peerId }) => { status.p2p = Math.max(0, status.p2p - 1); const pid = peers.get(peerId); peers.delete(peerId); sentTo.delete(peerId); if (pid) h.onLeave(pid); });
    room.onPeerStream((stream, { peerId }) => { h.onStream(stream, () => peers.get(peerId)); });
    room.onError?.((e) => console.warn('room', e));
  } catch (e) { console.warn('p2p unavailable', e); }

  // Relay fallback: lower rate, but works where direct links fail.
  const tag = 'nv1-' + town + (sec > 1 ? '-' + sec : ''); let sub = null;
  try {
    sub = getPool().subscribeMany(RELAYS, { kinds: [K_STATE, K_CHAT], '#t': [tag], since: Math.floor(Date.now() / 1000) - 20 }, {
      onevent(e) {
        if (closed || e.pubkey === acc.pk) return; status.relay = true;
        let d; try { d = JSON.parse(e.content); } catch { return; }
        if (!d || typeof d !== 'object') return;
        d.pk = e.pubkey;
        if (e.kind === K_STATE) { if (d.id === e.pubkey.slice(0, 12)) h.onState(d, 'relay'); }
        else if (d.mid && !seen.has(d.mid)) { seen.add(d.mid); d.pid = e.pubkey.slice(0, 12); h.onChat(d); }
      },
    });
  } catch (e) { console.warn('relay sub failed', e); }

  return {
    status,
    state(s) {
      if (sendState) try { sendState(s); } catch { }
      const now = Date.now();
      if (now - lastRelayState > (status.p2p ? 4000 : 1400)) { // relay copy is a backup once phones link directly
        lastRelayState = now; const ev = sign(acc, K_STATE, [['t', tag]], JSON.stringify(s)); try { getPool().publish(RELAYS, ev).forEach(p => p.catch(() => { })); } catch { } }
    },
    chat(c) {
      seen.add(c.mid);
      if (sendChat) try { sendChat(c); } catch { }
      const ev = sign(acc, K_CHAT, [['t', tag]], JSON.stringify(c)); try { getPool().publish(RELAYS, ev).forEach(p => p.catch(() => { })); } catch { }
    },
    profile(p) { if (sendProf) try { sendProf(p); } catch { } },
    async voice(stream) { myStream = stream; sentTo.clear(); syncVoice(); },
    voiceNear(pids) { nearPids = pids; syncVoice(); },
    voiceLinks: () => sentTo.size,
    leave() { closed = true; try { room?.leave(); } catch { } try { sub?.close(); } catch { } },
  };
}

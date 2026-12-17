// Networking: players in the same town see and hear each other.
// 1) Peer-to-peer (WebRTC via Trystero, signalling over public Nostr relays) for fast moves + voice.
// 2) Nostr relay fallback for moves + chat when a direct link can't be made (some mobile networks).
// 3) Nostr replaceable events for things that last: profiles, star ratings, town leaderboard.
// No accounts, servers or keys from any company: each phone makes its own private key = its account.
import { joinRoom, SimplePool, generateSecretKey, getPublicKey, finalizeEvent, verifyEvent } from '../vendor/netlibs.js';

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
    towns.set(s.home, (towns.get(s.home) || 0) + pts); players.push({ n: String(s.n || '').slice(0, 20), home: s.home, pts });
  }
  return { towns: [...towns.entries()].sort((a, b) => b[1] - a[1]), players: players.sort((a, b) => b.pts - a.pts).slice(0, 20) };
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

// ---------- live town room ----------
export function joinTown(town, acc, h) {
  const roomId = 'town-' + town;
  const peers = new Map(); // peerId -> pid
  let room = null, sendState = null, sendChat = null, sendProf = null, myStream = null;
  let lastRelayState = 0, closed = false; const seen = new Set();
  const status = { p2p: 0, relay: false };

  try {
    room = joinRoom({ appId: APP, relayConfig: { urls: RELAYS } }, roomId);
    const st = room.makeAction('st'); sendState = (d) => st.send(d).catch(() => { });
    st.onMessage((d, ctx) => { if (d && d.id) { peers.set(ctx.peerId, d.id); h.onState(d, 'p2p', ctx.peerId); } });
    const ch = room.makeAction('ch'); sendChat = (d) => ch.send(d).catch(() => { });
    ch.onMessage((d) => { if (d && d.mid && !seen.has(d.mid)) { seen.add(d.mid); h.onChat(d); } });
    const pf = room.makeAction('pf'); sendProf = (d, target) => pf.send(d, target ? { target } : undefined).catch(() => { });
    pf.onMessage((d) => { if (d && d.pid) h.onProfile(d); });
    room.onPeerJoin(({ peerId }) => { status.p2p++; h.onProfileRequest?.((p) => sendProf(p, peerId)); if (myStream) room.addStream(myStream, { target: peerId }).catch(() => { }); });
    room.onPeerLeave(({ peerId }) => { status.p2p = Math.max(0, status.p2p - 1); const pid = peers.get(peerId); peers.delete(peerId); if (pid) h.onLeave(pid); });
    room.onPeerStream((stream, { peerId }) => { h.onStream(stream, () => peers.get(peerId)); });
    room.onError?.((e) => console.warn('room', e));
  } catch (e) { console.warn('p2p unavailable', e); }

  // Relay fallback: lower rate, but works where direct links fail.
  const tag = 'nv1-' + town; let sub = null;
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
      if (now - lastRelayState > 1400) { lastRelayState = now; const ev = sign(acc, K_STATE, [['t', tag]], JSON.stringify(s)); try { getPool().publish(RELAYS, ev).forEach(p => p.catch(() => { })); } catch { } }
    },
    chat(c) {
      seen.add(c.mid);
      if (sendChat) try { sendChat(c); } catch { }
      const ev = sign(acc, K_CHAT, [['t', tag]], JSON.stringify(c)); try { getPool().publish(RELAYS, ev).forEach(p => p.catch(() => { })); } catch { }
    },
    profile(p) { if (sendProf) try { sendProf(p); } catch { } },
    async voice(stream) { myStream = stream; if (room) room.addStream(stream).catch(e => console.warn(e)); },
    leave() { closed = true; try { room?.leave(); } catch { } try { sub?.close(); } catch { } },
  };
}

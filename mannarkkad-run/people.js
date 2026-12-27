// Run Kerala Run: the people. Real rigged, rounded 3D people (Quaternius "Animated Men / Women", CC0, the same models
// Naattuvazhi uses), dressed by the game in Kerala clothes: shirt and folded mundu, school churidar, saree, lungi.
// Their own animations (run, jump, walk, idle, clap) drive them; a slide and a fall are made from those poses
// by tilting the whole body from the feet. Falls back to the drawn chibis if the models could not load.
import * as THREE from 'three';
import { makeCharacter, makeRigCharacter, ubcReady, rigReady, rigSkirts, playRig } from '../js/character.js';
import { makeChibi, animChibi } from './chars.js';
import { GLTFLoader } from '../vendor/gltf/GLTFLoader.js';
import { MXP, makeMx, animMx, mxReady, movesReady } from './mxpeople.js';

// motion-captured moves from Mixamo (Adobe), already moved onto these people's skeleton: a real fast run, sprint,
// running jump, slide, stumble, fall, cheer, idle, walk and wave
let MX = null;
export function loadMoves(url) { return new Promise(res => new GLTFLoader().load(url, g => { MX = {}; for (const c of g.animations) MX[c.name] = c; res(true); }, undefined, () => res(false))); }
const ONCE = { jump: 1, slide: 1, stumble: 1, fall: 1 };

// who they are: the two heroes and the people on the street
export const LOOKS = {
  appu: { sx: 0, age: 1, sk: 1, hair: 0, top: 4, bot: 0, md: 1, ft: 2 },          // blue check shirt, folded white mundu, sandals
  ammu: { sx: 1, age: 1, sk: 2, hair: 0, top: 20, bot: 9, ft: 2 },               // school churidar with white pants, plait
  street: [
    { sx: 0, age: 2, sk: 0, top: 0, bot: 2, mu: 1, ft: 1 },                      // white shirt, kalli mundu, moustache
    { sx: 1, age: 2, sk: 1, top: 14, bot: 8, hair: 1, ft: 2 },                   // red saree
    { sx: 0, age: 3, sk: 2, top: 9, bot: 0, mu: 1, ft: 2 },                      // old man in kurta and white mundu
    { sx: 0, age: 0, sk: 1, top: 6, bot: 7, ft: 3 },                             // a kid in a yellow tee and shorts
    { sx: 1, age: 1, sk: 3, top: 11, bot: 9, hair: 2, ft: 1 },                   // pink churidar
    { sx: 0, age: 1, sk: 3, top: 5, bot: 4, ft: 3 },                             // red check shirt, jeans
    { sx: 1, age: 2, sk: 0, top: 13, bot: 8, hair: 1, ft: 2 },                   // kasavu saree
    { sx: 0, age: 1, sk: 4, top: 7, bot: 3, beard: 1, ft: 1 },                   // green tee, kaavi mundu
  ],
};

const CHIBI = { appu: { kind: 'boy', skin: '#a26a3e', shirt: '#3d6fb6', low: '#f7f4ea' }, ammu: { kind: 'girl', skin: '#c1844f', shirt: '#d9628f', low: '#fff3f7', shawl: '#f4d35e' } };
const CHIBI_ST = ['man', 'saree', 'oldman', 'kid', 'woman', 'man', 'saree', 'kid'];

export function makePerson(look, key, i = 0) {
  const g = new THREE.Group();
  { // real-looking Mixamo people first, when their file is in
    const cfg = key === 'appu' ? MXP.appu : key === 'ammu' ? MXP.ammu : MXP.street[i % MXP.street.length];
    if (movesReady() && mxReady(cfg.m)) { const b = makeMx(cfg); if (b) { const pose = new THREE.Group(); g.add(pose); pose.add(b); g.userData = { pose, mxb: b, handR: b.userData.handR, acc: 0, st: '', key, i }; return g; } } }
  if (!rigReady() && !ubcReady()) { const c = makeChibi(CHIBI[key] || { kind: CHIBI_ST[i % CHIBI_ST.length] }); g.add(c); g.userData = { chibi: c, handR: c.userData.handR }; return g; }
  const pose = new THREE.Group(); g.add(pose);
  // realistic people first (Quaternius Universal Base Characters: real proportions, smooth body, face), the stylised ones if those failed
  const real = ubcReady(); const ch = real ? makeRigCharacter(look) : makeCharacter(look);
  if (real && look.age === 0) ch.scale.setScalar(0.68);
  const ink = []; ch.traverse(o => { if (o.userData.ink) ink.push(o); }); ink.forEach(o => o.parent.remove(o)); // natural light: no cartoon outline
  ch.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
  if (look.md) { // a folded mundu (madakki kuthu) stops at the knee: free to run, and the shins show below it
    for (const sk of ch.userData.skirts || []) sk.scale.y *= 0.6;
    ch.traverse(o => { const U = o.material?.userData?.U; if (U?.uHideLo) U.uHideLo.value = 0.5; }); }
  pose.add(ch);
  g.userData = { pose, ch, handR: ch.userData.handR, acc: 0, st: '' };
  if (real && MX) { const cu = ch.userData; g.userData.mx = {}; for (const [k, c] of Object.entries(MX)) { const a = cu.mixer.clipAction(c); if (ONCE[k]) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; } g.userData.mx[k] = a; } for (const a of Object.values(cu.acts || {})) a.stop(); cu.acts = {}; }
  return g;
}

// put a thing in the right hand at a real size, whatever scale the hand's bone has
const _s = new THREE.Vector3();
export function holdInHand(g, obj, size = 1.25) {
  const h = g.userData.handR; if (!h) return; h.add(obj); g.updateMatrixWorld(true); h.getWorldScale(_s); const k = 1 / (_s.x || 1);
  obj.scale.setScalar(size * k * (g.userData.chibi ? 1 : 0.62));
  if (g.userData.mxb) { obj.position.set(0, 0.09 * k, 0.03 * k); obj.rotation.set(0, 0, 0); return; } obj.position.set(0, g.userData.chibi ? -0.06 : -0.06 * k, g.userData.chibi ? 0.04 : 0.03 * k); obj.rotation.set(0, 0, 0);
}

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
// st: idle | walk | run | jump | slide | stumble | cheer | fall
export function animPerson(g, st, dt, speed, t, far = 0) {
  const u = g.userData;
  if (u.chibi) { animChibi(u.chibi, st, dt, speed, t); return; }
  if (u.mxb) { u.acc += dt; if (far > 45 && u.acc < 0.12) return; const step = u.acc; u.acc = 0; animMx(u.mxb, st, step, speed, t, far, u); return; }
  u.acc += dt; if (far > 45 && u.acc < 0.12) return; const step = u.acc; u.acc = 0;
  if (u.mx) { mxAnim(u, st, step, speed, t, far); return; }
  const cu = u.ch.userData; let key = 'idle', ts = 1, tx = 0, ty = 0, tz = 0;
  if (st === 'run') { key = 'run'; ts = clamp(speed / 6.5, 0.9, 1.55); }
  else if (st === 'jump') { key = cu.acts.jump ? 'jump' : 'run'; ts = 1.15; }
  else if (st === 'slide') { key = cu.acts.sit ? 'sit' : 'run'; tx = -0.62; ty = -0.4; }
  else if (st === 'stumble') { key = 'run'; ts = 1.1; tx = 0.3; tz = Math.sin(t * 20) * 0.2; }
  else if (st === 'cheer') key = cu.acts.dance ? 'dance' : 'idle';
  else if (st === 'walk') { key = 'walk'; ts = clamp(speed / 1.3, 0.6, 1.6); }
  else if (st === 'fall') { key = 'idle'; tx = 1.45; ty = -0.05; }
  playRig(u.ch, key, st === 'jump' || u.st === 'jump' ? 0.08 : 0.18); u.st = st;
  if (cu.acts[key]) cu.acts[key].timeScale = ts;
  cu.mixer.update(step);
  const k = Math.min(1, step * (st === 'fall' ? 5 : 12)); const P = u.pose;
  P.rotation.x += (tx - P.rotation.x) * k; P.rotation.z += (tz - P.rotation.z) * k; P.position.y += (ty - P.position.y) * k;
  if (far < 30) rigSkirts(u.ch, t, st === 'slide');
}

// the Mixamo moves: each game state picks a move, fades over in a fifth of a second; the one-off moves (jump, slide,
// stumble, fall) start from the top every time and are sped to fit the game's own timing
const STATE = { run: 'run', jump: 'jump', slide: 'slide', stumble: 'stumble', fall: 'fall', cheer: 'cheer', idle: 'idle', walk: 'walk' };
const FIT = { jump: 0.85, slide: 0.95, stumble: 0.75, fall: 1.4 }; // seconds the game gives each one-off move
function mxAnim(u, st, dt, speed, t, far) {
  const key = STATE[st] || 'idle'; const A = u.mx; const a = A[key] || A.run; if (!a) return;
  if (u.st !== st) { const prev = u.cur; a.reset(); a.setEffectiveWeight(1); a.play(); if (prev && prev !== a) prev.crossFadeTo(a, ONCE[key] || ONCE[u.st] ? 0.1 : 0.2, false); u.cur = a; u.st = st; }
  if (key === 'run') a.timeScale = clamp(speed / 9, 0.85, 1.35);
  else if (key === 'walk') a.timeScale = clamp(speed / 1.3, 0.7, 1.4);
  else if (FIT[key]) a.timeScale = a.getClip().duration / FIT[key];
  u.ch.userData.mixer.update(dt);
  const P = u.pose; P.rotation.x *= 0.8; P.rotation.z *= 0.8; P.position.y *= 0.8; // any old tilt fades out
  if (far < 30) rigSkirts(u.ch, t, false);
}

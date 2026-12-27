// Run Kerala Run: real-looking people from Mixamo (Adobe), each with its own textures, moved by Mixamo's motion-captured
// moves (fast run, running jump, slide, stumble, fall, cheer, idle, walk). Dressed for Kerala by the game: a folded mundu
// or a lungi in place of trousers, a kameez over churidar pants, shirt colours. Each person is one small file
// (models/mx/*.glb, 1.4 to 3 MB), loaded only when needed; everyone shares the one moves file.
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/gltf/GLTFLoader.js';
import { clone as skelClone } from '../vendor/gltf/SkeletonUtils.js';
import { clothSkirt, rigSkirts } from '../js/character.js';

const BASE = '../models/mx/'; const VER = '1';
const HIPS = { brian: 99.16, timmy: 64.03, roth: 98.99, elizabeth: 99.97, martha: 97.76, joe: 99.57, jody: 93.83, bryce: 96.37 }, YBOT = 99.79;
// who wears what: hide = parts taken off, tint = colour on a part (the part's own texture shows through), skirt = cloth from the waist
export const MXP = {
  appu: { m: 'bryce', tint: { Shirt: '#c62828' }, hide: /Shorts/, skirt: ['mundu', { mundu: 'kasavu', folded: true }] },
  ammu: { m: 'elizabeth', tint: { Shirt: '#9cc9ee', Pants: '#f4f4f4' }, skirt: ['kameez', { c: '#9cc9ee', len: 0.5 }] },
  street: [
    { m: 'brian', tint: { Shirt: '#f5f5f0' }, hide: /Pants/, skirt: ['mundu', { mundu: 'lungi' }] },   // white shirt and a kalli mundu
    { m: 'jody', tint: { Shirt: '#d9628f', Pants: '#f6f1e6' }, skirt: ['kameez', { c: '#d9628f', len: 0.5 }] }, // pink churidar
    { m: 'joe' },                                                                                     // office man
    { m: 'martha', tint: { Suit: '#7b2d8b' }, hide: /Pants/, skirt: ['saree', { c: '#7b2d8b', bd: '#f2c14e' }] }, // purple saree under a jacket
    { m: 'roth', tint: { Shirt: '#f3e9d2' }, hide: /Pants/, skirt: ['mundu', { mundu: 'kasavu' }] },  // set-mundu (kasavu) with a cream blouse
  ],
};
const loader = new GLTFLoader(); const SRC = {}, WAIT = {}; let MOVES = null; const CLIPS = {};
export const mxReady = name => !!SRC[name];
export const movesReady = () => !!MOVES;
export function loadMxMoves() { return new Promise(res => loader.load(BASE + 'moves.glb?v=' + VER, g => { MOVES = {}; for (const c of g.animations) MOVES[c.name] = c; res(true); }, undefined, () => res(false))); }
export function loadMx(name) {
  if (SRC[name]) return Promise.resolve(true); if (WAIT[name]) return WAIT[name];
  return (WAIT[name] = new Promise(res => loader.load(BASE + name + '.glb?v=' + VER, g => { SRC[name] = g.scene; res(true); }, undefined, () => res(false))));
}
// the moves fitted to one person's hip height (the moves were made on a figure with hips at 99.8 cm)
function clipsFor(name, pre) {
  if (CLIPS[name]) return CLIPS[name]; const k = (HIPS[name] || YBOT) / YBOT; const out = {};
  for (const [n, c] of Object.entries(MOVES)) { const cc = c.clone(); for (const t of cc.tracks) t.name = t.name.replace(/^mixamorig\d*/, pre); for (const t of cc.tracks) if (/Hips\.position$/.test(t.name)) { const v = t.values = t.values.slice(); for (let i = 0; i < v.length; i++) v[i] *= k; } out[n] = cc; }
  return (CLIPS[name] = out);
}
const LITE = () => globalThis.NV_LOOK !== 'natural';
// a part to be re-dyed keeps only a soft trace of its folds and stitching (stripes and denim go), so the new colour reads true
const SOFT = new Map();
function softMap(map) {
  if (!map || !map.image) return map; if (SOFT.has(map)) return SOFT.get(map);
  const im = map.image, w = Math.min(512, im.width || 512), c = document.createElement('canvas'); c.width = c.height = w; const x = c.getContext('2d'); x.drawImage(im, 0, 0, w, w);
  const d = x.getImageData(0, 0, w, w), p = d.data; for (let i = 0; i < p.length; i += 4) { const l = (p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11) / 255; const v = Math.round(255 * (0.82 + 0.18 * l)); p[i] = p[i + 1] = p[i + 2] = v; } x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.flipY = map.flipY; t.colorSpace = map.colorSpace; t.wrapS = map.wrapS; t.wrapT = map.wrapT; SOFT.set(map, t); return t;
}
const ONCE = { jump: 1, slide: 1, stumble: 1, fall: 1 };
export function makeMx(cfg) {
  const src = SRC[cfg.m]; if (!src || !MOVES) return null;
  const body = new THREE.Group(); const model = skelClone(src); body.add(model);
  // each Mixamo person names its bones with its own number (mixamorig1Hips, mixamorig7Hips…): the moves are renamed to match
  const bones = {}; let pre = 'mixamorig'; model.traverse(o => { if (!o.isBone) return; const m = o.name.match(/^(mixamorig\d*):?(.+)$/); if (!m) return; if (m[2] === 'Hips' && !bones.Hips) pre = m[1]; if (!bones[m[2]]) bones[m[2]] = o; });
  model.traverse(o => {
    if (!o.isMesh) return; o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false;
    if (cfg.hide && cfg.hide.test(o.name)) { o.visible = false; return; }
    const part = Object.keys(cfg.tint || {}).find(k => o.name.includes(k));
    let m = o.material; if (LITE() || part) { const nm = LITE() ? new THREE.MeshLambertMaterial({ map: m.map, color: m.color, alphaTest: m.alphaTest, side: m.side }) : m.clone(); if (part) { nm.color = new THREE.Color(cfg.tint[part]); nm.map = softMap(m.map); } o.material = nm; }
  });
  const u = body.userData; u.bones = { thigh_l: bones.LeftUpLeg, calf_l: bones.LeftLeg, foot_l: bones.LeftFoot, thigh_r: bones.RightUpLeg, calf_r: bones.RightLeg, foot_r: bones.RightFoot, pelvis: bones.Hips }; u.skirts = [];
  u.handR = bones.RightHand;
  if (cfg.skirt) { // cloth from the waist, sized to this person's hips
    const [kind, o] = cfg.skirt; const sk = clothSkirt(kind, o); const hipY = (HIPS[cfg.m] || YBOT) / 100; const s = kind === 'kameez' ? 0.82 : 0.6;
    const len = sk.userData.len || 0.8; const want = kind === 'kameez' ? hipY * 0.62 : o.folded ? hipY * 0.55 : hipY + 0.03;
    sk.scale.set(s, want / len, s); sk.userData.s0 = s; sk.position.y = hipY + (kind === 'kameez' ? 0.12 : 0.1); sk.userData.give = 0.7; sk.userData.cap = 1.6; sk.castShadow = true; body.add(sk); u.skirts.push(sk);
  }
  const mixer = new THREE.AnimationMixer(model); const acts = {};
  for (const [n, c] of Object.entries(clipsFor(cfg.m, pre))) { const a = mixer.clipAction(c); if (ONCE[n]) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; } acts[n] = a; }
  u.mixer = mixer; u.acts = acts; u.mxp = true;
  return body;
}
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const FIT = { jump: 0.85, slide: 0.95, stumble: 0.75, fall: 1.4 };
export function animMx(body, st, dt, speed, t, far, holder) {
  const u = body.userData; const key = { run: 'run', jump: 'jump', slide: 'slide', stumble: 'stumble', fall: 'fall', cheer: 'cheer', idle: 'idle', walk: 'walk' }[st] || 'idle';
  const a = u.acts[key] || u.acts.run;
  if (holder.st !== st) { const prev = holder.cur; a.reset(); a.setEffectiveWeight(1); a.play(); if (prev && prev !== a) prev.crossFadeTo(a, ONCE[key] || ONCE[holder.st] ? 0.1 : 0.2, false); holder.cur = a; holder.st = st; }
  if (key === 'run') a.timeScale = clamp(speed / 9, 0.85, 1.35); else if (key === 'walk') a.timeScale = clamp(speed / 1.3, 0.7, 1.4); else if (FIT[key]) a.timeScale = a.getClip().duration / FIT[key];
  u.mixer.update(dt);
  if (u.skirts.length && far < 30) rigSkirts(body, t, false);
}

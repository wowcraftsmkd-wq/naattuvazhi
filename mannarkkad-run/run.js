// Mannarkkad Run (മണ്ണാർക്കാട് ഓട്ടം): an endless runner through Mannarkkad town. Original game by Creator Kerala.
// Appu (or Ammu) has just got off the bus with the day's lunch, rice packed in banana leaf. Tiger, the bus stand's
// street dog, has smelt it. Three lanes, swipe to change lane, jump, slide, and take the turns at the junctions.
import * as THREE from 'three';
import { skyMaterial, waterMaterial, setGfx } from '../js/gfx.js';
import { loadRig, loadRigUBC } from '../js/character.js';
import * as S from './scene.js';
import * as A from './audio.js';
import { makeTiger, animTiger } from './chars.js';
import { makePerson, animPerson, holdInHand, loadMoves, LOOKS as PLOOKS } from './people.js';
import { loadMx, loadMxMoves, MXP } from './mxpeople.js';

const $ = id => document.getElementById(id);
const R = Math.random, rr = (a, b) => a + R() * (b - a), pick = a => a[(R() * a.length) | 0], clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const LANE = S.LANE, ROAD = S.ROAD, JW = ROAD + 2.6; // half size of a junction crossing
const URL_SELF = 'https://wowcraftsmkd-wq.github.io/naattuvazhi/mannarkkad-run/';

// ---------------- words ----------------
let LANG = (() => { try { const s = localStorage.getItem('nv_lang'); if (s === 'en' || s === 'ml') return s; } catch (e) { } return 'ml'; })();
const TX = {
  title: ['റൺ കേരള റൺ', 'Run Kerala Run'], route1: ['Route 1: മണ്ണാർക്കാട്', 'Route 1: Mannarkkad'], nextTown: ['അടുത്തത് നിങ്ങളുടെ നാട്?', 'Your town next?'], voteNow: ['വോട്ട് ചെയ്യൂ ›', 'Vote ›'], tag: ['പൊതിച്ചോറുമായി ഓടെടാ ഓട്ടം!', 'Run with the lunch packet!'],
  story: ['ബസ്സിറങ്ങിയതേയുള്ളൂ, ഉച്ചയ്ക്കത്തെ പൊതിച്ചോറ് കയ്യിൽ. മണം പിടിച്ച് ബസ് സ്റ്റാൻഡിലെ ടൈഗർ പിന്നാലെ! കോയിൻ പെറുക്കി, വണ്ടികൾ വെട്ടിച്ച് ഓടിക്കോ.', "Just off the bus with today's lunch packet, and Tiger, the bus stand dog, has smelt it! Grab coins, dodge the traffic, run!"],
  best: ['ബെസ്റ്റ്', 'Best'], today: ['ഇന്ന്', 'Today'], appu: ['അപ്പു', 'Appu'], ammu: ['അമ്മു', 'Ammu'], play: ['ഓടാം!', 'RUN!'], shop: ['കട', 'Shop'], missions: ['ദൗത്യങ്ങൾ', 'Missions'],
  express: ['എക്സ്പ്രസ്', 'Express'], home: ['നാട്ടുവഴി', 'Naattuvazhi'], ctrlHelp: ['സ്വൈപ്പ് ചെയ്ത് കളിക്കാം, കീബോർഡിൽ ആരോ കീകൾ', 'Swipe to play · arrow keys on a computer'],
  misHelp: ['ഓരോ ദൗത്യം തീരുമ്പോഴും സ്കോർ ഗുണനം കൂടും, കോയിനും കിട്ടും.', 'Each mission done raises your score multiplier and pays coins.'],
  paused: ['നിർത്തി', 'Paused'], resume: ['തുടരാം', 'Resume'], quit: ['മെനുവിലേക്ക്', 'Main menu'], padOn: ['സ്ക്രീൻ ബട്ടണുകൾ: ഓൺ', 'Screen buttons: on'], padOff: ['സ്ക്രീൻ ബട്ടണുകൾ: ഓഫ്', 'Screen buttons: off'],
  distance: ['ദൂരം', 'Distance'], coins: ['കോയിൻ', 'Coins'], reached: ['എത്തിയത്', 'Reached'], again: ['വീണ്ടും ഓടാം', 'Run again'], menu: ['മെനു', 'Menu'],
  overDog: ['ടൈഗർ പൊതിച്ചോറ് കൊണ്ടുപോയി!', 'Tiger got the lunch!'], overCrash: ['ഇടിച്ചു വീണു!', 'Crashed!'], overWall: ['തിരിയാൻ മറന്നു!', 'Forgot to turn!'],
  whyCaught: ['രണ്ടു തവണ തട്ടിവീണു, ടൈഗർ പിടിച്ചു.', 'Tripped twice and Tiger caught up.'], whyCrash: ['{x} മുന്നിൽ വന്നു, ഇടിച്ചു.', 'Ran into {x}.'], whyWall: ['ജങ്ഷനിൽ ഇടത്തോട്ടോ വലത്തോട്ടോ സ്വൈപ്പ് ചെയ്യണം.', 'Swipe left or right at a junction.'],
  newRec: ['പുതിയ റെക്കോർഡ്!', 'New record!'], revive: ['{n} കോയിന് ഒരു ചായ കുടിച്ച് തുടരാം', 'Have a chaya and continue · {n} coins'], reviveNo: ['തുടരാൻ {n} കോയിൻ വേണം', 'Need {n} coins to continue'],
  bank: ['+{n} കോയിൻ നാട്ടുവഴി ബാങ്കിലേക്ക്', '+{n} coins to your Naattuvazhi bank'],
  hintLane: ['⬅ ➡ സ്വൈപ്പ് ചെയ്താൽ ലെയിൻ മാറാം', '⬅ ➡ Swipe to change lane'], hintJump: ['⬆ മുകളിലേക്ക് സ്വൈപ്പ്: ചാടാം', '⬆ Swipe up to jump'], hintSlide: ['⬇ താഴേക്ക് സ്വൈപ്പ്: കുനിഞ്ഞ് പോകാം', '⬇ Swipe down to slide'], hintTurn: ['ജങ്ഷൻ! തിരിയാൻ സ്വൈപ്പ് ചെയ്യൂ', 'Junction! Swipe to turn'],
  stumble: ['തട്ടിവീണു! ടൈഗർ അടുത്ത്!', 'Tripped! Tiger is close!'], near: ['കഷ്ടിച്ച്!', 'Close one!'], shield: ['കുട രക്ഷിച്ചു!', 'Umbrella saved you!'],
  chaya: ['ചായ ബൂസ്റ്റ്!', 'Chaya boost!'], umb: ['കുട!', 'Umbrella!'], mag: ['കാന്തം!', 'Magnet!'], rain: ['മഴ പെയ്യുന്നു, കുഴികളിൽ വെള്ളം!', 'Rain! Puddles everywhere'], night: ['രാത്രി ഓട്ടം', 'Night run'],
  misDone: ['ദൗത്യം പൂർത്തി! ഗുണനം x{n}', 'Mission done! Multiplier x{n}'], buy: ['വാങ്ങാം', 'Buy'], max: ['ഫുൾ', 'Max'],
  upChaya: ['ചായ ബൂസ്റ്റ്', 'Chaya boost'], upChayaD: ['കൂടുതൽ നേരം അതിവേഗം', 'Lasts longer'], upUmb: ['കുട', 'Umbrella'], upUmbD: ['കൂടുതൽ നേരം കൂടെ', 'Stays longer'], upMag: ['കാന്തം', 'Coin magnet'], upMagD: ['കൂടുതൽ നേരം കോയിൻ വലിക്കും', 'Pulls coins longer'],
  upHead: ['ഹെഡ് സ്റ്റാർട്ട്', 'Head start'], upHeadD: ['ഓട്ടം തുടങ്ങുമ്പോൾ ചായ കുടിച്ച് കുതിക്കും', 'Start each run with a chaya dash'],
  share: ['റൺ കേരള റൺ ഗെയിമിൽ ഞാൻ {s} പോയിന്റ്, {d} മീറ്റർ ഓടി! ടൈഗറിനെ തോൽപ്പിക്കാമോ? ', 'I scored {s} and ran {d} m in Run Kerala Run! Can you beat Tiger? '],
  z_stand: ['മണ്ണാർക്കാട് ബസ് സ്റ്റാൻഡ്', 'Mannarkkad Bus Stand'], z_town: ['കോടതിപ്പടി', 'Kodathippadi'], z_market: ['മാർക്കറ്റ് റോഡ്', 'Market Road'], z_bridge: ['കുന്തിപ്പുഴ പാലം', 'Kunthipuzha Bridge'], z_ghat: ['ചുരം വഴി, അട്ടപ്പാടിയിലേക്ക്', 'Ghat road to Attappadi'],
  zs_stand: ['ഓട്ടം തുടങ്ങി!', 'And he is off!'], zs_town: ['തിരക്കുള്ള ജങ്ഷൻ', 'The busy junction'], zs_market: ['പഴവണ്ടികൾ സൂക്ഷിക്കണേ', 'Mind the fruit carts'], zs_bridge: ['പുഴയുടെ മുകളിലൂടെ', 'Over the river'], zs_ghat: ['വളവുകൾ, പാറകൾ, കുരങ്ങന്മാർ', 'Bends, rocks and monkeys'],
  o_auto: ['ഒരു ഓട്ടോ', 'an auto'], o_bus: ['ബസ്സ്', 'a bus'], o_cart: ['പഴവണ്ടി', 'a fruit cart'], o_cow: ['പശു', 'a cow'], o_goat: ['ആട്', 'a goat'], o_barricade: ['ബാരിക്കേഡ്', 'a barricade'], o_banner: ['ബാനർ', 'a banner'], o_car: ['കാർ', 'a car'], o_jeep: ['ജീപ്പ്', 'a jeep'], o_rock: ['പാറ', 'a rock'], o_log: ['മരത്തടി', 'a log'], o_tree: ['വീണ മരം', 'a fallen tree'], o_wall: ['കെട്ടിടം', 'a building'],
  m_coins: ['ഒറ്റ ഓട്ടത്തിൽ {n} കോയിൻ', 'Collect {n} coins in one run'], m_dist: ['ഒറ്റ ഓട്ടത്തിൽ {n} മീറ്റർ', 'Run {n} m in one run'], m_jump: ['ഒറ്റ ഓട്ടത്തിൽ {n} ചാട്ടം', 'Jump {n} times in one run'], m_slide: ['ഒറ്റ ഓട്ടത്തിൽ {n} സ്ലൈഡ്', 'Slide {n} times in one run'],
  m_turns: ['ഒറ്റ ഓട്ടത്തിൽ {n} ജങ്ഷൻ തിരിയണം', 'Take {n} turns in one run'], m_chaya: ['ഒറ്റ ഓട്ടത്തിൽ {n} ചായ', 'Drink {n} chaya in one run'], m_bridge: ['കുന്തിപ്പുഴ പാലം കടക്കണം', 'Cross Kunthipuzha bridge'], m_total: ['ആകെ {n} കോയിൻ പെറുക്കണം', 'Collect {n} coins in total'], m_bus: ['ഒറ്റ ഓട്ടത്തിൽ {n} ബസ്സ് വെട്ടിക്കണം', 'Dodge {n} buses in one run'],
  ghat: ['ചുരം', 'Ghat'],
};
const T = (k, v = {}) => { const e = TX[k]; let s = e ? e[LANG === 'en' ? 1 : 0] : k; for (const [a, b] of Object.entries(v)) s = s.replace('{' + a + '}', b); return s; };
function applyLang() { document.querySelectorAll('[data-t]').forEach(el => el.textContent = T(el.dataset.t)); $('bLang').textContent = LANG === 'en' ? 'മലയാളം' : 'English'; document.documentElement.lang = LANG === 'en' ? 'en' : 'ml'; }

// ---------------- saved progress ----------------
const SV = (() => { let s = {}; try { s = JSON.parse(localStorage.getItem('mrun_save') || '{}'); } catch (e) { } return Object.assign({ coins: 0, best: 0, bestD: 0, day: { d: '', best: 0 }, up: { chaya: 0, umb: 0, mag: 0, head: 0 }, mis: { coins: 0, dist: 0, jump: 0, slide: 0, turns: 0, chaya: 0, bridge: 0, total: 0, bus: 0 }, act: ['dist', 'coins', 'jump'], tot: 0, mult: 1, hero: 0, music: 1, sound: 1, pad: null, tut: 0, runs: 0, nvDay: { d: '', a: 0 } }, s); })();
const save = () => { try { localStorage.setItem('mrun_save', JSON.stringify(SV)); } catch (e) { } };
const today = () => new Date().toDateString();
if (SV.day.d !== today()) SV.day = { d: today(), best: 0 };
const MIS = { coins: [50, 120, 250, 500, 900, 1500], dist: [300, 700, 1200, 2000, 3200, 5000], jump: [10, 25, 45, 80], slide: [8, 20, 40, 70], turns: [2, 5, 9, 14], chaya: [1, 2, 3], bridge: [1], total: [500, 2000, 6000, 15000], bus: [3, 8, 15] };
const UPC = [250, 600, 1200, 2500, 5000];

// ---------------- renderer, scene, camera ----------------
const canvas = $('c');
const coarse = matchMedia('(pointer:coarse)').matches;
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('loadTxt').textContent = LANG === 'en' ? '3D does not run in this browser. Open it in Chrome on your phone.' : 'ഈ ബ്രൗസറിൽ 3D ഓടുന്നില്ല. ഫോണിൽ Chrome-ൽ തുറന്ന് നോക്കൂ.'; throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const LITE = globalThis.NV_LOOK !== 'natural'; // phones: the same look with cheaper light
renderer.shadowMap.enabled = true; renderer.shadowMap.type = LITE ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08; renderer.outputColorSpace = THREE.SRGBColorSpace;
setGfx('med', renderer);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(68, 1, 0.1, 600);
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 70 : 60; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const IST = (() => { const d = new Date(Date.now() + 5.5 * 3600e3); return d.getUTCHours() + d.getUTCMinutes() / 60; })();
const QS = new URLSearchParams(location.search);
const NIGHT = QS.has('night') ? QS.get('night') === '1' : (IST >= 19 || IST < 5.8); const DUSK = !NIGHT && !QS.has('night') && IST >= 17.4;
S.setNight(NIGHT);
let RAIN = false;
const skyU = { top: { value: new THREE.Color() }, bottom: { value: new THREE.Color() } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(450, 24, 12), skyMaterial(skyU)); scene.add(sky);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#7a6248', 0.45); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffe6c2', 2.6); sun.castShadow = true; sun.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 80 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3; scene.add(sun); scene.add(sun.target);
const hills = S.makeHills(); scene.add(hills);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#4c7c3c' })); ground.position.y = -9; scene.add(ground);
const water = new THREE.Mesh(new THREE.PlaneGeometry(260, 260).rotateX(-Math.PI / 2), waterMaterial('#3f86a8')); water.position.y = -3.4; scene.add(water); water.visible = false;
// the sky lights the world too: a small blurred copy of the sky (and a warm ground) is made once per look and used
// as soft light from every side, so shade is filled with sky blue and the sunlit side glows warm, like outdoors
const pmrem = new THREE.PMREMGenerator(renderer); let envRT = null;
const envScene = new THREE.Scene(); const envSky = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 12), skyMaterial(skyU)); envScene.add(envSky);
const envGround = new THREE.Mesh(new THREE.CircleGeometry(90, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#6d6a4c' })); envGround.position.y = -6; envScene.add(envGround);
function makeEnv() { if (LITE) { scene.environment = null; return; } try { if (envRT) envRT.dispose(); envRT = pmrem.fromScene(envScene, 0.04, 0.1, 300); scene.environment = envRT.texture; } catch (e) { scene.environment = null; hemi.intensity = 1.1; } }
function setLook() {
  let top = '#2f7fd0', bot = '#f0d6b6', hi = 0.4, si = 2.7, sc = '#ffe3bd', fog = '#e6d8c6', env = 0.5, exp = 0.96;
  if (DUSK) { top = '#3f5fa8'; bot = '#ffb877'; sc = '#ffb46e'; si = 2.1; fog = '#efc39a'; env = 0.6; }
  if (NIGHT) { top = '#0a1630'; bot = '#2b3d63'; hi = 0.5; si = 0.55; sc = '#9fb6ff'; fog = '#1e2c48'; env = 0.45; exp = 1.2; }
  if (RAIN) { top = NIGHT ? '#151c26' : '#71808c'; bot = NIGHT ? '#2a333f' : '#b9c3c9'; hi *= 0.9; si *= 0.4; fog = NIGHT ? '#252e39' : '#aeb8be'; env *= 1.1; }
  skyU.top.value.set(top); skyU.bottom.value.set(bot); hemi.intensity = hi; sun.intensity = si; sun.color.set(sc);
  scene.fog = new THREE.Fog(fog, 45, RAIN ? 120 : 175); skyU.cloud && (skyU.cloud.value = RAIN ? 0.95 : 0.4); skyU.night && (skyU.night.value = NIGHT ? 1 : 0);
  ground.material.color.set(NIGHT ? '#1b2a1d' : '#557f3e'); envGround.material.color.set(NIGHT ? '#1a2230' : RAIN ? '#5a5e58' : '#76704f');
  if (LITE) { hemi.intensity = hi + env * 1.35; hemi.color.set(NIGHT ? '#8fa3cf' : '#cfe3ff'); hemi.groundColor.set(NIGHT ? '#2a2a36' : '#8a7250'); }
  renderer.toneMappingExposure = exp; scene.environmentIntensity = env; makeEnv();
}
setLook();

// rain: falling streaks round the camera
const rainGeo = new THREE.BufferGeometry(); const RN = 900; const rp = new Float32Array(RN * 6);
for (let i = 0; i < RN; i++) { const x = rr(-25, 25), y = rr(0, 22), z = rr(-30, 12); rp.set([x, y, z, x + 0.05, y - 0.7, z], i * 6); }
rainGeo.setAttribute('position', new THREE.BufferAttribute(rp, 3));
const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: '#cfe3f3', transparent: true, opacity: 0.45 })); rain.visible = false; rain.frustumCulled = false; scene.add(rain);

// ---------------- coins (one instanced mesh for all) ----------------
const COINS_MAX = 420;
// a real coin: a raised rim round a sunk face, so it catches the light as it spins
const coinGeo = new THREE.LatheGeometry([[0, 0.028], [0.17, 0.028], [0.19, 0.04], [0.245, 0.044], [0.26, 0.03], [0.26, -0.03], [0.245, -0.044], [0.19, -0.04], [0.17, -0.028], [0, -0.028]].map(([x, y]) => new THREE.Vector2(x, y)), 28).rotateX(Math.PI / 2);
const coinMat = globalThis.NV_LOOK === 'natural' ? new THREE.MeshStandardMaterial({ color: '#ffc629', metalness: 0.85, roughness: 0.28, emissive: '#5a3a00', emissiveIntensity: 0.6 }) : new THREE.MeshPhongMaterial({ color: '#f5b81c', specular: '#fff1b0', shininess: 70, emissive: '#6b4400' });
const coinIM = new THREE.InstancedMesh(coinGeo, coinMat, COINS_MAX); coinIM.instanceMatrix.setUsage(THREE.DynamicDrawUsage); coinIM.frustumCulled = false; coinIM.castShadow = false; scene.add(coinIM);
const coinFree = []; for (let i = COINS_MAX - 1; i >= 0; i--) coinFree.push(i);
const coins = []; const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _s1 = new THREE.Vector3(1, 1, 1), _s0 = new THREE.Vector3(0, 0, 0), UP = new THREE.Vector3(0, 1, 0);
function hideAllCoins() { for (let i = 0; i < COINS_MAX; i++) { _m.compose(_v.set(0, -50, 0), _q, _s0); coinIM.setMatrixAt(i, _m); } coinIM.instanceMatrix.needsUpdate = true; }
hideAllCoins();
function addCoin(seg, s, x, y) { if (!coinFree.length) return; const i = coinFree.pop(); const c = { i, seg, s, x, y, alive: true, pull: false, w: new THREE.Vector3() }; seg.grp.localToWorld(c.w.set(x, y, -s)); coins.push(c); seg.coins.push(c); }
function freeCoin(c) { if (c.i < 0) return; _m.compose(_v.set(0, -50, 0), _q, _s0); coinIM.setMatrixAt(c.i, _m); coinFree.push(c.i); c.i = -1; c.alive = false; }

// ---------------- the road: pieces (segments) joined at junctions ----------------
const PLACES = [['പാലക്കാട്', 'കോഴിക്കോട്'], ['അട്ടപ്പാടി', 'പെരിന്തൽമണ്ണ'], ['തെങ്കര', 'കുമരംപുത്തൂർ'], ['ആര്യമ്പാവ്', 'കാരാകുർശ്ശി'], ['നെല്ലിപ്പുഴ', 'ചങ്ങലീരി'], ['അലനല്ലൂർ', 'കോട്ടോപ്പാടം'], ['കാഞ്ഞിരപ്പുഴ', 'ചിറക്കൽപ്പടി'], ['ശിരുവാണി', 'ഒലവക്കോട്'], ['തച്ചമ്പാറ', 'കല്ലടിക്കോട്']];
const FRONTS = [['ന്യൂ സിറ്റി കോംപ്ലക്സ്', 'New City Complex'], ['മലബാർ ടവർ', 'Malabar Tower'], ['ഗ്രീൻ പ്ലാസ', 'Green Plaza · Shopping'], ['ക്രിയേറ്റർ കേരള', 'Creator Kerala'], ['സിറ്റി സെന്റർ', 'City Centre Mall'], ['കേരള ടെക്സ്റ്റൈൽസ്', 'Kerala Textiles · Wedding Collection']];
const CYCLE = 2700;
function themeAt(D) { if (D < 0) return 'stand'; const c = Math.floor(D / CYCLE), d = D % CYCLE; if (d < 380) return c === 0 ? 'stand' : 'town'; if (d < 950) return 'town'; if (d < 1400) return 'market'; if (d < 1700) return 'bridge'; return 'ghat'; }
const segs = [];
function newSeg(o, h, D0, first) {
  let L = first ? 290 : rr(170, 290); L = Math.round(L);
  while (themeAt(D0 + L - 50) === 'bridge' || themeAt(D0 + L + 30) === 'bridge' || themeAt(D0 + L + 70) === 'bridge') L += 20;
  const open = pick([[-1], [1], [-1, 1], [-1, 1]]);
  const grp = new THREE.Group(); grp.position.copy(o); grp.rotation.y = h; scene.add(grp); grp.updateMatrixWorld(true);
  const pl = pick(PLACES), names = { l: pl[0], r: pl[1], front: pick(FRONTS) };
  const seg = { first, grp, h, o: o.clone(), L, D0, open, names, chunks: [], genS: first ? -20 : JW + 50, obS: first ? 46 : 62, nextRow: first ? 46 : 64, obs: [], coins: [], peds: [], choice: 0, next: null, jdone: false };
  const jt = themeAt(D0 + L); const j = S.buildJunction(L, open, jt === 'ghat' ? 'ghat' : 'town', names); grp.add(j); seg.jt = jt;
  segs.push(seg); return seg;
}
const CH = 24;
function genStep(seg, playerS, budget) {
  // scenery and things in the way, one piece at a time, up to the junction
  let n = 0;
  while (n < budget && seg.genS < seg.L - JW && seg.genS < playerS + 150) {
    const s0 = seg.genS, s1 = Math.min(s0 + CH, seg.L - JW); if (s1 - s0 < 1) { seg.genS = seg.L; break; }
    const th = themeAt(seg.D0 + s0);
    const c = S.buildChunk(seg, s0, s1, th, { noStand: !seg.first }); seg.grp.add(c); seg.chunks.push({ s0, s1, g: c, th });
    if (th === 'bridge') water.visible = true;
    spawnPeds(seg, s0, s1, th);
    genObs(seg, s0, s1, th);
    seg.genS = s1; n++;
  }
}
function disposeGroup(g) { g.traverse(o => { if (o.isMesh && o.geometry && !o.geometry.userData.keep && o.geometry !== coinGeo) { if (o.geometry.type === 'BufferGeometry') o.geometry.dispose(); } }); }
function dropSeg(seg) {
  for (const c of seg.coins) freeCoin(c); seg.coins.length = 0;
  for (const p of seg.peds) releasePed(p);
  scene.remove(seg.grp); disposeGroup(seg.grp); const i = segs.indexOf(seg); if (i >= 0) segs.splice(i, 1);
}

// ---------------- things in the way ----------------
const H = { low: 0.95, trip: 0.3, high: 1.08 };
let nextPowD = 260;
function obstacle(seg, kind, s, x, opt = {}) {
  let m, hw = 1.0, d = 1.0, type = 'block', y0 = 0, y1 = 3, name = kind;
  switch (kind) {
    case 'auto': m = S.makeAuto(pick(['#f6c90e', '#f6c90e', '#2a9d55', '#f6c90e'])); hw = 0.72; d = 2.8; break;
    case 'bus': m = S.busModel(pick([['#1d5fbf', '#f4f1e6'], ['#c62828', '#fff3c4'], ['#2e7d32', '#ffffff'], ['#6a1b9a', '#ffd54f'], ['#ef6c00', '#ffffff']]), pick(['പാലക്കാട്', 'അട്ടപ്പാടി', 'പെരിന്തൽമണ്ണ', 'കോഴിക്കോട്', 'തൃശ്ശൂർ'])); hw = 1.3; d = 10.5; break;
    case 'car': m = S.makeCar(); hw = 0.9; d = 4.0; break;
    case 'jeep': m = S.makeJeep(); hw = 0.9; d = 3.9; break;
    case 'cart': m = S.makeCart(); hw = 0.8; d = 2.3; break;
    case 'cow': m = S.makeCow(opt.lying); hw = opt.cross ? 0.95 : 0.45; d = opt.cross ? 0.6 : 1.9; if (opt.lying) { type = 'low'; y1 = 1.0; hw = 0.5; } break;
    case 'goat': m = S.makeGoat(); hw = opt.cross ? 0.45 : 0.25; d = opt.cross ? 0.3 : 0.8; break;
    case 'rock': m = S.makeRock(); hw = 1.0; d = 1.8; break;
    case 'barricade': m = S.makeBarricade(); hw = 1.1; d = 0.4; type = 'low'; y1 = H.low; if (opt.w) { m.scale.x = opt.w / 2.2; hw = opt.w / 2; } break;
    case 'pothole': m = S.makePothole(RAIN); hw = 0.95; d = 1.4; type = 'trip'; y1 = H.trip; break;
    case 'banner': m = S.makeBanner(opt.w || 2.4); hw = (opt.w || 2.4) / 2; d = 0.3; type = 'high'; y0 = H.high; y1 = 4; break;
    case 'tree': m = S.makeBanner(opt.w || 9.2, true); hw = (opt.w || 9.2) / 2; d = 0.7; type = 'high'; y0 = H.high; y1 = 4; break;
    case 'log': m = S.makeLog(opt.w || 2.4); hw = (opt.w || 2.4) / 2; d = 0.7; type = 'low'; y1 = 0.72; break;
  }
  if (opt.cross) m.rotation.y = opt.vx > 0 ? -Math.PI / 2 : Math.PI / 2;
  if (opt.vs > 0 || opt.oncoming) m.rotation.y = Math.PI; // facing the player
  m.position.set(x, 0, -s); seg.grp.add(m);
  const o = { kind, name, s0: s - d / 2, s1: s + d / 2, d, x, hw, y0, y1, type, m, vs: opt.vs || 0, vx: 0, cross: opt.cross, cvx: opt.vx || 0, xMax: opt.xMax, trig: opt.trig || 0, horn: false, hit: false, passed: false, busOut: opt.busOut, tx: opt.tx, near: false };
  seg.obs.push(o); return o;
}
const LANES = [-LANE, 0, LANE];
function coinLine(seg, s0, s1, lane, y = 0.9) { for (let s = s0; s <= s1; s += 2.3) addCoin(seg, s, LANES[lane + 1], y); }
function coinArc(seg, sMid, lane, len = 9) { const n = 7; for (let i = 0; i < n; i++) { const t = i / (n - 1), s = sMid - len / 2 + t * len; addCoin(seg, s, LANES[lane + 1], 0.9 + Math.sin(t * Math.PI) * 1.4); } }
function powerUp(seg, s, lane) {
  const kind = pick(RAIN ? ['umb', 'umb', 'chaya', 'mag'] : ['chaya', 'umb', 'mag', 'mag']);
  const m = new THREE.Group(); const inner = kind === 'chaya' ? S.makeChaya() : kind === 'umb' ? S.makeUmbrella() : S.makeMagnet(); inner.scale.setScalar(kind === 'umb' ? 1.3 : 2.4); m.add(inner); m.add(S.glowRing());
  const x = LANES[lane + 1]; m.position.set(x, 0, -s); seg.grp.add(m);
  seg.obs.push({ kind: 'pow', pk: kind, s0: s - 0.6, s1: s + 0.6, x, hw: 0.7, y0: 0, y1: 2.4, type: 'pow', m, inner, vs: 0 });
}
function genObs(seg, s0, s1, th) {
  const minS = seg.first ? 46 : 62, maxS = seg.L - 36;
  while (seg.nextRow < s1) {
    const s = seg.nextRow; const D = seg.D0 + s;
    const v = speedAt(D); const diff = clamp(D / 3200, 0, 1);
    const gap = v * (1.75 - 0.55 * diff) + rr(0, 6);
    seg.nextRow += gap;
    if (s < minS || s > maxS) { if (s > 30 && s < seg.L - 30) coinLine(seg, s, Math.min(s + gap - 4, seg.L - 30), (R() * 3 | 0) - 1); continue; }
    row(seg, s, th, gap, diff, D);
  }
}
function row(seg, s, th, gap, diff, D) {
  const free = [true, true, true]; const jumpL = [], slideL = [];
  const block = (lane, kinds, opt = {}) => { free[lane + 1] = false; const k = pick(kinds); const o = obstacle(seg, k, s + (k === 'bus' ? 5 : 0), LANES[lane + 1], opt); return o; };
  const W = {
    stand: [['b1', 26], ['b2', 14 + 14 * diff], ['jump', 8], ['slide', 8], ['mix', 10], ['busOut', 18], ['onc', 8], ['trip', 10], ['cowX', 4]],
    town: [['b1', 24], ['b2', 16 + 16 * diff], ['jump', 9], ['slide', 10], ['mix', 12], ['busSlow', 9], ['onc', 12], ['trip', 10], ['cowX', 6]],
    market: [['b1', 28], ['b2', 18 + 14 * diff], ['jump', 8], ['slide', 12], ['mix', 12], ['onc', 6], ['trip', 10], ['cowX', 9]],
    bridge: [['b1', 22], ['b2', 12 + 14 * diff], ['jump', 12], ['onc', 18], ['trip', 14], ['busSlow', 8]],
    ghat: [['b1', 24], ['b2', 12 + 14 * diff], ['jump', 14], ['slide', 12], ['onc', 14], ['trip', 10], ['goatX', 8]],
  }[th];
  let tot = 0; for (const [, w] of W) tot += w; let r = R() * tot, kind = W[0][0]; for (const [k, w] of W) { r -= w; if (r <= 0) { kind = k; break; } }
  const solid = th === 'ghat' ? ['rock', 'rock', 'jeep'] : th === 'bridge' ? ['car', 'auto', 'barricade'] : th === 'market' ? ['cart', 'cart', 'auto', 'cow'] : ['auto', 'cart', 'car', 'cow', 'auto'];
  const L3 = [-1, 0, 1];
  if (kind === 'b1') { const ln = pick(L3); const k = pick(solid); if (k === 'barricade') { obstacle(seg, 'barricade', s, LANES[ln + 1]); free[ln + 1] = false; jumpL.push(ln); } else block(ln, [k], k === 'cow' && R() < 0.4 ? { lying: true } : {}); if (R() < 0.3 + diff * 0.3) { const l2 = pick(L3.filter(l => free[l + 1])); obstacle(seg, 'pothole', s + rr(4, 7), LANES[l2 + 1]); } }
  else if (kind === 'b2') { const open = pick(L3); for (const ln of L3) if (ln !== open) block(ln, solid.filter(k => k !== 'barricade')); }
  else if (kind === 'jump') { const w = ROAD * 2 - 0.4; if (th === 'ghat') obstacle(seg, 'log', s, 0, { w }); else for (const ln of L3) { obstacle(seg, R() < 0.7 ? 'barricade' : 'pothole', s, LANES[ln + 1]); } L3.forEach(l => jumpL.push(l)); free.fill(false); }
  else if (kind === 'slide') { if (th === 'ghat') obstacle(seg, 'tree', s, 0, { w: ROAD * 2 + 0.6 }); else obstacle(seg, 'banner', s, 0, { w: ROAD * 2 + 0.2 }); L3.forEach(l => slideL.push(l)); free.fill(false); }
  else if (kind === 'mix') { const ord = [-1, 0, 1].sort(() => R() - 0.5); block(ord[0], solid.filter(k => k !== 'barricade')); obstacle(seg, 'barricade', s, LANES[ord[1] + 1]); jumpL.push(ord[1]); free[ord[1] + 1] = false; obstacle(seg, 'banner', s, LANES[ord[2] + 1]); slideL.push(ord[2]); free[ord[2] + 1] = false; }
  else if (kind === 'busOut') { const o = obstacle(seg, 'bus', s + 5, -(S.FRONT + 4.5), { busOut: true, tx: -LANE, trig: 48 }); o.m.rotation.y = 0; free[0] = false; }
  else if (kind === 'busSlow') { const ln = pick(L3); const o = obstacle(seg, 'bus', s + 6, LANES[ln + 1], { vs: 0 }); o.vs = speedAt(D) * 0.35; o.fwd = true; free[ln + 1] = false; }
  else if (kind === 'onc') { const ln = pick(L3); const k = th === 'ghat' ? pick(['jeep', 'jeep', 'car']) : th === 'market' ? 'auto' : pick(['auto', 'auto', 'car', 'bus']); const o = obstacle(seg, k, s + (k === 'bus' ? 5 : 0), LANES[ln + 1], { oncoming: true }); o.vs = -rr(4, 7); o.onc = true; free[ln + 1] = false; }
  else if (kind === 'trip') { const ln = pick(L3); obstacle(seg, 'pothole', s, LANES[ln + 1]); jumpL.push(ln); free[ln + 1] = false; if (R() < 0.5) { const l2 = pick(L3.filter(l => free[l + 1])); obstacle(seg, 'pothole', s + rr(5, 9), LANES[l2 + 1]); } }
  else if (kind === 'cowX' || kind === 'goatX') { const dir = R() < 0.5 ? 1 : -1; const o = obstacle(seg, kind === 'cowX' ? 'cow' : 'goat', s, -dir * (ROAD + 1.2), { cross: true, vx: dir * (kind === 'cowX' ? 1.0 : 1.6), trig: 34 }); o.xMax = dir * (ROAD + 1.4); }
  // coins: a line in a free lane, or arcs over what you jump, or a low line under what you slide under
  const fl = L3.filter(l => free[l + 1]);
  if (D > nextPowD && fl.length) { powerUp(seg, s + gap * 0.5, pick(fl)); nextPowD = D + rr(260, 420); }
  else if (jumpL.length && R() < 0.65) coinArc(seg, s, pick(jumpL));
  else if (slideL.length && R() < 0.6) coinLine(seg, s - 3, s + 3, pick(slideL), 0.45);
  else if (fl.length) { const ln = pick(fl); coinLine(seg, s - 4, s + Math.min(gap - 6, 16), ln); }
}

// ---------------- people on the footpaths ----------------
const PED_N = coarse ? 5 : 8; const peds = []; let rigOK = false;
const PKINDS = ['man', 'saree', 'oldman', 'kid', 'woman', 'man', 'saree', 'kid'];
function initPeds() { for (let i = 0; i < PED_N; i++) { const ch = makePerson(PLOOKS.street[i % PLOOKS.street.length], '', i); ch.visible = false; peds.push({ ch, seg: null, s: 0, x: 0, v: 0, cheer: 0 }); } }
function spawnPeds(seg, s0, s1, th) {
  if (th === 'ghat' || th === 'bridge') return;
  for (let k = 0; k < 2; k++) {
    if (R() > 0.55) continue; const p = peds.find(q => !q.seg); if (!p) return;
    p.seg = seg; p.s = rr(s0, s1); const side = R() < 0.5 ? -1 : 1; p.x = side * rr(ROAD + 1.0, S.FRONT - 0.9); p.v = R() < 0.55 ? rr(0.8, 1.4) * (R() < 0.5 ? 1 : -1) : 0; p.cheer = 0;
    p.ch.position.set(p.x, 0.2, -p.s); p.ch.rotation.y = p.v ? (p.v > 0 ? Math.PI : 0) : (side > 0 ? -Math.PI / 2 : Math.PI / 2); p.ch.position.y = 0.2; p.ch.visible = true; seg.grp.add(p.ch); seg.peds.push(p);
  }
}
function refreshPeds() { peds.forEach((p, i) => { if (p.seg || p.ch.userData.mxb) return; const ch = makePerson(PLOOKS.street[i % PLOOKS.street.length], '', i); if (ch.userData.mxb) { ch.visible = false; p.ch = ch; } }); }
function releasePed(p) { if (p.ch.parent) p.ch.parent.remove(p.ch); p.ch.visible = false; if (p.seg) { const i = p.seg.peds.indexOf(p); if (i >= 0) p.seg.peds.splice(i, 1); } p.seg = null; }

// ---------------- the runner, the dog, the lunch ----------------
let hero = null, heroLook = null; const heroBox = new THREE.Group(); scene.add(heroBox);
// ---- feel: a short freeze on a hard knock, camera shake that fades, his stride bobbing the camera, dust at his feet
let hitStop = 0, trauma = 0, stepPh = 0, ambT = 0, streetT = 3;
const DN = 90, dPos = new Float32Array(DN * 3), dVel = new Float32Array(DN * 3), dLife = new Float32Array(DN); let dI = 0;
const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dustTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(0.5, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ size: 0.38, map: dustTex, color: '#c9b49a', transparent: true, opacity: 0.45, depthWrite: false })); dust.frustumCulled = false; scene.add(dust);
for (let i = 0; i < DN; i++) dPos[i * 3 + 1] = -99;
function puff(p, n, spread = 0.5, up = 0.8) { for (let k = 0; k < n; k++) { const i = dI = (dI + 1) % DN; dPos[i * 3] = p.x + rr(-spread, spread); dPos[i * 3 + 1] = 0.08 + R() * 0.15; dPos[i * 3 + 2] = p.z + rr(-spread, spread); dVel[i * 3] = rr(-1, 1); dVel[i * 3 + 1] = rr(0.2, up); dVel[i * 3 + 2] = rr(-0.6, 0.6); dLife[i] = rr(0.5, 0.9); } }
function dustStep(dt) { for (let i = 0; i < DN; i++) { if (dLife[i] <= 0) continue; dLife[i] -= dt; if (dLife[i] <= 0) { dPos[i * 3 + 1] = -99; continue; } dPos[i * 3] += dVel[i * 3] * dt; dPos[i * 3 + 1] += dVel[i * 3 + 1] * dt; dPos[i * 3 + 2] += dVel[i * 3 + 2] * dt; dVel[i * 3 + 1] *= 0.96; } dGeo.attributes.position.needsUpdate = true; dust.material.color.set(RAIN ? '#9fb2c2' : '#c9b49a'); }
function jolt(tr, stop) { trauma = Math.min(1, trauma + tr); hitStop = Math.max(hitStop, stop); }
const heroTurn = new THREE.Group(); heroTurn.rotation.y = Math.PI; heroBox.add(heroTurn); // the models face +z; the road runs to -z, so turn them round to run away from the camera
const dog = new THREE.Group(); const tiger = makeTiger(); tiger.rotation.y = Math.PI; tiger.scale.multiplyScalar(0.86); dog.add(tiger); scene.add(dog);
const pothi = S.makePothi();
const umbHeld = S.makeUmbrella(true); umbHeld.scale.setScalar(1.35); umbHeld.position.set(0.15, 1.15, 0.05); umbHeld.visible = false; heroBox.add(umbHeld);
const magHeld = S.makeMagnet(); magHeld.scale.setScalar(1.4); magHeld.position.set(-0.45, 1.9, 0); magHeld.visible = false; heroBox.add(magHeld);
const LOOKS = [{ sx: 0, age: 1, sk: 1, top: 4, bot: 0, md: 1, ft: 1, hair: 0, mu: 0 }, { sx: 1, age: 1, sk: 2, top: 11, bot: 8, ft: 1, hair: 0 }];
function buildHero() {
  if (hero) heroTurn.remove(hero);
  hero = SV.hero ? makePerson(PLOOKS.ammu, 'ammu') : makePerson(PLOOKS.appu, 'appu');
  heroTurn.add(hero);
  // the lunch, rice packed in banana leaf, in the right hand
  holdInHand(hero, pothi);
}
function myPlay(key, fade = 0.15) { const u = hero?.userData; if (!u?.acts || u.cur === key || !u.acts[key]) return; const a = u.acts[key]; a.reset().setEffectiveWeight(1).play(); if (u.cur && u.acts[u.cur]) u.acts[u.cur].crossFadeTo(a, fade, false); u.cur = key; }

// ---------------- game state ----------------
const P = { seg: null, s: 0, lane: 0, x: 0, xv: 0, y: 0, vy: 0, slideT: 0, stumbleT: 0, invT: 0, alive: false, D: 0 };
const PW = { chaya: 0, umb: 0, mag: 0 };
let state = 'loading', run = null, camH = 0, camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), warp = new THREE.Vector3(), tPrev = performance.now(), deadT = 0, dogGap = 9, dogClose = 0, curZone = '', paused = false, padOn = false, countT = 0, lastBark = 0;
const chayaDur = () => 5 + SV.up.chaya * 1.3, umbDur = () => 12 + SV.up.umb * 4, magDur = () => 8 + SV.up.mag * 2.5;
function speedAt(D) { return Math.min(23.5, 10.8 + D * 0.0036); }
function heroWorld(out) { return P.seg.grp.localToWorld(out.set(P.x, P.y, -P.s)); }

let START_D = +(new URLSearchParams(location.search).get('d') || 0) || 0, TS = 1;
function resetWorld() {
  for (const s of [...segs]) dropSeg(s); coins.length = 0; hideAllCoins(); coinFree.length = 0; for (let i = COINS_MAX - 1; i >= 0; i--) coinFree.push(i);
  water.visible = false; nextPowD = 260;
  const seg = newSeg(new THREE.Vector3(0, 0, 0), 0, START_D, true);
  Object.assign(P, { seg, s: 2, lane: 0, x: 0, xv: 0, y: 0, vy: 0, slideT: 0, stumbleT: 0, invT: 0, alive: true, D: START_D + 2 });
  PW.chaya = PW.umb = PW.mag = 0; camH = 0; warp.set(0, 0, 0);
  for (let i = 0; i < 6; i++) genStep(seg, 0, 1);
}
function startRun() {
  A.initAudio(); A.startMusic(); A.ambStart();
  RAIN = QS.has('rain') ? QS.get('rain') === '1' : (SV.runs > 0 && R() < 0.28); setLook(); rain.visible = RAIN;
  resetWorld();
  run = { score: 0, coins: 0, jumps: 0, slides: 0, turns: 0, chaya: 0, bus: 0, revives: 0, stumbles: 0, best: SV.best, recShown: false, start: performance.now(), bridge: 0, hintT: 0 };
  dogGap = 2.2; dogClose = 4; curZone = ''; state = 'run'; paused = false;
  $('menu').classList.add('hide'); $('cOver').classList.add('hide'); $('hud').classList.remove('hide'); showPad(); updHud();
  heroBox.rotation.set(0, 0, 0);
  pothi.visible = true; if (hero && pothi.parent !== hero.userData.handR) holdInHand(hero, pothi);
  if (SV.up.head > 0) { PW.chaya = 2 + SV.up.head * 1.4; P.invT = PW.chaya + 1; A.sfx('chaya'); }
  setTimeout(() => A.sfx('bark'), 300);
  if (RAIN) toast('☔', T('rain')); else if (NIGHT) toast('🌙', T('night'));
  SV.runs++; save();
}

// ---------------- input ----------------
let tStart = null;
// Touch works through touch events first (the surest way on iPhone Safari and the Instagram / Facebook in-app
// browsers), with pointer events for mouse and pens. A swipe moves, jumps or slides; a quick tap also works:
// left third = move left, right third = move right, middle = jump.
let lastTouchT = 0;
function gStart(x, y, ts) { tStart = { x, y, t: ts || performance.now(), done: false }; A.initAudio(); }
function gMove(x, y) { if (!tStart || tStart.done) return; const dx = x - tStart.x, dy = y - tStart.y; const th = Math.max(22, Math.min(innerWidth, innerHeight) * 0.04); if (Math.hypot(dx, dy) > th) { tStart.done = true; act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')); } }
function gEnd(x, y, ts) { if (tStart && !tStart.done && (ts || performance.now()) - tStart.t < 600 && state === 'run' && !paused) { const w = innerWidth; act(x < w * 0.33 ? 'L' : x > w * 0.67 ? 'R' : 'U'); } tStart = null; }
const onPlayfield = t => t === canvas || t === document.body || t?.id === 'hud' || !!t?.closest?.('#hud');
document.addEventListener('touchstart', e => { lastTouchT = performance.now(); A.initAudio(); if (state !== 'run' || !onPlayfield(e.target)) return; const t = e.changedTouches[0]; gStart(t.clientX, t.clientY, e.timeStamp); e.preventDefault(); }, { passive: false });
document.addEventListener('touchmove', e => { if (state === 'run' && tStart) { const t = e.changedTouches[0]; gMove(t.clientX, t.clientY); } if (state === 'run' || e.target === canvas) e.preventDefault(); }, { passive: false });
document.addEventListener('touchend', e => { lastTouchT = performance.now(); if (state !== 'run' || !tStart) return; const t = e.changedTouches[0]; gEnd(t.clientX, t.clientY, e.timeStamp); }, { passive: false });
document.addEventListener('touchcancel', () => { tStart = null; });
canvas.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || performance.now() - lastTouchT < 800) return; gStart(e.clientX, e.clientY); });
canvas.addEventListener('pointermove', e => { if (e.pointerType === 'touch' || performance.now() - lastTouchT < 800) return; gMove(e.clientX, e.clientY); });
addEventListener('pointerup', e => { if (e.pointerType === 'touch' || performance.now() - lastTouchT < 800) return; gEnd(e.clientX, e.clientY); });
addEventListener('keydown', e => {
  const k = e.key; if (['ArrowLeft', 'a', 'A'].includes(k)) act('L'); else if (['ArrowRight', 'd', 'D'].includes(k)) act('R'); else if (['ArrowUp', 'w', 'W', ' '].includes(k)) act('U'); else if (['ArrowDown', 's', 'S'].includes(k)) act('D');
  else if (k === 'Escape' || k === 'p' || k === 'P') togglePause(); else if (k === 'Enter' && state === 'menu') startRun();
  if (k.startsWith('Arrow') || k === ' ') e.preventDefault();
});
for (const [id, a] of [['pL', 'L'], ['pR', 'R'], ['pU', 'U'], ['pD', 'D']]) {
  $(id).addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); lastTouchT = performance.now(); A.initAudio(); act(a); }, { passive: false });
  $(id).addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || performance.now() - lastTouchT < 800) return; e.preventDefault(); e.stopPropagation(); A.initAudio(); act(a); });
}
// buttons answer on the first touch too (some in-app browsers drop or delay the click after a touch)
function fastTap(el, fn) { let tt = 0; el.addEventListener('touchend', e => { e.preventDefault(); tt = performance.now(); fn(e); }, { passive: false }); el.addEventListener('click', e => { if (performance.now() - tt < 700) return; fn(e); }); }
function act(a) {
  if (state !== 'run' || paused || !P.alive) return;
  const seg = P.seg;
  if ((a === 'L' || a === 'R')) {
    const dir = a === 'L' ? -1 : 1;
    // near a junction a sideways swipe takes the turn
    if (!seg.choice && seg.open.includes(dir) && seg.L - P.s < 26 && P.s < seg.L + 1.5) { seg.choice = dir; makeNext(seg); A.sfx('turn'); hideHint(); $('turnA').classList.remove('on'); return; }
    const nl = clamp(P.lane + dir, -1, 1); if (nl !== P.lane) { P.prevLane = P.lane; P.lane = nl; A.sfx('lane'); }
    else { bump(); }
  } else if (a === 'U') {
    if (P.y <= 0.001) { P.vy = 9.2; P.slideT = 0; run.jumps++; A.sfx('jump'); }
  } else if (a === 'D') {
    if (P.y > 0.001) P.vy = Math.min(P.vy, -14);
    if (P.slideT <= 0) { run.slides++; A.sfx('slide'); A.streetSfx('scrape'); puff(heroBox.position, 8, 0.35, 0.7); }
    P.slideT = 0.78;
  }
}
function bump() { if (P.invT > 0) return; vib(20); }
function makeNext(seg) {
  const h = seg.h + (seg.choice < 0 ? Math.PI / 2 : -Math.PI / 2);
  const o = seg.grp.localToWorld(new THREE.Vector3(0, 0, -seg.L));
  seg.next = newSeg(o, h, seg.D0 + seg.L, false);
  // coins along the turn to show the way
  for (let s = 10; s < 50; s += 2.4) addCoin(seg.next, s, 0, 0.9);
}
const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { } };

// ---------------- HUD ----------------
let toastT = 0, popT = 0, hintT = 0;
function toast(b, s) { $('toastB').textContent = b; $('toastS').textContent = s || ''; $('toast').classList.add('on'); toastT = 2.4; }
function pop(t) { $('pop').textContent = t; $('pop').classList.add('on'); popT = 0.9; }
function hint(t) { $('hint').textContent = t; $('hint').classList.add('on'); hintT = 2.6; }
function hideHint() { $('hint').classList.remove('on'); hintT = 0; }
function updHud() {
  $('score').textContent = Math.floor(run?.score || 0).toLocaleString('en-IN'); $('mult').textContent = 'x' + SV.mult; $('dist').textContent = Math.floor(P.D) + ' m · ' + T('z_' + (curZone || 'stand')).split(',')[0];
  $('hCoins').textContent = run?.coins || 0;
  const list = [['chaya', '🍵', chayaDur()], ['umb', '☂️', umbDur()], ['mag', '🧲', magDur()]].filter(([k]) => PW[k] > 0);
  $('pws').innerHTML = list.map(([k, ic, d]) => `<div class="pw">${ic}<i><b style="width:${Math.max(0, Math.min(100, PW[k] / d * 100))}%"></b></i></div>`).join('');
}
function showPad() { padOn = SV.pad == null ? coarse : !!SV.pad; $('pad').classList.toggle('hide', !padOn || state !== 'run'); $('bPad').textContent = T(padOn ? 'padOn' : 'padOff'); }

// ---------------- the main loop ----------------
const clock = { t: 0 };
// quality that follows the phone: if frames come slower than about 40 a second for a while, draw fewer pixels,
// then use a smaller, sharper-edged shadow. Never below the phone's own 1x pixels.
let pfT = 0, pfN = 0, pfLvl = 0;
function perf(ms) { if (state !== 'run' || paused || ms > 250) return; pfT += ms; pfN++; if (pfT < 2500) return; const avg = pfT / pfN; pfT = 0; pfN = 0;
  if (avg > 25 && pfLvl < 3) { pfLvl++; const pr = renderer.getPixelRatio();
    if (pfLvl <= 2 && pr > 1.5) renderer.setPixelRatio(Math.max(1.5, pr - 0.25));
    else { sun.shadow.mapSize.set(512, 512); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } renderer.shadowMap.type = THREE.PCFShadowMap; }
    resize(); } }
function frame(now) {
  requestAnimationFrame(frame);
  perf(now - tPrev);
  let dt = Math.min(0.05, (now - tPrev) / 1000) * TS; tPrev = now; if (paused) dt = 0; if (hitStop > 0 && dt > 0) { hitStop -= dt; dt *= 0.04; } clock.t += dt;
  try { if (state === 'run' && dt > 0) step(dt); else if (state === 'dead') deadStep(deadT < 0.7 ? dt * 0.4 : dt); else if (state === 'menu') menuStep(dt); } catch (e) { if (!window.__errShown) { window.__errShown = 1; console.error(e); try { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:99;font:11px sans-serif;color:#fff;background:rgba(0,0,0,.55);padding:3px 6px;border-radius:6px;pointer-events:none'; d.textContent = 'err: ' + String(e && e.message || e).slice(0, 90); document.body.appendChild(d); } catch (_) { } } }
  // things everywhere
  const t = clock.t;
  for (const seg of segs) for (const o of seg.obs) if (o.type === 'pow' && o.m.visible) { o.inner.rotation.y = t * 2; o.inner.position.y = 0.9 + Math.sin(t * 3 + o.s0) * 0.15; }
  // coins spin and fly
  _q.setFromAxisAngle(UP, t * 2.2);
  for (const c of coins) { if (!c.alive || c.i < 0) continue; _m.compose(c.w, _q, _s1); coinIM.setMatrixAt(c.i, _m); }
  coinIM.instanceMatrix.needsUpdate = true;
  // people
  const hw = hero ? heroBox.position : _v2.set(0, 0, 0);
  for (const p of peds) { if (!p.seg) continue; if (p.v && dt) { p.s += p.v * dt; p.ch.position.z = -p.s; } const near = p.seg === P.seg && Math.abs(p.s - P.s) < 12 && state === 'run'; if (near && !p.cheer) p.cheer = 1; animPerson(p.ch, p.cheer && !p.v ? 'cheer' : p.v ? 'walk' : 'idle', dt || 0.016, Math.abs(p.v), t, p.seg === P.seg ? Math.abs(p.s - P.s) : 99); }
  // camera and light
  sky.position.copy(camera.position); hills.position.set(camera.position.x, 0, camera.position.z); ground.position.x = camera.position.x; ground.position.z = camera.position.z; water.position.x = camera.position.x; water.position.z = camera.position.z;
  sun.position.copy(heroBox.position).add(_v.set(14, 26, 10)); sun.target.position.copy(heroBox.position);
  if (RAIN) { rain.position.copy(camera.position); const a = rain.geometry.attributes.position.array; for (let i = 0; i < RN; i++) { let y = a[i * 6 + 1] - dt * 24; if (y < -3) y += 25; a[i * 6 + 1] = y; a[i * 6 + 4] = y - 0.7; } rain.geometry.attributes.position.needsUpdate = true; rain.rotation.y = camH; }
  if (toastT > 0 && (toastT -= dt) <= 0) $('toast').classList.remove('on');
  if (popT > 0 && (popT -= dt) <= 0) $('pop').classList.remove('on');
  if (hintT > 0 && (hintT -= dt) <= 0) $('hint').classList.remove('on');
  dustStep(dt);
  // the camera breathes with his stride and shakes after a knock
  if (state === 'run' || state === 'dead') {
    const onFoot = state === 'run' && P.y <= 0.01 && P.slideT <= 0, b = onFoot ? Math.abs(Math.sin(stepPh * Math.PI)) : 0.5;
    camera.position.y += (b - 0.5) * 0.07; camera.rotateZ(Math.sin(stepPh * Math.PI) * (onFoot ? 0.006 : 0));
    if (trauma > 0) { const k = trauma * trauma, tt = clock.t * 40; camera.position.x += Math.sin(tt * 1.3) * 0.22 * k; camera.position.y += Math.sin(tt * 1.7 + 1) * 0.16 * k; camera.rotateZ(Math.sin(tt * 1.1 + 2) * 0.035 * k); trauma = Math.max(0, trauma - dt * 1.5); }
  }
  if ((ambT -= dt) <= 0) { ambT = 0.3; A.ambSet({ on: state === 'run' || state === 'menu', town: ['town', 'market', 'stand'].includes(curZone || 'stand') ? 1 : 0.2, speed: state === 'run' ? speedAt(P.D) : 0, rain: RAIN }); }
  renderer.render(scene, camera);
}

function step(dt) {
  if (window.__botFn) window.__botFn();
  const seg = P.seg;
  // power-up timers
  for (const k of ['chaya', 'umb', 'mag']) if (PW[k] > 0) { PW[k] -= dt; if (PW[k] <= 0) { PW[k] = 0; if (k === 'chaya') P.invT = Math.max(P.invT, 1.0); } }
  umbHeld.visible = PW.umb > 0; magHeld.visible = PW.mag > 0; if (magHeld.visible) magHeld.rotation.y += dt * 4;
  $('speedfx').style.opacity = PW.chaya > 0 ? 1 : 0;
  if (P.invT > 0) P.invT -= dt; if (P.stumbleT > 0) P.stumbleT -= dt;
  // speed
  let v = speedAt(P.D) * (PW.chaya > 0 ? 1.55 : 1) * (P.stumbleT > 0 ? 0.72 : 1);
  A.setIntensity(clamp(P.D / 2500, 0, 1));
  P.s += v * dt; P.D += v * dt;
  // footsteps in time with his stride (about three a second), his breath getting heavier over a long run
  if (P.y <= 0.01 && P.slideT <= 0) { const ph = stepPh; stepPh += dt * clamp(v / 3.1, 2.6, 3.8); if (Math.floor(stepPh) !== Math.floor(ph)) { A.footstep({ bridge: curZone === 'bridge', wet: RAIN, breath: clamp((performance.now() - run.start) / 70000, 0.1, 1) }); if (R() < 0.35) puff(heroBox.position, 1, 0.2, 0.4); } }
  if ((streetT -= dt) <= 0) { streetT = rr(3.5, 8); const town = ['town', 'market', 'stand'].includes(curZone); A.streetSfx(town ? pick(['crow', 'farHorn', 'farHorn', 'bell']) : pick(['crow', 'farHorn'])); }
  run.score += v * dt * SV.mult;
  // lanes: quick and smooth
  const tx = LANES[P.lane + 1]; const ox = P.x; P.x += (tx - P.x) * Math.min(1, dt * 14); P.xv = (P.x - ox) / dt;
  // jump and slide
  if (P.y > 0 || P.vy > 0) { P.vy -= 25 * dt; P.y += P.vy * dt; if (P.y <= 0) { P.y = 0; P.vy = 0; A.sfx('land'); puff(heroBox.position, 6, 0.4, 0.9); jolt(0.12, 0); } }
  if (P.slideT > 0) P.slideT -= dt;
  // the junction: take the turn, or run into the wall
  if (seg.choice && P.s >= seg.L) {
    const before = heroWorld(new THREE.Vector3());
    const nx = seg.next; P.seg = nx; P.s = P.s - seg.L; run.turns++;
    const after = heroWorld(new THREE.Vector3()); warp.add(before.sub(after));
    seg.dropAt = P.D + 45;
  } else if (!seg.choice && P.s > seg.L + JW - 1.8) { die('wall', T('o_wall')); return; }
  const cur = P.seg;
  // drop the road behind
  for (const s of [...segs]) { if (s !== cur && s !== cur.next && s.dropAt && P.D > s.dropAt) dropSeg(s); }
  for (let i = cur.chunks.length - 1; i >= 0; i--) { const c = cur.chunks[i]; if (c.s1 < P.s - 30) { cur.grp.remove(c.g); disposeGroup(c.g); cur.chunks.splice(i, 1); } }
  for (const p of [...cur.peds]) if (p.s < P.s - 14) releasePed(p);
  for (let i = cur.obs.length - 1; i >= 0; i--) { const o = cur.obs[i]; if (o.s1 < P.s - 25) { cur.grp.remove(o.m); cur.obs.splice(i, 1); } }
  for (let i = cur.coins.length - 1; i >= 0; i--) { const c = cur.coins[i]; if (c.s < P.s - 12 && !c.pull) { freeCoin(c); cur.coins.splice(i, 1); const j = coins.indexOf(c); if (j >= 0) coins.splice(j, 1); } }
  // build ahead: this road, and the next one once the turn is chosen
  genStep(cur, P.s, 1); if (cur.next) genStep(cur.next, P.s - cur.L, 1);
  // zone banner
  const z = themeAt(P.D); if (z !== curZone) { curZone = z; toast(T('z_' + z), T('zs_' + z)); A.sfx('zone'); A.setFestival(z === 'town' ? 1 : 0); if (z === 'bridge') { run.bridge = 1; } }
  // the junction ahead: show the arrow
  const toJ = cur.L - P.s; const ta = $('turnA');
  if (!cur.choice && toJ < 30 && toJ > -2) { ta.textContent = cur.open.length === 2 ? '◀   ▶' : cur.open[0] < 0 ? '◀' : '▶'; ta.classList.add('on'); if (SV.tut < 4 && !run.turnHint) { run.turnHint = 1; hint(T('hintTurn')); } } else ta.classList.remove('on');
  // moving things
  for (const o of cur.obs) {
    if (o.type === 'pow') continue;
    const ahead = (o.s0 + o.s1) / 2 - P.s;
    if (o.vs && ahead < 70) { const d = o.vs * dt; o.s0 += d; o.s1 += d; o.m.position.z -= d; if (o.onc && !o.horn && ahead < 30) { o.horn = true; A.sfx(o.kind === 'bus' ? 'busHorn' : 'autoHorn'); } }
    if (o.busOut && ahead < o.trig) { if (!o.horn) { o.horn = true; A.sfx('busHorn', { tune: [0, 5, 9, 12, 9, 5] }); } o.x += (o.tx - o.x) * Math.min(1, dt * 1.4); o.m.position.x = o.x; o.m.rotation.y = -(o.tx - o.x) * 0.06; }
    if (o.cross && ahead < o.trig) { if (!o.horn) { o.horn = true; if (o.kind === 'cow') A.sfx('moo'); } if ((o.cvx > 0 && o.x < o.xMax) || (o.cvx < 0 && o.x > o.xMax)) { o.x += o.cvx * dt; o.m.position.x = o.x; } }
  }
  // coins: pick up and magnet pull
  const hp = heroWorld(_v2.set(0, 0, 0)).add(warp); hp.y += 0.9;
  for (const sg of [cur, cur.next]) { if (!sg) continue; for (const c of sg.coins) { if (!c.alive) continue;
    if (c.pull) { c.w.lerp(hp, Math.min(1, dt * 12)); if (c.w.distanceTo(hp) < 0.7) collectCoin(c); continue; }
    if (sg !== cur) continue;
    const ds = c.s - P.s, dx = c.x - P.x;
    if (PW.mag > 0 && ds > -1 && ds < 18 && Math.abs(dx) < 8) { c.pull = true; continue; }
    if (Math.abs(ds) < 0.8 && Math.abs(dx) < 0.95 && Math.abs(c.y - (P.y + (P.slideT > 0 ? 0.5 : 0.9))) < 1.05) collectCoin(c); } }
  // hits
  const ph = P.slideT > 0 && P.y < 0.3 ? 0.85 : 1.75;
  for (const o of cur.obs) {
    if (o.hit) continue; const ov = P.s + 0.35 > o.s0 && P.s - 0.35 < o.s1; const ox2 = Math.abs(P.x - o.x) < o.hw + 0.3; const oy = P.y < o.y1 && P.y + ph > o.y0;
    if (o.type === 'pow') { if (ov && ox2) { o.hit = true; o.m.visible = false; takePow(o.pk); } continue; }
    if (!o.passed && o.s1 < P.s - 0.4) { o.passed = true; if (o.kind === 'bus') run.bus++; if ((o.onc || o.busOut || o.fwd) && Math.abs(P.x - o.x) < o.hw + 1.4 && !o.hit) { pop(T('near') + ' +' + 25 * SV.mult); run.score += 25 * SV.mult; A.sfx('near'); } }
    if (!(ov && ox2 && oy)) { o.wasS = ov; continue; }
    if (P.invT > 0 || PW.chaya > 0) { if (PW.chaya > 0 && o.type !== 'trip') { o.hit = true; knock(o); } continue; }
    // what kind of hit: from the side while changing lane, a trip, or straight into it
    const side = o.wasS && Math.abs(P.xv) > 1.5;
    if (o.type === 'trip') { o.hit = true; if (RAIN) A.sfx('splash'); stumble(); }
    else if (side) { o.hit = false; P.lane = P.prevLane ?? P.lane; stumble(); P.invT = 0.5; }
    else { o.hit = true; if (PW.umb > 0) { PW.umb = 0; P.invT = 1.2; A.sfx('shield'); pop(T('shield')); knock(o); vib(40); } else { die(o.type === 'high' ? 'crash' : 'crash', T('o_' + o.name)); return; } }
  }
  // the dog: falls back after a while, comes close after a trip
  if (dogClose > 0) dogClose -= dt;
  const want = dogClose > 0 ? 2.4 : 9.5; dogGap += (want - dogGap) * Math.min(1, dt * (want < dogGap ? 3 : 0.5));
  if (dogClose > 0 && performance.now() - lastBark > 1400) { lastBark = performance.now(); A.sfx('bark', { once: R() < 0.5 }); }
  // missions in the middle of the run
  checkMissions(false);
  // record
  if (!run.recShown && SV.best > 0 && run.score > SV.best) { run.recShown = true; toast(T('newRec'), '🏆'); A.sfx('record'); }
  // first-run hints
  if (SV.tut < 4) tutorial(cur);
  placeHero(dt, v);
  updHud();
}
function tutorial(cur) {
  if (hintT > 0) return; const near = cur.obs.find(o => o.type !== 'pow' && o.s0 - P.s > 6 && o.s0 - P.s < 26 && Math.abs(o.x - P.x) < o.hw + 0.3);
  if (P.D > 8 && !run.h0) { run.h0 = 1; hint(T('hintLane')); return; }
  if (near) { if ((near.type === 'low' || near.type === 'trip') && !run.h1) { run.h1 = 1; hint(T('hintJump')); } else if (near.type === 'high' && !run.h2) { run.h2 = 1; hint(T('hintSlide')); } else if (near.type === 'block' && !run.h3) { run.h3 = 1; hint(T('hintLane')); } }
}
function knock(o) { o.knock = 1; const m = o.m; m.rotation.z = (R() - 0.5) * 0.8; m.position.y = 0.3; m.position.x += (o.x > P.x ? 1 : -1) * 1.5; }
function collectCoin(c) { c.alive = false; freeCoin(c); run.coins++; SV.tot++; run.score += 5 * SV.mult; A.sfx('coin'); }
function takePow(k) {
  if (k === 'chaya') { PW.chaya = chayaDur(); P.invT = PW.chaya + 1; run.chaya++; A.sfx('chaya'); toast(T('chaya'), '🍵'); }
  if (k === 'umb') { PW.umb = umbDur(); A.sfx('power'); toast(T('umb'), '☂️'); }
  if (k === 'mag') { PW.mag = magDur(); A.sfx('power'); toast(T('mag'), '🧲'); }
}
function stumble() {
  run.stumbles++; A.sfx('stumble'); A.streetSfx('oof'); vib(60); flash(); jolt(0.5, 0.06); puff(heroBox.position, 10, 0.5, 1.1);
  if (dogClose > 0) { die('dog'); return; }
  dogClose = 7; P.stumbleT = 0.6; P.invT = Math.max(P.invT, 0.6); dogGap = Math.min(dogGap, 4); pop(T('stumble')); A.sfx('bark');
}
function flash() { const f = $('flash'); f.style.opacity = 1; setTimeout(() => f.style.opacity = 0, 180); }

const _f = new THREE.Vector3(), _r = new THREE.Vector3();
function placeHero(dt, v) {
  // heading eases round the turn; a little warp hides the jump to the new road
  let dh = P.seg.h - camH; while (dh > Math.PI) dh -= Math.PI * 2; while (dh < -Math.PI) dh += Math.PI * 2; camH += dh * Math.min(1, dt * 7);
  warp.multiplyScalar(Math.max(0, 1 - dt * 6));
  const hp = heroWorld(_v.set(0, 0, 0)).add(warp); hp.y = P.y;
  heroBox.position.copy(hp); heroBox.rotation.y = camH + (P.x - LANES[P.lane + 1]) * -0.12;
  _f.set(-Math.sin(camH), 0, -Math.cos(camH)); _r.set(Math.cos(camH), 0, -Math.sin(camH));
  // animation
  if (hero) { const sliding = P.slideT > 0 && P.y < 0.05; animPerson(hero, P.y > 0.05 ? 'jump' : sliding ? 'slide' : P.stumbleT > 0 ? 'stumble' : 'run', dt, v, clock.t); }
  // the dog
  const dp = _v2.copy(hp).addScaledVector(_f, -dogGap).addScaledVector(_r, (P.lane < 1 ? 1.35 : -1.35) + Math.sin(clock.t * 1.3) * 0.3); dp.y = 0;
  dog.position.lerp(dp, Math.min(1, dt * 10)); dog.rotation.y = camH; dog.visible = dogGap < 8.5; animTiger(tiger, dt, v);
  // camera: behind and above, leaning into the turn
  const cp = _v.copy(hp).addScaledVector(_f, -3.7).addScaledVector(_r, -P.x * 0.22); cp.y = 2.05 + P.y * 0.35;
  camPos.lerp(cp, Math.min(1, dt * 10));
  const lk = _v2.copy(hp).addScaledVector(_f, 10).addScaledVector(_r, -P.x * 0.15); lk.y = 1.3 + P.y * 0.25;
  camLook.lerp(lk, Math.min(1, dt * 12));
  camera.position.copy(camPos); camera.lookAt(camLook);
  const fovT = (innerWidth < innerHeight ? 74 : 62) + (PW.chaya > 0 ? 9 : 0) + Math.min(6, (v - 11) * 0.4); camera.fov += (fovT - camera.fov) * Math.min(1, dt * 3); camera.updateProjectionMatrix();
}

// ---------------- the end of a run ----------------
let deadWhy = '', deadX = '';
function die(why, x = '') {
  P.alive = false; state = 'dead'; deadT = 0; deadWhy = why; deadX = x; jolt(why === 'dog' ? 0.4 : 0.95, why === 'dog' ? 0.05 : 0.13); puff(heroBox.position, 16, 0.7, 1.4); A.streetSfx('oof'); A.sfx(why === 'dog' ? 'bark' : 'crash'); if (why !== 'dog') A.sfx('bark'); vib([80, 40, 120]); flash();
  $('turnA').classList.remove('on'); $('pad').classList.add('hide'); $('speedfx').style.opacity = 0;
  hideHint();
}
function deadStep(dt) {
  deadT += dt;
  // he falls back, Tiger runs in and takes the lunch, then trots off with it
  if (hero) animPerson(hero, 'fall', dt, 0, clock.t);
  const fwd = _f.set(-Math.sin(camH), 0, -Math.cos(camH)); const hp = heroBox.position;
  if (deadT < 0.9) { const tgt = _v2.copy(hp).addScaledVector(fwd, -0.6); tgt.y = 0; dog.position.lerp(tgt, Math.min(1, dt * 5)); dog.visible = true; animTiger(tiger, dt, 8); }
  else { if (pothi.parent !== tiger.userData.head) { tiger.userData.head.add(pothi); pothi.position.set(0, -0.12, 0.3); pothi.rotation.set(0, 0, 0); pothi.scale.setScalar(0.9); } dog.position.addScaledVector(fwd, dt * 5); dog.rotation.y = camH; animTiger(tiger, dt, 5); }
  const cp = _v.copy(hp).addScaledVector(fwd, -4.2).addScaledVector(_r, 1.6); cp.y = 2.4; camPos.lerp(cp, Math.min(1, dt * 3)); camera.position.copy(camPos); camLook.lerp(_v2.copy(hp).setY(0.6), Math.min(1, dt * 4)); camera.lookAt(camLook);
  if (deadT > 1.7 && $('cOver').classList.contains('hide') && state === 'dead') showOver();
}
function showOver() {
  const score = Math.floor(run.score), dist = Math.floor(P.D); const rec = score > SV.best;
  if (rec) { SV.best = score; } SV.bestD = Math.max(SV.bestD, dist); if (SV.day.d !== today()) SV.day = { d: today(), best: 0 }; SV.day.best = Math.max(SV.day.best, score);
  SV.coins += run.coins;
  // a little of every run goes to the Naattuvazhi bank
  let nv = 0; try { if (localStorage.getItem('nv_profile')) { const d = today(); if (SV.nvDay.d !== d) SV.nvDay = { d, a: 0 }; nv = Math.max(0, Math.min(100, Math.floor(run.coins / 2), 500 - SV.nvDay.a)); if (nv > 0) { SV.nvDay.a += nv; const bank = +(localStorage.getItem('nv_coins') ?? 1000); localStorage.setItem('nv_coins', String(bank + nv)); if (nv >= 20) { const l = JSON.parse(localStorage.getItem('nv_txn') || '[]'); l.unshift({ t: Date.now(), k: 'mannarkkad-run', a: nv }); localStorage.setItem('nv_txn', JSON.stringify(l.slice(0, 12))); } } } } catch (e) { }
  checkMissions(true); save();
  $('oT').textContent = deadWhy === 'dog' ? T('overDog') : deadWhy === 'wall' ? T('overWall') : T('overCrash');
  $('oWhy').textContent = deadWhy === 'dog' ? T('whyCaught') : deadWhy === 'wall' ? T('whyWall') : T('whyCrash', { x: deadX });
  $('oRec').textContent = T('newRec'); $('oRec').classList.toggle('hide', !rec);
  $('oScore').textContent = score.toLocaleString('en-IN'); $('oDist').textContent = dist + ' m'; $('oCoins').textContent = run.coins; $('oBest').textContent = SV.best.toLocaleString('en-IN'); $('oZone').textContent = T('z_' + themeAt(P.D)).split(',')[0].replace('മണ്ണാർക്കാട് ', '').replace('Mannarkkad ', '');
  $('oBank').textContent = nv > 0 ? T('bank', { n: nv }) : '';
  $('oMis').innerHTML = misHTML(true);
  const cost = 200 * Math.pow(2, run.revives); const rb = $('bRevive'); rb.classList.remove('hide'); rb.disabled = SV.coins < cost; rb.style.opacity = SV.coins < cost ? 0.5 : 1; rb.textContent = (SV.coins < cost ? T('reviveNo', { n: cost }) : '🍵 ' + T('revive', { n: cost })); rb.dataset.cost = cost;
  if (run.revives >= 3) rb.classList.add('hide');
  $('bShare').href = 'https://wa.me/?text=' + encodeURIComponent(T('share', { s: score, d: dist }) + URL_SELF);
  $('cOver').classList.remove('hide'); $('hud').classList.add('hide');
  if (rec) A.sfx('record');
}
function revive() {
  const cost = +$('bRevive').dataset.cost; if (SV.coins < cost) return; SV.coins -= cost; run.revives++; save();
  // undo the score already banked for this run, it continues
  SV.coins -= run.coins; if (SV.coins < 0) SV.coins = 0;
  $('cOver').classList.add('hide'); $('hud').classList.remove('hide'); showPad();
  P.alive = true; state = 'run'; P.invT = 2.5; PW.chaya = 1.5; dogGap = 9; dogClose = 0; P.lane = 0;
  // clear the way ahead
  for (const o of P.seg.obs) if (o.s0 > P.s - 5 && o.s0 < P.s + 25 && o.type !== 'pow') { o.hit = true; o.m.visible = false; }
  if (P.s > P.seg.L - 20 && !P.seg.choice) { P.seg.choice = P.seg.open[0]; makeNext(P.seg); }
  if (hero) holdInHand(hero, pothi);
  A.sfx('chaya');
}

// ---------------- missions ----------------
function misVal(id, live) {
  if (id === 'coins') return run?.coins || 0; if (id === 'dist') return Math.floor(P.D); if (id === 'jump') return run?.jumps || 0; if (id === 'slide') return run?.slides || 0;
  if (id === 'turns') return run?.turns || 0; if (id === 'chaya') return run?.chaya || 0; if (id === 'bridge') return run?.bridge || 0; if (id === 'total') return SV.tot; if (id === 'bus') return run?.bus || 0; return 0;
}
function misTarget(id) { const l = MIS[id]; const lv = SV.mis[id] || 0; return lv < l.length ? l[lv] : null; }
function refillMissions() { const ids = Object.keys(MIS).filter(id => misTarget(id) != null && !SV.act.includes(id)); while (SV.act.length < 3 && ids.length) SV.act.push(ids.splice(R() * ids.length | 0, 1)[0]); }
function checkMissions(final) {
  for (const id of [...SV.act]) {
    const tg = misTarget(id); if (tg == null) { SV.act.splice(SV.act.indexOf(id), 1); continue; }
    if (misVal(id) >= tg) { SV.mis[id] = (SV.mis[id] || 0) + 1; SV.act.splice(SV.act.indexOf(id), 1); SV.mult = Math.min(30, SV.mult + 1); const pay = 100 * SV.mis[id]; SV.coins += pay; if (state === 'run') { toast(T('misDone', { n: SV.mult }), '+' + pay + ' 🪙'); A.sfx('mission'); } refillMissions(); }
  }
  if (final) refillMissions();
}
function misHTML(live) {
  return SV.act.map(id => { const tg = misTarget(id); if (tg == null) return ''; const v = live || id === 'total' ? misVal(id) : 0; const p = Math.min(1, v / tg); return `<div class="mis"><div style="flex:1">${T('m_' + id, { n: tg })}</div><div class="pb"><i style="width:${p * 100}%"></i></div></div>`; }).join('');
}

// ---------------- menu, shop ----------------
function renderMenu() {
  $('mCoins').textContent = SV.coins.toLocaleString('en-IN'); $('mBest').textContent = SV.best.toLocaleString('en-IN'); $('mDay').textContent = (SV.day.d === today() ? SV.day.best : 0).toLocaleString('en-IN'); $('mMult').textContent = 'x' + SV.mult;
  document.querySelectorAll('.hero').forEach(b => b.classList.toggle('on', +b.dataset.h === SV.hero)); $('bSnd').textContent = SV.music ? '🔊' : '🔇';
}
function renderShop() {
  $('sCoins').textContent = SV.coins.toLocaleString('en-IN');
  const U = [['chaya', '🍵', 'upChaya', 'upChayaD'], ['umb', '☂️', 'upUmb', 'upUmbD'], ['mag', '🧲', 'upMag', 'upMagD'], ['head', '🚀', 'upHead', 'upHeadD']];
  $('ups').innerHTML = U.map(([k, ic, n, d]) => { const lv = SV.up[k] || 0; const c = UPC[lv]; return `<div class="up"><div class="ic">${ic}</div><div class="nm">${T(n)}<small>${T(d)}</small><div class="lv">${[0, 1, 2, 3, 4].map(i => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</div></div>${c ? `<button class="btn y" data-buy="${k}" ${SV.coins < c ? 'style="opacity:.5"' : ''}><span class="coin"></span>${c.toLocaleString('en-IN')}</button>` : `<span class="pill">${T('max')}</span>`}</div>`; }).join('');
  $('ups').querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { const k = b.dataset.buy, c = UPC[SV.up[k] || 0]; if (!c || SV.coins < c) { A.sfx('click'); return; } SV.coins -= c; SV.up[k] = (SV.up[k] || 0) + 1; save(); A.sfx('power'); renderShop(); renderMenu(); });
}
function goMenu() {
  state = 'menu'; A.stopMusic(); $('cOver').classList.add('hide'); $('cPause').classList.add('hide'); $('hud').classList.add('hide'); $('pad').classList.add('hide'); $('menu').classList.remove('hide'); paused = false;
  RAIN = false; setLook(); rain.visible = false;
  resetWorld(); buildHero(); dogGap = 2.2; renderMenu(); placeHero(0.016, 0); camPos.copy(camera.position);
}
let menuA = 0;
function menuStep(dt) {
  menuA += dt * 0.25;
  if (hero) animPerson(hero, 'idle', dt, 0, clock.t);
  const hp = heroBox.position; heroBox.rotation.y = 0;
  dog.position.set(hp.x + 1.1, 0, hp.z + 0.6); dog.rotation.y = -2.4 + Math.sin(menuA * 3) * 0.2 + Math.PI; dog.visible = true; animTiger(tiger, dt, 0);
  const a = Math.PI + Math.sin(menuA) * 0.5; const portrait = innerWidth < innerHeight;
  const dist = portrait ? 5.4 : 4.0; camera.position.set(hp.x + Math.sin(a) * dist, portrait ? 1.6 : 1.5, hp.z + Math.cos(a) * dist);
  // keep the runner clear of the menu: to the right of the title in landscape, under it in portrait
  _f.set(hp.x - camera.position.x, 0, hp.z - camera.position.z).normalize(); _r.crossVectors(_f, UP);
  camera.lookAt(hp.x - _r.x * (portrait ? 0 : 1.25), portrait ? 1.3 : 1.05, hp.z - _r.z * (portrait ? 0 : 1.25));
}
function togglePause() { if (state !== 'run') return; paused = !paused; $('cPause').classList.toggle('hide', !paused); $('pMis').innerHTML = misHTML(true); if (paused) A.stopMusic(); else A.startMusic(); }

// buttons
fastTap($('bPlay'), () => { if (state !== 'menu') return; A.initAudio(); A.sfx('click'); startRun(); });
fastTap($('bAgain'), () => { if (state !== 'dead') return; A.initAudio(); A.sfx('click'); startRun(); });
fastTap($('bMenu'), () => { A.sfx('click'); goMenu(); });
fastTap($('bRevive'), () => { if (state === 'dead') revive(); });
fastTap($('bPause'), () => togglePause()); fastTap($('bResume'), () => togglePause()); $('bQuit').onclick = () => { showOverFromPause(); };
function showOverFromPause() { paused = false; $('cPause').classList.add('hide'); die('crash', ''); deadT = 1.7; }
$('bPad').onclick = () => { SV.pad = padOn ? 0 : 1; save(); showPad(); };
$('bLang').onclick = () => { LANG = LANG === 'en' ? 'ml' : 'en'; try { localStorage.setItem('nv_lang', LANG); } catch (e) { } applyLang(); renderMenu(); A.sfx('click'); };
$('bSnd').onclick = () => { SV.music = SV.music ? 0 : 1; SV.sound = SV.music; save(); A.initAudio(); A.setMusic(!!SV.music); A.setSound(!!SV.sound); renderMenu(); };
$('bShop').onclick = () => { renderShop(); $('cShop').classList.remove('hide'); A.sfx('click'); };
$('bMis').onclick = () => { $('misL').innerHTML = misHTML(false); $('cMis').classList.remove('hide'); A.sfx('click'); };
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('.card').classList.add('hide'));
document.querySelectorAll('.hero').forEach(b => b.onclick = () => { SV.hero = +b.dataset.h; save(); buildHero(); renderMenu(); A.sfx('click'); });
document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'run' && !paused) togglePause(); });
A.setMusic(!!SV.music); A.setSound(!!SV.sound);

// ---------------- start ----------------
(async () => {
  applyLang(); refillMissions();
  const bar = $('loadBar'); let pr = 10; const tick = setInterval(() => { pr = Math.min(92, pr + 4); bar.style.width = pr + '%'; }, 120);
  try { rigOK = await Promise.race([Promise.all([loadRig('../models/'), loadRigUBC('../models/'), loadMoves('../models/rkr_moves.glb?v=1'), loadMxMoves().then(ok => ok && loadMx((SV.hero ? MXP.ammu : MXP.appu).m))]).then(([a, b]) => a || b), new Promise(r => setTimeout(() => r(false), 12000))]); } catch (e) { rigOK = false; }
  clearInterval(tick); bar.style.width = '100%';
  initPeds();
  buildHero(); goMenu();
  // warm up the shaders so the first run doesn't stutter
  try { renderer.compile(scene, camera); } catch (e) { }
  $('load').classList.add('hide'); window.__booted = 1;
  if (location.hash === '#play' || /[?&]autoplay/.test(location.search)) startRun();
  // the other people's files come in after the game has started; each street slot not in use takes its real person as soon as the file is in
  (async () => { await loadMx((SV.hero ? MXP.appu : MXP.ammu).m); for (const c of MXP.street) { await loadMx(c.m); refreshPeds(); } })();
  window.__mr = { P, SV, segs, setTS: v => TS = v, setD: v => START_D = v, get state() { return state; }, startRun, act, PW, run: () => run, die };
  requestAnimationFrame(t => { tPrev = t; frame(t); });
})();

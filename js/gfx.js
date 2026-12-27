// Graphics quality: materials, hand-made textures (drawn in code, nothing downloaded), lit sky, water and the
// High-only glow. Low keeps the old fast look; Medium and High get lit 3D materials, shadows and reflections.
import * as THREE from 'three';

export const G = { q: 'med', aniso: 1, uTime: { value: 0 } };
export function setGfx(q, renderer) { G.q = q; if (renderer) G.aniso = Math.min(q === 'high' ? 8 : 4, renderer.capabilities.getMaxAnisotropy?.() || 1); }
export const hiQ = () => G.q !== 'low';

// One material maker for the whole world. The look is a clean painted style (toon light in three soft steps)
// rather than half-real: flat confident colours, a clear sunlit side and a cool shade side, the way the best-looking
// phone games are lit. It is also cheaper than full physical light, so phones run it smoothly.
// soft toon light: the shade side stays warm and readable, the light rolls smoothly round a form (the finish of a
// polished animated film), with a gentle shoulder near full light instead of hard bands
const TOON = (() => { const v = [128, 150, 178, 204, 224, 238, 247, 253]; const d = new Uint8Array(v.length * 4); v.forEach((x, i) => d.set([x, x, x, 255], i * 4)); const t = new THREE.DataTexture(d, v.length, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t; })();
const NOT_TOON = ['roughness', 'metalness', 'flatShading', 'shininess', 'specular', 'envMapIntensity', 'envMap', 'roughnessMap', 'metalnessMap', 'reflectivity'];
export function lam(o = {}) {
  // a page can ask for natural light instead (Run Kerala Run sets NV_LOOK before it loads): soft physical light,
  // lit by the sky, for a warmer, more real look
  if (globalThis.NV_LOOK === 'natural-lite') { const p = { ...o }; for (const k of NOT_TOON) delete p[k]; delete p.gradientMap; return new THREE.MeshLambertMaterial(p); } // the same light, cheaper, for phones
  if (globalThis.NV_LOOK === 'natural') { const p = { ...o }; delete p.gradientMap; delete p.shininess; delete p.specular; delete p.reflectivity; return new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...p }); }
  const p = { ...o }; for (const k of NOT_TOON) delete p[k];
  return new THREE.MeshToonMaterial({ gradientMap: TOON, ...p });
}
// paint, glass and chrome share the same painted light, so nothing looks pasted in from another game
export function phong(o = {}) { return lam(o); }
export const toonGradient = TOON;

// ---------- textures drawn in code ----------
function cv(n) { const c = document.createElement('canvas'); c.width = c.height = n; return c; }
function rnd(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function finish(c, rep = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = G.aniso; t.needsUpdate = true; return t;
}
const cache = {};

// grass: soft clumps, blades and bare earth, near white so the ground's own colour shows through
export function grassTex() {
  // painted grass: broad soft patches of two greens and a few bright tufts, no pixel noise
  if (cache.grass) return cache.grass;
  const N = 512, c = cv(N), g = c.getContext('2d'), R = rnd(7);
  g.fillStyle = '#e6ecd8'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 70; i++) { const x = R() * N, y = R() * N, r = 40 + R() * 90; const light = R() < 0.5; for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); gr.addColorStop(0, light ? 'rgba(255,255,235,0.22)' : 'rgba(150,175,120,0.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2); } }
  g.lineWidth = 2; g.lineCap = 'round';
  for (let i = 0; i < 900; i++) { const x = R() * N, y = R() * N, h = 5 + R() * 7; g.strokeStyle = R() < 0.5 ? 'rgba(255,255,230,0.18)' : 'rgba(120,150,90,0.18)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 4, y - h); g.stroke(); }
  return (cache.grass = finish(c));
}

export function tileTex() {
  if (cache.tile) return cache.tile;
  const N = 256, c = cv(N), g = c.getContext('2d'), R = rnd(11);
  g.fillStyle = '#5a2a18'; g.fillRect(0, 0, N, N);
  const rows = 8, cols = 8, th = N / rows, tw = N / cols;
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const x = k * tw + (r % 2) * tw / 2, y = r * th; const base = [182 + R() * 40, 82 + R() * 30, 48 + R() * 18];
    for (const ox of [0, -N]) {
      const gr = g.createLinearGradient(x + ox, 0, x + ox + tw, 0);
      gr.addColorStop(0, `rgb(${base[0] * 0.62 | 0},${base[1] * 0.6 | 0},${base[2] * 0.6 | 0})`); gr.addColorStop(0.45, `rgb(${base[0] | 0},${base[1] | 0},${base[2] | 0})`); gr.addColorStop(1, `rgb(${base[0] * 0.7 | 0},${base[1] * 0.68 | 0},${base[2] * 0.66 | 0})`);
      g.fillStyle = gr; g.beginPath(); g.moveTo(x + ox + 1, y + 2); g.lineTo(x + ox + tw - 1, y + 2); g.quadraticCurveTo(x + ox + tw, y + th, x + ox + tw / 2, y + th + 1); g.quadraticCurveTo(x + ox, y + th, x + ox + 1, y + 2); g.fill();
      g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(x + ox, y + th - 3, tw, 3);
    }
    if (R() < 0.35) { g.fillStyle = `rgba(40,40,30,${0.15 + R() * 0.25})`; g.fillRect(x + R() * tw * 0.6, y + R() * th * 0.5, 6 + R() * 12, 4 + R() * 6); } // moss and monsoon dirt
  }
  return (cache.tile = finish(c));
}

// ---------- foliage: one atlas for every tree and plant, drawn in code ----------
// regions (u0, v0, u1, v1): a coconut frond with its leaflets, ringed palm bark, a clump of mango leaves,
// a torn banana leaf, a grass tuft and a hibiscus bush. Cut-out leaves are what make a tree read as a tree.
export const FOL = { frond: [0, 0, 0.5, 1], bark: [0.52, 0.02, 0.73, 0.98], leaves: [0.75, 0.5, 1, 1], banana: [0.75, 0.25, 1, 0.5], tuft: [0.75, 0, 0.875, 0.25], bush: [0.875, 0, 1, 0.25] };
export function foliageTex() {
  if (cache.fol) return cache.fol;
  const N = 1024, c = cv(N), g = c.getContext('2d'), R = rnd(23);
  const box = r => [r[0] * N, (1 - r[3]) * N, (r[2] - r[0]) * N, (r[3] - r[1]) * N]; // canvas rect of an atlas region
  const leafCol = (l = 0) => { const h = 88 + R() * 26, sat = 45 + R() * 20, lig = 24 + R() * 16 + l; return `hsl(${h},${sat}%,${lig}%)`; };
  // coconut frond: a midrib from the base (bottom) to the tip, long narrow leaflets angled forward, drooping at the ends
  { const [x, y, w, h] = box(FOL.frond); const cx = x + w / 2;
    for (let i = 0; i < 70; i++) { const t = 0.06 + i / 70 * 0.92, py = y + h - t * h, L = w * 0.47 * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.92) * (0.85 + R() * 0.2);
      for (const sd of [-1, 1]) { if (R() < 0.04) continue; const ang = 0.55 + R() * 0.15; const ex = cx + sd * L * Math.sin(ang + 0.6), ey = py - L * Math.cos(ang + 0.6) * 0.55;
        g.strokeStyle = leafCol(t * 8); g.lineWidth = 4 + (1 - t) * 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, py); g.quadraticCurveTo(cx + sd * L * 0.5, py - L * 0.45, ex, ey + L * 0.12); g.stroke();
        g.strokeStyle = 'rgba(255,255,190,0.18)'; g.lineWidth = 1; g.stroke(); } }
    g.strokeStyle = '#8a8a3a'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, y + h); g.lineTo(cx, y + 4); g.stroke(); }
  // palm bark: pale grey-brown with the leaf-scar rings and vertical cracks (vertex colour tints it)
  { const [x, y, w, h] = box(FOL.bark); g.fillStyle = '#b8ab98'; g.fillRect(x, y, w, h);
    for (let i = 0; i < 800; i++) { const v = R() < 0.5 ? 'rgba(60,45,30,0.12)' : 'rgba(255,250,235,0.1)'; g.fillStyle = v; g.fillRect(x + R() * w, y + R() * h, 1 + R() * 3, 4 + R() * 14); }
    for (let yy = y; yy < y + h; yy += 18 + R() * 10) { g.fillStyle = 'rgba(70,55,40,0.42)'; g.fillRect(x, yy, w, 3 + R() * 2); g.fillStyle = 'rgba(255,245,225,0.18)'; g.fillRect(x, yy + 4, w, 2); } }
  // mango / jack tree leaves: a dense rounded clump of glossy oval leaves, ragged at the edge
  const leafClump = (r, n, big) => { const [x, y, w, h] = box(r); const cx = x + w / 2, cy = y + h / 2;
    for (let i = 0; i < n; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * w * 0.47, px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d * 0.95, sz = big * (0.7 + R() * 0.6);
      g.save(); g.translate(px, py); g.rotate(R() * 6.28); g.fillStyle = leafCol(-4 + (1 - d / (w * 0.47)) * 6 + (py < cy ? 6 : 0)); g.beginPath(); g.ellipse(0, 0, sz, sz * 0.38, 0, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,200,0.14)'; g.beginPath(); g.ellipse(-sz * 0.2, -sz * 0.1, sz * 0.6, sz * 0.14, 0, 0, 7); g.fill(); g.restore(); } };
  leafClump(FOL.leaves, 900, 15);
  // banana leaf: broad, bright, with a pale midrib and the torn slits the wind makes
  { const [x, y, w, h] = box(FOL.banana); const cx = x + w / 2;
    g.fillStyle = '#6fb23e'; g.beginPath(); g.moveTo(cx, y + h - 2); g.bezierCurveTo(x + 4, y + h * 0.7, x + 6, y + h * 0.2, cx, y + 3); g.bezierCurveTo(x + w - 6, y + h * 0.2, x + w - 4, y + h * 0.7, cx, y + h - 2); g.fill();
    g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 9; i++) { const yy = y + h * (0.15 + R() * 0.7), sd = R() < 0.5 ? -1 : 1; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + sd * 6, yy); g.lineTo(cx + sd * w * 0.5, yy - 10); g.stroke(); } g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 30; i++) { const yy = y + h * (0.1 + i / 32); g.strokeStyle = 'rgba(40,90,20,0.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, yy); g.lineTo(x + 8, yy - 14); g.moveTo(cx, yy); g.lineTo(x + w - 8, yy - 14); g.stroke(); }
    g.strokeStyle = '#d6e6a0'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, y + h); g.lineTo(cx, y + 6); g.stroke(); }
  // grass tuft: blades fanning up from the base, mixed greens with dry tips
  { const [x, y, w, h] = box(FOL.tuft); for (let i = 0; i < 60; i++) { const bx = x + w * (0.2 + R() * 0.6), tx = bx + (R() - 0.5) * w * 0.7, ty = y + h * (0.05 + R() * 0.45);
      g.strokeStyle = R() < 0.15 ? `hsl(55,40%,${50 + R() * 15}%)` : leafCol(6); g.lineWidth = 2 + R() * 2; g.beginPath(); g.moveTo(bx, y + h); g.quadraticCurveTo(bx, ty + (y + h - ty) * 0.4, tx, ty); g.stroke(); } }
  // hibiscus / chembarathi bush: a leafy clump with red flowers
  { leafClump(FOL.bush, 260, 9); const [x, y, w, h] = box(FOL.bush); for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = R() * w * 0.36, px = x + w / 2 + Math.cos(a) * d, py = y + h / 2 + Math.sin(a) * d;
      g.fillStyle = R() < 0.75 ? '#d7192a' : '#f2a23a'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(px + Math.cos(k * 1.26) * 5, py + Math.sin(k * 1.26) * 5, 5, 3.5, k * 1.26, 0, 7); g.fill(); } g.fillStyle = '#ffe066'; g.fillRect(px - 1, py - 1, 3, 3); } }
  const t = finish(c); t.generateMipmaps = true; return (cache.fol = t);
}

// footpath pavers: interlocking blocks in two greys with the odd red one, soft joints and grime, so a footpath reads as a footpath and not a bathroom floor
export function paverTex() {
  if (cache.paver) return cache.paver;
  const N = 256, c = cv(N), g = c.getContext('2d'), R = rnd(5);
  g.fillStyle = '#7d786f'; g.fillRect(0, 0, N, N);
  const bw = N / 8, bh = N / 16;
  for (let y = 0; y < 16; y++) for (let x = -1; x < 9; x++) { const ox = (y % 2) * bw / 2; const red = R() < 0.12; const v = 150 + R() * 28 | 0;
    g.fillStyle = red ? `rgb(${v + 20},${v * 0.62 | 0},${v * 0.5 | 0})` : `rgb(${v},${v - 4},${v - 12})`; g.fillRect(x * bw + ox + 1, y * bh + 1, bw - 2, bh - 2);
    g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(x * bw + ox + 1, y * bh + 1, bw - 2, 2); }
  for (let i = 0; i < 2600; i++) { g.fillStyle = R() < 0.5 ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.05)'; g.fillRect(R() * N, R() * N, 1 + R() * 2, 1 + R() * 2); }
  for (let i = 0; i < 14; i++) { const x = R() * N, y = R() * N, r = 8 + R() * 26; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(40,35,25,0.16)'); gr.addColorStop(1, 'rgba(40,35,25,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  return (cache.paver = finish(c));
}
// concrete yard (bus stand, petrol pump): slabs with saw-cut joints, oil stains and wear
export function concreteTex() {
  if (cache.concrete) return cache.concrete;
  const N = 256, c = cv(N), g = c.getContext('2d'), R = rnd(17);
  g.fillStyle = '#b3aea4'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 1200; i++) { const v = R(); g.fillStyle = v < 0.5 ? `rgba(0,0,0,${0.03 + R() * 0.05})` : `rgba(255,255,255,${0.02 + R() * 0.05})`; g.fillRect(R() * N, R() * N, 1 + R() * 2, 1 + R() * 2); }
  for (let i = 0; i < 2; i++) { g.fillStyle = 'rgba(60,55,48,0.35)'; g.fillRect(0, i * N / 2, N, 2); g.fillRect(i * N / 2, 0, 2, N); }
  for (let i = 0; i < 5; i++) { const x = R() * N, y = R() * N, r = 10 + R() * 26; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(30,28,24,${0.05 + R() * 0.06})`); gr.addColorStop(1, 'rgba(30,28,24,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  return (cache.concrete = finish(c));
}

// hills far away: dense forest canopy
export function forestTex() {
  if (cache.forest) return cache.forest;
  const N = 256, c = cv(N), g = c.getContext('2d'), R = rnd(3);
  g.fillStyle = '#d4dccb'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 1800; i++) { const x = R() * N, y = R() * N, r = 2 + R() * 6; const v = 165 + R() * 90 | 0; g.fillStyle = `rgba(${v * 0.85 | 0},${v},${v * 0.8 | 0},0.45)`; for (const ox of [-N, 0, N]) { g.beginPath(); g.arc(x + ox, y, r, 0, 7); g.fill(); } }
  return (cache.forest = finish(c));
}

// ---------- sky: gradient, sun, glow and slow moving clouds ----------
export function skyMaterial(skyU) {
  Object.assign(skyU, { sunDir: { value: new THREE.Vector3(0.3, 0.6, 0.2) }, cloud: { value: 0.45 }, night: { value: 0 }, uTime: G.uTime });
  const clouds = G.q !== 'low';
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 vP; void main(){vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform float cloud; uniform float night; uniform float uTime; varying vec3 vP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float s=0.0,a=0.5; for(int i=0;i<5;i++){s+=a*n(p); p*=2.03; a*=0.5;} return s;}
      void main(){
        vec3 d=normalize(vP); float hgt=clamp(d.y*1.6+0.1,0.0,1.0);
        vec3 c=mix(bottom,top,pow(hgt,0.8));
        float sd=max(dot(d,normalize(sunDir)),0.0); float up=clamp(sunDir.y*3.0,0.0,1.0)*(1.0-night);
        c+=vec3(1.0,0.78,0.5)*pow(sd,8.0)*0.35*up + vec3(1.0,0.95,0.85)*smoothstep(0.9993,0.9997,sd)*up*2.0;
        ${clouds ? `if(d.y>0.0){ vec2 uv=d.xz/(d.y+0.12)*1.2+vec2(uTime*0.004,uTime*0.002);
          float f=fbm(uv); float cov=smoothstep(0.62-cloud*0.35,0.95-cloud*0.25,f)*smoothstep(0.0,0.18,d.y);
          vec3 cc=mix(vec3(1.0,0.99,0.97),vec3(0.62,0.66,0.72),smoothstep(0.55,1.0,f)*0.8+cloud*0.35);
          cc=mix(cc,bottom*0.9,night*0.85); cc+=vec3(1.0,0.75,0.45)*pow(sd,6.0)*0.4*up;
          c=mix(c,cc,cov*0.92); }` : ''}
        gl_FragColor=vec4(c,1.0);
        #include <colorspace_fragment>
      }`,
  });
}

// ---------- water: moving ripples that catch the sky ----------
export function waterMaterial(color) {
  if (G.q === 'low') return new THREE.MeshPhongMaterial({ color, shininess: 90, specular: 0x88bbdd, transparent: true, opacity: 0.92 });
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.9, envMapIntensity: 1.2 }); // water stays glossy: sky and sun shine on it
  m.onBeforeCompile = sh => {
    sh.uniforms.uTime = G.uTime;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWw;').replace('#include <project_vertex>', '#include <project_vertex>\nvWw=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWw; uniform float uTime;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec2 p=vWw.xz; float t=uTime;
          vec2 g=vec2(cos(p.x*0.9+t*1.3)+0.6*cos(p.x*2.3-p.y*1.7+t*2.1)+0.3*cos((p.x+p.y)*4.1+t*2.9), cos(p.y*0.8-t*1.1)+0.6*cos(p.y*2.1+p.x*1.3-t*1.7)+0.3*cos((p.y-p.x)*3.7-t*2.6));
          vec3 wn=normalize(vec3(-g.x*0.06,1.0,-g.y*0.06)); normal=normalize((viewMatrix*vec4(wn,0.0)).xyz); }`);
  };
  return m;
}

// ---------- environment light from the sky (soft light and reflections from all around) ----------
export function makeEnv(renderer) {
  if (G.q === 'low') return null;
  const pm = new THREE.PMREMGenerator(renderer); const sc = new THREE.Scene();
  const u = { top: { value: new THREE.Color() }, bottom: { value: new THREE.Color() }, ground: { value: new THREE.Color() } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: u,
    vertexShader: 'varying vec3 vP; void main(){vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'uniform vec3 top; uniform vec3 bottom; uniform vec3 ground; varying vec3 vP; void main(){ float y=vP.y; vec3 c= y>0.0 ? mix(bottom,top,pow(clamp(y*1.5,0.0,1.0),0.7)) : mix(bottom*0.8,ground,clamp(-y*4.0,0.0,1.0)); gl_FragColor=vec4(c,1.0);}' }));
  sc.add(dome); let rt = null, last = '';
  return {
    update(top, bot, groundC) {
      const key = top.getHexString() + bot.getHexString();
      if (key === last) return rt?.texture; last = key;
      u.top.value.copy(top); u.bottom.value.copy(bot); u.ground.value.copy(groundC);
      try { const n = pm.fromScene(sc, 0, 0.1, 50); rt?.dispose(); rt = n; } catch (e) { return null; }
      return rt.texture;
    },
  };
}

// ---------- High only: soft glow on bright things (lamps at night, sun on white walls) ----------
export async function makeComposer(renderer, scene, camera) {
  if (G.q !== 'high') return null;
  try {
    const P = await import('../vendor/post.js');
    const size = renderer.getSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x * renderer.getPixelRatio(), size.y * renderer.getPixelRatio(), { type: THREE.HalfFloatType, samples: 4 });
    const comp = new P.EffectComposer(renderer, rt);
    comp.addPass(new P.RenderPass(scene, camera));
    const bloom = new P.UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.32, 0.55, 0.88); comp.addPass(bloom);
    comp.addPass(new P.OutputPass());
    return { comp, bloom, setSize: (w, h) => { comp.setPixelRatio(renderer.getPixelRatio()); comp.setSize(w, h); }, render: () => comp.render() };
  } catch (e) { console.warn('glow off', e); return null; }
}

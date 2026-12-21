// Graphics quality: materials, hand-made textures (drawn in code, nothing downloaded), lit sky, water and the
// High-only glow. Low keeps the old fast look; Medium and High get lit 3D materials, shadows and reflections.
import * as THREE from 'three';

export const G = { q: 'med', aniso: 1, uTime: { value: 0 } };
export function setGfx(q, renderer) { G.q = q; if (renderer) G.aniso = Math.min(q === 'high' ? 8 : 4, renderer.capabilities.getMaxAnisotropy?.() || 1); }
export const hiQ = () => G.q !== 'low';

// One material maker for the whole world: matte lit 3D material on Medium/High, the cheap one on Low.
export function lam(o = {}) {
  if (G.q === 'low') return new THREE.MeshLambertMaterial(o);
  return new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, ...o });
}

// shiny things (paint, glass, chrome): the old Phong look on Low, real reflections of the sky on Medium/High
export function phong(o = {}) {
  if (G.q === 'low') return new THREE.MeshPhongMaterial(o);
  const { shininess = 30, specular, ...r } = o; void specular;
  return new THREE.MeshStandardMaterial({ roughness: Math.min(0.9, Math.max(0.08, 1 - shininess / 130)), metalness: 0.1, ...r });
}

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
  if (cache.grass) return cache.grass;
  const N = 512, c = cv(N), g = c.getContext('2d'), R = rnd(7);
  g.fillStyle = '#dfe4d2'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 260; i++) { const x = R() * N, y = R() * N, r = 10 + R() * 40; const gr = g.createRadialGradient(x, y, 0, x, y, r); const l = R() < 0.55 ? 'rgba(150,170,120,' : 'rgba(255,255,235,'; gr.addColorStop(0, l + (0.5 * R()) + ')'); gr.addColorStop(1, l + '0)'); g.fillStyle = gr; for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { g.save(); g.translate(ox, oy); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); } }
  for (let i = 0; i < 26; i++) { const x = R() * N, y = R() * N, r = 4 + R() * 12; g.fillStyle = `rgba(190,165,120,${0.25 + R() * 0.25})`; g.beginPath(); g.ellipse(x, y, r, r * (0.5 + R() * 0.5), R() * 3, 0, 7); g.fill(); }
  g.lineWidth = 1.2;
  for (let i = 0; i < 9000; i++) { const x = R() * N, y = R() * N, h = 3 + R() * 7, a = -1.2 + R() * 0.8; const v = 150 + R() * 105 | 0; g.strokeStyle = `rgba(${v - 40},${v},${v - 70},${0.35 + R() * 0.4})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * h * 0.4, y - h); g.stroke(); }
  return (cache.grass = finish(c));
}

// Mangalore tiles: rows of curved clay tiles, each a little different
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

// footpath pavers
export function paverTex() {
  if (cache.paver) return cache.paver;
  const N = 256, c = cv(N), g = c.getContext('2d'), R = rnd(5);
  g.fillStyle = '#8d877c'; g.fillRect(0, 0, N, N);
  const s = N / 8;
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = 196 + R() * 34 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 16})`; g.fillRect(x * s + 1.5, y * s + 1.5, s - 3, s - 3); if (R() < 0.2) { g.fillStyle = 'rgba(60,50,40,0.18)'; g.fillRect(x * s + R() * s * 0.5, y * s + R() * s * 0.5, s * 0.4, s * 0.3); } }
  return (cache.paver = finish(c));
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
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.9, envMapIntensity: 1.2 });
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

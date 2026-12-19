// Builds a town's 3D world from its data in towns.js.
import * as THREE from 'three';
import { buildCountryside } from './countryside.js';
import { buildSpot } from './spots.js';

const FONT = '"Anek Malayalam", "Noto Sans Malayalam", sans-serif';

// ---------- small helpers ----------
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const col = c => new THREE.Color(c);
const lerp = (a, b, t) => a + (b - a) * t;

export function boardTexture(en, ml, bg, fg, opts = {}) {
  const W = opts.w || 1024, H = opts.h || 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // subtle panel shading and frame, like a real flex board
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(1, 'rgba(0,0,0,.14)');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = H * 0.03; g.strokeRect(0, 0, W, H);
  if (opts.style === 'band') { g.fillStyle = opts.band || fg; g.fillRect(0, H * 0.9, W, H * 0.1); g.fillRect(0, 0, W, H * 0.05); }
  if (opts.style === 'frame') { g.strokeStyle = opts.band || fg; g.lineWidth = H * 0.045; g.strokeRect(H * 0.07, H * 0.07, W - H * 0.14, H - H * 0.14); }
  if (opts.style === 'split') { g.fillStyle = opts.band || fg; g.fillRect(0, 0, H * 0.32, H); g.fillRect(W - H * 0.32, 0, H * 0.32, H); }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const fit = (text, weight, size, maxW) => { let s = size; do { g.font = `${weight} ${s}px ${FONT}`; s -= 2; } while (g.measureText(text).width > maxW && s > 10); };
  if (opts.wordmark) {
    fit(en, 700, H * 0.5, W * 0.86); g.fillText(en, W / 2, H * 0.40);
    if (ml) { fit(ml, 500, H * 0.2, W * 0.86); g.globalAlpha = .85; g.fillText(ml, W / 2, H * 0.78); g.globalAlpha = 1; }
  } else if (en && ml) {
    fit(en, 800, H * 0.44, W * 0.9); g.fillText(en, W / 2, H * 0.36);
    fit(ml, 600, H * 0.3, W * 0.9); g.fillText(ml, W / 2, H * 0.76);
  } else {
    fit(ml || en, 700, H * 0.6, W * 0.9); g.fillText(ml || en, W / 2, H * 0.54);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// Polyline helpers (game units)
function segInfo(pts) {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz);
    segs.push({ ax, az, bx, bz, dx: dx / L, dz: dz / L, L });
  }
  return segs;
}
function distSeg(x, z, s) {
  const px = x - s.ax, pz = z - s.az; let t = px * s.dx + pz * s.dz; t = Math.max(0, Math.min(s.L, t));
  const cx = s.ax + s.dx * t, cz = s.az + s.dz * t; return { d: Math.hypot(x - cx, z - cz), cx, cz, t };
}

function ribbon(pts, width, y, color, opts = {}) {
  // triangle strip with mitred joins
  const pos = [], uv = [], idx = []; let acc = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]; const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
    let nx = -dz, nz = dx; let m = 1;
    if (i > 0 && i < pts.length - 1) {
      const d1x = p[0] - a[0], d1z = p[1] - a[1], l1 = Math.hypot(d1x, d1z) || 1;
      const nx1 = -d1z / l1, nz1 = d1x / l1; m = 1 / Math.max(0.5, nx * nx1 + nz * nz1);
    }
    if (i > 0) acc += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    const hw = width / 2 * m;
    pos.push(p[0] + nx * hw, y, p[1] + nz * hw, p[0] - nx * hw, y, p[1] - nz * hw);
    uv.push(0, acc / (opts.uvLen || width), 1, acc / (opts.uvLen || width));
    if (i < pts.length - 1) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const m = opts.material || new THREE.MeshLambertMaterial({ color });
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; return mesh;
}

function roadTexture(main) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#44464b'; g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,0,0'},${Math.random() * .06})`; g.fillRect(Math.random() * 128, Math.random() * 256, 2, 2); }
  g.fillStyle = '#e9e6dc'; g.fillRect(4, 0, 3, 256); g.fillRect(121, 0, 3, 256);
  if (main) { g.fillStyle = '#f2c230'; g.fillRect(62, 0, 4, 120); } else { g.fillStyle = '#d9d6cc'; g.fillRect(62, 0, 3, 90); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// merge simple geometries with per-part vertex colours (for instanced trees, etc.)
function mergeColored(parts) {
  const pos = [], nor = [], colr = [], idx = []; let off = 0;
  for (const [geo, color, mat4] of parts) {
    const g = geo.index ? geo.toNonIndexed() : geo; if (mat4) g.applyMatrix4(mat4);
    const p = g.attributes.position, n = g.attributes.normal; const c = col(color);
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); colr.push(c.r, c.g, c.b); idx.push(off + i); }
    off += p.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
  g.setIndex(idx); return g;
}
const M4 = () => new THREE.Matrix4();

function palmGeometry() {
  const parts = []; const segs = 6; let x = 0, y = 0; const lean = 0.55;
  for (let i = 0; i < segs; i++) {
    const h = 1.6; const g = new THREE.CylinderGeometry(0.17 - i * 0.012, 0.2 - i * 0.012, h, 6);
    const m = M4().makeRotationZ(-lean * (i / segs) * 0.5).setPosition(x, y + h / 2, 0);
    parts.push([g, i % 2 ? '#7a5a3a' : '#8a6a46', m]); x += Math.sin(lean * (i / segs) * 0.5) * h; y += h * 0.97;
  }
  for (let k = 0; k < 9; k++) {
    const a = (k / 9) * Math.PI * 2; const g = new THREE.PlaneGeometry(0.55, 3.4, 1, 3);
    const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const yy = pa.getY(i) + 1.7; pa.setY(i, yy); pa.setZ(i, -0.12 * yy * yy); }
    g.computeVertexNormals();
    const m = M4().makeRotationY(a).multiply(M4().makeRotationX(-1.0)).setPosition(x, y, 0);
    parts.push([g, k % 2 ? '#2f7a2c' : '#3d8f35', m]);
  }
  const nut = new THREE.IcosahedronGeometry(0.35, 0); parts.push([nut, '#6b8f2a', M4().setPosition(x, y - 0.3, 0)]);
  return mergeColored(parts);
}
function treeGeometry() {
  const parts = [];
  parts.push([new THREE.CylinderGeometry(0.25, 0.35, 3, 6), '#6b4a2f', M4().setPosition(0, 1.5, 0)]);
  parts.push([new THREE.IcosahedronGeometry(2.6, 0), '#2f6b2a', M4().setPosition(0, 4.2, 0)]);
  parts.push([new THREE.IcosahedronGeometry(1.9, 0), '#3f8a34', M4().setPosition(1.2, 5.0, 0.6)]);
  parts.push([new THREE.IcosahedronGeometry(1.7, 0), '#357a2e', M4().setPosition(-1.1, 4.8, -0.5)]);
  return mergeColored(parts);
}
function bananaGeometry() {
  const parts = [[new THREE.CylinderGeometry(0.16, 0.2, 2.2, 6), '#7d8f3a', M4().setPosition(0, 1.1, 0)]];
  for (let k = 0; k < 6; k++) { const g = new THREE.PlaneGeometry(0.8, 2.4); const m = M4().makeRotationY(k * 1.05).multiply(M4().makeRotationX(-0.7)).setPosition(0, 2.4, 0); g.translate(0, 1.2, 0); g.applyMatrix4(m); parts.push([g, '#5fa83a', null]); }
  return mergeColored(parts);
}

// ---------- the world ----------
// a flat sign readable from both sides (the back is a mirrored copy, so text never reads backwards)
function twoSidedBoard(w, h, tex, nightMats) {
  const g = new THREE.Group(); const mat = new THREE.MeshBasicMaterial({ map: tex });
  const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, h + 0.2, 0.12), new THREE.MeshLambertMaterial({ color: '#2b2f36' })); g.add(back);
  for (const k of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.z = k * 0.07; if (k < 0) m.rotation.y = Math.PI; g.add(m); }
  nightMats.push([mat, null, null, true]); return g;
}

export async function buildWorld(scene, town, quality) {
  const S = town.scale; const R = rng(1234);
  const W = { shops: [], colliders: [], grid: new Map(), roads: [], rivers: [], places: [], boards: [], lights: [], nightMats: [], uNight: { value: 0 }, uWet: { value: 0 }, bounds: null, labels: [] };
  const sc = p => [p[0] * S, p[1] * S];
  const CELL = 24;
  function addCollider(x, z, hw, hd, rot, h = 6) {
    const c = { x, z, hw, hd, cos: Math.cos(rot), sin: Math.sin(rot), r: Math.hypot(hw, hd), h };
    W.colliders.push(c);
    const x0 = Math.floor((x - c.r) / CELL), x1 = Math.floor((x + c.r) / CELL), z0 = Math.floor((z - c.r) / CELL), z1 = Math.floor((z + c.r) / CELL);
    for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) { const k = i + ',' + j; if (!W.grid.has(k)) W.grid.set(k, []); W.grid.get(k).push(c); }
    return c;
  }
  W.nearColliders = (x, z) => W.grid.get(Math.floor(x / CELL) + ',' + Math.floor(z / CELL)) || [];
  W.addCollider = addCollider;
  W.removeColliders = list => { const set = new Set(list); W.colliders = W.colliders.filter(c => !set.has(c)); for (const [k, a] of W.grid) { const b = a.filter(c => !set.has(c)); if (b.length) W.grid.set(k, b); else W.grid.delete(k); } };

  // ---- roads ----
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  for (const r of town.roads) {
    const pts = r.pts.map(sc); const w = r.w * 0.8;
    pts.forEach(([x, z]) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); });
    W.roads.push({ ...r, gpts: pts, hw: w / 2, segs: segInfo(pts) });
  }
  W.bounds = { minX: minX - 60, maxX: maxX + 60, minZ: minZ - 60, maxZ: maxZ + 60 };
  W.roadDist = (x, z, skip) => {
    let best = { d: 1e9 };
    for (const r of W.roads) { if (r === skip) continue; for (const s of r.segs) { const q = distSeg(x, z, s); const d = q.d - r.hw; if (d < best.d) best = { d, road: r, seg: s, cx: q.cx, cz: q.cz }; } }
    return best;
  };
  // junctions: where one road meets another. The corner between them is drivable too, so turning in
  // doesn't scrape an invisible edge (real junctions have rounded, wider corners)
  W.junctions = [];
  for (const r of W.roads) for (const [x, z] of r.gpts) {
    const o = W.roadDist(x, z, r); if (!o.road || o.d > 1.5) continue;
    if (W.junctions.some(j => Math.hypot(j.x - x, j.z - z) < 4)) continue;
    W.junctions.push({ x, z, r: Math.max(r.hw, o.road.hw) + (r.lane || o.road.lane ? 2.5 : 4.5) });
  }
  W.junctionFill = (x, z) => { let f = 0; for (const j of W.junctions) { const d = Math.hypot(j.x - x, j.z - z); if (d < j.r) f = Math.max(f, Math.min(2, (j.r - d) * 0.45)); } return f; };
  for (const r of town.rivers) { const pts = r.pts.map(sc); W.rivers.push({ ...r, gpts: pts, hw: r.w * S / 2, segs: segInfo(pts) }); }
  W.riverDist = (x, z) => { let b = 1e9; for (const r of W.rivers) for (const sg of r.segs) b = Math.min(b, distSeg(x, z, sg).d - r.hw); return b; };
  W.inRiver = (x, z, m = 0) => { for (const r of W.rivers) for (const s of r.segs) if (distSeg(x, z, s).d < r.hw + m) return true; return false; };

  // ground
  const gw = maxX - minX + 1400, gd = maxZ - minZ + 1400; const gg = new THREE.PlaneGeometry(gw, gd, Math.ceil(gw / 30), Math.ceil(gd / 30)); gg.rotateX(-Math.PI / 2);
  const gc = []; const pa = gg.attributes.position; const c1 = col(town.palette.grass), c2 = col(town.palette.grass2), c3 = col('#8a7a3a');
  for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i); const n = (Math.sin(x * 0.03) + Math.sin(z * 0.025 + 1.3) + Math.sin((x + z) * 0.011)) / 3; const c = c1.clone().lerp(c2, 0.5 + n * 0.5); if (Math.abs(n) > 0.8) c.lerp(c3, 0.3); gc.push(c.r, c.g, c.b); }
  gg.setAttribute('color', new THREE.Float32BufferAttribute(gc, 3));
  const ground = new THREE.Mesh(gg, new THREE.MeshLambertMaterial({ vertexColors: true, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc })); ground.receiveShadow = true; ground.position.set((minX + maxX) / 2, 0, (minZ + maxZ) / 2); scene.add(ground);

  // rivers: banks + water
  const waterMat = new THREE.MeshPhongMaterial({ color: town.palette.water, shininess: 90, specular: 0x88bbdd, transparent: true, opacity: 0.92 });
  W.waterMat = waterMat;
  for (const r of W.rivers) {
    if (r.sea) { scene.add(ribbon(r.gpts, r.hw * 2 + 120, 0.015, '#e2cf9e')); scene.add(ribbon(r.gpts, r.hw * 2 + 30, 0.025, '#cdb98a')); }
    else scene.add(ribbon(r.gpts, r.hw * 2 + (r.lake ? 14 : 8), 0.02, r.lake ? '#7a6a44' : '#8a6a3f'));
    const wm = ribbon(r.gpts, r.hw * 2, 0.04, null, { material: waterMat }); scene.add(wm);
  }

  // road surfaces
  const mainTex = roadTexture(true), sideTex = roadTexture(false);
  const roadMatMain = new THREE.MeshStandardMaterial({ map: mainTex, roughness: 0.9, metalness: 0 });
  const roadMatSide = new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.92, metalness: 0 });
  W.roadMats = [roadMatMain, roadMatSide];
  const laneMat = new THREE.MeshStandardMaterial({ color: '#8f8a80', roughness: 0.95, metalness: 0 }); W.roadMats.push(laneMat);
  for (const r of W.roads) {
    if (r.lane) { // a narrow concrete lane with red laterite earth on both sides
      scene.add(ribbon(r.gpts, r.hw * 2 + 2.4, 0.045, '#a95b3b'));
      scene.add(ribbon(r.gpts, r.hw * 2, 0.07, null, { material: laneMat })); continue;
    }
    scene.add(ribbon(r.gpts, r.hw * 2 + 5, 0.05, '#b9b2a3')); // footpath / shoulder
    const m = ribbon(r.gpts, r.hw * 2, r.main ? 0.09 : 0.08, null, { material: r.main ? roadMatMain : roadMatSide, uvLen: r.hw * 4 });
    scene.add(m);
  }
  // bridges where roads cross rivers
  const railMat = new THREE.MeshLambertMaterial({ color: '#d9d4c7' });
  for (const r of W.roads) for (const s of r.segs) for (const rv of W.rivers) {
    for (let t = 0; t < s.L; t += 1.5) {
      const x = s.ax + s.dx * t, z = s.az + s.dz * t;
      let inR = false; for (const q of rv.segs) if (distSeg(x, z, q).d < rv.hw + 2) inR = true;
      if (inR) for (const side of [-1, 1]) {
        const nx = -s.dz * side * (r.hw + 0.6), nz = s.dx * side * (r.hw + 0.6);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.1, 1.6), railMat); post.position.set(x + nx, 0.6, z + nz); post.rotation.y = Math.atan2(s.dx, s.dz); scene.add(post);
        addCollider(x + nx, z + nz, 0.25, 0.9, -Math.atan2(s.dx, s.dz), 1);
      }
    }
  }

  // ---- materials for buildings ----
  const bodyMat = new THREE.MeshLambertMaterial({ vertexColors: false });
  bodyMat.onBeforeCompile = sh => {
    sh.uniforms.uNight = W.uNight;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace('#include <project_vertex>', '#include <project_vertex>\n#ifdef USE_INSTANCING\n vWP = (modelMatrix * instanceMatrix * vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);\n#else\n vWP = (modelMatrix * vec4(transformed,1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);\n#endif');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN; uniform float uNight;\nfloat h21(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float vert = 1.0 - step(0.5, abs(vWN.y));
        float fl = floor(vWP.y / 3.4); float fy = fract(vWP.y / 3.4);
        float along = abs(vWN.x) > 0.5 ? vWP.z : vWP.x;
        float fx = fract(along / 2.8);
        float win = vert * step(0.5, fl) * step(0.32, fy) * step(fy, 0.74) * step(0.22, fx) * step(fx, 0.78);
        float hh = h21(vec2(floor(along / 2.8), fl) + floor(vWP.xz*0.02));
        float lit = uNight * step(0.5, hh);
        vec3 wc = mix(vec3(0.16,0.2,0.24), vec3(1.0,0.8,0.45), lit);
        diffuseColor.rgb = mix(diffuseColor.rgb, wc, win * 0.92);
        // weathering near the ground, like monsoon stains
        diffuseColor.rgb *= mix(0.82, 1.0, smoothstep(0.0, 1.6, vWP.y));`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += wc * win * lit * 0.9;');
  };
  W.bodyMat = bodyMat;
  const plainMat = new THREE.MeshLambertMaterial();
  const unit = new THREE.BoxGeometry(1, 1, 1); unit.translate(0, 0.5, 0);
  const bodies = [], slabs = [], shutters = [], fronts = [], roofs = [];
  const SHOP_COLORS = ['#f2e8cf', '#ffd6a5', '#caffbf', '#9bf6ff', '#a0c4ff', '#fdffb6', '#ffc6ff', '#e9edc9', '#ffffff', '#f6bd60', '#84a59d', '#f28482', '#cdb4db', '#bde0fe', '#e5e5e5'];
  const HOUSE_COLORS = ['#fefae0', '#e9edc9', '#f1faee', '#ffe5b4', '#d8f3dc', '#fde2e4', '#e2ece9', '#fff1e6', '#dfe7fd'];

  // occupancy so buildings don't overlap
  const occ = [];
  const overlaps = (x, z, r) => { for (const o of occ) if (Math.hypot(o[0] - x, o[1] - z) < o[2] + r) return true; return false; };

  const boardGroups = new Map(); // texture key -> {tex, list:[matrix]}
  function addBoard(key, texFn, x, y, z, rot, w, h) {
    if (!boardGroups.has(key)) boardGroups.set(key, { tex: texFn(), list: [] });
    const m = M4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rot, 0)), new THREE.Vector3(w, h, 1));
    boardGroups.get(key).list.push(m);
  }

  // A shop / building facing the road. (x,z) centre, rot = facing angle (front faces +z local rotated)
  function building(x, z, w, d, floors, rot, color, kind, board) {
    const H = floors * 3.4 + 0.4;
    bodies.push([x, z, w, d, H, rot, color]);
    const fwd = [Math.sin(rot), Math.cos(rot)];
    // roof parapet slab / sunshades
    slabs.push([x, z, w + 0.3, d + 0.3, 0.45, rot, H]);
    for (let f = 1; f < floors; f++) slabs.push([x + fwd[0] * (d / 2 + 0.35), z + fwd[1] * (d / 2 + 0.35), w, 0.8, 0.14, rot, f * 3.4 + 2.5]);
    // ground floor: open shop or shutter
    const fx = x + fwd[0] * (d / 2 + 0.02), fz = z + fwd[1] * (d / 2 + 0.02);
    if (kind === 'shop') {
      if (R() < 0.75) fronts.push([fx, fz, w * 0.86, 2.6, rot]); else shutters.push([fx, fz, w * 0.86, 2.6, rot]);
      slabs.push([x + fwd[0] * (d / 2 + 0.7), z + fwd[1] * (d / 2 + 0.7), w, 1.4, 0.12, rot, 2.9]);
    }
    if (kind === 'house') {
      roofs.push([x, z, w * 1.25, d * 1.25, Math.min(w, d) * 0.42, rot, H - 0.4]);
      shutters.push([fx, fz, 1.2, 2.2, rot]);
    }
    if (board) {
      const bw = Math.min(w * 0.95, board.w || w * 0.95), bh = board.h || Math.max(1.1, bw * 0.25);
      addBoard(board.key, board.tex, x + fwd[0] * (d / 2 + 0.75), board.y || 3.55 + bh / 2, z + fwd[1] * (d / 2 + 0.75), rot, bw, bh);
    }
    addCollider(x, z, w / 2, d / 2, -rot, H);
    occ.push([x, z, Math.max(w, d) / 2 + 0.5]);
    return H;
  }

  // ---- real places ----
  const facing = (x, z) => { const q = W.roadDist(x, z); const ang = Math.atan2(q.cx - x, q.cz - z); return { q, ang }; };
  const bigPlots = [];
  for (const p of town.places) {
    let [x, z] = sc(p.at); const [w, d] = p.size.map(v => v * (p.kind === 'bus' || p.kind === 'depot' ? S : 1));
    let { q, ang } = facing(x, z);
    // move so the front sits just off the road edge
    const want = d / 2 + 3.2;
    if (q.d < want || (q.d < 40 && p.kind !== 'bus' && p.kind !== 'depot')) { const nx = (x - q.cx), nz = (z - q.cz); const L = Math.hypot(nx, nz) || 1; const base = q.road.hw; x = q.cx + nx / L * (base + want); z = q.cz + nz / L * (base + want); ({ q, ang } = facing(x, z)); }
    const rot = ang; const texKey = 'place:' + p.id;
    const texFn = () => boardTexture(p.en, p.ml, p.bg, p.fg, { wordmark: p.kind === 'media' });
    W.places.push({ id: p.id, x, z, en: p.en, ml: p.ml, kind: p.kind });
    if (p.kind === 'bus' || p.kind === 'depot') {
      bigPlots.push({ p, x, z, w, d, rot, texKey, texFn });
      occ.push([x, z, Math.max(w, d) / 2]);
      continue;
    }
    if (p.kind === 'view') {
      addBoard(texKey, texFn, x, 2.6, z, rot, 5, 1.3);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2), plainMat); post.position.set(x, 1.1, z); scene.add(post);
      continue;
    }
    W.shops.push({ id: p.id, real: true, x: x + Math.sin(rot) * (d / 2 + 2), z: z + Math.cos(rot) * (d / 2 + 2), rot, ml: p.ml, en: p.en, kind: p.kind, bg: p.bg, fg: p.fg, door: [x + Math.sin(rot) * (d / 2), z + Math.cos(rot) * (d / 2)], w });
    const floors = Math.max(1, Math.round((p.h || 8) / 3.4));
    const color = p.kind === 'big' ? '#eef3f7' : p.kind === 'cinema' ? '#d9c7a3' : p.kind === 'school' ? '#f4e3b2' : p.kind === 'hotel' ? '#f1ece4' : p.kind === 'media' ? '#1d2a4d' : SHOP_COLORS[Math.floor(R() * SHOP_COLORS.length)];
    const H = building(x, z, w, d, floors, rot, color, p.kind === 'shop' || p.kind === 'media' ? 'shop' : 'civic', null);
    // the place's own board: big ones on the facade top, shops at first floor
    const fwd = [Math.sin(rot), Math.cos(rot)];
    const bw = Math.min(w * 0.92, 18), bh = bw * 0.25;
    const by = p.kind === 'shop' ? 3.6 + bh / 2 : Math.max(3.6 + bh / 2, H - bh / 2 - 0.4);
    addBoard(texKey, texFn, x + fwd[0] * (d / 2 + 0.3), by, z + fwd[1] * (d / 2 + 0.3), rot, bw, bh);
    if (p.kind === 'big' || p.kind === 'cinema') { // glass showroom front / poster panels
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, 3), new THREE.MeshPhongMaterial({ color: '#7fb3d5', emissive: '#1d3d5a', shininess: 120, transparent: true, opacity: .85 }));
      glass.position.set(x + fwd[0] * (d / 2 + 0.03), 1.6, z + fwd[1] * (d / 2 + 0.03)); glass.rotation.y = rot; scene.add(glass); W.nightMats.push([glass.material, '#1d3d5a', '#ffe8b0']);
    }
    if (p.kind === 'cinema') {
      for (let i = 0; i < 3; i++) {
        const pc = document.createElement('canvas'); pc.width = 128; pc.height = 192; const g = pc.getContext('2d');
        const hue = [12, 200, 280][i]; const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, `hsl(${hue},80%,45%)`); gr.addColorStop(1, `hsl(${hue + 40},70%,15%)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 192);
        g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(64, 80, 30, 0, 7); g.fill(); g.font = `700 22px ${FONT}`; g.textAlign = 'center'; g.fillText(['ഉടൻ', 'ഇന്ന്', 'ഹൗസ്ഫുൾ'][i], 64, 160);
        const t = new THREE.CanvasTexture(pc); t.colorSpace = THREE.SRGBColorSpace;
        const pm = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.6), new THREE.MeshBasicMaterial({ map: t }));
        const side = (i - 1) * 3.2; pm.position.set(x + fwd[0] * (d / 2 + 0.05) + Math.cos(rot) * side, 6.2, z + fwd[1] * (d / 2 + 0.05) - Math.sin(rot) * side); pm.rotation.y = rot; scene.add(pm);
      }
    }
    if (p.kind === 'school') { // compound ground in front
      const yard = new THREE.Mesh(new THREE.PlaneGeometry(w, 14), new THREE.MeshLambertMaterial({ color: '#c49a6c' })); yard.rotation.x = -Math.PI / 2; yard.rotation.z = rot; yard.position.set(x - fwd[0] * (d / 2 + 8), 0.03, z - fwd[1] * (d / 2 + 8)); scene.add(yard);
    }
    if (p.id === 'align') { // a big roadside hoarding near the bus stand too
      W.alignAt = [x, z, rot];
    }
  }

  // ---- bus stand / depot plots ----
  const busTex = (route, livery) => boardTexture(route, '', livery[0], livery[1], { w: 512, h: 96 });
  W.busMeshes = [];
  for (const b of bigPlots) {
    const { p, x, z, w, d, rot } = b; const fwd = [Math.sin(rot), Math.cos(rot)], right = [Math.cos(rot), -Math.sin(rot)];
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color: p.kind === 'bus' ? '#8d8a83' : '#7f7b74' }));
    pad.rotation.x = -Math.PI / 2; pad.rotation.z = rot; pad.position.set(x, 0.07, z); pad.receiveShadow = true; scene.add(pad);
    // back building (shopping complex / office) with the main board
    const bx = x - fwd[0] * (d / 2 - 6), bz = z - fwd[1] * (d / 2 - 6);
    const H = building(bx, bz, w * 0.9, 10, p.kind === 'bus' ? 3 : 2, rot, p.kind === 'bus' ? '#e8e2d0' : '#f3e1b9', 'shop', null);
    addBoard(b.texKey, b.texFn, bx + fwd[0] * 5.3, H - 1.6, bz + fwd[1] * 5.3, rot, Math.min(w * 0.6, 26), Math.min(w * 0.6, 26) * 0.25);
    // a long shelter on pillars
    const sh = new THREE.Group();
    const roofM = new THREE.MeshLambertMaterial({ color: p.kind === 'bus' ? '#2a6f97' : '#b3001b' });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w * 0.8, 0.3, 6), roofM); roof.position.y = 4.4; sh.add(roof);
    for (let i = -3; i <= 3; i++) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 4.4), plainMat); pl.position.set(i * w * 0.8 / 6.5, 2.2, 0); sh.add(pl); }
    const bench = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, 0.5, 0.8), new THREE.MeshLambertMaterial({ color: '#555' })); bench.position.y = 0.25; bench.position.z = -1.8; sh.add(bench);
    sh.rotation.y = rot; sh.position.set(x - fwd[0] * (d / 2 - 17), 0, z - fwd[1] * (d / 2 - 17)); scene.add(sh);
    addCollider(sh.position.x, sh.position.z, w * 0.4, 0.4, -rot, 1);
    // parked buses
    const n = p.kind === 'bus' ? 4 : 5;
    for (let i = 0; i < n; i++) {
      const livery = p.kind === 'depot' ? ['#b3001b', '#ffe27a'] : [['#0077b6', '#ffffff'], ['#f72585', '#ffffff'], ['#2a9d8f', '#ffffff'], ['#ff8800', '#ffffff']][i % 4];
      const route = p.kind === 'depot' ? 'KSRTC' : (town.busRoutes || ['പാലക്കാട്', 'പെരിന്തൽമണ്ണ', 'അട്ടപ്പാടി', 'കോഴിക്കോട്'])[i % (town.busRoutes || [0,0,0,0]).length];
      const bus = makeBus(livery, route);
      const off = (i - (n - 1) / 2) * 7;
      bus.position.set(x + right[0] * off + fwd[0] * 2, 0, z + right[1] * off + fwd[1] * 2); bus.rotation.y = rot + Math.PI / 2 + Math.PI / 2; scene.add(bus);
      addCollider(bus.position.x, bus.position.z, 1.3, 5.6, -(bus.rotation.y), 3.4);
    }
  }

  // ---- the town's playground, the club with its carrom board and the ATM beside the bank ----
  // (game-own names; the football ground and the club open lobbies for matches)
  const inPaddy = (x, z, m = 0) => (W.paddy || []).some(([px, pz, pw, pd]) => Math.abs(x - px) < pw / 2 + m && Math.abs(z - pz) < pd / 2 + m);
  const rectFree = (x, z, w, d, rot, clear) => {
    const fw = [Math.sin(rot), Math.cos(rot)], rt = [Math.cos(rot), -Math.sin(rot)];
    for (let a = -0.5; a <= 0.5001; a += 0.125) for (let b = -0.5; b <= 0.5001; b += 0.125) {
      const px = x + rt[0] * a * w + fw[0] * b * d, pz = z + rt[1] * a * w + fw[1] * b * d;
      if (W.roadDist(px, pz).d < clear || W.inRiver(px, pz, 4) || inPaddy(px, pz, 2) || overlaps(px, pz, 0.6)) return false;
      for (const bp of bigPlots) if (Math.abs(px - bp.x) < bp.w / 2 + 3 && Math.abs(pz - bp.z) < bp.d / 2 + 3) return false;
    }
    return true;
  };
  // find a free plot facing a road, starting near (x0,z0) and spiralling out
  const findPlot = (x0, z0, w, d, gap) => {
    for (let r = 0; r < 420; r += 8) for (let k = 0; k < Math.max(1, Math.round(r / 6)); k++) {
      const a = k / Math.max(1, Math.round(r / 6)) * Math.PI * 2 + r * 0.37; let x = x0 + Math.cos(a) * r, z = z0 + Math.sin(a) * r;
      let { q, ang } = facing(x, z); const want = d / 2 + gap + q.road.hw;
      const nx = x - q.cx, nz = z - q.cz, L = Math.hypot(nx, nz) || 1; x = q.cx + nx / L * want; z = q.cz + nz / L * want; ({ q, ang } = facing(x, z));
      if (rectFree(x, z, w, d, ang, gap * 0.6)) return { x, z, rot: ang };
    }
    return null;
  };
  const reserve = (x, z, w, d, rot) => { const rt = [Math.cos(rot), -Math.sin(rot)], fw = [Math.sin(rot), Math.cos(rot)]; const r = Math.min(w, d) / 2 + 1; const n = Math.ceil(Math.max(w, d) / Math.min(w, d)); for (let i = 0; i < n; i++) { const t = n === 1 ? 0 : (i / (n - 1) - 0.5) * (Math.max(w, d) - Math.min(w, d)); occ.push(w >= d ? [x + rt[0] * t, z + rt[1] * t, r] : [x + fw[0] * t, z + fw[1] * t, r]); } };
  const near = id => W.places.find(p => p.id === id);
  W.sport = {};
  if (!town.spot) { // football ground (sevens size, 62 × 40 m) near the high school
    const sch = near('ktm') || near('busstand') || { x: 0, z: 0 };
    const gw = 62, gd = 40; const spot = findPlot(sch.x, sch.z, gw, gd + 8, 5);
    if (spot) {
      const { x, z, rot } = spot; reserve(x, z, gw + 4, gd + 10, rot);
      const fw = [Math.sin(rot), Math.cos(rot)], rt = [Math.cos(rot), -Math.sin(rot)];
      const pc = document.createElement('canvas'); pc.width = 620; pc.height = 400; const g = pc.getContext('2d');
      for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#4f9a3c' : '#58a544'; g.fillRect(i * 62, 0, 62, 400); }
      for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${120 + Math.random() * 60},${100 + Math.random() * 40},60,${0.15 + Math.random() * 0.25})`; const ex = Math.random() < 0.5 ? 40 + Math.random() * 60 : 520 + Math.random() * 60; g.beginPath(); g.ellipse(ex, 150 + Math.random() * 100, 4 + Math.random() * 10, 3 + Math.random() * 6, 0, 0, 7); g.fill(); } // worn goal mouths
      g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 4; g.strokeRect(20, 20, 580, 360); g.beginPath(); g.moveTo(310, 20); g.lineTo(310, 380); g.stroke();
      g.beginPath(); g.arc(310, 200, 55, 0, 7); g.stroke(); g.strokeRect(20, 110, 80, 180); g.strokeRect(520, 110, 80, 180); g.strokeRect(20, 160, 30, 80); g.strokeRect(570, 160, 30, 80);
      g.fillStyle = '#fff'; for (const [cx, cy] of [[310, 200], [80, 200], [540, 200]]) { g.beginPath(); g.arc(cx, cy, 3.5, 0, 7); g.fill(); }
      const tex = new THREE.CanvasTexture(pc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const pitch = new THREE.Mesh(new THREE.PlaneGeometry(gw, gd), new THREE.MeshLambertMaterial({ map: tex })); pitch.rotation.x = -Math.PI / 2; pitch.rotation.z = rot; pitch.position.set(x, 0.05, z); pitch.receiveShadow = true; scene.add(pitch);
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(gw + 4, gd + 8), new THREE.MeshLambertMaterial({ color: '#b98a5a' })); edge.rotation.x = -Math.PI / 2; edge.rotation.z = rot; edge.position.set(x, 0.035, z); scene.add(edge);
      const postM = new THREE.MeshLambertMaterial({ color: '#f4f4f4' }); const netM = new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: 0.35 });
      for (const sd of [-1, 1]) { // goals at both ends
        const gx = x + rt[0] * sd * (gw / 2 - 2), gz = z + rt[1] * sd * (gw / 2 - 2); const goal = new THREE.Group();
        for (const k of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 8), postM); p.position.set(0, 1.1, k * 2.5); goal.add(p); }
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.1, 8).rotateX(Math.PI / 2), postM); bar.position.y = 2.2; goal.add(bar);
        const net = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 5, 4, 6, 12), netM); net.position.set(sd * 0.7, 1.1, 0); goal.add(net);
        goal.position.set(gx, 0, gz); goal.rotation.y = rot; scene.add(goal);
        for (const k of [-1, 1]) addCollider(gx + fw[0] * k * 2.5, gz + fw[1] * k * 2.5, 0.15, 0.15, 0, 2.2);
      }
      const benchM = new THREE.MeshLambertMaterial({ color: '#1f6f8b' });
      for (const k of [-1, 1]) { const bx = x - fw[0] * (gd / 2 + 2.6) + rt[0] * k * 9, bz = z - fw[1] * (gd / 2 + 2.6) + rt[1] * k * 9; const bn = new THREE.Mesh(new THREE.BoxGeometry(7, 0.45, 0.7), benchM); bn.position.set(bx, 0.45, bz); bn.rotation.y = rot; scene.add(bn); addCollider(bx, bz, 3.5, 0.35, -rot, 0.6); }
      // flag poles at the corners and the ground's own board facing the road
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const fx = x + rt[0] * a * gw / 2 + fw[0] * b * gd / 2, fz = z + rt[1] * a * gw / 2 + fw[1] * b * gd / 2; const fp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5), postM); fp.position.set(fx, 0.75, fz); scene.add(fp); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.3), new THREE.MeshBasicMaterial({ color: '#ff3b30', side: THREE.DoubleSide })); fl.position.set(fx + 0.22, 1.35, fz); scene.add(fl); }
      const bx = x + fw[0] * (gd / 2 + 3.5), bz = z + fw[1] * (gd / 2 + 3.5);
      const bt = boardTexture('FOOTBALL GROUND ⚽', 'ഫുട്ബോൾ ഗ്രൗണ്ട് • കളിക്കാൻ ടാപ്പ് ചെയ്യൂ', '#0a5c2e', '#ffffff');
      const bb = twoSidedBoard(9, 2.2, bt, W.nightMats); bb.position.set(bx, 3.6, bz); bb.rotation.y = rot; scene.add(bb);
      for (const k of [-3.8, 3.8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.6), new THREE.MeshLambertMaterial({ color: '#666' })); p.position.set(bx + rt[0] * k, 1.8, bz + rt[1] * k); scene.add(p); }
      addCollider(bx, bz, 4.2, 0.3, -rot, 3);
      W.places.push({ id: 'ground', x, z, en: 'FOOTBALL GROUND', ml: 'ഫുട്ബോൾ ഗ്രൗണ്ട്', kind: 'ground', rot, w: gw, d: gd });
      W.sport.ground = { x, z, rot, w: gw, d: gd };
    }
  }
  if (!town.spot) { // arts & sports club near the bus stand: an open-front shed with a carrom board and a club flag
    const bs = near('busstand') || { x: 0, z: 0 };
    const cw = 9, cd = 7; const spot = findPlot(bs.x + 40, bs.z + 60, cw, cd, 3.4);
    if (spot) {
      const { x, z, rot } = spot; reserve(x, z, cw + 2, cd + 2, rot);
      const fw = [Math.sin(rot), Math.cos(rot)], rt = [Math.cos(rot), -Math.sin(rot)];
      const shed = new THREE.Group(); const wallM = new THREE.MeshLambertMaterial({ color: '#e9c46a' });
      const back = new THREE.Mesh(new THREE.BoxGeometry(cw, 3.2, 0.25), wallM); back.position.set(0, 1.6, -cd / 2); shed.add(back);
      for (const k of [-1, 1]) { const sw = new THREE.Mesh(new THREE.BoxGeometry(0.25, 3.2, cd), wallM); sw.position.set(k * cw / 2, 1.6, 0); shed.add(sw); }
      const half = new THREE.Mesh(new THREE.BoxGeometry(cw, 1, 0.25), wallM); half.position.set(-cw / 4 - 0.8, 0.5, cd / 2); half.scale.x = 0.4; shed.add(half);
      const roofG = new THREE.ConeGeometry(0.7072, 1, 4, 1); roofG.rotateY(Math.PI / 4); roofG.translate(0, 0.5, 0); const rf = new THREE.Mesh(roofG, new THREE.MeshLambertMaterial({ color: '#a4452c', flatShading: true })); rf.scale.set(cw + 1.6, 2, cd + 1.6); rf.position.y = 3.2; shed.add(rf);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(cw, cd), new THREE.MeshLambertMaterial({ color: '#c9c1b2' })); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.06; shed.add(floor);
      // the carrom board on its stand: wooden frame, ply top, four pockets
      const cb = new THREE.Group(); const wood = new THREE.MeshLambertMaterial({ color: '#5a3a1c' });
      const ct = document.createElement('canvas'); ct.width = ct.height = 128; const cg = ct.getContext('2d'); cg.fillStyle = '#e8cf9a'; cg.fillRect(0, 0, 128, 128); cg.strokeStyle = '#7a1f1f'; cg.lineWidth = 2; cg.strokeRect(18, 18, 92, 92); cg.beginPath(); cg.arc(64, 64, 16, 0, 7); cg.stroke(); cg.fillStyle = '#111'; for (const [px, py] of [[6, 6], [122, 6], [6, 122], [122, 122]]) { cg.beginPath(); cg.arc(px, py, 6, 0, 7); cg.fill(); } cg.fillStyle = '#c1121f'; cg.beginPath(); cg.arc(64, 64, 3, 0, 7); cg.fill(); for (let i = 0; i < 12; i++) { cg.fillStyle = i % 2 ? '#222' : '#f5f0e6'; const a = i / 12 * 6.28; cg.beginPath(); cg.arc(64 + Math.cos(a) * 9, 64 + Math.sin(a) * 9, 2.6, 0, 7); cg.fill(); }
      const ctx2 = new THREE.CanvasTexture(ct); ctx2.colorSpace = THREE.SRGBColorSpace;
      const top = new THREE.Mesh(new THREE.BoxGeometry(1, 0.04, 1), [wood, wood, new THREE.MeshLambertMaterial({ map: ctx2 }), wood, wood, wood]); top.position.y = 0.78; cb.add(top);
      for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const fr = new THREE.Mesh(new THREE.BoxGeometry(a ? 0.07 : 1.1, 0.07, a ? 1.1 : 0.07), wood); fr.position.set(a * 0.535, 0.81, b * 0.535); cb.add(fr); }
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.18, 0.76, 8), wood); leg.position.y = 0.38; cb.add(leg);
      cb.position.set(0, 0, -0.4); shed.add(cb);
      for (const [px, pz] of [[-1, -0.4], [1, -0.4], [0, -1.4], [0, 0.6]]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.45, 10), new THREE.MeshLambertMaterial({ color: '#3a86ff' })); st.position.set(px, 0.22, pz); shed.add(st); }
      shed.position.set(x, 0, z); shed.rotation.y = rot; scene.add(shed);
      addCollider(x - fw[0] * cd / 2, z - fw[1] * cd / 2, cw / 2, 0.2, -rot, 3); for (const k of [-1, 1]) addCollider(x + rt[0] * k * cw / 2, z + rt[1] * k * cw / 2, 0.2, cd / 2, -rot, 3);
      const bt = boardTexture('NAATTUVAZHI ARTS & SPORTS CLUB', 'നാട്ടുവഴി ആർട്സ് & സ്പോർട്സ് ക്ലബ്', '#7a1f1f', '#ffd60a');
      addBoard('place:club', () => bt, x + fw[0] * (cd / 2 + 0.35), 3.0, z + fw[1] * (cd / 2 + 0.35), rot, 7.6, 1.5);
      const fx = x + rt[0] * (cw / 2 + 1.5) + fw[0] * (cd / 2), fz = z + rt[1] * (cw / 2 + 1.5) + fw[1] * (cd / 2);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 6), new THREE.MeshLambertMaterial({ color: '#ddd' })); pole.position.set(fx, 3, fz); scene.add(pole);
      const fc = document.createElement('canvas'); fc.width = 96; fc.height = 64; const fg = fc.getContext('2d'); fg.fillStyle = '#7a1f1f'; fg.fillRect(0, 0, 96, 32); fg.fillStyle = '#ffd60a'; fg.fillRect(0, 32, 96, 32); fg.fillStyle = '#fff'; fg.beginPath(); fg.arc(48, 32, 11, 0, 7); fg.fill();
      const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace; const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.85, 6, 1), new THREE.MeshBasicMaterial({ map: ft, side: THREE.DoubleSide })); flag.position.set(fx + 0.66, 5.5, fz); scene.add(flag); W.clubFlag = flag;
      W.places.push({ id: 'club', x: x + fw[0] * 1.5, z: z + fw[1] * 1.5, en: 'ARTS & SPORTS CLUB', ml: 'ആർട്സ് & സ്പോർട്സ് ക്ലബ്', kind: 'club', rot });
      W.sport.club = { x, z, rot };
    }
  }
  // ATM kiosks: one beside the bank, one by the bus stand where everyone passes
  W.sport.atms = [];
  const atmKiosk = (x, z, rot, ml) => {
    occ.push([x, z, 2.4]); const fw = [Math.sin(rot), Math.cos(rot)];
    const k = new THREE.Group(); const glassM = new THREE.MeshPhongMaterial({ color: '#9cc9e8', transparent: true, opacity: 0.45, shininess: 120 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 3), new THREE.MeshLambertMaterial({ color: '#f3f5f8' })); body.position.y = 1.5; k.add(body);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.4), glassM); door.position.set(-0.4, 1.22, 1.51); k.add(door);
    const machine = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.7, 0.5), new THREE.MeshLambertMaterial({ color: '#2b2f36' })); machine.position.set(0.9, 0.85, 1.75); k.add(machine);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.38), new THREE.MeshBasicMaterial({ color: '#4cc9f0' })); scr.position.set(0.9, 1.35, 2.01); k.add(scr);
    const awn = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.15, 1.2), new THREE.MeshLambertMaterial({ color: '#1a4fa0' })); awn.position.set(0, 3.05, 1.9); k.add(awn);
    k.position.set(x, 0, z); k.rotation.y = rot; scene.add(k); addCollider(x, z, 1.5, 1.5, -rot, 3);
    addBoard('place:atm', () => boardTexture('ATM', 'എ ടി എം • 24 മണിക്കൂർ', '#1a4fa0', '#ffffff'), x + fw[0] * 1.56, 2.6, z + fw[1] * 1.56, rot, 2.8, 0.8);
    const at = { x: x + fw[0] * 2.6, z: z + fw[1] * 2.6 };
    W.places.push({ id: 'atm' + W.sport.atms.length, x: at.x, z: at.z, en: 'ATM', ml, kind: 'atm', rot }); W.sport.atms.push(at);
  };
  { const bank = near('sbi'), sb = town.places.find(p => p.id === 'sbi');
    if (bank && sb) { const rot = facing(bank.x, bank.z).ang, fw = [Math.sin(rot), Math.cos(rot)], rt = [Math.cos(rot), -Math.sin(rot)];
      for (const sd of [1, -1]) { const x = bank.x + rt[0] * sd * (sb.size[0] / 2 + 2.6) + fw[0] * (sb.size[1] / 2 - 1.8), z = bank.z + rt[1] * sd * (sb.size[0] / 2 + 2.6) + fw[1] * (sb.size[1] / 2 - 1.8);
        if (W.roadDist(x, z).d > 3 && !overlaps(x, z, 1.6)) { atmKiosk(x, z, rot, 'എ ടി എം (ബാങ്കിന് അടുത്ത്)'); break; } } } }
  { const b = bigPlots.find(q => q.p.kind === 'bus'); // front corner of the bus stand yard, facing the road
    if (b) { const fw = [Math.sin(b.rot), Math.cos(b.rot)], rt = [Math.cos(b.rot), -Math.sin(b.rot)]; const x = b.x + rt[0] * (b.w / 2 - 5) + fw[0] * (b.d / 2 - 4), z = b.z + rt[1] * (b.w / 2 - 5) + fw[1] * (b.d / 2 - 4); atmKiosk(x, z, b.rot, 'എ ടി എം (ബസ് സ്റ്റാൻഡ്)'); } }

  // ---- frontage: rows of shops and houses along the roads ----
  // each kind of shop comes in a few board designs, so two neighbouring hotels never look the same
  const ALT = [['#1d3557', '#f1faee'], ['#264653', '#e9c46a'], ['#7f0000', '#ffe8a3'], ['#ffb703', '#023047'], ['#2b9348', '#ffffff'], ['#6a040f', '#ffffff'], ['#3a0ca3', '#ffd60a'], ['#003049', '#fcbf49'], ['#ffffff', '#c1121f'], ['#fefae0', '#283618']];
  const fillerKeys = town.fillers.map((f, i) => {
    const alt = ALT[(i * 3 + 1) % ALT.length], alt2 = ALT[(i * 7 + 4) % ALT.length];
    const pal = [[f[2], f[3], 'plain', f[3]], ['#fffdf5', f[2], 'band', f[2]], [alt[0], alt[1], 'frame', alt[1]], [alt2[0], alt2[1], 'split', f[2]]];
    return { ml: f[0], en: f[1], bg: f[2], fg: f[3], vars: pal.map(([bg, fg, style, band], v) => ({ bg, fg, key: `fill:${i}:${v}`, tex: () => boardTexture(f[1], f[0], bg, fg, { w: 768, h: 192, style, band }) })) };
  });
  const FOODY = new Set(['HOTEL', 'MEALS READY', 'THATTUKADA', 'FAMILY RESTAURANT', 'COOL BAR', 'VEG HOTEL', 'BIRIYANI HOUSE', 'TEA STALL', 'TEA SHOP', 'BAKERY', 'JUICE CORNER']);
  const AWN = ['#d62828', '#2a9d8f', '#f77f00', '#3a86ff', '#8338ec', '#2b9348', '#ffbe0b', '#e5383b', '#006d77'];
  const hsh = (x, z, k) => (Math.floor(Math.abs(x * 73.1 + z * 37.7 + k * 11.3)) * 2654435761 >>> 0);
  const pickBoard = (f, x, z, w) => { const v = f.vars[hsh(x, z, 1) % f.vars.length]; const h = [1.1, 1.35, 1.6, 1.25][hsh(x, z, 2) % 4]; return { b: { key: v.key, tex: v.tex, h: Math.min(h, w * 0.4) }, v }; };
  const awnings = [];
  const addAwning = (f, x, z, w, d, rot) => { if (hsh(x, z, 3) % 10 >= (FOODY.has(f.en) ? 8 : 3)) return; const fw = [Math.sin(rot), Math.cos(rot)]; awnings.push([x + fw[0] * (d / 2 + 0.75), z + fw[1] * (d / 2 + 0.75), w * 0.92, rot, AWN[hsh(x, z, 4) % AWN.length]]); };
  let fillIdx = 0; const laneWalls = [];
  for (const r of W.roads) {
    if (r.bare) continue; // the road in to a tourist place: no shops along it
    for (const s of r.segs) {
      let t = 3;
      while (t < s.L - 3) {
        const main = !!r.main; const w = main ? 6 + R() * 7 : 7 + R() * 5; const d = main ? 9 + R() * 5 : 8 + R() * 3;
        if (r.lane) { // houses set back behind laterite compound walls, a gate opening in each wall
          for (const side of [-1, 1]) {
            if (R() < 0.3) continue;
            const nx = -s.dz * side, nz = s.dx * side; const hw2 = 6 + R() * 3, hd2 = 7 + R() * 2; const off = r.hw + 5 + hd2 / 2;
            const x = s.ax + s.dx * (t + w / 2) + nx * off, z = s.az + s.dz * (t + w / 2) + nz * off; const rot = Math.atan2(-nx, -nz);
            if (W.roadDist(x, z, r).d < hd2 / 2 + 4 || W.roadDist(x, z).d < hd2 / 2 + 2.5 || W.inRiver(x, z, 12) || overlaps(x, z, Math.max(hw2, hd2) / 2)) continue;
            building(x, z, hw2, hd2, R() < 0.3 ? 2 : 1, rot, HOUSE_COLORS[Math.floor(R() * HOUSE_COLORS.length)], 'house', null);
            const wx = s.ax + s.dx * (t + w / 2) + nx * (r.hw + 1.4), wz = s.az + s.dz * (t + w / 2) + nz * (r.hw + 1.4);
            for (const k of [-1, 1]) { const L2 = w / 2 - 0.9; const cx = wx + s.dx * k * (0.9 + L2 / 2), cz = wz + s.dz * k * (0.9 + L2 / 2); laneWalls.push([cx, cz, L2, rot]); addCollider(cx, cz, L2 / 2, 0.15, -rot, 1.2); }
          }
          t += w + 2 + R() * 5; continue;
        }
        for (const side of [-1, 1]) {
          if (!main && R() < 0.35) continue;
          const nx = -s.dz * side, nz = s.dx * side; const off = r.hw + 3.2 + d / 2 + (main ? 0 : 2 + R() * 4);
          const x = s.ax + s.dx * (t + w / 2) + nx * off, z = s.az + s.dz * (t + w / 2) + nz * off;
          const rot = Math.atan2(-nx, -nz);
          const other = W.roadDist(x, z, r); if (other.d < d / 2 + 4) continue;
          if (W.roadDist(x, z).d < d / 2 + 2.5) continue;
          if (W.inRiver(x, z, Math.max(w, d) / 2 + 6) || W.inRiver(x - nx * d / 2, z - nz * d / 2, 6)) continue;
          if (overlaps(x, z, Math.max(w, d) / 2)) continue;
          if (main) {
            const floors = 1 + Math.floor(R() * R() * 4);
            const hasBoard = R() < 0.8; const f = fillerKeys[(fillIdx++) % fillerKeys.length]; const pb = pickBoard(f, x, z, w);
            building(x, z, w, d, floors, rot, SHOP_COLORS[Math.floor(R() * SHOP_COLORS.length)], 'shop', hasBoard ? pb.b : null);
            if (hasBoard) { addAwning(f, x, z, w, d, rot); W.shops.push({ id: 's' + W.shops.length, x: x - nx * (d / 2 + 1.5), z: z - nz * (d / 2 + 1.5), rot, ml: f.ml, en: f.en, bg: pb.v.bg, fg: pb.v.fg, door: [x - nx * d / 2, z - nz * d / 2], w }); }
          } else {
            const isShop = R() < 0.25; const f = fillerKeys[(fillIdx++) % fillerKeys.length]; const pb = pickBoard(f, x, z, w);
            building(x, z, w, d, isShop ? 1 + Math.floor(R() * 2) : 1 + (R() < 0.3 ? 1 : 0), rot, isShop ? SHOP_COLORS[Math.floor(R() * SHOP_COLORS.length)] : HOUSE_COLORS[Math.floor(R() * HOUSE_COLORS.length)], isShop ? 'shop' : 'house', isShop && R() < 0.7 ? pb.b : null);
            if (isShop) { addAwning(f, x, z, w, d, rot); W.shops.push({ id: 's' + W.shops.length, x: x - nx * (d / 2 + 1.5), z: z - nz * (d / 2 + 1.5), rot, ml: f.ml, en: f.en, bg: pb.v.bg, fg: pb.v.fg, door: [x - nx * d / 2, z - nz * d / 2], w }); }
          }
        }
        t += w + (r.main ? 0.4 + R() * 1.2 : 3 + R() * 6);
      }
    }
  }

  // instanced building parts
  const dummy = new THREE.Object3D();
  function inst(list, geo, mat, fn, shadow = true) {
    if (!list.length) return null;
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((e, i) => { fn(e, dummy); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); if (e.color) im.setColorAt(i, col(e.color)); });
    im.castShadow = shadow; im.receiveShadow = true; scene.add(im); return im;
  }
  // laterite compound walls along the lanes, with a coping on top
  inst(laneWalls, new THREE.BoxGeometry(1, 1.15, 0.28).translate(0, 0.575, 0), new THREE.MeshLambertMaterial({ color: '#b5603f' }), (l, o) => { o.position.set(l[0], 0, l[1]); o.rotation.set(0, l[3], 0); o.scale.set(l[2], 1, 1); });
  inst(laneWalls, new THREE.BoxGeometry(1, 0.08, 0.36).translate(0, 1.19, 0), new THREE.MeshLambertMaterial({ color: '#d9d4c7' }), (l, o) => { o.position.set(l[0], 0, l[1]); o.rotation.set(0, l[3], 0); o.scale.set(l[2], 1, 1); }, false);
  const bodyIM = new THREE.InstancedMesh(unit, bodyMat, bodies.length);
  bodies.forEach((b, i) => { const [x, z, w, d, H, rot, c] = b; dummy.position.set(x, 0, z); dummy.rotation.set(0, rot, 0); dummy.scale.set(w, H, d); dummy.updateMatrix(); bodyIM.setMatrixAt(i, dummy.matrix); bodyIM.setColorAt(i, col(c)); });
  bodyIM.castShadow = true; bodyIM.receiveShadow = true; scene.add(bodyIM);
  // striped cloth awnings in many colours over many shop fronts (more over hotels and tea shops)
  if (awnings.length) {
    const at = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 8; const g = c.getContext('2d'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#dcdcdc'; g.fillRect(i * 8, 0, 8, 8); } const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); return t; })();
    const ag = new THREE.BoxGeometry(1, 0.06, 1.5); ag.rotateX(0.35); const aIM = new THREE.InstancedMesh(ag, new THREE.MeshLambertMaterial({ map: at }), awnings.length);
    awnings.forEach((a, i) => { dummy.position.set(a[0], 2.75, a[1]); dummy.rotation.set(0, a[3], 0); dummy.scale.set(a[2], 1, 1); dummy.updateMatrix(); aIM.setMatrixAt(i, dummy.matrix); aIM.setColorAt(i, col(a[4])); });
    scene.add(aIM);
  }
  inst(slabs, unit, new THREE.MeshLambertMaterial({ color: '#d8d4cc' }), (s, o) => { o.position.set(s[0], s[6], s[1]); o.rotation.set(0, s[5], 0); o.scale.set(s[2], s[4], s[3]); });
  const shutterTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#7d8590'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#5f6670'; for (let i = 0; i < 64; i += 4) g.fillRect(0, i, 64, 1.5); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 3); return t; })();
  inst(shutters, new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ map: shutterTex }), (s, o) => { o.position.set(s[0], 0.12, s[1]); o.rotation.set(0, s[4], 0); o.scale.set(s[2], s[3], 1); }, false);
  const frontMat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#3a2a10' });
  const frontTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#3b2f25'; g.fillRect(0, 0, 128, 64); const cols = ['#e63946', '#f4a261', '#2a9d8f', '#e9c46a', '#8ecae6', '#ffb4a2', '#cdb4db']; for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) { g.fillStyle = cols[(i * 3 + r) % cols.length]; g.fillRect(i * 8 + 1, 6 + r * 14, 6, 9); } g.fillStyle = '#c9a66b'; g.fillRect(0, 58, 128, 6); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  frontMat.map = frontTex; W.nightMats.push([frontMat, '#3a2a10', '#ffcf8a']);
  inst(fronts, new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), frontMat, (s, o) => { o.position.set(s[0], 0.12, s[1]); o.rotation.set(0, s[4], 0); o.scale.set(s[2], s[3], 1); }, false);
  // every shop has a real doorway: an open door with the lit shop inside, a frame and a coir doormat
  const doorTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 96; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 96); gr.addColorStop(0, '#fff2cf'); gr.addColorStop(1, '#c79a5a'); g.fillStyle = gr; g.fillRect(0, 0, 64, 96); g.fillStyle = 'rgba(80,50,20,.55)'; for (let r = 0; r < 3; r++) g.fillRect(4, 18 + r * 22, 56, 3); const cols = ['#e63946', '#2a9d8f', '#f4a261', '#8ecae6', '#e9c46a']; for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { g.fillStyle = cols[(i + r) % 5]; g.fillRect(5 + i * 8, 8 + r * 22, 6, 10); } g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 70, 64, 26); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const doorMat = new THREE.MeshLambertMaterial({ map: doorTex, emissive: '#2a1a08' }); W.nightMats.push([doorMat, '#2a1a08', '#ffd59a']);
  const dl = [], fl = [], ml = [];
  for (const s of W.shops) { if (!s.door) continue; const [dx, dz] = s.door, r = s.rot, f = [Math.sin(r), Math.cos(r)], rt = [Math.cos(r), -Math.sin(r)]; const dw = Math.min(1.8, (s.w || 4) * 0.4);
    dl.push([dx + f[0] * 0.06, dz + f[1] * 0.06, dw, 2.35, r]);
    fl.push([dx + f[0] * 0.08 + rt[0] * (dw / 2 + 0.06), dz + f[1] * 0.08 + rt[1] * (dw / 2 + 0.06), 0.12, 2.45, 0.14, r], [dx + f[0] * 0.08 - rt[0] * (dw / 2 + 0.06), dz + f[1] * 0.08 - rt[1] * (dw / 2 + 0.06), 0.12, 2.45, 0.14, r], [dx + f[0] * 0.08, dz + f[1] * 0.08, dw + 0.24, 0.12, 0.14, r, 2.4]);
    ml.push([dx + f[0] * 0.75, dz + f[1] * 0.75, dw * 0.9, 0.8, r]); s.doorW = dw; }
  inst(dl, new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), doorMat, (s, o) => { o.position.set(s[0], 0.12, s[1]); o.rotation.set(0, s[4], 0); o.scale.set(s[2], s[3], 1); }, false);
  inst(fl, unit, new THREE.MeshLambertMaterial({ color: '#5a3a22' }), (s, o) => { o.position.set(s[0], s[6] || 0.12, s[1]); o.rotation.set(0, s[5], 0); o.scale.set(s[2], s[3], s[4]); }, false);
  inst(ml, new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#8a5a2b' }), (s, o) => { o.position.set(s[0], 0.14, s[1]); o.rotation.set(0, s[4], 0); o.scale.set(s[2], 1, s[3]); }, false);
  // Kerala tiled hip roofs
  const roofGeo = new THREE.ConeGeometry(0.7072, 1, 4, 1); roofGeo.rotateY(Math.PI / 4); roofGeo.translate(0, 0.5, 0);
  inst(roofs, roofGeo, new THREE.MeshLambertMaterial({ color: '#a4452c', flatShading: true }), (s, o) => { o.position.set(s[0], s[6], s[1]); o.rotation.set(0, s[5], 0); o.scale.set(s[2], s[4], s[3]); });

  // boards: one instanced mesh per board design (unlit so they glow at night like real flex boards)
  const boardGeo = new THREE.PlaneGeometry(1, 1);
  { // plain backs so a sign seen from behind never shows its words backwards
    const all = [...boardGroups.values()].flatMap(g => g.list);
    const backIM = new THREE.InstancedMesh(new THREE.BoxGeometry(1.04, 1.06, 0.08).translate(0, 0, -0.05), new THREE.MeshLambertMaterial({ color: '#2f343b' }), all.length);
    all.forEach((m, i) => backIM.setMatrixAt(i, m)); scene.add(backIM);
  }
  for (const [key, g] of boardGroups) {
    const mat = new THREE.MeshBasicMaterial({ map: g.tex });
    W.nightMats.push([mat, null, null, true]);
    const im = new THREE.InstancedMesh(boardGeo, mat, g.list.length); g.list.forEach((m, i) => im.setMatrixAt(i, m)); scene.add(im);
    // board frames
  }

  // Creator Kerala hoarding at the bus stand junction: tells shop owners they can add their shop
  if (W.alignAt) {
    const [ax, az, arot] = W.alignAt; const q = W.roadDist(ax, az);
    const hx = ax + Math.cos(arot) * 14, hz = az - Math.sin(arot) * 14;
    const tex = boardTexture('ക്രിയേറ്റർ കേരള', 'നിങ്ങളുടെ കട നാട്ടുവഴിയിൽ ചേർക്കൂ • ☰ ➕', '#0b1530', '#ffffff');
    const hb = twoSidedBoard(12, 3.4, tex, W.nightMats); hb.position.set(hx, 7.5, hz); hb.rotation.y = arot; scene.add(hb);
    for (const k of [-4, 4]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 6), new THREE.MeshLambertMaterial({ color: '#555' })); pole.position.set(hx + Math.cos(arot) * k, 3, hz - Math.sin(arot) * k); scene.add(pole); }
    addCollider(hx, hz, 4.5, 0.4, -arot, 2);
  }

  // ---- signs: welcome arches + green direction boards ----
  for (const sg of town.signs) {
    const [x, z] = sc(sg.at); const road = W.roads.find(r => r.id === sg.road) || W.roads[0];
    let best = null; for (const s of road.segs) { const q = distSeg(x, z, s); if (!best || q.d < best.q.d) best = { q, s }; }
    const { q, s } = best; const across = Math.atan2(s.dx, s.dz);
    if (sg.kind === 'arch') {
      const span = road.hw * 2 + 6; const g = new THREE.Group(); const pm = new THREE.MeshLambertMaterial({ color: '#f2efe6' });
      for (const k of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8, 1.2), pm); p.position.set(k * span / 2, 4, 0); p.castShadow = true; g.add(p); }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 1.2, 2.6, 0.8), new THREE.MeshLambertMaterial({ color: '#0a6b3d' })); beam.position.y = 8.6; g.add(beam);
      const tex = boardTexture(sg.en, sg.ml, '#0a6b3d', '#ffffff');
      for (const k of [-1, 1]) { const bm = new THREE.Mesh(new THREE.PlaneGeometry(span * 0.9, 2.3), new THREE.MeshBasicMaterial({ map: tex })); bm.position.set(0, 8.6, k * 0.42); bm.rotation.y = k < 0 ? Math.PI : 0; g.add(bm); W.nightMats.push([bm.material, null, null, true]); }
      g.position.set(q.cx, 0, q.cz); g.rotation.y = across; scene.add(g);
      for (const k of [-1, 1]) addCollider(q.cx + Math.cos(across) * k * span / 2, q.cz - Math.sin(across) * k * span / 2, 0.7, 0.7, 0, 8);
    } else {
      const nx = -s.dz, nz = s.dx; const side = (x - q.cx) * nx + (z - q.cz) * nz > 0 ? 1 : -1; const off = road.hw + 2.5;
      const gx = q.cx + nx * side * off, gz = q.cz + nz * side * off;
      const tex = boardTexture(sg.en, sg.ml, '#0b6e3a', '#ffffff');
      const bm = twoSidedBoard(6.5, 1.8, tex, W.nightMats); bm.position.set(gx, 4.2, gz); bm.rotation.y = across; scene.add(bm);
      for (const k of [-2.6, 2.6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.2), new THREE.MeshLambertMaterial({ color: '#888' })); p.position.set(gx + Math.cos(across) * k, 2.1, gz - Math.sin(across) * k); scene.add(p); }
    }
  }

  // ---- street lights along the main road ----
  const lights = [];
  for (const r of W.roads) { if (r.lane || (!r.main && R() < 0.5)) continue; for (const s of r.segs) for (let t = 6; t < s.L; t += r.main ? 26 : 40) { const side = (Math.floor(t / 26) % 2) ? 1 : -1; const nx = -s.dz * side, nz = s.dx * side; const x = s.ax + s.dx * t + nx * (r.hw + 1.2), z = s.az + s.dz * t + nz * (r.hw + 1.2); if (overlaps(x, z, 0.3)) continue; lights.push([x, z, Math.atan2(-nx, -nz)]); } }
  inst(lights, new THREE.CylinderGeometry(0.09, 0.13, 7, 6).translate(0, 3.5, 0), new THREE.MeshLambertMaterial({ color: '#9aa1a8' }), (l, o) => { o.position.set(l[0], 0, l[1]); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); }, false);
  const lampMat = new THREE.MeshBasicMaterial({ color: '#555b60' }); W.lampMat = lampMat;
  inst(lights, new THREE.BoxGeometry(0.5, 0.2, 1.6).translate(0, 7, 0.8), lampMat, (l, o) => { o.position.set(l[0], 0, l[1]); o.rotation.set(0, l[2], 0); o.scale.set(1, 1, 1); }, false);
  // glow sprites (shown at night)
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,220,150,1)'); gr.addColorStop(.3, 'rgba(255,190,110,.5)'); gr.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const glowGeo = new THREE.BufferGeometry(); const gp = []; lights.forEach(l => gp.push(l[0] + Math.sin(l[2]) * 1.4, 6.8, l[1] + Math.cos(l[2]) * 1.4));
  glowGeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  const glowMat = new THREE.PointsMaterial({ map: glowTex, size: 7, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const glows = new THREE.Points(glowGeo, glowMat); scene.add(glows); W.glowMat = glowMat;
  // pools of light on the road at night
  const poolGeo = new THREE.BufferGeometry(); const pp = []; lights.forEach(l => pp.push(l[0] + Math.sin(l[2]) * 2.5, 0.15, l[1] + Math.cos(l[2]) * 2.5)); poolGeo.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3));
  const poolMat = new THREE.PointsMaterial({ map: glowTex, size: 16, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }); scene.add(new THREE.Points(poolGeo, poolMat)); W.poolMat = poolMat;
  for (const l of lights) addCollider(l[0], l[1], 0.2, 0.2, 0, 7);

  // ---- the countryside: paddy fields and village ponds on the open land around town ----
  const bsP = W.places.find(p => p.id === 'busstand'); const centre = bsP ? [bsP.x, bsP.z] : [town.spawn[0] * S, town.spawn[1] * S];
  // ---- boats: fishing vallams pulled up on the beach, kettuvallam houseboats on the backwater ----
  W.boats = [];
  { const wood = new THREE.MeshLambertMaterial({ color: '#5a3a1e' }), thatch = new THREE.MeshLambertMaterial({ color: '#c9a15a', side: THREE.DoubleSide }), rib = new THREE.MeshLambertMaterial({ color: '#7a5530' });
    const paints = ['#1d5fa8', '#c1272d', '#118a7e', '#f2b134'].map(c => new THREE.MeshLambertMaterial({ color: c }));
    const edge = (rv, x, z) => { let b = null; for (const sg of rv.segs) { const q = distSeg(x, z, sg); if (!b || q.d < b.d) b = { ...q, sg }; } const dx = x - b.cx, dz = z - b.cz, L = Math.hypot(dx, dz) || 1; return { ex: b.cx + dx / L * rv.hw, ez: b.cz + dz / L * rv.hw, nx: dx / L, nz: dz / L, tx: b.sg.dx, tz: b.sg.dz }; };
    const hull = (len, wid, h, mat) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(wid, h, len * 0.7), mat); b.position.y = h / 2; g.add(b);
      for (const k of [-1, 1]) { const tip = new THREE.Mesh(new THREE.ConeGeometry(wid / 2, len * 0.15, 4, 1), mat); tip.rotation.x = k * Math.PI / 2; tip.rotation.y = Math.PI / 4; tip.scale.set(1, 1, h / wid * 1.4); tip.position.set(0, h / 2, k * (len * 0.35 + len * 0.075)); g.add(tip);
        const prow = new THREE.Mesh(new THREE.BoxGeometry(0.12, h * 1.6, 0.12), mat); prow.position.set(0, h * 1.1, k * len * 0.48); prow.rotation.x = -k * 0.5; g.add(prow); }
      return g; };
    for (const rv of W.rivers) {
      if (rv.sea) { const bp = W.places.find(p => p.id === 'beach') || { x: 0, z: 0 };
        for (let i = 0; i < 6; i++) { const e = edge(rv, bp.x, bp.z); const along = (i - 2.5) * 14 + (R() - 0.5) * 5, up = 12 + R() * 22;
          const g = hull(9, 1.5, 0.75, paints[i % paints.length]); const x = e.ex + e.tx * along + e.nx * up, z = e.ez + e.tz * along + e.nz * up; g.position.set(x, 0.02, z); g.rotation.y = Math.atan2(e.nx, e.nz) + (R() - 0.5) * 0.4; g.rotation.z = (R() - 0.5) * 0.12; scene.add(g); addCollider(x, z, 0.8, 4.4, -g.rotation.y, 1); } }
      if (rv.lake) { const jp = W.places.find(p => p.id === 'jetty'); const e = jp ? edge(rv, jp.x, jp.z) : null;
        if (e) { const deck = new THREE.Mesh(new THREE.BoxGeometry(4, 0.25, 22), new THREE.MeshLambertMaterial({ color: '#8b6b45' })); const a = Math.atan2(e.nx, e.nz); deck.position.set(e.ex - e.nx * 9, 0.55, e.ez - e.nz * 9); deck.rotation.y = a; scene.add(deck);
          for (let k = 0; k < 6; k++) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.6, 6), wood); post.position.set(e.ex - e.nx * (k * 4 - 1) + e.tx * 2 * (k % 2 ? 1 : -1), 0.1, e.ez - e.nz * (k * 4 - 1) + e.tz * 2 * (k % 2 ? 1 : -1)); scene.add(post); } }
        // kettuvallams: long hulls with curved thatch roofs, drifting slowly along the kayal
        for (let i = 0; i < 4; i++) { const sg = rv.segs[Math.min(rv.segs.length - 1, 1 + (i % (rv.segs.length - 1)))]; const t = sg.L * (0.2 + R() * 0.6), off = (R() - 0.5) * rv.hw;
          const g = hull(20, 3.6, 1.1, wood); const roof = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 12, 10, 1, true, -Math.PI / 2, Math.PI), thatch); roof.rotation.x = Math.PI / 2; roof.rotation.z = Math.PI / 2; roof.rotation.order = 'ZXY'; roof.position.y = 1.5; roof.scale.set(1, 1, 0.85); g.add(roof);
          for (let k = -2; k <= 2; k++) { const r2 = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.06, 4, 10, Math.PI), rib); r2.position.set(0, 1.5, k * 2.8); g.add(r2); }
          const x = sg.ax + sg.dx * t - sg.dz * off, z = sg.az + sg.dz * t + sg.dx * off; g.position.set(x, 0.1, z); g.rotation.y = Math.atan2(sg.dx, sg.dz); scene.add(g);
          W.boats.push({ g, x0: x, z0: z, dx: sg.dx, dz: sg.dz, ph: R() * 6.28, sp: 0.6 + R() * 0.6, span: Math.min(sg.L * 0.3, 120) }); } }
    }
  }
  const SP = buildSpot(town, W, scene, { occ, R }); W.spotScene = SP;
  W.paddyFactor = town.paddy ?? 1; W.tea = !!town.tea; W.rubber = !!town.rubber;
  const CS = buildCountryside(scene, W, { R, overlaps, occ, bigPlots, quality, centre }); W.country = CS;
  if (SP) { const up1 = CS.update; CS.update = (dt, t, ...a) => { up1(dt, t, ...a); SP.update(dt, t); }; }
  if (W.boats.length) { const up0 = CS.update; CS.update = (dt, t, ...a) => { up0(dt, t, ...a); for (const b of W.boats) { const u = Math.sin(t * 0.02 * b.sp + b.ph) * b.span; b.g.position.set(b.x0 + b.dx * u, 0.1 + Math.sin(t * 1.3 + b.ph) * 0.06, b.z0 + b.dz * u); b.g.rotation.z = Math.sin(t * 0.9 + b.ph) * 0.02; } }; }
  { const inRiv = W.inRiver; W.inRiver = (x, z, m = 0) => inRiv(x, z, m) || CS.inPond(x, z, m); }

  // ---- trees: coconut palms everywhere, mango/jack trees, banana groves ----
  const palms = [], trees = [], bananas = [];
  const { minX: bx0, maxX: bx1, minZ: bz0, maxZ: bz1 } = W.bounds;
  const tryPlace = (x, z, clear) => { if (W.roadDist(x, z).d < clear) return false; if (W.inRiver(x, z)) return false; if (overlaps(x, z, 1.2)) return false; for (const b of bigPlots) if (Math.hypot(b.x - x, b.z - z) < Math.max(b.w, b.d) / 2 + 2) return false; if (W.paddy) for (const [px, pz, pw, pd] of W.paddy) if (Math.abs(x - px) < pw / 2 && Math.abs(z - pz) < pd / 2) return false; return true; };
  const N = quality === 'low' ? 900 : 1800;
  for (let i = 0; i < N; i++) {
    const x = lerp(bx0 - 150, bx1 + 150, R()), z = lerp(bz0 - 150, bz1 + 150, R());
    if (!tryPlace(x, z, 3.5)) continue; const k = R();
    if (k < 0.62) palms.push([x, z, R() * 6.28, 0.8 + R() * 0.5]); else if (k < 0.85) trees.push([x, z, R() * 6.28, 0.7 + R() * 0.6]); else bananas.push([x, z, R() * 6.28, 0.8 + R() * 0.4]);
  }
  // river banks are lined with palms
  for (const rv of W.rivers) for (const s of rv.segs) for (let t = 0; t < s.L; t += rv.sea ? 11 : 7) for (const side of [-1, 1]) { if (rv.sea) { const cx = s.ax + s.dx * t, cz = s.az + s.dz * t, px = cx - s.dz * side * (rv.hw + 30), pz = cz + s.dx * side * (rv.hw + 30); if (Math.hypot(px, pz) > Math.hypot(cx, cz) || Math.hypot(px, pz) > 2200) continue; } const off = rv.hw + (rv.sea ? 45 + R() * 30 : 4 + R() * 4); const x = s.ax + s.dx * t - s.dz * side * off, z = s.az + s.dz * t + s.dx * side * off; if (tryPlace(x, z, 3)) palms.push([x, z, R() * 6.28, 0.9 + R() * 0.4]); }
  palms.push(...CS.palms);
  const vcMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const placeTrees = (list, geo) => inst(list, geo, vcMat, (t, o) => { o.position.set(t[0], 0, t[1]); o.rotation.set(0, t[2], 0); o.scale.setScalar(t[3]); });
  placeTrees(palms, palmGeometry()); placeTrees(trees, treeGeometry()); placeTrees(bananas, bananaGeometry());
  for (const t of palms) addCollider(t[0], t[1], 0.3, 0.3, 0, 8);
  for (const t of trees) addCollider(t[0], t[1], 0.5, 0.5, 0, 8);

  // ---- distant hills (Western Ghats / Attappadi) ----
  const hillMat = new THREE.MeshLambertMaterial({ color: '#557d58', flatShading: true, fog: false });
  W.hillMat = hillMat;
  // keep hills off the playable town: push each one outward until no road, river or place sits under it
  const keyPts = [];
  for (const r of [...W.roads, ...W.rivers]) for (const sg of r.segs) for (let t = 0; t <= sg.L; t += 20) keyPts.push([sg.ax + sg.dx * t, sg.az + sg.dz * t]);
  for (const pl of W.places) if (pl.kind !== 'view') keyPts.push([pl.x, pl.z]);
  const cx0 = (bx0 + bx1) / 2, cz0 = (bz0 + bz1) / 2;
  for (const h of town.hills) {
    let hx = h[0] * S, hz = h[1] * S; const rad = h[2] * S * 2 * 1.15 + 25;
    let dx = hx - cx0, dz = hz - cz0; const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
    for (let k = 0; k < 60 && h[2] >= 100 && keyPts.some(q => Math.hypot(q[0] - hx, q[1] - hz) < rad); k++) { hx += dx * 25; hz += dz * 25; }
    h.wx = hx; h.wz = hz;
  }
  for (const { 0: _hx, 1: _hz, 2: hr, wx, wz } of town.hills) {
    const hx = wx / S, hz = wz / S;
    const g = new THREE.IcosahedronGeometry(1, 3); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = 1 + 0.12 * Math.sin(x * 4.1 + z * 3.3) + 0.08 * Math.sin(x * 9.7 - z * 7.1); p.setXYZ(i, x * n, Math.max(0, y) * 0.42 * n, z * n); }
    g.computeVertexNormals(); const m = new THREE.Mesh(g, hillMat); m.scale.setScalar(hr * S * 2); m.position.set(hx * S, -2, hz * S); scene.add(m);
  }

  // ---- sky dome ----
  const skyU = { top: { value: col('#4a90d9') }, bottom: { value: col('#cfe8f5') } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 24, 12), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: skyU, vertexShader: 'varying vec3 vP; void main(){vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h=clamp(vP.y*1.6+0.1,0.0,1.0); gl_FragColor=vec4(mix(bottom,top,h),1.0);}' }));
  sky.renderOrder = -1; scene.add(sky); W.sky = sky; W.skyU = skyU;

  W.spawn = [town.spawn[0] * S, town.spawn[1] * S, town.spawn[2]];
  W.paths = W.roads.map(r => ({ id: r.id, main: r.main, lane: !!r.lane, hw: r.hw, pts: r.gpts, segs: r.segs, L: r.segs.reduce((a, s) => a + s.L, 0) }));
  return W;
}

// ---------- vehicles & characters ----------
export function makeBus(livery, route) {
  const g = new THREE.Group(); const [c1, c2] = livery;
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.6, 11), new THREE.MeshLambertMaterial({ color: c1 })); body.position.y = 1.85; body.castShadow = true; g.add(body);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.35, 11.02), new THREE.MeshLambertMaterial({ color: c2 })); stripe.position.y = 1.15; g.add(stripe);
  const win = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.9, 9.6), new THREE.MeshPhongMaterial({ color: '#1c2833', shininess: 80 })); win.position.set(0, 2.45, -0.3); g.add(win);
  const ws = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.2, 0.1), new THREE.MeshPhongMaterial({ color: '#2c3e50', shininess: 100 })); ws.position.set(0, 2.35, 5.52); g.add(ws);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.2, 10.4), new THREE.MeshLambertMaterial({ color: '#eeeeee' })); roof.position.y = 3.25; g.add(roof);
  const tex = boardTexture(route, '', '#111', '#ffd60a', { w: 512, h: 96 });
  const rb = new THREE.Mesh(new THREE.PlaneGeometry(2, 0.38), new THREE.MeshBasicMaterial({ map: tex })); rb.position.set(0, 3.0, 5.56); g.add(rb);
  const wg = new THREE.CylinderGeometry(0.55, 0.55, 0.4, 12); wg.rotateZ(Math.PI / 2); const wm = new THREE.MeshLambertMaterial({ color: '#1a1a1a' });
  for (const [x, z] of [[-1.1, 3.6], [1.1, 3.6], [-1.1, -3.4], [1.1, -3.4]]) { const w = new THREE.Mesh(wg, wm); w.position.set(x, 0.55, z); g.add(w); }
  for (const x of [-0.8, 0.8]) { const hl = new THREE.Mesh(new THREE.CircleGeometry(0.16, 10), new THREE.MeshBasicMaterial({ color: '#fff6d0' })); hl.position.set(x, 0.95, 5.52); g.add(hl); }
  return g;
}

// a steering wheel the driver holds; turns with the steering
function addSteerWheel(g, x, y, z, r, tilt, c) {
  const m = new THREE.MeshPhongMaterial({ color: c, shininess: 40 });
  const col = new THREE.Group(); col.position.set(x, y, z); col.rotation.x = tilt; g.add(col);
  const sw = new THREE.Group(); col.add(sw);
  sw.add(new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.11, 8, 28), m));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.28, r * 0.28, r * 0.18, 12).rotateX(Math.PI / 2), m); sw.add(hub);
  for (const a of [Math.PI / 2 + 0.0, Math.PI * 7 / 6, -Math.PI / 6]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(r * 0.9, r * 0.12, r * 0.06), m); sp.position.set(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, 0); sp.rotation.z = a; sw.add(sp); }
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.08, r * 0.08, 0.5, 6).rotateX(Math.PI / 2), m); shaft.position.z = 0.25; col.add(shaft);
  g.userData.steer = sw; g.userData.steerAxis = 'z';
}
// a handlebar (bike, auto) that turns around its stem
function addBar(g, x, y, z, w, mirrors, c) {
  const bar = new THREE.Group(); bar.position.set(x, y, z); g.add(bar);
  const dark = new THREE.MeshLambertMaterial({ color: '#2a2a2a' }), grip = new THREE.MeshLambertMaterial({ color: '#111' }), chrome = new THREE.MeshPhongMaterial({ color: '#c9ced6', shininess: 120 });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, w, 8).rotateZ(Math.PI / 2), chrome); bar.add(rod);
  for (const sx of [-1, 1]) { const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.13, 8).rotateZ(Math.PI / 2), grip); gr.position.x = sx * (w / 2 - 0.06); bar.add(gr);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.025), chrome); lever.position.set(sx * (w / 2 - 0.12), -0.01, 0.06); bar.add(lever);
    if (mirrors) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.22, 5), chrome); st.position.set(sx * (w / 2 - 0.16), 0.11, -0.02); st.rotation.z = -sx * 0.25; bar.add(st); const mi = new THREE.Mesh(new THREE.CircleGeometry(0.05, 12), new THREE.MeshPhongMaterial({ color: '#a7c4d8', shininess: 150, side: THREE.DoubleSide })); mi.position.set(sx * (w / 2 - 0.13), 0.23, -0.02); bar.add(mi); } }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 8), dark); stem.position.y = -0.17; bar.add(stem);
  const meter = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 14).rotateX(Math.PI / 2 - 0.5), new THREE.MeshPhongMaterial({ color: '#0d1b2a', emissive: '#0b2a40' })); meter.position.set(0, 0.04, 0.03); bar.add(meter);
  g.userData.steer = bar; g.userData.steerAxis = 'y';
}
const wheelGeo = (r, w) => { const g = new THREE.CylinderGeometry(r, r, w, 12); g.rotateZ(Math.PI / 2); return g; };
const tyreMat = new THREE.MeshLambertMaterial({ color: '#161616' });
export const VEHICLES = {
  auto: { ml: 'ഓട്ടോ', maxF: 17, maxR: 5, acc: 9, brake: 18, turn: 2.4, r: 1.3, seat: [0, 0.75, 0.25], len: 2.7, sound: 'auto' },
  car: { ml: 'കാർ', maxF: 34, maxR: 8, acc: 13, brake: 24, turn: 1.9, r: 1.6, seat: [-0.38, 0.55, 0.0], len: 4, sound: 'car' },
  bike: { ml: 'ബൈക്ക്', maxF: 30, maxR: 3, acc: 15, brake: 22, turn: 2.6, r: 0.9, seat: [0, 0.98, -0.12], len: 1.9, sound: 'bike' },
  jeep: { ml: 'ജീപ്പ്', maxF: 26, maxR: 7, acc: 11, brake: 20, turn: 1.8, r: 1.7, seat: [-0.45, 0.95, -0.1], len: 3.9, sound: 'car' },
  bus: { ml: 'ബസ്', maxF: 21, maxR: 4, acc: 4.5, brake: 13, turn: 0.95, r: 1.5, seat: [-0.75, 1.25, 4.35], len: 11, sound: 'bus', long: [-4.2, -1.4, 1.4, 4.2] },
};
// how each vehicle is steered: a steering wheel (car, jeep, bus) or a handlebar (auto, bike)
export const STEER = { car: { grip: 'wheel', max: 1.9 }, jeep: { grip: 'wheel', max: 1.9 }, bus: { grip: 'wheel', max: 2.6 }, auto: { grip: 'bar', max: 0.6 }, bike: { grip: 'bar', max: 0.55 } };
export function makeVehicle(type, color) {
  if (type === 'bus') {
    const g = makeBus([color || '#0077b6', '#ffffff'], 'മണ്ണാർക്കാട്'); g.userData.wheels = []; g.userData.front = [];
    g.children.forEach(m => { if (m.geometry?.type === 'CylinderGeometry' && m.position.y < 0.6) { g.userData.wheels.push(m); if (m.position.z > 0) g.userData.front.push(m); } });
    // dashboard, driver seat and a big flat bus steering wheel
    const dash = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.5, 0.5), new THREE.MeshLambertMaterial({ color: '#2b2b2b' })); dash.position.set(0, 1.35, 5.15); g.add(dash);
    const seatM = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.55), new THREE.MeshLambertMaterial({ color: '#7a2a2a' })); seatM.position.set(-0.75, 1.2, 4.3); g.add(seatM);
    addSteerWheel(g, -0.75, 1.72, 4.88, 0.27, 1.05, '#151515');
    return g;
  }
  const g = new THREE.Group(); const L = (c) => new THREE.MeshLambertMaterial({ color: c }); const P = (c) => new THREE.MeshPhongMaterial({ color: c, shininess: 90 });
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  g.userData.wheels = []; g.userData.front = [];
  const wheel = (r, w, x, y, z) => { const m = add(wheelGeo(r, w), tyreMat, x, y, z); g.userData.wheels.push(m); return m; };
  if (type === 'auto') {
    const body = color || '#f6c90e';
    add(new THREE.BoxGeometry(1.35, 0.75, 2.2), P(body), 0, 0.65, -0.1);
    const nose = add(new THREE.BoxGeometry(0.9, 0.7, 0.5), P(body), 0, 0.65, 1.15);
    add(new THREE.BoxGeometry(1.4, 0.12, 2.3), L('#111'), 0, 2.0, -0.15);
    add(new THREE.BoxGeometry(1.4, 1.0, 0.08), L('#111'), 0, 1.5, -1.25);
    for (const x of [-0.66, 0.66]) add(new THREE.BoxGeometry(0.06, 1.0, 1.6), L('#111'), x, 1.5, -0.45);
    const ws = add(new THREE.BoxGeometry(1.1, 0.8, 0.05), new THREE.MeshPhongMaterial({ color: '#9ecae1', transparent: true, opacity: 0.45 }), 0, 1.45, 0.92); ws.rotation.x = -0.15;
    add(new THREE.BoxGeometry(1.36, 0.08, 0.6), L('#111'), 0, 1.06, -0.2);
    g.userData.front.push(wheel(0.3, 0.2, 0, 0.3, 1.05)); wheel(0.3, 0.2, -0.62, 0.3, -0.75); wheel(0.3, 0.2, 0.62, 0.3, -0.75);
    addBar(g, 0, 1.12, 0.72, 0.72, false, '#222');
    add(new THREE.CircleGeometry(0.12, 10), new THREE.MeshBasicMaterial({ color: '#fff7c2' }), 0, 0.85, 1.41);
  } else if (type === 'car') {
    const c = color || '#d62828';
    add(new THREE.BoxGeometry(1.75, 0.7, 3.9), P(c), 0, 0.65, 0);
    add(new THREE.BoxGeometry(1.6, 0.62, 2.1), P(c), 0, 1.3, -0.25);
    const gl = new THREE.MeshPhongMaterial({ color: '#1f2d3a', shininess: 120, transparent: true, opacity: 0.5 });
    add(new THREE.BoxGeometry(1.62, 0.48, 1.9), gl, 0, 1.32, -0.25);
    const fw = add(new THREE.BoxGeometry(1.5, 0.5, 0.05), gl, 0, 1.25, 0.83); fw.rotation.x = -0.6;
    for (const [x, z] of [[-0.82, 1.25], [0.82, 1.25], [-0.82, -1.25], [0.82, -1.25]]) { const w = wheel(0.34, 0.24, x, 0.34, z); if (z > 0) g.userData.front.push(w); }
    add(new THREE.BoxGeometry(1.6, 0.3, 0.4), L('#1b1b1b'), 0, 1.0, 0.62);
    addSteerWheel(g, -0.38, 1.12, 0.46, 0.19, 0.5, '#1b1b1b');
    for (const x of [-0.6, 0.6]) { add(new THREE.BoxGeometry(0.35, 0.14, 0.05), new THREE.MeshBasicMaterial({ color: '#fff8d8' }), x, 0.8, 1.96); add(new THREE.BoxGeometry(0.35, 0.12, 0.05), new THREE.MeshBasicMaterial({ color: '#c1121f' }), x, 0.85, -1.96); }
  } else if (type === 'bike') {
    const c = color || '#1d3557';
    add(new THREE.BoxGeometry(0.4, 0.45, 1.3), P(c), 0, 0.65, -0.1);
    add(new THREE.BoxGeometry(0.35, 0.18, 0.8), L('#111'), 0, 0.95, -0.25);
    add(new THREE.BoxGeometry(0.45, 0.8, 0.15), P(c), 0, 0.85, 0.6);
    addBar(g, 0, 1.2, 0.5, 0.78, true, c);
    g.userData.front.push(wheel(0.32, 0.12, 0, 0.32, 0.72)); wheel(0.32, 0.12, 0, 0.32, -0.62);
    add(new THREE.CircleGeometry(0.09, 10), new THREE.MeshBasicMaterial({ color: '#fff7c2' }), 0, 1.05, 0.69);
  } else { // jeep
    const c = color || '#386641';
    add(new THREE.BoxGeometry(1.8, 0.8, 3.7), P(c), 0, 0.85, 0);
    add(new THREE.BoxGeometry(1.7, 0.08, 1.9), L('#2b2b2b'), 0, 2.15, -0.6);
    for (const [x, z] of [[-0.82, 0.3], [0.82, 0.3], [-0.82, -1.5], [0.82, -1.5]]) add(new THREE.BoxGeometry(0.07, 0.95, 0.07), L('#2b2b2b'), x, 1.7, z);
    const fw = add(new THREE.BoxGeometry(1.6, 0.6, 0.05), new THREE.MeshPhongMaterial({ color: '#9ecae1', transparent: true, opacity: .4 }), 0, 1.55, 0.35);
    add(new THREE.CylinderGeometry(0.4, 0.4, 0.25, 12).rotateX(Math.PI / 2), tyreMat, 0, 1.0, -1.95);
    for (const [x, z] of [[-0.85, 1.2], [0.85, 1.2], [-0.85, -1.2], [0.85, -1.2]]) { const w = wheel(0.42, 0.3, x, 0.42, z); if (z > 0) g.userData.front.push(w); }
    add(new THREE.BoxGeometry(1.7, 0.3, 0.35), L('#2b2b2b'), 0, 1.3, 0.55);
    addSteerWheel(g, -0.45, 1.42, 0.36, 0.2, 0.6, '#1b1b1b');
    for (const x of [-0.6, 0.6]) add(new THREE.CircleGeometry(0.14, 10), new THREE.MeshBasicMaterial({ color: '#fff7c2' }), x, 1.0, 1.86);
  }
  return g;
}

export { SKIN, SHIRT, LOWER, TOPS, BOTTOMS, FEET, HAIR, normLook, lookKey, makeCharacter, animateCharacter, setGear, makeFood, holdFood, showHead } from './character.js';

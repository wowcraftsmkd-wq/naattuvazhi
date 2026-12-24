// Mannarkkad by air and by river: a helicopter at its own helipad beside the sevens ground, and a thoni
// (a wooden country boat with an outboard) at a jetty on the Kunthipuzha. Both are rides of their own,
// not road vehicles: the helicopter goes anywhere and climbs over the town, the thoni stays on the water.
import * as THREE from 'three';
import { lam, phong } from './gfx.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpA = (a, b, k) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return a + d * k; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// a small two-seat helicopter in Kerala colours: white body, a green and gold band, a glass bubble, skids
function makeHeli() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const white = phong({ color: '#f4f4ef', shininess: 70 }), green = phong({ color: '#1f7a4a', shininess: 60 }), gold = phong({ color: '#d9a21b', shininess: 80 }), dark = lam({ color: '#2a2e33' });
  const glass = phong({ color: '#9ad0f0', shininess: 140, transparent: true, opacity: 0.45 });
  const cab = new THREE.Mesh(new THREE.SphereGeometry(1.15, 20, 14), white); cab.scale.set(1, 0.9, 1.45); cab.position.set(0, 1.55, 0.2); body.add(cab);
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(1.0, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), glass); bubble.scale.set(1.02, 0.95, 1.2); bubble.rotation.x = 1.15; bubble.position.set(0, 1.7, 0.85); body.add(bubble);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(1.17, 1.17, 0.22, 24, 1, true), green); band.scale.set(1, 1, 1.45); band.position.set(0, 1.25, 0.2); body.add(band);
  const band2 = new THREE.Mesh(new THREE.CylinderGeometry(1.175, 1.175, 0.06, 24, 1, true), gold); band2.scale.set(1, 1, 1.45); band2.position.set(0, 1.39, 0.2); body.add(band2);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.32, 4.4, 10), white); boom.rotation.x = Math.PI / 2; boom.position.set(0, 1.75, -3.1); body.add(boom);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.0, 0.7), green); fin.position.set(0, 2.2, -5.15); body.add(fin);
  const stab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.06, 0.4), green); stab.position.set(0, 1.8, -4.7); body.add(stab);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.5, 8), dark); mast.position.set(0, 2.75, 0.1); body.add(mast);
  for (const s of [-1, 1]) { // skids and their struts
    const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 8), dark); sk.rotation.x = Math.PI / 2; sk.position.set(s * 0.85, 0.08, 0.2); body.add(sk);
    for (const z of [-0.6, 1.0]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 6), dark); st.position.set(s * 0.72, 0.42, z); st.rotation.z = s * 0.35; body.add(st); }
  }
  const rotor = new THREE.Group(); rotor.position.set(0, 3.02, 0.1); body.add(rotor);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.035, 9.2), dark); b.rotation.y = i * Math.PI / 2; rotor.add(b); }
  const disc = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), new THREE.MeshBasicMaterial({ color: '#222', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); disc.rotation.x = -Math.PI / 2; rotor.add(disc);
  const tail = new THREE.Group(); tail.position.set(0.12, 2.25, -5.25); body.add(tail);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.1, 0.1), dark); b.rotation.x = i * Math.PI / 2; tail.add(b); }
  // a name on the side, in Malayalam
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#1f7a4a'; x.font = '700 34px "Anek Malayalam", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('മണ്ണാർക്കാട് എയർ', 128, 34);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.42), new THREE.MeshBasicMaterial({ map: tx, transparent: true })); p.position.set(s * 0.53, 1.95, -2.3); p.rotation.y = s * Math.PI / 2; body.add(p); }
  g.userData = { body, rotor, tail, disc };
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return g;
}

// a wooden thoni: long, narrow, pointed both ends, with planks, ribs, a seat and an outboard motor at the back
function makeThoni() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const wood = lam({ color: '#7a4e2c' }), woodL = lam({ color: '#9a6a3e' }), blue = lam({ color: '#2a6f9e' }), dark = lam({ color: '#222' });
  const L = 7.2, Wd = 1.25, n = 14; const pos = [];
  // hull from a lathe-like loft: width tapers to points at both ends, a rounded bottom
  const shape = (u) => Math.pow(Math.sin(Math.PI * u), 0.7);
  const geo = new THREE.BufferGeometry(); const verts = [], idx = [], ring = 7;
  for (let i = 0; i <= n; i++) { const u = i / n, z = (u - 0.5) * L, w = shape(u) * Wd / 2, rise = Math.pow(Math.abs(u - 0.5) * 2, 3) * 0.35;
    for (let k = 0; k <= ring; k++) { const a = Math.PI * (k / ring); verts.push(-Math.cos(a) * w, 0.55 + rise - Math.sin(a) * 0.5 * (0.35 + shape(u) * 0.65), z); } }
  for (let i = 0; i < n; i++) for (let k = 0; k < ring; k++) { const a = i * (ring + 1) + k, b = a + ring + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); geo.setIndex(idx); geo.computeVertexNormals(); void pos;
  const hull = new THREE.Mesh(geo, lam({ color: '#6e4526', roughness: 0.8, side: THREE.DoubleSide })); body.add(hull);
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 4, 40), blue); stripe.scale.set(Wd / 2, L / 2 * 0.98, 1); stripe.rotation.x = Math.PI / 2; stripe.position.y = 0.58; body.add(stripe);
  for (const z of [-1.6, 0, 1.6]) { const s = new THREE.Mesh(new THREE.BoxGeometry(Wd * 0.85, 0.06, 0.3), woodL); s.position.set(0, 0.42, z); body.add(s); }
  for (let i = 1; i < 8; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(Wd * 0.8, 0.04, 0.05), wood); r.position.set(0, 0.2, (i / 8 - 0.5) * L * 0.8); body.add(r); }
  const mot = new THREE.Group(); mot.position.set(0, 0.6, -L / 2 + 0.25); body.add(mot);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.4, 0.45), lam({ color: '#c0392b', roughness: 0.5 })); hood.position.y = 0.2; mot.add(hood);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 6), dark); shaft.position.set(0, -0.3, -0.1); mot.add(shaft);
  const prop = new THREE.Group(); prop.position.set(0, -0.68, -0.1); mot.add(prop); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.06), dark); b.rotation.z = i * 2.09; prop.add(b); }
  const tiller = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.6, 6), dark); tiller.rotation.x = Math.PI / 2.4; tiller.position.set(0, 0.3, 0.3); mot.add(tiller);
  g.userData = { body, prop, mot };
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

function padTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#7d8188'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2500; i++) { g.fillStyle = Math.random() < 0.5 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)'; g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
  g.strokeStyle = '#f3c623'; g.lineWidth = 9; g.beginPath(); g.arc(128, 128, 100, 0, 7); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '900 140px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', 128, 136);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function initRides(C) {
  const { scene, W, me, toast } = C;
  const R = { ride: null, pads: [], remoteMeshes: new Map() };
  let snd = null;

  function sound(on, kind) {
    const AC = C.audio?.(); if (!AC) return;
    if (on && !snd) { // the rotor's chop is a noise burst at a few beats a second; the outboard is a low buzz
      const o = AC.createOscillator(), gn = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain(), f = AC.createBiquadFilter();
      o.type = kind === 'heli' ? 'sawtooth' : 'square'; o.frequency.value = kind === 'heli' ? 48 : 70; f.type = 'lowpass'; f.frequency.value = kind === 'heli' ? 420 : 600;
      lfo.frequency.value = kind === 'heli' ? 11 : 22; lg.gain.value = 0.05; lfo.connect(lg); lg.connect(gn.gain); gn.gain.value = 0.06;
      o.connect(f); f.connect(gn); gn.connect(AC.destination); o.start(); lfo.start(); snd = { o, gn, lfo, f, kind };
    } else if (!on && snd) { try { snd.o.stop(); snd.lfo.stop(); } catch { } snd = null; }
  }

  // ---- where the rides wait: a helipad on open ground near the sevens stadium, a jetty on the river bank ----
  function place(town) {
    for (const p of R.pads) scene.remove(p.mesh); R.pads = [];
    if (town.id !== 'mannarkkad' || !W.grassAt) return;
    const g = W.sport?.ground; const cx = g ? g.x : 0, cz = g ? g.z : 0;
    const open = (x, z, r) => { for (let a = 0; a < 6.28; a += 0.7) for (const d of [0, r * 0.5, r]) if (!W.grassAt(x + Math.cos(a) * d, z + Math.sin(a) * d)) return false; return true; };
    let hp = null; for (let d = 30; d < 220 && !hp; d += 6) for (let a = 0; a < 6.28 && !hp; a += 0.35) { const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (open(x, z, 9)) hp = { x, z }; }
    if (hp) {
      const grp = new THREE.Group(); grp.position.set(hp.x, 0, hp.z); scene.add(grp);
      const pad = new THREE.Mesh(new THREE.CircleGeometry(7, 40), lam({ map: padTex() })); pad.rotation.x = -Math.PI / 2; pad.position.y = 0.04; pad.receiveShadow = true; grp.add(pad);
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; const l = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: '#7cf27c' })); l.position.set(Math.cos(a) * 7.2, 0.12, Math.sin(a) * 7.2); grp.add(l); }
      const sock = new THREE.Group(); sock.position.set(8.5, 0, 0); grp.add(sock); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4), lam({ color: '#ddd' })); pole.position.y = 2; sock.add(pole);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.4, 10, 1, true), lam({ color: '#ff7a1a', side: THREE.DoubleSide })); cone.rotation.z = Math.PI / 2; cone.position.set(0.75, 3.8, 0); sock.add(cone); grp.userData.sock = cone;
      const heli = makeHeli(); heli.position.set(hp.x, 0, hp.z); scene.add(heli);
      W.bare?.push([hp.x, hp.z, 10]);
      R.pads.push({ kind: 'heli', x: hp.x, z: hp.z, mesh: grp, veh: heli, home: { x: hp.x, z: hp.z } });
      W.places.push({ id: 'helipad', ml: 'ഹെലിപാഡ്', en: 'Helipad', x: hp.x, z: hp.z, kind: 'ride' });
    }
    // jetty: the river bank nearest the town centre
    let best = null; for (const rv of W.rivers) { if (rv.sea) continue; for (const s of rv.segs) for (let t = 0; t <= s.L; t += 4) { const x = s.ax + s.dx * t, z = s.az + s.dz * t, d = Math.hypot(x, z); if (!best || d < best.d) best = { d, x, z, s, rv, t }; } }
    if (best && best.rv.hw > 3) {
      const { s, rv } = best; const nx = -s.dz, nz = s.dx; let side = 1; if (!W.grassAt(best.x + nx * (rv.hw + 4), best.z + nz * (rv.hw + 4))) side = -1;
      const bx = best.x + nx * side * (rv.hw + 0.5), bz = best.z + nz * side * (rv.hw + 0.5); const yaw = Math.atan2(nx * side, nz * side);
      const grp = new THREE.Group(); grp.position.set(bx, 0, bz); grp.rotation.y = yaw; scene.add(grp);
      const plank = lam({ color: '#8a5a32' }), post = lam({ color: '#4d3422' });
      const deck = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.15, 6), plank); deck.position.set(0, 0.55, -2.4); deck.castShadow = deck.receiveShadow = true; grp.add(deck);
      for (const z of [-0.2, -2.4, -4.8]) for (const x of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.6), post); p.position.set(x, 0.1, z); grp.add(p); }
      const boat = makeThoni(); const wx = bx - nx * side * 4.2, wz = bz - nz * side * 4.2; boat.position.set(wx + s.dx * 3.2, 0, wz + s.dz * 3.2); boat.rotation.y = Math.atan2(s.dx, s.dz); scene.add(boat);
      R.pads.push({ kind: 'boat', x: bx - nx * side * 2.4, z: bz - nz * side * 2.4, mesh: grp, veh: boat, home: { x: boat.position.x, z: boat.position.z, yaw: boat.rotation.y } });
      W.places.push({ id: 'jetty', ml: 'കുന്തിപ്പുഴ കടവ്', en: 'Kunthipuzha jetty', x: bx, z: bz, kind: 'ride' });
    }
  }

  function nearPad() { if (me.veh || me.bus || me.room || R.ride) return null; for (const p of R.pads) { const vp = p.veh.position; const d = Math.min(Math.hypot(vp.x - me.pos.x, vp.z - me.pos.z), Math.hypot(p.x - me.pos.x, p.z - me.pos.z)); if (d < (p.kind === 'heli' ? 6 : 4.5)) return p; } return null; }

  function enter(p) {
    const v = p.veh; R.ride = { kind: p.kind, pad: p, mesh: v, pos: v.position, yaw: v.rotation.y, alt: 0, vx: 0, vz: 0, spin: 0, climb: 0 };
    C.seatMe(v, p.kind === 'heli' ? [0.35, 1.05, 0.55] : [0, 0.42, -2.6]);
    document.body.classList.add('riding', 'ride-' + p.kind); sound(true, p.kind);
    toast(p.kind === 'heli' ? '🚁 ⬆ അമർത്തി പൊങ്ങാം. വട്ടം കൊണ്ട് പറക്കാം, ⬇ കൊണ്ട് ഇറങ്ങാം' : '🛶 വട്ടം കൊണ്ട് തോണി ഓടിക്കാം. കരയ്ക്കടുത്ത് ഇറങ്ങാം');
  }
  function canExit() { const r = R.ride; if (!r) return false; if (r.kind === 'heli') return r.alt < 0.35 && !W.inRiver(r.pos.x, r.pos.z, 0.5); return !!bankPoint(); }
  function bankPoint(r = R.ride) { if (!r) return null; for (let a = 0; a < 6.28; a += 0.4) for (const d of [2, 3, 4.5]) { const x = r.pos.x + Math.cos(a) * d, z = r.pos.z + Math.sin(a) * d; if (!W.inRiver(x, z, 0.6)) return { x, z }; } return null; }
  function exit() {
    const r = R.ride; if (!r || !canExit()) return;
    let out; if (r.kind === 'heli') out = { x: r.pos.x + Math.cos(r.yaw) * 2.4, z: r.pos.z - Math.sin(r.yaw) * 2.4 }; else out = bankPoint(r);
    R.ride = null; sound(false); document.body.classList.remove('riding', 'ride-heli', 'ride-boat');
    C.unseatMe(out.x, out.z, r.yaw);
    if (r.kind === 'heli') { r.mesh.userData.rotor.rotation.y = 0; }
  }
  // the helicopter flies back to its pad by itself if left far away, so the next player finds it
  function step(dt, ix, iy, t, camYaw, up, down) {
    const r = R.ride; if (!r) return;
    const camF = V(-Math.sin(camYaw), 0, -Math.cos(camYaw)), camR = V(-camF.z, 0, camF.x);
    const len = Math.min(1, Math.hypot(ix, iy)); const dir = len > 0.05 ? camF.multiplyScalar(iy).add(camR.multiplyScalar(ix)).normalize() : null;
    if (r.kind === 'heli') {
      const u = r.mesh.userData; r.spin = Math.min(1, r.spin + dt * 0.5); u.rotor.rotation.y += dt * 30 * r.spin; u.tail.rotation.x += dt * 45 * r.spin; u.disc.material.opacity = r.spin * 0.18;
      r.climb += ((up ? 1 : 0) - (down ? 1 : 0) - r.climb) * Math.min(1, dt * 3);
      let floor = 0; for (const c of W.nearColliders(r.pos.x, r.pos.z)) { if (Math.abs(r.pos.x - c.x) < c.hw + 2.5 && Math.abs(r.pos.z - c.z) < c.hd + 2.5) floor = Math.max(floor, c.h + 0.5); }
      if (r.spin > 0.6) r.alt = clamp(r.alt + r.climb * dt * 9, floor, 140); else r.alt = Math.max(r.alt, floor);
      const air = r.alt > 1.2, max = air ? 26 : 0; const tv = dir && air ? dir.clone().multiplyScalar(max * len) : V(0, 0, 0);
      r.vx += (tv.x - r.vx) * Math.min(1, dt * 1.4); r.vz += (tv.z - r.vz) * Math.min(1, dt * 1.4);
      r.pos.x += r.vx * dt; r.pos.z += r.vz * dt; const b = W.bounds; if (b) { r.pos.x = clamp(r.pos.x, b.minX - 300, b.maxX + 300); r.pos.z = clamp(r.pos.z, b.minZ - 300, b.maxZ + 300); }
      const sp = Math.hypot(r.vx, r.vz); if (sp > 1) r.yaw = lerpA(r.yaw, Math.atan2(r.vx, r.vz), Math.min(1, dt * 1.6));
      r.pos.y = r.alt + (air ? Math.sin(t * 1.7) * 0.15 : 0); r.mesh.rotation.y = r.yaw;
      // nose dips into the way it flies, rolls into turns
      const fwd = r.vx * Math.sin(r.yaw) + r.vz * Math.cos(r.yaw), side = r.vx * Math.cos(r.yaw) - r.vz * Math.sin(r.yaw);
      u.body.rotation.x += (clamp(fwd / 26, -1, 1) * 0.22 - u.body.rotation.x) * Math.min(1, dt * 3); u.body.rotation.z += (clamp(-side / 26, -1, 1) * 0.25 - u.body.rotation.z) * Math.min(1, dt * 3);
      if (snd) { snd.lfo.frequency.value = 9 + r.spin * 5 + sp * 0.06; snd.o.frequency.value = 40 + r.spin * 12 + sp * 0.3; }
    } else {
      const u = r.mesh.userData; const max = 9; const tv = dir ? dir.clone().multiplyScalar(max * len) : V(0, 0, 0);
      r.vx += (tv.x - r.vx) * Math.min(1, dt * 0.9); r.vz += (tv.z - r.vz) * Math.min(1, dt * 0.9);
      const nx = r.pos.x + r.vx * dt, nz = r.pos.z + r.vz * dt;
      if (W.inRiver(nx, nz, -1.0)) { r.pos.x = nx; r.pos.z = nz; } else { r.vx *= -0.3; r.vz *= -0.3; }
      const sp = Math.hypot(r.vx, r.vz); if (sp > 0.4) r.yaw = lerpA(r.yaw, Math.atan2(r.vx, r.vz), Math.min(1, dt * 1.2));
      r.pos.y = Math.sin(t * 1.9) * 0.05 - 0.05; r.mesh.rotation.y = r.yaw; u.body.rotation.z = Math.sin(t * 1.3) * 0.03; u.body.rotation.x = -clamp(sp / max, 0, 1) * 0.06;
      u.prop.rotation.z += dt * (8 + sp * 6); u.mot.rotation.y = 0;
      if (snd) { snd.o.frequency.value = 60 + sp * 9; snd.gn.gain.value = 0.04 + sp * 0.006; }
      waterWake(r, dt, sp);
    }
  }
  // a little white wake behind a moving boat
  const wakes = []; const wakeMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthWrite: false });
  const wakeGeo = new THREE.RingGeometry(0.3, 0.55, 18); wakeGeo.rotateX(-Math.PI / 2);
  let wakeT = 0;
  function waterWake(r, dt, sp) {
    wakeT -= dt; if (sp > 1.5 && wakeT <= 0) { wakeT = 0.18; const m = new THREE.Mesh(wakeGeo, wakeMat.clone()); m.position.set(r.pos.x - Math.sin(r.yaw) * 3.4, 0.06, r.pos.z - Math.cos(r.yaw) * 3.4); scene.add(m); wakes.push({ m, t: 0 }); }
    for (let i = wakes.length - 1; i >= 0; i--) { const w = wakes[i]; w.t += dt; w.m.scale.setScalar(1 + w.t * 3); w.m.material.opacity = 0.5 * (1 - w.t / 1.6); if (w.t > 1.6) { scene.remove(w.m); wakes.splice(i, 1); } }
  }
  // when nobody rides them, the helicopter's rotor slows to a stop and a far-off ride returns home
  function idle(dt) {
    for (const p of R.pads) { if (R.ride?.pad === p) continue; const u = p.veh.userData; if (p.kind === 'heli') { if (p.veh.position.y > 0.01) p.veh.position.y = Math.max(0, p.veh.position.y - dt * 4); u.rotor.rotation.y += dt * 4 * Math.max(0, (u.left = Math.max(0, (u.left ?? 0) - dt))); u.disc.material.opacity = 0; u.body.rotation.x *= 0.95; u.body.rotation.z *= 0.95; } if (p.kind === 'heli' && p.veh.userData.sock) { } }
    const sk = R.pads.find(p => p.kind === 'heli')?.mesh.userData.sock; if (sk) sk.rotation.y = Math.sin(performance.now() / 900) * 0.25;
  }
  function home() { // take a ride back to its pad when its player leaves town or quits
    for (const p of R.pads) { if (R.ride?.pad === p) continue; const h = p.home; const v = p.veh; if (Math.hypot(v.position.x - h.x, v.position.z - h.z) > 1) { if (p.kind === 'heli' && Math.hypot(me.pos.x - v.position.x, me.pos.z - v.position.z) > 30) { v.position.set(h.x, 0, h.z); } if (p.kind === 'boat' && Math.hypot(me.pos.x - v.position.x, me.pos.z - v.position.z) > 30) { v.position.set(h.x, 0, h.z); v.rotation.y = h.yaw; } } }
  }
  const iv = setInterval(home, 20000);

  // ---- other players' rides ----
  function remote(r, rd) {
    const key = rd ? rd.t : ''; if (key !== (r.rideKey || '')) {
      if (r.rideMesh) { r.group.remove(r.rideMesh); r.rideMesh = null; }
      r.rideKey = key; if (!rd) r.group.position.y = 0; if (rd && (rd.t === 'heli' || rd.t === 'boat')) { r.rideMesh = rd.t === 'heli' ? makeHeli() : makeThoni(); r.group.add(r.rideMesh); }
    }
    r.rideAlt = rd ? +rd.a || 0 : 0;
  }
  function remoteStep(r, dt) {
    if (!r.rideMesh) return; const u = r.rideMesh.userData; r.group.position.y += ((r.rideKey === 'heli' ? r.rideAlt : -0.05) - r.group.position.y) * Math.min(1, dt * 6);
    if (u.rotor) { u.rotor.rotation.y += dt * 30; u.tail.rotation.x += dt * 45; u.disc.material.opacity = 0.18; } if (u.prop) u.prop.rotation.z += dt * 12;
    if (r.char) { r.char.position.set(r.rideKey === 'heli' ? 0.35 : 0, r.rideKey === 'heli' ? 1.05 : 0.42, r.rideKey === 'heli' ? 0.55 : -2.6); C.sitPose(r.char); }
  }

  return {
    place, idle, step, enter, exit, canExit, remote, remoteStep,
    stop() { clearInterval(iv); sound(false); },
    // leaving the ride without landing (a jump on the map, another town): you step off where you are, the ride goes home
    forceExit() { const r = R.ride; if (!r) return; R.ride = null; sound(false); document.body.classList.remove('riding', 'ride-heli', 'ride-boat'); const h = r.pad.home; r.mesh.position.set(h.x, 0, h.z); if (h.yaw != null) r.mesh.rotation.y = h.yaw; r.mesh.userData.body.rotation.set(0, 0, 0); let x = r.pos.x, z = r.pos.z; if (r.kind === 'boat') { const b = bankPoint(r); if (b) { x = b.x; z = b.z; } } C.unseatMe(x, z, r.yaw); },
    active: () => !!R.ride,
    kind: () => R.ride?.kind,
    get ride() { return R.ride; },
    prompt() { const p = nearPad(); return p ? [p.kind === 'heli' ? '🚁 ഹെലികോപ്റ്റർ' : '🛶 തോണിയിൽ കയറാം', () => enter(p)] : null; },
    exitPrompt() { const r = R.ride; if (!r) return null; if (canExit()) return [r.kind === 'heli' ? '🚁 ഇറങ്ങാം' : '🛶 കരയ്ക്ക് ഇറങ്ങാം', exit]; return null; },
    state() { const r = R.ride; return r ? { t: r.kind, a: +r.alt.toFixed(1) } : null; },
    camTarget() { const r = R.ride; return r ? V(r.pos.x, r.pos.y, r.pos.z) : null; },
    camDist() { const r = R.ride; return !r ? 0 : r.kind === 'heli' ? 13 + Math.min(14, r.alt * 0.12) : 9; },
    xz() { const r = R.ride; return r ? { x: r.pos.x, z: r.pos.z, y: r.yaw } : null; },
  };
}

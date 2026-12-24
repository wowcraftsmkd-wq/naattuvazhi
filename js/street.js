import { lam } from './gfx.js';
// ================= STREET LIFE: people walking, stray dogs, crows =================
// Town people walk along the footpaths (fewer at night, umbrellas in the rain), a few stray dogs wander, sit and bark
// when you pass, and crows peck about in front of the shops, call, and fly off when you come close. All of it moves by the clock, so every phone sees the same street.
// Only what is near you is drawn and animated, so phones stay smooth.

export function initStreet(C) {
  // C: { THREE, scene, W, makeCharacter, normLook, npcLook, animateCharacter, setGear, low, night(), rain(), at(), sfx }
  const { THREE, scene, W } = C;
  const paths = (W.paths || []).filter(p => !p.lane && p.L > 40);
  if (!paths.length) return { update() { } };
  const mains = paths.filter(p => p.main);
  const pickPath = i => (i % 3 !== 2 && mains.length ? mains[i % mains.length] : paths[(i * 7) % paths.length]);
  const point = (path, s, out, dir) => { for (const g of path.segs) { if (s <= g.L) { out.x = g.ax + g.dx * s; out.z = g.az + g.dz * s; dir.x = g.dx; dir.z = g.dz; return; } s -= g.L; } const g = path.segs[path.segs.length - 1]; out.x = g.bx; out.z = g.bz; dir.x = g.dx; dir.z = g.dz; };

  // ---------- people on the footpath ----------
  const NW = C.low ? 12 : 20; const walkers = [];
  for (let i = 0; i < NW; i++) {
    const ch = C.makeCharacter(C.normLook(C.npcLook(i * 3 + 11))); ch.visible = false; scene.add(ch);
    walkers.push({ ch, path: pickPath(i), side: i % 2 ? 1 : -1, speed: 1.05 + (i % 5) * 0.12, off: (i * 0.173) % 1, night: i % 5 < 2, ph: i, um: false, p: { x: 0, z: 0 }, d: { x: 0, z: 0 } });
  }

  // ---------- stray dogs ----------
  const DOGC = ['#8a5a2b', '#2b2b2b', '#c9a26b', '#ffffff', '#6b4a2b', '#a87b4a'];
  function makeDog(col) {
    const g = new THREE.Group(); const m = lam({ color: col, roughness: 0.9 }); const dk = lam({ color: '#222', roughness: 0.8 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.72), m); body.position.y = 0.46; g.add(body);
    const head = new THREE.Group(); head.position.set(0, 0.62, 0.42); g.add(head);
    head.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.24), m)));
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.14), m); snout.position.set(0, -0.04, 0.17); head.add(snout);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.03), dk); nose.position.set(0, -0.01, 0.25); head.add(nose);
    for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 4), m); ear.position.set(s * 0.07, 0.14, -0.02); head.add(ear); }
    const legs = []; for (const [x, z] of [[-0.09, 0.26], [0.09, 0.26], [-0.09, -0.26], [0.09, -0.26]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.36, 0.07), m); l.geometry.translate(0, -0.18, 0); l.position.set(x, 0.38, z); g.add(l); legs.push(l); }
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.28), m); tail.geometry.translate(0, 0, -0.14); tail.position.set(0, 0.55, -0.36); tail.rotation.x = 0.7; g.add(tail);
    g.userData = { legs, tail, head }; return g;
  }
  const dogs = [];
  for (let i = 0; i < (C.low ? 4 : 7); i++) { const mesh = makeDog(DOGC[i % DOGC.length]); mesh.visible = false; scene.add(mesh); dogs.push({ mesh, path: paths[(i * 5 + 3) % paths.length], side: i % 2 ? 1 : -1, off: (i * 0.31) % 1, speed: 0.9 + (i % 3) * 0.3, p: { x: 0, z: 0 }, d: { x: 0, z: 0 }, bark: 0 }); }

  // ---------- crows on the roofs ----------
  const crows = [];
  const crowMat = lam({ color: '#1b1b1f', roughness: 0.6 }), beakMat = lam({ color: '#333' });
  const roofs = (W.shops || []).filter((s, i) => i % 9 === 4).slice(0, C.low ? 8 : 16);
  for (const s of roofs) {
    const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), crowMat); body.scale.set(0.8, 0.8, 1.4); g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), crowMat); head.position.set(0, 0.1, 0.2); g.add(head);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 5), beakMat); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.09, 0.32); g.add(beak);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.18), crowMat); tail.position.set(0, -0.02, -0.26); tail.rotation.x = -0.3; g.add(tail);
    // crows pecking about on the footpath in front of the shops
    const hx = s.x + (Math.random() - 0.5) * 3, hz = s.z + (Math.random() - 0.5) * 3; g.position.set(hx, 0.14, hz); g.rotation.y = Math.random() * 6; g.visible = false; scene.add(g);
    crows.push({ g, head, hx, hz, hop: Math.random() * 5, call: 5 + Math.random() * 20, fly: 0, away: 0 });
  }

  // ---------- each frame: move what's near ----------
  const NEAR = 95;
  function update(dt, t) {
    const me = C.at(), T = Date.now() / 1000, night = C.night(), rain = C.rain();
    for (const w of walkers) {
      const L = w.path.L; let s = (T * w.speed + w.off * 2 * L) % (2 * L), back = false; if (s > L) { s = 2 * L - s; back = true; }
      point(w.path, s, w.p, w.d); if (back) { w.d.x = -w.d.x; w.d.z = -w.d.z; }
      const off = w.path.hw + 1.1; const x = w.p.x + w.d.z * off * w.side, z = w.p.z - w.d.x * off * w.side;
      const show = Math.hypot(x - me.x, z - me.z) < NEAR && (!night || w.night) && w.ph % 23 / 23 < 0.3 + 0.75 * (C.share?.() ?? 1); // fewer people out in the slow noon and late night
      w.ch.visible = show; if (!show) continue;
      w.ch.position.set(x, 0, z); w.ch.rotation.y = Math.atan2(w.d.x, w.d.z);
      C.animateCharacter(w.ch, T * w.speed * 5.2 + w.ph, 0.7, false);
      const um = rain > 0.3; if (um !== w.um) { w.um = um; C.setGear?.(w.ch, { umbrella: um }); }
    }
    for (const d of dogs) {
      const L = d.path.L; const cyc = (T * 0.11 + d.off * 7) % 1; const resting = cyc > 0.62; // dogs stop and lie about for a while
      let s = (Math.floor(T * 0.11 + d.off * 7) * 37.3 % L + (resting ? 0.62 : cyc) * 60) % L;
      point(d.path, s, d.p, d.d); const off = d.path.hw + 2.2; const x = d.p.x + d.d.z * off * d.side, z = d.p.z - d.d.x * off * d.side;
      const dist = Math.hypot(x - me.x, z - me.z); const show = dist < NEAR; d.mesh.visible = show; if (!show) continue;
      d.mesh.position.set(x, 0, z); d.mesh.rotation.y = Math.atan2(d.d.x, d.d.z);
      const u = d.mesh.userData, k = resting ? 0 : Math.sin(t * 11 + d.off * 9);
      u.legs.forEach((l, i) => l.rotation.x = (i % 3 === 0 ? 1 : -1) * k * 0.5);
      u.tail.rotation.y = Math.sin(t * (resting ? 3 : 8)) * 0.5; u.head.rotation.y = resting ? Math.sin(t * 0.7 + d.off) * 0.6 : 0;
      d.mesh.position.y = resting ? -0.16 : Math.abs(k) * 0.02;
      d.bark -= dt; if (dist < 7 && d.bark <= 0) { d.bark = 8 + Math.random() * 12; if (Math.random() < 0.6) C.sfx.bark?.(Math.max(0.2, 1 - dist / 9)); }
    }
    for (const c of crows) {
      const dist = Math.hypot(c.hx - me.x, c.hz - me.z);
      if (c.away > 0) { c.away -= dt; if (c.away <= 0) { c.g.position.set(c.hx, 0.14, c.hz); c.fly = 0; } }
      const show = dist < NEAR && !night && c.away <= 0 || c.fly > 0; c.g.visible = show; if (!show) continue;
      if (c.fly > 0) { c.fly += dt; c.g.position.y += dt * 4; c.g.translateZ(dt * 7); if (c.fly > 2.5) { c.fly = 0; c.away = 25 + Math.random() * 20; c.g.visible = false; } continue; }
      if (dist < 4) { c.fly = 0.01; C.sfx.caw?.(0.7); continue; } // too close: off it flies
      c.head.position.y = 0.1 - Math.max(0, Math.sin(t * 5 + c.hx)) * 0.07; // pecking
      c.hop -= dt; if (c.hop <= 0) { c.hop = 1.5 + Math.random() * 4; c.g.rotation.y += (Math.random() - 0.5) * 2.4; c.g.translateZ(0.25); }
      c.call -= dt; if (c.call <= 0) { c.call = 15 + Math.random() * 30; C.sfx.caw?.(Math.max(0.15, 0.6 - dist / 120)); }
    }
  }
  return { update, walkers, dogs, crows };
}

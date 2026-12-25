// ആമിയും കിട്ടുവും: കാട്ടുവഴി — drawing: Aami, Kittu, the people of Mannarkkad, birds, buses, shops, the river.
// Everything is drawn in code in a warm storybook style (soft ink outline, flat colours, a little shading),
// so nothing extra downloads. Units: 1 = one hundredth of the screen height; a character's feet are at (0, 0).

export const INK = '#3a2418';
const TAU = Math.PI * 2;

export function rrp(g, x, y, w, h, r) { r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function ell(g, x, y, rx, ry, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); }
function fs(g, fill, stroke = true) { g.fillStyle = fill; g.fill(); if (stroke) g.stroke(); }
function limb(g, x, y, ang, len, w, col, foot) {
  g.save(); g.translate(x, y); g.rotate(ang); rrp(g, -w / 2, -w * 0.2, w, len + w * 0.2, w / 2); fs(g, col); if (foot) foot(len); g.restore();
}
function shade(g, path, col = 'rgba(80,30,10,0.12)') { g.save(); path(); g.clip(); g.fillStyle = col; g.fillRect(-50, -60, 100, 120); g.restore(); }

// ---------------------------------------------------------------- Aami
// o: { t, ph (walk phase), moving, dir (1 right, -1 left), blink (0..1), mood: 'happy'|'worry'|'wow'|'calm', talk, umbrella, wet }
export function drawAami(g, o) {
  const t = o.t || 0, ph = o.ph || 0, mv = o.moving ? 1 : 0;
  const bob = mv ? Math.abs(Math.sin(ph)) * 0.45 : Math.sin(t * 2) * 0.12;
  const sw = mv ? Math.sin(ph) * 0.55 : 0;
  g.save(); g.scale(o.dir || 1, 1); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.26;
  // shadow
  g.save(); g.globalAlpha = 0.18; ell(g, 0, 0.1, 4.2, 0.8); g.fillStyle = '#000'; g.fill(); g.restore();
  g.translate(0, -bob);
  const SK = '#c4855a', SK2 = '#a86a42', HAIR = '#2a1810', PINK = '#ea4f8c', PINK2 = '#c93b73', GOLD = '#f0b93a', ORANGE = '#f3872b', ORANGE2 = '#d96a1a';
  const shoe = len => { g.fillStyle = '#fff'; rrp(g, -0.62, len - 1.45, 1.24, 1.0, 0.4); g.fill(); ell(g, 0.45, len + 0.15, 1.25, 0.66); fs(g, '#f06a5c'); g.beginPath(); g.moveTo(-0.7, len + 0.55); g.lineTo(1.6, len + 0.55); g.strokeStyle = '#fff'; g.lineWidth = 0.32; g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.26; };
  // far braid
  braid(g, -4.6, -18.6, -5.3, -11.2, t, mv, HAIR);
  // far leg and arm
  limb(g, -0.75, -4.4, sw, 3.9, 1.25, SK2, shoe);
  limb(g, -2.05, -13.6, -sw * 0.9 + 0.12, 4.6, 1.05, SK2, len => { ell(g, 0, len + 0.2, 0.75, 0.7); fs(g, SK2); });
  // skirt
  const flare = mv ? Math.sin(ph * 2) * 0.25 : Math.sin(t * 1.6) * 0.08;
  const skirt = () => { g.beginPath(); g.moveTo(-2.25, -10.2); g.lineTo(2.25, -10.2); g.quadraticCurveTo(3.6 + flare, -7, 4.4 + flare, -4.1); g.quadraticCurveTo(0, -3.2, -4.4 + flare, -4.1); g.quadraticCurveTo(-3.6 + flare, -7, -2.25, -10.2); g.closePath(); };
  skirt(); fs(g, ORANGE); shade(g, skirt, 'rgba(150,50,0,0.0)');
  g.save(); skirt(); g.clip(); g.fillStyle = ORANGE2; g.globalAlpha = 0.35; g.fillRect(1.2, -11, 4, 8); g.globalAlpha = 1;
  // gold border with a small diamond pattern
  g.fillStyle = GOLD; g.beginPath(); g.moveTo(-5, -5.3); g.quadraticCurveTo(0, -4.3, 5, -5.3); g.lineTo(5, -3); g.lineTo(-5, -3); g.closePath(); g.fill();
  g.fillStyle = '#c8861a'; for (let x = -4; x <= 4; x += 1.1) { g.beginPath(); g.moveTo(x, -4.75); g.lineTo(x + 0.35, -4.4); g.lineTo(x, -4.05); g.lineTo(x - 0.35, -4.4); g.closePath(); g.fill(); }
  g.restore(); skirt(); g.stroke();
  // near leg
  limb(g, 0.85, -4.4, -sw, 3.9, 1.25, SK, shoe);
  // top
  const top = () => { g.beginPath(); g.moveTo(-2.4, -14.9); g.quadraticCurveTo(0, -15.6, 2.4, -14.9); g.quadraticCurveTo(2.9, -12, 2.45, -9.6); g.quadraticCurveTo(0, -9.1, -2.45, -9.6); g.quadraticCurveTo(-2.9, -12, -2.4, -14.9); g.closePath(); };
  top(); fs(g, PINK); g.save(); top(); g.clip(); g.fillStyle = PINK2; g.globalAlpha = 0.4; g.fillRect(1, -16, 3, 7); g.globalAlpha = 1;
  g.strokeStyle = GOLD; g.lineWidth = 0.42; g.beginPath(); g.arc(0, -15.4, 1.35, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.beginPath(); g.moveTo(-2.6, -10.1); g.quadraticCurveTo(0, -9.6, 2.6, -10.1); g.stroke();
  g.fillStyle = GOLD; for (let i = 0; i < 3; i++) { ell(g, -0.9 + i * 0.9, -12.6, 0.22, 0.22); g.fill(); }
  g.restore(); g.strokeStyle = INK; g.lineWidth = 0.26; top(); g.stroke();
  // bag strap and woven bag
  g.strokeStyle = '#8a5a2b'; g.lineWidth = 0.55; g.beginPath(); g.moveTo(1.9, -14.8); g.lineTo(-2.2, -9.2); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.26;
  const bag = () => rrp(g, -4.3, -10.1, 3.3, 3.0, 0.6);
  bag(); fs(g, '#cfa86a'); g.save(); bag(); g.clip(); g.strokeStyle = 'rgba(120,80,30,0.45)'; g.lineWidth = 0.14; for (let i = -6; i < 3; i += 0.55) { g.beginPath(); g.moveTo(i, -10.2); g.lineTo(i + 3.2, -7); g.stroke(); g.beginPath(); g.moveTo(i + 3.2, -10.2); g.lineTo(i, -7); g.stroke(); } g.restore();
  g.beginPath(); g.moveTo(-4.3, -9.0); g.lineTo(-1, -9.0); g.strokeStyle = INK; g.stroke(); rrp(g, -2.95, -9.25, 0.7, 0.6, 0.15); fs(g, '#8a5a2b');
  // near arm (with an umbrella or a wave)
  if (o.umbrella) {
    limb(g, 2.05, -13.7, -1.9, 4.2, 1.05, SK, len => { ell(g, 0, len + 0.2, 0.75, 0.7); fs(g, SK); });
  } else {
    const wave = o.wave ? Math.PI * 1.0 + Math.sin(t * 9) * 0.35 : 0;
    limb(g, 2.05, -13.7, (o.wave ? -wave : sw * 0.9 - 0.12), 4.6, 1.05, SK, len => { ell(g, 0, len + 0.2, 0.75, 0.7); fs(g, SK); g.strokeStyle = GOLD; g.lineWidth = 0.35; g.beginPath(); g.moveTo(-0.6, len - 0.8); g.lineTo(0.6, len - 0.8); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.26; });
  }
  // sleeves
  ell(g, -2.15, -14.0, 1.0, 1.15, 0.3); fs(g, PINK2); ell(g, 2.15, -14.0, 1.0, 1.15, -0.3); fs(g, PINK);
  // neck
  rrp(g, -0.7, -16.4, 1.4, 1.6, 0.4); fs(g, SK2, false);
  // ---- head
  const hx = 0.35, hy = -20.6, tilt = o.mood === 'worry' ? -0.06 : Math.sin(t * 1.3) * 0.03;
  g.save(); g.translate(hx, hy); g.rotate(tilt);
  ell(g, -0.2, -0.4, 5.75, 5.85); fs(g, HAIR);
  // face
  const face = () => { g.beginPath(); g.moveTo(-4.1, -1.6); g.quadraticCurveTo(-4.3, 3.5, 0.6, 4.7); g.quadraticCurveTo(4.9, 3.6, 4.6, -1.2); g.quadraticCurveTo(4.2, -4.4, 0.4, -4.3); g.quadraticCurveTo(-3.8, -4.2, -4.1, -1.6); g.closePath(); };
  face(); fs(g, SK); g.save(); face(); g.clip(); g.fillStyle = 'rgba(120,50,20,0.13)'; ell(g, -3.2, 1.5, 2.2, 4); g.fill(); g.restore();
  // ears and little gold bells
  ell(g, -4.15, 0.4, 0.75, 1.05); fs(g, SK2); g.fillStyle = GOLD; g.beginPath(); g.moveTo(-4.15, 1.4); g.lineTo(-4.75, 2.6); g.lineTo(-3.55, 2.6); g.closePath(); g.fill(); g.stroke();
  // fringe with a side parting
  g.beginPath(); g.moveTo(-4.6, 0.4); g.quadraticCurveTo(-5, -5.2, 0.2, -5.6); g.quadraticCurveTo(5.2, -5.4, 4.9, -0.2); g.quadraticCurveTo(3.4, -3.4, 0.9, -3.2); g.quadraticCurveTo(1.4, -2.2, 0.8, -1.6); g.quadraticCurveTo(-0.6, -3.4, -2.6, -2.6); g.quadraticCurveTo(-3.8, -1.6, -4.6, 0.4); g.closePath(); fs(g, HAIR);
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 0.35; g.beginPath(); g.arc(0, -1, 4.6, -2.4, -1.4); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.26;
  // jasmine flower
  flower(g, -2.8, -4.4, 1.25, t);
  // eyes
  const bl = o.blink || 0, mood = o.mood || 'happy';
  eye(g, -1.15, 0.35, bl, mood, o.look || 0.35); eye(g, 2.35, 0.35, bl, mood, o.look || 0.35);
  // brows
  g.lineWidth = 0.3; g.beginPath();
  if (mood === 'worry') { g.moveTo(-2.1, -1.5); g.lineTo(-0.3, -1.95); g.moveTo(1.5, -1.95); g.lineTo(3.3, -1.5); }
  else { g.moveTo(-2.1, -1.75); g.quadraticCurveTo(-1.2, -2.3, -0.3, -1.85); g.moveTo(1.5, -1.85); g.quadraticCurveTo(2.4, -2.3, 3.3, -1.75); }
  g.stroke(); g.lineWidth = 0.26;
  // bindi, nose, blush, mouth
  ell(g, 0.65, -2.55, 0.33, 0.33); g.fillStyle = '#d8262b'; g.fill();
  g.beginPath(); g.moveTo(0.75, 1.5); g.quadraticCurveTo(1.15, 2.1, 0.7, 2.3); g.strokeStyle = SK2; g.stroke(); g.strokeStyle = INK;
  g.fillStyle = 'rgba(240,110,110,0.35)'; ell(g, -2.0, 2.2, 0.9, 0.5); g.fill(); ell(g, 3.4, 2.2, 0.8, 0.5); g.fill();
  const open = o.talk ? (0.35 + Math.abs(Math.sin(t * 13)) * 0.55) : (mood === 'wow' ? 0.8 : mood === 'worry' ? 0.12 : 0.5);
  if (mood === 'worry' && !o.talk) { g.beginPath(); g.moveTo(-0.1, 3.4); g.quadraticCurveTo(0.8, 2.9, 1.7, 3.4); g.stroke(); }
  else if (mood === 'wow' && !o.talk) { ell(g, 0.8, 3.2, 0.55, 0.7); fs(g, '#7a2b2b'); }
  else { g.beginPath(); g.moveTo(-0.5, 2.9); g.quadraticCurveTo(0.8, 2.9 + open * 2, 2.1, 2.9); g.quadraticCurveTo(0.8, 3.2, -0.5, 2.9); g.closePath(); fs(g, '#8a2e2e'); g.save(); g.clip(); ell(g, 0.8, 3.4 + open * 1.3, 0.8, 0.5); g.fillStyle = '#e8737a'; g.fill(); g.restore(); }
  // near braid
  g.restore();
  braid(g, 4.9 + hx, -18.6, 5.4 + hx, -11.4, t + 0.6, mv, HAIR);
  if (o.wet) { g.fillStyle = 'rgba(160,210,255,0.8)'; for (let i = 0; i < 3; i++) { const yy = ((t * 6 + i * 2.3) % 7); ell(g, -3 + i * 3, -26 + yy * 3, 0.2, 0.35); g.fill(); } }
  g.restore();
  if (o.umbrella) drawUmbrella(g, (o.dir || 1) * 5.8, -bob - 2, t);
}
function braid(g, x0, y0, x1, y1, t, mv, col) {
  const n = 5; const swy = Math.sin(t * (mv ? 7 : 1.8)) * (mv ? 0.45 : 0.15);
  for (let i = 0; i < n; i++) { const k = i / (n - 1); const x = x0 + (x1 - x0) * k + swy * k * k * 2, y = y0 + (y1 - y0) * k; ell(g, x, y, 1.05 - k * 0.2, 1.05); fs(g, col); }
  const ex = x1 + swy * 2, ey = y1 + 1.1; ell(g, ex, ey, 0.75, 0.42); fs(g, '#fff'); flower(g, ex + 0.2, ey + 0.2, 0.75, t);
  g.beginPath(); g.moveTo(ex - 0.5, ey + 0.4); g.lineTo(ex - 0.7, ey + 1.6); g.lineTo(ex + 0.7, ey + 1.6); g.lineTo(ex + 0.5, ey + 0.4); g.closePath(); fs(g, col);
}
function flower(g, x, y, r, t) {
  g.save(); g.translate(x, y); g.rotate(Math.sin(t * 1.2) * 0.08); g.lineWidth = 0.16;
  for (let i = 0; i < 5; i++) { g.save(); g.rotate(i * TAU / 5); ell(g, 0, -r * 0.55, r * 0.36, r * 0.58); fs(g, '#fffdf4'); g.restore(); }
  ell(g, 0, 0, r * 0.25, r * 0.25); g.fillStyle = '#f2c230'; g.fill();
  g.fillStyle = '#5c9a3a'; g.beginPath(); g.ellipse(r * 0.75, r * 0.45, r * 0.5, r * 0.2, 0.6, 0, TAU); g.fill(); g.restore();
}
function eye(g, x, y, bl, mood, look) {
  const h = 1.35 * (1 - bl);
  if (h < 0.2) { g.beginPath(); g.moveTo(x - 0.95, y + 0.2); g.quadraticCurveTo(x, y + 0.65, x + 0.95, y + 0.2); g.stroke(); return; }
  ell(g, x, y, 1.0, h); fs(g, '#fff');
  g.save(); ell(g, x, y, 1.0, h); g.clip();
  ell(g, x + look * 0.4, y + 0.15, 0.82, 0.95); g.fillStyle = '#4a2410'; g.fill();
  ell(g, x + look * 0.4, y + 0.2, 0.46, 0.55); g.fillStyle = '#140804'; g.fill();
  ell(g, x + look * 0.4 + 0.3, y - 0.35, 0.3, 0.3); g.fillStyle = '#fff'; g.fill(); ell(g, x + look * 0.4 - 0.25, y + 0.5, 0.13, 0.13); g.fill();
  g.restore(); ell(g, x, y, 1.0, h); g.stroke();
  g.lineWidth = 0.38; g.beginPath(); g.arc(x, y + 0.15, 1.05, -2.6, -0.5); g.stroke(); g.lineWidth = 0.26;
}
export function drawUmbrella(g, x, y, t) {
  g.save(); g.translate(x, y); g.rotate(Math.sin(t * 1.7) * 0.04); g.lineWidth = 0.26; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(0, -12); g.lineTo(0, -31); g.strokeStyle = '#3a2a22'; g.lineWidth = 0.45; g.stroke(); g.lineWidth = 0.26; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-9, -29); g.quadraticCurveTo(0, -38, 9, -29);
  for (let i = 0; i < 6; i++) { const a = 9 - i * 3; g.quadraticCurveTo(a - 1.5, -30.4, a - 3, -29); }
  g.closePath(); fs(g, '#1d1d24'); g.strokeStyle = 'rgba(255,255,255,0.15)'; for (let i = -6; i <= 6; i += 3) { g.beginPath(); g.moveTo(0, -35.4); g.lineTo(i, -29.3); g.stroke(); }
  g.strokeStyle = INK; g.beginPath(); g.arc(-0.9, -12, 0.9, 0, Math.PI); g.strokeStyle = '#6b3b1c'; g.lineWidth = 0.5; g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- Kittu (Malabar giant squirrel)
// o: { t, ph, moving, dir, blink, mood: 'happy'|'scared'|'eat'|'proud'|'sad', talk, wet, pose: 'stand'|'sit'|'cling' }
export function drawKittu(g, o) {
  const t = o.t || 0, mv = o.moving ? 1 : 0, ph = o.ph || 0;
  const hop = mv ? Math.max(0, Math.sin(ph)) * 1.4 : (o.mood === 'happy' ? Math.max(0, Math.sin(t * 5)) * 0.25 : 0);
  const shake = o.mood === 'scared' ? Math.sin(t * 40) * 0.12 : 0;
  g.save(); g.scale(o.dir || 1, 1); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.22;
  if (o.pose !== 'cling') { g.save(); g.globalAlpha = 0.16; ell(g, 0, 0.1, 3.2, 0.6); g.fillStyle = '#000'; g.fill(); g.restore(); }
  g.translate(shake, -hop);
  const RED = '#a8442a', DARK = '#6e2a19', CREAM = '#f4dcae', TAIL = '#b9572f', TAIL2 = '#e9a86a';
  const wet = o.wet ? 0.82 : 1;
  // tail: big S, sways
  const sway = Math.sin(t * 2.2) * 0.12 + (mv ? Math.sin(ph) * 0.2 : 0);
  g.save(); g.translate(-2.2, -2.2); g.rotate(sway); g.scale(wet, 1);
  const tail = () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-5, 1, -8.5, -3, -7.5, -8); g.bezierCurveTo(-6.8, -12, -2.5, -14.5, -1.2, -11.6); g.bezierCurveTo(-0.3, -9.8, -2.6, -9.2, -3.2, -10.2); g.bezierCurveTo(-4.6, -7.2, -3.4, -4.2, 1.2, -1.8); g.closePath(); };
  tail(); fs(g, TAIL); g.save(); tail(); g.clip(); g.fillStyle = TAIL2; g.globalAlpha = 0.65; ell(g, -6.2, -7.5, 1.6, 4.5, -0.3); g.fill(); g.restore(); tail(); g.stroke();
  g.restore();
  // feet
  ell(g, -1.2, -0.3, 1.25, 0.55); fs(g, DARK); ell(g, 1.4, -0.3, 1.25, 0.55); fs(g, DARK);
  // body
  const body = () => { g.beginPath(); g.moveTo(-2.6, -0.6); g.quadraticCurveTo(-3.6, -4.8, -1.8, -7.6); g.quadraticCurveTo(0.2, -8.6, 2.0, -7.6); g.quadraticCurveTo(3.5, -4.6, 2.7, -0.6); g.quadraticCurveTo(0, 0.2, -2.6, -0.6); g.closePath(); };
  body(); fs(g, RED); g.save(); body(); g.clip(); ell(g, 0.5, -3.4, 1.9, 3.3); g.fillStyle = CREAM; g.fill(); g.restore(); body(); g.stroke();
  // arms (one waves when happy), green bead wristband on the near one
  const wave = o.wave ? Math.sin(t * 10) * 0.5 - 1.6 : (o.mood === 'eat' ? -1.9 : -0.4);
  limb(g, -1.6, -6.4, 0.5, 2.4, 0.85, DARK);
  g.save(); g.translate(1.9, -6.3); g.rotate(wave); rrp(g, -0.42, 0, 0.85, 2.5, 0.42); fs(g, DARK);
  g.fillStyle = '#4caf50'; for (let i = -1; i <= 1; i++) { ell(g, i * 0.38, 1.6, 0.22, 0.22); g.fill(); } g.restore();
  if (o.mood === 'eat') { ell(g, 1.4, -8.4, 1.0, 0.75); fs(g, '#f6d36a'); }
  // head
  g.save(); g.translate(0.4, -10.4); g.rotate(Math.sin(t * 1.7) * 0.05 + (o.mood === 'proud' ? -0.15 : 0));
  // ears with tufts
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 1.3 - 0.4, -2.4); g.lineTo(s * 2.3 + 0.2, -5.6); g.lineTo(s * 2.6 + 0.6, -2.1); g.closePath(); fs(g, DARK); g.beginPath(); g.moveTo(s * 2.3 + 0.2, -5.6); g.lineTo(s * 2.0, -6.5); g.lineTo(s * 2.7, -5.4); g.strokeStyle = DARK; g.stroke(); g.strokeStyle = INK; }
  ell(g, 0, 0, 3.6, 3.2); fs(g, RED);
  g.save(); ell(g, 0, 0, 3.6, 3.2); g.clip(); ell(g, 0.4, 1.8, 2.8, 2.1); g.fillStyle = CREAM; g.fill(); ell(g, 0, -2.4, 2.6, 1.2); g.fillStyle = DARK; g.globalAlpha = 0.55; g.fill(); g.restore();
  ell(g, 0, 0, 3.6, 3.2); g.stroke();
  const bl = o.blink || 0, sc = o.mood === 'scared';
  for (const ex of [-1.25, 1.55]) { const h = (sc ? 1.25 : 1.05) * (1 - bl); if (h < 0.2) { g.beginPath(); g.moveTo(ex - 0.7, 0); g.quadraticCurveTo(ex, 0.4, ex + 0.7, 0); g.stroke(); continue; } ell(g, ex, -0.1, 0.85, h); fs(g, '#fff'); ell(g, ex + 0.2, 0.05, 0.55, Math.min(h, 0.7)); g.fillStyle = '#1a0c06'; g.fill(); ell(g, ex + 0.38, -0.25, 0.2, 0.2); g.fillStyle = '#fff'; g.fill(); }
  ell(g, 0.35, 1.25, 0.45, 0.32); g.fillStyle = '#e88a9a'; g.fill(); g.stroke();
  const open = o.talk ? Math.abs(Math.sin(t * 15)) : (o.mood === 'scared' ? 0.7 : 0.3);
  g.beginPath(); g.moveTo(-0.5, 1.9); g.quadraticCurveTo(0.35, 2.3 + open * 1.2, 1.2, 1.9); g.stroke();
  g.fillStyle = '#fff'; rrp(g, -0.05, 2.0, 0.42, 0.65 + open * 0.2, 0.1); g.fill(); g.stroke(); rrp(g, 0.37, 2.0, 0.42, 0.65 + open * 0.2, 0.1); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(60,30,20,0.55)'; g.lineWidth = 0.1; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(0.35 + s * 1.2, 1.3 + i * 0.3); g.lineTo(0.35 + s * 3.4, 0.9 + i * 0.6); g.stroke(); }
  g.restore();
  if (o.wet) { g.fillStyle = 'rgba(160,210,255,0.85)'; for (let i = 0; i < 3; i++) { const yy = (t * 5 + i * 1.7) % 4; ell(g, -2 + i * 2, -14 + yy * 3, 0.16, 0.3); g.fill(); } }
  g.restore();
}

// ---------------------------------------------------------------- people of the town
// o: { t, dir, skin, shirt, lower ('mundu'|'saree'|'pants'), lowerCol, hair ('short'|'bun'|'grey'|'cap'), stache, towel, tie (head cloth), talk, blink, h (height), wave, sit }
export function drawPerson(g, o) {
  const t = o.t || 0, H = o.h || 31, k = H / 31;
  g.save(); g.scale((o.dir || 1) * k, k); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 0.28;
  g.save(); g.globalAlpha = 0.16; ell(g, 0, 0.1, 4.6, 0.8); g.fillStyle = '#000'; g.fill(); g.restore();
  const SK = o.skin || '#b67a4e', SK2 = shadeCol(SK, -0.15), ph = o.ph || 0, mv = o.moving ? 1 : 0, sw = mv ? Math.sin(ph) * 0.4 : 0;
  g.translate(0, mv ? -Math.abs(Math.sin(ph)) * 0.4 : -Math.sin(t * 1.5) * 0.1);
  const low = o.lower || 'mundu', LC = o.lowerCol || '#f4f1e6';
  // legs and feet
  if (low === 'pants') { limb(g, -0.9, -11, sw, 10.4, 1.7, shadeCol(LC, -0.1)); limb(g, 0.9, -11, -sw, 10.4, 1.7, LC); }
  else { limb(g, -0.9, -4, sw, 3.4, 1.2, SK2); limb(g, 0.9, -4, -sw, 3.4, 1.2, SK); }
  ell(g, -0.6, -0.3, 1.3, 0.55); fs(g, '#5a3a24'); ell(g, 1.3, -0.3, 1.3, 0.55); fs(g, '#5a3a24');
  if (low === 'mundu' || low === 'saree') {
    g.beginPath(); g.moveTo(-3.0, -12.5); g.lineTo(3.0, -12.5); g.quadraticCurveTo(3.4, -7, 3.3, -3.4); g.lineTo(-3.3, -3.4); g.quadraticCurveTo(-3.4, -7, -3.0, -12.5); g.closePath(); fs(g, LC);
    g.strokeStyle = low === 'saree' ? '#c8302f' : '#d4a82b'; g.lineWidth = 0.55; g.beginPath(); g.moveTo(-3.25, -4.0); g.lineTo(3.25, -4.0); g.stroke(); g.beginPath(); g.moveTo(1.6, -12.4); g.lineTo(2.1, -3.6); g.lineWidth = 0.3; g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.28;
  }
  // body
  const sh = o.shirt || '#5a8fd0';
  const torso = () => { g.beginPath(); g.moveTo(-3.2, -21); g.quadraticCurveTo(0, -22, 3.2, -21); g.quadraticCurveTo(3.7, -16, 3.2, -12); g.quadraticCurveTo(0, -11.4, -3.2, -12); g.quadraticCurveTo(-3.7, -16, -3.2, -21); g.closePath(); };
  torso(); fs(g, sh); g.save(); torso(); g.clip(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(1.4, -23, 3, 12); g.restore();
  if (low === 'saree') { g.beginPath(); g.moveTo(-3.2, -21); g.quadraticCurveTo(0, -17, 3.3, -12.5); g.lineTo(3.4, -14.6); g.quadraticCurveTo(0.6, -18, -1.4, -21.4); g.closePath(); fs(g, shadeCol(LC, -0.08)); g.strokeStyle = '#c8302f'; g.lineWidth = 0.4; g.beginPath(); g.moveTo(-1.4, -21.4); g.quadraticCurveTo(0.6, -18, 3.4, -14.6); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.28; }
  else if (o.shirt) { g.beginPath(); g.moveTo(-1, -21.5); g.lineTo(0, -19.8); g.lineTo(1, -21.5); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 3; i++) { ell(g, 0, -18.6 + i * 2, 0.18, 0.18); g.fill(); } }
  if (o.apron) { rrp(g, -2.6, -18, 5.2, 9, 0.8); fs(g, o.apron); }
  if (o.towel) { g.beginPath(); g.moveTo(-1.4, -21.8); g.quadraticCurveTo(-3.6, -20.6, -3.4, -15); g.lineTo(-2.2, -15.2); g.quadraticCurveTo(-2.2, -19.6, -0.2, -21.4); g.closePath(); fs(g, '#f6f3e8'); g.strokeStyle = '#c8302f'; g.lineWidth = 0.3; g.beginPath(); g.moveTo(-3.4, -15.8); g.lineTo(-2.2, -16); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.28; }
  // arms
  const wv = o.wave ? -2.6 + Math.sin(t * 9) * 0.35 : (o.point ? -1.4 : -sw * 0.8 + 0.08);
  limb(g, -3.1, -20.4, sw * 0.8 + 0.08, 7.2, 1.35, low === 'saree' ? SK : sh, len => { ell(g, 0, len + 0.3, 0.8, 0.8); fs(g, SK); });
  limb(g, 3.1, -20.4, wv, 7.2, 1.35, low === 'saree' ? SK : sh, len => { ell(g, 0, len + 0.3, 0.8, 0.8); fs(g, SK); });
  // head
  rrp(g, -0.9, -23.4, 1.8, 2.2, 0.5); fs(g, SK2, false);
  g.save(); g.translate(0.2, -26.6);
  if (o.hair === 'bun' || o.hair === 'greybun') { ell(g, -2.9, -1.2, 1.6, 1.5); fs(g, o.hair === 'greybun' ? '#9b9590' : '#22140c'); }
  ell(g, 0, 0, 3.3, 3.7); fs(g, SK);
  ell(g, -3.2, 0.4, 0.55, 0.8); fs(g, SK2);
  const HC = o.hair === 'grey' || o.hair === 'greybun' ? '#a7a29c' : '#22140c';
  if (o.hair !== 'bald') { g.beginPath(); g.moveTo(-3.4, 0.6); g.quadraticCurveTo(-3.8, -4.4, 0.2, -4.2); g.quadraticCurveTo(3.8, -4.2, 3.4, -0.6); g.quadraticCurveTo(1.5, -2.8, -1.2, -2.3); g.quadraticCurveTo(-2.6, -1.5, -3.4, 0.6); g.closePath(); fs(g, HC); }
  if (o.tie) { g.beginPath(); g.moveTo(-3.5, -1); g.quadraticCurveTo(0, -4.6, 3.5, -1); g.lineTo(3.4, -2.6); g.quadraticCurveTo(0, -5.4, -3.4, -2.6); g.closePath(); fs(g, o.tie); g.beginPath(); g.moveTo(-3.3, -2); g.lineTo(-4.8, -0.6); g.lineTo(-4.2, -2.6); g.closePath(); fs(g, o.tie); }
  if (o.glasses) { g.lineWidth = 0.22; ell(g, -0.6, -0.2, 0.9, 0.75); g.stroke(); ell(g, 1.8, -0.2, 0.9, 0.75); g.stroke(); g.beginPath(); g.moveTo(0.3, -0.3); g.lineTo(0.9, -0.3); g.stroke(); g.lineWidth = 0.28; }
  const bl = o.blink || 0;
  for (const ex of [-0.6, 1.8]) { if (bl > 0.6) { g.beginPath(); g.moveTo(ex - 0.5, -0.1); g.lineTo(ex + 0.5, -0.1); g.stroke(); } else { ell(g, ex, -0.2, 0.42, 0.55); g.fillStyle = '#1a0c06'; g.fill(); ell(g, ex + 0.14, -0.38, 0.13, 0.13); g.fillStyle = '#fff'; g.fill(); } }
  g.lineWidth = 0.28; g.beginPath(); g.moveTo(-1.2, -1.2); g.lineTo(0, -1.35); g.moveTo(1.2, -1.35); g.lineTo(2.4, -1.2); g.stroke();
  g.beginPath(); g.moveTo(0.7, 0.5); g.quadraticCurveTo(1.0, 1.1, 0.6, 1.3); g.strokeStyle = SK2; g.stroke(); g.strokeStyle = INK;
  if (o.stache) { g.beginPath(); g.moveTo(-0.6, 1.75); g.quadraticCurveTo(0.6, 1.2, 1.8, 1.75); g.quadraticCurveTo(0.6, 2.2, -0.6, 1.75); g.closePath(); fs(g, HC, false); }
  if (o.bindi) { ell(g, 0.6, -1.9, 0.25, 0.25); g.fillStyle = '#c8202a'; g.fill(); }
  const op = o.talk ? Math.abs(Math.sin(t * 12)) * 0.8 : 0.2;
  g.beginPath(); g.moveTo(-0.1, 2.3); g.quadraticCurveTo(0.6, 2.4 + op, 1.3, 2.3); g.stroke();
  g.restore();
  g.restore();
}
export function shadeCol(hex, f) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
  const m = v => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
  return '#' + ((1 << 24) | (m(r) << 16) | (m(gg) << 8) | m(b)).toString(16).slice(1);
}

// ---------------------------------------------------------------- birds
export function drawDrongo(g, t) { // black drongo on a wire, forked tail
  g.save(); g.lineWidth = 0.2; g.strokeStyle = INK; const b = Math.sin(t * 3) * 0.1; g.rotate(b);
  g.beginPath(); g.moveTo(-0.6, 0); g.lineTo(-1.2, 4.2); g.lineTo(-0.5, 3.4); g.lineTo(0.2, 4.4); g.lineTo(0.3, 0); g.closePath(); fs(g, '#111316');
  ell(g, 0, -1.2, 1.2, 1.7, -0.2); fs(g, '#16181c'); ell(g, 0.5, -3, 0.95, 0.9); fs(g, '#16181c');
  ell(g, 0.85, -3.1, 0.22, 0.22); g.fillStyle = '#d23'; g.fill(); g.beginPath(); g.moveTo(1.4, -3); g.lineTo(2.1, -2.8); g.lineTo(1.4, -2.6); g.closePath(); fs(g, '#222'); g.restore();
}
export function drawSunbird(g, t, hover) {
  g.save(); g.lineWidth = 0.15; g.strokeStyle = INK; if (hover) g.translate(0, Math.sin(t * 6) * 0.3);
  ell(g, 0, 0, 1.3, 0.8, -0.3); fs(g, '#3d2a6e'); ell(g, 1.2, -0.7, 0.65, 0.6); fs(g, '#4b2f8c');
  g.save(); ell(g, 0, 0, 1.3, 0.8, -0.3); g.clip(); g.fillStyle = 'rgba(90,200,220,0.6)'; g.fillRect(-1, -1, 2, 0.6); g.restore();
  g.beginPath(); g.moveTo(1.75, -0.7); g.quadraticCurveTo(2.7, -0.6, 3.0, 0.1); g.stroke();
  ell(g, 1.35, -0.8, 0.13, 0.13); g.fillStyle = '#fff'; g.fill();
  const w = hover ? Math.sin(t * 40) * 0.8 : 0; g.beginPath(); g.moveTo(-0.2, -0.5); g.quadraticCurveTo(-1.4, -1.8 - w, -2.2, -0.9); g.lineTo(-0.8, -0.2); g.closePath(); fs(g, '#2c1f52');
  g.beginPath(); g.moveTo(-1.2, 0.3); g.lineTo(-2.3, 0.9); g.lineTo(-1.1, 0.6); g.closePath(); fs(g, '#2c1f52'); g.restore();
}
export function drawKingfisher(g, t, pose) { // pose: 'perch' | 'dive' | 'fish'
  g.save(); g.lineWidth = 0.16; g.strokeStyle = INK;
  if (pose === 'dive') g.rotate(1.2);
  g.beginPath(); g.moveTo(-1.4, 0.4); g.lineTo(-2.6, 1.0); g.lineTo(-1.3, 1.1); g.closePath(); fs(g, '#1e88c7');
  ell(g, 0, 0, 1.7, 1.1, -0.35); fs(g, '#f08a2c'); g.save(); ell(g, 0, 0, 1.7, 1.1, -0.35); g.clip(); g.fillStyle = '#1aa3e0'; g.fillRect(-2, -1.6, 4, 1.4); g.restore(); ell(g, 0, 0, 1.7, 1.1, -0.35); g.stroke();
  ell(g, 1.2, -1.3, 1.0, 0.95); fs(g, '#1aa3e0'); ell(g, 1.5, -1.0, 0.45, 0.25); g.fillStyle = '#f08a2c'; g.fill(); ell(g, 1.0, -0.8, 0.35, 0.22); g.fillStyle = '#fff'; g.fill();
  ell(g, 1.45, -1.5, 0.2, 0.2); g.fillStyle = '#111'; g.fill();
  g.beginPath(); g.moveTo(2.0, -1.5); g.lineTo(4.2, -1.1); g.lineTo(2.0, -0.95); g.closePath(); fs(g, '#2a2a2a');
  if (pose === 'fish') { ell(g, 4.4, -1.0, 0.9, 0.3); fs(g, '#cfd8dc'); }
  if (pose !== 'dive') { g.strokeStyle = '#e65a3a'; g.lineWidth = 0.2; g.beginPath(); g.moveTo(-0.2, 1.0); g.lineTo(-0.3, 1.7); g.moveTo(0.4, 1.0); g.lineTo(0.4, 1.7); g.stroke(); }
  g.restore();
}
export function drawHeron(g, t, seen) { // Indian pond heron, still, streaky brown: easy to miss
  g.save(); g.lineWidth = 0.18; g.strokeStyle = seen ? INK : 'rgba(58,36,24,0.25)';
  g.strokeStyle = seen ? INK : 'rgba(58,36,24,0.3)';
  g.beginPath(); g.moveTo(-0.4, 0); g.lineTo(-0.5, 4.2); g.moveTo(0.4, 0); g.lineTo(0.6, 4.2); g.lineWidth = 0.25; g.stroke(); g.lineWidth = 0.18;
  ell(g, 0, -1.2, 2.2, 1.6, -0.25); fs(g, '#b49a74', true);
  g.save(); ell(g, 0, -1.2, 2.2, 1.6, -0.25); g.clip(); g.strokeStyle = 'rgba(90,60,30,0.5)'; for (let i = -2; i < 3; i++) { g.beginPath(); g.moveTo(i, -3); g.lineTo(i + 0.6, 0.5); g.stroke(); } g.fillStyle = '#f4f0e6'; g.fillRect(-2.4, 0.0, 5, 1); g.restore();
  g.beginPath(); g.moveTo(1.4, -2.2); g.quadraticCurveTo(2.0, -3.2, 1.6, -4.0); g.lineWidth = 0.9; g.strokeStyle = '#b49a74'; g.stroke(); g.lineWidth = 0.18; g.strokeStyle = seen ? INK : 'rgba(58,36,24,0.3)';
  ell(g, 1.8, -4.4, 0.85, 0.75); fs(g, '#a88c64'); ell(g, 2.0, -4.6, 0.15, 0.15); g.fillStyle = '#e8c33a'; g.fill();
  g.beginPath(); g.moveTo(2.5, -4.6); g.lineTo(4.2, -4.3); g.lineTo(2.5, -4.1); g.closePath(); fs(g, '#d9b23a');
  g.restore();
}

// ---------------------------------------------------------------- town: buildings, bus stand, buses, stalls
export function drawSky(g, w, h, top, bot) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
export function hills(g, x0, x1, base, amp, col, seed, step = 6) {
  g.beginPath(); g.moveTo(x0, base + 40);
  for (let x = x0; x <= x1 + step; x += step) { const y = base - amp * (0.55 + 0.45 * Math.sin(x * 0.045 + seed) * Math.sin(x * 0.017 + seed * 2.1)) - amp * 0.25 * Math.sin(x * 0.11 + seed * 3); g.lineTo(x, y); }
  g.lineTo(x1 + step, base + 40); g.closePath(); g.fillStyle = col; g.fill();
}
export function palm(g, x, y, h, t, col = '#3f7d3a') {
  g.save(); g.translate(x, y); g.lineCap = 'round';
  g.strokeStyle = '#7a5a3a'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(h * 0.12, -h * 0.5, h * 0.05, -h); g.stroke();
  g.translate(h * 0.05, -h); const s = Math.sin(t * 0.8) * 0.06;
  for (let i = 0; i < 7; i++) { const a = -Math.PI + (i / 6) * Math.PI + s; g.strokeStyle = col; g.lineWidth = 0.7; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Math.cos(a) * h * 0.25, Math.sin(a) * h * 0.18 - h * 0.08, Math.cos(a) * h * 0.42, Math.sin(a) * h * 0.2 + h * 0.06); g.stroke(); }
  g.fillStyle = '#5a7a2a'; ell(g, 0, 0.4, 0.8, 0.7); g.fill(); g.restore();
}
export function tree(g, x, y, h, col = '#4f8a3c', seed = 1) {
  g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 0.25;
  g.beginPath(); g.moveTo(-0.9, 0); g.quadraticCurveTo(-0.6, -h * 0.4, -0.4, -h * 0.55); g.lineTo(0.5, -h * 0.55); g.quadraticCurveTo(0.7, -h * 0.4, 1.0, 0); g.closePath(); fs(g, '#7b5536');
  const blobs = [[0, -h * 0.75, h * 0.32], [-h * 0.26, -h * 0.6, h * 0.24], [h * 0.26, -h * 0.62, h * 0.25], [-h * 0.1, -h * 0.95, h * 0.22], [h * 0.14, -h * 0.9, h * 0.2]];
  for (const [bx, by, r] of blobs) { ell(g, bx, by, r, r * 0.88); fs(g, col); }
  g.fillStyle = 'rgba(255,255,200,0.14)'; for (const [bx, by, r] of blobs) { ell(g, bx - r * 0.3, by - r * 0.3, r * 0.5, r * 0.4); g.fill(); }
  g.restore();
}
// a Kerala shop building: wall, Mangalore-tile roof or flat terrace, shutters, a sign
export function shop(g, x, y, w, h, o) {
  g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 0.28; g.lineJoin = 'round';
  rrp(g, 0, -h, w, h, 0.4); fs(g, o.wall || '#f1e2c6');
  g.fillStyle = 'rgba(0,0,0,0.07)'; g.fillRect(w * 0.7, -h, w * 0.3, h);
  if (o.roof === 'tile') {
    g.beginPath(); g.moveTo(-1.6, -h + 0.4); g.lineTo(w * 0.5, -h - h * 0.38); g.lineTo(w + 1.6, -h + 0.4); g.closePath(); fs(g, '#b8502c');
    g.save(); g.beginPath(); g.moveTo(-1.6, -h + 0.4); g.lineTo(w * 0.5, -h - h * 0.38); g.lineTo(w + 1.6, -h + 0.4); g.closePath(); g.clip();
    g.strokeStyle = 'rgba(80,20,10,0.35)'; g.lineWidth = 0.18; for (let yy = -h - h * 0.4; yy < -h + 1; yy += 0.9) { g.beginPath(); g.moveTo(-2, yy); g.lineTo(w + 2, yy); g.stroke(); }
    for (let xx = -2; xx < w + 2; xx += 1.1) { g.beginPath(); g.moveTo(xx, -h - h * 0.4); g.lineTo(xx, -h + 1); g.stroke(); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 0.28;
  } else { rrp(g, -0.6, -h - 1.4, w + 1.2, 1.6, 0.3); fs(g, o.trim || '#e8d6b4'); }
  // sunshade
  rrp(g, -0.8, -h * 0.55 - 1, w + 1.6, 1.4, 0.3); fs(g, o.shade || '#5c8f8a');
  // shutters / door
  const sw = (w - 2) / (o.doors || 2);
  for (let i = 0; i < (o.doors || 2); i++) { const dx = 1 + i * sw; rrp(g, dx + 0.3, -h * 0.55 + 1.2, sw - 0.6, h * 0.55 - 1.2, 0.2); fs(g, o.open ? '#3a2a20' : '#9aa3a8'); if (!o.open) { g.strokeStyle = 'rgba(0,0,0,0.18)'; for (let yy = -h * 0.55 + 2; yy < 0; yy += 0.9) { g.beginPath(); g.moveTo(dx + 0.4, yy); g.lineTo(dx + sw - 0.4, yy); g.stroke(); } g.strokeStyle = INK; } else { g.fillStyle = 'rgba(255,220,140,0.25)'; g.fillRect(dx + 0.3, -h * 0.55 + 1.2, sw - 0.6, 2); } }
  // upper window(s)
  if (h > 14) for (let i = 0; i < Math.max(1, Math.floor(w / 9)); i++) { const wx = 2 + i * (w - 4) / Math.max(1, Math.floor(w / 9)); rrp(g, wx, -h + 2.5, 3.6, 3.6, 0.3); fs(g, '#6f9fb8'); g.beginPath(); g.moveTo(wx + 1.8, -h + 2.5); g.lineTo(wx + 1.8, -h + 6.1); g.stroke(); }
  // sign
  if (o.sign) { const sy = -h * 0.55 - 5.2; rrp(g, 0.6, sy, w - 1.2, 3.8, 0.4); fs(g, o.signBg || '#c8302f'); g.fillStyle = o.signFg || '#fff7e0'; g.font = `700 ${o.signSize || 2.3}px "Anek Malayalam", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.sign, w / 2, sy + 2.05, w - 2); }
  g.restore();
}
// a Kerala private bus (side view, facing right) with a route board, roof rack
export function bus(g, x, y, o) {
  const L = o.len || 46, H = 15; g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 0.3; g.lineJoin = 'round';
  const body = () => { g.beginPath(); g.moveTo(0, -2.2); g.lineTo(0, -H + 1); g.quadraticCurveTo(0, -H, 1.5, -H); g.lineTo(L - 3.5, -H); g.quadraticCurveTo(L, -H, L, -H + 4); g.lineTo(L + 0.3, -2.2); g.closePath(); };
  body(); fs(g, o.col || '#f2f2f0');
  g.save(); body(); g.clip();
  g.fillStyle = o.stripe || '#d32f2f'; g.fillRect(-1, -6.8, L + 2, 2.6); g.fillStyle = o.stripe2 || '#1b5e9e'; g.fillRect(-1, -4.2, L + 2, 1.2);
  g.fillStyle = o.top || '#ffcf3f'; g.fillRect(-1, -H, L + 2, 2.2);
  g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(-1, -3, L + 2, 1);
  g.restore(); body(); g.stroke();
  // windows
  for (let i = 0; i < Math.floor((L - 8) / 4.2); i++) { const wx = 2 + i * 4.2; rrp(g, wx, -12.4, 3.4, 4.6, 0.4); fs(g, '#294257'); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(wx + 0.4, -12); g.lineTo(wx + 1.6, -12); g.lineTo(wx + 0.4, -9.4); g.closePath(); g.fill(); }
  // door and windscreen
  rrp(g, L - 7.4, -12.6, 3.6, 10.2, 0.4); fs(g, '#2f4a60'); g.beginPath(); g.moveTo(L - 5.6, -12.4); g.lineTo(L - 5.6, -2.6); g.stroke();
  rrp(g, L - 3.2, -12.6, 2.8, 5.4, 0.6); fs(g, '#355a76');
  // step
  rrp(g, L - 7.6, -2.6, 4, 0.8, 0.2); fs(g, '#555');
  // route board
  if (o.route) { rrp(g, L - 11.5, -H - 3.2, 11, 3.2, 0.4); fs(g, '#111'); g.fillStyle = '#ffd54f'; g.font = `700 2.2px "Anek Malayalam", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.route, L - 6, -H - 1.55, 10.4); }
  // name painted on the side
  if (o.name) { g.fillStyle = o.nameCol || '#1b3a8c'; g.font = `italic 800 2.4px "Anek Latin", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.name, (L - 8) / 2, -5.4); }
  // wheels
  for (const wx of [7, L - 10]) { ell(g, wx, -1.6, 2.4, 2.4); fs(g, '#222'); ell(g, wx, -1.6, 1.1, 1.1); fs(g, '#bbb'); }
  // roof rack
  g.strokeStyle = '#555'; g.lineWidth = 0.35; g.beginPath(); g.moveTo(4, -H - 0.1); g.lineTo(4, -H - 1.4); g.lineTo(L - 14, -H - 1.4); g.lineTo(L - 14, -H - 0.1); for (let xx = 6; xx < L - 14; xx += 3) { g.moveTo(xx, -H); g.lineTo(xx, -H - 1.4); } g.stroke(); g.strokeStyle = INK;
  g.restore();
}
export function bananaBunch(g, x, y, s, t, shake) {
  g.save(); g.translate(x + (shake ? Math.sin(t * 30) * 0.25 : 0), y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 0.22;
  g.strokeStyle = '#6b5030'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, -6.2); g.lineTo(0, 0.6); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.22;
  for (let r = 0; r < 4; r++) for (let i = -2; i <= 2; i++) { const yy = -5 + r * 1.5, xx = i * 0.85; g.beginPath(); g.ellipse(xx, yy, 0.42, 1.0, i * 0.22, 0, TAU); fs(g, r < 2 ? '#e8c43a' : '#c9b440'); }
  g.restore();
}
export function teaStall(g, x, y, t, jarSpill) {
  g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 0.28; g.lineJoin = 'round';
  // back wall and tin roof
  rrp(g, 0, -24, 22, 24, 0.4); fs(g, '#dfe9dd'); g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(15, -24, 7, 24);
  g.beginPath(); g.moveTo(-2, -24); g.lineTo(24, -24); g.lineTo(23, -27.5); g.lineTo(-1, -27.5); g.closePath(); fs(g, '#7f8d96');
  g.strokeStyle = 'rgba(0,0,0,0.2)'; for (let xx = 0; xx < 23; xx += 1.4) { g.beginPath(); g.moveTo(xx, -27.4); g.lineTo(xx - 0.3, -24.1); g.stroke(); } g.strokeStyle = INK;
  // sign board on the roof
  g.beginPath(); g.moveTo(5, -27.5); g.lineTo(5, -29.4); g.moveTo(17, -27.5); g.lineTo(17, -29.4); g.stroke();
  rrp(g, 0.5, -33.4, 21, 4.2, 0.5); fs(g, '#2e6b3a'); g.fillStyle = '#fff6d8'; g.font = `700 2.4px "Anek Malayalam", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ബാലേട്ടന്റെ ചായക്കട', 11, -31.2, 20);
  // hanging banana bunch and string of chips packets
  bananaBunch(g, 18.5, -12.8, 0.9, t, false);
  g.strokeStyle = '#7a6a5a'; g.lineWidth = 0.15; g.beginPath(); g.moveTo(2, -18.5); g.lineTo(14, -18.5); g.stroke(); g.strokeStyle = INK; g.lineWidth = 0.22;
  for (let i = 0; i < 6; i++) { rrp(g, 2.5 + i * 1.9, -18.3, 1.5, 2.4, 0.2); fs(g, i % 2 ? '#e94b3c' : '#f2a33a'); }
  // counter
  rrp(g, -1, -9, 24, 9, 0.5); fs(g, '#8c5a36'); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(-1, -9, 24, 1.2);
  rrp(g, -1.6, -9.8, 25.2, 1.2, 0.3); fs(g, '#b07a4a');
  // glass jars of chips, one knocked over
  for (let i = 0; i < 4; i++) { const jx = 1 + i * 3.4; if (i === 1 && jarSpill) { g.save(); g.translate(jx + 1.2, -10.4); g.rotate(1.5); rrp(g, -1.2, -3.6, 2.4, 3.6, 0.5); fs(g, 'rgba(220,240,255,0.55)'); g.restore(); continue; } rrp(g, jx, -14.2, 2.6, 4.4, 0.6); fs(g, 'rgba(220,240,255,0.55)'); g.save(); rrp(g, jx, -14.2, 2.6, 4.4, 0.6); g.clip(); g.fillStyle = ['#f2c230', '#e7a43a', '#c44d2f', '#f5d76e'][i]; g.fillRect(jx, -12.6, 2.6, 3); g.restore(); rrp(g, jx - 0.2, -15, 3.0, 1.0, 0.3); fs(g, '#c83a2a'); }
  // kettle with steam
  rrp(g, 15.5, -13.4, 3.4, 3.6, 0.8); fs(g, '#c9ccd0'); g.beginPath(); g.moveTo(18.9, -12.6); g.lineTo(20.4, -14); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 0.4; for (let i = 0; i < 2; i++) { const p = (t * 0.6 + i * 0.5) % 1; g.globalAlpha = 1 - p; g.beginPath(); g.moveTo(17.2, -14.2 - p * 4); g.quadraticCurveTo(18.4, -15.2 - p * 4, 17.2, -16.4 - p * 4); g.stroke(); } g.globalAlpha = 1;
  g.restore();
}
export function chipsCrumb(g, x, y, r, glow) { g.save(); g.translate(x, y); if (glow) { g.fillStyle = 'rgba(255,230,120,0.45)'; ell(g, 0, 0, r * 3, r * 1.6); g.fill(); } g.fillStyle = '#f2c230'; g.strokeStyle = '#a97a18'; g.lineWidth = 0.12; ell(g, 0, 0, r, r * 0.55, 0.4); g.fill(); g.stroke(); g.restore(); }
export function busShelter(g, x, y, w) {
  g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 0.28;
  for (let px = 1; px < w; px += 14) { rrp(g, px, -26, 1.4, 26, 0.3); fs(g, '#c9c2b2'); }
  g.beginPath(); g.moveTo(-2, -26); g.lineTo(w + 2, -26); g.lineTo(w + 3, -29); g.lineTo(-3, -29); g.closePath(); fs(g, '#5b7f9a');
  rrp(g, w * 0.5 - 12, -32.6, 24, 3.6, 0.4); fs(g, '#1b4f8c'); g.fillStyle = '#fff'; g.font = `700 2.3px "Anek Malayalam", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('മണ്ണാർക്കാട് ബസ് സ്റ്റാൻഡ്', w * 0.5, -30.75, 23);
  g.restore();
}
export function elecWire(g, x0, x1, y) { g.strokeStyle = '#2a2a2a'; g.lineWidth = 0.18; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + 2.4, x1, y); g.stroke(); }
export function elecPost(g, x, y, h) { g.save(); g.strokeStyle = INK; g.lineWidth = 0.25; rrp(g, x - 0.6, y - h, 1.2, h, 0.2); fs(g, '#a9a9a2'); rrp(g, x - 3, y - h + 1, 6, 0.7, 0.2); fs(g, '#777'); g.restore(); }
export function auto(g, x, y, s = 1, dir = 1) {
  g.save(); g.translate(x, y); g.scale(s * dir, s); g.strokeStyle = INK; g.lineWidth = 0.28;
  g.beginPath(); g.moveTo(-6, -1.6); g.lineTo(-6, -8.5); g.quadraticCurveTo(-5.5, -11.5, -1, -11.6); g.lineTo(3, -11.4); g.quadraticCurveTo(6.6, -9, 6.8, -4); g.lineTo(6.6, -1.6); g.closePath(); fs(g, '#1e1e1e');
  g.beginPath(); g.moveTo(-6, -5.6); g.lineTo(6.8, -5.6); g.lineTo(6.6, -1.6); g.lineTo(-6, -1.6); g.closePath(); fs(g, '#f2c230');
  rrp(g, -4.8, -10.2, 4.2, 4, 0.5); fs(g, '#e8e2d0'); g.beginPath(); g.moveTo(0.6, -10.6); g.quadraticCurveTo(4.6, -9.6, 5.6, -5.8); g.lineTo(0.6, -5.8); g.closePath(); fs(g, '#8fb7c9');
  for (const wx of [-3.8, 5.0]) { ell(g, wx, -1.4, 1.5, 1.5); fs(g, '#222'); ell(g, wx, -1.4, 0.6, 0.6); fs(g, '#999'); }
  g.restore();
}
export function stall(g, x, y, w, o) {
  g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 0.28;
  for (const px of [0.3, w - 0.9]) { rrp(g, px, -20, 0.6, 20, 0.2); fs(g, '#7b5536'); }
  // striped awning
  g.beginPath(); g.moveTo(-1.5, -20); g.lineTo(w + 1.5, -20); g.lineTo(w + 0.5, -23.5); g.lineTo(-0.5, -23.5); g.closePath(); g.save(); g.clip();
  for (let i = -2; i < w + 2; i += 2.4) { g.fillStyle = (Math.round(i / 2.4) % 2) ? (o.a1 || '#2e8b57') : (o.a2 || '#f6f1e0'); g.fillRect(i, -24, 2.4, 5); } g.restore();
  g.beginPath(); g.moveTo(-1.5, -20); g.lineTo(w + 1.5, -20); g.lineTo(w + 0.5, -23.5); g.lineTo(-0.5, -23.5); g.closePath(); g.stroke();
  for (let i = 0; i < w + 2; i += 2.4) { g.beginPath(); g.arc(-0.3 + i, -20, 1.2, 0, Math.PI); fs(g, (Math.round(i / 2.4) % 2) ? (o.a1 || '#2e8b57') : (o.a2 || '#f6f1e0')); }
  // table
  rrp(g, -0.5, -7.5, w + 1, 1.2, 0.3); fs(g, '#a87850'); for (const px of [0.5, w - 1]) { rrp(g, px, -6.3, 0.7, 6.3, 0.2); fs(g, '#7b5536'); }
  if (o.goods === 'veg') { const cols = ['#d63a2a', '#3f8f3a', '#f08a2c', '#7a3a8a', '#e8c43a']; for (let i = 0; i < 14; i++) { ell(g, 1 + (i % 7) * (w - 2) / 7 + 0.8, -8.4 - Math.floor(i / 7) * 1.2, 0.9, 0.75); fs(g, cols[i % cols.length]); } }
  if (o.goods === 'flowers') { for (let i = 0; i < 9; i++) { const fx = 1.2 + i * (w - 2.4) / 8, fy = -9.6 - (i % 2) * 1.2; ell(g, fx, fy, 1.0, 1.0); fs(g, ['#e8473a', '#f6c33a', '#f6f3e8', '#e86aa0'][i % 4]); } g.strokeStyle = '#f2b03a'; g.lineWidth = 0.5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(1 + i * 3, -19.6); g.quadraticCurveTo(2.5 + i * 3, -15, 4 + i * 3, -19.6); g.stroke(); } }
  if (o.sign) { rrp(g, w / 2 - 6, -27.4, 12, 3.2, 0.4); fs(g, o.signBg || '#7a2b2b'); g.fillStyle = '#fff6d8'; g.font = `700 2.1px "Anek Malayalam", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.sign, w / 2, -25.75, 11.4); }
  g.restore();
}
// jackfruit: ripe = yellower, flatter spines; raw = green, sharp spines
export function jackfruit(g, x, y, s, ripe, t, sel) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 0.22;
  if (sel) { g.save(); g.globalAlpha = 0.35 + Math.sin(t * 6) * 0.15; ell(g, 0, -2.6, 4.4, 3.6); g.fillStyle = '#fff3a0'; g.fill(); g.restore(); }
  const body = () => ell(g, 0, -2.6, 3.4, 2.7, 0.1);
  body(); fs(g, ripe ? '#c9b23a' : '#7da23a'); g.save(); body(); g.clip();
  g.fillStyle = ripe ? 'rgba(120,90,10,0.35)' : 'rgba(30,70,10,0.35)';
  for (let yy = -5.4; yy < 0.4; yy += 0.75) for (let xx = -3.6 + ((yy * 10) % 2 ? 0.37 : 0); xx < 3.6; xx += 0.75) { g.beginPath(); if (ripe) ell(g, xx, yy, 0.3, 0.18); else { g.moveTo(xx, yy - 0.3); g.lineTo(xx + 0.22, yy + 0.15); g.lineTo(xx - 0.22, yy + 0.15); g.closePath(); } g.fill(); }
  g.fillStyle = 'rgba(255,255,220,0.25)'; ell(g, -1.2, -3.6, 1.4, 0.8); g.fill(); g.restore(); body(); g.stroke();
  g.strokeStyle = '#6b5030'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(2.9, -3.6); g.lineTo(3.9, -4.4); g.stroke();
  g.restore();
}
// ---------------------------------------------------------------- the river
export function bridge(g, x, y, w) {
  g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 0.28;
  rrp(g, 0, -4, w, 2.4, 0.3); fs(g, '#c8c4bb');
  for (let px = 0; px < w; px += 2.2) { rrp(g, px, -6.8, 0.6, 2.8, 0.1); fs(g, '#e9e6de'); } rrp(g, 0, -7.2, w, 0.7, 0.2); fs(g, '#e9e6de');
  const n = Math.floor(w / 22); for (let i = 0; i <= n; i++) { const px = i * w / n; rrp(g, px - 1.4, -1.6, 2.8, 14, 0.3); fs(g, '#b6b1a6'); }
  g.restore();
}
export function water(g, x0, x1, y, t, depth, col = '#4f8fa8') {
  g.save(); const gr = g.createLinearGradient(0, y, 0, y + depth); gr.addColorStop(0, shadeCol(col, 0.15)); gr.addColorStop(1, shadeCol(col, -0.25)); g.fillStyle = gr; g.fillRect(x0, y, x1 - x0, depth);
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 0.25; for (let r = 0; r < 6; r++) { const yy = y + 1 + r * depth / 6; g.beginPath(); for (let xx = x0; xx < x1; xx += 1.5) { const a = (xx * 0.4 + t * (2 + r * 0.3) + r * 7); if (Math.sin(a * 0.31) > 0.5) { g.moveTo(xx, yy + Math.sin(a) * 0.3); g.lineTo(xx + 1.2, yy + Math.sin(a + 1) * 0.3); } } g.stroke(); }
  g.restore();
}
export function rock(g, x, y, w, h) { g.save(); g.strokeStyle = INK; g.lineWidth = 0.25; g.beginPath(); g.moveTo(x - w / 2, y); g.quadraticCurveTo(x - w / 2, y - h, x, y - h); g.quadraticCurveTo(x + w / 2, y - h * 0.9, x + w / 2, y); g.closePath(); fs(g, '#8b8d85'); g.fillStyle = 'rgba(255,255,255,0.18)'; ell(g, x - w * 0.15, y - h * 0.7, w * 0.2, h * 0.15); g.fill(); g.restore(); }
export function bamboo(g, x0, y0, x1, y1, wTh = 0.7) { g.save(); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = wTh + 0.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = '#c9a94a'; g.lineWidth = wTh; g.stroke(); const n = Math.hypot(x1 - x0, y1 - y0) / 3; g.strokeStyle = '#8a6e24'; g.lineWidth = 0.18; for (let i = 1; i < n; i++) { const k = i / n, mx = x0 + (x1 - x0) * k, my = y0 + (y1 - y0) * k; const nx = -(y1 - y0), ny = x1 - x0, l = Math.hypot(nx, ny); g.beginPath(); g.moveTo(mx - nx / l * wTh / 2, my - ny / l * wTh / 2); g.lineTo(mx + nx / l * wTh / 2, my + ny / l * wTh / 2); g.stroke(); } g.restore(); }
export function boat(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 0.28; g.beginPath(); g.moveTo(-8, -2.6); g.quadraticCurveTo(-6, 0.6, 0, 0.6); g.quadraticCurveTo(6, 0.6, 8, -2.6); g.lineTo(-8, -2.6); g.closePath(); fs(g, '#6b4426'); g.strokeStyle = '#a8763c'; g.beginPath(); g.moveTo(-7, -1.8); g.lineTo(7, -1.8); g.stroke(); g.restore(); }
export function mango(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 0.2; g.beginPath(); g.ellipse(0, 0, 1.4, 1.0, -0.4, 0, TAU); fs(g, '#f2a52a'); g.fillStyle = 'rgba(220,70,30,0.5)'; ell(g, 0.5, -0.3, 0.7, 0.5); g.fill(); g.fillStyle = '#3f7d3a'; g.beginPath(); g.ellipse(-1.0, -0.9, 0.7, 0.28, -0.6, 0, TAU); g.fill(); g.restore(); }
export function macaqueSketch(g) { // the lion-tailed macaque in grandpa's pencil: sitting on a branch, silver mane, black face, tufted tail
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const pen = (w, a = 0.85) => { g.strokeStyle = `rgba(60,44,28,${a})`; g.lineWidth = w; };
  const j = (k) => Math.sin(k * 12.9898) * 0.12; // a little hand wobble
  // branch
  pen(0.5); g.beginPath(); g.moveTo(-12, 8.4); g.quadraticCurveTo(0, 7.4, 13, 8.8); g.stroke(); pen(0.25, 0.6); g.beginPath(); g.moveTo(-12, 9.4); g.quadraticCurveTo(0, 8.6, 13, 9.8); g.stroke();
  // tail hanging down from the branch with its lion-like tuft
  pen(0.45); g.beginPath(); g.moveTo(3.4, 7.6); g.bezierCurveTo(5.5, 11, 8.5, 13, 8.2, 16.5); g.stroke();
  for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.22; pen(0.28, 0.75); g.beginPath(); g.moveTo(8.2, 16.2); g.lineTo(8.2 + Math.sin(a) * 1.8, 16.2 + Math.cos(a) * 2.4); g.stroke(); }
  // body, crouched
  pen(0.45); g.beginPath(); g.moveTo(-3.4, 1.0); g.bezierCurveTo(-5.6, 3.5, -5.0, 7.4, -2.0, 7.8); g.lineTo(2.6, 7.8); g.bezierCurveTo(5.2, 7.2, 5.2, 3.0, 3.2, 0.8); g.stroke();
  g.fillStyle = 'rgba(50,38,26,0.55)'; g.beginPath(); g.moveTo(-3.2, 1.2); g.bezierCurveTo(-5.2, 3.6, -4.6, 7.2, -2.0, 7.5); g.lineTo(2.5, 7.5); g.bezierCurveTo(4.8, 7.0, 4.9, 3.1, 3.0, 1.0); g.closePath(); g.fill();
  // arms and hands on the branch, knees
  pen(0.42); g.beginPath(); g.moveTo(-3.0, 2.6); g.quadraticCurveTo(-4.4, 5.6, -3.6, 7.9); g.moveTo(3.0, 2.6); g.quadraticCurveTo(4.4, 5.6, 3.6, 7.9); g.stroke();
  g.beginPath(); g.moveTo(-4.4, 7.6); g.quadraticCurveTo(-3.4, 4.6, -1.4, 6.2); g.moveTo(4.4, 7.6); g.quadraticCurveTo(3.4, 4.6, 1.4, 6.2); g.stroke(); g.beginPath(); g.moveTo(-3.6, 7.9); g.lineTo(-4.2, 8.6); g.moveTo(-3.2, 7.9); g.lineTo(-3.4, 8.8); g.moveTo(3.6, 7.9); g.lineTo(4.2, 8.6); g.moveTo(3.2, 7.9); g.lineTo(3.4, 8.8); g.stroke();
  // the silver mane: soft wavy strokes all round the face
  for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2, r0 = 2.5, r1 = 4.6 + 0.7 * Math.sin(i * 2.3) + (Math.sin(a) > 0.3 ? -0.8 : 0); const x0 = Math.cos(a) * r0, y0 = -2.6 + Math.sin(a) * r0 * 1.05, x1 = Math.cos(a) * r1, y1 = -2.6 + Math.sin(a) * r1 * 1.0; pen(0.2, 0.55); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + j(i) * 4, (y0 + y1) / 2 - j(i + 3) * 4, x1, y1); g.stroke(); }
  // face: dark, with pale eyes, a muzzle
  g.fillStyle = 'rgba(38,28,18,0.9)'; g.beginPath(); g.ellipse(0, -2.4, 2.1, 2.5, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(70,52,34,0.95)'; g.beginPath(); g.ellipse(0, -1.2, 1.3, 1.0, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f4ead4'; g.beginPath(); g.ellipse(-0.8, -3.2, 0.42, 0.3, 0, 0, Math.PI * 2); g.ellipse(0.8, -3.2, 0.42, 0.3, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1a120a'; g.beginPath(); g.arc(-0.75, -3.2, 0.16, 0, Math.PI * 2); g.arc(0.85, -3.2, 0.16, 0, Math.PI * 2); g.fill();
  pen(0.18, 0.9); g.strokeStyle = 'rgba(230,220,200,0.8)'; g.beginPath(); g.moveTo(-0.4, -0.7); g.quadraticCurveTo(0, -0.4, 0.4, -0.7); g.stroke();
  // grandpa's arrow and pencil hatching
  pen(0.2, 0.5); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-10 + i * 0.8, -6); g.lineTo(-11 + i * 0.8, -4); g.stroke(); }
  pen(0.3, 0.7); g.beginPath(); g.moveTo(-9.6, -7.6); g.quadraticCurveTo(-7.6, -8.6, -5.4, -5.8); g.stroke(); g.beginPath(); g.moveTo(-5.4, -5.8); g.lineTo(-6.4, -6.0); g.moveTo(-5.4, -5.8); g.lineTo(-5.6, -6.9); g.stroke();
  g.restore();
}

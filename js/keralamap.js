// നാട്ടുവഴി — the map of Kerala: 14 districts and their taluks drawn from the real boundaries,
// every town in the game on it. Tap a town to go there.
import { DISTRICTS, TALUKS, KTOWNS, COAST } from './kerala.js';

const TINT = ['#2f6f4f', '#3b7a52', '#356b45', '#40805a', '#2c6648', '#46845c', '#376f4c'];
let box = null;

export function openKeralaMap({ current, home, traced = ['mannarkkad'], onPick, esc = s => s }) {
  closeKeralaMap();
  box = document.createElement('div'); box.id = 'kmap';
  box.innerHTML = `<canvas></canvas><div class="kmTop"><b>കേരളം</b><span>14 ജില്ലകൾ • ${KTOWNS.length} ടൗണുകൾ</span><button class="kmX" aria-label="അടയ്ക്കുക">✕</button></div>
  <div class="kmPop hidden"></div><div class="kmHint">പിഞ്ച് ചെയ്ത് സൂം • വലിച്ച് നീക്കൂ • ടൗണിൽ തൊടൂ</div>`;
  document.body.appendChild(box);
  const cv = box.querySelector('canvas'); let g = null; const pop = box.querySelector('.kmPop');
  box.querySelector('.kmX').onclick = closeKeralaMap;
  const dpr = Math.min(2, devicePixelRatio || 1);
  // projection: equirectangular, corrected for latitude
  const K = Math.cos(10.5 * Math.PI / 180);
  const minLon = 74.8, maxLon = 77.5, minLat = 8.15, maxLat = 12.85;
  let W = 0, H = 0, s = 1, ox = 0, oy = 0;
  const P = (lon, lat) => [ox + (lon - minLon) * K * s, oy + (maxLat - lat) * s];
  const unP = (x, y) => [(x - ox) / (K * s) + minLon, maxLat - (y - oy) / s];
  function fit() {
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; g = cv.getContext('2d');
    s = Math.min((W - 30) / ((maxLon - minLon) * K), (H - 120) / (maxLat - minLat));
    const cur = KTOWNS.find(t => t.id === current) || KTOWNS.find(t => t.id === home);
    ox = (W - (maxLon - minLon) * K * s) / 2; oy = 64;
    if (cur) { const z = 2.2; const [cx, cy] = P(...cur.at); ox = W / 2 - (cx - ox) * z; oy = H / 2 - (cy - oy) * z; s *= z; }
  }
  const curT = KTOWNS.find(t => t.id === current);
  const km = (a, b) => Math.hypot((a.at[0] - b.at[0]) * 111.32 * K, (a.at[1] - b.at[1]) * 110.57);
  function ring(r) { r.forEach(([lon, lat], i) => { const [x, y] = P(lon, lat); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); }
  function draw() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sea = g.createLinearGradient(0, 0, W, 0); sea.addColorStop(0, '#0b3a5c'); sea.addColorStop(1, '#0e4a6e'); g.fillStyle = sea; g.fillRect(0, 0, W, H);
    // the land to the east (Tamil Nadu, Karnataka), faint
    g.fillStyle = '#1d2b24'; g.beginPath(); COAST.forEach(([lon, lat], i) => { const [x, y] = P(lon, lat); i ? g.lineTo(x, y) : g.moveTo(x, y); }); { const a = COAST[COAST.length - 1], b = COAST[0]; g.lineTo(...P(a[0], a[1] + 3)); g.lineTo(...P(maxLon + 6, a[1] + 3)); g.lineTo(...P(maxLon + 6, b[1] - 3)); g.lineTo(...P(b[0], b[1] - 3)); } g.closePath(); g.fill();
    DISTRICTS.forEach((d, i) => { g.beginPath(); d.poly.forEach(ring); g.fillStyle = TINT[i % TINT.length]; g.fill('evenodd'); });
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 0.7; TALUKS.forEach(t => { g.beginPath(); t.poly.forEach(ring); g.stroke(); });
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.4; DISTRICTS.forEach(d => { g.beginPath(); d.poly.forEach(ring); g.stroke(); });
    g.strokeStyle = '#f0e2b6'; g.lineWidth = 1.6; g.beginPath(); COAST.forEach(([lon, lat], i) => { const [x, y] = P(lon, lat); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
    // district names, big and soft
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const zoom = s / ((H - 120) / (maxLat - minLat));
    if (zoom < 3.2) DISTRICTS.forEach(d => {
      const r = d.poly.reduce((a, b) => b.length > a.length ? b : a); let cx = 0, cy = 0; r.forEach(([lon, lat]) => { cx += lon; cy += lat; }); const [x, y] = P(cx / r.length, cy / r.length);
      g.font = `700 ${Math.round(12 + zoom * 2)}px "Anek Malayalam", sans-serif`; g.fillStyle = 'rgba(255,255,255,.28)'; g.fillText(d.ml, x, y);
    });
    g.save(); g.translate(...P(75.05, 10.3)); g.rotate(-1.2); g.font = '600 16px "Anek Malayalam", sans-serif'; g.fillStyle = 'rgba(180,220,255,.35)'; g.fillText('അറബിക്കടൽ', 0, 0); g.restore();
    // towns: taluk headquarters always labelled when there's room, others when zoomed in
    const placed = []; const order = KTOWNS.slice().sort((a, b) => (b.id === current) - (a.id === current) || (b.id === home) - (a.id === home) || b.hq - a.hq);
    const vis = order.map(t => { const [x, y] = P(...t.at); return { t, x, y, me: t.id === current, hm: t.id === home }; }).filter(o => o.x > -20 && o.y > -20 && o.x < W + 20 && o.y < H + 20);
    for (const o of vis.slice().reverse()) { const r = o.me ? 7 : o.hm ? 6 : o.t.hq ? 4.2 : 3.2; g.beginPath(); g.arc(o.x, o.y, r, 0, 7); g.fillStyle = o.me ? '#ffd23c' : o.hm ? '#ff8fb1' : traced.includes(o.t.id) ? '#7ee0a3' : '#ffffff'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#0b1530'; g.stroke(); placed.push([o.x - r, o.y - r, r * 2, r * 2]); }
    g.textAlign = 'left';
    for (const o of vis) {
      const { t, x, y, me, hm } = o; if (!t.hq && zoom < 1.8 && !me && !hm) continue;
      g.font = `${me || hm ? 800 : t.hq ? 700 : 600} ${me || hm ? 15 : 13}px "Anek Malayalam", sans-serif`; const w = g.measureText(t.ml).width + 6, bh = 18;
      // try the right of the dot, then the left, then above, then below
      const spots = [[x + 7, y - 9], [x - 7 - w, y - 9], [x - w / 2, y - 24], [x - w / 2, y + 6]];
      const free = spots.find(([bx, by]) => !placed.some(q => bx < q[0] + q[2] && bx + w > q[0] && by < q[1] + q[3] && by + bh > q[1]));
      if (!free) continue; const [bx, by] = free; placed.push([bx, by, w, bh]); const ty = by + 9;
      g.lineWidth = 3; g.strokeStyle = 'rgba(8,14,32,.85)'; g.strokeText(t.ml, bx + 3, ty); g.fillStyle = me ? '#ffd23c' : hm ? '#ffc2d4' : '#ffffff'; g.fillText(t.ml, bx + 3, ty);
    }
    g.textAlign = 'center';
  }
  function pick(t) {
    const d = DISTRICTS.find(x => x.id === t.d), tk = TALUKS.find(x => x.id === t.taluk), here = t.id === current;
    const dist = curT && !here ? `<small>ഇവിടെ നിന്ന് നേർരേഖയിൽ ഏകദേശം ${Math.round(km(curT, t))} കി.മീ</small>` : '';
    const kind = traced.includes(t.id) ? 'റോഡുകളും കടകളും യഥാർത്ഥ മാപ്പിൽ നിന്ന്' : 'മാതൃകാ രൂപം: സ്ഥലവും ദിശകളും യഥാർത്ഥം';
    pop.innerHTML = `<b>${esc(t.ml)}</b><small>${esc(tk ? tk.ml + ' താലൂക്ക്' : '')} • ${esc(d ? d.ml + ' ജില്ല' : '')}</small><small class="kmKind">${kind}</small>${dist}
      <div>${here ? '<button class="kmGo" disabled>നിങ്ങൾ ഇവിടെയുണ്ട്</button>' : '<button class="kmGo">ഇവിടേക്ക് പോകാം 🚌</button>'}<button class="kmNo">✕</button></div>`;
    pop.classList.remove('hidden');
    pop.querySelector('.kmNo').onclick = () => pop.classList.add('hidden');
    const go = pop.querySelector('.kmGo'); if (!here) go.onclick = () => { closeKeralaMap(); onPick(t.id); };
  }
  // touch / mouse: drag to pan, pinch or wheel to zoom, tap to pick
  const pts = new Map(); let moved = 0, last = null;
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; last = null; };
  cv.onpointermove = e => {
    if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) { ox += e.clientX - prev[0]; oy += e.clientY - prev[1]; moved += Math.abs(e.clientX - prev[0]) + Math.abs(e.clientY - prev[1]); }
    else if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (last) zoomAt(mx, my, d / last); last = d; moved += 20; }
    draw();
  };
  const up = e => { const was = pts.has(e.pointerId); pts.delete(e.pointerId); if (pts.size < 2) last = null; if (!was || moved > 8 || pts.size) return; tap(e.clientX, e.clientY); };
  cv.onpointerup = up; cv.onpointercancel = e => pts.delete(e.pointerId);
  cv.onwheel = e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.15 : 1 / 1.15); draw(); };
  function zoomAt(x, y, k) { const base = (H - 120) / (maxLat - minLat); const ns = Math.max(base * 0.8, Math.min(base * 14, s * k)); k = ns / s; ox = x - (x - ox) * k; oy = y - (y - oy) * k; s = ns; }
  function tap(x, y) { let best = null, bd = 26; for (const t of KTOWNS) { const [px, py] = P(...t.at); const d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; best = t; } } if (best) pick(best); else pop.classList.add('hidden'); }
  box._resize = () => { fit(); draw(); }; addEventListener('resize', box._resize);
  fit(); draw(); document.fonts?.ready?.then(draw);
  if (curT) pick(curT);
}
export function closeKeralaMap() { if (!box) return; removeEventListener('resize', box._resize); box.remove(); box = null; }
export const keralaMapOpen = () => !!box;

// Brimstone Sanctum v1 backdrop art (Stage 4 · Volcanic Core). Code-built canvas only: no images, no AI art, no ctx.filter.
// Room 1 (Crater Rim & Basalt Fissure) only for now; the other rooms wait for Magaiver's OK on this look.
// EXACTLY 12 layers (v5 rules template):
//   back 4 ........ 1 sky + ash clouds · 2 far ridges + lava rivers · 3 erupting volcano (colossal landmark) · 4 ash haze
//   middle 3 ...... 5 Forge-Smith smelter outpost · 6 basalt cliffs + lava cascades · 7 smelter shelf (smiths at anvils, fissures)
//   behind play 2 . 8 back bank (0.85) · 9 depth veil
//   playfield 1 ... 10 the game's own tiles (drawn by the renderer, untouched)
//   front 2 ....... 11 foreground basalt pillars / obsidian spires (world-stuck, parallax 1.0, fade via frontOcclusion) · 12 ash + ember weather
// PERFORMANCE: every layer's static art is baked once to bitmaps at room load (one bitmap set per layer, never merged).
// Per frame only blits + small self-moving bits (glows from a cached sprite, lava streaks, smoke puffs, fog sprite bands).
/* eslint-disable */
const G = 125, Z = 1.08, CHUNK = 2048;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, posmod = (a, m) => ((a % m) + m) % m;
function hh2(a, b) { let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
const nz = (x, s) => Math.sin(x * 0.013 + s) * 0.5 + Math.sin(x * 0.031 + s * 1.7) * 0.3 + Math.sin(x * 0.077 + s * 2.3) * 0.2;
const hex2 = h => { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
const toHex = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const MEMO = new Map();
function mix(a, b, t) { const k = a + b + t.toFixed(3); let v = MEMO.get(k); if (v) return v; const A = hex2(a), B = hex2(b); v = toHex(A.map((x, i) => x + (B[i] - x) * t)); MEMO.set(k, v); return v; }
const RGA = new Map();
function rgba(h, a) { const q = Math.round(clamp(a, 0, 1) * 50); const k = h + q; let v = RGA.get(k); if (v) return v; const A = hex2(h); v = 'rgba(' + A[0] + ',' + A[1] + ',' + A[2] + ',' + (q / 50).toFixed(2) + ')'; RGA.set(k, v); return v; }
function poly(c, pts, fill) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } }
const HZ = { col: '#000000', d: 0 }; const qq = c => (HZ.d ? mix(c, HZ.col, HZ.d) : c);
const H2 = (k, n, s) => hh2(k * 977 + n * 131 + s * 7, s * 53 + n * 11 + 3);
function each(V, per, pad, seed, fn, jit) { const j = jit == null ? 0.5 : jit; const a = Math.floor((V.x0 - pad) / per), b = Math.ceil((V.x1 + pad) / per); for (let k = a; k <= b; k++) { const R = n => H2(k, n, seed); fn(k * per + (R(0) - 0.5) * per * j, k, R); } }
function ridgeFill(c, V, fy, col, step) { const x0 = Math.floor((V.x0 - 12) / step) * step; c.beginPath(); c.moveTo(x0, V.y1 + 30); for (let x = x0; x <= V.x1 + 12 + step; x += step) c.lineTo(x, fy(x)); c.lineTo(V.x1 + 12 + step, V.y1 + 30); c.closePath(); if (col) { c.fillStyle = col; c.fill(); } }
function bandGrad(c, V, y0, y1, col, a0, a1, a2) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, rgba(col, a0)); g.addColorStop(0.5, rgba(col, a1)); g.addColorStop(1, rgba(col, a2)); c.fillStyle = g; c.fillRect(V.x0 - 12, y0, V.x1 - V.x0 + 24, y1 - y0); }
function fillDown(c, V, y, col) { c.fillStyle = col; c.fillRect(V.x0 - 12, y, V.x1 - V.x0 + 24, Math.max(0, V.y1 - y + 30)); }
const GLOW = new Map();
function glowSprite(col) { let s = GLOW.get(col); if (s) return s; s = document.createElement('canvas'); s.width = s.height = 64; const g = s.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, rgba(col, 1)); r.addColorStop(0.3, rgba(col, 0.35)); r.addColorStop(1, rgba(col, 0)); g.fillStyle = r; g.fillRect(0, 0, 64, 64); GLOW.set(col, s); return s; }
function glow(c, x, y, r, a, col) { if (a <= 0.01) return; const o = c.globalCompositeOperation, ga = c.globalAlpha; c.globalCompositeOperation = 'lighter'; c.globalAlpha = ga * clamp(a, 0, 1); c.drawImage(glowSprite(col), x - r, y - r, r * 2, r * 2); c.globalAlpha = ga; c.globalCompositeOperation = o; }
const FOG = new Map();
function fogSprite(col) { let s = FOG.get(col); if (s) return s; s = document.createElement('canvas'); s.width = 640; s.height = 160; const g = s.getContext('2d');
  for (let i = 0; i < 10; i++) { const x = 60 + hh2(i, 1) * 520, y = 50 + hh2(i, 2) * 60, rx = 80 + hh2(i, 3) * 130, ry = 22 + hh2(i, 4) * 30; g.save(); g.translate(x, y); g.scale(rx / ry, 1); const gr = g.createRadialGradient(0, 0, 0, 0, 0, ry); gr.addColorStop(0, rgba(col, 0.55)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, ry, 0, 7); g.fill(); g.restore(); }
  FOG.set(col, s); return s; }
function fogBand(c, V, y, h, col, alpha, spd, t, seed) { const s = fogSprite(col), w = h * 4; const ga = c.globalAlpha; c.globalAlpha = ga * alpha; const off = posmod(t * spd + seed * 311, w); for (let x = Math.floor((V.x0 - w) / w) * w + off; x < V.x1 + w; x += w) c.drawImage(s, x, y - h / 2, w, h); c.globalAlpha = ga; }
function smoke(c, x, y, t, seed, col, a, s, rise, wind) { for (let i = 0; i < 5; i++) { const u = posmod(t * 0.11 + i / 5 + seed * 0.37, 1); const px = x + Math.sin(u * 4 + seed) * s * 0.3 * u + u * (wind == null ? s * 1.6 : wind), py = y - u * rise, r = s * (0.35 + u * 1.1); c.fillStyle = rgba(col, a * (1 - u) * Math.min(1, u * 6)); c.beginPath(); c.arc(px, py, r, 0, 7); c.fill(); } }
const SPR = new Map();
function spr(key, w, h, ox, oy, fn) { let s = SPR.get(key); if (s) return s; const k = 2; const cv = document.createElement('canvas'); cv.width = Math.ceil(w * k); cv.height = Math.ceil(h * k); const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, ox * k, oy * k); fn(g); s = { cv, w, h, ox, oy }; SPR.set(key, s); return s; }
function drawSpr(c, s, x, y) { c.drawImage(s.cv, x - s.ox, y - s.oy, s.w, s.h); }
function chainLinks(c, x, y0, len, col, lw) { c.strokeStyle = col; c.lineWidth = lw || 2; const n = Math.max(3, Math.floor(len / 9)); for (let i = 0; i < n; i++) { const yy = y0 + len * (i + 0.4) / n; c.beginPath(); if (i % 2) c.ellipse(x, yy, 1.4, 4.4, 0, 0, 7); else c.ellipse(x, yy, 3.2, 4.4, 0, 0, 7); c.stroke(); } }

/* ---------- heat palette ramp (Stage 4 cadence: ash-violet crater rim -> soot/oxblood throat -> molten core). Room 1 = heat 0 ---------- */
const PA = { skyT: '#141019', skyM: '#2a1c2a', skyL: '#5a2a22', far: '#2a2026', farL: '#3e2e34', mid: '#2e2224', midL: '#4a3634', midD: '#1a1216', near: '#221819', nearL: '#3a2a28', nearD: '#140e10', bank: '#120c0d', fg: '#090607',
  lava: '#e8561a', lavaL: '#ffb347', lavaD: '#8a1e0a', glow: '#ff7a2a', ember: '#ffb060', smoke: '#4a3a40', haze: '#3a2a30', iron: '#2a2224', ironL: '#4a3a38' };
const PB = { skyT: '#1e0806', skyM: '#3e120c', skyL: '#7a2410', far: '#3a1612', farL: '#5a2418', mid: '#3a1a14', midL: '#62281a', midD: '#200c0a', near: '#2a120e', nearL: '#4a2016', nearD: '#170808', bank: '#140706', fg: '#0b0404',
  lava: '#ff5a10', lavaL: '#ffc04a', lavaD: '#a01e06', glow: '#ff6a1a', ember: '#ffc070', smoke: '#5a2a20', haze: '#5a1e12', iron: '#2e1a16', ironL: '#5a3020' };
const PC = { skyT: '#2a0600', skyM: '#6a1404', skyL: '#c2400a', far: '#5a1606', farL: '#8a2c0a', mid: '#4a1408', midL: '#8a3010', midD: '#260804', near: '#34100a', nearL: '#5e1c0c', nearD: '#1c0604', bank: '#180604', fg: '#0e0302',
  lava: '#ff7a10', lavaL: '#fff0a0', lavaD: '#c0280a', glow: '#ffb030', ember: '#fff0b0', smoke: '#7a2a10', haze: '#8a2a0a', iron: '#341610', ironL: '#6a2a14' };
function heatPal(h) { const o = {}; for (const k in PA) o[k] = h <= 2 ? mix(PA[k], PB[k], h / 2) : mix(PB[k], PC[k], (h - 2) / 2); return o; }

/* ---------- volcanic kit ---------- */
function skyGrad(c, V, P, y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, qq(P.skyT)); g.addColorStop(0.55, qq(P.skyM)); g.addColorStop(1, qq(P.skyL)); c.fillStyle = g; c.fillRect(V.x0 - 12, V.y0 - 12, V.x1 - V.x0 + 24, V.y1 - V.y0 + 24); }
function basaltCols(c, V, per, seed, yTop, yBot, col, colL, colD, vary, skip) { each(V, per, per, seed, (x, k, R) => { if (skip && R(8) < skip) return; const n = 3 + Math.floor(R(1) * 3), w = per * 0.9 / n;
  for (let i = 0; i < n; i++) { const cx = x - per * 0.45 + i * w, top = yTop + R(2 + i) * vary; c.fillStyle = i % 2 ? col : colL; c.beginPath(); c.moveTo(cx, yBot); c.lineTo(cx, top + 5); c.lineTo(cx + 3, top + 1); c.lineTo(cx + w * 0.5, top); c.lineTo(cx + w - 3, top + 2); c.lineTo(cx + w, top + 6); c.lineTo(cx + w, yBot); c.closePath(); c.fill();
    c.fillStyle = colD; c.fillRect(cx + w * 0.72, top + 6, w * 0.28, yBot - top - 6); for (let j = 1; j < 4; j++) { const yy = top + (yBot - top) * (j * 0.22 + R(9 + i + j) * 0.06); c.fillRect(cx, yy, w, 1.5); } } }, 0.3); }
function volcano(c, x, y, w, h, col, colL, lava) { c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, y); c.bezierCurveTo(x - w * 0.25, y - h * 0.35, x - w * 0.13, y - h * 0.88, x - w * 0.09, y - h); c.lineTo(x + w * 0.1, y - h); c.bezierCurveTo(x + w * 0.15, y - h * 0.86, x + w * 0.27, y - h * 0.35, x + w / 2, y); c.closePath(); c.fill();
  c.fillStyle = colL; c.beginPath(); c.moveTo(x - w * 0.09, y - h); c.bezierCurveTo(x - w * 0.13, y - h * 0.88, x - w * 0.25, y - h * 0.35, x - w / 2, y); c.lineTo(x - w * 0.32, y); c.bezierCurveTo(x - w * 0.14, y - h * 0.4, x - w * 0.07, y - h * 0.8, x - w * 0.03, y - h); c.closePath(); c.fill();
  if (lava) { // lava rivulets: clipped to the cone, following its flanks, dimmed so they read as distant flows (not cracks in the sky)
    c.save(); c.beginPath(); c.moveTo(x - w / 2, y); c.bezierCurveTo(x - w * 0.25, y - h * 0.35, x - w * 0.13, y - h * 0.88, x - w * 0.09, y - h); c.lineTo(x + w * 0.1, y - h); c.bezierCurveTo(x + w * 0.15, y - h * 0.86, x + w * 0.27, y - h * 0.35, x + w / 2, y); c.closePath(); c.clip();
    c.globalAlpha = 0.55; c.strokeStyle = lava; c.lineCap = 'round'; c.lineJoin = 'round';
    for (let i = 0; i < 4; i++) { const side = (i % 2 ? 1 : -1) * (0.25 + hh2(i, 71) * 0.5); c.lineWidth = 1.8 - i * 0.25; c.beginPath(); let px = x + side * w * 0.05, py = y - h + 3; c.moveTo(px, py);
      for (let j = 0; j < 7; j++) { py += h * (0.09 + hh2(i, j + 9) * 0.05); const flank = side * w * 0.5 * Math.min(1, (py - (y - h)) / h) * 0.75; px = x + flank + (hh2(i, j + 3) - 0.5) * w * 0.02; c.lineTo(px, py); } c.stroke(); }
    c.restore(); } }
function lavaFall(c, x, y0, y1, w, t, P, k) { const L = y1 - y0; for (let i = 0; i < 7; i++) { const u = posmod(t * (0.55 + 0.1 * (i % 3)) + i / 7 + k * 0.31, 1); c.fillStyle = rgba(qq(i % 2 ? P.lavaL : P.lavaD), i % 2 ? 0.75 : 0.6); c.fillRect(x - w * 0.42 + (i % 4) * w * 0.24, y0 + u * L - 14, w * 0.12, 28); }
  glow(c, x, y0 + L * 0.5, w * 2.2, 0.22, qq(P.glow)); glow(c, x, y1, w * 2.6, 0.55, qq(P.glow));
  for (let i = 0; i < 5; i++) { const u = posmod(t * 1.6 + i / 5 + k * 0.7, 1), a = (i / 5 - 0.5) * 2; c.fillStyle = rgba(qq(P.lavaL), 1 - u); c.fillRect(x + a * w * 0.9 * u - 2, y1 - Math.sin(u * Math.PI) * w * 0.8, 4, 4); } }
function lavaFallStatic(c, x, y0, y1, w, P) { c.fillStyle = qq(P.lavaD); c.fillRect(x - w / 2, y0, w, y1 - y0); c.fillStyle = qq(P.lava); c.fillRect(x - w * 0.36, y0, w * 0.72, y1 - y0); c.fillStyle = qq(P.lavaL); c.fillRect(x - w * 0.12, y0, w * 0.24, y1 - y0); }
function smith(c, x, y, s, t, k, col, spark) { const ph = posmod(t * 1.4 + k * 0.37, 1), a = ph < 0.7 ? -1.6 + ph / 0.7 * 0.4 : -1.2 + (ph - 0.7) / 0.3 * 1.5;
  c.fillStyle = col; c.save(); c.translate(x + 4 * s, y - 30 * s); c.rotate(a + 1.6); c.fillRect(0, -2 * s, 22 * s, 4 * s); c.fillRect(18 * s, -6 * s, 9 * s, 12 * s); c.restore();
  if (ph > 0.9 || ph < 0.05) { glow(c, x + 24 * s, y - 15 * s, 26 * s, 0.8, spark); for (let i = 0; i < 5; i++) { const u = posmod(ph + 0.1, 1) * 6, ang = -0.4 - i * 0.5; c.fillStyle = rgba(spark, 0.9); c.fillRect(x + 24 * s + Math.cos(ang) * u * 12 * s, y - 15 * s + Math.sin(ang) * u * 10 * s, 2, 2); } } }
function smithBody(c, x, y, s, col) { c.fillStyle = col; c.fillRect(x + 10 * s, y - 14 * s, 26 * s, 6 * s); c.fillRect(x + 16 * s, y - 8 * s, 12 * s, 8 * s);
  c.beginPath(); c.moveTo(x - 10 * s, y); c.lineTo(x - 12 * s, y - 26 * s); c.quadraticCurveTo(x - 2 * s, y - 40 * s, x + 8 * s, y - 28 * s); c.lineTo(x + 6 * s, y); c.closePath(); c.fill(); c.beginPath(); c.arc(x - 2 * s, y - 40 * s, 7 * s, 0, 7); c.fill();
  c.fillRect(x - 9 * s, y - 46 * s, 14 * s, 4 * s); c.beginPath(); c.moveTo(x - 8 * s, y - 45 * s); c.lineTo(x - 14 * s, y - 54 * s); c.lineTo(x - 5 * s, y - 46 * s); c.fill(); }
function obsidianSpire(c, x, y, h, w, col, colL, crack) { c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w * 0.2, y - h * 0.7); c.lineTo(x, y - h); c.lineTo(x + w * 0.25, y - h * 0.6); c.lineTo(x + w / 2, y); c.closePath(); c.fill();
  c.fillStyle = colL; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w * 0.2, y - h * 0.7); c.lineTo(x, y - h); c.lineTo(x - w * 0.05, y); c.closePath(); c.fill();
  if (crack) { c.strokeStyle = crack; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + w * 0.05, y - h * 0.85); c.lineTo(x - w * 0.06, y - h * 0.55); c.lineTo(x + w * 0.1, y - h * 0.3); c.lineTo(x, y); c.stroke(); } }
function steamVent(c, x, y, t, k, col, a, s) { for (let i = 0; i < 5; i++) { const u = posmod(t * 0.45 + i / 5 + k * 0.29, 1); c.fillStyle = rgba(col, a * (1 - u) * Math.min(1, u * 5)); c.beginPath(); c.arc(x + Math.sin(u * 5 + k) * s * 0.4, y - u * s * 5, s * (0.4 + u * 1.2), 0, 7); c.fill(); } }
function plume(c, x, y, t, col, a, s, seed) { for (let i = 0; i < 9; i++) { const u = posmod(t * 0.05 + i / 9 + seed, 1); c.fillStyle = rgba(col, a * Math.min(1, u * 4) * (1 - u * 0.85)); c.beginPath(); c.arc(x + Math.sin(u * 3 + i) * s * 0.3 + u * s * 1.4, y - u * s * 5.5, s * (0.35 + u * 1.1), 0, 7); c.fill(); } }


/* ---------- NEXT-AREA CUE (room 1 -> room 2 "Magma Cataracts & Crucible Descent"), approved by Magaiver Dec 6 ----------
   The crater's inner throat seen across the rim, near the end of the room: a basalt wall split by a straight, stepped
   glowing shaft that drops into the mountain, lava cataracts pouring over its lip, a giant smelter crucible on a gantry
   tipping molten steel down the descent, and chain-lift cages sinking into the glow. Drawn inside layer 6 (cascades),
   so there are still exactly 12 layers; the static part is pre-baked, only falls/cages/sparks/glow move per frame. */
const CUE_K = 0.55;
function cueStat(c, x, P) { c.save(); c.translate(x, 110); c.scale(CUE_K, CUE_K); c.translate(-x, -110); cueStatBody(c, x, P); c.restore(); }
function cueAnim(c, x, t, P) { c.save(); c.translate(x, 110); c.scale(CUE_K, CUE_K); c.translate(-x, -110); cueAnimBody(c, x, t, P); c.restore(); }
function cueStatBody(c, x, P) {
  const wall = qq(mix(P.nearD, P.mid, 0.25)), wallL = qq(mix(P.nearL, P.mid, 0.3)), wallD = qq(mix(P.nearD, '#000000', 0.35)); // darker than the cliffs around it so the wall reads as one mass
  const top = [[-330, -120], [-290, -210], [-250, -190], [-215, -300], [-170, -280], [-130, -360], [-95, -330], [-60, -400], [-40, -390], [40, -395], [70, -410], [115, -350], [160, -370], [205, -290], [250, -300], [300, -190], [340, -130]];
  c.fillStyle = wall; c.beginPath(); c.moveTo(x - 330, 110); for (const [dx, y] of top) c.lineTo(x + dx, y); c.lineTo(x + 340, 110); c.closePath(); c.fill();
  basaltCols(c, { x0: x - 320, x1: x - 90 }, 70, 913, -250, 110, wall, wallL, wallD, 80);
  basaltCols(c, { x0: x + 100, x1: x + 330 }, 70, 917, -260, 110, wall, wallL, wallD, 80);
  // the throat: a straight-sided shaft, widening slightly toward the bottom, lit from below
  const sh = [[-40, -330], [-52, -200], [-58, -60], [-70, 110]], shR = [[44, -330], [56, -200], [62, -60], [74, 110]];
  const g = c.createLinearGradient(0, -330, 0, 110); g.addColorStop(0, qq(P.lavaD)); g.addColorStop(0.55, qq(P.lava)); g.addColorStop(1, qq(P.lavaL));
  c.fillStyle = g; c.beginPath(); for (const [dx, y] of sh) c.lineTo(x + dx, y); for (let i = shR.length - 1; i >= 0; i--) c.lineTo(x + shR[i][0], shR[i][1]); c.closePath(); c.fill();
  // stepped dark shaft walls (reads as a deep slot, not a flame)
  c.fillStyle = wallD; for (let i = 0; i < 6; i++) { const y = -300 + i * 70; c.fillRect(x - 60 + i * 2, y, 18, 46); c.fillRect(x + 46 - i * 2, y + 30, 18, 46); }
  // switchback walkway inside the shaft (the Crucible Descent)
  c.fillStyle = qq(P.iron); for (let i = 0; i < 6; i++) { const y = -260 + i * 60, l = i % 2 ? x - 46 : x - 4; c.fillRect(l, y, 54, 4); }
  // lava-lit edges: shaft rims + the wall's skyline
  c.lineJoin = 'round'; c.strokeStyle = qq(P.lava); c.lineWidth = 4; c.beginPath(); for (const [dx, y] of sh) c.lineTo(x + dx, y); c.stroke(); c.beginPath(); for (const [dx, y] of shR) c.lineTo(x + dx, y); c.stroke();
  c.globalAlpha = 0.7; c.strokeStyle = qq(mix(P.nearL, P.lava, 0.35)); c.lineWidth = 2; c.beginPath(); for (const [dx, y] of top) c.lineTo(x + dx, y); c.stroke(); c.globalAlpha = 1;
  // gantry + crane arm over the lip
  c.fillStyle = qq(P.iron); c.fillRect(x - 210, -450, 12, 70); c.fillRect(x - 214, -458, 290, 12); c.fillRect(x + 66, -458, 10, 30);
  c.beginPath(); c.moveTo(x - 198, -446); c.lineTo(x - 140, -458); c.lineTo(x - 198, -410); c.fill();
  c.strokeStyle = qq(P.ironL); c.lineWidth = 2.5; c.beginPath(); c.moveTo(x + 10, -446); c.lineTo(x - 14, -398); c.moveTo(x + 10, -446); c.lineTo(x + 40, -398); c.stroke();
  // the crucible, tipped toward the throat
  c.save(); c.translate(x + 12, -384); c.rotate(-0.45); c.fillStyle = qq(P.iron); c.beginPath(); c.moveTo(-40, -16); c.lineTo(40, -16); c.lineTo(30, 32); c.lineTo(-30, 32); c.closePath(); c.fill();
  c.fillStyle = qq(P.ironL); c.fillRect(-44, -20, 88, 6); c.fillStyle = qq(P.lavaL); c.fillRect(-36, -14, 72, 5); c.restore();
  // cataract cores over the lip + the pour from the crucible
  lavaFallStatic(c, x - 190, -205, 110, 22, P); lavaFallStatic(c, x + 215, -215, 110, 26, P); lavaFallStatic(c, x - 20, -372, -320, 12, P);
  c.fillStyle = qq(P.lavaD); c.beginPath(); c.ellipse(x, 108, 330, 10, 0, 0, 7); c.fill(); c.fillStyle = qq(P.lava); c.beginPath(); c.ellipse(x, 108, 270, 6, 0, 0, 7); c.fill();
}
function cueAnimBody(c, x, t, P) {
  const pu = 0.8 + 0.2 * Math.sin(t * 1.3);
  glow(c, x + 4, 40, 220 * pu, 0.45, qq(P.glow)); glow(c, x + 4, -150, 120, 0.4 * pu, qq(P.lava));
  glow(c, x - 18, -330, 120, 0.75, qq(P.lavaL)); glow(c, x + 10, -388, 80, 0.6 * pu, qq(P.glow)); // brighter crucible pour
  lavaFall(c, x - 190, -205, 110, 22, t, P, 11); lavaFall(c, x + 215, -215, 110, 26, t, P, 12); lavaFall(c, x - 20, -372, -320, 12, t * 1.3, P, 13);
  for (let i = 0; i < 2; i++) { const u = posmod(t * 0.07 + i * 0.5, 1), cx = x - 26 + i * 56, y = -300 + u * 380; // chain-lift cages sinking into the glow
    c.strokeStyle = rgba(qq(P.ironL), 0.9); c.lineWidth = 1.8; c.beginPath(); c.moveTo(cx, -330); c.lineTo(cx, y - 14); c.stroke();
    c.fillStyle = rgba(qq(P.iron), 1 - u * 0.6); c.fillRect(cx - 10, y - 14, 20, 18); c.fillStyle = rgba(qq(P.lavaL), 0.6 * (1 - u)); c.fillRect(cx - 7, y - 10, 14, 4); }
  for (let i = 0; i < 10; i++) { const u = posmod(t * 0.25 + i / 10, 1); c.fillStyle = rgba(qq(P.ember), (1 - u) * 0.9); c.fillRect(x - 50 + ((i * 37) % 100) + Math.sin(t * 2 + i) * 6, 90 - u * 420, 3, 3); }
}

/* ---------- ROOM 1 · Crater Rim & Basalt Fissure (heat 0) ---------- */
function room1() {
  const P = heatPal(0), haze = mix(P.haze, P.skyL, 0.45);
  const fRidge = x => 60 + 30 * nz(x * 0.7, 3) + 18 * nz(x * 2.1, 5), fCliff = x => -40 + 40 * nz(x * 0.9, 9), fShelf = x => 96 + 5 * nz(x, 11), fNear = x => 112 + 6 * nz(x * 1.3, 13), fBank = x => 118 + 5 * nz(x * 1.5, 17);
  const L = [];
  const add = (o) => { L.push(Object.assign({ hz: 0, fillAbove: null, fillBelow: null }, o)); };
  // 1 BACK · sky
  add({ id: 'sky', name: 'Night sky: ash-violet gradient, dim stars, ash clouds under-lit by the eruption (drifting)', grp: 'back', sx: 0.01, sy: 0.02, yr: [-560, 300], fillAbove: P.skyT, fillBelow: P.skyL,
    stat: (c, V) => { skyGrad(c, V, P, -330, 140); bandGrad(c, V, -260, -80, P.smoke, 0, 0.35, 0); bandGrad(c, V, -40, 120, P.skyL, 0, 0.35, 0.2); each(V, 26, 0, 111, (x, k, R) => { if (R(1) < 0.55) return; c.fillStyle = rgba('#e8d8f0', 0.25 + R(2) * 0.4); c.fillRect(x, -300 + R(3) * 230, 1.3, 1.3); }, 1); },
    anim: (c, V, t) => { fogBand(c, V, -190, 160, P.smoke, 0.55, 3, t, 1); fogBand(c, V, -120, 120, '#5a2a24', 0.4, -2, t, 2); } });
  // 2 BACK · far ridges
  add({ id: 'ridges', name: 'Far range: jagged ridges with glowing lava rivers', grp: 'back', sx: 0.05, sy: 0.05, hz: 0.35, yr: [-40, 200], fillBelow: mix(mix(P.far, P.mid, 0.5), haze, 0.35),
    stat: (c, V) => { ridgeFill(c, V, fRidge, qq(mix(P.far, P.mid, 0.5)), 8); c.lineCap = 'round'; each(V, 520, 100, 141, (x, k, R) => { c.strokeStyle = qq(P.lava); c.lineWidth = 2; let px = x, py = fRidge(x) + 4; c.beginPath(); c.moveTo(px, py); for (let i = 0; i < 7; i++) { px += (R(i + 2) - 0.4) * 40; py += 12; c.lineTo(px, py); } c.stroke(); }); },
    anim: (c, V, t) => each(V, 520, 100, 141, (x, k) => glow(c, x + 20, fRidge(x) + 40, 60, 0.25 + 0.12 * Math.sin(t * 1.2 + k), qq(P.glow))) });
  // 3 BACK · colossal landmark
  add({ id: 'volcano', name: 'Colossal landmark: the erupting volcano cone (ash plume, lightning, lava bombs)', grp: 'back', sx: 0.08, sy: 0.07, hz: 0.25, yr: [-260, 200], fillBelow: mix(P.far, haze, 0.25), place: 'mid',
    stat: (c, V) => { const cx = V.cx; volcano(c, cx, 110, 1100, 330, qq(P.far), qq(P.farL), qq(P.lava)); volcano(c, cx - 620, 110, 520, 150, qq(mix(P.far, P.skyM, 0.3)), qq(P.farL), null); volcano(c, cx + 580, 110, 600, 170, qq(mix(P.far, P.skyM, 0.3)), qq(P.farL), null); },
    anim: (c, V, t) => { const cx = V.cx + 6, pu = 0.7 + 0.3 * Math.sin(t * 1.7); glow(c, cx, -220, 140 * pu, 0.55, qq(P.glow)); glow(c, cx, -210, 60, 0.8 * pu, qq(P.lavaL)); plume(c, cx, -230, t, qq(P.smoke), 0.7, 46, 0.1);
      const fl = posmod(t, 7.3); if (fl < 0.18 || (fl > 0.3 && fl < 0.38)) { c.strokeStyle = 'rgba(232,224,255,0.85)'; c.lineWidth = 2; c.beginPath(); let px = cx + 24, py = -360; c.moveTo(px, py); const seed = Math.floor(t / 7.3); for (let i = 0; i < 6; i++) { px += (hh2(seed, i) - 0.5) * 40; py += 22; c.lineTo(px, py); } c.stroke(); glow(c, cx + 24, -320, 160, 0.35, '#b8a8ff'); }
      for (let i = 0; i < 4; i++) { const u = posmod(t * 0.35 + i * 0.25, 1), dx = (i % 2 ? 1 : -1) * (80 + i * 30) * u; const yy = -225 - Math.sin(u * Math.PI) * 120 + u * u * 90; c.fillStyle = rgba(qq(P.lavaL), 1 - u * 0.6); c.fillRect(cx + dx - 2.5, yy - 2.5, 5, 5); glow(c, cx + dx, yy, 12, 0.6 * (1 - u), qq(P.glow)); } } });
  // 4 BACK · horizon haze
  add({ id: 'haze', name: 'Horizon ash haze (drifting)', grp: 'back', sx: 0.12, sy: 0.12, yr: [10, 180],
    stat: (c, V) => bandGrad(c, V, 20, 170, qq(P.haze), 0, 0.4, 0.15), anim: (c, V, t) => fogBand(c, V, 70, 130, qq(P.smoke), 0.35, 6, t, 3) });
  // 5 MIDDLE · mid structures
  add({ id: 'outpost', name: 'Forge-Smith smelter outpost on the basalt cliffs: chimneys, ore-cart cable, lit windows', grp: 'middle', sx: 0.22, sy: 0.22, hz: 0.4, yr: [-190, 200], fillBelow: mix(P.mid, haze, 0.4),
    stat: (c, V) => { ridgeFill(c, V, fCliff, qq(P.mid), 8); basaltCols(c, V, 300, 241, 0, 210, qq(P.mid), qq(P.midL), qq(P.midD), 50, 0.75);
      each(V, 900, 200, 242, (x) => { const by = fCliff(x) - 4; c.fillStyle = qq(P.midD); c.fillRect(x - 70, by - 70, 140, 74); c.beginPath(); c.moveTo(x - 80, by - 70); c.lineTo(x, by - 110); c.lineTo(x + 80, by - 70); c.fill(); c.fillRect(x + 34, by - 150, 18, 80); c.fillRect(x - 50, by - 130, 14, 60);
        c.fillStyle = qq('#1a0e0c'); for (let i = 0; i < 3; i++) c.fillRect(x - 50 + i * 38, by - 50, 16, 22); c.strokeStyle = qq(P.iron); c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + 70, by - 60); c.quadraticCurveTo(x + 250, by - 20, x + 430, by - 80); c.stroke(); }, 0.2); },
    anim: (c, V, t) => each(V, 900, 200, 242, (x, k) => { const by = fCliff(x) - 4; for (let i = 0; i < 3; i++) { const f = 0.7 + 0.3 * Math.sin(t * 4 + i + k); c.fillStyle = rgba(qq(P.glow), 0.7 * f); c.fillRect(x - 50 + i * 38, by - 50, 16, 22); glow(c, x - 42 + i * 38, by - 40, 22, 0.4 * f, qq(P.glow)); }
      smoke(c, x + 43, by - 152, t, k, qq(P.smoke), 0.5, 14, 120, 40); smoke(c, x - 43, by - 132, t + 3, k + 1, qq(P.smoke), 0.4, 10, 90, 30); const u = posmod(t * 0.08 + k * 0.3, 1); c.fillStyle = qq(P.iron); c.fillRect(lerp(x + 70, x + 430, u) - 6, by - 60 + Math.sin(u * Math.PI) * 28 - u * 20, 12, 9); }, 0.2) });
  // 6 MIDDLE · ground plain / props into the distance
  add({ id: 'cascades', name: 'Basalt cliff faces with lava cascades spilling into fissure pools + NEXT-AREA CUE near the exit: the Crucible Descent (lava shaft, cataracts, tipping crucible, chain lifts)', grp: 'middle', sx: 0.32, sy: 0.32, hz: 0.28, yr: [-230, 210], fillBelow: mix(mix(P.mid, P.near, 0.5), haze, 0.28),
    stat: (c, V) => { fillDown(c, V, 100, qq(mix(P.mid, P.near, 0.5))); if (V.x1 > V.cue - 200 && V.x0 < V.cue + 200) cueStat(c, V.cue, P); each(V, 620, 160, 322, (x, k, R) => { if (Math.abs(x - V.cue) < 260) return; const cy = -100 + R(1) * 40, col = qq(mix(P.mid, P.near, 0.5)); basaltCols(c, { x0: x - 100, x1: x - 20 }, 60, k * 5 + 330, cy - 10, 170, col, qq(P.midL), qq(P.midD), 60); basaltCols(c, { x0: x + 20, x1: x + 100 }, 60, k * 5 + 331, cy + 10, 170, col, qq(P.midL), qq(P.midD), 60);
      c.fillStyle = col; c.fillRect(x - 40, cy - 6, 80, 40); lavaFallStatic(c, x, cy, 100, 22 + R(2) * 14, P); c.fillStyle = qq(P.lavaD); c.beginPath(); c.ellipse(x, 104, 70, 9, 0, 0, 7); c.fill(); c.fillStyle = qq(P.lava); c.beginPath(); c.ellipse(x, 104, 58, 6, 0, 0, 7); c.fill(); }, 0.3); },
    anim: (c, V, t) => { each(V, 620, 160, 322, (x, k, R) => { if (Math.abs(x - V.cue) >= 260) lavaFall(c, x, -100 + R(1) * 40, 100, 22 + R(2) * 14, t, P, k); }, 0.3); if (V.x1 > V.cue - 200 && V.x0 < V.cue + 200) cueAnim(c, V.cue, t, P); } });
  // 7 MIDDLE · near relics: smelter shelf
  add({ id: 'shelf', name: 'Smelter shelf: Forge-Smiths hammering at anvils, braziers, ore carts, glowing fissures + steam', grp: 'middle', sx: 0.5, sy: 0.5, hz: 0.1, yr: [-120, 210], fillBelow: mix(P.near, haze, 0.1),
    stat: (c, V) => { ridgeFill(c, V, fShelf, qq(P.near), 8);
      each(V, 560, 200, 581, (x, k, R) => { const h = 50 + R(1) * 90; if (R(5) < 0.5) basaltCols(c, { x0: x - 60, x1: x + 60 }, 120, k * 7 + 581, fShelf(x) - h, fShelf(x) + 6, qq(P.near), qq(P.nearL), qq(P.nearD), 40); c.strokeStyle = qq(P.lavaD); c.lineWidth = 3; c.beginPath(); c.moveTo(x + 70, fShelf(x) + 6); c.lineTo(x + 90, fShelf(x) - 2); c.lineTo(x + 130, fShelf(x) + 8); c.lineTo(x + 170, fShelf(x) + 2); c.stroke(); });
      each(V, 380, 100, 421, (x, k, R) => { const y = fShelf(x); c.fillStyle = qq(P.nearL); c.fillRect(x - 40, y - 30, 8, 30); c.fillRect(x - 46, y - 34, 20, 6); if (R(1) < 0.5) { c.fillStyle = qq(P.iron); c.fillRect(x + 60, y - 18, 34, 14); c.fillStyle = qq(mix(P.lavaD, P.near, 0.3)); c.beginPath(); c.arc(x + 77, y - 18, 12, Math.PI, 0); c.fill(); } if (R(2) < 0.6) smithBody(c, x + 10, y, 0.8, qq(P.nearD)); }); },
    anim: (c, V, t) => { each(V, 380, 100, 421, (x, k, R) => { const y = fShelf(x), f = 0.75 + 0.25 * Math.sin(t * 7 + k * 3); glow(c, x - 36, y - 42, 40 * f, 0.55, qq(P.glow)); c.fillStyle = rgba(qq(P.lavaL), 0.9); c.beginPath(); c.moveTo(x - 42, y - 34); c.quadraticCurveTo(x - 36, y - 52 - 5 * Math.sin(t * 9 + k), x - 30, y - 34); c.fill(); if (R(2) < 0.6) smith(c, x + 10, y, 0.8, t, k, qq(P.nearD), qq(P.ember)); });
      each(V, 560, 200, 581, (x, k, R) => { const pu = 0.6 + 0.4 * Math.sin(t * 1.5 + k); glow(c, x + 120, fShelf(x) + 2, 50, 0.35 * pu, qq(P.glow)); if (R(3) < 0.6) steamVent(c, x + 110, fShelf(x) - 2, t, k, '#8a7a80', 0.25, 10); }); } });
  // 8 BEHIND PLAYFIELD · back bank
  add({ id: 'bank', name: 'Back bank (x0.85): rubble, obsidian shards, cooling lava puddles', grp: 'behind', sx: 0.85, sy: 0.85, yr: [80, 220], fillBelow: P.bank,
    stat: (c, V) => { ridgeFill(c, V, fBank, qq(P.bank), 6); each(V, 170, 40, 851, (x, k, R) => { const y = fBank(x) + 2; if (R(1) < 0.4) obsidianSpire(c, x, y, 14 + R(2) * 16, 12 + R(3) * 8, qq(P.nearD), qq(P.nearL), null); else if (R(1) < 0.65) { c.fillStyle = qq(P.lavaD); c.beginPath(); c.ellipse(x, y + 2, 22, 3, 0, 0, 7); c.fill(); } else { c.fillStyle = qq(P.nearD); c.beginPath(); c.arc(x, y, 6 + R(2) * 6, Math.PI, 0); c.fill(); } }); },
    anim: (c, V, t) => each(V, 170, 40, 851, (x, k, R) => { const r = R(1); if (r >= 0.4 && r < 0.65) glow(c, x, fBank(x) + 3, 22, 0.3 + 0.15 * Math.sin(t * 2 + k), qq(P.glow)); }) });
  // 9 BEHIND PLAYFIELD · depth veil (screen)
  add({ id: 'veil', name: 'Depth veil: darkens everything behind the playfield', grp: 'behind', screen: true });
  // 10 PLAYFIELD · game tiles (drawn by the renderer)
  add({ id: 'tiles', name: 'PLAYFIELD: the game\'s own Brimstone tiles (1.0), untouched', grp: 'tiles', game: true });
  // 11 FRONT · foreground over the player, world-stuck (1.0)
  add({ id: 'front', name: 'FRONT (x1.0, world-stuck): basalt pillars + obsidian spires over the player; fade to 50% via frontOcclusion', grp: 'front', world: true });
  // 12 FRONT · weather/particles
  add({ id: 'weather', name: 'Weather: falling ash flakes + rising embers (self-moving, world-stuck)', grp: 'front', particles: true });
  return { P, haze, L, veil: ['rgba(10,6,14,0.16)', 'rgba(10,6,14,0.08)', 'rgba(10,6,14,0.34)'] };
}

/* ---------- front props for room 1, in WORLD pixels (parallax 1.0) ---------- */
function frontProps(room, stage) {
  const P = room.P, out = [], W = stage.worldWidth, F = stage.floorY, H = stage.worldHeight;
  const plats = (stage.platforms || []).filter(p => p.x >= 0 && p.x < W);
  const gapAt = (x) => !plats.some(p => !p.oneWay && x >= p.x && x <= p.x + p.w && p.y >= F - 8);
  const blockedNear = (x) => (stage.interactables || []).some(it => Math.abs(it.x - x) < 170) || Math.abs(x - stage.exitDoorX) < 260 || Math.abs(x - stage.bossZoneStartX) < 200;
  for (let k = 0, x = 380; x < W - 120; k++, x += 520 + hh2(k, 9) * 360) {
    if (blockedNear(x)) continue;
    const r = hh2(k, 3);
    if (r < 0.42 && !gapAt(x)) { // tall basalt pillar standing in the foreground, base below the floor line
      const w = 70 + hh2(k, 4) * 40, h = 520 + hh2(k, 5) * 260;
      const s = spr('bv1pil' + k, w + 24, h + 40, w / 2 + 12, h, g => { const cols = 3; for (let i = 0; i < cols; i++) { const cw = w / cols, x0 = -w / 2 + i * cw, top = -h + hh2(k, 20 + i) * 70; g.fillStyle = i === 0 ? mix(P.fg, P.nearD, 0.7) : P.fg; g.beginPath(); g.moveTo(x0, 30); g.lineTo(x0, top + 6); g.lineTo(x0 + 3, top); g.lineTo(x0 + cw - 3, top + 3); g.lineTo(x0 + cw, top + 8); g.lineTo(x0 + cw, 30); g.closePath(); g.fill(); g.fillStyle = mix(P.fg, '#000000', 0.4); for (let j = 1; j < 6; j++) g.fillRect(x0, top + (h * j) / 6 + hh2(k, j + i * 7) * 20, cw, 2); }
        g.strokeStyle = rgba(P.lava, 0.55); g.lineWidth = 2; g.beginPath(); g.moveTo(-w * 0.1, -h * 0.5); g.lineTo(w * 0.05, -h * 0.35); g.lineTo(-w * 0.08, -h * 0.18); g.lineTo(w * 0.04, 0); g.stroke(); });
      out.push({ x, y: F + 30, s, kind: 'pillar', glowY: F - h * 0.25 });
    } else { // cluster of obsidian spires breaking the floor line
      const w = 60 + hh2(k, 4) * 50, h = 90 + hh2(k, 5) * 110;
      const s = spr('bv1sp' + k, w * 1.8 + 20, h + 50, w * 0.9 + 10, h + 4, g => { obsidianSpire(g, 0, 40, h + 40, w, P.fg, mix(P.fg, P.nearD, 0.6), rgba(P.lava, 0.5)); obsidianSpire(g, w * 0.45, 40, (h + 40) * 0.6, w * 0.6, P.fg, P.fg, null); obsidianSpire(g, -w * 0.5, 40, (h + 40) * 0.45, w * 0.5, P.fg, mix(P.fg, P.nearD, 0.4), null); });
      out.push({ x, y: (gapAt(x) ? F + 60 : F + 36), s, kind: 'spire', glowY: F + 20 });
    }
  }
  return out;
}

export function createBrimstoneV1Art() {
  let lowBuf = null, lowCtx = null, veilG = null, room = null, roomKey = '', baked = [], props = [], bakeW = 0, bakeH = 0, isoLayer = -1, hidden = new Set(), lastBakeMs = 0;
  const LW = 960, LH = 540;
  function bakeLayer(Ly, stage, Zs, vw, zoom) {
    if (Ly.screen || Ly.game || Ly.world || Ly.particles || !Ly.stat) return null;
    const halfW = vw / 2 / Zs, span = (stage.worldWidth * zoom * Ly.sx) / Zs;
    const x0 = Math.floor(-halfW - 40), x1 = Math.ceil(span + halfW + 40), cx = span / 2, cue = span - halfW * 0.07; // cue sits a bit right of centre when the camera reaches the exit
    const yr = Ly.yr, hpx = Math.ceil((yr[1] - yr[0]) * Zs), cwU = CHUNK / Zs;
    const chunks = [];
    for (let cx0 = x0; cx0 < x1; cx0 += cwU) {
      const cw = Math.min(cwU, x1 - cx0), wpx = Math.ceil(cw * Zs);
      const cv = document.createElement('canvas'); cv.width = Math.max(1, wpx); cv.height = Math.max(1, hpx);
      const g = cv.getContext('2d'); g.setTransform(Zs, 0, 0, Zs, -cx0 * Zs, -yr[0] * Zs); g.beginPath(); g.rect(cx0, yr[0], cw, yr[1] - yr[0]); g.clip();
      HZ.col = room.haze; HZ.d = Ly.hz || 0; Ly.stat(g, { x0: cx0, x1: cx0 + cw, y0: yr[0], y1: yr[1], cx, cue }); HZ.d = 0;
      chunks.push({ cv, lx: cx0, lw: cw });
    }
    return { chunks, Zs, cx, cue };
  }
  function ensure(stage, vw, vh, zoom) {
    const key = stage.raidId + ':' + (stage.roomNumber || 1) + ':' + stage.worldWidth + ':' + zoom.toFixed(3);
    const Zs = Math.min(1.6, (vh / LH) * Z);
    if (room && key === roomKey && vw === bakeW && vh === bakeH) return;
    const t0 = performance.now();
    room = room1(); roomKey = key; bakeW = vw; bakeH = vh; veilG = null;
    baked = room.L.map(Ly => bakeLayer(Ly, stage, Zs, vw, zoom));
    props = frontProps(room, stage);
    lastBakeMs = performance.now() - t0;
  }
  function layerView(Ly, b, Zs, camX, zoom, D, vw, vh) {
    const ox = (camX * zoom * Ly.sx) / Zs, oy = D * Ly.sy, halfW = vw / 2 / Zs, halfH = vh / 2 / Zs;
    return { ox, oy, V: { x0: ox - halfW - 4, x1: ox + halfW + 4, y0: oy - halfH - 4, y1: oy + halfH + 4, cx: b ? b.cx : ox, cue: b ? b.cue : 1e9 } };
  }
  return {
    LW, LH,
    layers() { return room ? room.L : room1().L; },
    stats() { return { bakeMs: lastBakeMs, props: props.length, layers: room ? room.L.length : 0 }; },
    setIso(i) { isoLayer = i == null ? -1 : i; },
    setHidden(i, on) { if (on) hidden.add(i); else hidden.delete(i); },
    show(i) { return isoLayer >= 0 ? i === isoLayer : !hidden.has(i); },
    /** Back + middle + behind-playfield layers, screen space. */
    render(ctx, stage, camX, camY, zoom, offsetY, vw, vh, time) {
      // High-DPR screens (phones): the baked layers are already at CSS resolution, so compose layers 1-9 into one
      // CSS-size buffer and draw it once, instead of blending every layer at 2x device pixels (fill-rate bound).
      const dpr = ctx.canvas && vw > 0 ? ctx.canvas.width / vw : 1;
      if (dpr > 1.2) {
        const w = Math.ceil(vw), h = Math.ceil(vh);
        if (!lowBuf || lowBuf.width !== w || lowBuf.height !== h) { lowBuf = document.createElement('canvas'); lowBuf.width = w; lowBuf.height = h; lowCtx = lowBuf.getContext('2d'); veilG = null; }
        lowCtx.setTransform(1, 0, 0, 1, 0, 0); lowCtx.clearRect(0, 0, w, h);
        this.renderLayers(lowCtx, stage, camX, camY, zoom, offsetY, vw, vh, time);
        ctx.drawImage(lowBuf, 0, 0, w, h);
        return true;
      }
      if (lowBuf) { lowBuf = null; lowCtx = null; veilG = null; }
      return this.renderLayers(ctx, stage, camX, camY, zoom, offsetY, vw, vh, time);
    },
    renderLayers(ctx, stage, camX, camY, zoom, offsetY, vw, vh, time) {
      ensure(stage, vw, vh, zoom);
      const Zs = Math.min(1.6, (vh / LH) * Z);
      const floorScreenY = vh / 2 + offsetY + (stage.floorY - camY) * zoom;
      const D = G - (floorScreenY - vh / 2) / Zs;
      if (isoLayer >= 0) { ctx.fillStyle = '#34343a'; ctx.fillRect(0, 0, vw, vh); }
      for (let i = 0; i < room.L.length; i++) {
        const Ly = room.L[i]; if (Ly.game || Ly.world || Ly.particles || !this.show(i)) continue;
        if (Ly.screen) { if (!veilG) { const v = room.veil; veilG = ctx.createLinearGradient(0, 0, 0, vh); veilG.addColorStop(0, v[0]); veilG.addColorStop(0.7, v[1]); veilG.addColorStop(1, v[2]); } ctx.fillStyle = veilG; ctx.fillRect(0, 0, vw, vh); continue; }
        const b = baked[i]; const { ox, oy, V } = layerView(Ly, b, Zs, camX, zoom, D, vw, vh);
        const sx0 = vw / 2 - ox * Zs, sy0 = vh / 2 - oy * Zs; // screen pos of layer origin
        if (Ly.fillAbove) { const yTop = sy0 + Ly.yr[0] * Zs; if (yTop > 0) { ctx.fillStyle = Ly.fillAbove; ctx.fillRect(0, 0, vw, Math.ceil(yTop) + 1); } }
        if (b) for (const ch of b.chunks) { const x = sx0 + ch.lx * Zs; const w = ch.cv.width * (Zs / b.Zs); if (x > vw || x + w < 0) continue; ctx.drawImage(ch.cv, Math.round(x), Math.round(sy0 + Ly.yr[0] * Zs), Math.ceil(w), Math.ceil(ch.cv.height * (Zs / b.Zs))); }
        if (Ly.fillBelow) { const yb = sy0 + Ly.yr[1] * Zs; if (yb < vh) { ctx.fillStyle = Ly.fillBelow; ctx.fillRect(0, Math.floor(yb) - 1, vw, vh - yb + 2); } }
        if (Ly.anim) { ctx.save(); ctx.transform(Zs, 0, 0, Zs, sx0, sy0); HZ.col = room.haze; HZ.d = Ly.hz || 0; Ly.anim(ctx, V, time); HZ.d = 0; ctx.restore(); }
      }
      return true;
    },
    /** Front layers (11 foreground, 12 weather) in WORLD space. Caller sets the world camera transform. */
    renderFrontWorld(ctx, stage, camX, camY, zoom, vw, vh, time, alphaWorld, slotBase) {
      if (!room) return false;
      const P = room.P, n = room.L.length, iF = n - 2, iW = n - 1;
      const halfW = vw / 2 / zoom + 200, halfH = vh / 2 / zoom + 200;
      if (this.show(iF)) for (let j = 0; j < props.length; j++) {
        const e = props[j], s = e.s, x = e.x - s.ox, y = e.y - s.oy;
        if (x > camX + halfW || x + s.w < camX - halfW) continue;
        const a = alphaWorld ? alphaWorld(slotBase + (j % 32), x, y, s.w, s.h) : 1;
        ctx.globalAlpha = a; ctx.drawImage(s.cv, x, y, s.w, s.h); ctx.globalAlpha = 1;
        const pu = 0.55 + 0.45 * Math.sin(time * 1.6 + j * 1.3); glow(ctx, e.x, e.glowY, e.kind === 'pillar' ? 46 : 30, 0.28 * pu * a, P.glow);
      }
      if (this.show(iW)) { // weather: ash drifting down, embers rising, wrapped around the camera (world-stuck)
        const bw = halfW * 2, bh = halfH * 2, bx = camX - halfW, by = camY - halfH;
        for (let i = 0; i < 46; i++) { const x = bx + posmod(hh2(i, 1201) * 4000 - time * 22 + Math.sin(time * 0.7 + i) * 18, bw), y = by + posmod(hh2(i, 1202) * 4000 + time * (26 + hh2(i, 1203) * 24), bh); ctx.fillStyle = rgba('#8a7c86', 0.35 + 0.35 * hh2(i, 1204)); ctx.fillRect(x, y, 4, 2); }
        for (let i = 0; i < 22; i++) { const x = bx + posmod(hh2(i, 1211) * 4000 + time * 10 + Math.sin(time * 0.9 + i) * 16, bw), y = by + posmod(hh2(i, 1212) * 4000 - time * (50 + hh2(i, 1213) * 40), bh); const tw = 0.6 + 0.4 * Math.sin(time * 3 + i); glow(ctx, x, y, 9, 0.5 * tw, P.glow); ctx.fillStyle = rgba(P.ember, 0.85 * tw); ctx.fillRect(x - 1.5, y - 1.5, 3, 3); }
      }
      return true;
    },
  };
}
let _inst = null;
export function getBrimstoneV1Art() { if (!_inst) _inst = createBrimstoneV1Art(); return _inst; }

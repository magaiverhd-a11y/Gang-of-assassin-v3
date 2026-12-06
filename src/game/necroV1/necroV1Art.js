// @ts-nocheck
/* Weeping Necropolis bg v2 (room 1). Code-built art only: no images, no ctx.filter. Source: art-src in the bg-v1 workdir (ported from the 2026-12-05 mockup). v2: next-area cue (room 2's Wailing Belfry) in layer 7; layer 3 horizon landmark toned down to a ruined cathedral. */
let _inst = null;
export function getNecroV1Art() { if (!_inst) _inst = createNecroV1Art(); return _inst; }
// ===== Weeping Necropolis BG mockup v1 — core utils =====

function R(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function hex2rgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function rgb2hex(r) { return '#' + r.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function mix(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]); }
function rgba(h, a) { const c = hex2rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }
function lighten(h, t) { return mix(h, '#ffffff', t); }
function darken(h, t) { return mix(h, '#000000', t); }
function mk(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return { c, g: c.getContext('2d') }; }
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// ---- Palette: baseline (map 1, moonlit slate-blue) -> extreme (map 5, deep lich violet).
// Every map is an even lerp step t = 0, .25, .5, .75, 1 so the cadence never jumps back.
const PAL_A = { skyTop: '#0b1a2c', skyMid: '#1d3854', skyHor: '#4a6e8c', far: '#2c4862', mid: '#182c42', near: '#0e1a2a', stone: '#5a7188', stoneDk: '#29384a', rim: '#acd6f2', fog: '#5f84a3', moon: '#eef7ff', soul: '#9fe8ff', candle: '#ffc870', leaf: '#25433f', accent: '#38bdf8', blood: '#4b2c3c' };
const PAL_B = { skyTop: '#16071f', skyMid: '#300f46', skyHor: '#66327e', far: '#3d1f58', mid: '#25103a', near: '#160922', stone: '#604a7a', stoneDk: '#2e1f40', rim: '#d8aeff', fog: '#71448f', moon: '#f0dcff', soul: '#c474ff', candle: '#f08cff', leaf: '#2e1c42', accent: '#a855f7', blood: '#5c1f4c' };
function palette(t) { const p = { t }; for (const k in PAL_A) p[k] = mix(PAL_A[k], PAL_B[k], t); return p; }
function haze(col, pal, amt) { return mix(col, pal.fog, amt); }

// ---- glow sprite cache (radial gradients are built once, drawn as images)
const _glow = new Map();
function glowSpr(col, r, core = 0.9) {
  const key = col + r + core; let s = _glow.get(key); if (s) return s;
  const { c, g } = mk(r * 2, r * 2); const gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, rgba(col, core)); gr.addColorStop(0.35, rgba(col, core * 0.35)); gr.addColorStop(1, rgba(col, 0));
  g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); _glow.set(key, c); return c;
}
function softBlob(g, x, y, rx, ry, col, a) { const s = glowSpr(col, 64, 1); g.save(); g.globalAlpha = a; g.drawImage(s, x - rx, y - ry, rx * 2, ry * 2); g.restore(); }

// rim-light helper: draw shape offset in rim colour, then base on top
function rimmed(g, rimCol, col, fn, dx = -2, dy = -2) { g.save(); g.translate(dx, dy); fn(rimCol); g.restore(); fn(col); }

// build-time depth shading for a structure layer: darken toward the base, keep tops moonlit
function shadeLayer(g, L, y0, y1, col, a) { g.save(); g.globalCompositeOperation = 'source-atop'; const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(1, rgba(col, a)); g.fillStyle = gr; g.fillRect(0, y0, L.W, L.bot - y0); g.restore(); }

// ===== drawing primitives (all code-built, no images, no ctx.filter) =====
function skyGrad(g, W, top, bot, pal, horY, cols) {
  const gr = g.createLinearGradient(0, top, 0, bot);
  const c = cols || [pal.skyTop, pal.skyMid, pal.skyHor];
  gr.addColorStop(0, c[0]); gr.addColorStop(clamp((horY - 260 - top) / (bot - top), 0.05, 0.9), c[1]);
  gr.addColorStop(clamp((horY - top) / (bot - top), 0.1, 0.98), c[2]); gr.addColorStop(1, c[2]);
  g.fillStyle = gr; g.fillRect(0, top, W, bot - top);
}
function stars(g, W, top, bot, n, col, rng) {
  for (let i = 0; i < n; i++) { const x = rng() * W, y = top + rng() * (bot - top), s = rng(); g.fillStyle = rgba(col, 0.25 + s * 0.6); g.fillRect(x, y, s > 0.93 ? 2 : 1, s > 0.93 ? 2 : 1); if (s > 0.985) { g.fillStyle = rgba(col, 0.25); g.fillRect(x - 2, y, 5, 1); g.fillRect(x, y - 2, 1, 5); } }
}
function hills(g, W, base, amp, col, rng, bot, rough = 1, rimCol) {
  const pts = []; let y = 0, v = 0;
  for (let x = -20; x <= W + 20; x += 16) { v += (rng() - 0.5) * 6 * rough; v *= 0.92; y += v; y *= 0.985; pts.push([x, base - amp * (0.5 + 0.5 * Math.sin(x * 0.0021 + rng() * 0.05)) * (0.7 + 0.3 * Math.sin(x * 0.0057)) + y]); }
  const path = (c, oy = 0) => { g.fillStyle = c; g.beginPath(); g.moveTo(-20, bot); for (const p of pts) g.lineTo(p[0], p[1] + oy); g.lineTo(W + 20, bot); g.closePath(); g.fill(); };
  if (rimCol) path(rimCol, -2); path(col); return pts;
}
function tombstone(g, x, base, w, h, type, col, rim, tilt = 0) {
  g.save(); g.translate(x, base); g.rotate(tilt);
  const shape = c => { g.fillStyle = c; g.beginPath();
    if (type === 0) { g.moveTo(-w / 2, 0); g.lineTo(-w / 2, -h + w / 2); g.arc(0, -h + w / 2, w / 2, Math.PI, 0); g.lineTo(w / 2, 0); }
    else if (type === 1) { const a = w * 0.22; g.rect(-a / 2, -h, a, h); g.rect(-w / 2, -h * 0.72, w, a); }
    else if (type === 2) { g.moveTo(-w / 2, 0); g.lineTo(-w * 0.32, -h * 0.85); g.lineTo(0, -h); g.lineTo(w * 0.32, -h * 0.85); g.lineTo(w / 2, 0); }
    else { g.moveTo(-w / 2, 0); g.lineTo(-w / 2, -h * 0.8); g.quadraticCurveTo(0, -h * 1.12, w / 2, -h * 0.8); g.lineTo(w / 2, 0); }
    g.closePath(); g.fill(); };
  rimmed(g, rim, col, shape, -1.5, -1.5);
  if (type !== 1 && w > 14) { g.fillStyle = darken(col, 0.35); g.fillRect(-w * 0.25, -h * 0.6, w * 0.5, 2); g.fillRect(-w * 0.18, -h * 0.5, w * 0.36, 2); }
  g.restore();
}
function fence(g, x0, x1, base, h, col, rim, step = 14) {
  g.fillStyle = col; g.fillRect(x0, base - h * 0.85, x1 - x0, 3); g.fillRect(x0, base - h * 0.25, x1 - x0, 3);
  for (let x = x0; x <= x1; x += step) { g.fillStyle = col; g.fillRect(x - 1.5, base - h, 3, h); g.beginPath(); g.moveTo(x - 4, base - h); g.lineTo(x, base - h - 9); g.lineTo(x + 4, base - h); g.fill(); g.fillStyle = rim; g.fillRect(x - 1.5, base - h, 1, h * 0.6); }
}
function mausoleum(g, x, base, w, h, col, rim, dark, glow, rng, opts = {}) {
  const bodyH = h * 0.62, roofH = h * 0.22;
  rimmed(g, rim, col, c => { g.fillStyle = c; g.fillRect(x - w / 2 - 6, base - 10, w + 12, 10); g.fillRect(x - w / 2 - 3, base - 18, w + 6, 8);
    g.fillRect(x - w / 2, base - bodyH - 18, w, bodyH);
    g.beginPath(); g.moveTo(x - w / 2 - 10, base - bodyH - 18); g.lineTo(x, base - bodyH - 18 - roofH); g.lineTo(x + w / 2 + 10, base - bodyH - 18); g.closePath(); g.fill();
    if (opts.dome) { g.beginPath(); g.arc(x, base - bodyH - 18 - roofH * 0.6, w * 0.22, Math.PI, 0); g.fill(); }
    g.fillRect(x - 2, base - h - 6, 4, h * 0.2); g.fillRect(x - 8, base - h + 4, 16, 3); }, -2, -2);
  // columns
  const nc = Math.max(2, Math.round(w / 28));
  for (let i = 0; i < nc; i++) { const cx = x - w / 2 + 6 + i * (w - 12) / (nc - 1); g.fillStyle = dark; g.fillRect(cx - 1, base - bodyH - 14, 2, bodyH - 6); g.fillStyle = rgba(rim, 0.35); g.fillRect(cx - 4, base - bodyH - 14, 1, bodyH - 6); }
  // door
  const dw = Math.min(w * 0.34, 46), dh = bodyH * 0.62;
  g.fillStyle = darken(dark, 0.4); g.beginPath(); g.moveTo(x - dw / 2, base - 18); g.lineTo(x - dw / 2, base - 18 - dh + dw / 2); g.arc(x, base - 18 - dh + dw / 2, dw / 2, Math.PI, 0); g.lineTo(x + dw / 2, base - 18); g.fill();
  if (glow) { g.fillStyle = rgba(glow, 0.45); g.fillRect(x - dw / 2 + 3, base - 22, dw - 6, 4); softBlob(g, x, base - 30, dw * 0.9, dh * 0.5, glow, 0.35); }
  // pediment ornament
  g.fillStyle = rgba(rim, 0.5); g.fillRect(x - w / 2 - 10, base - bodyH - 19, w + 20, 1.5);
}
function gothicTower(g, x, base, w, h, col, rim, dark, win, opts = {}) {
  const spireH = opts.spire ?? h * 0.35;
  rimmed(g, rim, col, c => { g.fillStyle = c; g.fillRect(x - w / 2, base - h, w, h);
    g.beginPath(); g.moveTo(x - w / 2 - 4, base - h); g.lineTo(x, base - h - spireH); g.lineTo(x + w / 2 + 4, base - h); g.fill();
    // corner pinnacles
    for (const s of [-1, 1]) { const px = x + s * w / 2; g.fillRect(px - 3, base - h - 10, 6, h * 0.9); g.beginPath(); g.moveTo(px - 4, base - h - 10); g.lineTo(px, base - h - 34); g.lineTo(px + 4, base - h - 10); g.fill(); }
    // buttresses
    if (opts.buttress) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * w / 2, base - h * 0.55); g.lineTo(x + s * (w / 2 + w * 0.35), base); g.lineTo(x + s * w / 2, base); g.fill(); }
  }, -2, -2);
  // lancet windows
  const rows = opts.rows ?? Math.max(2, Math.floor(h / 70));
  for (let r = 0; r < rows; r++) { const wy = base - h + 30 + r * (h - 50) / rows; const ww = Math.max(4, w * 0.16); for (const s of (w > 50 ? [-0.22, 0.22] : [0])) {
    const wx = x + s * w; g.fillStyle = dark; g.beginPath(); g.moveTo(wx - ww / 2, wy + ww * 2.6); g.lineTo(wx - ww / 2, wy + ww * 0.6); g.lineTo(wx, wy - ww * 0.3); g.lineTo(wx + ww / 2, wy + ww * 0.6); g.lineTo(wx + ww / 2, wy + ww * 2.6); g.fill();
    if (win && (opts.litAll || (r + Math.round(s * 10)) % 3 === 0)) { g.fillStyle = rgba(win, 0.75); g.fillRect(wx - ww / 2 + 1, wy + ww * 0.7, ww - 2, ww * 1.8); softBlob(g, wx, wy + ww * 1.4, ww * 2.4, ww * 2.4, win, 0.25); } } }
  if (opts.belfry) { // open belfry with bell silhouette
    const by = base - h + 8; g.fillStyle = darken(dark, 0.3); g.beginPath(); g.moveTo(x - w * 0.32, by + w * 0.7); g.lineTo(x - w * 0.32, by + w * 0.2); g.arc(x, by + w * 0.2, w * 0.32, Math.PI, 0); g.lineTo(x + w * 0.32, by + w * 0.7); g.fill();
    bell(g, x, by + w * 0.18, w * 0.2, col, rim);
  }
}
function bell(g, x, y, s, col, rim) {
  const shape = c => { g.fillStyle = c; g.beginPath(); g.moveTo(x - s * 0.15, y); g.quadraticCurveTo(x - s * 0.55, y + s * 0.1, x - s * 0.6, y + s * 0.9); g.lineTo(x - s * 0.75, y + s * 1.05); g.lineTo(x + s * 0.75, y + s * 1.05); g.lineTo(x + s * 0.6, y + s * 0.9); g.quadraticCurveTo(x + s * 0.55, y + s * 0.1, x + s * 0.15, y); g.closePath(); g.fill(); g.fillRect(x - s * 0.12, y - s * 0.15, s * 0.24, s * 0.18); };
  rimmed(g, rim, col, shape, -1.5, -1);
  g.fillStyle = darken(col, 0.4); g.beginPath(); g.arc(x, y + s * 1.08, s * 0.12, 0, Math.PI * 2); g.fill();
}
function willow(g, x, base, h, col, rim, rng, leafCol) {
  // trunk
  rimmed(g, rim, col, c => { g.fillStyle = c; g.beginPath(); g.moveTo(x - h * 0.08, base); g.bezierCurveTo(x - h * 0.03, base - h * 0.3, x - h * 0.09, base - h * 0.55, x - h * 0.02, base - h * 0.75); g.lineTo(x + h * 0.04, base - h * 0.74); g.bezierCurveTo(x + h * 0.01, base - h * 0.5, x + h * 0.06, base - h * 0.3, x + h * 0.1, base); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(x - h * 0.13, base); g.quadraticCurveTo(x, base - 14, x + h * 0.16, base); g.fill(); }, -2, -1);
  // branches + drooping strands
  const lc = leafCol || col; const crownY = base - h * 0.78;
  g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round';
  const tips = [];
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.42; const len = h * (0.22 + rng() * 0.12); const ex = x + Math.cos(a) * len * 1.4, ey = crownY + Math.sin(a) * len * 0.7; g.beginPath(); g.moveTo(x, crownY + 10); g.quadraticCurveTo(x + (ex - x) * 0.4, ey - 10, ex, ey); g.stroke(); tips.push([ex, ey]); }
  g.lineWidth = 1.6;
  for (let i = 0; i < 130; i++) { const tp = tips[i % tips.length]; const sx = tp[0] + (rng() - 0.5) * h * 0.3, sy = tp[1] + (rng() - 0.5) * 18; const len = h * (0.35 + rng() * 0.4); const sway = (rng() - 0.5) * 30;
    g.strokeStyle = rng() < 0.25 ? rgba(rim, 0.55) : lc; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + sway, sy + len * 0.5, sx + sway * 0.6, Math.min(base - 6, sy + len)); g.stroke(); }
  g.fillStyle = lc; for (const tp of tips) softBlob(g, tp[0], tp[1] + 10, h * 0.16, h * 0.08, lc, 0.9);
}
function deadTree(g, x, base, h, col, rim, rng) {
  g.strokeStyle = col; g.lineCap = 'round';
  const br = (x0, y0, a, len, w, d) => { const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; g.lineWidth = w; g.strokeStyle = col; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + (rng() - 0.5) * len * 0.3, (y0 + y1) / 2, x1, y1); g.stroke();
    if (w > 3) { g.lineWidth = 1; g.strokeStyle = rgba(rim, 0.5); g.beginPath(); g.moveTo(x0 - w / 3, y0); g.lineTo(x1 - w / 3, y1); g.stroke(); }
    if (d > 0) { const n = 2 + (rng() < 0.4 ? 1 : 0); for (let i = 0; i < n; i++) br(x1, y1, a + (rng() - 0.5) * 1.3, len * (0.55 + rng() * 0.2), w * 0.62, d - 1); } };
  g.fillStyle = col; g.beginPath(); g.moveTo(x - h * 0.06, base); g.lineTo(x - h * 0.025, base - h * 0.4); g.lineTo(x + h * 0.025, base - h * 0.4); g.lineTo(x + h * 0.07, base); g.fill();
  br(x, base - h * 0.38, -Math.PI / 2 + (rng() - 0.5) * 0.3, h * 0.3, h * 0.045, 4);
}
function angel(g, x, base, s, col, rim, weep) {
  rimmed(g, rim, col, c => { g.fillStyle = c; g.fillRect(x - s * 0.35, base - s * 0.35, s * 0.7, s * 0.35); g.fillRect(x - s * 0.42, base - s * 0.4, s * 0.84, s * 0.07);
    g.beginPath(); g.moveTo(x - s * 0.22, base - s * 0.4); g.lineTo(x - s * 0.12, base - s * 1.05); g.lineTo(x + s * 0.12, base - s * 1.05); g.lineTo(x + s * 0.24, base - s * 0.4); g.fill();
    g.beginPath(); g.arc(x, base - s * 1.13, s * 0.09, 0, Math.PI * 2); g.fill();
    for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * s * 0.08, base - s * 1.0); g.quadraticCurveTo(x + d * s * 0.55, base - s * 1.35, x + d * s * 0.42, base - s * 0.55); g.quadraticCurveTo(x + d * s * 0.3, base - s * 0.8, x + d * s * 0.06, base - s * 0.75); g.fill(); }
    g.beginPath(); g.moveTo(x - s * 0.1, base - s * 1.0); g.lineTo(x, base - s * 0.85); g.lineTo(x + s * 0.1, base - s * 1.0); g.fill(); }, -2, -1.5);
  if (weep) { g.fillStyle = rgba(weep, 0.6); g.fillRect(x - s * 0.04, base - s * 1.1, 1.5, s * 0.25); }
}
function arcade(g, x0, x1, top, base, pitch, col, rim, inner) {
  rimmed(g, rim, col, c => { g.fillStyle = c; g.fillRect(x0, top, x1 - x0, base - top); }, 0, -2);
  for (let x = x0 + pitch * 0.5; x < x1; x += pitch) { const aw = pitch * 0.62, ah = (base - top) * 0.72; g.save(); if (inner === null) { g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; } else g.fillStyle = inner; g.beginPath(); g.moveTo(x - aw / 2, base); g.lineTo(x - aw / 2, base - ah + aw / 2); g.quadraticCurveTo(x - aw / 2, base - ah - aw * 0.25, x, base - ah - aw * 0.35); g.quadraticCurveTo(x + aw / 2, base - ah - aw * 0.25, x + aw / 2, base - ah + aw / 2); g.lineTo(x + aw / 2, base); g.fill(); g.restore();
    g.fillStyle = rgba(rim, 0.4); g.fillRect(x - aw / 2 - 3, base - ah + aw / 2, 2, ah - aw / 2); }
}
function skull(g, x, y, s, col, dark) {
  g.fillStyle = col; g.beginPath(); g.arc(x, y, s, Math.PI, 0); g.lineTo(x + s * 0.8, y + s * 0.55); g.lineTo(x + s * 0.45, y + s * 0.6); g.lineTo(x + s * 0.4, y + s * 0.95); g.lineTo(x - s * 0.4, y + s * 0.95); g.lineTo(x - s * 0.45, y + s * 0.6); g.lineTo(x - s * 0.8, y + s * 0.55); g.closePath(); g.fill();
  g.fillStyle = dark; g.beginPath(); g.ellipse(x - s * 0.38, y + s * 0.12, s * 0.24, s * 0.28, 0, 0, Math.PI * 2); g.ellipse(x + s * 0.38, y + s * 0.12, s * 0.24, s * 0.28, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(x, y + s * 0.38); g.lineTo(x - s * 0.1, y + s * 0.55); g.lineTo(x + s * 0.1, y + s * 0.55); g.fill();
}
function skullWall(g, x0, x1, y0, y1, s, col, dark, rng, hz) {
  for (let y = y0; y < y1; y += s * 2.1) { const off = ((y / (s * 2.1)) | 0) % 2 ? s : 0; for (let x = x0 + off; x < x1; x += s * 2.05) { const c = mix(col, dark, 0.15 + rng() * 0.35 + (hz || 0)); skull(g, x + (rng() - 0.5) * 2, y + (rng() - 0.5) * 2, s * (0.85 + rng() * 0.2), c, dark); } }
}
function chain(g, x, y0, y1, col, rim, s = 5) {
  g.lineWidth = 2; for (let y = y0, i = 0; y < y1; y += s * 1.6, i++) { g.strokeStyle = i % 2 ? col : rim; g.beginPath(); if (i % 2) g.ellipse(x, y, 1.2, s, 0, 0, Math.PI * 2); else g.ellipse(x, y, s * 0.6, s, 0, 0, Math.PI * 2); g.stroke(); }
}
function coffin(g, x, base, w, h, col, rim, upright) {
  rimmed(g, rim, col, c => { g.fillStyle = c; g.beginPath();
    if (upright) { g.moveTo(x - w * 0.3, base); g.lineTo(x - w * 0.5, base - h * 0.7); g.lineTo(x - w * 0.35, base - h); g.lineTo(x + w * 0.35, base - h); g.lineTo(x + w * 0.5, base - h * 0.7); g.lineTo(x + w * 0.3, base); }
    else { g.moveTo(x - w / 2, base); g.lineTo(x - w / 2, base - h * 0.7); g.lineTo(x - w * 0.42, base - h); g.lineTo(x + w * 0.42, base - h); g.lineTo(x + w / 2, base - h * 0.7); g.lineTo(x + w / 2, base); }
    g.closePath(); g.fill(); }, -1.5, -1.5);
  g.fillStyle = darken(col, 0.3); if (upright) { g.fillRect(x - 1, base - h * 0.85, 2, h * 0.5); g.fillRect(x - w * 0.15, base - h * 0.72, w * 0.3, 2); } else { g.fillRect(x - w * 0.4, base - h * 0.75, w * 0.8, 2); }
}
function banner(g, x, y, w, h, col, trim, rng) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x + w / 2, y + h * 0.8);
  const n = 5; for (let i = n; i >= 0; i--) { g.lineTo(x - w / 2 + (w * i) / n, y + h * (0.75 + rng() * 0.25)); } g.closePath(); g.fill();
  g.fillStyle = trim; g.fillRect(x - w / 2, y, w, 3); g.fillRect(x - w / 2 + 3, y, 2, h * 0.75); g.fillRect(x + w / 2 - 5, y, 2, h * 0.75);
  g.beginPath(); g.arc(x, y + h * 0.35, w * 0.16, 0, Math.PI * 2); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y + h * 0.35, w * 0.09, 0, Math.PI * 2); g.fill();
}
function kingStatue(g, x, base, s, col, rim, eye) {
  rimmed(g, rim, col, c => { g.fillStyle = c; g.fillRect(x - s * 0.32, base - s * 0.25, s * 0.64, s * 0.25); g.fillRect(x - s * 0.38, base - s * 0.29, s * 0.76, s * 0.05);
    g.beginPath(); g.moveTo(x - s * 0.26, base - s * 0.29); g.lineTo(x - s * 0.2, base - s * 0.95); g.lineTo(x + s * 0.2, base - s * 0.95); g.lineTo(x + s * 0.26, base - s * 0.29); g.fill();
    g.beginPath(); g.moveTo(x - s * 0.24, base - s * 0.92); g.lineTo(x - s * 0.3, base - s * 0.98); g.lineTo(x + s * 0.3, base - s * 0.98); g.lineTo(x + s * 0.24, base - s * 0.92); g.fill();
    g.beginPath(); g.arc(x, base - s * 1.05, s * 0.09, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(x - s * 0.09, base - s * 1.12); g.lineTo(x - s * 0.1, base - s * 1.22); g.lineTo(x - s * 0.04, base - s * 1.16); g.lineTo(x, base - s * 1.24); g.lineTo(x + s * 0.04, base - s * 1.16); g.lineTo(x + s * 0.1, base - s * 1.22); g.lineTo(x + s * 0.09, base - s * 1.12); g.fill();
    g.fillRect(x - s * 0.02, base - s * 0.95, s * 0.04, s * 0.62); g.fillRect(x - s * 0.13, base - s * 0.86, s * 0.26, s * 0.035); }, -2, -1.5);
  if (eye) { g.fillStyle = rgba(eye, 0.85); g.fillRect(x - s * 0.05, base - s * 1.07, 2, 2); g.fillRect(x + s * 0.03, base - s * 1.07, 2, 2); g.fillStyle = rgba(eye, 0.4); g.fillRect(x - s * 0.045, base - s * 1.05, 1, s * 0.18); }
}
function brazier(g, x, base, s, col, rim) {
  rimmed(g, rim, col, c => { g.fillStyle = c; g.fillRect(x - s * 0.08, base - s, s * 0.16, s); g.fillRect(x - s * 0.3, base - 4, s * 0.6, 4); g.beginPath(); g.moveTo(x - s * 0.35, base - s); g.quadraticCurveTo(x, base - s * 0.7, x + s * 0.35, base - s); g.lineTo(x + s * 0.4, base - s * 1.08); g.lineTo(x - s * 0.4, base - s * 1.08); g.fill(); }, -1, -1);
}
function cultist(g, x, base, s, col, rim, kneel) {
  rimmed(g, rim, col, c => { g.fillStyle = c; g.beginPath();
    if (kneel) { g.moveTo(x - s * 0.4, base); g.quadraticCurveTo(x - s * 0.45, base - s * 0.5, x - s * 0.1, base - s * 0.72); g.arc(x, base - s * 0.78, s * 0.16, Math.PI * 1.1, Math.PI * 0.05); g.quadraticCurveTo(x + s * 0.4, base - s * 0.45, x + s * 0.35, base); }
    else { g.moveTo(x - s * 0.25, base); g.lineTo(x - s * 0.14, base - s * 0.85); g.arc(x, base - s * 0.92, s * 0.15, Math.PI, 0); g.lineTo(x + s * 0.25, base); }
    g.closePath(); g.fill(); }, -1.5, -1);
}
// finished-edge floor (walkable top clearly readable, rounded/chamfered blocks, lips)
function floorTiles(g, W, top, bot, pal, rng, mat) {
  const base = mat.base, lit = mat.lit, dark = mat.dark, lip = mat.lip;
  g.fillStyle = darken(base, 0.35); g.fillRect(0, top + 6, W, bot - top);
  const bh = 34; let row = 0;
  for (let y = top + 8; y < bot; y += bh, row++) { let x = row % 2 ? -mat.bw / 2 : 0; while (x < W) { const bw = mat.bw * (0.8 + rng() * 0.4); const shade = mix(base, dark, row * 0.12 + rng() * 0.18);
      const r = 6; g.fillStyle = shade; g.beginPath(); g.moveTo(x + r + 1, y + 1); g.lineTo(x + bw - r - 1, y + 1); g.lineTo(x + bw - 1, y + r + 1); g.lineTo(x + bw - 1, y + bh - r - 1); g.lineTo(x + bw - r - 1, y + bh - 1); g.lineTo(x + r + 1, y + bh - 1); g.lineTo(x + 1, y + bh - r - 1); g.lineTo(x + 1, y + r + 1); g.closePath(); g.fill();
      g.fillStyle = rgba(lit, 0.18 - row * 0.03); g.fillRect(x + r, y + 2, bw - 2 * r, 2);
      if (mat.inlay && rng() < 0.22 && row < 3) mat.inlay(g, x + bw / 2, y + bh / 2, rng);
      if (rng() < 0.3) { g.strokeStyle = rgba(dark, 0.6); g.lineWidth = 1; g.beginPath(); const cx = x + rng() * bw; g.moveTo(cx, y + 3); g.lineTo(cx + (rng() - 0.5) * 10, y + bh * 0.6); g.stroke(); }
      x += bw; } }
  // walkable top band: uneven, worn, lit edge
  g.fillStyle = base; g.beginPath(); g.moveTo(0, top + 10); for (let x = 0; x <= W; x += 24) g.lineTo(x, top + (rng() < 0.15 ? 1.5 : 0) + Math.sin(x * 0.05) * 0.6); g.lineTo(W, top + 10); g.closePath(); g.fill();
  g.fillStyle = lit; g.fillRect(0, top, W, 2); g.fillStyle = rgba(lit, 0.35); g.fillRect(0, top + 2, W, 2);
  // lips overhanging the edge (moss / grass / bone rubble / drips) — never covers the walk line
  for (let x = 0; x < W; x += 6 + rng() * 10) { const lw = 4 + rng() * 14, lh = 3 + rng() * mat.lipH; g.fillStyle = rng() < 0.5 ? lip : darken(lip, 0.25); g.beginPath(); g.moveTo(x, top + 3); g.quadraticCurveTo(x + lw / 2, top + 3 + lh * 2, x + lw, top + 3); g.fill(); }
  if (mat.tufts) for (let x = 0; x < W; x += 5 + rng() * 9) { g.fillStyle = rng() < 0.5 ? mat.tufts : lighten(mat.tufts, 0.15); const th = 2 + rng() * 6; g.fillRect(x, top - th, 1.5, th); if (rng() < 0.3) g.fillRect(x + 2, top - th * 0.6, 1.5, th * 0.6); }
}
// ---- exits and boss gates (gameplay layer, px 1)
function sign(g, x, y, text, col, arrow) {
  g.font = 'bold 13px Georgia, serif'; const tw = g.measureText(text).width + 22;
  g.fillStyle = 'rgba(8,6,14,0.78)'; g.fillRect(x - tw / 2, y - 12, tw, 22); g.strokeStyle = col; g.lineWidth = 1.5; g.strokeRect(x - tw / 2 + 0.5, y - 11.5, tw - 1, 21);
  g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((arrow || '') + ' ' + text, x, y + 0.5);
}
function exitGate(g, x, base, kind, label, pal, rng) {
  const st = mix(pal.stone, pal.stoneDk, 0.45), dk = pal.stoneDk, rim = mix(pal.rim, pal.stone, 0.35), gl = pal.soul;
  if (kind === 'gate' || kind === 'sealed' || kind === 'entry') { // mausoleum archway
    rimmed(g, rim, st, c => { g.fillStyle = c; g.fillRect(x - 70, base - 190, 26, 190); g.fillRect(x + 44, base - 190, 26, 190); g.beginPath(); g.moveTo(x - 80, base - 190); g.lineTo(x, base - 250); g.lineTo(x + 80, base - 190); g.closePath(); g.fill(); g.fillRect(x - 84, base - 196, 168, 10); });
    g.fillStyle = darken(dk, 0.55); g.beginPath(); g.moveTo(x - 44, base); g.lineTo(x - 44, base - 140); g.arc(x, base - 140, 44, Math.PI, 0); g.lineTo(x + 44, base); g.fill();
    softBlob(g, x, base - 80, 70, 100, kind === 'sealed' ? pal.accent : gl, 0.5);
    if (kind === 'sealed') { g.strokeStyle = rgba(pal.accent, 0.9); g.lineWidth = 2; g.beginPath(); g.arc(x, base - 95, 26, 0, Math.PI * 2); g.stroke(); g.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 4 / 5; g.lineTo(x + Math.cos(a) * 26, base - 95 + Math.sin(a) * 26); } g.closePath(); g.stroke(); }
    else { g.strokeStyle = rgba(dk, 1); g.lineWidth = 3; for (let i = -30; i <= 30; i += 12) { g.beginPath(); g.moveTo(x + i, base); g.lineTo(x + i, base - 150 + Math.abs(i) * 0.5); g.stroke(); } }
    skull(g, x, base - 222, 10, lighten(st, 0.2), dk);
  } else if (kind === 'stairsDown') {
    g.fillStyle = darken(dk, 0.6); g.beginPath(); g.moveTo(x - 80, base); g.lineTo(x - 80, base - 160); g.arc(x, base - 160, 80, Math.PI, 0); g.lineTo(x + 80, base); g.fill();
    for (let i = 0; i < 6; i++) { g.fillStyle = mix(st, '#000000', 0.25 + i * 0.12); g.fillRect(x - 70 + i * 14, base - 8 - (5 - i) * 0, 140 - i * 28, 6); g.fillRect(x - 60 + i * 10, base - 40 - i * 18, 120 - i * 20, 5); }
    softBlob(g, x, base - 30, 90, 70, gl, 0.45);
    rimmed(g, rim, st, c => { g.fillStyle = c; g.fillRect(x - 96, base - 170, 18, 170); g.fillRect(x + 78, base - 170, 18, 170); g.beginPath(); g.arc(x, base - 160, 96, Math.PI, 0); g.arc(x, base - 160, 80, 0, Math.PI, true); g.fill(); });
  } else if (kind === 'ladderUp') {
    g.fillStyle = darken(dk, 0.5); g.fillRect(x - 30, -260, 60, base + 260);
    g.strokeStyle = lighten(dk, 0.25); g.lineWidth = 4; g.beginPath(); g.moveTo(x - 18, base); g.lineTo(x - 18, -260); g.moveTo(x + 18, base); g.lineTo(x + 18, -260); g.stroke();
    g.lineWidth = 3; for (let y = base - 14; y > -260; y -= 22) { g.beginPath(); g.moveTo(x - 18, y); g.lineTo(x + 18, y); g.stroke(); }
    softBlob(g, x, 40, 60, 140, gl, 0.25);
  } else if (kind === 'grateDown') {
    g.fillStyle = '#020104'; g.fillRect(x - 46, base - 2, 92, 26); g.strokeStyle = lighten(dk, 0.3); g.lineWidth = 3; for (let i = -40; i <= 40; i += 10) { g.beginPath(); g.moveTo(x + i, base - 2); g.lineTo(x + i, base + 24); g.stroke(); } g.strokeRect(x - 46, base - 2, 92, 26);
    softBlob(g, x, base + 10, 70, 30, pal.candle, 0.55);
  } else if (kind === 'canalDown') {
    g.fillStyle = darken(dk, 0.6); g.fillRect(x - 60, base - 120, 120, 120); g.fillStyle = rgba(gl, 0.35); g.fillRect(x - 56, base - 30, 112, 30);
    rimmed(g, rim, st, c => { g.fillStyle = c; g.beginPath(); g.moveTo(x - 72, base); g.lineTo(x - 72, base - 120); g.arc(x, base - 120, 72, Math.PI, 0); g.lineTo(x + 72, base); g.lineTo(x + 60, base); g.lineTo(x + 60, base - 120); g.arc(x, base - 120, 60, 0, Math.PI, true); g.lineTo(x - 60, base); g.fill(); });
  }
  const ly = kind === 'ladderUp' ? base - 300 : kind === 'grateDown' ? base - 40 : base - (kind === 'stairsDown' ? 280 : 280);
  sign(g, x, ly, label, lighten(gl, 0.3), '');
}
function bossGate(g, x, base, title, name, pal, big) {
  const st = mix(pal.stone, pal.stoneDk, 0.45), dk = pal.stoneDk, col = big ? pal.accent : pal.blood;
  rimmed(g, mix(pal.rim, pal.stone, 0.35), st, c => { g.fillStyle = c; for (const s of [-1, 1]) { g.fillRect(x + s * 56 - 13, base - 240, 26, 240); g.fillRect(x + s * 56 - 18, base - 250, 36, 12); g.fillRect(x + s * 56 - 18, base - 14, 36, 14); } g.beginPath(); g.moveTo(x - 74, base - 250); g.quadraticCurveTo(x, base - 320, x + 74, base - 250); g.lineTo(x + 74, base - 236); g.quadraticCurveTo(x, base - 302, x - 74, base - 236); g.fill(); });
  skull(g, x, base - 292, 14, lighten(st, 0.25), dk);
  softBlob(g, x, base - 120, 70, 140, big ? pal.accent : '#c0304a', 0.28);
  for (const s of [-1, 1]) { g.fillStyle = col; g.fillRect(x + s * 56 - 9, base - 232, 18, 70); g.beginPath(); g.moveTo(x + s * 56 - 9, base - 162); g.lineTo(x + s * 56, base - 150); g.lineTo(x + s * 56 + 9, base - 162); g.fill(); }
  g.setLineDash([10, 8]); g.strokeStyle = rgba(big ? pal.accent : '#e0405a', 0.7); g.lineWidth = 2; g.beginPath(); g.moveTo(x, base + 6); g.lineTo(x + 880, base + 6); g.stroke(); g.setLineDash([]);
  sign(g, x, base - 352, title, big ? '#f3d4ff' : '#ffb3c0', '☠'); sign(g, x, base - 326, name, '#e8e0f0', '');
}

function cloudBank(g, cx, cy, w, h, body, rim, under, rng, tw) {
  const blobs = []; const n = 7 + Math.floor(rng() * 7);
  for (let i = 0; i < n; i++) blobs.push([cx + (rng() - 0.5) * w, cy + (rng() - 0.5) * h * 0.45, w * (0.1 + rng() * 0.16), h * (0.22 + rng() * 0.22)]);
  for (const off of [0, -tw, tw]) {
    for (const b of blobs) softBlob(g, b[0] + off, b[1] + b[3] * 0.3, b[2] * 1.5, b[3] * 1.4, under, 0.55);
    g.globalAlpha = 0.85; g.fillStyle = body; for (const b of blobs) { g.beginPath(); g.ellipse(b[0] + off, b[1], b[2], b[3], 0, 0, Math.PI * 2); g.fill(); }
    g.globalAlpha = 1; g.save(); g.globalCompositeOperation = 'source-atop';
    for (const b of blobs) softBlob(g, b[0] + off - b[2] * 0.2, b[1] - b[3] * 0.8, b[2] * 0.9, b[3] * 0.6, rim, 0.7);
    g.restore();
  }
}

function flame(ctx, x, y, s, col, t, ph) {
  const f = 0.8 + 0.2 * Math.sin(t * 11 + ph) * Math.sin(t * 7.3 + ph * 1.7);
  ctx.globalAlpha = 0.55 * f; const gs = glowSpr(col, 64, 0.9); ctx.drawImage(gs, x - s * 4 * f, y - s * 4 * f, s * 8 * f, s * 8 * f); ctx.globalAlpha = 1;
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - s * 0.5, y); ctx.quadraticCurveTo(x - s * 0.55, y - s * 1.2 * f, x + Math.sin(t * 9 + ph) * s * 0.3, y - s * 2.1 * f); ctx.quadraticCurveTo(x + s * 0.55, y - s * 1.2 * f, x + s * 0.5, y); ctx.fill();
  ctx.fillStyle = '#fff6e0'; ctx.beginPath(); ctx.ellipse(x, y - s * 0.4, s * 0.2, s * 0.5 * f, 0, 0, Math.PI * 2); ctx.fill();
}

function spr(w, h, fn) { const { c, g } = mk(w, h); fn(g, w, h); return c; }
function frontStrandSprite(pal, rng, w, h, leafy) {
  return spr(w, h, (g) => { const col = darken(pal.near, 0.35); g.strokeStyle = col; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 8); g.quadraticCurveTo(w / 2, 30, w, 4); g.stroke();
    g.lineWidth = 2.2; for (let i = 0; i < 26; i++) { const sx = 10 + rng() * (w - 20), len = h * (0.4 + rng() * 0.55), sw = (rng() - 0.5) * 30; g.strokeStyle = rng() < 0.15 ? rgba(pal.rim, 0.35) : col; g.beginPath(); g.moveTo(sx, 14); g.quadraticCurveTo(sx + sw, 14 + len * 0.5, sx + sw * 0.4, 14 + len); g.stroke();
      if (leafy) { g.fillStyle = col; for (let k = 0; k < 6; k++) { const yy = 20 + k * len / 6; g.beginPath(); g.ellipse(sx + sw * (yy / len) * 0.5 + 2, yy, 2, 5, 0.4, 0, Math.PI * 2); g.fill(); } } } });
}

function frontPillarSprite(pal, w, h) {
  return spr(w + 30, h, (g) => { const col = darken(pal.near, 0.3); g.fillStyle = col; g.fillRect(15, 0, w, h); g.fillRect(5, h * 0.18, w + 20, 22); g.fillRect(5, h - 60, w + 20, 24);
    g.fillStyle = rgba(pal.rim, 0.3); g.fillRect(17, 0, 3, h); for (let y = 30; y < h; y += 48) { g.fillStyle = rgba('#000000', 0.25); g.fillRect(15, y, w, 2); } });
}

// ===== Weeping Necropolis room 1 · Moonlit Graveyard — 12-layer runtime (v1) =====
// Layer plan (v5 template): back 4 · middle 3 · behind playfield 2 (incl. depth veil) · tiles 1 (game) · front 2.
const LH = 720, TW = 2400, DESIGN_FLOOR = 600;
const PAL = palette(0);   // palette step 1/5 (baseline) for room 1
function fillL(g, L, y, col) { g.fillStyle = col; g.fillRect(0, y, L.W, L.bot - y); }
const CANDLES = []; { const r = R(77); for (let x = 30; x < TW; x += 70 + r() * 150) CANDLES.push([x, 588 - r() * 6, r() * 6, 3 + r() * 1.5]); }
const DEFS = [
  { id: 1, name: 'Sky, full moon & drifting clouds', group: 'back', par: 0.004, py: 0.03, padTop: 120, padBot: 60, seed: 11, topFill: PAL.skyTop, botFill: PAL.skyHor,
    build(g, L) { const p = L.pal; skyGrad(g, L.W, L.top, L.bot, p, 540); stars(g, L.W, L.top, 400, 320, p.moon, L.rng);
      const x = 1500, y = 140; softBlob(g, x, y, 300, 300, p.moon, 0.12); softBlob(g, x, y, 140, 140, p.moon, 0.3);
      g.fillStyle = p.moon; g.beginPath(); g.arc(x, y, 52, 0, Math.PI * 2); g.fill(); g.fillStyle = rgba(mix(p.moon, p.skyHor, 0.5), 0.5);
      for (const [a, b, r] of [[-14, -10, 12], [16, 8, 9], [-4, 22, 7], [20, -20, 6], [-24, 14, 5]]) { g.beginPath(); g.arc(x + a, y + b, r, 0, Math.PI * 2); g.fill(); }
      const sh = g.createLinearGradient(x - 52, 0, x + 52, 0); sh.addColorStop(0, rgba(p.skyMid, 0)); sh.addColorStop(1, rgba(p.skyMid, 0.35)); g.fillStyle = sh; g.beginPath(); g.arc(x, y, 52, 0, Math.PI * 2); g.fill(); },
    extra: { speed: 7, padTop: 120, padBot: 60, seed: 12, build(g, L) { const p = L.pal; for (let i = 0; i < 9; i++) { const w = 180 + L.rng() * 320, h = 40 + L.rng() * 50; cloudBank(g, L.rng() * L.W, 50 + L.rng() * 260, w, h, mix(p.skyMid, p.skyTop, 0.25 + L.rng() * 0.25), mix(p.moon, p.skyHor, 0.55), p.skyTop, L.rng, 0); } } } },
  { id: 2, name: 'Far hills & drowned abbey', group: 'back', par: 0.03, py: 0.06, padTop: 60, padBot: 140, seed: 21, botFill: null,
    build(g, L) { const p = L.pal; const fc = haze(p.far, p, 0.32);
      hills(g, L.W, 470, 110, haze(p.far, p, 0.5), L.rng, L.bot, 1, haze(p.rim, p, 0.7));
      for (const ax of [640, 1900]) { const ab = 405; g.fillStyle = fc; g.fillRect(ax - 90, ab - 60, 160, 60); g.beginPath(); g.moveTo(ax - 96, ab - 60); g.lineTo(ax - 10, ab - 105); g.lineTo(ax + 76, ab - 60); g.fill();
        for (let i = 0; i < 5; i++) { g.fillStyle = darken(fc, 0.3); g.fillRect(ax - 78 + i * 30, ab - 48, 7, 18); if (i % 2 === 0) { g.fillStyle = rgba(p.soul, 0.55); g.fillRect(ax - 77 + i * 30, ab - 44, 5, 13); } }
        gothicTower(g, ax + 95, ab, 34, 150, fc, haze(p.rim, p, 0.6), darken(fc, 0.2), p.soul, { belfry: true, rows: 1 }); }
      for (let i = 0; i < 14; i++) deadTree(g, 60 + L.rng() * (L.W - 120), 450 + L.rng() * 20, 40 + L.rng() * 40, fc, haze(p.rim, p, 0.7), L.rng);
      hills(g, L.W, 520, 40, haze(p.far, p, 0.22), L.rng, L.bot, 0.6); shadeLayer(g, L, 380, 560, p.near, 0.3); } },
  { id: 3, name: 'Colossal ruined cathedral (horizon landmark, toned down in v2)', group: 'back', par: 0.06, py: 0.09, padTop: 260, padBot: 160, seed: 31,
    build(g, L) { const p = L.pal; const col = haze(p.far, p, 0.26), rim = haze(p.rim, p, 0.62), dk = darken(col, 0.22); const cx = 1150;
      // v2: the bell tower moved out of the sky. Room 2's Wailing Belfry is now the next-area cue near the exit (layer 7),
      // so the far landmark is a hazier, lower, ruined cathedral with no belfry or bells (no second belfry on screen).
      g.fillStyle = col; g.beginPath(); g.moveTo(cx - 520, 540); g.lineTo(cx - 470, 380); g.lineTo(cx - 120, 380); g.lineTo(cx - 60, 300); g.lineTo(cx + 20, 360); g.lineTo(cx + 90, 330); g.lineTo(cx + 140, 380); g.lineTo(cx + 470, 380); g.lineTo(cx + 520, 540); g.fill();
      gothicTower(g, cx - 330, 540, 64, 220, col, rim, dk, p.soul, { rows: 2, spire: 0, buttress: true });
      gothicTower(g, cx + 330, 540, 64, 190, col, rim, dk, p.soul, { rows: 2, spire: 0, buttress: true });
      // broken spire stumps and open ribs against the sky
      g.fillStyle = col; for (const [x, h] of [[-330, 250], [330, 220]]) { g.beginPath(); g.moveTo(cx + x - 34, 540 - h + 30); g.lineTo(cx + x - 10, 540 - h - 30); g.lineTo(cx + x + 6, 540 - h + 4); g.lineTo(cx + x + 34, 540 - h + 30); g.fill(); }
      g.strokeStyle = col; g.lineWidth = 7; for (let k = 0; k < 4; k++) { const x = cx - 100 + k * 60; g.beginPath(); g.moveTo(x, 380); g.quadraticCurveTo(x + 30, 330 - (k % 2) * 20, x + 60, 380); g.stroke(); }
      for (let i = 0; i < 12; i++) { const wx = cx - 420 + i * 72; if (Math.abs(wx - cx) < 120) continue; g.fillStyle = dk; g.fillRect(wx, 440, 12, 40); if (i % 3 === 0) { g.fillStyle = rgba(p.soul, 0.3); g.fillRect(wx + 2, 446, 8, 30); } }
      shadeLayer(g, L, 100, 560, p.near, 0.25); } },
  { id: 4, name: 'Necropolis skyline & horizon mist', group: 'back', par: 0.1, py: 0.13, padTop: 80, padBot: 160, seed: 41, botFill: null,
    build(g, L) { const p = L.pal; const col = haze(p.mid, p, 0.3), rim = haze(p.rim, p, 0.5), dk = darken(col, 0.25);
      for (let x = 20; x < L.W; x += 50 + L.rng() * 70) { const k = L.rng();
        if (k < 0.35) mausoleum(g, x, 522, 40 + L.rng() * 40, 70 + L.rng() * 50, col, rim, dk, L.rng() < 0.3 ? p.soul : null, L.rng, { dome: L.rng() < 0.4 });
        else if (k < 0.55) gothicTower(g, x, 522, 20 + L.rng() * 16, 90 + L.rng() * 90, col, rim, dk, p.soul, { rows: 2 });
        else if (k < 0.75) { g.fillStyle = col; g.beginPath(); g.moveTo(x - 7, 522); g.lineTo(x - 3, 432 - L.rng() * 40); g.lineTo(x + 3, 432); g.lineTo(x + 7, 522); g.fill(); }
        else { g.fillStyle = darken(col, 0.1); g.beginPath(); g.ellipse(x, 470, 10, 56, 0, 0, Math.PI * 2); g.fill(); g.fillRect(x - 2, 470, 4, 52); } }
      fillL(g, L, 520, col); shadeLayer(g, L, 360, 560, p.near, 0.35);
      for (let i = 0; i < 40; i++) softBlob(g, L.rng() * L.W, 500 + L.rng() * 40, 160 + L.rng() * 200, 20 + L.rng() * 20, p.fog, 0.18); } },
  { id: 5, name: 'Weeping willows & mausoleums', group: 'middle', par: 0.2, py: 0.22, padTop: 140, padBot: 200, seed: 51,
    build(g, L) { const p = L.pal; const col = haze(p.mid, p, 0.16), rim = mix(p.rim, col, 0.35), dk = darken(col, 0.3), leaf = mix(p.leaf, col, 0.35);
      hills(g, L.W, 562, 14, col, L.rng, L.bot, 0.4, rim);
      let x = 60; while (x < L.W - 60) { const k = L.rng();
        if (k < 0.4) willow(g, x, 566, 230 + L.rng() * 90, col, rim, L.rng, leaf);
        else if (k < 0.75) mausoleum(g, x, 568, 90 + L.rng() * 60, 150 + L.rng() * 60, col, rim, dk, L.rng() < 0.5 ? p.soul : null, L.rng, { dome: L.rng() < 0.5 });
        else { fence(g, x - 60, x + 90, 566, 46, dk, rim); angel(g, x + 15, 566, 70, col, rim); }
        x += 150 + L.rng() * 140; }
      shadeLayer(g, L, 300, 600, p.near, 0.5); } },
  { id: 6, name: 'Tomb rows, weeping angels & grave candles', group: 'middle', par: 0.32, py: 0.34, padTop: 60, padBot: 260, seed: 61,
    build(g, L) { const p = L.pal; const col = haze(p.mid, p, 0.04), rim = mix(p.rim, col, 0.25), back = haze(col, p, 0.18);
      fillL(g, L, 582, darken(col, 0.2));
      for (let x = 10; x < L.W; x += 18 + L.rng() * 26) tombstone(g, x, 574, 14 + L.rng() * 10, 22 + L.rng() * 18, Math.floor(L.rng() * 4), back, mix(p.rim, back, 0.5), (L.rng() - 0.5) * 0.25);
      for (let x = 30; x < L.W; x += 40 + L.rng() * 60) { if (L.rng() < 0.08) angel(g, x, 590, 95, col, rim, p.soul); else tombstone(g, x, 590, 20 + L.rng() * 16, 34 + L.rng() * 30, Math.floor(L.rng() * 4), col, rim, (L.rng() - 0.5) * 0.3); }
      for (const c of CANDLES) { g.fillStyle = '#e8e4d8'; g.fillRect(c[0] - 1.5, c[1], 3, 7); }
      fillL(g, L, 594, darken(col, 0.25)); shadeLayer(g, L, 500, 610, p.near, 0.45); },
    anim(ctx, X, Y, s, t) { for (const c of CANDLES) { const sx = X(c[0]); if (sx < -30 || sx > ctx.canvas.width + 30) continue; flame(ctx, sx, Y(c[1]), c[3] * s, PAL.candle, t, c[2]); } } },
  { id: 7, name: 'Drifting mist band + next-area cue: the Wailing Belfry rising ahead', group: 'middle', par: 0.42, py: 0.45, padTop: 40, padBot: 120, seed: 71, speed: 16, cue: true,
    build(g, L) { for (let i = 0; i < 90; i++) { const x = L.rng() * L.W, y = 520 + L.rng() * 90; softBlob(g, x, y, 140 + L.rng() * 220, 18 + L.rng() * 30, L.pal.fog, 0.12 + L.rng() * 0.12); } } },
  { id: 8, name: 'Back bank: dead trees, headstones & crypt earth', group: 'behind', par: 0.85, py: 0.88, padTop: 260, padBot: 220, seed: 81, botFill: '#070b12',
    build(g, L) { const p = L.pal; const col = p.near, rim = mix(p.rim, col, 0.55);
      for (let x = 200; x < L.W - 100; x += 480 + L.rng() * 380) deadTree(g, x, 612, 300 + L.rng() * 160, col, rim, L.rng);
      for (let x = 60; x < L.W; x += 140 + L.rng() * 220) tombstone(g, x, 618, 34 + L.rng() * 14, 60 + L.rng() * 40, Math.floor(L.rng() * 4), col, rim, (L.rng() - 0.5) * 0.3);
      fillL(g, L, 610, col); const gr = g.createLinearGradient(0, 610, 0, L.bot); gr.addColorStop(0, col); gr.addColorStop(1, '#070b12'); g.fillStyle = gr; g.fillRect(0, 610, L.W, L.bot - 610); } },
  { id: 9, name: 'Depth veil', group: 'behind', veil: true },
];
// ---- next-area cue (v2): room 2 is "Slumbering Tombs & Wailing Belfry". Room 1 is an open moonlit graveyard,
// so the belfry really can be seen from here: it rises ahead in the last stretch, drawn inside layer 7 (par 0.42),
// world-anchored near the exit instead of tiled. Pre-baked once per bake scale; only a cheap glow pulse is live.
const CUE = { K: 0.72, W: 780, H: 760, TOP: -100, OX: 390, bells: [[-44, 236, 30], [44, 236, 30], [0, 124, 24]] };
function buildCue(g) { const p = PAL; const col = mix(p.near, p.mid, 0.3), rim = mix(p.rim, col, 0.4), dk = darken(col, 0.5), stone = mix(col, p.stone, 0.18), b = 604;
  const r = R(707);
  // earth mound + lantern causeway climbing to the belfry
  g.fillStyle = darken(col, 0.25); g.beginPath(); g.moveTo(-380, b + 30); g.quadraticCurveTo(-200, b - 26, 0, b - 30); g.quadraticCurveTo(220, b - 26, 380, b + 30); g.fill();
  // nave / chapel wings
  rimmed(g, rim, col, c => { g.fillStyle = c; g.fillRect(-270, b - 150, 190, 150); g.beginPath(); g.moveTo(-282, b - 150); g.lineTo(-175, b - 215); g.lineTo(-68, b - 150); g.fill();
    g.fillRect(80, b - 120, 170, 120); g.beginPath(); g.moveTo(70, b - 120); g.lineTo(165, b - 172); g.lineTo(260, b - 120); g.fill(); }, -3, -2);
  gothicTower(g, -292, b, 34, 210, col, rim, dk, p.soul, { rows: 2, spire: 90 });
  gothicTower(g, 262, b, 30, 170, col, rim, dk, p.soul, { rows: 2, spire: 80 });
  for (let i = 0; i < 4; i++) { const wx = -250 + i * 44; g.fillStyle = dk; g.fillRect(wx, b - 118, 14, 52); g.fillStyle = rgba(p.soul, 0.55); g.fillRect(wx + 2, b - 112, 10, 44); }
  // main tower with stepped buttresses
  rimmed(g, rim, col, c => { g.fillStyle = c; g.fillRect(-92, b - 340, 184, 340);
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 92, b - 260); g.lineTo(s * 150, b); g.lineTo(s * 92, b); g.fill(); g.beginPath(); g.moveTo(s * 92, b - 140); g.lineTo(s * 175, b); g.lineTo(s * 150, b); g.fill(); }
    g.fillRect(-104, b - 452, 208, 112);              // belfry stage
    g.fillRect(-70, b - 548, 140, 96);                // upper lantern
    g.beginPath(); g.moveTo(-80, b - 548); g.lineTo(0, b - 690); g.lineTo(80, b - 548); g.fill();   // spire
    for (const s of [-1, 1]) for (const [px, py, ph] of [[104, 452, 70], [70, 548, 46]]) { g.fillRect(s * px - 6, b - py - 8, 12, 40); g.beginPath(); g.moveTo(s * px - 8, b - py - 8); g.lineTo(s * px, b - py - 8 - ph); g.lineTo(s * px + 8, b - py - 8); g.fill(); }
  }, -3, -2);
  // stone coursing
  g.strokeStyle = rgba(stone, 0.5); g.lineWidth = 1.2; for (let y = b - 330; y < b; y += 26) { g.beginPath(); g.moveTo(-90, y); g.lineTo(90, y); g.stroke(); }
  for (let i = 0; i < 3; i++) { const wy = b - 300 + i * 90; g.fillStyle = dk; g.beginPath(); g.moveTo(-12, wy + 52); g.lineTo(-12, wy + 12); g.lineTo(0, wy); g.lineTo(12, wy + 12); g.lineTo(12, wy + 52); g.fill(); if (i !== 1) { g.fillStyle = rgba(p.soul, 0.6); g.fillRect(-8, wy + 14, 16, 34); } }
  // open belfry arches with the great bells, lit from inside by the banshee's soul-light
  for (const [x, y, r0] of CUE.bells) { const top = b - 640 + y; g.fillStyle = darken(dk, 0.5); g.beginPath(); g.moveTo(x - r0, top + 2.6 * r0); g.lineTo(x - r0, top + r0); g.arc(x, top + r0, r0, Math.PI, 0); g.lineTo(x + r0, top + 2.6 * r0); g.fill();
    softBlob(g, x, top + 1.5 * r0, r0 * 1.9, r0 * 2.1, p.soul, 0.75); bell(g, x, top + r0 * 0.75, r0 * 1.05, darken(col, 0.1), rim); }
  // rose window
  g.fillStyle = darken(dk, 0.3); g.beginPath(); g.arc(0, b - 372, 26, 0, Math.PI * 2); g.fill(); g.strokeStyle = rgba(p.soul, 0.6); g.lineWidth = 2; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(0, b - 372); g.lineTo(Math.cos(a) * 24, b - 372 + Math.sin(a) * 24); g.stroke(); }
  // the wail: faint sound rings rolling out of the belfry
  g.strokeStyle = rgba(p.soul, 0.16); for (let k = 1; k <= 4; k++) { g.lineWidth = 3 - k * 0.5; for (const s of [-1, 1]) { g.beginPath(); g.arc(0, b - 400, 120 + k * 46, s < 0 ? Math.PI * 0.82 : -Math.PI * 0.18, s < 0 ? Math.PI * 1.18 : Math.PI * 0.18); g.stroke(); } }
  // lantern posts along the causeway, leading the eye to the tower
  for (let i = 0; i < 6; i++) { const x = -360 + i * 56, y = b + 22 - Math.min(i, 5) * 9; g.fillStyle = dk; g.fillRect(x - 1.5, y - 34, 3, 34); g.fillStyle = rgba(p.candle, 0.9); g.fillRect(x - 3, y - 40, 6, 7); softBlob(g, x, y - 37, 16, 16, p.candle, 0.45); }
  // dead trees + a few graves around the base so it sits in the graveyard
  deadTree(g, -330, b + 10, 150, col, rim, r); deadTree(g, 320, b + 10, 130, col, rim, r);
  for (let x = -200; x < 220; x += 34 + r() * 30) tombstone(g, x, b + 14, 14 + r() * 8, 22 + r() * 14, Math.floor(r() * 4), darken(col, 0.15), rim, (r() - 0.5) * 0.3);
  // depth: mist pooling at the foot
  for (let i = 0; i < 10; i++) softBlob(g, -340 + r() * 680, b + 10 + r() * 16, 120 + r() * 120, 18 + r() * 14, p.fog, 0.22);
}
// ---- front layer 11: world-anchored props (parallax 1.0 on X and Y), a few shared bitmaps so the fade's opaque-box cache stays warm
function buildFrontProps(stage) {
  const r = R(911), p = PAL, f = stage.floorY, W = stage.worldWidth;
  const frond = [frontStrandSprite(p, r, 240, 460, true), frontStrandSprite(p, r, 200, 400, true)];
  const fenceC = spr(230, 120, (g) => { fence(g, 6, 224, 110, 82, darken(p.near, 0.35), rgba(p.rim, 0.3), 16); g.fillStyle = darken(p.leaf, 0.4); for (let i = 0; i < 46; i++) g.fillRect(r() * 230, 96 - r() * 16, 2, 22); });
  const pillar = frontPillarSprite(p, 58, 980);
  const out = [];
  for (let x = 160, i = 0; x < W - 120; x += 620 + r() * 360, i++) out.push({ c: frond[i % 2], x, y: f - 1060 });
  for (let x = 420; x < W - 260; x += 900 + r() * 500) out.push({ c: fenceC, x, y: f - 96 });
  for (let x = 1250; x < W - 200; x += 1700 + r() * 500) out.push({ c: pillar, x, y: f - 940 });
  return out;
}
// ---- weather layer 12: falling willow leaves, soul wisps, bats (stuck to the world, preallocated)
const WX = []; { const r = R(1212); for (let i = 0; i < 46; i++) WX.push({ x: r() * 2400, y: r() * 900, s: 0.5 + r(), ph: r() * 6.28, k: i < 28 ? 0 : i < 40 ? 1 : 2 }); }
const LEAF_A = lighten(PAL.leaf, 0.25), LEAF_B = PAL.leaf, BAT = darken(PAL.near, 0.45);

function createNecroV1Art() {
  let S = 0, VW = 0, VH = 0, baked = [], veil = null, cueC = null;
  function bake(d, s) {
    const H = LH + d.padTop + d.padBot; const { c, g } = mk(TW * s, H * s);
    for (const off of [-TW, 0, TW]) { g.save(); g.scale(s, s); g.translate(off, d.padTop); d.build(g, { W: TW, top: -d.padTop, bot: LH + d.padBot, pal: PAL, rng: R(d.seed) }); g.restore(); }
    return c;
  }
  function load(vw, vh) {
    const s = vh / LH; VW = vw; VH = vh;
    if (!(Math.abs(s - S) > S * 0.02) && baked.length) { if (!veil || veil.width !== Math.ceil(vw) || veil.height !== Math.ceil(vh)) bakeVeil(); return; }
    S = s; for (const b of baked) { if (b.c) b.c.width = 0; if (b.x) b.x.width = 0; }
    baked = DEFS.map(d => d.veil ? { d } : { d, c: bake(d, s), x: d.extra ? bake(d.extra, s) : null });
    if (cueC) cueC.width = 0; { const m = mk(CUE.W * s * CUE.K, CUE.H * s * CUE.K); m.g.scale(s * CUE.K, s * CUE.K); m.g.translate(CUE.OX, -CUE.TOP); buildCue(m.g); cueC = m.c; }
    bakeVeil();
  }
  function bakeVeil() { const { c, g } = mk(VW, VH); const gr = g.createLinearGradient(0, 0, 0, VH); gr.addColorStop(0, 'rgba(4,8,16,0.10)'); gr.addColorStop(0.6, 'rgba(4,8,16,0.22)'); gr.addColorStop(1, 'rgba(3,5,10,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, VW, VH);
    const rg = g.createRadialGradient(VW / 2, VH * 0.45, VH * 0.35, VW / 2, VH / 2, VH * 1.1); rg.addColorStop(0, 'rgba(0,0,6,0)'); rg.addColorStop(1, 'rgba(0,0,6,0.45)'); g.fillStyle = rg; g.fillRect(0, 0, VW, VH); veil = c; }
  function tile(ctx, c, ox, y, vw) { const tw = c.width, h = c.height; let o = ((ox % tw) + tw) % tw; let dx = 0; while (dx < vw) { const w = Math.min(tw - o, vw - dx); ctx.drawImage(c, o | 0, 0, w | 0 || 1, h, dx | 0, y | 0, w | 0 || 1, h); dx += w; o = 0; } }
  let enabled = null; // per-layer toggles for the test panel
  /** v: {camX, zoom, floorScreenY, vw, vh, time} */
  function render(ctx, v) {
    load(v.vw, v.vh); const s = S, dyF = v.floorScreenY - DESIGN_FLOOR * s;
    for (let i = 0; i < baked.length; i++) { const b = baked[i], d = b.d; if (enabled && !enabled[i]) continue;
      if (d.veil) { ctx.drawImage(veil, 0, 0); continue; }
      const y = dyF * d.py - d.padTop * s; const ox = v.camX * v.zoom * d.par + v.time * (d.speed || 0) * s;
      if (d.topFill && y > 0) { ctx.fillStyle = d.topFill; ctx.fillRect(0, 0, v.vw, Math.ceil(y) + 1); }
      if (d.cue && cueC && v.worldW) drawCue(ctx, v, d, y, s);
      tile(ctx, b.c, ox, y, v.vw);
      const yb = y + b.c.height; if (d.botFill && yb < v.vh) { ctx.fillStyle = d.botFill; ctx.fillRect(0, Math.floor(yb) - 1, v.vw, v.vh - yb + 2); }
      if (b.x) tile(ctx, b.x, v.camX * v.zoom * d.par + v.time * d.extra.speed * s, dyF * d.py - d.extra.padTop * s, v.vw);
      if (d.anim) { const tws = b.c.width, o = ((ox % tws) + tws) % tws, y0 = y + d.padTop * s; d.anim(ctx, X => { let sx = X * s - o; if (sx < -40) sx += tws; return sx; }, Y => y0 + Y * s, s, v.time); }
    }
  }
  // cue anchor: at the room's end camera the belfry stands ~68% across the screen; it slides in during the last third
  function drawCue(ctx, v, d, y, s) { const z = v.zoom, camEnd = v.worldW - v.vw / (2 * z), A = camEnd + 0.1 * v.vw / (z * d.par);
    const cx = v.vw / 2 + (A - v.camX) * z * d.par, x0 = cx - CUE.OX * s * CUE.K; if (x0 > v.vw || x0 + cueC.width < 0) return;
    const Ys = Y => y + (Y + d.padTop) * s;   // design y -> screen y for this layer
    const Yk = Y => Ys(604 + (Y - 604) * CUE.K);
    ctx.drawImage(cueC, x0 | 0, Yk(CUE.TOP) | 0);
    // live: the bells' soul-light pulses (one glow sprite, 3 draws)
    const gs = glowSpr(PAL.soul, 32, 1);
    for (let i = 0; i < CUE.bells.length; i++) { const [bx, by, r0] = CUE.bells[i]; const R0 = r0 * 2.4 * s * CUE.K;
      ctx.globalAlpha = 0.18 + 0.16 * Math.sin(v.time * 2.2 + i * 1.7); ctx.drawImage(gs, cx + bx * s * CUE.K - R0, Yk(604 - 640 + by + 1.5 * r0) - R0, R0 * 2, R0 * 2); }
    ctx.globalAlpha = 1; }
  let props = null, propsFor = '';
  /** Front pass: layer 11 (props over the player, fade via frontOcclusion) + layer 12 weather. v adds originX/originY/camY/stage/fadeFn/slotFn/slotBase */
  function renderFront(ctx, v) {
    const key = v.stage.raidId + ':' + v.stage.index; if (propsFor !== key) { props = buildFrontProps(v.stage); propsFor = key; }
    const z = v.zoom;
    if (!enabled || enabled[10]) for (let i = 0; i < props.length; i++) { const p = props[i], c = p.c; const sx = v.originX + (p.x - v.camX) * z, sy = v.originY + (p.y - v.camY) * z, w = c.width * z, h = c.height * z;
      if (sx > v.vw || sx + w < 0 || sy > v.vh || sy + h < 0) continue;
      ctx.globalAlpha = v.fadeFn ? v.fadeFn(v.slotFn(v.slotBase, i), c, p.x, p.y, c.width, c.height) : 1; ctx.drawImage(c, sx, sy, w, h); }
    ctx.globalAlpha = 1;
    if (!enabled || enabled[11]) { const t = v.time, s = S, W = v.vw + 240, H = v.vh + 200, cx = v.camX * z, cy = (v.camY - v.stage.floorY) * z;
      const gs = glowSpr(PAL.soul, 32, 1);
      for (let i = 0; i < WX.length; i++) { const q = WX[i];
        if (q.k === 0) { const y = (((q.y * s + t * 40 * q.s - cy) % H) + H) % H - 100, x = (((q.x * s - cx + Math.sin(t + q.ph) * 40 - t * 20) % W) + W) % W - 120; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 * q.s + q.ph); ctx.fillStyle = q.s > 1.1 ? LEAF_A : LEAF_B; ctx.fillRect(-4 * s, -1.5 * s, 8 * s, 3 * s); ctx.restore(); }
        else if (q.k === 1) { const x = (((q.x * s - cx + t * 12 * q.s) % W) + W) % W - 120, y = ((q.y * 0.6 * s - cy) % H + H) % H - 100 + Math.sin(t * 1.3 + q.ph) * 14 * s; const r = (6 + q.s * 6) * s; ctx.globalAlpha = 0.35 + 0.3 * Math.sin(t * 2 + q.ph); ctx.drawImage(gs, x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; }
        else { const x = (((q.x * s - t * (40 + q.s * 30) * s - cx * 0.5) % W) + W) % W - 120, y = (60 + (i % 4) * 40) * s + Math.sin(t * 2 + i) * 12 - cy * 0.5, f = Math.sin(t * 16 + i * 2) * 5 * s; ctx.fillStyle = BAT; ctx.beginPath(); ctx.moveTo(x - 9 * s, y - f); ctx.quadraticCurveTo(x - 4 * s, y - s, x, y + s); ctx.quadraticCurveTo(x + 4 * s, y - s, x + 9 * s, y - f); ctx.lineTo(x, y + 3 * s); ctx.fill(); } } }
    return true;
  }
  const LAYERS = DEFS.map(d => ({ id: d.id, name: d.name, group: d.group, par: d.par ?? null })).concat([
    { id: 10, name: 'Playfield tiles (existing game tiles)', group: 'tiles', par: 1 },
    { id: 11, name: 'Foreground: willow fronds, iron fence, broken pillar (front)', group: 'front', par: 1 },
    { id: 12, name: 'Weather: falling leaves, soul wisps, bats (front)', group: 'front', par: 1 }]);
  return { LAYERS, load, render, renderFront, setEnabled(arr) { enabled = arr; }, bakedCount: () => baked.length };
}

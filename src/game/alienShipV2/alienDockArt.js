// Alien Ship · DOCK-01 Low-G Docking Hangar · in-game background art v1 (2026-12-05)
// Code-built canvas only (no AI art, no ctx.filter). Ported from the standalone mockup
// "alien-ship-bg-v1-2026-12-05" (Drive, Stage 7 Alien Ship). Every layer is baked to a
// bitmap at room load by alienDockBridge.ts; animated bits blit pre-baked sprites only.
const C = (h, s, l, a) => a === undefined ? `hsl(${h|0},${s|0}%,${l}%)` : `hsla(${h|0},${s|0}%,${l}%,${a})`;
function rng(seed){ let a = seed >>> 0; return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mkCanvas(w, h){ const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
function makePal(h, step){
  const k = step / 4;
  return { h, k,
    spTop: C(h, 70, 3 + k*1.5), spMid: C(h, 60, 8 + k*2), spBot: C(h, 55, 15 + k*3),
    neb: (a) => C(h + 10, 80, 50, a), neb2: (a) => C(h + 45, 85, 60, a),
    far: C(h, 30 + k*12, 12 - k*1.5), far2: C(h, 30 + k*12, 15 - k*1.5),
    hullD: C(h, 25 + k*15, 9 - k*1), hullM: C(h, 25 + k*15, 15 - k*1.5), hullL: C(h, 22 + k*15, 22 - k*2), hullX: C(h, 22 + k*12, 30 - k*2),
    edgeLit: C(h, 45, 42 - k*2), edgeDk: C(h, 40, 5),
    trim: C(h, 85, 55), energy: C(h, 95, 62), energyHi: C(h, 100, 82), energy2: C(h + 40, 95, 66),
    eA: (a) => C(h, 95, 62, a), e2A: (a) => C(h + 40, 95, 66, a),
    warn: C(40, 92 - k*30, 55 - k*5), warnA: (a) => C(40, 92 - k*30, 55 - k*5, a) };
}
// ---------- drawing primitives (code-built only, no filters) ----------
function grad(ctx, x0, y0, x1, y1, stops){ const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; }
function glow(ctx, x, y, r, h, s, l, a){
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, C(h, s, l, a)); g.addColorStop(0.35, C(h, s, l, a * 0.45)); g.addColorStop(1, C(h, s, l, 0));
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function chamPath(ctx, x, y, w, h, c){ // chamfered rectangle path
  c = Math.min(c, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + c, y); ctx.lineTo(x + w - c, y); ctx.lineTo(x + w, y + c); ctx.lineTo(x + w, y + h - c);
  ctx.lineTo(x + w - c, y + h); ctx.lineTo(x + c, y + h); ctx.lineTo(x, y + h - c); ctx.lineTo(x, y + c); ctx.closePath();
}
function panel(ctx, x, y, w, h, fill, lit, dk, c){ // beveled chamfered panel: lit top-left, dark bottom-right
  chamPath(ctx, x, y, w, h, c || 6); ctx.fillStyle = fill; ctx.fill();
  if (lit){ ctx.strokeStyle = lit; ctx.lineWidth = 1.5; ctx.beginPath(); const cc = Math.min(c || 6, w/2, h/2); ctx.moveTo(x, y + h - cc); ctx.lineTo(x, y + cc); ctx.lineTo(x + cc, y); ctx.lineTo(x + w - cc, y); ctx.stroke(); }
  if (dk){ ctx.strokeStyle = dk; ctx.lineWidth = 1.5; ctx.beginPath(); const cc = Math.min(c || 6, w/2, h/2); ctx.moveTo(x + w, y + cc); ctx.lineTo(x + w, y + h - cc); ctx.lineTo(x + w - cc, y + h); ctx.lineTo(x + cc, y + h); ctx.stroke(); }
}
function stars(ctx, w, h, n, R, h0){
  for (let i = 0; i < n; i++){
    const x = R() * w, y = R() * h, b = R(); const s = b > 0.97 ? 2 : 1;
    ctx.fillStyle = C(h0 + (R() - 0.5) * 60, 60, 70 + b * 25, 0.25 + b * 0.75); ctx.fillRect(x, y, s, s);
    if (b > 0.985){ ctx.fillStyle = C(h0, 80, 85, 0.35); ctx.fillRect(x - 3, y, 7 + s - 1, 1); ctx.fillRect(x, y - 3, 1, 7 + s - 1); }
  }
}
function nebula(ctx, x, y, w, h, R, colA, colB, n){
  for (let i = 0; i < n; i++){
    const cx = x + R() * w, cy = y + R() * h, r = 80 + R() * 260;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); const col = R() < 0.6 ? colA : colB;
    g.addColorStop(0, col(0.16 + R() * 0.12)); g.addColorStop(1, col(0)); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
}
function planet(ctx, x, y, r, h, ring){
  if (ring){ ctx.save(); ctx.translate(x, y); ctx.rotate(-0.28); ctx.strokeStyle = C(h + 20, 50, 60, 0.35); for (let i = 0; i < 5; i++){ ctx.lineWidth = 3 + i; ctx.beginPath(); ctx.ellipse(0, 0, r * (1.55 + i * 0.12), r * (0.32 + i * 0.025), 0, Math.PI, Math.PI * 2); ctx.stroke(); } ctx.restore(); }
  const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, C(h + 15, 60, 62)); g.addColorStop(0.55, C(h, 55, 34)); g.addColorStop(1, C(h - 10, 60, 10));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  for (let i = 0; i < 9; i++){ ctx.fillStyle = C(h + (i % 3) * 12, 50, 55 - i * 3, 0.13); ctx.fillRect(x - r, y - r + i * r * 0.23, r * 2, r * 0.09); }
  ctx.restore();
  if (ring){ ctx.save(); ctx.translate(x, y); ctx.rotate(-0.28); ctx.strokeStyle = C(h + 20, 55, 66, 0.55); for (let i = 0; i < 5; i++){ ctx.lineWidth = 3 + i; ctx.beginPath(); ctx.ellipse(0, 0, r * (1.55 + i * 0.12), r * (0.32 + i * 0.025), 0, 0, Math.PI); ctx.stroke(); } ctx.restore(); }
  ctx.strokeStyle = C(h, 90, 75, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r + 1, Math.PI * 0.9, Math.PI * 1.6); ctx.stroke();
}
// alien hull skyline: domes, fins, spires, antennae
function skyline(ctx, x0, x1, base, R, fill, lit, winCol, opt){
  opt = opt || {}; const hMin = opt.hMin || 40, hMax = opt.hMax || 200;
  let x = x0;
  ctx.fillStyle = fill; ctx.fillRect(x0, base, x1 - x0, opt.bottom || 400);
  while (x < x1){
    const w = 40 + R() * 160, h = hMin + R() * (hMax - hMin), kind = R();
    ctx.fillStyle = fill; ctx.beginPath();
    if (kind < 0.3){ ctx.moveTo(x, base); ctx.lineTo(x + w * 0.15, base - h); ctx.lineTo(x + w * 0.85, base - h); ctx.lineTo(x + w, base); }
    else if (kind < 0.5){ ctx.moveTo(x, base); ctx.ellipse(x + w / 2, base - h * 0.3, w / 2, h * 0.7, 0, Math.PI, 0); ctx.lineTo(x + w, base); }
    else if (kind < 0.75){ ctx.moveTo(x, base); ctx.lineTo(x + w * 0.45, base - h * 1.25); ctx.lineTo(x + w * 0.55, base - h * 1.25); ctx.lineTo(x + w, base); }
    else { ctx.moveTo(x, base); ctx.lineTo(x, base - h * 0.6); ctx.lineTo(x + w * 0.3, base - h * 0.6); ctx.lineTo(x + w * 0.4, base - h); ctx.lineTo(x + w * 0.6, base - h); ctx.lineTo(x + w * 0.7, base - h * 0.6); ctx.lineTo(x + w, base - h * 0.6); ctx.lineTo(x + w, base); }
    ctx.closePath(); ctx.fill();
    if (lit){ ctx.strokeStyle = lit; ctx.lineWidth = 1; ctx.stroke(); }
    if (R() < 0.35){ ctx.fillStyle = fill; ctx.fillRect(x + w * 0.5 - 1, base - h * 1.25 - 40 - R() * 50, 2, 60); }
    if (winCol){ ctx.fillStyle = winCol; const rows = (h / 14) | 0; for (let r = 1; r < rows; r++) for (let c = 0; c < w / 12 - 1; c++) if (R() < 0.18) ctx.fillRect(x + 6 + c * 12, base - r * 14, 5, 2); }
    x += w * (0.6 + R() * 0.5);
  }
}
function rib(ctx, x, y0, y1, w, P){ // vertical structural rib with chamfers + light
  panel(ctx, x - w / 2, y0, w, y1 - y0, P.hullM, P.edgeLit, P.edgeDk, w * 0.3);
  ctx.fillStyle = P.hullD; ctx.fillRect(x - w * 0.18, y0 + 20, w * 0.36, y1 - y0 - 40);
  for (let y = y0 + 30; y < y1 - 20; y += 46){ ctx.fillStyle = P.eA(0.55); ctx.fillRect(x - 2, y, 4, 10); }
}
function truss(ctx, x, y, w, h, col, lw){
  ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h);
  const n = Math.max(1, Math.round(w / h)); for (let i = 0; i < n; i++){ const a = x + i * w / n, b = x + (i + 1) * w / n; ctx.moveTo(a, y); ctx.lineTo(b, y + h); ctx.moveTo(b, y); ctx.lineTo(b, y + h); }
  ctx.stroke();
}
function vtruss(ctx, x, y, w, h, col, lw){
  ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.moveTo(x + w, y); ctx.lineTo(x + w, y + h);
  const n = Math.max(1, Math.round(h / w)); for (let i = 0; i < n; i++){ const a = y + i * h / n, b = y + (i + 1) * h / n; ctx.moveTo(x, a); ctx.lineTo(x + w, b); ctx.moveTo(x, b); ctx.lineTo(x + w, b); }
  ctx.stroke();
}
function pipe(ctx, pts, w, P, glowLine){
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.strokeStyle = P.edgeDk; ctx.lineWidth = w + 3; ctx.stroke(); ctx.strokeStyle = P.hullL; ctx.lineWidth = w; ctx.stroke();
  ctx.strokeStyle = P.hullX; ctx.lineWidth = Math.max(1, w * 0.22); ctx.stroke();
  if (glowLine){ ctx.strokeStyle = P.eA(0.6); ctx.lineWidth = Math.max(1, w * 0.12); ctx.stroke(); }
}
function hullWall(ctx, x0, x1, y0, y1, P, R, opt){ // paneled interior wall
  opt = opt || {}; const pw = opt.pw || 96, ph = opt.ph || 64;
  ctx.fillStyle = opt.base || P.hullD; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let y = y0; y < y1; y += ph){ const off = ((y / ph) | 0) % 2 ? pw / 2 : 0;
    for (let x = x0 - off; x < x1; x += pw){ const v = R();
      panel(ctx, x + 2, y + 2, pw - 4, ph - 4, v < 0.15 ? (opt.alt || P.hullL) : (opt.fill || P.hullM), opt.lit || P.edgeLit, P.edgeDk, 5);
      if (v > 0.9 && opt.lights !== false){ ctx.fillStyle = P.eA(0.7); ctx.fillRect(x + 10, y + ph / 2 - 2, pw - 20, 3); }
      if (v > 0.6 && v < 0.66){ ctx.fillStyle = P.warnA(0.65); for (let i = 0; i < 4; i++) ctx.fillRect(x + 8 + i * 9, y + 8, 5, 5); }
    }
  }
}
function catwalk(ctx, x0, x1, y, P, lit){
  ctx.fillStyle = P.hullL; ctx.fillRect(x0, y, x1 - x0, 8); ctx.fillStyle = P.edgeDk; ctx.fillRect(x0, y + 8, x1 - x0, 4);
  ctx.strokeStyle = P.hullX; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y - 26); ctx.lineTo(x1, y - 26); ctx.moveTo(x0, y - 13); ctx.lineTo(x1, y - 13);
  for (let x = x0; x <= x1; x += 32){ ctx.moveTo(x, y); ctx.lineTo(x, y - 26); } ctx.stroke();
  if (lit){ for (let x = x0 + 16; x < x1; x += 64){ ctx.fillStyle = P.eA(0.8); ctx.fillRect(x, y + 3, 6, 2); } }
  ctx.fillStyle = P.hullM; for (let x = x0 + 40; x < x1; x += 260){ ctx.beginPath(); ctx.moveTo(x, y + 12); ctx.lineTo(x + 30, y + 12); ctx.lineTo(x + 15, y + 50); ctx.fill(); }
}
function crate(ctx, x, y, w, h, P, R){
  const hue = R() < 0.5 ? P.h : (R() < 0.5 ? 40 : P.h + 40);
  panel(ctx, x, y - h, w, h, C(hue, 30, 16 - P.k * 2), C(hue, 40, 34), P.edgeDk, 4);
  ctx.strokeStyle = C(hue, 30, 10); ctx.lineWidth = 2; for (let i = 1; i < 4; i++){ ctx.beginPath(); ctx.moveTo(x + i * w / 4, y - h + 4); ctx.lineTo(x + i * w / 4, y - 4); ctx.stroke(); }
  ctx.fillStyle = C(hue, 85, 60, 0.75); ctx.fillRect(x + 6, y - h + 6, 10, 4);
}
function alienShip(ctx, x, y, s, fill, lit, eng){ // sleek alien vessel silhouette pointing right
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(-40, -16, 10, -12); ctx.lineTo(60, -3); ctx.lineTo(70, 0); ctx.lineTo(60, 3); ctx.lineTo(10, 12); ctx.quadraticCurveTo(-40, 16, -60, 0); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30, -10); ctx.lineTo(-50, -30); ctx.lineTo(-20, -11); ctx.moveTo(-30, 10); ctx.lineTo(-50, 30); ctx.lineTo(-20, 11); ctx.fill();
  if (lit){ ctx.strokeStyle = lit; ctx.lineWidth = 1.2 / s; ctx.beginPath(); ctx.moveTo(-58, -1); ctx.quadraticCurveTo(-40, -15, 10, -11); ctx.lineTo(60, -3); ctx.stroke(); }
  if (eng){ ctx.fillStyle = eng; ctx.fillRect(-64, -3, 6, 6); }
  ctx.restore();
}
function vat(ctx, x, yb, w, h, P, R, content, fluidH){
  const fh = fluidH === undefined ? P.h + 60 : fluidH;
  panel(ctx, x - 8, yb - 22, w + 16, 22, P.hullL, P.edgeLit, P.edgeDk, 6); // base
  panel(ctx, x - 6, yb - h - 18, w + 12, 18, P.hullL, P.edgeLit, P.edgeDk, 6); // cap
  const g = grad(ctx, x, 0, x + w, 0, [[0, C(fh, 70, 18, 0.85)], [0.35, C(fh, 80, 38, 0.75)], [0.5, C(fh, 85, 50, 0.7)], [1, C(fh, 70, 14, 0.9)]]);
  ctx.fillStyle = g; ctx.fillRect(x, yb - h - 1, w, h - 21);
  if (content){ ctx.save(); ctx.beginPath(); ctx.rect(x, yb - h, w, h - 22); ctx.clip(); content(ctx, x + w / 2, yb - 22 - (h - 22) * 0.5, w, h); ctx.restore(); }
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x + w * 0.18, yb - h + 4, 3, h - 30);
  ctx.strokeStyle = P.hullX; ctx.lineWidth = 2; ctx.strokeRect(x, yb - h - 1, w, h - 21);
  ctx.fillStyle = C(fh, 95, 70, 0.9); ctx.fillRect(x + w / 2 - 6, yb - 14, 12, 3);
}
function creature(ctx, cx, cy, w, h, col){ // silhouetted specimen
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(cx, cy - h * 0.12, w * 0.16, h * 0.1, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy + h * 0.06, w * 0.12, h * 0.15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = -1; i <= 1; i += 2){ ctx.moveTo(cx + i * w * 0.08, cy); ctx.quadraticCurveTo(cx + i * w * 0.35, cy + h * 0.05, cx + i * w * 0.28, cy + h * 0.28); ctx.moveTo(cx + i * w * 0.05, cy + h * 0.18); ctx.lineTo(cx + i * w * 0.1, cy + h * 0.38); }
  ctx.stroke();
}
function server(ctx, x, yb, w, h, P, R){
  panel(ctx, x, yb - h, w, h, P.hullM, P.edgeLit, P.edgeDk, 8);
  ctx.fillStyle = P.hullD; ctx.fillRect(x + 6, yb - h + 10, w - 12, h - 20);
  for (let y = yb - h + 16; y < yb - 14; y += 10){ for (let c = 0; c < (w - 16) / 8; c++){ const v = R(); if (v < 0.35){ ctx.fillStyle = v < 0.08 ? P.e2A(0.9) : P.eA(0.35 + v); ctx.fillRect(x + 9 + c * 8, y, 4, 2); } } }
}
function holoScreen(ctx, x, y, w, h, P, R){
  ctx.fillStyle = P.eA(0.1); ctx.fillRect(x, y, w, h); ctx.strokeStyle = P.eA(0.55); ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = P.eA(0.5); for (let i = 0; i < h / 7 - 1; i++) ctx.fillRect(x + 5, y + 5 + i * 7, (w - 10) * (0.3 + R() * 0.7), 2);
}
function hazard(ctx, x, y, w, h, P){
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = P.hullD; ctx.fillRect(x, y, w, h); ctx.fillStyle = P.warnA(0.8);
  for (let i = -h; i < w; i += 18){ ctx.beginPath(); ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + 9, y + h); ctx.lineTo(x + i + 9 + h, y); ctx.lineTo(x + i + h, y); ctx.fill(); }
  ctx.restore();
}
function label(ctx, x, y, txt, col, size, align){
  ctx.font = `700 ${size || 13}px system-ui,Segoe UI,Arial,sans-serif`; ctx.textAlign = align || 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillText(txt, x + 1, y + 1); ctx.fillStyle = col; ctx.fillText(txt, x, y);
}
function glyphs(ctx, x, y, n, col, R){ // alien script strip
  ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 0; i < n; i++){ const gx = x + i * 11; const k = (R() * 6) | 0;
    if (k === 0){ ctx.moveTo(gx, y); ctx.lineTo(gx + 7, y + 8); } else if (k === 1){ ctx.moveTo(gx + 3, y); ctx.lineTo(gx + 3, y + 8); ctx.moveTo(gx, y + 4); ctx.lineTo(gx + 7, y + 4); }
    else if (k === 2){ ctx.moveTo(gx + 7, y + 4); ctx.arc(gx + 3.5, y + 4, 3.5, 0, Math.PI * 1.5); } else if (k === 3){ ctx.moveTo(gx, y + 8); ctx.lineTo(gx + 3.5, y); ctx.lineTo(gx + 7, y + 8); }
    else if (k === 4){ ctx.moveTo(gx, y); ctx.lineTo(gx + 7, y); ctx.lineTo(gx, y + 8); ctx.lineTo(gx + 7, y + 8); } else { ctx.rect(gx + 1, y + 1, 5, 6); } }
  ctx.stroke();
}
function cutOut(ctx, fn){ ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; fn(ctx); ctx.restore(); }

// ---------- sprites baked once (anim parts blit these; no gradients or paths per frame) ----------
function bakeSprite(w, h, s, draw){ const c = mkCanvas(w * s, h * s); const g = c.getContext('2d'); g.scale(s, s); draw(g); return c; }
function glowSprite(r, h, sat, l, a, s){ return bakeSprite(r * 2, r * 2, s, g => glow(g, r, r, r, h, sat, l, a)); }

export const DOCK_FL = 600; // floor line in layer reference units (reference viewport height 720)
const P = makePal(192, 0);   // palette step 0/4 · steel cyan baseline (Stage 7 cadence: cyan -> magenta void)
export const DOCK_PAL = P;

// Each layer: px/py parallax, minY/maxY = art band in reference units (outside it the bridge fills
// with topFill / botFill or the repeating botPattern). bake(c, L) draws in reference units;
// anim(ctx, t, L, s, vx0, vx1) draws moving bits in screen px (translate only) from baked sprites.
export const DOCK_LAYERS = [
  { id: 'space', group: 'back', name: '1 Deep space + nebula + stars', px: 0, py: 0, minY: -2000, maxY: 3000, topFill: P.spTop, botFill: P.spBot,
    bake(c, L){ c.fillStyle = grad(c, 0, L.y0, 0, L.y1, [[0, P.spTop], [0.5, P.spMid], [1, P.spBot]]); c.fillRect(L.x0, L.y0, L.x1 - L.x0, L.y1 - L.y0);
      nebula(c, L.x0, L.y0, L.x1 - L.x0, L.y1 - L.y0, L.R, P.neb, P.neb2, 12); c.save(); c.translate(L.x0, L.y0); stars(c, L.x1 - L.x0, L.y1 - L.y0, Math.min(2500, ((L.x1 - L.x0) * (L.y1 - L.y0) / 2000) | 0), L.R, P.h); c.restore(); } },
  { id: 'giant', group: 'back', name: '2 Ringed gas giant + orbital ring station', px: 0.02, py: 0.02, minY: -400, maxY: 900,
    bake(c, L){ const cx = L.x0 + (L.x1 - L.x0) * 0.62;
      glow(c, L.x0 + 160, 120, 260, 45, 90, 70, 0.18); planet(c, cx, 210, 165, P.h + 8, true); planet(c, cx + 360, 90, 22, P.h - 30, false);
      c.save(); c.translate(L.x0 + (L.x1 - L.x0) * 0.25, 180); c.strokeStyle = P.far2; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, 110, 28, -0.1, 0, Math.PI * 2); c.stroke();
      c.lineWidth = 2; for (let i = 0; i < 8; i++){ const a = i * Math.PI / 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 110, Math.sin(a) * 28); c.stroke(); }
      c.fillStyle = P.far2; c.fillRect(-10, -40, 20, 80); c.fillStyle = P.eA(0.6); for (let i = 0; i < 10; i++) c.fillRect(-100 + i * 22, -2, 3, 3); c.restore(); } },
  { id: 'fleet', group: 'back', name: '3 Harvest fleet at anchor + moving traffic', px: 0.05, py: 0.05, minY: -400, maxY: 900,
    bake(c, L){ for (let x = L.x0 + 80; x < L.x1; x += 260 + L.R() * 240){ alienShip(c, x, 120 + L.R() * 260, 0.6 + L.R() * 0.9, P.far, P.eA(0.35), P.eA(0.6)); }
      L.ship = bakeSprite(150, 70, L.s, g => { g.fillStyle = P.eA(0.25); g.fillRect(0, 34, 40, 2); alienShip(g, 95, 35, 0.6, P.far2, P.eA(0.6), P.energyHi); });
      L.ships = []; for (let i = 0; i < 6; i++) L.ships.push({ x: L.R() * (L.x1 - L.x0) + L.x0, y: 60 + L.R() * 320, v: 10 + L.R() * 26 }); },
    anim(ctx, t, L, s, vx0, vx1){ const span = L.x1 - L.x0 + 300; for (const sh of L.ships){ const x = L.x0 - 150 + ((sh.x - L.x0 + t * sh.v) % span); if (x < vx0 - 160 || x > vx1 + 10) continue; ctx.drawImage(L.ship, Math.round(x * s), Math.round(sh.y * s)); } } },
  { id: 'bay', group: 'back', name: '4 Colossal hangar bay frame (doors open to space)', px: 0.18, py: 0.12, minY: -700, maxY: 900, topFill: P.hullD, botFill: P.hullD,
    bake(c, L){ hullWall(c, L.x0, L.x1, L.y0, L.y1, P, L.R, { pw: 120, ph: 80 });
      const bays = []; for (let x = L.x0 + 120; x < L.x1 - 300; x += 900) bays.push([x, -60, 720, DOCK_FL - 110]);
      cutOut(c, g => bays.forEach(b => { chamPath(g, b[0], b[1], b[2], b[3], 60); g.fill(); }));
      bays.forEach((b, i) => { const [x, y, w, h] = b; c.strokeStyle = P.hullL; c.lineWidth = 14; chamPath(c, x - 7, y - 7, w + 14, h + 14, 64); c.stroke();
        c.strokeStyle = P.edgeLit; c.lineWidth = 2; chamPath(c, x - 14, y - 14, w + 28, h + 28, 68); c.stroke(); c.strokeStyle = P.eA(0.8); chamPath(c, x - 1, y - 1, w + 2, h + 2, 60); c.stroke();
        c.fillStyle = P.eA(0.05); chamPath(c, x, y, w, h, 60); c.fill(); hazard(c, x + 40, y + h - 4, w - 80, 14, P);
        for (let k = 0; k < 6; k++){ c.fillStyle = P.warnA(0.9); c.fillRect(x + 30 + k * (w - 60) / 5, y + h + 18, 6, 6); }
        label(c, x + w / 2, y + h + 46, 'BAY ' + (i + 1) + ' · DOCK-01', P.eA(0.7), 12); });
      c.fillStyle = P.hullD; c.fillRect(L.x0, L.y0, L.x1 - L.x0, -90 - L.y0); for (let x = L.x0; x < L.x1; x += 60){ c.fillStyle = P.eA(0.6); c.fillRect(x + 10, -100, 30, 3); } } },
  { id: 'gantry', group: 'mid', name: '5 Ceiling gantries, docked dropships + moving cargo cranes', px: 0.3, py: 0.22, minY: -700, maxY: 900,
    bake(c, L){ truss(c, L.x0, -200, L.x1 - L.x0, 36, P.hullL, 3); truss(c, L.x0, -130, L.x1 - L.x0, 24, P.hullM, 2);
      for (let x = L.x0 + 200; x < L.x1; x += 560) vtruss(c, x, -106, 30, DOCK_FL + 106, P.hullM, 3);
      for (let x = L.x0 + 420; x < L.x1; x += 760){ const y = 380;
        c.fillStyle = P.hullM; c.fillRect(x - 120, y + 40, 240, 16); c.fillRect(x - 100, y + 56, 12, 180); c.fillRect(x + 88, y + 56, 12, 180);
        c.save(); c.translate(x, y); c.scale(2.6, 2.6); c.fillStyle = P.hullL; c.beginPath(); c.moveTo(-50, 8); c.quadraticCurveTo(-40, -14, 0, -16); c.quadraticCurveTo(40, -14, 52, 8); c.lineTo(30, 14); c.lineTo(-30, 14); c.closePath(); c.fill();
        c.strokeStyle = P.edgeLit; c.lineWidth = 0.6; c.stroke(); c.fillStyle = P.eA(0.7); c.fillRect(-20, -6, 40, 2); c.fillStyle = P.warnA(0.8); c.fillRect(-48, 6, 4, 3); c.fillRect(44, 6, 4, 3); c.restore();
        pipe(c, [x - 60, y + 30, x - 60, -100], 6, P, true); }
      L.crane = []; L.trolley = bakeSprite(100, 60, L.s, g => { g.fillStyle = P.hullL; g.fillRect(16, 0, 68, 20); g.fillStyle = P.warn; g.fillRect(20, 20, 60, 4); });
      L.box = [40, P.h].map(hue => bakeSprite(100, 56, L.s, g => { panel(g, 4, 4, 92, 46, C(hue, 30, 18), C(hue, 40, 36), P.edgeDk, 4); g.fillStyle = C(hue, 85, 60, 0.8); g.fillRect(14, 10, 12, 4); }));
      L.beacon = glowSprite(26, 40, 95, 60, 0.7, L.s);
      for (let x = L.x0 + 300; x < L.x1; x += 640) L.crane.push({ x, r: 120 + L.R() * 120, v: 0.25 + L.R() * 0.3, ph: L.R() * 6, b: L.R() < 0.5 ? 0 : 1 }); },
    anim(ctx, t, L, s, vx0, vx1){ ctx.strokeStyle = P.hullX; ctx.lineWidth = 2 * s;
      for (const k of L.crane){ const x = k.x + Math.sin(t * k.v + k.ph) * k.r; if (x < vx0 - 120 || x > vx1 + 120) continue; const drop = 150 + Math.sin(t * k.v * 1.7 + k.ph) * 40;
        ctx.drawImage(L.trolley, Math.round((x - 50) * s), Math.round(-144 * s));
        ctx.beginPath(); ctx.moveTo((x - 10) * s, -120 * s); ctx.lineTo((x - 10) * s, (-120 + drop) * s); ctx.moveTo((x + 10) * s, -120 * s); ctx.lineTo((x + 10) * s, (-120 + drop) * s); ctx.stroke();
        ctx.drawImage(L.box[k.b], Math.round((x - 50) * s), Math.round((-124 + drop) * s));
        if (Math.sin(t * 4 + k.ph) > 0.2) ctx.drawImage(L.beacon, Math.round((x - 26) * s), Math.round(-152 * s)); } } },
  { id: 'dropship', group: 'mid', name: '6 Landed xeno-dropship on its pad + fuel lines', px: 0.5, py: 0.32, minY: -700, maxY: 900,
    bake(c, L){ for (let x = L.x0 + 700; x < L.x1; x += 1500){ const y = DOCK_FL - 60;
        c.fillStyle = P.hullD; c.fillRect(x - 330, y + 10, 660, 26); hazard(c, x - 330, y + 4, 660, 8, P);
        c.save(); c.translate(x, y - 90); c.scale(4.2, 4.2); c.fillStyle = P.hullM; c.beginPath(); c.moveTo(-70, 10); c.quadraticCurveTo(-55, -22, 0, -26); c.quadraticCurveTo(50, -22, 72, 6); c.lineTo(78, 12); c.lineTo(40, 18); c.lineTo(-40, 18); c.closePath(); c.fill();
        c.strokeStyle = P.edgeLit; c.lineWidth = 0.5; c.stroke(); c.fillStyle = P.hullL; c.beginPath(); c.moveTo(-30, -18); c.quadraticCurveTo(0, -30, 30, -18); c.lineTo(20, -10); c.lineTo(-20, -10); c.fill();
        c.fillStyle = P.eA(0.75); c.fillRect(-22, -16, 44, 2); for (let i = -3; i <= 3; i++) c.fillRect(i * 10 - 1, 4, 2, 2);
        c.fillStyle = P.hullL; c.fillRect(-46, 18, 4, 9); c.fillRect(42, 18, 4, 9); c.fillRect(-50, 26, 12, 2); c.fillRect(38, 26, 12, 2);
        c.fillStyle = P.hullD; c.beginPath(); c.moveTo(60, 8); c.lineTo(90, 26); c.lineTo(60, 18); c.fill(); c.restore();
        pipe(c, [x - 380, y + 10, x - 380, y - 120, x - 250, y - 120], 10, P, true);
        vtruss(c, x + 380, y - 420, 40, 430, P.hullL, 3); c.fillStyle = P.hullL; c.fillRect(x + 240, y - 430, 200, 18); }
      for (let x = L.x0; x < L.x1; x += 300 + L.R() * 200) crate(c, x, DOCK_FL - 20, 80 + L.R() * 50, 40 + L.R() * 40, P, L.R);
      c.fillStyle = P.hullD; c.fillRect(L.x0, DOCK_FL - 22, L.x1 - L.x0, L.y1 - DOCK_FL + 22); } },
  { id: 'containers', group: 'mid', name: '7 Container stacks, catwalks, signage + chasing guide lights + steam', px: 0.7, py: 0.55, minY: -700, maxY: 900,
    bake(c, L){ for (let x = L.x0 + 100; x < L.x1; x += 520 + L.R() * 260){ let y = DOCK_FL + 10; const n = 1 + (L.R() * 3 | 0); for (let i = 0; i < n; i++){ const w = 110 + L.R() * 40; crate(c, x + (L.R() - 0.5) * 20, y, w, 56, P, L.R); y -= 56; } }
      for (let x = L.x0 + 300; x < L.x1; x += 1400){ catwalk(c, x, x + 620, DOCK_FL - 250, P, true); c.fillStyle = P.hullM; c.fillRect(x + 40, DOCK_FL - 238, 16, 260); c.fillRect(x + 560, DOCK_FL - 238, 16, 260);
        holoScreen(c, x + 200, DOCK_FL - 360, 160, 70, P, L.R); label(c, x + 280, DOCK_FL - 372, 'DOCK-01', P.energy, 14); }
      c.fillStyle = P.hullD; c.fillRect(L.x0, DOCK_FL + 10, L.x1 - L.x0, L.y1 - DOCK_FL);
      L.puff = glowSprite(40, P.h, 20, 80, 0.35, L.s); L.vents = []; for (let x = L.x0 + 500; x < L.x1; x += 900) L.vents.push({ x, ph: L.R() * 6 }); },
    anim(ctx, t, L, s, vx0, vx1){ const y = Math.round((DOCK_FL + 4) * s); const s0 = Math.floor(vx0 / 48) * 48;
      for (let x = s0; x < vx1; x += 48){ const a = Math.max(0, 1 - Math.abs(((x / 48 + t * 8) % 12)) / 3); ctx.globalAlpha = 0.15 + a * 0.85; ctx.fillStyle = P.energyHi; ctx.fillRect(Math.round(x * s), y, Math.ceil(10 * s), Math.ceil(3 * s)); }
      for (const v of L.vents){ if (v.x < vx0 - 100 || v.x > vx1 + 100) continue; for (let i = 0; i < 4; i++){ const p = (t * 0.5 + i / 4 + v.ph) % 1; ctx.globalAlpha = 1 - p; const r = 0.6 + p * 1.4;
        ctx.drawImage(L.puff, Math.round((v.x + Math.sin(p * 5 + v.ph) * 12 - 40 * r) * s), Math.round((DOCK_FL - 10 - p * 160 - 40 * r) * s), Math.round(80 * r * s), Math.round(80 * r * s)); } }
      ctx.globalAlpha = 1; } },
  { id: 'backwall', group: 'behind', name: '8 Deck back wall + sub-bay hull (behind the playfield)', px: 0.85, py: 0.85, minY: DOCK_FL - 130, maxY: DOCK_FL + 240,
    bake(c, L){ const y0 = DOCK_FL - 110; hullWall(c, L.x0, L.x1, y0, L.y1, P, L.R, { pw: 128, ph: 48, fill: P.hullD, alt: P.hullM, lit: P.edgeDk });
      c.fillStyle = P.hullL; c.fillRect(L.x0, y0 - 10, L.x1 - L.x0, 10); c.fillStyle = P.edgeLit; c.fillRect(L.x0, y0 - 10, L.x1 - L.x0, 1.5);
      c.fillStyle = P.eA(0.5); for (let x = L.x0 + 30; x < L.x1; x += 180) c.fillRect(x, y0 - 6, 50, 2);
      for (let x = L.x0 + 60; x < L.x1; x += 420 + L.R() * 200){ panel(c, x, y0 - 20, 26, 140, P.hullM, P.edgeLit, P.edgeDk, 6); c.fillStyle = P.eA(0.7); c.fillRect(x + 11, y0 - 10, 4, 40); } },
    // repeating sub-bay wall below the band: fuel pipelines, ribs and coolant glow (one tile, used as a pattern)
    botPattern(s){ const R = rng(9917); return bakeSprite(512, 240, s, g => { hullWall(g, 0, 512, 0, 240, P, R, { pw: 128, ph: 60, fill: C(P.h, 30, 8), alt: P.hullD, lit: P.hullM, lights: false });
      pipe(g, [0, 70, 512, 70], 12, P, true); pipe(g, [0, 96, 512, 96], 7, P, false); rib(g, 64, 0, 240, 34, P); rib(g, 320, 0, 240, 34, P);
      g.fillStyle = C(P.h - 20, 85, 55, 0.18); g.fillRect(0, 200, 512, 40); }); } },
  { id: 'veil', group: 'behind', name: '9 Depth veil (darkens everything behind the playfield)', type: 'veil' },
  { id: 'tiles', group: 'tiles', name: '10 Playfield tiles (existing Alien Ship room 1 platforms)', type: 'tiles' },
  { id: 'front', group: 'front', name: '11 Front: hanging crane cables + hull pillars over the player (1.0, fades to 50%)', type: 'front' },
  { id: 'motes', group: 'front', name: '12 Weather: drifting low-G hangar dust + amber sparks', type: 'particles' },
];

// Front props in WORLD pixels (stuck to the world, parallax 1.0). Each gets its own baked canvas.
export function dockFrontItems(worldW, floorY){
  const it = [];
  for (const x of [620, 1500, 2600, 3050, 4050]){ if (x > worldW - 40) continue; const len = 300 + (x % 7) * 20;
    it.push({ x: x - 40, y: 0, w: 80, h: len + 60, bob: 3, draw(g){ g.strokeStyle = '#03070d'; g.lineWidth = 7; g.beginPath(); g.moveTo(x - 20, 0); g.quadraticCurveTo(x - 30, len * 0.5, x - 10, len); g.moveTo(x + 18, 0); g.quadraticCurveTo(x + 30, len * 0.4, x + 12, len - 60); g.stroke();
      g.fillStyle = P.hullM; g.beginPath(); g.moveTo(x - 24, len); g.lineTo(x + 4, len); g.lineTo(x - 2, len + 26); g.lineTo(x - 18, len + 26); g.fill(); g.fillStyle = P.warn; g.fillRect(x - 16, len + 10, 12, 4); } }); }
  for (const x of [700, 2300, 3330]){ if (x > worldW - 60) continue; const top = 120, bot = floorY + 105;
    it.push({ x: x - 40, y: top, w: 80, h: bot - top, draw(g){ panel(g, x - 40, top, 80, bot - top, '#060b14', P.hullM, '#000', 12); g.fillStyle = '#02050a'; g.fillRect(x - 20, top + 20, 40, bot - top - 40);
      g.fillStyle = P.eA(0.55); for (let y = top + 40; y < bot - 40; y += 80) g.fillRect(x - 3, y, 6, 22); hazard(g, x - 40, floorY - 70, 80, 18, P); } }); }
  for (const x of [1150, 2620]){ const top = floorY + 110, bot = floorY + 780;
    it.push({ x: x - 26, y: top, w: 52, h: bot - top, draw(g){ g.fillStyle = '#04080f'; g.fillRect(x - 18, top, 36, bot - top); g.fillStyle = P.hullM; for (let y = top + 30; y < bot; y += 140) g.fillRect(x - 26, y, 52, 14); g.fillStyle = P.eA(0.4); g.fillRect(x - 2, top, 4, bot - top); } }); }
  return it;
}
export const DOCK_MOTES = { n: 70, hueA: 192, hueB: 40 };
export { rng, mkCanvas, C };

// Tiles-layer structure (world px, parallax 1.0): the landed dropship hull that carries the existing
// 'alien_dropship_hull' platforms (al1-ship1..3 + dorsal fin), so those tiles never float.
export const DOCK_SHIP_BOX = { x: 1100, y: 250, w: 1360, h: 750 };
export function drawDockShipStructure(g){
  const ox = DOCK_SHIP_BOX.x, oy = DOCK_SHIP_BOX.y; g.save(); g.translate(-ox, -oy);
  // landing legs
  for (const lx of [1250, 1560, 1900, 2300]){ g.fillStyle = P.hullD; g.beginPath(); g.moveTo(lx - 14, 890); g.lineTo(lx + 14, 890); g.lineTo(lx + 30, 990); g.lineTo(lx - 30, 990); g.fill(); panel(g, lx - 40, 984, 80, 16, P.hullL, P.edgeLit, P.edgeDk, 5); }
  // dorsal fin
  g.beginPath(); g.moveTo(1585, 600); g.lineTo(1610, 300); g.quadraticCurveTo(1615, 272, 1645, 272); g.lineTo(1960, 272); g.quadraticCurveTo(1985, 272, 1990, 300); g.lineTo(2055, 600); g.closePath();
  g.fillStyle = grad(g, 0, 270, 0, 600, [[0, P.hullL], [0.25, P.hullM], [1, P.hullD]]); g.fill(); g.strokeStyle = P.edgeLit; g.lineWidth = 2; g.stroke();
  for (let y = 330; y < 590; y += 52){ g.fillStyle = P.edgeDk; g.fillRect(1625 - (y - 330) * 0.08, y, 340 + (y - 330) * 0.3, 3); }
  for (let i = 0; i < 6; i++){ g.fillStyle = P.eA(0.7); g.fillRect(1660 + i * 50, 300, 22, 5); }
  // fuselage: top edge follows the three hull platforms (610 / 585 / 650)
  g.beginPath(); g.moveTo(1110, 770); g.quadraticCurveTo(1118, 640, 1170, 612); g.lineTo(1550, 612); g.lineTo(1620, 587); g.lineTo(2080, 587); g.lineTo(2140, 652); g.lineTo(2420, 652);
  g.quadraticCurveTo(2455, 700, 2440, 760); g.lineTo(2380, 900); g.lineTo(1210, 900); g.closePath();
  g.fillStyle = grad(g, 0, 585, 0, 900, [[0, P.hullL], [0.18, P.hullM], [1, P.hullD]]); g.fill(); g.strokeStyle = P.edgeLit; g.lineWidth = 2; g.stroke();
  // plating seams, ports, intake glow, hazard band on the belly
  g.strokeStyle = P.edgeDk; g.lineWidth = 2; for (let x = 1240; x < 2400; x += 120){ g.beginPath(); g.moveTo(x, 640); g.lineTo(x - 20, 895); g.stroke(); }
  g.beginPath(); g.moveTo(1150, 720); g.lineTo(2430, 720); g.moveTo(1190, 820); g.lineTo(2400, 820); g.stroke();
  for (let x = 1260; x < 2380; x += 64){ g.fillStyle = P.eA(0.65); g.fillRect(x, 690, 26, 6); }
  hazard(g, 1230, 872, 1140, 14, P);
  for (const x of [1180, 2410]){ glow(g, x, 760, 40, P.h, 95, 60, 0.6); }
  label(g, 1840, 790, 'XD-7 · HARVESTER DROPSHIP', P.eA(0.6), 18);
  g.restore();
}

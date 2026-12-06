// Frost Warden layout v12 (TEST) rendering: vertical backdrop coverage for the taller/deeper floors, foreshadowing
// landmarks at the end of each floor, small story cues (claw marks, frozen bodies, red glow cracks) and a title card.
// Drawn in the v9 look: pixel canvases (2-3 px per pixel, no smoothing), stage tile palettes, ink hatching, glow passes.
import { getFrostV9Art } from '../frostV9/frostV9Art.js';
import { isMobileRender } from '../affinityFx';
import { FRONT_SLOT, frontOcclusionAlphaWorldCanvas } from '../frontOcclusion';
import type { StageDef } from '../types';
import { frostV12Meta, type FrostV12Meta } from './frostLayoutV12';

type RGB = number[];
type Ctx = CanvasRenderingContext2D;
const rgba = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const AMBER: RGB = [240, 160, 80];
const VIOLET: RGB = [176, 128, 255];
const RED: RGB = [255, 48, 64];
const BANNER: RGB = [120, 22, 34];

function cvs(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}
function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pal(idx: number) {
  const P = getFrostV9Art().pal('s' + (idx + 1)) || getFrostV9Art().pal('s1');
  return { S: P.S as RGB[], SN: P.SN as RGB[], IC: P.IC as RGB[], RUNE: (P.RUNE as RGB) || [92, 200, 240], OUT: (P.OUT as RGB) || [2, 3, 9] };
}
function path(x: Ctx, pts: number[]) {
  x.beginPath();
  x.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]);
  x.closePath();
}
function poly(x: Ctx, pts: number[], c: RGB, a = 1) {
  x.fillStyle = rgba(c, a);
  path(x, pts);
  x.fill();
}
function ell(x: Ctx, cx: number, cy: number, rx: number, ry: number, c: RGB, a = 1) {
  x.fillStyle = rgba(c, a);
  x.beginPath();
  x.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
  x.fill();
}
function rect(x: Ctx, X: number, Y: number, w: number, h: number, c: RGB, a = 1) {
  x.fillStyle = rgba(c, a);
  x.fillRect(Math.round(X), Math.round(Y), Math.round(w), Math.round(h));
}
function line(x: Ctx, pts: number[], c: RGB, w = 1, a = 1) {
  x.strokeStyle = rgba(c, a);
  x.lineWidth = w;
  x.beginPath();
  x.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]);
  x.stroke();
}
/** v9 "ink" finish on a silhouette canvas: shadow side (right of splitX), diagonal hatching, crisp pixel alpha. */
function inkShade(c: HTMLCanvasElement, splitX: number, shadow: RGB, hatch: RGB, step = 3, hatchFrom = 0) {
  const x = c.getContext('2d')!;
  x.save();
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = rgba(shadow, 0.55);
  x.fillRect(splitX, 0, c.width - splitX, c.height);
  x.strokeStyle = rgba(hatch, 0.75);
  x.lineWidth = 1;
  for (let k = -c.height; k < c.width; k += step) {
    x.beginPath();
    x.moveTo(Math.max(k, splitX - 8), hatchFrom + Math.max(0, splitX - 8 - k));
    x.lineTo(k + c.height, c.height + hatchFrom);
    x.stroke();
  }
  x.restore();
  crisp(c);
}
function crisp(c: HTMLCanvasElement) {
  const x = c.getContext('2d')!;
  const id = x.getImageData(0, 0, c.width, c.height);
  const d = id.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 100 ? 255 : 0;
  x.putImageData(id, 0, 0);
}
function snowCap(x: Ctx, X: number, Y: number, w: number, c: RGB, r: () => number) {
  for (let i = 0; i < w; i++) {
    const h = 1 + Math.round(r() * 2);
    rect(x, X + i, Y - h + 1, 1, h, c);
  }
}
function icicles(x: Ctx, X: number, Y: number, w: number, c: RGB, r: () => number, maxL = 7) {
  for (let i = 0; i < w; i += 2 + Math.floor(r() * 3)) {
    const L = 2 + Math.floor(r() * maxL);
    poly(x, [X + i, Y, X + i + 2, Y, X + i + 1, Y + L], c);
  }
}

// ---------------------------------------------------------------- statues (ink figures)
function statueStanding(x: Ctx, cx: number, by: number, h: number, body: RGB, dark: RGB, snow: RGB, eye: RGB, r: () => number) {
  const u = h / 8;
  poly(x, [cx - 1.1 * u, by, cx - 0.9 * u, by - 3.6 * u, cx - 0.1 * u, by - 3.6 * u, cx - 0.25 * u, by], body);
  poly(x, [cx + 0.25 * u, by, cx + 0.1 * u, by - 3.6 * u, cx + 0.9 * u, by - 3.6 * u, cx + 1.1 * u, by], body);
  poly(x, [cx - 1.4 * u, by - 3.1 * u, cx - 1.1 * u, by - 4.7 * u, cx + 1.1 * u, by - 4.7 * u, cx + 1.4 * u, by - 3.1 * u], body);
  poly(x, [cx - 1.1 * u, by - 4.6 * u, cx - 1.6 * u, by - 6.6 * u, cx + 1.6 * u, by - 6.6 * u, cx + 1.1 * u, by - 4.6 * u], body);
  ell(x, cx - 1.55 * u, by - 6.45 * u, 0.62 * u, 0.42 * u, body);
  ell(x, cx + 1.55 * u, by - 6.45 * u, 0.62 * u, 0.42 * u, body);
  poly(x, [cx - 0.45 * u, by - 6.6 * u, cx - 0.55 * u, by - 7.5 * u, cx, by - 8 * u, cx + 0.55 * u, by - 7.5 * u, cx + 0.45 * u, by - 6.6 * u], body);
  poly(x, [cx - 0.1 * u, by - 8 * u, cx + 0.1 * u, by - 8 * u, cx + 0.9 * u, by - 8.6 * u, cx + 0.2 * u, by - 7.6 * u], body); // crest
  rect(x, cx - 0.35 * u, by - 7.3 * u, 0.7 * u, Math.max(1, 0.16 * u), dark); // visor slit
  rect(x, cx - 0.25 * u, by - 7.3 * u, Math.max(1, 0.15 * u), Math.max(1, 0.14 * u), eye);
  rect(x, cx + 0.12 * u, by - 7.3 * u, Math.max(1, 0.15 * u), Math.max(1, 0.14 * u), eye);
  poly(x, [cx + 1.5 * u, by - 6.4 * u, cx + 2.2 * u, by - 6.2 * u, cx + 2.3 * u, by - 4.6 * u, cx + 1.8 * u, by - 4.6 * u], body); // spear arm
  line(x, [cx + 2.05 * u, by - 0.6 * u, cx + 2.05 * u, by - 9.6 * u], dark, Math.max(1, 0.18 * u));
  poly(x, [cx + 1.85 * u, by - 9.6 * u, cx + 2.05 * u, by - 10.6 * u, cx + 2.25 * u, by - 9.6 * u], body);
  ell(x, cx - 1.95 * u, by - 5.0 * u, 0.85 * u, 1.35 * u, body); // shield
  ell(x, cx - 1.95 * u, by - 5.0 * u, 0.3 * u, 0.45 * u, dark);
  snowCap(x, cx - 2.1 * u, by - 6.85 * u, 1.2 * u, snow, r);
  snowCap(x, cx + 1.0 * u, by - 6.85 * u, 1.2 * u, snow, r);
  snowCap(x, cx - 0.5 * u, by - 7.95 * u, 1.0 * u, snow, r);
}
function statueKneeling(x: Ctx, cx: number, by: number, h: number, body: RGB, dark: RGB, snow: RGB, eye: RGB, r: () => number) {
  const u = h / 6;
  poly(x, [cx - 1.8 * u, by, cx - 1.6 * u, by - 1.0 * u, cx - 0.2 * u, by - 1.2 * u, cx, by], body); // shin on ground
  poly(x, [cx + 0.2 * u, by, cx + 0.5 * u, by - 2.0 * u, cx + 1.4 * u, by - 2.1 * u, cx + 1.3 * u, by], body); // raised knee
  poly(x, [cx - 1.2 * u, by - 1.1 * u, cx - 1.3 * u, by - 3.9 * u, cx + 1.1 * u, by - 3.9 * u, cx + 0.9 * u, by - 1.6 * u], body);
  ell(x, cx - 1.25 * u, by - 3.8 * u, 0.55 * u, 0.38 * u, body);
  ell(x, cx + 1.05 * u, by - 3.8 * u, 0.55 * u, 0.38 * u, body);
  poly(x, [cx - 0.5 * u, by - 3.9 * u, cx - 0.55 * u, by - 4.8 * u, cx - 0.1 * u, by - 5.3 * u, cx + 0.5 * u, by - 4.9 * u, cx + 0.45 * u, by - 3.9 * u], body);
  rect(x, cx - 0.3 * u, by - 4.6 * u, 0.6 * u, Math.max(1, 0.14 * u), dark);
  rect(x, cx - 0.2 * u, by - 4.6 * u, Math.max(1, 0.14 * u), Math.max(1, 0.12 * u), eye);
  // greatsword planted in front, both hands on the pommel
  line(x, [cx + 1.9 * u, by, cx + 1.9 * u, by - 3.6 * u], body, Math.max(1, 0.32 * u));
  rect(x, cx + 1.4 * u, by - 3.4 * u, 1.0 * u, Math.max(1, 0.2 * u), dark);
  poly(x, [cx + 0.9 * u, by - 3.6 * u, cx + 1.9 * u, by - 3.9 * u, cx + 1.9 * u, by - 3.3 * u], body);
  snowCap(x, cx - 1.7 * u, by - 4.1 * u, 1.0 * u, snow, r);
  snowCap(x, cx + 0.6 * u, by - 4.1 * u, 1.0 * u, snow, r);
  snowCap(x, cx + 0.5 * u, by - 2.1 * u, 0.9 * u, snow, r);
}
function statueBroken(x: Ctx, cx: number, by: number, h: number, body: RGB, dark: RGB, snow: RGB, r: () => number) {
  const u = h / 6;
  poly(x, [cx - 1.6 * u, by, cx - 1.4 * u, by - 3.6 * u, cx - 0.6 * u, by - 4.2 * u, cx + 0.7 * u, by - 4.0 * u, cx + 1.4 * u, by - 3.4 * u, cx + 1.6 * u, by], body);
  poly(x, [cx - 0.3 * u, by - 4.1 * u, cx - 0.2 * u, by - 4.6 * u, cx + 0.3 * u, by - 4.5 * u, cx + 0.35 * u, by - 4.05 * u], dark); // neck stump
  poly(x, [cx + 1.0 * u, by - 3.7 * u, cx + 1.9 * u, by - 5.6 * u, cx + 2.4 * u, by - 5.3 * u, cx + 1.5 * u, by - 3.3 * u], body); // raised arm
  poly(x, [cx + 1.9 * u, by - 5.6 * u, cx + 2.2 * u, by - 6.3 * u, cx + 2.6 * u, by - 6.1 * u, cx + 2.4 * u, by - 5.3 * u], body);
  line(x, [cx - 1.0 * u, by - 2.0 * u, cx - 0.4 * u, by - 2.9 * u, cx - 0.6 * u, by - 3.4 * u], dark, 1);
  snowCap(x, cx - 1.4 * u, by - 3.65 * u, 2.6 * u, snow, r);
}

// ---------------------------------------------------------------- landmark bakes
interface Landmark {
  img: HTMLCanvasElement;
  glow?: HTMLCanvasElement;
  front?: HTMLCanvasElement;
  scale: number; // screen/world px per canvas pixel (before zoom)
  pulse: number; // glow pulse speed
}
const LM = new Map<string, Landmark>();

function bakeColossi(idx: number): Landmark {
  const P = pal(idx), W = 480, H = 230, r = rng(1201);
  const fog = mix(P.SN[0], P.S[3], 0.4);
  const img = cvs(W, H), x = img.getContext('2d')!;
  // far ruin line
  for (let i = 0; i < 26; i++) {
    const X = r() * W, h = 20 + r() * 60, w = 8 + r() * 18;
    poly(x, [X, H - 18, X + w * 0.15, H - 18 - h, X + w * 0.5, H - 18 - h - w * 0.4, X + w * 0.85, H - 18 - h, X + w, H - 18], mix(P.S[2], fog, 0.65));
  }
  const fig = cvs(W, H), f = fig.getContext('2d')!;
  const body = mix(P.S[4], fog, 0.3), dark = mix(P.S[1], fog, 0.2), snow = P.SN[2];
  statueStanding(f, 108, H - 14, 196, body, dark, snow, P.RUNE, r);
  statueKneeling(f, 372, H - 14, 132, body, dark, snow, P.RUNE, r);
  statueBroken(f, 452, H - 14, 128, body, dark, snow, r);
  // broken arch gate between the colossi
  const ax = 200, aw = 120, ay = H - 14;
  rect(f, ax, ay - 108, 18, 108, body);
  rect(f, ax + aw - 18, ay - 84, 18, 84, body);
  f.strokeStyle = rgba(body);
  f.lineWidth = 14;
  f.beginPath();
  f.arc(ax + aw / 2, ay - 100, aw / 2 - 9, Math.PI * 1.0, Math.PI * 1.62);
  f.stroke();
  for (let k = 0; k < 6; k++) rect(f, ax + 4, ay - 100 + k * 16, 10, 1, dark);
  snowCap(f, ax, ay - 108, 18, snow, r);
  snowCap(f, ax + aw - 18, ay - 84, 18, snow, r);
  for (let k = 0; k < 4; k++) rect(f, ax + aw / 2 - 30 + k * 18, ay - 132, 2, 3, P.RUNE);
  inkShade(fig, W * 0.42, P.S[1], P.S[0], 3, 0);
  x.drawImage(fig, 0, 0);
  // drifts burying the bases
  for (let X = 0; X < W; X++) {
    const t = H - 22 + Math.round(Math.sin(X * 0.031) * 4 + Math.sin(X * 0.11 + 1) * 2);
    rect(x, X, t, 1, H - t, P.SN[1]);
    rect(x, X, t, 1, 1, P.SN[3]);
  }
  // distance haze over everything (painted wash)
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgba(fog, 0.05));
  g.addColorStop(1, rgba(fog, 0.35));
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  const glow = cvs(W, H), gx = glow.getContext('2d')!;
  ell(gx, 108, H - 14 - 196 * 0.913, 10, 4, P.RUNE, 0.6);
  ell(gx, 372, H - 14 - 132 * 0.767, 8, 3, P.RUNE, 0.6);
  return { img, glow, scale: 3, pulse: 0.8 };
}

function bakeCityWall(idx: number): Landmark {
  const P = pal(idx), W = 520, H = 240, r = rng(2203), by = H - 10;
  const img = cvs(W, H), x = img.getContext('2d')!;
  const fog = mix(P.SN[0], P.S[3], 0.5);
  // city beyond the wall: domes and spires
  for (let i = 0; i < 14; i++) {
    const X = 20 + r() * (W - 40), h = 40 + r() * 70;
    if (r() < 0.5) {
      ell(x, X, by - 110 - h * 0.3, 18 + r() * 14, 16 + r() * 8, mix(P.S[2], fog, 0.6));
      line(x, [X, by - 126 - h * 0.3, X, by - 140 - h * 0.3], mix(P.S[2], fog, 0.6), 2);
    } else poly(x, [X - 8, by - 110, X - 6, by - 110 - h, X, by - 124 - h, X + 6, by - 110 - h, X + 8, by - 110], mix(P.S[2], fog, 0.55));
    if (r() < 0.6) rect(x, X - 1, by - 112 - h * 0.6, 2, 3, AMBER, 0.8);
  }
  const wall = cvs(W, H), w = wall.getContext('2d')!;
  const st = P.S[3], dk = P.S[1];
  rect(w, 0, by - 112, W, 112, st);
  for (let X = 0; X < W; X += 16) rect(w, X, by - 124, 9, 12, st); // merlons
  for (let Y = by - 104; Y < by; Y += 9) {
    rect(w, 0, Y, W, 1, dk);
    for (let X = (Y / 9) % 2 ? 0 : 10; X < W; X += 20) rect(w, X, Y, 1, 9, dk);
  }
  // gate towers
  for (const tx of [176, 300]) {
    rect(w, tx, by - 200, 46, 200, P.S[4]);
    poly(w, [tx - 5, by - 200, tx + 23, by - 236, tx + 51, by - 200], P.S[2]);
    for (let k = 0; k < 4; k++) rect(w, tx + 20, by - 186 + k * 34, 5, 12, AMBER);
    for (let Y = by - 190; Y < by; Y += 10) rect(w, tx, Y, 46, 1, dk);
  }
  // great gate
  w.save();
  w.globalCompositeOperation = 'destination-out';
  path(w, [228, by, 228, by - 70, 236, by - 92, 261, by - 104, 286, by - 92, 294, by - 70, 294, by]);
  w.fill();
  w.restore();
  // flanking kneeling guardians + banners
  statueKneeling(w, 140, by, 78, P.S[4], dk, P.SN[2], P.RUNE, r);
  statueKneeling(w, 384, by, 78, P.S[4], dk, P.SN[2], P.RUNE, r);
  for (const bx of [48, 96, 430, 478]) {
    rect(w, bx, by - 108, 12, 44, BANNER);
    for (let k = 0; k < 12; k += 3) rect(w, bx + k, by - 64, 2, 3 + Math.floor(r() * 5), BANNER);
    rect(w, bx + 5, by - 96, 2, 6, [200, 160, 70]);
  }
  inkShade(wall, W * 0.55, P.S[1], P.S[0], 3, 0);
  // interior behind the gate (amber light deep inside, stairs)
  const ig = x.createLinearGradient(0, by - 104, 0, by);
  ig.addColorStop(0, rgba(P.S[0]));
  ig.addColorStop(1, rgba(mix(P.S[0], AMBER, 0.35)));
  x.fillStyle = ig;
  x.fillRect(228, by - 104, 66, 104);
  for (let k = 0; k < 6; k++) rect(x, 240 - k, by - 14 - k * 9, 42 + k * 2, 1, mix(P.S[2], AMBER, 0.3));
  for (let k = 0; k < 7; k++) rect(x, 232 + k * 9, by - 100, 2, 26, P.S[0]); // raised portcullis
  x.drawImage(wall, 0, 0);
  for (let X = 0; X < W; X += 16) snowCap(x, X, by - 124, 9, P.SN[2], r);
  for (let X = 0; X < W; X += 16) icicles(x, X, by - 112, 9, P.IC[2], r, 5);
  for (let X = 0; X < W; X++) {
    if (X > 226 && X < 296) continue;
    const t = by - 6 + Math.round(Math.sin(X * 0.05) * 3);
    rect(x, X, t, 1, H - t, P.SN[1]);
    rect(x, X, t, 1, 1, P.SN[3]);
  }
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgba(fog, 0.08));
  g.addColorStop(1, rgba(fog, 0.22));
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  const glow = cvs(W, H), gx = glow.getContext('2d')!;
  ell(gx, 261, by - 20, 34, 26, AMBER, 0.55);
  for (const tx of [176, 300]) for (let k = 0; k < 4; k++) ell(gx, tx + 22, by - 180 + k * 34, 7, 8, AMBER, 0.45);
  return { img, glow, scale: 3, pulse: 1.6 };
}

function mawShape(f: Ctx, P: ReturnType<typeof pal>, W: number, H: number, frontOnly: boolean, r: () => number) {
  const cx = W / 2, by = H;
  const bone = mix(P.S[3], [118, 108, 140], 0.3), dk = P.S[1];
  if (!frontOnly) {
    // horns
    poly(f, [cx - 92, by - 210, cx - 140, by - 262, cx - 146, by - 312, cx - 124, by - 270, cx - 74, by - 232], bone);
    poly(f, [cx + 92, by - 210, cx + 140, by - 262, cx + 146, by - 312, cx + 124, by - 270, cx + 74, by - 232], bone);
    // cranium + brow
    ell(f, cx, by - 170, 112, 92, bone);
    poly(f, [cx - 118, by - 150, cx - 60, by - 196, cx, by - 186, cx + 60, by - 196, cx + 118, by - 150, cx + 60, by - 166, cx, by - 158, cx - 60, by - 166], P.S[3]);
    // cheekbones down to the jaw hinge
    poly(f, [cx - 112, by - 150, cx - 96, by - 92, cx - 70, by - 96, cx - 70, by - 150], bone);
    poly(f, [cx + 112, by - 150, cx + 96, by - 92, cx + 70, by - 96, cx + 70, by - 150], bone);
    // eye sockets + nasal pit
    ell(f, cx - 52, by - 150, 22, 15, P.S[0]);
    ell(f, cx + 52, by - 150, 22, 15, P.S[0]);
    poly(f, [cx - 12, by - 140, cx + 12, by - 140, cx, by - 116], P.S[0]);
    // claw-gouged pillars
    for (const px of [cx - 146, cx + 122]) {
      rect(f, px, by - 168, 24, 168, P.S[3]);
      rect(f, px - 3, by - 172, 30, 6, P.S[4]);
      for (let k = 0; k < 4; k++) line(f, [px + 3 + k * 5, by - 120 + k * 3, px + 13 + k * 5, by - 70 + k * 3], P.S[0], 2);
    }
    // stepped plinth
    for (let k = 0; k < 3; k++) rect(f, cx - 130 + k * 10, by - 8 - k * 6, 260 - k * 20, 6, P.S[2]);
  }
  // upper jaw + fangs (also the front overlay)
  rect(f, cx - 96, by - 110, 192, 16, bone);
  for (let X = cx - 88; X < cx + 88; X += 12) {
    const big = Math.abs(X - (cx - 40)) < 7 || Math.abs(X - (cx + 34)) < 7;
    poly(f, [X, by - 95, X + 9, by - 95, X + 4.5, by - 95 + (big ? 46 : 18 + Math.floor(r() * 6))], bone);
  }
  // lower jaw sides with upturned teeth
  poly(f, [cx - 96, by, cx - 96, by - 40, cx - 46, by - 30, cx - 40, by], bone);
  poly(f, [cx + 96, by, cx + 96, by - 40, cx + 46, by - 30, cx + 40, by], bone);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) poly(f, [cx + s * (50 + k * 14), by - 30, cx + s * (58 + k * 14), by - 30, cx + s * (54 + k * 14), by - 46], bone);
  if (!frontOnly) rect(f, cx - 96, by - 112, 192, 2, dk);
}
function bakeMaw(idx: number): Landmark {
  const P = pal(idx), W = 320, H = 320, r = rng(3307), cx = W / 2, by = H;
  const img = cvs(W, H), x = img.getContext('2d')!;
  // dark interior behind the mouth, violet breath far inside
  const ig = x.createRadialGradient(cx, by - 40, 4, cx, by - 50, 80);
  ig.addColorStop(0, rgba(mix(P.S[0], VIOLET, 0.35)));
  ig.addColorStop(1, rgba(P.S[0]));
  x.fillStyle = ig;
  x.fillRect(cx - 90, by - 112, 180, 112);
  const sk = cvs(W, H), f = sk.getContext('2d')!;
  mawShape(f, P, W, H, false, rng(3311));
  inkShade(sk, cx + 4, P.S[1], P.S[0], 3, 0);
  x.drawImage(sk, 0, 0);
  // runes on the brow, frost on the dome, icicles under the brow
  for (let k = -3; k <= 3; k++) rect(x, cx + k * 14 - 1, by - 205, 2, 5, VIOLET);
  snowCap(x, cx - 80, by - 254, 160, P.SN[2], r);
  icicles(x, cx - 100, by - 152, 34, P.IC[2], r, 8);
  icicles(x, cx + 66, by - 152, 34, P.IC[2], r, 8);
  const front = cvs(W, H), fx = front.getContext('2d')!;
  mawShape(fx, P, W, H, true, rng(3311));
  inkShade(front, cx + 4, P.S[1], P.S[0], 3, 0);
  const glow = cvs(W, H), gx = glow.getContext('2d')!;
  ell(gx, cx - 52, by - 150, 12, 8, VIOLET, 0.9);
  ell(gx, cx + 52, by - 150, 12, 8, VIOLET, 0.9);
  ell(gx, cx, by - 30, 50, 36, VIOLET, 0.35);
  for (let k = -3; k <= 3; k++) ell(gx, cx + k * 14, by - 203, 4, 5, VIOLET, 0.5);
  return { img, glow, front, scale: 2, pulse: 1.1 };
}
function bakeLakeMouth(idx: number): Landmark {
  const P = pal(idx), P5 = pal(4), W = 400, H = 300, r = rng(4409), by = H;
  const img = cvs(W, H), x = img.getContext('2d')!;
  const open = [70, by, 82, by - 150, 120, by - 232, 200, by - 262, 284, by - 228, 322, by - 150, 334, by];
  // the vista through the opening: storm sky, mountains, the frozen lake with the red eye under the ice
  x.save();
  path(x, open);
  x.clip();
  const sky = x.createLinearGradient(0, by - 262, 0, by - 70);
  sky.addColorStop(0, rgba(P5.S[0]));
  sky.addColorStop(0.7, rgba(mix(P5.S[2], [90, 30, 60], 0.35)));
  sky.addColorStop(1, rgba(mix(P5.S[3], [140, 40, 70], 0.3)));
  x.fillStyle = sky;
  x.fillRect(0, 0, W, by - 70);
  for (let X = 60; X < 340; X += 1) {
    const h = 26 + Math.abs(Math.sin(X * 0.045)) * 30 + Math.sin(X * 0.13) * 6;
    rect(x, X, by - 70 - h, 1, h, mix(P5.S[2], P5.SN[0], 0.3));
    rect(x, X, by - 70 - h, 1, 2, P5.SN[1]);
  }
  const lake = x.createLinearGradient(0, by - 70, 0, by);
  lake.addColorStop(0, rgba(P5.IC[1]));
  lake.addColorStop(1, rgba(P5.IC[0]));
  x.fillStyle = lake;
  x.fillRect(0, by - 70, W, 70);
  for (let k = 0; k < 30; k++) rect(x, 70 + r() * 260, by - 68 + r() * 64, 6 + r() * 26, 1, P5.IC[2], 0.6);
  for (let k = 0; k < 5; k++) {
    const sx = 120 + k * 42 + r() * 10;
    poly(x, [sx - 2, by - 66, sx, by - 78 - r() * 6, sx + 2, by - 66], P5.S[1]);
  }
  line(x, [140, by - 30, 180, by - 40, 220, by - 28, 260, by - 38, 300, by - 26], [70, 10, 20], 4, 0.8); // coils under the ice
  x.restore();
  // rock arch frame with ice crust, stalactites and crystals
  const fr = cvs(W, H), f = fr.getContext('2d')!;
  rect(f, 0, 0, W, H, P.S[2]);
  for (let k = 0; k < 120; k++) rect(f, r() * W, r() * H, 6 + r() * 18, 2, P.S[1]);
  f.save();
  f.globalCompositeOperation = 'destination-out';
  path(f, open);
  f.fill();
  f.restore();
  inkShade(fr, W * 0.62, P.S[0], P.S[0], 4, 0);
  x.drawImage(fr, 0, 0);
  line(x, open.slice(2, open.length - 2), P.IC[2], 2);
  icicles(x, 120, by - 236, 160, P.IC[2], r, 16);
  for (const [cX, s] of [[50, 1], [350, -1]] as const) {
    for (let k = 0; k < 4; k++) {
      const h = 20 + k * 9, X = cX + s * k * 8;
      poly(x, [X - 5, by, X, by - h, X + 5, by], k % 2 ? VIOLET : P.IC[2]);
    }
  }
  const glow = cvs(W, H), gx = glow.getContext('2d')!;
  gx.save();
  path(gx, open);
  gx.clip();
  ell(gx, 220, by - 32, 84, 22, RED, 0.75);
  ell(gx, 220, by - 34, 14, 6, [255, 140, 120], 0.9);
  gx.restore();
  return { img, glow, scale: 3, pulse: 1.1 };
}
function landmark(kind: string, idx: number): Landmark {
  const key = kind + idx;
  let l = LM.get(key);
  if (!l) {
    l =
      kind === 'colossi' ? bakeColossi(idx) : kind === 'citywall' ? bakeCityWall(idx) : kind === 'maw' ? bakeMaw(idx) : bakeLakeMouth(idx);
    LM.set(key, l);
  }
  return l;
}

function drawLm(ctx: Ctx, l: Landmark, cxS: number, baseS: number, s: number, time: number, front = false) {
  const w = l.img.width * s, h = l.img.height * s;
  const X = Math.round(cxS - w / 2), Y = Math.round(baseS - h);
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (front) {
    if (l.front) {
      // Fangs are the opaque pixels of the front plate. Fade only while a body is behind them.
      ctx.globalAlpha *= frontOcclusionAlphaWorldCanvas(FRONT_SLOT.frostMaw, l.front, X, Y, w, h);
      ctx.drawImage(l.front, X, Y, w, h);
    }
  } else {
    ctx.drawImage(l.img, X, Y, w, h);
    if (l.glow) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.45 + 0.4 * Math.pow(0.5 + 0.5 * Math.sin(time * l.pulse), 2);
      ctx.imageSmoothingEnabled = true;
      if (!isMobileRender()) {
        ctx.filter = 'blur(6px)';
      }
      ctx.drawImage(l.glow, X, Y, w, h);
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------- backdrop: vertical coverage (sky above, mine below)
const MINE = new Map<number, HTMLCanvasElement>();
function minePattern(idx: number): HTMLCanvasElement {
  let c = MINE.get(idx);
  if (c) return c;
  const art = getFrostV9Art(), p = 's' + (idx + 1), nv = (art.pal(p) && art.pal(p).nv) || 12, r = rng(5501 + idx);
  c = cvs(192, 192);
  const x = c.getContext('2d')!;
  x.imageSmoothingEnabled = false;
  for (let Y = 0; Y < 12; Y++) for (let X = 0; X < 12; X++) x.drawImage(art.tile(p, Y % 3 === 0 ? 'f1' : 'f2', Math.floor(r() * nv)), X * 16, Y * 16);
  x.fillStyle = 'rgba(2,3,10,0.58)';
  x.fillRect(0, 0, 192, 192);
  MINE.set(idx, c);
  return c;
}
let skySeed: Array<[number, number, number]> | null = null;

/** Draws the v9 backdrop shifted by a vertical parallax and fills the uncovered band (sky above / mine rock below). */
export function drawFrostV12Backdrop(
  ctx: Ctx,
  stage: StageDef,
  render: () => void,
  camX: number,
  camY: number,
  vw: number,
  vh: number,
  zoom: number,
  time: number
): void {
  const m = frostV12Meta(stage);
  if (!m) {
    render();
    return;
  }
  const depth = camY - (m.refY - 125);
  const z = zoom || 1;
  const shift = m.outdoor ? Math.min(vh * 0.75, Math.max(0, -depth * z * 0.35)) : -Math.min(vh * 0.95, Math.max(0, depth * z * 0.35));
  ctx.save();
  ctx.translate(0, Math.round(shift));
  render();
  ctx.restore();
  if (shift > 1) {
    // extend the sky upward: stretch the top rows of the painted sky, add stars and a darker zenith
    const T = ctx.getTransform();
    const sy = Math.round(T.d * (shift + 2) + T.f);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(ctx.canvas, 0, sy, ctx.canvas.width, 2, 0, 0, ctx.canvas.width, sy);
    ctx.restore();
    const g = ctx.createLinearGradient(0, 0, 0, shift + 2);
    g.addColorStop(0, 'rgba(1,2,8,0.55)');
    g.addColorStop(1, 'rgba(1,2,8,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, vw, shift + 2);
    if (!skySeed) {
      const r = rng(77);
      skySeed = [];
      for (let i = 0; i < 160; i++) skySeed.push([r(), r(), r()]);
    }
    for (const [a, b, c] of skySeed) {
      const X = ((a * vw * 2 - camX * z * 0.02) % vw + vw) % vw;
      const Y = b * 1400 * z * 0.35 - (1400 * z * 0.35 - shift);
      if (Y < 0 || Y > shift) continue;
      ctx.fillStyle = c > 0.85 ? 'rgba(220,235,255,0.9)' : 'rgba(150,170,220,0.6)';
      const s = c > 0.93 ? 3 : 2;
      ctx.fillRect(Math.round(X), Math.round(Y), s, s);
    }
  }
  if (shift < -1) {
    // the mine/cavern rock below the old horizon: v9 tiles of this stage, darkened, with slower parallax
    const top = Math.floor(vh + shift - 2);
    const pat = minePattern(m.idx), S = 2 * z * 0.6, P = pat.width * S;
    const ox = ((-(camX * z * 0.6)) % P + P) % P - P, oy = ((-(depth * z * 0.6)) % P + P) % P - P;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, vw, vh - top);
    ctx.clip();
    ctx.imageSmoothingEnabled = false;
    for (let Y = oy; Y < vh; Y += P) for (let X = ox; X < vw; X += P) ctx.drawImage(pat, Math.round(X), Math.round(Y), Math.ceil(P), Math.ceil(P));
    // timber supports (ruins) or crystal glow (lair) at a slower parallax
    const step = 700 * z * 0.6, bx = ((-(camX * z * 0.6)) % step + step) % step - step;
    for (let X = bx; X < vw + step; X += step) {
      if (m.idx === 3) {
        const gl = ctx.createRadialGradient(X + 80, top + 120, 4, X + 80, top + 120, 120);
        gl.addColorStop(0, 'rgba(176,128,255,0.22)');
        gl.addColorStop(1, 'rgba(176,128,255,0)');
        ctx.fillStyle = gl;
        ctx.fillRect(X - 40, top, 240, vh - top);
      } else {
        ctx.fillStyle = '#20150f';
        ctx.fillRect(Math.round(X), top, 14, vh - top);
        ctx.fillRect(Math.round(X + 220), top, 14, vh - top);
        ctx.fillRect(Math.round(X - 6), top + 40, 246, 12);
        ctx.fillStyle = '#3e2a1c';
        ctx.fillRect(Math.round(X), top, 3, vh - top);
        ctx.fillRect(Math.round(X - 6), top + 40, 246, 3);
        const fl = 0.75 + 0.25 * Math.sin(time * 7 + X);
        const gl = ctx.createRadialGradient(X + 117, top + 70, 2, X + 117, top + 70, 90);
        gl.addColorStop(0, `rgba(240,160,80,${0.35 * fl})`);
        gl.addColorStop(1, 'rgba(240,160,80,0)');
        ctx.fillStyle = gl;
        ctx.fillRect(X + 27, top - 20, 180, 180);
        ctx.fillStyle = '#ffd890';
        ctx.fillRect(Math.round(X + 114), top + 62, 6, 8);
      }
    }
    ctx.restore();
    const seam = ctx.createLinearGradient(0, top - 40, 0, top + 50);
    seam.addColorStop(0, 'rgba(2,3,10,0)');
    seam.addColorStop(0.5, 'rgba(2,3,10,0.85)');
    seam.addColorStop(1, 'rgba(2,3,10,0)');
    ctx.fillStyle = seam;
    ctx.fillRect(0, top - 40, vw, 90);
  }
  if (!m.outdoor) {
    const dk = clamp((depth - 250) / 1400);
    if (dk > 0) {
      ctx.fillStyle = `rgba(2,3,10,${(0.6 * dk).toFixed(3)})`;
      ctx.fillRect(0, 0, vw, vh);
    }
  }
}

// ---------------------------------------------------------------- cues
/** Distant landmarks (par < 1): screen space, after the backdrop, before the world. */
export function drawFrostV12CuesScreen(ctx: Ctx, stage: StageDef, camX: number, camY: number, vw: number, vh: number, zoom: number, time: number) {
  const m = frostV12Meta(stage);
  if (!m || !m.cue || m.cue.par >= 1) return;
  const z = zoom || 1, par = m.cue.par;
  const l = landmark(m.cue.kind, m.idx);
  const cxS = vw / 2 + (m.cue.x - camX) * z * par;
  const base = vh / 2 + 100 * z + (stage.floorY - 125 - camY) * z * par;
  const s = l.scale * z * (0.55 + par * 0.5);
  if (cxS + (l.img.width * s) / 2 < 0 || cxS - (l.img.width * s) / 2 > vw) return;
  drawLm(ctx, l, cxS, base, s, time);
}
/** World-space landmark behind the platforms (par 1). */
export function drawFrostV12WorldBack(ctx: Ctx, stage: StageDef, time: number) {
  const m = frostV12Meta(stage);
  if (!m || !m.cue || m.cue.par < 1) return;
  const l = landmark(m.cue.kind, m.idx);
  drawLm(ctx, l, m.cue.x, stage.floorY + 8, l.scale, time);
}
/** World-space front frame (the maw's fangs) drawn over the player so you visibly walk into it. */
export function drawFrostV12WorldFront(ctx: Ctx, stage: StageDef, time: number) {
  const m = frostV12Meta(stage);
  if (!m || !m.cue || m.cue.par < 1) return;
  const l = landmark(m.cue.kind, m.idx);
  if (l.front) drawLm(ctx, l, m.cue.x, stage.floorY + 8, l.scale, time, true);
}

const DEC = new Map<string, HTMLCanvasElement>();
function decal(kind: string, idx: number): HTMLCanvasElement {
  const key = kind + idx;
  let c = DEC.get(key);
  if (c) return c;
  const P = pal(idx), r = rng(6601 + idx * 7 + kind.length);
  if (kind === 'claw') {
    c = cvs(40, 44);
    const x = c.getContext('2d')!;
    for (let k = 0; k < 4; k++) {
      line(x, [6 + k * 8, 4 + k * 2, 14 + k * 8, 40 - k], P.S[0], 3);
      line(x, [8 + k * 8, 4 + k * 2, 16 + k * 8, 40 - k], P.IC[2], 1, 0.7);
    }
  } else if (kind === 'frozen_body') {
    c = cvs(26, 40);
    const x = c.getContext('2d')!;
    poly(x, [2, 40, 1, 12, 6, 2, 20, 0, 25, 10, 24, 40], P.IC[1], 0.8);
    // silhouette of a fallen explorer reaching out
    ell(x, 12, 11, 3, 3, P.S[0]);
    poly(x, [9, 14, 15, 14, 16, 27, 8, 27], P.S[0]);
    line(x, [15, 16, 21, 9], P.S[0], 2);
    line(x, [10, 27, 8, 38], P.S[0], 2);
    line(x, [14, 27, 17, 38], P.S[0], 2);
    line(x, [4, 4, 4, 34], P.IC[3], 1, 0.7);
    line(x, [20, 3, 23, 9], P.IC[3], 1, 0.8);
    for (let i = 0; i < 26; i++) rect(x, i, 37 - Math.floor(r() * 3), 1, 4, P.SN[2]);
  } else if (kind === 'banner') {
    c = cvs(22, 52);
    const x = c.getContext('2d')!;
    rect(x, 2, 0, 2, 52, P.S[1]);
    rect(x, 4, 4, 14, 30, BANNER);
    for (let k = 4; k < 18; k += 3) rect(x, k, 34, 2, 2 + Math.floor(r() * 6), BANNER);
    rect(x, 9, 12, 4, 8, [200, 160, 70]);
    rect(x, 4, 4, 14, 1, P.SN[2]);
  } else {
    c = cvs(64, 10);
    const x = c.getContext('2d')!;
    let X = 2, Y = 4;
    x.strokeStyle = rgba(RED);
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(X, Y);
    while (X < 62) {
      X += 4 + r() * 6;
      Y = 2 + r() * 6;
      x.lineTo(X, Y);
    }
    x.stroke();
  }
  crisp(c);
  DEC.set(key, c);
  return c;
}
/** Small story cues in world space, drawn after the platforms. */
export function drawFrostV12Props(ctx: Ctx, stage: StageDef, time: number) {
  const m = frostV12Meta(stage);
  if (!m) return;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  for (const d of m.decals) {
    const c = decal(d.kind, m.idx);
    const s = 2;
    if (d.kind === 'redglow') {
      const a = 0.35 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(time * 1.3 + d.x * 0.01), 3);
      const g = ctx.createRadialGradient(d.x, d.y + 4, 4, d.x, d.y + 4, 110);
      g.addColorStop(0, `rgba(255,40,60,${(0.35 * a).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255,40,60,0)');
      ctx.fillStyle = g;
      ctx.fillRect(d.x - 110, d.y - 100, 220, 120);
      ctx.globalAlpha = 0.4 + 0.6 * a;
      ctx.drawImage(c, Math.round(d.x - c.width), Math.round(d.y - 6), c.width * s, c.height * s);
      ctx.globalAlpha = 1;
    } else if (d.kind === 'claw') {
      ctx.drawImage(c, Math.round(d.x - c.width), Math.round(d.y - c.height * s), c.width * s, c.height * s);
    } else {
      ctx.drawImage(c, Math.round(d.x - c.width), Math.round(d.y - c.height * s + 2), c.width * s, c.height * s);
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------- title card
let tStage: StageDef | null = null;
let tStart = 0;
export function drawFrostV12Title(ctx: Ctx, stage: StageDef, vw: number, vh: number, time: number) {
  const m = frostV12Meta(stage);
  if (!m) {
    tStage = null;
    return;
  }
  if (tStage !== stage) {
    tStage = stage;
    tStart = time;
  }
  const t = time - tStart;
  if (t > 4.2 || t < 0) return;
  const a = t < 0.6 ? t / 0.6 : t > 3.4 ? Math.max(0, (4.2 - t) / 0.8) : 1;
  const [num, ...rest] = m.name.split(' · ');
  const title = rest.join(' · ');
  const y = vh * 0.24;
  ctx.save();
  const g = ctx.createLinearGradient(0, y - 70, 0, y + 70);
  g.addColorStop(0, 'rgba(2,3,10,0)');
  g.addColorStop(0.5, `rgba(2,3,10,${(0.62 * a).toFixed(3)})`);
  g.addColorStop(1, 'rgba(2,3,10,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, y - 70, vw, 140);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = a;
  ctx.fillStyle = '#9fc4ff';
  ctx.font = '600 15px Georgia, "Times New Roman", serif';
  ctx.fillText(`—  ${num}  —`, vw / 2, y - 34);
  ctx.fillStyle = '#eef4ff';
  ctx.font = '700 36px Georgia, "Times New Roman", serif';
  ctx.shadowColor = 'rgba(120,180,255,0.55)';
  ctx.shadowBlur = 14;
  ctx.fillText(title.toUpperCase(), vw / 2, y + 2);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#b8c6e0';
  ctx.font = 'italic 16px Georgia, "Times New Roman", serif';
  ctx.fillText(m.subtitle, vw / 2, y + 38);
  ctx.restore();
}
export type { FrostV12Meta };

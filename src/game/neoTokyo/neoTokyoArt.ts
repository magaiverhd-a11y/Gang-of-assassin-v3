// Neo-Tokyo layers. Everything big is painted once when the room loads, then blitted.
// Per frame: bitmap blits, a few small sprites (cars, rain tile, fans), and no new objects.
import { FRONT_SLOT, frontOcclusionAlphaWorld } from '../frontOcclusion';
import type { Platform } from '../types';
import type { NeoBacking, NeoMap } from './neoTokyoMaps';

const TAU = Math.PI * 2;
const JP = '"WenQuanYi Micro Hei","Droid Sans Fallback",sans-serif';
const NEON = ['#ff2fb4', '#22e6ff', '#ffd23f', '#9b5cff', '#ff5a3c', '#3dff9e'];
const NEON_RGB = ['255,47,180', '34,230,255', '255,210,63', '155,92,255', '255,90,60', '61,255,158'];
const KANJI = ['ラーメン', '監視中', '黒社', '酒', '電脳', '夜市', '薬', 'カラオケ', 'ホテル', '未来', '龍', '組', '禁止', '警備', 'パチンコ', '寿司'];

const FAR_PAR = 0.03;
const MARK_PAR = 0.06;
const ONI_PAR = 0.04;
const DIST_PAR = 0.12;
const MID_PAR = 0.22;
const TRAFFIC_PAR = 0.3;
const NEAR_PAR = 0.62;
const BACK_PAR = 0.85;

interface Sign { x: number; y: number; w: number; h: number }
interface Beacon { x: number; y: number; ph: number }
interface Car { x: number; bus: boolean; ci: number; dy: number }
interface Lane { y: number; dir: number; sp: number; cars: Car[] }
interface FrontProp { img: HTMLCanvasElement; x: number; y: number; slot: number }
interface Bokeh { img: HTMLCanvasElement; x: number; y: number; slot: number }
interface Overlay { kind: 'fan' | 'belt' | 'pad' | 'lamp'; x: number; y: number; w: number; h: number; phase: number }

export interface NeoGfx {
  map: NeoMap;
  vw: number;
  vh: number;
  play: HTMLCanvasElement;
  movers: Map<string, HTMLCanvasElement>;
  overlays: Overlay[];
  skyStreet: HTMLCanvasElement;
  skyHigh: HTMLCanvasElement | null;
  stars: HTMLCanvasElement | null;
  clouds: HTMLCanvasElement;
  cloudGlow: HTMLCanvasElement;
  moon: HTMLCanvasElement;
  far: HTMLCanvasElement;
  farBeacons: Beacon[];
  mark: HTMLCanvasElement | null;
  markX: number;
  markY: number;
  crownX: number;
  crownY: number;
  markScale: number;
  oni: boolean;
  districts: HTMLCanvasElement;
  distBeacons: Beacon[];
  mid: HTMLCanvasElement;
  midSigns: Sign[];
  lanes: Lane[];
  trafficSpan: number;
  near: HTMLCanvasElement;
  train: HTMLCanvasElement | null;
  trainY: number;
  trainX: number;
  trainSpan: number;
  back: HTMLCanvasElement;
  veil: HTMLCanvasElement;
  beam: HTMLCanvasElement;
  cars: HTMLCanvasElement[];
  buses: HTMLCanvasElement[];
  rain: HTMLCanvasElement;
  dotRed: HTMLCanvasElement;
  dotCyan: HTMLCanvasElement;
  fan: HTMLCanvasElement[];
  chev: HTMLCanvasElement;
  front: FrontProp[];
  bokeh: Bokeh[];
  flash: number;
  /** Half-resolution composite of the scrolling backdrop, upscaled once per frame. */
  scratch: HTMLCanvasElement;
  scratchCtx: CanvasRenderingContext2D;
}

function hash(a: number, b: number): number {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function rng(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mk(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

function ctx2(c: HTMLCanvasElement): CanvasRenderingContext2D {
  const g = c.getContext('2d');
  if (!g) throw new Error('no 2d');
  return g;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function layerH(p: number, H: number, vh: number): number {
  return Math.max(32, Math.round(vh + Math.max(0, H - vh) * p));
}

function softDot(rgb: string, r: number): HTMLCanvasElement {
  const c = mk(r * 2, r * 2);
  const x = ctx2(c);
  const g = x.createRadialGradient(r, r, 0, r, r, r);
  g.addColorStop(0, `rgba(${rgb},1)`);
  g.addColorStop(0.4, `rgba(${rgb},0.35)`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g;
  x.fillRect(0, 0, r * 2, r * 2);
  return c;
}

function noiseTile(w: number, h: number, seed: number, n: number, cols: string[], blur: number): HTMLCanvasElement {
  const c = mk(w, h);
  const x = ctx2(c);
  const r = rng(seed);
  x.filter = `blur(${blur}px)`;
  for (let i = 0; i < n; i++) {
    const cx = r() * w;
    const cy = h * 0.2 + r() * h * 0.6;
    const rx = 40 + r() * 160;
    const ry = 10 + r() * h * 0.18;
    x.fillStyle = cols[i % cols.length];
    for (const o of [-w, 0, w]) {
      x.beginPath();
      x.ellipse(cx + o, cy, rx, ry, 0, 0, TAU);
      x.fill();
    }
  }
  x.filter = 'none';
  return c;
}

function vText(c: CanvasRenderingContext2D, str: string, x: number, y: number, size: number): void {
  c.font = `900 ${size}px ${JP}`;
  c.textAlign = 'center';
  c.textBaseline = 'top';
  let i = 0;
  for (const ch of str) {
    c.fillText(ch, x, y + i * size * 1.05);
    i++;
  }
}

function winGrid(
  c: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  w: number,
  h: number,
  cw: number,
  ch: number,
  seed: number,
  dens: number,
  alpha: number
): void {
  const cols = Math.min(90, Math.max(0, Math.ceil(w / cw)));
  const rows = Math.min(48, Math.max(0, Math.ceil(h / ch)));
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const hv = hash(i + seed, j * 7 + seed);
      const px = x0 + i * cw;
      const py = y0 + j * ch;
      if (hv < dens) {
        c.fillStyle = hv < dens * 0.4
          ? `rgba(120,220,255,${alpha})`
          : hv < dens * 0.7
            ? `rgba(255,200,120,${alpha})`
            : `rgba(255,120,210,${alpha})`;
      } else {
        c.fillStyle = 'rgba(5,3,12,0.55)';
      }
      c.fillRect(px, py, cw * 0.5, ch * 0.42);
    }
  }
}

interface CityOpt {
  tw: number;
  L: number;
  base: number;
  baseJ: number;
  minH: number;
  maxH: number;
  minW: number;
  maxW: number;
  col: string;
  colTop: string;
  rim: string;
  rimA: number;
  win: [number, number];
  winA: number;
  winCols: string[];
  antP: number;
  gap: [number, number];
  seed: number;
  haze?: string;
  hazeA?: number;
  hPow?: number;
  beacons?: Beacon[];
  signs?: Sign[];
  signP?: number;
  signSize?: number;
  bill?: boolean;
}

function paintTower(x: CanvasRenderingContext2D, t: { X: number; base: number; w: number; h: number; kind: number; ant: number; rimL: boolean }, o: CityOpt, r: () => number): void {
  const top = t.base - t.h;
  const g = x.createLinearGradient(0, top, 0, t.base);
  g.addColorStop(0, o.colTop);
  g.addColorStop(1, o.col);
  x.fillStyle = g;
  x.beginPath();
  if (t.kind === 0) x.rect(t.X, top, t.w, t.h);
  else if (t.kind === 1) {
    const s = t.w * 0.18;
    x.rect(t.X, top + t.h * 0.18, t.w, t.h * 0.82);
    x.rect(t.X + s, top + t.h * 0.06, t.w - 2 * s, t.h * 0.14);
    x.rect(t.X + s * 2, top, t.w - 4 * s, t.h * 0.08);
  } else if (t.kind === 2) {
    x.rect(t.X, top + t.w * 0.5, t.w, t.h - t.w * 0.5);
    x.moveTo(t.X, top + t.w * 0.5);
    x.lineTo(t.X + t.w / 2, top);
    x.lineTo(t.X + t.w, top + t.w * 0.5);
  } else {
    x.rect(t.X, top + t.w * 0.25, t.w, t.h - t.w * 0.25);
    x.ellipse(t.X + t.w / 2, top + t.w * 0.25, t.w / 2, t.w * 0.25, 0, Math.PI, TAU);
  }
  x.fill();
  if (t.ant) {
    x.fillStyle = o.col;
    x.fillRect(t.X + t.w * 0.5 - 1, top - t.ant, 2, t.ant);
    o.beacons?.push({ x: t.X + t.w * 0.5, y: top - t.ant, ph: r() * 6 });
  }
  x.fillStyle = `rgba(${o.rim},${o.rimA})`;
  x.fillRect(t.rimL ? t.X : t.X + t.w - 1.5, top + t.h * 0.06, 1.5, t.h * 0.94);
  const cw = o.win[0];
  const ch = o.win[1];
  const yStart = top + 8 + (t.kind === 1 ? t.h * 0.18 : t.kind === 2 ? t.w * 0.5 : 0);
  for (let yy = yStart; yy < t.base - 4; yy += ch) {
    const rowLit = r() < 0.85;
    for (let xx = t.X + 3; xx < t.X + t.w - cw; xx += cw) {
      if (rowLit && r() < o.winA) {
        x.fillStyle = o.winCols[(r() * o.winCols.length) | 0];
        x.fillRect(xx, yy, cw - 2, Math.max(1, ch * 0.45));
      }
    }
  }
  if (o.signs && r() < (o.signP ?? 0) && t.w > 50 && t.h > 140) {
    const size = o.signSize ?? 11;
    const sw = Math.max(10, size * 1.3);
    const sh = size * 1.05 * 3 + 10;
    const col = NEON[(r() * NEON.length) | 0];
    const sxp = t.rimL ? t.X + t.w - sw - 4 : t.X + 4;
    const syp = top + 20 + r() * Math.max(1, t.h * 0.4);
    x.fillStyle = 'rgba(5,3,12,0.9)';
    x.fillRect(sxp, syp, sw, sh);
    x.save();
    x.shadowColor = col;
    x.shadowBlur = 8;
    x.fillStyle = col;
    x.strokeStyle = col;
    x.lineWidth = 1;
    x.strokeRect(sxp + 0.5, syp + 0.5, sw - 1, sh - 1);
    vText(x, KANJI[(r() * KANJI.length) | 0].slice(0, 3), sxp + sw / 2, syp + 5, size);
    x.restore();
    o.signs.push({ x: sxp, y: syp, w: sw, h: sh });
  }
  if (o.bill && o.signs && r() < 0.25 && t.w > 90) {
    const bw = t.w * 0.8;
    const bh = bw * 0.38;
    const bx = t.X + t.w * 0.1;
    const by = top - bh - 10;
    x.fillStyle = '#080512';
    x.fillRect(bx, by, bw, bh);
    const col = NEON[(r() * NEON.length) | 0];
    x.globalAlpha = 0.55;
    x.fillStyle = col;
    x.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
    x.globalAlpha = 1;
    o.signs.push({ x: bx, y: by, w: bw, h: bh });
  }
}

function bakeCity(o: CityOpt): HTMLCanvasElement {
  const c = mk(o.tw, o.L);
  const x = ctx2(c);
  const r = rng(o.seed);
  const list: Array<{ X: number; base: number; w: number; h: number; kind: number; ant: number; rimL: boolean }> = [];
  let px = -30;
  while (px < o.tw) {
    const w = o.minW + r() * (o.maxW - o.minW);
    const h = o.minH + Math.pow(r(), o.hPow ?? 1) * (o.maxH - o.minH);
    list.push({ X: px, base: o.base + r() * o.baseJ, w, h, kind: (r() * 4) | 0, ant: r() < o.antP ? 10 + r() * h * 0.18 : 0, rimL: r() < 0.5 });
    px += w * (o.gap[0] + r() * o.gap[1]);
  }
  for (const t of list) {
    for (const off of [0, -o.tw, o.tw]) {
      if (t.X + off + t.w < -5 || t.X + off > o.tw + 5) continue;
      paintTower(x, { ...t, X: t.X + off }, o, rng((t.X * 13 + t.h) | 0));
    }
  }
  x.fillStyle = o.col;
  x.fillRect(0, o.base + o.baseJ - 2, o.tw, o.L);
  if (o.haze) {
    const g = x.createLinearGradient(0, o.base - o.maxH * 0.6, 0, o.L);
    g.addColorStop(0, `rgba(${o.haze},0)`);
    g.addColorStop(0.55, `rgba(${o.haze},${(o.hazeA ?? 0) * 0.5})`);
    g.addColorStop(1, `rgba(${o.haze},${o.hazeA ?? 0})`);
    x.fillStyle = g;
    x.fillRect(0, 0, o.tw, o.L);
  }
  return c;
}

function bakeSky(vh: number, vw: number, k: number): HTMLCanvasElement {
  const c = mk(vw, vh);
  const x = ctx2(c);
  const g = x.createLinearGradient(0, 0, 0, vh);
  const mid = k;
  g.addColorStop(0, '#03010a');
  g.addColorStop(0.45, `rgb(${(10 + (22 - 10) * mid) | 0},${(4 + 4 * mid) | 0},${(30 + 18 * mid) | 0})`);
  g.addColorStop(1, '#3b0f4a');
  x.fillStyle = g;
  x.fillRect(0, 0, vw, vh);
  return c;
}

function bakeStars(vw: number, vh: number): HTMLCanvasElement {
  const c = mk(vw, vh);
  const x = ctx2(c);
  const r = rng(3);
  x.fillStyle = 'rgba(200,220,255,0.8)';
  for (let i = 0; i < 70; i++) x.fillRect(r() * vw, r() * vh * 0.5, 1.4, 1.4);
  return c;
}

function bakeMoon(): HTMLCanvasElement {
  const c = mk(160, 160);
  const x = ctx2(c);
  x.drawImage(softDot('190,230,255', 70), 10, 10);
  x.fillStyle = 'rgba(215,240,255,0.85)';
  x.beginPath();
  x.arc(80, 80, 22, 0, TAU);
  x.fill();
  return c;
}

function bakeBeam(): HTMLCanvasElement {
  const c = mk(64, 220);
  const x = ctx2(c);
  const g = x.createLinearGradient(32, 0, 32, 220);
  g.addColorStop(0, 'rgba(200,230,255,0.35)');
  g.addColorStop(0.7, 'rgba(200,230,255,0.08)');
  g.addColorStop(1, 'rgba(200,230,255,0)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(32, 0);
  x.lineTo(4, 220);
  x.lineTo(60, 220);
  x.closePath();
  x.fill();
  return c;
}

function bakeCar(bus: boolean, ci: number): HTMLCanvasElement {
  const L = bus ? 34 : 18;
  const H = bus ? 8 : 5;
  const c = mk(L + 16, 28);
  const x = ctx2(c);
  x.fillStyle = '#0b0718';
  x.fillRect(8, 10, L, H);
  if (bus) {
    x.fillStyle = 'rgba(255,220,140,0.8)';
    for (let k = 0; k < L - 8; k += 5) x.fillRect(12 + k, 12, 3, 2);
  }
  x.drawImage(softDot(NEON_RGB[ci], 8), L / 2, 12);
  x.drawImage(softDot('255,250,230', 6), L + 2, 8);
  x.drawImage(softDot('255,30,50', 4), 4, 10);
  return c;
}

function bakeRain(): HTMLCanvasElement {
  const c = mk(480, 480);
  const x = ctx2(c);
  x.strokeStyle = 'rgba(185,210,255,0.45)';
  x.lineWidth = 1;
  const r = rng(401);
  x.beginPath();
  for (let i = 0; i < 90; i++) {
    const px = r() * 480;
    const py = r() * 480;
    const len = 10 + r() * 16;
    x.moveTo(px, py);
    x.lineTo(px - len * 0.12, py + len);
  }
  x.stroke();
  return c;
}

function bakeVeil(vw: number, vh: number): HTMLCanvasElement {
  const c = mk(32, vh);
  const x = ctx2(c);
  const g = x.createLinearGradient(0, 0, 0, vh);
  g.addColorStop(0, 'rgba(6,3,20,0.30)');
  g.addColorStop(1, 'rgba(26,6,44,0.48)');
  x.fillStyle = g;
  x.fillRect(0, 0, 32, vh);
  return c;
}

function bakeFanFrame(frame: number): HTMLCanvasElement {
  const c = mk(28, 28);
  const x = ctx2(c);
  x.translate(14, 14);
  x.strokeStyle = '#5a4c90';
  x.lineWidth = 2;
  x.beginPath();
  for (let k = 0; k < 3; k++) {
    const a = frame * 0.6 + (k * TAU) / 3;
    x.moveTo(0, 0);
    x.lineTo(Math.cos(a) * 10, Math.sin(a) * 10);
  }
  x.stroke();
  return c;
}

function bakeChevron(): HTMLCanvasElement {
  const c = mk(16, 16);
  const x = ctx2(c);
  x.strokeStyle = '#22e6ff';
  x.lineWidth = 2;
  x.beginPath();
  x.moveTo(2, 10);
  x.lineTo(8, 4);
  x.lineTo(14, 10);
  x.stroke();
  return c;
}

function drawOni(c: CanvasRenderingContext2D, x: number, y: number, s: number, col: string): void {
  c.save();
  c.strokeStyle = col;
  c.fillStyle = col;
  c.lineWidth = Math.max(1.5, s * 0.12);
  c.beginPath();
  c.moveTo(x - s, y - s * 0.3);
  c.quadraticCurveTo(x - s * 1.1, y + s * 0.9, x, y + s * 1.05);
  c.quadraticCurveTo(x + s * 1.1, y + s * 0.9, x + s, y - s * 0.3);
  c.quadraticCurveTo(x, y - s * 1.1, x - s, y - s * 0.3);
  c.stroke();
  c.beginPath();
  c.moveTo(x - s * 0.7, y - s * 0.6);
  c.lineTo(x - s * 1.05, y - s * 1.5);
  c.lineTo(x - s * 0.35, y - s * 0.8);
  c.moveTo(x + s * 0.7, y - s * 0.6);
  c.lineTo(x + s * 1.05, y - s * 1.5);
  c.lineTo(x + s * 0.35, y - s * 0.8);
  c.stroke();
  c.beginPath();
  c.moveTo(x - s * 0.5, y + s * 0.55);
  c.lineTo(x + s * 0.5, y + s * 0.55);
  c.stroke();
  c.restore();
}

function bakeLandmark(map: NeoMap, Lc: number): { img: HTMLCanvasElement; x: number; y: number; crownX: number; crownY: number; s: number } | null {
  const hq = map.hq;
  if (!hq || map.art.landmark === 'oni') return null;
  const w = hq.w;
  const h = hq.h;
  const s = w / 150;
  const img = mk(w * 1.6, h + 140);
  const x = ctx2(img);
  const ox = w * 0.3;
  const top = 120;
  const shaft = (y0: number, y1: number, w0: number, w1: number) => {
    x.beginPath();
    x.moveTo(ox + (w - w0) / 2, y1);
    x.lineTo(ox + (w - w1) / 2, y0);
    x.lineTo(ox + (w + w1) / 2, y0);
    x.lineTo(ox + (w + w0) / 2, y1);
    x.fill();
  };
  const gg = x.createLinearGradient(0, top, 0, top + h);
  gg.addColorStop(0, '#2a1650');
  gg.addColorStop(1, '#120a26');
  x.fillStyle = gg;
  shaft(top + h * 0.62, top + h, w, w * 0.86);
  shaft(top + h * 0.3, top + h * 0.62, w * 0.82, w * 0.68);
  shaft(top + h * 0.06, top + h * 0.3, w * 0.64, w * 0.46);
  shaft(top, top + h * 0.06, w * 0.4, w * 0.22);
  for (let yy = top + h * 0.08; yy < top + h; yy += 6 * s) {
    const f = (yy - top) / h;
    const ww = w * (0.5 + 0.45 * f);
    x.fillStyle = `rgba(140,210,255,${0.05 + ((yy * 7) % 5) / 60})`;
    x.fillRect(ox + (w - ww) / 2 + 3, yy, ww - 6, 1.4 * s);
  }
  for (const [f, col] of [[0.38, '#22e6ff'], [0.62, '#ff2fb4']] as const) {
    x.fillStyle = col;
    x.fillRect(ox + w * f - s, top + h * 0.06, 2 * s, h * 0.9);
  }
  x.save();
  x.shadowColor = '#ff2fb4';
  x.shadowBlur = 12;
  x.fillStyle = 'rgba(255,90,200,0.9)';
  vText(x, '黒社', ox + w / 2, top + h * 0.36, 16 * s);
  x.restore();
  const baseLayer = Lc - 50 + (hq.dy || 0);
  const ty = baseLayer - h;
  return { img, x: hq.lx - ox, y: ty - top, crownX: hq.lx + w / 2, crownY: ty, s };
}

function bakeOni(vh: number): HTMLCanvasElement {
  const c = mk(520, 420);
  const x = ctx2(c);
  drawOni(x, 260, 150, 120, '#ff2fb4');
  x.globalAlpha = 0.85;
  x.font = `900 42px ${JP}`;
  x.textAlign = 'center';
  x.fillStyle = '#ff6fd0';
  x.fillText('鬼組', 260, 320);
  x.font = `700 16px ${JP}`;
  x.fillText('ONI-GUMI', 260, 368);
  x.globalAlpha = 1;
  void vh;
  return c;
}

function paintBacking(c: CanvasRenderingContext2D, bk: NeoBacking): void {
  c.fillStyle = bk.kind === 'foundry' ? '#120c20' : bk.kind === 'gang' ? '#1a0c16' : bk.kind === 'noodle' ? '#1c0e12' : '#100c1e';
  c.fillRect(bk.x, bk.y, bk.w, bk.h);
  winGrid(c, bk.x + 12, bk.y + 24, Math.max(8, bk.w - 24), Math.min(bk.h - 30, 640), 24, 32, 11, 0.16, 0.28);
  c.fillStyle = bk.kind === 'foundry' ? 'rgba(255,140,60,0.35)' : 'rgba(255,47,180,0.35)';
  c.fillRect(bk.x, bk.y, bk.w, 3);
}

function paintPlat(c: CanvasRenderingContext2D, p: Platform, ox: number, oy: number): void {
  const x = p.x - ox;
  const y = p.y - oy;
  const w = p.w;
  const h = p.h;
  const kind = p.neoKind || 'slab';
  if (kind === 'street' || kind === 'terrace') {
    c.fillStyle = kind === 'terrace' ? '#1a1430' : '#0a0814';
    c.fillRect(x, y, w, h);
    c.fillStyle = kind === 'terrace' ? '#3dff9e' : '#1b1430';
    c.fillRect(x, y, w, 4);
    const n = Math.min(80, Math.ceil(w / 90));
    for (let k = 0; k < n; k++) {
      const hv = hash(k + (p.x | 0), 3);
      const xx = x + k * 90;
      c.fillStyle = `rgba(${NEON_RGB[(hv * 6) | 0]},0.16)`;
      c.fillRect(xx + 20, y + 8, 8, 36);
      if (k % 2 === 0) {
        c.fillStyle = 'rgba(255,210,63,0.35)';
        c.fillRect(xx, y + Math.min(70, h - 8), 40, 3);
      }
    }
    return;
  }
  if (kind === 'bldg' || kind === 'precinct' || kind === 'helipad' || kind === 'hqbody' || kind === 'core') {
    const g = c.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#1a1130');
    g.addColorStop(0.5, '#150d29');
    g.addColorStop(1, '#0f0920');
    c.fillStyle = g;
    c.fillRect(x, y, w, h);
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    winGrid(c, x + 14, y + 28, w - 28, Math.min(h - 28, 720), 20, 30, p.neoSeed || 1, 0.22, 0.42);
    c.restore();
    const trim = kind === 'precinct' ? '#22e6ff' : kind === 'core' ? '#ff3b5c' : NEON[(p.neoSeed || 0) % NEON.length];
    c.fillStyle = '#2b2050';
    c.fillRect(x - 4, y, w + 8, 10);
    c.fillStyle = trim;
    c.fillRect(x - 4, y + 10, w + 8, 2);
    if (kind === 'hqbody') {
      c.fillStyle = '#ffd23f';
      c.fillRect(x, y + 12, w, 3);
      c.font = `900 28px ${JP}`;
      c.textAlign = 'center';
      c.fillStyle = '#ffd23f';
      c.fillText('SPIRE 2099', x + w / 2, y + 70);
    }
    if (kind === 'helipad') {
      c.strokeStyle = '#ffd23f';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(x + w * 0.42, y + 2, 48, Math.PI, TAU);
      c.stroke();
      c.fillStyle = '#ffd23f';
      c.font = '900 18px sans-serif';
      c.textAlign = 'center';
      c.fillText('H', x + w * 0.42, y + 36);
    }
    if (kind === 'core') {
      c.fillStyle = 'rgba(255,59,92,0.85)';
      c.fillRect(x, y, w, 3);
    }
    return;
  }
  if (kind === 'wall') {
    c.fillStyle = '#120c22';
    c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(34,230,255,0.45)';
    c.fillRect(x + (p.x < 1500 ? 0 : w - 2), y, 2, h);
    return;
  }
  if (kind === 'slab' || kind === 'deck' || kind === 'roof' || kind === 'tubefloor') {
    c.fillStyle = kind === 'deck' ? '#241a40' : '#1c1532';
    c.fillRect(x, y, w, h);
    c.fillStyle = kind === 'deck' ? '#ffd23f' : kind === 'tubefloor' ? '#22e6ff' : '#3a2e66';
    c.fillRect(x, y, w, 3);
    if (kind === 'roof') {
      c.fillStyle = '#ffd23f';
      c.font = '700 10px sans-serif';
      c.textAlign = 'left';
      c.fillText('HATCH', x + 8, y - 4);
    }
    return;
  }
  if (kind === 'ac') {
    c.fillStyle = '#231a3c';
    c.fillRect(x, y, w, h);
    c.strokeStyle = '#3d3166';
    c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    c.fillStyle = '#0d0918';
    c.beginPath();
    c.arc(x + w / 2, y + h / 2, Math.min(w, h) * 0.28, 0, TAU);
    c.fill();
    return;
  }
  if (kind === 'rack') {
    c.fillStyle = '#070b14';
    c.fillRect(x, y, w, h);
    c.fillStyle = '#3dff9e';
    for (let yy = y + 8; yy < y + h - 4; yy += 10) c.fillRect(x + 6, yy, 4, 3);
    return;
  }
  if (kind === 'crate') {
    c.fillStyle = '#2a1d12';
    c.fillRect(x, y, w, h);
    c.strokeStyle = '#4a3420';
    c.strokeRect(x + 3, y + 3, w - 6, h - 6);
    return;
  }
  if (kind === 'tube') {
    c.fillStyle = 'rgba(140,210,255,0.12)';
    c.fillRect(x, y, w, 90);
    c.strokeStyle = 'rgba(140,220,255,0.7)';
    c.strokeRect(x, y, w, 2);
    return;
  }
  if (kind === 'billboard' || kind === 'sign' || kind === 'letter') {
    const big = kind === 'billboard';
    const ph = kind === 'letter' ? 110 : big ? 90 : 46;
    const col = kind === 'letter' ? '#ffd23f' : NEON[Math.abs((p.x / 7) | 0) % NEON.length];
    c.fillStyle = '#0b0716';
    c.fillRect(x, y + h, w, ph);
    c.strokeStyle = col;
    c.strokeRect(x + 3, y + h + 3, w - 6, ph - 6);
    c.fillStyle = col;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (kind === 'letter') {
      c.font = '900 72px sans-serif';
      c.fillText(p.neoCh || 'K', x + w / 2, y + h + ph / 2);
    } else if (big) {
      c.font = `900 22px ${JP}`;
      c.fillText(['NEO RAMEN', 'KURO', 'ONI-GUMI', 'SYNTH', 'CURFEW'][(Math.abs(p.x / 10) | 0) % 5], x + w / 2, y + h + ph / 2);
    } else {
      c.font = `900 16px ${JP}`;
      c.fillText(KANJI[Math.abs(p.x | 0) % KANJI.length].slice(0, 4), x + w / 2, y + h + ph / 2);
    }
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#2f2556';
    c.fillRect(x, y, w, h);
    c.fillStyle = '#4d4090';
    c.fillRect(x, y, w, 2);
    return;
  }
  if (kind === 'cable') {
    c.strokeStyle = '#2e2450';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(x, y + 2);
    c.quadraticCurveTo(x + w / 2, y + 18, x + w, y + 2);
    c.stroke();
    c.strokeStyle = 'rgba(34,230,255,0.7)';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 2, y + 14, x + w, y);
    c.stroke();
    c.fillStyle = '#2f2556';
    c.fillRect(x, y - 2, w, h);
    return;
  }
  if (kind === 'pad') {
    c.fillStyle = '#1b1533';
    c.fillRect(x, y, w, h);
    c.fillStyle = '#22e6ff';
    c.fillRect(x + 4, y, w - 8, 3);
    return;
  }
  if (kind === 'conveyor') {
    c.fillStyle = '#1c1830';
    c.fillRect(x, y, w, h);
    c.fillStyle = '#ffd23f';
    c.fillRect(x, y, w, 3);
    return;
  }
  if (kind === 'maglev' || kind === 'gondola' || kind === 'elevator' || kind === 'lift') {
    c.fillStyle = kind === 'maglev' ? '#1d1438' : '#2a2140';
    c.fillRect(x, y, w, h + (kind === 'maglev' ? 8 : 0));
    c.fillStyle = kind === 'maglev' ? '#22e6ff' : '#ffd23f';
    c.fillRect(x + 4, y, w - 8, 2);
    return;
  }
  if (kind === 'gantry' || kind === 'crane' || kind === 'halo' || kind === 'duct' || kind === 'desk' || kind === 'awning' || kind === 'fireesc' || kind === 'balcony' || kind === 'sill' || kind === 'tank') {
    if (kind === 'awning') {
      c.fillStyle = '#3a0f18';
      c.fillRect(x, y, w, h + 18);
      c.fillStyle = '#ff5a3c';
      c.fillRect(x, y, w, 2);
      return;
    }
    if (kind === 'tank') {
      c.fillStyle = '#1c1430';
      c.fillRect(x + 6, y, w - 12, 36);
      c.fillStyle = '#120c22';
      c.fillRect(x + 14, y + 36, 4, 48);
      c.fillRect(x + w - 18, y + 36, 4, 48);
      return;
    }
    if (kind === 'crane') {
      c.fillStyle = '#2b2150';
      c.fillRect(x, y, w, h);
      c.fillStyle = '#ffd23f';
      c.fillRect(x, y, w, 2);
      c.fillStyle = '#0b0716';
      c.fillRect(x + w - 30, y + h, 4, 80);
      c.fillStyle = '#2a1d10';
      c.fillRect(x + w - 48, y + h + 80, 40, 22);
      return;
    }
    c.fillStyle = kind === 'halo' ? '#0d2a3a' : '#2b2150';
    c.fillRect(x, y, w, h);
    c.fillStyle = kind === 'halo' ? '#22e6ff' : '#4b3e86';
    c.fillRect(x, y, w, 2);
    if (kind === 'fireesc' || kind === 'balcony') {
      c.strokeStyle = kind === 'balcony' ? 'rgba(120,220,255,0.55)' : '#3b2f6a';
      c.strokeRect(x + 0.5, y - 18, w - 1, 18);
    }
    return;
  }
  c.fillStyle = '#2b2150';
  c.fillRect(x, y, w, h);
  c.fillStyle = '#4b3e86';
  c.fillRect(x, y, w, 2);
}

function bakePlay(map: NeoMap): { play: HTMLCanvasElement; movers: Map<string, HTMLCanvasElement>; overlays: Overlay[] } {
  const play = mk(map.W, map.H);
  const c = ctx2(play);
  for (const bk of map.backings) paintBacking(c, bk);
  const movers = new Map<string, HTMLCanvasElement>();
  const overlays: Overlay[] = [];
  for (const p of map.platforms) {
    if (p.neoMove) {
      const spr = mk(p.w + 8, p.h + 12);
      paintPlat(ctx2(spr), { ...p, x: 4, y: 2 }, 0, 0);
      movers.set(p.id, spr);
      continue;
    }
    paintPlat(c, p, 0, 0);
    if (p.neoKind === 'ac') overlays.push({ kind: 'fan', x: p.x, y: p.y, w: p.w, h: p.h, phase: (p.x * 0.01) % 4 });
    else if (p.neoKind === 'conveyor') overlays.push({ kind: 'belt', x: p.x, y: p.y, w: p.w, h: p.h, phase: p.conveyorDir ?? 1 });
    else if (p.neoKind === 'pad') overlays.push({ kind: 'pad', x: p.x, y: p.y, w: p.w, h: p.h, phase: p.x });
    else if (p.neoKind === 'helipad') overlays.push({ kind: 'lamp', x: p.x, y: p.y, w: p.w, h: p.h, phase: 0 });
  }
  // Static rails for movers so the car is not a floating slab.
  c.strokeStyle = '#4a4270';
  c.lineWidth = 2;
  for (const p of map.platforms) {
    const m = p.neoMove;
    if (!m) continue;
    if (m.axis === 'y') {
      const y0 = Math.min(m.a, m.b);
      const y1 = Math.max(m.a, m.b) + p.h;
      c.beginPath();
      c.moveTo(p.x + 8, y0 - 40);
      c.lineTo(p.x + 8, y1);
      c.moveTo(p.x + p.w - 8, y0 - 40);
      c.lineTo(p.x + p.w - 8, y1);
      c.stroke();
    } else {
      const x0 = Math.min(m.a, m.b);
      const x1 = Math.max(m.a, m.b) + p.w;
      c.fillStyle = '#0f0820';
      c.fillRect(x0, p.y + p.h, x1 - x0, 4);
      c.fillStyle = 'rgba(34,230,255,0.45)';
      c.fillRect(x0, p.y + p.h + 4, x1 - x0, 2);
    }
  }
  return { play, movers, overlays };
}

function bakeNear(map: NeoMap, vw: number, vh: number): { img: HTMLCanvasElement; trainY: number } {
  const p = NEAR_PAR;
  const Lc = layerH(p, map.H, vh);
  const span = Math.round(vw + (map.W - vw) * p + 240);
  const img = mk(span, Lc);
  const c = ctx2(img);
  const r = rng(171 + map.index * 17);
  const A = map.art;
  const tall = map.tall;
  let x = -60;
  while (x < span) {
    if (x > 520 && x < 1000) {
      x = 1000 + r() * 60;
      continue;
    }
    const w = 140 + r() * 220;
    const baseTop = A.nearTopMin != null ? A.nearTopMin : A.nearBase != null ? A.nearBase : tall ? 200 : 560;
    const range = A.nearRange != null ? A.nearRange : tall ? Math.max(80, Lc - 700) : 380;
    const top = Math.max(0, Math.min(Lc - 40, baseTop + r() * range));
    c.fillStyle = '#120a22';
    c.fillRect(x, top, w, Lc - top);
    c.fillStyle = 'rgba(255,47,180,0.4)';
    c.fillRect(x + w - 2, top, 2, Lc - top);
    winGrid(c, x + 6, top + 10, w - 12, Math.min(520, Lc - top), 16, 20, (r() * 1e6) | 0, 0.2, 0.4);
    c.fillStyle = '#1c1234';
    c.fillRect(x - 3, top - 5, w + 6, 6);
    if (A.near === 'cranes' && r() < 0.5) {
      c.fillStyle = '#0b0716';
      c.fillRect(x + w * 0.4, top - 160, 8, 160);
      c.fillRect(x + w * 0.4 - 120, top - 160, 250, 6);
    }
    x += w + (tall ? 80 + r() * 180 : 30 + r() * 90);
  }
  let trainY = -9999;
  const near = A.near || (tall ? 'towers' : 'monorail');
  if (near === 'monorail' || near === 'maglev') {
    trainY = A.trackY || 600;
    if (trainY > 8 && trainY < Lc - 8) {
      c.fillStyle = '#0f0820';
      c.fillRect(0, trainY, span, 14);
      c.fillStyle = 'rgba(34,230,255,0.55)';
      c.fillRect(0, trainY + 14, span, 2);
    }
  }
  return { img, trainY };
}

function bakeBack(map: NeoMap, vw: number, vh: number): HTMLCanvasElement {
  const p = BACK_PAR;
  const Lc = layerH(p, map.H, vh);
  const span = Math.round(vw + (map.W - vw) * p + 200);
  const img = mk(span, Lc);
  const c = ctx2(img);
  const r = rng(211 + map.index * 13);
  const A = map.art;
  let x = -40;
  while (x < span) {
    if (r() < 0.18) x += 80 + r() * 120;
    const w = 150 + r() * 200;
    const top = A.backTopMin != null
      ? A.backTopMin + r() * (A.backTopRange ?? 400)
      : A.backBase != null
        ? A.backBase * p
        : map.tall
          ? 150 + r() * Math.max(40, Lc - 500)
          : (map.F - 900) * p;
    const ty = Math.max(0, Math.min(Lc - 30, top));
    const g = c.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#1d1336');
    g.addColorStop(1, '#140c28');
    c.fillStyle = g;
    c.fillRect(x, ty, w, Lc - ty);
    c.fillStyle = '#2a1d4c';
    c.fillRect(x - 2, ty - 6, w + 4, 8);
    winGrid(c, x + 8, ty + 16, w - 16, Math.min(480, Lc - ty), 18, 24, (r() * 1e6) | 0, 0.24, 0.42);
    if (r() < 0.55) {
      const word = KANJI[(r() * KANJI.length) | 0].slice(0, 3);
      const col = NEON[(r() * NEON.length) | 0];
      c.fillStyle = '#08040f';
      c.fillRect(x + w - 34, ty + 24, 24, 78);
      c.fillStyle = col;
      vText(c, word, x + w - 22, ty + 30, 14);
    }
    x += w + 8;
  }
  return img;
}

function bakeTrain(): HTMLCanvasElement {
  const c = mk(280, 36);
  const x = ctx2(c);
  x.fillStyle = '#1d1438';
  x.fillRect(0, 8, 280, 24);
  x.fillStyle = '#ff2fb4';
  x.fillRect(0, 28, 280, 3);
  x.fillStyle = 'rgba(255,230,170,0.85)';
  for (let k = 8; k < 260; k += 26) x.fillRect(k, 12, 16, 8);
  return c;
}

function bakeFront(map: NeoMap): FrontProp[] {
  const r = rng(301 + map.index);
  const props: FrontProp[] = [];
  let slot = 0;
  for (let x = 200; x < map.W; x += 520 + r() * 500) {
    const y = r() * map.H;
    const w = 420 + r() * 360;
    const dy = (r() - 0.5) * 80;
    const sag = 28 + r() * 48;
    const hang = r() < 0.75;
    const padX = 16;
    const padY = 16;
    const hh = Math.abs(dy) + sag + (hang ? 90 : 16) + padY * 2;
    const img = mk(w + padX * 2, hh);
    const g = ctx2(img);
    const x0 = padX;
    const y0 = padY;
    const x2 = padX + w;
    const y2 = padY + dy;
    g.strokeStyle = '#07040f';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo((x0 + x2) / 2, Math.max(y0, y2) + sag, x2, y2);
    g.stroke();
    if (hang) {
      const hx = (x0 + x2) / 2;
      const hy = (y0 + y2) / 2 + sag * 0.45;
      const col = NEON[(r() * NEON.length) | 0];
      g.fillStyle = '#07040f';
      g.fillRect(hx - 16, hy, 32, 52);
      g.fillStyle = col;
      vText(g, KANJI[(r() * KANJI.length) | 0].slice(0, 2), hx, hy + 8, 16);
    }
    props.push({ img, x: x - padX, y: y - padY, slot: slot++ % 16 });
  }
  for (let x = 900; x < map.W; x += 1800 + r() * 900) {
    const y = r() * map.H;
    const img = mk(220, 36);
    const g = ctx2(img);
    g.translate(110, 18);
    g.rotate(0.5);
    g.fillStyle = '#05030b';
    g.fillRect(-90, -8, 180, 16);
    props.push({ img, x: x - 110, y: y - 18, slot: slot++ % 16 });
  }
  return props;
}

function bakeBokeh(map: NeoMap): Bokeh[] {
  const r = rng(88 + map.index);
  const n = Math.max(8, Math.round(map.W / 520));
  const out: Bokeh[] = [];
  for (let i = 0; i < n; i++) {
    const rad = 28 + r() * 48;
    const ci = (r() * 4) | 0;
    out.push({
      img: softDot(NEON_RGB[ci], rad | 0),
      x: r() * map.W,
      y: r() * map.H,
      slot: i % 8,
    });
  }
  return out;
}

const playCache = new Map<number, { play: HTMLCanvasElement; movers: Map<string, HTMLCanvasElement>; overlays: Overlay[] }>();
let gfx: NeoGfx | null = null;
let copyPx = 0;
let copyN = 0;
function noteCopy(sw: number, sh: number): void {
  copyPx += sw * sh;
  copyN++;
}
export function neoCopyStats(): { px: number; n: number } {
  const out = { px: copyPx, n: copyN };
  copyPx = 0;
  copyN = 0;
  return out;
}

export function currentNeoGfx(map: NeoMap): NeoGfx {
  if (gfx && gfx.map.index === map.index) return gfx;
  return getNeoGfx(map, 1280, 720);
}

export function getNeoGfx(map: NeoMap, vw: number, vh: number): NeoGfx {
  const W = Math.max(320, vw | 0);
  const H = Math.max(240, vh | 0);
  if (gfx && gfx.map.index === map.index && Math.abs(gfx.vw - W) < 80 && Math.abs(gfx.vh - H) < 64) return gfx;
  let baked = playCache.get(map.index);
  if (!baked) {
    baked = bakePlay(map);
    playCache.set(map.index, baked);
  }
  const tall = map.tall;
  const farBeacons: Beacon[] = [];
  const distBeacons: Beacon[] = [];
  const midSigns: Sign[] = [];
  const farLc = layerH(FAR_PAR, map.H, H);
  const distLc = layerH(DIST_PAR, map.H, H);
  const midLc = layerH(MID_PAR, map.H, H);
  const markLc = layerH(map.art.landmark === 'oni' ? ONI_PAR : MARK_PAR, map.H, H);
  const far = bakeCity({
    tw: 2048, L: farLc, base: farLc - 52, baseJ: 6, minH: 70, maxH: tall ? 320 : 250, minW: 24, maxW: 80,
    col: '#120a26', colTop: '#1d1038', rim: '255,80,200', rimA: 0.35, win: [5, 7], winA: 0.07,
    winCols: ['rgba(120,200,255,0.5)', 'rgba(255,120,200,0.45)'], antP: 0.35, gap: [0.6, 0.5], seed: 21 + map.index,
    haze: '90,30,110', hazeA: 0.75, hPow: 1.4,
  });
  const districts = bakeCity({
    tw: 2048, L: distLc, base: distLc - 48, baseJ: 10, minH: 100, maxH: tall ? 560 : 380, minW: 36, maxW: 120,
    col: '#170e32', colTop: '#24144a', rim: '34,230,255', rimA: 0.35, win: [6, 8], winA: 0.2,
    winCols: ['rgba(120,220,255,0.75)', 'rgba(255,150,220,0.65)', 'rgba(255,215,120,0.6)'],
    antP: 0.4, gap: [0.55, 0.45], seed: 51 + map.index, haze: '110,30,120', hazeA: 0.55, beacons: distBeacons, hPow: 1.3,
  });
  const mid = bakeCity({
    tw: 2400, L: midLc, base: midLc - 46, baseJ: 12, minH: tall ? 260 : 180, maxH: tall ? 900 : 470, minW: 80, maxW: 210,
    col: '#1a0f34', colTop: '#2a1850', rim: '255,47,180', rimA: 0.5, win: [9, 11], winA: 0.3,
    winCols: ['rgba(120,220,255,0.85)', 'rgba(255,140,220,0.75)', 'rgba(255,215,120,0.7)'],
    antP: 0.3, gap: [0.7, 0.5], seed: 77 + map.index, haze: '60,20,90', hazeA: 0.4,
    signs: midSigns, signP: 0.7, signSize: 11, bill: true, hPow: 1.1,
  });
  const oni = map.art.landmark === 'oni';
  const mark = oni ? null : bakeLandmark(map, markLc);
  const oniImg = oni ? bakeOni(H) : null;
  const near = bakeNear(map, W, H);
  const r = rng(91 + map.index);
  const lanes: Lane[] = [];
  const base = layerH(TRAFFIC_PAR, map.H, H) - 50;
  const ys = tall ? [300, 520, 760, 1100, 1400, 1700].map((v) => base - v) : [430, 350, 270, 200].map((v) => base - v);
  const trafficSpan = 2600;
  for (const y of ys) {
    const dir = r() < 0.5 ? 1 : -1;
    const sp = 70 + r() * 90;
    const n = 6 + ((r() * 4) | 0);
    const cars: Car[] = [];
    for (let i = 0; i < n; i++) cars.push({ x: r() * trafficSpan, bus: r() < 0.18, ci: (r() * NEON.length) | 0, dy: (r() - 0.5) * 10 });
    lanes.push({ y, dir, sp, cars });
  }
  const cars = NEON.map((_, i) => bakeCar(false, i));
  const buses = NEON.map((_, i) => bakeCar(true, i));
  gfx = {
    map,
    vw: W,
    vh: H,
    play: baked.play,
    movers: baked.movers,
    overlays: baked.overlays,
    skyStreet: bakeSky(H, W, 1),
    skyHigh: tall ? bakeSky(H, W, 0) : null,
    stars: tall ? bakeStars(W, H) : null,
    clouds: noiseTile(1400, 280, 7 + map.index, 50, ['rgba(46,22,78,0.75)', 'rgba(30,14,58,0.8)', 'rgba(70,24,90,0.55)'], 14),
    cloudGlow: noiseTile(1400, 220, 8, 28, ['rgba(255,60,180,0.16)', 'rgba(60,200,255,0.08)'], 18),
    moon: bakeMoon(),
    far,
    farBeacons,
    mark: oni ? oniImg : mark?.img ?? null,
    markX: oni ? W * 0.35 : mark?.x ?? 0,
    markY: oni ? layerH(ONI_PAR, map.H, H) * 0.18 : mark?.y ?? 0,
    crownX: oni ? 260 : mark?.crownX ?? 0,
    crownY: oni ? 80 : mark?.crownY ?? 0,
    markScale: oni ? 1 : mark?.s ?? 1,
    oni,
    districts,
    distBeacons,
    mid,
    midSigns,
    lanes,
    trafficSpan,
    near: near.img,
    train: near.trainY > 0 ? bakeTrain() : null,
    trainY: near.trainY,
    trainX: 0,
    trainSpan: near.img.width,
    back: bakeBack(map, W, H),
    veil: bakeVeil(W, H),
    beam: bakeBeam(),
    cars,
    buses,
    rain: bakeRain(),
    dotRed: softDot('255,40,60', 8),
    dotCyan: softDot('34,230,255', 8),
    fan: [0, 1, 2, 3].map((i) => bakeFanFrame(i)),
    chev: bakeChevron(),
    front: bakeFront(map),
    bokeh: bakeBokeh(map),
    flash: 0,
    scratch: mk(Math.ceil(W / 2), Math.ceil(H / 2)),
    scratchCtx: null as unknown as CanvasRenderingContext2D,
  };
  gfx.scratchCtx = ctx2(gfx.scratch);
  return gfx;
}

function blit(
  ctx: CanvasRenderingContext2D,
  img: HTMLCanvasElement,
  par: number,
  parY: number,
  camX: number,
  camY: number,
  vw: number,
  vh: number,
  zoom: number,
  ox: number,
  oy: number,
  tileX: boolean,
  originX = 0,
  originY = 0
): void {
  const z = zoom > 0 ? zoom : 1;
  const x0 = ox - camX * par * z - (vw / 2) * (1 - par) + originX * z;
  const y0 = oy - camY * parY * z - (vh / 2) * (1 - parY) + originY * z;
  const dw = img.width * z;
  const dh = img.height * z;
  // Copy only the on-screen slice. A full-city bitmap is too big to resample every frame.
  const drawSlice = (dx: number) => {
    const destL = Math.max(0, dx);
    const destT = Math.max(0, y0);
    const destR = Math.min(vw, dx + dw);
    const destB = Math.min(vh, y0 + dh);
    if (destR - destL < 1 || destB - destT < 1) return;
    let sx = (destL - dx) / z;
    let sy = (destT - y0) / z;
    let sw = (destR - destL) / z;
    let sh = (destB - destT) / z;
    if (sx < 0) { sw += sx; sx = 0; }
    if (sy < 0) { sh += sy; sy = 0; }
    if (sx + sw > img.width) sw = img.width - sx;
    if (sy + sh > img.height) sh = img.height - sy;
    if (sw < 1 || sh < 1) return;
    noteCopy(sw, sh);
    ctx.drawImage(img, sx, sy, sw, sh, destL, destT, sw * z, sh * z);
  };
  if (!tileX) {
    drawSlice(x0);
    return;
  }
  if (dw < 1) return;
  let x = x0;
  const steps = Math.floor((0 - x) / dw);
  x += steps * dw;
  if (x > 0) x -= dw;
  for (; x < vw; x += dw) drawSlice(x);
}

let lastBackTime = -1;

/** Screen-space backdrop: sky through the back wall. No per-frame city redraw. */
export function drawNeoBack(
  ctx: CanvasRenderingContext2D,
  g: NeoGfx,
  camX: number,
  camY: number,
  vw: number,
  vh: number,
  zoom: number,
  ox: number,
  oy: number,
  time: number
): void {
  const dt = lastBackTime < 0 ? 1 / 60 : Math.max(0, Math.min(0.05, time - lastBackTime));
  lastBackTime = time;
  // Paint the city into a half-size buffer, then one upscale. Full-size layer blits missed 60fps.
  const out = ctx;
  ctx = g.scratchCtx;
  ctx.setTransform(0.5, 0, 0, 0.5, 0, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, vw, vh);
  const tall = g.map.tall;
  if (g.skyHigh) {
    const k = clamp01(camY / Math.max(1, g.map.H - vh));
    ctx.drawImage(g.skyHigh, 0, 0, vw, vh);
    ctx.globalAlpha = k;
    ctx.drawImage(g.skyStreet, 0, 0, vw, vh);
    ctx.globalAlpha = 1 - k;
    if (g.stars) ctx.drawImage(g.stars, 0, 0, vw, vh);
    ctx.globalAlpha = 1;
  } else {
    ctx.drawImage(g.skyStreet, 0, 0, vw, vh);
  }
  const cloudShift = -((time * 22) % g.clouds.width);
  blit(ctx, g.clouds, 0.01, 0.02, camX, camY, vw, vh, zoom, ox, oy, true, cloudShift, -40);
  blit(ctx, g.cloudGlow, 0.012, 0.02, camX, camY, vw, vh, zoom, ox, oy, true, -((time * 14) % g.cloudGlow.width), -20);
  const z = zoom > 0 ? zoom : 1;
  const camLeft = camX - ox / z;
  const camTop = camY - oy / z;
  const mx = vw * 0.72 - camLeft * 0.004 * z;
  const my = vh * 0.16 - camTop * 0.02 * z + (tall ? vh * 0.06 : 0);
  ctx.drawImage(g.moon, mx - g.moon.width / 2, my - g.moon.height / 2);
  const bolt = Math.sin(time * 0.37) * Math.sin(time * 1.7);
  if (bolt > 0.985) {
    ctx.fillStyle = `rgba(210,200,255,${(bolt - 0.985) * 12})`;
    ctx.fillRect(0, 0, vw, vh);
  }
  blit(ctx, g.far, FAR_PAR, FAR_PAR, camX, camY, vw, vh, zoom, ox, oy, true);
  const markPar = g.oni ? ONI_PAR : MARK_PAR;
  if (g.mark) {
    blit(ctx, g.mark, markPar, markPar, camX, camY, vw, vh, zoom, ox, oy, false, g.markX, g.markY);
    const cx = ox - camX * markPar * z - (vw / 2) * (1 - markPar) + g.crownX * z;
    const cy = oy - camY * markPar * z - (vh / 2) * (1 - markPar) + g.crownY * z;
    if (Math.sin(time * 3) > 0) ctx.drawImage(g.dotRed, cx - 8, cy - 8);
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + Math.sin(time * 0.35 + i * 2.1) * 0.7;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a + Math.PI / 2);
      ctx.globalAlpha = 0.85;
      ctx.drawImage(g.beam, -18, 0, 36, 180);
      ctx.restore();
    }
  }
  blit(ctx, g.districts, DIST_PAR, DIST_PAR, camX, camY, vw, vh, zoom, ox, oy, true);
  const dx0 = ox - camX * DIST_PAR * z - (vw / 2) * (1 - DIST_PAR);
  const dy0 = oy - camY * DIST_PAR * z - (vh / 2) * (1 - DIST_PAR);
  for (let i = 0; i < g.distBeacons.length; i++) {
    const b = g.distBeacons[i];
    if (b.x < 0 || b.x > 2048 || Math.sin(time * 2.4 + b.ph) <= 0.4) continue;
    const sx = dx0 + b.x * z;
    if (sx < -10 || sx > vw + 10) continue;
    ctx.drawImage(g.dotRed, sx - 6, dy0 + b.y * z - 6);
  }
  blit(ctx, g.mid, MID_PAR, MID_PAR, camX, camY, vw, vh, zoom, ox, oy, true);
  const mx0 = ox - camX * MID_PAR * z - (vw / 2) * (1 - MID_PAR);
  const my0 = oy - camY * MID_PAR * z - (vh / 2) * (1 - MID_PAR);
  const tick = (time * 8) | 0;
  for (let i = 0; i < g.midSigns.length; i++) {
    if (hash(tick, i) >= 0.07) continue;
    const s = g.midSigns[i];
    const sx = mx0 + s.x * z;
    const sy = my0 + s.y * z;
    if (sx > vw || sx + s.w * z < 0) continue;
    ctx.fillStyle = 'rgba(6,3,14,0.72)';
    ctx.fillRect(sx, sy, s.w * z, s.h * z);
  }
  for (let li = 0; li < g.lanes.length; li++) {
    const lane = g.lanes[li];
    for (let ci = 0; ci < lane.cars.length; ci++) {
      const car = lane.cars[ci];
      car.x += lane.dir * lane.sp * dt;
      if (car.x > g.trafficSpan) car.x -= g.trafficSpan;
      else if (car.x < 0) car.x += g.trafficSpan;
    }
    const ly = oy - camY * TRAFFIC_PAR * z - (vh / 2) * (1 - TRAFFIC_PAR) + lane.y * z;
    if (ly < -40 || ly > vh + 40) continue;
    for (let ci = 0; ci < lane.cars.length; ci++) {
      const car = lane.cars[ci];
      const sx = ox - camX * TRAFFIC_PAR * z - (vw / 2) * (1 - TRAFFIC_PAR) + car.x * z;
      if (sx < -80 || sx > vw + 80) continue;
      const spr = car.bus ? g.buses[car.ci] : g.cars[car.ci];
      ctx.drawImage(spr, sx, ly + car.dy * z);
    }
  }
  blit(ctx, g.near, NEAR_PAR, NEAR_PAR, camX, camY, vw, vh, zoom, ox, oy, false);
  if (g.train && g.trainY > 0) {
    g.trainX += 90 * dt;
    if (g.trainX > g.trainSpan) g.trainX -= g.trainSpan;
    const tx = ox - camX * NEAR_PAR * z - (vw / 2) * (1 - NEAR_PAR) + g.trainX * z;
    const ty = oy - camY * NEAR_PAR * z - (vh / 2) * (1 - NEAR_PAR) + (g.trainY - 28) * z;
    if (tx < vw && tx + g.train.width * z > 0) ctx.drawImage(g.train, tx, ty, g.train.width * z, g.train.height * z);
  }
  blit(ctx, g.back, BACK_PAR, BACK_PAR, camX, camY, vw, vh, zoom, ox, oy, false);
  ctx.drawImage(g.veil, 0, 0, vw, vh);
  out.drawImage(g.scratch, 0, 0, vw, vh);
}

export function drawNeoVeil(ctx: CanvasRenderingContext2D, g: NeoGfx, vw: number, vh: number): void {
  ctx.drawImage(g.veil, 0, 0, vw, vh);
}

/** World-space playfield. Call inside the camera transform. Only the visible slice is copied. */
export function drawNeoPlayfield(
  ctx: CanvasRenderingContext2D,
  g: NeoGfx,
  time: number,
  camX: number,
  camY: number,
  vw: number,
  vh: number,
  zoom: number,
  ox: number,
  oy: number
): void {
  const z = zoom > 0 ? zoom : 1;
  const left = Math.max(0, Math.floor(camX - ox / z) - 48);
  const top = Math.max(0, Math.floor(camY - oy / z) - 48);
  const right = Math.min(g.play.width, Math.ceil(camX + (vw - ox) / z) + 48);
  const bot = Math.min(g.play.height, Math.ceil(camY + (vh - oy) / z) + 48);
  const sw = right - left;
  const sh = bot - top;
  if (sw > 1 && sh > 1) {
    const smooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(g.play, left, top, sw, sh, left, top, sw, sh);
    ctx.imageSmoothingEnabled = smooth;
  }
  for (const p of g.map.platforms) {
    if (!p.neoMove) continue;
    const spr = g.movers.get(p.id);
    if (spr) ctx.drawImage(spr, p.x - 4, p.y - 2);
  }
  const fans = g.fan;
  const frame = (time * 10) | 0;
  for (let i = 0; i < g.overlays.length; i++) {
    const o = g.overlays[i];
    if (o.kind === 'fan') {
      const fr = fans[(frame + (o.phase | 0)) & 3];
      ctx.drawImage(fr, o.x + o.w / 2 - 14, o.y + o.h / 2 - 14);
    } else if (o.kind === 'belt') {
      const dir = o.phase < 0 ? -1 : 1;
      const shift = ((time * 80 * dir) % 24 + 24) % 24;
      for (let x = o.x + 8 + shift; x < o.x + o.w - 8; x += 24) ctx.drawImage(g.chev, x, o.y - 2, 14, 14);
    } else if (o.kind === 'pad') {
      const bob = (time * 60 + o.phase) % 50;
      ctx.globalAlpha = 1 - bob / 50;
      ctx.drawImage(g.chev, o.x + o.w / 2 - 8, o.y - 8 - bob, 16, 16);
      ctx.globalAlpha = 1;
    } else if (o.kind === 'lamp' && Math.sin(time * 3) > 0) {
      ctx.drawImage(g.dotCyan, o.x + 20, o.y - 10);
      ctx.drawImage(g.dotCyan, o.x + o.w * 0.5, o.y - 10);
    }
  }
}

/** World-space front props + rain. Call inside the camera transform, after sprites. */
export function drawNeoFront(
  ctx: CanvasRenderingContext2D,
  g: NeoGfx,
  camX: number,
  camY: number,
  vw: number,
  vh: number,
  zoom: number,
  ox: number,
  oy: number,
  time: number
): void {
  const z = zoom > 0 ? zoom : 1;
  const viewL = camX - ox / z - 80;
  const viewR = camX + (vw - ox) / z + 80;
  const viewT = camY - oy / z - 80;
  const viewB = camY + (vh - oy) / z + 120;
  for (let i = 0; i < g.front.length; i++) {
    const prop = g.front[i];
    const pw = prop.img.width;
    const ph = prop.img.height;
    if (prop.x > viewR || prop.y > viewB || prop.x + pw < viewL || prop.y + ph < viewT) continue;
    ctx.save();
    ctx.globalAlpha *= frontOcclusionAlphaWorld(FRONT_SLOT.neoTokyo + prop.slot, prop.x, prop.y, pw, ph);
    ctx.drawImage(prop.img, prop.x, prop.y);
    ctx.restore();
  }
  for (let i = 0; i < g.bokeh.length; i++) {
    const b = g.bokeh[i];
    const rad = b.img.width;
    if (b.x > viewR || b.y > viewB || b.x + rad < viewL || b.y + rad < viewT) continue;
    ctx.save();
    ctx.globalAlpha = 0.22 * frontOcclusionAlphaWorld(FRONT_SLOT.neoTokyo + 24 + b.slot, b.x, b.y, rad, rad);
    ctx.drawImage(b.img, b.x, b.y);
    ctx.restore();
  }
  const rain = g.rain;
  const tw = rain.width;
  const th = rain.height;
  const offX = -((time * 70) % tw);
  const offY = (time * 780) % th;
  const viewW = vw / z;
  const viewH = vh / z;
  const left = camX - ox / z;
  const top = camY - oy / z;
  const bands = 2;
  for (let i = 0; i < bands; i++) {
    const by = top + (viewH * i) / bands;
    const bh = viewH / bands;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left - 2, by, viewW + 4, bh + 1);
    ctx.clip();
    ctx.globalAlpha *= frontOcclusionAlphaWorld(FRONT_SLOT.neoTokyo + 16 + i, left, by, viewW, bh);
    const x0 = left - (((left - offX) % tw) + tw) % tw;
    let y = by - (((by - offY) % th) + th) % th;
    for (; y < by + bh; y += th) {
      for (let xx = x0; xx < left + viewW; xx += tw) ctx.drawImage(rain, xx, y);
    }
    ctx.restore();
  }
  const w = window as unknown as { __neoCopy?: { px: number; n: number } };
  w.__neoCopy = neoCopyStats();
}

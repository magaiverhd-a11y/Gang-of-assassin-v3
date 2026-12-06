import { FRONT_SLOT, frontLayerShiftY, frontOcclusionAlpha, frontScroll, frontTileSlot } from './frontOcclusion';
import { FrostVisualStyle, StageDef } from './types';

// ============================================================================
// FROSTWARDEN CITADEL — 3-TECHNIQUE MIXED-MEDIA PARALLAX BACKDROP ENGINE
// Gothic-illustration feel inspired by Castlevania: Symphony of the Night:
//
//   1. FAR BACKGROUND = HAND-PAINTED (Full-res smooth brushwork, NO pixels)
//      - Sky (0.01), single main lunar light source, clouds (0.03),
//        atmospheric-perspective mountains (0.06), far mist.
//   2. STRUCTURES = INK ILLUSTRATION (Full-res antique book engraving)
//      - Main focal landmark citadel (0.12) & mid ruined viaduct (0.25):
//        watercolor washes under bold dark ink outlines, directional shadow
//        hatching, deep cross-hatching, clean pale lit faces, glowing windows.
//   3. EVERYTHING ELSE = DETAILED PIXEL ART (Integer nearest-neighbour scale)
//      - Low dithered fog, near foreground (0.60) with unique snow-laden trees,
//        textured bark/roots/needle clusters, carved frost-knight statue,
//        broken wrought-iron fence, glowing crystals & lanterns, creatures,
//        multi-depth particles, and subtle blurred close foreground (1.08).
// ============================================================================

const PIXEL_LOGICAL_H = 270;
const PAINT_W = 1280;
const PAINT_H = 720;
const INK_W = 1440;
const INK_H = 720;

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type RGB = readonly [number, number, number];

interface MoodPalette {
  // Hand-painted far background (DARK, moody, low ambient light!)
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  brushTints: readonly string[];
  moonCore: string;
  moonMid: string;
  moonEdge: string;
  moonBloom: string;
  moonHaloOuter: string;
  cloudShadow: string;
  cloudMid: string;
  cloudLit: string;
  cloudRim: string;
  farMtnHaze: string; // Farther = lighter, hazier, cooler
  farMtnMid: string;
  farMtnNear: string;
  farMtnSnowLit: string;
  fogFar: string;
  fogMid: string;
  // Ink illustration watercolor washes (NOT monochrome; lit faces stay clean & pale!)
  inkColor: string;
  inkHatch: string;
  washLit: string;
  washMid: string;
  washShadow: string;
  washDeep: string;
  washRoofLit: string;
  washRoofDark: string;
  washSnow: string;
  winGlowCore: string;
  winGlowOuter: string;
  winBloomRgba: string;
  // Pixel-art limited palette ramps (darker foreground with crisp readable detail!)
  pxOutline: RGB;
  pxBarkDark: RGB;
  pxBarkMid: RGB;
  pxBarkLight: RGB;
  pxBarkRim: RGB;
  pxNeedleDark: RGB;
  pxNeedleMid: RGB;
  pxNeedleLight: RGB;
  pxNeedleRim: RGB;
  pxSnowShadow: RGB;
  pxSnowMid: RGB;
  pxSnowBright: RGB;
  pxSnowHighlight: RGB;
  pxStoneDark: RGB;
  pxStoneMid: RGB;
  pxStoneLight: RGB;
  pxStoneRim: RGB;
  pxMossDark: RGB;
  pxMossLight: RGB;
  pxCrystalDark: RGB;
  pxCrystalMid: RGB;
  pxCrystalBright: RGB;
  pxCrystalCore: RGB;
  pxMistDeep: RGB;
  pxMistMid: RGB;
  flameOuter: string;
  flameMid: string;
  flameCore: string;
  flameBloom: string;
  eyeGlow: string;
  eyeBloom: string;
}

const MOODS: Record<FrostVisualStyle, MoodPalette> = {
  // ── I. GLACIAL NOCTURNE (Signature Dark Sapphire, Pale Silver Moon & Amber Lanterns) ──
  moonlit_gothic: {
    skyTop: '#03060e',
    skyMid: '#091428',
    skyHorizon: '#162b48',
    brushTints: ['rgba(24, 52, 88, 0.14)', 'rgba(54, 96, 138, 0.09)', 'rgba(8, 16, 34, 0.22)'],
    moonCore: '#f6fbff',
    moonMid: '#d4e8f8',
    moonEdge: '#8cb4d6',
    moonBloom: 'rgba(186, 224, 252, 0.34)',
    moonHaloOuter: 'rgba(72, 132, 186, 0.0)',
    cloudShadow: '#091122',
    cloudMid: '#182b47',
    cloudLit: '#466a90',
    cloudRim: '#b8daf2',
    farMtnHaze: '#263f60',
    farMtnMid: '#182a45',
    farMtnNear: '#0f1c32',
    farMtnSnowLit: '#9cc4e2',
    fogFar: 'rgba(46, 78, 114, 0.36)',
    fogMid: 'rgba(28, 52, 82, 0.42)',
    inkColor: '#050811',
    inkHatch: 'rgba(5, 9, 18, 0.78)',
    washLit: '#8eb2cf',
    washMid: '#3c5574',
    washShadow: '#1a2a42',
    washDeep: '#0c1526',
    washRoofLit: '#547394',
    washRoofDark: '#162438',
    washSnow: '#d6eaf8',
    winGlowCore: '#fff6d1',
    winGlowOuter: '#f5a638',
    winBloomRgba: 'rgba(248, 174, 62, 0.34)',
    pxOutline: [4, 7, 14],
    pxBarkDark: [12, 16, 26],
    pxBarkMid: [25, 32, 46],
    pxBarkLight: [44, 56, 76],
    pxBarkRim: [112, 154, 188],
    pxNeedleDark: [8, 20, 30],
    pxNeedleMid: [18, 42, 54],
    pxNeedleLight: [36, 72, 88],
    pxNeedleRim: [124, 178, 206],
    pxSnowShadow: [42, 68, 96],
    pxSnowMid: [110, 152, 184],
    pxSnowBright: [184, 218, 240],
    pxSnowHighlight: [238, 249, 255],
    pxStoneDark: [14, 20, 34],
    pxStoneMid: [30, 42, 62],
    pxStoneLight: [56, 76, 102],
    pxStoneRim: [138, 178, 212],
    pxMossDark: [14, 38, 36],
    pxMossLight: [32, 74, 66],
    pxCrystalDark: [20, 88, 124],
    pxCrystalMid: [54, 168, 208],
    pxCrystalBright: [144, 232, 250],
    pxCrystalCore: [240, 253, 255],
    pxMistDeep: [16, 32, 56],
    pxMistMid: [36, 64, 98],
    flameOuter: '#d9541e',
    flameMid: '#f7a934',
    flameCore: '#fff8d4',
    flameBloom: 'rgba(247, 162, 54, 0.28)',
    eyeGlow: '#7ef4ff',
    eyeBloom: 'rgba(110, 236, 255, 0.32)',
  },

  // ── II. BLOOD FROST ECLIPSE (Deep Obsidian-Plum, Pale Rose-Crimson Moon & Gold Fire) ──
  crimson_eclipse: {
    skyTop: '#07030b',
    skyMid: '#1a081d',
    skyHorizon: '#3c122a',
    brushTints: ['rgba(94, 22, 52, 0.16)', 'rgba(156, 46, 72, 0.09)', 'rgba(14, 5, 20, 0.24)'],
    moonCore: '#fff1e4',
    moonMid: '#f4b4a8',
    moonEdge: '#c85068',
    moonBloom: 'rgba(232, 74, 98, 0.34)',
    moonHaloOuter: 'rgba(128, 24, 56, 0.0)',
    cloudShadow: '#120618',
    cloudMid: '#2d1028',
    cloudLit: '#6c2642',
    cloudRim: '#e08a8c',
    farMtnHaze: '#48223d',
    farMtnMid: '#2d142a',
    farMtnNear: '#1a0b1d',
    farMtnSnowLit: '#d8969c',
    fogFar: 'rgba(84, 30, 56, 0.36)',
    fogMid: 'rgba(54, 18, 38, 0.42)',
    inkColor: '#07030a',
    inkHatch: 'rgba(9, 4, 13, 0.80)',
    washLit: '#c28c96',
    washMid: '#583148',
    washShadow: '#2a1428',
    washDeep: '#130816',
    washRoofLit: '#78445c',
    washRoofDark: '#200e20',
    washSnow: '#efd4d8',
    winGlowCore: '#fff5ca',
    winGlowOuter: '#f28b30',
    winBloomRgba: 'rgba(244, 136, 48, 0.36)',
    pxOutline: [7, 3, 10],
    pxBarkDark: [18, 9, 20],
    pxBarkMid: [34, 18, 34],
    pxBarkLight: [58, 32, 54],
    pxBarkRim: [164, 96, 112],
    pxNeedleDark: [16, 10, 22],
    pxNeedleMid: [34, 20, 38],
    pxNeedleLight: [60, 34, 58],
    pxNeedleRim: [176, 106, 118],
    pxSnowShadow: [68, 38, 56],
    pxSnowMid: [134, 84, 100],
    pxSnowBright: [204, 152, 160],
    pxSnowHighlight: [248, 224, 224],
    pxStoneDark: [20, 10, 24],
    pxStoneMid: [40, 22, 42],
    pxStoneLight: [70, 42, 68],
    pxStoneRim: [178, 116, 124],
    pxMossDark: [26, 20, 32],
    pxMossLight: [54, 42, 62],
    pxCrystalDark: [112, 20, 48],
    pxCrystalMid: [192, 46, 82],
    pxCrystalBright: [246, 126, 146],
    pxCrystalCore: [255, 232, 232],
    pxMistDeep: [38, 12, 30],
    pxMistMid: [76, 26, 52],
    flameOuter: '#c82822',
    flameMid: '#f69830',
    flameCore: '#fff7c8',
    flameBloom: 'rgba(246, 136, 48, 0.30)',
    eyeGlow: '#ff6482',
    eyeBloom: 'rgba(255, 76, 112, 0.34)',
  },

  // ── III. EMERALD BOREALIS (Deep Pine-Teal Midnight, Pale Jade Moon & Starlight Gold) ──
  astral_cathedral: {
    skyTop: '#030a0f',
    skyMid: '#071d26',
    skyHorizon: '#123942',
    brushTints: ['rgba(24, 96, 104, 0.15)', 'rgba(66, 178, 156, 0.08)', 'rgba(6, 18, 26, 0.24)'],
    moonCore: '#f4fffb',
    moonMid: '#c6f2e8',
    moonEdge: '#6cc4ba',
    moonBloom: 'rgba(116, 234, 212, 0.30)',
    moonHaloOuter: 'rgba(40, 148, 142, 0.0)',
    cloudShadow: '#07171e',
    cloudMid: '#12323c',
    cloudLit: '#2e6a72',
    cloudRim: '#9be4da',
    farMtnHaze: '#22525c',
    farMtnMid: '#133640',
    farMtnNear: '#0b222a',
    farMtnSnowLit: '#8ee0d6',
    fogFar: 'rgba(34, 94, 102, 0.36)',
    fogMid: 'rgba(20, 62, 70, 0.42)',
    inkColor: '#040a0d',
    inkHatch: 'rgba(4, 12, 16, 0.80)',
    washLit: '#86c6c0',
    washMid: '#2f5e64',
    washShadow: '#143138',
    washDeep: '#091a20',
    washRoofLit: '#447c80',
    washRoofDark: '#122a30',
    washSnow: '#d2f4ef',
    winGlowCore: '#fff9d6',
    winGlowOuter: '#f2c24e',
    winBloomRgba: 'rgba(246, 202, 86, 0.34)',
    pxOutline: [4, 10, 13],
    pxBarkDark: [10, 18, 22],
    pxBarkMid: [22, 36, 42],
    pxBarkLight: [40, 62, 68],
    pxBarkRim: [104, 176, 172],
    pxNeedleDark: [6, 22, 24],
    pxNeedleMid: [14, 46, 48],
    pxNeedleLight: [30, 82, 78],
    pxNeedleRim: [108, 198, 184],
    pxSnowShadow: [36, 74, 82],
    pxSnowMid: [96, 158, 164],
    pxSnowBright: [174, 226, 224],
    pxSnowHighlight: [236, 253, 250],
    pxStoneDark: [12, 24, 28],
    pxStoneMid: [26, 48, 54],
    pxStoneLight: [50, 84, 90],
    pxStoneRim: [128, 194, 192],
    pxMossDark: [14, 48, 36],
    pxMossLight: [38, 104, 74],
    pxCrystalDark: [20, 108, 92],
    pxCrystalMid: [54, 194, 164],
    pxCrystalBright: [148, 246, 222],
    pxCrystalCore: [242, 255, 250],
    pxMistDeep: [12, 38, 46],
    pxMistMid: [28, 74, 84],
    flameOuter: '#c98222',
    flameMid: '#f7d254',
    flameCore: '#ffffe0',
    flameBloom: 'rgba(248, 210, 84, 0.28)',
    eyeGlow: '#78ffd8',
    eyeBloom: 'rgba(98, 255, 210, 0.32)',
  },
};

// ============================================================================
// DETERMINISTIC PRNG & NOISE
// ============================================================================

function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hash2D(x: number, y: number, seed = 1337): number {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function valueNoise2D(x: number, y: number, periodX: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % periodX) + periodX) % periodX;
  const x1 = (x0 + 1) % periodX;
  const n00 = hash2D(x0, yi, seed);
  const n10 = hash2D(x1, yi, seed);
  const n01 = hash2D(x0, yi + 1, seed);
  const n11 = hash2D(x1, yi + 1, seed);
  const nx0 = n00 + (n10 - n00) * u;
  const nx1 = n01 + (n11 - n01) * u;
  return nx0 + (nx1 - nx0) * v;
}

function fbmTileable(x: number, y: number, periodX: number, seed: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    val +=
      valueNoise2D(x * freq, y * freq, Math.max(1, Math.round(periodX * freq)), seed + i * 97) *
      amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return val / norm;
}

// ============================================================================
// TECHNIQUE 3 HELPER: INTEGER PIXEL BUFFER (FOR DETAILED SOTN PIXEL ART ONLY!)
// ============================================================================

class PixelBuffer {
  readonly w: number;
  readonly h: number;
  readonly data: Uint8ClampedArray;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly img: ImageData;

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.canvas = document.createElement('canvas');
    this.canvas.width = w;
    this.canvas.height = h;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
    this.img = ctx.createImageData(w, h);
    this.data = this.img.data;
  }

  wrapX(x: number): number {
    return ((x % this.w) + this.w) % this.w;
  }

  setPx(x: number, y: number, col: RGB, alpha = 255, wrap = true): void {
    const iy = y | 0;
    if (iy < 0 || iy >= this.h) return;
    let ix = x | 0;
    if (wrap) ix = this.wrapX(ix);
    else if (ix < 0 || ix >= this.w) return;
    const idx = (iy * this.w + ix) * 4;
    if (alpha >= 255) {
      this.data[idx] = col[0];
      this.data[idx + 1] = col[1];
      this.data[idx + 2] = col[2];
      this.data[idx + 3] = 255;
    } else if (alpha > 0) {
      const dstA = this.data[idx + 3];
      const srcAf = alpha / 255;
      if (dstA === 0) {
        this.data[idx] = col[0];
        this.data[idx + 1] = col[1];
        this.data[idx + 2] = col[2];
        this.data[idx + 3] = alpha;
      } else {
        const dstAf = dstA / 255;
        const outA = srcAf + dstAf * (1 - srcAf);
        this.data[idx] = ((col[0] * srcAf + this.data[idx] * dstAf * (1 - srcAf)) / outA) | 0;
        this.data[idx + 1] =
          ((col[1] * srcAf + this.data[idx + 1] * dstAf * (1 - srcAf)) / outA) | 0;
        this.data[idx + 2] =
          ((col[2] * srcAf + this.data[idx + 2] * dstAf * (1 - srcAf)) / outA) | 0;
        this.data[idx + 3] = Math.min(255, (outA * 255) | 0);
      }
    }
  }

  getAlpha(x: number, y: number, wrap = true): number {
    const iy = y | 0;
    if (iy < 0 || iy >= this.h) return 0;
    const ix = wrap ? this.wrapX(x | 0) : (x | 0);
    if (ix < 0 || ix >= this.w) return 0;
    return this.data[(iy * this.w + ix) * 4 + 3];
  }

  bayerAlpha(x: number, y: number, density: number): boolean {
    if (density <= 0) return false;
    if (density >= 1) return true;
    return density > (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
  }

  bayerPick(x: number, y: number, ramp: readonly RGB[], t: number): RGB {
    const clamped = Math.max(0, Math.min(0.9999, t));
    const scaled = clamped * (ramp.length - 1);
    const i0 = Math.floor(scaled);
    const frac = scaled - i0;
    const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
    return ramp[frac > threshold ? Math.min(ramp.length - 1, i0 + 1) : i0];
  }

  fillRect(x: number, y: number, w: number, h: number, col: RGB, alpha = 255, wrap = true): void {
    const x0 = x | 0;
    const y0 = y | 0;
    const x1 = x0 + (w | 0);
    const y1 = y0 + (h | 0);
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) this.setPx(px, py, col, alpha, wrap);
    }
  }

  fillCircle(cx: number, cy: number, r: number, col: RGB, wrap = true, alpha = 255): void {
    const r2 = r * r;
    for (let py = Math.floor(cy - r); py <= Math.ceil(cy + r); py++) {
      for (let px = Math.floor(cx - r); px <= Math.ceil(cx + r); px++) {
        const dx = px - cx;
        const dy = py - cy;
        if (dx * dx + dy * dy <= r2) this.setPx(px, py, col, alpha, wrap);
      }
    }
  }

  drawLine(x0: number, y0: number, x1: number, y1: number, col: RGB, wrap = true): void {
    let ix0 = Math.round(x0);
    let iy0 = Math.round(y0);
    const ix1 = Math.round(x1);
    const iy1 = Math.round(y1);
    const dx = Math.abs(ix1 - ix0);
    const dy = -Math.abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx + dy;
    while (true) {
      this.setPx(ix0, iy0, col, 255, wrap);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        ix0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        iy0 += sy;
      }
    }
  }

  fillTriangle(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    col: RGB,
    wrap = true
  ): void {
    const minX = Math.floor(Math.min(x0, x1, x2));
    const maxX = Math.ceil(Math.max(x0, x1, x2));
    const minY = Math.floor(Math.min(y0, y1, y2));
    const maxY = Math.ceil(Math.max(y0, y1, y2));
    const area = (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0);
    if (Math.abs(area) < 0.01) return;
    const sign = area > 0 ? 1 : -1;
    for (let py = minY; py <= maxY; py++) {
      for (let px = minX; px <= maxX; px++) {
        const w0 = ((x1 - x0) * (py - y0) - (y1 - y0) * (px - x0)) * sign;
        const w1 = ((x2 - x1) * (py - y1) - (y2 - y1) * (px - x1)) * sign;
        const w2 = ((x0 - x2) * (py - y2) - (y0 - y2) * (px - x2)) * sign;
        if (w0 >= 0 && w1 >= 0 && w2 >= 0) this.setPx(px, py, col, 255, wrap);
      }
    }
  }

  // Adds a crisp 1px dark outline around opaque shapes (classic SotN foreground crispness!)
  applyDarkOutline(outlineCol: RGB): void {
    const copy = new Uint8ClampedArray(this.data);
    for (let y = 1; y < this.h - 1; y++) {
      for (let x = 0; x < this.w; x++) {
        const idx = (y * this.w + x) * 4;
        if (copy[idx + 3] >= 200) continue;
        const xl = this.wrapX(x - 1);
        const xr = this.wrapX(x + 1);
        const hasSolidNeighbor =
          copy[(y * this.w + xl) * 4 + 3] >= 220 ||
          copy[(y * this.w + xr) * 4 + 3] >= 220 ||
          copy[((y - 1) * this.w + x) * 4 + 3] >= 220 ||
          copy[((y + 1) * this.w + x) * 4 + 3] >= 220;
        if (hasSolidNeighbor) {
          this.data[idx] = outlineCol[0];
          this.data[idx + 1] = outlineCol[1];
          this.data[idx + 2] = outlineCol[2];
          this.data[idx + 3] = 245;
        }
      }
    }
  }

  commit(): HTMLCanvasElement {
    this.ctx.putImageData(this.img, 0, 0);
    return this.canvas;
  }
}

// ============================================================================
// TECHNIQUE 1: HAND-PAINTED FAR BACKGROUND (FULL RES, VISIBLE BRUSHWORK!)
// ============================================================================

function makeCanvas(w: number, h: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D context unavailable');
  ctx.imageSmoothingEnabled = true;
  return { canvas, ctx };
}

// Paints a textured multi-bristle oil/gouache stroke with seamless horizontal wrap!
function paintBristleStroke(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  thick: number,
  angle: number,
  color: string,
  tileW: number
): void {
  const drawAt = (ox: number) => {
    ctx.save();
    ctx.translate(x + ox, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, len * 0.5, thick * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Subtle bristle-hair streaks inside the stroke for authentic oil-canvas grain!
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, thick * 0.14);
    for (let b = -2; b <= 2; b++) {
      const by = b * thick * 0.16;
      ctx.beginPath();
      ctx.moveTo(-len * 0.44, by);
      ctx.lineTo(len * 0.44, by + (b % 2) * 1.2);
      ctx.stroke();
    }
    ctx.restore();
  };
  drawAt(0);
  if (x - len < 0) drawAt(tileW);
  if (x + len > tileW) drawAt(-tileW);
}

function buildPaintedSky(mood: MoodPalette, seed: number): HTMLCanvasElement {
  const { canvas, ctx } = makeCanvas(PAINT_W, PAINT_H);
  const rng = makeRng(seed);

  // Smooth dark nocturnal base gradient
  const grad = ctx.createLinearGradient(0, 0, 0, PAINT_H);
  grad.addColorStop(0, mood.skyTop);
  grad.addColorStop(0.55, mood.skyMid);
  grad.addColorStop(1, mood.skyHorizon);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PAINT_W, PAINT_H);

  // 420 overlapping soft-bristle gouache sky brushstrokes for visible canvas brushwork!
  for (let i = 0; i < 420; i++) {
    const x = rng() * PAINT_W;
    const y = rng() * PAINT_H;
    const len = 70 + rng() * 190;
    const thick = 14 + rng() * 34;
    const ang = (rng() - 0.5) * 0.28;
    const col = mood.brushTints[i % mood.brushTints.length];
    paintBristleStroke(ctx, x, y, len, thick, ang, col, PAINT_W);
  }

  // Subtle painted oil-canvas weave / dry-brush grain in upper sky
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.018)';
  ctx.lineWidth = 1;
  for (let y = 0; y < PAINT_H; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y * 0.1) * 2);
    ctx.lineTo(PAINT_W, y + Math.cos(y * 0.1) * 2);
    ctx.stroke();
  }

  // Soft painterly pinprick stars in upper zenith (smooth anti-aliased dots, NOT pixels!)
  for (let i = 0; i < 95; i++) {
    const sx = rng() * PAINT_W;
    const sy = Math.pow(rng(), 1.45) * (PAINT_H * 0.48);
    const r = 0.7 + rng() * 1.35;
    const alpha = 0.25 + rng() * 0.55;
    ctx.fillStyle = `rgba(232, 245, 255, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas;
}

function buildPaintedMoon(mood: MoodPalette): HTMLCanvasElement {
  const size = 440;
  const cx = size * 0.5;
  const cy = size * 0.5;
  const r = 74;
  const { canvas, ctx } = makeCanvas(size, size);
  const rng = makeRng(4411);

  // Soft wide atmospheric lunar bloom halo
  const bloom = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, size * 0.49);
  bloom.addColorStop(0, mood.moonBloom);
  bloom.addColorStop(0.35, mood.moonBloom.replace(/0\.\d+\)/, '0.16)'));
  bloom.addColorStop(1, mood.moonHaloOuter);
  ctx.fillStyle = bloom;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
  ctx.fill();

  // Painterly moon sphere
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  const discGrad = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.26, r * 0.1, cx, cy, r * 1.15);
  discGrad.addColorStop(0, mood.moonCore);
  discGrad.addColorStop(0.62, mood.moonMid);
  discGrad.addColorStop(1, mood.moonEdge);
  ctx.fillStyle = discGrad;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Hand-painted soft lunar mares (craters & painterly brush mottling!)
  for (let i = 0; i < 42; i++) {
    const ang = rng() * Math.PI * 2;
    const dist = Math.sqrt(rng()) * r * 0.78;
    const mx = cx + Math.cos(ang) * dist;
    const my = cy + Math.sin(ang) * dist;
    const mr = 8 + rng() * 24;
    const g = ctx.createRadialGradient(mx, my, 1, mx, my, mr);
    g.addColorStop(0, 'rgba(34, 54, 82, 0.16)');
    g.addColorStop(1, 'rgba(34, 54, 82, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Subtle painted translucent mist veil brushing across the lower moon edge
  for (let i = 0; i < 6; i++) {
    paintBristleStroke(
      ctx,
      cx - 30 + i * 16,
      cy + 46 + (i % 3) * 8,
      110 + i * 14,
      16,
      -0.06,
      'rgba(14, 28, 52, 0.14)',
      size * 3
    );
  }

  return canvas;
}

function buildPaintedClouds(mood: MoodPalette, seed: number): HTMLCanvasElement {
  const { canvas, ctx } = makeCanvas(PAINT_W, PAINT_H);
  const rng = makeRng(seed);

  // Build 14 sweeping hand-painted nocturne cloud banks with seamless horizontal wrap!
  const drawCloudPuff = (x: number, y: number, rx: number, ry: number, col: string) => {
    const draw = (ox: number) => {
      const g = ctx.createRadialGradient(x + ox, y, ry * 0.1, x + ox, y, rx);
      g.addColorStop(0, col);
      g.addColorStop(0.6, col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.translate(x + ox, y);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    draw(0);
    if (x - rx < 0) draw(PAINT_W);
    if (x + rx > PAINT_W) draw(-PAINT_W);
  };

  for (let bank = 0; bank < 16; bank++) {
    const bx = (bank / 16) * PAINT_W + (rng() - 0.5) * 60;
    const by = 110 + (bank % 4) * 58 + (rng() - 0.5) * 28;
    const puffs = 6 + Math.floor(rng() * 5);
    for (let p = 0; p < puffs; p++) {
      const px = bx + (p - puffs * 0.5) * (28 + rng() * 18);
      const py = by + Math.sin((p / puffs) * Math.PI) * -22 + (rng() - 0.5) * 14;
      const rx = 56 + rng() * 54;
      const ry = 22 + rng() * 18;
      // Deep shadow belly
      ctx.globalAlpha = 0.52;
      drawCloudPuff(px, py + 12, rx, ry, mood.cloudShadow);
      // Mid body
      ctx.globalAlpha = 0.44;
      drawCloudPuff(px + 6, py + 3, rx * 0.9, ry * 0.85, mood.cloudMid);
      // Moon-lit top/right crest (single light source upper-right!)
      ctx.globalAlpha = 0.34;
      drawCloudPuff(px + 14, py - 8, rx * 0.68, ry * 0.55, mood.cloudLit);
      ctx.globalAlpha = 0.24;
      paintBristleStroke(ctx, px + 18, py - 12, rx * 1.05, ry * 0.48, -0.08, mood.cloudRim, PAINT_W);
    }
  }
  ctx.globalAlpha = 1;
  return canvas;
}

function buildPaintedFarMountains(mood: MoodPalette, seed: number): HTMLCanvasElement {
  const { canvas, ctx } = makeCanvas(PAINT_W, PAINT_H);
  const rng = makeRng(seed);

  // Atmospheric perspective: 3 mountain ranges from farthest (lighter, hazier, cooler) to closer (darker)!
  const ridges = [
    { baseY: 360, amp1: 96, amp2: 44, col: mood.farMtnHaze, snowAlpha: 0.26, phase: 0.4 },
    { baseY: 422, amp1: 78, amp2: 36, col: mood.farMtnMid, snowAlpha: 0.4, phase: 2.1 },
    { baseY: 478, amp1: 54, amp2: 26, col: mood.farMtnNear, snowAlpha: 0.52, phase: 4.3 },
  ];

  for (let r = 0; r < ridges.length; r++) {
    const rd = ridges[r];
    const pts: Array<{ x: number; y: number }> = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * Math.PI * 2;
      const y =
        rd.baseY -
        Math.abs(Math.sin(a * 2 + rd.phase)) * rd.amp1 -
        Math.sin(a * 5 - rd.phase) * rd.amp2 -
        Math.cos(a * 11 + r) * 14;
      pts.push({ x: t * PAINT_W, y });
    }

    // Fill smooth mountain silhouette with atmospheric downward fade
    const mGrad = ctx.createLinearGradient(0, rd.baseY - rd.amp1 - 40, 0, PAINT_H);
    mGrad.addColorStop(0, rd.col);
    mGrad.addColorStop(0.68, rd.col);
    mGrad.addColorStop(1, mood.skyMid);
    ctx.fillStyle = mGrad;
    ctx.beginPath();
    ctx.moveTo(0, PAINT_H);
    for (const pt of pts) ctx.lineTo(pt.x, pt.y);
    ctx.lineTo(PAINT_W, PAINT_H);
    ctx.closePath();
    ctx.fill();

    // Painterly palette-knife snow & moonlit facets strictly on the RIGHT (moon-facing) slopes!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, PAINT_H);
    for (const pt of pts) ctx.lineTo(pt.x, pt.y);
    ctx.lineTo(PAINT_W, PAINT_H);
    ctx.closePath();
    ctx.clip();

    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const descendingRight = p1.y > p0.y; // Faces upper-right moon!
      if (descendingRight) {
        ctx.globalAlpha = rd.snowAlpha;
        paintBristleStroke(
          ctx,
          (p0.x + p1.x) * 0.5 + 8,
          (p0.y + p1.y) * 0.5 + 16,
          44 + rng() * 34,
          16 + rng() * 14,
          0.55,
          mood.farMtnSnowLit,
          PAINT_W
        );
      } else {
        ctx.globalAlpha = 0.28;
        paintBristleStroke(
          ctx,
          (p0.x + p1.x) * 0.5 - 6,
          (p0.y + p1.y) * 0.5 + 28,
          52 + rng() * 30,
          20,
          -0.65,
          mood.skyTop,
          PAINT_W
        );
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Soft atmospheric mist veil between each mountain range!
    const mistG = ctx.createLinearGradient(0, rd.baseY - 20, 0, rd.baseY + 130);
    mistG.addColorStop(0, 'rgba(0,0,0,0)');
    mistG.addColorStop(0.55, mood.fogFar);
    mistG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mistG;
    ctx.fillRect(0, rd.baseY - 20, PAINT_W, 150);
  }

  return canvas;
}

// ============================================================================
// TECHNIQUE 2: INK ILLUSTRATION ENGINE (ANTIQUE COPPERPLATE BOOK ENGRAVING!)
// Bold dark ink outlines + watercolor washes + directional hatching on shadow
// sides + cross-hatching in deepest shadows + clean pale moonlit faces!
// ============================================================================

function strokeInkLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  width: number,
  color: string,
  wobbleSeed = 0
): void {
  const dist = Math.hypot(x1 - x0, y1 - y0);
  const segs = Math.max(1, Math.min(10, Math.floor(dist / 26)));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  for (let i = 1; i < segs; i++) {
    const t = i / segs;
    const jx = (hash2D(i, wobbleSeed, 31) - 0.5) * 1.4;
    const jy = (hash2D(i + 7, wobbleSeed, 67) - 0.5) * 1.4;
    ctx.lineTo(x0 + (x1 - x0) * t + jx, y0 + (y1 - y0) * t + jy);
  }
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function drawInkHatchRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  spacing: number,
  angleDeg: number,
  inkColor: string,
  crossHatch = false,
  lineWidth = 0.95
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = lineWidth;

  const pass = (ang: number, step: number) => {
    const rad = (ang * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    const diag = Math.hypot(w, h) + 20;
    const cx = x + w * 0.5;
    const cy = y + h * 0.5;
    ctx.beginPath();
    for (let o = -diag; o <= diag; o += step) {
      const px = cx - dy * o;
      const py = cy + dx * o;
      ctx.moveTo(px - dx * diag, py - dy * diag);
      ctx.lineTo(px + dx * diag, py + dy * diag);
    }
    ctx.stroke();
  };

  pass(angleDeg, spacing);
  if (crossHatch) pass(angleDeg + 72, spacing * 1.15);
  ctx.restore();
}

interface GlowWindowAnchor {
  x: number;
  y: number;
  w: number;
  h: number;
  phase: number;
  isRose?: boolean;
}

// Draws an engraved copperplate gothic tower with clean pale lit right face,
// hatched shadow left side, cross-hatched eaves, steep shingled roof & lancets!
function drawEngravedTower(
  ctx: CanvasRenderingContext2D,
  mood: MoodPalette,
  cx: number,
  baseY: number,
  w: number,
  bodyH: number,
  roofH: number,
  hasSpireCross: boolean,
  windows: GlowWindowAnchor[],
  rng: () => number
): void {
  const x0 = cx - w * 0.5;
  const topY = baseY - bodyH;

  // 1. Watercolor wash underlayer (left shadow -> right clean pale moonlit stone!)
  const wGrad = ctx.createLinearGradient(x0, topY, x0 + w, topY);
  wGrad.addColorStop(0, mood.washDeep);
  wGrad.addColorStop(0.36, mood.washShadow);
  wGrad.addColorStop(0.7, mood.washMid);
  wGrad.addColorStop(0.88, mood.washLit);
  wGrad.addColorStop(1, mood.washSnow);
  ctx.fillStyle = wGrad;
  ctx.fillRect(x0, topY, w, bodyH);

  // 2. Shadow-side ink hatching (left 58% hatched; right moonlit face stays CLEAN & PALE!)
  drawInkHatchRect(ctx, x0, topY, w * 0.58, bodyH, 5.2, -32, mood.inkHatch, false, 0.9);
  // Deepest shadow cross-hatching along far-left edge & right beneath cornice eaves!
  drawInkHatchRect(ctx, x0, topY, w * 0.28, bodyH, 5.8, -32, mood.inkHatch, true, 0.95);
  drawInkHatchRect(ctx, x0, topY, w, Math.min(20, bodyH * 0.25), 5.0, 28, mood.inkHatch, true, 0.9);

  // 3. Engraved masonry stone courses & fine hairline cracks
  ctx.strokeStyle = 'rgba(5, 9, 18, 0.42)';
  ctx.lineWidth = 0.8;
  for (let py = topY + 14; py < baseY; py += 14) {
    ctx.beginPath();
    ctx.moveTo(x0 + 2, py);
    ctx.lineTo(x0 + w * 0.72, py); // fade lines gently on bright pale moonlit side!
    ctx.stroke();
    // Vertical stone joints staggered per course
    const rowOff = ((py / 14) | 0) % 2 === 0 ? 10 : 22;
    for (let px = x0 + rowOff; px < x0 + w - 6; px += 22) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, py + 14);
      ctx.stroke();
    }
  }

  // 4. Corbeled stone cornice overhang + snow cap + engraved icicles
  const cW = w + 14;
  const cx0 = cx - cW * 0.5;
  ctx.fillStyle = mood.washShadow;
  ctx.fillRect(cx0, topY - 10, cW, 10);
  ctx.fillStyle = mood.washLit;
  ctx.fillRect(cx0 + cW * 0.62, topY - 10, cW * 0.38, 10);
  // Snow cushion along cornice top
  ctx.fillStyle = mood.washSnow;
  ctx.fillRect(cx0 + cW * 0.35, topY - 13, cW * 0.65, 3);
  // Engraved cornice teeth & bold ink outline
  for (let px = cx0; px < cx0 + cW; px += 9) {
    strokeInkLine(ctx, px, topY - 10, px, topY, 1.3, mood.inkColor);
  }
  ctx.strokeStyle = mood.inkColor;
  ctx.lineWidth = 2.0;
  ctx.strokeRect(cx0, topY - 10, cW, 10);
  // Crisp engraved hanging icicles under the cornice
  for (let px = cx0 + 4; px < cx0 + cW - 4; px += 11) {
    const ilen = 6 + (px % 9);
    ctx.fillStyle = mood.washSnow;
    ctx.beginPath();
    ctx.moveTo(px - 2, topY);
    ctx.lineTo(px + 2, topY);
    ctx.lineTo(px, topY + ilen);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = mood.inkColor;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  // 5. Steep Conical Gothic Engraved Roof (pale snow-lit right face, cross-hatched dark left face!)
  const roofBaseY = topY - 10;
  const tipY = roofBaseY - roofH;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, tipY);
  ctx.lineTo(cx0 - 4, roofBaseY);
  ctx.lineTo(cx0 + cW + 4, roofBaseY);
  ctx.closePath();
  const rGrad = ctx.createLinearGradient(cx0, roofBaseY, cx0 + cW, roofBaseY);
  rGrad.addColorStop(0, mood.washDeep);
  rGrad.addColorStop(0.54, mood.washRoofDark);
  rGrad.addColorStop(0.76, mood.washRoofLit);
  rGrad.addColorStop(1, mood.washSnow);
  ctx.fillStyle = rGrad;
  ctx.fill();
  ctx.clip();

  // Dense cross-hatching on shadowed left roof slope
  drawInkHatchRect(ctx, cx0 - 6, tipY, cW * 0.62, roofH + 4, 4.6, -24, mood.inkHatch, true, 0.9);
  // Engraved horizontal slate shingle courses
  ctx.strokeStyle = 'rgba(5, 9, 18, 0.55)';
  ctx.lineWidth = 0.85;
  for (let sy = tipY + 12; sy < roofBaseY; sy += 10) {
    ctx.beginPath();
    ctx.moveTo(cx0 - 4, sy);
    ctx.lineTo(cx0 + cW + 4, sy);
    ctx.stroke();
  }
  ctx.restore();

  // Bold dark ink outlines around tower body & steep roof
  strokeInkLine(ctx, x0, topY, x0, baseY, 2.2, mood.inkColor, 1);
  strokeInkLine(ctx, x0 + w, topY, x0 + w, baseY, 2.0, mood.inkColor, 2);
  strokeInkLine(ctx, cx, tipY, cx0 - 4, roofBaseY, 2.3, mood.inkColor, 3);
  strokeInkLine(ctx, cx, tipY, cx0 + cW + 4, roofBaseY, 2.0, mood.inkColor, 4);

  // Ornate wrought-iron spire finial & gothic cross
  const finialH = hasSpireCross ? 36 : 22;
  strokeInkLine(ctx, cx, tipY, cx, tipY - finialH, 2.0, mood.inkColor);
  if (hasSpireCross) {
    strokeInkLine(ctx, cx - 8, tipY - finialH + 10, cx + 8, tipY - finialH + 10, 1.8, mood.inkColor);
    ctx.fillStyle = mood.washSnow;
    ctx.beginPath();
    ctx.arc(cx, tipY - finialH + 10, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 6. Glowing Pointed Gothic Lancet Windows with Fine Ink Tracery Mullions!
  if (w >= 34 && bodyH >= 64) {
    const cols = w >= 66 ? 2 : 1;
    const rows = Math.min(3, Math.floor((bodyH - 24) / 42));
    for (let r = 0; r < rows; r++) {
      const wy = topY + 24 + r * 42;
      for (let c = 0; c < cols; c++) {
        if (rng() < 0.2) continue;
        const ww = 10;
        const wh = 22;
        const wx = cols === 1 ? cx - ww * 0.5 : x0 + 14 + c * (w - 28 - ww);
        // Pointed Gothic arch cutout
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(wx, wy + wh);
        ctx.lineTo(wx, wy + 7);
        ctx.quadraticCurveTo(wx, wy, wx + ww * 0.5, wy);
        ctx.quadraticCurveTo(wx + ww, wy, wx + ww, wy + 7);
        ctx.lineTo(wx + ww, wy + wh);
        ctx.closePath();
        const wg = ctx.createLinearGradient(wx, wy, wx, wy + wh);
        wg.addColorStop(0, mood.winGlowOuter);
        wg.addColorStop(0.55, mood.winGlowCore);
        wg.addColorStop(1, mood.winGlowOuter);
        ctx.fillStyle = wg;
        ctx.fill();
        ctx.strokeStyle = mood.inkColor;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        // Fine Gothic tracery cross bars inside window
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(wx + ww * 0.5, wy + 1);
        ctx.lineTo(wx + ww * 0.5, wy + wh);
        ctx.moveTo(wx + 1, wy + 10);
        ctx.lineTo(wx + ww - 1, wy + 10);
        ctx.stroke();
        ctx.restore();

        windows.push({ x: wx + ww * 0.5, y: wy + wh * 0.5, w: ww, h: wh, phase: rng() * Math.PI * 2 });
      }
    }
  }
}

function buildInkMainLandmark(mood: MoodPalette, seed: number): {
  canvas: HTMLCanvasElement;
  windows: GlowWindowAnchor[];
} {
  const { canvas, ctx } = makeCanvas(INK_W, INK_H);
  const rng = makeRng(seed);
  const windows: GlowWindowAnchor[] = [];
  const center = INK_W * 0.5; // ONE CLEAR FOCAL LANDMARK centered cleanly at x = 720!

  // 1. Engraved Craggy Mountain Promontory supporting the Sovereign Frostwarden Citadel
  const cragPts: Array<{ x: number; y: number }> = [
    { x: 0, y: 608 },
    { x: 160, y: 582 },
    { x: 310, y: 556 },
    { x: 430, y: 492 },
    { x: 520, y: 430 },
    { x: 600, y: 394 },
    { x: 720, y: 384 },
    { x: 840, y: 396 },
    { x: 940, y: 448 },
    { x: 1060, y: 524 },
    { x: 1240, y: 572 },
    { x: INK_W, y: 608 },
  ];

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, INK_H);
  for (const p of cragPts) ctx.lineTo(p.x, p.y);
  ctx.lineTo(INK_W, INK_H);
  ctx.closePath();
  const cGrad = ctx.createLinearGradient(0, 380, 0, INK_H);
  cGrad.addColorStop(0, mood.washMid);
  cGrad.addColorStop(0.32, mood.washShadow);
  cGrad.addColorStop(1, mood.washDeep);
  ctx.fillStyle = cGrad;
  ctx.fill();
  ctx.clip();

  // Moonlit pale snow-crag slope on right side, dense ink-hatched cliff facets on left!
  ctx.fillStyle = mood.washLit;
  ctx.beginPath();
  ctx.moveTo(center + 10, 384);
  ctx.lineTo(1060, 524);
  ctx.lineTo(940, 620);
  ctx.lineTo(center + 40, 560);
  ctx.closePath();
  ctx.fill();

  drawInkHatchRect(ctx, 0, 380, center + 30, 340, 6.2, -38, mood.inkHatch, false, 1.0);
  drawInkHatchRect(ctx, 280, 440, 360, 280, 7.0, -38, mood.inkHatch, true, 1.0);
  ctx.restore();

  // Bold ink contour along mountain crag
  for (let i = 0; i < cragPts.length - 1; i++) {
    strokeInkLine(ctx, cragPts[i].x, cragPts[i].y, cragPts[i + 1].x, cragPts[i + 1].y, 2.2, mood.inkColor, i);
  }

  // 2. MAIN CITADEL CURTAIN WALL & SOARING FLYING BUTTRESSES
  const wallX = center - 210;
  const wallY = 316;
  const wallW = 420;
  const wallH = 148;
  const wallGrad = ctx.createLinearGradient(wallX, wallY, wallX + wallW, wallY);
  wallGrad.addColorStop(0, mood.washDeep);
  wallGrad.addColorStop(0.42, mood.washShadow);
  wallGrad.addColorStop(0.78, mood.washMid);
  wallGrad.addColorStop(1, mood.washLit);
  ctx.fillStyle = wallGrad;
  ctx.fillRect(wallX, wallY, wallW, wallH);
  drawInkHatchRect(ctx, wallX, wallY, wallW * 0.56, wallH, 5.5, -30, mood.inkHatch, true, 0.9);
  ctx.strokeStyle = mood.inkColor;
  ctx.lineWidth = 2.1;
  ctx.strokeRect(wallX, wallY, wallW, wallH);

  // Engraved battlement merlons + snow caps along curtain wall
  for (let mx = wallX; mx < wallX + wallW - 10; mx += 22) {
    ctx.fillStyle = mx > center + 60 ? mood.washLit : mood.washShadow;
    ctx.fillRect(mx, wallY - 12, 12, 12);
    ctx.fillStyle = mood.washSnow;
    ctx.fillRect(mx, wallY - 14, 12, 3);
    ctx.strokeStyle = mood.inkColor;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(mx, wallY - 12, 12, 12);
  }

  // Sweeping Engraved Gothic Flying Buttresses arching out to both sides of the Citadel!
  for (const side of [-1, 1]) {
    for (let tier = 0; tier < 2; tier++) {
      const sx = center + side * (162 + tier * 24);
      const sy = 256 + tier * 54;
      const ex = center + side * (252 + tier * 36);
      const ey = 374 + tier * 42;
      ctx.strokeStyle = side > 0 ? mood.washLit : mood.washShadow;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo((sx + ex) * 0.5, sy - 10, ex, ey);
      ctx.stroke();

      ctx.strokeStyle = mood.inkColor;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 5);
      ctx.quadraticCurveTo((sx + ex) * 0.5, sy - 15, ex, ey - 5);
      ctx.moveTo(sx, sy + 5);
      ctx.quadraticCurveTo((sx + ex) * 0.5, sy - 4, ex, ey + 5);
      ctx.stroke();
    }
  }

  // 3. ASYMMETRICAL CLUSTER OF ENGRAVED GOTHIC SPIRES CROWNED BY THE GRAND CENTRAL BELFRY!
  drawEngravedTower(ctx, mood, center - 208, 446, 44, 152, 74, false, windows, rng);
  drawEngravedTower(ctx, mood, center - 134, 412, 56, 198, 96, true, windows, rng);
  drawEngravedTower(ctx, mood, center - 64, 392, 46, 232, 108, false, windows, rng);
  // GRAND SOVEREIGN CENTRAL CITADEL SPIRE (dominating focal landmark peak!)
  drawEngravedTower(ctx, mood, center, 386, 86, 258, 154, true, windows, rng);
  drawEngravedTower(ctx, mood, center + 78, 396, 52, 224, 104, true, windows, rng);
  drawEngravedTower(ctx, mood, center + 148, 418, 54, 184, 88, false, windows, rng);
  drawEngravedTower(ctx, mood, center + 216, 452, 46, 146, 72, true, windows, rng);

  // 4. GRAND STAINED-GLASS CATHEDRAL ROSE WINDOW ON THE CENTRAL NAVE (x = center, y = 266)!
  const rcx = center;
  const rcy = 266;
  const rR = 26;
  ctx.save();
  ctx.fillStyle = mood.inkColor;
  ctx.beginPath();
  ctx.arc(rcx, rcy, rR + 5, 0, Math.PI * 2);
  ctx.fill();
  const rg = ctx.createRadialGradient(rcx, rcy, 3, rcx, rcy, rR);
  rg.addColorStop(0, mood.winGlowCore);
  rg.addColorStop(0.55, mood.winGlowOuter);
  rg.addColorStop(1, mood.washShadow);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(rcx, rcy, rR, 0, Math.PI * 2);
  ctx.fill();
  // Intricate 12-spoke ink stone tracery wheel
  ctx.strokeStyle = mood.inkColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(rcx, rcy, rR, 0, Math.PI * 2);
  ctx.arc(rcx, rcy, rR * 0.55, 0, Math.PI * 2);
  for (let s = 0; s < 12; s++) {
    const a = (s / 12) * Math.PI * 2;
    ctx.moveTo(rcx + Math.cos(a) * 5, rcy + Math.sin(a) * 5);
    ctx.lineTo(rcx + Math.cos(a) * rR, rcy + Math.sin(a) * rR);
  }
  ctx.stroke();
  ctx.restore();
  windows.push({ x: rcx, y: rcy, w: rR * 2, h: rR * 2, phase: 0.4, isRose: true });

  // 5. Quiet Distant Ruined Outpost Wall on far left/right edge (keeps central Citadel as sole landmark!)
  drawEngravedTower(ctx, mood, 128, 616, 36, 92, 42, false, windows, rng);
  // Broken distant stone aqueduct span fading into valley fog
  for (let i = 0; i < 3; i++) {
    const ax = 154 + i * 54;
    const ay = 548 + i * 10;
    ctx.fillStyle = mood.washShadow;
    ctx.fillRect(ax, ay, 54, 14);
    ctx.fillRect(ax, ay + 14, 12, 90);
    ctx.strokeStyle = mood.inkColor;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(ax, ay, 54, 14);
  }

  return { canvas, windows };
}

interface LanternAnchor {
  x: number;
  y: number;
  phase: number;
}

// Mid Architecture (0.25 parallax): Copperplate Ink-Illustrated Ruined Gothic Viaduct & Gate!
// Stronger tall ruins at the edges; LOWER calmer broken parapet through the middle play-band!
function buildInkMidArchitecture(mood: MoodPalette, seed: number): {
  canvas: HTMLCanvasElement;
  lanterns: LanternAnchor[];
} {
  const { canvas, ctx } = makeCanvas(INK_W, INK_H);
  const rng = makeRng(seed);
  const lanterns: LanternAnchor[] = [];

  // 4 asymmetric Gothic bays across 1440px (360px each):
  // Bay 0 & Bay 3: Tall dramatic intact & half-ruined Gothic gatehouse arches (edges!)
  // Bay 1 & Bay 2: Lower crumbled parapet arches so the middle of screen stays CALMER & open!
  const bayW = 360;
  const bayTops = [342, 434, 456, 364];

  for (let b = 0; b < 4; b++) {
    const bx = b * bayW;
    const topY = bayTops[b];
    const isTallEdge = b === 0 || b === 3;
    const archCx = bx + bayW * 0.5;
    const archHalfW = isTallEdge ? 112 : 124;
    const archApexY = topY + (isTallEdge ? 58 : 44);
    const archSpringY = archApexY + 72;

    // 1. Draw bay masonry with pointed Gothic arch cutout
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bx, INK_H);
    ctx.lineTo(bx, topY);
    // Crumbled jagged broken top parapet on the calm central bays!
    if (!isTallEdge) {
      for (let x = bx; x <= bx + bayW; x += 24) {
        const rubble = Math.sin(((x - bx) / bayW) * Math.PI) * 34 + (hash2D(x, b, 91) - 0.5) * 14;
        ctx.lineTo(x, topY + rubble);
      }
    } else {
      ctx.lineTo(bx + bayW, topY);
    }
    ctx.lineTo(bx + bayW, INK_H);
    // Cut out pointed Gothic arch opening (counter-clockwise hole!)
    ctx.lineTo(archCx + archHalfW, INK_H);
    ctx.lineTo(archCx + archHalfW, archSpringY);
    ctx.quadraticCurveTo(archCx + archHalfW, archApexY + 14, archCx, archApexY);
    ctx.quadraticCurveTo(archCx - archHalfW, archApexY + 14, archCx - archHalfW, archSpringY);
    ctx.lineTo(archCx - archHalfW, INK_H);
    ctx.closePath();

    // Watercolor stone wash
    const wg = ctx.createLinearGradient(bx, topY, bx + bayW, topY);
    wg.addColorStop(0, mood.washDeep);
    wg.addColorStop(0.28, mood.washShadow);
    wg.addColorStop(0.75, mood.washMid);
    wg.addColorStop(1, mood.washLit);
    ctx.fillStyle = wg;
    ctx.fill('evenodd');

    ctx.clip('evenodd');

    // Engraved stone ashlar block joints & cracks
    ctx.strokeStyle = 'rgba(5, 9, 18, 0.48)';
    ctx.lineWidth = 1.0;
    for (let py = topY; py < INK_H; py += 20) {
      ctx.beginPath();
      ctx.moveTo(bx, py);
      ctx.lineTo(bx + bayW, py);
      ctx.stroke();
      const rowOff = ((py / 20) | 0) % 2 === 0 ? 16 : 36;
      for (let px = bx + rowOff; px < bx + bayW; px += 40) {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py + 20);
        ctx.stroke();
      }
    }

    // Shadow-side ink hatching on left piers & cross-hatching inside upper spandrel shadows!
    drawInkHatchRect(ctx, bx, topY, 108, INK_H - topY, 5.5, -34, mood.inkHatch, false, 1.0);
    drawInkHatchRect(ctx, bx, topY, 52, INK_H - topY, 6.2, -34, mood.inkHatch, true, 1.0);
    drawInkHatchRect(ctx, bx, topY, bayW, 32, 5.5, 28, mood.inkHatch, false, 0.95);

    // Clean pale moonlit right-edge stone highlight along each pier (faces moon!)
    ctx.fillStyle = mood.washLit;
    ctx.fillRect(bx + bayW - 18, topY, 18, INK_H - topY);
    ctx.fillRect(archCx - archHalfW - 14, archSpringY, 14, INK_H - archSpringY);

    ctx.restore();

    // Bold dark ink outline around the pointed Gothic arch & voussoir stones!
    ctx.strokeStyle = mood.inkColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(archCx - archHalfW, INK_H);
    ctx.lineTo(archCx - archHalfW, archSpringY);
    ctx.quadraticCurveTo(archCx - archHalfW, archApexY + 14, archCx, archApexY);
    ctx.quadraticCurveTo(archCx + archHalfW, archApexY + 14, archCx + archHalfW, archSpringY);
    ctx.lineTo(archCx + archHalfW, INK_H);
    ctx.stroke();

    // Inner stone arch molding & radial voussoir lines
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(archCx - archHalfW - 11, INK_H);
    ctx.lineTo(archCx - archHalfW - 11, archSpringY);
    ctx.quadraticCurveTo(archCx - archHalfW - 11, archApexY + 6, archCx, archApexY - 12);
    ctx.quadraticCurveTo(archCx + archHalfW + 11, archApexY + 6, archCx + archHalfW + 11, archSpringY);
    ctx.lineTo(archCx + archHalfW + 11, INK_H);
    ctx.stroke();

    // Tall ornate Gothic pinnacle turret & snow-capped cornice on tall edge bays!
    if (isTallEdge) {
      ctx.fillStyle = mood.washSnow;
      ctx.fillRect(bx, topY - 5, bayW, 5);
      strokeInkLine(ctx, bx, topY, bx + bayW, topY, 2.4, mood.inkColor, b + 11);

      // Engraved pinnacle spire at pier corner
      const px = bx + 28;
      ctx.fillStyle = mood.washShadow;
      ctx.fillRect(px - 18, topY - 64, 36, 64);
      ctx.fillStyle = mood.washLit;
      ctx.fillRect(px + 6, topY - 64, 12, 64);
      drawInkHatchRect(ctx, px - 18, topY - 64, 22, 64, 5, -30, mood.inkHatch, true, 0.9);
      ctx.strokeStyle = mood.inkColor;
      ctx.lineWidth = 2.0;
      ctx.strokeRect(px - 18, topY - 64, 36, 64);
      // Pointed finial cap
      ctx.beginPath();
      ctx.moveTo(px - 22, topY - 64);
      ctx.lineTo(px, topY - 122);
      ctx.lineTo(px + 22, topY - 64);
      ctx.closePath();
      ctx.fillStyle = mood.washRoofDark;
      ctx.fill();
      ctx.stroke();
      // Moonlit snow ribbon along right roof slope
      strokeInkLine(ctx, px + 2, topY - 118, px + 20, topY - 66, 3.0, mood.washSnow);
    }

    // Hanging engraved icicles dripping from the underside of every Gothic arch!
    for (let ix = archCx - archHalfW + 22; ix <= archCx + archHalfW - 22; ix += 24) {
      const norm = Math.abs(ix - archCx) / archHalfW;
      const iy = archApexY + Math.pow(norm, 1.6) * (archSpringY - archApexY) + 4;
      const ilen = 12 + (rng() * 18) | 0;
      ctx.fillStyle = mood.washSnow;
      ctx.beginPath();
      ctx.moveTo(ix - 3, iy);
      ctx.lineTo(ix + 3, iy);
      ctx.lineTo(ix, iy + ilen);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = mood.inkColor;
      ctx.lineWidth = 1.0;
      ctx.stroke();
    }

    // Wrought-iron hanging bridge lantern suspended from the apex of every other arch!
    if (b === 0 || b === 2 || b === 3) {
      const lx = archCx;
      const ly = archApexY + 54;
      strokeInkLine(ctx, lx, archApexY, lx, ly - 10, 2.0, mood.inkColor);
      // Ornate ink-drawn iron lantern cage
      ctx.fillStyle = mood.inkColor;
      ctx.fillRect(lx - 8, ly - 11, 16, 4);
      ctx.fillRect(lx - 6, ly + 9, 12, 4);
      ctx.fillStyle = mood.winGlowOuter;
      ctx.fillRect(lx - 5, ly - 7, 10, 16);
      ctx.fillStyle = mood.winGlowCore;
      ctx.fillRect(lx - 2, ly - 4, 4, 10);
      ctx.strokeStyle = mood.inkColor;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(lx - 6, ly - 7, 12, 16);
      lanterns.push({ x: lx, y: ly, phase: b * 2.1 + 0.4 });
    }
  }

  return { canvas, lanterns };
}

// ============================================================================
// TECHNIQUE 3: DETAILED SYMPHONY OF THE NIGHT PIXEL ART FOREGROUND (0.60!)
// Crisp high-res pixel art (640x270 logical, integer scaled!), darker than
// layers behind it while keeping rich readable detail: unique varied trees
// with individual bark, knots, roots, needle clusters & snow caps, carved
// frost-knight statue, broken wrought-iron fence, glowing crystals & lanterns!
// ============================================================================

interface PixelLanternAnchor {
  x: number;
  y: number;
  phase: number;
}

interface PixelEyeAnchor {
  x: number;
  y: number;
}

function drawDetailedPixelPine(
  pb: PixelBuffer,
  mood: MoodPalette,
  baseX: number,
  baseY: number,
  height: number,
  leanX: number,
  boughSpread: number,
  seed: number,
  brokenTop = false
): void {
  const rng = makeRng(seed);
  const topY = baseY - height;

  // 1. Gnarled spreading roots gripping the foreground rocky bank
  for (const rDir of [-1, 1]) {
    const rLen = 10 + Math.floor(rng() * 10);
    for (let s = 0; s < rLen; s++) {
      const rx = baseX + rDir * s;
      const ry = baseY - 2 + Math.floor(Math.pow(s / rLen, 1.3) * 8);
      pb.fillRect(rx, ry, 2, 3, rDir > 0 ? mood.pxBarkLight : mood.pxBarkDark);
      if (rDir > 0 && s < rLen - 2) pb.setPx(rx, ry - 1, mood.pxSnowMid);
      if (s % 4 === 0) pb.setPx(rx, ry + 2, mood.pxMossDark);
    }
  }

  // 2. Curved textured bark trunk with vertical bark furrows, dark knots & right moonlit rim!
  const trunkWBase = Math.max(5, Math.floor(height / 18));
  for (let dy = 0; dy < height; dy++) {
    const t = dy / height;
    const cx = baseX + Math.round(Math.pow(t, 1.35) * leanX + Math.sin(t * 7 + seed) * 1.4);
    const halfW = Math.max(1, Math.round(trunkWBase * (1 - t * 0.72)));
    const py = baseY - dy;
    for (let dx = -halfW; dx <= halfW; dx++) {
      const barkGrain = hash2D((cx + dx) >> 1, py >> 2, seed + 19);
      let col: RGB = mood.pxBarkMid;
      if (dx === halfW) col = mood.pxBarkRim; // Moonlit right rim!
      else if (dx >= halfW - 1) col = mood.pxBarkLight;
      else if (dx <= -halfW + 1) col = mood.pxBarkDark;
      else if (barkGrain > 0.72) col = mood.pxBarkLight;
      else if (barkGrain < 0.28) col = mood.pxBarkDark;
      pb.setPx(cx + dx, py, col);
    }
    // Hand-placed dark bark knot + subtle moss patch along lower trunk
    if (dy === Math.floor(height * 0.24) && halfW >= 2) {
      pb.fillCircle(cx - 1, py, 2, mood.pxOutline);
      pb.setPx(cx, py, mood.pxBarkLight);
    }
    if (dy < height * 0.18 && dy % 3 === 0) {
      pb.setPx(cx - halfW + 1, py, mood.pxMossLight);
    }
  }

  // Jagged splintered crown if brokenTop (for varied broken trees!)
  if (brokenTop) {
    const tipX = baseX + leanX;
    pb.drawLine(tipX - 2, topY, tipX - 5, topY - 8, mood.pxBarkDark);
    pb.drawLine(tipX, topY, tipX + 2, topY - 11, mood.pxBarkRim);
    pb.drawLine(tipX + 2, topY, tipX + 6, topY - 5, mood.pxBarkLight);
  }

  // 3. Individual branching boughs with layered pixel NEEDLE CLUSTERS, snow caps & rim highlights!
  const tiers = brokenTop ? Math.max(3, Math.floor(height / 14)) : Math.max(6, Math.floor(height / 11));
  for (let tier = 0; tier < tiers; tier++) {
    const frac = 0.24 + (tier / tiers) * (brokenTop ? 0.56 : 0.74);
    const by = Math.round(baseY - height * frac);
    const bx = baseX + Math.round(Math.pow(frac, 1.35) * leanX);
    const tierSpan = Math.round(boughSpread * (1 - frac * 0.72) * (0.82 + rng() * 0.36));

    for (const side of [-1, 1]) {
      if (brokenTop && rng() < 0.3) continue; // Missing snapped boughs on weathered/broken tree!
      const len = Math.max(6, Math.round(tierSpan * (side > 0 ? 1.05 : 0.92)));
      const droop = Math.round(len * (0.28 + rng() * 0.14));

      // Woody branch spine visible under the needles
      pb.drawLine(bx, by, bx + side * len, by + droop, mood.pxBarkDark);
      pb.drawLine(bx, by - 1, bx + side * Math.floor(len * 0.7), by + Math.floor(droop * 0.7) - 1, mood.pxBarkMid);

      // Hand-clustered pixel pine needle tufts along the branch!
      const clusters = Math.max(3, Math.floor(len / 5));
      for (let c = 0; c <= clusters; c++) {
        const ct = c / clusters;
        const nx = bx + Math.round(side * len * ct);
        const ny = by + Math.round(droop * ct);
        const cr = 3 + Math.floor((1 - ct * 0.45) * 3.2);

        // Dark needle cluster underside
        for (let dy = -cr + 1; dy <= cr; dy++) {
          for (let dx = -cr; dx <= cr; dx++) {
            if (dx * dx + dy * dy > cr * cr + 1) continue;
            // Jagged needle-tip edge mask
            if (Math.abs(dx) === cr && (dy & 1) === 0) continue;
            let col: RGB = mood.pxNeedleMid;
            if (dy > cr * 0.35) col = mood.pxNeedleDark;
            else if (side > 0 && dx >= cr - 2 && dy <= 0) col = mood.pxNeedleRim; // Moonlit right edge!
            else if (dy < -cr * 0.25) col = mood.pxNeedleLight;
            pb.setPx(nx + dx, ny + dy, col);
          }
        }

        // Crisp layered pixel SNOW PILLOW resting along the top edge of the bough!
        if (c > 0 && c < clusters) {
          for (let dx = -cr + 1; dx <= cr - 1; dx++) {
            const snowY = ny - cr + 1 + (Math.abs(dx) > cr - 2 ? 1 : 0);
            pb.setPx(nx + dx, snowY + 1, mood.pxSnowShadow);
            pb.setPx(nx + dx, snowY, side > 0 ? mood.pxSnowBright : mood.pxSnowMid);
            // Hand-placed bright moonlit highlight pixels on top-right snow crest!
            if (side > 0 && dx >= 0) {
              pb.setPx(nx + dx, snowY - 1, dx === cr - 2 ? mood.pxSnowHighlight : mood.pxSnowBright);
            }
          }
        }
      }
    }
  }
}

function drawDetailedPixelStatue(
  pb: PixelBuffer,
  mood: MoodPalette,
  cx: number,
  baseY: number,
  eyes: PixelEyeAnchor[]
): void {
  // Cracked carved stone plinth with snow top & moss crevices
  pb.fillRect(cx - 18, baseY - 14, 36, 16, mood.pxStoneDark);
  pb.fillRect(cx - 16, baseY - 13, 32, 13, mood.pxStoneMid);
  pb.fillRect(cx + 12, baseY - 13, 5, 13, mood.pxStoneLight);
  pb.fillRect(cx + 16, baseY - 13, 2, 13, mood.pxStoneRim);
  // Plinth top cornice + snow cap
  pb.fillRect(cx - 20, baseY - 17, 40, 3, mood.pxStoneLight);
  pb.fillRect(cx - 19, baseY - 18, 38, 1, mood.pxSnowBright);
  pb.fillRect(cx + 2, baseY - 19, 16, 1, mood.pxSnowHighlight);
  // Moss & crack detail on plinth face
  pb.drawLine(cx - 8, baseY - 13, cx - 5, baseY - 5, mood.pxOutline);
  pb.fillRect(cx - 14, baseY - 4, 5, 3, mood.pxMossDark);
  pb.setPx(cx - 12, baseY - 4, mood.pxMossLight);

  // Cloaked Ancient Frost-Knight Guardian statue body
  const sy = baseY - 18;
  // Layered stone cloak folds (left shadow -> right moonlit carved edges!)
  pb.fillTriangle(cx - 13, sy, cx - 4, sy - 42, cx + 2, sy, mood.pxStoneDark);
  pb.fillTriangle(cx - 4, sy, cx + 1, sy - 44, cx + 11, sy, mood.pxStoneMid);
  pb.fillTriangle(cx + 4, sy, cx + 2, sy - 44, cx + 12, sy, mood.pxStoneLight);
  pb.drawLine(cx + 3, sy - 43, cx + 12, sy, mood.pxStoneRim); // Crisp moonlit rim edge!
  // Carved drapery fold lines
  pb.drawLine(cx - 5, sy - 30, cx - 8, sy - 2, mood.pxOutline);
  pb.drawLine(cx + 2, sy - 28, cx + 4, sy - 2, mood.pxStoneDark);

  // Broad armored stone pauldrons dusted with snow
  pb.fillRect(cx - 12, sy - 38, 24, 7, mood.pxStoneMid);
  pb.fillRect(cx + 4, sy - 38, 8, 7, mood.pxStoneLight);
  pb.fillRect(cx - 11, sy - 39, 22, 2, mood.pxSnowMid);
  pb.fillRect(cx + 2, sy - 40, 10, 2, mood.pxSnowHighlight);

  // Pointed Gothic Hood & Shadowed Visor Cavity
  pb.fillTriangle(cx - 8, sy - 38, cx, sy - 54, cx + 8, sy - 38, mood.pxStoneMid);
  pb.drawLine(cx, sy - 54, cx + 8, sy - 38, mood.pxStoneRim);
  pb.setPx(cx + 1, sy - 53, mood.pxSnowHighlight);
  pb.fillRect(cx - 4, sy - 45, 8, 6, mood.pxOutline); // Dark hood interior
  // Glowing eerie frost-knight eyes!
  pb.setPx(cx - 2, sy - 43, mood.pxCrystalBright);
  pb.setPx(cx + 2, sy - 43, mood.pxCrystalCore);
  eyes.push({ x: cx, y: sy - 43 });

  // Planted chipped stone greatsword gripped in front of statue!
  pb.fillRect(cx - 2, sy - 31, 4, 31, mood.pxStoneDark);
  pb.fillRect(cx, sy - 31, 2, 31, mood.pxStoneRim);
  pb.fillRect(cx - 8, sy - 33, 16, 3, mood.pxStoneLight);
  pb.setPx(cx + 7, sy - 33, mood.pxSnowHighlight);
}

function drawBrokenFenceAndLantern(
  pb: PixelBuffer,
  mood: MoodPalette,
  startX: number,
  baseY: number,
  lanterns: PixelLanternAnchor[]
): void {
  // Left carved weathered stone gate-pillar
  const px = startX;
  pb.fillRect(px - 8, baseY - 46, 16, 48, mood.pxStoneDark);
  pb.fillRect(px - 6, baseY - 45, 11, 46, mood.pxStoneMid);
  pb.fillRect(px + 4, baseY - 45, 4, 46, mood.pxStoneLight);
  pb.fillRect(px + 7, baseY - 45, 1, 46, mood.pxStoneRim);
  // Horizontal stone masonry lines on pillar
  for (let y = baseY - 38; y < baseY; y += 9) {
    pb.drawLine(px - 7, y, px + 5, y, mood.pxOutline);
  }
  // Ornate stone cap + snow pillow
  pb.fillRect(px - 10, baseY - 50, 20, 4, mood.pxStoneLight);
  pb.fillRect(px - 9, baseY - 52, 18, 2, mood.pxSnowBright);
  pb.fillRect(px, baseY - 53, 9, 1, mood.pxSnowHighlight);

  // Curved wrought-iron lantern bracket jutting out from the stone pillar!
  pb.drawLine(px + 8, baseY - 44, px + 22, baseY - 48, mood.pxStoneMid);
  pb.drawLine(px + 8, baseY - 36, px + 18, baseY - 46, mood.pxStoneDark);
  pb.drawLine(px + 22, baseY - 48, px + 22, baseY - 40, mood.pxStoneRim);
  // Detailed pixel lantern housing
  const lx = px + 22;
  const ly = baseY - 35;
  pb.fillRect(lx - 4, ly - 5, 9, 2, mood.pxStoneLight);
  pb.fillRect(lx - 3, ly - 3, 7, 7, mood.pxOutline);
  pb.fillRect(lx - 4, ly + 4, 9, 2, mood.pxStoneMid);
  lanterns.push({ x: lx, y: ly, phase: 1.3 });

  // Broken & bent wrought-iron Gothic fence section stretching right of pillar!
  const railTop = baseY - 26;
  const railBot = baseY - 8;
  pb.fillRect(px + 8, railBot, 54, 2, mood.pxStoneDark);
  pb.fillRect(px + 8, railTop, 36, 2, mood.pxStoneDark); // Snapped top rail!
  for (let i = 0; i < 6; i++) {
    const bx = px + 15 + i * 9;
    const bent = i === 3 ? 4 : i === 4 ? -3 : 0;
    const barH = i === 4 ? 18 : i === 5 ? 24 : 32;
    pb.drawLine(bx, baseY, bx + bent, baseY - barH, mood.pxStoneDark);
    pb.drawLine(bx + 1, baseY, bx + bent + 1, baseY - barH, mood.pxStoneLight);
    if (i !== 4) {
      // Gothic spearhead finial
      pb.fillTriangle(bx + bent - 1, baseY - barH, bx + bent + 1, baseY - barH - 5, bx + bent + 2, baseY - barH, mood.pxStoneRim);
    }
  }
}

function buildPixelForeground(mood: MoodPalette, seed: number): {
  canvas: HTMLCanvasElement;
  lanterns: PixelLanternAnchor[];
  eyes: PixelEyeAnchor[];
  crystals: Array<{ x: number; y: number; phase: number }>;
} {
  const W = 640;
  const H = PIXEL_LOGICAL_H;
  const pb = new PixelBuffer(W, H);
  const lanterns: PixelLanternAnchor[] = [];
  const eyes: PixelEyeAnchor[] = [];
  const crystals: Array<{ x: number; y: number; phase: number }> = [];

  // 1. Varied organic rocky snow-bank ground along bottom (calmer lower dip in center, higher at edges!)
  const groundY = new Int16Array(W);
  for (let x = 0; x < W; x++) {
    const a = (x / W) * Math.PI * 2;
    const edgeRise = Math.cos(a) * 10; // slightly higher at left/right edges, lower calmer middle!
    const bump = Math.sin(a * 4 + 0.7) * 5 + Math.cos(a * 9 - 1.2) * 3;
    groundY[x] = Math.round(244 - edgeRise + bump);
    for (let y = groundY[x]; y < H; y++) {
      const dy = y - groundY[x];
      const rockN = hash2D(x >> 2, y >> 2, seed + 51);
      let col: RGB = mood.pxStoneDark;
      if (dy <= 1) col = mood.pxSnowHighlight;
      else if (dy <= 3) col = mood.pxSnowBright;
      else if (dy <= 5) col = mood.pxSnowMid;
      else if (dy <= 7) col = mood.pxSnowShadow;
      else if (rockN > 0.78) col = mood.pxStoneMid;
      else if (rockN < 0.22) col = mood.pxOutline;
      pb.setPx(x, y, col);
    }
  }

  // 2. FOUR COMPLETELY UNIQUE PIXEL-ART TREES (mixed heights, ages, broken & bent; calmer center!)
  // Tree 1 (x = 56): Towering ancient snow-pine framing far-left edge!
  drawDetailedPixelPine(pb, mood, 56, groundY[56] + 4, 152, -7, 36, seed + 101, false);
  // Tree 2 (x = 152): Medium wind-bent crooked weathered pine leaning inward!
  drawDetailedPixelPine(pb, mood, 152, groundY[152] + 3, 106, 18, 25, seed + 202, true);
  // Tree 3 (x = 344): Low lightning-shattered dead ancient stump + roots (keeps center calm & readable!)
  drawDetailedPixelPine(pb, mood, 344, groundY[344] + 3, 44, -9, 13, seed + 303, true);
  // Tree 4 (x = 578): Tall majestic asymmetrical elder spruce framing right edge!
  drawDetailedPixelPine(pb, mood, 578, groundY[578] + 4, 144, 10, 34, seed + 404, false);

  // 3. Carved Weathered Frost-Knight Guardian Statue (x = 246)
  drawDetailedPixelStatue(pb, mood, 246, groundY[246] + 2, eyes);

  // 4. Ornate Broken Wrought-Iron Fence & Flickering Lantern Gate-Pillar (x = 448)
  drawBrokenFenceAndLantern(pb, mood, 448, groundY[448] + 2, lanterns);

  // 5. Detailed Faceted Foreground Rocks, Moss Tufts & Glowing Glacier Crystal Clusters!
  const drawCrystalCluster = (cx: number, by: number, phase: number) => {
    for (const [dx, h, lean] of [
      [-6, 13, -3],
      [0, 20, 1],
      [6, 11, 4],
    ]) {
      pb.fillTriangle(cx + dx - 3, by, cx + dx + lean, by - h, cx + dx, by, mood.pxCrystalDark);
      pb.fillTriangle(cx + dx, by, cx + dx + lean, by - h, cx + dx + 3, by, mood.pxCrystalBright);
      pb.drawLine(cx + dx + lean, by - h, cx + dx + 1, by, mood.pxCrystalCore);
    }
    crystals.push({ x: cx, y: by - 10, phase });
  };
  drawCrystalCluster(368, groundY[368] + 2, 0.6);
  drawCrystalCluster(112, groundY[112] + 3, 2.4);

  // Detailed foreground boulders with snow caps & moss tucked between props
  for (const [rx, rw, rh] of [
    [198, 24, 14],
    [314, 28, 16],
    [522, 26, 15],
  ]) {
    const ry = groundY[rx] + 3;
    for (let dy = -rh; dy <= 2; dy++) {
      const half = Math.round(rw * 0.5 * Math.sqrt(Math.max(0, 1 - (dy / rh) * (dy / rh))));
      for (let dx = -half; dx <= half; dx++) {
        let col: RGB = mood.pxStoneMid;
        if (dy < -rh + 3) col = dx > 0 ? mood.pxSnowHighlight : mood.pxSnowBright;
        else if (dy < -rh + 5) col = mood.pxSnowMid;
        else if (dx >= half - 2) col = mood.pxStoneRim;
        else if (dx <= -half + 3) col = mood.pxStoneDark;
        else if (dy > -4 && ((dx + dy) & 3) === 0) col = mood.pxMossLight;
        pb.setPx(rx + dx, ry + dy, col);
      }
    }
  }

  // Apply crisp dark 1px SotN outline around ALL foreground pixel art!
  pb.applyDarkOutline(mood.pxOutline);

  return { canvas: pb.commit(), lanterns, eyes, crystals };
}

function buildDitheredLowFog(mood: MoodPalette, seed: number): HTMLCanvasElement {
  const pb = new PixelBuffer(384, 72);
  const ramp: readonly RGB[] = [mood.pxMistDeep, mood.pxMistMid];
  for (let y = 0; y < 72; y++) {
    const vEnv = Math.sin((y / 71) * Math.PI);
    for (let x = 0; x < 384; x++) {
      const n = fbmTileable((x / 384) * 6, y * 0.055, 6, seed, 3);
      const dens = (n - 0.36) * 1.9 * vEnv;
      if (dens > 0.06 && pb.bayerAlpha(x, y, Math.min(0.8, dens))) {
        pb.setPx(x, y, pb.bayerPick(x, y, ramp, n), 138, false);
      }
    }
  }
  return pb.commit();
}

// Optional subtle blurred close-foreground (1.08 parallax) pine tips at very bottom edges only!
function buildBlurredCloseForeground(mood: MoodPalette): HTMLCanvasElement {
  const { canvas, ctx } = makeCanvas(960, 180);
  // Only sparse dark bokeh bough tips hugging bottom corners so middle stays 100% open!
  ctx.fillStyle = mood.inkColor;
  ctx.globalAlpha = 0.55;
  for (const bx of [84, 860]) {
    for (let i = 0; i < 6; i++) {
      const cx = bx + (i - 2.5) * 28;
      const cy = 166 - Math.sin((i / 5) * Math.PI) * 34;
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 44);
      g.addColorStop(0, 'rgba(3, 6, 14, 0.72)');
      g.addColorStop(0.55, 'rgba(5, 10, 22, 0.36)');
      g.addColorStop(1, 'rgba(5, 10, 22, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, 44, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  return canvas;
}

// ============================================================================
// LAZY PER-MOOD PRE-BAKED LAYER CACHE
// ============================================================================

interface MixedMediaLayerSet {
  mood: MoodPalette;
  // Band 1: Hand-Painted
  skyCanvas: HTMLCanvasElement;
  moonCanvas: HTMLCanvasElement;
  cloudsCanvas: HTMLCanvasElement;
  farMountainsCanvas: HTMLCanvasElement;
  // Band 2: Ink Illustration
  mainLandmarkCanvas: HTMLCanvasElement;
  landmarkWindows: GlowWindowAnchor[];
  midArchCanvas: HTMLCanvasElement;
  midLanterns: LanternAnchor[];
  // Band 3: Detailed Pixel Art
  lowFogCanvas: HTMLCanvasElement;
  nearPixelCanvas: HTMLCanvasElement;
  nearLanterns: PixelLanternAnchor[];
  nearEyes: PixelEyeAnchor[];
  nearCrystals: Array<{ x: number; y: number; phase: number }>;
  // Optional subtle blurred close foreground
  closeBokehCanvas: HTMLCanvasElement;
}

const mixedCache = new Map<FrostVisualStyle, MixedMediaLayerSet>();

function getMixedMediaLayers(style: FrostVisualStyle): MixedMediaLayerSet {
  const cached = mixedCache.get(style);
  if (cached) return cached;

  const mood = MOODS[style];
  const seed = style === 'moonlit_gothic' ? 101 : style === 'crimson_eclipse' ? 202 : 303;

  const skyCanvas = buildPaintedSky(mood, seed + 1);
  const moonCanvas = buildPaintedMoon(mood);
  const cloudsCanvas = buildPaintedClouds(mood, seed + 17);
  const farMountainsCanvas = buildPaintedFarMountains(mood, seed + 33);
  const { canvas: mainLandmarkCanvas, windows: landmarkWindows } = buildInkMainLandmark(mood, seed + 51);
  const { canvas: midArchCanvas, lanterns: midLanterns } = buildInkMidArchitecture(mood, seed + 73);
  const lowFogCanvas = buildDitheredLowFog(mood, seed + 91);
  const {
    canvas: nearPixelCanvas,
    lanterns: nearLanterns,
    eyes: nearEyes,
    crystals: nearCrystals,
  } = buildPixelForeground(mood, seed + 113);
  const closeBokehCanvas = buildBlurredCloseForeground(mood);

  const built: MixedMediaLayerSet = {
    mood,
    skyCanvas,
    moonCanvas,
    cloudsCanvas,
    farMountainsCanvas,
    mainLandmarkCanvas,
    landmarkWindows,
    midArchCanvas,
    midLanterns,
    lowFogCanvas,
    nearPixelCanvas,
    nearLanterns,
    nearEyes,
    nearCrystals,
    closeBokehCanvas,
  };
  mixedCache.set(style, built);
  return built;
}

// ============================================================================
// TILE HELPERS & CHEAP LIVE ANIMATIONS (FLAMES, HALOS, BIRDS, SNOW)
// ============================================================================

function drawSmoothTiled(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  scrollPx: number,
  viewportW: number,
  viewportH: number,
  destY = 0
): void {
  const scale = viewportH / canvas.height;
  const tileW = canvas.width * scale;
  const rawOff = -(scrollPx % tileW);
  const startX = rawOff > 0 ? rawOff - tileW : rawOff;
  ctx.imageSmoothingEnabled = true;
  for (let x = startX; x < viewportW + tileW; x += tileW) {
    ctx.drawImage(canvas, x, destY, tileW + 1, viewportH);
  }
}

function drawPixelBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  px: number,
  frame: number,
  bodyCol: string,
  rimCol: string
): void {
  const bx = Math.round(x);
  const by = Math.round(y);
  ctx.fillStyle = bodyCol;
  ctx.fillRect(bx - px, by, px * 2, px * 2);
  if (frame === 0) {
    ctx.fillRect(bx - px * 4, by - px * 2, px * 3, px);
    ctx.fillRect(bx + px, by - px * 2, px * 3, px);
    ctx.fillRect(bx - px * 5, by - px * 3, px * 2, px);
    ctx.fillRect(bx + px * 3, by - px * 3, px * 2, px);
  } else if (frame === 1 || frame === 3) {
    ctx.fillRect(bx - px * 5, by, px * 4, px);
    ctx.fillRect(bx + px, by, px * 4, px);
  } else {
    ctx.fillRect(bx - px * 4, by + px, px * 3, px);
    ctx.fillRect(bx + px, by + px, px * 3, px);
    ctx.fillRect(bx - px * 5, by + px * 2, px * 2, px);
    ctx.fillRect(bx + px * 3, by + px * 2, px * 2, px);
  }
  ctx.fillStyle = rimCol;
  ctx.fillRect(bx + px, by - (frame === 0 ? px * 2 : 0), px, px);
}

// ============================================================================
// MAIN RENDERER — EXACT PARALLAX BANDS FROM PROMPT V3
//   sky (0.01) -> moon -> clouds (0.03) -> far mountains (0.06) -> far mist
//   -> main ink landmark (0.12) -> mid fog -> mid ink architecture (0.25)
//   -> low dithered fog -> near integer-scaled pixel art (0.60)
//   -> multi-depth pixel particles & creatures -> subtle blurred close (1.08)
// ============================================================================

export function drawFrostwardenParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number,
  frostStyle: FrostVisualStyle = 'moonlit_gothic'
): void {
  const L = getMixedMediaLayers(frostStyle);
  const mood = L.mood;

  ctx.save();

  // ── BAND 1: HAND-PAINTED FAR BACKGROUND (SMOOTH FULL-RES, NO PIXELS!) ──
  // 1A. Hand-Painted Sky (0.01)
  drawSmoothTiled(ctx, L.skyCanvas, camX * 0.01, viewportW, viewportH, 0);

  // 1B. Single Main Light Source — Hand-Painted Glacial Moon (upper-right!)
  const moonScale = viewportH / PAINT_H;
  const moonDrawSize = L.moonCanvas.width * moonScale * (stage.isBigBossRoom ? 1.12 : 1.0);
  const moonX = stage.isBigBossRoom
    ? viewportW * 0.56
    : viewportW * 0.72 - (camX / Math.max(1, stage.worldWidth)) * 50;
  const moonY = viewportH * 0.22;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(
    L.moonCanvas,
    moonX - moonDrawSize * 0.5,
    moonY - moonDrawSize * 0.5,
    moonDrawSize,
    moonDrawSize
  );

  // 1C. Hand-Painted Drifting Clouds (0.03 + gentle wind drift)
  drawSmoothTiled(ctx, L.cloudsCanvas, camX * 0.03 + time * 8.5, viewportW, viewportH, 0);

  // 1D. Hand-Painted Atmospheric-Perspective Far Mountains (0.06)
  drawSmoothTiled(ctx, L.farMountainsCanvas, camX * 0.06, viewportW, viewportH, 0);

  // 1E. Far Mist Veil separating Far Mountains (0.06) from Ink Landmark (0.12)
  const farFogGrad = ctx.createLinearGradient(0, viewportH * 0.42, 0, viewportH * 0.88);
  farFogGrad.addColorStop(0, 'rgba(0,0,0,0)');
  farFogGrad.addColorStop(0.55, mood.fogFar);
  farFogGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = farFogGrad;
  ctx.fillRect(0, viewportH * 0.42, viewportW, viewportH * 0.46);

  // ── BAND 2: INK ILLUSTRATION STRUCTURES (CRISP COPPERPLATE ENGRAVING!) ──
  // 2A. Main Focal Landmark — Sovereign Frostwarden Spire-Cathedral (0.12)
  const inkScale = viewportH / INK_H;
  const landTileW = L.mainLandmarkCanvas.width * inkScale;
  const landScroll = camX * 0.12;
  const landOff = -(landScroll % landTileW);
  const landStartX = landOff > 0 ? landOff - landTileW : landOff;
  ctx.imageSmoothingEnabled = true;
  for (let x = landStartX; x < viewportW + landTileW; x += landTileW) {
    ctx.drawImage(L.mainLandmarkCanvas, x, 0, landTileW + 1, viewportH);

    // Soft glowing window & rose-window bloom halos (cheap live flicker!)
    for (let i = 0; i < L.landmarkWindows.length; i++) {
      const w = L.landmarkWindows[i];
      const wx = x + w.x * inkScale;
      if (wx < -60 || wx > viewportW + 60) continue;
      const wy = w.y * inkScale;
      const pulse = 0.72 + Math.sin(time * 3.4 + w.phase) * 0.24;
      const rad = (w.isRose ? 46 : 18) * inkScale * pulse;
      const g = ctx.createRadialGradient(wx, wy, 1, wx, wy, rad);
      g.addColorStop(0, mood.winBloomRgba);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(wx, wy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Far-depth pixel birds (tiny snow-owls/ravens gliding across the citadel sky!)
  ctx.imageSmoothingEnabled = false;
  for (let b = 0; b < 4; b++) {
    const cw = viewportW + 180;
    const rawX = (b * 283 - time * (26 + (b % 3) * 8) - camX * 0.15) % cw;
    const bx = (rawX < 0 ? rawX + cw : rawX) - 90;
    const by = viewportH * (0.18 + (b % 3) * 0.08) + Math.sin(time * 2.5 + b * 2) * 10;
    drawPixelBird(ctx, bx, by, 2, Math.floor(time * 7 + b) % 4, '#08101e', mood.moonEdge);
  }

  // 2B. Mid Fog Band separating Main Landmark (0.12) from Mid Architecture (0.25)
  ctx.imageSmoothingEnabled = true;
  const midFogGrad = ctx.createLinearGradient(0, viewportH * 0.52, 0, viewportH * 0.96);
  midFogGrad.addColorStop(0, 'rgba(0,0,0,0)');
  midFogGrad.addColorStop(0.5, mood.fogMid);
  midFogGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = midFogGrad;
  ctx.fillRect(0, viewportH * 0.52, viewportW, viewportH * 0.44);

  // 2C. Mid Architecture — Ink-Illustrated Ruined Gothic Viaduct & Lanterns (0.25)
  const midTileW = L.midArchCanvas.width * inkScale;
  const midScroll = camX * 0.25;
  const midOff = -(midScroll % midTileW);
  const midStartX = midOff > 0 ? midOff - midTileW : midOff;
  for (let x = midStartX; x < viewportW + midTileW; x += midTileW) {
    ctx.drawImage(L.midArchCanvas, x, 0, midTileW + 1, viewportH);

    // Live warm lantern bloom halos & flickering core on viaduct bridge lanterns
    for (let i = 0; i < L.midLanterns.length; i++) {
      const ln = L.midLanterns[i];
      const lx = x + ln.x * inkScale;
      if (lx < -80 || lx > viewportW + 80) continue;
      const ly = ln.y * inkScale;
      const flick = 0.8 + Math.sin(time * 8.5 + ln.phase) * 0.18;
      const rad = 42 * inkScale * flick;
      const g = ctx.createRadialGradient(lx, ly, 2, lx, ly, rad);
      g.addColorStop(0, mood.winBloomRgba);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lx, ly, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ── BAND 3: DETAILED PIXEL ART (INTEGER NEAREST-NEIGHBOUR SCALING!) ──
  ctx.imageSmoothingEnabled = false;
  const intScale = Math.max(2, Math.round(viewportH / PIXEL_LOGICAL_H));

  // 3A. Low Dithered Pixel Fog Band separating Mid Ink (0.25) from Near Pixel Art (0.60)
  const fogTileW = L.lowFogCanvas.width * intScale;
  const fogTileH = L.lowFogCanvas.height * intScale;
  const fogScroll = (camX * 0.38 + time * 26) % fogTileW;
  const fogStartX = Math.floor(fogScroll > 0 ? -fogScroll : -fogScroll - fogTileW);
  const fogDestY = Math.round(viewportH - fogTileH * 1.15);
  for (let x = fogStartX; x < viewportW + fogTileW; x += fogTileW) {
    ctx.drawImage(L.lowFogCanvas, x, fogDestY, fogTileW, fogTileH);
  }

  // Mid-depth drifting pixel snowflakes behind foreground trees
  for (let i = 0; i < 24; i++) {
    const cw = viewportW + 60;
    const ch = viewportH + 40;
    const sx = (((i * 149 - time * (22 + (i % 3) * 8) - camX * 0.36) % cw) + cw) % cw - 30;
    const sy = (((i * 83 + time * (16 + (i % 3) * 6) + Math.sin(time * 1.8 + i) * 10) % ch) + ch) % ch - 20;
    ctx.fillStyle = 'rgba(214, 236, 252, 0.52)';
    ctx.fillRect(Math.round(sx), Math.round(sy), intScale, intScale);
  }

  // 3B. Near Foreground Detailed SotN Pixel Art (0.60 parallax, strict integer scale!)
  const pxTileW = L.nearPixelCanvas.width * intScale;
  const pxTileH = L.nearPixelCanvas.height * intScale;
  const pxDestY = viewportH - pxTileH; // Anchored cleanly to bottom of viewport!
  const pxScroll = camX * 0.6;
  const pxOff = -(pxScroll % pxTileW);
  const pxStartX = Math.floor(pxOff > 0 ? pxOff - pxTileW : pxOff);

  for (let x = pxStartX; x < viewportW + pxTileW; x += pxTileW) {
    ctx.drawImage(L.nearPixelCanvas, x, pxDestY, pxTileW, pxTileH);

    // Live flickering pixel lantern flames + soft bloom halos!
    for (const ln of L.nearLanterns) {
      const lx = x + ln.x * intScale;
      if (lx < -90 || lx > viewportW + 90) continue;
      const ly = pxDestY + ln.y * intScale;
      const flick = Math.sin(time * 12.5 + ln.phase) > 0 ? 1 : 0;

      // Soft bloom halo around the pixel lantern
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      const br = intScale * (20 + flick * 3);
      const bg = ctx.createRadialGradient(lx, ly, intScale, lx, ly, br);
      bg.addColorStop(0, mood.flameBloom);
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(lx, ly, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.imageSmoothingEnabled = false;

      // Crisp pixel flame inside the wrought-iron lantern
      ctx.fillStyle = mood.flameOuter;
      ctx.fillRect(lx - intScale * 2, ly - intScale * (2 + flick), intScale * 4, intScale * (4 + flick));
      ctx.fillStyle = mood.flameMid;
      ctx.fillRect(lx - intScale, ly - intScale * (2 + flick), intScale * 2, intScale * (3 + flick));
      ctx.fillStyle = mood.flameCore;
      ctx.fillRect(lx - intScale, ly - intScale, intScale * 2, intScale * 2);
    }

    // Soft eerie cyan bloom around the Frost-Knight Statue's glowing eyes!
    for (const ey of L.nearEyes) {
      const ex = x + ey.x * intScale;
      if (ex < -60 || ex > viewportW + 60) continue;
      const eyY = pxDestY + ey.y * intScale;
      const pulse = 0.7 + Math.sin(time * 3.8) * 0.25;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      const eg = ctx.createRadialGradient(ex, eyY, 1, ex, eyY, intScale * 12 * pulse);
      eg.addColorStop(0, mood.eyeBloom);
      eg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(ex, eyY, intScale * 12 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    }

    // Soft crystalline bloom halos around foreground glacier crystal clusters!
    for (const cr of L.nearCrystals) {
      const cx = x + cr.x * intScale;
      if (cx < -70 || cx > viewportW + 70) continue;
      const cy = pxDestY + cr.y * intScale;
      const pulse = 0.72 + Math.sin(time * 2.9 + cr.phase) * 0.24;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      const cg = ctx.createRadialGradient(cx, cy, 1, cx, cy, intScale * 16 * pulse);
      cg.addColorStop(0, mood.eyeBloom);
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, intScale * 16 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    }
  }

  // 3C. Near-depth crisp pixel snowflakes & rising lantern spark motes
  for (let i = 0; i < 22; i++) {
    const cw = viewportW + 80;
    const ch = viewportH + 40;
    const sx = (((i * 127 - time * (46 + (i % 4) * 11) - camX * 0.72) % cw) + cw) % cw - 40;
    const sy = (((i * 67 + time * (28 + (i % 3) * 8) + Math.sin(time * 2.2 + i) * 12) % ch) + ch) % ch - 20;
    ctx.fillStyle = i % 5 === 0 ? mood.eyeGlow : 'rgba(236, 248, 255, 0.82)';
    const sz = i % 3 === 0 ? intScale : Math.max(2, Math.floor(intScale * 0.7));
    ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
  }

  // 3D. Optional Subtle Blurred Close Foreground (1.08 parallax, bottom edges only!)
  ctx.imageSmoothingEnabled = true;
  const bokehW = L.closeBokehCanvas.width * (viewportH / 720);
  const bokehH = L.closeBokehCanvas.height * (viewportH / 720);
  const bOff = -((camX * 1.08) % bokehW);
  const bStartX = bOff > 0 ? bOff - bokehW : bOff;
  for (let x = bStartX; x < viewportW + bokehW; x += bokehW) {
    ctx.drawImage(L.closeBokehCanvas, x, viewportH - bokehH, bokehW + 1, bokehH);
  }

  ctx.restore();
}

// ============================================================================
// OPEN WORLD-SPACE FRAMING FOR CLASSIC FROSTWARDEN CITADEL (95% UNOBSTRUCTED!)
// ============================================================================

export function drawFrostwardenArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  _time: number,
  frostStyle: FrostVisualStyle = 'moonlit_gothic'
): void {
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;
  const mood = MOODS[frostStyle];

  ctx.save();
  // Slim dark upper cornice rail only (keeps middle & sky wide open so the background shines!)
  ctx.fillStyle = mood.inkColor;
  ctx.fillRect(0, 0, worldW, 24);
  ctx.fillStyle = mood.washShadow;
  ctx.fillRect(0, 24, worldW, 4);
  ctx.fillStyle = mood.washLit;
  ctx.fillRect(0, 28, worldW, 2);

  // Subterranean dark ice-vault fill only when a room extends below floorY
  if (worldH > floorY + 110) {
    ctx.fillStyle = mood.washDeep;
    ctx.fillRect(0, floorY + 14, worldW, worldH - (floorY + 14));
  }
  ctx.restore();
}

// ============================================================================
// FROSTWARDEN SPIRE · GLACIAL ABYSS — STAGE LANDMARKS & 2-TIER CUTAWAY UNDERWORLD
// ============================================================================

export function drawFrostwardenAbyssArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number,
  frostStyle: FrostVisualStyle = 'moonlit_gothic'
): void {
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;
  const room = stage.roomNumber ?? 1;
  const mood = MOODS[frostStyle];
  const isEclipse = frostStyle === 'crimson_eclipse';
  const isAstral = frostStyle === 'astral_cathedral';

  const auroraMain = isEclipse ? '#fb7185' : isAstral ? '#5eead4' : '#38bdf8';
  const auroraAlt = isEclipse ? '#fbbf24' : isAstral ? '#fde047' : '#34d399';
  const iceRim = isEclipse ? 'rgba(254, 205, 211, 0.36)' : isAstral ? 'rgba(209, 250, 229, 0.38)' : 'rgba(186, 230, 253, 0.36)';

  ctx.save();

  // ── 1. SLIM UPPER GOTHIC CORNICE & HANGING EAVE ICICLES ──
  ctx.fillStyle = mood.inkColor;
  ctx.fillRect(0, 0, worldW, 22);
  ctx.fillStyle = mood.washShadow;
  ctx.fillRect(0, 22, worldW, 4);
  ctx.fillStyle = mood.washLit;
  ctx.fillRect(0, 26, worldW, 2);

  // Subtle hanging icicles along the upper cornice
  ctx.fillStyle = iceRim;
  for (let ix = 28; ix < worldW - 20; ix += 64) {
    const ilen = 10 + ((ix * 13) % 18);
    ctx.beginPath();
    ctx.moveTo(ix - 3, 28);
    ctx.lineTo(ix + 3, 28);
    ctx.lineTo(ix, 28 + ilen);
    ctx.closePath();
    ctx.fill();
  }

  // ── 2. STAGE-UNIQUE SUBTLE UPPER LANDMARKS (KEEPS PANORAMA WIDE OPEN!) ──
  if (room === 1) {
    // Stage 1 · Aurora Outer Ramparts: Wind-whipped Frostwarden Standards & Watch-Lantern Posts
    for (let x = 420; x < worldW - 320; x += 680) {
      const sway = Math.sin(time * 2.4 + x * 0.01) * 14;
      // Tall dark iron pike standard
      ctx.strokeStyle = 'rgba(8, 16, 30, 0.62)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, floorY);
      ctx.lineTo(x, floorY - 235);
      ctx.stroke();
      // Crossbar
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x - 16, floorY - 215);
      ctx.lineTo(x + 16, floorY - 215);
      ctx.stroke();
      // Tattered swaying banner
      ctx.fillStyle = isEclipse ? 'rgba(136, 19, 55, 0.42)' : isAstral ? 'rgba(17, 94, 89, 0.42)' : 'rgba(23, 56, 98, 0.44)';
      ctx.beginPath();
      ctx.moveTo(x - 13, floorY - 214);
      ctx.lineTo(x + 13, floorY - 214);
      ctx.quadraticCurveTo(x + 15 + sway * 0.6, floorY - 155, x + 10 + sway, floorY - 102);
      ctx.lineTo(x + sway * 0.8, floorY - 122);
      ctx.lineTo(x - 10 + sway, floorY - 106);
      ctx.quadraticCurveTo(x - 12 + sway * 0.5, floorY - 158, x - 13, floorY - 214);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = iceRim;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  } else if (room === 2) {
    // Stage 2 · Permafrost Bell-Tower: Monumental Swinging Frosted Bronze Cathedral Bells & Ropes
    const bellXs = [780, 1680, 2580, 3440];
    for (let i = 0; i < bellXs.length; i++) {
      const bx = bellXs[i];
      if (bx > worldW - 220) continue;
      const swing = Math.sin(time * 1.15 + i * 1.6) * 0.14;
      const anchorY = 30;
      const bellY = 175 + (i % 2) * 58;

      // Vertical hemp/frost bell-rope descending down the shaft
      ctx.strokeStyle = 'rgba(148, 178, 206, 0.24)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx + 26, anchorY);
      ctx.lineTo(bx + 26, floorY - 40);
      ctx.stroke();

      // Swinging gothic bronze bell
      ctx.save();
      ctx.translate(bx, anchorY);
      ctx.rotate(swing);
      ctx.strokeStyle = 'rgba(12, 22, 38, 0.65)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, bellY - anchorY);
      ctx.stroke();

      const by = bellY - anchorY;
      ctx.fillStyle = isEclipse ? 'rgba(66, 22, 42, 0.66)' : isAstral ? 'rgba(30, 68, 72, 0.66)' : 'rgba(26, 46, 74, 0.66)';
      ctx.beginPath();
      ctx.moveTo(-18, by);
      ctx.quadraticCurveTo(-24, by + 34, -38, by + 62);
      ctx.lineTo(38, by + 62);
      ctx.quadraticCurveTo(24, by + 34, 18, by);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = iceRim;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Frosted snow lip & glowing rim
      ctx.fillStyle = mood.washSnow;
      ctx.globalAlpha = 0.45;
      ctx.fillRect(-35, by + 56, 70, 5);
      // Clapper
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = auroraAlt;
      ctx.beginPath();
      ctx.arc(Math.sin(time * 1.15 + i * 1.6) * 10, by + 66, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (room === 3) {
    // Stage 3 · Frozen Battlement Bridges: Soaring Frost-Laced Viaduct Arch Ribs & Chasm Chains
    for (let x = 520; x < worldW - 420; x += 760) {
      ctx.strokeStyle = 'rgba(14, 28, 48, 0.42)';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(x - 190, floorY);
      ctx.quadraticCurveTo(x, floorY - 310, x + 190, floorY);
      ctx.stroke();
      ctx.strokeStyle = iceRim;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x - 184, floorY);
      ctx.quadraticCurveTo(x, floorY - 302, x + 184, floorY);
      ctx.stroke();
    }
  } else if (room === 4) {
    // Stage 4 · Hall of Frozen Kings: Tall Frosted Sovereign Statues in Gothic Niches & Rose Tracery
    for (let x = 560; x < worldW - 500; x += 640) {
      // Pointed gothic niche silhouette
      ctx.fillStyle = 'rgba(9, 18, 34, 0.36)';
      ctx.beginPath();
      ctx.moveTo(x - 42, floorY);
      ctx.lineTo(x - 42, floorY - 210);
      ctx.quadraticCurveTo(x - 42, floorY - 265, x, floorY - 285);
      ctx.quadraticCurveTo(x + 42, floorY - 265, x + 42, floorY - 210);
      ctx.lineTo(x + 42, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = iceRim;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Sovereign Ice-King statue silhouette with greatsword
      ctx.fillStyle = 'rgba(130, 174, 212, 0.22)';
      ctx.beginPath();
      ctx.arc(x, floorY - 212, 13, 0, Math.PI * 2); // crowned helm
      ctx.fill();
      ctx.fillRect(x - 18, floorY - 196, 36, 98); // mantle & cuirass
      ctx.fillRect(x - 24, floorY - 98, 48, 98); // pedestal base
      // Vertical greatsword silhouette
      ctx.fillStyle = 'rgba(224, 242, 254, 0.28)';
      ctx.fillRect(x - 3, floorY - 184, 6, 134);
      ctx.fillRect(x - 15, floorY - 160, 30, 5);
    }
  } else {
    // Stage 5 · Summit of Frostwarden Citadel: Grand Borealis Cathedral Rib-Vault Wings & Aurora Spires
    for (const sx of [210, worldW - 210]) {
      const dir = sx < worldW * 0.5 ? 1 : -1;
      ctx.strokeStyle = 'rgba(12, 24, 44, 0.52)';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(sx, floorY);
      ctx.quadraticCurveTo(sx + dir * 40, floorY - 520, sx + dir * 290, 60);
      ctx.stroke();
      ctx.strokeStyle = iceRim;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx + dir * 7, floorY);
      ctx.quadraticCurveTo(sx + dir * 46, floorY - 515, sx + dir * 294, 64);
      ctx.stroke();
    }
    // Soft glowing Borealis Rose-Wheel Halo high behind the Sovereign Summit
    const rcx = worldW * 0.5;
    const rcy = 340;
    const pulse = 0.65 + Math.sin(time * 2.1) * 0.2;
    const roseG = ctx.createRadialGradient(rcx, rcy, 12, rcx, rcy, 210);
    roseG.addColorStop(0, isEclipse ? `rgba(244, 63, 94, ${0.18 * pulse})` : isAstral ? `rgba(94, 234, 212, ${0.18 * pulse})` : `rgba(56, 189, 248, ${0.18 * pulse})`);
    roseG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = roseG;
    ctx.beginPath();
    ctx.arc(rcx, rcy, 210, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(rcx, rcy);
    ctx.rotate(time * 0.08);
    ctx.strokeStyle = iceRim;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 124, 0, Math.PI * 2);
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    for (let s = 0; s < 12; s++) {
      const a = (s / 12) * Math.PI * 2;
      ctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
      ctx.lineTo(Math.cos(a) * 124, Math.sin(a) * 124);
    }
    ctx.stroke();
    ctx.restore();
  }

  // ── 3. 2-TIER CUTAWAY SUB-GLACIER ICE-CATACOMB & ABYSSAL FISSURE UNDERWORLD ──
  if (worldH > floorY + 110) {
    const subTop = floorY + 14;
    const subH = worldH - subTop;
    const tier2Y = floorY + 345;

    // Deep stratified permafrost cavern gradient
    const subGrad = ctx.createLinearGradient(0, subTop, 0, worldH);
    subGrad.addColorStop(0, mood.washDeep);
    subGrad.addColorStop(0.36, isEclipse ? '#190615' : isAstral ? '#071b22' : '#081529');
    subGrad.addColorStop(0.76, isEclipse ? '#0f030d' : isAstral ? '#041218' : '#050d1c');
    subGrad.addColorStop(1, isEclipse ? '#2c081a' : isAstral ? '#0a2f36' : '#0b2544');
    ctx.fillStyle = subGrad;
    ctx.fillRect(0, subTop, worldW, subH);

    // Tier 1: Sub-Glacier Vaulted Gothic Crypt Bays (floorY + 14 .. tier2Y)
    const bayW = 280;
    for (let bx = 0; bx < worldW; bx += bayW) {
      const cx = bx + bayW * 0.5;
      // Pointed crypt arch recess
      ctx.fillStyle = 'rgba(2, 6, 14, 0.42)';
      ctx.beginPath();
      ctx.moveTo(bx + 26, tier2Y);
      ctx.lineTo(bx + 26, subTop + 96);
      ctx.quadraticCurveTo(bx + 26, subTop + 34, cx, subTop + 18);
      ctx.quadraticCurveTo(bx + bayW - 26, subTop + 34, bx + bayW - 26, subTop + 96);
      ctx.lineTo(bx + bayW - 26, tier2Y);
      ctx.closePath();
      ctx.fill();

      // Engraved gothic vault rib
      ctx.strokeStyle = iceRim;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Embedded frost-iron tomb grate in alternating bays
      if (((bx / bayW) | 0) % 2 === 0) {
        ctx.strokeStyle = 'rgba(148, 184, 214, 0.16)';
        ctx.lineWidth = 2;
        for (let gx = cx - 44; gx <= cx + 44; gx += 18) {
          ctx.beginPath();
          ctx.moveTo(gx, subTop + 90);
          ctx.lineTo(gx, subTop + 215);
          ctx.stroke();
        }
      }

      // Warm flickering crypt sconce between bays
      const sx = bx + 12;
      const sy = subTop + 122;
      const flick = 0.78 + Math.sin(time * 9.2 + bx * 0.03) * 0.2;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 68 * flick);
      sg.addColorStop(0, mood.winBloomRgba);
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, 68 * flick, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = mood.winGlowCore;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Horizontal permafrost geological seam separating Tier 1 Crypt from Tier 2 Abyssal Fissure
    if (worldH > tier2Y + 80) {
      ctx.fillStyle = mood.inkColor;
      ctx.fillRect(0, tier2Y - 8, worldW, 14);
      ctx.fillStyle = auroraMain;
      ctx.globalAlpha = 0.26;
      ctx.fillRect(0, tier2Y + 4, worldW, 3);
      ctx.globalAlpha = 1;

      // Colossal translucent glacier stalactites hanging from Tier 2 ceiling
      for (let x = 36; x < worldW - 24; x += 88) {
        const len = 46 + ((x * 29) % 86);
        const halfW = 10 + ((x * 7) % 14);
        const stG = ctx.createLinearGradient(x, tier2Y + 6, x, tier2Y + 6 + len);
        stG.addColorStop(0, isEclipse ? 'rgba(92, 24, 52, 0.65)' : isAstral ? 'rgba(20, 78, 86, 0.65)' : 'rgba(22, 62, 104, 0.65)');
        stG.addColorStop(1, isEclipse ? 'rgba(251, 113, 133, 0.28)' : isAstral ? 'rgba(94, 234, 212, 0.30)' : 'rgba(125, 211, 252, 0.30)');
        ctx.fillStyle = stG;
        ctx.beginPath();
        ctx.moveTo(x - halfW, tier2Y + 6);
        ctx.lineTo(x + halfW, tier2Y + 6);
        ctx.lineTo(x, tier2Y + 6 + len);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = iceRim;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Glowing subterranean aurora-ice fissure veins & bottom rift pool luminescence
      const abyssGlow = ctx.createLinearGradient(0, worldH - 180, 0, worldH);
      abyssGlow.addColorStop(0, 'rgba(0,0,0,0)');
      abyssGlow.addColorStop(0.65, isEclipse ? 'rgba(225, 29, 72, 0.16)' : isAstral ? 'rgba(20, 184, 166, 0.16)' : 'rgba(14, 165, 233, 0.18)');
      abyssGlow.addColorStop(1, isEclipse ? 'rgba(251, 191, 36, 0.26)' : isAstral ? 'rgba(253, 224, 71, 0.24)' : 'rgba(52, 211, 153, 0.26)');
      ctx.fillStyle = abyssGlow;
      ctx.fillRect(0, worldH - 180, worldW, 180);

      // Shimmering crystalline ice stalagmites rising from the fissure abyss
      for (let x = 70; x < worldW - 40; x += 116) {
        const sh = 52 + ((x * 19) % 74);
        const sw = 14 + ((x * 5) % 14);
        ctx.fillStyle = isEclipse ? 'rgba(72, 16, 40, 0.56)' : isAstral ? 'rgba(14, 62, 68, 0.56)' : 'rgba(16, 46, 82, 0.56)';
        ctx.beginPath();
        ctx.moveTo(x - sw, worldH);
        ctx.lineTo(x, worldH - sh);
        ctx.lineTo(x + sw, worldH);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = auroraAlt;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }

  ctx.restore();
}

// ============================================================================
// CLOSE PARALLAX FOREGROUND DEPTH LAYER (OVERHEAD ICICLES, CORNER IRON & MOTES)
// Strictly frames the outer top/bottom screen perimeter — keeps center 100% clear!
// ============================================================================

export function drawFrostwardenForeground(
  ctx: CanvasRenderingContext2D,
  _stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number,
  frostStyle: FrostVisualStyle = 'moonlit_gothic'
): void {
  const mood = MOODS[frostStyle];
  const isEclipse = frostStyle === 'crimson_eclipse';
  const isAstral = frostStyle === 'astral_cathedral';

  ctx.save();
  ctx.translate(0, frontLayerShiftY());

  // Icicles and iron finials are stuck to the world (parallax 1).
  const topSpan = 620;
  const topScroll = ((frontScroll(1.22) % topSpan) + topSpan) % topSpan;
  ctx.fillStyle = mood.inkColor;
  for (let x = -topScroll - topSpan; x < viewportW + topSpan; x += topSpan) {
    // Gothic overhead corbel silhouette at edge of viewport
    const occl = frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.frostAbyss, Math.floor((frontScroll(1.22) - x) / topSpan)),
      x - 42,
      0,
      84,
      70,
    );
    ctx.globalAlpha = 0.52 * occl;
    ctx.beginPath();
    ctx.moveTo(x - 42, 0);
    ctx.lineTo(x + 42, 0);
    ctx.quadraticCurveTo(x + 12, 34, x, 58);
    ctx.quadraticCurveTo(x - 12, 34, x - 42, 0);
    ctx.closePath();
    ctx.fill();

    // Hanging razor crystal icicle cluster
    ctx.fillStyle = isEclipse ? 'rgba(253, 164, 175, 0.34)' : isAstral ? 'rgba(153, 246, 228, 0.34)' : 'rgba(186, 230, 253, 0.34)';
    ctx.globalAlpha = 0.85 * occl;
    for (let k = -2; k <= 2; k++) {
      const ix = x + k * 14;
      const ilen = 22 + (3 - Math.abs(k)) * 12;
      ctx.beginPath();
      ctx.moveTo(ix - 3.5, 0);
      ctx.lineTo(ix + 3.5, 0);
      ctx.lineTo(ix, ilen);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = mood.inkColor;
  }

  // 2. 1.34x Parallax Outer Bottom-Edge Silhouetted Wrought-Iron Frost Finials (strictly outer 14% margins!)
  const botSpan = 740;
  const botScroll = ((frontScroll(1.34) % botSpan) + botSpan) % botSpan;
  ctx.fillStyle = mood.inkColor;
  for (let x = -botScroll - botSpan; x < viewportW + botSpan; x += botSpan) {
    if (x > viewportW * 0.16 && x < viewportW * 0.84) continue;
    ctx.globalAlpha =
      0.44 *
      frontOcclusionAlpha(
        frontTileSlot(FRONT_SLOT.frostAbyss + 16, Math.floor((frontScroll(1.34) - x) / botSpan)),
        x - 12,
        viewportH - 118,
        24,
        118,
      );
    // Tall gothic iron spear-spike silhouette
    ctx.beginPath();
    ctx.moveTo(x - 12, viewportH);
    ctx.lineTo(x - 5, viewportH - 86);
    ctx.lineTo(x, viewportH - 118);
    ctx.lineTo(x + 5, viewportH - 86);
    ctx.lineTo(x + 12, viewportH);
    ctx.closePath();
    ctx.fill();
  }

  ctx.translate(0, -frontLayerShiftY());
  const moteColorA = isEclipse ? 'rgba(253, 164, 175, 0.62)' : isAstral ? 'rgba(153, 246, 228, 0.62)' : 'rgba(224, 242, 254, 0.68)';
  const moteColorB = isEclipse ? 'rgba(251, 191, 36, 0.56)' : isAstral ? 'rgba(253, 224, 71, 0.56)' : 'rgba(52, 211, 153, 0.54)';
  ctx.globalAlpha = 1;
  for (let i = 0; i < 20; i++) {
    const cw = viewportW + 120;
    const ch = viewportH + 80;
    const mx = (((i * 193 - frontScroll(1.18) - time * (52 + (i % 4) * 14)) % cw) + cw) % cw - 60;
    const my = (((i * 107 + time * (24 + (i % 3) * 10) + Math.sin(time * 2.1 + i) * 18) % ch) + ch) % ch - 40;
    const sz = 2.2 + (i % 3) * 1.3;
    ctx.fillStyle = i % 4 === 0 ? moteColorB : moteColorA;
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(time * 1.5 + i);
    ctx.beginPath();
    ctx.moveTo(0, -sz * 1.4);
    ctx.lineTo(sz, 0);
    ctx.lineTo(0, sz * 1.4);
    ctx.lineTo(-sz, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

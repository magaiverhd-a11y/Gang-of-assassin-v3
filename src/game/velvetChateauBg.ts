import { StageDef } from './types';

// ============================================================================
// VELVET BLOOD CHATEAU — 6-LAYER PIXEL-ART PARALLAX BACKDROP ENGINE
// Castlevania: Symphony of the Night–inspired 240p PS1/32-bit pixel art
// Pre-baked offscreen pixel buffers with 4x4 Bayer ordered dithering + live
// pixel-snapped atmospheric animations (clouds, bats, candle flames, petals).
// ============================================================================

const LOGICAL_H = 240;

// 4x4 Bayer ordered dithering matrix (normalized 0..15)
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type RGB = readonly [number, number, number];

// Curated 32-bit Symphony of the Night "Velvet Blood Chateau" palette
const PAL = {
  // Nocturnal sky ramp (zenith -> horizon)
  sky0: [7, 2, 12] as RGB,
  sky1: [16, 5, 23] as RGB,
  sky2: [31, 8, 32] as RGB,
  sky3: [54, 12, 42] as RGB,
  sky4: [84, 18, 52] as RGB,
  sky5: [118, 26, 62] as RGB,
  sky6: [154, 38, 72] as RGB,
  sky7: [192, 58, 82] as RGB,

  // Blood Moon & lunar craters
  moonHighlight: [255, 245, 224] as RGB,
  moonCream: [248, 212, 168] as RGB,
  moonPeach: [232, 152, 120] as RGB,
  moonScarlet: [198, 78, 86] as RGB,
  moonMare: [142, 36, 58] as RGB,
  moonDeep: [92, 20, 40] as RGB,

  // Storm clouds (plum bellies + moonlit crimson-rose crests)
  cloudDark: [18, 6, 22] as RGB,
  cloudShadow: [35, 12, 36] as RGB,
  cloudMid: [60, 21, 50] as RGB,
  cloudRose: [96, 34, 66] as RGB,
  cloudRim: [148, 56, 84] as RGB,
  cloudCrest: [204, 98, 106] as RGB,

  // Far mountain crags & Dracula Chateau Keep (Layer 3)
  farDark: [16, 6, 20] as RGB,
  farShadow: [28, 12, 34] as RGB,
  farMid: [46, 20, 48] as RGB,
  farLight: [74, 32, 66] as RGB,
  farRim: [128, 58, 86] as RGB,
  farCrest: [176, 88, 106] as RGB,

  // Mid viaduct ruins, Gothic arches & dead pines (Layer 4)
  midBlack: [15, 7, 18] as RGB,
  midDark: [28, 14, 32] as RGB,
  midStone: [46, 24, 48] as RGB,
  midLight: [70, 39, 68] as RGB,
  midEdge: [104, 62, 92] as RGB,
  midMoonRim: [158, 98, 118] as RGB,

  // Near balustrade, gargoyles & wrought iron (Layer 5)
  nearBlack: [11, 5, 14] as RGB,
  nearDark: [24, 12, 27] as RGB,
  nearStone: [42, 23, 44] as RGB,
  nearMid: [66, 39, 66] as RGB,
  nearHighlight: [102, 66, 94] as RGB,
  nearRim: [164, 118, 134] as RGB,

  // Velvet crimson drapery & banners
  velvetDark: [48, 6, 20] as RGB,
  velvetMid: [98, 12, 34] as RGB,
  velvetBright: [156, 22, 52] as RGB,
  velvetRim: [212, 48, 76] as RGB,

  // Antique baroque gold & wrought-iron accents
  goldDark: [88, 54, 18] as RGB,
  goldMid: [154, 102, 34] as RGB,
  goldBright: [216, 158, 58] as RGB,
  goldGleam: [252, 222, 124] as RGB,

  // Warm window candle fire & stained glass
  fireDeep: [134, 34, 22] as RGB,
  fireOrange: [218, 94, 32] as RGB,
  fireGold: [248, 174, 52] as RGB,
  fireCore: [255, 242, 186] as RGB,
  glassRuby: [198, 28, 66] as RGB,
  glassViolet: [122, 42, 138] as RGB,

  // Weeping gothic ivy
  ivyDark: [16, 26, 22] as RGB,
  ivyMid: [28, 46, 36] as RGB,
  ivyLight: [46, 72, 54] as RGB,

  // Mist tones
  mistDeep: [48, 16, 44] as RGB,
  mistMid: [88, 28, 62] as RGB,
  mistGlow: [138, 46, 78] as RGB,
} as const;

// Deterministic PRNG for reproducible pixel art texture & masonry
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
    val += valueNoise2D(x * freq, y * freq, Math.max(1, Math.round(periodX * freq)), seed + i * 97) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return val / norm;
}

// ============================================================================
// PIXEL BUFFER — True integer pixel canvas with 4x4 Bayer ordered dithering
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
    if (!ctx) throw new Error('2D context unavailable for pixel buffer');
    this.ctx = ctx;
    this.img = ctx.createImageData(w, h);
    this.data = this.img.data;
  }

  wrapX(x: number): number {
    return ((x % this.w) + this.w) % this.w;
  }

  setPx(x: number, y: number, col: RGB, alpha = 255, wrap = false): void {
    const iy = y | 0;
    if (iy < 0 || iy >= this.h) return;
    let ix = x | 0;
    if (wrap) {
      ix = this.wrapX(ix);
    } else if (ix < 0 || ix >= this.w) {
      return;
    }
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
        this.data[idx + 1] = ((col[1] * srcAf + this.data[idx + 1] * dstAf * (1 - srcAf)) / outA) | 0;
        this.data[idx + 2] = ((col[2] * srcAf + this.data[idx + 2] * dstAf * (1 - srcAf)) / outA) | 0;
        this.data[idx + 3] = Math.min(255, (outA * 255) | 0);
      }
    }
  }

  clearPx(x: number, y: number, wrap = false): void {
    const iy = y | 0;
    if (iy < 0 || iy >= this.h) return;
    let ix = x | 0;
    if (wrap) {
      ix = this.wrapX(ix);
    } else if (ix < 0 || ix >= this.w) {
      return;
    }
    const idx = (iy * this.w + ix) * 4;
    this.data[idx + 3] = 0;
  }

  getAlpha(x: number, y: number, wrap = false): number {
    const iy = y | 0;
    if (iy < 0 || iy >= this.h) return 0;
    const ix = wrap ? this.wrapX(x | 0) : (x | 0);
    if (ix < 0 || ix >= this.w) return 0;
    return this.data[(iy * this.w + ix) * 4 + 3];
  }

  bayerPick(x: number, y: number, ramp: readonly RGB[], t: number): RGB {
    const clamped = Math.max(0, Math.min(0.9999, t));
    const scaled = clamped * (ramp.length - 1);
    const i0 = Math.floor(scaled);
    const frac = scaled - i0;
    const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
    const idx = frac > threshold ? Math.min(ramp.length - 1, i0 + 1) : i0;
    return ramp[idx];
  }

  bayerAlpha(x: number, y: number, density: number): boolean {
    if (density <= 0) return false;
    if (density >= 1) return true;
    return density > (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
  }

  fillRect(x: number, y: number, w: number, h: number, col: RGB, alpha = 255, wrap = false): void {
    const x0 = x | 0;
    const y0 = y | 0;
    const x1 = x0 + (w | 0);
    const y1 = y0 + (h | 0);
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        this.setPx(px, py, col, alpha, wrap);
      }
    }
  }

  fillRectDitherV(
    x: number,
    y: number,
    w: number,
    h: number,
    ramp: readonly RGB[],
    wrap = false
  ): void {
    const x0 = x | 0;
    const y0 = y | 0;
    const hh = Math.max(1, h | 0);
    for (let py = y0; py < y0 + hh; py++) {
      const t = (py - y0) / Math.max(1, hh - 1);
      for (let px = x0; px < x0 + (w | 0); px++) {
        this.setPx(px, py, this.bayerPick(px, py, ramp, t), 255, wrap);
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
    wrap = false
  ): void {
    const minY = Math.max(0, Math.floor(Math.min(y0, y1, y2)));
    const maxY = Math.min(this.h - 1, Math.ceil(Math.max(y0, y1, y2)));
    const minX = Math.floor(Math.min(x0, x1, x2));
    const maxX = Math.ceil(Math.max(x0, x1, x2));
    const edge = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number) =>
      (cx - ax) * (by - ay) - (cy - ay) * (bx - ax);
    const area = edge(x0, y0, x1, y1, x2, y2);
    if (Math.abs(area) < 0.001) return;
    const s = area > 0 ? 1 : -1;
    for (let py = minY; py <= maxY; py++) {
      for (let px = minX; px <= maxX; px++) {
        const w0 = edge(x1, y1, x2, y2, px + 0.5, py + 0.5) * s;
        const w1 = edge(x2, y2, x0, y0, px + 0.5, py + 0.5) * s;
        const w2 = edge(x0, y0, x1, y1, px + 0.5, py + 0.5) * s;
        if (w0 >= 0 && w1 >= 0 && w2 >= 0) {
          this.setPx(px, py, col, 255, wrap);
        }
      }
    }
  }

  drawLine(x0: number, y0: number, x1: number, y1: number, col: RGB, wrap = false): void {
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

  fillCircle(cx: number, cy: number, r: number, col: RGB, wrap = false): void {
    const r2 = r * r;
    const minY = Math.floor(cy - r);
    const maxY = Math.ceil(cy + r);
    const minX = Math.floor(cx - r);
    const maxX = Math.ceil(cx + r);
    for (let py = minY; py <= maxY; py++) {
      for (let px = minX; px <= maxX; px++) {
        const dx = px - cx;
        const dy = py - cy;
        if (dx * dx + dy * dy <= r2) {
          this.setPx(px, py, col, 255, wrap);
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
// CACHED LAYER SET + LIVE ANIMATION ANCHORS
// ============================================================================

interface WindowAnchor {
  x: number;
  y: number;
  w: number;
  h: number;
  phase: number;
  ruby: boolean;
}

interface CandelabraAnchor {
  x: number;
  y: number; // top of center candle wick
  spread: number;
  phase: number;
}

interface BannerAnchor {
  x: number;
  y: number;
  w: number;
  h: number;
  phase: number;
}

interface StarAnchor {
  x: number;
  y: number;
  size: 1 | 2;
  phase: number;
  speed: number;
  col: string;
}

interface VelvetChateauLayers {
  skyCanvas: HTMLCanvasElement; // Layer 1: Dithered gothic sky + colossal Blood Moon (480x240)
  cloudsFarCanvas: HTMLCanvasElement; // Layer 2A: High tattered storm clouds (512x240)
  cloudsNearCanvas: HTMLCanvasElement; // Layer 2B: Lower rim-lit billowing storm clouds (512x240)
  castleCanvas: HTMLCanvasElement; // Layer 3: Carpathian crags + Dracula's Velvet Blood Chateau Keep (640x240)
  viaductCanvas: HTMLCanvasElement; // Layer 4: Ruined Gothic viaduct, rose windows, dead pines (512x240)
  balustradeCanvas: HTMLCanvasElement; // Layer 5: Near balustrade, winged gargoyles, iron gates (480x240)
  mistCanvas: HTMLCanvasElement; // Layer 6: Rolling Bayer-dithered valley mist strip (512x96)
  stars: StarAnchor[];
  castleWindows: WindowAnchor[];
  viaductBanners: BannerAnchor[];
  candelabras: CandelabraAnchor[];
  moonX: number;
  moonY: number;
  moonR: number;
}

let cachedLayers: VelvetChateauLayers | null = null;

// ============================================================================
// LAYER 1: BAYER-DITHERED VELVET NIGHT SKY & COLOSSAL BLOOD MOON
// ============================================================================

function buildLayer1Sky(): {
  canvas: HTMLCanvasElement;
  stars: StarAnchor[];
  moonX: number;
  moonY: number;
  moonR: number;
} {
  const W = 480;
  const H = LOGICAL_H;
  const pb = new PixelBuffer(W, H);

  const skyRamp: readonly RGB[] = [
    PAL.sky0,
    PAL.sky1,
    PAL.sky2,
    PAL.sky3,
    PAL.sky4,
    PAL.sky5,
    PAL.sky6,
    PAL.sky7,
  ];

  const moonX = 308;
  const moonY = 74;
  const moonR = 42;

  // 1. Multi-band Bayer-dithered gothic twilight sky + subtle crimson moon aura
  for (let y = 0; y < H; y++) {
    const ny = y / (H - 1);
    // Curve sky brightness so top is abyssal plum and lower horizon glows smoldering blood-wine
    const skyT = Math.pow(ny, 1.38) * 0.94;
    for (let x = 0; x < W; x++) {
      // Subtle atmospheric horizon wave
      const wave = Math.sin((x / W) * Math.PI * 2) * 0.025;
      // Radial halo around Blood Moon
      const dx = x - moonX;
      const dy = y - moonY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      let haloBoost = 0;
      if (dist < moonR * 3.8) {
        const hNorm = 1 - dist / (moonR * 3.8);
        haloBoost = Math.pow(hNorm, 2.2) * 0.42;
      }
      // Subtle diagonal crepuscular moonbeams fanning behind clouds
      const angle = Math.atan2(dy, dx);
      const beam = Math.max(0, Math.sin(angle * 7 + 0.6)) * Math.max(0, 1 - dist / 210) * 0.09;

      const t = Math.min(0.999, Math.max(0, skyT + wave + haloBoost + beam));
      pb.setPx(x, y, pb.bayerPick(x, y, skyRamp, t));
    }
  }

  // 2. Inner blazing scarlet-amber moon corona ring (ordered dither)
  const coronaRamp: readonly RGB[] = [PAL.sky4, PAL.sky6, PAL.moonScarlet, PAL.moonPeach];
  for (let y = moonY - moonR - 22; y <= moonY + moonR + 22; y++) {
    for (let x = moonX - moonR - 22; x <= moonX + moonR + 22; x++) {
      const dx = x - moonX;
      const dy = y - moonY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist >= moonR - 1 && dist <= moonR + 21) {
        const f = 1 - (dist - moonR) / 22;
        if (pb.bayerAlpha(x, y, f * 0.85)) {
          pb.setPx(x, y, pb.bayerPick(x, y, coronaRamp, f * 0.92));
        }
      }
    }
  }

  // 3. Colossal hand-textured Pixel-Art Harvest Blood Moon with lunar maria craters
  const moonRamp: readonly RGB[] = [
    PAL.moonDeep,
    PAL.moonMare,
    PAL.moonScarlet,
    PAL.moonPeach,
    PAL.moonCream,
    PAL.moonHighlight,
  ];
  // Hand-placed iconic Castlevania-style lunar maria patches (dark volcanic plains)
  const maria = [
    { x: -16, y: -12, rx: 14, ry: 11, d: 0.44 },
    { x: -6, y: -22, rx: 11, ry: 8, d: 0.36 },
    { x: 10, y: -14, rx: 13, ry: 10, d: 0.42 },
    { x: 18, y: 2, rx: 12, ry: 14, d: 0.48 },
    { x: -14, y: 12, rx: 15, ry: 10, d: 0.34 },
    { x: 2, y: 16, rx: 11, ry: 9, d: 0.32 },
    { x: -24, y: 2, rx: 8, ry: 12, d: 0.38 },
  ];
  for (let y = moonY - moonR; y <= moonY + moonR; y++) {
    for (let x = moonX - moonR; x <= moonX + moonR; x++) {
      const dx = x - moonX;
      const dy = y - moonY;
      const r2 = dx * dx + dy * dy;
      if (r2 > moonR * moonR) continue;
      const dist = Math.sqrt(r2);
      const nx = dx / moonR;
      const ny = dy / moonR;

      // Spherical directional shading (bright ivory-gold upper-left -> rich blood-crimson lower-right)
      const lightDir = Math.max(0, 0.72 - nx * 0.38 - ny * 0.44);
      // Limb darkening around outer rim for dramatic 3D globe feel
      const limb = Math.sqrt(Math.max(0, 1 - (dist / moonR) * (dist / moonR)));
      let shade = 0.24 + lightDir * 0.52 + limb * 0.28;

      // Subtract lunar maria depressions with organic fbm edges
      const n = fbmTileable((x + 60) * 0.08, (y + 60) * 0.08, 64, 901, 3);
      for (const m of maria) {
        const mx = (dx - m.x) / m.rx;
        const my = (dy - m.y) / m.ry;
        const md = mx * mx + my * my + (n - 0.5) * 0.55;
        if (md < 1) {
          shade -= (1 - md) * m.d;
        }
      }
      // Subtle small bright crater rims
      const craterNoise = hash2D(x >> 1, y >> 1, 777);
      if (craterNoise > 0.94 && limb > 0.35) shade += 0.14;

      // Crisp blood-crimson rim outline on very edge
      if (dist > moonR - 1.6) {
        pb.setPx(x, y, ny < 0 && nx < 0.25 ? PAL.moonCream : PAL.moonScarlet);
      } else {
        pb.setPx(x, y, pb.bayerPick(x, y, moonRamp, Math.max(0.05, Math.min(0.99, shade))));
      }
    }
  }

  // 4. Static subtle deep-sky stardust + live twinkling star anchors
  const rng = makeRng(4049);
  const stars: StarAnchor[] = [];
  for (let i = 0; i < 95; i++) {
    const sx = Math.floor(rng() * W);
    const sy = Math.floor(rng() * 124);
    const dx = sx - moonX;
    const dy = sy - moonY;
    if (dx * dx + dy * dy < (moonR + 12) * (moonR + 12)) continue;
    const bright = rng();
    if (bright < 0.55) {
      // Faint static 1px star baked into sky
      pb.setPx(sx, sy, bright < 0.28 ? PAL.sky6 : PAL.moonPeach, 180);
    } else {
      stars.push({
        x: sx,
        y: sy,
        size: bright > 0.86 ? 2 : 1,
        phase: rng() * Math.PI * 2,
        speed: 1.4 + rng() * 2.6,
        col: bright > 0.9 ? '#fff4de' : bright > 0.74 ? '#f8d4a8' : '#e58e9c',
      });
    }
  }

  return { canvas: pb.commit(), stars, moonX, moonY, moonR };
}

// ============================================================================
// LAYER 2: DUAL-SPEED MOONLIT GOTHIC STORM CLOUDS (SEAMLESSLY TILING)
// ============================================================================

function buildCloudLayer(
  width: number,
  seed: number,
  bandMinY: number,
  bandMaxY: number,
  densityBias: number,
  rimBoost: number
): HTMLCanvasElement {
  const pb = new PixelBuffer(width, LOGICAL_H);
  const cloudRamp: readonly RGB[] = [
    PAL.cloudDark,
    PAL.cloudShadow,
    PAL.cloudMid,
    PAL.cloudRose,
    PAL.cloudRim,
    PAL.cloudCrest,
  ];

  const period = 8;
  for (let y = bandMinY; y <= bandMaxY; y++) {
    const bandNorm = (y - bandMinY) / Math.max(1, bandMaxY - bandMinY);
    // Vertical envelope peaks in middle of band and tapers into ragged wisps top & bottom
    const vEnv = Math.sin(bandNorm * Math.PI);
    for (let x = 0; x < width; x++) {
      const nx = (x / width) * period;
      const ny = (y - bandMinY) * 0.055;
      // Domain-warped horizontally stretched gothic storm clouds
      const warp = fbmTileable(nx * 1.5, ny * 1.4, period * 1.5, seed + 31, 3) * 0.85;
      const n = fbmTileable(nx + warp * 0.65, ny * 1.65, period, seed, 4);
      const density = (n - densityBias) * 2.35 * Math.pow(vEnv, 0.75);
      if (density <= 0.04) continue;

      // Sample slightly above to compute top-edge lunar rim-lighting!
      const nAbove = fbmTileable(nx + warp * 0.65, (ny - 0.16) * 1.65, period, seed, 4);
      const rim = Math.max(0, (n - nAbove) * 3.1 + (1 - bandNorm) * 0.38) * rimBoost;

      // Bayer-dithered feathery cloud edges
      if (density < 0.42 && !pb.bayerAlpha(x, y, density / 0.42)) continue;

      // Combine belly shadow with dramatic silver-crimson moonlit cloud crest
      const shade = Math.min(0.99, Math.max(0.02, 0.12 + rim * 0.76 + (1 - Math.min(1, density)) * 0.16));
      const col = pb.bayerPick(x, y, cloudRamp, shade);
      const alpha = density > 0.55 ? 236 : 196;
      pb.setPx(x, y, col, alpha);
    }
  }
  return pb.commit();
}

// ============================================================================
// LAYER 3: CARPATHIAN CRAGS & ICONIC DRACULA'S VELVET BLOOD CHATEAU KEEP
// ============================================================================

function drawPixelRoofTower(
  pb: PixelBuffer,
  cx: number,
  baseY: number,
  w: number,
  bodyH: number,
  roofH: number,
  hasSpireCross: boolean,
  windows: WindowAnchor[],
  rng: () => number,
  moonSideLeft = false
): void {
  const x0 = Math.round(cx - w / 2);
  const topY = Math.round(baseY - bodyH);
  const rimRight = !moonSideLeft;

  // Stone tower body with subtle pixel-masonry & lunar rim-light
  for (let py = topY; py < baseY; py++) {
    for (let px = x0; px < x0 + w; px++) {
      const localX = px - x0;
      const brickRow = ((py - topY) >> 2) & 1;
      const brickMortar = (py - topY) % 4 === 0 || (localX + brickRow * 3) % 6 === 0;
      let col: RGB = PAL.farShadow;
      if (rimRight && localX >= w - 2) col = localX === w - 1 ? PAL.farCrest : PAL.farRim;
      else if (!rimRight && localX <= 1) col = localX === 0 ? PAL.farCrest : PAL.farRim;
      else if (rimRight && localX >= w - 5) col = PAL.farLight;
      else if (localX <= 2) col = PAL.farDark;
      else if (!brickMortar && ((px + py) & 3) === 0) col = PAL.farMid;
      pb.setPx(px, py, col, 255, true);
    }
  }

  // Corbeled battlement cornice overhang beneath the roof
  const cornW = w + 4;
  const cx0 = Math.round(cx - cornW / 2);
  pb.fillRect(cx0, topY - 3, cornW, 3, PAL.farDark, 255, true);
  for (let px = cx0; px < cx0 + cornW; px += 2) {
    pb.setPx(px, topY - 4, PAL.farMid, 255, true);
    pb.setPx(px, topY, PAL.farDark, 255, true);
  }
  pb.setPx(rimRight ? cx0 + cornW - 1 : cx0, topY - 3, PAL.farCrest, 255, true);
  pb.setPx(rimRight ? cx0 + cornW - 1 : cx0, topY - 2, PAL.farRim, 255, true);

  // Steep needle-sharp Gothic conical roof with shingled tiers & moonlit edge
  const roofBaseY = topY - 3;
  for (let dy = 0; dy < roofH; dy++) {
    const t = dy / Math.max(1, roofH - 1); // 0 = tip, 1 = eaves
    const half = Math.max(0, Math.round(Math.pow(t, 1.15) * (cornW / 2 + 1)));
    const py = roofBaseY - roofH + dy;
    for (let dx = -half; dx <= half; dx++) {
      const px = Math.round(cx + dx);
      let col: RGB = PAL.farDark;
      if (rimRight && dx === half) col = PAL.farCrest;
      else if (rimRight && dx >= half - 2) col = PAL.farRim;
      else if (!rimRight && dx === -half) col = PAL.farCrest;
      else if (dy % 5 === 0 && dx > -half) col = PAL.farMid;
      else if (dx > 0) col = PAL.farShadow;
      pb.setPx(px, py, col, 255, true);
    }
  }

  // Wrought-iron gothic finial spire / cross at peak
  const spireTop = roofBaseY - roofH - (hasSpireCross ? 13 : 8);
  pb.drawLine(cx, roofBaseY - roofH, cx, spireTop, PAL.farRim, true);
  if (hasSpireCross) {
    pb.drawLine(cx - 2, spireTop + 4, cx + 2, spireTop + 4, PAL.farCrest, true);
    pb.setPx(cx, spireTop + 2, PAL.farCrest, 255, true);
  }

  // Tiny warm glowing lancet windows staggered down the tower
  if (w >= 9 && bodyH >= 20) {
    const cols = w >= 18 ? 2 : 1;
    const rows = Math.min(4, Math.floor((bodyH - 10) / 14));
    for (let r = 0; r < rows; r++) {
      const wy = topY + 7 + r * 14;
      for (let c = 0; c < cols; c++) {
        if (rng() < 0.22) continue;
        const wx = cols === 1 ? Math.round(cx - 1) : Math.round(x0 + 4 + c * (w - 10));
        const ruby = rng() < 0.28;
        pb.fillRect(wx, wy, 2, 5, ruby ? PAL.glassRuby : PAL.fireGold, 255, true);
        pb.setPx(wx, wy - 1, ruby ? PAL.velvetBright : PAL.fireOrange, 255, true);
        pb.setPx(wx + 1, wy + 1, ruby ? PAL.velvetRim : PAL.fireCore, 255, true);
        windows.push({
          x: pb.wrapX(wx),
          y: wy,
          w: 2,
          h: 5,
          phase: rng() * Math.PI * 2,
          ruby,
        });
      }
    }
  }
}

function buildLayer3Castle(): {
  canvas: HTMLCanvasElement;
  castleWindows: WindowAnchor[];
} {
  const W = 640;
  const H = LOGICAL_H;
  const pb = new PixelBuffer(W, H);
  const rng = makeRng(8821);
  const castleWindows: WindowAnchor[] = [];

  // 1. Far secondary misty mountain ridge (deepest silhouette)
  for (let x = 0; x < W; x++) {
    const a = (x / W) * Math.PI * 2;
    const ridgeH =
      152 +
      Math.sin(a * 2 + 0.4) * 20 +
      Math.sin(a * 5 + 1.9) * 11 +
      Math.cos(a * 9 - 0.8) * 5;
    const yTop = Math.round(ridgeH);
    for (let y = yTop; y < H; y++) {
      const depth = (y - yTop) / Math.max(1, H - yTop);
      const col =
        y === yTop
          ? PAL.farLight
          : pb.bayerPick(x, y, [PAL.farMid, PAL.farShadow, PAL.farDark], Math.min(0.99, depth * 1.4));
      pb.setPx(x, y, col);
    }
  }

  // 2. Jagged Carpathian Crag Peaks (host the iconic Dracula Chateau at x ~ 200 and Ruined Abbey at x ~ 515)
  const cragY = new Int16Array(W);
  for (let x = 0; x < W; x++) {
    const a = (x / W) * Math.PI * 2;
    // Two dramatic mountain spires rising out of the misty gorge
    const dCastle = Math.abs(x - 205);
    const castlePeak = Math.max(0, 1 - dCastle / 135) * 68;
    const dAbbey = Math.abs(x - 520);
    const abbeyPeak = Math.max(0, 1 - dAbbey / 105) * 44;
    const jagged =
      Math.sin(a * 7 + 0.5) * 8 +
      Math.sin(a * 17 - 1.2) * 4 +
      Math.cos(a * 31) * 2;
    cragY[x] = Math.round(188 - castlePeak - abbeyPeak + jagged);
  }

  // Fill crags with faceted pixel rock planes + moonlit rim along right-facing slopes (facing Blood Moon)
  for (let x = 0; x < W; x++) {
    const yTop = cragY[x];
    const slopeRight = cragY[(x + 2) % W] - yTop; // positive = descending toward moon
    for (let y = yTop; y < H; y++) {
      const dy = y - yTop;
      const facet = fbmTileable((x / W) * 24, y * 0.14, 24, 303, 3);
      let col: RGB = PAL.farDark;
      if (dy <= 1 && slopeRight > 0) col = PAL.farCrest;
      else if (dy <= 3 && slopeRight >= 0) col = PAL.farRim;
      else if (dy <= 1) col = PAL.farLight;
      else if (facet > 0.62 && dy < 45) col = PAL.farLight;
      else if (facet > 0.48) col = PAL.farMid;
      else if (facet > 0.34) col = PAL.farShadow;
      pb.setPx(x, y, col);
    }
  }

  // 3. ICONIC SYMPHONY OF THE NIGHT — VELVET BLOOD CHATEAU KEEP (centered around x = 205)
  const castleBaseY = 148;

  // Main outer fortress curtain wall + crenellations
  pb.fillRect(142, 118, 126, 48, PAL.farShadow, 255, true);
  // Wall stone shading & moonlit right edge
  for (let py = 118; py < 166; py++) {
    for (let px = 142; px < 268; px++) {
      const row = ((py - 118) >> 2) & 1;
      const mortar = (py - 118) % 4 === 0 || (px + row * 3) % 7 === 0;
      if (px >= 265) pb.setPx(px, py, PAL.farRim, 255, true);
      else if (px <= 145) pb.setPx(px, py, PAL.farDark, 255, true);
      else if (!mortar && ((px * 3 + py) & 7) === 0) pb.setPx(px, py, PAL.farMid, 255, true);
    }
  }
  // Battlement merlons along curtain wall
  for (let px = 142; px < 268; px += 6) {
    pb.fillRect(px, 114, 3, 4, PAL.farMid, 255, true);
    pb.setPx(px + 2, 114, PAL.farRim, 255, true);
  }

  // Flying buttress arches gripping the mountain crag!
  for (const bx of [136, 156, 250, 270]) {
    const dir = bx < 205 ? -1 : 1;
    for (let step = 0; step < 18; step++) {
      const ax = bx + dir * step;
      const ay = 122 + Math.round(Math.pow(step / 18, 1.45) * 32);
      pb.fillRect(ax, ay, 3, 4, PAL.farMid, 255, true);
      pb.setPx(ax + (dir > 0 ? 2 : 0), ay, PAL.farRim, 255, true);
    }
  }

  // Sweeping Gothic arched skybridge connecting main Keep to outer Clocktower Keep (x = 266..312)
  for (let bx = 264; bx <= 310; bx++) {
    const t = (bx - 264) / 46;
    const archCut = Math.round(Math.sin(t * Math.PI) * 14);
    const bridgeTop = 104 + Math.round(t * 6);
    const bridgeBot = 122 - archCut;
    for (let py = bridgeTop; py <= Math.max(bridgeTop + 3, bridgeBot); py++) {
      pb.setPx(bx, py, py === bridgeTop ? PAL.farCrest : PAL.farShadow, 255, true);
    }
    // Bridge railing teeth
    if (bx % 4 === 0) pb.setPx(bx, bridgeTop - 1, PAL.farRim, 255, true);
  }

  // Cathedral Rose Window in the central Chateau Nave (x = 205, y = 110)
  pb.fillCircle(205, 110, 7, PAL.farDark, true);
  pb.fillCircle(205, 110, 5, PAL.glassRuby, true);
  pb.fillCircle(205, 110, 3, PAL.fireGold, true);
  pb.setPx(205, 110, PAL.fireCore, 255, true);
  // Pixel stone tracery cross over the rose window
  pb.drawLine(205, 104, 205, 116, PAL.farDark, true);
  pb.drawLine(199, 110, 211, 110, PAL.farDark, true);
  castleWindows.push({ x: 203, y: 108, w: 4, h: 4, phase: 0.4, ruby: true });

  // Cluster of asymmetrical Castlevania gothic towers & soaring cathedral spires!
  drawPixelRoofTower(pb, 134, castleBaseY + 12, 14, 52, 24, false, castleWindows, rng, false);
  drawPixelRoofTower(pb, 158, castleBaseY + 4, 18, 66, 30, true, castleWindows, rng, false);
  drawPixelRoofTower(pb, 180, castleBaseY - 4, 14, 78, 34, false, castleWindows, rng, false);
  // Grand Central Throne Spire (towering toward the Blood Moon!)
  drawPixelRoofTower(pb, 205, castleBaseY - 8, 26, 86, 46, true, castleWindows, rng, false);
  // Flank belfry + crooked outer turret
  drawPixelRoofTower(pb, 232, castleBaseY - 2, 16, 74, 34, true, castleWindows, rng, false);
  drawPixelRoofTower(pb, 254, castleBaseY + 6, 15, 58, 26, false, castleWindows, rng, false);

  // Outer Clocktower Keep across the skybridge (x = 318) with glowing golden clock face!
  drawPixelRoofTower(pb, 318, 166, 22, 68, 28, true, castleWindows, rng, false);
  // Illuminated pixel clock face
  pb.fillCircle(318, 112, 6, PAL.farDark, true);
  pb.fillCircle(318, 112, 5, PAL.fireGold, true);
  pb.fillCircle(318, 112, 3, PAL.fireCore, true);
  // Clock hands frozen at midnight (11:55 gothic drama!)
  pb.drawLine(318, 112, 318, 108, PAL.farDark, true);
  pb.drawLine(318, 112, 315, 110, PAL.farDark, true);
  castleWindows.push({ x: 316, y: 110, w: 4, h: 4, phase: 1.7, ruby: false });

  // 4. SECONDARY LANDMARK (x ~ 520): Ruined Gothic Abbey Belltower & Broken Aqueduct
  drawPixelRoofTower(pb, 502, 168, 16, 48, 22, true, castleWindows, rng, true);
  drawPixelRoofTower(pb, 536, 174, 14, 40, 18, false, castleWindows, rng, true);
  // Connecting ruined abbey nave with broken roof gable
  pb.fillRect(508, 142, 24, 30, PAL.farShadow, 255, true);
  pb.fillTriangle(508, 142, 520, 128, 532, 142, PAL.farDark, true);
  // Glowing stained-glass lancet in abbey nave
  pb.fillRect(519, 147, 3, 9, PAL.glassRuby, 255, true);
  pb.setPx(520, 149, PAL.fireGold, 255, true);
  castleWindows.push({ x: 519, y: 147, w: 3, h: 9, phase: 2.8, ruby: true });

  // Distant crumbling aqueduct arches descending from Abbey into the misty valley (x = 420..495)
  for (let i = 0; i < 4; i++) {
    const ax = 428 + i * 18;
    const topA = 160 - i * 3;
    pb.fillRect(ax, topA, 18, 4, PAL.farMid, 255, true);
    pb.fillRect(ax, topA, 18, 1, PAL.farRim, 255, true);
    pb.fillRect(ax, topA + 4, 4, 34, PAL.farShadow, 255, true);
    pb.fillRect(ax + 14, topA + 4, 4, 34, PAL.farShadow, 255, true);
    // Pointed arch spandrels
    pb.fillTriangle(ax + 4, topA + 4, ax + 9, topA + 4, ax + 4, topA + 10, PAL.farShadow, true);
    pb.fillTriangle(ax + 14, topA + 4, ax + 9, topA + 4, ax + 14, topA + 10, PAL.farShadow, true);
  }

  // 5. Dithered crimson-plum valley fog rising up the bottom of Layer 3
  for (let y = 176; y < H; y++) {
    const fogT = (y - 176) / (H - 176);
    for (let x = 0; x < W; x++) {
      const wave = Math.sin((x / W) * Math.PI * 6) * 0.08;
      if (pb.bayerAlpha(x, y, Math.min(1, fogT * 0.92 + wave))) {
        const col = pb.bayerPick(x, y, [PAL.mistDeep, PAL.mistMid, PAL.sky4], Math.min(0.99, fogT * 0.85));
        pb.setPx(x, y, col, 215);
      }
    }
  }

  return { canvas: pb.commit(), castleWindows };
}

// ============================================================================
// LAYER 4: MID-DISTANCE RUINED CHATEAU VIADUCT, ROSE WINDOWS & DEAD PINES
// ============================================================================

function drawGnarledPine(pb: PixelBuffer, cx: number, baseY: number, h: number, seed: number): void {
  const rng = makeRng(seed);
  // Crooked gnarled trunk
  let tx = cx;
  for (let dy = 0; dy < h; dy++) {
    const py = baseY - dy;
    if (dy % 9 === 0) tx += rng() < 0.5 ? -1 : 1;
    const thick = dy < h * 0.28 ? 2 : 1;
    for (let dx = 0; dx < thick; dx++) {
      pb.setPx(tx + dx, py, dx === thick - 1 ? PAL.midLight : PAL.midBlack, 255, true);
    }
  }
  // Jagged gothic layered pine boughs with moonlit silver-rose upper needles
  const tiers = Math.max(4, Math.floor(h / 7));
  for (let t = 0; t < tiers; t++) {
    const ty = baseY - Math.round(h * 0.22 + (t / tiers) * (h * 0.78));
    const spread = Math.round(((1 - t / tiers) * 14 + 3) * (0.8 + rng() * 0.35));
    for (let side = -1; side <= 1; side += 2) {
      const droop = Math.round(spread * 0.35);
      for (let s = 0; s <= spread; s++) {
        const bx = cx + side * s;
        const by = ty + Math.round((s / Math.max(1, spread)) * droop);
        pb.setPx(bx, by, side > 0 ? PAL.midEdge : PAL.midDark, 255, true);
        pb.setPx(bx, by + 1, PAL.midBlack, 255, true);
        if (s % 3 === 1 && s < spread - 1) {
          pb.setPx(bx, by + 2, PAL.midDark, 255, true);
          if (side > 0) pb.setPx(bx, by - 1, PAL.midMoonRim, 255, true);
        }
      }
    }
  }
}

function drawStainedRoseWindow(pb: PixelBuffer, cx: number, cy: number, r: number): void {
  // Deep carved stone surround
  pb.fillCircle(cx, cy, r + 3, PAL.midDark, true);
  pb.fillCircle(cx, cy, r + 2, PAL.midEdge, true);
  pb.fillCircle(cx, cy, r + 1, PAL.midBlack, true);

  // Luminous crimson-ruby, amethyst & gold stained-glass mosaic inside
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d > r) continue;
      const ang = Math.atan2(dy, dx);
      // 8-petal gothic stone tracery mullions
      const spoke = Math.abs(Math.sin(ang * 4)) * d;
      if (spoke < 0.75 || Math.abs(d - r * 0.55) < 0.65 || d > r - 0.8) {
        pb.setPx(cx + dx, cy + dy, PAL.midBlack, 255, true);
      } else if (d < r * 0.25) {
        pb.setPx(cx + dx, cy + dy, d < r * 0.14 ? PAL.fireCore : PAL.fireGold, 255, true);
      } else {
        const sector = Math.floor(((ang + Math.PI) / (Math.PI * 2)) * 8);
        const col = sector % 2 === 0 ? PAL.glassRuby : PAL.glassViolet;
        const glow = d < r * 0.5 ? PAL.velvetRim : col;
        pb.setPx(cx + dx, cy + dy, glow, 255, true);
      }
    }
  }
}

function buildLayer4Viaduct(): {
  canvas: HTMLCanvasElement;
  viaductBanners: BannerAnchor[];
} {
  const W = 512;
  const H = LOGICAL_H;
  const pb = new PixelBuffer(W, H);
  const viaductBanners: BannerAnchor[] = [];

  // 1. Gnarled winter cypresses & dead gothic pines silhouetted behind the viaduct arches
  const pineSpots = [
    { x: 24, y: 214, h: 64 },
    { x: 64, y: 218, h: 52 },
    { x: 148, y: 216, h: 70 },
    { x: 222, y: 220, h: 56 },
    { x: 298, y: 214, h: 74 },
    { x: 374, y: 218, h: 60 },
    { x: 452, y: 215, h: 68 },
    { x: 488, y: 220, h: 48 },
  ];
  for (let i = 0; i < pineSpots.length; i++) {
    const p = pineSpots[i];
    drawGnarledPine(pb, p.x, p.y, p.h, 500 + i * 73);
  }

  // 2. Repeating Grand Ruined Chateau Viaduct & Cloister Gallery (4 bays x 128px = 512px)
  const bayW = 128;
  const wallTopY = 124;

  for (let b = 0; b < 4; b++) {
    const bx = b * bayW;
    const isBrokenBay = b === 2; // Dramatic ruined crumbling bay for SotN asymmetry!
    const hasRoseBay = b === 0 || b === 3;

    // Upper viaduct gallery masonry block
    const topY = isBrokenBay ? wallTopY + 14 : wallTopY;
    for (let py = topY; py < H; py++) {
      for (let px = bx; px < bx + bayW; px++) {
        // Broken jagged parapet on the ruined bay
        if (isBrokenBay) {
          const lx = px - bx;
          const rubbleCut =
            lx > 34 && lx < 94
              ? Math.round(Math.sin(((lx - 34) / 60) * Math.PI) * 22 + hash2D(lx >> 2, 1, 91) * 6)
              : 0;
          if (py < topY + rubbleCut) continue;
        }
        // Individual stone block pixel masonry
        const row = (py >> 3) & 1;
        const bxStone = (px + row * 6) % 12;
        const byStone = py % 8;
        const isMortar = bxStone === 0 || byStone === 0;
        const stoneNoise = hash2D((px + row * 6) >> 3, py >> 3, 211);

        let col: RGB = PAL.midStone;
        if (isMortar) col = PAL.midBlack;
        else if (byStone === 1) col = PAL.midLight; // top bevel highlight
        else if (stoneNoise > 0.72) col = PAL.midLight;
        else if (stoneNoise < 0.25) col = PAL.midDark;

        // Vertical cracks on weathered stones
        if (stoneNoise > 0.88 && bxStone === 5 && byStone > 2 && byStone < 7) {
          col = PAL.midBlack;
        }
        pb.setPx(px, py, col, 255, true);
      }
    }

    // Ornate upper balustrade cornice & pointed Gothic finials along intact bays
    if (!isBrokenBay) {
      pb.fillRect(bx, topY - 4, bayW, 4, PAL.midLight, 255, true);
      pb.fillRect(bx, topY - 5, bayW, 1, PAL.midMoonRim, 255, true);
      pb.fillRect(bx, topY, bayW, 2, PAL.midBlack, 255, true);
      // Crenellations & gothic pinnacles on piers
      for (let px = bx + 6; px < bx + bayW - 6; px += 10) {
        pb.fillRect(px, topY - 9, 5, 4, PAL.midStone, 255, true);
        pb.fillRect(px, topY - 10, 5, 1, PAL.midMoonRim, 255, true);
      }
    }

    // Tall pier turret separating bays (at bx)
    const pierW = 24;
    pb.fillRect(bx - 2, topY - 26, pierW, 26, PAL.midDark, 255, true);
    pb.fillRect(bx, topY - 26, pierW - 4, 26, PAL.midStone, 255, true);
    pb.fillRect(bx + pierW - 4, topY - 26, 2, 26, PAL.midEdge, 255, true);
    // Pointed stone pinnacle spire atop each pier
    pb.fillTriangle(bx - 3, topY - 26, bx + 10, topY - 52, bx + 23, topY - 26, PAL.midDark, true);
    pb.drawLine(bx + 10, topY - 52, bx + 22, topY - 26, PAL.midMoonRim, true);
    pb.drawLine(bx + 10, topY - 52, bx + 10, topY - 59, PAL.midMoonRim, true);
    pb.drawLine(bx + 8, topY - 56, bx + 12, topY - 56, PAL.midMoonRim, true);

    // Cut out soaring pointed Gothic lancet archway revealing sky, Blood Moon & castle behind!
    const archCx = bx + 74;
    const archHalfW = 36;
    const archSpringY = 174;
    const archPeakY = 144;
    for (let py = archPeakY; py < H; py++) {
      let halfSpan = archHalfW;
      if (py < archSpringY) {
        const t = (py - archPeakY) / (archSpringY - archPeakY);
        // Pointed Gothic ogive curve
        halfSpan = Math.round(Math.pow(t, 0.65) * archHalfW);
      }
      for (let dx = -halfSpan; dx <= halfSpan; dx++) {
        const px = archCx + dx;
        if (Math.abs(dx) >= halfSpan - 2) {
          // Carved stone voussoir arch trim
          const rimCol = dx > 0 ? PAL.midMoonRim : PAL.midLight;
          pb.setPx(px, py, Math.abs(dx) === halfSpan ? PAL.midBlack : rimCol, 255, true);
        } else {
          pb.clearPx(px, py, true);
        }
      }
    }

    // Delicate stone tracery mullion & gothic trefoil cusps inside the upper arch
    if (!isBrokenBay) {
      pb.fillRect(archCx - 1, archPeakY + 2, 2, 34, PAL.midDark, 255, true);
      pb.setPx(archCx, archPeakY + 2, PAL.midEdge, 255, true);
      // Small arched mullion ribs
      pb.drawLine(archCx, archPeakY + 20, archCx - 16, archSpringY, PAL.midDark, true);
      pb.drawLine(archCx, archPeakY + 20, archCx + 16, archSpringY, PAL.midEdge, true);
      // Decorative stained-glass rose medallion perched above arch spandrel
      if (hasRoseBay) {
        drawStainedRoseWindow(pb, bx + 10, topY + 22, 9);
      }
    }

    // Hanging weathered crimson velvet chateau banner draped from pier / arch
    if (b === 1 || b === 3) {
      const banX = bx + 26;
      const banY = topY + 6;
      viaductBanners.push({ x: banX, y: banY, w: 12, h: 42, phase: b * 1.9 });
    }

    // Creeping pixel-art gothic ivy vines hanging down the weathered piers & broken arches
    for (let v = 0; v < 4; v++) {
      const vx = bx + 6 + v * 28 + (b % 2) * 7;
      const vLen = 18 + ((b * 13 + v * 17) % 30);
      let curX = vx;
      for (let vy = 0; vy < vLen; vy++) {
        if (vy % 5 === 0) curX += ((vy + v) & 1) === 0 ? 1 : -1;
        const py = topY + 2 + vy;
        pb.setPx(curX, py, PAL.ivyDark, 255, true);
        if (vy % 3 === 0) {
          pb.setPx(curX - 1, py, PAL.ivyMid, 255, true);
          pb.setPx(curX + 1, py + 1, PAL.ivyLight, 255, true);
        }
      }
    }
  }

  return { canvas: pb.commit(), viaductBanners };
}

// ============================================================================
// LAYER 5: NEAR CHATEAU BALUSTRADE, WINGED GARGOYLES, IRON GATES & CANDELABRAS
// ============================================================================

function drawPixelGargoyle(pb: PixelBuffer, cx: number, footY: number, facingRight: boolean): void {
  const dir = facingRight ? 1 : -1;
  const px = (ox: number, oy: number, col: RGB) => pb.setPx(cx + ox * dir, footY + oy, col, 255, true);

  // Sweeping bat-like stone wings folded dramatically upward behind shoulders
  for (let wy = -28; wy <= -10; wy++) {
    const t = (-wy - 10) / 18;
    const spanStart = Math.round(-4 - t * 11);
    const spanEnd = Math.round(-2 - t * 2);
    for (let wx = spanStart; wx <= spanEnd; wx++) {
      const edge = wx === spanStart || wy === -28;
      px(wx, wy, edge ? PAL.nearRim : wx === spanStart + 1 ? PAL.nearHighlight : PAL.nearDark);
    }
  }
  // Wing claw spike at peak
  px(-15, -29, PAL.nearRim);
  px(-14, -30, PAL.nearRim);
  px(-10, -26, PAL.nearHighlight);

  // Crouching muscular stone torso & haunches
  for (let y = -16; y <= -2; y++) {
    const wLeft = y < -10 ? -5 : -7;
    const wRight = y < -10 ? 5 : 4;
    for (let x = wLeft; x <= wRight; x++) {
      const col =
        x === wRight
          ? PAL.nearRim
          : x >= wRight - 2
            ? PAL.nearHighlight
            : x <= wLeft + 1
              ? PAL.nearBlack
              : PAL.nearStone;
      px(x, y, col);
    }
  }

  // Front clawed forelegs gripping the stone plinth edge
  for (let y = -10; y <= 0; y++) {
    px(4, y, PAL.nearHighlight);
    px(5, y, PAL.nearRim);
    px(3, y, PAL.nearDark);
  }
  px(6, 0, PAL.nearRim);
  px(7, 0, PAL.nearHighlight);
  px(-6, 0, PAL.nearStone);
  px(-5, 0, PAL.nearMid);

  // Horned demonic gothic head peering over the abyss
  for (let y = -23; y <= -16; y++) {
    for (let x = 0; x <= 7; x++) {
      if (y === -23 && (x < 1 || x > 5)) continue;
      px(x, y, x >= 6 ? PAL.nearRim : y === -23 ? PAL.nearHighlight : PAL.nearStone);
    }
  }
  // Snout + curved horns
  px(8, -19, PAL.nearRim);
  px(8, -18, PAL.nearHighlight);
  px(1, -24, PAL.nearHighlight);
  px(0, -25, PAL.nearRim);
  px(-1, -26, PAL.nearRim);
  px(4, -24, PAL.nearRim);
  px(3, -25, PAL.nearRim);
  // Subtle eerie crimson glowing eye
  px(5, -20, PAL.velvetRim);

  // Curled stone tail wrapping base
  for (let i = 0; i < 6; i++) {
    px(-7 - i, -2 - (i > 3 ? i - 3 : 0), i === 5 ? PAL.nearRim : PAL.nearDark);
  }
}

function drawPixelBaroqueCandelabra(pb: PixelBuffer, cx: number, baseY: number): CandelabraAnchor {
  // Ornate gilded iron pedestal stand
  pb.fillRect(cx - 5, baseY - 2, 11, 2, PAL.goldDark, 255, true);
  pb.fillRect(cx - 3, baseY - 4, 7, 2, PAL.goldMid, 255, true);
  pb.fillRect(cx - 1, baseY - 22, 3, 18, PAL.goldDark, 255, true);
  pb.fillRect(cx, baseY - 22, 1, 18, PAL.goldBright, 255, true);
  // Ornate central knop
  pb.fillRect(cx - 2, baseY - 13, 5, 3, PAL.goldMid, 255, true);
  pb.setPx(cx, baseY - 12, PAL.goldGleam, 255, true);

  // Sweeping symmetrical baroque candle arms
  for (let dx = -7; dx <= 7; dx++) {
    const dip = Math.round((1 - Math.abs(dx) / 7) * 3);
    const ay = baseY - 22 + dip;
    pb.setPx(cx + dx, ay, PAL.goldMid, 255, true);
    pb.setPx(cx + dx, ay - 1, Math.abs(dx) > 4 ? PAL.goldBright : PAL.goldDark, 255, true);
  }
  // Three wax taper candles (left, center tall, right)
  const candles = [
    { ox: -7, h: 6, topY: baseY - 28 },
    { ox: 0, h: 8, topY: baseY - 31 },
    { ox: 7, h: 6, topY: baseY - 28 },
  ];
  for (const c of candles) {
    // Drip saucer
    pb.fillRect(cx + c.ox - 2, c.topY + c.h, 5, 1, PAL.goldBright, 255, true);
    // Ivory wax body
    pb.fillRect(cx + c.ox - 1, c.topY, 2, c.h, PAL.moonCream, 255, true);
    pb.setPx(cx + c.ox - 1, c.topY + 1, PAL.moonPeach, 255, true);
  }

  return { x: pb.wrapX(cx), y: baseY - 32, spread: 7, phase: (cx * 0.13) % (Math.PI * 2) };
}

function buildLayer5Balustrade(): {
  canvas: HTMLCanvasElement;
  candelabras: CandelabraAnchor[];
} {
  const W = 480;
  const H = LOGICAL_H;
  const pb = new PixelBuffer(W, H);
  const candelabras: CandelabraAnchor[] = [];

  const railTopY = 192;
  const wallBotY = H;

  // 1. Spiked Wrought-Iron Chateau Palisade Fence rising behind the balustrade
  const fenceTopY = 166;
  // Horizontal iron crossbars
  pb.fillRect(0, fenceTopY + 8, W, 2, PAL.nearBlack);
  pb.fillRect(0, fenceTopY + 8, W, 1, PAL.nearHighlight);
  pb.fillRect(0, railTopY - 4, W, 2, PAL.nearBlack);

  for (let x = 0; x < W; x += 10) {
    // Leave open ceremonial gate gaps at pillars
    const modBay = x % 160;
    if (modBay < 22 || modBay > 138) continue;

    // Arched gothic wrought-iron crest height
    const bayT = (modBay - 22) / 116;
    const archLift = Math.round(Math.sin(bayT * Math.PI) * 14);
    const spearTop = fenceTopY - archLift;

    // Vertical iron picket bar
    pb.fillRect(x, spearTop + 4, 2, railTopY - spearTop - 4, PAL.nearBlack);
    pb.fillRect(x + 1, spearTop + 4, 1, railTopY - spearTop - 4, PAL.nearMid);

    // Gilded fleur-de-lis spearhead tip!
    pb.setPx(x, spearTop, PAL.goldGleam);
    pb.setPx(x + 1, spearTop, PAL.goldBright);
    pb.fillRect(x - 1, spearTop + 1, 4, 2, PAL.goldMid);
    pb.setPx(x, spearTop + 1, PAL.goldGleam);
    pb.setPx(x - 2, spearTop + 3, PAL.goldDark);
    pb.setPx(x + 3, spearTop + 3, PAL.goldBright);
  }

  // 2. Carved Gothic Stone Courtyard Balustrade Rail + Trefoil Balusters (y = 192..240)
  // Upper molded stone coping rail
  pb.fillRect(0, railTopY, W, 1, PAL.nearRim);
  pb.fillRect(0, railTopY + 1, W, 2, PAL.nearHighlight);
  pb.fillRect(0, railTopY + 3, W, 2, PAL.nearStone);
  pb.fillRect(0, railTopY + 5, W, 1, PAL.nearBlack);

  // Carved stone balusters with open shadowed slots between them
  for (let x = 0; x < W; x += 12) {
    // Classic baroque hourglass stone baluster
    pb.fillRect(x + 2, railTopY + 6, 6, 3, PAL.nearMid);
    pb.fillRect(x + 3, railTopY + 9, 4, 6, PAL.nearStone);
    pb.fillRect(x + 2, railTopY + 15, 6, 5, PAL.nearMid);
    pb.fillRect(x + 3, railTopY + 20, 4, 4, PAL.nearDark);
    // Moonlit right-side specular highlight on each baluster
    pb.fillRect(x + 7, railTopY + 6, 1, 3, PAL.nearRim);
    pb.fillRect(x + 6, railTopY + 9, 1, 6, PAL.nearHighlight);
    pb.fillRect(x + 7, railTopY + 15, 1, 5, PAL.nearRim);
    // Deep shadow edge
    pb.fillRect(x + 2, railTopY + 6, 1, 18, PAL.nearBlack);
  }

  // Heavy lower stone plinth wall (y = 216..240) with beveled pixel masonry
  for (let py = railTopY + 24; py < wallBotY; py++) {
    for (let px = 0; px < W; px++) {
      const row = ((py - railTopY) >> 3) & 1;
      const bx = (px + row * 8) % 16;
      const by = (py - railTopY) % 8;
      if (py === railTopY + 24) pb.setPx(px, py, PAL.nearRim);
      else if (py === railTopY + 25) pb.setPx(px, py, PAL.nearHighlight);
      else if (bx === 0 || by === 0) pb.setPx(px, py, PAL.nearBlack);
      else if (by === 1) pb.setPx(px, py, PAL.nearMid);
      else pb.setPx(px, py, (px + py) % 7 === 0 ? PAL.nearDark : PAL.nearStone);
    }
  }

  // 3. Three Monumental Stone Terrace Plinths (every 160px) bearing Winged Gargoyles & Baroque Candelabras!
  for (let i = 0; i < 3; i++) {
    const pxCenter = i * 160 + 8;
    const pw = 28;
    const px0 = pxCenter - 14;
    const plinthTop = railTopY - 14;

    // Carved stone pedestal column
    pb.fillRect(px0, plinthTop, pw, wallBotY - plinthTop, PAL.nearStone, 255, true);
    pb.fillRect(px0, plinthTop, 2, wallBotY - plinthTop, PAL.nearBlack, 255, true);
    pb.fillRect(px0 + pw - 3, plinthTop, 2, wallBotY - plinthTop, PAL.nearHighlight, 255, true);
    pb.fillRect(px0 + pw - 1, plinthTop, 1, wallBotY - plinthTop, PAL.nearRim, 255, true);

    // Ornate inset gothic diamond panel on plinth face
    pb.fillRect(px0 + 6, plinthTop + 10, pw - 12, 24, PAL.nearDark, 255, true);
    pb.fillRect(px0 + 7, plinthTop + 11, pw - 14, 22, PAL.nearMid, 255, true);
    // Molded overhanging capital cap
    pb.fillRect(px0 - 3, plinthTop - 4, pw + 6, 4, PAL.nearHighlight, 255, true);
    pb.fillRect(px0 - 3, plinthTop - 5, pw + 6, 1, PAL.nearRim, 255, true);
    pb.fillRect(px0 - 2, plinthTop, pw + 4, 2, PAL.nearBlack, 255, true);

    // Alternate: Perched Winged Gargoyles on plinths 0 & 2, Grand Baroque Candelabra on plinth 1 + mid-bay!
    if (i === 0 || i === 2) {
      drawPixelGargoyle(pb, pxCenter, plinthTop - 5, i === 0);
    } else {
      candelabras.push(drawPixelBaroqueCandelabra(pb, pxCenter, plinthTop - 5));
    }

    // Secondary Baroque Candelabra perched at center of balustrade rail between plinths
    const midCx = pxCenter + 80;
    pb.fillRect(midCx - 8, railTopY - 3, 17, 4, PAL.nearHighlight, 255, true);
    pb.fillRect(midCx - 8, railTopY - 4, 17, 1, PAL.nearRim, 255, true);
    candelabras.push(drawPixelBaroqueCandelabra(pb, midCx, railTopY - 4));
  }

  return { canvas: pb.commit(), candelabras };
}

// ============================================================================
// LAYER 6: ROLLING BAYER-DITHERED CRIMSON-VIOLET VALLEY MIST STRIP
// ============================================================================

function buildLayer6Mist(): HTMLCanvasElement {
  const W = 512;
  const H = 84;
  const pb = new PixelBuffer(W, H);
  const mistRamp: readonly RGB[] = [PAL.mistDeep, PAL.mistMid, PAL.mistGlow];

  const period = 6;
  for (let y = 0; y < H; y++) {
    const ny = y / (H - 1);
    const vFade = Math.sin(ny * Math.PI);
    for (let x = 0; x < W; x++) {
      const nx = (x / W) * period;
      const n = fbmTileable(nx, y * 0.06, period, 606, 3);
      const density = (n - 0.32) * 1.9 * vFade;
      if (density <= 0.05) continue;
      if (!pb.bayerAlpha(x, y, Math.min(0.82, density))) continue;
      const col = pb.bayerPick(x, y, mistRamp, Math.min(0.99, density * 0.9 + (1 - ny) * 0.2));
      pb.setPx(x, y, col, 170);
    }
  }
  return pb.commit();
}

function getVelvetChateauLayers(): VelvetChateauLayers {
  if (cachedLayers) return cachedLayers;
  const l1 = buildLayer1Sky();
  const cloudsFarCanvas = buildCloudLayer(512, 107, 14, 118, 0.48, 1.15);
  const cloudsNearCanvas = buildCloudLayer(512, 239, 52, 156, 0.51, 1.32);
  const l3 = buildLayer3Castle();
  const l4 = buildLayer4Viaduct();
  const l5 = buildLayer5Balustrade();
  const mistCanvas = buildLayer6Mist();

  cachedLayers = {
    skyCanvas: l1.canvas,
    cloudsFarCanvas,
    cloudsNearCanvas,
    castleCanvas: l3.canvas,
    viaductCanvas: l4.canvas,
    balustradeCanvas: l5.canvas,
    mistCanvas,
    stars: l1.stars,
    castleWindows: l3.castleWindows,
    viaductBanners: l4.viaductBanners,
    candelabras: l5.candelabras,
    moonX: l1.moonX,
    moonY: l1.moonY,
    moonR: l1.moonR,
  };
  return cachedLayers;
}

// ============================================================================
// TILED PIXEL-SNAP BLIT HELPER
// ============================================================================

function drawTiledLayer(
  ctx: CanvasRenderingContext2D,
  img: HTMLCanvasElement,
  scrollPx: number,
  scale: number,
  viewportW: number,
  destY = 0
): void {
  const tileW = img.width * scale;
  const tileH = img.height * scale;
  const rawOffset = -((scrollPx * scale) % tileW);
  const startX = Math.floor(rawOffset > 0 ? rawOffset - tileW : rawOffset);
  for (let x = startX; x < viewportW + tileW; x += tileW) {
    ctx.drawImage(img, Math.round(x), Math.round(destY), Math.ceil(tileW), Math.ceil(tileH));
  }
}

// ============================================================================
// LIVE PIXEL-SNAPPED SPRITE OVERLAYS (BATS, CANDLES, BANNERS, PETALS, STARS)
// ============================================================================

function drawPixelBat(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  px: number,
  frame: number,
  large: boolean
): void {
  const bx = Math.round(x);
  const by = Math.round(y);
  ctx.fillStyle = '#0e0412';
  if (!large) {
    // Crisp 5x3 distant bat sprite
    ctx.fillRect(bx, by, px, px);
    if (frame === 0) {
      ctx.fillRect(bx - px, by - px, px, px);
      ctx.fillRect(bx - 2 * px, by - px, px, px);
      ctx.fillRect(bx + px, by - px, px, px);
      ctx.fillRect(bx + 2 * px, by - px, px, px);
    } else if (frame === 1) {
      ctx.fillRect(bx - px, by, px, px);
      ctx.fillRect(bx - 2 * px, by, px, px);
      ctx.fillRect(bx + px, by, px, px);
      ctx.fillRect(bx + 2 * px, by, px, px);
    } else {
      ctx.fillRect(bx - px, by + px, px, px);
      ctx.fillRect(bx - 2 * px, by + px, px, px);
      ctx.fillRect(bx + px, by + px, px, px);
      ctx.fillRect(bx + 2 * px, by + px, px, px);
    }
    return;
  }

  // Larger 9x5 foreground Gothic vampire bat with moonlit crimson wing edge
  ctx.fillRect(bx - px, by, 3 * px, 2 * px);
  const wingY = frame === 0 ? -2 : frame === 1 ? -1 : frame === 2 ? 0 : 1;
  // Left wing
  ctx.fillRect(bx - 2 * px, by + wingY * px, px, px);
  ctx.fillRect(bx - 3 * px, by + (wingY - (frame === 0 ? 1 : 0)) * px, 2 * px, px);
  ctx.fillRect(bx - 4 * px, by + (wingY + (frame === 3 ? 1 : 0)) * px, px, px);
  // Right wing
  ctx.fillRect(bx + 2 * px, by + wingY * px, px, px);
  ctx.fillRect(bx + 3 * px, by + (wingY - (frame === 0 ? 1 : 0)) * px, 2 * px, px);
  ctx.fillRect(bx + 5 * px, by + (wingY + (frame === 3 ? 1 : 0)) * px, px, px);
  // Crimson lunar highlight on wing crest
  ctx.fillStyle = '#a83858';
  ctx.fillRect(bx - 3 * px, by + (wingY - (frame === 0 ? 1 : 0)) * px, px, Math.max(1, px * 0.5));
  ctx.fillRect(bx + 3 * px, by + (wingY - (frame === 0 ? 1 : 0)) * px, px, Math.max(1, px * 0.5));
}

function drawPixelCandleFlame(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  px: number,
  time: number,
  phase: number
): void {
  const flick = Math.sin(time * 13 + phase) * 0.5 + Math.sin(time * 23 + phase * 1.7) * 0.5;
  const sway = flick > 0.35 ? 1 : flick < -0.35 ? -1 : 0;
  const tall = flick > 0 ? 1 : 0;

  // Warm pixelated golden candle halo (dither-like stepped squares)
  ctx.fillStyle = 'rgba(248, 174, 52, 0.16)';
  ctx.fillRect(Math.round(x - 4 * px), Math.round(y - 5 * px), Math.ceil(9 * px), Math.ceil(9 * px));
  ctx.fillStyle = 'rgba(255, 224, 130, 0.24)';
  ctx.fillRect(Math.round(x - 2 * px), Math.round(y - 3 * px), Math.ceil(5 * px), Math.ceil(5 * px));

  // Outer orange flame
  ctx.fillStyle = '#da5e20';
  ctx.fillRect(Math.round(x - px), Math.round(y - (2 + tall) * px), Math.ceil(3 * px), Math.ceil((3 + tall) * px));
  // Mid gold flame
  ctx.fillStyle = '#f8ae34';
  ctx.fillRect(Math.round(x), Math.round(y - (3 + tall) * px), Math.ceil(px), Math.ceil((3 + tall) * px));
  ctx.fillRect(Math.round(x + sway * px), Math.round(y - (4 + tall) * px), Math.ceil(px), Math.ceil(px));
  // White-gold flame core
  ctx.fillStyle = '#fff5cc';
  ctx.fillRect(Math.round(x), Math.round(y - px), Math.ceil(px), Math.ceil(px));
}

function drawFlutteringBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  px: number,
  time: number,
  phase: number
): void {
  // Gold rod bar
  ctx.fillStyle = '#d89e3a';
  ctx.fillRect(Math.round(x - px), Math.round(y), Math.ceil((w + 2) * px), Math.ceil(px));

  // Slice banner into horizontal strips with subtle pixel-stepped wind wave
  const strips = 8;
  const stripH = h / strips;
  for (let s = 0; s < strips; s++) {
    const t = s / (strips - 1);
    const wavePx = Math.round(Math.sin(time * 2.4 + phase + s * 0.65) * t * 2.2);
    const sy = Math.round(y + (1 + s * stripH) * px);
    const sx = Math.round(x + wavePx * px);
    const sh = Math.ceil(stripH * px + 0.5);

    // Tattered swallowtail notch at bottom strip
    if (s === strips - 1) {
      ctx.fillStyle = '#620c22';
      ctx.fillRect(sx, sy, Math.ceil(4 * px), sh);
      ctx.fillRect(sx + Math.round((w - 4) * px), sy, Math.ceil(4 * px), sh);
      continue;
    }

    // Main crimson velvet cloth + vertical fold shading + gold trim edges
    ctx.fillStyle = s % 2 === 0 ? '#620c22' : '#7b102c';
    ctx.fillRect(sx, sy, Math.ceil(w * px), sh);
    // Moonlit crimson ridge highlight
    ctx.fillStyle = '#a8183b';
    ctx.fillRect(sx + Math.round((w - 4) * px), sy, Math.ceil(2 * px), sh);
    // Gold embroidery borders
    ctx.fillStyle = '#d89e3a';
    ctx.fillRect(sx, sy, Math.ceil(px), sh);
    ctx.fillRect(sx + Math.round((w - 1) * px), sy, Math.ceil(px), sh);
    // Centered golden chateau crest diamond in upper-middle banner
    if (s === 2 || s === 3) {
      ctx.fillStyle = '#fcde7c';
      ctx.fillRect(sx + Math.round((w / 2 - 1) * px), sy, Math.ceil(2 * px), sh);
    }
  }
}

// ============================================================================
// PUBLIC RENDERER: 6-LAYER MOVING PIXEL-ART PARALLAX BACKDROP
// ============================================================================

export function drawVelvetChateauParallax(
  ctx: CanvasRenderingContext2D,
  _stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const layers = getVelvetChateauLayers();

  // Compute crisp pixel scale to fill viewport height seamlessly at true 240p art ratio
  const scale = viewportH / LOGICAL_H;
  const px = scale;

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Occasional dramatic gothic lightning pulse (brief luminous crimson-violet sky flash)
  const boltCycle = time % 11.4;
  const lightningFlash =
    (boltCycle > 9.1 && boltCycle < 9.22) || (boltCycle > 9.28 && boltCycle < 9.36)
      ? 0.26
      : 0;

  // --------------------------------------------------------------------------
  // LAYER 1: BAYER-DITHERED VELVET SKY, TWINKLING STARS & COLOSSAL BLOOD MOON
  // --------------------------------------------------------------------------
  const skyScroll = camX * 0.01;
  // Center the Blood Moon gracefully in the upper-right third of the viewport
  const skyTileW = layers.skyCanvas.width * scale;
  const moonScreenOffset =
    viewportW * 0.68 - layers.moonX * scale - ((skyScroll * scale) % skyTileW);
  const skyStartX =
    ((moonScreenOffset % skyTileW) + skyTileW) % skyTileW - skyTileW;
  for (let x = skyStartX; x < viewportW + skyTileW; x += skyTileW) {
    ctx.drawImage(
      layers.skyCanvas,
      Math.round(x),
      0,
      Math.ceil(skyTileW),
      Math.ceil(viewportH)
    );

    // Live twinkling cross-pixel stars anchored to sky tile
    for (let i = 0; i < layers.stars.length; i++) {
      const st = layers.stars[i];
      const sx = x + st.x * scale;
      if (sx < -8 || sx > viewportW + 8) continue;
      const tw = Math.sin(time * st.speed + st.phase);
      if (tw < -0.35) continue;
      const sy = st.y * scale;
      ctx.fillStyle = st.col;
      ctx.globalAlpha = tw > 0.45 ? 0.95 : 0.55;
      ctx.fillRect(Math.round(sx), Math.round(sy), Math.ceil(px), Math.ceil(px));
      if (st.size === 2 && tw > 0.25) {
        ctx.globalAlpha = 0.45;
        ctx.fillRect(Math.round(sx - px), Math.round(sy), Math.ceil(px), Math.ceil(px));
        ctx.fillRect(Math.round(sx + px), Math.round(sy), Math.ceil(px), Math.ceil(px));
        ctx.fillRect(Math.round(sx), Math.round(sy - px), Math.ceil(px), Math.ceil(px));
        ctx.fillRect(Math.round(sx), Math.round(sy + px), Math.ceil(px), Math.ceil(px));
      }
    }
    ctx.globalAlpha = 1;
  }

  // Subtle lightning illumination behind the storm clouds & castle skyline
  if (lightningFlash > 0) {
    ctx.fillStyle = `rgba(248, 182, 210, ${lightningFlash})`;
    ctx.fillRect(0, 0, viewportW, viewportH * 0.72);
  }

  // --------------------------------------------------------------------------
  // LAYER 2: CONTINUOUSLY DRIFTING DUAL-TIER MOONLIT STORM CLOUDS
  // --------------------------------------------------------------------------
  // Layer 2A: High wispy clouds drifting steadily across the Blood Moon
  drawTiledLayer(ctx, layers.cloudsFarCanvas, camX * 0.028 + time * 4.8, scale, viewportW, 0);

  // Distant tiny flapping bat flock silhouette gliding in front of the Blood Moon
  for (let b = 0; b < 7; b++) {
    const cycleW = viewportW + 140;
    const rawX = (b * 187 - time * (24 + (b % 3) * 8) - camX * 0.05) % cycleW;
    const bx = (rawX < 0 ? rawX + cycleW : rawX) - 70;
    const by = (46 + (b * 23) % 58 + Math.sin(time * 2.2 + b * 1.4) * 6) * scale;
    const frame = Math.floor(time * 8 + b * 2) % 3;
    drawPixelBat(ctx, bx, by, Math.max(2, px * 0.75), frame, false);
  }

  // Layer 2B: Lower billowing storm clouds with crimson-rose lunar crests
  drawTiledLayer(ctx, layers.cloudsNearCanvas, camX * 0.055 + time * 9.2, scale, viewportW, 0);

  // --------------------------------------------------------------------------
  // LAYER 3: CARPATHIAN CRAGS & ICONIC TOWERING VELVET BLOOD CHATEAU KEEP
  // --------------------------------------------------------------------------
  const castleScroll = camX * 0.085;
  drawTiledLayer(ctx, layers.castleCanvas, castleScroll, scale, viewportW, 0);

  // Live flickering golden & ruby candlelit windows across the distant Chateau towers!
  const castleTileW = layers.castleCanvas.width * scale;
  const cOff = -((castleScroll * scale) % castleTileW);
  const cStartX = Math.floor(cOff > 0 ? cOff - castleTileW : cOff);
  for (let tileX = cStartX; tileX < viewportW + castleTileW; tileX += castleTileW) {
    for (let i = 0; i < layers.castleWindows.length; i++) {
      const win = layers.castleWindows[i];
      const wx = tileX + win.x * scale;
      if (wx < -20 || wx > viewportW + 20) continue;
      const pulse = 0.55 + Math.sin(time * 5.2 + win.phase) * 0.25 + Math.sin(time * 11.7 + win.phase * 2) * 0.2;
      ctx.fillStyle = win.ruby
        ? `rgba(224, 48, 86, ${0.22 * pulse})`
        : `rgba(255, 214, 102, ${0.24 * pulse})`;
      ctx.fillRect(
        Math.round(wx - px),
        Math.round(win.y * scale - px),
        Math.ceil((win.w + 2) * scale),
        Math.ceil((win.h + 2) * scale)
      );
      if (pulse > 0.78) {
        ctx.fillStyle = win.ruby ? '#ff6b8b' : '#fff7d4';
        ctx.fillRect(Math.round(wx), Math.round(win.y * scale), Math.ceil(win.w * scale * 0.5), Math.ceil(scale));
      }
    }
  }

  // Soft distant crimson-plum mist veil separating Chateau Keep from Mid Viaduct
  drawTiledLayer(
    ctx,
    layers.mistCanvas,
    camX * 0.12 - time * 6.5,
    scale,
    viewportW,
    144 * scale
  );

  // --------------------------------------------------------------------------
  // LAYER 4: MID-DISTANCE RUINED CHATEAU VIADUCT, ROSE WINDOWS & DEAD PINES
  // --------------------------------------------------------------------------
  const viaductScroll = camX * 0.165;
  drawTiledLayer(ctx, layers.viaductCanvas, viaductScroll, scale, viewportW, 0);

  // Live wind-fluttering crimson velvet chateau banners hanging from viaduct piers
  const vTileW = layers.viaductCanvas.width * scale;
  const vOff = -((viaductScroll * scale) % vTileW);
  const vStartX = Math.floor(vOff > 0 ? vOff - vTileW : vOff);
  for (let tileX = vStartX; tileX < viewportW + vTileW; tileX += vTileW) {
    for (let i = 0; i < layers.viaductBanners.length; i++) {
      const ban = layers.viaductBanners[i];
      const bx = tileX + ban.x * scale;
      if (bx < -80 || bx > viewportW + 80) continue;
      drawFlutteringBanner(ctx, bx, ban.y * scale, ban.w, ban.h, px, time, ban.phase);
    }
  }

  // Mid-ground larger flapping Gothic vampire bats swooping past the viaduct arches!
  for (let b = 0; b < 5; b++) {
    const cycleW = viewportW + 220;
    const rawX = (b * 263 - time * (52 + (b % 3) * 14) - camX * 0.21) % cycleW;
    const bx = (rawX < 0 ? rawX + cycleW : rawX) - 110;
    const by = (102 + (b * 29) % 62 + Math.sin(time * 3.4 + b * 2.1) * 9) * scale;
    const frame = Math.floor(time * 10 + b) % 4;
    drawPixelBat(ctx, bx, by, Math.max(2, px * 0.85), frame, true);
  }

  // --------------------------------------------------------------------------
  // LAYER 5: NEAR BALUSTRADE, WINGED GARGOYLES, IRON GATES & CANDELABRAS
  // --------------------------------------------------------------------------
  const balScroll = camX * 0.265;
  drawTiledLayer(ctx, layers.balustradeCanvas, balScroll, scale, viewportW, 0);

  // Live animated pixel candle flames flickering atop every Baroque candelabra!
  const bTileW = layers.balustradeCanvas.width * scale;
  const bOff = -((balScroll * scale) % bTileW);
  const bStartX = Math.floor(bOff > 0 ? bOff - bTileW : bOff);
  for (let tileX = bStartX; tileX < viewportW + bTileW; tileX += bTileW) {
    for (let i = 0; i < layers.candelabras.length; i++) {
      const cand = layers.candelabras[i];
      const cx = tileX + cand.x * scale;
      if (cx < -60 || cx > viewportW + 60) continue;
      // Left, tall center, and right taper flames
      drawPixelCandleFlame(ctx, cx - cand.spread * scale, (cand.y + 3) * scale, px, time, cand.phase);
      drawPixelCandleFlame(ctx, cx, cand.y * scale, px, time, cand.phase + 1.3);
      drawPixelCandleFlame(ctx, cx + cand.spread * scale, (cand.y + 3) * scale, px, time, cand.phase + 2.7);
    }
  }

  // --------------------------------------------------------------------------
  // LAYER 6: LIVING ATMOSPHERE — ROLLING VALLEY MIST, ROSE PETALS & EMBERS
  // --------------------------------------------------------------------------
  drawTiledLayer(
    ctx,
    layers.mistCanvas,
    camX * 0.34 + time * 14.0,
    scale,
    viewportW,
    172 * scale
  );

  // Swirling crimson velvet rose petals drifting diagonally through the moonlit breeze
  for (let i = 0; i < 24; i++) {
    const cycleW = viewportW + 80;
    const cycleH = viewportH + 40;
    const seed = i * 97.3;
    const rx = ((i * 113 - time * (26 + (i % 4) * 9) - camX * 0.38) % cycleW + cycleW) % cycleW - 40;
    const ry = ((i * 61 + time * (16 + (i % 3) * 7) + Math.sin(time * 2.1 + seed) * 14) % cycleH + cycleH) % cycleH - 20;
    const tumble = Math.floor(time * 5 + i) % 3;
    ctx.fillStyle = i % 3 === 0 ? '#df2d4e' : i % 3 === 1 ? '#a81637' : '#f47292';
    const pw = tumble === 0 ? 2 : tumble === 1 ? 2 : 1;
    const ph = tumble === 0 ? 1 : 2;
    ctx.fillRect(Math.round(rx), Math.round(ry), Math.ceil(pw * px * 0.8), Math.ceil(ph * px * 0.8));
    if (tumble === 0) {
      ctx.fillStyle = '#ff9cb4';
      ctx.fillRect(Math.round(rx), Math.round(ry), Math.ceil(px * 0.65), Math.ceil(px * 0.65));
    }
  }

  // Gently rising warm golden candle-ember motes
  for (let i = 0; i < 16; i++) {
    const cycleW = viewportW + 40;
    const ex = ((i * 149 - camX * 0.32 + Math.sin(time * 1.4 + i) * 18) % cycleW + cycleW) % cycleW - 20;
    const ey = viewportH - (((time * (18 + (i % 4) * 6) + i * 53) % (viewportH * 0.62)));
    const alpha = 0.35 + Math.sin(time * 4.5 + i * 1.9) * 0.35;
    ctx.fillStyle = `rgba(255, 226, 130, ${alpha.toFixed(2)})`;
    ctx.fillRect(Math.round(ex), Math.round(ey), Math.ceil(px * 0.75), Math.ceil(px * 0.75));
  }

  ctx.restore();
}

// ============================================================================
// OPEN PIXEL-ART TERRACE FRAMING ARCHITECTURE (WORLD SPACE)
// Leaves the entire 6-layer Blood Moon & Chateau vista sweeping and unobstructed
// while framing the grand balcony with delicate Gothic piers, draped crimson
// upper valances & flickering crystal candelabras.
// ============================================================================

export function drawVelvetChateauArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Pixel step size in world space so framing architecture matches crisp pixel-art aesthetic
  const P = 4;

  // 0. Subterranean Royal Wine-Cellar & Deep Blood-Crypt Vault Backdrop (below main floorY)
  if (worldH > floorY + 240) {
    const cellarTop = floorY + 14;
    const cellarH = worldH - cellarTop;
    ctx.fillStyle = '#0d0511';
    ctx.fillRect(0, cellarTop, worldW, cellarH);

    // Repeating vaulted burgundy-stone cellar bays with vintage wine casks & deep crypt arches
    const bayW = 240;
    for (let x = 0; x < worldW; x += bayW) {
      // Recessed gothic brick arch bay
      ctx.fillStyle = '#1b0c1f';
      ctx.fillRect(x + 18, cellarTop + 10, bayW - 36, cellarH - 24);
      // Vault rib stone piers
      ctx.fillStyle = '#2d1632';
      ctx.fillRect(x, cellarTop, 18, cellarH);
      ctx.fillStyle = '#4f2c52';
      ctx.fillRect(x + 14, cellarTop, 4, cellarH);
      // Pointed pixel-stepped vault arch header (Level 1 Cellar & Level 2 Deep Crypt)
      for (const tierY of [cellarTop + 14, floorY + 186]) {
        if (tierY + 40 > worldH) continue;
        ctx.fillStyle = '#26122b';
        ctx.fillRect(x + 18, tierY, bayW - 36, 12);
        ctx.fillStyle = '#3f2044';
        ctx.fillRect(x + 18, tierY + 12, 36, 12);
        ctx.fillRect(x + bayW - 54, tierY + 12, 36, 12);
        ctx.fillRect(x + 18, tierY + 24, 18, 12);
        ctx.fillRect(x + bayW - 36, tierY + 24, 18, 12);
        // Gilded keystone diamond
        ctx.fillStyle = '#9c6922';
        ctx.fillRect(x + bayW / 2 - 6, tierY + 4, 12, 10);
        ctx.fillStyle = '#d49b38';
        ctx.fillRect(x + bayW / 2 - 3, tierY + 6, 6, 6);
      }

      // Vintage oak wine casks resting in the Upper Wine-Cellar niche!
      const caskY = floorY + 114;
      for (const ox of [54, 134]) {
        ctx.fillStyle = '#2d1115';
        ctx.fillRect(x + ox, caskY, 52, 36);
        ctx.fillStyle = '#4e1f22';
        ctx.fillRect(x + ox + 4, caskY + 4, 44, 28);
        // Iron barrel hoops
        ctx.fillStyle = '#5e3c14';
        ctx.fillRect(x + ox + 10, caskY, 4, 36);
        ctx.fillRect(x + ox + 38, caskY, 4, 36);
        // Crimson wax barrel seal
        ctx.fillStyle = '#9c1234';
        ctx.fillRect(x + ox + 22, caskY + 14, 8, 8);
      }

      // Subtle flickering cellar wall candle between bays
      const cx = x + bayW / 2;
      const cy = floorY + 84;
      const flick = Math.sin(time * 10 + x * 0.03) > 0 ? 1 : 0;
      ctx.fillStyle = 'rgba(248, 174, 52, 0.12)';
      ctx.fillRect(cx - 16, cy - 18, 32, 32);
      ctx.fillStyle = '#d49b38';
      ctx.fillRect(cx - 4, cy + 2, 8, 4);
      ctx.fillStyle = '#da5e20';
      ctx.fillRect(cx - 2, cy - 6 - flick * 2, 4, 8 + flick * 2);
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(cx - 1, cy - 3, 2, 4);
    }
  }

  // 1. Widely spaced slender Gothic colonnade piers (every 560px) — keeps 90%+ vista wide open!
  const baySpan = 560;
  for (let x = 220; x < worldW - 140; x += baySpan) {
    // Slender weathered burgundy-slate fluted pier
    ctx.fillStyle = 'rgba(28, 13, 30, 0.72)';
    ctx.fillRect(x, 42, 24, floorY - 42);
    // Moonlit silver-rose right edge & dark shadow left edge
    ctx.fillStyle = 'rgba(138, 86, 114, 0.55)';
    ctx.fillRect(x + 20, 42, P, floorY - 42);
    ctx.fillStyle = 'rgba(12, 5, 16, 0.8)';
    ctx.fillRect(x, 42, P, floorY - 42);

    // Gilded Gothic capital & stone plinth base
    ctx.fillStyle = '#9c6922';
    ctx.fillRect(x - 6, 42, 36, 8);
    ctx.fillStyle = '#f5cf6b';
    ctx.fillRect(x - 6, 42, 36, 3);
    ctx.fillStyle = 'rgba(42, 22, 44, 0.85)';
    ctx.fillRect(x - 8, floorY - 24, 40, 24);
    ctx.fillStyle = 'rgba(154, 102, 34, 0.65)';
    ctx.fillRect(x - 8, floorY - 24, 40, 4);

    // Pulled-back crimson velvet corner swag curtains tucked high at pier top
    for (let s = 0; s < 5; s++) {
      const swW = (5 - s) * 14;
      const sy = 44 + s * 7;
      ctx.fillStyle = s % 2 === 0 ? 'rgba(98, 12, 34, 0.78)' : 'rgba(138, 18, 46, 0.72)';
      ctx.fillRect(x + 24, sy, swW, 7);
      ctx.fillRect(x - swW, sy, swW, 7);
      ctx.fillStyle = 'rgba(216, 158, 58, 0.75)';
      ctx.fillRect(x + 24 + swW - 6, sy + 4, 6, 3);
      ctx.fillRect(x - swW, sy + 4, 6, 3);
    }

    // Delicate suspended pixel-art Gothic crystal & gold chandelier centered high in bay
    const cx = x + baySpan / 2;
    if (cx < worldW - 180) {
      const sway = Math.round(Math.sin(time * 0.9 + x * 0.01) * 2);
      const chY = 94;
      ctx.fillStyle = '#5e3c14';
      ctx.fillRect(cx - 2 + sway * 0.3, 38, 4, chY - 38);
      ctx.fillStyle = '#d49b38';
      for (let cy = 44; cy < chY; cy += 12) {
        ctx.fillRect(cx - 2 + sway * 0.4, cy, 4, 4);
      }

      const bx = cx + sway;
      ctx.fillStyle = '#9c6922';
      ctx.fillRect(bx - 36, chY, 72, 6);
      ctx.fillStyle = '#f5cf6b';
      ctx.fillRect(bx - 36, chY, 72, 2);
      ctx.fillRect(bx - 16, chY + 6, 32, 4);
      ctx.fillRect(bx - 4, chY + 10, 8, 8);

      ctx.fillStyle = 'rgba(255, 240, 200, 0.65)';
      for (const ox of [-28, -14, 0, 14, 28]) {
        ctx.fillRect(bx + ox - 2, chY + 8, 4, 8);
      }

      for (const ox of [-32, -16, 0, 16, 32]) {
        const candleTop = chY - (ox === 0 ? 16 : 10);
        ctx.fillStyle = '#f8d4a8';
        ctx.fillRect(bx + ox - 2, candleTop, 4, chY - candleTop);
        const flick = Math.sin(time * 12 + ox + x) > 0 ? 1 : 0;
        ctx.fillStyle = 'rgba(248, 174, 52, 0.14)';
        ctx.fillRect(bx + ox - 12, candleTop - 14, 24, 24);
        ctx.fillStyle = '#da5e20';
        ctx.fillRect(bx + ox - 2, candleTop - 8 - flick * 2, 4, 8 + flick * 2);
        ctx.fillStyle = '#fff5cc';
        ctx.fillRect(bx + ox - 1, candleTop - 4, 2, 4);
      }
    }
  }

  // 2. Slim gilded baroque ceiling crown rail along very top (only 38px tall — sky stays wide open!)
  ctx.fillStyle = '#180716';
  ctx.fillRect(0, 0, worldW, 34);
  ctx.fillStyle = '#5e3c14';
  ctx.fillRect(0, 34, worldW, 4);
  ctx.fillStyle = '#d49b38';
  ctx.fillRect(0, 38, worldW, 3);
  ctx.fillStyle = '#f5cf6b';
  for (let x = 0; x < worldW; x += 32) {
    ctx.fillRect(x + 8, 34, 12, 3);
  }

  ctx.restore();
}

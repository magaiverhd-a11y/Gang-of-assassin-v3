import { StageDef } from './types';

// ============================================================================
// SUNKEN PELAGIA — DROWNED CATHEDRAL (TEAL & GOLD)
// 3-TECHNIQUE MIXED-MEDIA PARALLAX BACKDROP ENGINE
// Symphony of the Night–inspired gothic-illustration underwater cathedral:
//
//   1. FAR BACKGROUND = HAND-PAINTED (Full-res smooth brushwork, NO pixels)
//      - Deep abyssal sky-water (0.01), single ocean-surface light breach &
//        volumetric caustic rays, marine current clouds (0.03), atmospheric
//        sunken sea-mounts & abyssal canyon ridges (0.06), far ocean haze.
//   2. STRUCTURES = INK ILLUSTRATION (Full-res antique engraving + wash)
//      - Main focal landmark: Great Drowned Cathedral of Pelagia (0.12) with
//        cracked ribbed dome, leaning twin spires, rose window, flying
//        buttresses, watercolor teal/gold washes, clean lit faces, directional
//        hatching & deep cross-hatching.
//      - Mid architecture: Ruined Submerged Aqueduct & Colonnade (0.25) with
//        tarnished gold capitals, glowing sanctuary alcoves & fractured spans.
//   3. EVERYTHING ELSE = DETAILED PIXEL ART (270p crisp nearest-neighbour)
//      - Bayer-dithered low seabed mist, near foreground (0.60) with unique
//        gnarled giant kelp trees, gorgonian coral fans, carved drowned-seraph
//        statue, broken bronze balustrade, glowing pearl lanterns & crystals,
//        multi-depth live creatures (manta rays, fish schools, pixel jellies),
//        rising bubbles, golden marine spores & subtle edge foreground (1.08).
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

// Curated Drowned Cathedral Palette: Deep Abyssal Teal, Verdigris, Bioluminescent Cyan & Sunken Antique Gold
const PAL = {
  // Hand-painted abyssal waters (DARK low ambient so golden lights & surface breach pop!)
  waterTop: '#04141f',
  waterMid: '#030d18',
  waterDeep: '#01060c',
  waterHorizon: '#0b2b3b',
  breachCore: '#f4fffd',
  breachMid: '#8ef0e4',
  breachEdge: '#278e98',
  breachBloom: 'rgba(130, 236, 224, 0.32)',
  goldRayTint: 'rgba(248, 214, 128, 0.09)',

  // Current clouds / silt veils
  veilShadow: '#051622',
  veilMid: '#0d2b3c',
  veilLit: '#256074',
  veilRim: '#8be8dc',

  // Atmospheric perspective sea-mounts (farther = lighter, hazier, cooler teal)
  ridgeFar: '#163c4c',
  ridgeMid: '#0e2c3a',
  ridgeNear: '#081e2a',
  ridgeRim: '#5cc8c4',

  // Ink-engraving washes (teal-slate stone + verdigris + antique sunken gold; lit faces clean & pale!)
  inkLine: '#030b11',
  inkHatch: 'rgba(3, 12, 19, 0.62)',
  washLit: '#86c6c2',
  washMid: '#2c6670',
  washShadow: '#12333f',
  washDeep: '#071b24',
  washRoofLit: '#3a7f7a',
  washRoofDark: '#0e2d34',
  goldWashLit: '#f2cf7e',
  goldWashMid: '#b58435',
  goldWashDark: '#583b14',

  // Glowing golden cathedral windows & pearl sanctuary beacons
  winCore: '#fff9dc',
  winGold: '#f7c95c',
  winBloom: 'rgba(247, 196, 82, 0.42)',
  pearlBloom: 'rgba(94, 234, 212, 0.36)',

  // Crisp pixel-art limited ramps (darker than mid-ground, sharp outlines, rim-lit toward surface breach!)
  pxOutline: [3, 10, 15] as RGB,
  pxStoneDark: [10, 24, 32] as RGB,
  pxStoneMid: [22, 48, 58] as RGB,
  pxStoneLight: [46, 86, 94] as RGB,
  pxStoneRim: [122, 204, 198] as RGB,

  pxGoldDark: [64, 42, 14] as RGB,
  pxGoldMid: [132, 92, 30] as RGB,
  pxGoldBright: [208, 158, 62] as RGB,
  pxGoldRim: [252, 228, 148] as RGB,

  pxKelpDark: [6, 26, 28] as RGB,
  pxKelpMid: [14, 52, 50] as RGB,
  pxKelpLight: [32, 96, 84] as RGB,
  pxKelpRim: [104, 206, 178] as RGB,

  pxCoralDark: [56, 22, 34] as RGB,
  pxCoralMid: [118, 42, 56] as RGB,
  pxCoralBright: [188, 86, 88] as RGB,
  pxCoralTip: [248, 178, 126] as RGB,

  pxMossDark: [10, 42, 38] as RGB,
  pxMossLight: [42, 124, 104] as RGB,

  pxCrystalDark: [16, 76, 96] as RGB,
  pxCrystalMid: [42, 156, 176] as RGB,
  pxCrystalBright: [118, 234, 232] as RGB,
  pxCrystalCore: [224, 255, 252] as RGB,

  pxMistDeep: [8, 34, 46] as RGB,
  pxMistMid: [24, 78, 92] as RGB,
} as const;

interface PelagiaLightPoint {
  x: number;
  y: number;
  radius: number;
  kind: 'gold' | 'pearl';
  phase: number;
}

interface BakedLandmark {
  canvas: HTMLCanvasElement;
  lights: PelagiaLightPoint[];
}

interface PelagiaCache {
  paintSky: HTMLCanvasElement;
  paintClouds: HTMLCanvasElement;
  paintMounts: HTMLCanvasElement;
  landmarks: Partial<Record<number, BakedLandmark>>;
  inkAqueduct: HTMLCanvasElement;
  inkAqueductLights: PelagiaLightPoint[];
  pxLowMist: HTMLCanvasElement;
  pxNearFg: HTMLCanvasElement;
  pxNearLights: PelagiaLightPoint[];
  pxCloseFg: HTMLCanvasElement;
  pxNearW: number;
  pxCloseW: number;
}

let pelagiaCache: PelagiaCache | null = null;

function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function tileWrap(offset: number, tileW: number): number {
  return ((offset % tileW) + tileW) % tileW;
}

// ============================================================================
// PIXEL BUFFER HELPERS (For Technique 3: Detailed Pixel Art Layers)
// ============================================================================
class PixelBuf {
  readonly w: number;
  readonly h: number;
  readonly data: Uint8ClampedArray;
  private readonly img: ImageData;

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d')!;
    this.img = ctx.createImageData(w, h);
    this.data = this.img.data;
  }

  set(x: number, y: number, rgb: RGB, a = 255): void {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    if (iy < 0 || iy >= this.h) return;
    const wx = ((ix % this.w) + this.w) % this.w;
    const idx = (iy * this.w + wx) * 4;
    if (a >= 255 || this.data[idx + 3] === 0) {
      this.data[idx] = rgb[0];
      this.data[idx + 1] = rgb[1];
      this.data[idx + 2] = rgb[2];
      this.data[idx + 3] = a;
    } else if (a > 0) {
      const f = a / 255;
      this.data[idx] = Math.round(this.data[idx] * (1 - f) + rgb[0] * f);
      this.data[idx + 1] = Math.round(this.data[idx + 1] * (1 - f) + rgb[1] * f);
      this.data[idx + 2] = Math.round(this.data[idx + 2] * (1 - f) + rgb[2] * f);
      this.data[idx + 3] = Math.min(255, Math.round(this.data[idx + 3] + a * (1 - this.data[idx + 3] / 255)));
    }
  }

  has(x: number, y: number): boolean {
    const iy = Math.floor(y);
    if (iy < 0 || iy >= this.h) return false;
    const wx = ((Math.floor(x) % this.w) + this.w) % this.w;
    return this.data[(iy * this.w + wx) * 4 + 3] > 20;
  }

  rect(x: number, y: number, w: number, h: number, rgb: RGB, a = 255): void {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    for (let yy = y0; yy < y0 + Math.floor(h); yy++) {
      for (let xx = x0; xx < x0 + Math.floor(w); xx++) {
        this.set(xx, yy, rgb, a);
      }
    }
  }

  disc(cx: number, cy: number, r: number, rgb: RGB, a = 255): void {
    const rr = r * r;
    for (let dy = -Math.ceil(r); dy <= Math.ceil(r); dy++) {
      for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++) {
        if (dx * dx + dy * dy <= rr) {
          this.set(cx + dx, cy + dy, rgb, a);
        }
      }
    }
  }

  line(x0: number, y0: number, x1: number, y1: number, rgb: RGB, thickness = 1): void {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = x0 + (x1 - x0) * t;
      const py = y0 + (y1 - y0) * t;
      if (thickness <= 1) {
        this.set(px, py, rgb);
      } else {
        this.disc(px, py, thickness * 0.5, rgb);
      }
    }
  }

  addCrispOutline(outlineColor: RGB): void {
    const snap = new Uint8ClampedArray(this.data);
    for (let y = 1; y < this.h - 1; y++) {
      for (let x = 0; x < this.w; x++) {
        const idx = (y * this.w + x) * 4;
        if (snap[idx + 3] > 20) continue;
        const xl = (x - 1 + this.w) % this.w;
        const xr = (x + 1) % this.w;
        const n1 = snap[(y * this.w + xl) * 4 + 3] > 20;
        const n2 = snap[(y * this.w + xr) * 4 + 3] > 20;
        const n3 = snap[((y - 1) * this.w + x) * 4 + 3] > 20;
        const n4 = snap[((y + 1) * this.w + x) * 4 + 3] > 20;
        if (n1 || n2 || n3 || n4) {
          this.data[idx] = outlineColor[0];
          this.data[idx + 1] = outlineColor[1];
          this.data[idx + 2] = outlineColor[2];
          this.data[idx + 3] = 255;
        }
      }
    }
  }

  toCanvas(): HTMLCanvasElement {
    const c = makeCanvas(this.w, this.h);
    c.getContext('2d')!.putImageData(this.img, 0, 0);
    return c;
  }
}

// ============================================================================
// TECHNIQUE 1: HAND-PAINTED FAR BACKGROUND (Smooth Painterly Brushwork)
// ============================================================================
function bakePaintedSky(): HTMLCanvasElement {
  const c = makeCanvas(PAINT_W, PAINT_H);
  const ctx = c.getContext('2d')!;
  const rng = makeRng(44101);

  // Base deep abyssal teal-indigo gradient (calm low-contrast mid-band, dark depths)
  const g = ctx.createLinearGradient(0, 0, 0, PAINT_H);
  g.addColorStop(0, '#072230');
  g.addColorStop(0.24, PAL.waterTop);
  g.addColorStop(0.54, PAL.waterMid);
  g.addColorStop(0.78, PAL.waterHorizon);
  g.addColorStop(1, PAL.waterDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PAINT_W, PAINT_H);

  // Visible painterly brushwork strokes tiled horizontally across seamless width
  const strokes = [
    'rgba(18, 72, 86, 0.14)',
    'rgba(8, 34, 48, 0.22)',
    'rgba(46, 134, 138, 0.08)',
    'rgba(220, 178, 92, 0.04)',
    'rgba(2, 10, 16, 0.24)',
  ];
  for (let i = 0; i < 240; i++) {
    const sx = rng() * PAINT_W;
    const sy = rng() * PAINT_H;
    const sw = 120 + rng() * 260;
    const sh = 14 + rng() * 44;
    const ang = -0.14 + rng() * 0.28;
    const col = strokes[Math.floor(rng() * strokes.length)];
    for (const wrap of [-PAINT_W, 0, PAINT_W]) {
      ctx.save();
      ctx.translate(sx + wrap, sy);
      ctx.rotate(ang);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(0, 0, sw * 0.5, sh * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // SINGLE MAIN LIGHT SOURCE: Broken Ocean Surface Moon/Sun Breach at top-right-center (x = 76% W, y = 7% H)
  const sunX = PAINT_W * 0.72;
  const sunY = PAINT_H * 0.06;

  // Wide oceanic surface glow bloom
  const outerGlow = ctx.createRadialGradient(sunX, sunY, 18, sunX, sunY + 40, PAINT_W * 0.44);
  outerGlow.addColorStop(0, 'rgba(218, 255, 248, 0.44)');
  outerGlow.addColorStop(0.22, 'rgba(84, 212, 204, 0.24)');
  outerGlow.addColorStop(0.55, 'rgba(22, 92, 110, 0.09)');
  outerGlow.addColorStop(1, 'rgba(4, 18, 28, 0)');
  ctx.fillStyle = outerGlow;
  ctx.fillRect(0, 0, PAINT_W, PAINT_H);

  // Rippling hand-painted ocean surface ceiling canopy along very top edge
  ctx.save();
  for (let i = 0; i < 64; i++) {
    const rx = (i / 64) * PAINT_W;
    const dist = Math.abs(rx - sunX);
    const bright = Math.max(0, 1 - dist / 420);
    const w = 48 + rng() * 90;
    const h = 6 + rng() * 12;
    ctx.fillStyle =
      bright > 0.45
        ? `rgba(216, 255, 248, ${0.16 + bright * 0.34})`
        : `rgba(38, 128, 140, ${0.08 + bright * 0.14})`;
    ctx.beginPath();
    ctx.ellipse(rx, 8 + rng() * 24, w * 0.5, h * 0.5, -0.04 + rng() * 0.08, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Soft painterly diagonal volumetric light shafts descending from the single surface breach
  const raySpecs = [
    { offX: -140, wTop: 65, wBot: 240, skew: -210, alpha: 0.085, tint: 'teal' },
    { offX: -45, wTop: 95, wBot: 310, skew: -145, alpha: 0.125, tint: 'teal' },
    { offX: 30, wTop: 55, wBot: 195, skew: -85, alpha: 0.09, tint: 'gold' },
    { offX: 110, wTop: 80, wBot: 265, skew: -25, alpha: 0.095, tint: 'teal' },
    { offX: 190, wTop: 50, wBot: 185, skew: 40, alpha: 0.065, tint: 'teal' },
  ];
  for (const r of raySpecs) {
    const rg = ctx.createLinearGradient(sunX + r.offX, 0, sunX + r.offX + r.skew, PAINT_H * 0.88);
    if (r.tint === 'gold') {
      rg.addColorStop(0, `rgba(252, 232, 168, ${r.alpha * 1.1})`);
      rg.addColorStop(0.45, `rgba(148, 234, 224, ${r.alpha * 0.55})`);
      rg.addColorStop(1, 'rgba(12, 54, 68, 0)');
    } else {
      rg.addColorStop(0, `rgba(186, 252, 246, ${r.alpha * 1.25})`);
      rg.addColorStop(0.5, `rgba(68, 188, 194, ${r.alpha * 0.5})`);
      rg.addColorStop(1, 'rgba(6, 28, 40, 0)');
    }
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(sunX + r.offX - r.wTop * 0.5, 0);
    ctx.lineTo(sunX + r.offX + r.wTop * 0.5, 0);
    ctx.lineTo(sunX + r.offX + r.skew + r.wBot * 0.5, PAINT_H * 0.92);
    ctx.lineTo(sunX + r.offX + r.skew - r.wBot * 0.5, PAINT_H * 0.92);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle luminous ocean-surface focal oval core
  const core = ctx.createRadialGradient(sunX, 18, 4, sunX, 24, 155);
  core.addColorStop(0, 'rgba(255, 255, 248, 0.72)');
  core.addColorStop(0.35, 'rgba(148, 244, 234, 0.36)');
  core.addColorStop(1, 'rgba(32, 134, 148, 0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.ellipse(sunX, 24, 160, 48, 0, 0, Math.PI * 2);
  ctx.fill();

  return c;
}

function bakePaintedCurrentVeils(): HTMLCanvasElement {
  // Seamless hand-painted underwater current clouds & silt plumes (0.03 parallax)
  const c = makeCanvas(PAINT_W, PAINT_H);
  const ctx = c.getContext('2d')!;
  const rng = makeRng(44109);

  const bands = [
    { y: 120, count: 14, rX: 145, rY: 36, alpha: 0.22 },
    { y: 225, count: 12, rX: 170, rY: 42, alpha: 0.16 },
    { y: 470, count: 14, rX: 195, rY: 50, alpha: 0.18 },
  ];

  for (const b of bands) {
    for (let i = 0; i < b.count; i++) {
      const cx = (i / b.count) * PAINT_W + (rng() - 0.5) * 90;
      const cy = b.y + (rng() - 0.5) * 44;
      const rx = b.rX * (0.72 + rng() * 0.55);
      const ry = b.rY * (0.7 + rng() * 0.48);

      for (const wrap of [-PAINT_W, 0, PAINT_W]) {
        // Dark underbelly
        const ug = ctx.createRadialGradient(cx + wrap, cy + ry * 0.25, rx * 0.1, cx + wrap, cy + ry * 0.2, rx);
        ug.addColorStop(0, `rgba(4, 18, 28, ${b.alpha * 1.4})`);
        ug.addColorStop(0.65, `rgba(8, 30, 44, ${b.alpha * 0.7})`);
        ug.addColorStop(1, 'rgba(4, 18, 28, 0)');
        ctx.fillStyle = ug;
        ctx.beginPath();
        ctx.ellipse(cx + wrap, cy + ry * 0.18, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();

        // Top-lit sea-foam / cyan current crest facing surface light
        const lg = ctx.createRadialGradient(
          cx + wrap + rx * 0.14,
          cy - ry * 0.34,
          rx * 0.05,
          cx + wrap,
          cy - ry * 0.18,
          rx * 0.78
        );
        lg.addColorStop(0, `rgba(148, 240, 232, ${b.alpha * 0.72})`);
        lg.addColorStop(0.55, `rgba(42, 132, 146, ${b.alpha * 0.32})`);
        lg.addColorStop(1, 'rgba(18, 66, 82, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.ellipse(cx + wrap + rx * 0.08, cy - ry * 0.22, rx * 0.78, ry * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  return c;
}

function bakePaintedSeaMounts(): HTMLCanvasElement {
  // Seamless hand-painted far sunken sea-mounts & abyssal canyon ridges (0.06 parallax)
  // Atmospheric perspective: farther ridge is lighter, hazier, cooler teal; nearer ridge is darker
  const c = makeCanvas(PAINT_W, PAINT_H);
  const ctx = c.getContext('2d')!;
  const rng = makeRng(44123);

  const drawRidge = (
    baseY: number,
    amp: number,
    harmonics: readonly [number, number, number][],
    topCol: string,
    botCol: string,
    rimAlpha: number
  ) => {
    const pts: Array<[number, number]> = [];
    const segs = 128;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const x = t * PAINT_W;
      let y = baseY;
      for (const [freq, phase, weight] of harmonics) {
        y -= Math.sin(t * Math.PI * 2 * freq + phase) * amp * weight;
        y -= Math.abs(Math.cos(t * Math.PI * 2 * freq * 0.5 + phase * 1.3)) * amp * weight * 0.38;
      }
      pts.push([x, y]);
    }

    const grad = ctx.createLinearGradient(0, baseY - amp * 1.6, 0, PAINT_H);
    grad.addColorStop(0, topCol);
    grad.addColorStop(0.45, botCol);
    grad.addColorStop(1, '#020b12');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, PAINT_H);
    for (const [x, y] of pts) ctx.lineTo(x, y);
    ctx.lineTo(PAINT_W, PAINT_H);
    ctx.closePath();
    ctx.fill();

    // Soft painterly rim light on upper-right facing slopes (facing the main surface breach!)
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      const slope = y1 - y0;
      if (slope > -0.6) {
        // Right/top-facing ridge slope catches oceanic surface rim glow
        ctx.strokeStyle = `rgba(136, 232, 224, ${rimAlpha})`;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(x0, y0 + 1.5);
        ctx.lineTo(x1, y1 + 1.5);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Painterly shadowed ridge facets inside mass
    ctx.save();
    ctx.clip();
    for (let k = 0; k < 28; k++) {
      const px = rng() * PAINT_W;
      const py = baseY - amp * 0.6 + rng() * (PAINT_H - baseY + amp * 0.4);
      ctx.fillStyle = k % 3 === 0 ? 'rgba(104, 202, 200, 0.05)' : 'rgba(2, 12, 20, 0.18)';
      ctx.beginPath();
      ctx.ellipse(px, py, 60 + rng() * 110, 18 + rng() * 34, -0.3 + rng() * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  // Distant hazy sea-mount ridge (cooler, lighter, hazier!)
  drawRidge(
    PAINT_H * 0.64,
    92,
    [
      [2, 0.4, 0.55],
      [3, 2.1, 0.35],
      [5, 0.9, 0.18],
    ],
    '#1b4c5c',
    '#0d2e3d',
    0.26
  );

  // Soft far haze separating distant sea-mounts from mid sea-mounts
  const farHaze = ctx.createLinearGradient(0, PAINT_H * 0.44, 0, PAINT_H * 0.85);
  farHaze.addColorStop(0, 'rgba(30, 102, 114, 0)');
  farHaze.addColorStop(0.55, 'rgba(24, 88, 102, 0.24)');
  farHaze.addColorStop(1, 'rgba(6, 28, 40, 0)');
  ctx.fillStyle = farHaze;
  ctx.fillRect(0, PAINT_H * 0.44, PAINT_W, PAINT_H * 0.42);

  // Nearer submerged volcanic crags & sunken broken obelisk spires
  drawRidge(
    PAINT_H * 0.72,
    72,
    [
      [1, 1.3, 0.45],
      [3, 0.2, 0.36],
      [6, 2.8, 0.2],
    ],
    '#0e303e',
    '#061924',
    0.19
  );

  return c;
}

// ============================================================================
// TECHNIQUE 2: INK ILLUSTRATION STRUCTURES (Antique Book Engraving + Wash)
// Bold dark ink outlines, directional hatching on shadow sides, cross-hatching
// in deepest recesses, clean pale lit faces, teal/gold watercolor washes!
// ============================================================================
function drawInkHatchRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  spacing = 7,
  cross = false,
  alpha = 0.56
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = `rgba(3, 12, 19, ${alpha})`;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  for (let d = -h; d < w + h; d += spacing) {
    ctx.moveTo(x + d, y);
    ctx.lineTo(x + d - h * 0.55, y + h);
  }
  if (cross) {
    for (let d = -h; d < w + h; d += spacing * 1.15) {
      ctx.moveTo(x + d, y);
      ctx.lineTo(x + d + h * 0.55, y + h);
    }
  }
  ctx.stroke();
  ctx.restore();
}

function drawEngravedGothicWindow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  w: number,
  h: number,
  glowGold: boolean,
  lights?: PelagiaLightPoint[]
): void {
  const hw = w * 0.5;
  const archH = Math.min(h * 0.42, w * 0.72);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - hw, topY + h);
  ctx.lineTo(cx - hw, topY + archH);
  ctx.quadraticCurveTo(cx - hw, topY + archH * 0.25, cx, topY);
  ctx.quadraticCurveTo(cx + hw, topY + archH * 0.25, cx + hw, topY + archH);
  ctx.lineTo(cx + hw, topY + h);
  ctx.closePath();

  if (glowGold) {
    const wg = ctx.createLinearGradient(cx, topY, cx, topY + h);
    wg.addColorStop(0, PAL.winCore);
    wg.addColorStop(0.5, PAL.winGold);
    wg.addColorStop(1, '#c97e24');
    ctx.fillStyle = wg;
    ctx.fill();
    if (lights) {
      lights.push({ x: cx, y: topY + h * 0.5, radius: Math.max(w, h) * 1.15, kind: 'gold', phase: cx * 0.03 });
    }
  } else {
    ctx.fillStyle = PAL.washDeep;
    ctx.fill();
  }

  // Bold ink outline & delicate gothic mullion tracery
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(cx, topY + 2);
  ctx.lineTo(cx, topY + h);
  ctx.moveTo(cx - hw, topY + archH);
  ctx.lineTo(cx + hw, topY + archH);
  if (h > 36) {
    ctx.moveTo(cx - hw, topY + h * 0.68);
    ctx.lineTo(cx + hw, topY + h * 0.68);
  }
  ctx.stroke();
  ctx.restore();
}

function drawEngravedSpire(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  w: number,
  towerH: number,
  roofH: number,
  tilt = 0,
  brokenTip = false,
  lights?: PelagiaLightPoint[]
): void {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.rotate(tilt);

  const hw = w * 0.5;
  // Base watercolor stone wash: right half lit cleanly (facing top-right breach), left half hatched shadow
  const tg = ctx.createLinearGradient(-hw, 0, hw, 0);
  tg.addColorStop(0, PAL.washShadow);
  tg.addColorStop(0.48, PAL.washMid);
  tg.addColorStop(0.84, PAL.washLit);
  tg.addColorStop(1, '#a9ded9');
  ctx.fillStyle = tg;
  ctx.fillRect(-hw, -towerH, w, towerH);

  // Directional shadow hatching on left shadow face + deep cross-hatching along far left edge
  drawInkHatchRect(ctx, -hw, -towerH, w * 0.52, towerH, 6.5, false, 0.52);
  drawInkHatchRect(ctx, -hw, -towerH, w * 0.24, towerH, 6.5, true, 0.56);

  // Horizontal masonry string-courses & tarnished antique gold cornice bands
  ctx.fillStyle = PAL.goldWashMid;
  ctx.fillRect(-hw - 3, -towerH, w + 6, 7);
  ctx.fillRect(-hw - 2, -towerH * 0.56, w + 4, 5);
  ctx.fillStyle = PAL.goldWashLit;
  ctx.fillRect(0, -towerH, hw + 3, 7);
  ctx.fillRect(0, -towerH * 0.56, hw + 2, 5);

  // Bold ink outlines & weathered stone course lines
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.4;
  ctx.strokeRect(-hw, -towerH, w, towerH);
  ctx.lineWidth = 1.2;
  for (let y = -towerH + 22; y < -8; y += 22) {
    ctx.beginPath();
    ctx.moveTo(-hw, y);
    ctx.lineTo(hw, y);
    ctx.stroke();
  }
  // Engraved stone crack
  ctx.beginPath();
  ctx.moveTo(-hw * 0.2, -towerH * 0.78);
  ctx.lineTo(-hw * 0.04, -towerH * 0.69);
  ctx.lineTo(-hw * 0.14, -towerH * 0.6);
  ctx.stroke();

  // Glowing golden gothic belfry lancets
  drawEngravedGothicWindow(ctx, 0, -towerH + 22, w * 0.36, Math.min(54, towerH * 0.26), true, lights);
  if (towerH > 150) {
    drawEngravedGothicWindow(ctx, 0, -towerH * 0.48, w * 0.28, 36, true, lights);
  }

  // Steep ribbed gothic spire roof (verdigris copper + gold finial)
  ctx.beginPath();
  ctx.moveTo(-hw - 5, -towerH);
  if (brokenTip) {
    ctx.lineTo(-hw * 0.22, -towerH - roofH * 0.72);
    ctx.lineTo(hw * 0.04, -towerH - roofH * 0.62);
    ctx.lineTo(hw * 0.26, -towerH - roofH * 0.78);
    ctx.lineTo(hw + 5, -towerH);
  } else {
    ctx.lineTo(0, -towerH - roofH);
    ctx.lineTo(hw + 5, -towerH);
  }
  ctx.closePath();

  const rg = ctx.createLinearGradient(-hw, -towerH, hw, -towerH);
  rg.addColorStop(0, PAL.washRoofDark);
  rg.addColorStop(0.52, PAL.washRoofLit);
  rg.addColorStop(1, '#7bcac0');
  ctx.fillStyle = rg;
  ctx.fill();
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Spire shadow hatching on left slope
  ctx.save();
  ctx.clip();
  drawInkHatchRect(ctx, -hw - 6, -towerH - roofH, hw + 6, roofH, 6, true, 0.5);
  ctx.restore();

  // Antique gold trident-cross finial on intact spires
  if (!brokenTip) {
    ctx.strokeStyle = PAL.goldWashLit;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(0, -towerH - roofH);
    ctx.lineTo(0, -towerH - roofH - 28);
    ctx.moveTo(-9, -towerH - roofH - 16);
    ctx.lineTo(9, -towerH - roofH - 16);
    ctx.stroke();
    ctx.strokeStyle = PAL.inkLine;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  ctx.restore();
}

function bakeInkDrownedCathedral(): { canvas: HTMLCanvasElement; lights: PelagiaLightPoint[] } {
  // MAIN FOCAL LANDMARK (0.12 parallax): THE GREAT DROWNED CATHEDRAL OF PELAGIA
  // One unmistakable, monumental focal landmark per seamless 1440px tile!
  const c = makeCanvas(INK_W, INK_H);
  const ctx = c.getContext('2d')!;
  const lights: PelagiaLightPoint[] = [];

  const catX = INK_W * 0.52;
  const baseY = INK_H * 0.86;

  // ── 1. SUBMERGED CLIFF PEDESTAL & TERRACED CAUSEWAY ──
  ctx.beginPath();
  ctx.moveTo(catX - 440, INK_H);
  ctx.lineTo(catX - 360, baseY - 22);
  ctx.lineTo(catX - 240, baseY - 40);
  ctx.lineTo(catX + 250, baseY - 40);
  ctx.lineTo(catX + 370, baseY - 16);
  ctx.lineTo(catX + 460, INK_H);
  ctx.closePath();
  const baseGrad = ctx.createLinearGradient(catX - 380, baseY - 40, catX + 380, baseY);
  baseGrad.addColorStop(0, PAL.washDeep);
  baseGrad.addColorStop(0.55, PAL.washShadow);
  baseGrad.addColorStop(1, PAL.washMid);
  ctx.fillStyle = baseGrad;
  ctx.fill();
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  drawInkHatchRect(ctx, catX - 400, baseY - 36, 360, 140, 8, true, 0.45);

  // ── 2. SWEEPING FLYING BUTTRESSES (LEFT & RIGHT WINGS) ──
  for (const side of [-1, 1]) {
    for (let b = 0; b < 3; b++) {
      const bxOuter = catX + side * (165 + b * 64);
      const bxInner = catX + side * (112 + b * 44);
      const topY = baseY - 235 + b * 36;
      const pierW = 28 - b * 3;

      // Outer buttress pier
      ctx.fillStyle = side > 0 ? PAL.washLit : PAL.washShadow;
      ctx.fillRect(bxOuter - pierW * 0.5, topY + 24, pierW, baseY - (topY + 24));
      if (side < 0) {
        drawInkHatchRect(ctx, bxOuter - pierW * 0.5, topY + 24, pierW, baseY - (topY + 24), 6, true, 0.54);
      }
      ctx.strokeStyle = PAL.inkLine;
      ctx.lineWidth = 2.1;
      ctx.strokeRect(bxOuter - pierW * 0.5, topY + 24, pierW, baseY - (topY + 24));

      // Pinnacle finial
      ctx.beginPath();
      ctx.moveTo(bxOuter - pierW * 0.55, topY + 24);
      ctx.lineTo(bxOuter, topY - 14);
      ctx.lineTo(bxOuter + pierW * 0.55, topY + 24);
      ctx.closePath();
      ctx.fillStyle = side > 0 ? PAL.goldWashLit : PAL.goldWashDark;
      ctx.fill();
      ctx.stroke();

      // Flying arch rib spanning into cathedral nave
      ctx.strokeStyle = PAL.inkLine;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(bxOuter, topY + 42);
      ctx.quadraticCurveTo((bxOuter + bxInner) * 0.5, topY + 12, bxInner, topY + 20);
      ctx.stroke();

      ctx.strokeStyle = side > 0 ? PAL.washLit : PAL.washMid;
      ctx.lineWidth = 5.5;
      ctx.stroke();
    }
  }

  // ── 3. CENTRAL GRAND RIBBED DOME (CRACKED WITH GOLDEN OCEANIC RIBS) ──
  const domeY = baseY - 270;
  const domeR = 112;
  ctx.save();
  ctx.beginPath();
  ctx.arc(catX, domeY, domeR, Math.PI, 0);
  ctx.closePath();
  const dg = ctx.createLinearGradient(catX - domeR, domeY - domeR, catX + domeR, domeY);
  dg.addColorStop(0, PAL.washDeep);
  dg.addColorStop(0.45, PAL.washRoofDark);
  dg.addColorStop(0.76, PAL.washRoofLit);
  dg.addColorStop(1, '#9de3d8');
  ctx.fillStyle = dg;
  ctx.fill();
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Deep shadow cross-hatching on left curve of dome
  ctx.save();
  ctx.clip();
  drawInkHatchRect(ctx, catX - domeR, domeY - domeR, domeR * 1.05, domeR, 6.5, true, 0.54);
  // Tarnished gold cathedral ribs converging to lantern cupola
  for (let r = -3; r <= 3; r++) {
    ctx.strokeStyle = r >= 0 ? PAL.goldWashLit : PAL.goldWashDark;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(catX, domeY, Math.abs(r) * 32 + 4, domeR, 0, Math.PI, 0);
    ctx.stroke();
  }
  ctx.restore();

  // Dome Lantern Cupola + Golden Crown Beacon
  ctx.fillStyle = PAL.goldWashMid;
  ctx.fillRect(catX - 24, domeY - domeR - 36, 48, 38);
  ctx.fillStyle = PAL.goldWashLit;
  ctx.fillRect(catX, domeY - domeR - 36, 24, 38);
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(catX - 24, domeY - domeR - 36, 48, 38);
  drawEngravedGothicWindow(ctx, catX, domeY - domeR - 30, 14, 24, true, lights);
  // Cupola pointed cap + tall trident spire
  ctx.beginPath();
  ctx.moveTo(catX - 28, domeY - domeR - 36);
  ctx.lineTo(catX, domeY - domeR - 74);
  ctx.lineTo(catX + 28, domeY - domeR - 36);
  ctx.closePath();
  ctx.fillStyle = PAL.washRoofLit;
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = PAL.goldWashLit;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(catX, domeY - domeR - 74);
  ctx.lineTo(catX, domeY - domeR - 114);
  ctx.moveTo(catX - 12, domeY - domeR - 98);
  ctx.lineTo(catX + 12, domeY - domeR - 98);
  ctx.stroke();
  ctx.restore();

  // ── 4. MAIN NAVE FACADE, ROSE WINDOW & GRAND GOLDEN PORTAL ──
  const naveW = 248;
  const naveH = 268;
  const naveX = catX - naveW * 0.5;
  const naveY = baseY - naveH;

  const ng = ctx.createLinearGradient(naveX, naveY, naveX + naveW, naveY);
  ng.addColorStop(0, PAL.washShadow);
  ng.addColorStop(0.5, PAL.washMid);
  ng.addColorStop(0.86, PAL.washLit);
  ng.addColorStop(1, '#a9ded9');
  ctx.fillStyle = ng;
  ctx.fillRect(naveX, naveY, naveW, naveH);
  drawInkHatchRect(ctx, naveX, naveY, naveW * 0.44, naveH, 7, false, 0.46);
  drawInkHatchRect(ctx, naveX, naveY, naveW * 0.18, naveH, 7, true, 0.52);

  // Tarnished gold entablature cornices
  for (const cy of [naveY, naveY + 96, naveY + 180]) {
    ctx.fillStyle = PAL.goldWashMid;
    ctx.fillRect(naveX - 6, cy, naveW + 12, 8);
    ctx.fillStyle = PAL.goldWashLit;
    ctx.fillRect(catX - 10, cy, naveW * 0.5 + 16, 8);
    ctx.strokeStyle = PAL.inkLine;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(naveX - 6, cy, naveW + 12, 8);
  }
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.6;
  ctx.strokeRect(naveX, naveY, naveW, naveH);

  // Iconic Luminous Golden Gothic Rose Window
  const roseY = naveY + 52;
  const roseR = 36;
  ctx.save();
  ctx.beginPath();
  ctx.arc(catX, roseY, roseR + 5, 0, Math.PI * 2);
  ctx.fillStyle = PAL.goldWashMid;
  ctx.fill();
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  const roseG = ctx.createRadialGradient(catX, roseY, 4, catX, roseY, roseR);
  roseG.addColorStop(0, PAL.winCore);
  roseG.addColorStop(0.45, PAL.winGold);
  roseG.addColorStop(0.82, '#2aa8a2');
  roseG.addColorStop(1, '#0e3c48');
  ctx.beginPath();
  ctx.arc(catX, roseY, roseR, 0, Math.PI * 2);
  ctx.fillStyle = roseG;
  ctx.fill();
  ctx.stroke();

  // Intricate engraved spokes & concentric tracery ring
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 1.6;
  for (let s = 0; s < 12; s++) {
    const a = (s / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(catX, roseY);
    ctx.lineTo(catX + Math.cos(a) * roseR, roseY + Math.sin(a) * roseR);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(catX, roseY, roseR * 0.54, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  lights.push({ x: catX, y: roseY, radius: 118, kind: 'gold', phase: 0.4 });

  // Lower Nave Glowing Lancet Trio & Deep Recessed Flooded Cathedral Portal
  drawEngravedGothicWindow(ctx, catX - 72, naveY + 114, 24, 54, true, lights);
  drawEngravedGothicWindow(ctx, catX + 72, naveY + 114, 24, 54, true, lights);
  drawEngravedGothicWindow(ctx, catX, naveY + 194, 52, 74, false);
  // Golden sanctuary glow peeking from inside flooded cathedral doorway
  const doorGlow = ctx.createRadialGradient(catX, baseY - 26, 4, catX, baseY - 32, 34);
  doorGlow.addColorStop(0, 'rgba(255, 244, 198, 0.78)');
  doorGlow.addColorStop(0.5, 'rgba(244, 186, 68, 0.35)');
  doorGlow.addColorStop(1, 'rgba(244, 186, 68, 0)');
  ctx.fillStyle = doorGlow;
  ctx.beginPath();
  ctx.arc(catX, baseY - 32, 34, 0, Math.PI * 2);
  ctx.fill();
  lights.push({ x: catX, y: baseY - 34, radius: 74, kind: 'gold', phase: 1.9 });

  // ── 5. TWIN FLANKING GOTHIC BELL-SPIRES (Left Intact Sovereign Spire, Right Fractured Leaning Spire) ──
  drawEngravedSpire(ctx, catX - 134, baseY, 68, 286, 138, 0, false, lights);
  drawEngravedSpire(ctx, catX + 138, baseY, 66, 258, 118, 0.065, true, lights);

  // Outer lower chapel turret on left & ruined bell-tower silhouette far left/right (keeps edges varied!)
  drawEngravedSpire(ctx, catX - 242, baseY + 12, 46, 178, 76, -0.02, false, lights);
  drawEngravedSpire(ctx, catX + 262, baseY + 16, 48, 148, 62, 0.08, true, lights);

  // Distant secondary ruined sea-chapel across the abyssal bay (far left edge of 1440px tile)
  drawEngravedSpire(ctx, 132, baseY + 26, 42, 132, 64, -0.04, true, lights);
  drawEngravedSpire(ctx, 188, baseY + 28, 34, 96, 44, 0.02, false, lights);

  return { canvas: c, lights };
}

function bakeInkMidAqueduct(): { canvas: HTMLCanvasElement; lights: PelagiaLightPoint[] } {
  // MID ARCHITECTURE (0.25 parallax): RUINED SUBMERGED AQUEDUCT & GILDED COLONNADE
  // Middle gameplay corridor stays calmer & lower in contrast; strong engraved arches frame lower/upper spans!
  const c = makeCanvas(INK_W, INK_H);
  const ctx = c.getContext('2d')!;
  const lights: PelagiaLightPoint[] = [];

  const deckY = INK_H * 0.72;
  const archSpan = 160;
  const count = Math.ceil(INK_W / archSpan);

  // Draw 9 varied aqueduct bays across seamless 1440px tile (1 collapsed gap, varied heights & obelisks)
  for (let i = 0; i < count; i++) {
    const x0 = i * archSpan;
    const isCollapsed = i === 3 || i === 7;
    const pierW = 42;
    const pierH = INK_H - deckY + 16;

    // Carved fluted column pier
    const pg = ctx.createLinearGradient(x0, deckY, x0 + pierW, deckY);
    pg.addColorStop(0, PAL.washDeep);
    pg.addColorStop(0.5, PAL.washShadow);
    pg.addColorStop(0.84, PAL.washMid);
    pg.addColorStop(1, '#79c2bd');
    ctx.fillStyle = pg;
    ctx.fillRect(x0, deckY, pierW, pierH);
    drawInkHatchRect(ctx, x0, deckY, pierW * 0.56, pierH, 6.5, true, 0.58);

    // Ornate tarnished gold capital & base molding
    ctx.fillStyle = PAL.goldWashMid;
    ctx.fillRect(x0 - 5, deckY - 8, pierW + 10, 12);
    ctx.fillStyle = PAL.goldWashLit;
    ctx.fillRect(x0 + pierW * 0.45, deckY - 8, pierW * 0.55 + 5, 12);
    ctx.strokeStyle = PAL.inkLine;
    ctx.lineWidth = 2.1;
    ctx.strokeRect(x0, deckY, pierW, pierH);
    ctx.strokeRect(x0 - 5, deckY - 8, pierW + 10, 12);

    // Subtle fluted column lines
    ctx.lineWidth = 1.1;
    for (let fl = 10; fl < pierW - 6; fl += 10) {
      ctx.beginPath();
      ctx.moveTo(x0 + fl, deckY + 6);
      ctx.lineTo(x0 + fl, INK_H);
      ctx.stroke();
    }

    // Glowing sanctuary pearl-lantern niche embedded in every other pier
    if (i % 2 === 0) {
      const lx = x0 + pierW * 0.5;
      const ly = deckY + 46;
      drawEngravedGothicWindow(ctx, lx, ly - 16, 14, 30, true, lights);
    }

    // Broken trident obelisk or weathered sanctuary turret atop selected piers
    if (i === 1 || i === 5) {
      const ox = x0 + pierW * 0.5;
      const oh = i === 1 ? 116 : 84;
      ctx.fillStyle = PAL.washShadow;
      ctx.beginPath();
      ctx.moveTo(ox - 16, deckY - 8);
      ctx.lineTo(ox - 10, deckY - 8 - oh);
      ctx.lineTo(ox, deckY - 8 - oh - 22);
      ctx.lineTo(ox + 10, deckY - 8 - oh);
      ctx.lineTo(ox + 16, deckY - 8);
      ctx.closePath();
      ctx.fill();
      // Pale lit right edge
      ctx.fillStyle = PAL.washLit;
      ctx.beginPath();
      ctx.moveTo(ox, deckY - 8);
      ctx.lineTo(ox, deckY - 8 - oh - 22);
      ctx.lineTo(ox + 10, deckY - 8 - oh);
      ctx.lineTo(ox + 16, deckY - 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PAL.inkLine;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      // Gold emblem band
      ctx.fillStyle = PAL.goldWashLit;
      ctx.fillRect(ox - 11, deckY - 8 - oh * 0.55, 22, 6);
      ctx.strokeRect(ox - 11, deckY - 8 - oh * 0.55, 22, 6);
    }

    // Pointed gothic viaduct arch connecting pier i to pier i+1
    const ax0 = x0 + pierW;
    const ax1 = x0 + archSpan;
    const midX = (ax0 + ax1) * 0.5;
    if (!isCollapsed) {
      ctx.beginPath();
      ctx.moveTo(ax0, deckY - 8);
      ctx.lineTo(ax1, deckY - 8);
      ctx.lineTo(ax1, deckY + 56);
      ctx.quadraticCurveTo(ax1 - 6, deckY + 12, midX, deckY + 8);
      ctx.quadraticCurveTo(ax0 + 6, deckY + 12, ax0, deckY + 56);
      ctx.closePath();
      const ag = ctx.createLinearGradient(ax0, deckY - 8, ax1, deckY + 40);
      ag.addColorStop(0, PAL.washShadow);
      ag.addColorStop(0.55, PAL.washMid);
      ag.addColorStop(1, PAL.washLit);
      ctx.fillStyle = ag;
      ctx.fill();
      ctx.save();
      ctx.clip();
      drawInkHatchRect(ctx, ax0, deckY - 8, (ax1 - ax0) * 0.45, 70, 6.5, false, 0.52);
      ctx.restore();
      ctx.strokeStyle = PAL.inkLine;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Tarnished gold balustrade coping rail along top of aqueduct span
      ctx.fillStyle = PAL.goldWashMid;
      ctx.fillRect(ax0, deckY - 14, ax1 - ax0, 6);
      ctx.strokeRect(ax0, deckY - 14, ax1 - ax0, 6);

      // Hanging antique gold censor-lantern suspended from keystone!
      if (i % 3 === 1) {
        ctx.strokeStyle = PAL.inkLine;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(midX, deckY + 8);
        ctx.lineTo(midX, deckY + 46);
        ctx.stroke();
        ctx.fillStyle = PAL.goldWashLit;
        ctx.fillRect(midX - 5, deckY + 44, 10, 14);
        ctx.strokeRect(midX - 5, deckY + 44, 10, 14);
        ctx.fillStyle = PAL.winCore;
        ctx.fillRect(midX - 2.5, deckY + 47, 5, 8);
        lights.push({ x: midX, y: deckY + 51, radius: 52, kind: 'gold', phase: i * 1.4 });
      }
    } else {
      // Dramatic broken jagged arch stubs on collapsed span
      for (const stubSide of [0, 1]) {
        const sx = stubSide === 0 ? ax0 : ax1;
        const dir = stubSide === 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(sx, deckY - 8);
        ctx.lineTo(sx + dir * 34, deckY - 6);
        ctx.lineTo(sx + dir * 24, deckY + 12);
        ctx.lineTo(sx + dir * 30, deckY + 24);
        ctx.lineTo(sx, deckY + 48);
        ctx.closePath();
        ctx.fillStyle = stubSide === 0 ? PAL.washShadow : PAL.washMid;
        ctx.fill();
        ctx.strokeStyle = PAL.inkLine;
        ctx.lineWidth = 2.0;
        ctx.stroke();
      }
    }
  }

  return { canvas: c, lights };
}

// ============================================================================
// TECHNIQUE 3: DETAILED PIXEL ART (270p Symphony of the Night Foreground)
// Integer nearest-neighbour scaling, dark crisp outlines, rich saturated
// limited ramps, Bayer dithering ONLY for mist, unique varied props/flora!
// ============================================================================
function bakePixelLowMist(w: number, h: number): HTMLCanvasElement {
  const buf = new PixelBuf(w, h);
  for (let y = Math.floor(h * 0.64); y < h; y++) {
    const ny = (y - h * 0.64) / (h * 0.36);
    for (let x = 0; x < w; x++) {
      const wave =
        Math.sin((x / w) * Math.PI * 4) * 0.16 +
        Math.cos((x / w) * Math.PI * 10 + 1.2) * 0.08 +
        Math.sin((x / w) * Math.PI * 18) * 0.04;
      const density = Math.max(0, Math.min(1, (ny + wave - 0.15) * 1.18));
      const threshold = BAYER_4X4[y & 3][x & 3] / 16;
      if (density > threshold) {
        const col = density > 0.62 ? PAL.pxMistDeep : PAL.pxMistMid;
        buf.set(x, y, col, density > 0.62 ? 170 : 120);
      }
    }
  }
  return buf.toCanvas();
}

function drawPixelKelpTree(
  buf: PixelBuf,
  baseX: number,
  baseY: number,
  height: number,
  lean: number,
  seed: number,
  broken: boolean
): void {
  const rng = makeRng(seed);
  // Gnarled holdfast roots gripping sunken masonry
  for (let r = -3; r <= 3; r++) {
    const rx = baseX + r * (2.6 + rng() * 1.6);
    const ry = baseY + 1 + Math.abs(r) * 1.1;
    buf.line(baseX + r * 0.7, baseY - 6, rx, ry, r >= 1 ? PAL.pxKelpLight : PAL.pxKelpDark, 2.2);
    if (r >= 0) buf.set(rx, ry - 1, PAL.pxKelpRim);
  }

  // Curved twisted main kelp/coral trunk with bark knots & rim-lit right edge
  const segs = 14;
  let prevX = baseX;
  let prevY = baseY;
  const spine: Array<[number, number]> = [[baseX, baseY]];
  for (let s = 1; s <= segs; s++) {
    const t = s / segs;
    const curX = baseX + Math.sin(t * Math.PI * 1.4 + seed) * (5 + rng() * 3) + lean * t * 18;
    const curY = baseY - t * height;
    const thick = Math.max(1.5, (1 - t * 0.72) * 5.2);
    buf.line(prevX, prevY, curX, curY, PAL.pxKelpDark, thick + 0.8);
    buf.line(prevX + 0.8, prevY, curX + 0.8, curY, PAL.pxKelpMid, Math.max(1, thick * 0.65));
    // Rim highlight facing top-right surface breach!
    buf.line(prevX + thick * 0.45, prevY, curX + thick * 0.45, curY, PAL.pxKelpRim, 1);
    spine.push([curX, curY]);
    prevX = curX;
    prevY = curY;
  }

  // Individual articulated branching fronds & leafy kelp clusters (NEVER plain blobs!)
  const startIdx = broken ? 4 : 3;
  const endIdx = broken ? spine.length - 3 : spine.length - 1;
  for (let i = startIdx; i <= endIdx; i++) {
    const [sx, sy] = spine[i];
    const t = i / spine.length;
    const frondCount = 2 + (i % 2);
    for (let f = 0; f < frondCount; f++) {
      const dir = (f + i) % 2 === 0 ? 1 : -1;
      const fLen = (11 + rng() * 14) * (1.15 - t * 0.45);
      const lift = -4 - rng() * 8;
      const ex = sx + dir * fLen;
      const ey = sy + lift + (rng() - 0.35) * 8;

      // Central frond stem
      buf.line(sx, sy, ex, ey, dir > 0 ? PAL.pxKelpLight : PAL.pxKelpMid, 1.3);

      // Individual serrated leaf/frond droplets along branch
      const leaves = 4 + Math.floor(rng() * 3);
      for (let lf = 1; lf <= leaves; lf++) {
        const lt = lf / leaves;
        const lx = sx + (ex - sx) * lt;
        const ly = sy + (ey - sy) * lt + Math.sin(lt * Math.PI) * -2;
        buf.disc(lx, ly, 1.9, PAL.pxKelpDark);
        buf.disc(lx + 0.5, ly - 0.4, 1.3, dir > 0 ? PAL.pxKelpLight : PAL.pxKelpMid);
        if (dir > 0 || lf >= leaves - 1) {
          buf.set(lx + 1, ly - 1, PAL.pxKelpRim);
        }
      }
    }
  }

  // Hand-placed glowing sea-moss / bioluminescent dew highlights along upper knots
  for (let k = 2; k < spine.length - 1; k += 3) {
    const [kx, ky] = spine[k];
    buf.set(kx + 1, ky - 1, PAL.pxCrystalBright);
    buf.set(kx + 2, ky, PAL.pxGoldRim);
  }
}

function drawPixelCoralFan(buf: PixelBuf, cx: number, baseY: number, scale: number, seed: number): void {
  const rng = makeRng(seed);
  const branches = 5 + Math.floor(rng() * 3);
  for (let b = 0; b < branches; b++) {
    const spread = ((b / (branches - 1)) - 0.5) * 1.5;
    const len = (14 + rng() * 10) * scale;
    const mx = cx + Math.sin(spread) * len * 0.55;
    const my = baseY - Math.cos(spread) * len * 0.55;
    const ex = cx + Math.sin(spread * 1.25) * len;
    const ey = baseY - Math.cos(spread * 0.9) * len;

    buf.line(cx, baseY, mx, my, PAL.pxCoralDark, 2.2);
    buf.line(mx, my, ex, ey, PAL.pxCoralMid, 1.5);
    buf.line(mx + 0.8, my - 0.4, ex + 0.8, ey - 0.4, PAL.pxCoralBright, 1);

    // Forked coral polyp tips
    const fx = ex + (rng() > 0.5 ? 4 : -4);
    const fy = ey - 3 - rng() * 3;
    buf.line(ex, ey, fx, fy, PAL.pxCoralBright, 1);
    buf.set(ex, ey - 1, PAL.pxCoralTip);
    buf.set(fx, fy, PAL.pxCoralTip);
  }
}

function drawPixelDrownedStatue(
  buf: PixelBuf,
  cx: number,
  baseY: number,
  lights: PelagiaLightPoint[]
): void {
  // Stepped moss-draped marble & tarnished-gold pedestal
  buf.rect(cx - 16, baseY - 7, 32, 8, PAL.pxStoneDark);
  buf.rect(cx - 14, baseY - 12, 28, 6, PAL.pxStoneMid);
  buf.rect(cx + 2, baseY - 12, 12, 5, PAL.pxStoneLight);
  buf.rect(cx - 14, baseY - 13, 28, 1, PAL.pxGoldMid);
  buf.rect(cx + 2, baseY - 13, 12, 1, PAL.pxGoldRim);
  // Sea-moss crest on top of plinth
  for (let mx = -13; mx <= 12; mx += 3) {
    buf.set(cx + mx, baseY - 13, PAL.pxMossDark);
    buf.set(cx + mx + 1, baseY - 14, PAL.pxMossLight);
  }

  // Draped gothic sea-seraph body with weathered stone folds & tarnished gold sash
  buf.rect(cx - 8, baseY - 38, 16, 26, PAL.pxStoneDark);
  buf.rect(cx - 5, baseY - 37, 11, 24, PAL.pxStoneMid);
  buf.rect(cx + 2, baseY - 37, 5, 24, PAL.pxStoneLight);
  buf.line(cx + 7, baseY - 37, cx + 7, baseY - 13, PAL.pxStoneRim, 1);
  // Gold breastplate sash
  buf.line(cx - 5, baseY - 34, cx + 5, baseY - 22, PAL.pxGoldBright, 2);
  buf.set(cx + 2, baseY - 28, PAL.pxGoldRim);

  // One grand stone wing intact (left), one fractured wing (right)
  buf.line(cx - 6, baseY - 34, cx - 22, baseY - 52, PAL.pxStoneMid, 3);
  buf.line(cx - 22, baseY - 52, cx - 18, baseY - 26, PAL.pxStoneDark, 3);
  buf.line(cx - 16, baseY - 46, cx - 12, baseY - 30, PAL.pxStoneLight, 1.5);
  buf.line(cx + 6, baseY - 34, cx + 15, baseY - 44, PAL.pxStoneLight, 2.5);
  buf.line(cx + 15, baseY - 44, cx + 17, baseY - 39, PAL.pxStoneRim, 1);

  // Hooded crowned head
  buf.disc(cx, baseY - 43, 5.2, PAL.pxStoneMid);
  buf.disc(cx + 1.5, baseY - 43.5, 3.6, PAL.pxStoneLight);
  buf.set(cx + 4, baseY - 45, PAL.pxStoneRim);
  // Small gilded crown spikes
  buf.set(cx - 3, baseY - 49, PAL.pxGoldMid);
  buf.set(cx, baseY - 51, PAL.pxGoldRim);
  buf.set(cx + 3, baseY - 49, PAL.pxGoldBright);

  // Extended arm holding tall gilded Trident-Lantern glowing warmly!
  buf.line(cx + 6, baseY - 32, cx + 14, baseY - 34, PAL.pxStoneLight, 2);
  buf.line(cx + 14, baseY - 12, cx + 14, baseY - 56, PAL.pxGoldMid, 1.5);
  buf.line(cx + 15, baseY - 12, cx + 15, baseY - 56, PAL.pxGoldRim, 1);
  // Trident fork
  buf.line(cx + 11, baseY - 52, cx + 11, baseY - 60, PAL.pxGoldBright, 1);
  buf.line(cx + 14, baseY - 54, cx + 14, baseY - 63, PAL.pxGoldRim, 1);
  buf.line(cx + 17, baseY - 52, cx + 17, baseY - 60, PAL.pxGoldBright, 1);
  // Glowing Pearl-Gold Lantern suspended from trident crossbar
  buf.rect(cx + 17, baseY - 48, 5, 7, PAL.pxGoldBright);
  buf.rect(cx + 18, baseY - 47, 3, 5, PAL.pxGoldRim);
  lights.push({ x: cx + 19.5, y: baseY - 44.5, radius: 34, kind: 'gold', phase: 0.7 });
}

function drawPixelCrystalCluster(
  buf: PixelBuf,
  cx: number,
  baseY: number,
  lights: PelagiaLightPoint[],
  seed: number
): void {
  const rng = makeRng(seed);
  const shards = [
    { dx: -5, h: 11 + Math.floor(rng() * 5), lean: -3, w: 3 },
    { dx: 0, h: 16 + Math.floor(rng() * 7), lean: 1, w: 4 },
    { dx: 5, h: 10 + Math.floor(rng() * 5), lean: 4, w: 3 },
  ];
  for (const s of shards) {
    buf.line(cx + s.dx, baseY, cx + s.dx + s.lean, baseY - s.h, PAL.pxCrystalDark, s.w);
    buf.line(cx + s.dx + 0.6, baseY - 1, cx + s.dx + s.lean + 0.6, baseY - s.h, PAL.pxCrystalMid, s.w * 0.65);
    buf.line(cx + s.dx + 1.2, baseY - 2, cx + s.dx + s.lean + 1, baseY - s.h, PAL.pxCrystalBright, 1);
    buf.set(cx + s.dx + s.lean, baseY - s.h, PAL.pxCrystalCore);
  }
  lights.push({ x: cx + 1, y: baseY - 11, radius: 24, kind: 'pearl', phase: seed * 0.13 });
}

function drawPixelLanternPost(
  buf: PixelBuf,
  cx: number,
  baseY: number,
  height: number,
  tilt: number,
  lights: PelagiaLightPoint[]
): void {
  const topX = cx + tilt;
  const topY = baseY - height;
  // Base stone plinth
  buf.rect(cx - 5, baseY - 4, 10, 5, PAL.pxStoneDark);
  buf.rect(cx - 3, baseY - 6, 7, 3, PAL.pxStoneMid);
  // Tarnished bronze lantern shaft
  buf.line(cx, baseY - 6, topX, topY, PAL.pxGoldDark, 2.2);
  buf.line(cx + 1, baseY - 6, topX + 1, topY, PAL.pxGoldMid, 1);
  // Curved gothic scroll bracket
  buf.line(topX, topY + 2, topX + 9, topY - 2, PAL.pxGoldBright, 1.3);
  buf.line(topX + 9, topY - 2, topX + 9, topY + 5, PAL.pxGoldMid, 1);
  // Hanging golden lantern cage
  buf.rect(topX + 6, topY + 5, 7, 9, PAL.pxGoldDark);
  buf.rect(topX + 7, topY + 6, 5, 7, PAL.pxGoldBright);
  buf.rect(topX + 8, topY + 7, 3, 5, PAL.pxGoldRim);
  buf.rect(topX + 5, topY + 4, 9, 2, PAL.pxGoldMid);
  lights.push({ x: topX + 9.5, y: topY + 9.5, radius: 32, kind: 'gold', phase: cx * 0.05 });
}

function bakePixelNearForeground(): { canvas: HTMLCanvasElement; lights: PelagiaLightPoint[]; width: number } {
  // NEAR FOREGROUND PIXEL ART (0.60 parallax):
  // Seamless 640 x 270 pixel-art promenade with varied ruined stone parapet,
  // unique kelp trees, gorgonian coral fans, drowned seraph statue, pearl crystals & bronze lanterns!
  const W = 640;
  const H = PIXEL_LOGICAL_H;
  const buf = new PixelBuf(W, H);
  const lights: PelagiaLightPoint[] = [];
  const rng = makeRng(44177);

  const groundY = H - 24;

  // ── 1. CRACKED SUNKEN FLAGSTONE PARAPET & RUBBLE LEDGE ALONG BOTTOM ──
  for (let x = 0; x < W; x++) {
    const ripple = Math.round(Math.sin((x / W) * Math.PI * 10) * 1.5);
    const gy = groundY + ripple;
    for (let y = gy; y < H; y++) {
      const depth = y - gy;
      const brickEdge = (x + ((Math.floor(depth / 7) % 2) * 10)) % 22 === 0 || depth % 7 === 0;
      if (brickEdge && depth > 1) {
        buf.set(x, y, PAL.pxOutline);
      } else if (depth === 0) {
        buf.set(x, y, (x % 9 < 3) ? PAL.pxMossLight : PAL.pxStoneRim);
      } else if (depth <= 2) {
        buf.set(x, y, (x % 7 === 0) ? PAL.pxMossDark : PAL.pxStoneLight);
      } else if (depth <= 8) {
        buf.set(x, y, PAL.pxStoneMid);
      } else {
        buf.set(x, y, PAL.pxStoneDark);
      }
    }
  }

  // ── 2. BROKEN ORNATE BRONZE-GOLD GOTHIC BALUSTRADE / FENCE SPANS (varied intact & bent!) ──
  const fenceSpans = [
    { x0: 26, x1: 112, brokenAt: 78 },
    { x0: 236, x1: 324, brokenAt: 288 },
    { x0: 444, x1: 534, brokenAt: -1 },
  ];
  for (const sp of fenceSpans) {
    for (let x = sp.x0; x <= sp.x1; x += 8) {
      if (sp.brokenAt > 0 && Math.abs(x - sp.brokenAt) < 10) continue;
      const bent = (x % 24 === 0) ? 2 : 0;
      const barH = 16 + ((x % 16 === 0) ? 4 : 0);
      buf.line(x, groundY, x + bent, groundY - barH, PAL.pxGoldDark, 1.5);
      buf.line(x + 1, groundY, x + bent + 1, groundY - barH, PAL.pxGoldMid, 1);
      // Spear finial tip
      buf.set(x + bent, groundY - barH - 1, PAL.pxGoldBright);
      buf.set(x + bent + 1, groundY - barH - 2, PAL.pxGoldRim);
    }
    // Horizontal cross-rails
    const railEnd = sp.brokenAt > 0 ? sp.brokenAt - 10 : sp.x1;
    buf.rect(sp.x0, groundY - 12, railEnd - sp.x0, 2, PAL.pxGoldMid);
    buf.rect(sp.x0, groundY - 12, railEnd - sp.x0, 1, PAL.pxGoldRim);
    if (sp.brokenAt > 0) {
      buf.rect(sp.brokenAt + 10, groundY - 11, sp.x1 - (sp.brokenAt + 10), 2, PAL.pxGoldDark);
    }
  }

  // ── 3. UNIQUE GIANT KELP TREES (Every tree unique height, lean, age, breakage!) ──
  drawPixelKelpTree(buf, 52, groundY + 1, 96, 0.35, 701, false);
  drawPixelKelpTree(buf, 174, groundY + 2, 64, -0.45, 709, true); // shorter broken ancient stem
  drawPixelKelpTree(buf, 356, groundY + 1, 108, -0.22, 719, false); // tall swaying elder kelp
  drawPixelKelpTree(buf, 566, groundY + 2, 78, 0.42, 733, false);

  // ── 4. CARVED DROWNED SERAPH STATUE (Focal Foreground Landmark) ──
  drawPixelDrownedStatue(buf, 286, groundY, lights);

  // ── 5. GORGONIAN CORAL FANS, WEATHERED AMPHORAE, CRYSTALS & LANTERN POSTS ──
  drawPixelCoralFan(buf, 118, groundY, 1.15, 811);
  drawPixelCoralFan(buf, 224, groundY, 0.85, 823);
  drawPixelCoralFan(buf, 418, groundY, 1.25, 839);
  drawPixelCoralFan(buf, 608, groundY, 0.95, 853);

  // Glowing abyssal tide-crystals nestled among roots & rubble
  drawPixelCrystalCluster(buf, 86, groundY, lights, 907);
  drawPixelCrystalCluster(buf, 396, groundY, lights, 919);
  drawPixelCrystalCluster(buf, 542, groundY, lights, 937);

  // Leaning tarnished-gold sanctuary lantern posts
  drawPixelLanternPost(buf, 152, groundY, 44, 2, lights);
  drawPixelLanternPost(buf, 488, groundY, 48, -3, lights);

  // Sunken barnacle-crusted amphora jar + scattered mossy stones
  const jarX = 330;
  buf.disc(jarX, groundY - 5, 4.5, PAL.pxGoldDark);
  buf.disc(jarX + 1, groundY - 5.5, 3.2, PAL.pxGoldMid);
  buf.set(jarX + 2, groundY - 7, PAL.pxGoldRim);
  buf.rect(jarX - 2, groundY - 11, 4, 3, PAL.pxGoldMid);
  for (let r = 0; r < 14; r++) {
    const rx = Math.floor(rng() * W);
    const rw = 4 + Math.floor(rng() * 8);
    const rh = 3 + Math.floor(rng() * 4);
    buf.rect(rx, groundY - rh + 1, rw, rh, PAL.pxStoneDark);
    buf.rect(rx + 1, groundY - rh + 1, Math.max(1, rw - 2), 1, PAL.pxStoneRim);
  }

  // Dark crisp SotN pixel-art outline pass
  buf.addCrispOutline(PAL.pxOutline);

  return { canvas: buf.toCanvas(), lights, width: W };
}

function bakePixelCloseForeground(): { canvas: HTMLCanvasElement; width: number } {
  // Subtle close foreground silhouettes (1.08 parallax) strictly hugging top/bottom edges
  // so the central combat area stays completely unobstructed!
  const W = 512;
  const H = PIXEL_LOGICAL_H;
  const buf = new PixelBuf(W, H);

  // Dark sweeping upper kelp-frond curtain tips at top corners
  const topClusters = [44, 210, 392];
  for (let idx = 0; idx < topClusters.length; idx++) {
    const cx = topClusters[idx];
    for (let f = -2; f <= 2; f++) {
      const len = 18 + ((idx + Math.abs(f)) % 3) * 8;
      buf.line(cx + f * 7, 0, cx + f * 12 + 4, len, PAL.pxOutline, 2.8);
      buf.line(cx + f * 7 + 1, 0, cx + f * 12 + 5, len - 2, PAL.pxKelpDark, 1.4);
    }
  }

  // Dark bottom-edge sunken rubble & short swaying grass fronds
  for (let x = 0; x < W; x += 48) {
    const bh = 6 + ((x / 48) % 3) * 4;
    buf.disc(x + 14, H - 2, bh, PAL.pxOutline);
    buf.line(x + 28, H, x + 32, H - 14 - (x % 9), PAL.pxOutline, 2);
  }

  return { canvas: buf.toCanvas(), width: W };
}

// ============================================================================
// PER-STAGE BESPOKE INK-ENGRAVED FOCAL LANDMARKS (Rooms 1, 2, 3, 4, 5)
// Each stage of Sunken Pelagia gets its own monumental skyline centerpiece!
// ============================================================================
function bakeInkSunkenArmada(): BakedLandmark {
  // ROOM 1 LANDMARK: COLOSSAL IMPALED GOLDEN FLAGSHIP & SHATTERED SEA-BEACON LIGHTHOUSE
  const c = makeCanvas(INK_W, INK_H);
  const ctx = c.getContext('2d')!;
  const lights: PelagiaLightPoint[] = [];
  const baseY = INK_H * 0.86;

  // 1. Towering Jagged Coral Sea-Stacks flanking the wrecked flagship
  const drawSeaStack = (cx: number, w: number, h: number, litRight: boolean) => {
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.6, INK_H);
    ctx.lineTo(cx - w * 0.45, baseY - h * 0.55);
    ctx.lineTo(cx - w * 0.16, baseY - h);
    ctx.lineTo(cx + w * 0.22, baseY - h * 0.88);
    ctx.lineTo(cx + w * 0.48, baseY - h * 0.42);
    ctx.lineTo(cx + w * 0.62, INK_H);
    ctx.closePath();
    const g = ctx.createLinearGradient(cx - w * 0.5, baseY - h, cx + w * 0.5, baseY);
    g.addColorStop(0, PAL.washDeep);
    g.addColorStop(0.55, PAL.washShadow);
    g.addColorStop(1, litRight ? PAL.washLit : PAL.washMid);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.save();
    ctx.clip();
    drawInkHatchRect(ctx, cx - w * 0.6, baseY - h, w * 0.65, h + 140, 7, true, 0.5);
    ctx.restore();
    ctx.strokeStyle = PAL.inkLine;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  };
  drawSeaStack(280, 260, 290, true);
  drawSeaStack(1140, 310, 250, true);

  // 2. Shattered Pelagian Sea-Beacon Lighthouse atop the West Reef Stack (x=280)
  drawEngravedSpire(ctx, 280, baseY - 220, 62, 165, 58, -0.05, false, lights);
  // Bright Golden Lighthouse Lantern Core
  const lhX = 272;
  const lhY = baseY - 398;
  ctx.fillStyle = PAL.winCore;
  ctx.beginPath();
  ctx.arc(lhX, lhY, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2;
  ctx.stroke();
  lights.push({ x: lhX, y: lhY, radius: 130, kind: 'gold', phase: 0.3 });

  // 3. MONUMENTAL IMPALED GOLDEN PELAGIAN WAR-GALLEON / TRIREME (Center x=770, dramatic 14° tilt!)
  ctx.save();
  ctx.translate(770, baseY - 88);
  ctx.rotate(-0.18);

  // Giant curving clinker-planked gilded ship hull (broken prow left, tall ornate stern castle right)
  ctx.beginPath();
  ctx.moveTo(-340, -56);
  ctx.lineTo(-270, 58);
  ctx.quadraticCurveTo(0, 118, 285, 42);
  ctx.lineTo(340, -118);
  ctx.lineTo(225, -108);
  ctx.lineTo(205, -52);
  ctx.lineTo(-190, -34);
  ctx.lineTo(-235, -72);
  ctx.closePath();
  const hullG = ctx.createLinearGradient(-340, -110, 340, 80);
  hullG.addColorStop(0, PAL.washDeep);
  hullG.addColorStop(0.45, PAL.washShadow);
  hullG.addColorStop(0.78, PAL.goldWashDark);
  hullG.addColorStop(1, PAL.goldWashMid);
  ctx.fillStyle = hullG;
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawInkHatchRect(ctx, -350, -120, 380, 260, 7, true, 0.56);
  // Plank seams & gilded hull strakes
  ctx.strokeStyle = PAL.goldWashLit;
  ctx.lineWidth = 3;
  for (const sy of [-22, 6, 36]) {
    ctx.beginPath();
    ctx.moveTo(-310, sy);
    ctx.quadraticCurveTo(0, sy + 44, 320, sy - 20);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 2.8;
  ctx.stroke();

  // Golden Stern Castle Glowing Cabin Windows
  for (let wIdx = 0; wIdx < 4; wIdx++) {
    const wx = 228 + wIdx * 24;
    const wy = -94 + wIdx * 2;
    drawEngravedGothicWindow(ctx, wx, wy, 14, 34, true, lights);
  }
  // Ornate Golden Prow Trident-Ram
  ctx.fillStyle = PAL.goldWashLit;
  ctx.beginPath();
  ctx.moveTo(-336, -54);
  ctx.lineTo(-425, -86);
  ctx.lineTo(-328, -28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Towering Snapped Mainmast, Foremast & Billowing Tattered Underwater Sails!
  const masts = [
    { x: -95, h: 280, yardY: -185, sailW: 120 },
    { x: 55, h: 350, yardY: -240, sailW: 155 },
    { x: 185, h: 220, yardY: -155, sailW: 95 },
  ];
  for (const m of masts) {
    ctx.fillStyle = PAL.washShadow;
    ctx.fillRect(m.x - 6, -m.h, 12, m.h - 24);
    ctx.fillStyle = PAL.goldWashLit;
    ctx.fillRect(m.x + 1, -m.h, 4, m.h - 24);
    ctx.strokeStyle = PAL.inkLine;
    ctx.lineWidth = 2.2;
    ctx.strokeRect(m.x - 6, -m.h, 12, m.h - 24);

    // Cross-yard spar
    ctx.fillStyle = PAL.washMid;
    ctx.fillRect(m.x - m.sailW * 0.52, m.yardY, m.sailW * 1.04, 7);
    ctx.strokeRect(m.x - m.sailW * 0.52, m.yardY, m.sailW * 1.04, 7);

    // Tattered engraved underwater sail billowing right
    ctx.beginPath();
    ctx.moveTo(m.x - m.sailW * 0.48, m.yardY + 7);
    ctx.lineTo(m.x + m.sailW * 0.48, m.yardY + 7);
    ctx.quadraticCurveTo(m.x + m.sailW * 0.65, m.yardY + 72, m.x + m.sailW * 0.42, m.yardY + 118);
    ctx.lineTo(m.x + m.sailW * 0.14, m.yardY + 92);
    ctx.lineTo(m.x - m.sailW * 0.08, m.yardY + 122);
    ctx.lineTo(m.x - m.sailW * 0.34, m.yardY + 86);
    ctx.closePath();
    const sg = ctx.createLinearGradient(m.x - m.sailW * 0.5, m.yardY, m.x + m.sailW * 0.5, m.yardY + 110);
    sg.addColorStop(0, 'rgba(18, 56, 68, 0.78)');
    sg.addColorStop(0.75, 'rgba(72, 148, 152, 0.66)');
    sg.addColorStop(1, 'rgba(154, 224, 218, 0.72)');
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.strokeStyle = PAL.inkLine;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  ctx.restore();

  // Add stern lantern glow in world-tile coordinates
  lights.push({ x: 1030, y: baseY - 220, radius: 98, kind: 'gold', phase: 1.7 });
  lights.push({ x: 785, y: baseY - 255, radius: 85, kind: 'pearl', phase: 2.9 });

  return { canvas: c, lights };
}

function bakeInkCrystalAqueductLandmark(): BakedLandmark {
  // ROOM 2 LANDMARK: MONUMENTAL 3-TIERED CRYSTAL SLUICE VIADUCT & MUTATION PRISM OBELISKS
  const c = makeCanvas(INK_W, INK_H);
  const ctx = c.getContext('2d')!;
  const lights: PelagiaLightPoint[] = [];
  const baseY = INK_H * 0.88;

  // 1. Giant Faceted Glowing Cyan-Gold Mutation Crystal Spires rising behind the viaduct!
  const prisms = [
    { x: 430, w: 66, h: 390, tilt: -0.14 },
    { x: 720, w: 94, h: 485, tilt: 0.03 },
    { x: 820, w: 58, h: 340, tilt: 0.16 },
    { x: 1090, w: 72, h: 375, tilt: -0.08 },
  ];
  for (const pr of prisms) {
    ctx.save();
    ctx.translate(pr.x, baseY);
    ctx.rotate(pr.tilt);
    ctx.beginPath();
    ctx.moveTo(-pr.w * 0.45, 0);
    ctx.lineTo(-pr.w * 0.5, -pr.h * 0.74);
    ctx.lineTo(0, -pr.h);
    ctx.lineTo(pr.w * 0.5, -pr.h * 0.72);
    ctx.lineTo(pr.w * 0.42, 0);
    ctx.closePath();
    const pg = ctx.createLinearGradient(-pr.w * 0.5, -pr.h, pr.w * 0.5, 0);
    pg.addColorStop(0, '#a5f3fc');
    pg.addColorStop(0.38, '#22d3ee');
    pg.addColorStop(0.76, '#0e7490');
    pg.addColorStop(1, '#082f49');
    ctx.fillStyle = pg;
    ctx.fill();
    // Bright right facet
    ctx.beginPath();
    ctx.moveTo(0, -pr.h);
    ctx.lineTo(pr.w * 0.5, -pr.h * 0.72);
    ctx.lineTo(pr.w * 0.42, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(207, 250, 254, 0.34)';
    ctx.fill();
    ctx.strokeStyle = PAL.inkLine;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
    lights.push({ x: pr.x, y: baseY - pr.h * 0.72, radius: 135, kind: 'pearl', phase: pr.x * 0.01 });
  }

  // 2. Monumental 3-Tiered Stacked Gothic Viaduct Arches spanning the entire 1440px tile!
  const tiers = [
    { y: baseY - 125, span: 180, h: 140, archDepth: 82 },
    { y: baseY - 255, span: 144, h: 130, archDepth: 70 },
    { y: baseY - 355, span: 120, h: 100, archDepth: 54 },
  ];
  for (let ti = 0; ti < tiers.length; ti++) {
    const tr = tiers[ti];
    const count = Math.ceil(INK_W / tr.span);
    for (let i = 0; i < count; i++) {
      const x0 = i * tr.span;
      const pw = 28 - ti * 4;
      // Pier column
      const cg = ctx.createLinearGradient(x0, tr.y, x0 + pw, tr.y);
      cg.addColorStop(0, PAL.washDeep);
      cg.addColorStop(0.6, PAL.washShadow);
      cg.addColorStop(1, PAL.washLit);
      ctx.fillStyle = cg;
      ctx.fillRect(x0, tr.y, pw, tr.h);
      drawInkHatchRect(ctx, x0, tr.y, pw * 0.55, tr.h, 6, true, 0.5);
      ctx.strokeStyle = PAL.inkLine;
      ctx.lineWidth = 2.0;
      ctx.strokeRect(x0, tr.y, pw, tr.h);

      // Arched bridge spandrel
      const ax0 = x0 + pw;
      const ax1 = x0 + tr.span;
      const midX = (ax0 + ax1) * 0.5;
      ctx.beginPath();
      ctx.moveTo(ax0, tr.y);
      ctx.lineTo(ax1, tr.y);
      ctx.lineTo(ax1, tr.y + tr.archDepth);
      ctx.quadraticCurveTo(ax1 - 6, tr.y + 18, midX, tr.y + 14);
      ctx.quadraticCurveTo(ax0 + 6, tr.y + 18, ax0, tr.y + tr.archDepth);
      ctx.closePath();
      ctx.fillStyle = ti === 2 ? PAL.washMid : PAL.washShadow;
      ctx.fill();
      ctx.stroke();

      // Glowing turquoise water-channel trough along top of each aqueduct tier
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x0, tr.y - 6, tr.span, 5);
      ctx.fillStyle = PAL.goldWashMid;
      ctx.fillRect(x0, tr.y - 10, tr.span, 4);
      ctx.strokeRect(x0, tr.y - 10, tr.span, 9);

      // Cascading luminous liquid-crystal waterfall spilling from selected upper sluices!
      if ((i + ti) % 4 === 1 && ti >= 1) {
        const wfG = ctx.createLinearGradient(midX, tr.y, midX, baseY);
        wfG.addColorStop(0, 'rgba(186, 250, 255, 0.72)');
        wfG.addColorStop(0.55, 'rgba(45, 212, 191, 0.34)');
        wfG.addColorStop(1, 'rgba(14, 116, 144, 0)');
        ctx.fillStyle = wfG;
        ctx.fillRect(midX - 11, tr.y + 8, 22, baseY - tr.y);
        lights.push({ x: midX, y: tr.y + 42, radius: 64, kind: 'pearl', phase: i * 1.1 });
      }
    }
  }

  return { canvas: c, lights };
}

function bakeInkTreasuryPyramid(): BakedLandmark {
  // ROOM 3 LANDMARK: STEPPED GOLDEN TREASURY ZIGGURAT, COLOSSAL VAULT WHEEL-DOOR & SCALES OF GREED
  const c = makeCanvas(INK_W, INK_H);
  const ctx = c.getContext('2d')!;
  const lights: PelagiaLightPoint[] = [];
  const cx = INK_W * 0.5;
  const baseY = INK_H * 0.88;

  // 1. Monumental 5-Step Burnished-Gold & Dark-Slate Treasury Ziggurat Pyramid
  const steps = [
    { w: 840, h: 92 },
    { w: 690, h: 86 },
    { w: 540, h: 82 },
    { w: 390, h: 78 },
    { w: 240, h: 74 },
  ];
  let curY = baseY;
  for (let s = 0; s < steps.length; s++) {
    const st = steps[s];
    const x0 = cx - st.w * 0.5;
    const y0 = curY - st.h;
    const g = ctx.createLinearGradient(x0, y0, x0 + st.w, y0);
    g.addColorStop(0, '#2a2210');
    g.addColorStop(0.45, PAL.goldWashDark);
    g.addColorStop(0.8, PAL.goldWashMid);
    g.addColorStop(1, PAL.goldWashLit);
    ctx.fillStyle = g;
    ctx.fillRect(x0, y0, st.w, st.h);
    drawInkHatchRect(ctx, x0, y0, st.w * 0.44, st.h, 7, true, 0.48);

    // Bright gold terrace cornice
    ctx.fillStyle = PAL.goldWashLit;
    ctx.fillRect(x0 - 8, y0, st.w + 16, 8);
    ctx.strokeStyle = PAL.inkLine;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(x0, y0, st.w, st.h);
    ctx.strokeRect(x0 - 8, y0, st.w + 16, 8);

    // Glowing golden treasure-gallery windows across each ziggurat tier
    const wins = Math.max(2, 6 - s);
    for (let w = 0; w < wins; w++) {
      const frac = (w + 1) / (wins + 1);
      const wx = x0 + st.w * frac;
      if (s <= 1 && Math.abs(wx - cx) < 96) continue; // keep center clear for Great Vault Wheel!
      drawEngravedGothicWindow(ctx, wx, y0 + 22, 18, 42, true, lights);
    }
    curY = y0;
  }

  // Crowned Golden Spire Pavilion atop Ziggurat Peak
  drawEngravedSpire(ctx, cx, curY, 92, 92, 110, 0, false, lights);

  // 2. COLOSSAL CIRCULAR ENGRAVED VAULT WHEEL-DOOR at the heart of the Treasury!
  const vY = baseY - 120;
  const vR = 78;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, vY, vR + 10, 0, Math.PI * 2);
  ctx.fillStyle = PAL.goldWashMid;
  ctx.fill();
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 3;
  ctx.stroke();

  const vg = ctx.createRadialGradient(cx, vY, 6, cx, vY, vR);
  vg.addColorStop(0, PAL.winCore);
  vg.addColorStop(0.35, PAL.winGold);
  vg.addColorStop(0.75, '#7c5114');
  vg.addColorStop(1, '#261808');
  ctx.beginPath();
  ctx.arc(cx, vY, vR, 0, Math.PI * 2);
  ctx.fillStyle = vg;
  ctx.fill();
  ctx.stroke();

  // Giant locking spokes & concentric gear ring
  ctx.strokeStyle = PAL.inkLine;
  ctx.lineWidth = 3.2;
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, vY);
    ctx.lineTo(cx + Math.cos(ang) * vR, vY + Math.sin(ang) * vR);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cx, vY, vR * 0.45, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  lights.push({ x: cx, y: vY, radius: 145, kind: 'gold', phase: 0.6 });

  // 3. Giant Suspended Golden Balance-Scales of Greed flanking the pyramid (x=190 & x=1250)
  for (const sx of [190, 1250]) {
    const beamY = 230;
    ctx.strokeStyle = PAL.goldWashLit;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, beamY);
    ctx.moveTo(sx - 92, beamY + 14);
    ctx.lineTo(sx + 92, beamY - 14);
    ctx.stroke();
    // Twin hanging bullion pans
    for (const [px, py] of [
      [sx - 92, beamY + 14],
      [sx + 92, beamY - 14],
    ]) {
      ctx.strokeStyle = PAL.goldWashMid;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - 32, py + 76);
      ctx.moveTo(px, py);
      ctx.lineTo(px + 32, py + 76);
      ctx.stroke();
      ctx.fillStyle = PAL.goldWashLit;
      ctx.beginPath();
      ctx.arc(px, py + 76, 36, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PAL.inkLine;
      ctx.lineWidth = 2;
      ctx.stroke();
      lights.push({ x: px, y: py + 68, radius: 68, kind: 'gold', phase: px * 0.02 });
    }
  }

  return { canvas: c, lights };
}

function bakeInkNereusThroneDome(): BakedLandmark {
  // ROOM 5 LANDMARK: COLOSSAL CROWNED ABYSSAL THRONE DOME OF KING NEREUS
  const c = makeCanvas(INK_W, INK_H);
  const ctx = c.getContext('2d')!;
  const lights: PelagiaLightPoint[] = [];
  const cx = INK_W * 0.5;
  const baseY = INK_H * 0.88;

  // 1. Giant Vaulted Imperial Abyssal Dome Silhouette spanning 760px wide
  const domeR = 320;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, baseY - 110, domeR, Math.PI, 0);
  ctx.lineTo(cx + domeR, INK_H);
  ctx.lineTo(cx - domeR, INK_H);
  ctx.closePath();
  const dg = ctx.createRadialGradient(cx, baseY - 260, 20, cx, baseY - 180, domeR * 1.1);
  dg.addColorStop(0, '#134e5e');
  dg.addColorStop(0.55, '#0a2a38');
  dg.addColorStop(1, '#030d15');
  ctx.fillStyle = dg;
  ctx.fill();
  ctx.strokeStyle = PAL.goldWashMid;
  ctx.lineWidth = 4;
  ctx.stroke();

  // Golden imperial dome ribs & radiant abyssal rose crown oculus
  ctx.save();
  ctx.clip();
  drawInkHatchRect(ctx, cx - domeR, baseY - 110 - domeR, domeR, domeR + 120, 8, true, 0.45);
  for (let r = -4; r <= 4; r++) {
    ctx.strokeStyle = r >= 0 ? PAL.goldWashLit : PAL.goldWashDark;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, baseY - 110, Math.abs(r) * 76 + 10, domeR, 0, Math.PI, 0);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();

  // 2. Giant Golden-Cyan Imperial Crown-Oculus glowing at center of dome
  const ocY = baseY - 295;
  const ocR = 76;
  const og = ctx.createRadialGradient(cx, ocY, 8, cx, ocY, ocR);
  og.addColorStop(0, '#ffffff');
  og.addColorStop(0.35, '#fef08a');
  og.addColorStop(0.7, '#2dd4bf');
  og.addColorStop(1, '#083344');
  ctx.fillStyle = og;
  ctx.beginPath();
  ctx.arc(cx, ocY, ocR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PAL.goldWashLit;
  ctx.lineWidth = 4;
  ctx.stroke();
  lights.push({ x: cx, y: ocY, radius: 195, kind: 'gold', phase: 0.2 });
  lights.push({ x: cx, y: ocY, radius: 155, kind: 'pearl', phase: 1.8 });

  // 3. Colossal Flanked Trident Spires piercing the abyssal canopy!
  for (const side of [-1, 1]) {
    const sx = cx + side * 340;
    drawEngravedSpire(ctx, sx, baseY, 74, 330, 155, side * 0.04, false, lights);
    // Giant crossed trident silhouette rising beside each spire
    ctx.strokeStyle = PAL.goldWashLit;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(sx + side * 120, baseY);
    ctx.lineTo(sx + side * 120, baseY - 390);
    ctx.moveTo(sx + side * 120 - 34, baseY - 320);
    ctx.lineTo(sx + side * 120 + 34, baseY - 320);
    ctx.moveTo(sx + side * 120 - 34, baseY - 320);
    ctx.lineTo(sx + side * 120 - 34, baseY - 380);
    ctx.moveTo(sx + side * 120 + 34, baseY - 320);
    ctx.lineTo(sx + side * 120 + 34, baseY - 380);
    ctx.stroke();
    lights.push({ x: sx + side * 120, y: baseY - 375, radius: 95, kind: 'pearl', phase: side + 2 });
  }

  return { canvas: c, lights };
}

function ensurePelagiaCache(): PelagiaCache {
  if (pelagiaCache) return pelagiaCache;
  const paintSky = bakePaintedSky();
  const paintClouds = bakePaintedCurrentVeils();
  const paintMounts = bakePaintedSeaMounts();
  const aqueduct = bakeInkMidAqueduct();
  const pxLowMist = bakePixelLowMist(360, PIXEL_LOGICAL_H);
  const near = bakePixelNearForeground();
  const close = bakePixelCloseForeground();

  pelagiaCache = {
    paintSky,
    paintClouds,
    paintMounts,
    landmarks: {},
    inkAqueduct: aqueduct.canvas,
    inkAqueductLights: aqueduct.lights,
    pxLowMist,
    pxNearFg: near.canvas,
    pxNearLights: near.lights,
    pxCloseFg: close.canvas,
    pxNearW: near.width,
    pxCloseW: close.width,
  };
  return pelagiaCache;
}

function getStageLandmark(cache: PelagiaCache, roomNumber: number): BakedLandmark {
  const key = Math.max(1, Math.min(5, roomNumber || 4));
  const existing = cache.landmarks[key];
  if (existing) return existing;
  let baked: BakedLandmark;
  if (key === 1) {
    baked = bakeInkSunkenArmada();
  } else if (key === 2) {
    baked = bakeInkCrystalAqueductLandmark();
  } else if (key === 3) {
    baked = bakeInkTreasuryPyramid();
  } else if (key === 5) {
    baked = bakeInkNereusThroneDome();
  } else {
    baked = bakeInkDrownedCathedral();
  }
  cache.landmarks[key] = baked;
  return baked;
}

// ============================================================================
// LIVE CHEAP ATMOSPHERIC ANIMATIONS (Crest Rays, Creatures, Bubbles, Glows)
// ============================================================================
function drawSoftGlowHalos(
  ctx: CanvasRenderingContext2D,
  lights: PelagiaLightPoint[],
  scrollX: number,
  tileW: number,
  scaleX: number,
  scaleY: number,
  viewportW: number,
  time: number
): void {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const startTile = -tileWrap(scrollX, tileW);
  for (let tx = startTile - tileW; tx < viewportW + tileW; tx += tileW) {
    for (const lp of lights) {
      const sx = tx + lp.x * scaleX;
      if (sx < -140 || sx > viewportW + 140) continue;
      const sy = lp.y * scaleY;
      const pulse = 0.88 + 0.14 * Math.sin(time * 2.8 + lp.phase);
      const rad = lp.radius * Math.max(scaleX, scaleY) * pulse;
      const g = ctx.createRadialGradient(sx, sy, 1, sx, sy, rad);
      if (lp.kind === 'gold') {
        g.addColorStop(0, 'rgba(255, 246, 200, 0.36)');
        g.addColorStop(0.35, 'rgba(246, 192, 72, 0.18)');
        g.addColorStop(1, 'rgba(246, 192, 72, 0)');
      } else {
        g.addColorStop(0, 'rgba(216, 255, 252, 0.34)');
        g.addColorStop(0.4, 'rgba(56, 212, 204, 0.16)');
        g.addColorStop(1, 'rgba(56, 212, 204, 0)');
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawMidDepthMarineLife(
  ctx: CanvasRenderingContext2D,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  // 1. Graceful Distant Abyssal Manta Rays gliding through mid-depths (0.18 parallax)
  ctx.save();
  for (let m = 0; m < 3; m++) {
    const speed = 18 + m * 6;
    const span = viewportW + 320;
    const dir = m % 2 === 0 ? 1 : -1;
    const rawX = dir > 0 ? time * speed + m * 410 - camX * 0.18 : -(time * speed) + m * 370 - camX * 0.18;
    const mx = tileWrap(rawX, span) - 160;
    const my = viewportH * (0.22 + m * 0.14) + Math.sin(time * 1.1 + m * 2.1) * 18;
    const flap = Math.sin(time * 2.4 + m * 1.7) * 8;
    const sc = 0.72 + m * 0.2;

    ctx.save();
    ctx.translate(mx, my);
    ctx.scale(dir * sc, sc);
    ctx.fillStyle = 'rgba(4, 24, 34, 0.68)';
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.quadraticCurveTo(6, -16 - flap, -16, -24 - flap);
    ctx.quadraticCurveTo(-8, -4, -22, 0);
    ctx.quadraticCurveTo(-8, 4, -16, 22 + flap * 0.6);
    ctx.quadraticCurveTo(6, 14 + flap * 0.5, 28, 0);
    ctx.closePath();
    ctx.fill();
    // Long whip tail
    ctx.strokeStyle = 'rgba(4, 24, 34, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.quadraticCurveTo(-36, Math.sin(time * 3 + m) * 5, -52, Math.sin(time * 3 + m + 1) * 7);
    ctx.stroke();
    // Subtle cyan rim-light along dorsal edge facing surface breach
    ctx.strokeStyle = 'rgba(132, 236, 228, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(26, -1);
    ctx.quadraticCurveTo(4, -15 - flap, -14, -22 - flap);
    ctx.stroke();
    ctx.restore();
  }

  // 2. Shimmering Distant Schools of Silver-Teal Fish (0.34 parallax)
  for (let sc = 0; sc < 2; sc++) {
    const baseX = tileWrap(-camX * 0.34 + time * (26 + sc * 8) + sc * 520, viewportW + 260) - 130;
    const baseY = viewportH * (0.34 + sc * 0.24) + Math.sin(time * 1.4 + sc) * 14;
    for (let f = 0; f < 9; f++) {
      const fx = Math.round(baseX + (f % 3) * 14 + Math.sin(time * 3 + f) * 5);
      const fy = Math.round(baseY + Math.floor(f / 3) * 9 + Math.cos(time * 2.5 + f) * 4);
      ctx.fillStyle = f % 3 === 0 ? 'rgba(156, 244, 236, 0.42)' : 'rgba(22, 74, 88, 0.56)';
      ctx.fillRect(fx, fy, 6, 2);
      ctx.fillRect(fx - 2, fy - 1, 2, 4);
    }
  }

  // 3. Bioluminescent Pixel-Art Jellyfish pulsing along upper & outer edges (0.48 parallax)
  const pxStep = Math.max(2, Math.round(viewportH / PIXEL_LOGICAL_H));
  for (let j = 0; j < 4; j++) {
    const jx = tileWrap(j * 310 - camX * 0.48 + Math.sin(time * 0.8 + j * 1.9) * 28, viewportW + 140) - 70;
    const jy =
      viewportH * (0.14 + (j % 2) * 0.14) +
      Math.sin(time * 1.7 + j * 2.3) * 16;
    const pulse = Math.sin(time * 3.1 + j * 1.5);
    const bellW = Math.round((7 + pulse * 1.4) * pxStep);
    const bellH = Math.round((5 - pulse * 0.8) * pxStep);
    const sx = Math.round(jx);
    const sy = Math.round(jy);

    // Soft teal/gold aura
    const jg = ctx.createRadialGradient(sx, sy, 2, sx, sy, bellW * 1.8);
    jg.addColorStop(0, j % 2 === 0 ? 'rgba(116, 246, 238, 0.26)' : 'rgba(252, 214, 114, 0.24)');
    jg.addColorStop(1, 'rgba(32, 134, 148, 0)');
    ctx.fillStyle = jg;
    ctx.beginPath();
    ctx.arc(sx, sy, bellW * 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Crisp pixel bell
    ctx.fillStyle = j % 2 === 0 ? '#2dd4bf' : '#f5c451';
    ctx.fillRect(sx - bellW / 2, sy - bellH / 2, bellW, bellH);
    ctx.fillStyle = j % 2 === 0 ? '#ccfbf1' : '#fef3c7';
    ctx.fillRect(sx - bellW / 3, sy - bellH / 2, bellW * 0.66, pxStep);
    // Trailing pixel tentacles
    ctx.fillStyle = j % 2 === 0 ? 'rgba(94, 234, 212, 0.65)' : 'rgba(251, 191, 36, 0.6)';
    for (let t = -1; t <= 1; t++) {
      const tx = sx + t * pxStep * 2;
      const sway = Math.round(Math.sin(time * 4 + j + t) * pxStep);
      ctx.fillRect(tx, sy + bellH / 2, pxStep, pxStep * 3);
      ctx.fillRect(tx + sway, sy + bellH / 2 + pxStep * 3, pxStep, pxStep * 3);
    }
  }
  ctx.restore();
}

function drawMultiDepthParticles(
  ctx: CanvasRenderingContext2D,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  ctx.save();
  // Live animated surface caustic shimmer curtains (subtle, never noisy over player)
  ctx.globalCompositeOperation = 'lighter';
  const shimmerShift = Math.sin(time * 0.55) * 32;
  const sunX = viewportW * 0.72 - tileWrap(camX * 0.01, viewportW) * 0.1 + shimmerShift;
  for (let i = 0; i < 3; i++) {
    const ox = sunX + (i - 1) * 145;
    const alpha = 0.032 + 0.018 * Math.sin(time * 1.4 + i * 2.1);
    const g = ctx.createLinearGradient(ox, 0, ox - 110, viewportH * 0.78);
    g.addColorStop(0, `rgba(182, 255, 248, ${alpha})`);
    g.addColorStop(0.6, `rgba(74, 202, 206, ${alpha * 0.45})`);
    g.addColorStop(1, 'rgba(10, 44, 58, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(ox - 24, 0);
    ctx.lineTo(ox + 34, 0);
    ctx.lineTo(ox - 68, viewportH * 0.82);
    ctx.lineTo(ox - 160, viewportH * 0.82);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';

  // Rising pixel-crisp ocean bubbles & drifting golden abyssal spores across multiple parallax depths
  for (let i = 0; i < 42; i++) {
    const depth = i < 16 ? 0.16 : i < 30 ? 0.42 : 0.78;
    const isGoldSpore = i % 3 === 0;
    const bx =
      tileWrap(i * 113 - camX * depth + Math.sin(time * (1.2 + (i % 4) * 0.3) + i) * 14, viewportW + 40) - 20;
    const speed = isGoldSpore ? 14 + (i % 5) * 4 : 26 + (i % 6) * 8;
    const by = viewportH - tileWrap(i * 67 + time * speed, viewportH + 40) + 20;
    const sz = depth > 0.6 ? 3 : depth > 0.3 ? 2 : 1.5;

    if (isGoldSpore) {
      const glow = 0.38 + 0.38 * Math.sin(time * 3.2 + i);
      ctx.fillStyle = `rgba(252, 222, 128, ${glow})`;
      ctx.fillRect(Math.round(bx), Math.round(by), sz, sz);
    } else {
      ctx.strokeStyle = `rgba(164, 246, 242, ${depth > 0.5 ? 0.5 : 0.28})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bx, by, sz + 0.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(235, 255, 254, 0.65)';
      ctx.fillRect(Math.round(bx - sz * 0.3), Math.round(by - sz * 0.3), 1.4, 1.4);
    }
  }
  ctx.restore();
}

// ============================================================================
// MAIN PARALLAX ENTRY POINT (PER-STAGE ATMOSPHERE + UNIQUE LANDMARK ART!)
// ============================================================================
export function drawSunkenPelagiaParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const cache = ensurePelagiaCache();
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber || 1));
  const landmark = getStageLandmark(cache, roomNum);

  const paintScale = Math.max(viewportH / PAINT_H, viewportW / PAINT_W);
  const paintDrawW = Math.ceil(PAINT_W * paintScale);
  const paintDrawH = Math.ceil(PAINT_H * paintScale);
  const paintY = Math.floor((viewportH - paintDrawH) * 0.5);

  const inkScale = viewportH / INK_H;
  const inkDrawW = Math.ceil(INK_W * inkScale);

  // Integer pixel scale for Technique 3 (Detailed Pixel Art!)
  const pxScale = Math.max(1, Math.round(viewportH / PIXEL_LOGICAL_H));
  const pxDrawH = PIXEL_LOGICAL_H * pxScale;
  const pxDrawY = viewportH - pxDrawH;

  // ── LAYER 1 (0.01): HAND-PAINTED ABYSSAL SKY-WATER & SINGLE SURFACE BREACH ──
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  {
    const xOff = -tileWrap(camX * 0.01, paintDrawW);
    for (let x = xOff - paintDrawW; x < viewportW + paintDrawW; x += paintDrawW) {
      ctx.drawImage(cache.paintSky, x, paintY, paintDrawW, paintDrawH);
    }
  }

  // Per-stage atmospheric color grading so every district immediately feels distinct!
  {
    const tint = ctx.createLinearGradient(0, 0, 0, viewportH);
    if (roomNum === 1) {
      // Stage 1: Sun-breach Emerald-Turquoise Reef Shallows
      tint.addColorStop(0, 'rgba(20, 184, 166, 0.16)');
      tint.addColorStop(0.55, 'rgba(13, 116, 128, 0.08)');
      tint.addColorStop(1, 'rgba(6, 40, 44, 0.14)');
    } else if (roomNum === 2) {
      // Stage 2: Electric Arcane-Cyan Crystal Aqueducts
      tint.addColorStop(0, 'rgba(14, 165, 233, 0.18)');
      tint.addColorStop(0.5, 'rgba(34, 211, 238, 0.1)');
      tint.addColorStop(1, 'rgba(8, 36, 72, 0.22)');
    } else if (roomNum === 3) {
      // Stage 3: Opulent Burnished Gold & Obsidian Treasury Tower
      tint.addColorStop(0, 'rgba(234, 179, 8, 0.18)');
      tint.addColorStop(0.55, 'rgba(161, 98, 7, 0.16)');
      tint.addColorStop(1, 'rgba(28, 22, 8, 0.34)');
    } else if (roomNum === 4) {
      // Stage 4: Deep Royal Abyssal-Violet Pelagian War-Citadel
      tint.addColorStop(0, 'rgba(67, 56, 202, 0.22)');
      tint.addColorStop(0.55, 'rgba(30, 27, 75, 0.24)');
      tint.addColorStop(1, 'rgba(8, 12, 34, 0.36)');
    } else {
      // Stage 5: Imperial Storm-Cyan & Molten Gold Maelstrom Throne Dome
      tint.addColorStop(0, 'rgba(14, 116, 144, 0.2)');
      tint.addColorStop(0.5, 'rgba(245, 158, 11, 0.12)');
      tint.addColorStop(1, 'rgba(3, 12, 22, 0.36)');
    }
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, viewportW, viewportH);
  }

  // Stage 5 Exclusive: Live Rotating Abyssal Maelstrom Vortex in the Sky-Water!
  if (roomNum === 5) {
    ctx.save();
    const vx = viewportW * 0.5;
    const vy = viewportH * 0.34;
    ctx.translate(vx, vy);
    for (let ring = 0; ring < 4; ring++) {
      ctx.save();
      ctx.rotate(time * (0.28 + ring * 0.12) * (ring % 2 === 0 ? 1 : -1));
      ctx.strokeStyle = ring % 2 === 0 ? 'rgba(45, 212, 191, 0.22)' : 'rgba(245, 196, 81, 0.22)';
      ctx.lineWidth = 3 - ring * 0.4;
      ctx.setLineDash([28 + ring * 10, 18 + ring * 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, 120 + ring * 68, 56 + ring * 30, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // ── LAYER 2 (0.03): HAND-PAINTED MARINE CURRENT VEILS / CLOUDS ──
  {
    const drift = time * (roomNum === 2 ? 12 : 5.5);
    const xOff = -tileWrap(camX * 0.03 + drift, paintDrawW);
    for (let x = xOff - paintDrawW; x < viewportW + paintDrawW; x += paintDrawW) {
      ctx.drawImage(cache.paintClouds, x, paintY, paintDrawW, paintDrawH);
    }
  }

  // ── LAYER 3 (0.06): HAND-PAINTED FAR SUNKEN SEA-MOUNTS & CANYON SKYLINE ──
  {
    const xOff = -tileWrap(camX * 0.06, paintDrawW);
    for (let x = xOff - paintDrawW; x < viewportW + paintDrawW; x += paintDrawW) {
      ctx.drawImage(cache.paintMounts, x, paintY, paintDrawW, paintDrawH);
    }
  }

  // ── LAYER 4 (0.08): FAR ABYSSAL MIST SEPARATING MOUNTAINS FROM LANDMARK ──
  {
    const farMist = ctx.createLinearGradient(0, viewportH * 0.36, 0, viewportH);
    farMist.addColorStop(0, 'rgba(10, 44, 58, 0)');
    farMist.addColorStop(0.55, roomNum === 3 ? 'rgba(66, 48, 16, 0.28)' : 'rgba(12, 54, 68, 0.3)');
    farMist.addColorStop(1, 'rgba(4, 22, 32, 0.56)');
    ctx.fillStyle = farMist;
    ctx.fillRect(0, viewportH * 0.36, viewportW, viewportH * 0.64);
  }

  // ── LAYER 5 (0.12): STAGE-UNIQUE INK-ENGRAVED FOCAL LANDMARK ──
  {
    const scroll = camX * 0.12;
    const xOff = -tileWrap(scroll, inkDrawW);
    for (let x = xOff - inkDrawW; x < viewportW + inkDrawW; x += inkDrawW) {
      ctx.drawImage(landmark.canvas, x, 0, inkDrawW, viewportH);
    }
    drawSoftGlowHalos(ctx, landmark.lights, scroll, inkDrawW, inkScale, inkScale, viewportW, time);
  }

  // ── LAYER 6 (0.18): MID MARINE FOG + GLIDING MANTA RAYS & FISH SCHOOLS ──
  {
    const midFog = ctx.createLinearGradient(0, viewportH * 0.45, 0, viewportH);
    midFog.addColorStop(0, 'rgba(14, 62, 76, 0)');
    midFog.addColorStop(0.58, roomNum === 4 ? 'rgba(26, 22, 64, 0.34)' : 'rgba(14, 64, 78, 0.32)');
    midFog.addColorStop(1, 'rgba(4, 20, 30, 0.62)');
    ctx.fillStyle = midFog;
    ctx.fillRect(0, viewportH * 0.45, viewportW, viewportH * 0.55);
  }
  drawMidDepthMarineLife(ctx, camX, viewportW, viewportH, time);

  // ── LAYER 7 (0.25): INK-ENGRAVED MID ARCHITECTURE — SUBMERGED COLONNADE ──
  // Room 1 omits the heavy aqueduct mid-colonnade so the sunken armada reef horizon breathes openly!
  if (roomNum !== 1) {
    const scroll = camX * 0.25;
    const xOff = -tileWrap(scroll, inkDrawW);
    ctx.globalAlpha = roomNum === 3 ? 0.72 : 1;
    for (let x = xOff - inkDrawW; x < viewportW + inkDrawW; x += inkDrawW) {
      ctx.drawImage(cache.inkAqueduct, x, 0, inkDrawW, viewportH);
    }
    ctx.globalAlpha = 1;
    drawSoftGlowHalos(ctx, cache.inkAqueductLights, scroll, inkDrawW, inkScale, inkScale, viewportW, time);
  }

  // ── LAYER 8 (0.40): BAYER-DITHERED PIXEL LOW SEABED MIST ──
  ctx.imageSmoothingEnabled = false;
  {
    const mistDrawW = cache.pxLowMist.width * pxScale;
    const drift = time * 14;
    const xOff = -tileWrap(camX * 0.4 + drift, mistDrawW);
    for (let x = xOff - mistDrawW; x < viewportW + mistDrawW; x += mistDrawW) {
      ctx.drawImage(cache.pxLowMist, Math.floor(x), pxDrawY, mistDrawW, pxDrawH);
    }
  }

  // ── LAYER 9 (0.60): DETAILED PIXEL-ART NEAR FOREGROUND ──
  {
    const nearDrawW = cache.pxNearW * pxScale;
    const scroll = camX * 0.6;
    const xOff = -tileWrap(scroll, nearDrawW);
    ctx.globalAlpha = roomNum === 5 ? 0.68 : 1;
    for (let x = xOff - nearDrawW; x < viewportW + nearDrawW; x += nearDrawW) {
      ctx.drawImage(cache.pxNearFg, Math.floor(x), pxDrawY, nearDrawW, pxDrawH);
    }
    ctx.globalAlpha = 1;
    drawSoftGlowHalos(
      ctx,
      cache.pxNearLights,
      scroll,
      nearDrawW,
      pxScale,
      pxScale,
      viewportW,
      time
    );
  }

  // ── LAYER 10: LIVE MULTI-DEPTH CAUSTICS, RISING BUBBLES & GOLDEN SPORES ──
  drawMultiDepthParticles(ctx, camX, viewportW, viewportH, time);

  // ── LAYER 11 (1.08): SUBTLE CLOSE FOREGROUND EDGE FRAMING ──
  {
    const closeDrawW = cache.pxCloseW * pxScale;
    const xOff = -tileWrap(camX * 1.08, closeDrawW);
    ctx.globalAlpha = 0.58;
    for (let x = xOff - closeDrawW; x < viewportW + closeDrawW; x += closeDrawW) {
      ctx.drawImage(cache.pxCloseFg, Math.floor(x), pxDrawY, closeDrawW, pxDrawH);
    }
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

// ============================================================================
// PER-STAGE WORLD-SPACE SET-PIECE ART FOR SUNKEN PELAGIA (Rooms 1..5)
// Every room gets distinct world-space architectural monuments & props!
// ============================================================================
export function drawSunkenPelagiaArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const worldW = stage.worldWidth;
  const floorY = stage.floorY;
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber || 1));

  ctx.save();

  if (roomNum === 1) {
    // ── STAGE 1 SET-PIECE ART: SUNKEN ARMADA ANCHOR CHAINS, SHIP-RIB ARCHES & KELP MOORINGS ──
    // 1. Giant swaying sunken anchor chains dropping from ceiling into the deep wreck bays
    for (const cx of [620, 1480, 2580, 3680, 4880]) {
      ctx.strokeStyle = 'rgba(20, 48, 56, 0.72)';
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      const sway = Math.sin(time * 1.4 + cx * 0.01) * 16;
      ctx.moveTo(cx, 0);
      ctx.quadraticCurveTo(cx + sway, floorY * 0.5, cx + sway * 0.5, floorY + 260);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // 2. Curved Broken Ship-Rib Arches framing the Center Impaled Flagship Hull (x=1960..3260)
    for (let x = 2000; x <= 3240; x += 248) {
      ctx.strokeStyle = 'rgba(138, 96, 42, 0.42)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(x - 60, floorY);
      ctx.quadraticCurveTo(x - 86, floorY - 220, x + 20, floorY - 340);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(242, 207, 126, 0.25)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    // 3. Barnacle-crusted Bronze Mooring Bollards + Swaying Bioluminescent Kelp Ribbons
    for (let x = 240; x < worldW - 140; x += 560) {
      const sway = Math.sin(time * 2.1 + x * 0.015) * 12;
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.36)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x - 28, floorY);
      ctx.quadraticCurveTo(x - 28 + sway, floorY - 95, x - 22 + sway * 1.4, floorY - 190);
      ctx.stroke();

      ctx.fillStyle = 'rgba(18, 42, 46, 0.78)';
      ctx.fillRect(x - 14, floorY - 82, 28, 82);
      ctx.fillStyle = '#c49038';
      ctx.fillRect(x - 20, floorY - 90, 40, 10);
      ctx.fillStyle = '#99f6e4';
      ctx.beginPath();
      ctx.arc(x, floorY - 98, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (roomNum === 2) {
    // ── STAGE 2 SET-PIECE ART: HYDRAULIC CRYSTAL CONDUITS, LUMINOUS WATERFALLS & PRISM PYLONS ──
    // 1. Cascading Luminous Liquid-Crystal Waterfalls behind each sluice tower!
    for (const wx of [840, 1620, 2420, 3260, 4120, 5200]) {
      const flowShift = (time * 90) % 44;
      const wg = ctx.createLinearGradient(wx, 180, wx, floorY + 260);
      wg.addColorStop(0, 'rgba(165, 243, 252, 0.24)');
      wg.addColorStop(0.55, 'rgba(34, 211, 238, 0.16)');
      wg.addColorStop(1, 'rgba(14, 116, 144, 0)');
      ctx.fillStyle = wg;
      ctx.fillRect(wx - 24, 180, 48, floorY + 80);

      ctx.strokeStyle = 'rgba(207, 250, 254, 0.34)';
      ctx.lineWidth = 2;
      for (let yy = 200 + flowShift; yy < floorY + 180; yy += 44) {
        ctx.beginPath();
        ctx.moveTo(wx - 10, yy);
        ctx.lineTo(wx - 10, yy + 22);
        ctx.moveTo(wx + 8, yy - 12);
        ctx.lineTo(wx + 8, yy + 12);
        ctx.stroke();
      }
    }
    // 2. Pulsing Hexagonal Mutation Crystal Clusters erupting along the aqueduct base
    for (let x = 280; x < worldW - 140; x += 520) {
      const pulse = 0.78 + 0.22 * Math.sin(time * 3.4 + x * 0.02);
      ctx.fillStyle = `rgba(34, 211, 238, ${0.38 * pulse})`;
      for (const [ox, h, w] of [
        [-18, 72, 14],
        [0, 114, 18],
        [18, 62, 13],
      ]) {
        ctx.beginPath();
        ctx.moveTo(x + ox - w * 0.5, floorY);
        ctx.lineTo(x + ox - w * 0.4, floorY - h * 0.72);
        ctx.lineTo(x + ox, floorY - h);
        ctx.lineTo(x + ox + w * 0.4, floorY - h * 0.72);
        ctx.lineTo(x + ox + w * 0.5, floorY);
        ctx.closePath();
        ctx.fill();
      }
      // Gilded conduit ring collar
      ctx.fillStyle = '#c49038';
      ctx.fillRect(x - 28, floorY - 14, 56, 14);
    }
  } else if (roomNum === 3) {
    // ── STAGE 3 SET-PIECE ART: GOLDEN VAULT ARCHES, BULLION MOUNDS & CHANDELIER CHAINS ──
    // 1. Long Hanging Golden Chandelier Chains anchoring every chandelier platform to the ceiling!
    for (const p of stage.platforms) {
      if (p.style !== 'gothic_chandelier') continue;
      const midX = p.x + p.w * 0.5;
      ctx.strokeStyle = 'rgba(245, 196, 81, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(midX, 0);
      ctx.lineTo(midX, p.y);
      ctx.moveTo(p.x + 24, p.y - 38);
      ctx.lineTo(midX, p.y - 68);
      ctx.lineTo(p.x + p.w - 24, p.y - 38);
      ctx.stroke();
    }
    // 2. Monumental Gilded Sun-Vault Arches & Shimmering Treasure Bullion Mounds!
    const vaultBases = [
      { x: 340, y: 780 },
      { x: 920, y: 940 },
      { x: 1360, y: 1140 },
      { x: 1920, y: 1510 },
      { x: 2560, y: 1510 },
      { x: 3260, y: 1140 },
      { x: 3860, y: 980 },
      { x: 4660, y: 980 },
    ];
    for (const vb of vaultBases) {
      // Grand golden vault arch framing behind terrace
      ctx.strokeStyle = 'rgba(245, 196, 81, 0.28)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(vb.x, vb.y - 120, 128, Math.PI, 0);
      ctx.stroke();

      // Glinting piled gold-coin & bullion mound
      const glint = 0.72 + 0.28 * Math.sin(time * 4 + vb.x * 0.03);
      ctx.fillStyle = `rgba(217, 152, 38, ${0.48 * glint})`;
      ctx.beginPath();
      ctx.moveTo(vb.x - 76, vb.y);
      ctx.quadraticCurveTo(vb.x - 24, vb.y - 54, vb.x, vb.y - 42);
      ctx.quadraticCurveTo(vb.x + 28, vb.y - 64, vb.x + 76, vb.y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(254, 240, 138, ${0.62 * glint})`;
      ctx.fillRect(vb.x - 16, vb.y - 32, 6, 4);
      ctx.fillRect(vb.x + 18, vb.y - 24, 5, 4);
      ctx.fillRect(vb.x - 2, vb.y - 18, 6, 4);
    }
  } else if (roomNum === 4) {
    // ── STAGE 4 SET-PIECE ART: PELAGIAN TRIDENT WAR-BANNERS & FLOATING CHASM RUNE RINGS ──
    // 1. Floating Rotating Hexagonal Arcane Rune Rings suspended over the 920px Abyssal Chasm!
    for (const [rx, ry, rad] of [
      [2560, 440, 42],
      [2840, 370, 56],
      [3120, 460, 40],
    ]) {
      ctx.save();
      ctx.translate(rx, ry + Math.sin(time * 1.8 + rx * 0.01) * 14);
      ctx.rotate(time * 0.7);
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.36)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    // 2. Fluttering Royal Pelagian Trident War-Banners + Glowing Sea-Sentinel Piers
    for (let x = 260; x < worldW - 140; x += 520) {
      if (x > 2360 && x < 3320) continue; // open chasm!
      const wave = Math.sin(time * 3.1 + x * 0.02) * 10;
      // Tall stone war-pike pole
      ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
      ctx.fillRect(x - 4, floorY - 235, 8, 235);
      // Fluttering Abyssal-Teal & Gold Trident Banner
      ctx.fillStyle = 'rgba(19, 78, 94, 0.72)';
      ctx.beginPath();
      ctx.moveTo(x - 24, floorY - 215);
      ctx.lineTo(x + 24, floorY - 215);
      ctx.lineTo(x + 24 + wave, floorY - 96);
      ctx.lineTo(x + wave * 0.7, floorY - 72);
      ctx.lineTo(x - 24 + wave, floorY - 96);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#f5c451';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Gold trident emblem on banner
      ctx.beginPath();
      ctx.moveTo(x + wave * 0.3, floorY - 118);
      ctx.lineTo(x + wave * 0.3, floorY - 186);
      ctx.moveTo(x - 10 + wave * 0.3, floorY - 168);
      ctx.lineTo(x + 10 + wave * 0.3, floorY - 168);
      ctx.stroke();
    }
  } else {
    // ── STAGE 5 SET-PIECE ART: IMPERIAL GOLDEN SEA-KING THRONE & CROSSED TRIDENT MONUMENTS ──
    const cx = worldW * 0.5;
    // 1. Giant Luminous Rotating Crown-Halo Ring behind King Nereus's Throne!
    ctx.save();
    ctx.translate(cx, floorY - 255);
    ctx.rotate(time * 0.32);
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.38)';
    ctx.lineWidth = 5;
    ctx.setLineDash([22, 14]);
    ctx.beginPath();
    ctx.arc(0, 0, 235, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.rotate(-time * 0.65);
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.32)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 195, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 2. Monumental Carved Golden & Crystal Sea-King Throne Silhouette centered at cx!
    ctx.fillStyle = 'rgba(10, 32, 44, 0.72)';
    ctx.beginPath();
    ctx.moveTo(cx - 110, floorY);
    ctx.lineTo(cx - 96, floorY - 310);
    ctx.lineTo(cx - 46, floorY - 270);
    ctx.lineTo(cx, floorY - 380);
    ctx.lineTo(cx + 46, floorY - 270);
    ctx.lineTo(cx + 96, floorY - 310);
    ctx.lineTo(cx + 110, floorY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 196, 81, 0.56)';
    ctx.lineWidth = 4;
    ctx.stroke();

    // 3. Twin Colossal Flanking Crystal Trident Statues (x=420 & x=2080)
    for (const tx of [360, worldW - 360]) {
      ctx.strokeStyle = 'rgba(245, 196, 81, 0.42)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(tx, floorY);
      ctx.lineTo(tx, floorY - 410);
      ctx.moveTo(tx - 38, floorY - 330);
      ctx.lineTo(tx + 38, floorY - 330);
      ctx.moveTo(tx - 38, floorY - 330);
      ctx.lineTo(tx - 38, floorY - 395);
      ctx.moveTo(tx + 38, floorY - 330);
      ctx.lineTo(tx + 38, floorY - 395);
      ctx.stroke();
      const pulse = 0.8 + 0.2 * Math.sin(time * 4 + tx);
      const g = ctx.createRadialGradient(tx, floorY - 395, 2, tx, floorY - 395, 58 * pulse);
      g.addColorStop(0, 'rgba(186, 255, 250, 0.65)');
      g.addColorStop(1, 'rgba(45, 212, 191, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(tx, floorY - 395, 58 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

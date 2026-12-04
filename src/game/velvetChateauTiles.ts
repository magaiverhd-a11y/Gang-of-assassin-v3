import { Platform } from './types';

// ============================================================================
// VELVET BLOOD CHATEAU — SYMPHONY OF THE NIGHT PIXEL-ART TILE & STRUCTURE SET
// True pixel-art offscreen tile patterns (4x4 Bayer dithering, crisp nearest
// scaling) + bespoke Gothic Chateau floors, walls, staircases, velvet balconies,
// hanging crystal chandelier decks, crimson wine-blood spring basins & arches.
// ============================================================================

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type RGB = readonly [number, number, number];

// Palette harmonized identically with velvetChateauBg.ts for seamless SotN cohesion
const C = {
  ink: [11, 5, 14] as RGB,
  plumVoid: [20, 9, 24] as RGB,
  ashlarDark: [32, 17, 36] as RGB,
  ashlarMid: [49, 27, 52] as RGB,
  ashlarLight: [72, 42, 74] as RGB,
  ashlarHi: [104, 66, 98] as RGB,
  ashlarRim: [152, 108, 126] as RGB,

  marbleDark: [84, 58, 72] as RGB,
  marbleMid: [132, 98, 110] as RGB,
  marbleLight: [184, 148, 152] as RGB,
  marbleCream: [232, 206, 200] as RGB,

  velvetDeep: [54, 7, 22] as RGB,
  velvetDark: [88, 11, 32] as RGB,
  velvetMid: [138, 18, 46] as RGB,
  velvetBright: [188, 30, 62] as RGB,
  velvetRim: [230, 68, 94] as RGB,

  goldDark: [94, 58, 18] as RGB,
  goldMid: [158, 106, 36] as RGB,
  goldBright: [218, 162, 60] as RGB,
  goldGleam: [252, 228, 138] as RGB,

  woodDeep: [38, 14, 18] as RGB,
  woodMid: [68, 26, 28] as RGB,
  woodLight: [106, 44, 40] as RGB,

  rubyDark: [112, 14, 42] as RGB,
  rubyBright: [226, 38, 82] as RGB,
  rubyGlow: [255, 146, 170] as RGB,

  ivyDark: [18, 32, 24] as RGB,
  ivyLight: [42, 68, 50] as RGB,
} as const;

function hash2(x: number, y: number, seed = 41): number {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

class TilePixelBuf {
  readonly w: number;
  readonly h: number;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly img: ImageData;
  private readonly data: Uint8ClampedArray;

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

  px(x: number, y: number, col: RGB, alpha = 255): void {
    const ix = x | 0;
    const iy = y | 0;
    if (ix < 0 || ix >= this.w || iy < 0 || iy >= this.h) return;
    const idx = (iy * this.w + ix) * 4;
    this.data[idx] = col[0];
    this.data[idx + 1] = col[1];
    this.data[idx + 2] = col[2];
    this.data[idx + 3] = alpha;
  }

  rect(x: number, y: number, w: number, h: number, col: RGB): void {
    for (let py = y; py < y + h; py++) {
      for (let px = x; px < x + w; px++) {
        this.px(px, py, col);
      }
    }
  }

  bayerPick(x: number, y: number, ramp: readonly RGB[], t: number): RGB {
    const clamped = Math.max(0, Math.min(0.999, t));
    const scaled = clamped * (ramp.length - 1);
    const i0 = Math.floor(scaled);
    const frac = scaled - i0;
    const th = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
    return ramp[frac > th ? Math.min(ramp.length - 1, i0 + 1) : i0];
  }

  commit(): HTMLCanvasElement {
    this.ctx.putImageData(this.img, 0, 0);
    return this.canvas;
  }
}

interface ChateauTileAtlas {
  floorStone: HTMLCanvasElement; // 64x64 logical pixels -> 192x192 world (scale 3)
  bossFloor: HTMLCanvasElement; // 64x64 logical pixels
  wallMasonry: HTMLCanvasElement; // 48x64 logical pixels -> 144x192 world (scale 3)
  cellarBrick: HTMLCanvasElement; // 48x48 logical pixels
}

let cachedAtlas: ChateauTileAtlas | null = null;

function buildFloorTile(isBoss: boolean): HTMLCanvasElement {
  const W = 64;
  const H = 64;
  const b = new TilePixelBuf(W, H);

  // 1. Top 3px: Plush Crimson Velvet Runner Edge / Gold Imperial Carpet Trim
  for (let x = 0; x < W; x++) {
    const weave = (x & 3) === 0;
    b.px(x, 0, isBoss ? C.goldGleam : C.velvetRim);
    b.px(x, 1, isBoss ? (weave ? C.goldBright : C.velvetBright) : (weave ? C.velvetBright : C.velvetMid));
    b.px(x, 2, isBoss ? C.velvetBright : C.velvetDark);
    b.px(x, 3, C.goldBright);
    b.px(x, 4, (x % 8 === 0 || x % 8 === 1) ? C.goldGleam : C.goldDark);
  }

  // 2. Rows 5..14: Polished Checkered Rose-Ivory & Burgundy Marble Floor Frieze
  for (let y = 5; y <= 14; y++) {
    for (let x = 0; x < W; x++) {
      const tileIdx = (x >> 4) & 1; // 16px alternating marble blocks
      const lx = x & 15;
      const ly = y - 5;
      if (lx === 0 || y === 14) {
        b.px(x, y, C.ink);
        continue;
      }
      if (y === 5) {
        b.px(x, y, tileIdx === 0 ? C.marbleCream : C.ashlarRim);
        continue;
      }
      const vein = hash2((x + y) >> 1, y >> 1, 77);
      if (tileIdx === 0) {
        // Warm antique rose-cream marble slab
        let col: RGB = ly < 4 ? C.marbleLight : C.marbleMid;
        if (lx === 1) col = C.marbleCream;
        else if (lx === 15 || ly === 8) col = C.marbleDark;
        else if (vein > 0.86) col = C.marbleDark;
        else if (vein < 0.14) col = C.marbleCream;
        b.px(x, y, col);
      } else {
        // Deep royal burgundy-amethyst marble slab with subtle ruby inlay
        let col: RGB = ly < 4 ? C.ashlarLight : C.ashlarMid;
        if (lx === 1) col = C.ashlarHi;
        else if (lx === 15 || ly === 8) col = C.ashlarDark;
        else if (isBoss && lx >= 6 && lx <= 10 && ly >= 3 && ly <= 6) {
          col = (lx === 8 && ly === 4) ? C.goldGleam : C.goldMid;
        } else if (vein > 0.84) col = C.velvetDark;
        b.px(x, y, col);
      }
    }
  }

  // 3. Rows 15..18: Carved Gothic Dentil Molding + Gold Trim Divider
  for (let x = 0; x < W; x++) {
    const tooth = (x % 6) < 3;
    b.px(x, 15, C.goldMid);
    b.px(x, 16, tooth ? C.ashlarHi : C.plumVoid);
    b.px(x, 17, tooth ? C.ashlarMid : C.ink);
    b.px(x, 18, C.ink);
  }

  // 4. Rows 19..63: Deep Sub-Floor Ashlar Masonry with Recessed Pointed Gothic Blind Arches!
  const stoneRamp: readonly RGB[] = [C.ashlarHi, C.ashlarLight, C.ashlarMid, C.ashlarDark, C.plumVoid];
  for (let y = 19; y < H; y++) {
    const depthT = (y - 19) / (H - 19);
    const course = Math.floor((y - 19) / 11);
    const rowOff = (course & 1) * 8;
    const ly = (y - 19) % 11;
    for (let x = 0; x < W; x++) {
      const bx = (x + rowOff) % 16;
      const stoneSeed = hash2((x + rowOff) >> 4, course, 193);
      if (bx === 0 || ly === 0) {
        b.px(x, y, C.ink);
      } else if (ly === 1) {
        b.px(x, y, depthT < 0.45 ? C.ashlarHi : C.ashlarLight);
      } else if (bx === 1) {
        b.px(x, y, C.ashlarLight);
      } else if (bx === 15 || ly === 10) {
        b.px(x, y, C.plumVoid);
      } else {
        const tone = Math.min(0.99, Math.max(0.08, depthT * 0.62 + (stoneSeed - 0.5) * 0.34));
        let col = b.bayerPick(x, y, stoneRamp, tone);
        // Occasional hairline crack
        if (stoneSeed > 0.84 && bx === 7 && ly > 2 && ly < 8) col = C.ink;
        b.px(x, y, col);
      }
    }
  }

  // Recessed Gothic blind-arcade niche centered in sub-floor masonry (x = 18..46, y = 24..56)
  for (let y = 24; y <= 56; y++) {
    let half = 11;
    if (y < 36) {
      const t = (y - 24) / 12;
      half = Math.round(Math.pow(t, 0.68) * 11);
    }
    const cx = 32;
    for (let dx = -half; dx <= half; dx++) {
      const px = cx + dx;
      const absD = Math.abs(dx);
      if (absD === half || y === 56) {
        b.px(px, y, dx > 0 ? C.ashlarRim : C.ink);
      } else if (absD === half - 1) {
        b.px(px, y, dx > 0 ? C.ashlarHi : C.plumVoid);
      } else {
        // Deep recessed shadow niche with subtle gilded boss medallion or diamond crest
        const inCrest = Math.abs(dx) + Math.abs(y - 42) <= 4;
        if (inCrest) {
          b.px(px, y, isBoss ? (Math.abs(dx) + Math.abs(y - 42) <= 2 ? C.rubyBright : C.goldBright) : C.velvetMid);
        } else {
          b.px(px, y, (px + y) % 5 === 0 ? C.ashlarDark : C.plumVoid);
        }
      }
    }
  }

  return b.commit();
}

function buildWallMasonryTile(): HTMLCanvasElement {
  const W = 48;
  const H = 64;
  const b = new TilePixelBuf(W, H);
  const ramp: readonly RGB[] = [C.ashlarHi, C.ashlarLight, C.ashlarMid, C.ashlarDark, C.plumVoid];

  // Rich SotN beveled Chateau stone blocks with subtle damask recessed pilasters
  for (let y = 0; y < H; y++) {
    const course = Math.floor(y / 8);
    const off = (course & 1) * 8;
    const ly = y % 8;
    for (let x = 0; x < W; x++) {
      const bx = (x + off) % 16;
      const hVal = hash2((x + off) >> 4, course, 311);
      if (bx === 0 || ly === 0) {
        b.px(x, y, C.ink);
      } else if (ly === 1) {
        b.px(x, y, C.ashlarHi);
      } else if (bx === 1) {
        b.px(x, y, C.ashlarLight);
      } else if (bx === 15 || ly === 7) {
        b.px(x, y, C.plumVoid);
      } else {
        const t = 0.25 + (hVal - 0.5) * 0.42 + (ly / 8) * 0.22;
        b.px(x, y, b.bayerPick(x, y, ramp, t));
      }
    }
  }

  // Ornate carved vertical crimson-and-gold damask gothic panel inset in middle of wall tile
  for (let y = 8; y < 56; y++) {
    for (let x = 14; x < 34; x++) {
      const border = x === 14 || x === 33 || y === 8 || y === 55;
      const innerBorder = x === 15 || x === 32 || y === 9 || y === 54;
      if (border) {
        b.px(x, y, x === 33 || y === 55 ? C.ashlarRim : C.ink);
      } else if (innerBorder) {
        b.px(x, y, C.goldMid);
      } else {
        // Woven velvet diamond damask pattern
        const d = (Math.abs((x - 24) % 8) + Math.abs((y - 16) % 8)) % 8;
        b.px(x, y, d === 0 || d === 1 ? C.velvetMid : d === 2 ? C.velvetDark : C.velvetDeep);
      }
    }
  }
  return b.commit();
}

function buildCellarBrickTile(): HTMLCanvasElement {
  const W = 48;
  const H = 48;
  const b = new TilePixelBuf(W, H);
  for (let y = 0; y < H; y++) {
    const row = Math.floor(y / 6);
    const off = (row & 1) * 6;
    const ly = y % 6;
    for (let x = 0; x < W; x++) {
      const bx = (x + off) % 12;
      const n = hash2((x + off) >> 3, row, 509);
      if (bx === 0 || ly === 0) {
        b.px(x, y, C.ink);
      } else if (ly === 1) {
        b.px(x, y, n > 0.6 ? C.velvetDark : C.ashlarMid);
      } else {
        b.px(x, y, n > 0.72 ? C.velvetDeep : n < 0.25 ? C.plumVoid : C.ashlarDark);
      }
    }
  }
  return b.commit();
}

function getAtlas(): ChateauTileAtlas {
  if (cachedAtlas) return cachedAtlas;
  cachedAtlas = {
    floorStone: buildFloorTile(false),
    bossFloor: buildFloorTile(true),
    wallMasonry: buildWallMasonryTile(),
    cellarBrick: buildCellarBrickTile(),
  };
  return cachedAtlas;
}

// Helper: Tile a pre-baked pixel-art canvas cleanly across a world rectangle at scale S
function blitTiledPixelCanvas(
  ctx: CanvasRenderingContext2D,
  img: HTMLCanvasElement,
  x: number,
  y: number,
  w: number,
  h: number,
  scale = 3,
  pinTop = true
): void {
  const tw = img.width * scale;
  const th = img.height * scale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.imageSmoothingEnabled = false;
  const startX = Math.floor(x / tw) * tw;
  const startY = pinTop ? y : Math.floor(y / th) * th;
  for (let py = startY; py < y + h; py += th) {
    for (let px = startX; px < x + w; px += tw) {
      ctx.drawImage(img, Math.round(px), Math.round(py), tw, th);
    }
  }
  ctx.restore();
}

function drawCrumblePixelCracks(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isShaking: boolean
): void {
  ctx.fillStyle = isShaking ? '#fde047' : '#0b0510';
  const count = Math.max(2, Math.floor(w / 54));
  for (let i = 0; i < count; i++) {
    const cx = Math.round(x + (w * (i + 0.5)) / count);
    ctx.fillRect(cx, y + 2, 3, Math.min(8, h - 4));
    ctx.fillRect(cx + 3, y + 7, 3, Math.min(6, h - 8));
    ctx.fillRect(cx - 3, y + 10, 3, Math.max(3, h - 12));
  }
}

// ============================================================================
// 1. VELVET CARPET BALCONY ('velvet_carpet_balcony')
// Signature SotN crimson-velvet draped carved stone gallery with gold tassels
// ============================================================================

export function drawVelvetCarpetBalcony(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number
): void {
  const { w, h } = p;
  const P = 3;
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Carved obsidian-amethyst gothic stone beam body
  ctx.fillStyle = '#0b0510';
  ctx.fillRect(x, y, w, h + 4);
  ctx.fillStyle = '#311b34';
  ctx.fillRect(x + P, y + 6, w - P * 2, Math.max(6, h - 6));

  // Beveled stone masonry joints & carved gothic trefoil cutouts along fascia
  for (let sx = x + 12; sx < x + w - 16; sx += 24) {
    ctx.fillStyle = '#482a4a';
    ctx.fillRect(sx, y + 9, 18, Math.max(4, h - 12));
    ctx.fillStyle = '#140918';
    ctx.fillRect(sx + 5, y + 11, 8, Math.max(3, h - 14));
    ctx.fillStyle = '#986c7e';
    ctx.fillRect(sx, y + 9, 18, 2);
  }

  // Plush crimson velvet carpet runner draped over the top edge
  ctx.fillStyle = isShaking ? '#fde047' : '#bc1e3e';
  ctx.fillRect(x - 2, y, w + 4, 6);
  ctx.fillStyle = isShaking ? '#fffbeb' : '#e6445e';
  ctx.fillRect(x - 2, y, w + 4, 2);
  // Gilded woven baroque braid trim beneath velvet top
  ctx.fillStyle = '#daa23c';
  ctx.fillRect(x - 2, y + 6, w + 4, 3);
  ctx.fillStyle = '#fce48a';
  for (let gx = x + 4; gx < x + w - 4; gx += 12) {
    ctx.fillRect(gx, y + 6, 4, 2);
  }

  // Hanging scalloped crimson velvet valance & swaying gold tassels underneath!
  const sway = Math.round(Math.sin(time * 2.2 + x * 0.02) * 1.2);
  for (let vx = x + 14; vx < x + w - 24; vx += 36) {
    ctx.fillStyle = '#580b20';
    ctx.fillRect(vx, y + h, 24, 6);
    ctx.fillStyle = '#8a122e';
    ctx.fillRect(vx + 3, y + h, 18, 9);
    ctx.fillStyle = '#bc1e3e';
    ctx.fillRect(vx + 6, y + h, 12, 11);
    // Gold fringe edge & hanging tassel tip
    ctx.fillStyle = '#daa23c';
    ctx.fillRect(vx + 3, y + h + 8, 18, 2);
    ctx.fillStyle = '#fce48a';
    ctx.fillRect(vx + 10 + sway, y + h + 10, 4, 6);
  }

  // Ornate gilded end-cap brackets (left & right corners)
  for (const ex of [x - 4, x + w - 8]) {
    ctx.fillStyle = '#5e3a12';
    ctx.fillRect(ex, y - 2, 12, h + 6);
    ctx.fillStyle = '#daa23c';
    ctx.fillRect(ex + 2, y, 8, h + 2);
    ctx.fillStyle = '#fce48a';
    ctx.fillRect(ex + 3, y, 6, 3);
  }

  if (p.crumbling) drawCrumblePixelCracks(ctx, x, y, w, h, isShaking);
  ctx.restore();
}

// ============================================================================
// 2. GRAND MARBLE STAIRCASE TREAD ('velvet_stair_step')
// Sweeping Castlevania grand marble stair riser with crimson runner & brass rod
// ============================================================================

export function drawVelvetStairStep(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean
): void {
  const { w, h } = p;
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Deep shadow skirt & carved marble riser block
  ctx.fillStyle = '#0b0510';
  ctx.fillRect(x - 2, y, w + 4, h + 4);
  ctx.fillStyle = '#84626e';
  ctx.fillRect(x, y + 5, w, Math.max(6, h - 5));
  ctx.fillStyle = '#b89498';
  ctx.fillRect(x, y + 5, w, 4);

  // Polished antique cream marble tread lip overhanging edges
  ctx.fillStyle = isShaking ? '#fde047' : '#e8cec8';
  ctx.fillRect(x - 4, y, w + 8, 5);
  ctx.fillStyle = '#fff5ee';
  ctx.fillRect(x - 4, y, w + 8, 2);

  // Centered plush crimson stair-carpet runner + gleaming brass stair rod!
  const pad = Math.min(20, Math.floor(w * 0.16));
  const rw = Math.max(16, w - pad * 2);
  const rx = x + pad;
  ctx.fillStyle = '#8a122e';
  ctx.fillRect(rx, y, rw, h + 2);
  ctx.fillStyle = '#bc1e3e';
  ctx.fillRect(rx + 4, y, Math.max(6, rw - 8), h);
  // Gold embroidery stripe down both runner borders
  ctx.fillStyle = '#daa23c';
  ctx.fillRect(rx + 2, y, 3, h + 2);
  ctx.fillRect(rx + rw - 5, y, 3, h + 2);
  // Gleaming gilded brass stair rod across riser seam
  ctx.fillStyle = '#fce48a';
  ctx.fillRect(rx - 3, y + 6, rw + 6, 3);
  ctx.fillStyle = '#9e6a24';
  ctx.fillRect(rx - 5, y + 5, 4, 5);
  ctx.fillRect(rx + rw + 1, y + 5, 4, 5);

  // Carved stone corbel brackets tucked beneath outer step overhangs
  ctx.fillStyle = '#482a4a';
  ctx.fillRect(x, y + h, 10, 6);
  ctx.fillRect(x + w - 10, y + h, 10, 6);
  ctx.fillStyle = '#986c7e';
  ctx.fillRect(x + 2, y + h, 6, 3);
  ctx.fillRect(x + w - 8, y + h, 6, 3);

  if (p.crumbling) drawCrumblePixelCracks(ctx, x, y, w, h, isShaking);
  ctx.restore();
}

// ============================================================================
// 3. SUSPENDED CRYSTAL CHANDELIER DECK ('velvet_chandelier_deck')
// Walkable gilded baroque chandelier platform hung by twin iron chains + flames
// ============================================================================

export function drawVelvetChandelierDeck(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number
): void {
  const { w, h } = p;
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Twin wrought-iron suspension chains climbing up to the grand terrace frieze!
  const leftChainX = x + Math.min(28, w * 0.16);
  const rightChainX = x + w - Math.min(28, w * 0.16);
  for (const cx of [leftChainX, rightChainX]) {
    ctx.fillStyle = '#201024';
    ctx.fillRect(Math.round(cx - 2), 38, 5, Math.max(0, y - 38));
    for (let cy = 44; cy < y; cy += 12) {
      ctx.fillStyle = '#9e6a24';
      ctx.fillRect(Math.round(cx - 3), cy, 7, 5);
      ctx.fillStyle = '#fce48a';
      ctx.fillRect(Math.round(cx - 1), cy + 1, 3, 2);
    }
  }

  // Ornate gilded baroque chandelier platform rim
  ctx.fillStyle = '#0b0510';
  ctx.fillRect(x - 2, y - 1, w + 4, h + 4);
  ctx.fillStyle = '#5e3a12';
  ctx.fillRect(x, y + 4, w, Math.max(6, h - 4));
  ctx.fillStyle = isShaking ? '#fffbeb' : '#daa23c';
  ctx.fillRect(x - 2, y, w + 4, 6);
  ctx.fillStyle = '#fce48a';
  ctx.fillRect(x, y, w, 2);

  // Ruby jewel studs & filigree scrollwork along rim
  for (let rx = x + 16; rx < x + w - 14; rx += 28) {
    ctx.fillStyle = '#9e6a24';
    ctx.fillRect(rx - 4, y + 7, 12, Math.max(4, h - 9));
    ctx.fillStyle = '#e22652';
    ctx.fillRect(rx, y + 8, 4, 4);
    ctx.fillStyle = '#ff92aa';
    ctx.fillRect(rx, y + 8, 2, 2);
  }

  // Cascading crystal teardrop chains & gothic finial pendant beneath chandelier!
  const midX = x + w * 0.5;
  ctx.fillStyle = '#9e6a24';
  ctx.fillRect(Math.round(midX - 18), y + h, 36, 5);
  ctx.fillStyle = '#daa23c';
  ctx.fillRect(Math.round(midX - 10), y + h + 5, 20, 6);
  ctx.fillStyle = '#fce48a';
  ctx.fillRect(Math.round(midX - 3), y + h + 11, 6, 10);

  for (let cx = x + 18; cx < x + w - 14; cx += 24) {
    const distNorm = Math.abs(cx - midX) / Math.max(1, w * 0.5);
    const dropLen = Math.round(14 - distNorm * 8);
    // Shimmering pixel crystal prism
    ctx.fillStyle = 'rgba(255, 236, 208, 0.78)';
    ctx.fillRect(cx, y + h, 4, dropLen);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx + 1, y + h + 2, 2, Math.max(2, dropLen - 4));
  }

  // Flickering wax taper candles perched at both outer ends of the chandelier deck!
  const candleOffsets = [x + 6, x + w - 10];
  for (let i = 0; i < candleOffsets.length; i++) {
    const kx = candleOffsets[i];
    const flick = Math.sin(time * 13 + i * 2.4 + x * 0.03) > 0 ? 2 : 0;
    ctx.fillStyle = '#f8d4a8';
    ctx.fillRect(kx, y - 14, 4, 14);
    // Warm square pixel candle glow
    ctx.fillStyle = 'rgba(248, 174, 52, 0.2)';
    ctx.fillRect(kx - 10, y - 28, 24, 24);
    ctx.fillStyle = '#da5e20';
    ctx.fillRect(kx - 1, y - 22 - flick, 6, 8 + flick);
    ctx.fillStyle = '#fff5cc';
    ctx.fillRect(kx + 1, y - 19, 2, 5);
  }

  if (p.crumbling) drawCrumblePixelCracks(ctx, x, y, w, h, isShaking);
  ctx.restore();
}

// ============================================================================
// 4. CRIMSON BLOOD-WINE FOUNTAIN SPRING BASIN ('velvet_blood_basin')
// Interactive carved marble chalice pad that launches the player upward!
// ============================================================================

export function drawVelvetBloodBasin(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  time: number
): void {
  const { w, h } = p;
  const cx = x + w * 0.5;
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Rising ethereal crimson rose-petal & mist updraft columns hinting at launch!
  for (let i = 0; i < 6; i++) {
    const streamT = (time * 1.45 + i * 0.17) % 1;
    const sy = y - 6 - streamT * 78;
    const sx = cx + Math.sin(time * 3.4 + i * 1.9) * (w * 0.34);
    const alpha = (1 - streamT) * 0.72;
    ctx.fillStyle = i % 2 === 0
      ? `rgba(230, 68, 94, ${alpha.toFixed(2)})`
      : `rgba(252, 228, 138, ${(alpha * 0.85).toFixed(2)})`;
    ctx.fillRect(Math.round(sx), Math.round(sy), i % 2 === 0 ? 5 : 3, 4);
  }

  // Carved fluted marble chalice pedestal base
  ctx.fillStyle = '#0b0510';
  ctx.fillRect(x + 4, y + 6, w - 8, h + 10);
  ctx.fillStyle = '#684262';
  ctx.fillRect(x + 8, y + 8, w - 16, h + 6);
  ctx.fillStyle = '#b89498';
  ctx.fillRect(x + 12, y + 8, w - 24, 4);
  // Gilded chalice rim
  ctx.fillStyle = '#9e6a24';
  ctx.fillRect(x - 2, y + 2, w + 4, 8);
  ctx.fillStyle = '#daa23c';
  ctx.fillRect(x, y + 2, w, 4);
  ctx.fillStyle = '#fce48a';
  ctx.fillRect(x + 4, y + 2, w - 8, 2);

  // Bubbling glowing crimson wine-elixir surface
  const pulse = Math.sin(time * 6.5 + x * 0.04) * 0.5 + 0.5;
  ctx.fillStyle = '#bc1e3e';
  ctx.fillRect(x + 4, y - 1, w - 8, 5);
  ctx.fillStyle = pulse > 0.5 ? '#ff7a98' : '#e6445e';
  ctx.fillRect(x + 8, y - 2, w - 16, 3);
  // Animated rising ruby bubbles on liquid crest
  for (let b = 0; b < 3; b++) {
    const bx = x + 14 + b * ((w - 28) / 2);
    const lift = Math.round(((time * 3 + b * 0.7) % 1) * 5);
    ctx.fillStyle = '#ffd0dc';
    ctx.fillRect(Math.round(bx), y - 3 - lift, 4, 4);
  }

  ctx.restore();
}

// ============================================================================
// 5. SOLID CHATEAU BUTTRESS WALL / RAISED DAIS STRUCTURE ('velvet_gothic_wall' & 'pillar')
// Monumental carved Gothic Chateau masonry walls, wainscoting & ruby wall sconces
// ============================================================================

export function drawVelvetGothicWall(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  time: number
): void {
  const { w, h } = p;
  const atlas = getAtlas();
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // 1. Pre-baked pixel-art Chateau stone & crimson damask wall masonry
  blitTiledPixelCanvas(ctx, atlas.wallMasonry, x, y, w, h, 3, true);

  // 2. Crisp dark obsidian border + moonlit silver-rose right edge highlight
  ctx.fillStyle = '#0b0510';
  ctx.fillRect(x, y, 4, h);
  ctx.fillRect(x + w - 4, y, 4, h);
  ctx.fillStyle = '#986c7e';
  ctx.fillRect(x + w - 8, y + 10, 4, Math.max(0, h - 14));
  ctx.fillStyle = '#482a4a';
  ctx.fillRect(x + 4, y + 10, 4, Math.max(0, h - 14));

  // 3. Ornate Gilded Stone Coping / Walkable Marble Top Cap!
  if (y > 20) {
    ctx.fillStyle = '#0b0510';
    ctx.fillRect(x - 4, y, w + 8, 14);
    ctx.fillStyle = '#bc1e3e';
    ctx.fillRect(x - 2, y, w + 4, 5);
    ctx.fillStyle = '#e6445e';
    ctx.fillRect(x - 2, y, w + 4, 2);
    ctx.fillStyle = '#daa23c';
    ctx.fillRect(x - 4, y + 5, w + 8, 4);
    ctx.fillStyle = '#fce48a';
    ctx.fillRect(x - 2, y + 5, w + 4, 2);
    ctx.fillStyle = '#684262';
    ctx.fillRect(x - 2, y + 9, w + 4, 5);

    // Carved stone balustrade dentils along top molding
    for (let dx = x + 6; dx < x + w - 10; dx += 18) {
      ctx.fillStyle = '#986c7e';
      ctx.fillRect(dx, y + 14, 8, 5);
    }
  }

  // 4. Heavy molded marble plinth base along bottom of wall/dais
  if (h >= 72) {
    const baseY = y + h - 22;
    ctx.fillStyle = '#201024';
    ctx.fillRect(x, baseY, w, 22);
    ctx.fillStyle = '#9e6a24';
    ctx.fillRect(x + 2, baseY, w - 4, 4);
    ctx.fillStyle = '#482a4a';
    ctx.fillRect(x + 4, baseY + 4, w - 8, 14);
  }

  // 5. Recessed Glowing Ruby & Gold Gothic Wall Sconce on tall interior walls/columns!
  if (w >= 64 && h >= 120 && y > 0) {
    const cx = Math.round(x + w * 0.5);
    const sy = Math.round(y + Math.min(72, h * 0.36));
    const flick = Math.sin(time * 9.5 + x * 0.05) * 0.5 + 0.5;
    // Pointed gothic frame
    ctx.fillStyle = '#0b0510';
    ctx.fillRect(cx - 14, sy - 16, 28, 38);
    ctx.fillStyle = '#9e6a24';
    ctx.fillRect(cx - 12, sy - 14, 24, 34);
    ctx.fillStyle = '#360716';
    ctx.fillRect(cx - 9, sy - 11, 18, 28);
    // Glowing ruby stained-glass jewel / wall candle
    ctx.fillStyle = flick > 0.5 ? '#e22652' : '#bc1e3e';
    ctx.fillRect(cx - 5, sy - 6, 10, 18);
    ctx.fillStyle = '#fce48a';
    ctx.fillRect(cx - 2, sy - 2, 4, 8);
    ctx.fillStyle = `rgba(248, 174, 52, ${(0.14 + flick * 0.1).toFixed(2)})`;
    ctx.fillRect(cx - 22, sy - 22, 44, 48);
  }

  ctx.restore();
}

// ============================================================================
// 6. MAIN VELVET CHATEAU TILE DISPATCHER FOR ALL BASE TILES (env === 'mansion')
// Handles floors, boss floors, bridges, rafters, timber, pillars, grates, cellars
// ============================================================================

export function drawVelvetChateauPlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number
): boolean {
  const { w, h, style } = p;

  if (style === 'velvet_carpet_balcony') {
    drawVelvetCarpetBalcony(ctx, p, x, y, isShaking, time);
    return true;
  }
  if (style === 'velvet_stair_step') {
    drawVelvetStairStep(ctx, p, x, y, isShaking);
    return true;
  }
  if (style === 'velvet_chandelier_deck') {
    drawVelvetChandelierDeck(ctx, p, x, y, isShaking, time);
    return true;
  }
  if (style === 'velvet_blood_basin') {
    drawVelvetBloodBasin(ctx, p, x, y, time);
    return true;
  }
  if (style === 'velvet_gothic_wall' || style === 'pillar') {
    drawVelvetGothicWall(ctx, p, x, y, time);
    return true;
  }

  // Ornate Gilded Chateau Wine-Cellar Iron Floor Grate
  if (style === 'grate') {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0b0510';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#5e3a12';
    ctx.fillRect(x, y, w, 5);
    ctx.fillStyle = '#daa23c';
    ctx.fillRect(x, y, w, 2);
    for (let gx = x + 6; gx < x + w - 8; gx += 12) {
      ctx.fillStyle = '#2a162d';
      ctx.fillRect(gx, y + 4, 6, Math.max(4, h - 6));
      ctx.fillStyle = '#9e6a24';
      ctx.fillRect(gx + 6, y + 4, 3, Math.max(4, h - 6));
    }
    const pulse = 0.26 + Math.sin(time * 4 + x * 0.03) * 0.14;
    ctx.fillStyle = `rgba(252, 228, 138, ${pulse.toFixed(2)})`;
    ctx.fillRect(x + 4, y + h, w - 8, 3);
    ctx.restore();
    return true;
  }

  // Royal Wine-Cellar Subterranean Brick Vault Floor
  if (style === 'underground') {
    const atlas = getAtlas();
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    blitTiledPixelCanvas(ctx, atlas.cellarBrick, x, y, w, h, 3, true);
    ctx.fillStyle = '#84626e';
    ctx.fillRect(x, y, w, 5);
    ctx.fillStyle = '#bc1e3e';
    ctx.fillRect(x, y, w, 2);
    ctx.fillStyle = '#daa23c';
    ctx.fillRect(x, y + 5, w, 2);
    ctx.restore();
    return true;
  }

  // Gilded Wrought-Iron & Rose-Marble Footbridge ('bridge')
  if (style === 'bridge') {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0b0510';
    ctx.fillRect(x, y, w, h + 3);
    // Rose-marble deck slabs
    ctx.fillStyle = isShaking ? '#fde047' : '#d4b8b8';
    ctx.fillRect(x, y, w, 5);
    ctx.fillStyle = '#fff5ee';
    ctx.fillRect(x, y, w, 2);
    // Wrought-iron gothic truss underneath
    ctx.fillStyle = '#201024';
    ctx.fillRect(x, y + 5, w, Math.max(5, h - 5));
    ctx.fillStyle = '#daa23c';
    ctx.fillRect(x, y + 5, w, 2);
    ctx.fillRect(x, y + h - 2, w, 2);
    // Ornamental gothic diamond ironwork lattice
    for (let lx = x + 10; lx < x + w - 12; lx += 20) {
      ctx.fillStyle = '#9e6a24';
      ctx.fillRect(lx, y + 7, 10, Math.max(4, h - 9));
      ctx.fillStyle = '#0b0510';
      ctx.fillRect(lx + 3, y + 9, 4, Math.max(2, h - 13));
      ctx.fillStyle = '#fce48a';
      ctx.fillRect(lx + 4, y + 7, 2, 2);
    }
    if (p.crumbling) drawCrumblePixelCracks(ctx, x, y, w, h, isShaking);
    ctx.restore();
    return true;
  }

  // Dark Mahogany & Antique Gold Coffered Gallery Beam ('rafter' / 'timber')
  if (style === 'rafter' || style === 'timber') {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0b0510';
    ctx.fillRect(x, y, w, h + 3);
    // Carved mahogany beam body
    ctx.fillStyle = '#441a1c';
    ctx.fillRect(x + 2, y + 4, w - 4, Math.max(6, h - 4));
    ctx.fillStyle = '#6a2c28';
    ctx.fillRect(x + 2, y + 6, w - 4, 4);
    // Top velvet or burnished rosewood runner
    ctx.fillStyle = isShaking ? '#fde047' : style === 'rafter' ? '#9e6a24' : '#a81637';
    ctx.fillRect(x - 2, y, w + 4, 5);
    ctx.fillStyle = style === 'rafter' ? '#fce48a' : '#e6445e';
    ctx.fillRect(x - 2, y, w + 4, 2);
    // Gold molding + coffered carved wood panels with brass rivets
    ctx.fillStyle = '#daa23c';
    ctx.fillRect(x, y + 5, w, 2);
    for (let bx = x + 12; bx < x + w - 16; bx += 28) {
      ctx.fillStyle = '#260e12';
      ctx.fillRect(bx, y + 9, 18, Math.max(4, h - 11));
      ctx.fillStyle = '#daa23c';
      ctx.fillRect(bx + 7, y + 10, 4, 4);
    }
    // Carved underside corner drops on rafters
    if (style === 'rafter') {
      ctx.fillStyle = '#9e6a24';
      ctx.fillRect(x + 8, y + h, 8, 7);
      ctx.fillRect(x + w - 16, y + h, 8, 7);
      ctx.fillStyle = '#fce48a';
      ctx.fillRect(x + 10, y + h + 5, 4, 4);
      ctx.fillRect(x + w - 14, y + h + 5, 4, 4);
    }
    if (p.crumbling) drawCrumblePixelCracks(ctx, x, y, w, h, isShaking);
    ctx.restore();
    return true;
  }

  // GRAND FLOOR & BOSS SALON FLOOR ('stone' / 'boss_floor' / default solid ground)
  const isBoss = style === 'boss_floor';
  const atlas = getAtlas();
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  blitTiledPixelCanvas(
    ctx,
    isBoss ? atlas.bossFloor : atlas.floorStone,
    x,
    y,
    w,
    h,
    3,
    true
  );

  // Crisp left & right stone cliff/step edges where floor meets a chasm or staircase pit!
  ctx.fillStyle = '#0b0510';
  ctx.fillRect(x, y, 4, h);
  ctx.fillRect(x + w - 4, y, 4, h);
  ctx.fillStyle = '#daa23c';
  ctx.fillRect(x + 4, y, 3, 42);
  ctx.fillRect(x + w - 7, y, 3, 42);
  ctx.fillStyle = '#986c7e';
  ctx.fillRect(x + w - 7, y + 42, 3, Math.max(0, h - 42));

  // Periodic subtle creeping cellar ivy hanging below floor lip
  for (let ix = x + 76; ix < x + w - 76; ix += 240) {
    ctx.fillStyle = '#122018';
    ctx.fillRect(ix, y + 54, 6, 26);
    ctx.fillRect(ix + 6, y + 60, 6, 18);
    ctx.fillStyle = '#2a4432';
    ctx.fillRect(ix + 2, y + 56, 4, 14);
    ctx.fillRect(ix + 8, y + 64, 4, 10);
  }

  ctx.restore();
  return true;
}

// ============================================================================
// 7. PIXEL-ART GOTHIC CHATEAU BALCONY SUPPORTS & POINTED ARCHES
// Called by drawSoftPlatformSupports when env === 'mansion'
// ============================================================================

export function drawVelvetPlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number
): void {
  // Chandeliers hang from chains above, blood basins sit on pedestals, stair steps are self-corbeled
  if (
    p.style === 'velvet_chandelier_deck' ||
    p.style === 'velvet_blood_basin'
  ) {
    return;
  }

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Staircase steps get compact carved marble side balusters & subtle wall risers
  if (p.style === 'velvet_stair_step') {
    const colH_L = Math.min(120, Math.max(0, bottomL - topUnderY));
    const colH_R = Math.min(120, Math.max(0, bottomR - topUnderY));
    ctx.fillStyle = 'rgba(28, 14, 32, 0.82)';
    ctx.fillRect(Math.round(leftColX - 6), topUnderY, 12, colH_L);
    ctx.fillRect(Math.round(rightColX - 6), topUnderY, 12, colH_R);
    ctx.fillStyle = 'rgba(152, 108, 126, 0.55)';
    ctx.fillRect(Math.round(leftColX + 3), topUnderY, 3, colH_L);
    ctx.fillRect(Math.round(rightColX + 3), topUnderY, 3, colH_R);
    // Gold capital collars
    ctx.fillStyle = '#9e6a24';
    ctx.fillRect(Math.round(leftColX - 9), topUnderY, 18, 6);
    ctx.fillRect(Math.round(rightColX - 9), topUnderY, 18, 6);
    ctx.restore();
    return;
  }

  // Grand Gothic Fluted Stone Support Columns + Pointed Lancet Arch Ribbing!
  const cols = [
    { cx: Math.round(leftColX), bot: bottomL },
    { cx: Math.round(rightColX), bot: bottomR },
  ];
  for (const col of cols) {
    const ch = Math.max(0, col.bot - topUnderY);
    if (ch <= 4) continue;
    // Column shadow + fluted amethyst stone shaft + moonlit right bevel
    ctx.fillStyle = 'rgba(11, 5, 14, 0.88)';
    ctx.fillRect(col.cx - 8, topUnderY, 16, ch);
    ctx.fillStyle = 'rgba(49, 27, 52, 0.9)';
    ctx.fillRect(col.cx - 5, topUnderY, 10, ch);
    ctx.fillStyle = 'rgba(136, 92, 118, 0.72)';
    ctx.fillRect(col.cx + 2, topUnderY, 3, ch);
    // Ornate Gilded Gothic Capital & Base Plinth
    ctx.fillStyle = '#9e6a24';
    ctx.fillRect(col.cx - 12, topUnderY, 24, 8);
    ctx.fillStyle = '#fce48a';
    ctx.fillRect(col.cx - 12, topUnderY, 24, 3);
    ctx.fillStyle = '#311b34';
    ctx.fillRect(col.cx - 11, col.bot - 12, 22, 12);
    ctx.fillStyle = '#daa23c';
    ctx.fillRect(col.cx - 11, col.bot - 12, 22, 3);
  }

  // Pixel-stepped Gothic Pointed Stone Arch spanning between the two support columns!
  const span = rightColX - leftColX;
  if (span > 64) {
    const archH = Math.min(44, Math.round(span * 0.2));
    const steps = 12;
    const midX = (leftColX + rightColX) * 0.5;
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      // Stepped pixel spandrels descending cleanly from center arch apex down into both columns
      const sy = Math.round(topUnderY + Math.pow(t, 1.55) * archH);
      const halfOpen = Math.round(t * (span * 0.5 - 8));
      const lx = Math.round(leftColX + 8);
      const lw = Math.max(0, Math.round(midX - halfOpen - lx));
      const rx = Math.round(midX + halfOpen);
      const rw = Math.max(0, Math.round(rightColX - 8 - rx));
      const bandH = Math.max(3, Math.ceil(archH / steps) + 1);
      ctx.fillStyle = 'rgba(38, 19, 42, 0.72)';
      if (lw > 0) ctx.fillRect(lx, sy, lw, bandH);
      if (rw > 0) ctx.fillRect(rx, sy, rw, bandH);
      // Gilded inner arch rib pixel accent
      ctx.fillStyle = 'rgba(218, 162, 60, 0.72)';
      if (lw > 2) ctx.fillRect(lx + lw - 4, sy, 4, bandH);
      if (rw > 2) ctx.fillRect(rx, sy, 4, bandH);
    }
  }

  ctx.restore();
}

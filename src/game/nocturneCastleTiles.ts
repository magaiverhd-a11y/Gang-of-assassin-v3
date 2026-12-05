import { Platform } from './types';

// ============================================================================
// NOCTURNE CASTLE — BESPOKE TRANSYLVANIAN GOTHIC MULTI-LAYER TILE SYSTEM
// Distinct woodcut-engraved limestone, stained glass, gilded pipe-organs,
// riveted bronze belfry decks, velvet opera daises & flooded catacomb sewers.
// Never shared with Velvet Blood Chateau, Eclipse Citadel, or Camp Stage!
// ============================================================================

interface NocturneStagePalette {
  stoneBase: string;
  stoneLight: string;
  stoneDark: string;
  mortar: string;
  trimTop: string;
  trimHighlight: string;
  friezeBg: string;
  accent: string;
  glassA: string;
  glassB: string;
  glassGlow: string;
  sewerWater: string;
  sewerFoam: string;
  velvet: string;
  velvetDark: string;
  gold: string;
  cryptBase: string;
  cryptMoss: string;
}

const NOCTURNE_PALETTES: Record<number, NocturneStagePalette> = {
  // Stage 1: Moonlit Gatehouse & Ramparts — Silver-Blue Limestone & Verdigris Copper
  1: {
    stoneBase: '#1e293b',
    stoneLight: '#334155',
    stoneDark: '#0f172a',
    mortar: '#070b14',
    trimTop: '#64748b',
    trimHighlight: '#cbd5e1',
    friezeBg: '#131c2e',
    accent: '#93c5fd',
    glassA: '#2563eb',
    glassB: '#38bdf8',
    glassGlow: 'rgba(147, 197, 253, 0.42)',
    sewerWater: '#0f4c5c',
    sewerFoam: '#67e8f9',
    velvet: '#7f1d1d',
    velvetDark: '#450a0a',
    gold: '#d4af37',
    cryptBase: '#18222c',
    cryptMoss: '#2f6f5e',
  },
  // Stage 2: Great Clockwork Belfry — Burnished Brass, Warm Amber & Mahogany Stone
  2: {
    stoneBase: '#2c2017',
    stoneLight: '#473324',
    stoneDark: '#17100b',
    mortar: '#0b0705',
    trimTop: '#92673d',
    trimHighlight: '#fde68a',
    friezeBg: '#1d140e',
    accent: '#f59e0b',
    glassA: '#b45309',
    glassB: '#fbbf24',
    glassGlow: 'rgba(251, 191, 36, 0.42)',
    sewerWater: '#3b2e1a',
    sewerFoam: '#fcd34d',
    velvet: '#92400e',
    velvetDark: '#451a03',
    gold: '#f59e0b',
    cryptBase: '#231912',
    cryptMoss: '#5f6b3a',
  },
  // Stage 3: The Hanging Nave Abyss — Royal Violet-Sapphire Cathedral Slate & Gold
  3: {
    stoneBase: '#241b38',
    stoneLight: '#3b2d59',
    stoneDark: '#120d1f',
    mortar: '#070410',
    trimTop: '#6d51a3',
    trimHighlight: '#e9d5ff',
    friezeBg: '#19112b',
    accent: '#a78bfa',
    glassA: '#6d28d9',
    glassB: '#38bdf8',
    glassGlow: 'rgba(167, 139, 250, 0.46)',
    sewerWater: '#1e2752',
    sewerFoam: '#a5b4fc',
    velvet: '#6b21a8',
    velvetDark: '#3b0764',
    gold: '#eab308',
    cryptBase: '#1b142c',
    cryptMoss: '#3d5a73',
  },
  // Stage 4: Crimson Sanctum & Blood-Reliquary — Wine-Stained Abbey Masonry & Ruby
  4: {
    stoneBase: '#2e1620',
    stoneLight: '#4c2233',
    stoneDark: '#170a10',
    mortar: '#0a0306',
    trimTop: '#882b48',
    trimHighlight: '#fda4af',
    friezeBg: '#1f0d15',
    accent: '#fb7185',
    glassA: '#be123c',
    glassB: '#f43f5e',
    glassGlow: 'rgba(244, 63, 94, 0.48)',
    sewerWater: '#4c0d1f',
    sewerFoam: '#fb7185',
    velvet: '#9f1239',
    velvetDark: '#4c0519',
    gold: '#f59e0b',
    cryptBase: '#241018',
    cryptMoss: '#6e283b',
  },
  // Stage 5: Blood-Moon Opera Cathedral — Obsidian Blood-Veined Marble & Gilded Gold
  5: {
    stoneBase: '#241118',
    stoneLight: '#421a28',
    stoneDark: '#11060a',
    mortar: '#070204',
    trimTop: '#991b1b',
    trimHighlight: '#fecdd3',
    friezeBg: '#1a080f',
    accent: '#ef4444',
    glassA: '#991b1b',
    glassB: '#f59e0b',
    glassGlow: 'rgba(239, 68, 68, 0.52)',
    sewerWater: '#520a18',
    sewerFoam: '#fca5a5',
    velvet: '#b91c1c',
    velvetDark: '#450a0a',
    gold: '#fbbf24',
    cryptBase: '#1c0b12',
    cryptMoss: '#7f1d1d',
  },
};

interface NocturneTilePack {
  ashlar: HTMLCanvasElement;
  catacomb: HTMLCanvasElement;
  marble: HTMLCanvasElement;
  pillar: HTMLCanvasElement;
}

const tileCache = new Map<number, NocturneTilePack>();

function getPalette(stageNum: number): NocturneStagePalette {
  const s = Math.max(1, Math.min(5, Math.round(stageNum || 1)));
  return NOCTURNE_PALETTES[s] ?? NOCTURNE_PALETTES[1];
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function drawPointedTrefoil(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  w: number,
  h: number,
  fill: string,
  stroke: string
): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.5, topY + h);
  ctx.lineTo(cx - w * 0.5, topY + h * 0.45);
  ctx.quadraticCurveTo(cx - w * 0.48, topY + h * 0.12, cx, topY);
  ctx.quadraticCurveTo(cx + w * 0.48, topY + h * 0.12, cx + w * 0.5, topY + h * 0.45);
  ctx.lineTo(cx + w * 0.5, topY + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

function getNocturneTilePack(stageNum: number): NocturneTilePack {
  const s = Math.max(1, Math.min(5, Math.round(stageNum || 1)));
  const cached = tileCache.get(s);
  if (cached) return cached;

  const pal = getPalette(s);

  // 1. Carved Gothic Ashlar Stone (128x96 seamless tile with blind lancet relief)
  const [ashlar, actx] = makeCanvas(128, 96);
  actx.fillStyle = pal.stoneBase;
  actx.fillRect(0, 0, 128, 96);
  const rows = [0, 24, 48, 72];
  for (let r = 0; r < rows.length; r++) {
    const ry = rows[r];
    const offset = r % 2 === 0 ? 0 : 32;
    for (let bx = -32; bx < 160; bx += 64) {
      const x0 = bx + offset;
      // Subtle block tone variation
      const shade = ((r * 3 + Math.abs(bx)) % 3 === 0) ? pal.stoneLight : ((r + Math.abs(bx)) % 2 === 0 ? pal.stoneBase : pal.stoneDark);
      actx.fillStyle = shade;
      actx.fillRect(x0 + 1, ry + 1, 62, 22);
      // Top bevel highlight
      actx.fillStyle = 'rgba(255,255,255,0.06)';
      actx.fillRect(x0 + 2, ry + 1, 60, 2);
      // Bottom shadow
      actx.fillStyle = 'rgba(0,0,0,0.28)';
      actx.fillRect(x0 + 1, ry + 20, 62, 3);
      // Woodcut vertical chisel marks
      actx.strokeStyle = 'rgba(0,0,0,0.22)';
      actx.lineWidth = 1;
      actx.beginPath();
      actx.moveTo(x0 + 12, ry + 5);
      actx.lineTo(x0 + 10, ry + 18);
      actx.moveTo(x0 + 48, ry + 4);
      actx.lineTo(x0 + 46, ry + 17);
      actx.stroke();
      // Mortar seams
      actx.strokeStyle = pal.mortar;
      actx.lineWidth = 1.5;
      actx.strokeRect(x0 + 0.5, ry + 0.5, 63, 23);
    }
  }
  // Recessed gothic blind-lancet medallions every 64px
  drawPointedTrefoil(actx, 32, 30, 18, 34, 'rgba(6, 4, 12, 0.42)', 'rgba(255, 255, 255, 0.08)');
  drawPointedTrefoil(actx, 96, 30, 18, 34, 'rgba(6, 4, 12, 0.42)', 'rgba(255, 255, 255, 0.08)');

  // 2. Subterranean Catacomb & Sewer Brick (128x96 mossy dark flagstone with iron rings)
  const [catacomb, cctx] = makeCanvas(128, 96);
  cctx.fillStyle = pal.cryptBase;
  cctx.fillRect(0, 0, 128, 96);
  for (let r = 0; r < 6; r++) {
    const ry = r * 16;
    const off = (r % 2) * 20;
    for (let bx = -20; bx < 148; bx += 40) {
      const x0 = bx + off;
      cctx.fillStyle = (r + bx) % 3 === 0 ? pal.stoneDark : pal.cryptBase;
      cctx.fillRect(x0 + 1, ry + 1, 38, 14);
      // Damp moss streak at mortar joints
      if ((r * 7 + bx) % 5 === 0) {
        cctx.fillStyle = pal.cryptMoss;
        cctx.globalAlpha = 0.42;
        cctx.fillRect(x0 + 3, ry + 11, 18, 4);
        cctx.globalAlpha = 1;
      }
      cctx.strokeStyle = '#05070c';
      cctx.lineWidth = 1.6;
      cctx.strokeRect(x0 + 0.5, ry + 0.5, 39, 15);
    }
  }
  // Carved catacomb skull-keystone & iron drainage ring
  cctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  cctx.lineWidth = 2;
  cctx.beginPath();
  cctx.arc(64, 48, 10, 0, Math.PI * 2);
  cctx.stroke();
  cctx.fillStyle = 'rgba(0,0,0,0.45)';
  cctx.beginPath();
  cctx.arc(64, 48, 6, 0, Math.PI * 2);
  cctx.fill();

  // 3. Royal Blood-Veined Obsidian Marble (128x96 for Throne & Boss Sanctuary)
  const [marble, mctx] = makeCanvas(128, 96);
  mctx.fillStyle = pal.stoneDark;
  mctx.fillRect(0, 0, 128, 96);
  // Checkerboard diamond marble tiles
  for (let y = 0; y < 96; y += 32) {
    for (let x = 0; x < 128; x += 32) {
      mctx.fillStyle = ((x + y) / 32) % 2 === 0 ? pal.stoneBase : pal.stoneDark;
      mctx.fillRect(x, y, 32, 32);
      mctx.strokeStyle = 'rgba(255,255,255,0.05)';
      mctx.lineWidth = 1;
      mctx.strokeRect(x + 0.5, y + 0.5, 31, 31);
    }
  }
  // Crimson-gold marble veins
  mctx.strokeStyle = pal.accent;
  mctx.globalAlpha = 0.22;
  mctx.lineWidth = 1.5;
  mctx.beginPath();
  mctx.moveTo(0, 18);
  mctx.bezierCurveTo(36, 4, 72, 42, 128, 22);
  mctx.moveTo(0, 74);
  mctx.bezierCurveTo(44, 52, 88, 90, 128, 66);
  mctx.stroke();
  mctx.globalAlpha = 1;

  // 4. Fluted Gothic Pillar (64x96 vertical ribbed stone column)
  const [pillar, pctx] = makeCanvas(64, 96);
  pctx.fillStyle = pal.stoneDark;
  pctx.fillRect(0, 0, 64, 96);
  for (let fx = 6; fx < 64; fx += 14) {
    const g = pctx.createLinearGradient(fx, 0, fx + 10, 0);
    g.addColorStop(0, pal.stoneDark);
    g.addColorStop(0.38, pal.stoneLight);
    g.addColorStop(1, pal.mortar);
    pctx.fillStyle = g;
    pctx.fillRect(fx, 0, 10, 96);
  }
  // Horizontal iron column band
  pctx.fillStyle = pal.friezeBg;
  pctx.fillRect(0, 42, 64, 12);
  pctx.fillStyle = pal.gold;
  pctx.globalAlpha = 0.55;
  pctx.fillRect(0, 44, 64, 2);
  pctx.fillRect(0, 50, 64, 2);
  pctx.globalAlpha = 1;

  const pack: NocturneTilePack = { ashlar, catacomb, marble, pillar };
  tileCache.set(s, pack);
  return pack;
}

function fillTiled(
  ctx: CanvasRenderingContext2D,
  tile: HTMLCanvasElement,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const tw = tile.width;
  const th = tile.height;
  const startX = Math.floor(x / tw) * tw;
  const startY = Math.floor(y / th) * th;
  for (let ty = startY; ty < y + h; ty += th) {
    for (let tx = startX; tx < x + w; tx += tw) {
      ctx.drawImage(tile, tx, ty);
    }
  }
  ctx.restore();
}

export function drawNocturnePlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  stageNum: number
): boolean {
  const { w, h, style } = p;
  const pal = getPalette(stageNum);
  const pack = getNocturneTilePack(stageNum);

  // 1. CATHEDRAL PIPE-ORGAN ACOUSTIC VENT (Signature Nocturne High-Lift Launch Pad!)
  if (style === 'nocturne_organ_vent') {
    ctx.save();
    // Carved gothic oak-and-bronze windchest base
    ctx.fillStyle = pal.friezeBg;
    ctx.fillRect(x, y + 6, w, Math.max(16, h - 6));
    ctx.strokeStyle = pal.gold;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(x + 1, y + 6, w - 2, Math.max(14, h - 7));

    // 7 fluted gilded bronze organ pipes rising across the pad width
    const pipeCount = Math.max(5, Math.min(9, Math.floor(w / 14)));
    const step = (w - 12) / pipeCount;
    const pulse = 0.55 + Math.sin(time * 6.5 + x * 0.03) * 0.45;
    for (let i = 0; i < pipeCount; i++) {
      const px = x + 6 + i * step;
      const pw = Math.max(6, step - 3);
      const centerDist = Math.abs(i - (pipeCount - 1) / 2);
      const extraH = Math.round((1 - centerDist / (pipeCount * 0.6)) * 10);
      const pg = ctx.createLinearGradient(px, 0, px + pw, 0);
      pg.addColorStop(0, '#78350f');
      pg.addColorStop(0.42, '#fde68a');
      pg.addColorStop(0.75, pal.gold);
      pg.addColorStop(1, '#451a03');
      ctx.fillStyle = pg;
      ctx.fillRect(px, y - extraH, pw, h + extraH - 2);
      // Organ pipe mouth bevel
      ctx.fillStyle = '#1c1008';
      ctx.fillRect(px + 1, y + 3, pw - 2, 3);
    }

    // Top glowing acoustic bar
    ctx.fillStyle = '#fef08a';
    ctx.globalAlpha = 0.72 + pulse * 0.28;
    ctx.fillRect(x + 4, y, w - 8, 3);
    ctx.globalAlpha = 1;

    // Animated rising harmonic sound-rings & golden mist ribbons above organ pipes!
    for (let r = 0; r < 3; r++) {
      const prog = ((time * 1.45 + r * 0.33 + x * 0.002) % 1);
      const ry = y - 10 - prog * 56;
      const rw = (w * 0.42) * (0.55 + prog * 0.55);
      ctx.strokeStyle = r % 2 === 0 ? `rgba(251, 191, 36, ${(1 - prog) * 0.78})` : `rgba(244, 63, 94, ${(1 - prog) * 0.65})`;
      ctx.lineWidth = 2.2 - prog * 1.1;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.5, ry, rw, 4.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // 2. LEADED STAINED-GLASS CATHEDRAL SKY-BRIDGE (Supports crumbling glass too!)
  if (style === 'nocturne_stained_bridge') {
    ctx.save();
    const glow = 0.72 + Math.sin(time * 2.8 + x * 0.02) * 0.16;
    // Backlit luminous glass gradient
    const gg = ctx.createLinearGradient(x, y, x + w, y + h);
    gg.addColorStop(0, pal.glassA);
    gg.addColorStop(0.5, pal.glassB);
    gg.addColorStop(1, pal.glassA);
    ctx.fillStyle = gg;
    ctx.globalAlpha = isShaking ? 0.92 : 0.84 * glow;
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.globalAlpha = 1;

    // Jeweled leaded diamond lattice inside the glass span
    ctx.strokeStyle = '#0c0a14';
    ctx.lineWidth = 2;
    const cell = 22;
    ctx.beginPath();
    for (let gx = x; gx < x + w; gx += cell) {
      ctx.moveTo(gx, y + 2);
      ctx.lineTo(Math.min(x + w, gx + cell * 0.5), y + h - 2);
      ctx.lineTo(Math.min(x + w, gx + cell), y + 2);
    }
    ctx.stroke();

    // Wrought-iron top & bottom gothic cornice frame + gold fleur studs
    ctx.fillStyle = '#11131d';
    ctx.fillRect(x, y, w, 4);
    ctx.fillRect(x, y + h - 4, w, 4);
    ctx.fillStyle = pal.trimHighlight;
    ctx.fillRect(x + 2, y, w - 4, 1.5);
    ctx.fillStyle = pal.gold;
    for (let sx = x + 12; sx < x + w - 8; sx += 28) {
      ctx.fillRect(sx - 2, y + 1, 4, 3);
    }

    // Pointed gothic scalloped drops along underside
    ctx.fillStyle = '#151824';
    for (let dx = x + 10; dx < x + w - 10; dx += 24) {
      ctx.beginPath();
      ctx.moveTo(dx - 5, y + h);
      ctx.lineTo(dx, y + h + 7);
      ctx.lineTo(dx + 5, y + h);
      ctx.closePath();
      ctx.fill();
    }

    // Cracked glass lines if crumbling
    if (p.crumbling) {
      ctx.strokeStyle = isShaking ? '#ffffff' : 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = isShaking ? 2 : 1.2;
      ctx.beginPath();
      for (let cx = x + 24; cx < x + w - 20; cx += 46) {
        ctx.moveTo(cx, y + 2);
        ctx.lineTo(cx + 6, y + h * 0.55);
        ctx.lineTo(cx - 3, y + h - 2);
      }
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // 3. FLOODED SUBTERRANEAN SEWER AQUEDUCT CURRENT (Directional Conveyor)
  if (style === 'nocturne_sewer_current') {
    const dir = p.conveyorDir ?? 1;
    ctx.save();
    // Heavy mossy stone trough base
    ctx.fillStyle = pal.cryptBase;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#07090f';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);

    // Rushing subterranean canal water bed across top half
    const waterH = Math.max(9, Math.min(14, h * 0.55));
    ctx.fillStyle = pal.sewerWater;
    ctx.fillRect(x + 3, y + 2, w - 6, waterH);

    // Animated rushing directional wave chevrons & foam lines
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 3, y + 1, w - 6, waterH + 2);
    ctx.clip();
    const shift = ((time * 98 * dir) % 34 + 34) % 34;
    ctx.strokeStyle = pal.sewerFoam;
    ctx.lineWidth = 2;
    for (let wx = x - 34 + shift; wx < x + w + 34; wx += 34) {
      ctx.beginPath();
      if (dir >= 0) {
        ctx.moveTo(wx - 7, y + 4);
        ctx.lineTo(wx + 2, y + 2 + waterH * 0.5);
        ctx.lineTo(wx - 7, y + waterH);
      } else {
        ctx.moveTo(wx + 7, y + 4);
        ctx.lineTo(wx - 2, y + 2 + waterH * 0.5);
        ctx.lineTo(wx + 7, y + waterH);
      }
      ctx.stroke();
    }
    ctx.restore();

    // Riveted iron grate end-caps & mossy trim
    ctx.fillStyle = '#475569';
    ctx.fillRect(x, y, 8, h);
    ctx.fillRect(x + w - 8, y, 8, h);
    ctx.fillStyle = pal.cryptMoss;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(x + 8, y + h - 5, w - 16, 4);
    ctx.globalAlpha = 1;
    ctx.restore();
    return true;
  }

  // 4. ROYAL CRIMSON VELVET OPERA-BOX DAIS (Balconies & Cathedral Choir Galleries)
  if (style === 'nocturne_velvet_dais') {
    ctx.save();
    // Carved dark mahogany cornice underside
    ctx.fillStyle = '#241218';
    ctx.fillRect(x, y + 6, w, Math.max(12, h - 6));
    ctx.strokeStyle = '#090306';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 0.5, y + 6, w - 1, Math.max(12, h - 6));

    // Plush velvet carpet top deck
    ctx.fillStyle = pal.velvet;
    ctx.fillRect(x, y, w, 9);
    ctx.fillStyle = '#fca5a5';
    ctx.globalAlpha = 0.35;
    ctx.fillRect(x + 2, y + 1, w - 4, 2);
    ctx.globalAlpha = 1;

    // Gold gothic balustrade trim
    ctx.fillStyle = pal.gold;
    ctx.fillRect(x, y + 8, w, 2.5);

    // Draped pleated crimson opera-box valances with gold tassels!
    const swagW = 36;
    for (let sx = x + 4; sx < x + w - 18; sx += swagW) {
      const sw = Math.min(swagW - 2, x + w - 4 - sx);
      if (sw < 14) break;
      ctx.fillStyle = pal.velvetDark;
      ctx.beginPath();
      ctx.moveTo(sx, y + 10);
      ctx.quadraticCurveTo(sx + sw * 0.5, y + h + 10, sx + sw, y + 10);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      // Gold tassel drop
      ctx.fillStyle = pal.gold;
      ctx.fillRect(sx + sw * 0.5 - 1.5, y + h + 3, 3, 5);
    }
    ctx.restore();
    return true;
  }

  // 5. GARGOYLE PARAPET BATTLEMENT PERCH (Rooftops, Watchtowers & Attic Spires)
  if (style === 'nocturne_gargoyle_perch') {
    ctx.save();
    // Weathered limestone parapet body
    fillTiled(ctx, pack.ashlar, x, y, w, h);
    ctx.strokeStyle = pal.mortar;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);

    // Silver-moonlit stone ledge bevel
    ctx.fillStyle = pal.trimTop;
    ctx.fillRect(x, y, w, 5);
    ctx.fillStyle = pal.trimHighlight;
    ctx.fillRect(x + 2, y, w - 4, 2);

    // Background stone crenellation merlons sticking subtly behind top rim (visual depth, non-blocking)
    ctx.fillStyle = pal.stoneDark;
    ctx.strokeStyle = pal.trimTop;
    ctx.lineWidth = 1;
    for (let mx = x + 12; mx < x + w - 22; mx += 36) {
      ctx.fillRect(mx, y - 7, 16, 7);
      ctx.strokeRect(mx + 0.5, y - 6.5, 15, 6);
    }

    // Carved stone gargoyle corner corbel brackets underneath both ends!
    ctx.fillStyle = pal.stoneLight;
    ctx.strokeStyle = '#060810';
    ctx.lineWidth = 1.5;
    // Left gargoyle snout corbel
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x - 10, y + h + 4);
    ctx.lineTo(x - 4, y + h + 13);
    ctx.lineTo(x + 14, y + h + 12);
    ctx.lineTo(x + 18, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Right gargoyle snout corbel
    ctx.beginPath();
    ctx.moveTo(x + w, y + h);
    ctx.lineTo(x + w + 10, y + h + 4);
    ctx.lineTo(x + w + 4, y + h + 13);
    ctx.lineTo(x + w - 14, y + h + 12);
    ctx.lineTo(x + w - 18, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing tiny ruby gargoyle eyes
    ctx.fillStyle = pal.accent;
    ctx.fillRect(x - 4, y + h + 5, 2.5, 2.5);
    ctx.fillRect(x + w + 1.5, y + h + 5, 2.5, 2.5);
    ctx.restore();
    return true;
  }

  // 6. RIVETED BRONZE CLOCKWORK BELFRY DECK (Clocktower Galleries & Escapements)
  if (style === 'nocturne_bell_deck') {
    ctx.save();
    // Dark oiled iron frame
    ctx.fillStyle = '#1b1410';
    ctx.fillRect(x, y, w, h);

    // Inset rotating brass escapement gears visible through deck slots!
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 4, y + 4, w - 8, Math.max(8, h - 8));
    ctx.clip();
    const spin = time * 1.4;
    for (let gx = x + 22; gx < x + w - 14; gx += 44) {
      const dir = ((gx / 44) | 0) % 2 === 0 ? 1 : -1;
      ctx.save();
      ctx.translate(gx, y + h * 0.52);
      ctx.rotate(spin * dir);
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(6, h * 0.36), 0, Math.PI * 2);
      ctx.stroke();
      for (let t = 0; t < 6; t++) {
        const a = (t * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 3, Math.sin(a) * 3);
        ctx.lineTo(Math.cos(a) * (h * 0.48), Math.sin(a) * (h * 0.48));
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();

    // Burnished bronze top & bottom girders with rivets
    ctx.fillStyle = '#92673d';
    ctx.fillRect(x, y, w, 5);
    ctx.fillRect(x, y + h - 4, w, 4);
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(x + 2, y, w - 4, 1.8);
    ctx.fillStyle = '#451a03';
    for (let rx = x + 8; rx < x + w - 6; rx += 18) {
      ctx.fillRect(rx, y + 1.5, 2.5, 2.5);
    }
    ctx.strokeStyle = '#0a0604';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // 7. SUBTERRANEAN VAULTED CATACOMB FLAGSTONE SLAB (Underground Crypts & Sewers)
  if (style === 'nocturne_catacomb_slab' || style === 'underground') {
    ctx.save();
    fillTiled(ctx, pack.catacomb, x, y, w, h);
    // Damp moss-stone top lip & dripping dark grime
    ctx.fillStyle = pal.stoneLight;
    ctx.fillRect(x, y, w, 5);
    ctx.fillStyle = pal.cryptMoss;
    ctx.globalAlpha = 0.6;
    for (let mx = x + 6; mx < x + w - 16; mx += 34) {
      ctx.fillRect(mx, y + 3, 16, 4);
    }
    ctx.globalAlpha = 1;
    // Iron drainage grates inset along tall slabs
    if (h >= 24) {
      ctx.fillStyle = '#070a10';
      for (let dx = x + 28; dx < x + w - 28; dx += 84) {
        ctx.fillRect(dx, y + 10, 14, 10);
        ctx.fillStyle = '#475569';
        ctx.fillRect(dx + 3, y + 10, 2, 10);
        ctx.fillRect(dx + 9, y + 10, 2, 10);
        ctx.fillStyle = '#070a10';
      }
    }
    ctx.strokeStyle = '#06080e';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
    return true;
  }

  // 8. ROYAL CATHEDRAL THRONE MARBLE (Boss Floors & Stage 5 Sovereign Altar)
  if (style === 'nocturne_throne_marble' || style === 'boss_floor') {
    ctx.save();
    fillTiled(ctx, pack.marble, x, y, w, h);
    // Gilded Gothic rose-inlay top frieze
    ctx.fillStyle = pal.friezeBg;
    ctx.fillRect(x, y, w, 14);
    ctx.fillStyle = pal.trimTop;
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = pal.gold;
    ctx.fillRect(x, y + 4, w, 2);
    ctx.fillRect(x, y + 13, w, 1.5);
    // Repeating crimson diamond filigree in frieze
    for (let fx = x + 16; fx < x + w - 12; fx += 32) {
      ctx.fillStyle = pal.accent;
      ctx.beginPath();
      ctx.moveTo(fx, y + 6.5);
      ctx.lineTo(fx + 5, y + 9.5);
      ctx.lineTo(fx, y + 12.5);
      ctx.lineTo(fx - 5, y + 9.5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = '#070204';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
    return true;
  }

  // 9. CARVED GOTHIC BUTTRESS MASONRY / SOLID FLOOR / PILLARS
  if (style === 'nocturne_buttress_wall' || style === 'stone' || !style) {
    ctx.save();
    fillTiled(ctx, pack.ashlar, x, y, w, h);
    // Heavy gothic stone coping cap along top edge
    ctx.fillStyle = pal.trimTop;
    ctx.fillRect(x, y, w, 6);
    ctx.fillStyle = pal.trimHighlight;
    ctx.globalAlpha = 0.62;
    ctx.fillRect(x + 2, y, w - 4, 2);
    ctx.globalAlpha = 1;
    // Recessed pointed gothic frieze arches along wide walls/floors
    if (h >= 34 && w >= 64) {
      for (let ax = x + 28; ax < x + w - 24; ax += 56) {
        drawPointedTrefoil(ctx, ax, y + 10, 18, Math.min(24, h - 14), 'rgba(6, 8, 16, 0.45)', 'rgba(255,255,255,0.09)');
      }
    }
    // Wrought-iron wall tie-rosettes on buttress walls
    if (style === 'nocturne_buttress_wall' && h >= 48) {
      ctx.strokeStyle = pal.gold;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.5;
      for (let rx = x + 36; rx < x + w - 28; rx += 72) {
        ctx.beginPath();
        ctx.moveTo(rx - 7, y + 26);
        ctx.lineTo(rx + 7, y + 26);
        ctx.moveTo(rx, y + 19);
        ctx.lineTo(rx, y + 33);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = pal.mortar;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
    return true;
  }

  if (style === 'pillar') {
    ctx.save();
    fillTiled(ctx, pack.pillar, x, y, w, h);
    // Carved gothic capital & base plinth
    ctx.fillStyle = pal.trimTop;
    ctx.fillRect(x - 3, y, w + 6, 8);
    ctx.fillStyle = pal.trimHighlight;
    ctx.fillRect(x - 2, y, w + 4, 2);
    ctx.fillStyle = pal.stoneDark;
    ctx.fillRect(x - 2, y + h - 8, w + 4, 8);
    ctx.strokeStyle = pal.mortar;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  if (style === 'rafter' || style === 'bridge') {
    ctx.save();
    ctx.fillStyle = pal.friezeBg;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.trimTop;
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = pal.gold;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(x, y + h - 3, w, 2);
    ctx.globalAlpha = 1;
    // Wrought-iron gothic X-lattice trusses
    ctx.strokeStyle = pal.stoneLight;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let bx = x; bx < x + w - 12; bx += 20) {
      ctx.moveTo(bx, y + 4);
      ctx.lineTo(bx + 20, y + h - 3);
      ctx.moveTo(bx + 20, y + 4);
      ctx.lineTo(bx, y + h - 3);
    }
    ctx.stroke();
    ctx.strokeStyle = pal.mortar;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // Let existing gothic_chandelier, gothic_gear_belt, gothic_blood_fount, gothic_iron_balcony, grate use their crisp renderers!
  return false;
}

// ============================================================================
// 3-LAYER CONTEXT-AWARE GOTHIC PLATFORM SUPPORTS (Top / Mid / Underground)
// ============================================================================
export function drawNocturnePlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  stageNum: number,
  floorY: number
): void {
  if (
    p.style === 'gothic_chandelier' ||
    p.style === 'gothic_blood_fount' ||
    p.style === 'nocturne_organ_vent' ||
    p.style === 'grate'
  ) {
    return;
  }

  const pal = getPalette(stageNum);
  const isUpperStratum = p.y < floorY - 380;
  const isUnderground = p.y >= floorY + 24;

  ctx.save();

  if (isUpperStratum) {
    // TOP STRATA: Wrought-iron cathedral suspension chains ascending into the vaulted spire!
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(leftColX, p.y);
    ctx.lineTo(leftColX, Math.max(0, p.y - 340));
    if (rightColX - leftColX > 50) {
      ctx.moveTo(rightColX, p.y);
      ctx.lineTo(rightColX, Math.max(0, p.y - 340));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Carved underside Gothic pendant finial
    if (p.w >= 120) {
      const midX = p.x + p.w * 0.5;
      ctx.fillStyle = pal.stoneDark;
      ctx.strokeStyle = pal.trimTop;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(midX - 16, topUnderY);
      ctx.lineTo(midX, topUnderY + 22);
      ctx.lineTo(midX + 16, topUnderY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (isUnderground) {
    // BOTTOM STRATA: Heavy vaulted catacomb piers with iron sewer arches!
    const hL = Math.min(260, Math.max(0, bottomL - topUnderY));
    const hR = Math.min(260, Math.max(0, bottomR - topUnderY));
    ctx.fillStyle = pal.cryptBase;
    if (hL > 10) {
      ctx.fillRect(leftColX - 7, topUnderY, 14, hL);
      ctx.strokeStyle = '#05070c';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(leftColX - 7, topUnderY, 14, hL);
    }
    if (hR > 10 && rightColX - leftColX > 46) {
      ctx.fillRect(rightColX - 7, topUnderY, 14, hR);
      ctx.strokeStyle = '#05070c';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(rightColX - 7, topUnderY, 14, hR);
    }
    if (rightColX - leftColX > 52) {
      const midX = (leftColX + rightColX) * 0.5;
      const archH = Math.min(34, (rightColX - leftColX) * 0.22);
      ctx.strokeStyle = pal.cryptMoss;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(leftColX + 6, topUnderY + archH);
      ctx.quadraticCurveTo(midX, topUnderY - 4, rightColX - 6, topUnderY + archH);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    return;
  }

  // MID STRATA: Pointed Gothic stone flying-buttress piers & trefoil spandrel arches!
  const hL = Math.min(320, Math.max(0, bottomL - topUnderY));
  const hR = Math.min(320, Math.max(0, bottomR - topUnderY));
  ctx.fillStyle = pal.stoneDark;
  if (hL > 12) {
    ctx.fillRect(leftColX - 6, topUnderY, 12, hL);
    ctx.fillStyle = pal.stoneLight;
    ctx.fillRect(leftColX - 5, topUnderY, 3, hL);
    ctx.fillStyle = pal.stoneDark;
  }
  if (hR > 12 && rightColX - leftColX > 46) {
    ctx.fillRect(rightColX - 6, topUnderY, 12, hR);
    ctx.fillStyle = pal.stoneLight;
    ctx.fillRect(rightColX - 5, topUnderY, 3, hR);
    ctx.fillStyle = pal.stoneDark;
  }
  if (rightColX - leftColX > 56) {
    const midX = (leftColX + rightColX) * 0.5;
    const archH = Math.min(38, (rightColX - leftColX) * 0.24);
    ctx.strokeStyle = pal.trimTop;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(leftColX + 4, topUnderY + archH);
    ctx.quadraticCurveTo(leftColX + (midX - leftColX) * 0.5, topUnderY + 3, midX, topUnderY + 2);
    ctx.quadraticCurveTo(rightColX - (rightColX - midX) * 0.5, topUnderY + 3, rightColX - 4, topUnderY + archH);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

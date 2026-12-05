import { Platform } from './types';

// ============================================================================
// ECLIPSE CITADEL — UNIQUE 3-TIER CELESTIAL-GOTHIC TILE & SUPPORT SYSTEM
// Radically distinct from every other raid in the game:
//   - Hexagonal & Diamond Astral-Inlaid Obsidian Masonry (not generic bricks!)
//   - Per-Stage 1..5 Color Palettes & Carved Zodiac Friezes
//   - 3 Tier-Specific Tile Styles:
//       * eclipse_canopy_vault (Upper Sky-Sanctum hanging temple deck)
//       * eclipse_abyss_floor  (Lower Abyssal Catacomb rift-vein deck)
//       * eclipse_void_bridge  (Translucent phase-glass astral sky-bridge)
//   - Interactive Mechanics Tiles:
//       * eclipse_rift_pad      (Astral Rift-Spring vertical shaft altar)
//       * eclipse_solar_conduit (Orbital Solar-Conduit directional glide rail)
//       * eclipse_prism_arch    (Gothic lancet-arch prism balcony)
//   - 3-Layer Context-Aware Supports:
//       * Upper Layer  -> Suspended gilded sky-chains + inverted obsidian spire-tails
//       * Mid Layer    -> Flying gothic buttresses + luminous spandrel arches
//       * Lower Layer  -> Deep abyssal crypt vault piers + rift-glow sockets
// ============================================================================

interface EclipseTilePack {
  ground: HTMLCanvasElement;
  bossGround: HTMLCanvasElement;
  abyssFloor: HTMLCanvasElement;
  underground: HTMLCanvasElement;
  pillar: HTMLCanvasElement;
}

interface EclipseStagePalette {
  topCrust: string;
  topHighlight: string;
  friezeBg: string;
  friezeAccent: string;
  friezeDetail: string;
  stoneBase: string;
  stoneLight: string;
  stoneDark: string;
  mortar: string;
  veinColor: string;
  bossTop: string;
  bossAccent: string;
  glassTint: string;
  abyssGlow: string;
}

const STAGE_PALETTES: Record<number, EclipseStagePalette> = {
  // Room 1: Hall of Shattered Crowns — Crimson Obsidian & Crown Gold
  1: {
    topCrust: '#9f1239',
    topHighlight: '#fef08a',
    friezeBg: '#2b0918',
    friezeAccent: '#fbbf24',
    friezeDetail: '#f43f5e',
    stoneBase: '#210a17',
    stoneLight: '#3a1328',
    stoneDark: '#12040c',
    mortar: '#080206',
    veinColor: 'rgba(244, 63, 94, 0.42)',
    bossTop: '#e11d48',
    bossAccent: '#fde047',
    glassTint: 'rgba(244, 63, 94, 0.34)',
    abyssGlow: '#f43f5e',
  },
  // Room 2: Astral Bell-Spire — Amethyst Rift-Slate & Starlight Violet
  2: {
    topCrust: '#6d28d9',
    topHighlight: '#f0abfc',
    friezeBg: '#1c0a38',
    friezeAccent: '#c084fc',
    friezeDetail: '#e879f9',
    stoneBase: '#16092b',
    stoneLight: '#2b144c',
    stoneDark: '#0c0419',
    mortar: '#06010f',
    veinColor: 'rgba(192, 132, 252, 0.48)',
    bossTop: '#9333ea',
    bossAccent: '#f5d0fe',
    glassTint: 'rgba(168, 85, 247, 0.36)',
    abyssGlow: '#c084fc',
  },
  // Room 3: Crucible of Fallen Titans — Solar-Gold Basalt & Molten Brass
  3: {
    topCrust: '#b45309',
    topHighlight: '#fef08a',
    friezeBg: '#290f07',
    friezeAccent: '#fbbf24',
    friezeDetail: '#fb923c',
    stoneBase: '#200d09',
    stoneLight: '#3c1a11',
    stoneDark: '#110604',
    mortar: '#080202',
    veinColor: 'rgba(251, 191, 36, 0.54)',
    bossTop: '#d97706',
    bossAccent: '#fef08a',
    glassTint: 'rgba(245, 158, 11, 0.34)',
    abyssGlow: '#fb923c',
  },
  // Room 4: Sanctum of the Twin Moons — Rose-Crystal Marble & Twin Silver/Ruby
  4: {
    topCrust: '#9d174d',
    topHighlight: '#bae6fd',
    friezeBg: '#240a24',
    friezeAccent: '#f472b6',
    friezeDetail: '#7dd3fc',
    stoneBase: '#1e0b24',
    stoneLight: '#35163f',
    stoneDark: '#110515',
    mortar: '#07020b',
    veinColor: 'rgba(125, 211, 252, 0.4)',
    bossTop: '#be185d',
    bossAccent: '#bae6fd',
    glassTint: 'rgba(244, 114, 182, 0.34)',
    abyssGlow: '#38bdf8',
  },
  // Room 5: THE BLOOD ECLIPSE APEX — Total Black-Sun Obsidian & Solar Corona Gold
  5: {
    topCrust: '#b91c1c',
    topHighlight: '#fef08a',
    friezeBg: '#20040c',
    friezeAccent: '#f59e0b',
    friezeDetail: '#ef4444',
    stoneBase: '#140309',
    stoneLight: '#2b0a15',
    stoneDark: '#090104',
    mortar: '#030002',
    veinColor: 'rgba(253, 224, 71, 0.52)',
    bossTop: '#dc2626',
    bossAccent: '#fef08a',
    glassTint: 'rgba(239, 68, 68, 0.36)',
    abyssGlow: '#f59e0b',
  },
};

const packCache = new Map<number, EclipseTilePack>();

function getPalette(roomNum: number): EclipseStagePalette {
  const clamped = Math.max(1, Math.min(5, Math.floor(roomNum || 1)));
  return STAGE_PALETTES[clamped] ?? STAGE_PALETTES[1];
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

/**
 * Unique Eclipse Citadel Hex-Diamond Celestial Masonry:
 * Interlocking chamfered octagonal obsidian flagstones with diamond gold-rune keystones
 * and carved astrolabe arc engravings — zero generic rectangular bricks!
 */
function drawCelestialHexMasonry(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  startY: number,
  pal: EclipseStagePalette,
  glowIntensity: number
): void {
  ctx.fillStyle = pal.mortar;
  ctx.fillRect(0, startY, w, h - startY);

  const cellW = 48;
  const cellH = 32;
  const cham = 8;

  for (let row = 0, y = startY; y < h + cellH; row++, y += cellH) {
    const offset = (row % 2) * (cellW * 0.5);
    for (let col = -1, x = -offset; x < w + cellW; col++, x += cellW) {
      const shade = Math.abs(row * 5 + col * 11) % 3;
      ctx.fillStyle = shade === 0 ? pal.stoneBase : shade === 1 ? pal.stoneLight : pal.stoneDark;

      // Chamfered octagonal slab
      const x0 = x + 1.5;
      const y0 = y + 1.5;
      const x1 = x + cellW - 1.5;
      const y1 = y + cellH - 1.5;
      ctx.beginPath();
      ctx.moveTo(x0 + cham, y0);
      ctx.lineTo(x1 - cham, y0);
      ctx.lineTo(x1, y0 + cham);
      ctx.lineTo(x1, y1 - cham);
      ctx.lineTo(x1 - cham, y1);
      ctx.lineTo(x0 + cham, y1);
      ctx.lineTo(x0, y1 - cham);
      ctx.lineTo(x0, y0 + cham);
      ctx.closePath();
      ctx.fill();

      // Top-left specular obsidian bevel
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x0, y1 - cham);
      ctx.lineTo(x0, y0 + cham);
      ctx.lineTo(x0 + cham, y0);
      ctx.lineTo(x1 - cham, y0);
      ctx.stroke();

      // Diamond celestial keystone nestled in the corner pocket between octagons
      const kx = x;
      const ky = y;
      ctx.fillStyle = (row + col) % 2 === 0 ? pal.friezeBg : pal.stoneDark;
      ctx.beginPath();
      ctx.moveTo(kx, ky - cham + 1);
      ctx.lineTo(kx + cham - 1, ky);
      ctx.lineTo(kx, ky + cham - 1);
      ctx.lineTo(kx - cham + 1, ky);
      ctx.closePath();
      ctx.fill();

      if ((row + col) % 3 === 0) {
        ctx.fillStyle = pal.veinColor;
        ctx.beginPath();
        ctx.arc(kx, ky, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Carved subtle astrolabe compass arcs inlaid across the obsidian wall
  ctx.save();
  ctx.strokeStyle = pal.veinColor;
  ctx.globalAlpha = 0.35 + glowIntensity * 0.25;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(w * 0.5, startY + 72, 54, 0, Math.PI * 2);
  ctx.arc(w * 0.5, startY + 72, 34, 0, Math.PI * 2);
  ctx.moveTo(w * 0.5 - 64, startY + 72);
  ctx.lineTo(w * 0.5 + 64, startY + 72);
  ctx.moveTo(w * 0.5, startY + 12);
  ctx.lineTo(w * 0.5, startY + 132);
  ctx.stroke();
  ctx.restore();
}

function getEclipseTilePack(roomNum: number): EclipseTilePack {
  const clamped = Math.max(1, Math.min(5, Math.floor(roomNum || 1)));
  const existing = packCache.get(clamped);
  if (existing) return existing;

  const pal = getPalette(clamped);

  // 1. Standard Celestial Obsidian Ground (192 x 192)
  const [ground, gctx] = makeCanvas(192, 192);
  gctx.fillStyle = pal.topCrust;
  gctx.fillRect(0, 0, 192, 8);
  gctx.fillStyle = pal.topHighlight;
  gctx.fillRect(0, 0, 192, 2.5);
  // Sculpted Gothic Frieze Band with pointed arches & gilded chevrons (y: 8..28)
  gctx.fillStyle = pal.friezeBg;
  gctx.fillRect(0, 8, 192, 20);
  gctx.strokeStyle = pal.friezeAccent;
  gctx.lineWidth = 1.4;
  for (let fx = 0; fx < 192; fx += 24) {
    gctx.beginPath();
    gctx.moveTo(fx + 2, 26);
    gctx.quadraticCurveTo(fx + 12, 8, fx + 22, 26);
    gctx.stroke();
    gctx.fillStyle = pal.friezeDetail;
    gctx.beginPath();
    gctx.arc(fx + 12, 18, 2.5, 0, Math.PI * 2);
    gctx.fill();
  }
  gctx.fillStyle = pal.friezeAccent;
  gctx.fillRect(0, 27, 192, 2);
  drawCelestialHexMasonry(gctx, 192, 192, 29, pal, 0.6);

  // 2. Ceremonial Boss Colosseum Deck (192 x 192) — Zodiac Sun & Crescent Inlay
  const [bossGround, bctx] = makeCanvas(192, 192);
  bctx.fillStyle = pal.bossTop;
  bctx.fillRect(0, 0, 192, 10);
  bctx.fillStyle = pal.bossAccent;
  bctx.fillRect(0, 0, 192, 3);
  bctx.fillStyle = pal.friezeBg;
  bctx.fillRect(0, 10, 192, 22);
  for (let fx = 24; fx < 192; fx += 48) {
    // Eclipse medallion
    bctx.strokeStyle = pal.bossAccent;
    bctx.lineWidth = 1.6;
    bctx.beginPath();
    bctx.arc(fx, 21, 7.5, 0, Math.PI * 2);
    bctx.stroke();
    bctx.fillStyle = '#070208';
    bctx.beginPath();
    bctx.arc(fx + 1.5, 21, 5.2, 0, Math.PI * 2);
    bctx.fill();
    // Flanking diamond rivets
    bctx.fillStyle = pal.friezeDetail;
    bctx.fillRect(fx - 17, 19, 4, 4);
    bctx.fillRect(fx + 13, 19, 4, 4);
  }
  bctx.fillStyle = pal.bossAccent;
  bctx.fillRect(0, 31, 192, 2);
  drawCelestialHexMasonry(bctx, 192, 192, 33, pal, 1.0);

  // 3. Lower Abyssal Catacomb Floor (192 x 192) — Rift-Chasm Veins & Runed Slabs
  const [abyssFloor, actx] = makeCanvas(192, 192);
  actx.fillStyle = '#0a020c';
  actx.fillRect(0, 0, 192, 192);
  // Top iron-gold rune trim
  actx.fillStyle = pal.friezeBg;
  actx.fillRect(0, 0, 192, 12);
  actx.fillStyle = pal.abyssGlow;
  actx.fillRect(0, 0, 192, 3);
  for (let rx = 12; rx < 192; rx += 24) {
    actx.fillStyle = pal.friezeAccent;
    actx.fillRect(rx, 5, 10, 3);
  }
  drawCelestialHexMasonry(actx, 192, 192, 12, pal, 1.3);
  // Glowing abyssal fissure veins slicing diagonally through sub-floor masonry
  actx.strokeStyle = pal.abyssGlow;
  actx.lineWidth = 2.2;
  actx.globalAlpha = 0.65;
  actx.beginPath();
  actx.moveTo(18, 22);
  actx.lineTo(52, 68);
  actx.lineTo(44, 118);
  actx.lineTo(78, 178);
  actx.moveTo(132, 18);
  actx.lineTo(156, 76);
  actx.lineTo(126, 134);
  actx.lineTo(164, 184);
  actx.stroke();
  actx.globalAlpha = 1;

  // 4. Deep Subterranean Crypt Wall Fill (192 x 192)
  const [underground, uctx] = makeCanvas(192, 192);
  drawCelestialHexMasonry(uctx, 192, 192, 0, pal, 0.4);
  uctx.fillStyle = 'rgba(4, 1, 8, 0.42)';
  uctx.fillRect(0, 0, 192, 192);

  // 5. Monolith Obsidian-Gold Fluted Pillar (64 x 192)
  const [pillar, pctx] = makeCanvas(64, 192);
  pctx.fillStyle = pal.stoneDark;
  pctx.fillRect(0, 0, 64, 192);
  // Fluted faceted ribs
  for (let px = 6; px < 64; px += 12) {
    pctx.fillStyle = pal.stoneLight;
    pctx.fillRect(px, 0, 5, 192);
    pctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    pctx.fillRect(px, 0, 1.5, 192);
    pctx.fillStyle = pal.mortar;
    pctx.fillRect(px + 5, 0, 3, 192);
  }
  // Ornate glowing rune collars
  for (let py = 32; py < 192; py += 64) {
    pctx.fillStyle = pal.friezeBg;
    pctx.fillRect(0, py, 64, 14);
    pctx.fillStyle = pal.friezeAccent;
    pctx.fillRect(0, py, 64, 2);
    pctx.fillRect(0, py + 12, 64, 2);
    pctx.fillStyle = pal.abyssGlow;
    for (let gx = 8; gx < 60; gx += 16) {
      pctx.beginPath();
      pctx.moveTo(gx, py + 3);
      pctx.lineTo(gx + 4, py + 7);
      pctx.lineTo(gx, py + 11);
      pctx.lineTo(gx - 4, py + 7);
      pctx.closePath();
      pctx.fill();
    }
  }

  const pack: EclipseTilePack = { ground, bossGround, abyssFloor, underground, pillar };
  packCache.set(clamped, pack);
  return pack;
}

function drawPatternedRect(
  ctx: CanvasRenderingContext2D,
  tex: HTMLCanvasElement,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const tw = tex.width;
  const th = tex.height;
  for (let ty = y; ty < y + h; ty += th) {
    for (let tx = x; tx < x + w; tx += tw) {
      ctx.drawImage(tex, tx, ty);
    }
  }
  ctx.restore();
}

export function drawEclipsePlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  roomNum: number
): boolean {
  const { w, h, style } = p;
  const pal = getPalette(roomNum);
  const pack = getEclipseTilePack(roomNum);

  // 1. UPPER SKY-CANOPY TEMPLE DECK (eclipse_canopy_vault)
  // Floating inverted-spire astral sanctum with scalloped gothic underbelly & hanging lantern finials!
  if (style === 'eclipse_canopy_vault') {
    ctx.save();
    // Main vaulted stone-and-gold slab
    ctx.fillStyle = pal.stoneDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.friezeBg;
    ctx.fillRect(x + 2, y + 4, w - 4, Math.max(8, h - 8));

    // Radiant celestial sky-trim along walking surface
    ctx.fillStyle = pal.topCrust;
    ctx.fillRect(x, y, w, 6);
    ctx.fillStyle = pal.topHighlight;
    ctx.fillRect(x + 2, y, w - 4, 2.5);

    // Embedded stained-glass clerestory diamond panes across the fascia
    for (let px = x + 18; px < x + w - 14; px += 30) {
      ctx.fillStyle = pal.glassTint;
      ctx.beginPath();
      ctx.moveTo(px, y + 6);
      ctx.lineTo(px + 9, y + h * 0.54);
      ctx.lineTo(px, y + h - 3);
      ctx.lineTo(px - 9, y + h * 0.54);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.friezeAccent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Scalloped gothic cathedral pendant arches & tiny glowing star-finials along the bottom edge!
    const archSpan = 44;
    for (let ax = x + 6; ax < x + w - archSpan * 0.5; ax += archSpan) {
      const aw = Math.min(archSpan, x + w - 6 - ax);
      const midX = ax + aw * 0.5;
      ctx.fillStyle = pal.stoneDark;
      ctx.beginPath();
      ctx.moveTo(ax, y + h);
      ctx.lineTo(ax + aw, y + h);
      ctx.lineTo(midX, y + h + 15);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.friezeAccent;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Tiny glowing crystal droplet under each gothic finial
      const glow = 0.6 + Math.sin(time * 3.4 + ax * 0.04) * 0.35;
      ctx.fillStyle = pal.topHighlight;
      ctx.globalAlpha = glow;
      ctx.beginPath();
      ctx.arc(midX, y + h + 18, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Ornate corner spire-horns rising slightly on each end
    ctx.fillStyle = pal.friezeAccent;
    ctx.fillRect(x, y - 3, 8, h + 5);
    ctx.fillRect(x + w - 8, y - 3, 8, h + 5);
    ctx.restore();
    return true;
  }

  // 2. TRANSLUCENT PHASE-GLASS CELESTIAL BRIDGE (eclipse_void_bridge)
  if (style === 'eclipse_void_bridge') {
    const shimmer = 0.72 + Math.sin(time * 5.2 + x * 0.02) * 0.24;
    ctx.save();
    // Faint vertical prism light curtain falling below the phase-glass bridge
    const curtain = ctx.createLinearGradient(x, y + h, x, y + h + 52);
    curtain.addColorStop(0, isShaking ? 'rgba(253, 224, 71, 0.35)' : pal.glassTint);
    curtain.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = curtain;
    ctx.fillRect(x + 6, y + h, w - 12, 52);

    // Translucent faceted stained-glass span
    ctx.fillStyle = isShaking ? 'rgba(251, 113, 133, 0.58)' : pal.glassTint;
    ctx.fillRect(x + 4, y + 2, w - 8, h - 4);

    // Diagonal starlight crystal facets
    ctx.strokeStyle = isShaking ? '#fef08a' : `rgba(254, 249, 195, ${0.45 * shimmer})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let sx = x + 16; sx < x + w - 12; sx += 26) {
      ctx.moveTo(sx, y + 2);
      ctx.lineTo(sx - 10, y + h - 2);
      ctx.moveTo(sx, y + 2);
      ctx.lineTo(sx + 10, y + h - 2);
    }
    ctx.stroke();

    // Glowing gilded starlight top & bottom rails
    ctx.fillStyle = isShaking ? '#fef08a' : pal.topHighlight;
    ctx.fillRect(x, y, w, 3);
    ctx.fillStyle = pal.friezeAccent;
    ctx.fillRect(x + 2, y + h - 2.5, w - 4, 2.5);

    // End anchor prism clasps
    ctx.fillStyle = pal.friezeBg;
    ctx.strokeStyle = pal.friezeAccent;
    ctx.lineWidth = 1.6;
    ctx.fillRect(x, y - 2, 10, h + 4);
    ctx.strokeRect(x, y - 2, 10, h + 4);
    ctx.fillRect(x + w - 10, y - 2, 10, h + 4);
    ctx.strokeRect(x + w - 10, y - 2, 10, h + 4);
    ctx.restore();
    return true;
  }

  // 3. DEEP LOWER ABYSSAL CATACOMB FLOOR (eclipse_abyss_floor)
  if (style === 'eclipse_abyss_floor') {
    drawPatternedRect(ctx, pack.abyssFloor, x, y, w, h);
    ctx.save();
    // Pulsing abyssal rift-glow line right along top deck edge
    const pulse = 0.62 + Math.sin(time * 3.8 + x * 0.01) * 0.34;
    ctx.strokeStyle = pal.abyssGlow;
    ctx.globalAlpha = pulse;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + 2, y + 2);
    ctx.lineTo(x + w - 2, y + 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(6, 1, 10, 0.9)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
    return true;
  }

  // 4. ASTRAL RIFT-SPRING LAUNCH ALTAR (eclipse_rift_pad)
  if (style === 'eclipse_rift_pad') {
    const cx = x + w * 0.5;
    const pulse = 0.72 + Math.sin(time * 7.8) * 0.28;

    ctx.save();
    // Tall luminous starlight launch column hint
    const beamGrad = ctx.createLinearGradient(cx, y - 82, cx, y + 4);
    beamGrad.addColorStop(0, 'rgba(253, 224, 71, 0)');
    beamGrad.addColorStop(0.5, `rgba(244, 63, 94, ${0.26 * pulse})`);
    beamGrad.addColorStop(1, `rgba(254, 240, 138, ${0.72 * pulse})`);
    ctx.fillStyle = beamGrad;
    ctx.fillRect(x + 10, y - 82, w - 20, 84);

    // Rising triple celestial chevrons
    for (let c = 0; c < 4; c++) {
      const lift = (time * 58 + c * 20) % 76;
      const cy = y - 6 - lift;
      const alpha = Math.max(0, 1 - lift / 76) * 0.92;
      ctx.strokeStyle = c % 2 === 0 ? `rgba(254, 240, 138, ${alpha})` : `rgba(251, 113, 133, ${alpha})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy + 7);
      ctx.lineTo(cx, cy - 4);
      ctx.lineTo(cx + 16, cy + 7);
      ctx.stroke();
    }

    // Sculpted gold-obsidian octagonal altar pedestal
    ctx.fillStyle = '#160410';
    ctx.beginPath();
    ctx.moveTo(x + 5, y + h);
    ctx.lineTo(x, y + 7);
    ctx.lineTo(x + 14, y);
    ctx.lineTo(x + w - 14, y);
    ctx.lineTo(x + w, y + 7);
    ctx.lineTo(x + w - 5, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Glowing vortex core strip & center star gem
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(x + 16, y + 3, w - 32, 4.5);
    ctx.fillStyle = pal.abyssGlow;
    ctx.fillRect(x + 22, y + 9, w - 44, Math.max(4, h - 13));
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, y + 6, 4 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return true;
  }

  // 5. ORBITAL SOLAR-CONDUIT GLIDE RAIL (eclipse_solar_conduit)
  if (style === 'eclipse_solar_conduit') {
    const dir = p.conveyorDir ?? 1;
    ctx.save();
    // Heavy obsidian-brass conduit housing
    ctx.fillStyle = '#17060d';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);

    // Blazing plasma-gold slipstream top rail
    const trackGrad = ctx.createLinearGradient(x, y, x, y + h);
    trackGrad.addColorStop(0, '#fef08a');
    trackGrad.addColorStop(0.38, '#f97316');
    trackGrad.addColorStop(1, '#9f1239');
    ctx.fillStyle = trackGrad;
    ctx.fillRect(x + 8, y + 2.5, w - 16, 6.5);

    // Animated directional slipstream chevrons
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 8, y + 2, w - 16, h - 4);
    ctx.clip();
    const spacing = 24;
    const shift = (((time * 115 * dir) % spacing) + spacing) % spacing;
    ctx.strokeStyle = '#fef9c3';
    ctx.lineWidth = 2.3;
    for (let cx = x - spacing + shift; cx < x + w + spacing; cx += spacing) {
      ctx.beginPath();
      ctx.moveTo(cx - 5 * dir, y + 5.5);
      ctx.lineTo(cx + 5 * dir, y + h * 0.5);
      ctx.lineTo(cx - 5 * dir, y + h - 5);
      ctx.stroke();
    }
    ctx.restore();

    // Spinning brass astrolabe end-turbines
    for (const tx of [x + 5, x + w - 5]) {
      ctx.save();
      ctx.translate(tx, y + h * 0.5);
      ctx.rotate(time * 3.5 * dir);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, 0, h * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#450a1a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-h * 0.45, 0);
      ctx.lineTo(h * 0.45, 0);
      ctx.moveTo(0, -h * 0.45);
      ctx.lineTo(0, h * 0.45);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    return true;
  }

  // 6. GOTHIC LANCET-ARCH PRISM BATTLEMENT (eclipse_prism_arch)
  if (style === 'eclipse_prism_arch') {
    ctx.save();
    ctx.fillStyle = pal.stoneDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.friezeBg;
    ctx.fillRect(x + 2, y + 5, w - 4, Math.max(6, h - 9));

    // Double gilded cornice walking strip
    ctx.fillStyle = pal.topCrust;
    ctx.fillRect(x, y, w, 5.5);
    ctx.fillStyle = pal.topHighlight;
    ctx.fillRect(x + 2, y, w - 4, 2);

    // Embedded glowing faceted crystal medallions & pointed arch filigree
    ctx.strokeStyle = pal.friezeAccent;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    for (let px = x + 18; px < x + w - 14; px += 28) {
      ctx.fillStyle = pal.friezeDetail;
      ctx.beginPath();
      ctx.moveTo(px, y + 5);
      ctx.lineTo(px + 6, y + h * 0.52);
      ctx.lineTo(px, y + h - 3.5);
      ctx.lineTo(px - 6, y + h * 0.52);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.topHighlight;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // 7. ORNATE ECLIPSE DROP-THROUGH CRYPT HATCH (grate)
  // Clearly signals the deep Lower Abyssal Layer directly below with animated downward gold chevrons!
  if (style === 'grate') {
    ctx.save();
    ctx.fillStyle = '#150511';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.friezeAccent;
    ctx.fillRect(x, y, w, 3.5);
    ctx.fillStyle = '#070109';
    for (let gx = x + 7; gx < x + w - 7; gx += 13) {
      ctx.fillRect(gx, y + 3.5, 6.5, Math.max(4, h - 5.5));
    }
    // Subtle pulsing downward golden guide chevron hinting at the Lower Layer below!
    const bob = Math.sin(time * 4.5) * 3;
    const midX = x + w * 0.5;
    ctx.strokeStyle = `rgba(254, 240, 138, ${0.55 + Math.sin(time * 4.5) * 0.3})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(midX - 10, y + h + 4 + bob);
    ctx.lineTo(midX, y + h + 11 + bob);
    ctx.lineTo(midX + 10, y + h + 4 + bob);
    ctx.stroke();
    ctx.restore();
    return true;
  }

  // 8. CHAINED ECLIPSE CATWALK / CRUMBLING BRIDGE
  if (style === 'bridge' || style === 'rafter') {
    ctx.save();
    ctx.fillStyle = isShaking ? '#5e172c' : pal.friezeBg;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = isShaking ? '#fda4af' : pal.topCrust;
    ctx.fillRect(x, y, w, 4.5);
    ctx.fillStyle = pal.topHighlight;
    ctx.fillRect(x, y, w, 1.6);
    ctx.strokeStyle = '#080107';
    ctx.lineWidth = 1.5;
    for (let sx = x + 22; sx < x + w - 8; sx += 24) {
      ctx.beginPath();
      ctx.moveTo(sx, y + 4);
      ctx.lineTo(sx, y + h);
      ctx.stroke();
      ctx.fillStyle = pal.friezeAccent;
      ctx.fillRect(sx - 2, y + 7, 3.5, 3.5);
    }
    ctx.strokeStyle = isShaking ? '#fde047' : pal.friezeAccent;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // 9. FLUTED OBSIDIAN-GOLD MONOLITH PILLAR
  if (style === 'pillar') {
    drawPatternedRect(ctx, pack.pillar, x, y, w, h);
    ctx.strokeStyle = pal.friezeAccent;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    // Carved top crown capital on pillars
    ctx.fillStyle = pal.friezeBg;
    ctx.fillRect(x - 3, y, w + 6, 10);
    ctx.fillStyle = pal.topHighlight;
    ctx.fillRect(x - 3, y, w + 6, 3);
    return true;
  }

  // 10. SUBTERRANEAN CRYPT MASONRY
  if (style === 'underground') {
    drawPatternedRect(ctx, pack.underground, x, y, w, h);
    ctx.fillStyle = pal.friezeAccent;
    ctx.fillRect(x, y, w, 2.5);
    return true;
  }

  // 11. BOSS ARENA FLOOR & STANDARD CELESTIAL STONE
  const tex = style === 'boss_floor' ? pack.bossGround : pack.ground;
  drawPatternedRect(ctx, tex, x, y, w, h);
  ctx.strokeStyle = 'rgba(6, 1, 10, 0.88)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.fillStyle = pal.topHighlight;
  ctx.fillRect(x + 2, y + 2, 10, 2.5);
  ctx.fillRect(x + w - 12, y + 2, 10, 2.5);

  return true;
}

export function drawEclipsePlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  roomNum: number,
  floorY = 980
): void {
  const pal = getPalette(roomNum);
  const spanW = rightColX - leftColX;

  ctx.save();

  // A. UPPER SKY-CANOPY LAYER (y < floorY - 300) OR eclipse_canopy_vault / eclipse_void_bridge:
  // Suspended from the Celestial Vault ABOVE via twin gilded chains + floating inverted obsidian spire-tails below!
  if (
    p.style === 'eclipse_canopy_vault' ||
    p.style === 'eclipse_void_bridge' ||
    p.y < floorY - 310
  ) {
    // Gilded suspension chains rising upward into the upper cathedral canopy
    const chainTop = Math.max(0, p.y - 340);
    ctx.strokeStyle = pal.friezeAccent;
    ctx.lineWidth = 2.6;
    ctx.setLineDash([7, 5]);
    for (const cx of [p.x + 18, p.x + p.w - 18]) {
      ctx.beginPath();
      ctx.moveTo(cx, p.y);
      ctx.lineTo(cx, chainTop);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Floating inverted obsidian spire-tail beneath wide sky-canopy sanctums
    if (p.w >= 210 && p.style === 'eclipse_canopy_vault') {
      const midX = p.x + p.w * 0.5;
      ctx.fillStyle = pal.stoneDark;
      ctx.beginPath();
      ctx.moveTo(midX - 38, topUnderY);
      ctx.lineTo(midX + 38, topUnderY);
      ctx.lineTo(midX + 12, topUnderY + 38);
      ctx.lineTo(midX, topUnderY + 62);
      ctx.lineTo(midX - 12, topUnderY + 38);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.friezeAccent;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Glowing ruby/gold crystal core inside inverted spire-tail
      ctx.fillStyle = pal.abyssGlow;
      ctx.beginPath();
      ctx.moveTo(midX, topUnderY + 12);
      ctx.lineTo(midX + 7, topUnderY + 28);
      ctx.lineTo(midX, topUnderY + 46);
      ctx.lineTo(midX - 7, topUnderY + 28);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  // B. FLOATING CONDUITS / RIFT ALTARS / BRIDGES: Ornate corbel brackets + floating rune pendants
  if (p.style === 'eclipse_solar_conduit' || p.style === 'eclipse_rift_pad' || p.style === 'bridge') {
    ctx.fillStyle = pal.friezeBg;
    ctx.strokeStyle = pal.friezeAccent;
    ctx.lineWidth = 1.5;
    for (const bx of [p.x + 14, p.x + p.w - 14]) {
      ctx.beginPath();
      ctx.moveTo(bx - 9, topUnderY);
      ctx.lineTo(bx + 9, topUnderY);
      ctx.lineTo(bx, topUnderY + 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // C. LOWER ABYSSAL UNDER-LAYER (y > floorY + 20) OR MID ARENA LAYER:
  // Sculpted Gothic Obsidian Piers + Luminous Stained-Glass Spandrel Arches!
  const isLowerLayer = p.y > floorY + 20;
  const drawPier = (cx: number, botY: number) => {
    const h = botY - topUnderY;
    if (h < 14 || h > 440) return;
    ctx.fillStyle = pal.stoneDark;
    ctx.fillRect(cx - 9, topUnderY, 18, h);
    ctx.fillStyle = pal.stoneLight;
    ctx.fillRect(cx - 5, topUnderY, 4.5, h);
    ctx.strokeStyle = 'rgba(6, 1, 10, 0.9)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(cx - 9, topUnderY, 18, h);

    // Gilded capital & glowing abyssal rune base
    ctx.fillStyle = pal.friezeAccent;
    ctx.fillRect(cx - 12, topUnderY, 24, 5.5);
    ctx.fillStyle = isLowerLayer ? pal.abyssGlow : pal.friezeAccent;
    ctx.fillRect(cx - 12, botY - 6, 24, 6);
  };

  drawPier(leftColX, bottomL);
  if (spanW > 56) {
    drawPier(rightColX, bottomR);
    const archH = Math.min(48, spanW * 0.25);

    // Subtle translucent stained-glass spandrel fill under gothic arch
    ctx.fillStyle = pal.glassTint;
    ctx.beginPath();
    ctx.moveTo(leftColX + 8, topUnderY);
    ctx.lineTo(rightColX - 8, topUnderY);
    ctx.lineTo(rightColX - 8, topUnderY + archH);
    ctx.quadraticCurveTo(leftColX + spanW * 0.5, topUnderY - 8, leftColX + 8, topUnderY + archH);
    ctx.closePath();
    ctx.fill();

    // Pointed gilded rib arch
    ctx.strokeStyle = pal.friezeAccent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(leftColX + 7, topUnderY + archH);
    ctx.quadraticCurveTo(leftColX + spanW * 0.5, topUnderY - 8, rightColX - 7, topUnderY + archH);
    ctx.stroke();

    // Central dangling prism chandelier medallion
    const midX = (leftColX + rightColX) * 0.5;
    ctx.fillStyle = pal.abyssGlow;
    ctx.beginPath();
    ctx.moveTo(midX, topUnderY + 6);
    ctx.lineTo(midX + 7, topUnderY + 20);
    ctx.lineTo(midX, topUnderY + 34);
    ctx.lineTo(midX - 7, topUnderY + 20);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = pal.topHighlight;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }
  ctx.restore();
}

import { Platform } from './types';

// ============================================================================
// IRONHORN BLOODLANDS — BESPOKE PER-STAGE TILE & ARCHITECTURAL SUPPORT SET
// Pre-baked offscreen tileable texture patterns per stage (Rooms 1..5):
//   Room 1: Red-Earth Steppe Sandstone, Crimson Turf & Mammoth Rib Fossils
//   Room 2: Amber-Ochre Canyon Strata, Hammered Copper Trim & Cliff Fissures
//   Room 3: Charred Volcanic Forge Basalt, Molten Slag Mortar & Riveted Iron
//   Room 4: Blood-Oak Palisade Stonework, Embedded War-Skulls & Iron Spikes
//   Room 5: Obsidian Colosseum Flagstones, Gold Clan Runes & Ember Cracks
// ============================================================================

interface IronhornTilePack {
  ground: HTMLCanvasElement;
  bossGround: HTMLCanvasElement;
  underground: HTMLCanvasElement;
  palisade: HTMLCanvasElement;
}

interface StageTilePalette {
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
}

const STAGE_PALETTES: Record<number, StageTilePalette> = {
  // Room 1: Red-Earth Steppe & Mammoth-Tusk Gate
  1: {
    topCrust: '#991b1b',
    topHighlight: '#f59e0b',
    friezeBg: '#4c1d12',
    friezeAccent: '#fef3c7',
    friezeDetail: '#dc2626',
    stoneBase: '#3c1e15',
    stoneLight: '#5a2d1e',
    stoneDark: '#230f0a',
    mortar: '#140705',
    veinColor: 'rgba(254, 243, 199, 0.28)',
    bossTop: '#dc2626',
    bossAccent: '#fde047',
  },
  // Room 2: Canyon of the Howling War-Drums
  2: {
    topCrust: '#b45309',
    topHighlight: '#fde68a',
    friezeBg: '#5c240f',
    friezeAccent: '#fbbf24',
    friezeDetail: '#ea580c',
    stoneBase: '#4b2313',
    stoneLight: '#6e351c',
    stoneDark: '#2c1209',
    mortar: '#170804',
    veinColor: 'rgba(251, 191, 36, 0.3)',
    bossTop: '#ea580c',
    bossAccent: '#fef3c7',
  },
  // Room 3: Ironhorn Forge-Pits & Crucible Terrace
  3: {
    topCrust: '#7c2d12',
    topHighlight: '#fb923c',
    friezeBg: '#28110e',
    friezeAccent: '#f97316',
    friezeDetail: '#fde047',
    stoneBase: '#231311',
    stoneLight: '#3a201b',
    stoneDark: '#130807',
    mortar: '#0b0403',
    veinColor: 'rgba(249, 115, 22, 0.58)',
    bossTop: '#f97316',
    bossAccent: '#fde047',
  },
  // Room 4: Great Bone-Palisade & Blood-Totem Citadel
  4: {
    topCrust: '#881337',
    topHighlight: '#fda4af',
    friezeBg: '#360f16',
    friezeAccent: '#fef3c7',
    friezeDetail: '#e11d48',
    stoneBase: '#2d1215',
    stoneLight: '#471e22',
    stoneDark: '#19080b',
    mortar: '#0e0305',
    veinColor: 'rgba(225, 29, 72, 0.34)',
    bossTop: '#e11d48',
    bossAccent: '#fef3c7',
  },
  // Room 5: Great Bonfire Ring of Warchief Kragg
  5: {
    topCrust: '#b91c1c',
    topHighlight: '#fde047',
    friezeBg: '#2e0d0c',
    friezeAccent: '#fbbf24',
    friezeDetail: '#ef4444',
    stoneBase: '#24100f',
    stoneLight: '#3c1b18',
    stoneDark: '#130606',
    mortar: '#0a0202',
    veinColor: 'rgba(251, 191, 36, 0.48)',
    bossTop: '#ef4444',
    bossAccent: '#fde047',
  },
};

const tilePackCache = new Map<number, IronhornTilePack>();

function makeTileCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function hashSeed(a: number, b: number, salt = 17): number {
  const v = Math.sin(a * 127.1 + b * 311.7 + salt * 74.7) * 43758.5453;
  return v - Math.floor(v);
}

function buildGroundTile(roomNum: number, isBoss: boolean): HTMLCanvasElement {
  const W = 192;
  const H = 192;
  const [canvas, ctx] = makeTileCanvas(W, H);
  const pal = STAGE_PALETTES[roomNum] ?? STAGE_PALETTES[1];

  // 1. Base Sub-Floor Stone
  ctx.fillStyle = pal.stoneBase;
  ctx.fillRect(0, 0, W, H);

  // 2. Top Surface Rim + Beveled Capstone Course (y=0..16)
  ctx.fillStyle = isBoss ? pal.bossTop : pal.topCrust;
  ctx.fillRect(0, 0, W, 7);
  ctx.fillStyle = isBoss ? pal.bossAccent : pal.topHighlight;
  ctx.fillRect(0, 0, W, 2.5);
  // Hammered bronze/iron surface studs or steppe turf notches
  for (let sx = 0; sx < W; sx += 24) {
    ctx.fillStyle = pal.mortar;
    ctx.fillRect(sx, 0, 2, 16);
    ctx.fillStyle = 'rgba(255, 245, 225, 0.28)';
    ctx.fillRect(sx + 2, 2.5, 18, 2);
    if (roomNum === 1 && !isBoss) {
      // Dry crimson steppe grass & bone chips along top edge
      ctx.fillStyle = '#d97706';
      ctx.fillRect(sx + 6, 4, 5, 3);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(sx + 15, 3, 3, 3);
    } else if (roomNum === 3 || isBoss) {
      // Forged iron rivets along deck edge
      ctx.fillStyle = pal.friezeAccent;
      ctx.fillRect(sx + 10, 3, 4, 3);
    }
  }
  ctx.fillStyle = pal.stoneLight;
  ctx.fillRect(0, 7, W, 9);
  ctx.fillStyle = pal.mortar;
  ctx.fillRect(0, 15, W, 2);

  // 3. Carved Clan Frieze Relief Band (y=17..36) — Unique Motif Per Room!
  ctx.fillStyle = pal.friezeBg;
  ctx.fillRect(0, 17, W, 19);
  ctx.fillStyle = pal.mortar;
  ctx.fillRect(0, 35, W, 2);

  if (roomNum === 1) {
    // Room 1: Painted War-Chevron & Mammoth Tusk Band
    ctx.strokeStyle = pal.friezeAccent;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x < W; x += 24) {
      ctx.moveTo(x, 31);
      ctx.lineTo(x + 12, 20);
      ctx.lineTo(x + 24, 31);
    }
    ctx.stroke();
    ctx.fillStyle = pal.friezeDetail;
    for (let x = 8; x < W; x += 24) {
      ctx.fillRect(x, 27, 8, 5);
    }
  } else if (roomNum === 2) {
    // Room 2: Canyon Sun-Disc & Drum-Lacing Relief
    for (let x = 0; x < W; x += 32) {
      ctx.fillStyle = pal.friezeDetail;
      ctx.beginPath();
      ctx.moveTo(x + 16, 19);
      ctx.lineTo(x + 27, 26);
      ctx.lineTo(x + 16, 33);
      ctx.lineTo(x + 5, 26);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = pal.friezeAccent;
      ctx.fillRect(x + 14, 24, 4, 4);
    }
  } else if (roomNum === 3) {
    // Room 3: Molten Slag Furnace Grilles glowing hot inside dark iron
    for (let x = 6; x < W; x += 24) {
      ctx.fillStyle = '#0c0403';
      ctx.fillRect(x, 20, 14, 12);
      ctx.fillStyle = pal.friezeAccent;
      ctx.fillRect(x + 2, 22, 10, 8);
      ctx.fillStyle = pal.friezeDetail;
      ctx.fillRect(x + 4, 24, 6, 4);
    }
  } else if (roomNum === 4) {
    // Room 4: Embedded War-Skulls & Spiked Iron Medallions
    for (let x = 16; x < W; x += 48) {
      ctx.fillStyle = pal.friezeAccent;
      ctx.beginPath();
      ctx.arc(x, 25, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.mortar;
      ctx.fillRect(x - 3.5, 24, 2.2, 2.2);
      ctx.fillRect(x + 1.3, 24, 2.2, 2.2);
      // Flanking red banners
      ctx.fillStyle = pal.friezeDetail;
      ctx.fillRect(x + 16, 19, 16, 14);
      ctx.fillStyle = pal.mortar;
      ctx.fillRect(x + 22, 21, 4, 10);
    }
  } else {
    // Room 5: Seven-Clan Golden Horned Medallions & Ember Runes
    for (let x = 24; x < W; x += 48) {
      ctx.strokeStyle = pal.friezeAccent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(x, 26, 7, 0.25, Math.PI - 0.25, true);
      ctx.stroke();
      ctx.fillStyle = pal.friezeDetail;
      ctx.beginPath();
      ctx.arc(x, 27, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 4. Staggered Cyclopean Stone / Canyon Strata / Forged Basalt Courses (y=37..192)
  const rowH = roomNum === 2 ? 22 : 26;
  const blockW = roomNum === 2 ? 64 : 48;
  for (let row = 0, by = 37; by < H; row++, by += rowH) {
    const offset = (row % 2) * (blockW * 0.5);
    const depthShade = Math.min(0.45, ((by - 37) / (H - 37)) * 0.42);
    for (let bx = -offset; bx < W; bx += blockW) {
      const rnd = hashSeed(bx, by, roomNum * 13);
      ctx.fillStyle = rnd > 0.62 ? pal.stoneLight : rnd < 0.3 ? pal.stoneDark : pal.stoneBase;
      ctx.fillRect(bx + 2, by + 2, blockW - 3, rowH - 3);
      // Top-left bevel highlight
      ctx.fillStyle = 'rgba(255, 232, 200, 0.09)';
      ctx.fillRect(bx + 2, by + 2, blockW - 4, 2.5);
      ctx.fillRect(bx + 2, by + 2, 2.5, rowH - 4);
      // Bottom-right shadow bevel
      ctx.fillStyle = `rgba(10, 3, 2, ${0.28 + depthShade})`;
      ctx.fillRect(bx + 2, by + rowH - 3, blockW - 3, 3);
      ctx.fillRect(bx + blockW - 3, by + 2, 3, rowH - 3);
      // Mortar seam
      ctx.fillStyle = pal.mortar;
      ctx.fillRect(bx, by, blockW, 2);
      ctx.fillRect(bx, by, 2, rowH);

      // Room-specific embedded fossil / crack / glowing slag details
      if (roomNum === 3 && rnd > 0.66) {
        // Molten slag glow seeping through basalt mortar!
        ctx.fillStyle = pal.veinColor;
        ctx.fillRect(bx + 4, by, blockW - 8, 2);
      } else if (roomNum === 5 && rnd > 0.7) {
        // Ember fissure in colosseum stone
        ctx.strokeStyle = pal.veinColor;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(bx + 10, by + 4);
        ctx.lineTo(bx + 22, by + 13);
        ctx.lineTo(bx + 34, by + 20);
        ctx.stroke();
      } else if (rnd > 0.8) {
        // Carved weathering fracture
        ctx.strokeStyle = 'rgba(12, 4, 3, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(bx + 14, by + 4);
        ctx.lineTo(bx + 22, by + 14);
        ctx.lineTo(bx + 18, by + 22);
        ctx.stroke();
      }
    }
  }

  // 5. Recessed Sub-Floor Architectural Niche (centered at x=96, y=72..148)
  ctx.save();
  ctx.fillStyle = 'rgba(12, 4, 3, 0.52)';
  ctx.beginPath();
  ctx.moveTo(64, 152);
  ctx.lineTo(64, 96);
  ctx.quadraticCurveTo(96, 62, 128, 96);
  ctx.lineTo(128, 152);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = pal.stoneLight;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  if (roomNum === 1 || roomNum === 4) {
    // Embedded Mammoth Ribcage / Crossed Bone Crest inside niche
    ctx.strokeStyle = 'rgba(254, 243, 199, 0.34)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(78, 138);
    ctx.quadraticCurveTo(72, 108, 94, 92);
    ctx.moveTo(114, 138);
    ctx.quadraticCurveTo(120, 108, 98, 92);
    ctx.stroke();
  } else if (roomNum === 3 || roomNum === 5) {
    // Glowing Forge Brazier / Arena Rune Core inside niche
    const g = ctx.createRadialGradient(96, 118, 4, 96, 118, 28);
    g.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
    g.addColorStop(0.55, 'rgba(249, 115, 22, 0.28)');
    g.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(66, 86, 60, 64);
  } else {
    // Carved Canyon War-Drum Emblem
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.36)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(96, 118, 16, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  return canvas;
}

function buildUndergroundTile(roomNum: number): HTMLCanvasElement {
  const W = 144;
  const H = 144;
  const [canvas, ctx] = makeTileCanvas(W, H);
  const pal = STAGE_PALETTES[roomNum] ?? STAGE_PALETTES[1];

  // Deep cavernous red-earth & timber-shored den floor
  ctx.fillStyle = '#190b09';
  ctx.fillRect(0, 0, W, H);
  // Top beaten-earth & bone-plank tread
  ctx.fillStyle = pal.stoneLight;
  ctx.fillRect(0, 0, W, 6);
  ctx.fillStyle = pal.friezeAccent;
  ctx.fillRect(0, 0, W, 2);
  ctx.fillStyle = '#0d0403';
  ctx.fillRect(0, 6, W, 2);

  // Rough cavern boulders & subterranean timber shoring struts
  for (let row = 0, by = 8; by < H; row++, by += 24) {
    const off = (row % 2) * 18;
    for (let bx = -off; bx < W; bx += 36) {
      const rnd = hashSeed(bx, by, roomNum * 29 + 5);
      ctx.fillStyle = rnd > 0.65 ? '#311712' : rnd < 0.3 ? '#140806' : '#23100d';
      ctx.fillRect(bx + 2, by + 2, 32, 20);
      ctx.fillStyle = '#0b0302';
      ctx.fillRect(bx, by, 36, 2);
      ctx.fillRect(bx, by, 2, 24);
      if (rnd > 0.78) {
        // Embedded bone rib / forge ember mineral glint
        ctx.fillStyle = pal.veinColor;
        ctx.fillRect(bx + 8, by + 9, 16, 3);
      }
    }
  }
  // Subterranean timber shoring post & cross-beam
  ctx.fillStyle = '#3b1a0d';
  ctx.fillRect(62, 8, 16, H - 8);
  ctx.fillStyle = '#120604';
  ctx.fillRect(62, 8, 2, H - 8);
  ctx.fillRect(76, 8, 2, H - 8);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(60, 44, 20, 5);
  ctx.fillRect(60, 98, 20, 5);

  return canvas;
}

function buildPalisadeTile(roomNum: number): HTMLCanvasElement {
  const W = 96;
  const H = 128;
  const [canvas, ctx] = makeTileCanvas(W, H);
  const pal = STAGE_PALETTES[roomNum] ?? STAGE_PALETTES[1];

  ctx.fillStyle = '#240f0a';
  ctx.fillRect(0, 0, W, H);
  // Vertical sharpened rough-hewn timber logs
  for (let x = 0; x < W; x += 24) {
    ctx.fillStyle = x % 48 === 0 ? '#4a1f12' : '#3a170e';
    ctx.fillRect(x + 2, 0, 20, H);
    ctx.fillStyle = 'rgba(254, 243, 199, 0.1)';
    ctx.fillRect(x + 4, 0, 4, H);
    ctx.fillStyle = '#120503';
    ctx.fillRect(x, 0, 2, H);
    ctx.fillRect(x + 22, 0, 2, H);
  }
  // Heavy riveted bronze-iron binding straps & red clan war-paint band
  for (const sy of [22, 74, 110]) {
    ctx.fillStyle = '#1b0b08';
    ctx.fillRect(0, sy, W, 11);
    ctx.fillStyle = pal.friezeDetail;
    ctx.fillRect(0, sy + 2, W, 3);
    ctx.fillStyle = pal.friezeAccent;
    for (let rx = 8; rx < W; rx += 24) {
      ctx.fillRect(rx, sy + 5, 5, 4);
    }
  }
  return canvas;
}

function getIronhornTilePack(roomNum: number): IronhornTilePack {
  const key = Math.max(1, Math.min(5, roomNum));
  let pack = tilePackCache.get(key);
  if (!pack) {
    pack = {
      ground: buildGroundTile(key, false),
      bossGround: buildGroundTile(key, true),
      underground: buildUndergroundTile(key),
      palisade: buildPalisadeTile(key),
    };
    tilePackCache.set(key, pack);
  }
  return pack;
}

function drawTiledTexture(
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
  // Anchor horizontally to world grid for seamless continuity across split floor blocks,
  // and vertically to platform top y so the carved surface frieze always sits cleanly at top!
  const startX = Math.floor(x / tw) * tw;
  for (let dy = y; dy < y + h; dy += th) {
    for (let dx = startX; dx < x + w; dx += tw) {
      ctx.drawImage(tile, dx, dy);
    }
  }
  ctx.restore();
}

function drawCrumbleFractures(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isShaking: boolean
): void {
  ctx.save();
  ctx.strokeStyle = isShaking ? '#fde047' : 'rgba(254, 215, 170, 0.55)';
  ctx.lineWidth = isShaking ? 2.2 : 1.4;
  for (let cx = x + 28; cx < x + w - 20; cx += 44) {
    ctx.beginPath();
    ctx.moveTo(cx, y + 2);
    ctx.lineTo(cx - 5, y + h * 0.5);
    ctx.lineTo(cx + 4, y + h - 2);
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================================
// MAIN IRONHORN BLOODLANDS PLATFORM TILE RENDERER
// ============================================================================
export function drawIronhornPlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  roomNum: number
): boolean {
  const { w, h, style } = p;
  const rNum = Math.max(1, Math.min(5, roomNum));
  const pal = STAGE_PALETTES[rNum] ?? STAGE_PALETTES[1];
  const pack = getIronhornTilePack(rNum);

  // 1. MAMMOTH-HIDE WAR-DRUM LAUNCHER
  if (style === 'ironhorn_war_drum') {
    // Sculpted bronze kettle drum base + curved ivory tusk side-brackets
    ctx.fillStyle = '#3b1507';
    ctx.fillRect(x + 4, y + 5, w - 8, h - 5);
    ctx.fillStyle = '#1c0904';
    ctx.fillRect(x + 2, y + h - 4, w - 4, 4);

    // Stretched mammoth-hide drumhead with vibrating bass bounce!
    const vibe = Math.sin(time * 9 + x * 0.04) * 0.9;
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(x + 3, y + vibe, w - 6, 6);
    // Crimson Bloodclan sun-ring war-paint across drumhead
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x + w * 0.22, y + 1 + vibe, w * 0.56, 3.5);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x + w * 0.42, y + 1.5 + vibe, w * 0.16, 2.5);

    // Bronze side-collars & curved mini-tusks framing the drum
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x, y + 2, 6, h - 2);
    ctx.fillRect(x + w - 6, y + 2, 6, h - 2);
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 2, y + h - 3);
    ctx.quadraticCurveTo(x - 7, y + 4, x + 2, y - 4);
    ctx.moveTo(x + w - 2, y + h - 3);
    ctx.quadraticCurveTo(x + w + 7, y + 4, x + w - 2, y - 4);
    ctx.stroke();

    // Laced rawhide tension cords
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let rx = x + 8; rx < x + w - 12; rx += 12) {
      ctx.moveTo(rx, y + 6);
      ctx.lineTo(rx + 6, y + h - 4);
      ctx.lineTo(rx + 12, y + 6);
    }
    ctx.stroke();

    // Animated rising sonic launch rings & fiery chevrons!
    ctx.save();
    const cycle = (time * 2.5) % 1;
    const cx = x + w * 0.5;
    for (let i = 0; i < 3; i++) {
      const f = (cycle + i * 0.33) % 1;
      const by = y - 7 - f * 52;
      const alpha = (1 - f) * 0.82;
      ctx.strokeStyle = i % 2 === 0 ? `rgba(249, 115, 22, ${alpha})` : `rgba(253, 224, 71, ${alpha})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 13, by + 5);
      ctx.lineTo(cx, by - 3);
      ctx.lineTo(cx + 13, by + 5);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // 2. BLAZING EMBER-DRAFT CONVEYOR DECK
  if (style === 'ironhorn_ember_draft') {
    const dir = p.conveyorDir ?? 1;
    // Forged dark-iron hearth box with glowing molten ember core underneath
    ctx.fillStyle = '#1c0805';
    ctx.fillRect(x, y, w, h);
    const coalGlow = 0.65 + Math.sin(time * 7 + x * 0.03) * 0.2;
    ctx.fillStyle = `rgba(180, 40, 12, ${coalGlow})`;
    ctx.fillRect(x + 4, y + 4, w - 8, Math.max(4, h - 8));
    // Glowing top blast-rail & bronze side rivets
    ctx.fillStyle = '#f97316';
    ctx.fillRect(x, y, w, 3.5);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(x + 2, y, w - 4, 1.5);
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(x, y + h - 3.5, w, 3.5);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x, y, 6, h);
    ctx.fillRect(x + w - 6, y, 6, h);

    // Crisp animated directional ember-wind chevrons
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 6, y + 3, Math.max(0, w - 12), Math.max(2, h - 6));
    ctx.clip();
    const spacing = 28;
    const shift = ((time * 145 * dir) % spacing + spacing) % spacing;
    ctx.strokeStyle = dir > 0 ? '#fde047' : '#fb923c';
    ctx.lineWidth = 2.4;
    const midY = y + h * 0.52;
    for (let cx = x - spacing + shift; cx < x + w + spacing; cx += spacing) {
      ctx.beginPath();
      ctx.moveTo(cx - dir * 7.5, midY - 4.8);
      ctx.lineTo(cx + dir * 5.5, midY);
      ctx.lineTo(cx - dir * 7.5, midY + 4.8);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // 3. MAMMOTH-TUSK WAR-RAMPART PLATFORM
  if (style === 'ironhorn_tusk_rampart') {
    // Iron-clad heavy war-timber deck with crimson banner overhang & ivory tusk studs
    ctx.fillStyle = '#2d120a';
    ctx.fillRect(x, y + 3, w, Math.max(4, h - 3));
    ctx.fillStyle = '#4a1f12';
    ctx.fillRect(x + 2, y + 5, w - 4, Math.max(3, h - 9));
    // Crimson war-paint tread + bright highlight edge
    ctx.fillStyle = isShaking ? '#fde047' : pal.topCrust;
    ctx.fillRect(x, y, w, 4.5);
    ctx.fillStyle = pal.topHighlight;
    ctx.fillRect(x, y, w, 1.6);
    ctx.fillStyle = '#140604';
    ctx.fillRect(x, y + h - 3, w, 3);

    // Riveted bronze iron-bands & ivory mammoth-tusk notches along beam
    for (let bx = x + 14; bx < x + w - 14; bx += 38) {
      // Ivory tusk tooth stud
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.moveTo(bx - 4, y + h - 3);
      ctx.lineTo(bx + 4, y + h - 3);
      ctx.lineTo(bx, y + 5);
      ctx.closePath();
      ctx.fill();
      // Forged bronze clamp band
      ctx.fillStyle = '#b45309';
      ctx.fillRect(bx + 17, y + 2, 5, h - 4);
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(bx + 18.5, y + 6, 2, 3);
    }

    // Small tattered crimson war-cloth tabs hanging beneath wider ramparts!
    if (w >= 200) {
      const flutter = Math.sin(time * 4.5 + x * 0.02) * 3;
      ctx.fillStyle = 'rgba(153, 27, 27, 0.85)';
      for (let fx = x + 36; fx < x + w - 36; fx += 88) {
        ctx.beginPath();
        ctx.moveTo(fx, y + h);
        ctx.lineTo(fx + 18, y + h);
        ctx.lineTo(fx + 15 + flutter, y + h + 13);
        ctx.lineTo(fx + 9 + flutter * 0.7, y + h + 8);
        ctx.lineTo(fx + 3 + flutter, y + h + 14);
        ctx.closePath();
        ctx.fill();
      }
    }
    if (p.crumbling) drawCrumbleFractures(ctx, x, y, w, h, isShaking);
    return true;
  }

  // 4. DROP-THROUGH WAR-GRATE HATCH (Leads into Wolf-Dens, Echo-Caves & Slave-Pits)
  if (style === 'grate') {
    ctx.fillStyle = '#180a08';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x, y, w, 3.5);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(x, y, 6, h);
    ctx.fillRect(x + w - 6, y, 6, h);
    // Forged dark-iron pit bars
    ctx.fillStyle = '#090302';
    for (let gx = x + 9; gx < x + w - 9; gx += 14) {
      ctx.fillRect(gx, y + 3.5, 7, Math.max(4, h - 6));
    }
    // Warm ember-gold downward shimmer signaling drop-through secret!
    const pulse = 0.28 + Math.sin(time * 4.2 + x * 0.02) * 0.16;
    ctx.fillStyle = `rgba(251, 191, 36, ${pulse})`;
    ctx.fillRect(x + 6, y + h - 3, w - 12, 2.5);
    return true;
  }

  // 5. CRUMBLING BONE-ROPE BRIDGE / TIMBER CATWALK / OVERHEAD RAFTER
  if (p.oneWay && (style === 'bridge' || style === 'rafter' || style === 'timber')) {
    // Sagging under-cable rope on bridges
    if (style === 'bridge') {
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.58)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 4, y + h - 2);
      ctx.quadraticCurveTo(x + w * 0.5, y + h + 11, x + w - 4, y + h - 2);
      ctx.stroke();
    }
    // Planked rough-hewn timber slats with iron strap ties
    ctx.fillStyle = style === 'rafter' ? '#2c140c' : '#4a1f10';
    ctx.fillRect(x, y + 3, w, Math.max(4, h - 3));
    ctx.fillStyle = isShaking ? '#fde047' : style === 'bridge' ? '#c2410c' : '#9a3412';
    ctx.fillRect(x, y, w, 4.5);
    ctx.fillStyle = 'rgba(254, 243, 199, 0.28)';
    ctx.fillRect(x, y, w, 1.5);
    for (let sx = x + 16; sx < x + w - 12; sx += 30) {
      ctx.fillStyle = '#140604';
      ctx.fillRect(sx, y + 2, 2, h - 2);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(sx + 6, y + 1, 5, h - 2);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(sx + 7.5, y + 5, 2, 3);
    }
    if (p.crumbling) drawCrumbleFractures(ctx, x, y, w, h, isShaking);
    return true;
  }

  // 6. SOLID PALISADE WALL / PILLAR BLOCKS
  if (style === 'palisade' || style === 'pillar') {
    drawTiledTexture(ctx, pack.palisade, x, y, w, h);
    ctx.strokeStyle = '#120503';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    // Top spiked timber crown if exposed inside world
    if (y > 20 && w <= 120) {
      ctx.fillStyle = '#5c2412';
      for (let sx = x + 6; sx < x + w - 6; sx += 16) {
        ctx.beginPath();
        ctx.moveTo(sx - 5, y);
        ctx.lineTo(sx, y - 12);
        ctx.lineTo(sx + 5, y);
        ctx.closePath();
        ctx.fill();
      }
    }
    return true;
  }

  // 7. SUBTERRANEAN WOLF-DEN / ECHO-CAVE / GLADIATOR PIT FLOOR
  if (style === 'underground') {
    drawTiledTexture(ctx, pack.underground, x, y, w, h);
    return true;
  }

  // 8. SOLID WAR-TIMBER DECKS (Non-one-way main camp floors / furnace bridges)
  if (style === 'timber') {
    drawTiledTexture(ctx, pack.palisade, x, y, w, h);
    ctx.fillStyle = pal.topCrust;
    ctx.fillRect(x, y, w, 6);
    ctx.fillStyle = pal.topHighlight;
    ctx.fillRect(x, y, w, 2);
    ctx.fillStyle = '#140604';
    ctx.fillRect(x, y + 6, w, 2.5);
    return true;
  }

  // 9. MAIN PER-STAGE STONE & BOSS ARENA FLOORS (stone / boss_floor / default)
  const isBoss = style === 'boss_floor';
  drawTiledTexture(ctx, isBoss ? pack.bossGround : pack.ground, x, y, w, h);

  // Crisp left & right cliffside rock edges so chasm drops read sharply!
  ctx.fillStyle = 'rgba(12, 4, 3, 0.72)';
  ctx.fillRect(x, y, 4, h);
  ctx.fillRect(x + w - 4, y, 4, h);
  ctx.fillStyle = 'rgba(254, 243, 199, 0.14)';
  ctx.fillRect(x + 4, y + 2, 2, Math.min(80, h - 4));
  return true;
}

// ============================================================================
// BESPOKE IRONHORN BLOODLANDS PLATFORM SUPPORTS (Per-Stage Structural Trusses)
// ============================================================================
export function drawIronhornPlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  roomNum: number
): void {
  const rNum = Math.max(1, Math.min(5, roomNum));

  // Overhead forge rafters & skyway walkways hang from heavy forged iron chains!
  if (p.style === 'rafter' || (rNum === 3 && p.y < 600)) {
    const anchorY = 0;
    const xs = p.w >= 320 ? [leftColX, p.x + p.w * 0.5, rightColX] : [leftColX, rightColX];
    for (const cx of xs) {
      ctx.strokeStyle = '#1a0a07';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx, anchorY);
      ctx.lineTo(cx, p.y);
      ctx.stroke();

      ctx.strokeStyle = rNum === 3 ? '#c2410c' : '#78350f';
      ctx.lineWidth = 2;
      for (let ly = anchorY + 6; ly < p.y - 4; ly += 12) {
        ctx.strokeRect(cx - 2.5, ly, 5, 8);
      }
      ctx.fillStyle = '#d97706';
      ctx.fillRect(cx - 7, p.y - 5, 14, 6);
    }
    return;
  }

  // Timber & Ironhorn War-Stilts with Curved Ivory Tusk Knee-Braces!
  const postDark = rNum === 3 ? '#1e100d' : rNum === 4 ? '#2b0d12' : '#33150b';
  const postHi = rNum === 3 ? '#432018' : rNum === 4 ? '#521a20' : '#5c2814';
  const strap = rNum === 5 ? '#fbbf24' : '#b45309';

  ctx.fillStyle = postDark;
  ctx.fillRect(leftColX - 6, topUnderY, 12, Math.max(0, bottomL - topUnderY));
  ctx.fillRect(rightColX - 6, topUnderY, 12, Math.max(0, bottomR - topUnderY));
  ctx.fillStyle = postHi;
  ctx.fillRect(leftColX - 3, topUnderY, 4, Math.max(0, bottomL - topUnderY));
  ctx.fillRect(rightColX - 3, topUnderY, 4, Math.max(0, bottomR - topUnderY));

  // Center timber post for wide ramparts
  if (p.w >= 260) {
    const midX = p.x + p.w * 0.5;
    const bottomM = Math.min(bottomL, bottomR);
    ctx.fillStyle = postDark;
    ctx.fillRect(midX - 5, topUnderY, 10, Math.max(0, bottomM - topUnderY));
    ctx.fillStyle = strap;
    ctx.fillRect(midX - 8, topUnderY, 16, 6);
  }

  // Riveted bronze-iron collars at top of each post
  ctx.fillStyle = strap;
  ctx.fillRect(leftColX - 10, topUnderY, 20, 6);
  ctx.fillRect(rightColX - 10, topUnderY, 20, 6);

  // Curved Ivory Mammoth-Tusk Under-Brackets supporting the platform corners!
  ctx.strokeStyle = 'rgba(254, 243, 199, 0.65)';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(leftColX + 2, topUnderY + 32);
  ctx.quadraticCurveTo(leftColX + 12, topUnderY + 14, leftColX + 30, topUnderY + 2);
  ctx.moveTo(rightColX - 2, topUnderY + 32);
  ctx.quadraticCurveTo(rightColX - 12, topUnderY + 14, rightColX - 30, topUnderY + 2);
  ctx.stroke();

  // X-cross timber bracing between columns on tall scaffolding
  const spanH = Math.min(bottomL, bottomR) - topUnderY;
  if (spanH >= 75 && rightColX - leftColX <= 360) {
    const braceH = Math.min(130, spanH - 12);
    ctx.strokeStyle = 'rgba(92, 40, 20, 0.72)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(leftColX + 4, topUnderY + 12);
    ctx.lineTo(rightColX - 4, topUnderY + braceH);
    ctx.moveTo(rightColX - 4, topUnderY + 12);
    ctx.lineTo(leftColX + 4, topUnderY + braceH);
    ctx.stroke();
  }
}

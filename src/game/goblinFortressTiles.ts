import { Platform } from './types';

// ============================================================================
// GOBLIN IRON-SPIKE FORTRESS — BESPOKE SCRAP-IRON, CHARRED TIMBER,
// HANGING PRISON CAGE, WARREN BURROW & OLD-GOD MAW TILE SYSTEM
// Completely distinct from Nocturne Castle, Ironhorn, and Dwarven Mines!
// ============================================================================

interface GoblinStagePalette {
  timberBase: string;
  timberLight: string;
  timberDark: string;
  ironBase: string;
  ironRust: string;
  ironHighlight: string;
  dirtBase: string;
  dirtDark: string;
  dirtSpeck: string;
  accent: string;
  sludge: string;
  sludgeGlow: string;
  cloth: string;
  bone: string;
  mawStone: string;
  mawVein: string;
}

const GOBLIN_PALETTES: Record<number, GoblinStagePalette> = {
  // Stage 1: Storm-Ash Iron-Spike Gatehouse — Charred Oak, Forge-Orange Rust & War-Red
  1: {
    timberBase: '#332419',
    timberLight: '#543c29',
    timberDark: '#1b120c',
    ironBase: '#2d3138',
    ironRust: '#7c3416',
    ironHighlight: '#9ca3af',
    dirtBase: '#261e17',
    dirtDark: '#130e0a',
    dirtSpeck: '#524030',
    accent: '#f97316',
    sludge: '#3f2e18',
    sludgeGlow: '#fb923c',
    cloth: '#991b1b',
    bone: '#d6ccb8',
    mawStone: '#211815',
    mawVein: '#ea580c',
  },
  // Stage 2: Slaughter-Halls & Smokestack Foundries — Soot-Black Iron, Blood-Rust & Ember Orange
  2: {
    timberBase: '#2d1c15',
    timberLight: '#4f3023',
    timberDark: '#160d09',
    ironBase: '#272426',
    ironRust: '#8a2b17',
    ironHighlight: '#a8a29e',
    dirtBase: '#211814',
    dirtDark: '#100b09',
    dirtSpeck: '#5c3d2e',
    accent: '#ef4444',
    sludge: '#4a1b12',
    sludgeGlow: '#f97316',
    cloth: '#7f1d1d',
    bone: '#e2d8c5',
    mawStone: '#1e1312',
    mawVein: '#dc2626',
  },
  // Stage 3: Soot-Barracks & Flesh-Kennels — Bile-Green Oil-Murk, Rotten Planks & Mossy Iron
  3: {
    timberBase: '#24291d',
    timberLight: '#3c4530',
    timberDark: '#11140e',
    ironBase: '#252c28',
    ironRust: '#4d5d2b',
    ironHighlight: '#86efac',
    dirtBase: '#1b2219',
    dirtDark: '#0d120c',
    dirtSpeck: '#3f5236',
    accent: '#84cc16',
    sludge: '#1e3a1e',
    sludgeGlow: '#a3e635',
    cloth: '#3f6212',
    bone: '#d4dec7',
    mawStone: '#151c16',
    mawVein: '#65a30d',
  },
  // Stage 4: Hanging Prisons & Captive Vaults — Cold Dungeon Slate-Iron, Blood Rust & Gibbet Chains
  4: {
    timberBase: '#252830',
    timberLight: '#3f4554',
    timberDark: '#12141a',
    ironBase: '#222834',
    ironRust: '#6b2727',
    ironHighlight: '#94a3b8',
    dirtBase: '#1c1e26',
    dirtDark: '#0e1015',
    dirtSpeck: '#3b4252',
    accent: '#e11d48',
    sludge: '#291a24',
    sludgeGlow: '#fb7185',
    cloth: '#881337',
    bone: '#cbd5e1',
    mawStone: '#15161e',
    mawVein: '#be123c',
  },
  // Stage 5: The Old God's Ritual Sanctum — Abyssal Black Obsidian, Flesh-Crimson Runes & Bone
  5: {
    timberBase: '#221318',
    timberLight: '#3e202b',
    timberDark: '#0e070a',
    ironBase: '#1f161b',
    ironRust: '#7f1d1d',
    ironHighlight: '#fda4af',
    dirtBase: '#180d12',
    dirtDark: '#090407',
    dirtSpeck: '#4c1d2a',
    accent: '#ff1e42',
    sludge: '#450a14',
    sludgeGlow: '#ff3b5c',
    cloth: '#991b1b',
    bone: '#f1e5d6',
    mawStone: '#12080d',
    mawVein: '#ef4444',
  },
};

interface GoblinTilePack {
  spikeLog: HTMLCanvasElement;
  burrowDirt: HTMLCanvasElement;
  mawStone: HTMLCanvasElement;
}

const tileCache = new Map<number, GoblinTilePack>();

function getPalette(stageNum: number): GoblinStagePalette {
  const s = Math.max(1, Math.min(5, Math.round(stageNum || 1)));
  return GOBLIN_PALETTES[s] ?? GOBLIN_PALETTES[1];
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function getGoblinTilePack(stageNum: number): GoblinTilePack {
  const s = Math.max(1, Math.min(5, Math.round(stageNum || 1)));
  const hit = tileCache.get(s);
  if (hit) return hit;

  const pal = getPalette(s);

  // 1. Charred Log & Scrap-Iron Banded Palisade Masonry (128x96)
  const [spikeLog, lctx] = makeCanvas(128, 96);
  lctx.fillStyle = pal.timberDark;
  lctx.fillRect(0, 0, 128, 96);
  // Vertical rough-hewn timber palisade posts
  for (let lx = 0; lx < 128; lx += 16) {
    const g = lctx.createLinearGradient(lx, 0, lx + 16, 0);
    g.addColorStop(0, pal.timberDark);
    g.addColorStop(0.35, (lx / 16) % 2 === 0 ? pal.timberLight : pal.timberBase);
    g.addColorStop(0.8, pal.timberBase);
    g.addColorStop(1, '#090605');
    lctx.fillStyle = g;
    lctx.fillRect(lx, 0, 15, 96);
    // Rough wood-grain gouges
    lctx.strokeStyle = 'rgba(0,0,0,0.34)';
    lctx.lineWidth = 1;
    lctx.beginPath();
    lctx.moveTo(lx + 5, (lx * 3) % 24);
    lctx.lineTo(lx + 4, 96);
    lctx.stroke();
  }
  // Horizontal riveted rusted scrap-iron cross-straps
  for (const by of [18, 66]) {
    lctx.fillStyle = pal.ironBase;
    lctx.fillRect(0, by, 128, 12);
    lctx.fillStyle = pal.ironRust;
    lctx.globalAlpha = 0.55;
    lctx.fillRect(0, by + 6, 128, 5);
    lctx.globalAlpha = 1;
    lctx.strokeStyle = '#09090b';
    lctx.lineWidth = 1.4;
    lctx.strokeRect(0, by, 128, 12);
    // Chunky square iron rivets
    lctx.fillStyle = pal.ironHighlight;
    for (let rx = 8; rx < 128; rx += 24) {
      lctx.fillRect(rx, by + 4, 3.5, 3.5);
    }
  }

  // 2. Subterranean Goblin Warren Burrow Dirt & Embedded Stones/Bones (128x96)
  const [burrowDirt, dctx] = makeCanvas(128, 96);
  dctx.fillStyle = pal.dirtBase;
  dctx.fillRect(0, 0, 128, 96);
  // Stratified mud/earth bands
  dctx.fillStyle = pal.dirtDark;
  dctx.fillRect(0, 26, 128, 18);
  dctx.fillRect(0, 68, 128, 22);
  // Embedded pebbles, crooked roots & buried bones
  for (let i = 0; i < 24; i++) {
    const px = (i * 37 + s * 13) % 120;
    const py = (i * 23 + s * 19) % 88;
    dctx.fillStyle = i % 3 === 0 ? pal.dirtSpeck : pal.dirtDark;
    dctx.fillRect(px, py, 6 + (i % 5), 4 + (i % 4));
  }
  // Half-buried gnawed femur bone in warren dirt
  dctx.strokeStyle = pal.bone;
  dctx.globalAlpha = 0.42;
  dctx.lineWidth = 3;
  dctx.beginPath();
  dctx.moveTo(22, 52);
  dctx.lineTo(44, 46);
  dctx.stroke();
  // Glowing subterranean tunnel moss/fungi patch
  dctx.fillStyle = pal.sludgeGlow;
  dctx.globalAlpha = 0.25;
  dctx.beginPath();
  dctx.arc(92, 34, 5, 0, Math.PI * 2);
  dctx.arc(100, 38, 3.5, 0, Math.PI * 2);
  dctx.fill();
  dctx.globalAlpha = 1;

  // 3. Old God Flesh-Veined Ritual Obsidian (128x96 for Boss Arenas & Maw Sanctum)
  const [mawStone, mctx] = makeCanvas(128, 96);
  mctx.fillStyle = pal.mawStone;
  mctx.fillRect(0, 0, 128, 96);
  for (let r = 0; r < 4; r++) {
    const ry = r * 24;
    const off = (r % 2) * 32;
    for (let bx = -32; bx < 160; bx += 64) {
      mctx.fillStyle = (r + bx) % 3 === 0 ? '#1b1116' : pal.mawStone;
      mctx.fillRect(bx + off + 1, ry + 1, 62, 22);
      mctx.strokeStyle = '#050204';
      mctx.lineWidth = 1.6;
      mctx.strokeRect(bx + off + 0.5, ry + 0.5, 63, 23);
    }
  }
  // Jagged eldritch crimson ritual cracks
  mctx.strokeStyle = pal.mawVein;
  mctx.globalAlpha = 0.36;
  mctx.lineWidth = 1.8;
  mctx.beginPath();
  mctx.moveTo(0, 22);
  mctx.lineTo(28, 36);
  mctx.lineTo(54, 18);
  mctx.lineTo(86, 44);
  mctx.lineTo(128, 28);
  mctx.moveTo(16, 78);
  mctx.lineTo(52, 62);
  mctx.lineTo(96, 84);
  mctx.lineTo(128, 70);
  mctx.stroke();
  mctx.globalAlpha = 1;

  const pack: GoblinTilePack = { spikeLog, burrowDirt, mawStone };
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
  const sx = Math.floor(x / tw) * tw;
  const sy = Math.floor(y / th) * th;
  for (let ty = sy; ty < y + h; ty += th) {
    for (let tx = sx; tx < x + w; tx += tw) {
      ctx.drawImage(tile, tx, ty);
    }
  }
  ctx.restore();
}

export function drawGoblinPlatformTile(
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
  const pack = getGoblinTilePack(stageNum);

  // 1. GOBLIN SIEGE SPRING-CATAPULT LAUNCH PAD
  if (style === 'goblin_spring_catapult') {
    ctx.save();
    // Heavy bolted timber & iron-spike cradle base
    ctx.fillStyle = pal.timberDark;
    ctx.fillRect(x, y + 6, w, Math.max(16, h - 6));
    ctx.fillStyle = pal.ironBase;
    ctx.fillRect(x + 4, y + h - 7, w - 8, 7);

    // Coiled steel torsion springs on left & right sides
    ctx.strokeStyle = pal.ironHighlight;
    ctx.lineWidth = 2.4;
    for (const sx of [x + 14, x + w - 14]) {
      ctx.beginPath();
      ctx.moveTo(sx - 6, y + h - 4);
      ctx.lineTo(sx + 6, y + h - 9);
      ctx.lineTo(sx - 6, y + h - 14);
      ctx.lineTo(sx + 6, y + 4);
      ctx.stroke();
    }

    // War-painted crimson-and-orange launching spoon plank (bobs slightly with tension!)
    const bounce = Math.sin(time * 8.5 + x * 0.04) * 1.8;
    ctx.fillStyle = '#9a3412';
    ctx.fillRect(x + 6, y - 2 + bounce, w - 12, 8);
    ctx.fillStyle = '#fb923c';
    ctx.fillRect(x + 10, y - 2 + bounce, w - 20, 3);
    // Crude goblin white-bone upward arrow painted on plank
    const cx = x + w * 0.5;
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.moveTo(cx, y - 8 + bounce);
    ctx.lineTo(cx + 9, y + 2 + bounce);
    ctx.lineTo(cx - 9, y + 2 + bounce);
    ctx.closePath();
    ctx.fill();

    // Rising gunpowder fuse sparks above the catapult
    for (let i = 0; i < 4; i++) {
      const prog = ((time * 1.7 + i * 0.27 + x * 0.01) % 1);
      const px = cx + Math.sin(time * 6 + i * 2.1) * (w * 0.34);
      const py = y - 6 - prog * 42;
      ctx.fillStyle = i % 2 === 0 ? `rgba(251, 146, 60, ${1 - prog})` : `rgba(253, 224, 71, ${1 - prog})`;
      ctx.beginPath();
      ctx.arc(px, py, 2.8 * (1 - prog * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // 2. GREASED SUBTERRANEAN GOBLIN ORE-CHUTE / TAR-SLUICE BELT (Directional Conveyor)
  if (style === 'goblin_ore_chute') {
    const dir = p.conveyorDir ?? 1;
    ctx.save();
    // Riveted rusty iron trough
    ctx.fillStyle = pal.ironBase;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.sludge;
    ctx.fillRect(x + 4, y + 2, w - 8, Math.max(8, h - 8));

    // Animated rolling scrap-iron ore slats & slick directional chevrons
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 4, y + 1, w - 8, h - 2);
    ctx.clip();
    const shift = ((time * 116 * dir) % 30 + 30) % 30;
    ctx.strokeStyle = pal.sludgeGlow;
    ctx.lineWidth = 2.2;
    for (let cx = x - 30 + shift; cx < x + w + 30; cx += 30) {
      ctx.beginPath();
      if (dir >= 0) {
        ctx.moveTo(cx - 7, y + 4);
        ctx.lineTo(cx + 3, y + h * 0.48);
        ctx.lineTo(cx - 7, y + h - 5);
      } else {
        ctx.moveTo(cx + 7, y + 4);
        ctx.lineTo(cx - 3, y + h * 0.48);
        ctx.lineTo(cx + 7, y + h - 5);
      }
      ctx.stroke();
    }
    ctx.restore();

    // Rust end-rollers & crude iron side rivets
    ctx.fillStyle = pal.ironRust;
    ctx.fillRect(x, y, 8, h);
    ctx.fillRect(x + w - 8, y, 8, h);
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // 3. SUSPENDED RUSTY IRON PRISON-CAGE WALKWAY (Supports crumbling rope bridges!)
  if (style === 'goblin_cage_deck') {
    ctx.save();
    // Dark slatted iron grate floor
    ctx.fillStyle = '#151820';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.ironBase;
    ctx.fillRect(x, y, w, 5);
    ctx.fillRect(x, y + h - 4, w, 4);
    ctx.fillStyle = pal.ironHighlight;
    ctx.fillRect(x + 2, y, w - 4, 1.5);

    // Vertical jail-cage bars & rust streaks
    for (let bx = x + 10; bx < x + w - 8; bx += 16) {
      ctx.fillStyle = (bx / 16) % 3 === 0 ? pal.ironRust : '#475569';
      ctx.fillRect(bx, y + 4, 3, h - 7);
    }

    // Dangling rusted padlock rings under the cage deck
    ctx.strokeStyle = pal.ironRust;
    ctx.lineWidth = 1.8;
    for (let rx = x + 28; rx < x + w - 24; rx += 64) {
      ctx.beginPath();
      ctx.arc(rx, y + h + 5, 4.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (p.crumbling) {
      ctx.strokeStyle = isShaking ? '#fef08a' : 'rgba(251, 146, 60, 0.55)';
      ctx.lineWidth = isShaking ? 2 : 1.2;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
      ctx.setLineDash([]);
    }
    ctx.restore();
    return true;
  }

  // 4. TOTEM-BONE & RED-RAG WATCHTOWER PERCH (High Watchtower & Sniper Tier!)
  if (style === 'goblin_bone_scaffold') {
    ctx.save();
    // Rough-hewn dark plank deck
    ctx.fillStyle = pal.timberBase;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.timberLight;
    ctx.fillRect(x, y, w, 4);
    ctx.strokeStyle = '#090706';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

    // Jagged curved beast-rib bones bolted along underside
    ctx.strokeStyle = pal.bone;
    ctx.lineWidth = 2.6;
    for (let bx = x + 18; bx < x + w - 16; bx += 32) {
      ctx.beginPath();
      ctx.moveTo(bx - 6, y + h);
      ctx.quadraticCurveTo(bx, y + h + 11, bx + 6, y + h);
      ctx.stroke();
    }

    // Torn fluttering crimson war-rag pennants hanging from ends
    const sway = Math.sin(time * 4.2 + x * 0.03) * 4;
    ctx.fillStyle = pal.cloth;
    for (const fx of [x + 12, x + w - 22]) {
      ctx.beginPath();
      ctx.moveTo(fx, y + h);
      ctx.lineTo(fx + 12, y + h);
      ctx.lineTo(fx + 8 + sway, y + h + 22);
      ctx.lineTo(fx + 2 + sway, y + h + 15);
      ctx.closePath();
      ctx.fill();
    }

    // Miniature skull-topped iron spike finials at corners (non-blocking visual cue)
    ctx.fillStyle = pal.bone;
    for (const sx of [x + 6, x + w - 10]) {
      ctx.beginPath();
      ctx.arc(sx + 2, y - 5, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#09090b';
      ctx.fillRect(sx, y - 6, 1.5, 1.5);
      ctx.fillRect(sx + 3, y - 6, 1.5, 1.5);
      ctx.fillStyle = pal.bone;
    }
    ctx.restore();
    return true;
  }

  // 5. DRIPPING TAR-PIT GRATE BRIDGE (Slaughter-Hall & Kennel Overhangs)
  if (style === 'goblin_tar_grate') {
    ctx.save();
    ctx.fillStyle = '#181412';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.ironRust;
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = pal.sludgeGlow;
    const glow = 0.4 + Math.sin(time * 4.4 + x * 0.02) * 0.25;
    ctx.globalAlpha = glow;
    for (let gx = x + 12; gx < x + w - 12; gx += 22) {
      ctx.fillRect(gx, y + 6, 10, Math.max(4, h - 10));
    }
    ctx.globalAlpha = 1;
    // Dripping tar/bile stalactite drops underneath
    ctx.fillStyle = pal.sludge;
    for (let dx = x + 18; dx < x + w - 18; dx += 38) {
      ctx.fillRect(dx, y + h, 3, 7 + ((dx * 7) % 6));
    }
    ctx.strokeStyle = '#090706';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // 6. RAMSHACKLE SCRAP-IRON & LASHED-PLANK SIEGE SCAFFOLD (Mid/Upper Catwalks)
  if (style === 'goblin_scrap_scaffold' || style === 'timber' || style === 'rafter') {
    ctx.save();
    // Overlapping uneven scrap-wood planks + patched iron plates
    ctx.fillStyle = pal.timberBase;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.timberLight;
    ctx.fillRect(x, y, w, 4);
    // Patched riveted scrap-iron sheets nailed over planks
    for (let px = x + 16; px < x + w - 34; px += 62) {
      ctx.fillStyle = pal.ironBase;
      ctx.fillRect(px, y + 2, 26, h - 4);
      ctx.fillStyle = pal.ironRust;
      ctx.fillRect(px + 2, y + h - 6, 22, 3);
      ctx.fillStyle = pal.ironHighlight;
      ctx.fillRect(px + 3, y + 4, 2.5, 2.5);
      ctx.fillRect(px + 20, y + 4, 2.5, 2.5);
    }
    // Hemp rope lashings wrapping ends
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 2.2;
    for (const rx of [x + 8, x + w - 10]) {
      ctx.beginPath();
      ctx.moveTo(rx - 3, y);
      ctx.lineTo(rx + 3, y + h);
      ctx.moveTo(rx + 3, y);
      ctx.lineTo(rx - 3, y + h);
      ctx.stroke();
    }
    ctx.strokeStyle = '#090706';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // 7. SUBTERRANEAN GOBLIN WARREN BURROW DIRT & TIMBER-SHORED FLOOR
  if (style === 'goblin_burrow_dirt' || style === 'underground') {
    ctx.save();
    fillTiled(ctx, pack.burrowDirt, x, y, w, h);
    // Packed muddy top rim with crude wooden duckboard planks!
    ctx.fillStyle = pal.timberBase;
    ctx.fillRect(x, y, w, 7);
    ctx.fillStyle = pal.timberLight;
    ctx.fillRect(x, y, w, 2.5);
    ctx.strokeStyle = '#0a0705';
    ctx.lineWidth = 1.6;
    for (let px = x + 28; px < x + w - 12; px += 32) {
      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px, y + 7);
      ctx.stroke();
    }
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // 8. OLD GOD FLESH-VEINED RITUAL MAW ALTAR (Boss Arenas & Stage 5 Sanctum)
  if (style === 'goblin_maw_altar' || style === 'boss_floor') {
    ctx.save();
    fillTiled(ctx, pack.mawStone, x, y, w, h);
    // Jagged iron-tooth ritual molding along top edge
    ctx.fillStyle = '#14080c';
    ctx.fillRect(x, y, w, 13);
    ctx.fillStyle = pal.mawVein;
    ctx.fillRect(x, y, w, 3.5);
    const pulse = 0.55 + Math.sin(time * 3.6) * 0.25;
    ctx.fillStyle = pal.accent;
    ctx.globalAlpha = pulse;
    for (let tx = x + 16; tx < x + w - 14; tx += 30) {
      ctx.beginPath();
      ctx.moveTo(tx - 6, y + 12);
      ctx.lineTo(tx, y + 4);
      ctx.lineTo(tx + 6, y + 12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#050204';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
    return true;
  }

  // 9. HEAVY IRON-SPIKED LOG PALISADE & FORTRESS WALLS (Main Ground & Bastions)
  if (style === 'goblin_spike_wall' || style === 'palisade' || style === 'stone' || !style) {
    ctx.save();
    fillTiled(ctx, pack.spikeLog, x, y, w, h);
    // Heavy hammered scrap-iron top walking deck
    ctx.fillStyle = pal.ironBase;
    ctx.fillRect(x, y, w, 8);
    ctx.fillStyle = pal.ironHighlight;
    ctx.globalAlpha = 0.45;
    ctx.fillRect(x + 2, y, w - 4, 2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.ironRust;
    ctx.fillRect(x, y + 8, w, 4);

    // Signature downward-pointing forged iron siege teeth along frieze (if tall enough)
    if (h >= 34 && w >= 64) {
      ctx.fillStyle = '#475569';
      for (let sx = x + 18; sx < x + w - 14; sx += 34) {
        ctx.beginPath();
        ctx.moveTo(sx - 5, y + 12);
        ctx.lineTo(sx, y + 23);
        ctx.lineTo(sx + 5, y + 12);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.strokeStyle = '#070606';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
    return true;
  }

  return false;
}

// ============================================================================
// 3-LAYER CONTEXT-AWARE GOBLIN FORTRESS SUPPORTS (Top / Mid / Underground)
// ============================================================================
export function drawGoblinPlatformSupport(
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
  if (p.style === 'goblin_spring_catapult' || p.style === 'grate') {
    return;
  }

  const pal = getPalette(stageNum);
  const isUpperStratum = p.y < floorY - 360;
  const isUnderground = p.y >= floorY + 24;

  ctx.save();

  if (isUpperStratum) {
    // TOP STRATA: Heavy rusted iron gallows chains & hoist ropes rising into smoky fortress roof!
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.lineWidth = 2.8;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(leftColX, p.y);
    ctx.lineTo(leftColX, Math.max(0, p.y - 380));
    if (rightColX - leftColX > 50) {
      ctx.moveTo(rightColX, p.y);
      ctx.lineTo(rightColX, Math.max(0, p.y - 380));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Hanging spiked iron chain counterweight beneath midpoint
    if (p.w >= 130) {
      const mx = p.x + p.w * 0.5;
      ctx.strokeStyle = pal.ironRust;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mx, topUnderY);
      ctx.lineTo(mx, topUnderY + 24);
      ctx.stroke();
      ctx.fillStyle = pal.ironBase;
      ctx.beginPath();
      ctx.moveTo(mx - 8, topUnderY + 20);
      ctx.lineTo(mx, topUnderY + 34);
      ctx.lineTo(mx + 8, topUnderY + 20);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (isUnderground) {
    // BOTTOM STRATA: Rough-hewn timber mine-pit shoring beams & angled braces!
    const hL = Math.min(260, Math.max(0, bottomL - topUnderY));
    const hR = Math.min(260, Math.max(0, bottomR - topUnderY));
    ctx.fillStyle = pal.timberDark;
    if (hL > 10) {
      ctx.fillRect(leftColX - 6, topUnderY, 12, hL);
      ctx.fillStyle = pal.timberLight;
      ctx.fillRect(leftColX - 5, topUnderY, 3, hL);
      ctx.fillStyle = pal.timberDark;
    }
    if (hR > 10 && rightColX - leftColX > 44) {
      ctx.fillRect(rightColX - 6, topUnderY, 12, hR);
      ctx.fillStyle = pal.timberLight;
      ctx.fillRect(rightColX - 5, topUnderY, 3, hR);
      ctx.fillStyle = pal.timberDark;
    }
    if (rightColX - leftColX > 56) {
      // Angled timber tunnel mine-shoring knees
      ctx.strokeStyle = pal.timberLight;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(leftColX + 4, topUnderY + 28);
      ctx.lineTo(leftColX + 30, topUnderY + 2);
      ctx.moveTo(rightColX - 4, topUnderY + 28);
      ctx.lineTo(rightColX - 30, topUnderY + 2);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // MID STRATA: Diagonal X-braced timber siege-scaffold struts with rusty iron straps!
  const hL = Math.min(310, Math.max(0, bottomL - topUnderY));
  const hR = Math.min(310, Math.max(0, bottomR - topUnderY));
  ctx.fillStyle = pal.timberBase;
  if (hL > 12) {
    ctx.fillRect(leftColX - 5, topUnderY, 10, hL);
  }
  if (hR > 12 && rightColX - leftColX > 46) {
    ctx.fillRect(rightColX - 5, topUnderY, 10, hR);
  }
  if (rightColX - leftColX > 56 && hL > 38 && hR > 38) {
    const braceH = Math.min(105, Math.min(hL, hR) - 6);
    ctx.strokeStyle = 'rgba(84, 60, 41, 0.72)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(leftColX, topUnderY + 6);
    ctx.lineTo(rightColX, topUnderY + braceH);
    ctx.moveTo(rightColX, topUnderY + 6);
    ctx.lineTo(leftColX, topUnderY + braceH);
    ctx.stroke();
  }
  ctx.restore();
}

import { Platform } from './types';

interface NecropolisPalette {
  stoneDark: string;
  stoneMid: string;
  stoneLight: string;
  stoneCap: string;
  mortar: string;
  moss: string;
  bone: string;
  boneShade: string;
  iron: string;
  ironHi: string;
  glow: string;
  glowSoft: string;
  styxDeep: string;
  styxMid: string;
  styxBright: string;
  gold: string;
}

const NECRO_PALETTES: NecropolisPalette[] = [
  // Stage 1: Moonlit Graveyard & Tomb Rows (Cyan-Slate)
  {
    stoneDark: '#101822',
    stoneMid: '#1d2b3a',
    stoneLight: '#334a60',
    stoneCap: '#597a96',
    mortar: '#090e14',
    moss: '#2d5a4c',
    bone: '#d9d4c5',
    boneShade: '#8c8678',
    iron: '#242f3d',
    ironHi: '#6b829c',
    glow: '#38bdf8',
    glowSoft: 'rgba(56, 189, 248, 0.28)',
    styxDeep: '#092433',
    styxMid: '#0e526e',
    styxBright: '#7dd3fc',
    gold: '#94a3b8',
  },
  // Stage 2: Slumbering Tombs & Wailing Belfry (Twilight Amethyst)
  {
    stoneDark: '#161124',
    stoneMid: '#261e3d',
    stoneLight: '#433566',
    stoneCap: '#6c5a99',
    mortar: '#0d0917',
    moss: '#3d335c',
    bone: '#e2d9e8',
    boneShade: '#8e809e',
    iron: '#2b243d',
    ironHi: '#8a7ab3',
    glow: '#a78bfa',
    glowSoft: 'rgba(167, 139, 250, 0.30)',
    styxDeep: '#1d1138',
    styxMid: '#4c2d8a',
    styxBright: '#ddd6fe',
    gold: '#b89b6a',
  },
  // Stage 3: Sunken Catacombs & Cultist Offerings (Styx Teal-Jade)
  {
    stoneDark: '#0c1a1d',
    stoneMid: '#172e33',
    stoneLight: '#284d54',
    stoneCap: '#447e87',
    mortar: '#061012',
    moss: '#1f5951',
    bone: '#d6dfd9',
    boneShade: '#7a8e88',
    iron: '#1e3033',
    ironHi: '#5f8b91',
    glow: '#2dd4bf',
    glowSoft: 'rgba(45, 212, 191, 0.32)',
    styxDeep: '#062626',
    styxMid: '#0f6660',
    styxBright: '#99f6e4',
    gold: '#5eead4',
  },
  // Stage 4: Mausoleum of the Ancient Slumber (Royal Violet-Gold)
  {
    stoneDark: '#1a0f26',
    stoneMid: '#2c1b40',
    stoneLight: '#4b2f6b',
    stoneCap: '#7c52a8',
    mortar: '#10071a',
    moss: '#462c63',
    bone: '#ebe3d5',
    boneShade: '#96887a',
    iron: '#2f2042',
    ironHi: '#9b7bc2',
    glow: '#c084fc',
    glowSoft: 'rgba(192, 132, 252, 0.32)',
    styxDeep: '#210e3b',
    styxMid: '#5b21b6',
    styxBright: '#e9d5ff',
    gold: '#d4a653',
  },
  // Stage 5: Altar of the Arch-Lich Vespera (Phylactery Teal & Abyssal Violet)
  {
    stoneDark: '#140b24',
    stoneMid: '#23143d',
    stoneLight: '#3f246b',
    stoneCap: '#7244ad',
    mortar: '#0b0514',
    moss: '#194d4c',
    bone: '#e6eff0',
    boneShade: '#8899a1',
    iron: '#261b3d',
    ironHi: '#7e6ca8',
    glow: '#5eead4',
    glowSoft: 'rgba(94, 234, 212, 0.36)',
    styxDeep: '#0c2733',
    styxMid: '#147a75',
    styxBright: '#99f6e4',
    gold: '#c084fc',
  },
];

export function getNecroPalette(roomNum: number): NecropolisPalette {
  const idx = Math.max(0, Math.min(NECRO_PALETTES.length - 1, Math.round(roomNum) - 1));
  return NECRO_PALETTES[idx];
}

function drawMiniSkull(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  bone: string,
  shade: string
): void {
  ctx.fillStyle = bone;
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.15, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(cx - r * 0.55, cy + r * 0.35, r * 1.1, r * 0.65);
  ctx.fillStyle = shade;
  ctx.fillRect(cx - r * 0.55, cy + r * 0.8, r * 1.1, r * 0.25);
  // Eye sockets
  ctx.fillStyle = '#0a0b10';
  ctx.fillRect(cx - r * 0.52, cy - r * 0.2, r * 0.34, r * 0.34);
  ctx.fillRect(cx + r * 0.18, cy - r * 0.2, r * 0.34, r * 0.34);
}

/**
 * Bespoke Weeping Necropolis platform tiles.
 * Returns `false` for legacy specialized styles (`necro_soul_geyser`, `necro_miasma_bog`,
 * `necro_bone_bridge`, `necro_bell_platform`, `grate`) so their existing custom draw paths run.
 */
export function drawNecropolisPlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  roomNum: number
): boolean {
  const { w, h, style } = p;

  // Preserve existing bespoke Necropolis mechanics & secret drop-grates
  if (
    style === 'grate' ||
    style === 'necro_soul_geyser' ||
    style === 'necro_miasma_bog' ||
    style === 'necro_bone_bridge' ||
    style === 'necro_bell_platform'
  ) {
    return false;
  }

  const pal = getNecroPalette(roomNum);
  const pulse = 0.62 + Math.sin(time * 3.1 + x * 0.015) * 0.32;

  ctx.save();

  // 1. SPECTRAL RIVER STYX CONVEYOR CURRENT (Subterranean Soul-Canal)
  if (style === 'necro_styx_current') {
    const dir = p.conveyorDir ?? 1;
    // Outer stone canal lip
    ctx.fillStyle = pal.stoneDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.stoneLight;
    ctx.fillRect(x, y + h - 5, w, 5);
    ctx.fillRect(x, y, 6, h);
    ctx.fillRect(x + w - 6, y, 6, h);

    // Glowing liquid Styx channel
    const waterGrad = ctx.createLinearGradient(x, y, x, y + h - 4);
    waterGrad.addColorStop(0, pal.styxBright);
    waterGrad.addColorStop(0.32, pal.styxMid);
    waterGrad.addColorStop(1, pal.styxDeep);
    ctx.fillStyle = waterGrad;
    ctx.fillRect(x + 4, y + 2, w - 8, Math.max(8, h - 6));

    // Animated directional soul-ribbons & chevrons
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 4, y + 1, w - 8, h - 4);
    ctx.clip();

    const flowOffset = ((time * 95 * dir) % 56 + 56) % 56;
    ctx.strokeStyle = 'rgba(230, 255, 252, 0.58)';
    ctx.lineWidth = 2;
    for (let fx = x - 56 + flowOffset; fx < x + w + 56; fx += 56) {
      // Undulating current streak
      ctx.beginPath();
      ctx.moveTo(fx, y + 6);
      ctx.quadraticCurveTo(fx + 14, y + 3, fx + 28, y + 6);
      ctx.stroke();

      // Directional chevron arrow
      const cx = fx + 36;
      const cy = y + Math.min(10, h * 0.45);
      ctx.beginPath();
      ctx.moveTo(cx - dir * 5, cy - 4);
      ctx.lineTo(cx + dir * 4, cy);
      ctx.lineTo(cx - dir * 5, cy + 4);
      ctx.stroke();
    }

    // Drifting soul-motes on surface
    ctx.fillStyle = pal.glow;
    const moteShift = ((time * 62 * dir) % 84 + 84) % 84;
    for (let mx = x - 84 + moteShift; mx < x + w + 84; mx += 84) {
      const bob = Math.sin(time * 4 + mx * 0.08) * 1.6;
      ctx.beginPath();
      ctx.arc(mx + 14, y + 4 + bob, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.restore();
    return true;
  }

  // 2. GNARLED WEEPING WILLOW BOUGH (Upper Cemetery Canopy Bridge)
  if (style === 'necro_willow_bough') {
    // Hanging weeping spectral willow fronds beneath the bough
    const frondCount = Math.max(3, Math.floor(w / 22));
    for (let i = 0; i < frondCount; i++) {
      const fx = x + 10 + (i + 0.5) * ((w - 20) / frondCount);
      const frondLen = 22 + ((i * 19) % 24);
      const sway = Math.sin(time * 1.9 + fx * 0.03) * 4.5;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(94, 234, 212, 0.34)' : 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fx, y + h - 3);
      ctx.quadraticCurveTo(fx + sway * 0.5, y + h + frondLen * 0.55, fx + sway, y + h + frondLen);
      ctx.stroke();

      // Tiny glowing dew/soul leaf tip
      ctx.fillStyle = pal.glowSoft;
      ctx.beginPath();
      ctx.arc(fx + sway, y + h + frondLen, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Twisted dark-bark timber body
    const barkGrad = ctx.createLinearGradient(x, y, x, y + h);
    barkGrad.addColorStop(0, '#3a4242');
    barkGrad.addColorStop(0.35, '#24292b');
    barkGrad.addColorStop(1, '#121517');
    ctx.fillStyle = barkGrad;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 5);
    ctx.fill();

    // Moss & pale moonlight top crust
    ctx.fillStyle = pal.moss;
    ctx.fillRect(x + 4, y, w - 8, 4);
    ctx.fillStyle = pal.glowSoft;
    ctx.fillRect(x + 8, y, w - 16, 2);

    // Gnarled bark grain lines
    ctx.strokeStyle = 'rgba(10, 14, 18, 0.72)';
    ctx.lineWidth = 1.4;
    for (let gx = x + 16; gx < x + w - 16; gx += 32) {
      ctx.beginPath();
      ctx.moveTo(gx, y + 5);
      ctx.quadraticCurveTo(gx + 10, y + h * 0.55, gx + 20, y + h - 3);
      ctx.stroke();
    }

    ctx.restore();
    return true;
  }

  // 3. OSSUARY SKULL-NICHE SLAB (Catacomb & Mausoleum Ledge)
  if (style === 'necro_ossuary_slab') {
    ctx.fillStyle = pal.stoneDark;
    ctx.fillRect(x, y, w, h);

    // Carved stone cornice top & bottom
    ctx.fillStyle = pal.stoneCap;
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = pal.stoneLight;
    ctx.fillRect(x, y + 4, w, 3);
    ctx.fillStyle = pal.stoneMid;
    ctx.fillRect(x, y + h - 4, w, 4);

    // Recessed bone-niches packed with miniature skulls
    const slotW = 34;
    const count = Math.max(1, Math.floor((w - 12) / slotW));
    const startX = x + (w - count * slotW) * 0.5;
    for (let i = 0; i < count; i++) {
      const sx = startX + i * slotW;
      ctx.fillStyle = '#07090d';
      ctx.fillRect(sx + 3, y + 7, slotW - 6, Math.max(6, h - 11));
      if (h >= 18) {
        drawMiniSkull(ctx, sx + slotW * 0.5, y + Math.min(h - 7, 13), 4.2, pal.bone, pal.boneShade);
      } else {
        ctx.fillStyle = pal.bone;
        ctx.fillRect(sx + 9, y + 9, slotW - 18, 4);
      }
      // Subtle glow in deep crypts
      if (i % 3 === 1) {
        ctx.fillStyle = pal.glowSoft;
        ctx.fillRect(sx + 5, y + 7, slotW - 10, 2);
      }
    }

    if (isShaking) {
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    }

    ctx.restore();
    return true;
  }

  // 4. CARVED FUNERAL COFFIN / SARCOPHAGUS DECK
  if (style === 'necro_coffin_deck') {
    const bodyGrad = ctx.createLinearGradient(x, y, x, y + h);
    bodyGrad.addColorStop(0, pal.stoneLight);
    bodyGrad.addColorStop(0.35, pal.stoneMid);
    bodyGrad.addColorStop(1, pal.stoneDark);
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(x + 2, y, w - 4, h);

    // Beveled stone lid overhang
    ctx.fillStyle = pal.stoneCap;
    ctx.fillRect(x, y, w, 5);
    ctx.fillStyle = pal.gold;
    ctx.fillRect(x + 6, y + 5, w - 12, 2);

    // Ornate tarnished bronze sarcophagus ring-handles & cross inlays
    for (let hx = x + 28; hx < x + w - 24; hx += 64) {
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(hx, y + Math.min(h - 5, 13), 4.5, 0, Math.PI * 2);
      ctx.stroke();

      // Engraved funeral cross between handles
      if (hx + 32 < x + w - 18) {
        const cx = hx + 32;
        ctx.fillStyle = pal.glowSoft;
        ctx.fillRect(cx - 1.5, y + 8, 3, Math.max(4, h - 11));
        ctx.fillRect(cx - 5, y + 10, 10, 2.2);
      }
    }

    ctx.strokeStyle = pal.mortar;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

    ctx.restore();
    return true;
  }

  // 5. WROUGHT-IRON CEMETERY FENCE CATWALK
  if (style === 'necro_iron_fence') {
    // Upper decorative wrought-iron railing silhouette behind walkable lip
    ctx.strokeStyle = pal.ironHi;
    ctx.lineWidth = 1.8;
    const postSpacing = 22;
    for (let px = x + 8; px < x + w - 6; px += postSpacing) {
      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px, y - 16);
      ctx.stroke();
      // Fleur-de-lis spear tip
      ctx.fillStyle = pal.ironHi;
      ctx.beginPath();
      ctx.moveTo(px, y - 22);
      ctx.lineTo(px - 3.5, y - 15);
      ctx.lineTo(px + 3.5, y - 15);
      ctx.closePath();
      ctx.fill();
    }
    // Horizontal railing bar
    ctx.fillStyle = pal.iron;
    ctx.fillRect(x + 4, y - 13, w - 8, 2.5);

    // Main iron deck girder
    ctx.fillStyle = pal.iron;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.ironHi;
    ctx.fillRect(x, y, w, 3.5);

    // Riveted filigree truss cutouts
    ctx.fillStyle = '#090c12';
    for (let rx = x + 10; rx < x + w - 14; rx += 20) {
      ctx.fillRect(rx, y + 5, 11, Math.max(4, h - 9));
    }

    // Spectral lantern glints at both ends
    ctx.fillStyle = pal.glow;
    ctx.globalAlpha = 0.55 + pulse * 0.35;
    ctx.fillRect(x + 3, y + 3, 4, 4);
    ctx.fillRect(x + w - 7, y + 3, 4, 4);
    ctx.globalAlpha = 1;

    ctx.restore();
    return true;
  }

  // 6. MONOLITHIC TOMB WALL / MAUSOLEUM HEADSTONE BLOCKER
  if (style === 'necro_tomb_wall') {
    const grad = ctx.createLinearGradient(x, y, x + w, y);
    grad.addColorStop(0, pal.stoneDark);
    grad.addColorStop(0.22, pal.stoneMid);
    grad.addColorStop(0.78, pal.stoneMid);
    grad.addColorStop(1, pal.stoneDark);
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    // Stepped gothic gravestone cap
    ctx.fillStyle = pal.stoneCap;
    ctx.fillRect(x - 3, y, w + 6, 7);
    ctx.fillStyle = pal.stoneLight;
    ctx.fillRect(x + 4, y - 5, Math.max(8, w - 8), 5);

    // Ashlar masonry joints
    ctx.strokeStyle = pal.mortar;
    ctx.lineWidth = 1.4;
    for (let rowY = y + 26; rowY < y + h; rowY += 28) {
      ctx.beginPath();
      ctx.moveTo(x, rowY);
      ctx.lineTo(x + w, rowY);
      ctx.stroke();
    }

    // Glowing carved cemetery cross & skull crest near center
    const cx = x + w * 0.5;
    const cy = y + Math.min(h * 0.42, 74);
    ctx.fillStyle = pal.stoneDark;
    ctx.fillRect(cx - 12, cy - 22, 24, 48);
    ctx.strokeStyle = pal.glow;
    ctx.globalAlpha = 0.45 + pulse * 0.35;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 16);
    ctx.lineTo(cx, cy + 20);
    ctx.moveTo(cx - 9, cy - 5);
    ctx.lineTo(cx + 9, cy - 5);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Moss streaks creeping down from top
    ctx.fillStyle = pal.moss;
    ctx.fillRect(x + 6, y + 7, 5, Math.min(26, h * 0.25));
    ctx.fillRect(x + w - 13, y + 7, 6, Math.min(34, h * 0.32));

    ctx.restore();
    return true;
  }

  // 7. ARCH-LICH VESPERA'S OSSUARY ALTAR DAIS
  if (style === 'necro_lich_altar') {
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, pal.stoneCap);
    grad.addColorStop(0.14, pal.stoneMid);
    grad.addColorStop(1, pal.stoneDark);
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    // Glowing phylactery top soul-vein
    ctx.fillStyle = pal.glow;
    ctx.globalAlpha = 0.55 + pulse * 0.4;
    ctx.fillRect(x, y, w, 4);
    ctx.globalAlpha = 1;

    // Gilded necromantic frieze band
    ctx.fillStyle = pal.gold;
    ctx.fillRect(x, y + 6, w, 2);

    // Repeating phylactery diamond runes + bone recesses below
    for (let rx = x + 36; rx < x + w - 24; rx += 72) {
      ctx.fillStyle = pal.glow;
      ctx.globalAlpha = 0.45 + pulse * 0.45;
      ctx.beginPath();
      ctx.moveTo(rx, y + 13);
      ctx.lineTo(rx + 6, y + 20);
      ctx.lineTo(rx, y + 27);
      ctx.lineTo(rx - 6, y + 20);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      if (h > 44) {
        ctx.fillStyle = '#090412';
        ctx.fillRect(rx - 14, y + 36, 28, Math.min(34, h - 42));
        drawMiniSkull(ctx, rx, y + 50, 5.2, pal.bone, pal.boneShade);
      }
    }

    ctx.restore();
    return true;
  }

  // 8. NECROPOLIS DEFAULT FLOOR / BOSS FLOOR / UNDERGROUND / PILLAR OVERRIDE
  const isBoss = style === 'boss_floor';
  const isPillar = style === 'pillar';

  if (isPillar) {
    const pGrad = ctx.createLinearGradient(x, y, x + w, y);
    pGrad.addColorStop(0, pal.stoneDark);
    pGrad.addColorStop(0.3, pal.stoneMid);
    pGrad.addColorStop(0.7, pal.stoneLight);
    pGrad.addColorStop(1, pal.stoneDark);
    ctx.fillStyle = pGrad;
    ctx.fillRect(x, y, w, h);

    // Fluted cemetery monument grooves
    ctx.strokeStyle = pal.mortar;
    ctx.lineWidth = 1.5;
    for (let fx = x + 10; fx < x + w - 8; fx += 14) {
      ctx.beginPath();
      ctx.moveTo(fx, y + 8);
      ctx.lineTo(fx, y + h - 8);
      ctx.stroke();
    }
    ctx.fillStyle = pal.stoneCap;
    ctx.fillRect(x - 2, y, w + 4, 7);
    ctx.restore();
    return true;
  }

  // Main graveyard / catacomb ground slab
  const slabGrad = ctx.createLinearGradient(x, y, x, y + Math.min(h, 220));
  slabGrad.addColorStop(0, pal.stoneMid);
  slabGrad.addColorStop(0.28, pal.stoneDark);
  slabGrad.addColorStop(1, '#070a0f');
  ctx.fillStyle = slabGrad;
  ctx.fillRect(x, y, w, h);

  // Top carved churchyard flagstone curb
  ctx.fillStyle = isBoss ? pal.glow : pal.stoneCap;
  ctx.fillRect(x, y, w, isBoss ? 5 : 4);
  ctx.fillStyle = pal.stoneLight;
  ctx.fillRect(x, y + 4, w, 10);

  // Flagstone vertical joints + subtle churchyard moss tufts
  ctx.strokeStyle = pal.mortar;
  ctx.lineWidth = 1.5;
  for (let fx = x + 42; fx < x + w; fx += 44) {
    ctx.beginPath();
    ctx.moveTo(fx, y);
    ctx.lineTo(fx, y + 14);
    ctx.stroke();
  }
  if (!isBoss) {
    ctx.fillStyle = pal.moss;
    for (let mx = x + 18; mx < x + w - 18; mx += 92) {
      ctx.fillRect(mx, y + 2, 16, 4);
    }
  } else {
    // Boss arena glowing spectral inlay band
    ctx.fillStyle = pal.glowSoft;
    ctx.fillRect(x, y + 5, w, 6);
  }

  // Sub-surface ashlar courses & periodic recessed skull-niche pockets in thick slabs
  const rowH = 26;
  const maxRows = Math.min(8, Math.ceil((h - 14) / rowH));
  for (let r = 0; r < maxRows; r++) {
    const ry = y + 14 + r * rowH;
    if (ry >= y + h) break;
    ctx.strokeStyle = pal.mortar;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, ry);
    ctx.lineTo(x + w, ry);
    ctx.stroke();

    const offset = (r % 2) * 28;
    for (let bx = x + offset; bx < x + w; bx += 56) {
      ctx.beginPath();
      ctx.moveTo(bx, ry);
      ctx.lineTo(bx, Math.min(y + h, ry + rowH));
      ctx.stroke();

      // Occasional recessed ossuary skull niche in row 1 or 3
      if ((r === 1 || r === 3) && Math.floor(bx / 56) % 4 === 2 && bx + 38 < x + w && ry + 22 < y + h) {
        ctx.fillStyle = '#06080c';
        ctx.fillRect(bx + 10, ry + 4, 34, 18);
        drawMiniSkull(ctx, bx + 20, ry + 13, 3.8, pal.bone, pal.boneShade);
        drawMiniSkull(ctx, bx + 34, ry + 13, 3.8, pal.bone, pal.boneShade);
      }
    }
  }

  ctx.restore();
  return true;
}

/**
 * 3-Stratum Context-Aware Supports for Weeping Necropolis one-way platforms:
 *  - Upper Canopy (y < floorY - 340): Draped willow vines & iron funeral chains from above
 *  - Mid Ground: Carved cemetery stone tomb-piers & wrought-iron Gothic trefoil brackets
 *  - Deep Subterranean Catacombs (y > floorY + 20): Bone-niche ossuary crypt columns + teal soul-sconces
 */
export function drawNecropolisPlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  roomNum: number,
  floorY: number
): void {
  const pal = getNecroPalette(roomNum);
  const isUpperCanopy = p.y < floorY - 340;
  const isDeepCatacomb = p.y > floorY + 20;

  ctx.save();

  if (isUpperCanopy) {
    // Iron funeral chains descending from the rafters/canopy above + faint bracket beneath
    ctx.strokeStyle = pal.ironHi;
    ctx.lineWidth = 2;
    const anchorTop = Math.max(0, p.y - 240);
    for (const cx of [leftColX, rightColX]) {
      ctx.beginPath();
      ctx.moveTo(cx, anchorTop);
      ctx.lineTo(cx, p.y);
      ctx.stroke();

      // Chain link rings
      ctx.fillStyle = pal.iron;
      for (let cy = p.y - 16; cy > anchorTop; cy -= 22) {
        ctx.fillRect(cx - 2.5, cy, 5, 10);
      }
      // Small wrought-iron corbel below ledge
      ctx.strokeStyle = pal.ironHi;
      ctx.beginPath();
      ctx.moveTo(cx, topUnderY);
      ctx.quadraticCurveTo(cx, topUnderY + 18, cx + (cx === leftColX ? 18 : -18), topUnderY);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // Draw left & right vertical piers / ossuary columns
  const cols: Array<{ cx: number; botY: number }> = [
    { cx: leftColX, botY: bottomL },
    ...(p.w >= 130 ? [{ cx: rightColX, botY: bottomR }] : []),
  ];

  for (const { cx, botY } of cols) {
    const span = botY - topUnderY;
    if (span <= 8) continue;

    // If spanning an open bottomless abyss (very tall drop), draw tapered ghostly stone corbel + chains
    if (span > 420) {
      ctx.fillStyle = pal.stoneDark;
      ctx.fillRect(cx - 6, topUnderY, 12, 48);
      ctx.fillStyle = pal.stoneLight;
      ctx.fillRect(cx - 8, topUnderY, 16, 6);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, topUnderY + 48);
      ctx.lineTo(cx, topUnderY + 190);
      ctx.stroke();
      continue;
    }

    if (isDeepCatacomb) {
      // Subterranean Bone-Niche Ossuary Crypt Column
      ctx.fillStyle = pal.stoneDark;
      ctx.fillRect(cx - 9, topUnderY, 18, span);
      ctx.fillStyle = pal.stoneMid;
      ctx.fillRect(cx - 6, topUnderY, 12, span);
      ctx.fillStyle = pal.stoneCap;
      ctx.fillRect(cx - 11, topUnderY, 22, 6);
      ctx.fillRect(cx - 11, botY - 6, 22, 6);

      // Recessed miniature skulls inside column shaft
      for (let sy = topUnderY + 22; sy < botY - 18; sy += 34) {
        ctx.fillStyle = '#06080d';
        ctx.fillRect(cx - 5, sy - 6, 10, 14);
        drawMiniSkull(ctx, cx, sy + 1, 3.2, pal.bone, pal.boneShade);
      }

      // Faint teal Styx sconce near top of column
      ctx.fillStyle = pal.glowSoft;
      ctx.beginPath();
      ctx.arc(cx, topUnderY + 14, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.glow;
      ctx.fillRect(cx - 2, topUnderY + 12, 4, 4);
    } else {
      // Mid-Stratum Weathered Tomb-Stone Pier + Wrought-Iron Arch Bracket
      ctx.fillStyle = pal.stoneDark;
      ctx.fillRect(cx - 7, topUnderY, 14, span);
      ctx.fillStyle = pal.stoneMid;
      ctx.fillRect(cx - 4, topUnderY, 7, span);
      ctx.fillStyle = pal.stoneCap;
      ctx.fillRect(cx - 10, topUnderY, 20, 5);
      ctx.fillRect(cx - 10, botY - 5, 20, 5);

      // Decorative iron cross-brace near top
      const inward = cx === leftColX ? 1 : -1;
      ctx.strokeStyle = pal.ironHi;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, topUnderY + 28);
      ctx.quadraticCurveTo(cx + inward * 12, topUnderY + 14, cx + inward * 24, topUnderY);
      ctx.stroke();
    }
  }

  ctx.restore();
}

import { FrostVisualStyle, Platform, StageTheme } from './types';

// ============================================================================
// FROSTWARDEN CITADEL — 12 BESPOKE GOTHIC-GLACIAL TILES & STRUCTURAL SUPPORTS
// Dynamically adapts across all 3 Frostwarden visual moods:
//   - moonlit_gothic   (Glacial Nocturne: Sapphire Slate, Pale Silver Snow & Cyan-Emerald Aurora)
//   - crimson_eclipse  (Blood Frost Eclipse: Obsidian Plum, Rose-Ice & Amber-Gold Fire)
//   - astral_cathedral (Emerald Borealis: Pine-Teal Slate, Jade-Ice & Starlight Gold)
// ============================================================================

interface FrostTilePalette {
  stoneTop: string;
  stoneMid: string;
  stoneDeep: string;
  stoneInk: string;
  snowBright: string;
  snowEdge: string;
  iceLight: string;
  iceMid: string;
  iceDeep: string;
  auroraA: string;
  auroraB: string;
  metalLight: string;
  metalMid: string;
  metalDark: string;
  runeGlow: string;
  marbleTop: string;
  marbleMid: string;
  marbleDeep: string;
  goldTrim: string;
}

function getFrostPalette(frostStyle: FrostVisualStyle): FrostTilePalette {
  if (frostStyle === 'crimson_eclipse') {
    return {
      stoneTop: '#542138',
      stoneMid: '#2e1022',
      stoneDeep: '#14050e',
      stoneInk: '#090207',
      snowBright: '#fff1f2',
      snowEdge: '#fda4af',
      iceLight: '#fecdd3',
      iceMid: '#e11d48',
      iceDeep: '#4c0519',
      auroraA: '#fb7185',
      auroraB: '#fbbf24',
      metalLight: '#d97706',
      metalMid: '#6b2139',
      metalDark: '#230815',
      runeGlow: 'rgba(251, 113, 133, 0.85)',
      marbleTop: '#fce7f3',
      marbleMid: '#be5b78',
      marbleDeep: '#4a1428',
      goldTrim: '#f59e0b',
    };
  }
  if (frostStyle === 'astral_cathedral') {
    return {
      stoneTop: '#2e5d66',
      stoneMid: '#18363e',
      stoneDeep: '#09181e',
      stoneInk: '#040b0e',
      snowBright: '#f0fdfa',
      snowEdge: '#99f6e4',
      iceLight: '#ccfbf1',
      iceMid: '#14b8a6',
      iceDeep: '#0f3d42',
      auroraA: '#2dd4bf',
      auroraB: '#fde047',
      metalLight: '#eab308',
      metalMid: '#3b6d72',
      metalDark: '#0f252a',
      runeGlow: 'rgba(94, 234, 212, 0.85)',
      marbleTop: '#ecfdf5',
      marbleMid: '#64a6a2',
      marbleDeep: '#163d42',
      goldTrim: '#eab308',
    };
  }
  return {
    stoneTop: '#365880',
    stoneMid: '#1d3759',
    stoneDeep: '#0d1b31',
    stoneInk: '#050a14',
    snowBright: '#f0f9ff',
    snowEdge: '#bae6fd',
    iceLight: '#e0f2fe',
    iceMid: '#38bdf8',
    iceDeep: '#0c4a6e',
    auroraA: '#38bdf8',
    auroraB: '#34d399',
    metalLight: '#94a3b8',
    metalMid: '#334e70',
    metalDark: '#0f1f38',
    runeGlow: 'rgba(125, 211, 252, 0.85)',
    marbleTop: '#e0f2fe',
    marbleMid: '#6b94bd',
    marbleDeep: '#1a365d',
    goldTrim: '#93c5fd',
  };
}

function drawIcicleFringe(
  ctx: CanvasRenderingContext2D,
  x: number,
  yBottom: number,
  w: number,
  step: number,
  col: string,
  maxLen = 11
): void {
  ctx.fillStyle = col;
  for (let ix = x + 10; ix < x + w - 10; ix += step) {
    const ilen = 5 + (((ix * 13) | 0) % maxLen);
    ctx.beginPath();
    ctx.moveTo(ix - 3, yBottom);
    ctx.lineTo(ix + 3, yBottom);
    ctx.lineTo(ix, yBottom + ilen);
    ctx.closePath();
    ctx.fill();
  }
}

function drawSnowCap(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  pal: FrostTilePalette
): void {
  ctx.fillStyle = pal.snowBright;
  ctx.fillRect(x, y, w, 4);
  ctx.fillStyle = pal.snowEdge;
  ctx.fillRect(x, y + 4, w, 2.2);
  // Subtle scalloped snow overhangs
  ctx.fillStyle = pal.snowBright;
  for (let sx = x + 8; sx < x + w - 12; sx += 22) {
    const drop = 2 + (((sx * 7) | 0) % 4);
    ctx.beginPath();
    ctx.arc(sx + 5, y + 4, drop, 0, Math.PI);
    ctx.fill();
  }
}

export function drawFrostwardenPlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  _theme: StageTheme,
  time: number,
  frostStyle: FrostVisualStyle = 'moonlit_gothic'
): boolean {
  const { x, y, w, h, style } = p;
  const pal = getFrostPalette(frostStyle);
  const pulse = 0.68 + Math.sin(time * 5.2 + x * 0.03) * 0.28;

  ctx.save();

  // ── 1. FROST_GALE_SPIRE — Borealis Updraft Pedestal (3-Tier Launch Pad) ──
  if (style === 'frost_gale_spire') {
    const baseGrad = ctx.createLinearGradient(x, y, x, y + h);
    baseGrad.addColorStop(0, pal.stoneTop);
    baseGrad.addColorStop(0.55, pal.stoneMid);
    baseGrad.addColorStop(1, pal.stoneDeep);
    ctx.fillStyle = baseGrad;
    ctx.fillRect(x, y + 3, w, h - 3);

    // Armored iron flanking clamps
    ctx.fillStyle = pal.metalMid;
    ctx.fillRect(x, y, 13, h);
    ctx.fillRect(x + w - 13, y, 13, h);
    ctx.fillStyle = pal.metalLight;
    ctx.fillRect(x + 2, y + 2, 3, h - 4);
    ctx.fillRect(x + w - 5, y + 2, 3, h - 4);

    // Glowing Borealis turbine core
    const ventGrad = ctx.createLinearGradient(x + 13, y, x + w - 13, y);
    ventGrad.addColorStop(0, pal.auroraA);
    ventGrad.addColorStop(0.5, pal.snowBright);
    ventGrad.addColorStop(1, pal.auroraB);
    ctx.globalAlpha = pulse;
    ctx.fillStyle = ventGrad;
    ctx.fillRect(x + 13, y, w - 26, 6);
    ctx.globalAlpha = 1;

    // Crisp gothic border
    ctx.strokeStyle = pal.snowEdge;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

    // Rising Aurora Gale Chevrons + Swirling Ice Ribbons
    const cx = x + w * 0.5;
    for (let k = 0; k < 3; k++) {
      const cycle = (time * 2.1 + k * 0.33) % 1;
      const cy = y - 8 - cycle * 52;
      const alpha = (1 - cycle) * 0.85;
      ctx.strokeStyle = k % 2 === 0 ? pal.auroraA : pal.auroraB;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 20, cy + 8);
      ctx.lineTo(cx, cy - 4);
      ctx.lineTo(cx + 20, cy + 8);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // ── 2. FROST_STAINED_BRIDGE — Gothic Ice-Arch Stained-Glass Skybridge ──
  if (style === 'frost_stained_bridge') {
    const stoneGrad = ctx.createLinearGradient(x, y, x, y + h);
    stoneGrad.addColorStop(0, pal.stoneTop);
    stoneGrad.addColorStop(0.55, pal.stoneMid);
    stoneGrad.addColorStop(1, pal.stoneDeep);
    ctx.fillStyle = stoneGrad;
    ctx.fillRect(x, y + 3, w, h - 3);

    drawSnowCap(ctx, x, y, w, pal);

    // Stained-glass diamond inlay & pointed sub-arches
    for (let bx = x + 16; bx < x + w - 18; bx += 36) {
      ctx.fillStyle = pal.auroraA;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(bx + 10, y + 7);
      ctx.lineTo(bx + 17, y + h * 0.56);
      ctx.lineTo(bx + 10, y + h - 3);
      ctx.lineTo(bx + 3, y + h * 0.56);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.goldTrim;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Pointed gothic arch pendant below
      ctx.fillStyle = pal.stoneDeep;
      ctx.beginPath();
      ctx.moveTo(bx - 5, y + h);
      ctx.quadraticCurveTo(bx + 10, y + h + 14, bx + 25, y + h);
      ctx.closePath();
      ctx.fill();
    }

    // Ornate frost-iron parapet railing
    ctx.strokeStyle = pal.snowEdge;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + 4, y - 14);
    ctx.lineTo(x + w - 4, y - 14);
    for (let rx = x + 10; rx <= x + w - 10; rx += 22) {
      ctx.moveTo(rx, y);
      ctx.lineTo(rx, y - 14);
    }
    ctx.stroke();
    ctx.globalAlpha = 0.68;
    drawIcicleFringe(ctx, x, y + h, w, 26, pal.snowEdge, 11);
    ctx.restore();
    return true;
  }

  // ── 3. FROST_GLACIER_SLIDE — Mirror-Ice High-Velocity Glide Deck ──
  if (style === 'frost_glacier_slide') {
    const iceGrad = ctx.createLinearGradient(x, y, x, y + h);
    iceGrad.addColorStop(0, pal.iceLight);
    iceGrad.addColorStop(0.32, pal.iceMid);
    iceGrad.addColorStop(0.76, pal.iceDeep);
    iceGrad.addColorStop(1, pal.stoneInk);
    ctx.fillStyle = iceGrad;
    ctx.fillRect(x, y, w, h);

    // Bright mirror-sheen top skate rail
    ctx.fillStyle = pal.snowBright;
    ctx.fillRect(x, y, w, 3.5);

    // Sweeping specular glacial reflection bands
    const shimmer = (time * 42) % 58;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    for (let sx = x - 36 + shimmer; sx < x + w + 36; sx += 58) {
      ctx.beginPath();
      ctx.moveTo(sx, y);
      ctx.lineTo(sx + 18, y);
      ctx.lineTo(sx + 4, y + h);
      ctx.lineTo(sx - 14, y + h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = pal.snowBright;
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.globalAlpha = 0.62;
    drawIcicleFringe(ctx, x, y + h, w, 22, pal.iceMid, 10);
    ctx.restore();
    return true;
  }

  // ── 4. FROST_RUNE_BALCONY — Wrought-Iron & Glowing Frost-Rune Balcony ──
  if (style === 'frost_rune_balcony') {
    ctx.fillStyle = pal.metalDark;
    ctx.fillRect(x, y + 3, w, h - 3);
    ctx.fillStyle = pal.metalLight;
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = pal.snowBright;
    ctx.fillRect(x, y, w, 2);

    // Glowing carved Frostwarden runes along fascia
    ctx.fillStyle = pal.runeGlow;
    ctx.globalAlpha = pulse;
    for (let rx = x + 14; rx < x + w - 16; rx += 26) {
      ctx.fillRect(rx, y + 8, 12, 3);
      ctx.fillRect(rx + 4, y + 6, 4, 7);
    }
    ctx.globalAlpha = 1;

    // Gothic trefoil iron scrollwork balustrade
    ctx.strokeStyle = pal.metalLight;
    ctx.globalAlpha = 0.74;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x + 4, y - 18);
    ctx.lineTo(x + w - 4, y - 18);
    for (let px = x + 14; px < x + w - 14; px += 24) {
      ctx.moveTo(px, y);
      ctx.lineTo(px, y - 18);
      ctx.arc(px + 12, y - 9, 5, 0, Math.PI * 2);
    }
    ctx.stroke();

    // Glowing crystal finial orbs on both ends
    ctx.globalAlpha = 1;
    for (const fx of [x + 6, x + w - 6]) {
      ctx.fillStyle = pal.metalMid;
      ctx.fillRect(fx - 3, y - 24, 6, 24);
      ctx.fillStyle = pal.auroraA;
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(fx, y - 26, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    return true;
  }

  // ── 5. FROST_GLACIER_WALL — Stratified Blue-Ice & Glacial Ashlar Masonry ──
  if (style === 'frost_glacier_wall') {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, pal.stoneTop);
    g.addColorStop(0.28, pal.stoneMid);
    g.addColorStop(0.78, pal.stoneDeep);
    g.addColorStop(1, pal.stoneInk);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    // Carved ashlar ice-stone blocks with frost-lit right edges & fracture seams
    const rowH = 26;
    const colW = 54;
    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.3;
    for (let ry = y + 8; ry < y + h - 4; ry += rowH) {
      const stagger = (((ry - y) / rowH) | 0) % 2 === 0 ? 0 : colW * 0.5;
      ctx.beginPath();
      ctx.moveTo(x, ry);
      ctx.lineTo(x + w, ry);
      ctx.stroke();
      for (let rx = x + stagger; rx < x + w; rx += colW) {
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx, Math.min(y + h, ry + rowH));
        ctx.stroke();
        // Diagonal crystalline facet glint on alternating stones
        if ((((rx + ry) | 0) % 3) === 0 && rx + 36 < x + w) {
          ctx.fillStyle = pal.iceLight;
          ctx.globalAlpha = 0.12;
          ctx.beginPath();
          ctx.moveTo(rx + 6, ry + 3);
          ctx.lineTo(rx + 28, ry + 3);
          ctx.lineTo(rx + 18, Math.min(y + h - 2, ry + rowH - 3));
          ctx.lineTo(rx + 4, Math.min(y + h - 2, ry + rowH - 3));
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }

    drawSnowCap(ctx, x, y, w, pal);
    // Decorative Frostwarden diamond crest medallions along upper frieze
    for (let mx = x + 48; mx < x + w - 40; mx += 120) {
      ctx.fillStyle = pal.auroraA;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(mx, y + 10);
      ctx.lineTo(mx + 8, y + 18);
      ctx.lineTo(mx, y + 26);
      ctx.lineTo(mx - 8, y + 18);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── 6. FROST_BELL_DECK — Frost-Bronze Cathedral Belfry Deck & Mini-Chimes ──
  if (style === 'frost_bell_deck') {
    const bg = ctx.createLinearGradient(x, y, x, y + h);
    bg.addColorStop(0, pal.metalMid);
    bg.addColorStop(0.5, pal.metalDark);
    bg.addColorStop(1, pal.stoneInk);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y + 3, w, h - 3);

    // Snow-dusted bronze top rim & rivet studs
    ctx.fillStyle = pal.goldTrim;
    ctx.fillRect(x, y + 3, w, 3);
    drawSnowCap(ctx, x, y, w, pal);

    ctx.fillStyle = pal.metalLight;
    for (let rx = x + 12; rx < x + w - 10; rx += 24) {
      ctx.beginPath();
      ctx.arc(rx, y + Math.min(h - 5, 13), 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Suspended miniature frosted chime-bells hanging below belfry deck
    for (let bx = x + 36; bx < x + w - 32; bx += 78) {
      const sway = Math.sin(time * 2.2 + bx * 0.04) * 2.5;
      ctx.fillStyle = pal.goldTrim;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(bx - 5, y + h);
      ctx.lineTo(bx + 5, y + h);
      ctx.lineTo(bx + 9 + sway, y + h + 13);
      ctx.lineTo(bx - 9 + sway, y + h + 13);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── 7. FROST_ICE_STAIR — Stepped Rime-Stone Grand Terrace / Stair Block ──
  if (style === 'frost_ice_stair') {
    const sg = ctx.createLinearGradient(x, y, x, y + h);
    sg.addColorStop(0, pal.marbleMid);
    sg.addColorStop(0.26, pal.stoneTop);
    sg.addColorStop(0.75, pal.stoneMid);
    sg.addColorStop(1, pal.stoneDeep);
    ctx.fillStyle = sg;
    ctx.fillRect(x, y, w, h);

    // Chiseled gothic riser cornices & side pilasters
    drawSnowCap(ctx, x, y, w, pal);
    ctx.fillStyle = pal.iceLight;
    ctx.globalAlpha = 0.24;
    ctx.fillRect(x, y + 6, w, 4);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.4;
    for (let px = x + 36; px < x + w - 18; px += 48) {
      ctx.beginPath();
      ctx.moveTo(px, y + 6);
      ctx.lineTo(px, y + h);
      ctx.stroke();
    }
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── 8. FROST_AURORA_CONDUIT — Borealis Wind-Draft Conveyor Stream ──
  if (style === 'frost_aurora_conduit') {
    const dir = p.conveyorDir ?? 1;
    const cg = ctx.createLinearGradient(x, y, x, y + h);
    cg.addColorStop(0, pal.iceDeep);
    cg.addColorStop(0.5, pal.stoneMid);
    cg.addColorStop(1, pal.stoneInk);
    ctx.fillStyle = cg;
    ctx.fillRect(x, y, w, h);

    // Luminous top aurora wind-track
    const trackG = ctx.createLinearGradient(x, y, x + w, y);
    trackG.addColorStop(0, pal.auroraA);
    trackG.addColorStop(0.5, pal.auroraB);
    trackG.addColorStop(1, pal.auroraA);
    ctx.fillStyle = trackG;
    ctx.fillRect(x, y, w, 5);

    // Animated directional wind-draft chevrons & frost slipstreams
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 2, y, w - 4, h);
    ctx.clip();
    const scroll = ((time * 135 * dir) % 36 + 36) % 36;
    ctx.strokeStyle = pal.snowBright;
    ctx.lineWidth = 2.2;
    ctx.globalAlpha = 0.82;
    for (let cx = x - 36 + scroll; cx < x + w + 36; cx += 36) {
      const cy = y + Math.min(h * 0.5, 13);
      ctx.beginPath();
      ctx.moveTo(cx - dir * 8, cy - 5);
      ctx.lineTo(cx + dir * 4, cy);
      ctx.lineTo(cx - dir * 8, cy + 5);
      ctx.stroke();
    }
    ctx.restore();

    // Floating wind-wisps slightly above track for instant readability
    ctx.strokeStyle = pal.auroraB;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.6;
    const wispShift = ((time * 165 * dir) % 72 + 72) % 72;
    for (let wx = x + wispShift; wx < x + w - 18; wx += 72) {
      ctx.beginPath();
      ctx.moveTo(wx - dir * 16, y - 5);
      ctx.lineTo(wx + dir * 12, y - 5);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    ctx.strokeStyle = pal.snowEdge;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── 9. FROST_CATAPULT_RAMP — Glacial Snow-Ramp Diagonal Launch Pad ──
  if (style === 'frost_catapult_ramp') {
    const dir = p.conveyorDir ?? 1;
    // Sloped crystal snow-ramp wedge
    ctx.fillStyle = pal.stoneMid;
    ctx.fillRect(x, y + 6, w, h - 6);

    const rGrad = ctx.createLinearGradient(x, y, x + w, y);
    if (dir > 0) {
      rGrad.addColorStop(0, pal.iceDeep);
      rGrad.addColorStop(0.65, pal.iceMid);
      rGrad.addColorStop(1, pal.snowBright);
    } else {
      rGrad.addColorStop(0, pal.snowBright);
      rGrad.addColorStop(0.35, pal.iceMid);
      rGrad.addColorStop(1, pal.iceDeep);
    }
    ctx.fillStyle = rGrad;
    ctx.beginPath();
    if (dir > 0) {
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y - 5);
      ctx.lineTo(x + w, y + h);
    } else {
      ctx.moveTo(x + w, y + h);
      ctx.lineTo(x, y - 5);
      ctx.lineTo(x, y + h);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = pal.snowBright;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Animated diagonal launch-arc chevrons showing leap trajectory!
    const launchX = dir > 0 ? x + w - 10 : x + 10;
    for (let k = 0; k < 3; k++) {
      const cyc = (time * 2.2 + k * 0.33) % 1;
      const ax = launchX + dir * (12 + cyc * 46);
      const ay = y - 10 - cyc * 42;
      ctx.strokeStyle = k % 2 === 0 ? pal.snowBright : pal.auroraA;
      ctx.globalAlpha = (1 - cyc) * 0.85;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(ax - dir * 10, ay + 6);
      ctx.lineTo(ax + dir * 4, ay - 4);
      ctx.lineTo(ax - dir * 2, ay + 12);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // ── 10. FROST_FRAGILE_ICICLE — Cracking Crystal Ice-Span (Crumbling!) ──
  if (style === 'frost_fragile_icicle') {
    const cg = ctx.createLinearGradient(x, y, x, y + h);
    cg.addColorStop(0, pal.snowBright);
    cg.addColorStop(0.35, pal.iceLight);
    cg.addColorStop(0.8, pal.iceMid);
    cg.addColorStop(1, pal.iceDeep);
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = cg;
    ctx.fillRect(x, y, w, h);

    // Jagged translucent hairline fracture cracks telegraphing fragility!
    ctx.globalAlpha = 0.85;
    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.3;
    for (let cx = x + 20; cx < x + w - 16; cx += 34) {
      ctx.beginPath();
      ctx.moveTo(cx, y + 1);
      ctx.lineTo(cx + 6, y + h * 0.45);
      ctx.lineTo(cx - 3, y + h - 1);
      ctx.stroke();
    }
    ctx.strokeStyle = pal.snowBright;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    drawIcicleFringe(ctx, x, y + h, w, 18, pal.iceLight, 13);
    ctx.restore();
    return true;
  }

  // ── 11. FROST_CRYPT_SLAB — Sub-Glacier Permafrost Tomb Masonry ──
  if (style === 'frost_crypt_slab') {
    const cg = ctx.createLinearGradient(x, y, x, y + h);
    cg.addColorStop(0, pal.stoneMid);
    cg.addColorStop(0.35, pal.stoneDeep);
    cg.addColorStop(1, pal.stoneInk);
    ctx.fillStyle = cg;
    ctx.fillRect(x, y, w, h);

    // Frost-rimed top stone edge
    ctx.fillStyle = pal.snowEdge;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(x, y, w, 3.5);
    ctx.globalAlpha = 1;

    // Carved crypt blocks + pulsing subterranean aurora-frost veins
    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.4;
    for (let bx = x + 44; bx < x + w; bx += 44) {
      ctx.beginPath();
      ctx.moveTo(bx, y);
      ctx.lineTo(bx, y + h);
      ctx.stroke();
    }
    ctx.fillStyle = pal.auroraA;
    ctx.globalAlpha = 0.35 * pulse;
    for (let rx = x + 22; rx < x + w - 20; rx += 88) {
      ctx.fillRect(rx - 8, y + 10, 16, 3);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = pal.stoneInk;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── 12. FROST_THRONE_MARBLE — Sovereign Glacier-Marble & Silver-Gilt Dais ──
  if (style === 'frost_throne_marble') {
    const mg = ctx.createLinearGradient(x, y, x, y + h);
    mg.addColorStop(0, pal.marbleTop);
    mg.addColorStop(0.22, pal.marbleMid);
    mg.addColorStop(0.7, pal.marbleDeep);
    mg.addColorStop(1, pal.stoneInk);
    ctx.fillStyle = mg;
    ctx.fillRect(x, y, w, h);

    // Silver-gilt regal top trim & veined marble sheen
    ctx.fillStyle = pal.snowBright;
    ctx.fillRect(x, y, w, 3.5);
    ctx.fillStyle = pal.goldTrim;
    ctx.fillRect(x, y + 4, w, 2.8);

    // Engraved sovereign snowflake filigree medallions
    ctx.strokeStyle = pal.snowBright;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 1.2;
    for (let cx = x + 40; cx < x + w - 30; cx += 80) {
      const cy = y + Math.min(h * 0.5, 22);
      for (let a = 0; a < 3; a++) {
        const rad = (a * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(rad) * 9, cy - Math.sin(rad) * 9);
        ctx.lineTo(cx + Math.cos(rad) * 9, cy + Math.sin(rad) * 9);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── BESPOKE FROSTWARDEN GRATE (Frosted Iron Crypt-Hatch) ──
  if (style === 'grate') {
    ctx.fillStyle = pal.metalDark;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = pal.snowEdge;
    ctx.fillRect(x, y, w, 3);
    // Vertical frost-iron bars with glowing aurora mist seeping up
    ctx.fillStyle = pal.auroraA;
    ctx.globalAlpha = 0.24 * pulse;
    ctx.fillRect(x + 4, y + 4, w - 8, h - 6);
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.metalLight;
    for (let gx = x + 8; gx < x + w - 6; gx += 14) {
      ctx.fillRect(gx, y + 2, 4, h - 4);
    }
    ctx.strokeStyle = pal.snowBright;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── BESPOKE FROSTWARDEN PILLAR (Carved Gothic Ice-Buttress Column) ──
  if (style === 'pillar') {
    const pg = ctx.createLinearGradient(x, y, x + w, y);
    pg.addColorStop(0, pal.stoneInk);
    pg.addColorStop(0.28, pal.stoneDeep);
    pg.addColorStop(0.7, pal.stoneTop);
    pg.addColorStop(1, pal.snowEdge);
    ctx.fillStyle = pg;
    ctx.fillRect(x, y, w, h);
    // Gothic vertical fluting
    ctx.strokeStyle = 'rgba(4, 10, 20, 0.55)';
    ctx.lineWidth = 1.4;
    for (let fx = x + 8; fx < x + w - 6; fx += 10) {
      ctx.beginPath();
      ctx.moveTo(fx, y + 8);
      ctx.lineTo(fx, y + h - 8);
      ctx.stroke();
    }
    drawSnowCap(ctx, x, y, w, pal);
    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── BESPOKE FROSTWARDEN BOSS FLOOR (Sovereign Aurora Ritual Floor) ──
  if (style === 'boss_floor') {
    const fg = ctx.createLinearGradient(x, y, x, y + h);
    fg.addColorStop(0, pal.marbleMid);
    fg.addColorStop(0.18, pal.stoneTop);
    fg.addColorStop(0.55, pal.stoneMid);
    fg.addColorStop(1, pal.stoneInk);
    ctx.fillStyle = fg;
    ctx.fillRect(x, y, w, h);

    ctx.fillStyle = pal.snowBright;
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = pal.goldTrim;
    ctx.fillRect(x, y + 4, w, 3);

    // Pulsing boreal rune seam along boss dais
    ctx.fillStyle = pal.auroraA;
    ctx.globalAlpha = 0.5 * pulse;
    ctx.fillRect(x, y + 9, w, 2.5);
    ctx.globalAlpha = 1;

    // Carved floor ashlar joints
    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.4;
    for (let bx = x + 60; bx < x + w; bx += 60) {
      ctx.beginPath();
      ctx.moveTo(bx, y + 10);
      ctx.lineTo(bx, y + h);
      ctx.stroke();
    }
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
    return true;
  }

  // ── DEFAULT FALLBACK IN FROST ENVIRONMENT (Glacial Masonry) ──
  const dg = ctx.createLinearGradient(x, y, x, y + h);
  dg.addColorStop(0, pal.stoneTop);
  dg.addColorStop(0.55, pal.stoneMid);
  dg.addColorStop(1, pal.stoneDeep);
  ctx.fillStyle = dg;
  ctx.fillRect(x, y, w, h);
  drawSnowCap(ctx, x, y, w, pal);
  ctx.strokeStyle = pal.stoneInk;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.restore();
  return true;
}

// ============================================================================
// FROSTWARDEN STRUCTURAL SUPPORTS (Belfry Iron Chains & Carved Gothic Piers)
// ============================================================================

export function drawFrostwardenPlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  _roomNum: number,
  floorY: number,
  frostStyle: FrostVisualStyle = 'moonlit_gothic'
): void {
  // Interactive pads & fragile icicle bridges float cleanly without heavy legs
  if (
    p.style === 'frost_gale_spire' ||
    p.style === 'frost_catapult_ramp' ||
    p.style === 'frost_fragile_icicle' ||
    p.style === 'grate'
  ) {
    return;
  }

  const pal = getFrostPalette(frostStyle);
  ctx.save();

  // High suspended spire walkways & bell-decks hang from frosted wrought-iron belfry chains!
  if (
    p.y < floorY - 310 &&
    (p.style === 'frost_stained_bridge' || p.style === 'frost_bell_deck' || p.style === 'frost_rune_balcony')
  ) {
    const chainTop = 28;
    const xs = p.w >= 300 ? [leftColX, p.x + p.w * 0.5, rightColX] : [leftColX, rightColX];
    for (const cx of xs) {
      ctx.strokeStyle = pal.stoneInk;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(cx, chainTop);
      ctx.lineTo(cx, p.y);
      ctx.stroke();

      ctx.strokeStyle = pal.metalLight;
      ctx.lineWidth = 1.8;
      for (let ly = chainTop + 4; ly < p.y - 4; ly += 12) {
        ctx.strokeRect(cx - 2.5, ly, 5, 8);
      }
    }
    ctx.restore();
    return;
  }

  // Lower & mid decks rest on slender carved gothic ice-buttress piers
  const drawPier = (cx: number, botY: number) => {
    const span = botY - topUnderY;
    if (span < 18 || span > 460) return;
    const pw = p.y > floorY ? 18 : 13;
    const pg = ctx.createLinearGradient(cx - pw * 0.5, topUnderY, cx + pw * 0.5, topUnderY);
    pg.addColorStop(0, pal.stoneInk);
    pg.addColorStop(0.4, pal.stoneDeep);
    pg.addColorStop(0.85, pal.stoneTop);
    pg.addColorStop(1, pal.snowEdge);
    ctx.fillStyle = pg;
    ctx.fillRect(cx - pw * 0.5, topUnderY, pw, span);

    // Flared gothic capital beneath platform
    ctx.fillStyle = pal.metalMid;
    ctx.fillRect(cx - pw * 0.8, topUnderY, pw * 1.6, 8);
    ctx.strokeStyle = pal.stoneInk;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - pw * 0.5, topUnderY, pw, span);
  };

  drawPier(leftColX, bottomL);
  if (p.w >= 120) drawPier(rightColX, bottomR);
  ctx.restore();
}

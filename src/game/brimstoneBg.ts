import { StageDef } from './types';
import { getBrimstonePalette } from './brimstoneTiles';

/**
 * Per-Stage Multi-Layer Parallax Backdrop for Brimstone Sanctum (Stages 1–5):
 *  - Stage 1: Crater Rim & Basalt Fissure (Open sulfurous caldera sky, smoking cinder cones, volcanic ash clouds)
 *  - Stage 2: Magma Cataracts & Crucible Descent (Vaulted crimson caldera dome, giant foundry aqueduct arches & lava falls)
 *  - Stage 3: The Molten Sea Crossing (Endless boiling gold-lava subterranean sea, basalt sea-stacks & suspension towers)
 *  - Stage 4: Mantle Chambers & Core-Vents (Pressurized deep-mantle vault, giant turning brass pressure turbines & magma pipes)
 *  - Stage 5: Heart of the Volcano (Blinding solar-gold volcanic core reactor, radial magma halo & colossal obsidian ribs)
 */
export function drawBrimstoneParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getBrimstonePalette(roomNum);
  const theme = stage.theme;

  // 1. Deep volcanic caldera / mantle sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, viewportH);
  skyGrad.addColorStop(0, theme.skyTop);
  skyGrad.addColorStop(0.55, theme.skyBottom);
  skyGrad.addColorStop(1, pal.magmaDeep);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewportW, viewportH);

  // 2. Volcanic Furnace Sun / Caldera Rift / Molten Core Halo
  const orbX = viewportW * (roomNum === 5 ? 0.5 : 0.68) - camX * 0.022;
  const orbY = viewportH * (roomNum === 5 ? 0.34 : roomNum === 1 ? 0.24 : 0.28);
  const orbR = roomNum === 5 ? 92 : roomNum === 1 ? 62 : 54;
  const pulse = 0.9 + Math.sin(time * 2.2) * 0.1;

  const halo = ctx.createRadialGradient(orbX, orbY, orbR * 0.2, orbX, orbY, orbR * 3.4);
  halo.addColorStop(0, roomNum === 5 ? 'rgba(254, 240, 138, 0.58)' : pal.glowSoft);
  halo.addColorStop(0.42, 'rgba(234, 88, 12, 0.20)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR * 3.4 * pulse, 0, Math.PI * 2);
  ctx.fill();

  if (roomNum === 5) {
    // Stage 5: Blazing Rotating Volcanic Core Reactor Ring behind Ignis's Arena!
    ctx.save();
    ctx.translate(orbX, orbY);
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.48)';
    ctx.lineWidth = 3;
    ctx.setLineDash([18, 12]);
    ctx.rotate(time * 0.16);
    ctx.beginPath();
    ctx.arc(0, 0, orbR + 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(-time * 0.34);
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.52)';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 14]);
    ctx.beginPath();
    ctx.arc(0, 0, orbR + 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const coreGrad = ctx.createRadialGradient(orbX, orbY, 6, orbX, orbY, orbR);
    coreGrad.addColorStop(0, '#ffffff');
    coreGrad.addColorStop(0.45, '#fde047');
    coreGrad.addColorStop(0.82, '#f97316');
    coreGrad.addColorStop(1, 'rgba(194, 65, 12, 0.2)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
    ctx.fill();
  } else if (roomNum === 1) {
    // Stage 1: Blood-Orange Ash-Veiled Caldera Moon / Smoldering Crater Glow
    ctx.fillStyle = theme.moonColor;
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR * 0.72, 0, Math.PI * 2);
    ctx.fill();
    // Drifting volcanic ash cloud ribbon slicing across the sun/moon
    ctx.fillStyle = 'rgba(28, 12, 10, 0.55)';
    for (let c = 0; c < 4; c++) {
      const cx = ((c * 320 + time * 14 - camX * 0.04) % (viewportW + 320)) - 160;
      const cy = viewportH * (0.18 + (c % 3) * 0.08);
      ctx.beginPath();
      ctx.ellipse(cx, cy, 130, 22, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Rising volcanic embers & floating ash sparks in the far distance
  for (let i = 0; i < 48; i++) {
    const sx = ((i * 181 + 37 - camX * 0.06 + Math.sin(time * 0.9 + i) * 18) % (viewportW + 80));
    const wx = sx < -40 ? sx + viewportW + 80 : sx;
    const sy = viewportH - (((i * 73 + time * (16 + (i % 5) * 8)) % (viewportH + 40)));
    ctx.fillStyle = i % 3 === 0 ? pal.magmaCore : pal.magmaBright;
    ctx.globalAlpha = 0.3 + 0.45 * Math.abs(Math.sin(time * 2.5 + i));
    ctx.fillRect(wx, sy, i % 4 === 0 ? 3 : 2, i % 4 === 0 ? 3 : 2);
  }
  ctx.globalAlpha = 1;

  // 4. Far Parallax Layer (0.14x): Jagged Volcanic Cinder Cones / Subterranean Cathedral Ribs
  const farScroll = camX * 0.14;
  const farSpan = 460;
  const farStart = -((farScroll % farSpan) + farSpan) % farSpan - farSpan;
  ctx.fillStyle = theme.parallaxColor;
  for (let bx = farStart; bx < viewportW + farSpan; bx += farSpan) {
    const idx = Math.abs(Math.floor((bx + farScroll) / farSpan));
    const baseY = viewportH * 0.8;

    if (roomNum === 1) {
      // Smoking distant volcano peaks & jagged basalt ridge
      const peakH = 220 + (idx % 3) * 65;
      ctx.beginPath();
      ctx.moveTo(bx, viewportH);
      ctx.lineTo(bx + 70, baseY - peakH * 0.55);
      ctx.lineTo(bx + 195, baseY - peakH);
      ctx.lineTo(bx + 245, baseY - peakH + 14); // crater notch
      ctx.lineTo(bx + 365, baseY - peakH * 0.48);
      ctx.lineTo(bx + farSpan, viewportH);
      ctx.closePath();
      ctx.fill();

      // Subtle glowing lava fissure streaking down the distant cone
      ctx.strokeStyle = pal.magmaMid;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(bx + 220, baseY - peakH + 12);
      ctx.quadraticCurveTo(bx + 205, baseY - peakH * 0.5, bx + 240, baseY);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (roomNum === 4) {
      // Stage 4: Colossal Distant Brass Geothermal Pressure Wheels & Vault Ribs
      const cx = bx + 220;
      const cy = viewportH * 0.44 + (idx % 2) * 45;
      const wr = 110 + (idx % 2) * 28;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * (idx % 2 === 0 ? 0.14 : -0.11));
      ctx.strokeStyle = 'rgba(130, 52, 26, 0.36)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(0, 0, wr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 6;
      for (let sp = 0; sp < 6; sp++) {
        const ang = (sp * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * wr, Math.sin(ang) * wr);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      // Stages 2, 3, 5: Towering obsidian cavern buttresses & distant magma cascades
      ctx.fillStyle = theme.parallaxColor;
      ctx.fillRect(bx + 90, 0, 52, viewportH);
      ctx.beginPath();
      ctx.moveTo(bx + 142, viewportH * 0.24);
      ctx.quadraticCurveTo(bx + 260, viewportH * 0.08, bx + 380, viewportH * 0.24);
      ctx.lineTo(bx + 380, viewportH * 0.31);
      ctx.quadraticCurveTo(bx + 260, viewportH * 0.16, bx + 142, viewportH * 0.31);
      ctx.closePath();
      ctx.fill();

      // Distant narrow background lava waterfall pouring between arches
      if (idx % 2 === 0) {
        const lx = bx + 255;
        const lw = roomNum === 2 ? 22 : 14;
        const lGrad = ctx.createLinearGradient(lx, 0, lx + lw, 0);
        lGrad.addColorStop(0, 'rgba(234, 88, 12, 0.14)');
        lGrad.addColorStop(0.5, 'rgba(253, 224, 71, 0.35)');
        lGrad.addColorStop(1, 'rgba(234, 88, 12, 0.14)');
        ctx.fillStyle = lGrad;
        ctx.fillRect(lx, viewportH * 0.16, lw, viewportH * 0.84);
      }
    }
  }

  // 5. Mid Parallax Layer (0.30x): Silhouetted Foundry Smelter Chimneys, Basalt Arches & Chains
  const midScroll = camX * 0.3;
  const midSpan = 360;
  const midStart = -((midScroll % midSpan) + midSpan) % midSpan - midSpan;
  for (let mx = midStart; mx < viewportW + midSpan; mx += midSpan) {
    const idx = Math.abs(Math.floor((mx + midScroll) / midSpan));

    // Distant volcanic foundry chimney / obsidian spire
    ctx.fillStyle = theme.archColor;
    const towerW = 68;
    const towerTop = viewportH * (0.28 + (idx % 3) * 0.08);
    ctx.fillRect(mx + 40, towerTop, towerW, viewportH - towerTop);

    // Pointed smelter crown
    ctx.beginPath();
    ctx.moveTo(mx + 32, towerTop);
    ctx.lineTo(mx + 74, towerTop - 36);
    ctx.lineTo(mx + 116, towerTop);
    ctx.closePath();
    ctx.fill();

    // Glowing furnace viewport slit inside tower
    const glow = 0.55 + Math.sin(time * 3.1 + idx) * 0.3;
    ctx.fillStyle = theme.windowColor;
    ctx.globalAlpha = glow;
    ctx.fillRect(mx + 62, towerTop + 34, 24, 54);
    ctx.fillStyle = pal.magmaBright;
    ctx.fillRect(mx + 68, towerTop + 44, 12, 36);
    ctx.globalAlpha = 1;

    // Hanging catenary chain spanning between mid-ground towers
    ctx.strokeStyle = 'rgba(24, 12, 10, 0.65)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(mx + 108, towerTop + 26);
    ctx.quadraticCurveTo(mx + 225, towerTop + 110, mx + midSpan + 40, towerTop + 28);
    ctx.stroke();
  }

  // 6. Horizon Molten Sea / Caldera Basin Reflection along bottom of viewport
  const seaH = roomNum === 3 || roomNum === 5 ? viewportH * 0.24 : viewportH * 0.16;
  const seaGrad = ctx.createLinearGradient(0, viewportH - seaH, 0, viewportH);
  seaGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
  seaGrad.addColorStop(0.55, 'rgba(234, 88, 12, 0.24)');
  seaGrad.addColorStop(1, 'rgba(251, 146, 60, 0.45)');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, viewportH - seaH, viewportW, seaH);
}

/**
 * World-Space Mid-Ground Architecture & Cutaway Subterranean Lava-Tubes for Brimstone Sanctum.
 * Drawn behind platforms & actors so upper foundry vaults AND lower lava-tubes feel genuinely architectural.
 */
export function drawBrimstoneArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getBrimstonePalette(roomNum);
  const f = stage.floorY;
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;

  ctx.save();

  // 1. UPPER CATHEDRAL-FOUNDRY ARCHES, SMELTER CRUCIBLES & HANGING CHAINS (above floorY)
  const archSpacing = 520;
  for (let ax = 120; ax < worldW - 180; ax += archSpacing) {
    const archTop = Math.max(80, f - 640);
    const archH = f - archTop;

    // Monumental background obsidian arch columns
    ctx.fillStyle = 'rgba(26, 12, 10, 0.56)';
    ctx.fillRect(ax, archTop, 48, archH);
    ctx.fillRect(ax + 340, archTop, 48, archH);

    // Pointed volcanic forge arch crown
    ctx.beginPath();
    ctx.moveTo(ax, archTop + 90);
    ctx.quadraticCurveTo(ax + 194, archTop - 45, ax + 388, archTop + 90);
    ctx.lineTo(ax + 388, archTop + 132);
    ctx.quadraticCurveTo(ax + 194, archTop + 8, ax, archTop + 132);
    ctx.closePath();
    ctx.fill();

    // Brass arch keystone & glowing forge furnace medallion
    ctx.fillStyle = 'rgba(180, 83, 9, 0.45)';
    ctx.fillRect(ax + 178, archTop + 14, 32, 38);
    const pulse = 0.5 + Math.sin(time * 2.8 + ax * 0.01) * 0.3;
    ctx.fillStyle = pal.magmaBright;
    ctx.globalAlpha = pulse * 0.55;
    ctx.beginPath();
    ctx.arc(ax + 194, archTop + 33, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Hanging iron foundry crucible vat every other arch
    if (Math.floor(ax / archSpacing) % 2 === 1) {
      const vatX = ax + 194;
      const vatY = f - 415 + Math.sin(time * 1.4 + ax) * 5;
      ctx.strokeStyle = 'rgba(42, 32, 30, 0.8)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(vatX - 24, archTop + 40);
      ctx.lineTo(vatX - 24, vatY);
      ctx.moveTo(vatX + 24, archTop + 40);
      ctx.lineTo(vatX + 24, vatY);
      ctx.stroke();

      // Cast-iron crucible bucket glowing with molten ore
      ctx.fillStyle = '#211412';
      ctx.beginPath();
      ctx.moveTo(vatX - 36, vatY);
      ctx.lineTo(vatX + 36, vatY);
      ctx.lineTo(vatX + 26, vatY + 38);
      ctx.lineTo(vatX - 26, vatY + 38);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = pal.magmaBright;
      ctx.fillRect(vatX - 30, vatY - 4, 60, 6);
      ctx.fillStyle = pal.magmaCore;
      ctx.fillRect(vatX - 20, vatY - 3, 40, 2.5);
    }
  }

  // 2. SUBTERRANEAN CUTAWAY VOLCANIC LAVA-TUBE BACKDROP (below floorY!)
  // Gives every underground lava-tube chamber a rich recessed basalt cavern wall, glowing pressure pipes & brass bulkhead ribs!
  const subTop = f + 60;
  const subH = worldH - subTop;
  if (subH > 120) {
    const subBgGrad = ctx.createLinearGradient(0, subTop, 0, worldH);
    subBgGrad.addColorStop(0, '#120705');
    subBgGrad.addColorStop(0.55, '#1e0b07');
    subBgGrad.addColorStop(1, '#3b1308');
    ctx.fillStyle = subBgGrad;
    ctx.fillRect(0, subTop, worldW, subH);

    // Repeating subterranean lava-tube arched ribs & glowing geothermal pipes
    const ribSpan = 260;
    for (let rx = 80; rx < worldW - 80; rx += ribSpan) {
      // Recessed cavern vault arch
      ctx.strokeStyle = 'rgba(68, 34, 24, 0.55)';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(rx + ribSpan * 0.5, subTop + 170, 110, Math.PI, Math.PI * 2);
      ctx.stroke();

      // Vertical riveted brass pressure pipe running down underground wall
      ctx.fillStyle = 'rgba(54, 30, 22, 0.72)';
      ctx.fillRect(rx, subTop + 10, 16, subH - 20);
      ctx.fillStyle = 'rgba(180, 83, 9, 0.45)';
      for (let py = subTop + 44; py < worldH - 40; py += 76) {
        ctx.fillRect(rx - 3, py, 22, 8);
      }

      // Glowing horizontal magma conduit vein along subterranean wall
      const pGlow = 0.4 + Math.sin(time * 3.2 + rx * 0.02) * 0.25;
      ctx.fillStyle = pal.magmaMid;
      ctx.globalAlpha = pGlow;
      ctx.fillRect(rx + 26, subTop + 210, ribSpan - 36, 4);
      ctx.fillStyle = pal.magmaCore;
      ctx.globalAlpha = pGlow * 0.6;
      ctx.fillRect(rx + 36, subTop + 211, ribSpan - 56, 1.5);
      ctx.globalAlpha = 1;
    }
  }

  // 3. BOSS ARENA BACKDROP MONUMENT (Giant Foundry Smelter Gate & Molten Anvil Crest)
  if (stage.bossZoneStartX > 0) {
    const centerX = Math.min(worldW - 380, stage.bossZoneStartX + (worldW - stage.bossZoneStartX) * 0.5);
    const gateW = 360;
    const gateH = 380;
    const gateY = f - gateH;

    // Colossal riveted obsidian furnace gate behind boss arena
    ctx.fillStyle = 'rgba(20, 8, 6, 0.72)';
    ctx.beginPath();
    ctx.moveTo(centerX - gateW * 0.5, f);
    ctx.lineTo(centerX - gateW * 0.5, gateY + 120);
    ctx.quadraticCurveTo(centerX, gateY - 60, centerX + gateW * 0.5, gateY + 120);
    ctx.lineTo(centerX + gateW * 0.5, f);
    ctx.closePath();
    ctx.fill();

    // Inner incandescent forge grate glow
    const gatePulse = 0.65 + Math.sin(time * 2.6) * 0.25;
    const gGrad = ctx.createRadialGradient(centerX, f - 140, 18, centerX, f - 140, 180);
    gGrad.addColorStop(0, `rgba(254, 240, 138, ${0.38 * gatePulse})`);
    gGrad.addColorStop(0.5, `rgba(234, 88, 12, ${0.22 * gatePulse})`);
    gGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gGrad;
    ctx.fillRect(centerX - 180, gateY, 360, gateH);

    // Iron smelter portcullis bars
    ctx.fillStyle = 'rgba(34, 18, 15, 0.8)';
    for (let bx = centerX - 120; bx <= centerX + 120; bx += 30) {
      ctx.fillRect(bx - 3, gateY + 85, 6, gateH - 85);
    }
    ctx.fillRect(centerX - 135, f - 210, 270, 8);
    ctx.fillRect(centerX - 135, f - 120, 270, 8);
  }

  ctx.restore();
}

/**
 * Screen-Space Foreground Layer ON TOP of gameplay for Brimstone Sanctum:
 *  - Silhouetted hanging volcanic ceiling stalactites & swinging foundry chain hooks along top edge
 *  - Rising glowing ember haze & subtle magma heat-glow along bottom edge
 */
export function drawBrimstoneForeground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number,
  _camY = 0
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getBrimstonePalette(roomNum);

  ctx.save();

  // 1. Subtle Top Foreground Silhouetted Basalt Stalactites & Hanging Foundry Chain Links (1.22x parallax)
  const fgScroll = camX * 1.22;
  const span = 420;
  const start = -((fgScroll % span) + span) % span - span;
  ctx.fillStyle = 'rgba(14, 5, 4, 0.72)';
  for (let sx = start; sx < viewportW + span; sx += span) {
    const idx = Math.abs(Math.floor((sx + fgScroll) / span));
    // Jagged upper volcanic cave teeth (kept compact <= 48px so combat visibility is never obstructed)
    const toothH = 26 + (idx % 3) * 10;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx + 28, toothH);
    ctx.lineTo(sx + 54, 10);
    ctx.lineTo(sx + 84, toothH + 8);
    ctx.lineTo(sx + 114, 0);
    ctx.closePath();
    ctx.fill();

    // Foreground dangling iron chain link hook (swaying gently)
    if (idx % 2 === 0) {
      const sway = Math.sin(time * 1.6 + idx) * 7;
      const cx = sx + 260;
      const cLen = 58 + (idx % 3) * 16;
      ctx.strokeStyle = 'rgba(20, 9, 8, 0.78)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx + sway, cLen);
      ctx.stroke();
    }
  }

  // 2. Warm Rising Magma Up-Glow along Bottom Viewport Margin
  const glowH = viewportH * (roomNum === 5 ? 0.18 : 0.13);
  const botGrad = ctx.createLinearGradient(0, viewportH - glowH, 0, viewportH);
  botGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
  botGrad.addColorStop(1, roomNum === 5 ? 'rgba(249, 115, 22, 0.24)' : 'rgba(194, 65, 12, 0.17)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, viewportH - glowH, viewportW, glowH);

  // 3. Fast Foreground Rising Ember Sparks (1.35x parallax)
  for (let i = 0; i < 18; i++) {
    const ex = ((i * 217 - camX * 1.35 + Math.sin(time * 1.8 + i) * 28) % (viewportW + 80));
    const wx = ex < -40 ? ex + viewportW + 80 : ex;
    const ey = viewportH - (((i * 97 + time * (42 + (i % 4) * 16)) % (viewportH + 60)));
    ctx.fillStyle = i % 2 === 0 ? pal.magmaCore : pal.magmaBright;
    ctx.globalAlpha = 0.45 + 0.35 * Math.sin(time * 4 + i);
    ctx.fillRect(wx, ey, 2.5, 2.5);
  }

  ctx.restore();
}

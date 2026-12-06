import { frontLayerShiftY, frontScroll } from './frontOcclusion';
import { StageDef } from './types';
import { getNecroPalette } from './necropolisTiles';

/**
 * Per-Stage Parallax Backdrop for Weeping Necropolis (Stages 1–5):
 *  - Stage 1: Moonlit Graveyard & Tomb Rows (Cyan crescent moon, weeping willow skyline, crooked headstones)
 *  - Stage 2: Slumbering Tombs & Wailing Belfry (Amethyst choir moon, twin gothic bell-towers & flying buttresses)
 *  - Stage 3: Sunken Catacombs & Cultist Offerings (Teal mist-orb, sunken ossuary vault domes & soul-mist canyon)
 *  - Stage 4: Mausoleum of the Ancient Slumber (Royal violet halo moon, weeping-angel spires & marble pantheon)
 *  - Stage 5: Altar of the Arch-Lich Vespera (Colossal teal-violet Soul-Eclipse Phylactery Moon & bone spires)
 */
export function drawNecropolisParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getNecroPalette(roomNum);
  const theme = stage.theme;

  // 1. Deep nocturnal / catacomb sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, viewportH);
  skyGrad.addColorStop(0, theme.skyTop);
  skyGrad.addColorStop(0.62, theme.skyBottom);
  skyGrad.addColorStop(1, pal.stoneDark);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewportW, viewportH);

  // 2. Twinkling spectral stars / drifting cavern motes
  for (let i = 0; i < 42; i++) {
    const sx = ((i * 197 + 41) - camX * 0.03) % (viewportW + 80);
    const wrappedX = sx < -40 ? sx + viewportW + 80 : sx;
    const sy = ((i * 89 + 23) % Math.floor(viewportH * 0.56));
    const tw = 0.25 + 0.55 * Math.abs(Math.sin(time * (1.1 + (i % 4) * 0.35) + i * 1.7));
    ctx.fillStyle = i % 5 === 0 ? pal.glow : '#e2e8f0';
    ctx.globalAlpha = tw * 0.65;
    ctx.fillRect(wrappedX, sy, i % 3 === 0 ? 2.4 : 1.5, i % 3 === 0 ? 2.4 : 1.5);
  }
  ctx.globalAlpha = 1;

  // 3. Stage-specific Celestial Moon / Soul-Eclipse
  const moonX = viewportW * (roomNum === 5 ? 0.5 : 0.72) - camX * 0.025;
  const moonY = viewportH * (roomNum === 5 ? 0.24 : 0.2);
  const moonR = roomNum === 5 ? 74 : roomNum === 2 ? 56 : 48;

  // Outer ghostly moon halo
  const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.3, moonX, moonY, moonR * 2.9);
  halo.addColorStop(0, pal.glowSoft);
  halo.addColorStop(0.5, roomNum === 5 ? 'rgba(168, 85, 247, 0.16)' : 'rgba(56, 189, 248, 0.08)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR * 2.9, 0, Math.PI * 2);
  ctx.fill();

  if (roomNum === 5) {
    // Stage 5: Arch-Lich Vespera's Soul-Eclipse Phylactery Moon + Rotating Rune Halo
    ctx.save();
    ctx.translate(moonX, moonY);
    ctx.strokeStyle = 'rgba(94, 234, 212, 0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 8]);
    ctx.rotate(time * 0.12);
    ctx.beginPath();
    ctx.arc(0, 0, moonR + 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.fillStyle = '#090314';
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR + 1, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = theme.moonColor;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
    // Subtle craters
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.beginPath();
    ctx.arc(moonX - moonR * 0.25, moonY - moonR * 0.12, moonR * 0.22, 0, Math.PI * 2);
    ctx.arc(moonX + moonR * 0.28, moonY + moonR * 0.22, moonR * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Far Parallax Skyline: Domed Mausoleums, Gothic Belfry Spires & Jagged Hills
  const farScroll = camX * 0.14;
  ctx.fillStyle = theme.parallaxColor;
  const farSpan = 420;
  const farStart = -((farScroll % farSpan) + farSpan) % farSpan - farSpan;
  for (let bx = farStart; bx < viewportW + farSpan; bx += farSpan) {
    const idx = Math.abs(Math.floor((bx + farScroll) / farSpan));
    const baseY = viewportH * 0.78;
    // Rolling cemetery hill
    ctx.beginPath();
    ctx.moveTo(bx, viewportH);
    ctx.lineTo(bx, baseY);
    ctx.quadraticCurveTo(bx + farSpan * 0.5, baseY - 68 - (idx % 3) * 26, bx + farSpan, baseY + 8);
    ctx.lineTo(bx + farSpan, viewportH);
    ctx.closePath();
    ctx.fill();

    // Distant mausoleum dome or gothic bell-tower silhouette
    if (roomNum === 2 || roomNum === 5) {
      const tx = bx + 150;
      const th = 195 + (idx % 2) * 55;
      ctx.fillRect(tx, baseY - th, 54, th + 60);
      ctx.beginPath();
      ctx.moveTo(tx - 8, baseY - th);
      ctx.lineTo(tx + 27, baseY - th - 68);
      ctx.lineTo(tx + 62, baseY - th);
      ctx.closePath();
      ctx.fill();
      // Glowing arched belfry lancet window
      ctx.fillStyle = theme.windowColor;
      ctx.fillRect(tx + 18, baseY - th + 28, 18, 42);
      ctx.fillStyle = theme.parallaxColor;
    } else {
      // Domed necropolis mausoleum + iron cross finial
      const mx = bx + 130;
      ctx.fillRect(mx, baseY - 96, 110, 130);
      ctx.beginPath();
      ctx.arc(mx + 55, baseY - 96, 52, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(mx + 53, baseY - 170, 4, 26);
      ctx.fillRect(mx + 44, baseY - 162, 22, 4);
      ctx.fillStyle = theme.windowColor;
      ctx.fillRect(mx + 22, baseY - 68, 14, 34);
      ctx.fillRect(mx + 74, baseY - 68, 14, 34);
      ctx.fillStyle = theme.parallaxColor;
    }
  }

  // 5. Mid Parallax: Weeping Willow Silhouettes & Crooked Gravestone Ridges
  const midScroll = camX * 0.28;
  const midSpan = 340;
  const midStart = -((midScroll % midSpan) + midSpan) % midSpan - midSpan;
  ctx.fillStyle = pal.stoneDark;
  for (let gx = midStart; gx < viewportW + midSpan; gx += midSpan) {
    const idx = Math.abs(Math.floor((gx + midScroll) / midSpan));
    const groundY = viewportH * 0.84;

    // Crooked gravestones & crosses
    for (let k = 0; k < 4; k++) {
      const tx = gx + 34 + k * 76;
      const tilt = ((idx + k) % 2 === 0 ? 1 : -1) * 0.11;
      const th = 32 + ((idx * 13 + k * 19) % 26);
      ctx.save();
      ctx.translate(tx, groundY);
      ctx.rotate(tilt);
      if (k === 2) {
        // Stone cemetery cross
        ctx.fillRect(-4, -th - 12, 8, th + 16);
        ctx.fillRect(-15, -th + 2, 30, 7);
      } else {
        // Arched headstone
        ctx.fillRect(-12, -th, 24, th + 10);
        ctx.beginPath();
        ctx.arc(0, -th, 12, Math.PI, 0);
        ctx.fill();
      }
      ctx.restore();
    }

    // Weeping willow tree silhouette on alternating spans (Stages 1 & 4)
    if ((roomNum === 1 || roomNum === 4) && idx % 2 === 0) {
      const wx = gx + 210;
      ctx.fillStyle = pal.stoneDark;
      ctx.fillRect(wx - 11, groundY - 140, 22, 160);
      ctx.beginPath();
      ctx.arc(wx, groundY - 148, 66, Math.PI * 0.9, Math.PI * 0.1);
      ctx.fill();
      // Swaying silhouette weeping willow curtains
      ctx.strokeStyle = pal.stoneDark;
      ctx.lineWidth = 4;
      for (let f = -54; f <= 54; f += 14) {
        const sway = Math.sin(time * 1.4 + f * 0.1 + idx) * 6;
        ctx.beginPath();
        ctx.moveTo(wx + f, groundY - 142);
        ctx.quadraticCurveTo(wx + f + sway * 0.5, groundY - 72, wx + f + sway, groundY - 12);
        ctx.stroke();
      }
    }
  }

  // 6. Drifting spectral cemetery mist ribbons across lower horizon
  for (let layer = 0; layer < 2; layer++) {
    const mistY = viewportH * (0.7 + layer * 0.12);
    const shift = ((time * (18 + layer * 10) + camX * (0.18 + layer * 0.12)) % 360 + 360) % 360;
    ctx.fillStyle = pal.glowSoft;
    ctx.globalAlpha = 0.24 - layer * 0.06;
    for (let mx = -360 - shift; mx < viewportW + 360; mx += 360) {
      ctx.beginPath();
      ctx.ellipse(mx + 180, mistY, 210, 34 + layer * 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * World-Space Architecture for Weeping Necropolis:
 *  - Below `floorY`: Cutaway subterranean ossuary catacombs, skull-niche vaults, dangling tree roots,
 *    flickering soul-lamps, and glowing River Styx basin at the bottom of the map!
 *  - Above `floorY`: Per-stage landmarks (Weeping Willows & Gates / Wailing Belfry Giant Bells /
 *    Sunken Catacomb Offering Columns / Royal Weeping-Angel Colonnade / Arch-Lich Vespera's Floating Phylactery Obelisk).
 */
export function drawNecropolisArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number,
  skipSurface = false
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getNecroPalette(roomNum);
  const worldW = stage.worldWidth;
  const worldH = stage.worldHeight;
  const floorY = stage.floorY;

  // =========================================================================
  // PART A: SUBTERRANEAN CUTAWAY CATACOMBS & RIVER STYX (y >= floorY + 10)
  // =========================================================================
  if (worldH > floorY + 140) {
    const subTop = floorY + 12;
    const subH = worldH - subTop;

    // Deep subterranean masonry wall backdrop
    const subGrad = ctx.createLinearGradient(0, subTop, 0, worldH);
    subGrad.addColorStop(0, '#0a0f16');
    subGrad.addColorStop(0.55, pal.stoneDark);
    subGrad.addColorStop(1, '#04080d');
    ctx.fillStyle = subGrad;
    ctx.fillRect(0, subTop, worldW, subH);

    // Repeating vaulted catacomb burial arches + skull-niche ossuary shelves
    const archSpan = 260;
    for (let ax = 60; ax < worldW - 40; ax += archSpan) {
      // Recessed burial crypt vault
      ctx.fillStyle = 'rgba(4, 7, 12, 0.72)';
      ctx.beginPath();
      ctx.moveTo(ax, worldH - 36);
      ctx.lineTo(ax, subTop + 92);
      ctx.arc(ax + 96, subTop + 92, 96, Math.PI, 0);
      ctx.lineTo(ax + 192, worldH - 36);
      ctx.closePath();
      ctx.fill();

      // Vaulted stone arch trim
      ctx.strokeStyle = pal.stoneMid;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(ax + 96, subTop + 92, 96, Math.PI, 0);
      ctx.stroke();

      // Stacked bone-niche shelves inside each burial alcove
      ctx.fillStyle = pal.stoneDark;
      for (let shelfY = subTop + 135; shelfY < worldH - 70; shelfY += 76) {
        ctx.fillRect(ax + 20, shelfY, 152, 6);
        // Subtle bleached skull silhouettes resting along the shelf
        ctx.fillStyle = 'rgba(217, 212, 197, 0.26)';
        for (let sx = ax + 34; sx < ax + 162; sx += 24) {
          ctx.beginPath();
          ctx.arc(sx, shelfY - 6, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = pal.stoneDark;
      }

      // Dangling graveyard tree roots piercing through the crypt ceiling
      ctx.strokeStyle = 'rgba(45, 58, 56, 0.65)';
      ctx.lineWidth = 2.5;
      for (let r = 0; r < 3; r++) {
        const rx = ax + 38 + r * 58;
        const rLen = 36 + ((ax + r * 31) % 44);
        ctx.beginPath();
        ctx.moveTo(rx, subTop);
        ctx.quadraticCurveTo(rx + (r % 2 === 0 ? 12 : -12), subTop + rLen * 0.5, rx + 4, subTop + rLen);
        ctx.stroke();
      }

      // Flickering teal/amethyst soul-lamp mounted between arches
      const lampX = ax + 226;
      const lampY = subTop + 150;
      const flick = 0.65 + Math.sin(time * 4.2 + ax * 0.02) * 0.3;
      const lGlow = ctx.createRadialGradient(lampX, lampY, 2, lampX, lampY, 44);
      lGlow.addColorStop(0, pal.glowSoft);
      lGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = lGlow;
      ctx.globalAlpha = flick;
      ctx.beginPath();
      ctx.arc(lampX, lampY, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = pal.iron;
      ctx.fillRect(lampX - 5, lampY - 8, 10, 14);
      ctx.fillStyle = pal.glow;
      ctx.fillRect(lampX - 3, lampY - 5, 6, 8);
    }

    // Glowing River Styx water shimmer along the very bottom of the catacombs
    const styxY = worldH - 42;
    const styxGrad = ctx.createLinearGradient(0, styxY, 0, worldH);
    styxGrad.addColorStop(0, pal.glowSoft);
    styxGrad.addColorStop(0.35, pal.styxMid);
    styxGrad.addColorStop(1, pal.styxDeep);
    ctx.fillStyle = styxGrad;
    ctx.fillRect(0, styxY, worldW, 42);

    ctx.strokeStyle = pal.styxBright;
    ctx.globalAlpha = 0.4;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let wx = 0; wx <= worldW; wx += 48) {
      const wy = styxY + 4 + Math.sin(time * 2.5 + wx * 0.025) * 3;
      if (wx === 0) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // =========================================================================
  // PART B: ABOVE-FLOOR PER-STAGE BESPOKE NECROPOLIS LANDMARKS
  // =========================================================================
  // bg v3: when the new 12-layer background is on (any room), it replaces these above-floor landmarks.
  // OLD background (or the new art off) draws them exactly as before.
  if (skipSurface) return;
  if (roomNum === 1) {
    if (!skipSurface) {
    // Stage 1: Giant Weeping Willows, Wrought-Iron Cemetery Gates & Mossy Mausoleums
    for (let x = 220; x < worldW - 220; x += 560) {
      // Colossal ancient willow trunk & drooping spectral curtains behind the playfield
      ctx.fillStyle = 'rgba(18, 28, 36, 0.72)';
      ctx.fillRect(x - 24, floorY - 520, 48, 520);
      ctx.beginPath();
      ctx.arc(x, floorY - 520, 155, Math.PI * 0.92, Math.PI * 0.08);
      ctx.fill();

      // Swaying translucent willow curtains
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 3;
      for (let f = -130; f <= 130; f += 26) {
        const sway = Math.sin(time * 1.4 + (x + f) * 0.015) * 10;
        ctx.beginPath();
        ctx.moveTo(x + f, floorY - 505);
        ctx.quadraticCurveTo(x + f + sway * 0.5, floorY - 310, x + f + sway, floorY - 120);
        ctx.stroke();
      }

      // Wrought-iron graveyard gate archway between willows
      const gx = x + 280;
      ctx.strokeStyle = 'rgba(51, 74, 96, 0.55)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(gx - 78, floorY);
      ctx.lineTo(gx - 78, floorY - 210);
      ctx.arc(gx, floorY - 210, 78, Math.PI, 0);
      ctx.lineTo(gx + 78, floorY);
      ctx.stroke();
      // Iron cross finial on top of gate
      ctx.fillStyle = 'rgba(89, 122, 150, 0.65)';
      ctx.fillRect(gx - 3, floorY - 325, 6, 38);
      ctx.fillRect(gx - 16, floorY - 312, 32, 5);
    }
    }
  } else if (roomNum === 2) {
    // Stage 2: Wailing Belfry Towering Bell-Shaft Arches & Giant Swaying Funeral Bells
    for (let x = 280; x < worldW - 220; x += 480) {
      // Tall stone belfry nave columns
      ctx.fillStyle = 'rgba(38, 30, 61, 0.68)';
      ctx.fillRect(x - 28, 120, 56, floorY - 120);

      // Pointed gothic arch connecting towers
      ctx.strokeStyle = 'rgba(91, 75, 130, 0.52)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(x, 360);
      ctx.quadraticCurveTo(x + 240, 140, x + 480, 360);
      ctx.stroke();

      // Giant bronze funeral bell swaying in the belfry shaft
      const bx = x + 240;
      const pivotY = 230;
      const swing = Math.sin(time * 1.35 + x * 0.01) * 0.12;
      ctx.save();
      ctx.translate(bx, pivotY);
      ctx.rotate(swing);
      ctx.strokeStyle = 'rgba(138, 122, 179, 0.55)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -140);
      ctx.lineTo(0, 72);
      ctx.stroke();

      // Bell silhouette
      ctx.fillStyle = 'rgba(82, 66, 118, 0.78)';
      ctx.beginPath();
      ctx.moveTo(-18, 70);
      ctx.quadraticCurveTo(-48, 145, -58, 186);
      ctx.lineTo(58, 186);
      ctx.quadraticCurveTo(48, 145, 18, 70);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(184, 155, 106, 0.55)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Faint amethyst sonic tolling ripple
      const ripple = (time * 0.7 + x * 0.004) % 1;
      ctx.strokeStyle = `rgba(167, 139, 250, ${(1 - ripple) * 0.25})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 182, 42 + ripple * 90, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  } else if (roomNum === 3) {
    // Stage 3: Sunken Catacombs Monumental Ossuary Rib-Pillars & Chained Offering Braziers
    for (let x = 240; x < worldW - 200; x += 440) {
      // Towering catacomb skull-pillar
      ctx.fillStyle = 'rgba(20, 44, 48, 0.74)';
      ctx.fillRect(x - 32, 120, 64, floorY - 120);
      ctx.strokeStyle = 'rgba(68, 126, 135, 0.45)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x - 32, 120, 64, floorY - 120);

      // Glowing jade rune totem strips inlaid in pillar
      const gPulse = 0.35 + Math.sin(time * 2.4 + x * 0.01) * 0.25;
      ctx.fillStyle = `rgba(45, 212, 191, ${gPulse})`;
      ctx.fillRect(x - 4, 240, 8, floorY - 360);

      // Suspended cultist offering brazier hanging on chains
      const cx = x + 220;
      const cy = floorY - 360 + Math.sin(time * 1.5 + x) * 6;
      ctx.strokeStyle = 'rgba(95, 139, 145, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 26, 80);
      ctx.lineTo(cx - 26, cy);
      ctx.moveTo(cx + 26, 80);
      ctx.lineTo(cx + 26, cy);
      ctx.stroke();

      ctx.fillStyle = 'rgba(23, 46, 51, 0.9)';
      ctx.beginPath();
      ctx.moveTo(cx - 34, cy);
      ctx.lineTo(cx + 34, cy);
      ctx.lineTo(cx + 20, cy + 22);
      ctx.lineTo(cx - 20, cy + 22);
      ctx.closePath();
      ctx.fill();

      // Teal spectral offering flame
      const fGrad = ctx.createRadialGradient(cx, cy - 12, 4, cx, cy - 12, 56);
      fGrad.addColorStop(0, 'rgba(153, 246, 228, 0.65)');
      fGrad.addColorStop(0.5, 'rgba(45, 212, 191, 0.22)');
      fGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = fGrad;
      ctx.beginPath();
      ctx.arc(cx, cy - 12, 56, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (roomNum === 4) {
    // Stage 4: Royal Mausoleum Weeping-Angel Statues & Gilded Sarcophagus Niches
    for (let x = 260; x < worldW - 220; x += 520) {
      // Marble colonnade arch
      ctx.fillStyle = 'rgba(44, 27, 64, 0.72)';
      ctx.fillRect(x - 26, 160, 52, floorY - 160);
      ctx.fillStyle = 'rgba(212, 166, 83, 0.35)';
      ctx.fillRect(x - 32, 160, 64, 10);

      // Tall carved Weeping Angel statue centered in the alcove
      const ax = x + 260;
      const ay = floorY - 38;
      ctx.fillStyle = 'rgba(75, 47, 107, 0.58)';
      // Pedestal
      ctx.fillRect(ax - 44, ay - 62, 88, 100);
      // Outstretched stone wings
      ctx.beginPath();
      ctx.moveTo(ax, ay - 220);
      ctx.quadraticCurveTo(ax - 92, ay - 300, ax - 118, ay - 155);
      ctx.quadraticCurveTo(ax - 62, ay - 140, ax - 18, ay - 165);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ax, ay - 220);
      ctx.quadraticCurveTo(ax + 92, ay - 300, ax + 118, ay - 155);
      ctx.quadraticCurveTo(ax + 62, ay - 140, ax + 18, ay - 165);
      ctx.closePath();
      ctx.fill();
      // Draped figure & bowed head
      ctx.beginPath();
      ctx.moveTo(ax - 24, ay - 62);
      ctx.lineTo(ax - 15, ay - 235);
      ctx.lineTo(ax + 15, ay - 235);
      ctx.lineTo(ax + 24, ay - 62);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ax, ay - 252, 15, 0, Math.PI * 2);
      ctx.fill();

      // Glowing violet spectral tears falling from statue's eyes
      const tearY = ay - 244 + ((time * 52 + x) % 120);
      ctx.fillStyle = 'rgba(192, 132, 252, 0.65)';
      ctx.beginPath();
      ctx.arc(ax - 4, tearY, 2.5, 0, Math.PI * 2);
      ctx.arc(ax + 4, tearY + 14, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Stage 5: Final Boss · Arch-Lich Vespera's Floating Soul Phylactery Obelisk & Bone-Rib Cathedral!
    const centerX = worldW * 0.5;

    // Towering curving Bone-Rib Cathedral Arches framing the entire sanctuary
    ctx.strokeStyle = 'rgba(214, 223, 217, 0.24)';
    ctx.lineWidth = 18;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const baseX = centerX + side * (250 + i * 210);
        ctx.beginPath();
        ctx.moveTo(baseX, floorY);
        ctx.quadraticCurveTo(baseX - side * 120, floorY - 460, centerX + side * (60 + i * 50), 120);
        ctx.stroke();
      }
    }

    // Floating Colossal Soul Phylactery Obelisk behind Vespera's Altar
    const bob = Math.sin(time * 1.6) * 14;
    const obY = floorY - 430 + bob;

    // Radiant necromantic aura
    const aura = ctx.createRadialGradient(centerX, obY, 20, centerX, obY, 270);
    aura.addColorStop(0, 'rgba(94, 234, 212, 0.42)');
    aura.addColorStop(0.45, 'rgba(168, 85, 247, 0.22)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(centerX, obY, 270, 0, Math.PI * 2);
    ctx.fill();

    // Orbiting necromantic rune rings
    ctx.save();
    ctx.translate(centerX, obY);
    ctx.strokeStyle = 'rgba(94, 234, 212, 0.5)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 155, 42, Math.sin(time * 0.5) * 0.16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 120, 32, -Math.sin(time * 0.65) * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Faceted Obsidian & Teal Soul-Crystal Obelisk
    ctx.fillStyle = '#180c2e';
    ctx.beginPath();
    ctx.moveTo(centerX, obY - 175);
    ctx.lineTo(centerX + 54, obY - 45);
    ctx.lineTo(centerX + 38, obY + 135);
    ctx.lineTo(centerX, obY + 195);
    ctx.lineTo(centerX - 38, obY + 135);
    ctx.lineTo(centerX - 54, obY - 45);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Inner glowing soul-core diamond
    ctx.fillStyle = 'rgba(94, 234, 212, 0.78)';
    ctx.beginPath();
    ctx.moveTo(centerX, obY - 62);
    ctx.lineTo(centerX + 22, obY);
    ctx.lineTo(centerX, obY + 62);
    ctx.lineTo(centerX - 22, obY);
    ctx.closePath();
    ctx.fill();
  }
}

/**
 * Screen-Space Foreground Atmosphere for Weeping Necropolis:
 *  - Floating spectral soul-wisps / pale willow dust
 *  - Deepening subterranean catacomb fog vignette when descending below `floorY`
 */
export function drawNecropolisForeground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number,
  camY = 0
): void {
  const roomNum = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
  const pal = getNecroPalette(roomNum);

  ctx.save();

  // Floating spectral soul-wisps drifting lazily across the screen
  for (let i = 0; i < 20; i++) {
    const speedX = 14 + (i % 5) * 6;
    const rawX = ((i * 173) - frontScroll(0.45) + time * speedX * (i % 2 === 0 ? 1 : -0.6)) % (viewportW + 80);
    const wx = rawX < -40 ? rawX + viewportW + 80 : rawX;
    const baseY = ((i * 97 + 40) % viewportH);
    const wy = baseY + Math.sin(time * (1.2 + (i % 3) * 0.4) + i) * 18 + frontLayerShiftY();
    const r = 2 + (i % 3) * 1.2;

    const wGlow = ctx.createRadialGradient(wx, wy, 0.5, wx, wy, r * 4.5);
    wGlow.addColorStop(0, pal.glow);
    wGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = wGlow;
    ctx.globalAlpha = 0.28 + Math.sin(time * 2.3 + i) * 0.14;
    ctx.beginPath();
    ctx.arc(wx, wy, r * 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Subterranean catacomb darkness & teal-violet mist vignette when camera descends below floorY
  const subDepth = Math.max(0, Math.min(1, (camY + viewportH * 0.55 - stage.floorY) / 420));
  if (subDepth > 0.04) {
    const vig = ctx.createRadialGradient(
      viewportW * 0.5,
      viewportH * 0.5,
      viewportW * 0.28,
      viewportW * 0.5,
      viewportH * 0.5,
      viewportW * 0.72
    );
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, `rgba(4, 14, 22, ${0.46 * subDepth})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewportW, viewportH);
  }

  ctx.restore();
}

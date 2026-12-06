import { FRONT_SLOT, frontLayerShiftX, frontLayerShiftY, frontOcclusionAlpha, frontScroll, frontTileSlot } from './frontOcclusion';
import { StageDef } from './types';

function drawGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  teeth: number,
  angle: number,
  strokeColor: string,
  fillColor: string,
  lineWidth = 2.2
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.28) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.78) / teeth) * Math.PI * 2;
    const rOut = r * 1.12;
    const rIn = r * 0.94;
    if (i === 0) ctx.moveTo(Math.cos(a0) * rIn, Math.sin(a0) * rIn);
    else ctx.lineTo(Math.cos(a0) * rIn, Math.sin(a0) * rIn);
    ctx.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
    ctx.lineTo(Math.cos(a2) * rOut, Math.sin(a2) * rOut);
    ctx.lineTo(Math.cos(a3) * rIn, Math.sin(a3) * rIn);
  }
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = lineWidth;
  ctx.stroke();

  // Inner hub & spokes
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.stroke();
  for (let s = 0; s < 6; s++) {
    const a = (s / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.24, Math.sin(a) * r * 0.24);
    ctx.lineTo(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68);
    ctx.stroke();
  }
  ctx.restore();
}

function drawFloatingDoorway(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  frameColor: string,
  portalInner: string,
  portalEdge: string,
  time: number
): void {
  ctx.save();
  const pulse = 0.72 + Math.sin(time * 2.4 + x * 0.01) * 0.24;
  // Outer prism shimmer
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, portalInner);
  g.addColorStop(0.55, portalEdge);
  g.addColorStop(1, 'rgba(15, 23, 42, 0.2)');
  ctx.globalAlpha = pulse;
  ctx.fillStyle = g;
  ctx.fillRect(x + 4, y + 4, w - 8, h - 8);

  // Diagonal mirror reflection streak
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.18, y + 5);
  ctx.lineTo(x + w * 0.44, y + 5);
  ctx.lineTo(x + w * 0.14, y + h - 5);
  ctx.lineTo(x + 5, y + h - 5);
  ctx.closePath();
  ctx.fill();

  ctx.globalAlpha = 0.88;
  ctx.strokeStyle = frameColor;
  ctx.lineWidth = 2.6;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
  ctx.restore();
}

function drawClockDial(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  rimColor: string,
  glowColor: string,
  time: number,
  reverse = false
): void {
  ctx.save();
  ctx.translate(cx, cy);
  const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 1.25);
  g.addColorStop(0, glowColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.4;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? r * 0.72 : r * 0.84;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
    ctx.lineTo(Math.cos(a) * r * 0.96, Math.sin(a) * r * 0.96);
    ctx.stroke();
  }

  const dir = reverse ? -1 : 1;
  // Hour & minute hands
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(time * 0.28 * dir) * r * 0.5, Math.sin(time * 0.28 * dir) * r * 0.5);
  ctx.stroke();

  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(time * 1.45 * dir) * r * 0.78, Math.sin(time * 1.45 * dir) * r * 0.78);
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawParadoxParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const room = stage.roomNumber ?? 1;
  ctx.save();

  // ── 1. STAGE-UNIQUE PARADOX RIFT SKY GRADIENT ──
  const sky = ctx.createLinearGradient(0, 0, 0, viewportH);
  if (room === 1) {
    // Rift I: Spectral Ghost Galleon — Astral Indigo Sea-Rift
    sky.addColorStop(0, '#040718');
    sky.addColorStop(0.45, '#111b3d');
    sky.addColorStop(0.82, '#133a4e');
    sky.addColorStop(1, '#091829');
  } else if (room === 2) {
    // Rift II: Inverted Escher Clocktower Manor — Velvet Plum-Violet
    sky.addColorStop(0, '#0c051c');
    sky.addColorStop(0.46, '#231144');
    sky.addColorStop(0.82, '#3b1854');
    sky.addColorStop(1, '#150826');
  } else if (room === 3) {
    // Rift III: Glitched Chronos-Neon Datascape — Ultraviolet Vaporwave
    sky.addColorStop(0, '#050214');
    sky.addColorStop(0.44, '#1b0b38');
    sky.addColorStop(0.78, '#3b0764');
    sky.addColorStop(1, '#0c122e');
  } else if (room === 4) {
    // Rift IV: Timeless Drowned Observatory — Abyssal Sapphire-Teal Stasis
    sky.addColorStop(0, '#020b1c');
    sky.addColorStop(0.45, '#0b2247');
    sky.addColorStop(0.82, '#134e5e');
    sky.addColorStop(1, '#061326');
  } else {
    // Rift V: Shattered Paradox Sanctum — Obsidian-Gold Astral Eclipse Void
    sky.addColorStop(0, '#04020d');
    sky.addColorStop(0.42, '#180c36');
    sky.addColorStop(0.75, '#2e1065');
    sky.addColorStop(1, '#0a192f');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, viewportW, viewportH);

  // ── 2. TWINKLING FRACTURED PRISM STARS & FLOATING MIRROR SHARDS ──
  for (let i = 0; i < 42; i++) {
    const sx = ((i * 197.3 - camX * 0.03) % (viewportW + 80) + (viewportW + 80)) % (viewportW + 80) - 40;
    const sy = ((i * 83.7) % (viewportH * 0.72));
    const tw = 0.25 + 0.65 * Math.abs(Math.sin(time * (1.2 + (i % 5) * 0.4) + i));
    ctx.fillStyle = i % 3 === 0 ? `rgba(94, 234, 212, ${tw})` : i % 3 === 1 ? `rgba(196, 181, 253, ${tw})` : `rgba(253, 224, 71, ${tw * 0.8})`;
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 4 === 0 ? 2.1 : 1.2), 0, Math.PI * 2);
    ctx.fill();
  }

  // ── 3. STAGE-SPECIFIC HERO CELESTIAL CENTERPIECE & FAR LAYER (0.06x..0.14x) ──
  if (room === 1) {
    // Fractured Astral Compass-Moon + Upside-Down Phantom Galleons sailing across the rift!
    const moonX = viewportW * 0.68 - ((camX * 0.03) % 240);
    const moonY = viewportH * 0.24;
    drawClockDial(ctx, moonX, moonY, 64, 'rgba(94, 234, 212, 0.55)', 'rgba(45, 212, 191, 0.24)', time, true);
    // Glowing turquoise aurora-rift tear
    const riftG = ctx.createLinearGradient(0, viewportH * 0.16, viewportW, viewportH * 0.42);
    riftG.addColorStop(0, 'rgba(45, 212, 191, 0)');
    riftG.addColorStop(0.5, 'rgba(99, 102, 241, 0.22)');
    riftG.addColorStop(1, 'rgba(45, 212, 191, 0)');
    ctx.fillStyle = riftG;
    ctx.fillRect(0, viewportH * 0.16, viewportW, viewportH * 0.26);

    // Upside-down floating Ghost Galleon silhouettes in the sky!
    const shipShift = -(camX * 0.11) % 620;
    for (let x = shipShift - 620; x < viewportW + 620; x += 620) {
      const bob = Math.sin(time * 1.1 + x * 0.01) * 12;
      ctx.save();
      ctx.translate(x + 280, viewportH * 0.3 + bob);
      ctx.scale(1, -1); // Inverted ghost ship!
      ctx.fillStyle = 'rgba(30, 41, 82, 0.58)';
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.3)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-110, 0);
      ctx.lineTo(115, 0);
      ctx.lineTo(84, 34);
      ctx.lineTo(-82, 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Spectral sails
      ctx.fillStyle = 'rgba(129, 140, 248, 0.18)';
      ctx.fillRect(-12, -96, 4, 96);
      ctx.beginPath();
      ctx.moveTo(-8, -90);
      ctx.quadraticCurveTo(38, -56, -8, -14);
      ctx.fill();
      ctx.restore();
    }
  } else if (room === 2) {
    // Inverted Gothic Clocktower Spires hanging from the TOP of the sky + Giant Stained-Glass Clocks!
    const spireShift = -(camX * 0.09) % 520;
    for (let x = spireShift - 520; x < viewportW + 520; x += 520) {
      ctx.fillStyle = 'rgba(20, 9, 40, 0.72)';
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.28)';
      ctx.lineWidth = 1.8;
      // Upside-down spire plunging from top of screen
      ctx.beginPath();
      ctx.moveTo(x + 120, 0);
      ctx.lineTo(x + 220, 0);
      ctx.lineTo(x + 195, viewportH * 0.24);
      ctx.lineTo(x + 170, viewportH * 0.42);
      ctx.lineTo(x + 145, viewportH * 0.24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Giant floating clock dial
      drawClockDial(
        ctx,
        x + 390,
        viewportH * 0.28 + Math.sin(time * 1.2 + x) * 10,
        56,
        'rgba(196, 181, 253, 0.5)',
        'rgba(168, 85, 247, 0.2)',
        time,
        x % 1040 === 0
      );
    }
  } else if (room === 3) {
    // Glitched Chronos-Neon Datascape: Floating inverted skyscrapers + horizontal glitch scanline bands!
    const cityShift = -(camX * 0.12) % 480;
    for (let x = cityShift - 480; x < viewportW + 480; x += 480) {
      const glitchJolt = Math.sin(time * 19 + x) > 0.86 ? 9 : 0;
      // Right-side-up & upside-down neon towers
      ctx.fillStyle = 'rgba(15, 10, 42, 0.75)';
      ctx.fillRect(x + 40 + glitchJolt, viewportH * 0.28, 76, viewportH * 0.48);
      ctx.fillRect(x + 210 - glitchJolt, 0, 88, viewportH * 0.34);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.34)';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(x + 40 + glitchJolt, viewportH * 0.28, 76, viewportH * 0.48);
      ctx.strokeStyle = 'rgba(232, 121, 249, 0.36)';
      ctx.strokeRect(x + 210 - glitchJolt, 0, 88, viewportH * 0.34);
      // Glowing glitch bars
      ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
      ctx.fillRect(x + 120, viewportH * 0.22, 110, 4);
      ctx.fillStyle = 'rgba(232, 121, 249, 0.22)';
      ctx.fillRect(x + 280, viewportH * 0.44, 140, 5);
    }
  } else if (room === 4) {
    // Timeless Drowned Observatory: Volumetric caustic beams + rotating brass Astrolabe rings + frozen bubbles!
    for (let b = 0; b < 5; b++) {
      const bx = ((b * 340 - camX * 0.08) % (viewportW + 340) + (viewportW + 340)) % (viewportW + 340) - 140;
      const beamG = ctx.createLinearGradient(bx, 0, bx + 90, viewportH * 0.78);
      beamG.addColorStop(0, 'rgba(45, 212, 191, 0.16)');
      beamG.addColorStop(0.6, 'rgba(129, 140, 248, 0.08)');
      beamG.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = beamG;
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + 76, 0);
      ctx.lineTo(bx + 170, viewportH * 0.8);
      ctx.lineTo(bx + 44, viewportH * 0.8);
      ctx.closePath();
      ctx.fill();
    }
    const astroShift = -(camX * 0.1) % 580;
    for (let x = astroShift - 580; x < viewportW + 580; x += 580) {
      drawGear(
        ctx,
        x + 290,
        viewportH * 0.32,
        74,
        14,
        time * 0.22,
        'rgba(94, 234, 212, 0.36)',
        'rgba(19, 78, 94, 0.22)',
        2
      );
      // Motionless frozen pearls
      for (let p = 0; p < 5; p++) {
        ctx.strokeStyle = 'rgba(165, 243, 252, 0.45)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(x + 90 + p * 85, viewportH * (0.18 + (p % 3) * 0.14), 5 + (p % 3) * 2.5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  } else {
    // Rift V: Shattered Paradox Sanctum — Colossal Reality Eclipse Clockface + Interlocking Astronomical Gears!
    const cx = viewportW * 0.5;
    const cy = viewportH * 0.3;
    drawGear(ctx, cx - 155, cy + 40, 108, 16, time * 0.18, 'rgba(192, 132, 252, 0.35)', 'rgba(46, 16, 101, 0.32)', 2.4);
    drawGear(ctx, cx + 165, cy + 20, 92, 14, -time * 0.24, 'rgba(45, 212, 191, 0.38)', 'rgba(15, 118, 110, 0.24)', 2.4);
    drawClockDial(ctx, cx, cy, 112, 'rgba(251, 191, 36, 0.65)', 'rgba(168, 85, 247, 0.32)', time, false);

    // 4 Floating Reality-Shard Mirrors showing glowing slices of the 4 previous realms
    const shardColors = ['rgba(45, 212, 191, 0.24)', 'rgba(192, 132, 252, 0.26)', 'rgba(232, 121, 249, 0.24)', 'rgba(56, 189, 248, 0.24)'];
    for (let s = 0; s < 4; s++) {
      const sx = viewportW * (0.14 + s * 0.24) + Math.sin(time * 0.9 + s) * 14;
      const sy = viewportH * (s % 2 === 0 ? 0.22 : 0.38) + Math.cos(time * 1.1 + s) * 12;
      ctx.save();
      ctx.fillStyle = shardColors[s];
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.48)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 48);
      ctx.lineTo(sx + 34, sy);
      ctx.lineTo(sx - 6, sy + 52);
      ctx.lineTo(sx - 36, sy - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // ── 4. MID-FAR FLOATING DIMENSIONAL DOORWAYS (0.18x PARALLAX — SIGNATURE MOTIF OF ALL 5 RIFTS!) ──
  const doorShift = -(camX * 0.18) % 440;
  for (let x = doorShift - 440; x < viewportW + 440; x += 440) {
    const bob = Math.sin(time * 1.5 + x * 0.015) * 15;
    drawFloatingDoorway(
      ctx,
      x + 95,
      viewportH * 0.34 + bob,
      54,
      104,
      room === 3 ? 'rgba(34, 211, 238, 0.5)' : room === 5 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(167, 139, 250, 0.5)',
      room === 1 ? 'rgba(45, 212, 191, 0.22)' : room === 3 ? 'rgba(232, 121, 249, 0.22)' : 'rgba(129, 140, 248, 0.22)',
      'rgba(45, 212, 191, 0.12)',
      time
    );
  }

  ctx.restore();
}

export function drawParadoxArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const room = stage.roomNumber ?? 1;
  const worldW = stage.worldWidth;
  const floorY = stage.floorY;
  ctx.save();

  // ── 1. STAGE-UNIQUE BACKGROUND ARCHITECTURE ABOVE FLOOR ──
  if (room === 1) {
    // Rift I: Spectral Ghost-Ship Masts, Glowing Chronometer Sails & Floating Mirror-Frames!
    for (let x = 280; x < worldW - 180; x += 680) {
      // Translucent timber mast
      ctx.fillStyle = 'rgba(30, 41, 82, 0.58)';
      ctx.fillRect(x - 10, 80, 20, floorY - 80);
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.28)';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(x - 10, 80, 20, floorY - 80);
      // Billowing spectral indigo-teal sail
      const billow = Math.sin(time * 1.8 + x * 0.01) * 22;
      ctx.fillStyle = 'rgba(79, 70, 229, 0.16)';
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.34)';
      ctx.beginPath();
      ctx.moveTo(x - 130, 210);
      ctx.lineTo(x + 130, 210);
      ctx.quadraticCurveTo(x + 150 + billow, 440, x + 115, 650);
      ctx.lineTo(x - 115, 650);
      ctx.quadraticCurveTo(x - 95 + billow, 440, x - 130, 210);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing clock-wheel emblem on sail
      drawClockDial(ctx, x, 420, 48, 'rgba(94, 234, 212, 0.42)', 'rgba(45, 212, 191, 0.12)', time, true);
    }
  } else if (room === 2) {
    // Rift II: Inverted Escher Staircases, Tall Arched Mirror-Windows & Swinging Giant Brass Pendulums!
    for (let x = 220; x < worldW - 160; x += 540) {
      // Giant gothic arched mirror window
      ctx.fillStyle = 'rgba(30, 14, 58, 0.56)';
      ctx.strokeStyle = 'rgba(196, 181, 253, 0.34)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x - 75, floorY);
      ctx.lineTo(x - 75, 340);
      ctx.arc(x, 340, 75, Math.PI, 0);
      ctx.lineTo(x + 75, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Swinging giant brass pendulum hanging from top!
      const swing = Math.sin(time * 1.6 + x * 0.004) * 0.34;
      ctx.save();
      ctx.translate(x, 60);
      ctx.rotate(swing);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.44)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 520);
      ctx.stroke();
      ctx.fillStyle = 'rgba(251, 191, 36, 0.32)';
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 528, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Impossible Escher background stairs!
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.25)';
      ctx.lineWidth = 2;
      for (let st = 0; st < 7; st++) {
        ctx.strokeRect(x + 140 + st * 26, 620 - st * 24, 26, 12);
        // Upside-down mirror stair directly above!
        ctx.strokeRect(x + 140 + st * 26, 170 + st * 24, 26, 12);
      }
    }
  } else if (room === 3) {
    // Rift III: Tearing Holographic Neon Billboards, Digital Timeline Columns & Wireframe Cubes!
    for (let x = 240; x < worldW - 180; x += 560) {
      const glitchOff = Math.sin(time * 22 + x) > 0.84 ? 10 : 0;
      ctx.fillStyle = 'rgba(17, 10, 44, 0.64)';
      ctx.fillRect(x - 110 + glitchOff, 220, 220, 310);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.46)';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(x - 110 + glitchOff, 220, 220, 310);
      ctx.strokeStyle = 'rgba(232, 121, 249, 0.35)';
      ctx.strokeRect(x - 116 - glitchOff * 0.5, 224, 220, 310);
      // Horizontal scanlines inside hologram
      ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
      for (let sy = 236; sy < 520; sy += 14) {
        ctx.fillRect(x - 102 + glitchOff, sy, 204, 4);
      }
      // Clock symbol pulsing inside billboard
      drawClockDial(ctx, x + glitchOff, 375, 52, 'rgba(232, 121, 249, 0.55)', 'rgba(34, 211, 238, 0.16)', time * 1.4, true);
    }
  } else if (room === 4) {
    // Rift IV: Cracked Sunken Marble Observatory Arches & Floating Frozen Astrolabes!
    for (let x = 260; x < worldW - 180; x += 580) {
      ctx.fillStyle = 'rgba(12, 34, 62, 0.56)';
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.34)';
      ctx.lineWidth = 2.4;
      ctx.fillRect(x - 24, 150, 48, floorY - 150);
      ctx.strokeRect(x - 24, 150, 48, floorY - 150);
      // Giant floating suspended astrolabe ring between columns
      drawGear(
        ctx,
        x + 290,
        420 + Math.sin(time * 1.1 + x) * 14,
        78,
        12,
        -time * 0.3,
        'rgba(129, 140, 248, 0.42)',
        'rgba(45, 212, 191, 0.1)',
        2.2
      );
    }
  } else {
    // Rift V: Shattered Paradox Sanctum — Colossal Interlocking Clockwork Gears & Floating Obsidian Pillars!
    for (let x = 320; x < worldW - 220; x += 520) {
      const floatY = Math.sin(time * 1.4 + x * 0.01) * 18;
      drawGear(
        ctx,
        x,
        480 + floatY,
        96,
        16,
        (x % 1040 === 320 ? 1 : -1) * time * 0.35,
        'rgba(251, 191, 36, 0.38)',
        'rgba(46, 16, 101, 0.28)',
        2.4
      );
      drawFloatingDoorway(
        ctx,
        x - 42,
        170 - floatY * 0.7,
        84,
        155,
        'rgba(196, 181, 253, 0.52)',
        'rgba(45, 212, 191, 0.22)',
        'rgba(168, 85, 247, 0.16)',
        time
      );
    }
  }

  // ── 2. CUTAWAY INVERTED MIRROR-RIFT UNDERWORLD BELOW floorY (2-TIER SUB-REALITY!) ──
  const subTop = floorY + 70;
  const subH = Math.max(540, stage.worldHeight - subTop);
  const subGrad = ctx.createLinearGradient(0, subTop, 0, subTop + subH);
  subGrad.addColorStop(0, room === 3 ? '#0a041f' : room === 4 ? '#041226' : '#08061c');
  subGrad.addColorStop(0.55, room === 2 ? '#1c0b36' : room === 3 ? '#1e093d' : '#101438');
  subGrad.addColorStop(1, '#03030c');
  ctx.fillStyle = subGrad;
  ctx.fillRect(0, subTop, worldW, subH);

  // Subtle mirror-reflection perspective grid & inverted arches inside the sub-rift chamber!
  ctx.strokeStyle =
    room === 3
      ? 'rgba(34, 211, 238, 0.18)'
      : room === 4
        ? 'rgba(45, 212, 191, 0.18)'
        : 'rgba(167, 139, 250, 0.18)';
  ctx.lineWidth = 1.6;
  for (let gx = 420; gx < worldW - 420; gx += 320) {
    // Inverted mirror archway ribs
    ctx.beginPath();
    ctx.moveTo(gx, subTop);
    ctx.lineTo(gx, subTop + subH);
    ctx.stroke();

    // Slowly rotating sub-rift clockwork gear in the mirror-vault!
    drawGear(
      ctx,
      gx + 160,
      subTop + 260,
      62,
      12,
      -time * 0.4 + gx * 0.01,
      room === 5 ? 'rgba(251, 191, 36, 0.22)' : 'rgba(129, 140, 248, 0.22)',
      'rgba(15, 23, 42, 0.25)',
      1.8
    );

    // Inverted spectral reflection streaks
    const shimmer = 0.08 + Math.sin(time * 2.2 + gx * 0.01) * 0.05;
    ctx.fillStyle = room === 1 || room === 4 ? `rgba(45, 212, 191, ${shimmer})` : `rgba(192, 132, 252, ${shimmer})`;
    ctx.fillRect(gx + 30, subTop + 18, 260, 10);
  }

  // Glowing horizontal rift-pool horizon along the bottom of the deep vault
  const poolY = stage.worldHeight - 135;
  const poolGrad = ctx.createLinearGradient(0, poolY, 0, stage.worldHeight);
  poolGrad.addColorStop(0, 'rgba(45, 212, 191, 0.18)');
  poolGrad.addColorStop(0.45, 'rgba(129, 140, 248, 0.24)');
  poolGrad.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
  ctx.fillStyle = poolGrad;
  ctx.fillRect(0, poolY, worldW, 135);

  ctx.restore();
}

export function drawParadoxForeground(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number
): void {
  const room = stage.roomNumber ?? 1;
  ctx.save();
  ctx.translate(0, frontLayerShiftY());

  // Chains, shards, and gears are stuck to the world (parallax 1).
  const topShift = -(frontScroll(1.22)) % 680;
  for (let x = topShift - 680; x < viewportW + 680; x += 680) {
    const sway = Math.sin(time * 1.7 + x * 0.008) * 14;
    const tile = Math.floor((frontScroll(1.22) - x) / 680);
    // Overhead silhouetted mirror shard framing top edge (never touches center combat!)
    ctx.save();
    ctx.globalAlpha *= frontOcclusionAlpha(frontTileSlot(FRONT_SLOT.paradox, tile), x + 90, 0, 90, 70);
    ctx.fillStyle = 'rgba(7, 5, 20, 0.68)';
    ctx.strokeStyle = room === 3 ? 'rgba(34, 211, 238, 0.42)' : 'rgba(167, 139, 250, 0.38)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + 90, 0);
    ctx.lineTo(x + 175, 0);
    ctx.lineTo(x + 148 + sway * 0.3, 66);
    ctx.lineTo(x + 106 + sway * 0.2, 46);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Hanging silhouette brass chain & clock-weight near upper-right gap
    ctx.save();
    ctx.globalAlpha *= frontOcclusionAlpha(
      frontTileSlot(FRONT_SLOT.paradox + 16, tile),
      x + 466,
      0,
      40,
      110,
    );
    ctx.strokeStyle = 'rgba(15, 10, 32, 0.72)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 480, 0);
    ctx.lineTo(x + 480 + sway, 84);
    ctx.stroke();
    ctx.fillStyle = 'rgba(15, 10, 32, 0.78)';
    ctx.beginPath();
    ctx.arc(x + 480 + sway, 92, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Gears sit on the screen edge at the room's opening camera, then ride the floor.
  const gearDx = frontLayerShiftX();
  ctx.save();
  ctx.globalAlpha *= frontOcclusionAlpha(FRONT_SLOT.extra + 1, -38 + gearDx - 100, viewportH * 0.86 - 100, 200, 200);
  drawGear(ctx, -38 + gearDx, viewportH * 0.86, 86, 12, time * 0.35, 'rgba(167, 139, 250, 0.28)', 'rgba(6, 4, 18, 0.78)', 2.4);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha *= frontOcclusionAlpha(FRONT_SLOT.extra + 2, viewportW + 38 + gearDx - 100, viewportH * 0.86 - 100, 200, 200);
  drawGear(ctx, viewportW + 38 + gearDx, viewportH * 0.86, 86, 12, -time * 0.35, 'rgba(45, 212, 191, 0.28)', 'rgba(6, 4, 18, 0.78)', 2.4);
  ctx.restore();

  ctx.translate(0, -frontLayerShiftY());
  for (let i = 0; i < 18; i++) {
    const mx = ((i * 173 - frontScroll(1.18)) % (viewportW + 80) + (viewportW + 80)) % (viewportW + 80) - 40;
    const my = viewportH - (((time * (28 + (i % 4) * 10) + i * 57) % (viewportH * 0.32)));
    const alpha = 0.25 + 0.35 * Math.sin(time * 3 + i);
    ctx.fillStyle = i % 2 === 0 ? `rgba(192, 132, 252, ${alpha})` : `rgba(45, 212, 191, ${alpha})`;
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(time + i);
    ctx.fillRect(-2.5, -2.5, 5, 5);
    ctx.restore();
  }

  ctx.restore();
}

import { Platform } from './types';

// ============================================================================
// THE GHOST PARADOX — 12 BESPOKE FRACTURED-REALITY TILE STYLES + SUPPORTS
//   * paradox_mirror_slab     (Cracked Beveled Silver-Indigo Fractured Mirror-Glass Floor)
//   * paradox_clock_deck      (Obsidian & Brass Clockwork Floor w/ Turning Gear Teeth & Roman Ticks)
//   * paradox_glitch_tile     (Chromatic-Aberration Cyan/Magenta Glitch-Scanline Slab)
//   * paradox_spectral_timber (Phasing Translucent Indigo-Teal Ghost-Galleon Rift Planks)
//   * paradox_escher_stair    (Impossible Violet & Ivory Escher Paradox Checkered Marble)
//   * paradox_frozen_coral    (Chrono-Stasis Abyssal Stone encased in Iridescent Teal-Violet Crystal)
//   * paradox_glass_bridge    (Suspended Prism-Shard Catwalk w/ Hovering Crystal Nodes Underneath)
//   * paradox_gear_catwalk    (Open-Lattice Interlocking Brass Clockwork Gear-Bridge)
//   * paradox_phase_glass     (Fragile Crumbling Shattering Reality-Pane w/ Pulsing Cracks)
//   * paradox_time_spring     (Interactive Chrono-Hourglass Bounce Pad — 3 Vertical Rewind Tiers!)
//   * paradox_warp_cannon     (Interactive Directional Shattered-Mirror Blink Catapult!)
//   * paradox_rewind_belt     (Interactive High-Speed Temporal Rewind-Stream Conveyor!)
//   + Bespoke Paradox 'grate' (Mirror-Rift Portal Hatch), 'pillar', & 'boss_floor' (Grand Clockface Sanctum)
// ============================================================================

function drawSmallCog(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  angle: number,
  color: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.35, Math.sin(a) * r * 0.35);
    ctx.lineTo(Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawParadoxPlatformTile(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  x: number,
  y: number,
  isShaking: boolean,
  time: number,
  _depth: number
): boolean {
  const w = p.w;
  const h = p.h;
  const style = p.style || 'paradox_mirror_slab';

  // ── 1. BESPOKE MIRROR-RIFT PORTAL HATCH (grate) ──
  if (style === 'grate') {
    ctx.save();
    ctx.fillStyle = '#0f102b';
    ctx.fillRect(x, y, w, h);
    const pulse = 0.45 + Math.sin(time * 4.4 + x * 0.02) * 0.25;
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, `rgba(129, 140, 248, ${pulse})`);
    g.addColorStop(0.5, `rgba(45, 212, 191, ${pulse + 0.2})`);
    g.addColorStop(1, `rgba(192, 132, 252, ${pulse})`);
    ctx.fillStyle = g;
    ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    // Silver mirror hatch bars
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x, y, w, 3);
    for (let gx = x + 12; gx < x + w - 10; gx += 18) {
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(gx, y + 3, 6, h - 5);
    }
    // Downward violet-teal portal beckon
    ctx.fillStyle = `rgba(94, 234, 212, ${pulse * 0.75})`;
    ctx.fillRect(x + 8, y + h, w - 16, 3);
    ctx.restore();
    return true;
  }

  // ── 2. CHRONO-HOURGLASS SPRING-PAD (paradox_time_spring) ──
  if (style === 'paradox_time_spring') {
    ctx.save();
    const bob = Math.sin(time * 6.5 + x * 0.02) * 2.5;
    const isDeep = p.y > 1360;
    const accent = isDeep ? '#fde047' : '#c084fc';
    const glow = isDeep ? 'rgba(253, 224, 71, 0.34)' : 'rgba(192, 132, 252, 0.34)';

    // Rising temporal halo above pad
    const halo = ctx.createRadialGradient(x + w / 2, y - 2, 4, x + w / 2, y - 2, w * 0.65);
    halo.addColorStop(0, glow);
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 16, y - 34, w + 32, 44);

    // Brass-and-obsidian spring chassis
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(x + 4, y + 4, w - 8, h - 4);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 4, y + 4, w - 8, h - 4);

    // Glowing floating top prism plate
    ctx.fillStyle = accent;
    ctx.fillRect(x, y - 3 + bob, w, 7);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 10, y - 2 + bob, w - 20, 2);

    // Hourglass icon + upward rewind chevrons
    const cx = x + w / 2;
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 2;
    for (let i = 0; i < 2; i++) {
      const cy = y - 10 - i * 8 + ((time * 24) % 8);
      ctx.globalAlpha = Math.max(0.15, 0.9 - i * 0.35);
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy + 5);
      ctx.lineTo(cx, cy - 2);
      ctx.lineTo(cx + 12, cy + 5);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // ── 3. DIMENSIONAL SHATTERED-MIRROR BLINK CATAPULT (paradox_warp_cannon) ──
  if (style === 'paradox_warp_cannon') {
    ctx.save();
    const dir = p.conveyorDir ?? 1;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const pulse = 0.6 + Math.sin(time * 7 + x * 0.03) * 0.35;

    // Angled shattered mirror frame
    ctx.fillStyle = '#131638';
    ctx.fillRect(x + 2, y + 2, w - 4, h - 2);
    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 2);

    // Prism mirror top edge
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, '#c084fc');
    g.addColorStop(0.5, '#5eead4');
    g.addColorStop(1, '#c084fc');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, 5);

    // Directional diagonal warp chevrons pointing launch direction!
    ctx.strokeStyle = `rgba(94, 234, 212, ${pulse})`;
    ctx.lineWidth = 2.4;
    for (let i = -1; i <= 1; i++) {
      const ox = cx + i * 18 + dir * (((time * 42) % 14) - 7);
      ctx.beginPath();
      ctx.moveTo(ox - dir * 6, cy + 5);
      ctx.lineTo(ox + dir * 5, cy);
      ctx.lineTo(ox - dir * 6, cy - 5);
      ctx.stroke();
    }
    // Floating prism spark above launch lip
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(cx + dir * (w * 0.32), y - 6 + Math.sin(time * 8) * 3, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return true;
  }

  // ── 4. TEMPORAL REWIND-STREAM CONVEYOR (paradox_rewind_belt) ──
  if (style === 'paradox_rewind_belt') {
    ctx.save();
    const dir = p.conveyorDir ?? 1;
    const bodyG = ctx.createLinearGradient(x, y, x, y + h);
    bodyG.addColorStop(0, '#2e1065');
    bodyG.addColorStop(0.28, '#1e1b4b');
    bodyG.addColorStop(1, '#070618');
    ctx.fillStyle = bodyG;
    ctx.fillRect(x, y, w, h);

    // Glowing temporal rail top band
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x, y, w, 14);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillRect(x, y, w, 3);
    ctx.fillStyle = '#c084fc';
    ctx.fillRect(x, y + 12, w, 2);

    // Scrolling glowing directional clock-chevrons
    const spacing = 36;
    const shift = (((time * 135 * dir) % spacing) + spacing) % spacing;
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 2.2;
    for (let cx = x + shift - spacing; cx < x + w + spacing; cx += spacing) {
      if (cx < x + 6 || cx > x + w - 6) continue;
      ctx.beginPath();
      ctx.moveTo(cx - dir * 6, y + 4);
      ctx.lineTo(cx + dir * 5, y + 8);
      ctx.lineTo(cx - dir * 6, y + 11);
      ctx.stroke();
    }

    // Underside turning brass gears
    if (h >= 34) {
      for (let gx = x + 36; gx < x + w - 24; gx += 76) {
        drawSmallCog(ctx, gx, y + 32, 11, time * 2.2 * dir, 'rgba(251, 191, 36, 0.42)');
      }
    }
    ctx.restore();
    return true;
  }

  // ── 5. FRAGILE SHATTERING REALITY-PANE (paradox_phase_glass) ──
  if (style === 'paradox_phase_glass') {
    ctx.save();
    const jx = isShaking ? (Math.sin(time * 58) * 3) : 0;
    const pulse = 0.55 + Math.sin(time * 5 + x * 0.03) * 0.25;
    ctx.fillStyle = isShaking ? 'rgba(244, 63, 94, 0.36)' : 'rgba(192, 132, 252, 0.26)';
    ctx.fillRect(x + jx, y, w, h);
    ctx.strokeStyle = isShaking ? '#fb7185' : `rgba(224, 231, 255, ${pulse + 0.2})`;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + jx, y, w, h);
    // Glowing prism fracture cracks across glass pane
    ctx.strokeStyle = isShaking ? '#fef08a' : 'rgba(94, 234, 212, 0.72)';
    ctx.lineWidth = 1.4;
    for (let cx = x + 28; cx < x + w - 18; cx += 48) {
      ctx.beginPath();
      ctx.moveTo(cx + jx, y + 1);
      ctx.lineTo(cx + 10 + jx, y + h * 0.55);
      ctx.lineTo(cx - 5 + jx, y + h - 1);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // ── 6. SUSPENDED PRISM-SHARD CATWALK (paradox_glass_bridge) ──
  if (style === 'paradox_glass_bridge') {
    ctx.save();
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#c4b5fd');
    g.addColorStop(0.24, '#312e81');
    g.addColorStop(1, '#0f172a');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    // Beveled mirror top highlight + diagonal reflections
    ctx.fillStyle = '#e0e7ff';
    ctx.fillRect(x, y, w, 3);
    ctx.fillStyle = 'rgba(94, 234, 212, 0.24)';
    for (let sx = x + 16; sx < x + w - 24; sx += 52) {
      ctx.beginPath();
      ctx.moveTo(sx, y + 3);
      ctx.lineTo(sx + 18, y + 3);
      ctx.lineTo(sx + 6, y + h);
      ctx.lineTo(sx - 10, y + h);
      ctx.closePath();
      ctx.fill();
    }
    // Floating crystal levitation nodes under both ends
    const hover = Math.sin(time * 4.2 + x * 0.01) * 2.5;
    for (const nx of [x + 18, x + w - 18]) {
      ctx.fillStyle = '#2dd4bf';
      ctx.beginPath();
      ctx.moveTo(nx, y + h + 2 + hover);
      ctx.lineTo(nx + 7, y + h + 8 + hover);
      ctx.lineTo(nx, y + h + 15 + hover);
      ctx.lineTo(nx - 7, y + h + 8 + hover);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // ── 7. INTERLOCKING BRASS CLOCKWORK GEAR-BRIDGE (paradox_gear_catwalk) ──
  if (style === 'paradox_gear_catwalk') {
    ctx.save();
    ctx.fillStyle = '#1c1528';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(x, y, w, 3.5);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillRect(x + 4, y + h - 3, w - 8, 2.5);
    // Turning brass cog teeth along lattice bridge
    for (let gx = x + 24; gx < x + w - 16; gx += 42) {
      drawSmallCog(ctx, gx, y + h * 0.55, Math.min(9, h * 0.42), time * 1.6 * (gx % 84 === 24 ? 1 : -1), '#fbbf24');
    }
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
    return true;
  }

  // ── 8. PHASING GHOST-GALLEON RIFT PLANKS (paradox_spectral_timber) ──
  if (style === 'paradox_spectral_timber') {
    ctx.save();
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#1e3a5f');
    g.addColorStop(0.2, '#172554');
    g.addColorStop(1, '#060c1f');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    // Glowing turquoise-indigo rim & spectral plank seams
    ctx.fillStyle = '#5eead4';
    ctx.fillRect(x, y, w, 3.5);
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.35)';
    ctx.lineWidth = 1.2;
    for (let py = y + 16; py < y + h; py += 16) {
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
      ctx.stroke();
    }
    for (let px = x + 44; px < x + w - 10; px += 58) {
      ctx.fillStyle = 'rgba(94, 234, 212, 0.55)';
      ctx.beginPath();
      ctx.arc(px, y + 9, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  // ── 9. IMPOSSIBLE ESCHER PARADOX CHECKERED MARBLE (paradox_escher_stair) ──
  if (style === 'paradox_escher_stair') {
    ctx.save();
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#3b1c63');
    g.addColorStop(1, '#120726');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    // Crisp violet & ivory checkered diamond trim across top band
    const tile = 22;
    for (let tx = x; tx < x + w; tx += tile) {
      const idx = Math.floor((tx - x) / tile);
      const cw = Math.min(tile, x + w - tx);
      ctx.fillStyle = idx % 2 === 0 ? '#ede9fe' : '#6d28d9';
      ctx.fillRect(tx, y, cw, 11);
      ctx.fillStyle = idx % 2 === 0 ? '#4c1d95' : '#a78bfa';
      ctx.fillRect(tx, y + 11, cw, Math.min(10, h - 11));
    }
    ctx.fillStyle = '#f5f3ff';
    ctx.fillRect(x, y, w, 2.5);
    ctx.restore();
    return true;
  }

  // ── 10. CHROMATIC-ABERRATION GLITCH-SCANLINE SLAB (paradox_glitch_tile) ──
  if (style === 'paradox_glitch_tile') {
    ctx.save();
    const glitch = Math.sin(time * 21 + x * 0.04) > 0.85 ? 4 : 0;
    // RGB edge split ghost offsets
    ctx.fillStyle = 'rgba(34, 211, 238, 0.35)';
    ctx.fillRect(x - 3 - glitch, y, w, Math.min(h, 18));
    ctx.fillStyle = 'rgba(232, 121, 249, 0.35)';
    ctx.fillRect(x + 3 + glitch, y, w, Math.min(h, 18));

    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#1e1044');
    g.addColorStop(1, '#070418');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    // Neon cyan top bar + glowing glitch pixel blocks
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(x, y, w, 3.5);
    ctx.fillStyle = '#e879f9';
    for (let bx = x + 14; bx < x + w - 26; bx += 48) {
      ctx.fillRect(bx + glitch, y + 8, 20, 3);
      if (h > 28) {
        ctx.fillStyle = 'rgba(34, 211, 238, 0.3)';
        ctx.fillRect(bx - 6, y + 22, 32, 2);
        ctx.fillStyle = '#e879f9';
      }
    }
    ctx.restore();
    return true;
  }

  // ── 11. CHRONO-STASIS FROZEN ABYSSAL STONE (paradox_frozen_coral) ──
  if (style === 'paradox_frozen_coral') {
    ctx.save();
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#115e59');
    g.addColorStop(0.25, '#0f294a');
    g.addColorStop(1, '#040d1e');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    // Iridescent teal-violet crystal crust on top
    const crust = ctx.createLinearGradient(x, y, x + w, y);
    crust.addColorStop(0, '#2dd4bf');
    crust.addColorStop(0.5, '#818cf8');
    crust.addColorStop(1, '#2dd4bf');
    ctx.fillStyle = crust;
    ctx.fillRect(x, y, w, 5);

    // Frozen pearl bubbles suspended inside the crystal rock!
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.52)';
    ctx.lineWidth = 1.3;
    for (let bx = x + 22; bx < x + w - 14; bx += 44) {
      ctx.beginPath();
      ctx.arc(bx, y + Math.min(h - 10, 20 + (bx % 17)), 4.2, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  // ── 12. OBSIDIAN & BRASS CHRONO-CLOCKWORK FLOOR (paradox_clock_deck) ──
  if (style === 'paradox_clock_deck') {
    ctx.save();
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#271a45');
    g.addColorStop(0.22, '#140f2d');
    g.addColorStop(1, '#060512');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    // Gilded brass top molding & Roman clock tick marks
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.55)';
    for (let tx = x + 16; tx < x + w - 12; tx += 28) {
      ctx.fillRect(tx, y + 6, 2.5, tx % 56 === 16 ? 10 : 6);
    }
    if (h >= 40) {
      for (let gx = x + 46; gx < x + w - 34; gx += 96) {
        drawSmallCog(ctx, gx, y + 36, 14, time * 0.9, 'rgba(251, 191, 36, 0.28)');
      }
    }
    ctx.restore();
    return true;
  }

  // ── 13. CLOCKWORK OBELISK WALLS / PILLARS (pillar) ──
  if (style === 'pillar') {
    ctx.save();
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, '#0c0824');
    g.addColorStop(0.5, '#251a4c');
    g.addColorStop(1, '#0c0824');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.36)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    // Glowing vertical temporal meridian line
    ctx.fillStyle = 'rgba(45, 212, 191, 0.32)';
    ctx.fillRect(x + w * 0.5 - 1.5, y + 10, 3, h - 20);
    ctx.restore();
    return true;
  }

  // ── 14. FRACTURED MIRROR-GLASS FLOOR & GRAND CLOCKFACE BOSS SANCTUM (paradox_mirror_slab / boss_floor / default) ──
  ctx.save();
  const isBoss = style === 'boss_floor';
  const bg = ctx.createLinearGradient(x, y, x, y + h);
  bg.addColorStop(0, isBoss ? '#2e1065' : '#1e254d');
  bg.addColorStop(0.22, isBoss ? '#160b35' : '#111633');
  bg.addColorStop(1, '#050614');
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);

  // Beveled prism top lip
  const topLip = ctx.createLinearGradient(x, y, x + w, y);
  topLip.addColorStop(0, isBoss ? '#fbbf24' : '#818cf8');
  topLip.addColorStop(0.5, isBoss ? '#2dd4bf' : '#e0e7ff');
  topLip.addColorStop(1, isBoss ? '#fbbf24' : '#c084fc');
  ctx.fillStyle = topLip;
  ctx.fillRect(x, y, w, isBoss ? 5.5 : 4.5);

  // Specular mirror reflections & hairline prism cracks across slab
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  for (let mx = x + 20; mx < x + w - 40; mx += 92) {
    ctx.beginPath();
    ctx.moveTo(mx, y + 5);
    ctx.lineTo(mx + 26, y + 5);
    ctx.lineTo(mx + 4, y + Math.min(h, 58));
    ctx.lineTo(mx - 18, y + Math.min(h, 58));
    ctx.closePath();
    ctx.fill();
  }
  if (isBoss) {
    for (let cx = x + 70; cx < x + w - 50; cx += 130) {
      drawSmallCog(ctx, cx, y + 34, 15, time * 0.7, 'rgba(251, 191, 36, 0.35)');
    }
  }
  ctx.restore();
  return true;
}

export function drawParadoxPlatformSupport(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  leftColX: number,
  rightColX: number,
  topUnderY: number,
  bottomL: number,
  bottomR: number,
  _room: number,
  floorY: number
): void {
  const style = p.style || 'paradox_mirror_slab';
  if (
    style === 'paradox_time_spring' ||
    style === 'paradox_warp_cannon' ||
    style === 'paradox_phase_glass' ||
    style === 'grate'
  ) {
    return;
  }

  ctx.save();
  // Floating upper platforms: delicate glowing brass pendulum suspension chains upward!
  if (
    style === 'paradox_glass_bridge' ||
    style === 'paradox_gear_catwalk' ||
    (p.oneWay && p.y < floorY - 80)
  ) {
    const anchorY = Math.max(20, p.y - 240);
    ctx.strokeStyle = style === 'paradox_gear_catwalk' ? 'rgba(251, 191, 36, 0.32)' : 'rgba(167, 139, 250, 0.32)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    for (const cx of [leftColX, rightColX]) {
      ctx.beginPath();
      ctx.moveTo(cx, p.y);
      ctx.lineTo(cx, anchorY);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
    return;
  }

  // Lower & raised platforms: crystalline mirror-obelisk stanchions down to floor/vault
  const drawColumn = (cx: number, by: number) => {
    if (by <= topUnderY + 8) return;
    const h = by - topUnderY;
    ctx.fillStyle = 'rgba(22, 18, 52, 0.72)';
    ctx.fillRect(cx - 5, topUnderY, 10, h);
    ctx.fillStyle = 'rgba(129, 140, 248, 0.34)';
    ctx.fillRect(cx - 1.5, topUnderY, 3, h);
  };
  drawColumn(leftColX, bottomL);
  drawColumn(rightColX, bottomR);
  ctx.restore();
}

import {
  ENFO_BLUE_BASE_ZONE_MAX_X,
  ENFO_BLUE_GOAL_X,
  ENFO_BLUE_SPAWN_X,
  ENFO_RED_BASE_ZONE_MIN_X,
  ENFO_RED_GOAL_X,
  ENFO_RED_SPAWN_X,
  ENFO_RIFT_X,
  ENFO_TIER_Y,
  ENFO_WORLD_HEIGHT,
  ENFO_WORLD_WIDTH,
  type EnfoMonster,
  type EnfoState,
} from './enfoSurvival';

/** Render Enfo's Twin Mirrored Arenas, Arcane Rift Barrier, Spawn Portals, Life Gates, Monsters, Meteors & Sabotage Pulses. */
export function drawEnfoWorld(
  ctx: CanvasRenderingContext2D,
  enfo: EnfoState,
  time: number
): void {
  drawEnfoArenaLandmarks(ctx, enfo, time);

  // Invading wave monsters across both arenas
  for (const m of enfo.monsters) {
    if (!m.dead) {
      drawEnfoMonster(ctx, m, time);
    }
  }

  // Falling Chaos Meteors!
  for (const met of enfo.meteors) {
    ctx.save();
    if (!met.impacted) {
      // Blazing comet trail
      const trail = ctx.createLinearGradient(met.x, met.y - 90, met.x, met.y + 12);
      trail.addColorStop(0, 'rgba(249, 115, 22, 0)');
      trail.addColorStop(0.65, 'rgba(249, 115, 22, 0.72)');
      trail.addColorStop(1, '#fef08a');
      ctx.fillStyle = trail;
      ctx.beginPath();
      ctx.moveTo(met.x - 14, met.y);
      ctx.lineTo(met.x, met.y - 92);
      ctx.lineTo(met.x + 14, met.y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(met.x, met.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(met.x, met.y, 8, 0, Math.PI * 2);
      ctx.fill();

      // Ground target ring
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.ellipse(met.x, met.targetY - 2, met.radius * 0.75, 11, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      const alpha = Math.max(0, Math.min(1, met.life / 0.45));
      const blast = ctx.createRadialGradient(met.x, met.targetY - 12, 8, met.x, met.targetY - 12, met.radius);
      blast.addColorStop(0, `rgba(254, 240, 138, ${0.75 * alpha})`);
      blast.addColorStop(0.5, `rgba(249, 115, 22, ${0.48 * alpha})`);
      blast.addColorStop(1, 'rgba(244, 63, 94, 0)');
      ctx.fillStyle = blast;
      ctx.beginPath();
      ctx.arc(met.x, met.targetY - 12, met.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Sabotage energy arcs launching across the Center Arcane Rift!
  for (const pulse of enfo.riftPulses) {
    const t = 1 - pulse.life / Math.max(0.01, pulse.maxLife);
    const alpha = Math.sin(Math.min(1, t) * Math.PI);
    const dir = pulse.fromTeam === 'blue' ? 1 : -1;
    const x0 = ENFO_RIFT_X - dir * 320;
    const x1 = ENFO_RIFT_X + dir * 320;
    const curX = x0 + (x1 - x0) * t;
    const curY = ENFO_TIER_Y.mid - 110 - Math.sin(t * Math.PI) * 140;

    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.strokeStyle = pulse.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x0, ENFO_TIER_Y.mid - 60);
    ctx.quadraticCurveTo(ENFO_RIFT_X, ENFO_TIER_Y.top - 160, x1, ENFO_TIER_Y.mid - 60);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(curX, curY, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pulse.color;
    ctx.beginPath();
    ctx.arc(curX, curY, 18, 0, Math.PI * 2);
    ctx.globalAlpha = Math.max(0, alpha * 0.45);
    ctx.fill();

    ctx.globalAlpha = Math.max(0, alpha);
    ctx.font = '700 12px "Cinzel", serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fef08a';
    ctx.fillText(pulse.label, ENFO_RIFT_X, ENFO_TIER_Y.top - 140);
    ctx.restore();
  }
}

function drawEnfoArenaLandmarks(
  ctx: CanvasRenderingContext2D,
  enfo: EnfoState,
  time: number
): void {
  ctx.save();
  const botY = ENFO_TIER_Y.bot;
  const midY = ENFO_TIER_Y.mid;
  const topY = ENFO_TIER_Y.top;
  const pulse = 0.6 + Math.sin(time * 3.4) * 0.22;

  // Blue Sanctuary Zone (Far Left)
  const blueGlow = ctx.createRadialGradient(ENFO_BLUE_GOAL_X + 60, botY - 45, 12, ENFO_BLUE_GOAL_X + 60, botY - 45, 220);
  blueGlow.addColorStop(0, `rgba(56, 189, 248, ${0.3 * pulse})`);
  blueGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = blueGlow;
  ctx.fillRect(0, botY - 220, ENFO_BLUE_BASE_ZONE_MAX_X + 40, 220);
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(14, botY - 4, ENFO_BLUE_BASE_ZONE_MAX_X - 14, 4);

  // Crimson Sanctuary Zone (Far Right)
  const redGlow = ctx.createRadialGradient(ENFO_RED_GOAL_X - 60, botY - 45, 12, ENFO_RED_GOAL_X - 60, botY - 45, 220);
  redGlow.addColorStop(0, `rgba(244, 63, 94, ${0.3 * pulse})`);
  redGlow.addColorStop(1, 'rgba(244, 63, 94, 0)');
  ctx.fillStyle = redGlow;
  ctx.fillRect(ENFO_RED_BASE_ZONE_MIN_X - 40, botY - 220, ENFO_WORLD_WIDTH - ENFO_RED_BASE_ZONE_MIN_X + 40, 220);
  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(ENFO_RED_BASE_ZONE_MIN_X, botY - 4, ENFO_WORLD_WIDTH - ENFO_RED_BASE_ZONE_MIN_X - 14, 4);

  // Draw Blue & Crimson Life Sanctuary Gates (Monsters reaching here drain Team Lives!)
  drawLifePortal(ctx, ENFO_BLUE_GOAL_X, botY, '#38bdf8', '#bae6fd', `BLUE SANCTUARY · ♥ ${enfo.blueLives}`, time);
  drawLifePortal(ctx, ENFO_RED_GOAL_X, botY, '#f43f5e', '#fecdd3', `RED SANCTUARY · ♥ ${enfo.redLives}`, time);

  // Draw Monster Spawn Portals near Center Arcane Rift on Bot, Mid, and Top tiers
  const tierYs = [botY, midY, topY];
  for (const ty of tierYs) {
    drawSpawnRift(ctx, ENFO_BLUE_SPAWN_X, ty, '#a855f7', time, ty === botY ? 'MONSTER SPAWN' : '');
    drawSpawnRift(ctx, ENFO_RED_SPAWN_X, ty, '#f43f5e', time, ty === botY ? 'MONSTER SPAWN' : '');
  }

  // Central Impassable Arcane Rift Barrier at x = 2400
  const riftGrad = ctx.createLinearGradient(ENFO_RIFT_X - 46, 0, ENFO_RIFT_X + 46, 0);
  riftGrad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
  riftGrad.addColorStop(0.35, `rgba(168, 85, 247, ${0.42 * pulse})`);
  riftGrad.addColorStop(0.5, `rgba(250, 204, 21, ${0.65 * pulse})`);
  riftGrad.addColorStop(0.65, `rgba(244, 63, 94, ${0.42 * pulse})`);
  riftGrad.addColorStop(1, 'rgba(244, 63, 94, 0.08)');
  ctx.fillStyle = riftGrad;
  ctx.fillRect(ENFO_RIFT_X - 46, 120, 92, ENFO_WORLD_HEIGHT - 160);

  // Vertical arcane energy crackle lines on the barrier
  ctx.strokeStyle = `rgba(233, 213, 255, ${0.55 * pulse})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let y = 160; y <= botY + 30; y += 36) {
    const jitter = Math.sin(time * 8 + y * 0.06) * 8;
    if (y === 160) ctx.moveTo(ENFO_RIFT_X + jitter, y);
    else ctx.lineTo(ENFO_RIFT_X + jitter, y);
  }
  ctx.stroke();

  ctx.font = '700 11px "Cinzel", serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(253, 230, 138, 0.85)';
  ctx.fillText('⚡ ARCANE RIFT · CAST SABOTAGE ACROSS ⚡', ENFO_RIFT_X, topY - 102);

  // Active Bloodlust atmospheric crimson sheen over cursed arena
  if (enfo.blueBloodlustTimer > 0) {
    ctx.fillStyle = `rgba(239, 68, 68, ${0.07 + Math.sin(time * 7) * 0.025})`;
    ctx.fillRect(0, 100, ENFO_RIFT_X - 36, ENFO_WORLD_HEIGHT - 100);
  }
  if (enfo.redBloodlustTimer > 0) {
    ctx.fillStyle = `rgba(239, 68, 68, ${0.07 + Math.sin(time * 7) * 0.025})`;
    ctx.fillRect(ENFO_RIFT_X + 36, 100, ENFO_WORLD_WIDTH - ENFO_RIFT_X - 36, ENFO_WORLD_HEIGHT - 100);
  }

  // Active Eclipse Blind dark violet fog over cursed arena
  if (enfo.blueBlindTimer > 0) {
    ctx.fillStyle = `rgba(14, 6, 28, ${Math.min(0.62, 0.48 + Math.sin(time * 4) * 0.06)})`;
    ctx.fillRect(0, 100, ENFO_RIFT_X - 36, ENFO_WORLD_HEIGHT - 100);
  }

  ctx.restore();
}

function drawLifePortal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  primary: string,
  rim: string,
  label: string,
  time: number
): void {
  ctx.save();
  ctx.translate(x, y);
  const pulse = 0.72 + Math.sin(time * 3.8) * 0.22;

  // Stone portal archway
  ctx.fillStyle = '#15192b';
  ctx.fillRect(-44, -126, 14, 126);
  ctx.fillRect(30, -126, 14, 126);
  ctx.fillRect(-50, -138, 100, 16);
  ctx.strokeStyle = primary;
  ctx.lineWidth = 2;
  ctx.strokeRect(-44, -126, 88, 126);

  // Swirling portal vortex
  const vortex = ctx.createRadialGradient(0, -64, 6, 0, -64, 52);
  vortex.addColorStop(0, rim);
  vortex.addColorStop(0.55, primary);
  vortex.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.55 * pulse;
  ctx.fillStyle = vortex;
  ctx.fillRect(-32, -122, 64, 118);
  ctx.globalAlpha = 1;

  // Spinning rune diamond
  const hover = Math.sin(time * 3) * 5;
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.moveTo(0, -90 + hover);
  ctx.lineTo(14, -68 + hover);
  ctx.lineTo(0, -46 + hover);
  ctx.lineTo(-14, -68 + hover);
  ctx.closePath();
  ctx.fill();

  ctx.font = '700 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = rim;
  ctx.fillText(label, 0, -148);
  ctx.restore();
}

function drawSpawnRift(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  time: number,
  label: string
): void {
  ctx.save();
  ctx.translate(x, y);
  const pulse = 0.7 + Math.sin(time * 4.5 + y * 0.02) * 0.25;
  const g = ctx.createRadialGradient(0, -34, 4, 0, -34, 42);
  g.addColorStop(0, '#fef08a');
  g.addColorStop(0.45, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.55 * pulse;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, -34, 24, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, -34, 15, 32, 0, 0, Math.PI * 2);
  ctx.stroke();

  if (label) {
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e9d5ff';
    ctx.fillText(label, 0, -82);
  }
  ctx.restore();
}

function drawEnfoMonster(
  ctx: CanvasRenderingContext2D,
  m: EnfoMonster,
  time: number
): void {
  const flash = m.flashTimer > 0;
  const bob = Math.abs(Math.sin(time * (m.isBoss ? 4.4 : 8.2) + m.animTime)) * (m.isBoss ? 4 : 2.5);
  const main = flash ? '#ffffff' : m.bloodlustTimer > 0 ? '#ef4444' : m.accent;
  const body = flash ? '#ffffff' : m.bodyColor;

  ctx.save();
  ctx.translate(m.x, m.y);

  // Bloodlust fiery ring beneath frenzied monsters
  if (m.bloodlustTimer > 0) {
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, -2, m.w * 0.65, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Unholy Armor icy aura
  if (m.armored) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -m.h * 0.5, m.w * 0.68, m.h * 0.58, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(0, -1, m.w * 0.48, m.isBoss ? 6 : 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.scale(m.facing, 1);

  if (m.isBoss || m.isSabotage) {
    // Giant Wave Boss or Summoned Dreadfiend Sabotage Mini-Boss
    const h = m.h;
    const hw = m.w * 0.5;
    ctx.fillStyle = body;
    ctx.fillRect(-hw, -h + 18 - bob, m.w, h - 20);
    ctx.strokeStyle = main;
    ctx.lineWidth = m.isBoss ? 3 : 2.4;
    ctx.strokeRect(-hw, -h + 18 - bob, m.w, h - 20);

    // Horned Helm
    ctx.fillStyle = main;
    ctx.fillRect(-hw * 0.68, -h - bob, hw * 1.36, 20);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-hw * 0.65, -h + 4 - bob);
    ctx.lineTo(-hw * 0.95, -h - 18 - bob);
    ctx.lineTo(-hw * 0.3, -h - bob);
    ctx.moveTo(hw * 0.65, -h + 4 - bob);
    ctx.lineTo(hw * 0.95, -h - 18 - bob);
    ctx.lineTo(hw * 0.3, -h - bob);
    ctx.fill();

    // Glowing Eyes & Weapon
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(hw * 0.12, -h + 6 - bob, 10, 4.5);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(hw - 2, -h + 14 - bob, 7, h * 0.72);
    ctx.fillStyle = main;
    ctx.fillRect(hw + 4, -h + 18 - bob, 14, 18);
  } else if (m.role === 'ranged') {
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-11, -2);
    ctx.lineTo(-8, -28 - bob);
    ctx.lineTo(8, -28 - bob);
    ctx.lineTo(11, -2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = main;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = main;
    ctx.beginPath();
    ctx.arc(0, -33 - bob, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(2, -35 - bob, 4, 2.5);
    ctx.fillStyle = main;
    ctx.fillRect(9, -29 - bob, 3, 22);
  } else if (m.role === 'brute') {
    ctx.fillStyle = body;
    ctx.fillRect(-16, -42 - bob, 32, 40);
    ctx.strokeStyle = main;
    ctx.lineWidth = 2.2;
    ctx.strokeRect(-16, -42 - bob, 32, 40);
    ctx.fillStyle = main;
    ctx.fillRect(-12, -52 - bob, 24, 12);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(3, -48 - bob, 7, 4);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(14, -36 - bob, 10, 14);
  } else {
    // Melee / Runner
    const lean = m.role === 'runner' ? 4 : 0;
    ctx.fillStyle = body;
    ctx.fillRect(-10, -26 - bob, 20, 24);
    ctx.strokeStyle = main;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-10, -26 - bob, 20, 24);
    ctx.fillStyle = main;
    ctx.beginPath();
    ctx.arc(lean, -31 - bob, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(2 + lean, -33 - bob, 4.5, 2.5);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(9, -20 - bob, 11, 3.5);
  }

  ctx.restore();

  // HP Bar
  const bw = m.isBoss ? 84 : m.isSabotage ? 56 : m.role === 'brute' ? 38 : 26;
  const bh = m.isBoss ? 6.5 : m.isSabotage ? 5 : 3.5;
  const by = -m.h - (m.isBoss ? 22 : 11);
  const pct = Math.max(0, Math.min(1, m.hp / Math.max(1, m.maxHp)));
  ctx.fillStyle = 'rgba(8, 10, 18, 0.92)';
  ctx.fillRect(-bw / 2 - 1, by - 1, bw + 2, bh + 2);
  ctx.fillStyle = m.isBoss || m.isSabotage ? '#f43f5e' : main;
  ctx.fillRect(-bw / 2, by, bw * pct, bh);

  if (m.isBoss || m.isSabotage) {
    ctx.font = m.isBoss ? '700 10px "Cinzel", serif' : '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = m.isBoss ? '#fde047' : '#fda4af';
    ctx.fillText(m.name.toUpperCase(), 0, by - 4);
  }

  ctx.restore();
}

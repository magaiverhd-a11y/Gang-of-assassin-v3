import { ESPIONAGE_FLOORS, type EspionageState } from './espionageContract';
import type { Enemy, Interactable, PartyFighter, Player } from './types';

/**
 * Renders world-space espionage cues for Shadow Contract mode:
 * - Architectural floor headers on all 5 palace levels
 * - High-Value Contract Target crosshairs & nameplates
 * - Intel Relic golden shimmer rings & Extraction emerald beacons
 * - Subtle tactical compass chevrons around the player pointing to active objectives
 * - Downed co-op ally revive halos
 */
export function drawEspionageWorld(
  ctx: CanvasRenderingContext2D,
  esp: EspionageState | null,
  enemies: Enemy[],
  interactables: Interactable[],
  partyFighters: PartyFighter[],
  player: Player,
  time: number
): void {
  if (!esp || !esp.active) return;

  ctx.save();

  // 1. Etched architectural wing/floor labels on masonry pillars across each story
  const markerXs = [540, 1740, 2940, 4120];
  ctx.font = '700 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  for (const fl of ESPIONAGE_FLOORS) {
    for (const mx of markerXs) {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.24)';
      ctx.fillText(`${fl.code} · ${fl.name.toUpperCase()}`, mx, fl.y - 210);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.fillRect(mx - 64, fl.y - 204, 128, 1);
    }
  }

  // 2. Interactable objective halos (Intel Relics, Sabotage Relays, Extraction Beacons)
  for (const it of interactables) {
    if (it.kind === 'espionage_intel' && !it.used) {
      const pulse = 0.5 + 0.5 * Math.sin(time * 4.2 + it.x * 0.01);
      const grad = ctx.createRadialGradient(it.x, it.y - 28, 4, it.x, it.y - 28, 66 + pulse * 10);
      grad.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
      grad.addColorStop(0.6, 'rgba(245, 158, 11, 0.10)');
      grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(it.x, it.y - 28, 66 + pulse * 10, 0, Math.PI * 2);
      ctx.fill();
    } else if (it.kind === 'espionage_extract' && esp.extractionUnlocked) {
      const pulse = 0.5 + 0.5 * Math.sin(time * 5.2);
      const grad = ctx.createRadialGradient(it.x, it.y - 44, 6, it.x, it.y - 44, 96 + pulse * 18);
      grad.addColorStop(0, 'rgba(52, 211, 153, 0.36)');
      grad.addColorStop(0.55, 'rgba(16, 185, 129, 0.14)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(it.x, it.y - 44, 96 + pulse * 18, 0, Math.PI * 2);
      ctx.fill();

      // Tall vertical emerald extraction beam
      const beam = ctx.createLinearGradient(it.x, it.y - 220, it.x, it.y);
      beam.addColorStop(0, 'rgba(52, 211, 153, 0)');
      beam.addColorStop(1, `rgba(52, 211, 153, ${0.14 + pulse * 0.1})`);
      ctx.fillStyle = beam;
      ctx.fillRect(it.x - 24, it.y - 220, 48, 220);
    }
  }

  // 3. High-Value Contract Target crimson crosshairs & crown markers!
  if (esp.requireTargets) {
    const targetNameSet = new Set(
      esp.targets.filter((t) => !t.eliminated).map((t) => t.name)
    );
    for (const enemy of enemies) {
      if (enemy.dead || !targetNameSet.has(enemy.name)) continue;
      const pulse = 0.5 + 0.5 * Math.sin(time * 5.4);
      const headY = enemy.y - enemy.baseH * 1.15 - 32;

      // Subtle crimson aura ring around target
      ctx.strokeStyle = `rgba(244, 63, 94, ${0.42 + pulse * 0.35})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(enemy.x, headY, 12 + pulse * 2.2, 0, Math.PI * 2);
      ctx.stroke();

      // Crosshair ticks
      ctx.beginPath();
      ctx.moveTo(enemy.x - 18, headY);
      ctx.lineTo(enemy.x - 8, headY);
      ctx.moveTo(enemy.x + 8, headY);
      ctx.lineTo(enemy.x + 18, headY);
      ctx.moveTo(enemy.x, headY - 18);
      ctx.lineTo(enemy.x, headY - 8);
      ctx.moveTo(enemy.x, headY + 8);
      ctx.lineTo(enemy.x, headY + 18);
      ctx.stroke();

      // Target nameplate
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#07090f';
      ctx.lineWidth = 3;
      const tag = `TARGET · ${enemy.name.split(' · ')[0].toUpperCase()}`;
      ctx.strokeText(tag, enemy.x, headY - 21);
      ctx.fillStyle = '#fda4af';
      ctx.fillText(tag, enemy.x, headY - 21);
    }
  }

  // 4. Downed co-op ally revive halo
  for (const f of partyFighters) {
    if (f.alive) continue;
    const pulse = 0.5 + 0.5 * Math.sin(time * 6.5);
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.5 + pulse * 0.45})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(f.x, f.y - 20, 22 + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#07090f';
    ctx.lineWidth = 3;
    ctx.strokeText('[E] REVIVE AGENT', f.x, f.y - 52);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('[E] REVIVE AGENT', f.x, f.y - 52);
  }

  // 5. Subtle tactical compass chevrons around the player pointing to the nearest active objectives
  interface CompassPoint {
    x: number;
    y: number;
    color: string;
    tag: string;
  }
  const points: CompassPoint[] = [];

  if (esp.extractionUnlocked) {
    for (const it of interactables) {
      if (it.kind === 'espionage_extract') {
        points.push({
          x: it.x,
          y: it.y - 36,
          color: '#34d399',
          tag: it.y < 600 ? 'EXT 4F' : 'EXT B1',
        });
      }
    }
  } else {
    if (esp.requireTargets) {
      for (const t of esp.targets) {
        if (!t.eliminated) {
          points.push({ x: t.x, y: t.y - 38, color: '#fb7185', tag: t.floorCode });
        }
      }
    }
    if (esp.requireIntel) {
      for (const item of esp.intel) {
        if (!item.collected) {
          points.push({ x: item.x, y: item.y - 32, color: '#fbbf24', tag: item.floorCode });
        }
      }
    }
  }

  const originX = player.x;
  const originY = player.y - 36;
  const orbitR = 78;

  for (const pt of points) {
    const dx = pt.x - originX;
    const dy = pt.y - originY;
    const dist = Math.hypot(dx, dy);
    if (dist < 260) continue; // Already visible right next to player
    const angle = Math.atan2(dy, dx);
    const cx = originX + Math.cos(angle) * orbitR;
    const cy = originY + Math.sin(angle) * orbitR;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = 0.78;
    ctx.beginPath();
    ctx.moveTo(7, 0);
    ctx.lineTo(-4, -4.5);
    ctx.lineTo(-2, 0);
    ctx.lineTo(-4, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = 0.72;
    ctx.fillText(pt.tag, cx, cy - 8);
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

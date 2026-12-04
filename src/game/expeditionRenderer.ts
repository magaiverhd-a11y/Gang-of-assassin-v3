import {
  EXPEDITION_FLOOR_Y,
  EXPEDITION_REGIONS,
  type ExpeditionState,
} from './coopExpedition';
import type { Interactable, PartyFighter } from './types';

/**
 * Renders atmospheric Co-Op Fantasy Expedition elements across the giant 15,600px Pilgrimage:
 * - Stone Region Milestone pillars at region borders (I through VI)
 * - Quest NPC golden `!` / `?` turn-in markers & aided `✓` sigils
 * - Bonfire hearth glows, Awakened Sun-Seal sky-beams & Grand Sovereign Reward beam
 * - Downed Ally spirit revive halos & Malakor's telegraphed Gloom Pillars / Soul Drain rings
 */
export function drawExpeditionWorld(
  ctx: CanvasRenderingContext2D,
  exp: ExpeditionState,
  partyFighters: PartyFighter[],
  interactables: Interactable[],
  time: number
): void {
  if (!exp.active) return;

  ctx.save();

  // 0. Region Milestone Boundary Obelisks etched into the world road (Regions II–VI)
  for (let i = 1; i < EXPEDITION_REGIONS.length; i++) {
    const reg = EXPEDITION_REGIONS[i];
    const rx = reg.startX;
    const ry = EXPEDITION_FLOOR_Y;
    // Tall carved road milestone pillar
    ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
    ctx.fillRect(rx - 14, ry - 118, 28, 118);
    ctx.strokeStyle = reg.accent;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(rx - 14, ry - 118, 28, 118);
    // Faint vertical atmospheric region veil
    const veil = ctx.createLinearGradient(rx, ry - 480, rx, ry);
    veil.addColorStop(0, 'rgba(255,255,255,0)');
    veil.addColorStop(1, `${reg.accent}22`);
    ctx.fillStyle = veil;
    ctx.fillRect(rx - 3, ry - 480, 6, 480);
    // Region numeral & title etched above stone
    ctx.font = '700 11px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = reg.accent;
    ctx.fillText(`${reg.numeral}`, rx, ry - 128);
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
    ctx.fillText(reg.name.toUpperCase(), rx, ry - 142);
  }

  // 1. Warm Bonfire Hearth Auras, Sun-Seal Sky-Beams, NPC Quest Markers & Grand Reward Beacon!
  for (const it of interactables) {
    if (it.kind === 'expedition_bonfire' && it.used) {
      const pulse = 0.85 + Math.sin(time * 3.8) * 0.15;
      const grad = ctx.createRadialGradient(it.x, it.y - 28, 12, it.x, it.y - 28, 185 * pulse);
      grad.addColorStop(0, 'rgba(251, 191, 36, 0.26)');
      grad.addColorStop(0.55, 'rgba(234, 88, 12, 0.10)');
      grad.addColorStop(1, 'rgba(234, 88, 12, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(it.x, it.y - 28, 185 * pulse, 0, Math.PI * 2);
      ctx.fill();
    } else if (it.kind === 'expedition_rune') {
      if (it.used) {
        const pulse = 0.85 + Math.sin(time * 2.9 + it.x) * 0.15;
        // Radiant vertical emerald sky-beam visible from afar!
        const beamGrad = ctx.createLinearGradient(it.x - 24, 0, it.x + 24, 0);
        beamGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
        beamGrad.addColorStop(0.5, `rgba(110, 231, 183, ${0.28 * pulse})`);
        beamGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(it.x - 24, it.y - 540, 48, 540);

        const grad = ctx.createRadialGradient(it.x, it.y - 42, 8, it.x, it.y - 42, 125 * pulse);
        grad.addColorStop(0, 'rgba(52, 211, 153, 0.28)');
        grad.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(it.x, it.y - 42, 125 * pulse, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Subtle pulsing beckon halo on unawakened Sun-Seals
        const pulse = 0.65 + 0.35 * Math.sin(time * 3.4 + it.x);
        ctx.strokeStyle = `rgba(52, 211, 153, ${0.42 * pulse})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(it.x, it.y - 44, 34 + pulse * 6, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (it.kind === 'expedition_npc') {
      const talked = exp.talkedNpcIds.includes(it.id);
      const isTorinTurnIn = it.id === 'exp-npc-torin' && exp.hasAstralOre && !exp.astralOreTurnedIn;
      const bob = Math.sin(time * 4.5 + it.x * 0.02) * 4;
      const my = it.y - 104 + bob;
      if (!talked || isTorinTurnIn) {
        // Golden Quest Exclamation `!` or Turn-In `?` badge
        const col = isTorinTurnIn ? '#38bdf8' : '#facc15';
        const glow = ctx.createRadialGradient(it.x, my, 2, it.x, my, 22);
        glow.addColorStop(0, isTorinTurnIn ? 'rgba(56, 189, 248, 0.5)' : 'rgba(250, 204, 21, 0.5)');
        glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(it.x, my, 22, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '900 18px "Cinzel", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#090b12';
        ctx.lineWidth = 4;
        const mark = isTorinTurnIn ? '?' : '!';
        ctx.strokeText(mark, it.x, my + 6);
        ctx.fillStyle = col;
        ctx.fillText(mark, it.x, my + 6);
      } else {
        // Subtle green checkmark for already aided NPC
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(110, 231, 183, 0.85)';
        ctx.fillText('✓', it.x, it.y - 96);
      }
    } else if (it.kind === 'expedition_quest_item' && !it.used) {
      const pulse = 0.75 + 0.25 * Math.sin(time * 5);
      const grad = ctx.createRadialGradient(it.x, it.y - 30, 6, it.x, it.y - 30, 72 * pulse);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(it.x, it.y - 30, 72 * pulse, 0, Math.PI * 2);
      ctx.fill();
    } else if (it.kind === 'expedition_reward' && !it.locked) {
      // Blazing golden royal sky-beam over the unlocked Sovereign Reward Vault!
      const pulse = 0.82 + 0.18 * Math.sin(time * 4.2);
      const beam = ctx.createLinearGradient(it.x - 42, 0, it.x + 42, 0);
      beam.addColorStop(0, 'rgba(250, 204, 21, 0)');
      beam.addColorStop(0.5, `rgba(254, 240, 138, ${0.42 * pulse})`);
      beam.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = beam;
      ctx.fillRect(it.x - 42, it.y - 560, 84, 560);

      const halo = ctx.createRadialGradient(it.x, it.y - 46, 12, it.x, it.y - 46, 150 * pulse);
      halo.addColorStop(0, 'rgba(253, 224, 71, 0.42)');
      halo.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(it.x, it.y - 46, 150 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Downed Co-Op Ally Spirit Revive Halos!
  for (const f of partyFighters) {
    if (f.alive) continue;
    const bob = Math.sin(time * 4.5 + f.slotIndex) * 4;
    const r = 24 + Math.sin(time * 6) * 3;

    // Ground spirit ring
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y - 4, r, r * 0.35, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Soul orb floating above downed hero
    const grad = ctx.createRadialGradient(f.x, f.y - 32 + bob, 3, f.x, f.y - 32 + bob, 22);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(0.55, 'rgba(251, 191, 36, 0.55)');
    grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(f.x, f.y - 32 + bob, 22, 0, Math.PI * 2);
    ctx.fill();

    // Prompt banner
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#07090f';
    ctx.lineWidth = 3;
    const msg = `[E] REVIVE ${f.name.split(' ')[0].toUpperCase()}`;
    ctx.strokeText(msg, f.x, f.y - 60 + bob);
    ctx.fillStyle = '#fde047';
    ctx.fillText(msg, f.x, f.y - 60 + bob);
  }

  // 3. Miserable Final Boss Hazards (Telegraphed Gloom Pillars & Soul Drain Rings!)
  for (const hz of exp.bossHazards) {
    if (!hz.erupted) {
      const ratio = 1 - Math.max(0, hz.telegraph) / Math.max(0.1, hz.maxTelegraph);
      if (hz.kind === 'gloom_pillar') {
        // Warning crimson circle on floor filling inward
        ctx.fillStyle = `rgba(225, 29, 72, ${0.14 + ratio * 0.24})`;
        ctx.beginPath();
        ctx.ellipse(hz.x, hz.y - 4, hz.radius, hz.radius * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(hz.x, hz.y - 4, hz.radius, hz.radius * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Inner converging countdown ring
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(
          hz.x,
          hz.y - 4,
          Math.max(6, hz.radius * (1 - ratio)),
          Math.max(3, hz.radius * 0.28 * (1 - ratio)),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        // Faint vertical preview beam
        ctx.fillStyle = `rgba(244, 63, 94, ${0.06 + ratio * 0.14})`;
        ctx.fillRect(hz.x - hz.radius * 0.35, hz.y - 340, hz.radius * 0.7, 340);
      } else {
        // Soul Drain ground wave telegraph
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(hz.x, hz.y - 24, hz.radius * (0.35 + ratio * 0.65), 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(168, 85, 247, ${0.12 + ratio * 0.18})`;
        ctx.beginPath();
        ctx.arc(hz.x, hz.y - 24, hz.radius * (0.35 + ratio * 0.65), 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const alpha = Math.max(0, Math.min(1, hz.life / 0.55));
      if (hz.kind === 'gloom_pillar') {
        const w = hz.radius * 1.15;
        const grad = ctx.createLinearGradient(hz.x - w * 0.5, 0, hz.x + w * 0.5, 0);
        grad.addColorStop(0, `rgba(159, 18, 57, 0)`);
        grad.addColorStop(0.25, `rgba(225, 29, 72, ${0.72 * alpha})`);
        grad.addColorStop(0.5, `rgba(254, 226, 226, ${0.9 * alpha})`);
        grad.addColorStop(0.75, `rgba(225, 29, 72, ${0.72 * alpha})`);
        grad.addColorStop(1, `rgba(159, 18, 57, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(hz.x - w * 0.5, hz.y - 420, w, 424);
      } else {
        ctx.strokeStyle = `rgba(216, 180, 254, ${alpha})`;
        ctx.lineWidth = 7 * alpha;
        ctx.beginPath();
        ctx.arc(hz.x, hz.y - 24, hz.radius * (1.2 - alpha * 0.2), 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

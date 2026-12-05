import { Enemy } from './types';

export interface AlienSpriteState {
  w: number;
  h: number;
  t: number;
  scale: number;
  bob: number;
  stridePhase: number;
  isMoving: boolean;
  isAirborne: boolean;
  isCharging: boolean;
  chargeProg: number;
  isLunging: boolean;
  isSwinging: boolean;
  windupLift: number;
  pick: (normal: string, hitTint?: string) => string;
}

function poly(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  fill: string,
  stroke = '#050812',
  lineWidth = 1.6
): void {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (lineWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function limb(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  width: number,
  color: string,
  outline = '#050812'
): void {
  ctx.lineCap = 'round';
  ctx.strokeStyle = outline;
  ctx.lineWidth = width + 2.2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function glowCore(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  coreColor = '#ffffff'
): void {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0.5, x, y, r * 2.8);
  g.addColorStop(0, color);
  g.addColorStop(0.5, color + '55');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = coreColor;
  ctx.beginPath();
  ctx.arc(x + r * 0.18, y - r * 0.18, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawThrusterCone(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  length: number,
  angle: number,
  outerColor: string,
  innerColor = '#e0f2fe'
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const g = ctx.createLinearGradient(0, 0, 0, length);
  g.addColorStop(0, outerColor);
  g.addColorStop(0.55, outerColor + '88');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-width * 0.5, 0);
  ctx.lineTo(width * 0.5, 0);
  ctx.lineTo(0, length);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = innerColor;
  ctx.beginPath();
  ctx.moveTo(-width * 0.24, 0);
  ctx.lineTo(width * 0.24, 0);
  ctx.lineTo(0, length * 0.55);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Renders all 8 Alien Ship regular enemies and all 5 Alien Ship bosses.
 * Returns true if the enemy type was handled.
 */
export function drawAlienShipEnemySprite(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  s: AlienSpriteState
): boolean {
  const { w, h, t, scale, bob, stridePhase, isMoving, isAirborne, isCharging, chargeProg, isLunging, isSwinging, windupLift, pick } = s;

  switch (enemy.type) {
    // =========================================================================
    // 1. PLASMA SAUCER-DRONE (Upgraded Multi-Ring Xeno Interceptor Drone)
    // =========================================================================
    case 'plasma_drone': {
      const hover = Math.sin(t * 4.8 + enemy.id) * 5 * scale;
      const cy = -h * 0.65 + hover;
      const hull = pick('#1e293b');
      const trim = pick('#334155');
      const glow = isCharging ? '#f472b6' : '#22d3ee';

      // Twin vectored micro-thrusters beneath saucer
      const flame = (10 + Math.sin(t * 28) * 3 + (isCharging ? 7 * chargeProg : 0)) * scale;
      drawThrusterCone(ctx, -w * 0.26, cy + h * 0.26, 6 * scale, flame, 0.16, '#22d3ee');
      drawThrusterCone(ctx, w * 0.26, cy + h * 0.26, 6 * scale, flame, -0.16, '#22d3ee');

      // Spinning outer gyro-ring behind saucer
      ctx.save();
      ctx.translate(0, cy);
      ctx.strokeStyle = glow;
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([7 * scale, 5 * scale]);
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.72, h * 0.32, Math.sin(t * 3) * 0.12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Main biomechanical saucer hull + wing fins
      poly(
        ctx,
        [
          [-w * 0.62, cy + h * 0.04],
          [-w * 0.24, cy - h * 0.32],
          [w * 0.24, cy - h * 0.32],
          [w * 0.66, cy + h * 0.04],
          [w * 0.36, cy + h * 0.26],
          [-w * 0.36, cy + h * 0.26],
        ],
        hull,
        glow,
        1.8
      );
      // Top dome canopy
      ctx.fillStyle = pick('#0f172a');
      ctx.strokeStyle = trim;
      ctx.lineWidth = 1.5 * scale;
      ctx.beginPath();
      ctx.ellipse(0, cy - h * 0.24, w * 0.3, h * 0.28, 0, Math.PI, 0);
      ctx.fill();
      ctx.stroke();

      // Scanning laser optic eye
      glowCore(ctx, w * 0.2, cy - h * 0.04, (4.5 + (isCharging ? 3 * chargeProg : 0)) * scale, glow);

      // Underslung plasma emitter prong
      poly(
        ctx,
        [
          [w * 0.1, cy + h * 0.2],
          [w * 0.56, cy + h * 0.14],
          [w * 0.44, cy + h * 0.32],
          [w * 0.08, cy + h * 0.3],
        ],
        trim,
        glow,
        1.2
      );
      if (isCharging) {
        glowCore(ctx, w * 0.56, cy + h * 0.18, (4 + chargeProg * 5) * scale, '#f472b6');
      }
      return true;
    }

    // =========================================================================
    // 2. XENO LEAPER (void_stalker — Upgraded Biomechanical Quadruped Stalker)
    // =========================================================================
    case 'void_stalker': {
      const chitin = pick('#1e1b4b');
      const rib = pick('#312e81');
      const accent = isCharging || isLunging ? '#f472b6' : '#a855f7';
      const legSwing = isMoving ? Math.sin(stridePhase) * w * 0.26 : 0;

      // Barbed whip-tail arching behind
      const tailWave = Math.sin(t * 7.5) * 10 * scale;
      ctx.strokeStyle = '#050812';
      ctx.lineWidth = 6 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-w * 0.32, -h * 0.46 + bob);
      ctx.quadraticCurveTo(-w * 0.78, -h * 0.72 + tailWave, -w * 0.56, -h * 1.05 + bob);
      ctx.stroke();
      ctx.strokeStyle = rib;
      ctx.lineWidth = 3.6 * scale;
      ctx.stroke();
      // Glowing plasma stinger tip
      poly(
        ctx,
        [
          [-w * 0.56, -h * 1.08 + bob],
          [-w * 0.36, -h * 1.02 + bob],
          [-w * 0.52, -h * 0.94 + bob],
        ],
        accent,
        '#ffffff',
        1
      );

      // Digitigrade stalker legs
      limb(ctx, -w * 0.22, -h * 0.38 + bob, -w * 0.36 - legSwing, -h * 0.16, 4.5 * scale, rib);
      limb(ctx, -w * 0.36 - legSwing, -h * 0.16, -w * 0.24 - legSwing, 0, 3.8 * scale, chitin);
      limb(ctx, w * 0.18, -h * 0.42 + bob, w * 0.32 + legSwing, -h * 0.18, 4.5 * scale, rib);
      limb(ctx, w * 0.32 + legSwing, -h * 0.18, w * 0.26 + legSwing, 0, 3.8 * scale, chitin);

      // Hunched alien rib-carapace torso
      poly(
        ctx,
        [
          [-w * 0.38, -h * 0.48 + bob],
          [-w * 0.1, -h * 0.76 + bob],
          [w * 0.32, -h * 0.72 + bob],
          [w * 0.42, -h * 0.44 + bob],
          [0, -h * 0.34 + bob],
        ],
        chitin,
        accent,
        1.8
      );
      // Dorsal bioluminescent spine vents
      for (let i = 0; i < 3; i++) {
        glowCore(ctx, (-0.18 + i * 0.17) * w, (-0.72 + i * 0.03) * h + bob, 2.4 * scale, '#22d3ee');
      }

      // Elongated xenomorph crest head + twin glowing mandibles
      poly(
        ctx,
        [
          [w * 0.16, -h * 0.74 + bob],
          [-w * 0.18, -h * 0.96 + bob],
          [w * 0.44, -h * 0.88 + bob],
          [w * 0.56, -h * 0.68 + bob],
          [w * 0.24, -h * 0.6 + bob],
        ],
        pick('#0f172a'),
        accent,
        1.6
      );
      glowCore(ctx, w * 0.38, -h * 0.78 + bob, 3.4 * scale, accent);

      // Razor plasma foreclaws
      const clawLift = isCharging ? -14 * chargeProg * scale : isLunging ? 12 * scale : 0;
      limb(ctx, w * 0.22, -h * 0.54 + bob, w * 0.54, -h * 0.42 + bob + clawLift, 4 * scale, accent, '#050812');
      return true;
    }

    // =========================================================================
    // 3. EXO-RAIL WALKER (mech_turret — Upgraded Bipedal Heavy Railgun Mech)
    // =========================================================================
    case 'mech_turret': {
      const armor = pick('#1e293b');
      const plate = pick('#334155');
      const rail = isCharging ? '#fbbf24' : '#38bdf8';
      const step = isMoving ? Math.sin(stridePhase) * w * 0.16 : 0;

      // Hydraulic reverse-joint walker legs
      limb(ctx, -w * 0.2, -h * 0.42 + bob, -w * 0.34 - step, -h * 0.2, 6 * scale, plate);
      limb(ctx, -w * 0.34 - step, -h * 0.2, -w * 0.2 - step, 0, 5.5 * scale, armor);
      limb(ctx, w * 0.2, -h * 0.42 + bob, w * 0.08 + step, -h * 0.2, 6 * scale, plate);
      limb(ctx, w * 0.08 + step, -h * 0.2, w * 0.22 + step, 0, 5.5 * scale, armor);

      // Heavy angular chassis hull
      poly(
        ctx,
        [
          [-w * 0.44, -h * 0.88 + bob],
          [w * 0.36, -h * 0.92 + bob],
          [w * 0.46, -h * 0.46 + bob],
          [-w * 0.38, -h * 0.42 + bob],
        ],
        armor,
        rail,
        2.0
      );
      // Shoulder missile/capacitor pod
      poly(
        ctx,
        [
          [-w * 0.36, -h * 1.06 + bob],
          [w * 0.04, -h * 1.06 + bob],
          [w * 0.08, -h * 0.88 + bob],
          [-w * 0.36, -h * 0.88 + bob],
        ],
        plate,
        '#94a3b8',
        1.4
      );
      // glowing optic visor slit
      ctx.fillStyle = rail;
      ctx.fillRect(w * 0.04, -h * 0.78 + bob, w * 0.34, 5 * scale);
      glowCore(ctx, w * 0.24, -h * 0.75 + bob, 4 * scale, rail);

      // Overslung Twin-Prong Electromagnetic Railgun
      const recoil = isSwinging ? -6 * scale : 0;
      poly(
        ctx,
        [
          [w * 0.1 + recoil, -h * 0.64 + bob],
          [w * 0.88 + recoil, -h * 0.64 + bob],
          [w * 0.88 + recoil, -h * 0.54 + bob],
          [w * 0.1 + recoil, -h * 0.52 + bob],
        ],
        plate,
        rail,
        1.6
      );
      // Glowing rail coils
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = rail;
        ctx.fillRect(w * (0.28 + i * 0.18) + recoil, -h * 0.62 + bob, 4 * scale, 7 * scale);
      }
      if (isCharging) {
        glowCore(ctx, w * 0.9, -h * 0.59 + bob, (4 + chargeProg * 7) * scale, '#fbbf24');
      }
      return true;
    }

    // =========================================================================
    // 4. PHASE-SCYTHE MANTIS (alien_xeno_mantis — Blink-Flanking Plasma Assassin)
    // =========================================================================
    case 'alien_xeno_mantis': {
      const shell = pick('#162044');
      const crest = pick('#312e81');
      const blade = isCharging ? '#e879f9' : '#22d3ee';
      const step = isMoving ? Math.sin(stridePhase) * w * 0.22 : 0;

      // Translucent phase-cloak afterimage trail
      ctx.save();
      ctx.globalAlpha = isLunging ? 0.45 : 0.2;
      poly(
        ctx,
        [
          [-w * 0.68, -h * 0.82 + bob],
          [-w * 0.18, -h * 0.92 + bob],
          [-w * 0.32, -h * 0.24 + bob],
          [-w * 0.72, -h * 0.32 + bob],
        ],
        '#22d3ee',
        '#22d3ee',
        0
      );
      ctx.restore();

      // Long insectoid runner legs
      limb(ctx, -w * 0.14, -h * 0.42 + bob, -w * 0.28 - step, -h * 0.2, 4 * scale, crest);
      limb(ctx, -w * 0.28 - step, -h * 0.2, -w * 0.16 - step, 0, 3.4 * scale, shell);
      limb(ctx, w * 0.12, -h * 0.42 + bob, w * 0.24 + step, -h * 0.2, 4 * scale, crest);
      limb(ctx, w * 0.24 + step, -h * 0.2, w * 0.14 + step, 0, 3.4 * scale, shell);

      // Tapered segmented mantis thorax
      poly(
        ctx,
        [
          [-w * 0.24, -h * 0.44 + bob],
          [-w * 0.34, -h * 0.78 + bob],
          [w * 0.28, -h * 0.84 + bob],
          [w * 0.22, -h * 0.42 + bob],
        ],
        shell,
        blade,
        1.8
      );

      // Swept-back bio-crest head with triple cyan optic cluster
      poly(
        ctx,
        [
          [-w * 0.28, -h * 1.06 + bob],
          [w * 0.24, -h * 1.02 + bob],
          [w * 0.38, -h * 0.84 + bob],
          [-w * 0.04, -h * 0.8 + bob],
        ],
        crest,
        blade,
        1.6
      );
      glowCore(ctx, w * 0.22, -h * 0.92 + bob, 3.2 * scale, blade);
      glowCore(ctx, w * 0.1, -h * 0.96 + bob, 2.2 * scale, '#e879f9');

      // Twin blazing curved plasma-scythe forelimbs!
      const slashRot = isCharging ? -0.75 * chargeProg : isSwinging || isLunging ? 1.05 : 0.12;
      ctx.save();
      ctx.translate(w * 0.24, -h * 0.72 + bob + windupLift * 0.4);
      ctx.rotate(slashRot);
      // Back scythe
      poly(
        ctx,
        [
          [-3 * scale, 0],
          [w * 0.22, -h * 0.24],
          [w * 0.74, -h * 0.06],
          [w * 0.42, -h * 0.04],
          [w * 0.14, -h * 0.14],
        ],
        '#a855f7',
        '#ffffff',
        1.2
      );
      // Front main glowing plasma scythe
      poly(
        ctx,
        [
          [0, 4 * scale],
          [w * 0.32, -h * 0.18],
          [w * 0.92, h * 0.1],
          [w * 0.56, h * 0.04],
          [w * 0.22, -h * 0.06],
        ],
        blade,
        '#ffffff',
        1.6
      );
      ctx.restore();
      return true;
    }

    // =========================================================================
    // 5. GRAV-WELL PSION (alien_grav_weaver — Telekinetic Floating Overseer)
    // =========================================================================
    case 'alien_grav_weaver': {
      const hover = Math.sin(t * 3.6 + enemy.id) * 6 * scale;
      const cy = -h * 0.58 + hover;
      const robe = pick('#1e1038');
      const brass = pick('#b45309');
      const psi = isCharging ? '#f0abfc' : '#818cf8';

      // Gyroscopic brass-violet meditation ring behind body
      ctx.save();
      ctx.translate(0, cy - h * 0.08);
      ctx.rotate(t * (isCharging ? 3.8 : 1.5));
      ctx.strokeStyle = brass;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.64, 0, Math.PI * 2);
      ctx.stroke();
      // 4 levitating psionic rune nodes on ring
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        glowCore(ctx, Math.cos(a) * w * 0.64, Math.sin(a) * w * 0.64, 3.2 * scale, psi);
      }
      ctx.restore();

      // Hovering neural cloak tendrils
      for (let i = -1; i <= 1; i++) {
        const wave = Math.sin(t * 6 + i * 1.4) * 7 * scale;
        ctx.strokeStyle = psi;
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(i * w * 0.14, cy + h * 0.2);
        ctx.quadraticCurveTo(i * w * 0.2 + wave, cy + h * 0.42, i * w * 0.12 - wave * 0.5, cy + h * 0.56);
        ctx.stroke();
      }

      // Slender gilded alien psion torso
      poly(
        ctx,
        [
          [-w * 0.28, cy - h * 0.18],
          [w * 0.28, cy - h * 0.18],
          [w * 0.18, cy + h * 0.24],
          [-w * 0.18, cy + h * 0.24],
        ],
        robe,
        '#fbbf24',
        1.6
      );
      glowCore(ctx, 0, cy + h * 0.02, 5 * scale, psi);

      // Enlarged translucent cranial neural dome pulsing with cyan synapses
      ctx.fillStyle = pick('#312e81');
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.ellipse(0, cy - h * 0.36, w * 0.34, h * 0.24, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing synapse arcs inside brain dome
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 1.4 * scale;
      ctx.beginPath();
      ctx.arc(-w * 0.06, cy - h * 0.39, w * 0.14, 0.3, 2.5);
      ctx.stroke();
      // Twin luminous psychic eyes
      glowCore(ctx, w * 0.14, cy - h * 0.3, 3.2 * scale, '#f0abfc');

      // Outstretched telekinetic focus orb when charging
      if (isCharging) {
        glowCore(ctx, w * 0.52, cy - h * 0.05, (6 + chargeProg * 7) * scale, '#e879f9');
      }
      return true;
    }

    // =========================================================================
    // 6. CRYO-THRUSTER MARINE (alien_cryo_trooper — Jetpack EVA Frost-Trooper)
    // =========================================================================
    case 'alien_cryo_trooper': {
      const suit = pick('#cbd5e1');
      const trim = pick('#1e3a5f');
      const cryo = isCharging ? '#e0f2fe' : '#38bdf8';
      const step = isMoving ? Math.sin(stridePhase) * w * 0.2 : 0;

      // Dorsal cryo-jetpack + liquid-nitrogen tanks
      poly(
        ctx,
        [
          [-w * 0.52, -h * 0.86 + bob],
          [-w * 0.24, -h * 0.86 + bob],
          [-w * 0.22, -h * 0.44 + bob],
          [-w * 0.54, -h * 0.44 + bob],
        ],
        trim,
        cryo,
        1.6
      );
      if (isAirborne || isLunging || isCharging) {
        const jetLen = (isAirborne || isLunging ? 26 : 16) * scale + Math.sin(t * 32) * 5 * scale;
        drawThrusterCone(ctx, -w * 0.38, -h * 0.42 + bob, 11 * scale, jetLen, 0.22, '#38bdf8', '#ffffff');
      }

      // Armored EVA boots & legs
      limb(ctx, -w * 0.16, -h * 0.38 + bob, -w * 0.2 - step, 0, 6.2 * scale, trim);
      limb(ctx, w * 0.14, -h * 0.38 + bob, w * 0.18 + step, 0, 6.2 * scale, suit);

      // Bulky pressurized chestplate
      poly(
        ctx,
        [
          [-w * 0.34, -h * 0.82 + bob],
          [w * 0.32, -h * 0.82 + bob],
          [w * 0.26, -h * 0.36 + bob],
          [-w * 0.28, -h * 0.36 + bob],
        ],
        suit,
        trim,
        2.0
      );
      // Chest cryo-core gauge
      glowCore(ctx, w * 0.04, -h * 0.6 + bob, 4.5 * scale, cryo);

      // Alien bulbous EVA helmet with glowing frost visor
      ctx.fillStyle = suit;
      ctx.strokeStyle = trim;
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.ellipse(w * 0.04, -h * 0.94 + bob, w * 0.28, h * 0.17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = cryo;
      ctx.beginPath();
      ctx.ellipse(w * 0.16, -h * 0.94 + bob, w * 0.16, h * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();

      // Heavy Cryo-Beam Rifle
      poly(
        ctx,
        [
          [0, -h * 0.64 + bob],
          [w * 0.78, -h * 0.66 + bob],
          [w * 0.82, -h * 0.52 + bob],
          [0, -h * 0.52 + bob],
        ],
        trim,
        cryo,
        1.6
      );
      if (isCharging) {
        glowCore(ctx, w * 0.84, -h * 0.59 + bob, (5 + chargeProg * 6) * scale, '#7dd3fc');
      }
      return true;
    }

    // =========================================================================
    // 7. AEGIS PRISM-SENTINEL (alien_shield_sentinel — Hardlight Shield Automaton)
    // =========================================================================
    case 'alien_shield_sentinel': {
      const hull = pick('#1e293b');
      const gold = pick('#d97706');
      const shieldColor = isCharging || isLunging ? '#fbbf24' : '#38bdf8';
      const step = isMoving ? Math.sin(stridePhase) * w * 0.16 : 0;

      // Tripod mechanical legs
      limb(ctx, -w * 0.22, -h * 0.36 + bob, -w * 0.34 - step, 0, 5.5 * scale, hull);
      limb(ctx, 0, -h * 0.36 + bob, 0, 0, 5 * scale, '#334155');
      limb(ctx, w * 0.2, -h * 0.36 + bob, w * 0.3 + step, 0, 5.5 * scale, hull);

      // Hexagonal gilded sentinel chassis
      poly(
        ctx,
        [
          [-w * 0.36, -h * 0.9 + bob],
          [w * 0.16, -h * 0.96 + bob],
          [w * 0.38, -h * 0.68 + bob],
          [w * 0.28, -h * 0.36 + bob],
          [-w * 0.32, -h * 0.36 + bob],
          [-w * 0.44, -h * 0.64 + bob],
        ],
        hull,
        gold,
        2.0
      );
      // Amber central cyclops optic
      glowCore(ctx, w * 0.1, -h * 0.72 + bob, 6 * scale, '#fbbf24');

      // Dorsal twin arc-rail antennae
      limb(ctx, -w * 0.22, -h * 0.9 + bob, -w * 0.36, -h * 1.14 + bob, 3.2 * scale, gold);
      glowCore(ctx, -w * 0.36, -h * 1.14 + bob, 3 * scale, shieldColor);

      // PROJECTED HARDLIGHT HEXAGONAL FRONT SHIELD!
      ctx.save();
      const sx = w * 0.52 + (isLunging ? 8 * scale : 0);
      const sy = -h * 0.56 + bob;
      ctx.fillStyle = isCharging || isLunging ? 'rgba(251, 191, 36, 0.34)' : 'rgba(56, 189, 248, 0.28)';
      ctx.strokeStyle = shieldColor;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(sx - 4 * scale, sy - h * 0.44);
      ctx.lineTo(sx + 10 * scale, sy - h * 0.22);
      ctx.lineTo(sx + 10 * scale, sy + h * 0.22);
      ctx.lineTo(sx - 4 * scale, sy + h * 0.44);
      ctx.lineTo(sx - 12 * scale, sy + h * 0.22);
      ctx.lineTo(sx - 12 * scale, sy - h * 0.22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Inner hex energy grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.1 * scale;
      ctx.beginPath();
      ctx.moveTo(sx - 8 * scale, sy - h * 0.14);
      ctx.lineTo(sx + 8 * scale, sy - h * 0.14);
      ctx.moveTo(sx - 8 * scale, sy + h * 0.14);
      ctx.lineTo(sx + 8 * scale, sy + h * 0.14);
      ctx.stroke();
      ctx.restore();
      return true;
    }

    // =========================================================================
    // 8. XENO-HATCH CARRIER (alien_bio_swarm_pod — Floating Bio-Sac Acid Drone)
    // =========================================================================
    case 'alien_bio_swarm_pod': {
      const hover = Math.sin(t * 4.0 + enemy.id) * 7 * scale;
      const pulse = 1 + Math.sin(t * 6.5) * 0.06;
      const cy = -h * 0.62 + hover;
      const acid = isCharging ? '#fde047' : '#4ade80';

      // Trailing stinging bio-cilia tendrils
      for (let i = -2; i <= 2; i++) {
        const tx = i * w * 0.14;
        const sway = Math.sin(t * 7 + i * 1.2) * 8 * scale;
        ctx.strokeStyle = i % 2 === 0 ? acid : '#a855f7';
        ctx.lineWidth = 2.6 * scale;
        ctx.beginPath();
        ctx.moveTo(tx, cy + h * 0.18);
        ctx.quadraticCurveTo(tx + sway, cy + h * 0.42, tx - sway * 0.5, cy + h * 0.62);
        ctx.stroke();
      }

      // Translucent bulbous bio-dome hive sac
      ctx.save();
      ctx.translate(0, cy);
      ctx.scale(pulse, 2 - pulse);
      const g = ctx.createRadialGradient(0, -h * 0.05, 4 * scale, 0, 0, w * 0.56);
      g.addColorStop(0, '#10b981cc');
      g.addColorStop(0.55, '#4c1d95cc');
      g.addColorStop(1, '#1e1b4bee');
      ctx.fillStyle = g;
      ctx.strokeStyle = acid;
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.52, h * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pulsing glowing embryo core inside sac
      glowCore(ctx, 0, 0, (7 + (isCharging ? 4 * chargeProg : 0)) * scale, acid, '#fef08a');

      // Chitinous crown cap & side bio-vents
      poly(
        ctx,
        [
          [-w * 0.42, -h * 0.2],
          [0, -h * 0.52],
          [w * 0.42, -h * 0.2],
          [w * 0.22, -h * 0.12],
          [-w * 0.22, -h * 0.12],
        ],
        pick('#1e1b4b'),
        '#c084fc',
        1.6
      );
      ctx.restore();
      return true;
    }

    // =========================================================================
    // BOSS 1: VEX-7 · DROPSHIP ENFORCER-MECH (boss_alien_enforcer)
    // =========================================================================
    case 'boss_alien_enforcer': {
      const hull = pick(enemy.enraged ? '#2a1228' : '#162033');
      const armor = pick(enemy.enraged ? '#4c1d4b' : '#293954');
      const glow = enemy.enraged ? '#f43f5e' : '#f59e0b';
      const cyan = enemy.enraged ? '#fb7185' : '#22d3ee';
      const step = isMoving ? Math.sin(stridePhase) * w * 0.16 : 0;

      // Twin dorsal dropship wing-thrusters!
      poly(
        ctx,
        [
          [-w * 0.34, -h * 0.84 + bob],
          [-w * 0.92, -h * 1.06 + bob],
          [-w * 0.78, -h * 0.64 + bob],
          [-w * 0.34, -h * 0.62 + bob],
        ],
        armor,
        cyan,
        2.0
      );
      if (isAirborne || isLunging || isCharging) {
        const jet = (isAirborne || isLunging ? 46 : 26) * scale;
        drawThrusterCone(ctx, -w * 0.76, -h * 0.64 + bob, 16 * scale, jet, 0.24, cyan, '#ffffff');
        drawThrusterCone(ctx, -w * 0.48, -h * 0.62 + bob, 14 * scale, jet * 0.85, 0.18, glow, '#ffffff');
      }

      // Massive hydraulic piston legs
      limb(ctx, -w * 0.22, -h * 0.42 + bob, -w * 0.34 - step, -h * 0.2, 10 * scale, armor);
      limb(ctx, -w * 0.34 - step, -h * 0.2, -w * 0.24 - step, 0, 9.5 * scale, hull);
      limb(ctx, w * 0.2, -h * 0.42 + bob, w * 0.08 + step, -h * 0.2, 10 * scale, armor);
      limb(ctx, w * 0.08 + step, -h * 0.2, w * 0.24 + step, 0, 9.5 * scale, hull);
      // Heavy foot claws
      poly(ctx, [[-w * 0.36 - step, 0], [-w * 0.12 - step, 0], [-w * 0.16 - step, -10 * scale], [-w * 0.32 - step, -10 * scale]], armor, cyan, 1.4);
      poly(ctx, [[w * 0.12 + step, 0], [w * 0.38 + step, 0], [w * 0.32 + step, -10 * scale], [w * 0.16 + step, -10 * scale]], armor, cyan, 1.4);

      // Sloped dropship-cockpit heavy exo-torso
      poly(
        ctx,
        [
          [-w * 0.46, -h * 0.92 + bob],
          [w * 0.38, -h * 0.96 + bob],
          [w * 0.54, -h * 0.58 + bob],
          [w * 0.34, -h * 0.38 + bob],
          [-w * 0.38, -h * 0.38 + bob],
        ],
        hull,
        glow,
        2.4
      );
      // Glowing cockpit visor glass slit
      poly(
        ctx,
        [
          [w * 0.04, -h * 0.88 + bob],
          [w * 0.42, -h * 0.84 + bob],
          [w * 0.46, -h * 0.72 + bob],
          [w * 0.06, -h * 0.74 + bob],
        ],
        glow,
        '#ffffff',
        1.4
      );
      // Reactor chest core
      glowCore(ctx, w * 0.04, -h * 0.56 + bob, 9 * scale, cyan);

      // Underslung Twin-Barrel Rotary Plasma Gatling Arm!
      ctx.save();
      ctx.translate(w * 0.26, -h * 0.6 + bob + windupLift * 0.4);
      ctx.rotate(isCharging ? -0.18 * chargeProg : 0.04);
      poly(
        ctx,
        [
          [-w * 0.1, -12 * scale],
          [w * 0.68, -14 * scale],
          [w * 0.68, 12 * scale],
          [-w * 0.1, 10 * scale],
        ],
        armor,
        glow,
        1.8
      );
      // Spinning rotary barrel bands
      for (let b = 0; b < 3; b++) {
        ctx.fillStyle = b === Math.floor(t * 16) % 3 ? '#ffffff' : cyan;
        ctx.fillRect(w * (0.2 + b * 0.16), -11 * scale, 5 * scale, 22 * scale);
      }
      if (isCharging) {
        glowCore(ctx, w * 0.74, 0, (7 + chargeProg * 9) * scale, glow);
      }
      ctx.restore();
      return true;
    }

    // =========================================================================
    // BOSS 2: PROBE-ALPHA · ORBITAL ANNIHILATOR CORE (boss_alien_probe_alpha)
    // =========================================================================
    case 'boss_alien_probe_alpha': {
      const hover = Math.sin(t * 3.0) * 8 * scale;
      const cy = -h * 0.56 + hover;
      const core = enemy.enraged ? '#f43f5e' : '#10b981';
      const arc = enemy.enraged ? '#fbbf24' : '#22d3ee';
      const ringSpeed = enemy.enraged ? 2.4 : 1.25;

      // Outer Counter-Rotating Dyson-Sphere Gyroscope Ring #1
      ctx.save();
      ctx.translate(0, cy);
      ctx.rotate(t * ringSpeed);
      ctx.strokeStyle = pick('#334155');
      ctx.lineWidth = 7 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = arc;
      ctx.lineWidth = 2.6 * scale;
      ctx.setLineDash([16 * scale, 10 * scale]);
      ctx.stroke();
      ctx.setLineDash([]);
      // 4 Extendable Plasma Emitter Fins on Outer Ring
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.save();
        ctx.rotate(a);
        poly(
          ctx,
          [
            [w * 0.66, -7 * scale],
            [w * 0.98 + (isCharging ? 10 * chargeProg * scale : 0), -4 * scale],
            [w * 0.98 + (isCharging ? 10 * chargeProg * scale : 0), 4 * scale],
            [w * 0.66, 7 * scale],
          ],
          pick('#1e293b'),
          core,
          1.6
        );
        glowCore(ctx, w * 0.92, 0, 4 * scale, core);
        ctx.restore();
      }
      ctx.restore();

      // Inner Counter-Rotating Gyroscope Ring #2
      ctx.save();
      ctx.translate(0, cy);
      ctx.rotate(-t * ringSpeed * 1.55);
      ctx.strokeStyle = core;
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.54, w * 0.28, 0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.54, w * 0.28, -0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Central Armored Spherical Super-Probe Core
      ctx.fillStyle = pick('#0f172a');
      ctx.strokeStyle = arc;
      ctx.lineWidth = 2.8 * scale;
      ctx.beginPath();
      ctx.arc(0, cy, w * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Blazing Multi-Ring Optic Iris Eye (dilates when charging!)
      const irisR = (13 + (isCharging ? 7 * chargeProg : 0)) * scale;
      glowCore(ctx, w * 0.08, cy, irisR, core, '#ffffff');
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.arc(w * 0.08, cy, irisR * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      return true;
    }

    // =========================================================================
    // BOSS 3: KRYON-IX · ZERO-G STAR-GOLEM (boss_alien_star_golem)
    // =========================================================================
    case 'boss_alien_star_golem': {
      const floatOff = Math.sin(t * 2.8) * 6 * scale;
      const armor = pick(enemy.enraged ? '#2e1065' : '#1e1b4b');
      const crystal = enemy.enraged ? '#f472b6' : '#a855f7';
      const cyan = '#22d3ee';
      const step = isMoving ? Math.sin(stridePhase) * w * 0.15 : 0;

      // Gravity-suspended heavy armored pillar legs
      poly(
        ctx,
        [
          [-w * 0.36 - step, -h * 0.36 + bob],
          [-w * 0.14 - step, -h * 0.36 + bob],
          [-w * 0.18 - step, 0],
          [-w * 0.4 - step, 0],
        ],
        armor,
        crystal,
        2.0
      );
      poly(
        ctx,
        [
          [w * 0.14 + step, -h * 0.36 + bob],
          [w * 0.36 + step, -h * 0.36 + bob],
          [w * 0.4 + step, 0],
          [w * 0.18 + step, 0],
        ],
        armor,
        crystal,
        2.0
      );

      // Glowing Void-Singularity Chest Cavity (orbiting chest plates around dark-purple star core!)
      ctx.fillStyle = '#05020f';
      ctx.beginPath();
      ctx.arc(0, -h * 0.62 + floatOff, w * 0.34, 0, Math.PI * 2);
      ctx.fill();
      glowCore(ctx, 0, -h * 0.62 + floatOff, (14 + (isCharging ? 6 * chargeProg : 0)) * scale, crystal, '#67e8f9');

      // Split Floating Monolith Torso Shells flanking the black-hole chest
      poly(
        ctx,
        [
          [-w * 0.54, -h * 0.88 + floatOff],
          [-w * 0.16, -h * 0.94 + floatOff],
          [-w * 0.18, -h * 0.42 + floatOff],
          [-w * 0.46, -h * 0.46 + floatOff],
        ],
        armor,
        cyan,
        2.2
      );
      poly(
        ctx,
        [
          [w * 0.16, -h * 0.94 + floatOff],
          [w * 0.54, -h * 0.88 + floatOff],
          [w * 0.46, -h * 0.46 + floatOff],
          [w * 0.18, -h * 0.42 + floatOff],
        ],
        armor,
        cyan,
        2.2
      );

      // Floating Horned Monolith Head
      const headY = -h * 1.04 + floatOff * 1.3;
      poly(
        ctx,
        [
          [-w * 0.24, headY - h * 0.14],
          [0, headY - h * 0.26],
          [w * 0.24, headY - h * 0.14],
          [w * 0.18, headY + h * 0.08],
          [-w * 0.18, headY + h * 0.08],
        ],
        pick('#0f172a'),
        crystal,
        2.2
      );
      glowCore(ctx, w * 0.08, headY - h * 0.06, 5.5 * scale, cyan);

      // DETACHED FLOATING GRAVITY-GAUNTLET FISTS!
      const fistPunch = isLunging || isSwinging ? w * 0.36 : isCharging ? -w * 0.14 * chargeProg : 0;
      const fistWave = Math.sin(t * 4.5) * 9 * scale;
      // Back floating gauntlet
      ctx.strokeStyle = crystal + '88';
      ctx.lineWidth = 2.4 * scale;
      ctx.setLineDash([5 * scale, 5 * scale]);
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -h * 0.68 + floatOff);
      ctx.lineTo(-w * 0.72, -h * 0.52 - fistWave);
      ctx.stroke();
      ctx.setLineDash([]);
      poly(
        ctx,
        [
          [-w * 0.86, -h * 0.64 - fistWave],
          [-w * 0.58, -h * 0.64 - fistWave],
          [-w * 0.56, -h * 0.38 - fistWave],
          [-w * 0.84, -h * 0.38 - fistWave],
        ],
        armor,
        crystal,
        2.0
      );

      // Front floating rocket-gauntlet
      ctx.strokeStyle = cyan + 'aa';
      ctx.lineWidth = 2.4 * scale;
      ctx.setLineDash([5 * scale, 5 * scale]);
      ctx.beginPath();
      ctx.moveTo(w * 0.44, -h * 0.68 + floatOff);
      ctx.lineTo(w * 0.72 + fistPunch, -h * 0.56 + fistWave);
      ctx.stroke();
      ctx.setLineDash([]);
      poly(
        ctx,
        [
          [w * 0.56 + fistPunch, -h * 0.7 + fistWave],
          [w * 0.92 + fistPunch, -h * 0.68 + fistWave],
          [w * 0.9 + fistPunch, -h * 0.4 + fistWave],
          [w * 0.56 + fistPunch, -h * 0.42 + fistWave],
        ],
        armor,
        cyan,
        2.2
      );
      glowCore(ctx, w * 0.76 + fistPunch, -h * 0.55 + fistWave, 5.5 * scale, crystal);
      return true;
    }

    // =========================================================================
    // BOSS 4: ZAL'KETH · ARCHON HIGH-PRAETORIAN (boss_alien_praetorian)
    // =========================================================================
    case 'boss_alien_praetorian': {
      const hover = Math.sin(t * 3.8) * 7 * scale;
      const armor = pick('#1c1033');
      const gold = '#fbbf24';
      const psi = enemy.enraged ? '#f43f5e' : '#c084fc';

      // 6 Floating Golden Psionic Halo-Blades fanned behind shoulders like angelic wings!
      for (let i = 0; i < 6; i++) {
        const side = i < 3 ? -1 : 1;
        const idx = i % 3;
        const a = side * (0.42 + idx * 0.32) + Math.sin(t * 4.5 + i) * 0.08;
        const bx = side * (w * 0.48 + idx * w * 0.16);
        const by = -h * (0.78 - idx * 0.14) + hover;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(a);
        poly(
          ctx,
          [
            [0, -18 * scale],
            [5 * scale, 0],
            [0, 14 * scale],
            [-5 * scale, 0],
          ],
          isCharging ? '#ffffff' : gold,
          psi,
          1.4
        );
        ctx.restore();
      }

      // Regal Amethyst-Gold Neural Cape Ribbons
      const capeWave = Math.sin(t * 5.2) * 14 * scale;
      poly(
        ctx,
        [
          [-w * 0.28, -h * 0.78 + hover],
          [w * 0.24, -h * 0.78 + hover],
          [-w * 0.54 + capeWave, -h * 0.08 + hover],
          [-w * 0.72 + capeWave, -h * 0.18 + hover],
        ],
        '#3b0764cc',
        gold,
        1.6
      );

      // Levitating sleek gilded Praetorian armor body
      poly(
        ctx,
        [
          [-w * 0.34, -h * 0.84 + hover],
          [w * 0.34, -h * 0.84 + hover],
          [w * 0.2, -h * 0.24 + hover],
          [-w * 0.2, -h * 0.24 + hover],
        ],
        armor,
        gold,
        2.2
      );
      glowCore(ctx, 0, -h * 0.58 + hover, 7.5 * scale, psi);

      // Elongated Crested Royal Alien Helm + Tri-Visor
      poly(
        ctx,
        [
          [-w * 0.34, -h * 1.18 + hover],
          [w * 0.26, -h * 1.1 + hover],
          [w * 0.34, -h * 0.88 + hover],
          [-w * 0.14, -h * 0.84 + hover],
        ],
        pick('#0f172a'),
        gold,
        2.0
      );
      glowCore(ctx, w * 0.18, -h * 0.96 + hover, 4.5 * scale, psi);
      glowCore(ctx, w * 0.06, -h * 1.0 + hover, 3 * scale, '#22d3ee');

      // Double-Ended Hardlight Glaive Spear!
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.58 + hover + windupLift * 0.5);
      ctx.rotate(isCharging ? -0.78 * chargeProg : isSwinging || isLunging ? 1.18 : 0.28);
      limb(ctx, 0, -h * 0.42, 0, h * 0.42, 4 * scale, gold);
      // Top plasma glaive blade
      poly(
        ctx,
        [
          [-5 * scale, -h * 0.38],
          [8 * scale, -h * 0.56],
          [0, -h * 0.78],
          [-7 * scale, -h * 0.52],
        ],
        psi,
        '#ffffff',
        1.6
      );
      // Bottom counter-blade
      poly(
        ctx,
        [
          [-4 * scale, h * 0.36],
          [6 * scale, h * 0.5],
          [0, h * 0.64],
          [-5 * scale, h * 0.48],
        ],
        '#22d3ee',
        '#ffffff',
        1.4
      );
      ctx.restore();
      return true;
    }

    // =========================================================================
    // FINAL BIG BOSS: XEL'VORA · VOID ARCHON STAR-HARVESTER (boss_alien_archon)
    // 3-PHASE COSMIC SOVEREIGN WITH MINIATURE SINGULARITY & 6 ORBITING PYLONS!
    // =========================================================================
    case 'boss_alien_archon': {
      const hover = Math.sin(t * 3.1) * 9 * scale;
      const isPhase3 = enemy.hp <= enemy.maxHp * 0.3;
      const primary = isPhase3 ? '#f43f5e' : enemy.enraged ? '#e879f9' : '#22d3ee';
      const secondary = isPhase3 ? '#fef08a' : enemy.enraged ? '#fbbf24' : '#818cf8';
      const hull = pick(isPhase3 ? '#1c0721' : '#0b1126');

      // Miniature Swirling Black-Hole Accretion Disk hovering beneath Archon's carapace!
      ctx.save();
      ctx.translate(0, -h * 0.14 + hover);
      const bhGrad = ctx.createRadialGradient(0, 0, 6 * scale, 0, 0, w * 0.68);
      bhGrad.addColorStop(0, '#000000');
      bhGrad.addColorStop(0.35, primary + 'dd');
      bhGrad.addColorStop(0.68, secondary + '55');
      bhGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bhGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.72, h * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = secondary;
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.56, h * 0.09, Math.sin(t * 2.2) * 0.1, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 6 Orbiting Star-Harvester Plasma Pylon Crystals!
      const pylonCount = isPhase3 ? 6 : 4;
      for (let i = 0; i < pylonCount; i++) {
        const a = t * (isPhase3 ? 2.6 : 1.7) + (i * Math.PI * 2) / pylonCount;
        const px = Math.cos(a) * w * 0.88;
        const py = -h * 0.64 + hover + Math.sin(a) * h * 0.24;
        poly(
          ctx,
          [
            [px, py - 12 * scale],
            [px + 7 * scale, py],
            [px, py + 12 * scale],
            [px - 7 * scale, py],
          ],
          '#1e1b4b',
          primary,
          1.8
        );
        glowCore(ctx, px, py, 4.5 * scale, secondary);
      }

      // Cosmic Starlight Ribbons & Energy Tentacles trailing into the singularity
      for (let i = -2; i <= 2; i++) {
        const tx = i * w * 0.14;
        const wave = Math.sin(t * 5.2 + i * 1.3) * 16 * scale;
        ctx.strokeStyle = i % 2 === 0 ? primary : secondary;
        ctx.lineWidth = (i === 0 ? 4.8 : 3.4) * scale;
        ctx.beginPath();
        ctx.moveTo(tx, -h * 0.34 + hover);
        ctx.quadraticCurveTo(tx + wave, -h * 0.18 + hover, tx * 0.4 - wave * 0.3, -h * 0.08 + hover);
        ctx.stroke();
      }

      // Colossal Swept Star-Crown Mantle Pauldrons
      poly(
        ctx,
        [
          [-w * 0.78, -h * 0.92 + hover],
          [-w * 0.32, -h * 0.88 + hover],
          [-w * 0.22, -h * 0.62 + hover],
          [-w * 0.62, -h * 0.68 + hover],
        ],
        hull,
        secondary,
        2.2
      );
      poly(
        ctx,
        [
          [w * 0.78, -h * 0.92 + hover],
          [w * 0.32, -h * 0.88 + hover],
          [w * 0.22, -h * 0.62 + hover],
          [w * 0.62, -h * 0.68 + hover],
        ],
        hull,
        secondary,
        2.2
      );

      // Biomechanical Dreadnought Sovereign Torso + Star-Core Heart
      poly(
        ctx,
        [
          [-w * 0.44, -h * 0.86 + hover],
          [w * 0.44, -h * 0.86 + hover],
          [w * 0.24, -h * 0.3 + hover],
          [-w * 0.24, -h * 0.3 + hover],
        ],
        hull,
        primary,
        2.6
      );
      glowCore(ctx, 0, -h * 0.58 + hover, (13 + (isCharging ? 6 * chargeProg : 0)) * scale, primary, '#ffffff');

      // Elongated Crystalline Alien Sovereign Cranium + Jagged Celestial Crown
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = primary;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.ellipse(0, -h * 1.0 + hover, w * 0.33, h * 0.24, -0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Crown crests
      poly(ctx, [[-w * 0.24, -h * 1.12 + hover], [-w * 0.42, -h * 1.38 + hover], [-w * 0.08, -h * 1.2 + hover]], secondary, '#ffffff', 1.2);
      poly(ctx, [[0, -h * 1.2 + hover], [w * 0.02, -h * 1.46 + hover], [w * 0.14, -h * 1.18 + hover]], primary, '#ffffff', 1.4);
      poly(ctx, [[w * 0.16, -h * 1.12 + hover], [w * 0.38, -h * 1.34 + hover], [w * 0.28, -h * 1.06 + hover]], secondary, '#ffffff', 1.2);

      // Blazing Star-Visor Slit
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-w * 0.12, -h * 0.99 + hover, w * 0.38, 6 * scale);
      glowCore(ctx, w * 0.14, -h * 0.96 + hover, 7 * scale, primary);

      // Twin Blazing Starlight Plasma Scythes!
      ctx.save();
      ctx.translate(w * 0.44, -h * 0.64 + hover + windupLift * 0.6);
      ctx.rotate(isCharging ? -0.68 * chargeProg : isSwinging || isLunging ? 1.02 : 0.22);
      poly(
        ctx,
        [
          [-5 * scale, 12 * scale],
          [5 * scale, 12 * scale],
          [14 * scale, -h * 0.6],
          [0, -h * 0.8],
          [-9 * scale, -h * 0.56],
        ],
        primary,
        '#ffffff',
        2.0
      );
      ctx.restore();
      return true;
    }

    default:
      return false;
  }
}

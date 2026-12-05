import { Enemy } from './types';

export interface ChateauPelagiaSpriteState {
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
  stroke = '#12080d',
  lineWidth = 1.6
): void {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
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
  outline = '#12080d'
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

function glowOrb(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  core = '#ffffff'
): void {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0.4, x, y, r * 2.8);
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

  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(x + r * 0.16, y - r * 0.16, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLegs(
  ctx: CanvasRenderingContext2D,
  hipY: number,
  w: number,
  stridePhase: number,
  isMoving: boolean,
  isAirborne: boolean,
  greaveCol: string,
  bootCol: string,
  legW: number,
  outline = '#12080d'
): void {
  const swing = isAirborne ? 0.52 : isMoving ? Math.sin(stridePhase) : 0;
  const strideX = w * 0.27 * swing;
  const liftL = isMoving && !isAirborne ? Math.max(0, Math.sin(stridePhase)) * 5 : isAirborne ? 5 : 0;
  const liftR = isMoving && !isAirborne ? Math.max(0, -Math.sin(stridePhase)) * 5 : isAirborne ? 2 : 0;

  const bx1 = -w * 0.14;
  const bx2 = bx1 - strideX;
  const by2 = -liftR;
  limb(ctx, bx1, hipY, bx2, by2 - 6, legW, greaveCol, outline);
  limb(ctx, bx2, by2 - 9, bx2 + 3, by2, legW * 1.08, bootCol, outline);

  const fx1 = w * 0.12;
  const fx2 = fx1 + strideX;
  const fy2 = -liftL;
  limb(ctx, fx1, hipY, fx2, fy2 - 6, legW, greaveCol, outline);
  limb(ctx, fx2, fy2 - 9, fx2 + 4, fy2, legW * 1.08, bootCol, outline);
}

/**
 * Bespoke procedural Canvas sprites for the 8 unique mid-bosses of
 * Velvet Blood Chateau (`noble_mansion`) and Sunken Pelagia (`underwater_city`).
 */
export function drawChateauPelagiaBossSprite(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  s: ChateauPelagiaSpriteState
): boolean {
  const { w, h, t, scale, bob, stridePhase, isMoving, isAirborne, isCharging, isLunging, isSwinging, windupLift, pick } = s;

  switch (enemy.type) {
    // =========================================================================
    // VELVET BLOOD CHATEAU — 1. CAPTAIN OF THE HOUSE GUARD
    // Plumed crimson-and-gold chateau halberdier-duelist with rose-crest buckler
    // =========================================================================
    case 'boss_velvet_captain': {
      const armor = pick('#450a1a');
      const armorHi = pick('#881337');
      const gold = pick('#f5c451');
      const velvet = pick('#be123c');
      const ruby = enemy.enraged ? '#ff1e56' : '#f43f5e';
      const capeFlow = Math.sin(t * 5.2) * 8 + (isLunging ? 18 : 0);

      // Sweeping velvet guard cape behind torso
      poly(
        ctx,
        [
          [-w * 0.24, -h * 0.78 + bob],
          [-w * 0.78 - capeFlow * 0.6, -h * 0.18 + Math.sin(t * 4) * 5],
          [-w * 0.56 - capeFlow * 0.4, -h * 0.04],
          [-w * 0.08, -h * 0.24],
        ],
        velvet,
        '#290410',
        1.8
      );
      // Gold cape trim
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.76 - capeFlow * 0.6, -h * 0.18 + Math.sin(t * 4) * 5);
      ctx.lineTo(-w * 0.56 - capeFlow * 0.4, -h * 0.04);
      ctx.stroke();

      drawLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, armor, gold, 8 * scale);

      // Crimson-gilded cuirass & tassets
      poly(
        ctx,
        [
          [-w * 0.34, -h * 0.34],
          [-w * 0.42, -h * 0.78 + bob],
          [w * 0.4, -h * 0.78 + bob],
          [w * 0.3, -h * 0.34],
        ],
        armor
      );
      // Gold House Vane V-gorget & rose sigil
      poly(
        ctx,
        [
          [-w * 0.32, -h * 0.76 + bob],
          [0, -h * 0.54 + bob],
          [w * 0.32, -h * 0.76 + bob],
          [w * 0.18, -h * 0.8 + bob],
          [0, -h * 0.64 + bob],
          [-w * 0.18, -h * 0.8 + bob],
        ],
        gold
      );
      glowOrb(ctx, 0, -h * 0.61 + bob, 5.2 * scale, ruby);

      // Ornate winged pauldrons
      poly(
        ctx,
        [
          [-w * 0.54, -h * 0.73 + bob],
          [-w * 0.36, -h * 0.86 + bob],
          [-w * 0.16, -h * 0.75 + bob],
          [-w * 0.34, -h * 0.65 + bob],
        ],
        armorHi
      );
      poly(
        ctx,
        [
          [w * 0.16, -h * 0.75 + bob],
          [w * 0.38, -h * 0.86 + bob],
          [w * 0.54, -h * 0.73 + bob],
          [w * 0.34, -h * 0.65 + bob],
        ],
        armorHi
      );

      // Masquerade sallet helm + towering crimson feather plume
      const headY = -h * 0.89 + bob;
      // Flowing crimson plume
      poly(
        ctx,
        [
          [-w * 0.06, headY - 12 * scale],
          [-w * 0.42 - Math.sin(t * 6) * 5, headY - 26 * scale],
          [-w * 0.64 - Math.sin(t * 6) * 8, headY - 10 * scale],
          [-w * 0.28, headY - 4 * scale],
        ],
        velvet,
        '#290410',
        1.5
      );
      poly(
        ctx,
        [
          [-w * 0.22, headY + 9 * scale],
          [-w * 0.26, headY - 12 * scale],
          [w * 0.18, headY - 14 * scale],
          [w * 0.28, headY + 3 * scale],
          [w * 0.12, headY + 11 * scale],
        ],
        armorHi
      );
      // Gold masquerade half-visor
      poly(
        ctx,
        [
          [-w * 0.05, headY - 7 * scale],
          [w * 0.26, headY - 6 * scale],
          [w * 0.24, headY + 4 * scale],
          [w * 0.02, headY + 2 * scale],
        ],
        gold
      );
      glowOrb(ctx, w * 0.14, headY - 2 * scale, 3.2 * scale, ruby);

      // Ornate Crimson Glaive-Halberd in lead hand
      const swingRot = isCharging ? -0.95 : isSwinging || isLunging ? 0.48 : -0.18 + Math.sin(t * 3.5) * 0.06;
      ctx.save();
      ctx.translate(w * 0.26, -h * 0.62 + bob + windupLift * 0.5);
      ctx.rotate(swingRot);
      // Polearm shaft
      limb(ctx, -18 * scale, 34 * scale, 52 * scale, -44 * scale, 4.5 * scale, gold);
      // Crescent crimson halberd axe-blade + spear tip
      poly(
        ctx,
        [
          [38 * scale, -30 * scale],
          [72 * scale, -64 * scale],
          [56 * scale, -24 * scale],
          [66 * scale, -10 * scale],
          [36 * scale, -16 * scale],
        ],
        pick('#e2e8f0'),
        '#450a1a',
        1.6
      );
      // Glowing ruby edge along glaive
      ctx.strokeStyle = ruby;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(71 * scale, -62 * scale);
      ctx.quadraticCurveTo(64 * scale, -32 * scale, 65 * scale, -11 * scale);
      ctx.stroke();
      ctx.restore();

      // Embossed rose-crest buckler on off-arm
      const shX = -w * 0.34;
      const shY = -h * 0.52 + bob;
      poly(
        ctx,
        [
          [shX - 11 * scale, shY - 14 * scale],
          [shX + 11 * scale, shY - 14 * scale],
          [shX + 13 * scale, shY + 5 * scale],
          [shX, shY + 18 * scale],
          [shX - 13 * scale, shY + 5 * scale],
        ],
        velvet,
        gold,
        2.2
      );
      glowOrb(ctx, shX, shY, 3.5 * scale, gold);
      return true;
    }

    // =========================================================================
    // VELVET BLOOD CHATEAU — 2. LADY CARMILLA THE MAÎTRE (FLYING)
    // Hovering crimson-velvet banquet matriarch with chandelier tiara & 3 ruby chalices
    // =========================================================================
    case 'boss_velvet_carmilla': {
      const hover = Math.sin(t * 3.8) * 7;
      const dress = pick('#4c0519');
      const dressHi = pick('#9f1239');
      const lace = pick('#fecdd3');
      const gold = pick('#fbbf24');
      const ruby = enemy.enraged ? '#ff1e56' : '#f43f5e';
      const skin = pick('#fce7f3');

      // Ethereal crimson mist beneath floating ballgown
      ctx.save();
      const mist = ctx.createRadialGradient(0, -h * 0.1 + hover, 4, 0, -h * 0.1 + hover, w * 0.85);
      mist.addColorStop(0, ruby + '88');
      mist.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mist;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.08 + hover, w * 0.78, h * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Tiered Victorian crimson velvet ballgown skirt
      const sway = Math.sin(t * 4.4) * 6;
      poly(
        ctx,
        [
          [-w * 0.22, -h * 0.56 + hover],
          [w * 0.22, -h * 0.56 + hover],
          [w * 0.58 + sway * 0.4, -h * 0.06 + hover],
          [w * 0.22 + sway * 0.2, -h * 0.12 + hover],
          [0, -h * 0.04 + hover],
          [-w * 0.26 + sway * 0.2, -h * 0.12 + hover],
          [-w * 0.56 + sway * 0.5, -h * 0.06 + hover],
        ],
        dress
      );
      // Gold embroidered corset bustle & crimson sash
      poly(
        ctx,
        [
          [-w * 0.26, -h * 0.76 + hover],
          [w * 0.26, -h * 0.76 + hover],
          [w * 0.18, -h * 0.52 + hover],
          [-w * 0.18, -h * 0.52 + hover],
        ],
        dressHi
      );
      // High scalloped Victorian collar behind head
      poly(
        ctx,
        [
          [-w * 0.36, -h * 0.78 + hover],
          [-w * 0.44, -h * 0.96 + hover],
          [0, -h * 0.84 + hover],
          [w * 0.44, -h * 0.96 + hover],
          [w * 0.36, -h * 0.78 + hover],
        ],
        dress,
        gold,
        1.8
      );

      // Porcelain-pale face + crimson eyes + chandelier tiara
      const headY = -h * 0.86 + hover;
      ctx.fillStyle = skin;
      ctx.strokeStyle = '#290410';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, headY, w * 0.19, 12.5 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Swept dark burgundy hair curls
      poly(
        ctx,
        [
          [-w * 0.22, headY - 6 * scale],
          [-w * 0.28, headY + 10 * scale],
          [-w * 0.16, headY + 6 * scale],
          [-w * 0.14, headY - 12 * scale],
          [w * 0.14, headY - 12 * scale],
          [w * 0.24, headY - 2 * scale],
        ],
        pick('#2e0219')
      );

      // Golden Chandelier Tiara with 3 tiny flames
      for (let i = -1; i <= 1; i++) {
        const tx = i * 9 * scale;
        const ty = headY - (i === 0 ? 22 : 17) * scale;
        limb(ctx, tx * 0.6, headY - 10 * scale, tx, ty + 4 * scale, 2.4 * scale, gold);
        glowOrb(ctx, tx, ty, (i === 0 ? 3.5 : 2.6) * scale, ruby, '#fef08a');
      }
      glowOrb(ctx, w * 0.08, headY - 1 * scale, 2.8 * scale, ruby);

      // Raised feathered-blade banquet fan
      const fanLift = isCharging ? -14 * scale : isSwinging ? 8 * scale : Math.sin(t * 5) * 4;
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.62 + hover + fanLift);
      ctx.rotate(isCharging ? -0.6 : 0.25);
      poly(
        ctx,
        [
          [0, 0],
          [26 * scale, -18 * scale],
          [32 * scale, -4 * scale],
          [24 * scale, 12 * scale],
        ],
        lace,
        gold,
        1.5
      );
      ctx.restore();

      // 3 Orbiting Glowing Ruby Wine-Chalices
      for (let k = 0; k < 3; k++) {
        const ang = t * (enemy.enraged ? 3.6 : 2.2) + (k * Math.PI * 2) / 3;
        const cx = Math.cos(ang) * (w * 0.72);
        const cy = -h * 0.56 + hover + Math.sin(ang) * 18 * scale;
        poly(
          ctx,
          [
            [cx - 6 * scale, cy - 6 * scale],
            [cx + 6 * scale, cy - 6 * scale],
            [cx + 3 * scale, cy + 2 * scale],
            [cx - 3 * scale, cy + 2 * scale],
          ],
          gold,
          '#290410',
          1.2
        );
        limb(ctx, cx, cy + 2 * scale, cx, cy + 9 * scale, 2 * scale, gold);
        glowOrb(ctx, cx, cy - 6 * scale, 3.8 * scale, ruby);
      }
      return true;
    }

    // =========================================================================
    // VELVET BLOOD CHATEAU — 3. CLOCKWORK MAJORDOMO
    // Towering brass-and-velvet automaton butler wielding a 5-branch candelabra mace
    // =========================================================================
    case 'boss_velvet_majordomo': {
      const brass = pick('#b45309');
      const brassHi = pick('#f59e0b');
      const coat = pick('#3b0720');
      const mahogany = pick('#451a03');
      const flame = enemy.enraged ? '#fb7185' : '#fbbf24';

      // Heavy clockwork piston legs
      drawLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, mahogany, brassHi, 10.5 * scale);

      // Formal flared velvet butler tailcoat over massive brass boiler torso
      poly(
        ctx,
        [
          [-w * 0.44, -h * 0.24],
          [-w * 0.48, -h * 0.8 + bob],
          [w * 0.46, -h * 0.8 + bob],
          [w * 0.42, -h * 0.28],
          [w * 0.12, -h * 0.36],
          [-w * 0.14, -h * 0.36],
        ],
        coat
      );
      // Exposed rotating brass clock-gear core in chest
      const gearX = w * 0.04;
      const gearY = -h * 0.58 + bob;
      ctx.save();
      ctx.translate(gearX, gearY);
      ctx.rotate(t * (enemy.enraged ? 5.2 : 2.1));
      ctx.fillStyle = brassHi;
      ctx.strokeStyle = '#1c0a04';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const teeth = 8;
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i * Math.PI) / teeth;
        const r = (i % 2 === 0 ? 15 : 10.5) * scale;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      glowOrb(ctx, gearX, gearY, 5.5 * scale, flame);

      // Crimson cravat & brass boiler shoulder-vents
      poly(
        ctx,
        [
          [-w * 0.56, -h * 0.72 + bob],
          [-w * 0.44, -h * 0.88 + bob],
          [-w * 0.22, -h * 0.78 + bob],
        ],
        brass
      );
      poly(
        ctx,
        [
          [w * 0.22, -h * 0.78 + bob],
          [w * 0.44, -h * 0.88 + bob],
          [w * 0.56, -h * 0.72 + bob],
        ],
        brass
      );

      // Porcelain-brass automaton head with glowing monocle & gilded top-hat / wind-up key
      const headY = -h * 0.9 + bob;
      // Giant wind-up key turning behind head
      ctx.save();
      ctx.translate(-w * 0.28, headY + 4 * scale);
      ctx.rotate(Math.sin(t * 4) * 0.4);
      ctx.strokeStyle = brassHi;
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(-8 * scale, -5 * scale, 6 * scale, 0, Math.PI * 2);
      ctx.arc(-8 * scale, 5 * scale, 6 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Head dome
      poly(
        ctx,
        [
          [-w * 0.2, headY + 10 * scale],
          [-w * 0.22, headY - 12 * scale],
          [w * 0.22, headY - 12 * scale],
          [w * 0.2, headY + 10 * scale],
        ],
        pick('#fde68a'),
        '#291204',
        1.8
      );
      // Formal brass-trimmed butler top hat
      poly(
        ctx,
        [
          [-w * 0.3, headY - 10 * scale],
          [w * 0.3, headY - 10 * scale],
          [w * 0.26, headY - 15 * scale],
          [w * 0.18, headY - 30 * scale],
          [-w * 0.18, headY - 30 * scale],
          [-w * 0.26, headY - 15 * scale],
        ],
        coat,
        brassHi,
        1.6
      );
      // Glowing monocle eye
      glowOrb(ctx, w * 0.1, headY - 2 * scale, 4.2 * scale, flame);

      // Giant 5-Branch Flaming Candelabra Great-Mace in right arm
      const maceRot = isCharging ? -1.05 : isSwinging || isLunging ? 0.65 : -0.15;
      ctx.save();
      ctx.translate(w * 0.36, -h * 0.58 + bob + windupLift * 0.6);
      ctx.rotate(maceRot);
      limb(ctx, 0, 26 * scale, 18 * scale, -52 * scale, 6 * scale, brassHi);
      // Horizontal candelabra crossbar
      limb(ctx, -4 * scale, -44 * scale, 40 * scale, -54 * scale, 4.5 * scale, brassHi);
      for (let c = -1; c <= 1; c++) {
        const cx = 18 * scale + c * 15 * scale;
        const cy = -49 * scale - c * 4 * scale - (c === 0 ? 12 * scale : 0);
        limb(ctx, cx, -49 * scale - c * 4 * scale, cx, cy, 3 * scale, '#fff7ed');
        glowOrb(ctx, cx, cy - 4 * scale, (c === 0 ? 5.2 : 3.8) * scale, flame, '#ffffff');
      }
      ctx.restore();

      // Silver serving-tray tower shield on left arm
      const trX = -w * 0.44;
      const trY = -h * 0.5 + bob;
      ctx.fillStyle = pick('#cbd5e1');
      ctx.strokeStyle = brassHi;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.ellipse(trX, trY, 12 * scale, 26 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    // =========================================================================
    // VELVET BLOOD CHATEAU — 4. INQUISITOR OF HOUSE VANE (FLYING)
    // Horned blood-moon inquisitor with rotating stained-glass rose-window halo
    // =========================================================================
    case 'boss_velvet_inquisitor': {
      const hover = Math.sin(t * 3.4) * 7.5;
      const robe = pick('#1e0618');
      const crimson = pick('#9f1239');
      const gold = pick('#f59e0b');
      const glow = enemy.enraged ? '#ff1e56' : '#e11d48';

      // Rotating Stained-Glass Rose-Window Halo behind shoulders!
      ctx.save();
      ctx.translate(0, -h * 0.72 + hover);
      ctx.rotate(t * (enemy.enraged ? 1.8 : 0.75));
      const haloR = w * 0.64;
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.arc(0, 0, haloR, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.strokeStyle = i % 2 === 0 ? glow : gold;
        ctx.lineWidth = 1.8 * scale;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * haloR, Math.sin(a) * haloR);
        ctx.stroke();
        glowOrb(ctx, Math.cos(a) * haloR, Math.sin(a) * haloR, 2.8 * scale, i % 2 === 0 ? glow : '#fde047');
      }
      ctx.restore();

      // Long floating liturgical vestments with jagged shadow hem
      poly(
        ctx,
        [
          [-w * 0.3, -h * 0.78 + hover],
          [w * 0.3, -h * 0.78 + hover],
          [w * 0.44, -h * 0.08 + hover + Math.sin(t * 5) * 4],
          [w * 0.16, -h * 0.16 + hover],
          [0, -h * 0.04 + hover],
          [-w * 0.18, -h * 0.16 + hover],
          [-w * 0.44, -h * 0.08 + hover - Math.sin(t * 5) * 4],
        ],
        robe,
        gold,
        1.6
      );
      // Crimson stole down center
      poly(
        ctx,
        [
          [-w * 0.11, -h * 0.76 + hover],
          [w * 0.11, -h * 0.76 + hover],
          [w * 0.14, -h * 0.18 + hover],
          [0, -h * 0.1 + hover],
          [-w * 0.14, -h * 0.18 + hover],
        ],
        crimson
      );

      // Tall Horned Blood-Moon Mitre & Iron Judgement Mask
      const headY = -h * 0.88 + hover;
      poly(
        ctx,
        [
          [-w * 0.22, headY + 8 * scale],
          [-w * 0.26, headY - 12 * scale],
          [-w * 0.14, headY - 30 * scale],
          [0, headY - 16 * scale],
          [w * 0.14, headY - 30 * scale],
          [w * 0.26, headY - 12 * scale],
          [w * 0.22, headY + 8 * scale],
        ],
        crimson,
        gold,
        1.8
      );
      // Glowing slit eyes
      glowOrb(ctx, -w * 0.06, headY - 2 * scale, 2.8 * scale, glow);
      glowOrb(ctx, w * 0.1, headY - 2 * scale, 2.8 * scale, glow);

      // Crimson Judgement Crozier Staff + Swinging Thurible Censer
      const staffLift = isCharging ? -14 * scale : 0;
      limb(ctx, w * 0.34, -h * 0.26 + hover, w * 0.42, -h * 0.96 + hover + staffLift, 4.2 * scale, gold);
      // Crescent blood-moon crozier head
      ctx.strokeStyle = glow;
      ctx.lineWidth = 3.2 * scale;
      ctx.beginPath();
      ctx.arc(w * 0.42, -h * 0.98 + hover + staffLift, 12 * scale, -Math.PI * 0.7, Math.PI * 0.85);
      ctx.stroke();
      glowOrb(ctx, w * 0.44, -h * 0.98 + hover + staffLift, 4.5 * scale, glow);

      // Swinging chained thurible on left
      const swingX = -w * 0.46 + Math.sin(t * 4.8) * 10;
      const swingY = -h * 0.4 + hover + Math.cos(t * 4.8) * 4;
      limb(ctx, -w * 0.34, -h * 0.64 + hover, swingX, swingY, 2 * scale, gold);
      glowOrb(ctx, swingX, swingY + 4 * scale, 5.2 * scale, glow, '#fde047');
      return true;
    }

    // =========================================================================
    // SUNKEN PELAGIA — 5. REEF-SHELL BEHEMOTH
    // Towering coral-crusted, gold-plated nautilus-crab titan with twin crusher claws
    // =========================================================================
    case 'boss_pelagia_behemoth': {
      const shell = pick('#115e59');
      const shellHi = pick('#0d9488');
      const coral = pick('#f43f5e');
      const gold = pick('#f5c451');
      const glow = enemy.enraged ? '#f43f5e' : '#2dd4bf';
      const stomp = isMoving ? Math.sin(stridePhase) * 4 : 0;

      // 4 Armored Crustacean Legs
      for (let side of [-1, 1]) {
        const legOff = side * Math.sin(stridePhase) * 6;
        limb(ctx, side * w * 0.28, -h * 0.34, side * w * 0.48 + legOff, -h * 0.04, 7.5 * scale, shell, '#042f2e');
        limb(ctx, side * w * 0.16, -h * 0.3, side * w * 0.32 - legOff, -h * 0.02, 7.5 * scale, shellHi, '#042f2e');
      }

      // Colossal Spire-Shell Nautilus Carapace Dome
      poly(
        ctx,
        [
          [-w * 0.5, -h * 0.34 + bob],
          [-w * 0.52, -h * 0.68 + bob],
          [-w * 0.22, -h * 0.94 + bob],
          [w * 0.18, -h * 0.92 + bob],
          [w * 0.48, -h * 0.64 + bob],
          [w * 0.46, -h * 0.34 + bob],
        ],
        shell,
        '#042f2e',
        2.2
      );
      // Gilded Pelagian Ridge Plates + Pink Coral Spires growing on shell
      poly(
        ctx,
        [
          [-w * 0.38, -h * 0.68 + bob],
          [-w * 0.1, -h * 0.88 + bob],
          [w * 0.2, -h * 0.72 + bob],
          [-w * 0.04, -h * 0.56 + bob],
        ],
        gold,
        '#042f2e',
        1.5
      );
      // Branching living coral antlers atop shell
      for (const cx of [-w * 0.26, -w * 0.02, w * 0.22]) {
        poly(
          ctx,
          [
            [cx - 5 * scale, -h * 0.84 + bob],
            [cx - 11 * scale, -h * 1.06 + bob],
            [cx, -h * 0.96 + bob],
            [cx + 9 * scale, -h * 1.08 + bob],
            [cx + 5 * scale, -h * 0.84 + bob],
          ],
          coral,
          '#4c0519',
          1.4
        );
      }

      // Armored Mandible Face & Bioluminescent Eyes
      poly(
        ctx,
        [
          [-w * 0.24, -h * 0.56 + bob],
          [w * 0.32, -h * 0.56 + bob],
          [w * 0.38, -h * 0.34 + bob],
          [-w * 0.18, -h * 0.34 + bob],
        ],
        pick('#0f172a'),
        gold,
        1.6
      );
      glowOrb(ctx, w * 0.06, -h * 0.46 + bob, 4.2 * scale, glow);
      glowOrb(ctx, w * 0.24, -h * 0.46 + bob, 4.2 * scale, glow);

      // Twin Colossal Gilded Crusher-Claws!
      const clawLift = isCharging ? -22 * scale : isSwinging || isLunging ? 16 * scale : stomp;
      // Front massive crusher pincer
      ctx.save();
      ctx.translate(w * 0.44, -h * 0.44 + bob + clawLift);
      ctx.rotate(isCharging ? -0.55 : isSwinging ? 0.4 : Math.sin(t * 3.2) * 0.1);
      poly(
        ctx,
        [
          [-8 * scale, -12 * scale],
          [26 * scale, -22 * scale],
          [38 * scale, -6 * scale],
          [16 * scale, -2 * scale],
          [34 * scale, 10 * scale],
          [14 * scale, 18 * scale],
          [-8 * scale, 10 * scale],
        ],
        shellHi,
        gold,
        2.0
      );
      glowOrb(ctx, 18 * scale, -2 * scale, 4.5 * scale, glow);
      ctx.restore();

      // Rear guard pincer
      ctx.save();
      ctx.translate(-w * 0.46, -h * 0.46 + bob - clawLift * 0.4);
      poly(
        ctx,
        [
          [8 * scale, -10 * scale],
          [-22 * scale, -18 * scale],
          [-30 * scale, 0],
          [-16 * scale, 14 * scale],
          [8 * scale, 8 * scale],
        ],
        shell,
        gold,
        1.8
      );
      ctx.restore();
      return true;
    }

    // =========================================================================
    // SUNKEN PELAGIA — 6. SIREN OF THE CRYSTAL CHOIR (FLYING)
    // Bioluminescent crystal sea-siren with translucent fin-wings & prism shell-harp
    // =========================================================================
    case 'boss_pelagia_siren': {
      const hover = Math.sin(t * 3.8) * 8;
      const aqua = pick('#06b6d4');
      const deepSea = pick('#0f766e');
      const pearl = pick('#e0f2fe');
      const violet = pick('#c084fc');
      const glow = enemy.enraged ? '#e879f9' : '#22d3ee';

      // Translucent Bioluminescent Fin-Wings fluttering behind
      const wingFlap = Math.sin(t * 6.5) * 10;
      ctx.save();
      ctx.globalAlpha = 0.78;
      poly(
        ctx,
        [
          [-w * 0.14, -h * 0.7 + hover],
          [-w * 0.82, -h * 0.94 + hover + wingFlap],
          [-w * 0.9, -h * 0.56 + hover + wingFlap * 0.6],
          [-w * 0.46, -h * 0.42 + hover],
        ],
        aqua,
        pearl,
        1.4
      );
      poly(
        ctx,
        [
          [w * 0.14, -h * 0.7 + hover],
          [w * 0.76, -h * 0.92 + hover - wingFlap],
          [w * 0.82, -h * 0.58 + hover - wingFlap * 0.6],
          [w * 0.42, -h * 0.44 + hover],
        ],
        violet,
        pearl,
        1.4
      );
      ctx.restore();

      // Flowing Aquamarine Kelp-Silk Siren Tail sweeping below
      const tailWave = Math.sin(t * 4.5) * 11;
      poly(
        ctx,
        [
          [-w * 0.2, -h * 0.52 + hover],
          [w * 0.2, -h * 0.52 + hover],
          [w * 0.16 + tailWave * 0.5, -h * 0.18 + hover],
          [w * 0.34 + tailWave, -h * 0.02 + hover],
          [tailWave * 0.7, -h * 0.1 + hover],
          [-w * 0.28 + tailWave, -h * 0.02 + hover],
          [-w * 0.18 + tailWave * 0.4, -h * 0.22 + hover],
        ],
        deepSea,
        aqua,
        1.6
      );

      // Pearl-scale bodice
      poly(
        ctx,
        [
          [-w * 0.22, -h * 0.76 + hover],
          [w * 0.22, -h * 0.76 + hover],
          [w * 0.18, -h * 0.5 + hover],
          [-w * 0.18, -h * 0.5 + hover],
        ],
        pearl,
        deepSea,
        1.5
      );

      // Siren Head + Crystal Prism Diadem
      const headY = -h * 0.88 + hover;
      ctx.fillStyle = pick('#cffafe');
      ctx.strokeStyle = '#083344';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, headY, w * 0.19, 12 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 3-Crystal Prism Crown
      poly(
        ctx,
        [
          [-12 * scale, headY - 8 * scale],
          [-16 * scale, headY - 24 * scale],
          [-5 * scale, headY - 12 * scale],
          [0, headY - 30 * scale],
          [5 * scale, headY - 12 * scale],
          [16 * scale, headY - 24 * scale],
          [12 * scale, headY - 8 * scale],
        ],
        glow,
        '#ffffff',
        1.3
      );
      glowOrb(ctx, w * 0.08, headY - 1 * scale, 3 * scale, glow);

      // Floating Crystalline Shell-Harp in front
      const hx = w * 0.46;
      const hy = -h * 0.58 + hover + Math.sin(t * 5) * 4;
      ctx.strokeStyle = '#f5c451';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(hx, hy, 16 * scale, -Math.PI * 0.75, Math.PI * 0.65);
      ctx.stroke();
      // Glowing harp strings
      ctx.strokeStyle = glow;
      ctx.lineWidth = 1.4 * scale;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(hx - 6 * scale + i * 3.2 * scale, hy - 13 * scale);
        ctx.lineTo(hx - 6 * scale + i * 3.2 * scale, hy + 13 * scale);
        ctx.stroke();
      }
      glowOrb(ctx, hx + 4 * scale, hy, isCharging ? 6.5 * scale : 4.2 * scale, glow);
      return true;
    }

    // =========================================================================
    // SUNKEN PELAGIA — 7. GILDED TRENCH-WARDEN
    // Gigantic brass diving-colossus encrusted in bullion chains with anchor-halberd
    // =========================================================================
    case 'boss_pelagia_trench_warden': {
      const gold = pick('#d97706');
      const goldHi = pick('#f5c451');
      const bronze = pick('#78350f');
      const teal = enemy.enraged ? '#38bdf8' : '#2dd4bf';

      // Massive weighted diving boots & riveted greaves
      drawLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, bronze, goldHi, 11.5 * scale, '#1c1004');

      // Bulkhead Abyssal Diving Suit Torso + Bullion Shoulder Tanks
      poly(
        ctx,
        [
          [-w * 0.44, -h * 0.32],
          [-w * 0.5, -h * 0.78 + bob],
          [w * 0.48, -h * 0.78 + bob],
          [w * 0.42, -h * 0.32],
        ],
        gold,
        '#1c1004',
        2.2
      );
      // Crossed Golden Bullion Chains across chest
      ctx.strokeStyle = goldHi;
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.42, -h * 0.72 + bob);
      ctx.lineTo(w * 0.38, -h * 0.36 + bob);
      ctx.moveTo(w * 0.42, -h * 0.72 + bob);
      ctx.lineTo(-w * 0.38, -h * 0.36 + bob);
      ctx.stroke();
      // Chest pressure gauge core
      glowOrb(ctx, 0, -h * 0.54 + bob, 6 * scale, teal);

      // Pressure valve vents on shoulders
      poly(
        ctx,
        [
          [-w * 0.58, -h * 0.7 + bob],
          [-w * 0.52, -h * 0.92 + bob],
          [-w * 0.34, -h * 0.88 + bob],
          [-w * 0.38, -h * 0.68 + bob],
        ],
        bronze,
        goldHi,
        1.6
      );
      poly(
        ctx,
        [
          [w * 0.36, -h * 0.68 + bob],
          [w * 0.34, -h * 0.88 + bob],
          [w * 0.52, -h * 0.92 + bob],
          [w * 0.56, -h * 0.7 + bob],
        ],
        bronze,
        goldHi,
        1.6
      );

      // Iconic Round Brass Diving Bell Helm with Glowing Cross-Grille Porthole!
      const headY = -h * 0.88 + bob;
      ctx.fillStyle = goldHi;
      ctx.strokeStyle = '#1c1004';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, headY, w * 0.27, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing teal viewport
      glowOrb(ctx, w * 0.08, headY, 8.5 * scale, teal, '#e0f2fe');
      // Crossed brass viewport bars
      ctx.strokeStyle = bronze;
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.08 - 9 * scale, headY);
      ctx.lineTo(w * 0.08 + 9 * scale, headY);
      ctx.moveTo(w * 0.08, headY - 9 * scale);
      ctx.lineTo(w * 0.08, headY + 9 * scale);
      ctx.stroke();

      // Monumental Gilded Bullion Anchor-Halberd
      const swingRot = isCharging ? -1.0 : isSwinging || isLunging ? 0.68 : -0.14;
      ctx.save();
      ctx.translate(w * 0.38, -h * 0.56 + bob + windupLift * 0.6);
      ctx.rotate(swingRot);
      limb(ctx, -10 * scale, 32 * scale, 22 * scale, -56 * scale, 6.5 * scale, goldHi, '#1c1004');
      // Heavy Curved Anchor Flukes
      ctx.strokeStyle = goldHi;
      ctx.lineWidth = 6 * scale;
      ctx.beginPath();
      ctx.arc(20 * scale, -44 * scale, 22 * scale, Math.PI * 0.05, Math.PI * 0.95);
      ctx.stroke();
      // Anchor blade tips glowing with sea-energy
      glowOrb(ctx, 41 * scale, -40 * scale, 4.2 * scale, teal);
      glowOrb(ctx, -1 * scale, -40 * scale, 4.2 * scale, teal);
      ctx.restore();
      return true;
    }

    // =========================================================================
    // SUNKEN PELAGIA — 8. HIGH ARCANIST THALASSA (FLYING)
    // Mutated deep-sea archmage-matriarch with tentacle mantle & 4 orbiting pearl-runes
    // =========================================================================
    case 'boss_pelagia_thalassa': {
      const hover = Math.sin(t * 3.5) * 7.5;
      const mantle = pick('#1e1b4b');
      const coral = pick('#0d9488');
      const arcane = enemy.enraged ? '#e879f9' : '#a855f7';
      const teal = '#2dd4bf';
      const gold = pick('#f5c451');

      // Writhe of 5 Bioluminescent Tentacle-Ribbons below robe
      for (let i = -2; i <= 2; i++) {
        const tx = i * 9 * scale;
        const wave = Math.sin(t * 5.2 + i * 1.1) * 9 * scale;
        ctx.strokeStyle = i % 2 === 0 ? coral : arcane;
        ctx.lineWidth = 5 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, -h * 0.42 + hover);
        ctx.quadraticCurveTo(tx + wave, -h * 0.22 + hover, tx - wave * 0.6, -h * 0.04 + hover);
        ctx.stroke();
      }

      // Regal Abyssal Archmage Vestments & Fin-Mantle
      poly(
        ctx,
        [
          [-w * 0.34, -h * 0.78 + hover],
          [w * 0.34, -h * 0.78 + hover],
          [w * 0.46, -h * 0.36 + hover],
          [0, -h * 0.26 + hover],
          [-w * 0.46, -h * 0.36 + hover],
        ],
        mantle,
        teal,
        1.8
      );
      // Gilded Arcane Medallion on chest
      glowOrb(ctx, 0, -h * 0.6 + hover, 5.8 * scale, arcane, '#ffffff');

      // High Coral-Crest Mitre & Glowing Mutated Eyes
      const headY = -h * 0.88 + hover;
      poly(
        ctx,
        [
          [-w * 0.2, headY + 9 * scale],
          [-w * 0.3, headY - 14 * scale],
          [-w * 0.16, headY - 32 * scale],
          [0, headY - 22 * scale],
          [w * 0.16, headY - 32 * scale],
          [w * 0.3, headY - 14 * scale],
          [w * 0.2, headY + 9 * scale],
        ],
        coral,
        gold,
        1.8
      );
      // Three vertical glowing archmage eyes
      glowOrb(ctx, -w * 0.07, headY - 1 * scale, 2.8 * scale, teal);
      glowOrb(ctx, w * 0.09, headY - 1 * scale, 2.8 * scale, teal);
      glowOrb(ctx, w * 0.01, headY - 8 * scale, 3.2 * scale, arcane);

      // Twin-Pronged Crystal Tide-Staff
      const lift = isCharging ? -14 * scale : 0;
      limb(ctx, w * 0.38, -h * 0.24 + hover, w * 0.46, -h * 0.96 + hover + lift, 4.2 * scale, gold, '#0f172a');
      // Twin curved crystal prongs cradling an arcane pearl
      ctx.strokeStyle = teal;
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.46, -h * 0.94 + hover + lift);
      ctx.quadraticCurveTo(w * 0.3, -h * 1.06 + hover + lift, w * 0.38, -h * 1.14 + hover + lift);
      ctx.moveTo(w * 0.46, -h * 0.94 + hover + lift);
      ctx.quadraticCurveTo(w * 0.62, -h * 1.06 + hover + lift, w * 0.54, -h * 1.14 + hover + lift);
      ctx.stroke();
      glowOrb(ctx, w * 0.46, -h * 1.05 + hover + lift, isCharging ? 7.2 * scale : 5 * scale, arcane, '#ffffff');

      // 4 Orbiting Abyssal Pearl-Runes
      for (let k = 0; k < 4; k++) {
        const ang = -t * (enemy.enraged ? 3.5 : 2.1) + (k * Math.PI) / 2;
        const ox = Math.cos(ang) * (w * 0.72);
        const oy = -h * 0.62 + hover + Math.sin(ang) * 24 * scale;
        glowOrb(ctx, ox, oy, 4.2 * scale, k % 2 === 0 ? teal : arcane, '#ffffff');
      }
      return true;
    }

    // =========================================================================
    // DWARVEN MINES — FOREMAN GRUDAK · ORE-FEVERED
    // Industrial iron-aproned dwarf foreman with steam-boiler pack & furnace pick-maul
    // =========================================================================
    case 'boss_dwarf_foreman': {
      const iron = pick('#475569');
      const brass = pick('#d97706');
      const apron = pick('#7c2d12');
      const ember = enemy.enraged ? '#ef4444' : '#f97316';

      // Steam-boiler backpack venting ember glow
      poly(
        ctx,
        [
          [-w * 0.56, -h * 0.42 + bob],
          [-w * 0.54, -h * 0.84 + bob],
          [-w * 0.24, -h * 0.82 + bob],
          [-w * 0.26, -h * 0.42 + bob],
        ],
        iron,
        '#1e1b18',
        2
      );
      glowOrb(ctx, -w * 0.4, -h * 0.88 + bob - Math.sin(t * 7) * 3, 5 * scale, ember, '#fef08a');

      drawLegs(ctx, -h * 0.3, w, stridePhase, isMoving, isAirborne, iron, brass, 10.5 * scale, '#1c1008');

      // Broad Dwarven Forge-Apron Torso
      poly(
        ctx,
        [
          [-w * 0.42, -h * 0.28],
          [-w * 0.46, -h * 0.74 + bob],
          [w * 0.46, -h * 0.74 + bob],
          [w * 0.4, -h * 0.28],
        ],
        apron,
        brass,
        2
      );
      // Heavy Iron-Braided Beard
      poly(
        ctx,
        [
          [-w * 0.22, -h * 0.74 + bob],
          [w * 0.28, -h * 0.74 + bob],
          [w * 0.22, -h * 0.46 + bob],
          [0, -h * 0.36 + bob],
          [-w * 0.18, -h * 0.48 + bob],
        ],
        pick('#92400e'),
        '#291204',
        1.6
      );

      // Mining Lamp Iron-Helm
      const headY = -h * 0.83 + bob;
      poly(
        ctx,
        [
          [-w * 0.28, headY + 8 * scale],
          [-w * 0.3, headY - 12 * scale],
          [0, headY - 22 * scale],
          [w * 0.3, headY - 12 * scale],
          [w * 0.28, headY + 8 * scale],
        ],
        iron,
        brass,
        1.8
      );
      glowOrb(ctx, w * 0.14, headY - 14 * scale, 5.5 * scale, '#fde047', '#ffffff');
      glowOrb(ctx, w * 0.14, headY, 3 * scale, ember);

      // Molten Furnace Pick-Maul
      const rot = isCharging ? -1.0 : isSwinging || isLunging ? 0.65 : -0.15;
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.52 + bob + windupLift * 0.6);
      ctx.rotate(rot);
      limb(ctx, -10 * scale, 26 * scale, 22 * scale, -54 * scale, 6 * scale, brass, '#1c1008');
      poly(
        ctx,
        [
          [4 * scale, -48 * scale],
          [46 * scale, -58 * scale],
          [56 * scale, -44 * scale],
          [38 * scale, -34 * scale],
          [6 * scale, -36 * scale],
          [-16 * scale, -52 * scale],
        ],
        iron,
        ember,
        2
      );
      glowOrb(ctx, 32 * scale, -46 * scale, 5.5 * scale, ember, '#fef08a');
      ctx.restore();
      return true;
    }

    // =========================================================================
    // DWARVEN MINES — QUARRY WARDEN HALGOR · CRYSTAL-FUSED
    // Colossal amethyst-geode-fused dwarven juggernaut with twin crystal bore-gauntlets
    // =========================================================================
    case 'boss_dwarf_quarry_warden': {
      const rock = pick('#3b2f4a');
      const crystal = pick('#a855f7');
      const crystalHi = enemy.enraged ? '#f472b6' : '#d8b4fe';
      const gold = pick('#d97706');

      drawLegs(ctx, -h * 0.32, w, stridePhase, isMoving, isAirborne, rock, crystal, 12 * scale, '#170d24');

      // Hulking Geode-Fused Stone Plate Torso
      poly(
        ctx,
        [
          [-w * 0.48, -h * 0.3],
          [-w * 0.54, -h * 0.78 + bob],
          [w * 0.52, -h * 0.78 + bob],
          [w * 0.46, -h * 0.3],
        ],
        rock,
        '#170d24',
        2.2
      );
      // Giant Amethyst Crystal Spires erupting from shoulders & back
      for (const [cx, cy, ch] of [[-w * 0.42, -h * 0.78, 30], [-w * 0.14, -h * 0.86, 36], [w * 0.38, -h * 0.78, 28]]) {
        poly(
          ctx,
          [
            [cx - 8 * scale, cy + bob],
            [cx, cy - ch * scale + bob],
            [cx + 8 * scale, cy + bob],
          ],
          crystal,
          crystalHi,
          1.6
        );
      }
      // Glowing Geode Heart Rift
      glowOrb(ctx, 0, -h * 0.54 + bob, 7 * scale, crystalHi, '#ffffff');

      // Runed Stone Dwarf Helm & Crystal Beard
      const headY = -h * 0.86 + bob;
      poly(
        ctx,
        [
          [-w * 0.24, headY + 12 * scale],
          [-w * 0.26, headY - 12 * scale],
          [w * 0.26, headY - 12 * scale],
          [w * 0.24, headY + 12 * scale],
        ],
        rock,
        gold,
        1.8
      );
      glowOrb(ctx, w * 0.1, headY - 1 * scale, 4 * scale, crystalHi);

      // Twin Colossal Crystal-Bore Crusher Gauntlets
      const lift = isCharging ? -18 * scale : isSwinging || isLunging ? 14 * scale : 0;
      ctx.save();
      ctx.translate(w * 0.46, -h * 0.46 + bob + lift);
      poly(
        ctx,
        [
          [-12 * scale, -14 * scale],
          [24 * scale, -18 * scale],
          [38 * scale, 0],
          [24 * scale, 18 * scale],
          [-12 * scale, 14 * scale],
        ],
        crystal,
        crystalHi,
        2
      );
      glowOrb(ctx, 26 * scale, 0, 5.2 * scale, crystalHi);
      ctx.restore();
      return true;
    }

    // =========================================================================
    // DWARVEN MINES — ARCH-RUNESMITH KORIN · BLIGHT-SWORN
    // Corrupted void-runic dwarven arch-smith with floating rune-anvils & rune-greataxe
    // =========================================================================
    case 'boss_dwarf_runesmith': {
      const obsidian = pick('#1e1b2e');
      const gold = pick('#f59e0b');
      const rune = enemy.enraged ? '#f43f5e' : '#c084fc';

      drawLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, obsidian, gold, 10 * scale, '#0c0814');

      // Runic Mantle & Obsidian Smith-Cuirass
      poly(
        ctx,
        [
          [-w * 0.46, -h * 0.26],
          [-w * 0.44, -h * 0.8 + bob],
          [w * 0.42, -h * 0.8 + bob],
          [w * 0.44, -h * 0.26],
        ],
        obsidian,
        gold,
        2
      );
      // Glowing Void-Rune Chest Crest
      glowOrb(ctx, 0, -h * 0.56 + bob, 6.2 * scale, rune, '#ffffff');

      // Crowned Runesmith Horned Helm
      const headY = -h * 0.89 + bob;
      poly(
        ctx,
        [
          [-w * 0.24, headY + 10 * scale],
          [-w * 0.34, headY - 22 * scale],
          [-w * 0.14, headY - 12 * scale],
          [0, headY - 26 * scale],
          [w * 0.14, headY - 12 * scale],
          [w * 0.34, headY - 22 * scale],
          [w * 0.24, headY + 10 * scale],
        ],
        obsidian,
        gold,
        1.8
      );
      glowOrb(ctx, w * 0.1, headY - 1 * scale, 3.8 * scale, rune);

      // Orbiting Floating Blight-Rune Shards
      for (let k = 0; k < 3; k++) {
        const a = t * 2.8 + (k * Math.PI * 2) / 3;
        const rx = Math.cos(a) * (w * 0.68);
        const ry = -h * 0.64 + bob + Math.sin(a) * 18 * scale;
        glowOrb(ctx, rx, ry, 4.2 * scale, rune, '#fde047');
      }

      // Colossal Blight-Rune Greataxe
      const rot = isCharging ? -1.05 : isSwinging || isLunging ? 0.68 : -0.16;
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.56 + bob + windupLift * 0.6);
      ctx.rotate(rot);
      limb(ctx, -10 * scale, 30 * scale, 22 * scale, -58 * scale, 5.5 * scale, gold, '#0c0814');
      poly(
        ctx,
        [
          [10 * scale, -48 * scale],
          [52 * scale, -70 * scale],
          [56 * scale, -24 * scale],
          [12 * scale, -34 * scale],
        ],
        obsidian,
        rune,
        2.2
      );
      glowOrb(ctx, 40 * scale, -47 * scale, 5 * scale, rune);
      ctx.restore();
      return true;
    }

    // =========================================================================
    // WEEPING NECROPOLIS — CRYPT EXECUTIONER · LICH HEADSMAN
    // Towering spectral-jade skeletal headsman with soul-lantern & bone guillotine
    // =========================================================================
    case 'boss_necro_headsman': {
      const shroud = pick('#111827');
      const bone = pick('#e2e8f0');
      const soul = enemy.enraged ? '#c084fc' : '#2dd4bf';
      const sway = Math.sin(t * 4.5) * 6;

      drawLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, shroud, bone, 8.5 * scale, '#050810');

      // Tattered Ossuary Headsman Cloak & Ribcage Cuirass
      poly(
        ctx,
        [
          [-w * 0.42 - sway * 0.4, -h * 0.16],
          [-w * 0.44, -h * 0.8 + bob],
          [w * 0.42, -h * 0.8 + bob],
          [w * 0.38, -h * 0.22],
        ],
        shroud,
        soul,
        1.6
      );
      // Exposed Ribcage & Soul Phylactery Core
      for (let r = 0; r < 3; r++) {
        const ry = -h * (0.68 - r * 0.08) + bob;
        limb(ctx, -w * 0.24, ry, w * 0.24, ry, 3.2 * scale, bone, '#050810');
      }
      glowOrb(ctx, 0, -h * 0.6 + bob, 6 * scale, soul, '#ffffff');

      // Pointed Executioner Iron-Cowl & Glowing Lich Skull
      const headY = -h * 0.9 + bob;
      poly(
        ctx,
        [
          [-w * 0.26, headY + 10 * scale],
          [-w * 0.28, headY - 12 * scale],
          [0, headY - 34 * scale],
          [w * 0.28, headY - 12 * scale],
          [w * 0.24, headY + 10 * scale],
        ],
        shroud,
        soul,
        1.8
      );
      // Lich Skull visage
      poly(
        ctx,
        [
          [-w * 0.14, headY + 6 * scale],
          [-w * 0.16, headY - 8 * scale],
          [w * 0.18, headY - 8 * scale],
          [w * 0.16, headY + 6 * scale],
        ],
        bone,
        '#050810',
        1.4
      );
      glowOrb(ctx, w * 0.08, headY - 2 * scale, 3.6 * scale, soul);

      // Chained Soul-Lantern dangling on off-hand
      const lx = -w * 0.48 + Math.sin(t * 4.2) * 8;
      const ly = -h * 0.42 + bob;
      limb(ctx, -w * 0.34, -h * 0.66 + bob, lx, ly, 2.2 * scale, '#94a3b8');
      glowOrb(ctx, lx, ly + 4 * scale, 6 * scale, soul, '#ffffff');

      // Colossal Bone-Guillotine Halberd
      const rot = isCharging ? -1.05 : isSwinging || isLunging ? 0.66 : -0.15;
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.56 + bob + windupLift * 0.6);
      ctx.rotate(rot);
      limb(ctx, -12 * scale, 32 * scale, 22 * scale, -62 * scale, 5 * scale, bone, '#050810');
      poly(
        ctx,
        [
          [10 * scale, -56 * scale],
          [54 * scale, -68 * scale],
          [48 * scale, -14 * scale],
          [12 * scale, -28 * scale],
        ],
        pick('#94a3b8'),
        soul,
        2.2
      );
      ctx.restore();
      return true;
    }

    default:
      return false;
  }
}

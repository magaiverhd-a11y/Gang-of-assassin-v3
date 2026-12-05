import { Enemy } from './types';

export interface PirateSpriteState {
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
  stroke = '#090b12',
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
  outline = '#090b12'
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
  const g = ctx.createRadialGradient(x, y, 0.4, x, y, r * 2.9);
  g.addColorStop(0, color);
  g.addColorStop(0.5, color + '55');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.9, 0, Math.PI * 2);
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

function drawBootsLegs(
  ctx: CanvasRenderingContext2D,
  hipY: number,
  w: number,
  stridePhase: number,
  isMoving: boolean,
  isAirborne: boolean,
  pantsColor: string,
  bootColor: string,
  legW: number
): void {
  const swing = isAirborne ? 0.55 : isMoving ? Math.sin(stridePhase) : 0;
  const strideX = w * 0.28 * swing;
  const liftL = isMoving && !isAirborne ? Math.max(0, Math.sin(stridePhase)) * 5 : isAirborne ? 5 : 0;
  const liftR = isMoving && !isAirborne ? Math.max(0, -Math.sin(stridePhase)) * 5 : isAirborne ? 2 : 0;

  // Back leg
  const bx1 = -w * 0.12;
  const bx2 = bx1 - strideX;
  const by2 = -liftR;
  limb(ctx, bx1, hipY, bx2, by2 - 6, legW, pantsColor);
  limb(ctx, bx2, by2 - 9, bx2 + 3, by2, legW * 1.05, bootColor);

  // Front leg
  const fx1 = w * 0.12;
  const fx2 = fx1 + strideX;
  const fy2 = -liftL;
  limb(ctx, fx1, hipY, fx2, fy2 - 6, legW, pantsColor);
  limb(ctx, fx2, fy2 - 9, fx2 + 3, fy2, legW * 1.05, bootColor);
}

function drawTatteredCoatTail(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  t: number,
  color: string,
  trimColor: string
): void {
  const wave1 = Math.sin(t * 7.2) * w * 0.12;
  const wave2 = Math.cos(t * 5.8) * w * 0.14;
  poly(
    ctx,
    [
      [x, y],
      [x - w * 0.46 + wave1, y + h * 0.48],
      [x - w * 0.66 + wave2, y + h],
      [x - w * 0.34 + wave1 * 0.6, y + h * 0.88],
      [x - w * 0.16 + wave2 * 0.5, y + h * 1.02],
      [x + w * 0.08, y + h * 0.68],
    ],
    color,
    trimColor,
    1.35
  );
}

function drawShipHelmHalo(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  angle: number,
  rimColor: string,
  glowColor: string,
  spokes = 8
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.strokeStyle = glowColor;
  ctx.lineWidth = Math.max(2, radius * 0.14);
  ctx.globalAlpha = 0.32;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    const x1 = Math.cos(a) * radius * 0.25;
    const y1 = Math.sin(a) * radius * 0.25;
    const x2 = Math.cos(a) * radius * 1.32;
    const y2 = Math.sin(a) * radius * 1.32;
    limb(ctx, x1, y1, x2, y2, Math.max(2.2, radius * 0.085), rimColor, '#090b12');
    ctx.fillStyle = glowColor;
    ctx.beginPath();
    ctx.arc(x2, y2, Math.max(2, radius * 0.09), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = '#090b12';
  ctx.lineWidth = Math.max(3.5, radius * 0.16);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = rimColor;
  ctx.lineWidth = Math.max(2.2, radius * 0.11);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = glowColor;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawShipAnchor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  angle: number,
  metalColor: string,
  trimColor: string
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  // Ring
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = Math.max(2.2, len * 0.08);
  ctx.beginPath();
  ctx.arc(0, -len * 0.08, len * 0.13, 0, Math.PI * 2);
  ctx.stroke();
  // Crossbar
  limb(ctx, -len * 0.28, len * 0.14, len * 0.28, len * 0.14, Math.max(3, len * 0.1), trimColor);
  // Central shaft
  limb(ctx, 0, 0, 0, len * 0.85, Math.max(4, len * 0.13), metalColor);
  // Flukes crescent
  ctx.strokeStyle = '#090b12';
  ctx.lineWidth = Math.max(5.5, len * 0.16);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, len * 0.6, len * 0.36, 0.22 * Math.PI, 0.78 * Math.PI);
  ctx.stroke();
  ctx.strokeStyle = metalColor;
  ctx.lineWidth = Math.max(3.5, len * 0.11);
  ctx.beginPath();
  ctx.arc(0, len * 0.6, len * 0.36, 0.22 * Math.PI, 0.78 * Math.PI);
  ctx.stroke();
  // Barnacle & gold fluke tips
  for (const side of [-1, 1]) {
    poly(
      ctx,
      [
        [side * len * 0.34, len * 0.74],
        [side * len * 0.48, len * 0.54],
        [side * len * 0.22, len * 0.64],
      ],
      trimColor,
      '#090b12',
      1.3
    );
  }
  ctx.restore();
}

export function drawPirateArmadaEnemySprite(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  s: PirateSpriteState
): boolean {
  const { w, h, t, scale, bob, stridePhase, isMoving, isAirborne, isCharging, chargeProg, isLunging, isSwinging, windupLift, pick } = s;

  switch (enemy.type) {
    // =========================================================================
    // 1. CORSAIR CUTLASS-RAIDER (Upgraded Dual-Weapon Swashbuckler)
    // =========================================================================
    case 'corsair_duelist': {
      const coat = pick('#881337');
      const sash = pick('#f59e0b');
      const shirt = pick('#f1f5f9');
      drawBootsLegs(ctx, -h * 0.33 + bob, w * 0.9, stridePhase, isMoving, isAirborne, '#1e293b', '#451a03', 5.4 * scale);
      drawTatteredCoatTail(ctx, -w * 0.1, -h * 0.68 + bob, w * 0.84, h * 0.64, t, '#4c0519', sash);

      // Tailored corsair coat + linen shirt + brass buttons
      poly(
        ctx,
        [
          [-w * 0.3, -h * 0.75 + bob],
          [w * 0.3, -h * 0.75 + bob],
          [w * 0.25, -h * 0.29 + bob],
          [-w * 0.27, -h * 0.29 + bob],
        ],
        coat,
        '#090b12',
        1.6
      );
      poly(
        ctx,
        [
          [-w * 0.12, -h * 0.74 + bob],
          [w * 0.12, -h * 0.74 + bob],
          [w * 0.08, -h * 0.45 + bob],
          [-w * 0.08, -h * 0.45 + bob],
        ],
        shirt,
        '#090b12',
        1.1
      );
      ctx.fillStyle = sash;
      ctx.fillRect(-w * 0.26, -h * 0.44 + bob, w * 0.52, 5.5 * scale);
      // Brass coat buttons
      ctx.fillStyle = '#fde047';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(w * 0.16, -h * (0.68 - i * 0.08) + bob, 1.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Off-hand flintlock pistol
      ctx.save();
      ctx.translate(-w * 0.22, -h * 0.56 + bob);
      ctx.rotate(isCharging && enemy.pendingAttackKind === 'flintlock' ? -0.1 : 0.42);
      limb(ctx, 0, 0, w * 0.42, -2 * scale, 3.6 * scale, '#475569');
      ctx.fillStyle = '#92400e';
      ctx.fillRect(-4 * scale, -1 * scale, 9 * scale, 5 * scale);
      if (isCharging && enemy.pendingAttackKind === 'flintlock') {
        glowOrb(ctx, w * 0.44, -2 * scale, 3.2 * scale, '#fbbf24');
      }
      ctx.restore();

      // Head + Eye-patch + Plumed Tricorn
      ctx.fillStyle = pick('#e2c6a6');
      ctx.beginPath();
      ctx.arc(0, -h * 0.85 + bob, w * 0.21, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-w * 0.2, -h * 0.88 + bob);
      ctx.lineTo(w * 0.18, -h * 0.82 + bob);
      ctx.stroke();
      poly(
        ctx,
        [
          [-w * 0.48, -h * 0.91 + bob],
          [-w * 0.16, -h * 1.11 + bob],
          [w * 0.2, -h * 1.09 + bob],
          [w * 0.48, -h * 0.91 + bob],
        ],
        '#1c1917',
        sash,
        1.6
      );
      // Crimson plume feather
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3.8 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-w * 0.16, -h * 1.06 + bob);
      ctx.quadraticCurveTo(-w * 0.54, -h * 1.2 + bob, -w * 0.62, -h * 0.94 + bob);
      ctx.stroke();
      glowOrb(ctx, w * 0.08, -h * 0.85 + bob, 2.3 * scale, '#fbbf24');

      // Gleaming curved boarding cutlass with gold basket hilt
      ctx.save();
      ctx.translate(w * 0.24, -h * 0.56 + bob + windupLift * 0.35);
      ctx.rotate(isCharging ? -1.25 : isLunging || isSwinging ? 0.48 : -0.32);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 4.2 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.58, -h * 0.05, w * 0.9, -h * 0.38);
      ctx.stroke();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.arc(w * 0.04, 0, 5.2 * scale, -0.7, 1.4);
      ctx.stroke();
      ctx.restore();
      return true;
    }

    // =========================================================================
    // 2. BROADSIDE CANNONEER (Upgraded Heavy Deck Gunner)
    // =========================================================================
    case 'cannon_buccaneer': {
      const coat = pick('#172554');
      const brass = pick('#d97706');
      drawBootsLegs(ctx, -h * 0.3 + bob, w * 0.95, stridePhase, isMoving, isAirborne, '#1c1917', '#451a03', 7.4 * scale);

      // Broad sea-coat + striped deck shirt + fuse bandolier
      poly(
        ctx,
        [
          [-w * 0.4, -h * 0.8 + bob],
          [w * 0.38, -h * 0.8 + bob],
          [w * 0.34, -h * 0.28 + bob],
          [-w * 0.36, -h * 0.28 + bob],
        ],
        coat,
        '#090b12',
        1.8
      );
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-w * 0.2, -h * 0.72 + bob, w * 0.4, h * 0.36);
      ctx.fillStyle = '#dc2626';
      for (let i = 0; i < 3; i++) {
        ctx.fillRect(-w * 0.2, -h * (0.67 - i * 0.11) + bob, w * 0.4, 4 * scale);
      }
      // Leather bandolier across chest
      limb(ctx, -w * 0.32, -h * 0.75 + bob, w * 0.28, -h * 0.34 + bob, 4.5 * scale, '#78350f');

      // Head + bearded jaw + crimson sea-bandana with trailing tails
      ctx.fillStyle = pick('#d6b28d');
      ctx.beginPath();
      ctx.arc(0, -h * 0.88 + bob, w * 0.22, 0, Math.PI * 2);
      ctx.fill();
      poly(
        ctx,
        [
          [-w * 0.18, -h * 0.82 + bob],
          [w * 0.18, -h * 0.82 + bob],
          [w * 0.12, -h * 0.7 + bob],
          [-w * 0.12, -h * 0.7 + bob],
        ],
        '#292524',
        '#090b12',
        1.2
      );
      poly(
        ctx,
        [
          [-w * 0.26, -h * 0.94 + bob],
          [w * 0.26, -h * 0.94 + bob],
          [w * 0.22, -h * 1.05 + bob],
          [-w * 0.24, -h * 1.05 + bob],
        ],
        '#dc2626',
        '#090b12',
        1.4
      );
      // Fluttering bandana tails
      const tailWave = Math.sin(t * 9) * 4 * scale;
      limb(ctx, -w * 0.24, -h * 0.97 + bob, -w * 0.46, -h * 0.9 + bob + tailWave, 3.6 * scale, '#dc2626');
      glowOrb(ctx, w * 0.08, -h * 0.88 + bob, 2.5 * scale, '#fb923c');

      // Massive Shoulder-Mounted Brass-Rimmed Swivel Cannon
      ctx.save();
      ctx.translate(w * 0.06, -h * 0.66 + bob);
      const aimAngle = isCharging
        ? enemy.pendingAttackKind === 'chain_shot'
          ? 0.04
          : -0.44
        : -0.16;
      ctx.rotate(aimAngle);
      poly(
        ctx,
        [
          [-w * 0.36, -11 * scale],
          [w * 0.72, -14 * scale],
          [w * 0.72, 14 * scale],
          [-w * 0.36, 11 * scale],
        ],
        '#1f2937',
        brass,
        2.1
      );
      ctx.fillStyle = brass;
      ctx.fillRect(w * 0.05, -13 * scale, 5 * scale, 26 * scale);
      ctx.fillRect(w * 0.6, -15 * scale, 7 * scale, 30 * scale);
      // Glowing muzzle ember + sizzling fuse
      glowOrb(ctx, -w * 0.34, -15 * scale, (3.2 + (isCharging ? 1.8 * chargeProg : 0)) * scale, isCharging ? '#fef08a' : '#f97316');
      if (isCharging) {
        glowOrb(ctx, w * 0.74, 0, (4 + 3 * chargeProg) * scale, '#f97316', '#fef08a');
      }
      ctx.restore();
      return true;
    }

    // =========================================================================
    // 3. CURSED STORM-ALBATROSS (Upgraded Spectral Reef-Parrot)
    // =========================================================================
    case 'reef_parrot': {
      const hover = Math.sin(t * 7.8) * 7 * scale;
      const wingFlap = Math.sin(t * (isCharging ? 24 : 15)) * h * 0.44;
      const body = pick('#0d9488');
      const wing = pick('#0f766e');

      // Spectral sea-mist tail feathers
      poly(
        ctx,
        [
          [-w * 0.24, -h * 0.45 + hover],
          [-w * 0.76, -h * 0.32 + hover + Math.sin(t * 10) * 4],
          [-w * 0.56, -h * 0.58 + hover],
        ],
        '#14b8a6',
        '#5eead4',
        1.2
      );
      // Back tattered jib-sail wing
      poly(
        ctx,
        [
          [-w * 0.14, -h * 0.56 + hover],
          [-w * 0.86, -h * 0.76 + hover - wingFlap],
          [-w * 0.56, -h * 0.22 + hover - wingFlap * 0.5],
        ],
        wing,
        '#5eead4',
        1.5
      );
      // Front wing
      poly(
        ctx,
        [
          [w * 0.12, -h * 0.56 + hover],
          [w * 0.82, -h * 0.78 + hover + wingFlap],
          [w * 0.48, -h * 0.26 + hover + wingFlap * 0.5],
        ],
        '#115e59',
        '#99f6e4',
        1.5
      );
      // Feathered torso + tiny skull-bandana neck wrap
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.52 + hover, w * 0.35, h * 0.3, -0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Crimson neckerchief + gold earring
      poly(
        ctx,
        [
          [-w * 0.18, -h * 0.42 + hover],
          [w * 0.22, -h * 0.46 + hover],
          [0, -h * 0.26 + hover],
        ],
        '#e11d48',
        '#090b12',
        1.2
      );
      // Hooked golden beak + crimson feather crest
      poly(
        ctx,
        [
          [w * 0.24, -h * 0.68 + hover],
          [w * 0.62, -h * 0.56 + hover],
          [w * 0.34, -h * 0.4 + hover],
        ],
        '#f59e0b',
        '#090b12',
        1.5
      );
      poly(
        ctx,
        [
          [-w * 0.14, -h * 0.76 + hover],
          [-w * 0.38, -h * 1.02 + hover],
          [w * 0.12, -h * 0.82 + hover],
        ],
        '#f43f5e',
        '#090b12',
        1.3
      );
      // Gold hoop earring
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.8 * scale;
      ctx.beginPath();
      ctx.arc(w * 0.04, -h * 0.48 + hover, 3.2 * scale, 0, Math.PI * 2);
      ctx.stroke();
      glowOrb(ctx, w * 0.15, -h * 0.63 + hover, 3.2 * scale, isCharging ? '#f97316' : '#fde047');
      return true;
    }

    // =========================================================================
    // 4. KRAKEN HARPOON-DIVER (NEW · Copper Diving-Suit Chain-Harpooner)
    // =========================================================================
    case 'pirate_harpooner': {
      const brass = pick('#b45309');
      const suit = pick('#1e3a5f');
      const kelp = pick('#0f766e');
      drawBootsLegs(ctx, -h * 0.32 + bob, w * 0.92, stridePhase, isMoving, isAirborne, '#0f172a', '#92400e', 6.4 * scale);

      // Seaweed draped shoulders + riveted copper chestplate
      drawTatteredCoatTail(ctx, -w * 0.14, -h * 0.72 + bob, w * 0.72, h * 0.54, t * 1.1, kelp, '#2dd4bf');
      poly(
        ctx,
        [
          [-w * 0.34, -h * 0.76 + bob],
          [w * 0.34, -h * 0.76 + bob],
          [w * 0.28, -h * 0.3 + bob],
          [-w * 0.28, -h * 0.3 + bob],
        ],
        suit,
        '#090b12',
        1.8
      );
      // Brass shoulder yoke & diving harness
      poly(
        ctx,
        [
          [-w * 0.38, -h * 0.78 + bob],
          [w * 0.38, -h * 0.78 + bob],
          [w * 0.26, -h * 0.6 + bob],
          [-w * 0.26, -h * 0.6 + bob],
        ],
        brass,
        '#090b12',
        1.6
      );

      // Iconic Copper Diving-Bell Helmet with cross-grilled glowing porthole
      ctx.fillStyle = brass;
      ctx.beginPath();
      ctx.arc(0, -h * 0.88 + bob, w * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      // Glowing aquamarine viewport
      glowOrb(ctx, w * 0.09, -h * 0.88 + bob, w * 0.12, '#22d3ee', '#ecfeff');
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.moveTo(w * 0.09 - w * 0.12, -h * 0.88 + bob);
      ctx.lineTo(w * 0.09 + w * 0.12, -h * 0.88 + bob);
      ctx.moveTo(w * 0.09, -h * 0.88 + bob - w * 0.12);
      ctx.lineTo(w * 0.09, -h * 0.88 + bob + w * 0.12);
      ctx.stroke();

      // Oversized Chain-Tethered Whale Harpoon
      ctx.save();
      ctx.translate(w * 0.14, -h * 0.56 + bob);
      ctx.rotate(isCharging ? -0.25 : isLunging ? 0.14 : -0.08);
      const thrustX = isLunging ? w * 0.42 : isCharging ? -w * 0.18 * chargeProg : 0;
      // Chain coil hanging from shaft
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.18, 4 * scale);
      ctx.quadraticCurveTo(w * 0.1, 18 * scale, w * 0.45 + thrustX, 3 * scale);
      ctx.stroke();
      // Timber & steel harpoon shaft
      limb(ctx, -w * 0.46 + thrustX, 0, w * 0.86 + thrustX, 0, 4.2 * scale, '#78350f');
      // Barbed aquamarine-steel harpoon head
      poly(
        ctx,
        [
          [w * 0.72 + thrustX, -8 * scale],
          [w * 1.18 + thrustX, 0],
          [w * 0.72 + thrustX, 8 * scale],
          [w * 0.84 + thrustX, 0],
        ],
        '#67e8f9',
        '#090b12',
        1.5
      );
      if (isCharging) {
        glowOrb(ctx, w * 1.12 + thrustX, 0, 4.5 * scale, '#22d3ee');
      }
      ctx.restore();
      return true;
    }

    // =========================================================================
    // 5. BLACKPOWDER KEG-SAPPER (NEW · Hunched Grenadier Holding Lit Keg Overhead)
    // =========================================================================
    case 'pirate_powder_monkey': {
      const vest = pick('#7c2d12');
      const barrel = pick('#78350f');
      drawBootsLegs(ctx, -h * 0.34 + bob, w * 0.88, stridePhase * 1.35, isMoving, isAirborne, '#334155', '#1c1917', 4.8 * scale);

      // Hunched ragged deckhand body
      poly(
        ctx,
        [
          [-w * 0.28, -h * 0.68 + bob],
          [w * 0.28, -h * 0.66 + bob],
          [w * 0.24, -h * 0.3 + bob],
          [-w * 0.24, -h * 0.3 + bob],
        ],
        vest,
        '#090b12',
        1.6
      );
      // Grinning soot-stained face + yellow bandana
      ctx.fillStyle = pick('#cfa57e');
      ctx.beginPath();
      ctx.arc(w * 0.04, -h * 0.77 + bob, w * 0.2, 0, Math.PI * 2);
      ctx.fill();
      poly(
        ctx,
        [
          [-w * 0.2, -h * 0.83 + bob],
          [w * 0.26, -h * 0.83 + bob],
          [w * 0.16, -h * 0.94 + bob],
          [-w * 0.18, -h * 0.92 + bob],
        ],
        '#eab308',
        '#090b12',
        1.3
      );
      glowOrb(ctx, w * 0.12, -h * 0.77 + bob, 2.3 * scale, '#f97316');

      // Raised arms holding a HUGE sloshing Blackpowder Keg overhead!
      const kegLift = isCharging ? -7 * scale * chargeProg : Math.sin(t * 14) * 2.5 * scale;
      limb(ctx, -w * 0.22, -h * 0.64 + bob, -w * 0.24, -h * 0.96 + bob + kegLift, 4 * scale, '#cfa57e');
      limb(ctx, w * 0.22, -h * 0.64 + bob, w * 0.24, -h * 0.96 + bob + kegLift, 4 * scale, '#cfa57e');

      // Blackpowder Keg with iron hoops + skull emblem + burning fizzing fuse
      ctx.save();
      ctx.translate(0, -h * 1.06 + bob + kegLift);
      ctx.rotate(Math.sin(t * 11) * 0.08 + (isCharging ? -0.22 : 0));
      poly(
        ctx,
        [
          [-w * 0.42, -h * 0.22],
          [w * 0.42, -h * 0.22],
          [w * 0.48, 0],
          [w * 0.42, h * 0.22],
          [-w * 0.42, h * 0.22],
          [-w * 0.48, 0],
        ],
        barrel,
        '#090b12',
        1.8
      );
      // Iron barrel bands
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -h * 0.1);
      ctx.lineTo(w * 0.44, -h * 0.1);
      ctx.moveTo(-w * 0.44, h * 0.1);
      ctx.lineTo(w * 0.44, h * 0.1);
      ctx.stroke();
      // Red danger X
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-5 * scale, -5 * scale);
      ctx.lineTo(5 * scale, 5 * scale);
      ctx.moveTo(5 * scale, -5 * scale);
      ctx.lineTo(-5 * scale, 5 * scale);
      ctx.stroke();
      // Sizzling fuse & spark burst
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.22);
      ctx.quadraticCurveTo(8 * scale, -h * 0.36, 14 * scale, -h * 0.3);
      ctx.stroke();
      glowOrb(ctx, 14 * scale, -h * 0.3, (3.4 + Math.sin(t * 32) * 1.1) * scale, '#f97316', '#fef08a');
      ctx.restore();
      return true;
    }

    // =========================================================================
    // 6. TREASURE-CHEST HERMIT-BEHEMOTH (NEW · Giant Coral Crab Wearing Gold Chest)
    // =========================================================================
    case 'pirate_bilge_crab': {
      const shell = pick('#991b1b');
      const chestWood = pick('#78350f');
      const gold = pick('#f59e0b');
      const scuttle = isMoving ? Math.sin(stridePhase * 1.5) * 6 * scale : 0;

      // 6 Articulated crimson crab legs scuttling beneath
      for (let i = -2; i <= 2; i++) {
        if (i === 0) continue;
        const dir = Math.sign(i);
        const idx = Math.abs(i);
        const legWave = Math.sin(stridePhase * 1.4 + i * 1.1) * (isMoving ? 5 * scale : 1.2 * scale);
        limb(
          ctx,
          i * w * 0.16,
          -h * 0.28 + bob,
          i * w * 0.28 + dir * idx * 3 * scale,
          -h * 0.16 + bob - legWave,
          4.2 * scale,
          '#b91c1c'
        );
        limb(
          ctx,
          i * w * 0.28 + dir * idx * 3 * scale,
          -h * 0.16 + bob - legWave,
          i * w * 0.34 + dir * 4 * scale,
          0,
          3.4 * scale,
          '#7f1d1d'
        );
      }

      // Massive Gilded Pirate Treasure Chest Shell on its back!
      const lidLift = isCharging && enemy.pendingAttackKind === 'doubloon_burst' ? 10 * scale * chargeProg : 3 * scale;
      poly(
        ctx,
        [
          [-w * 0.48, -h * 0.72 + bob],
          [w * 0.36, -h * 0.72 + bob],
          [w * 0.42, -h * 0.24 + bob],
          [-w * 0.44, -h * 0.24 + bob],
        ],
        chestWood,
        '#090b12',
        2.0
      );
      // Gold trim & iron chest lockplate
      ctx.strokeStyle = gold;
      ctx.lineWidth = 3 * scale;
      ctx.strokeRect(-w * 0.44, -h * 0.7 + bob, w * 0.8, h * 0.44);
      // Overflowing glittering gold doubloons & emerald gems peeking under lid!
      ctx.fillStyle = '#fde047';
      for (let c = 0; c < 5; c++) {
        ctx.beginPath();
        ctx.arc(-w * 0.3 + c * w * 0.15, -h * 0.72 + bob - lidLift * 0.2, 4.2 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      glowOrb(ctx, -w * 0.05, -h * 0.74 + bob - lidLift * 0.3, 3.6 * scale, '#34d399', '#ecfdf5');

      // Cracked arched treasure chest lid
      poly(
        ctx,
        [
          [-w * 0.5, -h * 0.72 + bob - lidLift],
          [-w * 0.36, -h * 1.04 + bob - lidLift],
          [w * 0.26, -h * 1.04 + bob - lidLift],
          [w * 0.38, -h * 0.72 + bob - lidLift],
        ],
        '#92400e',
        gold,
        2.0
      );

      // Crab front carapace + twin yellow eye-stalks
      poly(
        ctx,
        [
          [w * 0.06, -h * 0.48 + bob],
          [w * 0.48, -h * 0.42 + bob],
          [w * 0.42, -h * 0.18 + bob],
          [w * 0.04, -h * 0.2 + bob],
        ],
        shell,
        '#090b12',
        1.7
      );
      limb(ctx, w * 0.28, -h * 0.46 + bob, w * 0.32, -h * 0.62 + bob, 2.8 * scale, '#dc2626');
      limb(ctx, w * 0.4, -h * 0.44 + bob, w * 0.46, -h * 0.59 + bob, 2.8 * scale, '#dc2626');
      glowOrb(ctx, w * 0.32, -h * 0.63 + bob, 2.8 * scale, '#fde047');
      glowOrb(ctx, w * 0.46, -h * 0.6 + bob, 2.6 * scale, '#fde047');

      // Colossal Anchor-Shaped Crushing Pincer Claw!
      ctx.save();
      ctx.translate(w * 0.38, -h * 0.3 + bob + scuttle * 0.2);
      ctx.rotate(isCharging ? -0.95 : isSwinging || isLunging ? 0.45 : -0.18);
      poly(
        ctx,
        [
          [0, -6 * scale],
          [w * 0.42, -16 * scale],
          [w * 0.54, -4 * scale],
          [w * 0.24, 0],
          [w * 0.48, 10 * scale],
          [w * 0.22, 16 * scale],
          [0, 6 * scale],
        ],
        '#dc2626',
        '#fbbf24',
        1.8
      );
      ctx.restore();
      return true;
    }

    // =========================================================================
    // 7. BILGE-MIST SIREN-LURE (NEW · Spectral Ghost-Lantern Navigator)
    // =========================================================================
    case 'pirate_siren_lantern': {
      const hover = Math.sin(t * 4.4) * 9 * scale;
      const ecto = pick('#0d9488');
      const glow = '#34d399';

      // Flowing translucent spectral sea-net dress & mermaid tail wisps
      ctx.save();
      ctx.globalAlpha = 0.82;
      const sway = Math.sin(t * 5.2) * w * 0.16;
      poly(
        ctx,
        [
          [-w * 0.28, -h * 0.72 + hover],
          [w * 0.28, -h * 0.72 + hover],
          [w * 0.34 + sway, -h * 0.18 + hover],
          [sway * 1.4, h * 0.04 + hover],
          [-w * 0.28 + sway * 0.8, -h * 0.14 + hover],
        ],
        ecto,
        '#5eead4',
        1.5
      );
      // Tattered kelp & fishnet shawl
      poly(
        ctx,
        [
          [-w * 0.44, -h * 0.66 + hover],
          [w * 0.4, -h * 0.66 + hover],
          [w * 0.22, -h * 0.4 + hover],
          [-w * 0.34, -h * 0.42 + hover],
        ],
        '#115e59',
        '#2dd4bf',
        1.2
      );
      ctx.restore();

      // Hooded figurehead head + coral crown
      ctx.fillStyle = '#042f2e';
      ctx.beginPath();
      ctx.arc(0, -h * 0.84 + hover, w * 0.23, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Coral tiara spikes
      poly(
        ctx,
        [
          [-w * 0.22, -h * 0.94 + hover],
          [-w * 0.12, -h * 1.14 + hover],
          [0, -h * 0.98 + hover],
          [w * 0.14, -h * 1.16 + hover],
          [w * 0.22, -h * 0.94 + hover],
        ],
        '#f59e0b',
        '#090b12',
        1.2
      );
      glowOrb(ctx, w * 0.08, -h * 0.85 + hover, 2.8 * scale, '#5eead4');

      // Extended ghostly arm swinging a Cursed Brass Ship-Lantern!
      const swing = Math.sin(t * (isCharging ? 15 : 5.5)) * 0.45;
      limb(ctx, w * 0.14, -h * 0.64 + hover, w * 0.56, -h * 0.58 + hover, 3.6 * scale, '#5eead4');
      ctx.save();
      ctx.translate(w * 0.56, -h * 0.58 + hover);
      ctx.rotate(swing);
      limb(ctx, 0, 0, 0, 14 * scale, 1.8 * scale, '#fbbf24');
      poly(
        ctx,
        [
          [-7 * scale, 12 * scale],
          [7 * scale, 12 * scale],
          [9 * scale, 28 * scale],
          [-9 * scale, 28 * scale],
        ],
        '#134e4a',
        '#fbbf24',
        1.7
      );
      glowOrb(ctx, 0, 20 * scale, (4.8 + (isCharging ? 3.2 * chargeProg : 0)) * scale, glow, '#fef08a');
      ctx.restore();
      return true;
    }

    // =========================================================================
    // 8. IRON-ANCHOR QUARTER-BRUTE (NEW · Towering Scarred Ship-Anchor Giant)
    // =========================================================================
    case 'pirate_deck_brute': {
      const skin = pick('#b48662');
      const harness = pick('#451a03');
      const metal = pick('#475569');
      drawBootsLegs(ctx, -h * 0.32 + bob, w * 0.98, stridePhase, isMoving, isAirborne, '#1e293b', '#292524', 8.2 * scale);

      // Massive bare-chested hulking torso + crossed leather sea-harness
      poly(
        ctx,
        [
          [-w * 0.44, -h * 0.82 + bob],
          [w * 0.44, -h * 0.82 + bob],
          [w * 0.34, -h * 0.3 + bob],
          [-w * 0.34, -h * 0.3 + bob],
        ],
        skin,
        '#090b12',
        2.0
      );
      limb(ctx, -w * 0.36, -h * 0.8 + bob, w * 0.3, -h * 0.34 + bob, 6 * scale, harness);
      limb(ctx, w * 0.36, -h * 0.8 + bob, -w * 0.3, -h * 0.34 + bob, 6 * scale, harness);
      // Bronze skull belt buckle
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-w * 0.35, -h * 0.37 + bob, w * 0.7, 7 * scale);
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(0, -h * 0.335 + bob, 4.5 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Head + braided black beard + torn black-and-white skull headscarf
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(0, -h * 0.9 + bob, w * 0.21, 0, Math.PI * 2);
      ctx.fill();
      poly(
        ctx,
        [
          [-w * 0.22, -h * 0.95 + bob],
          [w * 0.22, -h * 0.95 + bob],
          [w * 0.18, -h * 1.06 + bob],
          [-w * 0.2, -h * 1.06 + bob],
        ],
        '#0f172a',
        '#e2e8f0',
        1.4
      );
      poly(
        ctx,
        [
          [-w * 0.18, -h * 0.84 + bob],
          [w * 0.18, -h * 0.84 + bob],
          [w * 0.12, -h * 0.68 + bob],
          [-w * 0.12, -h * 0.68 + bob],
        ],
        '#18181b',
        '#090b12',
        1.3
      );
      glowOrb(ctx, w * 0.08, -h * 0.9 + bob, 2.7 * scale, '#f59e0b');

      // Colossal Barnacle-Crusted Ship's Anchor swung overhead or spinning!
      const spinAngle =
        isLunging && enemy.pendingAttackKind === 'anchor_spin'
          ? t * 18
          : isCharging
          ? -2.2 - chargeProg * 0.55
          : isSwinging
          ? 0.75
          : -0.95;
      ctx.save();
      ctx.translate(w * 0.22, -h * 0.64 + bob);
      limb(ctx, 0, 0, Math.cos(spinAngle) * 14 * scale, Math.sin(spinAngle) * 14 * scale, 6.2 * scale, skin);
      drawShipAnchor(ctx, Math.cos(spinAngle) * 12 * scale, Math.sin(spinAngle) * 12 * scale, h * 0.68, spinAngle - Math.PI * 0.5, metal, '#d97706');
      ctx.restore();
      return true;
    }

    // =========================================================================
    // BOSS 1: QUARTERMASTER REDBEARD · RUM-FIRE REAVER (boss_pirate_redbeard)
    // =========================================================================
    case 'boss_pirate_redbeard': {
      const coat = pick(enemy.enraged ? '#9f1239' : '#7f1d1d');
      const gold = pick('#f59e0b');
      const flame = enemy.enraged ? '#fb7185' : '#f97316';

      if (enemy.enraged) {
        ctx.save();
        ctx.globalAlpha = 0.24 + Math.sin(t * 10) * 0.08;
        glowOrb(ctx, 0, -h * 0.55 + bob, w * 0.42, '#f97316', '#fef08a');
        ctx.restore();
      }

      drawBootsLegs(ctx, -h * 0.31 + bob, w * 0.95, stridePhase, isMoving, isAirborne, '#1e293b', '#451a03', 8.4 * scale);
      drawTatteredCoatTail(ctx, -w * 0.14, -h * 0.74 + bob, w * 0.98, h * 0.72, t, '#450a0a', gold);

      // Broad admiral-cut crimson greatcoat + brass shoulder pauldrons
      poly(
        ctx,
        [
          [-w * 0.38, -h * 0.78 + bob],
          [w * 0.38, -h * 0.78 + bob],
          [w * 0.31, -h * 0.28 + bob],
          [-w * 0.33, -h * 0.28 + bob],
        ],
        coat,
        gold,
        2.0
      );
      // Gold epaulettes
      poly(ctx, [[-w * 0.46, -h * 0.8 + bob], [-w * 0.22, -h * 0.82 + bob], [-w * 0.24, -h * 0.68 + bob], [-w * 0.44, -h * 0.7 + bob]], gold, '#090b12', 1.6);
      poly(ctx, [[w * 0.22, -h * 0.82 + bob], [w * 0.46, -h * 0.8 + bob], [w * 0.44, -h * 0.7 + bob], [w * 0.24, -h * 0.68 + bob]], gold, '#090b12', 1.6);

      // Off-hand Triple-Barrel Brass Blunderbuss
      ctx.save();
      ctx.translate(-w * 0.24, -h * 0.58 + bob);
      ctx.rotate(isCharging && enemy.pendingAttackKind === 'blunderbuss' ? -0.05 : 0.3);
      poly(ctx, [[-8 * scale, -5 * scale], [w * 0.48, -9 * scale], [w * 0.48, 9 * scale], [-8 * scale, 5 * scale]], '#78350f', gold, 1.8);
      ctx.fillStyle = gold;
      ctx.fillRect(w * 0.38, -10 * scale, 8 * scale, 20 * scale);
      if (isCharging && enemy.pendingAttackKind === 'blunderbuss') {
        glowOrb(ctx, w * 0.52, 0, 5.5 * scale, '#fbbf24');
      }
      ctx.restore();

      // Head + Iconic Blazing Braided Crimson Beard + Grand Plumed Tricorn
      ctx.fillStyle = pick('#e2c09a');
      ctx.beginPath();
      ctx.arc(0, -h * 0.86 + bob, w * 0.22, 0, Math.PI * 2);
      ctx.fill();
      // Flaming braided crimson beard
      poly(
        ctx,
        [
          [-w * 0.22, -h * 0.82 + bob],
          [w * 0.24, -h * 0.82 + bob],
          [w * 0.16, -h * 0.56 + bob],
          [0, -h * 0.48 + bob],
          [-w * 0.18, -h * 0.58 + bob],
        ],
        '#b91c1c',
        '#f97316',
        1.6
      );
      // Burning beard-tip embers
      glowOrb(ctx, -w * 0.14, -h * 0.57 + bob, 3.2 * scale, flame, '#fef08a');
      glowOrb(ctx, w * 0.14, -h * 0.56 + bob, 3.2 * scale, flame, '#fef08a');
      // Grand Captain Tricorn with golden skull crest
      poly(
        ctx,
        [
          [-w * 0.54, -h * 0.92 + bob],
          [-w * 0.2, -h * 1.15 + bob],
          [w * 0.22, -h * 1.14 + bob],
          [w * 0.54, -h * 0.92 + bob],
        ],
        '#18181b',
        gold,
        2.0
      );
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(0, -h * 1.02 + bob, 4.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      glowOrb(ctx, w * 0.09, -h * 0.86 + bob, 3.2 * scale, '#fef08a');

      // Blazing Rum-Fire Boarding Cutlass
      ctx.save();
      ctx.translate(w * 0.32, -h * 0.58 + bob + windupLift * 0.35);
      ctx.rotate(isCharging ? -1.35 : isLunging || isSwinging ? 0.55 : -0.35);
      ctx.strokeStyle = flame;
      ctx.lineWidth = 9 * scale;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.6, -h * 0.08, w * 0.96, -h * 0.44);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 5 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.6, -h * 0.08, w * 0.96, -h * 0.44);
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(0, 0, 6.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    }

    // =========================================================================
    // BOSS 2: POWDER-KEG BOSUN · SIEGE GUN-MASTER (boss_pirate_bosun)
    // =========================================================================
    case 'boss_pirate_bosun': {
      const iron = pick('#334155');
      const apron = pick('#7c2d12');
      const brass = pick('#f59e0b');
      drawBootsLegs(ctx, -h * 0.28 + bob, w * 0.98, stridePhase, isMoving, isAirborne, '#1c1917', '#451a03', 10 * scale);

      // Twin Back-Mounted Brass Ship Mortars poking over his shoulders!
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * w * 0.3, -h * 0.78 + bob);
        ctx.rotate(side * 0.28 + (isCharging && enemy.pendingAttackKind === 'sky_mortar' ? -side * 0.2 : 0));
        poly(
          ctx,
          [
            [-10 * scale, -h * 0.28],
            [10 * scale, -h * 0.28],
            [12 * scale, 6 * scale],
            [-12 * scale, 6 * scale],
          ],
          '#1f2937',
          brass,
          2.0
        );
        glowOrb(ctx, 0, -h * 0.29, (isCharging ? 6 : 3.5) * scale, '#f97316', '#fef08a');
        ctx.restore();
      }

      // Colossal Iron-Aproned Gunner Torso + Keg Bandolier
      poly(
        ctx,
        [
          [-w * 0.46, -h * 0.8 + bob],
          [w * 0.46, -h * 0.8 + bob],
          [w * 0.42, -h * 0.24 + bob],
          [-w * 0.42, -h * 0.24 + bob],
        ],
        apron,
        '#090b12',
        2.2
      );
      // Riveted iron blast-plate
      poly(
        ctx,
        [
          [-w * 0.34, -h * 0.74 + bob],
          [w * 0.34, -h * 0.74 + bob],
          [w * 0.28, -h * 0.34 + bob],
          [-w * 0.28, -h * 0.34 + bob],
        ],
        iron,
        brass,
        1.8
      );
      // Hanging grenade belt
      for (let g = -2; g <= 2; g++) {
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.arc(g * w * 0.14, -h * 0.34 + bob, 4.5 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(g * w * 0.14, -h * 0.39 + bob, 1.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soot-blackened head + brass blast-goggles + flaming fuse beard
      ctx.fillStyle = pick('#c99a74');
      ctx.beginPath();
      ctx.arc(0, -h * 0.88 + bob, w * 0.21, 0, Math.PI * 2);
      ctx.fill();
      poly(ctx, [[-w * 0.28, -h * 0.94 + bob], [w * 0.28, -h * 0.94 + bob], [w * 0.22, -h * 1.06 + bob], [-w * 0.22, -h * 1.06 + bob]], '#1c1917', brass, 1.6);
      // Glowing brass goggles
      ctx.fillStyle = brass;
      ctx.fillRect(-w * 0.16, -h * 0.92 + bob, w * 0.34, 9 * scale);
      glowOrb(ctx, w * 0.08, -h * 0.875 + bob, 3.3 * scale, enemy.enraged ? '#ef4444' : '#fbbf24');

      // Heavy Glowing-Hot Cannon-Rammer Siege Maul
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.56 + bob + windupLift * 0.35);
      ctx.rotate(isCharging ? -1.4 : isLunging ? 0.45 : -0.35);
      limb(ctx, -w * 0.18, 0, w * 0.72, 0, 5.5 * scale, '#78350f');
      poly(
        ctx,
        [
          [w * 0.52, -16 * scale],
          [w * 0.86, -18 * scale],
          [w * 0.86, 18 * scale],
          [w * 0.52, 16 * scale],
        ],
        '#1f2937',
        '#f97316',
        2.0
      );
      glowOrb(ctx, w * 0.7, 0, 5.5 * scale, '#f97316', '#fef08a');
      ctx.restore();
      return true;
    }

    // =========================================================================
    // BOSS 3: FIRST MATE IRONHOOK · GILDED ANCHOR-TITAN (boss_pirate_ironhook)
    // =========================================================================
    case 'boss_pirate_ironhook': {
      const coat = pick('#064e3b');
      const gold = pick('#fbbf24');
      const curse = '#34d399';
      drawBootsLegs(ctx, -h * 0.3 + bob, w * 0.96, stridePhase, isMoving, isAirborne, '#1e293b', '#78350f', 9.2 * scale);

      // Giant Gilded Ship's Wheel strapped behind his back (spins during Coin-Storm Nova!)
      drawShipHelmHalo(
        ctx,
        -w * 0.08,
        -h * 0.66 + bob,
        w * 0.52,
        t * (isCharging || enemy.enraged ? 3.8 : 1.1),
        '#b45309',
        gold,
        8
      );

      // Broad sea-cursed emerald-gold coat + spilling bullion chest sash
      poly(
        ctx,
        [
          [-w * 0.42, -h * 0.82 + bob],
          [w * 0.42, -h * 0.82 + bob],
          [w * 0.35, -h * 0.28 + bob],
          [-w * 0.35, -h * 0.28 + bob],
        ],
        coat,
        gold,
        2.2
      );
      // Glowing emerald curse veins & bullion medallion
      glowOrb(ctx, 0, -h * 0.58 + bob, 6.5 * scale, curse, '#fef08a');

      // Head + jeweled gold tricorn crown
      ctx.fillStyle = pick('#94b0a2');
      ctx.beginPath();
      ctx.arc(0, -h * 0.9 + bob, w * 0.22, 0, Math.PI * 2);
      ctx.fill();
      poly(
        ctx,
        [
          [-w * 0.52, -h * 0.95 + bob],
          [-w * 0.24, -h * 1.18 + bob],
          [0, -h * 1.08 + bob],
          [w * 0.26, -h * 1.18 + bob],
          [w * 0.52, -h * 0.95 + bob],
        ],
        '#064e3b',
        gold,
        2.1
      );
      glowOrb(ctx, w * 0.09, -h * 0.9 + bob, 3.4 * scale, '#34d399');

      // Colossal Right-Arm Chain-Grapple Iron Hook!
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.58 + bob);
      ctx.rotate(isCharging ? -0.95 : isLunging ? 0.35 : -0.18);
      // Heavy forged wrist cuff
      poly(ctx, [[-8 * scale, -10 * scale], [12 * scale, -11 * scale], [12 * scale, 11 * scale], [-8 * scale, 10 * scale]], '#78350f', gold, 1.8);
      // Giant curved razor iron hook
      ctx.strokeStyle = '#090b12';
      ctx.lineWidth = 10 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(10 * scale, 0);
      ctx.lineTo(w * 0.45, 0);
      ctx.arc(w * 0.45, -16 * scale, 16 * scale, Math.PI * 0.5, -Math.PI * 0.72, true);
      ctx.stroke();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 6 * scale;
      ctx.beginPath();
      ctx.moveTo(10 * scale, 0);
      ctx.lineTo(w * 0.45, 0);
      ctx.arc(w * 0.45, -16 * scale, 16 * scale, Math.PI * 0.5, -Math.PI * 0.72, true);
      ctx.stroke();
      if (isCharging || enemy.enraged) {
        glowOrb(ctx, w * 0.34, -26 * scale, 4.5 * scale, '#fbbf24');
      }
      ctx.restore();
      return true;
    }

    // =========================================================================
    // BOSS 4: CURSED DECK-MASTER · SPECTRAL HELMSMAN (boss_pirate_deckmaster)
    // =========================================================================
    case 'boss_pirate_deckmaster': {
      const hover = Math.sin(t * 3.8) * 11 * scale;
      const ecto = pick('#0f766e');
      const cyan = '#2dd4bf';
      const gold = '#fbbf24';

      // Giant Rotating Spectral Ship's Helm Halo behind him!
      drawShipHelmHalo(
        ctx,
        0,
        -h * 0.64 + hover,
        w * 0.64,
        t * (enemy.enraged ? 2.6 : 1.3),
        '#14b8a6',
        enemy.enraged ? '#fbbf24' : '#5eead4',
        8
      );

      // Swirling Phantom Admiral Greatcoat & Spectral Ribcage
      const sway = Math.sin(t * 5.2) * w * 0.14;
      ctx.save();
      ctx.globalAlpha = 0.88;
      poly(
        ctx,
        [
          [-w * 0.38, -h * 0.8 + hover],
          [w * 0.38, -h * 0.8 + hover],
          [w * 0.46 + sway, -h * 0.12 + hover],
          [w * 0.12 + sway * 1.2, h * 0.05 + hover],
          [-w * 0.14 + sway, -h * 0.08 + hover],
          [-w * 0.42 + sway * 0.8, h * 0.02 + hover],
        ],
        '#042f2e',
        cyan,
        2.0
      );
      ctx.restore();

      // Skeletal brass-trimmed admiral ribs
      ctx.strokeStyle = '#99f6e4';
      ctx.lineWidth = 2.6 * scale;
      for (let r = 0; r < 4; r++) {
        const ry = -h * (0.72 - r * 0.085) + hover;
        ctx.beginPath();
        ctx.moveTo(-w * 0.2, ry);
        ctx.quadraticCurveTo(0, ry + 4 * scale, w * 0.2, ry);
        ctx.stroke();
      }
      glowOrb(ctx, 0, -h * 0.58 + hover, 7.5 * scale, cyan, '#fef08a');

      // Spectral Skull + Tall Plumed Ghost-Admiral Bicorne
      ctx.fillStyle = '#ccfbf1';
      ctx.beginPath();
      ctx.arc(0, -h * 0.9 + hover, w * 0.2, 0, Math.PI * 2);
      ctx.fill();
      poly(
        ctx,
        [
          [-w * 0.56, -h * 0.95 + hover],
          [-w * 0.22, -h * 1.18 + hover],
          [w * 0.22, -h * 1.18 + hover],
          [w * 0.56, -h * 0.95 + hover],
        ],
        ecto,
        gold,
        2.0
      );
      glowOrb(ctx, w * 0.08, -h * 0.9 + hover, 3.6 * scale, '#fef08a');

      // Cursed Compass-Lantern Halberd
      ctx.save();
      ctx.translate(w * 0.3, -h * 0.6 + hover);
      ctx.rotate(isCharging ? -1.1 : isLunging || isSwinging ? 0.58 : -0.22);
      limb(ctx, -w * 0.45, h * 0.26, w * 0.68, -h * 0.46, 4.4 * scale, '#134e4a', '#5eead4');
      // Crescent ghostly halberd blade
      poly(
        ctx,
        [
          [w * 0.5, -h * 0.34],
          [w * 0.92, -h * 0.56],
          [w * 0.78, -h * 0.16],
          [w * 0.58, -h * 0.24],
        ],
        '#5eead4',
        '#042f2e',
        1.8
      );
      glowOrb(ctx, w * 0.7, -h * 0.42, 5.2 * scale, '#2dd4bf', '#ffffff');
      ctx.restore();
      return true;
    }

    // =========================================================================
    // BOSS 5 (FINAL BIG BOSS): CAPTAIN DREADTIDE · CORSAIR ADMIRAL (boss_pirate_dreadtide)
    // =========================================================================
    case 'boss_pirate_dreadtide': {
      const phase3 = enemy.stateTimer >= 100;
      const coat = pick(phase3 ? '#022c22' : '#0f172a');
      const gold = pick('#fbbf24');
      const maelstrom = phase3 ? '#34d399' : enemy.enraged ? '#2dd4bf' : '#f59e0b';

      // Phase II / III Maelstrom Eclipse Aura & Compass Halo behind the Admiral!
      if (enemy.enraged || phase3) {
        drawShipHelmHalo(
          ctx,
          0,
          -h * 0.68 + bob,
          w * (phase3 ? 0.76 : 0.62),
          t * (phase3 ? 3.4 : 1.8),
          gold,
          maelstrom,
          8
        );
      }

      // Writhing Spectral Kraken-Tentacle Sash behind his sovereign greatcoat!
      for (let k = -1; k <= 1; k++) {
        const wave = Math.sin(t * 6.5 + k * 2.1) * 14 * scale;
        ctx.strokeStyle = phase3 ? '#10b981' : '#0d9488';
        ctx.lineWidth = 6 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-w * 0.18, -h * 0.52 + bob);
        ctx.quadraticCurveTo(
          -w * 0.56 + wave,
          -h * (0.48 + k * 0.14) + bob,
          -w * 0.84 + wave * 1.3,
          -h * (0.34 + k * 0.18) + bob
        );
        ctx.stroke();
      }

      drawBootsLegs(ctx, -h * 0.31 + bob, w * 0.96, stridePhase, isMoving, isAirborne, '#0f172a', '#451a03', 9.2 * scale);
      drawTatteredCoatTail(ctx, -w * 0.16, -h * 0.78 + bob, w * 1.12, h * 0.76, t * 1.2, coat, gold);

      // Towering Sovereign Corsair Admiral Greatcoat + Gold Lapels & Sash
      poly(
        ctx,
        [
          [-w * 0.42, -h * 0.82 + bob],
          [w * 0.42, -h * 0.82 + bob],
          [w * 0.34, -h * 0.28 + bob],
          [-w * 0.36, -h * 0.28 + bob],
        ],
        coat,
        gold,
        2.3
      );
      // Crimson admiral sash + glowing compass core on chest
      limb(ctx, -w * 0.34, -h * 0.78 + bob, w * 0.3, -h * 0.34 + bob, 6.5 * scale, '#9f1239', gold);
      glowOrb(ctx, 0, -h * 0.6 + bob, (phase3 ? 7.5 : 5.5) * scale, maelstrom, '#fef08a');

      // Off-Hand Maelstrom Flintlock Cannon-Pistol
      ctx.save();
      ctx.translate(-w * 0.28, -h * 0.58 + bob);
      ctx.rotate(isCharging && enemy.pendingAttackKind === 'cannon_fan' ? -0.06 : 0.28);
      poly(ctx, [[-8 * scale, -6 * scale], [w * 0.56, -9 * scale], [w * 0.56, 9 * scale], [-8 * scale, 6 * scale]], '#1e293b', gold, 2.0);
      glowOrb(ctx, w * 0.58, 0, (isCharging ? 6 : 3.5) * scale, maelstrom, '#ffffff');
      ctx.restore();

      // Admiral Skull-Visor Face + Luminous Maelstrom Bicorne Hat & Tall Plumes
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, -h * 0.9 + bob, w * 0.22, 0, Math.PI * 2);
      ctx.fill();
      // Grand Admirals Bicorne with gold skull-compass crest
      poly(
        ctx,
        [
          [-w * 0.64, -h * 0.95 + bob],
          [-w * 0.26, -h * 1.22 + bob],
          [w * 0.26, -h * 1.22 + bob],
          [w * 0.64, -h * 0.95 + bob],
        ],
        '#090b12',
        gold,
        2.3
      );
      // Flowing emerald-gold admiral plumes
      ctx.strokeStyle = maelstrom;
      ctx.lineWidth = 4.6 * scale;
      ctx.beginPath();
      ctx.moveTo(-w * 0.22, -h * 1.18 + bob);
      ctx.quadraticCurveTo(-w * 0.72, -h * 1.32 + bob, -w * 0.84, -h * 1.0 + bob);
      ctx.stroke();
      // Twin glowing eyes
      glowOrb(ctx, w * 0.1, -h * 0.9 + bob, 3.8 * scale, maelstrom, '#ffffff');

      // Cursed Leviathan Saber (massive crescent tidal blade!)
      ctx.save();
      ctx.translate(w * 0.34, -h * 0.58 + bob + windupLift * 0.4);
      ctx.rotate(isCharging ? -1.42 : isLunging || isSwinging ? 0.62 : -0.34);
      ctx.strokeStyle = maelstrom;
      ctx.lineWidth = 11 * scale;
      ctx.globalAlpha = 0.44;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.7, -h * 0.08, w * 1.14, -h * 0.5);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 5.4 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.7, -h * 0.08, w * 1.14, -h * 0.5);
      ctx.stroke();
      // Gold Kraken-Guard Hilt
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(0, 0, 7.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    }

    default:
      return false;
  }
}

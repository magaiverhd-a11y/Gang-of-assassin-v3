// Alien Ship · Room 3 (Zero-G Bio-Airlock) · creepy liquid stasis pods v2 (2026-12-06)
// Replaces the old flat cryo cylinders inside the existing bio-lab bays (same world positions,
// same architecture pass, no new layer, no collision change).
// Everything with a gradient or a path is baked ONCE into sprites; per frame each pod is only
// ~20 small drawImage blits (liquid, caustics, the specimen, eyes, bubbles, drips, lights, leak).
//   · murky green liquid, scrolling caustic light, rising bubbles, mouth bubble bursts
//   · a specimen that drifts, twitches, turns its head to follow the hunter, and opens glowing eyes
//   · flickering pod lamps, red alarm strobes, a dim sickly glow
//   · one cracked pod, half drained, leaking onto the deck (puddle + ripples drawn after the tiles)
//   · feeding hoses + cable bundles up to the gallery beam, a pedestal base, condensation drips

const BAKE = 2; // sprite resolution multiplier (world px -> bake px)
const GW = 116; // glass width
const GH = 270; // glass height
const BEAM_Y = 511; // bottom of the existing upper-deck mullion beam (alienShipBg.ts)
const SW = 340; // back sprite width (centered on the pod)
const CRACK_X = 22; // crack centre (relative to pod centre)
const CRACK_DY = 0.6; // crack height as a fraction of the glass

type Spr = HTMLCanvasElement;
function mk(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): Spr {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(w * BAKE));
  c.height = Math.max(1, Math.ceil(h * BAKE));
  const g = c.getContext('2d') as CanvasRenderingContext2D;
  g.scale(BAKE, BAKE);
  draw(g);
  return c;
}
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
function radial(g: CanvasRenderingContext2D, x: number, y: number, r: number, stops: [number, string][]) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  for (const [o, c] of stops) gr.addColorStop(o, c);
  g.fillStyle = gr;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}
function lin(g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, stops: [number, string][]) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  for (const [o, c] of stops) gr.addColorStop(o, c);
  return gr;
}

interface PodSprites {
  F: number;
  back: Spr; // hoses, caps, pedestal, liquid (normal)
  backCracked: Spr;
  front: Spr; // murk haze + glass highlights + condensation (normal)
  frontCracked: Spr;
  caustic: Spr; // GW x 2GH, vertically periodic
  body: Spr;
  head: Spr;
  eyes: Spr;
  eyeHalo: Spr;
  bubble: Spr;
  bubbleS: Spr;
  drip: Spr;
  sick: Spr; // big sickly glow behind the pod
  lamp: Spr; // down-cone of the pod lamp
  strobe: Spr;
  strobeCore: Spr;
  stream: Spr; // leak streak texture (vertically periodic)
  puddle: Spr;
  ripple: Spr;
}
let S: PodSprites | null = null;

// ---------- geometry (relative to pod centre x and the floor line F) ----------
const gyOf = (F: number) => F - 322; // glass top
const gbOf = (F: number) => F - 52; // glass bottom
const levelCracked = (F: number) => gyOf(F) + GH * 0.38;
const backTop = BEAM_Y - 6;

function drawHoses(g: CanvasRenderingContext2D, F: number, R: () => number) {
  const capTop = F - 352;
  const hose = (x0: number, x1: number, bulge: number, w: number, col: string) => {
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x0, capTop + 4);
    g.bezierCurveTo(x0 + bulge, capTop - 60, x1 + bulge * 0.6, BEAM_Y + 60, x1, BEAM_Y);
    g.strokeStyle = '#050a08';
    g.lineWidth = w + 3;
    g.stroke();
    g.strokeStyle = col;
    g.lineWidth = w;
    g.stroke();
    g.strokeStyle = 'rgba(160,255,140,0.14)';
    g.lineWidth = 1.2;
    g.stroke();
  };
  // ribbed feeding hoses (green nutrient) + a black cable bundle sagging to the side
  hose(-34, -70, -46, 9, '#1b3a24');
  hose(30, 64, 40, 11, '#22301f');
  hose(4, 10, 8, 5, '#3a2a1a');
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    const ox = 50 + i * 9;
    g.moveTo(ox, capTop + 6);
    g.quadraticCurveTo(ox + 70 + i * 10, capTop - 40 + i * 14, ox + 40, BEAM_Y);
    g.strokeStyle = i === 1 ? '#0b0f12' : '#11161a';
    g.lineWidth = 2.4;
    g.stroke();
  }
  // clamps on the beam
  g.fillStyle = '#1a2422';
  g.fillRect(-84, BEAM_Y - 4, 30, 12);
  g.fillRect(52, BEAM_Y - 4, 30, 12);
  g.fillStyle = 'rgba(160,255,140,0.35)';
  g.fillRect(-76, BEAM_Y + 2, 4, 3);
  g.fillRect(60, BEAM_Y + 2, 4, 3);
  // hose rib rings
  for (let k = 0; k < 8; k++) {
    const t = (k + 1) / 9;
    const y = capTop - (capTop - BEAM_Y) * t;
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.fillRect(-36 - 34 * t - 6 + (R() - 0.5) * 2, y, 12, 2);
  }
}

function drawCaps(g: CanvasRenderingContext2D, F: number, cracked: boolean) {
  const gy = gyOf(F);
  const gb = gbOf(F);
  // top cap housing
  g.fillStyle = '#0d1512';
  g.beginPath();
  g.moveTo(-GW / 2 - 14, gy + 4);
  g.lineTo(-GW / 2 - 8, F - 352);
  g.lineTo(GW / 2 + 8, F - 352);
  g.lineTo(GW / 2 + 14, gy + 4);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(120,200,110,0.28)';
  g.lineWidth = 1.2;
  g.stroke();
  g.fillStyle = '#18231d';
  g.fillRect(-GW / 2 - 16, gy - 4, GW + 32, 9);
  for (let i = -3; i <= 3; i++) {
    g.fillStyle = '#060a08';
    g.fillRect(i * 14 - 4, F - 344, 8, 14);
  }
  // lamp housing
  g.fillStyle = '#1d2a22';
  g.fillRect(-16, F - 362, 32, 12);
  // bottom cap
  g.fillStyle = '#0f1814';
  g.fillRect(-GW / 2 - 15, gb - 4, GW + 30, 26);
  g.fillStyle = '#18231d';
  g.fillRect(-GW / 2 - 17, gb - 6, GW + 34, 6);
  g.fillStyle = 'rgba(160,255,140,0.18)';
  g.fillRect(-GW / 2 - 15, gb, GW + 30, 1);
  // pedestal down to the deck (the pod no longer floats)
  g.fillStyle = '#0a110e';
  g.beginPath();
  g.moveTo(-GW / 2 - 10, F - 30);
  g.lineTo(GW / 2 + 10, F - 30);
  g.lineTo(GW / 2 + 30, F + 2);
  g.lineTo(-GW / 2 - 30, F + 2);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(120,200,110,0.22)';
  g.lineWidth = 1;
  g.stroke();
  for (let s = -GW / 2 - 20; s < GW / 2 + 20; s += 16) {
    g.fillStyle = 'rgba(214,160,40,0.35)';
    g.beginPath();
    g.moveTo(s, F - 12);
    g.lineTo(s + 8, F - 12);
    g.lineTo(s + 4, F - 4);
    g.lineTo(s - 4, F - 4);
    g.closePath();
    g.fill();
  }
  // status diodes (one dead red on the cracked pod)
  for (let i = 0; i < 5; i++) {
    g.fillStyle = cracked && i > 1 ? 'rgba(255,40,40,0.8)' : 'rgba(150,255,110,0.7)';
    g.fillRect(-28 + i * 14, gb + 8, 6, 3);
  }
}

function drawLiquid(g: CanvasRenderingContext2D, F: number, cracked: boolean, R: () => number) {
  const gy = gyOf(F);
  const gb = gbOf(F);
  const top = cracked ? levelCracked(F) : gy;
  // empty, grimy upper glass in the drained pod
  if (cracked) {
    g.fillStyle = 'rgba(8,16,12,0.72)';
    g.fillRect(-GW / 2, gy, GW, top - gy);
    for (let i = 0; i < 14; i++) {
      const x = -GW / 2 + 4 + R() * (GW - 8);
      g.fillStyle = 'rgba(90,140,60,0.22)';
      g.fillRect(x, gy + R() * 20, 1.5, (top - gy) * (0.3 + R() * 0.7));
    }
  }
  g.fillStyle = lin(g, 0, top, 0, gb, [
    [0, 'rgba(48,96,34,0.9)'],
    [0.45, 'rgba(24,60,22,0.94)'],
    [1, 'rgba(7,24,9,0.98)'],
  ]);
  g.fillRect(-GW / 2, top, GW, gb - top);
  // cylinder shading: dark edges, a dull light column
  g.fillStyle = lin(g, -GW / 2, 0, GW / 2, 0, [
    [0, 'rgba(0,0,0,0.55)'],
    [0.28, 'rgba(0,0,0,0)'],
    [0.55, 'rgba(150,220,90,0.06)'],
    [0.8, 'rgba(0,0,0,0.1)'],
    [1, 'rgba(0,0,0,0.6)'],
  ]);
  g.fillRect(-GW / 2, top, GW, gb - top);
  // suspended particulate / murk
  for (let i = 0; i < 140; i++) {
    g.fillStyle = `rgba(${150 + R() * 60 | 0},${190 + R() * 50 | 0},${90 + R() * 40 | 0},${0.06 + R() * 0.16})`;
    const r = 0.6 + R() * 1.6;
    g.fillRect(-GW / 2 + R() * GW, top + R() * (gb - top), r, r);
  }
  // sediment at the bottom
  g.fillStyle = 'rgba(30,24,10,0.55)';
  g.fillRect(-GW / 2, gb - 14, GW, 14);
}

function bakeBack(F: number, cracked: boolean): Spr {
  const H = F + 4 - backTop;
  return mk(SW, H, (g) => {
    g.translate(SW / 2, -backTop);
    const R = rng(cracked ? 771 : 313);
    drawHoses(g, F, R);
    drawLiquid(g, F, cracked, R);
    drawCaps(g, F, cracked);
  });
}

function bakeFront(F: number, cracked: boolean): Spr {
  const gy = gyOf(F);
  const gb = gbOf(F);
  const H = gb - gy + 8;
  return mk(GW + 8, H, (g) => {
    g.translate(GW / 2 + 4, -gy + 4);
    const R = rng(cracked ? 4242 : 1717);
    const top = cracked ? levelCracked(F) : gy;
    // murk haze over the specimen (pushes it into the liquid)
    g.fillStyle = lin(g, 0, top, 0, gb, [
      [0, 'rgba(50,100,36,0.16)'],
      [1, 'rgba(10,30,12,0.3)'],
    ]);
    g.fillRect(-GW / 2, top, GW, gb - top);
    // glass: frame struts + reflections
    g.fillStyle = 'rgba(14,22,18,0.9)';
    g.fillRect(-GW / 2 - 3, gy, 6, gb - gy);
    g.fillRect(GW / 2 - 3, gy, 6, gb - gy);
    g.fillStyle = 'rgba(200,255,200,0.08)';
    g.fillRect(-GW / 2 + 12, gy + 6, 9, gb - gy - 12);
    g.fillStyle = 'rgba(220,255,220,0.16)';
    g.fillRect(-GW / 2 + 16, gy + 10, 2, gb - gy - 20);
    g.fillStyle = 'rgba(200,255,200,0.05)';
    g.fillRect(GW / 2 - 26, gy + 6, 5, gb - gy - 12);
    // condensation beads on the outside of the glass
    for (let i = 0; i < 70; i++) {
      const x = -GW / 2 + 4 + R() * (GW - 8);
      const y = gy + 4 + Math.pow(R(), 0.7) * (gb - gy - 8);
      const r = 0.5 + R() * 1.3;
      g.fillStyle = 'rgba(210,255,210,0.22)';
      g.fillRect(x, y, r, r * 1.4);
    }
    if (cracked) {
      const cx = CRACK_X;
      const cy = gy + GH * CRACK_DY;
      g.strokeStyle = 'rgba(230,255,230,0.75)';
      g.lineWidth = 1.1;
      for (let k = 0; k < 9; k++) {
        let a = (k / 9) * Math.PI * 2 + R() * 0.5;
        let x = cx;
        let y = cy;
        g.beginPath();
        g.moveTo(x, y);
        const len = 18 + R() * 46;
        for (let s = 0; s < 5; s++) {
          a += (R() - 0.5) * 0.7;
          x += Math.cos(a) * len / 5;
          y += Math.sin(a) * len / 5;
          x = Math.max(-GW / 2 + 3, Math.min(GW / 2 - 3, x));
          g.lineTo(x, y);
        }
        g.stroke();
      }
      g.strokeStyle = 'rgba(230,255,230,0.35)';
      g.beginPath();
      g.arc(cx, cy, 12, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#050a06';
      g.beginPath();
      g.moveTo(cx - 5, cy - 3);
      g.lineTo(cx + 2, cy - 6);
      g.lineTo(cx + 6, cy + 1);
      g.lineTo(cx, cy + 5);
      g.lineTo(cx - 6, cy + 3);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(150,255,110,0.8)';
      g.stroke();
      // tide line where the liquid used to be
      g.fillStyle = 'rgba(120,170,60,0.4)';
      g.fillRect(-GW / 2 + 2, gy + 14, GW - 4, 2);
    }
  });
}

function bakeCaustic(): Spr {
  const R = rng(2026);
  const tile = mk(GW, GH, (g) => {
    g.lineCap = 'round';
    const curves: number[][] = [];
    for (let i = 0; i < 26; i++) {
      const y0 = R() * GH;
      curves.push([y0, (R() - 0.5) * 40, (R() - 0.5) * 40, (R() - 0.5) * 30]);
    }
    for (const pass of [
      [5, 'rgba(170,255,130,0.08)'],
      [1.4, 'rgba(200,255,160,0.45)'],
    ] as [number, string][]) {
      g.lineWidth = pass[0];
      g.strokeStyle = pass[1];
      for (const [y0, a, b, d] of curves) {
        for (const off of [-GH, 0, GH]) {
          g.beginPath();
          g.moveTo(-4, y0 + off);
          g.bezierCurveTo(GW * 0.3, y0 + a + off, GW * 0.7, y0 + b + off, GW + 4, y0 + d + off);
          g.stroke();
        }
      }
    }
  });
  return mk(GW, GH * 2, (g) => {
    g.drawImage(tile, 0, 0, GW, GH);
    g.drawImage(tile, 0, GH, GW, GH);
  });
}

const FLESH = 'rgba(2,8,4,0.97)';
const RIM = 'rgba(170,255,130,0.42)';
function bakeBody(): Spr {
  // 80 x 190, neck at (40, 6)
  return mk(80, 190, (g) => {
    g.translate(40, 0);
    g.fillStyle = FLESH;
    g.strokeStyle = RIM;
    g.lineWidth = 1;
    // neck + torso
    g.beginPath();
    g.moveTo(-4, 0);
    g.lineTo(4, 0);
    g.quadraticCurveTo(6, 12, 17, 18);
    g.quadraticCurveTo(14, 50, 9, 76);
    g.quadraticCurveTo(14, 90, 12, 100);
    g.lineTo(-12, 100);
    g.quadraticCurveTo(-14, 90, -9, 76);
    g.quadraticCurveTo(-14, 50, -17, 18);
    g.quadraticCurveTo(-6, 12, -4, 0);
    g.closePath();
    g.fill();
    g.stroke();
    // ribs
    g.strokeStyle = 'rgba(120,200,100,0.16)';
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.moveTo(-11 + i * 0.6, 28 + i * 8);
      g.quadraticCurveTo(0, 33 + i * 8, 11 - i * 0.6, 28 + i * 8);
      g.stroke();
    }
    // long dangling arms with three long fingers
    const arm = (sx: number) => {
      g.strokeStyle = FLESH;
      g.lineCap = 'round';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(16 * sx, 20);
      g.quadraticCurveTo(26 * sx, 70, 22 * sx, 118);
      g.stroke();
      g.lineWidth = 1.6;
      for (let f = -1; f <= 1; f++) {
        g.beginPath();
        g.moveTo(22 * sx, 116);
        g.quadraticCurveTo((22 + f * 4) * sx, 132, (20 + f * 7) * sx, 146 + Math.abs(f) * -4);
        g.stroke();
      }
      g.strokeStyle = RIM;
      g.lineWidth = 0.8;
      g.beginPath();
      g.moveTo(18 * sx, 22);
      g.quadraticCurveTo(28 * sx, 70, 24 * sx, 116);
      g.stroke();
    };
    arm(-1);
    arm(1);
    // folded legs (floating fetal pose)
    const leg = (sx: number) => {
      g.strokeStyle = FLESH;
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(7 * sx, 98);
      g.lineTo(16 * sx, 140);
      g.lineTo(8 * sx, 184);
      g.stroke();
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(8 * sx, 184);
      g.lineTo(20 * sx, 188);
      g.stroke();
    };
    leg(-1);
    leg(1);
    // umbilical tube from the spine
    g.strokeStyle = 'rgba(40,70,30,0.9)';
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(0, 60);
    g.quadraticCurveTo(-26, 120, -10, 190);
    g.stroke();
  });
}
function bakeHead(): Spr {
  // 64 x 64, head faces +x; pivot (neck) at (30, 60)
  return mk(64, 64, (g) => {
    g.fillStyle = FLESH;
    g.strokeStyle = RIM;
    g.lineWidth = 1;
    g.beginPath();
    // elongated cranium sweeping back, narrow chin forward
    g.moveTo(26, 62);
    g.quadraticCurveTo(6, 56, 3, 30);
    g.quadraticCurveTo(2, 4, 26, 2);
    g.quadraticCurveTo(50, 2, 54, 26);
    g.quadraticCurveTo(58, 42, 46, 54);
    g.quadraticCurveTo(40, 61, 34, 62);
    g.closePath();
    g.fill();
    g.stroke();
    // brow ridge + mouth slit
    g.strokeStyle = 'rgba(150,255,120,0.18)';
    g.beginPath();
    g.moveTo(30, 26);
    g.quadraticCurveTo(42, 22, 53, 28);
    g.stroke();
    g.beginPath();
    g.moveTo(38, 52);
    g.lineTo(47, 50);
    g.stroke();
  });
}
function bakeEyes(): Spr {
  // 30 x 14, two slanted almond eyes, centre (15, 7)
  return mk(30, 14, (g) => {
    const eye = (cx: number, rot: number) => {
      g.save();
      g.translate(cx, 7);
      g.rotate(rot);
      g.fillStyle = '#eaff74';
      g.beginPath();
      g.ellipse(0, 0, 6, 2.6, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#1a2400';
      g.fillRect(-0.7, -2.4, 1.4, 4.8); // slit pupil
      g.restore();
    };
    eye(8, 0.35);
    eye(22, -0.35);
  });
}

function bakeAll(F: number): PodSprites {
  const glowSpr = (r: number, stops: [number, string][]) => mk(r * 2, r * 2, (g) => radial(g, r, r, r, stops));
  return {
    F,
    back: bakeBack(F, false),
    backCracked: bakeBack(F, true),
    front: bakeFront(F, false),
    frontCracked: bakeFront(F, true),
    caustic: bakeCaustic(),
    body: bakeBody(),
    head: bakeHead(),
    eyes: bakeEyes(),
    eyeHalo: glowSpr(26, [
      [0, 'rgba(220,255,90,0.75)'],
      [0.3, 'rgba(180,255,60,0.25)'],
      [1, 'rgba(120,255,40,0)'],
    ]),
    bubble: mk(7, 7, (g) => {
      g.strokeStyle = 'rgba(210,255,190,0.7)';
      g.lineWidth = 1;
      g.beginPath();
      g.arc(3.5, 3.5, 2.6, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = 'rgba(240,255,240,0.8)';
      g.fillRect(2, 2, 1.2, 1.2);
    }),
    bubbleS: mk(4, 4, (g) => {
      g.fillStyle = 'rgba(210,255,190,0.55)';
      g.beginPath();
      g.arc(2, 2, 1.3, 0, Math.PI * 2);
      g.fill();
    }),
    drip: mk(4, 9, (g) => {
      g.fillStyle = 'rgba(200,255,200,0.55)';
      g.beginPath();
      g.moveTo(2, 0);
      g.quadraticCurveTo(4, 6, 2, 9);
      g.quadraticCurveTo(0, 6, 2, 0);
      g.fill();
    }),
    sick: glowSpr(230, [
      [0, 'rgba(100,180,45,0.26)'],
      [0.4, 'rgba(70,150,30,0.12)'],
      [1, 'rgba(40,90,20,0)'],
    ]),
    lamp: mk(140, 200, (g) => {
      g.fillStyle = lin(g, 0, 0, 0, 200, [
        [0, 'rgba(190,255,120,0.55)'],
        [1, 'rgba(120,220,60,0)'],
      ]);
      g.beginPath();
      g.moveTo(58, 0);
      g.lineTo(82, 0);
      g.lineTo(140, 200);
      g.lineTo(0, 200);
      g.closePath();
      g.fill();
      radial(g, 70, 4, 22, [
        [0, 'rgba(230,255,180,0.9)'],
        [1, 'rgba(160,255,90,0)'],
      ]);
    }),
    strobe: glowSpr(150, [
      [0, 'rgba(255,40,30,0.5)'],
      [0.35, 'rgba(255,20,20,0.16)'],
      [1, 'rgba(255,0,0,0)'],
    ]),
    strobeCore: glowSpr(10, [
      [0, 'rgba(255,220,210,1)'],
      [0.5, 'rgba(255,60,40,0.8)'],
      [1, 'rgba(255,0,0,0)'],
    ]),
    stream: mk(8, 120, (g) => {
      const R = rng(55);
      g.fillStyle = 'rgba(120,200,60,0.35)';
      g.fillRect(2, 0, 4, 120);
      for (let i = 0; i < 22; i++) {
        g.fillStyle = 'rgba(210,255,170,0.55)';
        g.fillRect(2 + R() * 3, R() * 120, 1.2, 4 + R() * 10);
      }
    }),
    puddle: mk(300, 16, (g) => {
      g.fillStyle = 'rgba(60,130,30,0.55)';
      g.beginPath();
      g.ellipse(150, 6, 148, 5.5, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(90,170,40,0.55)';
      g.beginPath();
      g.ellipse(120, 5, 96, 3.6, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(220,255,190,0.4)';
      g.fillRect(70, 3, 90, 1);
      g.fillStyle = 'rgba(60,130,30,0.35)';
      g.beginPath();
      g.ellipse(150, 10, 150, 4, 0, 0, Math.PI * 2);
      g.fill();
    }),
    ripple: mk(40, 10, (g) => {
      g.strokeStyle = 'rgba(210,255,180,0.8)';
      g.lineWidth = 1;
      g.beginPath();
      g.ellipse(20, 5, 18, 3.5, 0, 0, Math.PI * 2);
      g.stroke();
    }),
  };
}

// ---------- per-pod animation state ----------
interface PodState {
  hf: number; // head facing (-1..1), drawn as head scaleX
  eye: number; // eye openness 0..1
  last: number;
}
const state = new Map<number, PodState>();
let watchX = -1e9;
let watchY = -1e9;
/** Renderer feeds the hunter's position so the specimens can turn their heads and open their eyes. */
export function setAlienPodWatcher(x: number, y: number): void {
  watchX = x;
  watchY = y;
}
export let alienPodBakeMs = 0;

function sprites(F: number): PodSprites {
  if (!S || S.F !== F) {
    const t0 = performance.now();
    S = bakeAll(F);
    alienPodBakeMs = performance.now() - t0;
  }
  return S;
}

function blit(ctx: CanvasRenderingContext2D, img: Spr, x: number, y: number) {
  ctx.drawImage(img, x, y, img.width / BAKE, img.height / BAKE);
}

/** Draws one creepy stasis pod at world (mx, floor F). Called from the room-3 bio-lab bays. */
export function drawCreepyPod(ctx: CanvasRenderingContext2D, mx: number, F: number, idx: number, cracked: boolean, time: number): void {
  // cull off-screen pods (world -> device x through the current transform)
  const m = ctx.getTransform();
  const sx = m.a * mx + m.e;
  const cw = ctx.canvas.width;
  if (sx < -260 * m.a || sx > cw + 260 * m.a) return;
  const sp = sprites(F);
  const t = time;
  const ph = idx * 1.73 + 0.4;
  const gy = gyOf(F);
  const gb = gbOf(F);
  const level = cracked ? levelCracked(F) : gy;
  let st = state.get(idx);
  if (!st) {
    st = { hf: idx % 2 ? 1 : -1, eye: 0, last: t };
    state.set(idx, st);
  }
  const dt = Math.max(0, Math.min(0.1, t - st.last));
  st.last = t;

  // lamp flicker (shared with the sickly glow), dead-flicker bursts
  const fk = hash(Math.floor(t * 11) + idx * 31);
  const burst = hash(Math.floor(t * 0.7) + idx * 7) < 0.25;
  const lampA = burst && fk < 0.45 ? 0.08 : 0.72 + 0.28 * hash(Math.floor(t * 23) + idx);

  ctx.save();
  // dim sickly glow behind the pod
  ctx.globalAlpha = 0.55 + 0.35 * lampA;
  blit(ctx, sp.sick, mx - 230, (gy + gb) / 2 - 230);
  ctx.globalAlpha = 1;
  blit(ctx, cracked ? sp.backCracked : sp.back, mx - SW / 2, backTop);

  // ---- specimen ----
  const near = Math.abs(watchX - mx) < 320 && Math.abs(watchY - F) < 460;
  const idleLook = Math.sin(t * 0.17 + ph * 3) > 0 ? 1 : -1;
  const target = near ? (watchX > mx ? 1 : -1) : idleLook;
  st.hf += (target - st.hf) * Math.min(1, dt * (near ? 2.6 : 1.2));
  const period = cracked ? 4.2 : 8.5 + (idx % 3) * 1.7;
  const randOpen = ((t + ph * 5) % period) / period < (cracked ? 0.32 : 0.12) ? 1 : 0;
  const eyeT = near ? 1 : randOpen;
  st.eye += (eyeT - st.eye) * Math.min(1, dt * (eyeT > st.eye ? 3.5 : 1.6));
  const blinkC = (t + ph) % 3.9;
  const blink = blinkC < 0.14 ? 0.08 : 1;

  const twP = cracked ? 2.9 : 6.3 + (idx % 2) * 1.9;
  const twC = (t + ph * 2) % twP;
  const tw = twC < 0.38 ? Math.sin(t * 62) * (1 - twC / 0.38) * (cracked ? 4.5 : 3) : 0;
  const driftY = Math.sin(t * 0.33 + ph) * 9;
  const driftX = Math.sin(t * 0.21 + ph * 1.3) * 6 + tw;
  const baseNeckY = cracked ? gb - 168 : gy + 56;
  const nx = mx + driftX + (cracked ? 14 : 0);
  const ny = baseNeckY + (cracked ? driftY * 0.25 : driftY);
  const bodyRot = (cracked ? 0.26 : 0) + Math.sin(t * 0.29 + ph) * 0.05 + tw * 0.02;

  // feeding tube from the cap into the skull (stretches as it drifts)
  ctx.fillStyle = 'rgba(24,46,20,0.9)';
  const tubeBot = ny - 52;
  if (!cracked && tubeBot > gy) ctx.fillRect(nx - 2, gy, 4, tubeBot - gy);

  ctx.save();
  ctx.translate(nx, ny);
  ctx.rotate(bodyRot);
  ctx.drawImage(sp.body, -40, 0, 80, 190);
  // head on the neck: turn = horizontal squash, plus a loll / twitch tilt
  const loll = (cracked ? 0.5 : 0) + Math.sin(t * 0.41 + ph) * 0.08 + tw * 0.06;
  ctx.translate(0, 4);
  ctx.rotate(loll * (st.hf >= 0 ? 1 : -1) * 0.6);
  ctx.scale(st.hf, 1);
  ctx.drawImage(sp.head, -30, -60, 64, 64);
  ctx.restore();

  // murk + glass in front of the specimen
  blit(ctx, cracked ? sp.frontCracked : sp.front, mx - GW / 2 - 4, gy - 4);

  // caustic light rippling over the liquid (2 scrolling passes, additive)
  ctx.globalCompositeOperation = 'lighter';
  const visH = gb - level;
  const sy1 = (t * 14 + idx * 37) % GH;
  const sy2 = (GH - ((t * 9 + idx * 53) % GH)) % GH;
  ctx.globalAlpha = 0.11 * (0.6 + 0.4 * lampA);
  ctx.drawImage(sp.caustic, 0, sy1 * BAKE, GW * BAKE, visH * BAKE, mx - GW / 2, level, GW, visH);
  ctx.globalAlpha = 0.07 * (0.6 + 0.4 * lampA);
  ctx.drawImage(sp.caustic, 0, sy2 * BAKE, GW * BAKE, visH * BAKE, mx + GW / 2, level, -GW, visH);

  // glowing eyes (only when the face points out of the glass)
  const eo = st.eye * blink;
  if (eo > 0.04 && Math.abs(st.hf) > 0.3) {
    const hx = nx + Math.sin(bodyRot) * 4 + st.hf * 12;
    const hy = ny - 30 + Math.cos(bodyRot) * 4 + (cracked ? 8 : 0);
    ctx.globalAlpha = Math.min(1, eo) * (0.55 + 0.45 * Math.sin(t * 5 + ph) * 0.5 + 0.2);
    ctx.drawImage(sp.eyeHalo, hx - 26, hy - 26, 52, 52);
    ctx.globalAlpha = Math.min(1, eo * 1.3);
    ctx.drawImage(sp.eyes, hx - 15 * Math.abs(st.hf), hy - 7 * eo, 30 * Math.abs(st.hf), 14 * eo);
  }

  // pod lamp down-cone
  ctx.globalAlpha = 0.34 * lampA;
  blit(ctx, sp.lamp, mx - 70, F - 352);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;

  // rising bubbles + a breath burst from the mouth
  for (let i = 0; i < 8; i++) {
    const spd = 16 + hash(i + idx * 13) * 26;
    const lane = -GW / 2 + 12 + hash(i * 7 + idx) * (GW - 24);
    const y = gb - 8 - ((t * spd + hash(i * 3 + idx) * 400) % (gb - level - 14));
    const x = mx + lane + Math.sin(t * 2.2 + i) * 3;
    blit(ctx, i % 3 === 0 ? sp.bubble : sp.bubbleS, x, y);
  }
  const brC = (t + ph * 3) % 5.2;
  if (brC < 2.2) {
    for (let k = 0; k < 4; k++) {
      const yy = ny - 18 - brC * 70 - k * 9;
      if (yy < level + 4) continue;
      blit(ctx, k % 2 ? sp.bubbleS : sp.bubble, nx + st.hf * 14 + Math.sin(t * 6 + k) * 2.5, yy);
    }
  }
  // drained-pod liquid surface wobble
  if (cracked) {
    ctx.fillStyle = 'rgba(190,255,140,0.5)';
    ctx.fillRect(mx - GW / 2 + 3, level + Math.sin(t * 2.6) * 1.2, GW - 6, 1.6);
  }

  // condensation drips sliding down the glass
  for (let i = 0; i < 3; i++) {
    const per = 6 + i * 1.7 + (idx % 3);
    const p = ((t + hash(i + idx * 5) * per) % per) / per;
    const y = gy + 8 + Math.pow(p, 1.7) * (GH - 20);
    ctx.globalAlpha = 0.7 * (1 - p * 0.4);
    blit(ctx, sp.drip, mx - 44 + i * 36 + hash(i * 9 + idx) * 10, y);
  }
  // drips falling from the hose clamp onto the cap
  {
    const per = 1.6 + (idx % 2) * 0.5;
    const tt = (t + ph) % per;
    const y = BEAM_Y + 6 + 0.5 * 900 * tt * tt;
    if (y < F - 354) {
      ctx.globalAlpha = 0.8;
      blit(ctx, sp.drip, mx - 70, y);
    }
  }
  ctx.globalAlpha = 1;

  // red alarm strobe on the breached pod and on every third pod
  if (cracked || idx % 3 === 2) {
    const sC = (t * 1.3 + ph) % 1;
    const on = sC < 0.16 || (cracked && sC > 0.3 && sC < 0.4);
    ctx.globalCompositeOperation = 'lighter';
    if (on) {
      ctx.globalAlpha = cracked ? 0.85 : 0.55;
      blit(ctx, sp.strobe, mx + 40 - 150, F - 362 - 150);
    }
    ctx.globalAlpha = on ? 1 : 0.35;
    blit(ctx, sp.strobeCore, mx + 40 - 10, F - 366 - 10);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  }

  // the leak: a stream from the crack down the glass, spilling off the base onto the deck
  if (cracked) {
    const cx = mx + CRACK_X + 2;
    const cy = gy + GH * CRACK_DY + 4;
    const sc = ((t * 140) % 120) * BAKE;
    const seg1 = gb - cy;
    ctx.drawImage(sp.stream, 0, sc, 8 * BAKE, Math.min(120, seg1) * BAKE, cx - 3, cy, 6, seg1);
    const ex = mx + GW / 2 + 18;
    const seg2 = F - (gb + 20);
    ctx.drawImage(sp.stream, 0, (sc + 40) % (120 * BAKE), 8 * BAKE, seg2 * BAKE, ex - 4, gb + 20, 8, seg2);
    ctx.fillStyle = 'rgba(120,200,60,0.55)';
    ctx.fillRect(cx - 2, gb - 2, ex - cx + 2, 3); // sheet running over the bottom cap
    // spurting droplets
    for (let k = 0; k < 4; k++) {
      const per = 0.85;
      const tt = (t + k * 0.21) % per;
      const x = cx + 4 + tt * (55 + k * 12);
      const y = cy + tt * 10 + 0.5 * 760 * tt * tt;
      if (y < F - 2) blit(ctx, sp.drip, x, y);
    }
  }
  ctx.restore();
}

/** After the tiles: the breached pod's puddle on the deck, with ripples where the leak lands. */
export function drawCreepyPodFloor(ctx: CanvasRenderingContext2D, mx: number, F: number, time: number): void {
  const m = ctx.getTransform();
  const sx = m.a * mx + m.e;
  if (sx < -320 * m.a || sx > ctx.canvas.width + 320 * m.a) return;
  const sp = sprites(F);
  const ex = mx + GW / 2 + 18;
  ctx.save();
  ctx.globalAlpha = 0.9;
  blit(ctx, sp.puddle, ex - 120, F - 4);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = 0.18;
  ctx.drawImage(sp.sick, ex - 150, F - 40, 300, 80);
  for (let k = 0; k < 3; k++) {
    const p = ((time * 0.9 + k / 3) % 1);
    const w = 10 + p * 70;
    ctx.globalAlpha = (1 - p) * 0.7;
    ctx.drawImage(sp.ripple, ex - w / 2, F + 1 - w * 0.06, w, w * 0.18);
  }
  ctx.restore();
}

/** Room-3 bays that hold a pod (matches the bay loop in alienShipBg.ts drawAlienArchitecture). */
export const CRACKED_POD_INDEX = 3;
export function podBayCenters(worldW: number): number[] {
  const out: number[] = [];
  for (let x = 80; x < worldW - 80; x += 380) if (x >= 1850) out.push(x + 380 * 0.52);
  return out;
}

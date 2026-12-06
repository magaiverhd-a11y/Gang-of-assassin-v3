import { StageDef } from './types';

const modules = import.meta.glob('../../public/secret-goblin-fortress/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const images = new Map<string, HTMLImageElement>();
for (const [path, url] of Object.entries(modules)) {
  const file = path.split('/').pop() ?? '';
  const img = new Image();
  img.src = url;
  images.set(file, img);
}

/** Room order matches layouts/_index.json. */
const ROOM_FILES = [
  'S-forest-cabin.webp',
  'D-forest-approach.webp',
  'A-outer-camp.webp',
  'B-inner-yard.webp',
  'F-market.webp',
  'G-slave-pens.webp',
  'H-forge.webp',
  'I-kennels.webp',
  'K-barracks.webp',
  'U-armory.webp',
  'J-ritual-grove.webp',
  'W-gate-tower.webp',
  'E-wall-walk.webp',
  'X-mess-hall.webp',
  'Y-watchtower.webp',
  'M-cage-hall.webp',
  'N-cage-upper.webp',
  'CQ-chieftain-quarters.webp',
  'RT-rooftops.webp',
  'R-mine-tunnels.webp',
  'Q-bone-shrine.webp',
  'C-warrens.webp',
  'O-root-tunnel.webp',
  'P-cistern.webp',
  'Z-flooded-sewer.webp',
  'T-spider-lair.webp',
  'L-great-hall.webp',
  'V-treasury-vault.webp',
];

function drawMarker(
  ctx: CanvasRenderingContext2D,
  marker: NonNullable<StageDef['sceneMarkers']>[number]
): void {
  const { kind, x, y, w, h } = marker;
  ctx.save();
  ctx.translate(x, y);
  if (kind === 'father') {
    ctx.fillStyle = '#3f2a1c';
    ctx.fillRect(-w / 2, -h, w, h - 10);
    ctx.fillStyle = '#d6c4a8';
    ctx.beginPath();
    ctx.arc(0, -h + 8, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c140e';
    ctx.fillRect(-w / 2 - 2, -h - 4, w + 4, 10);
  } else if (kind === 'lock') {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.85)';
    ctx.lineWidth = 3;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 10, -h);
      ctx.lineTo(i * 10, -8);
      ctx.stroke();
    }
    ctx.strokeRect(-16, -h, 32, 14);
  } else if (kind === 'lever') {
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -22);
    ctx.lineTo(14, -30);
    ctx.stroke();
  } else if (kind === 'key') {
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -16, 6, 0, Math.PI * 2);
    ctx.moveTo(6, -16);
    ctx.lineTo(16, -16);
    ctx.moveTo(12, -16);
    ctx.lineTo(12, -12);
    ctx.stroke();
  } else if (kind === 'book') {
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(-8, -18, 16, 12);
  } else if (kind === 'brazier') {
    ctx.fillStyle = '#44403c';
    ctx.fillRect(-8, -8, 16, 8);
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(-6, -8);
    ctx.lineTo(0, -20);
    ctx.lineTo(6, -8);
    ctx.fill();
  } else if (kind === 'panel') {
    ctx.strokeStyle = 'rgba(120, 90, 60, 0.7)';
    ctx.strokeRect(-w / 2, 0, w, h);
  }
  ctx.restore();
}

/** Painted room in world space, plus climb rungs and non-interactive markers. */
export function drawSecretGoblinRoom(ctx: CanvasRenderingContext2D, stage: StageDef): void {
  const file = ROOM_FILES[(stage.roomNumber ?? 1) - 1];
  const img = file ? images.get(file) : undefined;
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, 0, 0, stage.worldWidth, stage.worldHeight);
  } else {
    ctx.fillStyle = '#1a120c';
    ctx.fillRect(0, 0, stage.worldWidth, stage.worldHeight);
  }

  ctx.save();
  for (const vol of stage.climbVolumes ?? []) {
    ctx.strokeStyle = 'rgba(74, 46, 24, 0.9)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(vol.x + 8, vol.y);
    ctx.lineTo(vol.x + 8, vol.y + vol.h);
    ctx.moveTo(vol.x + vol.w - 8, vol.y);
    ctx.lineTo(vol.x + vol.w - 8, vol.y + vol.h);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(146, 96, 48, 0.9)';
    ctx.lineWidth = 4;
    for (let y = vol.y + 18; y < vol.y + vol.h - 6; y += 28) {
      ctx.beginPath();
      ctx.moveTo(vol.x + 8, y);
      ctx.lineTo(vol.x + vol.w - 8, y);
      ctx.stroke();
    }
  }
  for (const marker of stage.sceneMarkers ?? []) {
    drawMarker(ctx, marker);
  }
  ctx.restore();
}

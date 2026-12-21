import { Template } from './templates';

const W = 720, H = 1280;

// Deterministic pseudo-random from seed, stable across frames.
function rand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  tpl: Template,
  time: number,
  video?: HTMLVideoElement | null,
  image?: HTMLImageElement | null,
): void {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, tpl.bg[0]);
  grad.addColorStop(1, tpl.bg[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  switch (tpl.kind) {
    case 'video': {
      if (video && video.readyState >= 2 && video.videoWidth > 0) {
        const scale = Math.max(W / video.videoWidth, H / video.videoHeight);
        const w = video.videoWidth * scale, h = video.videoHeight * scale;
        ctx.drawImage(video, (W - w) / 2, (H - h) / 2, w, h);
      }
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(0, 0, W, H);
      break;
    }
    case 'image': {
      if (image && image.complete && image.naturalWidth > 0) {
        const scale = Math.max(W / image.naturalWidth, H / image.naturalHeight);
        const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
        const drift = Math.sin(time * 0.08) * 18;
        ctx.drawImage(image, (W - w) / 2 + drift, (H - h) / 2, w, h);
      }
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(0, 0, W, H);
      break;
    }
    case 'stars': {
      for (let i = 0; i < 160; i++) {
        const x = rand(i) * W, y = rand(i + 500) * H;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(time * 1.5 + i));
        ctx.globalAlpha = tw;
        ctx.fillStyle = i % 7 === 0 ? tpl.accent : '#ffffff';
        ctx.beginPath(); ctx.arc(x, y, 1 + rand(i + 900) * 2.2, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'rain': {
      ctx.strokeStyle = tpl.accent; ctx.lineWidth = 2; ctx.globalAlpha = 0.5;
      for (let i = 0; i < 110; i++) {
        const x = rand(i) * W;
        const y = (rand(i + 300) * H + time * (500 + rand(i + 700) * 500)) % H;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 34); ctx.stroke();
      }
      break;
    }
    case 'waves': {
      for (let layer = 0; layer < 4; layer++) {
        ctx.globalAlpha = 0.16 + layer * 0.1;
        ctx.fillStyle = tpl.accent;
        ctx.beginPath();
        const base = H * (0.55 + layer * 0.12);
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 16) {
          ctx.lineTo(x, base + Math.sin(x / 90 + time * (1 + layer * 0.4) + layer * 2) * 26);
        }
        ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      }
      break;
    }
    case 'aurora': {
      for (let band = 0; band < 3; band++) {
        ctx.globalAlpha = 0.2;
        ctx.fillStyle = band === 1 ? '#a78bfa' : tpl.accent;
        ctx.beginPath();
        const base = 180 + band * 130;
        ctx.moveTo(0, base);
        for (let x = 0; x <= W; x += 16) {
          ctx.lineTo(x, base + Math.sin(x / 140 + time * 0.7 + band * 2.1) * 70);
        }
        for (let x = W; x >= 0; x -= 16) {
          ctx.lineTo(x, base + 150 + Math.sin(x / 140 + time * 0.7 + band * 2.1) * 70);
        }
        ctx.closePath(); ctx.fill();
      }
      break;
    }
    case 'particles': {
      for (let i = 0; i < 90; i++) {
        const x = rand(i) * W + Math.sin(time + i) * 14;
        const y = H - ((rand(i + 400) * H + time * (26 + rand(i + 800) * 50)) % H);
        ctx.globalAlpha = 0.35 + 0.65 * rand(i + 100);
        ctx.fillStyle = tpl.accent;
        ctx.beginPath(); ctx.arc(x, y, 1.5 + rand(i + 200) * 3.5, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'geometric': {
      ctx.strokeStyle = tpl.accent; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.22;
      const size = 90;
      const offset = (time * 12) % size;
      for (let gx = -1; gx < W / size + 1; gx++) {
        for (let gy = -1; gy < H / size + 1; gy++) {
          const cx = gx * size + offset, cy = gy * size;
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-size / 3, -size / 3, (size * 2) / 3, (size * 2) / 3);
          ctx.restore();
          ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.stroke();
        }
      }
      break;
    }
    case 'rays': {
      ctx.translate(W / 2, -120);
      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.rotate((i / 12) * Math.PI * 2 + time * 0.05);
        ctx.globalAlpha = i % 2 ? 0.1 : 0.2;
        ctx.fillStyle = tpl.accent;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-46, H + 240); ctx.lineTo(46, H + 240);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      break;
    }
    case 'bubbles': {
      ctx.strokeStyle = tpl.accent; ctx.lineWidth = 2;
      for (let i = 0; i < 55; i++) {
        const x = rand(i) * W + Math.sin(time * 1.4 + i) * 12;
        const y = H - ((rand(i + 600) * H + time * (40 + rand(i + 100) * 70)) % H);
        ctx.globalAlpha = 0.3 + 0.5 * rand(i + 50);
        ctx.beginPath(); ctx.arc(x, y, 4 + rand(i + 250) * 15, 0, Math.PI * 2); ctx.stroke();
      }
      break;
    }
    default:
      break;
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

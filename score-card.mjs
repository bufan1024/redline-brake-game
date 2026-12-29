import { TrackScene } from './scene.mjs?v=card';
import { QrCode } from './assets/qrcodegen.mjs';

export const repository = 'github.com/bufan1024/redline-brake-game';

const paper = '#f7f6ec';
const orange = '#ff996f';
const mint = '#b6f2d0';
const muted = '#b4c4c0';
const ui = 'Barlow, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif';
const digits = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif';

// Draw whole modules directly at export resolution with a four-module quiet zone.
function drawCode(ctx, url) {
  const qr = QrCode.encodeText(url, QrCode.Ecc.MEDIUM);
  const step = Math.floor(220 / (qr.size + 8));
  const side = step * (qr.size + 8);
  ctx.save();
  ctx.resetTransform();
  ctx.translate(1012 - side, 1122 - Math.floor(side / 2));
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, side, side);
  ctx.fillStyle = '#0c1518';
  for (let y = 0; y < qr.size; y++) {
    for (let x = 0; x < qr.size; x++) {
      if (qr.getModule(x, y)) ctx.fillRect((x + 4) * step, (y + 4) * step, step, step);
    }
  }
  ctx.restore();
}

function drawTrack(scene) {
  // Reuse the game's landscape without capturing HUD elements or personal records.
  scene.drawSky(540, 470, 322, false);
  scene.drawTrack(540, 445, 322, 9, 0, true);
  const ctx = scene.ctx;
  const shade = ctx.createLinearGradient(0, 0, 0, 448);
  shade.addColorStop(0, 'rgba(6, 17, 24, .76)');
  shade.addColorStop(.44, 'rgba(12, 24, 32, .51)');
  shade.addColorStop(.66, 'rgba(12, 24, 32, .03)');
  shade.addColorStop(.79, 'rgba(12, 24, 32, .14)');
  shade.addColorStop(1, '#101b1e');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 540, 675);
}

function drawDial(ctx) {
  ctx.save();
  ctx.translate(270, 277);
  ctx.scale(1.12, 1);
  for (let i = -35; i <= 35; i++) {
    const angle = i * Math.PI / 84;
    const major = i % 5 === 0;
    ctx.save();
    ctx.rotate(angle);
    ctx.fillStyle = i > 23 ? orange : paper;
    ctx.globalAlpha = (major || i > 23) ? .82 : .38;
    ctx.fillRect(-1, -211, major ? 2.5 : 1.3, major ? 14 : 6);
    ctx.restore();
  }
  ctx.restore();
}

export async function renderScoreCard(result) {
  const canvas = document.createElement('canvas');
  const scene = new TrackScene(canvas, { width: 540, height: 675, dpr: 2 });
  const ctx = scene.ctx;

  function text(value, x, y, size, color, weight = 600, family = ui, align = 'left', maxWidth = 472) {
    ctx.font = weight + ' ' + size + 'px ' + family;
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y, maxWidth);
  }
  function rule(x, y, w, h = 1) {
    ctx.fillStyle = 'rgba(222, 236, 232, .22)';
    ctx.fillRect(x, y, w, h);
  }

  drawTrack(scene);
  drawDial(ctx);
  ctx.save();
  ctx.transform(1, 0, -.25, 1, 40, 27);
  ctx.fillStyle = orange;
  ctx.fillRect(0, 0, 6, 21);
  ctx.fillRect(10, 0, 6, 21);
  text('REDLINE', 24, 21, 26, paper, 800);
  ctx.restore();
  text('刹车大师', 506, 47, 18, paper, 700, ui, 'right');

  text('100 → 0 km/h', 270, 139, 21, paper, 600, ui, 'center');
  const digitSize = result.time.length > 5 ? 124 : 134;
  ctx.font = '800 ' + digitSize + 'px ' + digits;
  const width = Math.min(310, ctx.measureText(result.time).width);
  const start = (540 - width - 32) / 2;
  text(result.time, start, 255, digitSize, mint, 800, digits, 'left', width);
  text('s', start + width + 8, 251, 42, mint, 600, digits);

  // Telemetry sits below the road, separate from the challenge invitation.
  const metrics = [['反应时间', result.reaction, 's'], ['制动距离', result.distance, 'm'], ['峰值力度', result.force, 'N']];
  metrics.forEach(([label, value, unit], i) => {
    const x = 110 + i * 160;
    if (i) rule(x - 80, 429, 1, 57);
    text(label, x, 441, 15, muted, 500, ui, 'center');
    ctx.font = '700 36px ' + digits;
    const width = Math.min(105, ctx.measureText(value).width);
    text(value, x - 9, 481, 36, paper, 700, digits, 'center', width);
    text(unit, x - 3 + width / 2, 481, 17, muted);
  });
  rule(34, 501, 472);
  text('你能更快吗？', 34, 556, 34, paper, 800);
  text('扫码挑战我的成绩', 36, 593, 18, orange);
  ctx.fillStyle = orange;
  for (let i = 0; i < 3; i++) {
    const x = 319 + 15 * i;
    ctx.beginPath();
    ctx.moveTo(x, 548);
    ctx.lineTo(x + 9, 561);
    ctx.lineTo(x, 574);
    ctx.lineTo(x + 7, 574);
    ctx.lineTo(x + 16, 561);
    ctx.lineTo(x + 7, 548);
    ctx.fill();
  }
  drawCode(ctx, result.url);
  rule(34, 621, 472);
  text(repository, 34, 654, 18, paper, 600, ui, 'left', 372);
  text('★ Star ↗', 506, 654, 18, orange, 700, ui, 'right', 88);
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG export failed')), 'image/png');
  });
}

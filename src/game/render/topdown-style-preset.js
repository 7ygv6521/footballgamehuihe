// 足球战术教练 · 「俯视版本」（2D 俯视战术棋盘视角）永久渲染预设模块
// 用途：后续制作「双视角切换 / 独立俯视版本」时，100% 复用 runtime.js 比赛内核，
// 仅需将透视投影与小人绘制替换为本模块的俯视投影与圆章棋子渲染函数即可一键调出同款视觉风格。

export const TOPDOWN_STYLE = Object.freeze({
  pitchWidthWorld: 116.052631578947,
  pitchHeightWorld: 80.3636363636364,
  padding: { x: 28, y: 26 },
  palette: {
    turfBase: '#14532d',
    stripeEven: 'rgba(255,255,255,0.03)',
    stripeOdd: 'rgba(0,0,0,0.04)',
    lineStroke: 'rgba(255,255,255,0.45)',
    teamHomeFill: '#2563eb',
    teamAwayFill: '#e11d48',
    tokenBorder: '#ffffff',
    activeRunnerRing: '#fde047',
    trailHome: 'rgba(96,165,250,0.68)',
    trailAway: 'rgba(251,113,133,0.78)',
    ballFill: '#fef08a',
    ballStroke: '#1e293b',
    ballShadow: 'rgba(0,0,0,0.38)',
    pillBg: 'rgba(8,20,34,0.86)',
    hudBg: 'rgba(15,23,42,0.82)',
    hudText: '#e2e8f0',
  },
  metrics: {
    stripes: 10,
    centerCircleRatio: 0.14,
    penaltyBoxWidthRatio: 0.155,
    penaltyBoxHeightRatio: 0.52,
    tokenRadiusRatio: 8.2 / 640, // 基准 640x420 下半径 8.2px，按画布宽度等比放大
    activeRingRadiusRatio: 11.5 / 640,
    ballRadiusRatio: 5.2 / 640,
  },
});

export function projectTopDown(worldX, worldY, width, height, pad = TOPDOWN_STYLE.padding) {
  const pw = width - pad.x * 2;
  const ph = height - pad.y * 2;
  return {
    x: pad.x + (worldX / TOPDOWN_STYLE.pitchWidthWorld) * pw,
    y: pad.y + (worldY / TOPDOWN_STYLE.pitchHeightWorld) * ph,
    s: width / 640,
  };
}

export function unprojectTopDown(screenX, screenY, width, height, pad = TOPDOWN_STYLE.padding) {
  const pw = Math.max(1, width - pad.x * 2);
  const ph = Math.max(1, height - pad.y * 2);
  return {
    x: ((screenX - pad.x) / pw) * TOPDOWN_STYLE.pitchWidthWorld,
    y: ((screenY - pad.y) / ph) * TOPDOWN_STYLE.pitchHeightWorld,
  };
}

export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawTopDownPitch(ctx, width, height, pad = TOPDOWN_STYLE.padding) {
  const { palette, metrics } = TOPDOWN_STYLE;
  const pw = width - pad.x * 2;
  const ph = height - pad.y * 2;
  const scale = width / 640;

  ctx.fillStyle = palette.turfBase;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < metrics.stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? palette.stripeEven : palette.stripeOdd;
    ctx.fillRect(pad.x + (pw / metrics.stripes) * i, pad.y, pw / metrics.stripes, ph);
  }

  ctx.strokeStyle = palette.lineStroke;
  ctx.lineWidth = 1.4 * scale;
  ctx.strokeRect(pad.x, pad.y, pw, ph);

  ctx.beginPath();
  ctx.moveTo(width / 2, pad.y);
  ctx.lineTo(width / 2, pad.y + ph);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(width / 2, height / 2, ph * metrics.centerCircleRatio, 0, Math.PI * 2);
  ctx.stroke();

  const boxW = pw * metrics.penaltyBoxWidthRatio;
  const boxH = ph * metrics.penaltyBoxHeightRatio;
  ctx.strokeRect(pad.x, height / 2 - boxH / 2, boxW, boxH);
  ctx.strokeRect(pad.x + pw - boxW, height / 2 - boxH / 2, boxW, boxH);
}

export function drawTopDownTrail(ctx, worldPoints, side, width, height, pad = TOPDOWN_STYLE.padding) {
  if (!worldPoints || worldPoints.length < 2) return;
  const scale = width / 640;
  ctx.beginPath();
  for (let i = 0; i < worldPoints.length; i++) {
    const q = projectTopDown(worldPoints[i].x, worldPoints[i].y, width, height, pad);
    if (i === 0) ctx.moveTo(q.x, q.y);
    else ctx.lineTo(q.x, q.y);
  }
  ctx.strokeStyle = side === 0 ? TOPDOWN_STYLE.palette.trailHome : TOPDOWN_STYLE.palette.trailAway;
  ctx.lineWidth = 2.4 * scale;
  ctx.stroke();
}

export function drawTopDownPlayerToken(ctx, { x, y, side, num, moving = false }, width, height, pad = TOPDOWN_STYLE.padding) {
  const { palette, metrics } = TOPDOWN_STYLE;
  const pt = projectTopDown(x, y, width, height, pad);
  const r = width * metrics.tokenRadiusRatio;
  const ringR = width * metrics.activeRingRadiusRatio;
  const scale = pt.s;

  if (moving) {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = palette.activeRunnerRing;
    ctx.lineWidth = 1.8 * scale;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
  ctx.fillStyle = side === 0 ? palette.teamHomeFill : palette.teamAwayFill;
  ctx.fill();
  ctx.strokeStyle = palette.tokenBorder;
  ctx.lineWidth = 1.4 * scale;
  ctx.stroke();

  ctx.fillStyle = palette.tokenBorder;
  ctx.font = `bold ${(9.5 * scale).toFixed(1)}px system-ui, Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), pt.x, pt.y + 0.5 * scale);
}

export function drawTopDownBall(ctx, { x, y, z = 0 }, width, height, pad = TOPDOWN_STYLE.padding) {
  const { palette, metrics } = TOPDOWN_STYLE;
  const pt = projectTopDown(x, y, width, height, pad);
  const scale = pt.s;
  const r = width * metrics.ballRadiusRatio;
  const lift = Math.min(14 * scale, (z || 0) * 5 * scale);

  ctx.beginPath();
  ctx.ellipse(pt.x, pt.y + 3 * scale, 4.5 * scale, 2.2 * scale, 0, 0, Math.PI * 2);
  ctx.fillStyle = palette.ballShadow;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(pt.x, pt.y - lift, r, 0, Math.PI * 2);
  ctx.fillStyle = palette.ballFill;
  ctx.fill();
  ctx.strokeStyle = palette.ballStroke;
  ctx.lineWidth = 1.3 * scale;
  ctx.stroke();
}

export function drawTopDownMicroPill(ctx, { label, color = '#ffe6a3', x, y, alpha = 1 }, width, height, pad = TOPDOWN_STYLE.padding) {
  if (!label || alpha <= 0.02) return;
  const pt = projectTopDown(x, y, width, height, pad);
  const scale = pt.s;
  const px = Math.max(60 * scale, Math.min(width - 60 * scale, pt.x));
  const py = Math.max(24 * scale, pt.y - 24 * scale);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `bold ${(12 * scale).toFixed(1)}px system-ui, Inter, sans-serif`;
  const pw = Math.max(68 * scale, ctx.measureText(label).width + 20 * scale);
  const ph = 22 * scale;
  ctx.fillStyle = TOPDOWN_STYLE.palette.pillBg;
  roundRectPath(ctx, px - pw / 2, py - ph / 2, pw, ph, 11 * scale);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4 * scale;
  roundRectPath(ctx, px - pw / 2, py - ph / 2, pw, ph, 11 * scale);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, px, py + 0.5 * scale);
  ctx.restore();
}

// input.js — mouse and keyboard. Clicks land on either picture or on a
// button; the keyboard drives a brass cursor across the panels so the
// whole game is playable without a mouse.

import { PANEL } from './render-scene.js';

export function panelAt(px, py) {
  if (py < PANEL.y || py > PANEL.y + PANEL.h) return null;
  if (px >= PANEL.leftX && px <= PANEL.leftX + PANEL.w) {
    return { panel: 0, nx: (px - PANEL.leftX) / PANEL.w, ny: (py - PANEL.y) / PANEL.h };
  }
  if (px >= PANEL.rightX && px <= PANEL.rightX + PANEL.w) {
    return { panel: 1, nx: (px - PANEL.rightX) / PANEL.w, ny: (py - PANEL.y) / PANEL.h };
  }
  return null;
}

export function buttonAt(buttons, px, py) {
  for (let i = buttons.length - 1; i >= 0; i -= 1) {
    const b = buttons[i];
    if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) return b;
  }
  return null;
}

export function attachInput(canvas, handlers) {
  function toGameCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }
  canvas.addEventListener('pointermove', (event) => {
    const pos = toGameCoords(event);
    handlers.onHover(pos.x, pos.y);
  });
  canvas.addEventListener('pointerdown', (event) => {
    const pos = toGameCoords(event);
    handlers.onTap(pos.x, pos.y);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
    handlers.onKey(key);
  });
}

export function moveCursor(game, key) {
  const step = 0.045;
  const cursor = game.cursor;
  if (key === 'arrowleft') cursor.x = Math.max(0.02, cursor.x - step);
  if (key === 'arrowright') cursor.x = Math.min(0.98, cursor.x + step);
  if (key === 'arrowup') cursor.y = Math.max(0.02, cursor.y - step);
  if (key === 'arrowdown') cursor.y = Math.min(0.98, cursor.y + step);
  if (key === 'tab') cursor.panel = cursor.panel === 0 ? 1 : 0;
}

export function drawCursor(ctx, game, now) {
  const baseX = game.cursor.panel === 0 ? PANEL.leftX : PANEL.rightX;
  const x = baseX + game.cursor.x * PANEL.w;
  const y = PANEL.y + game.cursor.y * PANEL.h;
  ctx.save();
  ctx.strokeStyle = '#ffe45c';
  ctx.lineWidth = 2.6;
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 5;
  const r = 17 + Math.sin(now * 5) * 2;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - r - 7, y); ctx.lineTo(x - 5, y);
  ctx.moveTo(x + 5, y); ctx.lineTo(x + r + 7, y);
  ctx.moveTo(x, y - r - 7); ctx.lineTo(x, y - 5);
  ctx.moveTo(x, y + 5); ctx.lineTo(x, y + r + 7);
  ctx.stroke();
  ctx.restore();
}

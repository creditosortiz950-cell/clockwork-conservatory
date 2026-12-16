// render-hud.js — everything around the pictures: the mechanic banner,
// the four-sided HUD (clock, streak, freeze charge, remaining count),
// the curio tray, the content strip and shared panel/button drawing.

import { SCENES, TOTAL_DIFFS } from './levels-data.js';
import { remaining, sceneOf } from './engine.js';
import { drawCurio } from './render-scene.js';

export const VIEW = { w: 1280, h: 720 };

export function drawBackdrop(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  grad.addColorStop(0, '#10261d');
  grad.addColorStop(0.5, '#0b1c15');
  grad.addColorStop(1, '#07130e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.fillStyle = 'rgba(201,151,63,0.10)';
  for (let i = 0; i < 26; i += 1) {
    const x = (i * 173) % VIEW.w;
    const y = (i * 97) % VIEW.h;
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawBanner(ctx, game) {
  ctx.fillStyle = '#0d2a1e';
  ctx.fillRect(0, 0, VIEW.w, 62);
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(0, 62, VIEW.w, 3);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '700 24px Georgia, serif';
  ctx.fillText('CLOCKWORK CONSERVATORY', 24, 40);
  ctx.textAlign = 'right';
  ctx.fillStyle = game && game.freezeLeft > 0 ? '#8cd2ff' : '#ffd93d';
  ctx.font = '800 21px Georgia, serif';
  const banner = game && game.freezeLeft > 0
    ? '❄ TIME FROZEN — CHAIN FINDS TO FREEZE THE CLOCK ❄'
    : 'EVERY FIND REWINDS THE CLOCK — CHAIN TO FREEZE TIME';
  ctx.fillText(banner, VIEW.w - 24, 40);
}

function hudBox(ctx, x, y, w, label, value, accent) {
  ctx.fillStyle = 'rgba(13,42,30,0.95)';
  ctx.strokeStyle = accent || '#c9973f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 44, 8);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#a8c8b8';
  ctx.font = '700 12px Verdana, sans-serif';
  ctx.fillText(label, x + w / 2, y + 16);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 ${value.length > 15 ? 17 : 21}px Verdana, sans-serif`;
  ctx.fillText(value, x + w / 2, y + 38);
}

export function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function drawHud(ctx, game, now) {
  const scene = sceneOf(game);
  const y = 70;
  hudBox(ctx, 24, y, 250, `SCENE ${game.sceneIndex + 1} OF 8 · ${game.mode.name}`, scene.name);
  hudBox(ctx, 284, y, 150, 'FOUND', `${game.found.size} / 7`, '#7dff9a');
  hudBox(ctx, 444, y, 150, 'REMAINING', `${remaining(game)} LEFT`, '#ff8ac2');
  const clockAccent = game.freezeLeft > 0 ? '#8cd2ff' : (game.timeLeft <= 20 ? '#ff5d5d' : '#ffd93d');
  hudBox(ctx, 604, y, 150, game.freezeLeft > 0 ? '❄ FROZEN' : 'CLOCK', formatClock(game.timeLeft), clockAccent);
  hudBox(ctx, 764, y, 150, 'STREAK', game.streak > 0 ? `×${game.streak} CHAIN` : '—', '#ffb347');
  hudBox(ctx, 924, y, 170, 'FREEZE CHARGE', '❄'.repeat(game.freezeCharge) + '·'.repeat(3 - game.freezeCharge), '#8cd2ff');
  hudBox(ctx, 1104, y, 152, 'SCORE · HINTS', `${game.score} · ${game.mode.id === 'master' ? '✕' : game.hintsLeft}`, '#c9a7ff');
  if (game.freezeLeft > 0) {
    ctx.fillStyle = 'rgba(140,210,255,0.9)';
    ctx.fillRect(604, y + 44, 150 * (game.freezeLeft / 5), 4);
  }
  void now;
}

export function drawCurioTray(ctx, game, now) {
  const scene = sceneOf(game);
  const y = 606;
  ctx.fillStyle = 'rgba(13,42,30,0.95)';
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(24, y, 1232, 52, 10);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#a8c8b8';
  ctx.font = '700 13px Verdana, sans-serif';
  ctx.fillText('CURIO TRAY', 40, y + 21);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '700 15px Georgia, serif';
  const message = now < game.messageUntil
    ? game.message
    : 'Click a difference in either picture · H = hint · P = pause · arrows + Space = keyboard mark';
  ctx.fillText(message, 40, y + 43);
  scene.diffs.forEach((diff, i) => {
    const cx = 880 + i * 52;
    const cy = y + 26;
    ctx.fillStyle = game.found.has(i) ? 'rgba(255,228,92,0.22)' : 'rgba(255,255,255,0.06)';
    ctx.strokeStyle = game.found.has(i) ? '#ffe45c' : 'rgba(168,200,184,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (game.found.has(i)) drawCurio(ctx, diff.kind, cx, cy, 17, diff.a || diff.b);
    else {
      ctx.fillStyle = '#a8c8b8';
      ctx.font = '800 17px Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', cx, cy + 6);
    }
  });
}

export function drawContentStrip(ctx) {
  ctx.fillStyle = '#0d2a1e';
  ctx.fillRect(0, 666, VIEW.w, 54);
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(0, 666, VIEW.w, 3);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 25px Georgia, serif';
  ctx.fillText(
    `${SCENES.length} SCENES · ${TOTAL_DIFFS} DIFFERENCES · 3 MODES · ${TOTAL_DIFFS} CURIOS · COMBO-FREEZE CLOCK`,
    VIEW.w / 2, 701,
  );
}

export function drawButton(ctx, button, hover) {
  ctx.fillStyle = hover ? '#1d5c40' : '#123a29';
  ctx.strokeStyle = button.accent || '#c9973f';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(button.x, button.y, button.w, button.h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 ${button.fontSize || 21}px Georgia, serif`;
  ctx.fillText(button.label, button.x + button.w / 2, button.y + button.h / 2 + (button.sub ? -2 : 8));
  if (button.sub) {
    ctx.fillStyle = '#a8c8b8';
    ctx.font = '600 14px Verdana, sans-serif';
    ctx.fillText(button.sub, button.x + button.w / 2, button.y + button.h / 2 + 22);
  }
}

export function drawStars(ctx, x, y, stars, size) {
  for (let i = 0; i < 3; i += 1) {
    ctx.fillStyle = i < stars ? '#ffd93d' : 'rgba(255,255,255,0.22)';
    ctx.font = `${size}px Georgia, serif`;
    ctx.textAlign = 'left';
    ctx.fillText('★', x + i * (size + 4), y);
  }
}

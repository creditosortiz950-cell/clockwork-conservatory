// codex.js — the conservatory map and the 56-curio collection page, plus
// the scene result card. One screen proves the content: eight scene
// thumbnails with stars, and every curio slot found or still hidden.

import { SCENES, allCurios } from './levels-data.js';
import { drawCurio, drawThumbnail } from './render-scene.js';
import { drawStars, formatClock } from './render-hud.js';

export function drawMapAndCodex(ctx, save, buttons) {
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 30px Georgia, serif';
  ctx.fillText('CONSERVATORY MAP — pick a scene', 24, 104);
  ctx.fillStyle = '#a8c8b8';
  ctx.font = '600 16px Verdana, sans-serif';
  ctx.fillText('Eight glasshouse scenes, seven differences in each. Stars are kept per scene.', 24, 128);

  SCENES.forEach((scene, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 24 + col * 312;
    const y = 142 + row * 196;
    const w = 296;
    const h = 182;
    ctx.fillStyle = 'rgba(13,42,30,0.95)';
    ctx.strokeStyle = '#c9973f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();
    drawThumbnail(ctx, scene, x + 8, y + 8, w - 16, 104);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${scene.name.length > 18 ? 16 : 19}px Georgia, serif`;
    ctx.fillText(`${i + 1}. ${scene.name}`, x + 12, y + 136);
    ctx.fillStyle = '#a8c8b8';
    ctx.font = '600 13px Verdana, sans-serif';
    ctx.fillText(scene.tagline, x + 12, y + 156);
    drawStars(ctx, x + w - 92, y + 176, save.stars[scene.id] || 0, 22);
    const foundHere = scene.diffs.filter((diff, di) => save.curios.includes(i * 7 + di)).length;
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '700 14px Verdana, sans-serif';
    ctx.fillText(`${foundHere} / 7 curios`, x + 12, y + 174);
    buttons.push({ id: `scene-${i}`, x, y, w, h, label: '' });
  });

  const curios = allCurios();
  const y0 = 540;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 24px Georgia, serif';
  ctx.fillText(`CURIO CODEX — ${save.curios.length} / 56 collected`, 24, y0 + 4);
  curios.forEach((curio, i) => {
    const col = i % 28;
    const row = Math.floor(i / 28);
    const cx = 46 + col * 43.5;
    const cy = y0 + 40 + row * 46;
    const owned = save.curios.includes(curio.index);
    ctx.fillStyle = owned ? 'rgba(255,228,92,0.20)' : 'rgba(255,255,255,0.05)';
    ctx.strokeStyle = owned ? '#ffe45c' : 'rgba(168,200,184,0.35)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx, cy, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (owned) {
      const scene = SCENES[Math.floor(curio.index / 7)];
      const diff = scene.diffs[curio.index % 7];
      drawCurio(ctx, curio.kind, cx, cy, 15, diff.a || diff.b);
    } else {
      ctx.fillStyle = '#7d9c8c';
      ctx.font = '800 15px Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', cx, cy + 5);
    }
  });
}

export function drawResultCard(ctx, game) {
  const result = game.finished;
  const scene = SCENES[game.sceneIndex];
  ctx.fillStyle = 'rgba(4,12,9,0.72)';
  ctx.fillRect(0, 62, 1280, 604);
  const x = 340;
  const y = 150;
  const w = 600;
  const h = 420;
  ctx.fillStyle = '#0d2a1e';
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 18);
  ctx.fill();
  ctx.stroke();
  drawThumbnail(ctx, scene, x + 24, y + 24, w - 48, 150);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 30px Georgia, serif';
  ctx.fillText(result.cleared ? `${scene.name} — CLEARED!` : `${scene.name} — TIME UP`, x + w / 2, y + 222);
  drawStars(ctx, x + w / 2 - 52, y + 268, result.stars, 40);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 19px Verdana, sans-serif';
  const lines = [
    `Found ${result.found} / ${result.total} · Accuracy ${Math.round(result.accuracy * 100)}% · Clock ${formatClock(result.secondsLeft)}`,
    `Best chain ×${result.bestStreak} · ${game.mode.name} · Score ${game.score}`,
    `Curios collected ${game.save.curios.length} / 56`,
  ];
  lines.forEach((line, i) => ctx.fillText(line, x + w / 2, y + 306 + i * 32));
  if (game.newCurios.length) {
    ctx.fillStyle = '#7dff9a';
    ctx.font = '700 17px Verdana, sans-serif';
    ctx.fillText(`New curios added to your codex: ${game.newCurios.length}`, x + w / 2, y + 306 + lines.length * 32);
  }
}

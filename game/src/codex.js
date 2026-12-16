// codex.js — the conservatory map and the 120-curio collection page, plus
// the scene result card. One screen proves the content: twelve scene
// thumbnails with stars, and every one of the 120 curio slots, found or
// still hidden, in a dense four-row codex grid.

import { SCENES, TOTAL_DIFFS, DIFFS_PER_SCENE, curioIndex, allCurios } from './levels-data.js';
import { drawCurio, drawThumbnail } from './render-scene.js';
import { drawStars, formatClock } from './render-hud.js';

export function drawMapAndCodex(ctx, save, buttons) {
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 32px Georgia, serif';
  ctx.fillText('CONSERVATORY MAP — pick a scene', 24, 102);
  ctx.fillStyle = '#a8c8b8';
  ctx.font = '700 17px Verdana, sans-serif';
  ctx.fillText('12 glasshouse scenes · 10 differences in each · 120 curios to collect', 24, 126);

  SCENES.forEach((scene, i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const x = 24 + col * 207;
    const y = 138 + row * 162;
    const w = 197;
    const h = 152;
    ctx.fillStyle = 'rgba(13,42,30,0.95)';
    ctx.strokeStyle = '#c9973f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();
    drawThumbnail(ctx, scene, x + 7, y + 7, w - 14, 82);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${scene.name.length > 17 ? 13 : 16}px Georgia, serif`;
    ctx.fillText(`${i + 1}. ${scene.name}`, x + 10, y + 112);
    const foundHere = scene.diffs.filter((diff, di) => save.curios.includes(curioIndex(i, di))).length;
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '800 15px Verdana, sans-serif';
    ctx.fillText(`${foundHere} / ${DIFFS_PER_SCENE} curios`, x + 10, y + 138);
    drawStars(ctx, x + w - 76, y + 140, save.stars[scene.id] || 0, 19);
    buttons.push({ id: `scene-${i}`, x, y, w, h, label: '' });
  });

  const curios = allCurios();
  const y0 = 478;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 26px Georgia, serif';
  ctx.fillText(`CURIO CODEX — ${save.curios.length} / ${TOTAL_DIFFS} collected`, 24, y0);
  curios.forEach((curio, i) => {
    const col = i % 30;
    const row = Math.floor(i / 30);
    const cx = 44 + col * 40.6;
    const cy = y0 + 30 + row * 37;
    const owned = save.curios.includes(curio.index);
    ctx.fillStyle = owned ? 'rgba(255,228,92,0.20)' : 'rgba(255,255,255,0.05)';
    ctx.strokeStyle = owned ? '#ffe45c' : 'rgba(168,200,184,0.35)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (owned) {
      const scene = SCENES[Math.floor(curio.index / DIFFS_PER_SCENE)];
      const diff = scene.diffs[curio.index % DIFFS_PER_SCENE];
      drawCurio(ctx, curio.kind, cx, cy, 12, diff.a || diff.b);
    } else {
      ctx.fillStyle = '#7d9c8c';
      ctx.font = '800 13px Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', cx, cy + 4);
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
    `Curios collected ${game.save.curios.length} / ${TOTAL_DIFFS}`,
  ];
  lines.forEach((line, i) => ctx.fillText(line, x + w / 2, y + 306 + i * 32));
  if (game.newCurios.length) {
    ctx.fillStyle = '#7dff9a';
    ctx.font = '700 17px Verdana, sans-serif';
    ctx.fillText(`New curios added to your codex: ${game.newCurios.length}`, x + w / 2, y + 306 + lines.length * 32);
  }
}

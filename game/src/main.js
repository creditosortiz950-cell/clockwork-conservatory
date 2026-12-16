// main.js — boot, screens and the frame loop. Screens: menu (mode pick),
// map/codex, play (two pictures, combo-freeze clock) and result. A
// ?shot=cover|map|rush|result query poses a deterministic frame so the
// entry screenshots are real renders of this same code.

import { SCENES } from './levels-data.js';
import { MODES, MODE_ORDER } from './modes.js';
import { loadSave, newGame, nextScene, tapDifference, tick, useHint, sceneOf } from './engine.js';
import { drawPanel, loadSceneImage } from './render-scene.js';
import {
  VIEW, drawBackdrop, drawBanner, drawButton, drawContentStrip, drawCurioTray, drawHud,
} from './render-hud.js';
import { drawMapAndCodex, drawResultCard } from './codex.js';
import { attachInput, buttonAt, drawCursor, moveCursor, panelAt } from './input.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.w;
canvas.height = VIEW.h;

const save = loadSave();
SCENES.forEach((scene) => loadSceneImage(scene));

let screen = 'menu';
let chosenMode = 'story';
let game = null;
let buttons = [];
let hover = { x: -1, y: -1 };
let lastFrame = performance.now();

function startScene(sceneIndex) {
  game = newGame(chosenMode, sceneIndex, save);
  screen = 'play';
}

function poseShot(name) {
  const now = performance.now() / 1000;
  if (name === 'cover') {
    chosenMode = 'story';
    game = newGame('story', 0, save);
    [0, 1, 3, 5].forEach((i) => game.found.add(i));
    game.streak = 4;
    game.bestStreak = 4;
    game.freezeLeft = 3.4;
    game.freezeCharge = 2;
    game.cursor = { x: 0.78, y: 0.84, panel: 1 };
    game.timeLeft = 132;
    game.score = 975;
    game.hintsLeft = 2;
    game.message = 'TIME FROZEN — the conservatory clock stops for 5 seconds!';
    game.messageUntil = now + 60;
    screen = 'play';
  } else if (name === 'rush') {
    chosenMode = 'rush';
    game = newGame('rush', 9, save);
    [0, 2, 4, 5, 7].forEach((i) => game.found.add(i));
    game.streak = 5;
    game.bestStreak = 5;
    game.freezeCharge = 2;
    game.timeLeft = 37;
    game.score = 2400;
    game.scenesCleared = 1;
    game.message = 'RUSH: every find adds 2 seconds — chain finds to freeze the clock!';
    game.messageUntil = now + 60;
    screen = 'play';
  } else if (name === 'map') {
    for (let i = 0; i < 47; i += 1) if (!save.curios.includes(i)) save.curios.push(i);
    save.stars = {
      'dawn-glasshouse': 3, 'orchid-hall': 2, 'fern-grotto': 3, 'koi-atrium': 1,
      'lantern-dusk': 2,
    };
    screen = 'map';
  } else if (name === 'result') {
    chosenMode = 'master';
    game = newGame('master', 11, save);
    SCENES[11].diffs.forEach((diff, i) => game.found.add(i));
    game.score = 3850;
    game.timeLeft = 48;
    game.bestStreak = 6;
    game.taps = 11;
    game.wrongTaps = 1;
    game.newCurios = [110, 111, 112];
    for (let i = 0; i < 71; i += 1) if (!save.curios.includes(i)) save.curios.push(i);
    game.finished = {
      cleared: true, stars: 3, found: 10, total: 10,
      accuracy: 0.91, secondsLeft: 48, bestStreak: 6,
    };
    screen = 'result';
  }
}

function drawMenu() {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 58px Georgia, serif';
  ctx.fillText('The Clockwork Conservatory', VIEW.w / 2, 158);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 25px Georgia, serif';
  ctx.fillText('Spot 10 differences in each of 12 glasshouse scenes — 120 in all.', VIEW.w / 2, 202);
  ctx.fillStyle = '#8cd2ff';
  ctx.font = '800 24px Georgia, serif';
  ctx.fillText('Every find rewinds the clock — chain 3 finds and time freezes.', VIEW.w / 2, 240);
  ctx.fillStyle = '#a8c8b8';
  ctx.font = '600 17px Verdana, sans-serif';
  ctx.fillText('Wrong taps push the clock forward 5 seconds. Hints spend your freeze charge.', VIEW.w / 2, 272);
  MODE_ORDER.forEach((modeId, i) => {
    const mode = MODES[modeId];
    buttons.push({
      id: `mode-${modeId}`, x: 190 + i * 310, y: 310, w: 290, h: 92,
      label: mode.name, sub: mode.blurb, fontSize: 25,
      accent: chosenMode === modeId ? '#ffe45c' : '#c9973f',
    });
  });
  buttons.push({ id: 'play', x: 440, y: 440, w: 400, h: 76, label: '▶  ENTER THE CONSERVATORY', fontSize: 24, accent: '#7dff9a' });
  buttons.push({ id: 'map', x: 440, y: 536, w: 400, h: 60, label: 'MAP & CURIO CODEX (120)', fontSize: 20 });
  ctx.fillStyle = '#a8c8b8';
  ctx.font = '600 16px Verdana, sans-serif';
  ctx.fillText(`Curios collected ${save.curios.length} / 120 · Best score ${save.bestScore} · Mouse or arrows + Space`, VIEW.w / 2, 640);
}

function drawPlay(now) {
  const scene = sceneOf(game);
  drawHud(ctx, game, now);
  drawPanel(ctx, game, scene, 0, now);
  drawPanel(ctx, game, scene, 1, now);
  drawCursor(ctx, game, now);
  drawCurioTray(ctx, game, now);
  buttons.push({ id: 'hint', x: 24, y: 118, w: 0, h: 0, label: '' });
  if (game.paused) {
    ctx.fillStyle = 'rgba(4,12,9,0.7)';
    ctx.fillRect(0, 62, VIEW.w, 604);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '800 52px Georgia, serif';
    ctx.fillText('❄ PAUSED — THE CLOCK WAITS', VIEW.w / 2, 350);
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 20px Verdana, sans-serif';
    ctx.fillText('Press P to resume · M for the map', VIEW.w / 2, 392);
  }
}

function drawResult(now) {
  drawPlay(now);
  drawResultCard(ctx, game);
  buttons.push({ id: 'next', x: 400, y: 586, w: 230, h: 56, label: 'NEXT SCENE ▶', accent: '#7dff9a' });
  buttons.push({ id: 'map', x: 650, y: 586, w: 230, h: 56, label: 'MAP & CODEX' });
}

function frame(nowMs) {
  const now = nowMs / 1000;
  const dt = Math.min(0.05, (nowMs - lastFrame) / 1000);
  lastFrame = nowMs;
  if (screen === 'play' && game) tick(game, dt, now);
  if (game && game.screen === 'result' && screen === 'play') screen = 'result';
  buttons = [];
  drawBackdrop(ctx);
  drawBanner(ctx, screen === 'play' || screen === 'result' ? game : null);
  if (screen === 'menu') drawMenu();
  else if (screen === 'map') {
    drawMapAndCodex(ctx, save, buttons);
    buttons.push({ id: 'back', x: 1056, y: 78, w: 200, h: 44, label: '◀ MENU', fontSize: 18 });
  } else if (screen === 'play') drawPlay(now);
  else if (screen === 'result') drawResult(now);
  drawContentStrip(ctx);
  buttons.forEach((button) => {
    if (button.w > 0 && button.label) {
      const isHover = hover.x >= button.x && hover.x <= button.x + button.w
        && hover.y >= button.y && hover.y <= button.y + button.h;
      drawButton(ctx, button, isHover);
    }
  });
  requestAnimationFrame(frame);
}

function handleButton(id) {
  if (id.startsWith('mode-')) chosenMode = id.slice(5);
  else if (id === 'play') screen = 'map';
  else if (id === 'map') screen = 'map';
  else if (id === 'back') screen = 'menu';
  else if (id.startsWith('scene-')) startScene(Number(id.slice(6)));
  else if (id === 'next') {
    game = nextScene(game);
    screen = 'play';
  }
}

attachInput(canvas, {
  onHover(x, y) { hover = { x, y }; },
  onTap(x, y) {
    const now = performance.now() / 1000;
    const button = buttonAt(buttons.filter((b) => b.w > 0), x, y);
    if (button && screen !== 'play') { handleButton(button.id); return; }
    if (screen === 'play' && game && !game.paused) {
      const hit = panelAt(x, y);
      if (hit) {
        game.cursor = { x: hit.nx, y: hit.ny, panel: hit.panel };
        tapDifference(game, hit.nx, hit.ny, now);
      }
    }
  },
  onKey(key) {
    const now = performance.now() / 1000;
    if (key === 'm' && screen !== 'menu') screen = 'map';
    else if (key === 'escape') screen = 'menu';
    else if (screen === 'play' && game) {
      if (key === 'p') game.paused = !game.paused;
      else if (key === 'h') useHint(game, now);
      else if (key === ' ') tapDifference(game, game.cursor.x, game.cursor.y, now);
      else moveCursor(game, key);
    } else if (screen === 'result' && key === 'enter') handleButton('next');
    else if (screen === 'menu' && key === 'enter') screen = 'map';
  },
});

const shot = new URLSearchParams(location.search).get('shot');
if (shot) poseShot(shot);
requestAnimationFrame(frame);

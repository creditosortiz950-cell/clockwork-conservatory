// engine.js — the clockwork heart: game state, the countdown clock, the
// combo-freeze rule (three chained finds stop time), wrong-tap penalties,
// hints that spend freeze charge, score, and the saved curio collection.

import { SCENES, curioIndex } from './levels-data.js';
import { MODES, starsFor } from './modes.js';
import { playFind, playFreeze, playWrong, playHint, playFanfare } from './audio.js';

const SAVE_KEY = 'clockwork-conservatory-save-v2';

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) { /* private mode: play unsaved */ }
  return { curios: [], stars: {}, bestScore: 0 };
}

export function storeSave(save) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (err) { /* unsaved */ }
}

export function newGame(modeId, sceneIndex, save) {
  const mode = MODES[modeId];
  return {
    screen: 'play',
    mode,
    sceneIndex,
    found: new Set(),
    timeLeft: mode.clock,
    elapsed: 0,
    streak: 0,
    bestStreak: 0,
    freezeLeft: 0,
    freezeCharge: 0,
    hintsLeft: mode.hints,
    hintPulse: null,
    taps: 0,
    wrongTaps: 0,
    score: 0,
    scenesCleared: 0,
    message: 'Find the 10 differences — chain finds to freeze the clock!',
    messageUntil: 0,
    lastFindAt: -10,
    newCurios: [],
    save,
    finished: null,
    paused: false,
    cursor: { x: 0.5, y: 0.5, panel: 0 },
    shakeUntil: 0,
    flash: null,
  };
}

export function sceneOf(game) {
  return SCENES[game.sceneIndex];
}

export function remaining(game) {
  return sceneOf(game).diffs.length - game.found.size;
}

export function tick(game, dt, now) {
  if (game.screen !== 'play' || game.paused || game.finished) return;
  game.elapsed += dt;
  if (game.freezeLeft > 0) {
    game.freezeLeft = Math.max(0, game.freezeLeft - dt);
    return;
  }
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    finishScene(game, false);
  }
  if (game.hintPulse && now > game.hintPulse.until) game.hintPulse = null;
}

export function tapDifference(game, nx, ny, now) {
  if (game.screen !== 'play' || game.paused || game.finished) return null;
  const diffs = sceneOf(game).diffs;
  let best = -1;
  let bestDist = 0.055;
  diffs.forEach((diff, i) => {
    if (game.found.has(i)) return;
    const dist = Math.hypot(diff.x - nx, (diff.y - ny) * 1.25);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  game.taps += 1;
  if (best === -1) return registerWrongTap(game, nx, ny, now);
  return registerFind(game, best, now);
}

function registerFind(game, index, now) {
  const diff = sceneOf(game).diffs[index];
  game.found.add(index);
  const chained = now - game.lastFindAt < 6;
  game.streak = chained ? game.streak + 1 : 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.lastFindAt = now;
  game.freezeCharge = Math.min(3, game.freezeCharge + 1);
  const points = (100 + game.streak * 25) * game.mode.scoreScale;
  game.score += points;
  if (game.mode.id === 'rush') game.timeLeft += 2;
  const curio = curioIndex(game.sceneIndex, index);
  if (!game.save.curios.includes(curio)) {
    game.save.curios.push(curio);
    game.newCurios.push(curio);
    storeSave(game.save);
  }
  game.flash = { x: diff.x, y: diff.y, until: now + 0.7, good: true };
  playFind(game.streak);
  if (game.freezeCharge >= 3 && game.freezeLeft <= 0) {
    game.freezeCharge = 0;
    game.freezeLeft = 5;
    game.score += 150 * game.mode.scoreScale;
    game.message = 'TIME FROZEN — the conservatory clock stops for 5 seconds!';
    playFreeze();
  } else {
    game.message = `Found: ${diff.curio}  (+${points})`;
  }
  game.messageUntil = now + 3.2;
  if (remaining(game) === 0) finishScene(game, true);
  return { found: index, curio: diff.curio };
}

function registerWrongTap(game, nx, ny, now) {
  game.wrongTaps += 1;
  game.streak = 0;
  game.freezeCharge = Math.max(0, game.freezeCharge - 1);
  const penalty = game.freezeLeft > 0 ? 0 : 5;
  game.timeLeft = Math.max(0, game.timeLeft - penalty);
  game.shakeUntil = now + 0.3;
  game.flash = { x: nx, y: ny, until: now + 0.5, good: false };
  game.message = penalty > 0 ? 'Not a difference — the clock jumps forward 5 seconds!' : 'Not a difference — frozen time saves you.';
  game.messageUntil = now + 2.6;
  playWrong();
  if (game.timeLeft <= 0) finishScene(game, false);
  return { wrong: true };
}

export function useHint(game, now) {
  if (game.screen !== 'play' || game.finished) return false;
  if (game.mode.id === 'master') {
    game.message = 'No-Hint Master: the clock offers no help.';
    game.messageUntil = now + 2.4;
    return false;
  }
  if (game.hintsLeft <= 0) {
    game.message = 'No hints left — chain finds to freeze time instead.';
    game.messageUntil = now + 2.4;
    return false;
  }
  const unfound = sceneOf(game).diffs
    .map((diff, i) => ({ diff, i }))
    .filter((entry) => !game.found.has(entry.i));
  if (!unfound.length) return false;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.freezeCharge = 0;
  game.hintPulse = { x: pick.diff.x, y: pick.diff.y, until: now + 2.2 };
  game.message = 'A hint spends your freeze charge — follow the ring.';
  game.messageUntil = now + 2.6;
  playHint();
  return true;
}

export function accuracy(game) {
  return game.taps === 0 ? 1 : (game.taps - game.wrongTaps) / game.taps;
}

function finishScene(game, cleared) {
  const total = sceneOf(game).diffs.length;
  const stars = starsFor(game.found.size, total, accuracy(game), game.timeLeft);
  if (cleared) {
    game.scenesCleared += 1;
    game.score += Math.round(game.timeLeft) * 5 * game.mode.scoreScale;
    playFanfare();
  }
  const sceneId = sceneOf(game).id;
  if (stars > (game.save.stars[sceneId] || 0)) game.save.stars[sceneId] = stars;
  if (game.score > game.save.bestScore) game.save.bestScore = game.score;
  storeSave(game.save);
  game.finished = {
    cleared,
    stars,
    found: game.found.size,
    total,
    accuracy: accuracy(game),
    secondsLeft: Math.ceil(game.timeLeft),
    bestStreak: game.bestStreak,
  };
  game.screen = 'result';
}

export function nextScene(game) {
  const next = (game.sceneIndex + 1) % SCENES.length;
  const fresh = newGame(game.mode.id, next, game.save);
  fresh.score = game.score;
  fresh.scenesCleared = game.scenesCleared;
  fresh.newCurios = game.newCurios;
  if (game.mode.id === 'rush') fresh.timeLeft = Math.max(15, game.timeLeft);
  return fresh;
}

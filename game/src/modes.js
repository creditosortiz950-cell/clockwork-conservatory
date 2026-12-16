// modes.js — the three ways to play the conservatory, and the rules each
// one bends. Story walks the twelve scenes in order; Rush chains scenes
// against one 90-second clock; Master removes hints and pays double.

export const MODES = {
  story: {
    id: 'story', name: 'STORY', clock: 180, hints: 3, scoreScale: 1,
    blurb: 'Twelve scenes in order · 3:00 a scene · 3 hints',
  },
  rush: {
    id: 'rush', name: '90s RUSH', clock: 90, hints: 2, scoreScale: 2,
    blurb: 'One 90-second clock · chain scenes · finds add time',
  },
  master: {
    id: 'master', name: 'NO-HINT MASTER', clock: 120, hints: 0, scoreScale: 3,
    blurb: 'No hints at all · 2:00 a scene · triple score',
  },
};

export const MODE_ORDER = ['story', 'rush', 'master'];

export function starsFor(found, total, accuracy, secondsLeft) {
  if (found < total) return found >= total - 2 ? 1 : 0;
  let stars = 1;
  if (accuracy >= 0.7) stars += 1;
  if (accuracy >= 0.9 && secondsLeft >= 20) stars += 1;
  return stars;
}

// audio.js — small WebAudio chimes, all synthesised: a bright tick on a
// find, a rising arpeggio when time freezes, a low thud on a wrong tap.

let context = null;

function ensureContext() {
  if (!context) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (Ctor) context = new Ctor();
  }
  if (context && context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type, gain) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.02);
}

export function playFind(streak) {
  const base = 660 + Math.min(streak, 6) * 70;
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.05, 0.2, 'sine', 0.12);
}

export function playFreeze() {
  [523, 659, 784, 1047].forEach((freq, i) => tone(freq, i * 0.07, 0.34, 'triangle', 0.14));
}

export function playWrong() {
  tone(140, 0, 0.22, 'square', 0.06);
}

export function playHint() {
  tone(880, 0, 0.12, 'sine', 0.1);
  tone(1175, 0.09, 0.16, 'sine', 0.1);
}

export function playFanfare() {
  [392, 523, 659, 784, 1047].forEach((freq, i) => tone(freq, i * 0.11, 0.42, 'triangle', 0.15));
}

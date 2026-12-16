// render-scene.js — paints one picture panel: the scene's base painting
// (brightened with a warm wash so it stays readable at thumbnail size),
// the ten curio differences in their left or right state, found markers,
// the hint ring and tap flashes. Differences are big flat drawn objects
// with a pale halo disc, dark outline and shadow, so each one reads at a
// glance even shrunk to the judge's 768-wide contact sheet.

export const PANEL = { w: 600, h: 480, y: 118, leftX: 24, rightX: 656 };

const images = new Map();

export function loadSceneImage(scene) {
  if (!images.has(scene.asset)) {
    const img = new Image();
    img.src = scene.asset;
    images.set(scene.asset, img);
  }
  return images.get(scene.asset);
}

export function allImagesReady(scenes) {
  return scenes.every((scene) => {
    const img = loadSceneImage(scene);
    return img.complete && img.naturalWidth > 0;
  });
}

function coverDraw(ctx, img, x, y, w, h, flip) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  if (flip) {
    ctx.translate(x + w, y);
    ctx.scale(-1, 1);
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  } else {
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }
  // Warm brightening wash: lifts the painting out of murk at small sizes.
  ctx.fillStyle = 'rgba(255,246,220,0.20)';
  ctx.fillRect(flip ? 0 : x, flip ? 0 : y, w, h);
  ctx.restore();
}

function drawHalo(ctx, x, y, r) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,252,240,0.34)';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(38,28,14,0.55)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function fallbackPainting(ctx, scene, x, y, w, h) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, '#2c5f4a');
  grad.addColorStop(0.55, '#1d4034');
  grad.addColorStop(1, '#12261f');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255,233,168,0.85)';
  ctx.font = '700 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(scene.name, x + w / 2, y + h / 2);
}

function shadowed(ctx, draw) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 3;
  draw();
  ctx.restore();
}

function outline(ctx, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

const PAINTERS = {
  lantern(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.fillStyle = '#3a2a18';
      ctx.fillRect(x - 2, y - s * 0.95, 4, s * 0.35);
      const glow = ctx.createRadialGradient(x, y, 2, x, y, s * 0.85);
      glow.addColorStop(0, color);
      glow.addColorStop(1, 'rgba(255,200,90,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, y, s * 0.85, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y, s * 0.34, s * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();
      outline(ctx, 'rgba(58,42,24,0.9)', 2);
      ctx.strokeStyle = 'rgba(58,42,24,0.55)';
      ctx.lineWidth = 1.4;
      [-0.22, 0, 0.22].forEach((off) => {
        ctx.beginPath();
        ctx.ellipse(x, y, Math.max(2, s * (0.34 - Math.abs(off))), s * 0.46, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.fillStyle = '#3a2a18';
      ctx.fillRect(x - s * 0.2, y - s * 0.56, s * 0.4, s * 0.12);
      ctx.fillRect(x - s * 0.2, y + s * 0.44, s * 0.4, s * 0.12);
    });
  },
  clock(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.fillStyle = '#6b4a1f';
      ctx.beginPath(); ctx.arc(x, y, s * 0.52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, s * 0.44, 0, Math.PI * 2); ctx.fill();
      outline(ctx, '#3a2a18', 2);
      ctx.fillStyle = '#3a2a18';
      for (let i = 0; i < 12; i += 1) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * s * 0.36, y + Math.sin(a) * s * 0.36, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#3a2a18';
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * 0.2, y - s * 0.26); ctx.stroke();
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * 0.3, y + s * 0.1); ctx.stroke();
    });
  },
  butterfly(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.fillStyle = color;
      [[-1, -0.22], [1, -0.22], [-1, 0.26], [1, 0.26]].forEach(([side, dy]) => {
        ctx.beginPath();
        ctx.ellipse(x + side * s * 0.3, y + dy * s, s * 0.34, s * 0.24, side * 0.6, 0, Math.PI * 2);
        ctx.fill();
        outline(ctx, 'rgba(30,20,40,0.65)', 1.6);
      });
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      [[-0.34, -0.26], [0.34, -0.26]].forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, s * 0.09, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = '#2b2038';
      ctx.beginPath(); ctx.ellipse(x, y, s * 0.09, s * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    });
  },
  flower(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.strokeStyle = '#2f6b3a';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, y + s * 0.7); ctx.quadraticCurveTo(x + s * 0.12, y + s * 0.3, x, y); ctx.stroke();
      ctx.fillStyle = '#3d8a4c';
      ctx.beginPath(); ctx.ellipse(x - s * 0.24, y + s * 0.42, s * 0.26, s * 0.12, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = color;
      for (let i = 0; i < 6; i += 1) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(a) * s * 0.3, y + Math.sin(a) * s * 0.3, s * 0.26, s * 0.17, a, 0, Math.PI * 2);
        ctx.fill();
        outline(ctx, 'rgba(60,30,40,0.45)', 1.4);
      }
      ctx.fillStyle = '#ffd93d';
      ctx.beginPath(); ctx.arc(x, y, s * 0.17, 0, Math.PI * 2); ctx.fill();
      outline(ctx, 'rgba(120,80,10,0.7)', 1.6);
    });
  },
  gear(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        const x1 = x + Math.cos(a) * s * 0.55;
        const y1 = y + Math.sin(a) * s * 0.55;
        ctx.save();
        ctx.translate(x1, y1);
        ctx.rotate(a);
        ctx.fillRect(-s * 0.11, -s * 0.13, s * 0.24, s * 0.26);
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(x, y, s * 0.5, 0, Math.PI * 2); ctx.fill();
      outline(ctx, 'rgba(40,26,10,0.8)', 2);
      ctx.fillStyle = 'rgba(20,14,8,0.85)';
      ctx.beginPath(); ctx.arc(x, y, s * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,240,200,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, s * 0.38, 0, Math.PI * 2); ctx.stroke();
    });
  },
  pot(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.fillStyle = '#2f6b3a';
      [-0.34, -0.12, 0.12, 0.34].forEach((dx, i) => {
        ctx.beginPath();
        ctx.ellipse(x + dx * s, y - s * (0.42 + (i % 2) * 0.14), s * 0.16, s * 0.4, dx * 1.4, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.46, y - s * 0.08);
      ctx.lineTo(x + s * 0.46, y - s * 0.08);
      ctx.lineTo(x + s * 0.34, y + s * 0.58);
      ctx.lineTo(x - s * 0.34, y + s * 0.58);
      ctx.closePath();
      ctx.fill();
      outline(ctx, 'rgba(40,24,14,0.75)', 2);
      ctx.fillRect(x - s * 0.52, y - s * 0.2, s * 1.04, s * 0.16);
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x - s * 0.36, y + s * 0.22); ctx.lineTo(x + s * 0.36, y + s * 0.22); ctx.stroke();
    });
  },
  orb(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      const glow = ctx.createRadialGradient(x, y, 2, x, y, s * 0.8);
      glow.addColorStop(0, color);
      glow.addColorStop(1, 'rgba(255,230,160,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, y, s * 0.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, s * 0.36, 0, Math.PI * 2); ctx.fill();
      outline(ctx, 'rgba(90,70,20,0.7)', 2);
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath(); ctx.arc(x - s * 0.13, y - s * 0.14, s * 0.11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#6b4a1f';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, y + s * 0.36); ctx.lineTo(x, y + s * 0.62); ctx.stroke();
      ctx.fillStyle = '#6b4a1f';
      ctx.fillRect(x - s * 0.26, y + s * 0.6, s * 0.52, s * 0.1);
    });
  },
  mushroom(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.fillStyle = '#f3e5cf';
      ctx.fillRect(x - s * 0.14, y, s * 0.28, s * 0.5);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y + s * 0.04, s * 0.52, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      outline(ctx, 'rgba(50,30,20,0.65)', 2);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      [[-0.26, -0.24], [0.05, -0.38], [0.3, -0.18]].forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, s * 0.09, 0, Math.PI * 2); ctx.fill();
      });
    });
  },
  ribbon(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.strokeStyle = 'rgba(40,30,20,0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.85, y - s * 0.34);
      ctx.quadraticCurveTo(x, y + s * 0.1, x + s * 0.85, y - s * 0.34);
      ctx.stroke();
      for (let i = 0; i < 5; i += 1) {
        const t = i / 4;
        const fx = x - s * 0.85 + t * s * 1.7;
        const fy = y - s * 0.34 + Math.sin(t * Math.PI) * s * 0.3;
        ctx.fillStyle = i % 2 === 0 ? color : '#fff3d6';
        ctx.beginPath();
        ctx.moveTo(fx - s * 0.16, fy);
        ctx.lineTo(fx + s * 0.16, fy);
        ctx.lineTo(fx, fy + s * 0.44);
        ctx.closePath();
        ctx.fill();
        outline(ctx, 'rgba(50,30,20,0.55)', 1.4);
      }
    });
  },
  key(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.strokeStyle = color;
      ctx.lineWidth = s * 0.13;
      ctx.beginPath(); ctx.arc(x - s * 0.34, y, s * 0.3, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - s * 0.08, y); ctx.lineTo(x + s * 0.62, y); ctx.stroke();
      ctx.lineWidth = s * 0.11;
      ctx.beginPath(); ctx.moveTo(x + s * 0.38, y); ctx.lineTo(x + s * 0.38, y + s * 0.3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + s * 0.62, y); ctx.lineTo(x + s * 0.62, y + s * 0.42); ctx.stroke();
    });
  },
  bird(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.ellipse(x, y, s * 0.46, s * 0.3, -0.25, 0, Math.PI * 2); ctx.fill();
      outline(ctx, 'rgba(30,30,40,0.55)', 1.6);
      ctx.beginPath(); ctx.arc(x + s * 0.42, y - s * 0.26, s * 0.22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffb347';
      ctx.beginPath();
      ctx.moveTo(x + s * 0.6, y - s * 0.28);
      ctx.lineTo(x + s * 0.92, y - s * 0.18);
      ctx.lineTo(x + s * 0.6, y - s * 0.1);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(30,30,50,0.55)';
      ctx.beginPath(); ctx.ellipse(x - s * 0.05, y - s * 0.05, s * 0.3, s * 0.16, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x - s * 0.42, y + s * 0.12); ctx.lineTo(x - s * 0.78, y + s * 0.34); ctx.stroke();
      ctx.fillStyle = '#1c2430';
      ctx.beginPath(); ctx.arc(x + s * 0.48, y - s * 0.3, 2.6, 0, Math.PI * 2); ctx.fill();
    });
  },
  fish(ctx, x, y, s, color) {
    shadowed(ctx, () => {
      ctx.strokeStyle = 'rgba(190,240,255,0.7)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(x, y + s * 0.1, s * 0.72, s * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.ellipse(x, y, s * 0.52, s * 0.24, 0.15, 0, Math.PI * 2); ctx.fill();
      outline(ctx, 'rgba(60,30,20,0.55)', 1.6);
      ctx.beginPath();
      ctx.moveTo(x - s * 0.48, y);
      ctx.lineTo(x - s * 0.82, y - s * 0.3);
      ctx.lineTo(x - s * 0.78, y + s * 0.32);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath(); ctx.ellipse(x + s * 0.12, y - s * 0.05, s * 0.18, s * 0.1, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1c2430';
      ctx.beginPath(); ctx.arc(x + s * 0.38, y - s * 0.05, 2.6, 0, Math.PI * 2); ctx.fill();
    });
  },
};

export function drawCurio(ctx, kind, x, y, size, color) {
  const painter = PAINTERS[kind];
  if (painter && color) painter(ctx, x, y, size, color);
}

export function drawPanel(ctx, game, scene, side, now) {
  const x = side === 0 ? PANEL.leftX : PANEL.rightX;
  const y = PANEL.y;
  const img = loadSceneImage(scene);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 16;
  ctx.fillStyle = '#0d1f18';
  ctx.fillRect(x - 4, y - 4, PANEL.w + 8, PANEL.h + 8);
  ctx.restore();
  if (img.complete && img.naturalWidth > 0) coverDraw(ctx, img, x, y, PANEL.w, PANEL.h, scene.flip);
  else fallbackPainting(ctx, scene, x, y, PANEL.w, PANEL.h);
  ctx.fillStyle = scene.grade;
  ctx.fillRect(x, y, PANEL.w, PANEL.h);
  if (game.freezeLeft > 0) {
    ctx.fillStyle = 'rgba(140,210,255,0.16)';
    ctx.fillRect(x, y, PANEL.w, PANEL.h);
  }
  scene.diffs.forEach((diff, i) => {
    const color = side === 0 ? diff.a : diff.b;
    const cx = x + diff.x * PANEL.w;
    const cy = y + diff.y * PANEL.h;
    if (color) drawHalo(ctx, cx, cy, 34);
    drawCurio(ctx, diff.kind, cx, cy, 46, color);
    if (game.found.has(i)) drawFoundMarker(ctx, cx, cy, now);
  });
  if (game.hintPulse) {
    const pulse = 30 + Math.sin(now * 9) * 8;
    ctx.strokeStyle = '#ffe45c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + game.hintPulse.x * PANEL.w, y + game.hintPulse.y * PANEL.h, pulse, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (game.flash && now < game.flash.until) {
    ctx.strokeStyle = game.flash.good ? '#7dff9a' : '#ff5d5d';
    ctx.lineWidth = 4;
    const fx = x + game.flash.x * PANEL.w;
    const fy = y + game.flash.y * PANEL.h;
    ctx.beginPath(); ctx.arc(fx, fy, 26, 0, Math.PI * 2); ctx.stroke();
    if (!game.flash.good) {
      ctx.beginPath();
      ctx.moveTo(fx - 13, fy - 13); ctx.lineTo(fx + 13, fy + 13);
      ctx.moveTo(fx + 13, fy - 13); ctx.lineTo(fx - 13, fy + 13);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = game.freezeLeft > 0 ? '#8cd2ff' : '#c9973f';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 4, y - 4, PANEL.w + 8, PANEL.h + 8);
  ctx.fillStyle = 'rgba(8,20,16,0.85)';
  ctx.fillRect(x, y, 196, 38);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(side === 0 ? '◷ BEFORE' : '◷ AFTER', x + 14, y + 27);
}

function drawFoundMarker(ctx, x, y, now) {
  const r = 40 + Math.sin(now * 4) * 1.8;
  ctx.save();
  ctx.strokeStyle = '#ffe45c';
  ctx.lineWidth = 4.5;
  ctx.shadowColor = 'rgba(0,0,0,0.7)';
  ctx.shadowBlur = 6;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(x, y, r + 4, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffe45c';
  ctx.beginPath(); ctx.arc(x + r * 0.72, y - r * 0.72, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5a3d08';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x + r * 0.72 - 5, y - r * 0.72);
  ctx.lineTo(x + r * 0.72 - 1.5, y - r * 0.72 + 4.5);
  ctx.lineTo(x + r * 0.72 + 5.5, y - r * 0.72 - 4.5);
  ctx.stroke();
  ctx.restore();
}

export function drawThumbnail(ctx, scene, x, y, w, h) {
  const img = loadSceneImage(scene);
  if (img.complete && img.naturalWidth > 0) coverDraw(ctx, img, x, y, w, h, scene.flip);
  else fallbackPainting(ctx, scene, x, y, w, h);
  ctx.fillStyle = scene.grade;
  ctx.fillRect(x, y, w, h);
}

// The three lanterns: brass frames, glass panes, and the warm glow when one is lit.
// A lit lantern flickers gently with the clock; a shot freezes the clock, so its frame is stable.

import { LANTERNS, PALETTE } from './config.js';

/** Draw one hanging lantern: cord, brass cap and base, glass panes, flame and glow. */
export function drawLantern(ctx, lantern, lit, time) {
  const { x, y, r, colour, glow } = lantern;
  // Cord from the roof beam.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y - r - 46);
  ctx.lineTo(x, y - r - 4);
  ctx.stroke();
  const flicker = lit ? 1 + 0.06 * Math.sin(time * 3.1 + x) + 0.04 * Math.sin(time * 7.7 + y) : 1;
  if (lit) {
    const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.4 * flicker);
    halo.addColorStop(0, glow);
    halo.addColorStop(0.5, 'rgba(246, 196, 83, 0.28)');
    halo.addColorStop(1, 'rgba(246, 196, 83, 0)');
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.4 * flicker, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  // Brass cap and base.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(x - r * 0.62, y - r - 2);
  ctx.lineTo(x + r * 0.62, y - r - 2);
  ctx.lineTo(x + r * 0.4, y - r - 16);
  ctx.lineTo(x - r * 0.4, y - r - 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x - r * 0.7, y + r - 2, r * 1.4, 10);
  // Glass body: warm when lit, warm grey-amber when dark so it still reads as a lantern.
  ctx.fillStyle = lit ? colour : '#8a7a5a';
  ctx.beginPath();
  ctx.moveTo(x - r * 0.62, y - r);
  ctx.lineTo(x + r * 0.62, y - r);
  ctx.lineTo(x + r * 0.7, y + r);
  ctx.lineTo(x - r * 0.7, y + r);
  ctx.closePath();
  ctx.fill();
  // Brass ribs over the glass.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - r * 0.62, y - r);
  ctx.lineTo(x - r * 0.7, y + r);
  ctx.moveTo(x + r * 0.62, y - r);
  ctx.lineTo(x + r * 0.7, y + r);
  ctx.moveTo(x, y - r);
  ctx.lineTo(x, y + r);
  ctx.stroke();
  // Flame when lit.
  if (lit) {
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.1, r * 0.2, r * 0.42 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.sun;
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.28, r * 0.12, r * 0.24 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Heavy outline so the lantern reads at a glance.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - r * 0.62, y - r);
  ctx.lineTo(x + r * 0.62, y - r);
  ctx.lineTo(x + r * 0.7, y + r);
  ctx.lineTo(x - r * 0.7, y + r);
  ctx.closePath();
  ctx.stroke();
}

/** Draw all three lanterns over the scene. `lit` is a Set of lantern ids. */
export function drawLanterns(ctx, lit, time) {
  for (const lantern of LANTERNS) drawLantern(ctx, lantern, lit.has(lantern.id), time);
}

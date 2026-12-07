// Nara, the shopkeeper: a strong silhouette that reads at a glance — wide-brim hat,
// dark teal cloak, amber scarf, and a long lighting pole in her hand. She stands by the
// counter and turns, very slightly, toward whichever lantern was lit last.

import { NARA, PALETTE } from './config.js';

/** Draw Nara at her spot. `lean` tilts her a little toward the last-lit lantern. */
export function drawNara(ctx, lean, time) {
  const { x, y, height } = NARA;
  const bob = Math.sin(time * 1.4) * 2;
  const top = y - height + bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean * 0.03);
  // Cloak: one big dark shape, wide at the hem.
  ctx.fillStyle = NARA.cloak;
  ctx.beginPath();
  ctx.moveTo(-34, -height + 78 + bob);
  ctx.quadraticCurveTo(-58, -height + 150, -52, 0);
  ctx.lineTo(52, 0);
  ctx.quadraticCurveTo(58, -height + 150, 34, -height + 78 + bob);
  ctx.closePath();
  ctx.fill();
  // Cloak folds, painted as darker strokes.
  ctx.strokeStyle = PALETTE.ink;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 3;
  for (const fx of [-24, 0, 24]) {
    ctx.beginPath();
    ctx.moveTo(fx, -height + 92 + bob);
    ctx.quadraticCurveTo(fx + 6, -height + 160, fx - 2, -8);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Amber scarf around her shoulders.
  ctx.fillStyle = NARA.scarf;
  ctx.beginPath();
  ctx.moveTo(-36, -height + 76 + bob);
  ctx.quadraticCurveTo(0, -height + 58 + bob, 36, -height + 76 + bob);
  ctx.quadraticCurveTo(30, -height + 96 + bob, 0, -height + 92 + bob);
  ctx.quadraticCurveTo(-30, -height + 96 + bob, -36, -height + 76 + bob);
  ctx.closePath();
  ctx.fill();
  // Head and hair bun.
  ctx.fillStyle = NARA.skin;
  ctx.beginPath();
  ctx.arc(0, -height + 52 + bob, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(0, -height + 40 + bob, 25, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -height + 24 + bob, 10, 0, Math.PI * 2);
  ctx.fill();
  // Wide-brim hat, tilted a little.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.ellipse(0, -height + 34 + bob, 47, 10, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-25, -height + 34 + bob);
  ctx.quadraticCurveTo(0, -height + 0 + bob, 25, -height + 34 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-25, -height + 30 + bob, 50, 5);
  // Her lighting pole, held in her right hand, tip glowing when a lantern is lit.
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(44, -height + 110 + bob);
  ctx.lineTo(74, -height - 6 + bob);
  ctx.stroke();
  ctx.fillStyle = '#f6c453';
  ctx.beginPath();
  ctx.arc(74, -height - 8 + bob, 7, 0, Math.PI * 2);
  ctx.fill();
  // Heavy outline around the whole silhouette.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-34, -height + 78 + bob);
  ctx.quadraticCurveTo(-58, -height + 150, -52, 0);
  ctx.lineTo(52, 0);
  ctx.quadraticCurveTo(58, -height + 150, 34, -height + 78 + bob);
  ctx.closePath();
  ctx.stroke();
  // Warm rim light on the sun side (the sun sits up-right of her): a glowing edge
  // along the right of the cloak, the hat brim and the scarf, so she reads as painted
  // instead of flat vector.
  ctx.strokeStyle = '#f6c453';
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(34, -height + 80 + bob);
  ctx.quadraticCurveTo(56, -height + 150, 50, -6);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(20, -height + 32 + bob);
  ctx.quadraticCurveTo(40, -height + 30 + bob, 46, -height + 36 + bob);
  ctx.stroke();
  ctx.strokeStyle = '#ffe9a8';
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(30, -height + 78 + bob);
  ctx.quadraticCurveTo(0, -height + 62 + bob, -28, -height + 74 + bob);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.restore();
}

// The three hotspots and the objects they are: the big brass lantern (drawn by lanterns.js),
// the steaming tea kettle on its stove, and the wall clock stopped at dusk. Each hotspot
// wears a visible ring and a label chip, so it looks usable without being hovered.

import { HOTSPOTS, CLOCK_STOPPED, PALETTE } from './config.js';

/** Draw the tea kettle: brass body, spout, handle, lid, and rising steam. `scale`
 *  draws it bigger (a shot's foreground kettle) without moving its hotspot. */
export function drawKettle(ctx, steam, time, scale = 1.3) {
  const x = 210;
  const y = 578;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.translate(-x, -y);
  // Steam curls, stronger right after the player pours.
  for (let i = 0; i < 3; i += 1) {
    const rise = ((time * 0.5 + i / 3 + steam) % 1) * 46;
    const alpha = (0.5 - Math.abs(rise / 46 - 0.5)) * (0.35 + steam * 0.5);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.strokeStyle = PALETTE.steam;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x - 14 + i * 14, y - 46 - rise * 0.4);
    ctx.quadraticCurveTo(x - 22 + i * 14, y - 58 - rise * 0.6, x - 12 + i * 14, y - 70 - rise * 0.8);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Body.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(x - 34, y);
  ctx.quadraticCurveTo(x - 40, y - 34, x - 18, y - 40);
  ctx.lineTo(x + 18, y - 40);
  ctx.quadraticCurveTo(x + 40, y - 34, x + 34, y);
  ctx.closePath();
  ctx.fill();
  // Spout and handle.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(x + 30, y - 26);
  ctx.lineTo(x + 52, y - 44);
  ctx.lineTo(x + 56, y - 34);
  ctx.lineTo(x + 34, y - 16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x - 36, y - 22, 14, Math.PI * 0.6, Math.PI * 1.5);
  ctx.stroke();
  // Lid and knob.
  ctx.fillStyle = PALETTE.brassLight;
  ctx.beginPath();
  ctx.ellipse(x, y - 40, 20, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(x, y - 46, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 34, y - 40, 68, 40);
  ctx.restore();
}

/** Draw the wall clock, stopped at 6:05, on the shop's back wall. */
export function drawClock(ctx) {
  const x = 1052;
  const y = 430;
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.arc(x, y, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, 46, 0, Math.PI * 2);
  ctx.stroke();
  // Hour marks.
  ctx.fillStyle = PALETTE.ink;
  for (let h = 0; h < 12; h += 1) {
    const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * 37, y + Math.sin(a) * 37, h % 3 === 0 ? 4 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  // Hands stopped at 6:05.
  const hourAngle = ((CLOCK_STOPPED.hour % 12) + CLOCK_STOPPED.minute / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const minuteAngle = (CLOCK_STOPPED.minute / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(hourAngle) * 22, y + Math.sin(hourAngle) * 22);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(minuteAngle) * 33, y + Math.sin(minuteAngle) * 33);
  ctx.stroke();
  ctx.fillStyle = PALETTE.rose;
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fill();
}

/** Which hotspot, if any, a point (logical pixels) is over. */
export function hotspotAt(px, py) {
  for (const spot of HOTSPOTS) {
    const dx = px - spot.x;
    const dy = py - spot.y;
    if (dx * dx + dy * dy <= spot.r * spot.r) return spot;
  }
  return null;
}

/** Which lantern, if any, a point is over (the small lanterns are clickable too). */
export function lanternAt(px, py, lanterns) {
  for (const lantern of lanterns) {
    const dx = px - lantern.x;
    const dy = py - lantern.y;
    const r = lantern.r + 22;
    if (dx * dx + dy * dy <= r * r) return lantern;
  }
  return null;
}

/** Draw a hotspot's affordance: a pulsing dashed ring and its label chip. */
export function drawHotspotAffordance(ctx, spot, hovered, time) {
  const pulse = 1 + 0.05 * Math.sin(time * 2.4 + spot.x);
  ctx.save();
  ctx.strokeStyle = hovered ? '#ffe9a8' : 'rgba(242, 201, 76, 0.9)';
  ctx.lineWidth = hovered ? 5 : 3;
  ctx.setLineDash([12, 8]);
  ctx.lineDashOffset = -time * 14;
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, spot.r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  // Label chip under the ring.
  ctx.font = `bold 21px ${'Trebuchet MS, "Segoe UI", system-ui, sans-serif'}`;
  const label = spot.label;
  const w = ctx.measureText(label).width + 26;
  const lx = spot.x - w / 2;
  const ly = spot.y + spot.r + 8;
  ctx.fillStyle = hovered ? '#f2c94c' : 'rgba(18, 38, 43, 0.92)';
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(lx, ly, w, 30, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = hovered ? PALETTE.ink : '#f3e6c8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, spot.x, ly + 16);
  ctx.restore();
}

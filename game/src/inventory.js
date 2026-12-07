// The inventory strip: exactly two objects — the brass key and the matchbox.
// Click one to hold it; the held one is raised and ringed in amber.

import { INVENTORY, PALETTE, UI } from './config.js';

/** The two slots' rectangles, in the inventory strip (below the strip's title). */
export function inventorySlots() {
  const { x, y, w, h } = UI.inventory;
  const slotW = (w - 24) / 2;
  return INVENTORY.map((item, i) => ({
    item,
    x: x + 12 + i * (slotW + 0),
    y: y + 26,
    w: slotW - 4,
    h: h - 36,
  }));
}

/** Which inventory item, if any, a point is over. */
export function inventoryAt(px, py) {
  for (const slot of inventorySlots()) {
    if (px >= slot.x && px <= slot.x + slot.w && py >= slot.y && py <= slot.y + slot.h) return slot.item;
  }
  return null;
}

/** Draw the brass key icon. */
export function drawKeyIcon(ctx, x, y, s) {
  ctx.strokeStyle = PALETTE.brassLight;
  ctx.fillStyle = PALETTE.brassLight;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 7 * s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 3 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(x + 6 * s, y);
  ctx.lineTo(x + 26 * s, y);
  ctx.moveTo(x + 20 * s, y);
  ctx.lineTo(x + 20 * s, y + 7 * s);
  ctx.moveTo(x + 26 * s, y);
  ctx.lineTo(x + 26 * s, y + 7 * s);
  ctx.stroke();
}

/** Draw the matchbox icon: a small box with one match sliding out. */
export function drawMatchIcon(ctx, x, y, s) {
  ctx.fillStyle = '#a33b2e';
  ctx.fillRect(x - 16 * s, y - 10 * s, 32 * s, 20 * s);
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(x - 16 * s, y - 10 * s, 32 * s, 7 * s);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold ${Math.round(8 * s)}px Trebuchet MS, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KOREK', x, y + 4 * s);
  ctx.strokeStyle = '#d9a06b';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(x + 14 * s, y - 12 * s);
  ctx.lineTo(x + 22 * s, y - 24 * s);
  ctx.stroke();
  ctx.fillStyle = '#c96a5e';
  ctx.beginPath();
  ctx.arc(x + 22 * s, y - 26 * s, 3 * s, 0, Math.PI * 2);
  ctx.fill();
}

/** Draw one inventory slot: icon, name, and the amber ring when it is held. */
function drawSlot(ctx, slot, held) {
  const cx = slot.x + slot.w / 2;
  ctx.fillStyle = held ? '#3a2f28' : '#0e1e23';
  ctx.strokeStyle = held ? PALETTE.brassLight : PALETTE.brassDark;
  ctx.lineWidth = held ? 4 : 2;
  ctx.beginPath();
  ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 10);
  ctx.fill();
  ctx.stroke();
  if (slot.item.id === 'key') drawKeyIcon(ctx, cx, slot.y + 26, 1.15);
  else drawMatchIcon(ctx, cx, slot.y + 26, 1.15);
  ctx.fillStyle = held ? '#ffe9a8' : PALETTE.text;
  ctx.font = `bold 17px Trebuchet MS, "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(slot.item.name.toUpperCase(), cx, slot.y + slot.h - 16);
}

/** Draw the whole inventory strip: title and both objects. */
export function drawInventory(ctx, selected) {
  const { x, y, w, h } = UI.inventory;
  ctx.fillStyle = PALETTE.panel;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `bold 14px Trebuchet MS, "Segoe UI", sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('TAS NARA', x + 14, y + 19);
  for (const slot of inventorySlots()) drawSlot(ctx, slot, slot.item.id === selected);
}

// The painted backdrop: dusk sky, low sun, sea, cliff and the lantern shop itself.
// Everything is drawn with layered translucent brush strokes from a seeded generator,
// so the same seed always paints the same picture (watercolor/gouache, thick strokes).

import { FIELD, PALETTE } from './config.js';
import { range } from './random.js';

/** One soft brush stroke: a wide flat ellipse with a darker edge. */
function brushStroke(ctx, x, y, w, h, colour, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** A cluster of strokes that reads as one cloud: overlapping blobs with a jagged
 *  silhouette, never a tidy row of ellipses. */
function paintCloud(ctx, random, x, y, scale, colours) {
  const blobs = 4 + Math.floor(random() * 2);
  for (let i = 0; i < blobs; i += 1) {
    const bx = x + range(random, -58, 58) * scale;
    const by = y + range(random, -14, 14) * scale;
    const colour = colours[i % colours.length];
    // One blob = several overlapping circles of uneven size, so its edge is irregular.
    const circles = 3 + Math.floor(random() * 3);
    for (let c = 0; c < circles; c += 1) {
      const cx = bx + range(random, -18, 18) * scale;
      const cy = by + range(random, -9, 9) * scale;
      const r = range(random, 12, 30) * scale;
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // A small satellite wisp off the blob's edge, to break the outline.
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(bx + range(random, 34, 58) * scale * (random() < 0.5 ? -1 : 1), by + range(random, -16, 6) * scale,
      range(random, 6, 12) * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function paintSky(ctx, random) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(0.85, PALETTE.skyLow);
  sky.addColorStop(1, PALETTE.horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD.width, 430);
  // Horizontal wash strokes so the gradient reads as paint, not a flat fill.
  for (let i = 0; i < 26; i += 1) {
    brushStroke(ctx, range(random, 0, FIELD.width), range(random, 0, 420), range(random, 120, 320), range(random, 8, 22),
      i % 3 === 0 ? PALETTE.skyLow : PALETTE.skyMid, 0.10);
  }
  paintCloud(ctx, random, 210, 96, 1.1, ['#e8a34c', '#c97e3f', '#f6c453']);
  paintCloud(ctx, random, 620, 64, 0.8, ['#e8a34c', '#c96a5e']);
  paintCloud(ctx, random, 1080, 120, 1.3, ['#c97e3f', '#e8a34c', '#f6c453']);
  paintCloud(ctx, random, 880, 170, 0.7, ['#c96a5e', '#e8a34c']);
  // Low sun, high in the sky above the shop roof.
  const glow = ctx.createRadialGradient(1020, 180, 8, 1020, 180, 190);
  glow.addColorStop(0, 'rgba(255, 233, 168, 0.95)');
  glow.addColorStop(0.45, 'rgba(246, 196, 83, 0.55)');
  glow.addColorStop(1, 'rgba(246, 196, 83, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(818, -22, 404, 404);
  ctx.fillStyle = PALETTE.sunCore;
  ctx.beginPath();
  ctx.arc(1020, 180, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath();
  ctx.arc(1020, 180, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.sunCore;
  ctx.beginPath();
  ctx.arc(1020, 180, 46, 0, Math.PI * 2);
  ctx.fill();
}

function paintSea(ctx, random) {
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(0, 430, FIELD.width, 70);
  for (let i = 0; i < 18; i += 1) {
    brushStroke(ctx, range(random, 0, FIELD.width), range(random, 434, 494), range(random, 60, 190), range(random, 3, 7),
      i % 4 === 0 ? PALETTE.seaLight : PALETTE.tealDark, 0.35);
  }
  // The sun's path on the water.
  for (let i = 0; i < 9; i += 1) {
    brushStroke(ctx, 1020 + range(random, -70, 70), 438 + i * 6, range(random, 30, 90), 3, PALETTE.sun, 0.35 - i * 0.03);
  }
}

function paintCliff(ctx, random) {
  ctx.fillStyle = PALETTE.cliff;
  ctx.beginPath();
  ctx.moveTo(0, 800);
  ctx.lineTo(0, 530);
  ctx.lineTo(180, 500);
  ctx.lineTo(420, 520);
  ctx.lineTo(640, 505);
  ctx.lineTo(900, 525);
  ctx.lineTo(1120, 505);
  ctx.lineTo(1280, 520);
  ctx.lineTo(1280, 800);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 22; i += 1) {
    brushStroke(ctx, range(random, 0, FIELD.width), range(random, 520, 780), range(random, 50, 150), range(random, 10, 26),
      i % 3 === 0 ? PALETTE.cliffLight : PALETTE.cliff, 0.4);
  }
  // Pale grass tufts catching the last light along the cliff edge.
  for (let i = 0; i < 26; i += 1) {
    const x = range(random, 10, 1270);
    const y = 500 + range(random, 0, 22) + (x > 900 ? -8 : 0);
    ctx.strokeStyle = i % 2 ? '#c9973f' : '#7fae7a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y - 12);
    ctx.moveTo(x + 3, y);
    ctx.lineTo(x + 6, y - 10);
    ctx.stroke();
  }
}

/** Wooden planks with grain: the shop's walls, counter and floor. */
function paintPlanks(ctx, random, x, y, w, h, rows, base, dark, light) {
  const rowH = h / rows;
  for (let r = 0; r < rows; r += 1) {
    ctx.fillStyle = r % 2 ? base : light;
    ctx.fillRect(x, y + r * rowH, w, rowH - 2);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y + r * rowH + rowH - 1);
    ctx.lineTo(x + w, y + r * rowH + rowH - 1);
    ctx.stroke();
    for (let g = 0; g < 3; g += 1) {
      ctx.strokeStyle = dark;
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      const gy = y + r * rowH + range(random, 4, rowH - 4);
      ctx.moveTo(x + range(random, 0, 40), gy);
      ctx.bezierCurveTo(x + w * 0.3, gy + range(random, -3, 3), x + w * 0.7, gy + range(random, -3, 3), x + w - range(random, 0, 40), gy);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
}

function paintShop(ctx, random) {
  // Back wall and side posts of the open-front shop, sitting lower so the sky stays open.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(96, 356, 1088, 244);
  paintPlanks(ctx, random, 112, 368, 1056, 220, 5, PALETTE.wood, PALETTE.woodDark, PALETTE.woodLight);
  // Roof: deep red-brown slabs overhanging the front.
  ctx.fillStyle = PALETTE.roofDark;
  ctx.beginPath();
  ctx.moveTo(64, 372);
  ctx.lineTo(1216, 372);
  ctx.lineTo(1160, 300);
  ctx.lineTo(120, 300);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.roof;
  ctx.beginPath();
  ctx.moveTo(76, 368);
  ctx.lineTo(1204, 368);
  ctx.lineTo(1152, 308);
  ctx.lineTo(128, 308);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 14; i += 1) {
    ctx.strokeStyle = PALETTE.roofDark;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(120 + i * 80, 310);
    ctx.lineTo(112 + i * 80, 366);
    ctx.stroke();
  }
  // Roof beam the lanterns hang from.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(120, 366, 1040, 14);
  // Counter along the front, and the shop floor.
  paintPlanks(ctx, random, 96, 600, 1088, 30, 2, PALETTE.woodLight, PALETTE.woodDark, PALETTE.wood);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(96, 630, 1088, 8);
  // A small stove under the kettle, left of the counter.
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(168, 578, 88, 22);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(174, 570, 76, 10);
}

/**
 * Two painted-texture layers, drawn from the same seeded generator as the rest of the
 * scene (so the picture stays byte-stable): (1) short thick brush dabs across the sky,
 * the sea and the shop's wood — big and contrasty enough to still read when the cover
 * shrinks to 640 px; (2) a speckle of paper flecks over the whole field. The tile is
 * built on an offscreen canvas at paint time, exactly the way a data-URI texture tile
 * would be used, but without an async image load (a shot paints the moment it loads).
 */
function paintBrushTexture(ctx, random) {
  // Layer 1 — brush dabs.
  const skyColours = [PALETTE.skyMid, PALETTE.skyLow, PALETTE.horizon, '#e8a34c', '#2e5560'];
  for (let i = 0; i < 90; i += 1) {
    ctx.save();
    ctx.translate(range(random, 0, FIELD.width), range(random, 6, 424));
    ctx.rotate(range(random, -0.1, 0.1));
    ctx.globalAlpha = range(random, 0.10, 0.20);
    ctx.fillStyle = skyColours[i % skyColours.length];
    ctx.fillRect(-range(random, 40, 110) / 2, -range(random, 6, 13) / 2, range(random, 40, 110), range(random, 6, 13));
    ctx.restore();
  }
  const seaColours = [PALETTE.seaLight, PALETTE.tealDark, '#2e7f7a', '#e8a34c'];
  for (let i = 0; i < 40; i += 1) {
    ctx.save();
    ctx.translate(range(random, 0, FIELD.width), range(random, 432, 496));
    ctx.rotate(range(random, -0.06, 0.06));
    ctx.globalAlpha = range(random, 0.12, 0.22);
    ctx.fillStyle = seaColours[i % seaColours.length];
    ctx.fillRect(-range(random, 50, 130) / 2, -2, range(random, 50, 130), range(random, 4, 9));
    ctx.restore();
  }
  const woodColours = [PALETTE.woodLight, PALETTE.woodDark, '#8a6742', '#4a3220'];
  for (let i = 0; i < 70; i += 1) {
    ctx.save();
    ctx.translate(range(random, 100, 1180), range(random, 360, 596));
    ctx.rotate(range(random, -0.05, 0.05));
    ctx.globalAlpha = range(random, 0.10, 0.18);
    ctx.fillStyle = woodColours[i % woodColours.length];
    ctx.fillRect(-range(random, 30, 90) / 2, -range(random, 4, 9) / 2, range(random, 30, 90), range(random, 4, 9));
    ctx.restore();
  }
  // Layer 2 — paper flecks over the whole field.
  for (let i = 0; i < 700; i += 1) {
    ctx.globalAlpha = range(random, 0.04, 0.09);
    ctx.fillStyle = i % 3 === 0 ? '#fff6dd' : '#1a2e33';
    const s = range(random, 2, 4);
    ctx.fillRect(range(random, 0, FIELD.width), range(random, 0, FIELD.height), s, s);
  }
  ctx.globalAlpha = 1;
}

/** Paper grain over the whole scene, so the canvas reads as painted paper. */
function paintGrain(ctx, random) {
  for (let i = 0; i < 420; i += 1) {
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = i % 2 ? '#fff6dd' : '#1a2e33';
    ctx.fillRect(range(random, 0, FIELD.width), range(random, 0, FIELD.height), 2, 2);
  }
  ctx.globalAlpha = 1;
}

/** Paint the whole backdrop in order. The generator is seeded, so the picture is stable. */
export function paintScene(ctx, random) {
  paintSky(ctx, random);
  paintSea(ctx, random);
  paintCliff(ctx, random);
  paintShop(ctx, random);
  paintBrushTexture(ctx, random);
  paintGrain(ctx, random);
}

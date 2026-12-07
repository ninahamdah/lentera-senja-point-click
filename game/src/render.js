// The renderer: paints the game on one canvas. The painted backdrop is drawn once to an
// offscreen canvas (the seeded brush strokes never move); lanterns, Nara, hotspots and the
// interface are painted over it every frame, so a lit lantern's glow answers at once.

import { FIELD, FONT, FONT_DISPLAY, LANTERNS, LIGHT_ORDER, PALETTE, UI } from './config.js';
import { createRandom } from './random.js';
import { paintScene } from './scene.js';
import { drawLanterns } from './lanterns.js';
import { drawNara } from './character.js';
import { drawClock, drawHotspotAffordance, drawKettle } from './hotspots.js';
import { drawInventory } from './inventory.js';
import { memoryText } from './dialogue.js';

/** The finale's stars: fixed positions from their own seed, so the frame is stable. */
const STARS = (() => {
  const random = createRandom(99);
  const stars = [];
  for (let i = 0; i < 90; i += 1) {
    stars.push({
      x: random() * FIELD.width,
      y: random() * 300,
      r: 1 + random() * 1.6,
      a: 0.5 + random() * 0.5,
      sparkle: i % 9 === 0,
    });
  }
  return stars;
})();

/** Draw the finale's stars over the dusk sky (scene space, under the camera). */
function drawStars(ctx) {
  for (const star of STARS) {
    ctx.globalAlpha = star.a;
    ctx.fillStyle = '#ffe9a8';
    if (star.sparkle) {
      ctx.strokeStyle = '#ffe9a8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(star.x - 5, star.y);
      ctx.lineTo(star.x + 5, star.y);
      ctx.moveTo(star.x, star.y - 5);
      ctx.lineTo(star.x, star.y + 5);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_WON = 'won';

/** Wrap text to at most `lines` lines inside `width`. */
function wrapText(ctx, text, width, lines) {
  const words = text.split(' ');
  const out = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > width && line !== '') {
      out.push(line);
      line = word;
      if (out.length === lines - 1) {
        // Last line: keep the rest, trimming with an ellipsis when it still overflows.
        let rest = word;
        for (let i = words.indexOf(word) + 1; i < words.length; i += 1) rest += ` ${words[i]}`;
        while (ctx.measureText(`${rest}…`).width > width && rest.length > 4) rest = rest.slice(0, -2);
        out.push(rest);
        return out;
      }
    } else {
      line = test;
    }
  }
  if (line !== '') out.push(line);
  return out;
}

/** Create a renderer for a canvas: fixed 1280x800 logical area, scaled to the window. */
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const backdrop = document.createElement('canvas');
  backdrop.width = FIELD.width;
  backdrop.height = FIELD.height;
  paintScene(backdrop.getContext('2d'), createRandom(20261206));

  function resize() {
    const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
    canvas.width = Math.round(FIELD.width * scale);
    canvas.height = Math.round(FIELD.height * scale);
  }
  resize();
  window.addEventListener('resize', resize);

  /** Paint one frame. `world` holds the puzzle, the current line, the hover and the mouse.
   *  `world.camera` ({cx, cy, zoom}) frames the scene for a shot: the backdrop and the
   *  world objects are drawn under it, the HUD (ribbon, memory bar, dialogue, inventory,
   *  cursor label) always in the plain field transform. */
  function draw(world, time) {
    const scale = canvas.width / FIELD.width;
    const camera = world.camera ?? null;
    const toScreen = (p) => (camera
      ? { x: (p.x - camera.cx) * camera.zoom + FIELD.width / 2, y: (p.y - camera.cy) * camera.zoom + FIELD.height / 2 }
      : p);
    // Scene space.
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if (camera) {
      ctx.translate(FIELD.width / 2, FIELD.height / 2);
      ctx.scale(camera.zoom, camera.zoom);
      ctx.translate(-camera.cx, -camera.cy);
    }
    ctx.drawImage(backdrop, 0, 0);
    const { puzzle } = world;

    // Golden wash once the last lantern is lit.
    if (puzzle.won) {
      const wash = ctx.createRadialGradient(640, 320, 60, 640, 320, 700);
      wash.addColorStop(0, 'rgba(246, 196, 83, 0.20)');
      wash.addColorStop(1, 'rgba(246, 196, 83, 0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    }

    if (world.stars) drawStars(ctx);
    drawClock(ctx);
    drawLanterns(ctx, puzzle.lit, time);
    drawKettle(ctx, puzzle.steam, time, world.kettleScale ?? 1.3);
    const lean = puzzle.lastLit === 'amber' ? -1 : puzzle.lastLit === 'teal' ? 1 : 0;
    drawNara(ctx, lean, time);

    // Hotspot affordances on top of the scene.
    for (const spot of world.hotspots) {
      drawHotspotAffordance(ctx, spot, world.hover === spot.id, time);
    }

    // HUD space: back to the plain field transform.
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    // Win ribbon across the top of the scene.
    if (puzzle.won) {
      ctx.fillStyle = 'rgba(18, 38, 43, 0.92)';
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(390, 96, 500, 44, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe9a8';
      ctx.font = `bold 26px ${FONT_DISPLAY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('◆ SENJA TERSELAMATKAN ◆', 640, 119);
    }

    drawMemoryBar(ctx, puzzle);
    drawDialoguePanel(ctx, world.line);
    drawInventory(ctx, puzzle.selected);

    // The explanatory cursor label follows the mouse (in screen space under a camera).
    if (world.mouse && world.hoverLabel) {
      const label = world.hoverLabel;
      const mouse = toScreen(world.mouse);
      ctx.font = `bold 19px ${FONT}`;
      const w = ctx.measureText(label).width + 24;
      const lx = Math.min(Math.max(8, mouse.x + 18), FIELD.width - w - 8);
      const ly = Math.max(8, mouse.y - 40);
      ctx.fillStyle = 'rgba(18, 38, 43, 0.95)';
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(lx, ly, w, 30, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe9a8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + w / 2, ly + 16);
    }
  }

  return { draw, resize };
}

function drawMemoryBar(ctx, puzzle) {
  const { x, y, w, h } = UI.memoryBar;
  ctx.fillStyle = 'rgba(18, 38, 43, 0.88)';
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = `bold 20px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(memoryText(puzzle), x + 16, y + h / 2 + 1);
  // The remembered order as three icons at the bar's right end: filled and glowing
  // once lit, hollow until then — the order reads without a word of text.
  const icons = LIGHT_ORDER.map((id) => LANTERNS.find((l) => l.id === id));
  const r = 9;
  const gap = 30;
  const cy = y + h / 2;
  const cx0 = x + w - 16 - r - (icons.length - 1) * gap;
  icons.forEach((lantern, i) => {
    const cx = cx0 + i * gap;
    const lit = puzzle.lit.has(lantern.id);
    if (lit) {
      const glow = ctx.createRadialGradient(cx, cy, 1, cx, cy, r + 8);
      glow.addColorStop(0, lantern.glow);
      glow.addColorStop(1, 'rgba(246, 196, 83, 0)');
      ctx.globalAlpha = 0.7;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = lit ? lantern.colour : 'rgba(243, 230, 200, 0.16)';
    ctx.fill();
    ctx.strokeStyle = lit ? '#ffe9a8' : PALETTE.brassDark;
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

function drawDialoguePanel(ctx, line) {
  const { x, y, w, h } = UI.dialogue;
  ctx.fillStyle = PALETTE.panel;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  // Nara's name tag.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.roundRect(x + 14, y + 12, 78, 28, 7);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 19px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NARA', x + 53, y + 27);
  // The line itself, wrapped to two lines.
  ctx.fillStyle = PALETTE.text;
  ctx.font = `23px ${FONT}`;
  ctx.textAlign = 'left';
  const lines = wrapText(ctx, line, w - 32, 2);
  lines.forEach((text, i) => {
    ctx.fillText(text, x + 16, y + 58 + i * 27);
  });
}

// Boot and the one loop: input is read every frame, the lanterns flicker with the clock,
// steam rises, and the renderer paints what is there.
//
// ?seed=N fixes the painted backdrop. ?shot=cover|play|memory|finale (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets window.__shotReady.
//
// Playing: click a lantern to light it (matchbox in hand), click the brass key then the big
// lantern to open its locked glass door, click the kettle for tea and a hint, click the
// clock for the stopped time's story. Keys 1-3 jump between hotspots, Enter uses the focused
// one, K holds the key, M holds the matchbox.

import { FIELD, HOTSPOTS, LANTERNS, STEP } from './config.js';
import { createPuzzle, lanternName, litCount, nextLantern, useOnClock, useOnKettle, useOnLantern } from './puzzle.js';
import { lineFor, questLine } from './dialogue.js';
import { hotspotAt, lanternAt } from './hotspots.js';
import { inventoryAt } from './inventory.js';
import { ACTION_NEXT, ACTION_USE, createInput } from './input.js';
import { createRenderer, SCREEN_PLAY, SCREEN_WON } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const renderer = createRenderer(canvas);

/** The world the renderer draws: puzzle, hotspots, line, hover and mouse. */
function makeWorld(puzzle, line) {
  return {
    puzzle,
    hotspots: HOTSPOTS,
    line,
    hover: null,
    hoverLabel: null,
    mouse: null,
  };
}

/** What Nara says when the player uses a hotspot or lantern. */
function useAt(world, point) {
  const { puzzle } = world;
  const item = inventoryAt(point.x, point.y);
  if (item) {
    puzzle.selected = item.id;
    world.line = item.id === 'key'
      ? '“Kunci kuningan di tanganmu. Pintu kaca lentera besar bisa dibuka.”'
      : '“Kotak korek di tanganmu. Api siap menyalakan lentera.”';
    return;
  }
  const lantern = lanternAt(point.x, point.y, LANTERNS);
  if (lantern) {
    const result = useOnLantern(puzzle, lantern.id);
    world.line = lineFor(result.key, { puzzle, lantern: result.lantern });
    return;
  }
  const spot = hotspotAt(point.x, point.y);
  if (spot) {
    if (spot.id === 'kettle') {
      useOnKettle(puzzle);
      world.line = lineFor('kettle');
    } else if (spot.id === 'clock') {
      useOnClock(puzzle);
      world.line = lineFor('clock');
    } else {
      const result = useOnLantern(puzzle, 'big');
      world.line = lineFor(result.key, { puzzle, lantern: result.lantern });
    }
  }
}

/** The hover label for a point: what answers back there, if anything. */
function hoverFor(world, point) {
  if (!point) return { hover: null, hoverLabel: null };
  const item = inventoryAt(point.x, point.y);
  if (item) return { hover: item.id, hoverLabel: item.id === 'key' ? 'Pegang kunci' : 'Pegang korek' };
  const lantern = lanternAt(point.x, point.y, LANTERNS);
  if (lantern) {
    const lit = world.puzzle.lit.has(lantern.id);
    return { hover: 'lantern', hoverLabel: lit ? `${lanternName(lantern.id)} sudah menyala` : `Nyalakan ${lanternName(lantern.id)}` };
  }
  const spot = hotspotAt(point.x, point.y);
  if (spot) return { hover: spot.id, hoverLabel: spot.hint };
  return { hover: null, hoverLabel: null };
}

function runShot(name) {
  const world = stageShot(name);
  world.hotspots = HOTSPOTS;
  let painted = 0;
  function paint() {
    renderer.draw(world, 1.6);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  const puzzle = createPuzzle();
  const world = makeWorld(puzzle, questLine());
  let time = 0;
  let last = performance.now();

  function announce(message) {
    status.textContent = message;
  }

  function handleClick(point) {
    if (point) useAt(world, point);
  }

  function handleKeys() {
    const actions = input.takeActions();
    if (actions & ACTION_USE) {
      const spot = input.focusedHotspot();
      useAt(world, { x: spot.x, y: spot.y });
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    time += dt;
    if (puzzle.steam > 0) puzzle.steam = Math.max(0, puzzle.steam - dt * 0.12);
    handleKeys();
    handleClick(input.takeClick());
    const pointer = input.pointer();
    world.mouse = pointer;
    const hover = hoverFor(world, pointer);
    world.hover = hover.hover;
    world.hoverLabel = hover.hoverLabel;
    if (hover.hover && HOTSPOTS.some((s) => s.id === hover.hover)) input.focusHotspot(hover.hover);
    canvas.style.cursor = hover.hover ? 'pointer' : 'default';
    renderer.draw(world, time);
    if (puzzle.won) announce(`Senja terselamatkan. ${litCount(puzzle)} dari 3 lentera menyala.`);
  }

  announce('Lentera Senja. Klik lentera untuk menyalakannya, dalam urutan yang Nara ingat.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();

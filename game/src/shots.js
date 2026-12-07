// The screenshot scenes behind ?shot=cover|play|memory|finale. Each one sets the puzzle
// to a fixed state and picks Nara's line, so the frame is what real play looks like at
// that moment — and the same seed always gives the same frame.

import { LANTERNS } from './config.js';
import { createPuzzle } from './puzzle.js';
import { lineFor } from './dialogue.js';

/**
 * Stage the named scene and return the world it draws: the puzzle, Nara's line, the
 * hovered hotspot (or null) and the mouse position for the cursor label (or null).
 * Any other name stages the cover.
 */
export function stageShot(name) {
  const puzzle = createPuzzle();
  if (name === 'play') {
    puzzle.lit.add('amber');
    puzzle.lastLit = 'amber';
    puzzle.steam = 0.6;
    return {
      puzzle,
      line: lineFor('lit', { puzzle, lantern: 'amber' }),
      hover: 'kettle',
      hoverLabel: 'Tuangkan teh',
      mouse: { x: 210, y: 578 },
      // Close-up on the big lantern: 1.25x is the largest zoom that still keeps all
      // three hotspot rings and their label chips whole in frame (1.4x crops the
      // kettle's and the clock's labels off the edges — verified in the test render).
      // cy 460 (not 440) keeps the kettle's label chip clear of the dialogue panel.
      camera: { cx: 640, cy: 460, zoom: 1.25 },
    };
  }
  if (name === 'memory') {
    puzzle.lit.add('amber');
    puzzle.lit.add('big');
    puzzle.lastLit = 'big';
    puzzle.doorOpen = true;
    puzzle.selected = 'key';
    return {
      puzzle,
      line: '“Kau sudah menyalakan kuning dan besar. Nara mengingatnya — tinggal hijau.”',
      hover: 'clock',
      hoverLabel: 'Lihat jam',
      mouse: { x: 1052, y: 430 },
      // Panned left at 1.25x with the kettle drawn bigger in the foreground; the view
      // window (1024x640) stays inside the field, so the clock's ring and label stay whole.
      camera: { cx: 628, cy: 480, zoom: 1.25 },
      kettleScale: 1.8,
    };
  }
  if (name === 'finale') {
    for (const lantern of LANTERNS) puzzle.lit.add(lantern.id);
    puzzle.lastLit = 'teal';
    puzzle.doorOpen = true;
    puzzle.won = true;
    return {
      puzzle,
      line: lineFor('won'),
      hover: null,
      hoverLabel: null,
      mouse: null,
      // All three lanterns lit under a starry sky.
      stars: true,
    };
  }
  return {
    puzzle,
    line: lineFor('quest'),
    hover: 'lantern',
    hoverLabel: 'Nyalakan lentera',
    mouse: { x: 640, y: 440 },
  };
}

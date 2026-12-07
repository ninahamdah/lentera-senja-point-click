// The puzzle: light the three lanterns in the order Nara's story remembers —
// kuning, besar, hijau. The big lantern's glass door is locked: the brass key opens it.
// A lantern is lit with a match from the matchbox. Nara remembers every step, and a
// wrong lantern puts the lit ones out again (she tells the player the order once more).

import { LANTERNS, LIGHT_ORDER, ORDER_WORDS } from './config.js';

/** Fresh puzzle state: nothing lit, door shut, matchbox in hand. */
export function createPuzzle() {
  return {
    lit: new Set(),
    doorOpen: false,
    selected: 'match',
    mistakes: 0,
    won: false,
    lastLit: null,
    steam: 0,
  };
}

/** The next lantern in the remembered order, or null when all three are lit. */
export function nextLantern(puzzle) {
  for (const id of LIGHT_ORDER) {
    if (!puzzle.lit.has(id)) return id;
  }
  return null;
}

/** Name of a lantern id, for dialogue lines. */
export function lanternName(id) {
  return LANTERNS.find((l) => l.id === id).name;
}

/**
 * Use the selected inventory item on a lantern. Returns a dialogue key and whether
 * the world changed. `key` is the dialogue event the caller should show.
 */
export function useOnLantern(puzzle, id) {
  if (puzzle.won) return { key: 'already-won', changed: false };
  if (puzzle.lit.has(id)) return { key: 'already-lit', changed: false, lantern: id };
  if (id === 'big' && !puzzle.doorOpen) {
    if (puzzle.selected === 'key') {
      puzzle.doorOpen = true;
      return { key: 'door-opened', changed: true };
    }
    return { key: 'door-locked', changed: false };
  }
  if (puzzle.selected !== 'match') {
    return { key: 'need-match', changed: false };
  }
  if (nextLantern(puzzle) !== id) {
    puzzle.lit.clear();
    puzzle.mistakes += 1;
    puzzle.lastLit = null;
    return { key: 'wrong-order', changed: true, lantern: id };
  }
  puzzle.lit.add(id);
  puzzle.lastLit = id;
  if (puzzle.lit.size === LANTERNS.length) {
    puzzle.won = true;
    return { key: 'won', changed: true, lantern: id };
  }
  return { key: 'lit', changed: true, lantern: id };
}

/** Use the selected inventory item on the kettle: tea, steam and a hint. */
export function useOnKettle(puzzle) {
  puzzle.steam = 1;
  return { key: 'kettle', changed: true };
}

/** Use the selected inventory item on the clock: the stopped time's story. */
export function useOnClock(puzzle) {
  return { key: 'clock', changed: false };
}

/** How many lanterns are lit, for the memory bar. */
export function litCount(puzzle) {
  return puzzle.lit.size;
}

/** The remembered order, as words, for hints. */
export function orderWords() {
  return ORDER_WORDS;
}

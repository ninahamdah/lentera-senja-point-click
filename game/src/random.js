// A small seeded random generator (mulberry32): the same seed always paints the same
// brush strokes, so a screenshot staged twice is byte-identical.

/** Create a generator from an integer seed. */
export function createRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A value in [min, max) from a generator. */
export function range(random, min, max) {
  return min + random() * (max - min);
}

/** Pick one item from a list with a generator. */
export function pick(random, items) {
  return items[Math.floor(random() * items.length)];
}

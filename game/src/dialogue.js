// Nara's voice: every line she can say, keyed by event, and the memory bar that shows
// what she remembers — how many lanterns are lit, and which order the story keeps.

import { LANTERNS, ORDER_WORDS } from './config.js';
import { lanternName, litCount, nextLantern } from './puzzle.js';

const LINES = {
  quest: '“Tiga lentera harus menyala sebelum senja padam — ingat: kuning, besar, hijau.”',
  'door-locked': '“Pintu kaca lentera besar terkunci. Pakai kunci kuningan dulu, baru nyalakan.”',
  'door-opened': '“Krek! Pintu kaca terbuka. Sekarang nyalakan dengan korek.”',
  'need-match': '“Pilih kotak korek dulu — api hanya menyala dari korek.”',
  lit: (ctx) => {
    const left = 3 - litCount(ctx.puzzle);
    const next = nextLantern(ctx.puzzle);
    const nextPart = next ? ` — sesudah ini ${lanternName(next)}` : '';
    return `“${lanternName(ctx.lantern)} menyala! ${left} lagi${nextPart}.”`;
  },
  'already-lit': (ctx) => `“${lanternName(ctx.lantern)} sudah menyala. Nara mengingatnya.”`,
  'wrong-order': '“Bukan itu… apinya padam lagi. Ingat: kuning dulu, lalu besar, lalu hijau.”',
  kettle: '“Tehnya hangat. Uapnya naik membentuk urutan: kuning, besar, hijau — seperti senja kemarin.”',
  clock: '“Jam ini berhenti pukul enam lewat lima — saat lentera terakhir padam kemarin sore.”',
  won: '“Senja terselamatkan! Kedai ini tetap terang, dan Nara akan mengingat malam ini.”',
  'already-won': '“Semua lentera menyala. Senja terselamatkan — kedai ini tetap terang.”',
};

/**
 * The line Nara says for an event. `ctx` carries the puzzle and the lantern involved,
 * so the line can count what is lit and name the next lantern.
 */
export function lineFor(event, ctx = {}) {
  const entry = LINES[event];
  if (typeof entry === 'function') return entry(ctx);
  return entry ?? LINES.quest;
}

/** The memory bar's text: what Nara remembers right now (short names, so it fits the bar). */
export function memoryText(puzzle) {
  const lit = [...puzzle.lit].map((id) => LANTERNS.find((l) => l.id === id).short);
  const remembered = lit.length === 0 ? 'belum ada yang menyala' : lit.join(' → ');
  const next = nextLantern(puzzle);
  const nextPart = puzzle.won ? 'senja terselamatkan' : `berikutnya: ${lanternName(next)}`;
  return `Ingatan Nara — Lentera menyala: ${puzzle.lit.size}/3 · ${remembered} · ${nextPart} · urutan: ${ORDER_WORDS}`;
}

/** The quest line, shown on the cover before anything is lit. */
export function questLine() {
  return LINES.quest;
}

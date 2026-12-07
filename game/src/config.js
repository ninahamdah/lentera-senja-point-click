// Lentera Senja — every tuning number, colour and layout value in one place.
// The scene is a fixed 1280x800 logical area; the renderer scales it to the window,
// so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 800 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Dusk palette: warm amber against dark teal, painted watercolor/gouache. */
export const PALETTE = {
  skyTop: '#16323e',
  skyMid: '#2e5560',
  skyLow: '#c97e3f',
  horizon: '#e8a34c',
  sun: '#f6c453',
  sunCore: '#ffe9a8',
  sea: '#1d4a55',
  seaLight: '#e8a34c',
  cliff: '#3a2f28',
  cliffLight: '#5d4a38',
  wood: '#6b4a2f',
  woodDark: '#4a3220',
  woodLight: '#8a6742',
  roof: '#7a3b2e',
  roofDark: '#5c2b21',
  brass: '#c9973f',
  brassLight: '#f2c94c',
  brassDark: '#8a6420',
  teal: '#2e7f7a',
  tealDark: '#1d4a55',
  ink: '#12262b',
  paper: '#f3e6c8',
  panel: '#12262b',
  panelEdge: '#c9973f',
  text: '#f3e6c8',
  muted: '#b8a888',
  rose: '#c96a5e',
  steam: '#e8e0cc',
};

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';

/** The three lanterns and the order Nara's story remembers: amber, big, teal. */
export const LANTERNS = [
  { id: 'amber', name: 'Lentera Kuning', short: 'KUNING', x: 296, y: 420, r: 34, colour: '#f2c94c', glow: '#f6c453' },
  { id: 'big', name: 'Lentera Besar', short: 'BESAR', x: 640, y: 440, r: 62, colour: '#f2c94c', glow: '#ffcf5e' },
  { id: 'teal', name: 'Lentera Hijau', short: 'HIJAU', x: 960, y: 420, r: 34, colour: '#7fc4a8', glow: '#9fe0c0' },
];
export const LIGHT_ORDER = ['amber', 'big', 'teal'];
export const ORDER_WORDS = 'kuning, besar, hijau';

/** The three usable hotspots, in the order the scene lists them. */
export const HOTSPOTS = [
  { id: 'lantern', label: 'LENTERA BESAR', hint: 'Nyalakan lentera', x: 640, y: 440, r: 100 },
  { id: 'kettle', label: 'KETEL TEH', hint: 'Tuangkan teh', x: 210, y: 578, r: 72 },
  { id: 'clock', label: 'JAM DINDING', hint: 'Lihat jam', x: 1052, y: 430, r: 66 },
];

/** Where Nara, the shopkeeper, stands; her silhouette is drawn from these numbers. */
export const NARA = { x: 800, y: 648, height: 250, cloak: '#1d4a55', scarf: '#e8a34c', skin: '#d9a06b' };

/** The wall clock stopped at dusk: 6:05, the hour the last lantern went out. */
export const CLOCK_STOPPED = { hour: 6, minute: 5 };

/** Inventory: exactly two objects, in this order. */
export const INVENTORY = [
  { id: 'key', name: 'Kunci Kuningan', short: 'KUNCI' },
  { id: 'match', name: 'Kotak Korek', short: 'KOREK' },
];

/** Dialogue panel and inventory strip geometry (logical pixels). */
export const UI = {
  memoryBar: { x: 24, y: 14, w: 1232, h: 34 },
  dialogue: { x: 24, y: 692, w: 812, h: 96 },
  inventory: { x: 852, y: 692, w: 404, h: 96 },
  hotspotLabelH: 30,
};

/** Local-storage key for the best (fewest-mistake) finish. */
export const BEST_KEY = 'lentera-senja.best';

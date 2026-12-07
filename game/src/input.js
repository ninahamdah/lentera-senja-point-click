// Input: mouse position and clicks, and the keyboard. A click is delivered as a logical
// point (the canvas scales, the game does not). Keys 1-3 jump to the three hotspots,
// Enter/Space uses the focused one, K holds the key, M holds the matchbox.

import { FIELD, HOTSPOTS } from './config.js';

export const ACTION_USE = 1;
export const ACTION_NEXT = 2;

/** Attach listeners to a canvas; read the pointer and the queued actions each frame. */
export function createInput(canvas) {
  let mouse = { x: FIELD.width / 2, y: FIELD.height / 2, inside: false };
  let clicked = null;
  let actions = 0;
  let focusIndex = 0;

  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * FIELD.width,
      y: ((event.clientY - rect.top) / rect.height) * FIELD.height,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    mouse = { ...toLogical(event), inside: true };
  });
  canvas.addEventListener('mouseleave', () => {
    mouse = { ...mouse, inside: false };
  });
  canvas.addEventListener('click', (event) => {
    clicked = toLogical(event);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      actions |= ACTION_USE;
      event.preventDefault();
    } else if (event.key === 'Tab' || event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      focusIndex = (focusIndex + 1) % HOTSPOTS.length;
      actions |= ACTION_NEXT;
      event.preventDefault();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      focusIndex = (focusIndex + HOTSPOTS.length - 1) % HOTSPOTS.length;
      actions |= ACTION_NEXT;
      event.preventDefault();
    } else if (event.key === '1' || event.key === '2' || event.key === '3') {
      focusIndex = Number(event.key) - 1;
      actions |= ACTION_NEXT;
    }
  });

  return {
    /** The mouse position in logical pixels (or null when it left the canvas). */
    pointer() {
      return mouse.inside ? mouse : null;
    },
    /** The click since the last read, or null. */
    takeClick() {
      const point = clicked;
      clicked = null;
      return point;
    },
    /** Queued keyboard actions since the last read. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The hotspot the keyboard currently focuses. */
    focusedHotspot() {
      return HOTSPOTS[focusIndex];
    },
    /** Focus a hotspot by id (used when the mouse hovers one). */
    focusHotspot(id) {
      const index = HOTSPOTS.findIndex((spot) => spot.id === id);
      if (index >= 0) focusIndex = index;
    },
  };
}

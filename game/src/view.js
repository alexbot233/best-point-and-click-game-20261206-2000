// The viewport: the logical 1280x800 stage is scaled to fit the window and centred, with the
// surrounding margin painted the same deep ink as the room. It also turns real pointer pixels
// back into stage coordinates, so every hotspot and pocket is hit-tested in one space.

import { VIEW } from './config.js';
import { PALETTE } from './colors.js';

export function createView(canvas) {
  const state = {
    cssWidth: 0,
    cssHeight: 0,
    dpr: 1,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
  };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssWidth = Math.max(1, window.innerWidth);
    const cssHeight = Math.max(1, window.innerHeight);
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;
    state.cssWidth = cssWidth;
    state.cssHeight = cssHeight;
    state.dpr = dpr;
    state.scale = Math.min(cssWidth / VIEW.width, cssHeight / VIEW.height);
    state.offsetX = (cssWidth - VIEW.width * state.scale) / 2;
    state.offsetY = (cssHeight - VIEW.height * state.scale) / 2;
  }

  function begin(context) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    const factor = state.scale * state.dpr;
    context.setTransform(
      factor,
      0,
      0,
      factor,
      state.offsetX * state.dpr,
      state.offsetY * state.dpr,
    );
  }

  function toLogical(clientX, clientY) {
    return {
      x: (clientX - state.offsetX) / state.scale,
      y: (clientY - state.offsetY) / state.scale,
    };
  }

  resize();
  window.addEventListener('resize', resize);
  return { state, begin, toLogical, resize };
}

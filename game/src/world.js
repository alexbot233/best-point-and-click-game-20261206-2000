// The adventure's rules and state, with no drawing and no browser in it. The room has two small
// puzzles and a handful of clues; this file only remembers what Mira has found, what is in her
// pockets, which item (if any) she is holding, and what the scene should currently show.

import { MOON_CODE } from './config.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_WIN = 'win';

function freshFlags() {
  return {
    gearFound: false,
    keyFound: false,
    clueRead: false,
    machineFixed: false,
    drawerUnlocked: false,
    won: false,
    catWoke: false,
  };
}

export function createWorld() {
  const state = {
    phase: PHASE_TITLE,
    flags: freshFlags(),
    inventory: [],
    selectedItem: null,
    hovered: null,
    hoveredItem: null,
    pointer: { x: 640, y: 360 },
    showAllHotspots: false,
    code: MOON_CODE.slice(),
    machineHeat: 0,
    winClock: 0,
    toast: '',
    toastTime: 0,
    lastHotspot: null,
    lastHotspotAge: 0,
    soundOn: true,
  };

  function reset() {
    state.phase = PHASE_PLAY;
    state.flags = freshFlags();
    state.inventory.length = 0;
    state.selectedItem = null;
    state.hovered = null;
    state.hoveredItem = null;
    state.showAllHotspots = false;
    state.machineHeat = 0;
    state.winClock = 0;
    state.toast = '';
    state.toastTime = 0;
    state.lastHotspot = null;
    state.lastHotspotAge = 0;
  }

  function hasItem(id) {
    return state.inventory.includes(id);
  }

  function addItem(id) {
    if (hasItem(id)) return false;
    state.inventory.push(id);
    return true;
  }

  function removeItem(id) {
    const at = state.inventory.indexOf(id);
    if (at === -1) return false;
    state.inventory.splice(at, 1);
    if (state.selectedItem === id) state.selectedItem = null;
    return true;
  }

  function selectItem(id) {
    if (id !== null && !hasItem(id)) {
      state.selectedItem = null;
      return null;
    }
    state.selectedItem = state.selectedItem === id ? null : id;
    return state.selectedItem;
  }

  function rememberHotspot(id) {
    state.lastHotspot = id;
    state.lastHotspotAge = 0;
  }

  function toast(text) {
    state.toast = text;
    state.toastTime = 4;
  }

  /** Gently animate scene-wide values: the engine warming up, the victory glow, a toast's life. */
  function advance(dt) {
    const target = state.flags.machineFixed ? 1 : 0;
    state.machineHeat += (target - state.machineHeat) * Math.min(1, dt * 2.5);
    if (state.phase === PHASE_WIN) state.winClock += dt;
    if (state.toastTime > 0) state.toastTime = Math.max(0, state.toastTime - dt);
    if (state.lastHotspotAge !== undefined) state.lastHotspotAge += dt;
  }

  return Object.assign(state, {
    reset,
    hasItem,
    addItem,
    removeItem,
    selectItem,
    rememberHotspot,
    toast,
    advance,
  });
}

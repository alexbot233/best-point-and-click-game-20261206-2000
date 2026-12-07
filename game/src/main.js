// Boot, the clock and the click grammar. The loop reads the pointer, advances the typewriter and
// the engine's warm-up, and asks render.js for one frame. All story decisions live in puzzles.js;
// all browser events live in input.js. ?shot=scene|hotspots|dialogue|inventory|win stages a real
// state for the screenshots and freezes the clock so the frame is repeatable.

import { MAX_FRAME, SHOT_CLOCK } from './config.js';
import { PHASE_PLAY, PHASE_TITLE, PHASE_WIN, createWorld } from './world.js';
import { createDialogue } from './dialogue.js';
import { createAudio } from './audio.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { hotspotAt, hotspotById } from './hotspots.js';
import { inventorySlotAt } from './inventoryBar.js';
import { ITEM_ORDER } from './inventory.js';
import { interact, useItem } from './puzzles.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld();
const dialogue = createDialogue();
const audio = createAudio();
const renderer = createRenderer(canvas);
window.__moonlight = { world, dialogue, renderer };

let clock = 0;
let last = performance.now();
let shotFrozen = false;
let shotFrames = 0;

function announce(message) {
  if (status !== null) status.textContent = message;
}

function announceDialogue() {
  const line = dialogue.current();
  if (line !== null) {
    announce(`${line.speaker}: ${line.text}`);
    return;
  }
  if (world.phase === PHASE_WIN) {
    announce('You win. The workshop is yours. Click or press Space to play again.');
    return;
  }
  if (world.phase === PHASE_TITLE) {
    announce('The Moonlight Engine. Click or press Space to enter the workshop.');
    return;
  }
  if (world.selectedItem !== null) announce(`${world.selectedItem} selected. Click a hotspot to use it.`);
  else announce('Explore the workshop. Click a glowing hotspot, or press H for hints.');
}

function updateCursor() {
  let cursor = 'default';
  if (world.phase === PHASE_TITLE || world.phase === PHASE_WIN) cursor = 'pointer';
  else if (world.hoveredItem !== null) cursor = 'pointer';
  else if (world.hovered !== null) cursor = world.selectedItem === null ? 'pointer' : 'crosshair';
  else if (world.selectedItem !== null) cursor = 'crosshair';
  canvas.style.cursor = cursor;
}

function startGame() {
  world.reset();
  world.phase = PHASE_PLAY;
  dialogue.close();
  dialogue.say([
    {
      speaker: 'Mira',
      text: 'Dusk already! The city takes Grandfather\u2019s workshop at dawn unless I wake the Moonlight Engine.',
      mood: 'worried',
    },
    {
      speaker: 'Mira',
      text: 'The journal, the workbench, the cat. Then the engine and the locked drawer. One room, two treasures, one moon-code.',
      mood: 'wonder',
    },
  ]);
  clock = 0;
  world.machineHeat = 0;
  audio.unlockAudio();
  announceDialogue();
  updateCursor();
}

function activateHotspot(id) {
  if (world.phase !== PHASE_PLAY) return;
  const spot = hotspotById(id);
  if (spot === null) return;
  if (world.selectedItem !== null) useItem(world, dialogue, audio, world.selectedItem, id);
  else interact(world, dialogue, audio, id);
  world.rememberHotspot(id);
  announceDialogue();
  updateCursor();
}

function onMove(x, y) {
  if (shotFrozen) return;
  world.pointer.x = x;
  world.pointer.y = y;
  if (world.phase !== PHASE_PLAY) {
    world.hovered = null;
    world.hoveredItem = null;
    updateCursor();
    return;
  }
  const slot = inventorySlotAt(x, y);
  if (slot !== null && world.hasItem(slot.id)) {
    world.hoveredItem = slot.id;
    world.hovered = null;
    updateCursor();
    return;
  }
  world.hoveredItem = null;
  const spot = hotspotAt(x, y);
  world.hovered = spot === null ? null : spot.id;
  updateCursor();
}

function onDown(x, y, button) {
  audio.unlockAudio();
  if (button === 2) {
    if (world.phase === PHASE_PLAY && world.selectedItem !== null) {
      world.selectedItem = null;
      announce('Item put away.');
      updateCursor();
    }
    return;
  }
  if (shotFrozen) return;
  if (world.phase === PHASE_TITLE || world.phase === PHASE_WIN) {
    startGame();
    return;
  }

  const slot = inventorySlotAt(x, y);
  if (slot !== null && world.hasItem(slot.id)) {
    world.selectItem(slot.id);
    audio.click();
    announceDialogue();
    updateCursor();
    return;
  }

  if (dialogue.isOpen()) {
    dialogue.advance();
    audio.click();
    announceDialogue();
    updateCursor();
    return;
  }

  const spot = hotspotAt(x, y);
  if (spot !== null) {
    activateHotspot(spot.id);
    return;
  }

  if (world.selectedItem !== null) {
    world.selectedItem = null;
    audio.click();
    announce('Item put away.');
    updateCursor();
  }
}

function onLeave() {
  if (shotFrozen) return;
  world.hovered = null;
  world.hoveredItem = null;
  updateCursor();
}

function onKey(code) {
  audio.unlockAudio();
  if (shotFrozen) return true;

  if (code === 'Space' || code === 'Enter') {
    if (world.phase === PHASE_TITLE || world.phase === PHASE_WIN) startGame();
    else if (dialogue.isOpen()) {
      dialogue.advance();
      audio.click();
      announceDialogue();
      updateCursor();
    } else if (world.hovered !== null) activateHotspot(world.hovered);
    else {
      audio.click();
      announce('Hover a hotspot, then press Space to interact.');
    }
    return true;
  }

  if (code === 'Escape') {
    if (world.phase === PHASE_PLAY) {
      world.selectedItem = null;
      updateCursor();
      announceDialogue();
    }
    return true;
  }

  if (code === 'KeyR') {
    if (world.phase === PHASE_PLAY || world.phase === PHASE_WIN || world.phase === PHASE_TITLE) startGame();
    return true;
  }

  if (code === 'KeyH') {
    if (world.phase === PHASE_PLAY) {
      world.showAllHotspots = !world.showAllHotspots;
      announce(world.showAllHotspots ? 'Hotspot hints on. H hides them.' : 'Hotspot hints off.');
    }
    return true;
  }

  if (code === 'KeyM') {
    world.soundOn = !world.soundOn;
    audio.setEnabled(world.soundOn);
    announce(world.soundOn ? 'Sound on.' : 'Sound off.');
    return true;
  }

  if (code === 'Digit1' || code === 'Digit2') {
    if (world.phase === PHASE_PLAY) {
      const index = Number.parseInt(code.slice(5), 10) - 1;
      const id = ITEM_ORDER[index];
      if (id !== undefined && world.hasItem(id)) {
        world.selectItem(id);
        audio.click();
        announceDialogue();
        updateCursor();
      }
    }
    return true;
  }

  return false;
}

createInput(canvas, renderer.view, { move: onMove, down: onDown, leave: onLeave, key: onKey });

if (shot !== null) {
  stageShot(shot, world, dialogue);
  clock = SHOT_CLOCK;
  shotFrozen = true;
  shotFrames = 0;
  // Staged frames still describe themselves to assistive tech (and make the state inspectable).
  announceDialogue();
} else {
  world.phase = PHASE_TITLE;
  announceDialogue();
  updateCursor();
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(MAX_FRAME, Math.max(0, (now - last) / 1000));
  last = now;

  if (!shotFrozen) {
    clock += dt;
    world.advance(dt);
    dialogue.update(dt);
  }

  renderer.draw(world, dialogue, clock);

  if (shotFrozen) {
    shotFrames += 1;
    if (shotFrames >= 2) window.__shotReady = true;
  }
}

requestAnimationFrame(frame);

// The four staged scenes behind ?shot=scene|hotspots|dialogue|inventory. They place the real
// game state (inventory, flags, hover, dialogue) rather than drawing a separate mock-up, so every
// screenshot is a genuine render of the playable adventure. ?shot=win is kept for a quick look at
// the ending, though the submitted screenshots use the four play states.

import { PHASE_PLAY, PHASE_WIN } from './world.js';
import { hotspotById } from './hotspots.js';

function speak(dialogue, line) {
  dialogue.close();
  dialogue.say([line]);
  dialogue.complete();
}

function giveTreasures(world) {
  world.reset();
  world.phase = PHASE_PLAY;
  world.flags.gearFound = true;
  world.flags.keyFound = true;
  world.flags.clueRead = true;
  world.addItem('gear');
  world.addItem('key');
}

function aimAt(world, hotspotId) {
  const spot = hotspotById(hotspotId);
  world.hovered = hotspotId;
  world.hoveredItem = null;
  if (spot !== null) world.pointer = { x: spot.x + spot.width / 2, y: spot.y + spot.height / 2 };
}

export function stageShot(name, world, dialogue) {
  giveTreasures(world);

  if (name === 'hotspots') {
    // Every usable thing glows; the drawer keeps the strongest hover glow and name-chip.
    world.showAllHotspots = true;
    aimAt(world, 'drawer');
    dialogue.close();
    return;
  }

  if (name === 'dialogue') {
    // The journal's clue, in the Narrator's voice, with all three lines of the card in use.
    aimAt(world, 'bookshelf');
    world.showAllHotspots = false;
    speak(dialogue, {
      speaker: 'Narrator',
      text: 'A leather journal falls open at a page of diagrams. In the margin, in Grandfather\u2019s looping hand: \u201cThe engine sleeps without its brass heart. Its first turn writes the moon-code that wakes the little dial.\u201d',
      mood: 'calm',
    });
    return;
  }

  if (name === 'inventory') {
    // Both treasures on the pocket rail, the key selected, and the drawer offering its keyhole.
    world.selectedItem = 'key';
    world.showAllHotspots = false;
    dialogue.close();
    aimAt(world, 'drawer');
    world.hoveredItem = null;
    return;
  }

  if (name === 'win') {
    world.flags.machineFixed = true;
    world.flags.drawerUnlocked = true;
    world.flags.won = true;
    world.phase = PHASE_WIN;
    world.machineHeat = 1;
    world.winClock = 0.8;
    world.selectedItem = null;
    world.hovered = null;
    world.showAllHotspots = false;
    dialogue.close();
    return;
  }

  // The cover: a clean play frame showing the full room, Mira, and both treasures in the pockets.
  // No dialogue so the painted scene and character read clearly.
  world.hovered = null;
  world.hoveredItem = null;
  world.selectedItem = null;
  world.showAllHotspots = false;
  world.pointer = { x: 640, y: 360 };
  dialogue.close();
}

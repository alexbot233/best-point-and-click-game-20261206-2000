// The one painter. It composes the room in layers (background, props, Mira, atmosphere), then
// lays the interface on top: objective plaque, hotspot language, pockets and the dialogue card
// for play; a title card for the cover; a victory card for the win.

import { PHASE_PLAY, PHASE_TITLE, PHASE_WIN } from './world.js';
import { createView } from './view.js';
import { drawBackground } from './drawBackground.js';
import { drawProps } from './drawProps.js';
import { drawCharacter } from './character.js';
import { drawEffects, createAmbient } from './drawEffects.js';
import { drawObjectiveTracker } from './objectiveTracker.js';
import { drawHotspotFeedback } from './hotspotFeedback.js';
import { drawInventoryBar } from './inventoryBar.js';
import { drawDialogueBox } from './dialogueBox.js';
import { drawTitleScreen } from './titleScreen.js';
import { drawWinScreen } from './winScreen.js';

export function createRenderer(canvas) {
  const context = canvas.getContext('2d', { alpha: false });
  const view = createView(canvas);
  const ambient = createAmbient(20261206);

  function draw(world, dialogue, clock) {
    view.begin(context);

    drawBackground(context, world, clock);
    drawProps(context, world, clock);
    drawCharacter(context, world, clock);
    drawEffects(context, world, clock, ambient);

    if (world.phase === PHASE_PLAY) {
      drawObjectiveTracker(context, world, clock);
      drawHotspotFeedback(context, world, clock);
      drawInventoryBar(context, world, clock);
      if (dialogue.isOpen()) drawDialogueBox(context, dialogue, world, clock);
    } else if (world.phase === PHASE_TITLE) {
      drawTitleScreen(context, world, clock);
    } else if (world.phase === PHASE_WIN) {
      drawWinScreen(context, world, clock);
    }
  }

  return { draw, view };
}

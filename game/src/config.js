// Every fixed number the adventure needs, in one place. The game draws on a 1280x800 logical
// canvas (a 16:10 little stage) and the view scales that stage to whatever window it is given.
// Keeping the numbers here means the art files describe shapes, not screen sizes.

export const VIEW = { width: 1280, height: 800, sceneHeight: 704 };

/** The wooden pockets rail along the bottom of the stage. */
export const INVENTORY = {
  y: 704,
  height: 96,
  labelX: 34,
  slotSize: 66,
  slotGap: 14,
  firstSlotX: 176,
  slots: 6,
};

/** The dialogue card sits just above the pockets, leaving the painted room visible behind it.
 *  Four comfortable lines fit, so a longer journal clue is never clipped. */
export const DIALOGUE = {
  x: 300,
  y: 512,
  width: 736,
  height: 176,
  radius: 20,
  textX: 120,
  textY: 60,
  textWidth: 590,
  lineHeight: 28,
  maxLines: 4,
  speed: 64,
};

export const FONT = {
  ui: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  display: 'Georgia, "Palatino Linotype", "Book Antiqua", serif',
  mono: '"Cascadia Mono", "Consolas", "SFMono-Regular", monospace',
};

/** The moon-code the awakened engine displays: three brass rings in the drawer must match it. */
export const MOON_CODE = [3, 7, 2];

/** Longest frame the clock is allowed to advance; a hidden tab should not send the cat flying. */
export const MAX_FRAME = 0.05;

/** A little pre-baked clock for screenshot scenes, so staged frames are repeatable. */
export const SHOT_CLOCK = 4.25;

/** Hints fade in after this many seconds of puttering around the room. */
export const HINT_DELAY = 16;

/** Pockets and dialogue keys. */
export const KEY_HINTS = { deselect: 'Escape', hints: 'H', restart: 'R', sound: 'M' };

export const GAME_TITLE = 'The Moonlight Engine';
export const GAME_SUBTITLE = 'A point-and-click workshop mystery';

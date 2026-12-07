// The dialogue queue and its typewriter. Puzzle actions push lines here; the dialogue card reads
// the current line, reveals it letter by letter, and a click finishes the line or moves on. The
// module knows nothing about canvas or sound.

import { DIALOGUE } from './config.js';

function normalise(lines) {
  return lines.map((line) => ({
    speaker: line.speaker ?? 'Mira',
    text: String(line.text ?? ''),
    mood: line.mood ?? 'calm',
  }));
}

export function createDialogue() {
  let lines = [];
  let index = 0;
  let revealed = 0;
  let open = false;

  function say(next) {
    lines = normalise(next).filter((line) => line.text.length > 0);
    index = 0;
    revealed = 0;
    open = lines.length > 0;
  }

  function close() {
    open = false;
    lines = [];
    index = 0;
    revealed = 0;
  }

  function update(dt) {
    if (!open) return;
    const line = lines[index];
    if (line === undefined) return;
    revealed = Math.min(line.text.length, revealed + dt * DIALOGUE.speed);
  }

  function isComplete() {
    if (!open) return true;
    const line = lines[index];
    return line === undefined || revealed >= line.text.length;
  }

  function advance() {
    if (!open) return false;
    if (!isComplete()) {
      revealed = lines[index].text.length;
      return true;
    }
    if (index + 1 < lines.length) {
      index += 1;
      revealed = 0;
      return true;
    }
    close();
    return false;
  }

  function complete() {
    if (!open) return;
    revealed = lines[index].text.length;
  }

  function current() {
    if (!open) return null;
    const line = lines[index];
    if (line === undefined) return null;
    return {
      speaker: line.speaker,
      mood: line.mood,
      text: line.text,
      visible: line.text.slice(0, Math.floor(revealed)),
      complete: revealed >= line.text.length,
      index,
      count: lines.length,
    };
  }

  function isOpen() {
    return open;
  }

  return { say, close, update, advance, complete, current, isOpen, isComplete };
}

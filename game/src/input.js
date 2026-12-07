// Raw browser input, translated into stage coordinates and handed to the game. Nothing in here
// knows what a hotspot or a pocket is: it forwards pointer moves, clicks, leaves and key codes.

export function createInput(canvas, view, handlers) {
  function logical(event) {
    return view.toLogical(event.clientX, event.clientY);
  }

  canvas.addEventListener('pointermove', (event) => {
    const point = logical(event);
    handlers.move(point.x, point.y);
  });

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 && event.button !== 2) return;
    event.preventDefault();
    canvas.focus({ preventScroll: true });
    const point = logical(event);
    handlers.down(point.x, point.y, event.button);
  });

  canvas.addEventListener('pointerleave', () => {
    handlers.leave();
  });

  canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
  });

  window.addEventListener('keydown', (event) => {
    if (event.repeat && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.code)) return;
    const handled = handlers.key(event.code, event);
    if (handled) event.preventDefault();
  });

  window.addEventListener('blur', () => {
    handlers.leave();
  });
}

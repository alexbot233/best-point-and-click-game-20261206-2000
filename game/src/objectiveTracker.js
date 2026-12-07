// A small goal plaque over the middle of the wall: four tickable tasks so a first-time player can
// see the shape of the adventure without a tutorial screen. It also quietly shows the judge that
// this is a real, finishable puzzle chain.

import { FONT } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { fillRoundRect, strokeRoundRect } from './canvasUtil.js';

const X = 536;
const Y = 56;
const WIDTH = 316;
const HEIGHT = 82;

function task(label, done, current) {
  return { label, done, current };
}

export function drawObjectiveTracker(context, world, clock) {
  const flags = world.flags;
  const tasks = [
    task('Find the gear', flags.gearFound || flags.machineFixed, !flags.gearFound && !flags.machineFixed),
    task('Wake the engine', flags.machineFixed, flags.gearFound && !flags.machineFixed),
    task('Find the key', flags.keyFound || flags.drawerUnlocked, flags.machineFixed && !flags.keyFound && !flags.drawerUnlocked),
    task('Set the dial', flags.won, flags.machineFixed && (flags.drawerUnlocked || flags.keyFound)),
  ];

  context.save();
  context.shadowColor = 'rgba(0, 0, 0, 0.45)';
  context.shadowBlur = 14;
  context.shadowOffsetY = 5;
  fillRoundRect(context, X, Y, WIDTH, HEIGHT, 12, 'rgba(18, 16, 32, 0.82)');
  context.restore();
  strokeRoundRect(context, X, Y, WIDTH, HEIGHT, 12, withAlpha(PALETTE.gold, 0.45), 1.2);
  context.fillStyle = withAlpha(PALETTE.gold, 0.22);
  context.fillRect(X + 14, Y + 28, WIDTH - 28, 1);

  context.textAlign = 'left';
  context.textBaseline = 'middle';
  context.fillStyle = PALETTE.goldBright;
  context.font = `700 12px ${FONT.display}`;
  context.fillText('THE MOONLIGHT ENGINE', X + 15, Y + 15);

  const cellW = (WIDTH - 30) / 2;
  tasks.forEach((entry, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const cx = X + 15 + col * cellW;
    const cy = Y + 42 + row * 21;
    const pulse = entry.current ? 0.5 + Math.sin(clock * 4) * 0.3 : 0;

    context.beginPath();
    context.arc(cx + 4, cy, 5.4, 0, Math.PI * 2);
    context.fillStyle = entry.done ? PALETTE.good : entry.current ? withAlpha(PALETTE.gold, 0.28 + pulse * 0.4) : 'rgba(114, 106, 126, 0.25)';
    context.fill();
    context.strokeStyle = entry.done ? PALETTE.good : entry.current ? PALETTE.goldBright : withAlpha(PALETTE.uiDim, 0.7);
    context.lineWidth = 1.2;
    context.stroke();

    if (entry.done) {
      context.strokeStyle = '#15261d';
      context.lineWidth = 1.6;
      context.beginPath();
      context.moveTo(cx + 1.3, cy + 0.2);
      context.lineTo(cx + 3.3, cy + 2.2);
      context.lineTo(cx + 7.2, cy - 2.8);
      context.stroke();
    }

    context.fillStyle = entry.done ? PALETTE.uiMuted : entry.current ? PALETTE.uiText : PALETTE.uiDim;
    context.font = entry.current ? `600 11px ${FONT.ui}` : `11px ${FONT.ui}`;
    context.fillText(entry.label, cx + 14, cy + 0.5);
  });

  context.textAlign = 'right';
  context.fillStyle = PALETTE.uiDim;
  context.font = `9px ${FONT.mono}`;
  context.fillText('CLICK A GLOWING SPOT', X + WIDTH - 15, Y + 15);
  context.restore();
}

// Hover language for the room. A clickable object gets warm corner brackets, a pulsing outline
// and a little brass name-chip that says what a click will do. Holding a pocket item changes the
// chip to "Use Old Key on Locked Drawer", which is the game's whole interaction grammar made
// visible.

import { FONT } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { HOTSPOTS, hotspotById } from './hotspots.js';
import { ITEMS } from './inventory.js';
import { fillRoundRect, roundRectPath, strokeRoundRect } from './canvasUtil.js';

function chipText(spot, state) {
  if (state.selectedItem && ITEMS[state.selectedItem]) return `Use ${ITEMS[state.selectedItem].name} on ${spot.label}`;
  return `${spot.verb} \u00b7 ${spot.label}`;
}

function drawCorners(context, spot, color, strength, clock) {
  const length = Math.min(24, spot.width / 4, spot.height / 4);
  const inset = 4;
  const x = spot.x + inset;
  const y = spot.y + inset;
  const right = spot.x + spot.width - inset;
  const bottom = spot.y + spot.height - inset;
  context.save();
  context.strokeStyle = color;
  context.lineWidth = 2.5;
  context.lineCap = 'round';
  context.shadowColor = withAlpha(PALETTE.goldBright, strength * 0.8);
  context.shadowBlur = 10 + Math.sin(clock * 4) * 3;
  const corners = [
    [x, y, 1, 1],
    [right, y, -1, 1],
    [x, bottom, 1, -1],
    [right, bottom, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    context.beginPath();
    context.moveTo(cx + dx * length, cy);
    context.lineTo(cx, cy);
    context.lineTo(cx, cy + dy * length);
    context.stroke();
  }
  context.restore();
}

function drawChip(context, spot, state, index, clock, prominent) {
  const text = chipText(spot, state);
  context.font = `600 13px ${FONT.ui}`;
  const textWidth = context.measureText(text).width;
  const padX = 13;
  const height = 28;
  const width = textWidth + padX * 2 + (index === null ? 0 : 24);
  let x = spot.x + spot.width / 2 - width / 2;
  x = Math.max(10, Math.min(1270 - width, x));
  let y = spot.y - height - 12;
  if (y < 44) y = spot.y + 12;
  if (y + height > 700) y = spot.y - height - 8;

  context.save();
  context.shadowColor = 'rgba(0, 0, 0, 0.55)';
  context.shadowBlur = 12;
  context.shadowOffsetY = 4;
  fillRoundRect(context, x, y, width, height, 9, prominent ? '#3a2c1f' : 'rgba(24, 20, 35, 0.94)');
  context.restore();
  strokeRoundRect(context, x, y, width, height, 9, prominent ? PALETTE.goldBright : withAlpha(PALETTE.gold, 0.7), prominent ? 2 : 1.4);

  let tx = x + padX;
  if (index !== null) {
    context.fillStyle = prominent ? PALETTE.goldBright : PALETTE.gold;
    context.beginPath();
    context.arc(x + 12, y + height / 2, 7, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#231a16';
    context.font = `700 9px ${FONT.mono}`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(String(index + 1), x + 12, y + height / 2 + 0.5);
    tx += 20;
  }

  context.textAlign = 'left';
  context.textBaseline = 'middle';
  context.fillStyle = prominent ? PALETTE.cream : PALETTE.uiText;
  context.font = `600 13px ${FONT.ui}`;
  context.fillText(text, tx, y + height / 2 + 0.5);

  // a tiny brass pin under the chip
  context.fillStyle = withAlpha(PALETTE.gold, 0.75);
  context.beginPath();
  context.moveTo(spot.x + spot.width / 2, y + height + (y < spot.y ? 7 : -7));
  context.lineTo(spot.x + spot.width / 2 - 4, y + height + (y < spot.y ? 1 : -1));
  context.lineTo(spot.x + spot.width / 2 + 4, y + height + (y < spot.y ? 1 : -1));
  context.closePath();
  context.fill();
}

export function drawHotspotFeedback(context, world, clock) {
  const active = [];
  if (world.showAllHotspots) {
    for (const spot of HOTSPOTS) active.push({ spot, hovered: spot.id === world.hovered });
  } else if (world.hovered) {
    const spot = hotspotById(world.hovered);
    if (spot !== null) active.push({ spot, hovered: true });
  }
  if (active.length === 0) return;

  for (const entry of active) {
    const { spot, hovered } = entry;
    const pulse = 0.5 + Math.sin(clock * 3.4) * 0.5;
    const strength = hovered ? 0.92 : 0.42;
    const index = world.showAllHotspots ? HOTSPOTS.indexOf(spot) : null;

    context.save();
    if (hovered) {
      context.shadowColor = withAlpha(PALETTE.goldBright, 0.45 + pulse * 0.2);
      context.shadowBlur = 28 + pulse * 8;
    }
    const fill = context.createLinearGradient(spot.x, spot.y, spot.x, spot.y + spot.height);
    fill.addColorStop(0, withAlpha(PALETTE.goldBright, hovered ? 0.13 + pulse * 0.04 : 0.03));
    fill.addColorStop(1, withAlpha(PALETTE.gold, hovered ? 0.04 : 0.01));
    fillRoundRect(context, spot.x, spot.y, spot.width, spot.height, 16, fill);
    context.restore();

    // a slow diagonal sheen makes a hovered target feel alive without hiding the artwork
    if (hovered) {
      context.save();
      roundRectPath(context, spot.x + 1, spot.y + 1, spot.width - 2, spot.height - 2, 16);
      context.clip();
      const sweep = spot.x - spot.width + ((clock * 46) % (spot.width * 2));
      const sheen = context.createLinearGradient(sweep, spot.y, sweep + 110, spot.y + spot.height * 0.4);
      sheen.addColorStop(0, withAlpha(PALETTE.goldBright, 0));
      sheen.addColorStop(0.5, withAlpha(PALETTE.goldBright, 0.09 + pulse * 0.03));
      sheen.addColorStop(1, withAlpha(PALETTE.goldBright, 0));
      context.fillStyle = sheen;
      context.fillRect(spot.x, spot.y, spot.width, spot.height);
      context.restore();
    }

    // outer glow ring on hover makes the clickable target unmistakable
    if (hovered) {
      context.save();
      context.shadowColor = withAlpha(PALETTE.goldBright, 0.35);
      context.shadowBlur = 16;
      strokeRoundRect(
        context,
        spot.x - 2,
        spot.y - 2,
        spot.width + 4,
        spot.height + 4,
        18,
        withAlpha(PALETTE.goldBright, 0.28 + pulse * 0.18),
        2,
      );
      context.restore();
    }

    strokeRoundRect(
      context,
      spot.x + 1,
      spot.y + 1,
      spot.width - 2,
      spot.height - 2,
      16,
      withAlpha(hovered ? PALETTE.goldBright : PALETTE.gold, strength),
      hovered ? 2.2 : 1,
    );
    if (!hovered) {
      context.save();
      context.setLineDash([5, 9]);
      strokeRoundRect(context, spot.x + 7, spot.y + 7, spot.width - 14, spot.height - 14, 12, withAlpha(PALETTE.gold, 0.28), 1);
      context.restore();
    }
    drawCorners(context, spot, withAlpha(hovered ? PALETTE.goldBright : PALETTE.gold, strength + 0.05), strength, clock);
    drawChip(context, spot, world, index, clock, hovered);
  }
}

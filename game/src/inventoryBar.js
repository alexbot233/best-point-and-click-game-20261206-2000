// The pocket rail: six wooden slots, two findable treasures, a selected-item glow and a little
// instruction line. It owns both the drawing and the slot hit test, so the pixels and the clicks
// can never disagree.

import { FONT, INVENTORY } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { ITEMS, ITEM_ORDER } from './inventory.js';
import { drawGlint, fillRoundRect, strokeRoundRect, wrapText } from './canvasUtil.js';

function slotRect(index) {
  return {
    x: INVENTORY.firstSlotX + index * (INVENTORY.slotSize + INVENTORY.slotGap),
    y: INVENTORY.y + 15,
    width: INVENTORY.slotSize,
    height: INVENTORY.slotSize,
  };
}

export function inventorySlotAt(x, y) {
  if (y < INVENTORY.y || y > INVENTORY.y + INVENTORY.height) return null;
  for (let index = 0; index < INVENTORY.slots; index += 1) {
    const rect = slotRect(index);
    if (x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height) {
      const id = ITEM_ORDER[index];
      return id === undefined ? null : { id, index };
    }
  }
  return null;
}

function drawGearIcon(context, x, y, scale, clock) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  context.rotate(clock * 0.18);
  const teeth = 8;
  context.beginPath();
  for (let i = 0; i < teeth * 2; i += 1) {
    const angle = (i * Math.PI) / teeth;
    const radius = i % 2 === 0 ? 23 : 17;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  context.closePath();
  const metal = context.createLinearGradient(-20, -20, 20, 20);
  metal.addColorStop(0, '#ffe19a');
  metal.addColorStop(0.45, PALETTE.brass);
  metal.addColorStop(1, PALETTE.brassDark);
  context.fillStyle = metal;
  context.fill();
  context.strokeStyle = '#6b461c';
  context.lineWidth = 2;
  context.stroke();
  context.beginPath();
  context.arc(0, 0, 8, 0, Math.PI * 2);
  context.fillStyle = '#3c2718';
  context.fill();
  context.beginPath();
  context.arc(-7, -8, 4, 0, Math.PI * 2);
  context.fillStyle = 'rgba(255, 245, 200, 0.75)';
  context.fill();
  context.restore();
}

function drawKeyIcon(context, x, y, scale) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  context.rotate(-0.42);
  context.strokeStyle = '#6b4b21';
  context.fillStyle = '#d7b264';
  context.lineWidth = 5;
  context.lineCap = 'round';
  context.beginPath();
  context.arc(-8, -7, 9, 0, Math.PI * 2);
  context.stroke();
  context.lineWidth = 2.5;
  context.strokeStyle = '#f4d992';
  context.beginPath();
  context.arc(-8, -7, 5.5, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = '#d7b264';
  context.beginPath();
  context.moveTo(-2, -1);
  context.lineTo(18, 17);
  context.lineTo(23, 12);
  context.lineTo(3, -6);
  context.closePath();
  context.fill();
  context.strokeStyle = '#6b4b21';
  context.lineWidth = 2;
  context.stroke();
  context.fillRect(10, 10, 9, 5);
  context.fillRect(15, 15, 6, 5);
  context.restore();
}

function drawItemIcon(context, id, x, y, clock) {
  if (id === 'gear') drawGearIcon(context, x, y, 1, clock);
  else if (id === 'key') drawKeyIcon(context, x, y, 1.15);
}

function drawPocketLabel(context, state, clock) {
  const x = INVENTORY.labelX;
  const y = INVENTORY.y + 30;
  context.save();
  context.translate(x, y + 26);
  context.fillStyle = PALETTE.woodDark;
  context.strokeStyle = PALETTE.brassDark;
  context.lineWidth = 2;
  context.beginPath();
  context.arc(0, 0, 22, 0, Math.PI * 2);
  context.fill();
  context.stroke();
  context.strokeStyle = PALETTE.gold;
  context.lineWidth = 2.5;
  context.beginPath();
  context.moveTo(-10, -6);
  context.lineTo(10, -6);
  context.lineTo(13, 8);
  context.lineTo(-13, 8);
  context.closePath();
  context.stroke();
  context.beginPath();
  context.moveTo(-6, -6);
  context.quadraticCurveTo(0, -14, 6, -6);
  context.stroke();
  context.restore();

  context.textAlign = 'left';
  context.textBaseline = 'alphabetic';
  context.fillStyle = PALETTE.gold;
  context.font = `700 18px ${FONT.ui}`;
  context.fillText('POCKETS', x + 30, y + 18);
  context.fillStyle = PALETTE.uiMuted;
  context.font = `12px ${FONT.ui}`;
  context.fillText(`${state.inventory.length} ${state.inventory.length === 1 ? 'treasure' : 'treasures'}`, x + 30, y + 36);
}

function drawInfo(context, state) {
  const x = 690;
  const y = INVENTORY.y + 27;
  const width = 552;
  let title = 'Nothing in hand';
  let body = 'Click a pocket, then click a hotspot to use its treasure.';
  if (state.selectedItem && ITEMS[state.selectedItem]) {
    const item = ITEMS[state.selectedItem];
    title = `Holding: ${item.name}`;
    body = `${item.useLine}  Esc puts it away.`;
  } else if (state.hoveredItem && ITEMS[state.hoveredItem]) {
    const item = ITEMS[state.hoveredItem];
    title = item.name;
    body = item.description;
  }

  context.textAlign = 'left';
  context.textBaseline = 'alphabetic';
  context.fillStyle = state.selectedItem ? PALETTE.goldBright : PALETTE.cream;
  context.font = `700 16px ${FONT.ui}`;
  context.fillText(title, x, y);

  context.fillStyle = PALETTE.uiMuted;
  context.font = `13px ${FONT.ui}`;
  const lines = wrapText(context, body, width).slice(0, 2);
  lines.forEach((line, index) => context.fillText(line, x, y + 21 + index * 17));

  context.fillStyle = PALETTE.uiDim;
  context.font = `11px ${FONT.mono}`;
  context.fillText('1-2 select  •  Esc deselect  •  H hints  •  M sound', x, INVENTORY.y + 79);
}

export function drawInventoryBar(context, state, clock) {
  const y = INVENTORY.y;
  const { width, height } = INVENTORY;

  const wood = context.createLinearGradient(0, y, 0, y + height);
  wood.addColorStop(0, '#3d2a2d');
  wood.addColorStop(0.12, '#2a1c23');
  wood.addColorStop(0.6, '#20161d');
  wood.addColorStop(1, '#140e14');
  context.fillStyle = wood;
  context.fillRect(0, y, width, height);

  context.fillStyle = PALETTE.goldDark;
  context.fillRect(0, y, width, 2);
  context.fillStyle = withAlpha(PALETTE.goldBright, 0.45);
  context.fillRect(0, y + 2, width, 1);
  context.fillStyle = withAlpha(PALETTE.ink, 0.75);
  context.fillRect(0, y + 4, width, 3);

  drawPocketLabel(context, state, clock);

  for (let index = 0; index < INVENTORY.slots; index += 1) {
    const rect = slotRect(index);
    const id = ITEM_ORDER[index];
    const occupied = id !== undefined && state.inventory.includes(id);
    const selected = occupied && state.selectedItem === id;
    const hovered = occupied && state.hoveredItem === id;

    if (selected) {
      context.save();
      context.shadowColor = PALETTE.goldBright;
      context.shadowBlur = 18;
      fillRoundRect(context, rect.x - 2, rect.y - 2, rect.width + 4, rect.height + 4, 12, withAlpha(PALETTE.gold, 0.22));
      context.restore();
    }

    fillRoundRect(context, rect.x, rect.y, rect.width, rect.height, 10, selected ? '#4a3824' : '#1a131b');
    strokeRoundRect(
      context,
      rect.x,
      rect.y,
      rect.width,
      rect.height,
      10,
      selected ? PALETTE.goldBright : hovered ? withAlpha(PALETTE.gold, 0.75) : withAlpha(PALETTE.brassDark, 0.9),
      selected ? 2.5 : 1.5,
    );
    fillRoundRect(context, rect.x + 2, rect.y + 2, rect.width - 4, 5, 3, withAlpha(PALETTE.cream, selected ? 0.16 : 0.06));

    if (occupied) {
      drawItemIcon(context, id, rect.x + rect.width / 2, rect.y + 29, clock);
      context.textAlign = 'center';
      context.textBaseline = 'alphabetic';
      context.fillStyle = selected ? PALETTE.goldBright : PALETTE.uiMuted;
      context.font = `600 10px ${FONT.ui}`;
      context.fillText(ITEMS[id].shortName.toUpperCase(), rect.x + rect.width / 2, rect.y + rect.height - 8);
      if (selected) drawGlint(context, rect.x + rect.width - 9, rect.y + 9, 5, 0.85 + Math.sin(clock * 6) * 0.15);
    } else {
      context.strokeStyle = withAlpha(PALETTE.uiDim, 0.45);
      context.lineWidth = 1;
      context.setLineDash([3, 4]);
      context.beginPath();
      context.moveTo(rect.x + 20, rect.y + rect.height / 2);
      context.lineTo(rect.x + rect.width - 20, rect.y + rect.height / 2);
      context.stroke();
      context.setLineDash([]);
    }
  }

  drawInfo(context, state);
}

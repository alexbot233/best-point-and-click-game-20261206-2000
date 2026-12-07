// The speaking card that floats above the pockets. It paints a little portrait, the speaker's
// name, the typewritten line and a click-for-more chevron. The queue itself lives in dialogue.js;
// this file is only the face of it.

import { DIALOGUE, FONT } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { fillRoundRect, strokeRoundRect, wrapText, drawStar } from './canvasUtil.js';

function drawMiraPortrait(context, x, y, radius, mood, clock) {
  context.save();
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.clip();

  const background = context.createRadialGradient(x - 8, y - 12, 6, x, y, radius);
  background.addColorStop(0, '#4f7f83');
  background.addColorStop(1, '#1b303c');
  context.fillStyle = background;
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2);

  // shoulders and scarf
  context.fillStyle = PALETTE.coatDark;
  context.beginPath();
  context.ellipse(x, y + radius * 1.1, radius * 0.92, radius * 0.72, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = PALETTE.scarf;
  context.beginPath();
  context.ellipse(x, y + radius * 0.52, radius * 0.55, radius * 0.2, 0, 0, Math.PI * 2);
  context.fill();

  // hair mass and face
  context.fillStyle = PALETTE.hair;
  context.beginPath();
  context.ellipse(x, y - 4, radius * 0.58, radius * 0.66, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = PALETTE.skin;
  context.beginPath();
  context.ellipse(x, y + 1, radius * 0.42, radius * 0.47, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = PALETTE.skinShade;
  context.beginPath();
  context.ellipse(x + radius * 0.16, y + radius * 0.18, radius * 0.24, radius * 0.18, 0.2, 0, Math.PI * 2);
  context.fill();

  // fringe
  context.fillStyle = PALETTE.hair;
  context.beginPath();
  context.moveTo(x - radius * 0.5, y - radius * 0.1);
  context.quadraticCurveTo(x - radius * 0.2, y - radius * 0.58, x + radius * 0.48, y - radius * 0.22);
  context.quadraticCurveTo(x + radius * 0.18, y - radius * 0.28, x - radius * 0.5, y - radius * 0.1);
  context.fill();

  // goggles on the forehead
  context.strokeStyle = PALETTE.brass;
  context.lineWidth = 2.4;
  context.beginPath();
  context.arc(x - radius * 0.2, y - radius * 0.25, radius * 0.17, 0, Math.PI * 2);
  context.stroke();
  context.beginPath();
  context.arc(x + radius * 0.2, y - radius * 0.25, radius * 0.17, 0, Math.PI * 2);
  context.stroke();
  context.beginPath();
  context.moveTo(x - radius * 0.04, y - radius * 0.25);
  context.lineTo(x + radius * 0.04, y - radius * 0.25);
  context.stroke();
  context.fillStyle = withAlpha(PALETTE.glowCool, 0.5);
  context.beginPath();
  context.arc(x - radius * 0.2, y - radius * 0.25, radius * 0.12, 0, Math.PI * 2);
  context.arc(x + radius * 0.2, y - radius * 0.25, radius * 0.12, 0, Math.PI * 2);
  context.fill();

  // eyes, with a blink now and then
  const blink = Math.sin(clock * 1.9 + 1.2) > 0.965;
  context.strokeStyle = '#2a1b26';
  context.lineWidth = 2.4;
  context.lineCap = 'round';
  if (blink) {
    context.beginPath();
    context.moveTo(x - radius * 0.26, y + radius * 0.01);
    context.lineTo(x - radius * 0.12, y + radius * 0.01);
    context.moveTo(x + radius * 0.12, y + radius * 0.01);
    context.lineTo(x + radius * 0.26, y + radius * 0.01);
    context.stroke();
  } else {
    context.fillStyle = '#261824';
    context.beginPath();
    context.ellipse(x - radius * 0.19, y + radius * 0.02, radius * 0.055, radius * 0.075, 0, 0, Math.PI * 2);
    context.ellipse(x + radius * 0.19, y + radius * 0.02, radius * 0.055, radius * 0.075, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#fff6d8';
    context.beginPath();
    context.arc(x - radius * 0.21, y - radius * 0.01, radius * 0.018, 0, Math.PI * 2);
    context.arc(x + radius * 0.17, y - radius * 0.01, radius * 0.018, 0, Math.PI * 2);
    context.fill();
  }

  // brows and mouth shift with the line's mood
  context.strokeStyle = '#3a2330';
  context.lineWidth = 1.8;
  const browLift = mood === 'worried' ? -3 : mood === 'wonder' ? -2 : 0;
  context.beginPath();
  context.moveTo(x - radius * 0.28, y - radius * 0.14 + browLift);
  context.lineTo(x - radius * 0.1, y - radius * 0.17 + browLift);
  context.moveTo(x + radius * 0.1, y - radius * 0.17 + browLift);
  context.lineTo(x + radius * 0.28, y - radius * 0.14 + browLift);
  context.stroke();
  context.strokeStyle = '#7c3f3f';
  context.lineWidth = 1.7;
  context.beginPath();
  if (mood === 'happy' || mood === 'wonder') {
    context.arc(x, y + radius * 0.15, radius * 0.12, 0.2, Math.PI - 0.2);
  } else if (mood === 'worried') {
    context.arc(x, y + radius * 0.29, radius * 0.1, Math.PI + 0.3, Math.PI * 2 - 0.3);
  } else {
    context.moveTo(x - radius * 0.08, y + radius * 0.22);
    context.quadraticCurveTo(x, y + radius * 0.25, x + radius * 0.08, y + radius * 0.22);
  }
  context.stroke();

  context.restore();

  context.strokeStyle = PALETTE.goldDark;
  context.lineWidth = 2;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.stroke();
  context.strokeStyle = withAlpha(PALETTE.goldBright, 0.55);
  context.lineWidth = 1;
  context.beginPath();
  context.arc(x, y, radius - 3, 0, Math.PI * 2);
  context.stroke();
}

function drawNarratorPortrait(context, x, y, radius, clock) {
  context.save();
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.clip();
  const sky = context.createLinearGradient(x, y - radius, x, y + radius);
  sky.addColorStop(0, '#1b2a55');
  sky.addColorStop(1, '#101426');
  context.fillStyle = sky;
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2);

  context.fillStyle = PALETTE.moon;
  context.beginPath();
  context.arc(x + 2, y - 2, radius * 0.4, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#1b2a55';
  context.beginPath();
  context.arc(x + radius * 0.23, y - radius * 0.15, radius * 0.36, 0, Math.PI * 2);
  context.fill();

  const twinkle = 0.55 + Math.sin(clock * 3) * 0.25;
  drawStar(context, x - radius * 0.34, y + radius * 0.24, 5, 1.8, 4, clock * 0.2, withAlpha(PALETTE.star, twinkle));
  drawStar(context, x + radius * 0.35, y + radius * 0.26, 3.6, 1.2, 4, clock * 0.3, withAlpha(PALETTE.star, 0.8));
  context.restore();

  context.strokeStyle = PALETTE.goldDark;
  context.lineWidth = 2;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.stroke();
}

export function drawDialogueBox(context, dialogue, state, clock) {
  const line = dialogue.current();
  if (line === null) return;
  const { x, y, width, height, radius } = DIALOGUE;
  const lift = Math.min(1, clock * 0.01);
  context.save();
  context.translate(0, (1 - lift) * 6);

  context.save();
  context.shadowColor = 'rgba(0, 0, 0, 0.6)';
  context.shadowBlur = 24;
  context.shadowOffsetY = 8;
  fillRoundRect(context, x, y, width, height, radius, PALETTE.uiPanel);
  context.restore();

  const sheen = context.createLinearGradient(x, y, x, y + height);
  sheen.addColorStop(0, withAlpha(PALETTE.nightSoft, 0.85));
  sheen.addColorStop(1, withAlpha(PALETTE.ink, 0.95));
  fillRoundRect(context, x + 3, y + 3, width - 6, height - 6, radius - 3, sheen);

  // Inner top sheen and bottom shade give the card the same painted depth as the room.
  const innerShade = context.createLinearGradient(x, y, x, y + height);
  innerShade.addColorStop(0, withAlpha(PALETTE.cream, 0.07));
  innerShade.addColorStop(0.16, withAlpha(PALETTE.cream, 0));
  innerShade.addColorStop(0.82, withAlpha(PALETTE.ink, 0));
  innerShade.addColorStop(1, withAlpha(PALETTE.ink, 0.4));
  fillRoundRect(context, x + 4, y + 4, width - 8, height - 8, radius - 4, innerShade);

  const cardGlow = context.createRadialGradient(x + 130, y + 34, 6, x + 130, y + 34, 300);
  cardGlow.addColorStop(0, withAlpha(PALETTE.goldBright, 0.06));
  cardGlow.addColorStop(1, withAlpha(PALETTE.goldBright, 0));
  fillRoundRect(context, x + 4, y + 4, width - 8, height - 8, radius - 4, cardGlow);

  strokeRoundRect(context, x, y, width, height, radius, PALETTE.goldDark, 3);
  strokeRoundRect(context, x + 5, y + 5, width - 10, height - 10, radius - 4, withAlpha(PALETTE.gold, 0.28), 1);

  // portrait and name plate
  const portraitX = x + 60;
  const portraitY = y + height / 2 + 1;
  const portraitRadius = 42;
  if (line.speaker === 'Narrator') drawNarratorPortrait(context, portraitX, portraitY, portraitRadius, clock);
  else drawMiraPortrait(context, portraitX, portraitY, portraitRadius, line.mood, clock);

  const plateX = x + 116;
  const name = line.speaker.toUpperCase();
  context.font = `700 14px ${FONT.display}`;
  const plateWidth = Math.max(138, context.measureText(name).width + 36);
  fillRoundRect(context, plateX, y + 17, plateWidth, 25, 8, '#2f2639');
  strokeRoundRect(context, plateX, y + 17, plateWidth, 25, 8, withAlpha(PALETTE.gold, 0.6), 1);
  context.fillStyle = PALETTE.gold;
  context.beginPath();
  context.arc(plateX + 13, y + 29.5, 3, 0, Math.PI * 2);
  context.fill();
  context.textAlign = 'left';
  context.textBaseline = 'middle';
  context.fillStyle = PALETTE.goldBright;
  context.font = `700 14px ${FONT.display}`;
  context.fillText(name, plateX + 23, y + 30);

  context.fillStyle = PALETTE.uiDim;
  context.font = `11px ${FONT.mono}`;
  context.textAlign = 'right';
  context.fillText(`${line.index + 1} / ${line.count}`, x + width - 26, y + 31);
  context.textAlign = 'left';

  // the spoken line: soft ink shadow, a brass margin rule and roomy leading. A hint of
  // tracking keeps long storybook sentences comfortable without shrinking the type.
  const textX = x + DIALOGUE.textX;
  const textY = y + DIALOGUE.textY;
  context.save();
  context.font = `20px ${FONT.ui}`;
  context.letterSpacing = '0.15px';
  const words = wrapText(context, line.visible, DIALOGUE.textWidth);
  const shown = words.slice(0, DIALOGUE.maxLines);
  context.fillStyle = withAlpha(PALETTE.gold, 0.55);
  context.fillRect(textX - 17, textY - 20, 3, Math.max(1, shown.length) * DIALOGUE.lineHeight - 6);
  context.shadowColor = 'rgba(0, 0, 0, 0.78)';
  context.shadowBlur = 5;
  context.shadowOffsetY = 1.5;
  context.fillStyle = PALETTE.uiText;
  context.textBaseline = 'alphabetic';
  context.textAlign = 'left';
  shown.forEach((word, index) => context.fillText(word, textX, textY + index * DIALOGUE.lineHeight));
  context.restore();

  if (line.complete) {
    const pulse = 0.6 + Math.sin(clock * 4.2) * 0.35;
    context.fillStyle = withAlpha(PALETTE.goldBright, pulse);
    context.font = `12px ${FONT.ui}`;
    context.textAlign = 'right';
    context.fillText(line.index + 1 < line.count ? 'click for more  \u25B8' : 'click to close  \u25B8', x + width - 24, y + height - 18);
    context.textAlign = 'left';
  } else {
    context.font = `20px ${FONT.ui}`;
    const caretX = textX + context.measureText(words[words.length - 1] ?? '').width + 2;
    const caretY = textY + Math.min(DIALOGUE.maxLines - 1, Math.max(0, words.length - 1)) * DIALOGUE.lineHeight;
    context.fillStyle = withAlpha(PALETTE.goldBright, 0.8);
    context.fillRect(caretX, caretY - 17, 2, 20);
  }

  context.restore();
}

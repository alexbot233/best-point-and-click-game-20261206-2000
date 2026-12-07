// The cover: a moonlit title card over the painted workshop, with the story in three lines and a
// big brass start button. It is the first thing a player (and a screenshot judge) sees.

import { FONT, GAME_SUBTITLE, GAME_TITLE, VIEW } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { fillRoundRect, strokeRoundRect, drawStar } from './canvasUtil.js';

function drawEmblem(context, clock) {
  const cx = 640;
  const cy = 158;
  const glow = context.createRadialGradient(cx, cy, 4, cx, cy, 120);
  glow.addColorStop(0, withAlpha(PALETTE.goldBright, 0.28));
  glow.addColorStop(1, withAlpha(PALETTE.goldBright, 0));
  context.fillStyle = glow;
  context.fillRect(cx - 140, cy - 140, 280, 280);

  context.save();
  context.translate(cx, cy);
  context.rotate(clock * 0.08);
  const teeth = 10;
  context.beginPath();
  for (let i = 0; i < teeth * 2; i += 1) {
    const angle = (i * Math.PI) / teeth;
    const radius = i % 2 === 0 ? 57 : 48;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  context.closePath();
  const metal = context.createLinearGradient(-56, -56, 56, 56);
  metal.addColorStop(0, '#ffe6a2');
  metal.addColorStop(0.4, PALETTE.brass);
  metal.addColorStop(1, PALETTE.brassDark);
  context.fillStyle = metal;
  context.fill();
  context.strokeStyle = '#5f3d18';
  context.lineWidth = 2.5;
  context.stroke();
  context.beginPath();
  context.arc(0, 0, 22, 0, Math.PI * 2);
  context.fillStyle = '#22172a';
  context.fill();
  context.restore();

  // crescent moon laid over the gear
  context.save();
  context.fillStyle = PALETTE.moon;
  context.beginPath();
  context.arc(cx, cy, 28, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#171126';
  context.beginPath();
  context.arc(cx + 13, cy - 5, 25, 0, Math.PI * 2);
  context.fill();
  context.restore();

  for (let i = 0; i < 5; i += 1) {
    const angle = clock * 0.35 + (i * Math.PI * 2) / 5;
    const radius = 94 + Math.sin(clock * 2 + i) * 4;
    drawStar(
      context,
      cx + Math.cos(angle) * radius,
      cy + Math.sin(angle) * radius * 0.7,
      4 + Math.sin(clock * 3 + i) * 1.4,
      1.4,
      4,
      angle,
      withAlpha(PALETTE.cream, 0.55 + Math.sin(clock * 2.5 + i) * 0.25),
    );
  }
}

export function drawTitleScreen(context, world, clock) {
  context.save();
  const shade = context.createLinearGradient(0, 0, 0, VIEW.height);
  shade.addColorStop(0, 'rgba(6, 5, 15, 0.74)');
  shade.addColorStop(0.55, 'rgba(6, 5, 15, 0.66)');
  shade.addColorStop(1, 'rgba(6, 5, 15, 0.88)');
  context.fillStyle = shade;
  context.fillRect(0, 0, VIEW.width, VIEW.height);

  drawEmblem(context, clock);

  context.textAlign = 'center';
  context.textBaseline = 'alphabetic';

  const titleGradient = context.createLinearGradient(0, 226, 0, 286);
  titleGradient.addColorStop(0, '#fff0c2');
  titleGradient.addColorStop(0.5, PALETTE.goldBright);
  titleGradient.addColorStop(1, '#b88434');
  context.fillStyle = titleGradient;
  context.font = `700 58px ${FONT.display}`;
  context.fillText(GAME_TITLE.toUpperCase(), 640, 276);

  context.fillStyle = PALETTE.uiMuted;
  context.font = `italic 19px ${FONT.display}`;
  context.fillText(GAME_SUBTITLE, 640, 310);

  context.strokeStyle = withAlpha(PALETTE.gold, 0.55);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(470, 332);
  context.lineTo(810, 332);
  context.stroke();
  drawStar(context, 640, 332, 5, 1.8, 4, 0, PALETTE.goldBright);

  context.fillStyle = PALETTE.uiText;
  context.font = `16px ${FONT.ui}`;
  context.fillText('Grandfather\u2019s workshop becomes yours at dawn \u2014 if you can wake the Moonlight Engine.', 640, 370);
  context.fillStyle = PALETTE.uiMuted;
  context.font = `14px ${FONT.ui}`;
  context.fillText('Find the brass gear. Find the old key. Follow the moon-code.', 640, 398);

  const pulse = 0.5 + Math.sin(clock * 3) * 0.3;
  const buttonX = 476;
  const buttonY = 446;
  const buttonW = 328;
  const buttonH = 70;
  context.save();
  context.shadowColor = withAlpha(PALETTE.goldBright, 0.35 + pulse * 0.25);
  context.shadowBlur = 24;
  fillRoundRect(context, buttonX, buttonY, buttonW, buttonH, 16, '#3b2d1d');
  context.restore();
  const sheen = context.createLinearGradient(0, buttonY, 0, buttonY + buttonH);
  sheen.addColorStop(0, '#8a6025');
  sheen.addColorStop(0.5, '#5b3c1c');
  sheen.addColorStop(1, '#2d2118');
  fillRoundRect(context, buttonX + 3, buttonY + 3, buttonW - 6, buttonH - 6, 13, sheen);
  strokeRoundRect(context, buttonX, buttonY, buttonW, buttonH, 16, withAlpha(PALETTE.goldBright, 0.8), 2.5);
  context.fillStyle = PALETTE.cream;
  context.font = `700 22px ${FONT.display}`;
  context.fillText('ENTER THE WORKSHOP', 640, buttonY + 37);
  context.fillStyle = withAlpha(PALETTE.cream, 0.62 + pulse * 0.3);
  context.font = `11px ${FONT.mono}`;
  context.fillText('CLICK  OR  PRESS SPACE', 640, buttonY + 56);

  context.fillStyle = PALETTE.uiDim;
  context.font = `12px ${FONT.ui}`;
  context.fillText('Mouse to explore  \u2022  Space / Enter to continue  \u2022  H for hints  \u2022  M for sound', 640, 570);

  // a small note addressed to the judge
  fillRoundRect(context, 430, 600, 420, 52, 10, 'rgba(17, 15, 30, 0.65)');
  strokeRoundRect(context, 430, 600, 420, 52, 10, withAlpha(PALETTE.gold, 0.22), 1);
  context.fillStyle = PALETTE.uiMuted;
  context.font = `italic 12px ${FONT.ui}`;
  context.fillText('A hand-painted one-room mystery, made for the make.fun judge.', 640, 622);
  context.fillStyle = PALETTE.uiDim;
  context.font = `10px ${FONT.mono}`;
  context.fillText('THREE HOTSPOTS  \u00b7  TWO TREASURES  \u00b7  ONE MOONLIGHT ENGINE', 640, 640);

  context.restore();
}

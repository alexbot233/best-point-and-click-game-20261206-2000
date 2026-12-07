// The payoff: the moon-dial locks into place, the engine sings, and Grandfather's note makes the
// workshop Mira's. The painted room stays visible behind a warm card, with the moon-code and the
// two solved puzzles recorded as little brass badges.

import { FONT, VIEW } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { fillRoundRect, strokeRoundRect, drawStar } from './canvasUtil.js';

function drawBadge(context, x, y, width, label, value) {
  fillRoundRect(context, x, y, width, 44, 9, 'rgba(26, 21, 32, 0.9)');
  strokeRoundRect(context, x, y, width, 44, 9, withAlpha(PALETTE.gold, 0.55), 1.2);
  context.textAlign = 'left';
  context.textBaseline = 'middle';
  context.fillStyle = PALETTE.uiMuted;
  context.font = `9px ${FONT.mono}`;
  context.fillText(label.toUpperCase(), x + 13, y + 14);
  context.fillStyle = PALETTE.goldBright;
  context.font = `700 14px ${FONT.ui}`;
  context.fillText(value, x + 13, y + 30);
}

export function drawWinScreen(context, world, clock) {
  context.save();
  const glow = context.createRadialGradient(640, 280, 10, 640, 340, 560);
  glow.addColorStop(0, withAlpha(PALETTE.goldBright, 0.32));
  glow.addColorStop(0.45, withAlpha(PALETTE.gold, 0.12));
  glow.addColorStop(1, withAlpha(PALETTE.gold, 0));
  context.fillStyle = glow;
  context.fillRect(0, 0, VIEW.width, VIEW.height);

  const shade = context.createLinearGradient(0, 0, 0, VIEW.height);
  shade.addColorStop(0, 'rgba(5, 4, 12, 0.32)');
  shade.addColorStop(0.5, 'rgba(5, 4, 12, 0.52)');
  shade.addColorStop(1, 'rgba(5, 4, 12, 0.78)');
  context.fillStyle = shade;
  context.fillRect(0, 0, VIEW.width, VIEW.height);

  const cardX = 272;
  const cardY = 96;
  const cardW = 736;
  const cardH = 520;
  context.save();
  context.shadowColor = withAlpha(PALETTE.goldBright, 0.25);
  context.shadowBlur = 40;
  fillRoundRect(context, cardX, cardY, cardW, cardH, 24, 'rgba(19, 16, 30, 0.9)');
  context.restore();
  const card = context.createLinearGradient(0, cardY, 0, cardY + cardH);
  card.addColorStop(0, 'rgba(35, 29, 50, 0.92)');
  card.addColorStop(1, 'rgba(13, 11, 22, 0.95)');
  fillRoundRect(context, cardX + 3, cardY + 3, cardW - 6, cardH - 6, 21, card);
  strokeRoundRect(context, cardX, cardY, cardW, cardH, 24, withAlpha(PALETTE.goldBright, 0.7), 2.4);
  strokeRoundRect(context, cardX + 8, cardY + 8, cardW - 16, cardH - 16, 18, withAlpha(PALETTE.gold, 0.22), 1);

  // little moon above the headline
  const mx = 640;
  const my = cardY + 60;
  const halo = context.createRadialGradient(mx, my, 2, mx, my, 50);
  halo.addColorStop(0, withAlpha(PALETTE.goldBright, 0.35));
  halo.addColorStop(1, withAlpha(PALETTE.goldBright, 0));
  context.fillStyle = halo;
  context.fillRect(mx - 60, my - 60, 120, 120);
  context.fillStyle = PALETTE.moon;
  context.beginPath();
  context.arc(mx, my, 22, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#171126';
  context.beginPath();
  context.arc(mx + 10, my - 4, 19, 0, Math.PI * 2);
  context.fill();
  for (let i = 0; i < 4; i += 1) {
    const angle = clock * 0.5 + (i * Math.PI) / 2;
    drawStar(context, mx + Math.cos(angle) * 44, my + Math.sin(angle) * 30, 3.5, 1.2, 4, angle, withAlpha(PALETTE.cream, 0.7));
  }

  context.textAlign = 'center';
  context.textBaseline = 'alphabetic';

  const headline = context.createLinearGradient(0, cardY + 90, 0, cardY + 142);
  headline.addColorStop(0, '#fff0c2');
  headline.addColorStop(0.55, PALETTE.goldBright);
  headline.addColorStop(1, '#b88434');
  context.fillStyle = headline;
  context.font = `700 44px ${FONT.display}`;
  context.fillText('THE WORKSHOP IS YOURS', 640, cardY + 138);

  context.fillStyle = PALETTE.uiText;
  context.font = `17px ${FONT.ui}`;
  context.fillText('The moon-dial clicks into place. Moonlight pours out of the engine,', 640, cardY + 182);
  context.fillText('warm as a remembered voice.', 640, cardY + 207);

  context.fillStyle = PALETTE.uiMuted;
  context.font = `15px ${FONT.ui}`;
  context.fillText('Inside the drawer: the deed to the workshop, and a note from Grandfather \u2014', 640, cardY + 246);
  context.fillStyle = PALETTE.goldBright;
  context.font = `italic 17px ${FONT.display}`;
  context.fillText('\u201cKeep the stars lit, little one.\u201d', 640, cardY + 276);

  const badgeY = cardY + 308;
  drawBadge(context, 322, badgeY, 194, 'brass heart', 'Gear returned');
  drawBadge(context, 543, badgeY, 194, 'old key', 'Drawer opened');
  drawBadge(context, 764, badgeY, 194, 'moon-code', world.code.join(' \u00b7 '));

  const pulse = 0.5 + Math.sin(clock * 3) * 0.3;
  const buttonX = 500;
  const buttonY = cardY + 388;
  const buttonW = 280;
  const buttonH = 58;
  context.save();
  context.shadowColor = withAlpha(PALETTE.goldBright, 0.3 + pulse * 0.25);
  context.shadowBlur = 20;
  fillRoundRect(context, buttonX, buttonY, buttonW, buttonH, 14, '#3b2d1d');
  context.restore();
  const sheen = context.createLinearGradient(0, buttonY, 0, buttonY + buttonH);
  sheen.addColorStop(0, '#8a6025');
  sheen.addColorStop(0.55, '#5b3c1c');
  sheen.addColorStop(1, '#2d2118');
  fillRoundRect(context, buttonX + 3, buttonY + 3, buttonW - 6, buttonH - 6, 11, sheen);
  strokeRoundRect(context, buttonX, buttonY, buttonW, buttonH, 14, withAlpha(PALETTE.goldBright, 0.8), 2.2);
  context.fillStyle = PALETTE.cream;
  context.font = `700 19px ${FONT.display}`;
  context.fillText('PLAY AGAIN', 640, buttonY + 32);
  context.fillStyle = withAlpha(PALETTE.cream, 0.55 + pulse * 0.3);
  context.font = `10px ${FONT.mono}`;
  context.fillText('CLICK OR PRESS SPACE', 640, buttonY + 47);

  context.fillStyle = PALETTE.uiDim;
  context.font = `10px ${FONT.mono}`;
  context.fillText('THANK YOU FOR PLAYING  \u00b7  THE MOONLIGHT ENGINE', 640, cardY + cardH - 20);

  context.restore();
}

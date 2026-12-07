// Mira, the workshop's new caretaker: a small hand-drawn inventor with a scarf, brass goggles
// and a wrench. She breathes, blinks, turns toward the pointer and raises her arms on the win
// screen. All of her animation is a pure function of the clock, so staged frames stay repeatable.

import { PALETTE, withAlpha } from './colors.js';
import { PHASE_WIN } from './world.js';

const ORIGIN = { x: 235, y: 664 };

function drawWrench(context, x, y, angle) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.strokeStyle = '#7a7f8a';
  context.lineWidth = 5;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(0, 0);
  context.lineTo(0, -26);
  context.stroke();
  context.strokeStyle = '#c3c9d1';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(-1, -1);
  context.lineTo(-1, -25);
  context.stroke();
  context.fillStyle = '#aab1ba';
  context.strokeStyle = '#555c65';
  context.lineWidth = 1.5;
  context.beginPath();
  context.arc(0, -31, 7, 0.45, Math.PI * 2 - 0.45);
  context.lineTo(4, -25);
  context.lineTo(-4, -25);
  context.closePath();
  context.fill();
  context.stroke();
  context.restore();
}

export function drawCharacter(context, world, clock) {
  const won = world.phase === PHASE_WIN;
  const bob = Math.sin(clock * (won ? 5.2 : 2.1)) * (won ? 5 : 2);
  const lean = Math.sin(clock * 1.3) * 0.012;
  const facing = world.pointer.x < ORIGIN.x ? -1 : 1;
  const blink = Math.sin(clock * 1.7 + 0.4) > 0.972;
  const eyeX = Math.max(-3.2, Math.min(3.2, (world.pointer.x - ORIGIN.x) / 28));
  const eyeY = Math.max(-2.2, Math.min(2.2, (world.pointer.y - 560) / 34));

  context.save();
  context.translate(ORIGIN.x, ORIGIN.y);

  // grounded shadow
  context.save();
  context.scale(1, 0.26);
  const shadow = context.createRadialGradient(0, 0, 4, 0, 0, 54);
  shadow.addColorStop(0, 'rgba(7, 4, 14, 0.62)');
  shadow.addColorStop(1, 'rgba(7, 4, 14, 0)');
  context.fillStyle = shadow;
  context.beginPath();
  context.arc(0, 4, 54, 0, Math.PI * 2);
  context.fill();
  context.restore();

  context.translate(0, bob);
  context.rotate(lean);
  context.scale(facing, 1);
  context.lineCap = 'round';
  context.lineJoin = 'round';

  // legs and boots
  context.fillStyle = '#1c2930';
  context.beginPath();
  context.roundRect(-20, -50, 15, 42, 7);
  context.roundRect(7, -50, 15, 42, 7);
  context.fill();
  context.fillStyle = PALETTE.boot;
  context.beginPath();
  context.roundRect(-24, -12, 21, 14, 6);
  context.roundRect(6, -12, 21, 14, 6);
  context.fill();
  context.fillStyle = '#2c1a1b';
  context.fillRect(-23, 0, 19, 3);
  context.fillRect(7, 0, 19, 3);

  // coat tails and body
  const coat = context.createLinearGradient(-32, -110, 34, -34);
  coat.addColorStop(0, PALETTE.coatLight);
  coat.addColorStop(0.45, PALETTE.coat);
  coat.addColorStop(1, PALETTE.coatDark);
  context.fillStyle = coat;
  context.beginPath();
  context.moveTo(-28, -104);
  context.quadraticCurveTo(-40, -82, -38, -42);
  context.quadraticCurveTo(-26, -33, -10, -38);
  context.lineTo(10, -38);
  context.quadraticCurveTo(27, -33, 39, -43);
  context.quadraticCurveTo(40, -83, 28, -104);
  context.quadraticCurveTo(0, -112, -28, -104);
  context.closePath();
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.ink, 0.55);
  context.lineWidth = 2;
  context.stroke();

  // coat seam and buttons
  context.strokeStyle = withAlpha(PALETTE.coatDark, 0.85);
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(1, -100);
  context.lineTo(1, -42);
  context.stroke();
  context.fillStyle = PALETTE.goldDark;
  context.beginPath();
  context.arc(1, -78, 2.1, 0, Math.PI * 2);
  context.arc(1, -61, 2.1, 0, Math.PI * 2);
  context.arc(1, -44, 2.1, 0, Math.PI * 2);
  context.fill();

  // belt
  context.fillStyle = '#3a2a26';
  context.fillRect(-31, -57, 62, 8);
  context.fillStyle = PALETTE.brass;
  context.fillRect(-5, -59, 12, 12);
  context.strokeStyle = PALETTE.brassDark;
  context.lineWidth = 1;
  context.strokeRect(-5, -59, 12, 12);

  // scarf tails
  const flutter = Math.sin(clock * 3.1) * 3;
  context.fillStyle = PALETTE.scarfDark;
  context.beginPath();
  context.moveTo(-16, -105);
  context.quadraticCurveTo(-44, -98 + flutter, -50, -78 + flutter);
  context.lineTo(-41, -74 + flutter);
  context.quadraticCurveTo(-34, -88 + flutter, -14, -97);
  context.closePath();
  context.fill();
  context.fillStyle = PALETTE.scarf;
  context.beginPath();
  context.ellipse(0, -106, 28, 10, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = withAlpha(PALETTE.cream, 0.3);
  context.beginPath();
  context.ellipse(-3, -109, 20, 3, 0, 0, Math.PI * 2);
  context.fill();

  // arms: one rests on her hip, the other holds the wrench (or both cheer on the win screen)
  if (won) {
    context.strokeStyle = PALETTE.coatDark;
    context.lineWidth = 13;
    context.beginPath();
    context.moveTo(-25, -96);
    context.lineTo(-44, -132);
    context.moveTo(25, -96);
    context.lineTo(45, -132);
    context.stroke();
    context.fillStyle = PALETTE.skin;
    context.beginPath();
    context.arc(-46, -136, 6, 0, Math.PI * 2);
    context.arc(47, -136, 6, 0, Math.PI * 2);
    context.fill();
    drawWrench(context, 52, -136, 0.45);
  } else {
    context.strokeStyle = PALETTE.coatDark;
    context.lineWidth = 12;
    context.beginPath();
    context.moveTo(-25, -96);
    context.quadraticCurveTo(-39, -79, -31, -63);
    context.stroke();
    context.strokeStyle = PALETTE.coat;
    context.lineWidth = 8;
    context.beginPath();
    context.moveTo(-25, -96);
    context.quadraticCurveTo(-38, -80, -30, -64);
    context.stroke();
    context.fillStyle = PALETTE.skin;
    context.beginPath();
    context.arc(-30, -62, 5.5, 0, Math.PI * 2);
    context.fill();

    const armSwing = Math.sin(clock * 2.1 + 1.4) * 2;
    context.strokeStyle = PALETTE.coatDark;
    context.lineWidth = 13;
    context.beginPath();
    context.moveTo(25, -96);
    context.quadraticCurveTo(38, -85 + armSwing, 34, -69 + armSwing);
    context.stroke();
    context.strokeStyle = PALETTE.coat;
    context.lineWidth = 8;
    context.beginPath();
    context.moveTo(25, -96);
    context.quadraticCurveTo(37, -85 + armSwing, 33, -70 + armSwing);
    context.stroke();
    context.fillStyle = PALETTE.skin;
    context.beginPath();
    context.arc(33, -67 + armSwing, 5.5, 0, Math.PI * 2);
    context.fill();
    drawWrench(context, 35, -69 + armSwing, 0.22 + Math.sin(clock * 1.7) * 0.04);
  }

  // neck
  context.fillStyle = PALETTE.skinShade;
  context.fillRect(-7, -116, 14, 11);

  // head
  const headX = 0;
  const headY = -136;
  context.fillStyle = PALETTE.skin;
  context.beginPath();
  context.ellipse(headX, headY, 23, 25, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = PALETTE.skinShade;
  context.beginPath();
  context.ellipse(headX + 9, headY + 8, 12, 13, 0.2, 0, Math.PI * 2);
  context.fill();

  // hair mass
  context.fillStyle = PALETTE.hair;
  context.beginPath();
  context.arc(headX, headY - 4, 25, Math.PI * 0.92, Math.PI * 2.08);
  context.quadraticCurveTo(headX - 22, headY - 2, headX - 19, headY + 12);
  context.quadraticCurveTo(headX - 8, headY - 6, headX - 2, headY - 13);
  context.quadraticCurveTo(headX + 12, headY + 1, headX + 20, headY - 4);
  context.closePath();
  context.fill();
  context.beginPath();
  context.moveTo(-19, headY + 7);
  context.quadraticCurveTo(-31, headY - 11, -14, headY - 22);
  context.quadraticCurveTo(-18, headY - 4, -10, headY + 9);
  context.fill();

  // goggles resting on the forehead
  context.strokeStyle = PALETTE.brass;
  context.lineWidth = 2.4;
  context.beginPath();
  context.arc(-9, headY - 12, 6.2, 0, Math.PI * 2);
  context.arc(9, headY - 12, 6.2, 0, Math.PI * 2);
  context.stroke();
  context.beginPath();
  context.moveTo(-3, headY - 12);
  context.lineTo(3, headY - 12);
  context.stroke();
  context.fillStyle = withAlpha(PALETTE.glowCool, 0.6);
  context.beginPath();
  context.arc(-9, headY - 12, 4.3, 0, Math.PI * 2);
  context.arc(9, headY - 12, 4.3, 0, Math.PI * 2);
  context.fill();

  // eyes
  if (won) {
    context.strokeStyle = '#241722';
    context.lineWidth = 2;
    context.beginPath();
    context.arc(-8, headY + 1, 4, 0.15, Math.PI - 0.15);
    context.arc(8, headY + 1, 4, 0.15, Math.PI - 0.15);
    context.stroke();
  } else if (blink) {
    context.strokeStyle = '#241722';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-12, headY + 2);
    context.lineTo(-4, headY + 2);
    context.moveTo(4, headY + 2);
    context.lineTo(12, headY + 2);
    context.stroke();
  } else {
    context.fillStyle = '#241722';
    context.beginPath();
    context.ellipse(-8 + eyeX, headY + 2 + eyeY, 2.5, 3.4, 0, 0, Math.PI * 2);
    context.ellipse(8 + eyeX, headY + 2 + eyeY, 2.5, 3.4, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = PALETTE.cream;
    context.beginPath();
    context.arc(-9 + eyeX, headY + eyeY, 0.9, 0, Math.PI * 2);
    context.arc(7 + eyeX, headY + eyeY, 0.9, 0, Math.PI * 2);
    context.fill();
  }

  // brows, nose, mouth
  context.strokeStyle = '#4b2b32';
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(-13, headY - 4);
  context.lineTo(-4, headY - 6);
  context.moveTo(4, headY - 6);
  context.lineTo(13, headY - 4);
  context.stroke();
  context.strokeStyle = PALETTE.skinShade;
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(1, headY + 7);
  context.quadraticCurveTo(4, headY + 9, 2, headY + 11);
  context.stroke();
  context.strokeStyle = '#8a4a4a';
  context.lineWidth = 1.6;
  context.beginPath();
  if (won || world.phase === 'play' && world.flags.machineFixed) context.arc(1, headY + 13, 4, 0.15, Math.PI - 0.15);
  else {
    context.moveTo(-3, headY + 15);
    context.quadraticCurveTo(1, headY + 17, 5, headY + 14);
  }
  context.stroke();

  context.restore();

  // a tiny working sparkle while she thinks, and a halo of stars on the win screen
  if (won) {
    for (let i = 0; i < 6; i += 1) {
      const angle = clock * 1.4 + (i * Math.PI) / 3;
      const radius = 62 + Math.sin(clock * 3 + i) * 8;
      const x = ORIGIN.x + Math.cos(angle) * radius;
      const y = ORIGIN.y - 92 + Math.sin(angle) * radius * 0.55;
      context.save();
      context.globalAlpha = 0.5 + Math.sin(clock * 4 + i) * 0.3;
      context.translate(x, y);
      context.rotate(angle);
      context.fillStyle = PALETTE.goldBright;
      context.fillRect(-3, -1, 6, 2);
      context.fillRect(-1, -3, 2, 6);
      context.restore();
    }
  }
}

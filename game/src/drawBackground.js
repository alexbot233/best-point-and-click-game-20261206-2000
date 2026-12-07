// The painted shell of the workshop: indigo wallpaper, a plank floor, a round-topped window full
// of moon and stars, velvet curtains, a hanging brass lamp and the little paper treasures pinned
// to the wall. Props and people are painted on top of this by drawProps.js and character.js.

import { VIEW } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { createRandom } from './random.js';

const WINDOW = { x: 298, y: 88, width: 226, height: 208 };
const FLOOR_Y = 556;

const STARS = (() => {
  const random = createRandom(5017);
  return Array.from({ length: 42 }, () => ({
    x: WINDOW.x + 14 + random() * (WINDOW.width - 28),
    y: WINDOW.y + 14 + random() * (WINDOW.height - 46),
    radius: 0.5 + random() * 1.4,
    alpha: 0.35 + random() * 0.6,
    phase: random() * Math.PI * 2,
  }));
})();

function drawWall(context, clock) {
  const wall = context.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, PALETTE.wallHigh);
  wall.addColorStop(0.58, PALETTE.wallMid);
  wall.addColorStop(1, PALETTE.wallLow);
  context.fillStyle = wall;
  context.fillRect(0, 0, VIEW.width, FLOOR_Y);

  // faded vertical wallpaper stripes
  context.fillStyle = withAlpha(PALETTE.gold, 0.035);
  for (let x = 12; x < VIEW.width; x += 30) context.fillRect(x, 0, 8, FLOOR_Y);
  context.fillStyle = withAlpha(PALETTE.night, 0.16);
  for (let x = 26; x < VIEW.width; x += 30) context.fillRect(x, 0, 2, FLOOR_Y);

  // rows of tiny wallpaper diamonds
  context.fillStyle = withAlpha(PALETTE.gold, 0.055);
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 16; col += 1) {
      const x = 28 + col * 82 + (row % 2) * 26;
      const y = 52 + row * 58;
      context.beginPath();
      context.moveTo(x, y - 3);
      context.lineTo(x + 3, y);
      context.lineTo(x, y + 3);
      context.lineTo(x - 3, y);
      context.closePath();
      context.fill();
    }
  }

  // soft pools of colour from the lamp and window
  const lampGlow = context.createRadialGradient(700, 170, 20, 700, 220, 300);
  lampGlow.addColorStop(0, withAlpha(PALETTE.goldBright, 0.13));
  lampGlow.addColorStop(1, withAlpha(PALETTE.goldBright, 0));
  context.fillStyle = lampGlow;
  context.fillRect(360, 0, 680, 560);

  // wainscot
  const wainscot = context.createLinearGradient(0, 468, 0, FLOOR_Y);
  wainscot.addColorStop(0, '#33232d');
  wainscot.addColorStop(0.25, PALETTE.wainscot);
  wainscot.addColorStop(1, '#1d141f');
  context.fillStyle = wainscot;
  context.fillRect(0, 468, VIEW.width, FLOOR_Y - 468);
  context.fillStyle = PALETTE.wainscotLine;
  context.fillRect(0, 468, VIEW.width, 4);
  context.fillStyle = withAlpha(PALETTE.cream, 0.13);
  context.fillRect(0, 472, VIEW.width, 1);
  context.strokeStyle = withAlpha(PALETTE.ink, 0.35);
  context.lineWidth = 2;
  for (let x = 18; x < VIEW.width; x += 118) {
    context.beginPath();
    context.moveTo(x, 480);
    context.lineTo(x, FLOOR_Y - 10);
    context.stroke();
    context.strokeStyle = withAlpha(PALETTE.cream, 0.045);
    context.beginPath();
    context.moveTo(x + 6, 484);
    context.lineTo(x + 6, FLOOR_Y - 12);
    context.stroke();
    context.strokeStyle = withAlpha(PALETTE.ink, 0.35);
  }

  // baseboard
  context.fillStyle = '#1b121b';
  context.fillRect(0, 546, VIEW.width, 18);
  context.fillStyle = withAlpha(PALETTE.cream, 0.1);
  context.fillRect(0, 547, VIEW.width, 2);
  context.fillStyle = withAlpha(PALETTE.ink, 0.55);
  context.fillRect(0, 561, VIEW.width, 8);
}

function drawCeiling(context, clock) {
  // main beam
  const beam = context.createLinearGradient(0, 0, 0, 46);
  beam.addColorStop(0, '#090711');
  beam.addColorStop(0.42, PALETTE.beam);
  beam.addColorStop(0.8, '#3b2732');
  beam.addColorStop(1, '#160f19');
  context.fillStyle = beam;
  context.fillRect(0, 0, VIEW.width, 42);
  context.fillStyle = withAlpha(PALETTE.gold, 0.08);
  context.fillRect(0, 38, VIEW.width, 2);
  context.fillStyle = withAlpha(PALETTE.ink, 0.75);
  context.fillRect(0, 42, VIEW.width, 9);

  // joists receding from the edges
  context.fillStyle = 'rgba(12, 8, 17, 0.45)';
  context.beginPath();
  context.moveTo(0, 44);
  context.lineTo(150, 0);
  context.lineTo(210, 0);
  context.lineTo(90, 44);
  context.closePath();
  context.fill();
  context.beginPath();
  context.moveTo(VIEW.width, 44);
  context.lineTo(VIEW.width - 150, 0);
  context.lineTo(VIEW.width - 210, 0);
  context.lineTo(VIEW.width - 90, 44);
  context.closePath();
  context.fill();

  // a few cracks in the plaster ceiling (through the wall gradient)
  context.strokeStyle = withAlpha(PALETTE.ink, 0.35);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(880, 52);
  context.lineTo(910, 68);
  context.lineTo(898, 84);
  context.stroke();
}

function drawFloor(context, clock) {
  const floor = context.createLinearGradient(0, FLOOR_Y, 0, VIEW.height);
  floor.addColorStop(0, PALETTE.floorHigh);
  floor.addColorStop(0.4, '#49302f');
  floor.addColorStop(1, PALETTE.floorLow);
  context.fillStyle = floor;
  context.fillRect(0, FLOOR_Y, VIEW.width, VIEW.height - FLOOR_Y);

  // board seams run toward a vanishing point under the machine
  const vanishX = 700;
  const vanishY = 536;
  for (let i = -8; i <= 8; i += 1) {
    const bottomX = 660 + i * 118;
    context.strokeStyle = withAlpha(PALETTE.floorLine, 0.7);
    context.lineWidth = 1.4;
    context.beginPath();
    context.moveTo(vanishX + i * 11, vanishY);
    context.lineTo(bottomX, VIEW.height);
    context.stroke();
    context.strokeStyle = withAlpha(PALETTE.floorGlow, 0.12);
    context.lineWidth = 0.8;
    context.beginPath();
    context.moveTo(vanishX + i * 11 + 2, vanishY);
    context.lineTo(bottomX + 4, VIEW.height);
    context.stroke();
  }

  // cross-joints, spaced wider toward the viewer
  for (const y of [578, 606, 644, 690]) {
    context.strokeStyle = withAlpha(PALETTE.floorLine, 0.55);
    context.lineWidth = 1.2;
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(VIEW.width, y);
    context.stroke();
    context.strokeStyle = withAlpha(PALETTE.floorGlow, 0.16);
    context.beginPath();
    context.moveTo(0, y + 2);
    context.lineTo(VIEW.width, y + 2);
    context.stroke();
  }

  // board grain flecks
  const random = createRandom(1912);
  context.fillStyle = withAlpha(PALETTE.floorLine, 0.4);
  for (let i = 0; i < 70; i += 1) {
    const x = random() * VIEW.width;
    const y = FLOOR_Y + 8 + random() * (VIEW.height - FLOOR_Y - 14);
    context.fillRect(x, y, 8 + random() * 30, 0.8);
  }

  // warm lamplight pooling on the boards below the hanging brass lamp
  context.save();
  context.translate(704, 626);
  context.scale(1.5, 0.52);
  const lampPool = context.createRadialGradient(0, 0, 8, 0, 0, 250);
  lampPool.addColorStop(0, withAlpha(PALETTE.goldBright, 0.17));
  lampPool.addColorStop(0.45, withAlpha(PALETTE.gold, 0.07));
  lampPool.addColorStop(1, withAlpha(PALETTE.gold, 0));
  context.fillStyle = lampPool;
  context.fillRect(-250, -250, 500, 500);
  context.restore();

  // moonlight pooling on the floor
  const moonPool = context.createLinearGradient(0, FLOOR_Y, 0, VIEW.height);
  moonPool.addColorStop(0, withAlpha(PALETTE.glowCool, 0.19));
  moonPool.addColorStop(1, withAlpha(PALETTE.glowCool, 0.01));
  context.fillStyle = moonPool;
  context.beginPath();
  context.moveTo(306, 552);
  context.lineTo(518, 552);
  context.lineTo(784, VIEW.height);
  context.lineTo(168, VIEW.height);
  context.closePath();
  context.fill();
}

function drawMoonbeam(context) {
  context.save();
  context.globalCompositeOperation = 'lighter';
  const beam = context.createLinearGradient(360, 170, 650, 704);
  beam.addColorStop(0, withAlpha(PALETTE.glowCool, 0.07));
  beam.addColorStop(0.55, withAlpha(PALETTE.glowCool, 0.025));
  beam.addColorStop(1, withAlpha(PALETTE.glowCool, 0));
  context.fillStyle = beam;
  context.beginPath();
  context.moveTo(330, 172);
  context.lineTo(486, 172);
  context.lineTo(812, 704);
  context.lineTo(398, 704);
  context.closePath();
  context.fill();
  context.restore();
}

function windowPath(context) {
  const { x, y, width, height } = WINDOW;
  context.beginPath();
  context.moveTo(x, y + height);
  context.lineTo(x, y + 34);
  context.quadraticCurveTo(x, y, x + 34, y);
  context.lineTo(x + width - 34, y);
  context.quadraticCurveTo(x + width, y, x + width, y + 34);
  context.lineTo(x + width, y + height);
  context.closePath();
}

function drawMoon(context, clock) {
  const mx = WINDOW.x + 150;
  const my = WINDOW.y + 70;
  const glow = context.createRadialGradient(mx, my, 8, mx, my, 74);
  glow.addColorStop(0, withAlpha(PALETTE.moon, 0.55));
  glow.addColorStop(0.4, withAlpha(PALETTE.moon, 0.12));
  glow.addColorStop(1, withAlpha(PALETTE.moon, 0));
  context.fillStyle = glow;
  context.fillRect(mx - 86, my - 86, 172, 172);

  context.fillStyle = PALETTE.moon;
  context.beginPath();
  context.arc(mx, my, 29, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = withAlpha(PALETTE.moonShadow, 0.4);
  context.beginPath();
  context.arc(mx - 9, my - 6, 5, 0, Math.PI * 2);
  context.arc(mx + 9, my + 7, 7, 0, Math.PI * 2);
  context.arc(mx + 2, my - 15, 3.2, 0, Math.PI * 2);
  context.arc(mx - 15, my + 12, 2.6, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.cream, 0.5);
  context.lineWidth = 1.2;
  context.beginPath();
  context.arc(mx - 4, my, 25, Math.PI * 0.75, Math.PI * 1.45);
  context.stroke();
}

function drawWindow(context, clock) {
  const { x, y, width, height } = WINDOW;
  context.save();
  context.shadowColor = 'rgba(0, 0, 0, 0.55)';
  context.shadowBlur = 18;
  context.shadowOffsetY = 7;
  context.fillStyle = '#20141c';
  context.fillRect(x - 12, y - 12, width + 24, height + 26);
  context.restore();

  windowPath(context);
  context.save();
  context.clip();
  const sky = context.createLinearGradient(x, y, x, y + height);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.45, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyLow);
  context.fillStyle = sky;
  context.fillRect(x, y, width, height);

  for (const star of STARS) {
    const twinkle = 0.65 + Math.sin(clock * 1.4 + star.phase) * 0.35;
    context.fillStyle = withAlpha(PALETTE.star, star.alpha * twinkle);
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  }

  drawMoon(context, clock);

  // distant hills and little pines
  context.fillStyle = '#1a2448';
  context.beginPath();
  context.moveTo(x, y + height - 38);
  context.quadraticCurveTo(x + 34, y + height - 66, x + 74, y + height - 40);
  context.quadraticCurveTo(x + 114, y + height - 72, x + 152, y + height - 42);
  context.quadraticCurveTo(x + 192, y + height - 62, x + width, y + height - 36);
  context.lineTo(x + width, y + height);
  context.lineTo(x, y + height);
  context.closePath();
  context.fill();
  context.fillStyle = '#111a36';
  context.beginPath();
  context.moveTo(x, y + height - 15);
  context.quadraticCurveTo(x + 76, y + height - 36, x + 138, y + height - 16);
  context.quadraticCurveTo(x + 190, y + height - 30, x + width, y + height - 14);
  context.lineTo(x + width, y + height);
  context.lineTo(x, y + height);
  context.closePath();
  context.fill();

  // a faint reflection across the glass
  context.fillStyle = withAlpha(PALETTE.cream, 0.045);
  context.beginPath();
  context.moveTo(x + 28, y);
  context.lineTo(x + 76, y);
  context.lineTo(x + 34, y + height);
  context.lineTo(x, y + height);
  context.lineTo(x, y + 58);
  context.closePath();
  context.fill();
  context.restore();

  // frame and mullions
  windowPath(context);
  context.strokeStyle = '#3d2730';
  context.lineWidth = 13;
  context.stroke();
  windowPath(context);
  context.strokeStyle = '#7a4f3c';
  context.lineWidth = 5;
  context.stroke();
  windowPath(context);
  context.strokeStyle = withAlpha(PALETTE.cream, 0.18);
  context.lineWidth = 1.3;
  context.stroke();

  context.strokeStyle = '#54372f';
  context.lineWidth = 7;
  context.beginPath();
  context.moveTo(x + width / 2, y + 4);
  context.lineTo(x + width / 2, y + height);
  context.moveTo(x + 2, y + 116);
  context.lineTo(x + width - 2, y + 116);
  context.stroke();
  context.strokeStyle = withAlpha(PALETTE.cream, 0.18);
  context.lineWidth = 1.4;
  context.beginPath();
  context.moveTo(x + width / 2 + 3, y + 6);
  context.lineTo(x + width / 2 + 3, y + height);
  context.moveTo(x + 2, y + 119);
  context.lineTo(x + width - 2, y + 119);
  context.stroke();

  // sill
  const sill = context.createLinearGradient(0, y + height, 0, y + height + 24);
  sill.addColorStop(0, '#8b5a3d');
  sill.addColorStop(1, '#432b26');
  context.fillStyle = sill;
  context.fillRect(x - 20, y + height, width + 40, 20);
  context.fillStyle = withAlpha(PALETTE.cream, 0.2);
  context.fillRect(x - 20, y + height, width + 40, 2);
  context.fillStyle = withAlpha(PALETTE.ink, 0.45);
  context.fillRect(x - 20, y + height + 20, width + 40, 5);

  // curtains, tied back with brass rings
  for (const side of [-1, 1]) {
    const cx = side < 0 ? x - 24 : x + width + 24;
    const cw = 56;
    const left = cx - cw / 2;
    const curtain = context.createLinearGradient(left, 0, left + cw, 0);
    curtain.addColorStop(0, PALETTE.curtainDark);
    curtain.addColorStop(0.45, PALETTE.curtain);
    curtain.addColorStop(0.7, PALETTE.curtainLight);
    curtain.addColorStop(1, PALETTE.curtainDark);
    context.fillStyle = curtain;
    context.beginPath();
    context.moveTo(left, y - 16);
    context.lineTo(left + cw, y - 16);
    context.quadraticCurveTo(left + cw - 10, y + 84, left + cw - 2, y + 154);
    context.quadraticCurveTo(left + cw / 2, y + 144, left + 4, y + 154);
    context.quadraticCurveTo(left + 12, y + 84, left, y - 16);
    context.closePath();
    context.fill();
    context.strokeStyle = withAlpha(PALETTE.ink, 0.35);
    context.lineWidth = 1.2;
    for (let fold = 1; fold < 4; fold += 1) {
      context.beginPath();
      context.moveTo(left + fold * 12, y - 6);
      context.quadraticCurveTo(left + fold * 10 + side * 4, y + 70, left + fold * 12 + side * 2, y + 146);
      context.stroke();
    }
    context.strokeStyle = PALETTE.goldDark;
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(left + 4, y + 148);
    context.quadraticCurveTo(left + cw / 2, y + 140, left + cw - 4, y + 148);
    context.stroke();
    context.fillStyle = PALETTE.gold;
    context.beginPath();
    context.arc(left + cw / 2, y + 143, 4, 0, Math.PI * 2);
    context.fill();
  }
}

function drawLamp(context, clock) {
  const x = 704;
  context.strokeStyle = '#19121a';
  context.lineWidth = 2.5;
  context.beginPath();
  context.moveTo(x, 42);
  context.lineTo(x, 126);
  context.stroke();
  context.strokeStyle = withAlpha(PALETTE.cream, 0.18);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(x - 1, 44);
  context.lineTo(x - 1, 124);
  context.stroke();

  const glow = context.createRadialGradient(x, 170, 4, x, 180, 190);
  glow.addColorStop(0, withAlpha(PALETTE.glowWarm, 0.42));
  glow.addColorStop(0.4, withAlpha(PALETTE.gold, 0.12));
  glow.addColorStop(1, withAlpha(PALETTE.gold, 0));
  context.fillStyle = glow;
  context.fillRect(x - 210, 20, 420, 360);

  // shade
  const shade = context.createLinearGradient(x - 42, 126, x + 42, 178);
  shade.addColorStop(0, '#7f5a2c');
  shade.addColorStop(0.4, '#d7a952');
  shade.addColorStop(1, '#5a3718');
  context.fillStyle = shade;
  context.beginPath();
  context.moveTo(x - 12, 126);
  context.lineTo(x + 12, 126);
  context.quadraticCurveTo(x + 34, 146, x + 44, 174);
  context.lineTo(x - 44, 174);
  context.quadraticCurveTo(x - 34, 146, x - 12, 126);
  context.closePath();
  context.fill();
  context.strokeStyle = '#4a2b15';
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = withAlpha(PALETTE.cream, 0.35);
  context.beginPath();
  context.moveTo(x - 2, 132);
  context.quadraticCurveTo(x + 12, 150, x + 20, 166);
  context.lineTo(x + 6, 166);
  context.quadraticCurveTo(x, 148, x - 4, 136);
  context.closePath();
  context.fill();

  context.fillStyle = PALETTE.cream;
  context.beginPath();
  context.arc(x, 180, 6.5, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = withAlpha(PALETTE.goldBright, 0.9);
  context.beginPath();
  context.arc(x, 180, 12, 0, Math.PI * 2);
  context.fill();
}

function drawWallDecor(context, clock) {
  // pinned blueprint
  context.save();
  context.translate(598, 136);
  context.rotate(-0.035);
  context.fillStyle = 'rgba(10, 7, 16, 0.35)';
  context.fillRect(-48, -10, 104, 94);
  const paper = context.createLinearGradient(0, -12, 0, 80);
  paper.addColorStop(0, '#6b88a1');
  paper.addColorStop(1, '#3d5871');
  context.fillStyle = paper;
  context.fillRect(-51, -14, 104, 94);
  context.strokeStyle = 'rgba(225, 238, 244, 0.5)';
  context.lineWidth = 1;
  context.beginPath();
  context.arc(0, 28, 21, 0, Math.PI * 2);
  context.moveTo(-28, 26);
  context.lineTo(-8, 26);
  context.moveTo(-33, 35);
  context.lineTo(-14, 35);
  context.moveTo(8, 18);
  context.lineTo(28, 18);
  context.moveTo(8, 24);
  context.lineTo(24, 24);
  context.moveTo(-22, 56);
  context.lineTo(24, 56);
  context.moveTo(-22, 62);
  context.lineTo(12, 62);
  context.stroke();
  context.fillStyle = '#e5d7a5';
  context.fillRect(-46, -18, 9, 4);
  context.fillRect(38, -18, 9, 4);
  context.restore();

  // little shelf with jars, left of the machine
  const shelfY = 246;
  context.fillStyle = '#3d2822';
  context.fillRect(548, shelfY, 112, 7);
  context.fillStyle = withAlpha(PALETTE.cream, 0.15);
  context.fillRect(548, shelfY, 112, 2);
  context.fillStyle = withAlpha(PALETTE.ink, 0.35);
  context.fillRect(548, shelfY + 7, 112, 4);
  const jars = [
    { x: 566, w: 18, h: 30, color: '#6b8f7e' },
    { x: 592, w: 14, h: 24, color: '#9b7b4b' },
    { x: 614, w: 22, h: 34, color: '#7a6b9b' },
  ];
  for (const jar of jars) {
    context.fillStyle = withAlpha(PALETTE.uiPanel, 0.78);
    context.beginPath();
    context.roundRect(jar.x, shelfY - jar.h, jar.w, jar.h, 4);
    context.fill();
    context.fillStyle = withAlpha(jar.color, 0.65);
    context.beginPath();
    context.roundRect(jar.x + 2, shelfY - jar.h + 8, jar.w - 4, jar.h - 10, 3);
    context.fill();
    context.fillStyle = withAlpha(PALETTE.cream, 0.25);
    context.fillRect(jar.x + 3, shelfY - jar.h + 2, 2, jar.h - 7);
    context.fillStyle = '#4b3523';
    context.fillRect(jar.x + 2, shelfY - jar.h - 3, jar.w - 4, 4);
  }

  // hanging peg with a coiled rope and a spare handle
  context.strokeStyle = '#3b2a24';
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(772, 292);
  context.lineTo(828, 292);
  context.stroke();
  context.strokeStyle = '#7a5a3a';
  context.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    context.beginPath();
    context.arc(790, 295 + i * 8, 13 - i, Math.PI * 0.2, Math.PI * 1.05);
    context.stroke();
  }
  context.strokeStyle = '#6a4a32';
  context.lineWidth = 6;
  context.beginPath();
  context.moveTo(816, 292);
  context.lineTo(812, 340);
  context.stroke();
  context.fillStyle = '#9b7b4b';
  context.fillRect(804, 338, 18, 7);

  // a sprig of dried lavender in a wall vase
  context.fillStyle = '#4e3833';
  context.beginPath();
  context.moveTo(846, 250);
  context.lineTo(862, 250);
  context.lineTo(858, 278);
  context.lineTo(850, 278);
  context.closePath();
  context.fill();
  for (let i = 0; i < 5; i += 1) {
    context.strokeStyle = withAlpha('#9090b8', 0.75);
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(854 + (i - 2) * 2, 250);
    context.lineTo(852 + (i - 2) * 7, 226 - (i % 2) * 6);
    context.stroke();
  }
}

export function drawBackground(context, world, clock) {
  drawWall(context, clock);
  drawCeiling(context, clock);
  drawFloor(context, clock);
  drawWindow(context, clock);
  drawMoonbeam(context);
  drawWallDecor(context, clock);
  drawLamp(context, clock);

  // a quiet vignette at the wall's corners
  const corner = context.createLinearGradient(0, 0, 0, FLOOR_Y);
  corner.addColorStop(0, 'rgba(5, 4, 12, 0.35)');
  corner.addColorStop(0.25, 'rgba(5, 4, 12, 0)');
  corner.addColorStop(0.8, 'rgba(5, 4, 12, 0)');
  corner.addColorStop(1, 'rgba(5, 4, 12, 0.3)');
  context.fillStyle = corner;
  context.fillRect(0, 0, VIEW.width, FLOOR_Y);
}

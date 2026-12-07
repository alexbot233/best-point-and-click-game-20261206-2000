// The furniture of the workshop: a book-crammed shelf, a scarred workbench, a sleeping cat, a
// drawer cabinet and the wonderful Moonlight Engine itself. This file reads the state flags so
// found treasures disappear from mantels and found drawers hang open.

import { FONT, MOON_CODE } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { createRandom } from './random.js';
import { drawGlint, drawStar } from './canvasUtil.js';

const BOOK_COLORS = ['#8a3f45', '#3f6a63', '#b58b45', '#4d4a7a', '#7e5d36', '#586b4a', '#8f5a76', '#3a556b'];
const BOOK_DATA = (() => {
  const random = createRandom(8031);
  return Array.from({ length: 26 }, (_, index) => ({
    width: 8 + random() * 11,
    height: 46 + random() * 24,
    color: BOOK_COLORS[index % BOOK_COLORS.length],
    lean: random() > 0.82,
    band: random() > 0.5,
  }));
})();

function drawRug(context, clock) {
  context.save();
  context.translate(466, 648);
  context.scale(1, 0.235);
  const rug = context.createRadialGradient(-40, -20, 20, 0, 0, 230);
  rug.addColorStop(0, '#8d3a43');
  rug.addColorStop(0.72, PALETTE.rug);
  rug.addColorStop(1, PALETTE.rugDark);
  context.fillStyle = rug;
  context.beginPath();
  context.arc(0, 0, 230, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = PALETTE.rugGold;
  context.lineWidth = 9;
  context.beginPath();
  context.arc(0, 0, 190, 0, Math.PI * 2);
  context.stroke();
  context.lineWidth = 4;
  context.beginPath();
  context.arc(0, 0, 156, 0, Math.PI * 2);
  context.stroke();
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2;
    context.save();
    context.rotate(angle);
    context.fillStyle = withAlpha(PALETTE.rugGold, 0.65);
    context.beginPath();
    context.ellipse(120, 0, 22, 7, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
  context.restore();

  // little tassels on the near edge
  context.strokeStyle = PALETTE.rugGold;
  context.lineWidth = 2;
  for (let i = -5; i <= 5; i += 1) {
    context.beginPath();
    context.moveTo(466 + i * 38, 701);
    context.lineTo(466 + i * 38 + 3, 710);
    context.stroke();
  }
}

function drawBookshelf(context, world, clock) {
  const x = 54;
  const y = 98;
  const width = 204;
  const height = 398;

  context.save();
  context.shadowColor = 'rgba(4, 3, 10, 0.55)';
  context.shadowBlur = 18;
  context.shadowOffsetX = 6;
  context.shadowOffsetY = 9;
  context.fillStyle = PALETTE.woodDark;
  context.fillRect(x, y, width, height);
  context.restore();

  const back = context.createLinearGradient(x, y, x, y + height);
  back.addColorStop(0, '#2f1e20');
  back.addColorStop(1, '#1b1217');
  context.fillStyle = back;
  context.fillRect(x + 14, y + 14, width - 28, height - 28);

  const shelfTops = [y + 78, y + 168, y + 260, y + 350, y + height - 10];
  for (const shelfY of shelfTops) {
    context.fillStyle = '#3a2422';
    context.fillRect(x + 10, shelfY, width - 20, 12);
    context.fillStyle = withAlpha(PALETTE.woodLight, 0.55);
    context.fillRect(x + 10, shelfY, width - 20, 2);
    context.fillStyle = withAlpha(PALETTE.ink, 0.55);
    context.fillRect(x + 10, shelfY + 12, width - 20, 3);
  }

  // books, arranged with a few leaning spines
  let bookIndex = 0;
  for (let row = 0; row < 4; row += 1) {
    let cursor = x + 20;
    const shelfY = shelfTops[row];
    const rowEnd = x + width - 20;
    while (cursor < rowEnd - 10) {
      const book = BOOK_DATA[bookIndex % BOOK_DATA.length];
      bookIndex += 1;
      if (bookIndex > 22) break;
      const w = Math.min(book.width, rowEnd - cursor);
      const h = Math.min(book.height, 70);
      if (book.lean) {
        context.save();
        context.translate(cursor, shelfY);
        context.rotate(-0.16);
        context.fillStyle = book.color;
        context.fillRect(0, -h, w, h);
        context.fillStyle = withAlpha(PALETTE.cream, 0.22);
        context.fillRect(1, -h + 4, w - 2, 2);
        context.restore();
        cursor += w + 5;
      } else {
        const spine = context.createLinearGradient(cursor, shelfY, cursor + w, shelfY);
        spine.addColorStop(0, withAlpha('#000000', 0.25));
        spine.addColorStop(0.35, book.color);
        spine.addColorStop(1, withAlpha('#000000', 0.2));
        context.fillStyle = spine;
        context.fillRect(cursor, shelfY - h, w, h);
        context.fillStyle = withAlpha(PALETTE.ink, 0.5);
        context.fillRect(cursor + w - 2, shelfY - h, 2, h);
        if (book.band) {
          context.fillStyle = withAlpha(PALETTE.gold, 0.55);
          context.fillRect(cursor + 1, shelfY - h + 7, w - 2, 1.4);
          context.fillRect(cursor + 1, shelfY - 12, w - 2, 1.4);
        }
        cursor += w + 1.4;
      }
    }
  }

  // the clue journal, glowing until read
  const journalX = x + 34;
  const journalY = shelfTops[1] - 58;
  context.fillStyle = '#6f4526';
  context.beginPath();
  context.roundRect(journalX, journalY, 38, 56, 3);
  context.fill();
  context.fillStyle = '#8b5e31';
  context.fillRect(journalX + 3, journalY + 2, 32, 52);
  context.strokeStyle = PALETTE.gold;
  context.lineWidth = 2;
  context.strokeRect(journalX + 8, journalY + 8, 22, 34);
  drawStar(context, journalX + 19, journalY + 25, 6, 2, 4, clock * 0.4, withAlpha(PALETTE.goldBright, 0.85));
  context.strokeStyle = withAlpha(PALETTE.cream, 0.6);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(journalX + 13, journalY + 38);
  context.lineTo(journalX + 25, journalY + 38);
  context.stroke();
  if (!world.flags.clueRead) {
    const pulse = 0.5 + Math.sin(clock * 3.4) * 0.35;
    drawGlint(context, journalX + 34, journalY + 2, 6, pulse);
  }

  // shelf clutter: jars on top
  const jarY = y + 16;
  for (let i = 0; i < 3; i += 1) {
    const jx = x + 38 + i * 52;
    context.fillStyle = withAlpha(i === 1 ? '#5b8b90' : '#7a6537', 0.62);
    context.beginPath();
    context.roundRect(jx, jarY + 10, 22, 30, 4);
    context.fill();
    context.fillStyle = withAlpha(PALETTE.cream, 0.22);
    context.fillRect(jx + 3, jarY + 13, 2, 23);
    context.fillStyle = '#3e2b21';
    context.fillRect(jx - 1, jarY + 6, 24, 5);
  }

  // frame posts
  const frame = context.createLinearGradient(x, 0, x + width, 0);
  frame.addColorStop(0, '#3b2823');
  frame.addColorStop(0.18, '#7b5039');
  frame.addColorStop(0.55, '#52352a');
  frame.addColorStop(1, '#2c1c1c');
  context.fillStyle = frame;
  context.fillRect(x, y, 16, height);
  context.fillRect(x + width - 16, y, 16, height);
  context.fillRect(x, y, width, 16);
  context.fillRect(x, y + height - 16, width, 16);
  context.strokeStyle = withAlpha(PALETTE.cream, 0.16);
  context.lineWidth = 1.5;
  context.strokeRect(x + 3, y + 3, width - 6, height - 6);

  // carved top crest
  context.fillStyle = '#4f3328';
  context.beginPath();
  context.moveTo(x + 22, y);
  context.quadraticCurveTo(x + width / 2, y - 14, x + width - 22, y);
  context.lineTo(x + width - 28, y + 8);
  context.quadraticCurveTo(x + width / 2, y - 4, x + 28, y + 8);
  context.closePath();
  context.fill();
}

function drawGear(context, x, y, radius, rotation, tone = 'brass') {
  const teeth = 9;
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  context.beginPath();
  for (let i = 0; i < teeth * 2; i += 1) {
    const angle = (i * Math.PI) / teeth;
    const r = i % 2 === 0 ? radius : radius * 0.76;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  context.closePath();
  const metal = context.createLinearGradient(-radius, -radius, radius, radius);
  if (tone === 'brass') {
    metal.addColorStop(0, '#ffe39d');
    metal.addColorStop(0.45, PALETTE.brass);
    metal.addColorStop(1, PALETTE.brassDark);
  } else {
    metal.addColorStop(0, '#b7d7ca');
    metal.addColorStop(0.5, '#648a7c');
    metal.addColorStop(1, '#314f47');
  }
  context.fillStyle = metal;
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.ink, 0.65);
  context.lineWidth = 1.5;
  context.stroke();
  context.beginPath();
  context.arc(0, 0, radius * 0.3, 0, Math.PI * 2);
  context.fillStyle = '#1a1114';
  context.fill();
  context.beginPath();
  context.arc(-radius * 0.18, -radius * 0.22, radius * 0.12, 0, Math.PI * 2);
  context.fillStyle = withAlpha(PALETTE.cream, 0.5);
  context.fill();
  context.restore();
}

function drawWorkbench(context, world, clock) {
  context.save();
  context.shadowColor = 'rgba(4, 3, 10, 0.55)';
  context.shadowBlur = 16;
  context.shadowOffsetY = 10;
  context.fillStyle = PALETTE.woodDark;
  context.beginPath();
  context.roundRect(252, 424, 336, 34, 7);
  context.fill();
  context.restore();

  // legs
  const leg = context.createLinearGradient(265, 0, 292, 0);
  leg.addColorStop(0, '#3a2522');
  leg.addColorStop(0.5, '#6b4533');
  leg.addColorStop(1, '#2e1c1c');
  context.fillStyle = leg;
  context.fillRect(268, 452, 24, 208);
  context.fillRect(548, 452, 24, 208);
  context.fillStyle = withAlpha(PALETTE.ink, 0.65);
  context.fillRect(268, 652, 24, 8);
  context.fillRect(548, 652, 24, 8);

  // stretcher and lower shelf
  context.fillStyle = '#432b25';
  context.fillRect(292, 584, 256, 14);
  context.fillStyle = withAlpha(PALETTE.cream, 0.1);
  context.fillRect(292, 584, 256, 2);
  context.fillStyle = '#2c1c1b';
  context.fillRect(306, 598, 228, 10);

  // top
  const top = context.createLinearGradient(252, 424, 588, 458);
  top.addColorStop(0, '#8b5a3d');
  top.addColorStop(0.45, '#5d3b2c');
  top.addColorStop(1, '#3a2522');
  context.fillStyle = top;
  context.fillRect(252, 422, 336, 28);
  context.fillStyle = withAlpha(PALETTE.cream, 0.18);
  context.fillRect(252, 422, 336, 2);
  context.fillStyle = withAlpha(PALETTE.ink, 0.45);
  context.fillRect(252, 450, 336, 5);

  // apron and a shallow tool drawer
  context.fillStyle = '#4a2f29';
  context.fillRect(264, 455, 312, 26);
  context.fillStyle = '#2d1b1c';
  context.fillRect(276, 461, 122, 13);
  context.fillStyle = PALETTE.brassDark;
  context.fillRect(329, 465, 16, 4);

  // vice on the left
  context.fillStyle = '#4d5660';
  context.fillRect(266, 394, 32, 28);
  context.fillStyle = '#7a8794';
  context.fillRect(266, 394, 32, 6);
  context.fillStyle = '#3d454e';
  context.fillRect(284, 402, 34, 9);
  context.strokeStyle = '#aab4bd';
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(318, 406);
  context.lineTo(342, 406);
  context.stroke();

  // blueprint on the bench
  context.save();
  context.translate(370, 444);
  context.rotate(-0.04);
  context.fillStyle = '#d8d9be';
  context.fillRect(-58, -15, 116, 30);
  context.fillStyle = '#aab2a6';
  context.fillRect(-58, -15, 116, 2);
  context.strokeStyle = '#56767a';
  context.lineWidth = 1;
  context.beginPath();
  context.arc(-30, 2, 9, 0, Math.PI * 2);
  context.moveTo(-12, -8);
  context.lineTo(30, -8);
  context.moveTo(-12, -2);
  context.lineTo(22, -2);
  context.moveTo(34, 4);
  context.lineTo(48, 4);
  context.stroke();
  context.restore();

  // mug
  context.fillStyle = '#6d8b83';
  context.beginPath();
  context.roundRect(452, 396, 24, 28, 5);
  context.fill();
  context.strokeStyle = '#355c58';
  context.lineWidth = 3;
  context.beginPath();
  context.arc(478, 408, 7, -Math.PI / 2, Math.PI / 2);
  context.stroke();
  context.fillStyle = '#2d2429';
  context.beginPath();
  context.ellipse(464, 397, 12, 4, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.cream, 0.28);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(452, 406);
  context.lineTo(452, 416);
  context.stroke();

  // screwdrivers and a hammer
  context.strokeStyle = '#9c7b4b';
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(326, 418);
  context.lineTo(362, 408);
  context.stroke();
  context.strokeStyle = '#7f878c';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(362, 408);
  context.lineTo(376, 405);
  context.stroke();
  context.fillStyle = '#484f58';
  context.fillRect(410, 410, 4, 18);
  context.fillStyle = '#7a4b2a';
  context.fillRect(403, 404, 18, 9);

  // the brass gear, before it is pocketed
  if (!world.flags.gearFound) {
    const gy = 416 - Math.sin(clock * 1.7) * 1.4;
    context.save();
    context.shadowColor = withAlpha(PALETTE.goldBright, 0.8);
    context.shadowBlur = 15;
    drawGear(context, 520, gy, 17, clock * 0.23);
    context.restore();
    const pulse = 0.55 + Math.sin(clock * 3.2) * 0.35;
    drawGlint(context, 536, gy - 16, 7, pulse);
  } else {
    context.strokeStyle = withAlpha(PALETTE.brassDark, 0.55);
    context.lineWidth = 1.5;
    context.beginPath();
    context.ellipse(520, 430, 16, 5, 0, 0, Math.PI * 2);
    context.stroke();
  }

  // under-bench toolbox
  context.fillStyle = '#3b2a20';
  context.fillRect(314, 528, 94, 48);
  context.fillStyle = '#6b452e';
  context.fillRect(318, 532, 86, 12);
  context.strokeStyle = PALETTE.brassDark;
  context.lineWidth = 3;
  context.beginPath();
  context.arc(361, 532, 8, Math.PI, Math.PI * 2);
  context.stroke();
  context.fillStyle = PALETTE.brass;
  context.fillRect(358, 548, 12, 5);
}

function drawMachine(context, world, clock) {
  const heat = world.machineHeat;
  const fixed = world.flags.machineFixed;

  context.save();
  context.shadowColor = 'rgba(3, 2, 8, 0.6)';
  context.shadowBlur = 24;
  context.shadowOffsetY = 12;
  context.fillStyle = '#241722';
  context.beginPath();
  context.ellipse(1020, 646, 154, 20, 0, 0, Math.PI * 2);
  context.fill();
  context.restore();

  // base plinth
  const base = context.createLinearGradient(0, 596, 0, 652);
  base.addColorStop(0, '#8d5a2c');
  base.addColorStop(0.25, '#5b3a25');
  base.addColorStop(1, '#2c1c1d');
  context.fillStyle = base;
  context.beginPath();
  context.roundRect(890, 594, 266, 56, 10);
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.cream, 0.16);
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = '#1e1318';
  context.fillRect(906, 640, 234, 8);
  for (let i = 0; i < 7; i += 1) {
    context.fillStyle = i % 2 === 0 ? PALETTE.brass : PALETTE.brassDark;
    context.beginPath();
    context.arc(916 + i * 34, 628, 3, 0, Math.PI * 2);
    context.fill();
  }

  // pipes behind the body
  context.strokeStyle = '#7c5128';
  context.lineWidth = 13;
  context.beginPath();
  context.moveTo(916, 540);
  context.bezierCurveTo(862, 552, 860, 612, 908, 620);
  context.stroke();
  context.strokeStyle = withAlpha(PALETTE.cream, 0.2);
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(914, 536);
  context.bezierCurveTo(866, 548, 864, 606, 906, 615);
  context.stroke();
  context.strokeStyle = '#8d5a2c';
  context.lineWidth = 9;
  context.beginPath();
  context.moveTo(1128, 376);
  context.bezierCurveTo(1184, 392, 1178, 454, 1148, 470);
  context.stroke();

  // body
  const body = context.createLinearGradient(920, 260, 1128, 600);
  body.addColorStop(0, '#d1974d');
  body.addColorStop(0.18, '#9a6331');
  body.addColorStop(0.46, '#6f452a');
  body.addColorStop(0.68, '#8e5b33');
  body.addColorStop(1, '#3c2722');
  context.fillStyle = body;
  context.beginPath();
  context.roundRect(918, 246, 212, 360, 34);
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.ink, 0.7);
  context.lineWidth = 3;
  context.stroke();

  // copper bands and rivets
  for (const bandY of [300, 388, 520, 584]) {
    const band = context.createLinearGradient(918, bandY, 1130, bandY);
    band.addColorStop(0, '#6e3d27');
    band.addColorStop(0.3, '#c77c4a');
    band.addColorStop(0.55, '#7a4027');
    band.addColorStop(1, '#4b2a20');
    context.fillStyle = band;
    context.fillRect(916, bandY, 216, 13);
    context.fillStyle = withAlpha(PALETTE.cream, 0.18);
    context.fillRect(916, bandY, 216, 2);
    for (let i = 0; i < 6; i += 1) {
      context.fillStyle = PALETTE.brass;
      context.beginPath();
      context.arc(930 + i * 38, bandY + 6, 2.2, 0, Math.PI * 2);
      context.fill();
    }
  }

  // glass dome with the inner gear train
  context.save();
  const domeX = 950;
  const domeY = 268;
  const domeW = 148;
  const domeH = 126;
  context.beginPath();
  context.roundRect(domeX, domeY, domeW, domeH, 24);
  context.clip();
  const glass = context.createLinearGradient(domeX, domeY, domeX, domeY + domeH);
  glass.addColorStop(0, withAlpha('#8dd0d0', 0.28));
  glass.addColorStop(1, withAlpha('#132633', 0.85));
  context.fillStyle = glass;
  context.fillRect(domeX, domeY, domeW, domeH);
  const spin = clock * (0.35 + heat * 2.4);
  context.save();
  context.translate(1002, 326);
  drawGear(context, 0, 0, 30, spin, 'patina');
  drawGear(context, 34, 24, 20, -spin * 1.7, 'brass');
  drawGear(context, -30, 30, 16, spin * 2.1, 'brass');
  context.restore();
  if (fixed) {
    const innerGlow = context.createRadialGradient(1024, 328, 4, 1024, 328, 80);
    innerGlow.addColorStop(0, withAlpha(PALETTE.glowMagic, 0.35 + Math.sin(clock * 3) * 0.08));
    innerGlow.addColorStop(1, withAlpha(PALETTE.glowMagic, 0));
    context.fillStyle = innerGlow;
    context.fillRect(domeX, domeY, domeW, domeH);
  }
  context.fillStyle = withAlpha(PALETTE.cream, 0.12);
  context.beginPath();
  context.moveTo(domeX + 10, domeY + 4);
  context.lineTo(domeX + 50, domeY + 4);
  context.lineTo(domeX + 20, domeY + domeH);
  context.lineTo(domeX + 4, domeY + domeH);
  context.closePath();
  context.fill();
  context.restore();

  context.strokeStyle = '#5f3a22';
  context.lineWidth = 6;
  context.beginPath();
  context.roundRect(950, 268, 148, 126, 24);
  context.stroke();
  context.strokeStyle = withAlpha(PALETTE.cream, 0.25);
  context.lineWidth = 1.5;
  context.stroke();

  // top cap and crescent ornament
  const cap = context.createLinearGradient(0, 218, 0, 266);
  cap.addColorStop(0, '#e2b45c');
  cap.addColorStop(0.55, '#8d5a2c');
  cap.addColorStop(1, '#4a2b1a');
  context.fillStyle = cap;
  context.beginPath();
  context.roundRect(946, 218, 156, 42, 18);
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.ink, 0.6);
  context.lineWidth = 2;
  context.stroke();
  context.strokeStyle = '#6a431f';
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(1024, 218);
  context.lineTo(1024, 188);
  context.stroke();
  context.fillStyle = fixed ? PALETTE.goldBright : '#8d6a35';
  context.beginPath();
  context.arc(1024, 178, 12, 0.3, Math.PI * 2 + 0.3);
  context.arc(1024, 178, 8, 0, Math.PI * 2);
  context.fill('evenodd');
  if (fixed) {
    context.save();
    context.shadowColor = PALETTE.goldBright;
    context.shadowBlur = 18;
    drawStar(context, 1024, 178, 5 + Math.sin(clock * 4) * 1.5, 2, 4, clock * 0.5, PALETTE.cream);
    context.restore();
  }

  // pressure gauge
  context.fillStyle = '#2e2726';
  context.beginPath();
  context.arc(1092, 332, 25, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = PALETTE.brass;
  context.lineWidth = 5;
  context.stroke();
  context.fillStyle = '#ddd2b4';
  context.beginPath();
  context.arc(1092, 332, 18, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#56453a';
  context.lineWidth = 2;
  const needle = fixed ? 0.7 + Math.sin(clock * 2.4) * 0.18 : -1.9;
  context.beginPath();
  context.moveTo(1092, 332);
  context.lineTo(1092 + Math.cos(needle) * 15, 332 + Math.sin(needle) * 15);
  context.stroke();
  context.fillStyle = '#3a2a23';
  context.beginPath();
  context.arc(1092, 332, 3, 0, Math.PI * 2);
  context.fill();

  // moon-code readout
  context.save();
  context.fillStyle = '#17161f';
  context.beginPath();
  context.roundRect(936, 416, 100, 42, 7);
  context.fill();
  context.strokeStyle = PALETTE.brass;
  context.lineWidth = 3;
  context.stroke();
  const readout = context.createLinearGradient(0, 416, 0, 458);
  readout.addColorStop(0, withAlpha(fixed ? PALETTE.goldBright : '#57606e', 0.22));
  readout.addColorStop(1, withAlpha(fixed ? PALETTE.gold : '#11131b', 0.1));
  context.fillStyle = readout;
  context.fillRect(940, 420, 92, 34);
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = `700 19px ${FONT.mono}`;
  context.fillStyle = fixed ? withAlpha(PALETTE.goldBright, 0.95) : withAlpha(PALETTE.uiDim, 0.7);
  context.fillText(fixed ? world.code.join(' \u00b7 ') : '-- \u00b7 -- \u00b7 --', 986, 439);
  context.fillStyle = withAlpha(PALETTE.uiDim, 0.8);
  context.font = `8px ${FONT.mono}`;
  context.fillText('MOON CODE', 986, 410);
  context.restore();

  // the heart socket, empty until the gear is used
  const socketX = 1068;
  const socketY = 486;
  context.fillStyle = '#161018';
  context.beginPath();
  context.arc(socketX, socketY, 47, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#6d4724';
  context.lineWidth = 7;
  context.stroke();
  context.strokeStyle = withAlpha(PALETTE.gold, 0.42);
  context.lineWidth = 1.5;
  context.beginPath();
  context.arc(socketX, socketY, 53, 0, Math.PI * 2);
  context.stroke();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    context.fillStyle = PALETTE.brass;
    context.beginPath();
    context.arc(socketX + Math.cos(angle) * 59, socketY + Math.sin(angle) * 59, 2.6, 0, Math.PI * 2);
    context.fill();
  }
  if (fixed) {
    context.save();
    context.shadowColor = withAlpha(PALETTE.goldBright, 0.85);
    context.shadowBlur = 18;
    drawGear(context, socketX, socketY, 37, clock * 1.4 + heat, 'brass');
    context.restore();
  } else {
    context.fillStyle = '#0c0910';
    context.beginPath();
    context.arc(socketX, socketY, 34, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = withAlpha(PALETTE.gold, 0.5 + Math.sin(clock * 2.4) * 0.2);
    context.setLineDash([5, 6]);
    context.lineWidth = 2;
    context.beginPath();
    context.arc(socketX, socketY, 25, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([]);
    context.fillStyle = withAlpha(PALETTE.gold, 0.8);
    context.font = `700 9px ${FONT.mono}`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText('GEAR', socketX, socketY);
  }

  // plaque
  context.fillStyle = '#2b1c1c';
  context.beginPath();
  context.roundRect(952, 546, 144, 24, 5);
  context.fill();
  context.strokeStyle = PALETTE.brassDark;
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = withAlpha(PALETTE.gold, 0.8);
  context.font = `700 10px ${FONT.mono}`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('MOONLIGHT ENGINE', 1024, 558);

  // steam wisps when running
  if (fixed) {
    for (let i = 0; i < 3; i += 1) {
      const phase = (clock * 0.6 + i * 0.33) % 1;
      const px = 982 + i * 35;
      const py = 238 - phase * 58;
      context.fillStyle = withAlpha(PALETTE.cream, (1 - phase) * 0.12);
      context.beginPath();
      context.arc(px + Math.sin(phase * 6 + i) * 5, py, 6 + phase * 11, 0, Math.PI * 2);
      context.fill();
    }
  }
}

function drawDrawerCabinet(context, world, clock) {
  const unlocked = world.flags.drawerUnlocked;
  const fixed = world.flags.machineFixed;

  context.save();
  context.shadowColor = 'rgba(3, 2, 8, 0.55)';
  context.shadowBlur = 16;
  context.shadowOffsetY = 9;
  context.fillStyle = '#2b1b1f';
  context.beginPath();
  context.roundRect(696, 512, 176, 154, 9);
  context.fill();
  context.restore();

  const body = context.createLinearGradient(700, 516, 868, 660);
  body.addColorStop(0, '#714632');
  body.addColorStop(0.5, '#4b2f28');
  body.addColorStop(1, '#291a1e');
  context.fillStyle = body;
  context.beginPath();
  context.roundRect(700, 516, 168, 146, 8);
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.cream, 0.12);
  context.lineWidth = 1.5;
  context.stroke();

  // top lip
  context.fillStyle = '#8b5a3d';
  context.beginPath();
  context.roundRect(694, 508, 180, 16, 5);
  context.fill();
  context.fillStyle = withAlpha(PALETTE.cream, 0.2);
  context.fillRect(698, 509, 172, 2);
  context.fillStyle = withAlpha(PALETTE.ink, 0.45);
  context.fillRect(698, 522, 172, 4);

  // upper drawer
  context.fillStyle = '#3a2421';
  context.fillRect(710, 534, 148, 44);
  context.fillStyle = '#5c3a2c';
  context.fillRect(714, 538, 140, 36);
  context.fillStyle = withAlpha(PALETTE.cream, 0.12);
  context.fillRect(714, 538, 140, 2);
  context.fillStyle = withAlpha(PALETTE.ink, 0.5);
  context.fillRect(714, 570, 140, 4);
  context.fillStyle = PALETTE.brass;
  context.beginPath();
  context.arc(784, 556, 4.5, 0, Math.PI * 2);
  context.fill();

  // lock plate and keyhole
  context.fillStyle = PALETTE.brassDark;
  context.beginPath();
  context.roundRect(832, 546, 18, 22, 4);
  context.fill();
  context.strokeStyle = PALETTE.brass;
  context.lineWidth = 1.5;
  context.stroke();
  context.fillStyle = '#120c12';
  context.beginPath();
  context.arc(841, 554, 2.6, 0, Math.PI * 2);
  context.fill();
  context.fillRect(839.8, 555, 2.4, 6);
  if (!unlocked) {
    const pulse = 0.4 + Math.sin(clock * 2.5) * 0.2;
    context.strokeStyle = withAlpha(PALETTE.gold, pulse);
    context.lineWidth = 1;
    context.beginPath();
    context.arc(841, 557, 13, 0, Math.PI * 2);
    context.stroke();
  }

  // lower drawer, open or shut
  if (!unlocked) {
    context.fillStyle = '#3a2421';
    context.fillRect(710, 596, 148, 54);
    context.fillStyle = '#553528';
    context.fillRect(714, 600, 140, 46);
    context.fillStyle = withAlpha(PALETTE.cream, 0.11);
    context.fillRect(714, 600, 140, 2);
    context.fillStyle = PALETTE.brass;
    context.beginPath();
    context.roundRect(766, 618, 36, 8, 4);
    context.fill();
    context.strokeStyle = PALETTE.brassDark;
    context.lineWidth = 1;
    context.stroke();
  } else {
    // dark cavity
    context.fillStyle = '#110b10';
    context.fillRect(710, 590, 148, 64);
    const glow = context.createRadialGradient(784, 620, 4, 784, 620, 74);
    glow.addColorStop(0, withAlpha(fixed ? PALETTE.glowMagic : PALETTE.glowCool, 0.45));
    glow.addColorStop(1, withAlpha(fixed ? PALETTE.glowMagic : PALETTE.glowCool, 0));
    context.fillStyle = glow;
    context.fillRect(704, 584, 160, 78);

    // the moon dial
    context.save();
    context.translate(784, 620);
    context.fillStyle = '#252036';
    context.beginPath();
    context.arc(0, 0, 29, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = PALETTE.brass;
    context.lineWidth = 3;
    context.stroke();
    context.strokeStyle = withAlpha(PALETTE.gold, 0.75);
    context.lineWidth = 1.5;
    for (const r of [21, 14, 8]) {
      context.beginPath();
      context.arc(0, 0, r, 0, Math.PI * 2);
      context.stroke();
    }
    context.fillStyle = fixed ? PALETTE.goldBright : withAlpha(PALETTE.uiDim, 0.7);
    context.font = `700 9px ${FONT.mono}`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const digits = fixed ? world.code : [0, 0, 0];
    context.fillText(String(digits[0]), 0, -17);
    context.fillText(String(digits[1]), 14.7, 8.5);
    context.fillText(String(digits[2]), -14.7, 8.5);
    context.fillStyle = fixed ? withAlpha(PALETTE.goldBright, 0.8) : withAlpha(PALETTE.uiDim, 0.5);
    context.beginPath();
    context.arc(0, 0, 2.5, 0, Math.PI * 2);
    context.fill();
    if (fixed) {
      context.strokeStyle = withAlpha(PALETTE.goldBright, 0.7);
      context.lineWidth = 1;
      context.beginPath();
      context.arc(0, 0, 34 + Math.sin(clock * 3) * 2, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();

    // pulled-out drawer front
    const front = context.createLinearGradient(0, 640, 0, 674);
    front.addColorStop(0, '#5c3a2c');
    front.addColorStop(1, '#2c1b1c');
    context.fillStyle = front;
    context.beginPath();
    context.roundRect(710, 642, 148, 26, 5);
    context.fill();
    context.strokeStyle = withAlpha(PALETTE.cream, 0.14);
    context.lineWidth = 1;
    context.stroke();
    context.fillStyle = withAlpha(PALETTE.cream, 0.08);
    context.fillRect(718, 646, 132, 2);
    context.fillStyle = PALETTE.brass;
    context.beginPath();
    context.roundRect(766, 650, 36, 7, 4);
    context.fill();
  }

  // little brass label
  context.fillStyle = withAlpha(PALETTE.gold, 0.55);
  context.font = `700 8px ${FONT.mono}`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(unlocked ? 'MOON DIAL' : 'KEEP CLOSED', 784, 648);
}

function drawCat(context, world, clock) {
  const hovered = world.hovered === 'cat';
  const breathe = Math.sin(clock * 1.5) * 0.03;
  const cushionX = 456;
  const cushionY = 640;

  // cushion
  context.save();
  context.translate(cushionX, cushionY);
  context.scale(1, 0.3);
  const cushion = context.createRadialGradient(-12, -8, 8, 0, 0, 86);
  cushion.addColorStop(0, '#3d7e7b');
  cushion.addColorStop(1, '#183f44');
  context.fillStyle = cushion;
  context.beginPath();
  context.arc(0, 0, 84, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = withAlpha(PALETTE.gold, 0.35);
  context.lineWidth = 4;
  context.beginPath();
  context.arc(0, 0, 70, 0, Math.PI * 2);
  context.stroke();
  context.restore();
  for (let i = 0; i < 9; i += 1) {
    const angle = (i / 9) * Math.PI * 2;
    context.fillStyle = PALETTE.gold;
    context.beginPath();
    context.arc(cushionX + Math.cos(angle) * 80, cushionY + Math.sin(angle) * 24, 2.2, 0, Math.PI * 2);
    context.fill();
  }

  // curled body
  context.save();
  context.translate(446, 628);
  context.scale(1, 1 + breathe);
  const fur = context.createRadialGradient(-20, -26, 6, 0, 0, 78);
  fur.addColorStop(0, PALETTE.catLight);
  fur.addColorStop(0.55, PALETTE.catOrange);
  fur.addColorStop(1, '#8f4c25');
  context.fillStyle = fur;
  context.beginPath();
  context.ellipse(0, 0, 64, 40, -0.08, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = withAlpha('#5f2e19', 0.45);
  context.lineWidth = 1.5;
  context.stroke();

  // stripes
  context.strokeStyle = withAlpha(PALETTE.catStripe, 0.55);
  context.lineWidth = 4;
  context.lineCap = 'round';
  for (let i = 0; i < 4; i += 1) {
    context.beginPath();
    context.arc(-4 + i * 15, -4, 26 - i * 3, Math.PI * 1.1, Math.PI * 1.55);
    context.stroke();
  }

  // tail around the front
  context.strokeStyle = PALETTE.catOrange;
  context.lineWidth = 12;
  context.beginPath();
  context.moveTo(-52, 12);
  context.quadraticCurveTo(-70, 35, -34, 42);
  context.quadraticCurveTo(8, 46, 18, 32);
  context.stroke();
  context.strokeStyle = withAlpha(PALETTE.catStripe, 0.5);
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(-58, 22);
  context.lineTo(-62, 32);
  context.moveTo(-44, 36);
  context.lineTo(-40, 44);
  context.stroke();

  // head
  context.save();
  context.translate(28, -18);
  context.rotate(0.12);
  const headFur = context.createRadialGradient(-8, -8, 2, 0, 0, 34);
  headFur.addColorStop(0, PALETTE.catLight);
  headFur.addColorStop(1, PALETTE.catOrange);
  context.fillStyle = headFur;
  context.beginPath();
  context.arc(0, 0, 29, 0, Math.PI * 2);
  context.fill();
  // ears
  context.fillStyle = PALETTE.catOrange;
  context.beginPath();
  context.moveTo(-22, -18);
  context.lineTo(-30, -42);
  context.lineTo(-8, -27);
  context.closePath();
  context.fill();
  context.beginPath();
  context.moveTo(18, -20);
  context.lineTo(33, -40);
  context.lineTo(31, -12);
  context.closePath();
  context.fill();
  context.fillStyle = '#eaa3a0';
  context.beginPath();
  context.moveTo(-22, -23);
  context.lineTo(-26, -36);
  context.lineTo(-13, -27);
  context.closePath();
  context.fill();
  context.beginPath();
  context.moveTo(20, -24);
  context.lineTo(29, -35);
  context.lineTo(28, -17);
  context.closePath();
  context.fill();
  // cream muzzle
  context.fillStyle = PALETTE.catCream;
  context.beginPath();
  context.ellipse(0, 12, 17, 12, 0, 0, Math.PI * 2);
  context.fill();
  // eyes: closed, or one curious eye when hovered
  context.strokeStyle = '#3a2015';
  context.lineWidth = 2;
  context.lineCap = 'round';
  if (hovered) {
    context.fillStyle = '#3a2015';
    context.beginPath();
    context.ellipse(-8, -2, 3.5, 4.5, 0, 0, Math.PI * 2);
    context.ellipse(8, -2, 2.2, 4.2, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = PALETTE.cream;
    context.beginPath();
    context.arc(-9, -3.5, 1, 0, Math.PI * 2);
    context.fill();
  } else {
    context.beginPath();
    context.arc(-9, -2, 6, 0.2, Math.PI - 0.2);
    context.arc(9, -2, 6, 0.2, Math.PI - 0.2);
    context.stroke();
  }
  // nose and whiskers
  context.fillStyle = '#b06a68';
  context.beginPath();
  context.moveTo(0, 8);
  context.lineTo(-3, 12);
  context.lineTo(3, 12);
  context.closePath();
  context.fill();
  context.strokeStyle = withAlpha('#f6e4c7', 0.7);
  context.lineWidth = 0.9;
  context.beginPath();
  context.moveTo(-8, 12);
  context.lineTo(-26, 9);
  context.moveTo(-8, 15);
  context.lineTo(-25, 18);
  context.moveTo(8, 12);
  context.lineTo(26, 9);
  context.moveTo(8, 15);
  context.lineTo(25, 18);
  context.stroke();
  context.restore();

  // a key peeking from beneath the cushion, before it is found
  if (!world.flags.keyFound) {
    context.save();
    context.translate(506, 650);
    context.rotate(0.38);
    context.strokeStyle = '#c9a75e';
    context.lineWidth = 3.5;
    context.lineCap = 'round';
    context.beginPath();
    context.arc(0, 0, 6, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = '#c9a75e';
    context.fillRect(5, -2, 17, 4);
    context.fillRect(16, 2, 4, 5);
    context.restore();
    drawGlint(context, 520, 638, 6 + Math.sin(clock * 2.8) * 1.5, 0.7);
  }

  // sleepy Zs
  if (!hovered) {
    context.fillStyle = withAlpha(PALETTE.cream, 0.5 + Math.sin(clock * 1.8) * 0.2);
    context.font = `700 12px ${FONT.ui}`;
    context.textAlign = 'left';
    context.textBaseline = 'middle';
    context.fillText('z', 512, 600 - (clock * 5) % 18);
    context.font = `700 9px ${FONT.ui}`;
    context.fillText('z', 524, 588 - (clock * 4) % 14);
  }
  context.restore();
}

function drawFloorClutter(context, world, clock) {
  // rolled blueprint leaning by the shelf
  context.save();
  context.translate(276, 662);
  context.rotate(-0.22);
  context.fillStyle = '#c8c3a1';
  context.beginPath();
  context.roundRect(-8, -74, 16, 74, 7);
  context.fill();
  context.strokeStyle = '#8b896f';
  context.lineWidth = 1;
  context.stroke();
  context.fillStyle = '#9caf9d';
  context.fillRect(-7, -70, 14, 8);
  context.restore();

  // a few gears and bolts near the machine
  drawGear(context, 1172, 672, 11, clock * 0.12, 'patina');
  drawGear(context, 848, 682, 7, -clock * 0.2);
  context.fillStyle = '#8d6a3a';
  context.beginPath();
  context.arc(892, 688, 3, 0, Math.PI * 2);
  context.arc(918, 694, 2.2, 0, Math.PI * 2);
  context.arc(862, 696, 1.8, 0, Math.PI * 2);
  context.fill();

  // a tiny potted fern by the bookshelf
  context.fillStyle = '#7a4a2c';
  context.beginPath();
  context.moveTo(238, 660);
  context.lineTo(260, 660);
  context.lineTo(256, 684);
  context.lineTo(242, 684);
  context.closePath();
  context.fill();
  context.fillStyle = '#9a6331';
  context.fillRect(236, 656, 26, 6);
  context.strokeStyle = '#3f6a63';
  context.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const angle = -1.9 + i * 0.32;
    context.beginPath();
    context.moveTo(249, 658);
    context.quadraticCurveTo(249 + Math.cos(angle) * 18, 658 + Math.sin(angle) * 30, 249 + Math.cos(angle) * 26, 658 + Math.sin(angle) * 42);
    context.stroke();
  }
}

export function drawProps(context, world, clock) {
  drawRug(context, clock);
  drawBookshelf(context, world, clock);
  drawWorkbench(context, world, clock);
  drawMachine(context, world, clock);
  drawDrawerCabinet(context, world, clock);
  drawCat(context, world, clock);
  drawFloorClutter(context, world, clock);
}

// Atmosphere: floating dust in the lamplight, a cool moonbeam, the engine's warm halo, a soft
// vignette and the golden confetti of the win screen. These are painted over the room but under
// the interface, so they never hide a hotspot label.

import { VIEW } from './config.js';
import { PALETTE, withAlpha } from './colors.js';
import { createRandom } from './random.js';

export function createAmbient(seed = 20261206) {
  const random = createRandom(seed);
  return {
    dust: Array.from({ length: 54 }, () => ({
      x: random() * VIEW.width,
      y: 40 + random() * 620,
      radius: 0.7 + random() * 2.1,
      speed: 3 + random() * 11,
      drift: -7 + random() * 14,
      phase: random() * Math.PI * 2,
      warm: random() > 0.32,
    })),
    confetti: Array.from({ length: 40 }, () => ({
      x: random() * VIEW.width,
      y: random() * 420,
      size: 2 + random() * 5,
      speed: 22 + random() * 46,
      phase: random() * Math.PI * 2,
      spin: -2 + random() * 4,
    })),
  };
}

function drawDust(context, clock, ambient, world) {
  context.save();
  context.globalCompositeOperation = 'lighter';
  for (const mote of ambient.dust) {
    const x = ((mote.x + clock * mote.drift + Math.sin(clock * 0.6 + mote.phase) * 9) % (VIEW.width + 40) + VIEW.width + 40) % (VIEW.width + 40) - 20;
    const y = ((mote.y - clock * mote.speed) % 720 + 720) % 720 + 10;
    const twinkle = 0.5 + Math.sin(clock * 1.8 + mote.phase) * 0.35;
    const nearLamp = Math.max(0, 1 - Math.hypot(x - 704, y - 180) / 290);
    const nearWindow = Math.max(0, 1 - Math.hypot(x - 410, y - 190) / 250);
    const alpha = twinkle * (0.08 + nearLamp * 0.22 + nearWindow * 0.12);
    context.fillStyle = mote.warm
      ? withAlpha(PALETTE.goldBright, alpha)
      : withAlpha('#cfe2ff', alpha * 0.85);
    context.beginPath();
    context.arc(x, y, mote.radius * (0.7 + nearLamp * 0.6), 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

function drawLampHalo(context, clock) {
  context.save();
  context.globalCompositeOperation = 'lighter';
  const pulse = 0.86 + Math.sin(clock * 1.1) * 0.06;
  const halo = context.createRadialGradient(704, 182, 3, 704, 182, 220 * pulse);
  halo.addColorStop(0, withAlpha(PALETTE.glowWarm, 0.18));
  halo.addColorStop(0.35, withAlpha(PALETTE.gold, 0.07));
  halo.addColorStop(1, withAlpha(PALETTE.gold, 0));
  context.fillStyle = halo;
  context.fillRect(440, 0, 560, 520);
  context.restore();
}

function drawMachineAura(context, world, clock) {
  if (world.machineHeat < 0.03) return;
  const heat = world.machineHeat;
  context.save();
  context.globalCompositeOperation = 'lighter';
  const pulse = 0.9 + Math.sin(clock * 3.2) * 0.08;
  const aura = context.createRadialGradient(1024, 420, 10, 1024, 430, 210 * pulse);
  aura.addColorStop(0, withAlpha(PALETTE.glowMagic, 0.18 * heat));
  aura.addColorStop(0.4, withAlpha(PALETTE.gold, 0.07 * heat));
  aura.addColorStop(1, withAlpha(PALETTE.gold, 0));
  context.fillStyle = aura;
  context.fillRect(800, 180, 450, 520);
  context.restore();

  // warm light licking the wall above the engine
  context.save();
  context.globalCompositeOperation = 'lighter';
  context.fillStyle = withAlpha(PALETTE.gold, 0.035 * heat * (0.7 + Math.sin(clock * 2.2) * 0.3));
  context.beginPath();
  context.ellipse(1024, 300, 240, 130, 0, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawVignette(context) {
  const vignette = context.createRadialGradient(640, 350, 220, 640, 380, 760);
  vignette.addColorStop(0, 'rgba(4, 3, 10, 0)');
  vignette.addColorStop(0.7, 'rgba(4, 3, 10, 0.1)');
  vignette.addColorStop(1, 'rgba(4, 3, 10, 0.46)');
  context.fillStyle = vignette;
  context.fillRect(0, 0, VIEW.width, VIEW.sceneHeight);
}

function drawWinConfetti(context, world, clock, ambient) {
  if (world.phase !== 'win') return;
  context.save();
  context.globalCompositeOperation = 'lighter';
  for (const piece of ambient.confetti) {
    const y = ((piece.y + world.winClock * piece.speed) % (VIEW.height + 30)) - 15;
    const x = piece.x + Math.sin(world.winClock * 1.2 + piece.phase) * 26;
    context.save();
    context.translate(x, y);
    context.rotate(world.winClock * piece.spin + piece.phase);
    context.fillStyle = withAlpha(piece.phase > 3 ? PALETTE.cream : PALETTE.goldBright, 0.4 + Math.sin(world.winClock * 4 + piece.phase) * 0.25);
    context.fillRect(-piece.size / 2, -piece.size / 6, piece.size, piece.size / 3);
    context.restore();
  }
  context.restore();
}

export function drawEffects(context, world, clock, ambient) {
  drawLampHalo(context, clock);
  drawMachineAura(context, world, clock);
  drawDust(context, clock, ambient, world);
  drawVignette(context);
  drawWinConfetti(context, world, clock, ambient);
}

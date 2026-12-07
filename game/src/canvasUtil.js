// Small canvas helpers shared by the painted scene and the UI: rounded paths, wrapped text,
// easing, and a few reusable ornaments. No game rules live here.

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

export function roundRectPath(context, x, y, width, height, radius) {
  const r = Math.min(radius, Math.abs(width) / 2, Math.abs(height) / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.lineTo(x + width - r, y);
  context.quadraticCurveTo(x + width, y, x + width, y + r);
  context.lineTo(x + width, y + height - r);
  context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  context.lineTo(x + r, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - r);
  context.lineTo(x, y + r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.closePath();
}

export function fillRoundRect(context, x, y, width, height, radius, fill) {
  roundRectPath(context, x, y, width, height, radius);
  context.fillStyle = fill;
  context.fill();
}

export function strokeRoundRect(context, x, y, width, height, radius, stroke, lineWidth = 2) {
  roundRectPath(context, x, y, width, height, radius);
  context.strokeStyle = stroke;
  context.lineWidth = lineWidth;
  context.stroke();
}

/** Break text into lines that fit `maxWidth` in the current font. Respects explicit newlines. */
export function wrapText(context, text, maxWidth) {
  const out = [];
  for (const paragraph of String(text).split('\n')) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      out.push('');
      continue;
    }
    let line = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const test = `${line} ${words[i]}`;
      if (context.measureText(test).width <= maxWidth) line = test;
      else {
        out.push(line);
        line = words[i];
      }
    }
    out.push(line);
  }
  return out;
}

export function drawWrappedText(context, text, x, y, maxWidth, lineHeight) {
  const lines = wrapText(context, text, maxWidth);
  lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
  return lines.length;
}

/** A four-point star, used for glints and the title emblem. */
export function drawStar(context, x, y, outer, inner, points, rotation = 0, fill = '#fff7d8') {
  context.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  context.closePath();
  context.fillStyle = fill;
  context.fill();
}

/** A soft diamond glint. */
export function drawGlint(context, x, y, size, alpha = 1) {
  context.save();
  context.globalAlpha = alpha;
  context.translate(x, y);
  context.rotate(Math.PI / 4);
  context.fillStyle = '#ffe4a0';
  context.fillRect(-size / 2, -size / 2, size, size);
  context.restore();
}

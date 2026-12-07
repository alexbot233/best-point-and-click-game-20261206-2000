// A tiny seeded random number generator (mulberry32). The dust motes, stars and book spines are
// laid out once from fixed seeds, so the painted room is identical every visit and staged
// screenshots never shuffle their scenery.

export function createRandom(seed) {
  let a = seed | 0;
  return function random() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random number in [min, max). */
export function between(random, min, max) {
  return min + random() * (max - min);
}

/** One of an array, chosen by the generator. */
export function pick(random, list) {
  return list[Math.min(list.length - 1, Math.floor(random() * list.length))];
}

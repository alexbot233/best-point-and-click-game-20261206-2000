// The pocket catalogue. Items are plain data; the pocket rail draws their portraits and the
// puzzle file decides what they can do. Two treasures, one for each half of the little mystery.

export const ITEMS = {
  gear: {
    id: 'gear',
    name: 'Brass Gear',
    shortName: 'Gear',
    kind: 'machine part',
    color: '#e0a84c',
    description: 'A warm brass gear with seven teeth. It looks like a missing heart.',
    useLine: 'It might fit the engine\u2019s empty socket.',
  },
  key: {
    id: 'key',
    name: 'Old Key',
    shortName: 'Key',
    kind: 'brass key',
    color: '#d9b66b',
    description: 'A little key, green at the edges and shaped like a moon.',
    useLine: 'The drawer\u2019s keyhole is exactly this shape.',
  },
};

/** Pocket order, left to right. */
export const ITEM_ORDER = ['gear', 'key'];

export function itemById(id) {
  return ITEMS[id] ?? null;
}

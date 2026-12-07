// The room's clickable furniture. Each hotspot is a stage-space rectangle, a name for the hover
// chip, and a verb for the label. Hit testing walks the list backwards, so the cat on the rug sits
// in front of the workbench it overlaps.

export const HOTSPOTS = [
  {
    id: 'bookshelf',
    x: 54, y: 102, width: 204, height: 394,
    label: 'Bookshelf',
    verb: 'Search',
  },
  {
    id: 'window',
    x: 296, y: 84, width: 236, height: 222,
    label: 'Moonlit Window',
    verb: 'Look',
  },
  {
    id: 'workbench',
    x: 252, y: 398, width: 336, height: 252,
    label: 'Workbench',
    verb: 'Search',
  },
  {
    id: 'cat',
    x: 362, y: 582, width: 180, height: 94,
    label: 'Sleeping Cat',
    verb: 'Examine',
  },
  {
    id: 'drawer',
    x: 696, y: 510, width: 176, height: 152,
    label: 'Locked Drawer',
    verb: 'Examine',
  },
  {
    id: 'machine',
    x: 872, y: 122, width: 304, height: 522,
    label: 'Moonlight Engine',
    verb: 'Examine',
  },
];

export function hotspotById(id) {
  return HOTSPOTS.find((spot) => spot.id === id) ?? null;
}

export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const spot = HOTSPOTS[i];
    if (x >= spot.x && x <= spot.x + spot.width && y >= spot.y && y <= spot.y + spot.height) return spot;
  }
  return null;
}

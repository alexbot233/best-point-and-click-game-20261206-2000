// The workshop's paint box. Warm brass and lamplight against a cool indigo dusk; every drawing
// file pulls its colours from here so the room reads as one painted illustration.

export const PALETTE = {
  backdrop: '#0b0b16',
  ink: '#100e18',
  night: '#141326',
  nightSoft: '#221f3b',
  wallHigh: '#17162c',
  wallMid: '#25213c',
  wallLow: '#3b2a36',
  wainscot: '#2a1f2a',
  wainscotLine: '#493040',
  beam: '#1b1220',
  beamLight: '#4a2f38',
  floorHigh: '#5a3d37',
  floorLow: '#2c1f29',
  floorLine: '#1c131d',
  floorGlow: '#8b624a',
  paper: '#e9d6a9',
  paperShade: '#c9ae7c',
  cream: '#f9edc9',
  gold: '#e2b45c',
  goldBright: '#ffd783',
  goldDark: '#9a6a28',
  brass: '#c58a3d',
  brassDark: '#7c511f',
  copper: '#b96b42',
  copperDark: '#6d3525',
  patina: '#4c8a78',
  patinaDark: '#2d5b52',
  teal: '#2e7d7a',
  tealDark: '#194b4e',
  scarf: '#e0a64b',
  scarfDark: '#a66a24',
  hair: '#2a1b26',
  skin: '#f0c49d',
  skinShade: '#d99a72',
  boot: '#4a2d2a',
  coat: '#2e6a72',
  coatDark: '#1d454d',
  coatLight: '#4b9394',
  catOrange: '#cf7d38',
  catLight: '#f0ae5d',
  catStripe: '#9c5126',
  catCream: '#f6d9ae',
  moon: '#f4e7bb',
  moonShadow: '#c9b98b',
  skyTop: '#0f1738',
  skyMid: '#233867',
  skyLow: '#4d5b8a',
  star: '#fff7d8',
  curtain: '#6b2734',
  curtainDark: '#401522',
  curtainLight: '#944351',
  wood: '#5d3b2c',
  woodDark: '#33201c',
  woodLight: '#8b5a3d',
  rug: '#7b2f39',
  rugDark: '#4d1d2a',
  rugGold: '#c9954d',
  shadow: 'rgba(8, 5, 16, 0.5)',
  glowWarm: 'rgba(255, 190, 92, 0.55)',
  glowCool: 'rgba(150, 190, 255, 0.4)',
  glowMagic: 'rgba(255, 221, 138, 0.6)',
  uiPanel: 'rgba(18, 17, 36, 0.94)',
  uiPanelLight: 'rgba(45, 39, 66, 0.94)',
  uiText: '#f5e8c8',
  uiMuted: '#b9a98d',
  uiDim: '#756b7e',
  good: '#8fd6a8',
  bad: '#e88980',
};

/** A colour with a new alpha, handy for layered glazing. Accepts hex and rgb/rgba strings. */
export function withAlpha(color, alpha) {
  if (color.startsWith('rgb')) {
    const parts = color.match(/[\d.]+/g);
    if (parts === null || parts.length < 3) return color;
    return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${alpha})`;
  }
  const value = color.replace('#', '');
  const number = Number.parseInt(value.length === 3
    ? value.split('').map((c) => c + c).join('')
    : value, 16);
  const r = (number >> 16) & 255;
  const g = (number >> 8) & 255;
  const b = number & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

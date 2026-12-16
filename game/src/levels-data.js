// levels-data.js — the twelve conservatory scenes, their 120 differences
// and the 120 curios each difference hides. Coordinates are normalised to
// the picture panel (0..1 across, 0..1 down) so the same data drives both
// panels, the hint rings and the click test. Every difference is drawn by
// render-scene.js in two states: `a` on the left picture, `b` on the right.
// A state is a colour, or null when the curio is simply not there. Scenes
// 9-12 reuse the in-window paintings mirrored (`flip`) under a new grade,
// with their own ten differences, so every count stays real and playable.

export const SCENES = [
  {
    id: 'dawn-glasshouse', name: 'Dawn Glasshouse', asset: 'assets/scene1.jpg',
    tagline: 'First light through arched glass', grade: 'rgba(255,176,72,0.10)',
    diffs: [
      { x: 0.16, y: 0.22, kind: 'lantern', a: '#ffb347', b: '#ff5d73', curio: 'Amber Dawn Lantern' },
      { x: 0.50, y: 0.16, kind: 'clock', a: '#f7e7bd', b: '#bfe3ff', curio: 'Glasshouse Clock' },
      { x: 0.83, y: 0.26, kind: 'butterfly', a: '#ff8ac2', b: null, curio: 'Rosewing Moth' },
      { x: 0.30, y: 0.58, kind: 'flower', a: '#ff6b6b', b: '#ffd93d', curio: 'Sunrise Hibiscus' },
      { x: 0.66, y: 0.52, kind: 'gear', a: '#c9973f', b: '#8a5a2b', curio: 'Brass Escapement' },
      { x: 0.12, y: 0.82, kind: 'pot', a: '#b56545', b: '#4e7a5a', curio: 'Terracotta Fern Pot' },
      { x: 0.88, y: 0.78, kind: 'orb', a: '#ffe9a8', b: null, curio: 'Dewlight Orb' },
      { x: 0.38, y: 0.34, kind: 'bird', a: '#4ecdc4', b: '#ffb347', curio: 'Dawn Glass Finch' },
      { x: 0.74, y: 0.70, kind: 'mushroom', a: '#ff8a5c', b: '#5ce1a0', curio: 'Sunrise Cap Fungus' },
      { x: 0.52, y: 0.88, kind: 'key', a: '#e8c766', b: null, curio: 'Dawn Keeper Key' },
    ],
  },
  {
    id: 'orchid-hall', name: 'Orchid Hall', asset: 'assets/scene2.jpg',
    tagline: 'Hanging blooms in violet mist', grade: 'rgba(190,120,255,0.10)',
    diffs: [
      { x: 0.22, y: 0.18, kind: 'flower', a: '#e879c6', b: '#ffffff', curio: 'Moon Orchid' },
      { x: 0.58, y: 0.24, kind: 'lantern', a: '#c9a7ff', b: null, curio: 'Violet Mist Lantern' },
      { x: 0.85, y: 0.40, kind: 'butterfly', a: '#7dd7ff', b: '#ffb347', curio: 'Mistwing Butterfly' },
      { x: 0.38, y: 0.48, kind: 'ribbon', a: '#ff5d73', b: '#4ecdc4', curio: 'Festival Ribbon' },
      { x: 0.70, y: 0.66, kind: 'pot', a: '#7a4e8a', b: '#b56545', curio: 'Orchid Keeper Pot' },
      { x: 0.14, y: 0.72, kind: 'mushroom', a: '#ff8a5c', b: null, curio: 'Ember Cap Fungus' },
      { x: 0.52, y: 0.86, kind: 'key', a: '#e8c766', b: '#9aa5b1', curio: 'Orchid Vault Key' },
      { x: 0.90, y: 0.16, kind: 'orb', a: '#ffe9a8', b: '#c9a7ff', curio: 'Orchid Dew Orb' },
      { x: 0.08, y: 0.42, kind: 'bird', a: '#ffffff', b: null, curio: 'Violet Hall Wren' },
      { x: 0.84, y: 0.86, kind: 'gear', a: '#c9973f', b: '#7a4e8a', curio: 'Mist Irrigation Gear' },
    ],
  },
  {
    id: 'fern-grotto', name: 'Fern Grotto', asset: 'assets/scene3.jpg',
    tagline: 'A waterfall behind mossy stone', grade: 'rgba(80,220,160,0.10)',
    diffs: [
      { x: 0.18, y: 0.30, kind: 'mushroom', a: '#5ce1a0', b: '#ff8a5c', curio: 'Glowcap Cluster' },
      { x: 0.46, y: 0.20, kind: 'bird', a: '#4ecdc4', b: null, curio: 'Grotto Kingfisher' },
      { x: 0.78, y: 0.34, kind: 'lantern', a: '#a8ffc9', b: '#ffb347', curio: 'Fernlight Lantern' },
      { x: 0.32, y: 0.62, kind: 'orb', a: '#b8fff1', b: null, curio: 'Spring Pearl' },
      { x: 0.62, y: 0.58, kind: 'flower', a: '#ffffff', b: '#e879c6', curio: 'Waterfall Lily' },
      { x: 0.88, y: 0.72, kind: 'gear', a: '#7a8a99', b: '#c9973f', curio: 'Millrace Gear' },
      { x: 0.10, y: 0.86, kind: 'pot', a: '#4e7a5a', b: '#7a4e8a', curio: 'Mossbound Pot' },
      { x: 0.68, y: 0.14, kind: 'butterfly', a: '#a8ffc9', b: '#ff8ac2', curio: 'Grotto Fernwing' },
      { x: 0.46, y: 0.84, kind: 'fish', a: '#4ecdc4', b: null, curio: 'Spring Pool Fish' },
      { x: 0.90, y: 0.50, kind: 'key', a: '#9aa5b1', b: '#e8c766', curio: 'Waterfall Gate Key' },
    ],
  },
  {
    id: 'koi-atrium', name: 'Koi Atrium', asset: 'assets/scene4.jpg',
    tagline: 'Lanterns over a still pond', grade: 'rgba(255,120,90,0.08)',
    diffs: [
      { x: 0.24, y: 0.20, kind: 'lantern', a: '#ff6b6b', b: '#ffd93d', curio: 'Pond Festival Lantern' },
      { x: 0.72, y: 0.18, kind: 'ribbon', a: '#ffd93d', b: null, curio: 'Bridge Bunting' },
      { x: 0.42, y: 0.44, kind: 'bird', a: '#ffffff', b: '#ffb347', curio: 'Atrium Crane' },
      { x: 0.16, y: 0.68, kind: 'fish', a: '#ff7b54', b: '#ffffff', curio: 'Ember Koi' },
      { x: 0.58, y: 0.74, kind: 'fish', a: '#ffffff', b: null, curio: 'Snow Koi' },
      { x: 0.84, y: 0.62, kind: 'flower', a: '#ff8ac2', b: '#ff6b6b', curio: 'Lotus Bloom' },
      { x: 0.36, y: 0.88, kind: 'orb', a: '#ffe9a8', b: '#7dd7ff', curio: 'Pondlight Orb' },
      { x: 0.90, y: 0.34, kind: 'butterfly', a: '#ffd93d', b: '#ff8ac2', curio: 'Pond Dragonwing' },
      { x: 0.08, y: 0.44, kind: 'pot', a: '#4e7a5a', b: '#b56545', curio: 'Lotus Keeper Pot' },
      { x: 0.76, y: 0.88, kind: 'gear', a: '#c9973f', b: null, curio: 'Pond Pump Gear' },
    ],
  },
  {
    id: 'lantern-dusk', name: 'Lantern Dusk Atrium', asset: 'assets/scene5.jpg',
    tagline: 'The pond at lantern-light dusk', grade: 'rgba(255,190,90,0.12)',
    diffs: [
      { x: 0.20, y: 0.26, kind: 'flower', a: '#ff5d73', b: '#ffd93d', curio: 'Dusk Lotus Bloom' },
      { x: 0.54, y: 0.16, kind: 'clock', a: '#ffe9a8', b: null, curio: 'Dusk Clock' },
      { x: 0.84, y: 0.32, kind: 'bird', a: '#ffb347', b: '#4ecdc4', curio: 'Dusk Finch' },
      { x: 0.34, y: 0.56, kind: 'pot', a: '#c97b4a', b: '#4e7a5a', curio: 'Dusk Fern Pot' },
      { x: 0.68, y: 0.60, kind: 'gear', a: '#c9973f', b: null, curio: 'Irrigation Gear' },
      { x: 0.12, y: 0.84, kind: 'mushroom', a: '#e8c766', b: '#ff8a5c', curio: 'Twilight Cap Fungus' },
      { x: 0.88, y: 0.82, kind: 'key', a: '#9aa5b1', b: '#e8c766', curio: 'Dusk Keeper Key' },
      { x: 0.38, y: 0.32, kind: 'lantern', a: '#ffb347', b: '#ff5d73', curio: 'First Dusk Lantern' },
      { x: 0.58, y: 0.84, kind: 'fish', a: '#ff7b54', b: '#ffffff', curio: 'Twilight Koi' },
      { x: 0.08, y: 0.58, kind: 'butterfly', a: '#c9a7ff', b: null, curio: 'Dusk Moth' },
    ],
  },
  {
    id: 'butterfly-loft', name: 'Butterfly Loft', asset: 'assets/scene6.jpg',
    tagline: 'Wings above the spiral stair', grade: 'rgba(255,150,200,0.09)',
    diffs: [
      { x: 0.16, y: 0.20, kind: 'butterfly', a: '#ff8ac2', b: '#7dd7ff', curio: 'Loft Emperor' },
      { x: 0.48, y: 0.30, kind: 'butterfly', a: '#ffd93d', b: null, curio: 'Sulphur Wing' },
      { x: 0.80, y: 0.22, kind: 'lantern', a: '#ffb3d9', b: '#a8ffc9', curio: 'Chrysalis Lantern' },
      { x: 0.28, y: 0.58, kind: 'flower', a: '#e879c6', b: '#ffffff', curio: 'Nectar Vine Bloom' },
      { x: 0.64, y: 0.52, kind: 'ribbon', a: '#4ecdc4', b: '#ff5d73', curio: 'Stair Ribbon' },
      { x: 0.88, y: 0.74, kind: 'orb', a: '#ffe9a8', b: null, curio: 'Pollen Orb' },
      { x: 0.40, y: 0.84, kind: 'pot', a: '#b56545', b: '#7a4e8a', curio: 'Vine Keeper Pot' },
      { x: 0.66, y: 0.82, kind: 'mushroom', a: '#ff8ac2', b: '#ffd93d', curio: 'Loft Cap Fungus' },
      { x: 0.10, y: 0.62, kind: 'key', a: '#e8c766', b: '#9aa5b1', curio: 'Chrysalis Case Key' },
      { x: 0.92, y: 0.46, kind: 'bird', a: '#7dd7ff', b: null, curio: 'Loft Swallow' },
    ],
  },
  {
    id: 'rain-roof', name: 'Rain Roof', asset: 'assets/scene7.jpg',
    tagline: 'Storm light on wet glass', grade: 'rgba(110,160,255,0.12)',
    diffs: [
      { x: 0.22, y: 0.24, kind: 'orb', a: '#bfe3ff', b: '#ffe9a8', curio: 'Rain Pearl' },
      { x: 0.56, y: 0.18, kind: 'lantern', a: '#7dd7ff', b: null, curio: 'Storm Lantern' },
      { x: 0.84, y: 0.38, kind: 'bird', a: '#9aa5b1', b: '#ffffff', curio: 'Roof Swift' },
      { x: 0.36, y: 0.52, kind: 'flower', a: '#7dd7ff', b: '#e879c6', curio: 'Rain Lily' },
      { x: 0.70, y: 0.64, kind: 'gear', a: '#8a9bb0', b: '#c9973f', curio: 'Gutter Gear' },
      { x: 0.14, y: 0.80, kind: 'mushroom', a: '#7dd7ff', b: null, curio: 'Drizzle Cap' },
      { x: 0.52, y: 0.88, kind: 'key', a: '#e8c766', b: '#9aa5b1', curio: 'Rain Roof Key' },
      { x: 0.90, y: 0.14, kind: 'clock', a: '#bfe3ff', b: '#ffe9a8', curio: 'Storm Glass Clock' },
      { x: 0.08, y: 0.52, kind: 'ribbon', a: '#4ecdc4', b: '#ffd93d', curio: 'Rain Chain Ribbon' },
      { x: 0.86, y: 0.86, kind: 'pot', a: '#4e5a8a', b: '#4e7a5a', curio: 'Rainwater Fern Pot' },
    ],
  },
  {
    id: 'moonlit-conservatory', name: 'Moonlit Conservatory', asset: 'assets/scene8.jpg',
    tagline: 'Fireflies under the great clock', grade: 'rgba(90,110,255,0.14)',
    diffs: [
      { x: 0.50, y: 0.18, kind: 'clock', a: '#eaf2ff', b: '#ffe9a8', curio: 'Great Moon Clock' },
      { x: 0.16, y: 0.34, kind: 'lantern', a: '#bfe3ff', b: '#ffb347', curio: 'Moonmoth Lantern' },
      { x: 0.84, y: 0.30, kind: 'butterfly', a: '#c9a7ff', b: null, curio: 'Luna Moth' },
      { x: 0.30, y: 0.64, kind: 'flower', a: '#ffffff', b: '#7dd7ff', curio: 'Night Bloom' },
      { x: 0.66, y: 0.58, kind: 'orb', a: '#ffe9a8', b: '#bfe3ff', curio: 'Firefly Orb' },
      { x: 0.88, y: 0.80, kind: 'gear', a: '#c9973f', b: '#8a9bb0', curio: 'Midnight Gear' },
      { x: 0.12, y: 0.86, kind: 'pot', a: '#4e5a8a', b: '#b56545', curio: 'Starlight Pot' },
      { x: 0.30, y: 0.20, kind: 'bird', a: '#eaf2ff', b: '#c9a7ff', curio: 'Moonlit Owl' },
      { x: 0.52, y: 0.86, kind: 'mushroom', a: '#bfe3ff', b: null, curio: 'Mooncap Fungus' },
      { x: 0.72, y: 0.38, kind: 'key', a: '#e8c766', b: '#9aa5b1', curio: 'Midnight Vault Key' },
    ],
  },
  {
    id: 'sunroom-arcade', name: 'Sunroom Arcade', asset: 'assets/scene1.jpg', flip: true,
    tagline: 'Noon light down the mirrored arcade', grade: 'rgba(255,214,120,0.14)',
    diffs: [
      { x: 0.14, y: 0.20, kind: 'clock', a: '#ffe9a8', b: '#bfe3ff', curio: 'Arcade Noon Clock' },
      { x: 0.44, y: 0.14, kind: 'lantern', a: '#ffd93d', b: null, curio: 'Sunroom Lantern' },
      { x: 0.78, y: 0.24, kind: 'flower', a: '#ff8ac2', b: '#ffffff', curio: 'Arcade Hibiscus' },
      { x: 0.26, y: 0.50, kind: 'gear', a: '#c9973f', b: '#8a5a2b', curio: 'Sun Blind Gear' },
      { x: 0.60, y: 0.44, kind: 'butterfly', a: '#ffb347', b: '#7dd7ff', curio: 'Noon Emperor Wing' },
      { x: 0.88, y: 0.56, kind: 'pot', a: '#b56545', b: '#4e7a5a', curio: 'Arcade Palm Pot' },
      { x: 0.16, y: 0.78, kind: 'orb', a: '#ffe9a8', b: '#ffb347', curio: 'Sunbeam Orb' },
      { x: 0.48, y: 0.72, kind: 'ribbon', a: '#ff5d73', b: '#4ecdc4', curio: 'Arcade Festival Ribbon' },
      { x: 0.72, y: 0.86, kind: 'mushroom', a: '#ff8a5c', b: null, curio: 'Warm Stone Cap' },
      { x: 0.34, y: 0.90, kind: 'key', a: '#9aa5b1', b: '#e8c766', curio: 'Arcade Gate Key' },
    ],
  },
  {
    id: 'mist-fernery', name: 'Mist Fernery', asset: 'assets/scene3.jpg', flip: true,
    tagline: 'Morning mist over the fern beds', grade: 'rgba(170,255,220,0.13)',
    diffs: [
      { x: 0.20, y: 0.22, kind: 'lantern', a: '#a8ffc9', b: '#ffe9a8', curio: 'Mist Fern Lantern' },
      { x: 0.52, y: 0.16, kind: 'butterfly', a: '#5ce1a0', b: null, curio: 'Fernery Greenwing' },
      { x: 0.84, y: 0.28, kind: 'flower', a: '#ffffff', b: '#ff8ac2', curio: 'Mist Lily' },
      { x: 0.34, y: 0.48, kind: 'bird', a: '#4ecdc4', b: '#ffffff', curio: 'Fernery Kingfisher' },
      { x: 0.66, y: 0.52, kind: 'mushroom', a: '#5ce1a0', b: '#ffd93d', curio: 'Mist Glowcap' },
      { x: 0.12, y: 0.70, kind: 'gear', a: '#7a8a99', b: '#c9973f', curio: 'Mist Pump Gear' },
      { x: 0.44, y: 0.80, kind: 'orb', a: '#b8fff1', b: null, curio: 'Fern Dew Pearl' },
      { x: 0.78, y: 0.76, kind: 'pot', a: '#4e7a5a', b: '#b56545', curio: 'Mist Fern Pot' },
      { x: 0.90, y: 0.52, kind: 'key', a: '#e8c766', b: '#9aa5b1', curio: 'Fernery Gate Key' },
      { x: 0.24, y: 0.90, kind: 'fish', a: '#4ecdc4', b: '#ffb347', curio: 'Mist Pool Fish' },
    ],
  },
  {
    id: 'orchid-night-market', name: 'Orchid Night Market', asset: 'assets/scene2.jpg', flip: true,
    tagline: 'Stall lanterns among the orchids', grade: 'rgba(255,150,190,0.13)',
    diffs: [
      { x: 0.16, y: 0.18, kind: 'lantern', a: '#ff5d73', b: '#ffd93d', curio: 'Market Stall Lantern' },
      { x: 0.46, y: 0.22, kind: 'ribbon', a: '#e879c6', b: '#4ecdc4', curio: 'Night Market Bunting' },
      { x: 0.80, y: 0.16, kind: 'clock', a: '#ffe9a8', b: null, curio: 'Market Closing Clock' },
      { x: 0.30, y: 0.46, kind: 'flower', a: '#ff8ac2', b: '#ffffff', curio: 'Stall Orchid Bouquet' },
      { x: 0.62, y: 0.50, kind: 'butterfly', a: '#c9a7ff', b: '#ffb347', curio: 'Market Nightwing' },
      { x: 0.88, y: 0.62, kind: 'orb', a: '#ffe9a8', b: '#ff8ac2', curio: 'Lantern Stall Orb' },
      { x: 0.14, y: 0.76, kind: 'pot', a: '#7a4e8a', b: '#c97b4a', curio: 'Market Orchid Pot' },
      { x: 0.48, y: 0.84, kind: 'key', a: '#e8c766', b: null, curio: 'Stall Strongbox Key' },
      { x: 0.74, y: 0.86, kind: 'mushroom', a: '#e879c6', b: '#ff8a5c', curio: 'Market Glow Fungus' },
      { x: 0.92, y: 0.38, kind: 'bird', a: '#ffffff', b: '#ffb347', curio: 'Night Market Sparrow' },
    ],
  },
  {
    id: 'tidepool-terrace', name: 'Tidepool Terrace', asset: 'assets/scene4.jpg', flip: true,
    tagline: 'Dawn pools on the glass terrace', grade: 'rgba(120,220,255,0.13)',
    diffs: [
      { x: 0.18, y: 0.20, kind: 'ribbon', a: '#4ecdc4', b: '#ffd93d', curio: 'Terrace Bridge Ribbon' },
      { x: 0.50, y: 0.14, kind: 'lantern', a: '#7dd7ff', b: '#ffb347', curio: 'Tidepool Lantern' },
      { x: 0.84, y: 0.26, kind: 'bird', a: '#ffffff', b: null, curio: 'Terrace Crane' },
      { x: 0.28, y: 0.48, kind: 'fish', a: '#ff7b54', b: '#7dd7ff', curio: 'Dawn Tide Koi' },
      { x: 0.62, y: 0.56, kind: 'flower', a: '#ff8ac2', b: '#ffffff', curio: 'Terrace Lotus' },
      { x: 0.90, y: 0.70, kind: 'gear', a: '#8a9bb0', b: '#c9973f', curio: 'Tide Gate Gear' },
      { x: 0.12, y: 0.82, kind: 'orb', a: '#bfe3ff', b: '#ffe9a8', curio: 'Tidepool Pearl' },
      { x: 0.44, y: 0.86, kind: 'fish', a: '#ffffff', b: '#ff7b54', curio: 'Terrace Snow Koi' },
      { x: 0.72, y: 0.88, kind: 'pot', a: '#4e7a5a', b: '#7a4e8a', curio: 'Terrace Lotus Pot' },
      { x: 0.36, y: 0.30, kind: 'butterfly', a: '#7dd7ff', b: null, curio: 'Pool Skimmer Wing' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, scene) => sum + scene.diffs.length, 0);
export const DIFFS_PER_SCENE = 10;

export function curioIndex(sceneIndex, diffIndex) {
  return sceneIndex * DIFFS_PER_SCENE + diffIndex;
}

export function allCurios() {
  const list = [];
  SCENES.forEach((scene, si) => {
    scene.diffs.forEach((diff, di) => {
      list.push({ index: curioIndex(si, di), scene: scene.name, kind: diff.kind, name: diff.curio });
    });
  });
  return list;
}

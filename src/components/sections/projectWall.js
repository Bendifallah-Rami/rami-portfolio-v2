/**
 * Geometry and camera of the project wall. The wall is a 2 x 2 map of plates: three projects and
 * a link to the rest. World units are twice the size things are usually seen at, so the browser
 * always scales images down.
 */
const GAP = 48;
const SCREEN = { w: 1280, h: 640 };
const PHONE = { w: 616, h: 2 * SCREEN.h + GAP };
const PAD = 120;
const LABEL = 520;
const INNER = 3 * SCREEN.w + 2 * GAP;

export const PLATE = { w: INNER + 2 * PAD, h: PAD + LABEL + PHONE.h + PAD, gap: 120 };
export const WORLD = { w: 2 * PLATE.w + PLATE.gap, h: 2 * PLATE.h + PLATE.gap };

const top = PAD + LABEL;

// Six wide screens in a grid
const grid = Array.from({ length: 6 }, (_, index) => ({
  x: PAD + (index % 3) * (SCREEN.w + GAP),
  y: top + Math.floor(index / 3) * (SCREEN.h + GAP),
  ...SCREEN,
}));

// One large screen and three phones
const large = INNER - 3 * (PHONE.w + GAP);
const mixed = [
  { x: PAD, y: top, w: large, h: PHONE.h },
  ...[0, 1, 2].map((index) => ({ x: PAD + large + GAP + index * (PHONE.w + GAP), y: top, ...PHONE })),
];

/** Places inside a plate, by number of screens. */
export const tilesFor = (count) => (count === mixed.length ? mixed : grid);

export const plateAt = (index) => ({
  x: (index % 2) * (PLATE.w + PLATE.gap),
  y: Math.floor(index / 2) * (PLATE.h + PLATE.gap),
});

const lerp = (from, to, amount) => from + (to - from) * amount;

/** Camera part way between two others. `amount` is already eased. */
export function between(from, to, amount, width) {
  const zoom = Math.log(to.z / from.z);
  let z = from.z * Math.exp(zoom * amount);
  let along = amount;

  if (Math.abs(zoom) > 0.25) {
    // Zooming: keep the straight line on screen, not on the map
    along = (1 / z - 1 / from.z) / (1 / to.z - 1 / from.z);
  } else {
    // Travelling: rise a little, more for long trips, so you see where you are going
    const distance = Math.hypot(to.x - from.x, to.y - from.y) * from.z;
    z *= 1 - Math.min(0.55, distance / (width * 5)) * Math.sin(Math.PI * amount);
  }

  return {
    x: lerp(from.x, to.x, along),
    y: lerp(from.y, to.y, along),
    z,
    cx: lerp(from.cx, to.cx, amount),
    cy: lerp(from.cy, to.cy, amount),
  };
}

export const toTransform = ({ x, y, z, cx, cy }) =>
  `translate(${cx - x * z}px, ${cy - y * z}px) scale(${z})`;

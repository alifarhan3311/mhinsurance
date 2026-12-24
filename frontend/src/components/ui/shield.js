/**
 * The shield that runs through the site, drawn around (0, 0) and one unit wide.
 * `.shield-mask` in styles/index.css uses the same outline.
 */
const OUTLINE = [
  ['M', 0, -0.55],
  ['C', -0.15, -0.44, -0.32, -0.4, -0.5, -0.4],
  ['L', -0.5, 0.02],
  ['C', -0.5, 0.3, -0.28, 0.46, 0, 0.55],
  ['C', 0.28, 0.46, 0.5, 0.3, 0.5, 0.02],
  ['L', 0.5, -0.4],
  ['C', 0.32, -0.4, 0.15, -0.44, 0, -0.55],
];

// The part of the shield with straight sides, as a share of its width.
const STRAIGHT_TOP = -0.4;
const STRAIGHT_HEIGHT = 0.42;

/** SVG path data for a shield `size` px wide, centred on (x, y). */
export const shieldPath = (x, y, size) =>
  `${OUTLINE.map(([command, ...points]) =>
    [command, ...points.map((point, index) => (point * size + (index % 2 ? y : x)).toFixed(1))].join(' '),
  ).join('')}Z`;

/** The smallest shield that hides none of a box this size, and where its centre must be. */
export function shieldAround(width, height) {
  const size = Math.max(width, height / STRAIGHT_HEIGHT);
  return { x: width / 2, y: -STRAIGHT_TOP * size, size };
}

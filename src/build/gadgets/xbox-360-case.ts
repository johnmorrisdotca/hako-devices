// The horizontal 2005 case. The upper and lower faces curve in towards
// the middle. Coordinates include the height of the feet.
import { across, bar, facing, type Piece, place, type Point, skin, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { eased } from "./pocket-parts.ts";

export const left = -136.6;
export const right = 154.3;
export const front = 124;
export const white = "console-white";
export const mesh = { only: "mesh", weight: 0 } as const;
export const trayX = -50;
export const trayY = 54;
export const usbX = 128;
export const memorySlots = [-70, -24];
export const memoryY = 24.5;
export const ejectX = -116.5;
const mid = (left + right) / 2;
const half = (right - left) / 2;
const waist = (x: number) => 1 - ((x - mid) / half) ** 2;
export const top = (x: number) => 83 - 6.3 * waist(x);
export const base = (x: number) => 2.4 + 6.3 * waist(x);
const stations = Array.from({ length: 13 }, (_, i) => left + i * (right - left) / 12);
const inner = [left + 8, ...stations.slice(1)];
const side = (x: number): Point[] => {
  const hi = top(x);
  const low = base(x);
  return [
    [-129, low + 5], [-127, low + 1], [-124, low],
    [101, low], [105, low + 1.4], [105, hi - 1.4],
    [101, hi], [-124, hi], [-127, hi - 1], [-129, hi - 5],
  ];
};

// The face is a separate piece with a curved lip. Its apertures continue
// through the faceplate to the tray guides and the inward-opening flap.
const trayMouth = plate(-125, 46, 27, 62, 7.6, 4);
const usbMouth = plate(119, 14, 137, 70, 8.6, 4);
const memoryMouths = memorySlots.map(x => plate(x - 20, memoryY - 4.9, x + 20, memoryY + 4.9, 4.8, 3));
const face: Point[] = [
  ...stations.slice(1, -1).map((x): Point => [x, base(x) + 0.3]),
  ...plate(right - 26, 3.3, right, 82, [8, 8, 0, 0], 4).slice(0, 10),
  ...stations.slice(1, -1).reverse().map((x): Point => [x, top(x) - 0.3]),
  ...plate(left, 3.3, left + 26, 82, [0, 0, 8, 8], 4).slice(2),
];

// The outer eight millimetres of the end panel contain the socket and
// both latch seats. The main case starts behind the bottom of each recess.
function endPanel(): Piece {
  const panel = plate(-129, 2.4, 105, 83, [1.4, 1.4, 5, 5], 3);
  const holes = [
    plate(25.8, 18, 52.2, 30, 2, 3),
    plate(46, 33, 66, 51, 8, 4),
    plate(-125, 35, -117, 49, 1.5, 2),
  ];
  return solid(white, layer(panel, -8, 0, holes), facing.left(left, 0, 0), mesh);
}

export function casework(): Piece[] {
  const sections = stations.map(x => across(side(x), x));
  // The drive has an uninterrupted path behind the front opening.
  const lower = inner.map(x => across([...side(x).slice(0, 5), [105, 44], [-129, 44]], x));
  const upper = inner.map(x => across([[-129, 65], [105, 65], ...side(x).slice(5)], x));
  const back = plate(left + 8, 44, right, 65);
  const opening = plate(-125, 44.5, 27, 64.5, 2, 2);
  const fascia = eased(face, 104.5, front, { holes: [trayMouth, usbMouth, ...memoryMouths], front: 7, steps: 3, smooth: 0.85 });
  return [
    solid(white, skin(sections, 42), place(), { weight: 1.4, plain: true, only: "drawing" }),
    solid(white, skin(lower, 42), place(), mesh),
    solid(white, skin(upper, 42), place(), mesh),
    solid(white, layer(back, -129, 105, [opening]), place(), mesh),
    endPanel(),
    bar("plastic-char", 152, 20, 1, 0, place(trayX, 54.5, -32), mesh),
    bar(white, 152, 20, 96, 0, place(trayX, 54.5, -80), mesh),
    solid(white, fascia, place(), { weight: 1.1, plain: true, line: layer(face, 104.5, front, [], [0, 7]) }),
    ...[-116, 132].flatMap(x => [-84, 82].map(z =>
      bar("rubber-grey", 5.8, 3.5, 14.5, 0, place(x, 1.75, z), mesh, 1))),
  ];
}

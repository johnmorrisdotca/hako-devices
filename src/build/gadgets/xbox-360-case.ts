// The horizontal 2005 case. The upper and lower faces curve in towards
// the middle. Coordinates include the height of the feet.
import { across, bar, type Piece, place, type Point, skin, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";

export const left = -136.6;
export const right = 154.3;
export const front = 124;
export const white = "console-white";
export const mesh = { only: "mesh", weight: 0 } as const;
export const trayX = -59;
export const trayY = 54;
export const usbX = 128;
const mid = (left + right) / 2;
const half = (right - left) / 2;
const waist = (x: number) => 1 - ((x - mid) / half) ** 2;
export const top = (x: number) => 83 - 6.3 * waist(x);
export const base = (x: number) => 2.4 + 6.3 * waist(x);
const stations = Array.from({ length: 13 }, (_, i) => left + i * (right - left) / 12);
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
export const trayMouth = plate(-135, 45.5, 18, 63.5, 7.6, 5);
export const usbMouth = plate(119, 14, 137, 70, 8.6, 5);
const face: Point[] = [
  ...stations.map((x): Point => [x, base(x) + 0.3]),
  ...[...stations].reverse().map((x): Point => [x, top(x) - 0.3]),
];

export function casework(): Piece[] {
  const sections = stations.map(x => across(side(x), x));
  // The drive has an uninterrupted path behind the front opening.
  const lower = stations.map(x => across([...side(x).slice(0, 5), [105, 44], [-129, 44]], x));
  const upper = stations.map(x => across([[-129, 65], [105, 65], ...side(x).slice(5)], x));
  const back = plate(left, 44, right, 65);
  const opening = plate(-134, 44.5, 18, 64.5, 2, 2);
  const fascia = layer(face, 104.5, front, [trayMouth, usbMouth], [0, 1.2]);
  return [
    solid(white, skin(sections, 42), place(), { weight: 1.4, plain: true, only: "drawing" }),
    solid(white, skin(lower, 42), place(), mesh),
    solid(white, skin(upper, 42), place(), mesh),
    solid(white, layer(back, -129, 105, [opening]), place(), mesh),
    bar("plastic-char", 152, 20, 1, 0, place(trayX, 54.5, -32), mesh),
    bar(white, 152, 20, 96, 0, place(trayX, 54.5, -80), mesh),
    solid(white, fascia, place(), { weight: 1.1, crease: 78, plain: true }),
    ...[-116, 132].flatMap(x => [-84, 82].map(z =>
      bar("rubber-grey", 5.8, 3.5, 14.5, 0, place(x, 1.75, z), mesh, 1))),
  ];
}

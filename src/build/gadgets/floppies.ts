// Floppy disks of every size, standing on the edge a hand holds, with the label to the front: flat cases (flat-shell.ts) with the disk itself inside, seen through the windows.
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, type Gadget, type Piece, type Point, place, sheet, solid } from "../solid.ts";
import { flatCase, laid, layer, mirrored, onSide, plate, SKIN, slot } from "./flat-shell.ts";
import type { Laying } from "./label-art.ts";
import * as art from "./label-art-floppies.ts";

const round = (x: number, y: number, r: number, seg = 32): Point[] => circle(r, seg, x, y);
/** The disk inside, seen through the windows of the case: in a drawing, what shows of it in each window of the front. */
const inside = (wide: number, thick: number, x: number, y: number, r: number, hole: number, windows: readonly (readonly Point[])[], cut: readonly Point[] | undefined, mat: Material = "magnetic-brown"): Piece[] => [
  solid(mat, layer(round(x, y, r, 72), -0.05, 0.05, [round(x, y, hole, 48)]), place(-wide / 2, 0, 0), { only: "mesh", weight: 0 }),
  ...windows.map((points, i) => sheet(mat, points, place(-wide / 2, 0, thick / 2), { only: "drawing", weight: 0.7, ...(i === 0 && cut ? { holes: [cut] } : {}) })),
];

/** A disk entirely inside a drive keeps its case dimensions without a visible label. */
function enclosedCase(mat: Material, outline: readonly Point[], width: number, half: number): Gadget {
  return { pieces: [solid(mat, layer(outline, -half, half), place(-width / 2, 0, 0), { only: "mesh" })] };
}

/** The hard case of 1982 with its sliding metal shutter, the hub on its back. Sizes from ECMA-125, places from a photograph of both sides. */
export function threeAndAHalf(state?: DeviceState, lay?: Lay): Doored {
  const [W, T] = [90, 3.3];
  const mat: Material = "floppy-blue";
  const h = T / 2;
  const [lowRight, lowLeft] = [plate(0, 0, W, 9, [2, 0, 0, 0]).slice(0, 5), plate(0, 0, W, 9, [0, 0, 0, 2]).slice(-5)];
  const topLeft = plate(0, 80, W, 94, [0, 0, 1.6, 0]).slice(2, 7);
  // where the shutter runs, the case is lower on both sides and along its top edge
  const [X0, X1, Y0] = [9, 70.8, 62.7];
  const top: Point[] = [[W, 87.6], [84, 94], [X1, 94]];
  const outline: Point[] = [...lowRight, ...top, [X1, 93.6], [X0, 93.6], [X0, 94], ...topLeft, ...lowLeft];
  if (lay?.enclosed) return enclosedCase(mat, outline, W, h);
  // a skin is open at the shutter above and at the label below
  const skin = (high: number): Point[] => [
    ...lowRight, ...top, [X1, Y0 + 1.2], [X1 - 0.4, Y0 + 0.4], [X1 - 1.2, Y0], [X0 + 1.2, Y0], [X0 + 0.4, Y0 + 0.4], [X0, Y0 + 1.2], [X0, 94], ...topLeft, ...lowLeft,
    [8, 0], [8, high - 1.2], [8.4, high - 0.4], [9.2, high], [79.4, high], [80.2, high - 0.4], [80.6, high - 1.2], [80.6, 0],
  ];
  const [protect, density] = [plate(82.7, 7.4, 87, 11), plate(3, 7.4, 7.2, 11)];
  const window = plate(49.6, 64.8, 61.4, 89.4, 0.3, 1);
  const [mid, up] = [45, 45.5];
  const hub = round(mid, up, 13.25, 48);
  const back = (points: readonly Point[], material: Material, out: number) => sheet(material, mirrored(points, W), place(W / 2, 0, -h + SKIN, 0, 180, 0), { only: "mesh", lift: out, weight: 0 });
  const plates = [1, -1].map((side) => onSide("shutter-metal", W, T, side as 1 | -1, plate(21.8, 63.1, 69, 94, [2, 0, 0, 2], 3), -SKIN + 0.02, -0.02, [window]));
  const label = art.snail(70, 48.8, 1.4, laid(W, 43.8, 31.5, h));
  const shutter: Piece[] = [...plates, solid("shutter-metal", layer(plate(21.8, 93.62, 69, 94), -h + 0.03, h - 0.03), place(-W / 2, 0, 0), { weight: 0.7 })];
  // under the shutter the disk lies open for the heads, beside where the shutter's own window is while it is shut
  const live = opens(state, "shutter");
  const gap = plate(40.2, 65.6, 49.4, 89.6, 0.3, 1);
  return {
    ...(live ? { doors: [doorOf("floppy-disk-3-5-inch", "shutter", state, { pieces: shutter })] } : {}),
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, through: live ? [protect, density, gap] : [protect, density], open: [protect, density], front: { outline: skin(56.9) }, back: { outline: skin(13.6), holes: [hub, round(5, 76.7, 1.8, 20), round(85, 76.7, 1.8, 20)] } }),
      ...(live ? inside(W, T + 0.04, mid, up, 43, 12.6, [gap], undefined) : shutter),
      // the tab in the hole that lets the disk be written to, slid down
      solid(mat, layer(plate(3.1, 7.4, 7.1, 9), -h + 0.4, h - 1.2), place(-W / 2, 0, 0), { only: "mesh", weight: 0 }),
      back(hub, "magnetic-ring", 0.03),
      back(round(mid, up, 12.6, 48), "hub-metal", 0.07),
      back(plate(mid - 2, up - 1.7, mid + 2, up + 2.3, 0.4, 1), "hole", 0.11),
      back(plate(mid - 4, up + 5.6, mid + 4, up + 10, 0.8, 2), mat, 0.11),
      sheet("floppy-blue-shade", [[3.1, 82.6], [4.5, 82.6], [4.5, 86], [5.6, 86], [3.8, 88.4], [2, 86], [3.1, 86]], place(-W / 2, 0, h), { weight: 0.4, lift: 0.02 }),
    ],
    sticker: label,
    prints: [{ id: "sticker", at: [43.8 - W / 2, 31.5, h], turn: [0, 0, 0], w: 62, h: 40 }],
  };
}

interface Jacket {
  wide: number;
  /** The window round the hub, the hole of the disk, and the disk. */
  window: number;
  hole: number;
  r: number;
  slot: readonly [number, number];
  index: readonly [number, number, number];
  /** The two small notches of the lower edge, and the notch of the right edge that lets the disk be written to: its middle, height and depth. */
  notches: readonly [number, number];
  write?: readonly [number, number, number];
  flap: number;
  label: readonly [number, number, number, number];
  picture: (w: number, h: number, r: number, lay: Laying) => Gadget["sticker"];
}

/** The soft black jackets of 1971 and 1976, folded from one sheet with three flaps glued down on the back. */
function jacket({ wide: W, window, hole, r, slot: [y0, y1], index: [ix, iy, ir], notches, write, flap, label: [x0, ly0, x1, ly1], picture }: Jacket): Gadget {
  const T = 1.5;
  const m = W / 2;
  const nick = (x: number): Point[] => Array.from({ length: 7 }, (_, k): Point => [x - 1.7 * Math.cos((Math.PI * k) / 6), 1.7 * Math.sin((Math.PI * k) / 6)]);
  const side: Point[] = write ? [[W, write[0] - write[1] / 2], [W - write[2], write[0] - write[1] / 2], [W - write[2], write[0] + write[1] / 2], [W, write[0] + write[1] / 2]] : [];
  const outline: Point[] = [[0.6, 0], ...nick(notches[0]), ...nick(notches[1]), [W - 0.6, 0], [W, 0.6], ...side, [W, W - 0.6], [W - 0.6, W], [0.6, W], [0, W - 0.6], [0, 0.6]];
  const windows = [round(m, m, window, 56), slot(m, y0, y1, 12.7), round(ix, iy, ir, 24)];
  const f = flap;
  // the flaps stop at a slant where two of them meet, and short of the notches
  const right: Point[] = [[W - f, 3], [W - 0.4, 0.8], ...side.map(([x, y]): Point => [x - 0.4, y]), [W - 0.4, W - 0.8], [W - f, W - f]];
  const flaps: Point[][] = [[[0.4, 0.8], [f, 3], [f, W - f], [0.4, W - 0.8]], right, [[f + 0.4, W - f], [W - f - 0.4, W - f], [W - 0.8, W - 0.4], [0.8, W - 0.4]]];
  const [w, high] = [x1 - x0, ly1 - ly0];
  return {
    pieces: [
      ...flatCase({ mat: "jacket-black", wide: W, thick: T, outline, skin: 0.4, edge: 0.35, through: windows, open: [round(m, m, hole, 40)] }),
      ...inside(W, T, m, m, r, hole, windows, round(m, m, hole, 40)),
      // the ring that keeps the hole of the disk from wearing
      solid("magnetic-ring", layer(round(m, m, hole + (window - hole) * 0.52, 56), -0.12, 0.12, [round(m, m, hole, 48)]), place(-m, 0, 0), { only: "mesh", weight: 0 }),
      sheet("magnetic-ring", round(m, m, hole + (window - hole) * 0.52, 40), place(-m, 0, T / 2 + 0.03), { only: "drawing", weight: 0.4, holes: [round(m, m, hole, 40)] }),
      ...flaps.map((points) => onSide("jacket-flap", W, T, -1, points, 0, 0.2)),
    ],
    sticker: picture(w, high, 1.4, laid(W, (x0 + x1) / 2, (ly0 + ly1) / 2, T / 2, 0, 0.3)),
    prints: [{ id: "sticker", at: [(x0 + x1) / 2 - m, (ly0 + ly1) / 2, T / 2], turn: [0, 0, 0], w: w * 0.86, h: high * 0.8 }],
  };
}
/** Sizes from ECMA-99, the label from a photograph taken square on. */
export const fiveAndAQuarter = (): Gadget =>
  jacket({ wide: 133.3, window: 19.85, hole: 14.29, r: 65.1, slot: [3.3, 38.3], index: [91.2, 60, 3.18], notches: [53, 80.3], write: [96.5, 6.35, 3.8], flap: 12, label: [4.4, 97.6, 49, 129.4], picture: art.wateringCan });
/** Sizes from ECMA-69; the index hole stands where the photographs of one-sided disks have it. */
export const eightInch = (): Gadget =>
  jacket({ wide: 203.2, window: 29.2, hole: 19.05, r: 100.1, slot: [3.7, 56.3], index: [106.6, 139.4, 3.85], notches: [88.1, 115.1], flap: 14, label: [3.6, 150.6, 51.6, 200], picture: art.bicycle });

/** The yellow card of 1986, read on both sides. Measured on a photograph of its second side. */
export function diskCard(): Gadget {
  const [W, H, T] = [71, 76, 3];
  const mat: Material = "disk-yellow";
  const h = T / 2;
  // as the photograph shows it: the back
  const outline: Point[] = [
    ...plate(0, 0, W, 9, [1.4, 0, 0, 0]).slice(0, 5), ...plate(0, 60, W, H, [0, 1.6, 0, 0]).slice(1, 6), [63.4, H], [62.2, 74.4], [43.6, 74.4], [42.4, H], [29.8, H], [28.6, 74.4], [9.4, 74.4], [8.2, H],
    ...plate(0, 60, W, H, [0, 0, 1.6, 0]).slice(2, 7), ...plate(0, 0, W, 9, [0, 0, 0, 1.4]).slice(-5), [15.4, 0], [15.8, 0.6], [18.4, 0.6], [18.8, 0],
  ];
  const windows = [round(35.6, 41.2, 7, 40), plate(32.8, 50, 39.3, 71.6, 0.4, 1)];
  const through = [...windows, plate(1.3, 66.8, 5.9, 72.2, 0.2, 1), plate(65.6, 64.9, 69.8, 71.5, 0.2, 1)];
  const arc = Array.from({ length: 13 }, (_, k): Point => [35.9 + 12.4 * Math.cos((Math.PI * (k + 12)) / 12), 41.2 + 12.4 * Math.sin((Math.PI * (k + 12)) / 12)]);
  const lane: Point[] = [...arc, [48.3, 74], [23.5, 74]];
  const grips = [plate(0.5, 60, 5.4, 64.3), plate(65.6, 59.8, 70.5, 63.8), plate(0.5, 9, 7.6, 13.2), plate(63.4, 9.6, 70.5, 13.8)];
  const field = plate(10.3, 8.4, 60.8, 29, [0, 1, 1, 0], 2);
  const foot = plate(4.8, 0.7, 67, 7.8, 1.8, 3);
  const flip = (points: readonly Point[]) => mirrored(points, W);
  const shade = (points: readonly Point[], side: 1 | -1): Piece => (side > 0 ? sheet("disk-yellow-shade", points, place(-W / 2, 0, h), { weight: 0.4, lift: 0.02 }) : sheet("disk-yellow-shade", flip(points), place(W / 2, 0, -h, 0, 180, 0), { only: "mesh", weight: 0, lift: 0.02 }));
  // the lane from the edge to the hub stands between two fine lines
  const lines = (points: readonly Point[]): Point[] => {
    const [cx, cy] = [35.9, 41.2];
    const inner = points.map(([x, y]): Point => (y > cy + 0.01 ? [x + (x > cx ? -0.5 : 0.5), y] : [cx + (x - cx) * 0.96, cy + (y - cy) * 0.96]));
    return [...points.slice(0, 14), ...inner.slice(0, 14).reverse(), inner[14], points[14]];
  };
  const seen = lines(lane);
  const label = art.sparrow(50, 20.2, 0.9, laid(W, W - 35.55, 18.7, h));
  const holes = [field, foot, ...grips];
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline: flip(outline), edge: 0.3, through: through.map(flip), open: through.slice(2).map(flip).concat([flip(round(35.6, 41.2, 2.2, 20))]), front: { holes: holes.map(flip) }, back: { holes: holes.map(flip) } }),
      ...inside(W, T, W - 35.6, 41.2, 33, 2.2, windows.map(flip), flip(round(35.6, 41.2, 2.2, 20)), "magnetic-brown"),
      solid("plastic-white", layer(flip(round(35.6, 41.2, 6.2, 36)), -h + 0.7, h - 0.7, [flip(round(35.6, 41.2, 2.2, 20))]), place(-W / 2, 0, 0), { only: "mesh", weight: 0 }),
      sheet("plastic-white", flip(round(35.6, 41.2, 6.2, 32)), place(-W / 2, 0, h + 0.03), { only: "drawing", weight: 0.5, holes: [flip(round(35.6, 41.2, 2.2, 20))] }),
      shade(flip(seen), 1),
      shade(seen.map(([x, y]): Point => [x, y]), -1),
    ],
    sticker: label,
    prints: [{ id: "sticker", at: [0, 18.7, h], turn: [0, 0, 0], w: 44, h: 16 }],
  };
}

/** The thick disk of 1994 between its two wings, with a rail on each side. Measured on a photograph taken square on; its back is an estimate. */
export function zipDisk(state?: DeviceState, lay?: Lay): Doored {
  const [W, T] = [97, 5.6];
  const h = T / 2;
  const mat: Material = "zip-slate";
  const outline: Point[] = [
    [16.2, 1.1], [16.2, 0], [80.8, 0], [80.8, 1.1], [95.4, 1.1], [96.5, 1.6], [97, 2.7], [97, 90.4], [96.8, 91.4], [96, 92.1], [81.6, 97.4], [80.8, 97.4], [80.8, 98], [79, 98], [79, 97.6], [18, 97.6], [18, 98], [16.2, 98], [16.2, 97.4], [15.4, 97.4], [1, 92.1], [0.2, 91.4], [0, 90.4], [0, 2.7], [0.5, 1.6], [1.6, 1.1],
  ];
  if (lay?.enclosed) return enclosedCase(mat, outline, W, h);
  const track = plate(18.3, 85.4, 78.7, 97.2, [1.6, 0, 0, 1.6], 3);
  const paper = plate(18.3, 8.1, 78.7, 59.8, [0, 2.8, 2.8, 0], 4);
  const [mid, up] = [48.5, 48];
  const hub = round(mid, up, 14, 48);
  const metal = plate(30.8, 86.1, 78.5, 97.9, [1.8, 0, 0, 1.8], 3);
  const back = (points: readonly Point[], material: Material, out: number) => sheet(material, mirrored(points, W), place(W / 2, 0, -h + 0.35, 0, 180, 0), { only: "mesh", lift: out, weight: 0 });
  const shutter: Piece[] = [
    ...([1, -1] as const).map((side) => onSide("shutter-metal", W, T, side, metal, -0.33, 0.04)),
    solid("shutter-metal", layer(plate(30.8, 97.62, 78.5, 97.95), -h, h), place(-W / 2, 0, 0), { weight: 0.6 }),
  ];
  // how wide the opening under the shutter is, is an estimate: as wide as the way the shutter goes
  const live = opens(state, "shutter");
  const gap = plate(67, 86.6, 77.6, 95.4, 0.3, 1);
  return {
    ...(live ? { doors: [doorOf("zip-disk", "shutter", state, { pieces: shutter })] } : {}),
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.3, through: live ? [gap] : [], open: [], front: { holes: [track, paper] }, back: { holes: [track, hub] } }),
      ...(live ? [solid("plastic-char", layer(plate(66.4, 86, 78.2, 96), -0.15, 0.15), place(-W / 2, 0, 0), { only: "mesh", weight: 0 }), ...inside(W, T, mid, up, 47, 13, [gap], undefined)] : []),
      ...([1, -1] as const).flatMap((side) => [
        onSide(mat, W, T, side, plate(16.2, 0, 18, 98), 0, 0.2),
        onSide(mat, W, T, side, plate(79, 0, 80.8, 98), 0, 0.2),
        ...(live ? [] : [shutter[side > 0 ? 0 : 1]]),
        ...Array.from({ length: 6 }, (_, i) => onSide("zip-shade", W, T, side, plate(18.3, 1.2 + i * 1.2, 78.7, 1.7 + i * 1.2), 0, 0.03, [], 0.3)),
      ]),
      ...(live ? [] : [shutter[2]]),
      back(hub, "magnetic-ring", 0.03),
      back(round(mid, up, 13.2, 48), "hub-metal", 0.07),
      back(round(mid, up, 3.2, 24), "hole", 0.11),
    ],
    sticker: art.rainbow(60, 51.3, 2.6, laid(W, 48.5, 33.95, h)),
    prints: [{ id: "sticker", at: [0, 34, h], turn: [0, 0, 0], w: 54, h: 44 }],
  };
}

/** The hard case of 1982 that is taller than it is wide, read on both sides. Measured on a scan. */
export function threeInch(): Gadget {
  const [W, T] = [80, 5];
  const mat: Material = "case-coal";
  const h = T / 2;
  const [mid, up] = [39.9, 56.9];
  const outline: Point[] = [...plate(0, 0, W, 100, [3.6, 3, 3, 3.6], 5).slice(0, 12), [19.3, 100], [19.3, 97.1], [16.3, 97.1], [16.3, 100], ...plate(0, 0, W, 100, [3.6, 3, 3, 3.6], 5).slice(12)];
  const eye = round(mid, up, 9.05, 48);
  const windows = [slot(mid, 72, 93.8, 10.8)];
  const holes = [round(14.8, 92, 2.1, 24), round(65.1, 92, 2.1, 24), round(73.1, 97.1, 1.5, 20), round(mid, 42.2, 1.3, 16)];
  const tab = plate(4.7, 92.6, 8.7, 98.8, 0.2, 1);
  const wells = [round(14.8, 92, 4.1, 32), round(65.1, 92, 4.1, 32), round(mid, 42.2, 3.9, 32)];
  const paper = plate(4.4, 0.7, 75.1, 33.6, [0, 1.8, 1.8, 0], 4);
  // the hub's hole, with six teeth that the drive takes hold of
  const teeth = Array.from({ length: 48 }, (_, k): Point => {
    const q = k % 8 < 3 ? 3.2 : 4.6;
    const t = (Math.PI * 2 * (k - 1)) / 48;
    return [mid + q * Math.cos(t), up + q * Math.sin(t)];
  });
  const side = (points: readonly Point[]) => mirrored(points, W);
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.3, through: [eye, tab, ...windows, ...holes], open: [teeth, ...holes], front: { holes: [...wells, paper] }, back: { holes: [...wells, side(side(paper))] } }),
      ...inside(W, T, mid, up, 37, 7, windows, undefined),
      solid("hub-cream", layer(round(mid, up, 8.8, 48), -h + 0.5, h - 0.5, [teeth], [0.4, 0.4]), place(-W / 2, 0, 0), { weight: 0.7, line: sheet("hub-cream", eye, place(), { holes: [teeth], lift: h + 0.02 }).mesh }),
      solid("hub-cream", layer(round(mid, up, 6.3, 40), -h + 0.3, h - 0.3, [teeth], [0.3, 0.3]), place(-W / 2, 0, 0), { weight: 0.4, line: sheet("hub-cream", round(mid, up, 6.3, 32), place(), { holes: [teeth], lift: h + 0.05 }).mesh }),
      ...Array.from({ length: 6 }, (_, k) => sheet("plastic-white", round(mid + 7.4 * Math.cos((Math.PI * k) / 3), up + 7.4 * Math.sin((Math.PI * k) / 3), 0.7, 14), place(-W / 2, 0, h - 0.5), { lift: 0.03, only: "mesh", weight: 0 })),
      solid("plastic-white", layer(plate(4.8, 95.6, 8.6, 98.7), -h + 0.8, h - 0.8), place(-W / 2, 0, 0), { weight: 0.4, line: sheet("plastic-white", tab, place(), { lift: h + 0.02 }).mesh }),
    ],
    sticker: art.ladybird(70.2, 32.4, 1.6, laid(W, 39.75, 17.15, h)),
    prints: [{ id: "sticker", at: [-0.25, 17.1, h], turn: [0, 0, 0], w: 62, h: 26 }],
  };
}

export const FLOPPIES: Readonly<Record<string, Making>> = {
  "floppy-disk-3-5-inch": (lay, state) => threeAndAHalf(state, lay),
  "floppy-disk-5-25-inch": () => fiveAndAQuarter(),
  "floppy-disk-8-inch": () => eightInch(),
  "famicom-disk-card": () => diskCard(),
  "zip-disk": (lay, state) => zipDisk(state, lay),
  "compact-floppy-3-inch": () => threeInch(),
};

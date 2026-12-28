// The cartridges of the older home consoles and of two handhelds, standing on their edge with a label of our own to the front (cartridge-flat.ts).
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, inset, type Piece, type Point, place, pushed, roundRect, sheet, solid, stud, turned } from "../solid.ts";
import { flatCart, grooves, laidIn, over, upright } from "./cartridge-flat.ts";
import { board, inMesh } from "./cartridge-shell.ts";
import { overTheTop } from "./cartridges-western.ts";
import { flatCase, laid, layer, plate } from "./flat-shell.ts";
import { caravan, castle, dice, glider, lightLines, maze, redPlanets, rocket, submarine, tram, tugboat, volcano } from "./label-art-classic.ts";

const BLACK: Material = "plastic-charcoal";
const DARK: Material = "charcoal-shade";
const moved = (points: readonly Point[], x: number, y: number): Point[] => points.map(([u, v]) => [x + u, y + v]);
const middle = (w: number, y0: number, y1: number, r: number, seg = 4): Point[] => moved(roundRect(w, y1 - y0, r, seg), 0, (y0 + y1) / 2);
const times = <T>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));
/** Where the two halves of a case meet, down both of its sides. */
const seams = (mat: Material, w: number, y0: number, y1: number, z = 0) => [1, -1].flatMap((s) => (y1 > y0 ? grooves(mat, [[0, y0, 0, y1]], 0.35, (s > 0 ? facing.right : facing.left)(s * (w / 2), 0, z)) : []));
const screw = (x: number, y: number, at: ReturnType<typeof place>, r = 2.4): Piece[] => [sheet("hole", circle(r, 20, x, y), at, { weight: 0.5, lift: 0.08 }), stud("steel", r * 0.66, 0.3, 0.1, at.clone().multiply(place(x, y, 0)), { weight: 0 }, 12)];
/** The grip on both sides of a cartridge: a rail that stands out from it, with ribs across. */
const grips = (mat: Material, shade: Material, half: number, out: number, y0: number, y1: number, deep: number, ribs: number, first: number, pitch: number): Piece[] =>
  [1, -1].flatMap((s): Piece[] => [
    bar(mat, out + 1.6, y1 - y0, deep, 0.4, place(s * (half + out / 2 - 0.8), (y0 + y1) / 2, 0), { weight: 0.8 }, 1),
    ...times(ribs, (k) => bar(mat, 0.7, pitch * 0.5, deep - 1.6, 0.2, place(s * (half + out + 0.25), first + k * pitch, 0), { weight: 0.4, group: s > 0 ? "ribs" : "ribs-left" }, 1)),
    ...grooves(shade, times(ribs - 1, (k): [number, number, number, number] => [1 - deep / 2, first + (k + 0.5) * pitch, deep / 2 - 1, first + (k + 0.5) * pitch]), pitch * 0.3, (s > 0 ? facing.right : facing.left)(s * (half + out), 0, 0), { ...inMesh }),
  ]);

/** The black cartridge of 1983 with ribbed grips at its upper sides: 82 by 106 by 20 mm. The front is traced from two photographs that are free to use, the back from a photograph whose page is not known. */
export function sg1000Cartridge(): Gadget {
  const [W, H, T] = [80, 105, 20];
  const [y0, y1] = [39.4, 103.8];
  return {
    pieces: [
      ...flatCart({ mat: BLACK, shade: DARK, outline: middle(W, 0, H, 0.8, 2), thick: T, edge: 0.7, recess: middle(74, y0, y1, 0.8, 2), dip: 0.5, mouth: { x: [-33, 33], high: 15, z: [-6, 6] }, boards: { parts: [[-27.94, 27.94]], z: [0], pitch: 2.54, from: 4 } }),
      ...grips(BLACK, DARK, W / 2, 0.7, 58, 106, T - 1, 10, 62.4, 4.35),
      ...seams(DARK, W, 0.4, 58),
      // behind: two shallow ridges across, two pairs of catches at the sides, and two ribs in the open foot
      ...grooves(DARK, [[-38, 31, 38, 31], [-38, 96, 38, 96]], 1, facing.back(0, 0, -T / 2)),
      ...[-33, 33].flatMap((x) => [48, 76].map((y) => sheet(DARK, moved(roundRect(5.4, 6, 0.8, 2), x, y), facing.back(0, 0, -T / 2), { weight: 0.6, lift: 0.12 }))),
      ...[-11, 11].map((x) => bar(BLACK, 1.1, 13, 11, 0.2, place(x, 7, 0), { weight: 0.5 }, 1)),
    ],
    sticker: submarine(73, y1 - y0 - 1, 0.6, laidIn(0, (y0 + y1) / 2, T, 0.5)),
    prints: [{ id: "sticker", at: [0, (y0 + y1) / 2, T / 2], turn: [0, 0, 0], w: 66, h: 56 }],
  };
}

/** The very large one of 1990, 190.5 by 146 by 31.75 mm, its top higher in the middle, where the label turns over it, with two boards side by side in its foot. Traced from public-domain photographs of the front and the foot; its back is an estimate. */
export function neoGeoAesCartridge(): Gadget {
  const [W, H, T] = [190.5, 146.05, 31.75];
  const [HALF, LOW, y0] = [44.6, 4.4, 84.2];
  // the top falls away on both sides of the label in a long soft step
  const step = times(9, (k): Point => [49 + (22 * k) / 8, H - (LOW * (1 - Math.cos((Math.PI * k) / 8))) / 2]);
  const top = H - LOW;
  const right: Point[] = [...plate(0, 0, W / 2, top, [1.6, 5, 0, 0], 5).slice(0, 12), ...[...step].reverse()];
  const outline: Point[] = [...right, ...[...right].reverse().map(([x, y]): Point => [-x, y])];
  const art = castle(2 * HALF - 1, H - 1.4 - y0 - 0.5, 0.8, laidIn(0, (y0 + H - 1.4) / 2, T, 0.5));
  const fold = overTheTop(0.5 - HALF, HALF - 0.5, H, T / 2 - 0.5, 1.6, 13);
  const rows = times(8, (k) => 1.6 + k * 4.4);
  const across = [-W / 2 + 0.6, -72.6, -70.6, 0.8, 2.8, 73, 75, W / 2 - 0.6];
  const comb = (flip: number): [number, number, number, number][] => rows.flatMap((y) => [0, 2, 4, 6].map((i): [number, number, number, number] => [flip * across[i], y, flip * across[i + 1], y]));
  return {
    pieces: [
      ...flatCart({ mat: BLACK, shade: DARK, outline, thick: T, edge: 1.4, recess: middle(2 * HALF, y0, H - 1.45, 0.8, 2), dip: 0.5, mouth: { x: [-81, 81], high: 24, z: [-10, 10] }, boards: { parts: [[-76.2, 76.2]], z: [-4.6, 5], pitch: 2.54, from: 6 } }),
      ...grooves(DARK, comb(1), 0.9, facing.front(0, 0, T / 2)),
      ...grooves(DARK, comb(1), 0.9, facing.back(0, 0, -T / 2)),
      ...[1, -1].flatMap((s) => {
        const at = (s > 0 ? facing.right : facing.left)((s * W) / 2, 0, 0);
        return [...grooves(DARK, rows.flatMap((y): [number, number, number, number][] => [[-14, y, -3, y], [3, y, 14, y]]), 0.9, at), ...grooves(DARK, [[-1.6, 1, -1.6, top - 6], [1.6, 34, 1.6, top - 6]], 0.7, at)];
      }),
      ...[1, -1].flatMap((s) => [-1.6, 1.6].flatMap((z) => grooves(DARK, [[s * 73, 0, s * 89, 0]], 0.7, facing.top(0, top, z), { ...inMesh }))),
    ],
    sticker: { art: [...art.art, { ...fold, colour: art.fold }], plain: [...art.plain, fold] },
    prints: [{ id: "sticker", at: [0, (y0 + H) / 2, T / 2], turn: [0, 0, 0], w: 80, h: 52 }],
  };
}

/** The pocket cartridge of 1998 with its hood for the thumb. Its width is measured on a public-domain photograph of the machine's back; everything else is measured on one photograph of a cartridge, and the back and the foot are estimates. */
export function neoGeoPocketCartridge(): Gadget {
  const [W, H, T, HOOD] = [52, 45, 6.6, 33.4];
  const [mat, shade]: Material[] = ["console-iron", "console-iron-deep"];
  const face = facing.front(0, 0, T / 2);
  // the hood stands out in front and a little at the back, its upper edges round
  const hood: Point[] = [[-T / 2 - 0.4, HOOD], [T / 2 + 1.2, HOOD], [T / 2 + 1.7, HOOD + 0.6], [T / 2 + 1.7, H - 4.4], [T / 2 + 1.1, H - 2.2], [T / 2 - 0.4, H - 0.6], [T / 2 - 2, H], [1.6 - T / 2, H], [-T / 2 - 0.4, H - 1.6]];
  return {
    pieces: [
      ...flatCart({ mat, shade, outline: middle(W, 0, H - 0.6, 0.8, 3), thick: T, edge: 0.4, recess: middle(44, 10.4, 32, 1.6, 4), dip: 0.5, mouth: { x: [-23, 23], high: 7, z: [-2, 2] }, boards: { parts: [[-21, 21]], z: [-0.4], pitch: 1.27, from: 1.4, faces: [-1] } }),
      // drawn from the side and pushed across
      pushed(mat, hood.map(([z, y]): Point => [-z, y]).reverse(), 55, 0.5, place(-27.5, 0, 0, 0, 90, 0), { weight: 0.9 }),
      ...times(5, (k) => bar(mat, 47, 0.8, 0.7, 0.2, place(0, HOOD + 1.6 + k * 1.5, T / 2 + 1.8), { weight: 0.35, group: "ribs" }, 1)),
      // the mark that shows the way in, between two sunk fields
      ...grooves(shade, [[-3, 7.4, 0, 3.4], [0, 3.4, 3, 7.4]], 0.7, face),
      ...[-14.6, 14.6].map((x) => sheet(shade, moved(roundRect(15.6, 5.4, 0.7, 3), x, 5.4), face, { weight: 0.4, holes: [moved(roundRect(14.8, 4.6, 0.5, 3), x, 5.4)] })),
      ...seams(shade, W, 0.4, HOOD - 0.4),
    ],
    sticker: tram(43.2, 20.8, 1.3, laidIn(0, 21.2, T, 0.5)),
    prints: [{ id: "sticker", at: [0, 21.2, T / 2], turn: [0, 0, 0], w: 37, h: 15 }],
  };
}

/** The flat grey cartridge of 1995, 75.8 by 68.4 by 6.6 mm. Its label and its round corners are measured on two photographs; no photograph shows its back or its foot, which are estimates. */
export function virtualBoyCartridge(): Gadget {
  const [W, H, T] = [75.8, 68.36, 6.61];
  const [mat, shade]: Material[] = ["plastic-moth", "moth-shade"];
  const [y0, y1] = [15.4, 62.4];
  return {
    pieces: [
      ...flatCart({ mat, shade, outline: plate(-W / 2, 0, W / 2, H, [1.4, 5, 5, 1.4], 6), thick: T, edge: 1.2, recess: middle(59.6, y0, y1, 1.6, 4), dip: 0.5, mouth: { x: [-33, 33], high: 8, z: [-1.6, 1.6] }, boards: { parts: [[-30, 30]], z: [0], pitch: 2, from: 1.6 } }),
      ...grooves(shade, [[-3.4, 9.4, 0, 5.6], [0, 5.6, 3.4, 9.4], [-3.4, 9.4, 3.4, 9.4]], 0.6, facing.front(0, 0, T / 2)),
      ...seams(shade, W, 1.4, H - 5),
    ],
    sticker: redPlanets(58.8, y1 - y0 - 0.8, 1.3, laidIn(0, (y0 + y1) / 2, T, 0.5)),
    prints: [{ id: "sticker", at: [0, (y0 + y1) / 2, T / 2], turn: [0, 0, 0], w: 50, h: 38 }],
  };
}

/** The wide one of 1982, 104 by 112 by 20 mm, with a run of teeth down both sides, a trough for the thumb and a bay on its back, and a door over its contacts. Traced from a public-domain photograph of both sides. */
export function atari5200Cartridge(lay?: Lay): Gadget {
  const [W, H, T] = [95, 112, 20];
  const sunk = lay?.sunk ?? 0;
  const [y0, y1, HALF] = [28, 102.4, 40.4];
  const y = (y0 + y1) / 2;
  const frame = middle(2 * HALF + 5.4, y0 - 2, y1 + 3.4, 1.4, 3);
  const tooth = (s: number): Point[] => [[W / 2 - 1, -9.2], [W / 2, -9.2], [52, -4.6], [52, 4.6], [W / 2, 9.2], [W / 2 - 1, 9.2]].map(([x, z]): Point => [s * x, z]);
  const teeth = times(18, (k) => 3.6 + k * 6).filter((from) => from > sunk);
  const bay: Point[] = [[-35, 30], [35, 30], [35, 45.6], [44, 45.6], [44, 64], [35, 64], [35, 81.4], [-35, 81.4], [-35, 64], [-44, 64], [-44, 45.6], [-35, 45.6]];
  return {
    pieces: [
      ...flatCart({ mat: BLACK, shade: DARK, outline: middle(W, 0, H, 0.8, 2), thick: T, edge: 0.7, recess: middle(2 * HALF, y0, y1, 1.6, 4), dip: 0.9, back: sunk > 0 ? [] : [bay, middle(86, 89.4, 107.6, 1, 2)], backDip: 1.8, sunk }),
      // the bevelled frame round the label
      sheet(DARK, over(frame, sunk), facing.front(0, 0, T / 2), { weight: 0.5, ...(sunk > y0 - 2 ? { only: "drawing" as const } : { holes: [middle(2 * HALF + 3.8, y0 - 1.2, y1 + 1.2, 1.4, 3)] }) }),
      // the teeth and the darker channel behind them
      ...[1, -1].flatMap((s): Piece[] => [
        solid(DARK, upright((s > 0 ? tooth(1) : [...tooth(-1)].reverse()).map(([x, z]): Point => [Math.sign(x) * Math.min(Math.abs(x), 50), z * 0.92]), Math.max(sunk, 1.2), H - 1.4, 0), place(), { weight: 0.6 }),
        solid(BLACK, mergeGeometries(teeth.map((from) => upright(s > 0 ? tooth(1) : [...tooth(-1)].reverse(), from, Math.min(from + 4, H - 1.4), 0.3))), place(), { weight: 0.5 }),
      ]),
      // the foot: the sprung door with its long slit and two square holes
      ...(sunk > 0 ? [] : [sheet(DARK, roundRect(84, 12, 0.8, 2), facing.bottom(0, 0, 0), { weight: 0.5 }), sheet("hole", roundRect(47, 2, 0.4, 2), facing.bottom(0, 0, 0), { weight: 0.4, lift: 0.1 }), ...[-32, 32].map((x) => sheet("hole", moved(roundRect(8, 2.6, 0.3, 1), x, 0), facing.bottom(0, 0, 0), { weight: 0.4, lift: 0.1 }))]),
    ],
    sticker: rocket(2 * HALF - 0.8, y1 - y0 - 0.8, 1.3, laidIn(0, y, T, 0.9, sunk)),
    prints: [{ id: "sticker", at: [0, (Math.max(y0, sunk) + y1) / 2, T / 2], turn: [0, 0, 0], w: 70, h: y1 - Math.max(y0, sunk) - 10 }],
  };
}

/** The one of 1993 with its round handle along the top, 108 by 88.4 mm and 19.5 thick at the handle. The front is traced from a public-domain photograph, the back measured on another. How thick its body is, 12 mm, is an estimate. */
export function atariJaguarCartridge(): Gadget {
  const [W, H, T] = [103, 70, 12];
  const [y0, y1, HALF] = [22.6, 65.6, 45.4];
  const [mat, shade]: Material[] = ["console-iron", "console-iron-deep"];
  // the handle is a little thinner in its middle
  const handle: Point[] = [[0, -54], [7.4, -54], [8.2, -53.2], ...times(9, (k): Point => [8.4 - 0.9 * Math.cos(((k - 4) * Math.PI) / 9), -50 + k * 12.5]), [8.2, 53.2], [7.4, 54], [0, 54]];
  const field: Point[] = [[-33, 25], ...times(9, (k): Point => [-33 + k * 8.25, 25 - 2.6 * Math.sin((k * Math.PI) / 8)]), [33, 25], [33, 60], ...times(9, (k): Point => [33 - k * 8.25, 60 - 3.4 * Math.sin((k * Math.PI) / 8)]), [-33, 60]];
  return {
    pieces: [
      ...flatCart({ mat, shade, outline: middle(W, 0, H, 1.3, 3), thick: T, edge: 1, recess: middle(2 * HALF, y0, y1, 2.4, 4), dip: 0.5, mouth: { x: [-47, 47], high: 13, z: [-3.6, 3.6] }, boards: { parts: [[-41, 21], [23.6, 41]], z: [0], pitch: 1.27, from: 1.6 } }),
      bar(mat, 94, 7, 6.4, 0, place(0, H + 2.5, 0), { weight: 0.5 }),
      turned(mat, handle, place(0, H + 10.2, 0, 0, 0, -90).scale(new THREE.Vector3(1, 1, 1.18)), { weight: 1.2 }, 36),
      // the ribs under the label
      ...times(14, (k) => bar(mat, 2 * HALF, 0.8, 0.5, 0.15, place(0, 1.6 + k * 1.5, T / 2 + 0.1), { weight: 0.25, group: "ribs" }, 1)),
      // two screws under the label's corners
      ...[-41, 41].flatMap((x) => [sheet("hole", circle(2.1, 18, x, 61.4), place(0, 0, T / 2 - 0.5), { weight: 0.4, lift: 0.04, only: "mesh" as const }), sheet("steel", circle(1.3, 12, x, 61.4), place(0, 0, T / 2 - 0.5), { weight: 0, lift: 0.08, only: "mesh" as const })]),
      ...grooves(shade, field.map((p, i): [number, number, number, number] => [...p, ...field[(i + 1) % field.length]]), 0.5, facing.back(0, 0, -T / 2)),
      ...seams(shade, W, 0.4, H - 0.6),
    ],
    sticker: volcano(2 * HALF - 0.8, y1 - y0 - 0.8, 2, laidIn(0, (y0 + y1) / 2, T, 0.5)),
    prints: [{ id: "sticker", at: [0, (y0 + y1) / 2, T / 2], turn: [0, 0, 0], w: 80, h: 34 }],
  };
}

/** The black one of 1982 with a ribbed grip at each upper corner: 81 by 87 by 19 mm. The front is traced from a public-domain photograph; its back and its foot are estimates. */
export function colecoVisionCartridge(): Gadget {
  const [W, H, T] = [77, 86, 18.4];
  const [y0, y1] = [20.4, 84.6];
  return {
    pieces: [
      ...flatCart({ mat: BLACK, shade: DARK, outline: middle(W, 0, H, 0.8, 2), thick: T, edge: 0.6, recess: middle(74.6, y0, y1, 1, 2), dip: 0.5, mouth: { x: [-31, 31], high: 13, z: [-5, 5] }, boards: { parts: [[-19.05, 19.05]], z: [0], pitch: 2.54, from: 3 } }),
      ...grips(BLACK, DARK, W / 2, 1.6, 66, 87, 19, 6, 68.6, 3.2),
      ...seams(DARK, W, 0.4, 66),
    ],
    sticker: tugboat(73.8, y1 - y0 - 0.8, 1, laidIn(0, (y0 + y1) / 2, T, 0.5)),
    prints: [{ id: "sticker", at: [0, (y0 + y1) / 2, T / 2], turn: [0, 0, 0], w: 60, h: 48 }],
  };
}

/** The thick black block of 1982, 74.5 by 71.5 by 22.8 mm. The foot of its front half lies lower and is narrower, with an arrow for the way in. The front and the foot are traced from a public-domain photograph; its back is an estimate. */
export function vectrexCartridge(): Gadget {
  const [W, H, T, STEP] = [74.5, 71.5, 22.8, 29.5];
  const [y0, y1] = [33.4, 69.2];
  const [LOW, IN] = [2.4, 3.2];
  // the front half stands on the narrower foot; the back half is one block
  const outline: Point[] = [[W / 2 - IN, 0], [W / 2 - IN, STEP], [W / 2, STEP], ...plate(-W / 2, 0, W / 2, H, [0, 1.6, 1.6, 0], 4).slice(1, -1), [-W / 2, STEP], [IN - W / 2, STEP], [IN - W / 2, 0]];
  const foot = T / 2 - LOW;
  const shelf = place(0, 0, foot);
  const wall = (x0: number, x1: number, z0: number, z1: number) => upright([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], 0, STEP + 0.2, 0);
  const whole = plate(-W / 2, 0, W / 2, H, [0.4, 1.6, 1.6, 0.4], 4);
  const upper = over(whole, STEP);
  return {
    pieces: [
      // the back half, the walls round the open foot, and the front half's upper part with the label
      solid(BLACK, mergeGeometries([layer(whole, -T / 2, -7.4, [], [1, 0]), wall(-W / 2, -33, -7.4, -1), wall(33, W / 2, -7.4, -1), wall(IN - W / 2, -31.6, -1, foot), wall(31.6, W / 2 - IN, -1, foot), wall(-31.7, 31.7, foot - 2.2, foot), upright([[-33.4, -7.4], [33.4, -7.4], [33.4, foot - 2], [-33.4, foot - 2]], 14, STEP + 0.2, 0), layer(upper, -7.4, T / 2 - 1.05), layer(upper, T / 2 - 1.05, T / 2, [middle(68.4, y0, y1, 0.8, 2)], [0, 1])]), place(), { weight: 1.4, line: mergeGeometries([layer(outline, -1, foot), layer(whole, -T / 2, -1), layer(upper, -1, T / 2)]) }),
      sheet(BLACK, middle(68.4, y0, y1, 0.8, 2), place(0, 0, T / 2 - 0.5), { lift: 0, ...inMesh }),
      sheet(DARK, middle(68.4, y0, y1, 0.8, 2), place(0, 0, T / 2), { weight: 0.7, only: "drawing" }),
      sheet("hole", [[-31.6, -foot + 2], [31.6, -foot + 2], [31.6, 7.4], [-31.6, 7.4]], facing.bottom(0, 14, 0), { ...inMesh }),
      ...board([[-24.3, 24.3]], -1.4, 3, 14, 2.54, 0),
      ...grooves(DARK, [[-4.4, 12, 0, 5.4], [0, 5.4, 4.4, 12], [-4.4, 12, -2, 12], [2, 12, 4.4, 12], [-2, 12, -2, 16], [2, 12, 2, 16], [-2, 16, 2, 16]], 0.6, shelf),
      ...seams(DARK, W, 0.6, H - 1.6, -1),
      ...grooves(DARK, [[-35.6, 0, 35.6, 0]], 0.4, facing.top(0, H, -1)),
      // a patch of fine ribs for the fingers on each side
      ...[1, -1].flatMap((s) => grooves(DARK, times(11, (k): [number, number, number, number] => [0.4, 44 + k * 1.5, 10, 44 + k * 1.5]), 0.45, (s > 0 ? facing.right(W / 2, 0, 0).multiply(place(-10.4, 0, 0)) : facing.left(-W / 2, 0, 0)))),
    ],
    sticker: lightLines(67.6, y1 - y0 - 0.8, 0.6, laidIn(0, (y0 + y1) / 2, T, 0.5)),
    prints: [{ id: "sticker", at: [0, (y0 + y1) / 2, T / 2], turn: [0, 0, 0], w: 58, h: 28 }],
  };
}

/** The one of 1978 with its loop to pull it by: 80 by 127 by 21 mm. The front is traced from a photograph under CC0 of its European twin; its back and its foot are estimates. */
export function odyssey2Cartridge(): Gadget {
  const [W, H, T, BODY] = [80, 127, 21, 97];
  const [y0, y1] = [19.4, 92.6];
  // the loop narrows to its top, with the opening inside it
  const right: Point[] = [[W / 2, BODY + 5], [33.4, H - 4], [31.6, H - 1.2], [28.6, H]];
  const loop: Point[] = [[-W / 2, BODY - 1], [W / 2, BODY - 1], ...right, ...[...right].reverse().map(([x, y]): Point => [-x, y])];
  const opening: Point[] = [[24.6, 99.2], [24.6, 101], [22.6, 116.4], [21.4, 117.6], [-21.4, 117.6], [-22.6, 116.4], [-24.6, 101], [-24.6, 99.2]];
  const notch: Point[] = [[-25, 0], [-16, 0], [-16, 12], [-25, 12]];
  return {
    pieces: [
      ...flatCart({ mat: BLACK, shade: DARK, outline: middle(W, 0, BODY, 1.2, 3), thick: T, edge: 0.8, recess: middle(65, y0, y1, 2, 4), dip: 0.6, mouth: { x: [-34, 34], high: 14, z: [-5, 5] }, boards: { parts: [[-29.7, 29.7]], z: [0], pitch: 3.96, from: 3 } }),
      ...flatCart({ mat: BLACK, shade: DARK, outline: loop, thick: 17, edge: 1.6, holes: [opening] }),
      // a small notch at the foot of the front
      sheet("hole", notch, facing.front(0, 0, T / 2), { weight: 0.5, lift: 0.08 }),
      sheet(DARK, [[-25, 1], [-23.4, 1], [-23.4, 12], [-25, 12]], facing.front(0, 0, T / 2), { ...inMesh, lift: 0.12 }),
      ...seams(DARK, W, 0.4, BODY - 1.4),
    ],
    sticker: maze(64, y1 - y0 - 1, 1.6, laidIn(0, (y0 + y1) / 2, T, 0.6)),
    prints: [{ id: "sticker", at: [0, (y0 + y1) / 2, T / 2], turn: [0, 0, 0], w: 54, h: 60 }],
  };
}

/** The yellow one of 1976, the first family of game cartridges: it stands on the ribbed end that is held, and its contacts are behind a sprung door at the top. Measured on two photographs that may only be looked at; its size comes from its box. */
export function channelFVideocart(): Gadget {
  const [W, H, T, RIB] = [99.6, 142.6, 20, 29.6];
  const [mat, shade]: Material[] = ["cart-yellow", "cart-yellow-shade"];
  const [y0, y1] = [31.4, 127];
  const onBack = facing.back(0, 0, -T / 2);
  const ring = (points: readonly Point[]): [number, number, number, number][] => points.map((p, i) => [...p, ...points[(i + 1) % points.length]]);
  return {
    pieces: [
      ...flatCart({ mat, shade, outline: plate(-W / 2, 0, W / 2, H, [1, 3, 3, 1], 4), thick: T, edge: 1.2, recess: middle(83.4, y0, y1, 3, 5), dip: 0.6 }),
      // eleven round ribs run round the end that is held
      ...times(11, (k) => bar(mat, 103, 2.1, T, 0.9, place(0, 1.5 + k * 2.68, 0.9), { weight: 0.5, group: "ribs" }, 2)),
      ...grooves(shade, times(10, (k): [number, number, number, number] => [-49.6, 2.84 + k * 2.68, 49.6, 2.84 + k * 2.68]), 0.5, facing.front(0, 0, T / 2), { ...inMesh }),
      // the door at the top, shut, with the ridge that opens it
      sheet(shade, roundRect(91, 15.4, 0.8, 2), facing.top(0, H, 0), { weight: 0.5, holes: [roundRect(90, 14.4, 0.6, 2)] }),
      bar(mat, 89, 1.6, 4.6, 0.3, place(0, H + 0.2, -4.2), { weight: 0.5 }, 1),
      // behind: the door's own panel, a flat field, a groove and two screws
      ...grooves(shade, [...ring(middle(91, 117.4, H - 1.6, 0.6, 1)), ...ring(middle(83, 41, 110, 1.4, 3)), [-49.4, 34.4, 49.4, 34.4]], 0.6, onBack),
      ...[-34, 34].flatMap((x) => screw(x, 20, onBack, 2.2)),
      ...[1, -1].flatMap((s) => grooves(shade, [[-4, RIB + 1.4, -4, H - 4], [4, RIB + 1.4, 4, H - 4]], 0.6, (s > 0 ? facing.right : facing.left)((s * W) / 2, 0, 0))),
    ],
    sticker: dice(82.4, y1 - y0 - 1, 2.6, laidIn(0, (y0 + y1) / 2, T, 0.6)),
    prints: [{ id: "sticker", at: [0, (y0 + y1) / 2, T / 2], turn: [0, 0, 0], w: 70, h: 80 }],
  };
}

/** The black one of 1982, 68.5 by 88.9 by 20.1 mm, with a long low label between two runs of ribs. The front and the foot are traced from public-domain photographs; its back is an estimate. */
export function commodore64Cartridge(lay?: Lay): Gadget {
  const [W, H, T] = [68.47, 88.87, 20.1];
  const sunk = lay?.sunk ?? 0;
  const [TOP, FOOT, y] = [H - 12, 56, 66.6];
  const face = facing.front(0, 0, T / 2);
  const back = facing.back(0, 0, -T / 2);
  const rows = times(6, (k) => FOOT + 3.2 + k * 3.3);
  // the ribs of the front stop at a frame with cut corners round the label
  const frame: Point[] = [[31, 60.8], [31, 72.4], [28.6, 74.8], [-28.6, 74.8], [-31, 72.4], [-31, 60.8], [-28.6, 58.4], [28.6, 58.4]];
  return {
    pieces: [
      ...flatCart({ mat: BLACK, shade: DARK, outline: plate(-W / 2, 0, W / 2, H, [1.3, 2.6, 2.6, 1.3], 4), thick: T, edge: 1, recess: middle(57.4, 60, 73.2, 1.6, 4), dip: 0.5, mouth: { x: [-30.6, 30.6], high: 14, z: [-6.4, 6.4] }, boards: { parts: [[-27.94, 27.94]], z: [0], pitch: 2.54, from: 3 }, sunk }),
      ...grooves(DARK, [[-W / 2 + 0.8, TOP, W / 2 - 0.8, TOP], [-W / 2 + 0.8, FOOT, W / 2 - 0.8, FOOT], ...frame.map((p, i): [number, number, number, number] => [...p, ...frame[(i + 1) % frame.length]]), ...rows.flatMap((v): [number, number, number, number][] => [[-W / 2 + 0.6, v, -31.4, v], [31.4, v, W / 2 - 0.6, v]])], 0.6, face),
      ...grooves(DARK, [TOP, FOOT].map((v): [number, number, number, number] => [-W / 2 + 0.8, v, W / 2 - 0.8, v]), 0.6, back),
      ...[1, -1].flatMap((s) => {
        const at = (s > 0 ? facing.right : facing.left)((s * W) / 2, 0, 0);
        return [...times(6, (k) => bar(BLACK, 0.8, 1.9, T - 2, 0.2, place((s * W) / 2, rows[k] + 1.65, 0), { weight: 0.4, group: s > 0 ? "ribs" : "ribs-left" }, 1)), ...grooves(DARK, rows.map((v): [number, number, number, number] => [-T / 2 + 1, v, T / 2 - 1, v]), 0.9, at, { ...inMesh }), ...grooves(DARK, [[0, Math.max(0.4, sunk), 0, FOOT]], 0.35, at)];
      }),
    ],
    sticker: caravan(56.8, 12.6, 1.4, laidIn(0, y, T, 0.5)),
    prints: [{ id: "sticker", at: [0, y, T / 2], turn: [0, 0, 0], w: 50, h: 9 }],
  };
}

/** The tiny card of 2011: 22 by 30 by 2 mm, its top an arc, its upper half a little narrower and one lower corner cut off. The front is traced from a photograph under CC BY; no photograph shows its back, which is kept plain. */
export function vitaGameCard(): Gadget {
  const [W, H, T] = [22, 30, 2];
  const [mat, shade]: Material[] = ["card-ink", "card-ink-shade"];
  const arc = (x: number, top: number, fall: number) => top - fall * ((x - W / 2) / (W / 2)) ** 2;
  const across = (x0: number, x1: number, top: number, fall: number) => times(13, (k): Point => { const x = x1 + ((x0 - x1) * k) / 12; return [x, arc(x, top, fall)]; });
  const outline: Point[] = [[2.2, 0], [21.4, 0], [21.8, 0.2], [W, 0.6], [W, 24.2], [21.5, 24.9], [21.5, 27.2], ...across(0.9, 21.1, H, 2.3), [0.5, 27.2], [0.5, 24.9], [0, 24.2], [0, 4]];
  const [cx, cy] = [11, 15.4];
  const paper: Point[] = [[19.6, 5.2], ...across(2.4, 19.6, 28.4, 1.9), [2.4, 5.2]];
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.2, skin: 0.3, front: { holes: [inset(paper, -0.3)] } }),
      sheet(shade, [[8.4, 3.6], [11, 1.6], [13.6, 3.6]], place(-W / 2, 0, T / 2), { weight: 0.3, lift: 0.03 }),
    ],
    sticker: glider(moved(paper, -cx, -cy), laid(W, cx, cy, T / 2, 0.3)),
    prints: [{ id: "sticker", at: [0, cy, T / 2], turn: [0, 0, 0], w: 15, h: 18 }],
  };
}

export const CLASSIC_CARTRIDGES = {
  "sg-1000-cartridge": sg1000Cartridge,
  "neo-geo-aes-cartridge": neoGeoAesCartridge,
  "neo-geo-pocket-cartridge": neoGeoPocketCartridge,
  "virtual-boy-cartridge": virtualBoyCartridge,
  "atari-5200-cartridge": atari5200Cartridge,
  "atari-jaguar-cartridge": atariJaguarCartridge,
  "colecovision-cartridge": colecoVisionCartridge,
  "vectrex-cartridge": vectrexCartridge,
  "odyssey-2-cartridge": odyssey2Cartridge,
  "channel-f-videocart": channelFVideocart,
  "commodore-64-cartridge": commodore64Cartridge,
  "playstation-vita-game-card": vitaGameCard,
};

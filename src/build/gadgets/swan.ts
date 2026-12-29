import type { DeviceState } from "../../moving.ts";
import { printed } from "./printed.ts";
import { doorOf, type Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, solid, stud, turned } from "../solid.ts";
import { fine, socket } from "./console-wells.ts";
import { letter } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { face, well } from "./playstation-faces.ts";

type Kind = "wonderswan" | "wonderswan-color" | "swancrystal";
const blue = "swan-blue";
const silver = "swan-silver";
const dark = "swan-smoke";

function outline(w: number, h: number, crystal: boolean): Point[] {
  const half = w / 2;
  const side: Point[] = [
    [12, 2.7], [24, 1.1], [38, 0], [half - 12, 0], [half - 7, 1.2], [half - 3, 4.9],
    [half - 0.6, 10], [half, 17], [half, h - 11], [half - 1, h - 6], [half - 4, h - 2.5],
    [half - 9, h - 0.5], [half - 16, h], [36, h], [22, h - 1.2], [10, h - (crystal ? 2.2 : 1.1)],
  ];
  const waist = crystal ? 1 : 0.5;
  return [[0, 3.3] as Point, ...side, [0, h - 2.5 * waist] as Point,
    ...side.reverse().map(([x, y]): Point => [-x, y])];
}

function mask(crystal: boolean): Point[] {
  if (crystal) return ([
    [-34, 19], [-33, 24], [-34, 31], [-35, 35], [-42, 36], [-48, 36], [-49, 40],
    [-49, 46], [-47, 48], [-40, 48], [-34, 51], [-30, 57], [-29, 64],
    [-23, 67], [-8, 69], [10, 69], [26, 66], [33, 63], [36, 57], [38, 48],
    [38, 37], [35, 27], [33, 19], [26, 16], [14, 13], [0, 12.5], [-16, 13], [-26, 16],
  ] as Point[]).reverse();
  return ([
    [-33, 11], [-35, 16], [-36, 26], [-36.5, 40], [-36, 55], [-33.8, 67],
    [-32, 69], [-15, 70], [15, 70], [32, 69], [34, 67], [36, 54], [36.5, 40],
    [36, 26], [35, 16], [33, 11], [30, 10], [17, 10], [9, 10], [7, 12.5], [3, 13],
    [-22, 13], [-25, 12.5], [-27, 10], [-31, 10],
  ] as Point[]).reverse();
}

// The curved outer face of each wedge is concentric with the other three.
const wedgeRim: Point[] = [[-1.8, -2.4], [-0.8, -3.2], [0.8, -3.2], [1.8, -2.4],
  [3.8, 0.7], [4, 1.7], [3.3, 2.5], [1, 3.1], [-1, 3.1], [-3.3, 2.5], [-4, 1.7], [-3.8, 0.7]];

function wedge(x: number, y: number, angle: number, word: string, key: string, mat: Material, ink: Material): Piece[] {
  const at = place(x, y, 10.5, 0, 0, angle);
  const press = { names: [key], travel: 0.85 };
  const pieces: Piece[] = [
    pushed(mat, wedgeRim, 2.3, 0.65, at, { press, plain: true, weight: 0.65 }, 1),
  ];
  if (word) pieces.push(letter(ink, word, 2.6, 0.35, place(x, y, 12.8, 0, 0, word.length > 1 ? -90 : 0), { ...fine, press }));
  return pieces;
}

function buttons(kind: Kind, mat: Material, ink: Material): { holes: Point[][]; pieces: Piece[] } {
  const original = kind === "wonderswan";
  const crystal = kind === "swancrystal";
  const holes: Point[][] = [];
  const pieces: Piece[] = [];
  for (const [group, y] of [["Y", 60], ["X", 25]] as const) {
    const x = -49;
    const layout = [[0, 6.1, 0], [6.1, 0, -90], [0, -6.1, 180], [-6.1, 0, 90]];
    for (const [i, [dx, dy, angle]] of layout.entries()) {
      const word = group + (i + 1);
      pieces.push(...wedge(x + dx, y + dy, angle, original ? "" : word, word.toLowerCase(), mat, ink));
      const a = angle * Math.PI / 180;
      holes.push(inset(wedgeRim, -0.45).map(([u, v]): Point =>
        [x + dx + u * Math.cos(a) - v * Math.sin(a), y + dy + u * Math.sin(a) + v * Math.cos(a)]));
    }
    if (original) pieces.push(letter(ink, group, 3.1, 0.38, facing.front(x - 10, y - 10, 12.2), fine));
  }
  for (const [word, x, y, angle] of [["A", 54, 21, -48], ["B", 45, 14, 130]] as const) {
    pieces.push(...wedge(x, y, angle, original ? "" : word, word.toLowerCase(), mat, ink));
    holes.push(circle(5.2, 16, x, y));
    if (original) pieces.push(letter(ink, word, 2.7, 0.3, facing.front(x - 2, y + 6.8, 12.2), fine));
  }
  for (const [i, word] of ["SOUND", "START", "POWER"].entries()) {
    if (i === 2 && original) continue;
    const x = -20 + i * 11.5;
    const y = crystal ? 9 : 8.6;
    const press = { names: [word.toLowerCase()], travel: 0.6 };
    const key = i === 2 ? crystal ? "swan-yellow" : "swan-orange" : mat;
    holes.push(well(x, y, 8.8, 5.1, 2.3));
    pieces.push(pushed(key, roundRect(7.8, 4.1, 1.9, 3), 2.2, 0.55, facing.front(x, y, 10.5), { press }, 1),
      letter(crystal ? silver : ink, word, 1.6, 0.22, facing.front(x, y + 5.7, 12.2), fine));
  }
  return { holes, pieces };
}

function speaker(crystal: boolean): { holes: Point[][]; pieces: Piece[] } {
  const holes: Point[][] = [];
  const pieces: Piece[] = [];
  const count = crystal ? 5 : 6;
  if (!crystal) pieces.push(stud(dark, 10.3, 0.7, 0.3, facing.front(50, 60, 10), fine, 24));
  for (let i = 0; i < count; i++) {
    const length = crystal ? 15 - i : 10 - Math.abs(i - 2.5);
    holes.push(well(60 - length / 2, 65 - 2.2 * i, length, 1.1, 0.45));
  }
  return { holes, pieces };
}

function rear(state: DeviceState | undefined): Doored {
  const key = "wonderswan-color";
  const pieces: Piece[] = [
    pushed("swan-board", roundRect(64, 28, 1, 2), 0.7, 0.25, facing.back(0, 58, -5.5), fine, 1),
    pushed("plastic-char", roundRect(13, 13, 0.6, 2), 1.1, 0.3, facing.back(0, 55, -6.2), fine, 1),
    bar("swan-copper", 9, 17, 0.4, 0.15, place(-17, 63, -6.4), fine, 1),
    pushed("plastic-white", roundRect(70, 12, 1, 2), 0.6, 0.25, facing.back(0, 37, -11.6), fine, 1),
  ];
  for (const x of [-1, 1]) {
    for (const [dx, y] of [[40, 68], [40, 38], [55, 9]]) {
      pieces.push(...socket(facing.back(dx * x, y, -12.15), circle(2.1, 12), 1.8));
    }
    for (let i = 0; i < 12; i++) {
      pieces.push(bar("steel", 0.5, 2.6, 0.45, 0.15, place(x * (1.1 + i * 1.15), 70, -6.5), fine, 1));
    }
  }
  const pack: Piece[] = [
    solid("swan-pack", layer(roundRect(80, 20, 2, 2), -6.5, 0, [roundRect(53, 16, 4, 2)], [0.5, 0.8]),
      facing.back(0, 17, -12.15), { plain: true }),
    turned(blackCell, [[6.8, 0], [7.1, 0.6], [7.1, 36], [6.8, 36.5]], place(-25, 17, -5.3, 0, 0, -90), fine, 16),
    turned("swan-copper", [[6.8, 0], [7.1, 0.4], [7.1, 13], [6.8, 13.5]], place(11.5, 17, -5.3, 0, 0, -90), fine, 16),
    ...[-35, 35].map(x => bar(dark, 5, 16, 5, 0.5, place(x, 17, -8), fine, 1)),
  ];
  return { pieces, doors: [doorOf(key, "battery", state, { pieces: pack })] };
}

const blackCell = "plastic-black";

// The battery cover, the label and the screws of the two monochrome backs.
function closed(mat: Material): Piece[] {
  const pieces: Piece[] = [
    sheet("hole", roundRect(84, 23, 3, 2), facing.back(0, 18, -12.17), fine),
    pushed(mat, roundRect(82, 21, 2.5, 2), 0.5, 0.3, facing.back(0, 18, -12.15), fine, 1),
    sheet("hole", roundRect(14, 2, 0.8, 2), facing.back(0, 25, -12.7), fine),
    pushed("plastic-mid-grey", roundRect(70, 13, 1, 2), 0.4, 0.2, facing.back(0, 43, -12.15), fine, 1),
  ];
  for (const x of [-1, 1]) {
    for (const [dx, y] of [[40, 66], [55, 9]]) {
      pieces.push(...socket(facing.back(dx * x, y, -12.15), circle(2.1, 12), 1.8));
    }
  }
  return pieces;
}

function swan(kind: Kind, state?: DeviceState): Doored {
  const crystal = kind === "swancrystal";
  const colour = kind === "wonderswan-color";
  const mat = crystal ? "swan-wine" : colour ? blue : dark;
  const ink = crystal || colour ? "swan-ink" : dark;
  const edge = outline(crystal ? 127.7 : 128, crystal ? 77.5 : 74.3, crystal);
  const screen = mask(crystal);
  const glass = well(0, 40, crystal ? 57.5 : 61, 40.5, 0.7);
  const keys = buttons(kind, silver, ink);
  const vent = speaker(crystal);
  const cuts = [...keys.holes, ...vent.holes, screen];
  const pieces: Piece[] = [
    solid(mat, layer(edge, -5.5, 10.5, [], [0.7, 0.8]), place(), {
      line: layer(edge, -12.15, 12.15), plain: true,
    }),
    face(mat, edge, 1.65, cuts, facing.front(0, 0, 12.15), 0.65),
    sheet("hole", inset(edge, 0.7), facing.front(0, 0, 10.5), fine),
    face(crystal ? "pocket-black" : silver, inset(screen, 0.25), 1.2, [glass], facing.front(0, 0, 12), 0.35),
    sheet("black-glass", glass, facing.front(0, 0, 11.6), { plain: true }),
    ...printed(crystal ? "plastic-white" : dark, crystal ? "SwanCrystal" : colour ? "WonderSwan Color" : "WonderSwan", 3.4, facing.front(13, 64.6, 12.2), { wide: crystal ? 24 : colour ? 33 : 25, lean: 0.2, weight: 0.16 }),
    ...keys.pieces,
    ...vent.pieces,
    ...socket(facing.right(crystal ? 63.85 : 64, 40, 0), roundRect(8, 13, 1.2, 2), 5,
      [[0, -4], [0, 0], [0, 4]]),
  ];
  if (kind === "wonderswan") {
    pieces.push(...socket(facing.left(-64, 39, 0), roundRect(6, 15, 0.9, 2), 3),
      pushed(dark, roundRect(4, 8, 0.8, 2), 1.4, 0.45, facing.left(-63.5, 39, 0),
        { press: { names: ["power"], travel: 0.5 } }, 1));
  }
  const rearShell = crystal ? silver : colour ? "swan-pack" : dark;
  const bay = colour ? [well(0, 17, 81, 21, 2.2)] : [];
  const rearEdge: Point[] = colour ? [
    ...edge.slice(0, 15), [32.5, 74.3], [32.5, 43.5], [-32.5, 43.5], [-32.5, 74.3],
    ...edge.slice(-14),
  ] : edge;
  pieces.push(solid(rearShell, layer(rearEdge, -12.15, -5.5, bay, [1.6, 0.5]), place(), fine));
  if (!colour) return { pieces: [...pieces, ...closed(rearShell)] };
  const pack = rear(state);
  return { pieces: [...pieces, ...pack.pieces], doors: pack.doors };
}

export const wonderSwan = () => swan("wonderswan");
export const wonderSwanColour = (_lay?: Lay, state?: DeviceState) => swan("wonderswan-color", state);
export const swanCrystal = () => swan("swancrystal");

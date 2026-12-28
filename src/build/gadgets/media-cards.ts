// Flat cards that hold data, standing on their lower edge with the front to the viewer: a SIM card in its frame, a punched card and an xD-Picture Card.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material } from "../kit.ts";
import { type Gadget, inset, type Piece, type Point, place, sheet, solid } from "../solid.ts";
import { flatCase, laid, layer, mirrored, plate } from "./flat-shell.ts";
import * as art from "./label-art-memory.ts";
import { seam } from "./parts.ts";

/** A flat card `wide` across and `thick` through, with what goes right through it. Its outline is given from its lower left corner, and it stands with its middle at 0. */
const card = (mat: Material, wide: number, thick: number, outline: readonly Point[], holes: readonly (readonly Point[])[] = []): Piece =>
  solid(mat, layer(outline, -thick / 2, thick / 2, holes), place(-wide / 2, 0, 0), { weight: 1.4 });

/** The same points turned to run anticlockwise, as a hole of a layer must. */
const anticlockwise = (points: Point[]): Point[] =>
  points.reduce((sum, [x, y], i) => sum + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0) < 0 ? points.reverse() : points;
/** A punched slot `wide` across along the points of its middle. */
const slit = (points: readonly Point[], wide: number): Point[] => {
  const side = (sign: number) => points.map(([x, y], i): Point => {
    const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [x - (sign * (b[1] - a[1]) * wide) / 2 / long, y + (sign * (b[0] - a[0]) * wide) / 2 / long];
  });
  return anticlockwise([...side(1), ...side(-1).reverse()]);
};

/** The card a new SIM comes in: a bank card's size, with the mini, micro and nano SIM one inside another. The slots and the contacts are traced from a public-domain scan. */
export function simCard(): Gadget {
  const [W, H, T] = [85.6, 53.98, 0.76];
  const face = place(-W / 2, 0, T / 2);
  // the lower left corner of the mini-SIM on the card
  const [mx, my] = [6.5, 20];
  const at = (points: readonly Point[]): Point[] => points.map(([x, y]) => [x + mx, y + my]);
  const lines = (points: readonly Point[], wide: number, mat: Material = "card-ink"): Piece => seam(at(points), wide, face, { mat, weight: 0, tint: true });
  const fill = (points: readonly Point[], mat: Material, lift = 0.02, weight = 0.6): Piece => sheet(mat, at(points), face, { lift, weight, tint: true });
  // the slot round the mini-SIM, held by a bridge above and one below
  const round = 0.5;
  const leftOfBridges: Point[] = [[16.6, 15 + round], [2.5, 15 + round], [-round, 12.6], [-round, 0.5], [0.3, -round], [16.6, -round]];
  const rightOfBridges: Point[] = [[18.4, -round], [24.7, -round], [25 + round, 0.5], [25 + round, 14.5], [24.7, 15 + round], [18.4, 15 + round]];
  // the two slots round the micro-SIM and their bridges, as they are on the scan
  const micro = [
    [[8.2, 7.6], [8.2, 11.2], [10.5, 13.5], [12.3, 13.5]], [[14.3, 13.5], [22.4, 13.5], [23.3, 12.6], [23.3, 12]],
    [[8.2, 6.2], [8.2, 2.1], [9, 1.3], [12.3, 1.3]], [[14.3, 1.3], [22.5, 1.3], [23.3, 2.1], [23.3, 2.6]],
  ] as const;
  // the gold plate, and the dark lines that part its contacts
  const gold = plate(10.7, 1.96, 21.84, 10.28, 0.95, 4);
  const middle = 16.27;
  const spine: Point[] = [[14.98, 10.28], [15.8, 9.4], [15.8, 8.18], [15.4, 7.75], [14.55, 7.69], [14.55, 4.85], [15.4, 4.75], [15.8, 4.35], [15.8, 3.08], [14.98, 1.96]];
  const mirror = (points: readonly Point[]): Point[] => points.map(([x, y]) => [2 * middle - x, y]);
  // the line the nano SIM is punched along, round the contacts
  const nano: Point[] = [[11.5, 1.7], [22.4, 1.7], [22.4, 10.5], [10.15, 10.5], [10.15, 3], [11.5, 1.7]];
  return {
    pieces: [
      card("plastic-white", W, T, plate(0, 0, W, H, 3.18, 5), [leftOfBridges, rightOfBridges].map((path) => slit(at(path), 0.95)).concat(micro.map((path) => slit(at(path), 0.65)))),
      // the mini-SIM's own printed colour
      fill([[0.2, 0.9], [0.9, 0.2], [24.1, 0.2], [24.8, 0.9], [24.8, 14.1], [24.1, 14.8], [2.8, 14.8], [0.2, 12.3]], "shell-blue", 0.015, 0),
      ...micro.map((path) => sheet("hole", slit(at(path), 0.65), face, { only: "mesh", weight: 0, lift: 0.025 })),
      lines(nano, 0.16, "card-slate"),
      fill(gold, "contact-gold", 0.03),
      ...[spine, mirror(spine)].map((path) => lines(path, 0.2)),
      ...[7.6, 4.93].flatMap((y) => [lines([[10.7, y], [14.55, y]], 0.2), lines([[17.99, y], [21.84, y]], 0.2)]),
      // printing on the frame, with no words: an arrow to the SIM and a barcode
      sheet("shell-deep-blue", [[36, 27.5], [45, 35.5], [45, 31], [68, 31], [68, 24], [45, 24], [45, 19.5]], face, { lift: 0.02, weight: 0.6, tint: true }),
      ...[0, 1.6, 2.5, 4.4, 5.3, 7.6, 9, 9.9, 11.8, 13.9, 15, 17.2, 18.1, 20, 21.9, 23, 25.2, 26.1].map((x, i) => sheet("card-ink", plate(50 + x, 40, 50 + x + (i % 3 ? 0.6 : 1.1), 48), face, { lift: 0.02, weight: 0, tint: true })),
      seam([[6, 6], [50, 6], [50, 12], [6, 12], [6, 6]], 0.3, face, { mat: "card-slate", weight: 0, tint: true }),
    ],
  };
}

/** The rows of a column that hold a character: 12 and 11 are rows 0 and 1 here, the digits 0 to 9 rows 2 to 11. */
const punches = (character: string): number[] => {
  if (character >= "0" && character <= "9") return [Number(character) + 2];
  const at = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(character);
  if (at < 0) return [];
  return at < 9 ? [0, at + 3] : at < 18 ? [1, at - 6] : [2, at - 14];
};

/** The card of 1928: eighty columns, ten rows of digits and two above them, rectangular holes and a cut corner. Its rows and columns are measured on photographs; what is punched in it is our own line. */
export function punchedCard(): Gadget {
  const [W, H, T] = [187.325, 82.55, 0.18];
  const face = place(-W / 2, 0, T / 2);
  const x = (column: number) => 5.9 + column * 2.22;
  const y = (row: number) => H - 6.25 - row * 6.35;
  const text = "HAKO 0123456789 ABCDEFGHIJKLMNOPQR  80";
  const punched = [...text].flatMap((character, column) => punches(character).map((row) => [column, row] as const));
  const holes = punched.map(([column, row]) => plate(x(column) - 0.7, y(row) - 1.6, x(column) + 0.7, y(row) + 1.6));
  const open = (column: number, row: number) => !punched.some(([c, r]) => c === column && r === row);
  const columns = Array.from({ length: 80 }, (_, k) => k);
  // one flat piece of many small marks
  const marks = (boxes: readonly (readonly [number, number, number, number])[], mat: Material): Piece =>
    solid(mat, mergeGeometries(boxes.map(([cx, cy, w, h]) => sheet(mat, [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]], place(), { lift: 0.03 }).mesh)), face, { only: "mesh", weight: 0, tint: true });
  const digit = (row: number) => marks(columns.filter((column) => open(column, row)).map((column) => [x(column), y(row), 0.75, 2.4] as const), "card-slate");
  /** The parts of a row between its holes, for the drawing. */
  const rules = (row: number): Piece[] => {
    const cuts = [-1, ...columns.filter((column) => !open(column, row)), 80];
    return cuts.slice(0, -1).flatMap((from, i) => (cuts[i + 1] - from < 2 ? [] : [seam([[x(from + 1) - 0.6, y(row)], [x(cuts[i + 1] - 1) + 0.6, y(row)]], 0.3, face, { mat: "card-slate", weight: 0.35, only: "drawing" })]));
  };
  // three round corners and the top left one cut off
  const round = plate(0, 0, W, H, 3.2, 5);
  const outline: Point[] = [...round.slice(0, 12), [6.6, H], [0, H - 9.8], ...round.slice(18)];
  return {
    pieces: [
      card("cream", W, T, outline, holes),
      ...Array.from({ length: 10 }, (_, k) => digit(k + 2)),
      ...Array.from({ length: 10 }, (_, k) => rules(k + 2)).flat(),
      // the column numbers under the rows of noughts and of nines, and the characters printed along the top
      marks([y(2) - 2.6, y(11) - 2.6].flatMap((at) => columns.map((column) => [x(column), at, 0.9, 0.9] as const)), "card-ash"),
      marks([...text].flatMap((character, column) => (character === " " ? [] : [[x(column), H - 2.4, 1.3, 2] as const])), "card-ink"),
      seam([[5, H - 0.9], [150, H - 0.9]], 0.25, face, { mat: "card-ash", weight: 0, only: "drawing", tint: true }),
    ],
  };
}

/** The camera card of 2002: wider than it is high, with a notch in one side, a rounded foot and eighteen flat contacts on its back. The outline is traced from photographs of the two sides. */
export function xdCard(): Gadget {
  const [W, H, T] = [25, 20, 1.78];
  const h = T / 2;
  const mat: Material = "card-coal";
  const outline: Point[] = [[12.6, 0], [16.5, 0.18], [19.7, 0.65], [22.4, 1.45], [24.5, 2.4], [24.75, 3.3], [W, 3.6], [W, H - 0.45], [W - 0.45, H], [0.55, H], [0.1, H - 0.5], [0.1, 13.8], [1.35, 13.8], [1.35, 11.6], [0.1, 11.4], [0.25, 3.3], [0.55, 2.4], [3, 1.35], [5.7, 0.6], [8.9, 0.1]];
  const field = plate(3.4, 2.7, 21.6, 15.2, 0.8, 4);
  // the contacts, in a window of the back as it is seen from behind
  const window = plate(2.8, 11.9, 22.9, 19.1, 0.3, 2);
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.14, front: { holes: [field] }, back: { holes: [mirrored(window, W)] } }),
      ...Array.from({ length: 18 }, (_, k) => sheet("contact-gold", plate(2.95 + k * 1.11, 12.1, 2.95 + k * 1.11 + 0.88, 18.9), place(W / 2, 0, -h + 0.35, 0, 180, 0), { only: "mesh", weight: 0, lift: 0.03, tint: true })),
      sheet("contact-gold", inset(window, 0.25), place(W / 2, 0, -h, 0, 180, 0), { only: "drawing", weight: 0.5 }),
      // the arrow that goes in first, and the ridge a nail catches on
      sheet("plastic-white", [[11, 16.7], [15, 16.7], [13, 18.7]], place(-W / 2, 0, h), { weight: 0.4, lift: 0.02, tint: true }),
      seam([[5.4, 1.75], [19.6, 1.75]], 0.45, place(-W / 2, 0, h), { mat: "hole", weight: 0.4 }),
    ],
    sticker: art.clover(17.8, 12.1, 0.6, laid(W, 12.5, 8.95, h)),
    prints: [{ id: "sticker", at: [0, 8.95, h], turn: [0, 0, 0], w: 16, h: 11 }],
  };
}

export const MEDIA_CARDS: Readonly<Record<string, () => Gadget>> = {
  "sim-card": simCard,
  "punched-card": punchedCard,
  "xd-picture-card": xdCard,
};

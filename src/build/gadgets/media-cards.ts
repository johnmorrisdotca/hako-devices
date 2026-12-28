// Flat cards that hold data, standing on their lower edge with the front to the viewer: a SIM card in its frame.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, type Point, place, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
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

export const MEDIA_CARDS: Readonly<Record<string, () => Gadget>> = {
  "sim-card": simCard,
};

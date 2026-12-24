// Pictures of our own for the paper labels of records, in the manner of label-art-discs.ts.
import { circle, type Point } from "../solid.ts";
import type { Label } from "../sticker.ts";
import { disc, type Laying, label, oval } from "./label-art.ts";
import { below, box, line, times, turn } from "./label-art-discs.ts";

/** A thin ring drawn as short pieces, the border of an old label. */
const border = (q: number, wide: number, count = 48): Point[][] => times(count, (i): Point[] => {
  const at = (r: number, k: number): Point => [r * Math.cos((k * 2 * Math.PI) / count), r * Math.sin((k * 2 * Math.PI) / count)];
  return [at(q, i), at(q + wide, i), at(q + wide, i + 1), at(q, i + 1)];
});

/** An owl on a branch before the moon: the long-playing record. */
export function owl(r: number, lay: Laying): Label {
  const leaf = (x: number, y: number, lean: number): Point[] => oval(x, y, 4.4, 1.7, lean, 8);
  const feather = (x: number, y: number): Point[] => [[x - 1.7, y], [x, y - 2.6], [x + 1.7, y]];
  return label(circle(r, 60), ["#1f3f4c", "#e9d9a4", "#7c4f2e", "#c39059", "#f1e7cf", "#2a1d16", "#e0a13a", "#54804f", "#17303b"], [
    { ink: 8, of: border(r - 3.4, 0.9, 36) },
    { ink: 1, of: [disc(-20, 20, 15.4, 32), ...[[22, 38], [35, 26], [40, 6], [12, 44], [-42, -4], [30, 40], [-38, -20]].map(([x, y]) => disc(x, y, 0.6, 5))] },
    { ink: 2, of: [[[-46, -25], [-20, -23], [10, -25.4], [44, -20], [44, -17.6], [10, -21.6], [-20, -19.4], [-46, -21.4]], [[28, -20], [40, -8], [38.4, -7.2], [25, -20]], oval(21, 2, 12.4, 21, 0, 26), [[10.6, 18], [9, 28], [17, 22.6]], [[31.4, 18], [33, 28], [25, 22.6]]] },
    { ink: 3, of: [oval(21, -5, 8.4, 13, 0, 22), disc(16, 14.6, 6, 20), disc(26, 14.6, 6, 20)] },
    { ink: 4, of: [disc(16, 14.6, 4.3, 16), disc(26, 14.6, 4.3, 16)] },
    { ink: 5, of: [disc(16, 14.6, 2.2, 10), disc(26, 14.6, 2.2, 10), ...[[16.6, 2], [21, 2], [25.4, 2], [18.8, -3.4], [23.2, -3.4], [16.6, -8.8], [21, -8.8], [25.4, -8.8]].map(([x, y]) => feather(x, y))] },
    { ink: 6, of: [[[21, 7.6], [23, 12], [19, 12]], ...[16, 18.4, 23.6, 26].map((x) => oval(x, -20.6, 1, 2, 0, 7))] },
    { ink: 7, of: [leaf(-38, -16, 40), leaf(-28, -28, -40), leaf(-14, -16, 50), leaf(-4, -29, -30), leaf(36, -13, -40), leaf(42, -4, 70), leaf(34, -27, -30)] },
  ], lay);
}

/** Cherries hanging into the large hole: the seven-inch single. */
export function cherries(r: number, lay: Laying): Label {
  const pair = (angle: number) => {
    const put = (points: readonly Point[]) => turn(points, angle);
    return {
      stems: [...line([[0, 43], [-3.4, 38], [-5, 33]], 0.7), ...line([[0, 43], [3.6, 36], [5.4, 29]], 0.7)].map(put),
      leaf: [put(oval(5.6, 41.4, 5.4, 2, -14, 16))],
      fruit: [put(disc(-5.2, 29.2, 4.6, 24)), put(disc(5.6, 25.4, 4.6, 24))],
      gleam: [put(oval(-6.8, 30.8, 1.1, 0.6, 40, 10)), put(oval(4, 27, 1.1, 0.6, 40, 10))],
    };
  };
  const pairs = [-18, 54, 126, 198, 270].map(pair);
  return label(circle(r, 60), ["#f2e6c8", "#d9c89a", "#3f7a4a", "#5b7a2e", "#b41f2e", "#f3b7b0"], [
    { ink: 1, of: border(r - 2, 0.7) },
    { ink: 3, of: pairs.flatMap((each) => each.stems) },
    { ink: 2, of: pairs.flatMap((each) => each.leaf) },
    { ink: 4, of: pairs.flatMap((each) => each.fruit) },
    { ink: 5, of: pairs.flatMap((each) => each.gleam) },
  ], lay);
}

/** A swan on a lake, in gold on dark red: the record of shellac. */
export function swan(r: number, lay: Laying): Label {
  const reed = (x: number, y: number, high: number): Point[][] => [...line([[x, y], [x + 0.6, y + high]], 0.5), oval(x + 0.7, y + high + 1.8, 0.9, 2.6, -4, 12)];
  const body: Point[] = [[-20, -8], [-19.4, -13], [-12, -17], [2, -17.4], [11, -14.4], [13.6, -9], [12.2, -2], [14.4, 5], [18, 9.4], [19, 14.4], [16, 18], [11.8, 17.4], [10, 14.4], [12.8, 14.6], [14.8, 12.8], [13.6, 9.4], [9.4, 5], [7, -1], [6, -5.6], [0, -2.6], [-9, -1.4], [-16, -3.4], [-24.6, -1]];
  return label(circle(r, 60), ["#5e1a1c", "#d3a552", "#f0e2c0", "#8a5f2b", "#7a2a28", "#2a0d0e"], [
    { ink: 1, of: [...border(r - 1.8, 0.5), ...border(r - 3.6, 0.9)] },
    { ink: 4, of: [below(r - 4.2, [[33, -14], [-33, -14]]).map(([x, y]): Point => { const q = Math.hypot(x, y); return q > r - 4.2 ? [(x * (r - 4.2)) / q, (y * (r - 4.2)) / q] : [x, y]; })] },
    { ink: 1, of: [oval(-4, -21, 15, 0.45, 0, 16), oval(8, -24.4, 10, 0.4, 0, 16), oval(-9, -27.4, 7, 0.4, 0, 16), ...[0, 1, 2].map((i) => box(-11 + i * 1.6, 25 - i * 2.6, 11 - i * 1.6, 25.6 - i * 2.6))] },
    { ink: 3, of: [...reed(-28, -14, 13), ...reed(-25, -15, 18), ...reed(26, -15, 12), ...reed(29, -14, 8)] },
    { ink: 2, of: [body] },
    { ink: 1, of: [[[10, 16.4], [10.4, 14.4], [6, 13.8]], ...line([[-17, -6.4], [-6, -7], [5, -10.4]], 0.6), ...line([[-14, -9.6], [-4, -10.4], [5, -13]], 0.6)] },
    { ink: 5, of: [disc(12.6, 16, 0.6, 8)] },
  ], lay);
}

// Gramophone records, made as the discs are: rings of one body, both sides played, with a paper label on both. And the adapter that fills the large hole of a single.
import * as THREE from "three";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, type Gadget, type Point, place, pushed, sheet, solid } from "../solid.ts";
import { type Disc, disc, type Ray, ring } from "./discs.ts";
import * as art from "./label-art-records.ts";

/** Light on the grooves: two bright rays on opposite sides, each fading at its edges. */
const GLEAM: readonly Ray[] = [64, 244].map((angle): Ray => [angle, 19, ["vinyl-dim", "vinyl-gleam", "vinyl-dim"]]);
const quarter = GLEAM.concat([154, 334].map((angle): Ray => [angle, 9, ["vinyl-dim"]]));

/** The rings of a record: the plain part round its label, the grooves with a smooth band between two pieces, and the rim. */
const rings = (label: number, inner: number, tracks: readonly number[], outer: number, r: number, groove: Material): Disc["rings"] => [
  [label, "vinyl-smooth"],
  [inner, "vinyl-smooth"],
  ...tracks.flatMap((to): (readonly [number, Material])[] => [[to, groove], [to + 0.9, "vinyl-smooth"]]),
  [outer, groove],
  [r, "vinyl-smooth"],
];
const base = { thick: 1.9, both: true } as const;

export const RECORDS: Readonly<Record<string, (lay?: Lay) => Gadget>> = {
  // 11 7/8, 9 7/8 and 6 7/8 inches across: the sizes the American record industry agreed on
  "vinyl-lp": () => disc({ ...base, r: 150.8, hole: 3.63, rings: rings(51.5, 62, [80, 97, 113, 130], 146.4, 150.8, "vinyl"), print: [3.9, 50.4], picture: art.owl, rays: quarter, shine: [62, 146.4] }),
  "vinyl-single-7-inch": () => disc({ ...base, r: 87.3, hole: 19.1, rings: rings(47, 54, [], 84.2, 87.3, "vinyl"), print: [19.6, 46], picture: art.cherries, rays: quarter, shine: [54, 84.2] }),
  "shellac-78-rpm": () => disc({ ...base, thick: 2, r: 125.4, hole: 3.63, rings: rings(39, 48, [], 120.6, 125.4, "shellac"), print: [3.9, 38], picture: art.swan, rays: quarter, shine: [48, 120.6] }),
  "record-adapter-45-rpm": () => adapter(),
};

/** The plastic adapter of the 1950s and after: a small ring on the pin of the player, three bent arms, and three pieces of an outer ring that press against the edge of the hole. */
function adapter(): Gadget {
  const [R, THICK] = [19, 1.9];
  const at = (q: number, degrees: number): Point => [q * Math.cos((degrees * Math.PI) / 180), q * Math.sin((degrees * Math.PI) / 180)];
  const arc = (q: number, from: number, to: number, count: number): Point[] => Array.from({ length: count + 1 }, (_, k) => at(q, from + ((to - from) * k) / count));
  const bend = (a: Point, b: Point, c: Point, d: Point, count: number): Point[] =>
    new THREE.CubicBezierCurve(...([a, b, c, d].map(([x, y]) => new THREE.Vector2(x, y)) as [THREE.Vector2, THREE.Vector2, THREE.Vector2, THREE.Vector2])).getPoints(count).map(({ x, y }): Point => [x, y]);
  const front = facing.front(0, R, THICK);
  // `fine` is how many points an arc gets: many on the model, fewer in a drawing
  const third = (turn: number, fine: number): Point[] => [
    ...arc(7.6, turn - 14, turn + 20, 3 * fine),
    ...bend(at(8.2, turn + 20), at(12, turn + 29), at(15.2, turn + 24), at(15.2, turn + 36), 4 * fine),
    ...arc(15.2, turn + 36, turn + 96, 7 * fine).slice(1),
    ...arc(R, turn + 96, turn + 2, 12 * fine),
    ...bend(at(R, turn + 2), at(15, turn + 5), at(12.4, turn + 5), at(8.2, turn - 14), 4 * fine).slice(1),
  ];
  const round: Point[] = [[3.63, 0], [8.4, 0], [8.4, THICK], [3.63, THICK]];
  return {
    pieces: [
      ...[90, 210, 330].map((turn) => pushed("plastic-buttercup", third(turn, 4), THICK, 0.25, facing.front(0, R, 0), { weight: 1, line: pushed("plastic-buttercup", third(turn, 1), THICK, 0).mesh })),
      solid("plastic-buttercup", ring(round, 72), place(0, R, 0, 90, 0, 0), { weight: 0.9, line: ring(round, 32) }),
      sheet("buttercup-shade", circle(5.2, 64), front, { holes: [circle(4.6, 64)], weight: 0.4, line: sheet("buttercup-shade", circle(5.2, 28), front, { holes: [circle(4.6, 28)] }).mesh }),
    ],
  };
}

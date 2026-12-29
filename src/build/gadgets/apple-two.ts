// The Apple II family built round its keyboard: the II, II Plus and IIe in one tan wedge with a lid over the slots, and the small white IIc with its handle and drive slot. Sizes are
// the published ones; the places of the keys, the slits and the sockets are read off photographs or estimated. No logos.
import type { Making } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { printed } from "./printed.ts";
import { bar, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";

/** The side of the case as (from the back, up): front lip, keyboard deck, the step up to the lid and the back. */
type Side = readonly Point[];

interface Wedge {
  w: number;
  side: Side;
  shell: Material;
  cap: Material;
  /** The keyboard: the middle of its deck from the front and its height there, how far it leans, and its rows of key widths in units. */
  keys: { z: number; y: number; lean: number; unit: number; rows: readonly (readonly number[])[] };
}

/** A block of the case's side profile carried across from x = a to b. */
function slab(mat: Material, side: Side, a: number, b: number): Piece {
  const ring = (x: number): Vec3[] => side.map(([z, y]) => [x, y, z]);
  return solid(mat, skin([ring(a), ring(b)], 20), place(), { weight: 1.6 });
}

function keyboard(m: Wedge): Piece[] {
  const { z, y, lean, unit, rows } = m.keys;
  const deck = place(0, y, z, -90 + lean);
  const wide = Math.max(...rows.map((r) => r.reduce((n, k) => n + k, 0))) * unit;
  const high = rows.length * unit;
  const caps = rows.flatMap((row, i) => {
    let x = -row.reduce((n, k) => n + k, 0) * unit / 2;
    return row.map((k) => {
      const cap = bar(m.cap, k * unit - 3, unit - 3.4, 9, 2.2, deck.clone().multiply(place(x + k * unit / 2, high / 2 - unit * (i + 0.5), 4.5)), { weight: 0.6, only: "mesh" });
      x += k * unit;
      return cap;
    });
  });
  // the line drawing shows each row of keys as one strip
  const strips = rows.map((row, i) => sheet(m.cap, roundRect(row.reduce((n, k) => n + k, 0) * unit - 3, unit - 3.4, 2, 2), deck.clone().multiply(place(0, high / 2 - unit * (i + 0.5), 9)), { weight: 0.7, only: "drawing" }));
  return [sheet("beige-shade", roundRect(wide + 10, high + 10, 3, 3), deck, { weight: 0.9, lift: 0.3 }), ...caps, ...strips];
}

/** Rows of thin slits on a face: `count` of them `step` apart, each `long` by `thick`. */
const slits = (mat: Material, at: ReturnType<typeof place>, count: number, step: number, long: number, thick: number): Piece[] =>
  Array.from({ length: count }, (_, i) => sheet(mat, roundRect(long, thick, thick / 2, 2), at.clone().multiply(place(0, i * step, 0)), { weight: 0.35, lift: 0.35, only: i % 3 ? "mesh" : undefined }));

const SECOND = (w: number, cap: Material, rows: readonly (readonly number[])[]): Wedge => ({
  w, shell: "case-beige", cap,
  side: [[228, 0], [228, 24], [216, 30], [72, 56], [44, 102], [-150, 114], [-228, 108], [-228, 0]],
  keys: { z: 146, y: 43.5, lean: 10.2, unit: 19, rows },
});

function second(m: Wedge, word: string): Piece[] {
  const half = m.w / 2;
  const side = (s: number) => place(s * half, 0, 0, 0, s * 90);
  return [
    slab(m.shell, m.side, -half, half),
    ...keyboard(m),
    // the lid over the slots, and the two cheeks beside it
    sheet("case-beige", roundRect(m.w - 92, 176, 4, 4), place(0, 108.6, -56, -90 + 3.5), { weight: 0.9, lift: 0.5 }),
    ...[-1, 1].flatMap((s) => slits("beige-shade", side(s).multiply(place(s * 170, 42, 0, 0, 0, s * 8)), 1, 0, 3, 56).concat(
      Array.from({ length: 11 }, (_, i) => sheet("beige-shade", roundRect(3.4, 54, 1.7, 2), side(s).multiply(place(s * (96 + i * 10), 62, 0)), { weight: 0.35, lift: 0.3, only: i % 3 ? "mesh" : undefined })),
    )),
    sheet("key-brown", roundRect(78, 20, 2, 3), place(-110, 85, 55, -31.3), { weight: 0.7, lift: 0.4 }),
    ...printed("console-silver", word, 8, place(-110, 85, 55, -31.3).multiply(place(0, 0, 0.55))),
    // the back: the slots the cards' cables leave by
    ...[-112, -56, 0, 56, 112].map((x) => sheet("hole", roundRect(36, 13, 2, 3), place(x, 62, -228, 0, 180), { weight: 0.6, lift: 0.2 })),
    sheet("hole", roundRect(26, 20, 3, 3), place(-150, 28, -228, 0, 180), { weight: 0.6, lift: 0.2 }),
  ];
}

const compact: Wedge = {
  w: 305, shell: "console-white", cap: "tube-ivory",
  side: [[146, 0], [146, 14], [138, 19], [10, 38], [2, 48], [-118, 61], [-130, 55], [-130, 0]],
  keys: { z: 76, y: 28.2, lean: 8.5, unit: 17.6, rows: [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75], [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], [1, 1, 1.25, 6.25, 1, 1, 1, 1, 1]] },
};

function small(plus: boolean): Piece[] {
  const half = compact.w / 2;
  const top = place(0, 54.5, -58, -90 + 6.2);
  return [
    slab(compact.shell, compact.side, -half, half),
    ...keyboard(compact),
    // the field of slits behind the keys, running from front to back
    ...Array.from({ length: 34 }, (_, i) => sheet("grey-shade", roundRect(2.2, 82, 1.1, 2), top.clone().multiply(place(-132 + i * 8, 6, 0)), { weight: 0.35, lift: 0.35, only: i % 3 ? "mesh" : undefined })),
    ...printed("plastic-grey", "//c", 9, top.clone().multiply(place(120, -50, 0.4))),
    // the drive's slot in the right side, and its button
    sheet("hole", roundRect(150, 4, 1.5, 2), place(half, 30, -36, 0, 90), { weight: 0.8, lift: 0.3 }),
    bar(compact.shell, 5, 9, 22, 1.5, place(half + 0.5, 22, -36), { weight: 0.6 }),
    // the handle at the back, stood out on two arms
    ...[-1, 1].map((s) => bar(compact.shell, 12, 14, 18, 4, place(s * 96, 22, -134), { weight: 0.8 })),
    bar(compact.shell, 204, 14, 12, 4, place(0, 22, -140), { weight: 1.1 }),
    ...[-100, -60, -22, 16, 54, 98].map((x) => sheet("hole", roundRect(plus && x === 98 ? 9 : 22, 10, 2, 3), place(x, 40, -130, 0, 180), { weight: 0.5, lift: 0.2 })),
  ];
}

const ones = (n: number) => Array.from({ length: n }, () => 1);
// The II's keyboard has four rows and a long space bar; the IIe added keys to each end.
const early = [ones(13), [...ones(12), 1.5], [1.25, ...ones(11)], [1.5, ...ones(10), 1.5], [7]];
const later = [[...ones(13), 1.5], [1.5, ...ones(12)], [1.75, ...ones(10), 1.75], [2.25, ...ones(10), 2.25], [1.25, 1, 1.25, 7, 1, 1, 1, 1]];

const two = (iie: boolean): Making => () => ({ pieces: second(SECOND(387, iie ? "key-taupe" : "key-brown", iie ? later : early), iie ? "apple //e" : "apple ][") });

export const APPLE_TWOS: Readonly<Record<string, Making>> = {
  "apple-ii": two(false),
  "apple-iie": two(true),
  "apple-iic": () => ({ pieces: small(false) }),
  "apple-iic-plus": () => ({ pieces: small(true) }),
};

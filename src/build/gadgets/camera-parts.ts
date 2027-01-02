// What the action cameras share: lenses, screens, square keys that go down, a battery door, the battery behind it, and our own small mark where a maker puts its own.
import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { PACKS } from "../../camera-moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { seated } from "../placing.ts";
import { circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { fitted } from "./organiser-parts.ts";
import { printed } from "./printed.ts";
import { body } from "./pocket-parts.ts";

export type Frame = ReturnType<typeof place>;
export const fine = { plain: true, weight: 0.6 } as const;
export const main = { plain: true, weight: 1.45 } as const;
export const detail = { only: "mesh", weight: 0 } as const;

/** A round lens of glass radius `r` on a front face: its barrel, the dark dome and the element deep in it. It stands `rise` proud. */
export function lensAt(x: number, y: number, z: number, r: number, rise: number, rim: Material = "plastic-charcoal"): Piece[] {
  const at = (up: number) => place(x, y, z + up);
  return [
    stud(rim, r * 1.34, rise * 0.55, rise * 0.2, at(0), fine, 32),
    sheet("hole", circle(r * 1.08, 32), at(rise * 0.55), { weight: 0.5, lift: 0.02 }),
    stud("front-glass", r, rise, rise * 0.5, at(0), { ...fine, weight: 0.5 }, 32),
    sheet("lens-grey", circle(r * 0.46, 24), at(rise), { weight: 0.45, lift: 0.04 }),
    sheet("hole", circle(r * 0.33, 24), at(rise), { ...detail, lift: 0.07 }),
    sheet("lens-grey", circle(r * 0.15, 16), at(rise), { ...detail, lift: 0.1 }),
    sheet("plastic-white", circle(r * 0.07, 8, -r * 0.34, r * 0.34), at(rise), { ...detail, lift: 0.12 }),
  ];
}

/** A screen that is off: dark glass in its narrow black border, on a face. */
export function screenOff(at: Frame, w: number, h: number, r: number, border = 1): Piece[] {
  return [
    sheet("hole", roundRect(w, h, r, 5), at, { weight: 0.55, lift: 0.04 }),
    sheet("black-glass", roundRect(w - 2 * border, h - 2 * border, Math.max(0.4, r - border), 5), at, { weight: 0.3, lift: 0.08 }),
  ];
}

/** Rows of small round holes, for a speaker or a microphone. */
export const holes = (at: Frame, points: readonly Point[], r: number): Piece[] => points.map(([x, y]) => sheet("hole", circle(r, 8, x, y), at, { weight: 0.3, lift: 0.07 }));
export const gridOf = (cols: number, rows: number, pitch: number): Point[] => Array.from({ length: cols * rows }, (_, i): Point => [((i % cols) - (cols - 1) / 2) * pitch, (Math.floor(i / cols) - (rows - 1) / 2) * pitch]);

/** A square key with round corners that goes down, what is written on it going down with it. */
export function squareKey(name: string, at: Frame, w: number, h: number, high: number, mark: { lines: readonly (readonly Point[])[]; thick: number; mat: Material } | null, mat: Material = "case-matte", travel = 0.5): Piece[] {
  const press = { names: [name], travel };
  const r = Math.min(w, h) * 0.26;
  return [
    sheet("hole", roundRect(w + 0.8, h + 0.8, r + 0.4, 4), at, { weight: 0.4, lift: 0.03 }),
    body(mat, roundRect(w, h, r, 4), 0, high, { front: Math.min(0.45, high), steps: 2 }, at, { ...fine, press }),
    ...(mark ? [strokes(mark.mat, mark.lines, mark.thick, at, { press, weight: 0 }, high + 0.02)] : []),
  ];
}
/** A ring of radius `r` as strokes: the mark of the key that records. */
export const ring = (r: number): Point[][] => [[...circle(r, 24), [r, 0]]];
/** The sign for power: a broken ring with a stroke in its gap. */
export const powerSign = (x: number, y: number, r: number): Point[][] => [
  Array.from({ length: 21 }, (_, i): Point => {
    const a = ((125 + (290 * i) / 20) * Math.PI) / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  }),
  [[x, y + r * 0.15], [x, y + r * 1.25]],
];

/** Our own mark where a maker puts its name: a small box with its lid, `s` across, drawn with strokes. */
export const boxMark = (mat: Material, at: Frame, s: number): Piece => strokes(mat, [
  [[-s * 0.42, s * 0.16], [-s * 0.42, -s * 0.4], [s * 0.42, -s * 0.4], [s * 0.42, s * 0.16]],
  [[-s / 2, s * 0.16], [s / 2, s * 0.16], [s / 2, s * 0.42], [-s / 2, s * 0.42], [-s / 2, s * 0.16]],
], s * 0.1, at, { tint: true }, 0.12);

/** The door of a camera: one of its doors when it is open or built to move, and otherwise a part of its body. */
export function hatch(model: Doored, key: string, state: DeviceState | undefined, part: Gadget, behind: boolean): void {
  if (opens(state, "battery-door")) model.doors = [...(model.doors ?? []), { ...doorOf(key, "battery-door", state, part), behind }];
  else model.pieces = [...model.pieces, ...part.pieces];
}

/** A camera's own flat battery: it lies along x with its contacts at the +x end, a band round it and a tab to pull at the other end. No label of a maker's is copied. */
export function packOf(key: string, shell: Material, band: Material, tab: Material = "plastic-grey", contacts = 4): Gadget {
  const [long, thick, wide] = PACKS[key];
  const top = facing.top(0, thick, 0);
  const labelled = ["gopro-hero5-battery", "gopro-enduro-battery", "gopro-hero13-battery", "dji-osmo-action-battery"].includes(key);
  return { pieces: [
    body(shell, roundRect(long, thick, 1.6, 4), -wide / 2, wide / 2, { front: 0.7, back: 0.7, steps: 2 }, place(0, thick / 2, 0), main),
    sheet(band, roundRect(long * 0.42, wide - 2.4, 1, 3), top, { weight: 0.6, lift: 0.05 }),
    ...(labelled ? [
      sheet("plastic-white", roundRect(long * 0.68, wide - 10, 1, 3), top, { weight: 0.4, lift: 0.11 }),
      ...printed("case-matte", "LI-ION", 2.8, top.clone().multiply(place(0, 3, 0.13)), { wide: 17, only: "mesh" }),
      ...printed("case-matte", "1 CELL", 1.8, top.clone().multiply(place(0, -2, 0.13)), { only: "mesh" }),
      ...printed("case-matte", "-    +", 2, top.clone().multiply(place(0, -6, 0.13)), { wide: 16, only: "mesh" }),
    ] : [sheet("plastic-white", roundRect(long * 0.04, wide - 9, 0.3, 2), top, { weight: 0, lift: 0.1 })]),
    sheet("hole", roundRect(wide - 8, thick - 6, 0.6, 2), facing.right(long / 2, thick / 2, 0), { weight: 0.5, lift: 0.03 }),
    ...Array.from({ length: contacts }, (_, i) => (i - (contacts - 1) / 2) * 5 * (4 / contacts)).map((z) => sheet("pad-gold", roundRect(2.6, thick - 7.4, 0.3, 1), facing.right(long / 2, thick / 2, z), { weight: 0.35, lift: 0.08 })),
    body(tab, roundRect(8, 1.4, 0.6, 3), 0, labelled ? 1.1 : 2.2, { front: 0.4, steps: 1 }, facing.left(-long / 2, thick - 3, 0), fine),
  ] };
}

/** The battery a camera came with, in its place. */
export function loadPack(model: Doored, key: string, part: Gadget, state?: DeviceState): void {
  const slot = placesOf(key).battery;
  const plug = plugOf(slot.takes[0]);
  if (!plug) return;
  fitted(model, seated(slot, plug), part, "battery", state, key);
  for (const door of model.doors ?? []) if (door.name === "battery") door.behind = slot.behind;
}

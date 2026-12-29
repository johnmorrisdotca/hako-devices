// Palm-style digitizers, keys and pockets. Dimensions of the openings, travel and pen lengths are estimates.
import { type DeviceState, placesOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { circle, facing, type Gadget, moveAll, type Piece, place, type Point, roundRect, sheet, stud, turned } from "../solid.ts";
import { type CalculatorKey, type CapKind, flats, keypad, spot, strokes } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { body, eased } from "./pocket-parts.ts";

export const detail = { only: "mesh", weight: 0 } as const;
type Frame = ReturnType<typeof place>;

/** A square LCD and a ruled strip. The two small triangles divide the letter and digit areas. */
export function digitizer(at: Frame, width: number, strip: number, lcd: Material, pad: Material, roundShortcuts = false): Piece[] {
  const half = width / 2;
  const side = strip / 2;
  const edge = half - side;
  const divide = edge * 0.21;
  const lines: Point[][] = [
    ...[-1, 1].flatMap((s): Point[][] => {
      const rule: Point[][] = [[[s * edge, 0.5], [s * edge, strip - 0.5]]];
      if (!roundShortcuts) rule.push([[s * half, side], [s * edge, side]]);
      return rule;
    }),
    [[divide - 0.65, 0.6], [divide, 1.4], [divide + 0.65, 0.6]],
    [[divide - 0.65, strip - 0.6], [divide, strip - 1.4], [divide + 0.65, strip - 0.6]],
  ];
  const shortcuts = [-1, 1].flatMap((s) => [side / 2, side * 1.5].map((y) => circle(side * 0.34, 24, s * (half - side / 2), y)));
  return [
    sheet("lcd-dark", plate(-half, 0, half, width + strip, 0.6, 2), at, { weight: 0.4, tint: true }),
    sheet(lcd, plate(1.5 - half, strip + 1.5, half - 1.5, strip + width - 1.5, 0.3, 1), at, { weight: 0, lift: 0.1, tint: true }),
    sheet(pad, plate(-half + 0.25, 0.25, half - 0.25, strip, 0.3, 1), at, { weight: 0, lift: 0.1, tint: true }),
    strokes("case-ink", lines, 0.22, at, { tint: true }, 0.17),
    ...(roundShortcuts ? [flats("case-ink", shortcuts, at, { tint: true, lift: 0.18 })] : []),
    flats("lcd-dark", [-1, 1].map((s) => circle(0.48, 10, s * (edge - 1.6), 2)), at, { ...detail, lift: 0.18 }),
  ];
}

export const halfDisc = (r: number): Point[] => circle(r, 28).slice(0, 15);
const apps = ["date", "address", "todo", "memo"];

/** Caps are above a dark floor, with the rim of the face cut away down to that floor. */
export function buttons(at: Frame, centres: Point[], diameter: number, kind: CapKind, others: CalculatorKey[], kinds: Record<string, CapKind>): Piece[] {
  const keys: CalculatorKey[] = centres.map(([x, y], i) => ({ name: apps[i], x, y, w: diameter, h: diameter, kind: "app" }));
  const round: CapKind = {
    ...kind,
    made: ({ w }, plain) => eased(circle(w / 2, plain ? 16 : 28), 0, kind.shape.height, { front: plain ? 0 : 0.75 }),
  };
  return keypad([...keys, ...others], { app: round, ...kinds }, at);
}

export const cap = (mat: Material, height: number, travel: number, round: number): CapKind => ({
  mat, shape: { height, round, inset: [0.45, 0.45, 0.45] }, travel, well: 0, bright: true,
});

/** A pen with a tapered tip, a cylindrical barrel and a wider end to pull on. */
export function pen(length: number, radius: number, grip: number, barrel: Material, end: Material, tip = 12): Gadget {
  const hand = length - grip;
  return { pieces: [
    turned(end, [[0.3, 0], [0.55, 0.6], [radius - 0.2, tip - 2], [radius, tip]], place(), { weight: 0.5 }, 16, 12),
    turned(barrel, [[radius, tip], [radius, hand]], place(), { weight: 0.55 }, 20, 12),
    turned(end, [[radius, hand], [radius, length - 2], [radius + 0.5, length - 1.6], [radius + 0.5, length - 0.5], [radius, length]], place(), { weight: 0.55 }, 20, 12),
  ] };
}

/** The whole item is also available on its own. Its origin is the centre of its lower edge.
 * The fitted part gives way to a named guest or to "none". */
export function fitted(model: Doored, at: Frame, part: Gadget, slot: string, state?: DeviceState, host?: string): void {
  if (state?.with?.[slot] !== undefined) return;
  const place = host ? placesOf(host)[slot] : undefined;
  // a battery behind a shut door is never seen
  if (place?.under && !opens(state, place.under) && state?.with?.[place.under] !== "none" && place.takes.some((taken) => taken.endsWith("-battery"))) return;
  const pieces = moveAll(at, part.pieces);
  if (host && opens(state, slot)) {
    model.doors = [...(model.doors ?? []), doorOf(host, slot, state, { pieces })];
  } else {
    model.pieces = [...model.pieces, ...pieces.map((p) => p.is === "solid" ? { ...p, gives: slot } : p)];
  }
}

/** The two AAA troughs, retaining ribs and clips. The spring side is seen from behind. */
export function cells(x: number, y: number, back: number, wide: number, tall: number, springSide?: -1 | 1): Piece[] {
  const rear = facing.back(x, y, back);
  const out: Piece[] = [sheet("case-ink", roundRect(wide, tall, 1, 2), rear, { weight: 0.5 })];
  for (const s of [-1, 1]) {
    const row = facing.back(x, y + s * tall / 4, back - 0.2);
    const spring = x - (springSide ?? s) * (wide / 2 - 2);
    const terminal = 2 * x - spring;
    out.push(sheet("hole", roundRect(wide - 5, 10.6, 1, 2), row, detail));
    out.push(body("case-silver", roundRect(1.2, 7, 0.5, 2), 0, 4.5, {}, facing.back(terminal, y + s * tall / 4, back), detail));
    out.push(...[0, 1, 2].map((j) => stud("steel", 2.6 - j * 0.5, 0.65, 0.16, facing.back(spring, y + s * tall / 4, back - j * 0.65), detail, 10)));
    out.push(body("console-slate", roundRect(1.8, 2, 0.4, 1), 0, 4, {}, facing.back(x + s * 13, y, back), detail));
  }
  return out;
}

/** A contact tongue across the foot, with a guide on either side. */
export function contacts(at: Frame, count: number, pitch: number, height: number): Piece[] {
  const wide = count * pitch;
  return [
    sheet("hole", roundRect(wide + 6, height + 0.8, 0.5, 2), at, { weight: 0.45 }),
    flats("gold", Array.from({ length: count }, (_, i) => spot((i - (count - 1) / 2) * pitch, 0, pitch * 0.68, height, 0.15, 1)), at, { ...detail, lift: 0.12 }),
    ...[-1, 1].map((s) => body("case-ink", spot(s * (wide / 2 + 1.6), 0, 2.4, height, 0.3, 1), 0, 0.65, {}, at, detail)),
  ];
}

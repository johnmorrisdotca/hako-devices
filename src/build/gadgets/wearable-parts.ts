// The same knurled, pressable crown sits on both wearables.
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import { circle, facing, type Piece, place, roundRect, sheet, stud, turned } from "../solid.ts";
import { flats, spot } from "./calculator-parts.ts";
import { detail } from "./organiser-parts.ts";
import { body } from "./pocket-parts.ts";

export function crown(model: Doored, host: string, state: DeviceState | undefined, at: ReturnType<typeof place>, radius: number, height: number): void {
  const rim = radius - 0.15;
  const face = at.clone().multiply(facing.top(0, 0, 0));
  const wheel: Piece[] = [
    turned("steel", [[rim - 0.3, 0.1], [rim, 0.4], [rim, height - 0.4], [rim - 0.4, height - 0.1]], at, { weight: 0.55, plain: true }, 32, 16),
    ...Array.from({ length: 24 }, (_, i) => {
      const notch = face.clone().multiply(place(0, 0, 0, 0, 0, i * 15)).multiply(place(0, rim, height / 2, -90));
      return sheet("alu-dark", roundRect(0.3, height - 0.8, 0.12, 1), notch, { ...detail, lift: 0.03 });
    }),
  ];
  model.pieces = [
    ...model.pieces,
    sheet("hole", circle(radius + 0.45, 24), face, { weight: 0.4, lift: 0.03 }),
    stud("visor-silver", radius - 0.4, height + 0.55, 0.25, face, { weight: 0.4, press: { names: ["crown"], travel: 0.45 } }, 24),
  ];
  model.doors = [...(model.doors ?? []), doorOf(host, "crown", state, { pieces: wheel })];
}

export function topButton(at: ReturnType<typeof place>, name: string, width: number, depth: number, height: number): Piece[] {
  return [
    sheet("hole", roundRect(width + 0.5, depth + 0.5, depth / 2, 4), at, { weight: 0.3, lift: 0.03 }),
    body("visor-silver", roundRect(width, depth, depth / 2, 5), 0, height, { front: 0.35, steps: 2 }, at, { weight: 0.55, plain: true, press: { names: [name], travel: 0.35 } }),
  ];
}

/** Small, staggered openings cut into a dark grille. */
export function perforations(at: ReturnType<typeof place>, rows: number, cols: number, pitch: number, radius: number): Piece {
  const holes = Array.from({ length: rows }, (_, j) => {
    const count = cols - (j % 2);
    return Array.from({ length: count }, (_, i) => circle(radius, 5, pitch * (i - (count - 1) / 2), pitch * (j - (rows - 1) / 2)));
  });
  return flats("hole", holes.flat(), at, { ...detail, lift: 0.08 });
}

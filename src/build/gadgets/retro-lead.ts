import { Vector3 } from "three";
import { MINI_WIRES } from "../../retro-minis-moving.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, cable, moveAll, type Piece, place, roundRect, skin, solid, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { plugA } from "./usb-parts.ts";

// The cable begins at the last rib. The sleeve stays on the body with wire="none".
export function miniLead(key: string, exit: Vec3, lay: Lay | undefined, colour: Material, length: number, grip: number): Piece[] {
  const { length: run, thick } = MINI_WIRES[key];
  const [x, y, z] = exit;
  const end = lay?.plug ?? place(85, 4.4, -130, 0, 70);
  const nose = new Vector3(0, 0, 1).transformDirection(end);
  const neck = grip + 8;
  const from: Vec3 = [x, y, z - length];
  const to = new Vector3(0, 0, -neck).applyMatrix4(end).toArray();
  const wire = layWire({
    from, out: [0, -1], to, into: [nose.x, nose.z],
    length: run, thick, radius: 50, way: -1, coil: lay?.coil ?? [-40, -155],
  });
  const rib = (i: number) => i * length / 5;
  const profile: [number, number][] = length < 5 ? [[0, 0], [3.8, 0], [3.8, length - 0.7], [3.25, length], [0, length]] : Array.from({ length: 5 }, (_, i): [number, number][] => {
    const r = thick * 0.92 - i * 0.12;
    return [[r, rib(i)], [r, rib(i + 1) - 0.85], [r - 0.55, rib(i + 1) - 0.7], [r - 0.55, rib(i + 1)]];
  }).flat();
  // At a fitted scale 14 sides per turn retain the curve within one
  // millimetre. Keep the points at the sleeve and plug and all the bends.
  if (lay?.plug && wire.coil) {
    const { from, to, per, step } = wire.coil;
    wire.points = wire.points.filter((_, i) => i <= from || i >= to || (i - from) % 2 === 0);
    wire.coil = { from, to: from + (to - from) / 2, per: per / 2, step: 2 * step };
  }
  const section = (w: number, h: number, z: number) => atDepth(roundRect(w, h, 1.1, 2), z);
  const moulding = skin([
    ...(length < 5 ? [] : [section(6.4, 5.4, -neck), section(6.4, 5.4, -grip)]),
    section(12, 7.2, -grip), section(15.4, 8.2, 4 - grip), section(15.4, 8.2, 0),
  ]);
  const ribs = length < 5 ? turned(colour, [
    [3.4, 0], [3.4, 1.8], [2.65, 2], [2.65, 3.1], [3.5, 3.2], [3.5, 5],
    [2.65, 5.1], [2.65, 6.2], [3.6, 6.4], [3.6, 8],
  ], place(0, 0, -neck, 90), { only: "mesh", weight: 0 }, 10, 8) : null;
  return [
    turned(colour, lay?.plug && length > 5 ? [[3.5, 0], [3.5, 3], [2.85, 3.4], [2.85, length]] : profile,
      place(x, y, z, -90), { weight: 0.4, plain: true }, lay?.plug ? 7 : 9, 8),
    cable(colour, wire, thick),
    ...trailing(moveAll(end, [
      solid(colour, moulding, place(), { weight: 0.6, plain: true, line: skin([section(6.4, 5.4, -neck), section(15.4, 8.2, -grip), section(15.4, 8.2, 0)]) }),
      ...(ribs ? [lay?.plug ? turned(colour, [[3.2, 0], [3.2, 8]], place(0, 0, -neck, 90), { only: "mesh", weight: 0 }, 8, 8) : ribs] : []),
      ...plugA(place(), { tongue: "plastic-black" }).map((piece): Piece => lay?.plug && piece.is !== "lit" ? { ...piece, only: "mesh" } : piece),
    ])),
  ];
}

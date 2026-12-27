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
  const profile = Array.from({ length: 5 }, (_, i): [number, number][] => {
    const r = thick * 0.92 - i * 0.12;
    return [[r, rib(i)], [r, rib(i + 1) - 0.85], [r - 0.55, rib(i + 1) - 0.7], [r - 0.55, rib(i + 1)]];
  }).flat();
  const section = (w: number, h: number, z: number) => atDepth(roundRect(w, h, 1.1, 2), z);
  const moulding = skin([
    section(6.4, 5.4, -neck), section(6.4, 5.4, -grip),
    section(12, 7.2, -grip), section(15.4, 8.2, 4 - grip), section(15.4, 8.2, 0),
  ]);
  return [
    turned(colour, profile, place(x, y, z, -90), { weight: 0.4, plain: true }, 9, 8),
    cable(colour, wire, thick),
    ...trailing(moveAll(end, [
      solid(colour, moulding, place(), { weight: 0.6, plain: true, line: skin([section(6.4, 5.4, -neck), section(15.4, 8.2, -grip), section(15.4, 8.2, 0)]) }),
      ...plugA(place(), { tongue: "plastic-black" }).map((piece): Piece => lay?.plug && piece.is !== "lit" ? { ...piece, only: "mesh" } : piece),
    ])),
  ];
}

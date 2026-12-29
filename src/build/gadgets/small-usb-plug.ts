// The cable ends used by the PlayStation and Steam controllers.
import type { Matrix4 } from "three";
import type { Material } from "../kit.ts";
import { bar, facing, inset, type Piece, place, type Point, roundRect, sheet, solid, trailing } from "../solid.ts";
import { tub } from "./usb-parts.ts";

interface PlugOptions {
  outer?: Point[];
  wall?: number;
  lip?: number;
  sleeve?: [number, number];
  reliefRadius?: number;
  tongue?: { mat: Material; height: number; centre: number; depth: number };
  contacts?: { mat: Material; height: number; length: number; centre: number };
  hideNose?: boolean;
}

const detail = { weight: 0, only: "mesh" } as const;

export function small(at: Matrix4, micro: boolean, options: PlugOptions = {}): Piece[] {
  const outer: Point[] = options.outer ?? (micro
    ? [[-3.4, 0.9], [-3.4, -0.45], [-2.9, -0.9], [2.9, -0.9], [3.4, -0.45], [3.4, 0.9]]
    : [[-3.75, 1.4], [-3.75, -0.6], [-2.6, -1.4], [2.6, -1.4], [3.75, -0.6], [3.75, 1.4]]);
  const inner = inset(outer, options.wall ?? 0.25);
  const nose = micro ? 6 : 8;
  const [width, height] = options.sleeve ?? [11.6, 6.2];
  const tongue = options.tongue ?? { mat: "plastic-char", height: 0.65, centre: -0.26, depth: nose - 0.5 };
  const contacts = options.contacts ?? { mat: "pad-gold", height: 0.08, length: 3.5, centre: nose - 2.3 };
  const plug = [
    solid("steel", tub(outer, inner, nose, nose - 0.5, 0, options.lip), at, { weight: 0.55, plain: true }),
    sheet("hole", inner, at.clone().multiply(place(0, 0, nose)), { only: "drawing", weight: 0 }),
    sheet("hole", inner, at.clone().multiply(place(0, 0, 0.6)), detail),
    bar(tongue.mat, 5, tongue.height, tongue.depth, options.lip ?? 0, at.clone().multiply(place(0, tongue.centre, nose / 2)), detail, 1),
    ...[-2, -1, 0, 1, 2].map(x => sheet(contacts.mat, roundRect(0.4, contacts.length, 0.1, 1),
      at.clone().multiply(facing.top(x, contacts.height, contacts.centre)), detail)),
  ];
  return [
    bar("plastic-black", width, height, 16, 1.3, at.clone().multiply(place(0, 0, -8)), { weight: 0.65, plain: true }, 1),
    bar("rubber", 5.6, 4.6, 8, options.reliefRadius ?? 1, at.clone().multiply(place(0, 0, -20)), { weight: 0.45, plain: true }, 1),
    ...(options.hideNose ? trailing(plug) : plug),
  ];
}

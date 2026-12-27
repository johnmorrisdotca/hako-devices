// Wii extension connector. The plug's shoulder is at z=0 with the metal nose towards +Z.
// The insertion, keyway and latch travel are estimated from the connector and foot views.
import { Vector3 } from "three";
import { WIRES } from "../../moving.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import {
  atDepth,
  bar,
  cable,
  facing,
  type Piece,
  place,
  type Point,
  pushed,
  roundRect,
  sheet,
  skin,
  solid,
  trailing,
  turned,
} from "../solid.ts";
import { layWire } from "../wire.ts";
import { facingOut } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { tub } from "./usb-parts.ts";

const fine = { only: "mesh", weight: 0 } as const;
const white = "console-white";
const nose: Point[] = [
  [-6.8, -4.7],
  [6.8, -4.7],
  [6.8, 4.7],
  [2.6, 4.7],
  [2.6, 2.8],
  [-2.6, 2.8],
  [-2.6, 4.7],
  [-6.8, 4.7],
];
const bore: Point[] = [
  [-6.15, -4.1],
  [6.15, -4.1],
  [6.15, 4.1],
  [3.2, 4.1],
  [3.2, 2.2],
  [-3.2, 2.2],
  [-3.2, 4.1],
  [-6.15, 4.1],
];
const contacts = (z: number): Piece[] =>
  [-1, 1].flatMap((s) => [-3.7, 0, 3.7].map((x) => bar("gold", 1.1, 0.46, 3.8, 0, place(x, s * 1.25, z), fine)));

export function extensionSocket(): Piece[] {
  const panel = roundRect(30, 14, 2.2, 3);
  const gap = roundRect(14.8, 10.4, 0.6, 2);
  const catches = [-11.7, 11.7].map((x) => roundRect(3.6, 5.4, 0.65, 2).map(([u, v]): Point => [x + u, v]));
  return [
    solid(white, layer(panel, -0.25, 0.35, [gap, ...catches]), place(), { plain: true, weight: 0.6 }),
    sheet("hole", gap, place(0, 0, 0.05), fine),
    sheet("hole", gap, place(), { only: "drawing", weight: 0.45 }),
    ...catches.map((shape) => sheet("hole", shape, place(0, 0, 0.05), fine)),
    bar("plastic-char", 12, 1.55, 2.9, 0.12, place(0, 0, -1.3), fine, 1),
    ...contacts(-1.6),
  ];
}

function plug(seated: boolean): Piece[] {
  const seg = seated ? 2 : 3;
  const cuff = roundRect(20, 13, 2.3, seg);
  return [
    solid(
      white,
      skin([atDepth(roundRect(13, 9, 2, seg), -32), atDepth(cuff, -25), atDepth(cuff, -0.5), atDepth(roundRect(19, 12, 2, seg), 0)], 53),
      place(),
      { plain: true, weight: 0.65 },
    ),
    ...(seated
      ? []
      : [
          solid("steel", tub(nose, bore, 8, 7.8), place(), { line: skin([atDepth(nose, 0), atDepth(nose, 8)]), weight: 0.5, plain: true }),
          sheet("hole", bore, place(0, 0, 0.4), fine),
          sheet("hole", bore, place(0, 0, 8), { only: "drawing", weight: 0.3 }),
          ...contacts(3.7),
        ]),
    ...[-1, 1].flatMap((s) => {
      const side = (s > 0 ? facing.right : facing.left)(s * 10, 0, -12);
      const press = { names: [s > 0 ? "release-right" : "release-left"], travel: 0.8 };
      return [
        pushed("plastic-white", roundRect(13, 8.4, 1.8, seated ? 1 : 2), 1.7, 0.55, side, { press, plain: true, weight: 0.55 }, 1),
        { ...facingOut(bar("steel", 1.4, 3.4, 6.6, seated ? 0 : 0.15, place(s * 11.5, 0, 2.9), fine, 1), side), press },
        { ...facingOut(bar("steel", 1.7, 3.3, 1.4, seated ? 0 : 0.2, place(s * 11.2, 0, 6.2), fine, 1), side), press },
      ];
    }),
    turned(
      white,
      [
        [2, -3],
        [3.5, -2.4],
        [3.6, 1],
      ],
      place(0, 0, -31, 90),
      fine,
      14,
    ),
  ];
}

// The cord starts at the end of the strain relief. The entire plug is part of the trail.
export function extension(key: string, from: Vec3, lay?: Lay): Piece[] {
  const run = WIRES[key];
  const at = lay?.plug ?? place(58, 7, 102, 0, -145, 0);
  const nose = new Vector3(0, 0, 1).transformDirection(at);
  const to = new Vector3(0, 0, -34).applyMatrix4(at).toArray() as Vec3;
  const wire = layWire({ ...run, from, out: [0, 1], to, into: [nose.x, nose.z], coil: lay?.coil ?? [-65, 95] });
  return [cable(white, wire, run.thick), ...trailing(plug(!!lay?.plug).map((p) => ({ ...p, at: at.clone().multiply(p.at) })))];
}

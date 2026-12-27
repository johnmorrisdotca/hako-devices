import { Vector3 } from "three";
import { EARLY_WIRES } from "../../early-computers-moving.ts";
import type { Lay } from "../placing.ts";
import {
  bar,
  cable,
  circle,
  dots,
  type Gadget,
  moveAll,
  type Piece,
  type Point,
  place,
  pushed,
  roundRect,
  sheet,
  solid,
  trailing,
  turned,
} from "../solid.ts";
import { layWire } from "../wire.ts";
import { tub } from "./usb-parts.ts";

type Frame = ReturnType<typeof place>;
const detail = { only: "mesh", weight: 0 } as const;
const pin = (at: Frame, x: number, y: number, z: number) => at.clone().multiply(place(x, y, z));

// The bevelled end of the IEC pair faces up on the chassis.
const inlet: Point[] = [
  [-12, -8],
  [12, -8],
  [12, 4],
  [8, 8],
  [-8, 8],
  [-12, 4],
];
const blades = [
  [-7, -2.5],
  [7, -2.5],
  [0, 4.2],
] as const;
export function powerSocket(at: Frame, outlet: boolean): Piece[] {
  return [
    pushed("plastic-char", roundRect(39, 26, 11, 2), 2, 0, at, { weight: 0.6 }),
    sheet("hole", inlet, pin(at, 0, 0, 2), { weight: 0.35 }),
    ...blades.map(([x, y]) => sheet(outlet ? "tray" : "steel", roundRect(1.8, 4.6, 0, 1), pin(at, x, y, 2.1), { weight: 0.2 })),
  ];
}

export function powerEnd(at: Frame, outlet: boolean): Piece[] {
  const body = outlet ? roundRect(29, 20, 4, 2) : inlet;
  return moveAll(at, [
    pushed("rubber", body, 16, 0.7, place(0, 0, -16), { weight: 0.55 }, 1),
    bar("plastic-char", 29, 20, 22, 2, place(0, 0, -27), { weight: 0.55 }, 1),
    turned(
      "rubber",
      [
        [8, 0],
        [7, 3],
        [6, 5],
        [5, 10],
        [4.6, 16],
      ],
      place(0, 0, -38, -90),
      { weight: 0.45 },
      10,
      8,
    ),
    ...(outlet
      ? [
          solid(
            "rubber",
            tub(
              inlet,
              [
                [-10.8, -6.8],
                [10.8, -6.8],
                [10.8, 3.6],
                [7.6, 6.8],
                [-7.6, 6.8],
                [-10.8, 3.6],
              ],
              12,
              11,
            ),
            place(),
            { plain: true },
          ),
          ...blades.map(([x, y]) => bar("steel", 1.6, 4.2, 10, 0, place(x, y, 5.5), detail)),
        ]
      : blades.map(([x, y]) => sheet("hole", roundRect(2.7, 5.4, 0.25, 1), place(x, y, 0), { weight: 0.3 }))),
  ]);
}

function wallEnd(at: Frame): Piece[] {
  return moveAll(at, [
    bar("rubber", 29, 24, 33, 3, place(0, 0, -16.5), { weight: 0.8 }, 1),
    turned(
      "rubber",
      [
        [7, 0],
        [7, 4],
        [5, 6],
        [4.8, 12],
      ],
      place(0, 0, -33, -90),
      { weight: 0.5 },
      10,
      8,
    ),
    ...[-6.35, 6.35].map((x) => bar("steel", 1.6, 6.35, 16, 0.4, place(x, 4, 8), { weight: 0.5 }, 1)),
    turned(
      "steel",
      [
        [2.35, 0],
        [2.35, 17],
        [1.9, 18],
      ],
      place(0, -8, 0, 90),
      { weight: 0.5 },
      10,
      8,
    ),
  ]);
}

export function ibmPower(lay?: Lay): Gadget {
  const run = EARLY_WIRES["ibm-5150-power-cord"];
  const end = lay?.plug ?? place(-118, 12, 94, 0, -35);
  const wall = lay ? place(127, 12, -151, 0, 85) : place(111, 12, 92, 0, 30);
  const point = (at: Frame, z: number) => new Vector3(0, 0, z).applyMatrix4(at).toArray();
  const direction = (at: Frame, sign: number) => new Vector3(0, 0, sign).transformDirection(at);
  const out = direction(wall, -1);
  const inside = direction(end, 1);
  return {
    frameWire: !lay,
    pieces: [
      ...trailing(powerEnd(end, false)),
      ...trailing(wallEnd(wall)),
      cable(
        "wire-black",
        layWire({
          ...run,
          from: point(wall, -45),
          out: [out.x, out.z],
          to: point(end, -54),
          into: [inside.x, inside.z],
          coil: lay?.coil ?? [0, -35],
          radius: 87,
        }),
        run.thick,
      ),
    ],
  };
}

const dinPins: Point[] = [
  [-4, 0],
  [-2.83, -2.83],
  [0, -4],
  [2.83, -2.83],
  [4, 0],
];
export function dinSocket(at: Frame): Piece[] {
  return [
    sheet("hole", circle(8, 16), at, { weight: 0.4 }),
    sheet("plastic-char", circle(5.6, 16), pin(at, 0, 0, 0.12), { weight: 0 }),
    dots("hole", 0.8, [dinPins], pin(at, 0, 0, 0.2), { seg: 6 }),
    sheet("hole", roundRect(2.5, 1.6, 0, 1), pin(at, 0, 5, 0.2), detail),
  ];
}

export function dinPlug(at: Frame): Piece[] {
  return moveAll(at, [
    turned(
      "rubber",
      [
        [2.7, 0],
        [3.4, 5],
        [5, 17],
        [7, 18],
      ],
      place(0, 0, -50, 90),
      { weight: 0.5 },
      10,
      8,
    ),
    turned(
      "brushed-silver",
      [
        [7, 0],
        [7, 3],
        [7.6, 4],
        [7.6, 30],
        [6.6, 31],
        [6.6, 32],
      ],
      place(0, 0, -32, 90),
      { weight: 0.6 },
      12,
      8,
    ),
    solid("steel", tub(circle(6.6, 16), circle(6, 16), 13, 12.5), place(), { plain: true, weight: 0.45 }),
    sheet("plastic-char", circle(5.6, 14), place(0, 0, 1), detail),
    ...dinPins.map(([x, y]) => bar("steel", 1, 1, 10, 0, place(x, y, 6), detail)),
    bar("steel", 2, 1.2, 10, 0, place(0, 5.5, 5), detail),
  ]);
}

const socket: Point[] = [
  [-8.3, 4.2],
  [8.3, 4.2],
  [7, -4.2],
  [-7, -4.2],
];
const pins: Point[][] = [[-2, -1, 0, 1, 2].map((i) => [i * 2.77, 1.42]), [-1.5, -0.5, 0.5, 1.5].map((i) => [i * 2.77, -1.42])];
export function videoEnd(at: Frame, plug: boolean): Piece[] {
  const front = pin(at, 0, 0, plug ? 6 : 0);
  return [
    ...(plug
      ? [
          bar("plastic-char", 32, 16, 29, 2, pin(at, 0, 0, -14.5), { weight: 0.6 }, 1),
          bar("rubber", 9, 9, 14, 2, pin(at, 0, 0, -36), { weight: 0.3 }, 1),
          pushed("steel", socket, 6, 0, at, { weight: 0.4 }),
        ]
      : [bar("steel", 31, 12, 1, 0, pin(at, 0, 0, -0.5), { weight: 0.5 })]),
    sheet("hole", socket, front, { weight: 0.45 }),
    dots(plug ? "steel" : "putty", 0.6, pins, pin(front, 0, 0, 0.1), { seg: 6 }),
    ...[-12.5, 12.5].map((x) => sheet(plug ? "steel" : "hole", circle(2.2, 8), pin(at, x, 0, 0.3), { weight: 0.3 })),
  ];
}

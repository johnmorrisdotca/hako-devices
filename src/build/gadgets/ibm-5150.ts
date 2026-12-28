// 5150-824, August 1981. Two full-height 160 KB TM-100 drives.
// The black supply and two rear cover screws identify the early chassis.
import { driveCentres, driveFace, driveHeight, supply, videoSlot } from "../../early-computers-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import {
  across,
  bar,
  circle,
  dots,
  facing,
  moveAll,
  type Piece,
  type Point,
  place,
  roundRect,
  sheet,
  skin,
  solid,
  turned,
} from "../solid.ts";
import { dinSocket, powerSocket, videoEnd } from "./ibm-leads.ts";
import { seam, slats } from "./parts.ts";
import { eased } from "./pocket-parts.ts";
import { dSub } from "./usb-parts.ts";

const detail = { weight: 0, only: "mesh" } as const;
const back = (x: number, y: number, lift = 0) => facing.back(x, y, -203 - lift);
const shell = "key-chalk";

// The light cover wraps the top and sides. The front is a separate
// moulding with a deep, splayed opening above the narrow black pan.
function casework(): Piece[] {
  const face = roundRect(500, 132, 8, 3);
  const opening = roundRect(319, 97, 3, 2).map(([x, y]): Point => [x + 65, y]);
  const profile = filleted(
    [
      [-203, 12, 2],
      [179, 12, 1],
      [179, 142, 2],
      [-203, 142, 4],
    ],
    2,
  );
  const edge = profile.map(([z, y]): Point => [z, Math.min(138, y)]);
  return [
    bar("case-matte", 440, 10, 382, 1, place(0, 10, -10), { weight: 0.7 }, 1),
    ...[-195, 195].flatMap((x) => [-166, 153].map((z) => bar("rubber", 32, 6, 24, 2, place(x, 3, z), { weight: 0.45 }, 1))),
    solid(shell, skin([across(edge, -250), across(profile, -246), across(profile, 246), across(edge, 250)], 30), place(), {
      weight: 1.5,
      crease: 48,
    }),
    solid(shell, eased(face, 0, 26, { front: 4, back: 1, holes: [opening], steps: 2 }), place(0, 76, 179), { weight: 1.4, crease: 55 }),
    sheet("putty-shade", roundRect(318, 96, 2, 1), facing.front(65, 76, 179), { weight: 0.6 }),
    slats("hole", 17, 7.4, 2.7, 35, 0, facing.front(-165, 43, 205), { weight: 0.24 }),
    ...[-1, 1].map((s) =>
      seam(
        [
          [0, 12],
          [0, 137],
        ],
        0.8,
        (s < 0 ? facing.left : facing.right)(s * 250, 0, 179),
        { weight: 0.35 },
      ),
    ),
    seam(
      [
        [-244, 0],
        [244, 0],
      ],
      0.9,
      facing.top(0, 142, 179),
      { weight: 0.4 },
    ),
    sheet("case-matte", roundRect(493, 125, 5, 2), back(0, 76), { weight: 0.8 }),
    ...[-238, 238].map((x) => sheet("steel", circle(4.2, 10), back(x, 28, 0.1), { weight: 0.35 })),
  ];
}

function powerSwitch(): Piece[] {
  const at = facing.right(250, 68, -162);
  const handle = place(249, 68, -162, 0, 90, 90);
  return [
    sheet("hole", roundRect(47, 37, 2, 1), at, { weight: 0.5 }),
    bar("plastic-char", 40, 30, 2, 0, at.clone().multiply(place(0, 0, 1.2)), { weight: 0.4 }),
    bar(
      "button-scarlet",
      26,
      15,
      5,
      1,
      handle.clone().multiply(place(0, 0, 3.5, 0, -12)),
      { weight: 0.6, press: { names: ["power"], travel: 5, rock: 24 } },
      1,
    ),
  ];
}

function backPanel(): Piece[] {
  const slots = [-99, -124, -149, -174, -199];
  const fan = back(53, 77, 0.18);
  const slot = (x: number, y: number) => back(x, y, 0.3).multiply(place(0, 0, 0, 0, 0, 90));
  const fanBars = Array.from({ length: 11 }, (_, i) => {
    const y = (i - 5) * 7;
    return sheet("plastic-grey", roundRect(2 * Math.sqrt(39 ** 2 - y * y), 2.1, 0, 1), back(53, 77 + y, 0.4), {
      weight: 0.3,
      group: "fan",
    });
  });
  return [
    sheet("hole", circle(40, 24), fan, { weight: 0.6 }),
    ...fanBars,
    sheet("plastic-char", roundRect(112, 39, 19, 3), back(142, 42, 0.1), { weight: 0.45 }),
    ...powerSocket(back(supply[0], supply[1], 0.2), true),
    ...powerSocket(back(116, 42, 0.2), false),
    sheet("hole", roundRect(47, 21, 9, 2), back(-54, 32, 0.1), { weight: 0.4 }),
    ...[-42, -66].flatMap((x) => dinSocket(back(x, 32, 0.25))),
    sheet("hole", circle(11, 16), back(-65, 67, 0.12), { weight: 0.4 }),
    sheet("hole", roundRect(136, 96, 6, 2), back(-149, 76, 0.1), { weight: 0.7 }),
    ...slots.map((x) => sheet("plastic-grey", roundRect(12, 91, 0, 1), back(x, 76, 0.2), { weight: 0.35 })),
    // Diskette controller, serial port and monochrome card with its
    // parallel socket under the nine-pin video output.
    ...dSub(slot(-99, 75), false).map((p) => (p.is === "dots" ? { ...p, seg: 5 } : p)),
    ...dSub(slot(-124, 75), false).map((p) => (p.is === "dots" ? { ...p, mat: "steel" as const, seg: 5 } : p)),
    ...dSub(slot(-149, 54), false).map((p) => (p.is === "dots" ? { ...p, seg: 5 } : p)),
    ...videoEnd(slot(videoSlot[0], videoSlot[1]), false),
    ...[
      [-12, 115],
      [-12, 13],
      [202, 13],
      [202, 115],
    ].map(([x, y]) => sheet("alu-dark", circle(3.2, 8), back(x, y, 0.25), detail)),
  ];
}

function drive(x: number): Piece[] {
  const at = (y: number, z = 0) => facing.front(x, driveHeight + y, driveFace + z);
  const mouth = roundRect(140, 8, 0.8, 1);
  const pocket = roundRect(40, 24, 1, 1);
  const face = roundRect(149.1, 85.85, 1.6, 2);
  const aperture = mouth.map(([u, v]): Point => [u, v + 1]);
  const notch = pocket.map(([u, v]): Point => [u, v - 18]);
  const hub = (y: number) => place(x, driveHeight + y, driveFace - 72);
  return [
    solid("case-matte", eased(face, -7, 0, { front: 0.7, holes: [aperture, notch], steps: 1 }), at(0), { weight: 0.8, plain: true }),
    sheet("hole", mouth, at(1, -2), { only: "drawing", weight: 0.45 }),
    sheet("hole", pocket, at(-18, -6.8), { weight: 0.4 }),
    bar("hole", 143, 6, 7, 0, at(1, -10), detail),
    // Stop, guide rails and the two faces of the clamp. The jacket
    // slides between the rails. Only the central opening meets the hub.
    ...[-1, 1].flatMap((s) => [
      bar("plastic-char", 3, 4, 132, 0, place(x + s * 68.7, driveHeight, driveFace - 73), detail),
      bar("alu-dark", 6, 1, 132, 0, place(x + s * 65, driveHeight - 1.9, driveFace - 73), detail),
    ]),
    bar("plastic-char", 136, 5, 2, 0, at(0, -140), detail),
    turned(
      "steel",
      [
        [19, 0],
        [19, 3],
        [13.8, 3],
        [13.8, 5],
      ],
      hub(-4.2),
      detail,
      16,
      8,
    ),
    turned(
      "tray",
      [
        [18, 0],
        [18, 3],
        [14, 5],
      ],
      hub(1.2),
      detail,
      16,
      8,
    ),
    dots("led-ruby", 2.35, [[[-41, -23]]], at(0, 0.2), { seg: 12 }),
    ...[-26, 26].map((u) => sheet("steel", roundRect(4, 2.6, 0, 1), place(x + u, driveHeight + 1, driveFace - 3), detail)),
  ];
}

export function ibm5150(_lay?: Lay, state?: DeviceState): Doored {
  const doors = driveCentres.map((x, i) =>
    doorOf("ibm-5150", i ? "lever-b" : "lever-a", state, {
      pieces: moveAll(place(x, driveHeight + 29, driveFace + 1), [
        bar("plastic-black", 38, 36, 6, 1, place(0, -17, 2), { weight: 0.6 }, 1),
        bar("matt-black", 38, 12, 3, 0.8, place(0, -29, 6), { weight: 0.5 }, 1),
        seam(
          [
            [-18, 0],
            [18, 0],
          ],
          0.6,
          facing.front(0, -21, 5),
          { weight: 0.3 },
        ),
      ]),
    }),
  );
  return { pieces: [...casework(), ...powerSwitch(), ...backPanel(), ...driveCentres.flatMap(drive)], doors };
}

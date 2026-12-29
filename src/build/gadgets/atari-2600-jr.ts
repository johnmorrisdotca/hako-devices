// The low 1986 case of the Atari 2600, with its brushed strip, its rainbow line and its ribbed ends. The outline and the
// places of switches and sockets follow front, back and top views. No size is published for it in a source that was read:
// the width is solved from the photographs against the cartridge, and the other sizes from the width, so all are estimates.
import { facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, across } from "../solid.ts";
import { letter } from "./controllers.ts";
import { pinJack } from "./parts.ts";
import { tub } from "./usb-parts.ts";

const slant = 20.7;
/** The height of the sloping front at a depth. */
const fall = (z: number) => 46 - ((z + 5) * 34) / 90;
const onSlope = (x: number, z: number, lift = 0) => facing.top(x, fall(z) + lift, z).multiply(place(0, 0, 0, slant));
const onTop = (x: number, z: number, lift = 0) => facing.top(x, 46 + lift, z);
const back = (x: number, y: number, out = 0) => facing.back(x, y, -85 - out);
/** The vented slope above the sockets. */
const onVent = (x: number, out = 0) => facing.back(x, 37 + out * 0.6, -70 - out * 0.8).multiply(place(0, 0, 0, -39));

function body(): Piece {
  // [z, y] round the side of the case; the four points after the front slope are the mouth's place in the top
  const side = (floor: number, by: number): Point[] => [
    [-85 + by, 2], [-83, by], [80, by], [85 - by, 4], [85 - by, 12 - by], [-5, 46 - by],
    [-8, 46 - by], [-10, floor - by], [-42, floor - by], [-44, 46 - by],
    [-60, 46 - by], [-75 + by, 30 - by], [-85 + by, 25 - by],
  ];
  const rows: [number, number, number][] = [[-137, 46, 1.4], [-135.6, 46, 0], [-50.3, 46, 0], [-50, 33, 0], [50, 33, 0], [50.3, 46, 0], [135.6, 46, 0], [137, 46, 1.4]];
  return solid("atari-black", skin(rows.map(([x, floor, by]) => across(side(floor, by), x)), 30), place(), { weight: 1.5, crease: 30 });
}

/** A broad paddle of a switch in its recess, ridged across, that goes down when it is worked. */
function paddle(name: string, x: number): Piece[] {
  const press = { names: [name], travel: 1.8 };
  return [
    sheet("hole", roundRect(27, 30, 2, 2), onTop(x, -27, 0.05), { weight: 0.5 }),
    pushed("atari-smooth", roundRect(23, 25, 2, 3), 3.4, 1, onTop(x, -27, 0.1), { weight: 0.6, press }, 2),
    ...[-7, -2.5, 2, 6.5].map((v) => pushed("console-slate", roundRect(21, 1.6, 0.7, 1), 0.9, 0.3, onTop(x, -27, 3.4).multiply(place(0, v, 0)), { weight: 0, only: "mesh", press }, 1)),
  ];
}

export function atari2600Jr(): Gadget {
  const say = (mat: "console-blue" | "rainbow-red" | "console-white", text: string, x: number, z: number, high = 3.6, lift = 0.35) =>
    letter(mat, text, high, high * 0.2, onSlope(x, z, lift), { step: high * 0.9, only: "mesh" });
  // the rainbow line, from the left end to the bar that carries the model's number
  const line: readonly (readonly ["rainbow-orange" | "rainbow-yellow" | "rainbow-green" | "rainbow-sky" | "rainbow-blue", number, number])[] = [
    ["rainbow-orange", -131, -80], ["rainbow-yellow", -80, -36], ["rainbow-green", -36, 8], ["rainbow-sky", 8, 56], ["rainbow-blue", 56, 128],
  ];
  const printed = (text: string, x: number, z: number, high = 2.8) => letter("console-slate", text, high, high * 0.2, onTop(x, z, 0.15), { step: high * 0.9, only: "mesh" });
  const socket = (x: number) => {
    const rim = roundRect(22, 12.5, 2.4, 3).map(([u, v]): Point => [u * (0.94 + v * 0.01), v]);
    return [
      pushed("atari-smooth", rim, 1.4, 0.4, back(x, 12, -0.3), { weight: 0.6 }, 1),
      solid("hole", tub(rim.map(([u, v]): Point => [u * 0.86, v * 0.8]), rim.map(([u, v]): Point => [u * 0.8, v * 0.72]), 1.2, 1.2), back(x, 12, 0.1), { weight: 0.4, plain: true }),
      ...[-6, -3, 0, 3, 6].map((u) => stud("console-mist", 0.7, 1.6, 0.2, back(x + u, 14, 0.2), { weight: 0, only: "mesh" }, 8)),
      ...[-4.5, -1.5, 1.5, 4.5].map((u) => stud("console-mist", 0.7, 1.6, 0.2, back(x + u, 10.4, 0.2), { weight: 0, only: "mesh" }, 8)),
    ];
  };
  const slider = (name: string, x: number) => [
    sheet("hole", roundRect(13, 6.4, 1, 1), back(x, 12, 0.06), { weight: 0.4 }),
    pushed("atari-smooth", roundRect(5.4, 4.6, 0.6, 1), 4.6, 0.5, back(x - 2.6, 12, -0.4), { weight: 0.5, press: { names: [name], travel: 1 } }, 1),
  ];
  return {
    pieces: [
      body(),
      // the ribbed ends
      ...[-1, 1].flatMap((s) => Array.from({ length: 8 }, (_, i) => {
        const z = -58 + i * 9;
        const rib: Point[] = [[z, 3], [z + 4.6, 3], [z + 4.6, Math.min(45.4, fall(z + 4.6) - 0.6)], [z, Math.min(45.4, fall(z) - 0.6)]];
        return solid("atari-smooth", skin([across(rib, s * 136.6), across(rib, s * 140)], 20), place(), { weight: 0.45, crease: 20 });
      })),
      // the mouth: its contacts and the two guides at the bottom of the well
      sheet("console-slate", roundRect(106, 40, 2, 2), onTop(0, -26, 0.06), { holes: [roundRect(98, 34, 1.5, 2)], weight: 0.5 }),
      sheet("console-night", roundRect(96, 30, 2, 2), facing.top(0, 33.05, -26), { weight: 0.5 }),
      sheet("hole", roundRect(68, 8, 1, 1), facing.top(0, 33.12, -26), { weight: 0.4 }),
      ...Array.from({ length: 12 }, (_, i) => sheet("console-gold", roundRect(1.8, 4.4, 0.2, 1), facing.top(-27.5 + i * 5, 33.2, -26), { weight: 0, only: "mesh" })),
      ...[-41, 41].map((x) => stud("console-slate", 2.6, 8, 1, facing.top(x, 33, -26), { weight: 0.3 }, 14)),
      // the switches, two each side of the mouth
      ...paddle("power", -108),
      ...paddle("colour", -73),
      ...paddle("select", 73),
      ...paddle("reset", 108),
      ...[73, 108].flatMap((x) => [
        pushed("atari-smooth", roundRect(24, 7.4, 1, 1), 1.4, 0.4, onTop(x, -8.6, -0.3), { weight: 0.5 }, 1),
        { ...letter("console-stone", "PUSH", 3.6, 0.7, onTop(x, -8.6, 1.15), { step: 3.6 }), only: "mesh" as const },
      ]),
      // the brushed strip across the slope, its corner cut at the right, and what is printed on it
      sheet("brushed-silver", [[-137, -17], [132, -17], [137, -10], [137, 17], [-137, 17]], onSlope(0, 14, 0.12), { weight: 0.8 }),
      ...line.map(([mat, x0, x1]) => sheet(mat, [[x0, -3.2], [x1, -3.2], [x1, 3.2], [x0, 3.2]], onSlope(0, 22, 0.24), { weight: 0 })),
      sheet("console-blue", roundRect(36, 7.6, 0.4, 1), onSlope(112, 26.6, 0.3), { weight: 0.3 }),
      say("console-white", "2600", 112, 26.6, 5.4, 0.45),
      say("rainbow-red", "POWER", -119, 6.5, 3),
      say("console-blue", "ON", -102, 4, 3),
      say("console-blue", "OFF", -102, 10.5, 3),
      say("console-blue", "TV TYPE", -78, 7, 3),
      say("console-blue", "COLOR", -57, 4, 3),
      say("console-blue", "B/W", -57, 10.5, 3),
      say("console-blue", "SELECT", 73, 11, 3),
      say("console-blue", "RESET", 108, 11, 3),
      sheet("hole", roundRect(6, 2.6, 0.5, 1), onSlope(-112, 22, 0.34), { weight: 0.2 }),
      // the names of what is on the back, moulded along the top
      printed("CHANNEL 2/3", -108, -51), printed("LEFT CONTROLLER", -70, -55), printed("DIFFICULTY", -36, -51), printed("POWER", 0, -51),
      printed("DIFFICULTY", 50, -51), printed("RIGHT CONTROLLER", 88, -55),
      // the row of vents
      ...Array.from({ length: 30 }, (_, i) => {
        const x = -116 + i * 8;
        return [
          sheet("hole", [[-2.6, -8], [1.4, -8], [2.6, 8], [-1.4, 8]], onVent(x, 0.1), { weight: 0.3 }),
          sheet("console-mist", [[-2.2, -7.4], [-0.6, -7.4], [0.6, 2], [-1, 2]], onVent(x, 0.18), { weight: 0, only: "mesh" }),
        ];
      }).flat(),
      // the sockets and switches of the back
      ...pinJack("brushed-silver", 4.6, 3, back(112, 12, 0)),
      ...socket(82),
      ...slider("right-difficulty", 50),
      ...pinJack("console-disc", 3.4, 2, back(0, 12, 0)),
      ...slider("left-difficulty", -36),
      ...socket(-72),
      ...slider("channel", -108),
      sheet("hole", roundRect(270, 0.8, 0.3, 1), back(0, 23, 0.06), { weight: 0.3 }),
      ...[-112, 112].flatMap((x) => [-62, 62].map((z) => stud("rubber", 6, 1, 0.4, facing.bottom(x, 0.6, z), { weight: 0.3 }, 16))),
    ],
  };
}

// The slim PlayStation 3 and the one after it: a thin shell arched from front to back, its two flat ends leaning in, over
// a narrower base. The shapes follow photographs from the front and back corners, scaled to the published sizes; the
// heights of the arch, the notch and the places of keys and sockets are measured by eye and are estimates.
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { across, circle, facing, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, surface, turned } from "../solid.ts";
import { hdmiSocket, mainsSocket, netSocket, usbSocket } from "./parts.ts";

interface Arch {
  /** Half the depth; the height of the top at the middle and at the two edges; the underside at the edges and how far it hangs below that at the middle; how far the ends lean in. */
  deep: number;
  high: number;
  brim: number;
  under: number;
  sag: number;
  lean: number;
}

const top = (a: Arch, z: number) => a.high - (a.high - a.brim) * (z / a.deep) ** 2;
const bottom = (a: Arch, z: number) => a.under - a.sag * (1 - (z / a.deep) ** 2);

/** One section across the shell, [z, y]: its underside from the back edge to `fore` and the arch back again, never above `roof`. */
function profile(a: Arch, fore: number, roof: (z: number) => number, by = 0): Point[] {
  const [aft, end] = [-a.deep + by, fore - by];
  const low = Array.from({ length: 25 }, (_, i): Point => {
    const z = aft + ((end - aft) * i) / 24;
    return [z, bottom(a, z) + by];
  });
  const run = Array.from({ length: 49 }, (_, i): Point => {
    const z = end - ((end - aft) * i) / 48;
    return [z, Math.min(top(a, z), roof(z)) - by];
  });
  return [...low, ...run];
}

/** How far the end surface stands from the middle at a depth and a height. */
const endAt = (a: Arch, z: number, y: number) => 145 - a.lean * (1 - (y - bottom(a, z)) / (top(a, z) - bottom(a, z)));

/** The sweep of the shell from end to end, its edges crisp. Each station says where the front edge and the roof are there. */
function shell(a: Arch, mat: Material, stations: readonly (readonly [number, number, ((z: number) => number)?])[]): Piece {
  const open = () => Infinity;
  const end = (s: number, by: number): Vec3[] => profile(a, a.deep, open, by).map(([z, y]) => [s * endAt(a, z, y), y, z]);
  const between = stations.map(([x, fore, roof = open]) => across(profile(a, fore, roof), x));
  return solid(mat, skin([end(-1, 0.9), end(-0.994, 0), ...between, end(0.994, 0), end(1, 0.9)], 30, [false, false]), place(), { weight: 1.5, crease: 40 });
}

/** The narrow foot under the shell, its front slanting in. */
function base(a: Arch, aft: number, fore: number, wide: number): Piece {
  const up = Array.from({ length: 9 }, (_, i): Point => {
    const z = fore - ((fore + aft) * i) / 8;
    return [z, bottom(a, z) + 0.3];
  });
  const side: Point[] = [[-aft, 1.2], [-aft + 1, 0], [fore - 13, 0], ...up];
  const end = (s: number): Vec3[] => side.map(([z, y]) => [s * (wide - 4 * (1 - Math.min(1, y / a.under))), y, z]);
  return solid("console-coal", skin([end(-1), end(1)], 25), place(), { weight: 1.1, crease: 30 });
}

/** The two end faces, lens-shaped between the arch and the underside, closing the shell. */
const ends = (a: Arch, mat: Material): Piece[] =>
  [-1, 1].map((s) => {
    const zs = Array.from({ length: 25 }, (_, i) => s * (a.deep - 0.9 - ((a.deep - 0.9) * i) / 12));
    const row = (at: (z: number) => number): Vec3[] => zs.map((z) => [s * endAt(a, z, at(z)), at(z), z]);
    return solid(mat, surface([row((z) => bottom(a, z) + 0.9), row((z) => top(a, z) - 0.9)], 50), place(), { weight: 0.8, crease: 80 });
  });

/** A strip lying on the arch between two depths, from one place across to another. */
function strip(a: Arch, mat: Material, x0: number, x1: number, z0: number, z1: number, lift: number, weight = 0.35): Piece {
  const steps = Math.max(2, Math.ceil(Math.abs(z1 - z0) / 6));
  const along = (x: number): Vec3[] => Array.from({ length: steps + 1 }, (_, i) => {
    const z = z0 + ((z1 - z0) * i) / steps;
    return [x, top(a, z) + lift, z];
  });
  return solid(mat, surface([along(x0), along(x1)], 50), place(), { weight, crease: 80 });
}

/** A fine rib across the top: a low ridge following the arch at one depth. */
const rib = (a: Arch, x0: number, x1: number, z: number, lift: number, drawn: boolean): Piece => {
  const along = (x: number): Vec3[] => [[x, top(a, z - 0.8) + lift, z - 0.8], [x, top(a, z) + lift + 0.45, z], [x, top(a, z + 0.8) + lift, z + 0.8]];
  return solid("console-ash", surface([along(x0), along(x1)], 20), place(), { weight: drawn ? 0.25 : 0, only: drawn ? undefined : "mesh", crease: 80 });
};

export function ps3Slim(): { pieces: Piece[] } {
  const a: Arch = { deep: 145, high: 65, brim: 32, under: 20, sag: 5, lean: 10 };
  const lip = 117;
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -134 - out);
  const wall = (x: number, y: number, out = 0) => facing.front(x, y, lip + out);
  // the gloss strip along the foot of the notch, sloping down to the front edge
  const slope = (x: number, z: number, lift = 0) => facing.top(x, 27 - ((z - lip) * 5.5) / 26 + lift, z).multiply(place(0, 0, 0, 12));
  const key = (name: string, x: number, w: number) => [
    sheet("hole", roundRect(w + 2, 11, 5.5, 4), slope(x, 132, 0.1), { weight: 0.3 }),
    pushed("plastic-gloss", roundRect(w, 9, 4.5, 4), 1.8, 0.7, slope(x, 132, 0.2), { weight: 0.5, press: { names: [name], travel: 0.7 } }, 2),
    sheet("console-mist", roundRect(4.4, 1.2, 0.5, 2), slope(x, 132, 2.05), { weight: 0, press: { names: [name], travel: 0.7 } }),
  ];
  const foot: Point[] = [[lip - 1, bottom(a, lip)], [143, bottom(a, 143) + 0.2], [143, 21.5], [lip - 1, 27.2]];
  // the round left end of the notch: how far back the front edge is cut at each place across
  const round = [0, 2, 6, 12, 19, 26].map((u): [number, number] => [-30 + u, a.deep - (a.deep - lip) * Math.sqrt(1 - (1 - u / 26) ** 2)]);
  return {
    pieces: [
      shell(a, "console-night", [[-132, a.deep], [-30.3, a.deep], ...round, [128, lip], [128.3, a.deep]]),
      base(a, 134, 137, 136),
      ...ends(a, "console-coal"),
      // the parting line along the front lip
      sheet("hole", roundRect(104, 0.7, 0.3, 1), facing.front(-85, 26, a.deep + 0.06), { weight: 0.35 }),
      // the notch along the right half: the disc's slot, two sockets and the two keys, all in gloss black
      solid("plastic-gloss", skin([across(foot, -28), across(foot, 128)], 20), place(), { weight: 0.7, crease: 30 }),
      sheet("plastic-gloss", roundRect(152, 15, 1, 1), wall(52, 34.5, 0.06), { weight: 0.5 }),
      sheet("console-slate", roundRect(126, 4.6, 2.2, 3), wall(52, 37.6, 0.14), { weight: 0.4 }),
      sheet("hole", roundRect(122, 2.2, 1.1, 3), wall(52, 37.6, 0.22), { weight: 0.5 }),
      ...[-12, 8].flatMap((x) => usbSocket(wall(x, 31, 0.05))),
      sheet("led-blue", roundRect(3, 1.4, 0.6, 2), wall(30, 31.4, 0.12), { weight: 0 }),
      ...key("eject", 62, 10),
      ...key("power", 112, 17),
      // the back: the slats under the top edge and the sockets below them
      sheet("hole", roundRect(248, 6.6, 1.5, 2), back(0, 16.2, 0.04), { weight: 0.4 }),
      ...[14.3, 16.3, 18.3].map((y) => pushed("console-slate", roundRect(246, 0.9, 0.4, 2), 1.4, 0.3, back(0, y, -0.4), { weight: 0.25 }, 1)),
      ...netSocket(back(8, 6.8)),
      ...hdmiSocket(back(-20, 7)),
      sheet("plastic-char", roundRect(9, 9, 1.2, 2), back(-42, 7), { weight: 0.45, lift: 0.1 }),
      sheet("hole", roundRect(5, 5, 1.3, 2), back(-42, 7), { weight: 0.25, lift: 0.18 }),
      sheet("steel", roundRect(24, 7.6, 1, 2), back(-71, 7), { weight: 0.4, lift: 0.1 }),
      sheet("hole", roundRect(21.6, 5.4, 0.6, 2), back(-71, 7), { weight: 0.3, lift: 0.18 }),
      ...mainsSocket(back(-113, 7.4)),
      ...[52, 64, 76, 88, 100, 112].map((x) => sheet("hole", roundRect(9, 2.2, 0.8, 2), back(x, 11.4, 0.06), { weight: 0.25 })),
      sheet("console-silver", roundRect(72, 5.4, 0.8, 2), back(80, 5), { weight: 0.4, lift: 0.1 }),
      ...[-105, 105].flatMap((x) => [-100, 100].map((z) => stud("rubber", 7, 0.8, 0.3, facing.bottom(x, 0.8, z), { weight: 0.3 }, 20))),
    ],
  };
}

export function ps3SuperSlim(_lay?: Lay, state?: DeviceState): Doored {
  const a: Arch = { deep: 115, high: 60, brim: 29, under: 21.5, sag: 9, lean: 10 };
  // the well under the sliding cover, on the left half
  const well = (z: number) => (z > -68 && z < 62 ? 38 : Infinity);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -104 - out);
  const front = (x: number, y: number, out = 0) => facing.front(x, y, a.deep + out);
  const slant = (x: number, y: number, out = 0) => facing.front(x, y, 93 + (13 * y) / 20.2 + out).multiply(place(0, 0, 0, 33));
  const key = (name: string, x: number) => [
    sheet("hole", roundRect(15, 5.6, 2.6, 3), slant(x, 10, 0.1), { weight: 0.3 }),
    pushed("plastic-gloss", roundRect(13.6, 4.4, 2.1, 3), 1.6, 0.6, slant(x, 10, -0.2), { weight: 0.5, press: { names: [name], travel: 0.5 } }, 2),
  ];
  // the gloss face of each long edge, narrower below where the ends lean in, and the bright line along its foot
  const face: Point[] = [[-135.6, a.under + 0.3], [135.6, a.under + 0.3], [143.6, a.brim - 0.6], [-143.6, a.brim - 0.6]];
  const lip = (at: typeof front) => [
    sheet("black-glass", face, at(0, 0, 0.06), { weight: 0.5 }),
    sheet("console-silver", roundRect(272, 2.4, 1.1, 2), at(0, a.under + 1.8, 0.14), { weight: 0.45 }),
  ];
  const ribs = Array.from({ length: 47 }, (_, i) => -78.5 + i * 3.2);
  return {
    pieces: [
      shell(a, "console-night", [[-130.3, a.deep], [-130, a.deep, well], [-18, a.deep, well], [-17.7, a.deep]]),
      base(a, 104, 106, 134),
      ...ends(a, "plastic-gloss"),
      // the ribbed top right of the cover
      ...ribs.map((z, i) => rib(a, -16, 141, z, 0, i % 4 === 0)),
      // the gloss bands along the front and the back
      strip(a, "black-glass", -144.4, 144.4, 72, 114.4, 0.3, 0.5),
      strip(a, "black-glass", -144.4, 144.4, -114.4, -81, 0.3, 0.5),
      ...lip(front),
      ...lip((x, y, out = 0) => facing.back(x, y, -a.deep - out)),
      // the well: the spindle and the lens
      turned("console-ash", [[16, 0], [16, 1], [13, 1.8], [7, 2], [7, 4.4], [5.8, 5.4], [0, 5.6]], place(-76, 38, -8), { weight: 0.5 }, 36),
      sheet("hole", roundRect(16, 38, 6, 3), facing.top(-76, 38.1, 34), { weight: 0.4 }),
      stud("black-glass", 3.4, 1.4, 0.8, facing.top(-76, 38.2, 28), { weight: 0.3 }, 20),
      // the front: two sockets and the keys on the slanted face of the base
      ...[-108, -87].flatMap((x) => usbSocket(slant(x, 10, 0.05))),
      ...key("power", 40),
      ...key("eject", 60),
      sheet("led-blue", circle(1, 12), slant(24, 11, 0.1), { weight: 0 }),
      // the back of the base: a row of vents over the sockets
      ...Array.from({ length: 12 }, (_, i) => sheet("hole", roundRect(17, 4.4, 1, 2), back(-110 + i * 20, 16.4, 0.06), { weight: 0.3 })),
      ...netSocket(back(22, 8)),
      ...hdmiSocket(back(-6, 8)),
      sheet("plastic-char", roundRect(8, 8, 1.2, 2), back(-30, 8), { weight: 0.45, lift: 0.1 }),
      sheet("hole", roundRect(4.4, 4.4, 1.2, 2), back(-30, 8), { weight: 0.25, lift: 0.18 }),
      sheet("steel", roundRect(24, 7.2, 1, 2), back(-58, 8), { weight: 0.4, lift: 0.1 }),
      sheet("hole", roundRect(21.6, 5, 0.6, 2), back(-58, 8), { weight: 0.3, lift: 0.18 }),
      ...mainsSocket(back(-100, 8.6)),
      sheet("console-silver", roundRect(58, 5, 0.8, 2), back(78, 6.4), { weight: 0.4, lift: 0.1 }),
      ...[-105, 105].flatMap((x) => [-75, 75].map((z) => stud("rubber", 7, 0.8, 0.3, facing.bottom(x, 0.8, z), { weight: 0.3 }, 20))),
    ],
    doors: [doorOf("playstation-3-super-slim", "lid", state, {
      pieces: [
        strip(a, "console-night", -130, -18, -78, 70, 1.3, 0.8),
        ...ribs.map((z, i) => rib(a, -128, -20, z, 1.35, i % 4 === 0)),
        strip(a, "hole", -18, -17, -78, 70, 1.5),
      ],
    })],
  };
}

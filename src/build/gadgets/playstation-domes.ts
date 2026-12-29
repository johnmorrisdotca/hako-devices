// The slim PlayStation 3 and the one after it, with their arched tops. The outlines follow photographs from the front left and
// back left, scaled to the published sizes; the heights of the arch, the scoop and the places of keys and sockets are
// measured by eye from the same photographs and are estimates.
import type { Material, Vec3 } from "../kit.ts";
import { atDepth, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, surface } from "../solid.ts";
import { ease, part } from "./controllers-gamecube.ts";
import { hdmiSocket, mainsSocket, netSocket, usbSocket } from "./parts.ts";

interface Dome {
  /** Half the width at the middle and how much narrower at the front and back. */
  wide: number;
  waist: number;
  deep: number;
  /** The height at the middle of the arch and at its two edges. */
  high: number;
  brim: number;
}

const half = (d: Dome, z: number) => d.wide - d.waist * ((2 * z) / d.deep) ** 2;
const arch = (d: Dome, x: number, z: number) => d.brim + (d.high - d.brim) * Math.max(0, 1 - (x / half(d, z)) ** 2) ** 0.8;

/** The case as one sweep from back to front, its ends eased. `cut` lowers the top where a scoop is. */
function shell(d: Dome, mat: Material, cut: (x: number, z: number) => number = () => Infinity, edges: readonly number[] = []): Piece {
  const across = 30;
  const section = (z: number, by: number): Vec3[] => {
    const w = half(d, z) - by;
    const top = Array.from({ length: across + 1 }, (_, i): Point => {
      const x = w * Math.cos((Math.PI * i) / across);
      return [x, Math.min(arch(d, (x * half(d, z)) / w, z) - by, cut(x, z))];
    });
    return atDepth([[-(w - 14), by], [w - 14, by], [w - 4, 2.5 + by], [w, 9], ...top, [-w, 9], [-(w - 4), 2.5 + by]], z);
  };
  const [aft, fore] = [-d.deep / 2, d.deep / 2];
  const inner = [...Array.from({ length: 15 }, (_, i) => aft + 6 + ((d.deep - 12) * i) / 14), ...edges].sort((a, b) => a - b);
  const rows = [section(aft, 2.4), section(aft + 0.8, 0.8), section(aft + 2.5, 0), ...inner.map((z) => section(z, 0)), section(fore - 2.5, 0), section(fore - 0.8, 0.8), section(fore, 2.4)];
  const few = [rows[0], rows[2], ...rows.slice(3, -3).filter((_, i) => i % 3 === 0), ...edges.map((z) => section(z, 0)), rows[rows.length - 3], rows[rows.length - 1]].sort((a, b) => a[0][2] - b[0][2]);
  return solid(mat, skin(rows, 45), place(), { weight: 1.4, crease: 50, line: skin(few, 45) });
}

/** A strip over the top from one side to the other, lifted a hair: a rib, or a band of another finish. */
function strip(d: Dome, mat: Material, z0: number, z1: number, lift: number, only?: "mesh"): Piece {
  const rows = [z0, (z0 + z1) / 2, z1].map((z, j) => Array.from({ length: 29 }, (_, i): Vec3 => {
    const x = (half(d, z) - 0.6) * Math.cos((Math.PI * (28 - i)) / 28);
    return [x, arch(d, x, z) + (j === 1 ? lift : 0.05), z];
  }).reverse());
  return solid(mat, surface(rows.reverse(), 60), place(), { weight: only ? 0 : 0.35, only, crease: 80 });
}

export function ps3Slim(): Gadget {
  const d: Dome = { wide: 145, waist: 11, deep: 290, high: 65, brim: 33 };
  const lip = 112;
  // the scoop cut into the front of the top, where the disc goes in
  const cut = (x: number, z: number) => {
    if (z < lip) return Infinity;
    const inside = ease(part((x + 58) / 14)) * ease(part((100 - x) / 14));
    return inside > 0 ? 66 - 35 * inside : Infinity;
  };
  const front = (x: number, y: number, out = 0) => facing.front(x, y, d.deep / 2 + out);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -d.deep / 2 - out);
  const key = (name: string, x: number) => [
    sheet("hole", roundRect(19, 7.4, 3.4, 3), front(x, 12, 0.04), { weight: 0.3 }),
    pushed("plastic-gloss", roundRect(17.6, 6, 2.8, 3), 1.4, 0.6, front(x, 12, -0.2), { weight: 0.5, press: { names: [name], travel: 0.6 } }, 2),
    sheet("console-mist", roundRect(4, 1, 0.4, 2), front(x, 12, 1.22), { weight: 0, press: { names: [name], travel: 0.6 } }),
  ];
  return {
    pieces: [
      shell(d, "console-night", cut, [lip - 0.6, lip, lip + 4]),
      // the gloss in the scoop: the disc's slot above two USB sockets
      sheet("plastic-gloss", roundRect(128, 24, 4, 3), front(20, 19, 0.02), { weight: 0.5 }),
      sheet("console-slate", roundRect(128, 5.4, 2.6, 3), facing.front(20, 39, lip + 0.15), { weight: 0.4 }),
      sheet("hole", roundRect(124, 2.6, 1.2, 3), facing.front(20, 39, lip + 0.22), { weight: 0.5 }),
      ...[-22, -1].flatMap((x) => usbSocket(front(x, 20.5, 0.04))),
      sheet("led-blue", roundRect(3, 1.4, 0.6, 2), front(30, 21, 0.08), { weight: 0 }),
      ...key("eject", 52),
      ...key("power", 108),
      // the back: the vent's slats over the sockets
      sheet("hole", roundRect(226, 15, 3, 3), back(-4, 30, 0.03), { weight: 0.5 }),
      ...[24.8, 28.4, 32, 35.6].map((y) => pushed("console-night", roundRect(224, 1.9, 0.9, 2), 1.2, 0.5, back(-4, y, -0.3), { weight: 0.3 }, 2)),
      ...netSocket(back(8, 14.2)),
      ...hdmiSocket(back(-20, 14)),
      sheet("plastic-char", roundRect(10, 10, 1.2, 2), back(-42, 14), { weight: 0.45, lift: 0.1 }),
      sheet("hole", roundRect(5.4, 5.4, 1.4, 2), back(-42, 14), { weight: 0.25, lift: 0.18 }),
      sheet("steel", roundRect(24, 8, 1, 2), back(-71, 14), { weight: 0.4, lift: 0.1 }),
      sheet("hole", roundRect(21.6, 5.8, 0.6, 2), back(-71, 14), { weight: 0.3, lift: 0.18 }),
      ...mainsSocket(back(-113, 16)),
      sheet("console-grey", roundRect(72, 6.6, 0.8, 2), back(78, 9), { weight: 0.4 }),
      ...[-105, 105].flatMap((x) => [-110, 110].map((z) => stud("rubber", 7, 1, 0.4, facing.bottom(x, 1, z), { weight: 0.3 }, 20))),
    ],
  };
}

export function ps3SuperSlim(): Gadget {
  const d: Dome = { wide: 145, waist: 16, deep: 230, high: 60, brim: 27 };
  const front = (x: number, y: number, out = 0) => facing.front(x, y, d.deep / 2 + out);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -d.deep / 2 - out);
  const key = (name: string, x: number) => [
    sheet("hole", roundRect(13, 5, 2.2, 3), front(x, 10, 0.04), { weight: 0.3 }),
    pushed("plastic-gloss", roundRect(11.8, 3.8, 1.8, 3), 1.3, 0.5, front(x, 10, -0.2), { weight: 0.5, press: { names: [name], travel: 0.5 } }, 2),
  ];
  return {
    pieces: [
      shell(d, "console-night"),
      // the ribbed cover behind and the gloss band along the front
      ...Array.from({ length: 27 }, (_, i) => -106 + i * 5.2).map((z, i) => strip(d, "console-slate", z, z + 2.3, 0.8, i % 4 ? "mesh" : undefined)),
      strip(d, "plastic-gloss", 40, 108, 0.95),
      strip(d, "console-stone", 40, 42.4, 1.25),
      strip(d, "console-stone", 96, 97.6, 1.25, "mesh"),
      strip(d, "plastic-gloss", -112, -100, 1.1, "mesh"),
      sheet("plastic-gloss", roundRect(236, 15, 3, 3), front(0, 17, 0.02), { weight: 0.5 }),
      ...[-112, -91].flatMap((x) => usbSocket(front(x, 16, 0.04))),
      ...key("power", 38),
      ...key("eject", 58),
      sheet("led-blue", roundRect(3, 1.2, 0.5, 2), front(24, 10, 0.08), { weight: 0 }),
      sheet("hole", roundRect(214, 13, 3, 3), back(0, 25, 0.03), { weight: 0.5 }),
      ...[20.6, 25, 29.4].map((y) => pushed("console-night", roundRect(212, 2.2, 1, 2), 1.2, 0.5, back(0, y, -0.3), { weight: 0.3 }, 2)),
      ...[-70, -20, 30, 80].map((x) => pushed("console-night", roundRect(3, 13, 0.8, 1), 1.3, 0.4, back(x, 25, -0.3), { weight: 0, only: "mesh" }, 1)),
      ...netSocket(back(22, 10.8).multiply(place(0, 0, 0))),
      ...hdmiSocket(back(-6, 10)),
      sheet("plastic-char", roundRect(9, 9, 1.2, 2), back(-30, 10), { weight: 0.45, lift: 0.1 }),
      sheet("hole", roundRect(5, 5, 1.3, 2), back(-30, 10), { weight: 0.25, lift: 0.18 }),
      sheet("steel", roundRect(24, 7.6, 1, 2), back(-58, 10), { weight: 0.4, lift: 0.1 }),
      sheet("hole", roundRect(21.6, 5.4, 0.6, 2), back(-58, 10), { weight: 0.3, lift: 0.18 }),
      ...mainsSocket(back(-100, 12)),
      sheet("console-grey", roundRect(58, 5.6, 0.8, 2), back(78, 9), { weight: 0.4 }),
      ...[-105, 105].flatMap((x) => [-85, 85].map((z) => stud("rubber", 7, 1, 0.4, facing.bottom(x, 1, z), { weight: 0.3 }, 20))),
    ],
  };
}

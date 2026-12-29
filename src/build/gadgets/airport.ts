// The round AirPort base stations of 1999 to 2003, a shallow dome on a bowl with three small lights on the front slope and the sockets round the back, and the tall square one of 2013,
// with its sockets in a column. The domes' size and the places of the sockets are estimates.
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { type Piece, place, type Point, pushed, roundRect, sheet, turned } from "../solid.ts";

type Socket = readonly [at: number, kind: "power" | "network" | "phone" | "usb" | "antenna"];

const SIZE: Readonly<Record<string, readonly [w: number, h: number]>> = { power: [9, 9], network: [13, 11], phone: [10, 9], usb: [13, 5.6], antenna: [7, 7] };

const under: readonly Point[] = [[0, 0], [52, 0], [70, 2], [81, 8], [85.5, 17], [86, 24]];
const over: readonly Point[] = [[85.4, 24.6], [85, 30], [80, 40.5], [70, 51], [55, 60], [36, 67], [18, 70.8], [0, 72]];

function dome(mat: Material, sockets: readonly Socket[]): Piece[] {
  const lights = [-13, 0, 13].map((turn) => sheet("pale-glass", roundRect(8, 4, 2, 4), place(0, 0, 0, 0, turn).multiply(place(0, 58.6, 58, -59)), { weight: 0.6, lift: 0.3 }));
  const back = sockets.flatMap(([turn, kind]) => {
    const [w, h] = SIZE[kind];
    const at = place(0, 0, 0, 0, 180 + turn).multiply(place(0, 16, 85.6));
    const round = kind === "power" || kind === "antenna";
    return [
      sheet("steel", roundRect(w + 2.2, h + 2.2, round ? w : 1.4, 6), at, { weight: 0.55, lift: 0.3 }),
      sheet("hole", roundRect(w, h, round ? w : 0.8, 6), at, { weight: 0.5, lift: 0.5 }),
    ];
  });
  return [turned(mat, under, place(), { weight: 1.5 }, 56, 32), turned(mat, over, place(), { weight: 1.5 }, 56, 32), ...lights, ...back];
}

function tower(): Piece[] {
  const back = (y: number) => place(0, y, -49, 0, 180);
  const socket = ([y, kind]: readonly [number, Socket[1]]) => {
    const [w, h] = SIZE[kind];
    return [sheet("band-grey", roundRect(w + 2, h + 2, 1.2, 4), back(y), { weight: 0.55, lift: 0.1 }), sheet("hole", roundRect(w, h, 0.8, 4), back(y), { weight: 0.5, lift: 0.3 })];
  };
  const column: readonly (readonly [number, Socket[1]])[] = [[112, "network"], [96, "network"], [80, "network"], [64, "network"], [48, "usb"], [30, "power"]];
  return [
    pushed("console-white", roundRect(98, 98, 15, 8), 168, 7, place(0, 0, 0, -90), { weight: 1.6 }),
    sheet("pale-glass", roundRect(3.2, 3.2, 1.6, 4), place(0, 16, 49), { weight: 0.5, lift: 0.1 }),
    ...column.flatMap(socket),
  ];
}

const model = (mat: Material, sockets: readonly Socket[]): Making => () => ({ pieces: dome(mat, sockets) });

export const AIRPORTS: Readonly<Record<string, Making>> = {
  "airport-extreme-802-11ac": () => ({ pieces: tower() }),
  "airport-base-station-graphite": model("plastic-grey", [[-26, "power"], [0, "phone"], [24, "network"]]),
  "airport-base-station-dual-ethernet": model("console-white", [[-36, "power"], [-12, "phone"], [12, "network"], [36, "network"]]),
  "airport-extreme-base-station-modem-and-poe-ul2043-models": model("console-white", [[-48, "power"], [-28, "usb"], [-8, "phone"], [14, "network"], [36, "network"], [56, "antenna"]]),
  "airport-extreme-base-station-no-modem": model("console-white", [[-48, "power"], [-28, "usb"], [14, "network"], [36, "network"], [56, "antenna"]]),
};

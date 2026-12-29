// CECHA01, the 60 GB launch console. The continuous arch and the vents on
// the right end are visible in Evan-Amos's four corner views. Dimensions in mm.
import { port } from "../ports.ts";
import type { DeviceState } from "../../moving.ts";
import { PLAYSTATION_PLACES } from "../../playstation-moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { across, bar, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { hdmiSocket, netSocket, seam, slats, usbSocket } from "./parts.ts";
import { cardSlot } from "./usb-parts.ts";

const key = "playstation-3-original";
const mesh = { only: "mesh", weight: 0 } as const;
const W = 162.5;
const back = -137;
const front = 137;
const step = 48;
const deck = 97;
const top = (z: number) => 98 - 0.0026 * (z + 6) ** 2;
const lower = (z: number) => 19 + (z / 137) ** 2 * 16;
const side = (outline: readonly Point[], left: number, right: number) => skin([across(outline, left), across(outline, right)], 32);
const run = (a: number, b: number, n: number, f: (z: number) => number): Point[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const z = a + (b - a) * i / n;
    return [z, f(z)];
  });

function shell(): Piece[] {
  const arch: Point[] = [
    [back, step], [deck, step], [deck, top(deck) - 1.2],
    ...run(deck - 1, back + 1, 44, top), [back, top(back) - 1.2],
  ];
  const rim: Point[] = [
    ...run(back, front, 28, lower), [front, step - 1], [back, step - 1],
  ];
  const foot: Point[] = [[back, 2], [112, 2], [112, 35], [back, 39]];
  const shadow: Point[] = [[back, step - 1.2], [front - 0.8, step - 1.2], [front - 0.8, step], [back, step]];
  return [
    solid("console-coal", side(foot, -W, 143), place(), { weight: 1.4, plain: true }),
    solid("plastic-black", side(rim, -W, W), place(), { weight: 1.3, plain: true }),
    solid("hole", side(shadow, -W, W), place(), { weight: 0.4, plain: true }),
    solid("plastic-gloss", side(arch, -W, W), place(), { weight: 1.6, crease: 36 }),
    ...[-138, 119].flatMap((x) => [-114, 76].map((z) => bar("rubber", 20, 2.2, 13, 0.8, place(x, 1.1, z), mesh, 1))),
    sheet("console-night", roundRect(130, 62, 5, 3), facing.bottom(-28, 2, -40), mesh),
    ...[-137, 118].flatMap((x) => [-104, 72].map((z) => sheet("hole", circle(3, 12), facing.bottom(x, 2, z), mesh))),
    // The sockets share the recessed lower fascia with the grille to their right.
    sheet("hole", roundRect(301, 21, 0.8, 1), facing.front(-10, 15, 112), { weight: 0.6 }),
    ...[8, 13, 18, 23].map((y) => bar("console-ash", 184, 1, 1, 0, place(50, y, 112.7), mesh)),
    ...Array.from({ length: 33 }, (_, i) => bar("console-ash", 1, 21, 1.2, 0, place(-40 + i * 5.65, 15, 112.8), mesh)),
    bar("console-night", 119, 20, 1, 0, place(-102.5, 15, 112.6), { weight: 0.45, plain: true }),
    ...[-133, -109, -85, -61].flatMap((x) => usbSocket(facing.front(x, 22, 113.1))),
  ];
}

function drive(): Piece[] {
  const strip: Point[] = [[deck - 2, top(deck) + 0.2], [deck + 2, top(deck) - 1.4], [deck + 2, top(deck) - 3.2], [deck - 2, top(deck) - 1.5]];
  const face: Point[] = [[deck, step], [deck + 5, step], [deck + 3, top(deck) - 2.3], [deck, top(deck) - 1.4]];
  const socket = place(84, 64, 101.4, -5);
  // Capacitive targets on the glossy strip have no mechanical travel.
  const sensor = (name: string, x: number) => {
    const at = facing.top(x, 48.65, 118);
    const press = { names: [name], travel: 0 };
    const symbol: Point[] = name === "power" ? circle(3.1, 20) : [[-3.6, -0.6], [3.6, -0.6], [0, 3.3]];
    return sheet("console-silver", symbol, at, { weight: 0.45, press, holes: name === "power" ? [circle(2.35, 20)] : [] });
  };
  return [
    solid("steel", side(strip, -W, W), place(), { weight: 0.7 }),
    solid("shell-silver", side(face, 0, W), place(), { weight: 0.8, plain: true }),
    sheet("hole", roundRect(147, 6.1, 0.9, 2), socket, { weight: 0.6, lift: 0.6 }),
    sheet("console-ash", roundRect(130, 3, 0.5, 2), socket, { ...mesh, lift: 0.75 }),
    bar("plastic-gloss", 162, 1.1, 34, 0, place(81, 48.1, 119), { weight: 0.6, plain: true }),
    sheet("console-night", roundRect(150, 3.5, 0.5, 1), facing.top(81, 48.65, 118), { weight: 0.3, lift: 0.025 }),
    sensor("eject", 83), sensor("power", 140),
    sheet("console-silver", roundRect(7.2, 0.9, 0.2, 1), facing.top(83, 48.65, 120), { weight: 0.3 }),
    sheet("console-silver", roundRect(0.9, 3.8, 0.2, 1), facing.top(140, 48.65, 116), { weight: 0.3 }),
    ...[139, 145].map((x) => sheet("console-mist", roundRect(1.3, 5, 0.35, 1), facing.front(x, 43, front), mesh)),
  ];
}

function cardReader(): Piece[] {
  const slot = (name: string, width: number, height: number) => {
    const [x, y, z] = PLAYSTATION_PLACES[key][name].at;
    const face = facing.front(x, y, z);
    return [
      sheet("console-slate", roundRect(width + 3, height + 2, 0.7, 1), face, { weight: 0.45 }),
      ...(name === "sd-card" ? port("sd", facing.front(x, y, z + 0.1)) : [cardSlot(facing.front(x, y, z + 0.1), width, height)]),
      sheet("console-mist", circle(0.9, 10), facing.front(x - width / 2 + 3, y - 5, z), mesh),
    ];
  };
  return [
    bar("console-night", W, 1, 37, 0, place(-W / 2, step, 117), { weight: 0.5, plain: true }),
    bar("plastic-black", 151, 17, 5, 0, place(-81, 57, 99.5), { weight: 0.5, plain: true }),
    ...slot("compactflash-card", 44, 5.2), ...slot("sd-card", 25, 3), ...slot("memory-stick", 23, 3.6),
    ...[-155, -7].map((x) => bar("plastic-gloss", 9, 4, 32, 0, place(x, 50, 118), { weight: 0.4, plain: true })),
  ];
}

function cover(): Gadget {
  const profile: Point[] = [[98, 64], [101, 64], [133, 51], [133, 49], [136, 49], [136, 52], [133, 54], [101, 67], [98, 67]];
  return {
    pieces: [
      solid("plastic-gloss", side(profile, -W, -1), place(), { weight: 0.9, crease: 40 }),
      ...[-84, -81, -78].map((x) => sheet("hole", circle(0.8, 8), facing.front(x, 50.6, 136), mesh)),
      ...[-148, -15].map((x) => bar("console-ash", 5, 4, 8, 0, place(x, 62, 99), { weight: 0.4, plain: true })),
    ],
  };
}

function service(): Piece[] {
  const panel = facing.left(-W, 23, -24);
  const slot = (z: number) => sheet("hole", roundRect(12, 3, 0.6, 1), facing.left(-W, 7, z), mesh);
  return [
    sheet("hole", roundRect(123, 21, 1.4, 2), panel, { weight: 0.5 }),
    bar("steel", 2, 18, 115, 0.5, place(-W, 23, -24), { weight: 0.6 }, 1),
    sheet("hole", circle(2.4, 12), facing.left(-W - 1, 23, -69), mesh),
    bar("alu-dark", 1.5, 5, 52, 0.7, place(-W - 1, 22, -3), { weight: 0.4 }, 1),
    ...Array.from({ length: 8 }, (_, i) => slot(-78 + i * 16)),
    ...[-120, 79].map((z) => bar("rubber", 1.6, 6, 10, 0.5, place(-W, 5, z), mesh, 1)),
    sheet("hole", roundRect(12, 7, 0.9, 2), facing.left(-W, 90, -22), mesh),
    seam(run(back, front, 28, lower), 0.75, facing.left(-W, 0, 0), { weight: 0.35 }),
  ];
}

function vents(): Piece[] {
  const pieces: Piece[] = [];
  for (let i = 0; i < 37; i++) {
    const z = -111 + i * 5.5;
    for (const [bottom, end] of [[lower(z) + 2, 44], [52, top(z) - 4]]) {
      const count = Math.floor((end - bottom) / 5.6);
      for (let j = 0; j < count; j++) {
        pieces.push(sheet("hole", roundRect(3.8, 4.2, 0.35, 1), facing.right(W, bottom + 2 + 5.6 * j, z), mesh));
      }
    }
  }
  return pieces;
}

function rear(): Piece[] {
  const at = (x: number, y: number, lift = 0) => facing.back(x, y, back - lift);
  const grille = (x: number) => [
    sheet("hole", roundRect(85, 16, 0.5, 1), at(x, 15), { weight: 0.5 }),
    ...[11, 15, 19].map((y) => bar("console-slate", 85, 0.8, 1, 0, place(x, y, back - 0.4), mesh)),
    slats("console-slate", 5, 14, 1, 16, 0, at(x, 15, 1), mesh),
  ];
  const rocker = (x: number) => {
    const frame = at(x, 32, 0.2);
    return [
      sheet("hole", roundRect(22, 12, 1, 1), frame, { weight: 0.6 }),
      // Estimate: 9° either side of the central pivot, 2.8 mm at the tip.
      bar("console-slate", 18, 9, 3, 0.8, frame.clone().multiply(place(0, 0, 1.6, 0, -9)), { weight: 0.45, press: { names: ["mains"], travel: 2.8, rock: 18 } }, 1),
    ];
  };
  return [
    ...grille(55), ...grille(-53),
    ...hdmiSocket(at(-15, 32)), ...netSocket(at(-39, 32)),
    sheet("hole", roundRect(11, 10, 1.5, 2), at(-60, 32), { weight: 0.5 }),
    sheet("console-slate", roundRect(8, 7, 0.8, 1), at(-60, 32, 0.1), mesh),
    sheet("steel", roundRect(24, 8, 0.7, 1), at(-82, 32), { weight: 0.5 }),
    sheet("hole", roundRect(22, 6, 0.5, 1), at(-82, 32, 0.1), mesh),
    ...rocker(-140),
    sheet("hole", [[-12, 7], [12, 7], [12, -4], [9, -7], [-9, -7], [-12, -4]], at(-140, 15), { weight: 0.7 }),
    ...[[-6, 0], [6, 0], [0, 3]].map(([x, y]) => bar("steel", 1.7, 4, 1, 0, place(-140 + x, 15 + y, back - 0.8), mesh)),
  ];
}

export function ps3(_lay?: Lay, state?: DeviceState): Doored {
  return {
    pieces: [...shell(), ...drive(), ...cardReader(), ...service(), ...vents(), ...rear()],
    doors: [
      doorOf(key, "cards", state, cover()),
      doorOf(key, "drive", state, { pieces: [pushed("plastic-black", roundRect(121, 20, 1.2, 3), 1.6, 0.4, facing.left(-W - 0.4, 23, -24), { weight: 0.7 }, 1)] }),
    ],
  };
}

import type { Doored, Making } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { atDepth, bar, dots, facing, grid, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud } from "../solid.ts";
import { fascia } from "./cartridge-shell.ts";
import { key, miniSockets, recess } from "./consoles-nintendo-parts.ts";
import { superNesClassic, superNesJunior } from "./consoles-nintendo-super.ts";
import { virtualBoy } from "./consoles-nintendo-visor.ts";
import { letter } from "./controllers.ts";
import { pinJack, usbSocket } from "./parts.ts";

function topLoader(): Doored {
  const pale = "nes-loader-grey";
  const base = roundRect(174, 201, 4, 3);
  const front = facing.front(0, 0, 100.5);
  const rear = facing.back(0, 0, -100.5);
  const bank = filleted([[9, 12, 1], [52, 12, 1], [52, 39, 1], [9, 39, 1]], 2);
  const sockets = [19, 42].map((x) => roundRect(16, 23, 4, 3).map(([u, v]): Point => [x + u, v + 25]));
  const port = (x: number): Piece[] => {
    const at = facing.front(x, 25, 98.5);
    const pins: Point[][] = [[[-2.5, 6], [2.5, 4]], [[-2.5, 2], [2.5, 0]], [[-2.5, -2], [2.5, -4]], [[-2.5, -6]]];
    return [
      pushed("plastic-char", filleted([[-5, -9, 1], [4, -9, 1], [5, -7, 1], [5, 4, 1], [1, 9, 1], [-5, 9, 1]], 1), 2.6, 0.45, at, { weight: 0.5 }),
      dots("hole", 1.35, pins, facing.front(x, 25, 101.1)),
    ];
  };
  const ramp = (left: boolean) => {
    const w = left ? 90 : 82.5;
    const x = left ? -42 : 45.75;
    const plan = roundRect(w, 106.5, 3, 3);
    const rise = (y: number, by: number, slope: number) => inset(plan, by).map(([u, v]): [number, number, number] => [x + u, y + v * slope, 47.25 - v]);
    const slope = left ? 0.06 : 0;
    const h = left ? 40.4 : 46;
    return solid(pale, skin([rise(10, 0.6, 0), rise(11, 0, 0), rise(h - 1.4, 0, slope), rise(h - 0.4, 0.4, slope), rise(h, 1.4, slope)], 42), place(), {
      weight: 1.5,
      line: skin([rise(10, 0, 0), rise(h, 0, slope)]),
    });
  };
  const arch = (x: number, width: number, inner: boolean) => {
    const side = filleted([[-81, 11, 1], [-81, 45, 1], [-79, 46, 1], [-69, 60, 12], [-60, 66, 6], [-31, 66, 2], [-16, 57, 13], [-6, 45, 3], [-6, 11, 1]], 3);
    const profile = inner ? filleted([[-81, 11, 1], [-81, 45, 1], [-79, 46, 1], [-69, 60, 12], [-60, 66, 6], [-57, 66, 1], [-57, 40, 0.5], [-35, 40, 0.5], [-35, 66, 1], [-31, 66, 2], [-16, 57, 13], [-6, 45, 3], [-6, 11, 1]], 2) : side;
    return pushed(pale, profile.reverse(), width, 1, facing.left(x, 0, 0), { weight: 1.2, crease: 45 }, 2);
  };
  const control = (name: string, x: number, mat: Material, slide: boolean) => {
    const side = filleted([[-9, -2, 0.6], [9, -2, 0.6], [9, 3, 1], [6, 7, 4], [0, 8, 6], [-6, 7, 4], [-9, 3, 1]], 2);
    const z = slide ? 61 : 59;
    const cap = pushed(mat, side, 25, 0.6, facing.left(x + 12.5, 39.6, z), { weight: 0.7 }, 1);
    return key(name, cap, facing.top(x, 47.6, z), slide ? 4 : 1.5, "console-key", 2.6, slide);
  };
  const vents = Array.from({ length: 20 }, (_, i) => roundRect(3.2, 17, 1.5, 2).map(([x, y]): Point => [x + (i - 9.5) * 6.8, y + 32]));
  const bay = roundRect(76, 15, 1.5, 2).map(([x, y]): Point => [x + 16, y + 16]);
  const plate = roundRect(173.6, 36, 1.4, 2).map(([x, y]): Point => [x, y + 28]);
  const back = facing.back(-16, 16, -97.5);
  return {
    pieces: [
      stood("console-slate", inset(base, 2), 9.6, 1.4, place(), { weight: 1.4 }),
      stood("hole", inset(base, 2.5), 1.6, 0.4, place(0, 9, 0), { weight: 0.5 }),
      ramp(true),
      ramp(false),
      bar("plastic-black", 1.6, 25, 105, 0.5, place(3.7, 22, 47), {}, 1),
      ...recess("bezel", bank, sockets, 2.4, front.clone().multiply(place(0, 0, 1.6))),
      ...port(19),
      ...port(42),
      arch(-72, 15, false),
      arch(71.5, 143, true),
      arch(87, 15, false),
      bar("hole", 142, 1, 22, 0.4, place(0, 40, -46), {}, 1),
      bar("bezel", 113, 3, 5, 0.5, place(0, 42, -46), {}, 1),
      ...[-1, 1].map((s) => bar(pale, 9, 25.5, 22, 0.9, place(s * 66.8, 53, -46), {}, 1)),
      ...[-1, 1].map((s) => bar("console-mist", 123, 25, 1.4, 0.5, place(0, 53, -46 + s * 10.2), {}, 1)),
      sheet("hole", roundRect(122, 19, 1, 2), facing.top(0, 66, -46), { only: "drawing" }),
      bar(pale, 174, 36, 14, 1.5, place(0, 28, -88)),
      ...recess(pale, plate, [...vents, bay], 3, rear),
      ...pinJack("console-stone", 4.7, 2.4, back),
      ...pinJack("plastic-char", 4.8, 2, back.clone().multiply(place(21, 0, 0))),
      bar("plastic-black", 13, 5, 1.6, 0.6, back.clone().multiply(place(-24, 0, 0.8)), {}, 1),
      bar("console-mist", 4, 3, 2, 0.5, back.clone().multiply(place(-26, 0, 1.8)), {}, 1),
      bar("hole", 56, 1, 24, 0.4, place(-38, 39.5, 59), {}, 1),
      ...[-68, -8].map((x) => bar(pale, 7, 9, 18, 1.8, place(x, 42.5, 59))),
      ...control("power", -51, "button-scarlet", true),
      ...control("reset", -25, "pad-dove", false),
    ],
  };
}

function nesClassic(): Doored {
  const pale = "console-pale";
  const band = "bezel";
  const plan = roundRect(127, 100, 1.5, 2);
  const lower = filleted([[-57, 0, 1], [57, 0, 1], [63.5, 21, 0.8], [-63.5, 21, 0.8]], 2);
  const front = facing.front(0, 0, 50);
  const jack = (x: number) => filleted([[x - 4.5, 4, 0.8], [x + 4.5, 4, 0.8], [x + 4.5, 17, 0.8], [x - 4.5, 17, 0.8], [x - 4.5, 13, 0.4], [x - 3, 13, 0.4], [x - 3, 8, 0.4], [x - 4.5, 8, 0.4]], 1);
  const button = (name: string, x: number) => {
    const at = facing.front(x, 10, 50);
    return [
      bar("hole", 13, 5.8, 0.9, 0.4, at),
      ...key(name, pushed("console-stone", roundRect(11.8, 4.6, 0.6, 1), 2.4, 0.5, at, { weight: 0.6 }, 1), facing.front(x, 10, 52.4), 1, "console-scarlet", 1.3),
    ];
  };
  const panel = roundRect(26, 19.6, 1.8, 2).map(([x, y]): Point => [x + 37, y + 10.5]);
  const ports = [31, 43];
  const stripe = (z: number) => [
    bar(band, 22, 22, 1.6, 0.6, place(37, 32.4, z)),
    bar("plastic-char", 21.8, 10, 1.4, 0.6, place(37, 34, z + Math.sign(z) * 0.4)),
  ];
  return {
    pieces: [
      pushed("console-grey", lower, 97, 0.8, place(0, 0, -48), { weight: 1.5 }, 2),
      stood("hole", inset(plan, 1), 1.2, 0.4, place(0, 20.5, 0)),
      bar(pale, 89, 22, 80, 0.9, place(-19, 32, -10)),
      bar(pale, 15.6, 22, 20, 0.9, place(-55.7, 32, 40)),
      bar(pale, 73, 4, 20, 0.6, place(-10.7, 23, 40)),
      bar("console-mist", 73.5, 18, 19.6, 0.6, place(-10.7, 34, 39.7)),
      bar(pale, 72.4, 17.4, 19.6, 0.6, place(-10.7, 34.3, 40.2)),
      bar(pale, 15, 22, 100, 0.9, place(56, 32, 0)),
      bar(band, 22.4, 21.8, 99, 0.8, place(37, 32, 0)),
      ...[-40.5, 40.5].map((z) => bar(band, 22, 2, 18.6, 0.5, place(37, 42.5, z))),
      ...[-50, 50].flatMap(stripe),
      ...Array.from({ length: 13 }, (_, i) => bar(pale, 21.2, 2.4, 2.8, 0.45, place(37, 41.8, (i - 6) * 4.9), { group: "ribs", weight: 0.5 }, 1)),
      ...button("power", -33),
      ...button("reset", -18),
      bar("hole", 2.4, 2, 1.6, 0.4, place(-43, 10, 49.5)),
      ...recess("plastic-char", panel, ports.map(jack), 2.6, front.clone().multiply(place(0, 0, 1.8))),
      ...ports.flatMap((x) => [
        pushed("steel", jack(x), 0.7, 0.3, facing.front(0, 0, 49.1), { weight: 0.4 }, 1),
        bar("bezel", 7.4, 11.6, 0.8, 0.4, place(x, 10.5, 49.8)),
        bar("plastic-char", 2.6, 8, 1, 0.4, place(x + 1, 10.5, 50.4)),
      ]),
      ...miniSockets(-50, 16, -37),
    ],
  };
}

function familyWii(): Doored {
  const black = "console-gloss";
  const corners: Point[] = [[-78.5, -88], [78.5, -88], [78.5, 84], [67, 96.5], [-78.5, 96.5]];
  const rim = (by: number) => filleted(inset(corners, by).map(([x, y]) => [x, y, 1] as const), 2);
  const plan = rim(0);
  const lid = rim(2.6);
  const sides = skin([atDepth(plan, 0), atDepth(plan, 37.6), atDepth(lid, 40)], 35, [true, false]);
  const front = facing.front(0, 0, 98.5);
  const back = facing.back(0, 0, -98.5);
  const face = roundRect(157, 42, 1.2, 2).map(([x, y]): Point => [x, 22.5 + y]);
  const cut = (x: number, y: number, w: number, h: number, r: number): Point[] => roundRect(w, h, r, 2).map(([u, v]) => [x + u, y + v]);
  const slot = cut(0, 32, 134, 8.4, 4.2);
  const controls = [{ name: "power", x: -61 }, { name: "reset", x: -47 }, { name: "eject", x: 62 }];
  const button = ({ name, x }: { name: string; x: number }): Piece[] => [
    ...key(name, pushed(black, roundRect(5.8, 11.4, 0.7, 2), 2.4, 0.5, facing.front(x, 8, 97), { weight: 0.6 }, 1), facing.front(x, 8, 99.4), 0.8, "pad-grey", 0.9),
    letter("pad-grey", name.toUpperCase(), 1.5, 0.22, facing.front(x, 17, 98.5), { only: "mesh" }),
  ];
  const grille = grid(5, 5, 7, 7).flat().map(([x, y]) => cut(x, 22.5 + y, 5.2, 5.2, 0.5));
  const ports = [cut(50, 9, 15, 7.6, 0.7), cut(50, 18, 15, 7.6, 0.7), cut(-38, 24.8, 10, 7, 0.5), cut(-38, 9.5, 24, 11.2, 0.7), cut(-61.5, 12, 14, 11, 1)];
  const rear = cut(6.5, 22.5, 143.5, 41.8, 1.2);
  return {
    pieces: [
      stood("plastic-black", rim(1.4), 2, 0.6, place(0, 1.5, 0)),
      stood(black, plan, 37.6, 1, place(0, 3.5, 0), { weight: 1.6, line: sides }, 2),
      stood("bezel", rim(1), 0.8, 0.35, place(0, 41, 0), { only: "mesh" }),
      stood(black, lid, 1.8, 0.7, place(0, 41.7, 0), { only: "mesh" }, 2),
      sheet(black, lid, facing.top(0, 43.5, 0), { only: "drawing", lift: 0, plain: true, weight: 1.1 }),
      ...[-72, 72].flatMap((x) => [-83, 81].map((z) => bar("rubber", 5, 2, 12, 0.8, place(x, 1, z), { only: "mesh" }, 1))),
      bar("plastic-black", 155, 41.6, 8, 1, place(0, 22.5, 92)),
      ...recess(black, face, [slot, cut(0, 8, 62, 12, 1.4), ...controls.map(({ x }) => cut(x, 8, 6.8, 12.4, 0.9))], 2.5, front),
      ...moveAll(facing.front(0, 32, 98.3), fascia("steel", roundRect(133.8, 8.2, 4, 4), [roundRect(130, 5.6, 2.8, 4)], 1.8)),
      sheet("rubber", roundRect(130, 5.6, 2.8, 4), facing.front(0, 32, 96.3), { only: "mesh" }),
      bar(black, 60.8, 11, 2.4, 0.8, place(0, 8, 97.1)),
      ...controls.flatMap(button),
      stud("led-power", 0.85, 0.5, 0.3, facing.front(-61, 11, 99.25), { weight: 0 }, 10),
      ...recess("plastic-black", rear, [...grille, ...ports], 2, back),
      ...[9, 18].flatMap((y) => usbSocket(facing.back(-50, y, -96.7))),
      bar("lid-red", 8.8, 5.6, 1, 0.5, place(38, 24.8, -97.1)),
      bar("hole", 4.6, 3, 1, 0.4, place(38, 24.8, -97.6)),
      bar("plastic-char", 17, 3.4, 1.6, 0.4, place(38, 9.5, -97.3)),
      ...[-3.4, 3.4].map((dx) => stud("steel", 1.2, 1.4, 0.3, facing.back(61.5 + dx, 12, -96.5), { weight: 0.4 }, 10)),
    ],
  };
}

export const NINTENDO_LATE: Record<string, Making> = {
  "nes-101-top-loader": topLoader,
  "super-nes-sns-101": superNesJunior,
  "virtual-boy": virtualBoy,
  "nes-classic-edition": nesClassic,
  "super-nes-classic-edition": superNesClassic,
  "wii-family-edition-rvl-101": familyWii,
};

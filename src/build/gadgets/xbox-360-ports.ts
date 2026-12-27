import { bar, circle, dots, facing, type Gadget, grid, type Piece, place, type Point, pushed, roundRect, sheet, solid } from "../solid.ts";
import { button } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { arch } from "./label-art-floppies.ts";
import { netSocket, usbSocket } from "./parts.ts";
import { front, mesh, usbX, white } from "./xbox-360-case.ts";

const face = (x: number, y: number, z = 0) => facing.front(x, y, front + z);
const back = (x: number, y: number, z = 0) => facing.back(x, y, -129 - z);

function power(): Piece[] {
  const at = face(69, 42);
  return [
    sheet("unit-shade", circle(22.5), at, { weight: 0.6, lift: 0.11 }),
    solid("console-silver", layer(circle(22.2, 24), 0.08, 0.8, [circle(15.4, 24)]), at, { plain: true, weight: 0.4 }),
    sheet("plug-grey", circle(15.4), at, { ...mesh, lift: 0.14 }),
    ...[0, 90, 180, 270].map(a => sheet("led-green", arch(0, 0, 13.5, 15, a + 3, a + 87, 8), at, { ...mesh, lift: 0.2 })),
    ...button("power", 1.2, white, 13.2, 1.9, at, { edge: 0.7, seg: 18 }),
  ];
}

export function frontPanel(): Piece[] {

  const slots = [-70, -24].flatMap(x => {
    const at = face(x, 24.5);
    return [
      sheet("grey-shade", roundRect(40, 9.5, 4.6, 4), at, { weight: 0.5 }),
      sheet(white, roundRect(38.8, 8.3, 4, 4), at, { weight: 0.35, lift: 0.2 }),
    ];
  });
  return [
    sheet("hole", roundRect(151, 17.6, 7.5, 4), face(-59, 54.5, -17.5), { ...mesh, lift: 0.08 }),
    ...[-131, 13].map(x => bar("plug-grey", 2.5, 9, 148, 0, place(x, 48.5, 35), mesh)),
    sheet("hole", roundRect(23, 10, 4.9, 4), face(-105, 24.5), { weight: 0.55 }),
    ...slots,
    ...button("sync", 0.9, white, 4.25, 1.5, face(6, 24.5), { edge: 0.5, seg: 12 }),
    ...power(),
    // The left end of the silver strip is the separate eject switch.
    pushed("stick-steel", plate(-7.2, -6.2, 7.2, 6.2, [1.2, 1.2, 6, 6], 4), 4, 0.6, face(-125.5, 54),
      { press: { names: ["eject"], travel: 1.3 }, weight: 0.65, plain: true }, 1),
    sheet("hole", roundRect(17.5, 55, 8.4, 4), face(usbX, 42, -16.9), { ...mesh, lift: 0.09 }),
    ...[30.5, 53.5].flatMap(y => usbSocket(face(usbX, y, -16.6).multiply(place(0, 0, 0, 0, 0, 90)))),
    ...[30.5, 53.5].map(y => sheet("unit-shade", circle(1.2, 10), face(110, y), mesh)),
  ];
}

export function usbFlap(): Gadget {
  return { pieces: [
    pushed(white, roundRect(16, 54.6, 7.9, 4), 1.6, 0.45, face(usbX, 42, -1.5), { weight: 0.6, plain: true }, 1),
  ] };
}

export function rearPanel(): Piece[] {
  const av: Point[] = [[-18, 6], [18, 6], [14, -5], [-14, -5]];
  const power = back(126, 24);
  const net = back(-119, 25);
  const video = back(-81, 25);
  return [
    // A recessed row below the seam. The launch board has the wide AV
    // socket, the stacked network and USB pair, and the keyed power input.
    sheet("unit-shade", roundRect(34, 32, 4, 2), power, { ...mesh, lift: 0.1 }),
    sheet("hole", roundRect(25, 22, 2, 2), power, { ...mesh, lift: 0.22 }),
    dots("pad-gold", 1.25, grid(3, 2, 6.1, 6.5), power.clone().multiply(place(0, 1.5, 0.3)), { ...mesh, seg: 6 }),
    sheet("unit-shade", roundRect(24, 33, 4, 3), net, { ...mesh, lift: 0.1 }),
    ...netSocket(back(-119, 23, 0.3)).map(p => ({ ...p, only: "mesh" as const })),
    ...usbSocket(back(-119, 35, 0.3)).map(p => ({ ...p, only: "mesh" as const })),
    sheet("unit-shade", roundRect(43, 18, 3, 3), video, { ...mesh, lift: 0.1 }),
    sheet("hole", av, video, { ...mesh, lift: 0.2 }),
    dots("pad-gold", 0.65, grid(12, 2, 2, 2.7), video.clone().multiply(place(0, 0, 0.3)), { ...mesh, seg: 5 }),
    ...[-132, -61].map(x => sheet("hole", roundRect(3.6, 10, 1.6, 2), back(x, 56), mesh)),
    ...[-129, -125].map(x => sheet("hole", circle(1.6, 10), back(x, 60), mesh)),
    bar("unit-shade", 279, 0.6, 0.3, 0, back(8.9, 42.5), mesh),
  ];
}

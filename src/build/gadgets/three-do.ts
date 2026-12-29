import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { port } from "../ports.ts";
import { across, atHeight, bar, circle, facing, patch, type Piece, place, type Point, pushed, roundRect, skin, solid, stood, stud } from "../solid.ts";
import { discBed, fine, grille, slidingTray, socket, vents } from "./console-wells.ts";
import { letter } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { face, well } from "./playstation-faces.ts";

const black = "fz-black";
const grey = "fz-grey";
const top = "fz-top";

function controller(x: number, y: number, z: number): Piece[] {
  const at = facing.front(x, y, z);
  const rim: Point[] = [[-9, 4.5], [-8, 5.5], [8, 5.5], [9, 4.5], [7.4, -4.5], [6.4, -5.5], [-6.4, -5.5], [-7.4, -4.5]];
  const pins: Point[] = [];
  for (let i = -2; i <= 2; i++) pins.push([i * 2.8, 1.4]);
  for (let i = -1.5; i <= 1.5; i++) pins.push([i * 2.8, -1.4]);
  return [
    solid("alu-dark", layer(roundRect(21, 13, 2, 2), -0.5, 0.6, [rim], [0, 0.3]), at, fine),
    ...socket(at, rim, 9, pins),
  ];
}

function rear(first: boolean): Piece[] {
  const z = first ? -119 : -112.5;
  const y = first ? 25 : 17;
  const at = (x: number, dy = 0) => facing.back(-x, y + dy, z);
  const x = first ? -31 : -119;
  const expansion = first ? -67 : 10;
  const pieces: Piece[] = [
    ...socket(at(expansion), roundRect(41, 6, 0.6, 2), 13),
    bar("steel", 37, 0.65, 2, 0.2, at(expansion).multiply(place(0, 0, -5)), fine, 1),
    ...socket(at(x), roundRect(8, 6, 0.5, 2), 4),
    pushed(black, roundRect(3, 4, 0.5, 1), 2, 0.4, at(x).multiply(place(0, 0, -1)),
      { press: { names: ["channel"], travel: 0.5 } }, 1),
    ...port("barrel", at(x + 16)),
    ...socket(at(x + 43), circle(6.5, 16), 8, [[-3, 1], [3, 1], [-1.6, -2], [1.6, -2]]),
  ];
  const colours: Material[] = ["fz-video", "fz-audio", "plastic-white"];
  for (const [i, mat] of colours.entries()) {
    const jack = at(x + 62 + 15 * i);
    pieces.push(stud("steel", 5.3, 4, 0.5, jack, fine, 16),
      stud(mat, 4.3, 1.4, 0.4, jack.clone().multiply(place(0, 0, 4)), fine, 16),
      ...socket(jack.clone().multiply(place(0, 0, 5.4)), circle(1.7, 12), 9));
  }
  if (first) {
    pieces.push(...socket(at(76, 11), circle(6, 16), 7),
      ...vents(black, at(61, 30), 6, 5, 16, 2.6));
  } else {
    pieces.push(...socket(at(119), roundRect(18, 8, 3.5, 3), 12, [[-4, 0], [4, 0]]));
  }
  return pieces;
}

function flutedPost(x: number, z: number): Piece[] {
  const rim = circle(33, 48).map(([u, v], i): Point => {
    const scale = i % 2 ? 0.97 : 1;
    return [u * scale, v * scale];
  });
  return [
    stood(black, circle(31.8, 24), 6, 1, place(x, 0, z), fine, 1),
    stood(black, rim, 65, 0.8, place(x, 6, z), {
      plain: true, line: skin([atHeight(circle(33, 16), 0), atHeight(circle(33, 16), 65)]),
    }, 1),
  ];
}

export function fz1(_lay?: Lay, state?: DeviceState): Doored {
  const key = "3do-panasonic-fz-1";
  const pieces: Piece[] = [
    face(black, plate(-123, 6, 123, 69, 2, 2), 238, [well(0, 54, 136, 19, 2.8)], facing.front(0, 0, 119)),
    pushed(black, roundRect(136, 19, 2.8, 2), 2, 0.5, facing.back(0, 54, -117), fine, 1),
    stood(black, roundRect(284, 245, 33, 5), 3, 1, place(0, 69, 0), { plain: true }, 1),
    stood(top, roundRect(246, 209, 17, 5), 8, 1.5, place(0, 72, 0), { plain: true }, 2),
    ...controller(44, 17, 119),
    ...rear(true),
    ...vents(black, facing.right(124.5, 54, 0), 29, 5, 14, 2.6),
    ...vents(black, facing.left(-124.5, 30, 0), 10, 4.5, 18, 2.4),
    ...vents(black, facing.left(-124.5, 14, 0), 8, 4.5, 7, 2.4),
  ];
  for (const side of [-1, 1]) {
    for (const z of [-89.5, 89.5]) pieces.push(...flutedPost(109 * side, z));
    const press = { names: [side < 0 ? "power" : "open-close"], travel: 0.8 };
    const x = side * 109;
    const name = side < 0 ? "POWER" : "OPEN/CLOSE";
    const at = facing.front(x, 44, 122.5);
    pieces.push(patch("fz-brass", 28, 7, 2.6, 33, 1.6, at, { press, plain: true }),
      letter(black, name, 1.8, 0.24, facing.front(x, 44, 124.1), { ...fine, press }),
      stud("led-lime", 1.3, 0.7, 0.25, facing.front(side * 71, 37, 119), fine, 10));
  }
  const panel = roundRect(132, 24, 1.5, 2);
  pieces.push(...grille(black, facing.right(124.5, 29, 0), panel, [well(0, 0, 18, 5, 1)]));
  return {
    pieces,
    doors: [doorOf(key, "tray", state, slidingTray(key, state, black, 119.3))],
  };
}

// The lid bows towards the front. Its two long seams run right up to the hinge.
function cover(lid: boolean): Piece[] {
  const x0 = lid ? -111 : 31;
  const x1 = lid ? 30 : 153;
  const front = (x: number) => lid ? 70 - 0.0032 * (x + 40) ** 2 : 54 + 0.075 * (x - 31);
  const shape = (x: number, y: number, edge: number): Vec3 => [x, y, front(x) - edge];
  const xs = Array.from({ length: 13 }, (_, i) => x0 + i * (x1 - x0) / 12);
  const profile = (x: number): Vec3[] => {
    const cut = lid && x > -95 && x < 13 ? 1.1 : 0;
    const slope = (edge: number) => 46.4 + 13 * (edge - 2) / (front(x) + 82);
    return [
      shape(x, 37, 0), shape(x, 45, 0), shape(x, 46, 0.8), shape(x, 46.4, 2),
      shape(x, slope(14), 14), shape(x, slope(14.5) - cut, 14.5),
      shape(x, slope(16.5) - cut, 16.5), shape(x, slope(17), 17),
      [x, 59.4, -84], [x, 60, -86], [x, 59.4, -87], [x, 37, -87],
    ];
  };
  const rows = xs.map(profile);
  const shell = solid(grey, skin(rows, 36), place(), {
    plain: true, line: skin([rows[0], rows[6], rows[12]]),
  });
  if (!lid) return [shell];
  return [shell,
    letter(black, "PUSH", 1.8, 0.24, facing.top(-99, 47.2, 46).multiply(place(0, 0, 0, 5)), fine),
    ...vents(black, facing.back(-40, 48, -87.8).multiply(place(0, 0, 0, 0, 0, 90)), 3, 3, 119, 1.5)];
}

export function fz10(_lay?: Lay, state?: DeviceState): Doored {
  const key = "3do-panasonic-fz-10";
  const plan = roundRect(310, 225, 4, 3);
  const pieces: Piece[] = [
    stood(black, plan, 21, 1.2, place(), { plain: true }, 1),
    ...controller(-48, 17, 112.5),
    ...rear(false),
    solid(grey, layer(plan, 21, 37, [circle(61.2, 36, -40, 10)], [0.6, 1]), facing.top(0, 0, 0), {
      plain: true, line: skin([atHeight(plan, 21), atHeight(plan, 37)]),
    }),
    ...discBed(-40, 32, -10, black, false),
    ...cover(false),
    ...vents(grey, facing.top(0, 38.5, -99), 57, 5.25, 18, 2.5),
    ...vents(black, facing.right(155.8, 37, -26).multiply(place(0, 0, 0, 0, 0, 90)), 3, 3, 112, 1.5),
  ];
  const side: Point[] = [[-87, 37], [-87, 59], [-86, 60], [51, 46], [53, 44], [53, 37]];
  pieces.push(solid(grey, skin([across(side, -153), across(side, -112)]), place(), { plain: true }));
  for (const x of [88, 109]) {
    pieces.push(pushed("led-lime", roundRect(13, 4, 1.8, 2), 1.1, 0.4, facing.top(x, 37, 86), fine, 1));
  }
  for (const z of [87, -87]) {
    pieces.push(...socket(facing.right(155, 11, z), circle(1.8, 12), 2.4));
  }
  return {
    pieces,
    doors: [doorOf(key, "lid", state, { pieces: cover(true) })],
  };
}

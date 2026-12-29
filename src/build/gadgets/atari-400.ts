import type { DeviceState } from "../../moving.ts";
import { type Door, doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { across, facing, inset, type Piece, place, type Point, roundRect, sheet, skin, solid, stud, surface } from "../solid.ts";
import { base, face, fine, mould, offset, ports, sides, slits, slope, vents } from "./atari-case.ts";
import { controls, keyboard } from "./atari-keyboard.ts";
import { spot } from "./calculator-parts.ts";
import { letter } from "./controllers.ts";

const cream = "atari-cream";
const profile: Point[] = [[-143, 67], [-142, 68], [0, 68], [142, 44], [143, 43]];
const hinge = -107;
const bend = -74;
const front = -17;
const height = (z: number) => 68 - z * 46 / 74;

function keyboardDeck(): Piece[] {
  const top = slope(profile[2], profile[3]);
  const bed = offset(top.at, -2, -8);
  const panel = spot(-2, -8, 300, 111, 2, 1);
  const field = spot(-18, 0, 254, 100, 1.6, 1);
  const strip = spot(135, 0, 21, 104, 1, 1);
  return [
    ...face(cream, top.at, roundRect(341, top.length, 0), [panel], 1.6),
    ...face(cream, offset(bed, 0, 0, -1.6), roundRect(300, 111, 2, 1), [field, strip], 1.2),
    sheet("atari-panel", field, bed, { lift: -2.8, weight: 0.8 }),
    sheet("atari-brown", strip, bed, { lift: -2.8, weight: 0.6 }),
    ...keyboard(offset(bed, -18, 0, -2.8), "400"),
    ...controls(offset(bed, 135, 0, -1.5), true),
    mould(cream, 19, 23, 3, 1.2, offset(bed, 135, 0, -1.2), fine),
    stud("atari-smoke", 3.7, 2, 0.6, offset(bed, 135, 0, 0.2), fine, 12),
  ];
}

function lid(): Piece[] {
  const outline: Point[] = [[hinge, 110], [bend, 110], [front, height(front) - 4],
    [front, height(front) - 0.8], [front - 0.7, height(front) + 0.4], [bend, 114], [hinge, 114]];
  const bevel = inset(outline, 0.6);
  const latch = place(0, 77, -13, -58);
  const pieces: Piece[] = [
    solid(cream, skin([across(bevel, 74), across(outline, 73.4), across(outline, -73.4), across(bevel, -74)]), place(), { weight: 1.1 }),
    mould(cream, 48, 12, 7, 1.2, latch, { press: { names: ["catch"], travel: 1.5 } }),
  ];
  for (const y of [-3, 0, 3]) {
    const at = offset(latch, 0, y, 3.45);
    pieces.push(mould("atari-brown", 34, 0.85, 0.45, 0.2, at, { ...fine, press: { names: ["catch"], travel: 1.5 } }));
  }
  return pieces;
}

function housing(): Piece[] {
  const top = facing.top(0, 114, 0);
  const ramp = slope([bend, 114], [0, 68]);
  const above = spot(0, 62, 150, 90);
  const under = spot(0, 51, 106, 22, 1, 1);
  const side: Point[] = [[-142, 68], [0, 68], [bend, 114], [-142, 114]];
  const pieces: Piece[] = [
    ...vents(cream, top, spot(0, 125, 238, 34), slits(34, 5.85, 21, 0, 130)),
    ...ports(cream, facing.back(0, 0, -143), spot(0, 89.5, 238, 45), [], slits(34, 5.85, 15, 0, 103)),
    solid(cream, surface([across([[-143, 112], [-142, 114]], -119), across([[-143, 112], [-142, 114]], 119)])),
    sheet(cream, spot(0, 107.5, 238, 1), top, { lift: 0 }),
    sheet(cream, spot(0, -ramp.length / 2 + 10, 238, 20), ramp.at, { lift: 0 }),
    ...face("atari-panel", facing.top(0, 68, 0), above, [under], 26),
    sheet("hole", under, facing.top(0, 42, 0), { lift: 0 }),
  ];
  for (const sign of [-1, 1]) {
    const wall = sign < 0 ? facing.left(-119, 0, 0) : facing.right(119, 0, 0);
    pieces.push(sheet(cream, sign < 0 ? side : side.map(([z, y]): Point => [-z, y]).reverse(), wall, { lift: 0 }));
    pieces.push(sheet(cream, spot(97 * sign, 90.5, 44, 33), top, { lift: 0 }));
    pieces.push(sheet(cream, spot(97 * sign, 10, 44, ramp.length - 20), ramp.at, { lift: 0 }));
    const edge = [[hinge, 114], [bend, 114], [front, height(front)]] as Point[];
    const inner = edge.map(([z]): Point => [z, 68]);
    pieces.push(solid(cream, surface(sign < 0 ? [across(edge, -75), across(inner, -75)] : [across(inner, 75), across(edge, 75)]), place(), fine));
    pieces.push(stud("atari-panel", 2.5, 6, 0.4, place(73 * sign, 111, hinge, 0, sign * 90), fine, 10));
    pieces.push(mould("atari-brown", 3, 5, 25, 0.6, place(55 * sign, 70.5, -51), fine));
  }
  for (const z of [hinge, front]) {
    const y = z === hinge ? 114 : height(front);
    pieces.push(sheet(cream, spot(0, (y + 68) / 2, 150, y - 68), z === hinge ? facing.front(0, 0, z) : facing.back(0, 0, z), { ...fine, lift: 0 }));
  }
  return pieces;
}

function sockets(): Piece[] {
  const at = facing.front(0, 0, 143);
  const back = facing.back(0, 0, -143);
  const bay = spot(0, 26, 192, 19, 1, 1);
  const slots = [...slits(15, 5, 15, -88, 30), ...slits(18, 5, 15, 0, 30), ...slits(15, 5, 15, 88, 30)];
  return [
    ...face(cream, at, spot(0, 29.325, 343, 27.35), [bay], 4),
    ...ports(cream, facing.front(0, 0, 139), bay, [[-69, 25, "joy"], [-23, 25, "joy"], [23, 25, "joy"], [69, 25, "joy"]]),
    ...[-69, -23, 23, 69].map((x, i) => letter("atari-brown", `PLYR ${i + 1}`, 2.6, 0.37, facing.front(x, 33, 139.1), fine)),
    ...ports(cream, back, spot(0, 41.325, 343, 51.35), [], [
      ...slots, ...slits(5, 5.5, 14, -147, 55), ...slits(5, 5.5, 14, 147, 55), spot(92, 44, 11, 7, 1, 1),
    ]),
    letter("atari-brown", "POWER", 2.2, 0.34, facing.right(171.6, 46, 41), fine),
    letter("atari-brown", "ON", 2.2, 0.34, facing.right(171.6, 42, 47), fine),
    letter("atari-brown", "OFF", 2.2, 0.34, facing.right(171.6, 42, 34), fine),
  ];
}

export function atari400(_lay?: Lay, state?: DeviceState): Doored {
  const pieces: Piece[] = [
    ...base(cream, 343, 286, 15, 16),
    ...sides(cream, 171.5, 15.65, profile, [], [[-78, 35, "serial"], [-41, 32, "switch"], [-20, 32, "jack", "JACK"]], slits(22, 4.8, 6, 47, 21)),
    ...sockets(), ...keyboardDeck(), ...housing(),
    ...[-1, 1].map((sign) => sheet(cream, spot(144.75 * sign, 71, 51.5, 142), facing.top(0, 68, 0), { lift: 0 })),
  ];
  const doors: Door[] = [];
  const cover = lid();
  if (opens(state, "lid")) doors.push(doorOf("atari-400", "lid", state, { pieces: cover }));
  else pieces.push(...cover);
  return { pieces, doors };
}

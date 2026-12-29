import type { DeviceState } from "../../moving.ts";
import { type Door, doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { facing, type Piece, type Point, roundRect, sheet, stud } from "../solid.ts";
import { base, face, fine, mould, offset, ports, sides, slits, slope, vents } from "./atari-case.ts";
import { controls, keyboard } from "./atari-keyboard.ts";
import { spot } from "./calculator-parts.ts";
import { letter } from "./controllers.ts";

const ivory = "atari-ivory";
const black = "atari-grain";
const profile: Point[] = [[-110, 56], [-109, 57], [-101, 60], [-38, 46], [109, 23], [110, 22]];

function rear(): Piece[] {
  const lip = slope(profile[1], profile[2]);
  const top = slope(profile[2], profile[3]);
  const cuts = slits(52, 6.75, lip.length - 1.4);
  const slot = spot(0, -8, 81, 24, 1, 1);
  const at = offset(top.at, 0, -8);
  return [
    ...vents(ivory, lip.at, roundRect(373, lip.length, 0), cuts),
    ...face(ivory, top.at, roundRect(373, top.length, 0), [slot], 22),
    sheet("hole", slot, top.at, { lift: -22, weight: 0.6 }),
    mould("atari-panel", 75, 3, 4, 0.45, offset(at, 0, 0, -19), fine),
    ...ports(ivory, facing.back(0, 0, -110), spot(0, 33.325, 375, 45.35), [
      [-136, 23, "serial", "PERIPHERAL"], [-45, 21, "bus"], [17, 27, "midi", "MONITOR"],
      [68, 27, "tv", "TV"], [134, 27, "power", "POWER"], [163, 27, "switch"],
    ], slits(52, 6.75, 8, 0, 51)),
    letter("atari-panel", "PARALLEL BUS", 2.1, 0.32, facing.back(45, 32, -110.1), fine),
    letter("atari-panel", "ON", 2.1, 0.32, facing.back(-163, 38, -110.1), fine),
    letter("atari-panel", "OFF", 2.1, 0.32, facing.back(-163, 15, -110.1), fine),
  ];
}

function deck(): Piece[] {
  const top = slope(profile[3], profile[4]);
  const keys = offset(top.at, -24, 4);
  const field: Point[] = [[120, -25], [120, 52], [-168, 52], [-168, -25],
    [-120, -25], [-120, -44], [72, -44], [72, -25]];
  const strip = spot(142, 0, 20, 145, 1, 1);
  const label = offset(top.at, 161, 0);
  return [
    ...face(black, top.at, roundRect(373, top.length, 0), [field, strip], 5),
    sheet("atari-panel", field, top.at, { lift: -5, weight: 0.6 }),
    sheet("atari-panel", strip, top.at, { lift: -5, weight: 0.6 }),
    ...keyboard(keys, "xl"),
    mould("atari-panel", 16, 143, 1.4, 0.6, offset(label, 0, 0, 0.25), fine),
    ...controls(offset(top.at, 142, 0), false),
    ...[-62, 62].map((y) => mould("atari-silver", 18, 19, 5, 0.7, offset(top.at, 142, y, 1.5), fine)),
    stud("atari-smoke", 3.1, 1.3, 0.35, offset(label, 0, -56, 0.8), fine, 12),
    letter(ivory, "POWER", 2.1, 0.32, offset(label, 0, -64, 1), fine),
  ];
}

export function atari800XL(_lay?: Lay, state?: DeviceState): Doored {
  const pieces: Piece[] = [
    ...base(ivory, 375, 220, 10, 3),
    ...sides(ivory, 187.5, 10.65, profile, [], [[-44, 19, "joy"], [-4, 19, "joy"]], slits(10, 6, 6, 70, 39, -0.4), black),
    sheet(black, spot(0, 16.325, 375, 11.35), facing.front(0, 0, 110), { lift: 0 }),
    ...deck(), ...rear(),
  ];
  const doors: Door[] = [];
  const at = offset(slope(profile[2], profile[3]).at, 0, -8);
  for (const sign of [-1, 1]) {
    const name = sign === 1 ? "rear-flap" : "front-flap";
    const flap = mould("atari-silver", 78, 11, 1.4, 0.5, offset(at, 0, sign * 5.7, -1.4));
    if (opens(state, name)) doors.push(doorOf("atari-800xl", name, state, { pieces: [flap] }));
    else pieces.push(flap);
  }
  return { pieces, doors };
}

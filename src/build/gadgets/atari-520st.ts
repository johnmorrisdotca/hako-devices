import { facing, type Piece, type Point, roundRect, sheet, stud } from "../solid.ts";
import { base, face, fine, mould, offset, ports, sides, slits, slope, vents } from "./atari-case.ts";
import { keyboard } from "./atari-keyboard.ts";
import { spot } from "./calculator-parts.ts";

const grey = "atari-grey";
const profile: Point[] = [[-120, 57], [-119, 58], [-110, 60], [-59, 52], [-54, 48], [119, 19], [120, 18]];

function rear(): Piece[] {
  const top = slope(profile[2], profile[3]);
  const lip = slope(profile[1], profile[2]);
  const step = slope(profile[3], profile[4]);
  const slots = slits(49, 7.7, top.length - 2, -7, 0, -0.94);
  const returns = slits(49, 7.7, lip.length - 1, -35, 0, -0.94);
  return [
    ...vents(grey, top.at, roundRect(468, top.length, 0), slots),
    ...vents(grey, lip.at, roundRect(468, lip.length, 0), returns),
    sheet(grey, roundRect(468, step.length, 0), step.at, { lift: 0 }),
    ...ports(grey, facing.back(0, 0, -120), spot(0, 33.75, 470, 46.5), [
      [-212, 24, "reset", "RESET"], [-195, 27, "switch", "POWER"],
      [-174, 27, "power", "POWER"], [-151, 27, "midi", "MIDI OUT"], [-128, 27, "midi", "MIDI IN"],
      [-106, 27, "tv", "TV"], [-87, 27, "channel"], [-31, 27, "monitor", "MONITOR"],
      [17, 27, "db25", "PRINTER"], [78, 27, "db25", "MODEM"], [137, 27, "din", "FLOPPY"],
      [185, 27, "db19", "HARD DISK"],
    ]),
  ];
}

function deck(): Piece[] {
  const top = slope(profile[4], profile[5]);
  const keys = offset(top.at, 0, 3);
  // The space bar and the letter keys share one continuous recess.
  const field: Point[] = [[75.75, -29], [75.75, 49], [-221.25, 49], [-221.25, -29],
    [-202.75, -29], [-202.75, -45.5], [57.25, -45.5], [57.25, -29]];
  const wells = [
    field, spot(112.5, 19, 59, 61, 1.5, 1), spot(184, 3, 78, 96, 1.5, 1),
    spot(-75.75, 62, 285, 18, 1.5, 1),
  ];
  return [
    ...face(grey, top.at, roundRect(468, top.length, 0), wells, 5),
    ...wells.map((well) => sheet("atari-panel", well, top.at, { lift: -5, weight: 0.5 })),
    ...keyboard(keys, "st"),
    mould("atari-panel", 13, 4, 1.2, 0.55, offset(top.at, -213, -67, 0.35), fine),
    stud("led-red", 1.45, 0.75, 0.25, offset(top.at, -213, -67, 0.9), fine, 10),
  ];
}

export function atari520ST() {
  return { pieces: [
    ...base(grey, 470, 240, 10, 4),
    ...sides(grey, 235, 10.65, profile, [[68, 18, "joy"], [28, 18, "joy"], [-75, 32, "slot", "CARTRIDGE"]]),
    sheet(grey, spot(0, 14.325, 470, 7.35), facing.front(0, 0, 120), { lift: 0 }),
    ...deck(), ...rear(),
  ] };
}

import { type DeviceState, openOf } from "../../moving.ts";
import { FRONT, G4_MDD, LOWER, UPPER } from "../../power-mac-moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, facing, type Piece, place, pushed, roundRect, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { tub } from "./usb-parts.ts";
import { pinJack } from "./parts.ts";
import { button, fascia, speaker, tray } from "./power-mac-drives.ts";
import { type Case, frame, mesh, panel, plain } from "./power-mac-frame.ts";
import { mirrorBoard, mirrorChassis } from "./power-mac-inside.ts";
import { mirrorPorts, mirrorSupply } from "./power-mac-rear.ts";

const mirror: Case = {
  model: "mirror",
  width: 227, depth: 468, height: 432,
  panel: "pale-glass", grip: "clear", rim: "case-silver", face: "steel",
  trim: "alu", ring: "alu",
};

// Four vertical bell mouths in the lower fascia. The lower lip of each
// duct is deeper than its top, with an open throat behind the rounded rim.
function intakes(): Piece[] {
  const rim = roundRect(24, 42, 11, 3);
  const narrow = roundRect(18, 34, 8, 3);
  const duct = tub(rim, narrow, 21, 20);
  return [-51, -17, 17, 51].flatMap((x) => {
    const at = facing.front(x, 103, FRONT - 3.8);
    return [
      solid("steel", duct, at.clone().multiply(place(0, 0, -21)), mesh),
      sheet("alu-dark", narrow, at, { ...mesh, lift: -19.9 }),
      sheet("alu", roundRect(19, 35, 8, 3), at.clone().multiply(place(0, -4, -11, -52)), mesh),
      sheet("steel", roundRect(26, 44, 12, 3), at, { holes: [rim], weight: 0.4 }),
    ];
  });
}

function front(): Piece[] {
  const at = facing.front(0, 218, FRONT - 3.5);
  const bezel = roundRect(168, 119, 17, 5);
  const opening = roundRect(155, 83, 8, 3).map(([x, y]) => [x, y - 11] as const);
  return [
    ...fascia(mirror, [[UPPER, 21], [LOWER, 21]]),
    ...speaker(mirror, 326, 17),
    ...intakes(),
    solid("plastic-char", layer(bezel, 0, 2, [opening]), at, { plain: true, weight: 1.1 }),
    solid("player-mirror", layer(roundRect(164, 115, 15, 4), 2, 4, [opening]), at, plain),
    ...button("alu", "power", 0, 260, 7, FRONT + 0.5),
    ...pinJack("alu-dark", 4.8, 1.4, facing.front(65, 260, FRONT + 0.5)),
    bar("plastic-char", 150, 2, 1, 0, place(0, (UPPER + LOWER) / 2, FRONT - 0.4), mesh),
  ];
}

// The two drives can be extended independently. A tray pushes down its
// own cover before the leading edge of the tray comes through the opening.
function drive(y: number, name: string, coverName: string, state?: DeviceState) {
  const shape = plate(-78, -20.8, 78, 20.8, y === LOWER ? [8, 1, 1, 8] : [1, 8, 8, 1], 3);
  const cover = doorOf(G4_MDD, coverName, state, {
    pieces: [pushed("player-mirror", shape, 1.8, 0.35, facing.front(0, y, FRONT + 0.2), { plain: true, weight: 0.7 }, 1)],
  });
  cover.open = Math.max(cover.open, Math.min(1, 4 * openOf(state, name)));
  return [cover, doorOf(G4_MDD, name, state, tray(mirror, y))];
}

export function mirrored(_lay?: Lay, state?: DeviceState): Doored {
  return {
    pieces: [...frame(mirror), ...mirrorChassis(), ...front(), ...mirrorSupply(mirror)],
    doors: [
      doorOf(G4_MDD, "side", state, { pieces: [...panel(mirror, 1), ...mirrorBoard(), ...mirrorPorts(mirror)] }),
      ...drive(UPPER, "tray", "cover", state),
      ...drive(LOWER, "tray-2", "cover-2", state),
    ],
  };
}

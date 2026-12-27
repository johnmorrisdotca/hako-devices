import { DRIVE, G3_BLUE } from "../../power-mac-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, type Making } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { ribbedFront, tray } from "./power-mac-drives.ts";
import { type Case, frame, panel } from "./power-mac-frame.ts";
import { chassis, logicBoard } from "./power-mac-inside.ts";
import { ports, supply } from "./power-mac-rear.ts";

// The translucent blue and white 1999 tower, with the second bay blank.
const blue: Case = {
  width: 226, depth: 467, height: 432,
  panel: "frosted", grip: "pale-glass", rim: "frosted-teal", face: "line-blue",
  trim: "rainbow-teal", ring: "line-blue",
};

function g3(_lay?: Lay, state?: DeviceState): Doored {
  return {
    pieces: [...frame(blue), ...chassis(blue.height), ...ribbedFront(blue), ...supply(blue)],
    doors: [
      doorOf(G3_BLUE, "side", state, { pieces: [...panel(blue, 1), ...logicBoard(), ...ports(blue)] }),
      doorOf(G3_BLUE, "tray", state, tray(blue, DRIVE)),
    ],
  };
}

export const POWER_MAC: Readonly<Record<string, Making>> = {
  [G3_BLUE]: g3,
};

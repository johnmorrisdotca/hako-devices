import { DRIVE, G3_BLUE, G4_GRAPHITE, G4_MDD, G4_QUICKSILVER, SILVER_DRIVE } from "../../power-mac-moving.ts";
import { type DeviceState, openOf } from "../../moving.ts";
import { type Doored, doorOf, type Making } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { ribbedFront, shutter, silverCover, silverFront, tray } from "./power-mac-drives.ts";
import { type Case, frame, panel } from "./power-mac-frame.ts";
import { chassis, logicBoard } from "./power-mac-inside.ts";
import { ports, supply } from "./power-mac-rear.ts";
import { mirrored } from "./power-mac-mdd.ts";

// The translucent blue and white 1999 tower, with the second bay blank.
const blue: Case = {
  model: "blue",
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

// The AGP tower with the 450 MHz model's DVD and Zip drives.
const graphite: Case = {
  model: "graphite",
  width: 226.1, depth: 467.4, height: 431.8,
  panel: "player-silver", grip: "frosted", rim: "plastic-graphite", face: "plastic-grey",
  trim: "shell-dark-blue", ring: "alu-dark",
};

function g4(_lay?: Lay, state?: DeviceState): Doored {
  return {
    pieces: [...frame(graphite), ...chassis(graphite.height), ...ribbedFront(graphite), ...supply(graphite)],
    doors: [
      doorOf(G4_GRAPHITE, "side", state, { pieces: [...panel(graphite, 1), ...logicBoard(true), ...ports(graphite)] }),
      doorOf(G4_GRAPHITE, "tray", state, tray(graphite, DRIVE)),
      doorOf(G4_GRAPHITE, "zip", state, shutter()),
    ],
  };
}

const silver: Case = {
  model: "silver",
  width: 226, depth: 467, height: 432,
  panel: "pale-glass", grip: "frosted", rim: "case-silver", face: "console-silver",
  trim: "plastic-mid-grey", ring: "plastic-white",
};

function quicksilver(_lay?: Lay, state?: DeviceState): Doored {
  const cover = doorOf(G4_QUICKSILVER, "cover", state, silverCover(silver, SILVER_DRIVE));
  cover.open = Math.max(cover.open, Math.min(openOf(state, "tray") * 4, 1));
  return {
    pieces: [...frame(silver), ...chassis(silver.height, true), ...silverFront(silver), ...supply(silver)],
    doors: [
      doorOf(G4_QUICKSILVER, "side", state, { pieces: [...panel(silver, 1), ...logicBoard(true, true), ...ports(silver)] }),
      cover,
      doorOf(G4_QUICKSILVER, "tray", state, tray(silver, SILVER_DRIVE)),
    ],
  };
}

export const POWER_MAC: Readonly<Record<string, Making>> = {
  [G3_BLUE]: g3,
  [G4_GRAPHITE]: g4,
  [G4_QUICKSILVER]: quicksilver,
  [G4_MDD]: mirrored,
};

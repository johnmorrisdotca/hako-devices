import type { Opening, Place, Plug, Pressing } from "./moving.ts";

// Millimetres above the table. The 1999 chassis has a single optical drive
// above a blank bay. The travel and the hinge positions are estimates.
export const G3_BLUE = "power-macintosh-g3-blue-and-white";
export const G4_GRAPHITE = "power-mac-g4-agp-graphics";
export const G4_QUICKSILVER = "power-mac-g4-quicksilver";
export const G4_MDD = "power-mac-g4-mirrored-drive-doors";
export const UPPER = 228;
export const LOWER = 185;
export const SILVER_DRIVE = 300;
export const ZIP = 266;
export const TRAVEL = 138;
export const FRONT = 201;
export const HINGE = 97;
export const DRIVE = 310;
const side: Opening = { hinge: { at: [HINGE, 24, 0], axis: [0, 0, 1] }, angle: -90, angleFrom: null, sound: "lid" };

function tray(y: number): Opening {
  return { hinge: { at: [0, y, FRONT], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, 0, TRAVEL], sound: "tray" };
}

// The disc is on the extended tray, printed face up. A fitted disc keeps
// the tray out so it can be lifted off without passing through the case.
function disc(y: number, name: string, dvd: boolean): Place {
  return {
    at: [0, y, FRONT + TRAVEL - 69], into: [0, -1, 0], up: [0, 0, 1],
    takes: ["compact-disc", "cd-r", "video-cd", ...(dvd ? ["dvd"] : [])],
    holds: name, under: name, sound: "disc",
  };
}

function flap(y: number, half = 17): Opening {
  return { hinge: { at: [0, y - half, FRONT], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "lid" };
}

export const POWER_MAC_OPENINGS: Record<string, Record<string, Opening>> = {
  [G3_BLUE]: { side, tray: tray(DRIVE) },
  [G4_MDD]: {
    side, cover: flap(UPPER, 20), tray: tray(UPPER),
    "cover-2": flap(LOWER, 20), "tray-2": tray(LOWER),
  },
  [G4_QUICKSILVER]: { side, cover: flap(SILVER_DRIVE), tray: tray(SILVER_DRIVE) },
  [G4_GRAPHITE]: {
    side, tray: tray(DRIVE),
    zip: { hinge: { at: [0, ZIP + 4, FRONT - 2], axis: [1, 0, 0] }, angle: 88, angleFrom: null, sound: "lid" },
  },
};
export const POWER_MAC_PLACES: Record<string, Record<string, Place>> = {
  [G3_BLUE]: { disc: disc(DRIVE, "tray", false) },
  [G4_MDD]: { disc: disc(UPPER, "tray", true), "disc-2": disc(LOWER, "tray-2", true) },
  [G4_QUICKSILVER]: { disc: disc(SILVER_DRIVE, "tray", true) },
  [G4_GRAPHITE]: {
    disc: disc(DRIVE, "tray", true),
    // The disk is fully inside the drive. Its shutter goes in first.
    zip: { at: [0, ZIP, FRONT - 108], into: [0, 0, -1], up: [0, 1, 0], takes: ["zip-disk"], enclosed: true, sound: "cartridge" },
  },
};
export const POWER_MAC_PLUGS: Record<string, Plug> = {
  dvd: { at: [0, 60, 0], into: [0, 0, -1], up: [0, -1, 0] },
  "zip-disk": { at: [0, 98, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "cd-r": { at: [0, 60, 0], into: [0, 0, -1], up: [0, -1, 0] },
  "video-cd": { at: [0, 60, 0], into: [0, 0, -1], up: [0, -1, 0] },
};
export const POWER_MAC_PRESSINGS: Record<string, Pressing> = {
  [G3_BLUE]: { sound: "click-key" },
  [G4_MDD]: { sound: "click-key" },
  [G4_QUICKSILVER]: { sound: "click-key" },
  [G4_GRAPHITE]: { sound: "click-key" },
};

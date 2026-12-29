// The places, the cord and the keys of older consoles and of what goes with them: the SG-1000 with the stick wired into it, and the Intellivision's cartridge.
import { WATCH_OPENINGS } from "./gw-rows.ts";
import { XSERVE_OPENINGS } from "./xserve-rows.ts";
import type { Opening, Place, Plug, Pressing, WireFacts } from "./moving.ts";

const stick = "sg-1000-joystick";

// Nobody states the length or the thickness of the cord: both are judged from photographs.
export const CLASSIC_WIRES: Record<string, WireFacts> = { [stick]: { length: 1000, lengthFrom: null, thick: 4.6, thickFrom: null } };
export const CLASSIC_PLUGS: Record<string, Plug> = {
  [stick]: { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "sg-1000-cartridge": { at: [0, 28, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "apple-airtag-1st-generation": { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "sega-my-card": { at: [0, 40, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "32x": { at: [0, 38, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "intellivision-cartridge": { at: [0, 52, 0], into: [0, -1, 0], up: [0, 0, 1] },
};
export const CLASSIC_PLACES: Record<string, Record<string, Place>> = {
  // The way in on the right of the machine, the cartridge lying on its back with its name up.
  "apple-airtag-key-ring": { tag: { at: [0, 0.3, 0], into: [0, -1, 0], up: [0, 0, 1], takes: ["apple-airtag-1st-generation"], own: true, sound: "lid" } },
  intellivision: { cartridge: { at: [199.8, 19.2, 1], into: [-1, 0, 0], up: [0, 1, 0], takes: ["intellivision-cartridge"], depth: 52, sound: "cartridge" } },
  "sg-1000-ii": { cartridge: { at: [62, 48, -9], into: [0, -1, 0], up: [0, 0, 1], takes: ["sg-1000-cartridge"], depth: 28, sound: "cartridge" } },
  "sega-mark-iii": {
    cartridge: { at: [62, 48, -38], into: [0, -1, 0], up: [0, 0, 1], takes: ["sg-1000-cartridge"], depth: 28, sound: "cartridge" },
    card: { at: [62, 32.6, 56], into: [0, -0.352, -0.936], up: [0, 0.936, -0.352], takes: ["sega-my-card"], depth: 40, sound: "card-click" },
  },
  "mega-drive-genesis-model-2": { cartridge: { at: [0, 50.4, -36], into: [0, -1, 0], up: [0, 0, 1], takes: ["mega-drive-cartridge", "32x"], depth: 30, sound: "cartridge" } },
  "genesis-3": { cartridge: { at: [0, 52.4, -43], into: [0, -1, 0], up: [0, 0, 1], takes: ["mega-drive-cartridge"], depth: 30, sound: "cartridge" } },
  "multi-mega-genesis-cdx": {
    cartridge: { at: [0, 48.6, -84], into: [0, -1, 0], up: [0, 0, 1], takes: ["mega-drive-cartridge"], depth: 30, sound: "cartridge" },
    disc: { at: [0, 43.8, 4], into: [0, -1, 0], up: [0, 0, 1], takes: ["compact-disc"], under: "lid", sound: "disc" },
  },
  nomad: { cartridge: { at: [0, 102, -4], into: [0, -1, 0], up: [0, 0, 1], takes: ["mega-drive-cartridge"], depth: 30, sound: "cartridge" } },
  "32x": { cartridge: { at: [0, 100, -14], into: [0, -1, 0], up: [0, 0, 1], takes: ["mega-drive-cartridge"], depth: 30, sound: "cartridge" } },
  "master-system-ii": { cartridge: { at: [0, 67.2, -45], into: [0, -1, 0], up: [0, 0, 1], takes: ["master-system-cartridge"], depth: 30, sound: "cartridge" } },
  "sg-1000": {
    cartridge: { at: [0, 41.6, -31.5], into: [0, -1, 0], up: [0, 0, 1], takes: ["sg-1000-cartridge"], depth: 28, sound: "cartridge" },
    // Its cord ends in the left side, near the back.
    joystick: { at: [-130, 15, -68], into: [1, 0, 0], up: [0, 1, 0], takes: [stick], own: true, controls: true, behind: true, rest: { at: [-78, 172], turn: 48, coil: [-245, 52] }, sound: "plug" },
  },
};
export const CLASSIC_PRESSINGS: Record<string, Pressing> = { "master-system-ii": { sound: "click-key" }, nomad: { sound: "pad-button" }, "multi-mega-genesis-cdx": { sound: "click-key" }, "mega-drive-genesis-model-2": { sound: "click-key" }, "genesis-3": { sound: "click-key" }, "sg-1000-ii": { sound: "click-key" }, "sega-mark-iii": { sound: "click-key" }, "sg-1000": { sound: "click-key" }, [stick]: { sound: "pad-button" }, "intellivision-hand-controller": { sound: "rubber-key" } };
/** The end of the USB-C Pencil slides down its rail; nobody states how far, judged from the maker's picture. */
export const CLASSIC_OPENINGS: Record<string, Record<string, Opening>> = { ...WATCH_OPENINGS, ...XSERVE_OPENINGS, "multi-mega-genesis-cdx": { lid: { hinge: { at: [0, 49, -62], axis: [-1, 0, 0] }, angle: 70, angleFrom: null, sound: "lid" } }, "apple-pencil-usb-c": { cap: { hinge: { at: [0, 0, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [0, -9, 0], sound: "lid" } } };

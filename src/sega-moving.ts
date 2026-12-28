// The places, the cord and the keys of Sega's first console and of the stick that is wired into it.
import type { Place, Plug, Pressing, WireFacts } from "./moving.ts";

const stick = "sg-1000-joystick";

// Nobody states the length or the thickness of the cord: both are judged from photographs.
export const SG_WIRES: Record<string, WireFacts> = { [stick]: { length: 1000, lengthFrom: null, thick: 4.6, thickFrom: null } };
export const SG_PLUGS: Record<string, Plug> = {
  [stick]: { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "sg-1000-cartridge": { at: [0, 28, 0], into: [0, -1, 0], up: [0, 0, 1] },
};
export const SG_PLACES: Record<string, Record<string, Place>> = {
  "sg-1000": {
    cartridge: { at: [0, 41.6, -31.5], into: [0, -1, 0], up: [0, 0, 1], takes: ["sg-1000-cartridge"], depth: 28, sound: "cartridge" },
    // Its cord ends in the left side, near the back.
    joystick: { at: [-130, 15, -68], into: [1, 0, 0], up: [0, 1, 0], takes: [stick], own: true, controls: true, behind: true, rest: { at: [-78, 172], turn: 48, coil: [-245, 52] }, sound: "plug" },
  },
};
export const SG_PRESSINGS: Record<string, Pressing> = { "sg-1000": { sound: "click-key" }, [stick]: { sound: "pad-button" } };

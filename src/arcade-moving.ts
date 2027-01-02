import type { Opening } from "./moving.ts";

// The sloping deck rises one millimetre for every two towards the back.
// Dial travel and the coin door hinges are estimates.
const knob = (x: number): Opening => ({
  hinge: { at: [x, 615, 205], axis: [0, 2 / Math.sqrt(5), 1 / Math.sqrt(5)] },
  angle: 270, angleFrom: null, sound: "wheel",
});

const hatch = (y: number): Opening => ({
  hinge: { at: [-163, y, 358], axis: [0, 1, 0] },
  angle: -100, angleFrom: null, sound: "lid",
});

export const ARCADE_OPENINGS = {
  "atari-pong-arcade": { "left-dial": knob(-176), "right-dial": knob(176) },
  "atari-asteroids-arcade": { "coin-door": hatch(622), "cash-door": hatch(474) },
};

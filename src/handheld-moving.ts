import { type DeviceState, type Opening, openOf, type Place, type Plug, type Pressing } from "./moving.ts";

// The two directions share the closed position. A named media request
// takes precedence if both are given. A single fraction opens the keypad.
export function n95State(state: DeviceState): DeviceState {
  if (!state.open) return state;
  if (typeof state.open === "number") {
    const open = Object.fromEntries(Object.keys(HANDHELD_OPENINGS["nokia-n95"]).map(name => [name, openOf(state, name)]));
    return { ...state, open: { ...open, media: 0 } };
  }
  if (!openOf(state, "media") || !openOf(state, "keypad")) return state;
  return { ...state, open: { ...state.open, keypad: 0 } };
}

export function n95OtherEnd(key: string, name: string): string | undefined {
  if (key !== "nokia-n95") return undefined;
  if (name === "keypad") return "media";
  if (name === "media") return "keypad";
  return undefined;
}

const rear = { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0] } as const;
const cell = { at: [0, 5.8, 0], into: [0, 0, 1], up: [0, 1, 0] } as const;
const chain = { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, 1] } as const;

const clasp: Opening = { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, 3.4], sound: "click-key" };

// The screw cover lifts off before the two button cells. All travels are estimates.
export const HANDHELD_OPENINGS: Record<string, Record<string, Opening>> = {
  "nokia-n95": {
    keypad: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 27.4, 0], sound: "slide-switch" },
    media: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, -11.5, 0], sound: "slide-switch" },
    lens: { hinge: { at: [0, 72, -20], axis: [0, 0, 1] }, angle: 68, angleFrom: null, sound: "slide-switch" },
    card: { hinge: { at: [-26, 21.5, -12], axis: [0, 0, -1] }, angle: 97, angleFrom: null, sound: "lid" },
    back: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, release: "release", slide: [0, -6, 0], lift: [0, -34, -28], sound: "slide-switch" },
    battery: { hinge: { at: [0, 51, -12], axis: [1, 0, 0] }, angle: 18, angleFrom: null, slide: [0, -29, -22], after: "back", sound: "plug" },
  },
  "bandai-tamagotchi": {
    back: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 0, -12], lift: [0, -40, -12], sound: "lid" },
    clasp,
  },
  "tamagotchi-chain": {
    clasp,
  },
};

export const HANDHELD_PLACES: Record<string, Record<string, Place>> = {
  "nokia-n95": {
    back: { ...rear, takes: ["nokia-n95-back-cover"], own: true, refit: true, behind: true, sound: "plug" },
    battery: { ...rear, at: [0, 7.6, -13.6], takes: ["nokia-n95-battery"], own: true, refit: true, behind: true, under: "back", sound: "plug" },
    "microsd-card": { at: [-22.6, 15.5, -10.15], into: [1, 0, 0], up: [0, 0, -1], takes: ["microsd-card"], depth: 14.2, under: "card", behind: true, sound: "cartridge" },
  },
  "bandai-tamagotchi": {
    chain: { ...chain, at: [0, 54, -9], takes: ["tamagotchi-chain"], own: true, refit: true, sound: "plug" },
    back: { ...rear, takes: ["tamagotchi-battery-door"], own: true, refit: true, behind: true, sound: "plug" },
    "cell-1": { ...cell, at: [-6.7, 19, -10.6], takes: ["tamagotchi-lr44"], own: true, refit: true, behind: true, under: "back", sound: "plug" },
    "cell-2": { ...cell, at: [6.7, 19, -10.6], takes: ["tamagotchi-lr44"], own: true, refit: true, behind: true, under: "back", sound: "plug" },
  },
};

export const HANDHELD_PLUGS: Record<string, Plug> = {
  "nokia-n95-back-cover": rear,
  "nokia-n95-battery": rear,
  "tamagotchi-chain": chain,
  "tamagotchi-battery-door": rear,
  "tamagotchi-lr44": cell,
};

export const HANDHELD_PRESSINGS: Record<string, Pressing> = {
  "nokia-n95": { sound: "rubber-key", typed: {
    Enter: "select", Backspace: "clear", ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
    NumpadMultiply: "star", NumpadDivide: "hash", ...Object.fromEntries(Array.from({ length: 10 }, (_, n) => [`Numpad${n}`, String(n)])),
  } },
  "bandai-tamagotchi": { sound: "rubber-key" },
};

import { APPLE_PRESSINGS } from "./apple-moving.ts";
import { IBOOK_PRESSINGS } from "./ibook-moving.ts";
import { QUICKTAKE_PRESSINGS } from "./quicktake-moving.ts";
import { DUALSHOCK_PRESSINGS } from "./dualshock-moving.ts";
import type { SoundKind } from "./moving.ts";
import { NINTENDO_PRESSINGS } from "./nintendo-movement.ts";
import { STEAM_PRESSINGS } from "./steam-moving.ts";
import { PAD_PRESSINGS } from "./nintendo-pads-moving.ts";
import { PLAYSTATION_PRESSINGS } from "./playstation-moving.ts";
import { POCKET_PRESSINGS } from "./pocket-moving.ts";
import { POWER_MAC_PRESSINGS } from "./power-mac-moving.ts";
import { MINI_PRESSINGS } from "./retro-minis-moving.ts";
import { VECTREX_PRESSINGS } from "./vectrex-moving.ts";
import { WII_U_PRESSINGS } from "./wii-u-moving.ts";
import { XBOX_PRESSINGS } from "./xbox-moving.ts";

import { ORIGINAL_PRESSINGS } from "./xbox-original-moving.ts";

export interface Pressing {
  sound: SoundKind;
  /** A keyboard, which the reader's own keys press too: the names of its keys that are not the plain ones, by `KeyboardEvent.code`. A letter is its letter, a digit its digit, and any other key its code in small letters with hyphens ("caps-lock"). */
  typed?: Readonly<Record<string, string>>;
}

/** A keyboard's keys for a calculator's: the number pad and the signs. */
const ON_A_CALCULATOR: Readonly<Record<string, string>> = {
  ...Object.fromEntries([...Array(10).keys()].map((n) => [`Numpad${n}`, String(n)])),
  ...{ NumpadAdd: "plus", NumpadSubtract: "minus", NumpadMultiply: "multiply", NumpadDivide: "divide", NumpadDecimal: "point", Period: "point", Minus: "minus", Slash: "divide", Backspace: "clear" },
};
const CALCULATOR_KEYS = { ...ON_A_CALCULATOR, Equal: "equal", Enter: "equal", NumpadEnter: "equal" };
const GRAPHING_KEYS = { ...ON_A_CALCULATOR, Enter: "enter", NumpadEnter: "enter", ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
const ENTER_KEYS = { ...ON_A_CALCULATOR, Enter: "enter", NumpadEnter: "enter" };
const PRESSINGS: Readonly<Record<string, Pressing>> = {
  ...NINTENDO_PRESSINGS,
  ...STEAM_PRESSINGS,
  ...PAD_PRESSINGS,
  ...WII_U_PRESSINGS,
  ...PLAYSTATION_PRESSINGS,
  ...DUALSHOCK_PRESSINGS,
  ...POWER_MAC_PRESSINGS,
  ...ORIGINAL_PRESSINGS,
  ...XBOX_PRESSINGS,
  ...APPLE_PRESSINGS,
  ...IBOOK_PRESSINGS,
  ...QUICKTAKE_PRESSINGS,
  ...POCKET_PRESSINGS,
  ...VECTREX_PRESSINGS,
  "messagepad-original-model": { sound: "slide-switch" },
  "palm-iii": { sound: "pad-button" },
  "pilot-1000": { sound: "click-key" },
  "visor-deluxe": { sound: "pad-button" },
  "macintosh-keyboard": { sound: "click-key", typed: { ShiftLeft: "shift", ShiftRight: "shift-right", AltLeft: "option", AltRight: "option-right", MetaLeft: "command", MetaRight: "command", Enter: "return", NumpadEnter: "enter" } },
  "apple-usb-mouse": { sound: "mouse-button" },
  "zx-spectrum-16k-48k": { sound: "rubber-key", typed: { ShiftLeft: "shift", ShiftRight: "symbol-shift", ControlLeft: "symbol-shift", ControlRight: "symbol-shift" } },
  "the-spectrum-2024": { sound: "rubber-key", typed: { ShiftLeft: "shift", ShiftRight: "symbol-shift", ControlLeft: "symbol-shift", ControlRight: "symbol-shift" } },
  "snes-controller": { sound: "pad-button" },
  "apple-remote-1st-generation": { sound: "pad-button" },
  "siri-remote-1st-generation": { sound: "pad-button" },
  "siri-remote-2nd-generation": { sound: "pad-button" },
  ...MINI_PRESSINGS,
  "amiga-1000": { sound: "click-key" },
  "amiga-1000-keyboard": { sound: "click-key", typed: { ShiftLeft: "shift", ControlLeft: "control", ControlRight: "control", AltLeft: "alt", MetaLeft: "amiga", MetaRight: "amiga-right", Enter: "return", Insert: "help" } },
  "amiga-1000-mouse": { sound: "mouse-button" },
  "playstation-controller": { sound: "pad-button" },
  dualshock: { sound: "pad-button" },
  dualsense: { sound: "pad-button" },
  "nintendo-gamecube-controller": { sound: "pad-button" },
  "dreamcast-controller": { sound: "pad-button" },
  "nintendo-gamecube": { sound: "pad-button" },
  dreamcast: { sound: "pad-button" },
  "dreamcast-vmu": { sound: "pad-button" },
  "casio-fx-82": { sound: "click-key", typed: CALCULATOR_KEYS },
  "hp-12c": { sound: "click-key", typed: ENTER_KEYS },
  "hp-15c": { sound: "click-key", typed: ENTER_KEYS },
  "hp-35": { sound: "click-key", typed: ENTER_KEYS },
  "ti-30": { sound: "click-key", typed: CALCULATOR_KEYS },
  "ti-83": { sound: "click-key", typed: GRAPHING_KEYS },
  "ti-84-plus": { sound: "click-key", typed: GRAPHING_KEYS },
  "atari-lynx": { sound: "pad-button" },
  "atari-jaguar": { sound: "click-key" },
  "atari-2600-four-switch": { sound: "slide-switch" },
  "sony-tps-l2": { sound: "click-key" },
  "sony-wm-2": { sound: "click-key" },
  "ipod-nano-1st-generation": { sound: "flat-key" },
};

/** How a device's keys and buttons are pressed, where that is written down. */
export const pressingOf = (key: string): Pressing | undefined => PRESSINGS[key];

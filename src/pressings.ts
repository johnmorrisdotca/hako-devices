import { APPLE_PRESSINGS } from "./apple-moving.ts";
import { CAMERA_PRESSINGS } from "./camera-moving.ts";
import { CLOCK_PRESSINGS } from "./clock-moving.ts";
import { DESK_GEAR_PRESSINGS } from "./desk-gear-moving.ts";
import { HOME_PRESSINGS } from "./home-moving.ts";
import { RETRO_HOME_PRESSINGS } from "./retro-home-moving.ts";
import { STREET_PRESSINGS } from "./street-moving.ts";
import { LAPTOPS } from "./build/laptop-models.ts";
import { COMMUNICATORS, FOLDS, SLAB_FOLDS, SLIDERS } from "./phone-moving.ts";
import { IBOOK_PRESSINGS } from "./ibook-moving.ts";
import { QUICKTAKE_PRESSINGS } from "./quicktake-moving.ts";
import { DUALSHOCK_PRESSINGS } from "./dualshock-moving.ts";
import type { SoundKind } from "./moving.ts";
import { NINTENDO_PRESSINGS } from "./nintendo-movement.ts";
import { STEAM_PRESSINGS } from "./steam-moving.ts";
import { PAD_PRESSINGS } from "./nintendo-pads-moving.ts";
import { COMPUTER_PRESSINGS } from "./computer-moving.ts";
import { PLAYSTATION_PRESSINGS } from "./playstation-moving.ts";
import { POCKET_PRESSINGS } from "./pocket-moving.ts";
import { HANDHELD_PRESSINGS } from "./handheld-moving.ts";
import { POWER_MAC_PRESSINGS } from "./power-mac-moving.ts";
import { PRINTER_PRESSINGS } from "./printer-moving.ts";
import { MINI_PRESSINGS } from "./retro-minis-moving.ts";
import { CLASSIC_PRESSINGS } from "./classic-moving.ts";
import { NAS_PRESSINGS } from "./nas-moving.ts";
import { WATCH_PRESSINGS } from "./gw-rows.ts";
import { PALM_PRESSINGS } from "./palm-moving.ts";
import { PRESSINGS as PALM_T_PRESSINGS } from "./palm-colour-moving.ts";
import { XSERVE_PRESSINGS } from "./xserve-rows.ts";
import { VECTREX_PRESSINGS } from "./vectrex-moving.ts";
import { WII_U_PRESSINGS } from "./wii-u-moving.ts";
import { XBOX_PRESSINGS } from "./xbox-moving.ts";

import { ORIGINAL_PRESSINGS } from "./xbox-original-moving.ts";
import { MORE_PRESSINGS } from "./press-more.ts";
import { SLAB_ROWS } from "./slab-rows.ts";

export interface Pressing {
  sound: SoundKind;
  /** The keys that sound unlike the rest, by name. */
  own?: Readonly<Record<string, SoundKind>>;
  /** What a wheel sounds for each step a finger slides round it. */
  dial?: SoundKind;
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
/** The reader's keys on the keyboard of the Commodore 64 and its later cases, placed where they sit there: the two cursor keys each serve two arrows. */
const COMMODORE_KEYS = {
  ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", ControlRight: "control", Tab: "control", AltLeft: "commodore", MetaLeft: "commodore", Enter: "return", NumpadEnter: "return", Escape: "run-stop",
  CapsLock: "shift-lock", Backquote: "arrow-left", Minus: "plus", Equal: "minus", Insert: "pound", Home: "clear-home", Backspace: "insert-delete", Delete: "insert-delete", BracketLeft: "at", BracketRight: "asterisk",
  Backslash: "arrow-up", PageUp: "restore", Semicolon: "colon", Quote: "semicolon", End: "equal", ArrowUp: "cursor-down", ArrowDown: "cursor-down", ArrowLeft: "cursor-right", ArrowRight: "cursor-right",
};
/** The 128 has keys of its own for the arrows, Escape, Tab, Alt and Caps Lock. */
const C128_KEYS = { ...COMMODORE_KEYS, Escape: "escape", Tab: "tab", AltLeft: "alt", CapsLock: "caps-lock", Pause: "run-stop", ArrowUp: "cursor-up", ArrowDown: "cursor-down", ArrowLeft: "cursor-left", ArrowRight: "cursor-right" };
const AMIGA_KEYS = { ShiftLeft: "shift", ControlLeft: "control", ControlRight: "control", AltLeft: "alt", MetaLeft: "amiga", MetaRight: "amiga-right", Enter: "return", Insert: "help" };
const commodores = Object.fromEntries(["commodore-vic-20", "commodore-64", "commodore-64c", "commodore-64c-ultimate", "commodore-64-ultimate", "thec64", "commodore-sx-64", "commodore-sx-64-keyboard"].map((key) => [key, { sound: "desk-key" as const, typed: COMMODORE_KEYS }]));
const amigas = Object.fromEntries(["amiga-500", "amiga-500-plus", "amiga-600", "amiga-1200", "thea1200"].map((key) => [key, { sound: "desk-key" as const, typed: AMIGA_KEYS }]));
/** The reader's keys on a Mac laptop: its two option and command keys, and Return. */
const MAC_LAPTOP_KEYS = { ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", ControlRight: "control", AltLeft: "option", AltRight: "option-right", MetaLeft: "command", MetaRight: "command-right", Enter: "return", NumpadEnter: "return", Backspace: "delete" };
/** The older ones have an Enter key too, right of the space bar. */
const OLD_MAC_LAPTOP_KEYS = { ...MAC_LAPTOP_KEYS, NumpadEnter: "enter" };
/** Apple's desk keyboards with a number pad: Delete and Return as on its laptops, and the pad's own Enter. */
const MAC_DESK_KEYS = { ...MAC_LAPTOP_KEYS, NumpadEnter: "numpad-enter", Delete: "forward-delete", NumLock: "numpad-clear", NumpadEqual: "numpad-equal" };
const MAC_DESK = Object.fromEntries(["macintosh-plus-keyboard", "macintosh-numeric-keypad", "apple-keyboard-m0116", "apple-desktop-bus-keyboard", "apple-keyboard-ii", "apple-extended-keyboard", "apple-extended-keyboard-ii", "lisa-keyboard", "newton-keyboard", "apple-adjustable-keyboard"].map((key) => [key, { sound: "tactile-key" as const, typed: MAC_DESK_KEYS }]));
const MAC_DOME = Object.fromEntries(["apple-usb-keyboard", "apple-pro-keyboard", "apple-keyboard-white", "appledesign-keyboard"].map((key) => [key, { sound: "dome-key" as const, typed: MAC_DESK_KEYS }]));
const MAC_THIN = Object.fromEntries(["apple-wireless-keyboard-2007", "magic-keyboard-2015", "magic-keyboard-numeric", "magic-keyboard-2021", "apple-keyboard-aluminium"].map((key) => [key, { sound: "thin-key" as const, typed: MAC_DESK_KEYS }]));
const PC_LAPTOP_KEYS = { ShiftLeft: "shift", ControlLeft: "control", AltLeft: "alt", MetaLeft: "meta", NumpadEnter: "enter" };
const THINKPAD_KEYS = { ...PC_LAPTOP_KEYS, ContextMenu: "menu" };
const LAPTOP_KEYS_BY_LAYOUT: Readonly<Record<string, Readonly<Record<string, string>>>> = { pc: PC_LAPTOP_KEYS, "thinkpad-classic": THINKPAD_KEYS, thinkpad: PC_LAPTOP_KEYS, "thinkpad-bar": PC_LAPTOP_KEYS, "thinkpad-clickpad": PC_LAPTOP_KEYS, surface: { ...PC_LAPTOP_KEYS, ContextMenu: "menu" }, "surface-copilot": PC_LAPTOP_KEYS, "chiclet-enter": OLD_MAC_LAPTOP_KEYS, powerbook: { ...OLD_MAC_LAPTOP_KEYS, AltRight: "option", MetaRight: "command" }, "powerbook-pad": { ...OLD_MAC_LAPTOP_KEYS, AltRight: "option", MetaRight: "command" } };
/** A key that hardly moves is thin, and the first aluminium ones have the older, taller keys. */
const laptopSound = (keys: (typeof LAPTOPS)[string]["keys"]): SoundKind => ((keys.travel ?? 2) < 1 ? "thin-key" : keys.layout === "chiclet-enter" || keys.layout.startsWith("powerbook") ? "old-laptop-key" : "laptop-key");
const laptops = Object.fromEntries(Object.entries(LAPTOPS).map(([key, { keys }]) => [key, { sound: laptopSound(keys), typed: LAPTOP_KEYS_BY_LAYOUT[keys.layout] ?? MAC_LAPTOP_KEYS }]));
const nucLaptops = Object.fromEntries(["nuc-queens-county", "nuc-king-county", "nuc-bishop-county", "nuc-p14e"].map((key) => [key, { sound: "laptop-key" as const, typed: PC_LAPTOP_KEYS }]));
/** The Pi's own key in the place of the command key, and both halves of each pair. */
const PI_KEYS = { ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", ControlRight: "control-right", AltLeft: "alt", AltRight: "alt-right", MetaLeft: "pi", NumpadEnter: "enter" };
/** The PET's digits are on its pad; its keys for the cursor serve two arrows each. */
const PET_KEYS = {
  ...Object.fromEntries([...Array(10).keys()].map((n) => [`Numpad${n}`, String(n)])),
  ...{ NumpadAdd: "plus", NumpadSubtract: "minus", NumpadMultiply: "multiply", NumpadDivide: "divide", NumpadDecimal: "point", NumpadEnter: "return", Enter: "return", ShiftLeft: "shift", ShiftRight: "shift-right" },
  ...{ Slash: "question", Period: "point", Semicolon: "colon", Quote: "quote", Backspace: "insert-delete", Delete: "insert-delete", Home: "clear-home", Escape: "run-stop", Tab: "reverse" },
  ...{ ArrowUp: "cursor-down", ArrowDown: "cursor-down", ArrowLeft: "cursor-right", ArrowRight: "cursor-right" },
};
/** The Macintosh Portable's: one command and one option key, and an enter key beside the space bar. */
const PORTABLE_KEYS = { Escape: "esc", ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", ControlRight: "control", AltLeft: "option", AltRight: "option", MetaLeft: "command", MetaRight: "command", Enter: "return", NumpadEnter: "enter", Backspace: "delete" };
/** A BlackBerry's digits are on its letters; Escape is its back key. */
const BLACKBERRY_KEYS = {
  ...Object.fromEntries(["w", "e", "r", "s", "d", "f", "z", "x", "c"].flatMap((name, i) => [[`Digit${i + 1}`, name], [`Numpad${i + 1}`, name]])),
  ...{ Numpad0: "0", ShiftLeft: "shift", ShiftRight: "shift-right", AltLeft: "alt", AltRight: "alt", NumpadEnter: "enter", Backspace: "delete", Escape: "back", Home: "menu", End: "end" },
};
const PAGER_KEYS = {
  ...Object.fromEntries(Array.from("pqwertyuio", (name, i) => [[`Digit${i}`, name], [`Numpad${i}`, name]]).flat()),
  AltLeft: "alt", AltRight: "alt", ShiftLeft: "cap", ShiftRight: "cap", Escape: "back",
  Backspace: "back", NumpadEnter: "enter", Home: "wheel",
};
const PEARL_KEYS = {
  ...BLACKBERRY_KEYS,
  ...Object.fromEntries(["qw", "er", "ty", "ui", "op", "as", "df", "gh", "jk", "zx", "cv", "bn"].flatMap(
    (pair) => Array.from(pair, (letter) => [`Key${letter.toUpperCase()}`, pair]),
  )),
  ...Object.fromEntries(["space", "er", "ty", "ui", "df", "gh", "jk", "cv", "bn", "m"].flatMap(
    (name, i) => [[`Digit${i}`, name], [`Numpad${i}`, name]],
  )),
  ShiftLeft: "shift-right", ShiftRight: "shift-right",
};
/** A keyboard's number pad for a phone's, with Enter for its main key. */
const PHONE_KEYS = {
  ...Object.fromEntries([...Array(10).keys()].map((n) => [`Numpad${n}`, String(n)])),
  ...{ NumpadMultiply: "star", NumpadDivide: "hash", Enter: "navi", NumpadEnter: "navi", Backspace: "c", ArrowUp: "up", ArrowDown: "down" },
};
const FLIP_KEYS = { ...PHONE_KEYS, Enter: "send", NumpadEnter: "send", Escape: "end", Backspace: "clr" };
/** The phones with keys that are one bar: the number pad, Enter for the key under the screen, and Home and End for the two handsets. */
const CANDYBARS: readonly string[] = ["nokia-6110", "nokia-3410", "nokia-1100", "nokia-8310", "nokia-6210", "nokia-6300", "nokia-1110", "nokia-5210", "nokia-3510", "nokia-3110", "nokia-6600", "nokia-3650", "sony-ericsson-t610", "sony-ericsson-t68i", "siemens-s55", "siemens-sl45", "siemens-c35", "siemens-me45", "siemens-s45", "siemens-s25", "ericsson-gh337", "ericsson-ga628", "ericsson-a1018", "ericsson-r320", "nokia-6310", "nokia-6310i", "nokia-2110", "nokia-3330", "nokia-6230", "timeport-l7089", "sony-ericsson-p900"];
/** The bars with a whole keyboard, typed with the letters. */
const THUMB_BARS: readonly string[] = ["nokia-e71", "blackberry-bold-9000", "blackberry-curve-8900", "blackberry-7230", "treo-650", "treo-600", "treo-700p", "treo-750", "treo-680", "treo-270", "treo-300", "treo-90", "palm-pixi", "palm-pre", "sidekick-hiptop", "sidekick-color", "sidekick-ii", "sidekick-3", "sidekick-lx", "blackberry-bold-9700", "blackberry-curve-8310", "blackberry-6210", "blackberry-6230", "blackberry-6280", "blackberry-curve-8320", "sidekick-lx-2009", "sidekick-slide", "treo-pro", "motorola-bravo", "palm-iiic", "microtac", "blackberry-6510", "blackberry-7100t", "blackberry-7130", "blackberry-8700", "treo-700w", "treo-755p", "treo-180", "treo-180g", "palm-z22", "palm-vii", "palm-viix", "tungsten-w", "motorola-pageboy", "sidekick-id", "sidekick-2008", "motorola-droid"];
const BAR_KEYS = { ...PHONE_KEYS, ArrowLeft: "left", ArrowRight: "right", Home: "send", End: "end" };
const COMMUNICATOR_KEYS = {
  ...BAR_KEYS,
  ...Object.fromEntries([...Array(10).keys()].map((n) => [`Digit${n}`, `digit-${n}`])),
  Enter: "enter", Backspace: "delete", ShiftLeft: "shift", ShiftRight: "shift",
  CapsLock: "caps", ControlLeft: "ctrl", AltLeft: "chr", Escape: "esc", Space: "space", Tab: "tab",
  ArrowUp: "arrow-up", ArrowDown: "arrow-down", ArrowLeft: "arrow-left", ArrowRight: "arrow-right",
  Comma: "comma", Period: "period", Slash: "slash", Minus: "minus", Equal: "equals", Semicolon: "colon",
  ContextMenu: "keyboard-menu",
};
const phones = {
  ...Object.fromEntries(Object.keys(SLIDERS).map((key) => [key, { sound: "phone-key" as const, typed: BAR_KEYS }])),
  ...Object.fromEntries(Object.keys(COMMUNICATORS).map((key) => [key, { sound: "thumb-key" as const, typed: COMMUNICATOR_KEYS }])),
  ...Object.fromEntries([
    "nokia-1011", "nokia-8210", "nokia-8250", "nokia-7610", "nokia-7600",
    "n-gage", "n-gage-qd", "nokia-n70", "nokia-n73", "nokia-n82", "v70",
  ].map((key) => [key, { sound: "phone-key" as const, typed: BAR_KEYS }])),
  "nokia-7280": { sound: "phone-key" as const, typed: { Enter: "navi", ArrowLeft: "soft-left", ArrowRight: "soft-right", Home: "send", End: "end" } },
  ...Object.fromEntries(["sony-ericsson-k700", "sony-ericsson-k750", "sony-ericsson-w800", "sony-ericsson-k800", "sony-ericsson-w810"].map((key) => [key, { sound: "phone-key" as const, typed: { ...PHONE_KEYS, ArrowLeft: "left", ArrowRight: "right", Escape: "back" } }])),
  "ibm-simon": { sound: "phone-key" as const, typed: { Enter: "power", ArrowUp: "volume-up", ArrowDown: "volume-down" } },
  "slvr-l7": { sound: "metal-pad-key" as const, typed: BAR_KEYS },
  "rokr-e1": { sound: "phone-key" as const, typed: BAR_KEYS },
  "motorola-q": { sound: "thumb-key" as const, typed: { ...BLACKBERRY_KEYS, ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", ShiftRight: "shift", Enter: "navi", Home: "home", Escape: "back" } },
  ...Object.fromEntries(["blackberry-950", "blackberry-850"].map((key) => [key, { sound: "thumb-key" as const, typed: PAGER_KEYS }])),
  ...Object.fromEntries(["blackberry-957", "blackberry-857"].map((key) => [key, {
    sound: "thumb-key" as const, typed: { ...PAGER_KEYS, ShiftLeft: "num", Backspace: "backspace", End: "power" },
  }])),
  ...Object.fromEntries(["blackberry-8800", "blackberry-8820", "blackberry-tour-9630", "blackberry-torch-9800"].map(
    (key) => [key, { sound: "thumb-key" as const, typed: { ...BLACKBERRY_KEYS, Minus: "sym", Equal: "dollar", ContextMenu: "menu" } }],
  )),
  "blackberry-pearl-8100": { sound: "thumb-key" as const, typed: PEARL_KEYS },
  "blackberry-storm-9530": { sound: "phone-key" as const, typed: { Home: "menu", End: "end", Escape: "back", Enter: "send", Space: "screen" } },
  ...Object.fromEntries(CANDYBARS.map((key) => [key, { sound: "phone-key" as const, typed: BAR_KEYS }])),
  ...Object.fromEntries(THUMB_BARS.map((key) => [key, { sound: "thumb-key" as const, typed: BLACKBERRY_KEYS }])),
  ...Object.fromEntries(["bold-9900", "curve-8300", "curve-8520"].map((key) => [key, { sound: "thumb-key" as const, typed: BLACKBERRY_KEYS }])),
  "nokia-3210": { sound: "phone-key" as const, typed: PHONE_KEYS },
  "nokia-5110": { sound: "phone-key" as const, typed: PHONE_KEYS },
  "dynatac-8000x": { sound: "phone-key" as const, typed: { ...FLIP_KEYS, Enter: "snd", NumpadEnter: "snd" } },
  ...Object.fromEntries(Object.keys({ ...FOLDS, ...SLAB_FOLDS }).map((key) => [key, { sound: "phone-key" as const, typed: BAR_KEYS }])),
  startac: { sound: "phone-key" as const, typed: FLIP_KEYS },
  "razr-v3": { sound: "metal-pad-key" as const, typed: { ...FLIP_KEYS, Enter: "select", NumpadEnter: "select", Backspace: "clear", ArrowLeft: "soft-left", ArrowRight: "soft-right" } },
  "razr-v3i": { sound: "metal-pad-key" as const, typed: { ...FLIP_KEYS, Enter: "select", NumpadEnter: "select", Backspace: "clear", ArrowLeft: "soft-left", ArrowRight: "soft-right" } },
  "palm-v": { sound: "click-key" as const, typed: { ArrowUp: "up", ArrowDown: "down" } },
};
/** The side keys of the phones and tablets that are rows of numbers: power and the two ends of the volume rocker. A reader's own keyboard does not press them. */
const slabKeys = Object.fromEntries(SLAB_ROWS.filter(([key]) => /^(google|samsung|surface|ipod|zune)-|^ipad-(air-13-inch|mini-a20)|^(nokia-(xr20|5-4|c20|c22|c32|g10|g20|g22|g50)|sony-ericsson-xperia-x10)$/.test(key)).map(([key]) => [key, { sound: "click-key" as const }]));
/** The music players with a wheel: it ticks under a sliding finger and clicks where it is pressed at its edge, and the key in its middle has a click of its own. The third one's four keys only feel a touch, so they tick too. */
const WHEEL: Pressing = { sound: "player-wheel", own: { select: "player-select" }, dial: "scroll-tick" };
const players = Object.fromEntries(["scroll-wheel", "touch-wheel", "click-wheel", "photo", "mini-1st-generation", "5th-generation", "classic-2007", "nano-3rd-generation", "nano-4th-generation", "nano-5th-generation"].map((key) => [`ipod-${key}`, WHEEL]));
const PRESSINGS: Readonly<Record<string, Pressing>> = {
  ...MORE_PRESSINGS,
  "applecolor-high-resolution-rgb-monitor": { sound: "click-key" },
  "macintosh-portrait-display": { sound: "click-key" },
  "two-page-monochrome-display": { sound: "click-key" },
  "macintosh-12-inch-monochrome-display": { sound: "click-key" },
  "macintosh-12-inch-rgb-display": { sound: "click-key" },
  "macintosh-16-inch-color-display": { sound: "click-key" },
  "macintosh-color-display": { sound: "click-key" },
  "performa-display": { sound: "click-key" },
  "apple-audiovision-14-display": { sound: "click-key" },
  "apple-color-plus-14-display": { sound: "click-key" },
  "apple-multiple-scan-14-display": { sound: "click-key" },
  "apple-multiple-scan-15-display": { sound: "click-key" },
  "apple-multiple-scan-20-display": { sound: "click-key" },
  "applevision-1710-display": { sound: "click-key" },
  "apple-colorsync-applevision-750-display": { sound: "click-key" },
  ...slabKeys,
  ...players,
  "ipod-dock-connector": { ...WHEEL, sound: "scroll-tick" },
  ...phones,
  "macintosh-portable": { sound: "tactile-key", typed: PORTABLE_KEYS },
  "commodore-pet-2001": { sound: "calculator-key", typed: PET_KEYS },
  pi400: { sound: "laptop-key", typed: PI_KEYS },
  pi500: { sound: "laptop-key", typed: PI_KEYS },
  ...laptops,
  ...nucLaptops,
  ...commodores,
  ...MAC_DESK,
  ...MAC_DOME,
  ...MAC_THIN,
  ...amigas,
  "commodore-128": { sound: "desk-key", typed: C128_KEYS },
  ...NINTENDO_PRESSINGS,
  ...STEAM_PRESSINGS,
  ...PAD_PRESSINGS,
  ...WII_U_PRESSINGS,
  ...PLAYSTATION_PRESSINGS,
  ...COMPUTER_PRESSINGS,
  ...DUALSHOCK_PRESSINGS,
  ...POWER_MAC_PRESSINGS,
  ...PRINTER_PRESSINGS,
  ...ORIGINAL_PRESSINGS,
  ...XBOX_PRESSINGS,
  ...APPLE_PRESSINGS,
  ...IBOOK_PRESSINGS,
  ...QUICKTAKE_PRESSINGS,
  ...POCKET_PRESSINGS,
  ...HANDHELD_PRESSINGS,
  ...VECTREX_PRESSINGS,
  ...CAMERA_PRESSINGS,
  ...CLOCK_PRESSINGS,
  ...HOME_PRESSINGS, ...DESK_GEAR_PRESSINGS, ...RETRO_HOME_PRESSINGS, ...STREET_PRESSINGS,
  "messagepad-original-model": { sound: "slide-switch" },
  "palm-iii": { sound: "pad-button" },
  "pilot-1000": { sound: "click-key" },
  "visor-deluxe": { sound: "pad-button" },
  "macintosh-keyboard": { sound: "tactile-key", typed: { ShiftLeft: "shift", ShiftRight: "shift-right", AltLeft: "option", AltRight: "option-right", MetaLeft: "command", MetaRight: "command", Enter: "return", NumpadEnter: "enter" } },
  "apple-usb-mouse": { sound: "shell-mouse" },
  "apple-lisa-mouse": { sound: "old-mouse" },
  "apple-macintosh-mouse": { sound: "old-mouse" },
  "apple-mouse-ii": { sound: "old-mouse" },
  "apple-mouse-iie": { sound: "old-mouse" },
  "apple-desktop-bus-mouse": { sound: "shell-mouse" },
  "apple-desktop-bus-mouse-ii": { sound: "shell-mouse" },
  "apple-pro-mouse": { sound: "quiet-mouse" },
  "apple-mighty-mouse": { sound: "office-mouse" },
  "apple-magic-mouse-1st-generation": { sound: "quiet-mouse" },
  "apple-magic-mouse-2nd-generation": { sound: "quiet-mouse" },
  "apple-magic-mouse-3rd-generation": { sound: "quiet-mouse" },
  "zx-spectrum-16k-48k": { sound: "rubber-key", typed: { ShiftLeft: "shift", ShiftRight: "symbol-shift", ControlLeft: "symbol-shift", ControlRight: "symbol-shift" } },
  "the-spectrum-2024": { sound: "rubber-key", typed: { ShiftLeft: "shift", ShiftRight: "symbol-shift", ControlLeft: "symbol-shift", ControlRight: "symbol-shift" } },
  "snes-controller": { sound: "pad-button" },
  "apple-remote-1st-generation": { sound: "pad-button" },
  "siri-remote-1st-generation": { sound: "pad-button" },
  "siri-remote-2nd-generation": { sound: "pad-button" },
  ...MINI_PRESSINGS,
  ...CLASSIC_PRESSINGS,
  ...NAS_PRESSINGS,
  ...WATCH_PRESSINGS,
  ...PALM_PRESSINGS,
  ...PALM_T_PRESSINGS,
  ...XSERVE_PRESSINGS,
  "amiga-1000": { sound: "desk-key" },
  "amiga-1000-keyboard": { sound: "desk-key", typed: AMIGA_KEYS },
  "amiga-1000-mouse": { sound: "old-mouse" },
  "playstation-controller": { sound: "pad-button" },
  pocketstation: { sound: "pad-button" },
  "playstation-classic": { sound: "flat-key" },
  "psp-go-psp-n1000": { sound: "pad-button" },
  "psp-street-psp-e1000": { sound: "pad-button" },
  "psp-slim-and-lite-psp-2000": { sound: "pad-button" },
  "psp-3000": { sound: "pad-button" },
  "playstation-portal": { sound: "pad-button" },
  "playstation-4-slim": { sound: "flat-key" },
  "playstation-4-pro": { sound: "flat-key" },
  "playstation-5-digital-edition": { sound: "click-key" },
  "playstation-5-pro": { sound: "click-key" },
  dualshock: { sound: "pad-button" },
  dualsense: { sound: "pad-button" },
  "nintendo-gamecube-controller": { sound: "pad-button" },
  "dreamcast-controller": { sound: "pad-button" },
  "nintendo-gamecube": { sound: "pad-button" },
  dreamcast: { sound: "pad-button" },
  "dreamcast-vmu": { sound: "pad-button" },
  "casio-fx-82": { sound: "calculator-key", typed: CALCULATOR_KEYS },
  "hp-10c": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-11c": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-12c": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-12c-platinum": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-15c": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-16c": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-200lx": {
    sound: "old-laptop-key",
    typed: {
      ...GRAPHING_KEYS, Backspace: "backspace", Period: "period", Comma: "comma",
      ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", AltLeft: "alt",
      ContextMenu: "menu", Equal: "equal", NumpadEqual: "equal", KeyY: "z", KeyZ: "y",
    },
  },
  "hp-25": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-35": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-41c": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-45": { sound: "calculator-key", typed: ENTER_KEYS },
  "hp-65": { sound: "calculator-key", typed: ENTER_KEYS },
  "ti-30": { sound: "calculator-key", typed: CALCULATOR_KEYS },
  "ti-81": { sound: "dome-key", typed: GRAPHING_KEYS },
  "ti-99-4a": {
    sound: "desk-key",
    typed: { ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", CapsLock: "alpha-lock", AltLeft: "function" },
  },
  "ti-83": { sound: "dome-key", typed: GRAPHING_KEYS },
  "ti-83-plus": { sound: "dome-key", typed: GRAPHING_KEYS },
  "ti-83-plus-silver-edition": { sound: "dome-key", typed: GRAPHING_KEYS },
  "ti-84-plus": { sound: "dome-key", typed: GRAPHING_KEYS },
  "ti-89": { sound: "dome-key", typed: { ...GRAPHING_KEYS, Equal: "equal" } },
  "atari-lynx": { sound: "pad-button" },
  "atari-5200-two-port": { sound: "click-key" },
  "atari-portfolio": {
    sound: "thin-key",
    typed: {
      ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", AltLeft: "alt",
      Escape: "esc", Insert: "del", Delete: "del", MetaLeft: "system", CapsLock: "caps-lock",
    },
  },
  "atari-jaguar": { sound: "click-key" },
  "rpi-pico-2": { sound: "click-key" },
  "beagleboard-org-beagleboard": { sound: "click-key" },
  "beagleboard-org-beagleboard-xm": { sound: "click-key" },
  "beagleboard-org-beaglebone-ai": { sound: "click-key" },
  "beagleboard-org-beaglebone-ai-64": { sound: "click-key" },
  "nvidia-jetson-tk1": { sound: "click-key" },
  "nvidia-jetson-agx-orin": { sound: "click-key" },
  "nvidia-jetson-agx-thor": { sound: "click-key" },
  "nvidia-shield-tv-2019": { sound: "click-key" },
  "rpi-pico-w": { sound: "click-key" },
  "arduino-uno-r3": { sound: "click-key" },
  "arduino-uno-r4-minima": { sound: "click-key" },
  "arduino-uno-r4-wifi": { sound: "click-key" },
  "teensy-4-1": { sound: "click-key" },
  "banana-pi-bpi-m1": { sound: "click-key" },
  "banana-pi-bpi-m2-zero": { sound: "click-key" },
  "banana-pi-bpi-m2-ultra": { sound: "click-key" },
  "banana-pi-bpi-m2-berry": { sound: "click-key" },
  "banana-pi-bpi-m2-magic": { sound: "click-key" },
  "banana-pi-bpi-m3": { sound: "click-key" },
  "banana-pi-bpi-m4": { sound: "click-key" },
  "banana-pi-bpi-m5": { sound: "click-key" },
  "odroid-c4": { sound: "click-key" },
  "odroid-h3": { sound: "click-key" },
  "odroid-m1": { sound: "click-key" },
  "banana-pi-bpi-d1": { sound: "click-key" },
  "banana-pi-bpi-g1": { sound: "click-key" },
  "banana-pi-bpi-m2": { sound: "click-key" },
  "banana-pi-bpi-m5-pro": { sound: "click-key" },
  "beagleboard-org-beagleboard-x15": { sound: "click-key" },
  "beagleboard-org-pocketbeagle": { sound: "click-key" },
  "orange-pi-aipro-20t": { sound: "click-key" },
  "pine64-rockpro64": { sound: "click-key" },
  "arduino-uno-q": { sound: "click-key" },
  "simplynuc-nuc7i3dnfe": { sound: "click-key" },
  "simplynuc-nuc7i5dnfe": { sound: "click-key" },
  "simplynuc-nuc7i7dnfe": { sound: "click-key" },
  "banana-pi-bpi-m6": { sound: "click-key" },
  "banana-pi-bpi-p2-zero": { sound: "click-key" },
  "banana-pi-bpi-r1": { sound: "click-key" },
  "banana-pi-bpi-r2": { sound: "click-key" },
  "banana-pi-bpi-r64": { sound: "click-key" },
  "banana-pi-bpi-w2": { sound: "click-key" },
  "orange-pi-prime": { sound: "click-key" },
  "orange-pi-rv": { sound: "click-key" },
  "orange-pi-5-ultra": { sound: "click-key" },
  "beagleboard-org-beagleplay": { sound: "click-key" },
  "beagleboard-org-beaglebone-black": { sound: "click-key" },
  "atari-2600-four-switch": { sound: "slide-switch" },
  "sony-tps-l2": { sound: "tape-key" },
  "sony-d-50": { sound: "click-key" },
  "sony-mz-rh1": { sound: "click-key" },
  "sony-wm-2": { sound: "tape-key" },
  "ipod-nano-1st-generation": { sound: "player-wheel", own: { select: "player-select" } },
  "ipod-shuffle-1st-generation": { sound: "flat-key" },
  "ipod-shuffle-2nd-generation": { sound: "flat-key" },
  "ipod-shuffle-3rd-generation": { sound: "slide-switch" },
  "ipod-shuffle-3rd-generation-late-2009": { sound: "slide-switch" },
  "ipod-shuffle-4th-generation": { sound: "flat-key" },
  "ipod-shuffle-4th-generation-late-2012": { sound: "flat-key" },
  "ipod-shuffle-4th-generation-mid-2015": { sound: "flat-key" },
  "xbox-one-s": { sound: "click-key" },
  "xbox-360-s": { sound: "click-key" },
  "xbox-360-e": { sound: "click-key" },
  "3do-panasonic-fz-1": { sound: "click-key" },
  "3do-panasonic-fz-10": { sound: "click-key" },
  "neo-geo-pocket": { sound: "pad-button" },
  "neo-geo-pocket-color": { sound: "pad-button" },
  "wonderswan": { sound: "pad-button" },
  "wonderswan-color": { sound: "pad-button" },
  "swancrystal": { sound: "pad-button" },
  "xbox-one-x": { sound: "click-key" },
};

/** How a device's keys and buttons are pressed, where that is written down. */
export const pressingOf = (key: string): Pressing | undefined => PRESSINGS[key];

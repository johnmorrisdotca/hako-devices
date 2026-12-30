// The presses of the machines that need no more said than what their keys sound like, listed by that sound: the reader's own keys press the ones with a keyboard. Data only, with no three.js.
import type { Pressing } from "./pressings.ts";

const numpad = (to: (n: number) => string) => Object.fromEntries([...Array(10).keys()].map((n) => [`Numpad${n}`, to(n)]));
/** Both halves of the pairs, and the words a keyboard has its own for. Where a machine has only one of two, the name it lacks presses nothing. */
const DESK = {
  ShiftLeft: "shift", ShiftRight: "shift-right", ControlLeft: "control", ControlRight: "control-right", AltLeft: "alt", AltRight: "alt-right", MetaLeft: "meta", MetaRight: "meta-right", ContextMenu: "menu",
} as const;
/** The home computers' keyboards say return, and have no pad: a reader's number pad is their digits. */
const HOME = { ...DESK, ...numpad(String), ControlRight: "control", Enter: "return", NumpadEnter: "return", AltLeft: "option", MetaLeft: "graph" };
const ENTER = { ...HOME, Enter: "enter", NumpadEnter: "enter" };
const APPLE = { ...HOME, AltLeft: "open-apple", AltRight: "solid-apple", MetaLeft: "open-apple", MetaRight: "solid-apple", Backspace: "delete" };
const APPLE_II = { ...HOME, Backspace: "arrow-left", Equal: "minus", Minus: "colon", Quote: "semicolon" };
const SPECTRUM = { ...ENTER, ShiftLeft: "caps-shift", ShiftRight: "caps-shift-right", ControlLeft: "symbol-shift", ControlRight: "symbol-shift-right", Backspace: "delete", Escape: "break", Tab: "extend" };
const LATE_SPECTRUM = { ...ENTER, ControlLeft: "symbol", ControlRight: "symbol-right", Backspace: "delete", Escape: "break", Tab: "extend" };
const ZX = { ...ENTER, ShiftRight: "shift", Enter: "newline", NumpadEnter: "newline" };
const BBC = { ...HOME, ...numpad((n) => `numpad${n}`), NumpadEnter: "numpad-enter", Equal: "caret", BracketLeft: "at", Quote: "colon", Backspace: "delete", AltLeft: "copy" };
const SIXTEEN = { ...HOME, Escape: "escape", Backspace: "insert-delete", Delete: "insert-delete", Home: "clear-home", AltLeft: "commodore", MetaLeft: "commodore", ArrowUp: "cursor-up", ArrowDown: "cursor-down", ArrowLeft: "cursor-left", ArrowRight: "cursor-right", Quote: "semicolon", Semicolon: "colon", BracketLeft: "at", BracketRight: "plus", CapsLock: "shift-lock", Tab: "run-stop" };
const MSX = { ...HOME, AltLeft: "graph", AltRight: "code", Quote: "quote" };
const LAPTOP = { ...DESK, NumpadEnter: "enter", ...numpad(String) };
const PSION = { ...LAPTOP, Backspace: "delete" };
const IPAD = { ...LAPTOP, ArrowUp: "arrow-up-down", ArrowDown: "arrow-up-down" };
/** A keypad alone: a reader's digits press it, on a row or on a pad. */
const KEYPAD = { ...Object.fromEntries([...Array(10).keys()].map((n) => [`Digit${n}`, `numpad${n}`])), Enter: "return", NumpadEnter: "return", Minus: "numpad-subtract", Equal: "numpad-add", Slash: "numpad-divide" };
const SIGNS = { NumpadAdd: "+", NumpadSubtract: "-", NumpadMultiply: "×", NumpadDivide: "÷", NumpadDecimal: "·", Period: "·", Minus: "-", Slash: "÷", Equal: "=", Enter: "=", NumpadEnter: "=" };
const CALCULATOR = { ...numpad(String), ...SIGNS, Backspace: "ac" };
const WORDED = { ...numpad(String), NumpadAdd: "plus", NumpadSubtract: "minus", NumpadMultiply: "times", NumpadDivide: "divide", NumpadDecimal: "point", Period: "point", Minus: "minus", Slash: "divide", Equal: "equals", Enter: "equals", NumpadEnter: "equals", Backspace: "clear" };
const PHONE = { ...numpad(String), NumpadMultiply: "star", NumpadDivide: "hash", Enter: "navi", NumpadEnter: "navi", Home: "send", End: "end", Backspace: "c", ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
const THUMBS = { ...PHONE, Enter: "enter", NumpadEnter: "enter", ShiftLeft: "shift", ShiftRight: "shift", AltLeft: "alt", Backspace: "delete" };

type Row = readonly [sound: Pressing["sound"], keys: string, typed?: Pressing["typed"]];
const ROWS: readonly Row[] = [
  // keyboards
  ["tactile-key", "next-keyboard", { ...DESK, Backspace: "backspace", Enter: "return", NumpadEnter: "numpad-enter" }],
  ["dome-key", "apple-wireless-keyboard-2003", { ...DESK, Enter: "return", NumpadEnter: "numpad-enter" }],
  ["dome-key", "twentieth-anniversary-keyboard", LAPTOP],
  ["tactile-key", "numeric-keypad-ii", KEYPAD],
  ["thin-key", "smart-keyboard-ipad magic-keyboard-ipad", IPAD],
  ["desk-key", "rpi-500-plus", { ...LAPTOP, MetaLeft: "pi" }],
  // laptops, and the pocket computers with keys like theirs
  ["laptop-key", "surface-laptop-13-inch surface-laptop-8th-edition-13-inch surface-laptop-8th-edition-13-8-inch surface-laptop-8th-edition-15-inch surface-laptop-ultra surface-laptop-se dell-xps-13-9343", LAPTOP],
  ["thin-key", "macbook-pro-with-proled-xdr-display-14-inch macbook-pro-with-proled-xdr-display-16-inch", IPAD],
  ["old-laptop-key", "ibm-thinkpad-700c ibm-thinkpad-701c sony-vaio-pcg-505 hp-omnibook-300", LAPTOP],
  ["old-laptop-key", "psion-series-3 psion-series-5 psion-revo psion-series-7", PSION],
  ["thumb-key", "psion-organiser psion-organiser-ii", { ShiftLeft: "shift", ShiftRight: "shift", Backspace: "del", Enter: "exe", NumpadEnter: "exe", Escape: "on", ArrowLeft: "left", ArrowRight: "right" }],
  ["calculator-key", "casio-sf-4000", { ...LAPTOP, ...numpad((n) => `${n}-pad`), NumpadAdd: "+-pad", NumpadSubtract: "--pad", NumpadMultiply: "×-pad", NumpadDivide: "÷-pad", NumpadDecimal: "·-pad", NumpadEnter: "=-pad", Equal: "=-pad" }],
  // home computers
  ["desk-key", "apple-ii", APPLE_II],
  ["desk-key", "apple-iie apple-iic apple-iic-plus apple-iii", APPLE],
  ["desk-key", "bbc-micro-model-b bbc-master-128 acorn-electron", BBC],
  ["desk-key", "commodore-16", SIXTEEN],
  ["desk-key", "commodore-65-prototype", { ...SIXTEEN, AltLeft: "alt", Quote: "semicolon", Tab: "tab", CapsLock: "caps-lock", BracketRight: "asterisk", Equal: "minus", Minus: "plus" }],
  ["desk-key", "commodore-plus-4 amstrad-cpc-464 amstrad-cpc-6128 atari-falcon030 acorn-archimedes-a3000", HOME],
  ["desk-key", "atari-1040st", { ...HOME, AltLeft: "alternate" }],
  ["desk-key", "trs-80-model-i trs-80-color-computer", { ...ENTER, Escape: "break", Backspace: "arrow-left" }],
  ["desk-key", "trs-80-model-100 sinclair-ql", ENTER],
  ["flat-key", "zx80 zx81", ZX],
  ["dome-key", "zx-spectrum-plus zx-spectrum-128", SPECTRUM],
  ["dome-key", "zx-spectrum-plus2 zx-spectrum-plus3", LATE_SPECTRUM],
  ["desk-key", "philips-vg-8020 yamaha-cx5m sony-hitbit-hb-75 sony-hb-f1 panasonic-fs-a1 panasonic-fs-a1gt-turbor sc-3000", MSX],
  ["desk-key", "apple-i osborne-1 compaq-portable", { ...LAPTOP, ...numpad((n) => `numpad${n}`), Enter: "return", NumpadEnter: "return" }],
  ["desk-key", "kaypro-ii", { ...LAPTOP, ...numpad((n) => `numpad${n}`), Enter: "return", NumpadEnter: "numpad-enter" }],
  ["old-laptop-key", "toshiba-t1100", { ...LAPTOP, Enter: "return", NumpadEnter: "enter" }],
  // calculators
  ["calculator-key", "ti-sr-50 busicom-141-pf hp-9100a"],
  ["calculator-key", "sinclair-executive casio-ca-53w casio-fx-82a", CALCULATOR],
  ["calculator-key", "casio-fx-7000g", { ...CALCULATOR, Enter: "exe", NumpadEnter: "exe" }],
  ["calculator-key", "sharp-el-8 canon-pocketronic bowmar-901b", WORDED],
  ["dome-key", "hp-48gx", { ...WORDED, NumpadAdd: "add", NumpadSubtract: "subtract", NumpadMultiply: "multiply", Enter: "enter", NumpadEnter: "enter", Backspace: "back" }],
  ["dome-key", "ti-nspire ti-nspire-cx", Object.fromEntries([..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((letter) => [`Key${letter}`, `letter-${letter}`]))],
  ["wheel", "curta-type-ii"],
  // phones and organisers
  ["phone-key", "nokia-n80 nokia-n90 nokia-n91 nokia-n93 nokia-n95 siemens-s10 siemens-s35 siemens-sl55 siemens-sx1 ericsson-t28 ericsson-t39 ericsson-t18 mobira-cityman-900", PHONE],
  ["thumb-key", "nokia-n97 nokia-n900 siemens-sk65 sony-ericsson-p910 sony-ericsson-xperia-x1 htc-dream", THUMBS],
  ["phone-key", "nokia-5800-xpressmusic nokia-n8 sony-ericsson-p800 kyocera-qcp-6035 nokia-770-internet-tablet"],
  ["pad-button", "sony-ericsson-xperia-play"],
  ["pad-button", "visor-prism visor-edge visor-neo visor-pro palm-tx tungsten-t5 compaq-ipaq-h3600 sharp-zaurus-sl-5500"],
  ["slide-switch", "messagepad-110 messagepad-120 messagepad-130"],
  // the side keys of phones, tablets, watches and readers
  ["click-key", `iphone-1st-generation iphone-3g iphone-4 iphone-4s iphone-5 iphone-5c iphone-5s iphone-6 iphone-6-plus iphone-6s iphone-6s-plus iphone-7 iphone-7-plus iphone-8 iphone-8-plus iphone-x iphone-xs iphone-xs-max iphone-xr
    iphone-11 iphone-11-pro iphone-11-pro-max iphone-12 iphone-12-mini iphone-12-pro iphone-12-pro-max iphone-13 iphone-13-mini iphone-13-pro iphone-13-pro-max iphone-14 iphone-14-plus iphone-14-pro iphone-14-pro-max iphone-15 iphone-15-plus iphone-15-pro iphone-15-pro-max
    iphone-16 iphone-16-plus iphone-16-pro iphone-16-pro-max iphone-16e iphone-17 iphone-air iphone-17-pro iphone-17-pro-max iphone-18-pro iphone-18-pro-max iphone-duo motorola-edge-2025 nokia-x30 nokia-xr21 samsung-galaxy-fold samsung-galaxy-z-flip google-pixel-11-pro-fold ericsson-r380`],
  ["click-key", "ipad-1st-generation ipad-2 ipad-3rd-generation ipad-4th-generation ipad-mini-1st-generation ipad-air-1st-generation ipad-mini-2 ipad-air-2 ipad-mini-4 ipad-5th-generation ipad-7th-generation ipad-9th-generation ipad-air-3rd-generation ipad-mini-5th-generation"],
  ["click-key", `apple-watch-series-1-38-mm apple-watch-series-1-42-mm apple-watch-series-2-38-mm apple-watch-series-2-42-mm apple-watch-series-3-38-mm apple-watch-series-3-42-mm apple-watch-series-4-40-mm apple-watch-series-4-44-mm apple-watch-series-6-40-mm apple-watch-series-6-44-mm apple-watch-series-7-41-mm apple-watch-series-7-45-mm
    apple-watch-series-10-42-mm apple-watch-series-10-46-mm apple-watch-series-12-42-mm apple-watch-series-12-46-mm apple-watch-se-3-40-mm apple-watch-se-3-44-mm apple-watch-ultra-49-mm apple-watch-ultra-2-49-mm apple-watch-ultra-4-49-mm`],
  ["click-key", "amazon-kindle-paperwhite amazon-kindle-oasis-2017 amazon-kindle-scribe nook-1st-edition kobo-ereader"],
  // things held for playing
  ["pad-button", "nintendo-64-controller game-boy-dmg-01 game-boy-pocket-mgb-001 game-boy-color-cgb-001 game-gear nintendo-ds-ntr-001 nintendo-3ds-ctr-001 nes-controller super-famicom-controller famicom-controller-1 famicom-controller-2 microvision pc-engine-gt-turboexpress pc-engine-lt mega-jet ique-player entex-adventure-vision tiger-r-zone tiger-game-com panic-playdate analogue-pocket tapwave-zodiac"],
  ["pad-button", "valve-steam-deck-oled asus-rog-ally asus-rog-ally-x lenovo-legion-go msi-claw nintendo-switch-oled-model apple-remote-2nd-generation"],
  // consoles
  ["slide-switch", "atari-5200-four-port atari-7800 amiga-cd32 av-famicom-hvc-101 pc-engine-supergrafx pc-engine-shuttle super-famicom-jr-shvc-101 fairchild-channel-f coleco-telstar odyssey-100 odyssey-200 color-tv-game-racing-112 computer-tv-game apple-bandai-pippin"],
  ["click-key", "pc-fx pc-engine-duo-turboduo pc-engine-duo-r pc-engine-duo-rx mega-cd-sega-cd-model-2 magnavox-odyssey2-philips-videopac-g7000 sharp-twin-famicom panasonic-q neo-geo-aes neo-geo-cdz neo-geo-cd-top-loader neo-geo-cd-front-loader atari-xegs wondermega atari-jaguar-cd sharp-famicom-titler teradrive saturn-model-2 famicom-disk-system sharp-nintendo-television-c1-nes-tv atari-home-pong pc-engine-cd-rom2-unit 3do-goldstar-gdo-101 pico psx-desr playstation-5-slim playstation-5-slim-digital-edition nintendo-64dd"],
  ["calculator-key", "colecovision intellivision-ii bally-astrocade"],
  // computers with a drive's catch and a switch
  ["click-key", "amiga-2000 amiga-3000 amiga-4000 philips-nms-8250 sharp-x68000 cdtv"],
  ["slide-switch", "ibm-pcjr ibm-5150 ibm-5160 ibm-5170 mits-altair-8800 imsai-8080"],
  // players and cameras
  ["tape-key", "sony-wm-20 sony-wm-dd"],
  ["click-key", "rio-pmp300 sony-d-ne1 sony-mz-1 creative-nomad-jukebox creative-zen-micro iriver-h320 sandisk-sansa-clip apple-quicktake-100-plus apple-quicktake-150 apple-quicktake-200"],
  // things on a desk
  ["click-key", "silentype dot-matrix-printer next-color-printer apple-scanner amazon-echo rpi-pico-2-w drobo-5n apple-magic-trackpad-1st-generation apple-magic-trackpad-2nd-generation apple-magic-trackpad-3rd-generation"],
  ["old-mouse", "next-mouse"],
  ["click-key", "apple-studio-display-17-inch-crt apple-high-resolution-monochrome-monitor macintosh-21-inch-color-display apple-basic-color-monitor apple-multiple-scan-17-display apple-multiple-scan-15av-display apple-multiple-scan-1705-display apple-multiple-scan-720-display applevision-1710av-display apple-colorsync-av-applevision-750av-display"],
  ["flat-key", "yubikey-5c-nano yubikey-5-nfc yubikey-5c-nfc yubikey-5c yubikey-5ci yubikey-bio yubikey-c-bio yubikey-4 yubikey-neo yubikey-4-nano yubikey-5-nano"],
];

export const MORE_PRESSINGS: Readonly<Record<string, Pressing>> = Object.fromEntries(ROWS.flatMap(([sound, keys, typed]) => keys.split(/\s+/).map((key) => [key, typed ? { sound, typed } : { sound }])));

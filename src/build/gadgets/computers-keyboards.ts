// Home computers built into their keyboards, drawn from photographs: the Commodore Plus/4, TRS-80 Model I and Model 100, Amstrad CPC 464 and Apple III.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, type place, sheet } from "../solid.ts";
import { keyboard } from "./apple-keyboards.ts";
import { at, back, front, slab, sockets, top } from "./consoles-later.ts";
import { printed } from "./printed.ts";

export type On = (x: number, z: number, lift?: number) => ReturnType<typeof place>;
export const flat = (mat: Material, frame: ReturnType<typeof place>, w: number, d: number, r = 1.5, lift = 0.15): Piece => sheet(mat, at(0, 0, w, d, r), frame, { weight: 0.45, lift });
/** The same, left out of the flat drawing: ribs, stripes and the rims of keys. */
export const fleck = (mat: Material, frame: ReturnType<typeof place>, w: number, d: number, r = 1, lift = 0.15): Piece => sheet(mat, at(0, 0, w, d, r), frame, { weight: 0, lift, only: "mesh" });
/** A key standing on the slope of a case, in a colour of its own. */
export const cap = (mat: Material, on: On, x: number, z: number, w: number, d: number, name: string): Piece[] => [
  fleck("plastic-char", on(x, z), w + 2.4, d + 2.4, 1.5, 0.3),
  sheet(mat, at(0, 0, w, d, 0), on(x, z, 4.5), { weight: 0.5, press: { names: [name], travel: 2 } }),
];

export function plusFour(): Gadget {
  const dark = "console-ash";
  return keyboard({
    size: [318, 196, 24, 52], corner: 6, body: dark, caps: "console-cream", well: "plastic-char", shape: { high: 7, side: 2, front: 2.6, back: 1.2, dish: 0.6, round: 1.4 }, travel: 3, legends: "commodore", unit: 17.4,
    blocks: [{ x: -2, z: 38, across: 17, rows: [
      "escape backquote 1 2 3 4 5 6 7 8 9 0 minus equal backslash home backspace",
      "control:1.5 q w e r t y u i o p bracket-left bracket-right tab return:1.5",
      "caps-lock:1.75 a s d f g h j k l semicolon quote slash-back return-low:1.75 _1",
      "command shift:1.5 z x c v b n m comma period slash shift-right:1.5 _2",
      "_3.5 space:9 _4.5",
    ] }],
    extra: (on) => [
      // the four long function keys and the ribbed vents behind them
      ...[0, 1, 2, 3].flatMap((i) => cap("console-mist", on, -108 + i * 34, -22, 30, 9, `f${i + 1}`)),
      ...Array.from({ length: 44 }, (_, i) => fleck("hole", on(-150 + i * 7, -74), 3, 30, 1, 0.2)),
      ...["band-red", "console-yellow", "console-green", "console-blue"].map((mat, i) => fleck(mat as Material, on(-24 + i * 13, -45), 12, 7, 0.5, 0.25)),
      ...printed("console-white", "commodore", 8, on(-72, -45, 0.4)),
      ...printed("console-white", "plus/4", 8, on(62, -45, 0.4)),
      ...cap("console-mist", on, 128, 46, 14, 14, "arrow-up"), ...cap("console-mist", on, 128, 74, 14, 14, "arrow-down"),
      ...cap("console-mist", on, 114, 60, 14, 14, "arrow-left"), ...cap("console-mist", on, 142, 60, 14, 14, "arrow-right"),
    ],
  });
}

export function trs80ModelOne(): Gadget {
  return keyboard({
    size: [420, 208, 36, 82], corner: 12, body: "console-silver", caps: "console-coal", well: "console-night", plate: false, shape: { high: 8, side: 2.4, front: 3, back: 1.4, dish: 0.6, round: 1.2 }, travel: 3.5, legends: "compact",
    blocks: [
      { x: -44, z: 24, across: 14, rows: [
        "1 2 3 4 5 6 7 8 9 0 minus semicolon break _1",
        "arrow-up q w e r t y u i o p quote arrow-left arrow-right",
        "arrow-down a s d f g h j k l equal _1.5 clear _0.5",
        "shift:1.5 z x c v b n m comma period slash shift-right:1.5 _1",
        "_2.5 space:8 _3.5",
      ] },
      { x: 148, z: 14, across: 3, rows: ["numpad7 numpad8 numpad9", "numpad4 numpad5 numpad6", "numpad1 numpad2 numpad3", "numpad0 numpad-decimal _1"] },
      // the two keys in cream
      { x: 46.4, z: 24, across: 1.5, caps: "console-cream", rows: ["enter:1.5"] },
      { x: 167, z: 42.6, across: 1, caps: "console-cream", rows: ["numpad-enter"] },
    ],
    extra: (on, rise) => [
      flat("console-grey", on(0, 14, -0.4), 396, 142, 8, 0.45),
      ...Array.from({ length: 30 }, (_, i) => fleck("hole", on(-90 + i * 8, -86), 3.4, 18, 1.4, 0.2)),
      flat("console-pale", on(-52, -44), 76, 12, 1, 0.8),
      flat("console-pale", on(34, -44), 70, 12, 1, 0.8),
      ...printed("console-night", "Radio Shack", 6.5, on(-52, -44, 1.2)),
      ...printed("console-night", "TRS-80", 7, on(34, -44, 1.2)),
      flat("led-red", on(98, 68), 5, 5, 2.5, 0.8),
      ...sockets("din-5", [back(-60, rise(-104) / 2, -104.1), back(-30, rise(-104) / 2, -104.1), back(0, rise(-104) / 2, -104.1)]),
    ],
  });
}

export function trs80ModelHundred(): Gadget {
  return keyboard({
    size: [300, 215, 28, 50], corner: 8, body: "console-pale", caps: "console-coal", well: "plastic-char", shape: { high: 6, side: 1.8, front: 2.2, back: 1.2, dish: 0.5, round: 1.4 }, travel: 2.5, legends: "compact", unit: 18.4,
    blocks: [{ x: 0, z: 46, across: 14.5, rows: [
      "escape 1 2 3 4 5 6 7 8 9 0 minus equal backspace:1.5",
      "tab:1.5 q w e r t y u i o p bracket-left enter:2",
      "control:1.75 a s d f g h j k l semicolon quote enter-low:1.75 _0",
      "shift:2.25 z x c v b n m comma period slash shift-right:2.25",
      "caps-lock:1.5 graph:1.5 space:7 code:1.5 num:1.5 _1.5",
    ] }],
    extra: (on, rise) => [
      // the screen in its dark frame, the row of small keys under it and the maker's plate
      flat("console-night", on(-28, -52), 222, 78, 3, 0.25),
      flat("lcd-grey", on(-28, -52), 198, 58, 1, 0.5),
      ...Array.from({ length: 8 }, (_, i) => cap("console-night", on, -122 + i * 26, -3, 20, 8, `f${i + 1}`)).flat(),
      flat("console-night", on(116, -68), 44, 26, 2, 0.25),
      ...printed("console-white", "Radio Shack", 4.6, on(116, -73, 0.6)),
      ...printed("console-white", "TRS-80", 6, on(116, -63, 0.6)),
      ...printed("console-night", "MODEL 100", 5, on(-100, -97, 0.4)),
      ...printed("console-night", "PORTABLE COMPUTER", 3.6, on(20, -97, 0.4)),
      ...sockets("db-25", [back(-60, rise(-107) / 2, -107.6)]),
      ...sockets("din-8", [back(20, rise(-107) / 2, -107.6), back(60, rise(-107) / 2, -107.6)]),
    ],
  });
}

export function cpc464(): Gadget {
  return keyboard({
    size: [572, 178, 34, 62], corner: 8, body: "console-ash", caps: "console-coal", well: "console-night", shape: { high: 8, side: 2.3, front: 3, back: 1.3, dish: 0.6, round: 0.4 }, travel: 3, legends: "compact", unit: 18,
    blocks: [
      { x: -120, z: 16, across: 15.5, rows: [
        "_1 1 2 3 4 5 6 7 8 9 0 minus equal clear delete",
        "_1.5 q w e r t y u i o p bracket-left bracket-right _1.5",
        "_1.75 a s d f g h j k l semicolon quote backslash _1.75",
        "shift:2.25 z x c v b n m comma period slash shift-right:2 _1.25",
        "control:2.25 copy:1.25 _10.5 _1.5",
      ] },
      { x: 66, z: 16, across: 3, rows: ["f7 f8 f9", "f4 f5 f6", "f1 f2 f3", "f0 numpad-decimal numpad-enter"] },
    ],
    extra: (on) => [
      // the coloured keys, the name strip and the tape deck with its row of keys
      ...cap("band-red", on, -250, -20, 17, 17, "escape"),
      ...cap("console-green", on, -245, -2, 26, 17, "tab"), ...cap("console-green", on, -243, 16, 31, 17, "caps-lock"),
      ...cap("console-blue", on, 2, -2, 26, 33, "return"), ...cap("console-blue", on, -124, 52, 146, 17, "space"), ...cap("console-green", on, 4, 52, 48, 17, "enter"),
      flat("console-slate", on(-196, -58), 118, 14, 1),
      ...printed("console-white", "AMSTRAD", 10, on(-196, -58, 0.5)),
      ...printed("console-white", "CPC 464", 8, on(-60, -58, 0.5), { only: "mesh" }),
      ...printed("console-pale", "64K", 6, on(46, -58, 0.5), { only: "mesh" }),
      flat("console-night", on(186, -14), 146, 126, 6, 0.2),
      slab("console-slate", at(186, -30, 118, 66, 4), 40, 61, 2),
      flat("black-glass", on(186, -28, 9), 74, 24, 2, 0.3),
      ...["arrow-left", "arrow-down", "arrow-right"].flatMap((name, i) => cap("console-coal", on, 48 + i * 18, 52, 16, 16, name)),
      ...printed("console-white", "DATACORDER", 5, on(186, -52, 9.4), { only: "mesh" }),
      ...["rec", "play", "rew", "forward", "stop", "pause"].flatMap((name, i) => cap(i === 0 ? "band-red" : "console-slate", on, 132 + i * 21.6, 52, 19, 24, name)),
    ],
  });
}

export function appleThree(): Gadget {
  const beige = "console-buff";
  const keys = keyboard({
    size: [440, 182, 30, 58], corner: 8, body: beige, caps: "console-brown", well: "plastic-char", shape: { high: 8.6, side: 2.4, front: 3.2, back: 1.4, dish: 0.8, round: 1.2 }, travel: 3.5, legends: "compact", unit: 18.6,
    blocks: [
      { x: -52, z: 6, across: 15, rows: [
        "escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash backspace",
        "tab:1.5 q w e r t y u i o p bracket-left bracket-right _1.5",
        "control:1.75 a s d f g h j k l semicolon quote return:2.25",
        "shift:2.25 z x c v b n m comma period slash shift-right:2.75",
        "caps-lock:1.5 _1.5 space:8.5 open-apple solid-apple _1.5",
      ] },
      { x: 148, z: 6, across: 4, rows: ["numpad7 numpad8 numpad9 numpad-subtract", "numpad4 numpad5 numpad6 arrow-up", "numpad1 numpad2 numpad3 arrow-down", "numpad0:2 numpad-decimal enter"] },
    ],
  });
  const h = 128;
  return {
    pieces: [
      ...keys.pieces,
      // the raised case behind the keys, with the name plate on the left and the drive on the right
      slab(beige, at(0, -226, 440, 270, 8), 3, h, 4),
      flat("plastic-char", front(-118, 96, -91), 96, 24, 2, 0.3),
      ...printed("console-white", "apple ///", 13, front(-118, 96, -90.4)),
      flat("console-night", front(118, 84, -91), 160, 42, 2, 0.3),
      flat("hole", front(118, 84, -91), 140, 5, 1, 0.5),
      flat("console-coal", front(118, 84, -91), 34, 30, 2, 0.6),
      flat("led-red", front(40, 70, -91), 5, 5, 2.5, 0.6),
      ...Array.from({ length: 20 }, (_, i) => fleck("hole", top(-190 + i * 9, h + 0.1, -300), 3.4, 90, 1.4, 0.15)),
      ...sockets("db-25", [back(-150, 50, -361.1), back(-80, 50, -361.1)]),
      ...sockets("de-9", [back(0, 50, -361.1), back(40, 50, -361.1)]),
      ...sockets("db-19", [back(100, 50, -361.1)]),
      ...sockets("rca", [back(160, 50, -361.1)]),
      ...sockets("mains-c14", [back(-200, 40, -361.1)]),
    ],
  };
}

const ST_ROWS = [
  "escape 1 2 3 4 5 6 7 8 9 0 minus equal backquote backspace:1.5",
  "tab:1.5 q w e r t y u i o p bracket-left bracket-right delete _0.5",
  "control:1.75 a s d f g h j k l semicolon quote return:1.75 backslash",
  "shift:2.25 z x c v b n m comma period slash shift-right:2.25 _1",
  "_1.5 option:1.5 space:8.5 caps-lock:1.5 _2.5",
] as const;

export function cpc6128(): Gadget {
  return keyboard({
    size: [512, 176, 28, 48], corner: 6, body: "console-ash", caps: "console-bone", well: "console-night", shape: { high: 7.4, side: 2.2, front: 2.8, back: 1.2, dish: 0.6, round: 0.6 }, travel: 3, legends: "compact", unit: 18,
    blocks: [
      { x: -70, z: 18, across: 15.5, rows: ST_ROWS },
      { x: 104, z: 18, across: 3, rows: ["f7 f8 f9", "f4 f5 f6", "f1 f2 f3", "f0 arrow-up numpad-decimal", "arrow-left arrow-down arrow-right"] },
    ],
    extra: (on) => [
      // the panel over the disc drive on the right, with its tables of colours
      flat("console-night", on(196, -8), 108, 140, 4, 0.2),
      ...[-46, -34, -22, 6, 18, 30].map((z) => fleck("console-grey", on(196, z), 92, 3, 0.5, 0.4)),
      ...printed("console-white", "CPC6128", 7, on(212, 54, 0.6)),
      ...printed("console-white", "AMSTRAD", 8, on(-196, -62, 0.5)),
      ...printed("console-pale", "128K", 6, on(-124, -62, 0.5), { only: "mesh" }),
      ...["band-red", "console-green", "console-blue"].map((mat, i) => fleck(mat as Material, on(70 + i * 12, -66), 11, 5, 0.5, 0.25)),
      flat("hole", front(196, 20, 88.2), 90, 4, 1, 0.3),
    ],
  });
}

export function spectrumPlusTwo(): Gadget {
  return keyboard({
    size: [436, 176, 30, 50], corner: 6, body: "console-ash", caps: "console-grey", well: "console-night", shape: { high: 6.6, side: 2, front: 2.4, back: 1.2, dish: 0.4, round: 0.6 }, travel: 3, legends: "compact", unit: 18,
    blocks: [{ x: -62, z: 22, across: 15, rows: [
      "true-video inverse-video 1 2 3 4 5 6 7 8 9 0 break _1",
      "delete graph q w e r t y u i o p enter:2",
      "extend:1.75 edit a s d f g h j k l enter-low:2.25",
      "caps-lock:2.25 z x c v b n m period shift-right:2.75 _1",
      "symbol semicolon quote arrow-left arrow-right space:5.5 arrow-up arrow-down comma symbol-right _0.5",
    ] }],
    extra: (on) => [
      // the tape deck: its window, the striped name and the row of keys
      flat("console-night", on(146, -30), 122, 72, 4, 0.2),
      flat("black-glass", on(146, -42), 80, 30, 2, 0.4),
      ...["band-red", "console-yellow", "console-green", "console-aqua"].map((mat, i) => fleck(mat as Material, on(146, -12 + i * 3.4), 116, 3, 0.3, 0.45)),
      ...printed("console-white", "DATACORDER", 8, on(146, -8, 0.8)),
      ...["rec", "play", "rew", "forward", "stop", "pause"].flatMap((name, i) => cap(i === 0 ? "band-red" : "console-night", on, 96 + i * 20, 56, 18, 22, name)),
      ...printed("band-red", "sinclair", 11, on(-166, -52, 0.5)),
      ...printed("band-red", "128K", 8, on(10, -52, 0.5)),
      ...printed("console-white", "ZX Spectrum +2", 8, on(66, -68, 0.5), { only: "mesh" }),
    ],
  });
}

export function spectrumPlusThree(): Gadget {
  return keyboard({
    size: [436, 172, 28, 46], corner: 6, body: "console-pitch", caps: "console-coal", well: "console-night", shape: { high: 6.6, side: 2, front: 2.4, back: 1.2, dish: 0.4, round: 0.6 }, travel: 3, legends: "compact", unit: 18,
    blocks: [{ x: -62, z: 16, across: 15, rows: [
      "true-video inverse-video 1 2 3 4 5 6 7 8 9 0 break _1",
      "delete graph q w e r t y u i o p enter:2",
      "extend:1.75 edit a s d f g h j k l enter-low:2.25",
      "caps-lock:2.25 z x c v b n m period shift-right:2.75 _1",
      "symbol semicolon quote arrow-left arrow-right space:5.5 arrow-up arrow-down comma symbol-right _0.5",
    ] }],
    extra: (on) => [
      flat("console-night", on(148, -6), 118, 136, 4, 0.2),
      ...printed("band-red", "128K", 18, on(148, -30, 0.6)),
      ...["console-blue", "console-aqua", "console-yellow", "band-red"].map((mat, i) => fleck(mat as Material, on(148, -6 + i * 3.4), 110, 3, 0.3, 0.45)),
      ...printed("console-white", "FDD", 12, on(148, 20, 0.6)),
      flat("hole", front(148, 17, 86.2), 92, 4, 1, 0.3),
      ...printed("band-red", "sinclair", 11, on(-166, -58, 0.5)),
      ...printed("console-white", "ZX Spectrum +3", 8, on(146, -66, 0.6), { only: "mesh" }),
    ],
  });
}

export function falcon(): Gadget {
  const grey = "plastic-mid-grey";
  return keyboard({
    size: [470, 312, 34, 62], corner: 7, body: grey, caps: "stone-shade", well: "plastic-char", shape: { high: 7.4, side: 2.2, front: 2.8, back: 1.2, dish: 0.6, round: 0.6 }, travel: 3, legends: "compact", unit: 17.6,
    blocks: [
      { x: -84, z: 80, across: 15.5, rows: ST_ROWS },
      { x: 92, z: 62, across: 3, rows: ["insert help undo", "home arrow-up clear", "arrow-left arrow-down arrow-right"] },
      { x: 172, z: 80, across: 4, rows: ["numpad-left numpad-right numpad-divide numpad-multiply", "numpad7 numpad8 numpad9 numpad-subtract", "numpad4 numpad5 numpad6 numpad-add", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal _1"] },
    ],
    extra: (on) => [
      // the ribbed cover over the back half and the row of slanted function keys
      flat(grey, on(0, -90), 448, 112, 5, 0.2),
      ...Array.from({ length: 50 }, (_, i) => fleck("console-stone", on(-216 + i * 8.8, -90), 1.6, 108, 0.4, 0.4)),
      ...Array.from({ length: 10 }, (_, i) => cap("console-pale", on, -200 + i * 30, -4, 26, 13, `f${i + 1}`)).flat(),
      ...printed("console-white", "ATARI", 11, on(148, -10, 0.6)),
      ...printed("console-white", "FALCON 030", 8, on(196, 6, 0.6)),
    ],
  });
}

export function colorComputer(): Gadget {
  return keyboard({
    size: [368, 328, 26, 72], corner: 9, body: "console-pale", caps: "console-cream", well: "console-night", shape: { high: 7, side: 2, front: 2.6, back: 1.2, dish: 0.6, round: 0.6 }, travel: 3, legends: "compact", unit: 18,
    blocks: [{ x: 0, z: 90, across: 15, rows: [
      "_0.5 1 2 3 4 5 6 7 8 9 0 minus at break _1",
      "arrow-up q w e r t y u i o p arrow-left arrow-right _0.5",
      "arrow-down a s d f g h j k l semicolon enter:1.5 clear",
      "_0.5 shift:1.5 z x c v b n m comma period slash shift-right:1.5 _1",
      "_3 space:8 _4",
    ] }],
    extra: (on) => [
      // the black surround of the keys, inside the thin line moulded in the case
      fleck("console-mist", on(0, 86), 340, 150, 12, 0.04), fleck("console-pale", on(0, 86), 336, 146, 10, 0.07),
      flat("console-night", on(0, 86), 316, 128, 8, 0.1),
      flat("console-night", on(-10, 8), 150, 14, 1, 0.3),
      ...printed("console-white", "Radio Shack", 7, on(-40, 8, 0.6)),
      ...printed("console-white", "TRS-80", 7, on(40, 8, 0.6)),
      ...Array.from({ length: 12 }, (_, i) => fleck("hole", on(146, -140 + i * 8), 54, 3, 1, 0.2)),
      ...["band-red", "console-green", "console-blue"].map((mat, i) => fleck(mat as Material, on(-34 + i * 12, -8), 11, 6, 0.5, 0.3)),
    ],
  });
}

export const KEYBOARD_COMPUTERS = {
  "commodore-plus-4": plusFour,
  "trs-80-model-i": trs80ModelOne,
  "trs-80-model-100": trs80ModelHundred,
  "amstrad-cpc-464": cpc464,
  "apple-iii": appleThree,
  "amstrad-cpc-6128": cpc6128,
  "zx-spectrum-plus2": spectrumPlusTwo,
  "zx-spectrum-plus3": spectrumPlusThree,
  "atari-falcon030": falcon,
  "trs-80-color-computer": colorComputer,
};

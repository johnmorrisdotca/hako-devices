// Odd ones out, drawn from photographs: the 64DD, the OLED Switch, a Fire TV pendant, the Pi 500+, two Kindles and a Drobo.
// Sizes are in millimetres: across from the middle, up from the table, towards the viewer.
import * as THREE from "three";
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { own } from "../ports-own.ts";
import { circle, facing, type Gadget, lit, moveAll, type Piece, place, roundRect, sheet, stud, wire } from "../solid.ts";
import { at, back, feet, front, slab, sockets, top, vents } from "./consoles-later.ts";
import { computerSpace } from "./computer-space.ts";
import { invadersTable } from "./invaders-table.ts";
import { pong } from "./pong.ts";
import { asteroids } from "./asteroids.ts";
import { liteBrite } from "./lite-brite.ts";
import { plate } from "./flat-shell.ts";
import { deck } from "./handhelds-pda.ts";
import { quest2, quest3, quest3s, riftCv1 } from "./headsets.ts";
import { megapixelColorDisplay, nextColorPrinter, nextDimension, nextMouse } from "./next-gear.ts";
import { shieldTvPro } from "./shield-tv.ts";
import { panel } from "./case-ports.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

export function nintendo64dd(): Gadget {
  const dark = "console-night";
  return {
    pieces: [
      slab(dark, at(0, 0, 252, 180, 26), 10, 58, 4),
      slab("console-coal", at(0, 0, 240, 170, 24), 56, 68, 5),
      ...[-1, 1].flatMap((i) => [-1, 1].map((k): Piece => slab(dark, at(i * 110, k * 76, 40, 40, 18), 0, 34, 3))),
      // the slot for the disks and its eject button
      body("console-pitch", plate(-92, 18, 82, 50, 5, 3), 88, 92, { front: 2, steps: 2 }, place(), {}),
      ...own(roundRect(150, 14, 3), front(-7, 34, 92), { deep: 6, weight: 0.5, lift: 0.3 }),
      stud("console-mist", 9, 6, 2, front(62, 34, 92), { press: { names: ["eject"], travel: 2 } }, 24),
      // the plug that joins the console above, and the two posts that hold it
      slab("console-pitch", at(8, -30, 104, 26, 3), 67, 76, 1.5),
      ...own(at(8, -30, 88, 8, 1), facing.top(0, 76, 0), { pins: [25, 25], deep: 4, weight: 0.5, lift: 0.1 }),
      ...[-1, 1].flatMap((x): Piece[] => [
        stud("console-coal", 9, 4, 1.5, top(x * 98, 68, 34), {}, 24),
        stud("console-pitch", 4.5, 10, 1.5, top(x * 98, 72, 34), {}, 20),
        stud("plate-gold", 4, 1, 0.4, top(x * 62, 68, -18), {}, 16),
      ]),
      wire("console-pitch", [[-70, 68.6, -84], [-70, 68.6, -44], [-52, 68.6, -20], [-52, 68.6, 6]], 3, {}, 24, 6),
      ...printed("console-mist", "Nintendo 64DD", 6, top(0, 68.2, 62), { only: "mesh" }),
      vents(dark, 8, 7, 3, 30, place(-126.2, 34, -20, 0, -90, 0)),
      vents(dark, 8, 7, 3, 30, place(126.2, 34, -20, 0, 90, 0)),
    ],
  };
}

export function switchOled(): Gadget {
  const white = "console-white";
  const pad = (side: -1 | 1): Piece[] => {
    const x = side * 103.5;
    const radii: [number, number, number, number] = side < 0 ? [16, 2, 2, 16] : [2, 16, 16, 2];
    const stickY = side < 0 ? 76 : 40;
    const keysY = side < 0 ? 46 : 74;
    return [
      body(white, plate(x - 17.5, 0, x + 17.5, 102, radii, 8), -7, 7, { front: 3, back: 4, steps: 4 }, place(), { plain: true }),
      stud("plastic-black", 10.5, 3, 1, front(x, stickY, 7), {}, 28),
      stud("plastic-char", 7.6, 5, 1.6, front(x, stickY, 10), { press: { names: [side < 0 ? "stick-left" : "stick-right"], travel: 0.8 } }, 28),
      ...([[0, 9], [9, 0], [0, -9], [-9, 0]] as const).map(([a, b], i): Piece => stud("plastic-black", 3.8, 2, 0.8, front(x + a, keysY + b, 7), { press: { names: [`${side < 0 ? "way" : "key"}-${i + 1}`], travel: 0.6 } }, 20)),
      ...(side < 0
        ? [sheet("plastic-black", roundRect(7.5, 2.2, 1), front(x + 9, 93, 7), { weight: 0.3, lift: 0.3 }), sheet("plastic-black", roundRect(6.4, 6.4, 1.4, 3), front(x + 5, 20, 7), { weight: 0.4, lift: 0.3 })]
        : [sheet("plastic-black", roundRect(7.5, 2.2, 1), front(x - 9, 93, 7), { weight: 0.3, lift: 0.3 }), sheet("plastic-black", roundRect(2.2, 7.5, 1), front(x - 9, 93, 7), { weight: 0.3, lift: 0.35 }), stud("plastic-black", 4, 1.4, 0.5, front(x - 5, 20, 7), {}, 20)]),
    ];
  };
  return {
    pieces: [
      body("matte-black", plate(-86, 0, 86, 102, 2, 2), -7, 6.2, { front: 1, back: 2, steps: 2 }, place(), { plain: true }),
      sheet("black-glass", plate(-85, 1.2, 85, 100.8, 2.5, 3), place(0, 0, 6.2), { weight: 0.5, lift: 0.25 }),
      lit(155, 87, front(0, 51, 6.8), { radius: 2 }),
      ...pad(-1),
      ...pad(1),
    ],
  };
}

export function fireTvThird(): Gadget {
  const half = 46.5;
  const diamond: [number, number][] = [[0, half - 4], [-4, half], [-half + 4, 4], [-half, 0], [-half + 4, -4], [-4, -half], [0, -half + 1], [4, -half], [half, 0], [4, half]];
  return {
    pieces: [
      slab("plastic-black", diamond, 0, 15.5, 3.5),
      // the short cable from the far corner, and the plug on its end
      wire("wire-black", [[0, 8, -half + 2], [0, 7, -62], [10, 5, -78], [28, 5, -76], [34, 5, -62]], 3.4, {}, 32, 8),
      slab("plastic-black", at(36, -48, 20, 26, 4), 0, 10, 2),
      slab("steel", at(36, -29, 14, 13, 1), 2.6, 7.4, 0.5),
      ...sockets("micro-usb", [place(25.6, 8, 23.6, 0, 45, 0)]),
      ...printed("case-silver", "amazon", 9, top(0, 15.7, 4), { only: "mesh" }),
    ],
  };
}

export function pi500Plus(): Gadget {
  const shell = "console-silver";
  const [w, d] = [312, 122];
  const plan = plate(-w / 2, -d / 2, w / 2, d / 2, 5, 3);
  const rear = back(0, 13, -d / 2 - 0.1);
  const rows = [
    "escape f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 print delete power",
    "backquote 1 2 3 4 5 6 7 8 9 0 minus equal backspace:2 home",
    "tab:1.5 Q W E R T Y U I O P bracket-left bracket-right backslash:1.5 page-up",
    "caps-lock:1.75 A S D F G H J K L semicolon quote enter:2.25 page-down",
    "shift:2.25 Z X C V B N M comma period slash shift-right:1.75 arrow-up end",
    "control:1.25 fn:1.25 pi:1.25 alt:1.25 space:6.25 alt-right control-right arrow-left arrow-down arrow-right",
  ];
  const words = {
    escape: "ESC", ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`f${i + 1}`, `F${i + 1}`])), print: "PRT", delete: "DEL", power: "PWR",
    minus: "-", equal: "=", backspace: "BKSP", home: "HOME", tab: "TAB", "bracket-left": "[", "bracket-right": "]", backslash: "/", "page-up": "PGUP", "caps-lock": "CAPS", semicolon: ";", quote: "'", enter: "ENTER", "page-down": "PGDN",
    shift: "SHIFT", comma: ",", period: ".", slash: "/", "shift-right": "SHIFT", "arrow-up": "▲", end: "END", control: "CTRL", fn: "FN", pi: "PI", alt: "ALT", "alt-right": "ALT GR", "control-right": "CTRL", "arrow-left": "◀", "arrow-down": "▼", "arrow-right": "▶",
  };
  return {
    pieces: [
      slab(shell, plan, 2, 22, 2.5),
      slab("console-ash", at(0, 3, 298, 104, 3), 21, 22.3, 0.4),
      ...deck("console-white", "console-ash", rows, -148, -36, 18.5, 17, 26, 3.4, words),
      ...panel(rear, shell, plate(-150, -9, 150, 8, 2, 2), [
        ["card", -118, -4], ["power", -92, -3], ["hdmi", -68, -1], ["hdmi", -48, -1], ["usb", -16, -1], ["usb", 4, -1], ["usb", 24, -1], ["network", 52, -1],
      ], 8, [], plate(-150, -9, 150, 8, 2, 2)),
      ...feet(w, d),
    ],
  };
}

function reader(w: number, h: number, shell: Material, t: number): Piece {
  return body(shell, plate(-w / 2, 0, w / 2, h, 6, 5), -t, 0, { front: 1, back: 2, steps: 3 }, place(), { plain: true });
}

export function kindleOasis(): Gadget {
  return {
    pieces: [
      reader(141, 159, "alu-board", 3.6),
      // the thick side that holds the battery, at the right hand
      body("alu-board", plate(24, 0, 70.5, 159, [1, 6, 6, 1], 5), -8.3, -3, { back: 3, steps: 4 }, place(), {}),
      sheet("plastic-black", plate(-69.4, 1.1, 69.4, 157.9, 5, 4), place(0, 0, 0), { weight: 0.5, lift: 0.2 }),
      sheet("pale-glass", roundRect(105, 141, 0.6), front(-10.5, 79.5, 0.3), { weight: 0.6, lift: 0.2 }),
      lit(103, 138, front(-10.5, 79.5, 0.8), { kind: "paper" }),
      ...[93, 68].map((y, i): Piece => body("plastic-char", plate(55, y - 10, 60, y + 10, 2.4, 4), -0.4, 0.8, { front: 0.5, steps: 2 }, place(), { press: { names: [i ? "page-back" : "page-on"], travel: 0.5 } })),
      stud("plastic-black", 3, 2, 0.6, top(46, 159, -5), { press: { names: ["power"], travel: 0.6 } }, 16),
      ...printed("console-mist", "amazon", 10, back(-44, 80, -3.7), { turn: -90, only: "mesh" }),
    ],
  };
}

export function kindleScribe(): Gadget {
  return {
    pieces: [
      reader(196, 230, "alu-board", 5.8),
      sheet("plastic-black", plate(-96.8, 1.2, 96.8, 228.8, 5, 4), place(0, 0, 0), { weight: 0.5, lift: 0.2 }),
      sheet("pale-glass", roundRect(155, 201, 0.8), front(8, 115, 0.3), { weight: 0.6, lift: 0.2 }),
      lit(152, 198, front(8, 115, 0.8), { kind: "paper" }),
      // the pen held to the right edge
      wire("console-lead", [[101, 40, -2.9], [101, 186, -2.9]], 2.9, {}, 4, 24),
      wire("console-ash", [[101, 34, -2.9], [101, 40, -2.9]], 1.9, {}, 2, 16),
      ...sockets("usb-c", [facing.bottom(20, 0, -2.9)]),
      stud("plastic-black", 3.4, 1.6, 0.5, facing.bottom(52, 0, -2.9), { press: { names: ["power"], travel: 0.6 } }, 16),
      ...printed("console-mist", "kindle", 13, back(0, 122, -5.9), { only: "mesh" }),
    ],
  };
}

export function drobo5n(): Gadget {
  const [w, d, h] = [150.3, 262.3, 185.4];
  const face = d / 2;
  return {
    pieces: [
      body("matte-black", plate(-w / 2, 2, w / 2, h, 12, 6), -face, face - 3, { front: 3, back: 4, steps: 3 }, place(), { plain: true }),
      // the glossy cover, the bright strip over it and the row of lights under it
      body("plastic-gloss", plate(-w / 2 + 8, 27, w / 2 - 8, h - 7, 5, 4), face - 3, face, { front: 2, steps: 3 }, place(), {}),
      sheet("case-silver", roundRect(w - 24, 3, 1.4, 3), front(0, h - 10.5, face), { weight: 0.3, lift: 0.3 }),
      ...printed("glass-white", "drobo", 11, front(0, h - 24, face + 0.3), { only: "mesh" }),
      ...[0, 1, 2, 3, 4].map((i): Piece => sheet("led-lime", roundRect(4.4, 17, 2.1, 4), front(w / 2 - 19, h - 24 - i * 28, face), { weight: 0.3, lift: 0.3 })),
      sheet("led-lime", circle(2.4, 16), front(-w / 2 + 20, 15, face - 3), { weight: 0.3, lift: 0.3 }),
      stud("plastic-char", 3.4, 1.4, 0.5, front(-w / 2 + 31, 15, face - 3), {}, 16),
      ...Array.from({ length: 10 }, (_, i): Piece => sheet(i < 4 ? "led-blue" : "console-lead", circle(1.8, 12), front(-24 + i * 7.4, 15, face - 3), { weight: 0.25, lift: 0.3 })),
      // the back: the fan's grille, the network socket, power and its switch
      sheet("hole", circle(52, 48), back(0, 112, -face - 0.1), { weight: 0.6 }),
      ...[14, 26, 38, 50].map((r): Piece => wire("plastic-char", Array.from({ length: 33 }, (_, i): [number, number, number] => [r * Math.cos((i / 32) * 2 * Math.PI), 112 + r * Math.sin((i / 32) * 2 * Math.PI), -face - 0.6]), 1.3, {}, 40, 5)),
      ...sockets("ethernet", [back(-42, 30, -face - 0.2)]),
      ...sockets("barrel", [back(40, 30, -face - 0.2)]),
      stud("plastic-black", 6, 3, 1, back(10, 30, -face), { press: { names: ["power"], travel: 1 } }, 20),
      ...[-1, 1].flatMap((i) => [-1, 1].map((k): Piece => stud("rubber", 8, 2, 0.5, facing.bottom(i * 56, 2, k * 105), { weight: 0.4 }, 16))),
    ],
  };
}

// The first Shield TV and its Pro share one wedge, a third larger than the one of 2019.
export const shieldTvFirst = (): Gadget => ({ pieces: moveAll(new THREE.Matrix4().makeScale(1.32, 1.06, 1.32), shieldTvPro().pieces) });

export const ODD_SINGLES: Readonly<Record<string, Making>> = {
  "hasbro-lite-brite": liteBrite,
  "nutting-computer-space": computerSpace,
  "taito-space-invaders-table": invadersTable,
  "atari-pong-arcade": pong,
  "atari-asteroids-arcade": asteroids,
  "next-mouse": nextMouse,
  "next-megapixel-color-display": megapixelColorDisplay,
  nextdimension: nextDimension,
  "next-color-printer": nextColorPrinter,
  "nintendo-64dd": nintendo64dd,
  "nintendo-switch-oled-model": switchOled,
  "nvidia-shield-tv-2015": shieldTvFirst,
  "nvidia-shield-tv-pro-2015": shieldTvFirst,
  "amazon-fire-tv-3rd-generation": fireTvThird,
  "rpi-500-plus": pi500Plus,
  "oculus-rift-cv1": riftCv1,
  "meta-quest-2": quest2,
  "meta-quest-3": quest3,
  "meta-quest-3s": quest3s,
  "amazon-kindle-oasis-2017": kindleOasis,
  "amazon-kindle-scribe": kindleScribe,
  "drobo-5n": drobo5n,
};

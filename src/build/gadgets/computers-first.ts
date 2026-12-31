// The first home and carried computers: Altair 8800, IMSAI 8080, Apple I, Osborne 1, Kaypro II, Compaq Portable, Toshiba T1100 and Acorn's A3000,
// drawn from photographs. Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import type { Material } from "../kit.ts";
import { bar, type Gadget, type Piece, place, sheet, stud, wire } from "../solid.ts";
import { keyboard } from "./apple-keyboards.ts";
import { fleck } from "./computers-keyboards.ts";
import { panel } from "./computers-retro.ts";
import { faced, press } from "./consoles-nine.ts";
import { back, feet, front, on, slab, sockets, top } from "./consoles-later.ts";
import { plate } from "./flat-shell.ts";
import { deck, laid, soft } from "./handhelds-pda.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

/** A box whose face looks at the viewer from z, `deep` behind it. */
const cabinet = (mat: Material, x0: number, y0: number, x1: number, y1: number, z: number, deep: number, r = 4, edge = 3) =>
  body(mat, plate(x0, y0, x1, y1, r, 6), z - deep, z, { front: edge, back: edge, steps: 3 }, place(), { plain: true });
/** A small picture tube in a face, with its dark surround. */
const tube = (x: number, y: number, z: number, w: number, h: number): Piece[] => [panel("console-night", x, y, z, w + 16, h + 14, 8, 0.3), panel("console-stone", x, y, z, w + 4, h + 4, 12, 0.5), panel("hole", x, y, z, w, h, 10, 0.7)];
/** A diskette drive in a face: its slot and latch. */
const drive = (x: number, y: number, z: number, w: number, h: number, name: string): Piece[] => [
  panel("console-night", x, y, z, w, h, 2, 0.3), panel("hole", x, y, z, w - 14, 4, 1, 0.55), panel("console-coal", x, y, z, 24, h - 6, 1.5, 0.7),
  body("console-ash", plate(x - 9, y - 4, x + 9, y + 4, 1, 3), z - 1, z + 4, { front: 1, back: 0.2 }, place(), press(name)),
];

export function altair(): Gadget {
  const blue = "console-blue";
  const [w, h, d] = [432, 178, 440];
  const z = d / 2;
  const toggle = (x: number, y: number, name: string, mat: Material = "console-scarlet"): Piece[] => [
    stud("console-silver", 5, 3, 0.8, front(x, y, z), { only: "mesh" }, 8), bar(mat, 6.4, 20, 6.4, 2.4, place(x, y - 5, z + 10, -40, 0, 0), { ...press(name), only: "mesh" }, 1),
  ];
  return {
    pieces: [
      // the case: a dark lid and base, the blue dress round the face
      cabinet("console-grey", -w / 2 + 6, 10, w / 2 - 6, h - 6, z - 12, d - 14, 3, 2),
      cabinet(blue, -w / 2, 6, w / 2, h, z - 2, 24, 5),
      panel("console-stone", 0, h / 2 + 4, z - 2, w - 34, h - 34, 2, 0.4),
      // the two rows of lamps and the switches below them
      ...Array.from({ length: 18 }, (_, i) => stud("console-red", 4, 3, 1.2, front(-132 + i * 16 + Math.floor(i / 6) * 4, 146, z - 1.5), { only: "mesh" }, 8)),
      ...Array.from({ length: 16 }, (_, i) => stud("console-red", 4, 3, 1.2, front(-100 + i * 16 + Math.floor(i / 5) * 4, 120, z - 1.5), { only: "mesh" }, 8)),
      ...Array.from({ length: 16 }, (_, i) => toggle(-100 + i * 16 + Math.floor(i / 5) * 4, 92, `address-${15 - i}`)).flat(),
      ...Array.from({ length: 8 }, (_, i) => toggle(-132 + i * 33, 62, `control-${i + 1}`, "console-silver")).flat(),
      ...toggle(-178, 62, "power", "console-silver"),
      ...[134, 106, 77].map((y) => panel("console-silver", 10, y, z - 2, 300, 1, 0.3, 0.6)),
      ...faced("console-white", "STOP  SINGLE  EXAMINE  DEPOSIT  RESET  PROTECT  AUX  AUX", 4.6, -8, 46, z - 1.6),
      // the black name strip
      panel("console-night", 14, 26, z - 2, 340, 22, 1, 0.6), ...faced("console-white", "ALTAIR 8800 COMPUTER", 15, 30, 26, z - 1.4),
      panel("console-silver", -176, 26, z - 2, 26, 16, 2, 0.6), ...faced("console-blue", "MITS", 7, -176, 26, z - 1.4),
      ...sockets("mains-c14", [back(150, 60, -z + 9.8)]),
      ...feet(w - 30, d - 40),
    ],
  };
}

export function imsai(): Gadget {
  const blue = "console-denim";
  const [w, h, d] = [495, 190, 440];
  const z = d / 2;
  const paddle = (x: number, mat: Material, name: string) => body(mat, plate(x - 8.5, 36, x + 8.5, 62, 2, 4), z - 6, z + 9, { front: 3, back: 0.3, steps: 2 }, place(), press(name));
  const run = (from: number, count: number) => Array.from({ length: count }, (_, i) => paddle(from + i * 18.4, Math.floor((i + 0) / 4) % 2 ? "console-blue" : "console-scarlet", `paddle-${Math.round(from)}-${i}`));
  return {
    pieces: [
      cabinet(blue, -w / 2, 8, w / 2, h, z - 6, d - 8, 6, 4),
      // the black face and its printed lamps rows
      cabinet("console-night", -w / 2 + 28, 18, w / 2 - 28, h - 14, z - 1, 8, 3, 1),
      ...[-108, 92].map((x) => panel("console-pitch", x, 116, z - 1, 180, 62, 2, 0.5)),
      ...Array.from({ length: 2 }, (_, r) => Array.from({ length: 24 }, (_, i) => stud("console-red", 2.2, 2.2, 0.8, front(-190 + i * 14 + Math.floor(i / 8) * 14, 132 - r * 26, z - 0.6), { only: "mesh" }, 8))).flat(),
      ...[145, 120, 93].map((y) => panel("console-silver", -8, y, z - 1, 380, 1, 0.3, 0.7)),
      ...run(-196, 8), ...run(-36, 8), ...run(130, 4),
      ...faced("console-white", "IMSAI 8080", 20, 112, 159, z - 0.6),
      ...faced("console-silver", "MICROPROCESSOR BASED LABORATORY", 4.4, -110, 164, z - 0.6),
      ...sockets("mains-c14", [back(170, 70, -z - 2)]),
      ...feet(w - 40, d - 40),
    ],
  };
}

export function appleOne(): Gadget {
  const wood = "wood-rose";
  const dark = "wood-dark";
  const [w, d] = [420, 330];
  const z = d / 2;
  return {
    pieces: [
      // the case somebody built for the board: a box of wood with a sloping lip before the keys
      slab(wood, soft(0, 0, w, d, 6), 6, 62, 3),
      slab(dark, soft(0, z - 16, w + 8, 34, 5), 6, 30, 6),
      ...[-1, 1].map((i) => slab(dark, soft(i * (w / 2 - 14), -6, 30, d - 26, 4), 60, 84, 5)),
      // the upright board at the back with the name painted on it
      cabinet(wood, -150, 62, 150, 188, -z + 46, 20, 6, 2.5),
      ...faced("console-night", "APPLE", 46, -12, 146, -z + 46), ...faced("console-night", "COMPUTER", 26, 4, 98, -z + 46),
      panel("console-night", 118, 140, -z + 46, 24, 50, 3, 0.3), ...[-104, -78].map((x) => stud("console-night", 7, 6, 2, front(x, 156, -z + 46))),
      // the keyboard let into the top
      on("console-night", soft(-22, 40, 290, 104, 3), 62, 0.2),
      ...deck("console-cream", "console-night", ["ESC 1 2 3 4 5 6 7 8 9 0 - RUB:1.3", "CTRL:1.3 Q W E R T Y U I O P RPT", "_0.4 SHIFT:1.4 A S D F G H J K L RETURN:1.4", "_1.3 Z X C V B N M , . / SHIFT:1.6"], -164, 8, 19.6, 19, 62.4, 8),
      ...deck("console-night", "console-white", ["RESET", "CLR"], 140, 16, 20, 30, 62.4, 9),
      ...[-1, 1].flatMap((i) => [-70, 0, 70].map((dz) => stud("console-silver", 4, 2, 0.8, top(i * (w / 2 - 14), 84, dz)))),
      ...feet(w - 30, d - 30),
    ],
  };
}

export function osborne(): Gadget {
  const tan = "console-tan";
  const face = "console-brown";
  const [w, h, d] = [520, 228, 230];
  return {
    pieces: [
      // the case on its side, the face recessed into it
      cabinet(tan, -w / 2, 4, w / 2, h, 0, d, 26, 6),
      cabinet(face, -w / 2 + 20, 24, w / 2 - 20, h - 16, 1.6, 8, 14, 1),
      // the little tube in the middle between the two drives, each with its pocket below
      ...tube(0, 138, 1.6, 124, 96),
      ...[-158, 158].flatMap((x, i): Piece[] => [...drive(x, 160, 1.6, 150, 46, i ? "eject-b" : "eject-a"), panel("console-night", x, 92, 1.6, 150, 46, 3, 0.3), panel("hole", x, 96, 1.6, 134, 26, 3, 0.5)]),
      ...Array.from({ length: 10 }, (_, i) => sheet("console-night", plate(-1.5, -15, 1.5, 15, 1, 2), front(-32 + i * 7, 64, 1.6), { lift: 0.5, only: "mesh" })),
      ...[-196, -150, -60, 46, 112, 190].map((x) => stud("console-night", 7, 3, 1, front(x, 46, 1.6), { only: "mesh" })),
      ...faced("console-white", "OSBORNE 1", 11, 0, 205, 1.6),
      // the lid laid down as the keyboard
      slab(tan, soft(0, 108, w, 196, 22), 0, 30, 5),
      on(face, soft(0, 108, w - 40, 158, 12), 30, 0.3),
      ...deck("key-taupe", "console-night", ["ESC TAB 1 2 3 4 5 6 7 8 9 0 - =", "_0.5 CTRL Q W E R T Y U I O P [ ]", "_0.8 LOCK A S D F G H J K L ; ' RET:1.6", "_0.3 SHIFT:2 Z X C V B N M , . / SHIFT:2", "_3.5 SPACE:8"], -196, 66, 19.4, 19.4, 30.4, 9),
      ...deck("key-taupe", "console-night", ["7 8 9", "4 5 6", "1 2 3", "0:2 ."], 142, 66, 20, 19.4, 30.4, 9, {}, "pad"),
      wire("console-night", [[-200, 46, 4], [-214, 36, 22], [-196, 34, 34], [-170, 32, 24], [-150, 31, 34]], 4.4, { weight: 0.8 }),
      // the handle behind and the clasps
      body("console-night", plate(-90, h - 4, 90, h + 16, 8, 5), -d / 2 - 14, -d / 2 + 14, { front: 4, back: 4 }, place(), { plain: true }),
      ...[-1, 1].map((i) => slab("console-night", soft(i * (w / 2 + 3), 50, 10, 30, 2), 8, 36, 2)),
      ...sockets("mains-c14", [back(170, 60, -d - 0.2)]),
    ],
  };
}

export function kaypro(): Gadget {
  const steel = "console-grey";
  const blue = "console-denim";
  const [w, h, d] = [457, 205, 380];
  return {
    pieces: [
      cabinet(steel, -w / 2, 10, w / 2, h, 0, d, 4, 2),
      // the face: the green tube at the left, the two drives one over the other at the right
      cabinet("console-ash", -w / 2 + 12, 22, w / 2 - 12, h - 12, 1.4, 6, 3, 0.8),
      ...tube(-90, 112, 1.4, 172, 128),
      ...drive(122, 142, 1.4, 160, 46, "eject-a"), ...drive(122, 84, 1.4, 160, 46, "eject-b"),
      ...faced("console-white", "KAYPRO II", 13, 122, 40, 1.6),
      ...[-1, 1].flatMap((i) => Array.from({ length: 6 }, (_, k) => sheet("console-night", plate(-60, -2, 60, 2, 2, 3), place(i * (w / 2 + 0.3), 60 + k * 14, -d / 2, 0, i * 90, 0), { weight: 0.3, lift: 0.2 }))),
      // the keyboard, a separate steel tray with blue ends
      slab(steel, soft(0, 112, 440, 184, 6), 0, 30, 3),
      ...[-1, 1].map((i) => slab(blue, soft(i * 214, 112, 22, 190, 4), 0, 40, 4)),
      ...deck("console-night", "console-white", ["ESC 1 2 3 4 5 6 7 8 9 0 - = BACK:1.5", "TAB:1.5 Q W E R T Y U I O P [ ] LF", "CTRL:1.8 A S D F G H J K L ; ' RETURN:1.7", "SHIFT:2.3 Z X C V B N M , . / SHIFT:2.2", "_3 SPACE:9"], -188, 62, 18.6, 19, 30.4, 9),
      ...deck("console-blue", "console-white", ["UP DN LT RT", "7 8 9 -", "4 5 6 ,", "1 2 3 ENT", "0:2 . _1"], 118, 62, 20.4, 19, 30.4, 9, {}, "pad"),
      wire("console-night", [[180, 36, 2], [196, 30, 14], [186, 26, 22]], 3.6, { weight: 0.8 }),
      ...sockets("db-25", [back(-100, 60, -d - 0.2)]),
      ...sockets("centronics-36", [back(10, 60, -d - 0.2)]),
      ...sockets("mains-c14", [back(160, 60, -d - 0.2)]),
    ],
  };
}

export function compaqPortable(): Gadget {
  const grey = "console-mist";
  const [w, h, d] = [500, 216, 390];
  return {
    pieces: [
      cabinet(grey, -w / 2, 4, w / 2, h, -18, d, 12, 6),
      // the face stands proud at its rim, the tube at the left and two drives at the right
      cabinet(grey, -w / 2, 4, w / 2, h, 0, 20, 10, 3),
      cabinet("console-night", -w / 2 + 30, 26, w / 2 - 30, h - 24, 1.2, 8, 6, 1),
      ...tube(-96, 112, 1.2, 180, 130),
      ...[62, 140].flatMap((x, i): Piece[] => [panel("console-pitch", x, 112, 1.2, 58, 150, 2, 0.4), panel("hole", x, 112, 1.2, 5, 132, 1, 0.6), body("console-scarlet", plate(x - 8, 108, x + 8, 120, 1, 3), 0, 5, { front: 1, back: 0.2 }, place(), press(i ? "eject-b" : "eject-a"))]),
      ...faced("console-night", "COMPAQ", 10, 170, 13, 0.4),
      ...[-1, 1].flatMap((i) => Array.from({ length: 8 }, (_, k) => sheet("console-mist", plate(-70, -2, 70, 2, 2, 3), place(i * (w / 2 + 0.3), 50 + k * 16, -d / 2, 0, i * 90, 0), { weight: 0.3, lift: 0.2 }))),
      // the keyboard in front with its coiled lead
      slab(grey, soft(0, 108, 470, 170, 8), 0, 26, 5),
      ...deck("console-silver", "console-night", ["F1 F2 _0.3 ESC 1 2 3 4 5 6 7 8 9 0 - = BACK:1.4", "F3 F4 _0.3 TAB:1.5 Q W E R T Y U I O P [ ]", "F5 F6 _0.3 CTRL:1.8 A S D F G H J K L ; ' ENTER:1.6", "F7 F8 _0.3 SHIFT:2.3 Z X C V B N M , . / SHIFT:2", "F9 F10 _0.3 ALT:2 SPACE:9 LOCK:2"], -212, 52, 19, 19, 26.4, 9),
      ...deck("console-silver", "console-night", ["NUM SCR", "7 8 9", "4 5 6", "1 2 3", "0:2 ."], 150, 52, 20, 19, 26.4, 9, {}, "pad"),
      wire("console-night", [[-190, 40, 2], [-210, 26, 16], [-196, 24, 24]], 4, { weight: 0.8 }),
      // the handle on the left end and the sockets
      body("console-night", plate(-46, -12, 46, 12, 10, 5), -8, 8, { front: 4, back: 4 }, place(-w / 2 - 14, h / 2, -d / 2, 0, -90, 0), { plain: true }),
      ...sockets("mains-c14", [back(170, 60, -d - 18.2)]),
      ...sockets("db-25", [back(-80, 60, -d - 18.2)]),
    ],
  };
}

export function toshibaT1100(): Gadget {
  const straw = "console-straw";
  const [w, d, t] = [311, 290, 46];
  const hinge = -d / 2 + 62;
  const lid = place(0, t + 8, hinge, -15, 0, 0);
  const onLid = (mat: Material, x: number, y: number, wide: number, high: number, r: number, lift: number) => sheet(mat, plate(x - wide / 2, y - high / 2, x + wide / 2, y + high / 2, r, 5), lid, { weight: 0.5, lift });
  return {
    pieces: [
      laid(straw, soft(0, 0, w, d, 8), 2, t, 4),
      // the raised back that holds the hinge
      laid(straw, soft(0, -d / 2 + 32, w, 66, 7), t - 2, t + 12, 4),
      ...Array.from({ length: 16 }, (_, i) => fleck("console-tan", top(-135 + i * 18, t + 12, -d / 2 + 14), 3, 22, 1.4, 0.2)),
      on("console-tan", soft(0, 44, 292, 126, 4), t, 0.2),
      ...deck("console-lemon", "console-night", ["1 2 3 4 5 6 7 8 9 0 - =", "Q W E R T Y U I O P [ ] _0.2", "_0.3 A S D F G H J K L ; ' RET:1.5", "_0.8 Z X C V B N M , . / _0.5", "_2.5 SPACE:7"], -117, 8, 18, 19, t + 0.4, 7),
      ...deck("console-grey", "console-white", ["ESC", "TAB", "CTRL", "SHIFT", "ALT"], -144, 8, 22, 19, t + 0.4, 7),
      ...deck("console-grey", "console-white", ["BS DEL", "_1 INS", "_0.3 ENT", "SH PRT", "LT RT"], 100, 8, 22, 19, t + 0.4, 7),
      // the lid: the wide shallow glass and the maker's name under it
      body(straw, plate(-w / 2, 0, w / 2, 196, [3, 10, 10, 3], 6), -13, 0, { front: 3, back: 4, steps: 3 }, lid, { plain: true }),
      onLid("console-tan", 0, 112, 278, 136, 6, 0.2), onLid("console-night", 0, 112, 258, 120, 3, 0.4), onLid("lcd-pale", 0, 112, 238, 102, 1, 0.6),
      ...printed("console-night", "TOSHIBA", 10, lid.clone().multiply(place(0, 30, 0.6)), { only: "mesh" }),
      ...printed("console-night", "T1100", 7, lid.clone().multiply(place(112, 18, 0.6)), { only: "mesh" }),
      ...[-30, 30].map((x) => stud("console-tan", 4, 2, 0.8, lid.clone().multiply(place(x, 12, 0)))),
      ...sockets("db-25", [back(-60, 26, -d / 2 - 0.2)]),
      ...sockets("din-5", [back(60, 26, -d / 2 - 0.2)]),
      ...feet(w - 30, d - 30),
    ],
  };
}
export function archimedes(): Gadget {
  const cream = "console-buff";
  return keyboard({
    size: [510, 320, 30, 62], corner: 8, body: cream, caps: "console-pale", well: "console-grey", shape: { high: 7, side: 2.2, front: 2.8, back: 1.2, dish: 0.5, round: 1.2 }, travel: 3, legends: "compact", unit: 19,
    blocks: [
      { x: -88, z: 64, across: 15, rows: ["escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash backspace", "tab:1.5 q w e r t y u i o p bracket-left bracket-right return:1.5", "control:1.75 a s d f g h j k l semicolon quote _2.25", "shift:2.25 z x c v b n m comma period slash shift-right:2.75", "caps-lock:1.5 alt:1.25 space:9 alt-right:1.5 _1.75"] },
      { x: 92, z: 64, across: 3, rows: ["insert home page-up", "delete end page-down", "_3", "_1 arrow-up _1", "arrow-left arrow-down arrow-right"] },
      { x: 178, z: 64, across: 4, rows: ["numpad-clear numpad-divide numpad-multiply numpad-subtract", "numpad7 numpad8 numpad9 numpad-add", "numpad4 numpad5 numpad6 _1", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal"] },
    ],
    extra: (at2) => [
      // the red function keys along the top and the hump behind with its ribs
      ...Array.from({ length: 13 }, (_, i) => body("console-scarlet", plate(-8.4, -8, 8.4, 8, 2, 3), 0, 7, { front: 1.4, back: 0.3 }, at2(-216 + i * 19.4 + Math.floor(Math.max(0, i - 1) / 4) * 9, 0), { ...press(`f${i}`), only: "mesh" })),
      ...[-188, -90, 3, 96].map((x, i) => sheet("console-scarlet", plate(-(i ? 38 : 9), -8, i ? 38 : 9, 8, 2, 2), at2(x, 0, 7.2), { weight: 0.5, only: "drawing" })),
      body(cream, plate(-254, -52, 254, 52, 8, 6), -10, 24, { front: 6, back: 0.3, steps: 3 }, at2(0, -104), { plain: true }),
      ...Array.from({ length: 30 }, (_, i) => fleck("console-grey", at2(-176 + i * 11.4 + (i > 14 ? 34 : 0), -112, 24.4), 4, 66, 1.6)),
      ...printed("console-night", "Acorn", 12, at2(-214, -30, 1), { only: "mesh" }),
      ...printed("console-night", "Archimedes", 9, at2(182, -30, 1), { only: "mesh" }),
      ...printed("console-night", "A3000", 7, at2(226, -30, 1), { only: "mesh" }),
    ],
  });
}

export const FIRST_COMPUTERS = {
  "mits-altair-8800": altair,
  "imsai-8080": imsai,
  "apple-i": appleOne,
  "osborne-1": osborne,
  "kaypro-ii": kaypro,
  "compaq-portable": compaqPortable,
  "toshiba-t1100": toshibaT1100,
  "acorn-archimedes-a3000": archimedes,
};

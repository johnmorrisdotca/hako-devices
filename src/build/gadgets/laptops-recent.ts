// Recent and early small laptops, two kickstand tablets and some keyboards, drawn from photographs.
// Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import { type Gadget, lit, type Piece, place, sheet, stud, wire } from "../solid.ts";
import type { Material } from "../kit.ts";
import { slab, top } from "./consoles-later.ts";
import { plate } from "./flat-shell.ts";
import { deck, soft } from "./handhelds-pda.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const FULL = ["esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 del", "grave 1 2 3 4 5 6 7 8 9 0 - = back:2", "tab:1.5 Q W E R T Y U I O P [ ] _1.5", "caps:1.8 A S D F G H J K L ; ' enter:1.2", "shift:2.3 Z X C V B N M , . / shift:1.7", "ctrl:1.3 fn win alt space:4.7 alt ctrl left up down right"];
/** A Mac's bottom row. */
const MAC = [...FULL.slice(0, 5), "fn ctrl alt cmd:1.3 space:5.4 cmd:1.3 alt left updown right"];

interface Laptop {
  /** Width, depth and the thickness of the base. */
  size: readonly [number, number, number];
  shell: Material;
  key: Material;
  ink: Material;
  /** The dark well under the keys, and the trackpad's face. */
  well?: Material;
  pad?: readonly [width: number, depth: number, mat: Material];
  /** The lid's height, and its picture: lit, or the grey of an older display. */
  lid: number;
  glass: readonly [width: number, height: number];
  bezel?: Material;
  screen?: Material;
  rows?: readonly string[];
  lean?: number;
  round?: number;
}

export function laptop({ size: [w, d, t], shell, key, ink, well, pad, lid: high, glass: [gw, gh], bezel = "black-glass", screen, rows = FULL, lean = -15, round = 9 }: Laptop): Piece[] {
  const unit = (w * 0.88) / 15;
  const pitch = (pad ? d * 0.54 : d * 0.68) / rows.length;
  const back = -d / 2 + 14 + pitch / 2;
  const at = place(0, t + 1.5, -d / 2 + 4, lean, 0, 0);
  const mid = high / 2 + 2;
  return [
    slab(shell, soft(0, 0, w, d, round), 0, t, 2),
    ...(well ? [sheet(well, soft(0, back + (pitch * (rows.length - 1)) / 2, unit * 15 + 3, pitch * rows.length + 2, 3), top(0, t, 0), { weight: 0.45, lift: 0.1 })] : []),
    ...deck(key, ink, rows, (-unit * 15) / 2, back, unit, pitch, t + 0.3, 0.8),
    ...(pad ? [sheet(pad[2], soft(0, d / 2 - pad[1] / 2 - 7, pad[0], pad[1], 4), top(0, t, 0), { weight: 0.5, lift: 0.2 })] : []),
    body(shell, plate(-w / 2, 0, w / 2, high, [2, round, round, 2], 6), -5, 0, { front: 0.8, back: 2, steps: 3 }, at, { plain: true }),
    sheet(bezel, plate(-w / 2 + 2.5, 3, w / 2 - 2.5, high - 2.5, round - 2, 4), at, { weight: 0.5, lift: 0.15 }),
    screen ? sheet(screen, plate(-gw / 2, mid - gh / 2, gw / 2, mid + gh / 2, 1, 3), at, { weight: 0.4, lift: 0.4 }) : lit(gw, gh, at.clone().multiply(place(0, mid, 0.4)), { radius: 2 }),
    stud("lens-grey", 1.2, 0.4, 0.1, at.clone().multiply(place(0, high - 6, 0)), { only: "mesh" }, 10),
    wire("plastic-black", [[-w * 0.36, t + 1, -d / 2 + 3], [w * 0.36, t + 1, -d / 2 + 3]], 2.6, {}, 12),
  ];
}

const surface = (size: Laptop["size"], shell: Material, key: Material, ink: Material, lid: number, glass: Laptop["glass"]): Piece[] =>
  laptop({ size, shell, key, ink, lid, glass, pad: [size[0] * 0.4, size[1] * 0.32, shell] });

export const surfaceLaptop13 = (): Gadget => ({ pieces: surface([285.6, 214, 8], "case-silver", "console-silver", "case-ink", 205, [266, 178]) });
export const surfaceLaptop8th13 = (): Gadget => ({ pieces: surface([285.6, 214, 8], "shell-violet", "shell-violet", "calc-print-white", 205, [266, 178]) });
export const surfaceLaptop8th138 = (): Gadget => ({ pieces: surface([301, 220, 9], "plastic-char", "console-night", "calc-print-white", 211, [288, 192]) });
export const surfaceLaptop8th15 = (): Gadget => ({ pieces: surface([329, 239, 9.5], "plastic-char", "console-night", "calc-print-white", 229, [316, 211]) });
export const surfaceLaptopUltra = (): Gadget => ({ pieces: surface([340, 240, 10], "phone-navy", "console-night", "calc-print-white", 232, [327, 213]) });
export const surfaceLaptopSe = (): Gadget => ({ pieces: laptop({ size: [283.7, 193, 9.5], shell: "console-mist", key: "console-pale", ink: "case-ink", lid: 188, glass: [256, 144], pad: [96, 58, "console-mist"] }) });

export function dellXps13(): Gadget {
  return {
    pieces: [
      ...laptop({ size: [304, 200, 9], shell: "brushed-silver", key: "console-night", ink: "calc-print-white", well: "case-carbon", pad: [102, 62, "case-carbon"], lid: 196, glass: [290, 165], round: 6 }),
      sheet("case-carbon", soft(0, 0, 296, 192, 5), top(0, 9, 0), { weight: 0.4, lift: 0.04 }),
      ...printed("console-silver", "DELL", 7, place(0, 10.5, -96, -15, 0, 0).multiply(place(0, 12, 0.6)), { only: "mesh" }),
    ],
  };
}

export function vaio505(): Gadget {
  const shell = "shell-slate";
  return {
    pieces: [
      ...laptop({ size: [259, 208, 17], shell, key: "console-ash", ink: "calc-print-white", pad: [52, 36, "shell-violet"], lid: 196, glass: [211, 158], bezel: shell, round: 7 }),
      wire("shell-violet", [[-106, 22, -100], [106, 22, -100]], 9, {}, 24),
      ...printed("console-silver", "SONY", 6, place(0, 18.5, -100, -15, 0, 0).multiply(place(0, 11, 0.6)), { only: "mesh" }),
      ...printed("console-silver", "VAIO", 5, top(-96, 17.2, 82), { only: "mesh" }),
    ],
  };
}

export function omnibook300(): Gadget {
  return {
    pieces: [
      ...laptop({ size: [282, 163, 24], shell: "plastic-char", key: "console-night", ink: "calc-print-white", rows: FULL, lid: 182, glass: [192, 144], bezel: "plastic-char", screen: "lcd-grey", lean: -18, round: 6 }),
      // the pop-out mouse on its stalk at the right
      slab("plastic-black", soft(156, 40, 34, 40, 6), 2, 12, 2),
      wire("plastic-black", [[141, 9, 40], [146, 9, 40]], 4, {}, 4),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => sheet("hole", plate(112, 120 - i * 5, 128, 122 - i * 5, 1, 2), place(0, 25.5, -77.5, -18, 0, 0), { weight: 0.2, lift: 0.5 })),
      ...printed("console-silver", "OmniBook 300", 5, place(0, 25.5, -77.5, -18, 0, 0).multiply(place(-70, 12, 0.6)), { only: "mesh" }),
    ],
  };
}

export function psionSeries7(): Gadget {
  return {
    pieces: [
      ...laptop({ size: [230, 175, 22], shell: "shell-graphite", key: "console-night", ink: "calc-print-white", rows: ["esc 1 2 3 4 5 6 7 8 9 0 del", "tab:1.4 Q W E R T Y U I O P _0.6", "caps:1.7 A S D F G H J K L enter:1.3", "shift:2.1 Z X C V B N M , . _0.9", "ctrl:1.4 fn space:5 left up down right _0.6"], lid: 158, glass: [163, 123], bezel: "plastic-black", screen: "lcd-pale", round: 14 }),
      wire("shell-graphite", [[-108, 28, -84], [108, 28, -84]], 8, {}, 24),
      ...[0, 1, 2, 3, 4, 5, 6].map((i) => sheet("console-grey", plate(88, 120 - i * 15, 98, 130 - i * 15, 2, 2), place(0, 23.5, -83.5, -15, 0, 0), { weight: 0.25, lift: 0.5 })),
      ...printed("console-silver", "PSION", 6, place(0, 23.5, -83.5, -15, 0, 0).multiply(place(0, 145, 0.7)), { only: "mesh" }),
    ],
  };
}

/** A tablet leaning back on the kickstand that opens out behind it. */
function kickstand([w, h, t]: readonly [number, number, number], shell: Material, stand: Material, glass: readonly [number, number]): Piece[] {
  const at = place(0, 4, 8, -18, 0, 0);
  return [
    body(shell, plate(-w / 2, 0, w / 2, h, 12, 8), -t, 0, { front: 1.2, back: 2, steps: 3 }, at, { plain: true }),
    sheet("black-glass", plate(-w / 2 + 2, 2, w / 2 - 2, h - 2, 10, 6), at, { weight: 0.5, lift: 0.15 }),
    lit(glass[0], glass[1], at.clone().multiply(place(0, h / 2, 0.4)), { radius: 4 }),
    stud("lens-grey", 1.4, 0.4, 0.1, at.clone().multiply(place(0, h - 5.5, 0.1)), { only: "mesh" }, 10),
    body(stand, plate(-w * 0.44, 0, w * 0.44, h * 0.62, [2, 8, 8, 2], 6), -2, 0, { front: 0.5, back: 0.5, steps: 1 }, place(0, 0, -84, 20, 0, 0), { plain: true }),
    ...[-0.3, 0.3].map((x) => wire("alu-dark", [[x * w - 12, h * 0.56, -46], [x * w + 12, h * 0.56, -46]], 2.4, {}, 4)),
  ];
}
export const surfacePro12 = (): Gadget => ({ pieces: kickstand([274, 190, 7.8], "case-silver", "case-silver", [252, 168]) });
export const surfacePro12th = (): Gadget => ({ pieces: kickstand([287, 209, 9.3], "shell-violet", "shell-violet", [266, 188]) });

const PAD = ["grave 1 2 3 4 5 6 7 8 9 0 - = back:2", "tab:1.5 Q W E R T Y U I O P [ ] _1.5", "caps:1.8 A S D F G H J K L ; ' enter:2.2", "shift:2.3 Z X C V B N M , . / shift:2.7", "globe ctrl alt cmd:1.3 space:6.4 cmd:1.3 alt left updown right"];

export function smartKeyboardIpad(): Gadget {
  const cloth = "plastic-charcoal";
  return {
    pieces: [
      slab(cloth, soft(0, 40, 306, 118, 10), 0, 4.4, 1.6),
      ...deck("console-coal", "console-pale", PAD, -138, 0, 18.4, 18.6, 4.4, 0.6),
      // the hinge of cloth, and the flap that folds into a stand
      slab(cloth, soft(0, -28, 306, 22, 3), 0, 2.4, 1),
      body(cloth, plate(-153, 0, 153, 96, [2, 10, 10, 2], 6), -4, 0, { front: 1.4, back: 1.4, steps: 2 }, place(0, 2, -38, -28, 0, 0), { plain: true }),
      ...[-10, 0, 10].map((x) => stud("alu", 2.4, 0.8, 0.3, place(x, 6.4, -28, -90, 0, 0), { only: "mesh" }, 12)),
    ],
  };
}

export function magicKeyboardIpad(): Gadget {
  const shell = "plastic-charcoal";
  const at = place(0, 6, -80, -28, 0, 0);
  return {
    pieces: [
      slab(shell, soft(0, 20, 282, 178, 14), 0, 8, 2),
      ...deck("console-coal", "console-pale", PAD, -133, -46, 17.7, 19, 8, 0.8),
      sheet("case-carbon", soft(0, 76, 122, 54, 6), top(0, 8, 0), { weight: 0.5, lift: 0.2 }),
      // the arm and the back that holds the tablet in the air
      wire("plastic-black", [[-120, 8, -68], [120, 8, -68]], 5, {}, 24),
      body(shell, plate(-141, 0, 141, 130, [2, 12, 12, 2], 6), -4, 0, { front: 1.4, back: 1.8, steps: 2 }, at, { plain: true }),
      body(shell, plate(-141, 92, 141, 196, 14, 8), -1, 4, { front: 1.4, back: 1.4, steps: 2 }, at, { plain: true }),
    ],
  };
}

export function anniversaryKeyboard(): Gadget {
  const shell = "shell-graphite";
  return {
    pieces: [
      slab(shell, soft(0, 0, 318, 178, 22), 0, 24, 5),
      ...deck("console-night", "console-pale", ["esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12", "grave 1 2 3 4 5 6 7 8 9 0 - = back", "tab Q W E R T Y U I O P [ ] del", "caps:1.5 A S D F G H J K L ; ' enter:1.5", "shift:2 Z X C V B N M , . / shift:2", "ctrl alt cmd:1.5 space:6.5 left right up down"], -140, -66, 20, 17.4, 24, 2),
      // the palm rest of leather with its pad in the middle
      sheet("leather-black", soft(-100, 64, 96, 40, 8), top(0, 24, 0), { weight: 0.4, lift: 0.15 }),
      sheet("leather-black", soft(100, 64, 96, 40, 8), top(0, 24, 0), { weight: 0.4, lift: 0.15 }),
      sheet("case-carbon", soft(0, 60, 82, 44, 4), top(0, 24, 0), { weight: 0.6, lift: 0.25 }),
      slab("console-night", soft(0, 84, 60, 7, 2), 23, 25, 0.6, { press: { names: ["click"], travel: 0.6 } }),
    ],
  };
}

export function numericKeypadTwo(): Gadget {
  const shell = "console-buff";
  const cap = (x: number, z: number, w: number, d: number, name: string, label: string): Piece[] => [
    slab("console-slate", soft(x, z, w - 1.8, d - 1.8, 1.6), 24, 32, 1.4, { press: { names: [name], travel: 2 } }),
    ...printed("console-white", label, label.length > 1 ? 3.4 : 6, top(x, 32.2, z), { only: "mesh" }),
  ];
  const left = [["escape", "ESC"], ["arrow-left", "←"], ["arrow-right", "→"], ["space", "SPACE"]];
  const right = [[["paren-left", "("], ["paren-right", ")"]], [["numpad-subtract", "-"], ["numpad-divide", "÷"]], [["numpad-add", "+"], ["numpad-multiply", "×"]], [["return", "RET"], ["print", "PRINT"]]];
  return {
    pieces: [
      slab(shell, soft(0, 0, 196, 112, 12), 0, 24, 4),
      sheet("console-coal", soft(-59, 6, 23, 80, 2), top(0, 24, 0), { weight: 0.4, lift: 0.15 }),
      sheet("console-coal", soft(-6, 6, 62, 80, 2), top(0, 24, 0), { weight: 0.4, lift: 0.15 }),
      sheet("console-coal", soft(52, 6, 42, 80, 2), top(0, 24, 0), { weight: 0.4, lift: 0.15 }),
      ...left.flatMap(([name, label], i) => cap(-59, -24 + 20 * i, 21, 20, name, label)),
      ...["7", "8", "9", "4", "5", "6", "1", "2", "3"].flatMap((label, i) => cap(-26 + 20 * (i % 3), -24 + 20 * Math.floor(i / 3), 20, 20, `numpad${label}`, label)),
      ...cap(-16, 36, 40, 20, "numpad0", "0"), ...cap(14, 36, 20, 20, "double-zero", "00"),
      ...right.flatMap((row, r) => row.flatMap(([name, label], c) => cap(42 + 20 * c, -24 + 20 * r, 20, 20, name, label))),
    ],
  };
}

// The thin MacBook Pro of late 2026: black keys, and a small camera opening in the glass at the top.
function proLed(size: Laptop["size"], shell: Material, lid: number, glass: Laptop["glass"]): Piece[] {
  const [w, d, t] = size;
  return [
    ...laptop({ size, shell, key: "console-night", ink: "calc-print-white", rows: MAC, well: "case-carbon", pad: [w * 0.42, d * 0.33, shell], lid, glass, round: 11 }),
    sheet("hole", soft(0, 0, 9, 9, 4.4), place(0, t + 1.5, -d / 2 + 4, -15, 0, 0).multiply(place(0, lid - 9, 1)), { weight: 0.3, lift: 0.2 }),
  ];
}

export const macbookProLed14 = (): Gadget => ({ pieces: proLed([310.9, 216.4, 8], "shell-space-grey", 206, [296, 193]) });
export const macbookProLed16 = (): Gadget => ({ pieces: proLed([355.6, 244.3, 9], "case-silver", 234, [341, 221]) });

// Announced in 2019 and never sold: two thin screens on two small hinges, set up like a little laptop.
export function surfaceNeo(): Gadget {
  const shell = "console-white";
  const up = place(0, 8, -70, -18, 0, 0);
  return {
    pieces: [
      slab(shell, soft(0, 0, 203, 140, 9), 0, 5.8, 2),
      sheet("black-glass", soft(0, 0, 198, 135, 7), top(0, 5.8, 0), { weight: 0.5, lift: 0.15 }),
      lit(183, 122, top(0, 6.4, 0), { radius: 3 }),
      body(shell, plate(-101.5, 0, 101.5, 140, 9, 6), -5.8, 0, { front: 0.8, back: 2, steps: 3 }, up, { plain: true }),
      sheet("black-glass", plate(-99, 2.5, 99, 137.5, 7, 4), up, { weight: 0.5, lift: 0.15 }),
      lit(183, 122, up.clone().multiply(place(0, 70, 0.5)), { radius: 3 }),
      stud("lens-grey", 1.1, 0.4, 0.1, up.clone().multiply(place(0, 134, 0)), { only: "mesh" }, 10),
      ...[-66, 66].map((x) => wire("alu", [[x - 13, 7, -70.5], [x + 13, 7, -70.5]], 3.6, {}, 4, 16)),
    ],
  };
}

export const RECENT_LAPTOPS = {
  "macbook-pro-with-proled-xdr-display-14-inch": macbookProLed14,
  "macbook-pro-with-proled-xdr-display-16-inch": macbookProLed16,
  "surface-neo": surfaceNeo,
  "surface-laptop-13-inch": surfaceLaptop13,
  "surface-laptop-8th-edition-13-inch": surfaceLaptop8th13,
  "surface-laptop-8th-edition-13-8-inch": surfaceLaptop8th138,
  "surface-laptop-8th-edition-15-inch": surfaceLaptop8th15,
  "surface-laptop-ultra": surfaceLaptopUltra,
  "surface-laptop-se": surfaceLaptopSe,
  "surface-pro-12-inch": surfacePro12,
  "surface-pro-12th-edition": surfacePro12th,
  "dell-xps-13-9343": dellXps13,
  "sony-vaio-pcg-505": vaio505,
  "hp-omnibook-300": omnibook300,
  "psion-series-7": psionSeries7,
  "smart-keyboard-ipad": smartKeyboardIpad,
  "magic-keyboard-ipad": magicKeyboardIpad,
  "twentieth-anniversary-keyboard": anniversaryKeyboard,
  "numeric-keypad-ii": numericKeypadTwo,
};

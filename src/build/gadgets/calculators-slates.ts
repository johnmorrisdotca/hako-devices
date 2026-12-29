// The TI SR-50, Sinclair Executive, TI-Nspire, TI-Nspire CX and Sharp Zaurus SL-5500, standing with the face forward, drawn from a photograph of each.
// Places on a face are in millimetres across from the middle and up from the foot.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, place, type Point, sheet, stud } from "../solid.ts";
import { back, front } from "./consoles-later.ts";
import { panel } from "./computers-retro.ts";
import { digits } from "./calculator-letters.ts";
import { strokes } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const word = (ink: Material, text: string, high: number, x: number, y: number, z: number) => printed(ink, text, high, front(x, y, z), { only: "mesh" });
/** A key of the face at z, standing `high` proud, with what is written on it. */
function key(mat: Material, name: string, x: number, y: number, w: number, h: number, z: number, text = "", ink: Material = "console-white", r = 1, high = 1.6): Piece[] {
  return [
    body(mat, plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2, Math.min(r, h / 2 - 0.05), 2), z - 0.5, z + high, { front: 0.6, back: 0.1, steps: 1 }, place(), { press: { names: [name], travel: 0.8 }, only: "mesh" }),
    sheet(mat, plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2), front(0, 0, z + high), { weight: 0.3, only: "drawing", press: { names: [name], travel: 0.8 } }),
    ...(text ? word(ink, text, Math.min(h * 0.55, (w / text.length) * 1.25), x, y, z + high + 0.05) : []),
  ];
}
const shell = (mat: Material, outline: readonly Point[], t: number, edge = 3) => body(mat, outline, -t, 0, { front: edge / 2, back: edge, steps: 3 }, place(), { plain: true });

export function sr50(): Gadget {
  const rows: [number, string[], Material[], number, number][] = [
    [97, ["arc", "sin", "cos", "tan", "C"], ["console-coal", "console-coal", "console-coal", "console-coal", "console-lagoon"], 8.4, 4.8],
    [83.8, ["hyp", "D/R", "lnx", "e^x", "log"], Array(5).fill("console-coal"), 7.6, 4.4],
    [73.8, ["x^2", "√x", "1/x", "x!", "√y"], ["console-mist", "console-mist", "console-mist", "console-mist", "console-coal"], 7.6, 4.4],
    [63.8, ["STO", "RCL", "Σ", "x÷y", "y^x"], Array(5).fill("console-coal"), 7.6, 4.4],
    [53.7, ["CE", "EE", "π", "÷"], Array(4).fill("console-lagoon"), 10.2, 4.8],
    [43.8, ["7", "8", "9", "×"], ["console-white", "console-white", "console-white", "console-lagoon"], 10.2, 4.8],
    [33.6, ["4", "5", "6", "-"], ["console-white", "console-white", "console-white", "console-lagoon"], 10.2, 4.8],
    [23.5, ["1", "2", "3", "+"], ["console-white", "console-white", "console-white", "console-lagoon"], 10.2, 4.8],
    [13.4, ["0", "·", "+/-", "="], ["console-white", "console-white", "console-white", "console-orange"], 10.2, 4.8],
  ];
  return {
    pieces: [
      shell("console-coal", plate(-40, 0, 40, 147, 4, 4), 28, 6),
      panel("console-pitch", 0, 75, 0, 72, 140, 2, 0.1),
      // the red window with its digits, the two slide switches, and the pale plate with the maker's name
      panel("console-night", 0, 130.5, 0, 68, 12, 1, 0.3),
      strokes("led-digit", digits("2.718281828", 3.4, 5), 0.5, place(-28, 130.5, 0.6)),
      ...[-22.5, 22].flatMap((x): Piece[] => [panel("console-night", x, 116, 0, 19, 9, 0.8, 0.3), panel("console-coal", x, 116, 0, 12, 8, 0.6, 0.45), ...[-3, 0, 3].map((d) => panel("hole", x + d, 116, 0, 1, 7, 0.4, 0.6))]),
      ...word("console-white", "R        D", 3.4, -22.5, 123, 0.4), ...word("console-white", "ON", 3.4, 27, 123, 0.4),
      panel("console-silver", 0, 101, 0, 73, 21, 1, 0.4),
      ...word("console-night", "TEXAS INSTRUMENTS", 3.6, -7, 106.5, 0.8), ...word("console-night", "SR-50", 3.6, 26, 106.5, 0.8),
      ...rows.flatMap(([y, names, mats, w, h]) => names.flatMap((name, i) => key(mats[i], `key-${y}-${i}`, (names.length === 5 ? [-25, -13, -1, 11.2, 23.2] : [-23.3, -7.5, 9, 23.2])[i], y, names.length === 4 && i === 3 ? 7.6 : w, h, 0.4, name, mats[i] === "console-white" ? "console-night" : "console-white", 0.8, 1.8))),
    ],
  };
}

export function sinclairExecutive(): Gadget {
  const names = [["C", "CI", "K"], ["7", "8", "9", "-="], ["4", "5", "6", "+="], ["1", "2", "3", "÷"], ["+/-", "0", "·", "×"]];
  return {
    pieces: [
      shell("console-pitch", plate(-28, 0, 28, 138, 3, 3), 9, 2),
      panel("console-night", 0, 123, 0, 50, 13, 1, 0.2),
      strokes("led-digit", digits("0.0000000", 2.4, 3.6), 0.3, place(-12, 123, 0.5)),
      ...word("console-white", "Sinclair Executive", 3.4, -7, 133, 0.3),
      ...names.flatMap((row, j) =>
        row.flatMap((name, i): Piece[] => {
          const [wide, x, y] = [name === "K" ? 24 : 11.6, name === "K" ? 12.4 : -18.6 + i * 12.4, 82 - j * 11.6];
          return [
            panel("console-slate", x, y, 0, wide, 11, 1, 0.3), sheet("console-ash", plate(x - wide / 2 + 0.8, y - 4.7, x + wide / 2 - 0.8, y + 4.7, 0.8, 2), front(0, 0, 0), { weight: 0.3, lift: 0.45, only: "mesh" }),
            stud("console-coal", 1.9, 2.2, 0.8, front(x, y - 1.6, 0.3), { press: { names: [`key-${name}`], travel: 0.8 } }),
            ...word("console-white", name, 2.8, name === "K" ? x - 6 : x, y + 3, 0.7),
          ];
        }),
      ),
      panel("console-mist", 14, 79.5, 0, 9, 5, 0.6, 0.6),
      panel("hole", 0, 24, 0, 55, 0.7, 0.3, 0.2),
    ],
  };
}

/** The wide shell of the first TI-Nspire, narrower at the waist, and its blue face. */
export function tiNspire(): Gadget {
  const white = "console-white";
  const blue = "console-denim";
  const half: Point[] = [[36, 0], [40, 3], [41, 60], [38, 80], [39, 118], [47, 150], [48, 188], [44, 196]];
  const outline: Point[] = [...half, ...half.map(([x, y]): Point => [-x, y]).reverse()];
  const round = (mat: Material, x: number, y: number, r: number, name: string, text: string, ink: Material = "console-white"): Piece[] => [stud(mat, r, 1.8, 0.7, front(x, y, 0.4), { press: { names: [name], travel: 0.6 }, ...(r < 3 ? { only: "mesh" as const } : {}) }, 10), ...(text ? word(ink, text, r * 0.9, x, y, 2.3) : [])];
  const pads = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", "·", "(-)"];
  const left = ["ctrl", "⎵", "ˆ", "x^2", "10^x", "e^x", "on"];
  const top = ["var", "(", ")"];
  const trig = ["sin", "cos", "tan"];
  const right = ["÷", "×", "-", "+", "enter"];
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return {
    pieces: [
      shell(white, outline, 22, 7),
      // the blue top with the name, the screen, and the blue field of the keys
      panel(blue, 0, 184, 0, 64, 20, 2, 0.2),
      ...word(white, "TI-nspire", 6, 0, 188, 0.6), ...word(white, "TEXAS INSTRUMENTS", 3.2, 4, 179, 0.6),
      panel("console-night", 0, 148, 0, 68, 53, 1.5, 0.25), panel("lcd-pale", 0, 148, 0, 64, 49, 0.8, 0.45),
      panel(blue, 0, 66, 0, 72, 104, 6, 0.2),
      stud("console-denim", 13.5, 1.4, 0.6, front(0, 99, 0.3)), ...round(white, 0, 99, 4.6, "click", ""),
      ...key(white, "esc", -24, 106, 10, 5.6, 0.4, "esc", "console-night", 2.8), ...key(white, "tab", -24, 96, 10, 5.6, 0.4, "tab", "console-night", 2.8),
      ...key(white, "home", 24, 106, 10, 5.6, 0.4, "", "console-night", 2.8), ...key(white, "menu", 24, 96, 10, 5.6, 0.4, "menu", "console-night", 2.8),
      ...left.flatMap((name, i) => key(i === 0 ? "console-silver" : "console-ash", `left-${i}`, -23, 82 - i * 10.4, 10, 7, 0.4, name === "⎵" ? "CAPS" : name, "console-white", 3)),
      ...top.flatMap((name, i) => key("console-ash", `top-${i}`, -11.5 + i * 11.5, 72, 9.4, 6, 0.4, name, "console-white", 3)),
      ...trig.flatMap((name, i) => key("console-ash", name, -11.5 + i * 11.5, 62, 9.4, 6, 0.4, name, "console-white", 3)),
      ...key("console-ash", "clear", 23, 82, 10, 7, 0.4, "clear", "console-white", 3), ...right.flatMap((name, i) => key("console-ash", `right-${i}`, 23, 71.6 - i * 12.2, 10, 7.4, 0.4, name, "console-white", 3)),
      ...pads.flatMap((name, i) => key(white, `digit-${i}`, -11.5 + (i % 3) * 11.5, 50 - Math.floor(i / 3) * 10.6, 9.6, 7.4, 0.4, name, "console-night", 3.6)),
      // the small round letter keys in green among them
      ...[...letters].flatMap((letter, i) => (i < 23 ? round("console-green", -17 + (i % 4) * 11.5, 77 - Math.floor(i / 4) * 10.2, 2.2, `letter-${letter}`, letter) : round("console-green", -17 + (i - 23) * 11.5, 12, 2.2, `letter-${letter}`, letter))),
      ...[0, 1, 2, 3, 4, 5, 6].flatMap((i) => [-1, 1].map((side) => stud("console-silver", 2.4, 1.2, 0.5, front(side * 31, 74 - i * 10, 0.3), { only: "mesh" }, 8))),
      sheet(blue, plate(-30, 4, 30, 190, 8, 3), back(0, 0, -22.1), { weight: 0.5, lift: 0.1 }),
      ...printed("console-white", "TI-nspire", 6, back(0, 160, -22.3), { only: "mesh" }),
    ],
  };
}

export function tiNspireCx(): Gadget {
  const rows = ["ABCDEFG", "HIJKLMN", "OPQRSTU"];
  const extra = ["?!", "F", "↵"];
  const pads = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", "·", "(-)"];
  return {
    pieces: [
      // silver-white sides round a black face
      shell("console-cream", plate(-43.5, 0, 43.5, 186, 6, 4), 15, 5),
      body("console-pitch", plate(-37.5, 0.6, 37.5, 185.4, 4, 4), -2, 0.3, { front: 0.4, back: 0.1 }, place(), { plain: true }),
      ...word("console-silver", "TI-nspire CX", 5.6, 0, 178, 0.6),
      panel("console-night", 0, 147, 0.3, 66, 47, 1.5, 0.2), panel("lcd-dark", 0, 147, 0.3, 62, 43, 0.6, 0.4),
      // the touch pad with its silver ring and the six keys round it
      panel("console-silver", 0, 100, 0.3, 30, 26, 7, 0.2), panel("console-pitch", 0, 100, 0.3, 27.4, 23.4, 6, 0.35),
      ...key("console-coal", "click", 0, 100, 10, 10, 0.6, "", "console-white", 2, 0.8),
      ...key("console-coal", "esc", -27, 109, 11, 5.4, 0.3, "esc"), ...key("console-coal", "scratchpad", -27, 99, 11, 5.4, 0.3), ...key("console-coal", "tab", -27, 89, 11, 5.4, 0.3, "tab"),
      ...key("console-coal", "home", 27, 109, 11, 5.4, 0.3, "on"), ...key("console-coal", "doc", 27, 99, 11, 5.4, 0.3, "doc"), ...key("console-coal", "menu", 27, 89, 11, 5.4, 0.3, "menu"),
      ...key("console-lagoon", "ctrl", -27, 75, 11, 6, 0.3, "ctrl", "console-night"), ...key("console-coal", "shift", -13, 75, 11, 6, 0.3, "shift"), ...key("console-coal", "var", 13, 75, 11, 6, 0.3, "var"), ...key("console-coal", "delete", 27, 75, 11, 6, 0.3, "del"),
      ...["=", "ˆ", "e^x", "("].flatMap((name, i) => [...key("console-coal", `l-${i}`, -30, 66 - i * 8.6, 7.4, 5.2, 0.3, name), ...key("console-coal", `r-${i}`, -21.4, 66 - i * 8.6, 7.4, 5.2, 0.3, ["trig", "x^2", "10^x", ")"][i])]),
      ...["(1)", "×", "+"].flatMap((name, i) => [...key("console-coal", `m-${i}`, 21.4, 66 - i * 8.6, 7.4, 5.2, 0.3, name), ...key("console-coal", `n-${i}`, 30, 66 - i * 8.6, 7.4, 5.2, 0.3, ["?!", "÷", "-"][i])]),
      ...key("console-coal", "enter", 25.7, 40.2, 16, 5.2, 0.3, "enter"),
      ...pads.flatMap((name, i) => key("console-cream", `digit-${i}`, -10.5 + (i % 3) * 10.5, 65 - Math.floor(i / 3) * 8.8, 8.6, 6.6, 0.3, name, "console-night", 1.6)),
      // the letter keys in their three rows, with X, Y and Z in the pale of the digits
      ...rows.flatMap((row, j) => [...row].flatMap((letter, i) => key("console-coal", `letter-${letter}`, -22 + i * 8.6, 29 - j * 7, 6, 4.6, 0.3, letter, "console-white", 2.3))),
      ...rows.flatMap((_, j) => [...key("console-coal", `side-a-${j}`, -31, 29 - j * 7, 6, 4.6, 0.3, ["EE", "π", ","][j]), ...key("console-coal", `side-b-${j}`, 31, 29 - j * 7, 6, 4.6, 0.3, extra[j])]),
      ...["V", "W"].flatMap((letter, i) => key("console-coal", `letter-${letter}`, -22 + i * 8.6, 8.5, 6, 4.6, 0.3, letter, "console-white", 2.3)),
      ...["X", "Y", "Z"].flatMap((letter, i) => key("console-cream", `letter-${letter}`, -4.8 + i * 8.6, 8.5, 6, 4.6, 0.3, letter, "console-night", 1.4)),
      ...key("console-coal", "space", 22, 8.5, 11, 4.6, 0.3),
      ...word("console-silver", "TEXAS INSTRUMENTS", 3.2, 0, 3, 0.6),
      ...printed("console-night", "TI-nspire CX", 6, back(0, 130, -15.2), { only: "mesh" }),
    ],
  };
}

export function zaurusSlFiveThousand(): Gadget {
  const silver = "console-lead";
  return {
    pieces: [
      shell(silver, plate(-37, 0, 37, 138, [8, 5, 5, 8], 4), 21, 4),
      // the screen in its dark rim
      panel("console-slate", 0, 93, 0, 61, 78, 2, 0.2), panel("console-night", 0, 93, 0, 57, 73, 1, 0.4), panel("hole", 0, 93, 0, 54, 70, 0.6, 0.55),
      ...printed("console-night", "SHARP", 4.6, front(0, 49, 0.4)),
      panel("led-amber", -21, 45, 0, 1.6, 3.4, 0.7, 0.3), panel("console-night", -27, 45, 0, 1.6, 3.4, 0.7, 0.3),
      // the curved lid of the keys below: the pad in the middle, four round keys and the two wide ones
      body("console-grey", [[-36, 38], [-18, 41.5], [0, 43], [18, 41.5], [36, 38], [36, 37], [18, 40.5], [0, 42], [-18, 40.5], [-36, 37]], -1, 0.6, { front: 0.3, back: 0.1 }, place(), { only: "mesh" }),
      ...word("console-grey", "Personal Mobile Tool", 3, 0, 39, 0.3),
      ...key(silver, "home", 0, 30, 14, 10, 0, "", "console-night", 2, 1.4),
      stud("console-mist", 12, 2.4, 1, front(0, 15, 0)), stud(silver, 8.6, 3.2, 1.2, front(0, 15, 0), { press: { names: ["pad"], travel: 0.8 } }), stud("console-slate", 4.6, 4.4, 2, front(0, 15, 0)),
      ...[["calendar", -28], ["contacts", -17], ["menu", 17], ["mail", 28]].flatMap(([name, x]) => [stud("console-mist", 4.6, 1.2, 0.5, front(x as number, 26, 0)), stud(silver, 3.8, 2, 0.8, front(x as number, 26, 0), { press: { names: [name as string], travel: 0.6 } })]),
      ...key(silver, "cancel", -22, 13, 15, 8, 0, "Cancel", "console-night", 3.5, 1.4), ...key(silver, "ok", 22, 13, 15, 8, 0, "OK", "console-night", 3.5, 1.4),
      ...[-1, 1].map((i) => sheet("console-grey", [[-0.6, -30], [0.6, -30], [0.6, 30], [-0.6, 30]], front(i * 33.5, 93, 0), { weight: 0.3, lift: 0.3 })),
      sheet("console-grey", plate(-30, 16, 30, 122, 4, 3), back(0, 0, -21.1), { weight: 0.5, lift: 0.1 }),
      ...printed("console-night", "SHARP", 6, back(0, 104, -21.3), { only: "mesh" }),
      ...printed("console-night", "ZAURUS", 5, back(0, 92, -21.3), { only: "mesh" }),
    ],
  };
}

export const SLATE_CALCULATORS = {
  "ti-sr-50": sr50,
  "sinclair-executive": sinclairExecutive,
  "ti-nspire": tiNspire,
  "ti-nspire-cx": tiNspireCx,
  "sharp-zaurus-sl-5500": zaurusSlFiveThousand,
};

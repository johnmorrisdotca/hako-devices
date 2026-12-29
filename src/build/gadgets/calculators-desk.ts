// The first desk and pocket calculators: Sharp's EL-8, the Busicom 141-PF, Canon's Pocketronic, the Bowmar 901B, HP's 9100A and the Curta,
// drawn from photographs. Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import type { Material } from "../kit.ts";
import { bar, circle, type Gadget, type Piece, place, rod, sheet, stud, wire } from "../solid.ts";
import { type CalculatorKey, type CapKind, keypad, type Says } from "./calculator-parts.ts";
import { faced, flatTop, press } from "./consoles-nine.ts";
import { back, feet, front, on, slab, sockets, top } from "./consoles-later.ts";
import { across } from "./desk-peripherals.ts";
import { plate } from "./flat-shell.ts";
import { soft } from "./handhelds-pda.ts";
import { printed } from "./printed.ts";

const cap = (mat: Material, height = 4, round = 1.6): CapKind => ({ mat, shape: { height, inset: [1, 1, 1], round, dish: 0 }, well: 0.4, travel: 2, bright: true });
const says = (word: string, high: number, ink: Material = "calc-jet"): Says => ({ word, high, thick: high * 0.15, ink, narrow: 0.9, fine: true });
/** A key at (x, towards the back y) on a face. */
const at = (name: string, word: string, x: number, y: number, w: number, h: number, kind: string, high = h * 0.45, ink: Material = "calc-jet"): CalculatorKey => ({ name, kind, x, y, w, h, top: word ? says(word, high, ink) : undefined });

export function sharpElEight(): Gadget {
  const dark = "console-ash";
  const [w, d] = [102, 164];
  const z = d / 2;
  const slope = (Math.atan2(22, d) * 180) / Math.PI;
  /** The sloping face, about its middle: across, and up the slope towards the back. */
  const face = place(0, 49, 0, -90 + slope, 0, 0);
  const flat = (mat: Material, x: number, y: number, wide: number, high: number, r: number, lift: number) => sheet(mat, plate(x - wide / 2, y - high / 2, x + wide / 2, y + high / 2, r, 5), face, { weight: 0.5, lift });
  const written = (mat: Material, word: string, high: number, x: number, y: number) => printed(mat, word, high, face.clone().multiply(place(x, y, 0.8)), { only: "mesh" });
  const keys = [["7", "8", "9", "C"], ["4", "5", "6", "-="], ["1", "2", "3", "×÷"]].flatMap((row, r) => row.map((word, i) => at(word, word, -27 + i * 18, -10 - r * 16, 15, 13, word === "-=" ? "red" : "white", 5, word === "-=" ? "calc-print-white" : "calc-jet")));
  keys.push(at("0", "0", -18, -58, 33, 13, "blue", 5, "calc-print-white"), at("point", "·", 9, -58, 15, 13, "blue", 5, "calc-print-white"), at("plus-equals", "+=", 27, -58, 15, 13, "white", 5));
  return {
    pieces: [
      across(dark, [[z, 4], [z, 38], [-z, 60], [-z, 4]], -w / 2, w / 2, 8),
      // the black window of the eight tubes, the lamps' names over it, and the name under the keys
      flat("console-night", 0, 42, 84, 40, 4, 0.2), flat("hole", 0, 39, 76, 24, 2, 0.4),
      ...Array.from({ length: 8 }, (_, i) => written("console-green", "8", 9, -31 + i * 9, 36)).flat(),
      ...written("console-white", "ALARM", 3, -16, 54), ...written("console-white", "ERROR", 3, 14, 54),
      flat("calc-jet", 0, -74, 30, 8, 1, 0.3), ...written("console-white", "SHARP", 4.4, 0, -74),
      ...keypad(keys, { white: cap("calc-ivory", 5.5), red: cap("calc-print-red", 5.5), blue: cap("calc-blue", 5.5) }, face.clone().multiply(place(0, 0, 0.3))),
      ...sockets("barrel", [back(26, 30, -z - 0.2)]),
      ...feet(w, d),
    ],
  };
}

export function busicomOneFortyOne(): Gadget {
  const cream = "console-buff";
  const [w, d] = [260, 350];
  const z = d / 2;
  const slope = (Math.atan2(36, 150) * 180) / Math.PI;
  const face = place(0, 60, z - 84, -90 + slope, 0, 0);
  const keys: CalculatorKey[] = [];
  const column = (x: number, words: readonly string[], kind: string, tag: string) => words.forEach((word, i) => { keys.push(at(`${tag}-${i}`, word, x, 30 - i * 19, 15, 15, kind, 5)); });
  column(-100, ["", "", "", ""], "green", "left");
  column(-80, ["", "", "", ""], "white", "memory");
  [["7", "8", "9"], ["4", "5", "6"], ["1", "2", "3"], ["0", "00", "·"]].forEach((row, r) => { row.forEach((word, i) => { keys.push(at(word, word, -52 + i * 19, 30 - r * 19, 15, 15, "white", word === "00" ? 4 : 6)); }); });
  column(14, ["", "", "", ""], "grey", "function");
  column(33, ["×", "÷", "+", "-"], "grey", "sum");
  column(66, ["", "", "", ""], "green", "right");
  column(86, ["", "", "", ""], "green", "far");
  return {
    pieces: [
      // the low front that carries the keys, and the printer's hood standing behind it
      across(cream, [[z, 6], [z, 40], [z - 14, 44], [z - 164, 80], [-z, 80], [-z, 6]], -w / 2, w / 2, 8),
      across(cream, [[2, 78], [-14, 122], [-z + 8, 122], [-z + 4, 78]], -w / 2 + 16, w / 2 - 16, 10),
      sheet("calc-navy-panel", plate(-117, -46, 117, 50, 4), face, { weight: 0.6, lift: 0.3 }),
      ...keypad(keys, { white: cap("calc-ivory", 6, 3), grey: cap("calc-pebble", 6, 3), green: cap("calc-lime", 6, 3) }, face.clone().multiply(place(0, 0, 0.4))),
      // the slide switches along the top of the key plate
      ...[-86, -52, -10, 70].map((x, i) => bar("console-night", 16, 6, 6, 2, face.clone().multiply(place(x, 46, 2)), press(`switch-${i + 1}`))),
      // the printer's open well, its roll of paper and the printed strip coming over the bar
      sheet("hole", plate(-70, -52, 70, 52, 8), top(0, 122, -82), { weight: 0.6, lift: 0.2 }),
      rod("console-white", 27, 62, place(0, 138, -z + 76, 0, 0, 90), {}, 40), rod("console-night", 7, 120, place(0, 138, -z + 76, 0, 0, 90)),
      rod("console-night", 9, 132, place(0, 128, -66, 0, 0, 90)), rod("console-silver", 4, 140, place(0, 132, -52, 0, 0, 90)),
      sheet("console-white", plate(-29, -34, 29, 34, 0), place(0, 141, -88, -84, 0, 0), { weight: 0.4, lift: 0.2 }),
      ...sockets("mains-c14", [back(80, 40, -z - 0.2)]),
      ...feet(w - 20, d - 20),
    ],
  };
}

export function canonPocketronic(): Gadget {
  const ivory = "console-pale";
  const [w, d] = [101, 208];
  const z = d / 2;
  const keys: CalculatorKey[] = [];
  const blue = (name: string, word: string, x: number, fromFront: number) => keys.push(at(name, word, x, -z + fromFront, 14, 12, "blue", 5, "calc-print-white"));
  blue("clear", "C", -34, 96);
  blue("clear-item", "CI", -14, 96);
  ([["times", "×", 96], ["divide", "÷", 77], ["minus", "-", 58], ["plus", "+", 39], ["equals", "◆=", 20]] as const).forEach(([name, word, far]) => { blue(name, word, 34, far); });
  [["7", "8", "9"], ["4", "5", "6"], ["1", "2", "3"]].forEach((row, r) => { row.forEach((word, i) => { keys.push(at(word, word, -32 + i * 21, -z + 77 - r * 19, 15, 13, "white", 5.5)); }); });
  keys.push(at("0", "0", -22, -z + 20, 34, 13, "white", 5.5), at("point", "·", 10, -z + 20, 15, 13, "white", 5.5));
  const line = (x0: number, x1: number, y0: number, y1: number) => sheet("console-white", plate(x0, y0, x1, y1, 0), top(0, 31, 0), { weight: 0, lift: 0.35, only: "mesh" });
  return {
    pieces: [
      across(ivory, [[z, 4], [z, 28], [z - 8, 31], [-20, 31], [-30, 42], [-z, 42], [-z, 4]], -w / 2, w / 2, 6),
      // the brown key plate with its white rules, the black band with the printed tape's window
      on("console-brown", soft(0, 46, 90, 108, 4), 31, 0.2),
      ...[-41, -21, 0, 21].map((x) => line(x - 0.3, x + 0.3, -90, -18)),
      ...[-90, -72, -53, -34, -18].map((at_) => line(-41, 21, at_ - 0.3, at_ + 0.3)),
      across("console-night", [[-2, 30], [-6, 38], [-34, 45], [-40, 40]], -w / 2 + 1, w / 2 - 1, 2),
      sheet("lcd-pale", plate(-36, -5, 36, 5, 1.6), place(0, 42.6, -20, -76, 0, 0), { weight: 0.5, lift: 0.4 }),
      // the cassette of paper tape at the back under its smoked cover, the name on its black label
      slab("clear-shell", soft(0, -z + 28, 76, 56, 4), 41, 49, 2.4),
      on("console-gold", soft(0, -z + 28, 46, 46, 23), 42.5, 0.2),
      on("console-night", soft(10, -z + 46, 42, 34, 3), 49, 0.3),
      ...flatTop("console-white", "Canon", 8, 10, 49.2, -z + 40), ...flatTop("console-white", "Pocketronic", 5, 10, 49.2, -z + 52),
      ...keypad(keys, { white: cap("calc-ivory", 4, 1.2), blue: cap("calc-sky", 4, 1.2) }, top(0, 31.3, 0)),
      // the switch and the tail of the tape
      on("console-white", soft(-31, -12, 24, 16, 1), 31, 0.4),
      slab("console-night", soft(-30, -12, 12, 7, 1.4), 31, 36, 1, press("power")),
      ...flatTop("console-night", "OFF  ON", 3, -31, 31.6, -18), ...flatTop("console-night", "POWER", 3, -31, 31.6, -5),
      sheet("console-white", plate(-3, -20, 3, 20, 0), place(-w / 2 - 4, 20, -16, 0, -90, 14), { weight: 0.4 }),
      ...sockets("barrel", [back(26, 20, -z - 0.2)]),
    ],
  };
}

export function bowmarBrain(): Gadget {
  const grey = "console-ash";
  const [w, d, h] = [77, 132, 36];
  const z = d / 2;
  const keys = [at("decimal", "D", -8, 24, 13, 11, "black", 5, "calc-print-white"), at("clear-entry", "CE", 8, 24, 13, 11, "black", 4.4, "calc-print-white"), at("clear", "C", 24, 24, 13, 11, "red", 5, "calc-print-white")];
  [["7", "8", "9", "-="], ["4", "5", "6", "÷"], ["1", "2", "3", "×"]].forEach((row, r) => { row.forEach((word, i) => { keys.push(at(word, word, -24 + i * 16, 9 - r * 15, 13, 11, "black", 5, "calc-print-white")); }); });
  keys.push(at("0", "0", -16, -36, 29, 11, "black", 5, "calc-print-white"), at("point", "·", 8, -36, 13, 11, "black", 6, "calc-print-white"), at("plus-equals", "+=", 24, -36, 13, 11, "black", 5, "calc-print-white"));
  return {
    pieces: [
      slab(grey, soft(0, 0, w, d, 5), 4, h - 6, 3),
      // the raised rim with the red window of the digits at the head
      slab(grey, soft(0, -z + 13, w, 26, 5), h - 8, h + 4, 3),
      on("calc-pane", soft(0, -z + 13, 62, 15, 2), h + 4, 0.2),
      on("brushed-silver", soft(0, -35.2, 67, 8.6, 1), h - 6, 0.35),
      on("calc-steel", soft(0, 8.5, 67, 72, 3), h - 6, 0.2),
      ...flatTop("calc-jet", "BOWMAR", 5, -10, h - 5.5, -35.2),
      slab("console-night", soft(20, -35.2, 12, 4.6, 1), h - 6, h - 3, 0.8, press("power")),
      ...flatTop("calc-jet", "ON", 3, 29.6, h - 5.5, -35.2),
      slab("console-night", soft(-24, -10, 4, 9, 1.6), h - 6, h - 2, 0.6, press("constant")),
      ...keypad(keys, { black: cap("calc-cap", 3.6, 1.4), red: cap("console-scarlet", 3.6, 1.4) }, top(0, h - 5.6, 0)),
      // the cream back with its label and four screws
      sheet("console-cream", plate(-35, -z + 3, 35, z - 3, 4), place(0, 4, 0, 90, 0, 0), { weight: 0.5, lift: 0.1 }),
      sheet("console-white", plate(-26, -44, 26, 30, 2), place(0, 4, 0, 90, 0, 0), { weight: 0.5, lift: 0.25 }),
      ...printed("console-night", "BOWMAR MODEL 901B", 3.6, place(0, 3.6, -34, 90, 0, 0), { only: "mesh" }),
      ...[-28, 28].flatMap((x) => [-54, 54].map((s) => stud("console-gold", 3.4, 0.6, 0.2, place(x, 4, s, 90, 0, 0), { only: "mesh" }, 14))),
      ...sockets("barrel", [back(20, 18, -z - 0.2)]),
    ],
  };
}

export function hpNineThousandOneHundred(): Gadget {
  const beige = "console-mist";
  const [w, d] = [406, 480];
  const z = d / 2;
  const slope = (Math.atan2(40, 150) * 180) / Math.PI;
  const deck = place(0, 91, z - 105, -90 + slope, 0, 0);
  const crt = place(0, 152, 56, -20.6, 0, 0);
  const keys: CalculatorKey[] = [];
  const block = (x: number, columns: number, rows: number, kind: (i: number, r: number) => string, words: readonly string[], tag: string) => Array.from({ length: rows }, (_, r) => Array.from({ length: columns }, (_, i) => keys.push(at(`${tag}-${r}-${i}`, words[r * columns + i] ?? "", x + i * 19.5, 40 - r * 19.5, 16, 16, kind(i, r), 4.6, kind(i, r) === "brown" ? "calc-print-white" : "calc-jet"))));
  block(-160, 3, 5, () => "brown", [], "functions");
  block(-86, 3, 5, (i) => (i < 2 ? "cream" : "brown"), ["a", "b", "", "c", "d", "", "e", "f", ""], "letters");
  block(-2, 4, 5, (i) => (i === 0 ? "brown" : "cream"), ["√x", "", "", "", "÷", "7", "8", "9", "×", "4", "5", "6", "-", "1", "2", "3", "+", "0", "·", "π"], "figures");
  block(100, 3, 5, () => "brown", [], "program");
  return {
    pieces: [
      // the base with its sloping keyboard, the hood of the tube leaning back over it, and the cheeks at its sides
      across(beige, [[z, 14], [z, 62], [z - 30, 70], [z - 180, 110], [-z, 110], [-z, 14]], -w / 2, w / 2, 14),
      across(beige, [[74, 104], [38, 200], [10, 214], [-z + 20, 214], [-z + 8, 106]], -w / 2 + 8, w / 2 - 8, 22),
      ...[-1, 1].map((i) => across(beige, [[z - 22, 60], [z - 34, 80], [76, 122], [50, 106], [z - 40, 60]], i * (w / 2) - 14, i * (w / 2) + 14, 8)),
      across("console-slate", [[z - 12, 4], [z - 12, 20], [-z + 12, 20], [-z + 12, 4]], -w / 2 + 12, w / 2 - 12, 4),
      // the dark window of the picture tube and the plate of keys
      sheet("console-night", plate(-166, -42, 166, 42, 8), crt.clone().multiply(place(0, 0, 0.6)), { weight: 0.6 }),
      sheet("hole", plate(-138, -30, 138, 30, 4), crt.clone().multiply(place(0, 2, 1)), { weight: 0.5 }),
      sheet("calc-slate", plate(-178, -56, 178, 56, 5), deck, { weight: 0.6, lift: 0.3 }),
      ...keypad(keys, { cream: cap("calc-bone", 7, 3), brown: cap("calc-taupe", 7, 3) }, deck.clone().multiply(place(0, 0, 0.4))),
      ...["DEGREES  RADIANS", "FLOATING  FIXED POINT", "OFF  POWER ON"].flatMap((word, i) => printed("console-white", word, 4.4, deck.clone().multiply(place([-128, -30, 96][i], 52, 0.8)), { only: "mesh" })),
      ...["switch-degrees", "switch-point", "switch-power"].map((name, i) => bar("console-silver", 5, 12, 12, 2, deck.clone().multiply(place([-128, -30, 96][i], 61, 4)), press(name))),
      stud("console-night", 9, 6, 2, deck.clone().multiply(place(174, 0, 0)), press("decimal-digits"), 24),
      // the slot of the magnetic card at the front
      sheet("hole", plate(-70, -2.4, 70, 2.4, 1.4), front(0, 40, z + 0.2), { weight: 0.5 }),
      ...faced("console-night", "HEWLETT PACKARD 9100A", 7, -106, 26, z - 12),
      ...sockets("mains-c14", [back(130, 70, -z - 0.2)]),
      ...sockets("centronics-36", [back(-70, 70, -z - 0.2)]),
      ...sockets("centronics-36", [back(20, 70, -z - 0.2)]),
      ...feet(w - 40, d - 40),
    ],
  };
}

export function curtaTypeTwo(): Gadget {
  const black = "plastic-gloss";
  const up = (mat: Material, r: number, y0: number, high: number, edge = 1.2, more = {}): Piece => stud(mat, r, high, edge, top(0, y0, 0), more, 48);
  /** A ring of fine ridges, for the knurled grips. */
  const knurl = (r: number, y0: number, y1: number): Piece[] => Array.from({ length: 54 }, (_, i) => {
    const t = (i / 54) * Math.PI * 2;
    return bar("calc-charcoal", 1.7, y1 - y0, 1.7, 0, place(r * Math.sin(t), (y0 + y1) / 2, r * Math.cos(t), 0, (i / 54) * 360, 0).multiply(place(0, 0, 0, 0, 45, 0)), { only: "mesh" });
  });
  const round = (r: number, degrees: number, y: number) => place(r * Math.sin((degrees * Math.PI) / 180), y, r * Math.cos((degrees * Math.PI) / 180), 0, degrees, 0);
  return {
    pieces: [
      up(black, 32.5, 0, 17, 2),
      ...knurl(32.2, 2, 15),
      up(black, 27.5, 17, 43, 0.4),
      // the slots with their setting knobs, the windows over them and the figures under them
      ...Array.from({ length: 11 }, (_, i) => -100 + i * 20).flatMap((turn, i): Piece[] => [
        sheet("hole", plate(-1.6, -13, 1.6, 13, 1.2), round(27.7, turn, 36), { weight: 0.5 }),
        bar(black, 5, 7, 5, 1, round(29, turn, 45), press(`setting-${i + 1}`)),
        ...printed("console-white", "0", 3.6, round(27.8, turn, 53), { only: "mesh" }),
        ...printed("console-white", `${11 - i}`, 2.8, round(27.8, turn, 20), { only: "mesh" }),
      ]),
      up(black, 29, 58, 9, 0.6),
      ...[..."CURTA"].flatMap((letter, i) => printed("console-silver", letter, 5, round(29.2, -20 + i * 10, 62.5), { only: "mesh" })),
      up(black, 32, 66, 21, 2.4),
      ...knurl(31.8, 69, 84),
      up(black, 27, 87, 3, 1), up(black, 23, 90, 3, 1),
      ...[-6, 0, 6].map((x) => stud("console-silver", 1.4, 2.4, 0.8, round(23.6, x * 1.6, 90), { only: "mesh" }, 12)),
      // the crank over the middle with its knob, and the ring that clears the counters
      up(black, 10, 93, 5, 1.6), up(black, 8, 97, 8, 4),
      bar(black, 24, 4.4, 6, 1.6, place(10, 103, 0)),
      stud(black, 6, 16, 2.4, top(22, 104, 0), press("crank"), 24),
      ...Array.from({ length: 14 }, (_, i) => bar("calc-charcoal", 1.1, 11, 1.1, 0, round(5.9, (i / 14) * 360, 113).premultiply(place(22, 0, 0)), { only: "mesh" })),
      bar(black, 26, 2.4, 6, 1, place(26, 92, 4)),
      wire(black, circle(6, 16).concat([circle(6, 16)[0]]).map(([x, y]): [number, number, number] => [44 + x, 92, 4 + y]), 1.3, { weight: 0.8 }, 40, 8),
    ],
  };
}

export const DESK_CALCULATORS = {
  "sharp-el-8": sharpElEight,
  "busicom-141-pf": busicomOneFortyOne,
  "canon-pocketronic": canonPocketronic,
  "bowmar-901b": bowmarBrain,
  "hp-9100a": hpNineThousandOneHundred,
  "curta-type-ii": curtaTypeTwo,
};

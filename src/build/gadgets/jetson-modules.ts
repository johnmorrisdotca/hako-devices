import { filleted, type Corner } from "../forms.ts";
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, place, roundRect, sheet } from "../solid.ts";
import { at, type Face } from "./sbc-connectors.ts";
import { batch, board, can, chip, detail, part, type Part, passives, pitch, printBox, silk } from "./sbc-parts.ts";

function fingers(face: Face, w: number, split: number, wide: boolean, reverse: boolean) {
  const step = wide ? 0.4 : 0.5;
  const left = wide ? 114 : 74;
  const right = wide ? 86 : 56;
  const centres = [...pitch(split - 0.75 - (left - 0.5) * step, left, step),
    ...pitch(split + 0.75 + step / 2, right, step)];
  const pads = centres.map(x => sheet("contact-gold", roundRect(step * 0.84, 2.55, 0),
    place(reverse ? w - x : x, 1.38), { lift: 0.014 }));
  const line = batch("contact-gold", pads.filter((_, i) => i % 8 === 0), face);
  return { ...batch("contact-gold", pads, face), only: undefined, line: line.mesh, weight: 0.3, tint: true };
}

function moduleBoard(wide: boolean, orin: boolean) {
  const [w, d, split] = wide ? [87, 50, 47.7] : [69.6, 45, 38.4];
  const notch = wide ? 22 : 20;
  const corners: Corner[] = [
    [0, 0, 0.55], [split - 0.75, 0, 0.3], [split - 0.75, 4.1, 0.65],
    [split + 0.75, 4.1, 0.65], [split + 0.75, 0, 0.3], [w, 0, 0.55],
    [w, notch - 2, 0.3], [w - 1.9, notch - 2, 0.55], [w - 1.9, notch + 2, 0.55],
    [w, notch + 2, 0.3], [w, d, 0.65], [0, d, 0.65],
    [0, notch + 2, 0.3], [1.9, notch + 2, 0.55], [1.9, notch - 2, 0.55], [0, notch - 2, 0.3],
  ];
  const mounts = wide ? [23.4, 52.2, 13.5, 39.3] : orin ? [15.2, 56.8, 12.2, 39.3] : [9, 42.5, 12, 26.9];
  const [a, b, low, high] = mounts;
  const result = board(wide ? "pcb-kit-slate" : "pcb-kit-graphite", w, d, 1.2, filleted(corners, 2), [
    [3, d - 3, 1.4, 2.5], [w - 3, d - 3, 1.4, 2.5],
    [2, 6.3, 1, 1.35], [w - 2, 6.3, 1, 1.35],
    [a, low, 1.85, 2.12], [a, high, 1.85, 2.12], [b, low, 1.85, 2.12], [b, high, 1.85, 2.12],
  ], filleted(corners, 1), 0.12);
  const { pieces, top, back } = result;
  pieces.push(fingers(top, w, split, wide, false), fingers(back, w, split, wide, true));
  return result;
}

function processor(face: Face, x: number, y: number, size: number, w: number, d: number, mat: Material) {
  const pieces: Piece[] = [
    part(face, mat, [x, y, size, size], 1.15, 0, 0.45),
    printBox(face, [x, y, size + 0.45, size + 0.45]),
    part(face, "alu-dark", [x, y, w + 1, d + 1], 0.38, 1.15, 0.65, detail),
    part(face, "alu", [x, y, w, d], 0.75, 1.53, 0.55),
  ];
  const contacts = pitch(-size * 0.34, 12, size * 0.062).flatMap(u =>
    [0, 90, 180, 270].map(angle => sheet("steel", roundRect(0.35, 0.68, 0),
      at(place(0, 0, 0, 0, 0, angle), u, size * 0.39), { lift: 0.02 })));
  pieces.push(batch("steel", contacts, at(face, x, y, 1.15)));
  return pieces;
}

function memory(face: Face, size: Part, mat: Material = "chip-charcoal") {
  const [x, y, w, d] = size;
  return [part(face, mat, size, 1.25), printBox(face, [x, y, w + 0.55, d + 0.55])];
}

function bank(x: number, y: number, count: number, vertical = false) {
  return pitch(0, count, 1.16).map((v): Part => vertical ? [x, y + v, 1.5, 0.64] : [x + v, y, 0.64, 1.5]);
}

function marks(face: Face, words: [string, number, number][]) {
  return words.map(([word, x, y]) => silk(face, word, x, y, 0.85));
}

export function jetsonNano(): Gadget {
  const { pieces, top } = moduleBoard(false, false);
  pieces.push(
    ...processor(top, 25.8, 19.45, 23, 11.1, 10.8, "pcb-kit-pine"),
    ...memory(top, [18.4, 38.25, 14.7, 10]), ...memory(top, [34.6, 38.25, 14.7, 10]),
    ...can(top, [11.8, 20.8, 2.4, 2.9], 0.92),
    ...memory(top, [52.6, 24.5, 4.2, 4.1], "chip"),
    ...memory(top, [61.8, 25.9, 3.3, 3.4], "chip"),
    ...passives(top, [
      ...bank(9, 34, 6, true), ...bank(42.6, 34, 7, true), ...bank(43, 7, 3, true),
      ...bank(39.3, 18, 4, true), ...bank(18, 6.7, 10), ...bank(47, 31.8, 8),
      ...bank(62.1, 32, 6, true), ...bank(47, 42.7, 9), ...bank(56, 6.8, 6),
      [47.6, 21.7, 2, 3.5], [48, 26.6, 2.8, 2], [57.4, 25.9, 2.6, 2.1],
      [57.4, 23, 2.6, 2.1], [51.6, 28.9, 2.1, 2.4], [54.3, 28.9, 2.1, 2.4],
    ]),
    ...marks(top, [["M1", 9.8, 33.2], ["M2", 32.5, 32.2], ["U1", 13, 30.5], ["Y1", 9.1, 22.7],
      ["U4", 52.6, 27.3], ["U9", 62.1, 23.1], ["J1", 67.5, 38.2], ["J2", 67.5, 27.1]]),
  );
  for (const y of [10.3, 17.4]) {
    pieces.push(part(top, "coil-brown", [52.8, y, 6.9, 6.7], 2.8, 0, 0.48),
      printBox(top, [52.8, y, 7.55, 7.1]), part(top, "chip-slate", [47.5, y, 3.1, 4.2], 1.7));
  }
  for (const y of [8.2, 11.9, 15.6, 19.3]) pieces.push(part(top, "chip", [59, y, 3.6, 3.4], 0.95));
  for (const y of [25.5, 36]) pieces.push(...passives(top, [[67.6, y, 2, 0.75], [67.6, y + 1.55, 2, 0.75]]));
  const pads = pitch(0, 12, 0.6).flatMap(x => pitch(0, 9, 0.6).map(y =>
    sheet("steel", roundRect(0.26, 0.26, 0), place(x, y), { lift: 0.02 })));
  pieces.push(batch("steel", pads, at(top, 48.3, 36)));
  return { pieces };
}

export function jetsonTxTwo(): Gadget {
  const { pieces, top } = moduleBoard(true, false);
  pieces.push(
    ...processor(top, 37.8, 26.1, 21, 16.1, 13.7, "pcb-spruce"),
    ...memory(top, [17.1, 26.2, 12.6, 17], "chip-slate"),
    ...memory(top, [58.1, 26.2, 12.6, 17], "chip-slate"),
    ...memory(top, [11.5, 41.5, 5.4, 5.4], "chip"),
    ...can(top, [32.6, 13.6, 3.5, 2.7], 0.95),
    ...can(top, [18.4, 41.4, 2.4, 4.1], 0.95),
    ...passives(top, [
      ...bank(8.2, 18.6, 11, true), ...bank(25, 19, 12, true), ...bank(66.9, 18, 12, true),
      ...bank(79.8, 21.4, 11, true), ...bank(8, 46.5, 10), ...bank(22, 46.5, 12),
      ...bank(26.5, 42.5, 6), ...bank(35, 40.8, 7), ...bank(11.3, 37.5, 7),
      ...bank(39, 13.5, 7), ...bank(70, 6.3, 9), ...bank(7, 7, 6, true),
      ...bank(55.5, 35.8, 7), ...bank(49.8, 18.5, 9, true),
    ]),
    ...marks(top, [["M4", 17, 16.5], ["M1", 58, 16.5], ["U9", 41, 14.6], ["Y2", 32.5, 11.3],
      ["U4", 8, 43.8], ["U6", 28, 38.9], ["U8", 35, 38.9], ["Q9", 71, 35.7], ["Q10", 71, 26.6]]),
  );
  for (const y of [11.7, 41.6]) {
    pieces.push(...can(top, [73.8, y, 8.7, 8.4], 3.6, "coil-grey"), printBox(top, [73.8, y, 10.2, 10.4]));
    for (const v of [-3.7, 0, 3.7]) pieces.push(part(top, "plastic-char", [65.2, y + v, 5.2, 3.3], 2.45, 0, 0.36));
  }
  for (const y of [20.8, 32.3]) pieces.push(part(top, "chip", [74.1, y, 6.7, 7.3], 1.2));
  return { pieces };
}

function orinModule(nx: boolean): Gadget {
  const { pieces, top } = moduleBoard(false, true);
  pieces.push(
    ...processor(top, 36, 25, 36.8, 21, 15.9, "pcb-kit-lagoon"),
    ...memory(top, [9.1, 30.5, 14.2, 13.2], "chip"), ...memory(top, [62, 30.5, 14.2, 13.2], "chip"),
    ...memory(top, [9.1, 10.3, 5.6, 5.9], "chip"), ...memory(top, [62.1, 10.2, 5.6, 5.9], "chip"),
    ...passives(top, [
      ...bank(6, 43.5, 7), ...bank(59, 43.5, 6), ...bank(5.5, 6.3, 7),
      ...bank(59.2, 6.3, 6), ...bank(4.7, 9.4, 4, true), ...bank(66.2, 9.4, 4, true),
      ...bank(5.1, 22.5, 5), ...bank(60.3, 22.5, 5),
    ]),
  );
  for (const x of [10.6, 61.8]) {
    pieces.push(...can(top, [x, 18.4, 10.4, 6.4], 3.2, nx ? "coil-grey" : "coil-pearl"),
      ...can(top, [x, 40.7, 4.7, 3.6], 1.9, "coil-grey"));
  }
  return { pieces };
}

export const jetsonOrinNano = () => orinModule(false);
export const jetsonOrinNx = () => orinModule(true);

export function jetsonTxOne(): Gadget {
  const { pieces, top } = moduleBoard(true, false);
  pieces.push(
    ...processor(top, 41, 25, 20, 12, 12, "pcb-kit-graphite"),
    ...memory(top, [39, 41.5, 12, 9]), ...memory(top, [52.5, 41.5, 12, 9]),
    ...memory(top, [11.5, 24, 12, 9]), ...memory(top, [21, 9.5, 9, 9]),
    part(top, "plastic-white", [13.5, 39, 17, 15], 2.2, 0, 0.6),
    ...can(top, [62, 36, 6, 6], 2.4, "coil-grey"), ...can(top, [62, 28, 6, 6], 2.4, "coil-grey"),
    ...can(top, [71.5, 25, 7, 7], 3, "coil-pearl"), ...can(top, [71.5, 14, 7, 7], 3, "coil-pearl"),
    part(top, "plastic-white", [49, 8.5, 17, 5.5], 0.15, 0, 0.3),
    ...passives(top, [
      ...bank(6, 17, 9, true), ...bank(24, 17.5, 12), ...bank(27, 34.5, 10), ...bank(55, 17, 9, true),
      ...bank(79, 20, 11, true), ...bank(63, 44, 9), ...bank(8, 8, 8), ...bank(30, 14.5, 10),
      ...bank(59, 13, 7, true), ...bank(77, 9, 6),
    ]),
    ...marks(top, [["NVIDIA", 30, 26], ["ROHS", 35, 9]]),
  );
  return { pieces };
}

export function jetsonXavierNx(): Gadget {
  const { pieces, top } = moduleBoard(false, true);
  pieces.push(
    part(top, "pcb-kit-lagoon", [34.8, 25, 34, 33], 0.9, 0, 0.4),
    printBox(top, [34.8, 25, 34.6, 33.6]),
    part(top, "alu-dark", [34.8, 25, 18, 16], 0.5, 0.9, 0.6, detail),
    part(top, "alu", [34.8, 25, 17, 15], 0.8, 1.4, 0.6),
    ...marks(top, [["NVIDIA", 34.8, 22], ["NVIDIA CORP", 24, 4.5], ["SANTA CLARA", 46, 4.5]]),
    ...passives(top, [
      ...bank(21, 12, 8, true), ...bank(48.5, 12, 8, true), ...bank(24, 43, 12),
      ...bank(5, 22, 6, true), ...bank(64, 22, 6, true),
    ]),
  );
  for (const x of [8.5, 61]) {
    pieces.push(...chip(top, [x, 29.5, 10, 12], 1.1), ...can(top, [x, 16.5, 7.5, 7.5], 3.2, "coil-grey"),
      ...can(top, [x, 8, 4.5, 4], 1.8, "coil-grey"));
  }
  return { pieces };
}

import type { Material } from "../kit.ts";
import { circle, type Gadget, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { batch, board, can, chip, detail, part, type Part, passives, pitch, printBox, silk, tracks } from "./sbc-parts.ts";

type Face = ReturnType<typeof place>;
type Mark = readonly [word: string, x: number, y: number, turn?: number];

function marks(face: Face, labels: readonly Mark[]) {
  return labels.map(([word, x, y, turn]) => silk(face, word, x, y, 0.67, turn));
}

export function lid(face: Face, x: number, y: number, size: number, mat: Material, height: number): Piece[] {
  const step = height - 0.65;
  return [
    part(face, "pcb-green", [x, y, size + 1.1, size + 1.1], 0.4, 0, 0.55, detail),
    part(face, "alu-dark", [x, y, size, size], step - 0.4, 0.4, 0.55, detail),
    part(face, mat, [x, y, size - 0.3, size - 0.3], 0.35, step, 0.65),
    part(face, mat, [x, y, size - 2.5, size - 2.5], 0.3, step + 0.35, 0.85, detail),
    sheet("alu-dark", circle(0.24, 10), face.clone().multiply(place(x - size / 2 + 2, y + size / 2 - 2, height)), detail),
  ];
}

export function fingers(face: Face, centres: number[]) {
  const gold = centres.map(x => sheet("contact-gold", plate(x - 0.23, 0.12, x + 0.23, 2.65, 0.1, 1), place(), { lift: 0.015 }));
  const strip = batch("contact-gold", gold, face);
  const line = batch("contact-gold", centres.filter((_, i) => i % 4 === 0).map(x =>
    sheet("contact-gold", plate(x - 0.23, 0.12, x + 0.23, 2.65), place())), face);
  return { ...strip, only: undefined, line: line.mesh, tint: true, weight: 0.3 };
}

/** The SODIMM-shaped board and its contacts, shared by the modules that go in a memory socket. */
function moduleEdge(mat: Material) {
  const w = 67.6;
  const key = 16.3;
  const edge = (x: number, side: number): Point[] => [
    [x, 3.2], [x + 0.85 * side, 3.6], [x + 0.85 * side, 10.9], [x, 11.4],
    ...pitch(0, 9, Math.PI / 8).map((a): Point => [x + side * 2.05 * Math.sin(a), 20.05 - 2.05 * Math.cos(a)]),
  ];
  const outline: Point[] = [
    [0.35, 0], [key - 0.9, 0],
    ...pitch(0, 7, Math.PI / 6).map((a): Point => [key - 0.9 * Math.cos(a), 3.1 + 0.9 * Math.sin(a)]),
    [key + 0.9, 0], [w - 0.35, 0], [w, 0.35], ...edge(w, -1),
    [w, 30.6], [w - 0.4, 31], [0.4, 31], [0, 30.6], ...edge(0, 1).reverse(), [0, 0.35],
  ];
  const { pieces, top, back } = board(mat, w, 31, 1.2, outline, [
    [3.1, 27.1, 1.3, 2.35], [64.5, 27.1, 1.3, 2.35],
    [1.95, 6, 0.62, 0.95], [65.65, 6, 0.62, 0.95],
  ]);
  const contacts = [...pitch(2.05, 22, 0.6), ...pitch(18.35, 78, 0.6)];
  pieces.push(fingers(top, contacts), fingers(back, contacts.map(x => w - x).reverse()));

  return { pieces, top, back };
}

function moduleThree(plus: boolean): Gadget {
  const { pieces, top, back } = moduleEdge(plus ? "pcb-leaf" : "pcb-sage");
  const processor: Part = [38.1, 19.5, 14.7, 14.7];
  pieces.push(
    ...(plus ? lid(top, 38.1, 19.5, 14.7, "lid-silver", 1.75) : chip(top, processor, 1.7, 2)),
    printBox(top, [38.1, 19.5, 16.5, 16.5]),
    ...chip(top, [9.7, 27.4, 3.35, 1.8], 0.68),
    ...chip(top, [13.4, 20.6, 1.9, 3.05], 0.65),
    ...chip(top, [56.55, 13, 3.25, 1.9], 0.75),
    ...chip(top, [61.4, 8.65, 2.35, 2.4], 1.05),
    part(top, "plastic-char", [57.35, 8.55, 2.1, 2.3], 1.05),
    ...marks(top, [
      ["U8", 7.25, 28.65], ["C260", 10.3, 29.65], ["R9", 4.8, 23.6], ["C12", 4.85, 21.75],
      ["C21", 5.5, 16.55, 90], ["C23", 6.7, 15.55, 90], ["U3", 15.35, 21.5], ["C35", 10.55, 14.5],
      ["R20", 36.35, 10.85], ["C14", 48.5, 23.65], ["C13", 48.1, 21.8], ["C18", 48.1, 20.4],
      ["C22", 51.25, 18.1], ["C32", 48.45, 16.3], ["C34", 49.85, 14.55], ["C37", 53.65, 13.45],
      ["C38", 54.2, 11.45], ["U5", 62.45, 14.8], ["L2", 55.1, 9.1], ["L1", 63.25, 9.65], ["C42", 56.6, 5.85],
    ]),
  );
  const small: Part[] = [
    ...pitch(6.6, 5, 1.45).map((x): Part => [x, 24.65, 1.1, 0.5]),
    ...pitch(7, 4, 1.6).map((x): Part => [x, 22.95, 1.05, 0.55]),
    ...pitch(16.8, 5, 1.55).map((y): Part => [10.2, y, 0.62, 1.15]),
    ...pitch(16.9, 4, 1.5).map((y): Part => [14.95, y, 0.55, 1.05]),
    ...pitch(7.4, 4, 1.25).map((x): Part => [x, 11.8, 0.8, 0.55]),
    ...pitch(7.4, 4, 1.25).map((x): Part => [x, 10.5, 0.8, 0.55]),
    ...pitch(39.4, 4, 1.75).map((x): Part => [x, 5.05, 0.95, 1.5]),
    ...pitch(51.45, 5, 1.6).map((x): Part => [x, 27.6, 0.65, 1.1]),
    ...pitch(50.25, 6, 1.85).map((x): Part => [x, 22.9, 1.3, 0.66]),
    ...pitch(50.25, 6, 1.85).map((x): Part => [x, 21.6, 1.3, 0.66]),
    ...pitch(51.2, 5, 1.85).map((x): Part => [x, 16.3, 1.4, 0.65]),
    [62.7, 16.25, 1.7, 3.05], [61.5, 11.55, 1.9, 0.9], [59.4, 5.65, 3.3, 1.55],
  ];
  pieces.push(...passives(top, small), tracks(top, [
    ...pitch(0, 7, 0.45).map((v): Point[] => [[28 + v, 2.65], [28 + v, 6.4 - v], [33 + v, 11.4 - v], [33 + v, 12.15]]),
    ...pitch(0, 7, 0.45).map((v): Point[] => [[48 + v, 2.65], [48 + v, 6.5 - v], [42 + v, 12.5 - v], [42 + v, 13]]),
    ...pitch(0, 5, 0.5).map((v): Point[] => [[14 - v, 2.65], [14 - v, 8.5 - v], [18 - v, 12.5 - v], [18 - v, 24.5]]),
  ]));

  const storage: Part = [12.8, 21.65, 12.8, 12.8];
  const memory: Part = [57, 16.8, 12.65, 14];
  pieces.push(
    ...chip(back, storage, 1.05, 2), ...chip(back, memory, 1.05),
    printBox(back, [12.8, 21.65, 13.5, 13.5]), printBox(back, [57, 16.8, 13.35, 14.75]),
    ...chip(back, [26.7, 27.6, 2.7, 1.6], 0.7),
    ...can(back, [30.85, 9.35, 3.7, 2.6], 0.82),
    ...marks(back, [
      ["U2", 5.45, 28.3], ["U7", 64.15, 9.5], ["U5", 24.85, 26.45], ["C56", 26.7, 29.4],
      ["C64", 24.2, 27.7], ["C54", 29.15, 26.6, 90], ["C63", 30.6, 26.6, 90], ["C44", 32.35, 27.9],
      ["C261", 58.65, 29.25], ["C65", 35.85, 22, 90], ["C80", 36.45, 19.15], ["R24", 40.1, 16.5],
      ["R25", 40.1, 15.25], ["C110", 27.15, 9.45, 90], ["X1", 30.85, 7.15], ["C106", 36, 12.15],
      ["R27", 14.3, 14.45], ["R29", 14.3, 13.1], ["C108", 11.85, 10.55], ["R31", 3.4, 11.45],
    ]),
  );
  const parts: Part[] = [
    ...pitch(26.1, 6, 1.55).map((x): Part => [x, 23.25, 0.6, 1.05]),
    ...pitch(26.1, 6, 1.55).map((x): Part => [x, 21.65, 0.6, 1.05]),
    ...pitch(25.25, 7, 1.5).map((x): Part => [x, 18.85, 1, 0.55]),
    ...pitch(25.25, 7, 1.5).map((x): Part => [x, 17.55, 1, 0.55]),
    ...pitch(25.25, 7, 1.5).map((x): Part => [x, 15.1, 0.65, 1.05]),
    ...pitch(26.25, 6, 1.5).map((x): Part => [x, 13.5, 0.65, 1.05]),
    ...pitch(8, 5, 1.1).map((x): Part => [x, 13.85, 0.65, 1.05]),
    ...pitch(8, 5, 1.1).map((x): Part => [x, 12.1, 0.65, 1.05]),
    ...pitch(7, 4, 1.15).map((y): Part => [5, y, 1.1, 0.62]),
    [39, 26.7, 2.55, 1.1], [54.2, 27.75, 1.4, 0.8], [58.65, 27.75, 1.1, 0.65],
  ];
  pieces.push(...passives(back, parts), tracks(back, [
    ...pitch(0, 6, 0.48).map((v): Point[] => [[20 + v, 2.65], [20 + v, 5.5], [24 + v, 9.5], [24 + v, 13.5]]),
    ...pitch(0, 6, 0.48).map((v): Point[] => [[54 + v, 2.65], [54 + v, 5], [51 + v, 8], [51 + v, 9.85]]),
    ...pitch(0, 5, 0.48).map((v): Point[] => [[19.1, 24.4 + v], [21.8, 24.4 + v], [23.7, 22.5 + v], [26.5, 22.5 + v]]),
  ]));
  return { pieces };
}

export const cmThree = () => moduleThree(false);
export const cmThreePlus = () => moduleThree(true);

export function cmFourS(): Gadget {
  const { pieces, top, back } = moduleEdge("pcb-green");
  pieces.push(
    ...lid(top, 38.1, 19.5, 14.7, "lid-pearl", 2),
    ...chip(top, [12, 21.9, 12.3, 13.4], 1.1), ...chip(top, [54, 19.4, 11.6, 14.9], 1.1),
    part(top, "plastic-white", [46.5, 6.5, 6.8, 6.6], 0.12, 0, 0.3),
    ...[[64, 18], [61.5, 14.5], [64, 10.5], [55.5, 8], [20, 14]].flatMap(([x, y]) => chip(top, [x, y, 2.2, 2.4], 0.9)),
    ...marks(top, [["CE", 8.5, 11.5], ["FC", 8.5, 6.5], ["RASPBERRY PI COMPUTE MODULE 4S", 27, 9], ["RPI-CM4S-R2", 25, 7], ["MADE IN THE UK", 25, 5]]),
    ...passives(top, [
      ...pitch(20.5, 5, 1.6).map((y): Part => [21, y, 1.05, 0.55]),
      ...pitch(12, 6, 1.7).map((x): Part => [x, 12.8, 0.9, 0.55]),
      ...pitch(27, 7, 1.6).map((x): Part => [x, 29, 0.55, 1.05]),
      ...pitch(48, 5, 1.7).map((x): Part => [x, 28.6, 0.65, 1.1]),
      ...pitch(9.5, 6, 1.6).map((y): Part => [62.5, y + 13, 1.3, 0.66]),
    ]),
    tracks(top, [
      ...pitch(0, 7, 0.45).map((v): Point[] => [[28 + v, 2.65], [28 + v, 6.4 - v], [33 + v, 11.4 - v], [33 + v, 11.5]]),
      ...pitch(0, 7, 0.45).map((v): Point[] => [[52 + v, 2.65], [52 + v, 6.5 - v], [46 + v, 12.5 - v], [46 + v, 13]]),
    ]),
    ...chip(back, [30, 16, 8, 8], 0.8), ...passives(back, pitch(10, 12, 4).map((x): Part => [x, 22, 1.05, 0.55])),
  );
  return { pieces };
}

function mezzanine(face: Face, x: number): Piece[] {
  const centre = face.clone().multiply(place(x, 20, 0));
  const outer = roundRect(4.3, 22, 0.35, 2);
  const slot = roundRect(2.8, 20.6, 0.25, 2);
  const pins = pitch(-9.8, 50, 0.4).flatMap(y => [-1, 1].map(s =>
    solid("contact-gold", layer(roundRect(0.45, 0.18, 0), 0.18, 1.32), place(1.45 * s, y, 0))));
  return [
    solid("plastic-black", layer(outer, 0, 1.5, [slot], [0, 0.15]), centre, {
      line: layer(roundRect(4.3, 22, 0), 0, 1.5, [roundRect(2.8, 20.6, 0)]),
    }),
    part(centre, "plastic-char", [0, 0, 1, 20], 1.1, 0, 0.3, detail),
    batch("contact-gold", pins, centre),
  ];
}

export function cmFour(): Gadget {
  const { pieces, top, back } = board("pcb-jade", 55, 40, 1.2, plate(0, 0, 55, 40, 2.5, 4), [
    [3.5, 3.5, 1.4, 2.9], [3.5, 36.5, 1.4, 2.9], [51.5, 3.5, 1.4, 2.9], [51.5, 36.5, 1.4, 2.9],
  ], plate(0, 0, 55, 40, 2.5, 2));
  const aerial = top.clone().multiply(place(2.75, 30.7, 0));
  pieces.push(
    ...lid(top, 31.9, 17.05, 15.4, "lid-pearl", 2),
    ...chip(top, [27.2, 32.9, 13.9, 12.5], 1.1),
    ...chip(top, [47.2, 17.05, 11.3, 15.3], 1.1, 2),
    ...chip(top, [41.25, 33.6, 7.4, 7.4], 0.95),
    ...chip(top, [7.1, 12.8, 5.6, 5.6], 0.85),
    ...can(top, [14.2, 28.1, 11.3, 14.1], 1.55, "alu"),
    part(top, "plastic-char", [14.2, 28.1, 9.95, 12.7], 0.08, 1.55, 0.32, detail),
    printBox(top, [14.2, 28.1, 11.8, 14.7]),
    printBox(top, [31.9, 17.05, 16.6, 16.6]),
    printBox(top, [47.2, 17.05, 12.6, 16.7]),
    part(aerial, "steel", [0, 0, 3.15, 3.05], 0.25, 0, 0.25, detail),
    solid("contact-gold", layer(circle(1.18, 16), 0.25, 1.15, [circle(0.83, 16)], [0, 0.12]), aerial, {
      line: layer(circle(1.18, 8), 0.25, 1.15),
    }),
    sheet("hole", circle(0.83, 16), aerial, { lift: 0.27, ...detail }),
    solid("gold", layer(circle(0.18, 8), 0.27, 0.9), aerial, detail),
    ...mezzanine(back, 13), ...mezzanine(back, 42),
  );
  for (const [x, y] of [[9.9, 37.8], [9.9, 2.4], [47, 2.4]]) {
    pieces.push(
      solid("alu-dark", layer(circle(1.45, 12), 0, 0.06), top.clone().multiply(place(x, y)), detail),
      sheet("contact-gold", circle(0.95, 12, x, y), top, { lift: 0.08, ...detail }),
    );
  }
  const caps: Part[] = [
    [4.75, 30.85, 0.7, 1.2], [6.4, 31, 0.85, 0.55], [6.45, 29.8, 0.85, 0.55],
    [47.9, 29.85, 2.1, 1.25], [51.6, 25.6, 2.2, 1.25], [46.35, 5.55, 2.45, 1.35],
    ...pitch(9.5, 3, 1.5).map((y): Part => [13.7, y, 1.6, 0.85]),
    ...pitch(11.4, 2, 1.45).map((y): Part => [2.2, y, 1.55, 0.9]),
    ...pitch(34.1, 4, 1.1).map((y): Part => [36.2, y, 0.75, 0.55]),
    ...pitch(19.85, 4, 1.5).map((x): Part => [x, 6.8, 0.7, 1.1]),
    ...pitch(25.7, 5, 1.3).map((x): Part => [x, 6.8, 0.65, 1]),
  ];
  pieces.push(
    ...passives(top, caps),
    ...passives(top, [[2.75, 8.2, 2.2, 2.65], [2.75, 15.1, 2.35, 2.8], [11.4, 8.3, 2.4, 2.65],
      [11.45, 15.35, 2.4, 2.7], [47.8, 31.95, 2.7, 2.6], [51.1, 31.3, 1.65, 3.5]], "plastic-char"),
    tracks(top, [
      ...pitch(0, 6, 0.45).map((v): Point[] => [[20.4 + v, 26.5], [20.4 + v, 23.5], [24.2 + v, 19.7], [24.7 + v, 19.7]]),
      ...pitch(0, 6, 0.45).map((v): Point[] => [[29 + v, 9.55], [29 + v, 7.85], [31 + v, 5.85], [36 + v, 5.85]]),
      ...pitch(0, 4, 0.45).map((v): Point[] => [[34 + v, 25], [34 + v, 26.3], [38 + v, 30.3]]),
      [[3, 29.3], [3, 26.8], [6.5, 23.3], [8.6, 23.3]],
    ]),
  );
  for (const x of [13, 42]) {
    const pads = pitch(10.2, 50, 0.4).flatMap(y => [-1, 1].map(s =>
      sheet("contact-gold", roundRect(1, 0.2, 0), place(x + s * 2.35, y), { lift: 0.02 })));
    pieces.push(batch("contact-gold", pads, back));
  }
  return { pieces };
}

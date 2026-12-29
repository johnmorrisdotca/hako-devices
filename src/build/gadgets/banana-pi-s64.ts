import { circle, type Gadget, place, type Point, sheet } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { batch, board, can, detail, part, pitch, printBox, tracks } from "./sbc-parts.ts";
import { coils, packages, small } from "./orange-pi-parts.ts";

export function bananaS64(): Gadget {
  const width = 67.5;
  const notch = (x: number, sign: number) => pitch(0, 7, Math.PI / 6).map((a): Point =>
    [x + sign * 1.95 * Math.sin(a), 20.2 - 1.95 * Math.cos(a)]);
  const outline: Point[] = [
    [0.35, 0], [24.2, 0], [24.2, 3.15], [24.5, 3.45], [25.35, 3.45], [25.65, 3.15], [25.65, 0],
    [67.15, 0], [67.5, 0.35], ...notch(67.5, -1), [67.5, 29.65], [67.15, 30],
    [0.35, 30], [0, 29.65], ...notch(0, 1).reverse(), [0, 0.35],
  ];
  const { pieces, top, back } = board("pcb-black-blue", width, 30, 1.2, outline, [
    [2.1, 5.8, 0.75, 1.12], [65.4, 5.8, 0.75, 1.12],
  ], undefined, 0.3);
  const contacts = [...pitch(1.5, 38, 0.6), ...pitch(26.25, 67, 0.6)];
  for (const face of [top, back]) {
    const fingers = contacts.map(x => sheet("contact-gold", plate(-0.21, 0.07, 0.21, 2.82, 0.09, 1),
      place(face === top ? x : width - x, 0), { lift: 0.02 }));
    const line = fingers.filter((_, i) => i % 5 === 0);
    pieces.push({ ...batch("contact-gold", fingers, face), only: undefined, tint: true, weight: 0.3, line: batch("contact-gold", line, face).mesh });
  }
  pieces.push(
    ...packages(top, [[36.6, 18.1, 16.2, 16.2], [56.6, 22.4, 13.2, 11.2], [56.6, 10.3, 13.2, 11.3],
      [16.2, 21.9, 8.1, 8.1], [5, 9, 4.1, 4.2]]),
    ...coils(top, [[8, 25, 4.3, 4.3], [8, 20, 4.3, 4.3], [11.4, 13.3, 4.1, 4.1], [16.5, 13.3, 4.1, 4.1],
      [11.4, 8.1, 4.1, 4.1], [16.5, 8.1, 4.1, 4.1]]),
    ...can(top, [21.8, 8.8, 3.5, 3.1], 1.1), ...can(top, [21.8, 13.1, 3.5, 3.1], 1.1),
    ...small(top, [[3.1, 27.6, 3], [11.7, 28.3, 8], [3.1, 15.5, 5], [4, 21, 4, 0, 1.25], [23.3, 15.6, 4],
      [22.1, 20.4, 4, 0, 1.55], [28.3, 28.2, 6], [46.4, 9.3, 5, 0, 1.6], [64.5, 9.5, 5, 0, 1.55]]),
    ...small(back, [[4.5, 12.8, 6], [7.3, 18.3, 5], [8.9, 23, 4, 0, 1.45], [11.6, 9.4, 5],
      [14.8, 15.4, 8], [15.9, 19.7, 8], [17.4, 23, 6], [26.5, 8.7, 6], [28.3, 12.2, 8], [29.2, 20, 7],
      [33.4, 23.5, 5], [39, 13.9, 6], [43.5, 22.9, 5, 0, 1.25], [47.3, 20.7, 8], [50, 25.9, 9],
      [54, 7.7, 5], [57.4, 12.8, 6], [60, 17.8, 4, 0, 1.25]]),
    printBox(back, [33, 17, 10.1, 8.9]),
    part(back, "chip", [30, 17.2, 2.5, 3.3], 0.75, 0, 0.22, detail),
    tracks(back, pitch(0, 7, 0.43).map((v): Point[] => [[31 + v, 3], [31 + v, 6], [37 + v, 12], [37 + v, 17]])),
  );
  for (const [x, y] of [[7.4, 7.5], [35, 7.2], [40, 6.8], [56.8, 15.4]]) {
    pieces.push(sheet("contact-gold", circle(0.44, 6), place().copy(back).multiply(place(x, y)), detail));
  }
  return { pieces };
}

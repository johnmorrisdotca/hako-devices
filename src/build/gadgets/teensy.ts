import { type Gadget, place, roundRect, sheet } from "../solid.ts";
import { chips, marks, pads, pcb, rows, traces } from "./banana-parts.ts";
import { lamp, leads, pinWords, switchKey } from "./board-components.ts";
import { microUsb, slot } from "./sbc-connectors.ts";
import { batch, can, chip, detail, part, pitch, printBox } from "./sbc-parts.ts";

const upper = "33 34 35 36 37 38 39 40 41 G 13 14 15 16 17 18 19 20 21 22 23 3V G VIN".split(" ");
const lower = "32 31 30 29 28 27 26 25 24 3V 12 11 10 9 8 7 6 5 4 3 2 1 0 G".split(" ");

export function teensyFour(): Gadget {
  const { pieces, top, back } = pcb("pcb-pine", 61, 17.8, 0.35, [], [], [
    ...pads(1.29, 1.28, 24), ...pads(1.29, 16.52, 24), ...pads(13.99, 3.82, 5, 1, true),
    ...pads(43.2, 13.65, 5), ...pads(44.5, 3.82, 3, 2, true), ...pads(57.17, 3.82, 1),
  ]);
  pieces.push(
    ...microUsb(top, 63, 8.9, 90), ...slot(top, "micro-sd", 0, 8.9, -90),
    ...switchKey(top, 18.15, 8.95, "program", true),
    ...chip(top, [31.6, 8.9, 12.3, 12.3], 1.15, 2),
    ...chips(top, [[19.8, 13.2, 4.15, 3.15], [48.3, 10.8, 2.45, 2.45], [52.5, 10.7, 3, 1.65]]),
    ...leads(top, [51.8, 5.7, 3.25, 3.25], 6, 0.48, 0.8),
    ...leads(top, [44.1, 10.65, 2.1, 2.5], 3, 0.75, 0.85, 2),
    ...can(top, [18, 5.55, 3.4, 1.75], 0.95), ...can(top, [23.1, 5.2, 2.5, 3.4], 0.95),
    part(top, "plastic-grey", [24, 13.4, 2.4, 2.7], 1.65),
    ...lamp(top, 55, 4.1, "led-amber", 90),
    ...rows(top, [[23.8, 9, 2, true], [39.65, 11.2, 3, true], [40.5, 4, 4, true], [54.6, 10.2, 2, true]]),
    printBox(top, [48.3, 13.65, 12.6, 2.35]), printBox(top, [45.77, 6.36, 4.85, 7.45]),
    traces(top, 22.7, 7.8, 4.5, 3, 4), traces(top, 36.5, 5.3, 5, 2.7, 4),
    ...pinWords(top, lower, 1.29, 14.86, 180, 0.7),
    ...pinWords(top, upper, 1.29, 2.96, 180, 0.7),
    ...pinWords(back, lower.slice().reverse(), 1.29, 14.8, 180, 0.78),
    ...pinWords(back, upper.slice().reverse(), 1.29, 2.95, 180, 0.78),
    ...marks(back, [["USB HOST", 12.7, 10.9, 180], ["ETHERNET", 18.45, 6.4, 90],
      ["GND", 17.8, 12.1, 180], ["GND", 15.26, 12.1, 180], ["D+", 12.72, 12.1, 180],
      ["D-", 10.18, 12.1, 180], ["5V", 7.64, 12.1, 180]]),
    ...rows(back, [[21, 7.2, 3], [23.8, 10.2, 3], [28, 6.9, 3], [32.4, 10.1, 4], [37.7, 7.9, 2, true]]),
  );
  const windows = pitch(5.1, 6, 1.52).map(y =>
    sheet("alu-dark", roundRect(1.5, 0.75, 0.31, 2), place(9, y), { lift: 1.81 }));
  pieces.push(batch("alu-dark", windows, top), part(top, "alu-dark", [5.8, 4.15, 3.6, 0.65], 0.06, 1.8, 0.15, detail));
  const contacts = [];
  for (const x of [49.8, 56.8]) {
    pieces.push(printBox(back, [x, 8.9, 5.55, 3.6]));
    for (const u of pitch(x - 1.95, 4, 1.3)) {
      for (const y of [5.6, 12.2]) contacts.push(sheet("contact-gold", roundRect(0.7, 2.45, 0.2, 1), place(u, y), { lift: 0.02 }));
    }
  }
  pieces.push(batch("contact-gold", contacts, back));
  return { pieces };
}

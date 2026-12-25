// Calculators.
import { back, front, graphing, type MachineSpec } from "./spec.ts";

export const CALCULATORS: Readonly<Record<string, MachineSpec>> = {
  // Texas Instruments lists 1.0 by 3.5 by 7.3 inches as height, width and length. That is 25.4 mm thick, 88.9 mm across and 185.4 mm tall.
  "ti-83": {
    size: [88.9, 25.4, 185.4],
    body: "plastic-char",
    corner: 8,
    marks: graphing([88.9, 25.4, 185.4]),
  },
  // The size page's TI-84 Plus row matches its TI-89 Titanium row and does not match the photograph, so it is not used. 90 by 24 by 180 mm is a stand-in, not a measurement. The back photograph shows a battery door; the front is the silver-top body.
  "ti-84-plus": {
    size: [90, 24, 180],
    body: "plastic-grey",
    corner: 8,
    marks: [...graphing([90, 24, 180]), back("dark", 0, 55, 62, 78), back("slot", 0, 100, 18, 6)],
  },
  // No size was on the series page. The mesh is a stand-in. The photograph shows a display, a slide, and a keypad.
  "casio-fx-82": {
    size: [78, 14, 160],
    body: "plastic-char",
    corner: 3,
    marks: [front("dark", -28, 140, 10, 5), front("lcd", 0, 118, 52, 18), front("key", 0, 55, 10, 6, { cols: 5, rows: 6, gap: 2 })],
  },
  // The infobox gives a weight and no size. 50 mm across and 80 mm tall is a stand-in. Eight slider slots follow the photograph and are not measured.
  "curta-type-i": {
    size: [50, 50, 80],
    body: "plastic-char",
    corner: 1,
    shape: "can",
    marks: [front("slot", 0, 36, 3, 22, { cols: 8, rows: 1, gap: 2 })],
  },
};

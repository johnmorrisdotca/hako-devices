// Calculators.
import { back, front, graphing, top, type MachineSpec } from "./spec.ts";

export const CALCULATORS: Readonly<Record<string, MachineSpec>> = {
  // A 1988 unit's photograph: the screen sits at the far end of the top, and the keys are four rows of ten. Places are a regular grid, not a measured drawing. The underside, with its battery door, is left plain.
  "hp-12c": {
    size: [128, 79, 15],
    body: "plastic-char",
    corner: 2,
    marks: [
      top("lcd", 0, -26, 70, 12),
      top("key", 0, -2, 8, 6, { cols: 10, rows: 1, gap: 2 }),
      top("key", 0, 6, 8, 6, { cols: 10, rows: 1, gap: 2 }),
      top("key", -25, 14, 8, 6, { cols: 5, rows: 1, gap: 2 }),
      top("key", -25, 22, 8, 6, { cols: 5, rows: 1, gap: 2 }),
      top("key", 5, 18, 8, 14),
      top("key", 30, 14, 8, 6, { cols: 4, rows: 1, gap: 2 }),
      top("key", 30, 22, 8, 6, { cols: 4, rows: 1, gap: 2 }),
    ],
  },
  // The same unlabeled Voyager triple, assigned the same way after a photograph: display at the far end, keys towards the viewer. The key field is a grid, not the HP-12C's tall key.
  "hp-15c": {
    size: [128, 79, 15],
    body: "plastic-char",
    corner: 2,
    marks: [top("lcd", 0, -26, 70, 12), top("key", 0, 8, 7, 5, { cols: 10, rows: 4, gap: 1.5 })],
  },
  // Width 81 mm and length 150 mm from the HP-35 page. Thickness is 33 mm, the larger end of the page's 18 to 33 mm, because the page gives no single thickness.
  "hp-35": {
    size: [81, 33, 150],
    body: "plastic-char",
    corner: 3,
    marks: [front("light", 0, 128, 54, 12), front("dark", 0, 114, 16, 5), front("key", 0, 62, 10, 7, { cols: 5, rows: 5, gap: 2 })],
  },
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
  // No size was on the pages opened. The mesh is a stand-in so the red-display body can be drawn. The photograph is the early TI-30 with a red window.
  "ti-30": {
    size: [76, 22, 148],
    body: "plastic-char",
    corner: 3,
    marks: [front("light", 0, 128, 52, 12), front("key", 0, 68, 9, 6, { cols: 5, rows: 8, gap: 2 })],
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

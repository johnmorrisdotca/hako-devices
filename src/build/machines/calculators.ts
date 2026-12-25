// Calculators.
import { front, type MachineSpec } from "./spec.ts";

export const CALCULATORS: Readonly<Record<string, MachineSpec>> = {
  // The infobox gives a weight and no size. 50 mm across and 80 mm tall is a stand-in. Eight slider slots follow the photograph and are not measured.
  "curta-type-i": {
    size: [50, 50, 80],
    body: "plastic-char",
    corner: 1,
    shape: "can",
    marks: [front("slot", 0, 36, 3, 22, { cols: 8, rows: 1, gap: 2 })],
  },
};

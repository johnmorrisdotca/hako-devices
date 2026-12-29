// The phones that fold or slide, by their catalogue keys, gathered from their rows.
import { FOLDS } from "../../phone-moving.ts";
import type { Making } from "../doors.ts";
import { type Folding, folding } from "./folding.ts";
import { MOTOROLA_FOLDS } from "./folding-motorola.ts";
import { NOKIA_FOLDS } from "./folding-nokia.ts";
import { SAMSUNG_FOLDS } from "./folding-samsung.ts";
import { SLAB_LOOKS, slabFolding } from "./folding-slab.ts";
import { SONY_ERICSSON_FOLDS } from "./folding-sony-ericsson.ts";

export const FOLDINGS: Readonly<Record<string, Folding>> = { ...NOKIA_FOLDS, ...MOTOROLA_FOLDS, ...SONY_ERICSSON_FOLDS, ...SAMSUNG_FOLDS };

export const FOLDING_GADGETS: Readonly<Record<string, Making>> = {
  ...Object.fromEntries(Object.entries(FOLDINGS).map(([key, row]): [string, Making] => [key, (_lay, state) => folding(key, FOLDS[key], row, state)])),
  ...Object.fromEntries(Object.entries(SLAB_LOOKS).map(([key, look]): [string, Making] => [key, (_lay, state) => slabFolding(key, look, state)])),
};

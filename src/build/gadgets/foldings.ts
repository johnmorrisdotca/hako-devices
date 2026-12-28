// The phones that fold or slide, by their catalogue keys, gathered from their rows.
import { FOLDS } from "../../phone-moving.ts";
import type { Making } from "../doors.ts";
import { type Folding, folding } from "./folding.ts";
import { MOTOROLA_FOLDS } from "./folding-motorola.ts";
import { NOKIA_FOLDS } from "./folding-nokia.ts";

export const FOLDINGS: Readonly<Record<string, Folding>> = { ...NOKIA_FOLDS, ...MOTOROLA_FOLDS };

export const FOLDING_GADGETS: Readonly<Record<string, Making>> = Object.fromEntries(Object.entries(FOLDINGS).map(([key, row]) => [key, (_lay, state) => folding(key, FOLDS[key], row, state)]));

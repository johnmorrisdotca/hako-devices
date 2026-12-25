// The pocket calculators, by their catalogue keys.
import type { Making } from "../doors.ts";
import { hp35, ti30 } from "./calculators-led.ts";

export const CALCULATOR_GADGETS: Readonly<Record<string, Making>> = {
  "hp-35": hp35,
  "ti-30": ti30,
};

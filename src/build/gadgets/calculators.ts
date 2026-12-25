// The pocket calculators, by their catalogue keys.
import type { Making } from "../doors.ts";
import { ti30 } from "./calculators-led.ts";

export const CALCULATOR_GADGETS: Readonly<Record<string, Making>> = {
  "ti-30": ti30,
};

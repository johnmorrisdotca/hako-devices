// The pocket calculators, by their catalogue keys.
import type { Making } from "../doors.ts";
import { casioFx82 } from "./calculators-casio.ts";
import { ti83, ti84Plus } from "./calculators-graphing.ts";
import { hp35, ti30 } from "./calculators-led.ts";
import { hp12c, hp15c } from "./calculators-voyager.ts";
import { curta } from "./curta.ts";

export const CALCULATOR_GADGETS: Readonly<Record<string, Making>> = {
  "casio-fx-82": casioFx82,
  "curta-type-i": curta,
  "hp-12c": hp12c,
  "hp-15c": hp15c,
  "hp-35": hp35,
  "ti-30": ti30,
  "ti-83": ti83,
  "ti-84-plus": ti84Plus,
};

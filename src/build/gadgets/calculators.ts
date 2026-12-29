// The pocket calculators, by their catalogue keys.
import type { Making } from "../doors.ts";
import { casioFx82 } from "./calculators-casio.ts";
import { ti83, ti84Plus } from "./calculators-graphing.ts";
import { hp35, ti30 } from "./calculators-led.ts";
import { hp25, hp41c, hp45, hp65 } from "./calculators-pocket.ts";
import { hp10c, hp11c, hp12c, hp12cPlatinum, hp15c, hp16c } from "./calculators-voyager.ts";
import { curta } from "./curta.ts";
import { hp200lx } from "./hp-200lx.ts";

export const CALCULATOR_GADGETS: Readonly<Record<string, Making>> = {
  "casio-fx-82": casioFx82,
  "curta-type-i": curta,
  "hp-10c": hp10c,
  "hp-11c": hp11c,
  "hp-12c": hp12c,
  "hp-12c-platinum": hp12cPlatinum,
  "hp-15c": hp15c,
  "hp-16c": hp16c,
  "hp-200lx": hp200lx,
  "hp-25": hp25,
  "hp-35": hp35,
  "hp-41c": hp41c,
  "hp-45": hp45,
  "hp-65": hp65,
  "ti-30": ti30,
  "ti-83": ti83,
  "ti-84-plus": ti84Plus,
};

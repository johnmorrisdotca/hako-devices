import type { Making } from "../doors.ts";
import { ps5, ps5Stand } from "./playstation-5.ts";
import { ps3 } from "./playstation-3.ts";
import { vita } from "./playstation-vita.ts";
import { psp, pspBattery } from "./playstation-portable.ts";

export const PLAYSTATION: Readonly<Record<string, Making>> = {
  "playstation-5": ps5,
  "playstation-5-stand": ps5Stand,
  "psp-psp-1000": psp,
  "psp-1000-battery": pspBattery,
  "playstation-vita-pch-1000": vita,
  "playstation-3-original": ps3,
};

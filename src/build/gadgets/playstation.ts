import type { Making } from "../doors.ts";
import { ps5, ps5Stand } from "./playstation-5.ts";
import { ps3 } from "./playstation-3.ts";
import { vita } from "./playstation-vita.ts";
import { psp, pspBattery } from "./playstation-portable.ts";
import { ps2Slim, psOne } from "./playstation-boxes.ts";
import { ps3Slim, ps3SuperSlim } from "./playstation-domes.ts";
import { playstationTv, vitaSlim } from "./playstation-small.ts";

export const PLAYSTATION: Readonly<Record<string, Making>> = {
  "playstation-5": ps5,
  "playstation-5-stand": ps5Stand,
  "psp-psp-1000": psp,
  "psp-1000-battery": pspBattery,
  "playstation-vita-pch-1000": vita,
  "playstation-3-original": ps3,
  "playstation-tv-vita-tv": playstationTv,
  "ps-one-scph-100": psOne,
  "playstation-2-slim": ps2Slim,
  "playstation-3-slim": ps3Slim,
  "playstation-3-super-slim": ps3SuperSlim,
  "playstation-vita-pch-2000": vitaSlim,
};

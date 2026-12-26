import type { Making } from "../doors.ts";
import { ps5, ps5Stand } from "./playstation-5.ts";
import { ps3 } from "./playstation-3.ts";
import { vita } from "./playstation-vita.ts";
import { psp } from "./playstation-portable.ts";

export const PLAYSTATION: Readonly<Record<string, Making>> = {
  "playstation-5": ps5,
  "psp-psp-1000": psp,
  "playstation-vita-pch-1000": vita,
  "playstation-3-original": ps3,
};

export const PLAYSTATION_OBJECTS: Readonly<Record<string, Making>> = {
  "playstation-5-stand": ps5Stand,
};

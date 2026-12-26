import type { Making } from "../doors.ts";
import { ps5, ps5Stand } from "./playstation-5.ts";
import { ps3 } from "./playstation-3.ts";

export const PLAYSTATION: Readonly<Record<string, Making>> = {
  "playstation-5": ps5,
  "playstation-3-original": ps3,
};

export const PLAYSTATION_OBJECTS: Readonly<Record<string, Making>> = {
  "playstation-5-stand": ps5Stand,
};
